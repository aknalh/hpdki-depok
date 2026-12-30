# HPDKI DPC Kota Depok — Website V1

## Isi paket
- Website multi-halaman: Beranda, Profil, Program Kerja, Keanggotaan, Peternak & Usaha, Berita, Kontak.
- Desain responsif untuk ponsel, tablet, dan desktop.
- Identitas visual awal berupa monogram HPDKI; dapat diganti dengan logo resmi.
- Formulir awal (mode prototipe): belum menyimpan data ke database dan belum mengirim pesan.
- `supabase/schema.sql`: skema awal database dan RLS.
- `assets/config.js`: tempat konfigurasi Supabase URL dan publishable/anon key.

## Cara melihat
Buka `index.html` pada browser atau unggah isi folder ini ke Netlify.

## Deploy Netlify
1. Ekstrak ZIP.
2. Unggah folder hasil ekstrak ke Netlify Drop, atau hubungkan repository.
3. Publish directory: root folder (tidak perlu build command).

## Supabase
1. Buat proyek Supabase.
2. Buka SQL Editor, tinjau lalu jalankan `supabase/schema.sql`.
3. Isi `supabaseUrl` dan `supabaseAnonKey` pada `assets/config.js`.
4. Jangan pernah menaruh `service_role` / secret key di file frontend.

## Status integrasi
Versi ini adalah fondasi frontend dan rancangan database. Form belum terhubung ke Supabase, dashboard admin belum dibuat, dan kontak resmi/struktur pengurus belum diisi karena data tersebut belum diberikan. Tahap berikutnya adalah menghubungkan formulir, membuat autentikasi admin dan dashboard pengelolaan, lalu memasukkan data resmi organisasi.

## Data yang perlu dilengkapi sebelum publikasi resmi
- Logo resmi HPDKI.
- Nama dan foto ketua serta jajaran pengurus.
- Alamat sekretariat, nomor WhatsApp, email, dan akun media sosial.
- Data anggota dan populasi ternak terverifikasi.
- Foto kegiatan dan dokumentasi peternakan milik organisasi.


V16.6.1: Perapihan kartu direktori anggota. Foto di kiri; nama dan nomor anggota di kolom kanan; tombol Info detail rata kanan.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
