# HPDKI Depok V17.3.5 — Admin UX & GPS Kandang

## Perubahan
- Form admin Data Ternak dirapikan mengikuti pola form Member Center: section Informasi Usaha dan Lokasi & Publikasi, input/dropdown seragam, preview foto, serta kontrol GPS.
- Form anggota mendapat tombol Ambil Lokasi GPS untuk merekam koordinat kandang saat berada di lokasi.
- Latitude/longitude tersimpan pada baris `livestock` sebagai koordinat spesifik peternakan, bukan mengambil koordinat profil anggota secara otomatis.
- Halaman publik `peternak.html` sudah menggunakan `farm_latitude` dan `farm_longitude` untuk link Google Maps; alamat teks tetap sebagai informasi.
- GPS memakai Geolocation API browser; wajib HTTPS dan izin lokasi perangkat.

## Instalasi
1. Backup database.
2. Jalankan `supabase/migration_v17_3_5_livestock_gps.sql` di Supabase SQL Editor.
3. Deploy seluruh isi folder `hpdki` ke Netlify.
4. Uji GPS dari HP saat berada di lokasi kandang, bukan dari rumah/kantor.

Tidak ada data anggota/ternak yang dihapus atau nomor anggota yang di-reset. Koordinat lama tetap dipertahankan.
