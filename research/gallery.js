'use strict';
const by=id=>document.getElementById(id),put=(id,val)=>by(id).textContent=val
let en=new URLSearchParams(location.search).get('lang')==='en',active=0,here,playing=0,pins=true
const tr=(z,e)=>en?e:z
const entry=()=>studies.find(d=>d.slug===location.hash.slice(1))||studies[3]
const thumb=(d,big=false)=>`<a href="#${d.slug}" aria-current="${here===d}"><img alt="" src="./art/${d.id}-sm.webp?v=${d.id==='01'?42:17}" width="620" height="413"><span>${big?tr(d.title,d.eng):tr(d.short,d.shortEn)}</span>${big?'<small>'+d.journal+' · '+(d.online?'2026 online':d.year)+'</small>':''}</a>`
let edfGuide=null,edfRaf=0,edfLast=0,edfTime=0,edfPlaying=false,edfMode=false
function playLabel(){
 const running=!!playing||edfPlaying,hasFilm=here?.id==='01'&&edfGuide
 put('play',running?tr('暫停','Pause'):hasFilm?(edfMode&&active<2?tr('繼續','Resume'):tr('播放動畫','Play film')):tr('導覽','Play'))
 by('play').setAttribute('aria-pressed',running);document.body.classList.toggle('play',running)
}
function stop(){
 clearInterval(playing);playing=0;edfPlaying=false
 cancelAnimationFrame(edfRaf);edfRaf=edfLast=0;edfGuide?.stop()
 playLabel()
}
function setPins(){
 const hide=here?.id==='01'&&(edfMode||active===2)
 by('hotspots').hidden=!pins||hide;by('switch').hidden=!!hide
 put('switch',pins?tr('隱藏標記','Hide markers'):tr('顯示標記','Show markers'))
 by('switch').setAttribute('aria-pressed',pins)
}
function annotate(k,movie=false){
 active=k;edfMode=movie
 document.querySelectorAll('[data-note]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.note)===k))
 put('explain',here.notes[k][en?3:2])
 const result=here.id==='01'&&k===2
 if(edfGuide){
  edfGuide.layer.hidden=!result&&!movie
  if(!movie){
   edfTime=k*6000
   if(result)edfGuide.draw(2,{en,playing:false,reduced:frozen,visible:true})
  }
  by('art').setAttribute('aria-hidden',String(result||movie))
  put('note',result?tr('論文原圖 8b · 原色階','Fig. 8b · original scale'):movie&&k===1?tr('接觸機制假說','Proposed contact'):tr('小鼠腦部示意 · 非等比例','Mouse brain inset · not to scale'))
  by('expand').setAttribute('aria-label',result?tr('放大腦部影像','Enlarge brain images'):tr('放大示意圖','Enlarge illustration'))
 }
 setPins();playLabel()
}
function tickEDF(now){
 if(!edfPlaying||!edfGuide)return
 if(edfLast)edfTime=edfGuide.advance(edfTime,Math.min(110,now-edfLast))
 edfLast=now
 if(edfTime>=12000){stop();annotate(2);return}
 if(active!==Math.floor(edfTime/6000))annotate(Math.floor(edfTime/6000),true)
 edfGuide.draw(edfTime/6000,{en,playing:true,reduced:false,visible:true})
 edfRaf=requestAnimationFrame(tickEDF)
}
function playEDF(){
 if(edfPlaying){stop();return}
 if(active===2)edfTime=0
 edfPlaying=true;annotate(Math.floor(edfTime/6000),true)
 edfRaf=requestAnimationFrame(tickEDF)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&edfPlaying)stop()})
