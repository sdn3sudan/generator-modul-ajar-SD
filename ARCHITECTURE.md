# Arsitektur Sistem — Generator Modul Ajar SD Kemendikdasmen

## 1. Ringkasan Eksekutif

Aplikasi **Generator Modul Ajar SD (Kelas 1–6)** menyusun dokumen **Perencanaan Pembelajaran Mendalam** jenjang Sekolah Dasar (Fase A, B, dan C) dengan mengambil data **Capaian Pembelajaran (CP)**, **Tujuan/Karakteristik Mata Pelajaran (SLA)**, dan **Katalog Buku Teks Resmi (SIBI)** langsung dari pusat data Kemendikdasmen. Format pratinjau dan cetak A4 dirancang mengikuti struktur dokumen Perencanaan Pembelajaran Mendalam (Identifikasi, Desain Pembelajaran, Pengalaman Belajar, dan Asesmen Pembelajaran).

---

## 2. Arsitektur & Alur Data

Server Node.js (`server.mjs`) bertindak sebagai static file server sekaligus *CORS proxy* ke endpoint resmi Kemendikdasmen karena portal `guru.kemendikdasmen.go.id` tidak mengirim header `Access-Control-Allow-Origin` ke browser lokal.

```mermaid
flowchart LR
  UI["Browser UI (public/index.html, app.js)"] -->|"GET /api/kemendikdasmen/cp"| Proxy["Node Proxy (server.mjs)"]
  UI -->|"GET /api/kemendikdasmen/buku"| Proxy
  Proxy -->|"Live JSON CP & ATP"| Guru["guru.kemendikdasmen.go.id"]
  Proxy -->|"Live SLA Mapel"| API["api.pendidikan.go.id"]
  Proxy -->|"Live Katalog Buku SD"| SIBI["api.buku.cloudapp.web.id"]
  Proxy -.->|"Fallback jika offline"| Cache["public/data/kemendikdasmen-cache.json"]
  UI -->|"Pemetaan Materi & Langkah"| Map["public/data/sd-curriculum-map.js"]
```

---

## 3. Integrasi Pusat Data Kemendikdasmen

| Sumber Data | Endpoint Resmi | Data yang Diambil | Perilaku Fallback |
|---|---|---|---|
| Portal CP & ATP Kemendikdasmen | `https://guru.kemendikdasmen.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/subject/{slug}/fase-{a\|b\|c}.json` | `generalInfo`, `elements` (elemen + teks CP resmi), `pdfList` | `public/data/kemendikdasmen-cache.json` |
| API Kurikulum Pendidikan | `https://api.pendidikan.go.id/curriculums/v2/public/subject-learning-achievements/subjects/{label}` | `rational`, `characteristic`, `learningObjective` | `public/data/kemendikdasmen-cache.json` |
| Katalog SIBI Kemendikdasmen | `https://api.buku.cloudapp.web.id/katalog/books` | Judul buku teks resmi SD/MI Kurikulum Merdeka | `public/data/kemendikdasmen-cache.json` |

Pembaruan snapshot offline dapat dijalankan kapan saja melalui:
```powershell
node scripts/sync-kemendikdasmen.mjs
```

---

## 4. Komponen Inti

1. **`server.mjs`**:
   - Mengekspor `createServer()` untuk pengujian maupun eksekusi langsung pada `http://127.0.0.1:3456`.
   - Menyediakan in-memory cache (`TTL_MS = 1 jam`) untuk mengurangi latensi pemanggilan berulang ke server Kemendikdasmen.
2. **`public/data/sd-curriculum-map.js`**:
   - `getFaseByKelas(kelas)`: memetakan Kelas `1–2 → A`, `3–4 → B`, `5–6 → C`.
   - `getTopicsForSubjectAndClass(subjectSlug, kelas, cpElements)`: mengembalikan daftar Bab/Tema/Judul Materi resmi untuk 16 mata pelajaran SD (dengan fallback dinamis berbasis elemen CP Kemendikdasmen bagi mata pelajaran tanpa daftar bab eksplisit).
   - `matchElementCP(topic, cpData)`: mencocokkan `elemenHint` materi terpilih terhadap elemen CP resmi dari Kemendikdasmen.
   - `buildModulePlan(...)`: menghasilkan ATP, rekomendasi 8 Dimensi Profil Lulusan (DPL 1–8), Lintas Disiplin Ilmu, Kerangka Pembelajaran, langkah Pembelajaran Mendalam (*Memahami, Mengaplikasi, Merefleksi*) per pertemuan, dan Asesmen (*Awal, Proses, Akhir*) sesuai CP dan TP terpilih.
3. **`public/index.html`, `public/app.js`, `public/style.css`**:
   - Panel editor reaktif di sisi kiri dan pratinjau A4 real-time di sisi kanan.
   - `@media print` menggunakan `print-color-adjust: exact` agar warna shading biru-abu (`#e8eef5`) pada tabel Identifikasi, Desain Pembelajaran, Pengalaman Belajar, dan Asesmen tercetak konsisten.

---

## 5. Pengoperasian & Pemeliharaan

- **Menjalankan aplikasi**: `node server.mjs`, lalu buka `http://127.0.0.1:3456`.
- **Menjalankan verifikasi**: `node --test tests/verify.mjs`.
- **Risiko & Batasan**: Ketersediaan mode *live* bergantung pada akses jaringan ke domain `*.kemendikdasmen.go.id` dan `api.pendidikan.go.id`; jika skema URL pada portal Kemendikdasmen berubah di masa mendatang, cukup perbarui `cpUrl` di `server.mjs` dan `scripts/sync-kemendikdasmen.mjs`.
