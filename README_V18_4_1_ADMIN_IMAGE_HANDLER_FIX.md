# HPDKI Depok V18.4.1 — Admin Dashboard Image Handler Fix

Basis: HPDKI Depok V18.4.0 Marketplace Upgrade.

Perbaikan:
- Menghindari error `Cannot set properties of undefined (setting 'onchange')`.
- Mengambil input file melalui helper `getFormField()` dengan fallback query selector.
- Menggunakan `addEventListener('change', ...)` hanya jika elemen input ditemukan.
- Preview gambar tidak lagi menyebabkan error jika elemen preview belum tersedia.
- Akses input file pada proses simpan/edit/batal dibuat null-safe.
- Tidak ada perubahan database atau SQL.

Cakupan: admin.js. Seluruh file dan fitur lain dipertahankan.
Validasi: pemeriksaan statis dan sintaks JavaScript; pengujian browser produksi tetap perlu dilakukan setelah deployment.
