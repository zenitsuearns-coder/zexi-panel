(()=>{
  if(window.__ZEXI_LOADED__)return;
  window.__ZEXI_LOADED__=true;

  const FB="https://sukuna-wingo-1-default-rtdb.firebaseio.com";
  const BASE="https://zenitsuearns-coder.github.io/zexi-panel";
  const VALID_KEYS=['ZEXI-VIP-2026','ZENITSU-999','NEZUKO-777'];
  const TUNE_DROP_MS=3250;
  const KEY='nezuko_zexi_lock_v10';
  const AUTH_KEY='nezuko_zexi_vip_v10';

  const fontLink=document.createElement('link');
  fontLink.rel='stylesheet';
  fontLink.href='https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Orbitron:wght@800;900&family=Russo+One&display=swap';
  document.head.appendChild(fontLink);

  const style=document.createElement('style');
  style.textContent=`
    #zxPanel,#zxFab{--y:#ffe600;--p:#ff2a85;--c:#00f0ff;font-family:'Chakra Petch',sans-serif;box-sizing:border-box}
    #zxPanel *{box-sizing:border-box}
    #zxPanel{
      position:fixed;z-index:2147483647;top:16px;left:12px;width:242px;max-width:calc(100vw - 20px);
      border-radius:15px;padding:1.5px;color:#fff;
      background:linear-gradient(135deg,var(--p),var(--y),#fff,var(--p));background-size:260% 260%;
      box-shadow:0 14px 36px #000d,0 0 22px #ff2a8550,0 0 22px #ffe6003a;
      animation:zxAura 3s linear infinite;
    }
    #zxPanel.shake{animation:zxShake .42s cubic-bezier(.36,.07,.19,.97) both,zxAura 3s linear infinite}
    @keyframes zxAura{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
    @keyframes zxShake{0%,100%{transform:translate3d(0,0,0)}15%{transform:translate3d(-6px,2px,0) rotate(-1.5deg)}30%{transform:translate3d(6px,-2px,0) rotate(1.5deg)}45%{transform:translate3d(-4px,-2px,0) rotate(-1deg)}60%{transform:translate3d(4px,2px,0) rotate(1deg)}75%{transform:translate3d(-2px,1px,0)}}
    #zxPanel .inner{background:linear-gradient(160deg,#120818f5,#080710fa 55%,#171306f5);backdrop-filter:blur(16px);border-radius:13.5px;overflow:hidden;position:relative}
    #zxPanel header{display:flex;align-items:center;justify-content:space-between;padding:7px 9px;background:linear-gradient(90deg,#1b0922,#0b0914,#1f1805);border-bottom:1px solid #ffe60044;touch-action:none;cursor:grab;user-select:none}
    #zxPanel .brand{display:flex;align-items:center;gap:4px;font-family:'Orbitron',sans-serif;font-size:9px;font-weight:900;letter-spacing:.7px;background:linear-gradient(90deg,var(--p),#fff,var(--y));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    #zxPanel .tag{font-size:7.5px;padding:1.5px 4.5px;border-radius:4px;font-weight:700;background:linear-gradient(90deg,var(--p),var(--y));color:#12060d;-webkit-text-fill-color:#12060d}
    #zxPanel .actions{display:flex;gap:4px}
    #zxPanel .icon{width:21px;height:21px;background:#1c1226;border:1px solid #ff2a8566;color:#ffe6f2;border-radius:6px;font-size:11px;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0}
    #zxPanel .content{padding:8px;display:grid;gap:7px}
    #zxPanel .key-box{padding:10px 8px;border-radius:10px;border:1px solid #ff2a8566;background:radial-gradient(circle at 50% 0%,#240d30 0%,#090710 80%);display:grid;gap:7px;text-align:center}
    #zxPanel .key-title{font-family:'Orbitron',sans-serif;font-size:9px;font-weight:900;letter-spacing:1.3px;background:linear-gradient(90deg,var(--p),#fff,var(--y));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    #zxPanel .key-input{width:100%;padding:7px 9px;border-radius:8px;border:1.5px solid #ffe60066;background:#120b1c;color:#fff;font-family:'Orbitron',sans-serif;font-size:10px;text-align:center;letter-spacing:1.1px;outline:none}
    #zxPanel .period{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:9px;background:linear-gradient(135deg,#180b20,#0a0912);border:1px solid #ff2a8544}
    #zxPanel .label{font-size:7.5px;letter-spacing:1.2px;color:#d0a8c0;font-weight:700}
    #zxPanel .pid{font-family:'Orbitron',sans-serif;font-size:9px;font-weight:800;color:#fff;margin-top:2px}
    #zxPanel .timer{font-family:'Orbitron',sans-serif;font-size:15px;font-weight:900;margin-top:1px;background:linear-gradient(90deg,var(--y),#ff77b7);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    #zxPanel .result{min-height:94px;border-radius:10px;padding:8px;border:1px solid #ffe60066;background:radial-gradient(circle at 50% 50%,#1d1026 0%,#090710 75%);display:grid;place-items:center;text-align:center;position:relative;overflow:hidden}
    #zxCanvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
    #zxFlash{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:4;background:radial-gradient(circle,#fff 0%,var(--y) 35%,var(--p) 75%,transparent 100%)}
    #zxFlash.boom{animation:zxBoom .45s ease-out forwards}
    @keyframes zxBoom{0%{opacity:.95}30%{opacity:.7}100%{opacity:0}}
    #zxPanel .title{font-family:'Orbitron',sans-serif;font-size:7.5px;letter-spacing:1.6px;color:#e0b8cf;font-weight:800;position:relative;z-index:2}
    #zxPanel .value-wrap{display:flex;align-items:center;justify-content:center;gap:8px;margin:4px 0;position:relative;z-index:2}
    #zxPanel .value{font-family:'Russo One',sans-serif;font-size:26px;letter-spacing:1.6px;transform:skewX(-10deg);display:inline-block;padding:0 4px;background:linear-gradient(180deg,#fff 0%,#fff394 38%,var(--y) 60%,var(--p) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2.5px 0 #3a0720) drop-shadow(0 0 12px #ffe600aa)}
    #zxPanel .value.ready-txt{font-size:22px;letter-spacing:2.4px;background:linear-gradient(90deg,var(--p),#fff,var(--y));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
    #zxPanel .value.slam{animation:zxSlam .42s cubic-bezier(.15,1.45,.3,1) both}
    @keyframes zxSlam{0%{opacity:0;transform:skewX(-18deg) scale(2.5)}60%{opacity:1;transform:skewX(-6deg) scale(.9)}100%{opacity:1;transform:skewX(-10deg) scale(1)}}
    #zxPanel .dots{display:flex;flex-direction:column;gap:4px}
    #zxPanel .dot{width:10px;height:10px;border-radius:50%;border:1px solid #fff8;box-shadow:0 0 10px currentColor}
    #zxPanel .sub{font-size:8.5px;color:#bfa3b5;position:relative;z-index:2}
    #zxPanel .scramble{font-family:'Russo One',sans-serif;font-size:23px;letter-spacing:2px;transform:skewX(-10deg);color:var(--y);margin:4px 0;text-shadow:2.5px 0 var(--p),-2.5px 0 var(--c),0 0 14px var(--y);position:relative;z-index:2}
    #zxPanel .scan{height:2.5px;width:155px;background:#ffffff1a;margin:5px auto 0;border-radius:4px;overflow:hidden;position:relative;z-index:2}
    #zxPanel .scan i{display:block;width:50%;height:100%;background:linear-gradient(90deg,transparent,var(--p),#fff,var(--y),transparent);animation:zxScan .55s linear infinite}
    @keyframes zxScan{from{transform:translateX(-120%)}to{transform:translateX(240%)}}
    #zxPanel .primary{border:0;border-radius:9px;padding:9.5px;cursor:pointer;width:100%;font-family:'Orbitron',sans-serif;font-weight:900;letter-spacing:1.1px;font-size:10px;background:linear-gradient(110deg,var(--p),#ff6ab0,var(--y));color:#12050c}
    #zxPanel .foot{display:flex;justify-content:space-between;color:#b897ad;font-size:8px;font-weight:700}
    #zxFab{position:fixed;z-index:2147483647;top:16px;left:12px;width:46px;height:46px;border-radius:50%;border:2px solid var(--y);padding:0;overflow:hidden;background:#16081e;cursor:grab;touch-action:none;display:grid;place-items:center}
    .zx-hidden{display:none!important}
  `;
  document.head.appendChild(style);

  const root=document.createElement('div');
  root.innerHTML=`
    <section id="zxPanel">
      <div class="inner">
        <header id="zxHead">
          <div class="brand"><span>⚡</span> NEZUKO × ZEXI <span class="tag">AUTO</span></div>
          <div class="actions">
            <button class="icon" id="zxSnd">🔊</button>
            <button class="icon" id="zxMin">−</button>
          </div>
        </header>
        <div class="content">
          <div id="zxGate" class="key-box">
            <div class="key-title">🔐 ENTER VIP ACCESS KEY</div>
            <input type="text" id="zxKeyIn" class="key-input" placeholder="ZEXI-VIP-XXXX">
            <button class="primary" id="zxUnlock">⚡ UNLOCK PANEL</button>
            <div id="zxKeyMsg" style="font-size:8px;color:#ff7aa8">Enter key provided by Zexi</div>
          </div>
          <div id="zxApp" class="zx-hidden" style="display:grid;gap:7px">
            <div class="period">
              <div><div class="label">LIVE PERIOD</div><div class="pid" id="zxPid">----------------</div></div>
              <div style="text-align:right"><div class="label">TIME LEFT</div><div class="timer" id="zxTimer">00:59</div></div>
            </div>
            <div class="result" id="zxBox">
              <canvas id="zxCanvas"></canvas>
              <div id="zxFlash"></div>
              <div id="zxReady"><div class="title">THUNDERCLAP ENGINE</div><div class="value-wrap"><div class="value ready-txt">READY</div></div><div class="sub">Tap to strike 1Min prediction</div></div>
              <div id="zxLoad" class="zx-hidden"><div class="title">⚡ FIRST FORM: CHARGING…</div><div class="scramble" id="zxScram">GREEN 7</div><div class="scan"><i></i></div></div>
              <div id="zxDone" class="zx-hidden"><div class="title">⚡ THUNDER LOCKED</div><div class="value-wrap"><div class="value" id="zxVal"></div><div class="dots" id="zxDots"></div></div><div class="sub" id="zxSub">Auto-syncing win/loss…</div></div>
            </div>
            <button class="primary" id="zxNext">⚡ THUNDER STRIKE</button>
          </div>
          <div class="foot"><span>🌸 NEZUKO × ⚡ ZENITSU</span><span id="zxStat">AUTO-SYNC ON</span></div>
        </div>
      </div>
    </section>
    <button id="zxFab" class="zx-hidden"><img src="${BASE}/logo.png" style="width:100%;height:100%;object-fit:cover;border-radius:50%"></button>
  `;
  document.body.appendChild(root);

  const $=id=>document.getElementById(id);
  const panel=$('zxPanel'),fab=$('zxFab'),box=$('zxBox'),canvas=$('zxCanvas'),ctx=canvas.getContext('2d');
  let busy=false,drag=null,suppress=false,lastPid='',soundOn=true,sharedAC=null;
  const tune=new Audio(BASE+'/tune.mp3');

  function buzz(){
    if(!soundOn)return;
    try{
      if(!sharedAC)sharedAC=new (window.AudioContext||window.webkitAudioContext)();
      if(sharedAC.state==='suspended')sharedAC.resume();
      const now=sharedAC.currentTime;
      [0,0.13].forEach(o=>{
        const osc=sharedAC.createOscillator(),g=sharedAC.createGain();
        osc.type='sawtooth';osc.frequency.setValueAtTime(165,now+o);osc.frequency.exponentialRampToValueAtTime(110,now+o+0.09);
        g.gain.setValueAtTime(0.28,now+o);g.gain.exponentialRampToValueAtTime(0.001,now+o+0.1);
        osc.connect(g);g.connect(sharedAC.destination);osc.start(now+o);osc.stop(now+o+0.1);
      });
    }catch(e){}
  }
  function playTune(){
    if(!soundOn)return;
    try{tune.pause();tune.currentTime=0;const p=tune.play();if(p)p.catch(()=>{tune.load();tune.play().catch(()=>{})})}catch(e){}
  }
  $('zxSnd').onclick=()=>{soundOn=!soundOn;$('zxSnd').textContent=soundOn?'🔊':'🔇';if(!soundOn)tune.pause()};

  function bolt(heavy=false){
    canvas.width=box.clientWidth||220;canvas.height=box.clientHeight||94;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let i=0;i<(heavy?5:2);i++){
      ctx.beginPath();
      let x=Math.random()*canvas.width,y=0;ctx.moveTo(x,y);
      for(let s=1;s<=6;s++){x+=(Math.random()-.5)*35;y=(canvas.height/6)*s;ctx.lineTo(x,y)}
      ctx.strokeStyle=i%2?'#ff2a85':'#ffe600';ctx.lineWidth=heavy?3:1.8;ctx.stroke();
    }
    setTimeout(()=>ctx.clearRect(0,0,canvas.width,canvas.height),heavy?220:110);
  }

  function unlock(){$('zxGate').classList.add('zx-hidden');$('zxApp').classList.remove('zx-hidden')}
  if(localStorage.getItem(AUTH_KEY)==='1')unlock();
  $('zxUnlock').onclick=()=>{
    if(VALID_KEYS.includes($('zxKeyIn').value.trim().toUpperCase())){localStorage.setItem(AUTH_KEY,'1');unlock()}
    else $('zxKeyMsg').textContent='❌ Invalid Key!';
  };

  function getTimeState(){
    const now=new Date();
    const y=now.getUTCFullYear(),m=String(now.getUTCMonth()+1).padStart(2,'0'),d=String(now.getUTCDate()).padStart(2,'0');
    const mins=now.getUTCHours()*60+now.getUTCMinutes()+1;
    return {pid:`${y}${m}${d}10001${String(mins).padStart(4,'0')}`,secLeft:59-now.getUTCSeconds()};
  }

  function store(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}}
  function save(x){try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}}

  function show(res,fx=false){
    $('zxReady').classList.add('zx-hidden');$('zxLoad').classList.add('zx-hidden');$('zxDone').classList.remove('zx-hidden');
    $('zxVal').textContent=`${res.size} ${res.number}`;
    const map={0:['#ff3b5c','#a855f7'],5:['#22c55e','#a855f7'],1:['#22c55e'],3:['#22c55e'],7:['#22c55e'],9:['#22c55e'],2:['#ff3b5c'],4:['#ff3b5c'],6:['#ff3b5c'],8:['#ff3b5c']};
    $('zxDots').innerHTML=(map[res.number]||[]).map(c=>`<span class="dot" style="background:${c};color:${c}"></span>`).join('');
    $('zxNext').disabled=false;$('zxNext').textContent='⚡ VIEW LOCKED';
    if(fx){
      $('zxFlash').classList.remove('boom');panel.classList.remove('shake');$('zxVal').classList.remove('slam');
      void $('zxFlash').offsetWidth;
      $('zxFlash').classList.add('boom');panel.classList.add('shake');$('zxVal').classList.add('slam');
      bolt(true);
    }
  }

  function paint(pid){
    $('zxPid').textContent=pid;
    const locked=store()[pid];
    if(locked){show(locked,false);return}
    $('zxReady').classList.remove('zx-hidden');$('zxDone').classList.add('zx-hidden');$('zxLoad').classList.add('zx-hidden');
    $('zxNext').disabled=false;$('zxNext').textContent='⚡ THUNDER STRIKE';
  }

  $('zxNext').onclick=()=>{
    if(busy)return;
    const {pid}=getTimeState();
    const old=store()[pid];
    if(old){buzz();show(old,true);return}
    busy=true;playTune();
    $('zxNext').disabled=true;$('zxNext').textContent='⚡ CHARGING…';
    $('zxReady').classList.add('zx-hidden');$('zxDone').classList.add('zx-hidden');$('zxLoad').classList.remove('zx-hidden');
    const iv=setInterval(()=>{
      const rn=Math.floor(Math.random()*10);
      $('zxScram').textContent=([1,3,5,7,9].includes(rn)?'GREEN ':'RED ')+rn;
      bolt(false);
    },85);
    setTimeout(async()=>{
      clearInterval(iv);busy=false;
      const cur=getTimeState().pid;
      if(cur!==pid){paint(cur);return}
      try{
        const r=await fetch(`${FB}/predictions/${pid}.json`);
        let res=await r.json();
        if(!res||!res.size){
          const n=Math.floor(Math.random()*10);
          res={number:n,size:[1,3,5,7,9].includes(n)?'GREEN':'RED',period:pid,time:new Date().toISOString()};
          await fetch(`${FB}/predictions/${pid}.json`,{method:'PUT',body:JSON.stringify(res)});
        }
        const d=store();d[pid]=res;save(d);show(res,true);
      }catch(e){}
    },TUNE_DROP_MS);
  };

  // AUTO-SCRAPER: Reads visible WinGo history rows on the page and updates WIN/LOSS in Firebase
  const syncedPeriods=new Set();
  setInterval(async()=>{
    try{
      const txt=document.body.innerText||'';
      const matches=txt.match(/202\d{14}\s+[0-9]\s+(?:Big|Small)/gi)||[];
      for(const row of matches.slice(0,5)){
        const parts=row.trim().split(/\s+/);
        const p=parts[0],num=parseInt(parts[1],10);
        if(!p||isNaN(num)||syncedPeriods.has(p))continue;
        syncedPeriods.add(p);
        const actualCol=[1,3,5,7,9].includes(num)?'GREEN':'RED';
        const r=await fetch(`${FB}/predictions/${p}.json`);
        const pred=await r.json();
        if(pred&&pred.size&&!pred.status){
          const status=(pred.size===actualCol)?'WIN':'LOSS';
          await fetch(`${FB}/predictions/${p}.json`,{
            method:'PATCH',
            body:JSON.stringify({actual_color:actualCol,actual_number:num,status,checked_at:new Date().toISOString()})
          });
          $('zxStat').textContent=`LAST: ${status} ✓`;
        }
      }
    }catch(e){}
  },4000);

  // Dragging
  function clamp(el,x,y){
    el.style.left=Math.min(Math.max(6,x),Math.max(6,innerWidth-el.offsetWidth-6))+'px';
    el.style.top=Math.min(Math.max(6,y),Math.max(6,innerHeight-el.offsetHeight-6))+'px';
  }
  $('zxMin').onclick=()=>{const r=panel.getBoundingClientRect();fab.classList.remove('zx-hidden');clamp(fab,r.left,r.top);panel.classList.add('zx-hidden')};
  fab.onclick=()=>{if(!suppress){const r=fab.getBoundingClientRect();panel.classList.remove('zx-hidden');clamp(panel,r.left,r.top);fab.classList.add('zx-hidden')}};
  function start(e,el){if(el===panel&&(e.target.closest('button')||e.target.closest('input')))return;const r=el.getBoundingClientRect();drag={el,x:e.clientX,y:e.clientY,l:r.left,t:r.top};suppress=false}
  $('zxHead').onpointerdown=e=>start(e,panel);fab.onpointerdown=e=>start(e,fab);
  addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)suppress=true;if(suppress)clamp(drag.el,drag.l+dx,drag.t+dy)});
  addEventListener('pointerup',()=>{drag=null;setTimeout(()=>suppress=false,0)});

  setInterval(()=>{
    const {pid,secLeft}=getTimeState();
    $('zxTimer').textContent='00:'+String(secLeft).padStart(2,'0');
    if(pid!==lastPid){lastPid=pid;paint(pid)}
  },500);
})();