function render(){
 stop();edfGuide?.destroy();edfGuide=null;edfMode=false;edfTime=0
 const first=!here
 here=entry();const d=here
 if(d.id==='01'&&typeof F2EDF!=='undefined'){
  edfGuide=F2EDF.create(by('photo'),'./')
  by('photo').insertBefore(edfGuide.layer,by('hotspots'))
  if(first&&new URLSearchParams(location.search).get('view')==='brain')active=2
 }
 by('art').removeAttribute('aria-hidden')
 document.documentElement.lang=en?'en':'zh-Hant-TW'
 document.title=tr(d.title,d.eng)+' · F² Lab · NTUST'
 put('kicker',d.label);put('title',tr(d.title,d.eng));put('sub',tr(d.eng,d.title))
 put('text',tr(d.deck.join(''),d.en));put('home',tr('研究室首頁','Lab home'));put('browse',tr('全部圖版','All works'));put('lang',tr('English','繁中'))
 put('note',tr('概念示意，非等比例','Not to scale'))
 by('art').src='./art/'+d.id+'.webp?v='+(d.id==='01'?42:17);by('art').alt=d.id==='01'?tr('左上為小鼠腦血管位置示意，右側為 EDF127 微胞與腦微血管內皮糖萼的放大示意。','Mouse brain inset at upper left. An enlarged view shows an EDF127 micelle and the glycocalyx lining a brain microvessel.'):tr(d.headline,d.line);by('art').classList.remove('enter');void by('art').offsetWidth;by('art').classList.add('enter')
 by('expand').ariaLabel=tr('放大示意圖','Enlarge illustration')
 by('strip').innerHTML=studies.map(d=>thumb(d)).join('')
 by('tabs').innerHTML=d.notes.map((n,i)=>`<button aria-controls="explain" data-note="${i}">${n[en?1:0]}</button>`).join('')
 by('hotspots').innerHTML=d.notes.map((n,i)=>n[4]==null||n[5]==null?'':`<button aria-controls="explain" aria-label="${n[en?1:0]}" class="pin" data-note="${i}" style="left:${n[4]}%;top:${n[5]}%"><i>${i+1}</i></button>`).join('')
 document.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>{stop();annotate(Number(b.dataset.note))})
 annotate(active)
 put('journal',d.journal+'  ·  '+(d.online?'2026 '+tr('線上刊出','online'):d.year))
 put('credit',d.co?tr('共同通訊作者　','Corresponding authors · ')+'Hsieh-Chih Tsai, '+d.co:tr('通訊作者　','Corresponding author · ')+'Hsieh-Chih Tsai')
 put('plate',tr('完整圖版','View plate'));put('original',tr('閱讀論文','Read paper'))
 put('storyline',tr(d.headline,d.line));put('motion',tr('看研究觀察','View findings'))
 by('motion').setAttribute('aria-controls','evidence')
 evidence()
 by('original').href=by('citation').href='https://doi.org/'+d.doi
 put('citation',d.full);put('detail',d.author+' et al. · '+d.journal+' '+d.bib+' ('+d.year+')'+(d.online?' · Online '+d.online:'')+' · DOI '+d.doi)
}
by('switch').onclick=()=>{pins=!pins;setPins()}
by('play').onclick=()=>{if(edfGuide){playEDF();return}if(playing){stop();return}pins=true;setPins();let n=0;annotate(0);playing=setInterval(()=>{if(++n===3){stop();return}annotate(n)},6000);playLabel()}
by('lang').onclick=()=>{const atEvidence=by('evidence').getBoundingClientRect().top<60;en=!en;let u=new URL(location.href);en?u.searchParams.set('lang','en'):u.searchParams.delete('lang');history.replaceState(null,'',u);render();if(atEvidence)by("evidence").scrollIntoView()}
const box=by('box'),body=by('modal-body')
let conductivityOption=2
function chartTemperature(){
 return comparisons[4][conductivityOption][5]?.temperature ?? null
}
function panelText(k){
 const s=here.panels[k][en?3:2]
 if(here.id==='05'&&k===1&&chartTemperature()!==null){
  const at=chartTemperature()+' °C'
  return tr('淡藍色區域標出 '+at+' 時四種膜的質子導電度。圖中三個溫度下，兩種複合膜的導電度均高於純 PBI。原文與 Fig. 6a 的最低溫度標示不一致，因此省略該點。','The blue band marks the four conductivity readings at '+at+'. Both composites conduct protons better than neat PBI at all three temperatures shown. The lowest point is omitted because the text and Fig. 6a disagree on its temperature.')
 }
 if(here.id!=='08'||k!==1)return s
 return s.replace('ExoCarta','<a href="https://www.exocarta.org/" target="_blank" rel="noopener noreferrer"><u>ExoCarta</u></a>')
}
const plateUrl=()=> './figures/'+here.id+(en?'-en':'')+'.webp?v='+(here.id==='01'?42:['05','08'].includes(here.id)?21:20)
function openModal(mode){
 stop();body.classList.remove('zoom');by('magnify').hidden=mode==='all';put('close',tr('關閉','Close'));put('magnify',tr('放大','Zoom in'))
 put('modal-title',mode==='all'?tr('研究代表作','Selected work'):tr(here.title,here.eng))
 if(mode==='brain'){
  put('modal-title',tr('離體腦部影像','Ex vivo brain imaging'))
  body.innerHTML='<div class="edf-figure">'+F2EDF.result(en,'./')+'</div><p class="detail">'+panelText(1)+'</p>'
 }else if(mode==='still'){
  const v=edfGuide.layer.querySelector('video')
  const still=document.createElement('canvas')
  still.className='large';still.width=v.videoWidth;still.height=v.videoHeight
  still.getContext('2d').drawImage(v,0,0)
  body.replaceChildren(still)
 }else if(mode==='all'){
 body.innerHTML='<div id="mosaic">'+studies.map(d=>thumb(d,true)).join('')+'</div>'
 }else if(mode.startsWith('part')){
 let k=Number(mode.slice(-1)),p=here.panels[k];put('modal-title',p[en?1:0])
 body.innerHTML="<div class=\"graphic\">"+plateGraphic(here.id,k,en,'./figures/brain.jpg','mod',here.id==='05'&&k===1?chartTemperature():null)+'</div><p class="detail">'+panelText(k)+'</p>'
 }else{body.innerHTML='<img class="large" src="'+(mode==='art'?'./art/'+here.id+'.webp?v='+(here.id==='01'?42:20):plateUrl())+'" alt="'+(mode==='art'?by('art').alt:tr(here.headline,here.line))+'">'}
 box.showModal();body.scrollTop=body.scrollLeft=0
}
by('close').onclick=()=>box.close()
box.addEventListener('click',e=>{if(e.target.closest('#mosaic a')){box.close();window.scrollTo(0,0)}else if(e.target===box){let r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}})
by('magnify').onclick=()=>{const v=body.classList.toggle('zoom');put('magnify',v?tr('縮小','Zoom out'):tr('放大','Zoom in'))}
by('expand').onclick=()=>openModal(edfGuide&&active===2?'brain':edfMode&&edfGuide?.layer.querySelector('video')?.readyState>=2?'still':'art')
by('plate').onclick=()=>openModal('plate')
by('browse').onclick=()=>openModal('all')
by('strip').addEventListener('click',e=>{if(e.target.closest('a'))window.scrollTo(0,0)})
window.addEventListener('hashchange',()=>{active=0;if(box.open)box.close();render();window.scrollTo(0,0)})
document.addEventListener('keydown',e=>{if(box.open||e.ctrlKey||e.metaKey||e.altKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();if(e.target.closest('#cmpnav')){const list=Array.from(by('cmpnav').children);const k=(list.indexOf(e.target)+(e.key==='ArrowRight'?1:list.length-1))%list.length;compare(k);list[k].focus()}else if(e.target.closest('#tabs')){stop();annotate((active+(e.key==='ArrowRight'?1:2))%3);by('tabs').children[active].focus()}else{location.hash=studies[(studies.indexOf(here)+(e.key==='ArrowRight'?1:7))%8].slug}})
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
let frozen=matchMedia('(prefers-reduced-motion:reduce)').matches
function refreshPause(){
 document.documentElement.dataset.motion=frozen?'off':'on'
 by('pauseMotion').setAttribute('aria-pressed',!frozen)
 put('pauseMotion',frozen?tr('播放動態','Play animation'):tr('暫停動態','Pause animation'))
}
by('pauseMotion').onclick=()=>{frozen=!frozen;refreshPause()}
const toArea=x=>x.scrollIntoView({behavior:frozen?'instant':'smooth',block:'start'})
by('motion').onclick=()=>{stop();toArea(by('evidence'));by('evidence').focus({preventScroll:true})}
by('back').onclick=()=>{toArea(document.body);by('motion').focus({preventScroll:true})}
// Selection windows indicate regions of interest. No normalization or filters are applied to measurements.
const comparisons=[
[['F127','F127','未改質的 F127 以羥基封端，ζ 電位接近零。腦部原圖見最上列。','Unmodified F127 has terminal hydroxyls and a near-neutral zeta potential. Its brain images form the upper row.',[2,59,208,299],[3,62,428,94]],
['ADF127','ADF127','β-丙胺酸引入羧基，微胞表面呈負電。中列可見部分 DiR 訊號。','β-Alanine introduces terminal carboxyl groups. The anionic micelles correspond to the middle row.',[216,59,207,299],[3,158,428,94]],
['EDF127','EDF127','乙二胺引入胺基。最下列的離體腦部可見較強的紅黃螢光，對應原文 Fig. 8e、f 的組織訊號比較。','The ethylenediamine derivative gives stronger brain fluorescence in the bottom row. See Fig. 8e,f for tissue quantification.',[430,59,207,299],[3,254,428,94]]],
[['低溫溶液','Low-temperature sol','微胞在溶液中仍可移動，黏度較低，方便經由細管送到噴頭。','Mobile micelles and low viscosity make delivery through a narrow catheter possible.',[3,3,297,350]],
['體溫成膠','Body-temperature gel','體溫促進微胞堆積。離子作用和氫鍵形成的物理網絡讓凝膠覆蓋傷口。','Body temperature favors micellar packing. Ionic interactions and hydrogen bonds stabilize the physical coating.',[340,3,296,350]],
['創面修復','Tissue repair','在豬模型中，Lys127/HA 組約有 85% 的原始缺損面積癒合。三組為不同處理，百分比不可相加。','About 85% of the original defect area healed in the Lys127/HA group in pigs. Each percentage refers to a separate treatment.',null,[431,76,205,278]]],
[['端基','Chain ends','放大一側鏈端可見，–S–S– 位於胱胺酸殘基內，與微胞疏水核心分開。','The enlarged terminus locates the disulfide within the cystine residue, away from the hydrophobic core.',[252,112,371,152]],
['前 48 小時','First 48 h','照射使雙硫鍵斷裂，微胞間作用減弱，DOX 較容易擴散至周圍溶液。','Irradiation can cleave disulfides, relax the assembly and allow more DOX to diffuse into the surrounding medium.',null,[3,63,298,294]],
['48 小時後','After 48 h','作者提出，後續氧化使部分雙硫鍵再形成，凝膠保有部分結構，DOX 持續釋出。','The authors propose that subsequent oxidation restores some disulfides, supporting sustained DOX release.',null,[339,63,297,294]]],
[['芳香族溶劑','Aromatic','以二氯苯為例，C–H···S 距離約 2.800 Å，堆疊能約 −3.04 eV/晶胞。形成的 USCOF 具有清晰的 (100) 峰。','For dichlorobenzene, DFT gives a C–H···S distance of about 2.800 Å and a stacking energy near −3.04 eV/unit cell. USCOF exhibits a distinct (100) peak.',[328,65,309,291],[3,68,634,130]],
['非芳香族溶劑','Non-aromatic','乙腈中，模型的 C–H···S 距離增至約 2.822 Å，堆疊能約 −2.87 eV/晶胞。同一組單體在實驗中形成 USCOP。','In acetonitrile, the model gives about 2.822 Å and −2.87 eV/unit cell. The same monomers yield USCOP experimentally.',[3,65,309,291],[3,201,634,87]],
['孔隙驗證','Porosity','氮氣吸附測得的 BET 比表面積，二氯苯組為 637.94 m²/g，乙腈組為 16.959 m²/g。這項結果與結構差異相符。','Nitrogen sorption gives BET areas of 637.94 m²/g in the DCB group and 16.959 m²/g in the ACN group, consistent with the structural contrast.',[3,65,634,291]]],
[['50 °C','50 °C','50 °C 時，PBI/COF 約 36、PBI/COP 約 34、Nafion 約 51、純 PBI 約 25 mS/cm。','At 50 °C, conductivity is about 36 mS/cm for PBI/COF, 34 for PBI/COP, 51 for Nafion and 25 for neat PBI.',null,{temperature:50}],
['70 °C','70 °C','70 °C 時，PBI/COF 約 57、PBI/COP 約 46、Nafion 約 62、純 PBI 約 34 mS/cm。','At 70 °C, conductivity is about 57 mS/cm for PBI/COF, 46 for PBI/COP, 62 for Nafion and 34 for neat PBI.',null,{temperature:70}],
['80 °C','80 °C','80 °C 時，PBI/COF 約 83、純 PBI 約 50 mS/cm。PBI/COP 與 Nafion 都約為 80 mS/cm，兩個標記重疊。','At 80 °C, conductivity is about 83 mS/cm for PBI/COF and 50 for neat PBI. The PBI/COP and Nafion markers overlap at about 80 mS/cm.',null,{temperature:80}],
['釩離子穿透','Vanadium crossover','另見 Fig. 6b。在約 1,440 小時，接收側 VO²⁺ 濃度由低到高依次為 PBI/COF、PBI/COP、PBI、Nafion。','In the separate crossover test at about 1,440 h, receiver-side VO²⁺ concentration increased in the order PBI/COF, PBI/COP, PBI, Nafion (Fig. 6b).',[198,65,439,291]]],
[['成形與穿刺','Forming the tips','針體使用甘露醇，兼顧成形潤滑與乾態支撐。穿刺後針體留在組織中，降低植入物位移的風險。','Mannitol supports forming and dry integrity. The tips anchor in tissue after penetration.',[11,155,274,173]],
['背板遇水','Wetting the backing','蔗糖溶出，背板逐漸崩解。在不含果膠酶的水相中，60 分鐘內已有約 82% 的背板質量流失。','Sucrose dissolves as the backing disintegrates. About 82% of backing mass was lost within 60 min without pectinase.',[11,79,299,76],[5,76,630,123]],
['果膠酶作用','With pectinase','果膠酶可分解基材中的果膠，這個試驗條件下量得的背板質量損失超過 90%。','Pectinase degrades pectin in the matrix. Backing mass loss exceeded 90% in the enzyme-containing test.',null,[5,203,630,102]]],
[['GLA','GLA','純明膠微球作為基準，讓研究團隊比較加入 HA 或離胺酸後，儲能與耗能的相對變化。','Gelatin alone provides the reference for assessing HA and lysine effects on storage and dissipation.',[3,64,207,291]],
['G-HA','G-HA','引入 HA 後，儲能模數 G′ 大於損耗模數 G″，且在更寬的頻率範圍內維持穩定的黏彈性。','After HA incorporation, G′ exceeds G″ and the viscoelastic response is stable over a wider frequency range.',[216,64,207,291]],
['G-HA-L','G-HA-L','再引入 L-離胺酸，G′/G″ 在測試範圍內最高。右圖的百分比則來自接枝溫敏層之後的細胞貼附試驗。','With L-lysine, G′/G″ is highest throughout the tested window. The percentages refer separately to cell attachment after coating.',[430,64,207,291]]],
[['只有肝素','Heparin only','肝素可以抓到囊泡，但暴露的表面也容易吸附血漿中的其他蛋白，部分蛋白會跟著 EV 一起被回收。','Heparin recognizes vesicles, but exposed surfaces can adsorb plasma proteins that are then collected with the EVs.',[3,107,314,257]],
['加上 mPEG','Add mPEG','mPEG2000 的水合層減少蛋白靠近表面，肝素鏈仍可與 EV 膜蛋白結合。','The hydrated mPEG2000 layer limits protein contact while heparin remains accessible to EV membrane proteins.',[323,107,314,257]],
['檢體結果','Plasma findings','加入 mPEG 後，粒子／蛋白質比更高，來自 ExoCarta 收錄蛋白的訊號占比也更高，血漿背景蛋白訊號則降低。','With mPEG, the particle-to-protein ratio and the share of signals from proteins listed in ExoCarta rose, while plasma background signals fell.',null,[10,173,620,155]]]
]
function compare(j){
const ii=Number(here.id)-1,o=comparisons[ii][j]
by('cmpnav').querySelectorAll('button').forEach((v,k)=>v.setAttribute('aria-pressed',j===k))
put('insight',o[en?3:2])
document.querySelectorAll('#panels .graphic').forEach((v,i)=>{
  if(here.id==='05'&&i===1){
   conductivityOption=j
   v.innerHTML=plateGraphic(here.id,i,en,'./figures/brain.jpg','ev1',chartTemperature())
   v.closest('figure').querySelector('p').textContent=panelText(i)
   return
  }
  const win=o[4+i];v.querySelector('.hi').innerHTML=win?`<rect x="${win[0]}" y="${win[1]}" width="${win[2]}" height="${win[3]}" rx="6" fill="none" stroke="#1674a2" stroke-width="2.8"/>`:''
})
}
function evidence(){
 let i=Number(here.id)-1
 put('measurement',tr('研究觀察','STUDY FINDINGS')+'     /     '+here.ref)
 put('headline',tr(here.q,here.qe));put('evidence-para',tr(here.evidence,here.evEn))
 by('panels').innerHTML=here.panels.map((o,k)=>`<figure><figcaption><b>${k?'B':'A'}</b>${o[en?1:0]}</figcaption><button class="inspect" aria-label="${tr('放大','Enlarge')} ${o[en?1:0]}" data-panel="${k}"><div class="graphic">${plateGraphic(here.id,k,en,'./figures/brain.jpg','ev'+k).replace('</defs>','</defs>').replace(/<\/svg>$/,'<g class="hi"></g></svg>')}</div></button><p>${panelText(k)}</p></figure>`).join('')
 by('panels').querySelectorAll('.inspect').forEach(btn=>btn.onclick=()=>openModal('part'+btn.dataset.panel))
 by('cmpnav').innerHTML=comparisons[i].map((v,k)=>`<button data-opt="${k}">${v[en?1:0]}</button>`).join('')
 by('cmpnav').querySelectorAll('button').forEach((v,k)=>v.onclick=()=>compare(k))
 compare([2,1,1,0,conductivityOption,0,2,1][i])
 put('compareTitle',tr('對照圖中細節','Compare details'))
 put('back',tr('回到主圖','Illustration'))
 put('navigate',tr('其他研究代表作','Explore all studies'))
 put('grounds',tr('圖版依據','Figure sources')+'   /   '+here.ref+(here.slide?tr('　·　蔡協致專題演講，投影片 ','  ·  H.-C. Tsai, plenary slides ')+here.slide:'')+(i===0?tr('　·　腦部影像節錄自 Andrgie et al. (2025), Fig. 8b，保留原色階。','  ·  Cropped brain images from Andrgie et al. (2025), Fig. 8b, original color scale.'):'')+(i===5?tr('　·　成形潤滑與硬度依研究團隊的設計說明。','  ·  Lubrication and hardness are design considerations supplied by the team.'):''))
 put('dl',tr('下載高清圖版','Download plate'));by('dl').href=plateUrl();by('dl').download='F2-'+here.slug+(en?'-en':'')+'.webp'
 refreshPause()
}

render()
if(new URLSearchParams(location.search).get('view')==='findings'){
  requestAnimationFrame(()=>by('evidence').scrollIntoView({block:'start',behavior:'instant'}))
}
