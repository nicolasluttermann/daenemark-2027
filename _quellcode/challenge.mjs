// pYo-Score-Challenge: gemeinsame Rechenlogik für die Website (app.js) und den Riot-Abgleich (scripts/riot-sync.mjs).
// Die Einstellungen stehen zentral in config.js unter LAN_CONFIG.challenge. Was dort fehlt, kommt aus DEFAULTS.

export const DEFAULTS = {
  start: '2026-12-19T18:00:00+01:00', // erstes Spiel, das zählt (Spielbeginn, deutsche Zeit)
  end: '2027-03-28T17:59:59+02:00',   // letzte Sekunde, in der ein Spiel noch beginnen darf (am 28.03. gilt schon Sommerzeit)
  virtualWins: 50,                     // pYo Score = (Siege + virtualWins) / (Spiele + virtualGames) × 100
  virtualGames: 100,
  minGames: 50,                        // so viele Spiele braucht man je Queue für die Wertung
  freezeHours: 12,                     // so lange nach dem Ende werden noch Spiele nachgetragen, die vor dem Ende begonnen haben
};
export const QUEUE_ID = { s: 420, f: 440 };
export const QUEUE_NAME = { s: 'Solo/Duo', f: 'Flex' };

const num = (v, d) => (Number.isFinite(+v) && +v >= 0 ? +v : d);
export function settings(c) {
  const x = { ...DEFAULTS, ...(c && typeof c === 'object' ? c : {}) };
  let start = Date.parse(x.start), endIncl = Date.parse(x.end);
  if (!Number.isFinite(start)) start = Date.parse(DEFAULTS.start);
  if (!Number.isFinite(endIncl) || endIncl <= start) endIncl = Date.parse(DEFAULTS.end);
  let vw = num(x.virtualWins, DEFAULTS.virtualWins), vg = num(x.virtualGames, DEFAULTS.virtualGames);
  if (vw > vg) { vw = DEFAULTS.virtualWins; vg = DEFAULTS.virtualGames; }
  const end = endIncl + 1000; // exklusiv
  return { start, end, vw, vg, min: Math.round(num(x.minGames, DEFAULTS.minGames)), freeze: end + num(x.freezeHours, DEFAULTS.freezeHours) * 3600e3, raw: { ...x } };
}

// ---------- Score ----------
export const score = (w, g, S) => (w + S.vw) / (g + S.vg) * 100;
// exakter Vergleich ohne Rundung: > 0, wenn (w1, g1) den höheren Score hat
export const cmpScore = (w1, g1, w2, g2, S) => { const d = (w1 + S.vw) * (g2 + S.vg) - (w2 + S.vw) * (g1 + S.vg); return Math.abs(d) < 1e-9 ? 0 : d; };
export const fmtScore = (x) => (Math.round(x * 100) / 100).toFixed(2).replace('.', ',');

// ---------- deutsche Zeit ----------
const BER = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
export function berlin(ms) {
  const o = {}; for (const p of BER.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second };
}
const offset = (t) => { const b = berlin(t); return Date.UTC(b.y, b.mo - 1, b.d, b.h, b.mi, b.s) - Math.floor(t / 1000) * 1000; };
// Beginn (00:00 deutsche Zeit) des Tages, in dem ms liegt
export function berlinMidnight(ms) {
  const b = berlin(ms), u = Date.UTC(b.y, b.mo - 1, b.d);
  return u - offset(u - offset(u));
}
export const dayKey = (ms) => { const b = berlin(ms); return `${b.y}-${String(b.mo).padStart(2, '0')}-${String(b.d).padStart(2, '0')}`; };

