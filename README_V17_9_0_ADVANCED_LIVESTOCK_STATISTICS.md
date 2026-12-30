# HPDKI Depok V17.9.0 — Advanced Livestock Statistics

## Perubahan
- Pengambilan data dashboard statistik memakai pagination PostgREST 1.000 baris per permintaan, sehingga tidak lagi berhenti pada satu batas `limit(5000)`.
- Statistik tetap hanya menghitung ternak `is_published=true` dan `is_demo=false`.
- Tren tahunan menggunakan posisi populasi pada bulan terakhir yang tersedia dalam tahun tersebut. Nilai tahunan tidak menjumlahkan seluruh snapshot bulanan, karena snapshot adalah posisi populasi dan bukan transaksi/arus ternak.
- Status dashboard menampilkan cakupan koordinat GPS dan memberi peringatan jika ditemukan kategori jenis ternak yang belum terpetakan.
- Catatan dashboard menjelaskan bahwa histori tersedia sejak baseline V17.6.0.
- Cache-busting frontend diperbarui agar browser memuat modul V17.9.0.

## Database / migration
Tidak ada perubahan skema database pada V17.9.0. Versi ini menggunakan tabel histori dan RPC agregat yang sudah diperkenalkan pada migration V17.6.0:
- `livestock_population_history`
- `hpdki_public_livestock_trends_v176(text)`
- `hpdki_public_livestock_summary_v176(text,text)`

Jangan menjalankan ulang migration V17.6.0 jika sudah berhasil diterapkan. Jika grafik tren menampilkan pesan histori belum tersedia, periksa bahwa migration V17.6.0 sudah diterapkan di project Supabase.

## Deploy
1. Simpan backup source Netlify saat ini.
2. Deploy seluruh isi folder `hpdki` ke Netlify (bukan folder induknya).
3. Buka halaman Statistik Ternak dan lakukan hard refresh / bersihkan cache browser.
4. Uji filter kecamatan dan kelurahan, grafik komposisi, tren, peta, ekspor Excel, dan PDF.

## Catatan verifikasi
- `node --check assets/app.js` dan `node --check assets/entry.js` harus lolos.
- Integrasi Supabase produksi tetap perlu diuji pada project HPDKI Depok setelah deploy.
- Histori sebelum baseline V17.6.0 tidak dapat direkonstruksi dari tabel saat ini; laporan historis dimulai dari saat baseline dibuat.
