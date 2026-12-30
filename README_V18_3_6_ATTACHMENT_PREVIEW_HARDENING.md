# HPDKI Depok V18.3.6 — Attachment Preview Hardening

## Perubahan
- Saat gambar dipilih sebelum dikirim, composer menampilkan thumbnail lokal, nama file, dan ukuran.
- Saat PDF dipilih, composer menampilkan ikon dokumen PDF, nama file, dan ukuran.
- Lampiran dapat dibatalkan sebelum dikirim.
- Thumbnail gambar pada bubble pesan memiliki fallback yang tetap menampilkan nama file jika signed URL gagal dimuat/kedaluwarsa; tombol tetap dapat digunakan untuk membuka ulang lampiran melalui signed URL baru.
- Setelah pesan berhasil dikirim, panel pratinjau dibersihkan.

## Dipertahankan
- Tidak ada perubahan skema, tabel, trigger, policy, RPC, autentikasi, atau data anggota.
- Tidak ada penghapusan/perubahan riwayat percakapan.
- Bucket tetap `hpdki-chat`; batas unggahan tetap 10 MB.

## Validasi statis
- `node --check assets/member-chat.js` — PASS.
- `node --check assets/member-chat-v182.js` — PASS.
- ZIP integrity — PASS.
- Uji nyata upload/download dan visual Android tetap perlu dilakukan setelah deploy karena membutuhkan sesi Supabase dan browser perangkat.
