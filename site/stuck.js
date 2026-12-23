// 打不過？一步一步找原因（v9.3，2026-12-22）
// 說法整理自 B 站教學：鳴潮派派 BV1KgHHzkE7Y（六鏈打不滿的原因）、白羽Baiyuleta BV15ZN66WExs（分隊、一圈 30 秒）、Rover-95 BV1GrQVBWENP（逆抗性）、
// 芦毛灰姑娘_ BV1z8DXBgESC 與清晨不易 BV1VD5jzWEsG（共鳴效率）、久晨ovo BV1R1sqzCEkU（守岸人）與 BV1DGLn6UEF2（一輪 25～30 秒）、阿龍Orlok BV1sYCVzgE77（處決、被打斷）、阿奇_____ BV18JWJ6eEdi（剩餘時間）
(()=>{
'use strict'
const L=window.WuLab,E=window.WuEasy;if(!L||!E)return
const dlg=document.createElement('dialog');dlg.id='stuckDlg';dlg.setAttribute('aria-label','打不過怎麼辦');document.body.appendChild(dlg)
let m=[],slot=null,t0=0,last=0,laps=[],timer=0
const face=x=>'<img src="'+iconOf(x)+'" alt="" loading="lazy">',mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
// 這支隊的作者有沒有寫共鳴效率
const said=()=>{for(const g of E.list(m)){const s=((g.tip||'')+'。'+(g.info||'')).split(/。|　·　/).find(q=>/共鳴效率/.test(q)&&/\d%/.test(q));if(s)return {by:E.byOf(g),t:s.split(' · ').find(q=>/共鳴效率/.test(q)).replace(/^原作(建議|測試)/,'').trim()}}return null}
// 整張面板：標準、你的、差多少。填了就存進「我的角色 → 畢業面板」，兩邊是同一份
const unit=k=>/^(攻擊|生命|防禦)$/.test(k)?'':'%',mineOf=(x,k)=>+(((L.p.panels||{})[x]||{})[k])||0,num=v=>Math.round(v*10)/10
const gapOf=(x,k,v)=>{const u=mineOf(x,k);return u?num(v-u):null}
const gapHtml=(x,k,v)=>{const d=gapOf(x,k,v);return d===null?'<em>未填</em>':d>0?'<em class="low">差 '+d+unit(k)+'</em>':'<em class="ok">✓ 夠了</em>'}
const sumHtml=()=>{
 const all=m.flatMap(x=>Object.entries(L.panelGoal(x)).map(([k,v])=>({x,k,v,d:gapOf(x,k,v)}))),done=all.filter(r=>r.d!==null),low=done.filter(r=>r.d>0).sort((a,b)=>(b.k==='共鳴效率')-(a.k==='共鳴效率')||b.d/b.v-a.d/a.v)
 if(!done.length)return '<p>在「你的」那格填上遊戲角色頁的數字，馬上會算出差多少。</p>'
 return low.length?'<p class="skBad">先補這個：<b>'+esc(low[0].x)+'的'+low[0].k+'，差 '+low[0].d+unit(low[0].k)+'</b>'+(low.length>1?'。接著是'+low.slice(1,3).map(r=>esc(r.x)+'的'+r.k).join('、'):'')+'。</p>':'<p class="skOk">✓ 填好的都達標'+(done.length<all.length?'，還有 '+(all.length-done.length)+' 格沒填':'，面板沒問題，看下一步')+'。</p>'
}
function eff(){
 const w=said()
 return '<div id="skSum">'+sumHtml()+'</div><div class="skPanels">'+m.map(x=>{const g=Object.entries(L.panelGoal(x)).sort((a,b)=>(b[0]==='共鳴效率')-(a[0]==='共鳴效率')),by=L.effBy(x);return '<section><h4>'+face(x)+esc(x)+'</h4>'+(g.length?'<table><thead><tr><th scope="col">項目</th><th scope="col">標準</th><th scope="col">你的</th><th scope="col">差多少</th></tr></thead><tbody>'+g.map(([k,v])=>'<tr><th scope="row">'+k+'</th><td>'+num(v)+unit(k)+(k==='共鳴效率'&&by?'<sup>＊</sup>':'')+'</td><td><input type="number" inputmode="decimal" step="any" min="0" max="999999" data-skv="'+k+'" data-skx="'+esc(x)+'" aria-label="'+esc(x)+'的'+k+'" value="'+(mineOf(x,k)||'')+'"></td><td data-skg>'+gapHtml(x,k,v)+'</td></tr>').join('')+'</tbody></table>'+(g.some(q=>q[0]==='共鳴效率')?'':'<p class="skBy">'+(L.effFree(x)||'沒有找到這位的共鳴效率建議。大招每圈都開得出來就夠了。')+'</p>')+(L.effOf(x)?.[2]?'<p class="skBy">共鳴效率出自'+guideLink(L.effOf(x)[2],'官方攻略站的另一篇')+'。</p>':'')+(by?'<p class="skBy">＊ 攻略站沒寫，這是 '+esc(by)+' 的建議。</p>':''):'<p class="skBy">官方攻略站還沒有這位的標準。</p>')+'</section>'}).join('')+'</div>'+(w?'<p class="skBy">'+esc(w.by)+' 打這隊時的建議：'+esc(w.t.replace(/^共鳴效率建議[：:]?\s*/,'共鳴效率 '))+'。'+'</p>':'')
}
const lapGoal=i=>i?30:35
function clock(){
 const on=!!t0,now=on?(performance.now()-t0)/1000:0,all=laps.reduce((a,b)=>a+b,0),limit=slot&&slot.limit
 return '<div class="skClock"><div class="skNow"><b id="skTime">'+mmss(on?now:all)+'</b><span>'+(on?'第 '+(laps.length+1)+' 圈':laps.length?'打了 '+laps.length+' 圈':'還沒開始')+'</span></div><div class="btns"><button type="button" class="btn primary" data-sk="'+(on?'lap':'start')+'">'+(on?'這圈打完了':laps.length?'重新計時':'開打就按這裡')+'</button>'+(on?'<button type="button" class="btn" data-sk="stop">結束</button>':'')+'</div></div>'+
 (laps.length?'<ol class="skLaps">'+laps.map((v,i)=>{const over=v-lapGoal(i);return '<li class="'+(over>0?'slow':'ok')+'"><b>第 '+(i+1)+' 圈</b><span>'+Math.round(v)+' 秒</span><em>'+(over>0?'慢了 '+Math.ceil(over)+' 秒':'✓ 夠快')+'</em></li>'}).join('')+'</ol>':'')+
 (!on&&laps.length?'<p class="skSay">'+(laps.some((v,i)=>v>lapGoal(i))?'慢的那幾圈，多半是協奏沒滿還在等，或是大招沒好。回到第 2、3 步看看。':'速度沒問題。'+(limit&&all>limit?'':'還是打不過的話，看第 5 步。'))+'</p>':'')
}
function draw(){
 const s=slot,easy=E.list(m).find(g=>E.about(g).type==='輪切'),cur=matching(m),isEasy=cur&&E.about(cur).type==='輪切',shore=m.includes('守岸人')
 const step=(n,t,b)=>'<li><i>'+n+'</i><div><h3>'+t+'</h3>'+b+'</div></li>'
 dlg.innerHTML='<div class="skHead"><div><h2>打不過？照順序檢查</h2><p>'+m.map(esc).join('・')+(s?'　'+esc(s.where):'')+'</p></div><button type="button" class="btn" data-sk="x" aria-label="關閉">×</button></div><p class="skLead">角色很強還是打不過，通常是下面其中一件事。從第 1 步開始，做到哪裡過了就停。</p><ol class="skSteps">'+
 step(1,'這隊在這裡有沒有被剋',s?(s.bad.length?'<p class="skBad">有。'+s.bad.map(esc).join('；')+'，傷害會少很多。按下面這顆，直接換成不會被剋的隊伍。</p><div class="btns"><button type="button" class="btn primary" data-sk="fix">幫我換一隊</button><button type="button" class="btn" data-sk="swap">自己挑</button></div>':'<p class="skOk">✓ 沒有被剋'+(s.good.length?'，而且'+s.good.map(esc).join('；'):'')+'。</p>')+'<p class="skBy">只看主力'+esc(L.leadOf(m))+'的屬性（'+esc(CH[L.leadOf(m)][2])+'）。隊友跟敵人同屬性沒關係，照打。</p>':'<p>敵人是什麼屬性，打牠的同屬性傷害就會少很多。主力是'+esc(CH[L.leadOf(m)][2])+'，避開'+esc(CH[L.leadOf(m)][2])+'屬性的敵人。隊友的屬性不影響。到「副本組隊」會自動幫你避開。</p>')+
 step(2,'面板差在哪','<p>先看共鳴效率。不夠的話大招會慢一拍，整圈都跟著慢，雙爆再高也補不回來。</p>'+eff())+
 (m.length<3?step(3,'這裡只放了 '+m.length+' 位','<p>人不夠就吃不到隊友的加成。還有沒用到的角色就加進來，先加會補血的（守岸人、維里奈、白芷）。真的沒人，就能量滿了開大招、技能好了就放。</p>'+(s?'<div class="btns"><button type="button" class="btn primary" data-sk="swap">換成三個人的隊伍</button></div>':'')):step(3,'先只打輪切','<p>一個人打完，血條左邊的圓圈（協奏）滿了，再換下一位。圈沒滿就多點幾下普攻，沒滿就換人會少掉全隊的加成。</p>'+(shore?'<p>守岸人普攻打到舉手會停一下。這時按閃避、大招，或滿能量的重擊，就能馬上接下去。</p>':'')+(easy?'<div class="btns"><button type="button" class="btn primary" data-sk="easy">'+(isEasy?'練這隊的輪切軸':'改用輪切軸來練')+'</button></div>':'')))+
 step(4,'看一圈花幾秒','<p>第一圈 35 秒內，之後每圈 30 秒內就夠。'+(s&&s.limit?'這裡要剩 '+s.left.trim()+'以上才拿滿印記，也就是 '+s.limit+' 秒內打完，大約 '+Math.floor(s.limit/30)+' 圈。':'')+'把手機放旁邊，開打時按一下，每打完一圈再按一下。</p><div id="skClock">'+clock()+'</div>')+
 (m.length<3?step(5,'大招好了就開','<p>一個人打，沒有加成要趕，大招亮了就放。普攻打到回路滿再重擊。</p>'):step(5,'主力上場後，趕快開大招',buffHtml()))+
 step(6,'被打斷不用重來','<p>站起來接著往下打就好。敵人出現處決提示就直接按，不用留。大招別拿來收殘血，留給下一隻。</p>')+
 (s&&s.mode==='tower'?step(7,'好隊伍有沒有留給難的樓層','<p>左右塔 1～3 層很簡單，一兩位次要的主力就能過。最強的兩隊留給中塔，再來是左右塔第 4 層。武器和聲骸打完一層就能拆下來給下一隊用。</p>'):'')+
 '</ol><p class="skEnd">都做到了還是差一點：'+(E.list(m).some(g=>E.about(g).type!=='輪切')?'回到這隊選「輪椅軸」或「進階軸」，同樣的角色會打得更快。':'換一隊試試，或到「配隊建議」看誰最有幫助。')+'</p><details class="fold"><summary>這些說法從哪來</summary><p>整理自 B 站教學：'+[['鳴潮派派','BV1KgHHzkE7Y'],['白羽Baiyuleta','BV15ZN66WExs'],['Rover-95','BV1GrQVBWENP'],['芦毛灰姑娘_','BV1z8DXBgESC'],['清晨不易','BV1VD5jzWEsG'],['久晨ovo','BV1R1sqzCEkU'],['阿龍Orlok','BV1sYCVzgE77'],['阿奇_____','BV18JWJ6eEdi']].map(([n,v])=>guideLink('https://www.bilibili.com/video/'+v+'/',n)).join('、')+'。面板標準是庫洛官方攻略站的建議；攻略站沒寫共鳴效率的，用 B 站作者寫明的數字，旁邊有標＊。隊友加成的秒數取自'+guideLink('https://wutheringwaves.fandom.com/wiki/Outro_Skill','鳴潮 Wiki')+'與'+guideLink('https://www.prydwen.gg/wuthering-waves/characters','Prydwen')+'。</p></details>'
}
// 隊友下場時給的加成撐幾秒。[給下一位的秒數（下一位離場就消失）, 全隊共用的秒數]；取自 鳴潮 Wiki 的 Outro Skill 列表與 Prydwen 各角色頁（2026-12-22）
const OUT={洛可可:[14],奧古斯塔:[14],折枝:[14],坎特蕾拉:[14],桃祈:[14],莫特斐:[14],散華:[14],露帕:[14],吟霖:[14],仇遠:[14],布蘭特:[14],鑒心:[14],弗洛洛:[14],丹瑾:[14],秋水:[14],琳奈:[14],蕾貝卡:[14],露西:[14],燈燈:[10],尤諾:[10],長離:[10],鎖暝:[8],安娜:[16],穗穗:[14,30],守岸人:[0,30],維里奈:[0,30],莫寧:[0,30],莉莉:[0,30],夏空:[0,30],千咲:[0,20],贊妮:[0,20]}
const outOf=(x,c)=>x==='達妮婭'?(c==='愛彌斯'?[0,30]:[16]):x==='洛瑟菈'?(['西格莉卡','嘉貝莉娜','弗洛洛'].includes(c)?[14]:[0,30]):OUT[x]||[0,0]
// 主力真正輸出的那次上場，前面接的是誰
function hand(){
 const c=L.leadOf(m),l=E.list(m),g=l.find(q=>E.about(q).type==='輪切')||l[0];if(!g)return null
 const r=g.loop||g.first,i=r.reduce((b,x,j)=>x[0]===c&&(b<0||x[3].length>r[b][3].length)?j:b,-1);if(i<0)return null
 const p=r[(i-1+r.length)%r.length][0];if(p===c)return null
 const [a,b]=outOf(p,c),others=m.filter(x=>x!==c&&x!==p).map(x=>[x,outOf(x,c)[1]||0]).filter(x=>x[1])
 return {c,p,s:a||b||0,only:!!a,others}
}
let b0=0,bEnd=null,bTimer=0
const bar=h=>{const now=b0?(performance.now()-b0)/1000:0,left=Math.max(0,h.s-now);return '<div class="skBar"><i style="width:'+(b0||bEnd===null?left/h.s*100:Math.max(0,h.s-bEnd)/h.s*100)+'%"></i><b>'+(b0?Math.ceil(left)+' 秒':bEnd===null?h.s+' 秒':'')+'</b></div>'}
function buffHtml(){
 const h=hand()
 if(!h||!h.s)return '<p>隊友下場時會把加成交給下一位，只撐十幾秒。所以主力一上場就照軸打，不要先閒晃，也不要中途換人，直到大招放出去。</p>'
 return '<div class="skHand"><figure>'+face(h.p)+'<figcaption>'+esc(h.p)+'<small>先下場</small></figcaption></figure><span>加成 '+h.s+' 秒 →</span><figure>'+face(h.c)+'<figcaption>'+esc(h.c)+'<small>主力上場</small></figcaption></figure></div>'+
 '<p>'+esc(h.p)+'下場時會給加成，'+(h.s<20?'只有':'有')+' '+h.s+' 秒。'+esc(h.c)+'上場後，<b>'+h.s+' 秒內把大招開出來</b>'+(h.only?'，中途不要換人，一換人加成就沒了':'')+'。不用看血條上的小圖示，數秒數就好。</p>'+
 '<div id="skBuff">'+buffTool(h)+'</div>'+(h.others.length?'<p class="skBy">'+h.others.map(([x,s])=>esc(x)+'的加成是全隊共用，有 '+s+' 秒').join('；')+'，照順序打就會一直在。</p>':'')
}
const buffTool=h=>bar(h)+'<div class="btns"><button type="button" class="btn primary" data-sk="'+(b0?'ult':'in')+'">'+(b0?'大招開了':(bEnd===null?'':'再試一次：')+esc(h.c)+'上場時按')+'</button></div>'+(bEnd===null?'':bEnd<=h.s?'<p class="skOk">✓ 花了 '+bEnd.toFixed(1)+' 秒，加成有吃到。</p>':'<p class="skBad">花了 '+bEnd.toFixed(1)+' 秒，慢了 '+Math.ceil(bEnd-h.s)+' 秒。進場先照軸打到能開大，中間少閃避、不要停。</p>')
const drawBuff=()=>{const h=hand(),x=document.getElementById('skBuff');if(h&&x)x.innerHTML=buffTool(h)}
const redraw=()=>{const b=document.getElementById('skClock');if(b)b.innerHTML=clock()}
const halt=()=>{clearInterval(timer);timer=0;t0=0},haltB=()=>{clearInterval(bTimer);bTimer=0;b0=0}
window.wuStuck=(team,id)=>{
 m=team.slice();slot=id&&window.wuSlotInfo?window.wuSlotInfo(id):null;halt();haltB();bEnd=null;laps=[];draw()
 if(!dlg.open){dlg.showModal();dlg.scrollTop=0}
}
dlg.addEventListener('close',()=>{halt();haltB()})
dlg.addEventListener('input',e=>{const b=e.target;if(!b.dataset.skv)return;const x=b.dataset.skx,k=b.dataset.skv,p=L.p;p.panels={...(p.panels||{})};p.panels[x]={...(p.panels[x]||{}),[k]:L.clampNum(b.value,999999)};L.save();b.closest('tr').querySelector('[data-skg]').innerHTML=gapHtml(x,k,L.panelGoal(x)[k]);document.getElementById('skSum').innerHTML=sumHtml()})
dlg.addEventListener('click',e=>{
 if(e.target===dlg){dlg.close();return}
 const b=e.target.closest('[data-sk]');if(!b)return;const k=b.dataset.sk
 if(k==='x')dlg.close()
 if(k==='start'){laps=[];t0=last=performance.now();clearInterval(timer);timer=setInterval(()=>{const x=document.getElementById('skTime');if(x&&t0)x.textContent=mmss((performance.now()-t0)/1000)},250);redraw();dlg.querySelector('[data-sk=lap]')?.focus()}
 if(k==='lap'){const n=performance.now();laps.push((n-last)/1000);last=n;redraw();dlg.querySelector('[data-sk=lap]')?.focus()}
 if(k==='stop'){halt();redraw()}
 if(k==='easy'){const g=E.list(m).find(g=>E.about(g).type==='輪切');E.choose(g);dlg.close();location.hash='#teams';setTimeout(()=>{pickTeam(m.slice());document.querySelector('.ways3')?.scrollIntoView({block:'center'})},60)}
 if(k==='in'){haltB();bEnd=null;b0=performance.now();bTimer=setInterval(()=>{const h=hand(),x=dlg.querySelector('.skBar');if(!x||!h||!b0)return;const left=h.s-(performance.now()-b0)/1000;x.classList.toggle('late',left<=0);x.firstChild.style.width=Math.max(0,left/h.s*100)+'%';x.lastChild.textContent=left>0?Math.ceil(left)+' 秒':'加成沒了';if(left<-30){haltB();bEnd=h.s+30;drawBuff()}},100);drawBuff();dlg.querySelector('[data-sk=ult]')?.focus()}
 if(k==='ult'&&b0){bEnd=(performance.now()-b0)/1000;haltB();drawBuff();dlg.querySelector('[data-sk=in]')?.focus()}
 if(k==='fix'&&slot){const r=window.wuFixSlot&&window.wuFixSlot(slot.id);if(r){notify('換好了：'+r[0].join('・'));window.wuStuck(r[0],window.wuSlotInfo(slot.id)?.m.join()===r[0].join()?slot.id:'')}else{const x=dlg.querySelector('.skBad');if(x)x.textContent='你有的角色裡，沒有不會被剋的隊伍可以換。先打別層，或多練一位不同屬性的主力。'}}
 if(k==='swap'&&slot){dlg.close();setTimeout(()=>document.querySelector('[data-twpick="'+slot.id+'"]')?.click(),60)}
})
document.addEventListener('click',e=>{const b=e.target.closest('[data-stuck]');if(!b)return;const id=b.dataset.stuck,i=id&&window.wuSlotInfo?window.wuSlotInfo(id):null;window.wuStuck(i?i.m:currentGuide.members,id)})
})()
