# HPDKI Depok V5 — Kelola Anggota & Direktori

## Perubahan
- Pengajuan berstatus `approved` kini menampilkan tombol **Edit Anggota** dan **Hapus Anggota**, bukan tombol Setujui/Tolak.
- Pengajuan yang belum disetujui tetap menampilkan tombol Setujui/Tolak.
- Edit anggota memperbarui nama, nama Pondok Ternak, dan alamat/daerah pada data pengajuan serta direktori.
- Hapus anggota menghapus catatan keanggotaan dan direktori; akun Supabase Auth anggota (jika ada) tidak dihapus. Status membership pada profil tertaut dinonaktifkan.
- Form pendaftaran menambahkan kolom **Nama Pondok Ternak**.
- Direktori publik menampilkan nama anggota, nomor anggota, nama Pondok Ternak, daerah/alamat ringkas, jenis usaha/ternak, dan populasi bila tersedia.
- Migrasi melakukan backfill anggota yang sudah berstatus `approved` sebelum V4.

## Pemasangan
1. Jalankan `supabase/migration_v5_member_edit_directory.sql` pada Supabase SQL Editor. V4 harus sudah diterapkan sebelumnya.
2. Deploy seluruh isi folder `hpdki` ke Netlify (replace file website lama).
3. Buka Admin → Keanggotaan. Anggota approved akan memiliki tombol Edit Anggota dan Hapus Anggota.
4. Periksa kolom Publikasi. Direktori hanya menampilkan anggota yang memberi persetujuan publikasi melalui formulir. Untuk anggota lama yang belum memberi persetujuan, minta persetujuan terlebih dahulu sebelum mengubah pilihan publikasinya.

## Catatan
- File ini tidak menjalankan SQL pada project Supabase dan tidak melakukan deploy Netlify.
- Kolom `farm_name` anggota lama yang kosong dapat diisi melalui tombol Edit Anggota.
- Nomor WhatsApp dan email tidak ditampilkan pada direktori publik.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
