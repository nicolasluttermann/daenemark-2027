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
  return new Promise((res) => {
    if (window.SpotifyIframeApi) return res(window.SpotifyIframeApi);
    window.onSpotifyIframeApiReady = (api) => { window.SpotifyIframeApi = api; res(api); };
    if (!document.getElementById('spapi')) { const sc = document.createElement('script'); sc.id = 'spapi'; sc.src = 'https://open.spotify.com/embed/iframe-api/v1'; sc.async = true; document.head.appendChild(sc); }
  });
}
async function music(el, isDone) {
  const api = await spApi(); if (isDone()) return;
  const box = el.querySelector('#inSp'), btn = el.querySelector('#inPlay');
  api.createController(box, { uri: 'spotify:track:' + TRACK, width: '100%', height: 80, theme: 'dark' }, (c) => {
    if(isDone()){ c.destroy?.(); return; }
    let playing = false;
    el._sp = c;
    c.addListener('playback_update', (e) => { if (e.data && !e.data.isPaused && e.data.position > 0) { playing = true; btn.hidden = true; } });
    c.addListener('ready', () => { if(isDone()) return; c.play(); setTimeout(() => { if (!playing && !isDone()) btn.hidden = false; }, 2500); });
    btn.onclick = () => { c.play(); btn.hidden = true; };
  });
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
function houseFrame(canvas, ctx, photo, t, target) {
  const W=canvas.width, H=canvas.height, u=1-t;
  const f=Math.min(H*.94,W*.99), x=-3*u*u*u, y=1.55+46*u**3.8+25*u**10, z=3.55-6*u-21*u*u;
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
    const p=camera([a,0,c]);if(p[2]<1)return;
    floor(a-h*.21,c-h*.24,h*.5,h*.58,.01,'#081b2470');
    for(let i=0;i<3;i++){
      const b=h*(.04+i*.23), r=h*(.27-i*.052);
      face(['#0b2630','#103542','#1c464a'][i],[a-r,b,c],[a,b+h*.50,c],[a+r,b,c],[a,b+.05*h,c-r]);
      face('#051b2859',[a,b+.05*h,c-r],[a,b+h*.5,c],[a+r,b,c]);
    }
  }
  if(z<0){
    floor(-260,-130,520,440,0,grad(0,H,['#24474c','#294f46','#102c33']));
    for(let i=0;i<96;i++)pine(rand()*132-66,65-i*.47,5+rand()*12);
    for(let i=0;i<28;i++)pine((i%2?1:-1)*(13+rand()*10),18-i*.8,4+rand()*6);
    floor(-2,-66,4,66,.01,'#897f6c');
    for(let i=0;i<24;i++)floor(-1.97,-i*1.25,3.94,1.22,.02,i%2?'#736e64':'#777569');
    floor(-12,-2.5,24,14,.04,'#0a1f2c65');
    floor(-11,-1.7,22,12,.06,'#605450');
    for(let i=0;i<10;i++)floor(-11,-1.7+i*.17,22,.013,.07,'#382f31');
  }
  // Oak floor, timber reveals and the photograph beyond the entrance.
  floor(-11,-.04,22,9,.08,grad(H*.48,H,['#9d6343','#f6ba72','#775140']));
  for(let i=-12;i<=12;i++)floor(i*.38,0,.012,8,.09,'#60351c80');
  floor(-11,0,22,9,3.1,'#5e3b2b');
  front(-11,0,5.6,22,3.2,'#432c23');
  for(const s of [-1,1]){
    face('#825136',[1.24*s,0,0],[1.24*s,3.1,0],[3.25*s,3.1,5.6],[3.25*s,0,5.6]);
    for(let i=0;i<6;i++)front(s*(1.24+i*.33)-.045,0,i*.92,.09,3.1,'#dfa86c');
  }
  front(-2.87,0,5.52,5.74,3.12,'#ffc586');
  if(photo){
    const [a,b]=point(-2.78,3.115,5.5),[c,d]=point(2.78,-.015,5.5);
    const k=Math.max(0,Math.min(1,(t-.73)/.27)), mix=k*k*(3-2*k);
    const lerp=(v,end)=>v+(end-v)*mix;
    if(target && k>0){
      ctx.fillStyle='rgba(4,14,24,'+mix+')';ctx.fillRect(0,0,W,H);
      ctx.drawImage(photo,lerp(a,target.x),lerp(b,target.y),lerp(c-a,target.w),lerp(d-b,target.h));
    } else ctx.drawImage(photo,a,b,c-a,d-b);
  }
  if(z<0){
    const wall=grad(point(0,3.3,0)[1],point(0,0,0)[1],['#555051','#c6bda8','#b7ab96']);
    front(-11,0,0,9.78,3.4,wall);front(1.22,0,0,9.78,3.4,wall);
    front(-1.23,2.88,0,2.46,.55,'#847365');
    for(const sign of [-1,1]){
      for(let j=0;j<4;j++){
        const a=sign*(2.88+j*2.17);
        front(a-.78,.54,-.02,1.56,1.94,'#263039');
        front(a-.68,.64,-.03,1.36,1.74,grad(point(a,2.4,0)[1],point(a,.6,0)[1],['#d98d49','#ffe7a4','#f4ac5a']));
        front(a-.04,.6,-.04,.08,1.8,'#614941');
        for(const b of [1.18,1.78])front(a-.7,b,-.04,1.4,.065,'#614941');
        front(a-.85,.48,-.05,1.7,.1,'#ece0ca');
        light(a,1.4,-.08,1.75,'#ffb65c45');
      }
      front(sign*1.27-.08,0,-.05,.16,2.92,'#412f28');
      front(sign*1.51-.09,1.96,-.08,.18,.36,'#fff4c2');
      light(sign*1.51,2.13,-.1,1.25,'#ffb43ebb');
    }
    front(-1.36,2.87,-.06,2.72,.14,'#48382e');
    front(-1.36,2.85,-.07,2.72,.024,'#ffdf97');
    const roof=(a,w,col)=>face(col,[a,3.25,-.42],[a+w,3.25,-.42],[a+w,6.1,4.7],[a,6.1,4.7]);
    if(y>6.1)face('#142331',[-11.4,6.1,4.7],[11.4,6.1,4.7],[11.4,3.25,10],[-11.4,3.25,10]);
    roof(-11.4,22.8,'#243646');
    for(let j=0;j<76;j++)roof(-11.4+j*.30,.024,'#516372');
    front(-11.4,3.16,-.42,22.8,.14,'#182633');
    for(const a of [-7,6]){
      front(a,5.36,3.4,.76,1.62,'#926757');
      floor(a-.08,3.28,.92,.99,7,'#38434a');
      front(a-.08,6.84,3.28,.92,.16,'#192330');
    }
    for(let i=0;i<8;i++){
      const c=-2.3-i*2.6;
      for(const sign of [-1,1]){
        const a=2.22*sign;
        front(a-.075,0,c,.15,.6,'#172534');
        front(a-.085,.51,c,.17,.12,'#ffeeb9'); light(a,.57,c,1,'#ffb650aa');
        if(i>0)pine(sign*(6+i*.54),c,3+rand()*3);
      }
    }
  }
  const shade=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.hypot(W,H)*.54);
  shade.addColorStop(.4,'#01142000');shade.addColorStop(1,'#011420a0');
  ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
}


