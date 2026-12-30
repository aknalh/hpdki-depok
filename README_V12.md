# HPDKI Depok V12 — Dashboard Role, Sinkronisasi Anggota, dan Media

## Perbaikan source
- Navigasi dashboard sekarang disaring berdasarkan role yang sudah digunakan di Supabase.
- Ringkasan hanya menghitung tabel yang dapat diakses role tersebut agar dashboard tidak gagal dimuat karena query lintas kewenangan.
- `admin_data_ternak` hanya melihat menu Ringkasan dan Data Ternak.
- `admin_keanggotaan` hanya melihat Ringkasan dan Keanggotaan.
- `admin_konten` hanya melihat Ringkasan dan Berita.
- `ketua` dan `sekretaris` melihat Ringkasan, Keanggotaan, Berita, dan Data Ternak.
- `bendahara` melihat Ringkasan. Hak tambahan tidak diasumsikan karena belum ada policy RLS operasional yang diberikan untuk role ini.
- Super Admin tetap melihat seluruh modul.
- Pemilih file gambar tidak lagi dipaksa membuka kamera; pengguna HP dapat memilih galeri atau kamera dari pemilih file perangkat.
- Daftar anggota pada dashboard menunjukkan apakah anggota memberi persetujuan publikasi profil.
- Pengurus keanggotaan dapat menghubungkan anggota approved dengan akun login yang sudah terdaftar.

## Perbaikan database wajib
Jalankan `supabase/migration_v12_dashboard_member_link.sql` satu kali melalui Supabase SQL Editor.
Migrasi ini:
1. Memberikan `admin_data_ternak` hak SELECT terbatas atas anggota aktif agar dropdown pemilik ternak dapat dimuat. Tidak memberi hak edit/hapus direktori.
2. Menyediakan RPC aman bagi pengurus keanggotaan untuk melihat akun yang belum terhubung.
3. Menyediakan RPC untuk menghubungkan akun Auth dengan pengajuan yang sudah approved.

## Catatan perilaku
- `livestock.owner_id` tetap menyimpan `auth.uid()`. Ini dipertahankan karena RLS data ternak memeriksa `owner_id = auth.uid()`.
- Pengajuan publik yang dibuat tanpa login memiliki `user_id = NULL`. Anggota harus memiliki akun login terlebih dahulu, kemudian pengurus menghubungkan akun itu dari menu Keanggotaan.
- Direktori publik tetap hanya menampilkan anggota aktif yang secara eksplisit menyetujui `public_profile = true`. Migrasi ini tidak mengubah persetujuan privasi.
- Source tidak berisi service-role key. Semua operasi tetap melalui Supabase Auth, RPC terotorisasi, dan RLS.

## Pemeriksaan
- `assets/admin.js` lolos pemeriksaan sintaks JavaScript (`node --check`).
- Migrasi SQL belum dijalankan pada proyek Supabase pengguna; jalankan sebelum menguji fitur sinkronisasi.
- Uji login per role dan upload media langsung di perangkat serta proyek Supabase setelah deploy.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