// ---------- gespeicherte Spiele ----------
// Ein Spiel: { id: Match-ID, q: 's' (Solo/Duo) | 'f' (Flex), t: Spielbeginn (ms), w: 1/0, c: Champion, k, d, a }
// In Firestore als Text "id,q,sek,w,c,k,d,a;..." – so bleibt das Dokument klein.
// Zusatzfelder (nur Statistik/Head-to-Head, nicht für die Wertung): Dauer s, Team 1/2, CS, Schaden, Vision, Team-Kills, Position
const XF = ['dur', 'tm', 'cs', 'dmg', 'vis', 'tk', 'pos'];
// Match-IDs ohne „EUW1_“ (spart Platz), decode setzt das Präfix wieder davor.
// liteBefore: Zusatzfelder nur für Spiele ab diesem Zeitpunkt (Notbremse, falls das Dokument zu groß wird)
export function encode(list, liteBefore = 0) {
  return list.map((m) => {
    const b = [String(m.id).replace(/^EUW1_/, ''), m.q, Math.floor(m.t / 1000), m.w ? 1 : 0, String(m.c || '').replace(/[,;]/g, ''), m.k | 0, m.d | 0, m.a | 0];
    if (m.dur != null && m.t >= liteBefore) b.push(...XF.map((k) => (m[k] == null ? '' : String(m[k]).replace(/[,;]/g, ''))));
    return b.join(',');
  }).join(';');
}
export function decode(s) {
  if (!s) return [];
  return String(s).split(';').filter(Boolean).map((e) => {
    const f = e.split(','), [id0, q, t, w, c, k, d, a] = f, id = id0.includes('_') ? id0 : 'EUW1_' + id0, o = { id, q, t: +t * 1000, w: +w ? 1 : 0, c, k: +k, d: +d, a: +a };
    if (f.length > 8) XF.forEach((key, i) => { const v = f[8 + i]; o[key] = v === '' || v == null ? null : key === 'pos' ? v : +v; });
    return o;
  });
}
const byT = (a, b) => a.t - b.t || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
// zusammenführen: jede Match-ID nur einmal (die Liste gehört immer zu genau einem Spieler, also Schlüssel Match-ID + PUUID)
export function merge(...lists) {
  const m = new Map();
  for (const l of lists) for (const x of l || []) if (x && x.id && !m.has(x.id)) m.set(x.id, x);
  return [...m.values()].sort(byT);
}

// Remake: Riot setzt gameEndedInEarlySurrender. Eine normale frühe Aufgabe (ab Minute 15) ist eine reguläre Niederlage.
export function isRemake(info) {
  const ps = (info && info.participants) || [];
  if (ps.some((p) => p.gameEndedInEarlySurrender)) return true;
  if (typeof info.endOfGameResult === 'string' && /abort/i.test(info.endOfGameResult)) return true;
  if (!ps.some((p) => 'gameEndedInEarlySurrender' in p) && info.gameDuration < 300) return true; // alte Spiele ohne das Feld
  return false;
}
// Match-V5-Antwort prüfen: { m: Spiel } oder { skip: Grund }
export function classify(match, puuid, S) {
  const info = match && match.info;
  if (!info || !match.metadata) return { skip: 'fehlt' };
  const q = info.queueId === QUEUE_ID.s ? 's' : info.queueId === QUEUE_ID.f ? 'f' : null;
  if (!q) return { skip: 'queue' };
  const t = info.gameStartTimestamp || info.gameCreation;
  if (!(t >= S.start && t < S.end)) return { skip: 'zeit' };
  const p = (info.participants || []).find((x) => x.puuid === puuid);
  if (!p) return { skip: 'spieler' };
  if (isRemake(info)) return { skip: 'remake' };
  const tk = (info.participants || []).filter((x) => x.teamId === p.teamId).reduce((s2, x) => s2 + (x.kills || 0), 0);
  const POS = { TOP: 'T', JUNGLE: 'J', MIDDLE: 'M', BOTTOM: 'B', UTILITY: 'U' };
  return { m: { id: match.metadata.matchId, q, t: Math.floor(t / 1000) * 1000, w: p.win ? 1 : 0, c: p.championName || '', k: p.kills || 0, d: p.deaths || 0, a: p.assists || 0,
    dur: info.gameDuration || null, tm: p.teamId === 100 ? 1 : p.teamId === 200 ? 2 : null, cs: (p.totalMinionsKilled || 0) + (p.neutralMinionsKilled || 0), dmg: p.totalDamageDealtToChampions ?? null, vis: p.visionScore ?? null, tk, pos: POS[p.teamPosition] || '' } };
}

