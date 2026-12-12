import { createStore, overlaps } from './store.js';

const CFG = window.LAN_CONFIG || {};
const NAMES = ['Dolze', 'Lasse', 'Menko', 'Faho', 'Jojo', 'Timmy', 'Matze', 'Mewes', 'Paul', 'Nils', 'Pascal', 'Tjorven', 'Maxi', 'Nicolas'];
const CHAMPS = ['Ahri', 'Jinx', 'Yasuo', 'Garen', 'Lux', 'Thresh', 'LeeSin', 'Ezreal', 'Darius', 'Teemo', 'Vi', 'Ekko', 'Katarina', 'Zed',
  'Jhin', 'Akali', 'MissFortune', 'Leona', 'Morgana', 'Caitlyn', 'Kaisa', 'Sett', 'Yone', 'Viego', 'Pyke', 'Senna', 'Aphelios', 'Gwen',
  'Vex', 'Nami', 'Braum', 'Blitzcrank', 'Annie', 'Malphite', 'Amumu', 'Draven', 'Riven', 'Vayne', 'Fiora', 'Kindred', 'Aatrox', 'Sylas',
  'Seraphine', 'Jayce', 'Viktor', 'Heimerdinger', 'Singed', 'Warwick', 'Rammus', 'Nasus', 'Renekton', 'Shaco', 'Sona', 'Janna', 'Twitch', 'Kayn'];
const CHAMP_LABEL = { LeeSin: 'Lee Sin', MissFortune: 'Miss Fortune', Kaisa: "Kai'Sa" };
const DEFAULT_MAIN = ['Darius', 'Ezreal', 'Thresh', 'Yasuo', 'Jinx', 'Teemo', 'Garen', 'Ahri', 'LeeSin', 'Zed', 'Lux', 'Ekko', 'Vi', 'Jhin'];
const COLORS = ['#0ac8b9', '#c8aa6e', '#e84057', '#5b8cff', '#9b6bff', '#3fd17a', '#ff8a3d', '#ff5fb7', '#46d3ff', '#e8d26b', '#b0e04a', '#ff6b6b', '#7ee0c3', '#d9a0ff'];
const DD = 'https://ddragon.leagueoflegends.com/cdn/img/champion/';

// ---------- Zeit ----------
// Minuten seit Mo 29.03.2027 00:00 (Ortszeit Dänemark, keine Zeitumstellung im Zeitraum)
const BASE = Date.UTC(2027, 2, 29);
const DAYSTART = 360;              // Ein LAN-Tag geht von 06:00 bis 06:00
const NDAYS = 8;                   // Mo 29.03. … Mo 05.04.
const MAXM = 7 * 1440 + 720;       // Mo 05.04. 12:00
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const WDL = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const dt = (m) => new Date(BASE + m * 60000);
const p2 = (n) => String(n).padStart(2, '0');
const hm = (m) => { const d = dt(m); return p2(d.getUTCHours()) + ':' + p2(d.getUTCMinutes()); };
const dayOf = (m) => Math.floor((m - DAYSTART) / 1440);
const dayLabel = (i, long) => { const d = dt(i * 1440); return (long ? WDL : WD)[d.getUTCDay()] + ' ' + p2(d.getUTCDate()) + '.' + p2(d.getUTCMonth() + 1) + '.'; };
const whenLabel = (s, e) => dayLabel(dayOf(s)) + ' ' + hm(s) + '–' + hm(e) + ' Uhr';
const nowM = () => { // aktuelle dänische Zeit als Minuten relativ zu BASE
  const t = new Date(); const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(t);
  const g = (k) => +parts.find((p) => p.type === k).value;
  return (Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute')) - BASE) / 60000;
};
const ago = (ts) => {
  const s = (Date.now() - ts) / 1000;
  if (s < 60) return 'gerade eben'; if (s < 3600) return 'vor ' + Math.floor(s / 60) + ' Min.';
  if (s < 86400) return 'vor ' + Math.floor(s / 3600) + ' Std.';
  const d = new Date(ts); return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' }) + ' ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
};
const fullTs = (ts) => new Date(ts).toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

// ---------- Helfer ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
function sha256js(str) { // Fallback, falls crypto.subtle fehlt
  const K = [], H = []; let n = 2, c = 0;
  const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
  while (c < 64) { let p = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) { if (c < 8) H[c] = frac(n ** 0.5); K[c++] = frac(n ** (1 / 3)); } n++; }
  const b = [...new TextEncoder().encode(str)], l = b.length * 8; b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  const r = (x, y) => (x >>> y) | (x << (32 - y));
  for (let o = 0; o < b.length; o += 64) {
    const w = []; for (let i = 0; i < 16; i++) w[i] = (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3];
    for (let i = 16; i < 64; i++) { const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
    let [a, bb, cc, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) { const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0, t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & cc) ^ (bb & cc))) | 0; h = g; g = f; f = e; e = (d + t1) | 0; d = cc; cc = bb; bb = a; a = (t1 + t2) | 0; }
    [a, bb, cc, d, e, f, g, h].forEach((v, i) => (H[i] = (H[i] + v) | 0));
  }
  return H.map((v) => (v >>> 0).toString(16).padStart(8, '0')).join('');
}
const sha = async (s) => { try { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join(''); } catch { return sha256js(s); } };
const colorOf = (n) => COLORS[Math.max(0, NAMES.indexOf(n)) % COLORS.length];
const mainOf = (n) => (S.fun.mains && S.fun.mains[n]) || DEFAULT_MAIN[NAMES.indexOf(n)] || 'Teemo';
const champName = (c) => CHAMP_LABEL[c] || c;
const ava = (n, cls = 'ava') => `<span class="${cls}" style="--c:${colorOf(n)};background-image:url('${DD}loading/${mainOf(n)}_0.jpg')" data-i="${esc((n || '?')[0])}"></span>`;
const ICON = {
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 21h4V9H2v12zm20-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3c0-.4-.2-.8-.4-1.1L13.2 1 6.6 7.6c-.4.4-.6.9-.6 1.4v10a2 2 0 0 0 2 2h9c.8 0 1.5-.5 1.8-1.2l3-7.1c.1-.2.2-.5.2-.7v-2z" fill="currentColor"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 3h-4v12h4V3zM2 14a2 2 0 0 0 2 2h6.3l-1 4.6v.3c0 .4.2.8.4 1.1l1.1 1 6.6-6.6c.4-.4.6-.9.6-1.4V5a2 2 0 0 0-2-2H7c-.8 0-1.5.5-1.8 1.2l-3 7.1c-.1.2-.2.5-.2.7v2z" fill="currentColor"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H7l-3 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" fill="currentColor"/></svg>',
  gift: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
};

