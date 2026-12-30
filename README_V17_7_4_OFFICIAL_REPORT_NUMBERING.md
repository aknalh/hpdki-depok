# HPDKI Depok V17.7.4 — Official Report Numbering

## Fitur
- Setiap unduhan PDF statistik menerbitkan nomor laporan resmi yang unik.
- Format: `001/LAP-STAT/HPDKI-DPC/DEPOK/XII/2026`.
- Nomor urut bertambah otomatis dan berurutan per tahun; urutan kembali ke 001 pada tahun baru.
- Bulan dan tahun ditentukan berdasarkan waktu database zona `Asia/Jakarta` (WIB).
- Nomor dan waktu penerbitan ditampilkan pada halaman pertama dan footer setiap halaman.
- Riwayat penerbitan disimpan di tabel privat database; nomor tidak digunakan ulang.
- Nama file PDF menyertakan nomor laporan.
- Penerbitan nomor dilakukan atomik di PostgreSQL sehingga dua unduhan bersamaan tidak mendapat nomor yang sama.

## Migration Supabase
1. Backup database terlebih dahulu.
2. Buka Supabase Dashboard → SQL Editor.
3. Jalankan `supabase/migration_v17_7_4_official_report_numbering.sql` satu kali.
4. Pastikan query selesai tanpa error.
5. Verifikasi dengan:

```sql
select report_year, last_number, updated_at
from private.hpdki_livestock_report_counters
order by report_year desc;

select report_number, issued_at, generated_by, district_filter, village_filter
from private.hpdki_livestock_report_issuances
order by issued_at desc
limit 10;
```

## Deploy
Upload seluruh isi folder `hpdki` ke site Netlify HPDKI Depok yang sama. Pastikan `index.html` berada di root deploy. Tidak ada data anggota atau data ternak yang dihapus/diubah.

## Catatan
Migration belum dijalankan otomatis. Jalankan SQL di project Supabase HPDKI Depok sebelum deploy agar penerbitan PDF memakai nomor resmi dari database.
