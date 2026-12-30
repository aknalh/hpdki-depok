# HPDKI Depok V18.4.3 — Administrator Mobile Layout

## Perubahan
- Menu Administrator pada ponsel menampilkan setiap akun sebagai kartu, bukan tabel lebar yang terpotong.
- Nama, email, nomor anggota, status, role, tanggal daftar, dan aksi tetap tersedia.
- UUID teknis disembunyikan di layar ponsel dan tetap tersedia pada desktop.
- Badge status aktif lebih mudah dibaca.
- Tidak ada perubahan database, RPC, RLS, data anggota, atau nomor keanggotaan.

## Penerapan
Unggah seluruh isi folder `hpdki` ke Netlify menggantikan file lama. Tidak ada migration SQL.

## Verifikasi setelah deploy
Buka Dashboard Admin > Administrator pada ponsel. Pastikan kartu akun tampil tanpa scroll horizontal, nomor anggota dan status terbaca, serta kontrol role dan aksi tetap berfungsi.
