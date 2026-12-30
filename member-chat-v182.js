/* HPDKI Depok V18.2.0 — Messenger enhancements. Uses the existing authenticated client policy model. */
(()=>{
 const cfg=window.HPDKI_CONFIG||{},$=id=>document.getElementById(id);
 if(!$('mcChat')||!window.supabase||!cfg.supabaseUrl||!cfg.supabaseAnonKey)return;
 const db=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
 let members=[],manager=false;
 const status=t=>{const el=$('hcGroupStatus');if(el)el.textContent=t||''};
 const refresh=()=>window.dispatchEvent(new CustomEvent('hpdki:chat-refresh'));
 async function init(){
  setupGroupDialog();
  const {data:{session}}=await db.auth.getSession();if(!session)return;
  const [{data:ok},{data:list}]=await Promise.all([db.rpc('hpdki_chat_is_group_manager'),db.rpc('hpdki_chat_list_members')]);
  manager=!!ok;members=list||[];
  if(manager){$('hcGroupTools').dataset.allowed='true';fillMemberSelects()}else{$('hcGroupTools').dataset.allowed='false';$('hcChooseGroup').hidden=true}
 }
 function fillMemberSelects(){
  const opts=members.map(m=>`<option value="${m.member_id}">${safe(m.full_name)}${m.membership_number?' · '+safe(m.membership_number):''}</option>`).join('');
  $('hcGroupMembers').innerHTML=opts;
  $('hcGroupMemberAction').innerHTML='<option value="">Pilih anggota…</option>'+opts;
  const list=$('hcGroupMemberList');
  if(list){
   list.innerHTML=members.map(m=>`<label class="hc-group-member-option" data-member-search="${safe((m.full_name||'')+' '+(m.membership_number||'' )).toLocaleLowerCase('id')}"><input type="checkbox" value="${safe(m.member_id)}"><span class="hc-member-avatar">${safe((m.full_name||'?').trim().charAt(0).toUpperCase())}</span><span class="hc-member-option-text"><b>${safe(m.full_name||'Anggota')}</b><small>${safe(m.membership_number||'Anggota HPDKI')}</small></span><span class="hc-member-check" aria-hidden="true">✓</span></label>`).join('');
   list.addEventListener('change',e=>{if(e.target.matches('input[type=checkbox]'))syncGroupMemberSelection();});
  }
  $('hcGroupMemberSearch')?.addEventListener('input',e=>{
   const q=e.target.value.trim().toLocaleLowerCase('id');
   list?.querySelectorAll('.hc-group-member-option').forEach(row=>row.hidden=!row.dataset.memberSearch.includes(q));
  });
  $('hcSelectAllMembers')?.addEventListener('change',e=>{
   list?.querySelectorAll('.hc-group-member-option input').forEach(ch=>ch.checked=e.target.checked);
   syncGroupMemberSelection();
  });
  syncGroupMemberSelection();
 }
 function syncGroupMemberSelection(){
  const list=$('hcGroupMemberList'),select=$('hcGroupMembers');
  if(!list||!select)return;
  const chosen=[...list.querySelectorAll('input[type=checkbox]:checked')].map(x=>x.value);
  [...select.options].forEach(o=>o.selected=chosen.includes(o.value));
  const count=$('hcSelectedCount');if(count)count.textContent=`${chosen.length} dipilih`;
  const chips=$('hcSelectedChips');
  if(chips)chips.innerHTML=chosen.length?chosen.map(id=>{const m=members.find(x=>String(x.member_id)===String(id));return `<button type="button" class="hc-selected-chip" data-remove-member="${safe(id)}">${safe(m?.full_name||'Anggota')} <span>×</span></button>`}).join(''):'<span class="hc-chip-empty">Belum ada anggota dipilih</span>';
  const all=$('hcSelectAllMembers');
  if(all){const visible=[...list.querySelectorAll('.hc-group-member-option input')];all.checked=visible.length>0&&visible.every(x=>x.checked);all.indeterminate=visible.some(x=>x.checked)&&!all.checked;}
 }
 $('hcSelectedChips')?.addEventListener('click',e=>{
  const chip=e.target.closest('[data-remove-member]');if(!chip)return;
  const input=$('hcGroupMemberList')?.querySelector(`input[value="${CSS.escape(chip.dataset.removeMember)}"]`);
  if(input)input.checked=false;syncGroupMemberSelection();
 });

 function setupGroupDialog(){
  const panel=$('hcGroupTools'); if(!panel || panel.dataset.dialogReady==='true')return;
  panel.dataset.dialogReady='true';
  const title=panel.querySelector(':scope > b');
  if(title){
   const head=document.createElement('div');head.className='hc-group-dialog-head';
   const label=document.createElement('b');label.textContent='Kelola grup';
   const close=document.createElement('button');close.type='button';close.className='hc-group-dialog-close';close.setAttribute('aria-label','Tutup');close.textContent='×';
   close.addEventListener('click',()=>{panel.hidden=true;});
   head.append(label,close);title.replaceWith(head);
  }
  panel.addEventListener('keydown',e=>{if(e.key==='Escape')panel.hidden=true;});
 }
 function safe(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
 $('hcCreateGroupForm')?.addEventListener('submit',async e=>{
  e.preventDefault();const title=$('hcGroupTitle').value.trim();const ids=[...$('hcGroupMembers').selectedOptions].map(o=>o.value);
  const btn=$('hcCreateGroupForm').querySelector('button[type=submit]');btn.disabled=true;status('Membuat grup…');
  const {data,error}=await db.rpc('hpdki_chat_create_group',{p_title:title,p_member_ids:ids});btn.disabled=false;
  if(error){status('Gagal membuat grup: '+error.message);return}
  $('hcGroupTitle').value='';[...$('hcGroupMembers').options].forEach(o=>o.selected=false);$('hcGroupMemberList')?.querySelectorAll('input[type=checkbox]').forEach(x=>x.checked=false);if($('hcSelectAllMembers'))$('hcSelectAllMembers').checked=false;syncGroupMemberSelection();status('Grup berhasil dibuat.');refresh();
 });
 window.addEventListener('hpdki:chat-active',e=>{
  const isGroup=e.detail?.type==='group';$('hcGroupManage').hidden=!(manager&&isGroup);
  if(isGroup)$('hcGroupMemberAction').value='';
 });
 async function manage(action){
  const id=window.hpdkiActiveChatId,member=$('hcGroupMemberAction').value;
  if(!id||!member){status('Pilih anggota terlebih dahulu.');return}
  const label=action==='add'?'menambahkan anggota ini ke grup':'mengeluarkan anggota ini dari grup';
  if(!confirm('Yakin '+label+'?'))return;
  const {error}=await db.rpc('hpdki_chat_manage_group_member',{p_conversation_id:id,p_member_id:member,p_action:action});
  if(error){status('Pengelolaan anggota gagal: '+error.message);return}
  status(action==='add'?'Anggota ditambahkan.':'Anggota dikeluarkan.');refresh();
 }
 $('hcGroupAddMember')?.addEventListener('click',()=>manage('add'));
 $('hcGroupRemoveMember')?.addEventListener('click',()=>manage('remove'));
 function filterConversations(){const q=$('hcConversationSearch').value.trim().toLocaleLowerCase('id');$('hcConversationList').querySelectorAll('.hc-conversation-row').forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase('id').includes(q))}
 $('hcConversationSearch')?.addEventListener('input',filterConversations);window.addEventListener('hpdki:conversation-rendered',filterConversations);
 function filterMessages(){const q=$('hcMessageSearch').value.trim().toLocaleLowerCase('id');$('hcMessages').querySelectorAll('.hc-message').forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase('id').includes(q))}
 $('hcMessageSearch')?.addEventListener('input',filterMessages);window.addEventListener('hpdki:messages-rendered',filterMessages);
 $('hcMessages')?.addEventListener('click',async e=>{
  const edit=e.target.closest('[data-message-edit]'),del=e.target.closest('[data-message-delete]');if(!edit&&!del)return;
  const id=(edit||del).dataset.messageEdit||(edit||del).dataset.messageDelete;
  if(edit){
   const article=edit.closest('.hc-message'),current=article?.querySelector(':scope > div')?.textContent||'';
   const body=prompt('Edit pesan (maksimal 4.000 karakter):',current);if(body===null)return;
   const {error}=await db.rpc('hpdki_chat_edit_message',{p_message_id:id,p_body:body});
   if(error){alert('Pesan tidak dapat diedit: '+error.message);return}
  }else{
   if(!confirm('Hapus pesan ini? Pesan akan disembunyikan dari percakapan.'))return;
   const {error}=await db.rpc('hpdki_chat_delete_message',{p_message_id:id});
   if(error){alert('Pesan tidak dapat dihapus: '+error.message);return}
  }
  window.dispatchEvent(new CustomEvent('hpdki:chat-refresh-messages'));
 });
 db.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT'){$('hcGroupTools').hidden=true;$('hcNewChatActions').hidden=true}});
 init();
})();