// ---------- Auswertung eines Spielers in einer Queue ----------
// cutoff: nur Spiele, die vorher begonnen haben (für „seit gestern“ und Tagesstände)
export function stats(list, q, S, cutoff = Infinity) {
  const ms = (list || []).filter((m) => m.q === q && m.t >= S.start && m.t < S.end && m.t < cutoff).sort(byT);
  let w = 0, g = 0, k = 0, d = 0, a = 0, run = 0, maxW = 0, maxL = 0, best = null, night = 0;
  const series = [], champs = {};
  for (const m of ms) {
    g++; w += m.w; k += m.k; d += m.d; a += m.a;
    run = m.w ? (run > 0 ? run + 1 : 1) : (run < 0 ? run - 1 : -1);
    if (run > maxW) maxW = run; if (-run > maxL) maxL = -run;
    const sc = score(w, g, S);
    series.push([m.t, g, sc, m.w]);
    if (g >= S.min && (best == null || sc > best)) best = sc;
    if (berlin(m.t).h < 6) night++;
    const c = champs[m.c] || (champs[m.c] = { c: m.c, g: 0, w: 0, k: 0, d: 0, a: 0 }); c.g++; c.w += m.w; c.k += m.k; c.d += m.d; c.a += m.a;
  }
  return {
    g, w, l: g - w, wr: g ? w / g : 0, score: score(w, g, S), q: g >= S.min, missing: Math.max(0, S.min - g),
    streak: run, maxW, maxL, best, night, k, d, a, kda: (k + a) / Math.max(1, d),
    last10: ms.slice(-10).map((m) => m.w), recent: ms.slice(-10).reverse(), series,
    champs: Object.values(champs).sort((x, y) => y.g - x.g || y.w - x.w || (x.c < y.c ? -1 : 1)),
  };
}

// ---------- Rangliste ----------
// players: [{ n: Name, list: [Spiele] }]. Sortiert nach ungerundetem Score, bei Gleichstand mehr Spiele vorn, sonst geteilter Platz.
export function standings(players, q, S, cutoff = Infinity) {
  const rows = players.map((p) => ({ n: p.n, ...stats(p.list, q, S, cutoff) }));
  const cmp = (a, b) => -cmpScore(a.w, a.g, b.w, b.g, S) || b.g - a.g;
  const ranked = rows.filter((r) => r.q).sort((a, b) => cmp(a, b) || a.n.localeCompare(b.n, 'de'));
  ranked.forEach((r, i) => { r.place = i && cmp(ranked[i - 1], r) === 0 ? ranked[i - 1].place : i + 1; });
  const open = rows.filter((r) => !r.q).sort((a, b) => b.g - a.g || -cmpScore(a.w, a.g, b.w, b.g, S) || a.n.localeCompare(b.n, 'de'));
  return { ranked, open, rows };
}

// Wie viele Siege in Folge, bis man vor dem aktuellen Ersten liegt (Mindestspiele eingerechnet)?
// leader: { w, g } oder null (noch niemand qualifiziert). null als Ergebnis = nicht erreichbar.
export function winsNeeded(me, leader, S) {
  for (let n = 0; n <= 100000; n++) {
    const w = me.w + n, g = me.g + n;
    if (g < S.min) continue;
    if (!leader) return n;
    const c = cmpScore(w, g, leader.w, leader.g, S);
    if (c > 0 || (c === 0 && g > leader.g)) return n;
  }
  return null;
}
// Wie viele Niederlagen in Folge, bis der Zweite vorbeizieht? (für den aktuellen Ersten)
export function lossesToLose(me, second, S) {
  if (!second) return null;
  for (let n = 0; n <= 100000; n++) {
    const c = cmpScore(me.w, me.g + n, second.w, second.g, S);
    if (c < 0 || (c === 0 && second.g > me.g + n)) return n;
  }
  return null;
}