function toast(msg, bad) {
  const t = $('#toast'); t.textContent = msg; t.className = 'show' + (bad ? ' bad' : '');
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.className = ''), 3200);
}

// ---------- Zustand ----------
const S = { me: null, key: null, store: null, events: [], comments: [], log: [], fun: {}, loaded: false,
  full: lsGet('dk27-full') || false, day: null, logFilter: 'all', seatSel: null };

// ---------- Login ----------
async function checkKey(key) { return (await sha('check|' + key)) === CFG.passCheck; }

async function boot() {
  setBg(true);
  const saved = lsGet('dk27-auth');
  if (saved && saved.key && NAMES.includes(saved.name) && await checkKey(saved.key)) { S.key = saved.key; S.me = saved.name; return start(); }
  showLogin(saved && saved.key && await checkKey(saved.key) ? saved.key : null);
}

function setBg(login) {
  const champ = ['Jinx', 'Ahri', 'Yasuo', 'Ekko', 'Vi', 'Lux', 'Thresh', 'Viego'][Math.floor(Math.random() * 8)];
  $('#bg').innerHTML = `<div class="bg-house"></div>${login ? `<div class="bg-splash" style="background-image:url('${DD}splash/${champ}_0.jpg')"></div>` : ''}<div class="bg-shade"></div>`;
}

function showLogin(knownKey) {
  $('#app').hidden = true; $('#login').hidden = false;
  const pick = () => {
    $('#pwForm').hidden = true; $('#pick').hidden = false;
    $('#names').innerHTML = NAMES.map((n) => `<button type="button" class="name-tile" data-n="${esc(n)}" style="--c:${colorOf(n)}">
      <span class="art" style="background-image:url('${DD}loading/${DEFAULT_MAIN[NAMES.indexOf(n)]}_0.jpg')"></span><span class="nm">${esc(n)}</span></button>`).join('');
  };
  if (knownKey) { S.key = knownKey; pick(); }
  $('#pwForm').onsubmit = async (e) => {
    e.preventDefault();
    const pw = $('#pw').value.trim();
    const key = await sha('dk27|' + pw);
    if (!(await checkKey(key))) { $('#pwErr').textContent = 'Falsches Passwort. Frag Nicolas.'; $('#pw').select(); return; }
    S.key = key; $('#pwErr').textContent = ''; pick();
  };
  $('#names').onclick = (e) => {
    const b = e.target.closest('[data-n]'); if (!b) return;
    S.me = b.dataset.n; lsSet('dk27-auth', { key: S.key, name: S.me }); start();
  };
  setTimeout(() => $('#pw') && !$('#pwForm').hidden && $('#pw').focus(), 50);
}

// ---------- Start ----------
function start() {
  $('#login').hidden = true; $('#app').hidden = false; setBg(false);
  S.store = createStore(CFG.firebase, S.key);
  $('#demoBar').hidden = S.store.mode !== 'demo';
  const fail = (err) => { console.error(err); $('#offline').hidden = false; $('#offline').textContent = 'Datenbank nicht erreichbar (' + (err.code || err.message) + '). Bitte Seite neu laden.'; };
  const loadedTimer = setTimeout(() => { if (!S.loaded) { $('#offline').hidden = false; } }, 10000);
  S.store.onEvents((l) => { S.events = l.sort((a, b) => a.s - b.s); S.loaded = true; clearTimeout(loadedTimer); $('#offline').hidden = true; render(); }, fail);
  S.store.onComments((l) => { S.comments = l.sort((a, b) => a.at - b.at); render(true); }, fail);
  S.store.onLog((l) => { S.log = l; if (route() === 'verlauf') render(); }, fail);
  S.store.onFun((f) => { S.fun = f || {}; header(); render(true); }, fail);
  header();
  window.addEventListener('hashchange', () => render());
  let w = innerWidth; window.addEventListener('resize', () => { if ((w >= 900) !== (innerWidth >= 900)) { w = innerWidth; render(); } });
  $('#meBtn').onclick = profileDlg;
  $('#sternBtn').onclick = sternDlg;
  setInterval(() => { if (route() === 'kalender') drawNow(); }, 60000);
  render();
}

function header() {
  $('#meName').textContent = S.me;
  $('#meAva').outerHTML = ava(S.me, 'ava').replace('class="ava"', 'class="ava" id="meAva"');
  const tot = Object.values((S.fun && S.fun.stern) || {}).reduce((a, b) => a + Math.max(0, b), 0);
  $('#sternTotal').textContent = tot;
}

const route = () => (location.hash || '#kalender').slice(1);

function render(soft) {
  const r = route();
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + r));
  if (soft && (r === 'haus')) return;
  const v = $('#view');
  const keepScroll = v.querySelector('.cal-scroll');
  const sc = keepScroll ? [keepScroll.scrollLeft, keepScroll.scrollTop] : null;
  ({ kalender: viewCal, programm: viewList, verlauf: viewLog, haus: viewHouse, zukunft: viewFuture }[r] || viewCal)(v);
  const ns = v.querySelector('.cal-scroll'); if (ns && sc) { ns.scrollLeft = sc[0]; ns.scrollTop = sc[1]; }
  if ($('#dlg').open && $('#dlg').dataset.ev) refreshEventDlg();
}

// ---------- Kalender ----------
function rangeH() { return S.full ? [6, 30] : [10, 28]; }
const ROWH = 26;

