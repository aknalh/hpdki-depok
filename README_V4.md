# HPDKI Depok V4 — Keanggotaan & Direktori Anggota

## Isi perbaikan
- Tombol Setujui/Tolak pada dashboard kini memanggil RPC database, bukan mengubah status aplikasi secara langsung dari browser.
- Persetujuan membuat nomor anggota unik dengan format `HPDKI-DPK-TAHUN-00001` dan menyimpan data anggota pada `member_directory` dalam transaksi database.
- Anggota yang menyetujui publikasi dapat tampil pada `peternak.html`; yang tidak menyetujui tetap tercatat sebagai anggota aktif tetapi tidak ditampilkan.
- Direktori publik hanya menerima kolom nama, nomor anggota, kecamatan/alamat ringkas, jenis usaha/ternak, nama peternakan, dan populasi. Nomor WhatsApp, email, serta isi pesan tidak ditampilkan.
- Penolakan disimpan dengan status `rejected` dan tidak masuk direktori aktif.
- Bila pengajuan kelak ditautkan ke akun Supabase Auth melalui `membership_applications.user_id`, RPC persetujuan juga memperbarui profil akun tersebut menjadi aktif dan mengisi nomor anggota. Pengajuan publik saat ini tidak membuat akun login otomatis.

## Urutan pemasangan
1. Buka Supabase project `abzwgaddpmjkkyslicri` → SQL Editor.
2. Jalankan seluruh isi `supabase/migration_v4_membership_directory.sql` satu kali.
3. Deploy seluruh isi ZIP ini ke site Netlify HPDKI Depok (replace file lama, jangan hanya menyalin beberapa file JS).
4. Buka `admin.html`, login, lalu setujui satu pengajuan uji. Dashboard akan menampilkan nomor anggota yang dihasilkan.
5. Untuk uji direktori publik, centang persetujuan publikasi pada formulir anggota sebelum mengirim. Setelah disetujui admin, buka `peternak.html`.

## Catatan penting tentang akun login
Formulir keanggotaan saat ini adalah formulir pengajuan, bukan pembuatan akun login. Oleh sebab itu, anggota resmi disimpan di `member_directory` dan tidak dibuatkan baris `profiles` palsu. Kolom `user_id` disediakan untuk pengaitan akun yang benar di tahap berikutnya. Jika user_id terhubung, fungsi persetujuan akan memperbarui `profiles` yang sesuai.

## Keamanan
- RPC persetujuan/penolakan memeriksa role `super_admin`, `ketua`, `sekretaris`, atau `admin_keanggotaan` di database.
- Fungsi RPC berjalan sebagai `SECURITY DEFINER`; akses EXECUTE untuk anon/public dicabut.
- Pengunjung publik tidak dapat membaca tabel pengajuan atau informasi kontak anggota melalui direktori.
- Browser tetap menggunakan publishable key, tidak menggunakan service_role/secret key.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
