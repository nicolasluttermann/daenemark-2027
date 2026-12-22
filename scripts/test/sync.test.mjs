// Ende-zu-Ende-Test von riot-sync.mjs mit nachgebauter Riot-API: Saisonwechsel, doppelte Erfassung, paralleler Abgleich.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from '../../_quellcode/challenge.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dir = mkdtempSync(join(tmpdir(), 'dk27-sync-'));
const KEY = 'f'.repeat(64);
const S = C.settings();
const T0 = S.start;
let n = 0;
const match = (q, t, win, opt = {}) => { const id = 'EUW1_' + (1000 + ++n); return [id, { metadata: { matchId: id }, info: { queueId: q, gameStartTimestamp: t, gameDuration: opt.dur || 1700, endOfGameResult: 'GameComplete', participants: [
  { puuid: 'P-NICO', win, championName: opt.c || 'Jinx', kills: 8, deaths: 3, assists: 6, teamId: 100, gameEndedInEarlySurrender: !!opt.remake, gameEndedInSurrender: !!opt.ff },
  { puuid: 'P-PAUL', win: opt.paulWin ?? !win, championName: 'Leona', kills: 1, deaths: 6, assists: 12, teamId: 200, gameEndedInEarlySurrender: !!opt.remake, gameEndedInSurrender: !!opt.ff }] } }]; };
const lg = (tier, rank, lp, w, l) => ({ queueType: 'RANKED_SOLO_5x5', tier, rank, leaguePoints: lp, wins: w, losses: l });
const base = { fun: { riot: { Nicolas: 'Nico#EUW', Paul: 'Paul#EUW' } }, puuid: { 'Nico#EUW': 'P-NICO', 'Paul#EUW': 'P-PAUL', 'Proteintoaster#EUW': 'P-SAMMY', 'JumpFroggi#EUW': 'P-JANNES' } };
const matches = Object.fromEntries([
  match(420, T0 - 3600e3, true),              // vor dem Start: zählt nicht
  match(420, T0 + 60e3, true),                // 19.12. 00:01
  match(420, T0 + 2 * 3600e3, false, { ff: true, dur: 920 }), // frühe Aufgabe = Niederlage
  match(420, T0 + 3 * 3600e3, false, { remake: true, dur: 210 }), // Remake: zählt nicht
  match(450, T0 + 4 * 3600e3, true),          // ARAM
  match(440, T0 + 5 * 3600e3, true),          // Flex
  ...[...Array(130)].map((_, i) => match(420, T0 + 864e5 + i * 3600e3, i % 3 !== 0)), // viele Spiele: mehr als eine Seite
]);
function run(now, league, extra = {}) {
  const sc = join(dir, 'sc.json'); writeFileSync(sc, JSON.stringify({ ...base, league, matches: { ...matches, ...(extra.matches || {}) }, concurrent: extra.concurrent }));
  return execFileSync(process.execPath, ['--import', join(ROOT, 'scripts/test/mock-riot.mjs'), join(ROOT, 'scripts/riot-sync.mjs')], {
    env: { PATH: process.env.PATH, RIOT_KEY: 'test', LAN_KEY: KEY, NO_WAIT: '1', GITHUB_EVENT_NAME: 'workflow_dispatch', MOCK_SCENARIO: sc, MOCK_STATE: join(dir, 'db.json'), MOCK_NOW: String(now), FULL: extra.full ? '1' : '' }, encoding: 'utf8',
  });
}
const ch = () => JSON.parse(readFileSync(join(dir, 'db.json'), 'utf8'))[KEY + '/challenge'];
const guest = () => JSON.parse(readFileSync(join(dir, 'db.json'), 'utf8'))['ac135ab4fc26386c1cedc9ffbca620edce665a927bfc3a0a42b557540c94e683/challenge'];

