// Tests für Power Rankings und Spielerkarten: node --test scripts/test/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../../_quellcode/community.mjs';

const ids = (n) => [...Array(n)].map((_, i) => 'p' + String(i + 1).padStart(2, '0'));
const OPEN = C.berlinTs(2027, 1, 13, 15), CLOSE = C.berlinTs(2027, 1, 20, 15);
const round = (members, extra = {}) => ({ status: 'planned', open: OPEN, close: CLOSE, min: 5, members, ...extra });
// Stimmzettel: alle anderen in fester Reihenfolge (optional gedreht)
const ballot = (members, voter, rot = 0, at = OPEN + 1000) => {
  const o = members.filter((x) => x !== voter); const r = rot % o.length;
  return { final: [...o.slice(r), ...o.slice(0, r)], finalAt: at };
};

test('Borda: 14 Teilnehmer, Platz 1/7/13 = 100/50/0', () => {
  assert.equal(C.bordaPoints(13, 1), 100);
  assert.equal(C.bordaPoints(13, 7), 50);
  assert.equal(C.bordaPoints(13, 13), 0);
  const M = ids(14);
  const res = C.prResult(round(M), { p01: ballot(M, 'p01') });
  const got = Object.fromEntries(res.rows.map((r) => [r.id, r.score]));
  assert.equal(got.p02, 100); assert.equal(got.p08, 50); assert.equal(got.p14, 0);
  assert.equal(got.p01, null); // p01 hat keine Bewertung bekommen
});

test('Fehlende Stimmzettel zählen nicht als 0', () => {
  const M = ids(6);
  const b = { p01: { final: ['p02', 'p03', 'p04', 'p05', 'p06'], finalAt: OPEN + 1 } };
  const res = C.prResult(round(M, { min: 1 }), b);
  const p02 = res.rows.find((r) => r.id === 'p02');
  assert.equal(p02.n, 1); assert.equal(p02.score, 100);
});

test('Ungültige Stimmzettel: Selbstwahl, fremde ID, doppelt, unvollständig, verspätet', () => {
  const M = ids(5);
  assert.equal(C.ballotError(['p01', 'p02', 'p03', 'p04'], M, 'p01'), 'self');
  assert.equal(C.ballotError(['p02', 'p03', 'p04', 'xx'], M, 'p01'), 'foreign');
  assert.equal(C.ballotError(['p02', 'p02', 'p03', 'p04'], M, 'p01'), 'duplicate');
  assert.equal(C.ballotError(['p02', 'p03', 'p04'], M, 'p01'), 'incomplete');
  assert.equal(C.ballotError(['p02', 'p03', 'p04', 'p05'], M, 'zz'), 'not-member');
  assert.equal(C.ballotError(['p02', 'p03', 'p04', 'p05'], M, 'p01'), '');
  const res = C.prResult(round(M, { min: 1 }), {
    p01: { final: ['p01', 'p02', 'p03', 'p04'] }, p02: { final: ['p01', 'p03', 'p04', 'xx'] },
    p03: ballot(M, 'p03', 0, CLOSE), p04: ballot(M, 'p04', 0, CLOSE - 1),
  });
  assert.deepEqual(res.rejected.map((r) => r.why).sort(), ['foreign', 'late', 'self']);
  assert.equal(res.valid, 1);
});

test('Entwurf zählt nicht, nur die bestätigte Abgabe; Aussetzen vergibt keine Punkte', () => {
  const M = ids(4);
  const res = C.prResult(round(M, { min: 1 }), {
    p01: { draft: ['p04', 'p03', 'p02'], final: ['p02', 'p03', 'p04'], finalAt: OPEN + 5 },
    p02: { draft: ['p01', 'p03', 'p04'] },
    p03: { skip: true },
  });
  assert.equal(res.valid, 1); assert.equal(res.skipped, 1);
  assert.equal(res.rows.find((r) => r.id === 'p02').score, 100);
});

