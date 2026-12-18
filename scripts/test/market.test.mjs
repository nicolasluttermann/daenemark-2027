// pYo Börse (Abnahmetests H5 und H6): Guthaben, Tipps, Pool-Abrechnung, Storno, Korrektur, Doppelbuchungen
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../_quellcode/market.mjs';

const U = ['a', 'b', 'c', 'd', 'e'];
const T = 1_800_000_000_000, OPEN = T, CLOSE = T + 864e5;
const mk = (o = {}) => ({ q: 'Wer gewinnt?', opts: [{ id: 'o1', t: 'A' }, { id: 'o2', t: 'B' }, { id: 'o3', t: 'C' }], open: OPEN, close: CLOSE, decide: CLOSE + 864e5, status: 'planned', ...o });
const bank = () => ({ mk: { m1: mk(), m2: mk() } });
// wendet einen Patch wie Firestore-merge an (verschachtelte Maps zusammenführen)
const merge = (a, b) => { const o = { ...(a || {}) }; for (const [k, v] of Object.entries(b)) o[k] = v && typeof v === 'object' && !Array.isArray(v) && a && a[k] && typeof a[k] === 'object' ? merge(a[k], v) : v; return o; };
let opn = 0;
const run = (B, fn, args) => { const r = fn(B, { users: U, now: T + 1000, stamp: T + 1000, op: 'op' + ++opn, ...args }); if (r.err) return [B, r]; return [merge(B, r.patch), r]; };
const bal = (B, u) => M.balances(B, U)[u];

test('H5: Startguthaben genau einmal – auch bei zwei parallelen Anfragen', () => {
  let B = bank();
  // zwei Tabs lesen denselben Stand; die Transaktion wiederholt den zweiten Versuch auf dem neuen Stand
  const r1 = M.placeBet(B, { u: 'a', mid: 'm1', o: 'o1', a: 100, op: 'x1', now: T + 1, stamp: T + 1, users: U });
  B = merge(B, r1.patch);
  const r2 = M.placeBet(B, { u: 'a', mid: 'm2', o: 'o1', a: 100, op: 'x2', now: T + 2, stamp: T + 2, users: U });
  B = merge(B, r2.patch);
  assert.equal(B.acc.a.s, 10000);
  assert.equal(M.journal(B).filter((e) => e.k === 'start' && e.u === 'a').length, 1);
  assert.equal(bal(B, 'a').total, 10000);
  // dieselbe Vorgangs-ID nochmal (doppelter Request) bucht nichts
  assert.equal(M.placeBet(B, { u: 'a', mid: 'm1', o: 'o2', a: 300, op: 'x1', now: T + 3, stamp: T + 3, users: U }).err, 'dup');
});

test('H5: anlegen, ändern, Option wechseln, zurückziehen – Guthaben stimmt (Beispiel aus D2)', () => {
  let B = bank();
  [B] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'o1', a: 500 });
  assert.deepEqual([bal(B, 'a').avail, bal(B, 'a').bound, bal(B, 'a').total], [9500, 500, 10000]);
  [B] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'o1', a: 300 });
  assert.deepEqual([bal(B, 'a').avail, bal(B, 'a').bound], [9700, 300]);
  [B] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'o2', a: 300 });
  assert.equal(B.bets.m1.a.o, 'o2');
  assert.equal(bal(B, 'a').bound, 300);
  [B] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: null });
  assert.deepEqual([bal(B, 'a').avail, bal(B, 'a').bound, bal(B, 'a').total], [10000, 0, 10000]);
  assert.deepEqual(M.journal(B).filter((e) => e.u === 'a').map((e) => e.k), ['start', 'bet', 'change', 'change', 'withdraw']);
  // stabile Tipp-ID bleibt über Änderungen erhalten
  assert.ok(B.bets.m1.a.id);
});

