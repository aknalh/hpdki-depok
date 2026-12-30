# HPDKI Depok V17.7.5 — Report Signature Block

## Perubahan
- Menambahkan area tanggal penerbitan dan pengesahan pada PDF statistik ternak.
- Tanggal pengesahan mengikuti tanggal laporan yang dibuat otomatis saat PDF diterbitkan.
- Menambahkan dua kolom tanda tangan: Ketua HPDKI DPC Kota Depok, Ust. Fitrah Abdul Gofur; dan Sekretaris DPC HPDKI Depok, M. Noval Alfarizi.
- Menyediakan ruang tanda tangan manual yang cukup untuk dokumen cetak.
- Jika halaman rincian tidak memiliki ruang yang cukup, blok pengesahan otomatis dipindahkan ke halaman baru dengan kop resmi dan nomor laporan yang sama.
- Nomor laporan V17.7.4, mekanisme penerbitan nomor, database, serta data aplikasi lainnya tidak diubah.

## Penerapan
1. Ekstrak ZIP.
2. Deploy seluruh isi folder `hpdki` ke site Netlify HPDKI Depok yang sama.
3. Tidak ada migration SQL tambahan untuk V17.7.5.
4. Buka Statistik Ternak, unduh PDF baru, lalu periksa halaman terakhir.

## Pemeriksaan
- JavaScript diperiksa dengan `node --check`.
- PDF perlu diuji kembali dari website setelah deployment.