test('Mindestens fünf Bewertungen: A mit vier, B mit fünf -> keine Veröffentlichung', () => {
  const M = ids(6); // jeder kann höchstens 5 Fremdbewertungen bekommen
  const all = Object.fromEntries(M.map((v) => [v, ballot(M, v)]));
  assert.equal(C.prResult(round(M), all).ok, true);
  delete all.p02; // p01 bekommt nur noch vier Bewertungen (p02 hätte p01 bewertet)
  const res = C.prResult(round(M), all);
  assert.equal(res.ok, false);
  assert.ok(res.short >= 1);
  assert.equal(res.rows.find((r) => r.id === 'p02').n, 5);
});

test('Gleichstand teilt den Platz (1, 2, 2, 4), Sortierung ungerundet', () => {
  const res = C.prResult({ ...round(['a', 'b', 'c', 'd']), min: 1 }, {
    a: { final: ['b', 'c', 'd'] }, b: { final: ['c', 'a', 'd'] }, c: { final: ['b', 'a', 'd'] }, d: { final: ['b', 'a', 'c'] },
  });
  assert.deepEqual(res.rows.map((r) => [r.id, r.place, r.score]), [['b', 1, 100], ['a', 2, 50], ['c', 2, 50], ['d', 4, 0]]);
  // knapper Unterschied wird nicht weggerundet: 1/3 vs. 1/3 + Rest
  const r2 = C.prResult({ ...round(['a', 'b', 'c', 'd', 'e', 'f', 'g']), min: 1 }, {
    a: { final: ['b', 'c', 'd', 'e', 'f', 'g'] }, b: { final: ['c', 'a', 'd', 'e', 'f', 'g'] }, c: { final: ['b', 'a', 'd', 'e', 'f', 'g'] },
  });
  for (let i = 1; i < r2.rows.length; i++) { const x = r2.rows[i - 1], y = r2.rows[i]; if (x.score === y.score) assert.equal(x.place, y.place); }
});

test('Platzänderung und „Neu“', () => {
  const rows = [{ id: 'a', place: 1 }, { id: 'b', place: 2 }, { id: 'c', place: 3 }];
  C.withDelta(rows, [{ id: 'b', p: 1 }, { id: 'a', p: 2 }]);
  assert.equal(rows[0].delta, 1); assert.equal(rows[1].delta, -1); assert.equal(rows[2].delta, 'new');
});

test('Archivierte Runde bleibt unverändert, wenn die nächste ausgewertet wird', () => {
  const M = ids(6);
  const all = Object.fromEntries(M.map((v) => [v, ballot(M, v)]));
  const r1 = C.packPr(C.prResult(round(M), all));
  const frozen = JSON.stringify(r1);
  const all2 = Object.fromEntries(M.map((v, i) => [v, ballot(M, v, i + 1)]));
  C.prResult(round(M), all2, r1.rows);
  assert.equal(JSON.stringify(r1), frozen);
});

test('Rundenstatus aus der Zeit', () => {
  const r = round(ids(3));
  assert.equal(C.roundState(r, OPEN - 1), 'planned');
  assert.equal(C.roundState(r, OPEN), 'open');
  assert.equal(C.roundState(r, CLOSE - 1), 'open');
  assert.equal(C.roundState(r, CLOSE), 'closed');
  assert.equal(C.roundState({ ...r, status: 'draft' }, CLOSE), 'draft');
  assert.equal(C.roundState({ ...r, status: 'published' }, OPEN), 'published');
  assert.deepEqual(C.roundErrors({ name: '', open: CLOSE, close: OPEN, min: 0 }).length, 3);
});

test('Berliner Ortszeit inkl. Sommerzeitwechsel', () => {
  assert.equal(new Date(C.berlinTs(2027, 3, 26, 15)).toISOString(), '2027-03-26T14:00:00.000Z'); // vor dem Wechsel (MEZ)
  assert.equal(new Date(C.berlinTs(2027, 3, 29, 15)).toISOString(), '2027-03-29T13:00:00.000Z'); // danach (MESZ)
  assert.equal(C.toLocal(C.fromLocal('2027-03-28T15:00')), '2027-03-28T15:00');
});

test('Reihenfolge: verschieben und abgleichen', () => {
  assert.deepEqual(C.move(['a', 'b', 'c', 'd'], 0, 2), ['b', 'c', 'a', 'd']);
  assert.deepEqual(C.move(['a', 'b', 'c'], 2, 0), ['c', 'a', 'b']);
  assert.deepEqual(C.alignOrder(['c', 'x', 'a', 'c'], ['a', 'b', 'c', 'me'], 'me'), ['c', 'a', 'b']);
  const s = C.shuffle(ids(13)); assert.equal(new Set(s).size, 13);
});

