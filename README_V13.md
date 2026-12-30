# HPDKI Depok V13 — Direktori Anggota

- Kartu publik hanya menampilkan nama anggota dan nomor anggota.
- Tombol Info detail membuka dialog profil berisi hanya field publik dari RPC: pondok ternak, wilayah, jenis ternak/usaha, populasi, dan tanggal persetujuan.
- Pencarian nama anggota langsung dan tidak peka huruf besar/kecil.
- Pagination maksimal 10 anggota per halaman.
- Tidak memerlukan migrasi SQL baru; menggunakan RPC `get_hpdki_member_directory` yang sudah ada.
- Nomor telepon, email, dan alamat rinci tidak ditampilkan.

Unggah isi folder `hpdki` sebagai publish directory/root website Netlify. Uji pencarian, tombol Info detail, dan pagination setelah deploy.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
