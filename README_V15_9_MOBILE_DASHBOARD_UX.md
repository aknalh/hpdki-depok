HPDKI DEPOK — V15.9 MOBILE DASHBOARD UX

Berbasis source V15.8. Perubahan hanya pada frontend Member Center.

Perubahan:
- Urutan dashboard mobile: ringkasan anggota → HPDKI Chat → kartu profil.
- Profil anggota dibuat ringkas dan detail disembunyikan secara default pada layar mobile.
- Tombol “Lihat detail / Tutup detail” untuk membuka/menutup informasi profil.
- Tombol “Edit Profil” otomatis membuka detail dan mengaktifkan mode edit.
- Setelah simpan atau batal, profil kembali ke tampilan ringkas.
- Penyesuaian ukuran heading, kartu ringkasan, percakapan, dan shell chat untuk layar kecil.

Tidak ada perubahan skema database atau migrasi SQL.
Deploy isi folder hpdki ke Netlify sebagaimana versi sebelumnya.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
