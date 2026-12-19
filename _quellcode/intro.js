// Intro: Karte vom Standort zum Haus, Kamerafahrt, danach Zukunftsbild mit „Warriors“
import L from 'leaflet';

const HOUSE = [55.78919, 8.24104];
const KIEL = [54.3233, 10.1228];
const TRACK = '1sWeSMifj6Z6kZyI6z3bRc';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function locate() {
  return new Promise((res) => {
    if (!navigator.geolocation) return res(null);
    const t = setTimeout(() => res(null), 5000);
    navigator.geolocation.getCurrentPosition((p) => { clearTimeout(t); res([p.coords.latitude, p.coords.longitude]); }, () => { clearTimeout(t); res(null); }, { timeout: 4500, maximumAge: 6e5 });
  });
}
async function route(a) {
  // Start auf ca. 1 km gerundet, damit der genaue Standort nicht beim Routendienst landet
  const r2 = (x) => Math.round(x * 100) / 100;
  try {
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 6000);
    const j = await (await fetch(`https://router.project-osrm.org/route/v1/driving/${r2(a[1])},${r2(a[0])};${HOUSE[1]},${HOUSE[0]}?overview=full&geometries=geojson`, { signal: ctl.signal })).json();
    const rt = j.routes && j.routes[0]; if (!rt) throw 0;
    return { pts: rt.geometry.coordinates.map(([x, y]) => [y, x]), km: rt.distance / 1000, min: rt.duration / 60 };
  } catch {
    const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60; pts.push([a[0] + (HOUSE[0] - a[0]) * t, a[1] + (HOUSE[1] - a[1]) * t]); }
    return { pts, km: null, min: null };
  }
}
// Spotify-iFrame-API: play() direkt nach dem Öffnen; klappt das nicht (Autoplay-Sperre), erscheint ein Abspielknopf
function spApi() {
  return new Promise((res,reject) => {
    if (window.SpotifyIframeApi) return res(window.SpotifyIframeApi);
    window.onSpotifyIframeApiReady = (api) => { window.SpotifyIframeApi = api; res(api); };
    if (!document.getElementById('spapi')) { const sc = document.createElement('script'); sc.id = 'spapi'; sc.src = 'https://open.spotify.com/embed/iframe-api/v1'; sc.async = true; sc.onerror=()=>{sc.remove();reject(new Error('Spotify'));}; document.head.appendChild(sc); }
  });
}
const VOCAL_MS=30900;
// Preview starts on the first chorus. Its repeat is 43.16 - 30.97 seconds later.
const PREVIEW_CUE_MS=12190;
const ZOOM_MS=7200, APPROACH_MS=8050;
function vocalClock(){
  let sample=null, preview=true;
  return {
    update(data){
      if(!data)return;
      const {isPaused,isBuffering,position,duration,playingURI}=data;
      if(duration>0)preview=duration<=VOCAL_MS+2000;
      const valid=!isPaused && !isBuffering && Number.isFinite(position) && position>=0 &&
        (!playingURI || playingURI.endsWith(TRACK));
      sample=valid?{position,at:performance.now()}:null;
    },
    isPreview(){return preview;},
    left(){
      if(!sample)return null;
      const pos=sample.position+performance.now()-sample.at;
      return (preview?PREVIEW_CUE_MS:VOCAL_MS)-pos;
    }
  };
}
// Full tracks start during the route, preview playback starts with the zoom.
function music(el, isDone, clock, reduced) {
  const box=el.querySelector('#inSp'), player=el.querySelector('.in-music');
  const btn=el.querySelector('#inPlay');
  let ready=false, full=false, flying=false, requested=false, playing=false, fallback=false;
  // Keep the player laid out while it loads. Some browsers defer hidden frames.
  function nativePlayer(){
    if(isDone() || fallback || playing)return;
    fallback=true;
    try{el._sp?.destroy?.();}catch{}
    el._sp=null;
    btn.hidden=true;
    const iframe=document.createElement('iframe');
    iframe.title='Warriors · Imagine Dragons';
    iframe.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
    iframe.src='https://open.spotify.com/embed/track/'+TRACK+'?theme=0';
    iframe.width='100%';iframe.height='80';
    player.querySelector('.in-embed').replaceChildren(iframe);
  }
  function play(){
    if(!ready || isDone() || fallback)return;
    requested=true;
    try{Promise.resolve(el._sp.play()).catch(()=>{if(!playing)btn.hidden=false;});}
    catch{btn.hidden=false;}
    setTimeout(()=>{if(!playing && !isDone() && !fallback)btn.hidden=false;},1200);
  }
  function playWhenDue(){
    if(!requested && (flying || (full && !reduced)))play();
  }
  btn.onclick=()=>{btn.hidden=true;play();};
  const timeout=setTimeout(()=>{if(!ready)nativePlayer();},6500);
  spApi().then(api=>{
    if(isDone() || fallback)return;
    api.createController(box,{uri:'spotify:track:'+TRACK,width:'100%',height:80,theme:'dark'},c=>{
      if(isDone() || fallback){c.destroy?.();return;}
      el._sp=c;
      c.addListener('playback_update',({data})=>{
        if(!data || isDone() || fallback)return;
        if(data.duration>0)full=data.duration>VOCAL_MS+2000;
        if(!data.isPaused && !data.isBuffering && data.position>0){
          requested=true;playing=true;btn.hidden=true;
        }
        clock.update(data);
        playWhenDue();
      });
      c.addListener('ready',()=>{
        if(fallback || isDone())return;
        clearTimeout(timeout);ready=true;playWhenDue();
      });
    });
  }).catch(nativePlayer);
  return ()=>{flying=true;playWhenDue();};
}
const fmtMin = (m) => { const h = Math.floor(m / 60), r = Math.round(m % 60); return h ? `${h} Std ${r} Min` : `${r} Min`; };

