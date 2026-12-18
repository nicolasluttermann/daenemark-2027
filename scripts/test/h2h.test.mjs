// Head-to-Head-Logik (Abnahmetest H7) und Zusatzfelder der Challenge-Speicherung
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as H from '../../_quellcode/h2h.mjs';
import * as C from '../../_quellcode/challenge.mjs';

const T0 = Date.UTC(2027, 0, 10, 18);
const g = (id, w, o = {}) => ({ id, q: 's', t: T0 + Number(id.replace(/\D/g, '')) * 36e5, w, c: 'Ahri', k: 5, d: 2, a: 7, dur: 1800, tm: null, cs: 210, dmg: 24000, vis: 30, tk: 25, pos: 'M', ...o });

test('H7: fünf gemeinsame Spiele – 3 zusammen (2 Siege), 2 gegeneinander (1:1)', () => {
  // gleiches Team = gleiches Ergebnis; Team-Angabe stimmt jeweils dazu
  const A = [g('m1', 1, { tm: 1 }), g('m2', 1, { tm: 2 }), g('m3', 0, { tm: 1 }), g('m4', 1, { tm: 1 }), g('m5', 0, { tm: 2 }), g('m6', 1), g('m7', 0)];
  const B = [g('m1', 1, { tm: 1, c: 'Lee Sin' }), g('m2', 1, { tm: 2 }), g('m3', 0, { tm: 1 }), g('m4', 0, { tm: 2 }), g('m5', 1, { tm: 1 }), g('m8', 1)];
  const d = H.duels(A, B);
  assert.equal(d.together.g, 3);
  assert.equal(d.together.w, 2);
  assert.equal(d.together.l, 1);
  assert.equal((d.together.wr * 100).toFixed(1), '66.7');
  assert.equal(d.against.g, 2);
  assert.equal(d.against.a, 1);
  assert.equal(d.against.b, 1);
  assert.equal(d.bad, 0);
  // neueste Partie zuerst, Champions beider Seiten bleiben erhalten
  assert.deepEqual(d.together.list.map((x) => x.id), ['m3', 'm2', 'm1']);
  assert.equal(d.together.list[2].b.c, 'Lee Sin');
  assert.equal(H.line(d, 'A', 'B'), "Zusammen 2 von 3 gewonnen. Gegeneinander steht's 1:1.");
});

test('Keine Doppelzählung: dieselbe Partie doppelt in einer Historie zählt einmal; Seiten tauschen spiegelt das Ergebnis', () => {
  const A = [g('m1', 1), g('m1', 1), g('m2', 1), g('m3', 0)];
  const B = [g('m1', 1), g('m2', 0), g('m2', 0), g('m3', 1)];
  const d = H.duels(A, B), r = H.duels(B, A);
  assert.equal(d.together.g, 1);
  assert.equal(d.against.g, 2);
  assert.equal(d.against.a, 1);
  assert.equal(r.against.a, d.against.b);
  assert.equal(r.together.w, d.together.w);
  assert.equal(H.line(H.duels([g('m1', 1), g('m2', 1)], [g('m1', 0), g('m2', 0)]), 'Ana', 'Ben'), "Gegeneinander steht's 2:0 für Ana.");
});

test('Widersprüchliche Partien (Queue oder Team passt nicht zum Ergebnis) werden ausgeschlossen und gezählt', () => {
  const A = [g('m1', 1, { tm: 1 }), g('m2', 1, { q: 'f' }), g('m3', 1, { tm: 1 })];
  const B = [g('m1', 1, { tm: 2 }), g('m2', 1), g('m3', 0, { tm: 2 })];
  const d = H.duels(A, B);
  assert.equal(d.bad, 2);
  assert.equal(d.together.g, 0);
  assert.equal(d.against.g, 1);
});

