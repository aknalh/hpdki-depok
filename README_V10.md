# HPDKI Depok V10 — Perbaikan media dan dashboard

## Perubahan pada source
- Form Berita, Program, Produk, dan Kemitraan kini menerima gambar langsung dari galeri/kamera perangkat.
- Pratinjau gambar sebelum disimpan; validasi JPG/PNG/WEBP maksimal 5 MB.
- Berita, Program, dan Kemitraan menggunakan bucket publik `hpdki-media`.
- Produk tetap menggunakan bucket `product-images` agar URL gambar produk lama tidak berubah.
- Role `bendahara` diizinkan masuk dashboard sesuai role operasional yang tersedia.
- Penggantian gambar akan menghapus file lama jika URL berasal dari bucket yang digunakan.

## Langkah deployment
1. Jalankan `supabase/migration_v10_media_storage_and_admin_access.sql` di Supabase SQL Editor.
2. Deploy seluruh isi folder `hpdki` ke Netlify (jangan hanya mengganti `admin.js`).
3. Login ulang ke `admin.html`.
4. Uji upload gambar pada Berita, Program, Produk, dan Kemitraan.
5. Uji menu Administrator menggunakan akun dengan role `super_admin`.

## Catatan menu Administrator
Menu Administrator tetap hanya terlihat untuk `super_admin`. Jika RPC masih menampilkan error setelah V10, salin teks error lengkap dari panel agar perbaikan berikutnya dapat diarahkan ke penyebab yang tepat (fungsi/RLS/struktur tabel), bukan menebak.

## Keamanan
Jangan pernah memasukkan `service_role` atau secret key ke `assets/config.js`. Gunakan publishable/anon key saja.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
