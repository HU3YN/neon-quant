const $=id=>document.getElementById(id);
export const money=v=>v==null||!Number.isFinite(Number(v))?'—':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v);
const price=v=>v==null||!Number.isFinite(Number(v))?'—':'$'+Number(v).toFixed(2);
const pct=v=>v==null||!Number.isFinite(Number(v))?'—':(Number(v)*100).toFixed(2)+'%';
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names={aegis:'Aegis',sentinel:'Sentinel',vector:'Vector',bank:'Central Bank'};
export function createDataUI(screens){
  let report=null,paper=null,mode='historical',failed=false,currentId='aegis',toastTimer;
  const token=document.querySelector('meta[name="neon-token"]').content;
  async function request(path,post=false){const response=await fetch(path,{method:post?'POST':'GET',headers:post?{'X-Neon-Token':token}:{},signal:AbortSignal.timeout(15000)});const result=await response.json();if(!response.ok)throw new Error(result.error||'Request failed');return result;}
  function ready(){return paper?.connected&&!failed;}
  function context(id){
    const strategy=id==='bank'?'aegis':id;
    const live=mode==='paper'&&(strategy==='aegis');
    const r=report?.candidates[strategy],a=ready()?paper.account:null;
    const trades=live?(ready()?paper.orders:[]):r?[...r.trades].reverse():[];
    const signal=live?(ready()?paper.signal:null):report?.signals[strategy];
    const portfolio=ready()?paper.portfolio:null;
    const curve=live?(portfolio?.equity||[]).map((v,i)=>({date:new Date(portfolio.timestamp[i]*1000).toISOString().slice(0,10),value:v})).filter(p=>p.value>0):(r?.curve||[]).map(p=>({date:p.date,value:p.equity}));
    return {id,strategy,live,r,a,trades,signal,curve,
      title:names[id],label:live?(ready()?'ALPACA PAPER / '+paper.profile:'PAPER / NO VERIFIED CONNECTION'):'HISTORICAL RESEARCH / 2018–AUG 2025',
      equity:live?a?.equity:r?.metrics.final_equity,
      profit:live?(a?Number(a.equity)-Number(a.last_equity):null):r?.metrics.net_profit,
      stats:live?[['ACCOUNT EQUITY',money(a?.equity)],['SINCE PRIOR CLOSE',a?money(Number(a.equity)-Number(a.last_equity)):'—'],['OBSERVED DRAWDOWN',ready()?pct(paper.drawdown):'—'],['LATEST IEX TRADE',ready()?price(paper.price):'—']]:[['MODEL EQUITY',money(r?.metrics.final_equity)],['NET PROFIT',money(r?.metrics.net_profit)],['CAGR',pct(r?.metrics.cagr)],['MAX DRAWDOWN',pct(r?.metrics.max_drawdown)]]};
  }
  function chart(c,data,x,y,w,h,{labels=true}={}){
    c.strokeStyle='#28404c';c.lineWidth=1;for(let i=0;i<4;i++){c.beginPath();c.moveTo(x,y+i*h/3);c.lineTo(x+w,y+i*h/3);c.stroke();}
    if(!data.length){c.fillStyle='#8aa4af';c.font='24px monospace';c.fillText('No verified account curve',x+20,y+h/2);return;}
    const low=Math.min(...data.map(p=>p.value))*.98,high=Math.max(...data.map(p=>p.value))*1.02;
    const px=i=>x+i/Math.max(1,data.length-1)*w,py=v=>y+h-(v-low)/Math.max(1,high-low)*h;
    c.beginPath();data.forEach((p,i)=>i?c.lineTo(px(i),py(p.value)):c.moveTo(px(i),py(p.value)));c.strokeStyle='#e5bd86';c.lineWidth=3;c.stroke();
    c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();const gradient=c.createLinearGradient(0,y,0,y+h);gradient.addColorStop(0,'#e5bd862a');gradient.addColorStop(1,'#e5bd8600');c.fillStyle=gradient;c.fill();
    if(labels){c.fillStyle='#8ca7b2';c.font='18px monospace';c.fillText(data[0].date,x,y+h+30);c.textAlign='right';c.fillText(data.at(-1).date,x+w,y+h+30);c.textAlign='left';}
  }
  function drawScreen(screen){
    const d=context(screen.id),c=screen.canvas.getContext('2d'),w=1280,h=720;
    c.fillStyle='#07141e';c.fillRect(0,0,w,h);c.fillStyle='#0e2632';c.fillRect(0,0,w,104);
    c.fillStyle='#b9dadb';c.font='22px monospace';c.fillText('NQ / '+d.title.toUpperCase(),42,44);
    c.fillStyle='#8aa6b1';c.font='17px monospace';c.fillText(d.label,42,79);
    c.fillStyle='#dfb781';c.fillRect(w-170,34,120,3);c.fillStyle='#9bb8c1';c.font='14px monospace';c.fillText('MERIDIAN / 04',w-190,72);
    if(!report){c.fillText('Loading verified research…',45,180);screen.texture.needsUpdate=true;return;}
    if(screen.kind==='overview'||screen.kind==='desk'){
      c.fillStyle='#a2bbc1';c.font='20px monospace';c.fillText(d.live?'PAPER ACCOUNT EQUITY':'MODEL PORTFOLIO EQUITY',44,154);
      c.fillStyle='#e2ece8';c.font='72px sans-serif';c.fillText(money(d.equity),40,236);
      c.fillStyle='#83cfc4';c.font='24px monospace';c.fillText((d.live?'SINCE PRIOR CLOSE  ':'NET PROFIT  ')+money(d.profit),48,282);
      chart(c,d.curve,48,330,1180,230);
      d.stats.slice(2).forEach(([name,value],i)=>{c.fillStyle='#829ea7';c.font='16px monospace';c.fillText(name,48+i*420,644);c.fillStyle='#d9e4df';c.font='30px monospace';c.fillText(value,48+i*420,685);});
    } else if(screen.kind==='triggers'){
      c.fillStyle='#e0ece9';c.font='38px sans-serif';c.fillText('Signal monitor',44,166);
      const s=d.signal;
      if(!s){c.fillStyle='#a4bbc2';c.font='24px monospace';c.fillText('No verified current signal',44,240);}
      else{const rows=[['200-SESSION TREND',s.trend_pass?'PASS / ABOVE MEAN':'OFF / BELOW MEAN'],['252-SESSION MOMENTUM',pct(s.momentum252)],['63-SESSION VOLATILITY',pct(s.volatility63)],['TARGET ALLOCATION',pct(s.target_weight)],['COMPLETED SESSION',s.as_of]];
        rows.forEach(([k,v],i)=>{const y=246+i*76;c.fillStyle='#809ba7';c.font='21px monospace';c.fillText(k,46,y);c.fillStyle='#9bded5';c.font='26px monospace';c.textAlign='right';c.fillText(v,1225,y);c.textAlign='left';c.fillStyle='#1c333e';c.fillRect(44,y+22,1185,1);});}
      c.fillStyle='#dfb781';c.font='17px monospace';c.fillText('COMPLETED CLOSES / DAILY SPY / NO LEVERAGE',44,688);
    } else {
      c.fillStyle='#e0ece9';c.font='38px sans-serif';c.fillText(d.live?'Broker orders':'Historical transactions',44,165);
      c.fillStyle='#8ea8b2';c.font='17px monospace';c.fillText(d.live?'SUBMITTED ≠ FILLED / LAST 100 ORDERS':'ADJUSTED UNITS / MODELED FILLS / NOT BROKER ORDERS',44,205);
      if(!d.trades.length){c.font='24px monospace';c.fillText('No verified orders to display',44,300);}
      d.trades.slice(0,6).forEach((t,i)=>{const y=270+i*62;c.font='23px monospace';c.fillStyle='#9db4bd';c.fillText(d.live?(t.submitted_at||'').slice(0,10):t.date,44,y);c.fillStyle=t.side==='buy'?'#8bd2be':'#dd9e9e';c.fillText((t.side||'').toUpperCase(),300,y);c.fillStyle='#dfebe5';c.fillText(d.live?String(t.filled_qty)+' filled':Number(t.units).toFixed(3)+' units',470,y);c.textAlign='right';c.fillText(d.live?String(t.status):price(t.price),1230,y);c.textAlign='left';c.fillStyle='#1c333e';c.fillRect(44,y+23,1185,1);});
      c.fillStyle='#dfb781';c.font='17px monospace';c.fillText('APPROACH THE CONSOLE / PRESS E FOR THE FULL VIEW',44,688);
    }
    screen.texture.needsUpdate=true;
  }
  function renderHUD(){
    const d=context('aegis');$('data-label').textContent=mode==='historical'?'HISTORICAL MODEL · 2018–AUG 2025':ready()?'ALPACA PAPER · '+new Date(paper.updated).toLocaleTimeString():'PAPER · '+(failed?'CONNECTION LOST':'DISCONNECTED');
    $('paper-state').textContent=failed?'PAPER ARM STATE UNKNOWN':paper?.armed?'PAPER EXECUTION ARMED':'PAPER EXECUTION PAUSED';
    $('balance-label').textContent=d.live?'ALPACA / ACCOUNT EQUITY':'AEGIS / MODEL EQUITY';$('city-equity').textContent=money(d.equity);
    $('city-profit').textContent=(d.live?'Since prior close ':'Historical net profit ')+money(d.profit);
    $('profile-name').textContent=paper?.profile||'—';$('config-name').textContent=paper?.config_source||'—';
    $('history-mode').classList.toggle('selected',mode==='historical');$('paper-mode').classList.toggle('selected',mode==='paper');
  }
  function renderTerminal(){
    const d=context(currentId);$('terminal-context').textContent=d.title.toUpperCase()+' / OPERATIONS TERMINAL';$('terminal-title').textContent=d.id==='bank'?'The capital reserve.':d.title+' · the work behind the lights.';
    $('terminal-banner').textContent=d.label+(d.live?(ready()?' · Updated '+new Date(paper.updated).toLocaleString():' · No current values are being inferred from historical results.'):' · $100,000 initial capital · 10 bps per side · Historical profit is not guaranteed future profit.');
    $('terminal-metrics').innerHTML=d.stats.map(([k,v])=>`<div><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('');
    const canvas=$('terminal-chart'),c=canvas.getContext('2d');c.clearRect(0,0,900,280);chart(c,d.curve,10,10,880,225);
    $('chart-source').textContent=d.live?'Broker-reported account equity; deposits and withdrawals affect account changes.':'Fixed held-out evaluation. Aegis underperformed passive SPY return and Sharpe; see the full dashboard for comparisons.';
    const s=d.signal;$('terminal-signals').innerHTML=s?[
      ['Completed signal session',s.as_of],['SPY adjusted close',price(s.close)],['200-session mean',price(s.sma200)],['Trend filter',s.trend_pass?'PASS':'OFF'],['252-session momentum',pct(s.momentum252)],['63-session volatility',pct(s.volatility63)],['Target allocation',pct(s.target_weight)]
    ].map(([k,v])=>`<div class="signal-line"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join(''):'<p>No verified current signal data.</p>';
    $('terminal-trades').innerHTML=d.trades.length?d.trades.slice(0,35).map(t=>`<div class="trade-row"><span>${esc(d.live?(t.submitted_at||'').slice(0,10):t.date)}<small>${d.live?esc(t.status):'Adjusted historical fill'}</small></span><span class="${t.side==='buy'?'positive':'negative'}">${esc(t.side?.toUpperCase())}</span><span>${d.live?esc(t.filled_qty)+' filled':Number(t.units).toFixed(3)+' units'}<small>${esc(d.live?price(t.filled_avg_price):price(t.price))}</small></span></div>`).join(''):'<p>No verified account orders.</p>';
    $('terminal-export').hidden=d.live;$('terminal-export').href='/api/export/'+d.strategy;
    $('terminal-paper-status').textContent=failed?'App connection lost. Arm state cannot be confirmed.':paper?.status||'Waiting for account status';
    $('terminal-profile').textContent=`Profile ${paper?.profile||'—'} · ${paper?.config_source||'—'} · Only Aegis executes paper orders.`;
    $('arm-account').disabled=!ready()||!paper.checks_passed||!paper.eligible||paper.armed;$('pause-account').disabled=!paper?.armed;
    $('terminal-events').innerHTML=(paper?.events||[]).slice(0,8).map(e=>`<div>${esc(e.time)} · ${esc(e.message)}</div>`).join('');
  }
  function render(){renderHUD();screens.forEach(drawScreen);if($('terminal-dialog').open)renderTerminal();}
  function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>{$('toast').hidden=true;},6000);}
  async function refresh(){try{paper=await request('/api/paper');failed=false;}catch{failed=true;}render();}
  async function control(action){try{paper=await request('/api/paper/'+action,true);failed=false;render();toast(action==='refresh'?'Refresh requested. Waiting for broker validation.':action==='pause'?'New submissions paused. Existing broker orders and positions remain active.':'Aegis paper submissions enabled.');if(action==='refresh')setTimeout(refresh,2000);}catch(e){toast(e.message);}}
  $('history-mode').onclick=()=>{mode='historical';render();};$('paper-mode').onclick=()=>{mode='paper';render();};
  $('refresh-account').onclick=()=>control('refresh');$('pause-account').onclick=()=>control('pause');
  $('arm-account').onclick=()=>{$('arm-review').textContent=`Profile: ${paper.profile}. File: ${paper.config_source}. Account equity: ${money(paper.account?.equity)}. Target allocation: ${pct(paper.signal?.target_weight)}.`;$('arm-dialog').showModal();};
  $('confirm-arm').onclick=()=>{$('arm-dialog').close();control('arm');};
  return {async init(){report=await request('/api/research');try{paper=await request('/api/paper');}catch{failed=true;}render();setInterval(refresh,15000);},toast,
    openTerminal(id){currentId=id;renderTerminal();$('terminal-dialog').showModal();},
    get state(){return {mode,connected:!!ready(),profile:paper?.profile,armed:paper?.armed||false};}};
}
