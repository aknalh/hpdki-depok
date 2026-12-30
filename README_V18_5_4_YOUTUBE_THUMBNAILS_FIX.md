# HPDKI Depok V18.5.4 — YouTube Playlist Thumbnails Fix

## Masalah pada V18.5.3
Bagian `Video terbaru` sengaja hanya menampilkan tautan placeholder, bukan kartu thumbnail. Karena itu screenshot menunjukkan kotak tautan tanpa gambar thumbnail.

## Perbaikan
- Mengganti placeholder pada `#hpdkiYoutubeList` dengan pemutar playlist Uploads resmi YouTube.
- Menggunakan endpoint embed playlist `youtube-nocookie.com/embed/videoseries?list=...`.
- Playlist ID dibentuk dari Channel ID resmi `UCkgpidUZSg4say6Pe7Zcd3w` menjadi `UUkgpidUZSg4say6Pe7Zcd3w`.
- Area playlist dibuat responsif untuk desktop dan mobile.
- Menyediakan tautan fallback untuk membuka playlist langsung di YouTube.
- Tidak memakai API key, CORS proxy, Netlify Function, atau perubahan Supabase.

## Batasan teknis
YouTube mengendalikan tampilan daftar dan thumbnail di dalam iframe. Halaman statis tidak dapat menjamin thumbnail individual muncul jika video privat/dihapus, pembatasan embed aktif, atau YouTube/browser memblokir iframe. Pengujian final harus dilakukan setelah deploy di Netlify.

## Deploy
Ekstrak ZIP, lalu deploy isi folder website ke site Netlify HPDKI Depok yang sudah ada melalui Deploy manually / Drag and drop. Jangan membuat site baru.
