# HPDKI Depok V17.3.3 — Admin Livestock Form Fix

## Perbaikan
- Form edit admin tidak lagi mengirim `NULL` untuk field yang dibiarkan kosong. Pada operasi UPDATE, field kosong dihilangkan dari payload sehingga nilai lama di database tetap terjaga.
- `count` dan `available_count` memakai nilai lama saat edit bila input kosong; untuk data baru default ke 0.
- `available_count` ditandai wajib pada form admin.
- `species` dinormalisasi menjadi huruf kecil (`kambing` / `domba`) dan nilai lama dipertahankan jika tidak dipilih ulang.
- Relasi pemilik (`owner_id`, `owner_member_id`) dipertahankan saat edit jika pilihan pemilik tidak berubah/tidak tersedia di daftar opsi.
- Foto tetap dipilih dari perangkat dan diunggah ke Supabase Storage; website tetap menggunakan URL pada field `website_url`.

## Pemasangan
1. Ekstrak ZIP.
2. Deploy seluruh isi folder `hpdki` ke Netlify.
3. Tidak ada SQL migration tambahan pada versi ini.
4. Setelah Published, lakukan hard refresh / buka incognito.

## Pengujian
1. Admin buka Data Ternak.
2. Edit data lama, jangan kosongkan field yang ada.
3. Ubah hanya status publikasi, lalu simpan.
4. Pastikan `species`, `count`, dan `available_count` tidak berubah/hilang.
5. Edit lagi dan ubah satu field saja; pastikan field lain tetap sama.
6. Pastikan data yang disetujui muncul di katalog publik.

Versi ini tidak menghapus atau mereset data anggota maupun data ternak.
