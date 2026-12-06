# Generator Modul Ajar SD (Kelas 1–6) — Kemendikdasmen

Aplikasi web untuk menyusun **Perencanaan Pembelajaran Mendalam (Modul Ajar)** jenjang SD kelas 1–6 dengan data **Capaian Pembelajaran (CP)**, **Tujuan/Karakteristik Mapel**, dan **Buku Teks SIBI** yang diambil dari pusat data Kemendikdasmen, serta format cetak A4 siap PDF.

## Fitur Utama
- **Kelas 1–6 Otomatis ke Fase A/B/C**: 16 mata pelajaran SD resmi Kemendikdasmen.
- **Tema/Judul Materi & CP/ATP Otomatis**: Memilih mapel dan materi otomatis menyesuaikan CP per elemen, ATP, Dimensi Profil Lulusan (DPL 1–8), langkah pembelajaran (*Memahami, Mengaplikasi, Merefleksi*), dan asesmen (*Awal, Proses, Akhir*).
- **Format Cetak A4 Sesuai Standar**: Siap cetak atau simpan ke PDF langsung dari browser.
- **Siap GitHub Pages**: Mendukung mode *static hosting* (GitHub Pages) + sinkronisasi otomatis via GitHub Actions, maupun mode server lokal (`node server.mjs`).

## Cara Publish ke GitHub Pages
1. Buat repository baru di GitHub, lalu unggah seluruh isi folder ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Generator Modul Ajar SD Kemendikdasmen"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
2. Buka **Settings → Pages** pada repository GitHub Anda, lalu ubah **Source** menjadi **GitHub Actions**.
3. Workflow `.github/workflows/deploy-pages.yml` akan otomatis menyinkronkan data Kemendikdasmen, menjalankan tes, dan mempublikasikan situs ke `https://USERNAME.github.io/NAMA-REPO/`.

## Menjalankan Secara Lokal
```bash
npm start
# Buka http://127.0.0.1:3456
```

Untuk menyinkronkan snapshot data Kemendikdasmen secara manual dan menjalankan pengujian:
```bash
npm run sync
npm test
```
