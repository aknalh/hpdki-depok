# HPDKI Depok V11 — Data Ternak & Website Pondok Ternak

## Perubahan
- Dropdown pemilik data ternak mengambil nama anggota aktif dari `member_directory`, bukan menampilkan UUID dari `profiles`.
- Nama pondok ternak dan nomor anggota ditampilkan sebagai keterangan pilihan.
- Menambahkan field opsional `website_url` pada form Data Ternak.
- Website pribadi ditampilkan sebagai tautan pada kartu data ternak publik jika URL diisi.

## Migrasi Supabase
Jalankan `supabase/migration_v11_livestock_website.sql` melalui Supabase SQL Editor.

Catatan: pilihan pemilik memerlukan anggota aktif di `member_directory` yang sudah terhubung ke akun (`user_id` tidak null). Jika anggota belum terhubung ke akun, anggota tersebut tidak bisa dipilih karena kolom `livestock.owner_id` menyimpan identitas akun pengguna.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
