# HPDKI Depok V17.7.0 — Peta Persebaran Peternakan (Point B)

## Fitur
- Halaman publik baru `peta-peternakan.html` dan menu navigasi Peta Peternakan.
- Leaflet + OpenStreetMap menampilkan GPS kandang dari tabel `public.livestock`.
- Hanya data `is_published=true`, `is_demo=false`, dan koordinat GPS valid yang ditampilkan.
- Filter jenis ternak, kecamatan, dan kelurahan; ringkasan jumlah titik dan populasi mengikuti filter.
- Popup menampilkan nama peternakan, jenis/ras, populasi, wilayah, dan tautan navigasi Google Maps berbasis koordinat GPS.
- Tidak mengambil email atau nomor pribadi anggota. Administrator hanya melihat koordinat, tidak ada kontrol edit GPS pada halaman publik.

## Database / keamanan
Tidak ada migration SQL baru. Halaman menggunakan RLS publik yang sudah diterapkan pada V17.6.0: SELECT hanya baris yang `is_published=true`. Query juga mengecualikan `is_demo=true` di sisi aplikasi. Pastikan policy publik yang sudah ada tetap aktif.

## Deploy
1. Backup source saat ini.
2. Ekstrak ZIP dan upload seluruh isi folder `hpdki` ke Netlify (pastikan `index.html` berada di root deploy).
3. Buka `peta-peternakan.html` dalam mode incognito tanpa login.
4. Pastikan hanya kandang yang terpublikasi, non-demo, dan memiliki GPS muncul.
5. Uji filter jenis/kecamatan/kelurahan, popup, dan navigasi Google Maps.

## Catatan
Jika jumlah titik 0 sementara statistik populasi ada, periksa apakah data publikasi memiliki `farm_latitude` dan `farm_longitude` valid. Data tanpa GPS tetap masuk statistik populasi, tetapi tidak dapat menjadi marker peta.


## V17.7.1 – Navigasi popup dan akses publik peta (patch)
- Menambahkan tautan "Navigasi ke kandang" pada popup peta mini di halaman Statistik Ternak.
- Memastikan halaman `peta-peternakan.html` dapat dibuka tanpa login, sama seperti halaman statistik publik.
- Tautan navigasi menggunakan koordinat GPS kandang yang tersimpan di database.
