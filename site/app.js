// ================= 資料 =================
const EL = { 冷凝: '--glacio', 熱熔: '--fusion', 導電: '--electro', 氣動: '--aero', 衍射: '--spectro', 湮滅: '--havoc' };
const WP = ['迅刀', '長刃', '佩槍', '臂鎧', '音感儀'];
const CHARS = [
  ['莉莉','Lily','衍射','佩槍'],
  ['安娜','Anna','熱熔','音感儀'],['露希爾','Lucielle','衍射','佩槍'],
  ['秋水','Aalto','氣動','佩槍'],['愛彌斯','Aemeath','熱熔','迅刀'],['奧古斯塔','Augusta','導電','長刃'],['白芷','Baizhi','冷凝','音感儀'],
  ['布蘭特','Brant','熱熔','迅刀'],['卜靈','Buling','導電','音感儀'],['卡卡羅','Calcharo','導電','長刃'],['椿','Camellya','湮滅','迅刀'],
  ['坎特蕾拉','Cantarella','湮滅','音感儀'],['珂萊塔','Carlotta','冷凝','佩槍'],['卡提希婭','Cartethyia','氣動','迅刀'],['長離','Changli','熱熔','迅刀'],
  ['千咲','Chisa','湮滅','長刃'],['熾霞','Chixia','熱熔','佩槍'],['夏空','Ciaccona','氣動','佩槍'],['丹瑾','Danjin','湮滅','迅刀'],
  ['達妮婭','Denia','熱熔','音感儀'],['安可','Encore','熱熔','音感儀'],['嘉貝莉娜','Galbrena','熱熔','佩槍'],['緋雪','Hiyuki','冷凝','迅刀'],
  ['心','Hsin','導電','音感儀'],['尤諾','Iuno','氣動','臂鎧'],['鑒心','Jianxin','氣動','臂鎧'],['景燃','Jingran','熱熔','長刃'],
  ['今汐','Jinhsi','衍射','長刃'],['忌炎','Jiyan','氣動','長刃'],['凌陽','Lingyang','冷凝','臂鎧'],['洛瑟菈','Lucilla','冷凝','音感儀'],
  ['露西','Lucy','衍射','佩槍'],['燈燈','Lumi','導電','長刃'],['露帕','Lupa','熱熔','長刃'],['陸·赫斯','Luuk Herssen','衍射','臂鎧'],
  ['琳奈','Lynae','衍射','佩槍'],['莫寧','Mornye','熱熔','長刃'],['莫特斐','Mortefi','熱熔','佩槍'],['菲比','Phoebe','衍射','音感儀'],
  ['弗洛洛','Phrolova','湮滅','音感儀'],['清宵','Qingxiao','氣動','迅刀'],['仇遠','Qiuyuan','氣動','迅刀'],['蕾貝卡','Rebecca','導電','佩槍'],
  ['洛可可','Roccia','湮滅','臂鎧'],['漂泊者·氣動','Rover: Aero','氣動','迅刀'],['漂泊者·導電','Rover: Electro','導電','迅刀'],
  ['漂泊者·湮滅','Rover: Havoc','湮滅','迅刀'],['漂泊者·衍射','Rover: Spectro','衍射','迅刀'],['散華','Sanhua','冷凝','迅刀'],
  ['守岸人','Shorekeeper','衍射','音感儀'],['西格莉卡','Sigrika','氣動','臂鎧'],['穗穗','Suisui','冷凝','音感儀'],['鎖暝','Suoming','導電','迅刀'],
  ['桃祈','Taoqi','湮滅','長刃'],['維里奈','Verina','衍射','音感儀'],['相里要','Xiangli Yao','導電','臂鎧'],['秧秧·玄翎','Yangyang: Xuanling','湮滅','迅刀'],
  ['秧秧','Yangyang','氣動','迅刀'],['吟霖','Yinlin','導電','音感儀'],['釉瑚','Youhu','冷凝','臂鎧'],['淵武','Yuanwu','導電','臂鎧'],
  ['贊妮','Zani','衍射','臂鎧'],['折枝','Zhezhi','冷凝','音感儀'],
];
// 角色由新到舊排列：版本取自 wutheringwaves.wiki.gg「Resonators/List」的 Version 欄；安娜、露希爾為 4.0 預告角色。同版本內維持原順序。
const CHAR_VER = {"Lily": 3.8, "Anna": 4.0, "Lucielle": 4.0, "Aalto": 1.0, "Aemeath": 3.1, "Augusta": 2.6, "Baizhi": 1.0, "Brant": 2.1, "Buling": 2.8, "Calcharo": 1.0, "Camellya": 1.4, "Cantarella": 2.2, "Carlotta": 2.0, "Cartethyia": 2.4, "Changli": 1.1, "Chisa": 2.8, "Chixia": 1.0, "Ciaccona": 2.3, "Danjin": 1.0, "Denia": 3.3, "Encore": 1.0, "Galbrena": 2.7, "Hiyuki": 3.3, "Hsin": 3.7, "Iuno": 2.6, "Jianxin": 1.0, "Jingran": 3.6, "Jinhsi": 1.1, "Jiyan": 1.0, "Lingyang": 1.0, "Lucilla": 3.4, "Lucy": 3.4, "Lumi": 1.4, "Lupa": 2.4, "Luuk Herssen": 3.1, "Lynae": 3.0, "Mornye": 3.0, "Mortefi": 1.0, "Phoebe": 2.1, "Phrolova": 2.5, "Qingxiao": 3.6, "Qiuyuan": 2.7, "Rebecca": 3.4, "Roccia": 2.0, "Rover: Aero": 2.2, "Rover: Electro": 3.5, "Rover: Havoc": 1.0, "Rover: Spectro": 1.0, "Sanhua": 1.0, "Shorekeeper": 1.3, "Sigrika": 3.2, "Suisui": 3.5, "Suoming": 3.7, "Taoqi": 1.0, "Verina": 1.0, "Xiangli Yao": 1.2, "Yangyang: Xuanling": 3.5, "Yangyang": 1.0, "Yinlin": 1.0, "Youhu": 1.3, "Yuanwu": 1.0, "Zani": 2.3, "Zhezhi": 1.2};
{const at=new Map(CHARS.map((c,i)=>[c,i]));CHARS.sort((a,b)=>(CHAR_VER[b[1]]||0)-(CHAR_VER[a[1]]||0)||at.get(a)-at.get(b))
// 今汐之後照使用者指定的順序，其餘（多為四星）接在後面
const tail='吟霖 忌炎 漂泊者·衍射 漂泊者·湮滅 漂泊者·氣動 漂泊者·導電 維里奈 安可 鑒心 卡卡羅 凌陽 卜靈 燈燈 釉瑚'.split(' '),moved=tail.map(n=>CHARS.splice(CHARS.findIndex(c=>c[0]===n),1)[0]);CHARS.splice(CHARS.findIndex(c=>c[0]==='今汐')+1,0,...moved)}
const CH = Object.fromEntries(CHARS.map(c => [c[0], c]));
// 圖片：角色頭像與武器圖示取自 nanoka.cc（遊戲素材版權屬 Kuro Games）
const HEAD = {"秧秧·玄翎":70,"弗洛洛":41,"坎特蕾拉":34,"洛可可":33,"椿":29,"丹瑾":10,"桃祈":9,"露西":68,"陸·赫斯":54,"琳奈":60,"千咲":57,"贊妮":38,"菲比":45,"守岸人":28,"燈燈":30,"維里奈":3,"清宵":73,"西格莉卡":65,"仇遠":56,"尤諾":48,"卡提希婭":40,"夏空":37,"鑒心":23,"忌炎":11,"秋水":12,"秧秧":1,"鎖暝":76,"心":75,"蕾貝卡":69,"卜靈":58,"奧古斯塔":51,"相里要":25,"今汐":24,"淵武":15,"吟霖":17,"卡卡羅":18,"景燃":74,"達妮婭":64,"愛彌斯":53,"莫寧":61,"嘉貝莉娜":55,"露帕":46,"布蘭特":44,"長離":26,"莫特斐":13,"安可":8,"熾霞":2,"穗穗":71,"洛瑟菈":66,"緋雪":67,"珂萊塔":32,"釉瑚":31,"折枝":27,"凌陽":14,"白芷":6,"散華":7,"漂泊者":4,"漂泊者·氣動":4,"漂泊者·導電":4,"漂泊者·湮滅":4,"漂泊者·衍射":4};
const WID = {"Aureate Zenith":21010104,"Meditations on Mercy":21010094,"Thousandfold Deliverance":21010076,"Autumntrace":21010074,"Starfield Calibrator":21010066,"Helios Cleaver":21010064,"Beguiling Melody":21010063,"Kumokiri":21010056,"Guardian Broadblade":21010053,"Thunderflare Dominion":21010046,"Radiance Cleaver":21010045,"Dauntless Evernight":21010044,"Broadblade of Voyager":21010043,"Wildfire Mark":21010036,"Broadblade#41":21010034,"Ages of Harvest":21010026,"Discord":21010024,"Originite: Type I":21010023,"Verdant Summit":21010016,"Lustrous Razor":21010015,"Broadblade of Night":21010013,"Tyro Broadblade":21010012,"Training Broadblade":21010011,"Unspoken Rue":21020107,"Glint of Clouds":21020106,"Feather Edge":21020104,"Azure Oath":21020096,"Fables of Wisdom":21020094,"Frostburn":21020086,"Endless Collapse":21020084,"Everbright Polestar":21020076,"Lumingloss":21020074,"Emerald Sentence":21020066,"Lunar Cutter":21020064,"Defier's Thorn":21020056,"Guardian Sword":21020053,"Bloodpact's Pledge":21020046,"Laser Shearer":21020045,"Commando of Conviction":21020044,"Sword of Voyager":21020043,"Unflickering Valor":21020036,"Sword#18":21020034,"Red Spring":21020026,"Overture":21020024,"Originite: Type II":21020023,"Somnoire Anchor":21020017,"Blazing Brilliance":21020016,"Emerald of Genesis":21020015,"Sword of Night":21020013,"Tyro Sword":21020012,"Training Sword":21020011,"Solar Flame":21030104,"Romance in Farewell":21030094,"Relativistic Jet":21030084,"Thunderbolt":21030074,"Skull Thrasher":21030066,"Novaburst":21030064,"Spectral Trigger":21030056,"Guardian Pistols":21030053,"Spectrum Blaster":21030046,"Phasic Homogenizer":21030045,"Undying Flame":21030044,"Pistols of Voyager":21030043,"Lux & Umbra":21030036,"Pistols#26":21030034,"Cadenza":21030024,"The Last Dance":21030016,"Static Mist":21030015,"Pistols of Night":21030013,"Tyro Pistols":21030012,"Training Pistols":21030011,"Aether Strike":21040104,"Legend of Drunken Hero":21040094,"Celestial Spiral":21040084,"Stonard":21040074,"Solsworn Ciphers":21040066,"Hollow Mirage":21040064,"Daybreaker's Spine":21040056,"Guardian Gauntlets":21040053,"Pulsation Bracer":21040045,"Amity Accord":21040044,"Gauntlets of Voyager":21040043,"Blazing Justice":21040036,"Gauntlets#21D":21040034,"Tragicomedy":21040026,"Marcato":21040024,"Originite: Type IV":21040023,"Verity's Handle":21040016,"Abyss Surges":21040015,"Gauntlets of Night":21040013,"Training Gauntlets":21040011,"Blooming Jadehaven":21050116,"Radiant Dawn":21050104,"Firstlight's Herald":21050096,"Freeze Frame":21050086,"Fusion Accretion":21050084,"Forged Dwarf Star":21050076,"Augment":21050074,"Lethean Elegy":21050066,"Comet Flare":21050064,"Whispers of Sirens":21050056,"Guardian Rectifier":21050053,"Luminous Hymn":21050046,"Boson Astrolabe":21050045,"Jinzhou Keeper":21050044,"Rectifier of Voyager":21050043,"Stellar Symphony":21050036,"Rectifier#25":21050034,"Ocean's Gift":21050027,"Rime-Draped Sprouts":21050026,"Variation":21050024,"Originite: Type V":21050023,"Call of the Abyss":21050017,"Stringmaster":21050016,"Cosmic Ripples":21050015,"Rectifier of Night":21050013,"Tyro Rectifier":21050012,"Training Rectifier":21050011,"Woodland Aria":21030026,"Originite: Type III":21030023,"Moongazer's Sigil":21040046,"Tyro Gauntlets":21040012,"Waltz in Masquerade":21050094};


const WEAPONS = {
  迅刀: [['Emerald of Genesis','千古洑流'],['Blazing Brilliance','赫奕流明'],['Red Spring','裁春'],['Unflickering Valor','不滅航路'],["Bloodpact's Pledge",'血誓盟約'],["Defier's Thorn",'不屈命定之冠'],['Emerald Sentence','裁竹'],['Laser Shearer','雷射切變'],['Everbright Polestar','永遠的啟明星'],['Frostburn','灼霜'],['Azure Oath','天之蒼蒼'],['Glint of Clouds','雲琅'],['Unspoken Rue','沉冥'],['Lunar Cutter','西升'],['Commando of Conviction','不歸孤軍'],['Sword#18','瞬斬刀-18型'],['Overture','行進序曲'],['Lumingloss','飛景'],['Endless Collapse','永續坍縮'],['Somnoire Anchor','心之錨'],['Fables of Wisdom','風流的寓言詩'],['Feather Edge','翼鋒'],['Guardian Sword','戍關迅刀・鎮海'],['Sword of Voyager','遠行者迅刀・旅跡'],['Originite: Type II','源能迅刀・測貳'],['Sword of Night','暗夜迅刀・黑閃'],['Tyro Sword','原初迅刀・鳴雨'],['Training Sword','教學迅刀']],
  長刃: [['Lustrous Razor','浩境粼光'],['Verdant Summit','蒼鱗千嶂'],['Ages of Harvest','時和歲稔'],['Wildfire Mark','焰痕'],['Thunderflare Dominion','馭冕鑄雷之權'],['Kumokiri','曇切'],['Radiance Cleaver','源能機鋒'],['Starfield Calibrator','宙算儀軌'],['Thousandfold Deliverance','千般渡'],['Helios Cleaver','東落'],['Dauntless Evernight','永夜長明'],['Broadblade#41','重破刃-41型'],['Discord','異響空靈'],['Autumntrace','紋秋'],['Meditations on Mercy','容赦的沉思錄'],['Aureate Zenith','金穹'],['Guardian Broadblade','戍關長刃・定軍'],['Broadblade of Voyager','遠行者長刃・闢路'],['Originite: Type I','源能長刃・測壹'],['Broadblade of Night','暗夜長刃・玄明'],['Beguiling Melody','鈞天正音'],['Tyro Broadblade','原初長刃・樸石'],['Training Broadblade','教學長刃']],
  佩槍: [['Static Mist','停駐之煙'],['The Last Dance','死與舞'],['Woodland Aria','林間的詠嘆調'],['Lux & Umbra','光影雙生'],['Phasic Homogenizer','相位漣漪'],['Spectrum Blaster','溢彩熒輝'],['Spectral Trigger','蜃影'],['Skull Thrasher','碎骨'],['Novaburst','飛逝'],['Undying Flame','無眠烈火'],['Pistols#26','穿擊槍-26型'],['Cadenza','華彩樂段'],['Thunderbolt','奔雷'],['Relativistic Jet','悖論噴流'],['Romance in Farewell','敘別的羅曼史'],['Solar Flame','陽焰'],['Guardian Pistols','戍關佩槍・平雲'],['Pistols of Voyager','遠行者佩槍・洞察'],['Originite: Type III','源能佩槍・測叁'],['Pistols of Night','暗夜佩槍・暗星'],['Tyro Pistols','原初佩槍・穿林'],['Training Pistols','教學佩槍']],
  臂鎧: [['Abyss Surges','擎淵怒濤'],["Verity's Handle",'諸方玄樞'],['Tragicomedy','悲喜劇'],['Blazing Justice','焰光裁定'],["Moongazer's Sigil",'萬物持存的注釋'],['Pulsation Bracer','脈衝協臂'],["Daybreaker's Spine",'白晝之脊'],['Solsworn Ciphers','昭日譯註'],['Hollow Mirage','駭型'],['Amity Accord','袍澤之固'],['Gauntlets#21D','鋼影拳-21丁型'],['Marcato','呼嘯重音'],['Stonard','金掌'],['Celestial Spiral','塵雲旋臂'],['Legend of Drunken Hero','酩酊的英雄志'],['Aether Strike','凌空'],['Guardian Gauntlets','戍關臂鎧・拔山'],['Gauntlets of Voyager','遠行者臂鎧・破障'],['Originite: Type IV','源能臂鎧・測肆'],['Gauntlets of Night','暗夜臂鎧・夜芒'],['Tyro Gauntlets','原初臂鎧・磐岩'],['Training Gauntlets','教學臂鎧']],
  音感儀: [['Cosmic Ripples','漪瀾浮錄'],['Stringmaster','掣傀之手'],['Rime-Draped Sprouts','瓊枝冰綃'],['Stellar Symphony','星序協響'],['Luminous Hymn','和光回唱'],['Whispers of Sirens','海的呢喃'],['Lethean Elegy','幽冥的忘憂章'],['Forged Dwarf Star','贗作的矮星'],['Freeze Frame','存幀'],["Firstlight's Herald",'棲霞飲露'],['Blooming Jadehaven','玉闕玄華'],['Boson Astrolabe','玻色星儀'],['Comet Flare','異度'],['Jinzhou Keeper','今州守望'],['Rectifier#25','鳴動儀-25型'],['Variation','奇幻變奏'],['Augment','清音'],['Fusion Accretion','核熔星盤'],['Call of the Abyss','淵海回聲'],['Waltz in Masquerade','虛飾的華爾滋'],["Ocean's Gift",'大海的饋贈'],['Radiant Dawn','曜光'],['Guardian Rectifier','戍關音感儀・留光'],['Rectifier of Voyager','遠行者矩陣・探幽'],['Originite: Type V','源能音感儀・測五'],['Rectifier of Night','暗夜矩陣・暝光'],['Tyro Rectifier','原初音感儀・聽浪'],['Training Rectifier','教學音感儀']],
};
// 5★ 武器：巴哈姆特〈鳴潮共鳴者及武器中英日韓名字對比（3.7 版本）〉稀有度欄
const FIVE = new Set(["Emerald of Genesis","Blazing Brilliance","Red Spring","Unflickering Valor","Bloodpact's Pledge","Defier's Thorn","Emerald Sentence","Laser Shearer","Everbright Polestar","Frostburn","Azure Oath","Glint of Clouds","Unspoken Rue","Lustrous Razor","Verdant Summit","Ages of Harvest","Wildfire Mark","Thunderflare Dominion","Kumokiri","Radiance Cleaver","Starfield Calibrator","Thousandfold Deliverance","Static Mist","The Last Dance","Woodland Aria","Lux & Umbra","Phasic Homogenizer","Spectrum Blaster","Spectral Trigger","Skull Thrasher","Abyss Surges","Verity's Handle","Tragicomedy","Blazing Justice","Moongazer's Sigil","Pulsation Bracer","Daybreaker's Spine","Solsworn Ciphers","Cosmic Ripples","Stringmaster","Rime-Draped Sprouts","Stellar Symphony","Luminous Hymn","Whispers of Sirens","Lethean Elegy","Forged Dwarf Star","Freeze Frame","Firstlight's Herald","Blooming Jadehaven","Boson Astrolabe"]);
WEAPONS.佩槍.push(['Lullaby','安魂']);FIVE.add('Lullaby');
WEAPONS.長刃.push(['Old Fang','舊齒']);
WEAPONS.音感儀.push(["Nightmare's Desire",'魘欲']);
WEAPONS.佩槍.push(['Meow','喵嗚']);
FIVE.add("Nightmare's Desire"); FIVE.add('Meow');

// 副詞條：名稱、各段數值（最後一個是最高值）
const SUBS = [
  ['暴擊', [6.3,6.9,7.5,8.1,8.7,9.3,9.9,10.5], '%'],
  ['暴擊傷害', [12.6,13.8,15,16.2,17.4,18.6,19.8,21], '%'],
  ['攻擊%', [6.4,7.1,7.9,8.6,9.4,10.1,10.9,11.6], '%'],
  ['生命%', [6.4,7.1,7.9,8.6,9.4,10.1,10.9,11.6], '%'],
  ['防禦%', [8.1,9,10,10.9,11.8,12.8,13.8,14.7], '%'],
  ['共鳴效率', [6.8,7.6,8.4,9.2,10,10.8,11.6,12.4], '%'],
  ['普攻傷害加成', [6.4,7.1,7.9,8.6,9.4,10.1,10.9,11.6], '%'],
  ['重擊傷害加成', [6.4,7.1,7.9,8.6,9.4,10.1,10.9,11.6], '%'],
  ['共鳴技能傷害加成', [6.4,7.1,7.9,8.6,9.4,10.1,10.9,11.6], '%'],
  ['共鳴解放傷害加成', [6.4,7.1,7.9,8.6,9.4,10.1,10.9,11.6], '%'],
  ['攻擊', [30,40,50,60], ''],
  ['生命', [320,360,390,430,470,510,540,580], ''],
  ['防禦', [40,50,60,70], ''],
];

// ================= 共用 =================
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SAVE_KEY=(window.WUWA_PROFILE&&window.WUWA_PROFILE.key)||'wuwa.v2';
let snapshot={},broken=false;
try{const saved=localStorage.getItem(SAVE_KEY);if(saved)snapshot=JSON.parse(saved);if(!snapshot||typeof snapshot!=='object'||Array.isArray(snapshot))throw Error()}catch{snapshot={};broken=true;$('fail').hidden=false}
// 舊公開版把資料存在 wwzh:* 鍵。新版沒有存檔時，一次性帶入同名欄位，不刪除舊鍵。
if(SAVE_KEY==='wuwa.v2'&&!broken&&!Object.keys(snapshot).length){
 try{
  if(localStorage.getItem(SAVE_KEY)===null){
   const old={};
   for(const k of ['accts','gacha','echo','inv','oSel','teamDraft','teams','tier','topup']){
    try{const v=localStorage.getItem('wwzh:'+k);if(v!==null){const x=JSON.parse(v);if(x!==null)old[k]=x}}catch{}
   }
   if(Object.keys(old).length){snapshot=old;localStorage.setItem(SAVE_KEY,JSON.stringify(old))}
  }
 }catch{}
}
let previous=structuredClone(snapshot);
const store={
 get(k,d){return structuredClone(snapshot[k]??d)},
 set(k,v){
  snapshot[k]=structuredClone(v);
  try{
   if(window.WUWA_PROFILE?.pending)return false;if(broken)throw Error();
   const latest=JSON.parse(localStorage.getItem(SAVE_KEY)||'{}');
   const changed=Object.keys(snapshot).filter(x=>JSON.stringify(snapshot[x])!==JSON.stringify(previous[x]));
   if((changed.some(x=>['plan','profiles','workshop'].includes(x))&&latest.accts?.cur!==previous.accts?.cur&&(latest.accts?.cur||'a1')!==(previous.accts?.cur||'a1'))||
      ((previous.accts?.cur||'a1')!==(snapshot.accts?.cur||'a1')&&JSON.stringify(previous.plan)!==JSON.stringify(latest.plan))||changed.some(x=>JSON.stringify(latest[x])!==JSON.stringify(previous[x])&&JSON.stringify(latest[x])!==JSON.stringify(snapshot[x]))){
    $('fail').textContent='你在另一個分頁也改了資料，這頁先停止儲存。請先備份這頁，再重新整理。';broken=true;throw Error()
   }
   if(changed.length){
    for(const x of changed)latest[x]=snapshot[x];
    localStorage.setItem(SAVE_KEY,JSON.stringify(latest));
    for(const x of changed)previous[x]=structuredClone(snapshot[x]);
   }
   $('fail').hidden=true;return true;
  }catch{$('fail').hidden=false;$('saved').textContent='暫未保存';return false}
 }
};



const fmtPct = p => p >= 1-1e-12 ? '100%' : p >= .995 ? '>99%' : p <= 0 ? '0%' : p < 0.0001 ? '<0.01%' : (p * 100).toFixed(p < 0.01 ? 2 : p < 0.1 ? 1 : 0) + '%';
const elVar = el => `var(${EL[el] || '--line'})`;
function toggleChips(boxId, items, set, onChange, colorOf) {
  const box = $(boxId);
  box.innerHTML = items.map(x => `<button type="button" class="chip" aria-pressed="false" data-v="${esc(x)}"${colorOf ? ` style="--el:${colorOf(x)}"` : ''}>${colorOf ? '<span class="dot"></span>' : ''}${esc(x)}</button>`).join('');
  box.onclick = e => { const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v; set.has(v) ? set.delete(v) : set.add(v); b.setAttribute('aria-pressed', set.has(v)); onChange(); };
}

// ================= 路由 =================
const VIEWS = ['home','teams','tower','workshop','plan','characters','tierlist'];
function route() {
  document.documentElement.classList.remove('notHome'); // 開頁時先藏首頁，免得閃一下
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  VIEWS.forEach(n => { $('v-' + n).hidden = n !== v; });
  openView(v);
  if (v === 'tierlist') renderTier();
  if (v === 'teams') renderTeams();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);























// ================= 角色 =================
const cEl = new Set(), cWp = new Set();
function renderChars() {
  const q = $('cq').value.trim().toLowerCase();
  const list = CHARS.filter(([zh, en, el, wp]) => (!q || zh.replaceAll("·","・").includes(q.replaceAll("·","・")) || en.toLowerCase().includes(q)) && (!cEl.size || cEl.has(el)) && (!cWp.size || cWp.has(wp)));
  $('c-count').textContent = `共 ${list.length} 位角色`;
  $('c-grid').innerHTML = list.length ? list.map(([zh, en, el, wp]) =>
    `<div class="card pic" style="--el:${elVar(el)}"><button class="mini" type="button" data-add="${esc(zh)}" aria-label="把${esc(zh)}加入配隊">＋配隊</button><img class="ava" src="${iconOf(zh)}" alt="" loading="lazy"><div><button class="zh lx-link" data-build="${esc(zh)}" title="查看養成攻略">${esc(zh)}</button><div class="en">${esc(en)}</div><div class="meta"><span class="el">${el}</span><span>${wp}</span></div></div></div>`).join('')
    : '<p class="empty">沒有符合的角色。試試清除篩選或換個關鍵字。</p>';
}
toggleChips('c-el', Object.keys(EL), cEl, renderChars, elVar);
toggleChips('c-wp', WP, cWp, renderChars);
$('cq').addEventListener('input', renderChars);
$('c-grid').addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  if(hasMember(b.dataset.add))return notify('此角色已在隊伍中'); const i=team.slots.findIndex(s=>!s)
  if (i < 0) return notify('隊伍已經有三位。到「練軸器」點要換掉的那一位就能換人');
  team.slots[i]=b.dataset.add;if(!store.set('teamDraft',team))return notify('這份打法沒存成功，請到「資料管理」先備份');b.textContent='已加入 ✓';notify('已加入 '+b.dataset.add+'，到「練軸器」看打法');
});

// ================= 抽卡計算 =================
// ponytail: 精確動態規劃；最多算到 目標份數 × 硬保底 × 2 抽
let gPool = 'char';
function rate(n, m) { if (n >= m.hard) return 1; return Math.min(1, m.base + (n >= m.soft ? m.inc * (n - m.soft + 1) : 0)); }
function simulate(m, pity, guar, cap, steps, pool) {
  const H = m.hard, G = pool === 'char' ? 2 : 1, idx = (c, g, k) => (k * G + g) * H + c;
  let cur = new Float64Array(H * G * (cap + 1));
  cur[idx(Math.min(pity, H - 1), pool === 'char' && guar ? 1 : 0, 0)] = 1;
  const snaps = [cur];
  for (let s = 1; s <= steps; s++) {
    const nxt = new Float64Array(cur.length);
    for (let k = 0; k <= cap; k++) for (let g = 0; g < G; g++) for (let c = 0; c < H; c++) {
      const pr = cur[idx(c, g, k)]; if (!pr) continue;
      if (k === cap) { nxt[idx(0, 0, cap)] += pr; continue; }
      const p = rate(c + 1, m);
      if (c + 1 < H) nxt[idx(c + 1, g, k)] += pr * (1 - p);
      if (pool === 'weap' || g === 1) nxt[idx(0, 0, k + 1)] += pr * p;
      else { nxt[idx(0, 0, k + 1)] += pr * p / 2; nxt[idx(0, 1, k)] += pr * p / 2; }
    }
    cur = nxt; snaps.push(cur);
  }
  const atLeast = (snap, j) => { let s = 0; for (let k = j; k <= cap; k++) for (let g = 0; g < G; g++) for (let c = 0; c < H; c++) s += snap[idx(c, g, k)]; return s; };
  return { snaps, atLeast };
}
function setPool(p) {
  gPool=p;const w=p==='weap';
  $('g-astrite').value=plan.stars;$('g-tides').value=w?plan.wt:plan.ct;$('g-pity').value=w?plan.wp:plan.cp;
  $('g-guar').checked=plan.guar;$('g-own').value=plan.cHave;
  if(whatIf[p])for(const [k,v] of Object.entries(whatIf[p])){if(k!=='g-target'){if(k==='g-guar')$(k).checked=v;else $(k).value=v}}
  [['g-char', 'char'], ['g-weap', 'weap'], ['g-cor', 'coral']].forEach(([id, k]) => $(id).setAttribute('aria-pressed', p === k));
  $('g-guar-f').hidden = p === 'weap'; $('g-coral-f').hidden = p === 'weap';
  ['g-target-f', 'g-own-f', 'g-cstrat-f', 'g-used-f'].forEach(id => { $(id).hidden = p === 'coral' || (p === 'weap' && id !== 'g-target-f'); });
  $('g-goal-f').hidden = p !== 'coral'; coralFields();
  $('g-tides-l').textContent = p === 'weap' ? '武器抽（鑄潮波紋）' : '角色抽（浮金波紋）';
  if (p !== 'coral') {
    const sel = $('g-target'), prev = +sel.value || 1, max = p === 'char' ? 7 : 5;
    sel.innerHTML = Array.from({ length: max }, (_, i) => `<option value="${i + 1}">${p === 'char' ? `共鳴鏈 ${i}（${i + 1} 隻）` : `精煉 ${i + 1}（${i + 1} 把）`}</option>`).join('');
    sel.value=whatIf[p]?.['g-target']??(w?plan.wWant:plan.cWant);
  }
  calcGacha();
}
// ---- 角色庫存（決定重複角色給多少餘波珊瑚） ----
const FOUR = ['丹瑾', '秧秧', '莫特斐', '燈燈', '釉瑚', '白芷', '秋水', '卜靈', '熾霞', '散華', '桃祈', '淵武'];
const STD_LIST = ['鑒心', '凌陽', '卡卡羅', '安可', '維里奈'];
const invFull = () => ({ four: Object.fromEntries(FOUR.map(n => [n, 6])), std: Object.fromEntries(STD_LIST.map(n => [n, 6])), up: ['丹瑾', '秧秧', '莫特斐'] });
const invNew = () => ({ four: Object.fromEntries(FOUR.map((n, i) => [n, i < 4 ? 1 : i < 8 ? 0 : -1])), std: Object.fromEntries(STD_LIST.map((n, i) => [n, i < 2 ? 0 : -1])), up: ['丹瑾', '秧秧', '莫特斐'] });
let inv = store.get('inv', null); if (!inv || !inv.four || !inv.std || !Array.isArray(inv.up)) inv = invFull();
const chainSel = (grp, n) => `<select data-g="${grp}" data-n="${n}" aria-label="${n} 共鳴鏈">${[-1, 0, 1, 2, 3, 4, 5, 6].map(c => `<option value="${c}"${(inv[grp][n] ?? -1) === c ? ' selected' : ''}>${c < 0 ? '無' : c + ' 鏈'}</option>`).join('')}</select>`;
const invItem = (grp, n) => { const ic = iconOf(n); return `<div class="it">${ic ? `<img src="${ic}" alt="">` : ''}<span>${esc(n)}</span>${grp === 'four' ? `<button type="button" class="up" data-up="${n}" aria-pressed="${inv.up.includes(n)}">UP</button>` : ''}${chainSel(grp, n)}</div>`; };
function renderInv() {
  $('inv-four').innerHTML = FOUR.map(n => invItem('four', n)).join('');
  $('inv-std').innerHTML = STD_LIST.map(n => invItem('std', n)).join('');
}
function saveInv() { store.set('inv', inv); renderInv(); calcGacha(); }
$('g-inv-box').addEventListener('change', e => { const s = e.target.closest('select[data-g]'); if (!s) return; inv[s.dataset.g][s.dataset.n] = +s.value; saveInv(); });
$('g-inv-box').addEventListener('click', e => {
  const b = e.target.closest('[data-up]'); if (!b) return;
  const n = b.dataset.up; inv.up = inv.up.includes(n) ? inv.up.filter(x => x !== n) : [...inv.up, n].slice(-3); saveInv();
});
$('inv-full').onclick = () => { inv = invFull(); saveInv(); };
$('inv-new').onclick = () => { inv = invNew(); saveInv(); };
const nowUp=(now=Date.now())=>poolPhases.find(p=>!p.collab&&now>=Date.parse(p.from)&&now<=Date.parse(p.to))?.four.filter(n=>FOUR.includes(n))||[];
$('inv-up').onclick=()=>{const u=nowUp();if(!u.length)return notify('目前沒有收錄到進行中的卡池');inv.up=u;saveInv();notify('四星 UP 已換成 '+u.join('、'))};

// ---- 模擬（10000 次） ----
// 四星：基礎 6%、10 抽保底；一半是當期 UP 四星角色，另一半在其他四星角色和四星武器間各半；沒抽到 UP 時，下一個四星必為 UP
// 餘波珊瑚（依鳴潮數據實驗室整理）：五星角色每隻 15（滿鏈後 40），歪到常駐另加 30；四星角色 3（滿鏈後 8）、四星武器 3
// 用法：抽到本體後 360 換 1 鏈（每隻限定最多 2 次），或 8 換 1 抽（無上限）
function simCoral(m, o) {
  let seed=173;const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);const R = 10000, reach = new Float64Array(o.steps + 1), dist = new Float64Array(8);
  const up = inv.up.filter(n => FOUR.includes(n)), off = FOUR.filter(n => !up.includes(n));
  const four0 = FOUR.map(n => inv.four[n] ?? -1), std0 = STD_LIST.map(n => inv.std[n] ?? -1);
  const upI = up.map(n => FOUR.indexOf(n)), offI = off.map(n => FOUR.indexOf(n));
  const pick = a => a[Math.floor(rnd() * a.length)];
  const gain = (arr, i, small, big) => { const c = arr[i]; arr[i] = Math.min(6, c + 1); return c >= 6 ? big : small; };
  let coralSum = 0, boughtSum = 0, freeSum = 0;
  for (let r = 0; r < R; r++) {
    let c5 = o.pity, c4 = 0, g4 = false, g = o.guar, have = o.own, used = o.used, coral = o.coral, at = -1, free = 0, credit = 0, spent = 0, snap = null;
    const four = four0.slice(), std = std0.slice();
    const done = () => o.goal ? coral >= o.goal : have >= o.target;
    const spend = () => {
      while (o.mode === 'chain' && have >= 1 && have < 7 && have < o.target && used < 2 && coral >= 360) { coral -= 360; have++; used++; }
      if (o.mode === 'pull') while (coral >= 8) { coral -= 8; free++; credit++; }
    };
    const rec = paid => { if (paid <= o.pulls) snap = [have, used, coral, free]; if (at < 0 && done()) at = Math.max(0,paid); };
    spend(); rec(0);
    for (let n = 1; n<=10000; n++) {
      if (credit) credit--; // 先用換來的抽數，用完才算付出一抽
      else if (++spent > o.steps || (at >= 0 && spent > o.pulls)) break;
      c5++; c4++;
      if (rnd() < rate(c5, m)) {
        c5 = 0; c4 = 0;
        if (g || rnd() < .5) { g = false; coral += have >= 7 ? 40 : 15; if (have < 7) have++; }
        else { g = true; coral += 30 + gain(std, Math.floor(rnd() * std.length), 15, 40); }
      } else if (c4 >= 10 || rnd() < .06) {
        c4 = 0;
        if (upI.length && (g4 || rnd() < .5)) { g4 = false; coral += gain(four, pick(upI), 3, 8); }
        else { g4 = true; if (!offI.length || rnd() < .5) coral += 3; /* 四星武器 */ else coral += gain(four, pick(offI), 3, 8); }
      }
      spend(); rec(spent);
    }
    if (at >= 0) reach[at]++;
    dist[snap[0]]++; boughtSum += snap[1] - o.used; coralSum += snap[2]; freeSum += snap[3];
  }
  const curve = []; let acc = 0; for (let n = 0; n <= o.steps; n++) { acc += reach[n]; curve.push(acc / R); }
  const atLeast = j => { let s = 0; for (let k = j; k < 8; k++) s += dist[k]; return s / R; };
  return { curve, atLeast, bought: boughtSum / R, coral: coralSum / R, free: freeSum / R };
}
const NT_PER_PULL = 3290 / 50.5;
const nt = v => 'NT$' + Math.round(v).toLocaleString();
let whatIf={},timer;
// 沒用珊瑚時，不顯示用不到的珊瑚欄位
function coralFields(){
 const off=gPool==='char'&&$('g-cstrat').value==='off';
 $('g-coral').closest('.field').hidden=$('g-inv-box').hidden=off;$('g-used-f').hidden=gPool!=='char'||$('g-cstrat').value!=='chain';
}
$('g-cstrat').addEventListener('change',coralFields);
function calcGacha(){
 const err=$('g-error'),bad=[...$('g-form').querySelectorAll('input[type=number]')].some(x=>!x.closest('[hidden]')&&(x.value===''||!x.validity.valid));
 const over=(+$('g-astrite').value/160|0)+ +$('g-tides').value>2000;
 const excessive=gPool==='char'&&$('g-cstrat').value==='pull'&&+$('g-coral').value>4000;
 const exchange=gPool==='char'&&$('g-cstrat').value==='pull'&&['base','inc','soft','hard'].some((k,i)=>+$('g-'+k).value!==[.8,4,66,80][i]);
 const invalid=excessive||bad||over||exchange||+$('g-pity').value>=+$('g-hard').value;
 err.textContent=excessive?'全部換抽數最多試算 4,000 個彩珊瑚，請調低數量。':exchange?'全部換抽數請使用預設機率參數（0.8%、66、4%、80）。':bad?'請檢查欄位的數字、範圍及步進。':over?'進階試算上限為 2,000 抽，請縮小預算。':invalid?'墊抽數須低於硬保底。':'';
 $('g-form').nextElementSibling.hidden=invalid;if(invalid)return;
  const m = { base: (+$('g-base').value || 0.8) / 100, soft: +$('g-soft').value || 66, inc: (+$('g-inc').value || 0) / 100, hard: Math.max(2, +$('g-hard').value || 80) };
  const pulls = Math.max(0, Math.floor((+$('g-astrite').value || 0) / 160) + (+$('g-tides').value || 0));
  const pity = Math.max(0, Math.min(m.hard - 1, +$('g-pity').value || 0));
  const target = +$('g-target').value || 1, maxC = gPool === 'weap' ? 5 : 7;
  const coral = Math.max(0, +$('g-coral').value || 0), goal = Math.max(1, +$('g-goal').value || 360);
  const base = { pity, guar: $('g-guar').checked, coral, pulls };
  let curve, atNow = null, extra = '';
  if (gPool === 'coral') {
    curve = simCoral(m, { ...base, own: 0, used: 0, mode: 'off', target: 99, goal, steps: Math.max(pulls, Math.ceil(goal * 1.6) + 160) }).curve;
    const lo=curve.findIndex(v=>v>=.1),hi=curve.findIndex(v=>v>=.9);
    extra=lo>=0&&hi>=0?`這是估計值，八成的人會落在 ${lo}～${hi} 抽。`:'';
  } else if(gPool==='weap'||$('g-cstrat').value==='off'||(target===1&&$('g-cstrat').value==='chain')){
    const own=gPool==='weap'?plan.wHave:+$('g-own').value;
    const sim=simulate(m,pity,base.guar,maxC,Math.max(pulls,maxC*m.hard*2),gPool);
    curve=sim.snaps.map(s=>target<=own?1:sim.atLeast(s,target-own));
    atNow=j=>j<=own?1:sim.atLeast(sim.snaps[pulls],j-own);
    extra=own?'已扣掉你現有的 '+own+' '+(gPool==='weap'?'把':'隻')+'。':'';
  } else {
    const mc = simCoral(m, { ...base, own: +$('g-own').value, used: +$('g-used').value, mode: $('g-cstrat').value, target, goal: 0, steps: Math.max(pulls, maxC * m.hard * 2) });
    curve = mc.curve; atNow = mc.atLeast;
    extra = mc.free ? `${pulls} 抽之外，餘波珊瑚平均再換到 ${mc.free.toFixed(1)} 抽。` : mc.bought ? `抽完 ${pulls} 抽，平均靠餘波珊瑚多換 ${mc.bought.toFixed(2)} 鏈，剩約 ${Math.round(mc.coral)} 珊瑚。` : `抽完 ${pulls} 抽平均累積約 ${Math.round(mc.coral)} 餘波珊瑚。`;




  }
  if(gPool==='coral'||gPool==='char'&&$('g-cstrat').value!=='off')extra+=store.get('inv',null)===null?'你還沒設定角色庫存，現在先當成四星和常駐五星都滿鏈，帳號較新的人要抽更多；請到「目前角色庫存」改成你的。':'依你設定的角色庫存計算。';
  const p = curve[pulls], last = curve.length - 1;
  const firstAt = q => { const i = curve.findIndex(v => v >= q - 1e-12); return i < 0 ? null : i; };
  const mAll = firstAt(.5), mSucc = p > 0 ? firstAt(p / 2) : null, n90 = firstAt(.9);
  const ext = mAll == null ? null : Math.max(0, mAll - pulls);
  $('g-p').textContent = fmtPct(p); $('g-n').textContent = pulls + ' 抽';
  $('g-msucc').textContent = mSucc == null ? '—' : mSucc + ' 抽';
  $('g-mall').textContent = mAll == null ? `>${last} 抽` : mAll + ' 抽';
  $('g-extra').textContent = ext == null ? '—' : ext + ' 抽';
  $('g-money').textContent = ext == null ? '—' : nt(ext * NT_PER_PULL);
  $('g-90').textContent = n90 == null ? '—' : n90 + ' 抽';
  const what = gPool === 'coral' ? `攢到 ${goal} 餘波珊瑚` : `拿到 ${target} ${gPool === 'char' ? '隻' : '把'}`;
  $('g-verdict').textContent = (p >= .9 ? `依模型估計，${pulls} 抽大概率能${what}。` : p >= .5 ? `一半以上的機會${what}，但不保證。想要 90% 把握需要 ${n90 ?? '—'} 抽。`
    : `機會偏低。要有一半把握${what}需要 ${mAll ?? '—'} 抽，還差 ${ext ?? '—'} 抽（約 ${ext == null ? '—' : nt(ext * NT_PER_PULL)}）。`) + (extra ? '　' + extra : '');
  if(gPool!=='coral'&&target<=(gPool==='weap'?plan.wHave:+$('g-own').value))$('g-verdict').textContent='目前持有量已達標，無需追加抽取。';
  drawCurve(curve, pulls, m.hard);
  $('g-dist').hidden = !atNow;
  if (atNow) $('g-dist').innerHTML = Array.from({ length: maxC }, (_, i) => {
    const v = atNow(i + 1);
    return `<div class="bar"><span>${gPool === 'char' ? '共鳴鏈 ' + i : '精煉 ' + (i + 1)}</span><div class="track"><div class="fill${i + 1 === target ? ' hit' : ''}" style="width:${(v * 100).toFixed(1)}%"></div></div><span class="pct">${fmtPct(v)}</span></div>`;
  }).join('');
  renderDistTable(curve, pulls);
}
function renderDistTable(curve, pulls) {
  const last = curve.length - 1, at = n => curve[Math.max(0, Math.min(n, last))], prev = n => n <= 0 ? 0 : at(n - 1);
  let lo = curve.findIndex(v => v > .0005); if (lo < 0) { $('g-tbl').innerHTML = `<tr><td colspan="5" class="empty">${last} 抽內都達不到。</td></tr>`; return; }
  let hi = curve.findIndex(v => v >= .995); if (hi < 0) hi = last;
  const w = hi - lo <= 20 ? 1 : Math.ceil((hi - lo) / 15 / 10) * 10;
  lo = Math.floor(lo / w) * w;
  const rows = []; for (let a = lo; a <= hi; a += w) { const b = a + w - 1; rows.push([a, b, at(b) - prev(a), a <= pulls ? Math.max(0, at(Math.min(b, pulls)) - prev(a)) : 0]); }
  const top = Math.max(...rows.map(r => r[2])) || 1;
  $('g-tbl').innerHTML = rows.map(([a, b, share, ok]) => {
    const cost = b <= pulls ? '免補' : `${nt(Math.max(0, a - pulls) * NT_PER_PULL)} ~ ${nt((b - pulls) * NT_PER_PULL)}`;
    return `<tr><td class="mono">${w === 1 ? a : `${a} ~ ${b}`}</td><td class="num">${cost}</td><td><div class="split"><i style="width:${ok / top * 100}%;background:var(--good)"></i><i style="width:${(share - ok) / top * 100}%;background:var(--accent)"></i></div></td><td class="num">${fmtPct(share)}</td><td class="num">${fmtPct(at(b))}</td></tr>`;
  }).join('');
}
function drawCurve(curve, pulls, hard) {
  const W = 600, H = 200, L = 40, R = 12, T = 12, B = 28;
  const done = curve.findIndex(v => v >= .999);
  const maxX = Math.min(curve.length - 1, Math.max(pulls, done < 0 ? curve.length - 1 : done + 10, hard));
  const xs = x => L + x / maxX * (W - L - R), ys = y => T + (1 - y) * (H - T - B);
  let path = ''; for (let i = 0; i <= maxX; i++) path += (i ? 'L' : 'M') + xs(i).toFixed(1) + ' ' + ys(curve[i]).toFixed(1);
  const grid = [0, .5, 1].map(y => `<line x1="${L}" x2="${W - R}" y1="${ys(y)}" y2="${ys(y)}" stroke="var(--line)"/><text x="${L - 6}" y="${ys(y) + 4}" text-anchor="end">${y * 100}%</text>`).join('');
  const step = maxX > 600 ? 200 : maxX > 300 ? 100 : 50;
  let ticks = ''; for (let x = 0; x <= maxX; x += step) ticks += `<text x="${xs(x)}" y="${H - 8}" text-anchor="middle">${x}</text>`;
  const px = Math.min(pulls, maxX), pv = curve[px];
  $('g-chart').innerHTML = grid + ticks +
    `<path d="${path} L${xs(maxX)} ${ys(0)} L${xs(0)} ${ys(0)} Z" fill="var(--tide)" opacity=".12"/><path d="${path}" fill="none" stroke="var(--tide)" stroke-width="2"/>` +
    `<line x1="${xs(px)}" x2="${xs(px)}" y1="${T}" y2="${H - B}" stroke="var(--accent)" stroke-dasharray="4 3"/><circle cx="${xs(px)}" cy="${ys(pv)}" r="5" fill="var(--accent)"/>` +
    `<text x="${Math.min(xs(px) + 8, W - 90)}" y="${Math.max(ys(pv) - 8, 22)}" style="fill:var(--fg)">你的 ${pulls} 抽</text>`;
}
$('g-char').onclick = () => setPool('char'); $('g-weap').onclick = () => setPool('weap'); $('g-cor').onclick = () => setPool('coral');
$('g-form').addEventListener('input', e => { if(e.target.closest('[data-g]'))return;
 const fields=['g-astrite','g-tides','g-pity','g-guar','g-own','g-target'];whatIf[gPool]=Object.fromEntries(fields.map(k=>[k,k==='g-guar'?$(k).checked:$(k).value]));
 clearTimeout(timer);timer=setTimeout(calcGacha,180); }); $('g-form').addEventListener('submit', e => e.preventDefault());

// ================= 遊戲帳號（規劃、角色庫、材料分開存） =================
// 抽卡紀錄功能於 v3.14 移除；以前存的紀錄仍留在 accts.pools，不讀取也不清除，備份照樣帶著走。
const POOLS = { 1: '角色活動', 2: '武器活動', 3: '角色常駐', 4: '武器常駐', 5: '新手', 6: '新手自選', 7: '感恩自選', 8: '角色新旅', 9: '武器新旅', 10: '角色聯動', 11: '武器聯動', 12: '角色憶旅', 13: '武器憶旅' };











let accts = store.get('accts', null);
if (!accts || typeof accts.list !== 'object' || !Object.keys(accts.list).length) {
  const old = store.get('gacha', null); // 舊版只有一個帳號
  accts = {cur:'a1',list:{a1:{name:'帳號 1',uid:'',pools:{}}}};
  if(old&&!old.demo&&validPools(old.pools)&&(!old.uid||/^\d{1,20}$/.test(String(old.uid)))){
    const pools=Object.fromEntries(Object.entries(old.pools).map(([k,rows])=>[k,rows.map(x=>({n:x.n.trim(),q:+x.q,t:x.t||'',k:x.k||''}))]));
    accts.list.a1={name:String(old.name||'帳號 1').slice(0,20),uid:String(old.uid||''),pools};
    store.set('accts',accts);
  }
}
if (!accts.list[accts.cur]) accts.cur = Object.keys(accts.list)[0];
let gacha = accts.list[accts.cur];
const newKey = () => { let i = 1; while (accts.list['a' + i]) i++; return 'a' + i; };
function renderAcctBar() {
  $('t-acct').innerHTML = Object.entries(accts.list).map(([k, a]) => `<option value="${k}"${k === accts.cur ? ' selected' : ''}>${esc(a.name)}${a.uid ? `（${esc(a.uid)}）` : ''}</option>`).join('');
  $('profile').innerHTML=$('t-acct').innerHTML;
  $('profile').hidden=Object.keys(accts.list).length<2;
  if (document.activeElement !== $('t-aname')) $('t-aname').value = gacha.name || '';
  $('t-adel').disabled = Object.keys(accts.list).length < 2;
}
const ZH2EN = Object.fromEntries(Object.values(WEAPONS).flat().map(([en, zh]) => [zh, en]));
const newIcons={'安娜':'img/c/Anna.png','露希爾':'img/c/Lucielle.png','莉莉':'img/c/Lily.png','安魂':'img/w/Lullaby.png','舊齒':'img/w/21010114.webp','喵嗚':'img/w/21030086.webp','魘欲':'img/w/21050126.webp'};
const previewNames=new Set(['舊齒','喵嗚','魘欲']);
const previewIcon=n=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112"><rect rx="24" width="112" height="112" fill="#293955"/><text x="56" y="65" font-size="45" fill="#ffda98" text-anchor="middle">'+n[0]+'</text><text x="56" y="94" fill="#bedcff" font-size="18" text-anchor="middle">4.0</text></svg>');
const iconOf = n => Object.hasOwn(newIcons,n)?newIcons[n]:previewNames.has(n)?previewIcon(n): Object.hasOwn(HEAD,n) ? `img/c/h${HEAD[n]}.webp` : WID[ZH2EN[n]] ? `img/w/${WID[ZH2EN[n]]}.webp` : '';

function saveGacha() {
 if(snapshot.workshop) snapshot.workshop=Object.fromEntries(Object.entries(snapshot.workshop).filter(([k])=>Object.hasOwn(accts.list,k)))
 queueMicrotask(()=>window.wuChanged?.());
 accts.list[accts.cur]=gacha;switchPlan();
 const ok=store.set('accts',accts);renderAcctBar();
 const ws=store.get('workshop',null);if(ok&&ws&&typeof ws==='object'&&Object.keys(ws).some(k=>!Object.hasOwn(accts.list,k)))store.set('workshop',Object.fromEntries(Object.entries(ws).filter(([k])=>Object.hasOwn(accts.list,k))));
 if(!ok)notify('剛才的修改沒存成功，關掉網頁就會不見。請到「資料管理」先備份。');
 return ok;
}
$('t-acct').onchange=()=>{accts.cur=$('t-acct').value;gacha=accts.list[accts.cur];saveGacha()};
$('t-aname').onchange = () => { gacha.name = $('t-aname').value.trim().slice(0, 20) || '未命名帳號'; saveGacha(); };
$('t-anew').onclick = () => { const k = newKey(); accts.list[k] = { name: '帳號 ' + k.slice(1), uid: '', pools: {} }; accts.cur = k; gacha = accts.list[k]; saveGacha(); $('t-aname').focus(); };
let delArmed = false;
$('t-adel').onclick = () => {
  if (delArmed!==accts.cur) { delArmed = accts.cur; $('t-adel').textContent = '再按一次確認刪除'; setTimeout(() => { delArmed = false; $('t-adel').textContent = '刪除這個帳號'; }, 4000); return; }
  delArmed = false; $('t-adel').textContent = '刪除這個帳號'; delete accts.list[accts.cur]; accts.cur = Object.keys(accts.list)[0]; gacha = accts.list[accts.cur]; saveGacha();
};











const copyText = (text, ta, msgEl) => {
  const fallback = () => { ta.hidden = false; ta.closest('details') && (ta.closest('details').open = true); ta.select(); msgEl.textContent = '請按 Ctrl+C 複製選取的文字。'; };
  if (!navigator.clipboard) return fallback();
  navigator.clipboard.writeText(text).then(() => { msgEl.textContent = '已複製。'; }, fallback);
};


// ================= 聲骸副詞條 =================
const subOf = n => SUBS.find(x => x[0] === n);
function ask(msg){return new Promise(res=>{const d=$('ask');$('askMsg').textContent=msg;const done=v=>{d.onclose=null;$('askYes').onclick=$('askNo').onclick=null;if(d.open)d.close();res(v)};$('askYes').onclick=()=>done(true);$('askNo').onclick=()=>done(false);d.onclose=()=>done(false);d.showModal();$('askNo').focus()})}
// ================= 配隊 =================
const team = store.get('teamDraft', { slots: [null, null, null], name: '', note: '' });

let teams = store.get('teams', null);
if(!Array.isArray(teams))teams=[];
const squadKey=t=>JSON.stringify([t.slots,t.name,t.note]);
let editIndex=teams.findIndex(t=>squadKey(t)===team.editSource);
if(editIndex<0)delete team.editSource;
// 配隊頁只有一支隊伍 team.slots：從現成打法、自己挑或收藏選好後，下面的打法、配裝、練習都跟著它。
let pickOpen=null,pickTab='ready',slotAim=-1;
const teamFull=()=>team.slots.every(Boolean);
function showMatchingGuide(){
 if(teamFull())$('pickPanel').scrollIntoView?.({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
function saveDraft() { team.name = $('tm-name').value; team.note = $('tm-note').value; store.set('teamDraft', team); }
function setTeam(m){
 // 換隊前，填過名稱或備註但還沒收藏的隊伍先收進「我的收藏」，不會不見
 if((team.name||team.note)&&dirtyTeam()){teams.unshift({name:team.name,note:team.note,slots:[...team.slots]});store.set('teams',teams);notify('原本的隊伍已收進「我的收藏」')}
 team.slots=(drillOrder({members:m})||m).slice();team.name=team.note='';editIndex=-1;delete team.editSource;store.set('teamDraft',team);
}
function pickTeam(m){
 if(guideKey(team.slots)!==guideKey(m))setTeam(m);
 pickOpen=false;slotAim=-1;renderTeams();showMatchingGuide();
}
function renderTeams(){renderTeamBox();matchGuide()}
function renderTeamBox(){
 const full=teamFull(),open=pickOpen??!full,saved=teams.some(t=>guideKey(t.slots)===guideKey(team.slots));
 $('tm-name').value=team.name||'';$('tm-note').value=team.note||'';
 $('tm-slots').innerHTML=team.slots.map((n,i)=>{const c=CH[n];return '<div class="tmSlot'+(c?' on':'')+(slotAim===i&&open?' aim':'')+'" style="--el:'+(c?elVar(c[2]):'var(--line)')+'"><button type="button" data-seat="'+i+'" aria-label="'+(i+1)+' 號位，'+(c?esc(n)+'，點一下換人':'點一下選角色')+'"><i>'+(i+1)+'</i>'+(c?'<img src="'+iconOf(n)+'" alt=""><b>'+esc(n)+'</b><small>'+c[2]+' · '+c[3]+'</small>':'<span class="tmPlus">＋</span><b>選角色</b>')+'</button>'+(c?'<button type="button" class="tmX" data-clear="'+i+'" aria-label="移除'+esc(n)+'">×</button>':'')+'</div>'}).join('');
 $('pickToggle').hidden=!full;$('pickToggle').textContent=open?'不換了':'換一隊';$('v-teams').classList.toggle('picking',open&&full);$('v-teams').classList.toggle('custom',pickTab==='custom');$('tm-reset').textContent=open&&full?'清空重選':'清空';$('readyT').textContent=open&&full?'換成哪一隊？':'你選的隊伍';$('pickToggle').setAttribute('aria-expanded',open);
 $('tm-fav').hidden=!full;$('tm-fav').textContent=saved?'已收藏':'收藏這隊';$('tm-edit').hidden=!saved;$('tm-reset').hidden=!team.slots.some(Boolean);
 $('tm-save').textContent='存好';if(!full)$('saveBox').hidden=true;
 $('pickBody').hidden=!open;
 $('pickTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===pickTab));
 for(const k of ['ready','custom','saved'])$('pick-'+k).hidden=k!==pickTab;
 $('savedCount').textContent=teams.length?' '+teams.length:'';
 if(open&&pickTab==='ready'){filterAxes();window.wuDrillPicks?.()}
 if(open&&pickTab==='custom'){renderAdvice();renderRoster()}
 $('tm-list').innerHTML=teams.length?teams.map((t,i)=>'<div class="item"><button type="button" class="tmCard" data-load="'+i+'"><span class="tmFaces">'+t.slots.filter(Boolean).map(n=>'<img src="'+iconOf(n)+'" alt="" loading="lazy">').join('')+'</span><b>'+esc(t.name||t.slots.filter(Boolean).join(' / '))+'</b><small>'+esc([t.name?t.slots.filter(Boolean).join(' / '):'',t.note].filter(Boolean).join('　'))+'</small></button><button class="btn danger" type="button" data-rm="'+i+'">刪除</button></div>').join(''):'<p class="empty">還沒有收藏。選好隊伍後按「收藏這隊」，之後就能從這裡直接叫出來。</p>';
}
$('tm-slots').onclick=e=>{
 const x=e.target.closest('[data-clear]'),b=e.target.closest('[data-seat]');
 if(x){team.slots[+x.dataset.clear]=null;slotAim=+x.dataset.clear;pickOpen=null;pickTab='custom';saveDraft();renderTeams();return}
 if(!b)return;
 const i=+b.dataset.seat;slotAim=slotAim===i&&$('pickBody').hidden===false&&pickTab==='custom'?-1:i;pickOpen=true;pickTab='custom';renderTeamBox();$('tm-slots').querySelector('[data-seat="'+i+'"]')?.focus({preventScroll:true});
};
$('pickToggle').onclick=()=>{pickOpen=$('pickBody').hidden;slotAim=-1;renderTeamBox()};
$('pickTabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){pickTab=b.dataset.tab;slotAim=-1;renderTeamBox()}};
$('tm-fav').onclick=()=>{if(teams.some(t=>guideKey(t.slots)===guideKey(team.slots))){pickTab='saved';pickOpen=true;renderTeamBox();return}$('tm-save').onclick()};
$('tm-edit').onclick=()=>{const i=teams.findIndex(t=>guideKey(t.slots)===guideKey(team.slots));if(i<0)return;if(editIndex<0){editIndex=i;team.editSource=squadKey(teams[i]);team.name=team.name||teams[i].name;team.note=team.note||teams[i].note;renderTeamBox()}$('saveBox').hidden=!$('saveBox').hidden;if(!$('saveBox').hidden)$('tm-name').focus()};
$('tm-name').oninput = $('tm-note').oninput = saveDraft;
$('tm-save').onclick = () => {
  saveDraft(); if(editIndex>=0){teams.splice(editIndex,1);editIndex=-1;delete team.editSource} teams = teams.filter(t => !t.ex && !(t.name===team.name && t.note===team.note && t.slots.join()===team.slots.join())); teams.unshift({ name: team.name, note: team.note, slots: [...team.slots] }); const ok=store.set('teams',teams);store.set('teamDraft',team);$('saveBox').hidden=true;renderTeamBox();notify(ok?'已收藏，在「我的收藏」可以找到':'尚未保存，請先備份');
};
$('tm-reset').onclick = async () => { if((team.name||team.note)&&dirtyTeam()&&!await ask('清空這支還沒收藏的隊伍？'))return; editIndex=-1;delete team.editSource;team.slots = [null, null, null]; team.name = team.note = '';slotAim=-1;pickOpen=null; store.set('teamDraft', team); renderTeams(); };
$('tm-list').onclick = async e => {
  const l = e.target.closest('[data-load]'), r = e.target.closest('[data-rm]');
  if (l) {const t = teams[+l.dataset.load];if(guideKey(t.slots)!==guideKey(team.slots)&&(team.name||team.note)&&dirtyTeam()&&!await ask('目前這隊填了名稱或備註但還沒收藏，要換掉嗎？'))return;editIndex=+l.dataset.load; team.editSource=squadKey(t); team.slots = [...t.slots]; team.name = t.name; team.note = t.note;pickOpen=null;slotAim=-1; store.set('teamDraft', team); renderTeams(); showMatchingGuide(); }
  if (r) ask("確定刪除這個收藏？").then(ok=>{if(!ok)return; if(editIndex===+r.dataset.rm){editIndex=-1;delete team.editSource}else if(editIndex>+r.dataset.rm)editIndex--;teams.splice(+r.dataset.rm, 1); store.set('teams', teams); store.set('teamDraft',team); renderTeamBox(); });
};

// ================= 節奏榜 =================
const TIERS = [['T0', '#e8b75a'], ['T0.5', '#f0a57a'], ['T1', '#a68cff'], ['T2', '#7fd6d0'], ['T3', '#9a93b3']];
let tl = store.get('tier', {}); // 角色名 → 層級
let tlPick = null;
function renderTier() {
  const tok = n => { const c = CH[n]; return `<button type="button" class="tok" data-tok="${esc(n)}" aria-pressed="${tlPick === n}" style="--el:${elVar(c[2])}"><img src="${iconOf(n)}" alt="" loading="lazy">${esc(n)}</button>`; };
  $('tl-tiers').innerHTML = TIERS.map(([t, col]) => `<div class="tier${tlPick ? ' target' : ''}" data-tier="${t}"><div class="tl" style="background:${col}">${t}</div><div class="slot">${CHARS.filter(c => tl[c[0]] === t).map(c => tok(c[0])).join('')}</div></div>`).join('');
  $('tl-pool').innerHTML = CHARS.filter(c => !tl[c[0]]).map(c => tok(c[0])).join('') || '<span class="hint">角色池已經空了</span>';
  $('tl-hint').textContent = tlPick ? `已選「${tlPick}」，點一列放進去` : '';
}
function tierClick(e) {
  const t = e.target.closest('[data-tok]');
  if (t && t.dataset.tok !== tlPick) { tlPick = t.dataset.tok; renderTier(); return; }
  if (!tlPick) return;
  const row = e.target.closest('[data-tier]');
  if (row) tl[tlPick] = row.dataset.tier; else if (e.currentTarget.id === 'tl-pool') delete tl[tlPick]; else return;
  tlPick = null; store.set('tier', tl); renderTier();
}
$('tl-tiers').onclick = tierClick; $('tl-pool').onclick = tierClick;
$('tl-reset').onclick = () => ask("將所有角色移回角色池？").then(ok=>{if(!ok)return;tl = {}; tlPick = null; store.set('tier', tl); renderTier(); });

// ================= 啟動 =================

// 舊版的累儲、聲骸評分等欄位：頁面已於 v5.0 移除，資料原樣留在存檔與備份裡，只做格式檢查。
const TOPUP_CAP=[6,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,99,99,99,99,99,99];
const PLAN_CAP={stars:9999999,ct:9999,wt:9999,cp:79,wp:79,corals:99999,cWant:7,cHave:7,wWant:5,wHave:5,usedChain:2};
function worstGap({stars,ct,cp,wt,wp,guar,cWant,cHave,wWant,wHave,mode,useChain=false,corals=0,usedChain=0}){
 const exchange=mode==='weap'||!useChain?0:Math.max(0,Math.min(2-usedChain,Math.floor(corals/360),cWant-Math.max(cHave,1)));
 const c=mode==='weap'?0:Math.max(0,cWant-cHave-exchange),w=mode==='char'?0:Math.max(0,wWant-wHave);
 const char=c?160*c-cp-(guar?80:0):0, weap=w?80*w-wp:0;
 const net=Math.max(0,char-ct)+Math.max(0,weap-wt);
 const gap=Math.max(0,net*160-stars);
 return {char,weap,net,gap,exchange,short:Math.ceil(gap/160),total:char+weap};
}
// 其他分頁存檔後，這頁若在背景、沒有未存的變更也沒在練習，就自動換成最新資料；否則提示重新整理。
let staleTab=false;
function freshen(){
 if(!staleTab)return;
 const clean=!broken&&JSON.stringify(snapshot)===JSON.stringify(previous),busy=document.querySelector('dialog[open]')||(typeof stepIndex!=='undefined'&&stepIndex>=0)||[...document.querySelectorAll('textarea')].some(t=>!t.readOnly&&t.value.trim());
 if(clean&&!busy){staleTab=false;location.reload()}
}
addEventListener('storage',e=>{
 if(e.key!==SAVE_KEY)return;
 staleTab=true;if(document.hidden)freshen();else notify('其他分頁已更新資料，請重新整理以查看最新內容');
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)freshen()});
let noticeTimer;
function notify(msg){$('notice').textContent=msg;$('notice').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').hidden=true,2600)}
function noticeOff(){clearTimeout(noticeTimer);$('notice').hidden=true}
addEventListener('hashchange',noticeOff);
const defaultPlan={useChain:false,corals:0,usedChain:0,mode:'char',stars:0,ct:0,cp:0,wt:0,wp:0,guar:false,cWant:1,cHave:0,wWant:1,wHave:0};
let plan={...defaultPlan,...store.get('plan',{})};
let activeKey=accts.cur, profiles=store.get('profiles',{});
function switchPlan(){
 if(activeKey===accts.cur)return;
 if(Object.hasOwn(accts.list,activeKey))profiles[activeKey]={...plan};

 for(const k of Object.keys(profiles))if(!Object.hasOwn(accts.list,k))delete profiles[k];
 activeKey=accts.cur;
 plan={...defaultPlan,...profiles[activeKey]};delete profiles[activeKey];
 snapshot.profiles=structuredClone(profiles);snapshot.plan={...plan};
 normalReset();$('planError').textContent='';loadPlan();
}
$('profile').onchange=()=>{accts.cur=$('profile').value;gacha=accts.list[accts.cur];saveGacha();openView('plan')};
$('mobileGap').onclick=e=>{e.preventDefault();$('planResult').focus();$('planResult').scrollIntoView({block:'center'})};

let numFmt;const num=n=>(numFmt||=new Intl.NumberFormat('zh-TW')).format(n);
const modes={char:'限定角色',weap:'限定武器',both:'雙池合計'};
const pickOpts=(k,name,min,max)=>'<label id="'+k+'Label">'+name+'<select id="'+k+'">'+Array.from({length:max-min+1},(_,i)=>'<option value="'+(i+min)+'">'+(i+min===0?'還沒有':max===7?(i+min===1?'本體（0 鏈）':(i+min-1)+' 鏈'):'精煉 '+(i+min))+'</option>').join('')+'</select></label>';
$('targets').innerHTML=pickOpts('cWant','想抽到幾鏈',1,7)+pickOpts('cHave','現在有幾鏈',0,7)+pickOpts('wWant','武器目標',1,5)+pickOpts('wHave','現在有幾把',0,5);
$('editChain').onclick=()=>{$('goals').open=true;$('cWant').focus()};
function loadPlan(){
 for(const k of Object.keys(defaultPlan)) if(k!=='mode'){if(k==='guar'||k==='useChain')$(k).checked=plan[k];else $(k).value=plan[k]||($(k).tagName==='SELECT'?0:'')}
 if(location.hash==='#plan')refreshPlan();
}
function refreshPlan(){
 const p=plan, c=p.mode!=='weap',w=p.mode!=='char';
 $('charFields').hidden=$('cWantLabel').hidden=$('cHaveLabel').hidden=!c;
 $('weaponFields').hidden=$('wWantLabel').hidden=$('wHaveLabel').hidden=!w;
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===p.mode));
 $('modeLabel').textContent=modes[p.mode];
 $('goalSummary').textContent='想抽到哪裡？　'+[c?'角色 '+(p.cWant-1)+' 鏈':'',w?'武器精煉 '+p.wWant:''].filter(Boolean).join('、');
 $('cash').textContent='可換 '+num(Math.floor(p.stars/160))+' 抽，餘 '+p.stars%160+' 星聲';
 const r=worstGap(p), have=r.total-r.short, pc=r.total?Math.floor(100*have/r.total):100;
 $('colorShop').hidden=!c;$('shopFields').hidden=!p.useChain;
 $('shopImpact').hidden=!c||!p.useChain;
 const before=worstGap({...p,useChain:false}),ex=r.exchange;
 const reason=p.cHave>=p.cWant?'這個角色已達標，不用換。':p.cWant===1?'目前只抽本體，不能用彩珊瑚換第一隻。':p.usedChain===2?'這隻已換過兩次，沒有剩餘次數。':!ex?'再存 '+num(360-p.corals)+' 個彩珊瑚就能換 1 鏈。':
 (p.cHave?'':'先抽到本體，再')+'用 '+num(ex*360)+' 個換 '+ex+' 鏈，剩 '+num(p.corals-ex*360)+' 個。';
 $('shopMessage').textContent=reason;
 $('shopImpact').textContent=ex?'換 '+ex+' 鏈後，保底上限少了 '+num(before.char-r.char)+' 抽。'+(before.gap>r.gap?'還要存的星聲少了 '+num(before.gap-r.gap)+'。':'原有抽數已足夠。'):reason;
 $('mobileGap').textContent=(r.short?'保底還差 '+num(r.short)+' 抽 · '+num(r.gap)+' 星聲':r.total?'足夠保底':ex?'換完就能達標':'已達目標')+'　↓';
 const line=(name,need,qty)=>'<div class="flex budgetLine"><span>'+name+'最多需 '+need+' 抽</span><b>'+(!qty?'全部用星聲換':qty>=need?'手上的抽數就夠':'手上有 '+qty+' 抽，其餘用星聲換')+'</b></div>';
 $('output').innerHTML='<div class="headline">'+(!r.total?(ex?'<b>換完就能達標</b>':'<b>已達目標</b>'):r.short?'還差 <b>'+num(r.short)+'</b> 抽':'<b>足夠保底</b>')+'</div><div class="subline">'+(r.short?'再存 '+num(r.gap)+' 星聲即可確保取得目標':'達標後至少剩下 '+num(p.stars-r.net*160)+' 星聲')+'</div><div class="amount flex"><span>已備妥 <b>'+have+' / '+r.total+' 抽</b></span><b>'+pc+'%</b></div><progress max="100" value="'+pc+'" aria-label="保底資源進度"></progress>'+(c?line('角色',r.char,p.ct):'')+(w?line('武器',r.weap,p.wt):'');
}
if('IntersectionObserver'in window)new IntersectionObserver(x=>{$('mobileGap').style.visibility=x.at(-1).isIntersecting?'hidden':''},{rootMargin:'-110px 0px 0px'}).observe($('planResult'));  // 結果已經看得到，就不用再浮一條
$('modes').onclick=e=>{if(e.target.dataset.mode){$('planError').textContent='';plan.mode=e.target.dataset.mode;loadPlan();savePlan()}};
function savePlan(){const ok=store.set('plan',plan);if(ok)$('saved').textContent='已存在這台裝置';return ok}
$('v-plan').oninput=e=>{
 const el=e.target,k=el.id;if(!Object.hasOwn(defaultPlan,k))return;
 if(k==='useChain'&&el.checked&&plan.cWant===1)$('goals').open=true;
 const badField=['stars','cp','wp','ct','wt','corals'].map(k=>$(k)).find(x=>!x.validity.valid);if(badField){$('planError').textContent='請填入 0 到 '+badField.max+' 的整數，結果沿用上次有效數字。';return}
 $('planError').textContent='';for(const key of Object.keys(defaultPlan))if(key!=='mode')plan[key]=['guar','useChain'].includes(key)?$(key).checked:+$(key).value;refreshPlan();savePlan()
};
$('v-plan').addEventListener('change',e=>{if(e.target.validity&&!e.target.validity.valid){$('planError').textContent='數值超出範圍，請修正後再試。'}});
$('resetP').onclick=()=>{let old=plan;plan={...defaultPlan};loadPlan();savePlan();$('planError').textContent='';$('resetP').textContent='復原';$('resetP').onclick=()=>{plan=old;loadPlan();savePlan();normalReset()};clearTimeout(resetTimer);resetTimer=setTimeout(normalReset,6000)};
let resetTimer;const initialReset=$('resetP').onclick;function normalReset(){clearTimeout(resetTimer);$('resetP').textContent='重設';$('resetP').onclick=initialReset}
$('all').onclick=()=>$('directory').showModal();
$('backup').onclick=()=>$('data').showModal();
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(d.id!=='axExportDlg'&&e.target.closest('.close,a'))d.close()}));
function openView(v){
 document.querySelectorAll('.dock .way').forEach(a=>a.getAttribute('href')==='#'+v||(a.id==='all'&&!['home','workshop','tower','teams'].concat(innerWidth>940?['plan']:[]).includes(v))?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(v==='home')showRelease();
 if(v==='plan')showPools();
 if(v==='plan')refreshPlan();
 if(v==='characters')renderChars();
 document.title=(v==='home'?'':$('v-'+v).querySelector('h1').textContent+'｜')+'鳴潮組隊練軸';
}
function renderRoster(){
 const q=$('tm-search').value.trim().toLowerCase();
 const own=n=>+!!window.WuLab?.has(n),any=CHARS.some(a=>own(a[0]));  // 有勾角色就把自己有的排前面
 $('roster').innerHTML=CHARS.filter(a=>a.join(' ').toLowerCase().includes(q)).sort((a,b)=>own(b[0])-own(a[0])).map(([n])=>'<button data-member="'+n+'" aria-pressed="'+team.slots.includes(n)+'"'+(any&&!own(n)?' class="notOwn"':'')+'><img loading="lazy" src="'+iconOf(n)+'" alt="">'+n+'</button>').join('')||'查無角色';
}
$('tm-search').oninput=renderRoster;
$('roster').onclick=e=>{
 const n=e.target.closest('[data-member]')?.dataset.member;if(!n)return;
 const idx=team.slots.indexOf(n);
 if(idx>=0&&slotAim>=0&&idx!==slotAim){ // 點號位再點隊上另一位＝兩人對調
  [team.slots[idx],team.slots[slotAim]]=[team.slots[slotAim],n];slotAim=-1;
  if(teamFull()){const p=structuredClone(drillPrefs());p.order={...(p.order||{}),[guideKey(team.slots)]:team.slots.slice()};drillPrefsSave(p);pickOpen=false}
 }else if(idx>=0){team.slots[idx]=null;slotAim=idx;pickOpen=null}
 else{
  const pos=slotAim>=0?slotAim:team.slots.indexOf(null);
  if(pos<0){$('tm-slots').classList.remove('nudge');void $('tm-slots').offsetWidth;$('tm-slots').classList.add('nudge');$('pickPanel').scrollIntoView({block:'start'});return notify('先點上面要換掉的那一位')}
  if(hasMember(n,pos))return notify('同一位漂泊者只能選一種屬性');
  team.slots[pos]=n;slotAim=-1;if(teamFull())pickOpen=false;
 }
 saveDraft();renderTeams();if(idx<0)showMatchingGuide();
};
// 推薦按已選角色縮小範圍，不會取代原有隊員。
function dirtyTeam(){
 return !!(team.slots.some(Boolean)||team.name||team.note)&&!teams.some(t=>t.name===team.name&&t.note===team.note&&t.slots.join()===team.slots.join());
}
function hasMember(n,skip=-1){
 return team.slots.some((s,i)=>i!==skip&&s&&(s===n||s.startsWith('漂泊者')&&n.startsWith('漂泊者')));
}
// 教學文字按攻略整理。影片是同一組隊員的示範，章節時間來自作者公開說明。
const rotationBook=[];
const kuro=(role,guide,lang='zh-Hant')=>'https://wuwaguide.kurogames.com/'+lang+'/?role_id='+role+'&strategy_id='+guide;
const prydwen=name=>'https://www.prydwen.gg/wuthering-waves/characters/'+name;
function addGuide(names,title,video,ref,first,loop,tip,chapters=[]){
 const members=names.split('/');
 rotationBook.push({members,title,video,ref,first,loop,tip,chapters});
}
const shore=['守岸人','普攻、技能累積協奏，開大招展開領域，再用聲骸。','協奏滿了再換人，讓下一位觸發變奏。'];
const verina=['維里奈','技能和大招接聲骸，跳起來普攻消耗能量，順便補血。','協奏滿了再交給下一位。'];
const baizhi=['白芷','先普攻累積念意，再用技能補血，有大招就開。','協奏滿了再換人。'];
const sanhua=['散華','用技能和大招放出冰，長按普攻，指針進入亮區時放開引爆。','協奏滿了直接換主攻手，讓他吃到普攻加深。'];
const brant=['布蘭特','開大招，空中普攻打完一套。回路還沒滿就接重擊，技能亮起後對準敵人下錨。','船錨打出去再換人，別提前切掉。'];
const mortefi=['莫特斐','技能接強化技能，普攻補足能量，再放技能、大招和聲骸。','協奏滿了直接換主攻手，避免增傷給錯人。'];
const jiyan=['忌炎','變奏進場後開大，長按普攻打出連續重擊，技能亮了穿插施放。','大招結束後回到輔助，準備下一輪。'];
const chisa=['千咲','用聲骸和大招，再接技能與普攻。強化技能亮時按下，長按普攻收尾。','協奏滿了換琳奈。'];
const mornye=['莫寧','用技能接重擊，開大後放聲骸。協奏還差一點就補普攻。','協奏滿了再換琳奈。'];
const lynae=['琳奈','技能接蓄力重擊，開大後連跳三下，普攻落地並放聲骸。','協奏滿了直接換輸出角色。'];
const qiuyuan=['仇遠','變奏進場，用聲骸、大招和技能，普攻兩下再長按重擊，打到回路耗完。','協奏滿了把聲骸傷害加成交給主攻手。'];
const lily=['莉莉','長按普攻直到終結重擊打出，接聲骸和大招。開場協奏不夠可先補一套普攻。','協奏滿了換仇遠。'];
const sigrika=['西格莉卡','變奏入場，普攻一套接強化重擊，開大再打一套普攻和重擊，長按技能收尾。','確認強化技能打出後再回到輔助。'];
const galbrena=['嘉貝莉娜','普攻或重擊累積回路，技能亮起後進入強化狀態，接大招，再連續普攻。','強化狀態結束後回到輔助。'];
const hiyuki=['緋雪','變奏接重擊，開第一段大招。普攻三下看見冰圈後接技能，再普攻三下，長按技能接居合。','用重擊銜接第二段大招收尾，再換回第一位。'];
const changli=['長離','技能接普攻，打出心眼攻擊。離火滿四層就重擊，再開大、重擊。','重擊打出後換散華，準備下一次船錨。'];
const zhezhi=['折枝','先用普攻存滿回路。放技能、普攻和大招，跟著亮起的技能連續飛向鶴影。','打完最後一段強化技能，協奏滿了交給主攻手。'];
const carlotta=['珂萊塔','連按兩次技能，回路滿了重擊，再開大。連續按普攻打完四槍和終結射擊。','最後一槍打完才換，別提早離場。'];
const encore=['安可','變奏後開大，普攻四下接技能，反覆打完整套普攻，回路滿了長按普攻。','重擊開始蓄力就能換回輔助，讓安可自己打完。'];
const jinhsi=['今汐','變奏後用強化技能升空，打四段普攻。技能變亮時放出龍息，有大招就接上。','龍息打出後再換人，讓下一輪重新累積韶光。'];
const iuno=['尤諾','開大、放聲骸，跳起普攻三下，技能按兩次，再打強化重擊。','直接換重擊主攻手，別先切去補血。'];
const augusta=['奧古斯塔','強化重擊接技能，再重擊開大。連放三段強化技能，開強化大招後連按普攻，打出終結一擊。','終結一擊後回輔助。'];
const guideBrant='https://forum.gamer.com.tw/C.php?bsn=74934&snA=9209';
addGuide('布蘭特/散華/守岸人','布蘭特下錨練習','sx7ORKFn-nw',guideBrant,
 [shore,sanhua,brant], [['守岸人','接上一輪的變奏攻擊，重新存協奏並開大。','領域展開、協奏滿後換散華。'],sanhua,brant],
 '先練穩每輪一次船錨。協奏滿時讓散華直接交棒給布蘭特。',[['開場軸',367],['循環軸',530],['完整示範',631]]);
addGuide('布蘭特/長離/散華','把普攻增傷留給布蘭特','rAHvuFwK4pg',kuro(1206,14062,'en'),
 [sanhua,brant,changli], [sanhua,brant,changli],
 '布蘭特下錨後讓長離接手。這隊沒有專職補師，先求每個人能順利交棒，再練影片的快速換人。',[['開場軸',282],['循環軸',412],['完整示範',524]]);
addGuide('緋雪/琳奈/莫寧','先暖機，再讓緋雪打滿一輪','k92zvzZ3Zms','https://www.youtube.com/watch?v=PK-9JLTC4ow',
 [['緋雪','技能接一次普攻，先換琳奈。','這裡先暖機，不必等協奏滿。'],['琳奈','放一次技能後切莫寧。','先留大招。'],['莫寧','普攻兩下、放技能、再補一次普攻。','切回緋雪。'],['緋雪','打三下普攻補能量。','換回莫寧。'],['莫寧','重擊接技能，再重擊，開大後放聲骸。','協奏滿後換琳奈。'],lynae,hiyuki],
 [mornye,lynae,hiyuki],'第二輪從莫寧起手，不必重做前面四步。緋雪大招期間留意冰圈，再接下一段。');
addGuide('緋雪/琳奈/千咲','先打滿兩位輔助的協奏','9zVZBqSch_U',prydwen('hiyuki'),
 [chisa,lynae,hiyuki], [chisa,lynae,hiyuki],'先把兩段大招接順，再練增加居合次數。千咲負責維持隊伍生存。');
const cam=['椿','入場後普攻補滿協奏，技能亮時打出一日花，接大招和技能，長按普攻打一套。','攻勢結束後回守岸人。'];
const camLoop=[['散華','技能接大招，蓄力重擊引爆冰。','先切守岸人，不急著把增傷給椿。'],['守岸人','普攻接重擊，再用聲骸和大招打滿協奏。','換椿觸發第一次變奏。'],['椿','技能接四下普攻，再按一次技能。','換回散華補協奏。'],['散華','技能接聲骸，補滿協奏。','直接換椿，讓她再次變奏。'],cam];
addGuide('椿/散華/守岸人','椿兩次進場，第二次打爆發','oO3YXxBw0p0',kuro(1603,10009),
 camLoop,[['守岸人','變奏後普攻三下，接技能和聲骸。','換散華。'],...camLoop],
 '散華第二次離場時要直接換椿。影片示範白椿打法，這裡列的是攻略站的雙變奏練習。');
for(const [sup,id] of [[verina,'XIjgeajRlMc'],[shore,''],[baizhi,'']]){
 const loop=[sup,['忌炎','變奏後放技能和聲骸。','先切莫特斐，不開大。'],mortefi,jiyan];
 addGuide('忌炎/莫特斐/'+sup[0],'莫特斐交棒，忌炎開大',''+id,kuro(1404,11035),[['忌炎','先放一次技能，幫大招存能量。','馬上換'+sup[0]+'。'],...loop],loop,'莫特斐開大後立刻交給忌炎。忌炎的連續重擊能帶動協同攻擊。');
}
for(const [sup,id] of [[shore,'QOlrC3dfchs'],[verina,'s8U8a1CofFY']]){
 const loop=[sup,zhezhi,carlotta];
 addGuide('珂萊塔/折枝/'+sup[0],'先備好鶴影，再打完五槍',id,kuro(1105,11024,'zh-Hans'),
 [['珂萊塔','重擊接兩段技能。','先換折枝存回路。'],['折枝','普攻三下接聲骸。','換'+sup[0]+'。'],...loop],loop,'珂萊塔吃得到折枝的冷凝和技能增傷。折枝飛完再換，不要漏掉最後一次瞬移。');
}
for(const [sup,id] of [[verina,'zLwQEKTnPlU'],[baizhi,'kRSDmw6Z95c']]){
 const loop=[sup,sanhua,encore];
 addGuide('安可/散華/'+sup[0],'安可開大後把普攻打完',id,prydwen('encore'),[['安可','技能連按兩次，等第二段發射。','切到'+sup[0]+'。'],...loop],loop,'安可變身後第四下普攻很重要，先打完再接技能。');
}
addGuide('卡提希婭/夏空/漂泊者·氣動','先疊風蝕，再變身收尾','1-3CieNUN2w',kuro(1409,12058,'ja'),
 [['漂泊者·氣動','技能起跳接兩次空中普攻，重複到回路滿。強化技能後用聲骸和大招。','協奏滿後換夏空。'],['夏空','普攻兩下，閃避後再打四下，技能接強化重擊，開大。','選風蝕，在演奏時換卡提希婭。'],['卡提希婭','普攻四下接技能，跳起按兩次普攻，放聲骸後開大變身。打兩套五段普攻，接兩次技能。','第二段大招收尾，再回氣動漂泊者。']],null,'留意敵人身上的風蝕層數，夏空演奏時就能切走。');
addGuide('愛彌斯/琳奈/莫寧','震諧隊的兩次強化技能','BV1gK7K6LEH5',kuro(1210,10204,'zh-Hans'),
 [['愛彌斯','普攻三下。','先換琳奈。'],['琳奈','技能接大招。','切回愛彌斯。'],['愛彌斯','接到第四段普攻。','換莫寧。'],['莫寧','普攻打滿能量，開大後重擊，騰空再放技能。','協奏滿後換琳奈。'],['琳奈','蓄力時放聲骸，蓄滿後跳三次，用技能落地。','協奏滿了切愛彌斯。'],['愛彌斯','落地普攻三下，聲骸接大招，按亮起的技能。再普攻三下，放第二次強化技能。','長按重擊，接大招收尾。']],
 [['愛彌斯','打一套四段普攻，再補兩下。','變奏換莫寧。'],mornye,lynae,['愛彌斯','普攻三下，聲骸接大招，按強化技能。再打三下，按第二次強化技能。','重擊後用大招收尾。']],'這套以震諧玩法為前提。沒看到技能亮起時先補普攻。');
addGuide('陸·赫斯/琳奈/莫寧','三次空中技能後再開大','OkR6nAf-zdY',prydwen('luuk-herssen'),
 [mornye,lynae,['陸·赫斯','變奏上場後跳躍攻擊兩次，放技能。接普攻、閃避，再接空中普攻，繼續打出第二次、第三次強化技能。','第三次後下砸，再開大，補技能切回莫寧。']],null,'先數亮起的強化技能，有三次再下砸，太早開大會少一段爆發。');
for(const [carry,slug,id] of [[sigrika,'sigrika','cCnDmRO8uDU'],[galbrena,'galbrena','l6VtpV9C8-E']]){
 for(const sup of [shore,lily])addGuide(carry[0]+'/仇遠/'+sup[0],'仇遠暖機，'+carry[0]+'接手',sup===lily?'':id,sup===lily?kuro(1512,11098):prydwen(slug),[sup,qiuyuan,carry],null,'仇遠的增益要交給'+carry[0]+'。先把重擊打完，別在回路還沒清空時換人。');
}
addGuide('今汐/折枝/維里奈','用協同攻擊為龍息蓄力','bFKnaoWcBZo',prydwen('jinhsi'),[verina,zhezhi,jinhsi],null,'折枝先開大，讓協同攻擊留在場上，今汐再打龍息。');
addGuide('今汐/莫特斐/維里奈','先開協同攻擊，再打龍息','gdz2faCp5YQ',kuro(1204,11067),[verina,mortefi,jinhsi],null,'這裡用莫特斐的大招協助疊韶光，重點是協同攻擊。');
for(const [carry,id] of [[jiyan,'Zw2qKo-OXdk'],[augusta,'IkaTgOwpSWk']])addGuide(carry[0]+'/尤諾/守岸人','尤諾交棒給'+carry[0],id,kuro(1410,11070),[shore,iuno,carry],null,'把守岸人的領域放在敵人附近，尤諾打滿協奏後直接切主攻手。');
for(const sup of [shore,baizhi,verina])addGuide('奧古斯塔/莫特斐/'+sup[0],'重擊接兩段大招','',kuro(1306,11066),[sup,mortefi,augusta],null,'協奏滿後從莫特斐直接切奧古斯塔，先放強化重擊，保留強化大招到最後。');

const xuan=['秧秧·玄翎','變奏進場先放聲骸，普攻四下。按發亮的技能再重擊，接大招，重複一次強化技能和重擊。','確認第二次重擊打完，再換回第一位。'];
const xuanRef='https://forum.gamer.com.tw/Co.php?bPage=0&bsn=74934&sn=137761&subbsn=17';
const xuanChisa=['千咲',chisa[1],'協奏滿了換下一位。'];
addGuide('秧秧·玄翎/千咲/守岸人','開領域，再疊虛湮','',xuanRef,[shore,xuanChisa,xuan],null,'用千咲提高虛湮層數上限。確認自己選的是湮滅屬性的秧秧・玄翎。');
for(const mate of [mortefi,iuno])addGuide('秧秧·玄翎/'+mate[0]+'/千咲','把重擊增傷留給玄翎','',xuanRef,[xuanChisa,mate,xuan],null,'在千咲之後讓'+mate[0]+'打滿協奏，再讓秧秧・玄翎入場，確保強化重擊吃到增傷。');
const simpleKeys={
 "普攻、技能累積協奏，開大招展開領域，再用聲骸。": "A E R Q",
 "用技能和大招放出冰，長按普攻，指針進入亮區時放開引爆。": "E R 長按A",
 "開大招，空中普攻打完一套。回路還沒滿就接重擊，技能亮起後對準敵人下錨。": "R 空A (重擊) 強E",
 "接上一輪的變奏攻擊，重新存協奏並開大。": "變奏 補協奏 R",
 "技能接普攻，打出心眼攻擊。離火滿四層就重擊，再開大、重擊。": "E A 心眼 4層重擊 R 重擊",
 "技能接一次普攻，先換琳奈。": "E A",
 "放一次技能後切莫寧。": "E",
 "普攻兩下、放技能、再補一次普攻。": "2A E A",
 "打三下普攻補能量。": "3A",
 "重擊接技能，再重擊，開大後放聲骸。": "重擊 E 重擊 R Q",
 "技能接蓄力重擊，開大後連跳三下，普攻落地並放聲骸。": "E 蓄力 跳×3 A Q",
 "變奏接重擊，開第一段大招。普攻三下看見冰圈後接技能，再普攻三下，長按技能接居合。": "重擊 R 3A E 3A 長按E 重擊 R2",
 "用技能接重擊，開大後放聲骸。協奏還差一點就補普攻。": "E 重擊 R Q (A)",
 "用聲骸和大招，再接技能與普攻。強化技能亮時按下，長按普攻收尾。": "Q R E A 強E 長按A",
 "技能接大招，蓄力重擊引爆冰。": "E R 重擊",
 "普攻接重擊，再用聲骸和大招打滿協奏。": "A 重擊 Q R",
 "技能接四下普攻，再按一次技能。": "E 4A E",
 "技能接聲骸，補滿協奏。": "E Q 補協奏",
 "入場後普攻補滿協奏，技能亮時打出一日花，接大招和技能，長按普攻打一套。": "補協奏 一日花 R E 長按A",
 "變奏後普攻三下，接技能和聲骸。": "3A E Q",
 "先放一次技能，幫大招存能量。": "E",
 "技能和大招接聲骸，跳起來普攻消耗能量，順便補血。": "E R Q 跳A",
 "變奏後放技能和聲骸。": "E Q",
 "技能接強化技能，普攻補足能量，再放技能、大招和聲骸。": "E 強E A E R Q",
 "變奏進場後開大，長按普攻打出連續重擊，技能亮了穿插施放。": "R 長按A (E)",
 "先普攻累積念意，再用技能補血，有大招就開。": "A E (R)",
 "重擊接兩段技能。": "重擊 E E",
 "普攻三下接聲骸。": "3A Q",
 "先用普攻存滿回路。放技能、普攻和大招，跟著亮起的技能連續飛向鶴影。": "A E A R 連續強E",
 "連按兩次技能，回路滿了重擊，再開大。連續按普攻打完四槍和終結射擊。": "E E 重擊 R 4A 終結",
 "技能連按兩次，等第二段發射。": "E E",
 "變奏後開大，普攻四下接技能，反覆打完整套普攻，回路滿了長按普攻。": "R 4A E 再普攻 長按A",
 "技能起跳接兩次空中普攻，重複到回路滿。強化技能後用聲骸和大招。": "E 2空A 強E Q R",
 "普攻兩下，閃避後再打四下，技能接強化重擊，開大。": "2A 閃 4A E 強重擊 R",
 "普攻四下接技能，跳起按兩次普攻，放聲骸後開大變身。打兩套五段普攻，接兩次技能。": "4A E 跳2A Q R 5A×2 E E R2",
 "普攻三下。": "3A",
 "技能接大招。": "E R",
 "接到第四段普攻。": "A第4段",
 "普攻打滿能量，開大後重擊，騰空再放技能。": "A R 重擊 空E",
 "蓄力時放聲骸，蓄滿後跳三次，用技能落地。": "蓄力 Q 跳×3 E",
 "落地普攻三下，聲骸接大招，按亮起的技能。再普攻三下，放第二次強化技能。": "3A Q R 強E 3A 強E 重擊 R2",
 "打一套四段普攻，再補兩下。": "4A 2A",
 "普攻三下，聲骸接大招，按強化技能。再打三下，按第二次強化技能。": "3A Q R 強E 3A 強E 重擊 R2",
 "變奏上場後跳躍攻擊兩次，放技能。接普攻、閃避，再接空中普攻，繼續打出第二次、第三次強化技能。": "跳2A E A 閃 空A 強E×2 下砸 R E",
 "變奏進場，用聲骸、大招和技能，普攻兩下再長按重擊，打到回路耗完。": "Q R E 2A 長按A",
 "變奏入場，普攻一套接強化重擊，開大再打一套普攻和重擊，長按技能收尾。": "A 強重擊 R A 重擊 長按E",
 "長按普攻直到終結重擊打出，接聲骸和大招。開場協奏不夠可先補一套普攻。": "長按A Q R",
 "普攻或重擊累積回路，技能亮起後進入強化狀態，接大招，再連續普攻。": "A或重擊 E R 連續A",
 "變奏後用強化技能升空，打四段普攻。技能變亮時放出龍息，有大招就接上。": "強E 4A 龍息 (R)",
 "開大、放聲骸，跳起普攻三下，技能按兩次，再打強化重擊。": "R Q 跳3A E E 強重擊",
 "強化重擊接技能，再重擊開大。連放三段強化技能，開強化大招後連按普攻，打出終結一擊。": "強重擊 E 重擊 R 3強E 強R 連續A",
 "變奏進場先放聲骸，普攻四下。按發亮的技能再重擊，接大招，重複一次強化技能和重擊。": "Q 4A 強E 重擊 R 強E 重擊"
};
for(const g of rotationBook) for(const r of [...g.first,...g.loop||[]]){r[3]=simpleKeys[r[1]];r[4]=/協奏滿|協奏都滿|打滿協奏/.test(r[2])&&!/不必等/.test(r[2])}

const gkMemo=new Map(),guideKey=a=>{const j=a.join('|');let k=gkMemo.get(j);if(k===undefined)gkMemo.set(j,k=a.filter(Boolean).sort().join('|'));return k};
let bookMap,bookN=-1;const bookOf=a=>{if(bookN!==rotationBook.length){bookMap=new Map();for(const g of rotationBook){const k=guideKey(g.members);if(!bookMap.has(k))bookMap.set(k,g)}bookN=rotationBook.length}return bookMap.get(guideKey(a))};
const matching=a=>window.WuEasy?window.WuEasy.pick(a):bookOf(a);
const videoUrl=g=>g.video.startsWith('BV')?'https://www.bilibili.com/video/'+g.video+'/':'https://www.youtube.com/watch?v='+g.video;
const guideNormalize=t=>t.toLowerCase().replace(/[ ・·，、＋+/]/gu,'').replaceAll('風主','漂泊者氣動');
// 原片操作表由兩輪獨立的按鍵序列產生。僅取代內建教學，玩家資料仍優先。
const cfProfile="https://space.bilibili.com/3546599917619809";
for(const entry of [
 {
  "members": [
   "愛彌斯",
   "琳奈",
   "莫寧"
  ],
  "title": "愛琳莫 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "莫寧",
    "普攻3下 → 重擊 → 大招 → 普攻3下 → 技能 → 重擊 → 聲骸。",
    "變奏換琳奈。",
    "3A 重擊 R 3A E 重擊 Q",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切愛彌斯。",
    "E",
    false
   ],
   [
    "愛彌斯",
    "普攻2下 → 技能。",
    "直接切琳奈。",
    "2A E",
    false
   ],
   [
    "琳奈",
    "大招 → 蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊 → （可選 長按技能）。",
    "變奏換愛彌斯。",
    "R 蓄力A Q 跳×3 下落A (長按E)",
    true
   ],
   [
    "愛彌斯",
    "聲骸 → 機甲普攻2下 → 處決 → 大招 → 強化技能 → 普攻3下 → 強化技能 → 重擊 → 第二段大招 → 技能 → 普攻2下 → 技能。",
    "回到開頭，變奏換莫寧。",
    "Q 機2A 處決 R 強E 3A 強E 重擊 R2 E 2A E",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "大招 → 普攻3下 → 技能 → 重擊 → 聲骸。",
    "變奏換琳奈。",
    "R 3A E 重擊 Q",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切愛彌斯。",
    "E",
    false
   ],
   [
    "愛彌斯",
    "普攻2下 → 技能。",
    "直接切琳奈。",
    "2A E",
    false
   ],
   [
    "琳奈",
    "大招 → 蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊 → （可選 長按技能）。",
    "變奏換愛彌斯。",
    "R 蓄力A Q 跳×3 下落A (長按E)",
    true
   ],
   [
    "愛彌斯",
    "聲骸 → 機甲普攻2下 → 處決 → 大招 → 強化技能 → 普攻3下 → 強化技能 → 重擊 → 第二段大招 → 技能 → 普攻2下 → 技能。",
    "回到開頭，變奏換莫寧。",
    "Q 機2A 處決 R 強E 3A 強E 重擊 R2 E 2A E",
    true
   ]
  ],
  "tip": "莫寧開場多打三下普攻和重擊。琳奈先放技能，插入愛彌斯兩下普攻和技能，再切回琳奈。這裡只取一般循環。",
  "chapters": [],
  "cf": {
   "id": "BV1quFaziEik",
   "kind": "輪椅",
   "seconds": 25,
   "model": "震諧",
   "time": [
    27,
    133
   ],
   "partner": false
  }
 },
 {
  "members": [
   "愛彌斯",
   "露帕",
   "莫寧"
  ],
  "title": "愛露莫 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "愛彌斯",
    "普攻3下。",
    "直接切莫寧。",
    "3A",
    false
   ],
   [
    "莫寧",
    "普攻3下 → 重擊 → 大招 → 技能 → 長按普攻 → 回路重擊 → 聲骸。",
    "變奏換露帕。",
    "3A 重擊 R E 長按A 回路重擊 Q",
    true
   ],
   [
    "露帕",
    "聲骸 → 大招 → 普攻升空 → 普攻3下 → 普攻。",
    "直接切愛彌斯。",
    "Q R A升空 3A A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切露帕。",
    "4A E",
    false
   ],
   [
    "露帕",
    "強化技能。",
    "變奏換愛彌斯。",
    "強E",
    true
   ],
   [
    "愛彌斯",
    "機甲聲骸 → 普攻第3段 → 普攻第4段 → 處決 → 大招 → 強化技能 → 普攻3下 → 強化技能 → 快速重擊 → 終結大招 → 普攻3下。",
    "回到開頭，變奏換莫寧。",
    "機Q a3 a4 處決 R 強E 3A 強E 快速重擊 終結R 3A",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "大招 → 技能 → 長按普攻 → 回路重擊 → 聲骸。",
    "變奏換露帕。",
    "R E 長按A 回路重擊 Q",
    true
   ],
   [
    "露帕",
    "聲骸 → 大招 → 普攻升空 → 普攻3下 → 普攻。",
    "直接切愛彌斯。",
    "Q R A升空 3A A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切露帕。",
    "4A E",
    false
   ],
   [
    "露帕",
    "強化技能。",
    "變奏換愛彌斯。",
    "強E",
    true
   ],
   [
    "愛彌斯",
    "機甲聲骸 → 普攻第3段 → 普攻第4段 → 處決 → 大招 → 強化技能 → 普攻3下 → 強化技能 → 快速重擊 → 終結大招 → 普攻3下。",
    "回到開頭，變奏換莫寧。",
    "機Q a3 a4 處決 R 強E 3A 強E 快速重擊 終結R 3A",
    true
   ]
  ],
  "tip": "愛彌斯先打三下，循環省略這次出場。露帕升空打一套後先切愛彌斯，切回露帕放強化技能，再交變奏。",
  "chapters": [],
  "cf": {
   "id": "BV1poF6zqE5n",
   "kind": "輪椅",
   "seconds": 25,
   "model": "震諧",
   "time": [
    57,
    82,
    132,
    159
   ],
   "partner": false
  }
 },
 {
  "members": [
   "愛彌斯",
   "琳奈",
   "守岸人"
  ],
  "title": "愛琳守 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "琳奈",
    "技能。",
    "直接切守岸人。",
    "E",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 技能。",
    "直接切愛彌斯。",
    "3A E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切守岸人。",
    "4A",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 重擊 → 閃避 → 普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換琳奈。",
    "3A 重擊 閃 3A 重擊 Q R",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切愛彌斯。",
    "E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切琳奈。",
    "4A E",
    false
   ],
   [
    "琳奈",
    "大招 → 蓄力重擊 → 聲骸 → 跳三次 → 下落攻擊 → 技能。",
    "變奏換愛彌斯。",
    "R 蓄力重擊 Q 跳×3 下落攻擊 E",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻2下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換守岸人。",
    "a3 a4 R 強化E 處決 2A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "loop": [
   [
    "守岸人",
    "普攻3下 → 技能。",
    "直接切愛彌斯。",
    "3A E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切守岸人。",
    "4A",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換琳奈。",
    "3A 重擊 Q R",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切愛彌斯。",
    "E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切琳奈。",
    "4A E",
    false
   ],
   [
    "琳奈",
    "大招 → 蓄力重擊 → 聲骸 → 跳三次 → 下落攻擊 → 技能。",
    "變奏換愛彌斯。",
    "R 蓄力重擊 Q 跳×3 下落攻擊 E",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 處決 → 大招 → 強化技能 → 普攻3下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換守岸人。",
    "a3 a4 處決 R 強化E 3A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "tip": "切人 7 次 · 難度 有點難 · 共鳴效率 愛 115%～120% 琳 120% 守 240% 以上",
  "chapters": [],
  "cf": {
   "id": "BV1Z9FpzyEKo",
   "kind": "循環",
   "seconds": 25,
   "model": "震諧",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "愛彌斯",
   "鑒心",
   "莫寧"
  ],
  "title": "愛鑒莫 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "鑒心",
    "普攻2下 → 連按兩次技能。",
    "直接切莫寧。",
    "2A 2E",
    false
   ],
   [
    "莫寧",
    "普攻3下 → 重擊 → 大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換鑒心。",
    "3A 重擊 R E 長按A Q",
    true
   ],
   [
    "鑒心",
    "大招 → 普攻2下。",
    "直接切愛彌斯。",
    "R 2A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切鑒心。",
    "4A E",
    false
   ],
   [
    "鑒心",
    "連按兩次技能 → 聲骸。",
    "變奏換愛彌斯。",
    "2E Q",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 處決 → 大招 → 強化技能 → 普攻4下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換鑒心。",
    "a3 a4 處決 R 強化E 4A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "loop": [
   [
    "鑒心",
    "（可選 普攻2下） → 連按兩次技能。",
    "直接切莫寧。",
    "(2A) 2E",
    false
   ],
   [
    "莫寧",
    "普攻3下 → 重擊 → 大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換鑒心。",
    "3A 重擊 R E 長按A Q",
    true
   ],
   [
    "鑒心",
    "大招。",
    "直接切愛彌斯。",
    "R",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切鑒心。",
    "4A E",
    false
   ],
   [
    "鑒心",
    "連按兩次技能 → 聲骸。",
    "變奏換愛彌斯。",
    "2E Q",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 處決 → 大招 → 強化技能 → 普攻4下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換鑒心。",
    "a3 a4 處決 R 強化E 4A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "tip": "切人 6 次 · 難度 一般 · 共鳴效率 愛 130% 鑒 180% 莫 240% · 1 鏈愛彌斯在「R+強化E」處改用重擊 · 鑒心 5 階武器可省略循環起手 (2A)",
  "chapters": [],
  "cf": {
   "id": "BV1g9cFzgEZi",
   "kind": "循環",
   "seconds": 25,
   "model": "震諧",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "愛彌斯",
   "琳奈",
   "千咲"
  ],
  "title": "愛琳千 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "琳奈",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "普攻2下 → 技能 → 普攻第3段 → 普攻第4段 → 普攻。",
    "直接切愛彌斯。",
    "2A E a3 a4 A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切千咲。",
    "4A",
    false
   ],
   [
    "千咲",
    "普攻第5段 → 聲骸 → 大招 → 強化技能 → 長按普攻 → 電打出電鋸終結技結。",
    "變奏換琳奈。",
    "a5 Q R 強化E 長按A 電鋸終結",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切愛彌斯。",
    "E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切琳奈。",
    "4A E",
    false
   ],
   [
    "琳奈",
    "大招 → 蓄力重擊 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換愛彌斯。",
    "R 蓄力重擊 Q 跳×3 下落攻擊",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻2下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換千咲。",
    "a3 a4 R 強化E 處決 2A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻。",
    "直接切愛彌斯。",
    "E a3 a4 A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切千咲。",
    "4A",
    false
   ],
   [
    "千咲",
    "（可選 普攻第5段） → 聲骸 → 大招 → 強化技能 → 短按普攻 → 電打出電鋸終結技結。",
    "變奏換琳奈。",
    "(a5) Q R 強化E 短按A 電鋸終結",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切愛彌斯。",
    "E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切琳奈。",
    "4A E",
    false
   ],
   [
    "琳奈",
    "大招 → 蓄力重擊 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換愛彌斯。",
    "R 蓄力重擊 Q 跳×3 下落攻擊",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻2下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換千咲。",
    "a3 a4 R 強化E 處決 2A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "tip": "切人 7 次 · 難度 一般 · 共鳴效率 愛 115%～120% 琳 120% 千 120%",
  "chapters": [],
  "cf": {
   "id": "BV14sFzzzEA9",
   "kind": "循環",
   "seconds": 25,
   "model": "聚爆",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "愛彌斯",
   "露帕",
   "千咲"
  ],
  "title": "愛露千 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "千咲",
    "普攻2下 → 技能 → 普攻第3段 → 普攻第4段 → 普攻。",
    "直接切愛彌斯。",
    "2A E a3 a4 A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切千咲。",
    "4A",
    false
   ],
   [
    "千咲",
    "普攻第5段 → 聲骸 → 大招 → 強化技能。",
    "直接切露帕。",
    "a5 Q R 強化E",
    false
   ],
   [
    "露帕",
    "技能1 → 技能2。",
    "直接切千咲。",
    "E1 E2",
    false
   ],
   [
    "千咲",
    "長按普攻 → 電打出電鋸終結技結。",
    "變奏換露帕。",
    "長按A 電鋸終結",
    true
   ],
   [
    "露帕",
    "聲骸 → 大招 → 普攻升空 → 普攻3下 → 普攻。",
    "直接切愛彌斯。",
    "Q R A升空 3A A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切露帕。",
    "4A E",
    false
   ],
   [
    "露帕",
    "強化技能。",
    "變奏換愛彌斯。",
    "強化E",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻第3段 → 普攻第4段 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換千咲。",
    "a3 a4 R 強化E 處決 a3 a4 強化E 快速重擊 終結R",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻。",
    "直接切愛彌斯。",
    "E a3 a4 A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切千咲。",
    "4A",
    false
   ],
   [
    "千咲",
    "（可選 普攻第5段） → 聲骸 → 大招 → 強化技能。",
    "直接切露帕。",
    "(a5) Q R 強化E",
    false
   ],
   [
    "露帕",
    "技能1 → 技能2。",
    "直接切千咲。",
    "E1 E2",
    false
   ],
   [
    "千咲",
    "點按普攻 → 電打出電鋸終結技結。",
    "變奏換露帕。",
    "點按A 電鋸終結",
    true
   ],
   [
    "露帕",
    "聲骸 → 大招 → 普攻升空 → 普攻3下 → 普攻。",
    "直接切愛彌斯。",
    "Q R A升空 3A A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切露帕。",
    "4A E",
    false
   ],
   [
    "露帕",
    "強化技能。",
    "變奏換愛彌斯。",
    "強化E",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻第3段 → 普攻第4段 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換千咲。",
    "a3 a4 R 強化E 處決 a3 a4 強化E 快速重擊 終結R",
    true
   ]
  ],
  "tip": "切人 9 次 · 難度 有點難 · 共鳴效率 愛 115%～120% 露 120% 千 120%",
  "chapters": [],
  "cf": {
   "id": "BV1bbFCzpEL5",
   "kind": "循環",
   "seconds": 25,
   "model": "聚爆",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "愛彌斯",
   "鑒心",
   "千咲"
  ],
  "title": "愛鑒千 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "鑒心",
    "技能 → 技能。",
    "直接切千咲。",
    "E E",
    false
   ],
   [
    "千咲",
    "普攻2下 → 技能 → 普攻第3段 → 普攻第4段 → 普攻。",
    "直接切愛彌斯。",
    "2A E a3 a4 A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切千咲。",
    "4A",
    false
   ],
   [
    "千咲",
    "聲骸 → 大招 → 強化技能。",
    "直接切鑒心。",
    "Q R 強化E",
    false
   ],
   [
    "鑒心",
    "普攻2下。",
    "直接切千咲。",
    "2A",
    false
   ],
   [
    "千咲",
    "長按普攻 → 電打出電鋸終結技結。",
    "變奏換鑒心。",
    "長按A 電鋸終結",
    true
   ],
   [
    "鑒心",
    "大招 → 普攻2下。",
    "直接切愛彌斯。",
    "R 2A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切鑒心。",
    "4A E",
    false
   ],
   [
    "鑒心",
    "技能 → 技能 → 聲骸。",
    "變奏換愛彌斯。",
    "E E Q",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻2下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換千咲。",
    "a3 a4 R 強化E 處決 2A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻。",
    "直接切鑒心。",
    "E a3 a4 A",
    false
   ],
   [
    "鑒心",
    "技能 → 技能。",
    "直接切愛彌斯。",
    "E E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切千咲。",
    "4A",
    false
   ],
   [
    "千咲",
    "聲骸 → 大招 → 強化技能。",
    "直接切鑒心。",
    "Q R 強化E",
    false
   ],
   [
    "鑒心",
    "普攻2下。",
    "直接切千咲。",
    "2A",
    false
   ],
   [
    "千咲",
    "長按普攻 → 電打出電鋸終結技結。",
    "變奏換鑒心。",
    "長按A 電鋸終結",
    true
   ],
   [
    "鑒心",
    "大招 → 普攻2下。",
    "直接切愛彌斯。",
    "R 2A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切鑒心。",
    "4A E",
    false
   ],
   [
    "鑒心",
    "技能 → 技能 → 聲骸。",
    "變奏換愛彌斯。",
    "E E Q",
    true
   ],
   [
    "愛彌斯",
    "普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻2下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換千咲。",
    "a3 a4 R 強化E 處決 2A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "tip": "切人 10 次 · 難度 有點難 · 共鳴效率 愛 120% 鑒 180% 千 130%",
  "chapters": [],
  "cf": {
   "id": "BV13kFHzPEBw",
   "kind": "循環",
   "seconds": 25,
   "model": "聚爆",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "愛彌斯",
   "千咲",
   "莫寧"
  ],
  "title": "愛千莫 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "莫寧",
    "普攻3下 → 重擊 → 大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換千咲。",
    "3A 重擊 R E 長按A Q",
    true
   ],
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻。",
    "直接切愛彌斯。",
    "E a3 a4 A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切千咲。",
    "4A",
    false
   ],
   [
    "千咲",
    "（可選 普攻第5段） → 聲骸 → 大招 → 強化技能。",
    "直接切愛彌斯。",
    "(a5) Q R 強化E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切千咲。",
    "4A E",
    false
   ],
   [
    "千咲",
    "長按普攻第2段 → 普攻第3段 → 電打出電鋸終結技結。",
    "變奏換愛彌斯。",
    "長按a2 a3 電鋸終結",
    true
   ],
   [
    "愛彌斯",
    "聲骸 → 普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻4下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換莫寧。",
    "Q a3 a4 R 強化E 處決 4A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換千咲。",
    "R E 長按A Q",
    true
   ],
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻。",
    "直接切愛彌斯。",
    "E a3 a4 A",
    false
   ],
   [
    "愛彌斯",
    "普攻4下。",
    "直接切千咲。",
    "4A",
    false
   ],
   [
    "千咲",
    "（可選 普攻第5段） → 聲骸 → 大招 → 強化技能。",
    "直接切愛彌斯。",
    "(a5) Q R 強化E",
    false
   ],
   [
    "愛彌斯",
    "普攻4下 → 技能。",
    "直接切千咲。",
    "4A E",
    false
   ],
   [
    "千咲",
    "長按普攻第2段 → 普攻第3段 → 電打出電鋸終結技結。",
    "變奏換愛彌斯。",
    "長按a2 a3 電鋸終結",
    true
   ],
   [
    "愛彌斯",
    "聲骸 → 普攻第3段 → 普攻第4段 → 大招 → 強化技能 → 處決 → 普攻4下 → 強化技能 → 快速重擊 → 終結大招。",
    "回到開頭，變奏換莫寧。",
    "Q a3 a4 R 強化E 處決 4A 強化E 快速重擊 終結R",
    true
   ]
  ],
  "tip": "切人 7 次 · 難度 一般 · 共鳴效率 愛 120% 千 125% 莫 240% · 1 鏈愛彌斯在「Q+a3a4+R」處改用重擊 · 影片標題註明守岸人、維里奈可套用同一手法",
  "chapters": [],
  "cf": {
   "id": "BV1aTcuzYEow",
   "kind": "循環",
   "seconds": 25,
   "model": "聚爆",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "愛彌斯",
   "達妮婭",
   "千咲"
  ],
  "title": "愛達千 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "千咲",
    "跳起普攻 → 技能 → 普攻。",
    "直接切愛彌斯。",
    "跳A E A",
    false
   ],
   [
    "愛彌斯",
    "普攻第2段 → 普攻第3段 → 技能。",
    "直接切千咲。",
    "a2 a3 E",
    false
   ],
   [
    "千咲",
    "普攻第4段 → 普攻第5段 → 聲骸 → 大招 → 強化技能 → 長按普攻第2、3段。",
    "變奏換達妮婭。",
    "a4 a5 Q R 強E 長按a2a3",
    true
   ],
   [
    "達妮婭",
    "普攻 → 技能 → 聲骸 → 大招 → 普攻4下 → 強化技能 → 第二段大招。",
    "變奏換愛彌斯。",
    "A E Q R 4A 強E R2",
    true
   ],
   [
    "愛彌斯",
    "聲骸 → 機甲普攻第3段 → 普攻第4段 → 第一段大招 → 強化技能 → 普攻4下 → 處決 → 強化技能 → 快速重擊 → 第二段大招。",
    "回到開頭，變奏換千咲。",
    "Q 機a3 a4 R1 強E 4A 處決 強E 快速重擊 R2",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻。",
    "直接切愛彌斯。",
    "E A",
    false
   ],
   [
    "愛彌斯",
    "普攻第2段 → 普攻第3段 → 技能。",
    "直接切千咲。",
    "a2 a3 E",
    false
   ],
   [
    "千咲",
    "普攻第4段 → 普攻第5段 → 聲骸 → 大招 → 強化技能 → 長／短按普攻第2、3段。",
    "變奏換達妮婭。",
    "a4 a5 Q R 強E 長／短按a2a3",
    true
   ],
   [
    "達妮婭",
    "普攻 → 技能 → 聲骸 → 大招 → 普攻4下 → 強化技能 → 第二段大招。",
    "變奏換愛彌斯。",
    "A E Q R 4A 強E R2",
    true
   ],
   [
    "愛彌斯",
    "聲骸 → 機甲普攻第3段 → 普攻第4段 → 第一段大招 → 強化技能 → 普攻4下 → 強化技能 → 快速重擊 → 第二段大招。",
    "回到開頭，變奏換千咲。",
    "Q 機a3 a4 R1 強E 4A 強E 快速重擊 R2",
    true
   ]
  ],
  "tip": "開場千咲先跳，後續直接按技能。愛彌斯開場用處決接強化技能，影片的循環欄省略處決。",
  "chapters": [],
  "cf": {
   "id": "BV1hNLt6qE7H",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    58,
    150
   ],
   "partner": false
  }
 },
 {
  "members": [
   "陸·赫斯",
   "達妮婭",
   "莫寧"
  ],
  "title": "陸達莫 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "陸·赫斯",
    "技能。",
    "直接切莫寧。",
    "E",
    false
   ],
   [
    "莫寧",
    "普攻3下。",
    "直接切陸·赫斯。",
    "3A",
    false
   ],
   [
    "陸·赫斯",
    "大招 → 技能。",
    "直接切莫寧。",
    "R E",
    false
   ],
   [
    "莫寧",
    "重擊 → 大招。",
    "直接切陸·赫斯。",
    "重擊 R",
    false
   ],
   [
    "陸·赫斯",
    "技能 → 處決。",
    "直接切莫寧。",
    "E 處決",
    false
   ],
   [
    "莫寧",
    "普攻3下 → 重擊 → 聲骸。",
    "變奏換達妮婭。",
    "3A 重擊 Q",
    true
   ],
   [
    "達妮婭",
    "普攻 → 技能 → 聲骸 → 大招 → 普攻2下 → 閃避 → 普攻2下 → 強化技能 → 第二段大招。",
    "變奏換陸·赫斯。",
    "A E Q R 2A 閃 2A 強E R2",
    true
   ],
   [
    "陸·赫斯",
    "普攻2下 → 強化技能 → 彈普攻 → 普攻3下 → 強化技能 → 彈普攻 → 處決 → 普攻3下 → 強化技能 → 下落攻擊 → 大招 → 技能。",
    "回到開頭，變奏換莫寧。",
    "2A 強E 彈A 3A 強E 彈A 處決 3A 強E 下落A R E",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "大招 → 普攻3下 → 技能 → 重擊 → 聲骸。",
    "變奏換達妮婭。",
    "R 3A E 重擊 Q",
    true
   ],
   [
    "達妮婭",
    "普攻 → 技能 → 聲骸 → 大招 → 普攻2下 → 閃避 → 普攻2下 → 強化技能 → 第二段大招。",
    "變奏換陸·赫斯。",
    "A E Q R 2A 閃 2A 強E R2",
    true
   ],
   [
    "陸·赫斯",
    "普攻2下 → 強化技能 → 彈普攻 → 普攻3下 → 強化技能 → 彈普攻 → 處決 → 普攻3下 → 強化技能 → 下落攻擊 → 大招 → 技能。",
    "回到開頭，變奏換莫寧。",
    "2A 強E 彈A 3A 強E 彈A 處決 3A 強E 下落A R E",
    true
   ]
  ],
  "tip": "陸·赫斯和莫寧先交替三次，循環直接從莫寧大招開始。達妮婭的兩組普攻之間要閃避。",
  "chapters": [],
  "cf": {
   "id": "BV17GLb6QEXS",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    71,
    148
   ],
   "partner": false
  }
 },
 {
  "members": [
   "緋雪",
   "洛瑟菈",
   "千咲"
  ],
  "title": "緋洛千 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "千咲",
    "跳起普攻 → 技能 → 普攻3下 → 聲骸 → 大招 → 強化技能。",
    "直接切緋雪。",
    "跳A E 3A Q R 強E",
    false
   ],
   [
    "緋雪",
    "普攻第2段 → 普攻第3段。",
    "直接切千咲。",
    "a2 a3",
    false
   ],
   [
    "千咲",
    "長按普攻第2、3段。",
    "變奏換洛瑟菈。",
    "長按a2a3",
    true
   ],
   [
    "洛瑟菈",
    "完美技能 → 聲骸 → 大招 → 長按普攻。",
    "變奏換緋雪。",
    "完美E Q R 長按A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 重擊 → 大招 → 普攻3下 → 閃避 → 普攻3下 → 閃避 → 居合 → （可選 處決 → 普攻第3段） → 連按兩次技能 → 居合2次 → 回路重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換千咲。",
    "Q 重擊 R 3A 閃 3A 閃 居合 (處決 a3) 2E 2居合 回路重擊 R2 E",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻2下 → 聲骸 → 大招 → 強化技能。",
    "直接切緋雪。",
    "E 2A Q R 強E",
    false
   ],
   [
    "緋雪",
    "普攻第2段 → 普攻第3段。",
    "直接切千咲。",
    "a2 a3",
    false
   ],
   [
    "千咲",
    "點按普攻第2、3段。",
    "變奏換洛瑟菈。",
    "點按a2a3",
    true
   ],
   [
    "洛瑟菈",
    "完美技能 → 聲骸 → 大招 → 長按普攻。",
    "變奏換緋雪。",
    "完美E Q R 長按A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 重擊 → 大招 → 普攻3下 → 閃避 → 普攻3下 → 閃避 → 居合 → （可選 處決 → 普攻第3段） → 連按兩次技能 → 居合2次 → 回路重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換千咲。",
    "Q 重擊 R 3A 閃 3A 閃 居合 (處決 a3) 2E 2居合 回路重擊 R2 E",
    true
   ]
  ],
  "tip": "開場千咲跳攻起手，切回後長按。循環少一下普攻，切回改點按。洛瑟菈的技能要抓完美時機。",
  "chapters": [],
  "cf": {
   "id": "BV1S2JE6pET2",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    69,
    163
   ],
   "partner": false
  }
 },
 {
  "members": [
   "緋雪",
   "洛瑟菈",
   "維里奈"
  ],
  "title": "緋洛維 · 25 秒輪切軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "緋雪",
    "技能。",
    "直接切維里奈。",
    "E",
    false
   ],
   [
    "維里奈",
    "普攻3下 → 技能 → 聲骸 → 大招 → 跳起普攻滿協奏。",
    "變奏換洛瑟菈。",
    "3A E Q R 跳A滿協奏",
    true
   ],
   [
    "洛瑟菈",
    "完美技能 → 聲骸 → 大招 → 長按普攻。",
    "變奏換緋雪。",
    "完美E Q R 長按A",
    true
   ],
   [
    "緋雪",
    "普攻 → 閃避 → 聲骸 → 重擊 → 大招 → 普攻3下 → 重擊 → 普攻2下 → 重擊 → 普攻2下 → 閃避 → 居合2次 → 連按兩次技能 → 居合 → （可選 處決 → 普攻） → 閃避 → 居合 → 回路重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換維里奈。",
    "A 閃 Q 重擊 R 3A 重擊 2A 重擊 2A 閃 2居合 2E 居合 (處決 A) 閃 居合 回路重擊 R2 E",
    true
   ]
  ],
  "loop": [
   [
    "維里奈",
    "閃避 → 技能 → 聲骸 → 大招 → 跳起普攻滿協奏。",
    "變奏換洛瑟菈。",
    "閃 E Q R 跳A滿協奏",
    true
   ],
   [
    "洛瑟菈",
    "完美技能 → 聲骸 → 大招 → 長按普攻。",
    "變奏換緋雪。",
    "完美E Q R 長按A",
    true
   ],
   [
    "緋雪",
    "普攻 → 閃避 → 聲骸 → 重擊 → 大招 → 普攻3下 → 重擊 → 普攻2下 → 重擊 → 普攻2下 → 閃避 → 居合 → （可選 處決 → 普攻） → 閃避 → 居合 → 連按兩次技能 → 居合2次 → 回路重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換維里奈。",
    "A 閃 Q 重擊 R 3A 重擊 2A 重擊 2A 閃 居合 (處決 A) 閃 居合 2E 2居合 回路重擊 R2 E",
    true
   ]
  ],
  "tip": "維里奈循環用閃避起手。緋雪第一輪先打兩次居合，循環把兩次居合留在兩次技能之後。",
  "chapters": [],
  "cf": {
   "id": "BV1aMJw65EdM",
   "kind": "輪切",
   "seconds": 25,
   "model": "",
   "time": [
    70,
    166
   ],
   "partner": false
  }
 },
 {
  "members": [
   "緋雪",
   "琳奈",
   "千咲"
  ],
  "title": "緋琳千 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "緋雪",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "跳起普攻 → 技能 → 普攻。",
    "直接切緋雪。",
    "跳A E A",
    false
   ],
   [
    "緋雪",
    "普攻第3段。",
    "直接切琳奈。",
    "a3",
    false
   ],
   [
    "琳奈",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "普攻第4段 → 普攻 → 普攻第5段 → 聲骸 → 大招 → 強化技能 → 長按普攻第2、3段。",
    "變奏換琳奈。",
    "a4 A a5 Q R 強E 長按a2a3",
    true
   ],
   [
    "琳奈",
    "大招 → 蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換緋雪。",
    "R 蓄力A Q 跳×3 下落A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 重擊 → 第一段大招 → 處決 → 普攻3下 → 技能 → 空中普攻第1段 → 技能 → 居合3次 → 重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換千咲。",
    "Q 重擊 R1 處決 3A E 空a1 E 3居合 重擊 R2 E",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻。",
    "直接切緋雪。",
    "E A",
    false
   ],
   [
    "緋雪",
    "普攻第3段。",
    "直接切琳奈。",
    "a3",
    false
   ],
   [
    "琳奈",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "普攻第4段 → 普攻 → （可選 普攻第5段） → 聲骸 → 大招 → 強化技能 → 長按普攻第2、3段。",
    "變奏換琳奈。",
    "a4 A (a5) Q R 強E 長按a2a3",
    true
   ],
   [
    "琳奈",
    "大招 → 蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換緋雪。",
    "R 蓄力A Q 跳×3 下落A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 重擊 → 第一段大招 → 處決 → 普攻3下 → 技能 → 空中普攻第1段 → 技能 → 居合3次 → 重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換千咲。",
    "Q 重擊 R1 處決 3A E 空a1 E 3居合 重擊 R2 E",
    true
   ]
  ],
  "tip": "緋雪先按技能，換千咲再回緋雪接第三段普攻。循環從千咲起手，千咲第五段普攻可省略。",
  "chapters": [],
  "cf": {
   "id": "BV1gpRgBSELZ",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    60,
    166
   ],
   "partner": false
  }
 },
 {
  "members": [
   "緋雪",
   "琳奈",
   "莫寧"
  ],
  "title": "緋琳莫 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "莫寧",
    "普攻3下。",
    "直接切琳奈。",
    "3A",
    false
   ],
   [
    "琳奈",
    "技能。",
    "直接切緋雪。",
    "E",
    false
   ],
   [
    "緋雪",
    "普攻第2段 → 普攻第3段。",
    "直接切莫寧。",
    "a2 a3",
    false
   ],
   [
    "莫寧",
    "重擊 → 大招 → 普攻3下 → 技能 → 回路重擊 → 聲骸。",
    "變奏換琳奈。",
    "重擊 R 3A E 回路重擊 Q",
    true
   ],
   [
    "琳奈",
    "大招 → 蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換緋雪。",
    "R 蓄力A Q 跳×3 下落A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 重擊 → 第一段大招 → （可選 普攻） → 處決 → 普攻3下 → 技能 → 空中普攻第1段 → 技能 → 居合3次 → 重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換莫寧。",
    "Q 重擊 R1 (A) 處決 3A E 空a1 E 3居合 重擊 R2 E",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "普攻3下 → 技能 → 回路重擊 → 大招 → 聲骸。",
    "變奏換琳奈。",
    "3A E 回路重擊 R Q",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切緋雪。",
    "E",
    false
   ],
   [
    "緋雪",
    "普攻第2段 → 普攻第3段。",
    "直接切琳奈。",
    "a2 a3",
    false
   ],
   [
    "琳奈",
    "大招 → 蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換緋雪。",
    "R 蓄力A Q 跳×3 下落A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 重擊 → 第一段大招 → （可選 普攻） → 處決 → 普攻3下 → 技能 → 空中普攻第1段 → 技能 → 居合3次 → 重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換莫寧。",
    "Q 重擊 R1 (A) 處決 3A E 空a1 E 3居合 重擊 R2 E",
    true
   ]
  ],
  "tip": "開場先讓莫寧打三下，循環則先讓她交出變奏，再插入緋雪第二和第三段普攻。",
  "chapters": [],
  "cf": {
   "id": "BV11b9oBMEpy",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    61,
    153
   ],
   "partner": false
  }
 },
 {
  "members": [
   "緋雪",
   "琳奈",
   "維里奈"
  ],
  "title": "緋琳維 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "緋雪",
    "技能。",
    "直接切琳奈。",
    "E",
    false
   ],
   [
    "琳奈",
    "技能。",
    "直接切維里奈。",
    "E",
    false
   ],
   [
    "維里奈",
    "大招。",
    "直接切緋雪。",
    "R",
    false
   ],
   [
    "緋雪",
    "普攻第3段。",
    "直接切琳奈。",
    "a3",
    false
   ],
   [
    "琳奈",
    "大招 → 普攻。",
    "直接切維里奈。",
    "R A",
    false
   ],
   [
    "維里奈",
    "普攻3下 → 技能 → 聲骸 → 跳起普攻滿協奏。",
    "變奏換琳奈。",
    "3A E Q 跳A滿協奏",
    true
   ],
   [
    "琳奈",
    "蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換緋雪。",
    "蓄力A Q 跳×3 下落A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 重擊 → 第一段大招 → 普攻3下 → 閃避 → 普攻3下 → 處決 → 普攻第3段 → 重擊 → 普攻第2段 → 普攻第3段 → 閃避 → 居合 → 連按兩次技能 → 居合3次 → 回路重擊 → 第二段大招。",
    "回到開頭，變奏換琳奈。",
    "Q 重擊 R1 3A 閃 3A 處決 a3 重擊 a2 a3 閃 居合 2E 3居合 回路重擊 R2",
    true
   ]
  ],
  "loop": [
   [
    "琳奈",
    "技能。",
    "直接切緋雪。",
    "E",
    false
   ],
   [
    "緋雪",
    "普攻第2段 → 普攻第3段 → 技能。",
    "直接切琳奈。",
    "a2 a3 E",
    false
   ],
   [
    "琳奈",
    "大招 → 普攻。",
    "直接切維里奈。",
    "R A",
    false
   ],
   [
    "維里奈",
    "普攻3下 → 技能 → 聲骸 → 大招 → 跳起普攻滿協奏。",
    "變奏換琳奈。",
    "3A E Q R 跳A滿協奏",
    true
   ],
   [
    "琳奈",
    "蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換緋雪。",
    "蓄力A Q 跳×3 下落A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 重擊 → 第一段大招 → 普攻3下 → 閃避 → 普攻3下 → 處決 → 普攻第3段 → 重擊 → 普攻第2段 → 普攻第3段 → 閃避 → 居合 → 連按兩次技能 → 居合3次 → 回路重擊 → 第二段大招。",
    "回到開頭，變奏換琳奈。",
    "Q 重擊 R1 3A 閃 3A 處決 a3 重擊 a2 a3 閃 居合 2E 3居合 回路重擊 R2",
    true
   ]
  ],
  "tip": "啟動先預放維里奈大招，循環改在聲骸後放。緋雪第一段居合後再按兩次技能。",
  "chapters": [],
  "cf": {
   "id": "BV1qSRkBHEpg",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    49,
    120
   ],
   "partner": false
  }
 },
 {
  "members": [
   "西格莉卡",
   "洛瑟菈",
   "守岸人"
  ],
  "title": "西洛守 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "西格莉卡",
    "聲骸 → 大招 → 技能 → 普攻2下 → 強化普攻。",
    "直接切守岸人。",
    "Q R E 2A 強化A",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 技能 → 普攻3下 → 重擊 → 閃避 → 普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換洛瑟菈。",
    "3A E 3A 重擊 閃 3A 重擊 Q R",
    true
   ],
   [
    "洛瑟菈",
    "完美技能 → 大招 → 長按普攻 → 聲骸。",
    "變奏換西格莉卡。",
    "完美E R 長按A Q",
    true
   ],
   [
    "西格莉卡",
    "重擊 → 閃避 → 普攻4下 → 強化普攻 → 重擊 → 長按技能 → （可選 普攻 → 處決） → 大招 → 技能 → 普攻2下 → 強化普攻。",
    "回到開頭，變奏換守岸人。",
    "重擊 閃 4A 強化A 重擊 長按E (A 處決) R E 2A 強化A",
    true
   ]
  ],
  "loop": [
   [
    "守岸人",
    "普攻3下 → 技能 → 普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換洛瑟菈。",
    "3A E 3A 重擊 Q R",
    true
   ],
   [
    "洛瑟菈",
    "完美技能 → 大招 → 長按普攻 → 聲骸。",
    "變奏換西格莉卡。",
    "完美E R 長按A Q",
    true
   ],
   [
    "西格莉卡",
    "（可選 聲骸） → 重擊 → 閃避 → 普攻4下 → 強化普攻 → 重擊 → 長按技能 → （可選 普攻 → 處決） → 大招 → 技能 → 普攻2下 → 強化普攻。",
    "回到開頭，變奏換守岸人。",
    "(Q) 重擊 閃 4A 強化A 重擊 長按E (A 處決) R E 2A 強化A",
    true
   ]
  ],
  "tip": "第一輪先用西格莉卡熱身，守岸人多一組重擊和閃避。循環直接由守岸人開始。",
  "chapters": [],
  "cf": {
   "id": "BV1WEJn6JEyU",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    66,
    164
   ],
   "partner": false
  }
 },
 {
  "members": [
   "西格莉卡",
   "仇遠",
   "弗洛洛"
  ],
  "title": "西仇弗 · 27.5 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "西格莉卡",
    "聲骸。",
    "直接切弗洛洛。",
    "Q",
    false
   ],
   [
    "弗洛洛",
    "普攻第3段 → 閃避 → 強化普攻 → 聲骸。",
    "直接切仇遠。",
    "a3 閃 強化A Q",
    false
   ],
   [
    "仇遠",
    "大招 → 技能。",
    "直接切弗洛洛。",
    "R E",
    false
   ],
   [
    "弗洛洛",
    "普攻3下 → 閃避 → 強化普攻 → 技能 → （可選 閃避） → 強化普攻 → 回路重擊 → 大招。",
    "變奏換仇遠。",
    "3A 閃 強化A E (閃) 強化A 回路重擊 R",
    true
   ],
   [
    "仇遠",
    "普攻2下 → 回路重擊×3 → 聲骸。",
    "變奏換西格莉卡。",
    "2A 回路重擊×3 Q",
    true
   ],
   [
    "西格莉卡",
    "大招 → 技能 → 普攻2下 → 強化普攻 → 回路重擊 → 處決 → 普攻4下 → 強化普攻 → 回路重擊 → 回路技能（可選 長按）。",
    "回到開頭，變奏換弗洛洛。",
    "R E 2A 強化A 回路重擊 處決 4A 強化A 回路重擊 回路E(長按)",
    true
   ]
  ],
  "loop": [
   [
    "弗洛洛",
    "普攻第3段 → 閃避 → 強化普攻 → 聲骸。",
    "直接切仇遠。",
    "a3 閃 強化A Q",
    false
   ],
   [
    "仇遠",
    "大招 → 技能。",
    "直接切弗洛洛。",
    "R E",
    false
   ],
   [
    "弗洛洛",
    "普攻3下 → 閃避 → 強化普攻 → 技能 → （可選 閃避） → 強化普攻 → 回路重擊 → 大招。",
    "變奏換仇遠。",
    "3A 閃 強化A E (閃) 強化A 回路重擊 R",
    true
   ],
   [
    "仇遠",
    "普攻2下 → 回路重擊×3 → 聲骸。",
    "變奏換西格莉卡。",
    "2A 回路重擊×3 Q",
    true
   ],
   [
    "西格莉卡",
    "大招 → 技能 → 普攻2下 → 強化普攻 → 回路重擊 → 處決 → 普攻4下 → 強化普攻 → 回路重擊 → 回路技能（可選 長按）。",
    "回到開頭，變奏換弗洛洛。",
    "R E 2A 強化A 回路重擊 處決 4A 強化A 回路重擊 回路E(長按)",
    true
   ]
  ],
  "tip": "切人 5 次 · 難度 一般 · 共鳴效率 西 150% 仇 125%～130% 弗 100%",
  "chapters": [],
  "cf": {
   "id": "BV12SwCzREnA",
   "kind": "循環",
   "seconds": 27.5,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "陸·赫斯",
   "琳奈",
   "莫寧"
  ],
  "title": "陸琳莫 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "琳奈",
    "技能。",
    "直接切莫寧。",
    "E",
    false
   ],
   [
    "莫寧",
    "普攻3下 → 重擊 → 大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換琳奈。",
    "3A 重擊 R E 長按A Q",
    true
   ],
   [
    "琳奈",
    "大招 → 蓄力重擊 → 聲骸 → 跳三次 → 強下落攻擊。",
    "變奏換陸·赫斯。",
    "R 蓄力重擊 Q 跳×3 強下落A",
    true
   ],
   [
    "陸·赫斯",
    "普攻2下 → 強化技能 → 強化普攻 → 普攻3下 → 處決 → 強化技能 → 強化普攻 → 普攻3下 → 強化技能 → 強下落攻擊 → 大招 → 技能。",
    "回到開頭，變奏換莫寧。",
    "2A 強化E 強化A 3A 處決 強化E 強化A 3A 強化E 強下落A R E",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換琳奈。",
    "R E 長按A Q",
    true
   ],
   [
    "琳奈",
    "技能 → 大招 → 蓄力重擊 → 聲骸 → 跳三次 → 強下落攻擊。",
    "變奏換陸·赫斯。",
    "E R 蓄力重擊 Q 跳×3 強下落A",
    true
   ],
   [
    "陸·赫斯",
    "普攻2下 → 強化技能 → 強化普攻 → 普攻3下 → 處決 → 強化技能 → 強化普攻 → 普攻3下 → 強化技能 → 強下落攻擊 → 大招 → 技能。",
    "回到開頭，變奏換莫寧。",
    "2A 強化E 強化A 3A 處決 強化E 強化A 3A 強化E 強下落A R E",
    true
   ]
  ],
  "tip": "切人 3 次 · 難度 不能再簡單 · 共鳴效率 陸 125%～130% 琳 125%～130% 莫 ≥240%",
  "chapters": [],
  "cf": {
   "id": "BV1BbA6ziEW2",
   "kind": "循環",
   "seconds": 25,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "陸·赫斯",
   "琳奈",
   "守岸人"
  ],
  "title": "陸琳守 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "琳奈",
    "技能。",
    "直接切守岸人。",
    "E",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 技能 → 普攻3下 → 重擊 → 閃避 → 普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換琳奈。",
    "3A E 3A 重擊 閃 3A 重擊 Q R",
    true
   ],
   [
    "琳奈",
    "大招 → 蓄力重擊 → 聲骸 → 跳三次 → 強下落攻擊。",
    "變奏換陸·赫斯。",
    "R 蓄力重擊 Q 跳×3 強下落A",
    true
   ],
   [
    "陸·赫斯",
    "普攻2下 → 強化技能 → 強化普攻 → 普攻3下 → 強化技能 → 強化普攻 → 普攻3下 → 強化技能 → 強下落攻擊 → 大招 → 普攻 → 處決 → 技能。",
    "回到開頭，變奏換守岸人。",
    "2A 強化E 強化A 3A 強化E 強化A 3A 強化E 強下落A R A 處決 E",
    true
   ]
  ],
  "loop": [
   [
    "守岸人",
    "普攻3下 → 技能。",
    "直接切琳奈。",
    "3A E",
    false
   ],
   [
    "琳奈",
    "技能。",
    "直接切陸·赫斯。",
    "E",
    false
   ],
   [
    "陸·赫斯",
    "技能/聲骸。",
    "直接切守岸人。",
    "E/Q",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換琳奈。",
    "3A 重擊 Q R",
    true
   ],
   [
    "琳奈",
    "大招 → 蓄力重擊 → 聲骸 → 跳三次 → 強下落攻擊。",
    "變奏換陸·赫斯。",
    "R 蓄力重擊 Q 跳×3 強下落A",
    true
   ],
   [
    "陸·赫斯",
    "普攻2下 → 強化技能 → 強化普攻 → 普攻3下 → 強化技能 → 強化普攻 → 普攻3下 → 強化技能 → 強下落攻擊 → 大招 → 普攻 → 處決 → 技能。",
    "回到開頭，變奏換守岸人。",
    "2A 強化E 強化A 3A 強化E 強化A 3A 強化E 強下落A R A 處決 E",
    true
   ]
  ],
  "tip": "切人 6 次 · 難度 一般 · 共鳴效率 陸 125%～130%，另兩項圖上標為「散 125%～130%」「莫 ≥240%」，應是沿用其他隊伍的標籤",
  "chapters": [],
  "cf": {
   "id": "BV1gkASzUEAc",
   "kind": "循環",
   "seconds": 25,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "弗洛洛",
   "坎特蕾拉",
   "卜靈"
  ],
  "title": "弗坎卜 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "弗洛洛",
    "技能 → 聲骸 → 強化普攻 → 閃避 → 普攻3下 → 閃避 → 強化普攻 → 閃避 → 普攻3下 → 閃避 → 強化普攻 → 回路重擊 → 大招。",
    "變奏換卜靈。",
    "E Q 強化A 閃 3A 閃 強化A 閃 3A 閃 強化A 回路重擊 R",
    true
   ],
   [
    "卜靈",
    "跳 → 普攻下落 → 技能 → 普攻第4段 → 回路重擊兩次 → 聲骸 → 大招。",
    "變奏換坎特蕾拉。",
    "跳 A下落 E a4 回路重擊×2 Q R",
    true
   ],
   [
    "坎特蕾拉",
    "技能 → 大招 → 重擊 → 強化技能 → 聲骸 → 閃避 → 普攻3下 → 回路技能。",
    "回到開頭，變奏換弗洛洛。",
    "E R 重擊 強化E Q 閃 3A 回路E",
    true
   ]
  ],
  "loop": [
   [
    "弗洛洛",
    "普攻第3段 → 閃避 → 強化普攻 → 閃避 → 技能 → 聲骸 → 強化普攻 → 閃避 → 普攻3下 → 閃避 → 強化普攻 → 閃避 → 普攻3下 → 閃避 → 強化普攻 → 回路重擊 → 大招。",
    "變奏換卜靈。",
    "a3 閃 強化A 閃 E Q 強化A 閃 3A 閃 強化A 閃 3A 閃 強化A 回路重擊 R",
    true
   ],
   [
    "卜靈",
    "跳 → 普攻下落 → 技能 → 普攻第4段 → 回路重擊兩次 → 聲骸 → 大招。",
    "變奏換坎特蕾拉。",
    "跳 A下落 E a4 回路重擊×2 Q R",
    true
   ],
   [
    "坎特蕾拉",
    "技能 → 大招 → 重擊 → 強化技能 → 聲骸 → 閃避 → 普攻3下 → 回路技能。",
    "回到開頭，變奏換弗洛洛。",
    "E R 重擊 強化E Q 閃 3A 回路E",
    true
   ]
  ],
  "tip": "切人 3 次 · 難度 簡單 · 共鳴效率 弗 100% 坎 130%～135% 卜 180%（2 鏈）～210%",
  "chapters": [],
  "cf": {
   "id": "BV14MmuBREVn",
   "kind": "循環",
   "seconds": 25,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "弗洛洛",
   "坎特蕾拉",
   "維里奈"
  ],
  "title": "弗坎維 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "弗洛洛",
    "技能 → 技能。",
    "直接切維里奈。",
    "E E",
    false
   ],
   [
    "維里奈",
    "普攻3下 → 技能 → 聲骸 → 大招 → 打滿協奏。",
    "變奏換坎特蕾拉。",
    "3A E Q R 打滿協奏",
    true
   ],
   [
    "坎特蕾拉",
    "技能 → 聲骸 → 閃避 → 大招 → 長按普攻 → 打滿協奏。",
    "變奏換弗洛洛。",
    "E Q 閃 R 長按A 打滿協奏",
    true
   ],
   [
    "弗洛洛",
    "普攻第3段 → 閃避 → 強化普攻 → 技能 → 聲骸 → 強化普攻 → 閃避 → 普攻3下 → 閃避 → 強化普攻 → 回路重擊 → 大招。",
    "變奏換坎特蕾拉。",
    "a3 閃 強化A E Q 強化A 閃 3A 閃 強化A 回路重擊 R",
    true
   ],
   [
    "坎特蕾拉",
    "變奏入場，不出招。",
    "回到開頭，直接切維里奈。",
    "只接變奏",
    false
   ]
  ],
  "loop": [
   [
    "維里奈",
    "普攻3下 → 技能 → 聲骸 → 大招 → 打滿協奏。",
    "變奏換坎特蕾拉。",
    "3A E Q R 打滿協奏",
    true
   ],
   [
    "坎特蕾拉",
    "技能 → 聲骸 → 閃避 → 大招 → 長按普攻 → 打滿協奏。",
    "變奏換弗洛洛。",
    "E Q 閃 R 長按A 打滿協奏",
    true
   ],
   [
    "弗洛洛",
    "普攻第3段 → 閃避 → 強化普攻 → 技能 → 聲骸 → 強化普攻 → 閃避 → 普攻3下 → 閃避 → 強化普攻 → 回路重擊 → 大招。",
    "變奏換坎特蕾拉。",
    "a3 閃 強化A E Q 強化A 閃 3A 閃 強化A 回路重擊 R",
    true
   ],
   [
    "坎特蕾拉",
    "變奏入場，不出招。",
    "回到開頭，直接切維里奈。",
    "只接變奏",
    false
   ]
  ],
  "tip": "本片為較早的流程圖格式，只標各角色連招與換人順序 · 弗洛洛把變奏交給坎特蕾拉後，坎特蕾拉直接切回維里奈",
  "chapters": [],
  "cf": {
   "id": "BV1chbDzKE3R",
   "kind": "循環",
   "seconds": 25,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "弗洛洛",
   "坎特蕾拉",
   "洛可可"
  ],
  "title": "弗坎洛 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "弗洛洛",
    "技能 → 技能。",
    "直接切洛可可。",
    "E E",
    false
   ],
   [
    "洛可可",
    "大招 → 技能。",
    "直接切弗洛洛。",
    "R E",
    false
   ],
   [
    "弗洛洛",
    "普攻3下 → 聲骸 → 強化普攻 → 閃避 → 普攻3下 → 閃避 → 強化普攻 → 回路重擊 → 大招。",
    "變奏換洛可可。",
    "3A Q 強化A 閃 3A 閃 強化A 回路重擊 R",
    true
   ],
   [
    "洛可可",
    "普攻 → 技能 → 3下砸 → 聲骸。",
    "變奏換坎特蕾拉。",
    "A E 3下砸 Q",
    true
   ],
   [
    "坎特蕾拉",
    "普攻 → 技能 → 聲骸 → 閃避 → 大招 → 長按普攻 → 普攻3下 → 回路技能 → 強化技能。",
    "回到開頭，變奏換弗洛洛。",
    "A E Q 閃 R 長按A 3A 回路E 強化E",
    true
   ]
  ],
  "loop": [
   [
    "弗洛洛",
    "普攻第3段 → 閃避 → 技能 → 聲骸 → 強化普攻 → 閃避 → 普攻3下 → 閃避 → 強化普攻 → 回路重擊 → 大招。",
    "變奏換洛可可。",
    "a3 閃 E Q 強化A 閃 3A 閃 強化A 回路重擊 R",
    true
   ],
   [
    "洛可可",
    "普攻 → 大招 → 技能 → 3下砸 → 聲骸。",
    "變奏換坎特蕾拉。",
    "A R E 3下砸 Q",
    true
   ],
   [
    "坎特蕾拉",
    "技能 → 聲骸 → 閃避 → 大招 → 長按普攻 → 普攻3下 → 回路技能 → 強化技能。",
    "回到開頭，變奏換弗洛洛。",
    "E Q 閃 R 長按A 3A 回路E 強化E",
    true
   ]
  ],
  "tip": "本片為較早的流程圖格式，只標各角色連招與換人順序",
  "chapters": [],
  "cf": {
   "id": "BV1fFbCzVEGS",
   "kind": "循環",
   "seconds": 25,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "千咲",
   "琳奈",
   "莫寧"
  ],
  "title": "千琳莫 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "琳奈",
    "技能。",
    "直接切莫寧。",
    "E",
    false
   ],
   [
    "莫寧",
    "普攻3下 → 重擊 → 大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換琳奈。",
    "3A 重擊 R E 長按A Q",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻第5段。",
    "直接切琳奈。",
    "E a3 a4 a5",
    false
   ],
   [
    "琳奈",
    "大招 → 普攻·蓄力 → 聲骸 → 跳躍攻擊×3 → 回路·下落攻擊 → 技能。",
    "變奏換千咲。",
    "R 普攻·蓄力 Q 跳躍攻擊×3 回路·下落攻擊 E",
    true
   ],
   [
    "千咲",
    "普攻第2段 → 處決 → 強化技能 → 長按電鋸普攻第2段 → 聲骸 → 大招 → 長按普攻第2段 → 普攻第3段 → 電打出電鋸終結技結。",
    "回到開頭，變奏換莫寧。",
    "a2 處決 強化E 長按電鋸a2 Q R 長按a2 a3 電鋸終結",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換琳奈。",
    "R E 長按A Q",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻第5段。",
    "直接切琳奈。",
    "E a3 a4 a5",
    false
   ],
   [
    "琳奈",
    "大招 → 普攻·蓄力 → 聲骸 → 跳躍攻擊×3 → 回路·下落攻擊 → 技能。",
    "變奏換千咲。",
    "R 普攻·蓄力 Q 跳躍攻擊×3 回路·下落攻擊 E",
    true
   ],
   [
    "千咲",
    "普攻第2段 → 處決 → 強化技能 → 長按電鋸普攻第2段 → 聲骸 → 大招 → 長按普攻第2段 → 普攻第3段 → 電打出電鋸終結技結。",
    "回到開頭，變奏換莫寧。",
    "a2 處決 強化E 長按電鋸a2 Q R 長按a2 a3 電鋸終結",
    true
   ]
  ],
  "tip": "切人 5 次 · 難度 一般 · 共鳴效率 千 125%～130% 琳 125%～130% 莫 260% 以上 · 琳奈使用震諧模式 · 處決在千咲輸出時打",
  "chapters": [],
  "cf": {
   "id": "BV1LSrZB8Eyk",
   "kind": "循環",
   "seconds": 25,
   "model": "琳奈震諧",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "千咲",
   "琳奈",
   "守岸人"
  ],
  "title": "千琳守 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "琳奈",
    "技能。",
    "直接切守岸人。",
    "E",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 技能 → 普攻3下 → 重擊 → 閃避 → 普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換琳奈。",
    "3A E 3A 重擊 閃 3A 重擊 Q R",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻第5段。",
    "直接切琳奈。",
    "E a3 a4 a5",
    false
   ],
   [
    "琳奈",
    "大招 → 普攻·蓄力 → 聲骸 → 跳 → 重擊 → 跳×2 → 回路下落攻擊。",
    "變奏換千咲。",
    "R 普攻·蓄力 Q 跳 重擊 跳×2 回路下落攻擊",
    true
   ],
   [
    "千咲",
    "普攻第2段 → 強化技能 → 長按電鋸普攻第2段 → 聲骸 → 大招 → 長按普攻第2段 → 普攻第3段 → 電打出電鋸終結技結。",
    "回到開頭，變奏換守岸人。",
    "a2 強化E 長按電鋸a2 Q R 長按a2 a3 電鋸終結",
    true
   ]
  ],
  "loop": [
   [
    "守岸人",
    "普攻3下 → 技能 → 普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換琳奈。",
    "3A E 3A 重擊 Q R",
    true
   ],
   [
    "琳奈",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "技能 → 普攻第3段 → 普攻第4段 → 普攻第5段。",
    "直接切琳奈。",
    "E a3 a4 a5",
    false
   ],
   [
    "琳奈",
    "大招 → 普攻·蓄力 → 聲骸 → 跳 → 重擊 → 跳×2 → 回路下落攻擊。",
    "變奏換千咲。",
    "R 普攻·蓄力 Q 跳 重擊 跳×2 回路下落攻擊",
    true
   ],
   [
    "千咲",
    "普攻第2段 → 強化技能 → 長按電鋸普攻第2段 → 聲骸 → 大招 → 長按普攻第2段 → 普攻第3段 → 電打出電鋸終結技結。",
    "回到開頭，變奏換守岸人。",
    "a2 強化E 長按電鋸a2 Q R 長按a2 a3 電鋸終結",
    true
   ]
  ],
  "tip": "切人 5 次 · 難度 一般 · 共鳴效率 千 125%～130% 琳 125%～130% 守 240% 以上 · 琳奈使用震諧模式 · 處決時機沒有硬性要求，滿了即可釋放",
  "chapters": [],
  "cf": {
   "id": "BV1FwBDBBE3s",
   "kind": "循環",
   "seconds": 25,
   "model": "琳奈震諧",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "嘉貝莉娜",
   "露帕",
   "莫寧"
  ],
  "title": "嘉露莫 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "嘉貝莉娜",
    "重擊 → 普攻3下。",
    "直接切莫寧。",
    "重擊 3A",
    false
   ],
   [
    "莫寧",
    "普攻3下 → 重擊 → 大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換露帕。",
    "3A 重擊 R E 長按A Q",
    true
   ],
   [
    "露帕",
    "大招 → 普攻升空 → 聲骸 → 普攻3下 → 落地再普攻。",
    "直接切嘉貝莉娜。",
    "R A升空 Q 3A 落地再A",
    false
   ],
   [
    "嘉貝莉娜",
    "重擊 → 普攻3下。",
    "直接切露帕。",
    "重擊 3A",
    false
   ],
   [
    "露帕",
    "強化技能。",
    "變奏換嘉貝莉娜。",
    "強E",
    true
   ],
   [
    "嘉貝莉娜",
    "聲骸 → 處決 → 強化技能 → 聲骸 → 大招 → 普攻4下踢 → 閃避 → 普攻3下踢 → 閃避 → 普攻第3段展翅 → 重擊 → 普攻3下。",
    "回到開頭，變奏換莫寧。",
    "Q 處決 強E Q R 4A踢 閃 3A踢 閃 a3展翅 重擊 3A",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "大招 → 技能 → 長按普攻 → 聲骸。",
    "變奏換露帕。",
    "R E 長按A Q",
    true
   ],
   [
    "露帕",
    "大招 → 普攻升空 → 聲骸 → 普攻3下 → 落地再普攻。",
    "直接切嘉貝莉娜。",
    "R A升空 Q 3A 落地再A",
    false
   ],
   [
    "嘉貝莉娜",
    "重擊 → 普攻3下。",
    "直接切露帕。",
    "重擊 3A",
    false
   ],
   [
    "露帕",
    "強化技能。",
    "變奏換嘉貝莉娜。",
    "強E",
    true
   ],
   [
    "嘉貝莉娜",
    "聲骸 → 處決 → 強化技能 → 大招 → 普攻4下踢 → 閃避 → 普攻3下踢 → 閃避 → 普攻第3段展翅 → 重擊 → 普攻3下。",
    "回到開頭，變奏換莫寧。",
    "Q 處決 強E R 4A踢 閃 3A踢 閃 a3展翅 重擊 3A",
    true
   ]
  ],
  "tip": "露帕升空後放聲骸，空中打三下，落地再按普攻。嘉貝莉娜開場強化技能後多放一次聲骸。實戰欄的第二次聲骸在片尾圖省略。",
  "chapters": [],
  "cf": {
   "id": "BV1aCAhzNEfu",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    65,
    88,
    128,
    150
   ],
   "partner": false
  }
 },
 {
  "members": [
   "嘉貝莉娜",
   "露帕",
   "守岸人"
  ],
  "title": "嘉露守 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "嘉貝莉娜",
    "重擊普攻3下。",
    "直接切守岸人。",
    "重擊3A",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 技能。",
    "直接切嘉貝莉娜。",
    "3A E",
    false
   ],
   [
    "嘉貝莉娜",
    "普攻第3段 → 普攻第4段。",
    "直接切露帕。",
    "a3 a4",
    false
   ],
   [
    "露帕",
    "大招 → 普攻升空 → 空中普攻3下 → 普攻。",
    "直接切守岸人。",
    "R A升空 空中3A A",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 重擊 → 閃避 → 普攻3下 → 重擊 → 聲骸 → 大招 → 普攻。",
    "變奏換露帕。",
    "3A 重擊 閃 3A 重擊 Q R A",
    true
   ],
   [
    "露帕",
    "聲骸 → 強化技能。",
    "直接切守岸人。",
    "Q 強化E",
    false
   ],
   [
    "守岸人",
    "普攻第2段 → 普攻第3段。",
    "直接切露帕。",
    "a2 a3",
    false
   ],
   [
    "露帕",
    "直接交棒。",
    "變奏換嘉貝莉娜。",
    "直接交棒",
    true
   ],
   [
    "嘉貝莉娜",
    "聲骸 → 重擊普攻2下 → 強化技能 → 大招 → 普攻4下踢 → 閃避 → 普攻3下踢 → 閃避 → 普攻第3段展翅 → 處決 → 重擊普攻3下。",
    "回到開頭，變奏換露帕。",
    "Q 重擊2A 強化E R 4A踢 閃 3A踢 閃 a3展翅 處決 重擊3A",
    true
   ]
  ],
  "loop": [
   [
    "露帕",
    "大招 → 普攻升空。",
    "直接切守岸人。",
    "R A升空",
    false
   ],
   [
    "守岸人",
    "普攻落地 → 技能。",
    "直接切露帕。",
    "A落地 E",
    false
   ],
   [
    "露帕",
    "空中普攻3下 → 普攻。",
    "直接切守岸人。",
    "空中3A A",
    false
   ],
   [
    "守岸人",
    "普攻3下 → （可選 重擊） → 閃避 → 普攻3下 → 重擊 → 聲骸 → 大招 → 普攻。",
    "變奏換嘉貝莉娜。",
    "3A (重擊) 閃 3A 重擊 Q R A",
    true
   ],
   [
    "嘉貝莉娜",
    "重擊普攻3下。",
    "直接切露帕。",
    "重擊3A",
    false
   ],
   [
    "露帕",
    "強化技能 → 聲骸。",
    "直接切守岸人。",
    "強化E Q",
    false
   ],
   [
    "守岸人",
    "普攻第2段 → 普攻第3段。",
    "直接切露帕。",
    "a2 a3",
    false
   ],
   [
    "露帕",
    "直接交棒。",
    "變奏換嘉貝莉娜。",
    "直接交棒",
    true
   ],
   [
    "嘉貝莉娜",
    "聲骸 → 重擊普攻2下 → 強化技能 → 大招 → 普攻4下踢 → 閃避 → 普攻3下踢 → 閃避 → 普攻第3段展翅 → 處決 → 重擊普攻3下。",
    "回到開頭，變奏換露帕。",
    "Q 重擊2A 強化E R 4A踢 閃 3A踢 閃 a3展翅 處決 重擊3A",
    true
   ]
  ],
  "tip": "切人 9 次 · 難度 一般 · 共鳴效率 嘉 120% 露 125% 守 ≥240%",
  "chapters": [],
  "cf": {
   "id": "BV1WCf8BrEde",
   "kind": "循環",
   "seconds": 25,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "嘉貝莉娜",
   "仇遠",
   "守岸人"
  ],
  "title": "嘉仇守 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "嘉貝莉娜",
    "重擊 → 普攻3下。",
    "直接切守岸人。",
    "重擊 3A",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 技能。",
    "直接切嘉貝莉娜。",
    "3A E",
    false
   ],
   [
    "嘉貝莉娜",
    "普攻第3段 → 普攻第4段。",
    "直接切仇遠。",
    "a3 a4",
    false
   ],
   [
    "仇遠",
    "技能。",
    "直接切守岸人。",
    "E",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 重擊 → 閃避 → 普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換仇遠。",
    "3A 重擊 閃 3A 重擊 Q R",
    true
   ],
   [
    "仇遠",
    "大招 → 普攻2下 → 重擊 → 聲骸。",
    "變奏換嘉貝莉娜。",
    "R 2A 重擊 Q",
    true
   ],
   [
    "嘉貝莉娜",
    "聲骸 → 重擊 → 普攻2下 → 強化技能 → 大招 → 普攻4下踢 → 閃避 → 普攻3下踢 → 閃避 → 普攻第3段展翅 → 處決 → 重擊 → 普攻3下。",
    "回到開頭，變奏換守岸人。",
    "Q 重擊 2A 強E R 4A踢 閃 3A踢 閃 a3展翅 處決 重擊 3A",
    true
   ]
  ],
  "loop": [
   [
    "守岸人",
    "技能。",
    "直接切嘉貝莉娜。",
    "E",
    false
   ],
   [
    "嘉貝莉娜",
    "普攻第3段 → 普攻第4段。",
    "直接切仇遠。",
    "a3 a4",
    false
   ],
   [
    "仇遠",
    "技能。",
    "直接切守岸人。",
    "E",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 閃避 → 普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換仇遠。",
    "3A 閃 3A 重擊 Q R",
    true
   ],
   [
    "仇遠",
    "大招 → 普攻2下 → 重擊 → 聲骸。",
    "變奏換嘉貝莉娜。",
    "R 2A 重擊 Q",
    true
   ],
   [
    "嘉貝莉娜",
    "聲骸 → 重擊 → 普攻2下 → 強化技能 → 大招 → 普攻4下踢 → 閃避 → 普攻3下踢 → 閃避 → 普攻第3段展翅 → 處決 → 重擊 → 普攻3下。",
    "回到開頭，變奏換守岸人。",
    "Q 重擊 2A 強E R 4A踢 閃 3A踢 閃 a3展翅 處決 重擊 3A",
    true
   ]
  ],
  "tip": "守岸人開場先打三下再放技能。循環從技能開始，第一次閃避前也省掉重擊。",
  "chapters": [],
  "cf": {
   "id": "BV1q7f8BbED4",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    77,
    103,
    133,
    151
   ],
   "partner": false
  }
 },
 {
  "members": [
   "長離",
   "布蘭特",
   "露帕"
  ],
  "title": "長布露 · 26 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "長離",
    "技能。",
    "直接切露帕。",
    "E",
    false
   ],
   [
    "露帕",
    "技能 → 大招 → 普攻升空。",
    "直接切長離。",
    "E R A升空",
    false
   ],
   [
    "長離",
    "大招 → 回路重擊。",
    "直接切露帕。",
    "R 回路重擊",
    false
   ],
   [
    "露帕",
    "空中普攻3下。",
    "直接切長離。",
    "空3A",
    false
   ],
   [
    "長離",
    "普攻 → 技能。",
    "直接切露帕。",
    "A E",
    false
   ],
   [
    "露帕",
    "普攻 → 回路技能 → 聲骸。",
    "直接切長離。",
    "A 回路E Q",
    false
   ],
   [
    "長離",
    "普攻。",
    "直接切露帕。",
    "A",
    false
   ],
   [
    "露帕",
    "等回路命中。",
    "變奏換布蘭特。",
    "等回路命中",
    true
   ],
   [
    "布蘭特",
    "大招 → 長按普攻第2段 → 普攻第3段 → 普攻第3段 → 船錨命中。",
    "變奏換長離。",
    "R 長按a2 a3 a3 船錨命中",
    true
   ],
   [
    "長離",
    "普攻 → 聲骸 → 閃避 → 技能 → 普攻 → 重擊 → 大招 → 重擊。",
    "回到開頭，變奏換露帕。",
    "A Q 閃 E A 重擊 R 重擊",
    true
   ]
  ],
  "loop": [
   [
    "露帕",
    "大招 → 普攻升空 → 空中普攻3下。",
    "直接切長離。",
    "R A升空 空3A",
    false
   ],
   [
    "長離",
    "技能 → 普攻。",
    "直接切露帕。",
    "E A",
    false
   ],
   [
    "露帕",
    "普攻 → 回路技能 → 聲骸。",
    "直接切長離。",
    "A 回路E Q",
    false
   ],
   [
    "長離",
    "普攻3下 → 閃避 → 普攻。",
    "直接切露帕。",
    "3A 閃 A",
    false
   ],
   [
    "露帕",
    "普攻。",
    "變奏換布蘭特。",
    "A",
    true
   ],
   [
    "布蘭特",
    "大招 → 長按普攻第2段 → 普攻第3段 → 普攻第3段 → 船錨命中。",
    "變奏換長離。",
    "R 長按a2 a3 a3 船錨命中",
    true
   ],
   [
    "長離",
    "普攻 → 聲骸 → 閃避 → 技能 → 普攻 → 重擊 → 大招 → 重擊。",
    "回到開頭，變奏換露帕。",
    "A Q 閃 E A 重擊 R 重擊",
    true
   ]
  ],
  "tip": "露帕升空後在第三下切長離。開場長離先普攻再放技能，循環順序相反。布蘭特等船錨打中才切長離。",
  "chapters": [],
  "cf": {
   "id": "BV1rZGEzzE48",
   "kind": "輪椅",
   "seconds": 26,
   "model": "",
   "time": [
    104,
    117,
    129,
    138,
    148,
    162,
    166,
    179
   ],
   "partner": false
  }
 },
 {
  "members": [
   "秧秧·玄翎",
   "莫特斐",
   "千咲"
  ],
  "title": "秧莫千 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "秧秧·玄翎",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "技能 → 大招 → 普攻。",
    "直接切莫特斐。",
    "E R A",
    false
   ],
   [
    "莫特斐",
    "普攻第4段。",
    "直接切千咲。",
    "a4",
    false
   ],
   [
    "千咲",
    "普攻2下 → 跳起普攻 → 強化技能。",
    "直接切莫特斐。",
    "2A 跳A 強E",
    false
   ],
   [
    "莫特斐",
    "普攻第4段。",
    "直接切千咲。",
    "a4",
    false
   ],
   [
    "千咲",
    "長按普攻第2段。",
    "直接切莫特斐。",
    "長按a2",
    false
   ],
   [
    "莫特斐",
    "普攻第4段。",
    "直接切千咲。",
    "a4",
    false
   ],
   [
    "千咲",
    "長按普攻第3段 → 打出電鋸終結技。",
    "變奏換秧秧·玄翎。",
    "長按a3 鋸終",
    true
   ],
   [
    "秧秧·玄翎",
    "變奏入場，不出招。",
    "直接切莫特斐。",
    "只接變奏",
    false
   ],
   [
    "莫特斐",
    "普攻第4段 → 強化技能 → 大招 → 技能 → 聲骸。",
    "變奏換秧秧·玄翎。",
    "a4 強E R E Q",
    true
   ],
   [
    "秧秧·玄翎",
    "聲骸 → 重擊羽 → 下落攻擊 → 大招 → 派生普攻3下 → （可選 處決） → 強化技能 → 移動 → 技能 → 重擊羽 → 普攻 → 普攻3下。",
    "回到開頭，變奏換千咲。",
    "Q 重擊羽 下落A R 派生3A (處決) 強E 移動 E 重擊羽 A 3A",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻。",
    "直接切莫特斐。",
    "E A",
    false
   ],
   [
    "莫特斐",
    "普攻第4段。",
    "直接切千咲。",
    "a4",
    false
   ],
   [
    "千咲",
    "普攻 → 聲骸 → 大招 → 強化技能。",
    "直接切莫特斐。",
    "A Q R 強E",
    false
   ],
   [
    "莫特斐",
    "普攻第4段。",
    "直接切千咲。",
    "a4",
    false
   ],
   [
    "千咲",
    "長按普攻第2段。",
    "直接切莫特斐。",
    "長按a2",
    false
   ],
   [
    "莫特斐",
    "普攻第4段。",
    "直接切千咲。",
    "a4",
    false
   ],
   [
    "千咲",
    "長按普攻第3段 → 打出電鋸終結技。",
    "變奏換秧秧·玄翎。",
    "長按a3 鋸終",
    true
   ],
   [
    "秧秧·玄翎",
    "變奏入場，不出招。",
    "直接切莫特斐。",
    "只接變奏",
    false
   ],
   [
    "莫特斐",
    "普攻第4段 → 強化技能 → 大招 → 技能 → 聲骸。",
    "變奏換秧秧·玄翎。",
    "a4 強E R E Q",
    true
   ],
   [
    "秧秧·玄翎",
    "聲骸 → 重擊羽 → 下落攻擊 → 大招 → 派生普攻3下 → （可選 處決） → 強化技能 → 移動 → 技能 → 重擊羽 → 普攻 → 普攻3下。",
    "回到開頭，變奏換千咲。",
    "Q 重擊羽 下落A R 派生3A (處決) 強E 移動 E 重擊羽 A 3A",
    true
   ]
  ],
  "tip": "莫特斐分三次穿插普攻。千咲第二、三段長按之間要切他一次。鋸終後玄翎接變奏再立刻切莫特斐，玄翎下次進場才開始雙羽。",
  "chapters": [],
  "cf": {
   "id": "BV1EsKF6mEcr",
   "kind": "輪椅",
   "seconds": 25,
   "model": "雙羽",
   "time": [
    26,
    149,
    118,
    149
   ],
   "partner": false
  }
 },
 {
  "members": [
   "秧秧·玄翎",
   "尤諾",
   "千咲"
  ],
  "title": "秧尤千 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "千咲",
    "跳起普攻 → 技能 → 普攻。",
    "直接切尤諾。",
    "跳A E A",
    false
   ],
   [
    "尤諾",
    "聲骸。",
    "直接切秧秧·玄翎。",
    "Q",
    false
   ],
   [
    "秧秧·玄翎",
    "普攻2下。",
    "直接切千咲。",
    "2A",
    false
   ],
   [
    "千咲",
    "普攻第4段普攻第5段 → 聲骸 → 大招 → 強化技能。",
    "直接切秧秧·玄翎。",
    "a4a5 Q R 強化E",
    false
   ],
   [
    "秧秧·玄翎",
    "普攻3下。",
    "直接切千咲。",
    "3A",
    false
   ],
   [
    "千咲",
    "長按普攻第2段。",
    "直接切秧秧·玄翎。",
    "長按a2",
    false
   ],
   [
    "秧秧·玄翎",
    "強化技能。",
    "直接切千咲。",
    "強化E",
    false
   ],
   [
    "千咲",
    "長按普攻第3段 → 打出電鋸終結技。",
    "變奏換尤諾。",
    "長按a3 鋸終",
    true
   ],
   [
    "尤諾",
    "技能 → 閃避 → 跳 → 大招 → 普攻2下 → 技能 → 普攻2下 → 技能 → 協奏重擊。",
    "變奏換秧秧·玄翎。",
    "E 閃 跳 R 2A E 2A E 協奏重擊",
    true
   ],
   [
    "秧秧·玄翎",
    "聲骸 → 重擊·羽 → 下落攻擊 → 派生普攻3下 → 大招 → 強化技能 → 重擊·蒼。",
    "回到開頭，變奏換千咲。",
    "Q 重擊·羽 下落A 派生3A R 強化E 重擊·蒼",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻。",
    "直接切尤諾。",
    "E A",
    false
   ],
   [
    "尤諾",
    "聲骸。",
    "直接切秧秧·玄翎。",
    "Q",
    false
   ],
   [
    "秧秧·玄翎",
    "普攻2下。",
    "直接切千咲。",
    "2A",
    false
   ],
   [
    "千咲",
    "普攻第4段普攻第5段 → 聲骸 → 大招 → 強化技能。",
    "直接切秧秧·玄翎。",
    "a4a5 Q R 強化E",
    false
   ],
   [
    "秧秧·玄翎",
    "普攻3下。",
    "直接切千咲。",
    "3A",
    false
   ],
   [
    "千咲",
    "點按普攻第2段。",
    "直接切秧秧·玄翎。",
    "點按a2",
    false
   ],
   [
    "秧秧·玄翎",
    "強化技能。",
    "直接切千咲。",
    "強化E",
    false
   ],
   [
    "千咲",
    "點按普攻第3段 → 打出電鋸終結技。",
    "變奏換尤諾。",
    "點按a3 鋸終",
    true
   ],
   [
    "尤諾",
    "技能 → 閃避 → 跳 → 大招 → 普攻2下 → 技能 → 普攻2下 → 技能 → 協奏重擊。",
    "變奏換秧秧·玄翎。",
    "E 閃 跳 R 2A E 2A E 協奏重擊",
    true
   ],
   [
    "秧秧·玄翎",
    "聲骸 → 重擊·羽 → 下落攻擊 → 派生普攻3下 → 大招 → 強化技能 → 重擊·蒼。",
    "回到開頭，變奏換千咲。",
    "Q 重擊·羽 下落A 派生3A R 強化E 重擊·蒼",
    true
   ]
  ],
  "tip": "切人 11 次／10 次 · 難度 一般 · 共鳴效率 秧 110%～115% 月 112%～117% 千 117%～122%",
  "chapters": [],
  "cf": {
   "id": "BV1hUNu6FE6W",
   "kind": "循環",
   "seconds": 25,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "秧秧·玄翎",
   "弗洛洛",
   "千咲"
  ],
  "title": "秧弗千 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "秧秧·玄翎",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "跳起普攻 → 技能 → 普攻。",
    "直接切弗洛洛。",
    "跳A E A",
    false
   ],
   [
    "弗洛洛",
    "普攻第2段 → 普攻第3段。",
    "直接切千咲。",
    "a2 a3",
    false
   ],
   [
    "千咲",
    "普攻第4段普攻第5段 → 聲骸 → 大招 → 強化技能。",
    "直接切弗洛洛。",
    "a4a5 Q R 強化E",
    false
   ],
   [
    "弗洛洛",
    "強化普攻 → 聲骸。",
    "直接切千咲。",
    "強化A Q",
    false
   ],
   [
    "千咲",
    "長按普攻第2段。",
    "直接切弗洛洛。",
    "長按a2",
    false
   ],
   [
    "弗洛洛",
    "普攻第2段 → 普攻第3段。",
    "直接切千咲。",
    "a2 a3",
    false
   ],
   [
    "千咲",
    "長按普攻第3段 → 打出電鋸終結技。",
    "變奏換秧秧·玄翎。",
    "長按a3 鋸終",
    true
   ],
   [
    "秧秧·玄翎",
    "變奏入場，不出招。",
    "直接切弗洛洛。",
    "只接變奏",
    false
   ],
   [
    "弗洛洛",
    "強化普攻 → 技能 → 強化普攻 → 回路重擊 → 大招。",
    "變奏換秧秧·玄翎。",
    "強化A E 強化A 回路重擊 R",
    true
   ],
   [
    "秧秧·玄翎",
    "聲骸 → 重擊·羽 → 下落攻擊 → 派生普攻3下 → 大招 → 強化技能 → 重擊·蒼。",
    "回到開頭，變奏換千咲。",
    "Q 重擊·羽 下落A 派生3A R 強化E 重擊·蒼",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻。",
    "直接切弗洛洛。",
    "E A",
    false
   ],
   [
    "弗洛洛",
    "直接切人。",
    "直接切秧秧·玄翎。",
    "直接切人",
    false
   ],
   [
    "秧秧·玄翎",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "普攻第4段 → 聲骸 → 大招 → 強化技能。",
    "直接切弗洛洛。",
    "a4 Q R 強化E",
    false
   ],
   [
    "弗洛洛",
    "普攻第2段 → 普攻第3段。",
    "直接切千咲。",
    "a2 a3",
    false
   ],
   [
    "千咲",
    "點按普攻第2段。",
    "直接切弗洛洛。",
    "點按a2",
    false
   ],
   [
    "弗洛洛",
    "強化普攻 → 聲骸。",
    "直接切千咲。",
    "強化A Q",
    false
   ],
   [
    "千咲",
    "點按普攻第3段 → 打出電鋸終結技。",
    "變奏換秧秧·玄翎。",
    "點按a3 鋸終",
    true
   ],
   [
    "秧秧·玄翎",
    "變奏入場，不出招。",
    "直接切弗洛洛。",
    "只接變奏",
    false
   ],
   [
    "弗洛洛",
    "普攻第2段 → 普攻第3段 → 強化普攻 → 技能 → 強化普攻 → 回路重擊 → 大招。",
    "變奏換秧秧·玄翎。",
    "a2 a3 強化A E 強化A 回路重擊 R",
    true
   ],
   [
    "秧秧·玄翎",
    "聲骸 → 重擊·羽 → 下落攻擊 → 派生普攻3下 → 大招 → 強化技能 → 重擊·蒼。",
    "回到開頭，變奏換千咲。",
    "Q 重擊·羽 下落A 派生3A R 強化E 重擊·蒼",
    true
   ]
  ],
  "tip": "切人 11 次／11 次 · 難度 有點難 · 共鳴效率 秧 110%～115% 弗 100% 千 120%～125%",
  "chapters": [],
  "cf": {
   "id": "BV1Z8NT6YEZh",
   "kind": "循環",
   "seconds": 25,
   "model": "",
   "time": [],
   "partner": true
  }
 },
 {
  "members": [
   "緋雪",
   "琳奈",
   "穗穗"
  ],
  "title": "緋琳穗 · 25 秒輪切軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "穗穗",
    "普攻3下 → 技能 → 技能 → 普攻4下 → 聲骸 → 大招。",
    "變奏換琳奈。",
    "3A E E 4A Q R",
    true
   ],
   [
    "琳奈",
    "技能 → 大招 → 蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換緋雪。",
    "E R 蓄力A Q 跳×3 下落A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 普攻第3段 → 重擊 → 大招 → 普攻3下 → 閃避 → 普攻3下 → 閃避 → 居合 → （可選 處決 → 普攻第3段） → 連按兩次技能 → 居合2次 → 回路重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換穗穗。",
    "Q a3 重擊 R 3A 閃 3A 閃 居合 (處決 a3) 2E 2居合 回路重擊 R2 E",
    true
   ]
  ],
  "loop": [
   [
    "穗穗",
    "技能 → 普攻4下 → 聲骸 → 大招。",
    "變奏換琳奈。",
    "E 4A Q R",
    true
   ],
   [
    "琳奈",
    "技能 → 大招 → 蓄力普攻 → 聲骸 → 跳三次 → 下落攻擊。",
    "變奏換緋雪。",
    "E R 蓄力A Q 跳×3 下落A",
    true
   ],
   [
    "緋雪",
    "聲骸 → 普攻第3段 → 重擊 → 大招 → 普攻3下 → 閃避 → 普攻3下 → 閃避 → 居合 → （可選 處決 → 普攻第3段） → 連按兩次技能 → 居合2次 → 回路重擊 → 第二段大招 → 技能。",
    "回到開頭，變奏換穗穗。",
    "Q a3 重擊 R 3A 閃 3A 閃 居合 (處決 a3) 2E 2居合 回路重擊 R2 E",
    true
   ]
  ],
  "tip": "只收三居合輪切。穗穗開場先打三下和一次技能，循環省略這段。緋雪第一次居合後可接處決和第三段普攻。",
  "chapters": [],
  "cf": {
   "id": "BV1NxGw67ETD",
   "kind": "輪切",
   "seconds": 25,
   "model": "",
   "time": [
    41,
    86
   ],
   "partner": false
  },
  "info": "三居合　·　共鳴效率建議　緋雪 ≥113%　琳奈 ≥123%　穗穗 ≥260%"
 },
 {
  "members": [
   "秧秧·玄翎",
   "千咲",
   "穗穗"
  ],
  "title": "秧千穗 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "穗穗",
    "普攻3下 → 技能。",
    "直接切千咲。",
    "3A E",
    false
   ],
   [
    "千咲",
    "技能 → 大招 → 普攻2下。",
    "直接切穗穗。",
    "E R 2A",
    false
   ],
   [
    "穗穗",
    "普攻4下 → 聲骸 → 大招。",
    "變奏換千咲。",
    "4A Q R",
    true
   ],
   [
    "千咲",
    "強化技能。",
    "變奏換秧秧·玄翎。",
    "強E",
    true
   ],
   [
    "秧秧·玄翎",
    "普攻4下 → 聲骸。",
    "直接切千咲。",
    "4A Q",
    false
   ],
   [
    "千咲",
    "聲骸 → 閃避 → 點按普攻 → 打出電鋸終結技。",
    "變奏換秧秧·玄翎。",
    "Q 閃 點按A 鋸終",
    true
   ],
   [
    "秧秧·玄翎",
    "強化技能 → 羽 → 重擊 → 下落攻擊 → 普攻3下 → 大招 → 強化技能 → 移動 → 技能 → 羽 → 重擊 → 普攻 → 普攻3下。",
    "回到開頭，變奏換穗穗。",
    "強E 羽 重擊 下落A 3A R 強E 移動 E 羽 重擊 A 3A",
    true
   ]
  ],
  "loop": [
   [
    "穗穗",
    "技能。",
    "直接切千咲。",
    "E",
    false
   ],
   [
    "千咲",
    "技能 → 普攻。",
    "直接切秧秧·玄翎。",
    "E A",
    false
   ],
   [
    "秧秧·玄翎",
    "普攻 → 技能。",
    "直接切穗穗。",
    "A E",
    false
   ],
   [
    "穗穗",
    "普攻4下 → 聲骸 → 大招。",
    "變奏換千咲。",
    "4A Q R",
    true
   ],
   [
    "千咲",
    "普攻2下 → 強化技能。",
    "變奏換秧秧·玄翎。",
    "2A 強E",
    true
   ],
   [
    "秧秧·玄翎",
    "普攻4下 → 聲骸。",
    "直接切千咲。",
    "4A Q",
    false
   ],
   [
    "千咲",
    "聲骸 → 閃避 → 點按普攻 → 打出電鋸終結技。",
    "變奏換秧秧·玄翎。",
    "Q 閃 點按A 鋸終",
    true
   ],
   [
    "秧秧·玄翎",
    "強化技能 → 羽 → 重擊 → 下落攻擊 → 普攻3下 → 大招 → 強化技能 → 移動 → 技能 → 羽 → 重擊 → 普攻 → 普攻3下。",
    "回到開頭，變奏換穗穗。",
    "強E 羽 重擊 下落A 3A R 強E 移動 E 羽 重擊 A 3A",
    true
   ]
  ],
  "tip": "循環在穗穗第二次上場前，先讓玄翎普攻接技能。千咲接穗穗變奏後要多打兩下。",
  "chapters": [],
  "cf": {
   "id": "BV1QD3D68E27",
   "kind": "輪椅",
   "seconds": 25,
   "model": "雙羽",
   "time": [
    57,
    185
   ],
   "partner": false
  }
 },
 {
  "members": [
   "清宵",
   "達妮婭",
   "莫寧"
  ],
  "title": "清達莫 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "莫寧",
    "技能 → 大招 → 普攻。",
    "直接切清宵。",
    "E R A",
    false
   ],
   [
    "清宵",
    "普攻 → 大招 → 普攻2下。",
    "直接切莫寧。",
    "A R 2A",
    false
   ],
   [
    "莫寧",
    "普攻2下 → 重擊 → 普攻3下 → 技能 → 重擊 → 聲骸。",
    "變奏換達妮婭。",
    "2A 重擊 3A E 重擊 Q",
    true
   ],
   [
    "達妮婭",
    "普攻第4段 → 技能 → 聲骸 → 大招 → 處決 → 普攻4下 → 連按兩次技能 → 大招。",
    "變奏換清宵。",
    "a4 E Q R 處決 4A 2E R",
    true
   ],
   [
    "清宵",
    "空中普攻3下 → 普攻第3段 → 普攻第4段 → 技能 → 重擊 → 普攻4下 → 強化重擊 → 處決 → 大招 → 聲骸。",
    "回到開頭，變奏換莫寧。",
    "空3A a3 a4 E 重擊 4A 強化重擊 處決 R Q",
    true
   ]
  ],
  "loop": [
   [
    "莫寧",
    "普攻3下 → 技能 → 重擊 → 大招 → 聲骸。",
    "變奏換達妮婭。",
    "3A E 重擊 R Q",
    true
   ],
   [
    "達妮婭",
    "普攻第4段 → 技能 → 聲骸 → 大招 → 普攻2下 → 閃避 → 普攻2下 → 連按兩次技能 → 大招。",
    "變奏換清宵。",
    "a4 E Q R 2A 閃 2A 2E R",
    true
   ],
   [
    "清宵",
    "空中普攻3下 → 普攻第3段 → 普攻第4段 → 技能 → 處決 → 重擊 → 普攻4下 → 強化重擊 → 大招 → 聲骸。",
    "回到開頭，變奏換莫寧。",
    "空3A a3 a4 E 處決 重擊 4A 強化重擊 R Q",
    true
   ]
  ],
  "tip": "開場達妮婭放完大招接處決，循環改成兩下、閃避、兩下。清宵的處決從強化重擊後移到技能後。",
  "chapters": [],
  "cf": {
   "id": "BV1tz8c68E3e",
   "kind": "輪椅",
   "seconds": 25,
   "model": "",
   "time": [
    65,
    164
   ],
   "partner": false
  }
 },
 {
  "members": [
   "心",
   "鎖暝",
   "守岸人"
  ],
  "title": "心鎖守 · 25 秒輪切軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "心",
    "（可選 技能）。",
    "直接切守岸人。",
    "(E)",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 技能 → 普攻2下 → 重擊 → 大招 → 普攻3下 → 重擊 → 聲骸。",
    "變奏換鎖暝。",
    "3A E 2A 重擊 R 3A 重擊 Q",
    true
   ],
   [
    "鎖暝",
    "大招 → 普攻 → 聲骸。",
    "變奏換心。",
    "R A Q",
    true
   ],
   [
    "心",
    "聲骸 → 普攻2下 → 重擊 → 大招 → 技能。",
    "變奏換鎖暝。",
    "Q 2A 重擊 R E",
    true
   ],
   [
    "鎖暝",
    "普攻3下 → 強化技能 → 點按普攻。",
    "變奏換心。",
    "3A 強E 點按A",
    true
   ],
   [
    "心",
    "普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招 → （可選 普攻） → 技能。",
    "回到開頭，變奏換守岸人。",
    "3A 閃 2A 重擊 R2 (A) E",
    true
   ]
  ],
  "loop": [
   [
    "守岸人",
    "普攻3下 → 技能 → 普攻2下 → 重擊 → 聲骸 → 大招。",
    "變奏換鎖暝。",
    "3A E 2A 重擊 Q R",
    true
   ],
   [
    "鎖暝",
    "大招 → 普攻 → 聲骸。",
    "變奏換心。",
    "R A Q",
    true
   ],
   [
    "心",
    "聲骸 → 普攻2下 → 重擊 → 大招 → 技能。",
    "變奏換鎖暝。",
    "Q 2A 重擊 R E",
    true
   ],
   [
    "鎖暝",
    "普攻3下 → 強化技能 → 點按普攻。",
    "變奏換心。",
    "3A 強E 點按A",
    true
   ],
   [
    "心",
    "普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招 → （可選 普攻） → 技能。",
    "回到開頭，變奏換守岸人。",
    "3A 閃 2A 重擊 R2 (A) E",
    true
   ]
  ],
  "tip": "開場心可先按技能。守岸人先大招後聲骸，循環先聲骸後大招。鎖暝第二次進場，原片標示強化技能後點按普攻。",
  "chapters": [],
  "cf": {
   "id": "BV1RGn26VEZi",
   "kind": "輪切",
   "seconds": 25,
   "model": "同奏",
   "time": [
    59,
    206,
    157,
    206
   ],
   "partner": false
  },
  "info": "簡單　·　換人 6 次 → 5 次　·　共鳴效率建議　心 ≥110%　鎖暝 ≥114%（輕雲 ≥104%）　守岸人 ≥240%"
 },
 {
  "members": [
   "今汐",
   "心",
   "守岸人"
  ],
  "title": "今心守 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "守岸人",
    "普攻3下 → 技能 → 普攻2下 → 重擊 → 大招 → 普攻3下 → 重擊 → 聲骸。",
    "變奏換心。",
    "3A E 2A 重擊 R 3A 重擊 Q",
    true
   ],
   [
    "心",
    "聲骸 → 普攻2下 → 重擊 → 大招 → 技能。",
    "變奏換今汐。",
    "Q 2A 重擊 R E",
    true
   ],
   [
    "今汐",
    "強化技能 → 大招 → 普攻4下 → 聲骸 → 強化技能。",
    "變奏換心。",
    "強E R 4A Q 強E",
    true
   ],
   [
    "心",
    "普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招 → 技能。",
    "變奏換今汐。",
    "3A 閃 2A 重擊 R2 E",
    true
   ],
   [
    "今汐",
    "（可選 普攻） → 處決。",
    "直接切守岸人。",
    "(A) 處決",
    false
   ],
   [
    "守岸人",
    "普攻3下 → 技能。",
    "直接切今汐。",
    "3A E",
    false
   ],
   [
    "今汐",
    "強化技能 → 閃避 → 普攻4下 → 強化技能。",
    "回到開頭，變奏換守岸人。",
    "強E 閃 4A 強E",
    true
   ]
  ],
  "loop": [
   [
    "守岸人",
    "普攻3下 → 重擊 → 聲骸 → 大招。",
    "變奏換心。",
    "3A 重擊 Q R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻2下 → 重擊 → 大招 → 技能。",
    "變奏換今汐。",
    "Q 2A 重擊 R E",
    true
   ],
   [
    "今汐",
    "強化技能 → 大招或閃避 → 普攻4下 → 聲骸 → 強化技能。",
    "變奏換心。",
    "強E R或閃 4A Q 強E",
    true
   ],
   [
    "心",
    "普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招 → 技能。",
    "變奏換今汐。",
    "3A 閃 2A 重擊 R2 E",
    true
   ],
   [
    "今汐",
    "變奏入場，不出招。",
    "直接切守岸人。",
    "只接變奏",
    false
   ],
   [
    "守岸人",
    "下落攻擊 → 技能。",
    "直接切今汐。",
    "下落A E",
    false
   ],
   [
    "今汐",
    "強化技能 → 閃避 → 普攻4下 → 強化技能。",
    "回到開頭，變奏換守岸人。",
    "強E 閃 4A 強E",
    true
   ]
  ],
  "tip": "今汐第二次變奏，啟動可補普攻再處決，循環不打處決。中間要切一次守岸人，再回今汐打第二噴。",
  "chapters": [],
  "cf": {
   "id": "BV1sDaB6vEEf",
   "kind": "輪椅",
   "seconds": 25,
   "model": "同奏",
   "time": [
    49,
    180,
    136,
    180
   ],
   "partner": false
  }
 },
 {
  "members": [
   "今汐",
   "心",
   "卜靈"
  ],
  "title": "今心卜 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "卜靈",
    "普攻2下 → 跳起普攻 → 技能 → 普攻 → 重擊兩次 → 聲骸 → 大招。",
    "變奏換心。",
    "2A 跳A E A 重擊×2 Q R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻2下 → 重擊 → 大招 → 技能。",
    "變奏換今汐。",
    "Q 2A 重擊 R E",
    true
   ],
   [
    "今汐",
    "強化技能 → 大招 → 普攻4下 → 聲骸 → 強化技能。",
    "變奏換心。",
    "強E R 4A Q 強E",
    true
   ],
   [
    "心",
    "普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招 → 技能。",
    "變奏換今汐。",
    "3A 閃 2A 重擊 R2 E",
    true
   ],
   [
    "今汐",
    "變奏入場，不出招。",
    "直接切卜靈。",
    "只接變奏",
    false
   ],
   [
    "卜靈",
    "下落攻擊 → 普攻2下。",
    "直接切今汐。",
    "下落A 2A",
    false
   ],
   [
    "今汐",
    "強化技能 → 閃避 → 普攻4下 → 強化技能。",
    "回到開頭，變奏換心。",
    "強E 閃 4A 強E",
    true
   ]
  ],
  "loop": [
   [
    "心",
    "變奏入場，不出招。",
    "直接切卜靈。",
    "只接變奏",
    false
   ],
   [
    "卜靈",
    "技能 → 普攻 → 重擊兩次 → 聲骸 → 大招。",
    "變奏換心。",
    "E A 重擊×2 Q R",
    true
   ],
   [
    "心",
    "聲骸 → 重擊 → 大招 → 技能。",
    "變奏換今汐。",
    "Q 重擊 R E",
    true
   ],
   [
    "今汐",
    "強化技能 → 大招或閃避 → 普攻4下 → 聲骸 → 強化技能。",
    "變奏換心。",
    "強E R或閃 4A Q 強E",
    true
   ],
   [
    "心",
    "普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招 → 技能。",
    "變奏換今汐。",
    "3A 閃 2A 重擊 R2 E",
    true
   ],
   [
    "今汐",
    "變奏入場，不出招。",
    "直接切卜靈。",
    "只接變奏",
    false
   ],
   [
    "卜靈",
    "下落攻擊 → 普攻2下。",
    "直接切今汐。",
    "下落A 2A",
    false
   ],
   [
    "今汐",
    "強化技能 → 閃避 → 普攻4下 → 強化技能。",
    "回到開頭，變奏換心。",
    "強E 閃 4A 強E",
    true
   ]
  ],
  "tip": "第二噴後變奏給心，立刻切卜靈。下一輪心第一次放聲骸後直接重擊，少打兩下。",
  "chapters": [],
  "cf": {
   "id": "BV1dbaB6UEPS",
   "kind": "輪椅",
   "seconds": 25,
   "model": "同奏",
   "time": [
    43,
    165,
    99,
    165
   ],
   "partner": false
  }
 },
 {
  "members": [
   "今汐",
   "心",
   "維里奈"
  ],
  "title": "今心維 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "維里奈",
    "普攻3下 → 技能 → 聲骸 → 大招 → 跳起普攻×3。",
    "變奏換心。",
    "3A E Q R 跳A×3",
    true
   ],
   [
    "心",
    "聲骸 → 普攻2下 → 重擊 → 大招 → 技能。",
    "變奏換今汐。",
    "Q 2A 重擊 R E",
    true
   ],
   [
    "今汐",
    "強化技能 → 大招 → 普攻4下 → 聲骸 → 強化技能。",
    "變奏換心。",
    "強E R 4A Q 強E",
    true
   ],
   [
    "心",
    "普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招 → 技能。",
    "變奏換今汐。",
    "3A 閃 2A 重擊 R2 E",
    true
   ],
   [
    "今汐",
    "強化技能 → 閃避 → 普攻4下 → 強化技能。",
    "回到開頭，變奏換心。",
    "強E 閃 4A 強E",
    true
   ]
  ],
  "loop": [
   [
    "心",
    "變奏入場，不出招。",
    "直接切維里奈。",
    "只接變奏",
    false
   ],
   [
    "維里奈",
    "普攻3下 → 技能 → 聲骸 → 大招 → 跳起普攻×3。",
    "變奏換心。",
    "3A E Q R 跳A×3",
    true
   ],
   [
    "心",
    "聲骸 → 重擊 → 大招 → 技能。",
    "變奏換今汐。",
    "Q 重擊 R E",
    true
   ],
   [
    "今汐",
    "強化技能 → 大招或閃避 → 普攻4下 → 聲骸 → 強化技能。",
    "變奏換心。",
    "強E R或閃 4A Q 強E",
    true
   ],
   [
    "心",
    "普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招 → 技能。",
    "變奏換今汐。",
    "3A 閃 2A 重擊 R2 E",
    true
   ],
   [
    "今汐",
    "強化技能 → 閃避 → 普攻4下 → 強化技能。",
    "回到開頭，變奏換心。",
    "強E 閃 4A 強E",
    true
   ]
  ],
  "tip": "片尾有維里奈專用圖。她跳攻三次後切心，第二噴前不用再切回維里奈。第二噴後先切心，再換維里奈。",
  "chapters": [],
  "cf": {
   "id": "BV1dbaB6UEPS",
   "kind": "輪椅",
   "seconds": 25,
   "model": "同奏",
   "time": [
    169,
    169
   ],
   "partner": false
  }
 },
 {
  "members": [
   "心",
   "漂泊者·導電",
   "千咲"
  ],
  "title": "心雷千 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "千咲",
    "技能 → 大招 → 普攻。",
    "直接切漂泊者·導電。",
    "E R A",
    false
   ],
   [
    "漂泊者·導電",
    "技能 → 普攻。",
    "直接切千咲。",
    "E A",
    false
   ],
   [
    "千咲",
    "普攻2下 → 跳 → 普攻 → 強化技能。",
    "直接切漂泊者·導電。",
    "2A 跳 A 強E",
    false
   ],
   [
    "漂泊者·導電",
    "普攻2下。",
    "直接切千咲。",
    "2A",
    false
   ],
   [
    "千咲",
    "長按普攻第2段。",
    "直接切漂泊者·導電。",
    "長按a2",
    false
   ],
   [
    "漂泊者·導電",
    "普攻2下。",
    "直接切千咲。",
    "2A",
    false
   ],
   [
    "千咲",
    "長按普攻第3段 → 打出電鋸終結技。",
    "變奏換漂泊者·導電。",
    "長按a3 鋸終",
    true
   ],
   [
    "漂泊者·導電",
    "聲骸 → 強化技能 → 大招。",
    "變奏換心。",
    "Q 強E R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻 → 重擊 → 大招 → 普攻3下 → 技能 → 強化技能 → 普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換千咲。",
    "Q A 重擊 R 3A E 強E 3A 閃 2A 重擊 R2",
    true
   ]
  ],
  "loop": [
   [
    "千咲",
    "技能 → 普攻。",
    "直接切漂泊者·導電。",
    "E A",
    false
   ],
   [
    "漂泊者·導電",
    "技能 → 普攻。",
    "直接切千咲。",
    "E A",
    false
   ],
   [
    "千咲",
    "普攻 → 聲骸 → 大招 → 強化技能。",
    "直接切漂泊者·導電。",
    "A Q R 強E",
    false
   ],
   [
    "漂泊者·導電",
    "普攻2下。",
    "直接切千咲。",
    "2A",
    false
   ],
   [
    "千咲",
    "點按普攻第2段。",
    "直接切漂泊者·導電。",
    "點按a2",
    false
   ],
   [
    "漂泊者·導電",
    "普攻2下。",
    "直接切千咲。",
    "2A",
    false
   ],
   [
    "千咲",
    "點按普攻第3段 → 打出電鋸終結技。",
    "變奏換漂泊者·導電。",
    "點按a3 鋸終",
    true
   ],
   [
    "漂泊者·導電",
    "聲骸 → 強化技能 → 大招。",
    "變奏換心。",
    "Q 強E R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻 → 重擊 → 大招 → 普攻2下 → 技能 → 強化技能 → 普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換千咲。",
    "Q A 重擊 R 2A E 強E 3A 閃 2A 重擊 R2",
    true
   ]
  ],
  "tip": "千咲開場長按，循環改點按。心開大後在啟動打三下，循環打兩下。這裡依實戰左欄，片尾總圖的聲骸位置與普攻數略有不同。",
  "chapters": [],
  "cf": {
   "id": "BV1EcYF6EEb8",
   "kind": "循環",
   "seconds": 25,
   "model": "電磁",
   "time": [
    59,
    197,
    110,
    197
   ],
   "partner": false
  }
 },
 {
  "members": [
   "心",
   "漂泊者·導電",
   "穗穗"
  ],
  "title": "心雷穗 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "穗穗",
    "普攻3下 → 技能。",
    "直接切漂泊者·導電。",
    "3A E",
    false
   ],
   [
    "漂泊者·導電",
    "技能 → 普攻。",
    "直接切穗穗。",
    "E A",
    false
   ],
   [
    "穗穗",
    "普攻4下 → 聲骸 → 大招。",
    "變奏換漂泊者·導電。",
    "4A Q R",
    true
   ],
   [
    "漂泊者·導電",
    "聲骸 → 普攻4下 → 強化技能 → 大招。",
    "變奏換心。",
    "Q 4A 強E R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻 → 重擊 → 大招 → 普攻3下 → 技能 → 強化技能 → 普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換穗穗。",
    "Q A 重擊 R 3A E 強E 3A 閃 2A 重擊 R2",
    true
   ]
  ],
  "loop": [
   [
    "穗穗",
    "技能 → 普攻3下。",
    "直接切漂泊者·導電。",
    "E 3A",
    false
   ],
   [
    "漂泊者·導電",
    "技能 → 普攻。",
    "直接切穗穗。",
    "E A",
    false
   ],
   [
    "穗穗",
    "普攻 → 聲骸 → 大招。",
    "變奏換漂泊者·導電。",
    "A Q R",
    true
   ],
   [
    "漂泊者·導電",
    "聲骸 → 普攻4下 → 強化技能 → 大招。",
    "變奏換心。",
    "Q 4A 強E R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻 → 重擊 → 大招 → 普攻2下 → 技能 → 強化技能 → 普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換穗穗。",
    "Q A 重擊 R 2A E 強E 3A 閃 2A 重擊 R2",
    true
   ]
  ],
  "tip": "穗穗開場先普攻三下再按技能，循環改成技能先放。切回穗穗時只補一下普攻就能接聲骸和大招。",
  "chapters": [],
  "cf": {
   "id": "BV15gYF6GEPF",
   "kind": "輪椅",
   "seconds": 25,
   "model": "電磁",
   "time": [
    47,
    131
   ],
   "partner": false
  }
 },
 {
  "members": [
   "心",
   "漂泊者·導電",
   "卜靈"
  ],
  "title": "心雷卜 · 25 秒輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "漂泊者·導電",
    "技能 → 下落攻擊。",
    "直接切卜靈。",
    "E 下落A",
    false
   ],
   [
    "卜靈",
    "下落攻擊 → 普攻2下 → 技能 → 普攻 → 重擊兩次 → 聲骸 → 大招。",
    "變奏換漂泊者·導電。",
    "下落A 2A E A 重擊×2 Q R",
    true
   ],
   [
    "漂泊者·導電",
    "聲骸 → 普攻4下 → 強化技能 → 大招。",
    "變奏換心。",
    "Q 4A 強E R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻 → 重擊 → 大招 → 普攻2下 → 技能 → 強化技能 → 普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換漂泊者·導電。",
    "Q A 重擊 R 2A E 強E 3A 閃 2A 重擊 R2",
    true
   ]
  ],
  "loop": [
   [
    "漂泊者·導電",
    "技能 → 下落攻擊。",
    "直接切卜靈。",
    "E 下落A",
    false
   ],
   [
    "卜靈",
    "下落攻擊 → 普攻2下 → 技能 → 普攻 → 重擊兩次 → 聲骸 → 大招。",
    "變奏換心。",
    "下落A 2A E A 重擊×2 Q R",
    true
   ],
   [
    "心",
    "變奏入場，不出招。",
    "直接切漂泊者·導電。",
    "只接變奏",
    false
   ],
   [
    "漂泊者·導電",
    "聲骸 → 普攻4下 → 強化技能 → 大招。",
    "變奏換心。",
    "Q 4A 強E R",
    true
   ],
   [
    "心",
    "聲骸 → 重擊 → 大招 → 普攻2下 → 技能 → 強化技能 → 普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換漂泊者·導電。",
    "Q 重擊 R 2A E 強E 3A 閃 2A 重擊 R2",
    true
   ]
  ],
  "tip": "雷主與卜靈起手依片尾圖下落攻擊。開場卜靈的變奏給雷主。循環先讓心吃到變奏，馬上切雷主。心回場放聲骸後直接重擊。雷主的大招會重置聲骸。",
  "chapters": [],
  "cf": {
   "id": "BV1Dha16hEkc",
   "kind": "輪椅",
   "seconds": 25,
   "model": "電磁",
   "time": [
    36,
    167,
    108,
    167
   ],
   "partner": false
  }
 },
 {
  "members": [
   "心",
   "卜靈",
   "穗穗"
  ],
  "title": "心卜穗 · 25 秒循環軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "穗穗",
    "普攻3下 → 技能。",
    "直接切卜靈。",
    "3A E",
    false
   ],
   [
    "卜靈",
    "普攻2下 → 跳起普攻 → 技能 → 普攻 → 重擊兩次 → 大招。",
    "直接切穗穗。",
    "2A 跳A E A 重擊×2 R",
    false
   ],
   [
    "穗穗",
    "普攻4下 → 聲骸 → 大招。",
    "變奏換心。",
    "4A Q R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻 → 重擊 → 大招。",
    "直接切卜靈。",
    "Q A 重擊 R",
    false
   ],
   [
    "卜靈",
    "普攻2下 → 聲骸。",
    "變奏換心。",
    "2A Q",
    true
   ],
   [
    "心",
    "普攻 → 技能 → 強化技能 → 普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換穗穗。",
    "A E 強E 3A 閃 2A 重擊 R2",
    true
   ]
  ],
  "loop": [
   [
    "穗穗",
    "技能。",
    "直接切卜靈。",
    "E",
    false
   ],
   [
    "卜靈",
    "下落攻擊 → 技能 → 普攻 → 重擊兩次 → 大招。",
    "直接切穗穗。",
    "下落A E A 重擊×2 R",
    false
   ],
   [
    "穗穗",
    "普攻4下 → 聲骸 → 大招。",
    "變奏換心。",
    "4A Q R",
    true
   ],
   [
    "心",
    "聲骸 → 普攻 → 重擊 → 大招。",
    "直接切卜靈。",
    "Q A 重擊 R",
    false
   ],
   [
    "卜靈",
    "普攻3下 → 聲骸。",
    "變奏換心。",
    "3A Q",
    true
   ],
   [
    "心",
    "普攻 → 技能 → 強化技能 → 普攻3下 → 閃避 → 普攻2下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換穗穗。",
    "A E 強E 3A 閃 2A 重擊 R2",
    true
   ]
  ],
  "tip": "卜靈先打兩次重擊開大，留聲骸給第二次進場。實戰左欄第二輪是普攻三下後放聲骸，片尾圖寫兩下，這裡跟實戰欄。",
  "chapters": [],
  "cf": {
   "id": "BV12oay69Efk",
   "kind": "循環",
   "seconds": 25,
   "model": "電磁",
   "time": [
    56,
    90
   ],
   "partner": false
  }
 },
 {
  "members": [
   "心",
   "鎖暝",
   "莉莉"
  ],
  "title": "心鎖莉 · 輪椅軸",
  "video": "",
  "ref": "",
  "first": [
   [
    "莉莉",
    "普攻2下 → 技能。",
    "直接切心。",
    "2A E",
    false
   ],
   [
    "心",
    "普攻2下 → （可選 技能）。",
    "直接切莉莉。",
    "2A (E)",
    false
   ],
   [
    "莉莉",
    "普攻 → 重擊1按住 → 重擊2 → 聲骸 → 大招。",
    "變奏換鎖暝。",
    "A 重擊1按住 重擊2 Q R",
    true
   ],
   [
    "鎖暝",
    "大招 → 普攻 → 聲骸。",
    "變奏換心。",
    "R A Q",
    true
   ],
   [
    "心",
    "普攻 → 閃避 → 普攻 → 重擊 → 聲骸 → 大招 → 技能。",
    "變奏換鎖暝。",
    "A 閃 A 重擊 Q R E",
    true
   ],
   [
    "鎖暝",
    "普攻 → 閃避 → 普攻2下 → 強化技能 → 點或長按普攻。",
    "變奏換心。",
    "A 閃 2A 強E 點或長按A",
    true
   ],
   [
    "心",
    "普攻2下 → 閃避 → 普攻3下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換莉莉。",
    "2A 閃 3A 重擊 R2",
    true
   ]
  ],
  "loop": [
   [
    "莉莉",
    "技能 → 普攻 → 重擊1按住 → 重擊2 → 聲骸 → 大招。",
    "變奏換鎖暝。",
    "E A 重擊1按住 重擊2 Q R",
    true
   ],
   [
    "鎖暝",
    "大招 → 普攻 → 聲骸。",
    "變奏換心。",
    "R A Q",
    true
   ],
   [
    "心",
    "普攻 → 閃避 → 普攻 → 重擊 → 聲骸 → 大招 → 技能。",
    "變奏換鎖暝。",
    "A 閃 A 重擊 Q R E",
    true
   ],
   [
    "鎖暝",
    "普攻 → 閃避 → 普攻2下 → 強化技能 → 點或長按普攻。",
    "變奏換心。",
    "A 閃 2A 強E 點或長按A",
    true
   ],
   [
    "心",
    "普攻2下 → 閃避 → 普攻3下 → 重擊 → 第二段大招。",
    "回到開頭，變奏換莉莉。",
    "2A 閃 3A 重擊 R2",
    true
   ]
  ],
  "tip": "按實戰左欄排列。開場讓心先打兩下，再回莉莉。循環莉莉直接用技能接普攻和兩段重擊。片尾另列不同手法，此處不混用。",
  "chapters": [],
  "cf": {
   "id": "BV1VMWQ6AE2E",
   "kind": "輪椅",
   "seconds": 0,
   "model": "同奏 · 莉莉篇",
   "time": [
    54,
    126
   ],
   "partner": false
  }
 }
]){
 const old=matching(entry.members); if(old)Object.assign(old,entry); else rotationBook.push(entry);
}
const laoerSubs=new WeakSet();for(const entry of [{"members":["弗洛洛","洛瑟菈","坎特蕾拉"],"title":"弗洛洛開大交棒，洛瑟菈打三次追加","video":"BV1YuJw6CE32","ref":"","first":[["弗洛洛","普攻3下 → 閃避取消後搖 → 強化普攻 → 技能 → 聲骸 → 普攻 → 普攻3下 → 閃避 → 強化普攻 → 六個音符後長按普攻重擊 → 大招。","進入指揮狀態，協奏滿了變奏換洛瑟菈。","3A 閃 A E Q A 3A 閃 A 重擊 R",true],["洛瑟菈","聲骸 → 長按技能等光圈跑滿 → 大招 → 長按普攻打完延長版普攻3。","三張照片打完、協奏滿了變奏換坎特蕾拉。","Q 長按E R 長按A",true],["坎特蕾拉","普攻（從第三段起）→ 技能 → 大招 → 長按普攻進強化 → 技能二 → 普攻3下 → 強化技能 → 聲骸。","回到開頭，協奏滿了變奏換弗洛洛。","A E R 長按A E 3A 強E Q",true]],"loop":[["弗洛洛","變奏下砸 → 普攻 → 技能 → 聲骸 → 普攻打滿六個音符 → 重擊 → 大招。","協奏滿了變奏換洛瑟菈。","A E Q 連A 重擊 R",true],["洛瑟菈","聲骸 → 長按技能等光圈跑滿 → 大招 → 長按普攻打完延長版普攻3。","協奏滿了變奏換坎特蕾拉。","Q 長按E R 長按A",true],["坎特蕾拉","普攻（從第三段起）→ 技能 → 大招 → 長按普攻進強化 → 技能二 → 普攻3下 → 強化技能 → 聲骸。","協奏滿了變奏換弗洛洛。","A E R 長按A E 3A 強E Q",true]],"tip":"洛瑟菈用聲骸模態放 2 號位，坎特蕾拉放 3 號位，讓弗洛洛的延奏給坎特蕾拉。閃避和聲骸都是用來取消後搖、更快拿音符。","chapters":[["啟動軸",51],["循環軸",236],["實戰",312]]},{"members":["露西","蕾貝卡","守岸人"],"title":"露西先開協議，蕾貝卡掃射加攻","video":"BV1pSES6ZEVi","ref":"","first":[["露西","大招 → 長按普攻啟用前五個協議 → 點普攻打完大招。","大招打完直接切守岸人。","R 長按A A",false],["守岸人","一套普攻接重擊打兩次 → 技能 → 聲骸 → 大招。","一階專武要兩次重擊才滿協奏，變奏換蕾貝卡。","連A 重擊 連A 重擊 E Q R",true],["蕾貝卡","聲骸 → 單槍普攻3下 → 技能切雙槍 → 長按普攻掃射到能量滿 → 放開打強化重擊 → 大招 → 連點普攻。","協奏滿了變奏換露西。","Q 3A E 長按A 強重擊 R 連A",true],["露西","聲骸 → 技能一 → 技能二 → 普攻2、3 → 按住普攻打重擊第二段 → 技能三 → 普攻2到4 → 長按普攻重擊 → 強化大招（長按啟用協議）→ 點普攻收尾。","大招打完，協奏滿了變奏換守岸人。","Q E E 2A 長按A E 3A 長按A R 長按A A",true]],"loop":[["守岸人","一套普攻接重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換蕾貝卡。","連A 重擊 E Q R",true],["蕾貝卡","聲骸 → 單槍普攻3下 → 技能 → 長按普攻掃射到能量滿 → 強化重擊 → 大招 → 連點普攻。","協奏滿了變奏換露西。","Q 3A E 長按A 強重擊 R 連A",true],["露西","聲骸 → 技能一 → 技能二 → 普攻2、3 → 按住普攻打重擊 → 技能三 → 普攻2到4 → 長按普攻重擊 → 強化大招 → 點普攻收尾。","大招打完，協奏滿了變奏換守岸人。","Q E E 2A 長按A E 3A 長按A R 長按A A",true]],"tip":"露西開場先放大招，前五個協議能提高怒氣傷害並掛減益。守岸人帶高階四星武器或閃避成功可以少打一次重擊。","chapters":[["啟動軸",14],["循環軸",208],["實戰",240]]},{"members":["愛彌斯","達妮婭","莫寧"],"title":"聚爆隊入門：普攻4合軸換人","video":"BV1Z5Lb6JEfX","ref":"","first":[["愛彌斯","打一套普攻先攢能量。","普攻4出手就合軸切莫寧。","4A",false],["莫寧","普攻打滿能量條 → 長按普攻重擊起飛 → 技能 → 長按普攻 → 重擊 → 大招 → 聲骸。","協奏滿了變奏換達妮婭。","連A 重擊 E 長按A 重擊 R Q",true],["達妮婭","聲骸 → 普攻第四段 → 技能 → 第一段大招 → 技能兩次 → 一整套普攻。","普攻4下砸出手就合軸切愛彌斯。","Q A E R 2E 4A",false],["愛彌斯","打一套普攻。","普攻4出手就合軸切回達妮婭。","4A",false],["達妮婭","第二段大招。","協奏滿了變奏換愛彌斯。","R2",true],["愛彌斯","聲骸 → 普攻3、4 → 處決 → 大招 → 強化技能 → 普攻 → 強化技能 → 重擊 → 第二段大招。","接回循環。","Q 2A 處決 R 強E 連A 強E 重擊 R2",false]],"loop":[["愛彌斯","大招結束後打一套普攻攢能量。","變奏換莫寧。","4A",true],["莫寧","變奏起飛 → 技能 → 長按普攻打滿能量 → 重擊 → 大招 → 聲骸。","協奏滿了變奏換達妮婭。","E 長按A 重擊 R Q",true],["達妮婭","聲骸 → 普攻第四段 → 技能 → 第一段大招 → 技能兩次 → 一整套普攻。","普攻4下砸出手就合軸切愛彌斯。","Q A E R 2E 4A",false],["愛彌斯","打一套普攻。","普攻4出手就合軸切回達妮婭。","4A",false],["達妮婭","第二段大招。","協奏滿了變奏換愛彌斯。","R2",true],["愛彌斯","聲骸 → 普攻3、4 → 處決 → 大招 → 強化技能 → 普攻 → 強化技能 → 重擊 → 第二段大招。","再打一套普攻接回循環。","Q 2A 處決 R 強E 連A 強E 重擊 R2",false]],"tip":"愛彌斯和達妮婭都用聚爆模態。這隊零鏈莫寧不會觸發干涉標記，處決什麼時候放都可以。","chapters":[["啟動軸",17],["循環軸",104],["實戰",125]]},{"members":["陸·赫斯","散華","莫寧"],"title":"散華換掉琳奈，讓散華變奏進循環","video":"BV1XofYBbExR","ref":"","first":[["散華","技能 → 冰生成後開大 → 長按普攻，指針到藍區放開。","散華一衝出去就切莫寧。","E R 長按A",false],["莫寧","普攻打滿能量條 → 長按普攻重擊起飛 → 技能 → 長按普攻打三段 → 重擊 → 大招 → 聲骸。","協奏滿了變奏換散華。","連A 重擊 E 長按A 重擊 R Q",true],["散華","落地後技能 → 聲骸。","變奏換陸·赫斯。","E Q",true],["陸·赫斯","跳兩下打空中普攻2、3 → 強化技能 → 強化普攻 → 普攻 → 跳兩下 → （有偏斜就處決）→ 強化技能二 → 普攻 → 普攻 → 跳兩下 → 強化技能三 → 普攻下落引爆 → 大招 → 聲骸。","大招前確認散華的普攻增傷還在，協奏滿了變奏換散華。","跳×2 強E A A 跳×2 (處決) 強E A A 跳×2 強E 下落A R Q",true]],"loop":[["散華","變奏 → 技能 → 冰生成後開大 → 長按普攻，指針到藍區放開。","散華一衝出去就切莫寧。","E R 長按A",false],["莫寧","普攻打滿能量條 → 長按普攻重擊起飛 → 技能 → 長按普攻打三段 → 重擊 → 大招 → 聲骸。","協奏滿了變奏換散華。","連A 重擊 E 長按A 重擊 R Q",true],["散華","技能 → 聲骸。","變奏換陸·赫斯。","E Q",true],["陸·赫斯","跳兩下 → 強化技能 → 強化普攻 → 普攻 → 跳兩下 → 強化技能二 → 普攻 → 普攻 → 跳兩下 → 強化技能三 → 普攻下落 → 大招 → 聲骸。","協奏滿了變奏換散華。","跳×2 強E A A 跳×2 強E A A 跳×2 強E 下落A R Q",true]],"tip":"陸·赫斯吃普攻增傷，散華延奏能補上。循環讓散華變奏入場，避免莫寧大招 CD 還沒好。","chapters":[["啟動軸",35],["循環軸",175],["完整演示",227]]},{"members":["嘉貝莉娜","布蘭特","露帕"],"title":"火隊嘉貝莉娜：露帕補足燎火","video":"BV1Rq4Fz3Eb7","ref":"","first":[["露帕","技能兩次 → 大招 → 技能進賽點沸騰 → 空中放聲骸 → 空中普攻2下 → 普攻 → 落地普攻接重擊銳爪 → 強化技能。","協奏滿了變奏換布蘭特。","2E R E Q 2A A A 強E",true],["布蘭特","大招 → 空中長按普攻打連段回滿 → 強化技能打船錨 → 聲骸。","船錨砸下協奏就滿，變奏換嘉貝莉娜。","R 長按A 強E Q",true],["嘉貝莉娜","聲骸 → 一套普攻或重擊 → 技能升空 → 普攻下落 → 普攻3、4 → 技能進強化 → 大招 → 強化普攻2到5 →（可閃避）→ 普攻3到5。","敵人血條下的增傷到 S 再開大最好，協奏滿了變奏換露帕。","Q 連A E 下落A 2A E R 4A (閃) 3A",true]],"loop":[["露帕","變奏 → 大招（效率約 110 就先放兩次技能）→ 技能 → 空中聲骸 → 空中普攻2下 → 普攻 → 落地重擊銳爪 → 強化技能。","協奏滿了變奏換布蘭特。","R E Q 2A A A 強E",true],["布蘭特","大招 → 空中長按普攻 → 強化技能打船錨 → 聲骸。","變奏換嘉貝莉娜。","R 長按A 強E Q",true],["嘉貝莉娜","聲骸 → 一套普攻或重擊 → 技能升空 → 普攻下落 → 普攻3、4 → 技能進強化 → 大招 → 強化普攻2到5 →（可閃避）→ 普攻3到5。","協奏滿了變奏換露帕。","Q 連A E 下落A 2A E R 4A (閃) 3A",true]],"tip":"露帕的真傷補上嘉貝莉娜吃不滿燎火的缺口。嘉貝莉娜等增傷疊到 S 再開大，只影響開大那一槍。","chapters":[["啟動軸",121],["循環軸",263],["完整演示",374]]},{"members":["尤諾","琳奈","莫寧"],"title":"莫寧上標記，尤諾吃增傷爆發","video":"BV18dkNBBEmq","ref":"","first":[["莫寧","閃避 → 技能格擋（自動接技能二）→ 重擊升空 → 能量變紫開大 → 技能 → 長按普攻打三段自動重擊 → 聲骸。","協奏滿了變奏換琳奈。","閃 E 重擊 R E 長按A Q",true],["琳奈","聲骸 → 技能 → 大招 → 長按普攻蓄到 120 自動衝出 → 跳三次空翻 → 普攻下落。","協奏滿了變奏換尤諾。","Q E R 長按A 跳×3 下落A",true],["尤諾","聲骸 → 技能 →（零鏈莫寧在這裡處決）→ 跳躍切空戰 → 普攻3下 → 技能 → 大招 → 普攻3下 → 技能 → 長按普攻重擊。","生成滿月領域，變奏換莫寧。","Q E (處決) 跳 3A E R 3A E 重擊",true]],"loop":[["莫寧","變奏直接上空 → 大招 → 技能 → 長按普攻打三段自動重擊 → 聲骸。","協奏滿了變奏換琳奈。","R E 長按A Q",true],["琳奈","聲骸 → 技能 → 大招 → 長按普攻衝出 → 跳三次空翻 → 普攻下落。","協奏滿了變奏換尤諾。","Q E R 長按A 跳×3 下落A",true],["尤諾","聲骸 → 技能 →（處決）→ 跳躍切空戰 → 普攻3下 → 技能 → 大招 → 普攻3下 → 技能 → 長按普攻重擊。","生成滿月領域，變奏換莫寧。","Q E (處決) 跳 3A E R 3A E 重擊",true]],"tip":"零鏈莫寧的增傷只有 8 秒，處決留到尤諾入場再打，讓尤諾的爆發吃到。","chapters":[["啟動軸",11],["循環軸",165],["完整演示",260]]},{"members":["尤諾","琳奈","守岸人"],"title":"調整守岸人順序，避免大招 CD 沒好","video":"BV1vriTBNEkY","ref":"","first":[["守岸人","一直普攻，敵人攻擊就閃避 → 敵人準備飛起時重擊 → 技能彈刀 → 聲骸 → 大招。","協奏滿了變奏換琳奈。","連A 閃 重擊 E Q R",true],["琳奈","聲骸 → 技能 → 大招 → 長按普攻蓄滿衝出 → 跳一下 → 長按普攻轉圈 → 跳兩下 → 普攻下落。","下落傷害出來再切，變奏換尤諾。","Q E R 長按A 跳 長按A 跳×2 下落A",true],["尤諾","聲骸 → 技能 → 大招 → 跳躍切弓箭 → 技能兩次 → 普攻3下 → 再普攻3下 → 長按普攻重擊。","協奏滿了先別切，重擊生成滿月領域後變奏換守岸人。","Q E R 跳 2E 3A 3A 重擊",true]],"loop":[["守岸人","一套普攻打滿能量 → 長按普攻重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換琳奈。","連A 重擊 E Q R",true],["琳奈","聲骸 → 技能 → 處決 → 大招 → 長按普攻衝出 → 跳一下 → 長按普攻轉圈 → 跳兩下 → 普攻下落。","下落傷害出來再切，變奏換尤諾。","Q E 處決 R 長按A 跳 長按A 跳×2 下落A",true],["尤諾","聲骸 → 技能 → 大招 → 跳躍切弓箭 → 技能兩次 → 普攻3下 → 再普攻3下 → 長按普攻重擊。","重擊生成滿月領域後變奏換守岸人。","Q E R 跳 2E 3A 3A 重擊",true]],"tip":"技能觸發彈刀能額外加協奏。協奏不夠多半是沒閃避或普攻中斷。琳奈大招增傷容易斷，新手可以等重擊傷害出來再開大。","chapters":[["啟動軸",49],["循環軸",211],["完整演示",312]]},{"members":["奧古斯塔","尤諾","琳奈"],"title":"琳奈彈刀開場，奧古斯塔時停收尾","video":"BV1ppvYBJEm8","ref":"","first":[["琳奈","普攻（敵人攻擊就閃避）打到能量八成 → 敵人要飛下來時技能彈刀 → 大招 → 長按普攻衝出 → 跳三次空翻 → 普攻下落；聲骸隨時放。","協奏滿了變奏換尤諾。","連A E R 長按A 跳×3 下落A Q",true],["尤諾","聲骸 → 技能 → 大招 → 跳上空 → 技能兩次 → 普攻3下 → 長按普攻重擊。","生成滿月領域，變奏換奧古斯塔。","Q E R 跳 2E 3A 重擊",true],["奧古斯塔","長按普攻旋切 → 聲骸 → 技能兩次上空 → 普攻下落時按住普攻 → 落地重擊 → 大招 → 技能三段 → 長按大招開時停 → 連點普攻。","大招收尾打完，變奏換琳奈。","長按A Q 2E 下落A 重擊 R 3E 長按R 連A",true]],"loop":[["琳奈","變奏 → 聲骸 → 技能 → 處決 → 大招 → 長按普攻衝出 → 跳三次空翻 → 普攻下落（效率不到 130 再補一次技能）。","協奏滿了變奏換尤諾。","Q E 處決 R 長按A 跳×3 下落A (E)",true],["尤諾","聲骸 → 技能 → 大招 → 跳上空 → 技能兩次 → 普攻3下 → 長按普攻重擊。","變奏換奧古斯塔。","Q E R 跳 2E 3A 重擊",true],["奧古斯塔","長按普攻旋切 → 聲骸 → 技能兩次上空 → 普攻下落 → 重擊 → 大招 → 技能三段 → 長按大招開時停 → 連點普攻。","變奏換琳奈。","長按A Q 2E 下落A 重擊 R 3E 長按R 連A",true]],"tip":"開場等奧古斯塔刀柄能量長滿再開挑戰，先鎖定敵人。琳奈的聲骸是脫手技，啟動中任何時候放都行。","chapters":[["啟動軸",26],["循環軸",170],["完整演示",275]]},{"members":["嘉貝莉娜","尤諾","守岸人"],"title":"尤諾給重擊增傷，嘉貝莉娜打重擊手法","video":"BV1jF4iz5EWL","ref":"","first":[["嘉貝莉娜","打一套普攻先攢能量。","普攻4出手就切守岸人。","4A",false],["守岸人","普攻一套打滿五格 → 重擊 → 再一次普攻接重擊（兩次閃避可代替）→ 技能 → 聲骸 → 大招。","協奏滿了變奏換尤諾。","連A 重擊 連A 重擊 E Q R",true],["尤諾","聲骸 → 大招 → 跳躍切弓箭 → 技能兩次 → 普攻3下 → 長按普攻重擊。","生成滿月領域，變奏換嘉貝莉娜。","Q R 跳 2E 3A 重擊",true],["嘉貝莉娜","聲骸 → 變奏打完才長按普攻打三段重擊 → 技能進強化 → 大招 → 強化普攻2、3 → 翅膀展開後長按重擊一 → 強化普攻2、3 → 重擊一 → 強化普攻2、3 → 普攻4下攢能量。","回到開頭，變奏換守岸人。","Q 重擊 E R 2A 重擊 2A 重擊 2A 4A",true]],"loop":[["守岸人","普攻一套打滿五格 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換尤諾。","連A 重擊 E Q R",true],["尤諾","聲骸 →（效率 125～130 先補技能）→ 大招 → 跳躍切弓箭 → 技能兩次 → 普攻3下 → 長按普攻重擊。","生成滿月領域，變奏換嘉貝莉娜。","Q (E) R 跳 2E 3A 重擊",true],["嘉貝莉娜","聲骸 → 變奏打完才長按普攻打三段重擊 → 技能進強化 → 大招 → 強化普攻2、3 → 重擊一 → 強化普攻2、3 → 重擊一 → 強化普攻2、3。","變奏換守岸人。","Q 重擊 E R 2A 重擊 2A 重擊 2A",true]],"tip":"等嘉貝莉娜變奏打完再按住普攻，才有普攻二起手把增傷升到 S。強化普攻3要等翅膀完全展開、聽到「嗶」再長按，太早會吃掉展翅傷害。","chapters":[["原理",18],["啟動軸",266],["循環軸",461],["完整演示",559]]},{"members":["尤諾","贊妮","菲比"],"title":"尤諾換掉守岸人，給贊妮重擊增傷","video":"BV16Zp2zzE3e","ref":"","first":[["贊妮","技能（能彈刀最好）。","馬上切菲比。","E",false],["菲比","長按技能進輔助狀態 → 大招 → 技能 → 聲骸 → 普攻3下 → 技能圖示變藍時長按普攻重擊 → 普攻3下（或閃避反擊）→ 重擊 → 技能。","協奏滿了變奏換尤諾。","長按E R E Q 3A 重擊 3A 重擊 E",true],["尤諾","技能 → 大招 → 跳躍切弓箭 → 技能兩次 → 普攻3下 → 長按普攻重擊。","滿月領域一出來馬上變奏換贊妮。","E R 跳 2E 3A 重擊",true],["贊妮","技能 → 大招 → 聲骸 → 普攻兩套 → 焰光掉到刻度線下開第二段大招。","回到開頭，變奏換菲比。","E R Q 連A 連A R2",true]],"loop":[["菲比","長按技能進輔助狀態 → 大招 → 技能 → 聲骸 → 普攻3下 → 重擊 → 普攻3下 → 重擊 → 技能。","協奏滿了變奏換尤諾。","長按E R E Q 3A 重擊 3A 重擊 E",true],["尤諾","技能 → 大招 → 跳躍切弓箭 → 技能兩次 → 普攻3下 → 長按普攻重擊。","滿月領域一出來馬上變奏換贊妮。","E R 跳 2E 3A 重擊",true],["贊妮","技能 → 普攻打滿能量 → 技能 → 大招 → 聲骸 → 普攻兩套 → 第二段大招。","變奏換菲比。","E 連A E R Q 連A 連A R2",true]],"tip":"尤諾的延奏切人就會消失，贊妮這裡只打兩次重擊。三人共鳴效率 120 左右循環最順，這套偏新手輪椅。","chapters":[["啟動軸",61],["循環軸",192],["完整演示",317]]},{"members":["尤諾","夏空","守岸人"],"title":"尤諾和夏空各變奏兩次","video":"BV1p9p2zGEgg","ref":"","first":[["守岸人","普攻一套打滿五格 → 重擊 → 再一次普攻接重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換夏空。","連A 重擊 連A 重擊 E Q R",true],["夏空","聲骸 → 普攻3、4 → 技能 → 普攻2到4 → 閃避取消 → 長按普攻重擊 → 金光爆出就開大。","不用選，直接變奏換尤諾。","Q 2A E 3A 閃 重擊 R",true],["尤諾","聲骸 → 技能 → 大招 → 跳躍切弓箭 → 技能兩次 → 普攻3下 → 長按普攻重擊。","月亮光效一出來變奏換夏空。","Q E R 跳 2E 3A 重擊",true],["夏空","普攻3、4 → 技能 → 普攻2到4 → 閃避 → 長按普攻重擊 →（閃避或普攻補協奏）。","協奏滿了變奏換尤諾。","2A E 3A 閃 重擊 (閃)",true],["尤諾","聲骸 → 技能 → 普攻一套補滿能量 → 跳躍切弓箭 → 技能兩次 → 普攻3下。","回到開頭，變奏換守岸人。","Q E 連A 跳 2E 3A",true]],"loop":[["守岸人","普攻一套打滿五格 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換夏空。","連A 重擊 E Q R",true],["夏空","聲骸 → 普攻3、4 → 技能 → 普攻2到4 → 閃避取消 → 長按普攻重擊 → 開大。","變奏換尤諾。","Q 2A E 3A 閃 重擊 R",true],["尤諾","聲骸 → 技能 → 大招 → 跳躍切弓箭 → 技能兩次 → 普攻3下 → 長按普攻重擊。","變奏換夏空。","Q E R 跳 2E 3A 重擊",true],["夏空","普攻3、4 → 技能 → 普攻2到4 → 閃避 → 長按普攻重擊。","協奏滿了變奏換尤諾。","2A E 3A 閃 重擊 (閃)",true],["尤諾","聲骸 → 技能 → 普攻一套 → 跳躍切弓箭 → 技能兩次 → 普攻3下。","變奏換守岸人。","Q E 連A 跳 2E 3A",true]],"tip":"尤諾弓箭形態攻擊會額外回協奏，夏空技能 CD 短，兩人都打雙變奏。這隊 100 效率也能循環。","chapters":[["啟動軸",65],["循環軸",241],["完整演示",323]]},{"members":["弗洛洛","散華","坎特蕾拉"],"title":"散華延奏給坎特蕾拉，弗洛洛看怪拿音符","video":"BV1UF8xzVEGW","ref":"","first":[["弗洛洛","普攻3下拿音符 → 連點技能拿紫音符 → 聲骸重置 → 普攻3下 → 技能 → 長按普攻重擊 → 大招。","小怪沒死可先讓人偶清掉，再變奏換散華。","3A 2E Q 3A E 重擊 R",true],["散華","技能 → 大招 → 長按普攻，指針到藍區放開 → 聲骸。","協奏滿了變奏換坎特蕾拉。","E R 長按A Q",true],["坎特蕾拉","大招 → 技能 → 長按普攻進蜃境 → 技能二 → 普攻3下 → 技能三 → 聲骸。","協奏滿了變奏換弗洛洛。","R E 長按A E 3A E Q",true]],"loop":[["弗洛洛","變奏後普攻拿音符 → 聲骸重置 → 技能 → 普攻打滿六個音符（單體拿紅、群怪拿紫）→ 長按普攻重擊 → 大招。","變奏換散華。","連A Q E 連A 重擊 R",true],["散華","技能 → 冰出來開大 → 長按普攻，指針到藍區放開 → 聲骸。","變奏換坎特蕾拉。","E R 長按A Q",true],["坎特蕾拉","大招 → 技能 → 長按普攻進蜃境 → 技能二 → 普攻3下 → 技能三 → 聲骸。","變奏換弗洛洛。","R E 長按A E 3A E Q",true]],"tip":"對群拿紫音符、對單拿紅音符。不要讓散華先放完再切弗洛洛打音符，聲骸和強化重擊的 CD 會對不上。","chapters":[["啟動軸",21],["循環軸",127],["常見錯誤",234],["完整演示",308]]},{"members":["弗洛洛","今汐","坎特蕾拉"],"title":"坎特蕾拉變奏給弗洛洛，今汐靠同奏多進場","video":"BV1ix8xzxEhh","ref":"","first":[["坎特蕾拉","大招 → 技能。","馬上切今汐。","R E",false],["今汐","大招 → 技能一 → 聲骸 → 普攻4下 → 技能二升空 → 技能三 → 普攻4下 → 技能四噴一口。","觸發同奏，變奏換坎特蕾拉。","R E Q 4A E E 4A E",true],["坎特蕾拉","技能 → 長按普攻進蜃境 → 技能二 → 普攻3下 → 技能三 → 聲骸。","協奏滿了變奏換弗洛洛。","E 長按A E 3A E Q",true],["弗洛洛","普攻 → 技能三次拿紫音符 → 聲骸重置 → 普攻3下 → 技能 → 長按普攻強化重擊 → 大招。","變奏換今汐。","A 3E Q 3A E 重擊 R",true]],"loop":[["今汐","韶光滿了 → 技能二 → 技能三 → 普攻4下 → 技能四噴一口。","變奏換坎特蕾拉。","E E 4A E",true],["坎特蕾拉","大招 → 技能 → 長按普攻進蜃境 → 技能二 → 普攻3下 → 技能三 → 聲骸。","變奏換弗洛洛。","R E 長按A E 3A E Q",true],["弗洛洛","普攻 → 技能三次拿紫音符 → 聲骸重置 → 普攻3下 → 技能 → 長按普攻強化重擊 → 大招。","變奏換今汐。","A 3E Q 3A E 重擊 R",true]],"tip":"坎特蕾拉的變奏給弗洛洛或今汐都多約 7 萬傷害，這裡給弗洛洛。今汐有同奏，共鳴效率 120～130 就夠。","chapters":[["啟動軸",90],["循環軸",186],["完整演示",263]]},{"members":["露帕","安可","長離"],"title":"沒有布蘭特時，安可頂上火隊","video":"BV14s3az1E4s","ref":"","first":[["長離","大招 → 長按普攻重擊焚身以火。","重擊一出來馬上切露帕。","R 重擊",false],["露帕","技能一 → 技能二 → 大招 → 技能四進賽點沸騰 → 空中普攻2下 → 普攻 → 地面重擊 → 強化技能三。","協奏滿了變奏換安可。","2E R E 2A A 重擊 強E",true],["安可","落地開大 → 技能 → 普攻4段（羊頭出來閃避取消）→ 普攻4段 → 技能或閃避 → 普攻4段 → 熊砸下後放技能。","變奏換長離。","R E 4A 閃 4A E 4A E",true],["長離","普攻2下進心眼 → 普攻 → 技能 → 普攻 → 技能 → 普攻 → 長按普攻焚身以火 → 大招 → 重擊 → 聲骸。","協奏滿了強化變奏換露帕。","2A A E A E A 重擊 R 重擊 Q",true]],"loop":[["露帕","共鳴效率 120 直接開大（110 先放技能一、二）→ 技能四 → 空中普攻2下 → 普攻 → 普攻 → 強化技能三。","協奏滿了變奏換安可。","(2E) R E 2A A A 強E",true],["安可","開大 → 技能 → 普攻4段 → 閃避 → 普攻4段 → 技能或閃避 → 普攻4段 → 技能。","變奏換長離。","R E 4A 閃 4A E 4A E",true],["長離","普攻2下進心眼 → 普攻 → 技能 → 普攻 → 技能 → 普攻 → 長按普攻焚身以火 → 大招 → 重擊。","強化變奏換露帕。","2A A E A E A 重擊 R 重擊",true]],"tip":"還沒抽布蘭特時的替代。安可帶夢魘聲骸、不放聲骸技能，只吃露帕的熱熔加成，讓長離爆發時露帕的增益還在。","chapters":[["啟動軸",78],["循環軸",199],["完整演示",295]]},{"members":["夏空","菲比","守岸人"],"title":"菲比主 C：夏空疊光照","video":"BV1PiJJzFEzE","ref":"","first":[["菲比","閃避 → 技能凍住敵人。","切守岸人。","閃 E",false],["守岸人","普攻一套打滿 → 重擊 → 再一套普攻 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換夏空。","連A 重擊 連A 重擊 E Q R",true],["夏空","普攻3、4 → 能量一漲就放技能 → 普攻2到4 → 閃避取消 → 長按普攻重擊 → 金光爆出就開大 → 連點光照鍵。","光照攻擊自動打出就變奏換菲比。","2A E 3A 閃 重擊 R",true],["菲比","長按普攻重擊 → 能量條出現黃紋時放聲骸 → 落地開大 → 普攻3下 → 普攻出黃圈時長按重擊，共四套（中間可放技能凍怪、閃避反擊後也能直接重擊）。","協奏滿了變奏換守岸人。","重擊 Q R 3A 重擊 3A 重擊 E 3A 重擊 3A 重擊",true]],"loop":[["守岸人","變奏 → 普攻一套打滿五格 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換夏空。","連A 重擊 E Q R",true],["夏空","聲骸 → 普攻2下 → 閃避 → 技能 → 普攻3下 → 閃避 → 長按普攻重擊 → 光爆開大 → 連點光照鍵。","變奏換菲比。","Q 2A 閃 E 3A 閃 重擊 R",true],["菲比","長按普攻重擊 → 聲骸 → 大招 → 普攻3下接重擊打四套。","變奏換守岸人。","重擊 Q R 3A 重擊 3A 重擊 E 3A 重擊 3A 重擊",true]],"tip":"菲比當主 C 疊不滿十層光照，用老光套。夏空練度高用流雲套；練度低用輕雲套，重擊光爆時點一下聲骸，鳥落地再開大。","chapters":[["啟動軸",77],["循環軸",227],["完整演示",320]]},{"members":["贊妮","菲比","守岸人"],"title":"贊妮三終夜：菲比補焰光再打一套","video":"BV1YRVvzzEQv","ref":"","first":[["贊妮","敵人跳起時放盾牌技能一彈刀。","切菲比。","E",false],["菲比","長按技能進輔助狀態 → 大招。","切守岸人。","長按E R",false],["守岸人","一套普攻打滿 → 重擊 → 再一套普攻（注意閃避）→ 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換菲比。","連A 重擊 連A 重擊 E Q R",true],["菲比","空中放聲骸 → 落地技能凍怪 → 普攻3下 → 長按普攻打光柱 → 閃避反擊 → 長按普攻再打光柱。","協奏滿了變奏換贊妮。","Q E 3A 重擊 閃 重擊",true],["贊妮","技能二吃斬擊增益 → 大招 → 聲骸 → 強化普攻一套 → 第二套打到第三段。","第三段命中就合軸切菲比。","E R Q 3A 3A",false],["菲比","長按技能進輔助狀態 → 大招補光照。","切回贊妮。","長按E R",false],["贊妮","再打一套強化普攻（第三個終夜）→ 大招收尾。","回到開頭，變奏換守岸人。","3A R",true]],"loop":[["守岸人","變奏 → 一套普攻打滿 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換菲比。","連A 重擊 E Q R",true],["菲比","空中放聲骸 → 技能凍怪 → 普攻3下 → 光柱 → 普攻3下 → 光柱。","協奏滿了變奏換贊妮。","Q E 3A 重擊 3A 重擊",true],["贊妮","盾牌技能一 → 普攻後坐補滿能量 → 技能二 → 大招 → 聲骸 → 強化普攻一套 → 第二套打到第三段。","第三段命中就合軸切菲比。","E A E R Q 3A 3A",false],["菲比","長按技能 → 大招補光照。","切回贊妮。","長按E R",false],["贊妮","再打一套強化普攻 → 大招收尾。","變奏換守岸人。","3A R",true]],"tip":"技能二、三的彈反要在敵人抬手時按，金光閃過就沒有判定。敵人攻擊頻繁時，可改成技能三彈反接終夜、閃避反擊接終夜、長按技能蓄力出終夜。","chapters":[["彈反與終夜",3],["啟動軸",392],["循環軸",604],["完整演示",731]]},{"members":["贊妮","漂泊者·衍射","守岸人"],"title":"光主補光照，贊妮兩套終夜","video":"BV1QYV3ziEyQ","ref":"","first":[["贊妮","盾牌技能一（能彈刀最好）。","切守岸人。","E",false],["守岸人","一套普攻打滿 → 重擊。","重擊同時切光主。","連A 重擊",false],["漂泊者·衍射","普攻2、3 → 身上出現祥雲時重擊 → 普攻 → 強化技能 → 普攻打衍生攻擊。","切回守岸人。","3A 重擊 A 強E A",false],["守岸人","一套普攻打滿 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換光主。","連A 重擊 E Q R",true],["漂泊者·衍射","聲骸 → 普攻3下 → 祥雲後重擊 → 普攻 → 強化技能 → 普攻衍生攻擊 → 大招。","協奏滿了變奏換贊妮。","Q 3A 重擊 A 強E A R",true],["贊妮","（能量不夠先放盾牌技能、普攻後坐）→ 技能二。","切光主。","(E) (A) E",false],["漂泊者·衍射","強化技能補兩層光照。","切回贊妮。","強E",false],["贊妮","大招 → 強化普攻兩套 → 大招收尾。","回到開頭，變奏換守岸人。","R 3A 3A R",true]],"loop":[["守岸人","變奏 → 一套普攻打滿 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換光主。","連A 重擊 E Q R",true],["漂泊者·衍射","聲骸 → 普攻3下 → 祥雲後重擊 → 普攻 → 強化技能 → 普攻衍生攻擊 → 大招。","協奏滿了變奏換贊妮。","Q 3A 重擊 A 強E A R",true],["贊妮","盾牌技能 → 普攻後坐 → 技能二。","切光主。","E A E",false],["漂泊者·衍射","強化技能補光照。","切回贊妮。","強E",false],["贊妮","大招 → 強化普攻兩套 → 大招收尾。","變奏換守岸人。","R 3A 3A R",true]],"tip":"守岸人沒吃變奏時要兩套普攻加兩次重擊才滿協奏，吃變奏後一套就夠。敵人多動時改用彈反或閃避反擊接強化普攻三。","chapters":[["啟動軸",41],["循環軸",238],["完整演示",363]]},{"members":["贊妮","漂泊者·衍射","維里奈"],"title":"光主先打明晝加攻，開大前補光照","video":"BV1EjVuz6ETS","ref":"","first":[["贊妮","盾牌技能一彈刀。","敵人被禁錮就合軸切光主。","E",false],["漂泊者·衍射","入場自動普攻2 → 普攻3 → 身上出現祥雲時重擊明晝 → 普攻收手回能量 → 強化技能 → 普攻衍生攻擊。","切維里奈。","A A 重擊 A 強E A",false],["維里奈","普攻3到5（敵人出手就閃避）→ 技能 → 聲骸 → 大招（閃避過就不用跳 A）。","協奏滿了變奏換光主。","2A E Q R (跳A)",true],["漂泊者·衍射","聲骸 → 普攻3下 → 祥雲後重擊明晝 → 普攻收手 → 強化技能 → 衍生攻擊 → 大招。","協奏滿了變奏換贊妮。","Q 3A 重擊 A 強E A R",true],["贊妮","技能二吃斬擊增益。","下砸打出就切光主。","E",false],["漂泊者·衍射","強化技能補兩層光照。","切回贊妮。","強E",false],["贊妮","大招 → 強化普攻兩套 → 大招收尾。","協奏滿了變奏換光主。","R 3A 3A R",true]],"loop":[["漂泊者·衍射","變奏 → 強化技能 → 普攻衍生攻擊。","切維里奈。","強E A",false],["維里奈","普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換光主。","2A E Q R 跳A 跳A",true],["漂泊者·衍射","聲骸 → 普攻3下 → 祥雲後重擊明晝 → 普攻收手 → 強化技能 → 衍生攻擊 → 大招。","協奏滿了變奏換贊妮。","Q 3A 重擊 A 強E A R",true],["贊妮","盾牌技能一 → 普攻後坐補滿 → 技能二。","切光主。","E A E",false],["漂泊者·衍射","強化技能補兩層光照。","切回贊妮。","強E",false],["贊妮","大招 → 強化普攻兩套 → 大招收尾。","變奏換光主。","R 3A 3A R",true]],"tip":"光主能量 50 以上放的才是強化技能。烈陽餘燼 6 秒掉一層，贊妮開大前切光主補兩層，才吃得到套裝的十層效果。沒有守岸人時贊妮暴擊率最好往 50% 靠。","chapters":[["光主技巧",22],["啟動軸",154],["循環軸",461],["完整演示",663]]},{"members":["贊妮","菲比","維里奈"],"title":"菲比禁錮合軸，維里奈補協奏","video":"BV1vPVgzqEY9","ref":"","first":[["贊妮","敵人出手前放盾牌技能一彈刀。","敵人被禁錮就合軸切菲比。","E",false],["菲比","點按技能禁錮敵人。","合軸切維里奈。","E",false],["維里奈","入場自動普攻3 → 普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換菲比。","2A E Q R 跳A 跳A",true],["菲比","聲骸 → 長按技能進輔助狀態 → 大招 → 普攻3下 → 普攻出藍圈時長按重擊 → 閃避反擊 → 重擊。","協奏滿了變奏換贊妮。","Q 長按E R 3A 重擊 閃 重擊",true],["贊妮","技能二吃斬擊增益 → 大招 → 聲骸 → 強化普攻一套 → 再一套 → 大招收尾。","回到開頭，變奏換菲比。","E R Q 3A 3A R",true]],"loop":[["菲比","點按技能禁錮敵人。","合軸切維里奈。","E",false],["維里奈","普攻3到5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換菲比。","2A E Q R 跳A 跳A",true],["菲比","聲骸 → 長按技能進輔助狀態 → 大招 → 普攻3下 → 重擊 → 普攻3下 → 重擊。","協奏滿了變奏換贊妮。","Q 長按E R 3A 重擊 3A 重擊",true],["贊妮","盾牌技能一 → 普攻後坐補滿 → 技能二 → 大招 → 強化普攻兩套 → 大招收尾。","變奏換菲比。","E A E R 3A 3A R",true]],"tip":"維里奈入場會自動打普攻3，再點兩下拿光合能量，跳 A 消耗能量能額外回協奏。","chapters":[["啟動軸",68],["循環軸",239],["完整演示",345]]},{"members":["贊妮","菲比","千咲"],"title":"千咲與菲比全力輔助贊妮","video":"BV15BywB3ES7","ref":"","first":[["千咲","鎖定敵人 → 技能後退 → 普攻3 → 普攻4 → 普攻5 → 大招 → 長按技能放強化技能 → 長按普攻打電鋸二、三 → 能量耗完時放聲骸。","起跳時協奏就滿，變奏換菲比。","E A 3A A R 長按E 長按A Q",true],["菲比","長按技能進輔助狀態 → 大招 → 點按技能凍怪 → 普攻3下 → 重擊 → 普攻3下 → 重擊 → 聲骸。","協奏滿了變奏換贊妮。","長按E R E 3A 重擊 3A 重擊 Q",true],["贊妮","聲骸 → 盾牌技能 → 普攻後坐補滿 → 技能二 → 大招 → 強化普攻兩套 → 大招收尾。","協奏滿了變奏換千咲。","Q E A E R 3A 3A R",true]],"loop":[["千咲","技能 → 普攻3 → 普攻4 → 大招 → 點按技能進爆發 → 長按普攻打電鋸二、三 → 聲骸。","起跳時協奏就滿，變奏換菲比。","E A 3A R E 長按A Q",true],["菲比","長按技能進輔助狀態 → 大招 → 點按技能凍怪 → 普攻3下 → 重擊 → 普攻3下 → 重擊 → 聲骸。","變奏換贊妮。","長按E R E 3A 重擊 3A 重擊 Q",true],["贊妮","聲骸 → 盾牌技能 → 普攻後坐 → 技能二 → 大招 → 強化普攻兩套 → 大招收尾。","變奏換千咲。","Q E A E R 3A 3A R",true]],"tip":"菲比帶輕雲、千咲帶奶套時兩人全力輔助贊妮。三人共鳴效率 120 就能循環，贊妮只打兩次終夜，屬於輪椅軸。","chapters":[["啟動軸",50],["循環軸",198]]},{"members":["今汐","坎特蕾拉","維里奈"],"title":"今汐同奏雙入場，坎特蕾拉疊專武","video":"BV1rBZzYYEo2","ref":"","first":[["今汐","技能一彈刀 → 聲骸。","馬上切坎特蕾拉。","E Q",false],["坎特蕾拉","技能一 → 大招。","大招動畫結束切維里奈。","E R",false],["維里奈","入場自動普攻3 → 普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換今汐。","2A E Q R 跳A 跳A",true],["今汐","技能二升空 → 大招 → 技能三 → 空中普攻4下 → 技能四噴一口。","同奏觸發，變奏換坎特蕾拉。","E R E 4A E",true]],"loop":[["坎特蕾拉","普攻打出第三段 → 技能一 → 長按普攻重擊進強化 → 技能二 → 聲骸（疊滿專武）→ 普攻3下 → 技能三感知汲取。","協奏滿了變奏換今汐。","A E 重擊 E Q 3A E",true],["今汐","技能二 → 聲骸 → 技能三 → 普攻4下 → 技能四噴一口。","變奏換坎特蕾拉。","E Q E 4A E",true],["坎特蕾拉","普攻打出第三段 → 大招。","大招動畫結束切維里奈。","A R",false],["維里奈","普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換今汐。","2A E Q R 跳A 跳A",true],["今汐","技能二 →（有大招就開）→ 技能三 → 普攻4下 → 技能四噴一口。","同奏觸發，變奏換坎特蕾拉。","E (R) E 4A E",true]],"tip":"守岸人版本手法差不多。坎特蕾拉效率只有 120 時，變奏後一定要打普攻第三段，不然下一輪大招好不了。循環一、二交替打。","chapters":[["配置",12],["技巧",157],["啟動軸",472],["循環軸",550],["完整演示",749]]},{"members":["菲比","漂泊者·衍射","守岸人"],"title":"老光套菲比主 C，光主接變奏","video":"BV16ZAqezErm","ref":"","first":[["菲比","技能光圈禁錮敵人。","切光主。","E",false],["漂泊者·衍射","入場自動普攻2 → 普攻3 → 祥雲出現時重擊明晝 → 技能 → 普攻回聲。","跳起來就切守岸人。","A A 重擊 E A",false],["守岸人","普攻一套打滿 → 重擊 → 再一套普攻 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換光主。","連A 重擊 連A 重擊 E Q R",true],["漂泊者·衍射","重擊 → 祥雲後普攻打明晝 → 普攻 → 大招 → 靠近敵人放技能 → 普攻回聲 → 聲骸。","協奏滿了變奏換菲比。","重擊 A A R E A Q",true],["菲比","落地長按普攻進打架狀態 → 技能放光圈 → 聲骸化形進光圈 → 大招 → 普攻3下接強化重擊，共四套。","協奏滿了變奏換光主。","長按A E Q R 3A 重擊 3A 重擊 3A 重擊 3A 重擊",true]],"loop":[["漂泊者·衍射","變奏落地 → 技能 → 普攻回聲。","回聲一出來就切守岸人。","E A",false],["守岸人","普攻一套打滿 → 重擊 → 再一套普攻 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換光主。","連A 重擊 連A 重擊 E Q R",true],["漂泊者·衍射","重擊 → 明晝 → 普攻收手 → 大招（小怪時先留著）→ 技能 → 普攻回聲 → 聲骸。","變奏換菲比。","重擊 A A R E A Q",true],["菲比","長按普攻進打架狀態 → 技能 → 聲骸化形 → 大招 → 普攻3下接強化重擊，共四套。","變奏換光主。","長按A E Q R 3A 重擊 3A 重擊 3A 重擊 3A 重擊",true]],"tip":"菲比打架狀態倍率比大招還高，吃滿增益再進。光主每次入場先打重擊明晝加攻。由光主接菲比的變奏，比守岸人接更快滿協奏。","chapters":[["配置",9],["注意事項",71],["啟動軸",134],["循環軸",314],["完整演示",526]]},{"members":["菲比","漂泊者·衍射","維里奈"],"title":"星光套光噪隊：光主維持十層光照","video":"BV1xQKAe4EPY","ref":"","first":[["菲比","技能在敵人腳下放光圈凍住。","馬上切光主。","E",false],["漂泊者·衍射","自動普攻2 → 普攻3 → 祥雲時重擊明晝 → 普攻收手 → 大招 → 強化技能 → 普攻回聲。","回聲出來切維里奈。","A 重擊 A R 強E A",false],["維里奈","入場自動普攻3 → 普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換光主。","2A E Q R 跳A 跳A",true],["漂泊者·衍射","普攻3下 → 明晝 → 普攻收手回滿 → 強化技能補到十層光照 → 普攻回聲。","協奏滿了變奏換菲比。","3A 重擊 A 強E A",true],["菲比","長按普攻進打架狀態 → 技能 → 大招 → 普攻3下 → 強化重擊 → 普攻3下 → 強化重擊。","光照開始掉就切光主。","長按A E R 3A 重擊 3A 重擊",false],["漂泊者·衍射","強化技能補光照 → 普攻回聲。","切回菲比。","強E A",false],["菲比","普攻3下 → 強化重擊，再一次。","協奏滿了變奏換光主。","3A 重擊 3A 重擊",true]],"loop":[["漂泊者·衍射","變奏 → 普攻3下 → 明晝 → 普攻收手 → 大招。","切維里奈。","3A 重擊 A R",false],["維里奈","普攻3到5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換光主。","2A E Q R 跳A 跳A",true],["漂泊者·衍射","明晝 → 強化技能補光照 → 普攻回聲。","協奏滿了變奏換菲比。","3A 重擊 A 強E A",true],["菲比","長按普攻進打架狀態 → 技能 → 大招 → 普攻3下 → 強化重擊 → 普攻3下 → 強化重擊。","切光主。","長按A E R 3A 重擊 3A 重擊",false],["漂泊者·衍射","強化技能補光照 → 普攻回聲。","切回菲比。","強E A",false],["菲比","普攻3下 → 強化重擊，再一次。","變奏換光主。","3A 重擊 3A 重擊",true]],"tip":"星光套要讓敵人維持十層光照。光主能量 50 時放強化技能會附加微光，九秒內光照不掉。兩人的聲骸是脫手技，敵人有光照時隨時放。","chapters":[["配置",3],["啟動軸",163],["循環軸",533],["完整演示",660]]},{"members":["椿","洛可可","守岸人"],"title":"椿雙變奏，守岸人空中下落省一套","video":"BV1kq5rzuEgV","ref":"","first":[["洛可可","技能先拿 100 能量。","切守岸人。","E",false],["守岸人","普攻一套打滿 → 重擊 → 再一套普攻 → 重擊 → 技能 → 聲骸 → 大招。","協奏滿了變奏換椿。","連A 重擊 連A 重擊 E Q R",true],["椿","白椿（打群怪可進紅椿）→ 長按普攻轉圈疊紅椿雷到十層。","協奏快滿前就切洛可可，讓她正常入場。","長按A",false],["洛可可","普攻下砸 → 長按普攻蓄到第二格放開衝出 → 三段下砸 → 大招 → 聲骸。","協奏滿了變奏換椿。","A 長按A 3A R Q",true],["椿","大招 → 一日花 → 長按普攻轉圈耗完能量 →（離場前放聲骸）。","協奏滿了變奏換守岸人。","R 一日花 長按A Q",true]],"loop":[["守岸人","變奏 → 普攻一套打滿五格。","馬上切洛可可。","連A",false],["洛可可","長按普攻蓄到第一格放開衝出。","升空就切守岸人。","長按A",false],["守岸人","入場自動空中下落消耗能量 → 技能 → 聲骸 → 大招。","協奏滿了變奏換椿。","E Q R",true],["椿","長按普攻轉圈疊紅椿雷。","協奏快滿前切洛可可。","長按A",false],["洛可可","普攻下砸 → 技能 →（閃避取消龍捲）→ 三段下砸 → 大招 → 聲骸。","協奏滿了變奏換椿。","A E (閃) 3A R Q",true],["椿","大招 → 一日花 → 長按普攻轉圈耗完能量。","變奏換守岸人。","R 一日花 長按A",true]],"tip":"椿啟動期太長會吃掉副 C 的延奏，所以打雙變奏。守岸人五格滿時空中下落一樣能消耗能量。洛可可效率最好往 140 靠，下砸打空就不會滿大招。","chapters":[["配置",61],["角色技巧",219],["啟動軸",322],["循環軸",513],["注意事項",641],["完整演示",710]]},{"members":["椿","洛可可","維里奈"],"title":"維里奈補協奏，洛可可聚怪","video":"BV1y2fJYJEad","ref":"","first":[["洛可可","技能拿 100 能量。","切維里奈。","E",false],["維里奈","入場自動普攻3 → 普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換椿。","2A E Q R 跳A 跳A",true],["椿","技能進紅椿 → 長按普攻轉圈疊滿十層紅椿雷 → 快下砸時技能退回白椿。","協奏沒滿，切洛可可。","E 長按A E",false],["洛可可","長按普攻蓄到第二格放開衝出 → 三段下砸（可邊砸邊移動聚怪）→ 大招 → 聲骸。","協奏滿了變奏換椿。","長按A 3A R Q",true],["椿","普攻清小怪 → 大怪出來先開大 → 一日花 → 長按普攻打完 → 聲骸 → 下砸 → 第二段聲骸。","協奏滿了變奏換維里奈。","R 一日花 長按A Q 下落A Q",true]],"loop":[["維里奈","變奏 → 普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換椿。","2A E Q R 跳A 跳A",true],["椿","技能進紅椿 → 長按普攻轉圈 → 技能退回白椿。","切洛可可。","E 長按A E",false],["洛可可","技能直接回到 300 能量 →（閃避取消龍捲）→ 三段下砸 → 大招 → 聲骸。","協奏滿了變奏換椿。","E (閃) 3A R Q",true],["椿","大招 → 一日花 → 長按普攻打兩套 → 聲骸兩次。","變奏換維里奈。","R 一日花 長按A 長按A Q Q",true]],"tip":"洛可可暴擊率堆到 70%，大招才能給全隊加滿 200 攻擊。椿每消耗 10 點紅椿蕊回 4 點協奏。","chapters":[["配置",6],["啟動軸",135],["循環軸",371],["完整演示",507]]},{"members":["珂萊塔","燈燈","維里奈"],"title":"沒有折枝時，燈燈頂上","video":"BV1qWrGYgEkZ","ref":"","first":[["珂萊塔","技能一段拿三顆子彈 → 技能二段。","二段可以合軸，放出就切維里奈。","E E",false],["維里奈","入場自動普攻3 → 普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換燈燈。","2A E Q R 跳A 跳A",true],["燈燈","強化技能前撲 → 爪子打中再開大 → 普攻一套回滿紅光 → 強化技能後撤 → 閃避跑起來射光 → 聲骸。","協奏滿了變奏換珂萊塔。","強E R 連A 強E 閃 Q",true],["珂萊塔","空中長按普攻 → 落地重擊末路踐行 → 大招 → 普攻四槍死兆 → 第五槍 → 技能一段 → 技能二段攢能量 → 聲骸。","變奏換燈燈。","長按A R 4A A E E Q",true]],"loop":[["燈燈","變奏 → 強化技能前撲。","撲過去再撲時切維里奈。","強E",false],["維里奈","普攻4、5 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換燈燈。","2A E Q R 跳A 跳A",true],["燈燈","強化技能前撲 → 撲中開大 → 普攻一套 → 強化技能後撤 → 閃避射兩三次 → 聲骸。","協奏滿了變奏換珂萊塔。","強E R 連A 強E 閃 Q",true],["珂萊塔","技能一段 → 技能二段 → 空中攻擊 → 落地重擊 → 大招 → 四槍死兆 → 第五槍 → 技能一段 → 技能二段 → 聲骸。","變奏換燈燈。","E E 長按A R 4A A E E Q",true]],"tip":"燈燈的增益只有 10 秒，珂萊塔第五槍吃不到，影響不大。燈燈爪子沒打中就開大會吞傷害。維里奈效率建議 230，敵人多動時才不卡手。","chapters":[["配置",15],["啟動軸",132],["循環軸",419],["完整演示",558]]},{"members":["椿","散華","維里奈"],"title":"散華延奏加普攻，椿一日花爆發","video":"BV1fgU6YME8b","ref":"","first":[["散華","技能 → 大招 → 長按普攻，指針到藍區放開。","散華衝出去後切維里奈。","E R 長按A",false],["維里奈","普攻3下 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換椿。","3A E Q R 跳A 跳A",true],["椿","技能進紅椿 → 長按普攻轉圈 → 普攻打完放技能退回白椿。","切散華。","E 長按A E",false],["散華","技能 → 協奏滿放聲骸。","鹿起飛就變奏換椿。","E Q",true],["椿","大招取消空中狀態 → 連點聲骸四次 → 一日花 → 技能進紅椿 → 長按普攻轉圈 → 技能退回白椿。","協奏滿了變奏換散華。","R Q 一日花 E 長按A E",true]],"loop":[["散華","技能 → 大招 → 長按普攻重擊。","衝出去後切維里奈。","E R 長按A",false],["維里奈","普攻3下 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換椿。","3A E Q R 跳A 跳A",true],["椿","技能進紅椿 → 長按普攻轉圈 → 技能退回白椿。","切散華。","E 長按A E",false],["散華","技能 → 聲骸。","鹿起飛就變奏換椿。","E Q",true],["椿","大招 → 聲骸 → 一日花 → 技能進紅椿 → 長按普攻 → 技能退回白椿。","變奏換散華。","R Q 一日花 E 長按A E",true]],"tip":"散華延奏只持續 14 秒，椿的一日花爆發要放在散華變奏之後。手機玩家等散華大招動畫結束再長按普攻。","chapters":[["配置",16],["啟動軸",126],["循環軸",262],["完整演示",349]]},{"members":["椿","白芷","散華"],"title":"白芷開大取消入場，椿吃散華延奏","video":"BV1mHSMYeEDW","ref":"","first":[["椿","標記敵人 → 聲骸。","切散華。","Q",false],["散華","技能 → 大招 → 長按普攻，指針到藍區放開。","切白芷。","E R 長按A",false],["白芷","直接開大取消入場攻擊 → 普攻4次疊滿念意 → 技能 → 普攻打滿協奏 → 聲骸。","協奏滿了變奏換椿。","R 4A E 連A Q",true],["椿","技能進紅椿 → 長按普攻打一套 → 技能。","協奏滿之前就切散華。","E 長按A E",false],["散華","技能（協奏不夠就補普攻）→ 聲骸。","鹿起飛就變奏換椿。","E Q",true],["椿","大招 → 一日花 → 長按普攻打兩套白椿 → 下落前放聲骸。","協奏滿了變奏換散華。","R 一日花 長按A 長按A Q",true]],"loop":[["散華","落地技能 → 大招 → 長按普攻引爆冰。","切白芷。","E R 長按A",false],["白芷","直接開大 → 普攻補滿念意 → 技能 → 普攻打滿協奏 → 聲骸。","協奏滿了變奏換椿。","R A E 連A Q",true],["椿","技能進紅椿 → 長按普攻一套 → 技能退回白椿。","協奏滿之前就切散華。","E 長按A E",false],["散華","技能 → 聲骸。","鹿起飛就變奏換椿。","E Q",true],["椿","大招 → 一日花 → 長按普攻打兩套白椿 → 聲骸。","變奏換散華。","R 一日花 長按A 長按A Q",true]],"tip":"白芷入場用大招取消甩球攻擊比較快。白芷大招沒好，多半是上一輪協奏滿了還多閃避。帶無冠者時，椿變奏後先開大取消空中狀態，再放聲骸並閃避取消。","chapters":[["配置",10],["啟動軸",127],["完整演示",457],["無冠者版本",568]]},{"members":["相里要","吟霖","維里奈"],"title":"吟霖延奏給相里要的大招","video":"BV16NpaeuERz","ref":"","first":[["相里要","標記敵人，等伏痕第一套攻擊打完 → 技能一。","切吟霖。","E",false],["吟霖","長按普攻重擊。","切維里奈。","重擊",false],["維里奈","普攻3下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換吟霖。","3A E R Q 跳A 跳A",true],["吟霖","技能 → 大招取消後搖 → 長按普攻 → 技能二段。","切相里要。","E R 重擊 E",false],["相里要","放六段聲骸。","切吟霖。","Q×6",false],["吟霖","長按普攻觸發切面魅影 → 聲骸。","協奏滿了變奏換相里要。","重擊 Q",true],["相里要","技能 → 重擊 → 大招（吃滿雷套）→ 技能三 → 空中攻擊 → 技能四 → 普攻3下攢能量 → 技能四 → 技能三 → 空中攻擊 → 技能四。","變奏換吟霖。","E 重擊 R E A E 3A E E A E",true]],"loop":[["吟霖","變奏 → 重擊 → 技能 → 大招。","切維里奈。","重擊 E R",false],["維里奈","普攻 → 技能 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換吟霖。","3A E Q 跳A 跳A",true],["吟霖","變奏入場。","直接切相里要。","",false],["相里要","放六段聲骸。","切吟霖。","Q×6",false],["吟霖","長按普攻觸發切面魅影 → 聲骸。","協奏滿了變奏換相里要。","重擊 Q",true],["相里要","技能 → 重擊 → 大招 → 三段爆發。","變奏換吟霖。","E 重擊 R E A E 3A E E A E",true]],"tip":"相里要先放技能和重擊再開大，大招才吃得到雷套。相里要效率 110～120、吟霖 140 以上比較不卡手。","chapters":[["配置",29],["手法",104],["完整演示",250]]},{"members":["守岸人","相里要","吟霖"],"title":"相里要爆發後守岸人還能打洞悉","video":"BV1JBxYe7E8P","ref":"","first":[["相里要","標記敵人 → 技能。","切守岸人。","E",false],["守岸人","普攻4次 → 重擊引爆晶體。","切吟霖。","4A 重擊",false],["吟霖","技能 → 大招 → 長按普攻重擊兩次 → 技能二段。","切守岸人。","E R 重擊 重擊 E",false],["守岸人","普攻4次 → 重擊 → 技能 → 大招 → 聲骸。","協奏滿了變奏換吟霖。","4A 重擊 E R Q",true],["吟霖","變奏入場。","直接切相里要。","",false],["相里要","放六段聲骸。","切回吟霖。","Q×6",false],["吟霖","長按重擊觸發切面魅影 → 聲骸。","變奏換相里要。","重擊 Q",true],["相里要","技能 → 重擊 → 大招 → 三段爆發。","變奏換守岸人。","E 重擊 R E A E 3A E E A E",true]],"loop":[["守岸人","洞悉入場 → 普攻4次 → 重擊引爆晶體。","切吟霖。","4A 重擊",false],["吟霖","技能 → 大招 → 兩次重擊 → 技能二段。","切守岸人。","E R 重擊 重擊 E",false],["守岸人","技能 → 大招 → 聲骸。","協奏滿了變奏換吟霖。","E R Q",true],["吟霖","變奏入場。","直接切相里要。","",false],["相里要","放六段聲骸。","切回吟霖。","Q×6",false],["吟霖","長按重擊觸發切面魅影 → 聲骸。","變奏換相里要。","重擊 Q",true],["相里要","技能 → 重擊 → 大招 → 三段爆發。","變奏換守岸人。","E 重擊 R E A E 3A E E A E",true]],"tip":"守岸人效率要 230。相里要放完聲骸要先放技能和重擊再開大，才吃得到雷套。","chapters":[["配置",10],["啟動軸",66],["循環軸",130]]},{"members":["相里要","散華","維里奈"],"title":"散華速切，讓相里要更常開大","video":"BV18f421i7WB","ref":"","first":[["相里要","標記敵人 → 放六段聲骸觸發效果。","切維里奈。","Q×6",false],["維里奈","技能 → 聲骸 → 大招攢協奏。","切回相里要。","E Q R",false],["相里要","技能 → 重擊 → 大招 → 技能三 → 空中攻擊 → 技能四 → 普攻3下 → 技能四 → 技能三 → 空中攻擊 → 技能四。","協奏滿了變奏換散華。","E 重擊 R E A E 3A E E A E",true],["散華","技能 → 大招 → 重擊引爆冰。","切維里奈。","E R 長按A",false],["維里奈","普攻3下 → 跳起普攻兩下。","協奏滿了變奏換散華。","3A 跳A 跳A",true],["散華","聲骸。","變奏換相里要。","Q",true],["相里要","六段聲骸 → 重擊 → 技能 → 大招 → 三段爆發。","變奏換散華。","Q×6 重擊 E R E A E 3A E E A E",true]],"loop":[["散華","變奏 → 技能 → 大招 → 重擊引爆冰。","切維里奈。","E R 長按A",false],["維里奈","普攻3下 → 技能 → 聲骸 → 大招 → 跳起普攻兩下。","協奏滿了變奏換散華。","3A E Q R 跳A 跳A",true],["散華","聲骸。","變奏換相里要。","Q",true],["相里要","六段聲骸 → 技能 → 重擊 → 大招 → 三段爆發。","變奏換散華。","Q×6 E 重擊 R E A E 3A E E A E",true]],"tip":"散華的普攻延奏對相里要幫助不大，好處是速切不佔場，讓相里要更頻繁開大。","chapters":[["配置",29],["手法",96],["完整演示",301]]},{"members":["今汐","吟霖","維里奈"],"title":"金銀花：今汐兩口龍息一輪","video":"BV1js421M7g1","ref":"","first":[["今汐","技能。","切吟霖。","E",false],["吟霖","技能。","切維里奈。","E",false],["維里奈","普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換今汐。","2A E R Q 跳A 跳A",true],["今汐","聲骸 → 技能 → 大招 → 技能三 → 普攻4下 → 技能四噴第一口。","變奏換吟霖。","Q E R E 4A E",true],["吟霖","技能 → 大招 → 普攻3下 → 技能二段 → 長按重擊觸發被動 → 聲骸。","變奏換今汐。","E R 3A E 重擊 Q",true],["今汐","技能 → 普攻3下 → 技能 → 技能四噴第二口。","切維里奈。","E 3A E E",false]],"loop":[["維里奈","技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換今汐。","E R Q 跳A 跳A",true],["今汐","聲骸 → 技能 → 技能三 → 普攻4下 → 技能四噴一口。","變奏換吟霖。","Q E E 4A E",true],["吟霖","技能 → 大招 → 普攻3下 → 技能二段 → 長按重擊 → 聲骸。","變奏換今汐。","E R 3A E 重擊 Q",true],["今汐","技能 →（有大就開）→ 技能三 → 普攻4下 → 技能四噴第二口。","切維里奈。","E (R) E 4A E",false]],"tip":"這是影片裡較簡單的第一套。今汐有大就開，有聲骸先放聲骸再放技能，幫今汐疊層。手速快可用第二套：吟霖連放兩次技能補協奏，切人更頻繁。","chapters":[["配置",15],["簡單手法",275],["進階手法",394]]},{"members":["今汐","莫特斐","白芷"],"title":"冷空氣：白芷開大取消入場後搖","video":"BV1vm421G75a","ref":"","first":[["今汐","聲骸 → 技能。","切莫特斐。","Q E",false],["莫特斐","入場自動攻擊 → 大招。","切白芷。","R",false],["白芷","球打到敵人瞬間開大取消後搖 → 普攻4次疊滿念意 → 技能 → 聲骸。","協奏滿了變奏換莫特斐。","R 4A E Q",true],["莫特斐","技能兩次 → 普攻打滿協奏 → 大招 → 技能 → 聲骸。","協奏滿了變奏換今汐。","E E 連A R E Q",true],["今汐","聲骸 → 技能 → 技能 → 大招 → 技能四噴一口 → 普攻4下 → 技能。","切白芷。","Q E E R E 4A E",false]],"loop":[["白芷","球打到時開大 → 普攻4次 → 技能 → 聲骸。","協奏滿了變奏換莫特斐。","R 4A E Q",true],["莫特斐","大招 → 技能 → 普攻打滿協奏 → 聲骸。","協奏滿了變奏換今汐。","R E 連A Q",true],["今汐","聲骸 → 技能 → 技能 →（大好就開）→ 普攻 → 技能四噴一口。","切白芷。","Q E E (R) 4A E",false]],"tip":"今汐入場先放聲骸再放技能，多疊韶光。白芷放技能前先普攻四次疊滿念意，回更多協奏。白芷效率 240 才能每輪開大，不然兩輪一次。連招是思路，實戰該閃就閃。","chapters":[["配置",29],["思路",232],["手法",368],["課堂作業",569]]},{"members":["長離","今汐","維里奈"],"title":"小長今：照順序切，手機也好打","video":"BV1Dy411i7r1","ref":"","first":[["長離","開場普攻3下 → 普攻4、5段攢協奏。","切維里奈。","3A 2A",false],["維里奈","普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","2A E R Q 跳A 跳A",true],["長離","心眼衝 → 落地三段聲骸 → 大招 → 重擊消耗離火 → 技能落地普攻心眼針 → 技能落地普攻心眼針 →（不夠補兩下普攻）。","協奏滿了變奏換今汐。","Q×3 R 重擊 E A E A",true],["今汐","技能 → 聲骸 → 大招 → 技能三 → 普攻4下 → 技能四噴一口。","同奏觸發換長離。","E Q R E 4A E",true],["長離","心眼衝 → 落地普攻兩下 → 心眼針疊滿離火 → 重擊。","切維里奈。","2A A 重擊",false]],"loop":[["維里奈","普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","2A E R Q 跳A 跳A",true],["長離","心眼衝 → 三段聲骸 → 大招 → 重擊 → 技能落地心眼針 ×2。","協奏滿了變奏換今汐。","Q×3 R 重擊 E A E A",true],["今汐","技能 → 聲骸 → 大招 → 技能三 → 普攻4下 → 技能四噴一口。","同奏觸發換長離。","E Q R E 4A E",true],["長離","心眼衝 → 落地普攻兩下 → 心眼針 → 重擊消耗離火。","切維里奈。","2A A 重擊",false]],"tip":"沒有合軸技巧，順著切就好。閃避讓協奏提早滿不用管，照流程走。","chapters":[["配置",34],["手法",175]]},{"members":["長離","散華","維里奈"],"title":"離花散：散華速切，長離吃延奏","video":"BV1M142187AT","ref":"","first":[["長離","入場直接開大 → 重擊消耗四層離火。","切散華。","R 重擊",false],["散華","技能 → 大招 → 重擊引爆冰。","切維里奈。","E R 長按A",false],["維里奈","自動普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","E R Q 跳A 跳A",true],["長離","心眼衝 → 落地後技能 → 落地心眼針 → 三段聲骸。","第三段抬手就切散華。","E A Q×3",false],["散華","技能 → 聲骸。","變奏換長離。","E Q",true],["長離","心眼衝 → 落地技能 → 心眼針 → 重擊 → 圈圈傷害出來再開大 → 重擊。","變奏換散華。","E A 重擊 R 重擊",true]],"loop":[["散華","技能 → 大招 → 重擊引爆冰。","切維里奈。","E R 長按A",false],["維里奈","普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","2A E R Q 跳A 跳A",true],["長離","心眼衝 → 落地技能 → 心眼針 → 三段聲骸。","第三段抬手切散華。","E A Q×3",false],["散華","技能 → 聲骸。","變奏換長離。","E Q",true],["長離","心眼衝 → 落地技能 → 心眼針 → 重擊 → 大招 → 重擊。","變奏換散華。","E A 重擊 R 重擊",true]],"tip":"心眼衝要等落地再放技能，空中放的話大招會卡在冷卻。重擊 → 大招 → 重擊時，第一下重擊的圈圈傷害出來再開大。","chapters":[["配置",23],["手法講解",105],["完整演示",274]]},{"members":["長離","桃祈","維里奈"],"title":"桃祈三段普攻速切","video":"BV1eGHWeBEkw","ref":"","first":[["長離","開場直接開大（也可先切維里奈）。","切維里奈。","R",false],["維里奈","大招 → 普攻3下 → 技能 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","R 3A E Q 跳A 跳A",true],["長離","心眼衝 → 落地 → 三段聲骸。","第三段抬手切桃祈。","A Q×3",false],["桃祈","技能 → 大招 → 聲骸。","聲骸起飛就切長離。","E R Q",false],["長離","大招 → 重擊 → 技能落地心眼針 ×2 → 普攻4次。","協奏滿了變奏換桃祈。","R 重擊 E A E A 4A",true]],"loop":[["桃祈","普攻3下。","切維里奈。","3A",false],["維里奈","普攻3下 → 技能 → 大招 → 跳起普攻兩下。","變奏換桃祈。","3A E R 跳A 跳A",true],["桃祈","普攻3下。","切長離。","3A",false],["長離","三段聲骸。","切桃祈。","Q×3",false],["桃祈","技能 → 大招 → 普攻兩下 → 聲骸。","變奏換長離。","E R 2A Q",true],["長離","空中技能 → 落地心眼針 → 重擊消耗離火 → 大招 → 重擊 → 技能落地心眼針 → 普攻4次。","協奏滿了變奏換桃祈。","E A 重擊 R 重擊 E A 4A",true]],"tip":"桃祈的副詞條全堆防禦。收尾時不用打完整循環，讓長離站場收掉就好。","chapters":[["配置",11],["手法講解",146],["完整演示",300]]},{"members":["守岸人","漂泊者·湮滅","長離"],"title":"守岸人零鏈，增益全程覆蓋","video":"BV1WT4Ke2E6C","ref":"","first":[["漂泊者·湮滅","標記敵人 → 技能。","切長離。","E",false],["長離","技能 → 落地普攻心眼針。","切守岸人。","E A",false],["守岸人","普攻4次 → 重擊引爆晶體。","切長離。","4A 重擊",false],["長離","技能 → 落地心眼針。","切守岸人。","E A",false],["守岸人","普攻4次 → 重擊 → 技能 → 大招 → 聲骸。","協奏滿了變奏換長離。","4A 重擊 E R Q",true],["長離","心眼衝 → 空中技能 → 落地心眼針 → 三段聲骸 → 重擊 → 大招 → 重擊。","變奏換湮滅主角。","E A Q×3 重擊 R 重擊",true],["漂泊者·湮滅","技能 → 重擊進暗湧 → 技能 → 普攻5次 → 閃避 → 普攻5次 → 大招 → 聲骸。","變奏換長離。","E 重擊 E 5A 閃 5A R Q",true]],"loop":[["長離","心眼衝 → 空中技能 → 落地心眼針。","切守岸人。","E A",false],["守岸人","普攻4次 → 重擊引爆晶體。","切湮滅主角。","4A 重擊",false],["漂泊者·湮滅","技能。","切守岸人。","E",false],["守岸人","普攻4次 → 重擊 → 技能 → 大招 → 聲骸。","協奏滿了變奏換長離。","4A 重擊 E R Q",true],["長離","心眼衝 → 空中技能 → 落地心眼針 → 三段聲骸 → 重擊 → 大招 → 重擊。","變奏換湮滅主角。","E A Q×3 重擊 R 重擊",true],["漂泊者·湮滅","技能 → 重擊進暗湧 → 技能 → 普攻5次 →（閃避）→ 普攻5次 → 大招 → 聲骸。","變奏換長離。","E 重擊 E 5A (閃) 5A R Q",true]],"tip":"守岸人效率要 230，大招增益幾乎全程覆蓋。湮滅主角面板效率 110 就好，守岸人固有技能會再加 10%。","chapters":[["配置",7],["啟動軸",83],["循環軸",137],["完整演示",233]]},{"members":["長離","折枝","維里奈"],"title":"折枝三隻鶴，長離四層離火","video":"BV1jr421M7BA","ref":"","first":[["折枝","普攻3次。","切維里奈。","3A",false],["維里奈","技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","E R Q 跳A 跳A",true],["長離","心眼衝 → 空中技能 → 落地普攻心眼針。","切折枝。","E A",false],["折枝","普攻3次 → 技能 → 普攻放出三隻鶴。","切長離。","3A E A",false],["長離","三段聲骸。","第三段抬手切折枝。","Q×3",false],["折枝","技能三次消掉鶴 → 大招 → 聲骸。","協奏滿了變奏換長離。","E E E R Q",true],["長離","心眼衝 → 空中技能 → 落地心眼針 → 重擊 → 大招 → 重擊。","協奏滿了變奏換折枝。","E A 重擊 R 重擊",true]],"loop":[["折枝","變奏入場，能量漲一半。","直接切維里奈。","",false],["維里奈","普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","2A E R Q 跳A 跳A",true],["長離","心眼衝 → 空中技能 → 落地心眼針。","切折枝。","E A",false],["折枝","普攻3次 → 技能 → 普攻放鶴。","切長離。","3A E A",false],["長離","三段聲骸。","第三段抬手切折枝。","Q×3",false],["折枝","技能三次消掉鶴 → 大招 → 聲骸。","協奏滿了變奏換長離。","E E E R Q",true],["長離","心眼衝 → 空中技能 → 落地心眼針 → 重擊 → 大招 → 重擊。","變奏換折枝。","E A 重擊 R 重擊",true]],"tip":"折枝三費聲骸帶冷凝或攻擊，不要帶效率，126 左右就夠。","chapters":[["配置",15],["手法講解",142],["完整演示",330]]},{"members":["安可","長離","維里奈"],"title":"花心羊：羊、聲骸、心眼衝都能合軸","video":"BV1cm42137Dz","ref":"","first":[["安可","技能。","小羊開始攻擊就切長離。","E",false],["長離","技能 → 落地心眼針。","衝出去就切維里奈。","E A",false],["維里奈","普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","2A E R Q 跳A 跳A",true],["長離","心眼衝 → 空中技能 → 落地心眼針。","三層離火就切安可。","E A",false],["安可","普攻3段 → 三段聲骸。","第三段抬手切長離。","3A Q×3",false],["長離","三段聲骸。","第三段抬手切安可。","Q×3",false],["安可","技能。","羊放出就切長離。","E",false],["長離","技能 → 心眼針 → 重擊 → 大招 → 重擊。","協奏滿了變奏換安可。","E A 重擊 R 重擊",true],["安可","大招 → 技能 → 普攻一套 → 閃避 → 普攻一套 → 技能 → 閃避 → 普攻一套。","協奏滿了變奏換長離。","R E 連A 閃 連A E 閃 連A",true]],"loop":[["長離","心眼衝 → 空中技能 → 落地心眼針（兩層離火）。","切維里奈。","E A",false],["維里奈","普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻兩下。","協奏滿了變奏換長離。","2A E R Q 跳A 跳A",true],["長離","心眼衝 → 空中技能 → 落地心眼針。","切安可。","E A",false],["安可","三段聲骸。","第三段抬手切長離。","Q×3",false],["長離","三段聲骸。","第三段抬手切安可。","Q×3",false],["安可","技能。","羊放出就切長離。","E",false],["長離","重擊 → 大招 → 重擊。","協奏滿了變奏換安可。","重擊 R 重擊",true],["安可","大招 → 技能 → 三套普攻（中間閃避）→ 技能。","協奏滿了變奏換長離。","R E 連A 連A 連A E",true]],"tip":"三個合軸技巧：安可小羊開打就能切人；安可、長離的聲骸第三段抬手就能切；長離心眼針衝出去就能切。","chapters":[["配置",23],["合軸技巧",150],["慢速講解",243],["快速演示",536]]}]) if(!matching(entry.members)){rotationBook.push(entry);laoerSubs.add(entry)}
// B站字幕補軸 開始
for(const entry of [{"members": ["穗穗", "緋雪", "洛瑟菈"], "title": "緋洛穗 · 25 秒一次合軸", "video": "BV1SG3x6nEoJ", "ref": "", "by": "問號七月三-老號", "first": [["穗穗", "長按普攻打滿回路（途中放聲骸）→ 技能高亮就放、進強化 → 下落攻擊 → 普攻到第三段。", "第三段時直接切緋雪。", "長按A Q E 下落A 3A", false], ["緋雪", "普攻拿一格回路。", "切人冷卻一轉好就切回穗穗。", "A", false], ["穗穗", "第四段普攻補滿回路 → 大招。", "協奏滿了變奏換洛瑟菈。", "a4 R", true], ["洛瑟菈", "長按技能聚焦（途中放聲骸）→ 完美聚焦後大招 → 按住普攻打完。", "變奏換緋雪。", "長按E Q R 長按A", true], ["緋雪", "變奏時按住普攻自動射箭 → 大招 → 普攻兩下 → 處決 → 普攻第3～5段 → 穿過敵人時連放兩次技能 → 三段居合＋重擊 → 二段大招。", "回到開頭，變奏換穗穗。", "長按A R 2A 處決 3A 2E 3居合 重擊 R2", true]], "loop": [["穗穗", "變奏下落攻擊 → 普攻到第三段。", "第三段時直接切緋雪。", "下落A 3A", false], ["緋雪", "普攻拿一格回路。", "切人冷卻一轉好就切回穗穗。", "A", false], ["穗穗", "第四段普攻補滿回路 → 大招。", "協奏滿了變奏換洛瑟菈。", "a4 R", true], ["洛瑟菈", "長按技能聚焦（途中放聲骸）→ 完美聚焦後大招 → 按住普攻打完。", "變奏換緋雪。", "長按E Q R 長按A", true], ["緋雪", "變奏時按住普攻自動射箭 → 大招 → 普攻兩下 → 處決 → 普攻第3～5段 → 穿過敵人時連放兩次技能 → 三段居合＋重擊 → 二段大招。", "回到開頭，變奏換穗穗。", "長按A R 2A 處決 3A 2E 3居合 重擊 R2", true]], "tip": "穗穗共鳴效率至少 260%，緋雪 115%。普攻第三段切緋雪拿一格回路，冷卻一好就切回接第四段；沒接上就重打普攻補滿。", "chapters": []}, {"members": ["秧秧·玄翎", "莫特斐", "穗穗"], "title": "秧莫穗 · 4R 輪椅軸", "video": "BV1F3Gg6fEgd", "ref": "", "by": "鳴潮派派", "first": [["穗穗", "技能起手 → 普攻3下 → 強化技能進第二形態 → 普攻落地 → 普攻4下打滿回路 → 技能、聲骸、大招。", "變奏換莫特斐。", "E 3A 強化E 4A E Q R", true], ["莫特斐", "技能兩下。", "直接切秧秧·玄翎。", "2E", false], ["秧秧·玄翎", "普攻把下方回路能量用完，等強化技能亮起。", "直接切莫特斐。", "連A", false], ["莫特斐", "大招 → 普攻打滿邪咒能量 → 聲骸。", "變奏換秧秧·玄翎。", "R 連A Q", true], ["秧秧·玄翎", "強化技能＋聲骸 → 按住普攻自動重擊 → 大數字出來後大招 → 強化技能 → 重擊 → 處決。", "回到開頭，變奏換穗穗。", "強化E Q 長按A R 強化E 重擊 處決", true]], "loop": [["穗穗", "變奏直接進第二形態 → 普攻打滿回路 → 技能、聲骸、大招。", "變奏換莫特斐。", "4A E Q R", true], ["莫特斐", "技能兩下。", "直接切秧秧·玄翎。", "2E", false], ["秧秧·玄翎", "普攻把下方回路能量用完，等強化技能亮起。", "直接切莫特斐。", "連A", false], ["莫特斐", "大招 → 普攻打滿邪咒能量 → 聲骸。", "變奏換秧秧·玄翎。", "R 連A Q", true], ["秧秧·玄翎", "強化技能＋聲骸 → 按住普攻自動重擊 → 大數字出來後大招 → 強化技能 → 重擊 → 處決。", "回到開頭，變奏換穗穗。", "強化E Q 長按A R 強化E 重擊 處決", true]], "tip": "穗穗變奏進場會直接進第二形態。四輪循環約有 6 秒容錯。", "chapters": []}, {"members": ["穗穗", "緋雪", "千咲"], "title": "緋千穗 · 四居合循環", "video": "BV1dsut6wEDV", "ref": "", "by": "金鈴子攻略組", "first": [["穗穗", "打滿回路 → 技能進強化 → 下落攻擊。", "下落途中切千咲。", "連A E 下落A", false], ["千咲", "落地 → 技能 → 普攻。", "直接切回穗穗。", "E A", false], ["穗穗", "普攻三段。", "出現轉圈動作時切千咲。", "3A", false], ["千咲", "普攻打出大剪刀。", "直接切回穗穗。", "A", false], ["穗穗", "第四段普攻 → 聲骸 → 大招。", "變奏換千咲。", "a4 Q R", true], ["千咲", "聲骸技能 → 閃避取消變形 → 大招 → 強化技能。", "強化技能期間切緋雪。", "Q 閃 R 強化E", false], ["緋雪", "普攻打出一格回路。", "直接切回千咲。", "A", false], ["千咲", "長按普攻打空能量槽，自動起跳。", "頭像下方指示器少一格後變奏換緋雪。", "長按A", true], ["緋雪", "重擊 → 聲骸 → 大招 → 3A 閃 3A → 跳起技能 → 兩次居合 → 處決 → 派生普攻 → 閃避 → 3A → 跳起技能 → 兩次居合 → 強化重擊 → 大招 → 離場前放技能。", "回到開頭，變奏換穗穗。", "重擊 Q R 3A 閃 3A 跳E 2居合 處決 A 閃 3A 跳E 2居合 強化重擊 R E", true]], "loop": [["穗穗", "變奏下落。", "下落途中切千咲。", "下落A", false], ["千咲", "落地 → 技能 → 普攻。", "直接切回穗穗。", "E A", false], ["穗穗", "普攻三段。", "出現轉圈動作時切千咲。", "3A", false], ["千咲", "普攻打出大剪刀。", "直接切回穗穗。", "A", false], ["穗穗", "第四段普攻 → 聲骸 → 大招。", "變奏換千咲。", "a4 Q R", true], ["千咲", "聲骸技能 → 閃避取消變形 → 大招 → 強化技能。", "強化技能期間切緋雪。", "Q 閃 R 強化E", false], ["緋雪", "普攻打出一格回路。", "直接切回千咲。", "A", false], ["千咲", "長按普攻打空能量槽，自動起跳。", "頭像下方指示器少一格後變奏換緋雪。", "長按A", true], ["緋雪", "重擊 → 聲骸 → 大招 → 3A 閃 3A → 跳起技能 → 兩次居合 → 處決 → 派生普攻 → 閃避 → 3A → 跳起技能 → 兩次居合 → 強化重擊 → 大招 → 離場前放技能。", "回到開頭，變奏換穗穗。", "重擊 Q R 3A 閃 3A 跳E 2居合 處決 A 閃 3A 跳E 2居合 強化重擊 R E", true]], "tip": "影片第三段。千咲、穗穗都是效應輔助，作者說推薦給有興趣的人試。緋雪大招結束太快時，穗穗節奏可能還沒刷新，等半秒再變奏。", "chapters": []}, {"members": ["坎特蕾拉", "今汐", "守岸人"], "title": "汐拉奶 · 輪椅雙噴", "video": "BV1WN5BzeENQ", "ref": "", "by": "吃我無痕", "first": [["坎特蕾拉", "技能 → 大招 → 聲骸（無常凶鷺回能）。", "直接切守岸人。", "E R Q", false], ["守岸人", "技能。", "直接切今汐。", "E", false], ["今汐", "普攻3下 → 技能轉圈起飛 → 普攻3下 → 突進技能 → 普攻1下 → 龍噴 → 再按普攻補一個下落攻擊。", "變奏換守岸人。", "3A E 3A E A 龍噴 下落A", true], ["守岸人", "入場什麼都不打。", "直接切坎特蕾拉。", "切人", false], ["坎特蕾拉", "技能 → 按住普攻進強化 → 強化技能 → 連點普攻 → 技能圖示變紫就放感知汲取。", "直接切守岸人。", "E 長按A 強化E 連A 感知汲取", false], ["守岸人", "技能 → 大招，不用普攻。", "變奏換今汐。", "E R", true], ["今汐", "技能轉圈起飛 → 大招 → 普攻3下 → 突進。", "變奏換坎特蕾拉。", "E R 3A E", true], ["坎特蕾拉", "技能 → 大招 → 聲骸。", "變奏換今汐。", "E R Q", true], ["今汐", "聲骸 → 龍噴 → 普攻4下 → 轉圈起飛 → 普攻3下 → 突進 → 普攻1下 → 龍噴。", "回到開頭，變奏換守岸人。", "Q 龍噴 4A E 3A E A 龍噴", true]], "loop": [["守岸人", "普攻3下 → 技能。", "直接切坎特蕾拉。", "3A E", false], ["坎特蕾拉", "技能 → 長按普攻進強化 → 強化技能 → 按住普攻，技能圖示變紫就放感知汲取。", "直接切守岸人。", "E 長按A 強化E 長按A 感知汲取", false], ["守岸人", "按住普攻（自動補回路接重擊）→ 回路能量消失就大招，不夠再補兩下普攻。", "變奏換今汐。", "長按A R", true], ["今汐", "轉圈起飛 → 普攻3下 → 突進。", "變奏換坎特蕾拉。", "E 3A E", true], ["坎特蕾拉", "技能 → 大招 → 聲骸。", "變奏換今汐。", "E R Q", true], ["今汐", "聲骸 → 龍噴 → 下落攻擊時放大招 → 轉圈起飛 → 普攻3下 → 突進 → 普攻1下 → 龍噴。", "回到開頭，變奏換守岸人。", "Q 龍噴 R E 3A E A 龍噴", true]], "tip": "坎特蕾拉共鳴效率建議 135%（極限 130%）。今汐每次在龍噴之前才變奏隊友，第二噴才吃得到演奏增益。", "chapters": []}, {"members": ["珂萊塔", "散華", "守岸人"], "title": "珂散守 · 輪椅軸", "video": "BV131rTYDEeJ", "ref": "", "by": "一隻天天擺爛的鹹魚", "first": [["珂萊塔", "技能兩下。", "直接切守岸人。", "2E", false], ["守岸人", "閃避反擊兩次 → 五格能量重擊 → 技能 → 普攻，協奏過 3/4 放聲骸和大招。", "變奏換散華。", "閃反 閃反 重擊 E A Q R", true], ["散華", "技能 → 大招 → 重擊 → 聲骸。", "變奏換珂萊塔。", "E R 重擊 Q", true], ["珂萊塔", "普攻兩下 → 技能兩段 → 下落攻擊 → 回路滿重擊 → 大招 → 一直普攻，第五段放二段大 → 技能兩下 → 下落攻擊 → 聲骸。", "回到開頭，直接切守岸人。", "2A 2E 下落A 重擊 R 連A R2 2E 下落A Q", false]], "loop": [["守岸人", "普攻到五格能量 → 重擊 → 技能 → 普攻，協奏過 3/4 放聲骸和大招。", "變奏換散華。", "連A 重擊 E A Q R", true], ["散華", "技能 → 大招 → 重擊 → 聲骸。", "變奏換珂萊塔。", "E R 重擊 Q", true], ["珂萊塔", "技能兩下 → 下落攻擊 → 重擊 → 大招 → 普攻五下（第五段二段大）→ 技能兩下 → 下落攻擊 → 聲骸。", "回到開頭，直接切守岸人。", "2E 下落A 重擊 R 5A 2E 下落A Q", false]], "tip": "珂萊塔共鳴效率建議 120%，守岸人至少 230%。打太快反而要等冷卻，不用怕小失誤。", "chapters": []}, {"members": ["守岸人", "景燃", "尤諾"], "title": "景尤守 · 輪椅軸", "video": "BV1pYYu67EFm", "ref": "", "by": "清晨不易", "first": [["守岸人", "打協奏能量 → 大招 → 普攻兩下補滿。", "變奏換尤諾。", "連A R 2A", true], ["尤諾", "聲骸 → 大招 → 跳＋閃避 → 普攻兩下 → 技能 → 普攻第3段 → 技能 → 重擊。", "變奏換景燃。", "Q R 跳閃 2A E a3 E 重擊", true], ["景燃", "大招 → 按住普攻打派生重擊 → 聲骸 → 技能 → 普攻 → 第二個派生重擊 → 協同攻擊 → 技能 → 第三個派生重擊 → 按住普攻打 a3、a4 → 第四個派生重擊。", "回到開頭，變奏換守岸人。", "R 長按A Q E A 重擊 E 重擊 長按A 重擊", true]], "loop": [["守岸人", "打協奏能量 → 大招 → 普攻兩下補滿。", "變奏換尤諾。", "連A R 2A", true], ["尤諾", "聲骸 → 大招 → 跳＋閃避 → 普攻兩下 → 技能 → 普攻第3段 → 技能 → 重擊。", "變奏換景燃。", "Q R 跳閃 2A E a3 E 重擊", true], ["景燃", "大招 → 按住普攻打派生重擊 → 聲骸 → 技能 → 普攻 → 第二個派生重擊 → 協同攻擊 → 技能 → 第三個派生重擊 → 按住普攻打 a3、a4 → 第四個派生重擊。", "回到開頭，變奏換守岸人。", "R 長按A Q E A 重擊 E 重擊 長按A 重擊", true]], "tip": "三練守岸人開完大招再普攻兩下就滿協奏。景燃全程按住普攻，四次派生重擊打完就換人。", "chapters": []}, {"members": ["折枝", "珂萊塔", "卜靈"], "title": "珂折卜 · 卜靈手法", "video": "BV1JGmqBdEyE", "ref": "", "by": "鳴潮一戈", "first": [["珂萊塔", "技能兩下。", "直接切折枝。", "2E", false], ["折枝", "普攻3段。", "直接切卜靈。", "3A", false], ["卜靈", "普攻兩下打兩個印記 → 重擊 → 技能 → 普攻 → 重擊（中間放聲骸）→ 大招。", "變奏換折枝。", "2A 重擊 E A 重擊 Q R", true], ["折枝", "技能 → 普攻1下 → 大招 → 技能三次 → 打空能量放聲骸。", "變奏換珂萊塔。", "E A R 3E Q", true], ["珂萊塔", "技能兩次 → 落地重擊 → 大招 → 技能 → 聲骸。", "回到開頭，切折枝。", "2E 重擊 R E Q", true]], "loop": [["折枝", "普攻3段。", "直接切卜靈。", "3A", false], ["卜靈", "普攻兩下打兩個印記 → 重擊 → 技能 → 普攻 → 重擊（中間放聲骸）→ 大招。", "變奏換折枝。", "2A 重擊 E A 重擊 Q R", true], ["折枝", "技能 → 普攻1下 → 大招 → 技能三次 → 打空能量放聲骸。", "變奏換珂萊塔。", "E A R 3E Q", true], ["珂萊塔", "技能兩次 → 落地重擊 → 大招 → 技能 → 聲骸。", "回到開頭，切折枝。", "2E 重擊 R E Q", true]], "tip": "卜靈口訣 AAZEAZ：普攻兩下、重擊、技能、普攻、重擊，再開大招。", "chapters": []}, {"members": ["折枝", "今汐", "卜靈"], "title": "今折卜 · 卜靈手法", "video": "BV1rfmXBzEQB", "ref": "", "by": "鳴潮一戈", "first": [["折枝", "普攻3段。", "直接切卜靈。", "3A", false], ["卜靈", "普攻兩下 → 重擊打滿左邊能量 → 技能 → 普攻 → 重擊打滿右邊 → 聲骸 → 大招。", "變奏換今汐。", "2A 重擊 E A 重擊 Q R", true], ["今汐", "技能 → 聲骸 → 普攻4段 → 大招 → 龍噴。", "變奏換折枝。", "E Q 4A R 龍噴", true], ["折枝", "大招 → 技能 → 普攻1下 → 技能三段。", "變奏換今汐。", "R E A 3E", true], ["今汐", "技能 → 普攻4段 → 第二個龍噴。", "回到開頭，變奏換卜靈。", "E 4A 龍噴", true]], "loop": [["卜靈", "普攻兩下 → 重擊打滿左邊能量 → 技能 → 普攻 → 重擊打滿右邊 → 聲骸 → 大招。", "變奏換今汐。", "2A 重擊 E A 重擊 Q R", true], ["今汐", "技能 → 聲骸 → 普攻4段 → 大招 → 龍噴。", "變奏換折枝。", "E Q 4A R 龍噴", true], ["折枝", "大招 → 技能 → 普攻1下 → 技能三段。", "變奏換今汐。", "R E A 3E", true], ["今汐", "技能 → 普攻4段 → 第二個龍噴。", "回到開頭，變奏換卜靈。", "E 4A 龍噴", true]], "tip": "卜靈每輪都是打滿左右兩條能量再開大招。", "chapters": []}, {"members": ["維里奈", "漂泊者·湮滅", "散華"], "title": "暗散維 · 20 秒軸", "video": "BV1vouGzNEF7", "ref": "", "by": "久晨ovo", "first": [["漂泊者·湮滅", "普攻（鎖定目標）→ 技能。", "直接切散華。", "A E", false], ["散華", "按住普攻 → 技能，冰出來後大招。", "直接切維里奈。", "長按A E R", false], ["維里奈", "普攻3下 → 技能 → 聲骸 → 大招 → 跳起普攻兩下滿協奏。", "變奏換漂泊者·湮滅。", "3A E Q R 跳2A", true], ["漂泊者·湮滅", "變奏進場。", "立刻切散華。", "變奏", false], ["散華", "鬆手打一次重擊（滿協奏）→ 聲骸。", "變奏換漂泊者·湮滅。", "重擊 Q", true], ["漂泊者·湮滅", "按住普攻落地自動重擊進暗湧 → 技能，第二段傷害出來後大招 → 普攻兩套。", "暗湧剩 20 秒指針時，接回循環變奏換散華。", "長按A E R 連A 連A", true]], "loop": [["散華", "落地重擊。", "直接切維里奈。", "重擊", false], ["維里奈", "普攻3下 → 技能。", "直接切散華。", "3A E", false], ["散華", "技能 → 大招 → 重擊。", "直接切漂泊者·湮滅。", "E R 重擊", false], ["漂泊者·湮滅", "技能。", "直接切維里奈。", "E", false], ["維里奈", "普攻3下 → 聲骸 → 跳起普攻滿協奏（被打斷就開大招補）。", "變奏換漂泊者·湮滅。", "3A Q 跳A", true], ["漂泊者·湮滅", "變奏進場。", "立刻切散華。", "變奏", false], ["散華", "鬆手打一次重擊（滿協奏）→ 聲骸。", "變奏換漂泊者·湮滅。", "重擊 Q", true], ["漂泊者·湮滅", "按住普攻落地自動重擊進暗湧 → 技能，第二段傷害出來後大招 → 普攻兩套。", "暗湧剩 20 秒指針時，接回循環變奏換散華。", "長按A E R 連A 連A", true]], "tip": "散華聲骸 20 秒冷卻，看深塔時間每 20 秒把暗主換走。散華要有練度；手機無法預輸入重擊會慢一秒。", "chapters": []}, {"members": ["卡卡羅", "吟霖", "守岸人"], "title": "卡吟守 · 合軸", "video": "BV1PYmnYZEPL", "ref": "", "by": "小小杰尼-", "first": [["卡卡羅", "技能打滿被動。", "直接切守岸人。", "E E E", false], ["守岸人", "普攻打滿五格 → 重擊。", "重擊瞬間切吟霖。", "連A 重擊", false], ["吟霖", "技能 → 重擊 → 跳A → 技能。", "直接切卡卡羅。", "E 重擊 跳A E", false], ["卡卡羅", "技能打滿被動。", "直接切守岸人。", "E E E", false], ["守岸人", "技能 → 聲骸 → 大招 → 普攻兩下。", "直接切吟霖。", "E Q R 2A", false], ["吟霖", "重擊。", "直接切卡卡羅。", "重擊", false], ["卡卡羅", "聲骸。", "直接切吟霖。", "Q", false], ["吟霖", "大招打滿協奏 → 聲骸。", "變奏換卡卡羅。", "R Q", true], ["卡卡羅", "大招輸出（死告）。", "回到開頭，變奏換守岸人。", "R 連A 死告", true]], "loop": [["守岸人", "變奏入場 → 重擊。", "直接切吟霖。", "重擊", false], ["吟霖", "技能 → 重擊 → 跳A → 技能。", "直接切卡卡羅。", "E 重擊 跳A E", false], ["卡卡羅", "技能打滿被動。", "直接切守岸人。", "E E E", false], ["守岸人", "技能 → 聲骸 → 大招 → 普攻兩下。", "直接切吟霖。", "E Q R 2A", false], ["吟霖", "重擊。", "直接切卡卡羅。", "重擊", false], ["卡卡羅", "聲骸。", "直接切吟霖。", "Q", false], ["吟霖", "大招打滿協奏 → 聲骸。", "變奏換卡卡羅。", "R Q", true], ["卡卡羅", "大招輸出（死告）。", "回到開頭，變奏換守岸人。", "R 連A 死告", true]], "tip": "字幕辨識比較亂，步驟照影片講解整理，請對照原片。守岸人吃到協奏起手，這輪不缺能量。", "chapters": []}, {"members": ["卡卡羅", "吟霖", "維里奈"], "title": "卡吟維 · 簡單循環", "video": "BV1sy411876m", "ref": "", "by": "春風滿馬", "first": [["卡卡羅", "技能兩下 → 聲骸。", "直接切維里奈。", "E E Q", false], ["維里奈", "普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻三下。", "變奏換吟霖。", "2A E R Q 跳3A", true], ["吟霖", "技能 → 大招 → 普攻4下 → 技能 → 重擊 → 聲骸。", "變奏換卡卡羅。", "E R 4A E 重擊 Q", true], ["卡卡羅", "技能 → 重擊 → 大招 → 死告 → 普攻4下 技能 普攻 → 死告 → 普攻4下 閃避 普攻 → 死告。", "回到開頭，變奏換維里奈。", "E 重擊 R 死告 4A E A 死告 4A 閃 A 死告", true]], "loop": [["維里奈", "普攻兩下 → 技能 → 大招 → 聲骸 → 跳起普攻三下。", "變奏換吟霖。", "2A E R Q 跳3A", true], ["吟霖", "技能 → 大招 → 普攻4下 → 技能 → 重擊 → 聲骸。", "變奏換卡卡羅。", "E R 4A E 重擊 Q", true], ["卡卡羅", "技能 → 重擊 → 大招 → 死告 → 普攻4下 技能 普攻 → 死告 → 普攻4下 閃避 普攻 → 死告。", "回到開頭，變奏換維里奈。", "E 重擊 R 死告 4A E A 死告 4A 閃 A 死告", true]], "tip": "取自影片簡介的出招表（金鈴子攻略組文案）。Q 是聲骸、Z 是重擊。", "chapters": []}, {"members": ["凌陽", "折枝", "守岸人"], "title": "凌折守 · 25 秒循環", "video": "BV1ZWSRYUErx", "ref": "", "by": "謝裕金", "first": [["折枝", "大招 → 普攻3下（第3下抬手就切）。", "直接切守岸人。", "R 3A", false], ["守岸人", "大招 → 技能 → 聲骸。", "直接切折枝。", "R E Q", false], ["折枝", "普攻3下 → 長按技能＋普攻放鶴 → 聲骸。", "直接切凌陽。", "3A 長按E A Q", false], ["凌陽", "聲骸三段，第三段在空中時切走。", "直接切折枝。", "Q", false], ["折枝", "三段技能打滿協奏。", "變奏換凌陽。", "3E", true], ["凌陽", "大招 → 五輪普攻＋技能 → 連環踢時變奏。", "變奏換折枝。", "R 5×(A E)", true], ["折枝", "普攻兩下 → 大招。", "直接切守岸人。", "2A R", false], ["守岸人", "技能 → 聲骸 → 大招。", "變奏換折枝。", "E Q R", true], ["折枝", "長按技能＋普攻，把三隻鶴放在空中 → 聲骸。", "直接切凌陽。", "長按E A Q", false], ["凌陽", "聲骸三段，第三段在空中時切走。", "直接切折枝。", "Q", false], ["折枝", "三段技能打滿協奏。", "變奏換凌陽。", "3E", true], ["凌陽", "大招 → 五輪普攻＋技能 → 連環踢時變奏。", "回到開頭，變奏換守岸人。", "R 5×(A E)", true]], "loop": [["守岸人", "普攻3下 → 技能 → 聲骸。", "直接切折枝。", "3A E Q", false], ["折枝", "大招 → 普攻3下（第3下抬手就切）。", "直接切守岸人。", "R 3A", false], ["守岸人", "普攻1下 → 重擊 → 大招。", "變奏換折枝。", "A 重擊 R", true], ["折枝", "長按技能＋普攻，把三隻鶴放在空中 → 聲骸。", "直接切凌陽。", "長按E A Q", false], ["凌陽", "聲骸三段，第三段在空中時切走。", "直接切折枝。", "Q", false], ["折枝", "三段技能打滿協奏。", "變奏換凌陽。", "3E", true], ["凌陽", "大招 → 五輪普攻＋技能 → 連環踢時變奏。", "回到開頭，變奏換守岸人。", "R 5×(A E)", true]], "tip": "第一輪只讓折枝啟動，守岸人先放大招、技能、聲骸；第二輪凌陽的變奏給折枝。三隻鶴放在空中，切出折枝就能立刻三段飛。", "chapters": []}, {"members": ["凌陽", "散華", "維里奈"], "title": "凌散維 · 20 秒循環", "video": "BV1mKS3YGEUi", "ref": "", "by": "謝裕金", "first": [["散華", "預輸入重擊 → 技能 → 大招，鬆開重擊。", "直接切維里奈。", "重擊 E R", false], ["維里奈", "普攻3下。", "直接切凌陽。", "3A", false], ["凌陽", "大招 → 聲骸，第三下在空中時切走。", "直接切維里奈。", "R Q", false], ["維里奈", "空中普攻打滿協奏。", "變奏換散華。", "空中A", true], ["散華", "聲骸。", "變奏換凌陽。", "Q", true], ["凌陽", "十秒輸出。", "回到開頭，變奏換維里奈。", "連A E", true]], "loop": [["維里奈", "變奏進場。", "立刻切散華。", "變奏", false], ["散華", "預輸入重擊 → 技能 → 大招。", "直接切維里奈。", "重擊 E R", false], ["維里奈", "有大招的輪：技能 → 聲骸 → 大招；沒大招的輪：普攻3下 → 技能 → 聲骸。", "直接切凌陽。", "E Q R ／ 3A E Q", false], ["凌陽", "大招 → 聲骸，第三下在空中時切走。", "直接切維里奈。", "R Q", false], ["維里奈", "空中普攻打滿協奏。", "變奏換散華。", "空中A", true], ["散華", "聲骸。", "變奏換凌陽。", "Q", true], ["凌陽", "十秒輸出。", "回到開頭，變奏換維里奈。", "連A E", true]], "tip": "維里奈一輪有大招、一輪沒有：沒有的那輪多打普攻3下。需要五命散華、奇幻變奏維里奈，凌陽共鳴效率約 120%。", "chapters": []}, {"members": ["漂泊者·湮滅", "丹瑾", "維里奈"], "title": "暗丹維 · 低成本配隊", "video": "BV13T5xzyENi", "ref": "", "by": "園里、", "first": [["漂泊者·湮滅", "技能 → 聲骸攢能量。", "直接切丹瑾。", "E Q", false], ["丹瑾", "大招 → 普攻攢二段技能 → 二段技能 → 技能、普攻、技能×3 快速攢回路。", "直接切維里奈。", "R 2A E2 E A E E E", false], ["維里奈", "普攻兩下 → 技能 → 聲骸 → 大招 → 跳起普攻滿協奏。", "變奏換丹瑾。", "2A E Q R 跳A", true], ["丹瑾", "預輸入重擊，重擊出手瞬間放聲骸滿協奏。", "變奏換漂泊者·湮滅。", "重擊 Q", true], ["漂泊者·湮滅", "下落 → 技能打滿回路 → 重擊進輸出 → 鐮刀拉回瞬間聲骸＋閃避取消後搖 → 普攻到回路見底 → 大招。", "回到開頭，變奏換丹瑾。", "下落A E 重擊 Q 閃 連A R", true]], "loop": [["丹瑾", "變奏進場直接二段技能 → 普攻 → 技能兩下攢回路。", "三段技能出手就切維里奈。", "E2 A 2E", false], ["維里奈", "普攻兩下 → 技能 → 聲骸 → 大招 → 跳起普攻滿協奏。", "變奏換丹瑾。", "2A E Q R 跳A", true], ["丹瑾", "預輸入重擊，重擊出手瞬間放聲骸滿協奏。", "變奏換漂泊者·湮滅。", "重擊 Q", true], ["漂泊者·湮滅", "下落 → 技能打滿回路 → 重擊進輸出 → 鐮刀拉回瞬間聲骸＋閃避取消後搖 → 普攻到回路見底 → 大招。", "回到開頭，變奏換丹瑾。", "下落A E 重擊 Q 閃 連A R", true]], "tip": "暗主共鳴效率約 140% 才能每輪開大，維里奈 220% 以上。暗主第五段普攻倍率高，回路不夠時優先放大招。", "chapters": []}, {"members": ["鑒心", "緋雪", "守岸人"], "title": "緋鑒守 · 輪椅軸", "video": "BV1MbRgB2E2C", "ref": "", "by": "清晨不易", "first": [["鑒心", "普攻（多拿協奏）→ 技能 → 大招 → 技能。", "直接切守岸人。", "A E R E", false], ["守岸人", "普攻3下 → 聲骸 → 普攻 → 下落攻擊 → 大招，快速打滿協奏。", "變奏換鑒心。", "3A Q A 下落A R", true], ["鑒心", "長按聲骸。", "接著換緋雪。", "長按Q", true], ["緋雪", "按住普攻打完常態動作 → 聲骸 → 大招 → 普攻五次 → 長按技能飛天 → 普攻兩下 → 長按技能落地 → 普攻 → 重擊 → 大招。", "回到開頭，直接切守岸人。", "長按A Q R 5A 長按E 2A 長按E A 重擊 R", false]], "loop": [["守岸人", "洞悉（協同攻擊），有處決就按。", "直接切鑒心。", "洞悉", false], ["鑒心", "普攻 → 技能 → 大招 → 技能。", "直接切守岸人。", "A E R E", false], ["守岸人", "打滿協奏。", "變奏換緋雪。", "連A R", true], ["緋雪", "變奏進場。", "直接切鑒心。", "變奏", false], ["鑒心", "長按聲骸。", "立刻切回緋雪。", "長按Q", false], ["緋雪", "按住普攻打完常態動作 → 聲骸 → 大招 → 普攻五次 → 長按技能飛天 → 普攻兩下 → 長按技能落地 → 普攻 → 重擊 → 大招。", "回到開頭，直接切守岸人。", "長按A Q R 5A 長按E 2A 長按E A 重擊 R", false]], "tip": "鑒心最好有二練。循環時守岸人的變奏留給緋雪，多拿一點回路。", "chapters": []}, {"members": ["鑒心", "緋雪", "維里奈"], "title": "緋鑒維 · 輪椅循環", "video": "BV19rRFBdETc", "ref": "", "by": "天黑別太浪", "first": [["鑒心", "大招 → 技能兩次（二練；零、一練只能一次）。", "技能放出的瞬間切維里奈。", "R 2E", false], ["維里奈", "普攻 → 技能（回兩點回路）→ 跳起空中普攻打滿協奏。", "變奏換鑒心。", "A E 跳A", true], ["鑒心", "連按普攻打滿回路 → 聲骸。", "直接切緋雪。", "連A Q", false], ["緋雪", "普攻第三段打滿回路 → 長按普攻回路重擊 → 大招亮起放聲骸＋一段大招 → 一套普攻 → 收刀後兩段技能 → 長按技能進居合 → 普攻三次 → 長按回路重擊 → 普攻 → 二段大招。", "回到開頭，切鑒心。", "a3 長按A Q R 連A 2E 長按E 3A 長按A A R2", false]], "loop": [["鑒心", "大招 → 技能兩次（二練；零、一練只能一次）。", "技能放出的瞬間切維里奈。", "R 2E", false], ["維里奈", "普攻 → 技能（回兩點回路）→ 跳起空中普攻打滿協奏。", "變奏換鑒心。", "A E 跳A", true], ["鑒心", "連按普攻打滿回路 → 聲骸。", "直接切緋雪。", "連A Q", false], ["緋雪", "普攻第三段打滿回路 → 長按普攻回路重擊 → 大招亮起放聲骸＋一段大招 → 一套普攻 → 收刀後兩段技能 → 長按技能進居合 → 普攻三次 → 長按回路重擊 → 普攻 → 二段大招。", "回到開頭，切鑒心。", "a3 長按A Q R 連A 2E 長按E 3A 長按A A R2", false]], "tip": "零、一練維里奈要多打一套普攻才滿協奏。緋雪大招長按會消耗歸刃提升倍率。", "chapters": []}, {"members": ["卡提希婭", "夏空", "千咲"], "title": "卡夏千 · 單下落", "video": "BV1DqCZBsEPr", "ref": "", "by": "吃我無痕", "first": [["千咲", "技能 → 普攻打出大剪刀 → 再普攻1下（後撤）→ 聲骸 → 大招 → 強化技能進電鋸。", "直接切卡提希婭。", "E 連A A Q R 強化E", false], ["卡提希婭", "普攻到第四段。", "第四段出手切夏空。", "4A", false], ["夏空", "跳 → 普攻3下拿一格回路。", "直接切千咲。", "跳 3A", false], ["千咲", "短按普攻打電鋸，踩一腳跳起來時切走。", "直接切卡提希婭。", "連A", false], ["卡提希婭", "技能。", "直接切夏空。", "E", false], ["夏空", "空中普攻兩下拿第二格回路。", "直接切千咲。", "2A", false], ["千咲", "電鋸終結，協奏滿。", "變奏換夏空。", "A", true], ["夏空", "技能 → 重擊 → 聲骸 → 大招。", "變奏換卡提希婭。", "E 重擊 Q R", true], ["卡提希婭", "跳起三劍下落 → 大招（動畫中按技能）→ 空中普攻兩下 → 大空間裂隙出現按技能落地 → 普攻到第五段下劈。", "直接切千咲。", "跳 下落A R E 2A E 5A", false], ["千咲", "技能 → 普攻打出大剪刀。", "直接切卡提希婭。", "E 連A", false], ["卡提希婭", "普攻到第五段 → 二段大招。", "回到開頭，變奏換千咲。", "連A R2", true]], "loop": [["千咲", "聲骸 → 大招 → 強化技能。", "直接切卡提希婭。", "Q R 強化E", false], ["卡提希婭", "普攻到第四段。", "第四段出手切夏空。", "4A", false], ["夏空", "跳 → 普攻3下拿一格回路。", "直接切千咲。", "跳 3A", false], ["千咲", "短按普攻打電鋸，踩一腳跳起來時切走。", "直接切卡提希婭。", "連A", false], ["卡提希婭", "技能。", "直接切夏空。", "E", false], ["夏空", "空中普攻兩下拿第二格回路。", "直接切千咲。", "2A", false], ["千咲", "電鋸終結，協奏滿。", "變奏換夏空。", "A", true], ["夏空", "技能 → 重擊 → 聲骸 → 大招。", "變奏換卡提希婭。", "E 重擊 Q R", true], ["卡提希婭", "跳起三劍下落 → 大招（動畫中按技能）→ 空中普攻兩下 → 大空間裂隙出現按技能落地 → 普攻到第五段下劈。", "直接切千咲。", "跳 下落A R E 2A E 5A", false], ["千咲", "技能 → 普攻打出大剪刀。", "直接切卡提希婭。", "E 連A", false], ["卡提希婭", "普攻到第五段 → 二段大招。", "回到開頭，變奏換千咲。", "連A R2", true]], "tip": "零練卡提打單下落就夠，傷害跟雙下落差不多但輕鬆。", "chapters": []}, {"members": ["卡提希婭", "夏空", "守岸人"], "title": "卡夏守 · 輪椅雙下落", "video": "BV19LMBzNE3A", "ref": "", "by": "吃我無痕", "first": [["守岸人", "普攻3下 → 跳起按住普攻下落 → 回路消失時技能 → 普攻第2、3段 → 閃避 → 普攻兩下 → 重擊。", "直接切卡提希婭。", "3A 跳 下落A E 2A 閃 2A 重擊", false], ["卡提希婭", "普攻4下 → 技能。", "稍等一下切夏空。", "4A E", false], ["夏空", "空中下落 → 一直普攻，回路漲一格就跳，漲第二格放技能。", "直接切守岸人。", "下落A 連A 跳 連A E", false], ["守岸人", "聲骸 → 大招。", "變奏換夏空。", "Q R", true], ["夏空", "按住普攻打強化重擊，金光出來後大招。", "變奏換卡提希婭。", "長按A R", true], ["卡提希婭", "跳起三劍下落 → 大招 → 普攻到第五段（下劈就脫手）→ 大招變小卡 → 普攻到第四段按住接重擊 → 技能 → 三劍下落 → 大招變大卡 → 第五段 → 兩段技能 → 二段大招。", "回到開頭，變奏換守岸人。", "跳 下落A R 5A R 4A 重擊 E 下落A R 5A 2E R2", true]], "loop": [["守岸人", "普攻3下 → 技能 → 普攻兩下 → 重擊。", "直接切卡提希婭。", "3A E 2A 重擊", false], ["卡提希婭", "普攻4下 → 技能。", "稍等一下切夏空。", "4A E", false], ["夏空", "空中下落 → 一直普攻，回路漲一格就跳，漲第二格放技能。", "直接切守岸人。", "下落A 連A 跳 連A E", false], ["守岸人", "聲骸 → 大招。", "變奏換夏空。", "Q R", true], ["夏空", "按住普攻打強化重擊，金光出來後大招。", "變奏換卡提希婭。", "長按A R", true], ["卡提希婭", "跳起三劍下落 → 大招 → 普攻到第五段（下劈就脫手）→ 大招變小卡 → 普攻到第四段按住接重擊 → 技能 → 三劍下落 → 大招變大卡 → 第五段 → 兩段技能 → 二段大招。", "回到開頭，變奏換守岸人。", "跳 下落A R 5A R 4A 重擊 E 下落A R 5A 2E R2", true]], "tip": "開局即循環。PC 可記「E3Q2」連按（守岸人在 3 號位）。大卡第五段下劈出現就能脫手，不扣風蝕。", "chapters": []}, {"members": ["卡提希婭", "散華", "千咲"], "title": "卡散千 · 輪椅雙下落", "video": "BV1xTUsBvEez", "ref": "", "by": "吃我無痕", "first": [["卡提希婭", "技能。", "直接切千咲。", "E", false], ["千咲", "普攻打出大剪刀 → 側閃 → 聲骸 → 大招 → 開電鋸。", "直接切卡提希婭。", "A A Q R 強化E", false], ["卡提希婭", "普攻到第三段。", "直接切千咲。", "3A", false], ["千咲", "長按普攻打電鋸，跳起來時切走。", "直接切散華。", "長按A", false], ["散華", "技能 → 大招 → 重擊。", "直接切千咲。", "E R 重擊", false], ["千咲", "電鋸終結。", "看到冰爆了再變奏換散華。", "A", true], ["散華", "聲骸（暗鳥）。", "變奏換卡提希婭。", "Q", true], ["卡提希婭", "跳＋大招 → 變回小卡自動下落 → 普攻3下 → 技能 → 重擊打第二個三劍下落 → 大卡、小卡、大卡各一套普攻 → 兩段技能 → 二段大招 → 技能。", "回到開頭，變奏換千咲。", "跳 R R 3A E 重擊 連A R 連A R 連A 2E R2 E", true]], "loop": [["千咲", "普攻打出大剪刀 → 聲骸 → 大招 → 開電鋸。", "直接切卡提希婭。", "A Q R 強化E", false], ["卡提希婭", "普攻兩下。", "直接切千咲。", "2A", false], ["千咲", "短按普攻打電鋸，跳起來時切走。", "直接切散華。", "連A", false], ["散華", "技能 → 大招 → 重擊。", "直接切千咲。", "E R 重擊", false], ["千咲", "電鋸終結。", "看到冰爆了再變奏換散華。", "A", true], ["散華", "聲骸（暗鳥）。", "變奏換卡提希婭。", "Q", true], ["卡提希婭", "跳＋大招 → 變回小卡自動下落 → 普攻3下 → 技能 → 重擊打第二個三劍下落 → 大卡、小卡、大卡各一套普攻 → 兩段技能 → 二段大招 → 技能。", "回到開頭，變奏換千咲。", "跳 R R 3A E 重擊 連A R 連A R 連A 2E R2 E", true]], "tip": "一定要等散華的冰爆了再變奏散華，不然會吞掉重擊。手機無法預輸入時，散華大招後先切回千咲打終結，再變奏散華用重擊引爆。", "chapters": []}, {"members": ["卡提希婭", "散華", "守岸人"], "title": "卡散守 · 輪椅循環", "video": "BV1DdMFzWEJU", "ref": "", "by": "Z智鳴", "first": [["卡提希婭", "技能 → 聲骸。", "直接切散華。", "E Q", false], ["散華", "技能 → 大招 → 重擊，冰爆時切走。", "直接切守岸人。", "E R 重擊", false], ["守岸人", "普攻3下 → 大招 → 普攻3下 → 重擊（蹭閃避）打滿協奏。", "變奏換散華。", "3A R 3A 重擊", true], ["散華", "聲骸。", "變奏換卡提希婭。", "Q", true], ["卡提希婭", "打出中間的劍 → 跳A，三把劍都亮就大招 → 空中普攻兩下 → 技能 → 普攻到第五段下劈 → 大招變小卡 → 一套普攻 → 重擊＋技能＋下落 → 切回大卡打滿能量 → 二段大招。", "回到開頭，變奏換守岸人。", "連A 跳A R 2A E 5A R 連A 重擊 E 下落A R R2", true]], "loop": [["守岸人", "普攻打滿協奏 → 重擊 → 大招。", "變奏換散華。", "連A 重擊 R", true], ["散華", "技能 → 大招 → 重擊 → 聲骸。", "變奏換卡提希婭。", "E R 重擊 Q", true], ["卡提希婭", "打出中間的劍 → 跳A，三把劍都亮就大招 → 空中普攻兩下 → 技能 → 普攻到第五段下劈 → 大招變小卡 → 一套普攻 → 重擊＋技能＋下落 → 切回大卡打滿能量 → 二段大招。", "回到開頭，變奏換守岸人。", "連A 跳A R 2A E 5A R 連A 重擊 E 下落A R R2", true]], "tip": "沒有夏空時的組法。空中第三下倍率低，打到第二下就放技能。", "chapters": []}, {"members": ["卡提希婭", "散華", "漂泊者·氣動"], "title": "卡散風 · 輪椅手法", "video": "BV1zwMSzCEXw", "ref": "", "by": "一隻天天擺爛的鹹魚", "first": [["漂泊者·氣動", "聲骸 → 技能起飛 → 普攻3下 → 落地大招 → 技能起飛 → 普攻3下。", "變奏換卡提希婭。", "Q E 3A R E 3A", true], ["卡提希婭", "聲骸 → 一套普攻 → 下落攻擊 → 大招 → 一套普攻 → 技能起飛 → 一套普攻 → 落地二段技能 → 切小卡一套普攻 → 下落 → 切大卡二段大招。", "變奏換漂泊者·氣動。", "Q 連A 下落A R 連A E 連A E2 R 連A 下落A R R2", true], ["漂泊者·氣動", "聲骸 → 普攻3下 → 落地大招 → 技能起飛 → 普攻3下 → 兩段強化技能。", "變奏換散華。", "Q 3A R E 3A 強化E 強化E", true], ["散華", "技能 → 大招 → 重擊 → 聲骸。", "變奏換卡提希婭。", "E R 重擊 Q", true], ["卡提希婭", "普攻4下 → 下落攻擊 → 大招 → 一套普攻 → 技能起飛 → 一套普攻 → 落地二段技能 → 切小卡一套普攻 → 下落 → 切大卡二段大招。", "回到開頭，變奏換漂泊者·氣動。", "4A 下落A R 連A E 連A E2 R 連A 下落A R R2", true]], "loop": [["漂泊者·氣動", "聲骸 → 普攻3下 → 落地大招 → 技能起飛 → 普攻3下 → 兩段強化技能。", "變奏換散華。", "Q 3A R E 3A 強化E 強化E", true], ["散華", "技能 → 大招 → 重擊 → 聲骸。", "變奏換卡提希婭。", "E R 重擊 Q", true], ["卡提希婭", "普攻4下 → 下落攻擊 → 大招 → 一套普攻 → 技能起飛 → 一套普攻 → 落地二段技能 → 切小卡一套普攻 → 下落 → 切大卡二段大招。", "回到開頭，變奏換漂泊者·氣動。", "4A 下落A R 連A E 連A E2 R 連A 下落A R R2", true]], "tip": "沒有夏空時用散華代替。二段大前切小卡打一套普攻和技能，補滿六層風蝕。共鳴效率：卡提 120%、風主 140%。", "chapters": []}, {"members": ["弗洛洛", "仇遠", "守岸人"], "title": "弗仇守 · 輪椅小進階", "video": "BV1Lzy4B2E1A", "ref": "", "by": "吃我無痕", "first": [["仇遠", "聲骸 → 大招 → 技能（PC 可在動畫中預輸入長按）。", "直接切守岸人。", "Q R 長按E", false], ["守岸人", "普攻3下 → 技能 → 聲骸 → 普攻兩下 → 重擊。", "直接切弗洛洛。", "3A E Q 2A 重擊", false], ["弗洛洛", "普攻兩下（出現音符）→ 聲骸 → 普攻接強化普攻 → 技能＋強化普攻（閃避取消後搖）→ 普攻3下 → 閃避 → 長按強化普攻接強化重擊。", "直接切守岸人。", "2A Q A 強化A E 強化A 閃 3A 閃 長按A", false], ["守岸人", "普攻3下 → 重擊 → 大招；等弗洛洛強化重擊最後一段打出來再變奏。", "變奏換弗洛洛。", "3A 重擊 R", true], ["弗洛洛", "大招 → 操控赫卡忒普攻三下打一次強化攻擊。", "變奏換仇遠。", "R 3A", true], ["仇遠", "聲骸 → 普攻兩下 → 長按普攻打兩段強化重擊，第三段出手時切走。", "直接切守岸人。", "Q 2A 長按A", false], ["守岸人", "技能 → 聲骸 → 普攻3下。", "直接切仇遠。", "E Q 3A", false], ["仇遠", "大招（預輸入長按技能）。", "變奏換弗洛洛。", "R 長按E", true], ["弗洛洛", "普攻 → 強化普攻 → 技能＋強化普攻 → 聲骸 → 普攻 → 強化普攻（滿六音符）→ 強化重擊 → 大招 → 赫卡忒普攻三下。", "回到開頭，變奏換守岸人。", "A 強化A E 強化A Q A 強化A 強化重擊 R 3A", true]], "loop": [["守岸人", "技能 → 普攻3下 → 重擊 → 聲骸 → 大招。", "變奏換仇遠。", "E 3A 重擊 Q R", true], ["仇遠", "聲骸 → 兩段強化普攻 → 長按普攻打完三段強化重擊 → 長按技能 → 大招。", "變奏換弗洛洛。", "Q 強化A 強化A 長按A 長按E R", true], ["弗洛洛", "打滿六音符 → 強化重擊 → 大招 → 赫卡忒普攻三下。", "回到開頭，變奏換守岸人。", "連A 強化重擊 R 3A", true]], "tip": "沒有坎特蕾拉時的下位選擇。仇遠第三段強化重擊要先長按技能再開大招，避免吞掉赫卡忒的攻擊。", "chapters": []}, {"members": ["弗洛洛", "仇遠", "維里奈"], "title": "弗仇維 · 全自動輪椅", "video": "BV1bEStBmEbj", "ref": "", "by": "幽默拔刀人", "first": [["仇遠", "大招。", "直接切弗洛洛。", "R", false], ["弗洛洛", "普攻疊兩個音符 → 聲骸 → 強化技能 → 疊到四個音符。", "直接切維里奈。", "連A Q 強化E 連A", false], ["維里奈", "有什麼技能放什麼，打滿協奏。", "變奏換弗洛洛。", "E Q R 跳A", true], ["弗洛洛", "再疊兩個音符 → 強化重擊（一日譜）→ 大招。", "變奏換仇遠。", "連A 強化重擊 R", true]], "loop": [["仇遠", "打出回路三段 → 普通重擊再疊 2～4 層特殊能量 → 技能。", "變奏換維里奈。", "回路重擊 重擊 E", true], ["維里奈", "象徵性打兩下，不要打滿協奏。", "直接切仇遠。", "2A", false], ["仇遠", "大招（續爆傷）。", "直接切維里奈。", "R", false], ["維里奈", "打滿協奏。", "變奏換弗洛洛。", "E Q R 跳A", true], ["弗洛洛", "疊音符（記得放聲骸）→ 強化重擊 → 大招。", "回到開頭，變奏換仇遠。", "連A Q 強化重擊 R", true]], "tip": "仇遠大招 30 秒冷卻，循環時先切維里奈拖一下（不要打滿協奏），再切回仇遠開大續爆傷。", "chapters": []}, {"members": ["尤諾", "景燃", "維里奈"], "title": "景尤維 · 5R18Z 輪椅軸", "video": "BV1bhY76DESD", "ref": "", "by": "鳴潮萌導小樣兒", "first": [["景燃", "技能。", "直接切尤諾。", "E", false], ["尤諾", "技能 → 閃避 → 技能。", "直接切維里奈。", "E 閃 E", false], ["維里奈", "技能 → 聲骸 → 大招 → 跳起普攻兩下。", "變奏換尤諾。", "E Q R 跳2A", true], ["尤諾", "跳起，回路滿就大招 → 聲骸 → 普攻3下 → 技能兩下 → 重擊。", "變奏換景燃。", "跳 R Q 3A 2E 重擊", true], ["景燃", "聲骸 → 大招 → 按住普攻打出重擊 → 普攻3下 → 處決 → 重擊 → 狂點技能 → 長按普攻，技能好了就打最後一次重擊。", "回到開頭，變奏換尤諾。", "Q R 長按A 3A 處決 重擊 連E 長按A 重擊", true]], "loop": [["尤諾", "強化技能。", "直接切維里奈。", "強化E", false], ["維里奈", "技能 → 聲骸 → 大招 → 跳起普攻兩下。", "變奏換尤諾。", "E Q R 跳2A", true], ["尤諾", "跳起，回路滿就大招 → 聲骸 → 普攻3下 → 技能兩下 → 重擊。", "變奏換景燃。", "跳 R Q 3A 2E 重擊", true], ["景燃", "聲骸 → 大招 → 按住普攻打出重擊 → 普攻3下 → 處決 → 重擊 → 狂點技能 → 長按普攻，技能好了就打最後一次重擊。", "回到開頭，變奏換尤諾。", "Q R 長按A 3A 處決 重擊 連E 長按A 重擊", true]], "tip": "景燃生命 5 萬達標、共鳴效率 120% 以上；尤諾 125～130%。", "chapters": []}, {"members": ["嘉貝莉娜", "莫特斐", "守岸人"], "title": "嘉莫守 · 輪切手法", "video": "BV12s47zVEDX", "ref": "", "by": "清晨不易", "first": [["嘉貝莉娜", "普攻。", "直接切莫特斐。", "A", false], ["莫特斐", "切人自動普攻。", "直接切守岸人。", "自動A", false], ["守岸人", "普攻3下。", "直接切嘉貝莉娜。", "3A", false], ["嘉貝莉娜", "切人自動普攻。", "直接切莫特斐。", "自動A", false], ["莫特斐", "切人自動普攻。", "直接切守岸人。", "自動A", false], ["守岸人", "快速打協奏（能閃就閃）→ 大招。", "變奏換莫特斐。", "連A 閃 R", true], ["莫特斐", "技能 → 二段技能 → 大招 → 聲骸。", "變奏換嘉貝莉娜。", "E E R Q", true], ["嘉貝莉娜", "普攻到最火滿 → 強化技能 → 聲骸 → 大招 → 一直普攻（兩套第3～5段）→ 普攻兩下。", "回到開頭，切守岸人打洞悉。", "連A 強化E Q R 連A 2A", false]], "loop": [["守岸人", "洞悉 → 普攻3下。", "直接切莫特斐。", "洞悉 3A", false], ["莫特斐", "切人自動普攻。", "直接切嘉貝莉娜。", "自動A", false], ["嘉貝莉娜", "普攻打到第四段（蠍子擺尾）。", "直接切莫特斐。", "4A", false], ["莫特斐", "切人自動普攻。", "直接切守岸人。", "自動A", false], ["守岸人", "聲骸 → 大招，打滿協奏。", "變奏換莫特斐。", "Q R", true], ["莫特斐", "兩段技能 → 大招 → 聲骸。", "變奏換嘉貝莉娜。", "E E R Q", true], ["嘉貝莉娜", "普攻到最火滿 → 強化技能 → 聲骸 → 大招 → 一直普攻 → 普攻兩下。", "回到開頭，切守岸人打洞悉。", "連A 強化E Q R 連A 2A", false]], "tip": "輪切：切人時角色會自動普攻，三人輪流切累積最火和協奏。莫特斐 1 級工具人就夠。", "chapters": []}, {"members": ["嘉貝莉娜", "莫特斐", "維里奈"], "title": "嘉莫維 · 低金 25 秒軸", "video": "BV17ff8BhEpf", "ref": "", "by": "長風ei", "first": [["嘉貝莉娜", "三段重擊，第三段時切走。", "依次切莫特斐。", "重擊×3", false], ["莫特斐", "切人自動普攻。", "直接切維里奈。", "自動A", false], ["維里奈", "普攻3下 → 技能（二鏈：技能＋大招）。", "直接切嘉貝莉娜。", "3A E", false], ["嘉貝莉娜", "一套普攻 → 跳A打滿協奏。", "變奏換莫特斐。", "連A 跳A", true], ["莫特斐", "回路技能。", "直接切嘉貝莉娜。", "回路E", false], ["嘉貝莉娜", "三段重擊。", "直接切莫特斐。", "重擊×3", false], ["莫特斐", "打完自動普攻 → 技能 → 大招 → 聲骸。", "變奏換嘉貝莉娜。", "自動A E R Q", true], ["嘉貝莉娜", "聲骸 → 重擊 → a2 a3 → 強化技能 → 大招 → 普攻輸出（第五段腳踢後滑鏟取消）→ a3 展翅 → 處決 → 三段重擊 → 閃避 → a3 a4。", "變奏換莫特斐。", "Q 重擊 a2 a3 強化E R 連A 滑鏟 a3 處決 重擊×3 閃 a3 a4", true]], "loop": [["莫特斐", "技能 → 回路技能。", "直接切維里奈。", "E 回路E", false], ["維里奈", "普攻3下 → 技能。", "直接切嘉貝莉娜。", "3A E", false], ["嘉貝莉娜", "三段重擊。", "依次切莫特斐。", "重擊×3", false], ["莫特斐", "切人自動普攻。", "直接切維里奈。", "自動A", false], ["維里奈", "聲骸 → 大招 → 跳A打滿協奏。", "變奏換莫特斐。", "Q R 跳A", true], ["莫特斐", "回路技能 → 大招 → 聲骸。", "變奏換嘉貝莉娜。", "回路E R Q", true], ["嘉貝莉娜", "聲骸 → 重擊 → a2 → 閃避 → a3 a4 → 強化技能 → 大招 → 普攻輸出 → a3 展翅 → 處決 → 重擊 → 3A → 閃避 → a3 a4。", "回到開頭，變奏換莫特斐。", "Q 重擊 a2 閃 a3 a4 強化E R 連A a3 處決 重擊 3A 閃 a3 a4", true]], "tip": "共鳴效率：嘉貝莉娜 120%、莫特斐 130%、維里奈 240%。莫特斐帶停駐之煙啟動多一次自動普攻，但傷害高很多。啟動切人 10 次、循環 7 次。", "chapters": []}, {"members": ["莫寧", "清宵", "琳奈"], "title": "清琳莫 · 輪椅軸", "video": "BV1cz8w6JEFU", "ref": "", "by": "清晨不易", "first": [["清宵", "普攻兩下。", "直接切莫寧。", "2A", false], ["莫寧", "普攻3下 → 重擊飛天 → 技能命中後大招 → 動畫快結束時按住普攻預輸入重擊打完 → 聲骸。", "變奏換琳奈。", "3A 重擊 E R 長按A Q", true], ["琳奈", "聲骸 → 大招（確認藍條滿）→ 按住普攻蓄力踢過去 → 跳 → 重擊 → 跳 → 跳 → 下砸 → 技能。", "變奏換清宵。", "Q R 長按A 跳 重擊 跳 跳 下落A E", true], ["清宵", "普攻到下落攻擊 → 強化技能 → 按住普攻 → 處決 → 按住普攻到第二次半身重擊 → 大招 → 普攻兩下 → 聲骸。", "回到開頭，變奏換莫寧。", "連A 下落A 強化E 長按A 處決 長按A R 2A Q", true]], "loop": [["莫寧", "普攻3下 → 重擊飛天 → 技能命中後大招 → 動畫快結束時按住普攻預輸入重擊打完 → 聲骸。", "變奏換琳奈。", "3A 重擊 E R 長按A Q", true], ["琳奈", "聲骸 → 大招（確認藍條滿）→ 按住普攻蓄力踢過去 → 跳 → 重擊 → 跳 → 跳 → 下砸 → 技能。", "變奏換清宵。", "Q R 長按A 跳 重擊 跳 跳 下落A E", true], ["清宵", "普攻到下落攻擊 → 強化技能 → 按住普攻 → 處決 → 按住普攻到第二次半身重擊 → 大招 → 普攻兩下 → 聲骸。", "回到開頭，變奏換莫寧。", "連A 下落A 強化E 長按A 處決 長按A R 2A Q", true]], "tip": "比帶達妮婭更輪椅。清宵大招後先普攻兩下補聲骸再離場。", "chapters": []}, {"members": ["露西", "蕾貝卡", "莫寧"], "title": "露麗莫 · 26 秒自用軸", "video": "BV1bFJ56MErz", "ref": "", "by": "潮過半江愁", "first": [["莫寧", "開場先等 8 秒（解鎖露西自動閃避）→ 正常冷啟動浮空 → 齊射。", "變奏換蕾貝卡。", "等8秒 浮空 齊射", true], ["蕾貝卡", "變奏後噴兩下 → 閃避取消 → 再噴一下 → 技能大跳切手槍（途中放聲骸）→ 長按普攻，回路滿重擊圖示亮起就鬆手。", "立刻切露西。", "2A 閃 A E Q 長按A", false], ["露西", "狂點技能，第二段技能生效時切走。", "直接切蕾貝卡。", "連E", false], ["蕾貝卡", "迅速射三下 → 大招。", "回路滿後變奏換露西。", "3A R", true], ["露西", "變奏下劈 → 處決 → 照常打完輸出。", "回到開頭，變奏換莫寧。", "下劈 處決 輸出", true]], "loop": [["莫寧", "浮空 → 齊射。", "變奏換蕾貝卡。", "浮空 齊射", true], ["蕾貝卡", "變奏後噴兩下 → 閃避取消 → 再噴一下 → 技能大跳切手槍（途中放聲骸）→ 長按普攻，回路滿重擊圖示亮起就鬆手。", "立刻切露西。", "2A 閃 A E Q 長按A", false], ["露西", "狂點技能，第二段技能生效時切走。", "直接切蕾貝卡。", "連E", false], ["蕾貝卡", "迅速射三下 → 大招。", "回路滿後變奏換露西。", "3A R", true], ["露西", "變奏下劈 → 處決 → 照常打完輸出。", "回到開頭，變奏換莫寧。", "下劈 處決 輸出", true]], "tip": "UP 主自研的合軸，適合熟悉露西和蕾貝卡普攻連段的人；解決蕾貝卡重擊、大招前搖長容易被打斷的問題。", "chapters": []}, {"members": ["漂泊者·導電", "秧秧·玄翎", "千咲"], "title": "雷秧千 · 25 秒軸", "video": "BV1BwNw67EJv", "ref": "", "by": "寫作SP讀作荒", "first": [["秧秧·玄翎", "技能。", "直接切千咲。", "E", false], ["千咲", "跳 → 普攻4下 → 技能 → 普攻3下（大剪刀）。", "直接切漂泊者·導電。", "跳 4A E 3A", false], ["漂泊者·導電", "普攻4下。", "直接切千咲。", "4A", false], ["千咲", "普攻 → 聲骸 → 大招 → 強化技能（電鋸）。", "直接切秧秧·玄翎。", "A Q R 強化E", false], ["秧秧·玄翎", "普攻4下。", "直接切千咲。", "4A", false], ["千咲", "普攻兩下（電鋸第二段起跳）。", "直接切秧秧·玄翎。", "2A", false], ["秧秧·玄翎", "聲骸。", "直接切千咲。", "Q", false], ["千咲", "普攻（電鋸第三段）。", "變奏換漂泊者·導電。", "A", true], ["漂泊者·導電", "普攻兩下（要打中）→ 大招 → 技能 → 普攻 → 聲骸。", "變奏換秧秧·玄翎。", "2A R E A Q", true], ["秧秧·玄翎", "技能 → 重擊 → 大招 → 技能 → 重擊。", "回到開頭，變奏換千咲。", "E 重擊 R E 重擊", true]], "loop": [["千咲", "技能 → 普攻3下（大剪刀）。", "直接切漂泊者·導電。", "E 3A", false], ["漂泊者·導電", "普攻4下。", "直接切千咲。", "4A", false], ["千咲", "普攻 → 聲骸 → 大招 → 強化技能（電鋸）。", "直接切秧秧·玄翎。", "A Q R 強化E", false], ["秧秧·玄翎", "普攻4下。", "直接切千咲。", "4A", false], ["千咲", "普攻兩下（電鋸第二段起跳）。", "直接切秧秧·玄翎。", "2A", false], ["秧秧·玄翎", "聲骸。", "直接切千咲。", "Q", false], ["千咲", "普攻（電鋸第三段）。", "變奏換漂泊者·導電。", "A", true], ["漂泊者·導電", "普攻兩下（要打中）→ 大招 → 技能 → 普攻 → 聲骸。", "變奏換秧秧·玄翎。", "2A R E A Q", true], ["秧秧·玄翎", "技能 → 重擊 → 大招 → 技能 → 重擊。", "回到開頭，變奏換千咲。", "E 重擊 R E 重擊", true]], "tip": "取自影片簡介的出招表。千咲共鳴效率建議 130% 以上；秧秧和雷主的普攻容易被打斷。", "chapters": []}, {"members": ["清宵", "達妮婭", "守岸人"], "title": "清達守 · 輪椅軸", "video": "BV1ge8d6pEjJ", "ref": "", "by": "鳴潮萌導小樣兒", "first": [["清宵", "大招 → 聲骸。", "直接切達妮婭。", "R Q", false], ["達妮婭", "技能。", "直接切守岸人。", "E", false], ["守岸人", "普攻兩下 → 技能 → 普攻 → 重擊（閃避取消後搖）→ 再一套 → 聲骸 → 大招。", "變奏換達妮婭。", "2A E A 重擊 閃 連A 重擊 Q R", true], ["達妮婭", "回路滿就大招 → 普攻兩下。", "直接切清宵。", "R 2A", false], ["清宵", "普攻兩下。", "直接切達妮婭。", "2A", false], ["達妮婭", "普攻兩下 → 技能兩次 → 大招。", "變奏換清宵。", "2A 2E R", true], ["清宵", "普攻3下 → 劍旋轉時處決 → 技能 → 按住普攻到第二個強化重擊 → 大招 → 聲骸。", "回到開頭，變奏換守岸人。", "3A 處決 E 長按A R Q", true]], "loop": [["守岸人", "一套回路。", "直接切達妮婭。", "連A 重擊", false], ["達妮婭", "技能。", "直接切守岸人。", "E", false], ["守岸人", "聲骸 → 大招。", "變奏換達妮婭。", "Q R", true], ["達妮婭", "回路滿就大招 → 普攻兩下。", "直接切清宵。", "R 2A", false], ["清宵", "普攻兩下。", "直接切達妮婭。", "2A", false], ["達妮婭", "普攻兩下 → 技能兩次 → 大招。", "變奏換清宵。", "2A 2E R", true], ["清宵", "普攻3下 → 劍旋轉時處決 → 技能 → 按住普攻到第二個強化重擊 → 大招 → 聲骸。", "回到開頭，變奏換守岸人。", "3A 處決 E 長按A R Q", true]], "tip": "適合三一清宵、二零達妮婭；零一的話作者建議還是帶莫寧。", "chapters": []}, {"members": ["清宵", "琳奈", "守岸人"], "title": "清琳守 · 輪椅手法", "video": "BV148bn65Eqt", "ref": "", "by": "迎著月亮逃亡", "first": [["清宵", "大招。", "直接切琳奈。", "R", false], ["琳奈", "技能。", "直接切守岸人。", "E", false], ["守岸人", "普攻3下 → 大招 → 普攻、重擊、普攻、技能、重擊，能蹭閃就蹭 → 聲骸。", "變奏換琳奈。", "3A R A 重擊 A E 重擊 Q", true], ["琳奈", "技能 → 大招 → 長按普攻蓄力 → 聲骸 → 三段跳 → 下落。", "變奏換清宵。", "E R 長按A Q 跳×3 下落A", true], ["清宵", "一直普攻到技能高亮 → 強化技能 → 重擊進強化 → 普攻4段 → 打滿能量重擊爆發 → 處決好了就放 → 大招 → 聲骸。", "回到開頭，變奏換琳奈。", "連A 強化E 重擊 4A 重擊 處決 R Q", true]], "loop": [["琳奈", "技能。", "直接切守岸人。", "E", false], ["守岸人", "打滿協奏 → 聲骸。", "變奏換琳奈。", "連A 重擊 Q", true], ["琳奈", "技能 → 大招 → 長按普攻蓄力 → 聲骸 → 三段跳 → 下落。", "變奏換清宵。", "E R 長按A Q 跳×3 下落A", true], ["清宵", "一直普攻到技能高亮 → 強化技能 → 重擊進強化 → 普攻4段 → 打滿能量重擊爆發 → 處決好了就放 → 大招 → 聲骸。", "回到開頭，變奏換琳奈。", "連A 強化E 重擊 4A 重擊 處決 R Q", true]], "tip": "共鳴效率：清宵 120% 以上、琳奈 130% 以上、守岸人 240% 以上。", "chapters": []}, {"members": ["景燃", "露帕", "莫寧"], "title": "景露莫 · 三火進階軸", "video": "BV1vsYQ6XE33", "ref": "", "by": "北夏咯咯", "first": [["景燃", "技能。", "直接切莫寧。", "E", false], ["莫寧", "普攻3下 → 重擊飛天 → 回路變色開大招 → 普攻3下 → 抬手時技能 → 強化重擊 → 聲骸。", "變奏換露帕。", "3A 重擊 R 3A E 強化重擊 Q", true], ["露帕", "大招 → 普攻1下，飛出去同時切走。", "切景燃後瞬間切回。", "R A", false], ["景燃", "普攻一下。", "瞬間切回露帕。", "A", false], ["露帕", "普攻到下落。", "切景燃後瞬間切回。", "連A 下落A", false], ["景燃", "普攻一下。", "瞬間切回露帕。", "A", false], ["露帕", "按住打強化重擊 → 技能，再切景燃普攻一下切回，協奏就滿。", "變奏換景燃。", "長按A E", true], ["景燃", "聲骸 → 大招 → 長按普攻打第一個重擊 → 按住到 a4 前衝用閃避取消 → 長按打第二個重擊 → 技能下落瞬間處決 → 第三個重擊 → 技能 → 長按打第四個重擊。", "領域變黃光後回到開頭，變奏換莫寧。", "Q R 長按A 閃 長按A E 處決 重擊 E 長按A", true]], "loop": [["莫寧", "變奏自動飛天 → 大招 → 普攻3下 → 技能 → 強化重擊 → 聲骸。", "變奏換露帕。", "R 3A E 強化重擊 Q", true], ["露帕", "大招 → 普攻1下，飛出去同時切走。", "切景燃後瞬間切回。", "R A", false], ["景燃", "普攻一下。", "瞬間切回露帕。", "A", false], ["露帕", "普攻到下落。", "切景燃後瞬間切回。", "連A 下落A", false], ["景燃", "普攻一下。", "瞬間切回露帕。", "A", false], ["露帕", "按住打強化重擊 → 技能，再切景燃普攻一下切回，協奏就滿。", "變奏換景燃。", "長按A E", true], ["景燃", "聲骸 → 大招 → 長按普攻打第一個重擊 → 按住到 a4 前衝用閃避取消 → 長按打第二個重擊 → 技能下落瞬間處決 → 第三個重擊 → 技能 → 長按打第四個重擊。", "領域變黃光後回到開頭，變奏換莫寧。", "Q R 長按A 閃 長按A E 處決 重擊 E 長按A", true]], "tip": "沒有尤諾的三火隊，莫寧最好一鏈。露帕切人冷卻時用「瞬間狂切」：切景燃普攻一下馬上切回，提前疊景燃聲骸被動。共鳴效率：景燃 120%、露帕 125%、莫寧 260%。", "chapters": []}, {"members": ["鎖暝", "散華", "守岸人"], "title": "鎖散守 · 25 秒雙變奏", "video": "BV1MRnb6DENL", "ref": "", "by": "檸檬味の小小豬", "first": [["守岸人", "兩次（普攻4下＋重擊）→ 技能 → 聲骸 → 大招。", "變奏換鎖暝。", "4A 重擊 4A 重擊 E Q R", true], ["鎖暝", "進場。", "秒切散華。", "切人", false], ["散華", "技能，冰出來就大招 → 長按重擊等指針走到藍色引爆 → 重擊補滿協奏 → 聲骸。", "變奏換鎖暝。", "E R 長按重擊 重擊 Q", true], ["鎖暝", "聲骸 → 大招 → 技能消耗協奏能量 → 普攻到回路全亮 → 強化技能 → 長按重擊打完陀螺。", "回到開頭，切守岸人。", "Q R E 連A 強化E 長按重擊", false]], "loop": [["守岸人", "普攻3下 → 技能 → 普攻兩下 → 重擊 → 聲骸 → 大招。", "變奏換鎖暝。", "3A E 2A 重擊 Q R", true], ["鎖暝", "進場。", "秒切散華。", "切人", false], ["散華", "技能，冰出來就大招 → 長按重擊等指針走到藍色引爆 → 重擊補滿協奏 → 聲骸。", "變奏換鎖暝。", "E R 長按重擊 重擊 Q", true], ["鎖暝", "聲骸 → 大招 → 技能消耗協奏能量 → 普攻到回路全亮 → 強化技能 → 長按重擊打完陀螺。", "回到開頭，切守岸人。", "Q R E 連A 強化E 長按重擊", false]], "tip": "共鳴效率：鎖暝 110%、散華 130%、守岸人 240%。", "chapters": []}, {"members": ["燈燈", "珂萊塔", "守岸人"], "title": "珂燈守 · 輪椅流程", "video": "BV1QSrCYXEW7", "ref": "", "by": "八條Vacuum", "first": [["珂萊塔", "技能。", "直接切燈燈。", "E", false], ["燈燈", "技能 → 後撤步（拿武器協奏）。", "直接切守岸人。", "E 閃", false], ["守岸人", "普攻＋技能累積協奏 → 大招 → 聲骸。", "變奏換燈燈。", "連A E R Q", true], ["燈燈", "技能（前撲）→ 大招 → 一套普攻 → 紅色條滿放技能（協奏不夠就閃避跑起來發射激光）→ 聲骸。", "變奏換珂萊塔。", "E R 連A E Q", true], ["珂萊塔", "技能 → 長按普攻 → 大招打完 → 技能 → 聲骸。", "回到開頭，變奏換燈燈。", "E 長按A R E Q", true]], "loop": [["燈燈", "技能（前撲）。", "直接切守岸人。", "E", false], ["守岸人", "普攻累積協奏 → 大招 → 聲骸。", "變奏換燈燈。", "連A R Q", true], ["燈燈", "技能（前撲）→ 大招 → 一套普攻 → 紅色條滿放技能（協奏不夠就閃避跑起來發射激光）→ 聲骸。", "變奏換珂萊塔。", "E R 連A E Q", true], ["珂萊塔", "技能 → 長按普攻 → 大招打完 → 技能 → 聲骸。", "回到開頭，變奏換燈燈。", "E 長按A R E Q", true]], "tip": "珂萊塔共鳴效率最好 130%，燈燈約 140%，守岸人 220% 以上。燈燈帶異響空靈可以回協奏。", "chapters": []}, {"members": ["秧秧", "長離", "維里奈"], "title": "長秧維 · 20 秒固定順序", "video": "BV1PWsmeFEkS", "ref": "", "by": "厲不厲害你柴哥", "first": [["長離", "普攻1下 → 技能 → 強化重擊。", "同時切秧秧。", "A E 強化重擊", false], ["秧秧", "普攻 → 技能兩下。", "直接切長離。", "A 2E", false], ["長離", "入場普攻打出心眼 → 心眼爭。", "同時切維里奈。", "A 心眼", false], ["維里奈", "普攻 → 技能 → 大招。", "直接切長離。", "A E R", false], ["長離", "聲骸。", "直接切維里奈。", "Q", false], ["維里奈", "聲骸 → 跳A打滿協奏。", "變奏換長離。", "Q 跳A", true], ["長離", "心眼衝 → 技能 → 心眼爭，協奏滿。", "變奏換秧秧。", "心眼衝 E 心眼爭", true], ["秧秧", "變奏進場，被動和協奏都滿。", "變奏換長離。", "變奏", true], ["長離", "心眼衝 → 技能時按住普攻打強化重擊 → 技能 → 重擊 → 大招 → 重擊爆發。", "回到開頭，切秧秧。", "心眼衝 E 強化重擊 E 重擊 R 重擊", false]], "loop": [["秧秧", "普攻（被打斷就用重擊）→ 技能兩下。", "直接切長離。", "A 2E", false], ["長離", "入場直接觸發心眼爭。", "同時切維里奈。", "心眼", false], ["維里奈", "有大招：普攻 → 技能 → 大招；沒大招：只放技能。", "直接切長離。", "A E R ／ E", false], ["長離", "聲骸。", "直接切維里奈。", "Q", false], ["維里奈", "（沒大招那輪先入場普攻）→ 聲骸 → 跳A打滿協奏。", "變奏換長離。", "Q 跳A", true], ["長離", "心眼衝 → 技能 → 心眼爭，協奏滿。", "變奏換秧秧。", "心眼衝 E 心眼爭", true], ["秧秧", "變奏進場，被動和協奏都滿。", "變奏換長離。", "變奏", true], ["長離", "心眼衝 → 技能時按住普攻打強化重擊 → 技能 → 重擊 → 大招 → 重擊爆發。", "回到開頭，切秧秧。", "心眼衝 E 強化重擊 E 重擊 R 重擊", false]], "tip": "維里奈大招 25 秒，隔一輪才有；沒大招那輪少放一次技能、第二次上場多打入場普攻。秧秧最好帶協奏武器，長離共鳴效率 110% 即可。", "chapters": []}, {"members": ["莫特斐", "景燃", "維里奈"], "title": "景莫維 · 輪椅軸", "video": "BV1axYL6jEut", "ref": "", "by": "清晨不易", "first": [["維里奈", "聲骸 → 大招 → 跳起普攻兩下。", "直接切莫特斐。", "Q R 跳2A", false], ["莫特斐", "打滿特殊藍條 → 技能 → 技能 → 大招 → 長按聲骸。", "變奏換景燃。", "連A E E R 長按Q", true], ["景燃", "聲骸 → 大招 → 按住普攻打重擊 → 技能 → 處決 → 重擊 → 技能 → 第三個重擊 → 按住打第四個重擊。", "回到開頭，變奏換莫特斐。", "Q R 長按A E 處決 重擊 E 重擊 長按A", true]], "loop": [["莫特斐", "雙技能 → 大招。", "直接切維里奈。", "2E R", false], ["維里奈", "跳起普攻兩下。", "直接切莫特斐。", "跳2A", false], ["莫特斐", "強化技能 → 長按聲骸。", "變奏換景燃。", "強化E 長按Q", true], ["景燃", "聲骸 → 大招 → 按住普攻打重擊 → 技能 → 處決 → 重擊 → 技能 → 第三個重擊 → 按住打第四個重擊。", "回到開頭，變奏換莫特斐。", "Q R 長按A E 處決 重擊 E 重擊 長按A", true]], "tip": "字幕把維里奈、莫特斐的名字念得很像，步驟請對照原片。", "chapters": []}, {"members": ["坎特蕾拉", "弗洛洛", "守岸人"], "title": "弗坎守 · 全時停輪椅循環", "video": "BV1kq8KzjEip", "ref": "", "by": "問號七月三-老號", "first": [["弗洛洛", "閃避 → 普攻第三段（紅音符）→ 強化普攻（紅）→ 聲骸 → 用技能彈刀（彩）→ 強化普攻（紅）→ 普攻3段＋強化普攻（紅×2，湊滿六音符）→ 強化重擊 → 大招。", "變奏換守岸人。", "閃 a3 強化A Q E 強化A 3A 強化A 強化重擊 R", true], ["守岸人", "照常開大招、打滿協奏，途中放聲骸（觸發赫卡忒強化攻擊）。", "變奏換坎特蕾拉。", "R 連A Q", true], ["坎特蕾拉", "技能 → 重擊 → 進深境後大招 → 強化普攻三次 → 強化技能 → 聲骸。", "回到開頭，變奏換弗洛洛。", "E 重擊 R 3×強化A 強化E Q", true]], "loop": [["弗洛洛", "變奏進場直接普攻第三段（彩）→ 強化普攻（紅）→ 聲骸 → 技能（彩）→ 強化普攻（紅）→ 普攻3段＋強化普攻（紅×2）→ 強化重擊 → 大招。", "變奏換守岸人。", "a3 強化A Q E 強化A 3A 強化A 強化重擊 R", true], ["守岸人", "照常開大招、打滿協奏，途中放聲骸（觸發赫卡忒強化攻擊）。", "變奏換坎特蕾拉。", "R 連A Q", true], ["坎特蕾拉", "技能 → 重擊 → 進深境後大招 → 強化普攻三次 → 強化技能 → 聲骸。", "回到開頭，變奏換弗洛洛。", "E 重擊 R 3×強化A 強化E Q", true]], "tip": "全程沒合軸，啟動和循環幾乎一樣。弗洛洛只拿紅色和彩色音符，讓赫卡忒的強化攻擊都帶時停，坎特蕾拉的強化技能就不容易被打斷。王飛起來前要用技能彈刀。", "chapters": []}]) if(!matching(entry.members)){rotationBook.push(entry);laoerSubs.add(entry)}
// B站字幕補軸 結束
const heartGuide=matching(["心","鎖暝","守岸人"]);
// 2026-12-21 使用者要求：只留官方攻略站推薦的組合（主角＋兩格隊友各挑一位，official.js）。資料仍在上面，要恢復就刪掉下面兩行。
const officialKeys=new Set(Object.entries(window.WuOfficial||{}).flatMap(([c,o])=>o.team.length===2?o.team[0].flatMap(b=>o.team[1].map(z=>guideKey([c,b,z]))):[]));
if(officialKeys.size){rotationBook.splice(0,rotationBook.length,...rotationBook.filter(g=>officialKeys.has(guideKey(g.members))));bookN=-1}
// 圖解與文字使用同一份步驟。區塊寬度只供閱讀。
// 練習中按手機或瀏覽器的「返回」＝離開練習，不會跳去別頁
let drillHist=false;
function drillBack(on){
 if(on===drillHist||$('v-teams').hidden)return;
 drillHist=on;
 try{if(on){if(!history.state?.drill)history.pushState({drill:1},'')}else if(history.state?.drill)history.back()}catch{}
}
addEventListener('popstate',()=>{if(!drillHist||history.state?.drill||location.hash!=='#teams')return;drillHist=false;drawGuide(currentGuide,practiceLoop,-1);scrollTo(0,0)});
let axes=store.get('axes',{}),axisText=innerWidth<700,axisBase=false,axisFilter='all',cursor=0;
const stages=['開場','重複'];
const filmTime=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
const axSrc=g=>g.custom?'自訂軸':g.easy==='video'?g.by+' · B 站教學整理的'+window.WuEasy.about(g).type+'軸':g.easy==='self'?'本站自排，還沒在遊戲裡實測':g.easy==='wiki'?'庫街區 WIKI 的隊伍攻略，玩家共同編輯，沒有影片實測':g.easy==='swap'?g.by+' 的軸，把'+g.swap[0]+'換成'+g.swap[1]+'，沒有影片實測':g.easy?'用官方攻略站上玩家投稿的單人連招接成，沒有影片實測':g.cf?'長風ei · 原片核對':laoerSubs.has(g)?(g.by||'打遊戲的老二')+' · B 站 AI 字幕整理，未核對實戰':'攻略簡化練習軸';
const cfUrl=g=>'https://www.bilibili.com/video/'+g.cf.id+'/';
function validAxes(a){
 return a&&typeof a==='object'&&!Array.isArray(a)&&Object.entries(a).every(([key,x])=>{
  const m=key.split('|');
  return m.length===3&&new Set(m).size===3&&m.every(v=>Object.hasOwn(CH,v))&&m.filter(v=>v.startsWith('漂泊者')).length<=1&&guideKey(m)===key&&
  Array.isArray(x)&&x.length===2&&x.every(p=>Array.isArray(p)&&p.length>0&&p.length<=24&&p.every(r=>Array.isArray(r)&&r.length===4&&m.includes(r[0])&&typeof r[1]==='string'&&r[1].trim()&&r[1].length<=96&&typeof r[2]==='boolean'&&typeof r[3]==='string'&&r[3].length<=90));
 });
}
function customGuide(m){
 const x=axes[guideKey(m)];
 const toSteps=rows=>rows.map(([n,k,v,z])=>[n,z||explainKeys(k),v?'等協奏滿，觸發變奏。':'按順序接下一段。',k,v]);
 return {members:m,title:'我的自訂軸',custom:true,first:toSteps(x[0]),loop:toSteps(x[1]),tip:'這份軸跟著三位隊員保存，換位置也找得到。',chapters:[]};
}
function syncCustom(){
 for(const k of Object.keys(axes))if(!bookOf(k.split('|')))rotationBook.push(customGuide(k.split('|')));
}
syncCustom();
function axisView(g){
 if(!g)return g;
 return axes[guideKey(g.members)]&&(!axisBase||g.custom)?{...customGuide(g.members),cf:g.cf}:g;
}
let localHeads={},headsWait=null;const loadHeads=()=>headsWait||=new Promise(r=>{const s=document.createElement('script');s.src='heads.js';s.onload=()=>{localHeads=window.wuHeads||{};r()};s.onerror=()=>{headsWait=null;r()};document.head.append(s)})
const laneColors=['#8ac7ff','#ffac99','#76e1c3'];
const legend='A 普攻　3A 普攻三次　a3 第三段　E 技能　強E 強化技能　R 大招　R2 第二段大招　強化重擊 量條滿了再長按普攻　Q 聲骸　閃 閃避　( ) 可略過';
function explainKeys(k){
 return k.replace(/機(?=a|Q|2A)/g,'機甲').replace(/a(\d)/g,'普攻第$1段').replace(/(\d+)A/g,'普攻$1下').replace(/(\d+)居合/g,'居合$1次').replace(/強E|2E|R1|R2|[AERQ閃]/g,t=>({A:'普攻',E:'技能',強E:'強化技能','2E':'連按兩次技能',R:'大招',R1:'第一段大招',R2:'第二段大招',Q:'聲骸',閃:'閃避'}[t])).replaceAll('(','（可選 ').replaceAll(')','）').replaceAll('只接變奏','變奏入場，不出招').replaceAll('空普攻','空中普攻').replaceAll('鋸終','打出電鋸終結技').replaceAll('跳普攻','跳起普攻').replaceAll('下落普攻','下落攻擊').replaceAll('普攻第2段普攻第3段','普攻第2、3段').replaceAll('跳×3','跳三次').replaceAll('重擊×2','重擊兩次').replace(/ (?=[^）])/g,' → ').replaceAll('可選 → ','可選 ').replaceAll('） → ','） → ')+'。'
}
function axisString(g){
 return [g.members.join(' / ')+'　'+g.title,...[g.first,g.loop||g.first].map((rows,p)=>'【'+stages[p]+'】\n'+rows.map(([n,a,s,k,v],i)=>{
  const to=(rows[i+1]||(g.loop||g.first)[0])[0];
  return (i+1)+'. '+n+'　'+k+(to===n?'':v?'　→ 變奏換'+to:'　→ 換'+to);
 }).join('\n')),...(g.info?[g.info]:[]),legend,axSrc(g),...(g.cf&&!g.custom?[g.tip,cfUrl(g),...g.cf.time.map((t,i)=>(i<g.cf.time.length/2?'開場':'重複')+' '+filmTime(t)+' '+cfUrl(g)+'?t='+t)]:[])].join('\n\n');
}
function keyLines(k){
 const toks=k.trim().split(/\s+/),lines=[[]];let used=0;
 for(const t of toks){const n=Array.from(t).reduce((s,c)=>s+(c.charCodeAt(0)<128?9:16),0);
 if(used&&used+n>132){lines.push([]);used=0}
 lines.at(-1).push([t,n]);used+=n+12}
 return lines;
}
const fgKey=t=>/R/.test(t)?'#ffda86':/E/.test(t)?'#6ed9ff':/Q/.test(t)?'#baacff':/閃|重擊|長按/.test(t)?'#90f0c3':'#f4f1ea';
function geometry(g,p){
 const rows=p&&g.loop?g.loop:g.first;
 let x=113;
 const parts=rows.map(([n,a,s,k,v],i)=>{
  const lane=g.members.indexOf(n),lines=keyLines(k),w=Math.min(460,Math.max(76,...lines.map(l=>l.reduce((z,t)=>z+t[1]+12,8))));
  const part={lane,x,w,i,lines,k,n,v};x+=w+48;return part;
 });
 const dy=Math.max(84,Math.max(...parts.map(x=>x.lines.length))*20+46);
 return {parts,dy,width:x+65,height:dy*3+28};
}
function drawing(g,p,icons,selected=-1,span=0,print=false){
 const {parts,dy,width,height}=geometry(g,p),W=Math.max(width,span);
 const y=n=>16+dy*(n+.5),gap=(W-width)/parts.length;
 let svg='<rect width="'+W+'" height="'+height+'" rx="13" fill="#0f0f11"/>';
 const txt=(x,y,t,size=14,fill='#efece5',bold=600,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+bold+'" fill="'+fill+'" text-anchor="middle" '+extra+'>'+esc(t)+'</text>';
 g.members.forEach((n,l)=>{
  const b=y(l),c=laneColors[l];
  svg+='<rect x="97" y="'+(b-22)+'" width="'+(W-110)+'" height="44" rx="6" fill="#1a1a1d"/><path d="M101 '+b+' H'+(W-13)+'" stroke="#36363a" stroke-width="42" stroke-dasharray="1 18"/>';
  svg+='<circle cx="49" cy="'+(b-9)+'" r="22" fill="#2a2a2e" stroke="'+c+'"/><image href="'+esc(icons[l])+'" x="28" y="'+(b-30)+'" width="42" height="42" style="clip-path:circle(50%);transform-box:fill-box"/>'+txt(49,b+30,n,n.length>5?12:14,c);
 });
 parts.forEach(({lane,x,w,i,lines,n,k,v})=>{
  const c=laneColors[lane],cy=y(lane),h=Math.max(lines.length*20+12,38);
  x+=gap*i;w+=gap;
  const active=i===selected;
  svg+='<g '+(print?'':'data-node="'+i+'" tabindex="0" role="button" aria-label="'+esc((i+1)+' '+n+' '+k)+'" aria-pressed="'+active+'"')+'>';
  svg+='<rect x="'+x+'" y="'+(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="7" fill="'+(active?'#33302a':'#1f1f23')+'" stroke="'+(active?'#ffdc93':c)+'" stroke-width="'+(active?2.4:1.2)+'"/>';
  svg+=txt(x+9,cy-h/2-6,String(i+1).padStart(2,'0'),12,c);
  lines.forEach((line,j)=>{
   const total=line.reduce((z,t)=>z+t[1]+12,0)-12;
   let left=x+(w-total)/2;
   line.forEach(([t,sz],m)=>{
    const b=cy+(j-(lines.length-1)/2)*20+5;
    if(m)svg+=txt(left-6,b-1,'·',12,'#a5a199');
    svg+=txt(left+sz/2,b,t,15,fgKey(t),700,sz>w-8?'textLength="'+(w-8)+'" lengthAdjust="spacingAndGlyphs"':'');left+=sz+12;
   });
  });svg+='</g>';
  const next=parts[i+1]?.lane??g.members.indexOf((g.loop||g.first)[0][0]),ny=y(next),dir=Math.sign(ny-cy),cx=x+w+24,color=dir&&v?'#ffbf65':'#8caee2';
  if(dir){
   svg+='<path d="M'+(cx-22)+' '+cy+' H'+cx+' V'+ny+' h17" fill="none" stroke="'+color+'" stroke-width="1.8"/><path fill="'+color+'" d="M'+(cx+13)+' '+(ny-5)+' l9 5 -9 5Z"/>';
   const mid=cy+dir*dy/2;
   svg+='<rect x="'+(cx-18)+'" y="'+(mid-10)+'" width="36" height="20" rx="5" fill="'+(v?'#603c22':'#213958')+'"/>'+txt(cx,mid+4,v?'變奏':'切換',12,color);
  }else svg+=txt(cx,cy+5,'→',18,color);
  if(i===parts.length-1)svg+=txt(cx+49,ny+5,'↻ 循環',14,'#84e6bf');
 });
 return '<svg xmlns="http://www.w3.org/2000/svg" font-family="Microsoft JhengHei, Noto Sans TC, sans-serif" style="'+(print?'':'width:100%;height:auto;min-width:'+Math.round(W*.82)+'px')+'" width="'+W+'" height="'+height+'" viewBox="0 0 '+W+' '+height+'" aria-label="'+stages[+p]+'軸">'+svg+'</svg>';
}
function diagram(g,p,step){
 const rows=p&&g.loop?g.loop:g.first;
 const [n,a,s,k]=rows[cursor];
 return '<div class="axBox"><div class="axMeta"><b>'+stages[+p]+'軸 · '+(g.custom?'自訂':g.easy?window.WuEasy.about(g).type:g.cf?'原片操作':laoerSubs.has(g)?'字幕整理':'攻略簡化版')+'</b><span>由左到右看順序，格寬不代表秒數</span></div>'+
 '<div class="axScroll" id="axScroll" tabindex="0" aria-label="橫向捲動，點招式看說明">'+drawing(g,p,g.members.map(iconOf),cursor,Math.max(0,Math.min(1000,($('guideShell').clientWidth||0)-58)))+'</div>'+
 (step>=0?'':'<div class="axRead"><button id="axPrev" class="plain" aria-label="上一段" '+(cursor===0?'disabled':'')+'>‹</button><div aria-live="polite"><b>'+(cursor+1)+' / '+rows.length+'　'+n+'</b>　<span>'+esc(k)+'</span><div>'+esc(a)+' <em>'+esc(s)+'</em></div></div><button id="axNext" class="plain" aria-label="'+(cursor===rows.length-1?'進入循環':'下一段')+'">'+(cursor===rows.length-1?'↻':'›')+'</button></div>')+'</div>';
}
function axisPanel(g,loop,step){
 const chosen=axisView(g),cf=g.cf,p=+loop,has=!!axes[guideKey(g.members)],guide=chosen.custom?'自訂軸':g.easy?window.WuEasy.about(g).type:g.cf?'原片操作':laoerSubs.has(g)?'字幕整理':'攻略練習';
 const url=cf?cfUrl(g):'';
 const check=cf?.partner&&!chosen.custom?'<div class="evidence">Claude 依長風ei 原片的片尾流程圖轉錄</div>':cf&&!chosen.custom?'<div class="evidence"><span>對照'+stages[p]+'畫面</span>'+cf.time.slice(p*cf.time.length/2,(p+1)*cf.time.length/2).map(t=>guideLink(url+'?t='+t,filmTime(t),'stamp')).join('')+'</div>':'';
 const source=cf?'<div class="cfTag"><span>'+['長風ei',cf.model,cf.seconds?cf.seconds+' 秒':'',cf.kind+'軸'].filter(Boolean).join(' · ')+'</span>'+guideLink(url,'▶ 看原片','cfMovie')+'</div>':'';
 const phase=chosen.loop&&loop?chosen.loop:chosen.first;
 cursor=Math.max(0,Math.min(cursor,phase.length-1));
 const btn=(id,title,pr)=>'<button type="button" id="'+id+'" class="plain" '+(pr==null?'':'aria-pressed="'+pr+'"')+'>'+title+'</button>';
 const sub=g.easy&&!chosen.custom?'<div class="cfTag subTag"><span>'+esc(axSrc(g))+'</span>'+(g.video?guideLink(videoUrl(g),'▶ 看原片','cfMovie'):guideLink(g.ref,g.ref.includes('kurobbs')?'看文字原文':'看攻略原文','cfMovie'))+'</div>':laoerSubs.has(g)&&!chosen.custom?'<div class="cfTag subTag"><span>'+(g.by||'打遊戲的老二')+' · B 站 AI 字幕整理，未核對實戰'+'</span>'+guideLink(videoUrl(g),'▶ 看原片','cfMovie')+'</div>':'';
 return sub+source+check+'<div class="axTools"><div>'+btn('axDiagram','看圖',!axisText)+btn('axText','看文字',axisText)+'</div><div>'+
 (has&&!g.custom?btn('axBase',chosen.custom?'看原教學':'看我的軸'):'')+'</div></div>'+
 (axisText?'<div class="axCaption">'+stages[p]+'軸 · '+guide+'</div>':diagram(chosen,p,step))+
 '<details class="axMore"><summary>更多：編輯、複製、匯出圖片</summary><div>'+btn('axEdit','編輯排軸')+btn('axCopy','複製文字')+btn('axExport','匯出圖片')+'</div></details><div class="axLegend">'+legend+'</div>'+(chosen.info?'<div class="axInfo">'+chosen.info+'</div>':'')+
 (cf&&!chosen.custom?'<p class="axRef">藍線直接切人，金線接變奏。</p>':'');
}
function revealCursor(){
 const s=$('axScroll');if(!s)return;
 const node=s.querySelector('[data-node="'+cursor+'"]');if(!node?.getBoundingClientRect)return;
 const b=node.getBoundingClientRect(),a=s.getBoundingClientRect();
 if(b.left<a.left+4||b.right>a.right-8)s.scrollLeft+=b.left-a.left-(a.width-b.width)/2;
}
async function copyAxis(g){
 const t=axisString(g);
 try{await navigator.clipboard.writeText(t);notify('已複製開場和重複兩段文字')}
 catch{$('axClipboard').value=t;$('axCopyDlg').showModal();$('axClipboard').select()}
}
async function exportAxis(g){await loadHeads();
 const images=await Promise.all(g.members.map(async n=>{
  const img=new Image();img.src=localHeads[iconOf(n)]||iconOf(n);await img.decode();
  const c=document.createElement('canvas');c.width=c.height=96;
  const ctx=c.getContext('2d');ctx.beginPath();ctx.arc(48,48,48,0,Math.PI*2);ctx.clip();ctx.drawImage(img,0,0,96,96);return c.toDataURL()
 }));
 const W=Math.max(1160,...[0,1].map(p=>geometry(g,p).width)),H=geometry(g,0).height+geometry(g,1).height+220;
 const label=(y,t,size,c)=>'<text x="20" y="'+y+'" font-size="'+size+'" font-weight="600" fill="'+c+'">'+esc(t)+'</text>';
 let top=61,svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" font-family="Microsoft JhengHei,sans-serif"><rect width="100%" height="100%" fill="#101012"/>'+label(34,g.members.join('  /  ')+'　·　'+g.title,23,'#ffdb99');
 for(const p of [0,1]){
  svg+=label(top,'0'+(p+1)+'　'+stages[p]+'軸',17,p?'#7bdfbf':'#93caff')+'<g transform="translate(0 '+(top+12)+')">'+drawing(g,p,images,-1,W,true)+'</g>';
  top+=geometry(g,p).height+47;
 }
 svg+=label(top-4,legend,15,'#cfcabf')+label(top+22,g.info||'區塊寬度表示操作先後，並非秒數。',15,'#efece5')+label(top+46,'鳴潮組隊練軸　·　'+(g.custom?'自訂軸':g.easy?axSrc(g):g.cf?'原片操作':laoerSubs.has(g)?(g.by||'打遊戲的老二')+' · 字幕整理，未核對實戰':'攻略簡化版')+(g.cf&&!g.custom?'　·　長風ei　'+g.cf.id+(g.cf.partner?'　·　片尾圖':'　·　原片 '+g.cf.time.map(filmTime).join(' / ')):''),14,'#a5a199')+'</svg>';
 const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 const img=new Image();img.src=src;await img.decode();
 const c=document.createElement('canvas'),scale=Math.min(2,7600/W);
 c.width=Math.round(W*scale);c.height=Math.round(H*scale);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 const file=g.members.join('-')+'-啟動與循環';
 if($('axPic').src.startsWith('blob:'))URL.revokeObjectURL($('axPic').src);$('axPic').src=URL.createObjectURL(await new Promise(resolve=>c.toBlob(resolve)));$('axPng').href=$('axPic').src;$('axPng').download=file+'.png';
 if($('axSvg').href.startsWith('blob:'))URL.revokeObjectURL($('axSvg').href);
 $('axSvg').href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));$('axSvg').download=file+'.svg';$('axExportDlg').showModal();
}




let drillAuto=0,drillPaused=false,drillTimer=0,currentGuide=null,practiceLoop=false,stepIndex=-1,drill={mode:'view',laps:0,pos:0,errs:0,lapErrs:0,passStart:0,boot:0,last:0,best:0,msg:''};
// 現成打法的順序：主力推出的版本由新到舊，同版本照角色庫順序，同主力把強的放前面
const axMemo=new Map;
function axMain(g){
 const L=window.WuLab,k=guideKey(g.members),old=axMemo.get(k);if(old)return old;
 const c=L?L.leadOf(g.members):g.members[0],o={c,v:(CHAR_VER[CH[c][1]]||1).toFixed(1),i:Object.keys(CH).indexOf(c),p:L?L.base(g.members):0};if(L)axMemo.set(k,o);return o;
}
var listAll=false;
function optionsFor(list){
 const key=guideKey(team.slots);
 $('drillPicks').hidden=!!$('findGuide').value.trim();$('guideCount').textContent='共 '+list.length+' 隊';const cut=!listAll&&!$('findGuide').value.trim()&&axisFilter==='all'&&!axisEl&&list.length>24;$('listMore').hidden=!cut;$('listMore').textContent='顯示全部 '+list.length+' 隊';
 let ver='';const heads={};for(const g of list){const o=axMain(g),h=heads[o.v]||=[];if(!h.includes(o.c))h.push(o.c)}
 $('teamList').innerHTML=(cut?list.slice(0,24):list).map(g=>{const o=axMain(g),h=o.v===ver?'':'<h3 class="tmVer"><b>'+o.v+' 版</b>'+heads[o.v].map(esc).join('、')+'</h3>',order=[o.c,...g.members.filter(n=>n!==o.c)];ver=o.v;return h+'<button type="button" class="tmCard" data-pick="'+rotationBook.indexOf(g)+'" aria-pressed="'+(guideKey(g.members)===key)+'"><span class="tmFaces">'+order.map(n=>'<img src="'+iconOf(n)+'" alt="" loading="lazy">').join('')+'</span><b>'+order.map(esc).join(' / ')+'</b><small>'+(window.WuEasy?(E=>{const l=E.list(g.members),x=matching(g.members),z=E.about(x);return z.type+'軸 '+E.stars(z.star)+(l.length>1?'<span class="nWay">共 '+l.length+' 種打法</span>':'')+(axes[guideKey(g.members)]?'<span class="nWay">我編過</span>':'')})(window.WuEasy):esc(g.title))+'</small>'+(window.wuRecTag?.(g.members)||'')+'</button>'}).join('')||'<p class="empty">'+(axisFilter==='own'?'角色庫裡還湊不出這裡的隊伍。先到「我的角色」勾選你有的角色。':axisFilter==='mine'?'還沒有編過軸。選好一隊後，在「更多」裡按「編輯排軸」。':'找不到符合的隊伍。試試只打一位角色，或改用「自己挑三位」。')+'</p>';
}
$('teamList').onclick=e=>{const b=e.target.closest('[data-pick]');if(b)pickTeam(rotationBook[+b.dataset.pick].members)};
function matchGuide(){axisBase=false;drawGuide(teamFull()?matching(team.slots)||null:null)}
function noGuide(){
 const picked=team.slots.filter(Boolean);
 if(picked.length<3)return '<div class="noMatch"><b>'+(picked.length?'再選 '+(3-picked.length)+' 位就好':'先在上面選一隊')+'</b><p>選好之後，這裡會列出每一步要按什麼、什麼時候換人，也可以直接跟著練。</p></div>';
 const near=rotationBook.map(g=>[g,g.members.filter(n=>picked.includes(n)).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]),off=window.WuOfficial||{};
 return '<div class="noMatch"><b>這三位還沒有整理好的打法</b><p>下面是每位在官方攻略站上的連招（玩家投稿），照著打就可以。想要一步一步跟著練，可以改練隊員相近、有完整打法的隊伍。</p>'+
 '<p class="nearT">有完整打法的隊伍</p><div class="nearList">'+near.map(g=>'<button type="button" class="tmCard" data-preview="'+rotationBook.indexOf(g)+'"><span class="tmFaces">'+g.members.map(n=>'<img src="'+iconOf(n)+'" alt="">').join('')+'</span><b>'+g.members.map(esc).join(' / ')+'</b></button>').join('')+'</div><p class="nearT">基礎連招</p>'+
 '<ul class="soloCombo">'+picked.map(n=>'<li><img src="'+iconOf(n)+'" alt=""><div><b>'+esc(n)+'</b><p>'+(off[n]?.combo?esc(off[n].combo):'官方攻略站還沒有這位的連招')+'</p></div></li>').join('')+'</ul>'+
 '<p class="nearT">會自己排軸的話</p><button type="button" class="btn" id="newAxis">自己排軸</button></div>';
}
function guideLink(url,label,cls=''){return '<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>'}
function drawGuide(g,loop=false,step=-1,keep=false){
 if(g&&guideKey(team.slots)!==guideKey(g.members)){setTeam(g.members);pickOpen=false;slotAim=-1;renderTeamBox()}
 if(currentGuide!==g||(step>=0&&stepIndex<0))drillReset();
 if(currentGuide!==g)axisBase=false;
 if(!keep)cursor=Math.max(0,step);
 if(step!==stepIndex||loop!==practiceLoop||currentGuide!==g){drill.pos=0;drill.msg=''}
 currentGuide=g;practiceLoop=loop;stepIndex=step;
 const el=$('guideBody');$('v-teams').classList.toggle('custom',pickTab==='custom');$('v-teams').dataset.state=step>=0&&g?'drill':g||teamFull()?'ready':'pick';drillBack(step>=0&&!!g);
 if(!g){el.innerHTML=noGuide();drillSchedule(-1);return}
 const base=g;g=axisView(g);const rows=loop&&g.loop?g.loop:g.first,order=rows.map(x=>x[0]).join(' → ');
 const link=g.video&&!base.cf?guideLink(videoUrl(g),'▶ '+(g.by||'老二')+'的原片','movie'):'';
 const marks=(g.chapters||[]).map(([label,s])=>guideLink(videoUrl(g)+'&t='+s+'s',label+' '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),'chapter')).join('');
 el.innerHTML='<div class="lessonTitle"><div><h3>'+g.title+'</h3></div>'+link+'</div>'+
 (step>=0?'':(window.wuWays?.(base)||'')+(window.wuBasics?.()||'')+(window.wuTeamNew?.(g.members)===false?window.wuRecLine(g.members):'')+'<h3 class="wayTitle">你想怎麼練？</h3><div class="ways3"><button type="button" class="way3" id="practice"><i><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd></i><b>看著學</b><span>一步一步看該按什麼，看懂再往下。</span></button><button type="button" class="way3" data-prgo="type"><i><kbd>E</kbd><kbd class="on">R</kbd><kbd>Q</kbd></i><b>動手練</b><span>照提示按。按對亮綠燈，按錯會告訴你該按哪個。</span></button>'+(matchMedia('(pointer:coarse)').matches?'<button type="button" class="way3" data-prgo="sheet"><i class="scr"><em>E → R → 2</em></i><b>邊打邊看</b><span>整輪按法列成一張小抄，放在遊戲旁邊照著打。</span></button><button type="button" class="way3" data-prgo="game"><i class="scr"><em>現在按 E</em></i><b>進遊戲練</b><span>提示浮在遊戲畫面上，跟著你按的鍵走。需要 Windows 電腦。</span></button>':'<button type="button" class="way3" data-prgo="game"><i class="scr"><em>現在按 E</em></i><b>進遊戲練</b><span>提示浮在遊戲畫面上，跟著你按的鍵走。需要 Windows 電腦。</span></button><button type="button" class="way3" data-prgo="sheet"><i class="scr"><em>E → R → 2</em></i><b>邊打邊看</b><span>整輪按法列成一張小抄，放在遊戲旁邊照著打。</span></button>')+'</div>')+
 (step>=0?'<div class="drExit"><button type="button" class="btn" id="practice">← 離開練習</button><b>'+drillOrdered(g).members.map(esc).join('・')+'</b></div>':'<button type="button" class="stuckBtn" data-stuck=""><b>打不過？</b><span>角色很強卻過不了，照順序找出原因</span></button><h3 class="wayTitle">整套打法</h3>')+
 '<div class="rhythm"><div class="seg" id="phases"><button data-phase="0" aria-pressed="'+(!loop)+'">開場</button><button data-phase="1" aria-pressed="'+loop+'">之後一直重複</button></div></div>'+
 (step>=0?window.wuRecLine?.(g.members)||'':'')+
 (step>=0?drillPanel(drillOrdered(g),loop,step):'')+
 (g.tip?'<p class="coach"><b>重點</b>'+esc(g.tip)+'</p>':'')+axisPanel(base,loop,step)+
 (step>=0?'':'<ol class="axisSteps" '+(!axisText?'hidden':'')+'>'+rows.map(([name,act,swap,keys],i)=>'<li><span class="ordinal">'+(i+1)+'</span><div class="actor"><img src="'+iconOf(name)+'" alt=""><b>'+name+'</b></div><div class="motion"><span class="axKey">'+forteZ(esc(keys))+'</span>'+forteZ(esc(act),1)+'<small>'+esc(swap)+'</small></div></li>').join('')+'</ol>')+
 '<details class="fold guideMore"><summary>更多說明與來源</summary><div class="flow">'+(loop&&!g.loop?'接回第一位，照同一套順序打。<br>':'')+order+'</div>'+
  (marks&&!base.cf?'<div class="chapters"><span>老二的影片章節</span>'+marks+'</div>':'')+
 '<details class="decode"><summary>怎麼看協奏？影片裡的 A、E、R、Q 是什麼？</summary>看血條左邊的圓圈，集滿時換人，下一位會用變奏技能進場。A 是普攻，長按普攻是重擊，E 是共鳴技能，R 是大招，Q 是聲骸技能。例如 3A 是打三下，a3 則是只接第三段。R1 和 R2 是第一、第二段大招。括號裡的動作可略過。「只接變奏」表示進場後馬上換人。</details>'+
 '<div class="credits">'+[g.ref?guideLink(g.ref,'攻略參考'):'',base.cf?guideLink(cfProfile,'長風ei 的頻道'):g.video?'示範影片來自「'+(g.by||'打游戲的老二')+'」，攻略步驟另行整理。':'',guideLink('https://www.wuwa-rotation.com/zh-tw/','鳴潮排軸編輯器')].filter(Boolean).join('　·　')+'</div></details>';
 if(!axisText)revealCursor();
 drillSchedule(step);
}
const aliasAxis=n=>({'蕾貝卡':'麗貝卡 丽贝卡','鑒心':'鑑心 鉴心','漂泊者·導電':'雷主 雷','漂泊者·氣動':'風主 風','秧秧·玄翎':'秧 玄翎','莫寧':'莫 宁 寧','布蘭特':'船','尤諾':'月','維里奈':'維 维','洛瑟菈':'洛','露帕':'露','鎖暝':'锁暝 锁','緋雪':'绯雪 绯','達妮婭':'达妮娅 达','愛彌斯':'爱弥斯 爱','嘉貝莉娜':'嘉','長離':'长离 长'}[n]||'');
// 鳴潮助手的每張推薦卡含三個可選位置；僅把完全相同的隊員連上團隊軸。
const recCards=[{"id":0,"slots":[["鎖暝"],["琳奈","散華"],["莫寧","守岸人","維里奈"]]},{"id":1,"slots":[["心"],["鎖暝"],["莉莉"]]},{"id":2,"slots":[["心"],["鎖暝"],["守岸人","維里奈","卜靈"]]},{"id":3,"slots":[["心"],["琳奈","漂泊者·導電"],["穗穗","千咲","卜靈"]]},{"id":4,"slots":[["心"],["今汐"],["守岸人","維里奈"]]},{"id":5,"slots":[["清宵"],["達妮婭"],["莫寧"]]},{"id":6,"slots":[["清宵"],["琳奈"],["莫寧","夏空","守岸人"]]},{"id":7,"slots":[["愛彌斯"],["達妮婭"],["千咲","穗穗","露帕"]]},{"id":8,"slots":[["愛彌斯"],["琳奈"],["莫寧"]]},{"id":9,"slots":[["愛彌斯"],["露帕"],["莫寧","布蘭特","長離"]]},{"id":10,"slots":[["景燃"],["尤諾","莫特斐"],["守岸人","露帕"]]},{"id":11,"slots":[["景燃"],["尤諾","蕾貝卡","莫特斐"],["守岸人","維里奈"]]},{"id":12,"slots":[["景燃"],["莫特斐","莫寧"],["露帕"]]},{"id":13,"slots":[["秧秧·玄翎"],["千咲"],["穗穗"]]},{"id":14,"slots":[["秧秧·玄翎"],["琳奈","蕾貝卡","尤諾","弗洛洛"],["穗穗","千咲","莫寧"]]},{"id":15,"slots":[["秧秧·玄翎"],["莫特斐"],["維里奈"]]},{"id":16,"slots":[["露西"],["蕾貝卡"],["莫寧","守岸人","維里奈"]]},{"id":17,"slots":[["緋雪"],["洛瑟菈","琳奈"],["穗穗","千咲","莫寧","維里奈"]]},{"id":18,"slots":[["緋雪"],["吟霖","折枝","長離","鑒心"],["穗穗","千咲"]]},{"id":19,"slots":[["西格莉卡"],["仇遠","洛瑟菈"],["莉莉"]]},{"id":20,"slots":[["西格莉卡"],["仇遠","洛瑟菈"],["夏空","守岸人","弗洛洛","維里奈"]]},{"id":21,"slots":[["西格莉卡"],["琳奈","夏空"],["莫寧","漂泊者·氣動","守岸人","維里奈"]]},{"id":22,"slots":[["陸·赫斯"],["達妮婭","琳奈","散華"],["莫寧","守岸人","維里奈"]]},{"id":23,"slots":[["嘉貝莉娜","長離"],["布蘭特"],["露帕"]]},{"id":24,"slots":[["嘉貝莉娜"],["露帕"],["莫寧"]]},{"id":25,"slots":[["嘉貝莉娜"],["仇遠","洛瑟菈"],["守岸人","維里奈"]]},{"id":26,"slots":[["嘉貝莉娜"],["布蘭特","莫特斐"],["露帕"]]},{"id":27,"slots":[["奧古斯塔"],["尤諾","琳奈","蕾貝卡","莫特斐"],["守岸人","維里奈","莫寧"]]},{"id":28,"slots":[["尤諾"],["琳奈"],["莫寧","夏空","守岸人"]]},{"id":29,"slots":[["尤諾"],["琳奈","夏空","吟霖","鑒心"],["莫寧","守岸人","維里奈"]]},{"id":30,"slots":[["弗洛洛"],["嘉貝莉娜","奧古斯塔","忌炎"],["守岸人","維里奈"]]},{"id":31,"slots":[["弗洛洛"],["洛瑟菈","坎特蕾拉","西格莉卡","琳奈"],["仇遠","洛可可","守岸人"]]},{"id":32,"slots":[["弗洛洛"],["洛瑟菈","坎特蕾拉"],["仇遠","洛可可","守岸人","丹瑾"]]},{"id":33,"slots":[["弗洛洛"],["西格莉卡","洛可可","丹瑾"],["仇遠","守岸人","卜靈"]]},{"id":34,"slots":[["弗洛洛"],["丹瑾"],["守岸人","漂泊者·湮滅","卜靈"]]},{"id":35,"slots":[["卡提希婭"],["夏空"],["千咲","漂泊者·氣動","守岸人"]]},{"id":36,"slots":[["卡提希婭"],["漂泊者·氣動"],["千咲","散華","漂泊者·氣動"]]},{"id":37,"slots":[["夏空"],["琳奈","散華"],["莫寧","千咲","守岸人"]]},{"id":38,"slots":[["贊妮"],["菲比"],["漂泊者·衍射","守岸人"]]},{"id":39,"slots":[["贊妮"],["菲比","夏空","尤諾","弗洛洛","莫特斐"],["漂泊者·衍射"]]},{"id":40,"slots":[["卡提希婭"],["夏空","長離","散華"],["漂泊者·氣動"]]},{"id":41,"slots":[["菲比"],["琳奈","千咲"],["夏空"]]},{"id":42,"slots":[["布蘭特"],["露帕","散華"],["莫寧","守岸人","維里奈"]]},{"id":43,"slots":[["菲比"],["琳奈","千咲","莫特斐","尤諾","夏空","散華","蕾貝卡","弗洛洛"],["漂泊者·衍射"]]},{"id":44,"slots":[["菲比"],["千咲","長離"],["漂泊者·衍射","夏空"]]},{"id":45,"slots":[["菲比"],["漂泊者·衍射"],["守岸人","維里奈"]]},{"id":46,"slots":[["漂泊者·湮滅"],["琳奈","洛可可","丹瑾"],["莫寧","守岸人","維里奈"]]},{"id":47,"slots":[["漂泊者·湮滅"],["洛可可","丹瑾","散華"],["守岸人","維里奈"]]},{"id":48,"slots":[["珂萊塔"],["琳奈","折枝","布蘭特","坎特蕾拉"],["莫寧","守岸人","維里奈"]]},{"id":49,"slots":[["珂萊塔"],["桃祈","秧秧"],["維里奈","卜靈"]]},{"id":50,"slots":[["椿"],["琳奈","洛可可","散華"],["莫寧","守岸人","維里奈"]]},{"id":51,"slots":[["椿"],["丹瑾","坎特蕾拉"],["守岸人","維里奈"]]},{"id":52,"slots":[["相里要"],["琳奈","吟霖"],["莫寧","守岸人","維里奈"]]},{"id":53,"slots":[["相里要"],["長離","鑒心","秧秧"],["守岸人","維里奈"]]},{"id":54,"slots":[["長離"],["愛彌斯","布蘭特"],["露帕"]]},{"id":55,"slots":[["長離"],["布蘭特","今汐","相里要","卡提希婭","安可","熾霞","秧秧"],["守岸人","維里奈"]]},{"id":56,"slots":[["今汐"],["心","折枝","吟霖","坎特蕾拉"],["守岸人","維里奈"]]},{"id":57,"slots":[["今汐"],["布蘭特","長離"],["維里奈"]]},{"id":58,"slots":[["忌炎"],["夏空"],["守岸人","維里奈","漂泊者·氣動"]]},{"id":59,"slots":[["忌炎"],["尤諾","弗洛洛","蕾貝卡","莫特斐"],["守岸人","夏空","維里奈"]]},{"id":60,"slots":[["忌炎"],["琳奈"],["莫寧"]]},{"id":61,"slots":[["卡卡羅"],["相里要"],["守岸人","維里奈"]]},{"id":62,"slots":[["卡卡羅"],["琳奈","吟霖"],["莫寧","守岸人","維里奈"]]},{"id":63,"slots":[["安可"],["露帕"],["莫寧","守岸人","布蘭特"]]},{"id":64,"slots":[["安可"],["散華","長離"],["守岸人","維里奈"]]},{"id":65,"slots":[["凌陽"],["琳奈","折枝"],["莫寧","守岸人","維里奈"]]},{"id":66,"slots":[["凌陽"],["散華"],["守岸人","維里奈"]]},{"id":67,"slots":[["熾霞"],["布蘭特","莫寧","安可"],["露帕"]]},{"id":68,"slots":[["秋水"],["夏空"],["漂泊者·氣動"]]},{"id":69,"slots":[["秋水"],["散華"],["守岸人","維里奈","漂泊者·氣動"]]},{"id":70,"slots":[["丹瑾"],["坎特蕾拉","洛可可","莫特斐"],["守岸人","維里奈"]]},{"id":71,"slots":[["卡提希婭"],["長離","散華"],["守岸人"]]},{"id":72,"slots":[["長離"],["吟霖","漂泊者·湮滅"],["維里奈"]]},{"id":73,"slots":[["漂泊者·衍射"],["秧秧"],["維里奈"]]}],roleKeys={"鎖暝":{"ref":"team/0","items":[["合擊循環",["變奏","A","A〔E取消〕","E〔R取消〕","R","a1","延奏","下一輪","變奏","E","長按 E","延奏"]],["輸出循環",["變奏","R","E〔閃取消〕","閃","重擊","重擊","重擊","重擊〔閃取消〕","閃","重擊","重擊","重擊","重擊〔E取消〕","E","長按 E","延奏"]]]},"心":{"ref":"team/1","items":[["電光循環",["變奏","a4","重擊","R","A〔E取消〕","E","E","A","A〔閃取消〕","A","A〔閃取消〕","A〔重擊取消〕","重擊","R","延奏"]],["合擊循環",["變奏","a3","a4","重擊","R","E〔換人〕","延奏","下一輪","變奏","A","A〔閃取消〕","A","A〔閃取消〕","A〔重擊取消〕","重擊","R","E〔換人〕","延奏"]]]},"清宵":{"ref":"team/5","items":[["標準循環",["變奏","重擊","重擊","重擊","重擊","重擊","E","重擊","重擊","重擊","重擊","重擊","重擊","R","延奏"]]]},"愛彌斯":{"ref":"team/7","items":[["簡易循環",["變奏","A","A","R","A","A","A〔E取消〕","E","A","A","A","E","重擊〔R取消〕","R","延奏"]],["起手循環",["E","A","A〔換人〕"]],["標準循環",["變奏〔跳取消〕","跳〔R取消〕","R","A","A","A〔E取消〕","E","A","A","A〔E取消〕","E","重擊〔R取消〕","R","E","A","A〔換人〕","延奏"]],["1鏈+ · 起手",["E","變奏〔跳取消〕","跳〔R取消〕","R","E","A","A","A〔E取消〕","E","重擊","A","A〔E取消〕","E","A","A","A〔E取消〕","E","重擊〔R取消〕","R","E","A","A〔換人〕","延奏"]]]},"景燃":{"ref":"team/10","items":[["標準循環",["變奏","R","重擊","A","A","A","重擊","E","A","重擊","E","A","重擊","延奏"]],["2鏈+ · 循環",["重擊〔起手／換人〕","變奏","R","重擊","A","A","A","重擊","E","A","重擊","E","A","重擊","延奏"]]]},"秧秧·玄翎":{"ref":"team/13","items":[["標準循環",["變奏","A","A","A","A","E","重擊","空中 A","A","A","A〔R取消〕","R","E","重擊","延奏"]]]},"露西":{"ref":"team/16","items":[["循環",["變奏","E","E","a2","a3","a4〔E取消〕","E","A","A","A","A","重擊","重擊〔R取消〕","R","延奏"]]]},"緋雪":{"ref":"team/17","items":[["簡易循環",["變奏","a3","重擊〔R取消〕","R","E","E","A","A","A","A","A","閃","A×3","重擊","長按 R","延奏"]],["標準循環",["變奏","a3〔閃取消／可選〕","重擊〔R取消〕","R","A","A","A〔E取消〕","E","E","A","A","A〔取消〕","閃","A×3〔閃取消〕","閃","重擊","長按 R","E〔換人〕","延奏"]],["2鏈+ · 起手",["變奏","a3","重擊","R","A","A","A〔E取消〕","E〔閃取消〕","閃","A×2〔E取消〕","E","A","A","A〔閃取消〕","閃","A×2〔閃取消〕","閃","重擊","長按 R","E〔換人〕","延奏"]]]},"西格莉卡":{"ref":"team/19","items":[["標準循環",["變奏","a2","a3","a4","A〔重擊取消〕","重擊〔R取消〕","R","a2","a3","a4","A〔重擊取消〕","重擊〔取消〕","長按 E","延奏"]]]},"陸·赫斯":{"ref":"team/22","items":[["標準循環",["變奏","跳","跳","E","A〔閃取消〕","閃","空中 A","跳","跳","E","A〔閃取消〕","閃","空中 A","跳","跳","E","空中 A〔R取消〕","R","E〔換人〕","延奏"]]]},"嘉貝莉娜":{"ref":"team/23","items":[["標準循環",["變奏","a2","a3","重擊第1段","重擊第2段","重擊第3段〔閃取消〕","閃","重擊第1段","重擊第2段〔E取消〕","E〔R取消〕","R","A","A〔閃取消〕","閃","A","A〔閃取消〕","閃","A〔閃取消〕","閃","A","A〔換人〕","延奏"]]]},"奧古斯塔":{"ref":"team/27","items":[["3回路循環",["變奏","重擊","A","E","重擊","A","重擊〔取消〕","R","重擊〔E取消〕","E","E","E〔取消〕","長按 R","A×9","R","跳","延奏"]]]},"尤諾":{"ref":"team/28","items":[["標準混傷循環",["變奏","E〔Q取消〕","輕雲套用 Q，可接 R 取消","R","跳〔閃取消〕","閃","A","A〔E取消〕","E〔取消〕","閃","A","A〔E取消〕","E〔取消〕","重擊〔換人〕","延奏"]],["副輸出循環",["變奏","E〔R取消〕","R","跳〔閃取消〕","閃","A〔E取消〕","E〔取消〕","A","A","A〔E取消〕","E〔取消〕","重擊〔換人〕","延奏"]],["主輸出循環",["變奏","E","跳","A","A","A〔取消〕","E〔取消〕","R","A","A","A〔取消〕","E〔取消〕","重擊〔換人〕","延奏"]],["6鏈 · 輸出循環",["變奏","E〔R取消〕","R","跳〔閃取消〕","閃","A","A","A","E〔取消〕","閃","E〔取消〕","重擊","A","A","A","E〔取消〕","閃","E","延奏"]]]},"弗洛洛":{"ref":"team/30","items":[["起手",["換人","a2","a3〔閃取消〕","閃","A〔E取消〕","E","A〔Q取消〕","Q","a1","a2","a3〔閃取消〕","閃","A〔重擊取消〕","重擊〔R取消〕","R","延奏"]],["循環",["變奏","a3〔閃取消〕","閃","A〔E取消〕","E","A〔Q取消〕","Q","a1","a2","a3〔閃取消〕","閃","A〔重擊取消〕","重擊〔R取消〕","R","延奏"]]]},"卡提希婭":{"ref":"team/35","items":[["標準循環",["卡提希婭 變奏","卡提希婭 a2","卡提希婭 a3","卡提希婭 a4〔E取消〕","卡提希婭 E","空中 A·卡提希婭〔R取消〕","R","E·芙露德莉絲 1","重擊·芙露德莉絲","芙露德莉絲 a3","芙露德莉絲 a4","芙露德莉絲 a5〔E取消〕","E·芙露德莉絲 2","芙露德莉絲 a3","芙露德莉絲 a4","芙露德莉絲 a5〔R取消〕","R","卡提希婭 重擊〔換人／可選〕","延奏"]],["低風蝕循環",["卡提希婭 變奏","卡提希婭 E","空中 A·卡提希婭〔R取消〕","R","E·芙露德莉絲 1","E·芙露德莉絲 2","芙露德莉絲 a3","芙露德莉絲 a4","芙露德莉絲 a5〔R取消〕","R","卡提希婭 a2","卡提希婭 a3","卡提希婭 a4〔R取消〕","R","芙露德莉絲 a2","芙露德莉絲 a3","芙露德莉絲 a4","芙露德莉絲 a5〔R取消〕","R","卡提希婭 a1","卡提希婭 a2","卡提希婭 a3","卡提希婭 a4〔重擊取消〕","卡提希婭 重擊〔換人〕","延奏"]]]},"夏空":{"ref":"team/37","items":[["標準循環",["變奏","a3","a4〔跳取消〕","跳","空中 A","空中 A","a4〔E取消〕","E","重擊〔R取消〕","R","延奏"]],["標準起手循環",["跳","空中 A","空中 A","a4〔跳取消〕","跳","空中 A","空中 A","a4〔跳取消〕","跳","空中 A","空中 A","a4〔E取消〕","E","重擊〔取消〕","R","延奏"]],["3~5鏈 · 循環",["變奏","a3","a4〔E取消〕","E×2","重擊〔R取消〕","R","延奏"]],["0~2鏈 · 輸出循環",["變奏","a3","a4〔跳取消〕","跳","空中 A","空中 A","a4〔E取消〕","E","重擊〔跳取消〕","跳","空中 A","空中 A","a4〔跳取消〕","跳","空中 A","空中 A","a4〔跳取消〕","跳","空中 A","空中 A","a4〔跳取消〕","跳","重擊〔R取消〕","R","延奏"]],["3鏈+ · 輸出循環",["變奏","a3","a4〔閃取消〕","閃","重擊〔跳取消〕","跳","空中 A","空中 A","a4〔跳取消〕","跳","空中 A","空中 A","a4〔E取消〕","E","重擊〔跳取消〕","跳","空中 A","空中 A","a4〔跳取消〕","跳","空中 A","空中 A","a4〔E取消〕","E","重擊〔R取消〕","R","延奏"]]]},"贊妮":{"ref":"team/38","items":[["標準循環·雙夜落",["變奏","E","R","A","A","A","A","A","A〔R取消〕","R","E","a3〔換人〕","延奏"]]]},"菲比":{"ref":"team/41","items":[["標準循環·赦罪",["變奏","E〔閃取消〕","閃","重擊〔R取消〕","R","A","A","A〔閃取消〕","閃","重擊","A","A","A〔閃取消〕","閃","重擊","A","A","A〔閃取消〕","閃","重擊","A","A","A〔閃取消〕","閃","重擊〔取消〕","延奏"]],["標準循環·告解",["變奏〔R取消〕","R","E〔閃取消〕","閃","A","A","A〔閃取消〕","閃","重擊","下一輪","A","A","A〔閃取消〕","閃","重擊〔取消〕","延奏"]]]},"布蘭特":{"ref":"team/42","items":[["標準循環",["變奏","R","空中 A","重擊","空中 A","E","延奏"]]]},"漂泊者·湮滅":{"ref":"team/46","items":[["標準循環",["變奏","空中 A","E〔Q取消〕","Q〔閃取消〕","閃","a1","a2","a3〔重擊取消〕","重擊〔Q取消〕","Q〔閃取消〕","閃","A","A","A","A","A〔E取消〕","E〔R取消〕","R","A","A","A","A","A〔Q取消〕","Q〔換人〕","延奏"]]]},"珂萊塔":{"ref":"team/48","items":[["起手（重要）",["E","E〔換人〕"]],["標準循環",["變奏","E","E","空中 A","重擊〔R取消〕","R","R×4","R","E","E〔取消／可選〕","延奏"]]]},"椿":{"ref":"team/50","items":[["標準循環",["變奏","E〔Q取消〕","Q〔閃取消〕","閃","重擊","重擊","重擊","重擊","重擊〔Q取消〕","Q〔閃取消〕","閃〔R取消〕","R","A〔E取消〕","E","重擊","重擊","重擊","重擊","重擊〔E取消〕","E","Q〔換人〕","延奏","下一輪","變奏","E〔Q取消〕","Q〔閃取消〕","閃","重擊","重擊","重擊","重擊","重擊〔Q取消〕","Q〔閃取消〕","閃〔R取消〕","R","A〔E取消〕","E","重擊","重擊","重擊","重擊","重擊〔Q取消〕","Q〔閃取消〕","閃","A","E","重擊","重擊","重擊","重擊","重擊〔E取消〕","E〔換人〕","延奏"]],["白髮循環",["變奏","E","跳","重擊","重擊","R","E","跳","重擊","重擊","重擊","延奏"]]]},"相里要":{"ref":"team/52","items":[["標準循環",["變奏","重擊〔E取消〕","E〔R取消〕","R","E","空中 A","E","A","A","A","E","E","空中 A","E〔換人取消〕","Q〔換人〕","延奏"]]]},"長離":{"ref":"team/54","items":[["起手",["R","回路·重擊·焚身以火〔換人〕"]],["標準循環",["變奏","A·心眼·衝","E","重擊","A·心眼·衝","空中 A〔閃取消〕","閃","空中 A","A·心眼·衝","E","A·心眼·征","重擊·焚身以火","R","重擊·焚身以火〔換人〕","延奏"]]]},"今汐":{"ref":"team/56","items":[["起手",["a1","a2","a3","a4","E","R","化身 a1","化身 a2","化身 a3","化身 a4","E","延奏"]],["循環",["變奏","E","R","化身 E","化身 a1","化身 a2","化身 a3","化身 a4","E","延奏","下一輪","變奏","E","化身 E","化身 a1","化身 a2","化身 a3","化身 a4","E","延奏"]]]},"忌炎":{"ref":"team/58","items":[["標準循環",["變奏","R","A〔E取消〕","E","A〔閃取消〕","E〔換人〕","延奏"]]]},"卡卡羅":{"ref":"team/61","items":[["開場預熱",["a1","E","a2","E","a3","a4","E〔取消〕","重擊〔取消〕","下一輪","E","E","E","重擊〔取消〕"]],["普攻爆發連招",["Q","變奏","R","重擊〔取消／可選〕","A","A","A","A","A","重擊〔換人取消〕","A","A","A","A","A","重擊〔換人取消〕","延奏"]]]},"安可":{"ref":"team/63","items":[["標準循環",["變奏","E〔取消〕","R","a1","a2","a3","a4〔E取消〕","E","a1","a2","a3","a4〔閃取消〕","閃","a1","a2","a3","a4〔E取消〕","E","重擊〔換人〕","延奏"]]]},"凌陽":{"ref":"team/65","items":[["6鏈·普攻循環",["變奏","R","重擊","A","E","A","E","A","E","A","E","A","E","A〔換人〕","延奏"]]]},"熾霞":{"ref":"team/67","items":[["爆發連招",["Q","變奏","E·回路","E·回路","R","E·回路","E·回路","延奏"]]]},"秋水":{"ref":"team/68","items":[["循環",["E","變奏","R","E","a1","a2","a3","a4","a5","Q","延奏"]]]},"丹瑾":{"ref":"team/70","items":[["標準循環·混傷",["變奏","E×2〔Q取消〕","Q〔閃取消〕","閃〔R取消〕","R","a1","a2","a3","E×3","重擊〔換人〕","延奏"]],["標準循環·輸出",["變奏","E×2〔Q取消〕","Q〔閃取消〕","閃","E","a2","a3","E×3〔Q取消〕","Q〔閃取消〕","閃〔R取消〕","R","E","a2","a3","E×3〔Q取消〕","Q〔閃取消〕","閃","重擊","A","延奏"]]]},"漂泊者·衍射":{"ref":"team/73","items":[["起手",["換人","a2","a3","重擊","A〔E取消〕","E","A〔換人〕","下一輪","換人","a2","a3","重擊","A〔R取消〕","R","E","A〔換人〕","延奏"]],["循環",["變奏","E","A〔換人〕","下一輪","換人","a2","a3","重擊","A〔R取消〕","R","E","A〔換人〕","延奏"]]]},"莉莉":{"ref":"avatar/1512","items":[["0鏈·1精 · 起手",["a1","a2","a3〔E取消〕","E〔重擊取消〕","重擊","重擊〔R取消〕","R","延奏"]],["0鏈 · 循環",["變奏","a3〔E取消〕","E〔重擊取消〕","重擊","重擊〔R取消〕","R","延奏"]],["0鏈·0精 · 起手",["a1","a2","a3","a4〔E取消〕","E〔重擊取消〕","重擊","重擊〔R取消〕","R","延奏"]],["起手",["E〔重擊取消〕","重擊","重擊〔R取消〕","R","延奏"]],["循環",["變奏","重擊","重擊〔R取消〕","R","延奏"]]]},"穗穗":{"ref":"avatar/1110","items":[["起手",["A","A","A","E","A","A","A","A","A〔R取消〕","R","延奏"]],["循環",["變奏","E","A","A","A","A〔R取消〕","R","延奏"]],["3鏈+ · 循環",["E","a4〔R取消〕","R","延奏"]]]},"漂泊者·導電":{"ref":"avatar/1310","items":[["標準循環",["變奏","a1","a2","a3","a4","E","A〔R取消〕","R","E","延奏"]],["輸出循環",["變奏","E","A〔可選〕","下一輪","變奏","長按 E","R","下一輪","長按 E","E〔跳取消〕","延奏"]]]},"洛瑟菈":{"ref":"avatar/1109","items":[["標準循環",["變奏","長按 E","R","下一輪","重擊·普攻","重擊·普攻","重擊·普攻","重擊","延奏"]]]},"蕾貝卡":{"ref":"avatar/1308","items":[["起手",["變奏","A〔閃取消〕","閃","A","A","重擊","重擊","重擊〔Q取消〕","R","砰！煙花〔換人〕","延奏"]],["循環",["變奏〔跳取消〕","跳","A〔E取消〕","E〔閃取消〕","閃","A","重擊","重擊〔Q取消〕","R","砰！煙花〔換人〕","延奏"]]]},"達妮婭":{"ref":"avatar/1211","items":[["標準循環",["變奏","A〔E取消〕","E〔R取消〕","R","A","A〔跳取消〕","跳","空中 A","空中 A〔E取消〕","E","E〔R取消〕","R","延奏","下一輪","A〔E取消〕","E〔閃取消〕","閃","A","A","A","A〔R取消〕","R","A","A〔跳取消〕","跳","空中 A","空中 A〔E取消〕","E","E〔R取消〕","R","延奏"]]]},"莫寧":{"ref":"avatar/1209","items":[["起手",["a1","a2","a3","重擊","A","A","A〔E取消〕","E","重擊〔R取消〕","R","延奏"]],["循環",["變奏","A","A","A〔E取消〕","E","重擊〔R取消〕","R","延奏"]],["跳過回路循環",["變奏","A","A","A〔R取消〕","R","E〔換人〕"]]]},"琳奈":{"ref":"avatar/1509","items":[["標準循環",["變奏〔R取消〕","E〔R取消〕","R","重擊〔跳取消〕","跳×3","空中 A","延奏"]],["標準循環（手機）",["變奏〔跳取消〕","跳〔A取消〕","空中 A","重擊〔R取消〕","R","跳×3","空中 A","延奏"]],["6鏈 · 循環",["變奏","重擊×2","塗鴉爆破","E","跳×3","重擊〔取消〕","空中 A","R","延奏"]]]},"千咲":{"ref":"avatar/1508","items":[["起手",["a1","a2〔E取消〕","E","A","A","A〔R取消〕","R","a2〔E取消〕","E","A","A","A〔換人〕","延奏"]],["循環",["變奏","a2","A","A〔R取消〕","R","E","A","A","A〔換人〕","延奏"]]]},"卜靈":{"ref":"avatar/1307","items":[["無變奏循環",["a1","a2","a3","a4〔E取消〕","E","a4","重擊","重擊〔R取消〕","R","延奏"]],["變奏循環",["變奏","a1","a2〔跳取消〕","跳","空中 A〔E取消〕","E","a4","重擊","重擊","R","延奏"]]]},"仇遠":{"ref":"avatar/1411","items":[["標準混傷循環",["變奏","A","A〔E取消／可選〕","E〔R取消〕","R","重擊","重擊","重擊","延奏"]],["無變奏循環",["重擊","A","重擊","A〔Q取消〕","輕雲套用 Q，可閃避取消","R","A","A〔閃取消〕","閃","A","A〔重擊取消〕","重擊","重擊","重擊〔換人〕","延奏"]],["3鏈+ · 輸出循環",["變奏","A","A〔R取消〕","R","重擊","重擊","重擊","E","A","A〔重擊取消〕","重擊","重擊","重擊","延奏"]]]},"露帕":{"ref":"avatar/1207","items":[["起手",["E〔R取消〕","R","A","空中 A","空中 A","空中 A","A","E","延奏"]],["循環",["變奏","E〔R取消〕","R","A","空中 A","空中 A","空中 A","A〔跳取消〕","跳〔E取消〕","E","延奏"]]]},"坎特蕾拉":{"ref":"avatar/1607","items":[["標準循環",["變奏","E〔R取消〕","R","重擊","E","A","A","A〔E取消〕","E","Q〔換人〕","延奏"]]]},"漂泊者·氣動":{"ref":"avatar/1408","items":[["標準起手循環",["換人","a2","a3〔E取消〕","E","A","A","空中 A","a4〔E取消〕","E","A","A","R","E","延奏","E"]],["標準循環",["變奏","A","A〔R取消〕","R","E","A","A","空中 A","E〔換人〕","延奏","E"]],["轉化起手循環",["變奏","A","A","E","空中 A","a4〔E取消〕","E","A","A","空中 A〔R取消〕","R","E〔換人〕","延奏","E"]],["轉化循環",["變奏","A","A","E〔R取消〕","R","E","A","A","空中 A","E〔換人〕","延奏","E"]]]},"洛可可":{"ref":"avatar/1606","items":[["標準循環",["變奏","a4〔R取消〕","R","E〔閃取消〕","閃","A","A","A〔Q取消〕","Q〔換人〕","延奏"]],["1鏈+ · 混傷循環",["變奏","E〔閃取消〕","閃","A","A","A〔Q取消〕","R","Q〔換人〕","延奏"]],["6鏈 · 主輸出循環",["變奏","a4〔R取消〕","R","E〔閃取消〕","閃","A","A","A","A〔換人〕","延奏"]]]},"守岸人":{"ref":"avatar/1505","items":[["0鏈·1精 · 起手",["a1","a2","a3〔E取消〕","E","a2","a3〔重擊取消〕","重擊〔閃取消〕","閃","a1","a2〔跳取消〕","跳","空中 A","重擊〔R取消〕","R","延奏"]],["0鏈·1精 · 循環",["變奏","a1","a2","a3〔E取消〕","E","a2","重擊〔R取消〕","R","延奏"]],["0鏈·4精+ · 起手",["a1","a2","a3〔E取消〕","E","a2","a3〔重擊取消〕","重擊〔R取消〕","R","a1〔閃取消〕","閃","a1","a2〔重擊取消〕","重擊〔跳取消〕","跳","空中 A〔換人〕","延奏"]],["0鏈·4精+ · 循環",["變奏","a1","a2","a3〔E取消〕","E","重擊〔R取消〕","R","a1〔換人〕","延奏"]],["0鏈·0精 · 起手",["a1","a2","a3〔E取消〕","E","a2","a3〔重擊取消〕","重擊〔跳取消〕","跳","空中 A","A","a3〔跳取消〕","跳","空中 A","重擊〔R取消〕","R","跳","空中 A〔換人〕","延奏"]],["0鏈·0精 · 循環",["變奏","a1","a2","a3〔E取消〕","E","a2","a3〔重擊取消〕","重擊〔R取消〕","R","跳","空中 A〔換人〕","延奏"]],["3鏈+ · 起手",["a1","a2","a3〔E取消〕","E","a2","重擊〔R取消〕","R","延奏"]],["3鏈+ · 循環",["變奏","E〔R取消〕","R","延奏"]]]},"折枝":{"ref":"avatar/1105","items":[["標準循環",["變奏","a1","a2","a3","E","重擊","E〔跳取消〕","E〔R取消〕","R","E〔閃取消〕","延奏"]]]},"吟霖":{"ref":"avatar/1302","items":[["標準循環",["變奏","a4","E","重擊〔E取消〕","E〔R取消〕","R","a1","重擊","Q〔換人〕","延奏"]]]},"維里奈":{"ref":"avatar/1503","items":[["不換入·1精+ · 循環",["換人","a3","a4","a5〔E取消〕","E〔R取消〕","R","跳","空中 A","空中 A","延奏"]],["2鏈+·無變奏 · 循環",["換人","E〔R取消〕","R","跳","空中 A","空中 A","延奏"]],["不換入·0精 · 循環",["換人","a3","a4","a5〔E取消〕","E〔R取消〕","R","跳","空中 A","空中 A","空中 A","延奏"]],["換入·1精+ · 循環",["變奏","E〔R取消〕","R","跳","空中 A","空中 A","延奏"]],["換入·0精 · 循環",["變奏","E〔R取消〕","R","a1〔跳取消〕","跳","空中 A","空中 A","空中 A","延奏"]]]},"秧秧":{"ref":"avatar/1402","items":[["標準協奏循環",["a3","重擊","重擊","R〔取消〕","a1","重擊","重擊","E〔取消〕","跳〔取消〕","空中 A","延奏"]]]},"散華":{"ref":"avatar/1102","items":[["標準循環·5鏈+",["變奏","E〔R取消〕","R","重擊","Q〔換人〕","延奏"]],["0鏈 · 起手",["變奏","E〔Q取消〕","Q〔閃取消〕","閃〔R取消〕","R","重擊","重擊","重擊〔換人〕","延奏","下一輪","變奏","E〔Q取消〕","Q〔閃取消〕","閃〔R取消〕","R","重擊","重擊〔換人〕","延奏"]]]},"莫特斐":{"ref":"avatar/1204","items":[["標準循環",["變奏","E〔E取消〕","E〔R取消〕","R","a1","a2","a3","a4","E〔Q取消〕","Q〔換人〕","延奏"]]]},"桃祈":{"ref":"avatar/1601","items":[["示例循環",["a1","a2","a3","變奏","彈反 1","彈反 2","彈反 3","R","a1","a2","a3","a4","E","延奏"]]]}},recURL='https://mc.appfeng.com/';
let recIndex=2,recPicks=[],recList=[];
const recMatch=(r,arr)=>arr.length===3&&arr.every((v,i)=>r.slots[i].includes(v))&&new Set(arr.map(n=>n.startsWith('漂泊者')?'漂泊者':n)).size===3;
function recVariants(r){
 const [a,b,c]=r.slots;
 return a.flatMap(x=>b.flatMap(y=>c.map(z=>[x,y,z]))).filter(m=>recMatch(r,m)&&(!officialKeys.size||officialKeys.has(guideKey(m))));
}
const recMaps=recCards.map(r=>recVariants(r).map(m=>({m,get g(){return matching(m)}})));
function filterAxes(){
 if(!window.WuEasy)return; // 打法資料載完時 easy.js 會重畫一次，先不做，免得同一份清單做兩次
 const words=$('findGuide').value.trim().split(/[\s、，,＋+/]+/u).filter(Boolean).map(guideNormalize);
 const list=rotationBook.filter(g=>{
  if(axisFilter==='cf'&&!g.cf||axisFilter==='mine'&&!axes[guideKey(g.members)]||axisFilter==='own'&&!window.wuTeamHas?.(g.members)||axisFilter==='new'&&!window.wuTeamNew?.(g.members))return false;
  if(axisEl&&CH[g.members[0]][2]!==axisEl)return false;
  const choices=g.members.map(n=>guideNormalize(n+' '+CH[n][1]+' '+aliasAxis(n)));
  const perm=(word,rest)=>!word||rest.some((s,i)=>s.includes(word[0])&&perm(word.slice(1),rest.filter((_,j)=>j!==i)));
  return words.every(w=>(g.cf&&guideNormalize(g.title+g.cf.model+g.cf.kind).includes(w))||choices.some(s=>s.includes(w))||w.length<=3&&perm(w,choices));
 });
 optionsFor(list.sort((a,b)=>{const x=axMain(a),y=axMain(b);return y.v-x.v||x.i-y.i||y.p-x.p}));
}
$('findGuide').oninput=filterAxes;
$('listMore').onclick=()=>{listAll=true;filterAxes()};
$('ownOnly').onchange=e=>{axisFilter=e.target.checked?'own':'all';$('axFilter').value=axisFilter;filterAxes()};
let axisEl='';
$('axFilter').onchange=e=>{axisFilter=e.target.value;$('ownOnly').checked=axisFilter==='own';filterAxes()};
$('axEl').innerHTML='<option value="">主力不限屬性</option>'+Object.keys(EL).map(x=>'<option>'+x+'</option>').join('');
$('axEl').onchange=e=>{axisEl=e.target.value;filterAxes()};
let draftAxis,edPhase=0,edHistory=[],edFuture=[],dragRow=null,edTeam=[],focusRow=0,editOriginal='';
function openEditor(g,preview){
 edTeam=g?g.members.slice():(preview||team.slots).slice();
 const pack=r=>r.map(([n,a,s,k,v])=>[n,k,!!v,'']);
 draftAxis=g?(g.custom?structuredClone(axes[guideKey(edTeam)]):[pack(g.first),pack(g.loop||g.first)]):[0,1].map(()=>edTeam.map(n=>[n,'',false,'']));
 edPhase=g?+practiceLoop:0;edHistory=[];edFuture=[];focusRow=0;editOriginal=JSON.stringify(draftAxis);
 $('axEditTitle').textContent=edTeam.join(' / ');$('axErr').textContent='';renderEd();$('axEditor').showModal();
}
function recordEd(){
 const json=JSON.stringify(draftAxis);
 if(edHistory.at(-1)!==json){edHistory.push(json);if(edHistory.length>60)edHistory.shift()}
 edFuture=[];edButtons();
}
function edButtons(){
 $('axUndo').disabled=!edHistory.length;$('axRedo').disabled=!edFuture.length;
 $('axAdd').disabled=draftAxis[edPhase].length>=24;
}
function renderEd(){
 const rows=draftAxis[edPhase];focusRow=Math.min(focusRow,rows.length-1);
 $('axFirst').setAttribute('aria-pressed',!edPhase);$('axLoop').setAttribute('aria-pressed',!!edPhase);
 $('axClone').textContent=edPhase?'套用啟動順序':'套用循環順序';
 $('axRows').innerHTML=rows.map(([n,k,v,z],i)=>'<div class="edRow" data-row="'+i+'"><span draggable="true" class="handle" title="拖曳排序">⠿ '+(i+1)+'</span><select aria-label="第'+(i+1)+'段角色" data-col="0">'+edTeam.map(m=>'<option '+(m===n?'selected':'')+'>'+esc(m)+'</option>').join('')+'</select><input data-col="1" maxlength="96" value="'+esc(k)+'" placeholder="例：3A E 重擊 R" aria-label="第'+(i+1)+'段按鍵"><label><input type="checkbox" data-col="2" '+(v?'checked':'')+'>變奏換人</label><div class="edCtl"><button type="button" data-delta="-1" '+(i?'':'disabled')+' aria-label="往前移">↑</button><button type="button" data-delta="1" '+(i+1<rows.length?'':'disabled')+' aria-label="往後移">↓</button><button type="button" data-delta="0" '+(rows.length>1?'':'disabled')+' aria-label="移除這一段">×</button></div><input data-col="3" maxlength="90" value="'+esc(z)+'" placeholder="換人時機或提醒（選填）" aria-label="第'+(i+1)+'段備註"></div>').join('');
 edButtons();
}
function shiftRow(from,to){
 const rows=draftAxis[edPhase];if(from==null||from<0||from>=rows.length||to>=rows.length||from===to)return;
 recordEd();const r=rows.splice(from,1)[0];if(to>=0)rows.splice(to,0,r);
 focusRow=Math.max(0,to);renderEd();
}
const edRoot=$('axRows');
edRoot.onfocusin=e=>{focusRow=+e.target.closest('[data-row]').dataset.row};
edRoot.oninput=e=>{
 const c=e.target.dataset.col;if(c==null)return;const i=+e.target.closest('[data-row]').dataset.row;
 recordEd();draftAxis[edPhase][i][+c]=c==='2'?e.target.checked:e.target.value;focusRow=i;
};
edRoot.ondragstart=e=>{dragRow=+e.target.closest('[data-row]').dataset.row;e.dataTransfer.setData('text/plain',String(dragRow))};
edRoot.ondragover=e=>{if(dragRow!=null)e.preventDefault()};
edRoot.ondrop=e=>{e.preventDefault();const t=e.target.closest('[data-row]');if(t)shiftRow(dragRow,+t.dataset.row);dragRow=null};
edRoot.ondragend=()=>{dragRow=null};
$('axEditor').onclick=async e=>{
 const b=e.target.closest('button');if(!b)return;const rows=draftAxis[edPhase],id=b.id;
 if(id==='axCancel'){if(JSON.stringify(draftAxis)===editOriginal||await ask('放棄還沒儲存的排軸修改？'))$('axEditor').close();return}
 if(id==='axSave'){
  const copy=structuredClone(draftAxis);
  for(let p=0;p<2;p++)for(const [i,r] of copy[p].entries()){
   r[1]=r[1].trim().replace(/\s+/g,' ');
   if(!r[1]){edPhase=p;renderEd();$('axErr').textContent=stages[p]+'第 '+(i+1)+' 段還沒填按鍵。';edRoot.querySelectorAll('[data-col="1"]')[i].focus();return}
  }
  const updated={...axes,[guideKey(edTeam)]:copy};
  if(!validAxes(updated)){$('axErr').textContent='請檢查角色與步驟。';return}
  const saved=store.set('axes',updated);axes=updated;syncCustom();$('axEditor').close();axisBase=false;axisFilter=$('axFilter').value='all';$('findGuide').value='';
  const g=matching(edTeam);drawGuide(g,!!edPhase);renderAdvice();
  notify(saved?'已儲存這三人的啟動軸和循環軸':'只暫存在本頁，請先下載備份。');return
 }
 if(b.dataset.delta!=null){const i=+b.closest('[data-row]').dataset.row;shiftRow(i,+b.dataset.delta?i+Number(b.dataset.delta):-1);return}
 if(id==='axFirst'||id==='axLoop'){edPhase=+(id==='axLoop');focusRow=0}
 if(id==='axClone'){recordEd();draftAxis[edPhase]=structuredClone(draftAxis[1-edPhase])}
 if(id==='axAdd'&&rows.length<24){recordEd();rows.push([edTeam[(edTeam.indexOf(rows.at(-1)[0])+1)%3],'',false,'']);focusRow=rows.length-1}
 if(id==='axUndo'||id==='axRedo'){
  const [src,dst]=id==='axUndo'?[edHistory,edFuture]:[edFuture,edHistory];if(!src.length)return;
  dst.push(JSON.stringify(draftAxis));draftAxis=JSON.parse(src.pop());
 }
 if(b.dataset.key){
  const t=(rows[focusRow][1]+' '+b.dataset.key).trim();
  if(t.length>96){$('axErr').textContent='每段按鍵最多 96 字。';return}
  recordEd();rows[focusRow][1]=t;
 }
 $('axErr').textContent='';renderEd();
 if(id==='axAdd'||b.dataset.key)edRoot.querySelectorAll('[data-col="1"]')[focusRow].focus();
};
$('axEditor').oncancel=e=>{e.preventDefault();$('axCancel').click()};
$('axExportClose').onclick=()=>$('axExportDlg').close();
$('axCopyClose').onclick=()=>$('axCopyDlg').close();
$('guideBody').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-node]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
function focusAxis(i){
 const g=currentGuide,view=axisView(g),rows=practiceLoop&&view.loop?view.loop:view.first;
 if(i<0)return;
 const end=i>=rows.length;
 cursor=end?0:i;
 drawGuide(g,practiceLoop||end,stepIndex<0?-1:cursor,true);
 const sc=$('axScroll');if(sc)sc.querySelector('[data-node="'+cursor+'"]')?.focus({preventScroll:true});
}
async function axisClick(b){
 const g=currentGuide;
 if(b.id==='newAxis'){openEditor(null);return true}
 if(!g)return false;
 const view=axisView(g);
 switch(b.id){
  case 'axPrev':focusAxis(cursor-1);break;
  case 'axNext':focusAxis(cursor+1);break;
  case 'axDiagram':case 'axText':axisText=b.id==='axText';drawGuide(g,practiceLoop,stepIndex,true);break;
  case 'axBase':axisBase=!axisBase;drawGuide(g,practiceLoop,-1);break;
  case 'axEdit':openEditor(view);break;
  case 'axCopy':await copyAxis(view);break;
  case 'axExport':try{await exportAxis(view)}catch{notify('無法建立圖片，可先複製文字軸。')}break;
  default:return false;
 }
 return true;
}


$('guideBody').onclick=async e=>{
 const node=e.target.closest('[data-node]');if(node){focusAxis(+node.dataset.node);return}
 const b=e.target.closest('button');if(!b)return;
 if(b.closest('#drill')){drillClick(b);return}
 if(b.id==='newAxis'||b.id?.startsWith('ax')){await axisClick(b);return}
 if(b.dataset.preview!=null){pickTeam(rotationBook[+b.dataset.preview].members);return}
 const g=currentGuide;if(!g)return;
 if(b.dataset.phase!=null)drawGuide(g,b.dataset.phase==='1',stepIndex<0?-1:0);
 if(b.dataset.prgo){const g0=currentGuide;if(!g0)return;if(b.dataset.prgo==='sheet'){drillSheet();return}if(b.dataset.prgo==='game'){drillGame();return}drillReset(b.dataset.prgo);drawGuide(g0,practiceLoop,0);scrollTo({top:0});return}
 if(b.id==='practice'&&stepIndex<0)drillReset('view');
 if(b.id==='practice'){const start=stepIndex<0;drawGuide(g,practiceLoop,start?0:-1);scrollTo({top:0})}
 const replacement=b.id?$(b.id):$('phases').querySelector('[aria-pressed="true"]');
 if(replacement&&!replacement.disabled)replacement.focus({preventScroll:true});
};



function renderAdvice(){
 const off=window.WuOfficial||{},picked=team.slots.filter(Boolean),base=n=>n.startsWith('漂泊者')?'漂泊者':n,free=n=>CH[n]&&!picked.some(p=>base(p)===base(n));
 const chips=ns=>'<div class="roster">'+ns.map(n=>'<button type="button" data-member="'+esc(n)+'"><img alt="" src="'+iconOf(n)+'">＋'+esc(n)+'</button>').join('')+'</div>';
 let html='';
 if(slotAim>=0&&picked.length)html='<p class="hint">正在選 '+(slotAim+1)+' 號位。點下面的角色放進去；點隊上另一位會對調位置。</p>';
 if(picked.length===3&&slotAim<0)html='<p class="hint">換一位：先點上面要換掉的人，再點新的角色。三位都要換，按「清空重選」。</p>';
 if(!picked.length)html='<p class="hint">從主力輸出開始挑，選了之後會列出攻略推薦的隊友。</p>';
 else if(picked.length<3||slotAim>=0){
  const lead=picked.find(n=>off[n]?.team?.length),mates=lead?[...new Set(off[lead].team.flat())].filter(free):[];
  const heads=mates.length?[]:Object.keys(off).filter(n=>free(n)&&picked.every(p=>off[n].team.flat().includes(p))).slice(0,10);
  if(mates.length)html+='<p><b>攻略推薦和「'+esc(lead)+'」搭配</b></p>'+chips(mates);
  else if(heads.length)html+='<p><b>攻略推薦把「'+esc(picked.join('、'))+'」配給這些角色</b></p>'+chips(heads);
 }
 $('suggest').innerHTML=html;
}
$('suggest').onclick=e=>{if(e.target.closest('[data-member]'))$('roster').onclick(e)};

function validPools(obj){
 return obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.entries(obj).every(([k,a])=>Object.hasOwn(POOLS,k)&&Array.isArray(a)&&a.length<=50000&&a.every(x=>x&&typeof x.n==='string'&&x.n.trim().length>0&&x.n.length<=90&&[3,4,5].includes(+x.q)&&(!x.t||typeof x.t==='string')&&(!x.k||typeof x.k==='string')))
}
// 版本圖共用台灣時間。之後更新只需加入下一筆資料與對應版本圖。
const releases=[
 {start:'2026-11-12T11:00:00+08:00',version:'3.8',name:'舊夢凋零的百合',image:'v38.jpg',post:5708},
 {start:'2026-12-22T11:00:00+08:00',version:'4.0',name:'歸於暮鄉的舊痂',image:'v40.webp',post:5915}
];
function showRelease(now=Date.now()){
 const row=releases.filter(x=>Date.parse(x.start)<=now).at(-1)||releases[0];
 const next=releases[releases.indexOf(row)+1];
 const url='https://wutheringwaves.kurogames.com/zh-tw/main/news/detail/';
 $('versionHero').dataset.version=row.version;
 $('hero').style.setProperty('--kv','url("'+row.image+'")');
 $('releaseName').textContent='鳴潮 '+row.version+'　'+row.name;
 $('eventLink').href=url+row.post;
 $('eventLink').textContent=row.version+' 版本公告 ↗';
 $('nextLink').href=next?url+next.post:'https://wutheringwaves.kurogames.com/zh-tw/main/news';
 $('nextLink').textContent=next?next.version+' 預告 ↗':'最新消息 ↗';
}
// 當期卡池：官方 4.0 活動日曆與第一階段喚取公告（2026-12-19～21）。新一期資料加在最後即可，畫面依時間自動切換。
// 起訖為伺服器時間；倒數以 UTC+8（港澳台、亞洲、東南亞服）計。r＝[五星角色, 專屬五星武器, 是否新角色]
const poolPhases=[
 {ver:'4.0',name:'第一期',from:'2026-12-22T11:00:00+08:00',to:'2027-01-14T09:59:59+08:00',r:[['安娜','魘欲',1],['愛彌斯','永遠的啟明星'],['莫寧','宙算儀軌']],four:['熾霞','莫特斐','燈燈'],arms:['Discord','Commando of Conviction','Jinzhou Keeper']},
 {ver:'4.0',name:'第二期',from:'2027-01-14T10:00:00+08:00',to:'2027-02-01T11:59:59+08:00',r:[['露希爾','喵嗚',1],['清宵','雲琅'],['達妮婭','贗作的矮星']],four:['秋水','秧秧','卜靈'],arms:['Relativistic Jet','Fusion Accretion','Marcato']},
 {ver:'4.0',name:'聯動返場',collab:1,note:'《電馭叛客：邊緣行者》聯動。官方表示這次結束後不再返場，抽卡用捕夢波紋和銘影波紋。',from:'2026-12-22T11:00:00+08:00',to:'2027-02-01T11:59:59+08:00',r:[['露西','蜃影'],['蕾貝卡','碎骨']],four:['熾霞','莫特斐','燈燈'],arms:['Discord','Commando of Conviction','Jinzhou Keeper']}
];
const timeLeft=ms=>{const m=Math.max(0,Math.floor(ms/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return d?d+' 天 '+h+' 小時':h?h+' 小時 '+m%60+' 分':m%60+' 分'};
const poolDate=t=>{const d=new Date(Date.parse(t)+8*3600e3);return d.getUTCFullYear()+'/'+(d.getUTCMonth()+1)+'/'+d.getUTCDate()+' '+String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0')};
function poolGroup(p,now){
 const live=now>=Date.parse(p.from),end=Date.parse(p.to)-now;
 return '<div class="npGroup'+(p.collab?' collab':'')+'"><div class="npHead"><b>'+p.ver+' '+p.name+'</b><span class="npLeft'+(live&&end<3*864e5?' soon':'')+'">'+(live?'還剩 '+timeLeft(end):'還有 '+timeLeft(Date.parse(p.from)-now)+'開始')+'</span><small>'+(live?'':poolDate(p.from)+' ～ ')+(live?'到 ':'')+poolDate(p.to)+'</small></div>'+
 '<div class="npCards">'+p.r.map(([n,w,isNew])=>'<div class="npCard" style="--el:'+elVar(CH[n][2])+'"><button type="button" data-build="'+esc(n)+'" title="看'+esc(n)+'怎麼配裝"><img src="'+iconOf(n)+'" alt=""><span><b>'+esc(n)+(isNew?'<i>新</i>':'')+'</b><small>'+CH[n][2]+' · '+CH[n][3]+'</small></span></button><button type="button" class="npArm" data-alt="'+esc(n)+'" title="沒有'+esc(w)+'可以用什麼代替"><img src="'+iconOf(w)+'" alt=""><small>專武</small> '+esc(w)+'</button></div>').join('')+'</div>'+
 '<p class="npFour"><span>四星角色　'+p.four.map(esc).join('、')+'</span><span>四星武器　'+p.arms.map(e=>esc(Object.values(WEAPONS).flat().find(x=>x[0]===e)?.[1]||e)).join('、')+'</span></p>'+(p.note?'<p class="npNote">'+p.note+'</p>':'')+'</div>';
}
let poolsOpen=true;try{poolsOpen=sessionStorage.getItem('npOpen')!=='0'}catch{}
$('nowPools').addEventListener('toggle',e=>{if(!e.target.classList.contains('npAll'))return;poolsOpen=e.target.open;try{sessionStorage.setItem('npOpen',poolsOpen?'1':'0')}catch{}},true);
const openPools=()=>{const d=$('nowPools').querySelector('.npAll');if(d)d.open=true;$('nowPools').scrollIntoView({block:'start'})};
function showPools(now=Date.now()){
 const box=$('nowPools');if(!box)return;
 if(store.get('inv',null)===null&&nowUp(now).length){inv.up=nowUp(now);renderInv()} // 沒設定過庫存時，四星 UP 直接用當期
 const live=poolPhases.filter(p=>now>=Date.parse(p.from)&&now<=Date.parse(p.to)),main=live.filter(p=>!p.collab),next=poolPhases.filter(p=>now<Date.parse(p.from)&&!p.collab).slice(0,1);
 const open=box.querySelector('.npNext')?.open,focus=box.contains(document.activeElement)&&document.activeElement.closest('summary')?.className;
 const faces=main[0]?'<span class="npMini">'+main[0].r.map(x=>'<img src="'+iconOf(x[0])+'" alt="">').join('')+'<small>'+main[0].r.map(x=>esc(x[0])).join('、')+'<br>還剩 '+timeLeft(Date.parse(main[0].to)-now)+'</small></span>':'';
 box.innerHTML='<details class="npAll"'+(poolsOpen?' open':'')+'><summary class="npTitle"><h2>當期卡池</h2>'+faces+'<span class="npTog"></span></summary>'+
 (live.length?live.map(p=>poolGroup(p,now)).join(''):'<p class="hint">目前沒有收錄到進行中的卡池，請以遊戲內喚取頁面為準。</p>')+
 (next.length?'<details class="npNext"'+(open||!main.length?' open':'')+'><summary class="npMore">下一期：'+next[0].r.map(x=>esc(x[0])).join('、')+'<small>'+poolDate(next[0].from)+' 開始</small><span class="npTog"></span></summary>'+poolGroup(next[0],now)+'</details>':'')+
 '<p class="npTip">時間是伺服器時間，倒數以港澳台、亞洲、東南亞服（UTC+8）計算；歐美服請看遊戲內倒數。<a href="https://wutheringwaves.kurogames.com/zh-tw/main/news" target="_blank" rel="noopener">官方公告 ↗</a></p></details>';
 if(focus)box.querySelector('summary.'+focus.split(' ')[0])?.focus({preventScroll:true});
 const line=main.length?'當期限定：'+main[0].r.map(x=>x[0]).join('、')+'，還剩 '+timeLeft(Date.parse(main[0].to)-now):'';
 document.querySelectorAll('.npLine').forEach(a=>{a.hidden=!line;a.textContent=line+' →'});
}
document.querySelectorAll('.npLine').forEach(a=>a.onclick=()=>setTimeout(openPools,80));
if(typeof document.addEventListener==='function'){
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){showRelease();showPools()}});
 setInterval(()=>{if(!document.hidden)showPools()},60000);
 setInterval(()=>{if(!document.hidden&&!$('v-home').hidden)showRelease()},60000);
}


const allowed=['profiles','plan','accts','teams','teamDraft','tier','inv','echo','focus','oSel','topup','scored','axes','workshop','drillPrefs','axPick'];
function backupObject(){
 let newest=snapshot;try{newest=JSON.parse(localStorage.getItem(SAVE_KEY)||'{}')||snapshot}catch{}
 // 目前帳號、其預算及其餘帳號預算必須來自同一份資料。
 const grouped=['accts','plan','profiles'];
 const dirty=k=>JSON.stringify(previous[k])!==JSON.stringify(snapshot[k]);
 const localGroup=grouped.some(dirty);
 const value=k=>grouped.includes(k)?(localGroup?snapshot:newest)?.[k]:dirty(k)?snapshot[k]:newest?.[k];
 return {version:2,data:Object.fromEntries(allowed.map(k=>[k,value(k)]).filter(x=>x[1]!=null))}
}
$('exportAll').onclick=()=>{
 const blob=new Blob([JSON.stringify(backupObject())],{type:'application/json'}),a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download='WuWa-'+new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
};
// 舊版雲端：只在使用者按下時讀取本人資料，或撤下本人排行榜文件。不自動同步或上傳。
let lgBackup=null,lgDb=null,lgId=null;
const lgSay=t=>{$('lgSt').textContent=t};
$('lgLoad').onclick=async()=>{
 $('lgLoad').disabled=true;lgSay('正在確認身分…');
 try{
  const cl=window.claude;if(!cl||!cl.use){lgSay('目前的開啟方式無法連到舊版雲端。請從 claude.ai 登入後開啟網址。');return}
  const wait=p=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),12000))]);
  const [user,db]=await wait(Promise.all([cl.use('user'),cl.use('db')]))||[];
  const me=user?await user.me():null;
  if(!me||!me.id||!db){lgSay('需要先登入 Claude 才能取回舊雲端資料。未登入時新版所有工具仍可照常使用。');return}
  lgDb=db;lgId=me.id;lgSay('正在讀取你的舊雲端資料…');
  const col=db.collection('data/users/'+me.id),data={};
  const read=async k=>{try{const s=await col.doc(k).get();return s.exists?s.data():null}catch{return null}};
  const a=await read('accts');
  if(a&&a.list&&typeof a.list==='object'){
   const list={};
   for(const [k,x] of Object.entries(a.list)){
    const pools={};
    for(const p of Array.isArray(x.pools)?x.pools:[]){const d=await read('g_'+k+'_'+p);if(d&&Array.isArray(d.l))pools[p]=d.l}
    list[k]={name:String(x.name||k),uid:String(x.uid||''),pools,...(x.demo?{demo:true}:{})};
   }
   if(Object.keys(list).length)data.accts={cur:list[a.cur]?a.cur:Object.keys(list)[0],list};
  }
  for(const k of ['teams','tier','topup','inv']){const d=await read(k);if(d&&d.v!=null)data[k]=d.v}
  let onBoard=false;try{const b=await db.doc('board/'+me.id).get();onBoard=!!b.exists}catch{}
  $('lgUnpub').hidden=!onBoard;
  if(Object.keys(data).length){
   const merged={version:2,data:{...backupObject().data,...data}},ok=validate(merged.data);
   lgBackup=ok?merged:{version:2,legacy:true,data};
   $('lgText').value=JSON.stringify(lgBackup);$('lgText').hidden=false;$('lgExport').hidden=false;
   lgSay('找到舊雲端資料：'+Object.keys(data).join('、')+'。'+(ok?'備份已併入目前本機的其他設定，可下載後用「從備份還原」匯入。':'部分舊資料不符合新版格式，只能下載保存，無法直接還原。')+(onBoard?'你的帳號目前仍在舊排行榜上。':''));
  }else lgSay('沒有找到你的舊雲端資料。'+(onBoard?'你的帳號目前仍在舊排行榜上。':''));
 }catch{lgSay('讀取失敗，請稍後再試。')}
 finally{$('lgLoad').disabled=false}
};
$('lgExport').onclick=()=>{
 if(!lgBackup)return;
 const blob=new Blob([JSON.stringify(lgBackup)],{type:'application/json'}),a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download='WuWa-舊雲端-'+new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
$('lgUnpub').onclick=async()=>{
 if(!lgDb||!lgId)return;
 if(!await ask('確定把你的帳號從舊排行榜撤下嗎？撤下後其他人不再看到，且無法從新版重新上榜。'))return;
 try{await lgDb.doc('board/'+lgId).delete();$('lgUnpub').hidden=true;lgSay('已從舊排行榜撤下。')}
 catch{lgSay('撤下失敗，請稍後再試。')}
};
let pending,checkedState;
$('loadAll').onclick=()=>{$('upload').value='';$('upload').click()};
// workshop：外掛模組使用，依遊戲帳號（a1、a2…）分開，各值須為一般物件。
function validWorkshop(w,ac){
 if(!w||typeof w!=='object'||Array.isArray(w))return false;
 for (const profile of Object.values(w)){
  if(!profile||typeof profile!=='object'||Array.isArray(profile))return false;
  for (let key of Object.keys(profile)){
   const x=profile[key]
   if(['owned','arms','panels','items','track','levels','picked','eq','echoes','flags','refine','solo'].includes(key)&&(!x||typeof x!=='object'||Array.isArray(x)))return false
   if(key==='echoes'&&Object.values(x).some(list=>!Array.isArray(list)||list.length>5||list.some(obj=>!obj||typeof obj!=='object'||Array.isArray(obj)||Object.entries(obj).some(([s,n])=>!SUBS.some(([k,a])=>s===k&&a.includes(n))))))return false
  }
 }
 try{if(JSON.stringify(w).length>2000000)return false}catch{return false}
 return Object.entries(w).every(([k,v])=>/^a\d+$/.test(k)&&(ac&&ac.list?Object.hasOwn(ac.list,k):k==='a1')&&v&&typeof v==='object'&&!Array.isArray(v));
}
function validate(d){
 const int=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
 const squad=t=>t&&Array.isArray(t.slots)&&t.slots.length===3&&t.slots.every(s=>s===null||Object.hasOwn(CH,s))&&typeof t.name==='string'&&typeof t.note==='string';
 const shape=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(!shape(d)||!Object.keys(d).length||Object.keys(d).some(k=>!allowed.includes(k)||d[k]==null||d[k]===false))return false;
 if(Object.hasOwn(d,"axes")&&!validAxes(d.axes))return false;
 if(Object.hasOwn(d,'workshop')&&!validWorkshop(d.workshop,d.accts))return false;
 if(Object.hasOwn(d,'drillPrefs')&&!validDrillPrefs(d.drillPrefs))return false;
 if(Object.hasOwn(d,'axPick')&&!(d.axPick&&typeof d.axPick==='object'&&!Array.isArray(d.axPick)&&Object.entries(d.axPick).length<=400&&Object.entries(d.axPick).every(([k,v])=>k.length<60&&typeof v==='string'&&v.length<240)))return false;
 const validPlan=p=>shape(p)&&typeof p.mode==='string'&&Object.hasOwn(modes,p.mode)&&typeof p.guar==='boolean'&&
 Object.keys(p).every(k=>Object.hasOwn(defaultPlan,k)||['days','daily','extra'].includes(k)&&int(p[k],99999))&&Object.keys(defaultPlan).every(k=>['mode','guar'].includes(k)||(['corals','useChain','usedChain'].includes(k)&&!Object.hasOwn(p,k))||
 (k==='useChain'?typeof p[k]==='boolean':
 int(p[k],PLAN_CAP[k])&&(!k.endsWith('Want')||p[k]>=1)));
 if(d.plan&&!validPlan(d.plan))return false;
 if(d.profiles&&(!shape(d.profiles)||!Object.entries(d.profiles).every(([k,p])=>Object.hasOwn(d.accts?.list||{},k)&&k!==d.accts.cur&&validPlan(p))))return false;
 if(d.accts&&(!shape(d.accts)||!shape(d.accts.list)||typeof d.accts.cur!=='string'||!Object.hasOwn(d.accts.list,d.accts.cur)||!Object.entries(d.accts.list).every(([k,a])=>/^a\d+$/.test(k)&&typeof a.name==='string'&&(!a.uid||typeof a.uid==='string'&&/^\d{1,20}$/.test(a.uid))&&validPools(a.pools)&&Object.values(a.pools).every(l=>l.every(r=>Number.isInteger(r.q))))))return false;
 if(d.echo&&(!Array.isArray(d.echo)||d.echo.length!==5||new Set(d.echo.map(x=>x[0])).size!==5||!d.echo.every(([n,v])=>subOf(n)?.[1].includes(v))))return false;
 if(d.focus&&!SUBS.some(x=>x[0]===d.focus))return false;
 if(d.inv&&(!shape(d.inv)||!Array.isArray(d.inv.up)||!shape(d.inv.four)||!shape(d.inv.std)))return false;
 if(d.inv&&(!d.inv.up.every(n=>FOUR.includes(n))||d.inv.up.length>3||![...Object.values(d.inv.four),...Object.values(d.inv.std)].every(v=>v===-1||int(v,6))))return false;
 if(d.tier&&(!shape(d.tier)||!Object.entries(d.tier).every(([n,t])=>Object.hasOwn(CH,n)&&TIERS.some(r=>r[0]===t))))return false;
 if(d.topup&&(!Array.isArray(d.topup)||d.topup.length!==TOPUP_CAP.length||!d.topup.every((q,i)=>int(q,TOPUP_CAP[i]||9999))))return false;
 if(d.oSel&&(!shape(d.oSel)||!Object.entries(d.oSel).every(([n,v])=>subOf(n)?.[1].includes(v))))return false;
 return (!d.teams||Array.isArray(d.teams)&&d.teams.every(squad))&&(!d.teamDraft||squad(d.teamDraft))
}
$('upload').onchange=async e=>{
 pending=null;$('restore').hidden=true;
 try{const f=e.target.files[0];if(!f||f.size>8000000)throw Error();const obj=JSON.parse(await f.text());if(obj.version!==2||!validate(obj.data))throw Error();pending=obj.data;checkedState=localStorage.getItem(SAVE_KEY);
 $('loadMsg').textContent='已讀到 '+f.name+'。按下面的按鈕，就會換成這份資料；'+(window.WUWA_PROFILE&&window.WUWA_PROFILE.kind==='account'?'你帳號裡':'這台')+'現在的資料會被蓋掉。';$('restore').hidden=false;$('restore').scrollIntoView({block:'center'})
 }catch{$('loadMsg').textContent='這個檔案不是本站的備份，你的資料沒有變動。'}
};
function checkBackup(text,name){
 pending=null;$('restore').hidden=true;
 try{if(!text||text.length>8000000)throw Error();const obj=JSON.parse(text);if(obj.version!==2||!validate(obj.data))throw Error();pending=obj.data;checkedState=localStorage.getItem(SAVE_KEY);
 $('loadMsg').textContent='已讀到 '+name+'。按下面的按鈕，就會換成這份資料；'+(window.WUWA_PROFILE&&window.WUWA_PROFILE.kind==='account'?'你帳號裡':'這台')+'現在的資料會被蓋掉。';$('restore').hidden=false;$('restore').scrollIntoView({block:'center'})
 }catch{$('loadMsg').textContent='這個檔案不是本站的備份，你的資料沒有變動。'}
}
$('backup').addEventListener('click',()=>{$('backupText').value=JSON.stringify(backupObject())});
$('copyAll').onclick=()=>{const t=JSON.stringify(backupObject());$('backupText').value=t;$('textBackup').open=true;copyText(t,$('backupText'),$('loadMsg'))};
$('checkText').onclick=()=>checkBackup($('restoreText').value.trim(),'貼上的備份文字');
$('restore').onclick=()=>{if(!pending)return;try{if(localStorage.getItem(SAVE_KEY)!==checkedState){pending=null;$('restore').hidden=true;$('loadMsg').textContent='檢查後資料已有變動，請重新檢查備份。';return}localStorage.setItem(SAVE_KEY,JSON.stringify(pending));location.reload()}catch{$('loadMsg').textContent='空間不足，無法還原。'}};
$('restoreText').oninput=()=>{pending=null;$('restore').hidden=true;$('loadMsg').textContent=''};
$('data').onclose=()=>{$('restore').hidden=true;$('loadMsg').textContent='';$('restoreText').value='';pending=null};

// v3.1 練軸器：專注練習與按鍵跟打（只存在這次瀏覽，不寫入任何儲存）
const drillCap={A:'左鍵',Z:'長按',E:'E',R:'R',Q:'Q',閃:'Shift',跳:'Space',F:'F'};
const drillName={A:'普攻',Z:'重擊',E:'技能',R:'大招',Q:'聲骸',閃:'閃避',跳:'跳',F:'處決'};
const drillPress={z:'Z',e:'E',r:'R',q:'Q',shift:'閃',' ':'跳',f:'F','1':'S1','2':'S2','3':'S3'};
// v3.6 自訂按鍵與角色順序：存在 wuwa.v2 的 drillPrefs 欄位（不新增儲存鍵），備份與雲端同步會一起帶上
const DRILL_DEF_KEYS={Z:'z',E:'e',R:'r',Q:'q',閃:'shift',跳:' ',F:'f',S1:'1',S2:'2',S3:'3'};
const DRILL_SPECIAL={shift:'Shift',' ':'Space',tab:'Tab',capslock:'Caps'};
const drillKeyOk=v=>typeof v==='string'&&(Object.hasOwn(DRILL_SPECIAL,v)||/^[\x21-\x7e]$/.test(v)&&v===v.toLowerCase());
const drillKeyLabel=v=>DRILL_SPECIAL[v]||String(v).toUpperCase();
// 讀實體鍵位：中文輸入法開著（Process、注音符號）或按住 Shift 時（3 變成 #），仍認得原本那顆鍵
const DRILL_CODE={Space:' ',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Backslash:'\\',Semicolon:';',Quote:"'",Backquote:'`',Comma:',',Period:'.',Slash:'/'};
function drillKeyOf(e){
 const key=e.key.length===1?e.key.toLowerCase():e.key,m=/^(?:Key|Digit|Numpad)([A-Z0-9])$/.exec(e.code||''),phys=m?m[1].toLowerCase():DRILL_CODE[e.code]||'';
 if(!phys||Object.hasOwn(drillPress,key))return key;
 return key==='Process'||key==='Unidentified'||key==='Dead'||key.length===1&&(key.charCodeAt(0)>126||e.shiftKey)?phys:key;
}
function validDrillPrefs(d){
 if(!d||typeof d!=='object'||Array.isArray(d))return false;
 if(Object.keys(d).some(k=>!['keys','order'].includes(k)))return false;
 if(d.keys!=null){
  if(typeof d.keys!=='object'||Array.isArray(d.keys))return false;
  if(!Object.entries(d.keys).every(([k,v])=>Object.hasOwn(DRILL_DEF_KEYS,k)&&drillKeyOk(v)))return false;
  const all={...DRILL_DEF_KEYS,...d.keys};if(new Set(Object.values(all)).size!==Object.keys(all).length)return false;
 }
 if(d.order!=null){
  if(typeof d.order!=='object'||Array.isArray(d.order))return false;
  const os=Object.entries(d.order);if(os.length>500)return false;
  if(!os.every(([k,v])=>Array.isArray(v)&&v.length===3&&new Set(v).size===3&&v.every(n=>typeof n==='string'&&Object.hasOwn(CH,n))&&k===v.slice().sort().join('|')))return false;
 }
 return true;
}
function drillPrefs(){const p=store.get('drillPrefs',{});return validDrillPrefs(p)?p:{}}
function drillKeys(){return {...DRILL_DEF_KEYS,...(drillPrefs().keys||{})}}
function drillKeysApply(){
 const k=drillKeys();
 for(const x of Object.keys(drillPress))delete drillPress[x];
 for(const [act,key] of Object.entries(k))drillPress[key]=act;
 for(const act of ['E','R','Q','閃','跳','F'])drillCap[act]=drillKeyLabel(k[act]);
}
const drillSlotCap=n=>drillKeyLabel(drillKeys()['S'+n]);
function drillOrder(g){const v=drillPrefs().order?.[guideKey(g.members)];return Array.isArray(v)&&guideKey(v)===guideKey(g.members)?v:null}
function drillOrdered(g){const o=g&&(guideKey(team.slots)===guideKey(g.members)?team.slots.slice():drillOrder(g));return o?{...g,members:o}:g}
function drillPrefsSave(p){
 const clean={};
 if(p.keys){const k=Object.fromEntries(Object.entries(p.keys).filter(([a,v])=>DRILL_DEF_KEYS[a]!==v));if(Object.keys(k).length)clean.keys=k}
 if(p.order&&Object.keys(p.order).length)clean.order=p.order;
 if(!validDrillPrefs(clean))return false;
 const ok=store.set('drillPrefs',clean);drillKeysApply();return ok;
}
try{drillKeysApply()}catch{}
function drillBase(t){
 const fixed={死告:['A'],終結:['A'],感知汲取:['E'],居合:['A'],鋸終:['A'],電鋸終結:['A'],補協奏:['A'],打滿協奏:['A'],閃反:['閃','A'],一日花:['E'],龍息:['E'],龍噴:['E'],心眼:['A'],心眼衝:['A'],心眼爭:['A'],'點或長按A':['A|Z'],'A或重擊':['A|Z'],'R或閃':['R|閃'],'E/Q':['E|Q'],'長／短按a2a3':['A|Z'],'普攻·蓄力':['Z'],'跳A滿協奏':['跳','A'],'落地再A':['A'],'再普攻':['A'],'A落地':['A'],'A下落':['A'],'下落攻擊':['A'],'回路·下落攻擊':['A'],'回路下落攻擊':['A'],'跳躍攻擊':['跳','A'],'長按電鋸a2':['Z'],'處決':['F'],'a3展翅':['A']};
 if(Object.hasOwn(fixed,t))return fixed[t];
 if(/^(\d)[×x](A|強化A)$/.test(t))return Array(+t[0]).fill('A');
 if(t==='跳E'||t==='跳閃')return ['跳',t[1]];
 if(t==='連E')return ['E'];
 if(t==='長按Q')return ['Q'];
 let m;
 if((m=t.match(/^重擊(\d)A$/)))return ['Z',...Array(+m[1]).fill('A')];
 if((m=t.match(/^跳(\d?)A$/)))return ['跳',...Array(+(m[1]||1)).fill('A')];
 if(t==='跳')return ['跳'];
 if((m=t.match(/^(?:派生|空中|空)(\d)A$/)))return Array(+m[1]).fill('A');
 if(/^(長按|蓄力)/.test(t)&&/A|a\d/.test(t))return ['Z'];
 if(/重擊/.test(t))return ['Z'];
 if((m=t.match(/^(\d)(.+)$/))){const b=drillBase(m[2]);if(b.length===1&&b[0]!=='F')return Array(+m[1]).fill(b[0]);return ['F']}
 if(/^(點按)?(a\d)+$/.test(t))return t.match(/a\d/g).map(()=>'A');
 if(/^(強化?|回路|完美|連續強?|長按)?E\d?$/.test(t))return ['E'];
 if(/^(強|終結|長按)?R\d?$/.test(t))return ['R'];
 if(t==='Q'||t==='閃')return [t];
 if(/^(連續?|強化|強?下落|點按|短按|空中?|派生|彈)?(A|a\d)(升空|踢)?$/.test(t))return ['A'];
 return ['F'];
}
function drillAtoms(keys){
 const out=[];let depth=0;
 for(const raw of String(keys).trim().split(/\s+/).filter(Boolean)){
  let t=raw,opt;
  if(/^[^（(].*[（(].*[)）]$/.test(raw)){t=raw.replace(/[（(].*?[)）]/g,'');opt=depth>0}
  else{const open=(raw.match(/[（(]/g)||[]).length,close=(raw.match(/[)）]/g)||[]).length;opt=depth>0||open>0;depth=Math.max(0,depth+open-close);t=raw.replace(/[（()）]/g,'')}
  if(!t||/^(只接變奏|直接交棒|直接切人|切人|變奏|移動|浮空|羽|下劈|輸出|自動A|洞悉|等.+|船錨命中|[／/])$/.test(t))continue;  // 不用按鍵的說明字
  t=t.replace(/^機(?=.)/,'');
  let n=1;const m=t.match(/[×x](\d+)$/);if(m){n=Math.min(99,+m[1]);t=t.slice(0,m.index)}
  const base=drillBase(t),src=raw.replace(/[（()）]/g,'');
  for(let i=0;i<n;i++)for(const k of base)out.push({k,src,opt});
 }
 return out;
}
// Windows 練軸器交換格式 3.3。與網頁共用動作拆解，不含略過鍵。
function buildDesktopAxis(g){
 const first=g.first, loop=g.loop?.length?g.loop:first;
 const clean=t=>String(t||'').replace(/[\u0000-\u001f=\u2028\u2029\[\]]/g,' ').trim().slice(0,120);
 const out=['# '+g.members.map(clean).join(' / ')+'：'+clean(g.title),'# '+clean(g.tip)];
 function segment(r,next){
  out.push('','['+clean(r[0])+']');
  const steps=[];
  for(const a of drillAtoms(r[3]||'')){
   if(a.opt)continue;
   const key=a.k.split('|').map(k=>k==='Z'?'重擊':k==='跳'?'space':k==='E'&&a.src.includes('長按E')?'長E':k).join('|');
   let label=clean(a.src).replace(/^[#-]+/,'')||'動作';
   if(key==='space')label='跳躍';
   else if(key==='A'&&/^跳/.test(label))label=label.slice(1)||'普攻';
   else if(key==='A'&&/^重擊/.test(label))label=label.slice(2);
   else if(key==='重擊'&&/^重擊\dA$/.test(label))label='重擊';
   const last=steps.at(-1);
   if(last&&last.key===key&&last.count<99&&(key==='A'||last.label===label))last.count++;
   else steps.push({key,label,count:1});
  }
  steps.forEach(({label,key,count})=>out.push((key==='A'&&count>1?count+'A':label)+' = '+key+(count>1?'×'+count:'')));
  if(next[0]!==r[0]){
   const slot=g.members.indexOf(next[0])+1;
   if(!slot||slot>3)throw Error('請先確認隊伍中的三個角色');
   out.push('','['+clean(next[0])+']','切'+clean(next[0])+(r[4]?'（協奏滿）':'')+' = 切'+slot);
  }
 }
 first.forEach((r,i)=>segment(r,first[i+1]||loop[0]));
 out.push('','---循環---');
 loop.forEach((r,i)=>segment(r,loop[i+1]||loop[0]));
 return out.join('\n')+'\n';
}

function drillRows(g,loop){return loop&&g.loop?g.loop:g.first}
function drillNextOf(g,loop,step){
 const rows=drillRows(g,loop);
 if(step+1<rows.length)return {loop,step:step+1,row:rows[step+1]};
 return {loop:true,step:0,row:drillRows(g,true)[0],wrap:true};
}
function drillStep(g,loop,step){
 const row=drillRows(g,loop)[step],nx=drillNextOf(g,loop,step),atoms=drillAtoms(row[3]);
 if(nx.row[0]!==row[0]){const slot=g.members.indexOf(nx.row[0])+1;atoms.push({k:'S'+slot,src:(row[4]?'變奏換':'換')+nx.row[0],opt:false,swap:true})}
 return atoms;
}
function drillReset(mode){drill={mode:mode||drill.mode||'view',laps:0,pos:0,errs:0,lapErrs:0,hits:0,lapHits:0,hist:[],passStart:0,boot:0,last:0,best:0,msg:'',streak:0,bestStreak:0,fx:null,banner:null,marks:{},segKey:'',segErrs:0,skip:[],segStart:0,stats:{},only:'',onlyReps:0,onlyRun:0,reveal:''}}
let drillBlind=false;
const drillSegName=(g,seg)=>{const r=drillRows(g,seg[0]==='l')[+seg.slice(1)];return (seg[0]==='l'?'重複第 ':'開場第 ')+(+seg.slice(1)+1)+' 步 · '+(r?r[0]:'')};
function drillWeak(g){
 const list=Object.entries(drill.stats||{}).filter(([,v])=>v.n);
 if(!list.length)return '';
 const err=list.filter(([,v])=>v.e).sort((a,b)=>b[1].e/b[1].n-a[1].e/a[1].n||b[1].e-a[1].e).slice(0,3);
 const slow=list.length>2?list.slice().sort((a,b)=>b[1].t/b[1].n-a[1].t/a[1].n)[0]:null;
 const item=(seg,v,why)=>'<li><span>'+esc(drillSegName(g,seg))+'</span><small>'+why+'</small>'+(drill.only===seg?'<em>練習中</em>':'<button type="button" class="plain" data-drseg="'+seg+'">只練這段</button>')+'</li>';
 const rows=err.map(([k,v])=>item(k,v,'失誤 '+v.e+' 次 / 練 '+v.n+' 次'));
 if(slow&&!err.some(([k])=>k===slow[0]))rows.push(item(slow[0],slow[1],'最慢 · 平均 '+drillSec(slow[1].t/slow[1].n)));
 return rows.length?'<div class="drWeak"><b>弱點</b><ol>'+rows.join('')+'</ol></div>':'<div class="drWeak ok"><b>弱點</b><span>目前練過的段落都沒失誤</span></div>';
}
function drillHintText(){
 const k=drillKeys(),L=a=>drillKeyLabel(k[a]);
 const used=new Set(Object.values(k)),sc=[['l','L 切換開場／重複'],['m','M 記憶模式'],['o','O 只練這段']].filter(([x])=>!used.has(x)).map(x=>x[1]);
 return '滑鼠：左鍵普攻、長按左鍵重擊、右鍵閃避　鍵盤：'+L('Z')+' 重擊　'+L('E')+' 技能　'+L('R')+' 大招　'+L('Q')+' 聲骸　'+L('閃')+' 閃避　'+L('跳')+' 跳　'+L('F')+' 其他動作　'+[1,2,3].map(n=>L('S'+n)).join('／')+' 換人　·　← → 跳過這段　'+sc.join('　')+(sc.length?'　':'')+'Esc 結束';
}
function drillJump(seg,only){const loop=seg[0]==='l',step=+seg.slice(1);drill.pos=0;drill.msg='';drill.only=only?seg:'';drill.onlyReps=0;drill.onlyRun=0;drawGuide(currentGuide,loop,step);$('drill')?.scrollIntoView({block:'nearest'})}
// v3.4 對錯回饋：按鍵即時亮綠／紅、段落與整圈結算、可選音效（只存在記憶體，不寫入儲存）
let drillSound=false,drillAudio=null,drillFxTimer=0;
const drillFxOn=()=>drill.fx&&performance.now()-drill.fx.t<900?drill.fx:null;
const drillKeyName=k=>/^S\d$/.test(k)?drillSlotCap(k[1])+'（換'+(drillOrdered(axisView(currentGuide))?.members[+k[1]-1]||'人')+'）':(drillCap[k]||k)+'（'+(drillName[k]||k)+'）';
function drillBeep(ok,big){
 if(!drillSound)return;
 try{
  drillAudio=drillAudio||new (window.AudioContext||window.webkitAudioContext)();const ac=drillAudio,t=ac.currentTime;
  (ok?(big?[[660,0],[990,.09]]:[[880,0]]):[[170,0]]).forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ok?'sine':'square';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(ok?.08:.05,t+d+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d+(ok?.12:.2));o.connect(g).connect(ac.destination);o.start(t+d);o.stop(t+d+.22)});
 }catch{}
}
function drillFxClear(){
 clearTimeout(drillFxTimer);const fx=drill.fx;
 drillFxTimer=setTimeout(()=>{if(drill.fx!==fx)return;const el=$('drill');if(!el)return;el.querySelectorAll('.fxOk,.fxBad').forEach(x=>x.classList.remove('fxOk','fxBad'));el.querySelectorAll('[data-fx]').forEach(x=>x.removeAttribute('data-fx'));const l=el.querySelector('.cueLbl[data-def]');if(l){l.textContent=l.dataset.def;l.className='cueLbl'}el.querySelector('.cueYou')?.remove()},900);
}
function drillCapOf(a){
 if(a.swap)return drillSlotCap(a.k.slice(1));
 return a.k.split('|').map(k=>drillCap[k]).join(' / ');
}
function drillChip(a,state){
 const label=a.swap?a.src:a.k==='F'?a.src:a.k.split('|').map(k=>drillName[k]).join('或')+(((x)=>x===a.k||x===drillName[a.k])(a.src.replace(/^\d+/,'').replace(/[×x]\d+$/,''))?'':' · '+a.src);
 return '<span class="drChip '+state+(a.opt?' opt':'')+(a.swap?' swap':'')+'"><kbd>'+esc(drillCapOf(a))+'</kbd><small>'+(state==='skip'?'略過 · ':'')+esc(label)+(a.opt&&state!=='skip'?'（可略）':'')+'</small>'+(state==='done'?'<i class="drTick" aria-hidden="true">✓</i>':'')+'</span>';
}
function drillSec(ms){return ms?(ms/1000).toFixed(1)+' 秒':'—'}
// 一眼提示：現在按什麼（同鍵連打顯示第幾下＋亮格）、下一個換誰（一般換人／變奏先等協奏滿，用本段離場 row[4]）
// 按鍵下面的白話名字：連A→連點普攻、a3→普攻第 3 下、長按E→長按技能；居合、處決這些專有名稱照寫
// 強化重擊要先集滿量條才放得出來，和普通重擊分開標
const forteZ=(h,tip)=>h.replace(/強化重擊/g,'<mark class="forteZ">強化重擊</mark>'+(tip?'（量條滿了再長按）':'')),isForteZ=a=>a.k==='Z'&&/^強(化)?重擊/.test(a.src)
function drillLabel(a){
 if(a.swap||a.k==='F')return a.src;
 const std=a.k.split('|').map(x=>drillName[x]).join('或'),s=String(a.src).replace(/[×x]\d+$/,'').replace(/^\d+[×x]?/,'').replace(/^機/,'');
 if(a.k==='A'){let m;if(m=s.match(/^(?:空中?)?a(\d)$/))return '普攻第 '+m[1]+' 下';if(/^連/.test(s))return '連點普攻';if(/下落/.test(s))return '下落普攻';if(/^(補協奏|打滿協奏)$/.test(s))return '普攻到圓圈滿';if(/^強化/.test(s))return '強化普攻';return /[A-Za-z]/.test(s)||/普攻|閃反/.test(s)?std:s}
 if(a.k==='E')return /長按/.test(s)?'長按技能':/^強/.test(s)?'強化技能':/[A-Za-z]/.test(s)?std:s;
 if(a.k==='Z')return /長按E/.test(s)?std:/^強/.test(s)?'強化重擊':std;
 if(a.k==='R')return /長按/.test(s)?'長按大招':std;
 return std;
}
function drillCue(g,loop,step,type){
 const row=drillRows(g,loop)[step],nx=drillNextOf(g,loop,step),atoms=drillStep(g,loop,step);
 let now;const seg=(loop?'l':'f')+step;
 if(type&&drillBlind&&atoms[drill.pos]&&drill.reveal!==seg+':'+drill.pos)now='<kbd class="drQ">？</kbd><span>憑記憶按下一個鍵</span>';
 else if(type){
  const p=drill.pos,a=atoms[p];
  if(!a)now='<span class="cueIdle">這段完成，按 → 繼續</span>';
  else if(a.swap)now='<kbd>'+esc(drillCapOf(a))+'</kbd><span>'+drillIcon('S')+esc(a.src)+'</span>';
  else{
   let s=p,e=p;while(s>0&&atoms[s-1].k===a.k&&!atoms[s-1].swap)s--;while(e+1<atoms.length&&atoms[e+1].k===a.k&&!atoms[e+1].swap)e++;
   const n=e-s+1;
   now='<kbd>'+esc(drillCapOf(a))+(n>1?' '+(p-s+1)+' / '+n:'')+'</kbd><span>'+drillIcon(a.k)+forteZ(esc(drillLabel(a)))+(isForteZ(a)?'　量條滿再按':'')+(a.opt?'（可跳過）':'')+'</span>'+
   (n>1?'<span class="cuePips" aria-hidden="true">'+Array.from({length:Math.min(n,12)},(_,i)=>'<i class="'+(s+i<p?'done':s+i===p?'now':'')+'"></i>').join('')+'</span>':'');
  }
 }else{
  const runs=[];for(const a of atoms)if(!a.swap){const l=runs[runs.length-1];const lb=drillLabel(a);if(l&&l.k===a.k&&l.lb===lb&&l.a.opt===a.opt)l.n++;else runs.push({k:a.k,n:1,a,lb})}
  now=runs.length?runs.map((r,i)=>'<kbd'+(isForteZ(r.a)?' class="forteZ"':'')+' style="--i:'+i+'">'+esc(drillCapOf(r.a))+(r.n>1?' ×'+r.n:'')+'<small>'+esc(r.lb)+(isForteZ(r.a)?'<br>量條滿再按':'')+(r.a.opt?'（可跳過）':'')+'</small></kbd>').join(''):'<span class="cueIdle">這段不用按鍵</span>';
 }
 let sw;
 if(nx.row[0]===row[0])sw='<div class="cueSwap same"><span>接著</span><b>'+esc(row[0])+'</b> 同一位繼續</div>';
 else{const slot=g.members.indexOf(nx.row[0])+1;sw='<div class="cueSwap '+(row[4]?'intro':'')+(!loop&&step===0?' first':'')+(type&&atoms[drill.pos]?.swap?' go':'')+'">'+(row[4]?'<svg class="swRing" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5l4 4.5-4 4.5-4-4.5z"/></svg>':'')+'<span>'+(row[4]?'圓圈集滿再按':'做完馬上按')+'</span><kbd>'+drillSlotCap(slot)+'</kbd><b>'+esc(nx.row[0])+'</b>'+(row[4]?'<em>圓圈在血條左邊，打中敵人就會變滿</em>':'<em>直接換人，不用等</em>')+'</div>'}
 const fx=type&&drillFxOn(),bad=fx&&!fx.ok&&!fx.soft;
 const lbl=bad?'<span class="cueLbl bad" data-def="現在按">✗ 按錯</span>':fx&&fx.ok?'<span class="cueLbl ok" data-def="現在按">✓ 對了</span>':type?'<span class="cueLbl" data-def="現在按">現在按</span>':'<span class="cueLbl">從左到右照著按</span>';
 const you=bad?'<span class="cueYou">你按了 <kbd>'+esc(drillKeyName(fx.k))+'</kbd></span>':'';
 return '<div class="drCue'+(bad?' fxBad':fx&&fx.ok?' fxOk':'')+'" aria-live="polite"><div class="cueNow">'+lbl+now+you+'</div>'+sw+'</div>';
}
let drillMore=false;
$('guideBody').addEventListener('toggle',e=>{if(e.target.classList?.contains('drMore'))drillMore=e.target.open},true);
// 動作圖示：和按鍵一起出現，看圖就知道是哪一種動作
const DRILL_ICON={A:'<path d="M4 20 17 7M14 4l6 6M7 14l3 3"/>',Z:'<circle cx="12" cy="12" r="3.5" fill="currentColor"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="38 16"/>',E:'<path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>',R:'<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.4 3.4M15.6 15.6 19 19M19 5l-3.4 3.4M8.4 15.6 5 19"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>',Q:'<path d="M5 9v6M9 5v14M13 8v8M17 3v18M21 10v4"/>',閃:'<path d="M4 7l5 5-5 5M10 7l5 5-5 5M16 7l5 5-5 5"/>',跳:'<path d="M12 17V4M6 10l6-6 6 6M5 21h14"/>',F:'<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="6.5"/>',S:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>'};
const drillIcon=k=>{const p=DRILL_ICON[k]||DRILL_ICON[k[0]];return p?'<svg class="actI" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>':''};
// 角色舞台：頭像外圈是這一段的進度，右邊是隊伍欄（和遊戲一樣 1／2／3），整塊用角色的屬性色
let drillSeen='';
function drillStage(g,loop,step,n,nx,type){
 const at=type?drillStep(g,loop,step):[],pos=Math.min(drill.pos,at.length),to=type&&at.length?Math.round((at.at(-1).swap?Math.min(1,pos/Math.max(1,at.length-1)):pos/at.length)*100):100,from=drill.ringAt?.k===(loop?'l':'f')+step?drill.ringAt.v:0,go=type&&!!at[pos]?.swap,id=drill.mode+loop+step+'/'+drill.laps,fresh=id!==drillSeen;
 drillSeen=id;drill.ringAt={k:(loop?'l':'f')+step,v:to};const fx=type&&drillFxOn();
 return {cls:(fresh?' enter':'')+(fx&&fx.ok&&fx.k==='R'?' boom':'')+(go?' ready':''),
  face:'<span class="drHero"><svg class="drRing" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20"/><circle class="go" cx="22" cy="22" r="20" pathLength="100" style="--f:'+(100-from)+';--t:'+(100-to)+'"/></svg><img class="drFace" alt="" src="'+iconOf(n)+'"></span>',
  rail:'<div class="drRail" aria-hidden="true">'+g.members.map((m,i)=>'<span class="'+(m===n?'me':m===nx.row[0]?'nx'+(go?' go':''):'')+'" style="--el:'+elVar(CH[m]?.[2])+'"><img alt="" src="'+iconOf(m)+'"><b>'+esc(drillSlotCap(i+1))+'</b></span>').join('')+'</div>'+(type&&(drill.streak||0)>=5?'<div class="drCombo'+(fx&&fx.ok?' hit':'')+'" aria-hidden="true"><b>'+drill.streak+'</b>連對</div>':'')};
}
function drillPanel(g,loop,step){
 const rows=drillRows(g,loop),[n,act,swap,keys,v]=rows[step],nx=drillNextOf(g,loop,step);
 const first=g.first,cyc=g.loop||g.first,type=drill.mode==='type';
 const dot=(p,i)=>{const c=!p?(loop||i<step?'done':i===step?'now':''):(!loop?'':i<step?'done':i===step?'now':''),mk=type&&c==='done'?drill.marks[(p?'l':'f')+i]:'';return '<i class="'+c+(mk?' '+mk:'')+'" style="--el:'+elVar(CH[(p?cyc:first)[i][0]]?.[2])+'" title="'+(p?'重複':'開場')+' '+(i+1)+(mk==='err'?'（有失誤）':mk==='ok'?'（全對）':'')+'"><img alt="" src="'+iconOf((p?cyc:first)[i][0])+'"></i>'};
 const dots=type&&innerWidth<=510?'':'<div class="drDots" aria-hidden="true"><span>開場</span>'+first.map((_,i)=>dot(0,i)).join('')+'<span>重複</span>'+cyc.map((_,i)=>dot(1,i)).join('')+'</div>';
 const seg0=(loop?'l':'f')+step,blind=type&&drillBlind,hideNow=blind&&drill.reveal!==seg0+':'+drill.pos;
 const caps=blind?'<kbd class="drQ">？</kbd>':keys.trim().split(/\s+/).map(t=>'<kbd style="color:'+fgKey(t)+'">'+esc(t)+'</kbd>').join('');
 const nextTxt=(nx.row[0]===n?'同一位繼續：':'')+nx.row[1].replace(/。$/,'');
 let body='';const stage=drillStage(g,loop,step,n,nx,type);
 const bn=type&&drill.banner&&performance.now()-drill.banner.t<1800?drill.banner:null,banner=bn?'<div class="drBanner '+bn.kind+'" role="status">'+esc(bn.text)+(bn.sub?'<small>'+esc(bn.sub)+'</small>':'')+'</div>':'';
 if(type){
  const atoms=drillStep(g,loop,step);
  const fx=drillFxOn(),seg=(loop?'l':'f')+step,skip=drill.segKey===seg?drill.skip:[];
  const activeKey=k=>(!hideNow&&atoms[drill.pos]?.k.split('|').includes(k)?' data-current="yes"':'')+(fx&&fx.k===k?' data-fx="'+(fx.ok?'ok':'bad')+'"':'');
  body='<div class="drAtoms" aria-label="這一段要按的鍵">'+(atoms.length?atoms.map((a,i)=>{const st=i<drill.pos?(skip.includes(i)?'skip':'done'):i===drill.pos?'now'+(fx&&!fx.ok&&!fx.soft?' fxBad':''):'';return blind&&i>=drill.pos&&drill.reveal!==seg+':'+i?'<span class="drChip hid '+st+'"><kbd>？</kbd><small>'+(i===drill.pos?'憑記憶':'')+'</small></span>':drillChip(a,st)}).join(''):'<span class="hint">這一段沒有按鍵，按 → 繼續。</span>')+'</div>'+
  '<div class="drPad" role="group" aria-label="螢幕按鍵">'+['A','Z','E','R','Q','閃','跳','F'].map(k=>'<button type="button" data-drkey="'+k+'"'+activeKey(k)+'><kbd>'+drillCap[k]+'</kbd><small>'+drillName[k]+(k==='Z'?'<span class="kz"> '+drillKeyLabel(drillKeys().Z)+'</span>':'')+'</small></button>').join('')+
  g.members.map((m,i)=>'<button type="button" class="slot" data-drkey="S'+(i+1)+'"'+activeKey("S"+(i+1))+'><kbd>'+drillSlotCap(i+1)+'</kbd><small>'+esc(m)+'</small></button>').join('')+'</div>'+
  '<div class="drStats"><span class="drStreak'+((drill.streak||0)>=5?' hot':'')+'">連續正確 <b>'+(drill.streak||0)+'</b>'+(drill.bestStreak>(drill.streak||0)?'（最高 '+drill.bestStreak+'）':'')+'</span><span>命中率 <b>'+drillAcc(drill.hits||0,drill.errs)+'</b></span><span>失誤 <b>'+drill.lapErrs+'</b>'+(drill.errs>drill.lapErrs?'（累計 '+drill.errs+'）':'')+'</span>'+[['開場',drill.boot],['上一圈',drill.last],['最快',drill.best]].map(([n,v])=>v?'<span>'+n+' <b>'+drillSec(v)+'</b></span>':'').join('')+'</div>'+
  drillWeak(g)+((drill.hist||[]).length?'<ol class="drHist" aria-label="最近幾圈">'+drill.hist.map(h=>'<li><b>第 '+h.n+' 圈</b> '+drillSec(h.t)+' · 失誤 '+h.e+' · 命中 '+h.a+'</li>').join('')+'</ol>':'')+
  '<p class="drMsg" aria-live="assertive">'+esc(drill.msg)+'</p>'+
  (matchMedia('(pointer:coarse)').matches?'<div class="drZone"><b>點亮起來的按鍵就好。進遊戲後，「長按」是按住普攻不放</b></div>':'<div class="drZone"><b>滑鼠左鍵點一下＝普攻　按住約 0.4 秒再放開＝重擊　右鍵＝閃避</b><small>手機直接點上面的按鍵。</small></div>');
 }
 return '<section class="drill'+(type?' typing':'')+'" style="--el:'+elVar(CH[n]?.[2])+'" id="drill" aria-label="練習模式">'+
 '<div class="drTop"><div class="seg drMode"><button type="button" data-drmode="view" aria-pressed="'+!type+'">看著學</button><button type="button" data-drmode="type" aria-pressed="'+type+'">動手練</button></div><span class="drLap">'+(loop?'重複第 '+(drill.laps+1)+' 圈':'開場')+'</span></div>'+'<div class="drBar"><b>第 '+(step+1)+' 步</b><span>共 '+rows.length+' 步</span>'+dots+'</div>'+(type&&drill.only?'<div class="drOnly" role="status"><span>只練這段</span><b>'+esc(drillSegName(g,drill.only))+'</b><small>已練 '+drill.onlyReps+' 次 · 連續全對 '+drill.onlyRun+' 次'+(drill.onlyRun>=3?' ✓ 可以回整套':'')+'</small><button type="button" class="plain" id="drOnlyEnd">回整套 ›</button></div>':'')+
 '<div class="drNow'+(!type&&act.split('→').every(x=>x.trim().length<=9)?' brief':'')+stage.cls+'" aria-live="polite">'+banner+stage.face+'<div class="drWho"><small>現在是</small><h4'+(n.length>4?' class="long"':'')+'>'+esc(n)+'</h4><p>'+(blind?'記憶模式：先回想這段怎麼打，按錯才會顯示該按的鍵。':esc(act))+'</p><em>'+esc(swap)+'</em><small class="drNote">按鍵 '+(blind?'？':esc(keys))+'</small></div>'+stage.rail+'</div>'+drillCue(g,loop,step,type)+
 body+(type&&drill.laps?'<button type="button" class="drTake" id="drTake"><b>'+(matchMedia('(pointer:coarse)').matches?'打完一圈了，拿小抄進遊戲試試':'打完一圈了，進遊戲練看看')+'</b><span>還不熟就繼續按，會一直重複</span></button>':'')+
 '<div class="drNext"><span>接著</span><img alt="" src="'+iconOf(nx.row[0])+'"><b>'+esc(nx.row[0])+'</b><small>'+esc(nextTxt)+(nx.wrap?'　↻ '+(loop?'下一圈':'開始重複'):'')+'</small></div>'+
 '<div class="drNav"><button type="button" class="btn" id="drPrev" '+(!loop&&step===0?'disabled':'')+'>‹ 上一步</button><button type="button" class="btn primary" id="drGo">'+(nx.wrap?(loop?'再來一圈 ↻':'開始重複 ↻'):'下一步 ›')+'</button></div>'+
 '<details class="drMore fold"'+(drillMore?' open':'')+'><summary>設定與進階練法</summary><div class="drTools">'+(type?'<button type="button" class="plain" id="drBlind" aria-pressed="'+drillBlind+'" title="藏起要按的鍵，憑記憶按（M）">'+(drillBlind?'記憶模式開':'記憶模式')+'</button><button type="button" class="plain" id="drOnly" aria-pressed="'+!!drill.only+'" title="重複練目前這一段（O）">'+(drill.only?'結束只練':'只練這段')+'</button>':'')+'<button type="button" class="plain" id="drRestart">從頭</button><button type="button" class="plain" id="drGame">進遊戲練</button><button type="button" class="plain" id="drSheetB">小抄</button>'+(type?'':'<label class="drAutoL">自動前進 <select id="drAuto" aria-label="自動前進間隔">'+[[0,'關'],[1000,'1 秒'],[1500,'1.5 秒'],[2000,'2 秒'],[3000,'3 秒'],[5000,'5 秒']].map(([v,t])=>'<option value="'+v+'"'+(drillAuto===v?' selected':'')+'>'+t+'</option>').join('')+'</select></label>'+(drillAuto?'<button type="button" class="plain" id="drPause" aria-pressed="'+drillPaused+'">'+(drillPaused?'繼續':'暫停')+'</button>':''))+(type?'<button type="button" class="plain" id="drSound" aria-pressed="'+drillSound+'" title="按對、按錯時播放提示音">'+(drillSound?'音效開':'音效關')+'</button>':'')+'<button type="button" class="plain" id="drFocus" aria-pressed="'+document.body.classList.contains('drillFocus')+'">'+(document.body.classList.contains('drillFocus')?'離開專注':'專注模式')+'</button></div><div class="drOrder"><span>你的隊伍</span>'+g.members.map((m,i)=>'<b><kbd>'+esc(drillSlotCap(i+1))+'</kbd>'+esc(m)+'</b>').join('')+'<button type="button" class="plain" id="drPrefs">角色順序與按鍵</button></div>'+'<p class="drHint">'+(type?drillHintText():'鍵盤：→ 或空白鍵下一步　← 上一步　P 暫停自動前進　L 切換開場／重複　T 動手練　Esc 結束（專注模式先離開專注）')+(type?'<br>滑鼠要點在練習框的空白處；鍵盤 A 是移動，不計入也不扣分。':'')+'</p></details></section>';
}
function drillGo(d){
 const base=currentGuide;if(!base||stepIndex<0)return;
 const g=axisView(base);let loop=practiceLoop,step=stepIndex;
 drill.only='';
 if(d>0){
  const nx=drillNextOf(g,loop,step);
  if(nx.wrap){if(loop)drill.laps++;for(const k in drill.marks)if(k[0]==='l')delete drill.marks[k]}
  loop=nx.loop;step=nx.step;
 }else{
  if(step>0)step--;
  else if(loop&&drill.laps>0){drill.laps--;step=drillRows(g,true).length-1}
  else if(loop){loop=false;step=g.first.length-1}
 }
 drill.pos=0;drill.msg='';
 drawGuide(base,loop,step);
}
function drillPhase(loop){drill.only='';drill.pos=0;drill.msg='';drill.passStart=0;drawGuide(currentGuide,loop,0)}
function drillRefresh(){const el=$('drill');if(el)el.outerHTML=drillPanel(drillOrdered(axisView(currentGuide)),practiceLoop,stepIndex)}
function drillInput(k){
 const base=currentGuide;if(!base||stepIndex<0||drill.mode!=='type')return;
 const g=drillOrdered(axisView(base)),atoms=drillStep(g,practiceLoop,stepIndex),seg=(practiceLoop?'l':'f')+stepIndex,now=performance.now();
 if(drill.segKey!==seg){drill.segKey=seg;drill.segErrs=0;drill.skip=[];drill.segStart=0}
 if(!drill.segStart)drill.segStart=now;
 const fits=a=>a&&a.k.split('|').includes(k);
 if(!atoms.length){drill.fx={ok:false,soft:true,k,t:now};drill.msg='這一段沒有按鍵，按 → 或「下一步」繼續（不算失誤）。';drillRefresh();drillFxClear();return}
 let p=drill.pos;
 while(p<atoms.length&&atoms[p].opt&&!fits(atoms[p]))p++;
 if(!fits(atoms[p])){
  drill.errs++;drill.lapErrs++;drill.segErrs++;drill.streak=0;
  const want=atoms[drill.pos];
  drill.fx={ok:false,k,t:now};drill.reveal=seg+':'+drill.pos;
  try{if(navigator.vibrate&&matchMedia('(pointer:coarse)').matches)navigator.vibrate(70)}catch{}
  drill.msg=want?'你按了 '+drillKeyName(k)+'，這裡要按 '+drillCapOf(want)+'（'+(want.swap||want.k==='F'?want.src:want.k.split('|').map(x=>drillName[x]).join('或'))+'）':'這一段已完成，按 → 繼續。';
  drillRefresh();drillBeep(false);drillFxClear();
  const el=$('drill');el?.classList.add('miss');setTimeout(()=>$('drill')?.classList.remove('miss'),360);return;
 }
 if(!drill.passStart)drill.passStart=now;
 for(let i=drill.pos;i<p;i++)drill.skip.push(i);
 drill.pos=p+1;drill.msg='';drill.hits=(drill.hits||0)+1;drill.lapHits=(drill.lapHits||0)+1;
 drill.streak=(drill.streak||0)+1;drill.bestStreak=Math.max(drill.bestStreak||0,drill.streak);
 drill.fx={ok:true,k,t:now};
 if(drill.pos>=atoms.length){
  const rows=drillRows(g,practiceLoop),e=drill.segErrs,st=drill.stats[seg]||(drill.stats[seg]={n:0,e:0,t:0,clean:0});
  st.n++;st.e+=e;st.t+=now-drill.segStart;if(!e)st.clean++;
  drill.marks[seg]=e?'err':'ok';
  drill.banner={kind:e?'warn':'ok',text:e?'這段完成 · 失誤 '+e:'✓ 這段全對',t:now};
  if(drill.only===seg){
   drill.onlyReps++;drill.onlyRun=e?0:drill.onlyRun+1;
   drill.banner={kind:e?'warn':'ok',text:(e?'第 '+drill.onlyReps+' 次 · 失誤 '+e:'✓ 第 '+drill.onlyReps+' 次全對')+(drill.onlyRun>=3?' · 已連續全對 '+drill.onlyRun+' 次，可以回整套了':''),sub:drillSec(now-drill.segStart),t:now};
   drill.pos=0;drill.segKey='';drill.passStart=0;drill.lapErrs=0;drill.lapHits=0;
   drillBeep(true,true);drillRefresh();drillFxClear();
   setTimeout(()=>{const b=$('drill')?.querySelector('.drBanner');if(b&&performance.now()-drill.banner.t>=1700)b.remove()},1850);
   return;
  }
  if(stepIndex===rows.length-1){
   const t=now-drill.passStart,le=drill.lapErrs,acc=drillAcc(drill.lapHits||0,le);
   if(practiceLoop){
    const rec=!drill.best||t<drill.best;
    if(rows.every((_,i)=>drill.marks['l'+i]||!drillStep(g,true,i).length))window.wuDrillLog?.(g.members,t,le); // 只記完整跟打的一圈
    drill.last=t;drill.best=drill.best?Math.min(drill.best,t):t;drill.hist=[{n:drill.laps+1,t,e:le,a:acc},...(drill.hist||[])].slice(0,5);
    drill.banner={kind:le?'warn':'ok',text:(le?'第 '+(drill.laps+1)+' 圈完成':'★ 第 '+(drill.laps+1)+' 圈全對')+(rec&&drill.hist.length>1?' · 新紀錄！':''),sub:drillSec(t)+' · 失誤 '+le+' · 命中 '+acc,t:now};
   }else{drill.boot=t;drill.banner={kind:le?'warn':'ok',text:le?'開場打完了':'★ 開場全對',sub:drillSec(t)+' · 失誤 '+le+' · 接著一直重複下一段',t:now}}
   drill.passStart=0;drill.lapErrs=0;drill.lapHits=0;
  }
  drillBeep(true,true);drillGo(1);drillFxClear();
  setTimeout(()=>{const b=$('drill')?.querySelector('.drBanner');if(b&&performance.now()-drill.banner.t>=1700)b.remove()},1850);
  return;
 }
 drillRefresh();drillBeep(true);drillFxClear();
}
function drillClick(b){
 if(b.dataset.drmode){drillReset(b.dataset.drmode);drawGuide(currentGuide,practiceLoop,stepIndex);return}
 if(b.dataset.drkey){drillInput(b.dataset.drkey);return}
 if(b.id==='drPrev')drillGo(-1);
 if(b.id==='drGo')drillGo(1);
 if((b.id==='drGo'||b.id==='drPrev')){const d=$('drill');if(d&&d.getBoundingClientRect().top<60)d.scrollIntoView({block:'start'})}
 if(b.id==='drPause'){drillPaused=!drillPaused;drawGuide(currentGuide,practiceLoop,stepIndex)}
 if(b.id==='drSheetB'||b.id==='drTake'&&matchMedia('(pointer:coarse)').matches){drillSheet();return}if(b.id==='drGame'||b.id==='drTake'){drillGame();return}
 if(b.id==='drPrefs'){drillPrefsOpen();return}
 if(b.dataset.drseg){drillJump(b.dataset.drseg,true);return}
 if(b.id==='drOnly'){if(drill.only){drill.only='';drillRefresh()}else drillJump((practiceLoop?'l':'f')+stepIndex,true);return}
 if(b.id==='drOnlyEnd'){drill.only='';drillRefresh();return}
 if(b.id==='drBlind'){drillBlind=!drillBlind;drill.reveal='';drillRefresh();return}
 if(b.id==='drSound'){drillSound=!drillSound;if(drillSound)drillBeep(true);drillRefresh();return}
 if(b.id==='drRestart'){drillReset(drill.mode);drawGuide(currentGuide,false,0)}
 if(b.id==='drFocus'){document.body.classList.toggle('drillFocus');drawGuide(currentGuide,practiceLoop,stepIndex);$('drill')?.scrollIntoView({block:'start'})}
}
document.addEventListener('keydown',e=>{
 if(stepIndex<0||!currentGuide||$('v-teams').hidden||!$('drill')||document.querySelector('dialog[open]'))return;
 if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
 if(e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
 const key=drillKeyOf(e);
 let done=true;
 if(key==='Escape'&&document.body.classList.contains('drillFocus')){document.body.classList.remove('drillFocus');drawGuide(currentGuide,practiceLoop,stepIndex)}
 else if(key==='Escape'){drawGuide(currentGuide,practiceLoop,-1);$('practice')?.focus({preventScroll:true})}
 else if(key==='ArrowRight')drillGo(1);
 else if(key==='ArrowLeft')drillGo(-1);
 else if(drill.mode==='type'&&drillPress[key.length===1?key:key.toLowerCase()]){if(!e.repeat)drillInput(drillPress[key.length===1?key:key.toLowerCase()])}
 else if(key==='l')drillPhase(!practiceLoop);
 else if(key==='m'&&drill.mode==='type'){drillBlind=!drillBlind;drill.reveal='';drillRefresh()}
 else if(key==='o'&&drill.mode==='type'){if(drill.only){drill.only='';drillRefresh()}else drillJump((practiceLoop?'l':'f')+stepIndex,true)}
 else if(drill.mode==='type'){
  done=false;
 }
 else if(key===' '||key==='Enter'){if(e.target.closest('button,a,summary,[data-node]')&&key==='Enter')done=false;else drillGo(1)}
 else if(key==='t'){drillReset('type');drawGuide(currentGuide,practiceLoop,stepIndex)}
 else if(key==='p'&&drillAuto){drillPaused=!drillPaused;drawGuide(currentGuide,practiceLoop,stepIndex)}
 else done=false;
 if(done)e.preventDefault();
});
// 練習框內的滑鼠左鍵：短按＝普攻，按住約 0.4 秒放開＝重擊（只認滑鼠，觸控沿用畫面按鍵）
const drillHoldMs=400;let drillPtr=null;
const drillLive=()=>stepIndex>=0&&currentGuide&&drill.mode==='type'&&!$('v-teams').hidden&&$('drill')&&!document.querySelector('dialog[open]');
document.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||e.button!==0||!drillLive())return;
 const zone=e.target.closest&&e.target.closest('#drill');
 if(!zone||e.target.closest('button,a,input,select,textarea,summary,label,[role="button"],[data-node],[contenteditable="true"]'))return;
 e.preventDefault();
 if(drillPtr)clearTimeout(drillPtr.timer);
 drillPtr={zone,id:e.pointerId,t:performance.now(),timer:setTimeout(()=>{$('drill')?.classList.add('holding')},drillHoldMs)};
});
// 右鍵＝閃避，和遊戲、Windows 練軸器一致；只在練習框空白處作用
const drillBare=e=>drillLive()&&e.target.closest?.('#drill')&&!e.target.closest('button,a,input,select,textarea,summary,label');
document.addEventListener('mousedown',e=>{if(e.button===2&&drillBare(e))drillInput('閃')});
document.addEventListener('contextmenu',e=>{if(drillBare(e))e.preventDefault()});
const drillEnd=(e,cancel)=>{
 if(!drillPtr||e.pointerId!==drillPtr.id)return;
 const p=drillPtr;drillPtr=null;clearTimeout(p.timer);$('drill')?.classList.remove('holding');
 if(cancel||e.button!==0||!drillLive()||p.zone!==$("drill"))return;
 drillInput(performance.now()-p.t>=drillHoldMs?'Z':'A');
};
document.addEventListener('pointerup',e=>drillEnd(e,false));
document.addEventListener('pointercancel',e=>drillEnd(e,true));
window.addEventListener('blur',()=>{if(drillPtr){clearTimeout(drillPtr.timer);drillPtr=null;$('drill')?.classList.remove('holding')}});

// v3.2 練軸器：命中率、自動前進、專注模式（皆只存在這次瀏覽）
function drillAcc(h,e){return h+e?Math.round(h/(h+e)*100)+'%':'—'}
function drillSchedule(step){
 clearTimeout(drillTimer);
 if(step<0){document.body.classList.remove('drillFocus');return}
 if(drill.mode!=='view'||!drillAuto||drillPaused)return;
 drillTimer=setTimeout(()=>{if(stepIndex>=0&&drill.mode==='view'&&drillAuto&&!drillPaused&&!$('v-teams').hidden&&!document.hidden&&!document.querySelector('dialog[open]'))drillGo(1)},drillAuto);
}
$('guideBody').addEventListener('change',e=>{if(e.target.id==='drAuto'){drillAuto=+e.target.value;drillPaused=false;drawGuide(currentGuide,practiceLoop,stepIndex)}});
addEventListener('hashchange',()=>{if(location.hash!=='#teams'){document.body.classList.remove('drillFocus');clearTimeout(drillTimer)}});

// v3.2 全站搜尋（/ 或 Ctrl+K）與首頁重置倒數
(function(){
 const dlg=document.createElement('dialog');dlg.id='cmdk';dlg.setAttribute('aria-label','全站搜尋');
 dlg.innerHTML='<div class="ck-box"><div class="ck-head"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg><input id="ckQ" type="search" placeholder="找角色、隊伍或頁面" aria-label="全站搜尋" autocomplete="off" role="combobox" aria-controls="ckList" aria-expanded="true"><button type="button" class="btn close" id="ckClose" aria-label="關閉">×</button></div><ul id="ckList" role="listbox" aria-label="搜尋結果"></ul><p class="ck-foot">↑↓ 選擇　Enter 前往　Esc 關閉　·　任何頁面按 / 或 Ctrl+K 都能開啟</p></div>';
 document.body.appendChild(dlg);
 const open=document.createElement('button');open.id='ckOpen';open.type='button';open.className='way';open.setAttribute('aria-label','全站搜尋（快捷鍵 /）');
 open.innerHTML='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg><span>搜尋</span><kbd>/</kbd>';
 $('backup').before(open);
 let items=[],shown=[],sel=0;
 const norm=t=>(typeof guideNormalize==='function'?guideNormalize(String(t)):String(t)).toLowerCase();
 const go=(hash,after)=>{dlg.close();if(location.hash!=='#'+hash){location.hash=hash;setTimeout(after,60)}else after()};
 function build(){
  const words={home:'首頁 繼續練習',plan:'抽卡 保底 星聲 預算 墊抽 存抽',tower:'深塔 逆境深塔 深境區 海墟 冥歌海墟 矩陣 終焉矩陣 穩態協議 奇點擴張 分隊 疲勞 耐力 排隊 組隊 四隊',teams:'練軸器 排軸 輸出軸 跟打 循環 打法',tierlist:'排行 強度'};
  const tools=VIEWS.filter(v=>v!=='workshop').map(v=>{const h=$('v-'+v).querySelector('h1');return {k:'頁面',t:v==='home'?'首頁':(h?h.textContent:v).replace(/[↗]/g,'').trim(),s:v+' '+(words[v]||''),run:()=>go(v,()=>{})}});
  tools.push({k:'頁面',t:'當期卡池',d:'現在的限定角色、武器和剩餘時間',s:'卡池 UP 限定 復刻 下一期 倒數',run:()=>go('plan',openPools)},
   {k:'頁面',t:'練軸器使用教學',d:'看著學、動手練、進遊戲練、小抄',s:'按鍵 角色順序 遊戲內練 進遊戲練 Windows 下載 WuWaTrainer 小抄 說明',run:()=>go('teams',()=>{const d=document.querySelector('.howtoMore');d.open=true;d.scrollIntoView({block:'start'})})},
   {k:'頁面',t:'備份與還原',d:'資料管理',s:'下載 匯出 匯入 存檔 換手機 換電腦 帳號 切換 新增',run:()=>{dlg.close();$('backup').click()}});
  const lab=[...document.querySelectorAll('#labMenu [data-lab]')].map(b=>({k:'角色',t:b.querySelector('span').firstChild.textContent,d:b.querySelector('small').textContent,s:'配裝 '+b.dataset.lab+' '+b.textContent,run:()=>{dlg.close();b.click()}}));
  const chars=Object.keys(CH).map(n=>({k:'角色',t:n,d:[CH[n][1],CH[n][2],CH[n][3]].filter(Boolean).join(' · '),s:n+' '+(typeof aliasAxis==='function'?aliasAxis(n):'')+' '+CH[n][1],img:iconOf(n),run:()=>{dlg.close();window.WuLab.openBuild(n)}}));
  const teams=rotationBook.filter(g=>!g.custom).map(g=>({k:'隊伍',t:g.members.join(' / '),d:g.title,s:g.members.join(' ')+' '+g.members.map(m=>m[0]).join('')+' '+g.title+' '+g.members.map(m=>typeof aliasAxis==='function'?aliasAxis(m):'').join(' '),img:iconOf(g.members[0]),run:()=>go('teams',()=>{pickTeam(g.members)})}));
  items=[...tools,...lab,...chars,...teams];
 }
 function render(){
  const q=norm($('ckQ').value.trim());
  const words=q.split(/\s+/).filter(Boolean);
  shown=(words.length?items.map(it=>{const hay=norm(it.t+' '+(it.s||'')+' '+(it.d||''));if(!words.every(w=>hay.includes(w)))return null;const t=norm(it.t);return [it,(t.startsWith(words[0])?0:t.includes(words[0])?1:2)+({頁面:0,角色:it.img?.2:.1,隊伍:.3}[it.k])]}).filter(Boolean).sort((a,b)=>a[1]-b[1]).map(x=>x[0]):items.filter(it=>it.k==='頁面'||it.k==='角色'&&!it.img)).slice(0,40);
  sel=Math.min(sel,Math.max(0,shown.length-1));
  $('ckList').innerHTML=shown.length?shown.map((it,i)=>'<li role="option" id="ck'+i+'" data-i="'+i+'" aria-selected="'+(i===sel)+'"><span class="ck-k">'+it.k+'</span>'+(it.img?'<img alt="" src="'+esc(it.img)+'">':'')+'<b>'+esc(it.t)+'</b>'+(it.d?'<small>'+esc(it.d)+'</small>':'')+'</li>').join(''):'<li class="ck-none">找不到符合的項目，換個角色名字試試。</li>';
  $('ckQ').setAttribute('aria-activedescendant',shown.length?'ck'+sel:'');
  document.getElementById('ck'+sel)?.scrollIntoView({block:'nearest'});
 }
 function show(){if(document.querySelector('dialog[open]'))return;build();$('ckQ').value='';sel=0;render();dlg.showModal();$('ckQ').focus()}
 window.openSearch=show;
 open.onclick=show;$('ckClose').onclick=()=>dlg.close();
 dlg.addEventListener('click',e=>{if(e.target===dlg){dlg.close();return}const li=e.target.closest('li[data-i]');if(li)shown[+li.dataset.i]?.run()});
 $('ckQ').addEventListener('input',()=>{sel=0;render()});
 $('ckQ').addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+shown.length)%Math.max(1,shown.length);render()}
  else if(e.key==='Enter'&&!e.isComposing){e.preventDefault();shown[sel]?.run()}
  else if(e.key==='Escape'){e.preventDefault();dlg.close()}
 });
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing)return;
  const k=(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k';
  if(!(k||(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey)))return;
  if(!k&&e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
  if(document.querySelector('dialog[open]'))return;
  e.preventDefault();show();
 });
 // 首頁：每日／每週重置倒數（UTC+8 04:00；港澳台、亞洲、東南亞服）
 const hero=$('versionHero');
 if(hero){
  const line=document.createElement('p');line.className='resetLine';line.id='resetLine';($('verReset')||hero).appendChild(line);
  const fmt=ms=>{const m=Math.max(0,Math.floor(ms/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return (d?d+' 天 ':'')+(d||h?h+' 小時 ':'')+mm+' 分'};
  const tick=()=>{
   const now=Date.now(),t8=now+8*3600e3,day=864e5;
   const base=Math.floor((t8-4*3600e3)/day)*day+4*3600e3;let next=base+day;
   const dow=new Date(base).getUTCDay(),toMon=((1-dow)+7)%7;let week=base+toMon*day;if(week<=t8)week+=7*day;
   line.innerHTML='<span>每日重置還有 <b>'+fmt(next-t8)+'</b></span><span>每週重置還有 <b>'+fmt(week-t8)+'</b></span><small>以每天 04:00、每週一 04:00（UTC+8）計，適用港澳台、亞洲、東南亞服</small>';
  };
  tick();setInterval(tick,30000);
 }
})();

// 小抄：一輪要按的全部排在同一頁。手機放旁邊看，或用瀏覽器內建的小視窗浮在最上層；不用下載，不讀遊戲、也不讀遊戲裡的按鍵
let sheetPip=null,sheetLoop=true,sheetAt=-1,sheetWake=null
const sheetCss='.sh{--g:#dabe8b;color:#f4f3f0;font-size:17px;line-height:1.4}.sh *{box-sizing:border-box}.shSeg{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#26262b;border-radius:12px;padding:4px;margin:0 0 12px}.shSeg button{font:600 16px/1 inherit;font-family:inherit;min-height:44px;border:0;border-radius:9px;background:none;color:#cfcabf;cursor:pointer}.shSeg button[aria-pressed=true]{background:var(--g);color:#17130b}.shList{list-style:none;margin:0;padding:0;display:grid;gap:8px}.shList li{border:1.5px solid #3a3a41;border-radius:14px;padding:10px 12px;background:#1a1a1d;cursor:pointer}.shList li.on{border-color:var(--g);background:#241f15}.shWho{display:flex;align-items:center;gap:10px;margin-bottom:8px}.shWho img{width:36px;height:36px;border-radius:50%;object-fit:cover;background:#2b2b30}.shWho b{font-size:19px}.shKeys{display:flex;flex-wrap:wrap;gap:6px}.shKeys kbd{display:inline-grid;justify-items:center;min-width:46px;padding:4px 9px;border:1px solid #6b6048;border-bottom-width:3px;border-radius:9px;background:#151413;color:var(--g);font:700 20px/1.2 ui-monospace,Consolas,monospace}.shKeys small{font:500 13px/1.3 "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;color:#cfc6b2}.shKeys kbd.forteZ{background:var(--g);color:#17130b;border-color:#f3dfb6}.shKeys kbd.forteZ small{color:#3a2f17}.shEnd{display:block;width:100%;margin:10px 0 0;padding:12px;border-radius:12px;font:600 16px/1.4 inherit;font-family:inherit;text-align:center;color:#cfcabf}button.shEnd{border:1.5px solid var(--g);background:none;color:var(--g);cursor:pointer;min-height:48px}.shSw{margin-top:8px;font-size:15.5px;color:#a9d8c4}.shSw.full{color:#c9b2f5}.shSw kbd{font:700 17px/1 ui-monospace,Consolas,monospace;border:1px solid currentColor;border-radius:6px;padding:1px 8px;margin:0 6px}'
function sheetRuns(g,loop,i){const o=[];for(const a of drillStep(g,loop,i)){if(a.swap)continue;const l=o[o.length-1],lb=drillLabel(a);if(l&&l.a.k===a.k&&l.lb===lb&&l.a.opt===a.opt)l.n++;else o.push({a,lb,n:1})}return o}
function sheetHtml(){
 const g=drillOrdered(axisView(currentGuide)),rows=drillRows(g,sheetLoop),src=x=>{try{return new URL(iconOf(x),location.href).href}catch{return iconOf(x)}}
 return '<div class="shSeg"><button type="button" data-shp="0" aria-pressed="'+!sheetLoop+'">開場（打一次）</button><button type="button" data-shp="1" aria-pressed="'+sheetLoop+'">一直重複</button></div><ol class="shList">'+rows.map((r,i)=>{
  const nx=drillNextOf(g,sheetLoop,i).row[0],runs=sheetRuns(g,sheetLoop,i)
  return '<li data-sh="'+i+'"'+(i===sheetAt?' class="on"':'')+'><div class="shWho"><img alt="" src="'+esc(src(r[0]))+'"><b>'+esc(r[0])+'</b></div>'+(runs.length?'<div class="shKeys">'+runs.map(x=>'<kbd'+(isForteZ(x.a)?' class="forteZ"':'')+'>'+esc(drillCapOf(x.a))+(x.n>1?' ×'+x.n:'')+'<small>'+esc(x.lb)+(isForteZ(x.a)?'<br>量條滿再按':'')+(x.a.opt?'（可跳過）':'')+'</small></kbd>').join('')+'</div>':'')+(nx===r[0]?'':'<div class="shSw'+(r[4]?' full':'')+'">'+(r[4]?'圓圈滿了再按':'做完馬上按')+'<kbd>'+esc(drillSlotCap(g.members.indexOf(nx)+1))+'</kbd>'+esc(nx)+'</div>')+'</li>'}).join('')+'</ol>'+(sheetLoop?'<p class="shEnd">打完從頭再來 ↻</p>':'<button type="button" class="shEnd" data-shp="1">開場打完，接著看「一直重複」›</button>')
}
function sheetDraw(){for(const el of [$('shBody'),sheetPip?.document.getElementById('shBody')])if(el&&currentGuide)el.innerHTML=sheetHtml()}
function sheetClick(e){const p=e.target.closest('[data-shp]'),r=e.target.closest('[data-sh]');if(p){sheetLoop=p.dataset.shp==='1';sheetAt=-1;sheetDraw();if(p.classList.contains('shEnd')){const t=e.currentTarget;(t.id==='drSheet'?t:t.ownerDocument.documentElement).scrollTop=0}}else if(r){sheetAt=sheetAt===+r.dataset.sh?-1:+r.dataset.sh;sheetDraw()}}
// 看小抄時不讓手機螢幕自己變暗；不支援就算了
async function sheetAwake(on){try{if(on)sheetWake=await navigator.wakeLock?.request('screen');else{await sheetWake?.release();sheetWake=null}}catch{sheetWake=null}}
async function sheetFloat(){
 if(sheetPip){sheetPip.close();return}
 try{const w=await documentPictureInPicture.requestWindow({width:380,height:520});sheetPip=w
  const st=w.document.createElement('style');st.textContent='body{margin:0;padding:10px;background:#101012;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}'+sheetCss;w.document.head.append(st);w.document.title='小抄'
  const b=w.document.createElement('div');b.id='shBody';b.className='sh';w.document.body.append(b);b.addEventListener('click',sheetClick)
  w.addEventListener('pagehide',()=>{if(sheetPip===w)sheetPip=null});sheetDraw();$('drSheet')?.close()
 }catch{sheetPip=null;notify('這個瀏覽器開不了小視窗，把網頁縮小放在遊戲旁邊就可以。')}
}
function drillSheet(){
 if(!currentGuide)return;let d=$('drSheet')
 if(!d){
  d=document.createElement('dialog');d.id='drSheet';d.setAttribute('aria-labelledby','shTitle')
  d.innerHTML='<style>'+sheetCss+'</style><div class="shHead"><h3 id="shTitle"></h3><button type="button" class="btn close" data-shx aria-label="關閉">×</button></div><p class="shTip"></p><div id="shBody" class="sh"></div>';document.body.append(d)
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-shx]')){d.close();return}if(e.target.closest('[data-shf]')){sheetFloat();return}sheetClick(e)})
  d.addEventListener('close',()=>{sheetAwake(false);if(stepIndex>=0&&currentGuide)drillSchedule(stepIndex)})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&d.open)sheetAwake(true)})
 }
 sheetAt=-1;sheetLoop=stepIndex>=0?practiceLoop:false
 $('shTitle').textContent=drillOrdered(axisView(currentGuide)).members.join('・')
 const pip='documentPictureInPicture' in window&&!matchMedia('(pointer:coarse)').matches
 d.querySelector('.shTip').innerHTML=matchMedia('(pointer:coarse)').matches?'放在遊戲旁邊，照著打。點一格可以標記打到哪。':'用手機打開這一頁放在旁邊最方便。'+(pip?'只有一台電腦的話，<button type="button" class="plain inl" data-shf>開成小視窗</button>，會浮在最上層（遊戲用無邊框視窗）。':'只有一台電腦的話，把這個視窗縮小放在遊戲旁邊。')
 sheetDraw();if(!d.open&&!document.querySelector('dialog[open]')){d.showModal();d.scrollTop=0;sheetAwake(true)}
}
// 遊戲內練：網頁收不到遊戲裡的按鍵，把目前練的整套軸（含自訂、改過的）用剪貼簿交給桌面練軸器（軸提示.pyw 看到「鳴潮練軸:」就換成這套）
// v3.3 改成免登入操作小視窗；只顯示「已複製」，網頁無法得知桌面版是否收到
function drillGame(){
 const g=currentGuide&&drillOrdered(axisView(currentGuide));if(!g)return;
 const rows=r=>(r||[]).map(x=>[x[0],x[3],!!x[4]]);
 let dlg=$('drGameDlg');
 if(!dlg){
  dlg=document.createElement('dialog');dlg.id='drGameDlg';dlg.setAttribute('aria-labelledby','dgTitle');
  dlg.innerHTML='<div class="dgBox"><div class="dgHead"><h3 id="dgTitle">在遊戲裡練這套軸</h3><button type="button" class="btn close" data-dg="close" aria-label="關閉">×</button></div>'+
  ''+(matchMedia('(pointer:coarse)').matches?'<p class="dgPhone"><b>這個功能要用 Windows 電腦</b>請用電腦打開這個網頁，再按「進遊戲練」。手機上可以用「動手練」，或把「邊打邊看」放在遊戲旁邊。</p>':'')+'<p class="dgSub">提示浮在遊戲畫面上，會跟著你按的鍵自動換下一步。只提示，不會幫你按。</p><div class="dgRisk"><b>用之前先知道</b>這是玩家自製的程式，不是庫洛官方的。它要讀你按的鍵才能跟上進度；庫洛禁止第三方工具，雖然它不會代打、不改遊戲，仍<b>不能保證帳號不會被處分</b>。介意的話請用「動手練」或「邊打邊看」。</div>'+
  '<p class="dgHelp">遊戲請設成無邊框視窗。可跳過的動作不會出現；做完特殊動作後，按 F 換下一步。</p><ol class="dgSteps"><li><b>下載 Windows 可攜版</b><a class="btn primary" href="https://github.com/wefiwo/wuwa-toolbox/raw/main/site/WuWaTrainer-v35.zip" rel="noopener" target="_blank" download>⬇ 下載 WuWaTrainer</a></li>'+
  '<li><b>完整解壓縮</b>，打開資料夾裡的 <kbd>WuWaTrainer.exe</kbd><small>只需下載一次，之後從第 3 步開始。Windows 可能會警告，因為程式沒有付費簽章；不放心就不要執行。</small></li>'+
  '<li><b>回這裡按「複製軸」</b><span class="dgRow"><button type="button" class="btn primary" data-dg="copy">複製軸</button><button type="button" class="btn" data-dg="save">另存 TXT</button><button type="button" class="btn" data-dg="manual">手動複製</button></span></li>'+
  '<li><b>到練軸器按「匯入網站軸」</b>，會自動加入常用，下次打開還在。<small>內建 110 隊也可以直接點頭像選，不用匯入。</small></li><li><b>切回遊戲</b>開始練。寫「馬上按」的直接換人，寫「等圓圈滿」的先等血條左邊的圓圈滿。<b>按 F9 可以直接換隊</b>，不用切出遊戲。</li></ol>'+
  '<p class="dgMsg" role="status" aria-live="polite"></p>'+
  '<div class="dgManual" hidden><small>全選下方內容並複製（Ctrl+A、Ctrl+C），回到練軸器按「匯入網站軸」。</small><textarea readonly rows="4" aria-label="練軸文字"></textarea></div></div>';
  document.body.appendChild(dlg);
  dlg.addEventListener('click',async e=>{
   if(e.target===dlg){dlg.close();return}
   const b=e.target.closest('[data-dg]');if(!b)return;
   const msg=dlg.querySelector('.dgMsg'),man=dlg.querySelector('.dgManual'),ta=man.querySelector('textarea');
   if(b.dataset.dg==='close')dlg.close();
   else if(b.dataset.dg==='copy'){
    const txt=dlg._copy;
    try{await navigator.clipboard.writeText(txt);man.hidden=true;msg.className='dgMsg ok';msg.textContent='✓ 已複製「'+dlg._title+'」。到練軸器按「匯入網站軸」。'}
    catch{ta.value=txt;man.hidden=false;msg.className='dgMsg bad';msg.textContent='複製失敗，請用下面的文字手動複製。';ta.focus();ta.select()}
   }else if(b.dataset.dg==='manual'){
    ta.value=dlg._copy;man.hidden=false;msg.className='dgMsg';msg.textContent='已選取「'+dlg._title+'」的匯入文字。';
    ta.focus();ta.select();ta.scrollIntoView({block:'nearest'});
   }else if(b.dataset.dg==='save'){
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([dlg._txt],{type:'text/plain;charset=utf-8'}));a.download='鳴潮練軸-'+String(dlg._title).replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,40)+'.txt';
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    msg.className='dgMsg';msg.textContent='已請瀏覽器下載 TXT。收到檔案後請在練軸器選「從檔案匯入」。沒有下載？可直接複製下方文字。';ta.value=dlg._copy;man.hidden=false;man.scrollIntoView({block:'nearest'});
   }
  });
  // 關閉後恢復自動前進計時（開著時計時器會跳過），不重繪、不改跟打進度
  dlg.addEventListener('close',()=>{if(stepIndex>=0&&currentGuide)drillSchedule(stepIndex)});
 }
 let desk;try{desk=buildDesktopAxis(g)}catch{notify('請先確認配隊中的三位角色，再試一次。');return}
 const dk=drillDesktopKeys();desk+=dk.line+'\n';
 dlg._copy='鳴潮練軸:'+JSON.stringify({members:g.members,title:g.title,tip:g.tip||'',first:rows(g.first),loop:rows(g.loop),desktop:desk});
 dlg._txt=typeof desk==='string'?desk:JSON.stringify(desk,null,1);
 dlg._title=g.members.join(' / ');
 dlg.querySelector('.dgMsg').textContent='';dlg.querySelector('.dgMsg').className='dgMsg';dlg.querySelector('.dgManual').hidden=true;
 let kn=dlg.querySelector('.dgKeys');if(!kn){kn=document.createElement('p');kn.className='dgKeys';dlg.querySelector('.dgSteps').after(kn)}
 kn.textContent='已附上隊伍順序（'+g.members.map((m,i)=>(i+1)+' '+m).join('、')+'）'+(dk.custom?'和你在網頁設定的按鍵':'和預設按鍵')+'，匯入時會自動套用。'+(dk.skip.length?'桌面版不支援的按鍵會沿用預設：'+dk.skip.join('、')+'。':'');
 if(!dlg.open&&!document.querySelector('dialog[open]')){dlg.showModal();dlg.scrollTop=0}
}
// 角色順序與按鍵設定視窗
const DRILL_ACT_NAME={Z:'重擊（鍵盤）',E:'共鳴技能',R:'共鳴解放（大招）',Q:'聲骸技能',閃:'閃避',跳:'跳躍',F:'其他動作／確認',S1:'換到 1 號位',S2:'換到 2 號位',S3:'換到 3 號位'};
let drillCapAct='';
function drillPrefsHtml(){
 const g=currentGuide&&axisView(currentGuide);if(!g)return '';
 const cur=drillOrdered(g).members,k=drillKeys(),mine=false;
 return '<div class="dgBox pfBox"><div class="dgHead"><h3 id="pfTitle">角色順序與按鍵</h3><button type="button" class="btn close" data-pf="close" aria-label="關閉">×</button></div>'+
 '<h4>角色順序（這一隊）</h4><p class="dgHelp">照你遊戲裡的 1、2、3 號位排。換人提示、畫面按鍵和小抄都會照這個順序。</p>'+
 '<div class="pfOrder">'+[0,1,2].map(i=>'<label><span>'+(i+1)+' 號位</span><select data-pfslot="'+i+'" aria-label="'+(i+1)+' 號位角色">'+g.members.map(m=>'<option'+(m===cur[i]?' selected':'')+'>'+esc(m)+'</option>').join('')+'</select></label>').join('')+'</div>'+
 '<div class="dgRow">'+(cur.join()!==g.members.join()?'<button type="button" class="btn" data-pf="orderReset">照教學順序（'+esc(g.members.join(' / '))+'）</button>':'<small class="pfNote">目前是教學順序</small>')+(mine?'<button type="button" class="btn" data-pf="orderMine">用我的隊伍順序（'+esc(team.slots.join(' / '))+'）</button>':'')+'</div>'+
 '<h4>按鍵（所有隊伍共用）</h4><p class="dgHelp">點右邊的按鍵，再按下你在遊戲裡用的鍵。普攻固定是滑鼠左鍵，長按左鍵也算重擊。和別的動作重複時會自動互換。</p>'+
 '<div class="pfKeys">'+Object.keys(DRILL_DEF_KEYS).map(a=>'<div class="pfKey"><span>'+DRILL_ACT_NAME[a]+'</span><button type="button" class="btn'+(drillCapAct===a?' wait':'')+'" data-pfkey="'+a+'" aria-label="'+DRILL_ACT_NAME[a]+'，目前 '+drillKeyLabel(k[a])+'，按一下後輸入新按鍵">'+(drillCapAct===a?'請按新按鍵…':'<kbd>'+esc(drillKeyLabel(k[a]))+'</kbd>')+'</button>'+(k[a]!==DRILL_DEF_KEYS[a]?'<small>預設 '+drillKeyLabel(DRILL_DEF_KEYS[a])+'</small>':'')+'</div>').join('')+'</div>'+
 '<div class="dgRow"><button type="button" class="btn" data-pf="keysReset">按鍵全部還原預設</button></div>'+
 '<p class="dgMsg" role="status" aria-live="polite"></p>'+
 '<small class="pfNote">設定存在這個瀏覽器，備份時會一起帶上。</small></div>';
}
function drillPrefsOpen(){
 let dlg=$('drPrefDlg');
 if(!dlg){
  dlg=document.createElement('dialog');dlg.id='drPrefDlg';dlg.setAttribute('aria-labelledby','pfTitle');document.body.appendChild(dlg);
  const say=(t,bad)=>{const m=dlg.querySelector('.dgMsg');if(m){m.textContent=t;m.className='dgMsg'+(bad?' bad':' ok')}};
  const redraw=(t,bad)=>{dlg.innerHTML=drillPrefsHtml();if(t)say(t,bad)};
  const saved=ok=>ok===false?'（沒辦法存起來，關掉網頁後要重設）':'';
  dlg._redraw=redraw;
  dlg.addEventListener('click',e=>{
   if(e.target===dlg){dlg.close();return}
   const b=e.target.closest('[data-pf],[data-pfkey]');if(!b)return;
   const g=axisView(currentGuide),p=drillPrefs();
   if(b.dataset.pfkey){drillCapAct=drillCapAct===b.dataset.pfkey?'':b.dataset.pfkey;redraw();dlg.querySelector('[data-pfkey="'+b.dataset.pfkey+'"]')?.focus();return}
   if(b.dataset.pf==='close')dlg.close();
   else if(b.dataset.pf==='keysReset'){delete p.keys;const ok=drillPrefsSave(p);drillCapAct='';redraw('按鍵已還原預設。'+saved(ok))}
   else if(b.dataset.pf==='orderReset'){const o={...(p.order||{})};delete o[guideKey(g.members)];p.order=o;const ok=drillPrefsSave(p);team.slots=g.members.slice();store.set('teamDraft',team);redraw('已改回教學順序。'+saved(ok))}
   else if(b.dataset.pf==='orderMine'){p.order={...(p.order||{}),[guideKey(g.members)]:team.slots.slice()};const ok=drillPrefsSave(p);redraw('已套用你的隊伍順序。'+saved(ok))}
  });
  dlg.addEventListener('change',e=>{
   const sel=e.target.closest('[data-pfslot]');if(!sel)return;
   const g=axisView(currentGuide),p=drillPrefs(),cur=drillOrdered(g).members.slice(),i=+sel.dataset.pfslot,j=cur.indexOf(sel.value);
   if(j<0||j===i)return;[cur[i],cur[j]]=[cur[j],cur[i]];
   const o={...(p.order||{})};if(cur.join()===g.members.join())delete o[guideKey(g.members)];else o[guideKey(g.members)]=cur;p.order=o;
   const ok=drillPrefsSave(p);team.slots=cur.slice();store.set('teamDraft',team);redraw('順序已更新：'+cur.map((m,x)=>(x+1)+' '+m).join('、')+saved(ok));dlg.querySelector('[data-pfslot="'+i+'"]')?.focus();
  });
  dlg.addEventListener('keydown',e=>{
   if(!drillCapAct)return;
   e.preventDefault();e.stopPropagation();
   if(e.key==='Escape'){const a=drillCapAct;drillCapAct='';redraw('已取消，按鍵沒有變更。');dlg.querySelector('[data-pfkey="'+a+'"]')?.focus();return}
   if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
   const v=drillKeyOf(e).toLowerCase();
   if(/^arrow/.test(v)||v==='escape'){say('方向鍵和 Esc 保留給練習操作，請換一個鍵。',true);return}
   if(!drillKeyOk(v)){say('這個鍵無法使用，請換一個字母、數字、符號或 Shift／Space／Tab。',true);return}
   const p=drillPrefs(),k=drillKeys(),a=drillCapAct,other=Object.keys(k).find(x=>x!==a&&k[x]===v);
   const keys={...k,[a]:v};if(other)keys[other]=k[a];
   p.keys=keys;const ok=drillPrefsSave(p);drillCapAct='';
   redraw(DRILL_ACT_NAME[a]+' 改成 '+drillKeyLabel(v)+(other?'；原本用這個鍵的「'+DRILL_ACT_NAME[other]+'」改成 '+drillKeyLabel(k[a]):'')+'。'+saved(ok));
   dlg.querySelector('[data-pfkey="'+a+'"]')?.focus();
  },true);
  dlg.addEventListener('cancel',e=>{if(drillCapAct){e.preventDefault()}});
  dlg.addEventListener('close',()=>{drillCapAct='';renderTeamBox();if(stepIndex>=0&&currentGuide){drawGuide(currentGuide,practiceLoop,stepIndex,true);drillSchedule(stepIndex)}});
 }
 drillCapAct='';dlg._redraw();
 if(!dlg.open&&!document.querySelector('dialog[open]')){dlg.showModal();dlg.scrollTop=0}
}
// 匯出給 Windows 練軸器的鍵位行：「# 鍵位：E=71,...」（Windows 虛擬鍵碼）；舊版練軸器會略過這一行
const DRILL_VK_OEM={';':186,'=':187,',':188,'-':189,'.':190,'/':191,'`':192,'[':219,'\\':220,']':221,"'":222};
function drillDesktopKeys(){
 const k=drillKeys(),out=[],skip=[];
 for(const a of ['E','Q','R','F','閃','跳','S1','S2','S3']){
  const v=k[a];let c=0;
  if(/^[a-z]$/.test(v))c=v.toUpperCase().charCodeAt(0);else if(/^[0-9]$/.test(v))c=v.charCodeAt(0);
  else c={' ':32,shift:16,tab:9,capslock:20}[v]||DRILL_VK_OEM[v]||0;
  if(c)out.push(a+'='+c);else skip.push(DRILL_ACT_NAME[a]+' '+drillKeyLabel(v));
 }
 return {line:'# 鍵位：'+out.join(','),skip,custom:Object.keys(drillPrefs().keys||{}).length>0};
}
renderInv();renderAcctBar();loadPlan();route();
