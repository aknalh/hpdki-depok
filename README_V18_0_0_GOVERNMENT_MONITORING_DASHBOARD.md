# HPDKI Depok V18.0.0 — Government Monitoring Dashboard

## Fitur
- Tab **Monitoring Pemerintah** pada dashboard admin, hanya terlihat untuk role `super_admin`, `ketua`, dan `sekretaris`.
- KPI agregat anggota aktif/nonaktif, pengajuan menunggu/disetujui/ditolak, populasi ternak terpublikasi, jumlah kandang, serta cakupan GPS.
- Komposisi populasi domba, kambing, dan sapi.
- Rekap populasi per kecamatan dan kelurahan.
- Tabel ringkasan per jenis ternak.
- Tombol perbarui data dan waktu pembaruan.
- RPC hanya mengembalikan agregat; tidak mengekspos nama, email, telepon, alamat lengkap, atau identitas pemilik ternak.

## Migration
Jalankan satu kali di Supabase SQL Editor:
`supabase/migration_v18_0_0_government_monitoring_dashboard.sql`

Migration membuat/memperbarui satu fungsi RPC agregat dan grant execute kepada authenticated. Fungsi memvalidasi role dari `profiles` di sisi database. Tidak membuat tabel baru, tidak mengubah data, nomor anggota, status anggota, atau data ternak.

Prasyarat: migration V17.6.0 (livestock population history), V16.6 (kolom GPS di member_directory), dan struktur V17.x harus sudah diterapkan. Migration V18.0.0 tidak mengulang migration lama.

## Deploy
1. Backup source Netlify dan database.
2. Jalankan migration V18.0.0 di Supabase SQL Editor.
3. Jika berhasil COMMIT, deploy seluruh isi folder `hpdki` ke Netlify.
4. Login sebagai Super Admin/Ketua/Sekretaris, buka Dashboard Admin → Monitoring Pemerintah.
5. Uji akses dengan role lain; tab tidak boleh terlihat dan pemanggilan RPC harus ditolak oleh database.

## Catatan interpretasi
- Statistik populasi hanya menghitung `is_published=true` dan `is_demo=false`.
- Data GPS kandang menghitung baris ternak dengan latitude dan longitude lengkap.
- Riwayat historis dimulai dari baseline V17.6.0; data sebelum itu tidak direkonstruksi.
- Dashboard adalah ringkasan monitoring internal, bukan pengganti verifikasi lapangan atau laporan resmi.

## Pemeriksaan lokal
- `node --check assets/admin.js` harus lolos.
- Integrasi Supabase produksi belum dapat diverifikasi tanpa menjalankan migration dan menguji role di project HPDKI.
