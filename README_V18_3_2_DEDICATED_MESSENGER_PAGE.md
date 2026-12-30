# V18.3.2 Dedicated Messenger Page

- Tombol Pesan berada sejajar dengan heading dan tidak menimpa subjudul.
- Messenger dipisahkan ke `messenger.html`.
- DOM Messenger dan ID yang dipakai `member-chat.js` serta `member-chat-v182.js` dipertahankan.
- Halaman baru membaca percakapan dari tabel Supabase yang sama; tidak ada migrasi SQL atau penghapusan data.
- Perlu uji browser setelah deploy, termasuk login anggota aktif dan riwayat direct/group.
