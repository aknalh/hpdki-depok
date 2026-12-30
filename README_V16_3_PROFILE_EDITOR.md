# HPDKI Depok V16.3 — Halaman Perbarui Profil

## Perubahan
- Menambahkan halaman khusus `perbarui-profil.html`.
- Menu avatar website utama kini memiliki tautan **Perbarui Profil**.
- Form mencakup foto profil, nama tampilan, WhatsApp, alamat jalan, kelurahan, kecamatan, kota/kabupaten, nama pondok ternak, website, jenis usaha, informasi tambahan, GPS, dan persetujuan publikasi.
- Foto profil diunggah ke bucket khusus `profile-avatars` dengan kebijakan folder berdasarkan `auth.uid()`; bucket media organisasi dan foto produk tidak disentuh.
- Data profil akun disimpan pada Supabase Auth user metadata. Jika akun sudah memiliki pengajuan keanggotaan tertaut, biodata usaha/alamat juga disimpan melalui RPC `hpdki_member_center_update_v154` yang sudah ada.
- Member Center tetap read-only. Nama legal/nomor anggota/status/role tidak diubah oleh halaman ini.

## Langkah integrasi
1. Backup source aktif.
2. Jalankan `supabase/migration_v16_3_profile_avatar_storage.sql` di Supabase SQL Editor.
3. Deploy isi ZIP ke Netlify.
4. Login dan buka avatar → Perbarui Profil.

## Batasan yang perlu diperhatikan
- Untuk akun yang belum memiliki pengajuan keanggotaan, data biodata disimpan di metadata akun dan tidak mengubah record keanggotaan yang belum ada.
- Untuk anggota yang sudah memiliki pengajuan tertaut, penyimpanan biodata menggunakan RPC V15.4 yang sudah tersedia.
- Nama legal pada pengajuan anggota yang sudah dibuat tetap dikendalikan pengurus; nama tampilan akun dapat diperbarui terpisah.
- Belum diuji terhadap proyek Supabase/Netlify live. Perlu pengujian browser setelah deployment.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
