# HPDKI Depok V17.4.2 — Livestock Publish Status & Save Verification

## Perbaikan
1. Status pada tabel Data Ternak sekarang ditentukan langsung dari `livestock.is_published`:
   - `true` = TERPUBLIKASI
   - `false` = DRAFT
   Kolom `status` lain tidak lagi menimpa status publikasi ternak.
2. Simpan admin menggunakan `UPDATE ... SELECT *` dan memeriksa baris hasilnya.
3. Jika update ditolak RLS/trigger atau tidak ada baris yang diperbarui, dashboard menampilkan pesan kegagalan dan tidak memberi pesan sukses palsu.
4. Jika berhasil, dashboard menampilkan konfirmasi eksplisit apakah data tersimpan sebagai DRAFT atau DIPUBLIKASIKAN.
5. Dialog ditutup dan tabel dimuat ulang setelah penyimpanan terverifikasi.

## Deployment
- Tidak ada SQL migration baru pada versi ini.
- Deploy seluruh isi folder source ke Netlify.
- Setelah deploy, lakukan hard refresh atau gunakan Incognito.
- Buka Admin > Data Ternak > Edit / Verifikasi.
- Centang/lepaskan centang publikasi lalu Simpan Perubahan.

## Interpretasi hasil
- Jika muncul `Data berhasil disimpan dan DIPUBLIKASIKAN`, pastikan label tabel berubah menjadi `TERPUBLIKASI`.
- Jika muncul `Tidak ada data yang berhasil diperbarui`, periksa policy UPDATE/SELECT RLS dan role akun admin.
- Jika muncul error Supabase, salin pesan lengkapnya untuk diagnosis. Jangan menjalankan ulang migration lama.
