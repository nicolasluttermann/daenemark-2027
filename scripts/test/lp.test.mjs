import test from 'node:test';
import assert from 'node:assert/strict';
import { account, combine, uniqueIds, recentGames } from '../../lan/lp.mjs';

const span = { start: 10000, end: 50000 };
const pt = (t,s,sg,f=null,fg=0) => ({t,s,sg,f,fg});
const game = (t,q='s',dur=2) => ({id:q+t,q,t,dur});
const totals = (accounts,mode) => {
  const {lp, known, total, partial, pts} = combine(accounts,mode);
  if (known) assert.deepEqual(pts.at(-1).slice(0,2),[known,lp]);
  return [lp, known, total, partial];
};

test('Unabhängige Ränge, Divisionen, negative LP, zwei Accounts und gleichzeitiger Abruf', () => {
  const main=account([pt(5000,1390,11,2450,27),pt(20000,1411,12,2432,28)],
    [game(10000),game(15000,'f')],span);
  const alt=account([pt(20000,892,77,1017,52),pt(3000,904,76,990,51)],
    [game(11000),game(16000,'f')],span);
  assert.deepEqual(totals([main]),[3,2,2,false]);
  assert.deepEqual(totals([main,alt],'solo'),[9,2,2,false]);
  assert.deepEqual(totals([main,alt],'flex'),[9,2,2,false]);
  assert.deepEqual(totals([main,alt]),[18,4,4,false]);
  assert.deepEqual(combine([main,alt]).pts,[[0,0,10000],[4,18,20000]]);
  assert.deepEqual(totals([main],'flex'),[-18,1,1,false]);
});

test('Spielbeginn entscheidet auch bei Abgleich nach Start oder Ende, Start inklusive und Ende exklusiv', () => {
  const h=[pt(8000,1000,20,900,20),pt(11000,1000,20,879,21),pt(18000,1020,21,899,22),
    pt(52000,1020,21,920,23),pt(58000,1041,22,920,23)];
  const games=[game(9000,'f'),game(10000),game(14000,'f'),game(49000,'f'),game(50000)];
  const a=account(h,games,span);
  assert.deepEqual(totals([a],'flex'),[41,2,2,false]);
  assert.deepEqual(totals([a]),[61,3,3,false]);
  assert.equal(combine([a]).pts.at(-1)[2],span.end);
  assert.deepEqual(totals([account(h,[],span)]),[0,0,0,false]);
});

test('Fehlender Startwert bleibt offen, auch wenn weitere Spiele messbar sind', () => {
  const a=account([pt(15000,1950,44)],[game(11000)],span);
  const b=account([pt(13000,1300,52),pt(22000,1323,53)],[game(10000),game(16000)],span);
  assert.deepEqual(totals([a]),[null,0,1,true]);
  assert.deepEqual(totals([a,b]),[23,1,3,true]);
  assert.deepEqual(totals([account([], [game(10000)], span)]),[null,0,1,true]);
  assert.deepEqual(totals([account([pt(8000,100,2),pt(20000,100,4)],[game(11000),game(16000)],span)]),[0,2,2,false]);
});

test('Nicht trennbarer Sprung über die Grenze wird nicht verteilt', () => {
  const a=account([pt(6000,800,20),pt(18000,846,22),pt(25000,868,23)],
    [game(9000),game(12000),game(20000)],span);
  assert.deepEqual(totals([a]),[22,1,2,true]);
});

test('Saisonwechsel in Solo zieht Flex nicht mit herunter', () => {
  const a=account([pt(9000,2300,999,1704,42),pt(13000,2321,1000,1704,42),pt(18000,null,0,1723,43),
      pt(24000,1670,1,1723,43),pt(29000,1652,2,1723,43)],
    [game(10000),game(15000,'f'),game(21000),game(26000)],span);
  assert.deepEqual(totals([a]),[22,3,4,true]);
  assert.deepEqual(totals([a],'flex'),[19,1,1,false]);
});

test('Laufende Spiele beim ersten Abruf, mehrere Partien und verzögerte LP', () => {
  const games=[game(11000),game(14000),game(19000)];
  const a=account([pt(12000,500,40),pt(15000,518,41),pt(22000,518,43),pt(23000,556,43)],games,span);
  assert.deepEqual(totals([a]),[56,3,3,false]);
  assert.deepEqual(totals([account([pt(5000,0,0),pt(18000,18,1)],null,span)]),[18,1,1,false]);
});

test('PUUID, Schreibvarianten, leere IDs, Duplikate und andere Modi', () => {
  assert.deepEqual(uniqueIds(['One#Tag','one #TAG','Two#Tag','Three#EUW',null,' '],{'One#Tag':'u','Two#Tag':'u'}),['One#Tag','Three#EUW']);
  const m = (q,dur) => ['Lux',1,1,1,1,q,12000,dur];
  const list=recentGames({a:m(420,1000),b:m(440,1500),c:m(450,900),d:m(420,120)});
  assert.deepEqual(list.map(m=>m.q),['s','f']);
  const a=account([pt(9000,1870,4,1970,2),pt(30000,1890,5,1995,3)],[...list,...list],span);
  assert.deepEqual(totals([a]),[45,2,2,false]);
});
