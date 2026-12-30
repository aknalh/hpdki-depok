# HPDKI Depok V17.4.4 — Single Admin Livestock Edit Form

## Perbaikan
- Seluruh form edit ternak dipastikan berada di dalam satu dialog/modal.
- Kontrol "Tampilkan pada website publik" berada di dalam form edit yang sama.
- Tombol "Simpan Perubahan" dan "Batal Edit" tetap berada di bagian bawah form/modal.
- Perbaikan DOM defensif untuk browser mobile ketika markup dialog dibuat secara dinamis.
- GPS kandang tetap hanya-baca untuk administrator.
- Tidak ada perubahan skema database dan tidak memerlukan SQL migration.

## Deploy
Upload seluruh isi folder ZIP ke root situs Netlify (pastikan `index.html` berada di root).
Setelah deploy, buka dashboard admin melalui tab Incognito atau lakukan hard refresh.

## Uji
1. Admin > Data Ternak > Edit / Verifikasi.
2. Pastikan data lama terisi di modal.
3. Scroll ke bagian paling bawah modal: checkbox publikasi, Simpan Perubahan, dan Batal Edit harus terlihat di dalam modal.
4. Centang publikasi dan simpan. Pastikan status tabel berubah menjadi TERPUBLIKASI.
5. Tutup modal dengan Batal Edit atau tombol X tanpa menyimpan; perubahan form harus dibatalkan.

Tidak ada SQL migration tambahan. Pastikan hasil produksi diuji setelah deploy.
