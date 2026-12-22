/* F² | Live scientific illustrations
   Registration coordinates use a 768 × 512 view of the original 1536 × 1024 art.
   Times are normalized narrative cues. No measured trajectories, rates or
   signal maps are encoded. The underlying WebPs are kept unchanged. */
const F2DirectionArt = (() => {
 'use strict';
 const W=768,H=512,PI=Math.PI,TAU=2*PI,{sin,cos,pow,sqrt,abs,min,max}=Math;
 const clamp=x=>max(0,min(1,x)),frac=x=>x-Math.floor(x),mix=(a,b,t)=>a+(b-a)*t;
 function ease(t){t=clamp(t);return t*t*(3-2*t)}
 const smooth=(t,a,b)=>ease((t-a)/(b-a));
 const gate=(t,a,b,r=.15)=>smooth(t,a,a+r)*smooth(t,b,b-r);
 const bell=(x,w)=>Math.exp(-x*x/(w*w));
 function hash(n){return frac(sin(n*73.851+129.89)*632.164)}
 const warm='#ffb51b',ice='#59edff',snow='#ffffff',rose='#ff6347';
 function canvas(w,h){
  const node=document.createElement('canvas');node.width=w;node.height=h;
  return node;
 }
 function create(id,node,original){
  const c=node.getContext('2d');
  let scale=1;
  function resize(){
   const width=max(440,min(1536,Math.round(node.offsetWidth*min(2.5,max(1.6,window.devicePixelRatio))/3)*3));
   if(node.width!==width){node.width=width;node.height=width*2/3}
   scale=width/W;
  }
  resize();
  const sprites=new Map();
  function spot(x,y,r,col,a=1,ry=r,tilt=0){
   if(a<.003||r<=0||ry<=0)return;
   if(!sprites.has(col)){
    const cv=canvas(128,128),ct=cv.getContext('2d'),g=ct.createRadialGradient(64,64,1,64,64,64);
    g.addColorStop(0,col);g.addColorStop(.28,col+'bc');g.addColorStop(.62,col+'42');g.addColorStop(1,col+'00');
    ct.fillStyle=g;ct.fillRect(0,0,128,128);sprites.set(col,cv);
   }
   c.save();c.globalAlpha*=clamp(a);c.translate(x,y);if(tilt)c.rotate(tilt);
   c.drawImage(sprites.get(col),-r,-ry,r*2,ry*2);c.restore();
  }
  function oval(x,y,r,h,col,a=1,angle=0){
   if(a<.003||r<=0||h<=0)return;
   c.save();c.globalAlpha*=clamp(a);c.beginPath();c.ellipse(x,y,r,h,angle,0,TAU);c.fillStyle=col;c.fill();c.restore();
  }
  function line(coords,color,width,a,blur=0){
   if(a<.004||coords.length<2)return;
   c.save();c.strokeStyle=color;c.lineWidth=width;c.globalAlpha*=clamp(a);
   if(blur){c.shadowColor=color;c.shadowBlur=blur*scale}
   c.beginPath();coords.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.restore();
  }
  function glint(x,y,r,a,col=warm){
   if(a<.01)return;
   spot(x,y,2.65*r,col,.85*a);spot(x,y,r*1.2,snow,.94*a);
   spot(x,y,2*r,snow,.82*a,.13*r,-.22);spot(x,y,.13*r,snow,.78*a,1.5*r,-.22);
  }
  // Draw an illuminated segment along an author-registered curve in canvas units.
  function streak(path,length,t,alpha,col=ice,width=2,tail=.25){
   if(alpha<.003)return;
   const dash=tail*length;
   c.save();c.setLineDash([dash,2*length]);c.lineDashOffset=dash-t*length;
   c.strokeStyle=col;c.lineWidth=width*3;c.globalAlpha*=clamp(alpha*.45);c.stroke(path);
   c.strokeStyle=snow;c.lineWidth=width;c.globalAlpha=clamp(.93*alpha);
   c.shadowColor=col;c.shadowBlur=6*scale;c.stroke(path);c.restore();
  }
  function waterSprite(){
   const cv=canvas(48,48),k=cv.getContext('2d'),g=k.createRadialGradient(18,15,1,23,23,21);
   for(const [n,v]of [[0,'#ffffff'],[.28,'#d3f7ff'],[.6,'#63bedbb0'],[.85,'#3386afc0'],[1,'#c7f5ff']])g.addColorStop(n,v);
   k.fillStyle=g;k.beginPath();k.arc(24,24,21,0,TAU);k.fill();k.strokeStyle='#ffffffd0';k.lineWidth=1.7;k.stroke();
   k.fillStyle=snow;k.beginPath();k.ellipse(16,13,6,3,-.5,0,TAU);k.fill();return cv
  }
  const water=waterSprite();
  function drop(x,y,r,alpha){
   if(alpha<=.01)return;
   c.save();c.globalAlpha*=clamp(alpha);c.drawImage(water,x-r,y-r,r*2,r*2);c.restore();
  }
  // A soft matte isolates an individual subject on an already clear patch of liquid.
  // Rigid-body translations only. Never stretch or move the anatomical background.
  function lift(x,y,rx,ry,base,inside=.85,tilt=0){
   const cut=canvas(rx*4,ry*4),ct=cut.getContext('2d');
   ct.drawImage(original,(x-rx)*2,(y-ry)*2,rx*4,ry*4,0,0,rx*4,ry*4);
   ct.globalCompositeOperation='destination-in';ct.translate(rx*2,ry*2);ct.scale(rx*2,ry*2);
   let mask=ct.createRadialGradient(0,0,0,0,0,1);
   mask.addColorStop(0,'#fff');mask.addColorStop(inside,'#fff');mask.addColorStop(1,'#fff0');
   ct.fillStyle=mask;ct.fillRect(-1,-1,2,2);
   return (dx,dy,angle=0,opacity=1)=>{
    if(opacity<.01)return;
    c.save();c.globalAlpha*=clamp(opacity);c.translate(x,y);c.rotate(tilt);c.scale(rx*1.28,ry*1.28);
    const m=c.createRadialGradient(0,0,0,0,0,1);
    m.addColorStop(0,base);m.addColorStop(inside*.88,base);m.addColorStop(1,base+'00');
    c.fillStyle=m;c.fillRect(-1,-1,2,2);c.restore();
    c.save();c.globalAlpha*=clamp(opacity);c.translate(x+dx,y+dy);c.rotate(angle);
    c.drawImage(cut,-rx,-ry,rx*2,ry*2);c.restore();
   };
  }
  const paths=list=>list.map(([s,l])=>[new Path2D(s),l]);
  function brain(){
   const micelle=lift(283,199,48,45,'#ccdeef',.86);
   const tips=[[359,167],[372,146],[388,104],[420,70],[459,54],[500,37],[533,43],[556,28],[578,13],[603,33],[628,43],[649,37],[656,58],[707,71],[710,100],[728,118],[726,154],[738,174],[731,219],[720,261],[677,295],[652,319],[605,328],[561,294],[517,318],[489,302],[448,316],[381,299],[359,225]];
   const brainOutline=new Path2D('M20 178 Q17 145 55 124 Q81 26 190 18 Q234 8 269 44 Q320 30 345 89 Q358 116 342 145 L276 139 Q232 190 147 191 Q110 194 76 181 Q39 199 20 178Z');
   const brush=paths([['M292 377Q312 361 316 318L329 290',105],['M365 376Q395 365 390 326L415 314',85],['M428 390C433 364 460 355 464 310',93],['M471 393Q485 363 507 324',86],['M523 387Q547 348 553 317',84],['M575 401Q587 355 605 329',85],['M627 392Q650 376 659 318',87]]);
   return t=>{
    const u=t/3,wa=gate(t,-.1,1.36,.32),wb=gate(t,.86,2.25,.27),wc=gate(t,1.86,3,.27);
    micelle(14*sin(u*TAU)-10*sin(u*TAU*2),-21+40*smooth(t,.03,1.42)-40*smooth(t,2.15,3)+2.1*sin(4*TAU*u),.28*sin(TAU*u));
    tips.forEach(([x,y],i)=>{
     const front=bell((i/29)-(t*1.06-.04),.105);
     glint(x,y,10,.12+wa*(.24+.69*front)+wb*(y>290?.67:.03));
    });
    if(wb>.02){
     brush.forEach(([path,l],i)=>{
      const u=frac(t*1.08-.074*i);streak(path,l,u*1.28,wb*gate(u,0,1),ice,2,.43);
     });
     spot(495,328,176,'#67f0d0',wb*.36,26,.04);
     [[386,299],[448,315],[489,303],[514,316],[561,294],[606,328],[651,318]].forEach(([x,y],i)=>{
      const p=frac(t*1.25-i*.09);
      spot(x,y,22+8*p,warm,wb*(1-p)*.88);glint(x,y,9,wb*(1-p));
     });
    }
    // Broad organ-level highlight only. No fabricated spatial intensity map.
    if(wc>.01){
     c.save();c.clip(brainOutline);
     const a=wc*(.69+.14*sin((t-2)*8));
     spot(175,104,187,'#ff7d52',a*.79,111,-.38);
     spot(205,81,145,'#ffc757',a*.49,60,-.38);
     c.restore();
    }
   };
  }
  function spray(){
   const curves=paths([['M200 290C250 297 264 314 292 319C350 351 352 307 425 335S538 401 660 352Q735 319 785 332',630],['M244 300Q300 322 364 314C423 296 470 367 556 362Q600 366 730 321',524],['M304 310C420 293 457 334 563 276',282]]);
   const film=new Path2D('M194 287Q298 290 392 296Q540 304 565 243C648 293 682 258 783 322L782 332C674 303 596 438 426 337C373 312 333 355 283 320Z');
   return t=>{
    const mist=.23+.77*(1-smooth(t,.83,1.41)+smooth(t,2.8,3)),gel=gate(t,.68,2.38,.34),shield=gate(t,1.74,3,.28);
    // The fan starts at the lumen. Each droplet decelerates and falls to its
    // own point on the exposed lower surface, then flattens and coalesces.
    for(let i=0;i<205;i++){
     const v=hash(i+51),depth=hash(i+144),endX=224+v*317;
     const endY=286+sin(v*5)*10+depth*22-(v>.85?20*(v-.85)/.15:0);
     const p=frac(t*(2+Math.floor(hash(i+7)*3)/3)+hash(i+91));
     const m=min(1,p/.85),r=(1.21+depth**3*4.1)*(.41+.59*m);
     const x=mix(149,endX,1-pow(1-m,1.17)),y=mix(121,endY,.54*m+.46*m*m)+sin(m*PI)*(depth-.65)*56;
     if(m<1){
      const a=mist*min(1,p*24)*(.5+.49*depth);
      if(depth>.66)line([[x-4*m,y-3*m],[x,y]],'#a0ecff',r*.72,a*.65);
      drop(x,y,r,a);
     }else if(depth>.5){
      const u=(p-.85)/.15;
      oval(endX,endY,1+u*14,r*.56,'#d9fbff',mist*(1-u),.05);
     }
    }
    const a=smooth(t,.6,1.82);
    c.save();c.clip(film);
    const gradient=c.createLinearGradient(165,310,296+600*a,310);
    gradient.addColorStop(0,'#55d9f500');gradient.addColorStop(.36,'#42c8ed');gradient.addColorStop(.74,'#75dff9');gradient.addColorStop(1,'#75dff900');
    c.fillStyle=gradient;c.globalAlpha=.4*max(gel,shield);c.fillRect(165,216,618,180);
    for(let i=0;i<85;i++){
     const x=215+hash(i+3)*535,y=273+hash(i+34)*102;
     const power=gate(t,.7+hash(i)*.76,2.88,.32);
     drop(x,y,1+hash(i+57)*2.6,power*.55);
    }
    c.restore();
    curves.forEach(([q,l],i)=>streak(q,l,((t+.16*(2-i))%1)*1.38,max(gel,.9*shield)*gate(frac(t+.16*(2-i)),0,1,.07),ice,i===0?2.9:1.7,.37));
    if(shield>.01){
     c.save();c.globalAlpha=.8*shield;c.lineWidth=2.8;c.strokeStyle='#bfffff';c.shadowColor='#0281b4';c.shadowBlur=10;c.stroke(curves[0][0]);c.restore();
     spot(541,350,162,'#affbff',shield*.55,24);
    }
   };
  }
  function radiation(){
   const pairs=[[47,108],[102,53],[181,49],[254,28],[352,56],[418,106],[442,245],[405,323],[291,409],[182,379],[61,333],[37,246],[19,169],[522,128],[651,97],[733,171],[734,245],[704,369],[518,413]];
   const organics=[[212,152],[260,160],[292,207],[249,242],[199,223],[242,289],[586,280]];
   function fragment(x,y,r,a,turn){
    spot(x,y,r*2.25,rose,a*.61);c.save();c.translate(x,y);c.rotate(turn);c.globalAlpha=a;
    const points=Array.from({length:8},(_,i)=>[r*(.74+hash(i)*.49)*cos(i*PI/4),r*(.74+hash(4+i)*.41)*sin(i*PI/4)]);
    points.forEach(([px,py],i)=>{
     c.fillStyle=['#e84c37','#ff8a73','#ffc2a1','#ff7650','#e3423a','#bb3442','#ed524b','#ff9a7a'][i];
     c.beginPath();c.moveTo(-r*.2,-r*.17);c.lineTo(px,py);c.lineTo(...points[(i+1)%8]);c.closePath();c.fill()
    });c.restore();
   }
   return t=>{
    const ends=gate(t,-.08,1.19,.28),xrt=gate(t,.91,2.01,.23),drug=gate(t,1.63,3,.24);
    pairs.forEach(([x,y],i)=>{
     const a=ends*bell((x/768)-t,.15)+ends*.18+xrt*(i>12?.8:.16);
     glint(x,y,11,a);if(a>.23){spot(x,y,22,warm,.38*a)}
    });
    organics.forEach(([x,y],i)=>spot(x,y,25,rose,(.38+.22*sin(t*7+i))*(ends*.66+drug)));
    if(xrt>.01){
     // A small parallel field marks exposure, never a direct path from beam to drug.
     c.save();c.translate(555,263);c.rotate(.47);
     const shade=c.createLinearGradient(0,-365,0,130);
     for (const [n,color] of [[0,'#fffdff08'],[.48,'#faf1ffbf'],[.75,'#f9e4ff78'],[1,'#fde9ff00']])shade.addColorStop(n,color);
     c.globalAlpha=.60*xrt;c.fillStyle=shade;c.fillRect(-108,-405,216,539);
     for(let i=0;i<11;i++){
      const x=(i-5)*21,y=-388+frac(t*2+hash(i))*496;
      c.fillStyle=shade;c.fillRect(x,-405,2,539);spot(x,y,2.5,snow,xrt*.85,75)
     }
     c.restore();spot(543,255,141,'#c9baff',xrt*.48);
     for(const [x,y] of pairs.slice(13)){
      const r=3+2*sin((t-1.12)*5);
      glint(x-r,y-1,6,xrt);glint(x+r,y+2,6,xrt)
     }
    }
    if(drug>.01){
     for(let i=0;i<8;i++){
      const f=frac(t*.97+hash(i+41)),p=gate(f,0,1,.23);
      const x=572+175*f,y=275+(hash(i+77)-.3)*107*f+16*sin(f*6.1+i)+8*f;
      fragment(x,y,(3+hash(i)*6.4)*(.7+.45*f),drug*p,2*f+i*.8);
     }
     spot(677,307,23,'#ff743b',drug*.6);spot(709,333,16,rose,drug*.61);
    }
   };
  }
  function networks(){
   // Highlight the existing framework. Follow distinct branches of the COP
   // and the actual projected openings in the COF, not an idealized lattice.
   const disorder=paths([
    ['M24 147L47 122L58 118L76 123L93 108L102 123L117 127L103 153L111 176L90 187L82 209L60 217',224],
    ['M329 105L308 121L295 138L282 127L261 120L245 124L234 110L208 84L190 87L180 101L168 88L181 68',226],
    ['M349 193L322 201L300 211L280 222L258 209L228 210L201 218L190 235L176 248L151 262',222],
    ['M25 387L52 380L74 378L90 387L110 389L125 367L145 359L162 364L178 374L205 362L224 338L239 321',246],
    ['M341 320L318 307L302 298L277 288L253 270L235 256L214 251L197 266L188 287L165 306L141 308',237]]);
   const openings=[
    [526,115],[576,102],[625,116],[676,128],[729,148],
    [427,149],[476,133],[525,146],[576,131],[626,146],[684,164],
    [423,184],[473,165],[526,183],[578,165],[633,184],[686,203],
    [422,231],[475,205],[525,227],[578,204],[635,227],[685,246],
    [422,274],[473,248],[524,270],[578,249],[635,269],[685,293],
    [422,315],[474,290],[524,313],[578,292],[635,315],
    [475,334],[526,356],[580,338]];
   function ring(x,y,r,rot,tilt,a){
    c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=a;
    const coords=Array.from({length:7},(_,i)=>[r*cos(i*PI/3),r*sin(i*PI/3)*tilt]);
    line(coords,'#cd7b24',1.6,.98,1.5);
    coords.slice(0,6).forEach(([x,y])=>{
     oval(x,y,2.9,2.8,'#cf7026');oval(x-.7,y-.85,1.65,1.35,'#ffe09b')
    });c.restore();
   }
   return t=>{
    const a=gate(t,-.09,1.12,.24),b=gate(t,.79,2.22,.28),d=gate(t,1.76,3,.24);
    if(a>.01)disorder.forEach(([p,l],i)=>{
     const q=smooth(t,.02+i*.04,.71+i*.05);
     streak(p,l,q,a,'#63f9ff',2.4,.52);
     const [x,y]=[[60,217],[181,68],[151,262],[239,321],[141,308]][i];
     if(q>.75)glint(x,y,10,a*smooth(q,.75,1),ice)
    });
    if(b>.01){
     const sites=[[463,83],[675,77],[721,359],[453,425]];
     sites.forEach(([x,y],i)=>glint(x,y,15,b*(.6+.32*cos(t*6+i))));
     for(const [i,x,y,r] of [[1,419,73,15],[2,532,425,19],[3,728,89,11],[4,414,374,13]]){
      const delta=t*2.6+i*1.87;
      ring(x+22*sin(delta),y+14*cos(delta),r,.5*sin(delta),.62+.23*cos(delta*1.12),b*.94)
     }
    }
    if(d>.02){
     openings.forEach(([x,y])=>{
      const u=(y-92)/279+.13*(x-574)/310;
      const k=d*bell(u-(t-1.95)*1.32,.235);
      spot(x,y,30,'#00c5f4',.92*k,16);
      spot(x,y,21,'#c6ffff',.96*k,9.5);
      spot(x,y-11,18,'#64f1ff',k*.74,3);
     });
    }
   }
  }
  function membrane(){
   const fixed=[[242,184],[295,161],[320,189],[331,145],[376,130],[448,116],[561,80],[586,139],[614,111],[314,355],[334,365],[379,347],[422,295],[428,358],[472,332],[538,408],[594,328],[637,296]];
   const sites=[[160,288],[184,279],[219,286],[245,289],[280,289],[310,260],[331,248],[354,253],[377,256],[394,252],[412,231],[442,208],[472,208],[487,212],[505,229],[517,240],[539,252],[557,249],[566,240],[586,229],[614,214],[637,205],[665,204],[697,200]];
   const wave=new Path2D('M158 289C213 259 254 327 302 269S363 295 414 229S508 265 549 249S591 192 700 201');
   const ion=lift(61,241,49,47,'#b4daf2',.86);
   return t=>{
    const anchor=gate(t,-.14,1.16,.22),rel=gate(t,.8,2.23,.25),ex=gate(t,1.85,3,.28);
    fixed.forEach(([x,y],i)=>glint(x,y,11,anchor*(.25+.74*bell((x-193)/474-t,.16))));
    const speed=t*1.64;
    if(rel>.015){
     streak(wave,610,frac(speed)*1.11,rel,ice,2.8,.24);
     const base=frac(speed)*23.98;
     for(let i=0;i<sites.length;i++){
      const [x,y]=sites[i],q=bell(i-base,1.32);
      spot(x,y,19,ice,rel*(.22+q*.77));spot(x,y,8,snow,rel*q);
     }
     const [x,y]=sites[Math.floor(base)];
     const a=rel*gate(frac(speed),0,1,.11);
     c.save();c.globalAlpha=a;oval(x,y,16,16,'#054d63',.92);
     c.beginPath();c.arc(x,y,16,0,TAU);c.lineWidth=1.5;c.strokeStyle='#deffff';c.stroke();
     c.fillStyle=snow;c.font='bold 17px Arial,sans-serif';c.textAlign='center';c.fillText('H⁺',x,y+5.5);c.restore();
    }
    // The hydrated ion approaches the left boundary and stays outside.
    const dx=40*smooth(t,1.93,2.43)-44*smooth(t,2.43,2.91),dy=-7*sin((t-1.92)*6.28);
    ion(dx,dy,.14*sin(t*6),ex);
    if(ex>.01){
     spot(151,239,13,'#d6ffff',ex*.95,148);
     spot(98,147,68,'#b495ff',ex*.3);spot(110,350,68,'#b495ff',ex*.3);
     spot(145,240,24,'#b795ff',bell(t-2.4,.17),56);
    }
   }
  }
  // Feather the overlay in clear fluid without disturbing the remaining art.
  function fluidPatch(xEnd,y0,y1,fadeAt,colors){
   const cv=canvas(xEnd*2,(y1-y0)*2),ctx=cv.getContext('2d');
   const g=ctx.createLinearGradient(0,0,0,cv.height);
   for(const [p,col] of colors)g.addColorStop(p,col);
   ctx.fillStyle=g;ctx.fillRect(0,0,cv.width,cv.height);
   const a=ctx.createLinearGradient(2*fadeAt,0,cv.width,0);
   a.addColorStop(0,'#fff');a.addColorStop(1,'#fff0');
   ctx.globalCompositeOperation='destination-in';ctx.fillStyle=a;
   ctx.fillRect(0,0,cv.width,cv.height);
   return ()=>c.drawImage(cv,0,y0,xEnd,y1-y0)
  }
  function needles(){
   const clear=fluidPatch(706,47,171,568,[[0,'#d9eeff00'],[.4,'#d8edfff9'],[.68,'#cde4f9'],[.93,'#d7edfc'],[1,'#ebf9ff']]);
   const tips=[[56,60,413,31],[155,156,413,31],[251,253,416,31],[339,339,411,31],[422,421,405,30],[503,503,394,31],[605,604,392,30],[690,690,381,30]];
   function glitter(x,y,r,p,a){
    c.save();c.translate(x,y);c.rotate(p);c.globalAlpha*=clamp(a);
    c.beginPath();c.moveTo(0,-r);c.lineTo(r*.85,-r*.37);c.lineTo(r*.71,r*.66);c.lineTo(-r*.73,r);c.lineTo(-r*.82,-r*.18);c.closePath();
    c.fillStyle='#f5ad36';c.strokeStyle='#fff3da';c.lineWidth=1;c.fill();c.stroke();
    oval(-r*.2,-r*.21,r*.53,r*.34,'#fff4c2',.95,-.7);c.restore()
   }
   return t=>{
    const blue=gate(t,-.12,1.18,.28),dissolve=gate(t,.79,3,.24),separate=gate(t,1.89,3,.16);
    const edge=568-659*smooth(t,.86,2.32);
    if(dissolve>.005){
     // The moving boundary is confined to the sucrose backing. The shafts
     // below the contact plane are neither translated nor dissolved.
     c.save();c.globalAlpha=dissolve;
     const path=new Path2D();path.moveTo(785,170);
     for(let y=170;y>=38;y-=2){
      const x=edge+(.2*(170-y))+3*sin(y*.25+t*16)+6*sin(y*.083-t*8);
      path.lineTo(x,y)
     }
     path.lineTo(785,38);path.closePath();c.clip(path);
     clear();
     for(let i=0;i<7;i++){
      const x=635-i*92-32*cos(i+t*4);
      spot(x,133+7*sin(i*3+t*4),110,snow,.37,9,-.32);
      spot(x,166+4*sin(i),80,'#79c5f3',.5,6,-.025)
     }
     c.restore();
     for(let i=0;i<104;i++){
      const u=frac(t*2.6+hash(i)),x=edge+17+u*(40+142*hash(i+78))+sin(i+t*13)*9;
      const y=147-46*hash(i+17)-u*(12+106*hash(i+42))+7*sin(3*u+i);
      const a=gate(u,0,1,.14)*(1-smooth(t,2.27,2.58))*dissolve;
      const r=1.7+hash(i+185)**2*6.8;
      if(i%3===0)glitter(x,y,r*(1-.68*u),u*4+i,a);
      else drop(x,y,r,a*.88);
     }
     for(let i=0;i<55;i++){
      const f=frac(t*1.5+hash(i+8)),x=588-f*587+9*sin(10*f+i);
      if(x<edge-3)continue;
      const y=166-hash(i+83)*61+4*sin(i+f*8);
      drop(x,y,1.5+hash(i+345)*3.6,dissolve*gate(f,0,1,.14)*.74)
     }
     spot(edge+15,149,30,'#fff8cc',.84*dissolve,48,.35);
    }
    tips.forEach(([x,tip,b,r],i)=>{
     const lag=.043*i,p=smooth(t,lag,.72+lag);
     const y=mix(177,b-5,p);
     if(blue>.01){
      spot(x+(tip-x)*p,y,17,'#02baf1',blue*.8,44);
      spot(x+(tip-x)*p,y,6,snow,.99*blue,26);
      if(p>.86)glint(tip,b-1,8,blue*smooth(p,.86,1),ice)
     }
     if(i<6&&dissolve>.01){
      const opacity=dissolve*smooth(x-edge,-12,35);
      oval(x,170,r,4.8,'#3586b6',opacity*.73);
      oval(x,169,r-3,3.3,'#addefd',opacity);
      oval(x-5,168,r*.6,1.25,'#ebfcff',opacity);
     }
     if(separate>.01){
      const a=bell((1-i/7)-(t-2)*1.42,.175)*separate;
      line([[x-r+1,173],[x-r*.55,199],[tip,b-4]],'#a8faff',2.4,a,6);
      line([[x+r-1,173],[x+r*.57,199],[tip,b-4]],'#e1fdff',2.4,a,6);
      glint(x,171,13,a,ice)
     }
    });
   }
  }
  function culture(){
   const rounded=lift(433,55,44,40,'#b7daee',.85,-.49);
   const clear=fluidPatch(400,108,330,372,[[0,'#c8e2f700'],[.26,'#c6e1f5'],[.78,'#afd6f2'],[1,'#d4edfa']]);
   const threads=[];
   // Project a 3D, nearly incompressible elastic bead between parallel plates.
   // The radii satisfy a²c = constant and the lower contact stays on the plate.
   for(let i=0;i<314;i++){
    const h=i*2.39996,y=2*(i+.5)/314-1,s=sqrt(1-y*y);
    threads.push([s*cos(h),y,s*sin(h)])
   }
   function bead(t){
    const p=gate(t,.005,1.04,.17);
    if(p<.001)return;
    const liftAmount=smooth(t,.045,.39)-smooth(t,.53,.965);
    const b=54+39*liftAmount,a=161*sqrt(54/b),cx=183,cy=328-b,dy=2*b-108;
    c.save();c.globalAlpha=p;
    // Water-filled gap behind the rigid top platen.
    clear();
    for(let i=0;i<4;i++)spot(i*95,208+i*21,139,'#e0f6ff',.49,36,-.12);
    spot(cx,328,165,'#206291',.62,11);
    c.save();c.translate(cx,cy);
    const volume=c.createRadialGradient(-a*.24,-b*.42,0,0,0,a);
    volume.addColorStop(0,'#d6f6ff');volume.addColorStop(.65,'#56abe7');volume.addColorStop(1,'#107ec9');
    c.beginPath();c.ellipse(0,0,a,b,0,0,TAU);c.clip();
    c.fillStyle=volume;c.fillRect(-a,-b,a*2,b*2);
    const shade=c.createLinearGradient(0,-b,0,b);
    [[0,'#dcfeff'],[.14,'#70c6fe8c'],[.66,'#2278cb44'],[.94,'#287ac387'],[1,'#d2fbff']].forEach(([k,v])=>shade.addColorStop(k,v));
    c.fillStyle=shade;c.fillRect(-a,-b,a*2,b*2);
    for(const [i,[x,y,z]]of threads.entries()){
     const depth=(z+1)*.5,angle=i*5.72+liftAmount*.075;
     c.beginPath();c.moveTo(x*a,y*b);
     c.bezierCurveTo((x+cos(angle)*.4)*a,(y+sin(angle)*.78)*b,(x+.11)*a,(y-.24)*b,(x+cos(angle+.3)*.84)*a,(y+.72*sin(angle-.9))*b);
     c.lineWidth=.75+depth*.84;
     c.strokeStyle=depth>.5?'#e6fdff':'#027bd9';c.globalAlpha=p*(.14+.48*depth**3);c.stroke();
     oval(x*a,y*b,.6+depth*2,.6+depth*2,snow,.77);
    }
    c.globalAlpha=p;
    for(const n of [.985,.95,.89]){
     c.strokeStyle=n>.96?'#e4fcffba':'#e2faff51';c.lineWidth=n>.96?4:1.8;
     c.beginPath();c.ellipse(0,0,a*n,b*n,0,0,TAU);c.stroke();
    }
    spot(-a*.42,-b*.58,a*.34,snow,.88,b*.128,-.22);
    spot(a*.43,b*.66,a*.36,'#a4e9ff',.85,b*.09,-.18);c.restore();
    c.drawImage(original,0,314,756,124,0,157-dy,378,62);
    spot(cx,219-dy,a*.76,'#e2fbff',.92,7);
    c.restore();
   }
   const arcs=paths([['M508 92C579 76 617 81 678 151',194],['M427 314Q374 196 477 113',267],['M667 182Q744 324 571 379',277]]);
   return t=>{
    bead(t);
    const attach=gate(t,.82,2.16,.31),cool=gate(t,1.74,3,.23);
    const contact=[[427,232,-1.25],[614,104,.56],[636,324,-.62]];
    contact.forEach(([x,y,a],i)=>{
     const p=attach*bell((t-.93)*1.07-.18-i*.31,.27);
     spot(x,y,85,'#ff8271',p*.55,28,a);
     spot(x+9,y-7,40,'#ffd8c6',p*.74,13,a);
    });
    arcs.forEach(([q,l],i)=>streak(q,l,(t-.83-.17*i)*1.52,attach*.86,'#ffbb91',2.35,.38));
    if(cool>.01){
     for(let i=0;i<135;i++){
      const angle=i*TAU/135, u=frac(t*1.4+hash(i+70));
      const r=166+13*u;
      drop(562+r*cos(angle),245+r*sin(angle),1.72+hash(i+256)*2.3,cool*(1-u*.76));
     }
     const s=smooth(t,1.88,2.84);
     rounded(37-74*s+2*cos(t*9),45-63*s,-.31+s*.37,cool);
     spot(487,97,66,'#b6f7ff',cool*.78,18,-.58);
    }
   }
  }
  function vesicles(){
   const binding=paths([['M54 319Q39 279 58 255T83 216Q73 193 88 171',160],['M159 307Q150 270 172 247T180 173',149],
    ['M481 313C460 262 527 269 514 222S518 191 521 169',193],['M652 312C665 283 634 272 647 227Q667 201 633 165',160]]);
   // Protein-sized bodies are visual symbols, with a separate hydration zone
   // at right. Amounts and particle speeds are illustrative only.
   // Reuse the source illustration's protein silhouettes and lighting.
   function protein(x,y,w,h,outline){
    const pic=canvas(w*2,h*2),g=pic.getContext('2d');
    g.scale(2,2);g.translate(-x,-y);g.clip(new Path2D(outline));
    g.drawImage(original,x*2,y*2,w*2,h*2,x,y,w,h);
    return pic;
   }
   const clusters=[
    protein(412,173,58,45,'M414 194Q412 183 422 183L426 177Q437 171 445 179L453 192Q470 191 467 203L463 210Q459 218 447 212L438 215L431 204Q419 205 414 194Z'),
    protein(395,222,51,40,'M397 243L402 231L410 225L422 231Q430 225 439 231L444 241Q441 249 431 248L423 257L408 260L405 253L398 252Z'),
    protein(467,198,38,33,'M468 225L471 216L476 212L481 202L490 201L497 205Q506 213 495 220L489 220L477 230Z')
   ];
   function floating(i,x,y,angle,r,opacity){
    c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=clamp(opacity);c.drawImage(clusters[i%3],-r,-r*.875,r*2,r*1.75);c.restore()
   }
   return t=>{
    const hep=gate(t,-.11,1.23,.27),ads=gate(t,.82,2.21,.28),hydr=gate(t,1.71,3,.27);
    if(hep>.01){
     binding.forEach(([q,l],i)=>streak(q,l,1.28*smooth(t,0,.71),hep,'#72d4ff',2.5,.38));
     [[87,171],[178,156],[525,169],[628,162]].forEach(([x,y],i)=>glint(x,y,15,hep*smooth(t,.26,.63),ice));
     for(const [x,y]of [[135,131],[574,131]]){
      c.save();c.beginPath();c.arc(x,y,69,-PI*.8,PI*1.2);
      c.lineWidth=3;c.strokeStyle='#fff4bd';c.shadowColor='#ffa928';c.shadowBlur=scale*11;c.globalAlpha=hep*smooth(t,.39,.71)*.9;c.stroke();c.restore()
     }
    }
    if(ads>.01)for(let i=0;i<6;i++){
     const s=smooth(t,.88+.068*i,1.54+.061*i);
     const x=174+28*i,y=242+9*i-11*sin(i*3.5);
     floating(i,x+(1-s)*(41+29*sin(i*3))+6*sin(t*9+i)*(1-s),mix(46+hash(i+9)*90,y,s),s*1.28+i,13+hash(i+62)*10,ads);
     spot(x,y+9,27,'#5d7c9e',ads*s*.46,6);
    }
    if(hydr>.01){
     const ridge=x=>268+.00054*(x-616)**2;
     for(let i=0;i<45;i++){
      const x=394+i*8.5,y=ridge(x),phase=t*6+i*.8;
      spot(x,y+5,18,'#91fff6',hydr*(.5+.25*sin(phase)),28,.08);
      drop(x+4*sin(phase),y+6*cos(phase),1.5+hash(i)*3,hydr*.85);
     }
     for(let i=0;i<6;i++){
      const p=clamp((t-1.75-i*.066)/.94);
      const x=435+i*60+(p-.5)*52,y=ridge(x)-23-83*(2*p-1)**2+sin(11*p+i)*6;
      floating(i,x,y,i+p*2.3,13+hash(i+12)*7,hydr*gate(p,0,1,.17));
     }
    }
   }
  }
  const make={'01':brain,'02':spray,'03':radiation,'04':networks,'05':membrane,'06':needles,'07':culture,'08':vesicles};
  const paint=make[id]();
  function draw(t){
   c.setTransform(scale,0,0,scale,0,0);
   c.clearRect(0,0,W,H);c.lineJoin='round';c.lineCap='round';paint(t);
  }
  return {resize,draw};
 }
 return {create};
})();
