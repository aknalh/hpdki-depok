# HPDKI Depok V18.4.2 — Admin Membership Count Fix

Basis: V18.4.1 Admin Dashboard Image Handler Fix.

## Tujuan
Memisahkan jumlah akun website dari jumlah anggota HPDKI yang sebenarnya.

## Perubahan
- RPC `admin_list_registered_users()` kini menentukan status keanggotaan dari `member_directory` dan `membership_applications`.
- `profiles.membership_status` tidak lagi dianggap bukti bahwa seseorang telah mengajukan atau menjadi anggota.
- Akun tanpa pengajuan dan tanpa direktori anggota ditampilkan sebagai `non-member`.
- Akun dengan pengajuan nyata mengikuti status pengajuan terbaru.
- Keanggotaan aktif mengikuti `member_directory.membership_status = 'active'`.
- UI menampilkan jumlah akun website, anggota aktif, pengajuan menunggu, dan akun belum menjadi anggota.
- Role administrator tetap ditampilkan terpisah.

## Data safety
Tidak menghapus atau mengubah akun, profil, pengajuan, direktori anggota, role, maupun nomor keanggotaan.

## Penerapan
Jalankan `supabase/migration_v18_4_2_admin_membership_count_fix.sql` di Supabase SQL Editor, lalu deploy ZIP ini ke Netlify.

## Validasi
Pemeriksaan statis source dan arsip dilakukan. Pengujian browser dan database produksi harus dilakukan setelah migrasi dan deployment.
