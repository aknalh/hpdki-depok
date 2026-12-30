HPDKI Depok V16.3.2 — Profile Editor White Screen Fix

Perbaikan utama:
- Editor profil tidak lagi memanggil RPC Member Center saat halaman dibuka.
- Akun terverifikasi dapat membuka editor tanpa harus memiliki membership_application atau nomor anggota.
- Kegagalan konfigurasi, CDN, atau pemeriksaan sesi ditampilkan sebagai pesan yang terlihat, bukan halaman kosong.
- Form akun menyimpan nama tampilan, WhatsApp, foto, alamat, dan data pondok ternak ke Supabase Auth user_metadata.
- Upload foto menggunakan bucket profile-avatars yang disiapkan pada migrasi V16.3 sebelumnya.

Deployment:
1. Simpan backup deployment sebelumnya.
2. Upload seluruh isi ZIP ini ke Netlify publish root.
3. Buka https://hpdkidepok.netlify.app/perbarui-profil.html setelah login.

Catatan: versi ini menyimpan biodata pada user_metadata akun. Sinkronisasi ke tabel profil/keanggotaan yang terverifikasi perlu dilakukan melalui mekanisme backend terpisah agar tidak menimpa data legal atau status persetujuan anggota.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