test('H5: ungültige Beträge, zu hohe Tipps, fremde Antworten und Anfragen nach Fristende werden abgewiesen', () => {
  let B = bank(), r;
  for (const [a, err] of [[49, 'min'], [1001, 'max'], [100.5, 'int'], [NaN, 'int']]) { [, r] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'o1', a }); assert.equal(r.err, err); }
  [, r] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'zz', a: 100 }); assert.equal(r.err, 'option');
  [, r] = run(B, M.placeBet, { u: 'gast', mid: 'm1', o: 'o1', a: 100 }); assert.equal(r.err, 'member');
  [, r] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'o1', a: 100, now: CLOSE }); assert.equal(r.err, 'closed');
  [, r] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'o1', a: 100, now: OPEN - 1 }); assert.equal(r.err, 'notopen');
  [, r] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: null }); assert.equal(r.err, 'nobet');
  // kein Überziehen: Guthaben knapp machen
  B = { mk: {}, acc: { a: { s: 10000 } } };
  for (let i = 0; i < 10; i++) B.mk['x' + i] = mk();
  for (let i = 0; i < 9; i++) [B] = run(B, M.placeBet, { u: 'a', mid: 'x' + i, o: 'o1', a: 1000 });
  [B] = run(B, M.placeBet, { u: 'a', mid: 'x9', o: 'o1', a: 1000 });
  assert.equal(bal(B, 'a').avail, 0);
  B.mk.y = mk();
  [, r] = run(B, M.placeBet, { u: 'a', mid: 'y', o: 'o1', a: 50 }); assert.equal(r.err, 'funds');
  // Ändern auf einen kleineren Betrag geht immer
  [B, r] = run(B, M.placeBet, { u: 'a', mid: 'x9', o: 'o1', a: 400 }); assert.ok(!r.err); assert.equal(bal(B, 'a').avail, 600);
});

test('Tipp, der erst nach Tippschluss (Serverzeit) ankam, zählt nicht; die letzte rechtzeitige Version gilt', () => {
  let B = bank();
  [B] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'o1', a: 500, stamp: CLOSE - 10 });
  // Handyuhr geht nach: Client hält den Markt für offen, der Server stempelt nach Schluss
  [B] = run(B, M.placeBet, { u: 'a', mid: 'm1', o: 'o2', a: 300, now: CLOSE - 5, stamp: CLOSE + 5 });
  assert.deepEqual(M.validBet(B.bets.m1.a, B.mk.m1), { o: 'o1', a: 500 });
  // bis zur Abrechnung bleibt der höhere Betrag gebunden, damit nichts überzogen werden kann
  assert.equal(bal(B, 'a').bound, 500);
  // ganz neuer Tipp nach Schluss: gilt gar nicht
  [B] = run(B, M.placeBet, { u: 'b', mid: 'm1', o: 'o2', a: 200, now: CLOSE - 5, stamp: CLOSE + 1 });
  assert.equal(M.validBet(B.bets.m1.b, B.mk.m1), null);
  assert.deepEqual(M.stakes(B, 'm1').map((s) => [s.u, s.o, s.a]), [['a', 'o1', 500]]);
});

// Pool aus Einsätzen aufbauen
const pool = (list, o = {}) => { let B = { mk: { m: mk(o) } }; for (const [u, opt, a] of list) [B] = run(B, M.placeBet, { u, mid: 'm', o: opt, a }); return B; };
const S = (B, win, extra = {}) => run(B, M.settle, { mid: 'm', win, now: CLOSE + 10, stamp: CLOSE + 10, by: 'admin', reason: 'Test', ...extra });

test('H6: 300 Coins bei 3.000 Pool und 1.200 Gewinnerpool zahlen 750 aus', () => {
  let B = pool([['a', 'o1', 300], ['b', 'o1', 900], ['c', 'o2', 1000], ['d', 'o2', 800]]);
  let r; [B, r] = S(B, 'o1');
  assert.equal(r.res.pool, 3000);
  assert.equal(r.res.wpool, 1200);
  assert.equal(B.mk.m.result.pay.a, 750);
  assert.equal(B.mk.m.result.pay.b, 2250);
  assert.equal(bal(B, 'a').total, 10450);
  assert.equal(bal(B, 'a').net, 450);
  assert.equal(bal(B, 'c').total, 9000);
  const au = M.audit(B); assert.ok(au.ok, JSON.stringify(au));
  // doppelte Abrechnung (gleiche Vorgangs-ID oder erneuter Versuch) bucht nichts
  const [, r2] = run(B, M.settle, { mid: 'm', win: 'o2', now: CLOSE + 20, stamp: CLOSE + 20, by: 'admin', op: M.journal(B).find((e) => e.k === 'settle').id });
  assert.equal(r2.err, 'dup');
  assert.equal(S(B, 'o2')[1].err, 'state');
  // falscher Tipp: aus 10.000 werden 9.700
  let B2 = pool([['a', 'o2', 300], ['b', 'o1', 1000], ['c', 'o2', 1000], ['d', 'o1', 200]]);
  [B2] = S(B2, 'o1');
  assert.equal(bal(B2, 'a').total, 9700);
});

