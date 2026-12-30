# HPDKI Depok V15 — Perbaikan Data Ternak & Kemitraan

## Isi V15
- Perbaikan akses baca dan kelola data ternak dashboard berdasarkan `profiles.role` untuk `super_admin`, `ketua`, `sekretaris`, dan `admin_data_ternak`.
- Perbaikan akses baca direktori anggota aktif untuk dropdown pemilik ternak.
- Halaman Kemitraan memuat tujuan, manfaat, enam kategori, bentuk kerja sama, calon mitra, enam langkah pendaftaran, dan biaya.
- Formulir pendaftaran menyimpan pengajuan melalui RPC dan memberikan nomor registrasi.
- Pengurus `super_admin`, `ketua`, dan `sekretaris` dapat meninjau pengajuan melalui Dashboard > Kemitraan.
- Pengajuan disetujui dapat dibuat menjadi draft profil mitra; publikasi tetap harus diaktifkan manual.
- Pendaftaran dan verifikasi awal GRATIS (Rp0). Tarif promosi Rp300.000/3 bulan adalah usulan dan menunggu persetujuan resmi pengurus.

## Instalasi
1. Backup source dan database sebelum deploy.
2. Jalankan `supabase/migration_v15_livestock_and_partnerships.sql` di Supabase SQL Editor.
3. Pastikan query selesai tanpa error.
4. Deploy isi folder `hpdki` ke Netlify (publish directory: `hpdki`).
5. Login sebagai Super Admin/Ketua/Sekretaris untuk memeriksa daftar pengajuan kemitraan. Role Admin Data Ternak hanya mendapatkan modul ternak.

## Catatan data ternak
- Migrasi tidak menghapus atau mengubah tiga data ternak yang sudah ada.
- Dashboard menampilkan seluruh baris yang dapat diakses sesuai role, termasuk data belum dipublikasikan.
- Dropdown pemilik hanya dapat memilih anggota aktif yang sudah terhubung dengan akun Auth (`member_directory.user_id`). Anggota tanpa tautan akun harus dihubungkan melalui menu Keanggotaan terlebih dahulu karena `livestock.owner_id` menyimpan UUID akun pemilik.

## Catatan kemitraan
- Form pendaftaran menyimpan pengajuan ke `partnership_applications` melalui RPC tervalidasi.
- Proposal/company profile dapat dikirim sebagai link atau unggahan PDF/DOC/DOCX/PPT/PPTX/XLS/XLSX maksimal 10 MB. Berkas disimpan pada bucket private dan hanya reviewer berwenang yang dapat membuka tautan sementara.
- Profil mitra tidak otomatis dipublikasikan setelah disetujui. Pengurus membuat draft profil, memeriksa isi, lalu mengaktifkan publikasi.
- Tarif promosi Rp300.000 per 3 bulan adalah usulan, bukan tarif resmi sebelum disahkan pengurus.

## Regression checks
- JavaScript syntax check dan ZIP integrity diperiksa lokal.
- Migrasi Supabase, tes login per role, dan verifikasi data produksi harus dilakukan setelah SQL dijalankan; belum dapat diklaim PASS dari lingkungan lokal.

## Hotfix V15.1 — anggota belum terhubung akun
Jika anggota aktif tidak muncul pada dropdown pemilik ternak, gunakan migrasi `supabase/migration_v15_1_livestock_owner_member.sql`. Hotfix menambahkan relasi `owner_member_id` agar data ternak dapat ditautkan ke direktori anggota walaupun `user_id` masih NULL. Dropdown mengambil semua anggota aktif melalui RPC yang memeriksa role memakai `private.has_role()`.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