function css() {
  return new Promise((res) => {
    if (document.getElementById('lfcss')) return res();
    const l = document.createElement('link'); l.id = 'lfcss'; l.rel = 'stylesheet'; l.href = 'leaflet.css?v=1';
    l.onload = l.onerror = () => res(); document.head.appendChild(l); setTimeout(res, 3000);
  });
}
// Perspective flight in metres. The doorway sits in the z=0 plane.
function houseFrame(canvas, ctx, t, room) {
  const W=canvas.width, H=canvas.height, u=1-t;
  const f=Math.min(H*.94,W*.99), x=-8*u**3+1.6*u*u, y=1.55+41*u**4.25+24*u**8, z=3.55-6*u-21*u*u;
  const pitch=Math.atan2(y-1.55,Math.max(3,3-z));
  const co=Math.cos(pitch), si=Math.sin(pitch);
  const camera=([a,b,c])=>[a-x,(b-y)*co+(c-z)*si,(c-z)*co-(b-y)*si];
  const screen=([a,b,d])=>[W/2+f*a/d,H/2-f*b/d];
  const point=(a,b,c)=>screen(camera([a,b,c]));
  function face(color,...vertices) {
    // Clip at the near plane so the door frame passes around the lens.
    const vs=vertices.map(camera), near=.075;
    let prev=vs[vs.length-1], first=true;
    ctx.beginPath();
    function add(p) {
      const [a,b]=screen(p);
      if(first) ctx.moveTo(a,b); else ctx.lineTo(a,b);
      first=false;
    }
    for(const v of vs) {
      if((prev[2]>=near)!==(v[2]>=near)) {
        const a=(near-prev[2])/(v[2]-prev[2]);
        add(prev.map((n,i)=>n+a*(v[i]-n)));
      }
      if(v[2]>=near) add(v);
      prev=v;
    }
    if(!first){ctx.closePath();ctx.fillStyle=color;ctx.fill();}
  }
  const front=(a,b,c,w,h,col)=>face(col,[a,b,c],[a+w,b,c],[a+w,b+h,c],[a,b+h,c]);
  const floor=(a,c,w,d,b,col)=>face(col,[a,b,c],[a+w,b,c],[a+w,b,c+d],[a,b,c+d]);
  function light(a,b,c,r,col) {
    const p=camera([a,b,c]); if(p[2]<.3)return;
    const [i,j]=screen(p), size=Math.min(f*r/p[2],W);
    const g=ctx.createRadialGradient(i,j,0,i,j,size);
    g.addColorStop(0,col);g.addColorStop(1,'#ffb65600');
    ctx.fillStyle=g;ctx.fillRect(i-size,j-size,2*size,2*size);
  }
  const grad=(a,b,colors)=>{
    const g=ctx.createLinearGradient(0,a,0,b);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  };
  ctx.fillStyle=grad(0,H*.62,['#08192e','#39627a','#ffc78e']);ctx.fillRect(0,0,W,H);
  let seed=127;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function pine(a,c,h){
    const p=camera([a,0,c]);
    if(p[2]<1 || (Math.abs(p[0])-h*.35)*f>W*.58*(p[2]+h*.3))return;
    floor(a-h*.21,c-h*.24,h*.5,h*.58,.01,'#081b2470');
    for(let i=0;i<3;i++){
      const b=h*(.04+i*.23), r=h*(.27-i*.052);
      face(['#0b2630','#103542','#1c464a'][i],[a-r,b,c],[a,b+h*.50,c],[a+r,b,c],[a,b+.05*h,c-r]);
      face('#051b2859',[a,b+.05*h,c-r],[a,b+h*.5,c],[a+r,b,c]);
    }
  }
  if(z<0){
    floor(-260,-130,520,440,0,grad(0,H,['#40666a','#34594a','#102c33']));
    // A coastal strip of fields and the access lane behind the property.
    for(let i=0;i<6;i++)floor(-140,23+i*13,280,12.5,.01,i%2?'#546c52':'#486746');
    floor(-160,-35,320,7,.01,'#53636a');
    for(let j=-20;j<=20;j++)floor(j*6,-31.6,3,.14,.02,'#a9b5b4');
    floor(-5,-28,10,6,.02,'#a79986');
    for(const sign of [-1,1]) {
      for(let j=0;j<4;j++)floor(sign<0?-90:24,-22+j*10,66,9.7,.01,j%2?'#304d40':'#3e5b42');
      floor(sign<0?-19:13,-24,6,36,.01,'#274334');
    }
    for(let i=0;i<96;i++)pine(rand()*132-66,65-i*.47,5+rand()*12);
    for(let i=0;i<28;i++)pine((i%2?1:-1)*(13+rand()*10),18-i*.8,4+rand()*6);
    // Pale gravel court and the stone terrace along the house.
    floor(-13,-23,26,24,.01,grad(0,H,['#c7c0ad','#b4a590','#877360']));
    for(let i=0;i<300;i++){
      const a=rand()*25-12.5,c=-rand()*21;
      if(c<=z+.4)continue;
      const [l,h]=point(a,.02,c),r=Math.min(2,f*.023/(c-z));
      ctx.fillStyle=i%2?'#ffebc760':'#58483142';ctx.fillRect(l,h,r*1.6,r);
    }
    floor(-11,-3.9,22,4,.06,'#99897d');
    for(let i=0;i<8;i++)floor(-11,-3.9+i*.5,22,.012,.07,'#675958');
    for(let i=-21;i<=21;i++)floor(i*.5,-3.9,.012,4,.07,'#675958');
    // Timber shelter across the yard.
    for(const a of [-12,-7])for(const c of [-13,-9])front(a,0,c,.24,2.4,'#64452c');
    floor(-12.4,-13.4,6,5,2.4,'#503930');
    for(let i=0;i<19;i++)floor(-12.4+i*.31,-13.4,.035,5,2.42,'#745440');
  }
  // Render the hall through the entrance, then pass between the timber posts.
  if(t>.29){
  floor(-11,-.04,22,9,.08,grad(H*.48,H,['#442e29','#986748','#342321']));
  for(let i=-12;i<=12;i++)floor(i*.38,0,.012,8,.09,'#60351c80');
  floor(-11,0,22,9,3.1,'#1c2430');
  front(-11,0,5.6,22,3.2,'#0e2032');
  const [left,top]=point(-2.87,3.11,5.5),[right,bottom]=point(2.87,.04,5.5);
  const w=right-left,h=bottom-top;
  if(room && w>0 && h>0){
    // Fill the rear opening without stretching the room or its furniture.
    const ratio=Math.max(w/room.width,h/room.height);
    ctx.drawImage(room,(room.width-w/ratio)*.5,(room.height-h/ratio)*.42,w/ratio,h/ratio,left,top,w,h);
    ctx.fillStyle=grad(top,bottom,['#07192f77','#08293b21','#05172c61']);
    ctx.fillRect(left,top,w,h);
  }else{
    // A lit LAN room also works when the photo has not loaded.
    front(-2.87,0,5.5,5.74,3.1,'#12273b');
    for(let j=-2;j<=2;j++){
      const m=j*1.1;
      front(m-.5,.8,5.48,1,.62,'#030915');
      front(m-.46,.84,5.46,.92,.54,grad(top,bottom,['#127d8e','#3586b3','#554098']));
      front(m-.04,.55,5.47,.08,.28,'#060915');
      light(m,1.12,5.44,.78,'#54eef53a');
      front(m-.012,2.38,5.45,.024,.72,'#090f16');
      front(m-.08,2.3,5.43,.16,.1,'#ffd397');
      light(m,2.3,5.43,.5,'#ffb65285');
    }
    front(-3,.5,5.4,6,.12,'#473731');
  }
  for(const s of [-1,1]){
    face('#423331',[1.24*s,0,0],[1.24*s,3.1,0],[3.25*s,3.1,5.6],[3.25*s,0,5.6]);
    for(let i=5;i>=0;i--){
      const a=s*(1.24+i*.33),c=i*.92;
      front(a-.065,0,c,.13,3.1,'#191d23');
      front(a-.03,.15,c,.06,2.72,'#865039');
      front(a-.012,.16,c,.024,2.67,'#c5814b');
      if(i%2===0){
        front(a-.055,1.77,c-.02,.11,.34,'#ffe7bb');
        light(a,1.94,c-.04,.6,'#ffaf53ac');
      }
    }
    face('#efac68',[1.1*s,.1,0],[1.13*s,.1,0],[2.82*s,.1,5.5],[2.78*s,.1,5.5]);
  }
  for(let i=5;i>=0;i--){
    const r=1.24+i*.33;
    front(-r,2.96,i*.92,2*r,.15,'#161f2b');
    if(i%2===1)front(-r,2.94,i*.92,2*r,.024,'#b3e8ec');
  }
  }
  if(z<0){
    const wall=grad(point(0,3.3,0)[1],point(0,0,0)[1],['#b98d73','#f3d9bb','#e7c2a8']);
    front(-11,0,0,9.78,3.4,wall);front(1.22,0,0,9.78,3.4,wall);
    front(-1.23,2.88,0,2.46,.55,'#847365');
    for(const sign of [-1,1]){
      for(let j=0;j<4;j++){
        const a=sign*(2.88+j*2.17);
        front(a-.78,.54,-.02,1.56,1.94,'#fff4dc');
        front(a-.68,.64,-.03,1.36,1.74,grad(point(a,2.4,0)[1],point(a,.6,0)[1],['#354352','#7a6155','#f1b265']));
        front(a-.04,.6,-.04,.08,1.8,'#fff6de');
        for(const b of [1.18,1.78])front(a-.7,b,-.04,1.4,.065,'#fff6de');
        front(a-.85,.48,-.05,1.7,.1,'#ece0ca');
        light(a,1.4,-.08,1.75,'#ffb65c25');
      }
      front(sign*1.27-.08,0,-.05,.16,2.92,'#fff4de');
      front(sign*1.51-.09,1.96,-.08,.18,.36,'#fff4c2');
      light(sign*1.51,2.13,-.1,1.25,'#ffb43ebb');
    }
    front(-1.36,2.87,-.06,2.72,.14,'#fff1d2');
    front(-1.36,2.85,-.07,2.72,.024,'#ffdf97');
    const roof=(a,w,col,lo=0,hi=1)=>{
      const p=(l,h)=>[l,3.25+2.85*h,-.42+5.12*h];
      face(col,p(a,lo),p(a+w,lo),p(a+w,hi),p(a,hi));
    };
    if(y>6.1)face('#72382c',[-11.4,6.1,4.7],[11.4,6.1,4.7],[11.4,3.25,10],[-11.4,3.25,10]);
    roof(-11.4,22.8,grad(point(0,6.1,4.7)[1],point(0,3.25,-.42)[1],['#a34e38','#ce6c49','#943b30']));
    if(z<-.42 && point(0,3.25,-.42)[1]>-H*.1)for(let j=0;j<114;j++){
      roof(-11.4+j*.20,.042,'#6726218c');
      roof(-11.36+j*.20,.029,'#ffc39982');
    }
    for(let j=0;j<19;j++)roof(-11.4,22.8,'#63241970',j/19,j/19+.009);
    for(const a of [-8.7,1.9,5.9]){
      roof(a-.58,1.16,'#423633',.26,.64);
      roof(a-.52,1.04,'#e1d6c6',.27,.63);
      roof(a-.45,.9,'#354554',.29,.61);
      roof(a-.45,.9,'#7a97a8',.52,.60);
    }
    front(-11.4,3.16,-.42,22.8,.14,'#efe5d3');
    // Pendants follow the sagging wire along the eaves.
    for(let i=-16;i<=16;i++){
      const a=i*.68,b=2.92+.19*Math.cos(i*Math.PI/4);
      const next=2.92+.19*Math.cos((i+1)*Math.PI/4);
      if(i!==16)face('#323034',[a,b,-.44],[a+.68,next,-.44],[a+.68,next+.02,-.44],[a,b+.02,-.44]);
      front(a-.042,b-.095,-.45,.084,.093,'#fff4cf');
      light(a,b-.04,-.46,.26,'#ffbc5ac0');
    }
    // Low grey slatted fences with white uprights, leaving the gate clear.
    for(const sign of [-1,1]){
      const a=sign<0?-10.9:1.9;
      front(a,0,-3.8,9,1.05,'#666971');
      for(let j=0;j<9;j++)front(a,.09+j*.11,-3.81,9,.022,'#898b90');
      for(let j=0;j<=5;j++)front(a+j*1.8-.06,0,-3.82,.12,1.17,'#fff2dc');
      front(a,1.03,-3.84,9,.06,'#dcd6cb');
      for(let i=0;i<5;i++)pine(sign*(10+i*1.5),-6-i*3,4+rand()*3);
      for(let i=0;i<6;i++){
        const a=sign*(1.8+i*.36),c=-3.9-i*2.7;
        front(a-.09,0,c,.18,.7,'#162330');
        front(a-.08,.5,c-.025,.16,.12,'#ffe4b2');
        light(a,.56,c-.04,.68,'#ffad5fbb');
      }
    }
  }
  const shade=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.hypot(W,H)*.54);
  shade.addColorStop(.4,'#01142000');shade.addColorStop(1,'#011420a0');
  ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
}


