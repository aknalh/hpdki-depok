# HPDKI Depok V17.3.6 — Admin Livestock Oversight & Analytics

## Perubahan
- Admin Data Ternak tidak lagi memiliki alur tambah data.
- Admin Data Ternak tidak diberi tombol hapus dari daftar.
- Admin hanya dapat membuka data anggota melalui Edit / Verifikasi dan menyimpan perubahan pada record yang sudah ada.
- Form edit ditampilkan sebagai dialog/modal dan mempertahankan nilai data yang tidak diubah.
- Ringkasan total peternakan, total populasi, dan jumlah tersedia dijual dihitung dari record `livestock` yang dimuat.
- Grafik batang populasi dan pie chart komposisi kambing/domba dihitung dari nilai `count` di database.
- Tambahan migration `supabase/migration_v17_3_6_admin_livestock_permissions.sql` membatasi RLS: anggota aktif dapat INSERT data miliknya; administrator dapat SELECT dan UPDATE seluruh data; administrator tidak dapat INSERT atau DELETE. Migration tidak menghapus atau mengubah isi record yang sudah ada.

## Catatan akses
Perubahan UI ini tidak menggantikan Row Level Security. Kebijakan Supabase dan trigger V17.3.0 tetap menjadi kontrol keamanan utama. Pastikan role administrator yang digunakan termasuk role yang diizinkan oleh policy/trigger.

## Deployment
1. Backup database.
2. Jalankan `supabase/migration_v17_3_6_admin_livestock_permissions.sql` di Supabase SQL Editor dan pastikan COMMIT berhasil.
3. Upload seluruh isi folder `hpdki` ke Netlify.
4. Setelah status Published, buka Admin > Data Ternak melalui hard refresh/incognito.

## Pengujian
1. Pastikan tombol Tambah Data tidak ada.
2. Pastikan tombol Hapus tidak ada pada daftar Data Ternak.
3. Tekan Edit / Verifikasi pada satu record anggota; modal harus terbuka dengan data lama terisi.
4. Ubah satu field yang aman (mis. deskripsi), simpan, lalu muat ulang untuk memastikan perubahan tersimpan.
5. Pastikan ringkasan dan grafik berubah mengikuti jumlah populasi database.
6. Jika penyimpanan gagal, catat pesan error Supabase lengkap; jangan mengubah policy atau constraint secara manual.
7. Uji bahwa admin tidak dapat INSERT atau DELETE melalui UI/API, sedangkan anggota aktif tetap dapat membuat data miliknya.

## Batasan
Grafik hanya menghitung record yang dapat dibaca oleh akun admin yang sedang login. Jika jumlah tidak sesuai, periksa akses SELECT/RLS dan bandingkan dengan query database.