test('Abgleich vor, während und nach dem Saisonwechsel', () => {
  // 1. Lauf im Dezember: Diamant
  const t1 = T0 + 10 * 864e5;
  run(t1, { 'P-NICO': [lg('DIAMOND', 'II', 50, 80, 60)], 'P-PAUL': [lg('SILVER', 'I', 20, 30, 30)] });
  let d = ch(); const nico = () => C.decode(ch().p['Nico#EUW'].m);
  assert.equal(nico().length, 1 + 1 + 1 + 130, 'Start + Aufgabe + Flex + 130 Solo, ohne Remake/ARAM/vor Start');
  assert.equal(C.stats(nico(), 's', S).g, 132);
  assert.equal(C.stats(nico(), 'f', S).g, 1);
  assert.equal(d.p['Nico#EUW'].peak.s.tier, 'DIAMOND');
  assert.deepEqual(d.main, { Nicolas: 'Nico#EUW', Paul: 'Paul#EUW', Sammy: 'Proteintoaster#EUW', Jannes: 'JumpFroggi#EUW' });
  assert.equal(d.p['Proteintoaster#EUW'].o, 'Sammy');
  assert.equal(d.p['JumpFroggi#EUW'].o, 'Jannes');
  assert.equal(C.decode(d.p['Proteintoaster#EUW'].m).length, 0);
  assert.equal(C.decode(d.p['JumpFroggi#EUW'].m).length, 0);
  assert.ok(guest(), 'Gast-Kopie geschrieben');
  assert.ok(Object.keys(d.d).length >= 9, 'Tagesstände');
  const before = C.stats(nico(), 's', S);

  // 2. Lauf, gleiche Spiele noch einmal (auch mit vollständiger Prüfung): nichts doppelt
  run(t1 + 3600e3, { 'P-NICO': [lg('DIAMOND', 'I', 10, 81, 60)] }, { full: true });
  assert.equal(nico().length, 133);

  // 3. Saisonwechsel im Januar: Rang zurück auf Eisen IV, Riot-Siege/Niederlagen bei 0. Neue Spiele kommen dazu.
  const t2 = Date.parse('2027-01-10T12:00:00+01:00');
  const neu = Object.fromEntries([match(420, t2 - 3600e3, true), match(420, t2 - 1800e3, true)]);
  run(t2, { 'P-NICO': [lg('IRON', 'IV', 0, 2, 0)], 'P-PAUL': [] }, { matches: neu });
  d = ch();
  assert.equal(nico().length, 135, 'nichts geht verloren, neue Spiele dazu');
  const after = C.stats(nico(), 's', S);
  assert.equal(after.g, before.g + 2); assert.equal(after.w, before.w + 2);
  assert.equal(d.p['Nico#EUW'].peak.s.tier, 'DIAMOND', 'Höchststand bleibt');
  assert.equal(d.p['Nico#EUW'].cur.s.tier, 'IRON', 'aktueller Rang nach Reset');
  assert.equal(d.p['Paul#EUW'].cur.s, null);
});

test('Paralleler Abgleich nach Spielende geht nicht verloren', () => {
  const t3 = Date.parse('2027-01-12T12:00:00+01:00');
  const extra = C.encode([{ id: 'EUW1_PARALLEL', q: 's', t: t3 - 600e3, w: 1, c: 'Lux', k: 1, d: 1, a: 1 }]);
  run(t3, { 'P-NICO': [lg('IRON', 'III', 40, 3, 0)] }, { concurrent: { 'Nico#EUW': extra } });
  assert.ok(C.decode(ch().p['Nico#EUW'].m).some((m) => m.id === 'EUW1_PARALLEL'));
});

test('Nach dem Ende: Nachtrag laufender Spiele, dann eingefroren', () => {
  const late = Object.fromEntries([match(420, S.end - 60e3, true), match(420, S.end + 60e3, true)]); // 23:59 zählt, 00:01 nicht
  run(S.end + 2 * 3600e3, { 'P-NICO': [lg('GOLD', 'I', 0, 50, 40)] }, { matches: late });
  let d = ch();
  const ids = C.decode(d.p['Nico#EUW'].m).map((m) => m.id);
  assert.ok(ids.includes(Object.keys(late)[0])); assert.ok(!ids.includes(Object.keys(late)[1]));
  assert.equal(d.frozen, false);
  assert.equal(d.p['Nico#EUW'].cur.s.tier, 'IRON', 'Rang nach dem Ende nicht mehr geändert');
  run(S.freeze + 3600e3, { 'P-NICO': [lg('GOLD', 'I', 0, 50, 40)] });
  d = ch(); assert.equal(d.frozen, true);
  const frozenAt = d.updatedAt;
  run(S.freeze + 5 * 3600e3, { 'P-NICO': [lg('PLATINUM', 'I', 0, 60, 40)] }, { matches: Object.fromEntries([match(420, S.end - 30e3, true)]) });
  assert.equal(ch().updatedAt, frozenAt, 'eingefroren: keine Änderungen mehr');
});
