# HPDKI Depok V18.2.1 — Messenger UI Refresh

## Fokus
- Inbox-first layout: halaman awal memprioritaskan daftar percakapan.
- Menu `Chat baru` membuka pilihan Chat pribadi / Buat grup.
- Form Kelola grup tidak tampil otomatis; hanya pengelola grup yang mendapat opsi Buat grup.
- Form grup dilengkapi pencarian anggota dan multi-select.
- Daftar percakapan menampilkan avatar/inisial, cuplikan pesan, waktu, dan badge pesan belum dibaca.
- Penyempurnaan spacing, ukuran kontrol, dan responsivitas layar ponsel.

## Kompatibilitas dan keamanan
- Tidak mengubah skema database, migration, RLS, atau hak EXECUTE RPC.
- Mempertahankan fungsi Messenger V18.2.0 dan alur autentikasi anggota aktif.
- Tetap menggunakan `member-chat.js` dan `member-chat-v182.js` yang ada.

## Pemeriksaan lokal
- `node --check assets/member-chat.js` — PASS
- `node --check assets/member-chat-v182.js` — PASS
- Pemeriksaan ID HTML duplikat — PASS
- Pemeriksaan elemen kontrol utama — PASS
- ZIP integrity — PASS

## Pengujian yang masih diperlukan
Setelah deploy, lakukan uji visual di ponsel dan uji dua akun anggota aktif untuk memastikan chat pribadi, realtime, serta pembuatan grup tetap berjalan.
