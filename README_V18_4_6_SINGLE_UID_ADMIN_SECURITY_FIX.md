HPDKI DEPOK — V18.4.6

Tujuan:
- Satu UID Auth hanya ditampilkan satu kali pada menu Administrator.
- Data keanggotaan dibaca dari member_directory, dengan membership_applications sebagai fallback.
- Pemeriksaan private.has_role(['super_admin']) tetap dilakukan di sisi database sebelum data dikembalikan.
- Tidak menghapus atau mengubah akun, role, profil, pengajuan, direktori, maupun nomor anggota.

Urutan penerapan:
1. Jalankan SQL `supabase/migration_v18_4_5_single_uid_admin_membership.sql` di Supabase SQL Editor.
2. Pastikan query berhasil tanpa error.
3. Deploy isi folder `hpdki` ke Netlify sesuai metode deploy proyek.
4. Buka kembali menu Administrator dan lakukan hard refresh.

Hasil yang diharapkan berdasarkan audit saat ini: 2 akun website dan 2 kartu unik (Zen Malik dan Aknalh). Aknalh tetap super_admin dan anggota aktif.

Catatan: verifikasi hasil akhir harus dilakukan pada website setelah SQL dan deploy diterapkan.
