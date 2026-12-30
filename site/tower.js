// 副本規劃（深塔、海墟、矩陣）、練習紀錄與首頁（v5.4）
// 排表與練習紀錄都存在 wuwa.v2 的 workshop 欄位（依遊戲帳號分開），不新增儲存鍵，備份會一起帶走。
(()=>{
'use strict'
const L=window.WuLab,box=$('towerBox'),obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},base=L.baseName
// 深境區每層疲勞：左右塔 1～4 層為 1／2／3／4，中塔每層 5；每位角色 10 點。
const MODES={
 tower:{name:'逆境深塔',tag:'深境區',cols:[
  {name:'殘響之塔',pos:'左塔',env:'L',slots:[{id:'L4',t:'第 4 層',cost:4,w:1},{id:'LC',t:'第 3 層',cost:3,w:.4,low:2},{id:'LB',t:'第 2 層',cost:2,w:.3,low:1},{id:'LA',t:'第 1 層',cost:1,w:.25,low:1}]},
  {name:'深境之塔',pos:'中塔',env:'M12',slots:[{id:'M1',t:'第 1 層',cost:5,w:1.1},{id:'M2',t:'第 2 層',cost:5,w:1.1}],more:{env:'M34',slots:[{id:'M3',t:'第 3 層',cost:5,w:1.2},{id:'M4',t:'第 4 層',cost:5,w:1.25}]}},
  {name:'回音之塔',pos:'右塔',env:'R',slots:[{id:'R4',t:'第 4 層',cost:4,w:1},{id:'RC',t:'第 3 層',cost:3,w:.4,low:2},{id:'RB',t:'第 2 層',cost:2,w:.3,low:1},{id:'RA',t:'第 1 層',cost:1,w:.25,low:1}]}]},
 waste:{name:'冥歌海墟',tag:'上下半場',cols:[{name:'上半場',pos:'',env:'W',slots:[{id:'W1',t:'上半場',cost:1,w:1.1}]},{name:'下半場',pos:'',env:'W',slots:[{id:'W2',t:'下半場',cost:1,w:1}]}]},
 // 矩陣兩種玩法的上場次數分開算（使用者 2026-12-22 於遊戲內確認）；奇點擴張隊數不限，這裡最多排 15 隊
 matrix:{name:'終焉矩陣',tag:'多隊接力',cols:[{name:'穩態協議',pos:'最多 3 隊',pool:'S',slots:[1,2,3].map(i=>({id:'S'+i,t:'第 '+i+' 隊',cost:1,w:1.2-i*.05}))},{name:'奇點擴張',pos:'隊數不限',pool:'X',grow:1,slots:Array.from({length:15},(_,i)=>({id:'X'+(i+1),t:'第 '+(i+1)+' 隊',cost:1,w:1.2-i*.02}))}]}
}
// 矩陣每位角色只能上場 1 次，純輔助 2 次。名單依玩家回報整理，畫面上可以自己改。
const TWICE=['守岸人','維里奈','卜靈','莫寧']
// 各副本本期環境。換期時改這一段即可；過期後畫面自動收起，自動組隊也不再參考。
// like＝環境直接加強的打法（傷害類型、異常效應、同奏、諧度偏移），數字是組隊時的加分
const ENV={
 tower:{from:'2026-12-07T04:00:00+08:00',to:'2027-01-04T04:00:00+08:00',
  src:[['GameWith','https://gamewith.jp/wutheringwaves/456389'],['アラおじ','https://www.araoji-game.com/entry/wuthering-waves196'],['B 站 深塔前瞻','https://www.bilibili.com/video/BV1Kqkaz4Ehw/']],
  L:{up:['氣動'],down:[],like:{異常效應:1},pick:['卡提希婭','夏空','西格莉卡'],note:'傷害無視敵人 25% 防禦；敵人帶異常效應時，受到的傷害再 +20%。'},
  R:{up:['冷凝'],down:[],like:{共鳴解放:1.2},pick:['珂萊塔','緋雪'],note:'變奏入場後攻擊 +20%（15 秒）；用共鳴技能後，共鳴解放傷害 +30%（5 秒）。'},
  M12:{up:['導電','湮滅'],down:['冷凝','氣動'],like:{同奏:1.5},pick:['心','鎖暝','莉莉'],note:'暴擊傷害 +25%；角色回應同奏後，自己的導電傷害 +30%（20 秒）。'},
  M34:{up:[],down:[],like:{異常效應:2,諧度偏移:2,震諧:1.5,普攻:1.5,虛湮:1.5},pick:['愛彌斯','琳奈','秧秧·玄翎'],note:'敵人全屬性抗性 +15%，帶上異常效應或諧度偏移就會解除。敵人受到的傷害最終 +20%，震諧傷害最終 +100%；變奏入場後普攻最終傷害 +50%（20 秒）；附加虛湮的角色最終傷害 +45%（30 秒）。'},
  // 該層敵人本身的屬性（同屬性抗性較高）。L4、R4 只有一個來源，換期時一起更新
  foe:{L4:['導電'],R4:['湮滅'],M1:['氣動'],M2:['冷凝'],M3:['冷凝'],M4:['衍射']}},
 waste:{from:'2026-12-21T04:00:00+08:00',to:'2027-01-18T04:00:00+08:00',
  src:[['B 站 易水要早睡','https://www.bilibili.com/video/BV1DkUozDEPG/'],['B 站 阿龙Orlok','https://www.bilibili.com/video/BV1NSURzMEaT/'],['B 站 颯烨老大','https://www.bilibili.com/video/BV1ByUdz8E2N/'],['アラおじ','https://www.araoji-game.com/entry/wuthering-waves198']],
  W:{up:[],down:['冷凝','湮滅'],pick:[],list:[['第 9 層',['氣動']],['第 10 層',['湮滅']],['第 11 層',['導電']],['第 12 層（無盡湍淵）',['冷凝','湮滅']]]},
  // 金色信物：is 判斷隊伍吃不吃得到，回傳 [分數, 理由]
  token:[
   {n:'那逐浪浮沈的幽寂',img:'g1',eff:'角色附加諧度偏移時，全隊攻擊 +30%、暴擊傷害 +60%',fit:'琳奈、達妮婭、露西＋蕾貝卡的隊伍',is:m=>{const x=shifts(m);return x.length?[1.8,'加強諧度偏移：'+x.join('、')+'附加後，全隊攻擊 +30%、暴擊傷害 +60%']:0}},
   {n:'那踏碎夜幕的回聲',img:'g2',eff:'普攻最終傷害 +30%；變奏入場後熱熔最終傷害 +25%（15 秒）',fit:'布蘭特、安可兩項都吃；景燃、椿、鎖暝主力吃一項',is:m=>{const c=lead(m),a=kinds(c).includes('普攻'),b=CH[c][2]==='熱熔';return a||b?[a&&b?2.7:a?1.6:1.2,'加強'+(a?'普攻 +30%':'')+(a&&b?'、':'')+(b?'熱熔 +25%（變奏入場後）':'')]:0}},
   {n:'那射獵滄瀾的詠讚',img:'g3',eff:'聲骸技能最終傷害 +50%',fit:'西格莉卡、嘉貝莉娜，高鏈弗洛洛',is:m=>{const c=lead(m);return kinds(c).includes('聲骸技能')?[2.2,'加強聲骸技能 +50%']:0}}],
  // 紫色信物：不隨每期輪換（上次調整是 2026/2/16）；同一隊吃得到多枚時取前面的
  purple:[
   {n:'編造者—長夜孤燈',img:'p1',eff:'敵人受到的傷害最終 +15%；聲骸技能最終傷害再 +25%',fit:'西格莉卡、嘉貝莉娜、弗洛洛',is:m=>{const c=lead(m);return kinds(c).includes('聲骸技能')&&'加強聲骸技能 +25%、全部傷害 +15%'}},
   {n:'慰藉者—長夜孤燈',img:'p2',eff:'敵人受到的傷害最終 +15%；附加異常效應時最終傷害再 +15%（30 秒）',fit:'緋雪、卡提希婭、秧秧·玄翎等異常效應隊',is:m=>abnLead(lead(m),m)&&'加強異常效應 +15%、全部傷害 +15%'},
   {n:'鐫刻者—長夜孤燈',img:'p3',eff:'敵人受到的傷害最終 +15%；震諧傷害 +50%',fit:'愛彌斯＋琳奈（震諧）',is:m=>tags(lead(m)).includes('震諧響應')&&'加強震諧 +50%、全部傷害 +15%'},
   {n:'希冀者—長夜孤燈',img:'p4',eff:'敵人受到的傷害最終 +15%；攻擊集諧偏移或集諧干涉的敵人時最終傷害再 +15%',fit:'陸·赫斯、清宵的集諧隊',is:m=>tags(lead(m)).includes('集諧響應')&&shifts(m).length&&'加強集諧 +15%、全部傷害 +15%'},
   {n:'狂歡者—船長印章',img:'p5',eff:'全屬性傷害加成 +25%',fit:'任何隊伍都能用',is:()=>'加強全屬性傷害 +25%'},
   {n:'珍奇契約',img:'p6',eff:'召喚一隻聲骸加入戰鬥，不限使用次數',fit:'其他信物用完時的替補',is:()=>0}],
  open:{W1:'開場協奏能量全滿',W2:'開場共鳴能量全滿'},
  // 本期攻略推薦的隊伍與信物：k 是必要角色，s＝有攻略實測，h 是當時放的半場
  proof:[
   {k:['愛彌斯','達妮婭','千咲'],t:'慰藉者—長夜孤燈',s:1,h:'W1'},
   {k:['心','鎖暝'],t:'狂歡者—船長印章',s:1,h:'W2'},
   {k:['緋雪','洛瑟菈','穗穗'],t:'慰藉者—長夜孤燈',s:1,h:'W1',low:'鏈數低時會比較吃力',ok:3},
   {k:['清宵','達妮婭'],t:'那逐浪浮沈的幽寂'},{k:['愛彌斯','琳奈'],t:'那逐浪浮沈的幽寂',h:'W1'},{k:['陸·赫斯','達妮婭'],t:'那逐浪浮沈的幽寂'},{k:['露西','蕾貝卡'],t:'那逐浪浮沈的幽寂'},
   {k:['西格莉卡','仇遠'],t:'那射獵滄瀾的詠讚'},{k:['嘉貝莉娜','仇遠'],t:'那射獵滄瀾的詠讚'},
   {k:['布蘭特','露帕'],t:'那踏碎夜幕的回聲'},{k:['景燃','尤諾'],t:'那踏碎夜幕的回聲'},
   {k:['弗洛洛','坎特蕾拉'],t:'狂歡者—船長印章',low:'滿鏈再換成金色的聲骸信物',swap:6}]},
 // 首領與增幅開放後才看得到：boss 填 {name,down:'抗性高的屬性',like:'吃香的打法'}；沒填時由玩家自己設定
 matrix:{from:'2026-12-29T04:00:00+08:00',to:'2027-02-02T04:00:00+08:00',src:[['官方公告','https://wutheringwaves.kurogames.com/zh-tw/main/news/detail/5978'],['GameWith 攻略','https://gamewith.jp/wutheringwaves/537188']],
  amp:[['通用強化','敵人受到的最終傷害 +20%，共鳴技能再 +20%'],['異常效應強化','附加異常效應後，目標受到的最終傷害 +25%（30 秒）；聚爆效應傷害 +80%'],['基礎傷害強化','獲得護盾時最終傷害 +25%（2 秒）；聲骸技能傷害 +65%；響應同奏後傷害 +25%（30 秒）'],['諧度破壞強化','附加諧度偏移後全隊最終傷害 +25%（30 秒）；恆諧偏移再讓全隊 +20%、自己 +30%；震諧偏移再 +30%']],
  boss:[{name:'無常凶鷺',down:'湮滅',like:'諧度偏移',tip:'（奇點擴張才有）被附加恆諧偏移後多受 30% 傷害（30 秒）；有人補血時再多 10%（5 秒）'},
   {name:'海維夏',down:'衍射',like:'諧度偏移',tip:'震諧傷害加倍；震諧偏移期間被諧度破壞，再多受 15% 傷害（15 秒）'},
   {name:'飛廉之猩',down:'氣動',like:'諧度偏移',tip:'（奇點擴張才有）平常少受 20% 傷害；每被諧度破壞一次多受 12.5%，最多 4 次'},
   {name:'天演溯心',down:'導電',like:'同奏',free:'同奏',tip:'有人響應同奏就疊 1 層，每層多受 15% 傷害；疊到 2 層時所有抗性歸零，所以同奏隊不怕它的導電抗性'}],
  // 本期角色強化：self 自己的最終傷害；team 開大後全隊 30 秒的傷害加成（kind 打法／el 屬性）；cap 本期可上場次數
  buff:{坎特蕾拉:{self:25},布蘭特:{self:25},珂萊塔:{self:25},椿:{self:25},相里要:{self:25},長離:{self:25},今汐:{self:25},忌炎:{self:25},
   菲比:{self:20,team:20,el:'衍射'},洛可可:{self:20,team:20,el:'湮滅'},折枝:{self:20,team:30,kind:'共鳴技能'},吟霖:{self:20,team:30,kind:'共鳴解放'}},
  cap:{蕾貝卡:2},
  // 獎勵與任務（官方公告圖、巴哈遊戲截圖、遊戲文本三方核對）；w＝累計擊敗波次，k＝各打掉 1 波的隊伍數
  calm:[{w:2,g:[['zcpq',50],['rup',5],['hsb']]},{w:3,g:[['zcpq',50],['wup',5],['hsb']]},{w:4,g:[['zcpq',50],['13',5],['hsb']]}],
  gift:[{w:2,g:[['zcpq',50],['rup',5],['hsb']]},{w:3,g:[['zcpq',50],['wup',5],['hsb']]},{w:4,g:[['zcpq',50],['18',5],['hsb']]},{w:6,g:[['txq',100],['13',15]]},{w:9,g:[['限時稱號「心念迴響」']]},
   {k:3,g:[['zcpq',50],['13',15],['hsb']]},{k:4,g:[['zcpq',50],['18',5],['hsb']]},{k:6,g:[['shz',30],['cllb',20]]}],
  cycle:[[100,'羈旅印章「超越終焉・心明魘滅」'],[250,'特級調諧器 ×300','txq'],[400,'頻整器 ×1','21'],[600,'頻整器 ×1','21'],[800,'武器投影「投影・不復往昔」（音感儀外觀）']],
  loop:[['l1','擊敗 1 次矩陣奇藏（第 5 波）',60,5],['l2','擊敗 8 個波次敵人',50,8],['l3','有 2 支隊伍在第 2 輪之後，各擊敗 2 個波次',50]],
  dare:[['c1','單場戰鬥，帶露希爾或安娜的隊伍拿到 18,000 分',25],['c2','本週期累計擊敗 50 個波次敵人',25],['c3','單場戰鬥，帶強化共鳴者的隊伍拿到 5,000 分',25],['c4','第 2 輪之後，用一支隊伍擊敗 4 個波次',25]],
  medal:[12000,18000,26000,36000,46000,56000,73000]}
}
const envLive=m=>{const e=ENV[m],t=Date.now();return !!e.to&&t>=Date.parse(e.from)&&t<Date.parse(e.to)}
const notYet=m=>Date.now()<Date.parse(ENV[m].from)
const groups=c=>[{env:c.env,slots:c.slots}].concat(c.more?[c.more]:[])
const slotsOf=m=>MODES[m].cols.flatMap(c=>groups(c).flatMap(g=>g.slots.map(s=>({...s,mode:m,env:g.env,pool:c.pool||'',grow:c.grow,where:c.pool?c.name+' '+s.t:c.pos?c.pos+' '+s.t:s.t}))))
const ALL=Object.keys(MODES).flatMap(m=>slotsOf(m).map(s=>s.id))
const rank={T0:0,'T0.5':.5,T1:1,'T1.5':1.5,T2:2,T3:3,T4:4}
const tier=(x,role)=>{const t=(L.D.tier[x]||[]).filter(r=>!role||r[0]===role).map(r=>rank[r[1]]??3);return t.length?Math.min(...t):3}
const lead=m=>L.leadOf(m)

// 隊伍特性：主力的傷害類型取自角色定位標籤，KIND 補上標籤沒寫、攻略有寫的
const SHIFT=['琳奈','達妮婭','露西','蕾貝卡','安娜'],KIND={嘉貝莉娜:['聲骸技能'],弗洛洛:['聲骸技能'],仇遠:['聲骸技能'],卡提希婭:['普攻']}
const tags=x=>obj(L.D.heroes[x]).tags||[],kinds=x=>[...new Set(tags(x).filter(k=>/傷害$/.test(k)).map(k=>k.slice(0,-2)).concat(KIND[x]||[]))]
// 自己不算數的異常效應：心、愛彌斯、達妮婭、洛瑟菈要切換模態；贊妮、漂泊者·氣動只轉換隊友附加的；卜靈只有變奏那一下
const MODAL=['心','愛彌斯','達妮婭','穗穗','洛瑟菈','贊妮','漂泊者·氣動','卜靈'],abn=x=>x==='漂泊者·衍射'||tags(x).some(k=>/^(風蝕|光噪|霜漸|虛湮|聚爆|電磁)$/.test(k))&&!MODAL.includes(x)
// 愛彌斯配達妮婭時兩人都開聚爆模態：算異常效應，達妮婭不再附加諧度偏移
const burst=m=>m.includes('愛彌斯')&&m.includes('達妮婭'),abnIn=m=>burst(m)||m.some(abn),shifts=m=>m.filter(x=>SHIFT.includes(x)&&!(x==='達妮婭'&&burst(m)))
// 心配漂泊者·導電時開電磁模態，沒有同奏
const chorus=m=>{const c=lead(m);return tags(c).includes('同奏')&&!(c==='心'&&m.includes('漂泊者·導電')&&!m.some(x=>x==='鎖暝'||x==='今汐'))}
// 響應同奏要有另一位帶同奏的隊友，只有一位時觸發不了
const duet=m=>chorus(m)&&m.filter(x=>tags(x).includes('同奏')).length>1
const LIKES=['普攻','重擊','共鳴技能','共鳴解放','聲骸技能','異常效應','同奏','諧度偏移']
// own＝只算主力自己靠異常效應打傷害（矩陣增幅、專怪）；深塔環境只要隊上有人能附加就有效
const abnLead=(c,m)=>abn(c)||['愛彌斯','贊妮'].includes(c)&&abnIn(m)
const traits=(m,own)=>{const c=lead(m),k=kinds(c);if(own?abnLead(c,m):abnIn(m))k.push('異常效應');if(chorus(m))k.push('同奏');if(shifts(m).length)k.push('諧度偏移');if(!own&&tags(c).includes('虛湮'))k.push('虛湮');if(!own&&tags(c).includes('震諧響應')&&k.includes('諧度偏移'))k.push('震諧');return k}
const proofOf=m=>(ENV.waste.proof||[]).find(p=>p.k.every(x=>m.includes(x))&&!(p.swap&&mine&&L.chain(p.k[0])>=p.swap))
const lowNow=p=>!!p.low&&!(p.ok&&mine&&L.chain(p.k[0])>=p.ok)
// 海墟信物：金、紫各挑一枚。有實戰紀錄的排首選，否則先金後紫
function tokens(m){
 const p=proofOf(m),g=ENV.waste.token.map(k=>({k,r:k.is(m)})).filter(x=>x.r).sort((a,b)=>b.r[0]-a.r[0])[0],list=[]
 if(g)list.push({n:g.k.n,gold:1,v:g.r[0],why:g.r[1]})
 for(const k of ENV.waste.purple){const w=k.is(m);if(w){list.push({n:k.n,v:/^狂歡者/.test(k.n)?.6:1.4,why:w});break}}
 if(p){const i=list.findIndex(x=>x.n===p.t),old=i>=0?list.splice(i,1)[0]:null,gold=/^那/.test(p.t),t={n:p.t,gold,v:Math.max(old?old.v:1.4,list[0]?.v||0),why:'推薦這隊帶它'+(old?'；'+old.why:'')+(lowNow(p)?'；'+p.low:'')};list.unshift(t)}
 return list
}
const token=m=>tokens(m)[0]
const tokImg=(n,s=44)=>{const k=[...ENV.waste.token,...ENV.waste.purple].find(x=>x.n===n);return k?'<img class="twTokImg '+(/^那/.test(n)?'gold':'purple')+'" src="img/t/'+k.img+'.webp" width="'+s+'" height="'+s+'" alt="" loading="lazy">':''}
// 矩陣專怪：主力不撞抗性、打法又對得上的首領
const bosses=t=>ENV.matrix.boss.length&&envLive('matrix')?ENV.matrix.boss:(t.boss||[]).map((b,i)=>({name:'首領 '+(i+1),...b})).filter(b=>b.down||b.like)
const bossV=(m,b)=>(b.down&&CH[lead(m)][2]===b.down&&!(b.free==='同奏'&&duet(m))?-4:0)+(b.like&&(b.free==='同奏'?duet(m):traits(m,1).includes(b.like))?3:0)
const bossFit=(m,bs)=>{if(!bs.length)return 0;const v=bs.map(b=>bossV(m,b));return Math.max(...v)*.6+v.reduce((a,b)=>a+b,0)/v.length*.6}

// 矩陣本期角色強化換算成隊伍傷害提升（估計）：主力約佔全隊傷害 75%、隊友各約 12%；全隊加成會和角色原有加成相加，實得約一半
const mxBuff=()=>envLive('matrix')?ENV.matrix.buff:{}
const teamHit=(b,c)=>!!b.team&&(b.el?CH[c][2]===b.el:kinds(c).includes(b.kind))
const mxUp=m=>{const B=mxBuff(),c=lead(m);let main=1,mate=0;for(const x of m){const b=B[x];if(!b)continue;if(x===c)main*=1+b.self/100;else mate+=.12*b.self/100;if(teamHit(b,c))main*=1+b.team/200}return 6*Math.log(1+.75*(main-1)+mate)}
const buffText=m=>{const B=mxBuff(),c=lead(m);return m.filter(x=>B[x]).map(x=>x+' +'+B[x].self+'%'+(teamHit(B[x],c)?'、開大後全隊'+(B[x].el||B[x].kind)+' +'+B[x].team+'%':'')).join('；')}

// ---- 存檔 ----
function plan(){
 const raw={...obj(L.p.tower)},s={},d={}
 // v5.2 以前左右塔 1～3 層是同一格，拆成三層
 for(const k of ['L','R'])if(obj(raw.slots)[k+'3']){const m=raw.slots[k+'3'],q={...raw.slots},e={...obj(raw.done)};for(const f of 'ABC'){q[k+f]??=m;if(e[k+'3'])e[k+f]=1}delete q[k+'3'];delete e[k+'3'];raw.slots=q;raw.done=e}
 for(const id of ALL){const m=obj(raw.slots)[id];if(Array.isArray(m)&&m.length&&m.length<4&&m.every(x=>Object.hasOwn(CH,x))&&new Set(m.map(base)).size===m.length)s[id]=m.slice()}
 const per=obj(raw.per);if(!raw.per&&raw.period)per.tower=raw.period
 for(const m in MODES)if(per[m]===ENV[m].from)for(const {id} of slotsOf(m))if(obj(raw.done)[id]&&s[id])d[id]=1
 const boss=per.matrix===ENV.matrix.from&&Array.isArray(raw.boss)?raw.boss.slice(0,4).map(b=>({down:Object.hasOwn(EL,obj(b).down||'')?b.down:'',like:LIKES.includes(obj(b).like)?b.like:''})):[]
 const mr=obj(raw.mx),now=per.matrix===ENV.matrix.from,mx={w:0,k:0,c:{}};if(now){mx.w=Math.min(99,Math.max(0,Math.trunc(+mr.w)||0));mx.k=Math.min(15,Math.max(0,Math.trunc(+mr.k)||0))}for(const [id] of [...(now?ENV.matrix.loop:[]),...ENV.matrix.dare])if(obj(mr.c)[id])mx.c[id]=1
 return {mx,boss,mode:Object.hasOwn(MODES,raw.mode||'')?raw.mode:'tower',slots:s,done:d,skip:!!raw.skip,all:!!raw.all,cap:Object.fromEntries(Object.entries(obj(raw.cap)).filter(([k,v])=>v===1||v===2))}
}
function put(t){L.p.tower={...t,per:Object.fromEntries(Object.keys(MODES).map(m=>[m,ENV[m].from]))};const ok=L.save();draw();return ok}
const allSlots=t=>slotsOf(t.mode).filter(s=>!(t.skip&&s.low))
// 隊數不限的欄位只顯示已排的隊伍，外加一格空位
const shown=t=>{let free=0;return allSlots(t).filter(s=>!s.grow||t.slots[s.id]||!free++)}
// 每位角色能用的額度：深塔 10 點疲勞、海墟 1 隊、矩陣 1 次（純輔助 2 次，可自行調整）
const capOf=(t,x)=>t.mode==='tower'?10:t.mode==='waste'?1:t.cap[base(x)]||envLive('matrix')&&ENV.matrix.cap[x]||(TWICE.includes(x)?2:1)
function used(t,except='',pool=''){const u={};for(const s of allSlots(t))if(s.pool===pool&&s.id!==except)for(const x of t.slots[s.id]||[])u[base(x)]=(u[base(x)]||0)+s.cost;return u}

// ---- 練習紀錄 ----
const logs=()=>obj(L.p.log)
const recOf=m=>{const r=logs()[guideKey(m)];return r&&Number.isFinite(r.n)&&r.n>0?r:null}
const sec=ms=>(ms/1000).toFixed(1)+' 秒'
const recText=r=>'練過 '+r.n+' 圈 · 全對 '+(r.clean||0)+' 圈'+(r.best&&(!r.m||(x=>!x||r.v===window.WuEasy.id(x))(matching(r.m)))?' · 最快 '+sec(r.best):'')
window.wuDrillLog=(members,ms,errs)=>{
 const all={...logs()},k=guideKey(members),r=obj(all[k])
 const v=window.WuEasy&&currentGuide?window.WuEasy.id(currentGuide):'';if(r.v!==v)r.best=0
 all[k]={v,n:Math.min(99999,(+r.n||0)+1),clean:Math.min(99999,(+r.clean||0)+(errs?0:1)),best:errs?(+r.best||0):Math.round(r.best?Math.min(r.best,ms):ms),last:Date.now(),m:members.slice()}
 const keys=Object.keys(all);if(keys.length>200)keys.sort((a,b)=>(all[a].last||0)-(all[b].last||0)).slice(0,keys.length-200).forEach(x=>delete all[x])
 L.p.log=all;L.save();const el=$('recLine');if(el)el.outerHTML=recLine(members)
}
const recLine=m=>{const r=recOf(m);return '<p class="recLine" id="recLine">'+(r?'<span>'+recText(r)+'</span>'+(r.clean>=3?'<b>✓ 熟練了，進遊戲打打看。打不過就回來按「打不過？」</b>':'<b>再全對 '+(3-(r.clean||0))+' 圈就算熟練</b>'):'還沒有練習紀錄。選「動手練」完整打完一圈就會記下來。')+'</p>'}
window.wuRecLine=recLine
window.wuRecTag=m=>{const r=recOf(m);return r?'<em class="tmRec'+(r.clean>=3?' ok':'')+'">'+(r.clean>=3?'熟練':'練過 '+r.n+' 圈')+'</em>':''}
window.wuTeamHas=m=>m.every(L.has)
const split=new Set;let setOpen=false
window.wuTeamNew=m=>!recOf(m)

// ---- 自動組隊：先填滿、再看屬性與隊伍 DPS（沒有數據的依社群評級推估），每位角色不超過 10 點疲勞 ----
// 自己的培養（算法在 workshop.js 的 grow）：主力看自身提升，隊友看帶給全隊的提升
let mine=true
const grown=(x,main,m)=>mine&&L.has(x)?L.grow(x,main,m):0
const grownText=x=>mine&&L.has(x)?(L.chain(x)?'，'+L.chain(x)+' 鏈':'')+(L.hasSign(x)?'，有專武'+(L.refOf(x)>1?'精 '+L.refOf(x):''):'')+(L.panelText(x)?'，'+L.panelText(x):''):''
function fit(m,s,live,bs){
 const c=lead(m),e=live&&s.env?ENV[s.mode][s.env]:null;let v=L.base(m)-(adhoc.get(m.join())||0)-(m.length===3&&!L.dpsOf(m)&&!m.some(x=>tags(x).includes('生存治療'))?.8:0)  // 沒有補師又沒有實測的隊往後排
 for(const x of m)v+=grown(x,x===c?1:0,m)
 if(e){if(e.up.includes(CH[c][2]))v+=.7;if(e.down.includes(CH[c][2]))v-=e.list?2:.8;v+=m.filter(x=>e.pick.includes(x)).length*.6}
 if(e&&e.like){const k=traits(m),w=e.like,two=k.includes('異常效應')&&k.includes('諧度偏移')&&w.異常效應&&w.諧度偏移;for(const x in w)if(k.includes(x)&&!(two&&x==='諧度偏移'))v+=w[x]} // 兩者解除的是同一個抗性，只算一次
 if(foeOf(s,live).includes(CH[c][2]))v-=2.4
 if(live&&s.mode==='waste'){const p=proofOf(m);v+=token(m).v+(p?lowNow(p)?.3:p.s?1.5:.7:0)+(p&&p.h===s.id?.5:0)}
 if(bs)v+=bossFit(m,bs)+mxUp(m)
 if(L.hasVideo(m))v+=.02;if(recOf(m))v+=.4
 return v
}
// 主力的屬性在這一層會被扛住（該層敵人同屬性，或環境寫明抗性較高）：自動組隊、推薦、換隊一律不放這種隊
const clash=(m,s,live=envLive(s.mode))=>{if(!live||!m||!m.length)return false;const x=CH[m.length===3?lead(m):m[0]][2],e=s.env&&ENV[s.mode][s.env];return foeOf(s,live).includes(x)||!!(e&&e.down&&e.down.includes(x))}
const foeOf=(s,live)=>live&&s.mode&&obj(ENV[s.mode].foe)[s.id]||[]
// 理由的統一寫法，順序固定：推薦誰、屬性抗性高低、加強什麼。副本規劃和換隊清單共用
const RES={up:x=>x+'在這裡抗性較低',down:x=>x+'在這裡抗性較高'}
function facts(m,s,live=envLive(s.mode)){
 const x=CH[lead(m)][2],e=live&&s.env?ENV[s.mode][s.env]:null,g=[],b=[]
 if(e){const k=m.filter(y=>e.pick.includes(y)),w=e.like?traits(m).filter(y=>e.like[y]):[];if(k.length)g.push('推薦'+k.map(esc).join('、'));if(e.up.includes(x))g.push(RES.up(x));if(w.length)g.push('加強'+w.join('、'))}
 if(e&&e.down.includes(x)||foeOf(s,live).includes(x))b.push(RES.down(x))
 return {g,b}
}
function why(m,s){
 const c=lead(m),{g,b}=facts(m,s),t=(L.D.tier[c]||[]).find(r=>r[0]==='輸出')||(L.D.tier[c]||[])[0]
 if(s.low&&!g.length&&!b.length)g.push('低樓層，用剩下的角色就夠')
 const dq=m.length===3&&L.dpsOf(m);return '<p class="twWhy">主力 '+esc(c)+(dq?'，'+L.wan(dq.pick[0])+' DPS':'')+(dq?(x=>x?'（'+x.replace(/^[，、・·\s]+/,'')+'）':'')(grownText(c)):grownText(c))+(g.length?'：<b>'+g.join('；')+'</b>':'')+(b.length?(g.length?'　':'：')+'<i>⚠ '+b.join('；')+'</i>':'')+(m.length===3&&!L.teamRows.some(r=>r.i!==-5&&guideKey(r.m)===guideKey(m))?'　<span class="twOwn">攻略沒列這隊，是用你有的角色搭的'+(x=>x?'：'+x:'')(giveText(m))+'</span>':'')+'</p>'
}
// 低樓層沒有完整隊伍可用時，改派還有疲勞的單人主力；第 3 層再加一位輔助
function soloFill(t,pick,own){
 const all={...t,slots:{...t.slots,...pick}},pool=L.roster.filter(x=>!own||L.has(x)),role=(x,k)=>(L.D.tier[x]||[]).some(r=>r[0]===k)
 for(const s of allSlots(t).filter(s=>s.low&&!all.slots[s.id]).sort((a,b)=>b.cost-a.cost)){
  const u=used(all),ok=x=>(u[base(x)]||0)+s.cost<=10&&!clash([x],s),by=k=>pool.filter(x=>ok(x)&&role(x,k)).sort((a,b)=>(u[base(a)]||0)-(u[base(b)]||0)||tier(a,k)-tier(b,k))
  const a=by('輸出')[0]||by('混合')[0];if(!a)continue
  const m=[a];if(s.low===2){const amp=x=>{const g=giveOf(x,a);return g.v(g.n)+g.v(g.t)+(g.f?g.f[1]:0)},h=pool.filter(x=>ok(x)&&base(x)!==base(a)&&!role(x,'輸出')&&amp(x)).sort((x,y)=>amp(y)-amp(x)||(u[base(x)]||0)-(u[base(y)]||0))[0]||by('輔助').find(x=>base(x)!==base(a)&&tags(x).includes('生存治療'));if(h&&!clash([a,h],s))m.push(h)}
  all.slots[s.id]=pick[s.id]=m
 }
}
const front=m=>{const c=lead(m);return m[0]===c?m:[c,...m.filter(x=>x!==c)]}
// 攻略沒列、但拿你有的角色搭得起來的隊伍。第一輪：同一組搭檔換成你有的補師，或傷害種類對得上的隊友；第二輪：前面排完還有空格，才用剩下的人補
// 下場後給隊友的傷害加深，取自遊戲內技能原文（4.0）。next＝只給下一位上場的人，換走就消失，所以主C一次只吃得到一位；team＝全隊都有
// [種類, 幾 %, 要主C有這個標籤才成立]
const OUT={next:{白芷:[['全',15]],散華:[['普攻',38]],桃祈:[['共鳴技能',38]],燈燈:[['共鳴技能',38]],莫特斐:[['重擊',38]],鑒心:[['共鳴解放',38]],尤諾:[['重擊',50]],仇遠:[['聲骸技能',50]],丹瑾:[['湮滅',23]],秋水:[['氣動',23]],吟霖:[['導電',20],['共鳴解放',25]],長離:[['熱熔',20],['共鳴解放',25]],折枝:[['冷凝',20],['共鳴技能',25]],洛可可:[['湮滅',20],['普攻',25]],布蘭特:[['熱熔',20],['共鳴技能',25]],坎特蕾拉:[['湮滅',20],['共鳴技能',25]],露帕:[['熱熔',20],['普攻',25]],弗洛洛:[['湮滅',20],['重擊',25]],鎖暝:[['導電',20],['共鳴技能',25,'同奏']],琳奈:[['全',15],['共鳴解放',25]],安娜:[['全',15],['普攻',25],['全',25,'震諧響應']],達妮婭:[['全',15],['全',25,'集諧響應']],蕾貝卡:[['全',15],['重擊',35]],奧古斯塔:[['全',15]],露西:[['普攻',25]],洛瑟菈:[['聲骸技能',50]],'漂泊者·導電':[['全',25,'霜漸|虛湮|風蝕|光噪|電磁']]},
 team:{維里奈:[['全',15]],守岸人:[['全',15]],卜靈:[['全',15]],莫寧:[['全',25]],莉莉:[['全',25]],穗穗:[['全',25]],心:[['全',20,'同奏'],['導電',20,'電磁']],愛彌斯:[['全',10]],夏空:[['風蝕',100,'風蝕']],'漂泊者·氣動':[['風蝕',30,'風蝕']],菲比:[['光噪',100,'光噪']],洛瑟菈:[['霜漸',60,'霜漸']],千咲:[['異常效應',30,'霜漸|虛湮|風蝕|光噪|聚爆|電磁']],卡提希婭:[['氣動',17]],緋雪:[['冷凝',20,'霜漸']],贊妮:[['衍射',20]],'秧秧·玄翎':[['湮滅',20,'虛湮']]}}
// 主C靠什麼機制打傷害：隊友能幫忙疊就算有用（取自技能原文，例：今汐要靠協同攻擊疊韶光，大龍倍率差到兩倍以上）
const NEED={今汐:['協同攻擊',45,'的協同攻擊幫忙疊韶光'],卡提希婭:['風蝕',40,'能附加風蝕'],贊妮:['光噪',40,'能附加光噪'],緋雪:['霜漸',40,'能附加霜漸'],'秧秧·玄翎':['虛湮|電磁|風蝕|光噪|霜漸',30,'能附加異常效應'],清宵:['集諧響應',30,'能幫忙觸發集諧'],'陸·赫斯':['集諧響應',30,'能幫忙觸發集諧'],愛彌斯:['震諧響應|聚爆',30,'能幫忙觸發震諧或聚爆'],露西:['駭破響應',40,'能幫忙觸發駭破'],西格莉卡:['聲骸技能傷害',20,'也打聲骸技能傷害']}
const feeds=(x,c)=>{const n=NEED[c];return n&&x!==c&&(n[0].split('|').some(k=>tags(x).includes(k))||c==='今汐'&&x==='白芷')?n:null}
// 主C的傷害種類：定位標籤沒寫的補上（遊戲內技能說明「此次傷害為…」）
const TYPED={'漂泊者·湮滅':['普攻'],凌陽:['普攻','共鳴技能'],熾霞:['共鳴技能'],卡提希婭:['普攻']}
const typesOf=c=>[...new Set([CH[c][2],...kinds(c),...(TYPED[c]||[])])]
// x 能給 c 什麼：只留 c 用得到的。種類加成打八折，因為主C不是每一下都是那一種
const giveOf=(x,c)=>{const k=typesOf(c),g=tags(c),pick=l=>(l||[]).filter(([w,,need])=>(!need||need.split('|').some(n=>g.includes(n)))&&(w==='全'||w===need||need||k.includes(w)));const n=pick(OUT.next[x]),t=pick(OUT.team[x]);const f=feeds(x,c);return {n,t,f,v:l=>l.reduce((s,[w,p])=>s+(w==='全'||w===CH[c][2]?p:p*.8),0)}}
const helps=(x,c)=>{const g=giveOf(x,c);return [...g.n,...g.t,...(g.f?[g.f]:[])]}
// 攻略列在一起不代表是搭檔：兩位都是主力、又沒有加成也不同體系的（例：熾霞和安可都等露帕加成），不算
const useful=(x,c)=>helps(x,c).length>0||!(L.D.tier[x]||[]).some(r=>r[0]==='輸出')||['同奏','電磁'].some(k=>tags(x).includes(k)&&tags(c).includes(k))
// 整隊給主C多少加深：全隊型相加，「下一位」型只算最高的一位
const gainOf=m=>{const c=lead(m),o=m.filter(x=>x!==c).map(x=>giveOf(x,c));return o.reduce((s,g)=>s+g.v(g.t),0)+Math.max(0,...o.map(g=>g.v(g.n)))+Math.max(0,...o.map(g=>g.f?g.f[1]:0))}
const WHAT=w=>w==='全'?'傷害':w+'傷害'
const giveText=m=>{const c=lead(m),l=m.filter(x=>x!==c).map(x=>{const g=giveOf(x,c),s=[],add=(l,p)=>{const by={};for(const [w,v] of l)by[w]=(by[w]||0)+v;const y=Object.entries(by).map(([w,v])=>WHAT(w)+' +'+v+'%').join('、');if(y)s.push(p+y)};if(g.f)s.push(g.f[2]);add(g.n,'下場後給下一位');add(g.t,'給全隊');if(tags(x).includes('生存治療'))s.push('會補血');return s.length?esc(x)+s.join('，'):L.teamRows.some(r=>r.m.length===3&&r.m.includes(x)&&lead(r.m)===c)&&useful(x,c)?esc(x)+'是攻略有列的搭檔':esc(x)+'只是墊檔，沒有加成'});const o=window.WuOfficial?.[c]?.team,w=o&&l.some(y=>y.endsWith('沒有加成'))?o[0].filter(y=>!m.includes(y)&&!L.has(y)).slice(0,2):[];return l.join('；')+(w.length?'。這位主力最該補的搭檔：'+w.map(esc).join('、'):'')}
const adhoc=new Map
function rows(own,rest){
 const out=L.teamRows.filter(r=>!own||r.m.every(L.has)).map(r=>front(r.m));if(!own){for(const m of out)adhoc.delete(m.join());return out}
 const best={};for(const m of out)if(m.length===3){const c=lead(m);best[c]=Math.max(best[c]||0,L.offRank(m))}
 const ease=c=>L.OFF_LOSS[best[c]||0]  // 官方優先只在同一位主C之間比；湊不出官方隊的主C不扣分，免得好主C被擠掉
 for(const m of out)if(m.length===3)adhoc.set(m.join(),-ease(lead(m)))
 const mine=L.roster.filter(L.has);if(mine.length>28)return out  // 角色多的人攻略列的隊就排得滿
 const role=(x,k)=>(L.D.tier[x]||[]).some(r=>r[0]===k),seen=new Set(out.map(guideKey)),heal=mine.filter(x=>tags(x).includes('生存治療')&&role(x,'輔助'))
 const led=new Set(out.filter(m=>m.length===3).map(lead)),pairs=new Set
 for(const r of L.teamRows)if(r.m.length===3){const c=lead(r.m);for(const x of r.m)if(x!==c&&!(tags(x).includes('生存治療')&&role(x,'輔助')))pairs.add(c+x)}
 const add=(c,x,h,v)=>{const m=[c,x,h];if(new Set(m.map(base)).size<3||seen.has(guideKey(m))||lead(m)!==c)return;seen.add(guideKey(m));adhoc.set(m.join(),v-ease(c));out.push(m)}
 const subs=c=>mine.filter(x=>x!==c&&!heal.includes(x)&&base(x)!==base(c))
 for(const c of mine)if(role(c,'輸出'))for(const x of subs(c)){
  const listed=pairs.has(c+x)&&useful(x,c),fit=helps(x,c).length&&!role(x,'輸出'),alone=!led.has(c)&&!subs(c).some(y=>pairs.has(c+y)&&useful(y,c)||helps(y,c).length&&!role(y,'輸出'))  // 完全沒有合適搭檔的主力也要能上場
  for(const h of heal){const short=Math.max(0,45-gainOf([c,x,h]))*.025;if(listed)add(c,x,h,.4+tier(h)*.1);else if(fit&&(rest||!led.has(c)))add(c,x,h,.5+short+tier(h)*.1);else if(alone&&!role(x,'輸出')&&(rest||tier(c,'輸出')<=1.5))add(c,x,h,.8+tier(h)*.1+tier(x)*.1)}  // 隊友給不了主C加成就不排；主C完全沒有搭檔時才找人墊檔，並在畫面上講明
 }
 return out
}
function autoFill(t,axis,rest){
 const own=mine=!t.all,live=envLive(t.mode),bs=t.mode==='matrix'?bosses(t):null,list=rows(own,rest).filter(m=>!axis||matching(m)),pick={},todo=allSlots(t).filter(s=>!t.slots[s.id])
 for(const pool of new Set(todo.map(s=>s.pool))){
  // 用陣列記每位角色用掉多少，狀態是否重複靠加總出來的編號比，手機上比逐一組字串快很多
  const ix=new Map,at=b=>{let i=ix.get(b);if(i===undefined)ix.set(b,i=ix.size);return i},u0=used(t,'',pool);for(const k in u0)at(k)
  const L3=list.map(m=>({m,k:m.join(),b:m.map(x=>at(base(x))),cap:m.map(x=>capOf(t,x))})),N=ix.size,R=[];let sd=12345;for(let i=0;i<N;i++){sd=sd*48271%2147483647;const a=sd;sd=sd*48271%2147483647;R.push(a*16384+sd%16384)}
  const s0=new Uint8Array(N);let h0=0;for(const k in u0){s0[at(k)]=u0[k];h0+=u0[k]*R[at(k)]}
  let beam=[{u:s0,h:h0,v:0,pick:{}}],idle=0;const twin={},fits=new Map;if(t.mode==='tower')for(const s of allSlots(t))(twin[s.env]||=[]).push(s.id)
  for(const s of todo.filter(x=>x.pool===pool).sort((a,b)=>b.w-a.w)){
   const fk=t.mode==='tower'?s.env+'/'+foeOf(s,live).join():s.id;let fl=fits.get(fk);if(!fl)fits.set(fk,fl=L3.filter(c=>!clash(c.m,s,live)).map(c=>({c,f:20+fit(c.m,s,live,bs)})))
   const cand=fl.map(({c,f})=>({m:c.m,b:c.b,k:c.k,lim:c.cap.map(x=>x-s.cost),h:s.cost*c.b.reduce((n,i)=>n+R[i],0),v:f*s.w})).sort((a,b)=>b.v-a.v),tw=(twin[s.env]||[]).filter(k=>k!==s.id),H=[]
   const ok=(u,c)=>{for(let i=0;i<c.b.length;i++)if(u[c.b[i]]>c.lim[i])return false;return true},before=(a,b)=>a.v>b.v||a.v===b.v&&(a.si<b.si||a.si===b.si&&a.q<b.q)
   const push=x=>{let i=H.length;H.push(x);while(i){const p=i-1>>1;if(!before(x,H[p]))break;H[i]=H[p];i=p}H[i]=x},pop=()=>{const r=H[0],x=H.pop(),n=H.length;if(n){let i=0;for(;;){let k=2*i+1;if(k>=n)break;if(k+1<n&&before(H[k+1],H[k]))k++;if(!before(H[k],x))break;H[i]=H[k];i=k}H[i]=x}return r}
   // 每個狀態只看最好的 48 隊，而且用到才往下找；整格不必先排完上萬種組合
   const step=w=>{while(w.left>0&&w.q<cand.length){const q=w.q++,c=cand[q];if(!ok(w.st.u,c))continue;w.left--;if(w.same&&w.same.includes(c.k))continue;push({w,st:w.st,c,v:w.st.v+c.v,si:w.si,q});return}}
   beam.forEach((st,si)=>{const l=tw.map(k=>(st.pick[k]||t.slots[k])?.join()).filter(Boolean),w={st,si,q:0,left:48,same:l.length?l:null};push({st,c:null,v:st.v,si,q:-1});if(w.same)cand.forEach((c,q)=>{if(w.same.includes(c.k)&&ok(st.u,c))push({st,c,v:st.v+c.v+2*s.w,si,q})});step(w)})
   const seen=new Set();beam=[]
   while(H.length){
    const x=pop();if(x.w)step(x.w)
    const h=x.st.h+(x.c?x.c.h:0);if(seen.has(h))continue;seen.add(h)
    let u=x.st.u;if(x.c){u=u.slice();for(const i of x.c.b)u[i]+=s.cost}
    beam.push({u,h,v:x.v,pick:x.c?{...x.st.pick,[s.id]:x.c.m}:x.st.pick});if(beam.length>=(s.grow?90:240))break
   }
   if(s.grow&&!beam[0].pick[s.id]&&++idle>1)break // 沒有隊伍能再加了
  }
  Object.assign(pick,beam[0].pick)
 }
 if(own&&!rest&&todo.some(s=>!s.low&&!s.grow&&!pick[s.id]))Object.assign(pick,autoFill({...t,slots:{...t.slots,...pick}},axis,true).pick)
 if(t.mode==='tower'&&!axis&&!rest)soloFill(t,pick,own)
 return {pick,todo:todo.filter(s=>!s.grow)}
}
// ---- 練軸器的推薦：照自己有的角色，把深塔、海墟、矩陣要用的隊伍直接列出來練 ----
// 已經在副本組隊排好的先列；其餘的格子只從有完整打法的隊伍裡挑，疲勞和上場次數一樣會算
let dpMode='tower',dpAll=false
const dpMemo={}
function drillPicks(mode){
 const t=plan(),any=L.roster.some(L.has),sig=JSON.stringify([t.slots,t.cap,t.boss,L.p.owned,L.p.arms,L.p.refine,L.p.panels])
 if(dpMemo[mode]?.sig===sig)return dpMemo[mode]
 const q={...t,mode,all:!any,skip:false,slots:{}},mineT=new Set
 for(const s of slotsOf(mode)){const m=t.slots[s.id];if(m&&m.length===3&&matching(m)&&(!any||m.every(L.has))&&!clash(m,s)){q.slots[s.id]=m;mineT.add(s.id)}}
 Object.assign(q.slots,autoFill(q,true).pick)
 const by=new Map
 for(const s of slotsOf(mode)){const m=q.slots[s.id];if(!m)continue;const k=guideKey(m),o=by.get(k);if(o){o.s.push(s);o.mine||=mineT.has(s.id)}else by.set(k,{m,s:[s],mine:mineT.has(s.id)})}
 const list=[...by.values()].map(o=>{const c={};for(const s of o.s)(c[s.pool||s.where.replace(/ ?第.*$/,'')]||=[]).push(s);return {...o,where:Object.entries(c).map(([k,v])=>mode==='tower'?k+' 第 '+v.map(numOf).join('、')+' 層':mode==='waste'?k:MODES.matrix.cols.find(x=>x.pool===k)?.name||k).join('，')}})
 return dpMemo[mode]={sig,any,list}
}
// 還湊不出隊伍時：找只差一位（沒有就差兩位）的隊伍，讓人先練、也知道缺誰
function nearHtml(){
 const c=L.axRows().map(r=>({m:r.m,miss:r.m.filter(n=>!L.has(n))})),n=Math.min(...c.map(x=>x.miss.length)),seen=new Set
 const l=c.filter(x=>x.miss.length===n&&!seen.has(guideKey(x.m))&&seen.add(guideKey(x.m))).slice(0,3)
 if(!l.length)return '<p class="empty">從下面的全部隊伍挑一隊就能練。</p>'
 return '<p class="dpNote">你有的角色還差 '+n+' 位才能湊成一隊。這幾隊最接近，可以先練起來。</p><div class="dpList">'+l.map(x=>'<button type="button" class="tmCard dp near" data-dpgo="'+x.m.map(esc).join('|')+'"><span class="tmFaces">'+x.m.map(k=>face(k,50).replace('<img','<img'+(L.has(k)?'':' data-lack="1"'))).join('')+'</span><b>'+x.m.map(esc).join(' / ')+'</b><small><u>還差 '+x.miss.map(esc).join('、')+'</u><span class="dpBy">'+axTag(x.m)+'</span></small></button>').join('')+'</div>'
}
// 兩種標籤怎麼看，首頁和副本組隊共用
// 自動組隊後排不到的樓層，只記在這次瀏覽；勾選有變就不再顯示
let lack=null;const rosterKey=t=>(t.all?'*':'')+L.roster.filter(L.has).join(),shortOf=(s,t)=>!!lack&&lack.ids.has(s.id)&&lack.k===rosterKey(t)
const LEG='<p class="twLeg"><span><i class="lo"></i>抗性較低：用這個屬性打比較痛</span><span><i class="hi"></i>抗性較高：用這個屬性打比較不痛</span><span><i class="lk"></i>加強某打法：會這種打法的隊伍傷害更高，自動組隊會幫你挑</span></p>',LEG2=LEG.replace('</p>','<span><i class="tr"></i>疲勞：每位角色一期有 10 點，上場就會扣，扣完要等下一期</span></p>')
const axTag=m=>{const a=window.WuEasy.about(matching(m));return a.type+'軸 '+window.WuEasy.stars(a.star)}
const dpName={tower:'深塔',waste:'海墟',matrix:'矩陣'}
window.wuAdhoc=()=>{const by=new Set,v=m=>L.base(m)-(adhoc.get(m.join())||0);return rows(true).filter(m=>m.length===3&&matching(m)).sort((a,b)=>v(b)-v(a)).filter(m=>!by.has(m[0])&&by.add(m[0]))}
window.wuDrillPicks=()=>{
 const el=$('drillPicks');if(!el)return
 const {any,list}=drillPicks(dpMode),live=envLive(dpMode),show=dpAll?list:list.slice(0,6)
 el.innerHTML='<h3>'+(any?'照你的角色，這期推薦練這些':'這期推薦練這些')+'</h3>'+(any?'':'<p class="dpNote">你還沒勾角色，先用全部角色推薦。<a href="#workshop">去勾我有的角色</a></p>')+
 '<div class="seg" role="group" aria-label="哪一種副本">'+Object.keys(dpName).map(m=>'<button type="button" data-dpmode="'+m+'" aria-pressed="'+(m===dpMode)+'">'+dpName[m]+'</button>').join('')+'</div>'+(show.length?'<p class="dpNote star">星越少越好按，新手從 1 顆星開始就好。</p>':'')+
 (show.length?'<div class="dpList">'+show.map(o=>{const g=live?facts(o.m,o.s[0]).g.filter(x=>!x.startsWith('推薦')):[];return '<button type="button" class="tmCard dp" data-dpgo="'+o.m.map(esc).join('|')+'"><span class="tmFaces">'+o.m.map(x=>face(x,50)).join('')+'</span><b>'+o.m.map(esc).join(' / ')+'</b><small><u>'+esc(o.where)+'</u>'+(o.mine?'<u class="my">你組好的</u>':'')+(g.length?g.join('；'):'')+'<span class="dpBy">'+axTag(o.m)+'<span class="dpFrom">軸來自 '+esc(window.WuEasy.byOf(matching(o.m)))+'</span></span></small>'+(window.wuRecTag(o.m)||'<em class="tmRec new">還沒練過</em>')+'</button>'}).join('')+'</div>'
 :nearHtml())+
 (list.length>show.length?'<button type="button" class="btn dpMore" data-dpall="1">再看 '+(list.length-show.length)+' 隊</button>':'')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('#drillPicks button');if(!b)return
 if(b.dataset.dpmode){dpMode=b.dataset.dpmode;dpAll=false;window.wuDrillPicks()}
 else if(b.dataset.dpall){dpAll=true;window.wuDrillPicks()}
 else if(b.dataset.dpgo)pickTeam(b.dataset.dpgo.split('|'))
})
addEventListener('hashchange',()=>{if(location.hash==='#teams'&&!$('pickBody').hidden)window.wuDrillPicks()})
// 還排不滿時：剩下的疲勞能用的隊伍裡，找缺最少角色的三隊
function helpers(t){
 const empty=shown(t).filter(s=>!t.slots[s.id]);if(!empty.length||t.all)return []
 const pool=empty[0].pool,u=used(t,'',pool),cost=Math.min(...empty.filter(s=>s.pool===pool).map(s=>s.cost)),by={}
 for(const r of L.teamRows){const miss=r.m.filter(x=>!L.has(x));if(!miss.length||miss.some(x=>x.startsWith('漂泊者'))||!r.m.every(x=>(u[base(x)]||0)+cost<=capOf(t,x)))continue
  const k=miss.slice().sort().join('|');if(!by[k]||fit(r.m,{},false)>fit(by[k].m,{},false))by[k]={m:r.m,miss}}
 return Object.values(by).sort((a,b)=>a.miss.length-b.miss.length||fit(b.m,{},false)-fit(a.m,{},false)).slice(0,3)
}

