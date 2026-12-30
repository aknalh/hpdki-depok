# HPDKI Depok V16.2 — Member Center & Messenger UX

## Perubahan
- Menghapus tombol Keluar dari dashboard Member Center. Sesi tetap dikelola melalui autentikasi Supabase dan logout website utama.
- Menghapus tombol Edit Profil dari kartu Profil Anggota. Data pada Member Center sekarang bersifat baca-saja.
- Mempertahankan ringkasan nomor/status/kelengkapan profil dan tombol Lihat Detail.
- Memperbarui visual Messenger: hierarki percakapan, keterbacaan bubble pesan, header percakapan, indikator realtime, lampiran, dan composer; termasuk penyesuaian layar ponsel.
- Tidak mengubah skema database, RPC, RLS, tabel, storage bucket, maupun alur realtime.

## File yang diubah
- `member-center.html`
- `assets/member-center.js`
- `assets/member-center.css`

## Pemeriksaan
- Arsip sumber V16.0 lolos pemeriksaan ZIP sebelum modifikasi.
- `node --check` untuk `assets/member-center.js` dan `assets/member-chat.js`.
- Belum dilakukan pengujian browser langsung atau pengujian terhadap proyek Supabase/Netlify pengguna.

## Catatan integrasi profil
Pada `assets/app.js` dari ZIP sumber yang diberikan, menu avatar hanya memuat tautan `Profil Organisasi`, `Member Center`, dan tombol logout. Tautan/fungsi bernama `Perbarui Profil` tidak ditemukan. Member Center sudah dibuat read-only sesuai permintaan, tetapi tujuan pengubahan biodata melalui avatar perlu dipastikan pada source/deployment yang benar sebelum dinyatakan terintegrasi.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
