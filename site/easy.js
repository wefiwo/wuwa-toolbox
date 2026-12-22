// 同一隊的多種打法：輪切 → 輪椅 → 其他，附難度星等（v9.0，2026-12-22）
// 輪切＝每個人打完、協奏滿了再換（0 合軸）。影片軸由 B 站教學整理；沒有影片的隊伍用庫洛官方攻略站的單人連招照順序接起來。
(()=>{
const TEIO=['南邊道友TEIO','BV1B6jb6xEVd'],guard='3A E 3A 重擊 閃 3A 重擊 Q R A',guard2='3A E A 重擊 Q R A',danya='A E R 2A 跳 2A E E R Q',lyn='E Q R 跳×3 下落A',lucilla='長按E Q R 長按A'
// [隊員, 作者, 影片, 開場[[誰,按鍵,直接切?]], 循環[[誰,按鍵]], 提醒]；開場填 0 代表跟循環一樣
const V=[
['愛彌斯/琳奈/莫寧','果木碳烤小免','BV1i6w4zoEjz',[['愛彌斯','3A E',1],['莫寧','連A 重擊 R 3A E 長按A Q'],['琳奈','E R 重擊 跳×3 A'],['愛彌斯','連A 處決 R 強E 連A 強E 重擊 R2 E 連A']],[['莫寧','R 連A E 長按A Q'],['琳奈','E R 重擊 跳×3 A'],['愛彌斯','連A 處決 R 強E 連A 強E 重擊 R2 E 連A']],'琳奈要等黃色回路滿了再開大。愛彌斯看到普攻大迴旋、技能亮起就接下一招，最後變回機甲再打一套普攻才換人。'],
['愛彌斯/達妮婭/千咲',...TEIO,0,[['千咲','E R 2A 強E 連A'],['達妮婭','A E Q R 4A E E R'],['愛彌斯','2A R 強E 處決 2A 強E 重擊 R2 E 4A E']],'千咲開電鋸後一直點普攻，點到協奏滿。作者的首輪有合軸，這裡改成首輪也照循環打，比較好記。'],
['陸·赫斯/達妮婭/莫寧',...TEIO,0,[['莫寧','3A E 重擊 R Q'],['達妮婭',danya],['陸·赫斯','2A E 4A E 4A E A R Q']],'莫寧先打完炮擊再開大。陸·赫斯照官方連招打，飛刀丟出去就能接下一招。'],
['奧古斯塔/尤諾/守岸人',...TEIO,[['守岸人',guard],['尤諾','R Q 連A E 閃 E 重擊'],['奧古斯塔','長按重擊 E 長按重擊 重擊 R 重擊 R2 處決 Q']],[['守岸人',guard2],['尤諾','R Q 連A E 閃 E 重擊'],['奧古斯塔','長按重擊 E 長按重擊 重擊 R 重擊 R2 處決 Q']],'守岸人離場前多點一下普攻，下一輪會更快滿。奧古斯塔按住重擊看到後撤再接技能。'],
['嘉貝莉娜/仇遠/守岸人',...TEIO,[['嘉貝莉娜','重擊',1],['守岸人',guard],['仇遠','長按E R 2A 長按A Q'],['嘉貝莉娜','重擊 連A E Q R A E 連A 重擊 處決 E']],[['守岸人',guard2],['仇遠','長按E R 2A 長按A Q'],['嘉貝莉娜','重擊 連A E Q R A E 連A 重擊 處決 E']],'嘉貝莉娜看到甩手動作就能接聲骸和大招。離場前先重擊一次，把下一輪的能量墊好。'],
['嘉貝莉娜/洛瑟菈/守岸人',...TEIO,[['嘉貝莉娜','重擊',1],['守岸人',guard],['洛瑟菈',lucilla],['嘉貝莉娜','重擊 連A E Q R A E 連A 重擊 處決 E']],[['守岸人',guard2],['洛瑟菈',lucilla],['嘉貝莉娜','重擊 連A E Q R A E 連A 重擊 處決 E']],'洛瑟菈按住技能，指針到完美位置再放開。'],
['西格莉卡/仇遠/守岸人',...TEIO,[['守岸人',guard],['仇遠','長按E R 2A 長按A Q'],['西格莉卡','連A Q 重擊 R 連A 重擊 強E']],[['守岸人',guard2],['仇遠','長按E R 2A 長按A Q'],['西格莉卡','連A Q 重擊 R 連A 重擊 強E']],'西格莉卡一直點普攻，回路有 2 格就長按重擊。最後一招放出去時先放開方向鍵。'],
['卡提希婭/夏空/漂泊者·氣動',...TEIO,0,[['夏空','連A E 跳 下落A 閃 重擊 R'],['漂泊者·氣動','3A E 2A Q R 強E'],['卡提希婭','4A E 下落A Q R 5A E E 5A R2']],'夏空打出第二格回路就按技能和跳，回路 3 格再重擊。卡提希婭變身後普攻一套，看到最後一劍劈下去再按兩次技能。'],
['卡提希婭/夏空/千咲','穹垠青里','BV1NJUBz9E2i',[['卡提希婭','E',1],['千咲','下落A E 連A Q R 強E 連A'],['夏空','連A Q E 跳 下落A 重擊 R'],['卡提希婭','4A 跳 下落A E Q R E E 4A 重擊 跳 下落A R 5A 重擊 R2 處決 2A E']],[['千咲','E 連A Q R 強E 連A'],['夏空','連A Q E 跳 下落A 重擊 R'],['卡提希婭','4A 跳 下落A E Q R E E 4A 重擊 跳 下落A R 5A 重擊 R2 處決 2A E']],'千咲打出大剪刀再放聲骸和大招。覺得卡提希婭太長，可以只打一次下落。'],
['緋雪/琳奈/千咲',...TEIO,0,[['千咲','Q R E 4A 強E 長按A'],['琳奈',lyn],['緋雪','Q 長按A R 5A E E 閃 3A 重擊 長按R']],'緋雪進場一直按住普攻，大招亮了就按。琳奈放完技能等回路滿，再接聲骸和大招。'],
['緋雪/洛瑟菈/千咲',...TEIO,0,[['千咲','Q R E 4A 強E 長按A'],['洛瑟菈',lucilla],['緋雪','Q 長按A R 5A E E 閃 3A 重擊 長按R']],'洛瑟菈按住技能，指針到完美位置再放開，接著一直按住普攻。'],
['緋雪/洛瑟菈/穗穗','長風ei','BV1U53t6dEkd',[['穗穗','3A E 下落A 4A Q R'],['洛瑟菈',lucilla],['緋雪','Q 3A 重擊 R 3A 閃 3A 閃 居合 處決 3A E 居合 重擊 R']],[['穗穗','下落A 4A Q R'],['洛瑟菈',lucilla],['緋雪','Q 3A 重擊 R 3A 閃 3A 閃 居合 處決 3A E 居合 重擊 R']],'三居合版本。緋雪第一輪沒有處決就跳過那一步。'],
['清宵/達妮婭/莫寧','久晨ovo','BV18j8w6NE7K',[['清宵','R A',1],['達妮婭','E',1],['莫寧','3A 重擊 R 3A E 重擊 處決 Q'],['達妮婭','A R 2A 跳 2A E E R Q'],['清宵','3A 2A 強E 重擊 4A 重擊 處決 R A Q']],[['莫寧','3A E 重擊 R Q'],['達妮婭',danya],['清宵','5A 處決 強E 重擊 4A 重擊 R A Q']],'達妮婭看到爪子往右揮就跳。清宵左邊回路一漲就按技能，接著預先按重擊。'],
['秧秧·玄翎/千咲/穗穗','貓眼石攻略組','BV1Bv3x6eE2F',[['穗穗','3A E 下落A 連A Q R'],['千咲','Q E 連A R 強E 連A'],['秧秧·玄翎','Q 長按A 強E 長按A R 強E 長按A']],[['穗穗','下落A 處決 連A Q R'],['千咲','Q E 連A R 強E 連A'],['秧秧·玄翎','Q 長按A 強E 長按A R 強E 長按A']],'千咲看到剪刀闔上就開大。秧秧全程按住普攻，技能亮了就按，看到向下劈的爆炸再開大。'],
['秧秧·玄翎/莫特斐/千咲','b菠萝菠萝蜜m','BV1XHN76SEsE',0,[['千咲','連A E A R 強E 連A'],['莫特斐','E E R E 2A E Q'],['秧秧·玄翎','連A 強E 長按A R 強E 長按重擊']],'千咲打出剪刀後再點一下普攻，看到拉線就開大。作者說時間還有很多空檔，不用急。'],
['愛彌斯/安娜/莫寧','一只迷茫的猪','BV1mkSKzrEdd',[['愛彌斯','4A',1],['莫寧','3A 重擊 R 3A E 重擊 Q'],['安娜','E R E Q E 連A 強E'],['愛彌斯','4A 處決 Q R 強E 4A 強E 重擊 R2 E 4A E']],[['莫寧','R 3A E 重擊 Q'],['安娜','E R E Q E 連A 強E'],['愛彌斯','4A 處決 Q R 強E 4A 強E 重擊 R2 E 4A E']],'安娜第一次技能要等落地再開大。變身後一直點普攻，看到下落攻擊再按技能。'],
['鎖暝/安娜/守岸人','貓眼石攻略組','BV1xuSKzNEnj',[['守岸人','3A E 2A 重擊 閃 3A 重擊 Q R A'],['安娜','A R E Q 長按A 強E'],['鎖暝','Q R E 閃 2A 閃 2A 閃 2A 閃 2A 閃 2A 長按E']],[['守岸人',guard2],['安娜','A R E Q 長按A 強E'],['鎖暝','Q R E 閃 2A 閃 2A 閃 2A 閃 2A 閃 2A 長按E']],'鎖暝開大後重複「普攻兩下、閃避」，看到開傘就閃。普攻兩下大約打 5 次，最後長按技能收尾。'],
['心/鎖暝/莉莉','貓眼石攻略組','BV1pBW96JEnV',[['莉莉','3A E 重擊 Q R'],['鎖暝','R 2A Q'],['心','2A 重擊 R'],['鎖暝','A E 重擊'],['心','2A 閃 3A 重擊 Q R 重擊 處決 2A E']],[['莉莉','E 重擊 Q R'],['鎖暝','R 2A Q'],['心','2A 重擊 R'],['鎖暝','A E 重擊'],['心','2A 閃 3A 重擊 Q R 重擊 處決 2A E']],'每次換人都等變奏。心第二次進場才是主要輸出。'],
['露西/蕾貝卡/莫寧','穹垠青里','BV1EAUdzbEES',[['露西','Q R E E',1],['莫寧','下落A 3A R 重擊 3A E 重擊 Q'],['蕾貝卡','2A E 長按A Q R'],['露西','處決 連A E Q 連A 閃 重擊 重擊 R E E']],[['莫寧','R 3A E 重擊 Q'],['蕾貝卡','處決 2A E 長按A Q R'],['露西','處決 連A E Q 連A 閃 重擊 重擊 R E E']],'蕾貝卡按住普攻連射，回路滿了放開就會打出強化攻擊。']]
const K=m=>guideKey(m)
// 按鍵 → 白話
const say=t=>{const x=t.match(/^(.*?)×(\d+)$/),n=x?x[2]:'',b=x?x[1]:t,W={E:'技能',強E:'強化技能',長按E:'長按技能',R:'大招',R2:'第二段大招',強R:'強化大招',長按R:'長按大招',Q:'聲骸',閃:'閃避',跳:'跳躍',下落A:'下落攻擊',連A:'一直點普攻',長按A:'按住普攻',強化A:'強化普攻',A:'普攻',處決:'處決',居合:'居合',重擊:'重擊',強化重擊:'強化重擊',長按重擊:'按住重擊'},m=b.match(/^(\d+)A$/);return (m?'普攻 '+m[1]+' 下':W[b]||b)+(n?' '+n+' 次':'')}
const rows=(list,after)=>list.map(([n,k,d],i)=>{const nx=(list[i+1]||after[0])[0];return [n,k.split(' ').map(say).join(' → ')+'。',(d?'直接換':'協奏滿了，變奏換')+nx+'。',k,!d]})
const vids=new Map();for(const [m,by,video,f,l,tip] of V){const members=m.split('/'),loop=rows(l,l),g={members,title:'輪切軸',by,video,ref:'',first:f?rows(f,l):loop,loop,tip,chapters:[],easy:'video'};const k=K(members);vids.has(k)?vids.get(k).push(g):vids.set(k,[g])}

// ---- 官方單人連招 → 按鍵 ----
const TK=[[/^(變奏|延奏|響應同奏)/,()=>''],[/^(普攻|常態攻擊)$/,n=>n>9?'連A':n>1?n+'A':'A'],[/^強化(普通攻擊|普攻)$/,n=>'強化A'+(n>1?'×'+n:'')],[/^(長按-?普攻(蓄力)?|普攻蓄力)$/,()=>'長按A'],[/^長按-?重擊$/,()=>'長按重擊'],[/^重[擊撃]$/,n=>'重擊'+(n>1?'×'+n:'')],[/^強化重擊$/,n=>'強化重擊'+(n>1?'×'+n:'')],[/^共鳴技能$/,n=>'E'+(n>1?'×'+n:'')],[/^強化共鳴技能$/,()=>'強E'],[/^長按-?(強化)?共鳴技能$/,()=>'長按E'],[/^共鳴解放$/,n=>'R'+(n>1?'×'+n:'')],[/^強化共鳴解放$/,()=>'強R'],[/^長按-?共鳴解放$/,()=>'長按R'],[/^聲骸技能$/,()=>'Q'],[/^閃避/,()=>'閃'],[/^跳躍$/,n=>'跳'+(n>1?'×'+n:'')],[/^下落攻擊$/,()=>'下落A']]
function toKeys(s){const out=[];for(const raw of s.split('→')){const a=raw.trim().split('/')[0].trim().replace(/\s+\*/,'*');if(!a)continue;const m=a.match(/^(.*?)(?:\*(\d+))?$/),r=TK.find(([re])=>re.test(m[1]));if(!r)return null;const k=r[1](+(m[2]||1));if(k)out.push(k)}return out.length?out.join(' '):null}
function comboOf(x,main,team){const c=window.WuOfficial?.[x]?.combo;if(!c)return null;const L=c.split('\n').filter(s=>s.trim());let s=L[0];if(L.length>1){if(x==='鎖暝'&&!team.includes('心'))main=true;const want=main?/輸出|電磁/:/輔助/;s=L.find(l=>want.test(l.split('：')[0]))||L[0]}s=s.includes('：')?s.slice(s.indexOf('：')+1):s;return /響應同奏/.test(s)?null:toKeys(s)}
const gens=new Map
function gen(m){
 const k=K(m);if(gens.has(k))return gens.get(k);const L=window.WuLab;if(!L)return null
 let g=null;const lead=L.leadOf(m),rest=m.filter(x=>x!==lead),role=(x,r)=>(L.D.tier[x]||[]).some(q=>q[0]===r),old=bookOf(m)
 // 上一位要把延奏交給主力：先看現有打法誰接主力，沒有就純輔助先、其他後
 let sub='';if(old){const l=old.loop||old.first,i=l.reduce((b,r,j)=>r[0]===lead&&(b<0||String(r[3]).length>String(l[b][3]).length)?j:b,-1),p=l[(i-1+l.length)%l.length];if(i>=0&&p[0]!==lead)sub=p[0]}
 rest.sort((a,b)=>sub?(a===sub)-(b===sub):(role(b,'輔助')&&!role(b,'混合'))-(role(a,'輔助')&&!role(a,'混合')))
 const seq=[...rest,lead],ks=seq.map(x=>comboOf(x,x===lead,m))
 if(m.length===3&&ks.every(Boolean)){const l=rows(seq.map((x,i)=>[x,ks[i]]),[[seq[0]]]);g={members:(old?.members||[lead,...rest]).slice(),title:'輪切軸',video:'',ref:window.WuOfficial[lead]?.url||'https://wuwaguide.kurogames.com/zh-Hant/',by:'庫洛官方連招',first:l,loop:l,tip:'每個人把官方連招打完，協奏滿了再換下一位。協奏還沒滿就多點幾下普攻，不用趕。這套由官方單人連招接成，沒有影片實測。',chapters:[],easy:'gen'}}
 gens.set(k,g);return g
}
// ---- 類型與難度 ----
// 難度主要看「不等變奏就直接換人」的次數（久晨ovo 的難度劃分：輪切 0 次、輪椅 1～4 次、標準再往上），再看一輪要按多少下
const direct=r=>typeof r[4]==='boolean'?!r[4]:!/變奏|協奏/.test(r[2]||'')
const info=new WeakMap
function about(g){
 if(info.has(g))return info.get(g)
 const l=g.loop||g.first,n=l.length>1?l.filter((r,i)=>direct(r)&&l[(i+1)%l.length][0]!==r[0]).length:0,keys=l.reduce((a,r)=>a+drillAtoms(r[3]).filter(x=>!x.opt).length,0),t=(g.cf?.kind||'')+g.title
 const type=!n?'輪切':n<=2||n<=4&&/輪椅|無腦|懶人/.test(t)?'輪椅':n<=5?'標準':'進階',odd=l.reduce((a,r)=>a+(r[3].match(/居合|處決|彈刀|合軸/g)||[]).length,0)
 const s=Math.min(5,(n===0?1:n<=2?2:n<=4?3:n<=7?4:5)+((n===0?keys>36||l.length>4||odd>2:keys>45)?1:0))
 const o={n,keys,type,star:type==='輪椅'?Math.min(3,s):s,rank:{輪切:0,輪椅:1}[type]??2};info.set(g,o);return o
}
const byOf=g=>g.custom?'自己排的':g.cf?'長風ei':g.easy?g.by:laoerSubs.has(g)?(g.by||'打遊戲的老二'):/kurogames/.test(g.ref||'')?'庫洛官方攻略':/prydwen/.test(g.ref||'')?'Prydwen':/gamer\.com/.test(g.ref||'')?'巴哈姆特攻略':g.by||'打遊戲的老二'
const lists=new Map
function list(m){
 if(!m||m.filter(Boolean).length!==3)return []
 const k=K(m);if(lists.has(k))return lists.get(k)
 const books=rotationBook.filter(g=>K(g.members)===k&&!g.easy),v=vids.get(k)||[],all=[...v,...books]
 if(!all.some(g=>!g.custom&&about(g).type==='輪切')){const g=gen(m);if(g)all.push(g)}
 all.sort((a,b)=>about(a).rank-about(b).rank||about(a).star-about(b).star)
 if(window.WuLab)lists.set(k,all);return all
}
const id=g=>g.custom?'custom':g.easy?g.easy+(g.video||''):g.cf?'cf'+g.cf.id:'book'+(g.video||g.ref||'')
const picks=()=>{const p=store.get('axPick',{});return p&&typeof p==='object'&&!Array.isArray(p)?p:{}}
function pick(m){const l=list(m);if(!l.length)return undefined;const w=picks()[K(m)];return l.find(g=>id(g)===w)||l[0]}
function choose(g){const p={...picks()},k=K(g.members);if(list(g.members)[0]===g)delete p[k];else p[k]=id(g);store.set('axPick',p)}
const stars=n=>'<span class="stars" role="img" aria-label="難度 '+n+' 顆星，滿分 5 顆">'+'★'.repeat(n)+'<i>'+'★'.repeat(5-n)+'</i></span>'
const WORD=['','最簡單','簡單','普通','較難','很難']
window.WuEasy={list,pick,choose,about,byOf,stars,id,WORD,refresh(){lists.clear()},vids,gen}
// 選打法的卡片
window.wuWays=g=>{const l=list(g.members);if(!l.length)return ''
 return '<h3 class="wayTitle">選一種打法</h3><div class="axPicks" role="group" aria-label="選一種打法">'+l.map((x,i)=>{const a=about(x),p=x===g;return '<button type="button" class="axPick" data-axpick="'+i+'" aria-pressed="'+p+'"><b>'+a.type+'軸</b>'+stars(a.star)+'<em>'+WORD[a.star]+'</em><small>'+(a.n?'有 '+a.n+' 次要直接切人':'每次換人都等協奏滿')+'　·　'+esc(byOf(x))+(x.video||x.cf?'　·　有影片':'')+'</small></button>'}).join('')+'</div><p class="axWhy">星越多越難。輪切最單純：一個人打完、協奏滿了再換下一位。</p>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-axpick]');if(!b||!currentGuide)return;const g=list(currentGuide.members)[+b.dataset.axpick];if(!g)return;choose(g);axisBase=true;drawGuide(g);document.querySelector('.axPicks [data-axpick="'+b.dataset.axpick+'"]')?.focus({preventScroll:true})})
})()
// 打法庫載入後，把已經開著的練軸器畫面換成新版清單
if(location.hash==='#teams'){renderTeams()}