test('Karte: 80/70/90/60/80/70 ergibt 76 OVR', () => {
  assert.equal(C.ovr({ MECH: 80, MAK: 70, TEAM: 90, MENT: 60, KOM: 80, FLEX: 70 }), 76);
  assert.equal(C.ovr({ MECH: 80, MAK: 70, TEAM: 90, MENT: 60, KOM: 80, FLEX: null }), null);
  assert.equal(C.tierOf(76).t, 'Gold'); assert.equal(C.tierOf(59).t, 'Bronze'); assert.equal(C.tierOf(60).t, 'Silber');
  assert.equal(C.tierOf(89).t, 'Elite'); assert.equal(C.tierOf(90).t, 'Legendary');
});

test('Karte: alle 10/10 ergeben 99, Fun-Werte ohne Einfluss, fehlende Werte verhindern OVR', () => {
  const M = ids(7), t = 'p01';
  const full = (extra = {}) => ({ MECH: 10, MAK: 10, TEAM: 10, MENT: 10, KOM: 10, FLEX: 10, at: OPEN + 1, ...extra });
  const docs = Object.fromEntries(M.filter((v) => v !== t).map((v) => [v, { r: { [t]: full() } }]));
  const res = C.cardResult(round(M), docs);
  assert.equal(res[t].a.MECH, 99); assert.equal(res[t].ovr, 99);
  const docs2 = Object.fromEntries(M.filter((v) => v !== t).map((v) => [v, { r: { [t]: full({ f: { TRASH: 1, ENT: 10, COOK: 3, TILT: 9 } }) } }]));
  const res2 = C.cardResult(round(M), docs2);
  assert.equal(res2[t].ovr, 99); assert.equal(res2[t].f.ENT, 99); assert.equal(res2[t].f.TRASH, 10);
  // nur vier gültige MECH-Werte (zwei „kann ich nicht beurteilen“ = 0) -> MECH fehlt, kein OVR
  const docs3 = JSON.parse(JSON.stringify(docs)); docs3.p02.r[t].MECH = 0; docs3.p03.r[t].MECH = 0;
  const res3 = C.cardResult(round(M), docs3);
  assert.equal(res3[t].a.MECH, null); assert.equal(res3[t].n.MECH, 4); assert.equal(res3[t].ovr, null);
  assert.equal(res3[t].a.MAK, 99);
});

test('Karte: Mittelwert × 10, Selbstbewertung und verspätete Bewertungen zählen nicht', () => {
  const M = ids(7), t = 'p01';
  const vals = [8, 7, 9, 6, 8, 7];
  const docs = Object.fromEntries(M.filter((v) => v !== t).map((v, i) => [v, { r: { [t]: { MECH: vals[i], MAK: 7, TEAM: 9, MENT: 6, KOM: 8, FLEX: 7, at: OPEN + 1 } } }]));
  docs[t] = { r: { [t]: { MECH: 1, MAK: 1, TEAM: 1, MENT: 1, KOM: 1, FLEX: 1, at: OPEN } } };
  let res = C.cardResult(round(M), docs);
  assert.equal(C.cardRound(res[t].a.MECH), 75); assert.equal(res[t].n.MECH, 6);
  docs.p02.r[t].at = CLOSE + 5;
  res = C.cardResult(round(M), docs);
  assert.equal(res[t].n.MECH, 5);
  assert.equal(C.rateState({ MECH: 5, MAK: 0 }), 'part');
  assert.equal(C.rateState({ MECH: 5, MAK: 0, TEAM: 1, MENT: 2, KOM: 3, FLEX: 4 }), 'done');
  assert.equal(C.rateState(null), 'open');
});

test('Kartenstufen zentral konfigurierbar', () => {
  const cfg = C.cardCfg({ weights: { FLEX: 0 } });
  assert.equal(cfg.attrs.find((a) => a.id === 'FLEX').w, 0);
  assert.equal(C.ovr({ MECH: 80, MAK: 80, TEAM: 80, MENT: 80, KOM: 80, FLEX: 0 }, cfg), 80);
});