function viewCal(v) {
  const wide = innerWidth >= 900;
  if (S.day == null) { const n = dayOf(nowM()); S.day = n >= 0 && n < NDAYS ? n : 0; }
  const days = wide ? [...Array(NDAYS).keys()] : [S.day];
  const [h0, h1] = rangeH();
  const rows = (h1 - h0) * 2;
  const cnt = S.events.length;
  const until = Math.ceil((BASE + 15 * 3600000 - Date.now()) / 86400000);
  v.innerHTML = `
  <section class="cal-head">
    <div>
      <h1>Wer plant was?</h1>
      <p class="muted">${until > 0 ? `Noch <b>${until}</b> Tage bis zur Schlüsselübergabe · ` : ''}${cnt} ${cnt === 1 ? 'Termin' : 'Termine'} eingetragen · Tippe auf einen freien Slot, um ihn zu reservieren.</p>
    </div>
    <div class="cal-tools">
      <button class="btn gold" id="newEv" type="button">${ICON.plus}<span>Termin eintragen</span></button>
      <button class="btn ghost" id="fullT" type="button" aria-pressed="${S.full}">${S.full ? '10–04 Uhr zeigen' : 'Ganzen Tag zeigen'}</button>
    </div>
  </section>
  ${wide ? '' : `<div class="day-chips scroll" role="tablist">${[...Array(NDAYS).keys()].map((i) => `<button type="button" role="tab" class="chip ${i === S.day ? 'on' : ''}" data-day="${i}"><b>${WD[dt(i * 1440).getUTCDay()]}</b>${p2(dt(i * 1440).getUTCDate())}.${p2(dt(i * 1440).getUTCMonth() + 1)}.<i>${S.events.filter((e) => dayOf(e.s) === i).length || ''}</i></button>`).join('')}</div>`}
  <div class="cal-scroll">
    <div class="cal" style="--cols:${days.length};--rows:${rows};--rowh:${ROWH}px">
      <div class="corner"></div>
      ${days.map((d) => `<div class="dh ${d === dayOf(nowM()) ? 'today' : ''}"><b>${WD[dt(d * 1440).getUTCDay()]}</b> ${p2(dt(d * 1440).getUTCDate())}.${p2(dt(d * 1440).getUTCMonth() + 1)}.${d === 0 ? '<i>Anreise</i>' : d === 7 ? '<i>Abreise</i>' : d === 6 ? '<i>wohl Abreise</i>' : ''}</div>`).join('')}
      <div class="times">${[...Array(rows).keys()].map((r) => `<div class="t">${r % 2 === 0 ? p2((h0 + r / 2) % 24) + ':00' : ''}</div>`).join('')}</div>
      ${days.map((d) => dayCol(d, h0, h1, rows)).join('')}
    </div>
  </div>`;
  $('#newEv').onclick = () => eventForm(null, firstFree(days[0]));
  $('#fullT').onclick = () => { S.full = !S.full; lsSet('dk27-full', S.full); render(); };
  v.querySelectorAll('[data-day]').forEach((b) => (b.onclick = () => { S.day = +b.dataset.day; render(); }));
  v.querySelector('.cal').onclick = (e) => {
    const evb = e.target.closest('[data-ev]'); if (evb) return eventDlg(evb.dataset.ev);
    const col = e.target.closest('.col'); if (!col || e.target.closest('.blocked')) return;
    const rect = col.getBoundingClientRect();
    const slot = Math.floor((e.clientY - rect.top) / ROWH);
    const d = +col.dataset.d; const s = d * 1440 + h0 * 60 + slot * 30;
    if (s >= MAXM || s < 0) return;
    const nxt = S.events.filter((x) => x.s >= s + 30).map((x) => x.s).sort((a, b) => a - b)[0] ?? MAXM;
    eventForm(null, { s, e: Math.min(s + 60, nxt, MAXM) });
  };
  drawNow();
}

function dayCol(d, h0, h1, rows) {
  const top = d * 1440 + h0 * 60, bot = d * 1440 + h1 * 60;
  const evs = S.events.filter((e) => e.s < bot && e.e > top);
  const blk = [];
  if (d === 7 && MAXM < bot) blk.push([Math.max(MAXM, top), bot, 'Abreise']);
  if (d === 0 && top < 15 * 60) blk.push([top, 15 * 60, 'Schlüssel ab 15 Uhr']);
  return `<div class="col" data-d="${d}">
    ${blk.map(([a, b, t]) => `<div class="blocked" style="top:${(a - top) / 30 * ROWH}px;height:${(b - a) / 30 * ROWH}px"><span>${t}</span></div>`).join('')}
    ${evs.map((e) => {
      const a = Math.max(e.s, top), b = Math.min(e.e, bot);
      const h = (b - a) / 30 * ROWH;
      const nc = S.comments.filter((c) => c.eventId === e.id).length;
      const mine = (e.up || []).includes(S.me) ? 'up' : (e.down || []).includes(S.me) ? 'down' : '';
      return `<button type="button" class="ev ${h < 40 ? 'tiny' : ''} ${mine}" data-ev="${esc(e.id)}" style="top:${(a - top) / 30 * ROWH + 1}px;height:${h - 2}px;--c:${colorOf(e.creator)}">
        <span class="evt">${e.stern ? `<i class="st">${ICON.star}</i>` : ''}${esc(e.title)}</span>
        <span class="evm">${hm(e.s)}–${hm(e.e)} · ${esc(e.creator)}${!e.desc ? ' · Überraschung' : ''}</span>
        ${h >= 64 ? `<span class="evf">${(e.up || []).length ? `<i>${ICON.up}${e.up.length}</i>` : ''}${(e.down || []).length ? `<i>${ICON.down}${e.down.length}</i>` : ''}${nc ? `<i>${ICON.chat}${nc}</i>` : ''}</span>` : ''}
      </button>`;
    }).join('')}
    <div class="now" hidden></div>
  </div>`;
}

function drawNow() {
  const n = nowM(); const [h0] = rangeH();
  document.querySelectorAll('.col').forEach((c) => {
    const d = +c.dataset.d; const top = d * 1440 + h0 * 60; const el = c.querySelector('.now');
    const y = (n - top) / 30 * ROWH;
    if (el) { el.hidden = !(y >= 0 && y <= c.clientHeight); el.style.top = y + 'px'; }
  });
}

