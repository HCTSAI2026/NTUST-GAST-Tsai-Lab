'use strict';
// A and B are isolated coordinate systems. All scientific lettering, comparisons and graphs are live vector elements.
function plateGraphic(n,side,en=false,resource='./figures/brain.jpg',key='g',temperature=null){
const d=Number(n),b=side===1,f=(z,e)=>en?e:z;
const navy='#102f51',ink='#254f7b',aqua='#008589',deep='#1158b0',mint='#62bfb8',amber='#a95417',warm='#e5964f',coral='#c2444a',muted='#506b80',pale='#c9dce7',ice='#edf6fa',light='#ffffff',purple='#7954a5';
const font='Arial, Noto Sans CJK TC, PingFang TC, sans-serif',ser='Georgia, Liberation Serif, Noto Serif CJK TC, serif';
const rep=(num,fun)=>Array.from({length:num},(_,i)=>fun(i)).join('');
const fixed=x=>Number(x.toFixed(2)),rad=(r,a)=>[fixed(r*Math.cos(a)),fixed(r*Math.sin(a))];
const text=(x,y,v,s=23,c=navy,a='middle',w=500,fam=font)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" text-anchor="${a}" font-weight="${w}" font-family="${fam}">${v.replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>`;
const T=(x,y,s,size=24,color=navy,weight=600)=>text(x,y,s,size,color,'middle',weight)
const L=(x,y,s,size=21,color=navy,w=500)=>text(x,y,s,size,color,'start',w)
const R=(x,y,s,size=21,color=navy,w=500)=>text(x,y,s,size,color,'end',w)
const line=(x,y,x2,y2,c=pale,w=1.5,attr='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${attr}/>`
const path=(a,c=ink,w=2,fill='none',attr='')=>`<path d="${a}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`
const rect=(x,y,w,h,c,r=0,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" ${attr}/>`
const ellipse=(x,y,r,h,c,s='none',w=1,attr='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}" stroke-width="${w}" ${attr}/>`
const dot=(x,y,r,c,s,w,attr)=>ellipse(x,y,r,r,c,s,w,attr);
const G=(x,y,v,op='',scale=1,deg=0)=>`<g transform="translate(${x} ${y}) rotate(${deg}) scale(${scale})" ${op}>${v}</g>`;
const mov=(name,body,delay=0)=>`<g class="mv ${name}" style="animation-delay:${delay}s">${body}</g>`
const arrow=(x,y,x2,y2,c=ink)=>{let z=Math.atan2(y2-y,x2-x);return line(x,y,x2,y2,c,2.5)+G(x2,y2,path('M-10 -6 L0 0 -10 6',c,2.5),'',1,z*180/Math.PI)}
const gradient=(id,colors,lin=false)=>{const g=lin?'linearGradient':'radialGradient';return `<${g} id="${key}${id}" ${!lin?'cx=".32" cy=".24" r=".78"':'x1="0" y1="0" x2="1" y2="0"'}>${colors.map((x,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${x}"/>`).join('')}</${g}>`}
const url=id=>'url(#'+key+id+')';
let defs=gradient('c',['#a8d6fe','#2365b4','#143e73'])+gradient('o',['#fff6ca','#ffbd56','#b65b16'])+gradient('w',['#ffffff','#b1e5f0','#80b5d7'])+gradient('t',['#e5fffe','#52bfd3','#00778b'])+gradient('p',['#ffe3cf','#ef9884','#c75e58'])+gradient('g',['#fff','#aabfd3','#607c96'])+gradient('blur',['#d0eaf4','#f6fbfd','#d1e8f3'],1)+gradient('line',['#124483','#0e999d'],1)
let art='';
const chip=(x,y,txt,c=deep,sz=20)=>T(x,y,txt,sz,c,600)
const hex=(x,y,r,col,w=2,turn=0,fill='none')=>G(x,y,path('M'+Array.from({length:6},(_,i)=>rad(r,Math.PI*i/3)).join(' L')+'Z',col,w,fill),'',1,turn)
const dash='stroke-dasharray="5 5"',hair='stroke-dasharray="2 6"';

// Topology motifs, directly inspired by ordered vs amorphous network illustrations:
// nodes are connectivity junctions, NOT element-coded atoms; schematic, not atomistic structures.
function topology(x,y,r,cols,rows,disordered=false,stack=1){
 const ncol='#304965',edge=disordered?'#ba8952':'#608d88',nodes=new Map(),edges=new Map();
 const rng=v=>Math.sin(v*12.9898+78.233)*43758.5453%1;
 for(let k=0;k<cols;k++)for(let j=0;j<rows;j++){
  let cx=1.5*r*k,cy=Math.sqrt(3)*r*(j+(k%2)*.5);
  const q=Array.from({length:6},(_,i)=>[cx+r*Math.cos(i*Math.PI/3),cy+r*Math.sin(i*Math.PI/3)]);
  const keys=q.map(([a,b])=>{let k=Math.round(a*100)+','+Math.round(b*100);if(!nodes.has(k)){let n=nodes.size;nodes.set(k,[a+(disordered?r*.38*rng(n+1):0),b+(disordered?r*.38*rng(n+241):0)])}return k});
  for(let i=0;i<6;i++){let a=keys[i],b=keys[(i+1)%6],k=[a,b].sort().join('|');if(!edges.has(k))edges.set(k,[a,b]);}
 }
 let net='',idx=0;
 for(const [a,b] of edges.values()){
  let u=nodes.get(a),v=nodes.get(b); idx++;
  if(disordered&&idx%13===0)continue; // interrupted periodicity is conceptual, not chemical bond cleavage
  net+=line(...u,...v,edge,Math.max(.85,r*.125),'stroke-linecap="round"');
 }
 for(const [a,b] of nodes.values())net+=dot(a,b,Math.max(1.1,r*.18),ncol);
 const w=1.5*r*(cols-1),h=Math.sqrt(3)*r*(rows-.5);
 const plane=`<g transform="translate(${-w/2} ${-h/2})">${net}</g>`;
 if(disordered)return G(x,y,plane);
 let a='';for(let z=stack-1;z>=0;z--)a+=G(0,z*r*2.08,`<g transform="scale(1 .32) skewX(-13)">${plane}</g>`,'opacity="'+(1-z*.105)+'"')
 return G(x,y,a)
}
const isHome=key.startsWith('home'), isFunction=key==='home-function';
const mechanismAsset = name => resource.startsWith('data:image/')?resource:(isHome?'./research/mechanisms/':'./mechanisms/')+name+'.webp?v='+(name==='membrane'?21:20);
const renderImage=(x,y,w,h,src,attr='')=>`<image x="${x}" y="${y}" width="${w}" height="${h}" xlink:href="${src}" preserveAspectRatio="none" ${attr}/>`;
const editorialTitle=(s,ref)=>text(18,29,s,21,navy,'start',650,ser)+R(622,29,ref,12,muted,500)+line(18,41,622,41,'#e0e7eb',1);
function mic(x,y,r,kind='n',payload=false,phase=0){
 let h=dot(0,0,93,'#e0f1fa','none',0,'opacity=".45"');
 h+=rep(30,i=>{
  let a=i*12+phase,len=88+7*Math.sin(i*15);
  let u=(i%2?1:-1)*(5+i%5);
  return G(0,0,path(`M29 0 C46 ${u*2} 49 ${-u*2} 62 0 S78 ${-u} ${len} 0`,i%3===1?'#6abcd2':'#4381b1',2.4)+
   (kind==='ss'?dot(len,0,3.9,url('o'))+dot(len+7,0,3.9,url('o')):dot(len,0,4.6,kind==='a'?url('t'):kind==='n'?url('o'):url('g'))),'',1,a)
 })
 h+=dot(0,0,43,url('c'))+rep(13,i=>G(0,0,path('M-8 -30 C24 -42 44 1 14 12 S-40 40 -30 1 S-5 -18 2 1','#c7e1ff',1.45,'none','opacity=".44"'),'',1-i*.027,i*42))
 if(payload)h+=rep(6,i=>dot(...rad(23,Math.PI*i/3),6,'#ef716c','#ffe6de',1.2))
 return G(x,y,h,'',r/100)
}
const a1=(s,c=deep)=>rect(0,0,640,55,ice)+L(18,36,s,21,c,600)
const frame=(x,y,s,c=muted)=>dot(x,y-7,6,c)+L(x+15,y,s,20,ink)
if(d===1&&!b){
 const A=[['F127','–OH','24 nm','+0.85 ± 2.5','p',ink],['ADF127','–COO⁻','22 nm','−3.98 ± 3.6','a',aqua],['EDF127','–NH₃⁺','21 nm','+9.87 ± 2.9','n',amber]];
 art+=a1(f('微胞端基與 ζ 電位','Micellar termini and ζ potential'))+R(621,36,'10 mg/mL',20,muted)
 art+=rect(428,58,211,302,'#fff7eb')+line(213,77,213,345)+rep(3,i=>{
 let [name,end,nm,mV,k,col]=A[i],x=i*213+107;return T(x,94,name,25,col)+mov('hovering',mic(x,178,74,k),-i*.81)+T(x,271,end,23,col)+T(x,309,nm,20,muted,500)+T(x,343,mV+' mV',21,col)
 })
}
if(d===1&&b){
 art+=a1(f('靜脈注射後 2 小時','2 h after IV injection'))+R(620,36,'Ex vivo  /  Fig. 8b',20,muted)
 // Each ROI retains its original row, pixel range and shared color scale. No color mapping.
 defs+=`<image id="${key}orig" width="1207" height="662" x="0" y="0" xlink:href="${resource}"/>`
 const cut=(x,y,w,h,X,Y,W,H)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${X} ${Y} ${W} ${H}"><use xlink:href="#${key}orig"/></svg>`
 art+=rep(3,i=>{let y=64+96*i;return cut(142,y,288,93,657,[188,342,496][i],475,153)+L(10,y+42,['F127','ADF127','EDF127'][i],24,i===2?amber:navy,650)+L(10,y+72,[f('未改質','Parent'),f('羧基端','Carboxyl'),f('胺基端','Amine')][i],19,muted)})
 art+=cut(433,62,37,289,1134,20,71,635)+T(551,123,f('腦部訊號','Brain DiR'),20,ink)+text(551,196,'≈10×',55,amber,'middle',700,ser)+T(551,235,'EDF127',23,amber)+T(551,270,f('相較於','relative to'),18,muted,400)+T(551,300,'F127 / ADF127',18,ink)
}
if(d===2&&!b){
 art+=rect(0,0,302,356,'#f0f7fd')+rect(338,0,302,356,'#edf8f6')
 art+=T(151,39,f('流動溶液','Mobile sol'),24)+T(489,39,f('原位成膠','Gel in situ'),24)+T(151,76,'4–25 °C',22,deep)+T(489,76,'37 °C',22,aqua)
 const ha='M18 61 C62 134 83 5 143 86 S249 82 273 43 M30 123 Q87 76 131 137 T260 150'
 art+=G(0,90,path(ha,aqua,3.2))+G(341,90,path(ha,aqua,3.2))
 for(const [i,[x,y]] of [[64,147],[194,140],[126,244],[244,233]].entries())art+=mov('hovering',mic(x,y,40,'n',false,i*5),-i*.6)
 for(const [i,[x,y]] of [[417,156],[487,140],[552,161],[449,211],[519,206],[414,259],[486,264],[556,254]].entries())art+=mic(x,y,39,'n',false,i*12)
 art+=G(343,94,path('M32 72 Q8 185 141 139 S263 154 241 78 Q251 2 149 37 T32 72',aqua,2.6)+path('M85 9 Q109 52 80 100 T81 175 M144 2 Q204 72 167 82 T209 177',amber,2.7,'none',dash))
 art+=mov('pulse',arrow(294,181,345,181,deep))+T(151,334,f('微胞分散於 HA 中','Micelles in HA'),21,ink)+T(489,334,f('離子作用與氫鍵','Ionic and H bonds'),21,aqua)
}
if(d===2&&b){
 art+=a1(f('已癒合面積占原始缺損的比例','Healed fraction of the original defect'))+R(619,36,'Fig. 5c',20,muted)
 const vals=[30,75,85]
 art+=rep(3,i=>{
  let x=106+i*214,r=62,y=177,l=2*Math.PI*r,c=[muted,deep,aqua][i]
  return dot(x,y,r,'none','#e4edf5',18)+G(x,y,dot(0,0,r,'none',c,18,`stroke-dasharray="${l*vals[i]/100} ${l}"`),'',1,-90)+text(x,y+10,'≈'+vals[i]+'%',33,navy,'middle',600,ser)+T(x,294,[f('生理食鹽水','Saline'),'Hyalobarrier','Lys127/HA'][i],22,c)+T(x,332,[f('對照組','Control'),f('交聯 HA','Crosslinked HA'),f('噴霧水膠','Sprayable gel')][i],19,muted,400)
 })
}
if(d===3&&!b){
 art+=a1(f('CF127 兩端接枝 L-胱胺酸','L-cystine on both CF127 ends'))
 art+=mov('hovering',mic(126,188,107,'ss',true,3))+path('M195 132 L250 86 H280',ink,1.6)+dot(195,132,5,warm,light,2)
 art+=L(293,96,f('鏈端局部結構','Terminal fragment'),22,ink,650)
 art+=rect(252,112,371,152,'#f4f8fc',12)
 art+=R(474,148,'F127–O–C(=O)–NH–',20,ink,550)+T(489,148,'CH',20,ink,550)+line(489,153,489,171,ink,1.8)+T(489,195,'CH₂',21,ink,500)+line(490,200,490,219,ink,1.8)+line(505,140,538,140,ink,1.8)+L(542,148,'COOH',20,ink)
 art+=rect(447,215,61,38,'#ffe4b4',7)+T(478,242,'S–S',24,amber)+R(341,242,'HOOC–',20,ink)+T(356,242,'CH',20,ink,500)+L(371,242,'–CH₂–',20,ink)+line(421,235,451,235,ink,1.6)+line(356,222,356,199,ink,1.5)+T(356,190,'NH₂',20,ink,500)
 art+=T(126,335,f('載藥微胞','DOX micelle'),22,navy)+frame(272,331,f('雙硫鍵','Disulfide'),warm)+frame(479,331,'DOX',coral)
}
if(d===3&&b){
 art+=a1(f('5 Gy 照射後的釋藥機制','Proposed response to 5 Gy'))+R(617,36,'PBS  /  Fig. 6',20,muted)
 art+=rect(0,65,303,291,'#fff7ef')+rect(337,65,303,291,ice)
 art+=T(151,99,f('初期  ·  前 48 小時','Early  ·  first 48 h'),21,amber)+T(488,99,f('後續  ·  48 小時後','Later  ·  after 48 h'),21,ink)
 art+=mic(81,211,62,'ss',true)+mic(231,211,48,'ss',true)+mic(436,211,58,'ss',true)+mic(548,211,58,'ss',true)
 art+=path('M107 184 Q128 154 138 165 M176 165 Q199 146 206 192',deep,3.4)+dot(138,165,6,url('o'))+dot(176,165,6,url('o'))+path('M156 139 L148 157 159 153 153 178 168 149 158 152 168 139Z',warm,1.5,warm)
 art+=path('M445 200 Q469 142 490 160 T547 192',deep,3.4)+dot(492,161,6,url('o'))+dot(503,163,6,url('o'))
 art+=rep(6,i=>mov('drift',dot(121+12*i,210+15*Math.sin(i),5,'#e3625b',light,1),-i*.48))+mov('drift',dot(489,235,6,coral))+arrow(299,205,339,205)
 art+=T(151,302,f('雙硫鍵斷裂','Disulfide cleavage'),21,amber)+T(151,334,f('初期釋放加快','Initial burst'),20,ink,450)+T(488,302,f('部分鍵結再形成','Partial reformation'),21,deep)+T(488,334,f('持續釋放 DOX','Sustained DOX release'),20,ink,450)
}

if(d===4&&!b){
 const gold='#91683e',teal='#3f7775';
 art+=editorialTitle(f('溶劑調控網絡形成與層間排列','Solvent-directed network assembly'),'TFB + BMT-BDA')
 art+=L(23,68,f('乙腈  ACN','Acetonitrile · ACN'),16,gold,600)+R(617,68,f('二氯苯  DCB','Dichlorobenzene · DCB'),16,teal,600)
 art+=line(320,80,320,300,'#e4eaed',1)
 // Large, clean connectivity motifs, one disordered interconnected network vs stacked periodic sheets.
 art+=topology(157,170,17,7,5,true)+topology(481,112,16,7,3,false,4)
 art+=T(157,276,'USCOP',22,gold,650)+T(481,276,'USCOF',22,teal,650)
 art+=T(157,298,f('無定形・動力學捕捉','Amorphous · kinetic trapping'),13,muted)+T(481,298,f('週期孔道・有序堆疊','Periodic pores · ordered stacking'),13,muted)
 art+=line(18,316,622,316,'#dfe6ea')+L(18,338,f('芳香溶劑有利於層間堆疊與有序化；以原論文模擬為依據。','Aromatic solvents favor stacking and ordering, as supported by the study.'),12,muted)
 art+=L(18,356,f('連接點與線段只表示網絡拓撲，非原子或鍵結。','Network junctions represent topology, not actual atoms or bonds.'),11,muted)
}
if(d===4&&b){
 art+=a1(f('層間堆疊能  ·  eV / 晶胞','Stacking energy  ·  eV / unit cell'))+R(620,36,'DFT  /  Fig. 5c',20,muted)
 // Fig. 5c: y(-3.4)=122 and y(-2.8)=452, labels rounded to 0.01 eV per cell.
 const labels=[f('二甲苯','Xylene'),f('甲苯','Toluene'),f('二氯苯','DCB'),f('乙醇','Ethanol'),f('乙腈','ACN')],vals=[-3.36,-3.35,-3.04,-2.92,-2.87]
 art+=rect(0,69,640,130,ice)+rect(0,201,640,88,'#fcf5ee')
 const xpos=v=>166+(v+3.4)*580
 art+=rep(4,i=>line(166+116*i,70,166+116*i,294,pale,1.5,dash)+T(166+116*i,321,'−'+(3.4-i*.2).toFixed(1),18,muted,500))
 art+=rep(vals.length,i=>{
 let y=91+44*i,x=xpos(vals[i]),c=i<3?deep:amber
 return L(17,y+7,labels[i],21,c,550)+line(157,y,514,y,'#c7dbe4',1,hair)+dot(x,y,7,c,'#fff',1.5)+R(617,y+7,'≈ '+vals[i].toFixed(2).replace('-','−'),21,c,600)
 })
 art+=arrow(328,347,166,347,deep)+L(343,352,f('越負，堆疊越穩定','More negative = more stable'),18,deep)
}
// The charge belongs to the whole ion. Keep it in the same moving group.
function mobileAcids(){
 const violet='#63428c',water='#356684';
 defs+=gradient('oxygen',['#ffdbcf','#d95349','#9f3137'])+gradient('sulfur',['#fff4b5','#efbe37','#a26a0b'])
      +gradient('nitrogen',['#bddaff','#357ccb','#153970'])+gradient('hydrogen',['#fff','#fbfdff','#d7e4ee']);
 defs+='<linearGradient id="'+key+'electrolyte" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e1f3fc"/><stop offset=".77" stop-color="#ecf8ff" stop-opacity=".75"/><stop offset="1" stop-color="#ecf8ff" stop-opacity="0"/></linearGradient>';
 const atom=(x,y,r,id)=>dot(x,y,r,url(id),id==='hydrogen'?'#8099ac':'#ffffff',.42);
 function anion(bisulfate){
  // Projected tetrahedral HSO4- with one O-H, or trigonal planar NO3-.
  const O=bisulfate?[[-6,-9],[10,-3],[-10,4],[4,9]]:[[0,-10],[-8.66,5],[8.66,5]];
  const bond=(a,b,c,d)=>line(a,b,c,d,'#f7fcff',3.1)+line(a,b,c,d,'#6d8297',1.75);
  let model=O.map(([x,y])=>bond(0,0,x,y)).join('');
  if(bisulfate)model+=bond(-10,4,-15.2,9)+atom(-15.2,9,2.7,'hydrogen');
  model+=atom(0,0,bisulfate?5.8:5.3,bisulfate?'sulfur':'nitrogen');
  model+=O.map(([x,y])=>atom(x,y,4.35,'oxygen')).join('');
  return model+dot(13,-12.3,6.4,violet,light,1.05)+path('M9.8 -12.3 H16.2',light,1.85);
 }
 let v=T(119,62,f('小分子酸摻雜','Mobile acid dopants'),16,violet,650)
      +T(119,81,f('H₂SO₄ 或 HNO₃','H₂SO₄ or HNO₃'),13.5,navy,600);
 const surface='M24 91 Q47 87 72 91 T119 91 T166 91 T214 91';
 v+=path(surface+' V167 H24 Z','none',0,url('electrolyte'))+path(surface,'#a4cedf',.9);
 v+=T(119,104,f('電解液','Electrolyte'),11.5,water,550);
 for(const [x,bisulfate,delay] of [[70,true,-2.75],[166,false,-.95]]){
  const model=anion(bisulfate),formula=bisulfate?'HSO₄⁻':'NO₃⁻';
  // Keep the shaft and the tip on one axis, from inside the PBI into the liquid.
  const up='M-1.9 197 V155 H-6.5 L0 143 L6.5 155 H1.9 V197 Z';
  v+=G(x,0,path(up,light,2.4,light)+path(up,'none',0,violet));
  v+=G(x,216,model,'',1.13);
  v+=G(x,126,mov('anion-release',model,delay));
  v+=T(x,256,formula,17.5,violet,700).replace('<text ','<text paint-order="stroke" stroke="white" stroke-width="3.3" stroke-linejoin="round" ');
 }
 return '<g class="acid-release">'+v+T(119,299,f('陰離子由膜內溶出至電解液','Anion leaching into electrolyte'),12,violet,600)+'</g>';
}
if(d===5&&!b){
 const blue='#334e77',teal='#3f7775',gold='#9b753f',slate='#6d8192';
 art+=editorialTitle(isFunction?f('穿越複合膜的質子傳輸','Proton transport through composite membranes'):f('固定酸性位點與質子傳輸','Acid-site immobilization and proton transport'),'Scheme 2')
 const src=mechanismAsset('membrane');
 art+=renderImage(12,75,616,237,src);
 art+=mobileAcids()
 art+=T(318,62,'PBI / sCOF',17,blue,650)+T(525,62,'PBI / sCOP',17,teal,650)
 // Three separated periodic layers; the proton guide runs through their aligned pore centres, normal to the sheets.
 art+=topology(318,79,10.3,7,2,false,3)
 art+=G(525,101,topology(0,0,9.7,6,3,true),'',.86)
 const hcol='#007d8a',phalo='#e7ffff';
 art+=path('M318 70 V127',phalo,5.5)+path('M318 70 V127',hcol,2.2,'none','stroke-dasharray="4 3"')+G(318,127,path('M-4 -6 L0 0 4 -6',hcol,1.8))
 art+=mov('pore-inset',dot(318,71,3.5,hcol,'#fff',1),-.2)
 art+=T(318,140,f('孔道對齊｜垂直穿層','Aligned pores · through layers'),11,blue,650)
 art+=T(525,140,f('無序交聯｜曲折孔隙','Disordered, tortuous network'),11,teal,650)
 // Gold markers in the rendered frameworks are qualitative fixed acid positions, labels are SVG.
 art+=path('M351 192 L377 159 H406',gold,1.3,'none')+dot(351,192,3,'#fff',gold,1.5)+R(405,156,'–SO₃H',13,gold,650);
 art+=path('M532 208 L560 163 H608',gold,1.3,'none')+dot(532,208,3,'#fff',gold,1.5)+R(608,159,'–SO₃H',13,gold,650)
 // H+ transport direction is through the membrane thickness. The aligned COF pore guide is perpendicular
 // to the plane of the sheets. The COP guide bends through the disordered network; no rate comparison implied.
 const route1='M318 163 L318 271',route2='M505 163 L519 185 L496 206 L521 230 L510 249 L521 271';
 for(const [dpath,x,y,dx,dy] of [[route1,318,163,318,271],[route2,505,163,521,271]]){
  art+=path(dpath,'#103c59',6.3,'none','opacity=".72"')+path(dpath,'#e2ffff',2.6,'none','stroke-dasharray="5 3"')
  art+=G(dx,dy,path('M-5 -7 L0 0 5 -7','#dfffff',2.6))
  const particle=dot(x,y,8.4,'#0d6879','#d4ffff',1.2)+dot(x,y,12.2,'none','#d4ffff',1.3,'opacity=".66"')+T(x,y+3.2,'H⁺',8.8,'#fff',700);
  art+=mov(x===318?'pore-through':'cop-through',particle,-.35)
  art+=mov(x===318?'pore-through':'cop-through',particle,-1.70)
 }
 art+=T(286,228,'H⁺',13,'#fff',700)+T(548,237,'H⁺',13,'#fff',700)
 art+=T(318,299,f('孔道方向・H⁺ 穿層','H⁺ through aligned pores'),12,blue,550)
 art+=T(525,299,f('無序孔隙・H⁺ 傳遞','H⁺ through irregular pores'),12,teal,550)
 art+=line(18,316,622,316,'#e1e7ea')
 art+=dot(24,335,5.8,'#63428c')+path('M21 335 H27',light,1.6)+L(35,339,f('游離陰離子','Mobile anion'),12,muted)
 art+=dot(149,335,4,gold)+L(159,339,f('骨架固定磺酸基','Tethered sulfonic acid'),12,muted)
 art+=line(312,335,334,335,'#5f98a3',1.6,'stroke-dasharray="3 3"')+L(342,339,f('H⁺ 穿膜路徑','H⁺ transport path'),12,muted)
 art+=R(622,339,f('結構示意・非等比例','Conceptual · not to scale'),11,slate)
 art+=L(18,358,f('路徑為機制示意，非原子模型；動效不表示傳輸速率。','Conceptual trajectories, not atomistic models or relative transport rates.'),11,muted)
}
if(d===5&&b){
 const blue='#304e78',teal='#4b817f',gold='#a9814c',gray='#87949e';
 const series=[['PBI',[25,34,50],gray],['Nafion',[51,62,80],gold],['PBI/COP',[34,46,80],teal],['PBI/COF',[36,57,83],blue]];
 art+=editorialTitle(f('溫度與質子傳導','Temperature-dependent proton conductivity'),'Fig. 6a')
 art+=L(18,62,'mS cm⁻¹',12,muted,500)
 const temperatures=[50,70,80],X=temperatures.map(t=>57+(t-50)*12.4),Y=v=>294-v*2.10;
 const selected=temperatures.indexOf(temperature),column=selected<0?temperatures.length-1:selected;
 const accent='#12628a';
 for(let i=0;i<6;i++){let val=i*20;art+=line(51,Y(val),438,Y(val),i===0?'#97a7b4':'#e7ecef',i===0?1.2:0.8)+R(42,Y(val)+4,String(val),12,muted)}
 // Draw the selection underneath the traces, using the exact same scales as the points.
 if(selected>=0){
  const x=X[selected],ys=series.map(([,values])=>Y(values[selected]));
  const top=Math.min(...ys)-11,bottom=Math.max(...ys)+11;
  art+=rect(x-11,top,22,bottom-top,'#d6ecf8',10,'fill-opacity=".86"');
  art+=line(x,bottom,x,Y(0),accent,1.2,'stroke-dasharray="3 3"');
 }
 X.forEach((x,i)=>{
  const active=i===selected;
  art+=line(x,Y(0),x,Y(0)+4,active?accent:'#8999a5',1);
  if(active)art+=rect(x-16,299,32,20,accent,5);
  art+=T(x,314,String(temperatures[i]),13,active?light:muted,active?700:600);
 })
 art+=R(438,333,f('溫度 / °C','Temperature / °C'),11,muted)
 function sym(x,y,i,c){
  if(i===1)return G(x,y,path('M0 -4 L4 0 0 4 -4 0Z',c,1.2,'#fff'));
  if(i===2)return rect(x-4,y-4,8,8,'#fff',.8,'stroke="'+c+'" stroke-width="1.6"');
  if(i===3)return dot(x,y,4,c,'#fff',1.1);
  return dot(x,y,3.8,'#fff',c,1.4)
 }
 let chartTrace='';
 // No invented uncertainty intervals; points read approximately from Fig. 6a.
 series.forEach(([name,vals,c],i)=>{
  chartTrace+=path('M'+X.map((x,k)=>x+' '+Y(vals[k])).join(' L'),c,i>=2?2.5:1.8,'none',i===1?'stroke-dasharray="6 4"':'')
  chartTrace+=X.map((x,k)=>`<g><title>${name} · ${temperatures[k]} °C · ≈${vals[k]} mS cm⁻¹</title>${sym(x,Y(vals[k]),i,c)}</g>`).join('')
 })
 // Keep both markers visible at an identical rounded value without moving either point.
 X.forEach((x,k)=>{
  if(series[1][1][k]===series[2][1][k])chartTrace+=G(x,Y(series[1][1][k]),path('M0 -2.4 L2.4 0 0 2.4 -2.4 0Z','none',0,gold));
 })
 art+=selected<0?mov('chart-reveal',chartTrace):chartTrace
 const at=temperatures[column]+' °C';
 art+=line(460,64,460,318,'#e1e7eb',1)+L(477,77,f(at+' 讀值','At '+at),13,selected<0?muted:accent,selected<0?500:700)
 for(const [j,i] of [3,2,1,0].entries()){
  let [name,vals,c]=series[i],y=105+j*53;
  art+=sym(480,y+7,i,c)+L(491,y+8,name,12,c,550)+text(621,y+18,'≈'+vals[column],27,c,'end',500,ser)
  if(j<3)art+=line(477,y+30,622,y+30,'#e4eaee',.9)
 }
 art+=R(622,315,'mS cm⁻¹',11,muted)
 art+=line(18,340,622,340,'#dfe6ea')+L(18,357,f('依 Fig. 6a 讀圖取約值；高溫接近的數值取整。','Approximate readings from Fig. 6a; close endpoint values rounded.'),11,muted)
}
if(d===6&&!b){
 art+=a1(f('果膠 / PVA  ·  兩種添加物','Pectin / PVA  ·  two additives'))
 defs+=gradient('tip',['#3478aa','#bae9fa','#ecfdff','#8cbbd1','#29629b'],true)+gradient('back',['#d08336','#ffda88','#dc8339'],true)
 art+=rect(13,194,270,131,'#f9e4df',5)
 art+=rep(7,i=>path(`M18 ${211+i*17} q20 -13 43 0 t40 0 t43 0 t43 0 t43 0 t45 0`,'#efc0b9',1.8))
 const tip=path('M-27 0 Q-20 29 0 151 Q20 29 27 0Z','#4684af',1.5,url('tip'))+ellipse(0,0,27,7,'#bce2f9','#578fb5',1.5)+rep(9,i=>dot(10*Math.sin(i*8)*(1-i/11),15+i*10,2.8,i%2?amber:deep))
 art+=rep(4,i=>G(48+i*66,159,tip))
 art+=mov('dissolve',rect(13,109,270,44,url('back'),3)+path('M13 109 L42 87 H307 L282 109Z',warm,1.4,'#ffe4ad')+path('M283 109 L307 87 V129 L283 153Z',warm,1.5,'#cc782c'))
 art+=path('M195 131 L306 131 335 103 H354',amber,1.8)+dot(195,131,4.4,amber)
 art+=L(367,110,f('蔗糖背板','Sucrose backing'),24,amber,650)+L(367,147,f('吸水、溶出、崩解','Hydration and loss'),20,ink)
 art+=path('M179 213 H307 L337 230 H354',deep,1.8)+dot(179,213,4.4,deep)
 art+=L(367,237,f('甘露醇針體','Mannitol in tips'),24,deep,650)+L(367,274,f('潤滑成形、維持硬度','Forming and hardness'),20,ink)+L(367,310,f('穿刺後針體留置','Tips remain in tissue'),20,ink)
}
if(d===6&&b){
 art+=a1(f('背板質量損失  ·  %','Backing mass loss  ·  %'))+R(617,36,'60 min',21,muted)
 art+=rep(2,i=>{
 let y=117+i*117,c=i?aqua:deep;return L(21,y,i?f('含果膠酶','With pectinase'):f('無果膠酶','Without pectinase'),22,ink,550)+R(614,y,i?'> 90%':'≈ 82%',29,c,650)+rect(22,y+25,590,27,'#deeaf1',4)+rect(22,y+25,i?531:484,27,c,4)+(i?arrow(556,y+38,587,y+38,aqua):'')
 })
 art+=line(22,311,612,311,pale)+L(21,340,'0',19,muted)+T(317,340,'50',19,muted,450)+R(615,340,'100%',19,muted)
}


function bead(x,y,r,k=0){
 const h=dot(0,0,69,url('w'),'#739ec8',1.2)+rep(13,i=>G(0,0,path('M-61 -13 Q-49 24 -21 -10 T23 -7 T65 9',i%3===1?deep:'#3d83a9',1.4,'none','opacity=".47"'),'',.97,i*27))+
 (k?rep(10,i=>G(0,0,path('M-61 0 C-40 -56 -3 52 15 -5 T63 0',aqua,2,'none','opacity=".63"'),'',.97,15+i*47)):'')+
 (k===2?rep(14,i=>dot(...rad(12+i*3.7,i*8.04),3.9,url('o'))):'')+ellipse(-20,-32,17,7,'#ffffff','none',0,'opacity=".65"')
 return G(x,y,h,'',r/70)
}
if(d===7&&!b){
 art+=a1(f('G′ 儲能  /  G″ 耗能','G′ storage  /  G″ loss'))+R(620,36,f('相對彈性  G′/G″','Elastic ratio  G′/G″'),20,muted)
 art+=rect(428,65,210,292,'#e7f7f4')+line(213,78,213,342)
 art+=rep(3,i=>{
 let x=107+i*213;return T(x,104,['GLA','G-HA','G-HA-L'][i],24,i===2?aqua:navy)+(i===2?mov('soft',bead(x,189,64,i),0):bead(x,189,64,i))+T(x,292,[f('明膠','Gelatin'),f('明膠 + HA','Gelatin + HA'),f('再加 L-離胺酸','Add L-lysine')][i],20,ink,550)+T(x,333,[f('基準配方','Reference'),'G′ > G″',f('G′/G″ 最高','Highest G′/G″')][i],21,i===2?aqua:muted,i===2?700:450)
 })
}
function cell(x,y,free){
 let v=free?dot(0,0,26,url('p'),coral,1.5):path('M-81 13 Q-50 6 -24 -14 Q0 -32 29 -10 T81 14 Q27 -1 -12 6 T-81 13Z','#bf6356',1.5,url('p'))
 return G(x,y,v+ellipse(0,-4,free?12:17,9,'#ab5454','#fbd6c0',1.5)+rep(6,i=>dot(...rad(17,i*1.03),1.5,'#ffe0c3')))
}
if(d===7&&b){
 art+=a1('P(NIPAM-AAc)  /  G-HA-L')+R(620,36,f('細胞貼附率','Attachment'),20,muted)
 art+=rep(3,i=>{
 let x=110+211*i;let h=path('M-94 51 Q0 8 94 51 L94 86 H-94Z',ink,1.2,url('blur'))
 h+=rep(22,j=>{let a=-88+8.4*j,s=29+22*(a/92)**2;return G(a,s,path(i===2?'M0 0q-6 -11 0 -20 t0 -21 t0 -21':'M0 0q-5 -6 0 -12 t0 -10',j%2?aqua:'#6cbabd',3.2),'',1,a*.08)})
 h+=i===2?mov('hovering',cell(0,-77,true)):i===1?cell(0,-2,false):G(0,-13,cell(0,-8,true),'',1.15)
 return G(x,188,h)+T(x,309,['4 h','24 h',f('降溫','Cooling')][i],23,ink)+T(x,343,['≈ 70%','≈ 90%',f('膨潤脫附','Detachment')][i],23,i===2?aqua:deep)
 })
 art+=arrow(418,167,418,101,aqua)
}
const protein=(x,y,s=1,antibody=false)=>G(x,y,antibody?path('M0 16 V0 L-12 -14 M0 0 L12 -14',purple,7):rep(7,i=>dot(...rad(7,i*5),6+2*Math.sin(i),url('g'))),'',s,Math.cos(x)*38)
function EV(x,y,r){
 return G(x,y,dot(0,0,45,'#fff2dc','#ecac65',7)+dot(0,0,39,'none',amber,1.6)+rep(36,i=>G(0,0,dot(46,0,2.5,'#fff0cc','#a7642b',.8)+dot(39,0,2,warm)+line(41,0,44,0,amber,1.1),'',1,10*i))+rep(7,i=>G(0,0,rect(36,-4,17,8,url('t'),3),'',1,20+i*51))+rep(7,i=>dot(...rad(12+i*2,i*4.3),3,warm)),'',r/50)
}
if(d===8&&!b){
 const blue='#334e77',peg='#4b817f',gold='#b38c52',grey='#80909e';
 art+=editorialTitle(isFunction?f('肝素親和捕捉及蛋白排除','Heparin affinity and protein exclusion'):f('親和捕捉與界面抗沾附','Affinity capture and interfacial antifouling'),'Hep / mPEG')
 art+=T(164,64,'Hep-GMs',17,blue,650)+T(475,64,'mPEG2000 / Hep-GMs',17,peg,650)
 const src=mechanismAsset('vesicles'),ix=12,iy=78,iw=616,ih=237;
 const zones=[{x:164,y:146,rx:44,ry:45,cl:'premium-ev-dock',delay:0},{x:473,y:146,rx:44,ry:45,cl:'premium-ev-dock',delay:-.7},{x:67,y:168,rx:15,ry:15,cl:'premium-adsorb',delay:-.8},{x:395,y:170,rx:16,ry:15,cl:'premium-repel',delay:-.5}]
 // Clip independently moving image regions from the high-resolution concept rendering.
 // Each zone is removed from the stationary base so it is never duplicated.
 defs+=`<mask id="${key}evbase" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="368">${rect(0,0,640,368,'white')}${zones.map(z=>ellipse(z.x,z.y,z.rx,z.ry,'black')).join('')}</mask>`
 zones.forEach((z,i)=>defs+=`<clipPath id="${key}evclip${i}" clipPathUnits="userSpaceOnUse">${ellipse(z.x,z.y,z.rx,z.ry,'#fff')}</clipPath>`)
 art+=renderImage(ix,iy,iw,ih,src,`mask="url(#${key}evbase)"`)
 zones.forEach((z,i)=>art+=mov(z.cl,`<g clip-path="url(#${key}evclip${i})">${renderImage(ix,iy,iw,ih,src)}</g>`,z.delay))
 // Heparin affinity is non-covalent and dashed, not depicted as a covalent attachment.
 for(const [i,shift] of [0,309].entries()){
  art+=mov('premium-affinity',path(`M${131+shift} 186 L${138+shift} 174 M${187+shift} 187 L${181+shift} 174`,gold,3.2,'none','stroke-dasharray="3 3"'),-i*.7)
  art+=mov('affinity-glow',dot(135+shift,180,8,'none','#bf913d',2)+dot(184+shift,181,8,'none','#bf913d',2),-i*.7)
  art+=path(`M${189+shift} 185 L${215+shift} 123 H${295+shift}`,gold,1.15,'none')+R(294+shift,120,f('親和捕捉','Affinity capture'),12,'#8f6b37',650)
  art+=R(294+shift,135,f('非共價作用','Noncovalent'),10,muted)
 }
 art+=path('M123 242 L98 227 H29',blue,1.1)+L(28,224,f('肝素醣鏈','Heparin chain'),11,blue,600)
 art+=path('M563 244 L589 221 H617',peg,1.1)+R(617,218,'mPEG–OCH₃',11,peg,600)
 art+=mov('premium-exclude',path('M398 217 V181 M392 189 L398 181 404 189',peg,2.5,'none'),-.3)
 art+=T(164,310,f('非特異性血漿蛋白吸附','Nonspecific plasma-protein adsorption'),12,muted,550)+T(475,310,f('mPEG 水合層降低蛋白吸附','Hydrated mPEG reduces adsorption'),12,peg,550)
 art+=line(18,326,622,326,'#e1e7ea')
 art+=dot(25,341,4,gold)+L(35,345,'EV',11,navy)+dot(101,341,4,grey)+L(111,345,f('血漿蛋白','Plasma protein'),11,muted)+line(260,341,273,341,blue,2)+L(280,345,f('肝素','Heparin'),11,muted)+line(374,341,387,341,peg,2)+L(394,345,'mPEG',11,muted)+R(622,345,f('概念示意・非等比例','Conceptual · not to scale'),10,muted)
 art+=L(18,360,f('虛線為親和作用，鏈長及接枝數量為示意；非原子結構式。','Dashed lines show affinity; chain lengths and grafting density are schematic.'),10,muted)
}
if(d===8&&b){
 // Qualitative illustrations only. The arrows below refer to the mPEG group.
 const sea='#006f71',blue='#275879',rim='#98bbce';
 defs+=gradient('db',['#badce7','#f9feff','#bfdeec'],true);
 art+=T(320,25,f('ExoCarta 是什麼？','What is ExoCarta?'),22,navy,700);
 art+=T(320,46,f('這個資料庫收錄研究人員在小型細胞外囊泡中發現的蛋白質、RNA 和脂質。','A database of proteins, RNA and lipids reported in small extracellular vesicles.'),14.2,ink,480);
 // A plasma tube, a spectrum and the proteins identified in the sample.
 let sample=path('M-43 -21 V17 A10 10 0 0 0 -23 17 V-21Z',blue,1.8,'#e4f1f8');
 sample+=path('M-40 -7 Q-34 -4 -26 -7 V17 A7 7 0 0 1 -40 17Z','none',0,'#edb55c');
 sample+=rect(-46,-28,26,10,blue,2)+line(-38,-15,-38,15,light,1.8);
 sample+=rect(-14,-18,57,42,'#f2f8fc',4,'stroke="'+rim+'" stroke-width="1.4"');
 sample+=line(-9,16,38,16,blue,1.2)+[6,15,8,25,4,12,19,7,10].map((h,i)=>line(-6+5*i,15,-6+5*i,15-h,i%3?blue:sea,2.4)).join('');
 art+=G(106,91,sample);
 // The bilayer and the cylinder represent an EV and the reference database.
 let db='';
 for(let y of [6,-7,-20]){
  db+=path('M-10 '+y+' v11 a26 8 0 0 0 52 0 v-11Z',blue,1.4,url('db'));
  db+=ellipse(16,y,26,8,'#e2f5fa',blue,1.45)+dot(33,y+8,1.35,sea);
 }
 db+=EV(-18,5,24);
 art+=G(320,91,db);
 // A matching record rather than a numeric pie: no fabricated shares.
 let hits=rect(-35,-26,50,52,'#eff7fa',4,'stroke="'+blue+'" stroke-width="1.6"');
 for(let j=0;j<3;j++){
  const yy=-14+14*j;
  hits+=dot(-26,yy,2.7,j===1?sea:rim)+line(-20,yy,6,yy,j===1?sea:rim,2.7);
 }
 hits+=path('M27 12 L41 26',blue,6)+dot(15,0,18,light,navy,2.8)+dot(15,0,14.7,'#dcf5ed');
 hits+=mov('exo-match',path('M6 0 L12 6 24 -7',sea,3.6));
 art+=G(534,91,hits);
 for(const x of [211,429]){
  art+=path('M'+(x-34)+' 91 h66','#9eb9c8',1.9)+path('M'+(x+24)+' 85 l9 6 -9 6',blue,2.2);
  art+=G(x,91,mov('exo-lookup',dot(0,0,3.3,sea,light,.8),x===211?0:-2.6));
 }
 art+=T(106,142,f('分析血漿樣本','Identify proteins'),15,navy,650)+T(106,160,f('用質譜鑑定蛋白質','by mass spectrometry'),12.5,muted,450);
 art+=T(320,142,f('比對 ExoCarta','Look up each protein'),15,navy,650)+T(320,160,f('找出資料庫收錄的蛋白質','in ExoCarta'),12.5,muted,450);
 art+=T(534,142,f('計算訊號占比','Calculate the share'),15,sea,650)+T(534,160,f('這些蛋白占多少質譜訊號？','linked to listed proteins'),12.5,muted,450);
 art+=rect(16,177,608,38,'#eaf3f8',3)+L(26,202,'mPEG/Hep-GMs vs. Hep-GMs',18,navy,650)
     +R(611,201,f('混合臨床血漿  0.5 mL','Pooled clinical plasma · 0.5 mL'),13.5,muted,500);
 const rows=[f('粒子／蛋白質比','Particle-to-protein ratio'),f('ExoCarta 收錄蛋白的訊號占比（PSM%）','Share linked to ExoCarta proteins (PSM%)'),f('高豐度血漿蛋白的訊號','Abundant plasma protein signals')];
 rows.forEach((label,i)=>{
  const y=240+37*i,up=i!==2,col=up?sea:amber;
  if(i===1)art+=rect(16,y-25,608,36,'#e8f7f4')+rect(16,y-25,3,36,sea);
  art+=L(27,y,label,16.7,i===1?sea:navy,i===1?650:520)+R(578,y,up?f('較高','Higher'):f('較低','Lower'),16.6,col,650);
  art+=G(600,y-6,path('M0 9 V-9 M-5.5 -3 L0 -10 L5.5 -3',col,2.4),'',1,up?0:180);
 });
 art+=line(18,328,622,328,'#d6e3eb',1);
 art+=T(320,350,f('常見背景蛋白包括白蛋白、免疫球蛋白、轉鐵蛋白和載脂蛋白 A1。','Examples include albumin, immunoglobulins, transferrin and apolipoprotein A1.'),13,muted,450);
}
return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 640 368" width="640" height="368" focusable="false" aria-hidden="true"><defs>${defs}</defs>${rect(0,0,640,368,light)}${art}</svg>`
}
if(typeof module!=='undefined') module.exports=plateGraphic

