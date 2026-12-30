# HPDKI Depok V17.3.1 — Unggah Foto Peternakan

## Perubahan
- Form Data Peternakan anggota tidak lagi meminta URL foto.
- Anggota memilih foto dari galeri/penyimpanan perangkat (JPG, PNG, WEBP, maks. 5 MB).
- Foto diunggah ke Supabase Storage bucket `hpdki-media`, folder per-user `USER_ID/livestock/`.
- Aplikasi menyimpan URL publik yang dibuat otomatis oleh Supabase pada kolom `livestock.photo_url`; pengguna tidak memasukkan URL.
- Foto yang sudah tersimpan ditampilkan saat anggota membuka/mengedit data.
- Form admin Data Ternak sudah memakai file picker dan tetap menggunakan upload Storage.
- Kolom Website Peternakan tetap berupa URL karena memang tautan website.

## Migrasi Supabase
1. Backup database terlebih dahulu.
2. Jalankan `supabase/migration_v17_3_1_member_livestock_photo_upload.sql` di Supabase SQL Editor.
3. Pastikan query berhasil tanpa error.

## Deploy
Upload seluruh isi folder `hpdki` ke Netlify.

## Catatan
- Tidak menghapus atau mengubah data anggota, nomor anggota, atau data ternak yang sudah ada.
- URL foto lama tetap dapat ditampilkan; foto baru harus diunggah melalui file picker.
- Foto disimpan di Supabase Storage, bukan browser localStorage, agar dapat diakses lintas perangkat.
