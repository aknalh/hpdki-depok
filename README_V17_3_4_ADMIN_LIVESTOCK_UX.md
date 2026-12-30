# HPDKI Depok V17.3.4 — Admin Livestock UX

## Perubahan
- Merapikan form Kelola Data Ternak Admin agar konsisten dengan visual Member Center.
- Input, dropdown, textarea, upload foto, checkbox, dan tombol memiliki ukuran serta jarak yang konsisten.
- Layout mobile menggunakan satu kolom dengan tombol full-width.
- Tabel data diberi pembungkus dan header yang lebih jelas.
- Tidak mengubah skema database, kebijakan RLS, alur approval, atau data yang sudah tersimpan.

## Deploy
Upload seluruh isi folder `hpdki` ke Netlify. Tidak ada SQL migration tambahan.

## Catatan pengujian
Setelah deploy, buka Admin > Data Ternak melalui hard refresh/incognito dan periksa tampilan desktop serta Android. Perubahan ini khusus presentasi/UX; tidak mengubah proses simpan data.
