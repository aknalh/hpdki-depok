# HPDKI Depok V7 — Dashboard Operasional Terintegrasi

## Isi pengembangan
- Program: CRUD + draft/terbit; halaman Program Kerja membaca `programs` berstatus `published` atau `completed`.
- Produk: CRUD + publikasi; halaman `produk.html` menampilkan produk `is_published=true`.
- Data Ternak: CRUD + flag publikasi; halaman `peternak.html` menampilkan kolom listing publik melalui RLS (tanpa owner UUID).
- Kemitraan: CRUD + publikasi; halaman `kemitraan.html` menampilkan mitra yang diterbitkan.
- Administrator: Super Admin dapat melihat semua akun Auth, mengubah role operasional, dan menghapus akun beserta data keanggotaan terkait.
- Berita dan keanggotaan V6 tetap dipertahankan.

## Pemasangan
1. Jalankan `supabase/migration_v7_dashboard_operasional.sql` setelah migrasi V4 dan V5 (dan migrasi V6 bila ada).
2. Deploy seluruh isi folder `hpdki` ke Netlify. Jangan hanya upload `assets/admin.js`.
3. Pastikan `assets/config.js` masih berisi URL project dan publishable key yang sudah dipakai V6. Jangan masukkan service_role/secret key ke frontend.
4. Login sebagai Super Admin dan uji tiap menu.

## Catatan keamanan Administrator
- Menu Administrator hanya muncul untuk role `super_admin`.
- Role yang dapat diberikan dari UI: `user`, `ketua`, `sekretaris`, `bendahara`, `admin_keanggotaan`, `admin_konten`, `admin_data_ternak`. UI tidak dapat memberikan `super_admin`.
- Akun Super Admin dilindungi dari penghapusan/perubahan role melalui RPC ini.
- Penghapusan akun menghapus auth user dan membership application/member directory yang tertaut melalui `user_id`. Jika pengajuan lama belum memiliki `user_id`, relasi tersebut tidak dapat ditebak otomatis dan tidak ikut dihapus.

## Verifikasi
- `node --check assets/admin.js` dan `node --check assets/app.js` lulus.
- Migrasi SQL harus dijalankan pada project Supabase aktif sebelum fitur V7 dapat digunakan.
- Belum ada koneksi langsung untuk mengeksekusi migrasi atau menguji RLS di project produksi.


## V8 — Upload Foto Produk
Form Produk mendukung pemilihan foto dari galeri/kamera HP (JPG/PNG/WEBP, maksimal 5 MB), pratinjau, upload ke Supabase Storage bucket `product-images`, mempertahankan foto lama jika tidak diganti, dan membersihkan foto lama setelah penyimpanan berhasil. Jalankan `supabase/migration_v8_product_storage.sql` sebelum deploy.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
