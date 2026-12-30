(()=> {
 const cfg=window.HPDKI_CONFIG||{},$=id=>document.getElementById(id);
 if(!$("mcChat")||!window.supabase||!cfg.supabaseUrl||!cfg.supabaseAnonKey)return;
 const db=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
 let me=null,myName="Anggota",people=[],conversations=[],active=null,feed=null,typingChannel=null,presenceChannel=null,onlineIds=new Set(),typingTimer=null,selectedFile=null,audioContext=null,soundEnabled=localStorage.getItem("hpdki_chat_sound")!=="off";
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const stamp=v=>new Date(v).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});
 const connection=(t,ok)=>{$("hcConnection").textContent=t;$("hcConnection").classList.toggle("is-online",!!ok)};
 function tone(){
  if(!soundEnabled)return;
  try{
   const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
   audioContext=audioContext||new C();
   if(audioContext.state==="suspended")audioContext.resume();
   const c=audioContext,o=c.createOscillator(),g=c.createGain();
   o.type="sine";o.frequency.setValueAtTime(880,c.currentTime);
   o.frequency.exponentialRampToValueAtTime(660,c.currentTime+.12);
   g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.16,c.currentTime+.025);
   g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.32);
   o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.34);
  }catch(e){}
 }
 async function init(){
  const {data:{session}}=await db.auth.getSession();if(!session){$("mcChat").hidden=true;return}
  const {data:profile,error}=await db.rpc("hpdki_member_center_get_v154");
  if(error||!profile||!["approved","active"].includes(profile.status)){$("mcChat").hidden=true;return}
  const {data:id,error:idErr}=await db.rpc("hpdki_chat_my_member_id");if(idErr||!id){$("mcChat").hidden=true;return}
  me=id;myName=profile.full_name||"Anggota";$("mcChat").hidden=false;
  const {data:members,error:membersErr}=await db.rpc("hpdki_chat_list_members");
  if(membersErr){connection("Chat belum aktif — periksa migrasi V16.5",false);return}
  people=members||[];renderPicker();await loadConversations();subscribeGlobal();setupNotifications();
 }
 function renderPicker(){$("hcMemberSelect").innerHTML='<option value="">Pilih anggota…</option>'+people.map(p=>`<option value="${p.member_id}">${onlineIds.has(p.member_id)?"● Online · ":""}${esc(p.full_name)}${p.membership_number?" · "+esc(p.membership_number):""}</option>`).join("")}
 $("hcNewChat").addEventListener("click",()=>{const panel=$("hcNewChatActions");panel.hidden=!panel.hidden;$("hcNewChat").setAttribute("aria-expanded",String(!panel.hidden));$("hcMemberPicker").hidden=true;$("hcGroupTools").hidden=true;});
 $("hcChooseDirect")?.addEventListener("click",()=>{$("hcNewChatActions").hidden=true;$("hcMemberPicker").hidden=!$("hcMemberPicker").hidden;});
 $("hcChooseGroup")?.addEventListener("click",()=>{if($("hcGroupTools").dataset.allowed!=="true")return;$("hcNewChatActions").hidden=true;$("hcGroupTools").hidden=false;$("hcGroupTitle").focus();});
 function returnToMessenger(){
  active=null;window.hpdkiActiveChatId=null;
  $("hcActiveChat").hidden=true;$("hcChatBlank").hidden=false;
  $("mcChat").classList.remove("has-active-chat");
  $("hcNewChatActions").hidden=true;$("hcMemberPicker").hidden=true;$("hcGroupTools").hidden=true;
  $("hcConversationSearch")?.focus({preventScroll:true});
 }
 $("hcBackToChats")?.addEventListener("click",returnToMessenger);
 async function startDirectChat(){
  const memberId=$("hcMemberSelect").value;
  if(!memberId)return;
  const btn=$("hcStartDirect");
  btn.disabled=true;btn.textContent="Membuka chat…";
  try{
   const {data:conversationId,error:rpcError}=await db.rpc("hpdki_chat_open_direct",{p_member_id:memberId});
   if(rpcError)throw rpcError;
   const id=typeof conversationId==="string"?conversationId:(conversationId?.id||conversationId?.conversation_id);
   if(!id)throw new Error("Server tidak mengembalikan ID percakapan.");
   await loadConversations();
   let conversation=conversations.find(c=>String(c.id)===String(id));
   // Fallback: fetch the exact conversation returned by RPC when inbox refresh
   // has not yet populated the new membership/conversation row.
   if(!conversation){
    const [{data:c,error:cError},{data:ms,error:mError},{data:mine,error:mineError}]=await Promise.all([
     db.from("hpdki_chat_conversations").select("*").eq("id",id).maybeSingle(),
     db.from("hpdki_chat_members").select("conversation_id,member_application_id,last_read_at").eq("conversation_id",id),
     db.from("hpdki_chat_members").select("conversation_id,last_read_at").eq("conversation_id",id).eq("member_application_id",me).maybeSingle()
    ]);
    if(cError)throw cError;if(mError)throw mError;if(mineError)throw mineError;
    if(!c)throw new Error("Percakapan berhasil diminta, tetapi tidak dapat dibaca. Periksa kebijakan SELECT RLS tabel percakapan.");
    if(!mine)throw new Error("Akun ini belum tercatat sebagai anggota percakapan.");
    conversation={...c,members:ms||[],mine};
    conversations=[conversation,...conversations.filter(x=>x.id!==id)];
   }
   $("hcMemberPicker").hidden=true;
   $("hcNewChatActions").hidden=true;
   renderConversations();
   await openConversation(id);
   if(!active)throw new Error("Ruang chat belum berhasil dibuka. Silakan coba lagi.");
  }catch(err){
   console.error("[HPDKI Chat] open direct failed:",err);
   alert("Chat belum dapat dibuka: "+(err?.message||"Kesalahan tidak diketahui"));
  }finally{
   btn.disabled=false;btn.textContent="Mulai chat pribadi";
  }
 }
 $("hcStartDirect")?.addEventListener("click",startDirectChat);
 function titleFor(c){if(c.conversation_type==="group")return c.title||"Grup Utama HPDKI Depok";const other=c.members.find(m=>m.member_application_id!==me);return people.find(p=>p.member_id===other?.member_application_id)?.full_name||"Chat pribadi"}
 async function loadConversations(){
  const {data:mine,error}=await db.from("hpdki_chat_members").select("conversation_id,last_read_at").eq("member_application_id",me);if(error){connection("Gagal memuat chat",false);return}
  const ids=(mine||[]).map(x=>x.conversation_id);if(!ids.length){conversations=[];renderConversations();connection("Realtime aktif",true);return}
  const [{data:cs},{data:ms},{data:hidden}]=await Promise.all([
   db.from("hpdki_chat_conversations").select("*").in("id",ids).order("updated_at",{ascending:false}),
   db.from("hpdki_chat_members").select("conversation_id,member_application_id,last_read_at").in("conversation_id",ids),
   db.from("hpdki_chat_hidden_conversations").select("conversation_id").eq("member_application_id",me)
  ]);
  const hiddenIds=new Set((hidden||[]).map(x=>x.conversation_id));
  conversations=(cs||[]).filter(c=>!hiddenIds.has(c.id)).map(c=>({...c,members:(ms||[]).filter(m=>m.conversation_id===c.id),mine:(mine||[]).find(m=>m.conversation_id===c.id)}));
  for(const c of conversations){
   const {count}=await db.from("hpdki_chat_messages").select("id",{count:"exact",head:true}).eq("conversation_id",c.id).gt("created_at",c.mine?.last_read_at||"1970-01-01").neq("sender_application_id",me).is("deleted_at",null);
   c.unread=count||0;const {data:last}=await db.from("hpdki_chat_messages").select("body,attachment_name,created_at").eq("conversation_id",c.id).is("deleted_at",null).order("created_at",{ascending:false}).limit(1);c.last=last?.[0]||null;
  }
  conversations.sort((a,b)=>new Date(b.last?.created_at||b.updated_at)-new Date(a.last?.created_at||a.updated_at));renderConversations();connection("Realtime aktif",true);
 }
 function renderConversations(){
  $("hcConversationList").innerHTML=conversations.length?conversations.map(c=>{const title=titleFor(c),preview=c.last?(c.last.body||("Lampiran: "+(c.last.attachment_name||"file"))):"Belum ada pesan";return `<div class="hc-conversation-row"><button class="hc-conversation ${active?.id===c.id?"is-active":""}" data-id="${c.id}"><span class="hc-avatar">${c.conversation_type==="group"?"👥":esc(title.trim().slice(0,1).toUpperCase())}</span><span class="hc-conv-copy"><b>${esc(title)}</b><small>${esc(preview)}</small></span><span class="hc-conv-meta"><time>${c.last?.created_at?new Date(c.last.created_at).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"}):""}</time>${c.unread?`<i>${c.unread>99?"99+":c.unread}</i>`:""}</span></button><button class="hc-row-delete" data-delete="${c.id}" aria-label="Hapus percakapan">×</button></div>`}).join(""):'<div class="hc-empty">Belum ada percakapan. Tekan “Chat baru” untuk memulai.</div>';
  $("hcConversationList").querySelectorAll("[data-id]").forEach(b=>b.addEventListener("click",()=>openConversation(b.dataset.id)));
  $("hcConversationList").querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>hideConversation(b.dataset.delete)));
  window.dispatchEvent(new Event("hpdki:conversation-rendered"));
 }
 async function hideConversation(id){
  if(!confirm("Hapus percakapan ini dari daftar Anda? Riwayat anggota lain tidak akan dihapus."))return;
  const {error}=await db.from("hpdki_chat_hidden_conversations").upsert({conversation_id:id,member_application_id:me},{onConflict:"conversation_id,member_application_id"});
  if(error){alert("Percakapan belum dapat dihapus: "+error.message);return}
  if(active?.id===id){active=null;$("hcActiveChat").hidden=true;$("hcChatBlank").hidden=false;$("mcChat").classList.remove("has-active-chat")}
  await loadConversations();
 }
 async function openConversation(id){
  active=conversations.find(c=>String(c.id)===String(id));
  if(!active){
   const {data:c,error}=await db.from("hpdki_chat_conversations").select("*").eq("id",id).maybeSingle();
   if(error){console.error("[HPDKI Chat] conversation fetch:",error);alert("Tidak dapat memuat percakapan: "+error.message);return}
   if(!c){alert("Percakapan tidak ditemukan atau akun tidak memiliki akses.");return}
   const {data:ms,error:membersError}=await db.from("hpdki_chat_members").select("conversation_id,member_application_id,last_read_at").eq("conversation_id",id);
   if(membersError){alert("Tidak dapat memuat anggota percakapan: "+membersError.message);return}
   active={...c,members:ms||[]};conversations=[active,...conversations.filter(x=>x.id!==id)];
  }
  window.hpdkiActiveChatId=id;window.dispatchEvent(new CustomEvent("hpdki:chat-active",{detail:{id,type:active.conversation_type}}));
  $("hcChatBlank").hidden=true;$("hcActiveChat").hidden=false;$("mcChat").classList.add("has-active-chat");
  $("hcChatTitle").textContent=titleFor(active);$("hcChatSubtitle").textContent=active.conversation_type==="group"?"Grup bersama anggota HPDKI Depok":(onlineIds.has(active.members.find(m=>m.member_application_id!==me)?.member_application_id)?"● Online":"Offline");
  if(feed)await db.removeChannel(feed);if(typingChannel)await db.removeChannel(typingChannel);await loadMessages();
  setTimeout(()=>$("hcMessageInput")?.focus({preventScroll:true}),120);
  await db.from("hpdki_chat_members").update({last_read_at:new Date().toISOString()}).eq("conversation_id",id).eq("member_application_id",me);
  feed=db.channel("hpdki-chat-feed-"+id).on("postgres_changes",{event:"*",schema:"public",table:"hpdki_chat_messages",filter:"conversation_id=eq."+id},async payload=>{
   if(payload.new.sender_application_id!==me&&payload.eventType==="INSERT"){tone();if(document.hidden&&"Notification"in window&&Notification.permission==="granted")new Notification("Pesan baru · HPDKI Chat",{body:payload.new.body||"Anda menerima lampiran baru.",tag:"hpdki-"+id})}
   await loadMessages();await db.from("hpdki_chat_members").update({last_read_at:new Date().toISOString()}).eq("conversation_id",id).eq("member_application_id",me);await loadConversations();
  }).subscribe();
  typingChannel=db.channel("hpdki-chat-typing-"+id,{config:{broadcast:{self:false},presence:{key:me}}}).on("broadcast",{event:"typing"},({payload})=>{$("hcTyping").textContent=payload?.isTyping&&payload?.name?(payload.name+" sedang mengetik…"):""}).subscribe();
  renderConversations();
 }
 async function loadMessages(){
  if(!active)return;
  const {data,error}=await db.from("hpdki_chat_messages").select("*").eq("conversation_id",active.id).is("deleted_at",null).order("created_at",{ascending:true}).limit(250);
  if(error){$("hcMessages").innerHTML='<div class="hc-empty">Pesan tidak dapat dimuat.</div>';return}
  const rendered=await Promise.all((data||[]).map(async m=>{
   const mine=m.sender_application_id===me;
   const name=people.find(p=>p.member_id===m.sender_application_id)?.full_name||"Anggota";
   let file="";
   if(m.attachment_path){
    const isImage=/^image\/(jpeg|png|webp|gif|avif)$/i.test(m.attachment_mime||"")||/\.(jpe?g|png|webp|gif|avif)$/i.test(m.attachment_name||"");
    const filename=esc(m.attachment_name|| (isImage?"Gambar":"Lampiran"));
    if(isImage){
     const {data:signed,error:signedError}=await db.storage.from("hpdki-chat").createSignedUrl(m.attachment_path,300);
     file=signed&&!signedError
      ?`<button type="button" class="hc-image-preview" data-file="${esc(m.attachment_path)}" aria-label="Buka gambar ${filename}"><img src="${esc(signed.signedUrl)}" alt="${filename}" loading="lazy" data-image-fallback><span>${filename}</span></button>`
      :`<button type="button" class="hc-file-link" data-file="${esc(m.attachment_path)}">▧ ${filename} · Buka gambar</button>`;
    }else{
     file=`<button type="button" class="hc-file-link" data-file="${esc(m.attachment_path)}">▤ ${filename}</button>`;
    }
   }
   const recipients=active.members.filter(x=>x.member_application_id!==me);
   const read=recipients.length>0&&recipients.some(x=>x.last_read_at&&new Date(x.last_read_at)>=new Date(m.created_at));
   const receipt=mine?`<span class="hc-receipt ${read?"is-read":"is-delivered"}" aria-label="${read?"Sudah dibaca":"Terkirim"}" title="${read?"Sudah dibaca":"Terkirim"}"><svg viewBox="0 0 20 14" aria-hidden="true"><path d="M1.2 7.2 5.1 11 12.2 2.5M7.5 7.2 11.4 11 18.5 2.5"/></svg></span>`:"";
   const bodyText=String(m.body||"");
   const emojiOnly=/[\p{Extended_Pictographic}\p{Regional_Indicator}]/u.test(bodyText)&&bodyText.replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}\p{Regional_Indicator}\uFE0F\u200D\u20E3\u{1F3FB}-\u{1F3FF}\s]/gu,"")==="";
   const emojiCount=emojiOnly?(typeof Intl.Segmenter==="function"?[...new Intl.Segmenter("id",{granularity:"grapheme"}).segment(bodyText.trim())].length:[...bodyText.trim()].length):0;
   const bodyClass=emojiOnly?`hc-message-body is-emoji-only emoji-count-${Math.min(emojiCount,4)}`:"hc-message-body";
   return `<article class="hc-message ${mine?"is-mine":""}" data-message-id="${m.id}">${!mine&&active.conversation_type==="group"?`<b class="hc-sender">${esc(name)}</b>`:""}${m.body?`<div class="${bodyClass}">${esc(bodyText)}</div>`:""}${file}<time><span>${stamp(m.created_at)}${m.edited_at?" · diedit":""}</span>${receipt}</time>${mine?`<div class="hc-v182-message-actions">${!m.attachment_path&&!m.deleted_at?`<button type="button" data-message-edit="${m.id}">Edit</button>`:""}<button type="button" data-message-delete="${m.id}">Hapus</button></div>`:""}</article>`;
  }));
  $("hcMessages").innerHTML=rendered.join("")||'<div class="hc-empty">Mulai percakapan dengan mengirim pesan pertama.</div>';
  $("hcMessages").scrollTop=$("hcMessages").scrollHeight;
  window.dispatchEvent(new Event("hpdki:messages-rendered"));
  // Private signed URLs can expire or fail on a slow mobile connection. Keep a
  // readable filename fallback and let the member reopen the file on demand.
  $("hcMessages").querySelectorAll("img[data-image-fallback]").forEach(img=>img.addEventListener("error",()=>{
   const button=img.closest(".hc-image-preview");if(!button)return;
   const label=button.querySelector("span")?.textContent||"Gambar";
   button.classList.add("hc-image-preview-failed");
   img.remove();
   const fallback=document.createElement("span");fallback.textContent="▧ "+label+" · Ketuk untuk membuka gambar";
   button.appendChild(fallback);
  },{once:true}));
  $("hcMessages").querySelectorAll("[data-file]").forEach(b=>b.addEventListener("click",async()=>{
   const {data,error}=await db.storage.from("hpdki-chat").createSignedUrl(b.dataset.file,300);
   if(error||!data?.signedUrl){alert("Lampiran tidak dapat dibuka. Periksa akses penyimpanan.");return}
   window.open(data.signedUrl,"_blank","noopener");
  }));
 }
 async function send(){
  if(!active)return;const body=$("hcMessageInput").value.trim();if(!body&&!selectedFile)return;
  $("hcSend").disabled=true;let path=null,name=null,mime=null;
  try{if(selectedFile){const ext=(selectedFile.name.split(".").pop()||"file").toLowerCase();path=active.id+"/"+me+"/"+crypto.randomUUID()+"."+ext;name=selectedFile.name;mime=selectedFile.type;const {error:upErr}=await db.storage.from("hpdki-chat").upload(path,selectedFile,{upsert:false,contentType:mime});if(upErr)throw upErr}
   const {error}=await db.from("hpdki_chat_messages").insert({conversation_id:active.id,sender_application_id:me,body:body||null,attachment_path:path,attachment_name:name,attachment_mime:mime});if(error)throw error;
   $("hcMessageInput").value="";selectedFile=null;$("hcFile").value="";$("hcAttachmentName").textContent="";$("hcAttachmentName").classList.remove("has-attachment-preview");await loadMessages();await loadConversations();
  }catch(err){alert("Pesan belum terkirim: "+(err.message||"periksa koneksi"))}$("hcSend").disabled=false;
 }
 $("hcComposer").addEventListener("submit",e=>{e.preventDefault();send()});
 $("hcFile").addEventListener("change",e=>{
  const f=e.target.files?.[0];if(!f)return;
  if(f.size>10*1024*1024){alert("Ukuran lampiran maksimal 10 MB.");e.target.value="";return}
  selectedFile=f;
  const preview=$("hcAttachmentName");preview.classList.add("has-attachment-preview");
  const isImage=/^image\/(jpeg|png|webp)$/i.test(f.type)||/\.(jpe?g|png|webp)$/i.test(f.name);
  const safeName=esc(f.name);
  if(isImage){
   const url=URL.createObjectURL(f);
   preview.innerHTML=`<span class="hc-attachment-thumb"><img src="${url}" alt="Pratinjau ${safeName}"></span><span class="hc-attachment-meta"><b>${safeName}</b><small>Gambar · ${(f.size/1024/1024).toFixed(2)} MB</small></span><button type="button" class="hc-attachment-clear" aria-label="Batalkan lampiran">×</button>`;
   preview.querySelector(".hc-attachment-thumb img")?.addEventListener("load",()=>URL.revokeObjectURL(url),{once:true});
  }else{
   preview.innerHTML=`<span class="hc-attachment-file-icon">PDF</span><span class="hc-attachment-meta"><b>${safeName}</b><small>Dokumen PDF · ${(f.size/1024/1024).toFixed(2)} MB</small></span><button type="button" class="hc-attachment-clear" aria-label="Batalkan lampiran">×</button>`;
  }
 });
 $("hcAttachmentName")?.addEventListener("click",e=>{
  if(!e.target.closest(".hc-attachment-clear"))return;
  selectedFile=null;$("hcFile").value="";$("hcAttachmentName").textContent="";$("hcAttachmentName").classList.remove("has-attachment-preview");
 });
 $("hcEmoji").addEventListener("click",(event)=>{
  event.preventDefault();event.stopPropagation();
  const existing=document.querySelector(".hc-emoji-pop");if(existing){existing.remove();return}
  const emojis=["😀","😂","😊","😍","🙏","👍","👏","❤️","🎉","🐐","🐑","🔥"];
  const box=document.createElement("div");box.className="hc-emoji-pop";box.setAttribute("role","dialog");box.setAttribute("aria-label","Pilih emotikon");
  box.innerHTML=emojis.map(e=>`<button type="button" aria-label="${e}">${e}</button>`).join("");
  document.body.appendChild(box);
  const anchor=$("hcEmoji").getBoundingClientRect(),popup=box.getBoundingClientRect(),gap=10;
  const left=Math.max(12,Math.min(anchor.left+(anchor.width-popup.width)/2,window.innerWidth-popup.width-12));
  const top=Math.max(12,anchor.top-popup.height-gap);
  box.style.left=left+"px";box.style.top=top+"px";
  box.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
   const input=$("hcMessageInput"),value=b.textContent;input.value+=(input.value?" ":"")+value;input.focus();box.remove();
  }));
  const close=e=>{if(!box.contains(e.target)&&e.target!==$("hcEmoji")){box.remove();document.removeEventListener("pointerdown",close,true)}};
  setTimeout(()=>document.addEventListener("pointerdown",close,true),0);
  const dismiss=()=>{box.remove();window.removeEventListener("resize",dismiss);window.removeEventListener("scroll",dismiss,true)};
  window.addEventListener("resize",dismiss,{once:true});window.addEventListener("scroll",dismiss,true);
 });
 $("hcDeleteChat").addEventListener("click",()=>active&&hideConversation(active.id));
 $("hcMessageInput").addEventListener("input",()=>{if(!typingChannel||!active)return;typingChannel.send({type:"broadcast",event:"typing",payload:{name:myName,isTyping:true}});clearTimeout(typingTimer);typingTimer=setTimeout(()=>typingChannel?.send({type:"broadcast",event:"typing",payload:{name:myName,isTyping:false}}),1300)});
 function subscribeGlobal(){
  presenceChannel=db.channel("hpdki-chat-presence",{config:{presence:{key:me}}}).on("presence",{event:"sync"},()=>{const state=presenceChannel.presenceState();onlineIds=new Set(Object.keys(state));renderPicker();if(active){const peer=active.members.find(m=>m.member_application_id!==me)?.member_application_id;$("hcChatSubtitle").textContent=active.conversation_type==="group"?"Grup bersama anggota HPDKI Depok":(onlineIds.has(peer)?"● Online":"Offline")}}).subscribe(async state=>{if(state==="SUBSCRIBED")await presenceChannel.track({member_id:me,online_at:new Date().toISOString()})});
  db.channel("hpdki-chat-global-"+me).on("postgres_changes",{event:"*",schema:"public",table:"hpdki_chat_messages"},async payload=>{if(payload.new.sender_application_id===me)return;if(active?.id===payload.new.conversation_id)return;if(payload.eventType==="INSERT"){tone();if(document.hidden&&"Notification"in window&&Notification.permission==="granted")new Notification("Pesan baru · HPDKI Chat",{body:payload.new.body||"Anda menerima lampiran baru."})}await loadConversations()}).subscribe(s=>{if(s==="SUBSCRIBED")connection("Realtime aktif",true);if(s==="CHANNEL_ERROR")connection("Realtime terputus",false)});
 }
 function setupNotifications(){
  const button=$("hcEnableNotifications");
  const updateButton=()=>{button.textContent=soundEnabled?"🔔 Suara aktif":"🔕 Suara nonaktif";button.setAttribute("aria-pressed",String(soundEnabled));button.title="Aktifkan/nonaktifkan suara pesan dan izin notifikasi browser"};
  button.addEventListener("click",async()=>{
   // Membuka AudioContext dalam gestur pengguna agar browser mobile mengizinkan bunyi berikutnya.
   try{const C=window.AudioContext||window.webkitAudioContext;if(C){audioContext=audioContext||new C();await audioContext.resume()}}catch(e){}
   soundEnabled=!soundEnabled;localStorage.setItem("hpdki_chat_sound",soundEnabled?"on":"off");
   if(soundEnabled){tone();if("Notification"in window&&Notification.permission==="default"){try{await Notification.requestPermission()}catch(e){}}}
   updateButton();
  });
  updateButton();
 }
 window.addEventListener("hpdki:chat-refresh",()=>loadConversations());
 window.addEventListener("hpdki:chat-refresh-messages",async()=>{await loadMessages();await loadConversations()});
 db.auth.onAuthStateChange(event=>{if(event==="SIGNED_OUT"){$("mcChat").hidden=true;if(feed)db.removeChannel(feed);if(typingChannel)db.removeChannel(typingChannel);if(presenceChannel)db.removeChannel(presenceChannel)}});
 // Resize the chat panel to the *visible* viewport, including Android/iOS keyboards.
 function syncChatViewport(){
  const shell=document.querySelector("#mcChat .hc-chat-shell");
  if(!shell)return;
  const vv=window.visualViewport;
  const visibleHeight=vv?vv.height:window.innerHeight;
  const viewportOffset=vv?vv.offsetTop:0;
  const rect=shell.getBoundingClientRect();
  const top=Math.max(0,rect.top-viewportOffset);
  const available=Math.max(280,Math.floor(visibleHeight-top-8));
  shell.style.setProperty("--hc-visible-chat-height",available+"px");
 }
 const chatViewport=window.visualViewport;
 chatViewport?.addEventListener("resize",syncChatViewport);
 chatViewport?.addEventListener("scroll",syncChatViewport);
 window.addEventListener("resize",syncChatViewport);
 $("hcMessageInput")?.addEventListener("focus",()=>setTimeout(syncChatViewport,80));
 $("hcMessageInput")?.addEventListener("blur",()=>setTimeout(syncChatViewport,180));
 const chatInput=$("hcMessageInput");
 chatInput?.addEventListener("input",()=>{
  chatInput.style.height="auto";
  chatInput.style.height=Math.min(chatInput.scrollHeight,112)+"px";
  syncChatViewport();
 });
 init();
 syncChatViewport();
})();