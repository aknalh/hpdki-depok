HPDKI DEPOK V15.8 — MEMBER CENTER UX REFINEMENT

Perubahan:
1. Dashboard anggota membuka profil dalam mode baca (read-only).
2. Tombol Edit Profil mengaktifkan field yang boleh diedit.
3. Saat mode edit aktif, tombol Simpan Perubahan dan Batal ditampilkan.
4. Tombol Batal mengembalikan nilai dari data profil terakhir yang berhasil dimuat/disimpan.
5. Nama legal dan email akun tetap tidak dapat diedit. Latitude/longitude tetap dikendalikan melalui peta/GPS.
6. Peta dan kontrol GPS hanya ditampilkan saat mode edit.
7. Perbaikan tata letak dashboard untuk layar ponsel.
8. Messaging mobile menggunakan daftar percakapan penuh; saat percakapan dibuka, chat tampil penuh dengan tombol kembali ke daftar pesan.
9. Area composer, lampiran, pesan, dan header chat disesuaikan untuk layar sempit.

Instalasi:
- Ekstrak ZIP dan deploy seluruh isi folder hpdki ke Netlify, mempertahankan struktur folder.
- Tidak ada migrasi SQL tambahan untuk V15.8.
- V15.8 hanya mengubah frontend Member Center; backend Supabase dan skema chat tidak diubah.

Pemeriksaan:
- JavaScript member-center.js: node --check lulus.
- JavaScript member-chat.js: node --check lulus.
- Belum dilakukan uji live terhadap akun/Supabase produksi.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
