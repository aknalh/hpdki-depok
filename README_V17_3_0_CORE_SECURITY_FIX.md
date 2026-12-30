# HPDKI Depok V17.3.0 — Core Security Fix

## Perbaikan
1. Menambahkan trigger database untuk mencegah anggota biasa memublikasikan data ternaknya sendiri melalui REST/API.
2. Data ternak yang diedit anggota otomatis kembali menjadi draft (`is_published=false`) untuk diverifikasi admin.
3. Anggota tidak dapat mengubah `owner_id`, `owner_member_id`, atau penanda `is_demo` melalui operasi INSERT/UPDATE.
4. Memperbaiki RPC `get_hpdki_member_directory()` agar nomor WhatsApp yang sudah disimpan dapat ditampilkan hanya untuk anggota aktif yang mengizinkan profil publik. Email akun tetap tidak dikembalikan.

## Dampak dan perlindungan data
- Tidak menghapus atau mereset data anggota, nomor anggota, data ternak, berita, produk, program, maupun kemitraan.
- Hak admin data ternak dan pengurus yang telah diizinkan tetap dipertahankan.
- Edit data ternak oleh anggota mengembalikan status publikasi ke draft agar perlu pemeriksaan admin kembali.

## Urutan penerapan
1. Backup database Supabase.
2. Pastikan project Supabase yang dipilih adalah project HPDKI Depok.
3. Jalankan `supabase/migration_v17_3_0_core_security_fix.sql` melalui SQL Editor.
4. Pastikan eksekusi berakhir sukses/COMMIT.
5. Deploy seluruh isi folder source ke Netlify.
6. Uji sebagai anggota aktif: tambah ternak, edit ternak, pastikan data tetap draft.
7. Uji sebagai admin data ternak: verifikasi dan publikasikan data.
8. Uji direktori publik dengan anggota yang `public_profile=true` dan yang `public_profile=false`; hanya anggota yang mengizinkan publikasi yang boleh menampilkan nomor WhatsApp.

## Validasi source
- Seluruh file JavaScript diperiksa dengan `node --check`.
- Migrasi SQL belum dijalankan pada Supabase pengguna; hasil produksi harus diverifikasi setelah penerapan.
