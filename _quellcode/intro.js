// Intro: Karte vom Standort zum Haus, Kamerafahrt, danach Zukunftsbild mit „Warriors“
import L from 'leaflet';

const HOUSE = [55.78919, 8.24104];
const DE = [51.16, 10.45];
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
    const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60; pts.push([a[0] + (HOUSE[0] - a[0]) * t + Math.sin(Math.PI * t) * 0.6, a[1] + (HOUSE[1] - a[1]) * t]); }
    return { pts, km: null, min: null };
  }
}
const fmtMin = (m) => { const h = Math.floor(m / 60), r = Math.round(m % 60); return h ? `${h} Std ${r} Min` : `${r} Min`; };

function css() {
  return new Promise((res) => {
    if (document.getElementById('lfcss')) return res();
    const l = document.createElement('link'); l.id = 'lfcss'; l.rel = 'stylesheet'; l.href = 'leaflet.css?v=1';
    l.onload = l.onerror = () => res(); document.head.appendChild(l); setTimeout(res, 3000);
  });
}
export async function dkIntro({ img, countdown, onClose }) {
  await css();
  const el = document.createElement('div'); el.id = 'intro';
  el.innerHTML = `<div class="in-map" id="inMap"></div>
    <div class="in-top"><span class="in-logo">DK <b>27</b></span><button type="button" class="in-skip" data-x>Überspringen ✕</button></div>
    <div class="in-card" id="inCard"><small>Unterwegs nach</small><b>Nørre Nebel</b><span id="inInfo">Standort wird gesucht …</span></div>
    <div class="in-final" id="inFinal"><div class="in-img" style="background-image:url('${img}')"></div><div class="in-shade"></div>
      <div class="in-txt"><small>Ostern 2027 · Westjütland</small><h1>Dänemark <span>2027</span></h1>${countdown || ''}<button type="button" class="btn gold" data-x>Zur Seite</button></div></div>
    <div class="in-music"><iframe title="Warriors – Imagine Dragons" src="https://open.spotify.com/embed/track/${TRACK}?utm_source=generator&theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>`;
  document.body.appendChild(el);
  let done = false;
  const close = () => { if (done) return; done = true; el.classList.add('out'); setTimeout(() => { el.remove(); onClose && onClose(); }, 450); document.removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key);
  el.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) close(); });
  requestAnimationFrame(() => el.classList.add('in'));

  const map = L.map('inMap', { zoomControl: false, attributionControl: true, zoomSnap: 0.1, scrollWheelZoom: false, dragging: false, doubleClickZoom: false, touchZoom: false, keyboard: false }).setView(DE, 5);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap-Mitwirkende' }).addTo(map);
  const glow = L.polyline([], { color: '#0ac8b9', weight: 9, opacity: 0.25 }).addTo(map);
  const line = L.polyline([], { color: '#c8aa6e', weight: 3.5, opacity: 1 }).addTo(map);
  setTimeout(() => map.invalidateSize(), 50);
  const house = L.marker(HOUSE, { icon: L.divIcon({ className: 'in-house', html: '<i></i><span>Unser Haus</span>', iconSize: [24, 24], iconAnchor: [12, 12] }) }).addTo(map);
  (async () => {
    const me = await locate(); if (done) return;
    const start = me || DE;
    L.marker(start, { icon: L.divIcon({ className: 'in-me', html: `<i></i><span>${me ? 'Du' : 'Deutschland'}</span>`, iconSize: [18, 18], iconAnchor: [9, 9] }) }).addTo(map);
    map.flyToBounds(L.latLngBounds([start, HOUSE]), { padding: [80, 80], duration: 1.6 });
    const r = await route(start); if (done) return;
    document.getElementById('inInfo').textContent = r.km ? `${Math.round(r.km)} km · ${fmtMin(r.min)} Fahrt` : (me ? 'Luftlinie zu unserem Haus' : 'Auf nach Westjütland');
    await wait(1700); if (done) return;
    const n = r.pts.length, steps = 90;
    for (let i = 1; i <= steps; i++) { if (done) return; const k = Math.ceil(n * i / steps); const seg = r.pts.slice(0, k); line.setLatLngs(seg); glow.setLatLngs(seg); await wait(22); }
    await wait(700); if (done) return;
    document.getElementById('inCard').classList.add('arrive');
    map.flyTo(HOUSE, 16.5, { duration: 4.2, easeLinearity: 0.15 });
    await wait(4600); if (done) return;
    house.getElement() && house.getElement().classList.add('boom');
    await wait(900); if (done) return;
    el.classList.add('final');
  })();
}
window.dkIntro = dkIntro;
