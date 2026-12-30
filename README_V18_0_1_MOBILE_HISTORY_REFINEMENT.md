# HPDKI Depok V18.0.1 — Mobile & Historical Data Refinement

## Perubahan
- Tabel populasi per kecamatan, kelurahan, dan jenis ternak ditampilkan sebagai kartu ringkas pada layar ponsel; kolom tidak lagi memaksa scroll horizontal.
- Tabel histori selalu menampilkan 12 bulan kalender terakhir.
- Bulan tanpa snapshot ditandai **Belum ada snapshot** dan tidak diberi angka nol atau angka hasil perkiraan.
- Ringkasan jumlah bulan dengan snapshot ditampilkan di bawah tabel.
- Cache-busting CSS dan JavaScript admin diperbarui ke V18.0.1.

## Database dan keamanan
- Tidak ada migration SQL baru.
- RPC `hpdki_government_monitoring_v180` tetap digunakan tanpa perubahan.
- Tidak ada perubahan data anggota, nomor anggota, ternak, atau histori.
- Histori hanya menampilkan data yang benar-benar dikembalikan RPC.

## Deploy
1. Backup source Netlify.
2. Deploy seluruh isi folder `hpdki` dari ZIP ini.
3. Tidak perlu menjalankan SQL ulang.
4. Login sebagai Super Admin/Ketua/Sekretaris, buka Monitoring Pemerintah, lalu refresh.

## Pemeriksaan lokal
- `node --check assets/admin.js` berhasil.
- Integrasi browser dan database produksi tetap perlu diuji setelah deploy.