test('H6: nicht glatt teilbare Beträge – abrunden, Rest nach Nachkommaanteil und Tipp-ID, Summe = Pool', () => {
  let B = pool([['a', 'o1', 100], ['b', 'o1', 100], ['c', 'o1', 100], ['d', 'o2', 101], ['e', 'o3', 50]]);
  let r; [B, r] = S(B, 'o1');
  const pay = B.mk.m.result.pay;
  assert.equal(r.res.pool, 451);
  assert.equal(pay.a + pay.b + pay.c, 451);
  assert.deepEqual(Object.values(pay).sort(), [150, 150, 151]);
  // Rest-Coin geht an die kleinste Tipp-ID (gleicher Nachkommaanteil)
  const first = M.stakes(B, 'm').filter((s) => s.o === 'o1')[0].u;
  assert.equal(pay[first], 151);
  assert.ok(M.audit(B).ok);
  // unterschiedliche Nachkommaanteile
  const P = M.payout([{ u: 'x', o: 'w', a: 70, id: '2' }, { u: 'y', o: 'w', a: 50, id: '1' }, { u: 'z', o: 'l', a: 80, id: '3' }], 'w');
  // 200*70/120 = 116,67 → 116 (+1), 200*50/120 = 83,33 → 83
  assert.deepEqual(P.pay, { x: 117, y: 83 });
  assert.ok(P.check);
});

test('H6: keine Gewinner, einseitiger Pool, keine Tipps und Storno erstatten alles', () => {
  let B = pool([['a', 'o1', 300], ['b', 'o2', 500]]), r;
  [B, r] = S(B, 'o3');
  assert.equal(B.mk.m.status, 'cancelled'); assert.equal(B.mk.m.cancel.auto, 'nowinner');
  assert.equal(bal(B, 'a').total, 10000); assert.equal(bal(B, 'b').avail, 10000);
  B = pool([['a', 'o1', 300], ['b', 'o1', 500]]); [B] = S(B, 'o1');
  assert.equal(B.mk.m.cancel.auto, 'onesided'); assert.equal(bal(B, 'b').total, 10000);
  B = pool([]); [B] = S(B, 'o1');
  assert.equal(B.mk.m.cancel.auto, 'none');
  // manuelles Storno noch vor Tippschluss
  B = pool([['a', 'o1', 300], ['b', 'o2', 500]]);
  [B] = run(B, M.cancel, { mid: 'm', reason: 'Spiel fällt aus', by: 'admin' });
  assert.equal(B.mk.m.status, 'cancelled');
  assert.deepEqual(M.journal(B).filter((e) => e.k === 'refund').map((e) => [e.u, e.a]), [['a', 300], ['b', 500]]);
  assert.equal(bal(B, 'a').avail, 10000);
  assert.ok(M.audit(B).ok);
  // nach Storno kein Tipp mehr
  assert.equal(run(B, M.placeBet, { u: 'c', mid: 'm', o: 'o1', a: 100 })[1].err, 'closed');
});

test('H6: zwei parallele Abrechnungen – die zweite sieht den neuen Stand und bucht nicht doppelt', () => {
  let B = pool([['a', 'o1', 300], ['b', 'o2', 500]]);
  const r1 = M.settle(B, { mid: 'm', win: 'o1', op: 's1', now: CLOSE + 1, stamp: CLOSE + 1, by: 'admin' });
  const r2 = M.settle(B, { mid: 'm', win: 'o2', op: 's2', now: CLOSE + 1, stamp: CLOSE + 1, by: 'admin' });
  assert.ok(r1.patch && r2.patch); // beide lesen denselben alten Stand …
  B = merge(B, r1.patch);
  // … Firestore wiederholt die zweite Transaktion mit dem neuen Stand:
  assert.equal(M.settle(B, { mid: 'm', win: 'o2', op: 's2', now: CLOSE + 2, stamp: CLOSE + 2, by: 'admin' }).err, 'state');
  assert.equal(B.mk.m.result.pay.a, 800);
  assert.ok(M.audit(B).ok);
});

