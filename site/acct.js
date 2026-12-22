// 帳號記憶（v3.0）
// 1. 這段在 app.js 之前執行：決定本分頁使用哪一份本機存檔，訪客永遠是 wuwa.v2。
// 2. 身分只取自 Claude 平台的 user 能力（不收密碼）。平台沒有回應、未登入或無權限時，一律照常以訪客本機模式使用。
// 3. 帳號資料存於 wuwa.v2@<平台 id>；不會把訪客資料自動歸給任何帳號，複製必須本人確認且只限空白帳號。
// 4. 私人雲端同步為選用，只寫入 data/users/<本人 id>/（平台規定連擁有者都讀不到），預設關閉。
(function(){
 const GUEST='wuwa.v2',INDEX='wuwa.acctIndex',TAB='wuwa.tab',FLASH='wuwa.flash';
 const read=(s,k)=>{try{return JSON.parse(s.getItem(k)||'null')}catch{return null}};
 const index=()=>{const x=read(localStorage,INDEX);return x&&typeof x==='object'&&x.ids&&typeof x.ids==='object'?x:{ids:{}}};
 const keyOf=id=>GUEST+'@'+encodeURIComponent(id);
 const tab=read(sessionStorage,TAB);
 const idx=index();
 const P={kind:'guest',key:GUEST,id:null,pending:false,why:''};
 if(tab&&tab.k==='u'&&typeof tab.id==='string'&&idx.ids[tab.id]){
  P.kind='account';P.id=tab.id;P.key=keyOf(tab.id);P.pending=true;P.why='verify';
 }else if(!(tab&&tab.k==='g')&&Object.values(idx.ids).some(x=>x&&x.auto)){
  // 這個瀏覽器記住過帳號：先遮住內容，確認目前身分後才決定顯示訪客或帳號資料。
  P.pending=true;P.why='decide';
 }
 window.WUWA_PROFILE=P;
 if(P.pending)document.documentElement.classList.add('acctPending');
 function conceal(){P.pending=true;document.documentElement.classList.add('acctPending')}
 let checking=false
 async function recheck(){
  if(P.kind!=='account'||checking||P.pending)return
  checking=true;conceal()
  try{
   const u=await Promise.race([A.user.me(),timeout(5000)])
   if(u&&String(u.id)===P.id&&index().ids[P.id]){unhide();return}
  }catch{}
  finally{checking=false}
  A.setTab({k:'g',why:'changed'});reload()
 }
 addEventListener('pageshow',e=>{if(e.persisted)recheck()})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)recheck()})
 addEventListener('focus',()=>{if(!document.hidden)recheck()})

 const A=window.WUWA_ACCT={GUEST,INDEX,TAB,keyOf,index,
  saveIndex(x){try{localStorage.setItem(INDEX,JSON.stringify(x));return true}catch{return false}},
  setTab(v){try{v?sessionStorage.setItem(TAB,JSON.stringify(v)):sessionStorage.removeItem(TAB)}catch{}},
  flash(t){try{sessionStorage.setItem(FLASH,t)}catch{}},
  user:null,db:null,meId:null,state:'loading',cloud:{status:'off'}
 };
 // 只有 JSON 物件且沒有實際進度時，才算空白帳號；介面預設值與練軸器按鍵偏好不算進度。
 A.isBlank=raw=>{
  if(raw==null)return true;
  try{const d=JSON.parse(raw);return !d||typeof d!=='object'||Object.keys(d).every(k=>['echo','oSel','topup','focus','scored','drillPrefs'].includes(k))}catch{return false}
 };
 const unhide=()=>{P.pending=false;document.documentElement.classList.remove('acctPending')};
 const reload=()=>{try{location.reload()}catch{}};
 const timeout=(ms,v=null)=>new Promise(r=>setTimeout(()=>r(v),ms));

 async function identify(){
  // 平台注入 window.claude 的時間不一定早於本檔；最多等 3 秒。
  for(let i=0;i<15&&!(window.claude&&typeof window.claude.use==='function');i++)await timeout(200);
  const cl=window.claude;
  if(!cl||typeof cl.use!=='function')return null;
  try{
   const user=await Promise.race([cl.use('user'),timeout(10000)]);
   if(!user)return null;
   const me=await Promise.race([user.me(),timeout(8000)]);
   if(!me||!me.id)return null;
   A.user=user;A.meId=String(me.id);
   return A.meId;
  }catch{return null}
 }
 A.ready=(async()=>{
  const id=await identify();
  A.state=id?'signed':'none';
  if(P.kind==='account'){
   if(id===P.id&&index().ids[P.id]){unhide();A.after&&A.after();return}
   // 身分不符或無法確認：不顯示前一位的資料，改回訪客。
   A.setTab({k:'g',why:id?'changed':'unverified'});
   A.flash(id?'目前的 Claude 身分與這個分頁原本的帳號不同，已切回訪客模式，前一位的資料沒有顯示。':'無法確認 Claude 身分，已改用訪客本機模式。');
   reload();return;
  }
  if(P.why==='decide'){
   const x=index().ids[id||''];
   if(id&&x&&x.auto){A.setTab({k:'u',id});reload();return}
   unhide();
  }
  A.after&&A.after();
 })();
 // 平台 10 秒內一定有結果；保險起見 20 秒仍未確認就解除遮罩並改回訪客。
 setTimeout(()=>{if(!P.pending||checking)return;if(P.kind==='account'){A.setTab({k:'g',why:'timeout'});A.flash('確認身分逾時，已改用訪客本機模式。');reload()}else unhide()},20000);
})();