// ---- 畫面 ----
const left=ms=>timeLeft(ms),face=(x,sz=40)=>'<img src="'+iconOf(x)+'" width="'+sz+'" height="'+sz+'" alt="" loading="lazy">'
const el=(x,c)=>'<span class="twEl '+c+'" style="--el:'+elVar(x)+'">'+x+(c==='up'?'抗性較低（−10%）':'抗性較高（+10%）')+'</span>'
function envHtml(m,k){
 const e=k&&ENV[m][k];if(!e||!envLive(m))return ''
 if(e.list)return '<div class="twEnv">'+e.list.map(([a,x])=>'<div><b>'+a+'</b>'+x.map(y=>'<span class="twEl down" style="--el:'+elVar(y)+'">'+y+'抗性較高</span>').join('')+'</div>').join('')+'</div>'
 return '<div class="twEnv"><div>'+e.up.map(x=>el(x,'up')).join('')+e.down.map(x=>el(x,'down')).join('')+(e.up.length?'':Object.keys(e.like||{}).map(x=>'<span class="twEl like">加強'+x+'</span>').join(''))+'</div><details class="fold twRule"><summary>這裡的規則</summary><p>'+e.note+'</p><small>推薦'+e.pick.map(esc).join('、')+'</small></details></div>'
}
// 同一個環境有好幾種過法：每種加成各挑一隊，不夠三隊再補不同主力的
const WAYS=x=>'加強'+x
function waysOf(k,own){
 const e=ENV.tower[k],s={mode:'tower',env:k,id:''},all=rows(own).filter(m=>!clash(m,s,true)).map(m=>({m,v:fit(m,s,true)})).sort((a,b)=>b.v-a.v),out=new Map
 const add=(x,t)=>{const g=guideKey(x.m),o=out.get(g);if(o)o.t.push(t);else out.set(g,{m:x.m,t:t?[t]:[]})}
 for(const w of [...Object.keys(e.like||{}),...e.up]){const x=all.find(({m})=>e.up.includes(w)?CH[lead(m)][2]===w:traits(m).includes(w));if(x)add(x,e.up.includes(w)?RES.up(w):WAYS(w))}
 for(const x of all){if(out.size>=3)break;if(L.dpsOf(x.m)&&![...out.values()].some(o=>lead(o.m)===lead(x.m)))out.set(guideKey(x.m),{m:x.m,t:traits(x.m).filter(w=>e.like[w]).map(WAYS)})}
 return [...out.values()].slice(0,5)
}
const waysOpen=new Set
function waysHtml(t,g){
 if(!envLive('tower'))return ''
 const fl=g.slots.filter(s=>!s.low),list=waysOf(g.env,!t.all).filter(({m})=>fl.some(s=>!clash(m,{...s,mode:'tower'},true)));if(list.length<2)return ''
 return '<details class="twWays" data-ways="'+g.env+'"'+(waysOpen.has(g.env)?' open':'')+'><summary>這裡有 '+list.length+' 隊都適合，看其他選擇</summary><ul>'+list.map(({m})=>{const why=facts(m,{mode:'tower',env:g.env,id:''}).g.filter(y=>!y.startsWith('推薦')),d=L.dpsOf(m),x=CH[lead(m)][2];return '<li><small>'+(why.length?why.join('；'):'這裡沒有特別加強，靠本身輸出高')+'</small><div class="twWay"><span class="tmFaces">'+m.map(y=>face(y,34)).join('')+'</span><b>'+m.map(esc).join(' / ')+(d?'<em>'+L.wan(d.pick[0])+' DPS</em>':'')+'</b></div><div class="twPut">'+fl.filter(s=>!clash(m,{...s,mode:'tower'},true)||t.slots[s.id]?.join()===m.join()).map(s=>{const on=t.slots[s.id]?.join()===m.join(),bad=foeOf({...s,mode:'tower'},true).includes(x);return '<button type="button" data-twway="'+s.id+'" data-m="'+m.map(esc).join('|')+'" aria-pressed="'+on+'"'+(bad?' class="no" title="'+x+'在這層抗性較高"':'')+'>'+(on?'✓ ':'放')+s.t.replace(/ /g,'')+(bad?'（'+x+'抗性較高）':'')+'</button>'}).join('')+'</div></li>'}).join('')+'</ul></details>'
}
const tokHtml=m=>tokens(m).map((k,i)=>'<div class="twTok'+(k.gold?' gold':' purple')+'">'+tokImg(k.n)+'<p><b>'+(i?'備選':'首選')+'信物　'+k.n+'</b>'+esc(k.why)+'</p></div>').join('')
const tokList=(k,c)=>'<ul class="'+c+'">'+k.map(k=>'<li>'+tokImg(k.n,52)+'<div><b>'+k.n+'</b><span>'+k.eff+'</span><small>適合：'+k.fit+'</small></div></li>').join('')+'</ul>'
const toksHtml=()=>'<div class="twToks"><h2>金色信物<small>本期 3 枚，每期更換</small></h2>'+tokList(ENV.waste.token,'gold')+'<h2>紫色信物<small>共 6 枚，不隨每期輪換</small></h2>'+tokList(ENV.waste.purple,'purple')+'<p class="hint">第 12 層不限使用次數，其他層金、紫信物每枚最多用 2 次（珍奇契約不限），用完就換每隊的備選。</p></div>'
// 矩陣每隊：該選哪類增幅、適合打哪隻首領
function mxHtml(m,bs,sup){
 const c=lead(m),k=traits(m,1),good=bs.map(b=>[b,bossV(m,b)]).filter(x=>x[1]>0).map(x=>x[0].name),bad=bs.filter(b=>bossV(m,b)<0).map(b=>b.name)
 return '<p class="twWhy">主力 '+esc(c)+'（'+CH[c][2]+grownText(c)+'）'+(sup?'':envLive('matrix')?'：<b>增幅選'+ampOf(m)[0]+'</b>':'：<b>增幅選加強'+(k.length?k.join('、')+'，或':'')+'全傷害的</b>')+'</p>'+(buffText(m)?'<p class="twWhy">本期強化：<b>'+esc(buffText(m))+'</b></p>':'')+(good.length||bad.length?'<p class="twWhy">'+(good.length?'<b>專打 '+good.map(esc).join('、')+'</b>':'')+(bad.length?(good.length?'　':'')+'<i>⚠ 避開 '+bad.map(esc).join('、')+'（'+CH[c][2]+'抗性較高）</i>':'')+'</p>':'')
}
function bossHtml(t){
 const fixed=ENV.matrix.boss.length>0&&envLive('matrix'),bs=bosses(t),teams=[...new Map(slotsOf('matrix').map(s=>[s,t.slots[s.id]]).filter(x=>x[1]).map(([s,m])=>[guideKey(m),{s,m}])).values()]
 const sel=(i,k,list,v)=>'<select data-twboss="'+i+'" data-k="'+k+'" aria-label="首領 '+(i+1)+' '+(k==='down'?'抗性':'加強的打法')+'"><option value="">'+(k==='down'?'抗性較高：不清楚':'加強：不清楚')+'</option>'+list.map(x=>'<option'+(x===v?' selected':'')+' value="'+x+'">'+(k==='down'?x+'抗性較高':'加強'+x)+'</option>').join('')+'</select>'
 const rank=b=>teams.map(x=>({...x,v:bossV(x.m,b)})).filter(x=>x.v>=0).sort((a,c)=>c.v-a.v||L.base(c.m)+mxUp(c.m)-L.base(a.m)-mxUp(a.m)).slice(0,3)
 const row=(b,i)=>'<li><b>'+esc(b.name)+'</b>'+(fixed?'<span class="twFix">'+(b.down?'<span class="twEl down" style="--el:'+elVar(b.down)+'">'+b.down+'抗性較高</span>':'<span class="twEl">沒有特別抗性</span>')+(b.like?'<span class="twEl like">加強'+b.like+'</span>':'')+'</span>':'<span class="twSel">'+sel(i,'down',Object.keys(EL),b.down)+sel(i,'like',LIKES,b.like)+'</span>')+(fixed&&b.tip?'<small class="twTip">'+esc(b.tip)+'</small>':'')+(b.down||b.like?'<small>'+(teams.length?'派：'+(rank(b).map(x=>x.m.map(esc).join('・')).join('　｜　')||'目前組的隊伍都撞到抗性'):'組好隊伍後，這裡會列出最適合的三隊')+'</small>':'')+'</li>'
 return '<details class="twSum twBoss"'+(bs.length?' open':'')+'><summary>專怪：哪一隊打哪隻首領</summary><p class="hint">'+(fixed?'':(notYet('matrix')?'本期第一階段 12/29 04:00 開放，首領與增幅那時才看得到。':'本期首領資料還在整理。')+'在遊戲內看到首領後，把抗性較高的屬性和加強的打法選進來，自動組隊就會一起考慮。')+'</p>'+(fixed&&ENV.matrix.amp?'<p class="hint">本期四種增幅：'+ENV.matrix.amp.map(a=>'<b>'+a[0]+'</b>　'+a[1]).join('<br>')+'</p><p class="hint">第 5 隻是矩陣奇藏，沒有特別抗性，打它的分數 ×1.1，擊敗再加 1,000 分。</p><p class="hint"><b>本期強化的角色</b>　最終傷害 +25%：'+Object.keys(ENV.matrix.buff).filter(x=>!ENV.matrix.buff[x].team).join('、')+'<br>最終傷害 +20%，開大後全隊再加成 30 秒：'+Object.entries(ENV.matrix.buff).filter(([,b])=>b.team).map(([x,b])=>x+'（'+(b.el||b.kind)+' +'+b.team+'%）').join('、')+'<br>蕾貝卡本期可上場 2 次。自動組隊都會算進去。</p>':'')+'<ul>'+(fixed?bs:Array.from({length:4},(_,i)=>({name:'首領 '+(i+1),...(t.boss[i]||{down:'',like:''})}))).map(row).join('')+'</ul></details>'
}
// 算力支援（奇點擴張，每階段 2 次）：選了它就不能再選四種增幅，並用掉 3 位還沒上場的限定五星；常駐五星與漂泊者不能選
const SUP={up:1.45,times:2,need:3},STAY=['凌陽','安可','卡卡羅','鑒心','維里奈']
const limited=x=>obj(L.D.heroes[x]).rar==='5★'&&!STAY.includes(x)&&base(x)!=='漂泊者'
// 這隊原本吃得到的最好增幅（估計，主力約佔 75%）：+45% 要扣掉這個才是真的多出來的
function ampOf(m){
 const c=lead(m),k=kinds(c),hit=(v,part=1)=>1+.75*part*v,sh=shifts(m),o=[['通用強化',1.2*(k.includes('共鳴技能')?hit(.2,.7):1)]]
 if(abnIn(m))o.push(['異常效應強化',1.25*(burst(m)?hit(.8,.6):1)])
 if(k.includes('聲骸技能'))o.push(['基礎傷害強化',hit(.65,.7)])
 if(duet(m)||['景燃','奧古斯塔'].includes(c))o.push(['基礎傷害強化',1.25])  // 同奏、護盾
 if(sh.length)o.push(['諧度破壞強化',1.25*(m.some(x=>tags(x).includes('震諧響應'))?1.3:m.includes('安娜')?1.2:1)])
 const fit=x=>x[1]*(x[0]==='通用強化'?.93:1);return [o.sort((a,b)=>fit(b)-fit(a))[0][0],Math.max(...o.map(x=>x[1]))]  // 差不多時選專門的，和攻略建議一致
}
const worth=(x)=>Math.min(tier(x,'輸出'),tier(x,'輔助'),tier(x))
const teamD=m=>Math.exp((L.base(m)+m.reduce((v,x)=>v+grown(x,x===lead(m)?1:0,m),0)+mxUp(m))/6)
// 給一組奇點擴張的隊伍，算出算力支援該給誰、換掉誰；增幅本來就很合的隊幾乎沒賺，不建議用
function supPlan(t){
 mine=!t.all
 const xs=slotsOf('matrix').filter(s=>s.pool==='X'&&t.slots[s.id]&&t.slots[s.id].length===3).map(s=>({id:s.id,t:s.t,m:t.slots[s.id]})),u=used({...t,mode:'matrix'},'','X')
 const free=L.roster.filter(x=>(t.all||L.has(x))&&!u[base(x)]&&limited(x)).sort((a,b)=>worth(b)-worth(a))
 let sum=0;for(const x of xs){x.d=teamD(x.m);x.a=ampOf(x.m);x.g=x.d*(SUP.up/x.a[1]-1);sum+=x.d}
 const use=xs.filter(x=>SUP.up/x.a[1]>1.03).sort((a,b)=>b.g-a.g).slice(0,Math.min(SUP.times,Math.floor(free.length/SUP.need))).map((x,i)=>({...x,burn:free.slice(i*SUP.need,(i+1)*SUP.need)}))
 return {xs,free,use,total:sum+use.reduce((a,x)=>a+x.g,0)}
}
// 自動組隊之後：少排一兩支最弱的隊、改拿去換算力支援，總傷害比較高才換。只動這次自動排的隊
function supTrim(t,ids){
 let best=supPlan(t),slots=t.slots,out=[]
 for(let n=1,cur=t.slots,gone=[];n<=2;n++){
  const list=supPlan({...t,slots:cur}).xs.filter(x=>ids.has(x.id)&&x.m.some(limited)).map(x=>{const q={...cur};delete q[x.id];return {q,m:x.m,p:supPlan({...t,slots:q})}}).sort((a,b)=>b.p.total-a.p.total)[0]
  if(!list)break
  cur=list.q;gone=[...gone,list.m];if(list.p.total>best.total*1.002){best=list.p;slots=cur;out=gone}
 }
 return {slots,out}
}
let supMemo={}
const supNow=t=>supMemo.t===t?supMemo.p:(supMemo={t,p:supPlan(t)}).p
function supHtml(t){
 if(!slotsOf('matrix').some(s=>s.pool==='X'&&t.slots[s.id])||!envLive('matrix'))return ''
 const {free,use}=supNow(t)
 return '<div class="twSup"><p><b>算力支援</b>奇點擴張可用 2 次，敵人受到的最終傷害 +45%。每次要換掉 3 位還沒上場的限定五星（不含常駐），<b>而且那一隊不能再選四種增幅</b>，所以留給增幅不合的隊伍最划算。</p>'+(use.length?'<ul>'+use.map(x=>'<li><b>'+x.t+'　'+x.m.map(esc).join('・')+'</b><span>換掉 '+x.burn.map(esc).join('、')+'</span><small>和原本的'+x.a[0]+'相比，大約再多 '+Math.round((SUP.up/x.a[1]-1)*100)+'%（估計）</small></li>').join('')+'</ul>':'<p>'+(free.length<SUP.need?'沒上場的限定五星只剩 '+free.length+' 位，不到 3 位，這次不能用。':'目前每一隊選原本的增幅都差不多或更好，不用換。')+'</p>')+'</div>'
}
// 獎勵與任務：填打到第幾波，自動算拿到什麼、還差多少；挑戰任務標出該用哪一隊
const ITEM={zcpq:['星聲','T_IconA_zcpq_UI'],rup:['特級共鳴促劑','T_IconRup_exp_4_UI'],wup:['特級能源核心','T_IconWup_Exp_4_UI'],hsb:['貝幣','T_IconA_hsb_UI'],18:['調頻儀','T_IconA_18_UI'],txq:['特級調諧器','T_IconA_txq_03_UI'],13:['特級密音筒','T_IconA_13_UI'],shz:['未完型的聲骸','T_IconA_shzxlb_01_UI'],cllb:['特級拾遺封裝箱・新聯邦','T_IconA_cllb_22'],21:['頻整器','T_IconA_21_UI']}
const itImg=(k,s=30)=>'<img src="img/m/'+(ITEM[k]?ITEM[k][1]:k)+'.webp" width="'+s+'" height="'+s+'" alt="" loading="lazy">'
const gotLoop=(x,l)=>!!(x.c[l[0]]||l[3]&&x.w>=l[3])
let dareMemo={}
function dareTeams(t){
 if(dareMemo.t===t)return dareMemo.r
 mine=!t.all
 const xs=slotsOf('matrix').filter(s=>s.pool==='X'&&t.slots[s.id]&&t.slots[s.id].length===3).map(s=>({id:s.id,t:s.t,m:t.slots[s.id],d:teamD(t.slots[s.id])})).sort((a,b)=>b.d-a.d),r={}
 const pick=(k,f)=>{const x=xs.find(f);if(x&&!t.mx.c[k])r[k]=x}
 pick('c1',x=>x.m.includes('安娜')||x.m.includes('露希爾'));pick('c3',x=>x.m.some(y=>ENV.matrix.buff[y]));pick('c4',()=>true)
 dareMemo={t,r};return r
}
const dareOn=(t,id)=>{if(t.mode!=='matrix'||id[0]!=='X'||!envLive('matrix'))return '';const r=dareTeams(t),l=ENV.matrix.dare.filter(d=>r[d[0]]&&r[d[0]].id===id);return l.length?'<p class="twDare"><b>挑戰任務</b>'+l.map(d=>d[1].replace(/^單場戰鬥，帶.*的隊伍拿到/,'這隊單場拿到').replace('用一支隊伍','用這隊')+'（+'+d[2]+'）').join('；')+'</p>':''}
function giftHtml(t){
 if(!envLive('matrix'))return ''
 const E=ENV.matrix,x=t.mx,hit=g=>g.w?x.w>=g.w:x.k>=g.k,star=E.gift.filter(hit).reduce((n,g)=>n+(g.g[0][0]==='zcpq'?50:0),0),pts=E.loop.filter(l=>gotLoop(x,l)).concat(E.dare.filter(d=>x.c[d[0]])).reduce((n,l)=>n+l[2],0)
 const nw=E.gift.find(g=>g.w&&!hit(g)),nk=E.gift.find(g=>g.k&&!hit(g)),nc=E.cycle.find(c=>pts<c[0]),r=dareTeams(t),dare=E.dare.filter(d=>x.c[d[0]]).length
 const cnt=(k,name,v,max)=>'<div class="mxNum"><span>'+name+'</span><div><button type="button" class="btn" data-mxstep="'+k+'" data-v="-1" aria-label="'+name+' 減 1"'+(v?'':' disabled')+'>−</button><b aria-live="polite">'+v+'</b><button type="button" class="btn" data-mxstep="'+k+'" data-v="1" aria-label="'+name+' 加 1"'+(v<max?'':' disabled')+'>＋</button></div></div>'
 const gift=g=>'<li class="'+(!g.calm&&hit(g)?'got':'')+'"><b>'+(!g.calm&&hit(g)?'✓ ':'')+(g.w?'擊敗 '+g.w+' 波':g.k+' 隊各打掉 1 波')+'</b><span>'+g.g.map(([k,n])=>ITEM[k]?'<i title="'+ITEM[k][0]+'">'+itImg(k)+ITEM[k][0]+(n?' ×'+n:'')+'</i>':'<i>'+k+'</i>').join('')+'</span></li>'
 const task=(l,auto,team)=>'<li class="'+(auto||x.c[l[0]]?'got':'')+'"><label><input type="checkbox" data-mxc="'+l[0]+'"'+(auto||x.c[l[0]]?' checked':'')+(auto?' disabled':'')+'><span>'+l[1]+'</span></label><em>'+itImg('mx_pt',26)+'+'+l[2]+'</em>'+(team?'<small>建議用'+team.t+'：'+team.m.map(esc).join('・')+'</small>':'')+'</li>'
 const fold=(k,name,sub,body)=>'<details class="mxFold" data-mxd="'+k+'"'+(mxOpen[k]?' open':'')+'><summary>'+name+'<small>'+sub+'</small></summary>'+body+'</details>'
 return '<details class="twSum twMx" data-mxd="all"'+(mxOpen.all?' open':'')+'><summary>獎勵與任務</summary><div class="mxNums">'+cnt('w','這階段擊敗幾波',x.w,99)+cnt('k','幾支隊伍打掉 1 波以上',x.k,15)+'</div>'+
 '<p class="mxNext">奇點擴張星聲 <b>'+star+' / 250</b>'+(nw||nk?'<br>下一份獎勵：'+[nw?'再打 '+(nw.w-x.w)+' 波':'',nk?'再 '+(nk.k-x.k)+' 隊各打掉 1 波':''].filter(Boolean).join('，或 '):'　階段獎勵全部拿完了')+'<br>封裝數據 <b>'+pts+' / 800</b>'+(nc?'，再 '+(nc[0]-pts)+' 個拿到'+nc[1]:'')+'</p>'+
 '<h3>挑戰任務<small>整個週期各做一次，留到 4.4 結束；之後每階段會再加</small></h3><ul class="mxTask">'+E.dare.map(d=>task(d,false,r[d[0]])).join('')+'</ul><p class="hint">強化共鳴者：'+Object.keys(E.buff).join('、')+'。</p>'+
 '<h3>循環任務<small>每個階段重置，全做完 +160</small></h3><ul class="mxTask">'+E.loop.map(l=>task(l,!!(l[3]&&x.w>=l[3]))).join('')+'</ul>'+
 fold('gift','階段獎勵','每個階段重置，共 400 星聲','<h4>奇點擴張（250 星聲）</h4><ul class="mxGift">'+E.gift.map(gift).join('')+'</ul><h4>穩態協議（150 星聲）</h4><ul class="mxCalm">'+E.calm.map(g=>gift({...g,calm:1})).join('')+'</ul>')+
 fold('cyc','週期獎勵與勳章','4.0～4.4 累積封裝數據，結束後清空','<ul class="mxCyc">'+E.cycle.map(c=>'<li class="'+(pts>=c[0]?'got':'')+'"><b>'+(pts>=c[0]?'✓ ':'')+c[0]+'</b><span>'+(c[2]?itImg(c[2]):'')+c[1]+'</span></li>').join('')+'</ul><p class="hint">循環任務五個階段全做完剛好 800 個；漏掉的可以用挑戰任務補，挑戰任務最多 480 個。</p><p class="hint">階段積分勳章七級：'+E.medal.map(n=>n.toLocaleString('en-US')).join('、')+' 分。<br>週期任務勳章：完成 7 個挑戰任務拿 I，全部完成拿 II（已完成 '+dare+' 個）。</p>')+
 '<p class="hint">來源：'+guideLink('https://forum.gamer.com.tw/C.php?bsn=74934&snA=19973','官方公告圖（巴哈轉載）')+'、'+guideLink('https://forum.gamer.com.tw/C.php?bsn=74934&snA=20139','本期任務截圖（巴哈）')+'</p></details>'
}
const mxOpen={all:true}
const supOn=(t,id)=>{if(t.mode!=='matrix'||id[0]!=='X'||!envLive('matrix'))return '';const x=supNow(t).use.find(x=>x.id===id);return x?'<p class="twWhy twSupOn"><b>這隊用算力支援</b>，換掉 '+x.burn.map(esc).join('、')+'；不選其他增幅</p>':''}
function slotHtml(s,t,u,bs){
 const m=t.slots[s.id],over=m?m.filter(x=>u[base(x)]>capOf(t,x)):[],g=m&&m.length===3?matching(m):null,done=t.done[s.id]
 return '<div class="twSlot'+(m?' on':'')+(over.length?' bad':'')+(done?' done':'')+'">'+(done?DONE:'')+'<div class="twHead"><b>'+(t.mode==='waste'?'這半場放這隊':s.t)+'</b><small>'+(t.mode==='tower'?'每人 '+s.cost+' 疲勞'+(foeOf(s,envLive('tower')).length?'　敵人 '+foeOf(s,true).join('、'):''):'')+'</small>'+(m?'<label class="twDone"><input type="checkbox" data-twdone="'+s.id+'"'+(done?' checked':'')+'><span>'+(done?'已打完':'打完了')+'</span></label>':'')+'</div>'+
 (m?'<button type="button" class="twTeam" data-twpick="'+s.id+'" aria-label="'+esc(s.where)+'，換一隊">'+m.map(x=>'<span>'+face(x)+'<i>'+esc(x)+'</i></span>').join('')+'</button>'+
  (t.mode==='matrix'?dareOn(t,s.id)+supOn(t,s.id)+mxHtml(m,bs,!!supOn(t,s.id)):why(m,{...s,mode:t.mode}))+(t.mode==='waste'&&envLive('waste')?tokHtml(m):'')+(over.length?'<p class="twWarn">'+over.map(esc).join('、')+(t.mode==='tower'?' 疲勞超過 10 點':t.mode==='waste'?' 兩隊都放了':' 上場次數超過')+'，這裡要換人</p>':'')+(clash(m,s)?'<button type="button" class="btn primary twFix" data-twfix="'+s.id+'">換成不會被剋的隊伍</button>':'')+
  '<div class="twAct">'+(m.length===3?'<button type="button" class="btn'+(g?' primary':'')+'" data-twgo="'+s.id+'">'+(g?'練這隊':'看連招')+'</button>':'')+'<button type="button" class="plain" data-twpick="'+s.id+'">換一隊</button>'+'<button type="button" class="plain" data-stuck="'+s.id+'">打不過？</button>'+'<button type="button" class="plain twX" title="清掉這一隊" data-twdel="'+s.id+'" aria-label="清掉 '+esc(s.where)+'">✕</button>'+(m.length===3?window.wuRecTag(m):'')+'</div>'
 :(onlyBad(s,t)?'<p class="twWarn">你有的隊伍在這裡都會被剋，所以先空著。改練'+safeEl(s).map(esc).join('、')+'屬性的主力就能補上。</p>':shortOf(s,t)?'<p class="twWarn soft">你的角色不夠排到這裡，先空著沒關係。</p>':'')+'<button type="button" class="twAdd" data-twpick="'+s.id+'">＋ 選隊伍</button>')+'</div>'
}
// 同一個環境裡連續用同一隊的樓層合併成一張卡，字少很多；按「每層分開調」就拆開
const numOf=s=>s.t.replace(/\D/g,'')
// 空格是不是因為手上的隊伍都被剋；以及換一隊不會被剋的
const onlyBad=(s,t)=>{const live=envLive(s.mode);if(!live||s.low||s.mode==='matrix'||!Object.keys(t.slots).length)return false;const u=used(t,s.id,s.pool),l=rows(!t.all).filter(m=>m.every(x=>(u[base(x)]||0)+s.cost<=capOf(t,x)));return l.length>0&&l.every(m=>clash(m,s,live))}
const safeEl=s=>{const e=ENV[s.mode][s.env]||{},bad=[...foeOf(s,true),...(e.down||[])],up=(e.up||[]).filter(x=>!bad.includes(x));return up.length?up:Object.keys(EL).filter(x=>!bad.includes(x)).slice(0,4)}
// 把這張卡上被剋的樓層換成不會被剋的隊伍；換不到就回傳 false
document.addEventListener('click',e=>{const b=e.target.closest('[data-twfix]');if(!b)return;const r=window.wuFixSlot(b.dataset.twfix);notify(r?'換好了：'+r[0].join('・'):'你有的角色裡，沒有不會被剋的隊伍可以換')})
window.wuFixSlot=id=>{const t=plan(),s=allSlots(t).find(x=>x.id===id),m=s&&t.slots[id];if(!m)return false
 const ids=allSlots(t).filter(y=>y.env===s.env&&t.slots[y.id]&&guideKey(t.slots[y.id])===guideKey(m)&&clash(m,y)).map(y=>y.id);if(!ids.length)return false
 const q={...t,slots:{...t.slots}};for(const k of ids)delete q.slots[k]
 const {pick}=autoFill(q),got=ids.filter(k=>pick[k]);if(!got.length)return false
 for(const k of got){q.slots[k]=pick[k];if(q.done)delete q.done[k]}
 put(q);return got.map(k=>pick[k])}
