import { readChunk } from '../lan/group-store.mjs';
import { openIndex } from '../lan/protected.mjs';
import { retireMirror } from './retire-public-mirror.mjs';
// Holt Ranglisten-Daten von der Riot-API und schreibt sie nach Firestore (lan/<KEY>/meta/stats).
// Läuft als GitHub Action. Benötigte Secrets: RIOT_KEY und LAN_PASSWORD (das Gruppenpasswort). FB_PROJECT/FB_API_KEY kommen aus config.js.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { mainAccounts } from '../_quellcode/riot-accounts.mjs';
import { settings, classify, decode, encode, merge, dailySnapshots } from '../_quellcode/challenge.mjs';

const RIOT = process.env.RIOT_KEY;
const KEY = process.env.LAN_KEY || (process.env.LAN_PASSWORD ? createHash('sha256').update('dk27|' + process.env.LAN_PASSWORD.trim()).digest('hex') : '');
if (!RIOT || !KEY) { console.log('RIOT_KEY oder LAN_PASSWORD fehlt, nichts zu tun.'); process.exit(0); }
const cfgTxt = readFileSync(new URL('../config.js', import.meta.url), 'utf8');
const PROJECT = cfgTxt.match(/projectId:\s*"([^"]+)"/)[1];
const FBKEY = cfgTxt.match(/apiKey:\s*"([^"]+)"/)[1];
// Challenge-Einstellungen (Zeitraum, Gewichtung, Mindestspiele) stehen in config.js unter LAN_CONFIG.challenge
const LAN_CFG = (() => { const w = {}; try { new Function('window', cfgTxt)(w); } catch (e) { console.log('config.js nicht auswertbar:', e.message); } return w.LAN_CONFIG || {}; })();
const CH = settings(LAN_CFG.challenge);
const PLATFORM = 'euw1', REGIONAL = 'europe';
const LAN_START = Date.UTC(2027, 2, 29, 13, 0);   // 29.03.2027 15:00 dänische Zeit
const LAN_END = Date.UTC(2027, 3, 5, 10, 0);      // 05.04.2027 12:00
const now = Date.now();
const phase = now >= LAN_START ? 'lan' : 'pre';
if (now > LAN_END + 3 * 864e5) { console.log('LAN ist vorbei, keine Updates mehr.'); process.exit(0); }

// ---------- Firestore REST (typisierte Werte) ----------
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/lan/${KEY}/meta`;
const dec = (v) => {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(dec);
  if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)]));
  return null;
};
const enc = (x) => {
  if (x === null || x === undefined) return { nullValue: null };
  if (typeof x === 'string') return { stringValue: x };
  if (typeof x === 'boolean') return { booleanValue: x };
  if (typeof x === 'number') return Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x };
  if (Array.isArray(x)) return { arrayValue: { values: x.map(enc) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(x).map(([k, v]) => [k, enc(v)])) } };
};
async function getDoc(id) {
  const r = await fetch(`${FS}/${id}?key=${FBKEY}`);
  if (r.status === 404) return {};
  if (!r.ok) throw new Error(`Firestore ${id}: ${r.status}`);
  const j = await r.json(); return dec({ mapValue: { fields: j.fields || {} } });
}
// Nur noch in die private Sammlung schreiben.
async function putDoc(id, data) {
  const r = await fetch(`${FS}/${id}?key=${FBKEY}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fields: enc(data).mapValue.fields }) });
  if (!r.ok) throw new Error(`Firestore schreiben: ${r.status}`);
}

