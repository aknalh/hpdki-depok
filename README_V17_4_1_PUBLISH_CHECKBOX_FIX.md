# HPDKI Depok V17.4.1 — Publish Checkbox Fix

## Perbaikan
- Memperbaiki pembacaan checkbox `is_published` pada form admin Data Ternak.
- Sebelumnya HTML checkbox menggunakan `value="true"`, tetapi JavaScript hanya menganggap checkbox aktif jika nilai FormData adalah `"on"`. Akibatnya, meskipun checkbox dicentang, payload selalu mengirim `is_published: false`.
- Sekarang nilai publikasi dibaca langsung dari properti `.checked` checkbox.

## Dampak
- Admin dapat mempublikasikan data ternak anggota melalui Edit / Verifikasi.
- Admin dapat membatalkan publikasi dengan menghapus centang.
- Tidak mengubah GPS kandang, pemilik data, data demo, atau hak akses anggota.
- Tidak memerlukan SQL migration.

## Deployment
Upload seluruh isi folder ini ke Netlify (pastikan `index.html` berada di root deployment). Setelah deploy, lakukan hard refresh atau buka melalui tab Incognito.

## Uji
1. Admin → Data Ternak → Edit / Verifikasi pada data Draft.
2. Centang "Tampilkan pada website publik".
3. Klik "Simpan perubahan".
4. Pastikan status berubah menjadi `published` dan data muncul di website publik.
5. Ulangi dengan menghapus centang untuk memastikan data kembali menjadi `draft`.
