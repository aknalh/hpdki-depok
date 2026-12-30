# HPDKI DPC Kota Depok — Website V3 Integrated Admin

## Perubahan V3
- Logo resmi HPDKI Kota Depok dipasang pada header seluruh halaman publik dan halaman administrator.
- Login administrator diperbaiki: role dibaca dari `public.profiles` berdasarkan `auth.uid()` / user ID Supabase Auth, bukan tabel `user_roles`.
- Session persistence dan pemulihan sesi Supabase diaktifkan.
- Dashboard menggunakan tabel database aktual yang telah diverifikasi: `membership_applications`, `profiles`, `posts`, `programs`, `livestock`, `products`, dan `partnerships`.
- Menu dashboard: Ringkasan, Keanggotaan, Berita, Program, Data Ternak, Produk, Kemitraan, Administrator.
- Form keanggotaan publik diarahkan ke `membership_applications` dengan kolom aktual dan status awal `new`.
- Form kontak membuka WhatsApp Admin karena database aktual belum memiliki tabel pesan kontak.
- Tidak perlu menjalankan ulang `schema_v2.sql` atau membuat tabel `user_roles`.

## Konfigurasi
`assets/config.js` sudah berisi Project URL dan publishable key yang diberikan pemilik proyek. Jangan menambahkan service_role/secret key ke frontend.

## Deploy Netlify
Upload seluruh isi ZIP ini sebagai deploy baru / replace deployment sebelumnya. Pastikan folder `assets` berada pada root publish directory.

URL admin: `/admin.html`

## Login dan pemeriksaan role
1. Login menggunakan akun Supabase Auth yang sudah ada.
2. Dashboard membaca `profiles.id = auth user.id`.
3. Akses diberikan bila `profiles.role` termasuk role staf yang sudah digunakan RLS.
4. Akun Super Admin terverifikasi pada database: `aknalh@gmail.com`, role `super_admin`.

## Catatan penting
- V3 mempertahankan tabel yang sudah ada; tidak membuat schema duplikat.
- Menu Administrator menampilkan profil yang dapat dibaca sesuai RLS. Perubahan role administrator tetap dilakukan melalui SQL Editor oleh pemilik proyek.
- Status pengajuan anggota menggunakan `approved` dan `rejected` pada tombol keputusan. Jika database memiliki constraint status berbeda, sesuaikan nilai status dengan constraint yang berlaku.
- Uji login aktual tetap perlu dilakukan setelah deploy karena sesi/password akun tidak dapat diuji dari source ZIP.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
