# HPDKI Depok V17.6.0 – Livestock Statistics & Data Integrity

## Ruang lingkup
- Form anggota dan admin mendukung kambing, domba, sapi.
- Ringkasan admin memasukkan sapi sebagai kategori tersendiri.
- Statistik publik dilengkapi filter kecamatan/kelurahan, grafik wilayah, tren bulanan/tahunan, peta GPS, serta ekspor PDF dan Excel.
- Migration menyelaraskan alias species menjadi tiga nilai kanonis, menambahkan validasi, dan merekam riwayat perubahan populasi.
- Riwayat historis dimulai pada waktu migration (baseline). Sistem tidak mengarang data bulan/tahun sebelum migration.
- Tabel riwayat tidak dapat dibaca langsung oleh anon/authenticated; hanya RPC agregat yang dapat dipanggil publik.
- Data demo dan draft tidak dihitung dalam tren atau statistik publik.

## Langkah penerapan
1. Backup Supabase terlebih dahulu.
2. Jalankan `supabase/preflight_v17_6_0_livestock_statistics.sql` (READ ONLY) dan periksa kategori species. Jika ada kategori di luar kambing/domba/sapi, jangan lanjutkan sebelum pemetaan disiapkan.
3. Jalankan `supabase/migration_v17_6_0_livestock_statistics.sql` di Supabase SQL Editor.
4. Jika migration melaporkan species di luar kambing/domba/sapi, jangan menghapus data. Kirimkan daftar kategori yang disebutkan untuk pemetaan terlebih dahulu.
5. Pastikan migration berhasil COMMIT.
6. Deploy seluruh isi folder source ke Netlify, dengan `index.html` di root.
7. Uji form anggota: buat data uji kambing, domba, sapi; simpan sebagai draft; pastikan tidak masuk statistik publik.
8. Admin verifikasi dan publikasikan; pastikan masuk ke ringkasan, grafik, peta bila GPS ada.
9. Ubah populasi dan simpan; pastikan riwayat bulan berjalan terbarui.
10. Uji filter kecamatan/kelurahan serta unduh PDF dan Excel.

## Catatan tren
Grafik bulanan dan tahunan dibangun dari event history. Baseline awal mencatat kondisi data saat migration diterapkan. Tren sebelum tanggal penerapan tidak tersedia kecuali ada sumber histori terverifikasi yang dapat diimpor.

## Pemeriksaan
- Jalankan `node --check assets/app.js`, `node --check assets/admin.js`, `node --check assets/member-center.js`.
- Uji Supabase dan Netlify tetap harus dilakukan pada project produksi.
