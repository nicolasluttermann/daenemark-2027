import { createStore, overlaps } from './store.js';
import { mainAccounts } from './riot-accounts.mjs';
import * as CH from './challenge.mjs';
import * as EV from './event.mjs';
import * as CM from './community.mjs';
import * as H from './h2h.mjs';
import * as Kitchen from '../lan/kitchen.mjs';

import { extend, roadOpen } from '../lan/ui.mjs';
import {splitCash,fewerTransfers} from '../lan/logic.mjs';
const CFG = window.LAN_CONFIG || {};
const BASE_NAMES = ['Dolze', 'Lasse', 'Menko', 'Faho', 'Jojo', 'Timmy', 'Matze', 'Mewes', 'Paul', 'Nils', 'Pascal', 'Tjorven', 'Maxi', 'Nicolas', 'Justus', 'Sammy', 'Jannes'];
const CHAMPS = ['Ahri', 'Jinx', 'Yasuo', 'Garen', 'Lux', 'Thresh', 'LeeSin', 'Ezreal', 'Darius', 'Teemo', 'Vi', 'Ekko', 'Katarina', 'Zed',
  'Jhin', 'Akali', 'MissFortune', 'Leona', 'Morgana', 'Caitlyn', 'Kaisa', 'Sett', 'Yone', 'Viego', 'Pyke', 'Senna', 'Aphelios', 'Gwen',
  'Vex', 'Nami', 'Braum', 'Blitzcrank', 'Annie', 'Malphite', 'Amumu', 'Draven', 'Riven', 'Vayne', 'Fiora', 'Kindred', 'Aatrox', 'Sylas',
  'Seraphine', 'Jayce', 'Viktor', 'Heimerdinger', 'Singed', 'Warwick', 'Rammus', 'Nasus', 'Renekton', 'Shaco', 'Sona', 'Janna', 'Twitch', 'Kayn'];
let NAMES = [...BASE_NAMES];
const syncNames = () => {
  const extra = Array.isArray(S.fun.people) ? S.fun.people.filter((n) => typeof n === 'string' && n && !BASE_NAMES.includes(n)) : [];
  NAMES = [...new Set([...BASE_NAMES, ...extra])];
};
const hashN = (n) => [...String(n)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const CHAMP_LABEL = { LeeSin: 'Lee Sin', MissFortune: 'Miss Fortune', Kaisa: "Kai'Sa", Belveth: "Bel'Veth" };
const DEFAULT_MAIN = {
  Dolze: 'Riven', Lasse: 'Rumble', Menko: 'Syndra', Faho: 'Yone', Jojo: 'Kaisa',
  Timmy: 'Soraka', Matze: 'Nocturne', Mewes: 'Taric', Paul: 'Thresh', Nils: 'Smolder',
  Pascal: 'Tristana', Tjorven: 'Sion', Maxi: 'Thresh', Nicolas: 'Jhin',
  Justus: 'Belveth', Sammy: null, Jannes: null,
};
const PROFILE_POOL = [...new Set([...CHAMPS,...Object.values(DEFAULT_MAIN).filter(Boolean)])];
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
const colorOf = (n) => { const i = NAMES.indexOf(n); return COLORS[(i >= 0 ? i : hashN(n)) % COLORS.length]; };
const defMain = (n) => Object.hasOwn(DEFAULT_MAIN, n) ? DEFAULT_MAIN[n] : CHAMPS[hashN(n) % CHAMPS.length];
const mainOf = (n) => (S.fun.mains && S.fun.mains[n]) || defMain(n);
const champName = (c) => (CH_NAMES && CH_NAMES[c]) || CHAMP_LABEL[c] || c;
const teamArt = new Map([
  ['Lasse', 'img/lasse-trikot.webp'],
  ['Justus', 'img/justus-trikot.webp'],
  ['Sammy', 'img/sammy-trikot.webp'],
  ['Jannes', 'img/jannes-trikot.webp'],
]);
const mainArt = (n, kind='loading') => {
  const champ = mainOf(n);
  return champ ? `${DD}${kind}/${encodeURIComponent(champ)}_0.jpg` : teamArt.get(n) || '';
};
const ava = (n, cls = 'ava') => {
  const art = mainArt(n), initial = esc((n || '?')[0]);
  return `<span class="${cls}${!art ? ' initial' : art === teamArt.get(n) ? ' pic' : ''}" style="--c:${colorOf(n)}${art ? `;background-image:url('${art}')` : ''}" data-i="${initial}">${art ? '' : `<span aria-hidden="true">${initial}</span>`}</span>`;
};
// Gruppenfoto (Anmeldeseite, Kalender, Ende des Intros). Zum Austauschen nur diese eine Datei ersetzen.
const CREW_IMG = 'img/pyo-dk2027-v4.webp?v=91';
document.querySelectorAll('img.crew-src').forEach((im) => {
  im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => im.closest('.crew-hero,.crew-ban').classList.add('on')); };
  im.onerror = () => im.closest('.crew-hero,.crew-ban').classList.add('gone');
  im.src = CREW_IMG;
});
const ICON = {
  trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.7zm10 0v2.7A2 2 0 0 0 18 8V7z" fill="currentColor"/></svg>',
  strike: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="currentColor"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5C6.5 5 2.7 8.6 1 12c1.7 3.4 5.5 7 11 7s9.3-3.6 11-7c-1.7-3.4-5.5-7-11-7zm0 11.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" fill="currentColor"/></svg>',
  food: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v8a3 3 0 0 0 2 2.8V22h2v-9.2A3 3 0 0 0 13 10V2h-2v7h-1V2H9v7H8V2zm10 0c-2 0-3 2.5-3 6v5h2v9h2V2z" fill="currentColor"/></svg>',
  cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM1 2v2h2l3.6 7.6-1.4 2.4A2 2 0 0 0 7 17h12v-2H7.4l1.1-2h7.5a2 2 0 0 0 1.7-1l3.6-6.5A1 1 0 0 0 20.4 4H5.2l-.9-2z" fill="currentColor"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a5 5 0 0 0-5 5v3H5v12h14V10h-2V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 1 1 6 0v3z" fill="currentColor"/></svg>',
  list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h2v2H4zm4 0h12v2H8zM4 11h2v2H4zm4 0h12v2H8zM4 17h2v2H4zm4 0h12v2H8z" fill="currentColor"/></svg>',
  cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v2H4a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3V2h-2v2H9V2zM5 9h14v10H5z" fill="currentColor"/></svg>',
  spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21zm4.8 15.15a.65.65 0 0 1-.9.22c-2.46-1.5-5.56-1.84-9.2-1.01a.65.65 0 1 1-.3-1.27c3.99-.91 7.4-.52 10.18 1.17.31.19.4.6.22.89zm1.28-2.85a.82.82 0 0 1-1.12.27c-2.82-1.73-7.12-2.23-10.45-1.22a.82.82 0 1 1-.47-1.57c3.8-1.15 8.54-.6 11.77 1.39.38.24.5.74.27 1.13zm.11-2.97C14.8 8.82 9.2 8.63 5.96 9.62a.98.98 0 1 1-.57-1.88c3.72-1.13 9.9-.91 13.8 1.4a.98.98 0 0 1-1 1.69z" fill="currentColor"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3a9 9 0 0 0-9 9H1l3.9 3.9L9 12H6a7 7 0 1 1 2.06 4.94l-1.42 1.42A9 9 0 1 0 13 3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z" fill="currentColor"/></svg>',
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
const S = { me: null, normalView: true, key: null, store: null, events: [], comments: [], log: [], fun: {}, loaded: false, shop: [], meals: [], stats: null, gear: [], gearLoaded: false, cash: [], live: null,
  shopFilter: 'all', team: null, open: {},
  full: lsGet('dk27-full') || false, day: null, logFilter: 'all', seatSel: null };

// ---------- Login ----------
async function checkKey(key) { return (await sha('check|' + key)) === CFG.passCheck; }

async function boot() {
  setBg(true);
  await spCallback();
  const saved = lsGet('dk27-auth');
  if (saved && saved.guest) { S.me = GUEST; S.guest = true; return start(); }
  if (saved && saved.key && saved.name && await checkKey(saved.key)) { S.key = saved.key; S.me = saved.name; return start(); }
  showLogin(saved && saved.key && await checkKey(saved.key) ? saved.key : null);
}

function setBg(login) {
  const champ = ['Jinx', 'Ahri', 'Yasuo', 'Ekko', 'Vi', 'Lux', 'Thresh', 'Viego'][Math.floor(Math.random() * 8)];
  $('#bg').innerHTML = `<div class="bg-house"></div>${login ? `<div class="bg-splash" style="background-image:url('${DD}splash/${champ}_0.jpg')"></div>` : ''}<div class="bg-shade"></div>`;
}

function showLogin(knownKey) {
  $('#app').hidden = true; $('#login').hidden = false;
  const tiles = () => {
    $('#names').innerHTML = NAMES.map((n) => `<button type="button" class="name-tile" data-n="${esc(n)}" style="--c:${colorOf(n)}">
      ${mainArt(n) ? `<span class="art" style="background-image:url('${mainArt(n)}')"></span>` : `<span class="art initial" aria-hidden="true">${esc(n[0])}</span>`}${pwOf(n) ? `<span class="lock" title="Mit Passwort geschützt">${ICON.lock}</span>` : ''}<span class="nm">${esc(n)}</span></button>`).join('')
      + `<button type="button" class="name-tile new" data-guest="1"><span class="plus">${ICON.eye || '👁'}</span><span class="nm">Als Gast</span></button>`;
  };
  const pick = () => {
    $('#pwForm').hidden = true; $('#pick').hidden = false;
    ensureStore();
    S.store.onFun((f) => { S.fun = f || {}; syncNames(); if (!$('#pick').hidden) tiles(); }, () => {});
    tiles();
  };
  if (knownKey) { S.key = knownKey; pick(); }
  $('#pwForm').onsubmit = async (e) => {
    e.preventDefault();
    const pw = $('#pw').value.trim();
    const key = await sha('dk27|' + pw);
    if (!(await checkKey(key))) {
      $('#pwErr').textContent = 'Falsches Passwort. Frag Nicolas.'; $('#pw').select(); return;
    }
    S.key = key; $('#pwErr').textContent = ''; pick();
  };
  $('#guestBtn').onclick = () => { lsSet('dk27-auth', { guest: true }); S.me = GUEST; S.guest = true; start(); };
  $('#names').onclick = (e) => {
    if (e.target.closest('[data-guest]')) return $('#guestBtn').onclick();
    if (e.target.closest('[data-new]')) return addPersonDlg((n) => { S.me = n; saveAuth(); start(); });
    const b = e.target.closest('[data-n]'); if (!b) return;
    const n = b.dataset.n;
    if (!pwOf(n)) return pwFirstDlg(n);
    pwLoginDlg(n);
  };
  setTimeout(() => $('#pw') && !$('#pwForm').hidden && $('#pw').focus(), 50);
}


// ---------- Gastzugang (nur ansehen, ohne Passwort) ----------
// Gäste lesen nie die echten Daten, sondern einen Spiegel unter lan/<GUEST_KEY>/meta/snap (JSON-Text),
// den die Browser der Mitglieder nach Änderungen schreiben. Rangliste/Live schreiben die Riot-Skripte zusätzlich dorthin.
// Kasse, Awards, Mitfahrer, Verlauf und Passwörter sind nicht im Spiegel.
const GUEST = 'Gast';
const GUEST_KEY = 'ac135ab4fc26386c1cedc9ffbca620edce665a927bfc3a0a42b557540c94e683'; // sha256('dk27-gast-spiegel')
function guestStore(base) {
  const subs = []; let snap = null;
  base.onDoc('meta', 'snap', (x) => { try { snap = x && x.data ? JSON.parse(x.data) : {}; } catch { snap = {}; } subs.forEach((f) => f(snap)); }, () => {});
  const sub = (f) => { subs.push(f); if (snap) f(snap); };
  const deny = () => { setTimeout(() => toast('Als Gast kannst du nur ansehen.', true), 30); return Promise.reject(new Error('guest')); };
  const t = {
    mode: base.mode,
    onEvents: (cb) => sub((s) => cb(s.events || [])), onComments: (cb) => sub((s) => cb(s.comments || [])), onLog: (cb) => cb([]),
    onFun: (cb) => sub((s) => cb(s.fun || {})), onColl: (n, cb) => sub((s) => cb(s[n] || [])),
    onDoc: (n, id, cb, err) => (id === 'stats' || id === 'live' || id === 'challenge' ? base.onDoc(n, id, cb, err) : id === 'pickem' || id === 'strikes' ? sub((s) => cb(s[id] || {})) : cb(null)),
  };
  return new Proxy(t, { get: (o, k) => (k in o ? o[k] : deny) });
}
let mirT = null, mirLast = '';
function mirror() {
  if (S.guest || !S.loaded || !S.store) return;
  clearTimeout(mirT);
  mirT = setTimeout(async () => {
    const fun = { ...S.fun }; delete fun.pw; delete fun.guest;
    const data = JSON.stringify({ events: S.events, comments: S.comments, meals: S.meals, shop: S.shop, gear: S.gear, fun, pickem: S.pickem || {}, strikes: S.strikes || {} });
    if (data === mirLast) return; mirLast = data;
    try { await createStore(CFG.firebase, GUEST_KEY).put('meta', 'snap', { at: Date.now(), data }, null, false); } catch (e) { mirLast = ''; console.warn('Gast-Spiegel', e); }
  }, 8000);
}
function guestDlg() {
  openDlg(`<div class="dlg-form"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Gastzugang</h2><p class="muted">Du siehst die Seite als Gast und kannst nichts ändern.</p>
    <div class="dlg-actions"><span class="sp"></span><button type="button" class="btn gold" id="gOut">Mit Passwort anmelden</button></div></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#gOut').onclick = () => { lsSet('dk27-auth', null); location.hash = ''; location.reload(); };
}

// ---------- Start ----------
function ensureStore() {
  if (S.store) return;
  S.store = S.guest ? guestStore(createStore(CFG.firebase, GUEST_KEY)) : createStore(CFG.firebase, S.key);
}
function start(personalLogin = false) {
  S.app = true;
  $('#login').hidden = true; $('#app').hidden = false; setBg(false);
  ensureStore();
  document.body.classList.toggle('guest', !!S.guest);
  $('#demoBar').hidden = S.store.mode !== 'demo';
  const fail = (err) => { console.error(err); $('#offline').hidden = false; $('#offline').textContent = 'Datenbank nicht erreichbar (' + (err.code || err.message) + '). Bitte Seite neu laden.'; };
  const loadedTimer = setTimeout(() => { if (!S.loaded) { $('#offline').hidden = false; } }, 10000);
  S.store.onEvents((l) => { S.events = l.sort((a, b) => a.s - b.s); S.loaded = true; mirror(); clearTimeout(loadedTimer); $('#offline').hidden = true; render(); }, fail);
  S.store.onComments((l) => { S.comments = l.sort((a, b) => a.at - b.at); mirror(); render(true); }, fail);
  S.store.onLog((l) => { S.log = l.filter((x) => !/^prop-/.test(x.action)); // Mitfahrer bleibt anonym, auch alte Einträge
    if (route() === 'verlauf') render(); else { const b = $('#view .hist-btn'); if (b) { b.remove(); histButton(route()); } } }, fail);
  S.store.onFun((f) => {
    const previous = S.fun?.jams?.[S.me]?.at;
    S.fun = f || {}; syncNames(); pwGuard(); mirror(); header(); render(true);
    if (S.fun.jams?.[S.me]?.at !== previous) spPoll();
  }, fail);
  S.store.onColl('shop', (l) => { S.shop = l; mirror(); if (['einkauf', 'heute'].includes(route())) render(true); }, fail);
  S.store.onColl('meals', (l) => { S.meals = l; mirror(); if (['essen', 'einkauf','heute'].includes(route())) render(true); }, fail);
  S.store.onColl('gear', (l) => { S.gear = l; mirror(); S.gearLoaded = true; if (route() === 'technik') render(true); }, fail);
  S.store.onColl('cash', (l) => { S.cash = l; if (route() === 'kasse') render(true); }, fail);
  S.store.onDoc('meta', 'strikes', (x) => { S.strikes = x || {}; strikeHeader(); mirror(); const d = dlg(); if (d.open && $('#dlgBody .dlg-strike') && !($('#skText') && $('#skText').value) && document.activeElement !== $('#skWho')) sternDlg(); }, fail);
  S.store.onDoc('meta', 'pickem', (x) => { S.pickem = x || {}; mirror(); if (route() === 'pickem' && !dlg().open && !S.pkDirty) render(true); }, fail);
  S.store.onDoc('meta', 'votes', (x) => { S.votes = x || {}; propAuto(); propDot(); if (route() === 'mitfahrer' && !dlg().open) render(true); }, fail);
  S.store.onDoc('meta', 'klit', (x) => { S.klit = x || {}; if (route() === 'awards' && !dlg().open && !S.awDirty) render(true); }, fail);
  S.store.onDoc('meta', 'poll', (x) => { S.poll = x || {}; if (route() === 'awards' && !dlg().open && !S.awDirty) render(true); }, fail);
  S.store.onDoc('meta', 'live', (x) => { S.live = x; liveDot(); if (['rangliste', 'heute', 'statistik'].includes(route())) render(true); }, fail);
  setInterval(() => { liveDot(); if (route() === 'rangliste' && !dlg().open) render(true); }, 60000);
  S.store.onDoc('meta', 'event', (x) => { S.ev = EV.eventCfg(x); navFeat(); if (['community','admin','duell','teams','meilensteine','spieler','wrapped'].includes(route()) && !dlg().open) render(true); }, fail);
  S.store.onDoc('meta', 'pr', (x) => { S.pr = x || {}; roundAuto('pr'); if (['power-ranking', 'community', 'admin'].includes(route()) && !dlg().open && !S.prDrag) render(true); }, fail);
  if(!S.guest){
    S.store.onDoc('meta','gameIdeas',x=>{S.ideas=x||{};if(route()==='spiele'&&!dlg().open)render(true)},fail)
    S.store.onDoc('meta','foodChecks',x=>{S.foodChecks=x?.items||{};if(route()==='einkauf'&&!dlg().open)render(true)},fail)
  }
  S.store.onDoc('meta', 'cards', (x) => { S.cards = x || {}; roundAuto('cards'); if (['spielerkarten', 'spieler', 'community', 'admin', 'power-ranking'].includes(route()) && !dlg().open && !S.prDrag) render(true); }, fail);
  S.store.onDoc('meta', 'profiles', (x) => { S.prof = (x && x.p) || {}; if (['community', 'spielerkarten', 'spieler', 'power-ranking'].includes(route()) && !dlg().open && !S.prDrag) render(true); }, fail);
  S.store.onDoc('meta', 'challenge', (x) => { S.ch = x || {}; chMemo.k = null;
    if (route() === 'heute') return updateHomeChallenge();
    if (['challenge','rangliste','duell','statistik','wrapped'].includes(route()) && !dlg().open) render(true); }, fail);
  S.store.onDoc('meta', 'stats', (x) => { S.stats = x; if (['rangliste', 'statistik', 'teams', 'pickem', 'duell','wrapped'].includes(route()) && !S.pkDirty && !dlg().open) render(true); }, fail);
  loadChamps();
  header();
  window.addEventListener('hashchange', () => render());
  let w = innerWidth; window.addEventListener('resize', () => { if ((w >= 900) !== (innerWidth >= 900)) { w = innerWidth; render(); } });
  $('#meBtn').onclick = S.guest ? guestDlg : profileDlg;
  $('#sternBtn').onclick = sternDlg;
  $('#jamBtn').onclick = jamDlg;
  $('#twBtn').onclick = twDlg;
  const replay = e => { e.preventDefault(); showIntro(null, true); };
  $('.logo').onclick = replay;
  $('#introReplay').onclick = replay;
  // A restored session has no password data until the first store update.
  // Never wait on pwOf() to offer the flight, or show the greeting twice.
  if (touchIntro()) loadIntro().catch(() => {});
  if (personalLogin && !S.guest) {
    // Während des Anflugs das eigene Begrüßungsbild laden.
    loadPics([idOf(S.me)]);
    showIntro(S.me);
  }
  else if (touchIntro() ? !lsGet(mobileIntroKey()) : !lsGet('dk27-intro') && (S.guest || lsGet('dk27-auth')?.pwv)) {
    setTimeout(() => { if (!dlg().open && !introPending) showIntro(); }, 350);
  }
  setInterval(jamBar, 60000);
  setInterval(() => { if (route() === 'kalender') drawNow(); }, 60000);
  render();
}

function header() {
  const toggle=$('#viewSwitch')
  toggle.hidden=S.me!==ADMIN||S.guest
  toggle.textContent=S.normalView?'Spieleransicht':'⚙ Admin'
  toggle.title=S.normalView?'Zum Admin-Modus wechseln':'Zur Spieleransicht wechseln'
  toggle.setAttribute('aria-pressed',String(!!S.normalView))
  toggle.onclick=switchView
  $('#gamesLink').hidden=!!S.guest
  $('#aramLink').hidden=!isAdmin()
  $('#meName').textContent = S.me;
  $('#meAva').outerHTML = ava(S.me).replace('<span ', '<span id="meAva" ');
  strikeHeader();
  jamBar();
}

// ---------- Spotify-Jams ----------
const JAM_TTL = 12 * 3600e3;
const jams = () => Object.entries((S.fun && S.fun.jams) || {}).filter(([, j]) => j && j.url && Date.now() - (j.at || 0) < JAM_TTL).sort((a, b) => b[1].at - a[1].at);
const jamOk = (u) => /^https:\/\/([a-z0-9-]+\.)*(spotify\.com|spotify\.link)\/\S+$/i.test(u);
function jamBar() {
  const list = jams(), bar = $('#jamBar');
  $('#jamBtn').classList.toggle('on', list.length > 0);
  $('#jamCnt').textContent = list.length || '';
  bar.hidden = !list.length;
  bar.innerHTML = list.map(([n, j]) => {
    const p = j.now?.t ? j.now : null;
    const stale = p && (!p.at || Date.now() - p.at >= 300e3);
    const eq = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
    const track = x => esc(x.t) + (x.a ? ' · ' + esc(x.a) : '');
    const info = !p ? '<span class="nx">Noch keine Songdaten</span>' :
      stale ? `<span class="song">Zuletzt · ${track(p)}</span><span class="nx">${p.at ? ago(p.at) : 'Aktualisierung ausstehend'}</span>` :
      `<span class="song">${eq}${track(p)}</span>${p.next?.t ? `<span class="nx">Danach: ${track(p.next)}</span>` : ''}`;
    return `<a class="jam ${p ? 'np' : ''}" href="${esc(j.url)}" target="_blank" rel="noopener" style="--c:${colorOf(n)}">
      ${p?.img ? `<img class="cover" src="${esc(p.img)}" alt="">` : ava(n,'ava xs')}
      <span class="jt"><b>${esc(j.title || n + 's Jam')}</b>${info}</span><small>beitreten</small></a>`;
  }).join('')
    + `<button type="button" class="jam-add" data-jam-new>${ICON.plus}<span>Jam teilen</span></button>`;
  bar.onclick = (e) => { if (e.target.closest('[data-jam-new]')) jamDlg(); };
}

// ---------- Spotify: aktueller Song des eigenen Jams (PKCE, nur im Browser des Hosts) ----------
const SP_ID = (CFG.spotify && CFG.spotify.clientId) || '';
const SP_REDIRECT = location.origin + location.pathname;
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function spLogin() {
  const ver = b64u(crypto.getRandomValues(new Uint8Array(48))), state = b64u(crypto.getRandomValues(new Uint8Array(12)));
  lsSet('dk27-sp-pkce', { ver, state, hash: location.hash });
  const ch = b64u(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ver)));
  const q = new URLSearchParams({ response_type: 'code', client_id: SP_ID, scope: 'user-read-currently-playing user-read-playback-state', code_challenge_method: 'S256', code_challenge: ch, redirect_uri: SP_REDIRECT, state });
  location.href = 'https://accounts.spotify.com/authorize?' + q;
}
async function spToken(body) {
  const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: SP_ID, ...body }) });
  if (!r.ok) {
    const detail = await r.json().catch(() => ({}));
    throw spError(r, detail.error === 'invalid_grant' ? 401 : r.status);
  }
  if (body.refresh_token && lsGet('dk27-sp')?.rt !== body.refresh_token) throw Error('Verbindung geändert');
  const j = await r.json(); const old = lsGet('dk27-sp') || {};
  const t = { at: j.access_token, rt: j.refresh_token || old.rt, exp: Date.now() + (j.expires_in - 60) * 1000 };
  lsSet('dk27-sp', t); return t;
}
async function spCallback() {
  const q = new URLSearchParams(location.search), code = q.get('code'), st = q.get('state'), pk = lsGet('dk27-sp-pkce');
  if (!pk || !st) return;
  const back = pk.hash || '';
  localStorage.removeItem('dk27-sp-pkce');
  history.replaceState(null, '', SP_REDIRECT + back);
  if (!code || st !== pk.state) return setTimeout(() => toast('Spotify-Verbindung abgebrochen.', true), 800);
  try { await spToken({ grant_type: 'authorization_code', code, redirect_uri: SP_REDIRECT, code_verifier: pk.ver }); setTimeout(() => toast('Mit Spotify verbunden.'), 800); }
  catch { setTimeout(() => toast('Spotify-Anmeldung fehlgeschlagen. Ist dein Konto in der App freigeschaltet?', true), 800); }
}
let spBusy = false, spWait = 0, spStatus = '';
const spConnected = () => !!lsGet('dk27-sp')?.rt;
function spError(r, status = r.status) {
  if (status === 429) spWait = Date.now() + Math.max(15, Number(r.headers.get('Retry-After')) || 60) * 1000;
  return Object.assign(Error('Spotify'), {status});
}
async function spGet(path) {
  let t = lsGet('dk27-sp');
  if (!t?.rt) throw Object.assign(Error('Spotify'), {status:401});
  const refresh = () => spToken({ grant_type: 'refresh_token', refresh_token: t.rt });
  if (Date.now() >= t.exp) t = await refresh();
  for (let attempt=0; attempt<2; attempt++) {
    const r = await fetch('https://api.spotify.com/v1' + path, { headers:{ Authorization:'Bearer ' + t.at } });
    if (r.status === 401 && !attempt) { t = await refresh(); continue; }
    if (!r.ok) throw spError(r);
    return r.status === 204 ? {} : await r.json() || {};
  }
}
const spTrack = x => x?.name ? {
  t: x.name, a: (x.artists || [x.show || {}]).map(y => y.name).filter(Boolean).join(', '),
  img: ((x.album || x).images || []).slice(-1)[0]?.url || ''
} : null;
function spInfo(msg) {
  spStatus = msg;
  if ($('#spInfo')) $('#spInfo').textContent = msg;
  if ($('#spRetry')) $('#spRetry').disabled = spBusy;
}
async function saveJam(name, value) {
  await S.store.setFun({jams:{[name]:value}});
  S.fun.jams = {...S.fun.jams, [name]:value};
  jamBar();
}
async function spPoll(force = false) {
  const me = S.me, mine = S.fun?.jams?.[me];
  if (!S.app || !me || S.guest || !SP_ID || !spConnected() || !mine?.url || spBusy || Date.now()-mine.at >= JAM_TTL) return;
  if (Date.now()<spWait) return spInfo('Spotify begrenzt die Anfragen. Die Seite versucht es automatisch erneut.');
  const current = j => j?.url===mine.url && j.at===mine.at && S.me===me && spConnected() && !S.guest;
  spBusy = true;
  if (force) spInfo('Titel werden abgerufen …');
  try {
    let queue;
    try { queue = await spGet('/me/player/queue'); }
    catch (e) { if ([401,429].includes(e.status)) throw e; }
    let cur = spTrack(queue?.currently_playing);
    if (!cur) {
      const playback = await spGet('/me/player/currently-playing');
      if (playback.is_playing !== false) cur = spTrack(playback.item);
    }
    if (!current(S.fun.jams?.[me])) return;
    if (!cur) return spInfo('Keine aktive Wiedergabe. Starte in Spotify einen Song und aktualisiere hier.');
    const next = spTrack(queue?.queue?.[0]);
    const now = {...cur, next: next ? {t:next.t,a:next.a} : null, at:Date.now()};
    const signature = x => x && JSON.stringify([x.t,x.a,x.next?.t,x.next?.a]);
    if (force || signature(now)!==signature(mine.now) || now.at - (mine.now?.at || 0) >= 120e3) {
      if (S.store.mode === 'demo') await saveJam(me,{...mine,now});
      else await S.store.tx('meta','fun', doc => current(doc?.jams?.[me]) ? {jams:{[me]:{now}}} : null);
    }
    spInfo(next ? 'Aktueller und nächster Song sind sichtbar.' : 'Aktueller Song sichtbar. Spotify liefert gerade keinen nächsten Titel.');
  } catch (e) {
    if (!current(S.fun.jams?.[me])) return;
    if (e.status===401 || e.status===403) {
      spInfo('Spotify hat den Zugriff abgelehnt. Bitte verbinde dein Konto erneut.');
      if (e.status===401) spWait = Date.now()+60000;
    } else spInfo(e.status===429 ? 'Spotify begrenzt die Anfragen. Die Seite versucht es automatisch erneut.' :
      'Aktualisierung fehlgeschlagen. Prüfe deine Verbindung und versuche es erneut.');
  } finally { spBusy=false; if ($('#spRetry')) $('#spRetry').disabled=false; }
}
setInterval(spPoll, 15000);
function resumeJam() { if (S.app && !document.hidden) { jamBar(); spPoll(); } }
document.addEventListener('visibilitychange',resumeJam);
window.addEventListener('online',resumeJam);
function jamDlg() {
  const mine = jams().find(([n]) => n === S.me);
  const save = val => saveJam(S.me,val);
  openDlg(`<form class="dlg-form" id="jForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2 class="jam-h">${ICON.spotify} Spotify-Jam teilen</h2>
    ${jams().length ? `<ul class="alts">${jams().map(([n, j]) => `<li>${ava(n, 'ava xs')}<span>${esc(j.title || n + 's Jam')} <small class="muted">· ${ago(j.at)}</small></span><a href="${esc(j.url)}" target="_blank" rel="noopener">beitreten</a>${n === S.me ? '' : `<button type="button" class="ico" data-rm="${esc(n)}" aria-label="Jam entfernen">${ICON.x}</button>`}</li>`).join('')}</ul>` : ''}
    <label for="jUrl">Link zu deinem Jam</label><input id="jUrl" type="url" inputmode="url" placeholder="https://spotify.link/…" value="${esc(mine ? mine[1].url : '')}" autocomplete="off" required>
    <label for="jTitle">Name <span class="opt">optional</span></label><input id="jTitle" maxlength="40" placeholder="${esc(S.me)}s Jam" value="${esc(mine && mine[1].title ? mine[1].title : '')}">
    ${SP_ID ? `<div class="sp-con">${ICON.spotify}<span>Songvorschau</span>
      <button type="button" class="link" id="spOn">${spConnected() ? 'Neu verbinden' : 'Mit Spotify verbinden'}</button>
      ${spConnected() ? `<button type="button" class="link" id="spOff">Trennen</button>` : ''}
      <p>Für aktuelle Titel den Jam teilen und diese Seite im verbundenen Browser offen lassen.</p>
      ${mine && spConnected() ? `<p id="spInfo" role="status">${esc(spStatus || 'Spotify ist verbunden.')}</p>
      <button type="button" class="btn ghost sm" id="spRetry" ${spBusy ? 'disabled' : ''}>Jetzt aktualisieren</button>` : ''}</div>` : ''}
    <p class="err" id="jErr" role="alert"></p>
    <div class="dlg-actions">${mine ? '<button type="button" class="btn danger" id="jEnd">Meinen Jam beenden</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">${mine ? 'Aktualisieren' : 'Teilen'}</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  if ($('#spOn')) $('#spOn').onclick = spLogin;
  if ($('#spRetry')) $('#spRetry').onclick = () => spPoll(true);
  if ($('#spOff')) $('#spOff').onclick = async () => {
    localStorage.removeItem('dk27-sp');
    spStatus = ''; spWait = 0;
    if (mine) try { await save({...mine[1], now:null}); } catch { toast('Vorschau konnte nicht entfernt werden.',true); }
    jamDlg();
  };
  const ul = $('#dlgBody .alts');
  if (ul) ul.onclick = async e => {
    const b = e.target.closest('[data-rm]');
    if (!b) return;
    try { await saveJam(b.dataset.rm,null); jamDlg(); } catch { toast('Nicht gespeichert.',true); }
  };
  if (mine) $('#jEnd').onclick = async () => { try { await save(null); closeDlg(); toast('Jam beendet.'); } catch { toast('Nicht gespeichert.', true); } };
  $('#jForm').onsubmit = async (e) => {
    e.preventDefault();
    const url = $('#jUrl').value.trim();
    if (!jamOk(url)) { $('#jErr').textContent = 'Bitte einen Spotify-Link einfügen (spotify.link oder open.spotify.com).'; return; }
    try { await save({ url, title: $('#jTitle').value.trim(), at: Date.now(), now: mine?.[1].url === url ? mine[1].now || null : null }); closeDlg(); toast('Jam geteilt.'); spPoll(true); } catch { $('#jErr').textContent = 'Konnte nicht speichern.'; }
  };
}

const routeFull = () => (location.hash || '#heute').slice(1);
const route = () => routeFull().split('/')[0];
const routeArg = () => { try { return decodeURIComponent(routeFull().split('/').slice(1).join('/')); } catch { return ''; } };

const GUEST_HIDE = ['kasse', 'awards', 'mitfahrer', 'verlauf', 'community', 'admin', 'power-ranking', 'spielerkarten', 'spieler', 'duell', 'prognosen', 'spiele', 'meilensteine'];
// Menüpunkte für Community-Bereiche erst zeigen, wenn sie offen sind (Admin sieht die Vorschau)
function navFeat() { document.querySelectorAll('#nav [data-fv]').forEach((a) => (a.hidden = !!S.guest || !featVisible(a.dataset.fv))); }
function render(soft) {
  wrapBanner();
  if (S.guest && GUEST_HIDE.includes(route())) { location.hash = '#heute'; return; }
  const r = route();
  if (r === 'aram' && !isAdmin()) {
    $('#view').replaceChildren()
    location.hash = '#statistik'
    return
  }
  if(soft&&r==='spiele'&&document.activeElement?.closest?.('.talk'))return;
  if (!soft) { S.pkDirty = false; S.awDirty = false; }
  document.querySelectorAll('#nav [data-r]').forEach((a) => a.classList.toggle('on', a.dataset.r.split(' ').includes(r)));
  if ($('#infoBtn')) $('#infoBtn').classList.toggle('on', r === 'hilfe');
  document.querySelectorAll('#nav .ngm a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + r));
  navFeat();
  if (!soft) navClose();
  $('#crewBan').hidden = r !== 'kalender' && r !== 'heute';
  if (soft && (r === 'haus')) return;
  const v = $('#view');
  v.dataset.page = r;
  v.onclick = null;
  const keepScroll = v.querySelector('.cal-scroll');
  const sc = keepScroll ? [keepScroll.scrollLeft, keepScroll.scrollTop] : null;
  ({ heute: viewToday, kalender: viewCal, programm: viewList, essen: viewMeals, einkauf: viewShop, technik: viewGear, kasse: viewCash, rangliste: viewRank, challenge: viewChallenge, statistik: viewStats, aram: viewChaos, teams: viewTeams, verlauf: viewLog, awards: viewAwards, pickem: viewPicks, haus: viewHouse, mitfahrer: viewProps, hilfe: viewHelp, community: viewCommunity, admin: viewAdmin, 'power-ranking': viewPower, spielerkarten: (x) => (routeArg() === 'bewerten' ? viewRate(x) : viewCards(x)), spieler: viewPlayer, duell: viewDuel, spiele: viewGames, wrapped: viewWrapped, prognosen: viewCommunity, meilensteine: (x) => lockedView(x, 'milestones') }[r] || viewCal)(v);
  if (!S.guest) extend({v,r,S,names:NAMES,admin:isAdmin(),idOf,profOf,scoreOf,cardData,h2hGames,CM,EV,esc,toast,render,featOn,featVisible,T_ARRIVE,T_LEAVE});
  const ns = v.querySelector('.cal-scroll'); if (ns && sc) { ns.scrollLeft = sc[0]; ns.scrollTop = sc[1]; }
  histButton(r);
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
  v.innerHTML = `
  <section class="cal-head">
    <div>
      <h1>Wer plant was?</h1>
      <p class="muted">${cnt} ${cnt === 1 ? 'Termin' : 'Termine'}</p>
      ${countdown()}
    </div>
    <div class="cal-tools">
      <button class="btn gold" id="newEv" type="button">${ICON.plus}<span>Termin eintragen</span></button>
      <a class="btn ghost" href="#programm">${ICON.list}<span>Listenansicht</span></a>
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
  <section class="page-head"><h1>Listenansicht</h1><p class="links"><a class="btn ghost sm" href="#kalender">${ICON.cal}<span>Zur Kalenderansicht</span></a></p></section>
  ${next ? `<button type="button" class="next-up" data-ev="${esc(next.id)}"><span class="lbl">${next.s <= n ? 'Läuft gerade' : 'Als Nächstes'}</span><b>${esc(next.title)}</b><span>${whenLabel(next.s, next.e)} · von ${esc(next.creator)}</span></button>` : ''}
  <div class="days">
  ${[...Array(NDAYS).keys()].map((d) => {
    const evs = S.events.filter((e) => dayOf(e.s) === d);
    return `<section class="day"><h2>${dayLabel(d, true)}</h2>
      ${evs.length ? evs.map(card).join('') : `<button type="button" class="empty" data-add="${d}">Termin eintragen</button>`}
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
function openDlg(html, evId, lock) {
  const d = dlg(); $('#dlgBody').innerHTML = html; d.dataset.ev = evId || ''; d.dataset.lock = lock ? '1' : '';
  if (!d.open) d.showModal();
}
// Twitch-Kanal als eingebetteter Player (parent muss die eigene Domain sein)
const TW_CH = 'nillepilletv';
function twDlg() {
  openDlg(`<div class="dlg-form tw-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Twitch · ${TW_CH}</h2>
    <div class="tw-frame"><iframe src="https://player.twitch.tv/?channel=${TW_CH}&parent=${location.hostname}&autoplay=true" allowfullscreen allow="autoplay; fullscreen"></iframe></div>
    <a class="btn tw-open" href="https://www.twitch.tv/${TW_CH}" target="_blank" rel="noopener">Auf Twitch öffnen (mit Chat)</a></div>`);
  $("#dlgBody [data-close]").onclick = closeDlg;
}
document.addEventListener('change', (e) => { if (e.target.matches && e.target.matches('[data-pwshow]')) e.target.closest('form').querySelectorAll('input[type=password],input[data-pw]').forEach((i) => { i.dataset.pw = '1'; i.type = e.target.checked ? 'text' : 'password'; }); });
function closeDlg() { const d = dlg(); d.dataset.ev = ''; d.dataset.lock = ''; if (d.open) d.close(); }
dlg().addEventListener('click', (e) => { if (e.target === dlg() && !dlg().dataset.lock) closeDlg(); });
dlg().addEventListener('cancel', (e) => { if (dlg().dataset.lock) e.preventDefault(); });
dlg().addEventListener('close', () => { dlg().dataset.ev = ''; if ($('#dlgBody .tw-dlg')) $('#dlgBody').innerHTML = ''; });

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
    ${e.desc ? `<p class="desc">${esc(e.desc)}</p>` : `<p class="surprise">${ICON.gift}<span><b>Überraschung!</b></span></p>`}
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
    <input id="fTitle" maxlength="80" required value="${esc(e ? e.title : '')}">
    <label for="fDesc">Beschreibung <span class="opt">optional</span></label>
    <textarea id="fDesc" maxlength="1000" rows="3">${esc(e ? e.desc : '')}</textarea>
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
      toast(isNew ? 'Slot reserviert.' : 'Gespeichert.');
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
  const grp = (a) => (a.startsWith('shop') ? 'shop' : a.startsWith('gear') ? 'gear' : a.startsWith('cash') ? 'cash' : a.startsWith('meal') ? 'meal' : a === 'comment' ? 'comment' : ['create', 'edit', 'delete'].includes(a) ? 'cal' : 'other');
  const items = S.log.filter((l) => f === 'all' || (f === 'changes' ? /edit|del/.test(l.action) : grp(l.action) === f));
  v.innerHTML = `<section class="page-head"><h1>Verlauf</h1>
    <div class="seg">${[['all', 'Alles'], ['changes', 'Änderungen & Löschungen'], ['cal', 'Kalender'], ['shop', 'Einkauf'], ['gear', 'Technik'], ['cash', 'Kasse'], ['meal', 'Kochplan'], ['comment', 'Kommentare']].map(([k, t]) => `<button type="button" data-f="${k}" class="${f === k ? 'on' : ''}">${t}</button>`).join('')}</div></section>
    <ol class="log">${items.length ? items.map(logItem).join('') : '<li class="muted">Noch nichts passiert.</li>'}</ol>`;
  v.onclick = (e) => {
    const fb = e.target.closest('[data-f]'); if (fb) { S.logFilter = fb.dataset.f; return render(); }
    logClick(e);
  };
}
async function logClick(e) {
    const r = e.target.closest('[data-restore]');
    if (r) {
      const l = S.log.find((x) => x.id === r.dataset.restore); if (!l) return;
      try { const id = await S.store.saveEvent({ ...l.before, id: l.eventId }, S.me, null); toast('Termin wiederhergestellt.'); eventDlg(id); }
      catch (err) { toast(err.code === 'overlap' ? 'Geht nicht: Der Slot ist inzwischen belegt.' : 'Wiederherstellen fehlgeschlagen.', true); }
      return;
    }
    const o = e.target.closest('[data-ev]'); if (o) eventDlg(o.dataset.ev);
}
// Verlauf pro Seite: kleiner Knopf im Seitenkopf, öffnet nur die Änderungen dieser Seite
const PAGE_LOG = { heute: ['cal', 'meal'], kalender: ['cal', 'comment'], programm: ['cal', 'comment'], essen: ['meal'], einkauf: ['shop'], technik: ['gear'], kasse: ['cash'], rangliste: ['riot', 'person'], teams: ['teams'], 'power-ranking': ['pr'], spielerkarten: ['cards', 'pic'], admin: ['event', 'pr', 'cards', 'pic'] };
const PAGE_T = { hilfe: 'Hilfe', mitfahrer: 'Mitfahrer', heute: 'Heute', kalender: 'Kalender', programm: 'Listenansicht', essen: 'Kochplan', einkauf: 'Einkauf', technik: 'Technik', kasse: 'Kasse', rangliste: 'Rangliste', challenge: 'Challenge', community: 'Community', admin: 'Admin', 'power-ranking': 'Power Rankings', spielerkarten: 'Spielerkarten', spieler: 'Spielerkarte', duell: 'Head-to-Head', wrapped: 'pYo Wrapped', spiele: 'Spiele', statistik: 'Statistik', teams: 'Teamgenerator' };
const logGrp = (a) => (['create', 'edit', 'delete'].includes(a) ? 'cal' : a === 'comment' ? 'comment' : String(a).split('-')[0]);
function pageLog(r) { const g = PAGE_LOG[r] || []; return S.log.filter((l) => g.includes(logGrp(l.action))); }
function histButton(r) {
  if (!PAGE_LOG[r] || S.guest) return;
  const host = r === 'kalender' ? $('#view .cal-tools') : $('#view .page-head');
  if (!host || host.querySelector('.hist-btn')) return;
  const last = pageLog(r)[0];
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'hist-btn' + (r === 'kalender' ? ' inl' : '');
  b.title = 'Verlauf dieser Seite'; b.setAttribute('aria-label', 'Verlauf dieser Seite');
  b.innerHTML = `${ICON.clock}<span>Verlauf</span>${last ? `<small>${ago(last.at)}</small>` : ''}`;
  b.onclick = () => histDlg(r);
  host.appendChild(b);
}
function histDlg(r) {
  const items = pageLog(r);
  openDlg(`<div class="dlg-hist">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${ICON.clock} Verlauf · ${PAGE_T[r]}</h2>
    <ol class="log">${items.length ? items.slice(0, 80).map(logItem).join('') : '<li class="muted">Hier wurde noch nichts geändert.</li>'}</ol>
    <div class="dlg-actions"><a class="link" href="#verlauf" data-close>Gesamter Verlauf aller Seiten</a></div></div>`);
  $('#dlgBody').querySelectorAll('[data-close]').forEach((x) => (x.onclick = closeDlg));
  $('#dlgBody .log').onclick = logClick;
}
function logItem(l) {
  if (!['create', 'edit', 'delete', 'comment'].includes(l.action)) return logItem2(l);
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
// ---------- Hilfe (i-Knopf im Seitenkopf) ----------
function viewHelp(v) {
  const topics = [
    ['Profil und Anmeldung', S.guest
      ? 'Als Gast kannst du die öffentlichen Seiten ansehen. Zum Mitmachen meldest du dich mit dem Gruppenpasswort und deinem Profil an.'
      : 'Über dein Bild oben rechts änderst du Champion, Rollen und Passwort oder meldest dich ab. Passwort vergessen? Nicolas kann es zurücksetzen.'],
    ['Kalender und Orga', 'Im <a href="#kalender">Kalender</a> läuft jeder Tag von 10 bis 4 Uhr. Zutaten aus dem <a href="#essen">Kochplan</a> erscheinen automatisch im <a href="#einkauf">Einkauf</a>.' +
      (S.guest ? '' : ' Tatsächliche Ausgaben trägst du in der <a href="#kasse">Kasse</a> ein.')],
    !S.guest && ['Mitfahrer und Spiele', 'Bei offenen <a href="#mitfahrer">Mitfahrer-Abstimmungen</a> kannst du deine Stimme im selben Browser zurücknehmen. Unter <a href="#spiele">Spiele</a> entfernt ein zweiter Klick deinen Daumen. „Bin dabei“ zeigt deinen Namen.'],
    ['League und Challenge', 'Solo/Duo und Flex werden getrennt gewertet. In der <a href="#challenge">Challenge</a> öffnet ein Spielername die Details. Unter „Regeln &amp; Score“ findest du die Berechnung.' +
      (S.guest ? '' : ' Für ein Head-to-Head wählst du unter <a href="#statistik">Statistik</a> zwei Spieler aus.')],
    !S.guest && ['Tipps und Titel', 'Bei <a href="#pickem">Pick’em</a> gibt es je einen Punkt pro richtig getipptem Sieger. Unter <a href="#awards">Titel</a> kannst du schon vor der Abstimmung beim Markier-Spiel mitmachen.'],
    !S.guest && ['Community', 'In den <a href="#community">Power Rankings</a> zählt erst „Ranking abgeben“. Spielerkarten drehst du mit einem Klick um. Unter „Details“ kannst du deine Karte speichern.'],
    [S.guest ? 'Intro' : 'Spotify und Intro', (S.guest ? '' : 'Über das Spotify-Symbol teilst du deinen Jam. Aktive Jams findest du in der grünen Leiste. ') + 'Das DK-27-Logo startet den Anflug erneut.'],
  ];
  v.innerHTML = `<section class="page-head"><h1>Hilfe</h1></section>
    <div class="quick-help">${topics.filter(Boolean).map(([title,body]) =>
      `<details class="frame"><summary>${title}</summary><p>${body}</p></details>`).join('')}</div>`;
}

function viewHouse(v) {
  const facts = [['350 m²', 'Wohnfläche'], ['20', 'Schlafplätze'], ['7', 'Schlafzimmer'], ['3', 'Bäder + 2 Gäste-WCs'], ['4 km', 'zum Strand'], ['3 km', 'zum Supermarkt']];
  const fun = ['Glasfaser-Internet (kostenlos)', 'Poolbillard im Gemeinschaftsraum', 'Airhockey und Tischfußball im Spielraum', 'Tischtennis', 'Whirlpool für 2', 'Überdachte Badetonne für 6 (draußen)', 'Holzkohlegrill und überdachte Terrasse', 'Große Rasenfläche mit Schaukeln'];
  const basics = ['Spülmaschine, Mikrowelle, Kühlschrank', 'Extra Gefrierschrank (200 l)', 'Waschmaschine und Trockner', '2 Flachbild-TVs (dt. + dän. Programme)', 'Fußbodenheizung in den Bädern', 'Nichtraucherhaus', 'Kein Laden von E-Autos möglich', 'Schlüsselübergabe ab 15 Uhr'];
  const addr = 'Houstrupvej 164, 6830 Nørre Nebel, Dänemark';
  v.innerHTML = `
  <section class="house-hero"><img src="img/haus-raum.jpg" alt="Der große Gemeinschaftsraum mit Sofa, Billardtisch und langen Tischen" loading="lazy">
    <div class="cap"><h1>Unser Haus 2027</h1><p>${esc(addr)}</p>
      <p class="links"><a class="btn gold" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}" target="_blank" rel="noopener">Route öffnen</a>
      <a class="btn ghost" href="https://esmark.de/ferienhaus-30439/" target="_blank" rel="noopener">Alle Fotos bei Esmark</a></p></div></section>
  <section class="facts">${facts.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</section>
  <section class="two">
    <div class="panel"><h2>Freizeit</h2><ul class="ticks">${fun.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div class="panel"><h2>Ausstattung</h2><ul class="ticks">${basics.map((x) => `<li>${x}</li>`).join('')}</ul></div>
  </section>
  <section class="panel wide"><h2>Lage</h2>
    <p>Supermärkte und Bäcker in Nørre Nebel, Minimarkt am Campingplatz Houstrup. Restaurants und Geschäfte in Henne Strand (4 km).</p>
  </section>`;
}

// ---------- Intro (lädt Karte erst bei Bedarf) ----------
const greetings = new Map([
  ['Nils', 'Ich habe auf der Website 2 Fußbilder für dich versteckt'],
  ['Paul', 'Warst du heute schon getiltet?'],
  ['Dolze', 'Heute schon mit Riven reingefahren?'],
  ['Lasse', 'Heute schon am PC eingeschlafen?'],
  ['Menko', 'Hast du schon mal einen Skillshot getroffen?'],
  ['Faho', 'Vielleicht triffst du heute ja mal eine Yone-Ult.'],
  ['Jojo', 'Du solltest mehr SoloQ spielen.'],
  ['Matze', 'Boah geil, heute mal wieder drei Objectives wegsmiten.'],
  ['Mewes', 'Ich will jeden Tag von dir mindestens 1x Taric sehen!!'],
  ['Pascal', 'Boah geil, da ist ein gefeedeter Toplaner, da springe ich mit Tristana rein.'],
  ['Tjorven', 'Ich schwöre, dass ich meinem Gegenspieler heute keinen Krebs wünsche.'],
  ['Maxi', "Für jeden daneben gesetzten Hook musst du n' Holsten wegknallen!!"],
  ['Justus', 'DU GRÜßT DICH JETZT VERDAMMTE SCHEIßE ERSTMAL, HAST DU MICH VERSTANDEN?'],
]);
function welcomePlayer(name) {
  if (!name || S.guest || S.me !== name || !S.app) return;
  if (dlg().open) {
    dlg().addEventListener('close', () => welcomePlayer(name), {once:true});
    return;
  }
  const line = greetings.get(name);
  openDlg(`<section class="arrival" aria-labelledby="arrivalTitle" style="--player:${colorOf(name)}">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="arrival-badge">${picAva(name,'ava lg')}</div>
    <small>pYo · Dänemark 2027</small>
    <h2 id="arrivalTitle">Willkommen, ${esc(name)}!</h2>
    ${line ? `<p>${esc(line)}</p>` : ''}
    <button type="button" class="btn gold" id="arrivalGo" autofocus>Los geht’s</button>
  </section>`);
  $('#arrivalGo').onclick = closeDlg;
  $('#dlgBody [data-close]').onclick = closeDlg;
}

const touchIntro = () => navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
const mobileIntroKey = () => 'dk27-flight-mobile-v1-' + S.me;
let introPending = false, introScript;
function loadIntro() {
  if (window.dkIntro) return Promise.resolve();
  if (introScript) return introScript;
  introScript = new Promise((resolve, reject) => {
    const sc = document.createElement('script');
    const fail = () => { clearTimeout(timeout); sc.remove(); introScript = null; reject(Error('Intro')); };
    const timeout = setTimeout(fail, 15000);
    sc.src = 'intro.bundle.js?v=19';
    sc.onload = () => { clearTimeout(timeout); if (window.dkIntro) resolve(); else fail(); };
    sc.onerror = fail;
    document.head.appendChild(sc);
  });
  return introScript;
}

async function showIntro(welcomeName = null, replay = false) {
  if ($('#intro') || introPending) return;
  introPending = true;
  const trigger = $('#introReplay');
  trigger.setAttribute('aria-busy', 'true');
  const onClose = () => {
    if (!introPending) return;
    introPending = false;
    if (!location.hash) location.hash = '#heute';
    welcomePlayer(welcomeName);
  };
  const seen = () => {
    lsSet('dk27-intro', 1);
    if (touchIntro()) lsSet(mobileIntroKey(), 1);
  };
  try {
    // When preloaded, stay inside the tap event for media playback.
    if (!window.dkIntro) await loadIntro();
    await window.dkIntro({ img:'img/zukunft-2027.jpg', crew:CREW_IMG, countdown:countdown(),
      member:!S.guest, onClose, replay, seen });
  } catch {
    $('#intro')?.remove();
    toast('Intro konnte nicht geladen werden. Tippe auf „Intro abspielen“, um es erneut zu versuchen.', true);
    onClose();
  } finally { trigger.removeAttribute('aria-busy'); }
}

// ---------- Countdown ----------
const T_ARRIVE = Date.UTC(2027, 2, 29, 13, 0), T_LEAVE = Date.UTC(2027, 3, 5, 10, 0);
function cdParts() {
  const now = Date.now();
  const [to, lbl] = now < T_ARRIVE ? [T_ARRIVE, 'bis zur Anreise'] : now < T_LEAVE ? [T_LEAVE, 'bis zur Abreise'] : [0, ''];
  if (!to) return null;
  const x = Math.max(0, Math.floor((to - now) / 1000));
  return { lbl, d: Math.floor(x / 86400), h: Math.floor(x / 3600) % 24, m: Math.floor(x / 60) % 60, s: x % 60 };
}
function countdown() {
  const c = cdParts(); if (!c) return '';
  const seg = (k, t) => `<span class="cd-s"><b data-cd="${k}">${k === 'd' ? c[k] : p2(c[k])}</b><small>${t}</small></span>`;
  return `<div class="cd" aria-label="Countdown ${c.lbl}">${seg('d', 'Tage')}<i>:</i>${seg('h', 'Std')}<i>:</i>${seg('m', 'Min')}<i>:</i>${seg('s', 'Sek')}<span class="cd-l">${c.lbl}</span></div>`;
}
setInterval(() => {
  const els = document.querySelectorAll('[data-cd]'); if (!els.length) return;
  const c = cdParts(); if (!c) return;
  els.forEach((e) => { const k = e.dataset.cd; e.textContent = k === 'd' ? c[k] : p2(c[k]); });
}, 1000);

// Freischaltungen (deutsche Zeit): Pick'em-Tipps ab 07.03.2027 18 Uhr, Titel-Abstimmung ab 29.03.2027 12 Uhr (Markier-Spiel geht immer)
const T_PK_OPEN = Date.UTC(2027, 2, 7, 17, 0), T_AW_OPEN = Date.UTC(2027, 2, 29, 10, 0);
const otTxt = (t) => { const x = Math.max(0, Math.floor((t - Date.now()) / 1000)); return `${Math.floor(x / 86400)}T ${p2(Math.floor(x / 3600) % 24)}:${p2(Math.floor(x / 60) % 60)}:${p2(x % 60)}`; };
const openCd = (t) => `<span class="ocd" data-ot="${t}">${otTxt(t)}</span>`;
setInterval(() => {
  if(Date.now()>=WRAP_AT&&$('#wrapLink')?.textContent?.includes('🔒')){
    if($('#dlgBody .wrap-cover'))closeDlg()
    wrapBanner()
  }
  let due = false;
  if (Date.now() >= rideDue) {
    propDot();
    propAuto();
    due = route() === 'mitfahrer';
  }
  document.querySelectorAll('[data-ot]').forEach((e) => { const t = +e.dataset.ot; if (Date.now() >= t) due = true; e.textContent = otTxt(t); });
  if (due && !dlg().open) render(true); // Zeitpunkt erreicht: Seite neu aufbauen, damit Felder bedienbar werden
}, 1000);

// ---------- Markier-Spiel oben auf „Titel“ ----------
// meta/klit = { marks: { Name: { x, y, at } } } in Koordinaten der Zeichnung (300 × 360); Ziel liegt bei KL_T
const KL_T = { x: 150, y: 101, r: 13 };
const klMarks = () => (S.klit && S.klit.marks) || {};
const klDist = (m) => Math.round(Math.hypot(m.x - KL_T.x, m.y - KL_T.y));
function klSvg(showAll, pend) {
  const marks = klMarks(), me = marks[S.me];
  const dots = (showAll ? Object.entries(marks) : me ? [[S.me, me]] : []).map(([n, m]) => `<g class="kl-m ${n === S.me ? 'me' : ''}" style="--c:${colorOf(n)}"><circle cx="${m.x}" cy="${m.y}" r="5.5"/><text x="${m.x + 8}" y="${m.y + 4}">${esc(n)}</text></g>`).join('');
  return `<svg class="kl-svg" viewBox="0 0 300 360" role="img" aria-label="Anatomische Zeichnung, hier tippen zum Markieren">
    <defs>
      <radialGradient id="klSkin" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#f3cdb6"/><stop offset=".7" stop-color="#e5b096"/><stop offset="1" stop-color="#c98d74"/></radialGradient>
      <radialGradient id="klMaj" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#c47d70"/><stop offset=".8" stop-color="#d89a86"/><stop offset="1" stop-color="#e2aa93"/></radialGradient>
      <linearGradient id="klMinL" x1="0" x2="1"><stop offset="0" stop-color="#a95a62"/><stop offset=".55" stop-color="#cf7f82"/><stop offset="1" stop-color="#dc9593"/></linearGradient>
      <linearGradient id="klMinR" x1="1" x2="0"><stop offset="0" stop-color="#a95a62"/><stop offset=".55" stop-color="#cf7f82"/><stop offset="1" stop-color="#dc9593"/></linearGradient>
      <radialGradient id="klVest" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#eaa7a8"/><stop offset="1" stop-color="#d48890"/></radialGradient>
      <radialGradient id="klHood" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#e9ab9f"/><stop offset="1" stop-color="#c47575"/></radialGradient>
      <radialGradient id="klGl" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#f4bcc3"/><stop offset=".6" stop-color="#d98a98"/><stop offset="1" stop-color="#b56575"/></radialGradient>
      <radialGradient id="klIntro" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#5a2230"/><stop offset=".6" stop-color="#83394a"/><stop offset="1" stop-color="#b45d6b"/></radialGradient>
      <filter id="klBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="klSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter>
    </defs>
    <path d="M150 30C88 30 52 106 54 196c2 92 42 150 96 150s94-58 96-150C248 106 212 30 150 30z" fill="url(#klSkin)" stroke="#b07a64" stroke-width="1.5"/>
    <g fill="none" stroke="#a8705c" stroke-opacity=".28" stroke-width="1" stroke-linecap="round">
      <path d="M78 150c-6 30-4 70 8 104"/><path d="M90 128c-8 34-8 84 6 128"/><path d="M70 196c0 30 6 56 18 80"/>
      <path d="M222 150c6 30 4 70-8 104"/><path d="M210 128c8 34 8 84-6 128"/><path d="M230 196c0 30-6 56-18 80"/>
      <path d="M120 44c10-4 20-6 30-6s20 2 30 6"/><path d="M110 56c12-6 26-8 40-8s28 2 40 8"/>
    </g>
    <path d="M150 52c-36 2-56 60-56 136 0 70 22 128 56 136 34-8 56-66 56-136 0-76-20-134-56-136z" fill="url(#klMaj)"/>
    <path d="M150 58c-28 4-44 58-44 128 0 66 18 118 44 126 26-8 44-60 44-126 0-70-16-124-44-128z" fill="#9c5257" opacity=".55" filter="url(#klBlur)"/>
    <path d="M150 66c-10 2-18 10-22 24-5 16-8 26-12 40-4 16-2 26-6 42-4 18 2 30 0 46-2 18 6 34 10 50 6 22 16 34 30 44 14-10 25-22 31-44 4-16 12-32 10-50-2-16 4-28 0-46-4-16-2-26-6-42-4-14-7-24-12-40-4-14-12-22-23-24z" fill="#8d4550" opacity=".5" filter="url(#klSoft)"/>
    <path d="M150 68c-10 2-17 10-21 24-4 14-8 24-11 38-3 15 0 26-5 42-4 17 2 30 0 46-1 17 5 32 9 48 6 22 15 34 28 44V68z" fill="url(#klMinL)"/>
    <path d="M150 68c11 2 18 11 22 25 4 15 7 24 10 38 3 15-1 25 4 41 5 17-1 31 1 46 1 17-5 33-10 49-6 21-14 33-27 43V68z" fill="url(#klMinR)"/>
    <g fill="none" stroke="#94485a" stroke-width="1.2" stroke-linejoin="round"><path d="M150 68c-10 2-17 10-21 24-4 14-8 24-11 38-3 15 0 26-5 42-4 17 2 30 0 46-1 17 5 32 9 48 6 22 15 34 28 44"/><path d="M150 68c11 2 18 11 22 25 4 15 7 24 10 38 3 15-1 25 4 41 5 17-1 31 1 46 1 17-5 33-10 49-6 21-14 33-27 43"/></g>
    <g fill="none" stroke="#8f4456" stroke-opacity=".35" stroke-width=".9" stroke-linecap="round">
      <path d="M124 140c-2 12 0 22-3 34"/><path d="M120 200c-1 12 2 24 4 34"/><path d="M128 262c3 10 8 18 14 26"/>
      <path d="M177 140c2 12 0 22 3 34"/><path d="M181 200c1 12-2 24-4 34"/><path d="M172 262c-3 10-8 18-14 26"/>
    </g>
    <path d="M150 104c-8 4-14 16-16 34-3 22-4 46-3 74 1 30 6 56 19 78 13-22 18-48 19-78 1-28 0-52-3-74-2-18-8-30-16-34z" fill="url(#klVest)" stroke="#b5647a" stroke-width="1"/>
    <path d="M150 60c-14 2-24 14-26 32-1 10 3 18 10 20 3-8 9-14 16-14s13 6 16 14c7-2 11-10 10-20-2-18-12-30-26-32z" fill="url(#klHood)" stroke="#a35a60" stroke-width="1.3"/>
    <g fill="none" stroke="#a35a60" stroke-opacity=".45" stroke-width=".9" stroke-linecap="round"><path d="M136 78c6-8 22-8 28 0"/><path d="M131 92c8-6 30-6 38 0"/></g>
    <ellipse cx="150" cy="103" rx="6" ry="6.5" fill="url(#klGl)" stroke="#a35468" stroke-width="1"/>
    <ellipse cx="148" cy="101" rx="2" ry="1.6" fill="#fff" opacity=".45"/>
    <g fill="none" stroke="#a35468" stroke-width="1.1" stroke-linecap="round"><path d="M146 109c-4 5-7 10-9 18"/><path d="M154 109c4 5 7 10 9 18"/></g>
    <path d="M150 142c-2.4 4-2.4 10 0 14 2.4-4 2.4-10 0-14z" fill="#7d3546"/>
    <circle cx="144.5" cy="150" r="1" fill="#9a4a5c"/><circle cx="155.5" cy="150" r="1" fill="#9a4a5c"/>
    <ellipse cx="150" cy="224" rx="17" ry="37" fill="url(#klIntro)" stroke="#c9707f" stroke-width="1.6"/>
    <g fill="#e39aa6" opacity=".9"><ellipse cx="135.5" cy="222" rx="2" ry="3"/><ellipse cx="164.5" cy="219" rx="2" ry="3.2"/><ellipse cx="141" cy="255" rx="2.4" ry="2"/><ellipse cx="160" cy="254" rx="2.2" ry="2"/></g>
    <circle cx="137" cy="268" r="1.3" fill="#8a3e52"/><circle cx="163" cy="268" r="1.3" fill="#8a3e52"/>
    <path d="M141 293c4 5 14 5 18 0" fill="none" stroke="#94485a" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/>
    <path d="M150 322v18" stroke="#a8705c" stroke-opacity=".3" stroke-width="1.2" stroke-linecap="round"/>
    ${showAll ? `<circle class="kl-zone" cx="${KL_T.x}" cy="${KL_T.y}" r="${KL_T.r}"/>` : ''}
    ${dots}${pend ? `<g class="kl-m me pend" style="--c:${colorOf(S.me)}"><circle cx="${pend.x}" cy="${pend.y}" r="6.5"/></g>` : ''}
  </svg>`;
}
function klBlock() {
  if (S.guest) return '';
  const marks = klMarks(), me = marks[S.me], n = Object.keys(marks).length, hits = Object.values(marks).filter((m) => klDist(m) <= KL_T.r).length;
  return `<section class="frame kl">
    <div class="kl-txt"><h2>Finde die Klitoris</h2>
      ${me ? `<p>Deine Markierung liegt <b>${klDist(me) <= KL_T.r ? 'im grünen Bereich' : klDist(me) + ' Punkte daneben'}</b>.</p><p class="muted small">${n} ${n === 1 ? 'hat' : 'haben'} markiert, ${hits} ${hits === 1 ? 'Treffer' : 'Treffer'}.</p>
        <ol class="kl-list">${Object.entries(marks).sort((a, b) => klDist(a[1]) - klDist(b[1])).map(([nm, m]) => `<li>${ava(nm, 'ava xs')}<span>${esc(nm)}</span><b class="${klDist(m) <= KL_T.r ? 'pos' : ''}">${klDist(m) <= KL_T.r ? 'Treffer' : klDist(m) + ' daneben'}</b></li>`).join('')}</ol>`
        : `<p>Markierung bestätigen, um die anderen Tipps und die Auflösung zu sehen.</p><p class="muted small">${n} ${n === 1 ? 'hat' : 'haben'} schon markiert.</p>
        <button type="button" class="btn gold" id="klOk" ${S.klPend ? '' : 'disabled'}>Markierung bestätigen</button>`}
    </div>
    <div class="kl-pic">${klSvg(!!me, me ? null : S.klPend)}</div>
  </section>`;
}
function bindKl() {
  const svg = $('#view .kl-svg'); if (!svg || klMarks()[S.me]) return;
  svg.onclick = (e) => {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    S.klPend = { x: Math.round(p.x), y: Math.round(p.y) }; render(true);
  };
  const ok = $('#klOk'); if (ok) ok.onclick = async () => {
    if (!S.klPend) return;
    try { await S.store.put('meta', 'klit', { marks: { [S.me]: { ...S.klPend, at: Date.now() } } }, null, true); S.klit = { marks: { ...klMarks(), [S.me]: { ...S.klPend, at: Date.now() } } }; S.klPend = null; render(true); }
    catch { toast('Nicht gespeichert.', true); }
  };
}

// ---------- Titel (anonyme Abstimmung, früher Awards) ----------
const ADMIN = 'Nicolas';
const AWARDS = [['mvp', 'MVP der LAN'], ['underrated', 'Underratedster Spieler'], ['carry', 'Carried jedes Game'], ['bank', 'Ist eine Bank'], ['tilt', 'Größter Tilter'], ['shotcaller', 'Bester Shotcaller'], ['inter', 'Inter der Woche'], ['clutch', 'Clutch-König'], ['flame', 'Meister des Voice-Flames'], ['excuse', 'Beste Ausreden nach dem Game'], ['stern', 'Stern-Marke-König'], ['koch', 'Bester Koch'], ['nacht', 'Geht nie ins Bett']];
const poll = () => S.poll || {};
const awardCats = () => (Array.isArray(poll().cats) && poll().cats.length ? poll().cats : AWARDS.map(([id, t]) => ({ id, t })));
const tokKey = () => 'dk27-poll-' + S.me;
function myToken(create) {
  let t = lsGet(tokKey());
  if (!t && create) { t = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join(''); lsSet(tokKey(), t); }
  return t;
}
function viewAwards(v) {
  const p = poll(), cats = awardCats(), votes = p.votes || {}, voted = p.voted || {};
  const nVoted = Object.keys(voted).filter((n) => voted[n]).length;
  const tok = myToken(false), mine = (tok && votes[tok]) || {};
  const lockedElsewhere = voted[S.me] && !tok;
  const admin = isAdmin(), early = Date.now() < T_AW_OPEN;
  const head = `<section class="page-head"><h1>Titel</h1></section>${klBlock()}<h2 class="sec-h">Titel-Abstimmung <small class="muted">anonym · ${nVoted} von ${NAMES.length} haben abgestimmt</small></h2>${early ? `<div class="pk-lock aw-lock"><span>Abstimmen ab 29.3. um 12 Uhr · noch</span>${openCd(T_AW_OPEN)}</div>` : ''}`;
  const adminBar = admin ? `<div class="aw-admin frame"><span>${p.released ? 'Ergebnisse sind für alle sichtbar.' : 'Ergebnisse sind verborgen.'}</span>
      <button type="button" class="btn ${p.released ? 'ghost' : 'gold'} sm" id="awRel">${p.released ? 'Wieder verbergen' : 'Ergebnisse freigeben'}</button>
      <button type="button" class="btn ghost sm" id="awCats">Kategorien bearbeiten</button></div>` : '';
  if (p.released) {
    const res = cats.map((c) => {
      const cnt = {}; Object.values(votes).forEach((m) => { const n = m && m[c.id]; if (n) cnt[n] = (cnt[n] || 0) + 1; });
      const rows = Object.entries(cnt).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const max = rows.length ? rows[0][1] : 1;
      const win = rows.filter((r) => r[1] === max).map((r) => r[0]);
      return `<article class="aw-res frame">${rows.length ? `<div class="aw-win"${mainArt(win[0]) ? ` style="background-image:url('${mainArt(win[0], 'splash')}')"` : ''}><div><small>${esc(c.t)}</small><b>${win.map(esc).join(' & ')}</b><span>${max} ${max === 1 ? 'Stimme' : 'Stimmen'}</span></div></div>` : `<div class="aw-win none"><div><small>${esc(c.t)}</small><b>–</b></div></div>`}
        <ol class="bars">${rows.map(([n, k]) => `<li>${ava(n, 'ava sm')}<span class="n">${esc(n)}</span><span class="bar"><i style="width:${k / max * 100}%;--c:${colorOf(n)}"></i></span><b>${k}</b></li>`).join('')}</ol></article>`;
    }).join('');
    v.innerHTML = `${head}${adminBar}<div class="aw-grid">${res}</div>`;
  } else {
    const opts = NAMES.filter((n) => n !== S.me);
    v.innerHTML = `${head}${adminBar}
    ${lockedElsewhere ? '<p class="empty-note">Du hast schon auf einem anderen Gerät abgestimmt.</p>' : `<form id="awForm"><div class="aw-grid">${cats.map((c) => `<label class="aw frame ${mine[c.id] ? 'set' : ''}" style="${mine[c.id] ? `--c:${colorOf(mine[c.id])}` : ''}">
        <span class="aw-t">${esc(c.t)}</span>
        ${mine[c.id] ? ava(mine[c.id], 'ava') : '<span class="ava aw-q">?</span>'}
        <select data-cat="${esc(c.id)}"${early ? ' disabled' : ''}><option value="">– niemand –</option>${opts.map((n) => `<option ${mine[c.id] === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`).join('')}</div>
      <div class="aw-go">${early ? '' : `<button class="btn gold" type="submit">${voted[S.me] ? 'Stimmen aktualisieren' : 'Abstimmen'}</button>${voted[S.me] ? '<span class="muted small">Du hast abgestimmt.</span>' : ''}`}</div></form>`}`;
    const f = $('#awForm');
    if (f) {
      f.onchange = (e) => { S.awDirty = true; const sel = e.target.closest('select'); if (!sel) return; const l = sel.closest('.aw'); const n = sel.value; l.classList.toggle('set', !!n); l.style.setProperty('--c', n ? colorOf(n) : ''); l.querySelector('.ava').outerHTML = n ? ava(n, 'ava') : '<span class="ava aw-q">?</span>'; };
      f.onsubmit = async (e) => {
        e.preventDefault(); if (Date.now() < T_AW_OPEN) return toast('Abstimmen geht erst ab 29.3. um 12 Uhr.', true);
        const m = {}; f.querySelectorAll('select[data-cat]').forEach((sel) => { m[sel.dataset.cat] = sel.value; });
        if (!Object.values(m).some(Boolean)) return toast('Wähl mindestens eine Kategorie.', true);
        const t = myToken(true);
        S.awDirty = false;
        try { await S.store.put('meta', 'poll', { votes: { ...(poll().votes || {}), [t]: m }, voted: { ...(poll().voted || {}), [S.me]: true } }, null, true); toast('Abgestimmt. Danke!'); }
        catch { toast('Nicht gespeichert.', true); }
      };
    }
  }
  if (admin) {
    $('#awRel').onclick = async () => { try { await S.store.put('meta', 'poll', { released: !p.released }, null, true); } catch { toast('Nicht gespeichert.', true); } };
    $('#awCats').onclick = awardCatsDlg;
  }
  v.onclick = null;
  bindKl();
}
function awardCatsDlg() {
  let cats = awardCats().map((c) => ({ ...c }));
  const draw = () => {
    openDlg(`<form class="dlg-form" id="acForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
      <h2>Award-Kategorien</h2>
      <ul class="alts">${cats.map((c, i) => `<li><span>${esc(c.t)}</span><button type="button" class="ico" data-rm="${i}" aria-label="Entfernen">${ICON.x}</button></li>`).join('')}</ul>
      <div class="row-add"><input id="acNew" maxlength="50" placeholder="Neue Kategorie" autocomplete="off"><button type="button" class="btn ghost" id="acAdd">${ICON.plus} Dazu</button></div>
      <div class="dlg-actions"><button type="button" class="link" id="acReset">Standard wiederherstellen</button><span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
    $('#dlgBody [data-close]').onclick = closeDlg;
    $('#dlgBody .alts').onclick = (e) => { const b = e.target.closest('[data-rm]'); if (b) { cats.splice(+b.dataset.rm, 1); draw(); } };
    $('#acAdd').onclick = () => { const t = $('#acNew').value.trim(); if (!t) return; cats.push({ id: 'c' + Date.now().toString(36), t }); draw(); $('#acNew').focus(); };
    $('#acReset').onclick = () => { cats = AWARDS.map(([id, t]) => ({ id, t })); draw(); };
    $('#acForm').onsubmit = async (e) => { e.preventDefault(); try { await S.store.put('meta', 'poll', { cats }, null, true); closeDlg(); toast('Gespeichert.'); } catch { toast('Nicht gespeichert.', true); } };
  };
  draw();
}

// ---------- Pick'em (Tipps auf die LAN-Woche, Auswertung aus Riot-Daten, nur Hauptaccounts, nur Ranked) ----------
const PICKS = [
  ['kills', 'Meiste Kills', (x) => x.k], ['deaths', 'Meiste Tode', (x) => x.d], ['assists', 'Meiste Assists', (x) => x.a],
  ['lp', 'Meiste LP gewonnen', (x) => x.lp], ['lpmin', 'Wenigste LP gewonnen', (x) => x.lp, 'min'], ['games', 'Meiste Games', (x) => x.g],
  ['minutes', 'Meiste Minuten im Spiel', (x) => Math.round(x.min)], ['wins', 'Meiste Siege', (x) => x.w], ['losses', 'Meiste Niederlagen', (x) => x.g - x.w],
  ['winrate', 'Beste Winrate', (x) => Math.round(x.w / x.g * 100), 'max', 5], ['kda', 'Beste KDA', (x) => +((x.k + x.a) / Math.max(1, x.d)).toFixed(2), 'max', 5],
  ['pool', 'Meiste verschiedene Champions', (x) => x.pool], ['poolmin', 'Wenigste verschiedene Champions', (x) => x.pool, 'min'],
  ['penta', 'Meiste Pentakills', (x) => x.penta], ['quadra', 'Meiste Quadrakills', (x) => x.quadra]];
const PICK_UNIT = { lp: ' LP', lpmin: ' LP', minutes: ' Min', winrate: ' %', kda: '' };
// Auflösung: 04.04.2027 18 Uhr (MESZ); gezählt werden Ranked-Spiele, die zwischen Anreise und Auflösung beginnen
const T_PK_END = Date.UTC(2027, 3, 4, 16, 0);
const PK_Q = { solo: { id: 420, t: 'Solo/Duo', f: 'picks', g: 'gainSolo', h: 's', b: 'solo' }, flex: { id: 440, t: 'Flex', f: 'picksF', g: 'gainFlex', h: 'f', b: 'flex' } };
const pk = () => S.pickem || {};
const pkQ = () => PK_Q[S.pkQ] || PK_Q.solo;
const pkResolved = () => Date.now() >= T_PK_END;
// LP-Gewinn in der Queue: bis zur Auflösung live, danach eingefroren auf den letzten Stand vor 18 Uhr
function pkLp(id, Q) {
  const st = S.stats || {}, a = (st.accounts || {})[id] || {};
  if (!pkResolved()) return a[Q.g] || 0;
  const b = ((st.base || {})[id] || {})[Q.b], h = ((st.hist || {})[id] || []).filter((p) => p.t <= T_PK_END && p[Q.h] != null);
  return b != null && h.length ? h[h.length - 1][Q.h] - b : 0;
}
function lanTotals(Q) {
  const st = S.stats; if (!st || st.phase !== 'lan') return null;
  const out = {};
  NAMES.forEach((n) => {
    const id = riotOf(n); if (!id) return;
    const ms = Object.values((st.matches || {})[id] || {}).filter((m) => m[6] >= T_ARRIVE && m[6] < T_PK_END && m[5] === Q.id);
    out[n] = ms.reduce((t, m) => ({ ...t, g: t.g + 1, w: t.w + m[1], k: t.k + m[2], d: t.d + m[3], a: t.a + m[4], min: t.min + (m[7] || 0) / 60,
      quadra: t.quadra + (m[15] != null ? m[15] : m[13] === 4 ? 1 : 0), penta: t.penta + (m[16] != null ? m[16] : m[13] >= 5 ? 1 : 0) }),
    { g: 0, w: 0, k: 0, d: 0, a: 0, min: 0, quadra: 0, penta: 0, lp: pkLp(id, Q), pool: new Set(ms.map((m) => m[0])).size });
  });
  return out;
}
// Platz 1–3 je Kategorie (Gleichstand = gleicher Platz); Punkt gibt es für Platz 1
function pickLeaders(tot) {
  const res = {};
  PICKS.forEach(([id, , f, dir = 'max', minG = 1]) => {
    const vals = Object.entries(tot || {}).filter(([, x]) => x.g >= minG).map(([n, x]) => [n, f(x)]).filter(([, v]) => dir === 'min' || v > 0).sort((a, b) => (dir === 'min' ? a[1] - b[1] : b[1] - a[1]));
    const top = vals.map(([n, v]) => ({ n, v, r: 1 + vals.filter((o) => (dir === 'min' ? o[1] < v : o[1] > v)).length })).filter((x) => x.r <= 3);
    res[id] = vals.length ? { names: top.filter((x) => x.r === 1).map((x) => x.n), val: vals[0][1], top } : null;
  });
  return res;
}
const fmtPick = (id, v) => (id === 'lp' || id === 'lpmin' ? sign(v) : v) + (PICK_UNIT[id] || '');
function viewPicks(v) {
  const Q = pkQ(), locked = Date.now() >= T_ARRIVE, early = Date.now() < T_PK_OPEN, done = pkResolved(), picks = pk()[Q.f] || {}, mine = picks[S.me] || {};
  const tippers = NAMES.filter((n) => picks[n] && Object.values(picks[n]).some(Boolean));
  const tot = lanTotals(Q), hasData = !!tot, lead = pickLeaders(tot);
  const pts = (n) => PICKS.filter(([id]) => lead[id] && picks[n] && lead[id].names.includes(picks[n][id])).length;
  const seg = `<div class="seg pk-q">${Object.entries(PK_Q).map(([k, x]) => `<button type="button" data-pq="${k}" class="${Q === x ? 'on' : ''}">${x.t}</button>`).join('')}</div>`;
  const status = done ? `Aufgelöst am 4.4. um 18 Uhr` : locked ? `Tipps geschlossen · Auflösung am 4.4. um 18 Uhr${S.stats && S.stats.updatedAt ? ' · Stand ' + ago(S.stats.updatedAt) : ''}` : early ? 'Tippen ab 7.3. um 18 Uhr' : `${tippers.length} von ${NAMES.length} haben für ${Q.t} getippt`;
  const head = `<section class="page-head"><h1>Pick'em</h1><p class="muted small">${status}</p>
    ${locked ? '' : early ? `<div class="pk-lock"><span>Freischaltung in</span>${openCd(T_PK_OPEN)}</div>` : `<div class="pk-lock"><span>Tipps schließen bei der Anreise</span>${countdown()}</div>`}</section>${seg}`;
  const board = locked && tippers.length ? `<section class="pk-board frame"><h2>Tipp-Rangliste ${Q.t}${done ? '' : ' <small class="muted">vorläufig</small>'}</h2><ol>${tippers.map((n) => [n, pts(n)]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([n, p], i) => `<li style="--c:${colorOf(n)}"><span class="pl">${i + 1}</span>${ava(n, 'ava sm')}<b>${esc(n)}</b><span class="pk-pts">${p}<small> / ${PICKS.length}</small></span></li>`).join('')}</ol></section>` : '';
  const podium = (id, L) => `<div class="pk-pod"><span class="pk-pod-t">${done ? 'Endstand' : 'Zwischenstand'}</span>${L ? L.top.slice(0, 5).map((x) => `<div class="pk-row r${x.r}"><span class="pk-rk">${x.r}</span>${ava(x.n, 'ava xs')}<b>${esc(x.n)}</b><small>${fmtPick(id, x.v)}</small></div>`).join('') + (L.top.length > 5 ? `<span class="muted small">+${L.top.length - 5} weitere gleichauf</span>` : '') : '<span class="muted small">noch offen</span>'}</div>`;
  const card = ([id, t]) => {
    const L = lead[id], my = mine[id];
    const who = locked ? NAMES.filter((n) => picks[n] && picks[n][id]) : [];
    const groups = {}; who.forEach((n) => { (groups[picks[n][id]] = groups[picks[n][id]] || []).push(n); });
    return `<article class="pk frame ${my ? 'set' : ''}" style="${my ? `--c:${colorOf(my)}` : ''}">
      <span class="pk-t">${esc(t)}</span>
      ${hasData ? podium(id, L) : ''}
      ${locked ? `<div class="pk-who">${Object.entries(groups).sort((a, b) => b[1].length - a[1].length).map(([p, ns]) => `<span class="pk-g ${L && L.names.includes(p) ? 'hit' : ''}" title="${ns.map(esc).join(', ')} → ${esc(p)}">${ava(p, 'ava xs')}${esc(p)} <small>${ns.length}×</small></span>`).join('') || '<span class="muted small">keine Tipps</span>'}</div>${my ? `<p class="pk-my">Dein Tipp: <b>${esc(my)}</b>${L && L.names.includes(my) ? ' ✓' : ''}</p>` : ''}`
        : `<select data-pk="${id}"${early ? ' disabled' : ''}><option value="">– kein Tipp –</option>${NAMES.map((n) => `<option ${my === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`}
    </article>`;
  };
  v.innerHTML = `${head}${board}${locked ? `<div class="pk-grid">${PICKS.map(card).join('')}</div>` : `<form id="pkForm"><div class="pk-grid">${PICKS.map(card).join('')}</div>
    <div class="aw-go">${early ? '' : `<button class="btn gold" type="submit">${picks[S.me] ? `${Q.t}-Tipps aktualisieren` : `${Q.t}-Tipps abgeben`}</button>`}${tippers.length ? `<span class="pk-tip">${tippers.map((n) => ava(n, 'ava xs')).join('')}</span>` : ''}</div></form>`}`;
  $('#view .pk-q').onclick = (e) => {
    const b = e.target.closest('[data-pq]'); if (!b || b.dataset.pq === (S.pkQ || 'solo')) return;
    if (S.pkDirty) return toast(`Erst die ${Q.t}-Tipps speichern.`, true);
    S.pkQ = b.dataset.pq; render(true);
  };
  const f = $('#pkForm');
  if (f) {
    f.onchange = (e) => { S.pkDirty = true; const sel = e.target.closest('select'); if (!sel) return; const c = sel.closest('.pk'); c.classList.toggle('set', !!sel.value); c.style.setProperty('--c', sel.value ? colorOf(sel.value) : ''); };
    f.onsubmit = async (e) => {
      e.preventDefault(); if (Date.now() >= T_ARRIVE) return toast('Tipps sind geschlossen.', true);
      if (Date.now() < T_PK_OPEN) return toast('Tippen geht erst ab 7.3. um 18 Uhr.', true);
      const m = {}; f.querySelectorAll('select[data-pk]').forEach((sel) => { m[sel.dataset.pk] = sel.value; });
      S.pkDirty = false;
      try { await S.store.put('meta', 'pickem', { [Q.f]: { [S.me]: m } }, null, true); toast(`${Q.t}-Tipps gespeichert.`); } catch { toast('Nicht gespeichert.', true); }
    };
  }
  v.onclick = null;
}

// ---------- Stern-Marke ----------
// ---------- Strike-Zähler ----------
// meta/strikes = { inc: { id: { who, text, by, at, s: { Name: true } } } }; jeder (außer der Person selbst) gibt höchstens einen Strike pro Vorfall
const strikeIncs = () => Object.entries((S.strikes && S.strikes.inc) || {}).map(([id, x]) => ({ id, ...x })).filter((x) => x && x.who && !x.gone).sort((a, b) => b.at - a.at);
const strikeCnt = (x) => Object.entries(x.s || {}).filter(([n, v]) => v && n !== x.who).length;
function strikeTotals() { const t = {}; for (const x of strikeIncs()) t[x.who] = (t[x.who] || 0) + strikeCnt(x); return t; }
function strikeHeader() { const el = $('#sternTotal'); if (el) el.textContent = Object.values(strikeTotals()).reduce((a, b) => a + b, 0); }
function sternDlg() {
  const tot = strikeTotals(), max = Math.max(1, ...Object.values(tot)), all = Object.values(tot).reduce((a, b) => a + b, 0);
  const rows = NAMES.map((n) => [n, tot[n] || 0]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const lim = NAMES.length - 1, incs = strikeIncs().slice(0, 40);
  openDlg(`<div class="dlg-stern dlg-strike">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="strike-top"><span class="strike-ico">${ICON.strike}</span><div><h2>Strike-Zähler</h2><p class="big">${all} <small>${all === 1 ? 'Strike' : 'Strikes'} insgesamt</small></p></div></div>
    ${S.guest ? '' : `<form class="strike-new" id="skForm"><select id="skWho" required aria-label="Wer bekommt den Strike?"><option value="">Wer?</option>${NAMES.filter((n) => n !== S.me).map((n) => `<option>${esc(n)}</option>`).join('')}</select>
      <input id="skText" maxlength="120" placeholder="Was ist passiert? (optional)" autocomplete="off"><button class="btn gold" type="submit">${ICON.strike} Strike</button></form>`}
    ${incs.length ? `<h3>Vorfälle</h3><ul class="incs">${incs.map((x) => { const c = strikeCnt(x), mine = x.s && x.s[S.me]; return `<li>
      <div class="inc-h">${ava(x.who, 'ava sm')}<div><b>${esc(x.who)}</b>${x.text ? ` <span>${esc(x.text)}</span>` : ''}<small class="muted">${esc(x.by)} · ${ago(x.at)}</small></div>
        <span class="inc-c" title="${c} von ${lim} möglichen Strikes">${c}<small>/${lim}</small></span></div>
      ${S.guest || x.who === S.me ? '' : `<div class="inc-a"><button type="button" class="btn sm ${mine ? 'gold' : 'ghost'}" data-sk="${esc(x.id)}" aria-pressed="${!!mine}">${mine ? '✓ Strike gegeben' : '+1 Strike'}</button>${x.by === S.me ? `<button type="button" class="link sm" data-skdel="${esc(x.id)}">Löschen</button>` : ''}</div>`}
    </li>`; }).join('')}</ul>` : ''}
    ${rows.some((r) => r[1]) ? `<h3>Rangliste</h3><ol class="bars">${rows.filter((r) => r[1]).map(([n, c]) => `<li>${ava(n, 'ava sm')}<span class="n">${esc(n)}</span><span class="bar"><i style="width:${c / max * 100}%;--c:${colorOf(n)}"></i></span><b>${c}</b></li>`).join('')}</ol>` : '<p class="muted">Noch keine Strikes.</p>'}
  </div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  const save = (id, data) => S.store.put('meta', 'strikes', { inc: { [id]: data } }, null, true);
  if ($('#skForm')) $('#skForm').onsubmit = async (e) => {
    e.preventDefault(); const who = $('#skWho').value; if (!who) return;
    try { await save('k' + Date.now().toString(36), { who, text: $('#skText').value.trim(), by: S.me, at: Date.now(), s: { [S.me]: true } }); toast('Strike für ' + who + '!'); setTimeout(sternDlg, 150); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#dlgBody').onclick = async (e) => {
    const b = e.target.closest('[data-sk]');
    if (b) { const x = strikeIncs().find((y) => y.id === b.dataset.sk); if (!x || x.who === S.me) return;
      try { await save(x.id, { s: { [S.me]: x.s && x.s[S.me] ? null : true } }); setTimeout(sternDlg, 150); } catch { toast('Nicht gespeichert.', true); } return; }
    const d = e.target.closest('[data-skdel]');
    if (d) { try { await save(d.dataset.skdel, { gone: true }); setTimeout(sternDlg, 150); } catch { toast('Nicht gespeichert.', true); } }
  };
}

// ---------- Profil ----------
// ---------- Eigenes Passwort pro Person (PBKDF2, Hash liegt in fun.pw) ----------
const pwOf = (n) => (S.fun && S.fun.pw && S.fun.pw[n] && S.fun.pw[n].h ? S.fun.pw[n] : null);
const hex = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
async function pwHash(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 150000 }, k, 256));
}
function saveAuth() { const p = pwOf(S.me); lsSet('dk27-auth', { key: S.key, name: S.me, pwv: p ? p.h.slice(0, 16) : '' }); }
function pwLoginDlg(n) {
  openDlg(`<form class="dlg-form" id="plForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="prof-top">${ava(n, 'ava lg')}<div><h2>${esc(n)}</h2><p class="muted">Dein Passwort</p></div></div>
    <input class="vh" type="text" name="username" autocomplete="username" value="${esc(n)}" tabindex="-1" aria-hidden="true">
    <input id="plPw" name="password" type="password" autocomplete="current-password" required aria-label="Passwort">
    <label class="pw-show"><input type="checkbox" data-pwshow> Passwort anzeigen</label>
    <p class="err" id="plErr" role="alert"></p>
    <div class="dlg-actions"><span class="muted small">Vergessen? Nicolas kann es zurücksetzen.</span><span class="sp"></span><button class="btn gold" type="submit">Anmelden</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  setTimeout(() => $('#plPw') && $('#plPw').focus(), 50);
  $('#plForm').onsubmit = async (e) => {
    e.preventDefault();
    const p = pwOf(n); if (!p) return pwFirstDlg(n);
    const tv = $('#plPw').value; if ((await pwHash(tv, p.s)) !== p.h && (tv.trim() === tv || (await pwHash(tv.trim(), p.s)) !== p.h)) { $('#plErr').textContent = 'Falsches Passwort.'; $('#plPw').select(); return; }
    closeDlg(); S.me = n; saveAuth(); start(true);
  };
}
// Erstes Anmelden mit einem Namen ohne Passwort: erst Passwort festlegen, dann geht es los
function pwFirstDlg(n) { S.me = n; pwSetDlg(true, () => start(true)); }
function pwSetDlg(force, done) {
  if (force !== true) force = false;
  const cur = force ? null : pwOf(S.me);
  openDlg(`<form class="dlg-form" id="psForm">${force ? '' : `<button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>`}
    ${force ? `<div class="prof-top">${ava(S.me, 'ava lg')}<div><h2>Hallo ${esc(S.me)}!</h2><p class="muted">Lege dein eigenes Passwort fest. Damit meldest du dich ab jetzt an.</p></div></div>` : `<h2>${cur ? 'Passwort ändern' : 'Eigenes Passwort festlegen'}</h2>`}
    <input class="vh" type="text" name="username" autocomplete="username" value="${esc(S.me)}" tabindex="-1" aria-hidden="true">
    ${cur ? '<label for="psOld">Aktuelles Passwort</label><input id="psOld" type="password" autocomplete="current-password" required>' : ''}
    <label for="psNew">${force ? 'Dein Passwort' : 'Neues Passwort'}</label><input id="psNew" name="new-password" type="password" autocomplete="new-password" minlength="4" required>
    <label for="psNew2">Wiederholen</label><input id="psNew2" type="password" autocomplete="new-password" minlength="4" required>
    <label class="pw-show"><input type="checkbox" data-pwshow> Passwort anzeigen</label>
    <p class="err" id="psErr" role="alert"></p>
    <div class="dlg-actions">${force && !S.app ? '<button type="button" class="btn ghost" id="psBack">Zurück</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`, '', force);
  if ($('#dlgBody [data-close]')) $('#dlgBody [data-close]').onclick = closeDlg;
  if ($('#psBack')) $('#psBack').onclick = () => { S.me = null; closeDlg(); };
  const write = async (val) => { const all = { ...((S.fun && S.fun.pw) || {}), [S.me]: val }; const prev = lsGet('dk27-auth'); lsSet('dk27-auth', { key: S.key, name: S.me, pwv: val ? val.h.slice(0, 16) : '' }); try { await S.store.setFun({ pw: { [S.me]: val } }); } catch (e) { lsSet('dk27-auth', prev); throw e; } S.fun.pw = all; };
  const checkOld = async () => !cur || (await pwHash($('#psOld').value, cur.s)) === cur.h;
  $('#psForm').onsubmit = async (e) => {
    e.preventDefault();
    const a = $('#psNew').value, b = $('#psNew2').value;
    if (a.length < 4) { $('#psErr').textContent = 'Mindestens 4 Zeichen.'; return; }
    if (a !== b) { $('#psErr').textContent = 'Die beiden Passwörter sind verschieden.'; return; }
    if (!(await checkOld())) { $('#psErr').textContent = 'Aktuelles Passwort stimmt nicht.'; return; }
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    try { await write({ s: salt, h: await pwHash(a, salt) }); closeDlg(); toast('Passwort gespeichert.'); if (done) done(); else if (force) showIntro(S.me); } catch { toast('Nicht gespeichert.', true); }
  };
}
// Wurde das Passwort woanders gesetzt oder geändert, muss sich dieses Gerät neu anmelden
function pwGuard() {
  if (S.guest) return;
  const p = pwOf(S.me), a = lsGet('dk27-auth') || {};
  if (!p && S.fun && S.fun.riot && !(dlg().open && $('#psForm'))) { pwSetDlg(true); return; }
  if (p && a.pwv !== p.h.slice(0, 16)) { lsSet('dk27-auth', { key: S.key, name: null }); location.hash = ''; location.reload(); }
}

function profileDlg() {
  const cur = mainOf(S.me);
  openDlg(`<div class="dlg-prof">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="prof-top">${ava(S.me, 'ava lg')}<div><h2>${esc(S.me)}</h2>${cur ? `<p class="muted">${esc(champName(cur))}</p>` : ''}</div></div>
    ${S.me===ADMIN&&!S.guest?`<button type="button" class="btn gold" id="profileSwitch">${S.normalView?'Zum Admin-Modus wechseln':'Zur Spieleransicht wechseln'}</button>`:''}
    <h3>Wähle deinen Main</h3>
    <input id="chSearch" type="search" placeholder="Champion suchen …" autocomplete="off" aria-label="Champion suchen">
    <div class="champs">${(CH_LIST || PROFILE_POOL.map((id) => ({ id, name: champName(id) }))).map((c) => `<button type="button" class="champ ${c.id === cur ? 'on' : ''}" data-c="${esc(c.id)}" data-q="${esc(c.name.toLowerCase())}" title="${esc(c.name)}"><img src="${DD}loading/${encodeURIComponent(c.id)}_0.jpg" alt="" loading="lazy"><i>${esc(c.name)}</i></button>`).join('')}</div>
    <div class="dlg-actions"><button type="button" class="btn ghost" id="ppEdit">Spielerprofil</button>${isAdmin() ? '<a class="btn ghost" href="#admin" id="admLink">Admin</a>' : ''}<button type="button" class="btn ghost" id="pwSet">${ICON.lock} ${pwOf(S.me) ? 'Passwort ändern' : 'Passwort festlegen'}</button><span class="sp"></span><button type="button" class="btn ghost" id="logout">Abmelden / Name wechseln</button></div>
  </div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#dlgBody .champs').onclick = async (e) => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    try { await S.store.setMain(S.me, b.dataset.c); S.fun.mains = { ...(S.fun.mains || {}), [S.me]: b.dataset.c }; header(); profileDlg(); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#chSearch').oninput = (e) => { const q = e.target.value.trim().toLowerCase(); $('#dlgBody .champs').querySelectorAll('.champ').forEach((b) => (b.hidden = !!q && !b.dataset.q.includes(q))); };
  if($('#profileSwitch'))$('#profileSwitch').onclick=switchView
  $('#pwSet').onclick = pwSetDlg;
  $('#ppEdit').onclick = () => playerProfileDlg(S.me);
  if ($('#admLink')) $('#admLink').onclick = closeDlg;
  if (!CH_LIST) loadChamps().then(() => { if (dlg().open && $('#chSearch') && !$('#chSearch').value) profileDlg(); });
  $('#logout').onclick = () => { lsSet('dk27-auth', { key: S.key, name: null }); location.hash = ''; location.reload(); };
}


// ---------- Alle Champions (Data Dragon) ----------
let CH_LIST = null, CH_NAMES = null, DD_VER = '15.1.1';
async function loadChamps() {
  if (CH_LIST) return CH_LIST;
  try {
    const cached = lsGet('dk27-champs');
    if (cached && cached.t > Date.now() - 7 * 864e5) { DD_VER = cached.v; CH_LIST = cached.l; }
    else {
      DD_VER = (await (await fetch('https://ddragon.leagueoflegends.com/api/versions.json')).json())[0];
      const j = await (await fetch(`https://ddragon.leagueoflegends.com/cdn/${DD_VER}/data/de_DE/champion.json`)).json();
      CH_LIST = Object.values(j.data).map((c) => ({ id: c.id, name: c.name })).sort((a, b) => a.name.localeCompare(b.name, 'de'));
      lsSet('dk27-champs', { t: Date.now(), v: DD_VER, l: CH_LIST });
    }
  } catch { CH_LIST = PROFILE_POOL.map((id) => ({ id, name: CHAMP_LABEL[id] || id })); }
  CH_NAMES = Object.fromEntries(CH_LIST.map((c) => [c.id, c.name]));
  return CH_LIST;
}
const champIcon = (id, cls = 'ci') => `<span class="${cls}" title="${esc(champName(id))}" style="background-image:url('https://ddragon.leagueoflegends.com/cdn/${DD_VER}/img/champion/${encodeURIComponent(id)}.png')"></span>`;

// ---------- Personen ----------
function addPersonDlg(done) {
  openDlg(`<form class="dlg-form" id="pForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Neue Person</h2>
    <label for="pName">Name</label><input id="pName" maxlength="20" required autocomplete="off">
    <p class="err" id="pErr" role="alert"></p>
    <div class="dlg-actions"><button class="btn gold" type="submit">${ICON.plus} Hinzufügen</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  setTimeout(() => $('#pName').focus(), 30);
  $('#pForm').onsubmit = async (e) => {
    e.preventDefault();
    const n = $('#pName').value.trim().replace(/\s+/g, ' ');
    if (!n) return;
    if (NAMES.some((x) => x.toLowerCase() === n.toLowerCase())) { $('#pErr').textContent = 'Den Namen gibt es schon.'; return; }
    try { await S.store.person(n, S.me || n, true); S.fun.people = [...new Set([...(S.fun.people || []), n])]; syncNames(); closeDlg(); toast(n + ' ist dabei.'); done && done(n); }
    catch { $('#pErr').textContent = 'Konnte nicht speichern.'; }
  };
}


// ---------- Mitfahrer-Vorschläge ----------
// Teilnahme und anonyme Stimmzettel bleiben getrennt. Nur lokale Schlüssel lesen.
const props = () => Object.entries((S.votes && S.votes.props) || {}).map(([id, p]) => ({ id, ...p })).filter((p) => p && p.name && p.state !== 'gone');
const ballotKey=()=> 'dk27-pv2-'+idOf(S.me)
const myBallot = id => (lsGet(ballotKey())||{})[id];
const voteLabels = {y:'Ja', n:'Nein', a:'Enthaltung'};
const isVote = value => ['y','n','a'].includes(value);
function tally(p) {
  const c = { y: 0, n: 0, a: 0 };
  for (const v of Object.values(p.ballots || {})) if (isVote(v)) c[v]++;
  return c;
}
function ballotAccess(p, me, scoped, legacy) {
  if (!p.voted?.[me]) return {kind:'new'};
  const active = token => typeof token === 'string' && /^[a-f0-9]{24}$/.test(token) && isVote(p.ballots?.[token]);
  if (active(scoped)) return {kind:'own', token:scoped};
  const votes = Object.keys(p.ballots || {}).filter(k => isVote(p.ballots[k]));
  const participants = Object.values(p.voted).filter(Boolean).length;
  // Shared browsers in older versions could have reused one key for two people.
  if (votes.length !== participants) return {kind:'missing'};
  if (active(legacy)) return {kind:'legacy', token:legacy};
  if (participants === 1 && active(votes[0])) return {kind:'sole', token:votes[0]};
  return {kind:'missing'};
}
const accessFor = p => ballotAccess(p, S.me, myBallot(p.id), lsGet('dk27-pv')?.[p.id]);
function ballotPatch(x, id, me, access, token, previous, action, doc) {
  if (!x || x.state === 'gone' || propState(x,id,doc) !== 'open' || x.name === me) return null;
  const undo = action === 'undo';
  if (!/^[a-f0-9]{24}$/.test(token) || (!undo && !isVote(action))) return null;
  const current = ballotAccess(x, me, myBallot(id), lsGet('dk27-pv')?.[id]);
  if (access.kind !== current.kind || current.kind === 'missing') return null;
  if (current.kind === 'new') {
    if (undo || myBallot(id) !== token || x.ballots?.[token] != null) return null;
  } else if (current.token !== token || x.ballots[token] !== previous || (!undo && current.kind !== 'own')) return null;
  return {props:{[id]:{voted:{[me]:!undo},ballots:{[token]:undo?null:action}}}};
}
// Abgeschlossene Sonntagsrunde. Nur die drei ältesten noch vorhandenen
// Vorschläge von Nicolas zum Stichtag, auch wenn noch Stimmen fehlen.
const RIDE_BATCH_END = Date.parse('2026-12-20T18:00:00+01:00');
function rideClosed(id, doc = S.votes) {
  return Object.entries(doc?.props || {})
    .filter(([,p]) => p?.name && p.by === ADMIN && p.state !== 'gone' && p.at > 0 && p.at <= RIDE_BATCH_END)
    .sort(([a,x],[b,y]) => x.at - y.at || a.localeCompare(b))
    .slice(0,3).some(([key]) => key === id);
}
const RIDE_DURATION = 14 * 86400e3;
const MEWES_END = Date.parse('2027-01-03T18:00:00+01:00');
const RIDE_ROLLOUT = Date.parse('2026-12-21T00:00:00+01:00');
function rideDeadline(p) {
  if (Number.isFinite(p.deadline) && p.deadline > 0) return p.deadline;
  // Offener Vorschlag aus der ersten Woche. Ältere Stimmen bleiben unverändert.
  if (p.by === 'Mewes' && p.at > 0 && p.at < RIDE_ROLLOUT) return MEWES_END;
  // Auch Vorschläge aus einem noch offenen Tab der alten Version begrenzen.
  return p.at >= RIDE_ROLLOUT ? Number(p.at) + RIDE_DURATION : 0;
}
function propState(p, id = p.id, doc = S.votes) {
  if (rideClosed(id, doc)) return tally(p).n ? 'no' : 'yes';
  const voted = p.voted || {}, missing = NAMES.filter((n) => !voted[n] && n !== p.name);
  if (p.added || NAMES.includes(p.name)) return 'yes';
  const deadline = rideDeadline(p);
  if (missing.length && (!deadline || Date.now() < deadline)) return 'open';
  const c = tally(p);
  return !c.n && c.y ? 'yes' : 'no';
}
let propBusy = false;
async function propAuto() {
  if (S.guest || propBusy) return;
  for (const p of props()) if (!p.added && !rideClosed(p.id) && propState(p) === 'yes') {
    propBusy = true;
    try {
      if (!NAMES.includes(p.name)) { await S.store.person(p.name, 'Abstimmung', true); S.fun.people = [...new Set([...(S.fun.people || []), p.name])]; syncNames(); }
      await S.store.put('meta', 'votes', { props: { [p.id]: { added: true } } }, null, true);
    } catch {} finally { propBusy = false; }
  }
}
let rideDue = Infinity;
function propDot() {
  const open = S.guest ? [] : props().filter(p => propState(p) === 'open');
  rideDue = Math.min(Infinity, ...open.map(rideDeadline).filter(Boolean));
  const n = open.filter(p => !p.voted?.[S.me] && p.name !== S.me).length;
  const a = $('#nav a[href="#mitfahrer"]'); if (a) a.dataset.cnt = n || '';
}
function viewProps(v) {
  const admin = isAdmin();
  const list = props().sort((a, b) => b.at - a.at), open = list.filter((p) => propState(p) === 'open'), done = list.filter((p) => propState(p) !== 'open');
  const card = (p) => {
    const st = propState(p), access = st === 'open' ? accessFor(p) : {}, cnt = admin ? tally(p) : null;
    const mine = access.kind === 'own' ? p.ballots[access.token] : null;
    const voters = admin && st === 'open' ? NAMES.filter(n => n !== p.name) : [];
    const total = voters.length, count = voters.filter(n => p.voted?.[n]).length;
    const deadline = st === 'open' && rideDeadline(p);
    const canVote = ['new','own'].includes(access.kind);
    return `<article class="frame prop ${st}" data-prop="${esc(p.id)}">
      <div class="prop-h">${ava(p.name, 'ava')}<div><h2>${esc(p.name)}</h2>${st === 'open' ? `<p class="muted small">Von ${esc(p.by)} · ${ago(p.at)}</p>` : ''}</div>
        <span class="prop-st">${st === 'yes' ? '<span aria-hidden="true">✓</span> Kommt mit' : st === 'no' ? '<span aria-hidden="true">✕</span> Kommt nicht mit' : admin ? `${count} von ${total} abgestimmt` : 'Offen'}</span></div>
      ${p.note ? `<p class="prop-note">${esc(p.note)}</p>` : ''}
      ${deadline ? `<div class="ride-clock"><span>Bis <time datetime="${new Date(deadline).toISOString()}">${fmtDT(deadline)}</time></span>${openCd(deadline)}</div>` : ''}
      ${admin && st === 'open' ? `<progress class="vote-progress" aria-label="Beteiligung" max="${total}" value="${count}"></progress>` : ''}
      ${st === 'open' ? `
      ${canVote ? `<div class="prop-vote" role="group" aria-label="Deine anonyme Stimme">${Object.entries(voteLabels).map(([k,label]) => `<button type="button" class="pv pv-${k} ${mine === k ? 'on' : ''}" data-pv="${k}" data-id="${esc(p.id)}" aria-pressed="${mine === k}">${mine===k?'✓ ':''}${label}</button>`).join('')}</div>` : ''}
      ${access.kind==='missing' ? '<p class="vote-info">Deine Stimme zählt. Ändern kannst du sie nur im ursprünglichen Browser und Profil mit gespeichertem Schlüssel.</p>' :
        access.kind!=='new' ? `<div class="vote-info"><span>${mine?'Deine Stimme · <strong>'+voteLabels[mine]+'</strong>':'Deine Stimme zählt.'}</span>
        <button type="button" class="vote-undo" data-pv="undo" data-id="${esc(p.id)}">Stimme zurücknehmen</button></div>` : ''}` : ''}
      ${admin ? `<div class="prop-tally" role="group" aria-label="Stimmen im Admin-Modus"><span class="t-y">${cnt.y} Ja</span><span class="t-n">${cnt.n} Nein</span><span class="t-a">${cnt.a} ${cnt.a === 1 ? 'Enthaltung' : 'Enthaltungen'}</span></div>` : ''}

      ${st === 'open' && p.by === S.me ? `<button type="button" class="link sm" data-pdel="${esc(p.id)}">Vorschlag zurückziehen</button>` : ''}
    </article>`;
  };
  v.innerHTML = `<section class="page-head"><h1>Mitfahrer</h1>
    <div class="st-tools"><button type="button" class="btn gold" id="pNew">${ICON.plus} Person vorschlagen</button></div></section>
    ${open.length ? `<p class="muted small prop-rule">Du kannst deine Stimme bis zum Fristende oder zur letzten Stimme ändern oder zurücknehmen. Ein Ja genügt, jedes Nein zählt als Veto.</p>
    <div class="props">${open.map(card).join('')}</div>` : ''}
    ${done.length ? `<h2 class="sec-h">Entschieden</h2><div class="props">${done.map(card).join('')}</div>` : ''}
    ${list.length ? '' : '<p class="muted">Noch keine Vorschläge.</p>'}`;
  $('#pNew').onclick = propDlg;
  v.onclick = async (e) => {
    const b = e.target.closest('[data-pv]');
    if (b) {
      const p = props().find((x) => x.id === b.dataset.id); if (!p || propState(p) !== 'open') return;
      const me = S.me, access = accessFor(p);
      if (S.guest || !NAMES.includes(me) || access.kind === 'missing') return;
      const previous = p.ballots?.[access.token];
      const action = b.dataset.pv === previous && access.kind === 'own' ? 'undo' : b.dataset.pv;
      const undo = action === 'undo';
      const save = async () => {
        if (S.me !== me || S.guest || b.disabled) return;
        if (undo) closeDlg();
        let token = access.token;
        if (access.kind === 'new') {
          token = myBallot(p.id);
          if (!token || p.ballots?.[token] != null) {
            token = hex(crypto.getRandomValues(new Uint8Array(12)));
            lsSet(ballotKey(), {...lsGet(ballotKey()), [p.id]:token});
            if (myBallot(p.id) !== token) return toast('Browser-Speicher nicht verfügbar.',true);
          }
        }
        b.disabled = true;
        try {
          const ok = await S.store.tx('meta','votes',doc =>
            S.me === me && !S.guest ? ballotPatch(doc?.props?.[p.id],p.id,me,access,token,previous,action,doc) : null);
          if (ok && access.kind === 'legacy') {
            const old = lsGet('dk27-pv');
            if (old?.[p.id] === token) { delete old[p.id]; lsSet('dk27-pv',old); }
          }
          toast(ok ? (undo?'Stimme zurückgenommen.':'Stimme gespeichert.') : 'Abstimmung geändert. Bitte erneut prüfen.', !ok);
        } catch { toast('Nicht gespeichert. Bitte erneut versuchen.',true); }
        finally { b.disabled = false; if (route()==='mitfahrer' && !dlg().open) render(true); }
      };
      if (undo) {
        const hint = access.kind === 'legacy'
          ? 'Auf diesem Gerät ist eine frühere Stimme gespeichert. Bestätige nur, wenn du hier selbst als <strong>'+esc(me)+'</strong> abgestimmt hast.'
          : 'Du kannst erneut abstimmen, solange die Abstimmung offen ist.';
        confirmDlg('Stimme zurücknehmen?', `Vorschlag für <strong>${esc(p.name)}</strong> · ${hint}`, 'Zurücknehmen', save, () => { closeDlg(); render(true); });
      } else await save();
      return;
    }
    const d = e.target.closest('[data-pdel]');
    if (d) { const p = props().find((x) => x.id === d.dataset.pdel); if (!p || S.guest || p.by !== S.me || propState(p) !== 'open') return;
      confirmDlg('Vorschlag zurückziehen?', `Der Vorschlag „${esc(p.name)}“ wird entfernt.`, 'Zurückziehen', async () => { try { const ok = await S.store.tx('meta', 'votes', doc => {
        const x = doc?.props?.[p.id];
        return x && x.by === S.me && !S.guest && x.state !== 'gone' && propState(x,p.id,doc)==='open' ? {props:{[p.id]:{state:'gone'}}} : null;
      }); closeDlg(); if (!ok) { render(true); toast('Abstimmung bereits beendet.'); } } catch { toast('Nicht gespeichert.', true); } }); }
  };
}
function propDlg() {
  if (S.guest) return;
  openDlg(`<form class="dlg-form" id="prForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Person vorschlagen</h2>
    <p class="muted small">Die Abstimmung läuft 14 Tage und endet früher, wenn alle abgestimmt haben. Mindestens ein Ja und kein Nein bedeuten eine Zusage.</p>
    <label for="prName">Name</label><input id="prName" maxlength="40" required autocomplete="off">
    <label for="prNote">Warum? <span class="opt">optional</span></label><input id="prNote" maxlength="200" autocomplete="off">
    <label class="chk"><input type="checkbox" id="prYes" checked> Ich stimme direkt mit Ja</label>
    <p class="err" id="prErr" role="alert"></p>
    <div class="dlg-actions"><span class="sp"></span><button class="btn gold" type="submit">${ICON.plus} Vorschlagen</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  setTimeout(() => $('#prName')?.focus(), 30);
  $('#prForm').onsubmit = async (e) => {
    e.preventDefault();
    const n = $('#prName').value.trim().replace(/\s+/g, ' '); if (!n) return;
    const low = n.toLowerCase();
    if (NAMES.some((x) => x.toLowerCase() === low)) { $('#prErr').textContent = n + ' ist schon dabei.'; return; }
    if (props().some((p) => propState(p) === 'open' && p.name.toLowerCase() === low)) { $('#prErr').textContent = n + ' ist schon vorgeschlagen.'; return; }
    const at = Date.now(), id = 'p' + at.toString(36);
    const yes = $('#prYes').checked, tok = hex(crypto.getRandomValues(new Uint8Array(12)));
    const data = { name: n, note: $('#prNote').value.trim(), by: S.me, at, deadline: at + RIDE_DURATION, state: 'open', voted: yes ? { [S.me]: true } : {}, ballots: yes ? { [tok]: 'y' } : {} };
    if (yes) {
      lsSet(ballotKey(), { ...lsGet(ballotKey()), [id]: tok });
      if (myBallot(id) !== tok) { $('#prErr').textContent = 'Browser-Speicher nicht verfügbar. Du kannst die Person ohne Ja-Stimme vorschlagen.'; return; }
    }
    try { await S.store.put('meta', 'votes', { props: { [id]: data } }, null, true); closeDlg(); render(true); toast(n + ' ist vorgeschlagen.'); } catch { $('#prErr').textContent = 'Konnte nicht speichern.'; }
  };
}

// ---------- Einkaufsliste ----------
const CATS = ['Getränke', 'Snacks', 'Frühstück', 'Kochen', 'Haushalt', 'Sonstiges'];
const UNITS = ['Stück', 'Packung', 'Flasche', 'Kiste', 'Dose', 'Liter', 'kg', 'g', 'Beutel', 'Glas'];
const shopSnap = (i) => ({ name: i.name, qty: i.qty ?? '', unit: i.unit || '', cat: i.cat, resp: i.resp || '', done: !!i.done });
const qtyLabel = (i) => [i.qty, i.unit].filter((x) => x !== '' && x != null).join(' ');

function viewShop(v) {
  const f = S.shopFilter;
  const food=Kitchen.groceries(S.meals).map(x=>({...x,done:(S.foodChecks?.[x.id]||0)>=x.amount}))
  const foodDone=food.filter(x=>x.done).length

  const all = S.shop.slice().sort((a, b) => (a.done - b.done) || (a.at || 0) - (b.at || 0));
  const done = all.filter((i) => i.done).length;
  const shown = all.filter((i) => f === 'all' || (f === 'open' ? !i.done : i.done));
  const cats = [...CATS, ...new Set(shown.map((i) => i.cat).filter((c) => !CATS.includes(c)))];
  v.innerHTML = `<section class="page-head"><h1>Einkaufsliste</h1></section>
  <form class="shop-add panel" id="shopAdd">
    <input id="sName" placeholder="Artikel" maxlength="60" required autocomplete="off" aria-label="Artikel">
    <input id="sQty" placeholder="Menge" inputmode="decimal" maxlength="8" aria-label="Menge">
    <select id="sUnit" aria-label="Einheit"><option value="">Einheit</option>${UNITS.map((u) => `<option>${u}</option>`).join('')}</select>
    <select id="sCat" aria-label="Kategorie">${CATS.map((c) => `<option ${c === (S.lastCat || 'Getränke') ? 'selected' : ''}>${c}</option>`).join('')}</select>
    <select id="sResp" aria-label="Verantwortlich"><option value="">Wer kauft?</option>${NAMES.map((n) => `<option>${esc(n)}</option>`).join('')}</select>
    <button class="btn gold" type="submit">${ICON.plus}<span>Dazu</span></button>
  </form>
  <div class="shop-bar"><div class="seg">${[['all', 'Alles'], ['open', 'Offen'], ['done', 'Gekauft']].map(([k, t]) => `<button type="button" data-sf="${k}" class="${f === k ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div class="prog"><span>${done+foodDone} von ${all.length+food.length} gekauft</span><i><b style="width:${(done+foodDone)/Math.max(1,all.length+food.length)*100}%"></b></i></div></div>
  ${foodPanel(food,f)}
  ${shown.length ? cats.map((c) => { const it = shown.filter((i) => (i.cat || 'Sonstiges') === c); return it.length ? `<section class="shop-cat"><h2>${esc(c)} <small>${it.length}</small></h2><ul class="shop">${it.map(shopRow).join('')}</ul></section>` : ''; }).join('')
    : food.length?'': `<p class="empty-note">${all.length ? 'Nichts in dieser Ansicht.' : 'Einkaufsliste leer.'}</p>`}`;
  $('#shopAdd').onsubmit = async (e) => {
    e.preventDefault();
    const name = $('#sName').value.trim(); if (!name) return;
    const it = { name, qty: $('#sQty').value.trim(), unit: $('#sUnit').value, cat: $('#sCat').value, resp: $('#sResp').value };
    S.lastCat = it.cat;
    try { await S.store.put('shop', null, { ...it, by: S.me, at: Date.now(), done: false, up: [], down: [] }, { who: S.me, action: 'shop-add', after: shopSnap(it) }, false); $('#sName').value = ''; $('#sQty').value = ''; $('#sName').focus(); }
    catch { toast('Nicht gespeichert.', true); }
  };
  v.onclick = async (e) => {
    const grocery=e.target.closest('[data-food]')
    if(grocery){
      const x=food.find(i=>i.id===grocery.dataset.food)
      if(!x||S.guest)return
      try{await S.store.put('meta','foodChecks',{items:{[x.id]:x.done?0:x.amount}})}catch{toast('Nicht gespeichert.',true)}
      return
    }
    const sf = e.target.closest('[data-sf]'); if (sf) { S.shopFilter = sf.dataset.sf; return render(); }
    const row = e.target.closest('[data-item]'); if (!row) return;
    const it = S.shop.find((x) => x.id === row.dataset.item); if (!it) return;
    try {
      if (e.target.closest('[data-done]')) {
        const nd = !it.done;
        await S.store.put('shop', it.id, { done: nd, doneBy: nd ? S.me : null, doneAt: nd ? Date.now() : null }, { who: S.me, action: nd ? 'shop-done' : 'shop-undone', after: shopSnap({ ...it, done: nd }) });
      } else if (e.target.closest('[data-v]')) {
        const dir = e.target.closest('[data-v]').dataset.v; const mine = (it[dir] || []).includes(S.me);
        await S.store.voteIn('shop', it.id, S.me, mine ? 'none' : dir);
      } else if (e.target.closest('[data-edit]')) shopForm(it);
    } catch { toast('Nicht gespeichert.', true); }
  };
}
function shopRow(i) {
  const up = i.up || [], dn = i.down || [];
  return `<li class="si ${i.done ? 'done' : ''}" data-item="${esc(i.id)}">
    <button type="button" class="tick" data-done aria-pressed="${!!i.done}" aria-label="${i.done ? 'Als offen markieren' : 'Als gekauft abhaken'}"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="si-main"><b>${esc(i.name)}</b>${qtyLabel(i) ? `<span class="qty">${esc(qtyLabel(i))}</span>` : ''}
      ${i.resp ? `<span class="resp ${i.resp === S.me ? 'me' : ''}" title="Verantwortlich">${ICON.cart}${ava(i.resp, 'ava xs')}${esc(i.resp)}</span>` : ''}
      <span class="si-meta">${ava(i.by, 'ava xs')} ${esc(i.by)}${i.done && i.doneBy ? ` · gekauft von ${esc(i.doneBy)}` : ''}</span></div>
    <div class="si-act">
      <button type="button" class="vote ${up.includes(S.me) ? 'on' : ''}" data-v="up" title="${esc(up.join(', ') || 'Daumen hoch')}">${ICON.up}<span>${up.length}</span></button>
      <button type="button" class="vote dn ${dn.includes(S.me) ? 'on' : ''}" data-v="down" title="${esc(dn.join(', ') || 'Daumen runter')}">${ICON.down}<span>${dn.length}</span></button>
      <button type="button" class="ico" data-edit aria-label="Bearbeiten"><svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>
    </div></li>`;
}
function shopForm(it) {
  openDlg(`<form class="dlg-form" id="seForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Artikel bearbeiten</h2><p class="muted small">Eingetragen von ${esc(it.by)} · ${ago(it.at)}</p>
    <label for="eName">Artikel</label><input id="eName" maxlength="60" required value="${esc(it.name)}">
    <div class="grid3"><div><label for="eQty">Menge</label><input id="eQty" maxlength="8" inputmode="decimal" value="${esc(it.qty ?? '')}"></div>
    <div><label for="eUnit">Einheit</label><select id="eUnit"><option value="">–</option>${UNITS.map((u) => `<option ${u === it.unit ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
    <div><label for="eCat">Kategorie</label><select id="eCat">${CATS.map((c) => `<option ${c === it.cat ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
    <label for="eResp">Wer kauft? <span class="opt">optional</span></label><select id="eResp"><option value="">– niemand –</option>${NAMES.map((n) => `<option ${n === it.resp ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
    <div class="dlg-actions"><button type="button" class="btn danger" id="eDel">Löschen</button><span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#seForm').onsubmit = async (e) => {
    e.preventDefault();
    const nu = { name: $('#eName').value.trim(), qty: $('#eQty').value.trim(), unit: $('#eUnit').value, cat: $('#eCat').value, resp: $('#eResp').value };
    if (!nu.name) return;
    try { await S.store.put('shop', it.id, nu, { who: S.me, action: 'shop-edit', before: shopSnap(it), after: shopSnap({ ...it, ...nu }) }); closeDlg(); toast('Gespeichert.'); }
    catch { toast('Nicht gespeichert.', true); }
  };
  $('#eDel').onclick = () => confirmDlg('Artikel löschen?', `„${esc(it.name)}“ verschwindet von der Liste. Im Verlauf bleibt es sichtbar.`, 'Löschen',
    async () => { try { await S.store.del('shop', it.id, { who: S.me, action: 'shop-del', before: { ...shopSnap(it), by: it.by } }); closeDlg(); toast('Gelöscht.'); } catch { toast('Nicht gelöscht.', true); } },
    () => shopForm(it));
}

// ---------- Heute ----------
const todoKey = () => 'dk27-welcome-tasks-' + idOf(S.me);
function homeTasks() {
  if (S.guest) return '';
  const saved = lsGet(todoKey()) || {};
  const items = [
    ['site','Seite testen und Nicolas Feedback geben',''],
    ['calendar','Aktivitäten planen','<a href="#kalender">Kalender ansehen</a>'],
    ['spotify','Jam testen','<button type="button" data-open-jam>Spotify öffnen</button>']
  ];
  const checked = items.filter(([id])=>saved[id]).length;
  return `<details class="frame arrival-tasks" ${saved.folded?'':'open'}>
    <summary>Deine To-dos <span aria-live="polite">${checked} von ${items.length} erledigt</span></summary>
    <div>${items.map(([id,text,link])=>`<div class="task-row"><label><input type="checkbox" data-home-task="${id}" ${saved[id]?'checked':''}><span>${text}</span></label>${link}</div>`).join('')}</div>
  </details>`;
}
function bindTasks(v) {
  const panel=v.querySelector('.arrival-tasks');
  if(S.guest || !panel || !panel.querySelectorAll('[data-home-task]').length)return;
  const key=todoKey();
  function save(field,value){
    lsSet(key,{...lsGet(key),[field]:value});
    if(lsGet(key)?.[field]!==value)toast('Fortschritt konnte auf diesem Gerät nicht gespeichert werden.',true);
  }
  panel.ontoggle=()=>{
    if(panel.isConnected && !panel.open!==!!lsGet(key)?.folded)save('folded',!panel.open);
  };
  panel.onchange=e=>{
    const input=e.target.closest('[data-home-task]');
    if(!input)return;
    save(input.dataset.homeTask,input.checked);
    const all=panel.querySelectorAll('[data-home-task]');
    panel.querySelector('summary span').textContent=`${[...all].filter(i=>i.checked).length} von ${all.length} erledigt`;
  };
  panel.querySelector('[data-open-jam]').onclick=jamDlg;
}

// Die Vorschau und die große Tabelle verwenden dieselbe Queue und dieselben Gleichstandsregeln.
function homeChallenge() {
  const q = chQ(), state = chState(), players = chPlayers();
  const st = CH.standings(players, q, CHS), preview = chPreview(players, q, state, st);
  const provisional = preview.length > 0;
  const top = (provisional ? preview : st.ranked).slice(0, 3);
  const note = !S.ch ? 'Wertung wird geladen …'
    : state === 'pre' ? `Start am ${chDate(CHS.start)} um ${chAt(CHS.start)} Uhr`
    : !top.length ? (state === 'done' ? 'Niemand hat sich qualifiziert.' : `Noch keine Spiele · Wertung ab ${CHS.min} Spielen`)
    : provisional ? `Vorläufig · Wertung ab ${CHS.min} Spielen`
    : S.ch.frozen ? 'Endstand' : top.length < 3 ? `Wertung ab ${CHS.min} Spielen` : '';
  return `<section class="frame home-ch" aria-label="Challenge">
    <div class="home-ch-head"><h2>${ICON.trophy} Challenge <span>Top 3</span></h2>
      <div class="seg" role="group" aria-label="Wertung">${['s','f'].map(k => `<button type="button" class="${q === k ? 'on' : ''}" aria-pressed="${q === k}" data-home-q="${k}">${CH.QUEUE_NAME[k]}</button>`).join('')}</div>
    </div>
    <a class="home-ch-link" href="#challenge">
      ${top.length ? `<ol>${top.map(r => `<li data-place="${r.place}"><span class="home-ch-place"><span class="vh">Platz </span>${r.place}</span>
        ${ava(r.n,'ava sm')}<b>${esc(r.n)}</b><span class="home-ch-score"><small>pYo Score</small>${CH.fmtScore(r.score)}</span></li>`).join('')}</ol>` : ''}
      <span class="home-ch-foot"><span aria-live="polite">${note}</span><strong>Zur Challenge <span aria-hidden="true">→</span></strong></span>
    </a>
  </section>`;
}
function updateHomeChallenge() {
  const card = $('#view .home-ch');
  if (!card) return;
  const focus = card.contains(document.activeElement) ? document.activeElement : null;
  card.outerHTML = homeChallenge();
  if (focus) $(focus.dataset.homeQ ? `.home-ch [data-home-q="${focus.dataset.homeQ}"]` : '.home-ch-link')?.focus({preventScroll:true});
}


function viewToday(v) {
  const n = nowM(), d0 = dayOf(n), pre = d0 < 0, d = Math.max(0, Math.min(NDAYS - 1, d0));
  const evs = S.events.filter((e) => dayOf(e.s) === d).sort((a, b) => a.s - b.s);
  const meal = S.meals.find((m) => m.day === d && m.slot === 'essen');
  const live = liveGames(), mineShop = S.shop.filter((i) => i.resp === S.me && !i.done);
  const ev = (e) => { const st = e.e <= n ? 'past' : e.s <= n ? 'now' : ''; return `<button type="button" class="td-ev ${st}" data-ev="${esc(e.id)}" style="--c:${colorOf(e.creator)}"><span class="td-t">${hm(e.s)}<small>${hm(e.e)}</small></span><span class="td-b"><b>${e.stern ? `<i class="st">${ICON.star || '★'}</i>` : ''}${esc(e.title)}</b><small>${st === 'now' ? '<span class="td-now">Läuft gerade</span> · ' : ''}von ${esc(e.creator)}</small></span></button>`; };
  v.innerHTML = `<section class="page-head"><h1>${pre ? 'Anreisetag' : d0 >= NDAYS ? 'Letzter Tag' : 'Heute'}</h1><p class="muted">${dayLabel(d, true)}</p>${pre ? countdown() : ''}</section>
  ${homeChallenge()}
  ${homeTasks()}
  <div class="td-grid">
    <section class="td-meal frame ${meal ? '' : 'empty'}">
      <h2>${ICON.food} Essen</h2>
      ${meal ? `<b class="td-dish">${esc(meal.dish)}</b><p class="muted">${esc(meal.time || '19:00')} Uhr${meal.note ? ' · ' + esc(meal.note) : ''}</p><p class="cooks">${(meal.cooks || []).map((c) => `<span class="ck">${ava(c, 'ava xs')}${esc(c)}</span>`).join('') || '<span class="muted">Koch gesucht</span>'}</p>` : `<p class="muted">Noch nichts geplant.</p>`}
      <a class="btn ghost sm" href="#essen">Kochplan</a>
    </section>
    <section class="td-evs frame"><h2>${ICON.cal} Programm</h2>
      ${evs.length ? evs.map(ev).join('') : '<p class="muted">Noch keine Termine.</p>'}
      <a class="btn ghost sm" href="#kalender">Kalender</a>
    </section>
    ${Object.keys(live).length ? `<section class="td-live frame"><h2><i class="dot"></i> Gerade im Spiel</h2>${liveBlock()}</section>` : ''}
    ${mineShop.length ? `<section class="td-shop frame"><h2>${ICON.cart} Du kaufst</h2><ul>${mineShop.map((i) => `<li><b>${esc(i.name)}</b>${qtyLabel(i) ? ` <span class="qty">${esc(qtyLabel(i))}</span>` : ''}</li>`).join('')}</ul><a class="btn ghost sm" href="#einkauf">Einkaufsliste</a></section>` : ''}
  </div>`;
  bindTasks(v);
  v.onclick = (e) => {
    const queue = e.target.closest('[data-home-q]');
    if (queue) { S.chQ = queue.dataset.homeQ; return updateHomeChallenge(); }
    const b = e.target.closest('[data-ev]'); if (b) eventDlg(b.dataset.ev);
  };
}

// ---------- Kochplan ----------
const MEAL_SLOTS = [['essen', 'Essen', '19:00']];
const mealDays = () => [...Array(7).keys()]; // Mo 29.03. bis So 04.04.
const mealSnap = (m) => ({ day: m.day, slot: m.slot, dish: m.dish, cooks: m.cooks || [], time: m.time || '', note: m.note || '' });
const mealWhen = (m) => `${dayLabel(m.day)}${m.time ? ' · ' + m.time + ' Uhr' : ''}`;

function viewMeals(v) {
  const byId = Object.fromEntries(S.meals.map((m) => [m.id, m]));
  const planned = S.meals.filter((m) => m.slot === 'essen').length, total = mealDays().length;
  v.innerHTML = `<section class="page-head"><h1>Kochplan</h1>
    <p class="muted">${planned} von ${total} Mahlzeiten geplant.</p></section>
  <div class="meals">${mealDays().map((d) => `<section class="meal-day"><h2>${dayLabel(d, true)}</h2>
    ${MEAL_SLOTS.map(([k, t, def]) => {
      const m = byId[d + '-' + k];
      return m ? `<button type="button" class="meal set" data-meal="${d}-${k}"><span class="ml">${t}<small>${esc(m.time || def)}</small></span>
          <span class="mb"><b>${esc(m.dish)}</b>${m.ingredients?.length?`<small>${m.ingredients.length} Zutaten · im Einkauf</small>`:''}${m.note ? `<span class="muted">${esc(m.note)}</span>` : ''}
          <span class="cooks">${(m.cooks || []).map((c) => `<span class="ck">${ava(c, 'ava xs')}${esc(c)}</span>`).join('') || '<span class="muted">Koch gesucht</span>'}</span></span></button>`
        : `<button type="button" class="meal" data-meal="${d}-${k}"><span class="ml">${t}<small>${def}</small></span><span class="muted">${ICON.plus} Eintragen</span></button>`;
    }).join('')}</section>`).join('')}</div>`;
  v.onclick = (e) => { const b = e.target.closest('[data-meal]'); if (b) mealForm(b.dataset.meal); };
}
function mealForm(id) {
  const [d, k] = id.split('-'); const day = +d;
  const m = S.meals.find((x) => x.id === id);
  const cooks = new Set(m ? m.cooks || [] : [S.me]);
  const slot = MEAL_SLOTS.find((x) => x[0] === k);
  openDlg(`<form class="dlg-form" id="mForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Essen · ${dayLabel(day, true)}</h2>${m ? `<p class="muted small">Eingetragen von ${esc(m.by)} · ${ago(m.at)}</p>` : ''}
    <label for="mDish">Was gibt es?</label><input id="mDish" maxlength="80" required value="${esc(m ? m.dish : '')}">
    <div class="grid3"><div><label for="mTime">Uhrzeit</label><input id="mTime" type="time" step="900" value="${esc(m && m.time ? m.time : slot[2])}"></div>
    <div style="grid-column:span 2"><label for="mNote">Notiz</label><input id="mNote" maxlength="120" value="${esc(m ? m.note || '' : '')}"></div></div>
    <fieldset class="ingredients"><legend>Zutaten für das ganze Gericht</legend><p class="muted small">Zutaten landen direkt im Einkauf. Gesamtpreis pro Zutat in € anpassen.</p>
    <datalist id="foodNames">${Kitchen.foods.map(([n])=>`<option value="${esc(n)}"></option>`).join('')}</datalist>
    <ul id="ingredients"></ul><div class="food-total"><button class="btn ghost sm" id="foodAdd" type="button">+ Zutat</button><b id="foodEstimate"></b></div><p id="foodErr" class="err"></p></fieldset>
    <label>Wer kocht?</label><div class="pick-names">${NAMES.map((n) => `<button type="button" class="pn ${cooks.has(n) ? 'on' : ''}" data-cook="${esc(n)}" aria-pressed="${cooks.has(n)}">${ava(n, 'ava xs')}${esc(n)}</button>`).join('')}</div>
    <div class="dlg-actions">${m ? '<button type="button" class="btn danger" id="mDel">Löschen</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#dlgBody .pick-names').onclick = (e) => { const b = e.target.closest('[data-cook]'); if (!b) return; const n = b.dataset.cook; cooks.has(n) ? cooks.delete(n) : cooks.add(n); b.classList.toggle('on'); b.setAttribute('aria-pressed', cooks.has(n)); };
  const getIngredients=mealEditor(m)
  $('#mForm').onsubmit = async (e) => {
    e.preventDefault();
    const nu = { day, slot: k, dish: $('#mDish').value.trim(), time: $('#mTime').value, note: $('#mNote').value.trim(), cooks: NAMES.filter((n) => cooks.has(n)) };
    if (!nu.dish) return;
    try{nu.ingredients=getIngredients()}catch(error){$('#foodErr').textContent=error.message;return}
    const data = m ? nu : { ...nu, by: S.me, at: Date.now() };
    try { await S.store.put('meals', id, data, { who: S.me, action: m ? 'meal-edit' : 'meal-add', before: m ? mealSnap(m) : null, after: mealSnap(nu) }); closeDlg(); toast('Gespeichert.'); }
    catch { toast('Nicht gespeichert.', true); }
  };
  if (m) $('#mDel').onclick = () => confirmDlg('Mahlzeit löschen?', `„${esc(m.dish)}“ wird aus dem Kochplan entfernt.`, 'Löschen',
    async () => { try { await S.store.del('meals', id, { who: S.me, action: 'meal-del', before: { ...mealSnap(m), by: m.by } }); closeDlg(); toast('Gelöscht.'); } catch { toast('Nicht gelöscht.', true); } },
    () => mealForm(id));
}

// ---------- Rangliste ----------
const TIERS = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER'];
const TIER_DE = { IRON: 'Eisen', BRONZE: 'Bronze', SILVER: 'Silber', GOLD: 'Gold', PLATINUM: 'Platin', EMERALD: 'Smaragd', DIAMOND: 'Diamant', MASTER: 'Meister', GRANDMASTER: 'Großmeister', CHALLENGER: 'Herausforderer' };
const TIER_C = { IRON: '#8a7f78', BRONZE: '#b0703f', SILVER: '#a8b4bd', GOLD: '#e0b54a', PLATINUM: '#3fc7b5', EMERALD: '#2fcf72', DIAMOND: '#6f8dff', MASTER: '#b85cff', GRANDMASTER: '#ff4d5e', CHALLENGER: '#f4d06f' };
const DIVS = { IV: 0, III: 1, II: 2, I: 3 };
const rankVal = (r) => { if (!r || !r.tier) return null; const t = TIERS.indexOf(r.tier); return t >= 7 ? 2800 + (r.lp || 0) : t * 400 + (DIVS[r.rank] || 0) * 100 + (r.lp || 0); };
const rankTxt = (r) => (!r || !r.tier ? 'Unranked' : TIER_DE[r.tier] + (TIERS.indexOf(r.tier) >= 7 ? '' : ' ' + r.rank) + ' · ' + (r.lp || 0) + ' LP');
const riotOf = (n) => mainAccounts(S.fun.riot)[n] || '';
const REGION = () => (S.fun.region || 'euw');
const opgg = (id) => `https://op.gg/lol/summoners/${REGION()}/${encodeURIComponent(id.replace('#', '-'))}`;
const ugg = (id) => `https://u.gg/lol/profile/${REGION() === 'euw' ? 'euw1' : REGION()}/${encodeURIComponent(id.replace('#', '-').toLowerCase())}/overview`;
const sign = (x) => (x > 0 ? '+' + x : x < 0 ? '−' + Math.abs(x) : '±0');
const pct = (w, g) => (g ? Math.round(w / g * 100) : 0);
const kdaOf = (k, d, a) => (d ? ((k + a) / d).toFixed(2) : (k + a ? 'Perfekt' : '–'));
function statsFrom(p) {
  if (!p) return null;
  if (p.error) return { error: p.error, champs: [], tot: { g: 0 }, gain: 0 };
  const champs = Object.entries(p.champs || {}).map(([c, x]) => ({ c, g: x.g || 0, w: x.w || 0, k: x.k || 0, d: x.d || 0, a: x.a || 0 })).sort((a, b) => b.g - a.g || b.w - a.w);
  const tot = champs.reduce((s, x) => ({ g: s.g + x.g, w: s.w + x.w, k: s.k + x.k, d: s.d + x.d, a: s.a + x.a }), { g: 0, w: 0, k: 0, d: 0, a: 0 });
  return { ...p, champs, tot, gain: (p.gainSolo || 0) + (p.gainFlex || 0) };
}
const altsOf = (n) => (S.fun.alts && Array.isArray(S.fun.alts[n]) ? S.fun.alts[n].filter(Boolean) : []);
function acctStats(id) { const a = S.stats && S.stats.accounts && S.stats.accounts[id]; return statsFrom(a); }
function playerStats(n) {
  const id = riotOf(n);
  return (id && acctStats(id)) || statsFrom(S.stats && S.stats.players && S.stats.players[n]);
}
function viewRank(v) {
  const st = S.stats; const lan = st && st.phase === 'lan';
  const rows = NAMES.map((n) => ({ n, id: riotOf(n), p: playerAgg(n) }))
    .sort((a, b) => { const k = (r) => (r.p ? (lan ? r.p.gain : rankVal(r.p.solo) ?? rankVal(r.p.flex) ?? -1) : -1e9); return k(b) - k(a) || a.n.localeCompare(b.n); });
  const missing = NAMES.filter((n) => !riotOf(n)).length;
  v.innerHTML = `<section class="page-head"><h1>Rangliste</h1>
    ${st?.updatedAt ? `<p class="muted small">Aktualisiert ${ago(st.updatedAt)}</p>` : ''}
    <div class="st-tools">${altToggle()}</div></section>
  ${liveGroups().length ? `<section class="frame lv-box"><h2><i class="dot"></i> Gerade im Spiel</h2>${liveBlock()}</section>` : ''}
  ${lan ? '' : compBanner()}
  ${lpChart(lan)}
  <div class="rank">${rows.map((r, i) => rankRow(r, i, lan)).join('')}</div>`;
  bindAltToggle();
  v.onclick = (e) => {
    const cm = e.target.closest('[data-cm]'); if (cm) { S.chartMode = cm.dataset.cm; return render(true); }
    const cx = e.target.closest('[data-cx]'); if (cx) { S.chartX = cx.dataset.cx; return render(true); }
    const hi = e.target.closest('[data-hi]'); if (hi) { S.chartHi = S.chartHi === hi.dataset.hi ? null : hi.dataset.hi; return render(true); }
    const ac = e.target.closest('[data-acc]'); if (ac) { e.stopPropagation(); return accountsDlg(ac.dataset.acc); }
    if (e.target.closest('a')) return;
    const row = e.target.closest('[data-row]'); if (row) { S.open[row.dataset.row] = !S.open[row.dataset.row]; render(); }
  };
}
// LP-Verlauf: x = gespielte Ranked-Spiele, y = LP-Differenz seit Beginn der Aufzeichnung
// mit Zweitaccounts: die Schritte aller Accounts einer Person nach Zeit zusammenführen
function lpSeries(n, mode) {
  const qs = mode === 'solo' ? [['s', 'sg']] : mode === 'flex' ? [['f', 'fg']] : [['s', 'sg'], ['f', 'fg']];
  const steps = []; let t0 = Infinity;
  for (const id of acctsOf(n)) {
    let h = (S.stats && S.stats.hist && S.stats.hist[id]) || []; if (!h.length) continue;
    // während des LP-Rennens zählt der Graph erst ab Rennstart (letzter Punkt davor ist der Ausgangswert)
    if (compOn()) { const i = h.findIndex((p) => p.t >= COMP_START); h = i < 0 ? h.slice(-1) : h.slice(Math.max(0, i - 1)); }
    t0 = Math.min(t0, h[0].t);
    for (let i = 1; i < h.length; i++) {
      const a = h[i - 1], b = h[i]; let dx = 0, dy = 0;
      for (const [v, g] of qs) {
        const dg = (b[g] || 0) - (a[g] || 0);
        if (dg <= 0) continue;
        dx += dg; if (a[v] != null && b[v] != null) dy += b[v] - a[v];
      }
      if (dx) steps.push([b.t, dx, dy]);
    }
  }
  if (!isFinite(t0)) return [];
  const pts = [[0, 0, t0]]; let x = 0, y = 0;
  for (const [t, dx, dy] of steps.sort((a, b) => a[0] - b[0])) { x += dx; y += dy; pts.push([x, y, t]); }
  return pts;
}
function niceStep(range, n) { const r = range / n; const p = 10 ** Math.floor(Math.log10(r || 1)); return [1, 2, 5, 10].map((m) => m * p).find((m) => m >= r) || p * 10; }
function lpChart(lan) {
  const mode = S.chartMode || 'all';
  const tracked = NAMES.filter((n) => riotOf(n)).map((n) => ({ n, pts: lpSeries(n, mode) })).filter((r) => r.pts.length);
  const all = tracked.filter((r) => r.pts.length > 1);
  const W = Math.round(Math.max(300, Math.min(1360, ($('#view').clientWidth || 900) - 34))), small = W < 640;
  const H = small ? 250 : 330, L = 46, R = small ? 14 : 92, T = 16, B = 34;
  // X-Achse: Spiele oder Zeit (Datum); Zeitachse im Rennen 19.12.–28.3., in der LAN-Woche Anreise–Abreise
  const tm = S.chartX === 'time', now = Date.now();
  const t0 = lan ? T_ARRIVE : compOn() ? COMP_START : Math.min(now - 864e5, ...all.map((r) => r.pts[0][2]));
  const t1 = lan ? T_LEAVE : compOn() ? COMP_END : now;
  if (tm) for (const r of all) { r.pts = r.pts.map((p) => [Math.max(t0, p[2]), p[1], p[2], p[0]]); const l = r.pts[r.pts.length - 1]; if (now > l[0]) r.pts.push([Math.min(now, t1), l[1], now, l[3], 1]); }
  const maxX = tm ? t1 : Math.max(5, ...all.flatMap((r) => r.pts.map((p) => p[0]))), minX = tm ? t0 : 0;
  let minY = Math.min(0, ...all.flatMap((r) => r.pts.map((p) => p[1]))), maxY = Math.max(0, ...all.flatMap((r) => r.pts.map((p) => p[1])));
  if (maxY - minY < 40) { maxY += 20; minY -= 20; }
  const ys = niceStep(maxY - minY, small ? 4 : 6), xs = Math.max(1, niceStep(maxX, small ? 5 : 10));
  minY = Math.floor(minY / ys) * ys; maxY = Math.ceil(maxY / ys) * ys;
  const X = (x) => L + (x - minX) / (maxX - minX) * (W - L - R), Y = (y) => T + (maxY - y) / (maxY - minY) * (H - T - B);
  let grid = '';
  for (let y = minY; y <= maxY; y += ys) grid += `<line x1="${L}" x2="${W - R}" y1="${Y(y)}" y2="${Y(y)}" class="${y === 0 ? 'zero' : ''}"/><text x="${L - 8}" y="${Y(y) + 4}" text-anchor="end">${y > 0 ? '+' + y : y < 0 ? '−' + -y : 0}</text>`;
  if (!tm) { for (let x = 0; x <= maxX; x += xs) if (X(x) < W - R - 50) grid += `<text x="${X(x)}" y="${H - 12}" text-anchor="middle">${x}</text>`; }
  else {
    const days = (t1 - t0) / 864e5, step = [1, 2, 7, 14, 21, 28, 42].find((d) => days / d <= (small ? 4 : 8)) || 56;
    const d0 = new Date(t0); d0.setHours(0, 0, 0, 0); if (d0.getTime() < t0) d0.setDate(d0.getDate() + 1);
    const fmt = (t) => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' });
    grid += `<text x="${X(t0)}" y="${H - 12}" text-anchor="start">${fmt(t0)}</text><text x="${X(t1)}" y="${H - 12}" text-anchor="end">${fmt(t1)}</text>`;
    for (let d = new Date(d0); d.getTime() < t1; d.setDate(d.getDate() + step)) { const x = X(d.getTime()); if (x - X(t0) > 46 && X(t1) - x > 46) grid += `<line class="vt" x1="${x}" x2="${x}" y1="${T}" y2="${H - B}"/><text x="${x}" y="${H - 12}" text-anchor="middle">${fmt(d.getTime())}</text>`; }
    if (now > t0 && now < t1) grid += `<line class="now" x1="${X(now)}" x2="${X(now)}" y1="${T}" y2="${H - B}"/>`;
  }
  const hi = S.chartHi && all.some((r) => r.n === S.chartHi) ? S.chartHi : null;
  const order = [...all].sort((a, b) => (a.n === hi) - (b.n === hi));
  const ly = {}; [...all].map((r) => ({ n: r.n, y: Y(r.pts[r.pts.length - 1][1]) + 4 })).sort((a, b) => a.y - b.y).forEach((r, i, arr) => { if (i && r.y - arr[i - 1].y < 13) r.y = arr[i - 1].y + 13; ly[r.n] = r.y; });
  const lines = order.map(({ n, pts }) => {
    const c = colorOf(n), last = pts[pts.length - 1], dim = hi && hi !== n ? ' dim' : '';
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('');
    return `<g class="ln${dim}${hi === n ? ' hi' : ''}" style="--c:${c}" data-hi="${esc(n)}"><path d="${d}"/>
      ${pts.slice(1).filter((p) => !p[4]).map((p) => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${hi === n ? 4 : 2.6}"><title>${esc(n)} · ${tm ? new Date(p[2]).toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' · ' + p[3] : p[0]} Spiele · ${sign(p[1])} LP</title></circle>`).join('')}
      ${small ? '' : `<text x="${X(last[0]) + 8}" y="${ly[n]}">${esc(n)} ${sign(last[1])}</text>`}</g>`;
  }).join('');
  const since = S.stats && S.stats.hist ? Math.min(...Object.values(S.stats.hist).map((h) => (h && h[0] ? h[0].t : Infinity))) : null;
  const sub = lan ? 'seit LAN-Start' : compOn() ? 'seit Start der Challenge (19.12., 18 Uhr)' : since && isFinite(since) ? 'seit ' + new Date(since).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' }) : '';
  const tot = tracked.map(({ n, pts }) => ({ n, g: tm ? (pts[pts.length - 1][3] ?? 0) : pts[pts.length - 1][0], lp: pts[pts.length - 1][1] })).sort((a, b) => b.lp - a.lp || b.g - a.g);
  return `<section class="chart frame">
    <div class="chart-h"><h2>LP-Verlauf <small>${sub}</small></h2>
      <div class="chart-segs"><div class="seg">${[['all', 'Gesamt'], ['solo', 'Solo/Duo'], ['flex', 'Flex']].map(([k, t]) => `<button type="button" data-cm="${k}" class="${mode === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="seg" aria-label="X-Achse">${[['games', 'Spiele'], ['time', 'Datum']].map(([k, t]) => `<button type="button" data-cx="${k}" class="${(S.chartX || 'games') === k ? 'on' : ''}">${t}</button>`).join('')}</div></div></div>
    <svg class="lp" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="LP-Veränderung je Spieler über die Anzahl gespielter Spiele">
      <g class="grid">${grid}</g>
      ${tm ? '' : `<text class="ax" x="${W - R}" y="${H - 12}" text-anchor="end">Spiele</text>`}
      ${all.length ? lines : `<text class="none" x="${W / 2}" y="${H / 2}" text-anchor="middle">Noch keine Ranked-Spiele erfasst</text>`}
    </svg>
    ${tot.length ? `<div class="legend">${tot.map((r) => `<button type="button" class="lg ${hi === r.n ? 'on' : ''} ${hi && hi !== r.n ? 'dim' : ''}" data-hi="${esc(r.n)}" style="--c:${colorOf(r.n)}"><i></i>${esc(r.n)} <b class="${r.lp > 0 ? 'pos' : r.lp < 0 ? 'neg' : ''}">${sign(r.lp)}</b><small>${r.g} Sp.</small></button>`).join('')}</div>` : ''}
  </section>`;
}
function rankRow({ n, id, p }, i, lan) {
  const q = (r, g) => !p ? '<div class="q"><span class="muted">–</span></div>' : `<div class="q"><span class="tier" style="--tc:${TIER_C[(r || {}).tier] || '#5c5b57'}">${esc(rankTxt(r))}</span>${lan && p ? `<b class="gain ${g > 0 ? 'pos' : g < 0 ? 'neg' : ''}">${sign(g || 0)} LP</b>` : r && r.tier ? `<small>${r.w || 0}S ${r.l || 0}N</small>` : ''}</div>`;
  const top = p ? p.champs.slice(0, 3) : [];
  const open = S.open[n];
  return `<article class="rr ${open ? 'open' : ''}" style="--c:${colorOf(n)}">
    <div class="rr-main" data-row="${esc(n)}">
      <span class="pl">${i + 1}</span>
      <div class="who">${ava(n, 'ava')}<div>${liveGames()[n] ? liveBadge(liveGames()[n]) : ''}<button type="button" class="pname" data-acc="${esc(n)}">${esc(n)}</button>${altsOf(n).length ? `<small class="alt-badge">+${altsOf(n).length} ${altsOf(n).length === 1 ? 'Account' : 'Accounts'}</small>` : ''}${id ? `<span class="rid">${esc(id)} <a href="${opgg(id)}" target="_blank" rel="noopener">op.gg</a> <a href="${ugg(id)}" target="_blank" rel="noopener">u.gg</a></span>` : ''}
${p && p.error ? `<span class="err small">${esc(p.error)}</span>` : ''}
        ${id ? '' : `<button type="button" class="link sm" data-acc="${esc(n)}">Riot-ID eintragen</button>`}</div></div>
      <div class="qs"><div><small class="ql">Solo/Duo</small>${q(p && p.solo, p && p.gainSolo)}</div><div><small class="ql">Flex</small>${q(p && p.flex, p && p.gainFlex)}</div></div>
      <div class="nums">${p && p.tot.g ? `<span><b>${pct(p.tot.w, p.tot.g)} %</b><small>WR · ${p.tot.g} Sp.</small></span><span><b>${kdaOf(p.tot.k, p.tot.d, p.tot.a)}</b><small>KDA</small></span>` : '<span class="muted small">keine Spiele</span>'}</div>
      <div class="top3">${top.map((c) => `<span class="tc">${champIcon(c.c)}<small>${c.g} · ${pct(c.w, c.g)} %</small></span>`).join('')}</div>
    </div>
    ${open ? `<div class="rr-more">${champTable(p, id)}${altsOf(n).map((a) => altBlock(a, lan)).join('')}</div>` : ''}
  </article>`;
}
function champTable(p, id) {
  return p && p.champs && p.champs.length ? `<table class="ct"><thead><tr><th>Champion</th><th>Spiele</th><th>Winrate</th><th>KDA</th><th>Ø K / D / A</th></tr></thead><tbody>
      ${p.champs.map((c) => `<tr><td>${champIcon(c.c, 'ci sm')} ${esc(champName(c.c))}</td><td>${c.g}</td><td><span class="wr" style="--w:${pct(c.w, c.g)}%">${pct(c.w, c.g)} %</span></td><td>${kdaOf(c.k, c.d, c.a)}</td><td>${(c.k / c.g).toFixed(1)} / ${(c.d / c.g).toFixed(1)} / ${(c.a / c.g).toFixed(1)}</td></tr>`).join('')}
      </tbody></table>` : `<p class="muted">${id ? (p && p.error ? esc(p.error) : 'Noch keine Ranked-Spiele erfasst.') : 'Ohne Riot-ID keine Daten.'}</p>`;
}
function altBlock(id, lan) {
  const p = acctStats(id);
  const q = (lbl, r, g) => `<span><small class="ql">${lbl}</small><span class="tier" style="--tc:${TIER_C[(r || {}).tier] || '#5c5b57'}">${esc(rankTxt(r))}</span>${lan && p ? ` <b class="gain ${g > 0 ? 'pos' : g < 0 ? 'neg' : ''}">${sign(g || 0)} LP</b>` : ''}</span>`;
  return `<section class="alt"><h3>Zweitaccount <span class="rid">${esc(id)} <a href="${opgg(id)}" target="_blank" rel="noopener">op.gg</a> <a href="${ugg(id)}" target="_blank" rel="noopener">u.gg</a></span></h3>
    <div class="alt-sum">${q('Solo/Duo', p && p.solo, p && p.gainSolo)}${q('Flex', p && p.flex, p && p.gainFlex)}${p && p.tot && p.tot.g ? `<span><small class="ql">Winrate</small><b>${pct(p.tot.w, p.tot.g)} %</b> · ${p.tot.g} Sp.</span><span><small class="ql">KDA</small><b>${kdaOf(p.tot.k, p.tot.d, p.tot.a)}</b></span>` : ''}</div>
    ${champTable(p, id)}</section>`;
}
function accountsDlg(n) {
  const main = riotOf(n), alts = altsOf(n);
  openDlg(`<form class="dlg-form" id="aForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="prof-top">${ava(n, 'ava lg')}<div><h2>${esc(n)}</h2><p class="muted">League-Accounts · Server ${REGION().toUpperCase()}</p></div></div>
    <label for="aMain">Hauptaccount</label><input id="aMain" maxlength="40" placeholder="Name#Tag" value="${esc(main)}" autocomplete="off">
    <label>Weitere Accounts</label>
    <ul class="alts">${alts.map((a, i) => `<li><span>${esc(a)}</span><a href="${opgg(a)}" target="_blank" rel="noopener">op.gg</a><button type="button" class="ico" data-rm="${i}" aria-label="Account entfernen">${ICON.x}</button></li>`).join('') || '<li class="muted">noch keine</li>'}</ul>
    <div class="row-add"><input id="aAlt" maxlength="40" placeholder="Zweitaccount#Tag" autocomplete="off"><button type="button" class="btn ghost" id="aAdd">${ICON.plus} Hinzufügen</button></div>
    <p class="err" id="aErr" role="alert"></p>
    <div class="dlg-actions">${isAdmin() && n !== S.me && pwOf(n) ? '<button type="button" class="btn danger" id="aPwReset">Passwort zurücksetzen</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  if ($('#aPwReset')) $('#aPwReset').onclick = () => confirmDlg('Passwort zurücksetzen?', `${esc(n)} kann sich danach ohne eigenes Passwort anmelden und ein neues festlegen.`, 'Zurücksetzen',
    async () => { const all = { ...(S.fun.pw || {}), [n]: null }; try { await S.store.setFun({ pw: { [n]: null } }); S.fun.pw = all; toast('Zurückgesetzt.'); closeDlg(); } catch { toast('Nicht gespeichert.', true); } }, () => accountsDlg(n));
  $('#dlgBody [data-close]').onclick = closeDlg;
  const ok = (id) => /^[^#]{3,16}#[^#]{2,5}$/.test(id);
  const norm = (x) => x.trim().replace(/\s*#\s*/, '#');
  const save = async (nm, na) => {
    await S.store.setFunLogged({ riot: { [n]: nm }, alts: { [n]: na } }, { who: S.me, action: 'riot', name: n, before: [main, ...alts].filter(Boolean).join(', '), after: [nm, ...na].filter(Boolean).join(', ') });
    S.fun.riot = { ...(S.fun.riot || {}), [n]: nm }; S.fun.alts = { ...(S.fun.alts || {}), [n]: na };
  };
  $('#aAdd').onclick = async () => {
    const a = norm($('#aAlt').value); if (!a) return;
    if (!ok(a)) { $('#aErr').textContent = 'Format: Name#Tag'; return; }
    if (a === main || alts.includes(a)) { $('#aErr').textContent = 'Den Account gibt es schon.'; return; }
    try { await save(main, [...alts, a]); accountsDlg(n); render(); } catch { $('#aErr').textContent = 'Konnte nicht speichern.'; }
  };
  $('#dlgBody .alts').onclick = async (e) => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    try { await save(main, alts.filter((_, i) => i !== +b.dataset.rm)); accountsDlg(n); render(); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#aForm').onsubmit = async (e) => {
    e.preventDefault();
    const m = norm($('#aMain').value);
    if (m && !ok(m)) { $('#aErr').textContent = 'Format: Name#Tag, z. B. Faker#KR1'; return; }
    try { await save(m, alts.filter((a) => a !== m)); closeDlg(); render(); toast('Gespeichert. Die Werte kommen mit dem nächsten Abgleich.'); }
    catch { $('#aErr').textContent = 'Konnte nicht speichern.'; }
  };
}
function riotForm(n) {
  const cur = riotOf(n);
  openDlg(`<form class="dlg-form" id="rForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Riot-ID von ${esc(n)}</h2>
    <p class="muted">So, wie sie im Client steht: Name und Tag, getrennt durch #. Server ist ${REGION().toUpperCase()}.</p>
    <label for="rId">Riot-ID</label><input id="rId" maxlength="40" placeholder="Name#EUW" value="${esc(cur)}" autocomplete="off">
    <p class="err" id="rErr" role="alert"></p>
    <div class="dlg-actions"><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#rForm').onsubmit = async (e) => {
    e.preventDefault();
    const id = $('#rId').value.trim().replace(/\s*#\s*/, '#');
    if (id && !/^[^#]{3,16}#[^#]{2,5}$/.test(id)) { $('#rErr').textContent = 'Format: Name#Tag, z. B. Faker#KR1'; return; }
    try { await S.store.setFunLogged({ riot: { [n]: id } }, { who: S.me, action: 'riot', name: n, before: cur, after: id }); S.fun.riot = { ...(S.fun.riot || {}), [n]: id }; closeDlg(); render(); toast('Gespeichert. Die Werte kommen mit dem nächsten Abgleich.'); }
    catch { $('#rErr').textContent = 'Konnte nicht speichern.'; }
  };
}

// ---------- Team-Generator ----------
const RANK_OPTS = [['', 'unbekannt'], ...TIERS.slice(0, 7).flatMap((t) => (['IV', 'II'].map((d) => [t + ' ' + d, TIER_DE[t] + ' ' + d]))), ['MASTER I', 'Meister+']];
// Rang für den Teamgenerator: gewählte Queue (Solo/Duo oder Flex), sonst die andere, sonst manuell
function scoreOf(n) {
  const p = playerStats(n), q = (S.team && S.team.q) || 'solo';
  const a = p && (q === 'flex' ? p.flex : p.solo), b = p && (q === 'flex' ? p.solo : p.flex);
  const r = rankVal(a) != null ? a : rankVal(b) != null ? b : null;
  if (r) return { v: rankVal(r), src: 'riot', txt: rankTxt(r) + (r === b ? (q === 'flex' ? ' (Solo)' : ' (Flex)') : '') };
  const m = S.fun.rank && S.fun.rank[n];
  if (m) { const [t, d] = m.split(' '); return { v: rankVal({ tier: t, rank: d, lp: 50 }), src: 'manual', txt: (RANK_OPTS.find((x) => x[0] === m) || [0, m])[1] }; }
  return { v: 1250, src: 'none', txt: 'unbekannt (zählt als Silber)' };
}
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function makeTeams(players, k, mode) {
  if (k === 1) return [shuffle(players).slice(0, 5)]; // ein Team: 5 aus der Auswahl losen
  const sizes = [...Array(k)].map((_, i) => Math.floor(players.length / k) + (i < players.length % k ? 1 : 0));
  const split = (arr) => { const t = []; let o = 0; sizes.forEach((s) => { t.push(arr.slice(o, o + s)); o += s; }); return t; };
  if (mode === 'random') return split(shuffle(players));
  const sc = Object.fromEntries(players.map((n) => [n, scoreOf(n).v]));
  const spread = (t) => { const s = t.map((x) => x.reduce((a, n) => a + sc[n], 0) / x.length); return Math.max(...s) - Math.min(...s); };
  const sols = [];
  for (let run = 0; run < 40; run++) {
    let t = split(shuffle(players));
    for (let it = 0; it < 400; it++) {
      const a = Math.floor(Math.random() * k), b = Math.floor(Math.random() * k); if (a === b) continue;
      const i = Math.floor(Math.random() * t[a].length), j = Math.floor(Math.random() * t[b].length);
      const before = spread(t); [t[a][i], t[b][j]] = [t[b][j], t[a][i]];
      if (spread(t) > before) [t[a][i], t[b][j]] = [t[b][j], t[a][i]];
    }
    sols.push([spread(t), t]);
  }
  const best = Math.min(...sols.map((s) => s[0]));
  const good = sols.filter((s) => s[0] <= best + 40);
  return good[Math.floor(Math.random() * good.length)][1];
}
function viewTeams(v) {
  const T = S.team || (S.team = { sel: NAMES.slice(0, 10), k: 2, mode: 'fair', q: 'solo', res: null });
  if (!T.q) T.q = 'solo';
  T.sel = T.sel.filter((n) => NAMES.includes(n));
  const saved = S.fun.teams;
  const teamHtml = (teams, mode) => `<div class="teams">${teams.map((t, i) => { const avg = Math.round(t.reduce((a, n) => a + scoreOf(n).v, 0) / t.length);
    return `<section class="team t${i % 4}"><h2>${['Blau', 'Rot', 'Grün', 'Lila'][i % 4]} <small>${mode === 'fair' ? 'Ø ' + valTxt(avg) : ''}</small></h2><ul>${t.map((n) => `<li>${ava(n, 'ava sm')}<b>${esc(n)}</b><small>${esc(scoreOf(n).txt)}</small></li>`).join('')}</ul></section>`; }).join('')}</div>`;
  v.innerHTML = `<section class="page-head"><h1>Teamgenerator</h1></section>
  <div class="panel tg">
    <div class="tg-row"><div class="seg">${[['fair', 'Fair nach Rang'], ['random', 'Komplett zufällig']].map(([k, t]) => `<button type="button" data-mode="${k}" class="${T.mode === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      ${T.mode === 'fair' ? `<div class="seg">${[['solo', 'Solo/Duo-Rang'], ['flex', 'Flex-Rang']].map(([k, t]) => `<button type="button" data-tq="${k}" class="${T.q === k ? 'on' : ''}">${t}</button>`).join('')}</div>` : ''}
      <label class="inl">Teams <select id="tK">${[1, 2, 3, 4].map((k) => `<option ${k === T.k ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
      <span class="muted small">${T.sel.length} ausgewählt${T.k === 1 ? (T.sel.length ? ' · 5 davon werden gelost' : '') : T.sel.length ? ' · ' + Math.floor(T.sel.length / T.k) + (T.sel.length % T.k ? '–' + Math.ceil(T.sel.length / T.k) : '') + ' pro Team' : ''}</span>
      <span class="sp"></span><button type="button" class="link" data-all>Alle</button><button type="button" class="link" data-none>Keiner</button></div>
    <div class="pick-names">${NAMES.map((n) => { const s = scoreOf(n); return `<button type="button" class="pn ${T.sel.includes(n) ? 'on' : ''}" data-p="${esc(n)}" aria-pressed="${T.sel.includes(n)}">${ava(n, 'ava xs')}${esc(n)}<small>${s.src === 'none' ? '?' : esc(s.txt.split(' · ')[0])}</small></button>`; }).join('')}</div>
    <details class="manual"><summary>Rang ohne Riot-Daten festlegen</summary>
      <div class="man-grid">${NAMES.map((n) => `<label>${esc(n)}<select data-rank="${esc(n)}">${RANK_OPTS.map(([k, t]) => `<option value="${k}" ${(S.fun.rank && S.fun.rank[n] || '') === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('')}</div></details>
    <div class="tg-go"><button type="button" class="btn gold" id="tGo" ${T.sel.length < T.k ? 'disabled' : ''}>${T.res ? 'Neu würfeln' : 'Teams bilden'}</button>
      ${T.res ? '<button type="button" class="btn ghost" id="tSave">Für alle speichern</button>' : ''}</div>
  </div>
  ${T.res ? teamHtml(T.res, T.mode) : ''}
  ${saved && saved.teams ? `<section class="saved"><h2>Zuletzt gespeichert <small>von ${esc(saved.by)} · ${ago(saved.at)} · ${saved.mode === 'fair' ? 'fair' : 'zufällig'}</small></h2>${teamHtml(saved.teams.map((t) => String(t).split('|')), saved.mode)}</section>` : ''}`;
  v.onclick = async (e) => {
    const m = e.target.closest('[data-mode]'); if (m) { T.mode = m.dataset.mode; T.res = null; return render(); }
    const tq = e.target.closest('[data-tq]'); if (tq) { T.q = tq.dataset.tq; T.res = null; return render(); }
    const p = e.target.closest('[data-p]'); if (p) { const n = p.dataset.p; T.sel = T.sel.includes(n) ? T.sel.filter((x) => x !== n) : [...T.sel, n]; T.res = null; return render(); }
    if (e.target.closest('[data-all]')) { T.sel = NAMES.slice(); T.res = null; return render(); }
    if (e.target.closest('[data-none]')) { T.sel = []; T.res = null; return render(); }
    if (e.target.closest('#tGo')) { T.res = makeTeams(T.sel, T.k, T.mode); return render(); }
    if (e.target.closest('#tSave')) {
      try { await S.store.setFunLogged({ teams: { at: Date.now(), by: S.me, mode: T.mode, teams: T.res.map((t) => t.join('|')) } }, { who: S.me, action: 'teams', mode: T.mode, teams: T.res.map((t) => t.join('|')) }); toast('Teams gespeichert.'); }
      catch { toast('Nicht gespeichert.', true); }
    }
  };
  $('#tK').onchange = (e) => { T.k = +e.target.value; T.res = null; render(); };
  v.querySelectorAll('[data-rank]').forEach((s) => (s.onchange = async () => {
    try { await S.store.setFunLogged({ rank: { [s.dataset.rank]: s.value } }); S.fun.rank = { ...(S.fun.rank || {}), [s.dataset.rank]: s.value }; } catch { toast('Nicht gespeichert.', true); }
  }));
}
const valTxt = (v) => { if (v >= 2800) return 'Meister+'; const t = Math.min(6, Math.floor(v / 400)); const d = Math.floor((v - t * 400) / 100); return TIER_DE[TIERS[t]] + ' ' + ['IV', 'III', 'II', 'I'][Math.min(3, d)]; };

function logItem2(l) {
  const b = l.before || {}, a = l.after || {};
  const it = (o) => `<b>„${esc(o.name)}“</b>${qtyLabel(o) ? ` <span class="muted">(${esc(qtyLabel(o))})</span>` : ''}`;
  let head = '', body = '', cls = 'edit';
  switch (l.action) {
    case 'shop-add': head = `hat ${it(a)} auf die Einkaufsliste gesetzt`; body = `<p class="muted">${esc(a.cat || '')}</p>`; cls = 'create'; break;
    case 'shop-edit': {
      head = `hat ${it(b)} auf der Einkaufsliste geändert`;
      const ch = [];
      if (b.name !== a.name) ch.push(`<li>Artikel: <s>${esc(b.name)}</s> → ${esc(a.name)}</li>`);
      if (qtyLabel(b) !== qtyLabel(a)) ch.push(`<li>Menge: <s>${esc(qtyLabel(b)) || 'leer'}</s> → ${esc(qtyLabel(a)) || 'leer'}</li>`);
      if (b.cat !== a.cat) ch.push(`<li>Kategorie: <s>${esc(b.cat)}</s> → ${esc(a.cat)}</li>`);
      body = `<ul class="diff">${ch.join('') || '<li>keine sichtbare Änderung</li>'}</ul>`; break;
    }
    case 'shop-del': head = `hat ${it(b)} von der Einkaufsliste gelöscht`; body = `<p class="muted">${esc(b.cat || '')}${b.by ? ' · eingetragen von ' + esc(b.by) : ''}${b.done ? ' · war schon gekauft' : ''}</p>`; cls = 'delete'; break;
    case 'shop-done': head = `hat ${it(a)} als gekauft abgehakt`; cls = 'create'; break;
    case 'shop-undone': head = `hat bei ${it(a)} den Haken entfernt`; break;
    case 'meal-add': head = `hat <b>„${esc(a.dish)}“</b> in den Kochplan eingetragen`; body = `<p class="muted">${mealWhen(a)}${a.cooks && a.cooks.length ? ' · kocht: ' + a.cooks.map(esc).join(', ') : ''}</p>`; cls = 'create'; break;
    case 'meal-edit': {
      head = `hat <b>„${esc(b.dish)}“</b> im Kochplan geändert`;
      const ch = [];
      if (b.dish !== a.dish) ch.push(`<li>Gericht: <s>${esc(b.dish)}</s> → ${esc(a.dish)}</li>`);
      if ((b.time || '') !== (a.time || '')) ch.push(`<li>Uhrzeit: <s>${esc(b.time) || 'leer'}</s> → ${esc(a.time) || 'leer'}</li>`);
      if ((b.cooks || []).join() !== (a.cooks || []).join()) ch.push(`<li>Köche: <s>${(b.cooks || []).map(esc).join(', ') || 'niemand'}</s> → ${(a.cooks || []).map(esc).join(', ') || 'niemand'}</li>`);
      if ((b.note || '') !== (a.note || '')) ch.push(`<li>Notiz: <s>${esc(b.note) || 'leer'}</s> → ${esc(a.note) || 'leer'}</li>`);
      body = `<p class="muted">${mealWhen(a)}</p><ul class="diff">${ch.join('') || '<li>keine sichtbare Änderung</li>'}</ul>`; break;
    }
    case 'meal-del': head = `hat <b>„${esc(b.dish)}“</b> aus dem Kochplan gelöscht`; body = `<p class="muted">War: ${mealWhen(b)}${b.cooks && b.cooks.length ? ' · kocht: ' + b.cooks.map(esc).join(', ') : ''}</p>`; cls = 'delete'; break;
    case 'gear-add': head = `hat <b>„${esc(a.name)}“</b> zur Technikliste hinzugefügt`; cls = 'create'; break;
    case 'gear-edit': head = `hat <b>„${esc(b.name)}“</b> auf der Technikliste geändert`; body = `<ul class="diff">${b.name !== a.name ? `<li>Gerät: <s>${esc(b.name)}</s> → ${esc(a.name)}</li>` : ''}${b.qty !== a.qty ? `<li>Anzahl: <s>${b.qty}</s> → ${a.qty}</li>` : ''}</ul>`; break;
    case 'gear-del': head = `hat <b>„${esc(b.name)}“</b> von der Technikliste gelöscht`; cls = 'delete'; break;
    case 'gear-bring': head = `bringt <b>„${esc(a.name)}“</b> mit`; cls = 'create'; break;
    case 'gear-unbring': head = `bringt <b>„${esc(a.name)}“</b> doch nicht mit`; break;
    case 'cash-add': head = a.kind === 'settle' ? `hat einen Ausgleich eingetragen: <b>${esc(a.payer)} → ${(a.for || []).map(esc).join(', ')}</b>, ${eur(a.amount)}` : `hat <b>„${esc(a.title)}“</b> über ${eur(a.amount)} in die Kasse eingetragen`; body = a.kind === 'settle' ? '' : `<p class="muted">bezahlt von ${esc(a.payer)} · für ${(a.for || []).length === NAMES.length ? 'alle' : (a.for || []).map(esc).join(', ')}</p>`; cls = 'create'; break;
    case 'cash-edit': {
      head = `hat <b>„${esc(b.title)}“</b> in der Kasse geändert`;
      const ch = [];
      if (b.title !== a.title) ch.push(`<li>Wofür: <s>${esc(b.title)}</s> → ${esc(a.title)}</li>`);
      if (b.amount !== a.amount) ch.push(`<li>Betrag: <s>${eur(b.amount)}</s> → ${eur(a.amount)}</li>`);
      if (b.payer !== a.payer) ch.push(`<li>Bezahlt von: <s>${esc(b.payer)}</s> → ${esc(a.payer)}</li>`);
      if ((b.for || []).join() !== (a.for || []).join()) { const rm = (b.for || []).filter((n) => !(a.for || []).includes(n)), ad = (a.for || []).filter((n) => !(b.for || []).includes(n)); ch.push(`<li>Für wen: ${ad.length ? '+ ' + ad.map(esc).join(', ') : ''} ${rm.length ? '− ' + rm.map(esc).join(', ') : ''}</li>`); }
      body = `<ul class="diff">${ch.join('') || '<li>keine sichtbare Änderung</li>'}</ul>`; break;
    }
    case 'cash-del': head = `hat <b>„${esc(b.title)}“</b> über ${eur(b.amount)} aus der Kasse gelöscht`; body = `<p class="muted">bezahlt von ${esc(b.payer)}</p>`; cls = 'delete'; break;
    case 'prop-add': head = `hat <b>${esc(l.name)}</b> als Mitfahrer vorgeschlagen`; cls = 'create'; break;
    case 'prop-vote': head = `hat über <b>${esc(l.name)}</b> abgestimmt`; break;
    case 'prop-del': head = `hat den Vorschlag <b>${esc(l.name)}</b> zurückgezogen`; cls = 'delete'; break;
    case 'person-add': head = `hat <b>${esc(l.name)}</b> zur Gruppe hinzugefügt`; cls = 'create'; break;
    case 'person-del': head = `hat <b>${esc(l.name)}</b> aus der Gruppe entfernt`; cls = 'delete'; break;
    case 'riot': head = `hat die Riot-ID von <b>${esc(l.name)}</b> ${l.before ? 'geändert' : 'eingetragen'}`; body = `<p class="muted">${l.before ? `<s>${esc(l.before)}</s> → ` : ''}${esc(l.after) || 'entfernt'}</p>`; break;
    case 'teams': head = `hat Teams gespeichert (${l.mode === 'fair' ? 'fair' : 'zufällig'})`; body = `<p class="muted">${(l.teams || []).map((t) => String(t).split('|').map(esc).join(', ')).join(' <b>vs.</b> ')}</p>`; cls = 'create'; break;
    case 'event-feature': head = `hat „${esc(l.text)}“ geschaltet`; break;
    case 'pr-round': case 'cards-round': case 'pic': case 'market': head = esc(l.text || l.action); cls = /gelöscht|entfernt|abgebrochen|verworfen/.test(l.text || '') ? 'delete' : 'edit'; break;
    default: head = esc(l.action);
  }
  return `<li class="li ${cls}">${ava(l.who, 'ava sm')}<div><p><b>${esc(l.who)}</b> ${head}</p>${body}<p class="ts" title="${fullTs(l.at)}">${ago(l.at)}</p></div></li>`;
}

// ---------- Technikliste ----------
const GEAR_DEFAULT = [['Kabeltrommel', 2], ['Mehrfachsteckdosen', 6], ['Langes LAN-Kabel (20 m+)', 2], ['LAN-Switch', 2], ['LAN-Kabel (kurz)', 15], ['Router / Access Point', 1], ['Verlängerungskabel', 4], ['Beamer', 1], ['Lautsprecher', 1], ['Ersatz-Headset', 1], ['Ersatz-Maus und -Tastatur', 1], ['Kabelbinder und Panzertape', 1]];
const gearSnap = (g) => ({ name: g.name, qty: g.qty || 1, who: g.who || [] });
let gearSeeding = false;
function viewGear(v) {
  if (!S.gear.length && S.gearLoaded && !gearSeeding && !S.fun.gearSeeded) {
    gearSeeding = true;
    S.store.setFunLogged({ gearSeeded: true }).then(() => Promise.all(GEAR_DEFAULT.map(([name, qty], i) => S.store.put('gear', null, { name, qty, who: [], by: S.me, at: Date.now() + i }, null, false)))).catch(() => {}).finally(() => { gearSeeding = false; });
  }
  const list = S.gear.slice().sort((a, b) => (a.at || 0) - (b.at || 0));
  const open = list.filter((g) => (g.who || []).length < (g.qty || 1)).length;
  v.innerHTML = `<section class="page-head"><h1>Technik</h1><p class="muted small">${list.length ? (open ? `${open} von ${list.length} noch offen` : 'Alles abgedeckt') : ''}</p></section>
  <form class="shop-add gear-add panel" id="gAdd">
    <input id="gName" placeholder="Gerät" maxlength="60" required autocomplete="off" aria-label="Gerät">
    <input id="gQty" type="number" min="1" max="50" value="1" aria-label="Anzahl">
    <button class="btn gold" type="submit">${ICON.plus}<span>Dazu</span></button>
  </form>
  <ul class="gear">${list.map(gearRow).join('')}</ul>`;
  $('#gAdd').onsubmit = async (e) => {
    e.preventDefault();
    const name = $('#gName').value.trim(); if (!name) return;
    const qty = Math.max(1, Math.min(50, +$('#gQty').value || 1));
    try { await S.store.put('gear', null, { name, qty, who: [], by: S.me, at: Date.now() }, { who: S.me, action: 'gear-add', after: { name, qty, who: [] } }, false); $('#gName').value = ''; $('#gQty').value = 1; $('#gName').focus(); }
    catch { toast('Nicht gespeichert.', true); }
  };
  v.onclick = async (e) => {
    const row = e.target.closest('[data-gear]'); if (!row) return;
    const g = S.gear.find((x) => x.id === row.dataset.gear); if (!g) return;
    try {
      if (e.target.closest('[data-bring]')) {
        const who = g.who || []; const nu = who.includes(S.me) ? who.filter((x) => x !== S.me) : [...who, S.me];
        await S.store.put('gear', g.id, { who: nu }, { who: S.me, action: who.includes(S.me) ? 'gear-unbring' : 'gear-bring', after: gearSnap({ ...g, who: nu }) });
      } else if (e.target.closest('[data-edit]')) gearForm(g);
    } catch { toast('Nicht gespeichert.', true); }
  };
}
function gearRow(g) {
  const who = g.who || [], need = g.qty || 1, ok = who.length >= need, mine = who.includes(S.me);
  return `<li class="gi ${ok ? 'ok' : ''}" data-gear="${esc(g.id)}">
    <div class="gi-main"><b>${esc(g.name)}</b><span class="cnt ${ok ? 'ok' : ''}">${who.length} / ${need}</span>
      <span class="gi-who">${who.map((n) => `<span class="ck">${ava(n, 'ava xs')}${esc(n)}</span>`).join('') || '<span class="muted">Noch niemand</span>'}</span></div>
    <div class="si-act"><button type="button" class="btn sm ${mine ? 'gold' : 'ghost'}" data-bring>${mine ? 'Bringe ich mit ✓' : 'Bringe ich mit'}</button>
      <button type="button" class="ico" data-edit aria-label="Bearbeiten"><svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button></div></li>`;
}
function gearForm(g) {
  openDlg(`<form class="dlg-form" id="geForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Gerät bearbeiten</h2>
    <label for="geName">Gerät</label><input id="geName" maxlength="60" required value="${esc(g.name)}">
    <label for="geQty">Anzahl gebraucht</label><input id="geQty" type="number" min="1" max="50" value="${esc(g.qty || 1)}">
    <div class="dlg-actions"><button type="button" class="btn danger" id="geDel">Löschen</button><span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#geForm').onsubmit = async (e) => {
    e.preventDefault();
    const nu = { name: $('#geName').value.trim(), qty: Math.max(1, Math.min(50, +$('#geQty').value || 1)) };
    if (!nu.name) return;
    try { await S.store.put('gear', g.id, nu, { who: S.me, action: 'gear-edit', before: gearSnap(g), after: gearSnap({ ...g, ...nu }) }); closeDlg(); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#geDel').onclick = () => confirmDlg('Gerät löschen?', `„${esc(g.name)}“ verschwindet von der Technikliste.`, 'Löschen',
    async () => { try { await S.store.del('gear', g.id, { who: S.me, action: 'gear-del', before: gearSnap(g) }); closeDlg(); } catch { toast('Nicht gelöscht.', true); } }, () => gearForm(g));
}

// ---------- Kasse ----------
const eur = (c) => (c / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const parseEur = (s) => { const n = Number(String(s).trim().replace(/\s|€/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : null; };
const cashSnap = (c) => ({ title: c.title, amount: c.amount, payer: c.payer, for: c.for || [], kind: c.kind || 'expense' });
function balances() {
  const bal = Object.fromEntries(NAMES.map((n) => [n, 0]));
  for (const c of S.cash) {
    const f = (c.for || []).filter(Boolean); if (!f.length || !c.amount) continue;
    bal[c.payer] = (bal[c.payer] || 0) + c.amount;
    if (Array.isArray(c.parts) && c.parts.length===f.length && c.parts.every(Number.isSafeInteger) && c.parts.reduce((a,b)=>a+b,0)===c.amount) {
      f.forEach((n,i)=>{bal[n]=(bal[n]||0)-c.parts[i]})
      continue
    }
    const share = Math.floor(c.amount / f.length); let rest = c.amount - share * f.length;
    f.forEach((n) => { bal[n] = (bal[n] || 0) - share - (rest-- > 0 ? 1 : 0); });
  }
  return bal;
}
function settle(bal) {
  const deb = Object.entries(bal).filter(([, v]) => v < 0).map(([n, v]) => [n, -v]).sort((a, b) => b[1] - a[1]);
  const cre = Object.entries(bal).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const out = []; let i = 0, j = 0;
  while (i < deb.length && j < cre.length) {
    const x = Math.min(deb[i][1], cre[j][1]);
    if (x > 0) out.push([deb[i][0], cre[j][0], x]);
    deb[i][1] -= x; cre[j][1] -= x;
    if (deb[i][1] <= 0) i++; if (cre[j][1] <= 0) j++;
  }
  return out;
}
function viewCash(v) {
  const list = S.cash.slice().sort((a, b) => (b.at || 0) - (a.at || 0));
  const total = list.filter((c) => c.kind !== 'settle').reduce((s, c) => s + (c.amount || 0), 0);
  const bal = balances(); const tr = fewerTransfers(bal,settle(bal));
  const rows = NAMES.map((n) => [n, bal[n] || 0]).filter(([n, b]) => b !== 0 || list.some((c) => c.payer === n)).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...rows.map(([, b]) => Math.abs(b)));
  v.innerHTML = `<section class="page-head"><h1>Kasse</h1>${list.length ? `<p class="muted small">Gesamt <b>${eur(total)}</b></p>` : ''}</section>
  <div class="cash-top"><button type="button" class="btn gold" id="cNew">${ICON.plus}<span>Ausgabe eintragen</span></button></div>
  ${list.length ? `<section class="two cash">
    <div class="panel"><h2>Wer zahlt wem</h2>${tr.length ? `<ul class="tr">${tr.map(([a, b, x]) => `<li>${ava(a, 'ava xs')}<b>${esc(a)}</b><span class="arr">→</span>${ava(b, 'ava xs')}<b>${esc(b)}</b><span class="amt">${eur(x)}</span><button type="button" class="btn ghost sm" data-paid="${esc(a)}|${esc(b)}|${x}">Bezahlt</button></li>`).join('')}</ul>` : `<p class="muted">${list.length ? 'Alles ausgeglichen.' : 'Noch keine Ausgaben.'}</p>`}</div>
    <div class="panel"><h2>Kontostand</h2>${rows.length ? `<ul class="bal">${rows.map(([n, b]) => `<li>${ava(n, 'ava xs')}<span class="n">${esc(n)}</span><span class="bbar"><i class="${b < 0 ? 'neg' : 'pos'}" style="width:${Math.abs(b) / max * 50}%"></i></span><b class="${b < 0 ? 'neg' : b > 0 ? 'pos' : ''}">${b > 0 ? '+' : ''}${eur(b)}</b></li>`).join('')}</ul>` : '<p class="muted">–</p>'}</div>
  </section>` : '<p class="muted">Noch keine Ausgaben.</p>'}
  ${list.length ? `<h2 class="sec-h">Einträge</h2><ul class="cash-list">${list.map(cashRow).join('')}</ul>` : ''}`;
  $('#cNew').onclick = () => cashForm(null);
  v.onclick = async (e) => {
    const p = e.target.closest('[data-paid]');
    if (p) {
      const [a, b, x] = p.dataset.paid.split('|');
      return confirmDlg('Als bezahlt eintragen?', `${esc(a)} hat ${esc(b)} ${eur(+x)} überwiesen.`, 'Eintragen', async () => {
        const c = { title: 'Ausgleich', amount: +x, payer: a, for: [b], kind: 'settle' };
        try { await S.store.put('cash', null, { ...c, by: S.me, at: Date.now() }, { who: S.me, action: 'cash-add', after: cashSnap(c) }, false); closeDlg(); toast('Eingetragen.'); } catch { toast('Nicht gespeichert.', true); }
      });
    }
    const r = e.target.closest('[data-cash]'); if (r) { const c = S.cash.find((x) => x.id === r.dataset.cash); if (c) cashForm(c); }
  };
}
function cashRow(c) {
  const f = c.for || []; const all = f.length === NAMES.length;
  const out = NAMES.filter((n) => !f.includes(n));
  return `<li><button type="button" class="ce ${c.kind === 'settle' ? 'settle' : ''}" data-cash="${esc(c.id)}">
    <span class="ce-amt">${eur(c.amount)}</span>
    <span class="ce-main"><b>${esc(c.title)}</b><span class="muted small">${ava(c.payer, 'ava xs')}${esc(c.payer)} ${c.kind === 'settle' ? 'an ' + f.map(esc).join(', ') : `hat bezahlt · für ${all ? 'alle' : f.length <= 4 ? f.map(esc).join(', ') : f.length + ' Leute'}${!all && out.length && out.length <= 4 ? ` (ohne ${out.map(esc).join(', ')})` : ''}`} · ${ago(c.at)}</span></span></button></li>`;
}
function cashForm(c) {
  const sel = new Set(c ? c.for || [] : NAMES);
  const settleKind = c && c.kind === 'settle';
  openDlg(`<form class="dlg-form" id="caForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${c ? (settleKind ? 'Ausgleich' : 'Ausgabe bearbeiten') : 'Ausgabe eintragen'}</h2>${c ? `<p class="muted small">Eingetragen von ${esc(c.by)} · ${ago(c.at)}</p>` : ''}
    <div class="grid3"><div style="grid-column:span 2"><label for="caTitle">Wofür?</label><input id="caTitle" maxlength="60" required value="${esc(c ? c.title : '')}"></div>
    <div><label for="caAmt">Betrag (€)</label><input id="caAmt" inputmode="decimal" required value="${c ? (c.amount / 100).toFixed(2).replace('.', ',') : ''}"></div></div>
    <label for="caPayer">Bezahlt von</label><select id="caPayer">${NAMES.map((n) => `<option ${n === (c ? c.payer : S.me) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
    <label>${settleKind ? 'An' : 'Für wen'} <span class="sel-tools"><button type="button" class="link sm" data-all>alle</button> <button type="button" class="link sm" data-none>keiner</button></span></label>
    <div class="pick-names">${NAMES.map((n) => `<button type="button" class="pn ${sel.has(n) ? 'on' : ''}" data-for="${esc(n)}" aria-pressed="${sel.has(n)}">${ava(n, 'ava xs')}${esc(n)}</button>`).join('')}</div>
    ${!settleKind && (S.ev.extra?.orga || c?.parts || c?.dkk) ? `<details class="lan"><summary>Abweichende Anteile</summary>
      <label>Aufteilung<select id="caHow"><option value="equal">Gleichmäßig</option><option value="weight">Gewichte</option><option value="fixed" ${c?.parts?'selected':''}>Teilbeträge in Euro</option></select></label>
      ${NAMES.map((n,i)=>`<label>${esc(n)}<input id="part${i}" inputmode="decimal" value="${c?.parts&&c.for.includes(n)?esc(c.parts[c.for.indexOf(n)]/100):''}"></label>`).join('')}
      <p>Nur ausgewählte Personen zählen. Bei Gewichten zum Beispiel 2 und 1 eingeben.</p></details>` : ''}
    <p class="muted small" id="caShare"></p><p class="err" id="caErr" role="alert"></p>
    <div class="dlg-actions">${c ? '<button type="button" class="btn danger" id="caDel">Löschen</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  const share = () => { if ($('#caHow') && $('#caHow').value!=='equal') {$('#caShare').textContent='Individuelle Anteile';return} const a = parseEur($('#caAmt').value); $('#caShare').textContent = a && sel.size ? `${sel.size} ${sel.size === 1 ? 'Person' : 'Personen'} · je ${eur(Math.round(a / sel.size))}` : ''; };
  const paint = () => { $('#dlgBody .pick-names').querySelectorAll('[data-for]').forEach((b) => { const on = sel.has(b.dataset.for); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); share(); };
  $('#caAmt').oninput = share; if($('#caHow'))$('#caHow').onchange=share; share();
  $('#dlgBody .pick-names').onclick = (e) => { const b = e.target.closest('[data-for]'); if (!b) return; const n = b.dataset.for; sel.has(n) ? sel.delete(n) : sel.add(n); paint(); };
  $('#dlgBody [data-all]').onclick = () => { NAMES.forEach((n) => sel.add(n)); paint(); };
  $('#dlgBody [data-none]').onclick = () => { sel.clear(); paint(); };
  $('#caForm').onsubmit = async (e) => {
    e.preventDefault();
    const amount = parseEur($('#caAmt').value);
    if (!amount) { $('#caErr').textContent = 'Bitte einen Betrag eingeben, z. B. 23,50'; return; }
    if (!sel.size) { $('#caErr').textContent = 'Mindestens eine Person auswählen.'; return; }
    const nu = { title: $('#caTitle').value.trim(), amount, payer: $('#caPayer').value, for: NAMES.filter((n) => sel.has(n)), kind: c ? c.kind || 'expense' : 'expense' };
    if ($('#caHow')) {
      const mode=$('#caHow').value
      try {nu.parts=mode==='equal'?null:splitCash(amount,nu.for.map(n=>parseEur($('#part'+NAMES.indexOf(n)).value)),mode==='fixed')}
      catch(err){$('#caErr').textContent=err.message;return}
    }
    if (!nu.title) return;
    try { await S.store.put('cash', c ? c.id : null, c ? nu : { ...nu, by: S.me, at: Date.now() }, { who: S.me, action: c ? 'cash-edit' : 'cash-add', before: c ? cashSnap(c) : null, after: cashSnap(nu) }, !!c); closeDlg(); toast('Gespeichert.'); }
    catch { toast('Nicht gespeichert.', true); }
  };
  if (c) $('#caDel').onclick = () => confirmDlg('Eintrag löschen?', `„${esc(c.title)}“ über ${eur(c.amount)} wird aus der Kasse entfernt.`, 'Löschen',
    async () => { try { await S.store.del('cash', c.id, { who: S.me, action: 'cash-del', before: cashSnap(c) }); closeDlg(); } catch { toast('Nicht gelöscht.', true); } }, () => cashForm(c));
}

// ---------- pYo-Score-Challenge (Rechenlogik in challenge.mjs, Einstellungen in config.js) ----------
const CHS = CH.settings(CFG.challenge);
// der LP-Verlauf auf der Rangliste zeigt während der Challenge nur deren Zeitraum
const COMP_START = CHS.start, COMP_END = CHS.end;
const compOn = () => { const n = Date.now(); return n >= COMP_START && !(S.stats && S.stats.phase === 'lan'); };
const chQ = () => (S.chQ === 'f' ? 'f' : 's');
const chState = () => { const n = Date.now(); return n < CHS.start ? 'pre' : n < CHS.end ? 'run' : 'done'; };
const chAt = (t) => { const b = CH.berlin(t); return b.mi ? `${p2(b.h)}:${p2(b.mi)}` : String(b.h); };
const chDate = (t, o) => new Date(t).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', ...(o || { day: 'numeric', month: 'numeric', year: 'numeric' }) });
const chPct = (w, g) => (g ? (Math.round(w / g * 1000) / 10).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %' : '–');
const chDec = (x, n = 1) => x.toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n });
const chSd = (x) => (Math.abs(x) < 0.005 ? '±0,00' : (x > 0 ? '+' : '−') + CH.fmtScore(Math.abs(x)));
let chMemo = { k: null, v: null };
function chPlayers() {
  const d = S.ch || {}, P = d.p || {}, main = d.main || {};
  const k = (d.updatedAt || 0) + '|' + NAMES.join(',') + '|' + JSON.stringify(S.fun.riot || {});
  if (chMemo.k === k) return chMemo.v;
  const v = NAMES.map((n) => { const rid = main[n] || riotOf(n), e = (rid && P[rid]) || {}; return rid ? { n, rid, list: CH.decode(e.m), cur: e.cur || null, peak: e.peak || {} } : null; }).filter(Boolean);
  chMemo = { k, v }; return v;
}
// aktueller Rang: aus der Challenge (nach dem Ende eingefroren), sonst aus dem normalen Abgleich
function chRank(p, q) {
  if (p && p.cur) return p.cur[q] || null;
  const a = p && S.stats && S.stats.accounts && S.stats.accounts[p.rid]; return a ? (q === 'f' ? a.flex : a.solo) : null;
}
const chTier = (r) => `<span class="tier" style="--tc:${TIER_C[(r || {}).tier] || '#5c5b57'}">${esc(rankTxt(r))}</span>`;
// Rangliste jetzt und zum Beginn des heutigen Tages (deutsche Zeit) für die Pfeile
function chStand(q) {
  const P = chPlayers(), now = Date.now(), st = CH.standings(P, q, CHS);
  const cut = Math.min(CH.berlinMidnight(now), CH.berlinMidnight(CHS.end - 1));
  const prev = now > CHS.start && cut > CHS.start ? CH.standings(P, q, CHS, cut) : null;
  const pm = {}; if (prev) for (const r of prev.rows) pm[r.n] = r;
  for (const r of st.rows) { r.prev = prev ? pm[r.n] || null : null; r.p = P.find((x) => x.n === r.n); }
  return st;
}
function chCdTxt() {
  const now = Date.now(), to = now < CHS.start ? CHS.start : now < CHS.end ? CHS.end : 0;
  if (!to) return 'beendet';
  const x = Math.max(0, Math.floor((to - now) / 1000));
  return `${Math.floor(x / 86400)}T ${p2(Math.floor(x / 3600) % 24)}:${p2(Math.floor(x / 60) % 60)}:${p2(x % 60)}`;
}
const chCd = () => `<span class="comp-cd" data-ccd>${chCdTxt()}</span>`;
setInterval(() => {
  const board = $('#view .challenge');
  if (board && board.dataset.phase !== chState() && !dlg().open) render(true);
  document.querySelectorAll('[data-ccd]').forEach(e => { e.textContent = chCdTxt(); });
}, 1000);
// Banner auf der Rangliste
function compBanner() {
  const state = chState(), lead = (q) => { const r = CH.standings(chPlayers(), q, CHS).ranked[0]; return `${CH.QUEUE_NAME[q]}: ${r ? `<b>${esc(r.n)}</b> ${CH.fmtScore(r.score)}` : '–'}`; };
  const sub = state === 'pre' ? `Start in ${chCd()} · ${chDate(CHS.start, { day: 'numeric', month: 'numeric' })} um ${chAt(CHS.start)} Uhr`
    : state === 'run' ? `Ende in ${chCd()} · ${lead('s')} · ${lead('f')}` : `${S.ch && S.ch.frozen ? 'Endstand' : 'Beendet'} · ${lead('s')} · ${lead('f')}`;
  return `<a class="comp-ban" href="#challenge"><span class="comp-ico">${ICON.trophy}</span><span class="comp-t"><b>pYo-Score-Challenge</b><small>${sub}</small></span><span class="comp-go">Zur Challenge ›</span></a>`;
}
const chMedal = (pl) => (pl === 1 ? ' g1' : pl === 2 ? ' g2' : pl === 3 ? ' g3' : '');
const chStreak = (s) => (s > 0 ? `<b class="pos">${s} S</b>` : s < 0 ? `<b class="neg">${-s} N</b>` : '<span class="muted">–</span>');
const chDots = (l) => `<span class="ch-dots" aria-label="Letzte ${l.length} Spiele: ${l.map((w) => (w ? 'S' : 'N')).join(' ')}">${l.map((w) => `<i class="${w ? 'w' : 'l'}"></i>`).join('')}</span>`;
function chDelta(r) {
  const p = r.prev;
  if (!p) return '<span class="ch-d muted">–</span>';
  if (r.q && !p.q) return '<span class="ch-d new" title="Seit heute qualifiziert">NEU</span>';
  const sd = r.score - p.score, sdt = r.g !== p.g ? `<small class="${sd > 0 ? 'pos' : sd < 0 ? 'neg' : ''}">${chSd(sd)}</small>` : '';
  if (r.q) { const d = p.place - r.place; return `<span class="ch-d ${d > 0 ? 'up' : d < 0 ? 'down' : ''}" title="Gestern Platz ${p.place}">${d > 0 ? '▲ ' + d : d < 0 ? '▼ ' + -d : '='}${sdt}</span>`; }
  return `<span class="ch-d" title="Spiele seit heute 0 Uhr">${r.g - p.g ? '+' + (r.g - p.g) + ' Sp.' : '<span class="muted">–</span>'}${sdt}</span>`;
}
// Das Podium auf „Heute“ und die vorläufige Tabelle nutzen dieselben Regeln.
// Die echten Qualifikationsgrenzen gelten weiterhin für Punkte, Dialog und Auszeichnungen.
function chPreview(players, q, state, st) {
  if (state !== 'run' || st.ranked.length || CHS.min <= 1) return [];
  return CH.standings(players, q, { ...CHS, min: 1 }).ranked;
}
const chArrow = '<svg class="ch-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const chMeter = r => `<span class="ch-meter" aria-hidden="true"><i style="width:${Math.min(100, 100 * r.g / Math.max(1, CHS.min))}%"></i></span>`;
function chPersonal(r, q, state) {
  if (!r || state === 'pre' || S.guest) return '';
  const gap = r.missing === 1 ? '1 Spiel' : `${r.missing} Spiele`;
  const title = r.q ? `Platz ${r.place}` : state === 'done' ? 'Nicht qualifiziert' : `Noch ${gap}`;
  const sub = r.q ? `${CH.fmtScore(r.score)} pYo Score · ${r.g} Spiele` : `${r.g} von ${CHS.min} Spielen zur Qualifikation`;
  return `<button type="button" class="ch-own" data-chp="${esc(r.n)}">
    <span class="ch-own-label">Dein Stand · ${CH.QUEUE_NAME[q]}</span>
    <strong>${title}</strong><span class="ch-own-sub">${sub}</span>
    ${r.q ? '' : chMeter(r)}${chArrow}
  </button>`;
}
function chRow(r, q, previewPlace) {
  const me = r.n === S.me, place = r.q ? r.place : previewPlace;
  const score = CH.fmtScore(r.score), rate = chPct(r.w, r.g);
  const recent = r.last10.map(w => w ? 'Sieg' : 'Niederlage').join(', ');
  return `<button type="button" class="ch-row${r.q ? chMedal(place) : ' open'}${me ? ' ch-me' : ''}" data-chp="${esc(r.n)}">
    ${place ? `<span class="ch-pl"><span class="vh">${r.q ? 'Platz' : 'Vorläufiger Platz'} </span>${place}</span>` : ''}
    <span class="ch-who">${ava(r.n)}<span class="ch-nm">
      <span class="ch-name"><b>${esc(r.n)}</b>${me ? '<em>Du</em>' : ''}</span>
      <small>${esc(rankTxt(chRank(r.p, q)))}</small>
    </span></span>
    <span class="ch-sc"><span class="vh">${r.q ? '' : 'vorläufiger '}pYo Score </span>${score}</span>
    <span class="ch-games">${r.g}${r.q ? '' : `<small> / ${CHS.min}</small>${chMeter(r)}`}<span class="vh"> Spiele</span></span>
    <span class="ch-record"><span class="pos">${r.w} S</span><span class="neg">${r.l} N</span></span>
    <span class="ch-wr"><span class="vh">Winrate </span>${rate}</span>
    <span class="ch-form" title="${recent}"><span class="vh">Letzte Spiele ${recent}</span>${leagueForm(r.last10)}</span>
    <span class="ch-change"><span class="vh">Seit gestern </span>${chDelta(r)}</span>
    ${chArrow}
  </button>`;
}
function chTable(rows, q, kind, preview = []) {
  if (!rows.length) return '';
  const open = kind === 'open', ranked = kind === 'ranked', done = chState() === 'done';
  const heading = ranked ? 'Rangliste' : open ? (done ? 'Nicht qualifiziert' : 'In der Qualifikation') : 'Vorläufige Rangliste';
  const note = ranked ? '' : open ? (done ? `Weniger als ${CHS.min} Spiele` : `Vorläufige Scores · ab ${CHS.min} Spielen in der Rangliste`)
    : `Ab ${CHS.min} Spielen zählt dein Score für die Rangliste.`;
  return `<section class="ch-board${open ? ' ch-open' : ''}" aria-label="${heading}">
    <div class="ch-title"><h2>${heading}</h2>${note ? `<span>${note}</span>` : ''}</div>
    <div class="ch-head" aria-hidden="true">
      ${open ? '' : '<span>#</span>'}<span class="ch-who">Spieler</span><span class="ch-sc">pYo Score</span>
      <span class="ch-games">Spiele</span><span class="ch-record">Siege / Niederlagen</span>
      <span class="ch-wr">Winrate</span><span class="ch-form">Letzte 10</span><span class="ch-change">Seit gestern</span>
    </div>
    ${rows.map((r, i) => chRow(r, q, preview[i]?.place)).join('')}
  </section>`;
}

function chHow() {
  const examples = [[50,31],[100,60],[200,116]];
  return `<div class="dlg-form ch-how"><button type="button" class="x" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Regeln &amp; Score</h2>
    <h3>Wann zählt mein Score?</h3>
    <p>Ab <b>${CHS.min} Spielen</b> bist du qualifiziert. Solo/Duo und Flex werden getrennt gewertet. Bis zur ersten Qualifikation zeigt die Tabelle die vorläufige Reihenfolge. Danach stehen alle übrigen Spieler nach Anzahl ihrer Spiele unter der Rangliste.</p>
    <h3>Wie wird gerechnet?</h3>
    <p>Dein pYo Score ist eine gewichtete Winrate. Du startest rechnerisch mit ${CHS.vw} Siegen und ${CHS.vg - CHS.vw} Niederlagen. Je mehr du spielst, desto stärker zählt deine tatsächliche Winrate. Dein Rang und deine LP haben keinen Einfluss.</p>
    <p class="ch-formula">pYo Score = (Siege + ${CHS.vw}) ÷ (Spiele + ${CHS.vg}) × 100</p>
    <table class="ct ch-ex"><caption>Beispiele</caption><thead><tr><th>Spiele</th><th>Siege</th><th>Winrate</th><th>Score</th></tr></thead><tbody>
      ${examples.map(([g, w]) => `<tr><td>${g}</td><td>${w}</td><td>${chPct(w,g)}</td><td><b>${CH.fmtScore(CH.score(w,g,CHS))}</b></td></tr>`).join('')}</tbody></table>
    <p>Bei gleichem ungerundetem Score liegt vorn, wer mehr Spiele hat. Sind auch die gleich, teilt ihr euch den Platz.</p>
    <h3>Welche Spiele zählen?</h3>
    <ul class="ch-rules">
      <li>Ranked-Spiele auf deinem Hauptaccount ab ${chDate(CHS.start)} um ${chAt(CHS.start)} Uhr. Das letzte Spiel muss am ${chDate(CHS.end)} vor ${chAt(CHS.end)} Uhr beginnen. Es darf später enden.</li>
      <li>Remakes, Normals, ARAM, Arena, Custom- und Botspiele zählen nicht. Eine frühe Aufgabe zählt als Niederlage.</li>
      <li>Nach Ablauf werden ausstehende Spiele nachgetragen. Danach steht die Rangliste fest.</li>
    </ul>
    <p class="ch-quote">Möge derjenige gewinnen, der seine vier zufälligen Mitspieler am besten kompensieren kann.</p>
  </div>`;
}

function chAwardVal(a) {
  if (a.v == null) return '';
  if (a.fmt === 'score') return CH.fmtScore(a.v) + ' Punkte';
  if (a.fmt === 'rank') return rankTxt(a.extra);
  if (a.fmt === 'games') return a.v + (a.v === 1 ? ' Spiel' : ' Spiele');
  if (a.fmt === 'wins') return a.v + ' Siege in Folge';
  if (a.fmt === 'losses') return a.v + ' Niederlagen in Folge';
  if (a.fmt === 'avg') return chDec(a.v) + ' pro Spiel';
  if (a.fmt === 'kda') return chDec(a.v, 2) + ' KDA';
  if (a.fmt === 'share') return Math.round(a.v * 100) + ' % ' + champName(a.extra);
  return String(a.v);
}
function chHof(st, q) {
  const peaks = Object.fromEntries(chPlayers().map((p) => [p.n, p.peak && p.peak[q]]));
  const allAwards=CH.awards(st,peaks,CHS)
  const list=['chosen','elo','grind','unstop','kda','gepaeck','hard','otp','social'].map(id=>allAwards.find(a=>a.id===id)).filter(Boolean).map(a=>a.id==='chosen'?{...a,t:'Höchster pYo-Score',d:'Beste gewichtete Winrate'}:a);
  return `<details class="frame ch-hof"${S.chHof ? ' open' : ''}><summary><h2>Hall of Fame &amp; Shame <small>${list.filter(a => a.who.length).length} von ${list.length} vergeben</small></h2></summary>
    <div class="ch-hof-g">${list.map((a) => `<div class="ch-aw${a.who.length ? '' : ' none'}"><span class="ch-aw-e" aria-hidden="true">${a.e}</span><div><b>${esc(a.t)}</b><small>${esc(a.d)}</small>
      ${a.who.length ? `<span class="ch-aw-w">${a.who.map((n) => `<span class="st-n">${ava(n, 'ava xs')}${esc(n)}</span>`).join('')}</span><span class="ch-aw-v">${esc(chAwardVal(a))}</span>` : '<span class="ch-aw-v muted">noch offen</span>'}</div></div>`).join('')}</div>
    <p class="muted small">Leistungswerte (KDA, Assists, Champion-Anteil, Hardstuck) erst ab ${CHS.min} Spielen. Der Elo-König zählt den höchsten Rang, den der Abgleich während der Challenge gesehen hat. Kein Einfluss auf die Wertung.</p></details>`;
}
function leagueNumbers(cards) {
  return `<div class="ar league-numbers"><dl class="ar-kpis">${cards.map(([label,value,note])=>
    `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd><small>${esc(note)}</small></div>`
  ).join('')}</dl></div>`
}
function leagueForm(seq) {
  const games=seq.slice(-10)
  return `<span class="league-form" aria-label="Letzte ${games.length} Spiele, neuestes rechts">${games.map(w=>`<i class="${w?'win':'loss'}" title="${w?'Sieg':'Niederlage'}">${w?'S':'N'}</i>`).join('')}</span>`
}
function viewChallenge(v) {
  const q = chQ(), st = chStand(q), state = chState(), d = S.ch || {};
  const players = chPlayers(), preview = chPreview(players, q, state, st);
  const byName = new Map(st.rows.map(r => [r.n, r]));
  const playing = st.open.filter(r => r.g), waiting = st.open.filter(r => !r.g);
  const mine = byName.get(S.me);
  const active = st.rows.filter(r=>r.g>0);
  const games = new Set(players.flatMap(p=>p.list.filter(m=>m.q===q&&m.t>=CHS.start&&m.t<CHS.end).map(m=>m.id)));
  const champions = new Set(active.flatMap(r=>r.champs.map(c=>c.c).filter(Boolean)));
  const leaders = st.ranked.length ? st.ranked : preview;
  const leader = leaders[0];
  const shared = leaders.filter(r=>r.place===1);
  const metrics = active.length ? leagueNumbers([
    ['Spiele',games.size.toLocaleString('de-DE'),active.length+' aktive Spieler'],
    [st.ranked.length?'Bester pYo Score':'Vorläufiger Bestwert',leader?CH.fmtScore(leader.score):'–',shared.length>1?shared.length+' Spieler gleichauf':leader?.n||'Noch offen'],
    ['Champions',champions.size,CH.QUEUE_NAME[q]],
    ['Qualifiziert',st.ranked.length+' / '+st.rows.length,'Ab '+CHS.min+' Spielen']
  ]) : '';
  const date = t => chDate(t, {day:'2-digit', month:'2-digit', year:'numeric'});
  const dates = chAt(CHS.start) === chAt(CHS.end)
    ? `${date(CHS.start)} – ${date(CHS.end)} · jeweils ${chAt(CHS.end)} Uhr`
    : `${date(CHS.start)}, ${chAt(CHS.start)} Uhr – ${date(CHS.end)}, ${chAt(CHS.end)} Uhr`;
  const time = state === 'done' ? (d.frozen ? 'Endstand' : 'Beendet · Abgleich läuft')
    : `${state === 'pre' ? 'Start in' : 'Noch'} ${chCd()}`;
  const updated = d.updatedAt ? `<span class="ch-sync">Stand ${chDate(d.updatedAt, { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' })} Uhr</span>` : '';
  const empty = !S.ch ? 'Die Wertung wird geladen …' : state === 'pre' ? 'Die Rangliste öffnet zum Start der Challenge.'
    : !st.rows.length ? 'Für die Challenge sind noch keine Hauptaccounts erfasst.'
    : state === 'done' ? 'In dieser Wertung gab es keine Spiele.' : `Noch keine Spiele in ${CH.QUEUE_NAME[q]}.`;
  const board = preview.length
    ? chTable(preview.map(r => byName.get(r.n)), q, 'preview', preview)
    : chTable(st.ranked, q, 'ranked') + chTable(playing, q, 'open');
  v.innerHTML = `<div class="challenge" data-phase="${state}">
    <header class="ch-banner">
      <div class="ch-intro">
        <h1><i>pYo</i> Challenge</h1>
        <p>${dates}</p>
        <div class="ch-actions"><span class="ch-time">${ICON.clock}${time}</span>
          <button type="button" class="ch-help" data-chinfo aria-haspopup="dialog">Regeln &amp; Score</button>
        </div>
      </div>
      ${chPersonal(mine, q, state)}
    </header>
    <div class="ch-tools">
      <div class="ch-q" role="group" aria-label="Wertung">${['s','f'].map(k => `<button type="button" data-chq="${k}" aria-pressed="${q === k}" class="${q === k ? 'on' : ''}">${CH.QUEUE_NAME[k]}</button>`).join('')}</div>
      <a class="league-jump" href="#statistik/ch/${q==='s'?'solo':'flex'}">Statistik ${chArrow}</a>
      ${updated}
    </div>
    ${metrics}
    ${board || `<p class="ch-empty" role="status">${ICON.trophy}${empty}</p>`}
    ${waiting.length ? `<details class="ch-wait"${S.chWait ? ' open' : ''}><summary>Noch ohne Spiel <span>${waiting.length}</span></summary>
      <div>${waiting.map(r => `<button type="button" data-chp="${esc(r.n)}">${ava(r.n,'ava sm')}${esc(r.n)}${chArrow}</button>`).join('')}</div></details>` : ''}
    ${chHof(st, q)}
  </div>`;
  const wait = v.querySelector('.ch-wait');
  if (wait) wait.ontoggle = () => { if (wait.isConnected) S.chWait = wait.open; };
  v.querySelector('.ch-hof').ontoggle = e => { if (e.target.isConnected) S.chHof = e.target.open; };
  v.onclick = e => {
    const b = e.target.closest('[data-chq]');
    if (b) {
      if (q !== b.dataset.chq) {
        S.chQ = b.dataset.chq;
        render(true);
        v.querySelector('.ch-q .on').focus({preventScroll:true});
      }
      return;
    }
    if (e.target.closest('[data-chinfo]')) {
      openDlg(chHow());
      $('#dlgBody [data-close]').onclick = closeDlg;
      return;
    }
    const r = e.target.closest('[data-chp]');
    if (r) { S.chDq = q; chDlg(r.dataset.chp); }
  };
}

// Score-Verlauf als Liniendiagramm (x = Spiele, y = Score), mit Zeiger-Anzeige
function chChart(r, leader) {
  const pts = [[CHS.start, 0, CH.score(0, 0, CHS)], ...r.series];
  const W = 560, H = 220, L = 40, R = 12, T = 14, B = 28;
  const ys = pts.map((p) => p[2]).concat(leader ? [leader.score] : []);
  let y0 = Math.min(48, ...ys), y1 = Math.max(52, ...ys); const pad = (y1 - y0) * 0.12; y0 = Math.floor(y0 - pad); y1 = Math.ceil(y1 + pad);
  const maxX = Math.max(CHS.min, r.g), X = (x) => L + x / maxX * (W - L - R), Y = (y) => T + (y1 - y) / (y1 - y0) * (H - T - B);
  const step = niceStep(y1 - y0, 4); let grid = '';
  for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) grid += `<line x1="${L}" x2="${W - R}" y1="${Y(y)}" y2="${Y(y)}"${y === 50 ? ' class="zero"' : ''}/><text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`;
  const xs = Math.max(1, niceStep(maxX, 5)); for (let x = 0; x <= maxX; x += xs) grid += `<text x="${X(x)}" y="${H - 8}" text-anchor="middle">${x}</text>`;
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[1]).toFixed(1)} ${Y(p[2]).toFixed(1)}`).join('');
  return `<svg class="ch-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Entwicklung des pYo Scores über die Spiele">
    <g class="grid">${grid}</g>
    <line class="ch-min" x1="${X(CHS.min)}" x2="${X(CHS.min)}" y1="${T}" y2="${H - B}"/><text class="ch-min-t" x="${X(CHS.min) - 4}" y="${T + 10}" text-anchor="end">Quali</text>
    ${leader && leader.n !== r.n ? `<line class="ch-lead" x1="${L}" x2="${W - R}" y1="${Y(leader.score)}" y2="${Y(leader.score)}"/><text class="ch-lead-t" x="${W - R}" y="${Y(leader.score) - 4}" text-anchor="end">Platz 1: ${esc(leader.n)} ${CH.fmtScore(leader.score)}</text>` : ''}
    <path class="ch-line" d="${line}"/>
    ${r.g ? `<circle class="ch-end" cx="${X(r.g)}" cy="${Y(r.score)}" r="4"/>` : ''}
    <g class="ch-tip"><line y1="${T}" y2="${H - B}"/><circle r="5"/><rect rx="2" height="34"/><text class="a"></text><text class="b"></text></g>
  </svg>`;
}
function bindChChart(svg, r) {
  if (!svg || !r.g) return;
  const pts = [[CHS.start, 0, CH.score(0, 0, CHS), null], ...r.series], vb = svg.viewBox.baseVal, L = 40, R = 12, maxX = Math.max(CHS.min, r.g);
  const tip = svg.querySelector('.ch-tip'), path = svg.querySelector('.ch-line').getAttribute('d').slice(1).split('L').map((s) => s.split(' ').map(Number));
  const show = (ev) => {
    const b = svg.getBoundingClientRect(), x = (ev.clientX - b.left) / b.width * vb.width;
    const g = Math.max(0, Math.min(r.g, Math.round((x - L) / (vb.width - L - R) * maxX))), i = Math.min(pts.length - 1, g), [px, py] = path[i], p = pts[i];
    tip.classList.add('on'); tip.querySelector('line').setAttribute('x1', px); tip.querySelector('line').setAttribute('x2', px);
    const c = tip.querySelector('circle'); c.setAttribute('cx', px); c.setAttribute('cy', py);
    const a = tip.querySelector('.a'), bt = tip.querySelector('.b');
    a.textContent = i ? `Spiel ${p[1]} · ${p[3] ? 'Sieg' : 'Niederlage'}` : 'Start'; bt.textContent = `${CH.fmtScore(p[2])}${i ? ' · ' + chDate(p[0], { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}`;
    const w = Math.max(a.getComputedTextLength(), bt.getComputedTextLength()) + 14, rx = px + w + 10 > vb.width - R ? px - w - 8 : px + 8, ry = Math.max(4, Math.min(py - 40, vb.height - 70));
    const rc = tip.querySelector('rect'); rc.setAttribute('x', rx); rc.setAttribute('y', ry); rc.setAttribute('width', w);
    a.setAttribute('x', rx + 7); a.setAttribute('y', ry + 14); bt.setAttribute('x', rx + 7); bt.setAttribute('y', ry + 28);
  };
  svg.addEventListener('pointermove', show); svg.addEventListener('pointerdown', show);
  svg.addEventListener('pointerleave', () => { tip.classList.remove('on'); });
}
function chDlg(n) {
  const q = S.chDq || chQ(), st = chStand(q), r = st.rows.find((x) => x.n === n); if (!r) return;
  const leader = st.ranked[0] || null, second = st.ranked.find((x) => x.n !== n) || null;
  let need;
  if (leader && r.place === 1) {
    const k = CH.lossesToLose(r, second, CHS), tie = st.ranked.filter((x) => x.place === 1).length > 1;
    need = tie ? 'Du teilst dir Platz 1. Ein Sieg mehr und du bist allein vorn.' : `Du bist auf Platz 1. ${k == null ? 'Niemand ist hinter dir qualifiziert.' : k <= 1 ? 'Schon eine Niederlage kann dich Platz 1 kosten.' : `Du kannst dir ${k - 1} Niederlage${k - 1 === 1 ? '' : 'n'} in Folge leisten, bevor ${esc(second.n)} vorbeizieht.`}`;
  } else {
    const k = CH.winsNeeded(r, leader, CHS);
    need = !leader ? (r.q ? 'Noch ist niemand außer dir qualifiziert.' : `Noch ist niemand qualifiziert. ${r.missing === 1 ? 'Dir fehlt 1 Spiel' : `Dir fehlen ${r.missing} Spiele`} zur Qualifikation.`)
      : k == null ? 'Rechnerisch nicht erreichbar.' : `<b class="ch-need">${k === 1 ? "1 Sieg" : `${k} Siege in Folge`}</b> bräuchtest du, um ${esc(leader.n)} (${CH.fmtScore(leader.score)}) zu überholen${!r.q ? `, die ${r.missing} fehlenden Spiele zur Qualifikation eingerechnet` : ''}. Danach hättest du ${CH.fmtScore(CH.score(r.w + k, r.g + k, CHS))} Punkte.`;
  }
  const tile = (b, s, cls = '') => `<div class="ch-t ${cls}"><b>${b}</b><small>${s}</small></div>`;
  openDlg(`<div class="dlg-form ch-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${ava(n, 'ava sm')} ${esc(n)}</h2>
    <div class="ch-dlg-top">${chTier(chRank(r.p, q))}<div class="seg">${[['s', 'Solo/Duo'], ['f', 'Flex']].map(([k, t]) => `<button type="button" data-dq="${k}" class="${q === k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
    <div class="ch-tiles">
      ${tile(r.q ? r.place + '.' : `${r.g}/${CHS.min}`, r.q ? 'Platz' : 'noch nicht qualifiziert', r.q ? chMedal(r.place) : '')}
      ${tile(r.g ? CH.fmtScore(r.score) : '–', r.q ? 'pYo Score' : 'pYo Score (vorläufig)', 'sc')}
      ${tile(chPct(r.w, r.g), 'Winrate')}
      ${tile(`${r.g}<small> · ${r.w} S · ${r.l} N</small>`, 'Spiele')}
      ${tile(r.best != null ? CH.fmtScore(r.best) : '–', 'bester Score seit Quali')}
      ${tile(r.g ? chDec(r.kda, 2) : '–', r.g ? `KDA · Ø ${chDec(r.k / r.g)} / ${chDec(r.d / r.g)} / ${chDec(r.a / r.g)}` : 'KDA')}
      ${tile(chStreak(r.streak), 'aktuelle Serie')}
      ${tile(`<span class="pos">${r.maxW}</span> / <span class="neg">${r.maxL}</span>`, 'längste Sieges- / Niederlagenserie')}
    </div>
    ${r.g ? `<div class="ch-breakdown"><span>Letzte ${r.last10.length} ${r.last10.length === 1 ? 'Partie' : 'Partien'} ${chDots(r.last10)}</span><span>Seit gestern ${chDelta(r)}</span></div>` : ''}
    ${chState() === 'run' ? `<div class="ch-need-box"><h3>${r.place === 1 ? 'Platz 1 verteidigen' : 'Was brauche ich für Platz 1?'}</h3><p>${need}</p>${leader && r.place !== 1 ? '<p class="muted small">Die Rechnung setzt voraus, dass der Erste nicht weiterspielt.</p>' : ''}</div>` : ''}
    <h3>Score-Verlauf</h3>${r.g ? chChart(r, leader) : '<p class="muted small">Noch keine Spiele in dieser Queue.</p>'}
    ${r.champs.length ? `<h3>Meistgespielte Champions</h3><table class="ct"><thead><tr><th>Champion</th><th>Spiele</th><th>Winrate</th><th>KDA</th></tr></thead><tbody>
      ${r.champs.slice(0, 8).map((c) => `<tr><td>${champIcon(c.c, 'ci sm')} ${esc(champName(c.c))}</td><td>${c.g}</td><td><span class="wr" style="--w:${pct(c.w, c.g)}%">${chPct(c.w, c.g)}</span></td><td>${kdaOf(c.k, c.d, c.a)}</td></tr>`).join('')}</tbody></table>` : ''}
    ${r.recent.length ? `<h3>Letzte ${r.recent.length} Spiele</h3><ul class="ch-recent">${r.recent.map((m) => `<li class="${m.w ? 'w' : 'l'}"><b>${m.w ? 'S' : 'N'}</b>${champIcon(m.c, 'ci sm')}<span>${esc(champName(m.c))}</span><span class="kda">${m.k} / ${m.d} / ${m.a}</span><small>${chDate(m.t, { weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })}</small></li>`).join('')}</ul>` : ''}
  </div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#dlgBody .ch-dlg-top .seg').onclick = (e) => { const b = e.target.closest('[data-dq]'); if (b) { S.chDq = b.dataset.dq; chDlg(n); } };
  bindChChart($('#dlgBody .ch-chart'), r);
}

// ---------- Community-Grundlage: Event, Funktionsschalter, Profile ----------
// Vertrauensmodell (von Nicolas so gewählt): wie der Rest der Seite prüft die Seite selbst, wer was darf.
// Firestore kennt nur das Gruppenpasswort, nicht die einzelne Person.
S.ev = EV.eventCfg(null); S.prof = {};
const isAdmin = () => S.me === ADMIN && !S.guest && !S.normalView;
let idMemo = { k: '', v: null };
const ids = () => { const k = NAMES.join('|'); if (idMemo.k !== k) idMemo = { k, v: EV.idMap(NAMES) }; return idMemo.v; };
const idOf = (n) => ids().byName[n];
const nameOf = (id) => ids().byId[id];
const profOf = (n) => EV.cleanProfile(S.prof[idOf(n)]);
// Bereich offen: Schalter, „alle sichtbar“ oder eine geplante Runde ist gestartet/ausgewertet
const featOn = (id) => id==="h2h" ? !S.guest : !!(S.ev.features[id] || roadOpen(S.ev,id) || S.ev.allOpen || (id === 'power' && liveRound('pr')) || (id === 'cards' && liveRound('cards')));
const featVisible = (id) => featOn(id) || isAdmin();
const featPreview = (id) => !featOn(id) && isAdmin();
const previewBar = (id) => featPreview(id) ? `<p class="cm-prev">${ICON.lock} Admin-Vorschau · Für die Gruppe gesperrt <a href="#admin">Verwalten</a></p>` : '';
const roleChip = (id, cls = '') => (id ? `<span class="role-chip ${cls}">${esc(EV.roleName(id))}</span>` : '');
function lockedView(v, id) {
  const f = EV.FEATURES.find((x) => x.id === id);
  v.innerHTML = `<section class="page-head"><h1>${esc(f.t)}</h1></section>
    <section class="frame cm-locked"><span class="cm-lock">${ICON.lock}</span><h2>Noch gesperrt</h2><p>${esc(f.d)}</p><p class="muted small"><a href="#community">Zurück zur Community</a></p></section>`;
}
function viewCommunity(v) {
  const tiles = EV.FEATURES.filter(f=>['cards','power'].includes(f.id)).map((f) => {
    const on = featOn(f.id), see = featVisible(f.id);
    return `<${see ? `a href="#${f.route}"` : 'div'} class="frame cm-tile${on ? '' : ' off'}"><span class="cm-st">${on ? 'Offen' : isAdmin() ? 'Vorschau' : 'Gesperrt'}</span><h2>${esc(f.t)}</h2><p>${esc(f.d)}</p>${see ? '<span class="cm-go">Öffnen ›</span>' : ''}</${see ? 'a' : 'div'}>`;
  }).join('');
  v.innerHTML = `<section class="page-head"><h1>Community</h1></section>
    <div class="cm-grid">${tiles}</div>
    <section class="frame cm-me"><h2>Dein Spielerprofil</h2>
      ${profSummary(S.me)}<button type="button" class="btn ghost sm" id="cmProf">Profil bearbeiten</button>${isAdmin() ? ' <a class="btn ghost sm" href="#admin">Admin-Einstellungen</a>' : ''}</section>`;
  $('#cmProf').onclick = () => playerProfileDlg(S.me);
}
function profSummary(n) {
  const p = profOf(n);
  return `<div class="cm-ps">${ava(n, 'ava')}<div><b>${esc(n)}</b>${p.flag ? ` <span class="flag">${p.flag}</span>` : ''}${p.nick ? ` <i class="muted">„${esc(p.nick)}“</i>` : ''}
    <div class="cm-roles">${p.main ? roleChip(p.main, 'main') : '<span class="muted small">Keine Hauptrolle</span>'}${roleChip(p.second)}${p.fill ? '<span class="role-chip">Fill</span>' : ''}</div></div></div>`;
}
function playerProfileDlg(n) {
  if (n !== S.me && !isAdmin()) return;
  const p = profOf(n);
  const opt = (sel, none) => `<option value="">${none}</option>` + EV.ROLES.map((r) => `<option value="${r.id}"${sel === r.id ? ' selected' : ''}>${esc(r.t)}</option>`).join('');
  const box = (name, list) => EV.ROLES.map((r) => `<label class="chk"><input type="checkbox" name="${name}" value="${r.id}"${list.includes(r.id) ? ' checked' : ''}> ${esc(r.t)}</label>`).join('');
  openDlg(`<form class="dlg-form" id="ppForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Spielerprofil · ${esc(n)}</h2>
    <div class="row2"><div><label for="ppMain">Hauptrolle</label><select id="ppMain">${opt(p.main, '– keine –')}</select></div>
      <div><label for="ppSec">Nebenrolle</label><select id="ppSec">${opt(p.second, '– keine –')}</select></div></div>
    <label class="chk"><input type="checkbox" id="ppFill"${p.fill ? ' checked' : ''}> Ich spiele auch Fill</label>
    <label>Weitere Rollen, die gehen</label><div class="chks">${box('also', p.also)}</div>
    <label>Rollen, die ich auf keinen Fall spiele</label><div class="chks">${box('no', p.no)}</div>
    <div class="row2"><div><label for="ppFlag">Flagge <span class="opt">optional</span></label><select id="ppFlag"><option value="">– keine –</option>${EV.FLAGS.map((f) => `<option${p.flag === f ? ' selected' : ''}>${f}</option>`).join('')}</select></div>
      <div><label for="ppNick">Spitzname <span class="opt">optional, max. 24 Zeichen</span></label><input id="ppNick" maxlength="24" value="${esc(p.nick)}" autocomplete="off"></div></div>
    <label class="chk"><input type="checkbox" id="ppFun"${p.hideFun ? ' checked' : ''}> Fun-Werte auf meiner Karte ausblenden</label>
    <p class="err" id="ppErr"></p>
    <div class="dlg-actions"><span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#ppForm').onsubmit = async (e) => {
    e.preventDefault();
    const vals = (name) => [...document.querySelectorAll(`#ppForm input[name=${name}]:checked`)].map((x) => x.value);
    const raw = { main: $('#ppMain').value, second: $('#ppSec').value, fill: $('#ppFill').checked, also: vals('also'), no: vals('no'), flag: $('#ppFlag').value, nick: $('#ppNick').value, hideFun: $('#ppFun').checked };
    const errs = EV.profileErrors(raw); if (errs.length) { $('#ppErr').textContent = errs.join(' '); return; }
    const clean = EV.cleanProfile(raw), id = idOf(n), btn = e.submitter || $('#ppForm .btn.gold');
    btn.disabled = true;
    try { await S.store.put('meta', 'profiles', { p: { [id]: { ...clean, name: n, at: Date.now(), by: S.me } } }); S.prof = { ...S.prof, [id]: { ...clean, name: n } }; closeDlg(); toast('Profil gespeichert.'); render(true); }
    catch { $('#ppErr').textContent = 'Speichern fehlgeschlagen. Bitte noch einmal versuchen.'; btn.disabled = false; }
  };
}
function viewAdmin(v) {
  if (!isAdmin()) { location.hash = '#community'; return; }
  const E = S.ev;
  v.innerHTML = `<section class="page-head"><h1>Admin</h1><p class="muted small"><b>${esc(E.id)}</b> · ${esc(E.tz)}</p></section>
    <section class="frame adm"><h2>Funktionen freischalten</h2>
      <p class="muted small">Ausgeschaltete Bereiche siehst nur du als Vorschau. Die Freigabe startet keine Runde.</p>
      ${EV.FEATURES.filter(f=>!['market','h2h'].includes(f.id)).map((f) => `<label class="adm-sw"><input type="checkbox" data-feat="${f.id}"${E.features[f.id] ? ' checked' : ''}><span><b>${esc(f.t)}</b><small>${esc(f.d)}</small></span></label>`).join('')}
      <label class="adm-sw all"><input type="checkbox" data-all${E.allOpen ? ' checked' : ''}><span><b>Alle Bereiche sofort verfügbar</b><small>Fristen und Abstimmungen bleiben bestehen.</small></span></label>
      <p class="muted small" id="admSt"></p></section>
    <section class="frame adm"><h2>Rechte</h2><p class="small">Die Website prüft die Rollen im Browser. Der Server prüft nur das Gruppenpasswort.</p></section>
    <section class="frame adm"><h2>Runden verwalten</h2><p class="small"><a href="#power-ranking">Power Rankings</a> · <a href="#spielerkarten">Spielerkarten und Team of the LAN</a></p></section>
    ${picAdmin()}`;
  v.onclick = (e) => { const b = e.target.closest('[data-pic]'); if (b) picDlg(b.dataset.pic); };
  v.onchange = async (e) => {
    const f = e.target.closest('[data-feat]'), all = e.target.closest('[data-all]'); if (!f && !all) return;
    const patch = f ? { features: { [f.dataset.feat]: f.checked } } : { allOpen: all.checked };
    e.target.disabled = true; $('#admSt').textContent = 'Speichere …';
    try { await S.store.put('meta', 'event', { ...patch, id: S.ev.id, at: Date.now(), by: S.me }, { who: S.me, action: 'event-feature', text: f ? `${EV.FEATURES.find((x) => x.id === f.dataset.feat).t}: ${f.checked ? 'an' : 'aus'}` : `Alle Bereiche sichtbar: ${all.checked ? 'an' : 'aus'}` }); $('#admSt').textContent = 'Gespeichert.'; }
    catch { e.target.checked = !e.target.checked; $('#admSt').textContent = 'Speichern fehlgeschlagen.'; }
    e.target.disabled = false;
  };
}

// ---------- Etappe 2: Power Rankings und Spielerkarten ----------
// Rechte wie überall auf der Seite: die Seite selbst prüft (Option c). Jede Person schreibt ihren Stimmzettel bzw. ihre
// Kartenbewertungen in ein eigenes Dokument (meta/prb-<runde>-<id>, meta/cr-<runde>-<id>). Die Seite lädt fremde
// Dokumente nur beim Auswerten und zeigt nie einzelne Stimmen an, auch dem Admin nicht.
S.pr = {}; S.cards = {}; S.bank = {}; S.pics = {}; S.mine = {}; S.prOrder = {}; S.prStart = {}; S.prTried = {};
const CARD = CM.cardCfg(CFG.cards);
const PI = {
  grip: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></g></svg>',
  cu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const fmtDT = (t) => new Date(t).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr';
const fmtD = (t) => new Date(t).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const dec1 = (x) => (x == null ? '–' : x.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
const randTok = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => b.toString(16).padStart(2, '0')).join('');
const RK = { pr: { doc: 'pr', pre: 'prb', t: 'Power Ranking', tpl: CM.PR_TEMPLATES, route: 'power-ranking' }, cards: { doc: 'cards', pre: 'cr', t: 'Spielerkarten', tpl: CM.CARD_TEMPLATES, route: 'spielerkarten' } };
const rdata = (k) => (k === 'pr' ? S.pr : S.cards) || {};
const rounds = (k) => CM.roundList(rdata(k).rounds).filter((r) => r && r.status);
const rState = (r) => CM.roundState(r, Date.now());
const liveRound = (k) => rounds(k).some((r) => ['open', 'closed', 'published', 'archived'].includes(rState(r)));
const openRound = (k) => rounds(k).find((r) => rState(r) === 'open');
const membersOf = (r) => (r.members && r.members.length ? r.members : NAMES.map(idOf));
const myDocId = (k, rid) => `${RK[k].pre}-${rid}-${idOf(S.me)}`;
const progN = (r) => Object.values(r.prog || {}).filter(Boolean).length;

// nur das eigene Dokument einer Runde beobachten
const mineSubs = {};
function watchMine(k, rid) {
  const id = myDocId(k, rid);
  if (!mineSubs[id]) {
    mineSubs[id] = 'x';
    S.store.onDoc('meta', id, (x) => {
      const sig = x ? JSON.stringify([x.final, CM.ms(x.finalAt), !!x.skip, k === 'cards' ? x.r : 0]) : '-';
      const first = !(id in S.mine); S.mine[id] = x || {};
      if ((first || sig !== mineSubs[id]) && !dlg().open && !S.prDrag && [RK[k].route].includes(route())) render(true);
      mineSubs[id] = sig;
    }, () => { S.mine[id] = S.mine[id] || {}; });
  }
  return S.mine[id];
}

// automatische Schritte (jeder angemeldete Browser darf sie anstoßen, Transaktion verhindert Doppelungen)
function roundAuto(k) {
  if (S.guest || !S.me || !S.store || !S.store.tx) return;
  for (const r of rounds(k)) {
    const st = rState(r);
    if ((st === 'open' || st === 'closed') && !(r.members && r.members.length) && !S.prTried['m' + k + r.id]) {
      S.prTried['m' + k + r.id] = 1;
      S.store.tx('meta', RK[k].doc, (d) => { const x = d && d.rounds && d.rounds[r.id]; if (!x || (x.members && x.members.length)) return null; return { rounds: { [r.id]: { members: NAMES.map(idOf) } } }; }).catch(() => {});
    }
    if (st === 'closed' && r.auto && !r.result && !S.prTried['p' + k + r.id]) { S.prTried['p' + k + r.id] = 1; publishRound(k, r.id, true).catch(() => {}); }
  }
}
async function collect(k, r) {
  const docs = {};
  await Promise.all(membersOf(r).map(async (id) => { docs[id] = await S.store.get('meta', `${RK[k].pre}-${r.id}-${id}`); }));
  return docs;
}
async function evalRound(k, r) {
  const R = { ...r, members: membersOf(r) }, docs = await collect(k, R);
  if (k === 'pr') { const res = CM.prResult(R, docs); return { k, res, ok: res.ok, packed: CM.packPr(res) }; }
  const res = CM.cardResult(R, docs, CARD);
  return { k, res, ok: true, packed: CM.packCards(res), raters: Object.values(docs).filter((d) => d && d.r && Object.keys(d.r).length).length };
}
async function publishRound(k, rid, auto) {
  const r = rounds(k).find((x) => x.id === rid);
  if (!r || rState(r) !== 'closed' || r.result) return { done: false };
  const e = await evalRound(k, r);
  if (!e.ok) return { done: false, e };
  const done = await S.store.tx('meta', RK[k].doc, (d) => {
    const x = d && d.rounds && d.rounds[rid];
    if (!x || x.result || x.status !== 'planned' || Date.now() < x.close) return null;
    return { rounds: { [rid]: { status: 'published', result: e.packed, members: membersOf(r), publishedAt: Date.now(), publishedBy: auto ? 'automatisch' : S.me } } };
  }, { who: auto ? 'Auswertung' : S.me, action: k + '-round', text: `hat ${k === 'pr' ? 'das Power Ranking' : 'die Spielerkarten'} „${r.name}“ veröffentlicht` });
  return { done, e };
}

// ---------- Kartenfotos der Gruppe und öffentliche Team-Porträts ----------
const picLoad = {};
function dataToUrl(d) {
  try { const [h, b] = d.split(','); const bin = atob(b), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return URL.createObjectURL(new Blob([u], { type: h.slice(5).split(';')[0] })); } catch { return d; }
}
// Das private Kartenfoto bleibt im bestehenden Speicher. Für den alten Stand
// verwenden wir den Ausschnitt aus dem bereits geladenen Teamfoto lokal.
const TEAM_PORTRAIT_AT = Date.parse('2026-12-20T13:51:00Z');
// Öffentliches Team-Motiv nur als Vorgabe. Ein selbst gewähltes oder
// ausdrücklich entferntes Kartenfoto hat auch nach dem Neuladen Vorrang.
async function profilePic(id, record) {
  const name = nameOf(id);
  // Lasses altes Standardfoto ablösen. Eigene Fotos und Löschungen bleiben erhalten.
  const oldTeamPhoto = name === 'Lasse' && record?.by !== name && record?.d !== null &&
    !(record?.at >= Date.parse('2026-12-22T22:00:00Z'));
  if (teamArt.has(name) && (record == null || oldTeamPhoto)) return teamArt.get(name);
  if (id === idOf('Timmy') && !(record?.at >= TEAM_PORTRAIT_AT) && record?.d !== null) {
    const im = $('#crewBan .crew-src');
    try {
      if (!im.complete) await im.decode();
      if (im.naturalWidth === 1672 && im.naturalHeight === 941) {
        const cv = document.createElement('canvas');
        cv.width = 84; cv.height = 112;
        cv.getContext('2d').drawImage(im, 469, 220, cv.width, cv.height, 0, 0, cv.width, cv.height);
        return cv.toDataURL('image/png');
      }
    } catch { /* Bei einem Bildfehler das vorhandene Kartenfoto nutzen. */ }
  }
  return record?.d ? dataToUrl(record.d) : null;
}
function loadPics(list) {
  if (S.guest || !S.store || !S.store.get) return;
  const need = list.filter((id) => !(id in S.pics) && !picLoad[id]);
  if (!need.length) return;
  Promise.all(need.map(async (id) => {
    picLoad[id] = 1;
    try { const x = await S.store.get('meta', 'pic-' + id); S.pics[id] = await profilePic(id, x); } catch { S.pics[id] = null; }
    picLoad[id] = 0;
  })).then(() => {
    const badge = $('#dlgBody .arrival-badge');
    if (badge && !S.guest && need.includes(idOf(S.me))) badge.innerHTML = picAva(S.me,'ava lg');
    if (!dlg().open && !S.prDrag && ['power-ranking', 'spielerkarten', 'spieler', 'admin', 'duell'].includes(route())) render(true);
  });
}
const picAva = (n, cls = 'ava') => { const u = S.pics[idOf(n)]; return u ? `<span class="${cls} pic" style="--c:${colorOf(n)};background-image:url('${u}')"></span>` : ava(n, cls); };

// ---------- Rundenverwaltung (Admin), gemeinsam für beide Bereiche ----------
function roundAdmin(k) {
  if (!isAdmin()) return '';
  const L = rounds(k);
  const btn = (a, t, cls = 'ghost') => `<button type="button" class="btn ${cls} sm" data-rd="${a}">${t}</button>`;
  const row = (r) => {
    const st = rState(r);
    const acts = {
      draft: btn('edit', 'Bearbeiten') + (k === 'pr' ? btn('preview', 'Vorschau') : '') + btn('plan', 'Planen', 'gold') + btn('del', 'Löschen', 'danger'),
      planned: btn('edit', 'Bearbeiten') + btn('opennow', 'Sofort öffnen') + btn('todraft', 'Zurück zu Entwurf'),
      open: btn('extend', 'Frist verlängern') + btn('cancel', 'Abbrechen', 'danger'),
      closed: btn('check', 'Prüfen und veröffentlichen', 'gold') + btn('extend', 'Frist verlängern') + btn('cancel', 'Verwerfen', 'danger'),
      published: btn('archive', 'Archivieren'),
    }[st] || '';
    return `<li class="rd-row st-${st}" data-rid="${esc(r.id)}"><div><span class="rd-st">${CM.ROUND_LABEL[st]}</span> <b>${esc(r.name)}</b>
      <small class="muted">${Number.isFinite(r.open) ? fmtD(r.open) + ' – ' + fmtD(r.close) : 'ohne Zeitfenster'} · min. ${r.min || 5} Bewertungen${r.auto ? ' · automatisch veröffentlichen' : ''}${r.members ? ' · ' + r.members.length + ' Teilnehmer' : ''}${st === 'open' || st === 'closed' ? ' · ' + progN(r) + ' fertig' : ''}</small></div>
      <div class="rd-acts">${acts}</div></li>`;
  };
  return `<section class="frame adm rd-adm" data-k="${k}"><h2>${k === 'pr' ? 'Runden verwalten' : 'Bewertungsrunden verwalten'} <small class="muted">nur für dich</small></h2>
    <p class="muted small">Geplante Runden öffnen und schließen automatisch. Zum Start wird der Bereich für alle sichtbar.</p>
    ${L.length ? `<ul class="rd-list">${L.map(row).join('')}</ul>` : '<p class="muted small">Noch keine Runde angelegt.</p>'}
    <div class="rd-new">${btn('new', 'Neue Runde', 'gold')}</div><p class="small" data-rdst aria-live="polite"></p>
    ${k === 'cards' ? tolAdmin() : ''}</section>`;
}
function tolAdmin() {
  const T = S.cards.tol || {};
  return `<h3>Team of the LAN</h3><p class="muted small">Sonderedition nach der LAN. Ändert keine Bewertungen, nur das Aussehen der Karte.</p>
    <div class="chks tol-chks">${NAMES.map((n) => `<label class="chk"><input type="checkbox" data-tol="${idOf(n)}"${T[idOf(n)] ? ' checked' : ''}> ${esc(n)}</label>`).join('')}</div>`;
}
function bindRoundAdmin(v) {
  v.querySelectorAll('.rd-adm').forEach((box) => {
    const k = box.dataset.k, st = box.querySelector('[data-rdst]');
    const say = (t) => { st.textContent = t; };
    const save = async (rid, patch, text) => {
      try { await S.store.put('meta', RK[k].doc, { rounds: { [rid]: patch } }, text ? { who: S.me, action: k + '-round', text } : null); say('Gespeichert.'); }
      catch { say('Speichern fehlgeschlagen.'); }
    };
    box.onchange = async (e) => {
      const t = e.target.closest('[data-tol]'); if (!t) return;
      t.disabled = true;
      try { await S.store.put('meta', 'cards', { tol: { [t.dataset.tol]: t.checked } }, { who: S.me, action: 'cards-round', text: `hat ${nameOf(t.dataset.tol)} ${t.checked ? 'ins' : 'aus dem'} Team of the LAN ${t.checked ? 'gewählt' : 'genommen'}` }); }
      catch { t.checked = !t.checked; say('Speichern fehlgeschlagen.'); }
      t.disabled = false;
    };
    box.onclick = async (e) => {
      const b = e.target.closest('[data-rd]'); if (!b) return;
      const a = b.dataset.rd, rowEl = b.closest('[data-rid]'), rid = rowEl ? rowEl.dataset.rid : null;
      const r = rounds(k).find((x) => x.id === rid);
      if (a === 'new') return roundForm(k, null);
      if (!r) return;
      if (a === 'edit') return roundForm(k, r);
      if (a === 'preview') { S.prPreview = r.id; delete S.prOrder[r.id]; location.hash = '#power-ranking'; return render(); }
      if (a === 'plan') {
        const err = CM.roundErrors(r); if (err.length) return say(err.join(' '));
        if (r.open <= Date.now()) return say('Der Beginn liegt in der Vergangenheit. Stell ihn neu ein oder nimm „Sofort öffnen“ nach dem Planen.');
        return save(rid, { status: 'planned' }, `hat „${r.name}“ geplant (${fmtD(r.open)} – ${fmtD(r.close)})`);
      }
      if (a === 'todraft') return save(rid, { status: 'draft' }, `hat „${r.name}“ zurück in den Entwurf genommen`);
      if (a === 'opennow') {
        if (r.close <= Date.now() + 60000) return say('Die Frist ist zu nah. Bitte zuerst die Frist verschieben.');
        return confirmDlg(`„${esc(r.name)}“ jetzt öffnen?`, 'Die Runde startet sofort und der Bereich wird für alle sichtbar.', 'Jetzt öffnen', async () => { closeDlg(); await save(rid, { status: 'planned', open: Date.now(), members: NAMES.map(idOf) }, `hat „${r.name}“ sofort geöffnet`); });
      }
      if (a === 'extend') return extendDlg(k, r);
      if (a === 'cancel') return confirmDlg(`„${esc(r.name)}“ ${rState(r) === 'open' ? 'abbrechen' : 'verwerfen'}?`, 'Die Runde wird ohne Ergebnis beendet. Abgegebene Stimmen werden nicht ausgewertet. Für einen neuen Versuch legst du eine neue Runde an.', rState(r) === 'open' ? 'Abbrechen' : 'Verwerfen', async () => { closeDlg(); await save(rid, { status: 'cancelled', cancelledAt: Date.now() }, `hat „${r.name}“ ${rState(r) === 'open' ? 'abgebrochen' : 'verworfen'}`); });
      if (a === 'archive') return save(rid, { status: 'archived' }, `hat „${r.name}“ archiviert`);
      if (a === 'del') return confirmDlg(`Entwurf „${esc(r.name)}“ löschen?`, 'Der Entwurf verschwindet. Es gab noch keine Abstimmung.', 'Löschen', async () => { closeDlg(); try { await S.store.put('meta', RK[k].doc, { rounds: { [rid]: null } }); say('Entwurf gelöscht.'); } catch { say('Löschen fehlgeschlagen.'); } });
      if (a === 'check') return checkDlg(k, r);
    };
  });
}
function roundForm(k, r) {
  const isNew = !r, st = r ? rState(r) : 'draft', tpl = RK[k].tpl;
  const tt = (a) => CM.toLocal(CM.berlinTs(...a));
  openDlg(`<form class="dlg-form" id="rdForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${isNew ? 'Neue Runde' : 'Runde bearbeiten'} · ${esc(RK[k].t)}</h2>
    ${isNew ? `<label for="rdTpl">Vorlage</label><select id="rdTpl"><option value="">– eigene Runde –</option>${tpl.map((t, i) => `<option value="${i}">${esc(t.name)}</option>`).join('')}</select>` : ''}
    <label for="rdName">Name <span class="req">Pflicht</span></label><input id="rdName" maxlength="60" value="${esc(r ? r.name : '')}" autocomplete="off">
    <div class="row2"><div><label for="rdOpen">Beginn (deutsche Zeit)</label><input type="datetime-local" id="rdOpen" value="${r ? CM.toLocal(r.open) : ''}"></div>
      <div><label for="rdClose">Frist</label><input type="datetime-local" id="rdClose" value="${r ? CM.toLocal(r.close) : ''}"></div></div>
    <div class="row2"><div><label for="rdMin">Mindestbewertungen je Spieler</label><input type="number" id="rdMin" min="1" max="20" value="${r ? r.min || 5 : 5}"></div>
      <div><label class="chk rd-auto"><input type="checkbox" id="rdAuto"${r && r.auto ? ' checked' : ''}> Nach der Frist automatisch veröffentlichen</label></div></div>
    ${st === 'planned' ? '<p class="muted small">Die Runde ist geplant. Änderungen werden im Verlauf festgehalten.</p>' : ''}
    <p class="err" id="rdErr"></p>
    <div class="dlg-actions"><button type="button" class="btn ghost" data-close>Abbrechen</button><span class="sp"></span><button class="btn gold" type="submit">${isNew ? 'Als Entwurf anlegen' : 'Speichern'}</button></div></form>`);
  $('#dlgBody').querySelectorAll('[data-close]').forEach((x) => (x.onclick = closeDlg));
  if ($('#rdTpl')) $('#rdTpl').onchange = () => { const t = tpl[+$('#rdTpl').value]; if (!t) return; $('#rdName').value = t.name; $('#rdOpen').value = tt(t.open); $('#rdClose').value = tt(t.close); };
  $('#rdForm').onsubmit = async (e) => {
    e.preventDefault();
    const x = { name: $('#rdName').value.trim(), open: CM.fromLocal($('#rdOpen').value), close: CM.fromLocal($('#rdClose').value), min: +$('#rdMin').value, auto: $('#rdAuto').checked };
    const err = CM.roundErrors(x); if (err.length) { $('#rdErr').textContent = err.join(' '); return; }
    if (st === 'planned' && x.open <= Date.now()) { $('#rdErr').textContent = 'Der Beginn muss in der Zukunft liegen.'; return; }
    const rid = r ? r.id : 'r' + Date.now().toString(36);
    const btn = e.submitter || $('#rdForm .btn.gold'); btn.disabled = true;
    try {
      await S.store.put('meta', RK[k].doc, { rounds: { [rid]: isNew ? { ...x, status: 'draft', createdAt: Date.now(), by: S.me } : x } },
        isNew ? null : st === 'planned' ? { who: S.me, action: k + '-round', text: `hat „${x.name}“ geändert (${fmtD(x.open)} – ${fmtD(x.close)})` } : null);
      closeDlg(); toast(isNew ? 'Entwurf angelegt.' : 'Gespeichert.'); render(true);
    } catch { $('#rdErr').textContent = 'Speichern fehlgeschlagen.'; btn.disabled = false; }
  };
}
function extendDlg(k, r) {
  const def = Math.max(r.close, Date.now()) + 3 * 864e5;
  openDlg(`<form class="dlg-form" id="exForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Frist verlängern</h2><p class="muted small">„${esc(r.name)}“ · bisher ${fmtDT(r.close)}</p>
    <label for="exClose">Neue Frist (deutsche Zeit)</label><input type="datetime-local" id="exClose" value="${CM.toLocal(def)}">
    <p class="err" id="exErr"></p><div class="dlg-actions"><span class="sp"></span><button class="btn gold" type="submit">Verlängern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#exForm').onsubmit = async (e) => {
    e.preventDefault();
    const c = CM.fromLocal($('#exClose').value);
    if (!(c > Date.now() + 60000) || !(c > r.close)) { $('#exErr').textContent = 'Die neue Frist muss nach der alten und in der Zukunft liegen.'; return; }
    try { await S.store.put('meta', RK[k].doc, { rounds: { [r.id]: { close: c } } }, { who: S.me, action: k + '-round', text: `hat die Frist von „${r.name}“ auf ${fmtD(c)} verlängert` }); closeDlg(); toast('Frist verlängert.'); render(true); }
    catch { $('#exErr').textContent = 'Speichern fehlgeschlagen.'; }
  };
}
async function checkDlg(k, r) {
  openDlg(`<div class="dlg-form"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button><h2>„${esc(r.name)}“ prüfen</h2><p class="muted">Zähle die Abgaben …</p></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  let e;
  try { e = await evalRound(k, r); } catch { $('#dlgBody p').textContent = 'Konnte die Abgaben nicht laden.'; return; }
  const M = membersOf(r).length;
  let body;
  if (k === 'pr') {
    const why = {}; e.res.rejected.forEach((x) => { why[x.why] = (why[x.why] || 0) + 1; });
    body = `<ul class="chk-list"><li>Gültige Rankings: <b>${e.res.valid}</b> von ${M}</li><li>Ausgesetzt: <b>${e.res.skipped}</b></li>
      ${e.res.rejected.length ? `<li>Nicht gezählt: <b>${e.res.rejected.length}</b> (${Object.entries(why).map(([w, n]) => `${n}× ${esc(CM.BALLOT_ERR[w] || w)}`).join(' ')})</li>` : ''}
      <li>Mindestens ${r.min || 5} Bewertungen je Spieler: ${e.ok ? '<b class="ok">erfüllt</b>' : `<b class="bad">bei ${e.res.short} ${e.res.short === 1 ? 'Spieler' : 'Spielern'} nicht erfüllt</b>`}</li></ul>
      ${e.ok ? '<p class="small">Die Zahlen und Plätze siehst du erst nach dem Veröffentlichen, wie alle anderen.</p>' : '<p class="small">Zu wenige Bewertungen. Du kannst die Frist verlängern oder die Runde verwerfen. Zwischenstände gibt es nicht.</p>'}`;
  } else {
    const rows = Object.values(e.res), full = rows.filter((x) => x.ovr != null).length;
    const shortA = rows.reduce((s, x) => s + CARD.attrs.filter((a) => x.a[a.id] == null).length, 0);
    body = `<ul class="chk-list"><li>Haben bewertet: <b>${e.raters}</b> von ${M}</li><li>Karten mit vollständigem OVR: <b>${full}</b> von ${M}</li><li>Werte unter der Mindestzahl (${r.min || 5}): <b>${shortA}</b> (erscheinen als „–“)</li></ul>`;
  }
  $('#dlgBody').innerHTML = `<div class="dlg-form"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button><h2>„${esc(r.name)}“ prüfen</h2>${body}
    <div class="dlg-actions"><button type="button" class="btn ghost" id="ckExt">Frist verlängern</button><span class="sp"></span>${e.ok ? '<button type="button" class="btn gold" id="ckPub">Veröffentlichen</button>' : ''}</div><p class="err" id="ckErr"></p></div>`;
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#ckExt').onclick = () => extendDlg(k, r);
  if ($('#ckPub')) $('#ckPub').onclick = async () => {
    $('#ckPub').disabled = true;
    try { const x = await publishRound(k, r.id, false); if (x.done) { closeDlg(); toast('Veröffentlicht.'); render(true); } else { $('#ckErr').textContent = 'Nicht veröffentlicht. Vielleicht war ein anderer Browser schneller. Seite neu laden.'; } }
    catch { $('#ckErr').textContent = 'Veröffentlichen fehlgeschlagen.'; $('#ckPub').disabled = false; }
  };
}

// ---------- Power Rankings ----------
const prRows = (order) => order.map((id, i) => {
  const n = nameOf(id) || id, p = profOf(n), last = i === order.length - 1;
  return `<li class="pr-row" data-id="${esc(id)}">
    <button type="button" class="pr-h" data-h aria-label="${esc(n)}, Platz ${i + 1}. Ziehen oder Pfeiltasten zum Verschieben">${PI.grip}</button>
    <b class="pr-n">${i + 1}</b>${picAva(n, 'ava sm')}<span class="pr-nm"><b>${esc(n)}</b>${p.nick ? `<small>„${esc(p.nick)}“</small>` : ''}</span>${p.main ? roleChip(p.main) : '<span class="pr-rc"></span>'}
    <span class="pr-mv"><button type="button" class="pr-b" data-mv="-1" aria-label="${esc(n)} nach oben"${i ? '' : ' disabled'}>${PI.cu}</button><button type="button" class="pr-b" data-mv="1" aria-label="${esc(n)} nach unten"${last ? ' disabled' : ''}>${PI.cd}</button>
    <select class="pr-pos" aria-label="${esc(n)} auf Platz setzen">${order.map((_, j) => `<option value="${j}"${j === i ? ' selected' : ''}>Platz ${j + 1}</option>`).join('')}</select></span></li>`;
}).join('');
function prOrderOf(r, doc, preview) {
  const M = membersOf(r), me = idOf(S.me);
  if (!S.prOrder[r.id]) {
    let base = doc.draft || doc.final || doc.start;
    if (!base) {
      base = CM.shuffle(M.filter((x) => x !== me)); S.prStart[r.id] = base;
      if (!preview) setTimeout(() => S.store.put('meta', myDocId('pr', r.id), { start: base }).catch(() => {}), 0);
    }
    S.prOrder[r.id] = CM.alignOrder(base, M, me);
  }
  return (S.prOrder[r.id] = CM.alignOrder(S.prOrder[r.id], M, me));
}
function prStatus(r, doc, order, preview) {
  if (preview) return ['', 'Vorschau: Hier wird nichts gespeichert.'];
  const M = membersOf(r), me = idOf(S.me);
  if (doc.skip) return ['ok', 'Du setzt diese Runde aus.'];
  const fin = doc.final && !CM.ballotError(doc.final, M, me);
  if (!fin) return ['', 'Noch nicht abgegeben.'];
  const changed = JSON.stringify(doc.final) !== JSON.stringify(order);
  return [changed ? 'warn' : 'ok', `Abgegeben am ${fmtDT(CM.ms(doc.finalAt) || Date.now())}.${changed ? ' Deine Änderungen sind noch nicht abgegeben, es zählt weiter die letzte Abgabe.' : ''}`];
}
function prBallot(r, preview) {
  const me = idOf(S.me), M = membersOf(r);
  const head = `<div class="pr-hd"><div><span class="pk-lbl">${esc(r.name)}${preview ? ' · Vorschau' : ''}</span><h2>Wen würdest du zuerst ins Team holen?</h2></div>
    ${Number.isFinite(r.close) ? `<div class="pr-meta"><span>Frist: <b>${fmtDT(r.close)}</b></span>${!preview && r.close > Date.now() ? `<span>noch ${openCd(r.close)}</span>` : ''}</div>` : ''}</div>`;
  if (!preview && !M.includes(me)) return `<section class="frame pr-box">${head}<p>Diese Runde lief schon, als du dazugekommen bist. Ab der nächsten Runde bist du dabei.</p></section>`;
  const doc = preview ? {} : watchMine('pr', r.id);
  if (!preview && doc === undefined) return `<section class="frame pr-box">${head}<p class="muted">Lade deinen Stimmzettel …</p></section>`;
  const order = prOrderOf(r, doc, preview), [stc, stt] = prStatus(r, doc, order, preview);
  const fin = !preview && doc.final && !CM.ballotError(doc.final, M, me), n = progN(r);
  return `<section class="frame pr-box" data-rid="${esc(r.id)}">${head}
    <p class="small">Sortiere deine Mitspieler nach Einfluss aufs 5v5. Wer wäre dein erster Pick?</p>
    ${preview ? '' : `<div class="pr-prog"><span>${n} von ${M.length} sind fertig</span><i style="--p:${Math.round(n / M.length * 100)}%"></i></div>`}
    <p class="pr-st ${stc}" id="prSt">${esc(stt)}</p>
    ${doc.skip ? '' : `<ol class="pr-list" id="prList">${prRows(order)}</ol>`}
    <div class="pr-act">
      ${doc.skip ? '<button type="button" class="btn gold" data-pa="unskip">Doch mitmachen</button>' : `<button type="button" class="btn gold" data-pa="submit">${fin ? 'Abgabe aktualisieren' : 'Ranking abgeben'}</button>${fin ? '<button type="button" class="btn ghost" data-pa="withdraw">Abgabe zurückziehen</button>' : ''}<button type="button" class="btn ghost" data-pa="skip">Diese Runde aussetzen</button>`}
      ${preview ? '<button type="button" class="btn ghost" data-pa="endprev">Vorschau beenden</button>' : ''}
      <span class="pr-save" id="prSave" aria-live="polite"></span>
    </div></section>`;
}
let prSaveT = 0;
function prDraftSave(r) {
  const el = () => $('#prSave');
  clearTimeout(prSaveT);
  if (el()) { el().textContent = 'Speichere …'; el().className = 'pr-save'; }
  prSaveT = setTimeout(async () => {
    const o = S.prOrder[r.id];
    try { await S.store.put('meta', myDocId('pr', r.id), { draft: o, draftAt: S.store.ts() }); if (el()) { el().textContent = 'Entwurf gespeichert'; el().className = 'pr-save ok'; } }
    catch { if (el()) { el().textContent = 'Speichern fehlgeschlagen'; el().className = 'pr-save bad'; } }
  }, 700);
}
function prDrag(e, list, key, done) {
  const li = e.target.closest('.pr-row'), rows = [...list.children], from = rows.indexOf(li);
  if (from < 0) return;
  e.preventDefault();
  const tops = rows.map((x) => x.offsetTop), hs = rows.map((x) => x.offsetHeight);
  const step = rows.length > 1 ? Math.abs(tops[1] - tops[0]) : hs[from];
  const y0 = e.clientY, s0 = scrollY; let to = from, lastY = e.clientY, raf = 0;
  li.classList.add('drag'); list.classList.add('dragging'); S.prDrag = true;
  const place = () => {
    const dy = lastY - y0 + (scrollY - s0);
    li.style.transform = `translateY(${dy}px)`;
    const c = tops[from] + hs[from] / 2 + dy;
    to = from;
    for (let i = 0; i < rows.length; i++) { const mid = tops[i] + hs[i] / 2; if (i < from && c < mid) { to = i; break; } if (i > from && c > mid) to = i; }
    rows.forEach((x, i) => { if (x === li) return; const sh = from < to && i > from && i <= to ? -step : from > to && i >= to && i < from ? step : 0; x.style.transform = sh ? `translateY(${sh}px)` : ''; });
  };
  const tick = () => { const m = 90, sp = lastY < m ? -12 : lastY > innerHeight - m ? 12 : 0; if (sp) { scrollBy(0, sp); place(); } raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  const mv = (ev) => { lastY = ev.clientY; place(); };
  const up = () => {
    cancelAnimationFrame(raf); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    rows.forEach((x) => { x.style.transform = ''; }); li.classList.remove('drag'); list.classList.remove('dragging'); S.prDrag = false;
    if (to !== from) done(CM.move(S.prOrder[key], from, to), li.dataset.id);
  };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function bindBallot(box, r, preview) {
  const list = box.querySelector('#prList'), key = r.id;
  const doc = () => (preview ? {} : S.mine[myDocId('pr', r.id)] || {});
  const setO = (o, id, sel) => {
    S.prOrder[key] = o; list.innerHTML = prRows(o);
    const row = list.querySelector(`[data-id="${CSS.escape(id)}"]`);
    const el = row && (row.querySelector(sel) && !row.querySelector(sel).disabled ? row.querySelector(sel) : row.querySelector('[data-h]'));
    if (el) el.focus({ preventScroll: false });
    const [c, t] = prStatus(r, doc(), o, preview); const st = $('#prSt'); if (st) { st.className = 'pr-st ' + c; st.textContent = t; }
    if (!preview) prDraftSave(r);
  };
  if (list) {
    list.onclick = (e) => { const b = e.target.closest('[data-mv]'); if (!b) return; const id = b.closest('.pr-row').dataset.id, o = S.prOrder[key], i = o.indexOf(id); setO(CM.move(o, i, i + +b.dataset.mv), id, `[data-mv="${b.dataset.mv}"]`); };
    list.onchange = (e) => { const s = e.target.closest('.pr-pos'); if (!s) return; const id = s.closest('.pr-row').dataset.id, o = S.prOrder[key]; setO(CM.move(o, o.indexOf(id), +s.value), id, '.pr-pos'); };
    list.onkeydown = (e) => { const h = e.target.closest('[data-h]'); if (!h || !['ArrowUp', 'ArrowDown'].includes(e.key)) return; e.preventDefault(); const id = h.closest('.pr-row').dataset.id, o = S.prOrder[key], i = o.indexOf(id); setO(CM.move(o, i, i + (e.key === 'ArrowUp' ? -1 : 1)), id, '[data-h]'); };
    list.onpointerdown = (e) => { const h = e.target.closest('[data-h]'); if (h && (e.button === 0 || e.pointerType !== 'mouse')) prDrag(e, list, key, (o, id) => setO(o, id, '[data-h]')); };
  }
  box.querySelector('.pr-act').onclick = async (e) => {
    const b = e.target.closest('[data-pa]'); if (!b) return;
    const a = b.dataset.pa;
    if (a === 'endprev') { S.prPreview = null; delete S.prOrder[r.id]; return render(); }
    if (preview) return toast('Vorschau: Es wird nichts gespeichert.');
    if (Date.now() >= r.close) return toast('Die Frist ist abgelaufen.', true);
    const d = doc(), M = membersOf(r), me = idOf(S.me), o = S.prOrder[r.id], tok = d.tok || randTok();
    const go = async (patch, prog, msg) => {
      b.disabled = true;
      try {
        await S.store.put('meta', myDocId('pr', r.id), { ...patch, tok });
        await S.store.put('meta', 'pr', { rounds: { [r.id]: { prog: { [tok]: prog } } } });
        toast(msg);
      } catch { toast('Speichern fehlgeschlagen. Bitte noch einmal versuchen.', true); }
      b.disabled = false; render(true);
    };
    if (a === 'submit') {
      const err = CM.ballotError(o, M, me); if (err) return toast(CM.BALLOT_ERR[err], true);
      const start = d.start || S.prStart[r.id];
      const send = () => go({ final: o, finalAt: S.store.ts(), draft: o, draftAt: S.store.ts(), skip: false }, true, 'Ranking abgegeben. Bis zur Frist kannst du es noch ändern.');
      if (start && JSON.stringify(start) === JSON.stringify(o)) return confirmDlg('Zufällige Startreihenfolge abgeben?', 'Du hast die Reihenfolge noch nicht verändert. Willst du sie wirklich genau so abgeben?', 'Trotzdem abgeben', () => { closeDlg(); send(); });
      return send();
    }
    if (a === 'withdraw') return confirmDlg('Abgabe zurückziehen?', 'Dein Ranking zählt dann nicht mehr. Bis zur Frist kannst du neu abgeben.', 'Zurückziehen', () => { closeDlg(); go({ final: null, finalAt: null }, false, 'Abgabe zurückgezogen.'); });
    if (a === 'skip') return confirmDlg('Diese Runde aussetzen?', 'Du gibst kein Ranking ab und vergibst keine Punkte. Bis zur Frist kannst du es dir anders überlegen.', 'Aussetzen', () => { closeDlg(); go({ skip: true, final: null, finalAt: null }, true, 'Du setzt diese Runde aus.'); });
    if (a === 'unskip') return go({ skip: false }, false, 'Du bist wieder dabei.');
  };
}
function prResultsHtml(pubs, selId) {
  const i = pubs.findIndex((r) => r.id === selId), r = pubs[i], prev = i > 0 ? pubs[i - 1] : null;
  const nm = (id) => nameOf(id) || (r.result.names && r.result.names[id]) || id;
  const rows = CM.withDelta(r.result.rows.map((x) => ({ ...x, place: x.p })), prev ? prev.result.rows : null).sort((a, b) => a.p - b.p || nm(a.id).localeCompare(nm(b.id)));
  const dl = (x) => (x.delta === 'new' ? '<span class="dl new">Neu</span>' : x.delta > 0 ? `<span class="dl up" title="${x.delta} ${x.delta === 1 ? 'Platz' : 'Plätze'} besser">▲ ${x.delta}</span>` : x.delta < 0 ? `<span class="dl dn" title="${-x.delta} ${x.delta === -1 ? 'Platz' : 'Plätze'} schlechter">▼ ${-x.delta}</span>` : '<span class="dl eq" title="unverändert">=</span>');
  const pod = rows.filter((x) => x.p <= 3);
  return `<section class="pr-res">
    <div class="pr-res-hd"><div><span class="pk-lbl">Ergebnis</span><h2>${esc(r.name)}</h2><span class="muted small">${r.id.startsWith('sample')?'Simuliert zum':'Veröffentlicht'} ${fmtDT(r.publishedAt)} · ${r.result.valid} Rankings</span></div>
    ${pubs.length > 1 ? `<div class="seg pr-seg">${pubs.map((x) => `<button type="button" data-prsel="${esc(x.id)}" class="${x.id === r.id ? 'on' : ''}">${esc(String(x.name).split(' – ')[0])}</button>`).join('')}</div>` : ''}</div>
    <div class="pr-pod">${pod.map((x) => `<div class="pp p${x.p}">${picAva(nm(x.id), 'ava lg')}<b class="pp-pl">${x.p}</b><span class="pp-nm">${esc(nm(x.id))}</span><span class="pp-sc">${dec1(x.s)}</span></div>`).join('')}</div>
    <div class="pr-tbl${prev ? ' has-dl' : ''}">
      <div class="pr-tr th"><span>Platz</span>${prev ? '<span>±</span>' : ''}<span>Spieler</span><span>Punkte</span><span title="Anzahl Bewertungen">Bew.</span></div>
      ${rows.map((x) => `<div class="pr-tr${nm(x.id) === S.me ? ' pr-me' : ''}"><b class="pr-pl">${x.p}</b>${prev ? dl(x) : ''}<span class="pr-who">${picAva(nm(x.id), 'ava sm')}<span>${esc(nm(x.id))}</span></span><b>${dec1(x.s)}</b><span>${x.n}</span></div>`).join('')}
    </div>
    <p class="muted small">Ø Rangpunkte · Erster Platz 100, letzter Platz 0.</p></section>`;
}
const prInfo = () => `<details class="frame pr-info"><summary>Wie wird gerechnet und wer sieht was?</summary>
  <p>Platz 1 gibt 100 Punkte, der letzte Platz 0. Dazwischen fallen die Punkte gleichmäßig. Nur abgegebene Rankings zählen zum Durchschnitt.</p>
  <p>Ergebnisse erscheinen nach der Frist, sobald alle genug Bewertungen haben (standardmäßig fünf). Bei Gleichstand teilt ihr euch den Platz.</p>
  <p>Einzelne Rankings zeigt die Seite niemandem. Mit Gruppenpasswort und Entwicklerwerkzeugen lassen sie sich aber aus der Datenbank lesen.</p></details>`;
function viewPower(v) {
  if (!featVisible('power')) return lockedView(v, 'power');
  roundAuto('pr');
  const L=rounds('pr'), pubs=isAdmin()&&S.demoPower?sampleRounds():CM.published(S.pr.rounds);
  const prevR = isAdmin() && S.prPreview ? L.find((r) => r.id === S.prPreview) : null;
  const cur = prevR || openRound('pr');
  const closed = L.filter((r) => rState(r) === 'closed');
  const next = L.filter((r) => rState(r) === 'planned').sort((a, b) => a.open - b.open)[0];
  const selId = S.prSel && pubs.some((r) => r.id === S.prSel) ? S.prSel : pubs.length ? pubs[pubs.length - 1].id : null;
  const ids4 = new Set(); if (cur) membersOf(cur).forEach((x) => ids4.add(x)); pubs.forEach((r) => r.result.rows.forEach((x) => ids4.add(x.id)));
  loadPics([...ids4]);
  v.innerHTML = `<section class="page-head"><h1>Power Rankings</h1></section>
    ${previewBar('power')}${previewTools('pr')}
    ${cur ? prBallot(cur, !!prevR) : ''}
    ${closed.map((r) => `<section class="frame pr-wait"><span class="pk-lbl">${esc(r.name)}</span><p>Abgeschlossen · ${r.auto ? 'Ergebnis, sobald alle genug Bewertungen haben.' : 'Freigabe durch Nicolas ausstehend.'}</p></section>`).join('')}
    ${!cur && next ? `<section class="frame pr-next"><span class="pk-lbl">Nächste Runde</span><h2>${esc(next.name)}</h2><p>Startet ${fmtDT(next.open)}${next.open > Date.now() ? ` · noch ${openCd(next.open)}` : ''}</p></section>` : ''}
    ${selId ? prResultsHtml(pubs, selId) : !cur && !next && !closed.length ? '<section class="frame empty-note">Noch kein Ranking ausgewertet. Bis dahin hält sich jeder für Platz 1.</section>' : ''}
    ${prInfo()}
    ${roundAdmin('pr')}`;
  bindPreview('pr');
  const box = v.querySelector('.pr-box[data-rid]'); if (box) bindBallot(box, cur, !!prevR);
  v.querySelectorAll('[data-prsel]').forEach((b) => (b.onclick = () => { S.prSel = b.dataset.prsel; render(true); }));
  bindRoundAdmin(v);
}

// ---------- Spielerkarten ----------
const TIER_COL = { legendary: '#f2c14e', elite: '#0ac8b9', gold: '#c8aa6e', silver: '#c4ccd4', bronze: '#c08457', base: '#8a8577' };
function prPlace(id) {
  const pubs = CM.published(S.pr.rounds), r = pubs[pubs.length - 1];
  const x = r && r.result.rows.find((y) => y.id === id);
  return x ? { p: x.p, name: r.name } : null;
}
function titlesOf(n) {
  const p = poll(); if (!p.released) return [];
  return awardCats().filter((c) => { const cnt = {}; Object.values(p.votes || {}).forEach((m) => { const x = m && m[c.id]; if (x) cnt[x] = (cnt[x] || 0) + 1; }); const max = Math.max(0, ...Object.values(cnt)); return max > 0 && cnt[n] === max; }).map((c) => c.t);
}
function cardData(n) {
  const id = idOf(n), p = profOf(n), pubs = CM.published(S.cards.rounds), last = pubs[pubs.length - 1], prevE = pubs[pubs.length - 2];
  const res = last && last.result && last.result[id];
  const o = res ? res.o : null, prevO = prevE && prevE.result && prevE.result[id] ? prevE.result[id].o : null;
  return { n, id, p, a: (res && res.a) || {}, an: (res && res.n) || {}, o, tier: CM.tierOf(o, CARD), f: (res && res.f) || {}, fn: (res && res.fn) || {}, ed: last ? last.name : '',
    dO: o != null && prevO != null ? o - prevO : null, tol: !!(S.cards.tol && S.cards.tol[id]), rating: !!openRound('cards') };
}
const accOf = (n) => { const a = S.stats && S.stats.accounts && S.stats.accounts[riotOf(n)]; return a || null; };
const cardArt = c => S.pics[c.id] || (teamArt.has(c.n) && mainOf(c.n) && mainArt(c.n));
function cardHtml(c, big) {
  const t = c.tier ? c.tier.id : 'base', pic = cardArt(c), pr = prPlace(c.id), acc = accOf(c.n), tl = titlesOf(c.n);
  const fun = !c.p.hideFun && CARD.fun.some((x) => c.f[x.id] != null);
  return `<article class="pc t-${t}${c.tol ? ' tol' : ''}${big ? ' pc-lg' : ''}" data-pc="${esc(c.id)}" tabindex="0" role="button" aria-pressed="false" aria-label="Spielerkarte ${esc(c.n)}, antippen zum Umdrehen" style="--c:${colorOf(c.n)};--tc:${TIER_COL[t]}">
   <div class="pc-in">
    <div class="pc-face pc-front">
      <div class="pc-art${pic ? '' : ' none'}" ${pic ? `style="background-image:url('${pic}')"` : ''}>${pic ? '' : `<span class="pc-ini">${esc(c.n.slice(0, 2).toUpperCase())}</span>`}</div>
      <div class="pc-top"><b class="pc-ovr">${c.o ?? '–'}</b><span class="pc-tier">${c.tier ? esc(c.tier.t) : c.rating ? 'Bewertung läuft' : 'Basiskarte'}</span>${c.p.main ? `<span class="pc-role">${esc(c.p.main)}</span>` : ''}${c.p.second ? `<span class="pc-role s">${esc(c.p.second)}</span>` : ''}</div>
      ${c.p.flag ? `<span class="pc-flag">${c.p.flag}</span>` : ''}${c.tol ? '<span class="pc-tol">Team of the LAN</span>' : ''}
      <div class="pc-name"><b>${esc(c.n)}</b>${c.p.nick ? `<i>„${esc(c.p.nick)}“</i>` : ''}</div>
      <ul class="pc-at">${CARD.attrs.map((x) => `<li><b>${c.a[x.id] == null ? '–' : CM.cardRound(c.a[x.id])}</b><span>${x.id}</span></li>`).join('')}</ul>
      <span class="pc-brand">pYo · DK27${c.ed ? ' · ' + esc(String(c.ed).split(' – ')[0]) : ''}</span>
    </div>
    <div class="pc-face pc-back">
      <b class="pc-bn">${esc(c.n)}</b>
      <dl class="pc-kv"><dt>OVR</dt><dd>${c.o ?? 'noch offen'}${c.dO ? ` <small>(${c.dO > 0 ? '+' : '−'}${Math.abs(c.dO)})</small>` : ''}</dd>
        <dt>Power Ranking</dt><dd>${pr ? `Platz ${pr.p}` : '–'}</dd>
        <dt>Solo/Duo</dt><dd>${acc ? esc(rankTxt(acc.solo)) : '–'}</dd><dt>Flex</dt><dd>${acc ? esc(rankTxt(acc.flex)) : '–'}</dd>
        ${tl.length ? `<dt>Titel</dt><dd>${tl.map(esc).join(', ')}</dd>` : ''}</dl>
      ${fun ? `<ul class="pc-fun">${CARD.fun.map((x) => `<li><span>${esc(x.t)}</span><b>${c.f[x.id] == null ? '–' : CM.cardRound(c.f[x.id])}</b></li>`).join('')}</ul>` : ''}
      <a class="btn ghost sm pc-det" href="#spieler/${encodeURIComponent(c.id)}">Details</a>
    </div>
   </div></article>`;
}
function bindCards(root) {
  const flip = (el) => { const on = !el.classList.contains('flip'); el.classList.toggle('flip', on); el.setAttribute('aria-pressed', on); };
  root.addEventListener('click', (e) => { if (e.target.closest('a,button,input,select')) return; const el = e.target.closest('.pc'); if (el) flip(el); });
  root.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('pc')) { e.preventDefault(); flip(e.target); } });
}
const ROLE_ORDER = Object.fromEntries(EV.ROLE_IDS.map((r, i) => [r, i]));
function viewCards(v) {
  if (!featVisible('cards')) return lockedView(v, 'cards');
  roundAuto('cards');
  const r = openRound('cards'), me = idOf(S.me);
  const doc = r && membersOf(r).includes(me) ? watchMine('cards', r.id) : null;
  const done = r && doc ? membersOf(r).filter((x) => x !== me && CM.rateState(doc.r && doc.r[x], CARD) === 'done').length : 0;
  const sort = S.cSort || 'name', rf = S.cRole || '';
  let list = NAMES.map(isAdmin()&&S.demoCards?demoCard:cardData);
  if (rf) list = list.filter((c) => c.p.main === rf || c.p.second === rf);
  const last = (x) => (x == null ? 1e9 : x);
  if (sort === 'ovr') list.sort((a, b) => (a.o == null) - (b.o == null) || (b.o || 0) - (a.o || 0) || a.n.localeCompare(b.n));
  else if (sort === 'role') list.sort((a, b) => last(ROLE_ORDER[a.p.main]) - last(ROLE_ORDER[b.p.main]) || a.n.localeCompare(b.n));
  else if (sort === 'pr') list.sort((a, b) => last((prPlace(a.id) || {}).p) - last((prPlace(b.id) || {}).p) || a.n.localeCompare(b.n));
  else list.sort((a, b) => a.n.localeCompare(b.n));
  loadPics(NAMES.map(idOf));
  const pubs = CM.published(S.cards.rounds), ed = pubs[pubs.length - 1];
  v.innerHTML = `<section class="page-head"><h1>Spielerkarten</h1>${ed ? `<p class="muted small">${esc(ed.name)}</p>` : ''}</section>
    ${previewBar('cards')}${previewTools('cards')}
    ${r ? `<section class="frame pc-scout"><div><span class="pk-lbl">${esc(r.name)}</span><h2>Scouting-Abteilung geöffnet</h2><p class="small">Frist ${fmtDT(r.close)}${r.close > Date.now() ? ` · noch ${openCd(r.close)}` : ''}${doc ? ` · du hast ${done} von ${membersOf(r).length - 1} bewertet` : ''}</p></div>${doc ? '<a class="btn gold" href="#spielerkarten/bewerten">Mitspieler bewerten</a>' : '<span class="muted small">Du bist bei dieser Runde nicht dabei.</span>'}</section>` : ''}
    <div class="pc-tools"><div class="seg" role="group" aria-label="Sortieren">${[['name', 'Name'], ['role', 'Rolle'], ['ovr', 'OVR'], ['pr', 'Ranking']].map(([k, t]) => `<button type="button" data-cs="${k}" class="${sort === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      <label class="pc-rf"><span class="vh">Rolle filtern</span><select id="cRole"><option value="">Alle Rollen</option>${EV.ROLES.map((x) => `<option value="${x.id}"${rf === x.id ? ' selected' : ''}>${esc(x.t)}</option>`).join('')}</select></label></div>
    <div class="pc-grid">${list.length ? list.map((c) => cardHtml(c)).join('') : '<p class="muted">Niemand mit dieser Rolle.</p>'}</div>
    <details class="frame pr-info"><summary>Wie entstehen die Werte?</summary>
      <p>Bewertet euch gegenseitig von 1 bis 10. „Kann ich nicht beurteilen“ zählt nicht. Ab ${CARD.min} Bewertungen gilt der Durchschnitt × 10, maximal 99.</p>
      <p>OVR = ${CARD.attrs.map((x) => `${x.w} % ${x.id}`).join(' + ')}. Gerundet, sobald alle sechs Werte vorliegen. ${CARD.tiers.slice().reverse().map((x) => `${x.t} ab ${x.min}`).join(', ')}.</p>
      <p>Fun-Werte (${CARD.fun.map((x) => x.t).join(', ')}) sind freiwillig, ausblendbar und zählen nicht zum OVR. Einzelbewertungen bleiben auf der Seite verborgen, sind aber in der gemeinsamen Datenbank gespeichert.</p></details>
    ${roundAdmin('cards')}`;
  v.querySelectorAll('[data-cs]').forEach((b) => (b.onclick = () => { S.cSort = b.dataset.cs; render(true); }));
  bindPreview('cards');
  $('#cRole').onchange = (e) => { S.cRole = e.target.value; render(true); };
  bindCards(v.querySelector('.pc-grid'));
  bindRoundAdmin(v);
}
function viewRate(v) {
  const r = openRound('cards'), me = idOf(S.me);
  const back = '<p class="crumbs"><a href="#spielerkarten">‹ Zu den Karten</a></p>';
  if (!featVisible('cards')) return lockedView(v, 'cards');
  if (!r) { v.innerHTML = `<section class="page-head">${back}<h1>Mitspieler bewerten</h1></section><section class="frame empty-note">Gerade läuft keine Bewertungsrunde.</section>`; return; }
  const M = membersOf(r);
  if (!M.includes(me)) { v.innerHTML = `<section class="page-head">${back}<h1>Mitspieler bewerten</h1></section><section class="frame empty-note">Diese Runde lief schon, als du dazugekommen bist. Ab der nächsten bist du dabei.</section>`; return; }
  const doc = watchMine('cards', r.id);
  if (doc === undefined) { v.innerHTML = `<section class="page-head">${back}<h1>Mitspieler bewerten</h1></section><p class="muted">Lade deine Bewertungen …</p>`; return; }
  const R = doc.r || {}, others = M.filter((x) => x !== me), lbl = { open: 'Offen', part: 'Teilweise', done: 'Bewertet' };
  const done = others.filter((x) => CM.rateState(R[x], CARD) === 'done').length;
  loadPics(others);
  v.innerHTML = `<section class="page-head">${back}<h1>Mitspieler bewerten</h1><p class="muted small">${esc(r.name)} · Frist ${fmtDT(r.close)}${r.close > Date.now() ? ` · noch ${openCd(r.close)}` : ''}</p></section>
    <section class="frame rt-intro"><p><b>1</b> = deutlicher Schwachpunkt · <b>5</b> = solide · <b>10</b> = herausragend in unserer Gruppe · <b>?</b> = kann ich nicht beurteilen (zählt nicht).</p>
      <p class="muted small">Pro Person gespeichert. Änderungen sind bis zur Frist möglich.</p>
      <div class="pr-prog"><span>${done} von ${others.length} bewertet</span><i style="--p:${Math.round(done / others.length * 100)}%"></i></div></section>
    <ul class="rt-list">${others.map((id) => { const n = nameOf(id) || id, st = CM.rateState(R[id], CARD); return `<li class="rt-p st-${st}"><button type="button" data-rt="${esc(id)}">${picAva(n, 'ava')}<span><b>${esc(n)}</b><small>${lbl[st]}</small></span><span class="rt-go">${st === 'open' ? 'Bewerten' : 'Ändern'} ›</span></button></li>`; }).join('')}</ul>`;
  v.querySelector('.rt-list').onclick = (e) => { const b = e.target.closest('[data-rt]'); if (b) rateDlg(r, b.dataset.rt); };
}
function rateDlg(r, tid) {
  if (Date.now() >= r.close) return toast('Die Frist ist abgelaufen.', true);
  const did = myDocId('cards', r.id), doc = S.mine[did] || {}, cur = (doc.r && doc.r[tid]) || {}, n = nameOf(tid) || tid;
  const scale = (name, val, q) => `<div class="rt-scale" role="radiogroup" aria-label="${esc(name)}">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((x) => `<label><input type="radio" name="${name}" value="${x}"${val === x ? ' checked' : ''}><span>${x}</span></label>`).join('')}${q ? `<label class="q" title="Kann ich nicht beurteilen"><input type="radio" name="${name}" value="0"${val === 0 ? ' checked' : ''}><span>?</span></label>` : ''}<button type="button" class="rt-clr" data-clr="${name}" aria-label="Auswahl löschen">×</button></div>`;
  const f = cur.f || {};
  openDlg(`<form class="dlg-form rt-dlg" id="rtForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${picAva(n, 'ava')} ${esc(n)} bewerten</h2>
    <p class="muted small">1 = deutlicher Schwachpunkt · 5 = solide · 10 = herausragend in unserer Gruppe · ? = kann ich nicht beurteilen</p>
    ${CARD.attrs.map((a) => `<fieldset class="rt-row"><legend><b>${esc(a.t)}</b> <span class="muted">${a.id}</span><small>${esc(a.d)}</small></legend>${scale(a.id, cur[a.id], true)}</fieldset>`).join('')}
    ${tid === idOf(S.me) || profOf(n).hideFun ? '' : `<details class="rt-fun"${CARD.fun.some((x) => f[x.id] != null) ? ' open' : ''}><summary>Fun-Werte (freiwillig, zählen nirgends mit)</summary>
      ${CARD.fun.map((a) => `<fieldset class="rt-row"><legend><b>${esc(a.t)}</b></legend>${scale('f_' + a.id, f[a.id], false)}</fieldset>`).join('')}</details>`}
    <p class="err" id="rtErr"></p>
    <div class="dlg-actions"><button type="button" class="btn ghost" data-close>Abbrechen</button><span class="sp"></span><button type="submit" class="btn ghost" data-next="0">Speichern</button><button type="submit" class="btn gold" data-next="1">Speichern &amp; weiter</button></div></form>`);
  $('#dlgBody').querySelectorAll('[data-close]').forEach((x) => (x.onclick = closeDlg));
  $('#rtForm').onclick = (e) => { const c = e.target.closest('[data-clr]'); if (c) $('#rtForm').querySelectorAll(`input[name="${c.dataset.clr}"]`).forEach((i) => { i.checked = false; }); };
  $('#rtForm').onsubmit = async (e) => {
    e.preventDefault();
    if (Date.now() >= r.close) { $('#rtErr').textContent = 'Die Frist ist abgelaufen.'; return; }
    const val = (nm) => { const c = $('#rtForm').querySelector(`input[name="${nm}"]:checked`); return c ? +c.value : null; };
    const x = {}; CARD.attrs.forEach((a) => { x[a.id] = val(a.id); });
    const fx = {}; CARD.fun.forEach((a) => { fx[a.id] = val('f_' + a.id); });
    if (tid === idOf(S.me)) { $('#rtErr').textContent = 'Selbstbewertung ist nicht vorgesehen.'; return; }
    const btns = $('#rtForm').querySelectorAll('[type=submit]'); btns.forEach((b) => { b.disabled = true; });
    const tok = doc.tok || randTok(), nx = e.submitter && e.submitter.dataset.next === '1';
    try {
      await S.store.put('meta', did, { r: { [tid]: { ...x, f: fx, at: S.store.ts() } }, tok });
      if (!doc.tok) await S.store.put('meta', 'cards', { rounds: { [r.id]: { prog: { [tok]: true } } } });
      S.mine[did] = { ...doc, tok, r: { ...(doc.r || {}), [tid]: { ...x, f: fx, at: Date.now() } } };
      toast(`${n} gespeichert.`);
      const others = membersOf(r).filter((y) => y !== idOf(S.me)), R = S.mine[did].r;
      const i = others.indexOf(tid), nxt = [...others.slice(i + 1), ...others.slice(0, i)].find((y) => CM.rateState(R[y], CARD) !== 'done');
      if (nx && nxt) rateDlg(r, nxt); else { closeDlg(); render(true); }
    } catch { $('#rtErr').textContent = 'Speichern fehlgeschlagen. Bist du online?'; btns.forEach((b) => { b.disabled = false; }); }
  };
}
function viewPlayer(v) {
  if (!featVisible('cards')) return lockedView(v, 'cards');
  const id = routeArg(), n = nameOf(id);
  if (!n) { v.innerHTML = '<section class="page-head"><p class="crumbs"><a href="#spielerkarten">‹ Alle Karten</a></p><h1>Spieler nicht gefunden</h1></section>'; return; }
  loadPics([id]);
  const c = cardData(n), own = n === S.me, acc = accOf(n);
  const eds = CM.published(S.cards.rounds).map((r) => ({ name: r.name, o: r.result[id] ? r.result[id].o : null, at: r.publishedAt }));
  const ch = (q) => { try { const st = chStand(q), row = st.rows.find((x) => x.n === n); return row && row.g ? `pYo Score ${CH.fmtScore(row.score)}${row.q ? ` · Platz ${row.place}` : ' · noch nicht qualifiziert'}` : ''; } catch { return ''; } };
  const bar = (val) => `<i class="pd-bar"><i style="width:${val == null ? 0 : Math.min(100, val)}%"></i></i>`;
  v.innerHTML = `<section class="page-head"><p class="crumbs"><a href="#spielerkarten">‹ Alle Karten</a></p><h1>${esc(n)}</h1></section>${previewBar('cards')}${previewTools('cards')}
    <div class="pd">
      <div class="pd-card">${cardHtml(c, true)}<p class="muted small">Zum Umdrehen antippen.</p>
        <div class="pd-act">
          ${featVisible('h2h') ? `<a class="btn ghost" href="#duell/${encodeURIComponent(id)}">Vergleichen</a>` : '<button type="button" class="btn ghost" disabled title="Kommt mit Head-to-Head">Vergleichen</button>'}
          <button type="button" class="btn gold" id="pdPng">Karte speichern</button>
          ${own || isAdmin() ? '<button type="button" class="btn ghost" id="pdPic">Foto ändern</button><button type="button" class="btn ghost" id="pdProf">Profil bearbeiten</button>' : ''}
        </div></div>
      <div class="pd-info">
        <section class="frame"><h2>Werte ${c.ed ? `<small class="muted">${esc(c.ed)}</small>` : ''}</h2>
          ${CARD.attrs.map((a) => `<div class="pd-at"><span><b>${a.id}</b> ${esc(a.t)}</span>${bar(c.a[a.id])}<b>${c.a[a.id] == null ? '–' : CM.cardRound(c.a[a.id])}</b><small>${c.an[a.id] || 0} Bew.</small></div>`).join('')}
          <p class="muted small">${c.o == null ? (c.rating ? 'Bewertung läuft. Der OVR erscheint, wenn alle sechs Werte genug Bewertungen haben.' : 'Noch keine veröffentlichten Werte.') : `OVR ${c.o} (${esc(c.tier.t)})${c.dO ? `, ${c.dO > 0 ? '+' : '−'}${Math.abs(c.dO)} zur vorigen Edition` : ''}.`}</p></section>
        <section class="frame"><h2>Profil</h2>${profSummary(n)}${c.tol ? '<p class="pc-tol-l">Team of the LAN</p>' : ''}</section>
        <section class="frame"><h2>Ranked</h2><dl class="pd-kv"><dt>Solo/Duo</dt><dd>${acc ? esc(rankTxt(acc.solo)) : '–'}${ch('s') ? `<small>${esc(ch('s'))}</small>` : ''}</dd><dt>Flex</dt><dd>${acc ? esc(rankTxt(acc.flex)) : '–'}${ch('f') ? `<small>${esc(ch('f'))}</small>` : ''}</dd>
          <dt>Power Ranking</dt><dd>${prPlace(id) ? `Platz ${prPlace(id).p} <small>${esc(prPlace(id).name)}</small>` : '–'}</dd>${titlesOf(n).length ? `<dt>Titel</dt><dd>${titlesOf(n).map(esc).join(', ')}</dd>` : ''}</dl></section>
        ${!c.p.hideFun && CARD.fun.some((x) => c.f[x.id] != null) ? `<section class="frame"><h2>Fun-Werte <small class="muted">zählen nirgends mit</small></h2>${CARD.fun.map((a) => `<div class="pd-at"><span>${esc(a.t)}</span>${bar(c.f[a.id])}<b>${c.f[a.id] == null ? '–' : CM.cardRound(c.f[a.id])}</b><small>${c.fn[a.id] || 0} Bew.</small></div>`).join('')}</section>` : ''}
        ${eds.length > 1 ? `<section class="frame"><h2>Editionen</h2><ul class="pd-eds">${eds.map((x) => `<li><span>${esc(x.name)}</span><b>${x.o ?? '–'}</b></li>`).join('')}</ul></section>` : ''}
      </div></div>`;
  bindCards(v.querySelector('.pd-card'));
  $('#pdPng').onclick = () => cardPng(n);
  if ($('#pdPic')) $('#pdPic').onclick = () => picDlg(n);
  if ($('#pdProf')) $('#pdProf').onclick = () => playerProfileDlg(n);
}
function picDlg(n) {
  if (n !== S.me && !isAdmin()) return;
  const id = idOf(n), cur = S.pics[id];
  openDlg(`<div class="dlg-form pic-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button><h2>Kartenfoto · ${esc(n)}</h2>
    <p class="muted small">${cur && cur === teamArt.get(n) ? 'Aktuell ist das öffentliche Team-Porträt zu sehen. ' : ''}Hier hochgeladene Fotos sind nur für die Gruppe sichtbar.</p>
    <div class="pic-crop"><canvas id="picCv" width="480" height="640" aria-label="Bildausschnitt, zum Verschieben ziehen"></canvas></div>
    <label for="picZoom">Zoom</label><input type="range" id="picZoom" min="1" max="4" step="0.01" value="1">
    <p class="err" id="picErr"></p>
    <div class="dlg-actions"><label class="btn ghost" for="picFile">Bild wählen</label><input type="file" id="picFile" accept="image/*" class="vh">${cur ? '<button type="button" class="btn danger" id="picDel">Foto entfernen</button>' : ''}<span class="sp"></span><button type="button" class="btn gold" id="picOk" disabled>Speichern</button></div></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  const cv = $('#picCv'), g = cv.getContext('2d'), W = 480, H = 640; let img = null, z = 1, ox = 0, oy = 0;
  const draw = () => {
    g.fillStyle = '#0a1428'; g.fillRect(0, 0, W, H); if (!img) return;
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight) * z, dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    ox = Math.min(0, Math.max(W - dw, ox)); oy = Math.min(0, Math.max(H - dh, oy));
    g.drawImage(img, ox, oy, dw, dh);
  };
  const setImg = (src, fresh) => { const im = new Image(); im.onload = () => { img = im; z = 1; $('#picZoom').value = 1; const s = Math.max(W / im.naturalWidth, H / im.naturalHeight); ox = (W - im.naturalWidth * s) / 2; oy = (H - im.naturalHeight * s) / 2; draw(); $('#picOk').disabled = !fresh; }; im.onerror = () => { $('#picErr').textContent = 'Das Bild konnte nicht geladen werden.'; }; im.src = src; };
  draw(); if (cur) setImg(cur, false);
  $('#picFile').onchange = (e) => { const f = e.target.files[0]; if (!f) return; if (f.size > 25e6) { $('#picErr').textContent = 'Das Bild ist zu groß.'; return; } $('#picErr').textContent = ''; setImg(URL.createObjectURL(f), true); };
  $('#picZoom').oninput = (e) => { if (!img) return; const nz = +e.target.value, cx = W / 2, cy = H / 2; ox = cx - (cx - ox) * nz / z; oy = cy - (cy - oy) * nz / z; z = nz; draw(); $('#picOk').disabled = false; };
  cv.onpointerdown = (e) => {
    if (!img) return; e.preventDefault(); cv.setPointerCapture(e.pointerId);
    const k = W / cv.clientWidth; let x0 = e.clientX, y0 = e.clientY;
    cv.onpointermove = (m) => { ox += (m.clientX - x0) * k; oy += (m.clientY - y0) * k; x0 = m.clientX; y0 = m.clientY; draw(); $('#picOk').disabled = false; };
    cv.onpointerup = cv.onpointercancel = () => { cv.onpointermove = null; };
  };
  $('#picOk').onclick = async () => {
    let d = cv.toDataURL('image/webp', 0.82); if (!d.startsWith('data:image/webp')) d = cv.toDataURL('image/jpeg', 0.85);
    if (d.length > 900000) d = cv.toDataURL('image/jpeg', 0.7);
    $('#picOk').disabled = true;
    try { await S.store.put('meta', 'pic-' + id, { d, at: Date.now(), by: S.me }, { who: S.me, action: 'pic', text: `hat das Kartenfoto von ${n} geändert` }, false); S.pics[id] = dataToUrl(d); closeDlg(); toast('Foto gespeichert.'); render(true); }
    catch { $('#picErr').textContent = 'Speichern fehlgeschlagen.'; $('#picOk').disabled = false; }
  };
  if ($('#picDel')) $('#picDel').onclick = () => confirmDlg('Foto entfernen?', teamArt.has(n) ? `Die Karte zeigt dann ${mainOf(n) ? 'den Champion' : 'Initialen'}. Das öffentliche Team-Porträt bleibt unverändert.` : 'Die Karte zeigt dann wieder Initialen. Du kannst jederzeit ein neues Foto hochladen.', 'Entfernen', async () => {
    try { await S.store.put('meta', 'pic-' + id, { d: null, at: Date.now(), by: S.me }, { who: S.me, action: 'pic', text: `hat das Kartenfoto von ${n} entfernt` }, false); S.pics[id] = null; closeDlg(); toast('Foto entfernt.'); render(true); }
    catch { toast('Entfernen fehlgeschlagen.', true); }
  }, () => picDlg(n));
}
async function cardPng(n) {
  const c = cardData(n), W = 1080, H = 1440, t = c.tier ? c.tier.id : 'base', tc = TIER_COL[t];
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  try { await Promise.all(['900 150px Cinzel', '700 84px Cinzel', '600 34px Inter', '700 40px Inter'].map((f) => document.fonts.load(f))); } catch {}
  g.fillStyle = '#030c17'; g.fillRect(0, 0, W, H);
  const M = 36, AH = 930;
  g.save(); g.beginPath(); g.rect(M, M, W - 2 * M, AH); g.clip();
  const pic = cardArt(c);
  const im = pic && await new Promise((ok) => {
    const x = new Image();
    if (pic.startsWith(DD)) x.crossOrigin = 'anonymous';
    x.onload = () => ok(x); x.onerror = () => ok(null); x.src = pic;
  });
  if (im) {
    const scale = Math.max((W - 2 * M) / im.naturalWidth, AH / im.naturalHeight);
    const dw = im.naturalWidth * scale, dh = im.naturalHeight * scale;
    g.drawImage(im, M + (W - 2 * M - dw) / 2, M + Math.min(0, (AH - dh) * 0.3), dw, dh);
  } else {
    const rg = g.createRadialGradient(W / 2, 420, 40, W / 2, 420, 520); rg.addColorStop(0, colorOf(n)); rg.addColorStop(1, '#010a13'); g.fillStyle = rg; g.fillRect(M, M, W - 2 * M, AH);
    g.fillStyle = 'rgba(240,230,210,.85)'; g.font = '900 260px Cinzel, serif'; g.textAlign = 'center'; g.fillText(n.slice(0, 2).toUpperCase(), W / 2, 560);
  }
  const fade = g.createLinearGradient(0, 520, 0, M + AH); fade.addColorStop(0, 'rgba(3,12,23,0)'); fade.addColorStop(1, 'rgba(3,12,23,1)'); g.fillStyle = fade; g.fillRect(M, 520, W - 2 * M, AH - 484);
  const top = g.createLinearGradient(0, M, 0, 380); top.addColorStop(0, 'rgba(1,10,19,.75)'); top.addColorStop(1, 'rgba(1,10,19,0)'); g.fillStyle = top; g.fillRect(M, M, W - 2 * M, 344);
  g.restore();
  g.strokeStyle = tc; g.lineWidth = 6; g.strokeRect(M - 12, M - 12, W - 2 * M + 24, H - 2 * M + 24);
  g.strokeStyle = 'rgba(240,230,210,.25)'; g.lineWidth = 2; g.strokeRect(M + 6, M + 6, W - 2 * M - 12, H - 2 * M - 12);
  g.textAlign = 'left'; g.fillStyle = tc; g.font = '900 150px Cinzel, serif'; if (c.o != null) g.fillText(String(c.o), 80, 210);
  g.font = '700 38px Inter, sans-serif'; g.fillStyle = '#f0e6d2'; g.fillText((c.tier ? c.tier.t : c.rating ? 'Bewertung läuft' : 'Basiskarte').toUpperCase(), 84, 262);
  g.font = '700 34px Inter, sans-serif'; g.fillStyle = '#a09b8c'; g.fillText([c.p.main, c.p.second].filter(Boolean).join(' · '), 84, 310);
  if (c.p.flag) { g.font = '72px sans-serif'; g.textAlign = 'right'; g.fillText(c.p.flag, W - 80, 150); }
  if (c.tol) { g.textAlign = 'right'; g.font = '700 30px Inter, sans-serif'; g.fillStyle = '#f2c14e'; g.fillText('TEAM OF THE LAN', W - 80, 210); }
  g.textAlign = 'center'; g.fillStyle = '#f0e6d2'; g.font = '700 96px Cinzel, serif'; g.fillText(n, W / 2, 1010);
  if (c.p.nick) { g.font = 'italic 500 38px Inter, sans-serif'; g.fillStyle = '#c8aa6e'; g.fillText(`„${c.p.nick}“`, W / 2, 1062); }
  CARD.attrs.forEach((a, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 230 + col * 310, y = 1170 + row * 120;
    g.fillStyle = '#f0e6d2'; g.font = '700 70px Cinzel, serif'; g.textAlign = 'right'; g.fillText(c.a[a.id] == null ? '–' : String(CM.cardRound(c.a[a.id])), x, y);
    g.fillStyle = '#a09b8c'; g.font = '700 32px Inter, sans-serif'; g.textAlign = 'left'; g.fillText(a.id, x + 18, y - 4);
  });
  g.fillStyle = 'rgba(200,170,110,.7)'; g.font = '600 26px Inter, sans-serif'; g.textAlign = 'center'; g.fillText(`pYo · Dänemark 2027${c.ed ? ' · ' + c.ed : ''}`, W / 2, H - 58);
  let url; try { url = cv.toDataURL('image/png'); } catch { return toast('Die Karte konnte nicht als Bild erzeugt werden.', true); }
  openDlg(`<div class="dlg-form png-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button><h2>Karte speichern</h2>
    <img src="${url}" alt="Spielerkarte von ${esc(n)}" class="png-prev">
    <p class="muted small">1080 × 1440 px · Lokal erstellt. Zum Speichern alternativ lange drücken oder rechtsklicken.</p>
    <div class="dlg-actions">${navigator.share ? '<button type="button" class="btn ghost" id="pngShare">Teilen</button>' : ''}<span class="sp"></span><a class="btn gold" download="pyo-karte-${esc(c.id)}.png" href="${url}">Herunterladen</a></div></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  if ($('#pngShare')) $('#pngShare').onclick = async () => {
    try { const b = await (await fetch(url)).blob(), f = new File([b], `pyo-karte-${c.id}.png`, { type: 'image/png' }); if (navigator.canShare && !navigator.canShare({ files: [f] })) throw new Error('x'); await navigator.share({ files: [f], title: `pYo-Karte ${n}` }); }
    catch (e) { if (e && e.name !== 'AbortError') toast('Teilen geht hier nicht, nutz „Herunterladen“.', true); }
  };
}
// Admin-Übersicht der Kartenfotos
function picAdmin() {
  if (!isAdmin()) return '';
  loadPics(NAMES.map(idOf));
  return `<section class="frame adm"><h2>Kartenfotos</h2><p class="muted small">Du kannst alle Fotos ändern, Mitspieler jeweils ihr eigenes.</p>
    <ul class="pic-adm">${NAMES.map((n) => { const id = idOf(n), u = S.pics[id]; return `<li>${u === undefined ? '<span class="ava sm"></span>' : picAva(n, 'ava sm')}<span>${esc(n)}</span><small class="muted">${u === undefined ? '…' : u ? 'Foto' : teamArt.has(n) && mainOf(n) ? 'Champion' : 'Initialen'}</small><button type="button" class="btn ghost sm" data-pic="${esc(n)}">Ändern</button></li>`; }).join('')}</ul></section>`;
}

// ---------- Head-to-Head ----------
// Nur bereits synchronisierte Daten: Challenge-Zeiträume aus meta/challenge (Hauptaccounts), LAN-Woche aus stats.matches. Nie gemischt.
const H2H_P = [['recent','Weitere erfasste Spiele'],['ch', 'Gesamte Challenge'], ['30', 'Letzte 30 Tage'], ['7', 'Letzte 7 Tage'], ['lan', 'LAN-Woche'], ['custom', 'Eigener Bereich']];
const H2H_ROLE = [['', 'Alle Rollen'], ['T', 'Top'], ['J', 'Jungle'], ['M', 'Mid'], ['B', 'Bot'], ['U', 'Support']];
function h2hGames(n, src) {
  if (src === 'lan'||src==='recent') {
    const M = (S.stats && S.stats.matches && S.stats.matches[riotOf(n)]) || {};
    return Object.entries(M).map(([id, m]) => H.fromStats(id, m)).filter((x) => x.q);
  }
  const p = chPlayers().find((x) => x.n === n); return p ? p.list : [];
}
function h2hSel() {
  const [a = '', b = ''] = routeArg().split('/');
  let A = nameOf(a) || '', B = nameOf(b) || '';
  if (!a && !b && !S.h2hClr && NAMES.includes(S.me)) A = S.me;
  if (B === A) B = '';
  return [A, B];
}
const h2hGo = (A, B) => { const h = '#duell' + (A || B ? '/' + (A ? idOf(A) : '-') + (B ? '/' + idOf(B) : '') : ''); if (location.hash !== h) location.hash = h; else render(true); };
const ymd = (t) => { const b = CH.berlin(t); return `${b.y}-${p2(b.mo)}-${p2(b.d)}`; };
const ymdTs = (s, plus = 0) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? CM.berlinTs(+m[1], +m[2], +m[3] + plus, 0, 0) : NaN; };
function h2hRange() {
  const k = S.h2hP || 'recent', c = S.h2hC || {}, from = ymdTs(c.from), to = ymdTs(c.to, 1);
  if(k==='recent')return {k,src:'recent',from:0,to:Date.now()+1}
  return { k, ...H.range(k, Date.now(), { start: CHS.start, end: CHS.end }, { start: T_ARRIVE, end: T_LEAVE }, Number.isFinite(from) && Number.isFinite(to) ? { from, to } : null) };
}
const hhDT = (t) => chDate(t, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const hhN = (x, n = 1) => (x == null ? '–' : x.toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n }));
const hhPct = (x) => (x == null ? '–' : hhN(x * 100) + ' %');
const hhDots = (l) => (l.length ? `<span class="hh-dots" aria-label="Letzte ${l.length}: ${l.map((w) => (w ? 'Sieg' : 'Niederlage')).join(', ')}">${l.map((w) => `<i class="${w ? 'w' : 'l'}" aria-hidden="true">${w ? 'S' : 'N'}</i>`).join('')}</span>` : '–');
const hhDur = (s) => (s ? `${Math.floor(s / 60)}:${p2(Math.round(s % 60))}` : '–');
function viewDuel(v) {
  if (!featVisible('h2h')) return lockedView(v, 'h2h');
  const [A, B] = h2hSel(), q = S.h2hQ === 'f' ? 'f' : 's', R = h2hRange(), now = Date.now();
  loadPics([A, B].filter(Boolean).map(idOf));
  const opt = (cur, other) => `<option value="">Spieler wählen</option>${NAMES.map((n) => `<option value="${esc(n)}"${n === cur ? ' selected' : ''}${n === other ? ' disabled' : ''}>${esc(n)}</option>`).join('')}`;
  const prof = (n, side) => {
    if (!n) return `<div class="hh-p ${side} empty"><span class="ava lg"></span><b>?</b></div>`;
    const p = profOf(n);
    return `<div class="hh-p ${side}" style="--c:${colorOf(n)}">${picAva(n, 'ava lg')}<b>${esc(n)}</b>${p.nick ? `<i class="muted">„${esc(p.nick)}“</i>` : ''}
      <span class="hh-roles">${p.main ? roleChip(p.main, 'main') : ''}${roleChip(p.second)}${p.fill ? '<span class="role-chip">Fill</span>' : ''}</span></div>`;
  };
  const bounds = R.src==='recent'?'Letzte synchronisierte Spiele':R.from >= R.to ? '' : R.k === 'custom' ? `${chDate(R.from)} bis ${chDate(R.to - 1)}` : `${hhDT(R.from)} bis ${R.to >= now ? 'jetzt' : hhDT(R.to)}`;
  const custom = R.k === 'custom' ? `<div class="hh-cust"><label>Von <input type="date" id="hhFrom" min="${ymd(CHS.start)}" max="${ymd(CHS.end - 1)}" value="${esc((S.h2hC || {}).from || '')}"></label><label>Bis <input type="date" id="hhTo" min="${ymd(CHS.start)}" max="${ymd(CHS.end - 1)}" value="${esc((S.h2hC || {}).to || '')}"></label></div>` : '';
  let body = '';
  if (!A || !B) body = `<section class="frame hh-empty"><p>${!A && !B ? 'Wähle zwei Spieler aus.' : 'Wähle noch einen zweiten Spieler.'}</p></section>`;
  else {
    const empty = R.from >= R.to || R.from > now
      ? (R.src === 'lan' ? `Die LAN-Woche beginnt am ${chDate(T_ARRIVE)} um ${chAt(T_ARRIVE)} Uhr. Vorher gibt es hier keine LAN-Spiele.` : R.src==='ch'&&now < CHS.start ? `Die Challenge startet am ${chDate(CHS.start)} um ${chAt(CHS.start)} Uhr. Vorher gibt es hier noch keine Spiele.` : 'In diesem Zeitraum gibt es keine Spiele.')
      : '';
    const gA = h2hGames(A, R.src), gB = h2hGames(B, R.src);
    body = h2hContext(A, B, q, R) + (empty ? `<section class="frame hh-empty"><p>${esc(empty)}</p></section>` : h2hCompare(A, B, H.within(gA, R, q), H.within(gB, R, q), q, R) + h2hDuels(A, B, H.within(gA, R), H.within(gB, R)));
  }
  v.innerHTML = `<section class="page-head"><a href="#statistik">← Statistik</a><h1>Head-to-Head</h1><p class="muted small">Wer carried hier eigentlich wen?</p></section>${previewBar('h2h')}
    <section class="frame hh-pick">
      <div class="hh-vs">${prof(A, 'a')}<span class="hh-vsx" aria-hidden="true">VS</span>${prof(B, 'b')}</div>
      <div class="hh-sel"><label class="vh" for="hhA">Spieler A</label><select id="hhA">${opt(A, B)}</select>
        <button type="button" class="btn ghost sm" id="hhSwap" ${A || B ? '' : 'disabled'} aria-label="Seiten tauschen">⇄ Tauschen</button>
        <label class="vh" for="hhB">Spieler B</label><select id="hhB">${opt(B, A)}</select></div>
      <div class="hh-acts"><button type="button" class="btn ghost sm" id="hhClr" ${A || B ? '' : 'disabled'}>Auswahl löschen</button><button type="button" class="btn ghost sm" id="hhShare" ${A && B ? '' : 'disabled'}>Link kopieren</button></div>
    </section>
    <section class="hh-ctl">
      <div class="seg" aria-label="Queue">${[['s', 'Solo/Duo'], ['f', 'Flex']].map(([k, t]) => `<button type="button" data-hq="${k}" class="${q === k ? 'on' : ''}" aria-pressed="${q === k}">${t}</button>`).join('')}</div>
      <div class="hh-per"><label class="vh" for="hhP">Zeitraum</label><select id="hhP">${H2H_P.map(([k, t]) => `<option value="${k}"${R.k === k ? ' selected' : ''}>${t}</option>`).join('')}</select>${custom}</div>
      ${bounds ? `<p class="muted small hh-b">${esc(bounds)}${R.src !== 'ch' ? ' · nur Ranked-Spiele der Hauptaccounts' : ' · gewertete Challenge-Spiele der Hauptaccounts'}</p>` : ''}
    </section>
    ${body}`;
  const sel = (k) => $('#hh' + k).value;
  $('#hhA').onchange = () => { S.h2hClr = false; h2hGo(sel('A'), sel('B')); };
  $('#hhB').onchange = () => { S.h2hClr = false; h2hGo(sel('A'), sel('B')); };
  $('#hhSwap').onclick = () => h2hGo(B, A);
  $('#hhClr').onclick = () => { S.h2hClr = true; h2hGo('', ''); };
  $('#hhShare').onclick = async () => {
    const url = location.href.split('#')[0] + '#duell/' + idOf(A) + '/' + idOf(B);
    try { await navigator.clipboard.writeText(url); toast('Link kopiert. Öffnen können ihn nur angemeldete Mitglieder.'); } catch { prompt('Link zum Kopieren:', url); }
  };
  v.querySelectorAll('[data-hq]').forEach((b) => (b.onclick = () => { S.h2hQ = b.dataset.hq; render(true); }));
  $('#hhP').onchange = (e) => { S.h2hP = e.target.value; if (S.h2hP === 'custom' && !S.h2hC) S.h2hC = { from: ymd(Math.max(CHS.start, Math.min(now, CHS.end - 1) - 7 * 864e5)), to: ymd(Math.min(now, CHS.end - 1)) }; render(true); };
  ['From', 'To'].forEach((k) => { const el = $('#hh' + k); if (el) el.onchange = () => { S.h2hC = { from: $('#hhFrom').value, to: $('#hhTo').value }; render(true); }; });
  const rf = $('#hhRole'); if (rf) rf.onchange = () => { S.h2hRole = rf.value; render(true); };
  v.querySelectorAll('[data-hhmore]').forEach((b) => (b.onclick = () => { S.h2hMore = { ...(S.h2hMore || {}), [b.dataset.hhmore]: true }; render(true); }));
}
// Kontext: offizielle Werte aus Rangliste und Community, klar getrennt vom Vergleich
function h2hContext(A, B, q, R) {
  const P = chPlayers(), pa = P.find((x) => x.n === A), pb = P.find((x) => x.n === B);
  const rank = (p, n) => { const r = p ? chRank(p, q) : (accOf(n) || {})[q === 'f' ? 'flex' : 'solo']; const t = (p && p.cur && p.cur.t) || (S.stats && S.stats.updatedAt); return `${esc(rankTxt(r))}${t ? `<small>Stand ${esc(fmtD(t))}</small>` : ''}`; };
  let score = null;
  if (R.k === 'ch' && Date.now() >= CHS.start) {
    const st = chStand(q), one = (n) => { const r = st.rows.find((x) => x.n === n); if (!r) return '–'; return r.q ? `${CH.fmtScore(r.score)}<small>Platz ${r.place}</small>` : `${CH.fmtScore(r.score)}<small>noch nicht qualifiziert (${r.g} von ${CHS.min} Spielen)</small>`; };
    score = [one(A), one(B)];
  }
  const ovr = (n) => { const c = cardData(n); return c.o == null ? '–' : `${c.o}<small>${esc(c.ed)}</small>`; };
  const pr = (n) => { const x = prPlace(idOf(n)); return x ? `Platz ${x.p}<small>${esc(x.name)}</small>` : '–'; };
  const row = (t, a, b) => `<div class="hh-r ctx"><span class="hh-l">${t}</span><div class="hh-v a"><b>${a}</b></div><div class="hh-v b"><b>${b}</b></div></div>`;
  return `<section class="frame hh-sec"><h2>Kontext <small class="muted">aus Rangliste und Community</small></h2>
    ${row(`Aktueller Rang ${CH.QUEUE_NAME[q]}`, rank(pa, A), rank(pb, B))}
    ${R.src === 'ch' ? (score ? row(`pYo Score ${CH.QUEUE_NAME[q]} (offiziell)`, score[0], score[1]) : `<p class="muted small hh-note">Der offizielle pYo Score steht nur bei „Gesamte Challenge“${Date.now() < CHS.start ? ' und ab dem Start der Challenge' : ''}. Aus kürzeren Zeiträumen wird kein Score berechnet.</p>`) : ''}
    <h3 class="hh-h3">Veröffentlichte Community-Werte</h3>
    ${row('OVR (Spielerkarte)', ovr(A), ovr(B))}${row('Power Ranking', pr(A), pr(B))}
  </section>`;
}
// E1: alle Spiele beider Spieler im Zeitraum, unabhängig voneinander
function h2hCompare(A, B, gA0, gB0, q, R) {
  const role = S.h2hRole || '';
  const gA = role ? gA0.filter((x) => x.pos === role) : gA0, gB = role ? gB0.filter((x) => x.pos === role) : gB0;
  const a=H.summary(gA), b=H.summary(gB), ax=gameExtras(gA), bx=gameExtras(gB);
  const cov = (m, s) => (m.n < s.g && s.g ? `<small>aus ${m.n} von ${s.g} Spielen</small>` : '');
  const small = (s) => (s.g < 10 ? `<small class="hh-small">kleine Stichprobe</small>` : '');
  const bars = (x, y, max) => { const M = max ?? Math.max(x || 0, y || 0); return M > 0 ? [x == null ? null : x / M, y == null ? null : y / M] : [null, null]; };
  const row = (t, va, vb, ba, bb, ea = '', eb = '') => `<div class="hh-r"><span class="hh-l">${t}</span>
    <div class="hh-v a"><b>${va}</b>${ea}${ba != null ? `<i class="hh-bar"><i style="width:${Math.round(ba * 100)}%"></i></i>` : ''}</div>
    <div class="hh-v b"><b>${vb}</b>${eb}${bb != null ? `<i class="hh-bar"><i style="width:${Math.round(bb * 100)}%"></i></i>` : ''}</div></div>`;
  const num = (t, x, y, f, max, ex = ['', '']) => { const [p, r] = bars(x, y, max); return row(t, f(x), f(y), p, r, ex[0], ex[1]); };
  const kd = (s) => (s.kdaN ? `${hhN(s.k)} / ${hhN(s.d)} / ${hhN(s.a)}` : '–');
  const ratio = (s) => (s.ratio == null ? '–' : s.ratio === 'perfect' ? 'Ohne Tod' : hhN(s.ratio, 2));
  const raw = (s) => (s.kdaN ? `<small>(${s.K} + ${s.A}) / ${s.D}</small>` : '');
  const rv = (s) => (typeof s.ratio === 'number' ? s.ratio : null);
  const champs = (s) => (s.champs.length ? `<ul class="hh-ch">${s.champs.map((c) => `<li>${champIcon(c.c, 'ci sm')}<span>${esc(champName(c.c))}</span><small>${c.g} Sp. · ${chPct(c.w, c.g)}</small></li>`).join('')}</ul>` : '–');
  const both = a.g + b.g;
  return `<section class="frame hh-sec"><h2>Im Vergleich <small class="muted">${CH.QUEUE_NAME[q]} · alle Spiele im Zeitraum, auch ohne einander</small></h2>
    <div class="hh-tools"><label for="hhRole" class="small">Rolle</label><select id="hhRole">${H2H_ROLE.map(([k, t]) => `<option value="${k}"${role === k ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
    ${!both ? `<p class="muted">Keiner von euch hat in diesem Zeitraum ${role ? 'auf dieser Rolle ' : ''}${CH.QUEUE_NAME[q]} gespielt.</p>` : `
    <div class="hh-r hh-head"><span class="hh-l"></span><div class="hh-v a"><b>${esc(A)}</b>${small(a)}</div><div class="hh-v b"><b>${esc(B)}</b>${small(b)}</div></div>
    ${num('Spiele', a.g, b.g, String)}
    ${num('Verschiedene Champions',ax.pool,bx.pool,String)}
    ${num('Spielstunden',ax.duration,bx.duration,x=>x==null?'–':hhN(x/3600))}
    ${num('Längstes Spiel',ax.longest,bx.longest,hhDur)}
    ${num('Längste Niederlagenserie',ax.worst,bx.worst,String)}
    ${num('Kills gesamt',a.K,b.K,String)}${num('Tode gesamt',a.D,b.D,String)}${num('Assists gesamt',a.A,b.A,String)}
    ${num('Siege', a.w, b.w, String)}
    ${num('Niederlagen', a.l, b.l, String)}
    ${num('Winrate', a.wr, b.wr, hhPct, 1)}
    ${row('K / D / A pro Spiel', kd(a), kd(b), null, null)}
    ${(() => { const [p, r] = rv(a) == null || rv(b) == null ? [null, null] : bars(rv(a), rv(b)); return row('KDA-Verhältnis', ratio(a), ratio(b), p, r, raw(a), raw(b)); })()}
    ${num('CS pro Minute', a.csm.v, b.csm.v, (x) => hhN(x), null, [cov(a.csm, a), cov(b.csm, b)])}
    ${num('Schaden an Champions pro Minute', a.dpm.v, b.dpm.v, (x) => hhN(x, 0), null, [cov(a.dpm, a), cov(b.dpm, b)])}
    ${num('Vision Score pro Minute', a.vpm.v, b.vpm.v, (x) => hhN(x, 2), null, [cov(a.vpm, a), cov(b.vpm, b)])}
    ${num('Kill-Beteiligung', a.kp.v, b.kp.v, hhPct, 1, [cov(a.kp, a), cov(b.kp, b)])}
    ${num('Längste Siegesserie', a.streak, b.streak, String)}
    ${row('Letzte 10 <small>(neueste rechts)</small>', hhDots(a.last10), hhDots(b.last10), null, null)}
    ${row('Meistgespielt', champs(a), champs(b), null, null)}
    <details class="hh-f"><summary>So wird gerechnet</summary><p class="small">KDA = (Kills + Assists) / Tode, über alle Spiele summiert; ohne Tod steht „Ohne Tod“. Werte pro Minute = Summe der Kennzahl / Summe der Spielminuten. CS = Lane- und Jungle-Minions. Kill-Beteiligung = (Kills + Assists) / Kills des eigenen Teams, nur Spiele mit bekannten Team-Kills über 0. Fehlende Werte zählen nicht als 0, dann steht „aus n von N Spielen“ dabei. Unter zehn Spielen sind die Zahlen wenig aussagekräftig. Unterschiedliche Rollen haben naturgemäß andere Werte, zum Beispiel weniger CS auf Support.</p></details>`}
  </section>`;
}
// E2: nur identische Match-IDs (beide Queues)
function h2hDuels(A, B, gA, gB) {
  const d = H.duels(gA, gB), more = S.h2hMore || {};
  const li = (x, kind) => {
    const res = kind === 't' ? (x.a.w ? 'Sieg' : 'Niederlage') : `${esc(x.a.w ? A : B)} gewinnt`;
    return `<li class="${kind === 't' ? (x.a.w ? 'w' : 'l') : x.a.w ? 'wa' : 'wb'}"><span class="hh-dt">${esc(fmtD(x.t))}</span><span class="hh-qn">${CH.QUEUE_NAME[x.q] || ''}</span>
      <span class="hh-cc">${champIcon(x.a.c, 'ci xs')}<span>${esc(champName(x.a.c))}</span><i>${kind === 't' ? '+' : 'vs'}</i>${champIcon(x.b.c, 'ci xs')}<span>${esc(champName(x.b.c))}</span></span>
      <span class="hh-du">${hhDur(x.dur)}</span><b class="hh-res">${res}</b></li>`;
  };
  const list = (L, kind) => { const all = more[kind], show = all ? L : L.slice(0, 5); return `<ol class="hh-ml">${show.map((x) => li(x, kind)).join('')}</ol>${L.length > show.length ? `<button type="button" class="btn ghost sm" data-hhmore="${kind}">Alle ${L.length} anzeigen</button>` : ''}`; };
  const T = d.together, V = d.against, none = !T.g && !V.g;
  let fun = '';
  if (T.g >= 5 && T.wr < 0.4) fun = 'Vielleicht solltet ihr doch öfter getrennt queuen.';
  else if (T.g >= 5 && T.wr >= 0.65) fun = 'Vielleicht solltet ihr doch öfter zusammen queuen.';
  return `<section class="frame hh-sec"><h2>Direkte Duelle <small class="muted">nur Spiele, in denen ihr beide wart · Solo/Duo und Flex</small></h2>
    ${none ? '<p class="hh-none">Ihr habt euch in diesem Zeitraum noch nicht auf der Kluft getroffen.</p>' : `
    <p class="hh-line">${esc(H.line(d, A, B))}${fun ? ` <i class="muted">${esc(fun)}</i>` : ''}</p>
    <div class="hh-duo">
      <div class="hh-box"><h3>Miteinander</h3>${T.g ? `<p class="hh-big"><b>${T.w}</b> ${T.w === 1 ? 'Sieg' : 'Siege'} · <b>${T.l}</b> ${T.l === 1 ? 'Niederlage' : 'Niederlagen'}</p><p class="small">Gemeinsame Winrate ${hhPct(T.wr)} aus ${T.g} ${T.g === 1 ? 'Spiel' : 'Spielen'}${T.g < 10 ? ' · kleine Stichprobe' : ''}</p>${list(T.list, 't')}` : '<p class="muted small">Noch kein gemeinsames Spiel im selben Team.</p>'}</div>
      <div class="hh-box"><h3>Gegeneinander</h3>${V.g ? `<p class="hh-big">${esc(A)} <b>${V.a}</b> : <b>${V.b}</b> ${esc(B)}</p><p class="small">${V.g} ${V.g === 1 ? 'Spiel' : 'Spiele'} in verschiedenen Teams (nicht unbedingt auf derselben Lane)</p>${list(V.list, 'v')}` : '<p class="muted small">Noch kein Spiel gegeneinander.</p>'}</div>
    </div>`}
    ${d.bad ? `<p class="muted small">${d.bad} ${d.bad === 1 ? 'Partie' : 'Partien'} mit widersprüchlichen Daten ausgeschlossen (unvollständig).</p>` : ''}
  </section>`;
}

// ---------- Zweitaccounts ein/aus (gilt für Rangliste, LP-Verlauf und Statistik, pro Gerät) ----------
const withAlts = () => !!lsGet('dk27-alts');
const altToggle = () => `<label class="alt-tg"><input type="checkbox" id="altTg" ${withAlts() ? 'checked' : ''}><span class="sw"></span>Zweitaccounts mitzählen</label>`;
function bindAltToggle() { const t = $('#altTg'); if (t) t.onchange = () => { lsSet('dk27-alts', t.checked); render(true); }; }
const acctsOf = (n) => [riotOf(n), ...(withAlts() ? altsOf(n) : [])].filter(Boolean);
function playerAgg(n) {
  const base = playerStats(n);
  if (!withAlts() || !altsOf(n).length || !base || base.error) return base;
  const champs = {}; let gs = 0, gf = 0;
  for (const id of acctsOf(n)) {
    const a = S.stats && S.stats.accounts && S.stats.accounts[id]; if (!a || a.error) continue;
    gs += a.gainSolo || 0; gf += a.gainFlex || 0;
    for (const [c, x] of Object.entries(a.champs || {})) { const y = champs[c] || (champs[c] = { g: 0, w: 0, k: 0, d: 0, a: 0 }); for (const k of ['g', 'w', 'k', 'd', 'a']) y[k] += x[k] || 0; }
  }
  return statsFrom({ ...base, champs, gainSolo: gs, gainFlex: gf });
}

// ---------- Gerade im Spiel: gruppiert nach Spiel, innerhalb eines Spiels nach Team ----------
function liveGroups() {
  const by = {};
  for (const [n, g] of Object.entries(liveGames())) {
    const k = g.game || 'x' + n; const G = by[k] || (by[k] = { g, teams: {} });
    (G.teams[g.team || 0] || (G.teams[g.team || 0] = [])).push(n);
  }
  return Object.values(by).map((G) => ({ ...G, n: Object.values(G.teams).flat().length })).sort((a, b) => b.n - a.n || (a.g.start || 0) - (b.g.start || 0));
}
function liveBlock() {
  const gs = liveGroups(); if (!gs.length) return '';
  const L = liveGames();
  return `<div class="lv">${gs.map(({ g, teams }) => `<div class="lv-g">
    <div class="lv-h"><i></i>${esc(QUEUES[g.queue] || 'Spiel')}${g.start ? ' · ' + Math.max(0, Math.round((Date.now() - g.start) / 60000)) + ' Min.' : ''}</div>
    <div class="lv-ts">${Object.values(teams).map((t) => `<div class="lv-t">${t.map((n) => `<span class="lv-p" title="${esc(L[n].acct || '')}">${L[n].champ ? champIcon(L[n].champ, 'ci sm') : ava(n, 'ava sm')}<b>${esc(n)}</b></span>`).join('')}</div>`).join('<span class="lv-vs">gegen</span>')}</div>
  </div>`).join('<span class="lv-sep" aria-hidden="true"></span>')}</div>`;
}

// Eigene Seite für die Admin-Vorschau. Der Ranked-Abgleich bleibt unabhängig.
async function viewChaos(v) {
  if (!isAdmin()) return
  const accounts = NAMES.map(name=>({name,main:riotOf(name),alts:altsOf(name)}))
  const roster = JSON.stringify([accounts,S.fun.mains])
  if (v.querySelector('#chaos') && S.arRoster === roster) return
  const loading = document.createElement('p')
  loading.className = 'muted'
  loading.textContent = 'ARAM Chaos wird geladen …'
  v.replaceChildren(loading)
  try {
    const {renderChaos} = await import('../lan/aram-ui.mjs?v=85')
    if (!loading.isConnected || route() !== 'aram' || !isAdmin()) return
    S.arRoster = roster
    S.arState ??= {}
    renderChaos(v, {names:NAMES,esc,ava,champName,champIcon,me:S.me,state:S.arState,
      accounts, editAccount:n=>{if(isAdmin() && route()==='aram' && NAMES.includes(n))accountsDlg(n)},
      limits:{from:CHS.start,until:CHS.end,start:T_ARRIVE,end:T_LEAVE}})
  } catch (error) {
    if (route() !== 'aram' || !isAdmin()) return
    console.warn('ARAM Chaos', error)
    v.innerHTML = '<p class="muted">Vorschau konnte nicht geladen werden.</p><button class="btn ghost" type="button" id="arRetry">Erneut versuchen</button>'
    $('#arRetry').onclick = () => viewChaos(v)
  }
}

// ---------- Statistik ----------
const POS_DE = { TOP: 'Top', JUNGLE: 'Jungle', MIDDLE: 'Mid', BOTTOM: 'Bot', UTILITY: 'Support' };
function statGames() {
  const scope=S.stScope||'ch'
  if(scope==='ch'){
    const games=new Map()
    for(const p of chPlayers())for(const x of p.list){
      if(x.t<CHS.start||x.t>=CHS.end||S.stQ==='solo'&&x.q!=='s'||S.stQ==='flex'&&x.q!=='f')continue
      const g=games.get(x.id)||{id:x.id,q:x.q==='s'?420:440,t:x.t,dur:x.dur||0,ps:[]}
      if(!g.ps.some(y=>y.n===p.n))g.ps.push({...x,n:p.n,rid:p.rid,pos:({T:'TOP',J:'JUNGLE',M:'MIDDLE',B:'BOTTOM',U:'UTILITY'})[x.pos]||''})
      games.set(x.id,g)
    }
    return [...games.values()].sort((a,b)=>a.t-b.t).map(g=>({...g,teams:[g.ps.filter(p=>p.w),g.ps.filter(p=>!p.w)].filter(a=>a.length)}))
  }
  const M = (S.stats && S.stats.matches) || {}, owner = {};
  for (const n of NAMES) for (const id of (scope==='lan'?[riotOf(n)]:acctsOf(n))) if(id)owner[id]=n;
  const q = S.stQ || 'all', games = {};
  for (const [rid, ms] of Object.entries(M)) {
    const n = owner[rid]; if (!n) continue;
    for (const [mid, m] of Object.entries(ms || {})) {
      if(![420,440].includes(m[5])||scope==='lan'&&!(m[6]>=T_ARRIVE&&m[6]<T_LEAVE))continue
      if (q !== 'all' && m[5] !== (q === 'solo' ? 420 : 440)) continue;
      const G = games[mid] || (games[mid] = { id: mid, q: m[5], t: m[6] || 0, dur: m[7] || 0, ps: [] });
      if (G.ps.some((p) => p.n === n)) continue;
      G.ps.push({ n, rid, c: m[0], w: m[1], k: m[2] || 0, d: m[3] || 0, a: m[4] || 0, pos: m[9] || '', dmg: m[10], cs: m[11], vis: m[12], multi: m[13] || 0 });
    }
  }
  // wer zusammen gewinnt oder verliert, war im selben Team
  return Object.values(games).sort((a, b) => a.t - b.t).map((G) => ({ ...G, teams: [G.ps.filter((p) => p.w), G.ps.filter((p) => !p.w)].filter((t) => t.length) }));
}
const pairKey = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
const bump = (o, k, w) => { const x = o[k] || (o[k] = { g: 0, w: 0 }); x.g++; x.w += w ? 1 : 0; return x; };
function statCalc(games) {
  const P = {}, pairs = {}, vs = {}, stack = {}, combos = {}, champs = {}, trios = {}, tod = {};
  for (const G of games) {
    for (const p of G.ps) {
      const x = P[p.n] || (P[p.n] = { n: p.n, g: 0, w: 0, k: 0, d: 0, a: 0, dur: 0, champs: {}, pos: {}, seq: [], mates: {}, solo: { g: 0, w: 0 }, grp: { g: 0, w: 0 } });
      x.g++; x.w += p.w; x.k += p.k; x.d += p.d; x.a += p.a; x.dur += G.dur; x.seq.push(p.w);
      bump(x.champs, p.c, p.w); if (p.pos) x.pos[p.pos] = (x.pos[p.pos] || 0) + 1;
      const c = champs[p.c] || (champs[p.c] = { c: p.c, g: 0, w: 0, who: {} }); c.g++; c.w += p.w; c.who[p.n] = (c.who[p.n] || 0) + 1;
      const h = new Date(G.t).getHours(); bump(tod, h >= 10 && h < 14 ? 0 : h >= 14 && h < 18 ? 1 : h >= 18 && h < 22 ? 2 : h >= 22 || h < 2 ? 3 : 4, p.w);
    }
    for (const t of G.teams) {
      const w = t[0].w; bump(stack, Math.min(5, t.length), w);
      for (const p of t) bump(t.length > 1 ? P[p.n].grp : P[p.n].solo, 'x', w);
      for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
        const a = t[i], b = t[j]; bump(pairs, pairKey(a.n, b.n), w);
        bump(P[a.n].mates, b.n, w); bump(P[b.n].mates, a.n, w);
        const ca = a.n + ':' + a.c, cb = b.n + ':' + b.c; bump(combos, ca < cb ? ca + '|' + cb : cb + '|' + ca, w);
        for (let k = j + 1; k < t.length; k++) bump(trios, [a.n, b.n, t[k].n].sort().join('|'), w);
      }
    }
    if (G.teams.length === 2) for (const a of G.teams[0]) for (const b of G.teams[1]) { const x = vs[pairKey(a.n, b.n)] || (vs[pairKey(a.n, b.n)] = { g: 0, wins: {} }); x.g++; x.wins[a.n] = (x.wins[a.n] || 0) + 1; }
  }
  for (const x of Object.values(P)) {
    let cw = 0, cl = 0; x.ws = 0; x.ls = 0;
    for (const w of x.seq) { if (w) { cw++; cl = 0; } else { cl++; cw = 0; } x.ws = Math.max(x.ws, cw); x.ls = Math.max(x.ls, cl); }
    x.solo = x.solo.x || { g: 0, w: 0 }; x.grp = x.grp.x || { g: 0, w: 0 };
  }
  return { P, pairs, vs, stack, combos, champs, trios, tod };
}
const wrCell = (x) => `<span class="wr" style="--w:${pct(x.w, x.g)}%">${pct(x.w, x.g)} %</span>`;
const minG = (o) => { const v = Object.values(o); return v.filter((x) => x.g >= 3).length >= 3 ? 3 : v.filter((x) => x.g >= 2).length >= 3 ? 2 : 1; };
function bestOf(o, dir, n = 5) {
  const m = minG(o);
  return Object.entries(o).filter(([, x]) => x.g >= m).sort((a, b) => dir * (pct(b[1].w, b[1].g) - pct(a[1].w, a[1].g)) || b[1].g - a[1].g).slice(0, n);
}
const names2 = (k) => k.split('|').map((n) => `<span class="st-n">${ava(n, 'ava xs')}${esc(n)}</span>`).join('<i class="plus">+</i>');
const statScopes=[['ch','Challenge'],['lan','LAN-Woche'],['recent','Weitere Spiele']]
const statQueues=[['all','Alle'],['solo','Solo/Duo'],['flex','Flex']]
const statSections=[['overview','Übersicht'],['team','Teamplay'],['records','Rekorde']]
function statTabs(key,options,active,label) {
  return `<div class="ar-seg rk-${key}" role="group" aria-label="${label}">${options.map(([k,t])=>
    `<button type="button" data-${key}="${k}" aria-pressed="${active===k}">${t}</button>`).join('')}</div>`
}
function statHeader(scope,q,stamp) {
  const caption=scope==='ch'?'Challenge · Hauptaccounts':scope==='lan'?'LAN-Woche · Hauptaccounts':'Letzte Ranked-Spiele · Überschneidungen möglich'
  return `<div class="ar ranked-top"><header class="ar-hero rk-hero">
    <div><h1>League <em>Statistik</em></h1><p>${caption}${stamp?' · Stand '+ago(stamp):''}</p></div>
    ${statTabs('q',statQueues,q,'Wertung')}</header>
    ${statTabs('period',statScopes,scope,'Zeitraum')}
    ${scope==='recent'?altToggle():''}
    </div>${duelLauncher()}`
}
const statKey=(options,id,fallback)=>options.some(([k])=>k===id)?id:fallback
function viewStats(v) {
  const [scopeArg,queueArg] = routeArg().split('/')
  S.stScope=statKey(statScopes,scopeArg,S.stScope||'ch')
  S.stQ=statKey(statQueues,queueArg,S.stQ||'all')
  const section=S.stSection||'overview'

  const st = S.stats, q = S.stQ;
  const games = statGames(), C = statCalc(games);
  const together = games.filter((G) => G.teams.some((t) => t.length > 1));
  const grpW = together.reduce((s, G) => { for (const t of G.teams) if (t.length > 1) { s.g++; s.w += t[0].w; } return s; }, { g: 0, w: 0 });
  const allP = games.flatMap((G) => G.ps);
  const tot = allP.reduce((s, p) => ({ k: s.k + p.k, d: s.d + p.d, w: s.w + p.w }), { k: 0, d: 0, w: 0 });
  const hours = Math.round(games.reduce((s, G) => s + G.dur, 0) / 3600);
  const pentas = allP.filter((p) => p.multi >= 5).length, quadras = allP.filter((p) => p.multi === 4).length;
  const ppl = Object.values(C.P).sort((a, b) => b.g - a.g);
  const players = NAMES.filter((n) => C.P[n]);
  const source=S.stScope
  const head=statHeader(source,q,(source==='ch'?S.ch:st)?.updatedAt)
  if(!games.length){
    const note=source==='lan' && Date.now()<T_ARRIVE?'Die LAN-Woche startet am 29. März 2027 um 15 Uhr.':'Noch keine Spiele für diese Auswahl.'
    v.innerHTML=head+`<section class="frame st-empty"><p class="muted">${note}</p></section>`
    bindStats(v)
    return
  }

  // Kennzahlen
  const knownTime=games.filter(g=>g.dur>0).length
  const kpi=leagueNumbers([
    ['Spiele',games.length.toLocaleString('de-DE'),players.length+' aktive Spieler'],
    ['Winrate zusammen',grpW.g?pct(grpW.w,grpW.g)+' %':'–',together.length+' gemeinsame Spiele'],
    ['Champions',Object.keys(C.champs).length,tot.k.toLocaleString('de-DE')+' Kills'],
    ['Spielzeit',knownTime?hours+' h':'–',knownTime<games.length?'Dauer für '+knownTime+' von '+games.length+' Spielen':source==='ch'?'Alle erfassten Partien':pentas+' Penta · '+quadras+' Quadra']
  ])
  const navigation=`<div class="ar rk-nav">${statTabs('section',statSections,section,'Statistikbereich')}</div>`
  // Duo-Matrix
  const cell = (a, b) => { if (a === b) return '<td class="self"></td>'; const x = C.pairs[pairKey(a, b)]; if (!x) return '<td class="nil"></td>'; const r = x.w / x.g; return `<td style="--h:${Math.round(r * 120)}" title="${esc(a)} + ${esc(b)}: ${x.w} Siege aus ${x.g} Spielen"><b>${pct(x.w, x.g)}</b><small>${x.g}</small></td>`; };
  const mx = players.length > 1 ? `<div class="mx-wrap"><table class="mx"><thead><tr><th></th>${players.map((n) => `<th><span>${esc(n)}</span></th>`).join('')}</tr></thead>
    <tbody>${players.map((a) => `<tr><th>${ava(a, 'ava xs')}${esc(a)}</th>${players.map((b) => cell(a, b)).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const duoList = (dir) => { const l = bestOf(C.pairs, dir); return l.length ? `<ol class="st-list">${l.map(([k, x]) => `<li><span class="st-who">${names2(k)}</span>${wrCell(x)}<small>${x.g} Sp.</small></li>`).join('')}</ol>` : '<p class="muted small">Noch keine gemeinsamen Spiele.</p>'; };
  const trioL = bestOf(C.trios, 1, 5);
  const comboL = bestOf(C.combos, 1, 8);
  const combo = (k) => k.split('|').map((s) => { const [n, c] = s.split(':'); return `<span class="st-n">${champIcon(c, 'ci xs')}<span>${esc(n)} <small>${esc(champName(c))}</small></span></span>`; }).join('<i class="plus">+</i>');
  const SL = ['', 'Allein', 'Duo', '3er', '4er', '5er'];
  const stackRows = [1, 2, 3, 4, 5].filter((s) => C.stack[s]).map((s) => `<div class="bar-r"><span>${SL[s]}</span><div class="bar"><i style="width:${pct(C.stack[s].w, C.stack[s].g)}%"></i></div><b>${pct(C.stack[s].w, C.stack[s].g)} %</b><small>${C.stack[s].g} Sp.</small></div>`).join('');
  const TOD = ['10–14 Uhr', '14–18 Uhr', '18–22 Uhr', '22–2 Uhr', '2–10 Uhr'];
  const todRows = TOD.map((t, i) => (C.tod[i] ? `<div class="bar-r"><span>${t}</span><div class="bar"><i style="width:${pct(C.tod[i].w, C.tod[i].g)}%"></i></div><b>${pct(C.tod[i].w, C.tod[i].g)} %</b><small>${C.tod[i].g} Sp.</small></div>` : '')).join('');
  const columns = {
    games:['Spiele',x=>x.g], rate:['Winrate',x=>x.w/x.g,x=>pct(x.w,x.g)+' %'],
    kda:['KDA',x=>(x.k+x.a)/Math.max(x.d,1),x=>kdaOf(x.k,x.d,x.a).replace('.',',')],
    champs:['Champions',x=>Object.keys(x.champs).length], wins:['Siege',x=>x.w],
    streak:['Siegesserie',x=>x.ws], kills:['Kills',x=>x.k], assists:['Assists',x=>x.a]
  }
  const key=Object.hasOwn(columns,S.stSort)?S.stSort:'games'
  const visible=[key,...['games','rate','kda','champs','wins'].filter(k=>k!==key)].slice(0,5)
  const value=columns[key][1]
  const sorted=ppl.slice().sort((a,b)=>value(b)-value(a)||b.g-a.g||a.n.localeCompare(b.n,'de'))
  const list=`<div class="ar rk-list"><section class="ar-card ar-board">
    <div class="ar-toolbar"><h2>Spieler</h2><label class="ar-select"><span>Sortieren nach</span>
      <select id="rkSort">${Object.entries(columns).map(([k,[t]])=>`<option value="${k}" ${k===key?'selected':''}>${t}</option>`).join('')}</select>
    </label></div>
    <div class="ar-line ar-label"><span>#</span><span>Spieler</span>${visible.map(k=>`<span>${columns[k][0]}</span>`).join('')}<span>Letzte 10</span></div>
    ${sorted.map(x=>{
      const rank=1+sorted.findIndex(y=>value(y)===value(x))
      return `<button class="ar-line ar-row${x.n===S.me?' self':''}" type="button" data-p="${esc(x.n)}">
        <span class="ar-position p${rank}">${rank}</span><span class="ar-person">${ava(x.n)}<b>${esc(x.n)}</b></span>
        ${visible.map(k=>`<span class="ar-stat" aria-label="${columns[k][0]}">${(columns[k][2]||columns[k][1])(x)}</span>`).join('')}
        ${leagueForm(x.seq)}</button>`
    }).join('')}
  </section></div>`
  // Spieler-Tabelle
  const fav = (o) => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
  const pRows = sorted.map((x) => {
    const mates = Object.entries(x.mates); const most = mates.sort((a, b) => b[1].g - a[1].g)[0];
    const best = mates.filter(([, y]) => y.g >= 2).sort((a, b) => pct(b[1].w, b[1].g) - pct(a[1].w, a[1].g) || b[1].g - a[1].g)[0];
    const ch = Object.entries(x.champs).sort((a, b) => b[1].g - a[1].g)[0]; const pos = fav(x.pos);
    return `<tr data-p="${esc(x.n)}"><td>${ava(x.n, 'ava xs')} <b>${esc(x.n)}</b></td><td>${x.g}</td><td>${wrCell(x)}</td><td>${kdaOf(x.k, x.d, x.a)}</td>
      <td>${x.solo.g ? pct(x.solo.w, x.solo.g) + ' %' : '–'} <small class="muted">/</small> ${x.grp.g ? pct(x.grp.w, x.grp.g) + ' %' : '–'}</td>
      <td>${most ? `${esc(most[0])} <small class="muted">${most[1].g}×</small>` : '–'}</td><td>${best ? `${esc(best[0])} <small class="muted">${pct(best[1].w, best[1].g)} %</small>` : '–'}</td>
      <td>${ch ? `${champIcon(ch[0], 'ci xs')} <small class="muted">${ch[1].g}× · ${pct(ch[1].w, ch[1].g)} %</small>` : ''}</td><td>${pos ? POS_DE[pos[0]] || pos[0] : '–'}</td><td>${x.ws} / ${x.ls}</td></tr>`;
  }).join('');
  // Champions der Gruppe
  const chL = Object.values(C.champs).sort((a, b) => b.g - a.g || b.w - a.w).slice(0, 12);
  // Rekorde (einzelne Spiele)
  const rec = (lbl, f, fmt, min = true) => { let best = null; for (const G of games) for (const p of G.ps) { const v2 = f(p, G); if (v2 == null) continue; if (!best || (min ? v2 > best.v : v2 < best.v)) best = { v: v2, p, G }; } return best ? { lbl, ...best, txt: fmt(best.v) } : null; };
  const recs = [
    rec('Meiste Kills', (p) => p.k, (x) => x + ' Kills'),
    rec('Meiste Tode', (p) => p.d, (x) => x + ' Tode'),
    rec('Beste KDA', (p) => (p.k + p.a) / Math.max(1, p.d), (x) => x.toFixed(1) + ' KDA'),
    rec('Meiste Assists', (p) => p.a, (x) => x + ' Assists'),
    rec('Höchster Schaden', (p) => p.dmg || null, (x) => Math.round(x / 1000) + 'k Schaden'),
    rec('Meiste CS/Min', (p, G) => (p.cs != null && G.dur ? p.cs / (G.dur / 60) : null), (x) => x.toFixed(1) + ' CS/Min'),
    rec('Längstes Spiel', (p, G) => G.dur||null, (x) => Math.round(x / 60) + ' Min.'),
    rec('Schnellster Sieg', (p, G) => (p.w ? G.dur||null : null), (x) => Math.round(x / 60) + ' Min.', false),
  ].filter(Boolean);
  const streakW = ppl.slice().sort((a, b) => b.ws - a.ws)[0], streakL = ppl.slice().sort((a, b) => b.ls - a.ls)[0];
  const vsL = Object.entries(C.vs).sort((a, b) => b[1].g - a[1].g).slice(0, 6);

  v.innerHTML = head + kpi + navigation + `<div class="ranked-content">
  <div data-rk-panel="overview" ${section==='overview'?'':'hidden'}>${list}
  <details class="frame st-pl rk-more"><summary>Partner, Rollen und Serien</summary><div class="mx-wrap"><table class="ct"><thead><tr><th>Spieler</th><th>Spiele</th><th>Winrate</th><th>KDA</th><th>WR allein / zusammen</th><th>Meist mit</th><th>Bester Partner</th><th>Main</th><th>Rolle</th><th>Serie S / N</th></tr></thead><tbody>${pRows}</tbody></table></div></details></div>
  <div data-rk-panel="team" ${section==='team'?'':'hidden'}>
  <div class="st-grid">
    <section class="frame"><h2>Beste Duos</h2>${duoList(1)}</section>
    <section class="frame"><h2>Schlechteste Duos</h2>${duoList(-1)}</section>
    ${trioL.length ? `<section class="frame"><h2>Beste Trios</h2><ol class="st-list">${trioL.map(([k, x]) => `<li><span class="st-who">${names2(k)}</span>${wrCell(x)}<small>${x.g} Sp.</small></li>`).join('')}</ol></section>` : ''}
    <section class="frame"><h2>Winrate nach Gruppengröße</h2>${stackRows}</section>
  </div>
  ${mx ? `<section class="frame st-mx"><h2>Wer mit wem <small>Winrate zusammen · Spiele</small></h2>${mx}</section>` : ''}</div>
  <div data-rk-panel="records" ${section==='records'?'':'hidden'}><div class="st-grid">
    ${comboL.length ? `<section class="frame"><h2>Beste Champion-Kombis</h2><ol class="st-list">${comboL.map(([k, x]) => `<li><span class="st-who">${combo(k)}</span>${wrCell(x)}<small>${x.g} Sp.</small></li>`).join('')}</ol></section>` : ''}
    <section class="frame"><h2>Champions der Gruppe</h2><ol class="st-list">${chL.map((c) => `<li><span class="st-who">${champIcon(c.c, 'ci xs')}<span>${esc(champName(c.c))}<small class="muted"> · ${Object.entries(c.who).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n, k]) => esc(n) + (k > 1 ? ' ' + k + '×' : '')).join(', ')}</small></span></span>${wrCell(c)}<small>${c.g} Sp.</small></li>`).join('')}</ol></section>
    <section class="frame"><h2>Winrate nach Uhrzeit</h2>${todRows}</section>
    <section class="frame"><h2>Rekorde</h2><ul class="st-rec">${recs.map((r) => `<li><small>${r.lbl}</small><span>${champIcon(r.p.c, 'ci xs')}<b>${esc(r.p.n)}</b> ${r.txt}</span></li>`).join('')}
      ${streakW && streakW.ws > 1 ? `<li><small>Längste Siegesserie</small><span>${ava(streakW.n, 'ava xs')}<b>${esc(streakW.n)}</b> ${streakW.ws} Siege</span></li>` : ''}
      ${streakL && streakL.ls > 1 ? `<li><small>Längste Pechsträhne</small><span>${ava(streakL.n, 'ava xs')}<b>${esc(streakL.n)}</b> ${streakL.ls} Niederlagen</span></li>` : ''}</ul></section>
    ${vsL.length ? `<section class="frame"><h2>Gegeneinander</h2><ol class="st-list">${vsL.map(([k, x]) => { const [a, b] = k.split('|'); return `<li><span class="st-who"><span class="st-n">${ava(a, 'ava xs')}${esc(a)}</span><b class="h2h">${x.wins[a] || 0} : ${x.wins[b] || 0}</b><span class="st-n">${ava(b, 'ava xs')}${esc(b)}</span></span><small>${x.g} Sp.</small></li>`; }).join('')}</ol></section>` : ''}
  </div></div></div>`;
  bindStats(v, C);
}
function bindStats(v,C) {
  bindAltToggle()
  if(!S.guest)$('#vsStart').onclick=()=>{
    const a=$('#vsA').value,b=$('#vsB').value
    if(!b||a===b)return toast('Bitte zwei verschiedene Spieler wählen.',true)
    S.h2hP=S.stScope||'ch';S.h2hQ=S.stQ==='flex'?'f':'s'
    h2hGo(nameOf(a),nameOf(b))
  }
  const select=$('#rkSort')
  if(select)select.onchange=()=>{S.stSort=select.value;render(true);$('#rkSort')?.focus({preventScroll:true})}
  const move=(period,queue)=>{
    S.stScope=period;S.stQ=queue
    history.replaceState(history.state,'',`#statistik/${period}/${queue}`)
    render(true)
  }
  v.onclick = (e) => {
    const b=e.target.closest('button')
    if(b?.dataset.period){move(b.dataset.period,S.stQ);return v.querySelector('[data-period][aria-pressed=true]')?.focus({preventScroll:true})}
    if(b?.dataset.q){move(S.stScope,b.dataset.q);return v.querySelector('[data-q][aria-pressed=true]')?.focus({preventScroll:true})}
    if(b?.dataset.section){
      S.stSection=b.dataset.section
      v.querySelectorAll('[data-section]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
      v.querySelectorAll('[data-rk-panel]').forEach(p=>p.hidden=p.dataset.rkPanel!==S.stSection)
      return
    }
    const r = e.target.closest('[data-p]'); if (r && C) statPlayerDlg(C, r.dataset.p);
  };
}
function statPlayerDlg(C, n) {
  const x = C.P[n]; if (!x) return;
  const mates = Object.entries(x.mates).sort((a, b) => b[1].g - a[1].g);
  const ch = Object.entries(x.champs).sort((a, b) => b[1].g - a[1].g);
  const vs = Object.entries(C.vs).filter(([k]) => k.split('|').includes(n)).map(([k, y]) => { const o = k.split('|').find((m) => m !== n); return [o, y.wins[n] || 0, y.g - (y.wins[n] || 0)]; });
  openDlg(`<div class="dlg-form st-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${ava(n, 'ava sm')} ${esc(n)}</h2>
    ${leagueNumbers([['Spiele',x.g,x.w+' S · '+(x.g-x.w)+' N'],['Winrate',pct(x.w,x.g)+' %',x.grp.g+' mit der Gruppe'],['KDA',kdaOf(x.k,x.d,x.a).replace('.',','),x.k+' / '+x.d+' / '+x.a],['Champions',ch.length,x.dur?'Ø '+Math.round(x.dur/x.g/60)+' Min.':'Dauer nicht erfasst']])}
    <div class="rk-form-label">Letzte Spiele ${leagueForm(x.seq)}</div>
    <h3>Mit wem</h3>${mates.length ? `<table class="ct"><thead><tr><th>Partner</th><th>Spiele</th><th>Winrate</th></tr></thead><tbody>${mates.map(([m, y]) => `<tr><td>${ava(m, 'ava xs')} ${esc(m)}</td><td>${y.g}</td><td>${wrCell(y)}</td></tr>`).join('')}</tbody></table>` : '<p class="muted small">Noch keine gemeinsamen Spiele.</p>'}
    ${vs.length ? `<h3>Gegeneinander</h3><table class="ct"><tbody>${vs.map(([o, w, l]) => `<tr><td>${ava(o, 'ava xs')} ${esc(o)}</td><td>${w} : ${l}</td></tr>`).join('')}</tbody></table>` : ''}
    <h3>Champions</h3><table class="ct"><thead><tr><th>Champion</th><th>Spiele</th><th>Winrate</th></tr></thead><tbody>${ch.map(([c, y]) => `<tr><td>${champIcon(c, 'ci sm')} ${esc(champName(c))}</td><td>${y.g}</td><td>${wrCell(y)}</td></tr>`).join('')}</tbody></table></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
}

// ---------- Gerade im Spiel ----------
const QUEUES = { 420: 'Solo/Duo', 440: 'Flex', 450: 'ARAM', 400: 'Normal', 430: 'Normal', 490: 'Quickplay', 480: 'Swiftplay', 700: 'Clash', 1700: 'Arena', 1900: 'URF', 900: 'ARURF', 0: 'Custom' };
function liveGames() {
  const L = S.live; if (!L || !L.at || Date.now() - L.at > 12 * 60000) return {};
  return L.games || {};
}
const liveBadge = (g) => `<span class="live" title="${esc(g.acct || '')}"><i></i>LIVE ${g.champ ? champIcon(g.champ, 'ci xs') : ''}<span>${esc(QUEUES[g.queue] || 'Spiel')}${g.start ? ' · ' + Math.max(0, Math.round((Date.now() - g.start) / 60000)) + ' Min.' : ''}</span></span>`;

function liveDot() { const on = Object.keys(liveGames()).length > 0; ['#nav a[href="#rangliste"]', '#nav [data-r~="rangliste"] .ngb'].forEach((q) => { const a = $(q); if (a) a.classList.toggle('has-live', on); }); }
// Menü-Gruppen: Klick öffnet, Klick daneben schließt; Menü liegt fixed unter dem Knopf, damit es auf dem Handy nicht abgeschnitten wird
function navClose() { document.querySelectorAll('#nav .ng.open').forEach((g) => { g.classList.remove('open'); g.querySelector('.ngb').setAttribute('aria-expanded', 'false'); }); }
document.addEventListener('click', (e) => {
  const b = e.target.closest('#nav .ngb');
  if (b) {
    const g = b.parentElement, was = g.classList.contains('open'); navClose();
    if (!was) { const r = b.getBoundingClientRect(), m = g.querySelector('.ngm'); g.classList.add('open'); b.setAttribute('aria-expanded', 'true'); S.navY = scrollY; m.style.top = r.bottom + 6 + 'px'; m.style.left = Math.max(8, Math.min(r.left, innerWidth - m.offsetWidth - 8)) + 'px'; }
    return;
  }
  if (!e.target.closest('#nav .ngm')) navClose();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') navClose(); });
window.addEventListener('scroll', () => { if (Math.abs(scrollY - (S.navY || 0)) > 40) navClose(); }, { passive: true });


function switchView(){
  if(S.me!==ADMIN||S.guest)return
  S.normalView=!S.normalView
  S.prPreview=null;S.demoCards=false;S.demoPower=false
  closeDlg();header()
  if(route()==='admin'&&S.normalView)location.hash='#community'
  else render()
  toast(S.normalView?'Spieleransicht · du bleibst Nicolas':'Admin-Modus aktiv')
}
function gameLink(s){
  if(!s)return ''
  try{const u=new URL(s);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}
}
function gameForm(g){
  const field=(k,t,attr='')=>`<label>${t}<input name="${k}" ${attr} value="${esc(g?.[k]||'')}"></label>`
  openDlg(`<form class="dlg-form lan" id="gameForm"><button class="x" type="button" data-close>${ICON.x}</button><h2>${g?'Spiel bearbeiten':'Spiel vorschlagen'}</h2>
  ${field('title','Spielname','required maxlength="72"')}${field('url','Link','type="url" maxlength="400" placeholder="https://…"')}
  <div class="game-fields">${field('price','Preis','maxlength="30" placeholder="Kostenlos oder 9,99 €"')}${field('size','Spielerzahl','maxlength="25" placeholder="4–12"')}${field('genre','Genre','maxlength="40"')}</div>
  <label>Warum passt es zur LAN?<textarea name="note" maxlength="450">${esc(g?.note)}</textarea></label>
  <p class="err" role="alert"></p><button class="btn gold">Speichern</button></form>`)
  $('#gameForm [data-close]').onclick=closeDlg
  $('#gameForm').onsubmit=async e=>{
    e.preventDefault()
    const info=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
    const err=$('#gameForm .err')
    if(!info.title||info.url&&!gameLink(info.url)){err.textContent='Bitte Namen und Link prüfen.';return}
    const id=g?.id||randTok()
    try{
      const ok=await S.store.tx('meta','gameIdeas',d=>{
        const items=d?.items||{}
        if(g&&items[id]?.by!==S.me&&!isAdmin())return null
        if(Object.entries(items).some(([k,x])=>k!==id&&!x.removed&&x.title.toLowerCase()===info.title.toLowerCase()))return null
        return {items:{[id]:g?info:{...info,by:S.me,at:Date.now()}}}
      })
      if(!ok){err.textContent='Spiel bereits vorgeschlagen oder nicht mehr verfügbar.';return}
      closeDlg();render(true)
    }catch{err.textContent='Speichern fehlgeschlagen.'}
  }
}
function viewGames(v){
  const me=idOf(S.me),all=Object.entries(S.ideas?.items||{}).filter(([,g])=>!g.removed)
  const score=g=>Object.values(g.votes||{}).reduce((s,x)=>s+Number(x),0)
  all.sort(([,a],[,b])=>Number(!!b.star)-Number(!!a.star)||score(b)-score(a)||b.at-a.at)
  const card=([id,g])=>{
    const yes=Object.entries(g.join||{}).filter(([,x])=>x).map(([k])=>nameOf(k)).filter(Boolean)
    const comments=Object.values(g.comments||{}).sort((a,b)=>a.at-b.at)
    const button=(k,label,on)=>`<button type="button" class="btn ghost sm" data-ga="${k}" aria-pressed="${!!on}">${label}</button>`
    const count=x=>Object.values(g.votes||{}).filter(y=>y===x).length
    const tags=[g.genre,g.size?g.size+' Spieler':'',g.price].filter(Boolean)
    return `<article class="frame play-card ${g.star?'star':''}" data-game="${esc(id)}">
      <small>${g.star?'★ LAN-FAVORIT · ':''}Von ${esc(g.by)}</small><h2>${esc(g.title)}</h2>
      ${tags.length ? `<p class="game-tags">${tags.map(x=>'<span>'+esc(x)+'</span>').join('')}</p>` : ''}
      ${g.note ? `<p>${esc(g.note)}</p>` : ''}${gameLink(g.url)?`<a href="${esc(gameLink(g.url))}" target="_blank" rel="noopener noreferrer">Zum Spiel ↗</a>`:''}
      <div class="play-actions">${button('up','👍 '+count(1),g.votes?.[me]===1)}${button('down','👎 '+count(-1),g.votes?.[me]===-1)}${button('join','Bin dabei · '+yes.length,g.join?.[me])}</div>
      ${yes.length ? `<p class="muted small">${yes.map(esc).join(' · ')}</p>` : ''}
      <details ${S.chatOpen?.[id]?'open':''}><summary>Kommentare (${comments.length})</summary>
      ${comments.map(x=>`<p><b>${esc(x.by)}</b> · <small>${esc(fmtD(x.at))}</small><br>${esc(x.text)}</p>`).join('')}
      <form class="talk"><input maxlength="400" placeholder="Kommentar schreiben" required aria-label="Kommentar"><button class="btn gold sm">Senden</button></form></details>
      ${isAdmin()||g.by===S.me ? `<div class="play-actions">${isAdmin()?button('star',g.star?'★ Entfernen':'☆ Favorit',g.star):''}${button('edit','Bearbeiten')+button('remove','Zurückziehen')}</div>` : ''}</article>`
  }
  v.innerHTML=`<section class="page-head"><h1>Spiele für die LAN</h1><button class="btn gold" id="gameAdd">+ Spiel vorschlagen</button></section>
  <div class="play-grid">${all.map(card).join('')||'<section class="frame lan">Was spielen wir außer League?</section>'}</div>`
  $('#gameAdd').onclick=()=>gameForm()
  S.chatOpen??={};S.chatText??={}
  v.querySelectorAll('[data-game]').forEach(row=>{
    const id=row.dataset.game,form=row.querySelector('form'),input=form.querySelector('input')
    row.querySelector('details').ontoggle=e=>S.chatOpen[id]=e.target.open
    input.value=S.chatText[id]||'';input.oninput=()=>S.chatText[id]=input.value
    async function patch(fn){
      try{
        const ok=await S.store.tx('meta','gameIdeas',d=>{
          const x=d?.items?.[id];if(!x||x.removed)return null
          const change=fn(x);return change?{items:{[id]:change}}:null
        })
        if(!ok)toast('Nicht mehr verfügbar.',true)
        return ok
      }catch{toast('Speichern fehlgeschlagen.',true);return false}
    }
    form.onsubmit=async e=>{
      e.preventDefault();const text=input.value.trim();if(!text||input.disabled)return
      const k=randTok();input.disabled=true
      if(await patch(()=>({comments:{[k]:{text,at:Date.now(),by:S.me}}}))){delete S.chatText[id];S.chatOpen[id]=true;render()}
      input.disabled=false
    }
    row.onclick=e=>{
      const a=e.target.closest('[data-ga]')?.dataset.ga
      if(!a)return
      const g=S.ideas.items[id]
      if(a==='edit')return gameForm({...g,id})
      if(a==='remove'&&!confirm('Spielvorschlag zurückziehen?'))return
      patch(x=>{
        if(a==='star')return isAdmin()?{star:!x.star}:null
        if(a==='remove')return isAdmin()||x.by===S.me?{removed:true}:null
        if(a==='join')return {join:{[me]:!x.join?.[me]}}
        const vote=a==='up'?1:-1
        return {votes:{[me]:x.votes?.[me]===vote?0:vote}}
      })
    }
  })
}


function mealEditor(m) {
  const box=$('#ingredients'), total=$('#foodEstimate')
  const decimal=x=>Number(x.trim().replace(',','.'))
  function rows(strict=false){
    const items=[]
    for(const row of box.querySelectorAll('.food-line')){
      const [n,q,u,c]=row.querySelectorAll('input,select')
      if(!n.value.trim()&&!q.value&&!c.value)continue
      const qty=decimal(q.value),cost=c.value.trim()?Math.round(decimal(c.value)*100):null
      if(!n.value.trim()||!Number.isFinite(qty)||qty<=0||qty>1000000||cost!==null&&(!Number.isSafeInteger(cost)||cost<0)){
        if(strict){row.querySelector('input').focus();throw Error('Zutat, Menge und Preis prüfen.')}
        continue
      }
      items.push({name:n.value.trim(),qty,unit:u.value,cost,manual:row.dataset.manual==='yes'})
    }
    return items
  }
  function update(){
    const a=rows()
    total.textContent=a.length?'Ca. '+eur(a.reduce((s,x)=>s+(x.cost||0),0))+(a.some(x=>x.cost==null)?' · teilweise ohne Preis':''):''
  }
  function add(item={},focus=false){
    const row=document.createElement('li')
    row.className='food-line'
    row.innerHTML='<input aria-label="Zutat" placeholder="z. B. Nudeln" list="foodNames" maxlength="60"><input aria-label="Menge" inputmode="decimal" placeholder="Menge"><select aria-label="Einheit">'+Kitchen.units.map(u=>'<option>'+u+'</option>').join('')+'</select><input aria-label="Geschätzter Gesamtpreis in Euro" inputmode="decimal" placeholder="ca. €"><button class="link" type="button" aria-label="Zutat entfernen">×</button>'
    box.append(row)
    const [n,q,u,c]=row.querySelectorAll('input,select')
    n.value=item.name||'';q.value=item.qty==null?'':String(item.qty).replace('.',',');u.value=item.unit||'Stück'
    c.value=item.cost==null?'':(item.cost/100).toFixed(2).replace('.',',')
    if(item.manual)row.dataset.manual='yes'
    function suggest(){
      const cost=Kitchen.estimate(n.value,decimal(q.value),u.value)
      if(row.dataset.manual!=='yes')c.value=cost!=null&&decimal(q.value)>0&&Number.isFinite(cost)?(cost/100).toFixed(2).replace('.',','):''
      update()
    }
    n.oninput=()=>{const f=Kitchen.lookup(n.value);if(f)u.value=f[1];suggest()}
    q.oninput=u.onchange=suggest
    c.oninput=()=>{row.dataset.manual=c.value?'yes':'no';update()}
    c.onblur=()=>{if(!c.value)suggest()}
    row.querySelector('button').onclick=()=>{row.remove();update()}
    row.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add({},true)}}
    if(focus)n.focus()
  }
  for(const item of m?.ingredients?.length?m.ingredients:[{}])add(item)
  $('#foodAdd').onclick=()=>add({},true)
  update()
  return ()=>rows(true)
}
function foodPanel(items,filter){
  if(!items.length)return ''
  const sum=items.reduce((s,x)=>s+x.cents,0)
  return `<section class="frame grocery"><div class="food-total"><h2>Aus dem Kochplan</h2><b>ca. ${eur(sum)}</b></div>
  <p class="muted small">Planwert für alle Gerichte${items.some(x=>x.unknown)?' · unvollständig, Preise fehlen':''} · keine Buchung in der Kasse</p>
  <ul class="shop">${items.filter(x=>filter==='all'||x.done===(filter==='done')).map(x=>`<li class="si ${x.done?'done':''}"><button type="button" class="tick" data-food="${esc(x.id)}" aria-label="${esc(x.name)} gekauft" aria-pressed="${x.done}">${x.done?'✓':''}</button><div class="si-main"><b>${esc(x.name)}</b> <span class="qty">${x.qty.toLocaleString('de-DE')} ${esc(x.unit)}</span><small class="si-meta">${x.dishes.map(esc).join(' · ')}</small></div><span>${x.unknown?(x.cents?'ab '+eur(x.cents):'Preis offen'):'ca. '+eur(x.cents)}</span></li>`).join('')}</ul></section>`
}



function sampleRounds(){
  const members=NAMES.map(idOf)
  return CM.PR_TEMPLATES.map((t,i)=>{
    const close=CM.berlinTs(...t.close),r={members,close,min:5}
    const docs=Object.fromEntries(members.map((id,j)=>{
      const order=members.filter(k=>k!==id).sort((a,b)=>hashN(i+'-'+j+'-'+a)%997-hashN(i+'-'+j+'-'+b)%997)
      return [id,{final:order,finalAt:close-60000}]
    }))
    return {id:'sample'+i,name:t.name,result:CM.packPr(CM.prResult(r,docs)),publishedAt:close}
  })
}
function previewTools(k){
  if(!isAdmin())return ''
  const power=k==='pr',active=power?S.demoPower:S.demoCards
  const topics=power?['Erster Eindruck und Rollen','Entwicklung seit Januar','Aktuelle Form vor der LAN','Leistung vor Ort']:['Grundwerte für alle sechs Kategorien','Fortschritt seit der ersten Bewertung']
  return `<section class="frame sandbox65"><small>NUR FÜR DICH · VORSCHAU</small>
    <h2>${power?'Vier Runden im Vergleich':'Scouting und Kartenwerte'}</h2>
    <p>Die Vorschau verändert weder Stimmen noch Freigaben.</p>
    <button class="btn gold sm" id="sampleSwitch">${active?'Beispieldaten ausblenden':'Beispieldaten anzeigen'}</button>
    <details><summary>Rundenplan und Kriterien</summary>${RK[k].tpl.map((t,i)=>{
      const r=rounds(k).find(x=>x.name===t.name)
      return `<p><b>${esc(r?.name||t.name)}</b> · ${esc(r?CM.ROUND_LABEL[rState(r)]:'Vorlage')}<br>${fmtDT(r?.open||CM.berlinTs(...t.open))} bis ${fmtDT(r?.close||CM.berlinTs(...t.close))}<br>${topics[i]}</p>`
    }).join('')}</details>
    ${active?'<b class="sampleLabel">BEISPIELDATEN</b>':''}
    ${active&&!power?`<label>Spieler<select id="samplePlayer">${NAMES.map(n=>`<option ${n===S.testPlayer?'selected':''}>${esc(n)}</option>`).join('')}</select></label><div id="sampleMetrics"></div>`:''}
    </section>`
}
function demoCard(n){
 const c=cardData(n)
 const a=Object.fromEntries(CARD.attrs.map((x,i)=>[x.id,S.testStats?.[c.id]?.[x.id]??(48+hashN(n+x.id)%48)]))
 const o=CM.ovr(a,CARD)
 return {...c,a,o,tier:CM.tierOf(o,CARD),ed:'DEMO',dO:null,rating:false}
}
function bindPreview(k){
  if(!isAdmin())return
  const power=k==='pr'
  $('#sampleSwitch').onclick=()=>{if(power)S.demoPower=!S.demoPower;else S.demoCards=!S.demoCards;render(true)}
  if(power||!S.demoCards)return
  const select=$('#samplePlayer')
  select.onchange=()=>{S.testPlayer=select.value;render(true)}
  const n=select.value||NAMES[0],c=demoCard(n)
  $('#sampleMetrics').innerHTML=`<h3>${esc(n)} · OVR <b id="sampleOvr">${c.o} · ${esc(c.tier?.t)}</b></h3>${CARD.attrs.map(x=>`<label>${esc(x.t)} · ${x.w}% <small>${esc(x.d)}</small><input type="range" min="10" max="99" value="${c.a[x.id]}" data-skill="${x.id}"><output>${c.a[x.id]}</output></label>`).join('')}<button class="btn ghost sm" id="sampleReset">Zurücksetzen</button>`
  $('#sampleReset').onclick=()=>{S.testStats={};render(true)}
  $('#sampleMetrics').oninput=e=>{
    const key=e.target.dataset.skill
    if(!key)return
    S.testStats??={};S.testStats[c.id]??={};S.testStats[c.id][key]=+e.target.value
    e.target.nextElementSibling.textContent=e.target.value
    const next=demoCard(n);$('#sampleOvr').textContent=next.o+' · '+next.tier.t
    const tile=document.querySelector('.pc-grid [data-pc="'+c.id+'"]')
    if(tile)tile.outerHTML=cardHtml(next)
  }
}
function gameExtras(games){
  const pool=new Set(),roles={},champs={},time=games.filter(g=>g.dur>0)
  let loss=0,worst=0
  for(const g of [...games].sort((a,b)=>a.t-b.t)){
    if(g.c){pool.add(g.c);bump(champs,g.c,g.w)}
    if(g.pos)bump(roles,g.pos,g.w)
    loss=g.w?0:loss+1;worst=Math.max(worst,loss)
  }
  return {pool:pool.size,roles,champs,worst,duration:time.length?time.reduce((a,g)=>a+g.dur,0):null,longest:time.length?Math.max(...time.map(g=>g.dur)):null}
}
function duelLauncher(){
  if(S.guest)return ''
  const opts=n=>NAMES.map(x=>`<option value="${idOf(x)}" ${x===n?'selected':''}>${esc(x)}</option>`).join('')
  return `<section class="frame versus"><b>Head-to-Head</b><select aria-label="Erster Spieler" id="vsA">${opts(S.me)}</select><span>vs.</span><select id="vsB" aria-label="Gegner"><option value="">Gegner wählen</option>${opts()}</select><button type="button" class="btn gold sm" id="vsStart">Vergleich starten</button></section>`
}
const WRAP_AT=Date.parse('2027-04-05T18:00:00+02:00')
function wrapLock(){
  openDlg(`<div class="dlg-form wrap-cover"><button type="button" class="x" data-close>${ICON.x}</button><small>pYo · HOUSTRUP 2027</small><h2>🔒 pYo Wrapped</h2><p>Eure LAN-Woche und die Ranked-Challenge im Rückblick.</p><h2>${openCd(WRAP_AT)}</h2><p>5. April 2027 · 18 Uhr deutscher Zeit</p></div>`)
  $('#dlgBody [data-close]').onclick=closeDlg
}
function wrapBanner(){
  const b=$('#wrapLink')
  b.textContent=(Date.now()<WRAP_AT?'🔒 ':'')+'pYo Wrapped'
  b.onclick=e=>{if(Date.now()<WRAP_AT){e.preventDefault();wrapLock()}}
}
function viewWrapped(v){
  if(Date.now()<WRAP_AT){
    v.innerHTML=`<section class="frame wrap-cover"><h1>🔒 pYo Wrapped</h1><h2>${openCd(WRAP_AT)}</h2><p>5. April 2027 · 18 Uhr</p></section>`
    return
  }
  const scope=S.wrapScope||'lan',lan=scope==='lan'
  const source=lan?'lan':'ch',groups=NAMES.map(n=>[n,h2hGames(n,source).filter(g=>lan?g.t>=T_ARRIVE&&g.t<T_LEAVE:g.t>=CHS.start&&g.t<CHS.end)])
  const all=groups.flatMap(([,g])=>g),unique=new Set(all.map(x=>x.id))
  const hours=g=>g==null?'–':hhN(g/3600,1)+' h'
  const summary=gameExtras(all)
  const podium=(a,fn)=>Object.entries(a).sort((a,b)=>b[1].g-a[1].g).map(([k,x])=>`<li><span>${esc(fn(k))}</span><b>${x.g} · ${hhPct(x.w/x.g)}</b></li>`).join('')||'<li>Keine Einträge</li>'
  const metric=(t,val)=>`<div><small>${t}</small><b>${val}</b></div>`
  const rounds=lan?(S.ev?.lanRounds||[]).filter(r=>r.win&&!r.cancel):[]
  const standings=lan?{}:{s:chStand('s'),f:chStand('f')}
  const profile=([name,games])=>{
    const u=idOf(name),x=H.summary(games),e=gameExtras(games),duos={},vs={}
    const mine=rounds.filter(r=>[...r.a,...r.b].some(p=>p.id===u))
    const wins=mine.filter(r=>r[r.win]?.some(p=>p.id===u)).length
    for(const [other,list] of groups){
      if(other===name)continue
      const d=H.duels(games,list)
      if(d.together.g)duos[other]=d.together
      if(d.against.g)vs[other]={g:d.against.g,w:d.against.a}
    }
    const queue=['s','f'].map(q=>{
      const y=H.summary(games.filter(g=>g.q===q)),p=standings[q]?.rows.find(r=>r.n===name)
      return y.g?`<p><b>${CH.QUEUE_NAME[q]}</b> · ${y.w} Siege / ${y.l} Niederlagen · ${hhPct(y.wr)} ${p?' · pYo '+CH.fmtScore(p.score)+(p.q?' · Platz '+p.place:' · nicht qualifiziert'):''}</p>`:''
    }).join('')
    return `<details class="frame recap65" style="--player:${colorOf(name)}" ${S.wrapName===name?'open':''}><summary>${ava(name,'ava')}<b>${esc(name)}</b> <span>${games.length} Spiele · ${hhPct(x.wr)}</span></summary>
    ${mine.length?`<p>Internes 5v5 · ${wins} Siege aus ${mine.length} Partien</p>`:''}
    ${!games.length?'<p>Keine passenden Ranked-Spiele erfasst.</p>':`${queue}
    <div class="numbers65">${metric('Spielzeit',hours(e.duration))}${metric('Längstes Spiel',hhDur(e.longest))}${metric('Championpool',e.pool)}${metric('K / D / A',x.K+' / '+x.D+' / '+x.A)}${metric('KDA',x.ratio==='perfect'?'Perfect':hhN(x.ratio,2))}${metric('Kill-Beteiligung',hhPct(x.kp.v))}${metric('CS/min',hhN(x.csm.v))}${metric('Schaden/min',hhN(x.dpm.v,0))}${metric('Vision/min',hhN(x.vpm.v,2))}${metric('Siegesserie',x.streak)}${metric('Niederlagenserie',e.worst)}${metric('Ø Kills',hhN(x.k))}</div>
    <p>Letzte Spiele ${hhDots(x.last10)}</p>
    <div class="play-grid">${[['Champions',e.champs,champName],['Rollen',e.roles,k=>H2H_ROLE.find(z=>z[0]===k)?.[1]||k],['Zusammengespielt',duos,k=>k],['Gegeneinander',vs,k=>k]].map(([label,data,fn])=>`<div><h3>${label}</h3><small>Spiele · Siegquote</small><ul>${podium(data,fn)}</ul></div>`).join('')}</div>`}</details>`
  }
  v.innerHTML=`<section class="frame wrap-cover"><small>pYo · DÄNEMARK 2027</small><h1>${lan?'Eine Woche Houstrup':'Eure Ranked-Challenge'}</h1>
   <div class="seg"><button data-wscope="lan" class="${lan?'on':''}">LAN-Woche</button><button data-wscope="ch" class="${lan?'':'on'}">Challenge</button></div>
   <div class="numbers65">${metric('Matches',unique.size)}${metric('Personenstunden',hours(summary.duration))}${metric('Champions',summary.pool)}${metric('Längstes Spiel',hhDur(summary.longest))}</div></section>
   <p class="muted small">Solo/Duo und Flex · Hauptaccounts · nur erfasste Spiele. Fehlende Zeit- und Leistungswerte bleiben unberücksichtigt.</p>
   <button id="expandAll" class="btn ghost sm">Alle aufklappen</button>${groups.map(profile).join('')}`
  v.querySelectorAll('[data-wscope]').forEach(b=>b.onclick=()=>{S.wrapScope=b.dataset.wscope;render(true)})
  $('#expandAll').onclick=e=>{const nodes=[...v.querySelectorAll('.recap65')],open=nodes.some(x=>!x.open);nodes.forEach(x=>x.open=open);e.target.textContent=open?'Alle schließen':'Alle aufklappen'}
}


boot();