function firstFree(d) {
  const st = Math.max(d * 1440 + 18 * 60, 0);
  for (let s = st; s < MAXM - 30; s += 30) {
    if (!overlaps(slotsMap(), s, s + 60)) return { s, e: s + 60 };
  }
  return { s: st, e: st + 60 };
}
const slotsMap = () => Object.fromEntries(S.events.map((e) => [e.id, { s: e.s, e: e.e }]));

// ---------- Programm (Liste) ----------
function viewList(v) {
  const n = nowM();
  const next = S.events.find((e) => e.e > n);
  v.innerHTML = `
  <section class="page-head"><h1>Programm der Woche</h1>
  <p class="muted">Alle Termine der Reihe nach. Ideal fürs Handy.</p></section>
  ${next ? `<button type="button" class="next-up" data-ev="${esc(next.id)}"><span class="lbl">${next.s <= n ? 'Läuft gerade' : 'Als Nächstes'}</span><b>${esc(next.title)}</b><span>${whenLabel(next.s, next.e)} · von ${esc(next.creator)}</span></button>` : ''}
  <div class="days">
  ${[...Array(NDAYS).keys()].map((d) => {
    const evs = S.events.filter((e) => dayOf(e.s) === d);
    return `<section class="day"><h2>${dayLabel(d, true)}</h2>
      ${evs.length ? evs.map(card).join('') : `<button type="button" class="empty" data-add="${d}">Noch nichts geplant. Slot reservieren</button>`}
    </section>`;
  }).join('')}
  </div>`;
  v.onclick = (e) => {
    const b = e.target.closest('[data-ev]'); if (b) return eventDlg(b.dataset.ev);
    const a = e.target.closest('[data-add]'); if (a) eventForm(null, firstFree(+a.dataset.add));
  };
}
function card(e) {
  const nc = S.comments.filter((c) => c.eventId === e.id).length;
  return `<button type="button" class="card" data-ev="${esc(e.id)}" style="--c:${colorOf(e.creator)}">
    <span class="when">${hm(e.s)}<small>${hm(e.e)}</small></span>
    <span class="body"><b>${e.stern ? `<i class="st">${ICON.star}</i>` : ''}${esc(e.title)}</b>
      <span class="muted">${e.desc ? esc(e.desc.length > 110 ? e.desc.slice(0, 110) + '…' : e.desc) : `${ICON.gift} Überraschung`}</span>
      <span class="meta">${ava(e.creator, 'ava sm')} ${esc(e.creator)}
        <span class="votes">${ICON.up}${(e.up || []).length} ${ICON.down}${(e.down || []).length} ${ICON.chat}${nc}</span></span>
    </span></button>`;
}

// ---------- Termin-Details ----------
const dlg = () => $('#dlg');
function openDlg(html, evId) {
  const d = dlg(); $('#dlgBody').innerHTML = html; d.dataset.ev = evId || '';
  if (!d.open) d.showModal();
}
function closeDlg() { const d = dlg(); d.dataset.ev = ''; if (d.open) d.close(); }
dlg().addEventListener('click', (e) => { if (e.target === dlg()) closeDlg(); });
dlg().addEventListener('close', () => { dlg().dataset.ev = ''; });

function eventDlg(id) {
  const e = S.events.find((x) => x.id === id);
  if (!e) return toast('Der Termin wurde gerade gelöscht.', true);
  openDlg(eventHtml(e), id); bindEventDlg(e);
}
function refreshEventDlg() {
  const id = dlg().dataset.ev; const e = S.events.find((x) => x.id === id);
  if (!e) { closeDlg(); return toast('Der Termin wurde gelöscht.'); }
  const draft = $('#cmt') ? $('#cmt').value : ''; const focused = document.activeElement && document.activeElement.id === 'cmt';
  $('#dlgBody').innerHTML = eventHtml(e); bindEventDlg(e);
  if ($('#cmt')) { $('#cmt').value = draft; if (focused) $('#cmt').focus(); }
}
function eventHtml(e) {
  const cs = S.comments.filter((c) => c.eventId === e.id);
  const up = e.up || [], down = e.down || [];
  return `<div class="dlg-ev" style="--c:${colorOf(e.creator)}">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <p class="when-l">${whenLabel(e.s, e.e)}</p>
    <h2>${e.stern ? `<i class="st">${ICON.star}</i>` : ''}${esc(e.title)}</h2>
    <p class="by">${ava(e.creator, 'ava sm')} geplant von <b>${esc(e.creator)}</b>${e.updatedBy && e.updatedAt && e.updatedAt - (e.createdAt || 0) > 2000 ? ` · zuletzt geändert von ${esc(e.updatedBy)} ${ago(e.updatedAt)}` : ''}</p>
    ${e.desc ? `<p class="desc">${esc(e.desc)}</p>` : `<p class="surprise">${ICON.gift}<span><b>Überraschung!</b> Mehr wird nicht verraten. Haltet euch den Slot frei.</span></p>`}
    ${e.stern ? `<p class="stern-note">${ICON.star} Mit Stern-Marke-Runde</p>` : ''}
    <div class="vote">
      <button type="button" class="vb up ${up.includes(S.me) ? 'on' : ''}" data-vote="up">${ICON.up}<b>${up.length}</b></button>
      <button type="button" class="vb down ${down.includes(S.me) ? 'on' : ''}" data-vote="down">${ICON.down}<b>${down.length}</b></button>
      <span class="who muted">${up.length ? 'Dafür: ' + up.map(esc).join(', ') : ''}${up.length && down.length ? ' · ' : ''}${down.length ? 'Dagegen: ' + down.map(esc).join(', ') : ''}</span>
    </div>
    <h3>Kommentare (${cs.length})</h3>
    <div class="cmts">${cs.length ? cs.map((c) => `<div class="cmt">${ava(c.who, 'ava sm')}<div><p><b>${esc(c.who)}</b> <small class="muted">${ago(c.at)}</small>${c.who === S.me ? ` <button type="button" class="link" data-delc="${esc(c.id)}">löschen</button>` : ''}</p><p>${esc(c.text)}</p></div></div>`).join('') : '<p class="muted">Noch keine Kommentare.</p>'}</div>
    <form class="cform" id="cform"><input id="cmt" maxlength="500" placeholder="Kommentar schreiben…" autocomplete="off"><button class="btn gold" type="submit">Senden</button></form>
    <div class="dlg-actions">
      <button type="button" class="btn ghost" data-edit>Bearbeiten</button>
      <button type="button" class="btn danger" data-del>Löschen</button>
    </div>
  </div>`;
}
function bindEventDlg(e) {
  const b = $('#dlgBody');
  b.querySelector('[data-close]').onclick = closeDlg;
  b.querySelectorAll('[data-vote]').forEach((x) => (x.onclick = async () => {
    const dir = x.dataset.vote; const on = (e[dir] || []).includes(S.me);
    try { await S.store.vote(e.id, S.me, on ? 'none' : dir); } catch (err) { toast('Konnte nicht abstimmen.', true); }
  }));
  b.querySelector('#cform').onsubmit = async (ev) => {
    ev.preventDefault(); const t = $('#cmt').value.trim(); if (!t) return;
    $('#cmt').value = '';
    try { await S.store.addComment(e, S.me, t); } catch { toast('Kommentar nicht gespeichert.', true); $('#cmt').value = t; }
  };
  b.querySelectorAll('[data-delc]').forEach((x) => (x.onclick = () => S.store.deleteComment(x.dataset.delc)));
  b.querySelector('[data-edit]').onclick = () => eventForm(e);
  b.querySelector('[data-del]').onclick = () => confirmDlg(`„${esc(e.title)}“ wirklich löschen?`, 'Der Termin landet im Verlauf und kann dort wiederhergestellt werden.', 'Löschen', async () => {
    try { await S.store.deleteEvent(e, S.me); closeDlg(); toast('Termin gelöscht.'); } catch { toast('Löschen fehlgeschlagen.', true); }
  }, () => eventDlg(e.id));
}