// Schluss: nach der Ankunft das Gruppenfoto (crew) mit langsamem Zoom.
// Lädt es nicht, bleibt es beim bisherigen Abschlussbild (img) mit Text.
const calm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export async function dkIntro({ img, crew, countdown, onClose }) {
  // Gruppenfoto sofort vorladen und dekodieren, damit die Überblendung ohne Ruckeln startet
  let crewOk = null; const crewEl = crew ? new Image() : null;
  if (crewEl) { crewEl.alt = 'Die pYo-Crew im LAN-Raum'; crewEl.decoding = 'async'; crewEl.src = crew; (crewEl.decode ? crewEl.decode() : new Promise((r, j) => { crewEl.onload = r; crewEl.onerror = j; })).then(() => { crewOk = true; }, () => { crewOk = false; }); }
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
    <div class="in-music"><div id="inSp"></div><button type="button" class="in-play" id="inPlay" hidden>▶ Warriors abspielen</button></div>`;
  document.body.appendChild(el);
  let done = false, map, frameId;
  const timers = [];
  const card = el.querySelector('#inCard');
  const final = el.querySelector('#inFinal');
  final.inert = true;
  const release = () => { if (map) { map.stop(); map.remove(); map=null; } };
  if (crewEl) el.querySelector('#inCrewPic').appendChild(crewEl);
  const close = () => { if (done) return; done = true; cancelAnimationFrame(frameId); timers.forEach(clearTimeout); release(); el.classList.add('out'); try { el._sp && el._sp.pause(); } catch {} setTimeout(() => { el.remove(); onClose && onClose(); }, 450); document.removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key);
  el.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) close(); });
  requestAnimationFrame(() => el.classList.add('in'));
  music(el, () => done);

  function finish() {
    if(done || el.classList.contains('final')) return;
    if(crewOk) el.classList.add('crew','crew-now');
    final.inert=false;
    el.classList.add('final');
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
    let start, target, width, height;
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
        const t=Math.min(1,(now-start)/5300);
        houseFrame(canvas,ctx,crewEl,t,target);
        canvas.style.opacity=String(Math.min(1,t*6));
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
    L.marker(start, { icon: L.divIcon({ className: 'in-me', html: `<i></i><span>${me ? 'Du' : 'Kiel'}</span>`, iconSize: [18, 18], iconAnchor: [9, 9] }) }).addTo(map);
    map.flyToBounds(L.latLngBounds([start, HOUSE]), { padding: [60, 85], maxZoom:7.5, duration: 1.6 });
    const [r] = await Promise.all([route(start),wait(1650)]); if (done) return;
    document.getElementById('inInfo').textContent = r.km ? `${Math.round(r.km)} km · ${fmtMin(r.min)} Fahrt` : (me ? 'Luftlinie zu unserem Haus' : 'Auf nach Westjütland');

    const n = r.pts.length, steps = 90;
    for (let i = 1; i <= steps; i++) { if (done) return; const k = Math.ceil(n * i / steps); const seg = r.pts.slice(0, k); line.setLatLngs(seg); glow.setLatLngs(seg); await wait(22); }
    await wait(350); if(done)return;
    card.classList.add('arrive');
    house.getElement()?.classList.add('boom');
    // Keep the frame centred on the destination as the last map tiles come into view.
    map.flyTo(HOUSE, 19, {duration:4.6});
    await wait(3950); if(done)return;
    await approach();
  })().catch(finish);
  } catch { finish(); }
}
window.dkIntro = dkIntro;
