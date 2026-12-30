# V18.3.4 — Modern Messenger Button

## Perubahan
- Memperbarui tombol Pesan pada heading Ruang Anggota menjadi shortcut horizontal bergaya modern.
- Menambahkan aksen emas, ikon dalam badge, gradient hijau, bayangan halus, serta state hover/active/focus.
- Menyesuaikan ukuran tombol untuk layar ponsel kecil agar tidak menimpa judul maupun subjudul.

## Dipertahankan
- Tautan tetap menuju `messenger.html`.
- Tidak mengubah autentikasi, struktur percakapan, query Supabase, tabel, policy, maupun data pesan.
- Tidak ada migrasi SQL.

## File yang diubah
- `assets/member-center.css`

## Validasi statis
- Struktur tautan tombol tetap mengarah ke `messenger.html`.
- CSS override V18.3.4 ditambahkan setelah style V18.3.3 agar aturan baru menjadi prioritas.
