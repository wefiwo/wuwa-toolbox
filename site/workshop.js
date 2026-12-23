(()=>{
'use strict'
const D=window.WuCatalog,H=D.heroes,W=D.weapons,roster=CHARS.map(c=>c[0]),weps=Object.keys(W),root=$('lab'),T={bag:'我的角色庫',match:'配隊建議',build:'角色配裝',arms:'武器替代'},TIP={bag:'點頭像勾選你有的角色，之後都照這份名單幫你組隊。',match:'依你這個帳號的角色、鏈數和專武排出優先順序，也能看抽誰最有幫助。',build:'選一位角色，看技能、聲骸、武器、隊友怎麼配，面板夠不夠。',arms:'沒有專武時，照順序看可以用哪把代替。勾選你有的武器，會直接告訴你現在該用哪一把。'}
const sv='https://mc.appfeng.com/',link=(p,t)=>guideLink(sv+p,t),entries=Object.entries,own=(o,k)=>!!o&&Object.hasOwn(o,k),obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},clamp=(n,max=99999999)=>Math.max(0,Math.min(max,+n||0)),head=(n,sz=43)=>iconOf(n)?`<img width="${sz}" height="${sz}" src="${iconOf(n)}" loading="lazy" alt="">`:'',option=(arr,v)=>arr.map((x,i)=>{let [k,t]=Array.isArray(x)?x:[x,x];return `<option value="${esc(k)}" ${String(v)===String(k)?'selected':''}>${esc(t)}</option>`}).join(''),select=(id,l,arr,v)=>`<label>${l}<select id="${id}">${option(arr,v)}</select></label>`,btn=(k,v,t,cl='')=>`<button class="lx-btn ${cl}" data-${k}="${esc(v)}">${t}</button>`,tab=(k,t=T[k])=>btn('lab',k,t,k===page?'hot':''),chips=(list)=>list.map(x=>`<span class="lx-tag">${esc(x)}</span>`).join(''),empty=t=>`<p class="lx-empty">${t}</p>`
let setR=1,setC=0,page='bag',n='心',who='',p,bagFilter='',bagType='全部',mf='全部',needle='',withFilm=false,query='',take=18,lastTeam=[],fromTeam=false
const fields=['owned','arms','panels','items','track','levels','picked','eq','echoes','flags','refine','solo']
function data(){
 if(waiting)flush();const db=store.get('workshop',{});const raw=validWorkshop(db,accts)?obj(db?.[accts.cur]):{};p={...raw};for(const key of fields)p[key]=obj(p[key]);who=accts.cur
}
// 連點時先改畫面、稍後一起存檔；離開角色庫、切帳號或關頁前一定會先存完。待存的是哪個帳號記在 waiting
let waiting='',timer=0
function flush(){
 clearTimeout(timer);const k=waiting;waiting='';if(!k)return
 const all=store.get('workshop',{});if(!Object.hasOwn(accts.list,k)||!validWorkshop(all,accts))return;all[k]=p
 if(!validWorkshop(all,accts)||!store.set('workshop',all))notify('沒存成功。請先備份，再清出一些手機或電腦空間。')
}
const later=()=>{waiting=who;clearTimeout(timer);timer=setTimeout(flush,350)}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
for(const ev of ['pointerdown','click','keydown'])document.addEventListener(ev,e=>{if(waiting&&!e.target.closest?.('#lx-bags'))flush()},true)
function save(){
 clearTimeout(timer);waiting=''
 if(who!==accts.cur){data();return false}
 let all=store.get('workshop',{});if(!validWorkshop(all,accts)){notify('舊的存檔讀不出來，請到「資料管理」先備份。');return false}all[who]=p
 if(!validWorkshop(all,accts)||!store.set('workshop',all)){notify('沒存成功。請先備份，再清出一些手機或電腦空間。');return false}
 return true
}
data()
const has=x=>own(p.owned,x),chain=x=>has(x)?clamp(p.owned[x],6):-1,owned=x=>p.arms[x]===true,lack=()=>p.flags.lack===true,giveAll=()=>{for(const x of roster)if(!has(x))p.owned[x]=clamp(p.eq[x],6)},acct=()=>esc(accts.list[accts.cur].name)
const src=n=>H[n]?link('avatar/'+H[n].id,'鳴潮助手 · '+n):''
// 兩份排行：強度＝Prydwen 深塔榜（Patch 4.0，2026-12-22 更新）；培養價值＝鳴潮助手 tierList/value（看泛用性、能組幾隊、低投入表現，資料標示來自 Prydwen）
// 沒有 DPS 數據的隊伍用強度榜推估，所以 D.tier 換成強度榜
const TIERS={power:{"緋雪":[["輸出","T0"]],"心":[["輸出","T0"]],"景燃":[["輸出","T0"]],"清宵":[["輸出","T0"]],"秧秧·玄翎":[["輸出","T0"]],"愛彌斯":[["輸出","T0.5"]],"陸·赫斯":[["輸出","T0.5"]],"西格莉卡":[["輸出","T0.5"]],"鎖暝":[["輸出","T0.5"],["混合","T0"]],"奧古斯塔":[["輸出","T1"]],"卡提希婭":[["輸出","T1"]],"嘉貝莉娜":[["輸出","T1"]],"尤諾":[["輸出","T1"],["混合","T0"]],"露西":[["輸出","T1"]],"弗洛洛":[["輸出","T1"]],"珂萊塔":[["輸出","T1.5"]],"今汐":[["輸出","T1.5"]],"布蘭特":[["輸出","T2"],["混合","T1.5"]],"忌炎":[["輸出","T2"]],"菲比":[["輸出","T2"],["混合","T2"]],"漂泊者·導電":[["輸出","T2"],["混合","T1"]],"贊妮":[["輸出","T2"]],"椿":[["輸出","T3"]],"安可":[["輸出","T3"]],"凌陽":[["輸出","T3"]],"相里要":[["輸出","T3"]],"卡卡羅":[["輸出","T4"]],"熾霞":[["輸出","T4"]],"漂泊者·湮滅":[["輸出","T4"]],"達妮婭":[["混合","T0"]],"洛瑟菈":[["混合","T0"]],"安娜":[["混合","T0.5"]],"琳奈":[["混合","T0.5"]],"仇遠":[["混合","T0.5"]],"蕾貝卡":[["混合","T0.5"]],"夏空":[["混合","T1"]],"露帕":[["混合","T1"]],"莫特斐":[["混合","T1"]],"散華":[["混合","T1"]],"坎特蕾拉":[["混合","T2"]],"長離":[["混合","T2"]],"丹瑾":[["混合","T3"]],"洛可可":[["混合","T3"]],"吟霖":[["混合","T3"]],"折枝":[["混合","T3"]],"秋水":[["混合","T4"]],"鑒心":[["混合","T4"]],"燈燈":[["混合","T4"]],"桃祈":[["混合","T4"]],"秧秧":[["混合","T4"]],"千咲":[["輔助","T0"]],"莉莉":[["輔助","T0"]],"莫寧":[["輔助","T0"]],"穗穗":[["輔助","T0"]],"守岸人":[["輔助","T0"]],"維里奈":[["輔助","T0.5"]],"卜靈":[["輔助","T1"]],"漂泊者·氣動":[["輔助","T1.5"]],"漂泊者·衍射":[["輔助","T2"]],"白芷":[["輔助","T3"]],"釉瑚":[["輔助","T4"]],"淵武":[["輔助","T4"]]},value:D.tier};D.tier=TIERS.power
let rankBy='power'
const teamRows=[],keys=new Set()
recMaps.forEach((ls,i)=>ls.forEach(({m})=>{let key=guideKey(m);if(!keys.has(key)){keys.add(key);teamRows.push({m,i})}}))
for(let g of rotationBook)if(g.cf&&!keys.has(guideKey(g.members))){keys.add(guideKey(g.members));teamRows.push({m:g.members,i:-1})}
for(const [c,o] of entries(window.WuOfficial||{}))if(CH[c]&&o.team.length===2)for(const b of o.team[0])for(const z of o.team[1]){const m=[c,b,z];if(CH[b]&&CH[z]&&new Set(m.map(x=>x.startsWith('漂泊者')?'漂泊者':x)).size===3&&!keys.has(guideKey(m))){keys.add(guideKey(m));teamRows.push({m,i:-2})}}  // 官方攻略站推薦隊友
// 隊伍 DPS：貓眼石攻略組「鳴潮全角色配隊DPS天梯榜 v3.8.0」80 筆（2026-12-02），加上他 4.0 的兩支安娜隊影片。全員 0 鏈專武
// [萬, 軸（1 輪椅 2 標準 3 進階 4 輪切）, 好上手 1–10, 穩定 1–10（0＝沒評）]，隊伍第一位是主力
const DPS={"秧秧·玄翎|千咲|穗穗":[[12.85,3,2,3],[11.9,3,5,6],[10.31,1,10,8]],"心|鎖暝|莉莉":[[12.12,1,10,10]],"心|鎖暝|守岸人":[[11.09,1,10,10]],"清宵|達妮婭|莫寧":[[10.72,1,10,9]],"秧秧·玄翎|蕾貝卡|千咲":[[10.55,3,4,7],[9.32,1,8,8]],"景燃|尤諾|守岸人":[[9.92,1,10,7]],"心|漂泊者·導電|穗穗":[[9.16,1,8,6]],"秧秧·玄翎|琳奈|千咲":[[9.16,1,9,9]],"秧秧·玄翎|莫特斐|千咲":[[9.07,3,7,8],[8.22,1,10,9]],"鎖暝|散華|守岸人":[[8.65,2,8,6]],"心|今汐|守岸人":[[8.37,1,8,9]],"緋雪|洛瑟菈|穗穗":[[11.21,2,8,7],[10.51,1,10,8]],"緋雪|琳奈|穗穗":[[10.73,2,8,8],[9.93,1,10,9]],"愛彌斯|達妮婭|千咲":[[10.23,3,2,9],[9.33,1,8,9]],"緋雪|洛瑟菈|千咲":[[10.17,2,8,9]],"緋雪|琳奈|千咲":[[10.02,3,6,8],[9.71,2,7,8],[9.14,1,8,9]],"西格莉卡|仇遠|莉莉":[[9.79,1,10,6]],"西格莉卡|洛瑟菈|守岸人":[[9.44,1,10,8]],"愛彌斯|琳奈|莫寧":[[9.4,2,9,10]],"緋雪|琳奈|莫寧":[[9.29,2,9,9]],"陸·赫斯|達妮婭|莫寧":[[9.14,1,10,9]],"西格莉卡|仇遠|守岸人":[[9.1,1,10,6]],"露西|蕾貝卡|守岸人":[[8.71,2,8,6]],"愛彌斯|露帕|莫寧":[[8.3,1,8,10]],"陸·赫斯|琳奈|莫寧":[[7.82,2,9,9]],"卡提希婭|夏空|千咲":[[9.55,3,3,6],[9.0,2,6,8],[8.52,1,8,10]],"尤諾|琳奈|守岸人":[[8.99,2,7,10],[8.1,1,10,10]],"嘉貝莉娜|布蘭特|露帕":[[8.94,3,1,8],[7.62,2,3,8]],"奧古斯塔|尤諾|守岸人":[[8.51,2,7,7]],"嘉貝莉娜|露帕|莫寧":[[8.29,3,3,9],[7.76,1,8,9]],"卡提希婭|夏空|漂泊者·氣動":[[8.22,2,8,7]],"嘉貝莉娜|露帕|守岸人":[[8.0,3,3,8]],"嘉貝莉娜|仇遠|守岸人":[[7.67,2,10,5]],"弗洛洛|坎特蕾拉|守岸人":[[7.53,2,9,9]],"弗洛洛|坎特蕾拉|仇遠":[[7.34,2,9,8]],"尤諾|夏空|守岸人":[[7.14,2,8,7]],"奧古斯塔|莫特斐|守岸人":[[6.82,2,8,6]],"贊妮|菲比|漂泊者·衍射":[[8.55,3,1,8]],"贊妮|菲比|守岸人":[[7.8,3,4,6],[7.17,2,8,8]],"布蘭特|露帕|守岸人":[[7.45,3,4,7]],"長離|布蘭特|露帕":[[7.39,3,3,8],[6.88,2,5,7]],"珂萊塔|琳奈|守岸人":[[7.04,2,9,10]],"珂萊塔|折枝|守岸人":[[6.34,2,9,10]],"夏空|散華|守岸人":[[5.99,3,10,6],[5.46,1,10,6]],"布蘭特|散華|守岸人":[[5.34,2,8,7]],"菲比|漂泊者·衍射|守岸人":[[5.34,2,8,8]],"贊妮|漂泊者·衍射|守岸人":[[4.86,1,9,7]],"長離|露帕|莫寧":[[6.84,3,2,8],[5.91,2,5,8]],"今汐|折枝|守岸人":[[6.25,3,6,8],[5.69,1,9,10]],"椿|洛可可|守岸人":[[6.14,3,4,5]],"相里要|琳奈|守岸人":[[6.11,2,9,8]],"忌炎|莫特斐|守岸人":[[6.01,2,6,7],[5.25,1,8,7]],"安可|露帕|守岸人":[[5.95,2,6,7]],"安可|散華|守岸人":[[5.82,3,8,7]],"椿|散華|守岸人":[[5.48,2,8,6]],"長離|布蘭特|守岸人":[[5.25,2,7,9]],"相里要|吟霖|守岸人":[[5.06,2,8,9]],"卡卡羅|吟霖|守岸人":[[4.73,2,7,5]],"凌陽|折枝|守岸人":[[4.59,3,8,7]],"長離|散華|守岸人":[[4.15,2,7,8]],"愛彌斯|安娜|莫寧":[[9.4,1,0,0]],"鎖暝|安娜|守岸人":[[10.4,4,0,0]]},AXIS=['','輪椅軸','標準軸','進階軸','輪切'],dpsBy=new Map(Object.entries(DPS).map(([k,v])=>[guideKey(k.split('|')),{m:k.split('|'),v}]))
const DPS_SRC='https://www.bilibili.com/video/BV1emkvzjEtg/'
for(const [k,d] of dpsBy)if(!keys.has(k)){keys.add(k);teamRows.push({m:d.m,i:-3})}
// 排序用好上手的那一套（7 分以上取最高的，沒有就取最好上手的），免得排在前面卻打不出來
const dpsOf=m=>{const d=dpsBy.get(guideKey(m));if(!d)return null;const ok=d.v.filter(x=>!x[2]||x[2]>=7),pick=ok.length?ok.reduce((a,b)=>b[0]>a[0]?b:a):d.v.reduce((a,b)=>b[2]>a[2]?b:a),top=d.v.reduce((a,b)=>b[0]>a[0]?b:a);return {lead:d.m[0],pick,top}}
const wan=v=>(Math.round(v*10+1e-6)/10).toFixed(1)+' 萬'
const dpsText=m=>{const d=dpsOf(m);if(!d)return '沒有 DPS 數據，依強度榜推估名次';const [v,a,e,st]=d.pick;return `<b>${wan(v)} DPS</b>（${AXIS[a]}${e?`，好上手 ${e}・穩定 ${st}`:''}）${d.top[0]>v+.05?`　${AXIS[d.top[1]]}可到 ${wan(d.top[0])}`:''}`}
const hasVideo=m=>!!bookOf(m)?.cf
let picked=false
const autoHero=()=>{if(picked||has(n)||!roster.some(has))return;const l=axRows().filter(r=>r.m.every(has)).sort((a,b)=>power(b.m)-power(a.m))[0];n=l?leadOf(l.m):roster.find(has)}
function pickHero(){return `<div class="lx-card lx-person">${head(n,68)}<div>${select('lx-hero','角色',roster,n)}<div class="lx-line">${CH[n][2]} · ${CH[n][3]}　${has(n)?chain(n)+' 鏈':'未持有'}</div></div>${btn('own',n,has(n)?'已持有 ✓':'＋ 加入角色庫',has(n)?'hot':'')}${fromTeam?'<a href="#teams">回到打法 ↑</a>':''}</div>`}
function render(){
 if(who!==accts.cur)data()
 $('labTitle').textContent=T[page];$('labSub').textContent=TIP[page];document.title=T[page]+'｜鳴潮組隊練軸'
 $('labUser').innerHTML=`<button type="button" class="lx-acct" data-acct="1" title="切換遊戲帳號">${acct()} ⇄</button>`
 $('labNav').innerHTML=Object.keys(T).map(k=>tab(k)).join('')
 root.innerHTML=({build,bag,match,arms})[page]()
 const V=$('v-workshop'),main=page==='bag';V.querySelector('.flow3').hidden=!main;V.querySelector('.crumb').hidden=main;$('labCrumb').textContent=T[page];nextBar()
}
// 勾好角色後，畫面下方固定告訴你下一步
function nextBar(){const el=$('nextBar'),n=roster.filter(has).length,u=canUndo(),r=canRedo();el.hidden=page!=='bag'||!(n||u||r);el.innerHTML=(u||r?'<div class="nbBack"><button type="button" class="btn" data-bagundo="1"'+(u?'':' disabled')+' aria-label="復原'+(u?'：'+esc(past.at(-1).t):'')+'"><b aria-hidden="true">↶</b> 復原</button>'+(r?'<button type="button" class="btn" data-bagredo="1" aria-label="重做：'+esc(ahead.at(-1).t)+'"><b aria-hidden="true">↷</b><span> 重做</span></button>':'')+(u?'<small>剛才：'+esc(past.at(-1).t)+'</small>':'')+'</div>':'')+'<span>已勾 <b>'+n+'</b> 位</span>'+(n?'<button type="button" class="btn primary" data-next="tower">下一步<span>：幫我組隊</span> →</button>':'')}
function go(k){
 if(!own(T,k))return
 page=k
 if(location.hash!=='#workshop')location.hash='workshop'
 else{render();scrollTo(0,0)}
}
function crew(open){
 const names=team.slots.filter(Boolean)
 let label=names?.join('/')||''
 if($('labCrew').dataset.seq===label)return
 $('labCrew').dataset.seq=label;lastTeam=names?.slice()||[]
 $('labCrew').innerHTML=label?`<details class="lx-min" ${open?'open':''}><summary>這隊用什麼武器、聲骸？沒專武用哪把？　<span>${names.join(' · ')}</span></summary><div class="lx-list">${names.map(c=>{const h=H[c];const o=O[c];return `<div class="lx-card"><div class="lx-row">${head(c)}<strong>${c}</strong>${btn('build',c,'怎麼配 →')}</div>${armCard(c,true)}${o?`${echoRow(o.main)}<small>${mainLine(o)}${o.stats.length?'<br>畢業面板　'+statLine(o):''}</small>`:'官方攻略站尚無資料'}</div>`}).join('')}</div></details>`:''
}
new MutationObserver(()=>crew()).observe($('guideShell'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})
$('pickLinks').innerHTML=tab('match','看哪一隊最適合我 →')
for(const [v,ks] of entries({characters:[['build','角色怎麼配裝'],['bag','勾選我有的角色']],tierlist:[['bag','查看角色排行']]})){
 const box=$('v-'+v),at=box.querySelector('.sub')||box.querySelector('h1')
 at.insertAdjacentHTML('afterend','<div class="lab lx-row lx-short lx-jump">'+ks.map(([k,l])=>`<button class="lx-btn" data-lab="${k}">${l} →</button>`).join('')+'</div>')
}
// 選單的「我的角色」永遠先到勾角色那一頁，不停在上次看的配裝或武器
document.addEventListener('click',e=>{if(e.target.closest('a[href="#workshop"]')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();go('bag');scrollTo(0,0)}})
window.wuChanged=()=>{if(who!==accts.cur)data();if(location.hash==='#workshop')render();window.wuTower?.()}
let routeTeam=null
function enter(){
 if(location.hash==='#workshop')render()
 if(location.hash==='#teams'&&routeTeam){
 const {m}=routeTeam;routeTeam=null;pickTeam(m)
 }
 crew()
}
function formatSkill(s){return esc(s).replaceAll('&gt;',' → ').replaceAll(' • ','<br>')}
function rowStatus(x,v,k){
 if(!x||!v||!Number.isFinite(+x))return '—'
 let min=Number(v.match(/\d+(\.\d+)?/)?.[0])
 if(v.includes('鏈')||!Number.isFinite(min))return '請對照條件'
 if(v.startsWith('額外'))min+=100
 return +x>=min?'<span class="lx-ok">達下限</span>':`<span class="lx-warn">還差 ${+(min-x).toFixed(2)}${v.includes('%')?'%':''}</span>`
}
const O=window.WuOfficial||{}
// ===== 武器替代：首選與替代順序取自庫洛官方攻略站；官方沒列四星的角色，用 Prydwen 武器榜前兩把四星補上 =====
const FOUR_STAR={'秧秧·玄翎':['飛景','風流的寓言詩'],坎特蕾拉:['曜光','清音'],菲比:['清音','大海的饋贈'],忌炎:['金穹','紋秋'],'漂泊者·湮滅':['心之錨','不歸孤軍'],卡提希婭:['翼鋒'],仇遠:['翼鋒','不歸孤軍'],千咲:['紋秋','容赦的沉思錄'],琳奈:['陽焰','穿擊槍-26型'],'陸·赫斯':['塵雲旋臂','凌空'],西格莉卡:['凌空','酩酊的英雄志'],蕾貝卡:['陽焰','穿擊槍-26型'],心:['清音','核熔星盤'],鎖暝:['翼鋒','飛景'],散華:['翼鋒','不歸孤軍'],丹瑾:['不歸孤軍','永續坍縮'],淵武:['袍澤之固','金掌']}
const NEW_SIGN={安娜:'魘欲',露希爾:'喵嗚'}
const wk=x=>({'林間的詠嘆調':'林間的詠歎調','萬物持存的注釋':'萬物持存的註釋'}[x]||x)
const armOwned=x=>owned(wk(x))||owned(x)
// 專武：攻略站首選且專為該角色推出的五星武器；常駐、四星與漂泊者（氣動以外）沒有專屬武器
const NO_SIGN=['安可','卡卡羅','熾霞','丹瑾','散華','漂泊者·衍射','漂泊者·湮滅','漂泊者·導電','燈燈','秋水','莫特斐','秧秧','鑒心','凌陽','白芷','維里奈','卜靈','釉瑚','桃祈','淵武']
const signOf=c=>NO_SIGN.includes(c)?'':wk(O[c]?.weapons[0]?.[0]||NEW_SIGN[c]||''),hasSign=c=>!!signOf(c)&&owned(signOf(c))
const armStat=x=>(W[wk(x)]?.tags||[]).slice(1).map(t=>t.replace(/^(\D+)/,'$1 ')).join('')
function armList(c){
 const o=O[c];if(!o)return NEW_SIGN[c]?[{w:NEW_SIGN[c],st:5,first:1}]:[]
 const a=o.weapons.map(([w,st],i)=>({w,st,first:!i}))
 for(const w of FOUR_STAR[c]||[])if(!a.some(x=>x.w===w))a.push({w,st:4,ext:1})
 return a
}
const armTile=(x,i)=>{const id=wk(x.w),own=armOwned(x.w);return `<li class="${own?'own':''}"><span class="wpN">${x.first?'首選':i+1}</span>${head(x.w,38)||'<i class="wpNo">'+x.st+'★</i>'}<div><b>${esc(x.w)}${x.ext?' ※':''}</b><small>${x.st}★${armStat(x.w)?'　'+armStat(x.w):''}</small></div>${W[id]?`<button type="button" class="lx-btn" data-arm="${esc(id)}" aria-pressed="${own}">${own?'✓ 我有':'＋ 我有'}</button>`:''}</li>`}
function armCard(c,bare){
 const a=armList(c),mine=a.find(x=>armOwned(x.w)),type=CH[c][3],rest=weps.filter(x=>owned(x)&&W[x].type===type&&!a.some(y=>wk(y.w)===x))
 const say=!a.length?'':mine?(mine.first?`你有首選「${esc(mine.w)}」，直接用。`:`沒有首選，你目前用「${esc(mine.w)}」最合適。`):weps.some(owned)?(rest.length?'名單上的你都還沒有。你有的同類型：'+rest.map(x=>esc(x)+(armStat(x)?'（'+armStat(x)+'）':'')).join('、')+'，沒有攻略排序，先挑副屬性接近首選的。':'名單上的你都還沒有。'):''
 const body=(a.length?`<ol class="wpList">${a.map(armTile).join('')}</ol>`:'')+(!O[c]?`<p class="lx-line">攻略站還沒有${esc(c)}的替代武器資料，出來後再補。</p>`:'')+(say?`<p class="wpSay">${say}</p>`:'')
 return bare?body:`<div class="lx-card wpCard"><div class="lx-row">${head(c)}<h2>${esc(c)}</h2><small>${CH[c][2]} · ${type}</small>${btn('build',c,'看配裝 →')}</div>${body}</div>`
}
// 專武：點圖切換有沒有，下拉選精煉 1–5。精煉存在 refine，以武器名為鍵（沒寫＝精 1）
const refOf=w=>w&&owned(w)?Math.max(1,clamp(p.refine[w],5)):0,setRef=(w,k)=>{if(!w)return;p.arms[w]=k>0;if(k>1)p.refine[w]=k;else delete p.refine[w]}
// 只抽了專武、沒有角色：記在 solo。取消勾選角色時專武一起取消（多數人是連專武都沒有），再勾回來會恢復
const soloOf=x=>!has(x)&&p.solo[x]===true&&owned(signOf(x)),sigOf=x=>has(x)||soloOf(x)?refOf(signOf(x)):0
const setSig=(x,k)=>{setRef(signOf(x),k);if(!has(x)&&k>0)p.solo[x]=true;else delete p.solo[x]}
const lost=new Map,dropHero=x=>{p.eq[x]=chain(x);lost.set(who+x,refOf(signOf(x)));delete p.owned[x];setSig(x,0)}
const addHero=x=>{const k=soloOf(x)?refOf(signOf(x)):lost.get(who+x)||0;p.owned[x]=clamp(p.eq[x],6);delete p.solo[x];if(k)setRef(signOf(x),k)}
const REFS=[[0,'沒有'],[1,'精 1'],[2,'精 2'],[3,'精 3'],[4,'精 4'],[5,'精 5']],wepPic=(w,z)=>head(iconOf(w)?w:{'林間的詠歎調':'林間的詠嘆調','萬物持存的註釋':'萬物持存的注釋'}[w]||w,z)
const sigBtn=x=>{const w=signOf(x);if(!w)return '<span class="sigNone">沒有專屬武器</span>';const k=sigOf(x);return `<div class="sigBox${k?' on':''}"><button type="button" class="sigBtn" data-sig="${x}" aria-pressed="${k>0}" aria-label="${x}的專武 ${esc(w)}，${k?'有':'沒有'}" title="${esc(w)}">${wepPic(w,38)}<span>${esc(w)}</span>${k?'<b aria-hidden="true">✓</b>':''}</button><select data-ref="${x}" aria-label="${esc(w)}的精煉">${option(REFS,k)}</select></div>`}
// 未持有的格子：「怎麼配」旁的小武器圖，點亮＝只有專武
const soloBtn=x=>{const w=signOf(x);if(!w)return '';const k=soloOf(x);return `<button type="button" class="soloBtn${k?' on':''}" data-sig="${x}" aria-pressed="${k}" aria-label="只有${x}的專武 ${esc(w)}" title="只有專武：${esc(w)}">${wepPic(w,30)}</button>`}
const armSrc=()=>`<small>首選與替代順序取自${guideLink('https://wuwaguide.kurogames.com/zh-Hant/','庫洛官方攻略站')}；標 ※ 的四星取自 ${guideLink('https://www.prydwen.gg/wuthering-waves/','Prydwen')} 武器榜，以精煉 5 計。</small>`
// 聲骸與套裝小圖（img/e/）
const EP={"無常凶鷺":"ImpermanenceHeron","共鳴迴響·鳴式·虛造神型":"ReminiscenceThrenodianVoidborneConstruct","輝螢軍勢":"LampylumenMyriad","千傀重樓":"ThousandPuppetPavilion","夢魘·無冠者":"NightmareCrownless","封庭械囿":"ForbiddenBastion","無歸的謬誤":"FallacyOfNoReturn","鳴鐘之龜":"BellBorneGeochelone","羅蕾萊":"Lorelei","嘆息古龍":"DragonofDirge","夢魘·哀聲鷙":"NightmareMourningAix","角":"Jue","夢魘·無常凶鷺":"NightmareImpermanenceHeron","異構武裝":"SentryConstruct","夢魘·雲閃之鱗":"NightmareThunderingMephis","夢魘·輝螢軍勢":"NightmareLampylumenMyriad","夢魘·燎照之騎":"NightmareInfernoRider","燎照之騎":"InfernoRider","飛廉之猩":"FeilianBeringal","赫卡忒":"Hecate","無妄者":"Dreamless","榮光節使":"Capitaneus","共鳴迴響·芙露德莉斯":"ReminiscenceFleurdelys","榮耀獅像":"LionessofGlory","夢魘·赫卡忒":"NightmareHecate","偽作的神王":"TheFalseSovereign","朔雷之鱗":"TempestMephis","海之女":"LadyoftheSea","蝕脊龍":"Corrosaurus","共鳴迴響·芬萊克":"ReminiscenceFenrico","共鳴迴響·鳴式·利維亞坦":"ReminiscenceThrenodianLeviathan","海維夏":"Hyvatia","爐芯機骸":"ReactorHusk","辛吉勒姆":"Sigillum","雙極·星升輝銃":"TwinNovaNebulousCannon","哀聲鷙":"MourningAix","無銘探索者":"NamelessExplorer","夢魘·飛廉之猩":"NightmareFeilianBeringal","共鳴迴響·達妮婭":"ReminiscenceDenia","共鳴迴響·夢魘亞當·碎骨":"ReminiscenceNightmareAdamSmasher","格洛獁圖":"Glommoth","共鳴迴響·天演溯心":"ReminiscenceSuhsintheInevitable","天傀劫煞":"CalamityEffigy","萬囮牢·朽軀":"MyriadSnareRustfireChassis","夢魘·朔雷之鱗":"NightmareTempestMephis","絕息魄":"Soulfrayer","解形煞":"p6000223","波萊莫斯":"p6000244","輕雲出月":"s_MoonlitClouds","雪落無聲之願":"s_WishesofQuietSnowfall","凝夜白霜":"s_FreezingFrost","羽落空塵之歌":"s_SongofFeatheredTrace","沉日劫明":"s_SunSinkingEclipse","隱世回光":"s_RejuvenatingGlow","幽夜隱匿之帷":"s_MidnightVeil","無懼浪濤之勇":"s_TidebreakingCourage","此間永駐之光":"s_EternalRadiance","浮星祛暗":"s_CelestialLight","凌冽決斷之心":"s_FrostyResolve","不絕餘音":"s_LingeringTunes","徹空冥雷":"s_VoidThunder","高天共奏之曲":"s_EmpyreanAnthem","熔山裂谷":"s_MoltenRift","嘯谷長風":"s_SierraGale","流雲逝盡之空":"s_GustsofWelkin","願戴榮光之旅":"s_WindwardPilgrimage","奔狼燎原之焰":"s_FlamingClawprint","失序彼岸之夢":"s_DreamoftheLost","榮鬥鑄鋒之冠":"s_CrownofValor","焚羽獵魔之影":"s_FlamewingsShadow","息界同調之律":"s_LawofHarmony","命理崩毀之弦":"s_ThreadofSeveredFate","逆光躍彩之約":"s_PactofNeonlightLeap","星構尋輝之環":"s_HaloofStarryRadiance","長路啟航之星":"s_TrailblazingStar","流金溯真之式":"s_RiteofGildedRevelation","聽喚語義之願":"s_SoundofTrueName","斑駁粉飾之沫":"s_ChromaticFoam","鏡影流電之瞬":"s_FlashofElectricReflection","銜夢照世之心":"s_HeartofSwornVigil","清邪蕩煞之心":"s_HeartofEvilsPurge","冥途夜行之燈":"s_LampofNetherRoad","茜染懷想之花":"s_FlowerofTingedYearning"}
const echoPic=(x,z=44)=>EP[x]?`<img class="ecPic${EP[x][0]==='s'&&EP[x][1]==='_'?' set':''}" src="img/e/${EP[x]}.webp" width="${z}" height="${z}" loading="lazy" alt="">`:''
const echoRow=s=>`<div class="ecRow">${echoPic(s.echo,52)}<div><small>主聲骸（放第一格）</small><b>${esc(s.echo)}</b></div><div class="ecSets"><small>套裝</small>${s.sets.map(x=>`<span>${echoPic(x,26)}${esc(x)}</span>`).join('')}</div></div>`
let armQ='',armMine=null,armOne=''
const mineOnly=()=>armMine??(roster.some(has)&&!armQ.trim())
function armCards(){
 const q=guideNormalize(armQ),list=armOne?[armOne]:roster.filter(c=>(!mineOnly()||has(c))&&(!q||guideNormalize(CH[c].join(' ')+' '+aliasAxis(c)+' '+armList(c).map(x=>x.w).join(' ')).includes(q)))
 return list.length?`<div class="lx-list wpGrid">${list.map(c=>armCard(c)).join('')}</div>`:empty(mineOnly()&&!roster.some(has)?'你還沒勾選擁有的角色。':'沒有符合的角色或武器。')
}
function arms(){
 return `<div class="lx-row wpBar"><label>搜尋<input id="lx-aq" value="${esc(armQ)}" placeholder="角色、武器名稱或武器類型"></label><label class="lx-check"><input type="checkbox" id="lx-am" ${mineOnly()?'checked':''}> 只看我有的角色</label>${armOne?btn('altall','1','看全部角色'):''}</div><div id="lx-arms">${armCards()}</div>${armSrc()}`
}
const step=(i,t,tip)=>`<h2><span class="lx-no">${i}</span>${t}</h2>${tip?`<small class="lx-tip">${tip}</small>`:''}`
const statLine=o=>o.stats.map(([k,v])=>k+' '+v).join(' · ')
const mainLine=o=>[...new Set(o.main.main.map(([c,a])=>'C'+c+' '+a))].join(' · ')
const setLine=s=>s?`<b>${esc(s.echo)}</b><small>首位聲骸 · COST ${s.cost}</small><div class="lx-line">套裝　${s.sets.map(x=>btn('set',x,esc(x))).join(' ')}</div>`:''
function statTargets(o,h){
 if(o?.stats.length)return Object.fromEntries(o.stats.map(([k,v])=>[k==='暴擊'?'暴擊率':k,'建議 '+v]))
 return Object.fromEntries(['攻擊力','暴擊率','暴擊傷害','共鳴效率'].map(x=>[x,'']))
}
function panel(no,stats,a,given){
 return `<div class="lx-card">${step(no,'畢業面板')}<p class="pnTip">打開遊戲的角色頁，把數字填進來，就知道還差多少。不填也能看建議值。</p>
 ${entries(stats).map(([k,v],i)=>`<div class="lx-tr"><label for="lx-stat${i}">${k}${k==='共鳴效率'?'（大招回得夠不夠快）':''}<small>${esc(v)||'未提供'}</small></label><input id="lx-stat${i}" type="number" inputmode="decimal" step="any" min="0" max="999999" data-stat="${k}" placeholder="目前" value="${clamp(a[k])||''}"><span>${rowStatus(a[k],v,k)}</span></div>`).join('')}
 </div>`
}
// 哪一鏈值得抽：每一鏈比前一鏈多多少
function chainCard(c,no){
 const d=CHAINS[c];if(!d)return ''
 const [self,team,key,src]=d,k=chain(c),step1=i=>((1+selfUp(c,i))/(1+selfUp(c,i-1))-1)*100,tm=i=>((1+teamUp(c,i))/(1+teamUp(c,i-1))-1)*100,val=i=>team?tm(i):step1(i)
 const main=(D.tier[c]||[]).some(q=>q[0]==='輸出')||!(D.tier[c]||[]).length&&!team,top=Math.max(...[1,2,3,4,5,6].map(i=>main?step1(i):val(i)),1)
 // 停點：3 鏈以內有明顯提升就先停在那裡；6 鏈要補滿，只當之後的選項
 const good=i=>main||!team?step1(i)>=8:tm(i)>=4,at=Math.max(k,0)
 const rows=[1,2,3,4,5,6].map(i=>{const v=step1(i),t=team?tm(i):0,low=main||!team?v<6:t<2;return `<li class="${i<=k?'got ':''}${low?'low':''}"><b>${i} 鏈</b><span class="chBar"><i style="width:${Math.max(3,Math.min(100,(main?v:val(i))/top*100))}%"></i></span><span>${main||!team?(v<1?'幾乎沒有傷害提升':'+'+Math.round(v)+'%'):t<1?'全隊幾乎沒有提升':'全隊 +'+Math.round(t)+'%'}</span>${key.includes(i)?'<em>關鍵</em>':''}</li>`}).join('')
 let near=[1,2,3].filter(i=>i>at&&good(i));if(near.length>1&&key!=='1')near=near.filter(i=>i>1)
 const mid=[4,5].find(i=>i>at&&good(i)),six=at<6&&good(6),head0=k<0?'抽到後':'你現在 '+at+' 鏈，',flat=at>=1&&(main||!team?step1(at)<6:tm(at)<2)?at+' 鏈和 '+(at-1)+' 鏈差不多。':''
 const say=at>=6?'已經滿鏈。':near.length?`${head0}建議先停在 <b>${near.join(' 或 ')} 鏈</b>。${six?'之後想再追就直接到 6 鏈，中間差不多。':''}`:mid?`${head0}${at<3?'前面幾鏈提升不大，要到':'下一個有感的是'} <b>${mid} 鏈</b>${at<3?'才比較有感':''}。${six?'再來是 6 鏈。':''}`:six?`${head0}接下來只有 <b>6 鏈</b>有明顯提升，還要補 ${6-at} 鏈，資源不多可以先停。${flat}`:`${head0}後面的鏈對這位的定位幫助不大，不必追。${flat}`
 const rf=signOf(c)?`<p class="lx-line">專武精 1 → 精 5：${main?`全隊約 <b>+${Math.round(refPct(c,1,at))}%</b>（以${at?' '+at+' ':' 0 '}鏈當主力）`:`全隊約 <b>+${Math.round(refPct(c,0,at))}%</b>`}。${(main?REF_SRC.includes(c):MATE_REF[c])?'':'這位沒有實測，用同定位的平均。'}</p>`:''
 return `<div class="lx-card">${step(no,'共鳴鏈，哪一鏈有差')}<ol class="chList">${rows}</ol><p class="wpSay">${say}</p>${rf}<small>比前一鏈多出的提升。${main||!team?'':'這位多半當隊友，這裡看的是全隊傷害。'}${src?'取自 '+[guideLink('https://slyraf.com/en/wuthering-waves/dpr/dprranking/','slyraf'),guideLink('https://arabwuwa.com/','arabwuwa'),guideLink('https://wudamage.com/','wudamage'),guideLink('https://wutheringlab.com/','wutheringlab')].join('、')+' 的計算與官方攻略站，'+(src>1?'多個來源取平均':'只有一個來源')+'。':'沒有找到實測，依'+guideLink('https://ww.nanoka.cc/character/'+(H[c]?.id||''),'共鳴鏈原文')+'估計。'}${team&&!main?(src?'換一支隊伍，全隊提升會有出入。':'全隊提升也是估計。'):''}「關鍵」是攻略點名的鏈。${rf?'精煉取自 '+guideLink('https://www.bilibili.com/video/BV1q9eg61EZh/','清紛_ 整理的全隊 DPS')+'和'+guideLink('https://www.bilibili.com/video/BV1gNa96HEQ4/','易水要早睡丶的實測')+'。':''}</small></div>`
}
// 隊友那一段先給答案：最推薦的一隊；沒有的話再給用自己角色就能組的一隊
const mateTop=x=>{const l=axRows(),a=bestFor(x,l);if(!a)return '';const own=a.m.every(has)?null:has(x)?bestFor(x,l.filter(r=>r.m.every(has))):null,row=(t,r)=>`<div class="mtTop"><small>${t}</small><span class="mtFaces">${r.m.map(y=>head(y,40)).join('')}</span><b>${r.m.map(esc).join(' / ')}</b>${btn('squad',r.id,'去練 →')}</div>`;return row(own?'最推薦':a.m.every(has)?'最推薦，你都有':'最推薦',a)+(own?row('用你有的角色',own):'')+'<small class="mtAlt">也可以這樣換</small>'}
const SKN={共鳴回路:'角色專屬的特殊招',共鳴解放:'大招 R',共鳴技能:'技能 E',常態攻擊:'普攻',變奏技能:'換人進場那一招'}
function build(){
 autoHero()
 let o=O[n],h=H[n],a=obj(p.panels[n])
 if(!o)return buildOld()
 const tags=s=>`<small class="ecTip">五格各選什麼主屬性（數字是聲骸的費用）</small><div class="ecTags">${s.main.map(([c,k])=>`<span class="lx-tag"><b>${c}</b>${esc(k)}</span>`).join('')}</div>`
 const echo=s=>echoRow(s)+tags(s)
 return pickHero()+`<div class="lx-grid"><div class="lx-card">${step(1,'技能加點')}
 <ol class="lx-order">${o.skill.map(([t,k])=>`<li title="${esc(k)}">${esc(t)}${SKN[t]?`<small>${SKN[t]}</small>`:''}</li>`).join('')}</ol>
 <details><summary>基礎連招</summary><p>${esc(o.combo)}</p></details></div>
 <div class="lx-card">${step(2,'聲骸')}${echo(o.main)}
 <small class="ecSub">副屬性優先順序　${esc(o.sub).replaceAll('&gt;',' › ')}</small>
 ${o.spare?`<details><summary>替代聲骸</summary>${echo(o.spare)}</details>`:''}</div></div>
 <div class="lx-grid"><div class="lx-card">${step(3,'武器與替代')}
 ${armCard(n,true)}${armSrc()}</div>
 <div class="lx-card">${step(4,'隊友')}${mateTop(n)}
 ${o.team.map(g=>`<div class="lx-row lx-mates">${mateOrder(n,g).map(x=>btn('build',x,head(x,32)+'<small>'+esc(x)+(has(x)?' ✓':'')+'</small>')).join('<span>或</span>')}</div>`).join('')}</div></div>
 ${chainCard(n,5)}
 ${panel(6,statTargets(o,h),a,o.stats.length)}
 <small>資料來源：${guideLink(o.url,'庫洛官方攻略站 · '+(o.by?'玩家「'+o.by+'」':'攻略'))}</small>`
}
const pane=(k,t,v)=>`<div class="lx-tr"><span>${k}</span><strong>${t}</strong><span>${v}</span></div>`
function buildOld(){
 return pickHero()+`<div class="lx-card"><h2>官方攻略站還沒有這位的攻略</h2><p>技能加點、聲骸、武器、隊友一律以${guideLink('https://wuwaguide.kurogames.com/zh-Hant/','庫洛官方攻略站')}為準；「${esc(n)}」上架攻略後再補上。</p></div>`+`<div class="lx-card">${step(1,'武器')}${armCard(n,true)}</div>`+chainCard(n,2)+panel(3,statTargets(null,null),obj(p.panels[n]),false)
}
// 勾選方式：平常勾「有的」；flags.lack 時勾「沒有的」，其餘都算有。存的一律是 owned，其他頁面不用分辨
const setName=()=>setC+'+'+setR
// 大版本：登場版本的整數位（CHAR_VER 對照 wutheringwaves.wiki.gg，2026-12-22 核對 63 位）
let bagVer=''
const majorOf=x=>String(Math.floor(CHAR_VER[CH[x][1]]||1)),MAJORS=[...new Set(roster.map(majorOf))].sort(),inVer=x=>!bagVer||majorOf(x)===bagVer,verName=()=>bagVer?bagVer+'.0 ':''
// 角色庫的復原：每個動作之前記一份，可以一直往回，也能重做
let past=[],ahead=[]
const shotNow=()=>JSON.stringify([p.owned,p.arms,p.refine,p.solo,p.eq])
const mark=t=>{past.push({who,t,s:shotNow()});if(past.length>80)past.shift();ahead=[]}
const canUndo=()=>past.at(-1)?.who===who,canRedo=()=>ahead.at(-1)?.who===who
function rewind(back){
 const from=back?past:ahead,to=back?ahead:past,h=from.at(-1);if(!h||h.who!==who)return
 from.pop();const look=()=>Object.fromEntries(roster.map(x=>[x,[chain(x),hasSign(x),refOf(signOf(x)),!!soloOf(x)].join()]).concat(weps.map(x=>['w'+x,[owned(x),refOf(x)].join()]))),old=look()
 to.push({who,t:h.t,s:shotNow()});[p.owned,p.arms,p.refine,p.solo,p.eq]=JSON.parse(h.s);save();render()
 const now=look(),hit=[...root.querySelectorAll('#lx-bags [data-tile]')].filter(el=>{const k=(bagType==='武器'?'w':'')+el.dataset.tile;return old[k]!==now[k]})
 for(const el of hit)el.classList.add('justBack')
 if(hit.length&&!hit.some(el=>{const r=el.getBoundingClientRect();return r.top>70&&r.bottom<innerHeight-150}))hit[0].scrollIntoView({block:'center'})
 notify((back?'已復原：':'已重做：')+h.t)
}
document.addEventListener('keydown',e=>{if(page!=='bag'||location.hash!=='#workshop'||!(e.ctrlKey||e.metaKey)||e.altKey||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea'))return;const k=e.key.toLowerCase();if(k==='z'||k==='y'){e.preventDefault();rewind(k==='z'&&!e.shiftKey)}})
const verBar=()=>`<div class="bagVer"><span id="lx-verl">版本</span><div class="seg" role="group" aria-labelledby="lx-verl">${[['','全部'],...MAJORS.map(m=>[m,m+'.0'])].map(([v,t])=>{const g=roster.filter(x=>!v||majorOf(x)===v);return `<button type="button" data-bagver="${v}" aria-pressed="${bagVer===v}">${t}<small>${g.filter(has).length}/${g.length}</small></button>`}).join('')}</div></div>`
function bagNote(){
 const yes=roster.filter(has).length,cnt=Array.from({length:7},(_,i)=>[i,roster.filter(x=>chain(x)===i).length]).filter(x=>x[1]),sig=roster.filter(x=>has(x)&&hasSign(x)).length,so=roster.filter(soloOf).length
 return `已有 <b>${yes}</b> 位，未持有 ${roster.length-yes} 位。${yes?cnt.map(([i,c])=>i+' 鏈 '+c+' 位').join('、')+'；'+sig+' 位有專武。':''}${so?`另有 ${so} 把專武還沒有角色。`:''}${!sig&&!roster.some(x=>chain(x)>0)?'<br><small>「鏈」是同一位角色重複抽到幾次，「專武」是他專用的五星武器。沒有就不用改。</small>':''}`
}
// 主畫面只留：選版本、一次全勾、點頭像。其他收在「更多」
let bagOpen=false
root.addEventListener('toggle',e=>{if(e.target.classList?.contains('bagFold'))bagOpen=e.target.open},true)
function bagMode(){
 const k=lack(),on=k?'lack':'own',tools=!['武器','社群排行','畢業面板'].includes(bagType)
 return (tools?`${verBar()}<div class="bagAll"><button type="button" class="lx-btn hot" data-bagall="1">${verName()}全部當作我有（${setName()}）</button><label>鏈數<select id="lx-setc">${option([0,1,2,3,4,5,6].map(i=>[i,i+' 鏈']),setC)}</select></label><label>專武<select id="lx-setr">${option(REFS,setR)}</select></label></div>`:bagType==='畢業面板'?verBar():'')+
 `<details class="fold bagFold"${bagOpen?' open':''}><summary>搜尋、排行和更多</summary><div class="bagMoreIn"><div class="lx-row">${select('lx-bag','顯示',['全部','已持有','未持有','武器','畢業面板',['社群排行','角色排行']],bagType)}<label>搜尋<input id="lx-bq" value="${esc(bagFilter)}" placeholder="名字、武器類型或屬性"></label></div>${tools?`<div class="bagMode"><div class="seg" role="group" aria-label="勾選方式">${[['own','勾我有的'],['lack','勾我沒有的']].map(([v,t])=>`<button type="button" data-bagmode="${v}" aria-pressed="${on===v}">${t}</button>`).join('')}</div></div><div class="bagBtns">${btn('bagfour','1',verName()+'四星設 6 鏈')}${btn('bagnone','1',verName()+'全部取消')}</div>`:''}</div></details>`+
 (tools?`<p class="lx-line bagTip" id="lx-note">${bagNote()}</p>`:bagType==='畢業面板'?'':`<p class="lx-line">已選 ${roster.filter(has).length} 位角色 · ${weps.filter(owned).length} 把武器。點一下就能勾選。</p>`)
}
function bag(){return bagMode()+`<div id="lx-bags">${bagItems()}</div>`}
function bagTile(x){
 const arms=bagType==='武器',inv=!arms&&lack(),on=arms?owned(x):has(x),mark=inv?!on:on
 return `<div class="lx-unit ${inv?(on?'has':'lack'):on?'on':'none'}" data-tile="${esc(x)}"><button aria-pressed="${mark}" data-${arms?'arm':'own'}="${x}"${inv?` aria-label="${x}，${on?'有':'沒有'}"`:''}>${arms?wepPic(x,49):head(x,49)}<span>${mark?(inv?'✕ ':'✓ '):''}${x}</span>${on?'':`<i class="noTag${!arms&&soloOf(x)?' solo':''}">${!arms&&soloOf(x)?'只有專武':'未持有'}</i>`}</button>
 ${arms?(on?`<select data-wref="${esc(x)}" aria-label="${esc(x)}的精煉">${option(REFS.slice(1),refOf(x))}</select>`:''):on?`<select aria-label="${x}的共鳴鏈" data-chain="${x}">${option(Array.from({length:7},(_,k)=>[k,k+' 鏈']),chain(x))}</select>${sigBtn(x)}`:`<div class="noRow">${soloBtn(x)}</div>`}</div>`
}
// 只換被點的那一格，其他格子不重畫，連點才不會漏
function redraw(x,sel){
 const el=root.querySelector('#lx-bags [data-tile="'+CSS.escape(x)+'"]');if(!el)return render()
 const t=document.createElement('template');t.innerHTML=bagTile(x).trim();const nu=t.content.firstChild,had=el.querySelector('img'),img=nu.querySelector('img');if(had&&img)img.replaceWith(had)
 el.replaceWith(nu);if(sel)nu.querySelector(sel)?.focus({preventScroll:true});const c=$('lx-note');if(c)c.innerHTML=bagNote();nextBar();const vb=root.querySelector('.bagVer');if(vb)vb.outerHTML=verBar()
}
function setState(x,[c,k]){if(c<0){if(has(x))p.eq[x]=chain(x);delete p.owned[x]}else p.owned[x]=c;if(signOf(x))setSig(x,k)}
// 一頁填完所有角色的面板
const pnState=x=>{const r=panelOf(x);return r===null?'<i>沒填</i>':`<b class="${r>=.995?'ok':'low'}">${r>=.995?'達標':'未達標'} ${r>=.995?Math.round(r*100):Math.floor(r*100)}%</b>`}
function panelRows(list){
 const mine=list.filter(has),rows=mine.filter(x=>Object.keys(panelGoal(x)).length),rest=mine.filter(x=>!rows.includes(x))
 if(!mine.length)return empty('先在「全部」勾選你有的角色，再回來填面板。')
 return `<p class="lx-line">照遊戲內角色面板填，只填你會用的角色就好。<b>超過畢業標準的會優先上場，未達標的往後放</b>；沒填的當作剛好達標，不加分也不扣分。</p><div class="pnList">${rows.map(x=>`<div class="pnRow" data-pn="${x}">${head(x,44)}<div class="pnName"><strong>${x}</strong><span>${pnState(x)}</span></div><div class="pnIn">${entries(panelGoal(x)).map(([k,v])=>`<label>${k}<input type="number" inputmode="decimal" step="any" min="0" max="999999" data-pstat="${k}" data-ph="${x}" placeholder="${v}" value="${clamp(obj(p.panels[x])[k])||''}"></label>`).join('')}</div></div>`).join('')}</div>${rest.length?`<p class="lx-line">官方攻略站還沒有畢業標準：${rest.map(esc).join('、')}</p>`:''}<p class="lx-line">格子裡的淡色數字是${guideLink('https://wuwaguide.kurogames.com/zh-Hant/','庫洛官方攻略站')}的建議值；${mine.some(effBy)?mine.filter(effBy).map(esc).join('、')+'的共鳴效率攻略站沒寫，用的是 B 站作者的建議。':''}達成率＝雙爆期望值 × 攻擊等主要屬性 × 共鳴效率，再和建議值相比；共鳴效率超過不加分。</p>`
}
function bagItems(){
 if(bagType==='畢業面板')return panelRows(roster.filter(x=>inVer(x)&&CH[x].join(' ').toLowerCase().includes(bagFilter.toLowerCase().trim())))
 const arms=bagType==='武器',rank=bagType==='社群排行',filter=x=>x.toLowerCase().includes(bagFilter.toLowerCase().trim())
 const list=(arms?weps:roster).filter(x=>filter(arms?x+W[x].type:CH[x].join(' '))&&(bagType==='已持有'?has(x):bagType==='未持有'?!has(x):true)&&(arms||rank||inVer(x)))
 if(rank){
  const by=TIERS[rankBy],ls=['T0','T0.5','T1','T1.5','T2','T3','T4'],none=list.filter(x=>!by[x])
  return `<div class="seg rankSeg" role="group" aria-label="排行種類">${[['power','強度'],['value','培養價值']].map(([v,t])=>`<button type="button" data-rankby="${v}" aria-pressed="${rankBy===v}">${t}</button>`).join('')}</div><p class="lx-line">${rankBy==='power'?`角色在逆境深塔的強度。取自 ${guideLink('https://www.prydwen.gg/wuthering-waves/tier-list/','Prydwen')} 4.0 版（2026-12-22 更新），依玩家在深塔、海墟的使用經驗整理，不是傷害計算。`:`值不值得養，不等於強度。取自 ${link('tierList/value','鳴潮助手')}，看泛用性、能組幾種隊伍和低投入時的表現；免費角色加分，很依賴特定隊友的會降級。原站沒寫更新日期。`}點頭像看怎麼配；灰色是你沒有的。</p>`+['輸出','混合','輔助'].map(role=>`<section class="lx-card rankCard"><h2>${role}<small>${{輸出:'站場打傷害',混合:'打傷害也給增益',輔助:'治療、增益'}[role]}</small></h2>${ls.map(l=>{const ns=list.filter(x=>by[x]?.some(t=>t[0]===role&&t[1]===l));return ns.length?`<div class="rankRow"><b class="rk${l.replace('.','_')}">${l}</b><div>${ns.map(x=>`<button type="button" data-build="${x}" class="${has(x)?'':'none'}" aria-label="${x}，${l}${has(x)?'，'+chain(x)+' 鏈':'，沒有'}">${head(x,52)}<span>${x}</span></button>`).join('')}</div></div>`:''}).join('')}</section>`).join('')+(none.length&&!bagFilter?`<p class="lx-line">還沒有評級：${none.map(esc).join('、')}</p>`:'')
 }
 return list.length?'<div class="lx-bag">'+list.map(bagTile).join('')+'</div>':empty('沒有符合的項目。')
}

// 隊伍優先度：貓眼石的隊伍 DPS 打底，榜上沒有的用強度榜推估，再加這個帳號的培養。鏈數與武器的加分是估計值，用來排先後，不是傷害計算
const TIER={T0:0,'T0.5':.5,T1:1,'T1.5':1.5,T2:2,T3:3,T4:4},tierOf=(x,role)=>{const t=(D.tier[x]||[]).filter(q=>!role||q[0]===role).map(q=>TIER[q[1]]??3);return t.length?Math.min(...t):3}
const leadOf=m=>{const q=m.length===3&&dpsOf(m);if(q)return q.lead;const c=m.filter(x=>(D.tier[x]||[]).some(q=>q[0]==='輸出'));const sub=x=>+((D.tier[x]||[]).some(q=>q[0]==='混合')&&tierOf(x,'混合')<tierOf(x,'輸出'));return c.length?c.sort((a,b)=>sub(a)-sub(b)||tierOf(a,'輸出')-tierOf(b,'輸出')||chain(b)-chain(a))[0]:SOLO_LEAD.find(x=>m.includes(x))||m.find(x=>!(D.tier[x]||[]).every(q=>q[0]==='輔助'))||m[0]}
const SOLO_LEAD=['長離','丹瑾','坎特蕾拉']  // 強度榜只標「混合」，但這幾隊實際是他們在輸出
// 官方有列的隊伍優先：2＝主C官方頁兩個位置都選第一位，1＝都在可選名單，0＝官方沒列
const offRank=m=>{if(m.length!==3)return 0;const c=leadOf(m),o=window.WuOfficial?.[c]?.team;if(!o||o.length!==2)return 0;const [a,b]=m.filter(x=>x!==c),ok=(x,y)=>o[0].includes(x)&&o[1].includes(y),top=(x,y)=>o[0][0]===x&&o[1][0]===y;return top(a,b)||top(b,a)?2:ok(a,b)||ok(b,a)?1:0},offOf=m=>m.length!==3?0:-OFF_LOSS[offRank(m)],OFF_LOSS=[1.3,.1,0]
// 官方攻略站每個位置列幾位可選。主C那頁的選項可以互換；輔助那頁的主C和隊友不能隨便配對（例：千咲頁的秧秧·玄翎配穗穗、卡提希婭配夏空），要主C自己那頁也列了才算數
const SEEN=new Set([['今汐','折枝','卜靈'],['長離','折枝','維里奈'],['嘉貝莉娜','仇遠','莉莉']].map(guideKey)),ANYHEAL=['守岸人','維里奈'],mateOk=m=>{const c=m[0],L=leadOf(m),O=window.WuOfficial[c].team;if(m.filter(x=>ANYHEAL.includes(x)).length>1)return false;if(L===c||O[0].length*O[1].length===1)return true;const z=m.find(x=>x!==c&&x!==L),lt=window.WuOfficial[L]?.team||[];return ANYHEAL.includes(z)||lt.flat().includes(z)}
for(let k=teamRows.length;k--;){const r=teamRows[k];if(r.i===-2&&!mateOk(r.m)&&!SEEN.has(guideKey(r.m)))teamRows.splice(k,1)}
const spareArm=x=>hasSign(x)?null:armList(x).find(a=>armOwned(a.w))
// 每一鏈的提升，整理於 2026-12-22。[自己 1～6 鏈相對 0 鏈 %, 當隊友時全隊 % 或 0, 官方攻略的關鍵鏈, 數據來源數（0＝依 nanoka 共鳴鏈原文估）]
// 來源：庫洛官方攻略站、slyraf.com、arabwuwa.com、wudamage.com、wutheringlab.com，多來源取幾何平均，四個以上去頭去尾
// 全隊提升含隊友自己的傷害，多取自 slyraf 的隊伍計算；守岸人、莉莉、安娜、露帕另併入攻略或實測；安娜併入長風ei 實測（BV12KSKzTEym）。景燃不採 wudamage 的 2 鏈（+128%，與其他來源差太多）
const CHAINS={"丹瑾":[[11,19,23,27,38,45],[2,3,4,5,6,12],"6",2],"仇遠":[[16,26,120,137,156,216],[2,13,26,28,31,44],"1236",3],"今汐":[[13,13,36,43,69,107],0,"36",2],"凌陽":[[0,0,4,11,13,25],0,"346",2],"千咲":[[23,60,101,102,111,191],[2,19,24,24,25,38],"26",3],"卜靈":[[2,2,2,2,2,2],[0,0,0,0,0,5],"6",1],"卡卡羅":[[0,1,8,15,16,28],0,"46",2],"卡提希婭":[[11,65,109,126,126,189],0,"236",3],"吟霖":[[3,3,27,34,48,93],[1,1,6,13,15,23],"1356",2],"嘉貝莉娜":[[14,44,73,87,90,181],0,"1236",2],"坎特蕾拉":[[23,50,85,85,88,139],[6,17,25,25,25,40],"1236",2],"夏空":[[12,16,16,28,36,45],[2,7,7,9,10,12],"236",2],"奧古斯塔":[[16,49,73,84,84,180],0,"2",4],"守岸人":[[0,11,11,11,11,64],[0,12,12,12,12,18],"2",2],"安可":[[3,3,9,17,19,27],0,"36",2],"安娜":[[9,13,39,46,55,189],[2,8,12,13,14,43],"26",2],"尤諾":[[13,41,68,68,79,163],[2,17,23,23,25,33],"2",5],"布蘭特":[[17,46,79,79,85,129],[5,18,29,29,31,46],"123",2],"弗洛洛":[[10,47,96,113,113,232],0,"236",3],"心":[[4,19,41,45,45,114],0,"36",2],"忌炎":[[2,12,36,43,68,121],0,"36",2],"愛彌斯":[[10,32,76,87,87,190],0,"236",3],"折枝":[[10,25,44,51,88,149],[2,5,8,16,23,32],"3",2],"散華":[[6,6,26,36,42,42],[0,0,2,2,3,8],"6",2],"景燃":[[9,44,74,83,83,196],0,"26",3],"桃祈":[[0,7,7,16,28,40],[0,0,0,0,1,2],"1345",2],"椿":[[8,32,57,67,78,247],0,"123",2],"洛可可":[[0,7,32,59,66,158],[0,13,20,23,24,39],"2",2],"洛瑟菈":[[11,16,38,43,55,207],[2,13,17,18,20,38],"36",3],"淵武":[[0,0,20,20,31,50],[0,0,1,1,2,3],"36",1],"清宵":[[17,32,61,72,74,139],0,"136",3],"漂泊者·導電":[[0,4,12,18,18,18],[0,0,2,2,2,2],"2",1],"漂泊者·氣動":[[0,0,6,10,14,25],[0,0,1,1,1,2],"6",2],"漂泊者·湮滅":[[2,12,12,24,27,40],0,"46",2],"漂泊者·衍射":[[8,19,19,22,29,44],[1,1,1,9,10,21],"6",2],"熾霞":[[9,9,12,14,19,19],0,"2346",2],"燈燈":[[0,3,6,17,21,29],[0,0,1,2,2,9],"6",2],"珂萊塔":[[10,33,59,70,76,133],0,"36",2],"琳奈":[[9,26,53,64,76,134],[2,12,18,20,23,36],"2",4],"白芷":[[0,4,7,39,39,39],[0,0,0,0,0,4],"2456",1],"相里要":[[15,25,37,44,75,122],0,"12356",2],"秋水":[[7,10,33,37,39,44],[4,5,8,9,10,12],"1236",2],"秧秧":[[7,7,10,17,33,38],[1,1,2,3,5,10],"1236",2],"秧秧·玄翎":[[14,33,69,80,80,165],0,"236",3],"穗穗":[[0,15,15,15,27,132],[2,14,14,14,14,18],"23",2],"維里奈":[[0,0,0,6,6,10],[0,0,0,0,0,0],"2",1],"緋雪":[[17,46,84,95,100,188],0,"236",3],"莉莉":[[0,0,0,0,0,139],[3,20,20,20,20,29],"2",2],"莫寧":[[12,18,18,18,54,285],[5,13,13,13,16,27],"1",3],"莫特斐":[[9,9,15,39,45,53],[1,1,2,4,4,10],"1456",1],"菲比":[[8,25,64,80,88,128],[1,30,35,42,42,48],"1236",2],"蕾貝卡":[[8,28,51,61,69,109],[1,14,22,25,27,41],"2",3],"西格莉卡":[[7,39,56,67,72,180],0,"26",3],"贊妮":[[19,45,58,70,75,217],0,"1236",2],"達妮婭":[[9,36,74,81,84,187],[2,8,15,16,17,44],"236",4],"釉瑚":[[0,10,18,18,34,50],[0,0,1,1,1,2],"2356",1],"鎖暝":[[3,16,41,51,55,117],[3,14,19,22,23,36],"236",2],"鑒心":[[0,0,0,9,9,9],[0,0,0,1,1,1],"6",1],"長離":[[2,21,28,38,66,107],[1,8,10,18,29,45],"256",2],"陸·赫斯":[[6,30,64,73,76,137],0,"236",4],"露希爾":[[3,10,15,22,30,60],[3,13,13,13,13,15],"",0],"露帕":[[10,26,66,97,101,175],[2,14,25,33,34,60],"236",3],"露西":[[3,21,60,69,69,124],0,"236",3]}
const selfUp=(x,k)=>k>0?(CHAINS[x]?.[0][k-1]||0)/100:0
const teamUp=(x,k,m)=>k<1?0:x==='尤諾'&&k>1&&m?.includes('奧古斯塔')?Math.max(.24,(CHAINS[x]?.[1]||[])[k-1]/100||0):((CHAINS[x]?.[1]||[])[k-1]||0)/100
// 主力 1–6 鏈的全隊提升 %：slyraf 隊伍計算與 B 站清紛_ 折線圖取幾何平均；沒有的以自身提升 ×0.75 估
const LEAD={"丹瑾":[8,14,17,20,28,34],"仇遠":[12,20,90,103,117,162],"今汐":[10,10,26,32,45,74],"凌陽":[0,0,2,9,10,15],"千咲":[17,45,76,76,83,143],"卜靈":[2,2,2,2,2,2],"卡卡羅":[0,1,5,13,14,19],"卡提希婭":[10,37,58,68,68,124],"吟霖":[2,2,20,26,36,70],"嘉貝莉娜":[12,34,57,69,71,143],"坎特蕾拉":[17,38,64,64,66,104],"夏空":[9,12,12,21,27,34],"奧古斯塔":[11,35,53,63,63,132],"守岸人":[0,8,8,8,8,48],"安可":[2,2,4,12,12,16],"安娜":[8,14,34,40,46,190],"尤諾":[10,31,51,51,59,122],"布蘭特":[13,34,59,59,64,97],"弗洛洛":[11,35,64,77,77,174],"心":[6,21,45,53,53,132],"忌炎":[3,9,24,29,44,78],"愛彌斯":[6,24,52,60,60,156],"折枝":[8,19,33,38,66,112],"散華":[4,4,20,27,32,32],"景燃":[7,38,62,71,71,162],"桃祈":[0,5,5,12,21,30],"椿":[6,27,37,44,52,168],"洛可可":[0,5,24,44,50,118],"洛瑟菈":[8,12,28,32,41,155],"淵武":[0,0,15,15,23,38],"清宵":[17,26,60,69,70,147],"漂泊者·導電":[0,3,9,14,14,14],"漂泊者·氣動":[0,0,4,8,10,19],"漂泊者·湮滅":[1,11,11,23,24,33],"漂泊者·衍射":[6,14,14,16,22,33],"熾霞":[4,4,5,5,5,5],"燈燈":[0,2,4,13,16,22],"珂萊塔":[7,25,47,56,60,103],"琳奈":[7,20,40,48,57,100],"白芷":[0,3,5,29,29,29],"相里要":[11,18,25,31,52,85],"秋水":[5,8,25,28,29,33],"秧秧":[5,5,8,13,25,28],"秧秧·玄翎":[8,22,44,53,53,135],"穗穗":[0,11,11,11,20,99],"維里奈":[0,0,0,4,4,8],"緋雪":[8,25,50,57,61,140],"莉莉":[0,0,0,0,0,104],"莫寧":[9,14,14,14,40,214],"莫特斐":[7,7,11,29,34,40],"菲比":[5,17,41,55,60,95],"蕾貝卡":[6,21,38,46,52,82],"西格莉卡":[5,31,46,55,59,146],"贊妮":[12,30,35,45,47,133],"達妮婭":[7,27,56,61,63,140],"釉瑚":[0,8,14,14,26,38],"鎖暝":[1,9,24,30,32,95],"鑒心":[0,0,0,7,7,7],"長離":[2,16,21,28,50,80],"陸·赫斯":[5,25,48,57,59,108],"露希爾":[2,8,11,16,22,45],"露帕":[8,20,50,73,76,131],"露西":[3,14,42,50,50,90]}
const leadUp=(x,k)=>k>0?(LEAD[x]?.[k-1]||0)/100:0
// 專武精 1→精 5 的全隊提升 %。主力：0–6 鏈各一個值（實測在 6 鏈，再按該鏈數時主力佔全隊傷害的比例換算）；隊友：單一值
// 來源：清紛_ BV1q9eg61EZh（14 位）、易水要早睡丶 逐支實測（16 位），兩者都有的取平均；守岸人取自巴哈討論串的 5–6%
const REF={"今汐":[21.0,21.4,21.4,21.9,21.8,22.1,22.7],"凌陽":[22.2,22.2,22.2,22.4,22.3,22.4,22.7],"卡卡羅":[22.0,22.0,22.1,22.4,22.3,22.3,22.7],"卡提希婭":[11.7,12.0,12.5,13.0,13.0,13.0,13.6],"嘉貝莉娜":[15.6,15.9,16.5,16.9,16.9,16.9,17.6],"奧古斯塔":[19.7,20.6,22.3,23.1,23.1,23.1,25.0],"安可":[21.0,21.3,21.3,21.9,21.9,22.1,22.7],"弗洛洛":[15.1,15.8,17.1,18.6,18.6,18.6,20.5],"心":[30.1,30.6,31.5,32.8,32.7,32.7,34.8],"忌炎":[17.6,17.9,18.5,19.9,20.2,21.2,22.7],"愛彌斯":[22.6,23.1,24.2,25.3,25.3,25.3,27.3],"景燃":[17.0,17.3,18.3,18.7,18.6,18.6,19.5],"椿":[19.9,20.2,20.9,21.1,21.3,21.4,22.7],"洛瑟菈":[11.3,11.7,11.8,12.3,12.4,12.6,13.5],"清宵":[20.6,21.4,21.8,22.5,22.5,22.6,23.6],"漂泊者·湮滅":[21.1,21.1,22.0,22.0,22.0,22.1,22.7],"熾霞":[21.0,22.3,22.3,22.7,22.7,22.7,22.7],"珂萊塔":[19.7,20.1,20.9,21.6,21.8,21.9,22.7],"相里要":[20.3,20.9,21.2,21.4,21.4,22.0,22.7],"秧秧·玄翎":[20.9,21.3,21.8,22.3,22.3,22.3,23.4],"緋雪":[19.0,19.3,20.0,20.6,20.5,20.6,21.6],"菲比":[19.5,20.0,20.4,22.3,22.0,22.2,22.7],"蕾貝卡":[15.1,15.1,15.6,16.1,16.3,16.4,17.0],"西格莉卡":[19.1,19.3,19.9,20.2,20.2,20.3,21.1],"贊妮":[18.4,19.1,19.7,19.9,19.9,19.9,21.5],"達妮婭":[11.4,11.7,12.0,12.6,12.7,12.8,13.6],"鎖暝":[19.4,20.3,21.2,21.8,22.2,22.4,21.4],"陸·赫斯":[20.0,20.3,21.1,21.9,21.9,21.9,22.9],"露西":[19.8,20.2,21.7,24.4,24.4,24.4,26.6]},MATE_REF={"鎖暝":4.68,"莉莉":4.26,"安娜":6.52,"穗穗":5,"守岸人":5.5},REF_SRC=["卡提希婭","嘉貝莉娜","奧古斯塔","弗洛洛","心","愛彌斯","景燃","洛瑟菈","清宵","秧秧·玄翎","緋雪","蕾貝卡","西格莉卡","贊妮","達妮婭","鎖暝","陸·赫斯","露西"]
const refPct=(x,main,k)=>main?REF[x]?.[Math.max(k,0)]??21:MATE_REF[x]??5.2
const mateUp=(x,k,m)=>CHAINS[x]?.[1]?teamUp(x,k,m):selfUp(x,k)*.15
// 社群評級裡，四星與漂泊者是以高鏈評的；設定過鏈數後，鏈數不足就往下扣
const ratedAt=x=>x==='漂泊者·導電'?2:H[x]?.rar==='4★'||x==='漂泊者·氣動'||x==='漂泊者·衍射'?6:0
const told=()=>roster.some(x=>chain(x)>0)
// 畢業面板達成率：雙爆期望值 × 攻擊（或主要屬性）× 共鳴效率，和官方攻略站的建議相比。沒填回傳 null
// 官方沒寫共鳴效率的角色，用 B 站作者寫明的數字補：[%, 作者]。找不到來源的（洛瑟菈、漂泊者·衍射、釉瑚、秧秧）就不寫
// 官方主推那篇沒寫共鳴效率的角色：先用官方攻略站同角色的其他篇（第三格是網址），再沒有才用 B 站作者的
const GS='https://wuwaguide.kurogames.com/zh-Han'
const EFF={'漂泊者·衍射':[130,'打遊戲的老二',GS+'s/?role_id=1502&strategy_id=10031'],釉瑚:[150,'官方攻略站作者',GS+'s/?role_id=1106&strategy_id=10146'],秧秧:[120,'書白愛吃甜辣脆',GS+'s/?role_id=1402&strategy_id=10211'],菲比:[130,'官方攻略站作者',GS+'t/?role_id=1506&strategy_id=11003'],今汐:[120,'官方攻略站作者',GS+'t/?role_id=1304&strategy_id=11016'],安可:[110,'桂言木',GS+'s/?role_id=1203&strategy_id=10032'],散華:[130,'喪智'],弗洛洛:[100,'長風ei'],贊妮:[125,'輝月Atsuki'],'漂泊者·氣動':[138,'吃我無痕']}
// 本來就不用堆共鳴效率的：洛瑟菈的大招不吃能量；秧秧 2 鏈以後夠用
const effFree=x=>x==='洛瑟菈'?'她的大招不用能量，不需要共鳴效率。':x==='秧秧'&&chain(x)>=2?'你的秧秧有 2 鏈，不用再堆共鳴效率。':''
const effOf=x=>EFF[x]&&!effFree(x)&&!(O[x]?.stats||[]).some(q=>q[0]==='共鳴效率')?EFF[x]:null
const effBy=x=>{const e=effOf(x);return e&&!e[2]?e[1]:''}
const panelGoal=x=>{const s=(O[x]?.stats||[]).concat(effOf(x)?[['共鳴效率',effOf(x)[0]+'%']]:[]),both=s.some(q=>q[0]==='暴擊')&&s.some(q=>q[0]==='暴擊傷害');return Object.fromEntries(s.filter(([k])=>both||!k.startsWith('暴擊')).map(([k,v])=>[k==='暴擊'?'暴擊率':k,parseFloat(v)]).filter(([k,v])=>!(k==='生命'&&v<30000||k==='防禦'&&v<3000)))}
const panelOf=x=>{
 const g=panelGoal(x),a=obj(p.panels[x]),v=k=>+a[k]>0?+a[k]:0;if(!Object.keys(g).some(v))return null
 let r=1;const crit=(c,d)=>1+Math.min(c,100)/100*(Math.max(d,100)/100-1)
 if(g.暴擊率&&g.暴擊傷害&&(v('暴擊率')||v('暴擊傷害')))r*=crit(v('暴擊率')||g.暴擊率,v('暴擊傷害')||g.暴擊傷害)/crit(g.暴擊率,g.暴擊傷害)
 for(const k in g){if(!v(k))continue;if(k==='攻擊'||k==='生命'||k==='防禦')r*=v(k)/g[k];else if(/加成$/.test(k))r*=(100+v(k))/(100+g[k]);else if(k==='共鳴效率')r*=Math.min(1,v(k)/g[k])}
 return Math.min(1.6,Math.max(.4,r))
}
// 沒填或剛好達標＝0 分。有專武時超標的部分只算一半，因為面板已含專武的爆擊；隊友只影響自己的傷害與循環，算三成
const panelAdd=(x,main)=>{const r=panelOf(x);return r===null?0:6*Math.log(r)*(main?1:.3)*(r>1&&hasSign(x)?.5:1)}
const panelText=x=>{const r=panelOf(x);return r===null?'':r>=.995?'面板達標 '+Math.round(r*100)+'%':'面板未達標 '+Math.floor(r*100)+'%'}
const grow=(x,main,m)=>{
 if(!has(x)&&!soloOf(x))return 0
 const k=Math.max(chain(x),0),b=told()?ratedAt(x):0,got=hasSign(x),arm=got?1.2:spareArm(x)?.5:0,fine=got?6*Math.log(1+refPct(x,main,k)/100*(refOf(signOf(x))-1)/4):0
 const gear=has(x)?panelAdd(x,main):0
 return main?6*Math.log((1+leadUp(x,k))/(1+leadUp(x,b)))+arm+fine+gear:6*Math.log((1+mateUp(x,k,m))/(1+mateUp(x,b,m)))+arm*.3+fine+gear
}
// 主力在官方攻略站的推薦隊友：兩格都對上加最多，只對上一格加一半
const synergy=m=>{const c=leadOf(m),g=O[c]?.team;if(!g||g.length!==2)return 0;const [a,b]=m.filter(x=>x!==c);if(!b)return 0;const q=x=>[g[0].includes(x),g[1].includes(x)],[a0,a1]=q(a),[b0,b1]=q(b);return a0&&b1||a1&&b0?2:a0||a1||b0||b1?.5:0}
// 底分＝6×ln(DPS)，和鏈數加分同一把尺。沒有數據的隊伍：用有數據的隊伍做迴歸，同主力又同副 C 的實測隊伍優先當參考；副 C 不同就不超過該主力實測的平均
const byTier=m=>{const c=leadOf(m);return m.reduce((v,x)=>x===c?v:v-tierOf(x)*.5,10-tierOf(c,'輸出')*1.6-tierOf(c)*.5)+synergy(m)}
const lnD=v=>6*Math.log(v)
let fitted=null;const baseMemo=new Map
const fitDps=()=>{const pts=[...dpsBy.values()].map(d=>[byTier(d.m),lnD(dpsOf(d.m).pick[0]),d.m[0]]),k=pts.length,mx=pts.reduce((a,q)=>a+q[0],0)/k,my=pts.reduce((a,q)=>a+q[1],0)/k,b=pts.reduce((a,q)=>a+(q[0]-mx)*(q[1]-my),0)/pts.reduce((a,q)=>a+(q[0]-mx)**2,0),a=my-b*mx,by={};for(const [x,y,c] of pts){const o=by[c]||={r:[],top:-9,sum:0};o.sum+=y;o.r.push(y-a-b*x);o.top=Math.max(o.top,y)}return {a,b,by}}
// 完全沒有實測的主力（多半是四星）迴歸會估太高：最好的一隊壓到同階有實測主力的平均再低一點；本來就不是主力輸出的再低一些
const overMemo={},overOf=c=>{if(c in overMemo)return overMemo[c];const main=(D.tier[c]||[]).some(q=>q[0]==='輸出'),t=main?tierOf(c,'輸出'):tierOf(c),same=Object.entries(fitted.by).filter(([x])=>(D.tier[x]||[]).some(q=>q[0]==='輸出')&&tierOf(x,'輸出')===t).map(([,o])=>o.top),est=teamRows.filter(r=>r.m.length===3&&leadOf(r.m)===c).map(r=>fitted.a+fitted.b*byTier(r.m));return overMemo[c]=same.length&&est.length?Math.max(0,Math.max(...est)-(same.reduce((x,y)=>x+y,0)/same.length-.6-(main?0:1))):main?0:1}
const base=m=>{const k=guideKey(m);if(baseMemo.has(k))return baseMemo.get(k);fitted||=fitDps();const d=m.length===3&&dpsOf(m);let v;if(d)v=lnD(d.pick[0]);else{const c=leadOf(m),o=fitted.by[c],near=m.length===3?[...dpsBy.values()].filter(q=>q.m[0]===c&&m.includes(q.m[1])).map(q=>lnD(dpsOf(q.m).pick[0])):[];v=fitted.a+fitted.b*byTier(m);if(near.length)v=Math.min((v+2*near.reduce((x,y)=>x+y,0)/near.length)/3,Math.max(...near)-.2)-.1;else if(o)v=Math.min(v+o.r.reduce((x,y)=>x+y,0)/o.r.length-.3,o.r.length>1?o.sum/o.r.length-.3:o.top-.6);else v-=overOf(c)}v+=offOf(m);baseMemo.set(k,v);return v}
const power=m=>{const c=leadOf(m);return m.reduce((v,x)=>v+grow(x,x===c?1:0,m),base(m))+(hasVideo(m)?.01:0)}
const own1=(x,main,m)=>[chain(x)>0?chain(x)+' 鏈'+(main?'（全隊約 +'+Math.round(leadUp(x,chain(x))*100)+'%）':teamUp(x,chain(x),m)?'（全隊約 +'+Math.round(teamUp(x,chain(x),m)*100)+'%）':''):'',hasSign(x)?'專武'+(refOf(signOf(x))>1?'精 '+refOf(signOf(x)):''):spareArm(x)?'用'+esc(spareArm(x).w):'',panelText(x)].filter(Boolean).join('、')
function powerWhy(m){
 const c=leadOf(m),t=(D.tier[c]||[]).find(q=>q[0]==='輸出')||(D.tier[c]||[])[0],mates=m.filter(x=>x!==c&&own1(x)).map(x=>x+' '+own1(x,0,m)),me=own1(c,1,m)
 return `主力 ${c}${me?'：<b>'+me+'</b>':''}${mates.length?'；隊友 '+mates.join('，'):''}${synergy(m)>1?(me||mates.length?'；':'，')+'跟隊友很搭':''}`
}
// 每位主力只取最好的一隊，前五名就是這個帳號最值得練的隊伍
// 一支攻略列的隊都湊不出來時：先給用現有角色搭得起來的，不要一打開全是「缺 1 位」
// 自己亂挑的隊伍：沒有補師、或好幾位都是主力時提醒一下，並給一支更合適的
window.wuTeamHint=m=>{
 if(m.length!==3||!m.every(x=>CH[x])||teamRows.some(r=>guideKey(r.m)===guideKey(m)))return ''
 const tg=x=>D.heroes[x]?.tags||[],role=(x,k)=>(D.tier[x]||[]).some(q=>q[0]===k),main=m.filter(x=>role(x,'輸出')&&!role(x,'混合')),bad=[]
 if(!m.some(x=>tg(x).includes('生存治療')))bad.push('沒有會補血的角色，容易倒下')
 if(!m.some(x=>role(x,'輸出')||tg(x).includes('主力輸出')))bad.push('三位都是輔助型，沒有人負責打傷害')
 if(main.length>1)bad.push(main.map(esc).join('、')+'都是主力，會互搶上場時間')
 if(!bad.length)return ''
 const c=leadOf(m),l=axRows(),mine=has(c)?bestFor(c,l.filter(r=>r.m.every(has))):null,b=mine||bestFor(c,l)
 return `<div class="tmHint"><p><b>這隊不太好打</b>：${bad.join('；')}。</p>${b&&guideKey(b.m)!==guideKey(m)?`<div class="mtTop"><small>${mine?'用你有的角色，可以改成':'主力 '+esc(c)+' 最推薦的隊'}</small><span class="mtFaces">${b.m.map(y=>head(y,40)).join('')}</span><b>${b.m.map(esc).join(' / ')}</b><button class="lx-btn" type="button" data-own3="${b.m.map(esc).join('|')}">換成這隊</button></div>`:''}</div>`
}
// 抽誰能組隊：這期抽得到的一定先列，抽不到的另外分一段，免得以為現在就能抽
function pullList(picks,cur,ax){
 const by=new Map(picks),card=(x,now)=>{const rows=by.get(x);return `<div class="lx-card"><div class="lx-row">${head(x)}<h2>${x}</h2>${now?'<span class="lx-tag now">這期抽得到</span>':''}${soloOf(x)?'<span class="lx-tag">你已有專武</span>':''}${rows?`<b>＋${rows.length} 組</b>`:''}${btn('need',x,'看隊伍')}</div>${needRows(x,ax,rows?.[0].m)}<small>參考武器　${O[x]?.weapons.slice(0,3).map(a=>a[0]+(owned(a[0])?' ✓':'')).join('、')||'待補'}</small></div>`}
 const c=cur.slice().sort((a,b)=>(by.get(b)?.[0].pw||0)-(by.get(a)?.[0].pw||0)),rest=picks.map(z=>z[0]).filter(x=>!cur.includes(x))
 return `<h3 class="pullH">這期抽得到</h3>`+(c.map(x=>card(x,true)).join('')||empty('這期卡池的角色你都有了。'))+(rest.length?`<h3 class="pullH">這期抽不到，等復刻再考慮</h3>`+rest.map(x=>card(x,false)).join(''):'')
}
function ownTeams(){
 const l=(window.wuAdhoc?.()||[]).slice(0,3);if(!l.length)return ''
 return `<div class="lx-card"><h2>你現在先用這幾隊</h2><p class="lx-line">攻略列的隊伍你都還差人，這幾隊是用你有的角色搭的。下面是再補一位就能組的隊。</p><ol class="mtBest">${l.map((m,i)=>`<li><b>${i+1}</b><span class="mtFaces">${m.map(x=>head(x,40)).join('')}</span><div><strong>${m.map(esc).join(' / ')}</strong><small>主力 ${esc(m[0])}</small></div><button class="lx-btn" type="button" data-own3="${m.map(esc).join('|')}">去練 →</button></li>`).join('')}</ol></div>`
}
function best_(ready){
 const by=new Map;for(const r of ready){const c=leadOf(r.m);if(!by.has(c))by.set(c,r)}
 const top=[...by.values()].slice(0,5);if(!top.length)return ownTeams()
 const plain=!roster.some(x=>chain(x)>0||hasSign(x))
 return `<div class="lx-card"><h2>${acct()} 的優先順序</h2><ol class="mtBest">${top.map((r,i)=>{const c=leadOf(r.m),w=signOf(c),tip=w&&!hasSign(c)?(spareArm(c)?'':`<button class="lx-link" data-alt="${c}">可以用哪把武器 →</button>`):'';return `<li><b>${i+1}</b><span class="mtFaces">${r.m.map(x=>head(x,40)).join('')}</span><div><strong>${r.m.map(esc).join(' / ')}</strong><small class="dpsLine">${dpsText(r.m)}</small><small>${powerWhy(r.m)}${tip?'　'+tip:''}</small></div>${btn('squad',r.id,matching(r.m)?'去練 →':'看連招 →')}</li>`}).join('')}</ol><small>${plain?`目前全部是 0 鏈、沒有專武，只照隊伍 DPS 排。有鏈數或專武的話，到角色庫填一下會更準。</small><span class="mtSet">${tab('bag','設定鏈數和專武 →')}</span><small>`:'隊伍 DPS 再加上你的鏈數和武器排序，不含聲骸和等級。'}${`DPS 取自 ${guideLink(DPS_SRC,'貓眼石攻略組 3.8 版天梯榜')}，全員 0 鏈專武、單一目標；安娜的隊伍取自他的 4.0 影片。`}</small></div>`
}
// 有整理好的軸（只能用官方單人連招接起來的不算）
const hasAxis=m=>m.length===3&&(window.WuEasy?.list(m)||[]).some(g=>g.easy!=='gen')
const axRows=()=>teamRows.map((r,id)=>({...r,id})).filter(r=>hasAxis(r.m))
// 這位角色最適合的隊伍：不管你有沒有，照隊伍 DPS 挑；能當主力的只看他當主力的隊
const bestFor=(x,l=axRows())=>{const a=l.filter(r=>r.m.includes(x)),b=(D.tier[x]||[]).some(q=>q[0]==='輸出')?a.filter(r=>leadOf(r.m)===x):[];const v=m=>base(m)-(dpsOf(m)?0:50);return (b.length?b:a).reduce((o,r)=>!o||v(r.m)>v(o.m)?r:o,null)}  // 有實測的優先於推估的
// 官方同一格有好幾位時，搭起來比較強的排前面
const mateOrder=(x,g)=>{const v=y=>Math.max(-99,...teamRows.filter(r=>r.m.includes(x)&&r.m.includes(y)).map(r=>base(r.m)));return g.slice().sort((a,b)=>v(b)-v(a))}
const lineUp=m=>[leadOf(m),...m.filter(y=>y!==leadOf(m))]
function needRows(x,ax,now){
 const t=bestFor(x,ax);if(!t)return '<p class="hint">這位還沒有整理好的軸。</p>'
 const lk=t.m.filter(y=>y!==x&&!has(y)),f=m=>`<span class="mtFaces">${lineUp(m).map(y=>head(y,40)).join('')}</span><b>${lineUp(m).map(esc).join(' ＋ ')}</b>`
 return `<div class="needRow"><small>最適合的隊伍</small>${f(t.m)}${lk.length?'<em>你還缺 '+lk.map(esc).join('、')+'</em>':'<em class="ok">抽到就能組</em>'}</div>`+(lk.length&&now?`<div class="needRow"><small>還沒湊齊前先用</small>${f(now)}<em class="ok">抽到就能組</em></div>`:'')
}
const baseName=x=>x.startsWith('漂泊者')?'漂泊者':x
function squad(r){
 const {m,miss}=r
 const alt=miss.length===1&&r.i>=0?recCards[r.i].slots[m.indexOf(miss[0])].filter(x=>has(x)&&recMatch(recCards[r.i],m.map(y=>y===miss[0]?x:y))):[]
 return `<div class="lx-card lx-party${r.tag?' top':''}"><div>${m.map(x=>`<button data-build="${x}" class="${has(x)?'':'absent'}">${head(x,44)}${x}<small>${has(x)?chain(x)+' 鏈'+(hasSign(x)?'・專武'+(refOf(signOf(x))>1?'精 '+refOf(signOf(x)):''):''):'缺少'}</small></button>`).join('')}</div>${r.tag?'<p class="ptTag">'+r.tag+'</p>':''}<small class="dpsLine">${dpsText(m)}</small>${miss.length?'':`<small class="mtWhy">${powerWhy(m)}</small>`}${alt.length?'<small>同一格可改用 '+alt.join('、')+'，請重新核對打法。</small>':''}<div class="lx-row"><span>${miss.length?'缺 '+miss.length+' 位':'可組成 ✓'}</span>${btn('squad',r.id,matching(m)?'去練 →':'看連招 →')}</div></div>`
}
function match(){
 return `<p>這裡的 ${axRows().length} 隊都有整理好的軸，點「去練」就能跟著打。DPS 是每秒傷害，好上手和穩定滿分都是 10 分。你有 ${roster.filter(has).length} 位角色。</p><div class="lx-row">${select('lx-mf','條件',['全部','現在能組','只差一位','抽誰能組隊'],mf)}
 ${select('lx-find','包含隊員',[['','不限'],...roster],needle)}${tab('bag','改角色庫 →')}</div>
 <div id="lx-matches">${matches()}</div>`
}
function matches(){
 if(!roster.some(has)&&!needle&&mf!=='抽誰能組隊')return `<div class="lx-card lx-start"><h2>先勾選你有的角色，或在上面選一位</h2><p>選一位角色可以直接看推薦隊伍。勾好你有的角色後，這裡會列出你現在就能組的隊伍、只差一位的隊伍，以及抽誰最有幫助。</p><div class="lx-row">${tab('bag','去勾選角色 →')}<a class="lx-btn" href="#teams">先看全部打法 →</a></div></div>`
 if(needle&&mf!=='抽誰能組隊')return heroTeams()+list_()
 return list_()
}
// 選定角色時，先列官方推薦的隊友，再列完整隊伍
function heroTeams(){
 const o=O[needle];if(!o||!o.team.length)return `<div class="lx-card"><h2>${esc(needle)}</h2><p>官方攻略站還沒有這位的隊友建議，下面只列出已整理的隊伍。</p></div>`
 return `<div class="lx-card"><div class="lx-row">${head(needle)}<h2>${esc(needle)} 的推薦隊友</h2>${btn('build',needle,'怎麼配裝 →')}</div>${o.team.map((g,i)=>`<div class="lx-row lx-mates"><small>隊友 ${i+1}</small>${mateOrder(needle,g).map(x=>btn('find',x,head(x,32)+'<small>'+esc(x)+(has(x)?' ✓':'')+'</small>')).join('<span>或</span>')}</div>`).join('')}<small>${guideLink(o.url,'庫洛官方攻略站')}；✓ 是你有的。點隊友可看他的推薦隊伍。</small></div>`
}
function list_(){
 const ax=axRows();let all=ax.map(r=>({...r,miss:r.m.filter(x=>!has(x)),v:hasVideo(r.m),pw:power(r.m)})).filter(r=>!withFilm||r.v).sort((a,b)=>a.miss.length-b.miss.length||b.pw-a.pw)
 const top=needle&&bestFor(needle,ax),options=all.filter(r=>!needle||r.m.includes(needle)).map(r=>top&&r.id===top.id?{...r,tag:'最適合'}:r).sort((a,b)=>!!b.tag-!!a.tag),ready=options.filter(r=>r.miss.length===0)
 let list=options,tip=needle?'第一隊最適合'+esc(needle)+'。其他的，你能組的排前面。':'能組的排前面，再依隊伍 DPS 和你的鏈數、專武排序。'
 if(mf==='只差一位')list=options.filter(r=>r.miss.length===1)
 else if(mf==='現在能組')list=ready
 else if(mf==='抽誰能組隊'){
  const nowT=Date.now(),cur=new Set(poolPhases.filter(q=>nowT>=Date.parse(q.from)&&nowT<=Date.parse(q.to)).flatMap(q=>q.r.map(y=>y[0])))
  const picks=roster.filter(x=>!has(x)&&!FOUR.includes(x)&&!STD_LIST.includes(x)&&!x.startsWith('漂泊者')).map(x=>[x,options.filter(r=>r.miss.length===1&&r.miss[0]===x)]).filter(z=>z[1].length).sort((a,b)=>cur.has(b[0])-cur.has(a[0])||b[1][0].pw-a[1][0].pw||b[1].length-a[1].length)
  let gap=worstGap({...plan,mode:'char',cHave:0,cWant:1,useChain:false})
  return `<div class="lx-card"><h2>補一位限定五星</h2>依抽卡規劃的星聲、墊抽與保底，抽到一隻最多還差 <b>${num(gap.gap)} 星聲</b>。<a href="#plan">調整資源 →</a><p>排序看抽到後能組出多強的隊伍（以 0 鏈計，你現有隊友的鏈數和專武也會算進去）。</p></div>`+pullList(picks,[...cur].filter(x=>CH[x]&&!has(x)&&!FOUR.includes(x)),ax)
 }
 return (!needle&&(mf==='全部'||mf==='現在能組')?best_(ready):'')+`<p class="lx-line">${tip}　共 ${list.length} 組</p>`+(list.length?'<div class="lx-list">'+list.slice(0,take).map(squad).join('')+'</div>':empty('還沒有符合的隊伍，請先勾選已持有角色或放寬篩選。'))+(list.length>take?btn('more','match','再看 18 組'):'')
}
function narrow(id,s){let el=$(id);if(el)el.innerHTML=s}
root.addEventListener('input',e=>{
 let b=e.target,d=b.dataset
 if(b.id==='lx-aq'){armQ=b.value;armOne='';const am=$('lx-am');if(am)am.checked=mineOnly();narrow('lx-arms',armCards())}
 if(b.id==='lx-bq'){bagFilter=b.value;narrow('lx-bags',bagItems())}
 if(d.pstat){const x=d.ph;p.panels[x]={...obj(p.panels[x]),[d.pstat]:clamp(b.value,999999)};save();b.closest('.pnRow').querySelector('.pnName span').innerHTML=pnState(x);return}
 if(d.stat){let v=clamp(b.value,999999);p.panels[n]={...obj(p.panels[n]),[d.stat]:v};save();b.nextElementSibling.innerHTML=rowStatus(v,statTargets(O[n],H[n])[d.stat],d.stat)}
})
root.addEventListener('change',e=>{
 let b=e.target,d=b.dataset,v=b.value,id=b.id
 if(d.chain){mark(d.chain+' 改成 '+v+' 鏈');p.owned[d.chain]=clamp(v,6);later();redraw(d.chain,'[data-chain]');return}
 if(d.ref){const x=d.ref;mark(x+' 專武改成'+(+v?'精 '+v:'沒有'));setSig(x,+v);later();redraw(x,'[data-ref]');return}
 if(d.wref){mark(d.wref+' 精 '+v);setRef(d.wref,+v);later();redraw(d.wref,'[data-wref]');return}
 if(id==='lx-setc'||id==='lx-setr'){if(id==='lx-setc')setC=+v;else setR=+v;render();$(id)?.focus({preventScroll:true});return}
 if(id==='lx-hero'){n=v;picked=true}
 else if(id==='lx-bag')bagType=v
 else if(id==='lx-mf'){mf=v;take=18}
 else if(id==='lx-find'){needle=v;take=18}
 else if(id==='lx-film')withFilm=b.checked
 else if(id==='lx-am'){armMine=b.checked;armOne=''}
 else return
 render()
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.acct){$('data').showModal();$('t-acct').focus()}
 else if(d.lab){if(d.bagview)bagType=d.bagview;if($('directory').open)$('directory').close();if(d.lab==='arms')armOne='';if(d.mf){mf=d.mf;needle='';take=18}fromTeam=location.hash==='#teams';go(d.lab)}
 else if(d.build){n=d.build;picked=true;fromTeam=location.hash==='#teams';go('build')}
 else if(d.sig){const x=d.sig;mark(x+(sigOf(x)?' 取消專武':' 有專武'));setSig(x,sigOf(x)?0:setR||1);later();redraw(x,'[data-sig]')}
 else if(d.rankby){rankBy=d.rankby==='value'?'value':'power';render();root.querySelector('[data-rankby="'+rankBy+'"]')?.focus({preventScroll:true})}
 else if(d.bagver!==undefined){bagVer=d.bagver;render();root.querySelector('[data-bagver="'+bagVer+'"]')?.focus({preventScroll:true})}
 else if(d.bagfour){mark(verName()+'四星設 6 鏈');for(const x of roster)if(inVer(x)&&has(x)&&H[x]?.rar==='4★')p.owned[x]=6;save();render();notify('你有的'+(bagVer?' '+verName():'')+'四星都設成 6 鏈了')}
 else if(d.own){const x=d.own;mark((has(x)?'取消勾選 ':'勾選 ')+x);if(has(x))dropHero(x);else addHero(x);if(b.closest('#lx-bags')){later();redraw(x,'[data-own]')}else{save();render()}}
 else if(d.bagmode){p.flags.lack=d.bagmode==='lack';if(lack()&&!roster.some(has)){mark('全部當作有');giveAll()}save();render()}
 else if(d.bagall){mark(verName()+'全部設成 '+setName());const g=roster.filter(inVer);for(const x of g)setState(x,[setC,setR]);save();render();notify(`${verName()}${g.length} 位都設成 ${setName()} 了`)}
 else if(d.bagundo)rewind(true)
 else if(d.bagredo)rewind(false)
 else if(d.bagnone)ask(`取消${bagVer?' '+verName()+'版本':'全部'}角色和專武的勾選？按錯可以按「復原」。`).then(y=>{if(!y)return;mark(verName()+'全部取消');for(const x of roster)if(inVer(x)&&has(x))dropHero(x);save();render()})
 else if(d.alt){armOne=d.alt;armQ='';go('arms')}
 else if(d.altall){armOne='';render()}
 else if(d.arm){mark((owned(d.arm)?'取消 ':'有 ')+d.arm);p.arms[d.arm]=!owned(d.arm);const o=roster.find(x=>signOf(x)===d.arm);if(o&&!has(o)&&owned(d.arm))p.solo[o]=true;else if(o)delete p.solo[o];if(b.closest('#lx-bags')){later();redraw(d.arm,'[data-arm]');return}save();if(location.hash==='#workshop')render();else{$('labCrew').dataset.seq='';crew(true)}}
 else if(d.find||d.need){mf='全部';needle=d.find||d.need;take=18;go('match')}
 else if(d.more){take+=18;narrow('lx-matches',matches())}
 else if(d.own3){const m=d.own3.split('|');if(location.hash==='#teams')pickTeam(m);else{routeTeam={m};location.hash='teams'}}
 else if(d.squad!==undefined){routeTeam=teamRows[+d.squad];location.hash='teams'}
})
addEventListener('hashchange',enter)
window.WuLab={offRank,OFF_LOSS,openBuild:x=>{n=x;picked=true;go('build')},hasAxis,axRows,bestFor,mateOrder,effBy,effOf,effFree,clampNum:clamp,panelOf,panelText,panelGoal,soloOf,refOf:x=>refOf(signOf(x)),flush,dpsOf,dpsText,wan,leadOf,base,has,chain,hasSign,grow,synergy,roster,teamRows,baseName,hasVideo,squad,head,D,O,
 get p(){if(who!==accts.cur)data();return p},save,go:k=>go(k)}
if(typeof filterAxes==='function'&&document.getElementById('teamList')?.children.length)filterAxes()
enter()
})()

