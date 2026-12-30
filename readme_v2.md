# HPDKI DPC Kota Depok — Website V2

## Fitur V2
- Login administrator melalui `admin.html` (alamat: `https://hpdkidepok.netlify.app/admin.html`).
- Autentikasi email/password Supabase Auth.
- Verifikasi role di tabel `user_roles`: `super_admin` dan `admin_dpc`.
- Dashboard ringkasan, pendaftaran anggota (terima/tolak), pesan masuk, CRUD berita, program, dan direktori ternak.
- Formulir publik menyimpan pendaftaran/pesan ke Supabase setelah konfigurasi.
- Kontak Admin Ust. Zaki: +62 817-0500-039 (`https://wa.me/628170500039`).

## Aktivasi wajib sebelum login/database bekerja
1. Buka proyek Supabase `hpdkidepok`.
2. Buka SQL Editor dan jalankan seluruh isi `supabase/schema_v2.sql`.
3. Buka Authentication > Users > Add user, buat akun email/password untuk Super Admin.
4. Pada bagian BOOTSTRAP SUPER ADMIN di SQL, ganti `GANTI_DENGAN_EMAIL_SUPERADMIN` dengan email akun tadi, lalu jalankan query INSERT bootstrap itu.
5. Buka Project Settings > API. Salin Project URL dan Publishable key (atau anon key lama).
6. Isi `assets/config.js`:
   - `supabaseUrl`: URL proyek, misalnya `https://xxxxx.supabase.co`
   - `supabaseAnonKey`: publishable key/anon key
   Jangan pernah memasukkan `service_role` atau secret key di file frontend.
7. Upload seluruh isi folder V2 ke Netlify (replace deployment sebelumnya).

## URL panel
`https://hpdkidepok.netlify.app/admin.html`

## Catatan keamanan
- Jangan membuat akun admin lewat formulir publik.
- Role administrator ditentukan oleh `user_roles`, bukan dari email yang diketik di browser.
- Pengunjung hanya boleh INSERT formulir dan membaca konten terbit.
- Administrator terverifikasi dapat membaca data privat dan mengelola konten melalui RLS.
- Role hanya dapat diberikan oleh pemilik proyek melalui Supabase SQL Editor.
- Sebelum digunakan resmi, aktifkan email confirmation sesuai kebijakan organisasi dan gunakan password unik kuat.

## Struktur
- Halaman publik V1 tetap dipertahankan.
- `admin.html`, `assets/admin.js`, `assets/admin.css`: dashboard.
- `supabase/schema_v2.sql`: schema, RLS, role dan bootstrap super admin.


V16.6.1: Perapihan kartu direktori anggota. Foto di kiri; nama dan nomor anggota di kolom kanan; tombol Info detail rata kanan.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
