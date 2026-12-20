import test from 'node:test'
import assert from 'node:assert/strict'
import {demoMatches,selectGames,summary,compareRows,playerRows,teamRows,combinationsTable,breakdown} from '../../lan/aram.mjs'

const p=(name,side=0)=>({name,won:!side,side,champ:name,aug:['X','Y'],d:0,k:5,a:7,teamKills:15,teamDamage:40000,damage:10000})
const game=(id,...players)=>({id,time:id,duration:600,players})
const games=[game(1,p('A'),p('B'),p('D'),p('C',1)),game(2,p('A',1),p('B')),game(3,p('A')),game(4,p('B'))]
test('ARAM · Zeitfenster sind startinklusiv, endexklusiv und unabhängig von Ranked',()=>{
  const limits={from:1,until:2,start:3,end:4}
  assert.deepEqual(selectGames(games,'challenge',limits),[games[0]])
  assert.deepEqual(selectGames(games,'lan',limits),[games[2]])
})
test('ARAM · Zusammen und gegeneinander berücksichtigen nur gemeinsam gespielte Partien',()=>{
  const [all,b]=compareRows(games,'A','B')
  assert.equal(all.length,3);assert.equal(b.length,3)
  const [duo,partner]=compareRows(games,'A','B','with')
  assert.deepEqual(duo.map(x=>x.id),[1])
  assert.deepEqual(partner[0].mates,['A','D'])
  const [left,right]=compareRows(games,'A','B','against')
  assert.deepEqual(left.map(x=>x.id),[2])
  assert.equal(summary(left).wr,0);assert.equal(summary(right).wr,100)
  assert.deepEqual(compareRows(games,'C','D','with'),[[],[]])
})
test('ARAM · Werte nach Spielzeit und Teamanteil gewichtet, KDA auch ohne Tod',()=>{
  const rows=playerRows(games,'A')
  rows[0].duration=1200
  const s=summary(rows)
  assert.equal(s.kda,36);assert.equal(s.dpm,750)
  assert.equal(s.share,25);assert.equal(s.kp,80)
  assert.equal(s.best,1);assert.equal(s.worst,1);assert.equal(s.hot,1)
  assert.equal(s.perfect,3);assert.equal(s.augCount,2)
  assert.equal(summary([]).kda,null);assert.equal(summary([]).wr,null)
  assert.equal(breakdown(rows,r=>r.aug)[0].n,3)
})
test('ARAM · Duos und Trios zählen nur einmal pro Team, unabhängig von der Reihenfolge',()=>{
  const teams=teamRows([...games,game(5,p('B',1),p('A',1))])
  const pairs=combinationsTable(teams,'names',2)
  assert.equal(pairs.length,3)
  assert.deepEqual(pairs[0],{group:['A','B'],w:1,n:2,wr:50})
  assert.deepEqual(combinationsTable(teams,'names',3),[{group:['A','B','D'],n:1,w:1,wr:100}])
})
test('ARAM · reproduzierbare Beispieldaten ohne doppelte Spieler oder Augmente',()=>{
  const names=Array.from({length:17},(_,i)=>'Spieler '+i)
  const start=Date.UTC(2027,2,29,13),end=Date.UTC(2027,3,5,10)
  const a=demoMatches(names,start,end)
  assert.deepEqual(a,demoMatches(names,start,end))
  for(const g of a){
    assert.equal(new Set(g.players.map(x=>x.name)).size,g.players.length)
    for(const x of g.players){
      assert.ok(x.teamKills>=x.k+x.a)
      assert.equal(new Set(x.aug).size,x.aug.length)
    }
  }
  for(const n of names)assert.ok(playerRows(selectGames(a,'lan',{start,end}),n).length)
})
