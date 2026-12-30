# HPDKI Depok V15.3 — Registration, Regional Directory, GPS & Program Management

## Dasar pengembangan
Paket ini melanjutkan source V15.2 yang diterima pada percakapan ini. Struktur folder dan nama file utama dipertahankan.

## Perubahan source yang diterapkan
1. Form registrasi anggota kini meminta email aktif dan memvalidasi format melalui input email HTML.
2. Alamat registrasi dipisah menjadi nama jalan, kelurahan, kecamatan, dan kota/kabupaten.
3. Website pondok ternak tetap opsional. Tersedia tombol WhatsApp langsung ke Aknal (0812-9186-8356) dengan pesan awal.
4. Payload registrasi mengirim email dan seluruh bagian alamat ke Supabase; tidak lagi mengirim `email: null`.
5. Direktori anggota menyediakan pencarian nama, filter kecamatan, dan filter kelurahan yang mengikuti kecamatan terpilih; pagination tetap 10 data.
6. Detail anggota menampilkan informasi wilayah dan tautan website jika tersedia.
7. Dashboard Data Ternak menyediakan input latitude/longitude serta tombol mengambil GPS perangkat saat admin berada di lokasi pondok.
8. Kartu data ternak publik menampilkan tombol Petunjuk Arah Google Maps jika koordinat tersedia dan data dipublikasikan.
9. Dashboard program ditambah metadata tujuan, sasaran, indikator, PIC, status pelaksanaan, program unggulan, dan ringkasan/URL laporan.
10. Halaman Program Kerja menampilkan lima program unggulan dan sepuluh bidang strategis. Konten diberi penanda sebagai kerangka strategis, bukan klaim bahwa semua program sudah disahkan/dilaksanakan.
11. Dashboard Keanggotaan menampilkan email/alamat terstruktur dan menyediakan pengeditan email serta wilayah.
12. Label kontrol role di baris anggota diperjelas menjadi “Jadikan Admin / Ubah Hak Akses”; opsi `user` menjadi pencabutan role admin.

## Migrasi Supabase
Jalankan file berikut di Supabase SQL Editor setelah V15.2:

`hpdki/supabase/migration_v15_3_registration_regions_gps_programs.sql`

Migrasi menambahkan kolom, indeks, validasi email duplikat, sinkronisasi direktori, RPC direktori yang diperluas, koordinat GPS, metadata program, dan penguatan RPC role. Migrasi tidak menghapus data anggota yang sudah ada.

## Deployment
1. Backup database Supabase terlebih dahulu.
2. Jalankan migrasi V15.3.
3. Deploy isi folder `hpdki` ke Netlify dengan folder tersebut sebagai publish directory.
4. Login sebagai Super Admin, cek Dashboard → Keanggotaan, Program, dan Data Ternak.
5. Uji registrasi baru dengan email yang belum digunakan, lalu pastikan data muncul di Dashboard.
6. Untuk peta, isi koordinat GPS pondok ternak atau gunakan tombol ambil GPS saat perangkat berada di lokasi kandang. Aktifkan publikasi data ternak agar tombol navigasi muncul.

## Hal yang belum dapat dinyatakan PASS
- Migrasi belum dijalankan pada proyek Supabase pengguna karena akses database live tidak tersedia pada sesi ini.
- Integrasi chat anggota (Realtime, presence, unread/read receipts, attachment, push notification) belum diimplementasikan pada source V15.3 ini.
- Alur laporan program yang kompleks (upload dokumen/video, arsip hasil, dan statistik capaian) masih berupa field metadata/ringkasan dan URL dokumen, belum workflow pelaporan penuh.
- Perubahan ini belum diuji pada perangkat Android nyata atau browser lintas perangkat.

## Catatan kompatibilitas
Fitur tetap memakai Supabase PostgreSQL/Auth/Storage yang sudah digunakan source. Paket ini belum merupakan migrasi MySQL atau aplikasi Android Capacitor.


## V15.3.1 — Peta GPS pada registrasi anggota
- Form registrasi menyediakan peta interaktif OpenStreetMap/Leaflet. Pendaftar dapat mengetuk peta, menggeser marker, atau menggunakan GPS perangkat.
- Latitude/longitude disimpan pada `membership_applications`; setelah disetujui, koordinat disinkronkan ke `member_directory` dan dapat dibuka melalui navigasi Google Maps dari detail direktori.
- Pastikan migrasi V15.3 dijalankan ulang (idempotent) sebelum deploy source ini. GPS perangkat memerlukan HTTPS dan izin lokasi.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
