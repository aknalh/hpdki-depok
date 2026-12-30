HPDKI DEPOK V18.5.3 — YOUTUBE PLAYLIST INTEGRATION

Perubahan:
- Mengganti pengambilan RSS/Netlify Function dengan pemutar playlist Uploads YouTube.
- Channel ID: UCkgpidUZSg4say6Pe7Zcd3w
- Uploads Playlist ID: UUkgpidUZSg4say6Pe7Zcd3w
- Tidak memakai API key, CORS proxy, Netlify Functions, atau perubahan Supabase.
- Tombol Subscribe tetap menuju kanal resmi; playlist video dapat dibuka dari halaman.

Deploy:
1. Ekstrak ZIP.
2. Buka Netlify site HPDKI Depok yang sudah ada.
3. Deploy manually / Drag and drop folder hasil ekstraksi (folder yang berisi index.html, assets, dan file situs).
4. Jangan membuat site Netlify baru.

Catatan verifikasi:
- Pemutar playlist menggunakan embed resmi YouTube. Thumbnail dan daftar video dikelola oleh antarmuka YouTube di dalam pemutar; halaman statis tidak mengambil metadata thumbnail satu per satu.
- Keberhasilan pemutaran tetap bergantung pada ketersediaan video publik, pengaturan embed kanal, dan jaringan/browser pengunjung.
- Uji langsung setelah deploy pada halaman Beranda.
