# HPDKI Depok V18.4.7 — Admin Cache-Bust Fix

## Tujuan
Memastikan browser memuat `assets/admin.js` versi terbaru setelah deployment. Pada V18.4.6, `admin.html` masih memanggil URL lama `admin.js?v=18.1.0-integrity-audit`, sehingga cache browser/CDN dapat terus menyajikan JavaScript lama meskipun file baru sudah diunggah.

## Perubahan
- `admin.html`: cache-buster script diubah menjadi `assets/admin.js?v=18.4.7-admin-cache-bust`.
- Kode deduplikasi UID pada `assets/admin.js` dipertahankan.
- Migrasi RPC V18.4.6 dan pemeriksaan `super_admin` dipertahankan tanpa perubahan.
- Tidak ada perubahan atau penghapusan data database.

## Deployment
1. Deploy seluruh isi folder `hpdki` ke Netlify (bukan hanya `admin.html`).
2. Setelah Published, buka `/admin.html` melalui Incognito atau lakukan hard refresh.
3. Periksa DevTools/Network bila tersedia: file `admin.js?v=18.4.7-admin-cache-bust` harus dimuat.
4. Halaman Administrator seharusnya menampilkan dua UID sebagai dua akun, bukan tiga kartu.

## Validasi lokal
- `node --check assets/admin.js`
- Pemeriksaan bahwa `admin.html` memanggil cache-buster V18.4.7.

Catatan: perubahan ini mengatasi kemungkinan browser masih memuat JS lama. Hasil tampilan produksi tetap perlu diverifikasi setelah deployment.