function confirmDlg(title, text, okLabel, onOk, onCancel) {
  openDlg(`<div class="dlg-confirm"><h2>${title}</h2><p class="muted">${text}</p><div class="dlg-actions">
    <button type="button" class="btn ghost" id="cNo">Abbrechen</button><button type="button" class="btn danger" id="cOk">${okLabel}</button></div></div>`);
  $('#cNo').onclick = () => (onCancel ? onCancel() : closeDlg());
  $('#cOk').onclick = onOk;
}

// ---------- Formular ----------
function timeOpts(d, sel, from, to) {
  const out = [];
  for (let m = Math.max(from, d * 1440 + DAYSTART); m <= Math.min(to, (d + 1) * 1440 + DAYSTART); m += 30) {
    out.push(`<option value="${m}" ${m === sel ? 'selected' : ''}>${hm(m)}${m >= (d + 1) * 1440 ? ' (nachts)' : ''}</option>`);
  }
  return out.join('');
}
function eventForm(e, pre) {
  const isNew = !e;
  let s = e ? e.s : pre.s, en = e ? e.e : pre.e;
  let d = Math.min(NDAYS - 1, Math.max(0, dayOf(s)));
  openDlg(`<form class="dlg-form" id="evf" novalidate>
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${isNew ? 'Slot reservieren' : 'Termin bearbeiten'}</h2>
    <label for="fTitle">Titel <span class="req">Pflicht</span></label>
    <input id="fTitle" maxlength="80" required value="${esc(e ? e.title : '')}" placeholder="z. B. Spielolympiade, ARAM-Turnier, Grillen">
    <label for="fDesc">Beschreibung <span class="opt">optional</span></label>
    <textarea id="fDesc" maxlength="1000" rows="3" placeholder="Leer lassen, wenn es eine Überraschung bleiben soll.">${esc(e ? e.desc : '')}</textarea>
    <div class="grid3">
      <div><label for="fDay">Tag</label><select id="fDay">${[...Array(NDAYS).keys()].map((i) => `<option value="${i}" ${i === d ? 'selected' : ''}>${dayLabel(i)}</option>`).join('')}</select></div>
      <div><label for="fS">Von</label><select id="fS"></select></div>
      <div><label for="fE">Bis</label><select id="fE"></select></div>
    </div>
    <label class="check"><input type="checkbox" id="fStern" ${e && e.stern ? 'checked' : ''}><span>${ICON.star} Mit Stern-Marke-Runde</span></label>
    <p class="err" id="fErr" role="alert"></p>
    <div class="dlg-actions">
      <button type="button" class="btn ghost" data-cancel>Abbrechen</button>
      <button type="submit" class="btn gold">${isNew ? 'Eintragen' : 'Speichern'}</button>
    </div>
  </form>`);
  const fill = () => {
    d = +$('#fDay').value;
    const minS = d * 1440 + DAYSTART, maxS = Math.min((d + 1) * 1440 + DAYSTART - 30, MAXM - 30);
    if (s < minS || s > maxS) { s = Math.max(minS, Math.min(maxS, d * 1440 + 18 * 60)); }
    $('#fS').innerHTML = timeOpts(d, s, minS, maxS);
    if (en <= s) en = s + 60;
    en = Math.min(en, s + 16 * 60, MAXM);
    $('#fE').innerHTML = (() => { const o = []; for (let m = s + 30; m <= Math.min(s + 16 * 60, MAXM); m += 30) o.push(`<option value="${m}" ${m === en ? 'selected' : ''}>${hm(m)}${dayOf(m) > d || m >= (d + 1) * 1440 ? ' (+1)' : ''} · ${((m - s) / 60).toString().replace('.', ',')} h</option>`); return o.join(''); })();
    checkOv();
  };
  const checkOv = () => {
    const hit = overlaps(slotsMap(), s, en, e && e.id);
    const ev = hit && S.events.find((x) => x.id === hit);
    $('#fErr').textContent = ev ? `Überschneidet sich mit „${ev.title}“ (${whenLabel(ev.s, ev.e)}).` : '';
    return !hit;
  };
  $('#fDay').onchange = () => { const dur = en - s, nd = +$('#fDay').value; s = s + (nd - d) * 1440; en = s + dur; fill(); };
  $('#fS').onchange = () => { const dur = en - s; s = +$('#fS').value; en = s + dur; fill(); };
  $('#fE').onchange = () => { en = +$('#fE').value; checkOv(); };
  fill();
  $('#evf [data-close]').onclick = $('#evf [data-cancel]').onclick = () => (isNew ? closeDlg() : eventDlg(e.id));
  $('#evf').onsubmit = async (ev) => {
    ev.preventDefault();
    const title = $('#fTitle').value.trim();
    if (!title) { $('#fErr').textContent = 'Bitte einen Titel eingeben.'; $('#fTitle').focus(); return; }
    if (!checkOv()) return;
    const data = { id: e && e.id, title, desc: $('#fDesc').value.trim(), s, e: en, stern: $('#fStern').checked };
    const before = e ? { title: e.title, desc: e.desc || '', s: e.s, e: e.e, stern: !!e.stern, creator: e.creator } : null;
    if (before && before.title === data.title && before.desc === data.desc && before.s === s && before.e === en && before.stern === data.stern) return eventDlg(e.id);
    const btn = ev.submitter || $('#evf [type=submit]'); btn.disabled = true;
    try {
      const id = await S.store.saveEvent(data, S.me, before);
      toast(isNew ? 'Slot reserviert. Alle wissen jetzt Bescheid.' : 'Gespeichert.');
      S.day = dayOf(s); eventDlg(id);
    } catch (err) {
      btn.disabled = false;
      if (err.code === 'overlap') { $('#fErr').textContent = 'Jemand war schneller: Der Slot überschneidet sich jetzt mit einem anderen Termin.'; }
      else { console.error(err); $('#fErr').textContent = 'Speichern fehlgeschlagen. Bist du online?'; }
    }
  };
  setTimeout(() => $('#fTitle').focus(), 30);
}

