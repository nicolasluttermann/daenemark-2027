// Tests der pYo-Score-Logik: node --test scripts/test/
import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../../_quellcode/challenge.mjs';

const S = C.settings();
const T0 = S.start;
let nid = 0;
const games = (q, w, l, t = T0 + 3600e3, c = 'Ahri') => [...Array(w + l)].map((_, i) => ({ id: 'EUW1_' + ++nid, q, t: t + i * 3600e3, w: i < w ? 1 : 0, c, k: 5, d: 4, a: 7 }));

test('Score: alle vorgegebenen Testfälle', () => {
  const cases = [[0, 0, '50,00'], [10, 0, '54,55'], [31, 19, '54,00'], [60, 40, '55,00'], [116, 84, '55,33'], [168, 132, '54,50'], [100, 100, '50,00'], [46, 54, '48,00']];
  for (const [w, l, exp] of cases) assert.equal(C.fmtScore(C.score(w, w + l, S)), exp, `${w}/${l}`);
});

test('Einstellungen: Zeitraum in deutscher Zeit, Gewichtung änderbar', () => {
  assert.equal(new Date(S.start).toISOString(), '2026-12-19T17:00:00.000Z'); // 19.12. 18 Uhr
  assert.equal(new Date(S.end).toISOString(), '2027-03-28T16:00:00.000Z'); // 28.03. 18 Uhr Sommerzeit, exklusiv
  const S2 = C.settings({ virtualWins: 25, virtualGames: 50, minGames: 30 });
  assert.equal(C.fmtScore(C.score(10, 10, S2)), '58,33');
  assert.equal(S2.min, 30);
  assert.equal(C.settings({ virtualWins: 80, virtualGames: 50 }).vw, 50); // unsinnige Werte -> Standard
});

test('Qualifikation: ab 50 Spielen je Queue, Fortschritt und fehlende Spiele', () => {
  const p49 = C.stats(games('s', 30, 19), 's', S), p50 = C.stats(games('s', 30, 20), 's', S);
  assert.equal(p49.q, false); assert.equal(p49.missing, 1); assert.equal(p49.g, 49);
  assert.equal(p50.q, true); assert.equal(p50.missing, 0);
  const st = C.standings([{ n: 'A', list: games('s', 30, 19) }, { n: 'B', list: games('s', 20, 30) }], 's', S);
  assert.deepEqual(st.ranked.map((r) => r.n), ['B']);
  assert.deepEqual(st.open.map((r) => r.n), ['A']);
  assert.equal(st.ranked[0].place, 1);
  assert.equal(st.open[0].place, undefined); // kein Podiumsplatz
});

test('Sortierung: ungerundeter Score, dann mehr Spiele, sonst geteilter Platz', () => {
  // gleicher Score 55,333… (116/200 und 33/50): mehr Spiele vorn
  const st = C.standings([
    { n: 'Kurz', list: games('s', 33, 17) }, { n: 'Lang', list: games('s', 116, 84) },
    { n: 'Zwilling', list: games('s', 116, 84) }, { n: 'Oben', list: games('s', 60, 40) }, { n: 'Unten', list: games('s', 23, 27) },
  ], 's', S);
  assert.deepEqual(st.ranked.map((r) => [r.n, r.place]), [['Lang', 1], ['Zwilling', 1], ['Kurz', 3], ['Oben', 4], ['Unten', 5]]);
  // zwei Scores, die gerundet gleich aussehen, aber verschieden sind
  let pair = null;
  for (let g1 = 50; g1 < 400 && !pair; g1++) for (let w1 = 0; w1 <= g1 && !pair; w1++) {
    const a = C.score(w1, g1, S); if (C.fmtScore(a) !== '55,33') continue;
    for (let g2 = 50; g2 < 400 && !pair; g2++) for (let w2 = 0; w2 <= g2; w2++) { const b = C.score(w2, g2, S); if (C.fmtScore(b) === '55,33' && Math.abs(a - b) > 1e-6) { pair = a > b ? [[w1, g1], [w2, g2]] : [[w2, g2], [w1, g1]]; break; } }
  }
  assert.ok(pair, 'Paar gefunden');
  const [[wh, gh], [wl, gl]] = pair;
  const st2 = C.standings([{ n: 'Tief', list: games('s', wl, gl - wl) }, { n: 'Hoch', list: games('s', wh, gh - wh) }], 's', S);
  assert.deepEqual(st2.ranked.map((r) => r.n), ['Hoch', 'Tief']);
  assert.notEqual(st2.ranked[0].place, st2.ranked[1].place);
});

