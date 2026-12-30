# HPDKI Depok V18.4.0 — Marketplace Upgrade

Basis source: V18.3.7 Emoji Message Size.

## Perubahan frontend
- Menambahkan panel Kelola Produk Saya pada halaman `produk.html`.
- Login diperiksa melalui Supabase Auth.
- Status anggota aktif diperiksa melalui RPC `hpdki_is_active_member`.
- Form tambah/edit produk dengan nama, kategori, harga, satuan, WhatsApp, deskripsi, foto, dan status publikasi.
- Upload foto dari perangkat ke bucket `product-images`, dengan path folder UUID akun.
- Daftar produk milik akun, edit, hapus.
- Katalog publik menampilkan identitas penjual jika profil direktori bersifat publik.
- Katalog, pencarian, kategori, keranjang, dan checkout WhatsApp lama dipertahankan.

## Migrasi tambahan wajib
Jalankan `supabase/migration_v18_4_0_marketplace_storage.sql` di Supabase SQL Editor setelah kebijakan RLS products V18.4.0. Migrasi ini:
- Membuat RPC wrapper publik yang hanya dapat dipanggil authenticated untuk membaca status aktif akun sendiri.
- Mengizinkan anggota aktif mengunggah/memperbarui/menghapus gambar hanya di folder UUID akun sendiri.
- Mempertahankan kebijakan admin yang telah ada.
- Tidak mengubah atau menghapus data produk lama.

## Penting
Produk legacy dengan `owner_id IS NULL` tidak diubah. Produk Etavita tetap ada dan tetap tampil selama `is_published = true`.
Jangan mengisi `owner_id` produk lama dengan UUID yang belum diverifikasi.

## Validasi
Pemeriksaan dilakukan secara statis pada source ZIP dan arsip keluaran. Pengujian browser, login nyata, upload ke Supabase, dan transaksi database produksi belum dilakukan. Terapkan migrasi tambahan terlebih dahulu sebelum menguji upload foto.
