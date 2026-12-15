// Prüft rund 55 Minuten lang jede Minute, wer gerade im Spiel ist, und schreibt das nach Firestore (meta/live).
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);

const RIOT = process.env.RIOT_KEY;
const KEY = process.env.LAN_KEY || (process.env.LAN_PASSWORD ? createHash('sha256').update('dk27|' + process.env.LAN_PASSWORD.trim()).digest('hex') : '');
if (!RIOT || !KEY) { console.log('RIOT_KEY oder LAN_PASSWORD fehlt.'); process.exit(0); }
const cfg = readFileSync(new URL('../config.js', import.meta.url), 'utf8');
const PROJECT = cfg.match(/projectId:\s*"([^"]+)"/)[1], FBKEY = cfg.match(/apiKey:\s*"([^"]+)"/)[1];
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/lan/${KEY}/meta`;
const RUN_MS = +(process.env.RUN_MINUTES || 55) * 60000, EVERY = +(process.env.EVERY_SEC || 60) * 1000, START = Date.now();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Netzwerkfehler (z. B. kurzer Timeout zu Firestore) sollen den Lauf nicht beenden: jede Anfrage hat ein Zeitlimit, Fehler werden nur geloggt
const _fetch = globalThis.fetch;
const fetch = (url, opt = {}) => _fetch(url, { signal: AbortSignal.timeout(20000), ...opt });
const err = (e) => (e && (e.cause && e.cause.code || e.name || e.message)) || String(e);

const dec = (v) => {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(dec);
  if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)]));
  return null;
};
const enc = (x) => {
  if (x === null || x === undefined) return { nullValue: null };
  if (typeof x === 'string') return { stringValue: x };
  if (typeof x === 'number') return Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x };
  if (typeof x === 'boolean') return { booleanValue: x };
  return { mapValue: { fields: Object.fromEntries(Object.entries(x).map(([k, v]) => [k, enc(v)])) } };
};
const getDoc = async (id) => { const r = await fetch(`${FS}/${id}?key=${FBKEY}`); if (!r.ok) return {}; const j = await r.json(); return dec({ mapValue: { fields: j.fields || {} } }); };
const GFS = FS.replace(KEY, 'ac135ab4fc26386c1cedc9ffbca620edce665a927bfc3a0a42b557540c94e683'); // Kopie für Gäste
const putDoc = async (id, data, base = FS) => { if (base === FS) await putDoc(id, data, GFS); const r = await fetch(`${base}/${id}?key=${FBKEY}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fields: enc(data).mapValue.fields }) }); if (!r.ok) console.log('Firestore', r.status, await r.text()); };

let champs = {};
for (let i = 0; i < 3 && !Object.keys(champs).length; i++) {
  try {
    const ver = (await (await fetch('https://ddragon.leagueoflegends.com/api/versions.json')).json())[0];
    champs = Object.fromEntries(Object.values((await (await fetch(`https://ddragon.leagueoflegends.com/cdn/${ver}/data/en_US/champion.json`)).json()).data).map((c) => [Number(c.key), c.id]));
  } catch (e) { console.log('Champion-Liste nicht geladen:', err(e)); await sleep(10000); }
}

let last = '', prevGames = {};
// Nach Spielende die betroffenen Accounts gleich abgleichen: nach 1 Minute (LP) und nach 4 Minuten (Match-Details sind dann bei Riot da)
const due = []; // [Zeitpunkt, Riot-ID]
async function syncDue() {
  const now = Date.now(), ids = [...new Set(due.filter((d) => d[0] <= now).map((d) => d[1]))];
  if (!ids.length) return;
  for (let i = due.length - 1; i >= 0; i--) if (due[i][0] <= now) due.splice(i, 1);
  console.log(new Date().toISOString(), 'Abgleich nach Spielende:', ids.join(', '));
  try { const r = await run('node', [new URL('./riot-sync.mjs', import.meta.url).pathname], { env: { ...process.env, ONLY: ids.join(','), GITHUB_EVENT_NAME: 'live' }, timeout: 240000 }); process.stdout.write(r.stdout); }
  catch (e) { console.log('Abgleich fehlgeschlagen:', e.message.slice(0, 300)); }
}
while (Date.now() - START < RUN_MS) {
  const t0 = Date.now();
  try {
  const stats = await getDoc('stats');
  const puuid = stats.puuid || {}, accts = stats.accounts || {};
  const games = {};
  for (const [rid, pu] of Object.entries(puuid)) {
    const owner = accts[rid] && accts[rid].owner; if (!owner || !pu || games[owner]) continue;
    const r = await fetch(`https://euw1.api.riotgames.com/lol/spectator/v5/active-games/by-summoner/${pu}`, { headers: { 'X-Riot-Token': RIOT } });
    if (r.status === 429) { await sleep(+(r.headers.get('retry-after') || 10) * 1000); continue; }
    if (r.status === 401 || r.status === 403) { console.log('Riot-Key ungültig oder abgelaufen'); process.exit(1); }
    if (r.ok) {
      const g = await r.json();
      // alle eigenen Leute in diesem Spiel auf einmal eintragen (spart Anfragen und zeigt, wer mit wem spielt)
      for (const x of g.participants || []) {
        const r2 = Object.keys(puuid).find((k) => puuid[k] === x.puuid); const o = r2 && accts[r2] && accts[r2].owner;
        if (!o || games[o]) continue;
        games[o] = { acct: r2, queue: g.gameQueueConfigId || 0, start: g.gameStartTime || Date.now(), champ: champs[x.championId] || '', game: String(g.gameId || ''), team: x.teamId || 0 };
      }
    }
    await sleep(700);
  }
  for (const [o, g] of Object.entries(prevGames)) if (!games[o] || games[o].game !== g.game) { const t = Date.now(); due.push([t + 60000, g.acct], [t + 240000, g.acct]); }
  prevGames = games;
  const sig = JSON.stringify(Object.keys(games).sort());
  await putDoc('live', { at: Date.now(), games });
  await syncDue();
  if (sig !== last) console.log(new Date().toISOString(), 'im Spiel:', Object.keys(games).join(', ') || 'niemand');
  last = sig;
  } catch (e) { console.log(new Date().toISOString(), 'Netzwerkfehler, nächster Versuch in einer Minute:', err(e)); }
  await sleep(Math.max(0, EVERY - (Date.now() - t0)));
}
try { await putDoc('live', { at: Date.now(), games: {} }); } catch (e) { console.log('Abschluss nicht geschrieben:', err(e)); }