// The pivot is the rounded end of the prop, in the coordinates of the original photo.
function crewGag(photo, root) {
  const prop=document.createElement('div');
  prop.className='crew-prop';
  prop.setAttribute('aria-hidden','true');
  prop.innerHTML=`<svg viewBox="0 0 220 86" width="100%" height="100%">
    <defs>
      <linearGradient id="toyPink" x2="0" y2="1">
        <stop stop-color="#ff74c7"/><stop offset=".24" stop-color="#ffb5e3"/>
        <stop offset=".47" stop-color="#ff49ac"/><stop offset="1" stop-color="#bc096a"/>
      </linearGradient>
    </defs>
    <g fill="url(#toyPink)" stroke="#94115b" stroke-width="3">
      <path d="M25 21 Q108 6 188 23 L194 61 Q123 52 28 65Z"/>
      <path d="M45 15 Q55 42 45 67 C27 75 2 65 2 43 C2 24 20 12 45 15Z"/>
      <path d="M185 23 Q199 21 199 7 Q207 -1 216 9 L216 77 Q208 86 199 79 Q198 65 185 61Z"/>
    </g>
    <path d="M13 35 Q21 23 32 25 M61 27 Q121 20 169 30" stroke="#fff" opacity=".7" stroke-width="5" stroke-linecap="round" fill="none"/>
  </svg>`;
  prop.style.opacity='0';
  root.appendChild(prop);
  let frame, start;
  function draw(now) {
    if(!root.isConnected || calm()){prop.remove();return;}
    if(start===undefined)start=now;
    const age=now-start;
    if(age>=4900){prop.remove();return;}
    const box=photo.getBoundingClientRect();
    const fit=getComputedStyle(photo).objectFit==='contain'?Math.min:Math.max;
    const scale=fit(box.width/1672,box.height/941);
    const tx=box.left+(box.width-1672*scale)*.5+875*scale;
    const ty=box.top+(box.height-941*scale)*.46+271*scale;
    const size=3*Math.max(58,Math.min(230,216*scale));
    const travel=Math.min(size,root.clientWidth*.55);
    const t=Math.min(1,age/3200), q=Math.max(0,(age-3650)/1250);
    const arc=Math.min(ty*.55,160*scale);
    const x=tx+(root.clientWidth+size*.06-tx)*(1-t)+travel*q*1.35;
    const y=ty+(1-t)*travel*.38-4*arc*t*(1-t)+travel*(3.25*q*q-1.42*q);
    const turn=-12+9*Math.sin(t*Math.PI)+q*260;
    // Keep the tip (2,43) fixed at the forehead for a complete contact frame.
    const tip=size*2/220;
    const squish=age>=3200 && age<3650 ? 1-.08*Math.sin((age-3200)*Math.PI/450) : 1;
    prop.style.width=size+'px';
    prop.style.transformOrigin=`${tip}px 50%`;
    prop.style.transform=`translate3d(${x-tip}px,${y}px,0) translateY(-50%) rotate(${turn}deg) scaleX(${squish})`;
    prop.style.opacity=String(Math.min(1,4*(1-q)));
    frame=requestAnimationFrame(draw);
  }
  frame=requestAnimationFrame(draw);
  return ()=>{cancelAnimationFrame(frame);prop.remove();};
}