// ---------- Verlauf ----------
function viewLog(v) {
  const f = S.logFilter;
  const items = S.log.filter((l) => f === 'all' || (f === 'changes' ? l.action === 'edit' || l.action === 'delete' : l.action === 'comment'));
  v.innerHTML = `<section class="page-head"><h1>Verlauf</h1>
    <p class="muted">Jede Änderung wird protokolliert: wer hat was erstellt, verschoben, umbenannt oder gelöscht.</p>
    <div class="seg">${[['all', 'Alles'], ['changes', 'Änderungen & Löschungen'], ['comment', 'Kommentare']].map(([k, t]) => `<button type="button" data-f="${k}" class="${f === k ? 'on' : ''}">${t}</button>`).join('')}</div></section>
    <ol class="log">${items.length ? items.map(logItem).join('') : '<li class="muted">Noch nichts passiert.</li>'}</ol>`;
  v.onclick = async (e) => {
    const fb = e.target.closest('[data-f]'); if (fb) { S.logFilter = fb.dataset.f; return render(); }
    const r = e.target.closest('[data-restore]');
    if (r) {
      const l = S.log.find((x) => x.id === r.dataset.restore); if (!l) return;
      try { const id = await S.store.saveEvent({ ...l.before, id: l.eventId }, S.me, null); toast('Termin wiederhergestellt.'); eventDlg(id); }
      catch (err) { toast(err.code === 'overlap' ? 'Geht nicht: Der Slot ist inzwischen belegt.' : 'Wiederherstellen fehlgeschlagen.', true); }
      return;
    }
    const o = e.target.closest('[data-ev]'); if (o) eventDlg(o.dataset.ev);
  };
}
function logItem(l) {
  const b = l.before, a = l.after; const exists = S.events.some((x) => x.id === l.eventId);
  const t = esc((a || b || {}).title || l.title || '');
  let head = '', body = '';
  if (l.action === 'create') { head = `hat <b>„${t}“</b> eingetragen`; body = `<p class="muted">${whenLabel(a.s, a.e)}</p>`; }
  if (l.action === 'edit') {
    head = `hat <b>„${esc(b.title)}“</b> geändert`;
    const ch = [];
    if (b.title !== a.title) ch.push(`<li>Titel: <s>${esc(b.title)}</s> → ${esc(a.title)}</li>`);
    if (b.s !== a.s || b.e !== a.e) ch.push(`<li>Zeit: <s>${whenLabel(b.s, b.e)}</s> → ${whenLabel(a.s, a.e)}</li>`);
    if ((b.desc || '') !== (a.desc || '')) ch.push(`<li>Beschreibung: <s>${esc(b.desc) || 'leer'}</s> → ${esc(a.desc) || 'leer (Überraschung)'}</li>`);
    if (!!b.stern !== !!a.stern) ch.push(`<li>Stern-Marke-Runde: ${a.stern ? 'an' : 'aus'}</li>`);
    body = `<ul class="diff">${ch.join('')}</ul>`;
  }
  if (l.action === 'delete') {
    head = `hat <b>„${esc(b.title)}“</b> gelöscht`;
    body = `<p class="muted">War: ${whenLabel(b.s, b.e)} · geplant von ${esc(b.creator)}${b.desc ? ' · „' + esc(b.desc.slice(0, 120)) + '“' : ''}</p>${exists ? '' : `<button type="button" class="btn ghost sm" data-restore="${esc(l.id)}">Wiederherstellen</button>`}`;
  }
  if (l.action === 'comment') { head = `hat <b>„${t}“</b> kommentiert`; body = `<p class="quote">${esc(l.text)}</p>`; }
  return `<li class="li ${l.action}">${ava(l.who, 'ava sm')}<div><p><b>${esc(l.who)}</b> ${head} ${exists && l.action !== 'delete' ? `<button type="button" class="link" data-ev="${esc(l.eventId)}">öffnen</button>` : ''}</p>${body}<p class="ts" title="${fullTs(l.at)}">${ago(l.at)}</p></div></li>`;
}

