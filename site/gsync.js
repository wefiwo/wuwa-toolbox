// Google 登入與雲端同步（獨立版）
// 1. 在 app.js、acct-ui.js 之後載入，沿用 ask()、notify()。本機存檔位置不變（wuwa.v2），雲端只是同一份資料的備份與跨裝置同步。
// 2. 雲端位置：Firestore saves/<Google uid>，安全規則只允許本人讀寫（見 firestore.rules）。不收集密碼，網站只拿到 uid、顯示名稱與 email。
// 3. 任何會「取代」資料的動作都先詢問；以雲端取代本機前，會把本機原資料另存一份（wuwa.gsync.prev），可一鍵取回。
// 4. Firebase 未設定、無法連線或未登入時，網站照常以本機模式運作。
(function(){
 const KEY=(window.WUWA_PROFILE&&window.WUWA_PROFILE.key)||'wuwa.v2',META='wuwa.gsync',PREV='wuwa.gsync.prev',LIMIT=1000000;
 const $$=id=>document.getElementById(id);
 const ls={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>localStorage.setItem(k,v),del:k=>{try{localStorage.removeItem(k)}catch{}}};
 const raw=()=>ls.get(KEY);
 const hash=s=>{s=s||'';let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)+':'+s.length};
 const meta=()=>{try{return JSON.parse(ls.get(META)||'null')||{}}catch{return {}}};
 const setMeta=m=>{try{m?ls.set(META,JSON.stringify(m)):ls.del(META)}catch{}};
 const blank=s=>window.WUWA_ACCT&&typeof WUWA_ACCT.isBlank==='function'?WUWA_ACCT.isBlank(s):!s;
 const okData=s=>{try{const d=JSON.parse(s);return !!d&&typeof d==='object'&&!Array.isArray(d)}catch{return false}};
 const when=t=>t?new Date(t).toLocaleString('zh-TW',{hour12:false,month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'—';
 const askNext=async m=>{await new Promise(r=>setTimeout(r,30));return ask(m)};
 const S={ad:null,user:null,status:'init',busy:false,lock:false,err:'',watching:false};

 // ---- Firebase（官方 CDN，模組版） ----
 const cfgOk=c=>!!(c&&c.apiKey&&c.authDomain&&c.projectId&&c.appId);
 async function firebaseAdapter(c){
  const B='https://www.gstatic.com/firebasejs/10.14.1/';
  const [app,auth,fs]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);
  const a=app.initializeApp(c),au=auth.getAuth(a),db=fs.getFirestore(a);
  try{au.languageCode='zh-TW'}catch{}
  const prov=new auth.GoogleAuthProvider();prov.setCustomParameters({prompt:'select_account'});
  const ref=uid=>fs.doc(db,'saves',uid);
  try{await auth.getRedirectResult(au)}catch{}
  return{
   onUser:cb=>auth.onAuthStateChanged(au,u=>cb(u?{uid:u.uid,name:u.displayName||'',email:u.email||''}:null)),
   async signIn(){
    try{await auth.signInWithPopup(au,prov)}
    catch(e){if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'))return auth.signInWithRedirect(au,prov);throw e}
   },
   signOut:()=>auth.signOut(au),
   async load(uid){const s=await fs.getDoc(ref(uid));return s.exists()?s.data():null},
   save:(uid,d)=>fs.setDoc(ref(uid),d),
   remove:uid=>fs.deleteDoc(ref(uid))
  };
 }

 // ---- 壓縮（gzip＋base64；瀏覽器不支援時存原文） ----
 async function pack(s){
  if(typeof CompressionStream!=='function')return{z:'',data:s};
  const u=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  let b='';for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));
  return{z:'gzip',data:btoa(b)};
 }
 async function unpack(d){
  if(!d||typeof d.data!=='string')throw Error('fmt');
  if(!d.z)return d.data;
  if(d.z!=='gzip'||typeof DecompressionStream!=='function')throw Error('fmt');
  const bin=atob(d.data),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 }

 // ---- 同步 ----
 async function push(force){
  const u=S.user;if(!u||S.busy||(!force&&S.lock))return;
  const s=raw();if(s==null)return;
  const m=meta(),h=hash(s);
  if(!force&&m.uid===u.uid&&m.base===h)return;
  S.busy=true;render();
  try{
   if(!force){const d=await S.ad.load(u.uid);if(d&&(d.updatedAt||0)>(m.at||0)){S.busy=false;return reconcile(d)}}
   const p=await pack(s);if(p.data.length>LIMIT)throw Error('big');
   const at=Date.now();
   await S.ad.save(u.uid,{z:p.z,data:p.data,updatedAt:at,size:s.length});
   if(S.user&&S.user.uid===u.uid){setMeta({uid:u.uid,base:h,at});S.err=''}
  }catch(e){S.err=e&&e.message==='big'?'資料超過雲端單筆上限（約 1 MB），這次沒有上傳，請改用「下載完整備份」。':'同步失敗，稍後會自動再試；資料仍完整保存在這個瀏覽器。'}
  finally{S.busy=false;render()}
 }
 function pull(cloud,doc,msg){
  const cur=raw();
  if(cur!=null&&!blank(cur)&&cur!==cloud){
   try{ls.set(PREV,JSON.stringify({at:Date.now(),data:cur}))}
   catch{notify('瀏覽器空間不足，無法先另存本機資料，因此沒有載入雲端資料。請先下載完整備份。');return}
  }
  try{ls.set(KEY,cloud);setMeta({uid:S.user.uid,base:hash(cloud),at:doc.updatedAt||0})}
  catch{notify('瀏覽器空間不足，無法載入雲端資料。');return}
  try{sessionStorage.setItem('wuwa.flash',msg)}catch{}
  location.reload();
 }
 // 同一時間只處理一次比對，避免詢問視窗開著時自動同步又觸發第二次。
 async function reconcile(doc){if(S.lock)return;S.lock=true;try{return await reconcileNow(doc)}finally{S.lock=false;render()}}
 async function reconcileNow(doc){
  const u=S.user;if(!u)return;
  const m=meta(),local=raw(),h=hash(local||''),same=m.uid===u.uid;
  if(!doc){
   if(blank(local)||same)return same?push(true):(setMeta({uid:u.uid,base:h,at:0}),render());
   if(await askNext('第一次在這個瀏覽器使用這個 Google 帳號，雲端還沒有資料。要把這個瀏覽器目前的資料上傳到你的雲端空間，之後自動同步嗎？按「取消」則登出，不做任何變更。'))return push(true);
   return out(true);
  }
  let cloud;
  try{cloud=await unpack(doc);if(!okData(cloud))throw Error('fmt')}
  catch{S.err='雲端資料無法讀取（可能來自較新的版本），沒有做任何變更。';render();return}
  if(cloud===local){setMeta({uid:u.uid,base:h,at:doc.updatedAt||0});render();return}
  const localChanged=!same||m.base!==h,cloudChanged=!same||(doc.updatedAt||0)>(m.at||0);
  if(blank(local))return pull(cloud,doc,'已從雲端取回你的資料（最後更新 '+when(doc.updatedAt)+'）。');
  if(!localChanged&&cloudChanged)return pull(cloud,doc,'已載入你在其他裝置更新的資料（'+when(doc.updatedAt)+'）。');
  if(localChanged&&!cloudChanged)return push(true);
  if(!localChanged&&!cloudChanged){render();return}
  if(await askNext('雲端和這個瀏覽器的資料不同（雲端最後更新 '+when(doc.updatedAt)+'）。要改用「雲端」的資料嗎？這個瀏覽器目前的資料會先另存一份，之後可在資料管理取回。按「取消」再選其他做法。'))
   return pull(cloud,doc,'已改用雲端資料；原本這個瀏覽器的資料已另存，可在資料管理取回。');
  if(await askNext('要改用「這個瀏覽器」的資料覆蓋雲端嗎？按「取消」則登出 Google，兩邊都不變更。'))return push(true);
  return out(true);
 }
 async function check(){
  if(!S.user)return;
  if(S.busy||S.lock){clearTimeout(S.retry);S.retry=setTimeout(check,2000);return}
  try{const d=await S.ad.load(S.user.uid),m=meta();if(d&&(d.updatedAt||0)>(m.at||0))return reconcile(d)}catch{}
  push(false);
 }

 // ---- 動作 ----
 async function signIn(){
  try{await S.ad.signIn()}
  catch(e){
   const c=(e&&e.code)||'';
   if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return;
   notify(c==='auth/unauthorized-domain'?'這個網址尚未加入 Firebase 的授權網域，請在 Firebase 主控台 Authentication →「設定」→「已授權網域」加入本站網址。':'Google 登入沒有完成'+(c?'（'+c+'）':'')+'，請稍後再試。');
  }
 }
 async function out(silent){
  try{await S.ad.signOut()}catch{}
  if(!silent)notify('已登出 Google。這個瀏覽器的資料保留不變，之後不再同步。');
 }
 async function logout(){
  if(S.busy)return;
  await push(false);
  if(!await askNext('要登出 Google 嗎？這個瀏覽器的資料會保留，但之後不再同步到雲端。'))return;
  out(false);
 }
 async function del(){
  if(!S.user)return;
  if(!await askNext('確定刪除你在雲端的資料並登出嗎？這個瀏覽器的資料保留不變。此動作無法復原；其他仍登入的裝置下次同步時，會重新上傳它們自己的資料。'))return;
  try{await S.ad.remove(S.user.uid);setMeta(null);await S.ad.signOut();notify('已刪除雲端資料並登出。')}
  catch{notify('刪除失敗，請稍後再試。')}
 }
 async function restorePrev(){
  let p=null;try{p=JSON.parse(ls.get(PREV)||'null')}catch{}
  if(!p||typeof p.data!=='string'||!okData(p.data)){ls.del(PREV);render();return}
  if(!await askNext('要取回 '+when(p.at)+' 改用雲端資料之前、這個瀏覽器原本的資料嗎？目前的資料會被取代'+(S.user?'，並在稍後同步到雲端':'')+'。'))return;
  try{ls.set(KEY,p.data);ls.del(PREV)}catch{notify('瀏覽器空間不足，無法取回。');return}
  try{sessionStorage.setItem('wuwa.flash','已取回原本的本機資料。')}catch{}
  location.reload();
 }

 // ---- 介面 ----
 function btn(id,label,cls,fn){const b=document.createElement('button');b.type='button';b.id=id;b.className='btn'+(cls?' '+cls:'');b.textContent=label;b.onclick=fn;return b}
 function render(){
  const bd=$$('gBadge');
  if(bd){bd.textContent=S.user?'雲端':'本機';bd.title=S.user?'已用 Google 登入，資料會自動同步到你的雲端空間':'資料只存在這個瀏覽器'}
  const st=$$('gStatus'),box=$$('gBtns');if(!st||!box)return;
  box.replaceChildren();
  if(S.status==='nocfg')st.textContent='Google 登入尚未設定（需要在 firebase-config.js 填入 Firebase 設定）。目前資料只存在這個瀏覽器，所有工具照常可用。';
  else if(S.status==='init'||S.status==='loading')st.textContent='正在載入 Google 登入…資料仍照常存在這個瀏覽器。';
  else if(S.status==='fail'){st.textContent='無法載入 Google 登入（可能是網路或瀏覽器的追蹤保護阻擋）。資料仍存在這個瀏覽器，所有工具照常可用。';box.append(btn('gRetry','重試','',()=>init()))}
  else if(!S.user){st.textContent='目前沒有登入，資料只存在這個瀏覽器。用 Google 帳號登入後，資料會自動備份到只有你本人能讀取的雲端空間，在其他裝置登入同一個帳號就能取回。';box.append(btn('gIn','以 Google 帳號登入','primary',signIn))}
  else{
   const u=S.user,m=meta();
   st.textContent='已登入：'+(u.name||'Google 帳號')+(u.email?'（'+u.email+'）':'')+'。'+(S.err||(S.busy?'同步中…':m.uid===u.uid&&m.at?'已同步，最後上傳 '+when(m.at)+'。':'已連結。'));
   box.append(btn('gSync','立即同步','',()=>check()),btn('gOut','登出 Google','',logout),btn('gDel','刪除我的雲端資料','danger',del));
  }
  if(ls.get(PREV))box.append(btn('gPrev','取回改用雲端前的本機資料','',restorePrev));
 }
 async function init(){
  if(window.WUWA_GSYNC_ADAPTER)S.ad=window.WUWA_GSYNC_ADAPTER;
  else{
   const c=window.WUWA_FIREBASE_CONFIG;
   if(!cfgOk(c)){S.status='nocfg';render();return}
   S.status='loading';render();
   try{S.ad=await firebaseAdapter(c)}catch{S.status='fail';render();return}
  }
  S.status='ready';render();
  if(S.watching)return;S.watching=true;
  S.ad.onUser(async u=>{
   const prev=S.user;S.user=u;S.err='';render();
   if(!u||(prev&&prev.uid===u.uid))return;
   let d;S.busy=true;render();
   try{d=await S.ad.load(u.uid)}catch{S.busy=false;S.err='暫時無法連線到雲端，資料先保存在這個瀏覽器，連線後會自動同步。';render();return}
   S.busy=false;reconcile(d);
  });
 }
 // 每 4 秒檢查本機是否有變更（只在有變更時才連線）；每 60 秒看一次雲端是否有其他裝置的更新。
 setInterval(()=>{if(S.user&&!document.hidden)push(false)},4000);
 setInterval(()=>{if(S.user&&!document.hidden)check()},60000);
 document.addEventListener('visibilitychange',()=>{if(!S.user)return;document.hidden?push(false):check()});
 addEventListener('online',()=>{if(S.user)check()});
 const open=$$('backup');if(open)open.addEventListener('click',()=>setTimeout(render,0));
 window.WUWA_GSYNC={state:S,render,check};
 init();
})();
