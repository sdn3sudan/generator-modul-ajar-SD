import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from '../server.mjs';
import {
  SD_SUBJECTS,
  getFaseByKelas,
  getTopicsForSubjectAndClass,
  matchElementCP,
  buildModulePlan,
} from '../public/data/sd-curriculum-map.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_FILE = path.join(__dirname, '..', 'public', 'data', 'kemendikdasmen-cache.json');

test('Fase mapping kelas 1-6 SD akurat', () => {
  assert.equal(getFaseByKelas(1), 'A');
  assert.equal(getFaseByKelas(2), 'A');
  assert.equal(getFaseByKelas(3), 'B');
  assert.equal(getFaseByKelas(4), 'B');
  assert.equal(getFaseByKelas(5), 'C');
  assert.equal(getFaseByKelas(6), 'C');
});

test('Semua mata pelajaran SD (termasuk KKA) kelas 1-6 menghasilkan materi, CP, ATP, dan langkah pembelajaran valid', async () => {
  const cache = JSON.parse(await fs.readFile(CACHE_FILE, 'utf8'));
  assert.ok(SD_SUBJECTS.some((s) => s.slug === 'koding-dan-kecerdasan-artifisial' && s.minKelas === 5));

  for (const subj of SD_SUBJECTS) {
    for (let kelas = subj.minKelas; kelas <= 6; kelas++) {
      const fase = getFaseByKelas(kelas).toLowerCase();
      const cpData = cache.subjects[subj.slug]?.phases?.[fase];
      assert.ok(cpData, `Missing CP cache for ${subj.slug} fase ${fase}`);

      const topics = getTopicsForSubjectAndClass(subj.slug, kelas, cpData.elements);
      assert.ok(topics.length > 0, `No topics for ${subj.slug} kelas ${kelas}`);

      const cpText = matchElementCP(topics[0], cpData);
      assert.ok(cpText.length > 30, `CP too short for ${subj.slug} kelas ${kelas}`);

      const plan = buildModulePlan({
        subjectSlug: subj.slug,
        subjectLabel: subj.label,
        kelas,
        semester: topics[0].semester,
        topic: topics[0],
        cpText,
      });

      assert.ok(plan.atp.length >= 1, `ATP empty for ${subj.slug} kelas ${kelas}`);
      assert.ok(plan.langkahPertemuan.length >= 1, `Steps empty for ${subj.slug} kelas ${kelas}`);
      assert.ok(plan.langkahPertemuan[0].memahami.includes(topics[0].judul));
      assert.ok(plan.asesmen.awal && plan.asesmen.proses && plan.asesmen.akhir);
    }
  }
});

test('Server HTTP melayani UI dan API Kemendikdasmen', async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const htmlRes = await fetch(`${base}/`);
    assert.equal(htmlRes.status, 200);
    const html = await htmlRes.text();
    assert.ok(html.includes('Generator Modul Ajar SD'));
    assert.ok(html.includes('inDocTitleSelect') && html.includes('inDocTitleCustom'));
    assert.ok(html.includes('inKepsek') && html.includes('inNipGuru'));

    const appJs = await (await fetch(`${base}/app.js`)).text();
    assert.ok(appJs.includes('Wali Kelas ${escapeHtml(romanKelas)}'));

    const cpRes = await fetch(`${base}/api/kemendikdasmen/cp?subject=pendidikan-pancasila&fase=c`);
    assert.equal(cpRes.status, 200);
    const cpJson = await cpRes.json();
    assert.equal(cpJson.fase, 'C');
    assert.ok(cpJson.elements.some((e) => e.content.includes('kronologi sejarah kelahiran Pancasila')));

    const kkaRes = await fetch(`${base}/api/kemendikdasmen/cp?subject=koding-dan-kecerdasan-artifisial&fase=c`);
    assert.equal(kkaRes.status, 200);
    const kkaJson = await kkaRes.json();
    assert.equal(kkaJson.elements.length, 4);

    const bukuRes = await fetch(`${base}/api/kemendikdasmen/buku?kelas=6&subject=Pendidikan%20Pancasila`);
    assert.equal(bukuRes.status, 200);
    const bukuJson = await bukuRes.json();
    assert.ok(Array.isArray(bukuJson.books) && bukuJson.books.length > 0);

    const kkaBukuRes = await fetch(`${base}/api/kemendikdasmen/buku?kelas=5&subject=Koding%20dan%20Kecerdasan%20Artifisial`);
    assert.equal(kkaBukuRes.status, 200);
    const kkaBukuJson = await kkaBukuRes.json();
    assert.ok(kkaBukuJson.books.some((b) => b.judul.includes('Koding')));
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
