<div align="center">

<img src="logo-full.png" width="420" alt="Logo FotoKit">

# FotoKit

**Alat foto gratis, semua di HP.**

Tools foto gratis buat orang awam. Semua proses di HP kamu, foto tidak diupload ke mana pun.

[![Live](https://img.shields.io/badge/live-aryaa23.github.io%2Ffotokit-3478F6?style=flat-square)](https://aryaa23.github.io/fotokit/)
[![PWA](https://img.shields.io/badge/PWA-installable-FFE28A?style=flat-square)](#)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)

</div>

---

## Tentang

FotoKit adalah tools foto sederhana berbahasa Indonesia untuk kebutuhan sehari-hari: mengecilkan foto untuk upload lamaran, KTP, atau ijazah, membuat pas foto, mengubah format gambar, dan menghapus background. Tanpa daftar akun, tanpa iklan, tanpa upload.

## Fitur

- **Kompres foto** — bisa banyak sekaligus termasuk HEIC dari iPhone, target 100 KB, 200 KB, 500 KB, atau 1 MB, hasil tampil ukuran sebelum-sesudah dan persen hemat
- **Pas foto** — ukuran 2×3, 3×4, 4×6, latar merah atau biru, posisi wajah bisa digeser
- **Ubah format** — JPG, PNG, dan WebP
- **Hapus background** — otomatis dengan model AI yang berjalan di HP, hasil PNG transparan
- **Foto jadi PDF, gabung PDF, perkecil PDF** — paket dokumen lamaran kerja
- **Foto jadi teks (OCR)** — baca teks dokumen bahasa Indonesia dan Inggris di HP
- **Tanda tangan** — gambar tanda tangan dan unduh PNG transparan

## Privasi: lokal, tidak menyimpan data

Semua pemrosesan berjalan **lokal di browser perangkat pengguna**:

- Foto **tidak pernah diupload** ke server mana pun
- **Tidak ada database** dan tidak ada penyimpanan data pengguna
- Tidak ada akun, tidak ada pelacakan, tidak ada analitik
- Model AI hapus background diunduh sekali lalu berjalan di perangkat; foto tetap di perangkat
- Satu-satunya yang tersimpan di browser adalah cache aplikasi PWA agar bisa dibuka lagi dengan cepat

## Open source

Kode FotoKit sendiri berlisensi **MIT**; library pihak ketiga mengikuti lisensinya masing-masing, termasuk IMG.LY background-removal yang berlisensi **AGPL**. Kode bebas dipelajari, dipakai, diubah, dan dibagikan dengan mencantumkan lisensi aslinya. Lihat file [LICENSE](LICENSE).

## Kredit & Inspirasi

Kode FotoKit ditulis sendiri, dengan ide dan library open source dari:

- [Pic Smaller](https://github.com/joye61/pic-smaller) (MIT) — inspirasi kompres banyak foto sekaligus dan dukungan HEIC
- [IMG.LY background-removal](https://github.com/imgly/background-removal-js) (**AGPL**, bukan MIT) — model AI hapus background yang berjalan di browser
- [heic2any](https://github.com/alexcorvi/heic2any) (MIT) — konversi foto HEIC iPhone di browser
- [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0) — OCR teks dari foto di browser
- [pdf-lib](https://github.com/Hopding/pdf-lib) (MIT) dan [PDF.js](https://github.com/mozilla/pdf.js) (Apache-2.0) — gabung dan perkecil PDF

## Teknologi

HTML, CSS, dan JavaScript polos tanpa framework dan tanpa backend. PWA yang bisa diinstall di Android dan iPhone, dihosting gratis di GitHub Pages.

---

<div align="center">
<sub>Made with ☕ by <a href="https://linktr.ee/ryaagoods">RyaaGoods</a> · © 2026 fotokit</sub>
</div>
