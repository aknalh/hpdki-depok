# HPDKI Depok V17.7.3 — Official Logo Embedded in PDF

## Perbaikan
- Mengganti aset logo laporan dengan file logo resmi HPDKI Kota Depok yang diberikan pengguna.
- Logo di-embed langsung sebagai data URI di handler PDF; proses ekspor tidak lagi bergantung pada pemuatan file logo dari path relatif.
- Menambahkan cache-buster `app.js?v=17.7.3-official-logo` agar browser mengambil kode PDF terbaru.
- Kop PDF menggunakan identitas hijau tua dengan aksen emas dan logo resmi hitam-kuning.
- Struktur laporan dua halaman, ringkasan statistik, sebaran wilayah, tren, dan rincian kandang tetap dipertahankan.

## Deploy dan uji
1. Backup source/deploy saat ini.
2. Ekstrak ZIP dan upload seluruh isi folder `hpdki` ke Netlify (index.html di root deploy).
3. Pastikan deploy berstatus Published.
4. Buka halaman Statistik Ternak dengan Incognito atau hard refresh.
5. Tekan Unduh PDF.
6. Periksa bahwa logo HPDKI Kota Depok tampil di kop pada setiap halaman dan tabel memakai tema hijau-emas.

Tidak ada perubahan SQL atau database.
