# HPDKI Depok V15.6 — Realtime Member Chat

## Fitur pada source
- Chat pribadi antaranggota aktif (dibuat saat anggota memilih anggota lain).
- Grup utama "Grup Utama HPDKI Depok" untuk anggota aktif.
- Realtime pesan baru tanpa refresh melalui Supabase Realtime.
- Status online anggota pada pemilih chat (Presence).
- Indikator sedang mengetik.
- Jumlah pesan belum dibaca dan tanda centang terkirim/dibaca.
- Lampiran gambar JPG/PNG/WebP dan PDF maksimal 10 MB pada private Supabase Storage bucket.
- Riwayat pesan dan akses percakapan dibatasi dengan Row Level Security (RLS).
- Anggota yang statusnya bukan approved/active tidak dapat mengakses chat; keanggotaan chat disinkronkan ketika status berubah.

## Urutan pemasangan
1. Backup project Supabase dan source website sebelum perubahan.
2. Buka Supabase Dashboard → SQL Editor.
3. Jalankan seluruh isi `supabase/migration_v15_6_realtime_member_chat.sql` satu kali.
4. Pastikan query berhasil tanpa error. Jangan jalankan ulang bila sudah sukses.
5. Deploy folder `hpdki` ke Netlify sebagai publish directory.
6. Login menggunakan akun anggota yang sudah tertaut dan statusnya `approved` atau `active`.
7. Buka bagian HPDKI Chat di bawah Member Center.

## Catatan penting
- Fitur chat memerlukan Supabase Realtime aktif dan tabel `hpdki_chat_messages` masuk ke publication `supabase_realtime` (migration mencoba menambahkannya).
- Bucket `hpdki-chat` dibuat private. Policy Storage membatasi akses ke anggota percakapan.
- Satu grup utama dibuat otomatis dan anggota aktif yang sudah ada dimasukkan ke grup. Anggota baru yang disetujui/diaktifkan akan otomatis ditambahkan.
- Chat pribadi dibuat saat pengguna memilih anggota pada tombol `+ Chat baru`.
- UI belum mengirim push notification ketika browser tertutup. Pesan realtime aktif saat Member Center terbuka.
- Pengelolaan grup oleh admin (buat grup tambahan, tambah/keluarkan anggota, pengumuman grup) belum termasuk fase ini.
- Verifikasi pada source: pemeriksaan sintaks JavaScript dengan Node.js. Migrasi database dan perilaku realtime belum dapat diuji terhadap project Supabase produksi dari sesi ini; jalankan SQL dan lakukan uji dua akun setelah pemasangan.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
