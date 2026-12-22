/* F² | Research in Motion. Original visualizations of project data.
   Battery: B. E. Anley et al., 10.1021/acsami.5c00568 (CC BY 4.0).
   Fig. 6b: selected, separately legible points from the authors' slide 31.
   Axis 0–0.04 mol/L, converted to mmol/L. Fig. 7c: text endpoints used where
   reported in §3.5. All other readings are approximate, not raw observations.
   EV: laboratory comparison table. Do not pool with the paper's plasma data. */
const F2Outcomes = (() => {
  'use strict';
  const ion = [
    {id:'cross', points:[120,240,480,1440], units:'mmol/L', xUnit:'h',
     ticks:[0,10,20,30,40,50], lo:0,hi:55,left:0,right:1440,xTicks:[0,480,960,1440],
     series:[
       ['PBI/COF','cof',[2.4,3.2,3.4,4.1]],
       ['PBI/COP','cop',[3.6,4.5,6.1,6.9]],
       ['PBI','pbi',[4.4,5.6,8.8,10.8]],
       ['Nafion','naf',[5.0,8.5,14.5,51.2]]]},
    {id:'energy', points:[40,60,80,100],units:'%',xUnit:'mA cm⁻²',
     ticks:[60,65,70,75,80,85,90],lo:60,hi:91,left:40,right:100,xTicks:[40,60,80,100],
     series:[
       ['PBI/COF','cof',[88.50,87.5,86.4,75.37]],
       ['PBI/COP','cop',[86.6,85.9,83.6,72.6]],
       ['Nafion','naf',[84.65,79.1,74.6,65.88]]]}
  ];
  // Values retain the significant digits in the supplied comparison table.
  // EV order: qEV, GMs, EA-GMs (Hep), NSEA-GMs (Hep + PEG).
  const groups = [
    {names:['胰臟癌檢體','Pancreatic cancer'],ratio:['1.63e8','1.20e7','1.65e8','2.23e8'],
     particles:['6.34e9','1.30e10','1.50e11','1.20e11'],
     markers:[['0.013','0.012','0.008'],['0.011','0.033','0.049'],['0.008','0.047','0.044'],['0.007','0.224','0.209']]},
    {names:['其他病患檢體','Other patients'],ratio:['5.87e7',null,'3.47e7','7.28e7'],
     particles:['2.07e9',null,'3.10e10','6.60e10'],
     markers:[['0.0343','0.0048','0.0111'],['0.0175','0.0363','0.0447'],['0.0295','0.0363','0.0573'],['0.0042','0.0304','0.057']]}
  ];
  const methods=[['qEV','qev',''],['GMs','gms',''],['EA-GMs','cof','Hep'],['NSEA-GMs','cop','Hep + PEG']];
  const markers=['CD9','CD63','CD81','CD63M*'];
  const metrics=['ratio','particles','markers'];
  const get = (root,sel)=>root.querySelector(sel);
  const each = (root,sel,fn)=>root.querySelectorAll(sel).forEach(fn);
  const at = (d,s,i)=>d.id==='energy' && (s[1]==='cof'||s[1]==='naf') && (i===0||i===3);
  const format = (d,s,i)=>(at(d,s,i)?'':'≈ ')+s[2][i].toFixed(at(d,s,i)?2:1)+(d.id==='energy'?'%':'');
  const sci = n=>n.split('e')[0]+' × 10<sup>'+n.split('e')[1]+'</sup>';
  const xPos=(d,v)=>39+(v-d.left)/(d.right-d.left)*329;
  const yPos=(d,v)=>162-(v-d.lo)/(d.hi-d.lo)*148;
  const curr=(d,i)=>d.points[i]+' '+d.xUnit;
  let metric='ratio', chosen=[3,3], model=false;
  const shape=(id,x,y,r)=>{
    if(id==='cop')return '<rect x="'+(x-r)+'" y="'+(y-r)+'" width="'+2*r+'" height="'+2*r+'" rx="1"/>';
    if(id==='pbi')return '<path d="M'+x+' '+(y-r-1)+' l'+(r+1)+' '+(r+1)+' -'+(r+1)+' '+(r+1)+' -'+(r+1)+' -'+(r+1)+'Z"/>';
    if(id==='naf')return '<path d="M'+x+' '+(y-r-1)+' l'+(r+1)+' '+(2*r+1)+' h-'+(2*r+2)+'Z"/>';
    return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
  };
  function drawPlot(d,i,T){
    const isEE=!!i,n=chosen[i];
    const title=isEE?T('能量效率','Energy efficiency'):T('接收側 VO²⁺ 濃度','Receiver VO²⁺ concentration');
    const xTitle=isEE?T('電流密度','Current density'):T('擴散時間','Diffusion time');
    let a='<article class="fr-plot" data-plot="'+i+'"><header><div><h4>'+title+'</h4><span>'+ (isEE?'EE (%)':'mmol/L')+'</span></div><small>Fig. '+(isEE?'7c':'6b')+'</small></header>';
    a+='<div class="fr-graph" role="slider" tabindex="0" aria-label="'+xTitle+' ('+d.xUnit+')" aria-valuemin="'+d.points[0]+'" aria-valuemax="'+d.points[3]+'" aria-valuenow="'+d.points[n]+'" aria-valuetext="'+curr(d,n)+'">';
    a+='<svg viewBox="0 0 392 192" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">';
    for(const tick of d.ticks){
      const y=yPos(d,tick);
      a+='<path class="fr-axis" d="M39 '+y+'H368"/><text x="30" y="'+(y+4)+'" text-anchor="end">'+tick+'</text>';
    }
    for(const x of d.xTicks) a+='<text text-anchor="middle" x="'+xPos(d,x)+'" y="183">'+x+'</text>';
    a+='<path class="fr-rule" d="M0 10V162" transform="translate('+xPos(d,d.points[n])+' 0)"/>';
    for(const s of d.series){
      const coords=s[2].map((y,j)=>[xPos(d,d.points[j]),yPos(d,y)]);
      a+='<g class="fr-trace fr-'+s[1]+'" data-line="'+s[1]+'"><polyline points="'+coords.map(x=>x.join(',')).join(' ')+'" pathLength="1"/>';
      coords.forEach(([x,y],j)=>{a+='<g class="fr-point'+(j===n?' is-point':'')+'" data-dot="'+j+'">'+shape(s[1],x,y,3.3)+'</g>'});
      a+='</g>';
    }
    a+='</svg></div><div class="fr-scrub"><span>'+xTitle+'</span><b data-curr>'+curr(d,n)+'</b></div>';
    a+='<div class="fr-readouts" aria-live="polite" aria-atomic="true">';
    for(const s of d.series)a+='<div class="fr-readout fr-'+s[1]+'" data-series="'+s[1]+'"><i></i><span>'+s[0]+'</span><b>'+format(d,s,n)+'</b></div>';
    a+='</div></article>';
    return a;
  }
  function membranes(T){
    return '<div class="fr-title"><h3>'+T('釩離子跨膜與電池效率','Vanadium crossover and cell efficiency')+'</h3><p>'+T('移動或點選曲線，可比較各膜在同一條件下的表現。','Hover or tap a plot to compare membranes at the same test point.')+'</p></div>'+
      '<div class="fr-pair">'+ion.map((d,i)=>drawPlot(d,i,T)).join('')+'</div>'+
      '<div class="fr-band"><div><b>75.37–88.50%</b><span>'+T('PBI/COF 能量效率','PBI/COF energy efficiency')+' · 40–100 mA cm⁻²</span></div>'+
      '<div><b>320 '+T('次循環','cycles')+'</b><span>'+T('60 mA cm⁻² 下，庫倫與電壓效率穩定','Stable coulombic and voltage efficiencies at 60 mA cm⁻²')+'</span></div></div>'+
      '<p class="fr-note">'+T('≈ 表示原圖讀值。Fig. 6b 選取 120–1440 h 的四個時間點，濃度由 mol/L 換算為 mmol/L。','≈ denotes readings from the plots. Fig. 6b shows four selected times from 120 to 1440 h, converted from mol/L to mmol/L.')+'</p>';
  }
  function setPoint(plot,d,n){
    const idx=Number(plot.dataset.plot);
    if(n===chosen[idx])return;
    chosen[idx]=n;
    const item=get(plot,'.fr-graph');
    item.setAttribute('aria-valuenow',d.points[n]);item.setAttribute('aria-valuetext',curr(d,n));
    get(plot,'[data-curr]').textContent=curr(d,n);
    get(plot,'.fr-rule').setAttribute('transform','translate('+xPos(d,d.points[n])+' 0)');
    each(plot,'[data-dot]',p=>p.classList.toggle('is-point',Number(p.dataset.dot)===n));
    each(plot,'[data-series] b',(x,j)=>{x.textContent=format(d,d.series[j],n)});
  }
  function wirePlots(body,halt){
    each(body,'.fr-plot',(plot,i)=>{
      const d=ion[i], graph=get(plot,'.fr-graph');
      function scrub(e){
        const b=graph.getBoundingClientRect(), x=(e.clientX-b.left)/b.width*392;
        const dif=d.points.map(p=>Math.abs(x-xPos(d,p)));
        setPoint(plot,d,dif.indexOf(Math.min(...dif)));
      }
      graph.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)scrub(e)};
      graph.onpointerdown=e=>{if(e.button!==0)return;halt();graph.setPointerCapture(e.pointerId);scrub(e)};
      graph.onclick=e=>{if(e.detail) scrub(e)};
      graph.onkeydown=e=>{
        const n={ArrowLeft:chosen[i]-1,ArrowDown:chosen[i]-1,ArrowRight:chosen[i]+1,ArrowUp:chosen[i]+1,Home:0,End:3}[e.key];
        if(typeof n!=='number')return;
        e.preventDefault();halt();setPoint(plot,d,Math.max(0,Math.min(3,n)));
      };
      each(plot,'[data-series]',row=>{
        row.onpointerenter=()=>each(plot,'[data-line]',line=>line.classList.toggle('fr-dim',line.dataset.line!==row.dataset.series));
        row.onpointerleave=()=>each(plot,'[data-line]',line=>line.classList.remove('fr-dim'));
      });
    });
  }
  function compareEV(T){
    const isMarker=metric==='markers', isRatio=metric==='ratio';
    const unit=isRatio?'particles/µg protein':'particles/mL';
    const labels=[T('粒子／蛋白質比','Particle-to-protein ratio'),T('粒子濃度','Particle concentration'),T('CD 標記','CD markers')];
    let out='<div class="fr-title"><h3>'+T('兩組檢體的微球捕捉結果','EV enrichment in two sample groups')+'</h3>'+
      '<p class="fr-key"><span class="fr-cof"><i></i>EA-GMs <b>Hep</b></span><span class="fr-cop"><i></i>NSEA-GMs <b>Hep + PEG</b></span></p></div>';
    out+='<div class="fr-metrics" role="group" aria-label="'+T('選擇檢測指標','Select a readout')+'">'+metrics.map((k,n)=>'<button type="button" data-metric="'+k+'" aria-pressed="'+(k===metric)+'">'+labels[n]+'</button>').join('')+'</div>';
    out+='<div class="fr-pair fr-ev-pair">';
    const max=isMarker?0:Math.max(...groups.flatMap(g=>g[metric].map(Number)));
    for(const g of groups){
      out+='<article class="fr-group"><header><h4>'+T(...g.names)+'</h4><small>'+(isMarker?T('原表讀值','As reported'):unit)+'</small></header>';
      if(isMarker){
        out+='<table class="fr-mark"><thead><tr><th scope="col">'+T('標記','Marker')+'</th>'+[0,2,3].map(k=>'<th scope="col" class="fr-'+methods[k][1]+'">'+methods[k][0]+'</th>').join('')+'</tr></thead><tbody>';
        for(let i=0;i<4;i++){
          const peak=Math.max(...groups.flatMap(t=>t.markers[i].map(Number)));
          out+='<tr><th scope="row">'+markers[i]+'</th>'+g.markers[i].map((z,j)=>'<td class="fr-'+methods[[0,2,3][j]][1]+'"><span>'+z+'</span><i style="--fr-fill:'+(100*z/peak)+'%"></i></td>').join('')+'</tr>';
        }
        out+='</tbody></table>';
      }else{
        g[metric].forEach((a,j)=>{
          const [name,cls,chem]=methods[j];
          out+='<div class="fr-row fr-'+cls+'"><div><strong>'+name+'</strong>'+(chem?'<small>'+chem+'</small>':'')+
            '<b>'+(a?sci(a):'<span aria-label="'+T('未提供','Not reported')+'">—</span>')+'</b></div>'+
            '<div class="fr-track" aria-hidden="true">'+(a?'<i style="--fr-fill:'+(a*100/max)+'%;--fr-lag:'+(j*65)+'ms"></i>':'')+'</div></div>';
        });
        out+='<div class="fr-ratio"><span>NSEA-GMs / EA-GMs</span><b>'+(Number(g[metric][3])/Number(g[metric][2])).toFixed(2)+'×</b></div>';
      }
      out+='</article>';
    }
    out+='</div><p class="fr-note">'+(isMarker?
      T('同一列的色帶共用尺度。原表未列 GMs 的標記讀值，也未註明單位及 CD63M* 的星號意義。','Bars share a scale within each marker row. The table does not specify units, the meaning of the asterisk in CD63M*, or marker readings for GMs.'):
      T('兩組長條使用相同尺度，從零起算。— 表示原表未提供。倍數以同組 EA-GMs 為基準。','Bars share a zero baseline and scale. A dash means not reported. Ratios use EA-GMs from the same group as the reference.'))+'</p>';
    return out;
  }
  function evNote(T){
    if(metric==='markers')return T('兩組檢體中，NSEA-GMs 的 CD63 讀值都高於 EA-GMs。其他標記的變化方向依檢體組別而異。','CD63 readings were higher for NSEA-GMs than for EA-GMs in both groups. The other markers varied by sample group.');
    return metric==='ratio'?T('加入 PEG 後，胰臟癌與其他病患檢體的粒子／蛋白質比分別為僅用 Hep 的 1.35 倍與 2.10 倍。此比值反映每微克蛋白質對應的粒子數，無法單獨判定囊泡純度。','With PEG, the particle-to-protein ratio was 1.35× the Hep-only value in pancreatic cancer samples and 2.10× in other patient samples. This ratio alone does not establish EV purity.'):
      T('與 EA-GMs 相比，NSEA-GMs 的粒子濃度在胰臟癌檢體中較低，在其他病患檢體中較高。粒子濃度和粒子／蛋白質比衡量不同性質。','Compared with EA-GMs, NSEA-GMs yielded a lower particle concentration in pancreatic cancer samples and a higher concentration in the other patient group. Particle concentration and particle-to-protein ratio measure different properties.');
  }
  function csv(ev){
    const a=[];
    if(ev){
      a.push(['Sample','Method','Modification','Particles/mL','Particles/µg protein',...markers,'Source','Notes']);
      for(const g of groups)methods.forEach(([name,,chem],k)=>{
        const vals=(k===1)?['','','','']:g.markers.map(r=>r[k===0?0:k-1]);
        a.push([g.names[1],name,chem,g.particles[k],g.ratio[k],...vals,'F² laboratory comparison table','Blank = not reported. Marker units and CD63M* asterisk not specified.']);
      });
    } else{
      a.push(['Figure','Membrane','Time (h)','Current (mA cm⁻²)','VO²⁺ (mmol/L)','EE (%)','Value type','Source']);
      ion.forEach((d,i)=>d.series.forEach(s=>s[2].forEach((v,k)=>a.push([i?'7c':'6b',s[0],i?'':d.points[k],i?d.points[k]:'',i?'':v,i?v.toFixed(at(d,s,k)?2:1):'',at(d,s,k)?'Reported in section 3.5':'Approximate plot reading','10.1021/acsami.5c00568']))));
    }
    return '\uFEFF'+a.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
  }
  function download(ev){
    const url=URL.createObjectURL(new Blob([csv(ev)],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='F2-'+(ev?'EV-capture':'VRFB')+'-results.csv';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
  }
  function setup(){
    const top=document.querySelector('#storyArt .art-top');
    const panel=document.createElement('div');panel.id='frBody';panel.hidden=true;
    const modes=document.createElement('div');modes.className='fr-modes';modes.hidden=true;
    const link=document.createElement('button');link.id='frDownload';link.type='button';link.hidden=true;
    const replay=document.createElement('button');replay.id='frReplay';replay.type='button';replay.hidden=true;
    top.append(modes);top.after(panel);document.getElementById('artLegend').after(link,replay);
  }
  function mount(info){
    const {ev,T,enabled,redraw,stop,off}=info;
    const art=document.getElementById('storyArt');
    if(!get(art,'#frBody'))setup();
    const panel=get(art,'#frBody'),modes=get(art,'.fr-modes'),link=get(art,'#frDownload'),replay=get(art,'#frReplay');
    const results=enabled&&!model;
    art.classList.toggle('fr-mode',enabled);art.classList.toggle('fr-results',results);
    panel.hidden=link.hidden=!results;modes.hidden=!enabled;replay.hidden=!results||off;
    get(art,'#artType').hidden=enabled;get(art,'#artLegend').hidden=results;
    if(!enabled){model=false;panel.replaceChildren();return}
    function halt(){
      stop();const play=get(art,'#play');play.textContent=T('▶ 播放故事','▶ Play story');play.setAttribute('aria-pressed','false');
    }
    modes.setAttribute('role','group');modes.setAttribute('aria-label',T('切換呈現方式','Choose a view'));
    modes.innerHTML=[T('實驗結果','Results'),T('機制動畫','Mechanism')].map((s,i)=>'<button type="button" data-mode="'+i+'" aria-pressed="'+(Number(model)===i)+'">'+s+'</button>').join('');
    each(modes,'button',(button,i)=>button.onclick=()=>{
      halt();model=!!i;redraw();modes.children[i].focus({preventScroll:true});
    });
    if(!results){
      panel.replaceChildren();
      if(ev){
        each(art,'#storySvg svg text',el=>{
          const next={'Hep-GMs':'EA-GMs · Hep','mPEG2000 / Hep-GMs':'NSEA-GMs · Hep + PEG'}[el.textContent];
          if(next){el.textContent=next;el.setAttribute('font-size','15')}
        });
      }
      return;
    }
    link.textContent=T('下載數據 CSV','Download CSV');link.onclick=()=>{halt();download(ev)};
    replay.textContent=T('重播圖表','Replay chart');
    function paint(){
      panel.innerHTML=ev?compareEV(T):membranes(T);
      if(ev){
        each(panel,'button[data-metric]',b=>b.onclick=()=>{
          halt();metric=b.dataset.metric;paint();
          get(panel,'[data-metric="'+metric+'"]').focus({preventScroll:true});
        });
      }else wirePlots(panel,halt);
      document.getElementById('storyDescription').textContent=ev?evNote(T):
        T('在 40–100 mA cm⁻² 的四個測試點，兩種複合膜的能量效率皆高於 Nafion。電流密度為 100 mA cm⁻² 時，PBI/COF 的能量效率為 75.37%，Nafion 為 65.88%，相差 9.49 個百分點。','Both composite membranes outperformed Nafion at all four tested current densities. At 100 mA cm⁻², energy efficiency was 75.37% for PBI/COF and 65.88% for Nafion, a difference of 9.49 percentage points.');
      art.setAttribute('aria-label',get(panel,'h3').textContent);
    }
    replay.onclick=()=>{halt();paint()};paint();
    document.getElementById('storySource').textContent=ev?
      T('數據取自 F² 實驗室檢體比較表 · 方法參考 Y.-T. Tai et al. (2026)','Data from the F² lab sample table · Related method: Y.-T. Tai et al. (2026)'):
      T('依 B. E. Anley et al. (2025) 圖 6b、7c–d 與 §3.5 重繪 · CC BY 4.0','Adapted from B. E. Anley et al. (2025), Figs. 6b, 7c–d and §3.5 · CC BY 4.0');
    if(ev)document.getElementById('storyLink').textContent=T('方法論文 ↗','Related paper ↗');
  }
  function reset(){model=false;metric='ratio';chosen=[3,3]}
  return {mount, reset, needsDiagram:()=>model};
})();

