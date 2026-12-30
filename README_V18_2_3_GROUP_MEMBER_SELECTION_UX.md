HPDKI DEPOK V18.2.3 — GROUP MEMBER SELECTION UX

Perubahan:
- Mengganti native multi-select yang tampil seperti kotak dokumen dengan daftar anggota berbentuk baris pilihan/checkbox.
- Pencarian anggota berdasarkan nama dan nomor keanggotaan.
- Pilih semua anggota dengan satu checkbox.
- Menampilkan jumlah anggota terpilih dan chip nama anggota terpilih.
- Klik chip untuk membatalkan pilihan anggota tersebut.
- Pilihan disinkronkan ke select tersembunyi yang tetap dipakai oleh RPC create_group, sehingga kontrak backend tidak berubah.
- Setelah grup dibuat, pilihan dibersihkan.
- Daftar anggota dapat digulir pada layar kecil.

Tidak ada perubahan SQL, RLS, RPC, skema database, atau data anggota.

Validasi lokal:
- Node JavaScript syntax check: PASS.
- ZIP integrity: PASS.
Catatan: uji browser dan dua akun di Netlify tetap diperlukan.
