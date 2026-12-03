# Hijri Converter — Hisab Urfi

Website konversi kalender Masehi ↔ Hijriah menggunakan kalender Hijriah aritmetis (Hisab Urfi) dengan pola kabisat 30 tahun dan Julian Day Number (JDN).

## Fitur

- Konversi Masehi ke Hijriah dan Hijriah ke Masehi.
- Algoritma lokal di browser; tidak memakai API eksternal.
- Pola kabisat 30 tahun: 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, dan 29.
- Detail JDN, status tahun, posisi siklus, dan jumlah hari.
- Tombol tanggal hari ini, tukar arah, reset, dan salin hasil.
- Validasi tanggal Gregorian dan Hijriah.
- Layout responsif untuk desktop dan perangkat seluler.
- Unit test untuk epoch, siklus, konversi dua arah, dan validasi.

## Teknologi

- React + TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Vitest

## Menjalankan secara lokal

Pastikan Node.js 20 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (biasanya `http://localhost:5173`).

## Menjalankan pengujian

```bash
npm test
```

## Build produksi

```bash
npm run build
npm run preview
```

Hasil build akan tersedia di folder `dist/` dan dapat di-deploy ke layanan hosting statis seperti Netlify, Vercel, atau GitHub Pages.

## Konvensi algoritma

- Epoch: 1 Muharam 1 H = 19 Juli 622 M (Gregorian proleptik), JDN 1948440.
- Satu siklus: 30 tahun = 10.631 hari.
- Tahun basitah: 354 hari.
- Tahun kabisat: 355 hari.
- Bulan ganjil: 30 hari; bulan genap: 29 hari; Zulhijah 29/30 hari sesuai status tahun.
- Tanggal sebelum epoch tidak didukung.

## Catatan penggunaan

Hasil kalender Urfi adalah hasil perhitungan aritmetis dan tidak dimaksudkan sebagai pengganti keputusan penetapan awal bulan berdasarkan rukyatul hilal atau otoritas keagamaan. Hasilnya dapat berbeda dari kalender resmi setempat.
