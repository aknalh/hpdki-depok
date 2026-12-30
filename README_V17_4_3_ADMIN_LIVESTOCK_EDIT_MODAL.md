# HPDKI Depok V17.4.3 — Admin Livestock Edit Modal

## Perbaikan
- Form Edit / Verifikasi admin dipindahkan ke top layer `document.body`, terpisah dari kontainer dashboard agar tidak tampil sebagai form inline atau terpotong oleh parent container.
- Form edit, checkbox publikasi, tombol **Simpan Perubahan**, dan **Batal Perubahan** tetap berada dalam satu modal.
- Area tombol berada di bagian bawah form dan sticky saat form digulir pada perangkat mobile.
- Tombol aksi hanya muncul ketika admin membuka **Edit / Verifikasi**. Tidak ada form tambah data ternak untuk administrator.
- Koordinat GPS kandang tetap read-only dan tidak dikirim dalam operasi update admin.
- Status publikasi tetap bersumber dari nilai database `is_published` dan ditampilkan pada tabel setelah penyimpanan berhasil.

## Pengujian
1. Deploy seluruh isi ZIP ke root site Netlify.
2. Login sebagai administrator, buka Data Ternak.
3. Pastikan dashboard hanya menampilkan statistik dan daftar data; form edit tidak tampil inline.
4. Klik **Edit / Verifikasi** pada salah satu data anggota.
5. Pastikan modal muncul seperti form Member Center, dengan data lama terisi.
6. Gulir sampai bagian paling bawah. Checkbox publikasi dan tombol **Simpan Perubahan** serta **Batal Edit** harus berada di dalam modal.
7. Ubah satu data, simpan, lalu pastikan tabel menampilkan status terbaru (TERPUBLIKASI atau DRAFT).
8. Klik Batal Edit pada pengujian berikutnya; modal tertutup tanpa menyimpan perubahan.

Tidak ada SQL migration tambahan pada versi ini.
