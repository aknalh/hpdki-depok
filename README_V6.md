# HPDKI Depok V6 — Pengelolaan & Publikasi Berita

- Dashboard > Berita memiliki tombol Edit dan Hapus untuk setiap berita.
- Edit memuat data terpilih ke formulir; Simpan perubahan memperbarui baris yang sama.
- Hapus meminta konfirmasi sebelum menghapus berita.
- Halaman berita.html mengambil data tabel `posts` dengan filter `status = 'published'`, mengurutkan berita terbaru, dan menampilkan tanggal, judul, ringkasan, gambar sampul, serta isi berita.
- Draft tidak ditampilkan kepada pengunjung.

## Pemasangan
1. Upload isi folder `hpdki` ke Netlify sebagai deploy baru.
2. Tidak ada migrasi SQL baru untuk V6. Fitur menggunakan tabel `posts` dan RLS yang sudah ada.
3. Pastikan berita yang ingin ditampilkan berstatus `published` (Terbit), bukan `draft`.
4. Jika halaman publik menampilkan error izin, pastikan policy SELECT tabel `posts` mengizinkan publik membaca baris dengan `status = 'published'`.

## Validasi
- `assets/admin.js` lolos `node --check`.
- `assets/app.js` lolos `node --check`.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
