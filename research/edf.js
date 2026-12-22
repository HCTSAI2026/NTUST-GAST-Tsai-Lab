/* F² · EDF127. A single view of the mouse brain microvascular interface.
   The evidence view uses the complete 4 × 3 brain panel from Fig. 8b with its original scale.
   The time axis controls the presentation, not transport kinetics. */
const F2EDF=(()=>{
 'use strict';
 const source='figures/brain.jpg', loopTime=18000, filmTime=12000;
 function result(en,base){
  const tr=(z,e)=>en?e:z;
  const txt=(x,y,s,size,anchor='start',color='#102e50',weight=500)=>
   '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+s+'</text>';
  const label=tr('離體小鼠腦組織的 DiR 螢光','DiR fluorescence in excised mouse brains');
  const cols=tr(['背側','腹側','左右半腦'],['Dorsal','Ventral','Split brain']);
  const rows=[tr('對照組','Control'),'F127','ADF127','EDF127'];
  const alt=label+' · '+cols.join(' / ')+' · '+rows.join(' / ');
  return '<svg xmlns="http://www.w3.org/2000/svg" width="768" height="512" viewBox="0 0 768 512" role="img" aria-label="'+alt+'" font-family="Arial, PingFang TC, Noto Sans CJK TC, sans-serif">'+
   txt(30,44,label,en?25:30,'start','#102f51',600)+
   txt(30,82,tr('靜脈注射後 2 小時','2 h after IV injection'),22,'start','#165e71')+
   txt(30,453,'Andrgie et al.',18,'start','#395b77')+
   cols.map((col,i)=>txt(350+i*90,133,col,19,'middle','#254a66')).join('')+
   rows.map((row,i)=>txt(278,198+i*87.2,row,25,'end',i===3?'#164caa':'#153452',i===3?700:500)).join('')+
   '<svg x="305" y="140" width="311.7" height="361" viewBox="657 21 550 637" overflow="hidden"><image href="'+base+source+'" width="1207" height="662" preserveAspectRatio="none"/></svg>'+
   txt(30,482,'2025  ·  Fig. 8b',18,'start','#395b77')+'</svg>';
 }
 function create(host,base){
  const make=k=>document.createElement(k), layer=make('div'), video=make('video'), resultLayer=make('div');
  layer.className='edf-view';resultLayer.className='edf-results';
  video.muted=true;video.defaultMuted=true;video.playsInline=true;
  video.setAttribute('playsinline','');video.setAttribute('aria-hidden','true');
  video.disablePictureInPicture=true;video.preload='none';
  // The location stays in the open part of the frame. Keep it selectable
  // as a text layer in the layout, independent of the evidence and video.
  const locus=make('div');
  locus.className='edf-locus';locus.setAttribute('aria-hidden','true');
  locus.innerHTML='<span lang="zh-Hant">小鼠腦微血管</span><i lang="en">Mouse brain microvessel</i>';
  host.classList.add('edf-field');
  layer.append(video,resultLayer);host.append(layer,locus);
  let lang,loaded=false,failed=false,destroyed=false,wanted=false,phase=-1,at=0,start=0,token=0;
  function seek(sec){
   if(video.readyState>=1&&Math.abs(video.currentTime-sec)>.065){
    try{video.currentTime=sec}catch{}
   }
  }
  function stop(){wanted=false;token++;video.pause()}
  function startFilm(){
   if(wanted||destroyed||failed)return;
   wanted=true;start=performance.now();
   const request=++token;
   const p=video.play();
   if(p)p.catch(()=>{if(request===token&&!destroyed)fallback()});
  }
  function fallback(){
   stop();failed=true;layer.classList.remove('edf-loaded');
  }
  video.onerror=fallback;
  video.onloadedmetadata=()=>seek(Math.min(11.94,at/1000));
  video.onloadeddata=()=>{if(!failed)layer.classList.add('edf-loaded')};
  function draw(t,opt){
   if(destroyed)return;
   const {en,playing,reduced,visible}=opt,k=Math.floor(t);
   at=t*6000;
   if(lang!==en){
    lang=en;resultLayer.innerHTML=result(en,base);
   }
   if(phase!==k){
    phase=k;layer.dataset.step=String(k);
    layer.classList.toggle('edf-show',k===2);
    resultLayer.setAttribute('aria-hidden',String(k!==2));
   }
   layer.classList.toggle('edf-instant',reduced);
   layer.classList.toggle('edf-near',k!==0||(!reduced&&loaded&&!failed&&at>3150));
   if(k===2||!visible||reduced||failed){
    if(wanted)stop();
    return;
   }
   if(!loaded){loaded=true;video.src=base+'art/edf-interface.mp4?v=44';video.preload='auto'}
   if(!playing&&wanted)stop();
   const sec=Math.min(11.94,at/1000);
   if(!wanted||Math.abs(sec-video.currentTime)>.33)seek(sec);
   if(playing&&(!video.ended||sec<11.6))startFilm();
  }
  function advance(ms,dt){
   if(ms>=filmTime||failed||!loaded)return (ms+dt)%loopTime;
   if(video.ended||video.currentTime>=11.99)return filmTime;
   if(video.readyState<2&&performance.now()-start>7500){fallback();return ms+dt}
   if(video.readyState<2||video.seeking)return ms;
   return Math.min(filmTime,Math.round(video.currentTime*1000))
  }
  return {draw,advance,stop,layer,resize(){},destroy(){
   destroyed=true;stop();video.onerror=video.onloadedmetadata=video.onloadeddata=null;
   if(loaded){video.removeAttribute('src');video.load()}
   layer.remove();locus.remove();host.classList.remove('edf-field')
  }};
 }
 return {create,result};
})();