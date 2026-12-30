# HPDKI Depok V18.5.5 — Square YouTube Thumbnail Area

## Perbaikan
- Area playlist di dalam section Video Terbaru tidak lagi menyusut menjadi kolom sempit akibat parent `.youtube-video-list` memakai flex horizontal.
- Embed diberi flex-basis penuh dan lebar maksimum yang sesuai layar.
- Rasio area embed menjadi 1:1 (persegi), termasuk pada layar mobile.
- Catatan/fallback dipindah ke baris berikutnya pada mobile.

## Catatan
Konten di dalam iframe YouTube tetap dikendalikan YouTube dan tidak dapat diubah CSS dari website. Perubahan ini memperbaiki ukuran/proporsi kotak playlist yang tertanam dan mencegah tampilan thumbnail menjadi kolom vertikal sempit. Tampilan thumbnail individual di dalam iframe perlu dikonfirmasi setelah deploy.
