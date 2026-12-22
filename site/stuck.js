// 打不過？一步一步找原因（v9.2，2026-12-22）
// 說法整理自 B 站教學：鳴潮派派 BV1KgHHzkE7Y（六鏈打不滿的原因）、白羽Baiyuleta BV15ZN66WExs（分隊、一圈 30 秒）、Rover-95 BV1GrQVBWENP（逆抗性）、
// 芦毛灰姑娘_ BV1z8DXBgESC 與清晨不易 BV1VD5jzWEsG（共鳴效率）、久晨ovo BV1R1sqzCEkU（守岸人）與 BV1DGLn6UEF2（一輪 25～30 秒）、阿龍Orlok BV1sYCVzgE77（處決、被打斷）、阿奇_____ BV18JWJ6eEdi（剩餘時間）
(()=>{
'use strict'
const L=window.WuLab,E=window.WuEasy;if(!L||!E)return
const dlg=document.createElement('dialog');dlg.id='stuckDlg';dlg.setAttribute('aria-label','打不過怎麼辦');document.body.appendChild(dlg)
let m=[],slot=null,t0=0,last=0,laps=[],timer=0
const face=x=>'<img src="'+iconOf(x)+'" alt="" loading="lazy">',mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
const SUP=['守岸人','維里奈','白芷','莫寧','卜靈','莉莉','穗穗']
// 這支隊的作者有沒有寫共鳴效率
const said=()=>{for(const g of E.list(m)){const s=((g.tip||'')+'。'+(g.info||'')).split(/。|　·　/).find(q=>/共鳴效率/.test(q)&&/\d%/.test(q));if(s){const i=s.indexOf('共鳴效率');return {by:E.byOf(g),t:s.slice(i).split(' · ')[0].trim()}}}return null}
const need=x=>L.panelGoal(x).共鳴效率||0
function eff(){
 const w=said(),p=(L.p&&L.p.panels)||{}
 return '<ul class="skEff">'+m.map(x=>{const n=need(x),v=+((p[x]||{}).共鳴效率)||0;return '<li'+(n&&v&&v<n?' class="low"':'')+'>'+face(x)+'<b>'+esc(x)+'</b><span>'+(n?Math.round(n)+'% 以上':SUP.includes(x)?'越高越好':'沒有特別要求')+(v&&n?'<small>'+(v<n?'你 '+v+'%，還差 '+Math.ceil(n-v)+'%':'你 '+v+'%，夠了')+'</small>':'')+'</span></li>'}).join('')+'</ul>'+(w?'<p class="skBy">'+esc(w.by)+' 用這隊時的建議：'+esc(w.t.replace(/^共鳴效率(建議)?[：:]?\s*/,''))+'</p>':'')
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
 step(1,'這隊在這裡有沒有吃虧',s?(s.bad.length?'<p class="skBad">有。'+s.bad.map(esc).join('；')+'，傷害會少很多。先換一隊再打。</p><div class="btns"><button type="button" class="btn primary" data-sk="swap">換一隊</button></div>':'<p class="skOk">✓ 沒有吃虧'+(s.good.length?'，而且'+s.good.map(esc).join('；'):'')+'。</p>'):'<p>敵人是什麼屬性，打牠的同屬性傷害就會少很多。主力是'+esc(CH[L.leadOf(m)][2])+'，避開'+esc(CH[L.leadOf(m)][2])+'屬性的敵人。到「副本組隊」會自動幫你避開。</p>')+
 step(2,'大招轉得回來嗎','<p>共鳴效率不夠，大招會慢一拍，整圈都跟著慢。雙爆再高也補不回來，先把這個補滿。</p>'+eff())+
 step(3,'先只打輪切','<p>一個人打完，頭像旁的協奏圈滿了，再換下一位。圈沒滿就多點幾下普攻，沒滿就換人會少掉全隊的加成。</p>'+(shore?'<p>守岸人普攻打到舉手會停一下。這時按閃避、大招，或滿能量的重擊，就能馬上接下去。</p>':'')+(easy?'<div class="btns"><button type="button" class="btn primary" data-sk="easy">'+(isEasy?'練這隊的輪切軸':'改用輪切軸來練')+'</button></div>':''))+
 step(4,'看一圈花幾秒','<p>第一圈 35 秒內，之後每圈 30 秒內就夠。'+(s&&s.limit?'這裡要剩 '+s.left+' 以上才拿滿印記，也就是 '+s.limit+' 秒內打完，大約 '+Math.floor(s.limit/30)+' 圈。':'')+'把手機放旁邊，開打時按一下，每打完一圈再按一下。</p><div id="skClock">'+clock()+'</div>')+
 step(5,'主力開大時，加成都在嗎','<p>看血條上方的小圖示。隊友交棒後的加成大多撐十幾秒到三十秒，主力要趁還在的時候開大。圖示不見了，就是前面拖太久。</p>')+
 step(6,'被打斷不用重來','<p>站起來接著往下打就好。敵人出現處決提示就直接按，不用留。大招別拿來收殘血，留給下一隻。</p>')+
 (s&&s.mode==='tower'?step(7,'好隊伍有沒有留給難的樓層','<p>左右塔 1～3 層很簡單，一兩位次要的主力就能過。最強的兩隊留給中塔，再來是左右塔第 4 層。武器和聲骸打完一層就能拆下來給下一隊用。</p>'):'')+
 '</ol><p class="skEnd">都做到了還是差一點：'+(E.list(m).some(g=>E.about(g).type!=='輪切')?'回到這隊選「輪椅軸」或「進階軸」，同樣的角色會打得更快。':'換一隊試試，或到「配隊建議」看誰最有幫助。')+'</p><details class="fold"><summary>這些說法從哪來</summary><p>整理自 B 站教學：'+[['鳴潮派派','BV1KgHHzkE7Y'],['白羽Baiyuleta','BV15ZN66WExs'],['Rover-95','BV1GrQVBWENP'],['芦毛灰姑娘_','BV1z8DXBgESC'],['清晨不易','BV1VD5jzWEsG'],['久晨ovo','BV1R1sqzCEkU'],['阿龍Orlok','BV1sYCVzgE77'],['阿奇_____','BV18JWJ6eEdi']].map(([n,v])=>guideLink('https://www.bilibili.com/video/'+v+'/',n)).join('、')+'。共鳴效率的數字是庫洛官方攻略站的建議。</p></details>'
}
const redraw=()=>{const b=document.getElementById('skClock');if(b)b.innerHTML=clock()}
const halt=()=>{clearInterval(timer);timer=0;t0=0}
window.wuStuck=(team,id)=>{
 m=team.slice();slot=id&&window.wuSlotInfo?window.wuSlotInfo(id):null;halt();laps=[];draw()
 if(!dlg.open){dlg.showModal();dlg.scrollTop=0}
}
dlg.addEventListener('close',halt)
dlg.addEventListener('click',e=>{
 if(e.target===dlg){dlg.close();return}
 const b=e.target.closest('[data-sk]');if(!b)return;const k=b.dataset.sk
 if(k==='x')dlg.close()
 if(k==='start'){laps=[];t0=last=performance.now();clearInterval(timer);timer=setInterval(()=>{const x=document.getElementById('skTime');if(x&&t0)x.textContent=mmss((performance.now()-t0)/1000)},250);redraw();dlg.querySelector('[data-sk=lap]')?.focus()}
 if(k==='lap'){const n=performance.now();laps.push((n-last)/1000);last=n;redraw();dlg.querySelector('[data-sk=lap]')?.focus()}
 if(k==='stop'){halt();redraw()}
 if(k==='easy'){const g=E.list(m).find(g=>E.about(g).type==='輪切');E.choose(g);dlg.close();location.hash='#teams';setTimeout(()=>{pickTeam(m.slice());document.querySelector('.ways3')?.scrollIntoView({block:'center'})},60)}
 if(k==='swap'&&slot){dlg.close();setTimeout(()=>document.querySelector('[data-twpick="'+slot.id+'"]')?.click(),60)}
})
document.addEventListener('click',e=>{const b=e.target.closest('[data-stuck]');if(!b)return;const id=b.dataset.stuck,i=id&&window.wuSlotInfo?window.wuSlotInfo(id):null;window.wuStuck(i?i.m:currentGuide.members,id)})
})()