// ---------- Riot mit einfacher Drosselung (Personal Key: 100 Anfragen / 2 Min.) ----------
let last = 0, calls = 0;
async function riot(host, path) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const wait = Math.max(0, last + (process.env.NO_WAIT ? 0 : 1400) - Date.now()); if (wait) await new Promise((r) => setTimeout(r, wait));
    last = Date.now(); calls++;
    const r = await fetch(`https://${host}.api.riotgames.com${path}`, { headers: { 'X-Riot-Token': RIOT } });
    if (r.status === 429) { const s = +(r.headers.get('retry-after') || 10); console.log('Rate-Limit, warte', s, 's'); await new Promise((x) => setTimeout(x, s * 1000)); continue; }
    if (r.status === 404) return null;
    if (r.status === 401 || r.status === 403) throw new Error('Riot-Key ungültig oder abgelaufen (' + r.status + ')');
    if (!r.ok) throw new Error(`Riot: ${r.status}`);
    return r.json();
  }
  throw new Error('Riot: zu viele Rate-Limits');
}
// Match-Details nur einmal pro Lauf holen (Challenge und Statistik nutzen dieselben Spiele)
const mcache = new Map();
async function getMatch(id) { if (!mcache.has(id)) mcache.set(id, await riot(REGIONAL, `/lol/match/v5/matches/${id}`)); return mcache.get(id); }
const val = (q) => { if (!q || !q.tier) return null; const T = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER']; const t = T.indexOf(q.tier); return t >= 7 ? 2800 + q.lp : t * 400 + ({ IV: 0, III: 1, II: 2, I: 3 }[q.rank] || 0) * 100 + q.lp; };

const {info} = await openIndex(KEY,await readChunk({projectId:PROJECT,apiKey:FBKEY},KEY,'index'));
// Alte, noch offene Browsertabs können während des Übergangs erneut eine Gastkopie anlegen.
await retireMirror().catch(()=>console.warn('Gastkopien beim nächsten Abgleich erneut prüfen.'));
const fun = await getDoc('fun');
const old = await getDoc('stats');
// vor der LAN reicht alle 2 Stunden
if (phase === 'pre' && old.updatedAt && now - old.updatedAt < 2 * 3600e3 && process.env.GITHUB_EVENT_NAME === 'schedule') { console.log('Vor der LAN: letzter Abgleich ist jünger als 2 h.'); process.exit(0); }
const ok = (v) => typeof v === 'string' && v.includes('#');
const accts = []; // [Name, Riot-ID, Hauptaccount?]
for (const [name, rid] of Object.entries(mainAccounts(fun.riot, info.ids))) if (ok(rid)) accts.push([name, rid, true]);
for (const [name, list] of Object.entries(fun.alts || {})) for (const rid of list || []) if (ok(rid) && !accts.some((x) => x[1] === rid)) accts.push([name, rid, false]);
// Caches sind nach Riot-ID geschlüsselt
let refetch = 0;
// pYo-Score-Challenge: alle gewerteten Spiele der Hauptaccounts dauerhaft in meta/challenge (je Riot-ID ein Eintrag)
const chOld = await getDoc('challenge');
const chOn = !chOld.frozen && now >= CH.start - 3600e3 && now < CH.freeze + 7 * 864e5;
const chP = chOld.p || {};
// Die letzten 20 Spiele reichen für den LP-Verlauf eines Zweitaccounts nicht.
// Eigener Speicher, damit diese Spiele nie in die pYo-Wertung geraten.
const lpGames = phase === 'pre' ? old.lpGames || {} : {};
const rk = (q) => (q ? { tier: q.tier, rank: q.rank, lp: q.lp } : null);
const puuid = old.puuid || {}, base = old.base || {}, matches = old.matches || {}, hist = old.hist || {}, accounts = {}, players = {};
if (old.phase === 'pre' && phase === 'lan') console.log('LAN beginnt: Basiswerte werden eingefroren.');
// ONLY=Riot-ID,Riot-ID: nur diese Accounts abgleichen (vom Live-Skript nach Spielende); beim LAN-Start immer alle
const ONLY = process.env.ONLY && !(old.phase === 'pre' && phase === 'lan') ? new Set(process.env.ONLY.split(',')) : null;

for (const [name, rid, isMain] of accts) {
  if (ONLY && !ONLY.has(rid)) { if (old.accounts && old.accounts[rid]) accounts[rid] = old.accounts[rid]; continue; }
  try {
    const [gn, tag] = rid.split('#');
    let pu = puuid[rid];
    if (!pu) {
      const acc = await riot(REGIONAL, `/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gn)}/${encodeURIComponent(tag)}`);
      if (!acc) { console.log('Riot-ID nicht gefunden'); accounts[rid] = { owner: name, main: isMain, error: 'Riot-ID nicht gefunden' }; continue; }
      pu = puuid[rid] = acc.puuid;
    }
    const entries = await riot(PLATFORM, `/lol/league/v4/entries/by-puuid/${pu}`) || [];
    const pick = (q) => { const e = entries.find((x) => x.queueType === q); return e ? { tier: e.tier, rank: e.rank, lp: e.leaguePoints, w: e.wins, l: e.losses } : null; };
    const solo = pick('RANKED_SOLO_5x5'), flex = pick('RANKED_FLEX_SR');
    if (isMain && chOn) await challengeSync(name, rid, pu, solo, flex);
    if (!isMain && chOn && phase === 'pre') await challengeSync(name, rid, pu, solo, flex, lpGames);
    // Basis: vor der LAN laufend aktualisiert, ab LAN-Start eingefroren (neue Accounts bekommen ihren ersten Wert)
    if (phase === 'pre' || !base[rid]) base[rid] = { solo: val(solo), flex: val(flex) };
    // LP-Verlauf für den Graphen: ein Punkt pro Änderung (Zeit, LP-Wert und Anzahl Spiele je Queue), ab LAN-Start neu
    const pt = { t: now, s: val(solo), sg: solo ? solo.w + solo.l : 0, f: val(flex), fg: flex ? flex.w + flex.l : 0 };
    // Den letzten Stand vor der Anreise als Basis des ersten LAN-Spiels mitnehmen.
    const h = (old.phase === 'pre' && phase === 'lan') ? (hist[rid] || []).slice(-1) : (hist[rid] || []);
    const lp = h[h.length - 1];
    if (!lp || lp.s !== pt.s || lp.sg !== pt.sg || lp.f !== pt.f || lp.fg !== pt.fg) h.push(pt);
    hist[rid] = trimHistory(h, phase === 'lan' ? LAN_START : CH.start, phase === 'lan' ? 400 : 300);
    const q = phase === 'lan' ? `startTime=${Math.floor(LAN_START / 1000)}&type=ranked&count=100` : 'type=ranked&count=20';
    const ids = await riot(REGIONAL, `/lol/match/v5/matches/by-puuid/${pu}/ids?${q}`) || [];
    const prev = matches[rid] || {}, mine = {};
    if (phase === 'lan') for (const [id, m] of Object.entries(prev)) if (m[6] >= LAN_START) mine[id] = m;
    for (const id of ids) {
      if (mine[id] && mine[id].length > 8) continue;
      // ältere Einträge ohne Team/Details werden nach und nach (höchstens 40 pro Lauf) neu geholt
      if (prev[id] && (prev[id].length > 8 || refetch >= 40)) { mine[id] = prev[id]; continue; }
      if (prev[id]) refetch++;
      const m = await getMatch(id); if (!m) continue;
      if (m.info.gameDuration < 300) continue; // Remakes ignorieren
      const p = m.info.participants.find((x) => x.puuid === pu); if (!p) continue;
      // 0 Champion, 1 Sieg, 2 K, 3 D, 4 A, 5 Queue, 6 Start, 7 Dauer, 8 Team, 9 Position, 10 Schaden, 11 CS, 12 Vision, 13 größter Multikill, 14 Gold, 15 Quadrakills, 16 Pentakills, 17 Team-Kills
      const tk = m.info.participants.filter((x) => x.teamId === p.teamId).reduce((s, x) => s + (x.kills || 0), 0);
      mine[id] = [p.championName, p.win ? 1 : 0, p.kills, p.deaths, p.assists, m.info.queueId, m.info.gameStartTimestamp, m.info.gameDuration, p.teamId, p.teamPosition || '', p.totalDamageDealtToChampions || 0, (p.totalMinionsKilled || 0) + (p.neutralMinionsKilled || 0), p.visionScore || 0, p.largestMultiKill || 0, p.goldEarned || 0, p.quadraKills || 0, p.pentaKills || 0, tk];
    }
    matches[rid] = mine;
    const champs = {};
    for (const [c, w, k, d, a] of Object.values(mine)) { const x = champs[c] || (champs[c] = { g: 0, w: 0, k: 0, d: 0, a: 0 }); x.g++; x.w += w; x.k += k; x.d += d; x.a += a; }
    const diff = (n, b) => (n != null && b != null ? n - b : 0);
    accounts[rid] = { owner: name, main: isMain, riot: rid, solo, flex, champs, gainSolo: phase === 'lan' ? diff(val(solo), base[rid].solo) : 0, gainFlex: phase === 'lan' ? diff(val(flex), base[rid].flex) : 0 };
    console.log('Konto abgeglichen.');
  } catch (e) {
    if (/ungültig/.test(e.message)) throw e;
    console.log('Fehler beim Kontoabgleich'); accounts[rid] = { owner: name, main: isMain, error: e.message };
  }
}
for (const [name, rid, isMain] of accts) if (isMain && accounts[rid]) players[name] = accounts[rid];
const live = new Set(accts.map((x) => x[1]));
for (const k of Object.keys(puuid)) if (!live.has(k)) { delete puuid[k]; delete matches[k]; delete base[k]; delete hist[k]; }
for (const k of Object.keys(hist)) if (!live.has(k)) delete hist[k];
for (const k of Object.keys(matches)) if (!live.has(k)) delete matches[k];
for (const k of Object.keys(base)) if (!live.has(k)) delete base[k];
const secondary = new Set(accts.filter(a => !a[2]).map(a => a[1]));
for (const k of Object.keys(lpGames)) if (!secondary.has(k)) delete lpGames[k];
await putDoc('stats', { updatedAt: Date.now(), phase, players, accounts, base, puuid, matches, hist, lpGames });
if (chOn) await challengeSave();
console.log('Fertig,', calls, 'Riot-Anfragen.');

// Bei sehr langen Verläufen ältere Zwischenpunkte zusammenfassen. Basis, erste
// Schritte am Stichtag, Zähler-Resets und Nachträge ohne Spiel bleiben erhalten.
function trimHistory(h, start, limit) {
  while (h.length > limit && h[1].t < start) h.shift();
  if (h.length <= limit) return h;
  const regular = (a,b) => ['s','f'].every(q =>
    (a[q] == null) === (b[q] == null) &&
    (b[q+'g'] > a[q+'g'] || (b[q+'g'] === a[q+'g'] && b[q] === a[q])));
  let excess = h.length - limit;
  return h.filter((p, i) => {
    if (excess && i > 2 && i < h.length - 2 && regular(h[i-1],p) && regular(p,h[i+1])) {
      excess--;
      return false;
    }
    return true;
  });
}

// ---------- pYo-Score-Challenge ----------
// Holt alle Ranked-Match-IDs im Zeitraum (seitenweise, neueste zuerst) und speichert neue gültige Solo/Flex-Spiele.
// Normalerweise reicht es, bis zur ersten Seite zu blättern, die schon komplett bekannt ist; einmal am Tag (oder mit FULL=1) wird die ganze Liste geprüft.
async function challengeSync(name, rid, pu, solo, flex, target = chP) {
  const e = target[rid] || (target[rid] = { o: name, m: '', x: '' });
  e.o = name;
  const known = decode(e.m), have = new Set(known.map((m) => m.id)), skip = new Set(String(e.x || '').split(',').filter(Boolean));
  const full = !!process.env.FULL || !e.full || now - e.full > 20 * 3600e3;
  const from = Math.floor(CH.start / 1000) - 3600, to = Math.floor(CH.end / 1000) + 3 * 3600;
  const ids = [];
  for (let off = 0; off < 10000; off += 100) {
    const page = await riot(REGIONAL, `/lol/match/v5/matches/by-puuid/${pu}/ids?type=ranked&startTime=${from}&endTime=${to}&start=${off}&count=100`) || [];
    ids.push(...page);
    if (page.length < 100 || (!full && page.every((id) => have.has(id) || skip.has(id)))) break;
  }
  const add = [];
  try {
    for (const id of ids) {
      if (have.has(id) || skip.has(id)) continue;
      const m = await getMatch(id);
      if (!m) continue; // noch nicht abrufbar: beim nächsten Lauf erneut
      const r = classify(m, pu, CH);
      if (r.m) add.push(r.m); else if (r.skip !== 'fehlt') skip.add(id);
    }
  } finally {
    // auch bei einem Fehler mittendrin das bis dahin Geholte behalten
    const games = merge(known, add);
    // Für Zweitaccounts genügen ID, Queue, Start und Dauer.
    e.m = target === chP ? encode(games) : games.map(m => [m.id,m.q,m.t/1000,'','','','','',m.dur].join(',')).join(';');
    e.x = [...skip].join(',');
  }
  if (full) e.full = now;
  if (target !== chP) return;
  // Rang: aktueller Stand bis zum Ende, Höchststand (für „Elo-König“) bleibt über den Saisonwechsel erhalten
  if (now >= CH.start && now < CH.end) {
    e.cur = { s: rk(solo), f: rk(flex), t: now };
    e.peak = e.peak || {};
    for (const [k, q] of [['s', solo], ['f', flex]]) { const v = val(q); if (v != null && (!e.peak[k] || v > e.peak[k].v)) e.peak[k] = { v, ...rk(q), t: now }; }
  }
  console.log('  Challenge:', decode(e.m).length, 'Spiele gespeichert,', add.length, 'neu', full ? '(vollständig geprüft)' : '');
}
async function challengeSave() {
  // kurz vor dem Schreiben neu lesen und zusammenführen, falls parallel ein Abgleich nach Spielende lief
  const fresh = await getDoc('challenge').catch(() => ({}));
  for (const [rid, f] of Object.entries(fresh.p || {})) {
    const e = chP[rid]; if (!e) { chP[rid] = f; continue; }
    e.m = encode(merge(decode(e.m), decode(f.m)));
    e.x = [...new Set([...String(e.x || '').split(','), ...String(f.x || '').split(',')].filter(Boolean))].join(',');
    for (const k of ['s', 'f']) { const a = e.peak && e.peak[k], b = f.peak && f.peak[k]; if (b && (!a || b.v > a.v)) (e.peak || (e.peak = {}))[k] = b; }
    if (f.cur && (!e.cur || f.cur.t > e.cur.t)) e.cur = f.cur;
  }
  const main = Object.fromEntries(accts.filter((a) => a[2]).map((a) => [a[0], a[1]]));
  const players = Object.entries(main).map(([n, rid]) => ({ n, list: decode((chP[rid] || {}).m) }));
  const frozen = now >= CH.freeze;
  const doc = { v: 1, updatedAt: Date.now(), cfg: CH.raw, main, p: chP, d: dailySnapshots(players, CH, now), frozen };
  // Firestore erlaubt höchstens 1 MiB pro Dokument: notfalls Zusatzwerte (nur Statistik) älterer Spiele weglassen, die Wertung bleibt vollständig
  for (const days of [60, 30, 14, 0]) {
    if (JSON.stringify(doc).length < 900000) break;
    const cut = days ? now - days * 864e5 : Infinity;
    for (const e of Object.values(chP)) e.m = encode(decode(e.m), cut);
    console.log('Challenge-Dokument zu groß: Zusatzwerte vor', days, 'Tagen entfernt');
  }
  await putDoc('challenge', doc);
  console.log('Challenge gespeichert', frozen ? '(Endstand eingefroren)' : '');
}
