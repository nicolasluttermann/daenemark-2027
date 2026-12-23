// Ersatz für Riot-API und Firestore beim Testen von riot-sync.mjs (kein echtes Netz).
// Wird mit "node --import ./scripts/test/mock-riot.mjs scripts/riot-sync.mjs" geladen; Szenario und Zustand in JSON-Dateien.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const SC = JSON.parse(readFileSync(process.env.MOCK_SCENARIO, 'utf8'));
const STATE = process.env.MOCK_STATE;
const db = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {};
const NOW = +process.env.MOCK_NOW;
Date.now = () => NOW;
const dec = (v) => { if (!v) return null; if ('stringValue' in v) return v.stringValue; if ('integerValue' in v) return Number(v.integerValue); if ('doubleValue' in v) return v.doubleValue; if ('booleanValue' in v) return v.booleanValue; if ('nullValue' in v) return null; if ('arrayValue' in v) return (v.arrayValue.values || []).map(dec); if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])); return null; };
const enc = (x) => { if (x === null || x === undefined) return { nullValue: null }; if (typeof x === 'string') return { stringValue: x }; if (typeof x === 'boolean') return { booleanValue: x }; if (typeof x === 'number') return Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x }; if (Array.isArray(x)) return { arrayValue: { values: x.map(enc) } }; return { mapValue: { fields: Object.fromEntries(Object.entries(x).map(([k, v]) => [k, enc(v)])) } }; };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
const log = [];
globalThis.fetch = async (url, opt = {}) => {
  const u = new URL(url); log.push(u.pathname + u.search);
  if (u.hostname === 'firestore.googleapis.com') {
    const m = u.pathname.match(/\/lan\/([^/]+)\/meta\/([^/]+)$/); if (!m) throw new Error('Mock: unbekannter Firestore-Pfad ' + u.pathname);
    const key = m[1] + '/' + m[2];
    if ((opt.method || 'GET') === 'PATCH') { db[key] = dec({ mapValue: { fields: JSON.parse(opt.body).fields } }); writeFileSync(STATE, JSON.stringify(db)); return json({}); }
    if (m[2]==='group92-index' && m[1]===process.env.LAN_KEY) return json({fields:{payload:{bytesValue:SC.index}}});
    if (m[2] === 'fun') return json({ fields: enc(SC.fun).mapValue.fields });
    // gleichzeitiger zweiter Abgleich: beim zweiten Lesen von challenge liegt ein zusätzliches Spiel vor
    if (m[2] === 'challenge' && SC.concurrent && db[key]) { SC._reads = (SC._reads || 0) + 1; if (SC._reads === 2) { const d = JSON.parse(JSON.stringify(db[key])); for (const [rid, add] of Object.entries(SC.concurrent)) d.p[rid].m += (d.p[rid].m ? ';' : '') + add; return json({ fields: enc(d).mapValue.fields }); } }
    return db[key] ? json({ fields: enc(db[key]).mapValue.fields }) : json({ error: 'not found' }, 404);
  }
  if (u.hostname.endsWith('.api.riotgames.com')) {
    let m;
    if ((m = u.pathname.match(/by-riot-id\/([^/]+)\/([^/]+)$/))) { const rid = decodeURIComponent(m[1]) + '#' + decodeURIComponent(m[2]); return SC.puuid[rid] ? json({ puuid: SC.puuid[rid] }) : json({}, 404); }
    if ((m = u.pathname.match(/entries\/by-puuid\/(.+)$/))) return json(SC.league[m[1]] || []);
    if ((m = u.pathname.match(/matches\/by-puuid\/([^/]+)\/ids$/))) {
      const p = u.searchParams, st = p.get('startTime'), en = p.get('endTime'), start = +(p.get('start') || 0), count = +(p.get('count') || 20);
      let ids = Object.values(SC.matches).filter((x) => x.info.participants.some((q) => q.puuid === m[1])).filter((x) => SC.queues420440only === false || true);
      if (st) ids = ids.filter((x) => x.info.gameStartTimestamp >= st * 1000);
      if (en) ids = ids.filter((x) => x.info.gameStartTimestamp <= en * 1000);
      ids = ids.sort((a, b) => b.info.gameStartTimestamp - a.info.gameStartTimestamp).map((x) => x.metadata.matchId);
      return json(ids.slice(start, start + count));
    }
    if ((m = u.pathname.match(/matches\/([^/]+)$/))) return SC.matches[m[1]] ? json(SC.matches[m[1]]) : json({}, 404);
    throw new Error('Mock: unbekannter Riot-Pfad ' + u.pathname);
  }
  throw new Error('Mock: kein Netz erlaubt (' + url + ')');
};
process.on('exit', () => { if (process.env.MOCK_LOG) writeFileSync(process.env.MOCK_LOG, JSON.stringify(log)); });
