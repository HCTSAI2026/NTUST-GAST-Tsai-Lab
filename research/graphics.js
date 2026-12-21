'use strict';
// A and B are isolated coordinate systems. All scientific lettering, comparisons and graphs are live vector elements.
function plateGraphic(n,side,en=false,resource='./figures/brain.jpg',key='g'){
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
 art+=a1('TFB + BMT-BDA')+R(619,36,'Ar–CHO + H₂N–Ar′  ⇌  Ar–CH=N–Ar′ + H₂O',20,ink)
 art+=rect(0,66,313,288,'#fcf5ee')+rect(326,66,314,288,ice)
 art+=T(157,101,f('乙腈  ·  ACN','Acetonitrile'),23,amber)+T(483,101,f('二氯苯  ·  DCB','Dichlorobenzene'),23,deep)
 const layer=(x,y,c,skew=0,scale=1,err=false)=>{
 let h=''
 for(let k=-1;k<2;k++)for(let i=-2;i<=2;i++){
  let dx=33*i,dy=38*k+(i%2?18.9:0)-9;
  let z=3*i+7*k
  if(!err) h+=hex(dx,dy,22,c,1.8,0,'#e9f8fb')+dot(dx-22,dy,2.8,c)+dot(dx+22,dy,2.8,c)
  else h+=G(dx+9*Math.sin(z),dy+3*Math.cos(z),path('M-21 2 L-6 -18 13 -14 23 3 10 18 -12 16',c,2.8)+dot(-21,2,3,c)+dot(23,3,2.4,c),'',.88+(z%3)*.1,Math.cos(z)*37)
 }
 return G(x,y,`<g transform="scale(1 .54) skewX(-17)">${h}</g>`,'',scale,skew)
 }
 art+=layer(158,229,'#bca286',3,1.22,true)+layer(158,208,'#b1774e',-11,1.22,true)+layer(158,183,'#8b5526',7,1.21,true)
 art+=layer(477,239,'#94acc3',0,1.23)+layer(477,213,'#528eb7',0,1.23)+layer(477,187,ink,0,1.23)+mov('align',layer(477,161,deep,0,1.23))
 art+=T(157,304,'USCOP',23,amber)+T(483,304,'USCOF',23,deep)+T(157,336,f('快速聚集，缺陷保留','Rapid trapping of defects'),20,ink,450)+T(483,336,f('鍵交換，層片對位','Exchange and alignment'),20,ink,450)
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
if(d===5&&!b){
 art+=a1(f('游離添加劑與骨架固定酸基','Mobile additive vs. bound acid sites'))
 art+=rect(3,67,182,288,'#fff6e9')+rect(199,67,441,288,'#edf7fa')
 art+=T(94,100,f('小分子','Small solutes'),21,amber)+T(416,100,f('磺酸化 COF 或 COP  /  PBI','Sulfonated COF or COP  /  PBI'),22,ink)
 for(let j=0;j<6;j++) art+=path(`M16 ${184+j*22} q45 -32 77 -2 t76 -4`,'#c1ada0',3)
 for(let j=0;j<3;j++) art+=mov('escape',dot(40+49*j,184+j*31,9,url('o')),-j*.86)
 art+=arrow(90,223,103,129,amber)+T(94,333,f('可隨液體流失','Can leach out'),19,amber)
 const n=3
 for(let i=0;i<n;i++){
 let x=265+137*i
 art+=hex(x,146,26,deep,2.8)+hex(x,146,15,'#83adc4',1.8)+line(x,169,x,182,deep,2.3)+T(x,204,'SO₃⁻',21,amber)
 if(i>0)art+=path(`M${x-111} 146 h18 l9 -11 17 22 10 -11 h31`,deep,2.7)
 art+=line(x,209,x,252,muted,1.6,dash)
 art+=T(x,275,'N–H⁺',20,ink,600)
 }
 art+=path('M220 286 Q259 267 302 290 T384 290 T472 290 T558 290 L615 285',ink,3)
 art+=line(238,231,589,231,aqua,2.3,dash)+arrow(587,231,612,231,aqua)+rep(3,i=>mov('hop',dot(249+123*i,231,14,url('t'))+T(249+123*i,238,'+',21,light),-i*.5))
 art+=T(417,333,f('H⁺ 沿酸鹼對與水分子傳遞','H⁺ relay via water and acid–base pairs'),20,aqua)
}
if(d===5&&b){
 art+=a1(f('質子傳導率  ·  mS/cm','Proton conductivity  ·  mS/cm'))+R(616,36,'Fig. 6a',20,muted)
 // Approximate graphical readout. The 25 °C point is excluded because prose and x axis differ.
 const series=[['PBI/COF',[36,57,83],deep],['PBI/COP',[34,46,81],aqua],['PBI',[25,34,50],muted]]
 const X=[73,339,472],Y=v=>311-v*2.48;
 art+=rep(5,i=>line(64,Y(20*i),485,Y(20*i),'#ccdae4',1,dash)+R(49,Y(20*i)+7,''+i*20,20,muted))
 art+=rep(3,i=>T(X[i],341,['50','70','80'][i],19,ink,500))+R(620,342,'°C',21,muted)
 series.forEach(([label,vs,c],i)=>{
 let y=[83,154,221][i]
 art+=path('M'+X.map((x,k)=>x+' '+Y(vs[k])).join(' L'),c,3.4)+line(477,Y(vs[2]),500,y+3,c,1.6)
 art+=rep(3,k=>i===1?rect(X[k]-5,Y(vs[k])-5,10,10,c,1,'stroke="#fff" stroke-width="1.5"'):dot(X[k],Y(vs[k]),5.8,c,light,1.4))
 art+=L(508,y,label,21,c,650)+L(509,y+26,'≈ '+vs[2],21,c)
 })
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
 art+=a1(f('血漿中的蛋白與細胞外囊泡','Proteins and vesicles in plasma'))
 art+=frame(27,92,'EV',warm)+frame(120,92,f('血漿蛋白','Proteins'),'#8d9db3')+frame(309,92,f('肝素','Heparin'),ink)+frame(457,92,'mPEG2000',aqua)
 art+=rep(2,j=>{
 let v=path('M-152 56 Q0 20 152 56 V89 H-152Z','#5c97bf',1.9,url('blur'))
 v+=path('M-21 42 C-43 5 27 5 -2 -28 Q-12 -36 0 -39 M23 42 C3 19 50 0 30 -44',ink,4.6)
 v+=EV(5,-84,48)
 if(j)v+=rep(35,k=>{let a=-143+k*8.4;return G(a,39+17*(a/152)**2,path('M0 0 q-7 -6 0 -15 t0 -15 t0 -16',k%2?aqua:'#74c9c9',3.1)+dot(0,-45,3,mint))})
 v+=rep(8,k=>{let x=[-130,-104,-77,-48,55,81,107,133][k];let y=j?-57+21*Math.sin(k*3.7):22+x*x*.00094;let h=protein(x,y,.94,k%3===1);return j?mov('hovering',h,-k*.7):h})
 if(!j)v+=rep(5,k=>protein([-85,-52,52,89,119][k],-5+6*Math.sin(k*7),.91,k===3))
 return G(160+320*j,243,v)+T(160+j*320,355,j?'mPEG/Hep-GMs':'Hep-GMs',21,j?aqua:ink)
 })
}
if(d===8&&b){
 art+=a1(f('檢體  /  混合臨床血漿','Pooled clinical plasma'))+R(619,36,'0.5 mL',21,muted)
 art+=T(320,97,'mPEG/Hep-GMs   vs.   Hep-GMs',24,navy)
 let r=[[f('粒子／蛋白質比','Particle-to-protein ratio'),f('較高','Higher')],[f('ExoCarta 相關蛋白占比','ExoCarta protein fraction'),f('較高','Higher')],[f('高豐度血漿蛋白訊號','Abundant plasma proteins'),f('較低','Lower')]]
 art+=r.map(([label,k],i)=>{let y=149+56*i,col=i===2?amber:aqua;return line(23,y-36,617,y-36)+L(28,y,label,22,navy,550)+R(570,y,k,22,col,600)+arrow(595,i===2?y-21:y+2,595,i===2?y+2:y-21,col)}).join('')
 art+=line(23,281,617,281)+T(320,314,f('背景蛋白包括白蛋白、免疫球蛋白、','Albumin, immunoglobulins, transferrin'),20,muted,450)+T(320,343,f('轉鐵蛋白和載脂蛋白 A1','and apolipoprotein A1'),20,muted,450)
}
return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 640 368" width="640" height="368" focusable="false" aria-hidden="true"><defs>${defs}</defs>${rect(0,0,640,368,light)}${art}</svg>`
}
if(typeof module!=='undefined') module.exports=plateGraphic