test('Null gemeinsame Spiele: keine Winrate, kein Sieger, kein Spruch', () => {
  const d = H.duels([g('m1', 1)], [g('m2', 1)]);
  assert.equal(d.together.g, 0);
  assert.equal(d.together.wr, null);
  assert.equal(d.against.g, 0);
  assert.equal(H.line(d, 'A', 'B'), '');
  const s = H.summary([]);
  assert.equal(s.g, 0);
  assert.equal(s.wr, null);
  assert.equal(s.ratio, null);
  assert.equal(s.csm.v, null);
  assert.equal(s.kp.v, null);
});

test('Null Tode: KDA „perfect“ statt Division durch null, Rohwerte bleiben', () => {
  const s = H.summary([g('m1', 1, { k: 4, d: 0, a: 6 }), g('m2', 1, { k: 2, d: 0, a: 1 })]);
  assert.equal(s.ratio, 'perfect');
  assert.equal(s.K, 6);
  assert.equal(s.D, 0);
  assert.equal(s.A, 7);
  assert.equal(s.k, 3);
});

test('Kennzahlen: Summen durch Summen, fehlende Werte zählen nicht als 0 (n von N)', () => {
  const s = H.summary([
    g('m1', 1, { k: 10, d: 2, a: 5, cs: 300, dur: 1800, dmg: 30000, vis: 30, tk: 30 }),
    g('m2', 0, { k: 2, d: 6, a: 4, cs: 120, dur: 1200, dmg: null, vis: 10, tk: 0 }),
    g('m3', 1, { k: 4, d: 2, a: 6, cs: null, dur: null, dmg: 1, vis: null, tk: null }),
  ]);
  assert.equal(s.g, 3);
  assert.equal(s.w, 2);
  assert.equal(s.ratio, (16 + 15) / 10);
  assert.equal(s.csm.n, 2);
  assert.equal(s.csm.v, 420 / 50); // 420 CS in 50 Minuten
  assert.equal(s.dpm.n, 1);
  assert.equal(s.dpm.v, 1000);
  assert.equal(s.vpm.v, 40 / 50);
  assert.equal(s.kp.n, 1); // nur Spiele mit Team-Kills > 0
  assert.equal(s.kp.v, 15 / 30);
});

