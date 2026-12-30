# HPDKI Depok V17.3.8 — Admin Edit Form Guard

## Perbaikan
- Memperbaiki pemuatan form Edit / Verifikasi Data Ternak agar pencarian elemen form menggunakan `HTMLFormControlsCollection.namedItem()` dengan fallback selector.
- Checkbox `is_demo` dan `is_published` diisi secara defensif; jika elemen opsional tidak ada, proses tidak lagi berhenti dengan `Cannot set properties of undefined (setting 'checked')`.
- Elemen status, pemilik, input foto, dan GPS status diperiksa sebelum diakses.
- Admin tetap hanya mengedit record anggota yang sudah ada. Tidak menambahkan/menghapus data ternak.
- GPS kandang tetap read-only bagi admin dan tidak dimasukkan ke payload UPDATE.
- Tidak ada SQL migration tambahan.

## Deployment
Upload seluruh isi folder `hpdki` ke Netlify. Setelah Published, lakukan hard refresh atau buka Incognito.

## Pengujian
1. Admin > Data Ternak > Edit / Verifikasi.
2. Pastikan data anggota dan preview foto dimuat.
3. Pastikan checkbox publikasi mengikuti status database.
4. Ubah deskripsi saja lalu simpan.
5. Pastikan koordinat GPS tidak berubah.

Pemeriksaan sintaks `node --check assets/admin.js`: PASS.
