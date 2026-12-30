# HPDKI Depok V17.3.2 — Livestock Approval Fix

## Perbaikan
- Memperbaiki dropdown `species` pada form admin Data Ternak agar value konsisten dengan database (`kambing` / `domba`) dan label tetap mudah dibaca.
- Saat mengedit data ternak lama, nilai `species` dinormalisasi dan dipertahankan sehingga tidak terkirim sebagai `NULL`.
- Validasi jenis ternak diwajibkan untuk data baru.
- Mencegah proses edit/publikasi admin mengosongkan kolom `species` yang memiliki constraint NOT NULL.

## Database
Tidak memerlukan migrasi SQL tambahan. Perbaikan hanya pada frontend `assets/admin.js`.

## Pemasangan
Deploy seluruh isi folder `hpdki` ke Netlify. Jangan menghapus atau mengubah data ternak yang sudah ada.

## Pengujian
1. Login sebagai admin yang berwenang mengelola data ternak.
2. Buka Admin > Data Ternak.
3. Edit data ternak anggota yang menunggu verifikasi.
4. Pastikan dropdown Jenis ternak menampilkan pilihan yang sesuai dengan data saat ini.
5. Aktifkan publikasi/verifikasi lalu simpan.
6. Pastikan data tersimpan dan `species` tetap `kambing` atau `domba`.

V17.3.2 dibangun di atas source V17.3.1 Local Photo Upload dan mempertahankan migrasi V17.3.0/V17.3.1.
