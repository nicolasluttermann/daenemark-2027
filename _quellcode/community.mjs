// Power Rankings und Spielerkarten: reine Logik ohne Browser-Abhängigkeiten (auch in Node testbar).
// Datenablage (alles in der Sammlung meta):
//   meta/pr                {rounds:{<rid>:{name,status,open,close,min,auto,members,prog,result,...}}}
//   meta/prb-<rid>-<id>    Stimmzettel einer Person {start,draft,draftAt,final,finalAt,skip,tok}
//   meta/cards             {rounds:{...wie oben},tol:{<id>:true}}
//   meta/cr-<rid>-<id>     Kartenbewertungen einer Person {r:{<ziel>:{MECH..FLEX:1-10|0,f:{..},at}}}
//   meta/pic-<id>          Porträt {d:'data:image/...',at,by}

// ---------- Zeit (Europe/Berlin) ----------
const TZ = 'Europe/Berlin';
const parts = (t) => {
  const p = {}; for (const x of new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(t))) p[x.type] = x.value;
  return p;
};
// Ortszeit Berlin -> Zeitstempel (beachtet Sommerzeit, keine N×24-h-Rechnung)
export function berlinTs(y, mo, d, h = 0, mi = 0) {
  let t = Date.UTC(y, mo - 1, d, h, mi);
  for (let i = 0; i < 3; i++) {
    const p = parts(t);
    const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
    t += Date.UTC(y, mo - 1, d, h, mi) - asUtc;
  }
  return t;
}
// "2027-01-13T15:00" (Berlin) <-> Zeitstempel, für datetime-local-Felder
export function fromLocal(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(s || ''));
  return m ? berlinTs(+m[1], +m[2], +m[3], +m[4], +m[5]) : NaN;
}
export function toLocal(t) {
  if (!Number.isFinite(t)) return '';
  const p = parts(t); return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

// ---------- Runden (gemeinsam für Power Rankings und Karten) ----------
// gespeichert: draft | planned | published | archived | cancelled; open/closed ergeben sich aus der Zeit
export const ROUND_LABEL = { draft: 'Entwurf', planned: 'Geplant', open: 'Offen', closed: 'Geschlossen', published: 'Veröffentlicht', archived: 'Archiviert', cancelled: 'Verworfen' };
export function roundState(r, now) {
  if (!r) return 'none';
  if (r.status !== 'planned') return ROUND_LABEL[r.status] ? r.status : 'draft';
  if (!(now >= r.open)) return 'planned';
  if (now < r.close) return 'open';
  return 'closed';
}
export const roundList = (rounds) => Object.entries(rounds || {}).map(([id, r]) => ({ id, ...r })).sort((a, b) => (a.open || a.createdAt || 0) - (b.open || b.createdAt || 0) || a.id.localeCompare(b.id));
// zuletzt veröffentlichte Runde (und die davor, für Platzänderungen)
export function published(rounds) {
  return roundList(rounds).filter((r) => (r.status === 'published' || r.status === 'archived') && r.result).sort((a, b) => (a.publishedAt || 0) - (b.publishedAt || 0));
}
export function roundErrors(r) {
  const e = [];
  if (!String(r.name || '').trim()) e.push('Die Runde braucht einen Namen.');
  if (!Number.isFinite(r.open) || !Number.isFinite(r.close)) e.push('Beginn und Frist fehlen.');
  else if (r.close <= r.open) e.push('Die Frist muss nach dem Beginn liegen.');
  if (!(r.min >= 1 && r.min <= 20)) e.push('Mindestbewertungen zwischen 1 und 20.');
  return e;
}
// Zeitstempel aus Firestore (Timestamp) oder Zahl
export const ms = (v) => (v && typeof v.toMillis === 'function' ? v.toMillis() : typeof v === 'number' ? v : v && typeof v.seconds === 'number' ? v.seconds * 1000 : null);

// ---------- Power Rankings ----------
export const PR_TEMPLATES = [
  { name: 'Preseason – Große Klappe', open: [2027, 1, 13, 15, 0], close: [2027, 1, 20, 15, 0] },
  { name: 'Halbzeit – Reality Check', open: [2027, 2, 14, 15, 0], close: [2027, 2, 21, 18, 0] },
  { name: 'Vor der LAN – Final Power Ranking', open: [2027, 3, 22, 15, 0], close: [2027, 3, 26, 18, 0] },
  { name: 'Nach der LAN – Wer hat geliefert?', open: [2027, 4, 5, 12, 0], close: [2027, 4, 12, 18, 0] },
];
export const bordaPoints = (m, r) => (100 * (m - r)) / (m - 1);

// Prüft einen Stimmzettel. Gibt '' zurück, wenn er gültig ist, sonst den Grund.
export function ballotError(order, members, voter) {
  if (!members.includes(voter)) return 'not-member';
  if (!Array.isArray(order)) return 'missing';
  const others = members.filter((x) => x !== voter);
  if (order.includes(voter)) return 'self';
  if (order.some((x) => !members.includes(x))) return 'foreign';
  if (new Set(order).size !== order.length) return 'duplicate';
  if (order.length !== others.length) return 'incomplete';
  return '';
}
export const BALLOT_ERR = { 'not-member': 'Du bist in dieser Runde nicht dabei.', missing: 'Kein Ranking vorhanden.', self: 'Du kannst dich nicht selbst einordnen.', foreign: 'Im Ranking steht jemand, der nicht zur Runde gehört.', duplicate: 'Jemand steht doppelt im Ranking.', incomplete: 'Es fehlen Personen im Ranking.', late: 'Die Frist ist abgelaufen.' };

// Wertung: ballots = {voterId: Stimmzettel-Dokument}. Zählt nur bestätigte, gültige, rechtzeitige Abgaben.
export function prResult(round, ballots, prev) {
  const members = round.members || [], m = members.length - 1, min = round.min || 5;
  const acc = Object.fromEntries(members.map((id) => [id, { id, sum: 0, n: 0 }]));
  let valid = 0, skipped = 0; const rejected = [];
  for (const voter of members) {
    const b = ballots[voter]; if (!b) continue;
    if (b.skip) { skipped++; continue; }
    if (!b.final) continue;
    const at = ms(b.finalAt);
    let why = ballotError(b.final, members, voter);
    if (!why && at != null && at >= round.close) why = 'late';
    if (why) { rejected.push({ voter, why }); continue; }
    valid++;
    b.final.forEach((id, i) => { acc[id].sum += m - (i + 1); acc[id].n++; });
  }
  const rows = Object.values(acc);
  // exakter Vergleich ohne Rundung: sum/n (m ist für alle gleich)
  const cmp = (a, b) => (a.n && b.n ? b.sum * a.n - a.sum * b.n : (b.n ? 1 : 0) - (a.n ? 1 : 0));
  rows.sort((a, b) => cmp(a, b) || a.id.localeCompare(b.id));
  rows.forEach((r, i) => { r.score = r.n && m >= 2 ? (100 * r.sum) / (r.n * (m - 1)) : null; r.place = i && !cmp(rows[i - 1], r) ? rows[i - 1].place : i + 1; });
  const short = rows.filter((r) => r.n < min).length;
  const out = { rows, valid, skipped, rejected, short, ok: m >= 2 && short === 0 };
  if (prev) withDelta(out.rows, prev);
  return out;
}
// Platzänderung zur vorigen veröffentlichten Runde; 'new' bei erster Teilnahme
export function withDelta(rows, prevRows) {
  const pp = Object.fromEntries((prevRows || []).map((r) => [r.id, r.place ?? r.p]));
  for (const r of rows) r.delta = pp[r.id] == null ? 'new' : pp[r.id] - (r.place ?? r.p);
  return rows;
}
// Kompakte, unveränderliche Form fürs Speichern
export const packPr = (res) => ({ rows: res.rows.map((r) => ({ id: r.id, s: r.score, n: r.n, p: r.place })), valid: res.valid, skipped: res.skipped });

// zufällige Startreihenfolge (Fisher-Yates)
export function shuffle(a, rnd = Math.random) {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}
// Reihenfolge mit dem aktuellen Teilnehmerkreis abgleichen (z. B. Startreihenfolge aus älterem Stand)
export function alignOrder(order, members, voter) {
  const others = members.filter((x) => x !== voter);
  const keep = (order || []).filter((x, i, a) => others.includes(x) && a.indexOf(x) === i);
  return [...keep, ...others.filter((x) => !keep.includes(x))];
}
export function move(order, from, to) {
  const x = order.slice(); if (from < 0 || from >= x.length) return x;
  to = Math.max(0, Math.min(x.length - 1, to));
  const [v] = x.splice(from, 1); x.splice(to, 0, v); return x;
}

// ---------- Spielerkarten ----------
export const CARD_CFG = {
  min: 5, cap: 99,
  attrs: [
    { id: 'MECH', t: 'Mechanik', d: 'Präzise Ausführung und Reaktionen', w: 20 },
    { id: 'MAK', t: 'Makro', d: 'Map Awareness, Objectives und Rotationen', w: 20 },
    { id: 'TEAM', t: 'Teamplay', d: 'Zusammenspiel und Unterstützung', w: 20 },
    { id: 'MENT', t: 'Mentalität', d: 'Ruhe nach Fehlern und Rückschlägen', w: 15 },
    { id: 'KOM', t: 'Kommunikation', d: 'Klare Calls und Zuhören', w: 15 },
    { id: 'FLEX', t: 'Flexibilität', d: 'Anpassung an Rollen, Champions und Spielsituationen', w: 10 },
  ],
  fun: [
    { id: 'TRASH', t: 'Trashtalk' }, { id: 'ENT', t: 'Entertainment' }, { id: 'COOK', t: 'Kochkünste' }, { id: 'TILT', t: 'Tilt-Gefahr' },
  ],
  tiers: [
    { min: 90, id: 'legendary', t: 'Legendary' }, { min: 80, id: 'elite', t: 'Elite' }, { min: 70, id: 'gold', t: 'Gold' },
    { min: 60, id: 'silver', t: 'Silber' }, { min: 0, id: 'bronze', t: 'Bronze' },
  ],
};
export const CARD_TEMPLATES = [
  { name: 'Scouting 1 – Erste Eindrücke', open: [2027, 2, 7, 15, 0], close: [2027, 2, 21, 18, 0] },
  { name: 'Scouting 2 – Vor der LAN', open: [2027, 3, 15, 15, 0], close: [2027, 3, 26, 18, 0] },
];
export function cardCfg(over) {
  const o = over && typeof over === 'object' ? over : {};
  const c = { ...CARD_CFG, ...o };
  if (o.weights) c.attrs = CARD_CFG.attrs.map((a) => ({ ...a, w: o.weights[a.id] ?? a.w }));
  return c;
}
export const tierOf = (ovr, cfg = CARD_CFG) => (ovr == null ? null : cfg.tiers.find((t) => ovr >= t.min) || cfg.tiers[cfg.tiers.length - 1]);
const okVal = (v) => Number.isInteger(v) && v >= 1 && v <= 10;
// gültiger Kartenwert eines Merkmals: Mittelwert × 10, höchstens cap; null unter der Mindestzahl
export function attrValue(vals, cfg = CARD_CFG) {
  const v = vals.filter(okVal);
  if (v.length < cfg.min) return { v: null, n: v.length };
  return { v: Math.min(cfg.cap, (v.reduce((s, x) => s + x, 0) / v.length) * 10), n: v.length };
}
// OVR aus sechs ungerundeten Kartenwerten, kaufmännisch gerundet; null, solange ein Wert fehlt
export function ovr(a, cfg = CARD_CFG) {
  if (cfg.attrs.some((x) => a[x.id] == null)) return null;
  const sum = cfg.attrs.reduce((s, x) => s + x.w * a[x.id], 0) / cfg.attrs.reduce((s, x) => s + x.w, 0);
  return Math.min(cfg.cap, Math.floor(sum + 0.5 + 1e-9));
}
export const cardRound = (v) => (v == null ? null : Math.floor(v + 0.5 + 1e-9));
// docs = {voterId: {r:{zielId:{MECH:..,f:{..},at}}}}
export function cardResult(round, docs, cfg = CARD_CFG) {
  const members = round.members || [];
  const out = {};
  for (const t of members) {
    const a = {}, n = {}, f = {}, fn = {};
    const got = members.filter((v) => v !== t).map((v) => {
      const x = docs[v] && docs[v].r && docs[v].r[t]; if (!x) return null;
      const at = ms(x.at); if (at != null && at >= round.close) return null;
      return x;
    }).filter(Boolean);
    for (const x of cfg.attrs) { const r = attrValue(got.map((g) => g[x.id]), cfg); a[x.id] = r.v; n[x.id] = r.n; }
    for (const x of cfg.fun) { const r = attrValue(got.map((g) => g.f && g.f[x.id]), cfg); f[x.id] = r.v; fn[x.id] = r.n; }
    out[t] = { a, n, ovr: ovr(a, cfg), f, fn, raters: got.length };
  }
  return out;
}
// Fortschritt einer Person: wie viele Mitspieler vollständig (alle sechs Felder gesetzt, auch „kann ich nicht beurteilen“)
export function rateState(x, cfg = CARD_CFG) {
  if (!x) return 'open';
  const set = cfg.attrs.filter((a) => Number.isInteger(x[a.id]) && x[a.id] >= 0 && x[a.id] <= 10).length;
  return set === cfg.attrs.length ? 'done' : set ? 'part' : 'open';
}
// Kompakt speichern (Werte ungerundet)
export function packCards(res) {
  const o = {};
  for (const [id, r] of Object.entries(res)) o[id] = { a: r.a, n: r.n, o: r.ovr, f: r.f, fn: r.fn };
  return o;
}
