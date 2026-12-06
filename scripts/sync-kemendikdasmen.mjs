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
  { slug: 'koding-dan-kecerdasan-artifisial', label: 'Koding dan Kecerdasan Artifisial (KKA)', classes: [5, 6] },
];

// CP resmi Keputusan Kepala BSKAP No. 046/H/KR/2025 untuk mapel yang belum tersedia di endpoint JSON statis portal guru
const BSKAP_046_SUPPLEMENTS = {
  'koding-dan-kecerdasan-artifisial': {
    label: 'Koding dan Kecerdasan Artifisial (KKA)',
    phases: {
      c: {
        generalInfo:
          'Pada akhir Fase C, murid memiliki kemampuan memahami permasalahan sederhana menggunakan berpikir komputasional, literasi digital, literasi dan etika kecerdasan artifisial, serta pemanfaatan kecerdasan artifisial secara bijak dalam kehidupan sehari-hari.',
        elements: [
          {
            name: 'Berpikir Komputasional',
            content:
              'Murid mampu memahami permasalahan sederhana dalam kehidupan sehari-hari, menerapkan pemecahan masalah secara sistematis, serta menuliskan instruksi logis dan terstruktur menggunakan sekumpulan kosakata atau simbol.',
          },
          {
            name: 'Literasi Digital',
            content:
              'Murid mampu memahami konsep dasar, manfaat, dan dampak teknologi digital, memahami sistem komputer tingkat pradasar, menerapkan pengamanan informasi pribadi dalam komunikasi daring, memanfaatkan internet, serta memproduksi dan mendiseminasi konten digital dalam bentuk teks dan gambar.',
          },
          {
            name: 'Literasi dan Etika Kecerdasan Artifisial',
            content:
              'Murid mampu memahami konsep Kecerdasan Artifisial (KA) sederhana, manfaat dan dampaknya pada kehidupan sehari-hari, prinsip bahwa KA dikembangkan untuk kesejahteraan manusia dan tidak merugikan manusia, perbedaan penginderaan manusia dan komputer serta mesin cerdas dan non-cerdas, dan memahami etika dasar penggunaan KA seperti empati dan tidak menyakiti orang lain.',
          },
          {
            name: 'Pemanfaatan dan Pengembangan Kecerdasan Artifisial',
            content:
              'Murid mampu menyimulasikan secara sederhana cara kerja KA saat mengenali pola serta belajar memanfaatkan KA untuk penyelesaian masalah dan peningkatan efisiensi pada kehidupan nyata secara bijak.',
          },
        ],
        pdfList: [],
      },
    },
  },
};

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
    if (!Object.keys(entry.phases).length && BSKAP_046_SUPPLEMENTS[subj.slug]) {
      Object.assign(entry, BSKAP_046_SUPPLEMENTS[subj.slug]);
      console.log(`Applied BSKAP 046/H/KR/2025 supplement for ${subj.slug}`);
    } else {
      console.log(`Synced ${subj.slug} (${Object.keys(entry.phases).join(',')})`);
    }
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
