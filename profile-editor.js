(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const loading = $('peLoading');
  const form = $('profileForm');
  let supabaseClient = null;
  let currentUser = null;
  let map = null;
  let marker = null;
  let avatarFile = null;
  let avatarUrl = '';
  let approvedMember = false;
  let memberRecord = null;

  function showError(message) {
    loading.hidden = false;
    loading.style.display = 'block';
    loading.classList.add('pe-error-card');
    loading.textContent = message;
  }
  function showStatus(message, error = false) {
    const el = $('saveStatus');
    el.textContent = message;
    el.classList.toggle('error', error);
  }
  function showSubmissionComplete(message) {
    showStatus('');
    $('submissionCompleteText').textContent = message;
    $('submissionComplete').hidden = false;
    $('profileActions').hidden = true;
    $('saveProfile').disabled = true;
    $('saveProfile').textContent = 'Pengajuan Tercatat';
    $('submissionComplete').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function initials(name) {
    return String(name || 'HP').trim().split(/\s+/).slice(0, 2).map(x => x[0] || '').join('').toUpperCase() || 'HP';
  }
  function setAvatar(url, name) {
    const box = $('avatarPreview');
    box.replaceChildren();
    if (url) {
      const img = document.createElement('img');
      img.src = url;
      img.alt = 'Foto profil';
      box.append(img);
    } else box.textContent = initials(name);
  }
  function setPoint(lat, lng) {
    lat = Number(lat); lng = Number(lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
    $('latitude').value = lat.toFixed(7);
    $('longitude').value = lng.toFixed(7);
    if (map && window.L) {
      if (marker) marker.setLatLng([lat, lng]);
      else marker = window.L.marker([lat, lng], { draggable: true }).addTo(map);
      marker.off('dragend').on('dragend', () => {
        const p = marker.getLatLng();
        $('latitude').value = p.lat.toFixed(7);
        $('longitude').value = p.lng.toFixed(7);
      });
      map.setView([lat, lng], 15);
    }
  }
  function initMap() {
    if (!window.L) {
      $('profileMap').textContent = 'Peta tidak termuat. Biodata tetap dapat diperbarui tanpa memilih titik peta.';
      return;
    }
    try {
      map = window.L.map('profileMap', { scrollWheelZoom: false }).setView([-6.4025, 106.7942], 12);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '© OpenStreetMap'
      }).addTo(map);
      map.on('click', e => setPoint(e.latlng.lat, e.latlng.lng));
      if ($('latitude').value && $('longitude').value) setPoint($('latitude').value, $('longitude').value);
      setTimeout(() => map.invalidateSize(), 250);
    } catch (_) {
      $('profileMap').textContent = 'Peta tidak tersedia saat ini. Biodata tetap dapat diperbarui.';
    }
  }
  function fillProfile(user, accountProfile = null) {
    const meta = user.user_metadata || {};
    const p = meta.profile_data || {};
    // Prefer canonical public.profiles values when available.
    $('fullName').value = accountProfile?.full_name || meta.full_name || meta.name || user.email?.split('@')[0] || '';
    $('email').value = user.email || '';
    $('phone').value = accountProfile?.phone || meta.phone || ''; 
    $('street').value = p.street_address || '';
    $('village').value = p.village || '';
    $('district').value = p.district || '';
    $('city').value = p.city || 'Depok';
    $('farmName').value = p.farm_name || '';
    $('website').value = p.website_url || '';
    $('livestock').value = p.livestock_type || '';
    $('message').value = p.message || '';
    $('latitude').value = p.farm_latitude || '';
    $('longitude').value = p.farm_longitude || '';
    $('publicProfile').checked = !!p.public_profile;
    avatarUrl = meta.avatar_url || meta.picture || p.avatar_url || '';
    setAvatar(avatarUrl, $('fullName').value);
    initMap();
  }
  async function boot() {
    const cfg = window.HPDKI_CONFIG || {};
    if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
      showError('Konfigurasi Supabase tidak ditemukan. Pastikan assets/config.js ikut diunggah ke Netlify.');
      return;
    }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      showError('Library Supabase gagal dimuat. Periksa koneksi internet/CDN lalu muat ulang halaman.');
      return;
    }
    supabaseClient = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    let result;
    try {
      result = await Promise.race([
        supabaseClient.auth.getSession(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Pemeriksaan sesi terlalu lama. Muat ulang halaman atau login kembali.')), 12000))
      ]);
    } catch (err) {
      showError(err.message || 'Sesi akun gagal diperiksa.');
      return;
    }
    if (result.error) {
      showError('Sesi akun tidak dapat diperiksa: ' + result.error.message);
      return;
    }
    currentUser = result.data?.session?.user || null;
    if (!currentUser) {
      showError('Anda belum login. Silakan login melalui website, kemudian buka kembali menu Perbarui Profil.');
      return;
    }
    if (!currentUser.email_confirmed_at) {
      showError('Email akun belum diverifikasi. Verifikasi email terlebih dahulu.');
      return;
    }
    let accountProfile = null;
    try {
      const profileResult = await supabaseClient
        .from('profiles')
        .select('id,full_name,phone,role,membership_status,membership_number')
        .eq('id', currentUser.id)
        .maybeSingle();
      if (!profileResult.error) accountProfile = profileResult.data || null;
    } catch (_) {
      // Fall back to Auth metadata if profile read is restricted.
    }
    fillProfile(currentUser, accountProfile);
    // Detect an already-approved member from the authoritative linked membership record.
    // If the account is not linked yet, the RPC returns P0002 and the page remains in
    // registration mode. Do not infer membership from user_metadata or the role alone.
    try {
      const memberResult = await supabaseClient.rpc('hpdki_member_center_get_v154');
      if (!memberResult.error && memberResult.data) {
        memberRecord = memberResult.data;
        const status = String(memberRecord.status || '').toLowerCase();
        approvedMember = status === 'approved' || status === 'active';
        if (approvedMember) {
          // Populate the form from the approved membership record, not stale auth metadata.
          $('fullName').value = memberRecord.full_name || $('fullName').value;
          $('phone').value = memberRecord.phone || $('phone').value;
          $('street').value = memberRecord.street_address || $('street').value;
          $('village').value = memberRecord.village || $('village').value;
          $('district').value = memberRecord.district || $('district').value;
          $('city').value = memberRecord.city || $('city').value;
          $('farmName').value = memberRecord.farm_name || $('farmName').value;
          $('website').value = memberRecord.website_url || $('website').value;
          $('livestock').value = memberRecord.livestock_type || $('livestock').value;
          $('message').value = memberRecord.message || $('message').value;
          $('latitude').value = memberRecord.farm_latitude ?? $('latitude').value;
          $('longitude').value = memberRecord.farm_longitude ?? $('longitude').value;
          $('publicProfile').checked = !!memberRecord.public_profile;
          avatarUrl = memberRecord.avatar_url || avatarUrl;
          setAvatar(avatarUrl, $('fullName').value);
          $('registrationConsentSection').hidden = true;
          $('registrationConsentSection').style.display = 'none';
          $('saveProfile').textContent = 'Simpan / Update Profil';
          document.querySelector('.pe-intro').textContent = 'Perbarui informasi profil dan pondok ternak Anda. Perubahan akan disimpan pada data keanggotaan HPDKI Depok. Nomor anggota dan status keanggotaan tetap.';
          setAvatar(avatarUrl, $('fullName').value);
        }
      }
    } catch (_) {
      // Keep registration flow available if no linked member record exists.
    }
    loading.hidden = true;
    form.hidden = false;
    form.style.display = 'block';
  }

  $('avatarFile').addEventListener('change', event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      showStatus('Foto harus JPG, PNG, atau WebP dan maksimal 5 MB.', true);
      event.target.value = '';
      return;
    }
    avatarFile = file;
    setAvatar(URL.createObjectURL(file), $('fullName').value);
  });
  $('removeAvatar').addEventListener('click', () => {
    avatarFile = null;
    avatarUrl = '';
    $('avatarFile').value = '';
    setAvatar('', $('fullName').value);
  });
  $('fullName').addEventListener('input', () => {
    if (!avatarUrl && !avatarFile) setAvatar('', $('fullName').value);
  });
  $('useGps').addEventListener('click', () => {
    if (!navigator.geolocation) return showStatus('GPS tidak tersedia pada perangkat ini.', true);
    showStatus('Mengambil lokasi GPS…');
    navigator.geolocation.getCurrentPosition(pos => {
      setPoint(pos.coords.latitude, pos.coords.longitude);
      showStatus('Lokasi GPS berhasil diambil.');
    }, err => showStatus('Lokasi tidak dapat diambil: ' + err.message, true), {
      enableHighAccuracy: true, timeout: 15000
    });
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = $('saveProfile');
    button.disabled = true;
    showStatus('Menyimpan perubahan…');
    try {
      const fullName = $('fullName').value.trim();
      if (fullName.length < 2) throw new Error('Nama tampilan minimal 2 karakter.');
      if (avatarFile) {
        const ext = avatarFile.type === 'image/png' ? 'png' : avatarFile.type === 'image/webp' ? 'webp' : 'jpg';
        const path = `${currentUser.id}/avatar-${Date.now()}.${ext}`;
        const upload = await supabaseClient.storage.from('profile-avatars').upload(path, avatarFile, {
          upsert: true, contentType: avatarFile.type, cacheControl: '3600'
        });
        if (upload.error) throw new Error('Upload foto gagal. Pastikan migrasi bucket profile-avatars sudah dijalankan. ' + upload.error.message);
        avatarUrl = supabaseClient.storage.from('profile-avatars').getPublicUrl(path).data.publicUrl;
      }
      const parseGpsCoordinate = (raw, label, min, max) => {
        const text = String(raw ?? '').trim().replace(',', '.');
        if (!text) return null;
        const value = Number(text);
        if (!Number.isFinite(value) || value < min || value > max) {
          throw new Error(label + ' GPS tidak valid. Gunakan angka desimal, misalnya -6.3963262.');
        }
        return value;
      };
      const latitude = parseGpsCoordinate($('latitude').value, 'Latitude', -90, 90);
      const longitude = parseGpsCoordinate($('longitude').value, 'Longitude', -180, 180);
      if ((latitude === null) !== (longitude === null)) {
        throw new Error('Latitude dan Longitude harus diisi bersamaan.');
      }
      const profileData = {
        street_address: $('street').value.trim(), village: $('village').value.trim(),
        district: $('district').value.trim(), city: $('city').value.trim(),
        farm_name: $('farmName').value.trim(), website_url: $('website').value.trim(),
        livestock_type: $('livestock').value, message: $('message').value.trim(),
        farm_latitude: latitude, farm_longitude: longitude,
        public_profile: $('publicProfile').checked, avatar_url: avatarUrl
      };
      const applicationData = {
        full_name: fullName, phone: $('phone').value.trim(), avatar_url: avatarUrl,
        street_address: profileData.street_address, village: profileData.village,
        district: profileData.district, city: profileData.city,
        farm_name: profileData.farm_name, website_url: profileData.website_url,
        livestock_type: profileData.livestock_type, message: profileData.message,
        farm_latitude: profileData.farm_latitude, farm_longitude: profileData.farm_longitude,
        public_profile: profileData.public_profile
      };
      if (!applicationData.phone || !applicationData.street_address || !applicationData.village || !applicationData.district || !applicationData.city) {
        throw new Error('Lengkapi WhatsApp, alamat jalan, kelurahan, kecamatan, dan kota/kabupaten sebelum menyimpan.');
      }
      const update = await supabaseClient.auth.updateUser({ data: {
        ...(currentUser.user_metadata || {}), full_name: fullName,
        phone: applicationData.phone, avatar_url: avatarUrl, profile_data: { ...profileData, avatar_url: avatarUrl }
      }});
      if (update.error) throw update.error;
      currentUser = update.data.user;
      if (approvedMember) {
        const memberUpdate = await supabaseClient.rpc('hpdki_member_center_update_v154', { p_data: applicationData });
        if (memberUpdate.error) throw new Error('Profil akun tersimpan, tetapi data keanggotaan belum berhasil diperbarui: ' + memberUpdate.error.message);
        showStatus('Profil anggota berhasil diperbarui. Nomor anggota dan status keanggotaan tetap dikelola oleh pengurus.');
        button.textContent = 'Tersimpan ✓';
        avatarFile = null;
        return;
      }
      const application = await supabaseClient.rpc('hpdki_submit_membership_application_v160', { p_data: applicationData });
      if (application.error) {
        const rpcMessage = String(application.error.message || '');
        if (/sudah memiliki pengajuan|pengajuan.*masih berlaku|already.*application|duplicate/i.test(rpcMessage)) {
          showSubmissionComplete('Akun ini sudah memiliki pengajuan keanggotaan yang masih berlaku. Pengajuan tidak dikirim ulang. Silakan lakukan pembayaran registrasi Rp100.000,- dan konfirmasi kepada Admin HPDKI Depok. Pengurus akan memeriksa pengajuan setelah pembayaran diverifikasi.');
          avatarFile = null;
          return;
        }
        throw new Error('Profil akun tersimpan, tetapi pengajuan keanggotaan belum berhasil dikirim: ' + rpcMessage);
      }
      showSubmissionComplete('Profil berhasil diperbarui dan permintaan keanggotaan otomatis tercatat. Status awal: Menunggu pemeriksaan pengurus. Silakan lakukan pembayaran registrasi Rp100.000,- dan konfirmasi kepada Admin HPDKI Depok. Keanggotaan dan nomor anggota baru aktif setelah pembayaran diverifikasi dan pengurus menyetujui pengajuan.');
      avatarFile = null;
    } catch (err) {
      showStatus(err.message || 'Gagal menyimpan profil.', true);
    } finally {
      button.disabled = !$('submissionComplete').hidden;
    }
  });

  boot().catch(err => showError('Halaman gagal dimuat: ' + (err.message || 'Kesalahan tidak diketahui')));
})();
