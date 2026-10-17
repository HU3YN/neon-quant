'use strict';
const $ = id => document.getElementById(id);
const money = v => v == null || !Number.isFinite(Number(v)) ? '—' : new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0}).format(v);
const price = v => v == null || !Number.isFinite(Number(v)) ? '—' : new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:2}).format(v);
const pct = v => v == null || !Number.isFinite(Number(v)) ? '—' : (Number(v)*100).toFixed(2)+'%';
const esc = v => String(v ?? '—').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names = {aegis:'Aegis', sentinel:'Sentinel', vector:'Vector'};
const colors = {aegis:'#ffbb76', sentinel:'#65f8df', vector:'#b295ff'};
let report, paper, mode='historical', selected='aegis', limit=12, feedFailed=false;
const token = document.querySelector('meta[name="neon-token"]').content;
async function api(path, action=false) {
  const response = await fetch(path, {method:action?'POST':'GET',headers:action?{'X-Neon-Token':token}:{},signal:AbortSignal.timeout(15000)});
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Request failed');
  return data;
}
function historical() { return report.candidates[selected]; }
function paperReady() { return !!(paper?.connected && !feedFailed); }
function signal() { return mode==='historical'?report.signals[selected]:(paperReady()?paper.signal:null); }
function activeTrades() { return mode==='historical'?[...historical().trades].reverse():(paperReady()?paper.orders:[]); }
function setMode(value) { mode=value; if(mode==='paper') selected='aegis'; limit=12; render(); }
function selectBot(value, enter=false) { selected=value; if(value!=='aegis') mode='historical'; limit=12; render(); if(enter) openRoom(); }
function openRoom() { $('room').hidden=false; renderRoom(); $('room').scrollIntoView({behavior:'smooth',block:'nearest'}); }
function render() {
  if(!report) return;
  $('historical-mode').classList.toggle('active',mode==='historical');
  $('paper-mode').classList.toggle('active',mode==='paper');
  document.querySelectorAll('[data-bot]').forEach(b=>b.classList.toggle('active',b.dataset.bot===selected));
  $('selected-description').textContent=selected==='aegis'?'Aegis · selected on validation data':names[selected]+' · research comparison';
  const live=mode==='paper', ready=paperReady(), m=historical().metrics, a=ready?paper.account:null;
  $('banner').classList.toggle('warning',live);
  $('banner').textContent=live?(ready?'ALPACA PAPER ACCOUNT · '+(paper.armed?'ARMED':'PAUSED')+' · Updated '+new Date(paper.updated).toLocaleString():'PAPER ACCOUNT · '+(feedFailed?'Connection to this app was lost. Values are unavailable.':'No verified account connection. Historical results are not account balances.')):'HISTORICAL RESEARCH · Jan 2, 2018 – Aug 29, 2025 · $100,000 initial capital · 10 bps per side · Adjusted prices';
  const metrics = live ? [
    ['Account equity',money(a?.equity),'Broker-reported account value',''],
    ['Since prior close',a?money(Number(a.equity)-Number(a.last_equity)):'—','Account change; deposits can affect this',''],
    ['SPY quote',ready?price(paper.price):'—','Latest IEX trade',''],
    ['Observed drawdown',ready?pct(paper.drawdown):'—','Since this profile began observing','negative'],
    ['Orders returned',ready?paper.orders.length:'—','Last 100 broker orders, all statuses','']
  ] : [['Portfolio equity',money(m.final_equity),'From $100,000 starting capital',''],['Net profit',money(m.net_profit),'Realized + unrealized, after costs',m.net_profit>=0?'positive':'negative'],['Annualized return',pct(m.cagr),'252 sessions per year','positive'],['Max drawdown',pct(m.max_drawdown),'Peak-to-trough decline','negative'],['Rebalances',m.trade_count,'Orders in the historical model','']];
  $('metrics').innerHTML=metrics.map(([label,value,note,cls])=>`<div class="metric"><div class="metric-label">${esc(label)}</div><div class="metric-value ${cls}">${esc(value)}</div><div class="metric-note">${esc(note)}</div></div>`).join('');
  $('bank-total').textContent=live?money(a?.equity):money(m.final_equity);
  $('bank-caption').textContent=live?'Paper account equity':'Historical portfolio equity';
  const end=historical().curve.at(-1);
  const position=ready?paper.positions.find(p=>p.symbol==='SPY'):null;
  const details=live?[['Cash',money(a?.cash)],['SPY shares',position?position.qty:ready?'0':'—'],['Unrealized P&L',position?money(position.unrealized_pl):ready?money(0):'—']]:[['Cash reserve',money(end.cash)],['Unrealized P&L',money(m.unrealized_pnl)],['Modeled costs',money(m.total_costs)]];
  $('bank-details').innerHTML=details.map(([k,v])=>`<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('');
  const equity=live?(ready?(paper.portfolio?.equity||[]).map((v,i)=>({date:new Date(paper.portfolio.timestamp[i]*1000).toLocaleDateString(),value:v})).filter(p=>p.value>0):[]):historical().curve.map(p=>({date:p.date,value:p.equity}));
  const bench=live?[]:report.benchmarks.buyhold.curve.map(p=>({date:p.date,value:p.equity}));
  document.querySelector('.chart-legend').style.visibility=live?'hidden':'visible';
  plot($('equity-chart'), equity, bench, live?'#65f8df':colors[selected], $('equity-tooltip'));
  const prices=live?(ready?paper.price_history:[]):historical().curve.slice(-120).map(p=>({date:p.date,price:p.price}));
  plot($('price-chart'),prices.map(p=>({date:p.date,value:p.price})),[],'#65f8df');
  const s=signal();
  $('price-label').innerHTML=esc(live?(ready?price(paper.price):'—'):price(s?.close))+`<small>${esc(live?(ready?'IEX · '+new Date(paper.price_time).toLocaleString():'Waiting for quote'):'Adjusted close · '+s.as_of)}</small>`;
  $('signal-summary').innerHTML=s?`<span class="signal-chip ${s.trend_pass?'pass':''}">200-day trend ${s.trend_pass?'PASS':'OFF'}</span><span class="signal-chip ${s.momentum_pass?'pass':''}">12-month momentum ${s.momentum_pass?'PASS':'OFF'}</span><span class="signal-chip">Target allocation ${pct(s.target_weight)}</span>`:'<span class="quiet tiny">Current signals unavailable</span>';
  renderControls(); renderRoom(); renderLedger(); renderAnnual(); renderJournal();
}
function renderControls() {
  const ready=paperReady();
  $('profile').textContent=paper?.profile||'—'; $('config-file').textContent=paper?.config_source||'—'; $('settings-file').textContent=paper?.config_source==='process environment'?'.env':(paper?.config_source||'.env');
  $('paper-status').textContent=feedFailed?'App connection unavailable; arm state cannot be confirmed.':(paper?.status||'Checking connection…');
  $('connection-badge').textContent=ready?(paper.armed?'ARMED':'PAUSED'):'DISCONNECTED';
  $('arm').disabled=!ready||!paper.checks_passed||!paper.eligible||paper.armed;
  $('pause').disabled=!paper?.armed;
}
function renderRoom() {
  $('room-name').textContent=names[selected]+' operations';
  const s=signal();
  $('triggers').innerHTML=s?[
    ['Trend filter','Close > 200-session mean',s.trend_pass?'PASS':'OFF',s.trend_pass],
    ['Momentum','252-session return',pct(s.momentum252),s.momentum_pass],
    ['Annual volatility','63-session estimate',pct(s.volatility63),true],
    ['Allocation target','Cash holds the remainder',pct(s.target_weight),true]
  ].map(([label,note,value,pass])=>`<div class="trigger"><span>${label}<small>${note}</small></span><b class="${pass?'positive':'quiet'}">${value}</b></div>`).join(''):'<p class="quiet">Waiting for verified daily signal data.</p>';
  $('signal-date').textContent=s?'Completed session: '+s.as_of:'';
  const trades=activeTrades().slice(0,5);
  $('room-trades').innerHTML=trades.length?trades.map(t=>`<div class="mini-trade"><span>${esc(mode==='historical'?t.date:(t.submitted_at||'').slice(0,10))}<br><span class="${t.side==='buy'?'positive':'negative'}">${esc(t.side?.toUpperCase())} SPY</span></span><span>${esc(mode==='historical'?Number(t.units).toFixed(2):t.filled_qty)} ${mode==='historical'?'units':'filled'}<br>${esc(mode==='historical'?price(t.price):t.status)}</span></div>`).join(''):'<p class="quiet tiny">No verified orders to display.</p>';
}
function renderLedger() {
  const live=mode==='paper', side=$('trade-filter').value;
  const all=activeTrades().filter(t=>side==='all'||t.side===side), shown=all.slice(0,limit);
  $('ledger-title').textContent=live?'Broker order history':'Historical trades';
  $('ledger-note').textContent=live?'Last 100 orders returned by Alpaca. Submitted orders are not necessarily filled.':'Fractional adjusted units and modeled next-open fills. These are backtest transactions, not broker orders.';
  $('export').hidden=live; $('export').href='/api/export/'+selected;
  $('ledger-head').innerHTML='<tr>'+(live?['Submitted','Side','Filled / ordered','Average fill','Status']:['Session','Side','Adjusted units','Adjusted fill','Costs','Realized P&L']).map(t=>'<th>'+t+'</th>').join('')+'</tr>';
  $('ledger-body').innerHTML=shown.length?shown.map(t=>'<tr>'+ (live?[
    esc((t.submitted_at||'').slice(0,19).replace('T',' ')),`<span class="side ${t.side==='buy'?'buy':'sell'}">${esc(t.side?.toUpperCase())}</span>`,esc(t.filled_qty)+' / '+esc(t.qty),price(t.filled_avg_price),esc(t.status)
  ]:[esc(t.date),`<span class="side ${t.side}">${t.side.toUpperCase()}</span>`,Number(t.units).toFixed(4),price(t.price),price(t.cost),`<span class="${t.realized_pnl>=0?'positive':'negative'}">${price(t.realized_pnl)}</span>`]).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join(''):`<tr><td colspan="6" class="empty">${live?'No verified paper orders. Connect your account to view its activity.':'No transactions match this filter.'}</td></tr>`;
  $('trade-count').textContent=`Showing ${shown.length} of ${all.length} ${live?'orders':'transactions'}`;
  $('show-more').hidden=all.length<=limit;
}
function renderAnnual() {
  if(mode==='paper') { $('annual').innerHTML='<p class="quiet tiny">Forward paper results will accumulate in your Alpaca account. Historical annual returns are available in Historical mode.</p>'; return; }
  const entries=Object.entries(historical().metrics.annual_returns), max=Math.max(...entries.map(([,v])=>Math.abs(v)));
  $('annual').innerHTML=entries.map(([y,v])=>`<div class="year-column"><div class="year-track"><div class="year-fill ${v<0?'loss':''}" style="height:${Math.max(2,Math.abs(v)/max*85)}px"></div></div>${y==='2025'?'2025*':y}<span class="year-return ${v<0?'negative':'positive'}">${pct(v)}</span></div>`).join('');
  $('annual').title='2025 is partial through August 29. All years include modeled costs.';
}
function renderJournal() {
  let events=mode==='paper'?(paper?.events||[]):[
    {time:'DATA',message:`${report.provenance.rows.toLocaleString()} sessions verified by SHA-256; ${report.provenance.overlap_rows} overlapping reference observations.`},
    {time:'SELECT',message:'Aegis selected on 2010–2017 validation, before the fixed held-out evaluation.'},
    {time:'COSTS',message:`50 bps stress: ${money(report.cost_stress['50'].net_profit)} historical profit.`},
    {time:'LIMIT',message:'Aegis underperformed passive SPY return and Sharpe. Future profitability is unknown.'}
  ];
  $('journal').innerHTML=events.length?events.map(e=>`<div class="event"><time>${esc(/^\d{4}-\d{2}-\d{2}T/.test(e.time)?new Date(e.time).toLocaleTimeString():e.time)}</time><span>${esc(e.message)}</span></div>`).join(''):'<p class="tiny quiet">No paper events yet.</p>';
}
function plot(canvas, data, benchmark, color, tooltip) {
  const box=canvas.getBoundingClientRect(), w=box.width, h=box.height, ratio=devicePixelRatio||1;
  canvas.width=w*ratio; canvas.height=h*ratio; const ctx=canvas.getContext('2d'); ctx.scale(ratio,ratio);
  const left=52,right=w-20,top=20,bottom=h-30;
  if(!data.length) { ctx.fillStyle='#8799ab';ctx.font='11px Segoe UI';ctx.textAlign='center';ctx.fillText('No verified data to plot',w/2,h/2);if(tooltip)tooltip.textContent='';canvas.onmousemove=null;return; }
  const values=data.concat(benchmark).map(d=>d.value),low=Math.min(...values)*.98,high=Math.max(...values)*1.02;
  const x=(i,n)=>left+i/Math.max(1,n-1)*(right-left),y=v=>bottom-(v-low)/Math.max(1e-9,high-low)*(bottom-top);
  ctx.font='9px Consolas';ctx.textAlign='right';
  for(let i=0;i<4;i++){const v=low+(high-low)*i/3,py=y(v);ctx.strokeStyle='#223344';ctx.beginPath();ctx.moveTo(left,py);ctx.lineTo(right,py);ctx.stroke();ctx.fillStyle='#6f859a';ctx.fillText(v>=1000?'$'+Math.round(v/1000)+'k':'$'+v.toFixed(0),left-8,py+3);}
  function line(series,stroke,fill) { if(!series.length)return;ctx.beginPath();series.forEach((p,i)=>i?ctx.lineTo(x(i,series.length),y(p.value)):ctx.moveTo(x(i,series.length),y(p.value)));ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke();if(fill){ctx.lineTo(right,bottom);ctx.lineTo(left,bottom);ctx.closePath();const g=ctx.createLinearGradient(0,top,0,bottom);g.addColorStop(0,color+'25');g.addColorStop(1,color+'00');ctx.fillStyle=g;ctx.fill();} }
  line(benchmark,'#637388',false);line(data,color,true);ctx.fillStyle='#6f859a';ctx.textAlign='left';ctx.fillText(data[0].date,left,h-10);ctx.textAlign='right';ctx.fillText(data.at(-1).date,right,h-10);
  if(tooltip) {tooltip.textContent='Hover to inspect the equity curve';canvas.onmousemove=e=>{const index=Math.max(0,Math.min(data.length-1,Math.round((e.offsetX-left)/(right-left)*(data.length-1))));tooltip.textContent=data[index].date+' · '+money(data[index].value)+(benchmark[index]?' · SPY '+money(benchmark[index].value):'');};}
}
async function control(action) {
  try { $('control-result').textContent='Sending request…'; paper=await api('/api/paper/'+action,true); feedFailed=false;render();$('control-result').textContent=action==='refresh'?'Refresh requested. Account data updates after broker checks.':'Request completed.';if(action==='refresh')setTimeout(refreshPaper,2000); }
  catch(error) {$('control-result').textContent=error.message;}
}
async function refreshPaper(){try{paper=await api('/api/paper');feedFailed=false;}catch{feedFailed=true;}render();}
$('historical-mode').onclick=()=>setMode('historical');$('paper-mode').onclick=()=>setMode('paper');
document.querySelectorAll('[data-bot]').forEach(b=>b.onclick=()=>selectBot(b.dataset.bot));
$('enter-room').onclick=openRoom;$('close-room').onclick=()=>{$('room').hidden=true;};
$('settings').onclick=()=>$('settings-dialog').showModal();$('methodology').onclick=()=>$('method-dialog').showModal();
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('refresh').onclick=()=>control('refresh');$('pause').onclick=()=>control('pause');
$('arm').onclick=()=>{$('arm-review').textContent=`Profile: ${paper.profile}. Configuration: ${paper.config_source}. Equity: ${money(paper.account?.equity)}. Latest target: ${pct(paper.signal?.target_weight)}.`;$('arm-dialog').showModal();};
$('confirm-arm').onclick=()=>{$('arm-dialog').close();control('arm');};
$('trade-filter').onchange=()=>{limit=12;renderLedger();};$('show-more').onclick=()=>{limit+=30;renderLedger();};
setInterval(()=>{$('clock').textContent=new Date().toISOString().slice(11,19)+' UTC';},1000);
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{render();if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)drawCity();},150);});

// Procedural isometric district. The animation never represents broker activity.
const city=$('city'), cc=city.getContext('2d');let hitboxes=[];
function drawCity(t=0){
  const box=city.getBoundingClientRect(),w=box.width,h=box.height,dpr=devicePixelRatio||1;
  if(city.width!==Math.round(w*dpr)||city.height!==Math.round(h*dpr)){city.width=w*dpr;city.height=h*dpr;}
  cc.setTransform(dpr,0,0,dpr,0,0);cc.clearRect(0,0,w,h);hitboxes=[];
  const scale=Math.min(w/650,h/370), ox=w/2,oy=h*.67;
  const iso=(x,y,z=0)=>[ox+(x-y)*scale,oy+(x+y)*.43*scale-z*scale];
  function path(points,fill,stroke){cc.beginPath();points.forEach((p,i)=>i?cc.lineTo(...p):cc.moveTo(...p));cc.closePath();if(fill){cc.fillStyle=fill;cc.fill();}if(stroke){cc.strokeStyle=stroke;cc.lineWidth=.7;cc.stroke();}}
  for(let v=-250;v<=250;v+=42){cc.beginPath();cc.moveTo(...iso(v,-220));cc.lineTo(...iso(v,220));cc.moveTo(...iso(-250,v));cc.lineTo(...iso(250,v));cc.strokeStyle='#223c4d';cc.lineWidth=.7;cc.stroke();}
  [-100,35,150].forEach(v=>{cc.beginPath();cc.moveTo(...iso(-230,v));cc.lineTo(...iso(240,v));cc.strokeStyle='#54e8d533';cc.lineWidth=2;cc.stroke();});
  const towers=[{x:-80,y:-90,s:43,z:150,bot:'sentinel'}, {x:35,y:-105,s:40,z:180,bot:'vector'}, {x:95,y:12,s:48,z:140,bot:'aegis'}, {x:-48,y:35,s:62,z:70,bot:'bank'}];
  const extras=[[-180,-95,23,78],[-160,-155,22,100],[-80,-175,26,60],[0,-180,22,90],[110,-150,24,100],[180,-90,27,100],[-200,20,23,68],[-130,80,23,85],[25,140,25,75],[145,95,25,65]];
  const all=extras.map(([x,y,s,z])=>({x,y,s,z})).concat(towers).sort((a,b)=>(a.x+a.y)-(b.x+b.y));
  all.forEach(b=>{const{x,y,s,z}=b,c=b.bot==='bank'?'#65f8df':colors[b.bot]||'#416e8d';
    const p=iso(x,y),a=iso(x+s,y),d=iso(x,y+s),e=iso(x+s,y+s),pt=iso(x,y,z),at=iso(x+s,y,z),dt=iso(x,y+s,z),et=iso(x+s,y+s,z);
    path([d,e,et,dt],'#172c40',c+'66');path([a,e,et,at],'#0b1c2d',c+'66');path([pt,at,et,dt],b.bot?'#294551':'#213249',c+'99');
    for(let level=10;level<z-8;level+=12)for(let col=5;col<s-4;col+=10){const q=iso(x+col,y+s+.1,level),r=iso(x+s+.1,y+col,level);cc.fillStyle=(level+col)%3===0?'#2c4b59':c+'88';cc.fillRect(q[0],q[1],3*scale,4*scale);cc.fillRect(r[0],r[1],2*scale,4*scale);}
    if(b.bot){cc.shadowColor=c;cc.shadowBlur=10;cc.strokeStyle=c;cc.lineWidth=b.bot===selected?2:1;cc.beginPath();cc.moveTo(...dt);cc.lineTo(...et);cc.lineTo(...at);cc.stroke();cc.shadowBlur=0;
      const label=iso(x+s/2,y+s/2,z+15);cc.fillStyle=c;cc.font=`${Math.max(8,10*scale)}px Consolas`;cc.textAlign='center';cc.fillText(b.bot==='bank'?'CENTRAL BANK':b.bot.toUpperCase(),...label);
      if(b.bot!== 'bank')hitboxes.push({bot:b.bot,left:dt[0]-10,right:at[0]+10,top:pt[1]-15,bottom:e[1]});
      if(b.bot==='bank'){cc.fillStyle='#65f8df';cc.font=`${12*scale}px Consolas`;const center=iso(x+s/2,y+s+1,z/2);cc.fillText('◇',...center);}
    }
  });
  for(let i=0;i<5;i++){const progress=((t/45+i*109)%520)-260,y=-170+i*74,z=45+(i%3)*18,p=iso(progress,y,z);cc.strokeStyle=i%2?'#b295ff77':'#65f8df88';cc.lineWidth=1;cc.beginPath();cc.moveTo(p[0]-25*scale,p[1]-9*scale);cc.lineTo(...p);cc.stroke();cc.shadowBlur=10;cc.shadowColor=i%2?'#b295ff':'#65f8df';cc.fillStyle='#d4fff9';cc.fillRect(p[0],p[1],10*scale,3*scale);cc.fillStyle='#65f8df';cc.fillRect(p[0]-2,p[1]+3,3,2);cc.shadowBlur=0;}
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(drawCity);
}
city.onclick=e=>{const found=[...hitboxes].reverse().find(b=>e.offsetX>=b.left&&e.offsetX<=b.right&&e.offsetY>=b.top&&e.offsetY<=b.bottom);if(found)selectBot(found.bot,true);};
requestAnimationFrame(drawCity);
Promise.all([api('/api/research'),api('/api/paper')]).then(([r,p])=>{report=r;paper=p;selected=r.selected||'aegis';render();}).catch(e=>{$('banner').textContent='Unable to load the dashboard: '+e.message;$('banner').classList.add('warning');});
setInterval(refreshPaper,15000);
