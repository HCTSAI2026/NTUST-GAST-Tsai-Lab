/* Research directions, F². Cue text follows the corresponding notes in data.js.
   The animation is an illustration. Its timing does not encode a rate. */
const F2Directions = (() => {
 'use strict';
 const cues = {
 '01':[
  ['腦微血管','Brain vessels','左上為小鼠腦血管示意。右側放大腦微血管內壁，金色小球代表 EDF127 微胞帶正電的胺基端。','The inset locates a vessel in the mouse brain. In the close-up of the vessel lining, gold marks the positively charged amine ends of EDF127.'],
  ['接近糖萼','Glycocalyx','青綠色分枝代表內皮糖萼。作者推測，負電糖萼與正電微胞之間的靜電吸引可能有利於腦部累積。','Teal strands represent the endothelial glycocalyx. The authors propose that electrostatic attraction to the positive micelle may favor brain accumulation.'],
  ['腦部實測','Brain imaging','小鼠靜脈注射 2 小時後，EDF127 組的腦部 DiR 螢光約為 F127 或 ADF127 組的 10 倍。螢光強度無法直接換算為血腦屏障穿透率。','In mice, 2 h after IV injection, brain DiR fluorescence in the EDF127 group was about ten times that of either F127 or ADF127. This signal does not measure blood–brain barrier permeability.']],
 '02':[
  ['霧化','Spray','導管將可流動的 Lys127／HA 溶液噴成細小液滴。','The nozzle disperses the fluid Lys127/HA solution into droplets.'],
  ['成膠','Gelation','霧滴在組織表面匯合，隨溫度升高形成凝膠。','Droplets merge on the tissue surface and gel as they warm.'],
  ['隔離創面','Barrier','水膠順著組織起伏鋪展，在兩個創面之間形成屏障。','The hydrated film follows the tissue contours and separates the healing surfaces.']],
 '03':[
  ['鏈端雙硫鍵','Disulfides','成對的金色小球標示 CF127 微胞鏈端的雙硫鍵，紅色代表包載的 DOX。','Gold pairs mark terminal disulfides on the CF127 micelle. Red marks encapsulated DOX.'],
  ['照射響應','Irradiation','CF127／HA 水膠可對照射後產生的活性氧（ROS）作出反應。','The CF127/HA gel responds to reactive oxygen species (ROS) generated after irradiation.'],
  ['局部釋藥','Release','照射促進小紅莓素（DOX）從水膠局部釋放。','Irradiation promotes local release of doxorubicin (DOX) from the gel.']],
 '04':[
  ['快速聚集','Aggregation','左側 COP 的中間體快速聚集，部分結構缺陷因而保留。','On the left, rapid aggregation traps defects in the COP network.'],
  ['溶劑效應','Solvation','芳香族溶劑延緩中間體聚集，為結構重排留出時間。','Aromatic solvents delay aggregation, allowing time for rearrangement.'],
  ['有序堆疊','Stacking','計算顯示，芳香族溶劑使層間堆疊更穩定，有利於右側 COF 的規則孔道形成。','Calculations suggest that aromatic solvents stabilize layer stacking, favoring ordered COF pores on the right.']],
 '05':[
  ['固定酸基','Acid sites','金色的磺酸基固定在 COF 或 COP 骨架上，提供質子傳遞位點。','Sulfonic acid groups anchored to COF or COP provide sites for proton transfer.'],
  ['質子接力','H⁺ transfer','質子沿膜內的氫鍵網絡，在相鄰位點間接力傳遞。','Protons relay between adjacent sites along a hydrogen-bond network.'],
  ['抑制釩穿透','V crossover','孔徑限制與靜電排斥共同降低水合釩離子穿過膜的機會。','Size exclusion and electrostatic repulsion reduce hydrated vanadium ion crossover.']],
 '06':[
  ['針體硬度','Needle','藍色針體中的甘露醇輔助成形，使乾燥後的針尖保持硬度。','Mannitol aids molding and helps the dry needle tips retain their strength.'],
  ['背板溶解','Dissolution','水分滲入琥珀色背板，蔗糖溶出，背板逐漸崩解。','Water enters the amber backing. Sucrose dissolves and the backing breaks apart.'],
  ['針體留置','Separation','背板與針體分離後，載藥針體留在組織內。','The backing separates while the drug-loaded needles remain in the tissue.']],
 '07':[
  ['彈性回復','Elasticity','受測配方中，G-HA-L 的 G′/G″ 最高，相對彈性最強。','G-HA-L had the highest G′/G″ ratio among the formulations tested.'],
  ['細胞貼附','Attachment','細胞在接枝溫敏高分子的微球表面貼附、展開。','Cells attach and spread on the temperature-responsive surface.'],
  ['降溫脫附','Cooling','降溫使表層高分子吸水膨潤，有助於細胞脫附。','On cooling, the surface polymer hydrates and swells, aiding cell detachment.']],
 '08':[
  ['親和捕捉','EV binding','兩種微球表面的肝素鏈都能與細胞外囊泡表面蛋白產生親和作用。','On both beads, heparin chains bind proteins on the extracellular vesicles.'],
  ['蛋白吸附','Adsorption','左側 EA-GMs 僅有 Hep 修飾，血漿蛋白也會非特異性吸附。','On the left, plasma proteins also adsorb nonspecifically to EA-GMs (Hep).'],
  ['水合刷層','PEG layer','右側 NSEA-GMs 同時有 Hep 與 PEG，水合刷層減少背景蛋白吸附。','On the right, the hydrated PEG layer on NSEA-GMs (Hep + PEG) reduces nonspecific adsorption.']]
 };
 const get=(el,s)=>el.querySelector(s);
 let dur=3600;
 let box,pane,media,caption,points,pause,track,details,more,choices,opts,chosen,shown,lang;
 let seq=0, raf=0, clock=0, last=0, cue=-1, scene, paused=false, onscreen=false, active=false, accent;
 let noMotion=false;
 const locale=(zh,en)=>opts.lang==='en'?en:zh;
 const images=new Map();
 const elapsed=()=>Math.floor(clock/dur)%3;
 function load(id) {
  if(!images.has(id)){
   const pic=new Image(1536,1024);
   pic.decoding='async';
   pic.src='./research/art/'+id+'.webp?v='+(id==='01'?42:17);
   pic.onerror=()=>images.delete(id);
   images.set(id,pic);
  }
  return images.get(id);
 }
 function trackAccent(animate=true){
  const sel=get(box,'[aria-pressed=true]');
  if(!sel)return;
  const b=box.getBoundingClientRect(),s=sel.getBoundingClientRect();
  const compact=matchMedia('(max-width:780px)').matches;
  if(!animate)accent.style.transition='none';
  accent.style.height=compact?'3px':Math.round(s.height*.66)+'px';
  accent.style.width=compact?Math.round(s.width)+'px':'3px';
  accent.style.transform='translate3d('+Math.round(compact?s.x-b.x:-15)+'px,'+Math.round(compact?s.bottom-b.y-3:s.top-b.top+.17*s.height)+'px,0)';
  if(!animate){void accent.offsetHeight;accent.style.removeProperty('transition')}
 }
 function updateLabels(){
  if(!opts)return;
  const stopped=paused||noMotion||!scene;
  pause.dataset.play=stopped?'yes':'no';
  pause.hidden=noMotion||!scene;
  const label=stopped?locale('播放研究動畫','Play animation'):locale('暫停研究動畫','Pause animation');
  pause.setAttribute('aria-label',label);pause.title=label;
  track.setAttribute('aria-label',locale('機制示意，點選重點查看','Illustration. Select a focus.'));
  pane.classList.toggle('dm-still',noMotion);
 }
 function draw(){
  if(shown!==chosen)return;
  const phase=elapsed(), progress=clock/dur-phase;
  if(phase!==cue){
   cue=phase;
   if(chosen==='01'){
    const result=phase===2,d=opts.studies[0],href=opts.href(d);
    get(pane,'.dm-note>span').textContent=result?locale('實測','Data'):phase===1?locale('假說','Hypothesis'):locale('示意','Illustration');
    media.href=more.href=result?href.replace('#',(href.includes('?')?'&':'?')+'view=brain#'):href;
    media.setAttribute('aria-label',result?locale('檢視論文離體腦部影像','Inspect ex vivo brain images'):phase===0?locale('小鼠腦部位置示意與 EDF127 微胞，開啟研究代表作','Mouse brain inset and EDF127 micelle. Open the study.'):locale('探索微胞與內皮糖萼','Explore the micelle and glycocalyx'));
    more.textContent=result?locale('放大檢視腦部影像','Inspect brain images'):locale('探索圖中細節','Explore the illustration');
   }
   points.forEach((b,k)=>{b.setAttribute('aria-pressed',String(k===cue));b.style.setProperty('--played',k<cue?'1':'0')});
   [...details.children].forEach((el,i)=>el.setAttribute('aria-hidden',i===phase?'false':'true'));
  }
  points[phase].style.setProperty('--played',noMotion||!scene?'1':progress.toFixed(3));
  scene?.draw(clock/dur,{playing:!!visible(),visible:onscreen&&!document.hidden,reduced:noMotion,en:opts.lang==='en'});
 }
 function run(time){
  raf=0;
  if(!visible())return;
  if(last && time-last<31){raf=requestAnimationFrame(run);return}
  if(last){
   const dt=Math.min(time-last,110);
   clock=scene.advance?scene.advance(clock,dt):(clock+dt)%(3*dur);
  }
  last=time;draw();raf=requestAnimationFrame(run);
 }
 function visible(){return scene&&active&&shown===chosen&&!document.hidden&&onscreen&&!paused&&!noMotion}
 function sync(){
  if(raf)cancelAnimationFrame(raf);
  raf=last=0;
  noMotion=document.documentElement.dataset.motion==='off';
  if(noMotion)stopText();
  updateLabels();
  if(shown!==chosen)return;
  if(noMotion||!scene)clock=(elapsed()+.59)*dur;
  draw(); if(visible())raf=requestAnimationFrame(run);
 }
 function setFocus(k){
  if(!active)return;
  const still = chosen==='01' && k===1 ? .8 : .59;
  clock=(k+(paused||noMotion ? still : .065))*dur;
  sync();
 }
 function play(e){paused=!paused;sync()}
 function directionKeys(e){
  const all=[...e.currentTarget.querySelectorAll('button:not([hidden])')],idx=all.indexOf(e.target);
  if(idx<0||e.altKey||e.ctrlKey||e.metaKey)return;
  const dx=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
  const dy=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;
  const step=dx+dy*(e.currentTarget===box&&matchMedia('(max-width:780px)').matches?2:1);
  const next=e.key==='Home'?0:e.key==='End'?all.length-1:step?(idx+all.length+step)%all.length:-1;
  if(next<0)return;
  e.preventDefault(); all[next].focus({preventScroll:true});all[next].click();
 }
 function init(){
  box=document.getElementById('newTopics');pane=document.getElementById('newView');
  box.parentElement.classList.add('dir-layout');
  pane.removeAttribute('aria-live');
  box.innerHTML=opts.themes.map((_,i)=>'<button type="button" class="newTopic" data-chapter="'+i+'" aria-controls="newView"><span></span><i></i></button>').join('')+'<div aria-hidden="true" class="dm-accent"></div>';
  accent=get(box,'.dm-accent');
  box.querySelectorAll('button').forEach((btn,i)=>{
   btn.onclick=()=>{if(i!==opts.chapter)opts.select(i,0)};
   btn.onpointerenter=()=>load(opts.studies[opts.themes[i].ids[0]].id);
  });
  box.onkeydown=directionKeys;
  pane.innerHTML='<a class="newImg dm-media"></a>'+
   '<div class="dm-controls"><button type="button" class="dm-play"><span></span></button><div class="dm-cues" role="group">'+
   [0,1,2].map(k=>'<button type="button" data-phase="'+k+'"></button>').join('')+'</div></div>'+
   '<div class="dm-copy" aria-live="polite"><a><h3></h3></a></div>'+
   '<div class="dm-note"><span></span><div><p></p><p></p><p></p></div></div>'+
   '<div class="dm-bottom"><div class="newChoices" role="group"><button type="button" data-ex="0"></button><button type="button" data-ex="1"></button></div><a class="newCta"></a></div>';
  media=get(pane,'.dm-media');track=get(pane,'.dm-cues');points=[...track.children];
  caption=get(pane,'.dm-copy a');details=get(pane,'.dm-note div');pause=get(pane,'.dm-play');more=get(pane,'.newCta');choices=get(pane,'.newChoices');
  points.forEach((b,i)=>b.onclick=()=>setFocus(i));pause.onclick=play;
  [...choices.children].forEach((b,k)=>{b.onclick=()=>{if(k!==opts.example)opts.select(opts.chapter,k)};b.onpointerenter=()=>load(opts.studies[opts.themes[opts.chapter].ids[k]].id)});
  track.onkeydown=choices.onkeydown=directionKeys;
  const reflow=()=>{trackAccent(false);if(scene&&shown===chosen){scene.resize();draw()}};
  if('ResizeObserver'in window){const ro=new ResizeObserver(reflow);ro.observe(box);ro.observe(media)}
  else window.addEventListener('resize',reflow);
  if('IntersectionObserver'in window){
    new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;sync()},{rootMargin:'0px'}).observe(media);
    const warm=new IntersectionObserver(([entry])=>{
     if(!entry.isIntersecting)return;
     warm.disconnect();
     if(navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType))return;
     const queue=opts.studies.filter(d=>!images.has(d.id));
     const next=()=>{const item=queue.shift();if(item)load(item.id).decode().catch(()=>{}).finally(next)};
     next();
    },{rootMargin:'280px'});warm.observe(box);
  }else onscreen=true;
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
  document.addEventListener('visibilitychange',sync);
  document.fonts?.ready.then(()=>trackAccent(false));
 }
 function copy(d){
  const group=opts.themes[opts.chapter].ids;
  const line=locale(d.headline,d.line);
  media.href=caption.href=more.href=opts.href(d);
  media.setAttribute('aria-label',locale('探索圖中細節，','Explore the illustration, ')+locale(d.title,d.eng));
  more.textContent=locale('探索圖中細節','Explore the illustration');
  caption.firstElementChild.textContent=line;
  const map=cues[d.id];
  get(pane,'.dm-note>span').textContent=locale('示意','Illustration');
  points.forEach((b,i)=>{
   b.textContent=locale(map[i][0],map[i][1]);
   b.title=details.children[i].textContent=locale(map[i][2],map[i][3]);b.setAttribute('aria-description',b.title);
   b.setAttribute('aria-pressed',String(i===elapsed()));
   details.children[i].setAttribute('aria-hidden',String(i!==elapsed()));
  });
  choices.hidden=group.length<2;
  choices.setAttribute('aria-label',locale('切換案例','Switch case'));
  if(!choices.hidden)[...choices.children].forEach((b,i)=>{
   const entry=opts.studies[group[i]];
   b.textContent=locale(entry.short,entry.shortEn);
   b.setAttribute('aria-pressed',String(i===opts.example));
  });
 }
 function reveal(d,img,ticket){
  if(ticket!==seq)return;
  const frame=document.createElement('div');frame.className='dm-frame';
  const photo=img.cloneNode(false);photo.alt=locale(d.title,d.eng);frame.append(photo);
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');frame.append(canvas);
  const prev=media.lastElementChild;
  for(const el of [...media.children])if(el!==prev)el.remove();
  media.append(frame);
  if(prev&&frame.animate&&document.documentElement.dataset.motion==='on'&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
   const fade=frame.animate([{opacity:0},{opacity:1}],{duration:440,easing:'cubic-bezier(.2,.65,.24,1)'});
   fade.onfinish=fade.oncancel=()=>prev.remove();
  }else prev?.remove();
  scene=null;
  if(d.id==='01'&&typeof F2EDF!=='undefined'){
   canvas.remove();scene=F2EDF.create(frame,'./research/');
  }else if(img.naturalWidth===1536&&img.naturalHeight===1024&&typeof F2DirectionArt!=='undefined'&&canvas.getContext('2d')){
   try{scene=F2DirectionArt.create(d.id,canvas,img)}
   catch(error){canvas.remove();console.warn('F² illustration unavailable',error)}
  }
  active=true;shown=chosen;cue=-1;
  media.removeAttribute('aria-busy');
  get(pane,'.dm-controls').removeAttribute('inert');
  sync();
 }
 // Keep the new copy in the accessible link. Only the outgoing line is a
 // temporary, non-interactive layer, and a new click cancels the last one.
 let outgoing,exitTitle,enterTitle,enterNote;
 function stopText(){
  exitTitle?.cancel();enterTitle?.cancel();enterNote?.cancel();
  outgoing?.remove();
  outgoing=exitTitle=enterTitle=enterNote=null;
 }
 function animateText(previous){
  stopText();
  const h=caption.firstElementChild;
  if(!h.animate||document.documentElement.dataset.motion!=='on'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  if(previous){
   const ghost=document.createElement('h3');
   ghost.className='dm-outgoing';ghost.textContent=previous;
   ghost.setAttribute('aria-hidden','true');
   caption.parentElement.append(ghost);outgoing=ghost;
   exitTitle=ghost.animate([
    {opacity:1,transform:'scale(1)'},{opacity:0,transform:'translateY(-3px) scale(.78)'}
   ],{duration:210,easing:'cubic-bezier(.35,.03,.56,1)',fill:'forwards'});
   exitTitle.onfinish=()=>{ghost.remove();if(outgoing===ghost)outgoing=null};
  }
  enterTitle=h.animate([
   {opacity:0,transform:'translateY(6px) scale(.72)'},
   {opacity:.95,transform:'translateY(1px) scale(.89)',offset:.47},
   {opacity:1,transform:'none'}
  ],{duration:690,delay:previous?160:0,fill:'backwards',easing:'cubic-bezier(.3,.04,.22,1)'});
  enterNote=details.animate([
   {opacity:0,transform:'translateY(4px) scale(.84)'},{opacity:1,transform:'none'}
  ],{duration:620,delay:previous?240:90,fill:'backwards',easing:'cubic-bezier(.3,.04,.22,1)'});
 }
 function render(params){
  opts=params;
  if(!box)init();
  const {chapter,example,themes,studies}=opts,group=themes[chapter].ids,d=studies[group[example]];
  box.setAttribute('aria-label',locale('研究方向','Research directions'));
  box.querySelectorAll('button').forEach((btn,i)=>{
   if(lang!==opts.lang){const t=themes[i];btn.firstElementChild.textContent=locale(t.zh,t.en);btn.lastElementChild.textContent=locale(t.en,t.zh)}
   btn.setAttribute('aria-pressed',String(i===chapter))
  });
  trackAccent(!!chosen&&lang===opts.lang);
  const change=chosen!==d.id;
  if(change){
   scene?.destroy?.();clock=0;cue=-1;active=false;chosen=d.id;scene=null;
   dur=chosen==='01'?6000:3600;
  }
  const previous=caption.firstElementChild.textContent;
  copy(d);
  if(lang&&(change||lang!==opts.lang))animateText(lang===opts.lang?previous:'');
  lang=opts.lang;
  if(!change){
   cue=-1;
   const photo=media.querySelector('.dm-frame:last-child img');if(photo)photo.alt=locale(d.title,d.eng);
   sync();return;
  }
  const ticket=++seq,img=load(d.id);
  media.setAttribute('aria-busy','true');
  get(pane,'.dm-controls').setAttribute('inert','');
  points.forEach(b=>b.style.setProperty('--played','0'));
  if(img.complete&&img.naturalWidth)reveal(d,img,ticket);
  else img.decode().then(()=>reveal(d,img,ticket),()=>{
   if(ticket!==seq)return;
   const fallback=new Image();
   fallback.onload=fallback.onerror=()=>reveal(d,fallback,ticket);
   fallback.src='./research/art/'+d.id+'-sm.webp?v='+(d.id==='01'?42:17);
  });
 }
 return {render};
})();
