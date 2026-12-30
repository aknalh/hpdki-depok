(async()=>{
  const loginPath='akun.html';
  const page=location.pathname.split('/').pop()||'index.html';
  const cfg=window.HPDKI_CONFIG||{};
  const app=document.getElementById('app');
  const fail=(message)=>{if(app) app.innerHTML=`<main style="max-width:640px;margin:12vh auto;padding:24px;font:16px sans-serif;color:#244635"><h1>HPDKI belum dapat dibuka</h1><p>${message}</p><a href="akun.html">Buka Login / Daftar</a></main>`};
  if(!window.supabase||!cfg.supabaseUrl||!cfg.supabaseAnonKey){fail('Konfigurasi autentikasi belum termuat.');return;}
  // Beranda, Profil Organisasi, Berita, Statistik, dan Peta merupakan halaman publik.
  if(['index.html','profil.html','berita.html','statistik-ternak.html','peta-peternakan.html'].includes(page)){const script=document.createElement('script');script.type='module';script.src='assets/app.js?v=18.5.0-youtube-channel';document.body.appendChild(script);return;}
  try{
    const client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
    const marker=sessionStorage.getItem('hpdki_login_completed');
    if(marker!=='yes'){location.replace(loginPath);return;}
    const {data,error}=await client.auth.getSession();
    if(error) throw error;
    if(!data.session || !data.session.user?.email_confirmed_at){sessionStorage.removeItem('hpdki_login_completed');location.replace(loginPath);return;}
    const script=document.createElement('script');script.type='module';script.src='assets/app.js?v=18.5.0-youtube-channel';document.body.appendChild(script);
  }catch(e){sessionStorage.removeItem('hpdki_login_completed');fail('Pemeriksaan login gagal. Silakan masuk kembali.');}
})();
