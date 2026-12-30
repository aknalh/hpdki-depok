# HPDKI Depok V18.4.4 — Admin Summary & Safety

## Perubahan
1. Ringkasan Administrator ditampilkan sebagai tiga kartu metrik: anggota aktif, pengajuan menunggu yang terhubung ke akun website, dan akun belum menjadi anggota.
2. Akun Super Admin tetap dilindungi dari penghapusan melalui menu Administrator.
3. Akun yang sedang login tidak dapat menghapus dirinya sendiri melalui menu Administrator.
4. Akun Super Admin yang sedang login tidak dapat menurunkan role dirinya sendiri melalui menu ini.
5. Tidak ada perubahan database, RPC, RLS, data anggota, atau nomor keanggotaan.

## Catatan akurasi hitungan
Metrik pengajuan menunggu pada kartu ini menghitung pengajuan berstatus pending yang terhubung ke akun website, sesuai data yang dikembalikan RPC admin_list_registered_users. Pengajuan yang belum memiliki user_id tidak tercakup pada metrik tersebut.

## Penerapan
Unggah seluruh isi folder `hpdki` ke Netlify, menggantikan file lama. Tidak ada migration SQL untuk versi ini.

## Batas perlindungan
Perlindungan diri sendiri pada versi ini diterapkan pada antarmuka Administrator. Kebijakan otorisasi server-side tetap bergantung pada implementasi RPC `set_registered_user_role` dan `delete_registered_user`; tidak ada perubahan definisi RPC pada paket ini.
