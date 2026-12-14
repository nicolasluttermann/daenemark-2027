// Holt Ranglisten-Daten von der Riot-API und schreibt sie nach Firestore (lan/<KEY>/meta/stats).
// Läuft als GitHub Action. Benötigte Secrets: RIOT_KEY und LAN_PASSWORD (das Gruppenpasswort). FB_PROJECT/FB_API_KEY kommen aus config.js.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const RIOT = process.env.RIOT_KEY;
const KEY = process.env.LAN_KEY || (process.env.LAN_PASSWORD ? createHash('sha256').update('dk27|' + process.env.LAN_PASSWORD.trim()).digest('hex') : '');
if (!RIOT || !KEY) { console.log('RIOT_KEY oder LAN_PASSWORD fehlt, nichts zu tun.'); process.exit(0); }
const cfgTxt = readFileSync(new URL('../config.js', import.meta.url), 'utf8');
const PROJECT = cfgTxt.match(/projectId:\s*"([^"]+)"/)[1];
const FBKEY = cfgTxt.match(/apiKey:\s*"([^"]+)"/)[1];
const PLATFORM = 'euw1', REGIONAL = 'europe';
const LAN_START = Date.UTC(2027, 2, 29, 13, 0);   // 29.03.2027 15:00 dänische Zeit
const LAN_END = Date.UTC(2027, 3, 5, 10, 0);      // 05.04.2027 12:00
// LP-Rennen vor der LAN (nur Hauptaccounts, Solo und Flex getrennt): 19.12.2026 18 Uhr bis 28.03.2027 18 Uhr (Sommerzeit, also 16 Uhr UTC)
const COMP_START = Date.UTC(2026, 11, 19, 17, 0), COMP_END = Date.UTC(2027, 2, 28, 16, 0);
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
  if (!r.ok) throw new Error(`Firestore ${id}: ${r.status} ${await r.text()}`);
  const j = await r.json(); return dec({ mapValue: { fields: j.fields || {} } });
}
// Gäste lesen eine Kopie unter lan/<GUEST_KEY> (sha256('dk27-gast-spiegel'))
const GFS = FS.replace(KEY, 'ac135ab4fc26386c1cedc9ffbca620edce665a927bfc3a0a42b557540c94e683');
async function putDoc(id, data, base = FS) {
  if (base === FS && id !== 'fun') await putDoc(id, data, GFS).catch((e) => console.log('Gast-Kopie:', e.message));
  const r = await fetch(`${base}/${id}?key=${FBKEY}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fields: enc(data).mapValue.fields }) });
  if (!r.ok) throw new Error(`Firestore schreiben: ${r.status} ${await r.text()}`);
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
    if (!r.ok) throw new Error(`Riot ${path}: ${r.status}`);
    return r.json();
  }
  throw new Error('Riot: zu viele Rate-Limits');
}
const val = (q) => { if (!q || !q.tier) return null; const T = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER']; const t = T.indexOf(q.tier); return t >= 7 ? 2800 + q.lp : t * 400 + ({ IV: 0, III: 1, II: 2, I: 3 }[q.rank] || 0) * 100 + q.lp; };

const fun = await getDoc('fun');
const old = await getDoc('stats');
// vor der LAN reicht alle 2 Stunden
if (phase === 'pre' && old.updatedAt && now - old.updatedAt < 2 * 3600e3 && process.env.GITHUB_EVENT_NAME === 'schedule') { console.log('Vor der LAN: letzter Abgleich ist jünger als 2 h.'); process.exit(0); }
const ok = (v) => typeof v === 'string' && v.includes('#');
const accts = []; // [Name, Riot-ID, Hauptaccount?]
for (const [name, rid] of Object.entries(fun.riot || {})) if (ok(rid)) accts.push([name, rid, true]);
for (const [name, list] of Object.entries(fun.alts || {})) for (const rid of list || []) if (ok(rid) && !accts.some((x) => x[1] === rid)) accts.push([name, rid, false]);
// Caches sind nach Riot-ID geschlüsselt
let refetch = 0;
const comp = old.comp || {}; comp.base = comp.base || {}; comp.cur = comp.cur || {};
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
      if (!acc) { console.log(name, ': Riot-ID nicht gefunden', rid); accounts[rid] = { owner: name, main: isMain, error: 'Riot-ID nicht gefunden' }; continue; }
      pu = puuid[rid] = acc.puuid;
    }
    const entries = await riot(PLATFORM, `/lol/league/v4/entries/by-puuid/${pu}`) || [];
    const pick = (q) => { const e = entries.find((x) => x.queueType === q); return e ? { tier: e.tier, rank: e.rank, lp: e.leaguePoints, w: e.wins, l: e.losses } : null; };
    const solo = pick('RANKED_SOLO_5x5'), flex = pick('RANKED_FLEX_SR');
    // Basis: vor der LAN laufend aktualisiert, ab LAN-Start eingefroren (neue Accounts bekommen ihren ersten Wert)
    if (phase === 'pre' || !base[rid]) base[rid] = { solo: val(solo), flex: val(flex) };
    // LP-Verlauf für den Graphen: ein Punkt pro Änderung (Zeit, LP-Wert und Anzahl Spiele je Queue), ab LAN-Start neu
    const pt = { t: now, s: val(solo), sg: solo ? solo.w + solo.l : 0, f: val(flex), fg: flex ? flex.w + flex.l : 0 };
    // LP-Rennen: Startwert beim ersten Abgleich ab Start (je Queue, sobald ein Rang da ist), danach bis zum Ende laufend der aktuelle Stand
    if (isMain && now >= COMP_START && now < COMP_END) {
      const b = comp.base[rid] || (comp.base[rid] = { t: now, s: null, f: null, sg: pt.sg, fg: pt.fg });
      if (b.s == null && pt.s != null) { b.s = pt.s; b.sg = pt.sg; }
      if (b.f == null && pt.f != null) { b.f = pt.f; b.fg = pt.fg; }
      comp.cur[rid] = pt;
    }
    let h = (old.phase === 'pre' && phase === 'lan') ? [] : (hist[rid] || []);
    const lp = h[h.length - 1];
    if (!lp || lp.s !== pt.s || lp.sg !== pt.sg || lp.f !== pt.f || lp.fg !== pt.fg) h.push(pt);
    hist[rid] = h.slice(phase === 'lan' ? -400 : -300); // reicht für das LP-Rennen (19.12.–28.3.)
    const q = phase === 'lan' ? `startTime=${Math.floor(LAN_START / 1000)}&type=ranked&count=100` : 'type=ranked&count=20';
    const ids = await riot(REGIONAL, `/lol/match/v5/matches/by-puuid/${pu}/ids?${q}`) || [];
    const prev = matches[rid] || {}, mine = {};
    if (phase === 'lan') for (const [id, m] of Object.entries(prev)) if (m[6] >= LAN_START) mine[id] = m;
    for (const id of ids) {
      if (mine[id] && mine[id].length > 8) continue;
      // ältere Einträge ohne Team/Details werden nach und nach (höchstens 40 pro Lauf) neu geholt
      if (prev[id] && (prev[id].length > 8 || refetch >= 40)) { mine[id] = prev[id]; continue; }
      if (prev[id]) refetch++;
      const m = await riot(REGIONAL, `/lol/match/v5/matches/${id}`); if (!m) continue;
      if (m.info.gameDuration < 300) continue; // Remakes ignorieren
      const p = m.info.participants.find((x) => x.puuid === pu); if (!p) continue;
      // 0 Champion, 1 Sieg, 2 K, 3 D, 4 A, 5 Queue, 6 Start, 7 Dauer, 8 Team, 9 Position, 10 Schaden, 11 CS, 12 Vision, 13 größter Multikill, 14 Gold, 15 Quadrakills, 16 Pentakills
      mine[id] = [p.championName, p.win ? 1 : 0, p.kills, p.deaths, p.assists, m.info.queueId, m.info.gameStartTimestamp, m.info.gameDuration, p.teamId, p.teamPosition || '', p.totalDamageDealtToChampions || 0, (p.totalMinionsKilled || 0) + (p.neutralMinionsKilled || 0), p.visionScore || 0, p.largestMultiKill || 0, p.goldEarned || 0, p.quadraKills || 0, p.pentaKills || 0];
    }
    matches[rid] = mine;
    const champs = {};
    for (const [c, w, k, d, a] of Object.values(mine)) { const x = champs[c] || (champs[c] = { g: 0, w: 0, k: 0, d: 0, a: 0 }); x.g++; x.w += w; x.k += k; x.d += d; x.a += a; }
    const diff = (n, b) => (n != null && b != null ? n - b : 0);
    accounts[rid] = { owner: name, main: isMain, riot: rid, solo, flex, champs, gainSolo: phase === 'lan' ? diff(val(solo), base[rid].solo) : 0, gainFlex: phase === 'lan' ? diff(val(flex), base[rid].flex) : 0 };
    console.log(name, rid, isMain ? '(Haupt)' : '(Zweit)', solo ? `${solo.tier} ${solo.rank} ${solo.lp}` : 'unranked', Object.keys(mine).length, 'Spiele');
  } catch (e) {
    if (/ungültig/.test(e.message)) throw e;
    console.log(name, rid, 'Fehler:', e.message); accounts[rid] = { owner: name, main: isMain, error: e.message };
  }
}
for (const [name, rid, isMain] of accts) if (isMain && accounts[rid]) players[name] = accounts[rid];
const live = new Set(accts.map((x) => x[1]));
for (const k of Object.keys(puuid)) if (!live.has(k)) { delete puuid[k]; delete matches[k]; delete base[k]; delete hist[k]; }
for (const k of Object.keys(hist)) if (!live.has(k)) delete hist[k];
for (const k of Object.keys(matches)) if (!live.has(k)) delete matches[k];
for (const k of Object.keys(base)) if (!live.has(k)) delete base[k];
await putDoc('stats', { updatedAt: Date.now(), phase, players, accounts, base, puuid, matches, hist, comp: { start: COMP_START, end: COMP_END, base: comp.base, cur: comp.cur } });
console.log('Fertig,', calls, 'Riot-Anfragen.');
