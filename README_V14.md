# HPDKI Depok V14 — Katalog Produk Ringkas

- Kartu produk menampilkan thumbnail, nama, dan harga.
- Deskripsi, kategori, dan tombol kontak penjual berada dalam panel Detail Produk yang dapat dibuka/tutup.
- Pencarian produk berdasarkan nama.
- Pagination maksimal 10 produk per halaman.
- Layout responsif: 2 kolom pada layar HP dan 3 kolom pada layar lebar.
- Data tetap diambil dari tabel Supabase `products` dengan filter `is_published = true`.
- Tidak ada migrasi SQL baru.

Deploy folder `hpdki` sebagai publish directory Netlify.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