const DONE='<div class="twOver"><i aria-hidden="true">✓</i>這隊打完了</div>'
function groupHtml(list,t,u,bs){
 const out=[];for(const s of list){const m=t.slots[s.id],k=m&&!split.has(s.env)?guideKey(m):'',last=out[out.length-1];if(k&&last&&last.k===k)last.s.push(s);else out.push({k,s:[s]})}
 return out.map(({s})=>{
  if(s.length<2)return slotHtml(s[0],t,u,bs)
  const dn=s.filter(x=>t.done[x.id]).length,top=s.find(x=>!x.low)||s[0],m=t.slots[top.id],g=m.length===3?matching(m):null,over=m.filter(x=>u[base(x)]>capOf(t,x)),foes=s.map(x=>[x,foeOf(x,envLive('tower'))]).filter(x=>x[1].length)
  return '<div class="twSlot on many'+(over.length?' bad':'')+(dn===s.length?' done':dn?' part':'')+'">'+(dn===s.length?DONE:'')+'<div class="twHead"><b>第 '+s.map(numOf).join('、')+' 層</b><small>都用這一隊</small></div><button type="button" class="twTeam" data-twpick="'+top.id+'" data-twgroup="'+s.map(x=>x.id).join()+'" aria-label="第 '+s.map(numOf).join('、')+' 層，換一隊">'+m.map(x=>'<span>'+face(x)+'<i>'+esc(x)+'</i></span>').join('')+'</button>'+why(m,{...top,mode:t.mode})+(foes.length?'<p class="twFoe">'+foes.map(([x,f])=>'第 '+numOf(x)+' 層敵人是'+f.join('、')).join('，')+'</p>':'')+(over.length?'<p class="twWarn">'+over.map(esc).join('、')+' 疲勞超過 10 點，這裡要換人</p>':'')+(s.some(x=>clash(m,x))?'<button type="button" class="btn primary twFix" data-twfix="'+top.id+'">換成不會被剋的隊伍</button>':'')+
   '<div class="twAct">'+(m.length===3?'<button type="button" class="btn'+(g?' primary':'')+'" data-twgo="'+top.id+'">'+(g?'練這隊':'看連招')+'</button>':'')+'<button type="button" class="plain" data-twpick="'+top.id+'" data-twgroup="'+s.map(x=>x.id).join()+'">換一隊</button><button type="button" class="plain" data-twsplit="'+top.env+'">分開調</button>'+'<button type="button" class="plain" data-stuck="'+top.id+'">打不過？</button>'+(m.length===3?window.wuRecTag(m):'')+'</div><div class="twDones"><span>'+(dn===s.length?'全部打完了':dn?'打完 '+dn+' / '+s.length+' 層':'打完哪一層就點哪一層')+'</span>'+s.map(x=>'<label class="twDone"><input type="checkbox" data-twdone="'+x.id+'"'+(t.done[x.id]?' checked':'')+'><span>'+numOf(x)+' 層</span></label>').join('')+'</div></div>'
 }).join('')
}
// 給「打不過？」用：這一層是誰、有沒有逆屬性、幾秒內打完才拿滿印記
window.wuSlotInfo=id=>{const t=plan(),s=slotsOf(t.mode).find(x=>x.id===id),m=s&&t.slots[id];if(!m||!m.length)return null;const w={...s,mode:t.mode},plain=x=>x.replace(/<[^>]+>/g,''),{g,b}=m.length===3?facts(m,w):{g:[],b:[]},hard=/^M[34]$/.test(id),x=m.length===3?CH[lead(m)][2]:'',also=x?allSlots(t).filter(y=>y.id!==id&&y.env===s.env&&t.slots[y.id]&&guideKey(t.slots[y.id])===guideKey(m)&&foeOf(y,envLive(t.mode)).includes(x)):[];also.forEach(y=>b.push('第 '+numOf(y)+' 層敵人是'+x));return {id,m,mode:t.mode,where:s.where||s.t,good:g.filter(x=>!x.startsWith('推薦')).map(plain),bad:b.map(plain),limit:t.mode==='tower'?(hard?150:120):0,left:hard?'2 分 30 秒':'3 分鐘'}}
function draw(){
 if($('v-tower').hidden){home();return}
 const t=plan();mine=!t.all
 const M=MODES[t.mode],ss=shown(t),n=ss.filter(s=>t.slots[s.id]).length,d=ss.filter(s=>t.done[s.id]).length,mx=t.mode==='matrix',live=envLive(t.mode),full=mx?ss.filter(s=>!s.grow).every(s=>t.slots[s.id])&&!!t.slots.X1:n===ss.length,owned=L.roster.filter(L.has).length,help=n&&n<ss.length?helpers(t):[],bs=mx?bosses(t):[]
 const bars=(M.cols[0].pool?M.cols:[{name:t.mode==='tower'?'疲勞剩多少':'已用到的角色',pool:''}]).map(c=>{const u=used(t,'',c.pool),li=Object.entries(u).sort((a,b)=>b[1]-a[1]).map(([x,v])=>{const f=Object.values(t.slots).flat().find(y=>base(y)===x)||x,k=capOf(t,f);return '<li class="'+(v>k?'bad':v===k?'full':'')+'">'+face(f,30)+'<span>'+esc(x)+'</span>'+(mx?'<button type="button" class="plain" data-twcap="'+esc(x)+'" data-v="'+(k===2?1:2)+'" title="改成可上場 '+(k===2?1:2)+' 次">'+v+' / '+k+' 次</button>':'<b>'+(v>k?'超過 '+(v-k):'剩 '+(k-v))+'</b>')+'</li>'}).join('');return li?'<h2>'+(mx?c.name+'　':'')+(mx?'上場次數':c.name)+'</h2>'+(t.mode==='tower'?'<p class="hint">每位角色 10 點，用完就不能再上場。漂泊者各屬性當成同一位計算。</p>':mx?'<p class="hint">每位角色 1 次，純輔助和蕾貝卡 2 次。和遊戲內不同時，點次數就能切換。</p>':'')+'<ul>'+li+'</ul>':''}).join('')
 box.innerHTML='<div class="seg twMode" role="group" aria-label="挑戰種類">'+Object.entries(MODES).map(([k,x])=>'<button type="button" data-twmode="'+k+'" aria-pressed="'+(k===t.mode)+'">'+x.name+'<small>'+x.tag+'</small></button>').join('')+'</div>'+
 '<div class="twBar'+(n&&d===n&&(mx||n===ss.length)?' all':'')+'"><div><b>已組好 '+n+(mx?' 隊':' / '+ss.length)+'</b><span class="twPd">打完 <b>'+d+'</b>'+(mx?' 隊':' / '+ss.length)+'</span>'+'<span>'+(live?'本期還剩 '+left(Date.parse(ENV[t.mode].to)-Date.now()):mx?(notYet('matrix')?'本期 12/29 04:00 開放':'每次改版重置'):'新一期環境資料整理中，請先看遊戲內說明')+'</span>'+'</div><div class="btns"><button type="button" class="btn primary" id="twAuto"'+(full?' data-full="1"':'')+'>'+(full?'重新組一次':n?'自動補滿':'幫我自動組隊')+'</button><button type="button" class="btn" id="twCopy"'+(n?'':' disabled')+'>複製隊伍</button><button type="button" class="plain" id="twClear"'+(n?'':' disabled')+'>清空</button></div>'+(n?'<div class="twProg" role="progressbar" aria-label="打完進度" aria-valuemin="0" aria-valuemax="'+(mx?n:ss.length)+'" aria-valuenow="'+d+'"><i style="width:'+Math.round(d/(mx?n:ss.length)*100)+'%"></i></div>':'')+(n&&d===n&&(mx||n===ss.length)?'<p class="twAllDone">✓ 這期全部打完了</p>':'')+'</div>'+(!mx&&!t.all&&owned&&n&&n<ss.length?'<p class="twMore">還有 '+(ss.length-n)+(t.mode==='waste'?' 隊':' 層')+'的角色不夠。<button type="button" class="plain" data-lab="bag">多勾幾位角色 →</button></p>':'')+
 (t.all&&owned?'<div class="twEmpty"><b>現在用的是全部角色</b><p>不是你勾的那 '+owned+' 位。想照自己的角色組，按下面這顆。</p><div class="btns"><button type="button" class="btn primary" data-twmine="1">改用我的角色重新組</button></div></div>':'')+(owned||t.all?'':'<div class="twEmpty"><b>先告訴我你有哪些角色</b><p>勾好之後，隊伍就會照你有的角色組。還沒空勾也可以先看範例。</p><div class="btns"><button type="button" class="btn primary" data-lab="bag">去點我的角色</button><button type="button" class="btn" data-twdemo="1">先看範例</button></div></div>')+
 '<details class="fold twSet"'+(setOpen?' open':'')+'><summary>組隊設定'+(t.all?'<em>目前：用全部角色</em>':owned?'<em>我的角色 '+owned+' 位</em>':'')+'</summary>'+'<div class="twOpt"><label class="check"><input type="checkbox" id="twAll"'+(t.all?' checked':'')+'> 用全部角色組（不看我的角色庫）</label>'+(t.mode==='tower'?'<label class="check"><input type="checkbox" id="twSkip"'+(t.skip?' checked':'')+'> 左右塔 1～3 層已自動通關，不用排</label>':'')+'<span>我的角色庫：'+owned+' 位　<button type="button" class="plain" data-lab="bag">'+(owned?'編輯':'去勾選')+' →</button>'+(owned?'<button type="button" class="plain" data-lab="bag" data-bagview="畢業面板">填畢業面板（已填 '+L.roster.filter(x=>L.has(x)&&L.panelOf(x)!==null).length+' 位）→</button>':'')+'</span></div>'+'</details>'+
 
 (t.mode==='waste'?envHtml('waste','W'):'')+(mx?giftHtml(t)+bossHtml(t):'')+
 (t.mode==='matrix'||!envLive(t.mode)?'':t.mode==='tower'?LEG2:LEG)+'<div class="twCols m-'+t.mode+'">'+M.cols.map(c=>'<section class="twCol"><h2>'+(c.pos?'<small>'+c.pos+'</small>':'')+c.name+(cs=>cs.length&&cs.every(x=>t.done[x.id])?'<em class="twColOk">✓ 打完</em>':'')(ss.filter(x=>groups(c).some(g=>g.slots.some(q=>q.id===x.id))&&(!x.grow||t.slots[x.id])))+'</h2>'+groups(c).map(g=>{const u=used(t,'',c.pool||'');return (t.mode==='waste'?'':envHtml(t.mode,g.env))+(t.mode==='waste'&&live?'<p class="twOpen">第 12 層：'+ENV.waste.open[g.slots[0].id]+'，敵人冷凝 3 種、湮滅 1 種</p>':'')+groupHtml(ss.filter(s=>g.slots.some(q=>q.id===s.id)),t,u,bs)+(split.has(g.env)&&t.mode==='tower'?'<button type="button" class="plain" data-twsplit="'+g.env+'">合併相同的隊伍</button>':'')+(t.mode==='tower'?waysHtml(t,g):'')}).join('')+'</section>').join('')+'</div>'+(help.length?'<div class="twHelp"><b>還缺隊伍，最接近能組成的：</b>'+help.map(({m,miss})=>'<span>'+m.map(x=>face(x,28)).join('')+m.map(esc).join('＋')+'<em>缺 '+miss.map(esc).join('、')+'</em></span>').join('')+'</div>':'')+
 (mx?supHtml(t):'')+(t.mode==='waste'&&live?toksHtml():'')+(bars?'<section class="panel twTire'+(mx?' mx':'')+'">'+bars+'</section>':'')+
 '<details class="note"><summary>怎麼排比較好？</summary><p>'+({tower:'深境區共 12 層、36 枚印記。中塔 4 層每層 5 點疲勞，左右塔第 1～4 層是 1、2、3、4 點，全部滿編要 12 位角色、約 4 支隊伍。先把最強的隊伍留給中塔和左右塔第 4 層，1～3 層敵人等級較低，可以用剩下的角色，左右塔 1、2 層單人主力就能打。</p><p>上期拿到 30 枚以上印記，並滿印記打完左右塔 1～3 層，新一期會沿用同樣陣容自動通關。',
 waste:'每關分上下半場，各用一隊，同一位角色不能放在兩隊。同一組兩隊可以從第 7 層用到第 12 層。敵人成群出現，優先選能打群體的隊伍，主力輸出避開該層抗性高的屬性。第 12 層獎勵門檻是 3,500／4,000／4,500 分，兩隊加起來 4,500 就能拿滿。上半場開場協奏全滿，適合靠變奏、延奏啟動的隊伍；下半場開場共鳴能量全滿，適合先開大招的隊伍。',
 matrix:'多支隊伍接力打同一批首領，傷害會累計到下一隊，每隊時間 2 分鐘。角色上場後就不能再用，純輔助可上場 2 次，蕾貝卡本期也是 2 次。同一把武器或同一組聲骸不能給不同角色共用，排之前先確認武器夠用。</p><p>穩態協議和奇點擴張的次數分開算：在穩態協議上場過的角色，到奇點擴張還能再上場。</p><p>4.0～4.4 是同一個週期「心明魘滅」，共五個階段，第一階段 2026/12/29 04:00 開放。奇點擴張拿到 56,000 分，下一階段可以直接跳過穩態協議。階段獎勵改看累積擊敗幾波敵人。（'+guideLink(ENV.matrix.src[0][1],'官方公告')+'）</p><p>增幅建議依主力的傷害類型推算，實際迴路名稱和數值以遊戲內為準。'})[t.mode]+'</p><p>自動組隊依據：先盡量組滿，再看隊伍 DPS（貓眼石天梯榜，沒有數據的依強度榜推估）'+(live?t.mode==='waste'?'、本期敵人抗性、吃得到哪枚信物，以及本期攻略推薦的隊伍':'、本期抗性加減、加強的打法、推薦名單和該層敵人屬性。同一個環境的樓層會優先用同一隊，敵人屬性不合或疲勞不夠才換':mx?'、你設定的首領抗性與打法':'')+'。</p><p>你的培養會一起算，三項都換算成傷害倍率再相加：<b>共鳴鏈</b>依每位角色每一鏈的實際提升；<b>專武與精煉</b>依實測；<b>畢業面板</b>依你填的數值除以攻略站建議值，超過就往前排、未達標就往後排，沒填的當作剛好達標。環境也用同一把尺，例如抗性 −10% 約等於傷害 +11%。隊友的面板只算三成。每格下面會寫理由，結果當作起點，再自己調整。</p>'+(live?'<p>本期環境整理自 '+ENV[t.mode].src.map(([a,b])=>guideLink(b,a)).join('、')+'，譯名與完整效果以遊戲內為準。'+(t.mode==='waste'?'信物名稱與效果以 B 站影片裡的遊戲畫面核對，繁體名稱由簡體轉換。紫色信物效果整理自 '+guideLink('https://gamewith.jp/wutheringwaves/484064','GameWith')+' 與 '+guideLink('https://www.araoji-game.com/entry/wuthering-waves118','アラおじ')+'。藍、綠色信物沒有列入。':'')+'</p>':'')+'</details>'
}

