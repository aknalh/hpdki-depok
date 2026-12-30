# HPDKI Depok V17.3.9 — Admin Edit Form Scroll & Action Fix

## Perbaikan
- Dialog edit Data Ternak Admin sekarang memiliki scroll vertikal internal pada layar pendek/HP.
- Tombol Simpan Perubahan dan Batal Edit ditempatkan pada area aksi sticky agar dapat dijangkau setelah form digulir.
- Padding bawah memperhitungkan safe-area perangkat mobile.
- Label checkbox `is_demo` diperjelas menjadi `Tandai sebagai data demo`; nilai checkbox tetap dimuat dari record lama.
- Tidak mengubah skema database, data ternak, GPS, maupun hak akses.

## Deployment
Upload seluruh isi folder `hpdki` ke Netlify. Tidak ada SQL migration tambahan. Setelah Published, buka Admin → Data Ternak → Edit/Verifikasi, lalu gulir form hingga bagian bawah jika diperlukan. Tombol Simpan Perubahan harus terlihat di footer sticky.

## Verifikasi
JavaScript diperiksa dengan `node --check`. Pengujian browser/produksi tetap perlu dilakukan setelah deployment.
