// 深塔規劃、練習紀錄與首頁（v5.0）
// 排表與練習紀錄都存在 wuwa.v2 的 workshop 欄位（依遊戲帳號分開），不新增儲存鍵，備份會一起帶走。
(()=>{
'use strict'
const L=window.WuLab,box=$('towerBox'),obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},base=L.baseName,TIRE=10
// 深境區每層疲勞：左右塔 1～4 層為 1／2／3／4，中塔每層 5；每位角色 10 點。
const MODES={
 tower:{name:'逆境深塔',tag:'深境區',cols:[
  {name:'殘響之塔',pos:'左塔',env:'L',slots:[{id:'L4',t:'第 4 層',cost:4,w:1},{id:'L3',t:'第 1～3 層',cost:6,w:.35,low:1}]},
  {name:'深境之塔',pos:'中塔',env:'M12',slots:[{id:'M1',t:'第 1 層',cost:5,w:1.1},{id:'M2',t:'第 2 層',cost:5,w:1.1}],more:{env:'M34',slots:[{id:'M3',t:'第 3 層',cost:5,w:1.2},{id:'M4',t:'第 4 層',cost:5,w:1.25}]}},
  {name:'回音之塔',pos:'右塔',env:'R',slots:[{id:'R4',t:'第 4 層',cost:4,w:1},{id:'R3',t:'第 1～3 層',cost:6,w:.35,low:1}]}]},
 waste:{name:'冥歌海墟',tag:'兩隊',cols:[{name:'第一隊',pos:'',slots:[{id:'W1',t:'第一隊',cost:10,w:1.1}]},{name:'第二隊',pos:'',slots:[{id:'W2',t:'第二隊',cost:10,w:1}]}]}
}
// 本期環境：每 28 天換一次。過期後畫面自動收起，自動排隊也不再參考。換期時改這一段即可。
const ENV={from:'2026-12-07T04:00:00+08:00',to:'2027-01-04T04:00:00+08:00',
 L:{up:['氣動'],down:[],pick:['卡提希婭','夏空','西格莉卡'],note:'傷害無視敵人 25% 防禦；敵人帶異常效應時，受到的傷害再 +20%。'},
 R:{up:['冷凝'],down:[],pick:['珂萊塔','緋雪'],note:'變奏入場後攻擊 +20%（15 秒）；用共鳴技能後，共鳴解放傷害 +30%（5 秒）。'},
 M12:{up:['導電','湮滅'],down:['冷凝','氣動'],pick:['心','鎖暝','莉莉'],note:'暴擊傷害 +25%；角色回應同奏後，自己的導電傷害 +30%（20 秒）。'},
 M34:{up:[],down:[],pick:['愛彌斯','琳奈','秧秧·玄翎'],note:'敵人全屬性抗性 +15%，帶上異常效應就會解除；變奏入場後普攻最終傷害 +50%（20 秒）。'},
 src:[['GameWith','https://gamewith.jp/wutheringwaves/456389'],['アラおじ','https://www.araoji-game.com/entry/wuthering-waves196']]}
const envLive=()=>{const t=Date.now();return t>=Date.parse(ENV.from)&&t<Date.parse(ENV.to)}
const groups=c=>[{env:c.env,slots:c.slots}].concat(c.more?[c.more]:[])
const slotsOf=m=>MODES[m].cols.flatMap(c=>groups(c).flatMap(g=>g.slots.map(s=>({...s,env:g.env,where:c.pos?c.pos+' '+s.t:s.t}))))
const ALL=Object.keys(MODES).flatMap(m=>slotsOf(m).map(s=>s.id))
const rank={T0:0,'T0.5':.5,T1:1,'T1.5':1.5,T2:2,T3:3,T4:4}
const tier=(x,role)=>{const t=(L.D.tier[x]||[]).filter(r=>!role||r[0]===role).map(r=>rank[r[1]]??3);return t.length?Math.min(...t):3}
const lead=m=>{const c=m.filter(x=>(L.D.tier[x]||[]).some(r=>r[0]==='輸出'));return c.length?c.sort((a,b)=>tier(a,'輸出')-tier(b,'輸出'))[0]:m[0]}

// ---- 存檔 ----
function plan(){
 const raw=obj(L.p.tower),s={},d={}
 for(const id of ALL){const m=obj(raw.slots)[id];if(Array.isArray(m)&&m.length&&m.length<4&&m.every(x=>Object.hasOwn(CH,x))&&new Set(m.map(base)).size===m.length)s[id]=m.slice()}
 if(raw.period===ENV.from)for(const id of ALL)if(obj(raw.done)[id]&&s[id])d[id]=1
 return {mode:Object.hasOwn(MODES,raw.mode||'')?raw.mode:'tower',slots:s,done:d,skip:!!raw.skip,all:!!raw.all}
}
function put(t){L.p.tower={...t,period:ENV.from};const ok=L.save();draw();return ok}
const shown=t=>slotsOf(t.mode).filter(s=>!(t.skip&&s.low))
function used(t,except=''){const u={};for(const s of shown(t))if(s.id!==except)for(const x of t.slots[s.id]||[])u[base(x)]=(u[base(x)]||0)+s.cost;return u}

// ---- 練習紀錄 ----
const logs=()=>obj(L.p.log)
const recOf=m=>{const r=logs()[guideKey(m)];return r&&Number.isFinite(r.n)&&r.n>0?r:null}
const sec=ms=>(ms/1000).toFixed(1)+' 秒'
const recText=r=>'練過 '+r.n+' 圈 · 全對 '+(r.clean||0)+' 圈'+(r.best?' · 最快 '+sec(r.best):'')
window.wuDrillLog=(members,ms,errs)=>{
 const all={...logs()},k=guideKey(members),r=obj(all[k])
 all[k]={n:Math.min(99999,(+r.n||0)+1),clean:Math.min(99999,(+r.clean||0)+(errs?0:1)),best:errs?(+r.best||0):Math.round(r.best?Math.min(r.best,ms):ms),last:Date.now(),m:members.slice()}
 const keys=Object.keys(all);if(keys.length>200)keys.sort((a,b)=>(all[a].last||0)-(all[b].last||0)).slice(0,keys.length-200).forEach(x=>delete all[x])
 L.p.log=all;L.save();const el=$('recLine');if(el)el.outerHTML=recLine(members)
}
const recLine=m=>{const r=recOf(m);return '<p class="recLine" id="recLine">'+(r?'📒 '+recText(r)+(r.clean>=3?'　<b>熟練</b>':''):'📒 還沒有練習紀錄。用「按鍵跟打」完整打完一圈循環就會記下來。')+'</p>'}
window.wuRecLine=recLine
window.wuRecTag=m=>{const r=recOf(m);return r?'<em class="tmRec'+(r.clean>=3?' ok':'')+'">'+(r.clean>=3?'熟練':'練過 '+r.n+' 圈')+'</em>':''}
window.wuTeamHas=m=>m.every(L.has)
window.wuTeamNew=m=>!recOf(m)

// ---- 自動排隊：先填滿、再看屬性與社群評級，每位角色不超過 10 點疲勞 ----
function fit(m,s,live){
 const c=lead(m),e=live&&s.env?ENV[s.env]:null;let v=10-tier(c,'輸出')*1.6
 for(const x of m)if(x!==c)v-=tier(x)*.5
 if(e){if(e.up.includes(CH[c][2]))v+=3;if(e.down.includes(CH[c][2]))v-=4;v+=m.filter(x=>e.pick.includes(x)).length*1.5}
 if(L.hasVideo(m))v+=.4;if(recOf(m))v+=.4
 return v
}
function rows(own){return L.teamRows.filter(r=>!own||r.m.every(L.has)).map(r=>r.m)}
function autoFill(t){
 const own=!t.all,live=envLive(),list=rows(own),todo=shown(t).filter(s=>!t.slots[s.id]).sort((a,b)=>b.w-a.w)
 let beam=[{u:used(t),v:0,pick:{}}]
 for(const s of todo){
  const cand=list.map(m=>({m,b:m.map(base),v:(20+fit(m,s,live))*s.w})),next=[]
  for(const st of beam){next.push({st,c:null,v:st.v});for(const c of cand)if(c.b.every(x=>(st.u[x]||0)+s.cost<=TIRE))next.push({st,c,v:st.v+c.v})}
  next.sort((a,b)=>b.v-a.v)
  const seen=new Set();beam=[]
  for(const x of next){
   const u=x.c?{...x.st.u}:x.st.u;if(x.c)for(const y of x.c.b)u[y]=(u[y]||0)+s.cost
   const key=Object.keys(u).sort().map(k=>k+u[k]).join();if(seen.has(key))continue;seen.add(key)
   beam.push({u,v:x.v,pick:x.c?{...x.st.pick,[s.id]:x.c.m}:x.st.pick});if(beam.length>=240)break
  }
 }
 return {pick:beam[0].pick,todo}
}
// 還排不滿時：剩下的疲勞能用的隊伍裡，找缺最少角色的三隊
function helpers(t){
 const u=used(t),empty=shown(t).filter(s=>!t.slots[s.id]);if(!empty.length||t.all)return []
 const cost=Math.min(...empty.map(s=>s.cost)),by={}
 for(const r of L.teamRows){const miss=r.m.filter(x=>!L.has(x));if(!miss.length||miss.some(x=>x.startsWith('漂泊者'))||!r.m.every(x=>(u[base(x)]||0)+cost<=TIRE))continue
  const k=miss.slice().sort().join('|');if(!by[k]||fit(r.m,{},false)>fit(by[k].m,{},false))by[k]={m:r.m,miss}}
 return Object.values(by).sort((a,b)=>a.miss.length-b.miss.length||fit(b.m,{},false)-fit(a.m,{},false)).slice(0,3)
}

// ---- 畫面 ----
const left=ms=>timeLeft(ms),face=(x,sz=40)=>'<img src="'+iconOf(x)+'" width="'+sz+'" height="'+sz+'" alt="" loading="lazy">'
const el=(x,c)=>'<span class="twEl '+c+'" style="--el:'+elVar(x)+'">'+x+(c==='up'?' 抗性 −10%':' 抗性 +10%')+'</span>'
function envHtml(k){
 const e=ENV[k];if(!e||!envLive())return ''
 return '<div class="twEnv"><div>'+e.up.map(x=>el(x,'up')).join('')+e.down.map(x=>el(x,'down')).join('')+'</div><p>'+e.note+'</p><small>攻略站推薦：'+e.pick.map(esc).join('、')+'</small></div>'
}
function slotHtml(s,t,u){
 const m=t.slots[s.id],over=m?m.filter(x=>u[base(x)]>TIRE):[],g=m&&m.length===3?matching(m):null,done=t.done[s.id]
 return '<div class="twSlot'+(m?' on':'')+(over.length?' bad':'')+(done?' done':'')+'"><div class="twHead"><b>'+s.t+'</b><small>'+(t.mode==='tower'?'每人 '+s.cost+' 疲勞':'')+'</small>'+(m?'<label class="twDone"><input type="checkbox" data-twdone="'+s.id+'"'+(done?' checked':'')+'> 打完</label>':'')+'</div>'+
 (m?'<button type="button" class="twTeam" data-twpick="'+s.id+'" aria-label="'+esc(s.where)+'，換一隊">'+m.map(x=>'<span>'+face(x)+'<i>'+esc(x)+'</i></span>').join('')+'</button>'+
  (over.length?'<p class="twWarn">'+over.map(esc).join('、')+' 疲勞超過 10 點，這裡要換人</p>':'')+
  '<div class="twAct">'+(m.length===3?'<button type="button" class="btn'+(g?' primary':'')+'" data-twgo="'+s.id+'">'+(g?'練這隊':'看連招')+'</button>':'')+'<button type="button" class="plain" data-twpick="'+s.id+'">換一隊</button><button type="button" class="plain" data-twdel="'+s.id+'" aria-label="清掉 '+esc(s.where)+'">清掉</button>'+(m.length===3?window.wuRecTag(m):'')+'</div>'
 :'<button type="button" class="twAdd" data-twpick="'+s.id+'">＋ 選隊伍</button>')+'</div>'
}
function draw(){
 if($('v-tower').hidden){home();return}
 const t=plan(),M=MODES[t.mode],u=used(t),ss=shown(t),n=ss.filter(s=>t.slots[s.id]).length,d=ss.filter(s=>t.done[s.id]).length,live=envLive(),owned=L.roster.filter(L.has).length,help=n&&n<ss.length?helpers(t):[]
 const bars=Object.entries(u).sort((a,b)=>b[1]-a[1]).map(([x,v])=>{const f=Object.values(t.slots).flat().find(y=>base(y)===x)||x;return '<li class="'+(v>TIRE?'bad':v===TIRE?'full':'')+'">'+face(f,30)+'<span>'+esc(x)+'</span><b>'+(v>TIRE?'超過 '+(v-TIRE):'剩 '+(TIRE-v))+'</b></li>'}).join('')
 box.innerHTML='<div class="seg twMode" role="group" aria-label="挑戰種類">'+Object.entries(MODES).map(([k,x])=>'<button type="button" data-twmode="'+k+'" aria-pressed="'+(k===t.mode)+'">'+x.name+'<small>'+x.tag+'</small></button>').join('')+'</div>'+
 '<div class="twBar"><div><b>已排 '+n+' / '+ss.length+'</b><span>打完 '+d+'</span>'+(t.mode==='tower'?'<span>'+(live?'本期還剩 '+left(Date.parse(ENV.to)-Date.now()):'新一期環境資料整理中，請先看遊戲內說明')+'</span>':'')+'</div><div class="btns"><button type="button" class="btn primary" id="twAuto">'+(n===ss.length?'全部重排':n?'自動補滿':'自動排隊')+'</button><button type="button" class="btn" id="twCopy"'+(n?'':' disabled')+'>複製排表</button><button type="button" class="plain" id="twClear"'+(n?'':' disabled')+'>清空</button></div></div>'+
 '<div class="twOpt"><label class="check"><input type="checkbox" id="twAll"'+(t.all?' checked':'')+'> 用全部角色排（不看我的角色庫）</label>'+(t.mode==='tower'?'<label class="check"><input type="checkbox" id="twSkip"'+(t.skip?' checked':'')+'> 左右塔 1～3 層已自動通關，不用排</label>':'')+'<span>我的角色庫：'+owned+' 位　<button type="button" class="plain" data-lab="bag">'+(owned?'編輯':'去勾選')+' →</button></span></div>'+
 (help.length?'<div class="twHelp"><b>還缺隊伍，最接近能組成的：</b>'+help.map(({m,miss})=>'<span>'+m.map(x=>face(x,28)).join('')+m.map(esc).join('＋')+'<em>缺 '+miss.map(esc).join('、')+'</em></span>').join('')+'</div>':'')+
 '<div class="twCols m-'+t.mode+'">'+M.cols.map(c=>'<section class="twCol"><h2>'+(c.pos?'<small>'+c.pos+'</small>':'')+c.name+'</h2>'+groups(c).map(g=>envHtml(g.env)+g.slots.filter(s=>!(t.skip&&s.low)).map(s=>slotHtml(s,t,u)).join('')).join('')+'</section>').join('')+'</div>'+
 (bars?'<section class="panel twTire"><h2>'+(t.mode==='tower'?'疲勞剩多少':'已用到的角色')+'</h2>'+(t.mode==='tower'?'<p class="hint">每位角色 10 點，用完就不能再上場。漂泊者各屬性當成同一位計算。</p>':'')+'<ul>'+bars+'</ul></section>':'')+
 '<details class="note"><summary>怎麼排比較好？</summary><p>'+(t.mode==='tower'?'深境區共 12 層、36 枚印記。中塔 4 層每層 5 點疲勞，左右塔第 1～4 層是 1、2、3、4 點，全部滿編要 12 位角色、約 4 支隊伍。先把最強的隊伍留給中塔和左右塔第 4 層，1～3 層敵人等級較低，可以用剩下的角色。</p><p>上期拿到 30 枚以上印記，並滿印記打完左右塔 1～3 層，新一期會沿用同樣陣容自動通關。':'海墟兩隊同時使用，同一位角色不能放在兩隊。')+'</p><p>自動排隊依據：先盡量排滿，再看主力輸出的社群評級（Prydwen）和本期抗性加減。它不知道你的練度，也沒有計算血量，結果當作起點，再自己調整。</p>'+(t.mode==='tower'&&live?'<p>本期環境整理自 '+ENV.src.map(([a,b])=>guideLink(b,a)).join('、')+'（日文），譯名與完整效果以遊戲內為準。</p>':'')+'</details>'
}

// ---- 選隊伍視窗 ----
const dlg=document.createElement('dialog');dlg.id='twDlg';dlg.setAttribute('aria-label','選隊伍');document.body.appendChild(dlg)
let cur=null,tab='team',q='',own=true,solo=[]
function pickList(){
 const t=plan(),u=used(t,cur.id),live=envLive(),w=guideNormalize(q)
 if(tab==='solo'){
  const list=L.roster.filter(x=>(!own||L.has(x)||solo.includes(x))&&(!w||guideNormalize(CH[x].join(' ')+' '+aliasAxis(x)).includes(w)))
  return '<p class="hint">選 1～3 位。打低樓層時不用排滿三位。</p><div class="roster">'+list.map(x=>{const r=TIRE-(u[base(x)]||0),on=solo.includes(x),no=!on&&(r<cur.cost||solo.some(y=>base(y)===base(x)));return '<button type="button" data-twsolo="'+esc(x)+'" aria-pressed="'+on+'"'+(no?' disabled':'')+'><img loading="lazy" src="'+iconOf(x)+'" alt="">'+esc(x)+(r<cur.cost?'（沒疲勞）':'')+'</button>'}).join('')+'</div>'+(list.length?'':'<p class="empty">沒有符合的角色。</p>')
 }
 const list=L.teamRows.map(r=>r.m).filter(m=>(!own||m.every(L.has))&&(!w||q.trim().split(/\s+/).every(z=>{const k=guideNormalize(z);return m.some(x=>guideNormalize(CH[x].join(' ')+' '+aliasAxis(x)).includes(k))}))).map(m=>({m,ok:m.every(x=>(u[base(x)]||0)+cur.cost<=TIRE),v:fit(m,cur,live)})).sort((a,b)=>b.ok-a.ok||b.v-a.v).slice(0,60)
 return list.map(({m,ok})=>{const c=lead(m),e=live&&cur.env?ENV[cur.env]:null,x=CH[c][2];return '<button type="button" class="tmCard" data-twset="'+m.map(esc).join('|')+'"'+(ok?'':' disabled')+'><span class="tmFaces">'+m.map(y=>face(y)).join('')+'</span><b>'+m.map(esc).join(' / ')+'</b><small>'+(ok?'':'有人疲勞不夠　')+(e&&e.up.includes(x)?'✦ '+x+'有利　':e&&e.down.includes(x)?'▽ '+x+'不利　':'')+(matching(m)?(L.hasVideo(m)?'有打法和影片':'有打法'):'只有基礎連招')+(L.has(m[0])&&m.every(L.has)?'':'　缺 '+m.filter(y=>!L.has(y)).map(esc).join('、'))+'</small>'+window.wuRecTag(m)+'</button>'}).join('')||'<p class="empty">'+(own&&!L.roster.some(L.has)?'你還沒勾選擁有的角色。可以先取消「只看我有的」。':'沒有符合的隊伍。')+'</p>'
}
function drawDlg(){
 dlg.innerHTML='<div class="flex"><h2>'+esc(cur.where)+'</h2><button type="button" class="btn" id="twX" aria-label="關閉">×</button></div><div class="seg"><button type="button" data-twtab="team" aria-pressed="'+(tab==='team')+'">現成隊伍</button><button type="button" data-twtab="solo" aria-pressed="'+(tab==='solo')+'">自己挑角色</button></div><div class="twFind"><input type="search" id="twQ" value="'+esc(q)+'" placeholder="搜尋角色，例如：心、愛彌斯" aria-label="搜尋角色"><label class="check"><input type="checkbox" id="twOwn"'+(own?' checked':'')+'> 只看我有的</label></div><div id="twList">'+pickList()+'</div>'+(tab==='solo'?'<div class="twFoot"><button type="button" class="btn primary" id="twSolo"'+(solo.length?'':' disabled')+'>放入'+(solo.length?' '+solo.map(esc).join('、'):'')+'</button></div>':'')
}
function openPick(id){
 const t=plan();cur=slotsOf(t.mode).find(s=>s.id===id);if(!cur)return
 solo=(t.slots[id]||[]).slice();tab=solo.length&&solo.length<3?'solo':'team';q='';own=!t.all&&L.roster.some(L.has);drawDlg();dlg.showModal()
}
function setSlot(id,m){const t=plan();if(m)t.slots[id]=m;else delete t.slots[id];delete t.done[id];put(t)}
dlg.addEventListener('click',e=>{
 if(e.target===dlg){dlg.close();return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset
 if(b.id==='twX')dlg.close()
 else if(d.twtab){tab=d.twtab;drawDlg()}
 else if(d.twset){dlg.close();setSlot(cur.id,d.twset.split('|'))}
 else if(d.twsolo){const x=d.twsolo;if(solo.includes(x))solo=solo.filter(y=>y!==x);else if(solo.length<3)solo.push(x);else return notify('最多三位');const y=$('twList').scrollTop;drawDlg();$('twList').scrollTop=y;dlg.querySelector('[data-twsolo="'+CSS.escape(x)+'"]')?.focus({preventScroll:true})}
 else if(b.id==='twSolo'&&solo.length){dlg.close();setSlot(cur.id,solo.slice())}
})
dlg.addEventListener('input',e=>{if(e.target.id==='twQ'){q=e.target.value;$('twList').innerHTML=pickList()}else if(e.target.id==='twOwn'){own=e.target.checked;$('twList').innerHTML=pickList()}})

function goTeam(m){location.hash==='#teams'?pickTeam(m):(location.hash='teams',setTimeout(()=>pickTeam(m),60))}
function copyPlan(){
 const t=plan(),lines=['【'+MODES[t.mode].name+(t.mode==='tower'?'　深境區':'')+'】'].concat(shown(t).map(s=>s.where+'：'+(t.slots[s.id]?t.slots[s.id].join(' / ')+(t.done[s.id]?'（打完）':''):'未排'))),text=lines.join('\n')
 const show=()=>{const d=$('axCopyDlg');$('axClipboard').value=text;d.querySelector('p').textContent='請複製下面的排表。';d.showModal();$('axClipboard').select()}
 navigator.clipboard?navigator.clipboard.writeText(text).then(()=>notify('已複製排表'),show):show()
}
box.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset
 if(d.twmode){const t=plan();t.mode=d.twmode;put(t)}
 else if(d.twpick)openPick(d.twpick)
 else if(d.twdel)setSlot(d.twdel,null)
 else if(d.twgo)goTeam(plan().slots[d.twgo])
 else if(b.id==='twCopy')copyPlan()
 else if(b.id==='twClear'){if(!await ask('清空這份排表？'))return;const t=plan();for(const s of slotsOf(t.mode)){delete t.slots[s.id];delete t.done[s.id]}put(t)}
 else if(b.id==='twAuto'){
  const t=plan();if(!t.all&&!L.roster.some(L.has)){notify('先勾選你有的角色，或改用「用全部角色排」');return}
  if(shown(t).every(s=>t.slots[s.id])){if(!await ask('清掉目前的排表，全部重新排？'))return;for(const s of shown(t)){delete t.slots[s.id];delete t.done[s.id]}}
  const {pick,todo}=autoFill(t);Object.assign(t.slots,pick);put(t)
  const k=Object.keys(pick).length;notify(!k?'剩下的角色湊不出現成隊伍，可以按「＋ 選隊伍」自己挑':k<todo.length?'排了 '+k+' 格，還有 '+(todo.length-k)+' 格湊不出來':'排好了，可以再逐格調整')
 }
})
box.addEventListener('change',e=>{
 const x=e.target,t=plan()
 if(x.dataset.twdone){if(x.checked)t.done[x.dataset.twdone]=1;else delete t.done[x.dataset.twdone];put(t)}
 else if(x.id==='twAll'){t.all=x.checked;put(t)}
 else if(x.id==='twSkip'){t.skip=x.checked;put(t)}
})

