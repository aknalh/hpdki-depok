# HPDKI Depok V15.7 — Account Activation & Member Linking

## Alur baru
1. Calon anggota mengisi formulir pendaftaran. Tidak ada password pada formulir.
2. Pengurus memverifikasi dan menyetujui pendaftaran.
3. Pada Dashboard Admin > Keanggotaan, pengurus menekan **Kirim email aktivasi**.
4. Jika alamat email belum memiliki akun Auth, Supabase mengirim undangan (invite) ke email anggota.
5. Jika alamat email sudah memiliki akun Auth, Edge Function membuat tautan recovery/pembuatan password dan mengirimkannya melalui Resend (memerlukan RESEND_API_KEY).
6. Anggota membuka tautan, membuat password minimal 8 karakter, lalu sistem mengaitkan akun dengan data keanggotaan yang emailnya sama dan sudah disetujui.
7. Anggota login seperti biasa dengan email dan password.

Tombol **Hubungkan akun lama** tetap tersedia sebagai jalur pengurus untuk akun yang sudah memiliki password dan ingin langsung dihubungkan. Email harus sama persis dan validasi dilakukan oleh database.

## Instalasi (urutannya penting)
1. Backup database dan website.
2. Supabase SQL Editor: jalankan `migration_v15_6_1_registration_gps_compatibility.sql` bila migrasi GPS sebelumnya belum pernah berhasil dijalankan.
3. Jalankan `migration_v15_7_email_activation.sql`.
4. Deploy Edge Function `hpdki-send-member-activation`:
   - Supabase CLI: `supabase functions deploy hpdki-send-member-activation`
   - Pastikan project sudah terhubung ke Supabase project yang dipakai website.
5. Atur secrets Edge Function:
   - `HPDKI_SITE_URL` = URL website produksi, misalnya `https://NAMA-SITE.netlify.app` (tanpa slash terakhir).
   - `RESEND_API_KEY` = API key Resend. Wajib untuk mengirim tautan recovery kepada email yang sudah memiliki akun Auth.
   - `HPDKI_EMAIL_FROM` = alamat pengirim terverifikasi, misalnya `HPDKI Depok <akun@domain-anda.id>`.
   Supabase menyediakan `SUPABASE_URL`, `SUPABASE_ANON_KEY`, dan `SUPABASE_SERVICE_ROLE_KEY` pada runtime Edge Function.
6. Di Supabase Authentication > URL Configuration, tambahkan URL berikut ke Redirect URLs:
   - `https://NAMA-SITE.netlify.app/aktivasi-akun.html`
   - URL preview/development jika memang digunakan.
7. Untuk undangan akun baru, atur Email Templates > Invite User agar tombol/link memakai `{{ .ConfirmationURL }}` dan arahkan redirect ke halaman aktivasi. Gunakan SMTP kustom untuk pengiriman yang andal dan identitas email resmi.
8. Deploy isi folder `hpdki` ke Netlify.
9. Uji dengan satu email anggota baru dan satu email yang sudah memiliki akun Auth.

## Catatan untuk akun lama
- Bila anggota sudah punya akun Auth dan password yang masih diketahui, pengurus dapat memakai **Hubungkan akun lama**. Ini memanggil fungsi database yang memeriksa email secara ketat.
- Bila anggota lupa password atau ingin menetapkan password baru lewat email, tombol **Kirim email aktivasi** mengirim tautan recovery melalui Resend. Domain pengirim harus diverifikasi pada Resend.
- Jangan membuat akun Auth kedua dengan email yang sama.
- Tidak ada password yang disimpan di tabel `membership_applications`.

## Verifikasi dan batas pengujian
- JavaScript diperiksa dengan `node --check`.
- SQL dan Edge Function disertakan, tetapi belum dijalankan pada project Supabase produksi dari sesi ini.
- Email tidak dapat dikirim sebelum Edge Function dideploy, redirect URL dikonfigurasi, dan SMTP/Resend siap.
- Aktivasi hanya dapat mengaitkan email yang sudah diverifikasi dengan satu data anggota berstatus approved/active. Super Admin tidak diberikan lewat alur ini.


## V15.7.1 — UX perbaikan tombol pengaitan
- Tombol diubah menjadi **Hubungkan akun yang sudah ada** agar tidak disalahartikan sebagai pembuatan akun.
- Jika akun Auth tidak ditemukan, sistem menawarkan untuk mengirim email aktivasi. Jika disetujui, UI memanggil Edge Function aktivasi; anggota tidak perlu membuat akun secara manual terlebih dahulu.
- Jika Edge Function/email belum dikonfigurasi, UI menampilkan pesan error yang mengarahkan pengurus memeriksa deployment dan konfigurasi.

## V15.7.2 hotfix — profiles role constraint and password visibility
1. Jalankan `supabase/migration_v15_7_2_profiles_role_constraint_fix.sql` di Supabase SQL Editor.
2. Deploy ulang folder website ke Netlify. Perbaikan halaman aktivasi menambahkan tombol mata pada kedua kolom password.
3. Jika password sudah berhasil disimpan pada percobaan sebelumnya tetapi RPC gagal, buka kembali tautan aktivasi terbaru atau login ulang sesuai status akun; jangan mengirim password ke pengurus.


## V17.0.3 – GPS Acquisition Restored

- Mempertahankan mekanisme pengambilan GPS asli (`enableHighAccuracy: true`, timeout 15 detik) yang sebelumnya berfungsi.
- Mempertahankan normalisasi koma menjadi titik dan validasi koordinat saat penyimpanan data ternak.
- Tidak ada perubahan skema database.