test('Korrektur per Gegenbuchung; blockiert, wenn ein Konto ins Minus rutschen würde', () => {
  let B = pool([['a', 'o1', 1000], ['b', 'o2', 1000]]);
  [B] = S(B, 'o1');
  assert.equal(bal(B, 'a').total, 11000);
  // a setzt den Gewinn schon wieder ein (neuer Markt)
  B.mk.n = mk({ open: CLOSE, close: CLOSE + 9e7 });
  for (let i = 0; i < 10; i++) { B.mk['n' + i] = mk({ open: CLOSE, close: CLOSE + 9e7 }); [B] = run(B, M.placeBet, { u: 'a', mid: 'n' + i, o: 'o1', a: 1000, now: CLOSE + 100, stamp: CLOSE + 100 }); }
  assert.equal(bal(B, 'a').avail, 1000);
  [B] = run(B, M.placeBet, { u: 'a', mid: 'n', o: 'o1', a: 1000, now: CLOSE + 100, stamp: CLOSE + 100 });
  assert.equal(bal(B, 'a').avail, 0);
  // Korrektur auf o2 würde a 2.000 abziehen → blockiert, Markt wird zur Klärung markiert
  const r = M.correct(B, { mid: 'm', win: 'o2', reason: 'Falsch abgelesen', op: 'c1', now: CLOSE + 200, stamp: CLOSE + 200, by: 'admin', users: U });
  assert.equal(r.err, 'negative'); assert.deepEqual(r.neg, ['a']); assert.ok(r.patch.mk.m.review);
  // ohne Folgetipps klappt sie
  let C = pool([['a', 'o1', 1000], ['b', 'o2', 1000]]);
  [C] = S(C, 'o1');
  const r2 = M.correct(C, { mid: 'm', win: 'o2', reason: 'Falsch abgelesen', op: 'c2', now: CLOSE + 200, stamp: CLOSE + 200, by: 'admin', users: U });
  C = merge(C, r2.patch);
  assert.equal(bal(C, 'a').total, 9000); assert.equal(bal(C, 'b').total, 11000);
  assert.equal(C.mk.m.result.hist.length, 1);
  assert.deepEqual(M.journal(C).filter((e) => e.k === 'corr').map((e) => [e.u, e.a]).sort(), [['a', -2000], ['b', 2000]]);
  assert.ok(M.audit(C).ok);
  // Storno nach Auswertung: alle bekommen ihren Einsatz zurück
  const r3 = M.correct(C, { mid: 'm', win: null, reason: 'Ereignis ungültig', op: 'c3', now: CLOSE + 300, stamp: CLOSE + 300, by: 'admin', users: U });
  C = merge(C, r3.patch);
  assert.equal(bal(C, 'a').total, 10000); assert.equal(bal(C, 'b').total, 10000);
  assert.ok(M.audit(C).ok);
});

test('Anteil am Pool, Vorschau ohne eigenen alten Tipp, fehlende Gegenposition, Rangliste mit geteilten Plätzen', () => {
  let B = pool([['a', 'o1', 300], ['b', 'o1', 900], ['c', 'o2', 1000], ['d', 'o2', 800]]);
  const sh = M.shares(M.stakes(B, 'm'), B.mk.m.opts);
  assert.equal(sh.pool, 3000); assert.equal(sh.n, 4);
  assert.equal(sh.opts[0].pct, 0.4); assert.equal(sh.opts[2].pct, 0);
  assert.equal(M.shares([], B.mk.m.opts).opts[0].pct, null);
  // a ändert von 300 auf o1 zu 500 auf o2: der alte Tipp fliegt vorher raus
  const e = M.estimate(M.stakes(B, 'm'), 'a', 'o2', 500);
  assert.equal(e.pool, 3200); assert.equal(e.on, 2300); assert.equal(e.gross, Math.floor(3200 * 500 / 2300)); assert.equal(e.net, e.gross - 500); assert.ok(e.counter);
  assert.equal(M.estimate([], 'a', 'o1', 100).counter, false);
  const L = M.leaderboard({ a: { u: 'a', total: 10450 }, b: { u: 'b', total: 9000 }, c: { u: 'c', total: 10450 }, d: { u: 'd', total: 8000 } });
  assert.deepEqual(L.map((x) => [x.u, x.place]), [['a', 1], ['c', 1], ['b', 3], ['d', 4]]);
});

test('Markt-Prüfung: eindeutige Antworten, Fristen in richtiger Reihenfolge, Sperren', () => {
  assert.deepEqual(M.marketErrors(mk(), T, true), []);
  assert.ok(M.marketErrors(mk({ opts: [{ id: 'o1', t: 'Ja' }] }), T).length);
  assert.ok(M.marketErrors(mk({ opts: [{ id: 'o1', t: 'Ja' }, { id: 'o2', t: ' ja ' }] }), T).some((x) => x.includes('eindeutig')));
  assert.ok(M.marketErrors(mk({ decide: CLOSE - 1 }), T).some((x) => x.includes('vor dem Ereignis')));
  assert.ok(M.marketErrors(mk({ close: T - 1, open: T - 2 }), T, true).some((x) => x.includes('Vergangenheit')));
  let B = pool([['a', 'o1', 300]]);
  [B] = run(B, M.lock, { mid: 'm', now: T + 5000, stamp: T + 5000 });
  assert.equal(M.mState(B.mk.m, T + 6000), 'closed');
  assert.equal(run(B, M.placeBet, { u: 'b', mid: 'm', o: 'o1', a: 100, now: T + 6000 })[1].err, 'closed');
  // Firestore-Zeitstempel werden verstanden
  assert.equal(M.ms({ seconds: 5, nanoseconds: 2e6 }), 5002);
  assert.equal(M.ms({ toMillis: () => 7 }), 7);
});