// ---- 選隊伍視窗 ----
const dlg=document.createElement('dialog');dlg.id='twDlg';dlg.setAttribute('aria-label','選隊伍');document.body.appendChild(dlg)
let cur=null,tab='team',q='',own=true,solo=[]
function pickList(){
 const t=plan();for(const k of cur.group||[])if(k!==cur.id)delete t.slots[k]
 const u=used(t,cur.id,cur.pool),live=envLive(t.mode),w=guideNormalize(q),bs=t.mode==='matrix'?bosses(t):[]
 if(tab==='solo'){
  const list=L.roster.filter(x=>(!own||L.has(x)||solo.includes(x))&&(!w||guideNormalize(CH[x].join(' ')+' '+aliasAxis(x)).includes(w)))
  return '<p class="hint">選 1～3 位。不用選滿三位。</p><div class="roster">'+list.map(x=>{const r=capOf(t,x)-(u[base(x)]||0),on=solo.includes(x),no=!on&&(r<cur.cost||solo.some(y=>base(y)===base(x)));return '<button type="button" data-twsolo="'+esc(x)+'" aria-pressed="'+on+'"'+(no?' disabled':'')+'><img loading="lazy" src="'+iconOf(x)+'" alt="">'+esc(x)+(r<cur.cost?(t.mode==='tower'?'（沒疲勞）':'（已用掉）'):'')+'</button>'}).join('')+'</div>'+(list.length?'':'<p class="empty">沒有符合的角色。</p>')
 }
 const list=(own?rows(true,true):L.teamRows.map(r=>front(r.m))).filter(m=>(!w||q.trim().split(/\s+/).every(z=>{const k=guideNormalize(z);return m.some(x=>guideNormalize(CH[x].join(' ')+' '+aliasAxis(x)).includes(k))}))).map(m=>({m,ok:m.every(x=>(u[base(x)]||0)+cur.cost<=capOf(t,x)),v:fit(m,cur,live,bs)})).sort((a,b)=>b.ok-a.ok||b.v-a.v).slice(0,60)
 return list.map(({m,ok})=>{const {g,b}=facts(m,cur,live),bv=bs.filter(b=>bossV(m,b)>0).map(b=>b.name);return '<button type="button" class="tmCard" data-twset="'+m.map(esc).join('|')+'"'+(ok?'':' disabled')+'><span class="tmFaces">'+m.map(y=>face(y)).join('')+'</span><b>'+m.map(esc).join(' / ')+'</b><small>'+(ok?'':t.mode==='tower'?'有人疲勞不夠　':'有人已經用掉　')+(g.length?'✦ '+g.join('；')+'　':'')+(b.length?'⚠ '+b.join('；')+'　':'')+(live&&t.mode==='waste'?'信物 '+tokImg(token(m).n,22)+token(m).n+'　':'')+(t.mode==='matrix'&&buffText(m)?'✦ 本期強化 '+esc(buffText(m))+'　':'')+(bv.length?'✦ 專打 '+bv.map(esc).join('、')+'　':'')+(m.length===3&&matching(m)?axTag(m):'只有基礎連招')+(L.has(m[0])&&m.every(L.has)?'':'　缺 '+m.filter(y=>!L.has(y)).map(esc).join('、'))+'</small>'+window.wuRecTag(m)+'</button>'}).join('')||'<p class="empty">'+(own&&!L.roster.some(L.has)?'你還沒勾選擁有的角色。可以先取消「只看我有的」。':own?'沒有符合的隊伍。可以按「自己挑角色」，或取消「只看我有的」，看看還差誰。':'沒有符合的隊伍。')+'</p>'
}
function drawDlg(){
 dlg.innerHTML='<div class="flex"><h2>'+esc(cur.where)+'</h2><button type="button" class="btn" id="twX" aria-label="關閉">×</button></div><div class="seg"><button type="button" data-twtab="team" aria-pressed="'+(tab==='team')+'">現成隊伍</button><button type="button" data-twtab="solo" aria-pressed="'+(tab==='solo')+'">自己挑角色</button></div><div class="twFind"><input type="search" id="twQ" value="'+esc(q)+'" placeholder="搜尋角色，例如：心、愛彌斯" aria-label="搜尋角色"><label class="check"><input type="checkbox" id="twOwn"'+(own?' checked':'')+'> 只看我有的</label></div><div id="twList">'+pickList()+'</div>'+(tab==='solo'?'<div class="twFoot"><button type="button" class="btn primary" id="twSolo"'+(solo.length?'':' disabled')+'>放入'+(solo.length?' '+solo.map(esc).join('、'):'')+'</button></div>':'')
}
function openPick(id,group){
 const t=plan();cur=slotsOf(t.mode).find(s=>s.id===id);if(!cur)return
 if(group&&group.length>1){const all=slotsOf(t.mode).filter(s=>group.includes(s.id));cur={...cur,group,cost:all.reduce((a,s)=>a+s.cost,0),where:cur.where.replace(/第.*$/,'')+'第 '+all.map(numOf).join('、')+' 層'}}
 solo=(t.slots[id]||[]).slice();tab=solo.length&&solo.length<3?'solo':'team';q='';own=!t.all&&L.roster.some(L.has);drawDlg();dlg.showModal()
}
function setSlot(id,m){const t=plan();for(const k of Array.isArray(id)?id:[id]){if(m)t.slots[k]=m;else delete t.slots[k];delete t.done[k]}put(t)}
dlg.addEventListener('click',e=>{
 if(e.target===dlg){dlg.close();return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset
 if(b.id==='twX')dlg.close()
 else if(d.twtab){tab=d.twtab;drawDlg()}
 else if(d.twset){dlg.close();setSlot(cur.group||cur.id,d.twset.split('|'))}
 else if(d.twsolo){const x=d.twsolo;if(solo.includes(x))solo=solo.filter(y=>y!==x);else if(solo.length<3)solo.push(x);else return notify('最多三位');const y=$('twList').scrollTop;drawDlg();$('twList').scrollTop=y;dlg.querySelector('[data-twsolo="'+CSS.escape(x)+'"]')?.focus({preventScroll:true})}
 else if(b.id==='twSolo'&&solo.length){dlg.close();setSlot(cur.group||cur.id,solo.slice())}
})
dlg.addEventListener('input',e=>{if(e.target.id==='twQ'){q=e.target.value;$('twList').innerHTML=pickList()}else if(e.target.id==='twOwn'){own=e.target.checked;$('twList').innerHTML=pickList()}})

function goTeam(m){location.hash==='#teams'?pickTeam(m):(location.hash='teams',setTimeout(()=>pickTeam(m),60))}
function copyPlan(){
 const t=plan(),lines=['【'+MODES[t.mode].name+(t.mode==='tower'?'　深境區':'')+'】'].concat(shown(t).map(s=>s.where+'：'+(t.slots[s.id]?t.slots[s.id].join(' / ')+(t.mode==='waste'&&envLive('waste')?'｜信物 '+tokens(t.slots[s.id]).map((k,i)=>(i?'備選 ':'')+k.n).join('，'):'')+(t.done[s.id]?'（打完）':''):'未排'))),text=lines.join('\n')
 const show=()=>{const d=$('axCopyDlg');$('axClipboard').value=text;d.querySelector('p').textContent='請複製下面的隊伍。';d.showModal();$('axClipboard').select()}
 navigator.clipboard?navigator.clipboard.writeText(text).then(()=>notify('已複製隊伍'),show):show()
}
box.addEventListener('toggle',e=>{const k=e.target.dataset?.ways;if(k)e.target.open?waysOpen.add(k):waysOpen.delete(k)},true)
box.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset
 if(d.twmode){const t=plan();t.mode=d.twmode;put(t)}
 else if(d.twpick)openPick(d.twpick,d.twgroup?.split(','))
 else if(d.mxstep){const t=plan(),k=d.mxstep;t.mx[k]=Math.max(0,t.mx[k]+ +d.v);if(k==='k'&&t.mx.w<t.mx.k)t.mx.w=t.mx.k;put(t);const n=box.querySelector('[data-mxstep="'+k+'"][data-v="'+d.v+'"]');(n&&!n.disabled?n:box.querySelector('[data-mxstep="'+k+'"]:not(:disabled)'))?.focus({preventScroll:true})}
 else if(d.twcap){const t=plan();t.cap[d.twcap]=+d.v;put(t)}
 else if(d.twway)setSlot(d.twway,d.m.split('|'))
 else if(d.twdel)setSlot(d.twdel,null)
 else if(d.twgo)goTeam(plan().slots[d.twgo])
 else if(b.id==='twCopy')copyPlan()
 else if(b.id==='twClear'){if(!await ask('清空所有隊伍？'))return;const t=plan();for(const s of slotsOf(t.mode)){delete t.slots[s.id];delete t.done[s.id]}put(t)}
 else if(b.dataset.twsplit){const k=b.dataset.twsplit;split.has(k)?split.delete(k):split.add(k);draw()}
 else if(b.dataset.twmine){const x=plan();x.all=false;for(const s of allSlots(x)){delete x.slots[s.id];delete x.done[s.id]}put(x);$('twAuto').click()}
 else if(b.dataset.twdemo){const x=plan();x.all=true;put(x);$('twAuto').click()}
 else if(b.id==='twAuto'){
  const t=plan();if(!t.all&&!L.roster.some(L.has)){const e=document.querySelector('#v-tower .twEmpty');if(e){e.scrollIntoView({block:'center',behavior:'smooth'});e.classList.remove('nudge');void e.offsetWidth;e.classList.add('nudge');e.querySelector('button').focus({preventScroll:true})}else notify('先到「我的角色」勾你有的角色');return}
  if(b.dataset.full){if(!await ask('清掉目前的隊伍，全部重新組？'))return;for(const s of allSlots(t)){delete t.slots[s.id];delete t.done[s.id]}}
  const {pick,todo}=autoFill(t);lack={k:rosterKey(t),ids:new Set(todo.map(s=>s.id).filter(i=>!pick[i]))};Object.assign(t.slots,pick);let cut=[];if(t.mode==='matrix'&&envLive('matrix')){const r=supTrim(t,new Set(Object.keys(pick).filter(k=>k[0]==='X')));for(const k of Object.keys(pick))if(!r.slots[k])delete pick[k];cut=r.out;t.slots=r.slots;const X=slotsOf('matrix').filter(s=>s.pool==='X').map(s=>s.id);if(cut.length&&!X.some(k=>t.done[k])){const l=X.map(k=>t.slots[k]).filter(Boolean);t.slots={...t.slots};X.forEach((k,i)=>{if(l[i])t.slots[k]=l[i];else delete t.slots[k]})}}put(t)
  const k=Object.keys(pick).length;const un=t.mode==='tower'?' 層':' 隊';notify(!k?'剩下的角色湊不出隊伍，可以按「＋ 選隊伍」自己挑':k<todo.length?'組好 '+k+un+'，還有 '+(todo.length-k)+un+'的角色不夠':cut.length?'全部組好了，少排 '+cut.length+' 支弱隊去換算力支援':'全部組好了')
  if(k&&innerWidth<941)setTimeout(()=>{const d=document.querySelector('.twCols [data-twdone]'),card=d&&(d.closest('.twSlot,.twCard,li,article')||d.parentElement.parentElement);if(!card)return;const col=card.closest('.twCol'),el=col&&card.getBoundingClientRect().top-col.getBoundingClientRect().top<330?col:card;scrollTo({top:scrollY+el.getBoundingClientRect().top-66,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},60)  // 手機：直接帶到排好的隊伍
 }
})
box.addEventListener('change',e=>{
 const x=e.target,t=plan()
 if(x.dataset.twdone){if(x.checked)t.done[x.dataset.twdone]=1;else delete t.done[x.dataset.twdone];put(t)}
 else if(x.id==='twAll'){t.all=x.checked;put(t)}
 else if(x.dataset.twboss){const i=+x.dataset.twboss,k=x.dataset.k;while(t.boss.length<=i)t.boss.push({down:'',like:''});t.boss[i][k]=x.value;put(t);box.querySelector('[data-twboss="'+i+'"][data-k="'+k+'"]')?.focus({preventScroll:true})}
 else if(x.dataset.mxc){if(x.checked)t.mx.c[x.dataset.mxc]=1;else delete t.mx.c[x.dataset.mxc];put(t);box.querySelector('[data-mxc="'+x.dataset.mxc+'"]')?.focus({preventScroll:true})}
 else if(x.id==='twSkip'){t.skip=x.checked;put(t)}
})

box.addEventListener('toggle',e=>{const k=e.target.dataset?.mxd;if(k)mxOpen[k]=e.target.open},true)

// ---- 首頁 ----
const teamCard=(m,sub)=>'<button type="button" class="tmCard" data-hmgo="'+m.map(esc).join('|')+'"><span class="tmFaces">'+m.map(x=>face(x)).join('')+'</span><b>'+m.map(esc).join(' / ')+'</b><small>'+sub+'</small>'+window.wuRecTag(m)+'</button>'
const valid=m=>Array.isArray(m)&&m.length===3&&m.every(x=>Object.hasOwn(CH,x))
function home(){
 if($('v-home').hidden)return
 const t=plan(),ss=slotsOf('tower').filter(s=>!(t.skip&&s.low)),any=Object.keys(MODES).flatMap(m=>slotsOf(m)).filter(s=>t.slots[s.id])
 const row=(m,body)=>'<section><h3>'+MODES[m].name+'<small>'+(m==='matrix'?(notYet(m)?'12/29 04:00 開放':'每次改版重置'):envLive(m)?'還剩 '+left(Date.parse(ENV[m].to)-Date.now()):'新一期資料整理中')+'</small></h3>'+(m==='matrix'||envLive(m)?body:'<p class="hint">敵人抗性與增益請先看遊戲內說明。</p>')+'</section>',E=ENV.tower
 const good=x=>'<span class="twEl up" style="--el:'+elVar(x)+'">'+x+'抗性較低</span>',bad=x=>'<span class="twEl down" style="--el:'+elVar(x)+'">'+x+'抗性較高</span>',cnt=m=>slotsOf(m).filter(s=>t.slots[s.id]).length,dnt=m=>{const k=slotsOf(m).filter(s=>t.done[s.id]).length;return k?'，打完 '+k:''}
 const chips=(E,k)=>E[k].up.map(good).join('')+E[k].down.map(bad).join('')+(E[k].up.length||E[k].down.length?'':'<span class="twEl">加強異常效應、諧度偏移</span>')
 const col=(m,when,body,go)=>'<section class="nowCol"><header><h3>'+MODES[m].name+'</h3><small>'+when+'</small></header>'+body+'<a class="more" href="#tower" data-hmmode="'+m+'">'+go+' →</a></section>',whenOf=m=>m==='matrix'?(notYet(m)?'12/29 04:00 開放':'每次改版重置'):envLive(m)?'還剩 '+left(Date.parse(ENV[m].to)-Date.now()):'新一期資料整理中',ask='<p class="hint">敵人抗性與增益請先看遊戲內說明。</p>'
 $('hmTower').innerHTML='<h2>這期副本</h2>'+(envLive('tower')||envLive('waste')?LEG:'')+'<div class="nowGrid">'+
  col('tower',whenOf('tower'),envLive('tower')?'<ul class="hmEnv">'+[['左塔','L'],['中塔 1、2 層','M12'],['中塔 3、4 層','M34'],['右塔','R']].map(([a,k])=>'<li><b>'+a+'</b><span>'+chips(E,k)+'</span></li>').join('')+'</ul>':ask,cnt('tower')?'看隊伍（已組好 '+cnt('tower')+' 層'+dnt('tower')+'）':'組深塔隊伍')+
  col('waste',whenOf('waste'),envLive('waste')?'<ul class="hmEnv">'+ENV.waste.W.list.map(([a,x])=>'<li><b>'+a.replace(/（.*/,'')+'</b><span>'+x.map(bad).join('')+'</span></li>').join('')+'</ul><div class="nowTok">'+ENV.waste.token.map(k=>tokImg(k.n,40)).join('')+'<span>金色信物加強諧度偏移、普攻與熱熔、聲骸技能</span></div>':ask,cnt('waste')?'看隊伍（已組好 '+cnt('waste')+' 隊'+dnt('waste')+'）':'組海墟隊伍')+
  col('matrix',whenOf('matrix'),'<p class="nowNote">每位角色只能上場 1 次，純輔助 2 次。會用的角色越多，能接力的隊伍越多。</p>',cnt('matrix')?'看隊伍（已組好 '+cnt('matrix')+' 隊'+dnt('matrix')+'）':'先組接力隊伍')+'</div>'
 const got=L.roster.some(L.has),old=Object.keys(logs()).length>0,back=got||any.length||old
 // 第一次來：先勾角色；來過的人：直接練
 $('heroMain').textContent=back?'開始練軸':'先勾我有的角色';$('heroMain').href=back?'#teams':'#workshop'
 $('heroGo').textContent=!back?'直接挑一隊練':any.length?'看我的副本隊伍':'組這期副本的隊伍';$('heroGo').href=back?'#tower':'#teams'
 $('heroLead').textContent=back?'挑一隊，畫面會告訴你現在按哪個鍵、什麼時候換人。':'勾好你有的角色，隊伍自動組好，再跟著畫面一步一步練。'
 ;[got,any.length,old].forEach((ok,i)=>{const el=$('how3').querySelectorAll('.how')[i];el.classList.toggle('done',!!ok);el.querySelector('i').textContent=ok?'✓':i+1})
 $('heroFacts').innerHTML=['tower','waste','matrix'].map(m=>'<li><span>'+MODES[m].name+'</span><b>'+whenOf(m)+'</b></li>').join('')
 heroTags()
 const rec=Object.values(logs()).filter(r=>r&&valid(r.m)).sort((a,b)=>(b.last||0)-(a.last||0)).slice(0,3),seen=new Set(rec.map(r=>guideKey(r.m)))
 const todo=[];for(const s of ss.concat(slotsOf('waste'),slotsOf('matrix'))){const m=t.slots[s.id];if(valid(m)&&matching(m)&&!recOf(m)&&!seen.has(guideKey(m))){seen.add(guideKey(m));todo.push([m,MODES[s.mode].name.slice(2)+' '+s.where])}}
 const start=[['心','鎖暝','守岸人'],['愛彌斯','琳奈','莫寧']].filter(m=>valid(m)&&matching(m))
 $('hmDrill').innerHTML='<div class="flex"><h2>'+(rec.length?'繼續練':'不知道練誰？從這裡開始')+'</h2><button type="button" class="plain" id="hmRandom">隨機抽一隊</button></div><div class="hmList">'+(rec.length?rec.map(r=>teamCard(r.m,recText(r))).join(''):'')+(todo.length?todo.slice(0,3).map(([m,w])=>teamCard(m,w+'，還沒練過')).join(''):'')+(!rec.length&&!todo.length?start.map(m=>teamCard(m,'有完整打法，可以直接跟打')).join(''):'')+'</div>'
}
// 3D 首頁：進首頁才載入，載入失敗就只留底色
let heroApi=null,heroWait=false
function heroTags(){
 $('heroKick').textContent=$('releaseName').textContent||'鳴潮'
 if(heroApi||heroWait)return
 heroWait=true;const go=()=>{const s=document.createElement('script');s.src='hero3d.js';s.onload=()=>window.WuHero.mount($('heroSea'),{bare:true,towers:['#ff9d5c','#ffd9a0','#66c9dd'].map(color=>({color}))}).then(h=>{if(!h)return;heroApi=h;window.wuHero=h;$('hero').classList.add('live')}).catch(()=>{});document.head.append(s)}
 window.requestIdleCallback?requestIdleCallback(go,{timeout:900}):setTimeout(go,250)
}
$('v-home').addEventListener('click',e=>{
 const g=e.target.closest('[data-hmmode]');if(g){const x=plan();x.mode=g.dataset.hmmode;put(x);location.hash='#tower';return}
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.hmgo)goTeam(b.dataset.hmgo.split('|'))
 else if(b.id==='hmRandom'){const list=rotationBook.filter(g=>!g.custom),mine=list.filter(g=>g.members.every(L.has)),from=mine.length?mine:list;goTeam(from[Math.floor(Math.random()*from.length)].members)}
})
box.addEventListener('toggle',e=>{if(e.target.classList?.contains('twSet'))setOpen=e.target.open},true)
window.wuTower=()=>{draw();if(location.hash==='#teams'&&!$('pickBody').hidden)window.wuDrillPicks()}
document.addEventListener('click',e=>{if(!e.target.closest('[data-next="tower"]'))return;location.hash='#tower';setTimeout(()=>{scrollTo(0,0);const t=plan();if(!t.all&&!shown(t).some(s=>t.slots[s.id]))$('twAuto').click()},120)})
addEventListener('hashchange',()=>{if(dlg.open)dlg.close();if(location.hash==='#tower'||location.hash==='#home'||!location.hash)draw()})
setInterval(()=>{if(!document.hidden&&!dlg.open&&!$('v-home').hidden)home()},60000)
draw()
if(location.hash==='#teams'&&!$('pickBody').hidden){$('drillPicks').innerHTML='<h3>正在幫你挑隊伍…</h3><div class="dpWait" aria-hidden="true"></div>';setTimeout(()=>{if(!$('pickBody').hidden)window.wuDrillPicks()},60)} // 先讓畫面出來再算，慢的手機才不會整頁卡住
})()