// ---------- Haus ----------
function viewHouse(v) {
  const facts = [['350 m²', 'Wohnfläche'], ['20', 'Schlafplätze'], ['7', 'Schlafzimmer'], ['3', 'Bäder + 2 Gäste-WCs'], ['4 km', 'zum Strand'], ['3 km', 'zum Supermarkt']];
  const fun = ['Glasfaser-Internet (kostenlos)', 'Poolbillard im Gemeinschaftsraum', 'Airhockey und Tischfußball im Spielraum', 'Tischtennis', 'Whirlpool für 2', 'Überdachte Badetonne für 6 (draußen)', 'Holzkohlegrill und überdachte Terrasse', 'Große Rasenfläche mit Schaukeln'];
  const basics = ['Spülmaschine, Mikrowelle, Kühlschrank', 'Extra Gefrierschrank (200 l)', 'Waschmaschine und Trockner', '2 Flachbild-TVs (dt. + dän. Programme)', 'Fußbodenheizung in den Bädern', 'Nichtraucherhaus', 'Kein Laden von E-Autos möglich', 'Schlüsselübergabe ab 15 Uhr'];
  const addr = 'Houstrupvej 164, 6830 Nørre Nebel, Dänemark';
  v.innerHTML = `
  <section class="house-hero"><img src="img/haus-raum.jpg" alt="Der große Gemeinschaftsraum mit Sofa, Billardtisch und langen Tischen" loading="lazy">
    <div class="cap"><h1>Unser Haus 2027</h1><p>${esc(addr)}</p>
      <p class="links"><a class="btn gold" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}" target="_blank" rel="noopener">In Google Maps öffnen</a>
      <a class="btn ghost" href="https://esmark.de/ferienhaus-30439/" target="_blank" rel="noopener">Alle Fotos bei Esmark</a></p></div></section>
  <section class="facts">${facts.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</section>
  <section class="two">
    <div class="panel"><h2>Zum Zocken und Abschalten</h2><ul class="ticks">${fun.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div class="panel"><h2>Was sonst da ist</h2><ul class="ticks">${basics.map((x) => `<li>${x}</li>`).join('')}</ul></div>
  </section>
  <section class="panel wide"><h2>Lage</h2>
    <p>Houstrup bei Nørre Nebel an der Westküste Jütlands, zwischen Henne Strand und dem Ringkøbing Fjord. Supermärkte und Bäcker gibt es in Nørre Nebel (3 km), einen Minimarkt auf dem Campingplatz Houstrup. In Henne Strand (ca. 4 km) gibt es Restaurants und Geschäfte. Zum Nordseestrand sind es 4 km, also unter 10 Minuten mit Auto oder Rad.</p>
    <p class="muted">Ferienhaus Nr. 30439 bei Esmark · Baujahr 1928, renoviert 2015 · Angaben laut Inserat.</p>
  </section>`;
}

// ---------- Blick in die Zukunft ----------
function seats() {
  const s = Array.isArray(S.fun.seats) ? S.fun.seats.filter((n) => NAMES.includes(n)) : [];
  NAMES.forEach((n) => { if (!s.includes(n)) s.push(n); });
  return s.slice(0, 14);
}
function seatPos(layout) {
  // Positionen in einem 100x100-Raster (Draufsicht). U: 5 links, 4 hinten, 5 rechts. Viereck: 4/3/4/3.
  const P = [];
  if (layout === 'quad') {
    for (let i = 0; i < 4; i++) P.push([22 + i * 18.7, 14, 0]);
    for (let i = 0; i < 3; i++) P.push([88, 30 + i * 20, 90]);
    for (let i = 0; i < 4; i++) P.push([78 - i * 18.7, 88, 180]);
    for (let i = 0; i < 3; i++) P.push([12, 70 - i * 20, 270]);
  } else {
    for (let i = 0; i < 5; i++) P.push([12, 86 - i * 17, 270]);
    for (let i = 0; i < 4; i++) P.push([26 + i * 16, 10, 0]);
    for (let i = 0; i < 5; i++) P.push([88, 18 + i * 17, 90]);
  }
  return P;
}
function viewFuture(v) {
  const layout = S.fun.layout === 'quad' ? 'quad' : 'u';
  const ss = seats(); const P = seatPos(layout);
  v.innerHTML = `
  <section class="page-head"><h1>Blick in die Zukunft</h1>
    <p class="muted">Ostern 2027, 23:41 Uhr, Gemeinschaftsraum in Houstrup. Die Tische stehen, 14 Rechner laufen, Runde 37 im Clash startet gleich. Tippe zwei Plätze an, um sie zu tauschen. Der Sitzplan gilt für alle.</p>
    <div class="seg">${[['u', 'U-Form'], ['quad', 'Viereck']].map(([k, t]) => `<button type="button" data-lay="${k}" class="${layout === k ? 'on' : ''}">${t}</button>`).join('')}</div></section>
  <figure class="vision">
    <a href="img/zukunft-2027.jpg" target="_blank" rel="noopener"><img src="img/zukunft-2027.jpg" alt="KI-Bild: der Gemeinschaftsraum bei Nacht, Gaming-PCs im U, League of Legends auf allen Bildschirmen" loading="lazy"></a>
    <figcaption>So könnte es aussehen: KI-Vision aus dem Raumfoto und unserem LAN-Foto von 2026.</figcaption>
  </figure>
  <h2 class="vision-h">Sitzplan</h2>
  <section class="future">
    <img src="img/raum-nacht.jpg" alt="Der Gemeinschaftsraum des Hauses bei Nacht">
    <div class="holo-wrap"><div class="holo ${layout}">
      ${layout === 'quad' ? '<div class="tbl" style="left:10%;top:8%;width:80%;height:12%"></div><div class="tbl" style="left:10%;top:80%;width:80%;height:12%"></div><div class="tbl" style="left:4%;top:20%;width:12%;height:60%"></div><div class="tbl" style="left:84%;top:20%;width:12%;height:60%"></div>'
        : '<div class="tbl" style="left:4%;top:4%;width:12%;height:92%"></div><div class="tbl" style="left:16%;top:4%;width:68%;height:12%"></div><div class="tbl" style="left:84%;top:4%;width:12%;height:92%"></div>'}
      <div class="rift"></div>
      ${P.map(([x, y, r], i) => `<div class="pc" style="left:${x}%;top:${y}%;--r:${r}deg;--c:${colorOf(ss[i])}"><i></i></div>`).join('')}
    </div></div>
    <div class="labels">${P.map(([x, y], i) => `<button type="button" class="seat ${S.seatSel === i ? 'sel' : ''} ${ss[i] === S.me ? 'me' : ''}" data-seat="${i}" style="--x:${x};--y:${y};--c:${colorOf(ss[i])}">${ava(ss[i], 'ava sm')}<span>${esc(ss[i])}</span></button>`).join('')}</div>
    <div class="glow"></div>
  </section>
  <p class="muted small">Der Sitzplan ist eine Hextech-Vision im echten Raum und gilt für alle.</p>`;
  v.onclick = async (e) => {
    const l = e.target.closest('[data-lay]'); if (l) { await S.store.setFun({ layout: l.dataset.lay }); S.fun.layout = l.dataset.lay; return render(); }
    const st = e.target.closest('[data-seat]'); if (!st) return;
    const i = +st.dataset.seat;
    if (S.seatSel == null) { S.seatSel = i; return render(); }
    if (S.seatSel === i) { S.seatSel = null; return render(); }
    const arr = seats(); [arr[i], arr[S.seatSel]] = [arr[S.seatSel], arr[i]];
    S.seatSel = null; S.fun.seats = arr; render();
    try { await S.store.setFun({ seats: arr }); toast('Plätze getauscht.'); } catch { toast('Konnte Sitzplan nicht speichern.', true); }
  };
  // Beschriftungen an die 3D-Position der Plätze heften
  requestAnimationFrame(placeLabels);
  window.removeEventListener('resize', placeLabels); window.addEventListener('resize', placeLabels);
}
function placeLabels() {
  const wrap = $('.future'); if (!wrap) return;
  const box = wrap.getBoundingClientRect();
  wrap.querySelectorAll('.pc').forEach((pc, i) => {
    const r = pc.getBoundingClientRect(); const lab = wrap.querySelector(`[data-seat="${i}"]`); if (!lab) return;
    lab.style.left = (r.left + r.width / 2 - box.left) + 'px'; lab.style.top = (r.top - box.top) + 'px';
  });
}

