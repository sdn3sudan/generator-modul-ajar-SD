import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.join(__dirname, '..', 'public', 'data', 'kemendikdasmen-cache.json');

export const SD_SUBJECTS = [
  { slug: 'pendidikan-pancasila', label: 'Pendidikan Pancasila', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'bahasa-indonesia', label: 'Bahasa Indonesia', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'matematika', label: 'Matematika', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'ilmu-pengetahuan-alam-dan-sosial-ipas', label: 'Ilmu Pengetahuan Alam dan Sosial (IPAS)', classes: [3, 4, 5, 6] },
  { slug: 'bahasa-inggris', label: 'Bahasa Inggris', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'pendidikan-jasmani-olahraga-dan-kesehatan-pjok', label: 'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'seni-rupa', label: 'Seni Rupa', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'seni-musik', label: 'Seni Musik', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'seni-tari', label: 'Seni Tari', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'seni-teater', label: 'Seni Teater', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'pendidikan-agama-islam-dan-budi-pekerti', label: 'Pendidikan Agama Islam dan Budi Pekerti', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'pendidikan-agama-kristen-dan-budi-pekerti', label: 'Pendidikan Agama Kristen dan Budi Pekerti', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'pendidikan-agama-katolik-dan-budi-pekerti', label: 'Pendidikan Agama Katolik dan Budi Pekerti', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'pendidikan-agama-hindu-dan-budi-pekerti', label: 'Pendidikan Agama Hindu dan Budi Pekerti', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'pendidikan-agama-buddha-dan-budi-pekerti', label: 'Pendidikan Agama Buddha dan Budi Pekerti', classes: [1, 2, 3, 4, 5, 6] },
  { slug: 'pendidikan-agama-khonghucu-dan-budi-pekerti', label: 'Pendidikan Agama Khonghucu dan Budi Pekerti', classes: [1, 2, 3, 4, 5, 6] },
];

async function fetchJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function main() {
  const cache = { syncedAt: new Date().toISOString(), subjects: {}, sibiBooks: [] };

  for (const subj of SD_SUBJECTS) {
    const entry = { label: subj.label, slug: subj.slug, phases: {}, sla: null };
    try {
      const slaRes = await fetchJson(
        `https://api.pendidikan.go.id/curriculums/v2/public/subject-learning-achievements/subjects/${encodeURIComponent(subj.label)}`
      );
      entry.sla = slaRes.data || null;
    } catch (e) {
      console.warn('SLA skip:', subj.slug, e.message);
    }

    for (const fase of ['a', 'b', 'c']) {
      try {
        const cp = await fetchJson(
          `https://guru.kemendikdasmen.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/subject/${subj.slug}/fase-${fase}.json`
        );
        entry.phases[fase] = cp.compiled || cp;
      } catch (e) {
        console.warn('CP skip:', subj.slug, fase, e.message);
      }
    }
    cache.subjects[subj.slug] = entry;
    console.log(`Synced ${subj.slug} (${Object.keys(entry.phases).join(',')})`);
  }

  try {
    const books = await fetchJson('https://api.buku.cloudapp.web.id/katalog/books');
    cache.sibiBooks = (Array.isArray(books) ? books : []).filter(
      (b) => b.jenis_buku === 'kurmer' && (b.jenjang || '').includes('SD')
    );
    console.log(`Synced SIBI SD books: ${cache.sibiBooks.length}`);
  } catch (e) {
    console.warn('SIBI skip:', e.message);
  }

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(cache, null, 2), 'utf8');
  console.log('Saved cache to', OUT_FILE);
}

main();