test('Getrennte Queues: 40 Solo + 30 Flex ist nirgends qualifiziert', () => {
  const list = [...games('s', 25, 15), ...games('f', 20, 10)];
  const s = C.stats(list, 's', S), f = C.stats(list, 'f', S);
  assert.equal(s.g, 40); assert.equal(f.g, 30); assert.equal(s.q, false); assert.equal(f.q, false);
  const both = [...games('s', 30, 20), ...games('f', 10, 45)];
  assert.equal(C.stats(both, 's', S).q, true); assert.equal(C.stats(both, 'f', S).q, true);
  assert.equal(C.fmtScore(C.stats(both, 'f', S).score), C.fmtScore(C.score(10, 55, S)));
});

test('Doppelte Spiele werden nur einmal gezählt (Match-ID je Spieler)', () => {
  const a = games('s', 3, 2);
  const merged = C.merge(a, a.slice(1, 4), C.decode(C.encode(a)));
  assert.equal(merged.length, 5);
  assert.deepEqual(C.decode(C.encode(merged)), merged);
});

const mk = (q, t, me, extra = {}) => ({ metadata: { matchId: 'EUW1_' + ++nid }, info: { queueId: q, gameStartTimestamp: t, gameDuration: extra.dur || 1800, endOfGameResult: 'GameComplete', participants: [
  { puuid: 'ME', win: me.win, championName: 'Jinx', kills: 7, deaths: 2, assists: 9, gameEndedInEarlySurrender: !!extra.remake, gameEndedInSurrender: !!extra.ff },
  { puuid: 'X', win: !me.win, championName: 'Ahri', kills: 1, deaths: 1, assists: 1, gameEndedInEarlySurrender: !!extra.remake, gameEndedInSurrender: !!extra.ff }] } });

test('Filter: nur 420/440 im Zeitraum, Remakes raus, frühe Aufgabe zählt als Niederlage', () => {
  assert.equal(C.classify(mk(420, T0, { win: true }), 'ME', S).m.q, 's');
  assert.equal(C.classify(mk(440, T0, { win: true }), 'ME', S).m.q, 'f');
  for (const q of [400, 430, 450, 1700, 0, 830, 490]) assert.equal(C.classify(mk(q, T0 + 1e6, { win: true }), 'ME', S).skip, 'queue');
  assert.equal(C.classify(mk(420, T0 - 1, { win: true }), 'ME', S).skip, 'zeit');
  assert.ok(C.classify(mk(420, S.end - 1, { win: true }), 'ME', S).m); // 28.03. 17:59:59,999 zählt
  assert.equal(C.classify(mk(420, S.end, { win: true }), 'ME', S).skip, 'zeit');
  assert.equal(C.classify(mk(420, T0 + 1e6, { win: false }, { remake: true, dur: 200 }), 'ME', S).skip, 'remake');
  const ff = C.classify(mk(420, T0 + 1e6, { win: false }, { ff: true, dur: 900 }), 'ME', S);
  assert.equal(ff.m.w, 0); // reguläre Niederlage
  assert.equal(C.classify(mk(420, T0 + 1e6, { win: true }), 'NIEMAND', S).skip, 'spieler');
});

