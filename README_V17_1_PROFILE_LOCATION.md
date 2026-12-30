# HPDKI Depok V17.1.0 — Data Ternak memakai Lokasi Profil Anggota

Perubahan:
- Menghapus tombol Ambil Koordinat GPS dari form Data Ternak.
- Menghapus input Latitude dan Longitude dari form Data Ternak.
- Saat data ternak disimpan, koordinat otomatis dibaca dari `member_directory` berdasarkan anggota pemilik (`owner_member_id`).
- Jika koordinat profil anggota belum diisi, kolom koordinat ternak disimpan NULL; tidak ada GPS yang dijalankan dari form ternak.
- Koordinat anggota tetap dikelola melalui halaman Perbarui Profil.
- Tidak ada perubahan skema/database atau migrasi SQL.

Deploy seluruh isi ZIP ke site Netlify yang sama. Pastikan anggota sudah mengisi Latitude dan Longitude di Perbarui Profil agar lokasi dapat dipakai oleh data ternaknya.

Pemeriksaan: ZIP utuh; pemeriksaan sintaks JavaScript dilakukan terpisah sebelum deploy. Penyimpanan Supabase produksi belum diuji dari lingkungan ini.