// Schluss: nach der Ankunft das Gruppenfoto (crew) mit langsamem Zoom.
// Lädt es nicht, bleibt es beim bisherigen Abschlussbild (img) mit Text.
const calm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export async function dkIntro({ img, crew, countdown, onClose, member=false }) {
  // Gruppenfoto sofort vorladen und dekodieren, damit die Überblendung ohne Ruckeln startet
  let crewOk = null; const crewEl = crew ? new Image() : null;
  if (crewEl) { crewEl.alt = 'Die pYo-Crew im LAN-Raum'; crewEl.decoding = 'async'; crewEl.src = crew; (crewEl.decode ? crewEl.decode() : new Promise((r, j) => { crewEl.onload = r; crewEl.onerror = j; })).then(() => { crewOk = true; }, () => { crewOk = false; }); }
  const interior=new Image();
  let room=null;
  interior.decoding='async';
  interior.onload=()=>{room=interior;};
  interior.src='img/haus-raum.jpg';
  await css();
  if (document.getElementById("intro")) return;
  const el = document.createElement('div'); el.id = 'intro';
  el.innerHTML = `<div class="in-map" id="inMap"></div>
    <div class="in-top"><span class="in-logo">DK <b>27</b></span><button type="button" class="in-skip" data-x>Überspringen ✕</button></div>
    <div class="in-card" id="inCard"><small>Unterwegs nach</small><b>Nørre Nebel</b><span id="inInfo">Standort wird gesucht …</span></div>
    <div class="in-final" id="inFinal"><div class="in-img" style="background-image:url('${img}')"></div><div class="in-shade"></div>
      <div class="in-txt"><small>Ostern 2027 · Westjütland</small><h1>Dänemark <span>2027</span></h1>${countdown || ''}<button type="button" class="btn gold" data-x>Zur Seite</button></div>
      ${crewEl ? `<div class="in-crew" id="inCrew"><div class="in-crew-bg" style="background-image:url('${crew}')"></div><div class="in-crew-body"><div class="in-crew-pic" id="inCrewPic"></div><div class="in-crew-shade"></div>
        <div class="in-txt2"><small>29.03. – 05.04.2027 · Houstrup · Westjütland</small>${countdown || ''}<button type="button" class="btn gold" data-x>Zur Seite</button></div></div></div>` : ''}</div>
    <div class="in-music"><div class="in-embed"><div id="inSp"></div></div>
      <div class="in-controls"><button type="button" id="inPlay" hidden>▶ Musik starten</button>
      <a href="https://open.spotify.com/track/${TRACK}" target="_blank" rel="noopener">Warriors auf Spotify ↗</a></div></div>`;
  document.body.appendChild(el);
  let done = false, map, frameId, stopGag;
  const timers = [];
  const card = el.querySelector('#inCard');
  const final = el.querySelector('#inFinal');
  final.inert = true;
  const release = () => { if (map) { map.stop(); map.remove(); map=null; } };
  if (crewEl) el.querySelector('#inCrewPic').appendChild(crewEl);
  const close = () => { if (done) return; done = true; stopGag?.(); cancelAnimationFrame(frameId); timers.forEach(clearTimeout); release(); el.classList.add('out'); try { el._sp && el._sp.pause(); } catch {} setTimeout(() => { el.remove(); onClose && onClose(); }, 450); document.removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key);
  el.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) close(); });
  requestAnimationFrame(() => el.classList.add('in'));
  const clock=vocalClock();
  const startPreview=music(el,()=>done,clock,calm());
  let synced=false;

  function finish() {
    if(done || el.classList.contains('final')) return;
    if(crewOk) el.classList.add('crew','crew-now');
    final.inert=false;
    el.classList.add('final');
    startPreview(); // Also cover reduced motion and unavailable maps.
    if(member && crewOk && !calm()){
      // Let the final dissolve finish, then leave the photo still for five seconds.
      timers.push(setTimeout(()=>{
        if(!done && !calm()) stopGag=crewGag(crewEl,el);
      },el.classList.contains('approach')?5700:6600));
    }
    timers.push(setTimeout(() => {
      release();
      el.querySelector('.in-flight')?.remove();
    },1500));
  }
  async function approach() {
    if (crewEl) for(let i=0;i<10 && crewOk===null;i++){await wait(150); if(done)return;}
    if (!crewOk || calm()) return finish();
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx) return finish();
    canvas.className='in-flight';
    canvas.setAttribute('aria-hidden','true');
    el.insertBefore(canvas,final);
    let start, target, width, height, last=0;
    let anchorTime, anchorProgress, cueLeft, deadline, lastFrame;
    let hall;
    const draw=now=>{
      if(done)return;
      try{
        if(start===undefined) start=now;
        if(width!==el.clientWidth || height!==el.clientHeight){
          width=el.clientWidth; height=el.clientHeight;
          const scale=Math.min(devicePixelRatio||1, 1500/Math.max(width,height));
          canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
          const box=crewEl.getBoundingClientRect();
          const contain=getComputedStyle(crewEl).objectFit==='contain';
          const ratio=(contain?Math.min:Math.max)(box.width/crewEl.naturalWidth,box.height/crewEl.naturalHeight);
          const w=crewEl.naturalWidth*ratio, h=crewEl.naturalHeight*ratio;
          target={x:(box.left+(box.width-w)*.5)*scale,y:(box.top+(box.height-h)*.46)*scale,w:w*scale,h:h*scale};
        }
        // Lock the camera to the first actual playback sample, including a manual
        // retry during the flight. Preserve progress instead of restarting the zoom.
        const elapsed=now-start, remaining=clock.left();
        if(anchorTime===undefined && remaining!==null && remaining>0 &&
           (synced || clock.isPreview()) && remaining<=PREVIEW_CUE_MS+100 && last<.95){
          anchorTime=now;anchorProgress=last;cueLeft=remaining;
        }
        const aligned=anchorTime!==undefined;
        // Smooth small timestamp jumps from the player without accumulating drift.
        const dt=Math.max(0,now-(lastFrame??now));lastFrame=now;
        if(!aligned)deadline=start+5300;
        else if(now===anchorTime)deadline=now+cueLeft;
        else if(remaining!==null){
          const error=remaining-(deadline-now);
          deadline+=Math.abs(error)>450 || remaining<200 ? error : error*(1-Math.exp(-dt/180));
        }
        const msLeft=deadline-now;
        const fraction=aligned ? 1-(1-anchorProgress)*msLeft/cueLeft : elapsed/5300;
        const t=elapsed>18000 ? 1 : Math.max(last,Math.min(1,fraction));
        last=t;
        const smooth=v=>v*v*(3-2*v);
        // Gentle bank on approach, level out before the door.
        const path=.89*(t+.065*Math.sin(t*Math.PI));
        ctx.save();
        ctx.translate(canvas.width/2,canvas.height/2);
        ctx.rotate(-.05*Math.sin(t*2*Math.PI)*(1-t)**2);
        const overscan=1+.1*(1-t)**2;
        ctx.scale(overscan,overscan);
        ctx.translate(-canvas.width/2,-canvas.height/2);
        if(hall===undefined && path>.29) hall=room;
        houseFrame(canvas,ctx,path,hall);
        ctx.restore();
        // Keep the room in view until the musical cue.
        const fade=t===1 ? 1 : smooth(Math.max(0,Math.min(1,1-msLeft/490)));
        if(fade>0){
          ctx.save();
          ctx.globalAlpha=fade;
          if(target.h<canvas.height || target.w<canvas.width){
            ctx.fillStyle='#061320';ctx.fillRect(0,0,canvas.width,canvas.height);
          }
          const push=1+.022*(1-fade);
          ctx.drawImage(crewEl,target.x-.5*target.w*(push-1),target.y-.5*target.h*(push-1),target.w*push,target.h*push);
          ctx.restore();
        }
        if(t===1)canvas.dataset.revealed='yes';
        canvas.style.opacity=String(smooth(Math.min(1,elapsed/930)));
        if(t===1 || calm()) finish();
        else frameId=requestAnimationFrame(draw);
      }catch{finish();}
    };
    el.classList.add('approach');
    frameId=requestAnimationFrame(draw);
  }
  if(calm()){
    el.classList.add('calm');
    card.hidden=true;
    return approach();
  }
  try {
  map = L.map('inMap', { zoomControl: false, attributionControl: true, zoomSnap: 0.1, scrollWheelZoom: false, dragging: false, doubleClickZoom: false, touchZoom: false, keyboard: false }).setView([55,9], 4);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap-Mitwirkende' }).addTo(map);
  const glow = L.polyline([], { color: '#0ac8b9', weight: 9, opacity: 0.25 }).addTo(map);
  const line = L.polyline([], { color: '#c8aa6e', weight: 3.5, opacity: 1 }).addTo(map);
  timers.push(setTimeout(() => map?.invalidateSize(), 50));
  const house = L.marker(HOUSE, { icon: L.divIcon({ className: 'in-house', html: '<i></i><span>Unser Haus</span>', iconSize: [24, 24], iconAnchor: [12, 12] }) }).addTo(map);
  (async () => {
    const me = await locate(); if (done) return;
    const start = me || KIEL;
    const origin=L.marker(start, { icon: L.divIcon({ className: 'in-me', html: `<i></i><span>${me ? 'Du' : 'Kiel'}</span>`, iconSize: [18, 18], iconAnchor: [9, 9] }) }).addTo(map);
    map.flyToBounds(L.latLngBounds([start, HOUSE]), { padding: [60, 85], maxZoom:7.5, duration: 1.6 });
    const [r] = await Promise.all([route(start),wait(1650)]); if (done) return;
    document.getElementById('inInfo').textContent = r.km ? `${Math.round(r.km)} km · ${fmtMin(r.min)} Fahrt` : (me ? 'Luftlinie zu unserem Haus' : 'Auf nach Westjütland');

    const n=r.pts.length, began=performance.now();
    const traveler=L.circleMarker(start,{radius:6,color:'#fff6da',weight:2,fillColor:'#14c4ae',fillOpacity:1}).addTo(map);
    let progress=0, last=began;
    while(progress<1){
      if(done)return;
      const now=performance.now(), left=clock.left();
      if(left!==null && left>ZOOM_MS+APPROACH_MS+700 && progress<.98)synced=true;
      const routeLeft=synced && left!==null ? left-ZOOM_MS-APPROACH_MS-350 : (1-progress)*2100;
      const dt=now-last;last=now;
      progress=routeLeft<=dt || now-began>24000 ? 1 : Math.min(1,progress+(1-progress)*dt/routeLeft);
      const idx=(n-1)*progress, j=Math.floor(idx);
      const pt=r.pts[j].map((v,i)=>v+(r.pts[Math.min(n-1,j+1)][i]-v)*(idx-j));
      const seg=r.pts.slice(0,j+1);seg.push(pt);
      traveler.setLatLng(pt);line.setLatLngs(seg);glow.setLatLngs(seg);
      if(progress<1)await new Promise(resolve=>requestAnimationFrame(resolve));
    }
    traveler.remove();
    // Never magnify the route stroke or the house marker during the long zoom.
    el.classList.add('inbound');
    line.setStyle({opacity:0}); glow.setStyle({opacity:0});
    await wait(350); if(done)return;
    card.classList.add('arrive');
    line.remove(); glow.remove(); house.remove(); origin.remove();
    startPreview();
    const left=clock.left();
    const zoom=synced && left!==null ? Math.max(1300,Math.min(8500,left-APPROACH_MS)) : 3950;
    map.flyTo(HOUSE,18,{duration:(zoom+850)/1000});
    await wait(zoom); if(done)return;
    await approach();
  })().catch(finish);
  } catch { finish(); }
}
window.dkIntro = dkIntro;
