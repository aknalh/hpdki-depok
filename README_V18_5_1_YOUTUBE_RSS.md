# HPDKI Depok V18.5.1 — YouTube Official Channel (RSS)

## Perubahan
- Mengganti integrasi YouTube Data API v3 menjadi YouTube RSS Feed.
- Tidak membutuhkan API Key, Google Cloud project, token, atau environment variable.
- Netlify Function mengambil halaman publik channel untuk menemukan Channel ID, lalu membaca feed RSS unggahan channel.
- Featured video dan thumbnail video terbaru ditampilkan di Beranda.
- Thumbnail fallback memakai `https://i.ytimg.com/vi/{videoId}/hqdefault.jpg` jika feed tidak menyediakan URL thumbnail.
- Cache CDN 15 menit dengan stale-while-revalidate 1 jam.
- Tidak ada perubahan Supabase, RLS, GRANT, Auth UID, atau data anggota.

## Deploy
1. Upload/deploy isi folder project seperti biasa.
2. Hapus `YOUTUBE_API_KEY` dari Netlify Environment Variables jika sebelumnya ditambahkan (tidak lagi digunakan).
3. Tidak perlu membuat API Key atau mengaktifkan Google Cloud API.

## Cara kerja dan batasan
- Function membuka `https://www.youtube.com/@hpdkidepokofficial` untuk membaca Channel ID publik.
- Function meminta feed `https://www.youtube.com/feeds/videos.xml?channel_id=...`.
- RSS YouTube umumnya menyediakan hingga 15 unggahan terbaru.
- Pembaruan mengikuti ketersediaan feed dan cache CDN.
- Jika YouTube mengubah struktur halaman channel atau membatasi permintaan dari server, Function dapat gagal; fallback Beranda tetap menampilkan tautan menuju channel resmi.
- Pengujian sintaks lokal tidak menggantikan pengujian live setelah deploy.
