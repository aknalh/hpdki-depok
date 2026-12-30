# HPDKI Depok V17.5.0 — Public Livestock Statistics

## Perubahan
- Menambahkan menu publik **Statistik Ternak** pada navigasi utama dan footer.
- Membuat halaman `statistik-ternak.html` yang dapat dibuka tanpa login, termasuk oleh pihak pemerintah.
- Menampilkan ringkasan total populasi, jumlah peternakan terpublikasi, jenis ternak, dan titik GPS.
- Menampilkan pie/donut chart komposisi populasi dan grafik batang per jenis ternak serta kecamatan.
- Menambahkan filter kecamatan dan peta lokasi kandang berdasarkan koordinat GPS anggota.
- Data dihitung langsung dari tabel `public.livestock` dengan filter `is_published=true` dan `is_demo=false`.
- Data draft dan data demo tidak masuk statistik publik.
- Halaman hanya membaca data; tidak mengubah alur input anggota atau kewenangan admin.
- Memperbaiki header agar halaman publik dapat ditampilkan ketika pengunjung belum login.

## Deploy
1. Extract ZIP.
2. Upload seluruh isi folder project ke Netlify (pastikan `index.html` berada di root deploy).
3. Buka `https://<domain-hpdki>/statistik-ternak.html` melalui browser incognito tanpa login.
4. Pastikan menu Statistik Ternak terlihat pada navigasi umum.
5. Uji angka dengan data anggota yang sudah dipublikasikan dan bukan data demo.
6. Uji filter kecamatan dan peta GPS.

## Database
Tidak ada migration SQL baru pada versi ini. Halaman membaca tabel `livestock` yang sudah ada dan menggunakan kebijakan RLS publik untuk data `is_published=true`.

## Catatan kategori sapi
Visualisasi mengenali nilai species `sapi`, `lembu`, `cattle`, `cow`, dan `bos`. Agar input populasi sapi dapat dicatat dari Member Center, nilai `sapi` juga harus diizinkan oleh constraint `livestock_species_check` dan pilihan jenis ternak pada formulir anggota. Constraint database aktual belum diubah pada paket ini karena definisi constraint produksi perlu diverifikasi terlebih dahulu agar nilai kambing/domba yang sudah berjalan tidak terganggu.

## Validasi
- `node --check assets/app.js` lulus.
- Perlu uji langsung pada Supabase/Netlify untuk memastikan RLS, data produksi, dan tile map berjalan di domain deploy.
