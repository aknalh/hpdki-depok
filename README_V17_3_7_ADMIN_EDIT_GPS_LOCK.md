# HPDKI Depok V17.3.7 — Admin Edit & GPS Lock

## Perubahan
- Admin tidak menyediakan aksi tambah atau hapus data ternak; admin hanya mengedit dan memverifikasi record yang dibuat anggota.
- Tombol `Edit / Verifikasi` mengambil ulang record berdasarkan ID dari Supabase (`select * ... maybeSingle`) sebelum mengisi form.
- Pencocokan ID menggunakan string agar tidak gagal karena perbedaan tipe ID.
- Nilai pemilik anggota dan foto lama dipertahankan saat form dibuka.
- Pesan error saat record gagal dimuat ditampilkan secara eksplisit.
- GPS kandang bersifat read-only pada sisi admin. Tombol ambil GPS dan hapus titik dihapus dari form admin.
- `farm_latitude` dan `farm_longitude` tidak disertakan dalam payload UPDATE admin sehingga titik yang direkam anggota tidak dapat diubah oleh form admin.
- Koordinat yang sudah ada ditampilkan beserta tautan untuk melihat titik di Google Maps.
- GPS tetap direkam dan dikelola oleh anggota pada Member Center.

## Database
Tidak memerlukan SQL migration tambahan. Tidak ada perubahan schema, RLS, atau data.

## Deployment
Deploy seluruh isi folder `hpdki` ke Netlify. Pastikan file `admin.html` memakai cache-buster `admin.js?v=17.3.7-edit-gps-lock`. Setelah status Published, buka panel admin dengan hard refresh atau Incognito.

## Pengujian
1. Login sebagai admin yang memiliki akses Data Ternak.
2. Buka Data Ternak dan pilih satu record anggota.
3. Tekan `Edit / Verifikasi`; tombol sementara berubah menjadi `Memuat…` saat record diambil ulang.
4. Pastikan semua nilai lama, termasuk foto dan pemilik, terisi.
5. Pastikan koordinat GPS hanya ditampilkan dan tidak ada tombol untuk mengambil/menghapus GPS.
6. Ubah hanya satu field aman, simpan, lalu pastikan perubahan tersimpan tanpa mengubah koordinat.
7. Verifikasi publikasi dan cek halaman publik memakai koordinat GPS anggota.