// ---------- Hall of Fame & Shame (je Queue, ohne Einfluss auf die Wertung) ----------
// Leistungs-Durchschnitte erst ab der Mindestspielzahl (q).
export const AWARDS = [
  { id: 'chosen', e: '🏆', t: 'The Chosen One', d: 'Höchster pYo Score', fmt: 'score' },
  { id: 'elo', e: '👑', t: 'Elo-König', d: 'Höchster Rang während der Challenge', fmt: 'rank' },
  { id: 'grind', e: '💼', t: 'Bürgergeldbeauftragter', d: 'Meiste Spiele', f: (r) => r.g || null, fmt: 'games' },
  { id: 'unstop', e: '🔥', t: 'Unstoppable', d: 'Längste Siegesserie', f: (r) => r.maxW || null, fmt: 'wins' },
  { id: 'insolv', e: '📉', t: 'Insolvenzverwalter', d: 'Längste Niederlagenserie', f: (r) => r.maxL || null, fmt: 'losses' },
  { id: 'hard', e: '🧱', t: 'Hardstuck des Jahres', d: 'Meiste Spiele bei 49–51 % Winrate', f: (r) => (r.q && r.w * 100 >= 49 * r.g && r.w * 100 <= 51 * r.g ? r.g : null), fmt: 'games' },
  { id: 'gepaeck', e: '🎒', t: 'Schweres Gepäck', d: 'Niedrigster pYo Score', fmt: 'score' },
  { id: 'night', e: '🌙', t: 'Noch eine letzte Runde', d: 'Meiste Spiele zwischen 0 und 6 Uhr', f: (r) => r.night || null, fmt: 'games' },
  { id: 'feed', e: '☠️', t: 'Internationaler Feedmeister', d: 'Meiste Tode pro Spiel', f: (r) => (r.q ? r.d / r.g : null), fmt: 'avg' },
  { id: 'kda', e: '🐀', t: 'KDA-Player', d: 'Höchste KDA', f: (r) => (r.q ? r.kda : null), fmt: 'kda' },
  { id: 'otp', e: '🎭', t: 'One-Trick-Pony', d: 'Höchster Anteil eines Champions', f: (r) => (r.q && r.champs[0] ? r.champs[0].g / r.g : null), fmt: 'share' },
  { id: 'social', e: '🤝', t: 'Sozialarbeiter', d: 'Meiste Assists pro Spiel', f: (r) => (r.q ? r.a / r.g : null), fmt: 'avg' },
];
// st: Ergebnis von standings(); peaks: { Name: { v, tier, rank, lp } }. Liefert je Titel { ...def, who: [Namen], v, row }.
export function awards(st, peaks, S) {
  const out = [];
  for (const def of AWARDS) {
    let who = [], v = null, extra = null;
    if (def.id === 'chosen' || def.id === 'gepaeck') {
      if (st.ranked.length >= (def.id === 'gepaeck' ? 2 : 1)) {
        const pl = def.id === 'chosen' ? 1 : st.ranked[st.ranked.length - 1].place;
        const rs = st.ranked.filter((r) => r.place === pl); who = rs.map((r) => r.n); v = rs[0].score;
      }
    } else if (def.id === 'elo') {
      for (const [n, p] of Object.entries(peaks || {})) {
        if (!p || p.v == null) continue;
        if (v == null || p.v > v) { v = p.v; who = [n]; extra = p; } else if (p.v === v) who.push(n);
      }
    } else {
      for (const r of st.rows) {
        const x = def.f(r); if (x == null || !Number.isFinite(x)) continue;
        if (v == null || x > v + 1e-9) { v = x; who = [r.n]; } else if (Math.abs(x - v) <= 1e-9) who.push(r.n);
      }
    }
    if (def.id === 'otp' && who.length) extra = st.rows.find((r) => r.n === who[0]).champs[0].c;
    out.push({ ...def, who, v, extra });
  }
  return out;
}

// Tagesstände (Stand jeweils 24 Uhr deutscher Zeit) für Verlauf und Pfeile; als Text, damit Firestore wenig indexieren muss
export function dailySnapshots(players, S, now) {
  const out = {}, last = Math.min(now, S.end);
  for (let t = berlinMidnight(S.start + 3600e3); t < last;) {
    const next = berlinMidnight(t + 30 * 3600e3), cut = Math.min(next, S.end);
    if (cut > now) break;
    const day = {};
    for (const q of ['s', 'f']) { const st = standings(players, q, S, cut); day[q] = [...st.ranked, ...st.open].map((r) => [r.n, r.place || 0, Math.round(r.score * 100) / 100, r.g]); }
    out[dayKey(t)] = JSON.stringify(day);
    t = next;
  }
  return out;
}