test('Siegesserie, letzte zehn und Lieblingschampions in zeitlicher Reihenfolge', () => {
  const L = ['m9', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm10', 'm11'].map((id) => g(id, 0));
  for (const x of L) if (['m2', 'm3', 'm4', 'm9', 'm10'].includes(x.id)) x.w = 1;
  L[3].c = 'Lux'; L[4].c = 'Lux'; L[5].c = 'Jinx';
  const s = H.summary(L);
  assert.equal(s.streak, 3);
  assert.deepEqual(s.last10, [1, 1, 1, 0, 0, 0, 0, 1, 1, 0]); // m2 … m11
  assert.equal(s.champs[0].c, 'Ahri');
  assert.equal(s.champs[1].c, 'Lux');
  assert.equal(s.champs[1].g, 2);
});

test('Queue-Wechsel und Zeiträume: Solo und Flex getrennt, Grenzen sauber, LAN nie mit Challenge gemischt', () => {
  const ch = { start: T0, end: T0 + 100 * 864e5 }, lan = { start: T0 + 200 * 864e5, end: T0 + 207 * 864e5 };
  const now = T0 + 40 * 864e5;
  const L = [g('m1', 1), g('m2', 1, { q: 'f' }), { ...g('m3', 0), t: now - 8 * 864e5 }, { ...g('m4', 1), t: now - 864e5 }];
  assert.equal(H.within(L, H.range('ch', now, ch, lan), 's').length, 3);
  assert.equal(H.within(L, H.range('ch', now, ch, lan), 'f').length, 1);
  assert.equal(H.within(L, H.range('7', now, ch, lan), 's').length, 1);
  assert.equal(H.within(L, H.range('30', now, ch, lan), 's').length, 2);
  const r = H.range('lan', now, ch, lan);
  assert.equal(r.src, 'lan');
  assert.equal(H.within(L, r, 's').length, 0);
  // eigener Bereich wird auf die Challenge begrenzt, falscher Bereich fällt auf die ganze Challenge zurück
  assert.deepEqual(H.range('custom', now, ch, lan, { from: T0 - 864e5, to: T0 + 864e5 }), { src: 'ch', from: T0, to: T0 + 864e5 });
  assert.deepEqual(H.range('custom', now, ch, lan, { from: 5, to: 1 }), { src: 'ch', from: ch.start, to: ch.end });
});

test('stats.matches-Einträge werden in dieselbe Form gebracht (alte Einträge ohne Team-Kills)', () => {
  const m = ['Ahri', 1, 5, 2, 7, 440, T0, 1800, 200, 'MIDDLE', 24000, 210, 30, 2, 12000, 0, 0, 25];
  const x = H.fromStats('EUW1_1', m);
  assert.deepEqual([x.q, x.w, x.tm, x.pos, x.cs, x.tk, x.dur], ['f', 1, 2, 'M', 210, 25, 1800]);
  const old = H.fromStats('EUW1_2', m.slice(0, 8));
  assert.equal(old.tk, null);
  assert.equal(old.cs, null);
  assert.equal(old.tm, null);
});

test('Challenge-Speicherung: Zusatzfelder überstehen encode/decode, alte Einträge bleiben lesbar, Wertung unverändert', () => {
  const full = { id: 'EUW1_7001', q: 's', t: T0, w: 1, c: 'Ahri', k: 5, d: 2, a: 7, dur: 1800, tm: 1, cs: 210, dmg: 24000, vis: 30, tk: 25, pos: 'M' };
  const bare = { id: 'EUW1_7002', q: 'f', t: T0 + 1000, w: 0, c: 'Lux', k: 1, d: 4, a: 9 };
  const s = C.encode([full, bare]);
  assert.ok(!s.includes('EUW1_'));
  const [a, b] = C.decode(s);
  assert.deepEqual(a, full);
  assert.deepEqual(b, bare);
  assert.deepEqual(C.decode('EUW1_9,s,1700000000,1,Ahri,1,2,3'), [{ id: 'EUW1_9', q: 's', t: 1700000000000, w: 1, c: 'Ahri', k: 1, d: 2, a: 3 }]);
  // Notbremse: ältere Spiele ohne Zusatzfelder
  const [a2] = C.decode(C.encode([full], T0 + 1));
  assert.equal(a2.dur, undefined);
  assert.equal(a2.w, 1);
  // fehlende Einzelwerte bleiben null
  const [a3] = C.decode(C.encode([{ ...full, dmg: null, pos: '' }]));
  assert.equal(a3.dmg, null);
  assert.equal(a3.pos, null);
});

test('classify liefert Zusatzfelder aus der Match-V5-Antwort', () => {
  const S = C.settings({ start: '2027-01-01T00:00:00+01:00', end: '2027-03-01T00:00:00+01:00' });
  const P = (puuid, teamId, kills, o = {}) => ({ puuid, teamId, kills, deaths: 1, assists: 2, win: teamId === 100, championName: 'Ahri', totalMinionsKilled: 150, neutralMinionsKilled: 12, totalDamageDealtToChampions: 20000, visionScore: 22, teamPosition: 'JUNGLE', gameEndedInEarlySurrender: false, ...o });
  const match = { metadata: { matchId: 'EUW1_1' }, info: { queueId: 420, gameStartTimestamp: T0, gameDuration: 1600, participants: [P('me', 100, 6), P('x1', 100, 4), P('x2', 100, 0), P('y1', 200, 9)] } };
  const r = C.classify(match, 'me', S);
  assert.deepEqual([r.m.dur, r.m.tm, r.m.cs, r.m.dmg, r.m.vis, r.m.tk, r.m.pos], [1600, 1, 162, 20000, 22, 10, 'J']);
});
