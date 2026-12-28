<div align="center">

<img src="logo-full.png" width="360" alt="Logo FotoKit">

# FotoKit

**Alat foto dan dokumen gratis, semua diproses di HP kamu.**

Tanpa daftar akun. Tanpa iklan. Tanpa upload.

[ Buka FotoKit ](https://aryaa23.github.io/fotokit/) · [Laporkan masalah](https://github.com/aryaa23/fotokit/issues)

[![Live](https://img.shields.io/badge/live-aryaa23.github.io%2Ffotokit-0F766E?style=flat-square)](https://aryaa23.github.io/fotokit/)
[![PWA](https://img.shields.io/badge/PWA-bisa%20diinstall-0F766E?style=flat-square)](#)
[![License](https://img.shields.io/badge/license-MIT-0F766E?style=flat-square)](LICENSE)

</div>

---

## Tentang

FotoKit adalah tools foto dan dokumen berbahasa Indonesia untuk orang awam, terutama pelamar kerja yang sering berurusan dengan pas foto, berkas lamaran, dan batas ukuran upload. Semua alat berjalan langsung di browser HP, jadi file tidak pernah meninggalkan perangkat.

## Fitur

### Foto

- **Kompres foto** — banyak sekaligus termasuk HEIC dari iPhone, target 100 KB sampai 1 MB, hasil tampil ukuran sebelum dan sesudah
- **Pas foto** — ukuran 2x3, 3x4, 4x6, background dihapus otomatis dengan AI, latar merah atau biru, bisa zoom dan hapus objek sisa
- **Hapus background** — model AI berjalan di HP, hasil PNG transparan
- **Putar dan potong** — rapikan foto miring, cubit untuk zoom
- **Ubah format** — JPG, PNG, dan WebP

### Dokumen

- **Foto jadi PDF** — banyak foto jadi satu PDF A4
- **Gabung PDF** — CV, ijazah, dan KTP jadi satu berkas
- **Perkecil PDF** — biar lolos batas upload
- **Foto jadi teks** — OCR dokumen bahasa Indonesia dan Inggris
- **Tanda tangan** — gambar tanda tangan, unduh PNG transparan

## Cara pakai

1. Buka [aryaa23.github.io/fotokit](https://aryaa23.github.io/fotokit/)
2. Pilih foto atau PDF dari beranda, alat yang cocok langsung ditampilkan
3. Proses, lalu unduh hasilnya

FotoKit juga bisa diinstall sebagai aplikasi dari menu browser, tanpa lewat Play Store.

## Privasi

- Foto dan dokumen **tidak pernah diupload** ke server mana pun
- **Tidak ada database** dan tidak ada penyimpanan data pengguna
- Tidak ada akun, pelacakan, atau analitik
- Model AI hapus background diunduh sekali sekitar 80 MB, lalu berjalan di perangkat
- Satu-satunya yang tersimpan di browser adalah cache aplikasi agar bisa dibuka lagi dengan cepat

## Teknologi

HTML, CSS, dan JavaScript polos tanpa framework dan tanpa backend. PWA yang dihosting gratis di GitHub Pages, kode dipisah per alat di folder `js/`.

## Kredit

Kode FotoKit ditulis sendiri, dengan ide dan library open source dari:

- [Pic Smaller](https://github.com/joye61/pic-smaller) (MIT) — inspirasi kompres banyak foto dan dukungan HEIC
- [IMG.LY background-removal](https://github.com/imgly/background-removal-js) (AGPL) — model AI hapus background di browser
- [heic2any](https://github.com/alexcorvi/heic2any) (MIT) — konversi foto HEIC iPhone
- [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0) — OCR teks dari foto
- [pdf-lib](https://github.com/Hopding/pdf-lib) (MIT) dan [PDF.js](https://github.com/mozilla/pdf.js) (Apache-2.0) — gabung dan perkecil PDF
- [jsPDF](https://github.com/parallax/jsPDF) (MIT) — foto jadi PDF

## Lisensi

Kode FotoKit berlisensi [MIT](LICENSE). Library pihak ketiga mengikuti lisensinya masing-masing, termasuk IMG.LY background-removal yang berlisensi AGPL.

---

<div align="center">
<sub>Made with ☕ by <a href="https://linktr.ee/ryaagoods">RyaaGoods</a> · © 2026 fotokit</sub>
</div>
