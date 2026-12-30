# HPDKI Depok V17.4.0 — Admin Publish Control

## Perubahan
- Checkbox `Tampilkan pada website publik` kini ditempatkan eksplisit di dalam dialog edit/verifikasi admin untuk data ternak.
- Status checkbox otomatis mengikuti nilai `is_published` dari record yang dimuat.
- Data `draft`: checkbox tidak dicentang. Admin dapat mencentang lalu menekan `Simpan perubahan` untuk mempublikasikan.
- Untuk menarik data dari publik, admin menghapus centang lalu menyimpan.
- Checkbox `Data demo` tetap terpisah dan mempertahankan nilai record.
- Tombol `Simpan perubahan` dan `Batal edit` berada di area aksi sticky di bagian bawah dialog yang dapat discroll.
- GPS tetap read-only bagi admin dan tidak disertakan dalam payload UPDATE.

## Deployment
1. Ekstrak ZIP.
2. Upload seluruh isi folder `hpdki` ke Netlify (pastikan `index.html` berada di root deploy).
3. Tunggu status Published, lalu buka dashboard dengan hard refresh / Incognito.
4. Admin > Data Ternak > Edit / Verifikasi.
5. Pastikan checkbox publikasi terlihat di dalam modal. Centang untuk publish, lalu tekan Simpan perubahan.

## Catatan
- Tidak ada SQL migration tambahan atau perubahan skema database.
- Perubahan frontend: `assets/admin.js`, `assets/admin-livestock-ux.css`, `admin.html`.
- Tetap uji pada Supabase project aktif sebelum menganggap publikasi berhasil.