test('Serien, letzte 10, bester Score nach Quali, Nachtspiele', () => {
  const list = [...games('s', 0, 3), ...games('s', 5, 0, T0 + 10 * 864e5)];
  const r = C.stats(list, 's', S);
  assert.equal(r.streak, 5); assert.equal(r.maxW, 5); assert.equal(r.maxL, 3);
  assert.deepEqual(r.last10, [0, 0, 0, 1, 1, 1, 1, 1]);
  assert.equal(r.best, null); // nicht qualifiziert
  const q = C.stats(games('s', 40, 20), 's', S); // erst Siege, dann Niederlagen
  assert.equal(C.fmtScore(q.best), C.fmtScore(C.score(40, 50, S)));
  const night = C.stats([{ id: 'n1', q: 's', t: Date.parse('2026-12-20T03:30:00+01:00'), w: 1, c: 'A', k: 0, d: 0, a: 0 }, { id: 'n2', q: 's', t: Date.parse('2026-12-20T06:00:00+01:00'), w: 1, c: 'A', k: 0, d: 0, a: 0 }], 's', S);
  assert.equal(night.night, 1);
});

test('Was brauche ich für Platz 1?', () => {
  const leader = { w: 116, g: 200 }, me = { w: 31, g: 50 };
  const n = C.winsNeeded(me, leader, S);
  assert.ok(C.cmpScore(me.w + n, me.g + n, leader.w, leader.g, S) > 0);
  assert.ok(C.cmpScore(me.w + n - 1, me.g + n - 1, leader.w, leader.g, S) <= 0);
  assert.equal(C.winsNeeded({ w: 10, g: 20 }, null, S), 30); // erst Mindestspiele
  assert.equal(C.winsNeeded({ w: 49, g: 49 }, { w: 30, g: 50 }, S), 1); // ein Sieg: qualifiziert und vorn
  assert.equal(C.lossesToLose({ w: 60, g: 100 }, { w: 31, g: 50 }, S) > 0, true);
});

test('Hall of Fame & Shame', () => {
  const st = C.standings([
    { n: 'A', list: games('s', 60, 40, T0, 'Ahri') }, { n: 'B', list: [...games('s', 25, 25, T0, 'Zed'), ...games('s', 1, 0, T0, 'Lux')] },
    { n: 'C', list: games('s', 5, 0) },
  ], 's', S);
  const aw = Object.fromEntries(C.awards(st, { A: { v: 900, tier: 'PLATINUM', rank: 'II', lp: 0 }, B: { v: 2900, tier: 'MASTER', rank: 'I', lp: 100 } }, S).map((a) => [a.id, a]));
  assert.deepEqual(aw.chosen.who, ['A']);
  assert.deepEqual(aw.gepaeck.who, ['B']);
  assert.deepEqual(aw.elo.who, ['B']);
  assert.deepEqual(aw.grind.who, ['A']);
  assert.deepEqual(aw.hard.who, ['B']); // 26/51 = 51,0 %
  assert.deepEqual(aw.otp.who, ['A']); assert.equal(aw.otp.extra, 'Ahri');
  assert.ok(!aw.kda.who.includes('C')); // unter 50 Spielen keine Leistungswerte
  assert.deepEqual(aw.unstop.who, ['A']); // 60 Siege am Stück
});

test('Tagesstände und deutscher Tageswechsel', () => {
  assert.equal(new Date(C.berlinMidnight(Date.parse('2027-03-28T23:30:00+02:00'))).toISOString(), '2027-03-27T23:00:00.000Z');
  assert.equal(new Date(C.berlinMidnight(Date.parse('2027-03-29T00:30:00+02:00'))).toISOString(), '2027-03-28T22:00:00.000Z');
  const P = [{ n: 'A', list: games('s', 2, 1) }];
  const d = C.dailySnapshots(P, S, T0 + 2.5 * 864e5);
  assert.deepEqual(Object.keys(d), ['2026-12-19', '2026-12-20', '2026-12-21']); // Start 19.12. 18 Uhr + 60 h = 22.12. 6 Uhr
  assert.equal(JSON.parse(d['2026-12-19']).s[0][3], 3);
  const all = C.dailySnapshots(P, S, S.end + 864e5);
  assert.equal(Object.keys(all).length, 100); // 19.12. bis 28.03.
});