// ---- 首頁 ----
const teamCard=(m,sub)=>'<button type="button" class="tmCard" data-hmgo="'+m.map(esc).join('|')+'"><span class="tmFaces">'+m.map(x=>face(x)).join('')+'</span><b>'+m.map(esc).join(' / ')+'</b><small>'+sub+'</small>'+window.wuRecTag(m)+'</button>'
const valid=m=>Array.isArray(m)&&m.length===3&&m.every(x=>Object.hasOwn(CH,x))
function home(){
 if($('v-home').hidden)return
 const t=plan(),ss=slotsOf('tower').filter(s=>!(t.skip&&s.low)),n=ss.filter(s=>t.slots[s.id]).length,d=ss.filter(s=>t.done[s.id]).length,live=envLive()
 $('hmTower').innerHTML='<div class="flex"><h2>本期深塔</h2><small>'+(live?'還剩 '+left(Date.parse(ENV.to)-Date.now()):'環境資料整理中')+'</small></div>'+(live?'<ul class="hmEnv">'+[['左塔','L'],['中塔 1、2 層','M12'],['中塔 3、4 層','M34'],['右塔','R']].map(([a,k])=>'<li><b>'+a+'</b>'+(ENV[k].up.length||ENV[k].down.length?ENV[k].up.map(x=>'<span class="twEl up" style="--el:'+elVar(x)+'">'+x+'有利</span>').join('')+ENV[k].down.map(x=>'<span class="twEl down" style="--el:'+elVar(x)+'">'+x+'不利</span>').join(''):'<span class="twEl">異常效應有利</span>')+'</li>').join('')+'</ul>':'<p class="hint">新一期的敵人抗性與增益，請先看遊戲內說明。</p>')+'<a class="btn primary" href="#tower">'+(n?'看我的排表（已排 '+n+' / '+ss.length+'，打完 '+d+'）':'排我的深塔隊伍')+' →</a>'
 const rec=Object.values(logs()).filter(r=>r&&valid(r.m)).sort((a,b)=>(b.last||0)-(a.last||0)).slice(0,3),seen=new Set(rec.map(r=>guideKey(r.m)))
 const todo=[];for(const s of ss){const m=t.slots[s.id];if(valid(m)&&matching(m)&&!recOf(m)&&!seen.has(guideKey(m))){seen.add(guideKey(m));todo.push([m,s.where])}}
 const start=[['心','鎖暝','守岸人'],['愛彌斯','琳奈','莫寧']].filter(m=>valid(m)&&matching(m))
 $('hmDrill').innerHTML='<div class="flex"><h2>'+(rec.length?'繼續練習':'從這裡開始練')+'</h2><button type="button" class="plain" id="hmRandom">🎲 隨機抽一隊</button></div><div class="hmList">'+(rec.length?rec.map(r=>teamCard(r.m,recText(r))).join(''):'')+(todo.length?todo.slice(0,3).map(([m,w])=>teamCard(m,'深塔'+w+'，還沒練過')).join(''):'')+(!rec.length&&!todo.length?start.map(m=>teamCard(m,'有完整打法，可以直接跟打')).join(''):'')+'</div>'
}
$('v-home').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.hmgo)goTeam(b.dataset.hmgo.split('|'))
 else if(b.id==='hmRandom'){const list=rotationBook.filter(g=>!g.custom),mine=list.filter(g=>g.members.every(L.has)),from=mine.length?mine:list;goTeam(from[Math.floor(Math.random()*from.length)].members)}
})
window.wuTower=draw
addEventListener('hashchange',()=>{if(dlg.open)dlg.close();if(location.hash==='#tower'||location.hash==='#home'||!location.hash)draw()})
setInterval(()=>{if(!document.hidden&&!dlg.open&&!$('v-home').hidden)home()},60000)
draw()
})()
