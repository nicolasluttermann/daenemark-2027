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
    const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60; pts.push([a[0] + (HOUSE[0] - a[0]) * t + Math.sin(Math.PI * t) * 0.6, a[1] + (HOUSE[1] - a[1]) * t]); }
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
    let playing = false;
    el._sp = c;
    c.addListener('playback_update', (e) => { if (e.data && !e.data.isPaused && e.data.position > 0) { playing = true; btn.hidden = true; } });
    c.addListener('ready', () => { c.play(); setTimeout(() => { if (!playing && !isDone()) btn.hidden = false; }, 2500); });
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
// Schluss: erst der leere Raum (img), dann Überblendung zum Gruppenfoto (crew) mit langsamem Zoom.
// Lädt das Gruppenfoto nicht rechtzeitig, bleibt es beim bisherigen Abschlussbild mit Text.
const T_EMPTY = 4100, T_WAIT_MAX = 4000;
const calm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export async function dkIntro({ img, crew, countdown, onClose }) {
  // Gruppenfoto sofort vorladen und dekodieren, damit die Überblendung ohne Ruckeln startet
  let crewOk = null; const crewEl = crew ? new Image() : null;
  if (crewEl) { crewEl.alt = 'Die pYo-Crew im LAN-Raum'; crewEl.decoding = 'async'; crewEl.src = crew; (crewEl.decode ? crewEl.decode() : new Promise((r, j) => { crewEl.onload = r; crewEl.onerror = j; })).then(() => { crewOk = true; }, () => { crewOk = false; }); }
  await css();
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
  let done = false; const timers = [];
  const later = (fn, ms) => { timers.push(setTimeout(() => { if (!done) fn(); }, ms)); };
  if (crewEl) el.querySelector('#inCrewPic').appendChild(crewEl);
  const close = () => { if (done) return; done = true; timers.forEach(clearTimeout); el.classList.add('out'); try { el._sp && el._sp.pause(); } catch {} setTimeout(() => { el.remove(); onClose && onClose(); }, 450); document.removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key);
  el.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) close(); });
  requestAnimationFrame(() => el.classList.add('in'));
  music(el, () => done);

  const map = L.map('inMap', { zoomControl: false, attributionControl: true, zoomSnap: 0.1, scrollWheelZoom: false, dragging: false, doubleClickZoom: false, touchZoom: false, keyboard: false }).setView(KIEL, 6);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap-Mitwirkende' }).addTo(map);
  const glow = L.polyline([], { color: '#0ac8b9', weight: 9, opacity: 0.25 }).addTo(map);
  const line = L.polyline([], { color: '#c8aa6e', weight: 3.5, opacity: 1 }).addTo(map);
  setTimeout(() => map.invalidateSize(), 50);
  const house = L.marker(HOUSE, { icon: L.divIcon({ className: 'in-house', html: '<i></i><span>Unser Haus</span>', iconSize: [24, 24], iconAnchor: [12, 12] }) }).addTo(map);
  (async () => {
    const me = await locate(); if (done) return;
    const start = me || KIEL;
    L.marker(start, { icon: L.divIcon({ className: 'in-me', html: `<i></i><span>${me ? 'Du' : 'Kiel'}</span>`, iconSize: [18, 18], iconAnchor: [9, 9] }) }).addTo(map);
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
    // Phase 2: leerer Raum (ohne Text, solange das Gruppenfoto erwartet wird)
    if (crewEl && crewOk !== false) el.classList.add('crew-wait');
    el.classList.add('final');
    if (!crewEl) return;
    const t0 = Date.now();
    const toCrew = () => {
      if (crewOk === true) { el.classList.add('crew'); if (calm()) el.classList.add('calm'); return; }
      if (crewOk === false || Date.now() - t0 > T_EMPTY + T_WAIT_MAX) { el.classList.remove('crew-wait'); return; } // Rückfall: bisheriges Finale
      later(toCrew, 250);
    };
    later(toCrew, calm() ? 2600 : T_EMPTY);
  })();
}
window.dkIntro = dkIntro;
