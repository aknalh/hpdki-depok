# HPDKI Depok V17.0 — Livestock Management

## Isi pembaruan
- Dashboard Admin > Data Ternak: tambah/edit/hapus, pemilik anggota, populasi, stok tersedia, tujuan usaha, lokasi, foto, status publikasi, dan penanda Data Demo.
- Member Center > Peternakan Saya: anggota aktif dapat mengirim dan memperbarui data peternakan miliknya. Pengiriman anggota selalu menjadi draft (`is_published=false`) sampai diverifikasi admin.
- Direktori publik membaca data ternak yang sudah dipublikasikan dan menampilkan nama peternakan, jenis/ras, populasi, jumlah tersedia, tujuan, wilayah, foto, serta label DATA DEMO.
- Delapan data demo ditambahkan idempotently oleh migrasi SQL. Data demo tidak memiliki owner akun/anggota dan ditandai `is_demo=true`.
- Data produk, berita, program, kemitraan, profil, akun, dan keanggotaan tidak dihapus atau diubah.

## Urutan penerapan
1. Buka Supabase project HPDKI Depok yang benar.
2. Buka SQL Editor, jalankan seluruh isi `supabase/migration_v17_0_livestock_management.sql` satu kali. Migrasi aman dijalankan ulang; baris demo tidak diduplikasi berdasarkan nama peternakan.
3. Jika SQL berhasil, deploy seluruh isi ZIP ini melalui Netlify Drop ke site HPDKI Depok.
4. Login sebagai Super Admin, buka Dashboard Admin > Data Ternak. Pastikan delapan data demo tampil dengan label Data Demo.
5. Buka halaman publik Peternak & Usaha untuk memeriksa kartu data demo.
6. Login menggunakan akun anggota aktif untuk menguji Member Center > Peternakan Saya. Data baru tersimpan sebagai draft dan tidak tampil publik sampai admin mengaktifkan publikasi.

## Catatan penting
- Data demo adalah data fiktif untuk latihan, bukan klaim jumlah ternak atau daftar peternak nyata. Hapus baris dengan `is_demo=true` setelah data riil siap digunakan.
- Data demo diberi `is_published=true` agar dapat dipelajari di halaman publik; label DATA DEMO selalu ditampilkan.
- Populasi (`count`) berbeda dari stok yang tersedia dijual (`available_count`).
- Foto contoh menggunakan URL gambar ilustratif eksternal. Admin dapat menggantinya dengan foto asli melalui input Foto Peternakan.
- SQL tidak dijalankan otomatis oleh paket. Pengguna harus menjalankannya di SQL Editor dan memeriksa hasilnya sebelum deploy.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
