// 帳號記憶介面與選用的私人雲端同步（在 app.js 之後載入，沿用 store、ask、notify、validate、backupObject）。
(function(){
 const A=window.WUWA_ACCT,P=window.WUWA_PROFILE;
 if(!A||!P)return;
 const $$=id=>document.getElementById(id);
 // 連續兩次 ask() 時，前一次的 close 事件會晚到；先讓它跑完再開下一個。
 const askNext=async m=>{await new Promise(r=>setTimeout(r,30));return ask(m)};
 const raw=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const hash=s=>{let h=5381;for(let i=0;i<(s||'').length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)+':'+(s||'').length};
 const say=t=>{$$('acctStatus').textContent=t};
 const cloudSay=t=>{$$('cloudSt').textContent=t};
 try{const f=sessionStorage.getItem('wuwa.flash');if(f){sessionStorage.removeItem('wuwa.flash');setTimeout(()=>notify(f),300)}}catch{}

 function badge(){
  const b=$$('acctBadge');if(!b)return;
  b.textContent=P.kind==='account'?'帳號':'訪客';
  b.title=P.kind==='account'?'目前使用你的 Claude 帳號資料（存在這個瀏覽器）':'目前使用訪客資料（存在這個瀏覽器）';
 }
 function button(id,label,cls,fn){const b=document.createElement('button');b.type='button';b.id=id;b.className='btn'+(cls?' '+cls:'');b.textContent=label;b.onclick=fn;return b}
 function render(){
  badge();
  const box=$$('acctBtns');if(!box)return;box.replaceChildren();
  const ix=A.index().ids,me=A.meId;
  if(P.kind==='account'){
   say('目前使用你的 Claude 帳號資料，存在這個瀏覽器，和訪客資料分開。換成其他 Claude 身分時不會顯示這份資料。');
   box.append(button('acctOut','登出此分頁（改用訪客）','',logout));
   if(A.isBlank(raw(P.key))&&!A.isBlank(raw(A.GUEST)))box.append(button('acctCopy','複製訪客進度到我的帳號','',copyGuest));
   const auto=!!(ix[P.id]&&ix[P.id].auto);
   box.append(button('acctAuto',auto?'這個瀏覽器不要自動使用我的帳號':'這個瀏覽器自動使用我的帳號','',()=>setAuto(!auto)));
   box.append(button('acctForget','從這個瀏覽器移除我的帳號資料','danger',forget));
   return;
  }
  if(A.state==='loading'){say('正在確認 Claude 身分；未確認前照常以訪客模式使用。');return}
  if(!me){say('目前是訪客模式，資料只存在這個瀏覽器。登入 Claude 且平台提供身分時，可以另外建立自己的帳號記憶；所有工具不需登入也能使用。');return}
  if(ix[me]){say('這個分頁目前使用訪客資料。你的帳號資料仍保留在這個瀏覽器。');box.append(button('acctUse','切換到我的帳號','primary',useMine));return}
  say('目前是訪客模式。可以用你的 Claude 身分另建一份帳號記憶，和訪客資料分開，不需要密碼。');
  box.append(button('acctNew','以我的 Claude 帳號記住資料','primary',createMine));
 }
 async function createMine(){
  const me=A.meId;if(!me)return;
  if(!await askNext('要在這個瀏覽器以你的 Claude 身分另建一份帳號資料嗎？會和訪客資料分開保存，不收集密碼，也不會上傳。'))return;
  const ix=A.index(),key=A.keyOf(me);
  let copy=false;
  if(A.isBlank(raw(key))&&!A.isBlank(raw(A.GUEST)))copy=await askNext('要把目前訪客的進度「複製」到你的新帳號嗎？訪客資料仍會保留。按「取消」則從空白帳號開始。');
  try{
   if(copy&&A.isBlank(raw(key)))localStorage.setItem(key,raw(A.GUEST));
   ix.ids[me]={auto:true,at:Date.now(),cloud:false};
   if(!A.saveIndex(ix))throw Error();
  }catch{notify('瀏覽器空間不足，無法建立帳號記憶。');return}
  A.setTab({k:'u',id:me});location.reload();
 }
 function useMine(){const me=A.meId;if(!me||!A.index().ids[me])return;A.setTab({k:'u',id:me});location.reload()}
 async function logout(){
  if(!await askNext('這個分頁改用訪客資料？你的帳號資料會保留在這個瀏覽器，下次可再切換回來。'))return;
  A.setTab({k:'g',why:'logout'});location.reload();
 }
 async function copyGuest(){
  if(!A.isBlank(raw(P.key))){notify('你的帳號已有進度，不能覆蓋。');render();return}
  const g=raw(A.GUEST);if(A.isBlank(g)){notify('訪客沒有可複製的進度。');render();return}
  if(!await askNext('確定把訪客的進度複製到你的帳號嗎？訪客資料仍會保留。'))return;
  if(!A.isBlank(raw(P.key))){notify('你的帳號已有進度，不能覆蓋。');return}
  try{localStorage.setItem(P.key,g);location.reload()}catch{notify('瀏覽器空間不足，無法複製。')}
 }
 function setAuto(on){const ix=A.index();if(!ix.ids[P.id])return;ix.ids[P.id].auto=on;A.saveIndex(ix);notify(on?'之後在這個瀏覽器確認身分後會自動使用你的帳號。':'之後新開的分頁會先用訪客模式，可在資料管理切換。');render()}
 async function forget(){
  if(!await askNext('確定從這個瀏覽器移除你的帳號資料嗎？此動作無法復原，建議先下載備份。訪客資料與私人雲端的副本不受影響。'))return;
  try{localStorage.removeItem(P.key);const ix=A.index();delete ix.ids[P.id];A.saveIndex(ix)}catch{}
  A.setTab({k:'g',why:'forget'});A.flash('已從這個瀏覽器移除你的帳號資料。');location.reload();
 }
 // 其他分頁移除了這個帳號時，此分頁不再寫入並改回訪客。
 addEventListener('storage',e=>{
  if(e.key===A.INDEX&&P.kind==='account'&&!A.index().ids[P.id]){A.setTab({k:'g',why:'removed'});A.flash('你的帳號資料已在其他分頁移除，此分頁改用訪客模式。');location.reload()}
 });

 // ---------------- 私人雲端（選用） ----------------
 const C={col:null,timer:null,busy:false};
 const META='v3meta',PART='v3part_',SIZE=180000;
 const ixMe=()=>A.index().ids[P.id]||{};
 const patchIx=o=>{const ix=A.index();if(!ix.ids[P.id])return;Object.assign(ix.ids[P.id],o);A.saveIndex(ix)};
 const denied=e=>e&&(e.code==='invalid_argument'||e.code==='permission_denied');
 async function upload(){
  if(!C.col||!ixMe().cloud||P.pending)return;
  if(C.busy){C.again=true;return}
  const s=raw(P.key);if(s==null)return;
  if(hash(s)===ixMe().hash){cloudSay('已同步。');return}
  C.busy=true;cloudSay('同步中…');
  try{
   if(!validate(JSON.parse(s)))throw Error('invalid');const parts=[];for(let i=0;i<s.length;i+=SIZE)parts.push(s.slice(i,i+SIZE));
   const old=await C.col.doc(META).get(),before=old.exists?(old.data().n||0):0;
   if(old.exists&&old.data().at!==(ixMe().syncedAt||0)){patchIx({cloud:false});$$('cloudOn').checked=false;cloudSay('另一台裝置已更新。重新開啟同步以比對兩份進度。');return}
   const prefix=PART+Date.now()+'_'+Math.random().toString(36).slice(2)+'_';
   for(let i=0;i<parts.length;i++)await C.col.doc(prefix+i).set({s:parts[i]});
   const at=Date.now();
   if(!ixMe().cloud||P.pending)return;await C.col.doc(META).set({at,prefix,n:parts.length,h:hash(s)});
   for(let i=0;i<before;i++){try{await C.col.doc((old.data().prefix||PART)+i).delete()}catch{}}
   patchIx({syncedAt:at,hash:hash(s)});cloudSay('已同步到你的私人雲端。');
  }catch(e){
   if(denied(e)){patchIx({cloud:false});$$('cloudOn').checked=false;cloudSay('你的權限不能寫入私人雲端，資料只存在這個瀏覽器。')}
   else cloudSay('同步失敗，資料仍保存在這個瀏覽器，稍後會再試。');
  }finally{C.busy=false;if(C.again){C.again=false;clearTimeout(C.timer);C.timer=setTimeout(upload,1500)}}
 }
 async function remote(){
  const m=await C.col.doc(META).get();if(!m.exists)return null;
  const {at,n,prefix,h}=m.data();if(!Number.isInteger(n)||n<1||n>64)throw Error('invalid');let s='';
  for(let i=0;i<n;i++){const d=await C.col.doc((prefix||PART)+i).get();if(!d.exists)throw Error('partial');s+=d.data().s}
  if(hash(s)!==h)throw Error('partial');return {at,s};
 }
 function apply(r,expected){if(raw(P.key)!==expected||P.pending||!ixMe().cloud)throw Error('changed');
  const d=JSON.parse(r.s);
  if(!d||typeof d!=='object'||Array.isArray(d)||!validate(d))throw Error('invalid');
  localStorage.setItem(P.key,r.s);patchIx({syncedAt:r.at,hash:hash(r.s)});
  A.flash('已從你的私人雲端載入資料。');location.reload();
 }
 async function pull(first){
  const expected=raw(P.key),r=await remote();if(raw(P.key)!==expected||!ixMe().cloud)throw Error('changed');
  if(!r){await upload();return}
  const local=raw(P.key),changed=hash(local)!==ixMe().hash;
  if(first||(r.at>(ixMe().syncedAt||0))){
   if(hash(r.s)===hash(local)){patchIx({syncedAt:r.at,hash:hash(local)});cloudSay('已同步。');return}
   if(A.isBlank(local)||(!first&&!changed)){apply(r,expected);return}
   const when=new Date(r.at).toLocaleString('zh-TW');
   if(await askNext('私人雲端有一份 '+when+' 的資料，與這個瀏覽器不同。要用雲端資料取代這個瀏覽器的帳號資料嗎？'))apply(r,expected);
   else if(await askNext('改用這個瀏覽器的帳號資料覆蓋私人雲端？')){patchIx({syncedAt:r.at});await upload()}
   else{patchIx({cloud:false});$$('cloudOn').checked=false;cloudSay('已取消同步，兩邊資料都沒有變動。')}
   return;
  }
  if(changed)await upload();else cloudSay('已同步。');
 }
 async function cloudSetup(){
  if(P.kind!=='account'||!window.claude?.use)return;
  let db=null;try{db=await window.claude.use('db')}catch{}
  const box=$$('cloudBox');box.hidden=false;
  if(!db){$$('cloudOn').disabled=true;cloudSay('這個開啟方式沒有可用的私人雲端，資料只存在這個瀏覽器。');return}
  C.col=db.collection('data/users/'+P.id);
  $$('cloudOn').checked=!!ixMe().cloud;
  cloudSay(ixMe().cloud?'私人雲端同步已開啟。':'未開啟：資料只存在這個瀏覽器。');
  if(ixMe().cloud){try{await pull(false)}catch(e){cloudSay(denied(e)?'你的權限不能讀寫私人雲端，資料只存在這個瀏覽器。':'暫時讀不到私人雲端，資料仍保存在這個瀏覽器。')}}
 }
 $$('cloudOn').onchange=async e=>{
  if(!C.col){e.target.checked=false;return}
  if(e.target.checked){
   if(!await askNext('開啟後，你的帳號資料（含遊戲帳號名稱、UID 與抽卡紀錄）會複製到只有你本人能讀取的 Claude 私人空間，不會放到公開區域。要開啟嗎？')){e.target.checked=false;return}
   patchIx({cloud:true});
   try{await pull(true)}catch(err){cloudSay(denied(err)?'你的權限不能讀寫私人雲端，資料只存在這個瀏覽器。':'暫時讀不到私人雲端，資料仍保存在這個瀏覽器。');if(denied(err)){patchIx({cloud:false});e.target.checked=false}}
  }else{patchIx({cloud:false});cloudSay('已關閉同步。私人雲端上已有的副本會保留，不再更新。')}
 };
 // 存檔成功後延遲上傳；不改變 store.set 的回傳值與行為。
 const baseSet=store.set;
 store.set=function(k,v){const ok=baseSet.call(store,k,v);if(ok&&C.col&&ixMe().cloud){clearTimeout(C.timer);C.timer=setTimeout(upload,2000)}return ok};

 A.after=()=>{render();cloudSetup()};
 badge();render();
 if(A.state!=='loading')A.after();
})();
