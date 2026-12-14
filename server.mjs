import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const CACHE_FILE = path.join(PUBLIC_DIR, 'data', 'kemendikdasmen-cache.json');
const PORT = Number(process.env.PORT || 3456);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

const memCache = new Map();
const TTL_MS = 60 * 60 * 1000;
let diskCache = null;

async function getDiskCache() {
  if (!diskCache) {
    const raw = await fs.readFile(CACHE_FILE, 'utf8');
    diskCache = JSON.parse(raw);
  }
  return diskCache;
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

async function fetchLiveJson(url) {
  const cached = memCache.get(url);
  if (cached && Date.now() - cached.ts < TTL_MS) return { data: cached.data, fromMem: true };
  const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const data = await r.json();
  memCache.set(url, { data, ts: Date.now() });
  return { data, fromMem: false };
}

function romanClass(kelas) {
  return ['I', 'II', 'III', 'IV', 'V', 'VI'][Number(kelas) - 1] || '';
}

async function handleCpApi(urlObj, res) {
  const slug = urlObj.searchParams.get('subject') || 'pendidikan-pancasila';
  const fase = (urlObj.searchParams.get('fase') || 'c').toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug) || !['a', 'b', 'c'].includes(fase)) {
    return sendJson(res, 400, { error: 'Parameter subject atau fase tidak valid.' });
  }

  const cpUrl = `https://guru.kemendikdasmen.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/subject/${slug}/fase-${fase}.json`;
  const fallback = await getDiskCache();
  const cachedSubj = fallback.subjects?.[slug];

  try {
    const { data: liveCp } = await fetchLiveJson(cpUrl);
    const label = liveCp.subject || cachedSubj?.label || slug;
    let sla = cachedSubj?.sla || null;
    try {
      const slaUrl = `https://api.pendidikan.go.id/curriculums/v2/public/subject-learning-achievements/subjects/${encodeURIComponent(label)}`;
      const { data: liveSla } = await fetchLiveJson(slaUrl);
      if (liveSla?.data) sla = liveSla.data;
    } catch {
      // Keep cached SLA if secondary endpoint is slow
    }
    const compiled = liveCp.compiled || liveCp;
    return sendJson(res, 200, {
      source: 'live',
      sourceUrl: cpUrl,
      fetchedAt: new Date().toISOString(),
      subject: label,
      fase: fase.toUpperCase(),
      generalInfo: compiled.generalInfo || '',
      elements: compiled.elements || [],
      pdfList: compiled.pdfList || [],
      sla,
    });
  } catch {
    const phaseData = cachedSubj?.phases?.[fase];
    if (!phaseData) return sendJson(res, 404, { error: 'Data CP tidak ditemukan.' });
    return sendJson(res, 200, {
      source: 'cache',
      sourceUrl: cpUrl,
      fetchedAt: fallback.syncedAt,
      subject: cachedSubj.label,
      fase: fase.toUpperCase(),
      generalInfo: phaseData.generalInfo || '',
      elements: phaseData.elements || [],
      pdfList: phaseData.pdfList || [],
      sla: cachedSubj.sla || null,
    });
  }
}

async function handleBukuApi(urlObj, res) {
  const kelas = urlObj.searchParams.get('kelas') || '6';
  const keyword = (urlObj.searchParams.get('subject') || '').toLowerCase();
  const rom = romanClass(kelas);
  const fallback = await getDiskCache();

  let books = fallback.sibiBooks || [];
  let source = 'cache';
  try {
    const { data } = await fetchLiveJson('https://api.buku.cloudapp.web.id/katalog/books');
    if (Array.isArray(data)) {
      books = data.filter((b) => b.jenis_buku === 'kurmer' && (b.jenjang || '').includes('SD'));
      source = 'live';
    }
  } catch {
    // Use disk cache
  }

  const cleanKey = keyword.replace(/\s*\([^)]*\)/g, '').trim();
  const matched = books.filter((b) => {
    const j = (b.judul || '').toLowerCase();
    const hasGrade = new RegExp(`kelas\\s+(${rom}|${kelas})\\b`, 'i').test(b.judul || '');
    const hasSubj =
      !cleanKey ||
      j.includes(cleanKey) ||
      (cleanKey.includes('ipas') && j.includes('alam dan sosial')) ||
      (cleanKey.includes('koding') && j.includes('koding'));
    return hasGrade && hasSubj && !j.includes('buku audio');
  });

  return sendJson(res, 200, { source, sourceUrl: 'https://buku.kemendikdasmen.go.id', books: matched });
}

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      if (urlObj.pathname === '/api/health') {
        return sendJson(res, 200, { ok: true });
      }
      if (urlObj.pathname === '/api/kemendikdasmen/cp') {
        return await handleCpApi(urlObj, res);
      }
      if (urlObj.pathname === '/api/kemendikdasmen/buku') {
        return await handleBukuApi(urlObj, res);
      }

      const relPath = urlObj.pathname === '/' ? 'index.html' : urlObj.pathname.replace(/^\/+/, '');
      const fullPath = path.resolve(PUBLIC_DIR, relPath);
      if (!fullPath.startsWith(PUBLIC_DIR)) {
        res.writeHead(403);
        return res.end('Forbidden');
      }

      const content = await fs.readFile(fullPath);
      const ext = path.extname(fullPath);
      res.writeHead(200, {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Cache-Control': 'no-store, must-revalidate',
      });
      res.end(content);
    } catch (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404);
        return res.end('Not found');
      }
      sendJson(res, 500, { error: err.message });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createServer();
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`Generator Modul Ajar SD Kemendikdasmen berjalan di http://127.0.0.1:${PORT}`);
  });
}
