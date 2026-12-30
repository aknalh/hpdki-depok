# HPDKI Depok V18.1.0 — Database Integrity & Audit

## Fitur
- Tab **Integritas & Audit** hanya tersedia untuk `super_admin`, `ketua`, dan `sekretaris`.
- Pemeriksaan baca-saja: nomor anggota duplikat, relasi pemilik ternak yang tidak valid, populasi kosong/negatif, ternak demo terpublikasi, kandang publik tanpa GPS, serta anggota disetujui tanpa nomor anggota.
- Riwayat perubahan pada `profiles`, `membership_applications`, `member_directory`, `livestock`, `posts`, `programs`, `products`, dan `partnerships`.
- Log menyimpan waktu, aktor, role, tabel, operasi, ID record, dan nama kolom yang berubah. Nilai kolom, email, nomor telepon, alamat, dan isi data pribadi tidak disalin ke log.
- Audit dan pemeriksaan integritas bersifat read-only dari UI.

## Migration
Jalankan satu kali:
`supabase/migration_v18_1_0_database_integrity_audit.sql`

Migration bersifat additive: membuat tabel audit, fungsi trigger, dua RPC terbatas role, dan trigger AFTER pada tabel yang tersedia. Tidak melakukan UPDATE/DELETE terhadap data lama. Audit mulai merekam setelah migration aktif; histori aktivitas sebelumnya tidak dapat direkonstruksi.

## Akses
RPC memvalidasi role di sisi database: `super_admin`, `ketua`, `sekretaris`. Tabel log tidak diberi akses SELECT langsung kepada `anon` atau `authenticated`; pembacaan dilakukan melalui RPC `SECURITY DEFINER` yang memeriksa role.

## Deploy
1. Backup database dan source Netlify.
2. Jalankan migration di Supabase SQL Editor.
3. Pastikan hasil `COMMIT` sukses.
4. Deploy seluruh isi folder `hpdki` ke Netlify.
5. Login sebagai Ketua/Sekretaris/Super Admin → Dashboard Admin → **Integritas & Audit**.
6. Uji juga dengan role selain tiga role tersebut; tab tidak tampil dan RPC harus ditolak.

## Catatan
- Pemeriksaan tidak otomatis memperbaiki temuan. Ini disengaja agar tidak ada perubahan data tanpa persetujuan pengurus.
- Perubahan langsung melalui SQL/layanan backend yang tidak memiliki `auth.uid()` dapat tercatat sebagai aktor sistem.
- Cakupan trigger mengikuti tabel yang tersedia saat migration dijalankan. Jika tabel konten baru ditambahkan kemudian, trigger perlu dipasang pada migration berikutnya.
- Integrasi produksi belum teruji sampai migration dijalankan dan akses diuji pada project Supabase HPDKI.

## Pemeriksaan lokal
`node --check assets/admin.js` berhasil.