// ---------- Stern-Marke ----------
function sternDlg() {
  const st = (S.fun && S.fun.stern) || {};
  const tot = Object.values(st).reduce((a, b) => a + Math.max(0, b), 0);
  const max = Math.max(1, ...Object.values(st));
  const rows = NAMES.map((n) => [n, Math.max(0, st[n] || 0)]).sort((a, b) => b[1] - a[1]);
  openDlg(`<div class="dlg-stern">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="stern-top">
      <svg class="bottle" viewBox="0 0 80 200" aria-hidden="true"><defs><linearGradient id="amb" x1="0" x2="1"><stop offset="0" stop-color="#7a3d0a"/><stop offset=".5" stop-color="#c8781e"/><stop offset="1" stop-color="#6b3307"/></linearGradient></defs>
        <rect x="31" y="4" width="18" height="18" rx="2" fill="#c8aa6e"/><path d="M33 22h14v26c0 8 21 14 21 34v104a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10V82c0-20 21-26 21-34z" fill="url(#amb)" stroke="#f0e6d2" stroke-opacity=".3"/>
        <rect x="16" y="104" width="48" height="56" rx="3" fill="#f0e6d2"/><path d="M40 112l3.3 7.6 8.2.7-6.2 5.4 1.9 8L40 129.4l-7.2 4.3 1.9-8-6.2-5.4 8.2-.7z" fill="#b8001f"/><text x="40" y="148" font-size="8" font-weight="700" text-anchor="middle" fill="#1e2328" font-family="Cinzel,serif">26 %</text></svg>
      <div><h2>Stern-Marke-Zähler</h2>
      <p class="muted">Der Stern unter den Spirituosen, 26 % aus Flensburg. Die Gruppe steht bei</p>
      <p class="big">${tot} <small>${tot === 1 ? 'Runde' : 'Runden'}</small></p></div>
    </div>
    <div class="mine"><span>Deine Runden: <b>${Math.max(0, st[S.me] || 0)}</b></span>
      <button type="button" class="btn ghost sm" data-s="-1" ${!(st[S.me] > 0) ? 'disabled' : ''}>−1</button>
      <button type="button" class="btn gold" data-s="1">${ICON.star} Prost, +1</button></div>
    <ol class="bars">${rows.map(([n, c]) => `<li>${ava(n, 'ava sm')}<span class="n">${esc(n)}</span><span class="bar"><i style="width:${c / max * 100}%;--c:${colorOf(n)}"></i></span><b>${c}</b></li>`).join('')}</ol>
    <p class="muted small">Nur zum Spaß und auf Vertrauensbasis. Wasser zwischendurch hilft beim Ranked.</p>
  </div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#dlgBody').querySelectorAll('[data-s]').forEach((b) => (b.onclick = async () => {
    const n = +b.dataset.s;
    try { await S.store.stern(S.me, n); if (n > 0) toast('Skål!'); setTimeout(sternDlg, 150); } catch { toast('Nicht gespeichert.', true); }
  }));
}

// ---------- Profil ----------
function profileDlg() {
  const cur = mainOf(S.me);
  openDlg(`<div class="dlg-prof">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="prof-top">${ava(S.me, 'ava lg')}<div><h2>${esc(S.me)}</h2><p class="muted">Main: ${esc(champName(cur))}</p></div></div>
    <h3>Wähle deinen Main</h3>
    <div class="champs">${CHAMPS.map((c) => `<button type="button" class="champ ${c === cur ? 'on' : ''}" data-c="${c}" title="${esc(champName(c))}"><span style="background-image:url('${DD}loading/${c}_0.jpg')"></span><i>${esc(champName(c))}</i></button>`).join('')}</div>
    <div class="dlg-actions"><button type="button" class="btn ghost" id="logout">Abmelden / Name wechseln</button></div>
  </div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#dlgBody .champs').onclick = async (e) => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    try { await S.store.setMain(S.me, b.dataset.c); S.fun.mains = { ...(S.fun.mains || {}), [S.me]: b.dataset.c }; header(); profileDlg(); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#logout').onclick = () => { lsSet('dk27-auth', { key: S.key, name: null }); location.hash = ''; location.reload(); };
}

boot();
