(()=>{
'use strict'
const D=window.WuCatalog,H=D.heroes,W=D.weapons,A=D.ach,roster=CHARS.map(c=>c[0]),weps=Object.keys(W),root=$('lab'),T={build:'角色養成',bag:'我的角色庫',match:'配隊與抽取',mats:'材料計算',mob:'聲骸套裝',ach:'成就星聲',scan:'截圖健檢'},TIP={build:'選一位角色，照 1～5 步看技能、聲骸、武器、隊友怎麼配，再檢查面板夠不夠。',bag:'勾選你擁有的角色和武器，配隊和抽卡建議會用這份名單。',match:'用你擁有的角色找能組的隊伍，也能排深塔三隊、看抽誰最划算。',mats:'選角色和目標等級，算出還缺多少突破與技能材料。',mob:'查每個聲骸套裝的效果，以及哪些聲骸屬於這個套裝。',ach:'勾選完成的成就，計算還能領多少星聲。',scan:'上傳遊戲截圖，自動讀出聲骸或面板數值並評分。'}
const sv='https://mc.appfeng.com/',link=(p,t)=>guideLink(sv+p,t),entries=Object.entries,own=(o,k)=>!!o&&Object.hasOwn(o,k),obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},clamp=(n,max=99999999)=>Math.max(0,Math.min(max,+n||0)),head=(n,sz=43)=>iconOf(n)?`<img width="${sz}" height="${sz}" src="${iconOf(n)}" loading="lazy" alt="">`:'',option=(arr,v)=>arr.map((x,i)=>{let [k,t]=Array.isArray(x)?x:[x,x];return `<option value="${esc(k)}" ${String(v)===String(k)?'selected':''}>${esc(t)}</option>`}).join(''),select=(id,l,arr,v)=>`<label>${l}<select id="${id}">${option(arr,v)}</select></label>`,btn=(k,v,t,cl='')=>`<button class="lx-btn ${cl}" data-${k}="${esc(v)}">${t}</button>`,tab=(k,t=T[k])=>btn('lab',k,t,k===page?'hot':''),chips=(list)=>list.map(x=>`<span class="lx-tag">${esc(x)}</span>`).join(''),empty=t=>`<p class="lx-empty">${t}</p>`
let page='build',n='心',slot=0,who='',p,bagFilter='',bagType='全部',mf='全部',needle='',withFilm=false,query='',gear='',achView='全部',achQuery='',mobQuery='',mc='',ms='',mr='',take=18,selected='',lastTeam=[],fromTeam=false
const fields=['owned','arms','panels','items','track','levels','picked','eq','echoes','flags']
function data(){
 const db=store.get('workshop',{});const raw=validWorkshop(db,accts)?obj(db?.[accts.cur]):{};p={...raw};for(const key of fields)p[key]=obj(p[key]);who=accts.cur
}
function save(){
 if(who!==accts.cur){data();return false}
 let all=store.get('workshop',{});if(!validWorkshop(all,accts)){notify('舊進度格式異常，請先備份。');return false}all[who]=p
 if(!validWorkshop(all,accts)||!store.set('workshop',all)){notify('未能寫入，請先備份並檢查可用空間。');return false}
 return true
}
data()
const has=x=>own(p.owned,x),chain=x=>has(x)?clamp(p.owned[x],6):-1,owned=x=>p.arms[x]===true,acct=()=>esc(accts.list[accts.cur].name)
const src=n=>H[n]?link('avatar/'+H[n].id,'鳴潮助手 · '+n):''
const teamRows=[],keys=new Set()
recMaps.forEach((ls,i)=>ls.forEach(({m})=>{let key=guideKey(m);if(!keys.has(key)){keys.add(key);teamRows.push({m,i})}}))
for(let g of rotationBook)if(g.cf&&!keys.has(guideKey(g.members))){keys.add(guideKey(g.members));teamRows.push({m:g.members,i:-1})}
for(const [c,o] of entries(window.WuOfficial||{}))if(CH[c]&&o.team.length===2)for(const b of o.team[0])for(const z of o.team[1]){const m=[c,b,z];if(CH[b]&&CH[z]&&new Set(m.map(x=>x.startsWith('漂泊者')?'漂泊者':x)).size===3&&!keys.has(guideKey(m))){keys.add(guideKey(m));teamRows.push({m,i:-2})}}  // 官方攻略站推薦隊友
const hasVideo=m=>!!matching(m)?.cf
function pickHero(){return `<div class="lx-card lx-person">${head(n,68)}<div>${select('lx-hero','共鳴者',roster,n)}<div class="lx-line">${CH[n][2]} · ${CH[n][3]}　${has(n)?chain(n)+' 鏈':'未持有'}</div></div>${btn('own',n,has(n)?'已持有 ✓':'＋ 加入角色庫',has(n)?'hot':'')}${fromTeam?'<a href="#teams">回到打法 ↑</a>':''}</div>`}
function render(){
 if(who!==accts.cur)data()
 $('labTitle').textContent=T[page];$('labSub').textContent=TIP[page];document.title=T[page]+'｜鳴潮工具箱'
 $('labUser').innerHTML=`<a href="#tracker" title="在抽卡紀錄切換遊戲帳號">${acct()} ⇄</a>`
 $('labNav').innerHTML=Object.keys(T).map(k=>tab(k)).join('')
 root.innerHTML=({build,bag,match,mats,mob,ach,scan})[page]()
 if(page==='scan')showScan()
}
function go(k){
 if(!own(T,k))return
 page=k
 if(location.hash!=='#workshop')location.hash='workshop'
 else{render();scrollTo(0,0)}
}
function crew(){
 let names=!$('offPanel').hidden?offPicks:!$('recPanel').hidden&&!$('recNone').hidden?recPicks:currentGuide?.members
 if(!names?.length)names=team.slots.filter(Boolean)
 let label=names?.join('/')||''
 if($('labCrew').dataset.seq===label)return
 $('labCrew').dataset.seq=label;lastTeam=names?.slice()||[]
 $('labCrew').innerHTML=label?`<details class="lx-min"><summary>這隊怎麼配裝？　<span>${names.join(' · ')}</span></summary><div class="lx-list">${names.map(c=>{const h=H[c];const o=O[c];return `<div class="lx-card"><div class="lx-row">${head(c)}<strong>${c}</strong>${btn('build',c,'怎麼養 →')}</div>${o?`<p>${o.weapons.slice(0,2).map(a=>a[0]).join(' 或 ')}</p><small>${o.main.echo} ＋ ${o.main.sets.join('、')}<br>${mainLine(o)}</small>`:h?`<p>${h.weapons.slice(0,2).map(a=>a[0]).join(' 或 ')||h.parts.join('、')}</p><small>${h.suits.join('、')}<br>${h.main.map(x=>x[0].replace('COST ','C')+' '+x[1]).join(' · ')}</small>`:'尚無配置'}</div>`}).join('')}</div></details>`:''
}
new MutationObserver(crew).observe($('guideShell'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})
function home(){
 $('labHome').innerHTML=`<div class="lx-row"><h2>養成與實戰</h2><small>${acct()} · 已持有 ${roster.filter(has).length} 位</small></div><div class="lx-home">${entries(T).map(([k,t],i)=>`<button data-lab="${k}"><span>${t}</span><small>${['技能、聲骸、武器怎麼配','勾選你有的角色','用手上角色找隊伍','升級還缺多少材料','查套裝效果','3.8 · '+A.filter(x=>p.track[x[0]]===2).length+'/26','上傳截圖自動評分'][i]}</small></button>`).join('')}</div>`
}
$('labMenu').innerHTML=entries(T).map(([k,t])=>`<button class="way" data-lab="${k}">${t}</button>`).join('')
$('v-teams').querySelector('.sub').insertAdjacentHTML('afterend','<div class="lab lx-row lx-short">'+tab('match','依持有角色配隊')+tab('bag','管理角色庫')+tab('build','養成攻略')+'</div>')
for(let [v,k,l] of [['characters','bag','我的角色庫'],['characters','build','角色養成與排行'],['weapons','mats','突破材料'],['echo-score','scan','貼圖評分與五件比較'],['echo-odds','mob','查聲骸與套裝'],['tierlist','bag','查看養成排行']]){
 $('v-'+v).querySelector('h1').insertAdjacentHTML('afterend',`<button class="lx-btn" data-lab="${k}">${l} ↗</button>`)
}
$('futureOutput').insertAdjacentHTML('beforebegin','<div class="lab" id="achSummary"></div>')
function pending(){return A.reduce((s,a)=>s+(p.track[a[0]]===1?a[2]:0),0)}
window.wuReward=()=>who===accts.cur&&p.flags.count===true?pending():0
function stars(){
 $('achSummary').innerHTML=`<div class="lx-line">3.8 成就 · 待領 ${pending()} 星聲 ${window.wuReward()?'（已列入預估）':''} ${tab('ach','設定')}</div>`
 refreshPlan()
}
window.wuChanged=()=>{if(who!==accts.cur){data();selected='';gear='';slot=0;scanDraft=null}home();stars();if(location.hash==='#workshop')render()}
let routeTeam=null
function enter(){
 if(location.hash==='#workshop')render()
 if(location.hash==='#home'||!location.hash){home();stars()}
 if(location.hash==='#teams'&&routeTeam){
 const {m,i}=routeTeam;routeTeam=null;axisBase=false;
 if(i===-2)window.offShow(m)
 else if(i>=0){$('recOnly').checked=false;$('recFind').value='';recMode(true);recIndex=i;$('recCard').value=String(recCards[i].id);recPicks=m.slice();recDraw()}
 else{let g=matching(m);recMode(false);axisFilter='cf';$('findGuide').value='';optionsFor(rotationBook.filter(x=>x.cf),g);drawGuide(g)}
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
const step=(i,t,tip)=>`<h2><span class="lx-no">${i}</span>${t}</h2><small class="lx-tip">${tip}</small>`
const mainLine=o=>[...new Set(o.main.main.map(([c,a])=>'C'+c+' '+a))].join(' · ')
const setLine=s=>s?`<b>${esc(s.echo)}</b><small>首位聲骸 · COST ${s.cost}</small><div class="lx-line">套裝　${s.sets.map(x=>btn('set',x,esc(x))).join(' ')}</div>`:''
function statTargets(o,h){
 if(o?.stats.length)return Object.fromEntries(o.stats.map(([k,v])=>[k==='暴擊'?'暴擊率':k,'建議 '+v]))
 return h&&Object.keys(h.stats).length?h.stats:Object.fromEntries(['攻擊力','暴擊率','暴擊傷害','共鳴效率'].map(x=>[x,'']))
}
function panel(no,stats,a,given){
 return `<div class="lx-card">${step(no,'面板有沒有達標','打開遊戲裡的角色屬性頁，把數字填進來就會顯示還差多少。共鳴效率請填含基礎 100% 的總值。')}
 ${entries(stats).map(([k,v],i)=>`<div class="lx-tr"><label for="lx-stat${i}">${k}<small>${esc(v)||'未提供'}</small></label><input id="lx-stat${i}" type="number" inputmode="decimal" step="any" min="0" max="999999" data-stat="${k}" placeholder="目前" value="${clamp(a[k])||''}"><span>${rowStatus(a[k],v,k)}</span></div>`).join('')}
 ${given?'':'<small>這位還沒有目標值，可以先記下自己的數值。</small>'}<p>${tab('scan','從截圖讀面板')}</p></div>`
}
function build(){
 let o=O[n],h=H[n],a=obj(p.panels[n])
 if(!o)return buildOld()
 let best=h?Math.max(100,...h.weapons.map(x=>parseFloat(x[2])||0)):100
 return pickHero()+overview()+`<div class="lx-grid"><div class="lx-card">${step(1,'技能先升什麼','照順序把技能等級升上去，排越前面對這位越重要。')}
 <ol class="lx-order">${o.skill.map(([t,k])=>`<li><b>${esc(t)}</b><small>${esc(k)}</small></li>`).join('')}</ol>
 <details><summary>基礎連招：照這個順序按</summary><p>${esc(o.combo)}</p></details>${tab('mats','算升級要的材料')}</div>
 <div class="lx-card">${step(2,'聲骸怎麼配','第一格放首位聲骸，五件湊同一個套裝；主屬性照下表，副屬性越前面越好。')}
 ${setLine(o.main)}${o.main.main.map(([c,k],i)=>pane('第 '+(i+1)+' 格',esc(k),'COST '+c)).join('')}
 <p><b>副屬性優先</b>　${esc(o.sub).replaceAll('&gt;',' › ')}</p>
 ${o.spare?`<details><summary>沒有首位聲骸時的替代</summary>${setLine(o.spare)}</details>`:''}${tab('scan','幫我的聲骸評分')}</div></div>
 <div class="lx-grid"><div class="lx-card">${step(3,'武器','越上面越適合；你標記擁有的會打 ✓。點武器名看突破材料。')}
 ${o.weapons.map(([w,st,k])=>`<div class="lx-row lx-wr">${head(w,36)}${W[w]?btn('weapon',w,esc(w)):'<b>'+esc(w)+'</b>'}<small>${st} 星${owned(w)?' · 已有 ✓':''}</small><span class="lx-tag">${k===1?'最推薦':'可替代'}</span></div>`).join('')}</div>
 <div class="lx-card">${step(4,'推薦隊友','每一格挑一位；同一格裡的角色可以互相替換。打 ✓ 的是你有的。')}
 ${o.team.map((g,i)=>`<div class="lx-line">隊友 ${i+1}</div><div class="lx-row lx-mates">${g.map(x=>btn('build',x,head(x,36)+'<small>'+esc(x)+(has(x)?' ✓':'')+'</small>')).join('<span>或</span>')}</div>`).join('')}
 <p>${btn('find',n,'用這位找能組的隊伍 →')}</p></div></div>
 ${panel(5,statTargets(o,h),a,o.stats.length)}
 ${h?`<details class="lx-min"><summary>其他參考　<span>鳴潮助手（Prydwen）的武器表現比較</span></summary><small>同一份攻略的相對表現，100% 是該表基準。</small>${h.weapons.map(([w,r,v])=>`<div class="lx-w"><div class="lx-row">${head(w,36)}${btn('weapon',w,w)}<small>${r}</small><b>${v||'—'}</b></div><div class="lx-bar"><i style="width:${(parseFloat(v)||0)*100/best}%"></i></div></div>`).join('')}<small>${src(n)}</small></details>`:''}
 <small>資料來源：${guideLink(o.url,'庫洛官方攻略站 · '+(o.by?'玩家「'+o.by+'」的攻略':'攻略'))}（2026/12/21 整理）。這裡只摘錄配置重點，詳細說明請看原文。</small>`
}
const pane=(k,t,v)=>`<div class="lx-tr"><span>${k}</span><strong>${t}</strong><span>${v}</span></div>`
function buildOld(){
 let h=H[n],a=obj(p.panels[n])
 if(!h)return pickHero()+empty('這位共鳴者還沒有可核對的配置，先加入角色庫，之後可再回來查看。')
 let stats=Object.keys(h.stats).length?h.stats:Object.fromEntries(['攻擊力','暴擊率','暴擊傷害','共鳴效率'].map(x=>[x,'']))
 let best=Math.max(100,...h.weapons.map(x=>parseFloat(x[2])||0))
 return pickHero()+overview()+`<div class="lx-grid"><div class="lx-card"><h2>技能先升什麼？</h2><div class="lx-line">${chips(h.tags)}</div><p>${formatSkill(h.skill)||'尚無順序資料'}</p>${tab('mats','算養成材料')} ${btn('find',n,'找這位的隊伍')}<h2>常見搭檔</h2><div class="lx-row">${[...new Set(teamRows.filter(t=>t.m.includes(n)).flatMap(t=>t.m).filter(x=>x!==n))].slice(0,4).map(x=>btn('build',x,head(x,36)+'<small>'+x+'</small>')).join('')||'尚無推薦隊友'}</div></div><div class="lx-card"><h2>聲骸與詞條</h2><p>${h.suits.map(s=>btn('set',s,s)).join(' ')}</p>${h.main.map(r=>pane(r[0],r[1],r[2])).join('')}<p>${formatSkill(h.sub)}</p>${tab('scan','幫這位評分')}</div></div>
 <div class="lx-grid"><div class="lx-card"><h2>武器怎麼選</h2><small>同一份攻略的相對表現。100% 是該表基準，輔助角色也可能比較增益或治療。點武器看材料。</small>
 ${h.weapons.map(([w,r,v])=>`<div class="lx-w"><div class="lx-row">${head(w,36)}${btn('weapon',w,w)}<small>${r} ${owned(w)?'· 已有':''}</small><b>${v||'—'}</b></div><div class="lx-bar"><i style="width:${(parseFloat(v)||0)*100/best}%"></i></div></div>`).join('')||h.parts.join('、')}</div>
 <div class="lx-card"><h2>面板健檢</h2><small>${Object.keys(h.stats).length?'用攻略範圍下限試算，留意戰前及套裝條件。共鳴效率請輸入含基礎 100% 的總值。':'尚無可核對的目標值，可以先記錄自己的數值。'}</small>
 ${entries(stats).map(([k,v],i)=>`<div class="lx-tr"><label for="lx-stat${i}">${k}<small>${esc(v)||'未提供'}</small></label><input id="lx-stat${i}" type="number" inputmode="decimal" step="any" min="0" max="999999" data-stat="${k}" placeholder="目前" value="${clamp(a[k])||''}"><span>${rowStatus(a[k],v,k)}</span></div>`).join('')}<p>${tab('scan','從截圖讀面板')}</p></div></div>
 <small>配置參考 ${src(n)} · 原站標註 Prydwen。推薦配置與實際影片配裝可能不同。</small>`
}
function bag(){
 let all=bagType==='武器'?weps:roster
 return `<div class="lx-row">${select('lx-bag','顯示',['全部','已持有','未持有','武器','養成排行'],bagType)}<label>搜尋<input id="lx-bq" value="${esc(bagFilter)}" placeholder="名字、武器類型或屬性"></label>${tab('match','看能組的隊伍')}</div>
 <p class="lx-line">已選 ${roster.filter(has).length} 位角色 · ${weps.filter(owned).length} 把武器。點頭像勾選持有，再選共鳴鏈。這份清單和抽卡機率的範例庫分開。</p>
 <div id="lx-bags">${bagItems()}</div>`
}
function bagItems(){
 const arms=bagType==='武器',rank=bagType==='養成排行',filter=x=>x.toLowerCase().includes(bagFilter.toLowerCase().trim())
 const list=(arms?weps:roster).filter(x=>filter(arms?x+W[x].type:CH[x].join(' '))&&(bagType==='已持有'?has(x):bagType==='未持有'?!has(x):true))
 const tile=x=>{let on=arms?owned(x):has(x);return `<div class="lx-unit ${on?'on':''}"><button aria-pressed="${on}" data-${arms?'arm':'own'}="${x}">${head(x,49)}<span>${on?'✓ ':''}${x}</span></button>
 ${arms?btn('weapon',x,W[x].type+' ↗'):on?`<select aria-label="${x}的共鳴鏈" data-chain="${x}">${option(Array.from({length:7},(_,k)=>[k,k+' 鏈']),chain(x))}</select>`:btn('build',x,CH[x][2]+' ↗')}</div>`}
 if(rank)return `<small>${link('tierList/value','鳴潮助手養成排行')} · Prydwen 參考，依泛用性、投入與定位分組。</small>`+['輸出','混合','輔助'].map(r=>'<h2>'+r+'</h2>'+[...new Set(Object.values(D.tier).flat().map(t=>t[1]))].sort().map(l=>{let ns=list.filter(x=>D.tier[x]?.some(t=>t[0]===r&&t[1]===l));return ns.length?`<div class="lx-line"><b>${l}</b> ${ns.map(x=>btn('build',x,x,has(x)?'hot':'')).join(' ')}</div>`:''}).join('')).join('')
 return list.length?'<div class="lx-bag">'+list.map(tile).join('')+'</div>':empty('沒有符合的項目。')
}

const baseName=x=>x.startsWith('漂泊者')?'漂泊者':x
function tower(list){
 let best=[],ans=false
 const pick=(start,used,now)=>{
  if(now.length>best.length)best=now
  if(now.length===3)return true
  for(let j=start;j<list.length;j++){
   let row=list[j],names=row.m.map(baseName)
   if(names.some(x=>used.has(x)))continue
   if(pick(j+1,new Set([...used,...names]),now.concat(row)))return true
  }
  return false
 }
 pick(0,new Set(),[])
 return best
}
function squad(r){
 const {m,miss}=r
 const alt=miss.length===1&&r.i>=0?recCards[r.i].slots[m.indexOf(miss[0])].filter(x=>has(x)&&recMatch(recCards[r.i],m.map(y=>y===miss[0]?x:y))):[]
 return `<div class="lx-card lx-party"><div>${m.map(x=>`<button data-build="${x}" class="${has(x)?'':'absent'}">${head(x,44)}${x}<small>${has(x)?chain(x)+' 鏈':'缺少'}</small></button>`).join('')}</div>${alt.length?'<small>同一格可改用 '+alt.join('、')+'，請重新核對打法。</small>':''}<div class="lx-row"><span>${miss.length?'缺 '+miss.length+' 位':'可組成 ✓'}</span>${btn('squad',r.id,hasVideo(m)?'看原片軸 →':axes[guideKey(m)]?'看我的軸 →':r.i===-2?'看官方推薦 →':'看隊員手法 →')}</div></div>`
}
function match(){
 return `<p>比對 ${teamRows.length} 種三人組合，已有 ${roster.filter(has).length} 位。${tab('bag','編輯角色庫')}</p><div class="lx-row">${select('lx-mf','條件',['全部','現在能組','只差一位','深塔三隊','抽誰能組隊'],mf)}
 ${select('lx-find','包含隊員',[['','不限'],...roster],needle)}<label class="lx-check"><input type="checkbox" id="lx-film" ${withFilm?'checked':''}> 只看長風 ei 影片軸</label></div>
 <div id="lx-matches">${matches()}</div>`
}
function matches(){
 let all=teamRows.map((r,id)=>({...r,id,miss:r.m.filter(x=>!has(x)),v:hasVideo(r.m)})).filter(r=>!withFilm||r.v).sort((a,b)=>a.miss.length-b.miss.length||b.v-a.v)
 const options=all.filter(r=>!needle||r.m.includes(needle)),ready=options.filter(r=>r.miss.length===0)
 let list=options,tip='符合條件的隊伍會先列出有原片軸的組合。'
 if(mf==='深塔三隊'){
   let group=all.filter(r=>!r.miss.length)
   if(!needle)list=tower(group)
   else {list=[];for(let r of ready){let t=[r,...tower(group.filter(a=>!a.m.some(x=>r.m.map(baseName).includes(baseName(x))))).slice(0,2)];if(t.length>list.length)list=t;if(list.length===3)break}}
   tip='目前能排 '+list.length+' 隊。三隊不共用角色，漂泊者各屬性視為同一人。未計算樓層增益、疲勞與輸出。'
 }else if(mf==='只差一位')list=options.filter(r=>r.miss.length===1)
 else if(mf==='現在能組')list=ready
 else if(mf==='抽誰能組隊'){
  const picks=roster.filter(x=>!has(x)&&!FOUR.includes(x)&&!STD_LIST.includes(x)&&!x.startsWith('漂泊者')).map(x=>[x,options.filter(r=>r.miss.length===1&&r.miss[0]===x)]).filter(z=>z[1].length).sort((a,b)=>b[1].length-a[1].length)
  let gap=worstGap({...plan,mode:'char',cHave:0,cWant:1,useChain:false})
  return `<div class="lx-card"><h2>補一位限定五星</h2>依首頁的星聲、墊抽與保底，抽到一隻最多還差 <b>${num(gap.gap)} 星聲</b>。<a href="#home">調整資源 ↗</a><p>依能新增的三人組合數排序，含替代隊員。請先核對當期卡池。</p></div>`+(picks.map(([x,rows])=>`<div class="lx-card"><div class="lx-row">${head(x)}<h2>${x}</h2><b>＋${rows.length} 組</b>${btn('need',x,'看隊伍')}</div><p>${rows[0].m.join(' ＋ ')}　·　${rows.filter(r=>r.v).length} 組有原片軸</p><small>參考武器　${H[x]?.weapons.slice(0,3).map(a=>a[0]+(owned(a[0])?' ✓':'')).join('、')||'待補'}</small></div>`).join('')||empty('還沒有只差一位限定五星的隊伍。先標記手上的角色，或移除篩選條件。'))
 }
 return `<p class="lx-line">${tip}　共 ${list.length} 組</p>`+(list.length?'<div class="lx-list">'+list.slice(0,take).map(squad).join('')+'</div>':empty('還沒有符合的隊伍，請先勾選已持有角色或放寬篩選。'))+(list.length>take?btn('more','match','再看 18 組'):'')
}
// ===== 養成材料（數值見 mats.js：遊戲 4.0.6 版資料表）=====
const M=window.WuMats||null,MI=i=>M.items[i],CAPS=[20,40,50,60,70,80]
const states=max=>{const s=[[1,0]];CAPS.filter(c=>c<max).forEach((c,k)=>s.push([c,k],[c,k+1]));s.push([max,CAPS.filter(c=>c<max).length]);return s}
const capOf=(r,max)=>CAPS[r]&&CAPS[r]<max?CAPS[r]:max
const stLabel=(s,max)=>s.map(([lv,r])=>`Lv.${lv} / ${capOf(r,max)}`)
const bagOf=k=>clamp(p.items[k])
const wepMax=q=>q>=3?90:70,wRate=()=>M.weapExpItems[0][2]/M.weapExpItems[0][1]
function matPlan(name,o={}){
 // o: s0,s1 角色狀態；wep,w0,w1 武器；a[5],b[5] 技能；i0,i1 固有；n0,n1 屬性節點
 const c=M.chars[name];if(!c)return null
 const [com,boss,spec,forge,skc,wk,rover]=c,need={},add=(i,v)=>{if(v>0)need[i]=(need[i]||0)+v}
 const out={role:{},weapon:{},skill:{},credit:{role:0,roleExp:0,weapon:0,weaponExp:0,skill:0},exp:{role:0,weapon:0}}
 const put=(sec,i,v)=>{if(v>0){out[sec][i]=(out[sec][i]||0)+v;add(i,v)}}
 const rs=states(90),[l0,r0]=rs[o.s0],[l1,r1]=rs[Math.max(o.s0,o.s1)]
 for(let r=r0;r<r1;r++){const [cr,ct,cn,b,s]=M.asc[r];out.credit.role+=cr;put('role',com[ct],cn);put('role',boss,b&&(rover?1:b));put('role',spec,s)}
 for(let lv=l0+1;lv<=l1;lv++)out.exp.role+=M.roleExp[lv-2]
 const sk=(t)=>{const [ft,fn,ct,cn,w,cr]=t;if(ft>=0)put('skill',forge[ft],fn);if(ct>=0)put('skill',skc[ct],cn);put('skill',wk,w);out.credit.skill+=cr}
 for(let k=0;k<5;k++)for(let lv=(o.a[k]||1)+1;lv<=Math.max(o.a[k]||1,o.b[k]||1);lv++)sk(M.skill[lv-2])
 for(let k=o.i0;k<o.i1;k++)sk(M.inh[k])
 for(let k=o.n0;k<o.n1;k++)sk(M.nodes[k])
 const W_=o.wep&&M.weapons[o.wep]
 if(W_){
  const [q,wc,wf]=W_,ws=states(wepMax(q)),[v0,x0]=ws[o.w0],[v1,x1]=ws[Math.max(o.w0,o.w1)]
  for(let r=x0;r<x1;r++){const [cap,cr,ct,cn,ft,fn]=M.weapAsc[q][r];out.credit.weapon+=cr;if(ct>=0)put('weapon',wc[ct],cn);if(ft>=0)put('weapon',wf[ft],fn)}
  for(let lv=v0;lv<v1;lv++)out.exp.weapon+=M.weapExp[q][lv-1]
 }
 out.need=need;return out
}
// 經驗材料：先用掉背包裡較低階的，再用最高階補足（與遊戲培養計畫相同的順序）
function potions(exp,list,perExp,useBag){
 let rem=exp;const rows=list.map(([i,e,c],k)=>{
  const have=useBag?bagOf(MI(i)[0]):0,top=k===list.length-1
  const use=rem<=0?0:top?Math.ceil(rem/e):Math.min(have,Math.floor(rem/e))
  rem-=use*e;return [i,use]})
 // 貝幣按實際需要的經驗計算（角色每點 0.35、武器每點 0.4），不因最後一瓶的溢出而多算
 return {rows,credit:Math.round(exp*perExp)}
}
function levelOpts(){
 const l=obj(p.levels[n]),rs=states(90)
 const pick=(k,def,max)=>l[k]==null?def:Math.min(max,clamp(l[k]))
 let s0=l.s0==null&&l.start!=null?(clamp(l.start,6)?2*clamp(l.start,6):0):pick('s0',0,13)
 let s1=l.s1==null&&l.end!=null?(clamp(l.end,6)>=6?13:2*clamp(l.end,6)):pick('s1',13,13)
 const w=weaponFor(),wq=w&&M.weapons[w]?M.weapons[w][0]:5,wl=states(wepMax(wq)).length-1
 const a=[0,1,2,3,4].map(k=>Math.min(10,Math.max(1,clamp(l['a'+k])||1)))
 const b=[0,1,2,3,4].map(k=>Math.max(a[k],l['b'+k]==null?10:Math.min(10,clamp(l['b'+k])||1)))
 const i0=pick('i0',0,2),n0=pick('n0',0,8)
 return {s0,s1:Math.max(s0,s1),wep:w,w0:pick('w0',0,wl),w1:Math.max(pick('w0',0,wl),pick('w1',wl,wl)),a,b,i0,i1:Math.max(i0,pick('i1',2,2)),n0,n1:Math.max(n0,pick('n1',8,8))}
}
function weaponFor(){
 const allowed=weps.filter(x=>W[x].type===CH[n][3]&&M.weapons[x]&&M.weapons[x][0]>=3)
 const rec=(O[n]?.weapons||[]).map(x=>x[0]).concat(H[n]?.weapons.map(t=>t[0])||[]).find(x=>allowed.includes(x))
 return allowed.includes(gear)?gear:allowed.includes(p.picked[n])?p.picked[n]:rec||allowed[0]
}
const chip=(i,need,useBag=true)=>{const [nm,q]=MI(i),have=bagOf(nm),short=useBag&&have<need
 return `<span class="lx-mat q${q}" title="${esc(nm)}"><b>${esc(nm)}</b><i>${useBag?`<em class="${short?'lack':''}">${num(have)}</em>/`:'×'}${num(need)}</i></span>`}
const coin=(v,useBag)=>`<span class="lx-mat q3 lx-coin"><b>貝幣</b><i>${useBag?`<em class="${bagOf('貝幣')<v?'lack':''}">${num(bagOf('貝幣'))}</em>/`:'×'}${num(v)}</i></span>`
const mrow=(label,html)=>html?`<div class="lx-mrow"><span>${label}</span><div>${html}</div></div>`:''
function sectionRows(plan,sec,useBag){
 const c=M.chars[n],part=plan[sec],ids=Object.keys(part).map(Number),pick=list=>list.filter(i=>ids.includes(i)).map(i=>chip(i,part[i],useBag)).join('')
 const w=plan.wep&&M.weapons[plan.wep]
 if(sec==='role')return mrow('突破材料（首領）',pick([c[1]]))+mrow('突破材料（採集）',pick([c[2]]))+mrow('敵人掉落素材',pick(c[0]))
 if(sec==='skill')return mrow('凝素領域素材',pick(c[3]))+mrow('敵人掉落素材',pick(c[4]))+mrow('技能升級材料（週本）',pick([c[5]]))
 if(sec==='weapon'&&w)return mrow('凝素領域素材',pick(w[2]))+mrow('敵人掉落素材',pick(w[1]))
 return ''
}
function expRow(label,exp,list,per,useBag){
 if(!exp)return {html:'',credit:0,rows:[]}
 const pt=potions(exp,list,per,useBag)
 return {html:mrow(label+`<small>${num(exp)} 經驗</small>`,pt.rows.filter(([,u])=>u>0||useBag&&bagOf(MI(pt.rows[0][0])[0])).map(([i,u])=>chip(i,u,useBag)).join('')),credit:pt.credit,rows:pt.rows}
}
function fullPlan(name,wep){return matPlan(name,{s0:0,s1:13,wep,w0:0,w1:13,a:[1,1,1,1,1],b:[10,10,10,10,10],i0:0,i1:2,n0:0,n1:8})}
function overview(fold){
 if(!M||!M.chars[n])return ''
 const w=weaponFor(),pl=fullPlan(n,w);pl.wep=w
 const re=expRow('共鳴者經驗',pl.exp.role,M.roleExpItems,M.roleCredit,false),we=expRow('武器經驗',pl.exp.weapon,M.weapExpItems,wRate(),false)
 const cr={role:pl.credit.role+re.credit,skill:pl.credit.skill,weapon:pl.credit.weapon+we.credit},tot=cr.role+cr.skill+cr.weapon
 const box=(t,sub,body,c)=>`<div class="lx-mbox"><h3>${t}<small>${sub}</small></h3>${body}${mrow('貝幣',coin(c,false))}</div>`
 const head_=fold?`<details class="lx-min lx-overview"><summary>養成素材一覽　<span>全部養成滿共需 ${num(tot)} 貝幣</span></summary>`:`<div class="lx-card lx-overview"><h2>養成素材一覽<small>角色 1→90、技能全滿、武器 1→90 的完整用量</small></h2>`
 return head_+`
 <div class="lx-mgrid">${box('角色','等級 1→90 與 6 次突破',re.html+sectionRows(pl,'role',false),cr.role)}
 ${box('技能','5 項技能 1→10、2 個固有技能、8 個屬性加成',sectionRows(pl,'skill',false),cr.skill)}
 ${w?box('武器 · '+esc(w),M.weapons[w][0]+' 星 · 等級 1→90 與 6 次突破',we.html+sectionRows(pl,'weapon',false),cr.weapon):''}</div>
 <p class="lx-total">合計貝幣 <b>${num(tot)}</b><span>角色 ${num(cr.role)}（突破 ${num(pl.credit.role)}＋升級 ${num(re.credit)}）· 技能 ${num(cr.skill)}${w?` · 武器 ${num(cr.weapon)}（突破 ${num(pl.credit.weapon)}＋升級 ${num(we.credit)}）`:''}</span></p>
 ${fold?'':`<div class="lx-row">${tab('mats','依我的進度和背包計算還缺多少 →')}</div>`}${matSource()}${fold?'</details>':'</div>'}`
}
const matSource=()=>`<small>數量依遊戲 4.0 版資料表計算（角色突破、技能、屬性加成、武器突破與升級經驗），名稱用官方繁中；升級貝幣比例與各攻略站公開總量相符，例如${guideLink('https://www.enjoygm.com/zh-TW/blog/wuthering-waves/hsin-materials','心月狐全養成 4,460,260 貝幣')}。</small>`
function mats(){
 if(!M||!M.chars[n])return pickHero()+empty('這位共鳴者的養成材料還沒收錄。')
 const o=levelOpts(),pl=matPlan(n,o),c=M.chars[n],w=o.wep;pl.wep=w
 const rs=stLabel(states(90),90),wq=w?M.weapons[w][0]:5,ws=stLabel(states(wepMax(wq)),wepMax(wq))
 const opts=a=>a.map((t,i)=>[i,t]),lv=Array.from({length:10},(_,x)=>x+1)
 const re=expRow('共鳴者經驗材料',pl.exp.role,M.roleExpItems,M.roleCredit,true),we=expRow('武器經驗材料',pl.exp.weapon,M.weapExpItems,wRate(),true)
 const allowed=weps.filter(x=>W[x].type===CH[n][3]&&M.weapons[x]&&M.weapons[x][0]>=3)
 const cr={role:pl.credit.role+re.credit,skill:pl.credit.skill,weapon:pl.credit.weapon+we.credit},tot=cr.role+cr.skill+cr.weapon
 const skRows=M.skillTypes.map((t,k)=>`<div class="lx-tr"><span>${t}<small>${esc(c[7][k])}</small></span>${select('lv-a'+k,'目前',lv,o.a[k])}${select('lv-b'+k,'目標',lv,o.b[k])}</div>`).join('')
 const sec=(t,tip,sel,body,c)=>`<div class="lx-card lx-plan"><h2>${t}</h2><small class="lx-tip">${tip}</small>${sel}<div class="lx-mlist">${body||'<p class="lx-line">已達目標，不需要材料。</p>'}${c?mrow('貝幣',coin(c,true)):''}</div></div>`
 // 背包：列出這次需要的每一種材料（同名材料跨角色共用）
 const expIds=[...M.roleExpItems.filter(()=>pl.exp.role),...M.weapExpItems.filter(()=>pl.exp.weapon)].map(x=>x[0])
 const bagIds=[...new Set([...expIds,...Object.keys(pl.need).map(Number)])]
 const need=i=>pl.need[i]||(re.rows.concat(we.rows).filter(([x])=>x===i).reduce((s,[,u])=>s+u,0))
 const lack=bagIds.filter(i=>bagOf(MI(i)[0])<need(i)).length+(bagOf('貝幣')<tot?1:0)
 const bag=bagIds.map(i=>{const [nm,q]=MI(i),v=need(i),h=bagOf(nm);return `<div class="lx-tr lx-bag q${q}"><span>${esc(nm)}<small>需要 ${num(v)}</small></span><input aria-label="已持有 ${esc(nm)}" placeholder="已持有" type="number" min="0" data-qty="${v}" data-item="${esc(nm)}" data-re="1" value="${h||''}"><b>${h>=v?'已備齊':'缺 '+num(v-h)}</b></div>`}).join('')
 const sets=O[n]?.main
 return pickHero()+overview(true)+`<div class="lx-grid">
 ${sec('角色','選目前和目標等級；「Lv.40 / 50」代表 40 級、已突破到上限 50。',`<div class="lx-row">${select('lv-s0','目前',opts(rs),o.s0)}${select('lv-s1','目標',opts(rs),o.s1)}</div>`,re.html+sectionRows(pl,'role',true),cr.role)}
 ${sec('武器','同類型武器都能選；經驗材料會先用掉背包裡較低階的。',`<div class="lx-row">${select('lx-w','武器',allowed.map(k=>[k,k+' · '+M.weapons[k][0]+'★'+(owned(k)?' ✓':'')]),w)}</div><div class="lx-row">${select('lv-w0','目前',opts(ws),o.w0)}${select('lv-w1','目標',opts(ws),o.w1)}</div>`,we.html+sectionRows(pl,'weapon',true),cr.weapon)}</div>
 <div class="lx-grid">${sec('技能','含共鳴回路的固有技能與屬性加成；週本材料每週可領 3 次。',skRows+`<div class="lx-tr"><span>固有技能<small>${esc(c[8].join('、'))}</small></span>${select('lv-i0','已解鎖',[0,1,2],o.i0)}${select('lv-i1','目標',[0,1,2],o.i1)}</div><div class="lx-tr"><span>屬性加成<small>共 8 個節點（前 4 個較便宜）</small></span>${select('lv-n0','已點',Array.from({length:9},(_,x)=>x),o.n0)}${select('lv-n1','目標',Array.from({length:9},(_,x)=>x),o.n1)}</div>`,sectionRows(pl,'skill',true),cr.skill)}
 <div class="lx-card lx-plan"><h2>聲骸</h2>${sets?`<div class="lx-mrow"><span>推薦套裝</span><div>${sets.sets.map(s=>`<span class="lx-tag">${esc(s)}</span>`).join(' ')}</div></div><div class="lx-mrow"><span>首位聲骸</span><div><b>${esc(sets.echo)}</b></div></div>`:'<p class="lx-line">尚無推薦配置。</p>'}<p>${tab('build','看完整配裝')}</p>
 <h2>還缺多少？</h2><p class="lx-total">合計貝幣 <b>${num(tot)}</b><span>${lack?'還有 '+lack+' 項不足':'全部備齊'}</span></p>
 <small class="lx-tip">輸入背包數量（同名材料各角色共用）。經驗材料改數量後，會重新分配要用哪幾階。</small>
 <div class="lx-tr lx-bag q3"><span>貝幣<small>需要 ${num(tot)}</small></span><input aria-label="已持有 貝幣" placeholder="已持有" type="number" min="0" data-qty="${tot}" data-item="貝幣" data-re="1" value="${bagOf('貝幣')||''}"><b>${bagOf('貝幣')>=tot?'已備齊':'缺 '+num(tot-bagOf('貝幣'))}</b></div>${bag}</div></div>
 ${matSource()}<small>估計：遊戲內的培養計畫會依突破階段分段使用經驗材料，最高階的數量可能比這裡多 1～2 個。</small>`
}

// 聲骸套裝（只列合鳴套裝，不列怪物）：順序照遊戲內【合鳴圖鑑】預設排序（新→舊）；版本依官方版本更新公告。資料裡出現、清單尚未收錄的新套裝一律排在最上面。
const SONATA=[['3.7',['茜染懷想之花','鏡影流電之瞬','銜夢照世之心']],['3.5',['冥途夜行之燈','清邪蕩煞之心','羽落空塵之歌']],['3.4',['碎夢亡鬼之魘']],['3.3',['剪心輯夢之影','雪落無聲之願']],['3.1',['聽喚語義之願','斑駁粉飾之沫','長路啟航之星']],['3.0',['流金溯真之式','星構尋輝之環','逆光躍彩之約']],['2.8',['命理崩毀之弦']],['2.7',['焚羽獵魔之影']],['2.6',['息界同調之律','榮鬥鑄鋒之冠']],['2.5',['失序彼岸之夢']],['2.4',['奔狼燎原之焰','願戴榮光之旅']],['2.3',['流雲逝盡之空']],['2.0',['無懼浪濤之勇','高天共奏之曲','幽夜隱匿之帷','此間永駐之光','凌冽決斷之心']],['1.0',['不絕餘音','輕雲出月','隱世回光','沉日劫明','浮星祛暗','嘯谷長風','徹空冥雷','熔山裂谷','凝夜白霜']]]
const PIECES={'碎夢亡鬼之魘':'1 件套','命理崩毀之弦':'3 件套','焚羽獵魔之影':'3 件套','榮鬥鑄鋒之冠':'3 件套','息界同調之律':'3 件套','失序彼岸之夢':'3 件套'}
const sonataList=()=>{const known=new Set(D.mob.flatMap(x=>x.sets)),out=SONATA.flatMap(([v,a])=>a.map(n=>({n,v})));const fresh=[...known].filter(n=>!out.some(x=>x.n===n)).map(n=>({n,v:''}));return [...fresh,...out]}
const sonataFans=n=>roster.filter(h=>H[h]&&(H[h].suits||[]).includes(n))
function mob(){
 return `<div class="lx-row"><label>套裝或角色<input id="lx-mq" value="${esc(mobQuery)}" placeholder="例如 輕雲、守岸人"></label>${select('lx-set','合鳴套裝',[['','全部'],...sonataList().map(x=>x.n)],ms)}</div><div id="lx-mobs">${mobs()}</div>`
}
function mobs(){
 const all=sonataList(),q=mobQuery.trim(),rows=all.filter(x=>(!ms||x.n===ms)&&(!q||(x.n+sonataFans(x.n).join(' ')).includes(q)))
 return `<p class="lx-line">${rows.length} / ${all.length} 套合鳴 · 照遊戲內合鳴圖鑑順序（新→舊）· ${link('echo','套裝效果')}</p><div class="lx-list">${rows.slice(0,take).map(x=>{const fans=sonataFans(x.n);return `<div class="lx-card"><div class="lx-row"><b>${esc(x.n)}</b><span class="lx-tag">${x.v?x.v+' 版本':'最新'}</span></div>${PIECES[x.n]?`<p>${PIECES[x.n]}</p>`:''}<p>${fans.length?'推薦角色：'+fans.map(h=>`<button class="lx-link" data-build="${esc(h)}">${esc(h)}</button>`).join('、'):'目前沒有角色以此為推薦套裝'}</p></div>`}).join('')}</div>${rows.length>take?btn('more','mob','再看 18 套'):rows.length?'':empty('請試其他關鍵字或清除篩選。')}`
}
function ach(){
 let done=A.filter(x=>p.track[x[0]]===2),paid=done.reduce((s,a)=>s+a[2],0)
 return `<div class="lx-card"><div class="lx-row"><h2>3.8　已領 ${done.length} / ${A.length}</h2><b>${paid} / 170 星聲</b></div><div class="lx-bar"><i style="width:${paid/1.7}%"></i></div><p>未完成 ${170-paid-pending()}　·　待領 ${pending()} 星聲</p><label class="lx-check"><input id="lx-future" type="checkbox" ${p.flags.count===true?'checked':''}>將待領星聲算進首頁預期收入</label><small>改成已領後會移出預估，不會變更你的現有星聲。部分成就有活動期限。${link('achievement?v=3.8','3.8 成就來源')}</small></div><div class="lx-row">${select('lx-af','篩選',['全部','未完成','待領','已領','隱藏'],achView)}<label>搜尋<input id="lx-aq" value="${esc(achQuery)}" placeholder="成就或達成條件"></label><a href="#home">查保底缺口 ↗</a></div><div id="lx-achlist">${achRows()}</div>`
}
function achRows(){return A.filter(([i,t,v,g,h,c])=>(achView==='全部'||achView==='隱藏'&&h||['未完成','待領','已領'][p.track[i]||0]===achView)&&(t+g+c).includes(achQuery.trim())).map(([i,t,v,g,h,c])=>`<div class="lx-ach"><b>✦ ${v}</b><div><strong>${t}</strong>${h?' · 隱藏':''}<small>${g}　${c}</small></div><select aria-label="${t}" data-ach="${i}">${option([[0,'未完成'],[1,'待領'],[2,'已領']],p.track[i]||0)}</select></div>`).join('')||empty('沒有符合的成就。')}


let scanDraft=null,run=0,scanMode='echo'
function echo(n){return Array.from({length:5},(_,i)=>obj(p.echoes[n]?.[i]))}
const focusKey=()=>['攻擊%','生命%','防禦%','共鳴效率'].includes(p.flags.focus)?p.flags.focus:'攻擊%'
function score(e){return +(clamp(e.暴擊)*2+clamp(e.暴擊傷害)+clamp(e[focusKey()])).toFixed(1)}
function results(){
 let a=echo(n),total=a.map(score),ids=total.map((v,i)=>i).filter(i=>Object.keys(a[i]).length)
 const full=ids.filter(i=>Object.keys(a[i]).length===5)
 return `<div class="lx-row">${a.map((e,i)=>btn('slot',i,`聲骸 ${i+1}<br><b>${ids.includes(i)?total[i]+' 分':'待填'}</b>`,slot===i?'hot':'')).join('')}</div>
 <p>${full.length>1?'完整紀錄中，優先檢查第 '+(full.sort((a,b)=>total[a]-total[b])[0]+1)+' 件。':'至少輸入兩件完整副詞條來比較。'}<small>暴擊 × 2 ＋ 暴擊傷害 ＋ ${focusKey()}。不含主詞條及套裝效益。</small></p>`
}
function scan(){
 return pickHero()+`<div class="lx-grid"><div class="lx-card">
 <h2>讀取截圖</h2><p>每次一張角色屬性，或一件聲骸的五條副詞條。請裁掉主詞條和其他欄位，保留清晰名稱與數字。圖片僅在本機辨識。</p>
 <div class="lx-row">${select('lx-kind','辨識內容',[['echo','聲骸副詞條'],['stats','角色屬性']],scanMode)}${select('lx-lang','圖片語言',[['chi_tra','繁體中文'],['chi_sim','簡體中文']],'chi_tra')}</div>
 <label class="lx-drop" id="lx-drop">點選、拖放或貼上圖片<input type="file" accept="image/png,image/jpeg,image/webp" id="lx-file"></label><img id="lx-prev" hidden alt="待辨識的截圖">
 <p id="lx-msg" role="status"></p>
 <details id="lx-rawbox"><summary>校對辨識文字或貼上文字</summary><textarea id="lx-raw" rows="6" placeholder="暴擊 6.9%&#10;暴擊傷害 15%"></textarea>${btn('parse','1','重新讀取文字')}</details>
 <small>辨識使用 Tesseract.js。無法執行時，可貼上裝置辨識的文字，或在右側手動輸入。</small></div>
 <div class="lx-card"><div id="lx-rev"></div><div class="lx-row">${select('lx-focus','重視屬性',['攻擊%','生命%','防禦%','共鳴效率'],focusKey())}${tab('build','看面板')}</div><div id="lx-scores">${results()}</div></div></div>`
}
const attrs=['生命值','攻擊力','防禦力','暴擊率','暴擊傷害','共鳴效率',CH[n][2]+'傷害']
function statsKeys(){return [...attrs.slice(0,-1),CH[n][2]+'傷害']}
function review(){
 const mode=$('lx-kind').value,stats=mode==='stats',target=$('lx-rev'),items=stats?statsKeys():SUBS.map(x=>x[0]),draft=scanDraft||(stats?obj(p.panels[n]):echo(n)[slot]),vs=entries(draft)
 target.innerHTML=`<h2>${stats?'角色面板':('第 '+(slot+1)+' 件聲骸')} · ${n}</h2><p>${scanDraft?'以下是辨識草稿，請逐欄核對數字及小數點。':'填入數值後按下儲存。'}</p>`+(stats?items.map(k=>`<div class="lx-row"><label>${k}<input type="number" min="0" max="999999" step="any" data-attr="${k}" value="${clamp(draft[k])||''}"></label></div>`):Array.from({length:5},(_,i)=>{let [k,v]=vs[i]||[];return `<div class="lx-row"><select aria-label="副詞條 ${i+1}" data-sub="${i}">${option([['','未選擇'],...items],k)}</select><input type="number" min="0" max="9999" step="any" aria-label="數值 ${i+1}" id="lx-sub${i}" value="${clamp(v)||''}" placeholder="數值"></div>`}).join(''))+`<p>${btn('record','1',stats?'合併到面板':'儲存這一件','hot')} ${btn('abort','1','取消修改')}</p>`
}
function showScan(){
 scanDraft=null;run++;review()
 const drop=$('lx-drop')
 drop.ondragover=e=>e.preventDefault()
 drop.ondrop=e=>{e.preventDefault();readShot(e.dataTransfer.files[0])}
 $('lx-file').onchange=e=>readShot(e.target.files[0])
}
async function readShot(file){
 if(!file||!/^image\/(?:png|jpeg|webp)$/.test(file.type)||file.size>15000000)return notify('請選 15 MB 以下的 PNG、JPEG 或 WebP。')
 const id=++run,log=t=>{if(id===run&&$('lx-msg'))$('lx-msg').textContent=t}
 try{
  log('正在載入本機辨識工具…')
  const res=await window.WuScan.read(file,$('lx-lang').value,log,$('lx-prev'))
  if(id!==run||!$('lx-raw'))return
  $('lx-raw').value=res;parseShot()
 }catch{log('此環境無法完成辨識，可貼上文字或手動輸入。');if($('lx-rawbox'))$('lx-rawbox').open=true}
}
document.addEventListener('paste',e=>{if(location.hash==='#workshop'&&page==='scan'&&e.clipboardData?.files.length){e.preventDefault();readShot(e.clipboardData.files[0])}})
function parseShot(){
 const stats=$('lx-kind').value==='stats'
 scanDraft=window.WuScan.parse($('lx-raw').value,stats,statsKeys())
 $('lx-msg').textContent=Object.keys(scanDraft).length?'已辨識 '+Object.keys(scanDraft).length+' 欄，尚未存檔。':'沒有找到符合的數值，請檢查原文或手動輸入。'
 $('lx-rawbox').open=true;review()
}
async function record(){
 const stats=$('lx-kind').value==='stats',v={}
 if(stats){for(let e of root.querySelectorAll('[data-attr]'))if(e.value&&+e.value>0)v[e.dataset.attr]=clamp(e.value,999999)}
 else for(let e of root.querySelectorAll('[data-sub]')){
  let k=e.value,x=$('lx-sub'+e.dataset.sub).value
  if(!k&&!x)continue
  if(!k||!x||own(v,k)||!SUBS.find(t=>t[0]===k)?.[1].includes(+x))return notify('請確認沒有重複，且數值符合遊戲檔位。'+(k?'可用數值 '+SUBS.find(t=>t[0]===k)[1].join('、'):''))
  v[k]=+x
 }
 if(!entries(v).length)return notify('請至少填一項數值。')
 if(stats)p.panels[n]={...obj(p.panels[n]),...v}
 else{let a=echo(n);if(entries(a[slot]).length&&!await ask('取代第 '+(slot+1)+' 件聲骸的副詞條？'))return;a[slot]=v;p.echoes[n]=a}
 if(save()){notify('已儲存');scanDraft=null;review();$('lx-scores').innerHTML=results()}
}
function narrow(id,s){let el=$(id);if(el)el.innerHTML=s}
root.addEventListener('input',e=>{
 let b=e.target,d=b.dataset
 if(b.id==='lx-bq'){bagFilter=b.value;narrow('lx-bags',bagItems())}
 if(b.id==='lx-aq'){achQuery=b.value;narrow('lx-achlist',achRows())}
 if(b.id==='lx-mq'){mobQuery=b.value;take=18;narrow('lx-mobs',mobs())}
 if(d.stat){let v=clamp(b.value,999999);p.panels[n]={...obj(p.panels[n]),[d.stat]:v};save();b.nextElementSibling.innerHTML=rowStatus(v,statTargets(O[n],H[n])[d.stat],d.stat)}
 if(d.item){let qty=+d.qty,v=clamp(b.value);p.items[d.item]=v;save();b.nextElementSibling.textContent=qty<=v?'已備齊':'缺 '+num(qty-v)}
})
root.addEventListener('change',e=>{
 let b=e.target,d=b.dataset,v=b.value,id=b.id
 if(d.chain){p.owned[d.chain]=clamp(v,6);save();return}
 if(d.ach){p.track[d.ach]=+v;save();stars()}
 else if(id==='lx-hero'){n=v;gear='';slot=0}
 else if(id==='lx-bag')bagType=v
 else if(id==='lx-mf'){mf=v;take=18}
 else if(id==='lx-find'){needle=v;take=18}
 else if(id==='lx-film')withFilm=b.checked
 else if(id==='lx-w'){gear=v;p.picked[n]=v;save()}
 else if(id==='lx-inc'){p.flags.weapon=b.checked;save()}
 else if(id.startsWith('lv-')){let l={...obj(p.levels[n]),[id.slice(3)]:+v};p.levels[n]=l;save()}
 else if(d.re){}
 else if(id==='lx-af')achView=v
 else if(id==='lx-future'){p.flags.count=b.checked;save();stars()}
 else if(id==='lx-cost'){mc=v;take=18}
 else if(id==='lx-res'){mr=v;take=18}
 else if(id==='lx-set'){ms=v;take=18}
 else if(id==='lx-kind'){scanDraft=null;run++;review();return}
 else if(id==='lx-focus'){p.flags.focus=v;save();$('lx-scores').innerHTML=results();return}
 else return
 render()
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.lab){if(d.lab==='scan')scanMode=b.textContent.includes('面板')?'stats':'echo';if($('directory').open)$('directory').close();fromTeam=location.hash==='#teams';go(d.lab)}
 else if(d.build){n=d.build;gear='';slot=0;fromTeam=location.hash==='#teams';go('build')}
 else if(d.weapon){
 let w=d.weapon
 if(!W[w])return notify('未收錄這把武器的突破資料。')
 if(CH[n][3]!==W[w].type)n=roster.find(x=>CH[x][3]===W[w].type&&H[x]?.weapons.some(a=>a[0]===w))||roster.find(x=>CH[x][3]===W[w].type)||n
 gear=w;go('mats')
 }
 else if(d.own){const x=d.own;if(has(x)){p.eq[x]=chain(x);delete p.owned[x]}else p.owned[x]=clamp(p.eq[x],6);save();render()}
 else if(d.arm){p.arms[d.arm]=!owned(d.arm);save();render()}
 else if(d.find||d.need){mf=d.need?'只差一位':'全部';needle=d.find||d.need;take=18;go('match')}
 else if(d.set){ms=d.set;mc=mr=mobQuery='';take=18;go('mob')}
 else if(d.more){take+=18;if(d.more==='mob')narrow('lx-mobs',mobs());else narrow('lx-matches',matches())}
 else if(d.squad!==undefined){routeTeam=teamRows[+d.squad];location.hash='teams'}
 else if(d.slot!==undefined){slot=+d.slot;scanDraft=null;run++;$('lx-kind').value='echo';review();$('lx-scores').innerHTML=results()}
 else if(d.record)record()
 else if(d.abort){scanDraft=null;review()}
 else if(d.parse)parseShot()
})
addEventListener('hashchange',()=>{run++;enter()})
home();stars();enter()
})()

