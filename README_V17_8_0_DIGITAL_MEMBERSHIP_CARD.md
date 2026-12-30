# HPDKI Depok V17.8.0 — Digital Membership Card

## Fitur
- Kartu anggota digital pada Member Center.
- Hanya anggota dengan status `approved` atau `active` dan nomor anggota yang terisi yang dapat menerbitkan/mengakses kartu.
- QR verifikasi publik menampilkan nama, nomor anggota, foto (jika tersedia), wilayah, dan status aktif. Email, telepon, serta alamat jalan tidak dibuka pada halaman verifikasi.
- Detail keanggotaan privat tersedia setelah anggota login.
- Cetak / Simpan PDF dengan ukuran kartu CR80 (85.6 × 54 mm).
- Token verifikasi stabil per data keanggotaan; membuka kartu ulang tidak membuat nomor anggota baru.

## Penerapan
1. Backup database.
2. Jalankan `supabase/migration_v17_8_0_digital_membership_card.sql` di Supabase SQL Editor.
3. Pastikan migration sukses sampai COMMIT.
4. Deploy seluruh isi folder `hpdki` ke Netlify.
5. Login sebagai anggota aktif, buka Member Center, pilih **Tampilkan kartu**.
6. Uji tombol Cetak / Simpan PDF dan pindai QR menggunakan perangkat lain/incognito.
7. Uji akun yang belum disetujui: RPC harus menolak penerbitan kartu.

## Catatan
- Tidak mengubah nomor anggota, status, role, data profil, maupun data ternak.
- Penerbitan kartu pertama kali membuat satu record pada `hpdki_member_cards`. Cetak ulang menggunakan record dan token yang sama.
- Penonaktifan kartu tersedia melalui pengelolaan database oleh administrator tepercaya; tidak ada endpoint publik untuk mengubah status kartu.
- QR Code menggunakan library QRCode.js dari CDN. Jika CDN tidak tersedia, kartu tetap tampil namun QR tidak ter-render; uji koneksi CDN saat deployment.


## V17.8.1 – Logo Transparan
- Background putih di luar emblem HPDKI dihilangkan dan dibuat transparan (PNG alpha).
- Referensi logo website, Member Center, kartu digital, dan halaman verifikasi diarahkan ke `assets/logo-hpdki-depok-transparent.png`.
- Logo laporan PDF (`assets/logo-hpdki-depok-report.png`) juga diperbarui menjadi PNG transparan.
- Tidak ada perubahan database atau migration tambahan untuk patch ini.
