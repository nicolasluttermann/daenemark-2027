export const modes=[
 ['balanced','Balanced Teams','Wir suchen zwei möglichst gleich starke Teams und achten auf eure Wunschrollen.'],
 ['random','Komplett zufällig','Das Los entscheidet. Beschwerden bitte direkt an den Zufallsgenerator.'],
 ['draft','Captains Draft','Zwei Captains wählen ihre Teams abwechselnd selbst.'],
 ['off','Offrole Only','Heute darf jeder zeigen, warum er seine Mainrolle spielt.'],
 ['extreme','Höchste gegen niedrigste Elo','Die fünf höchsten Ratings gegen die fünf niedrigsten. David gegen Goliath.'],
 ['mystery','Mystery Teams','Die Teams stehen schon fest. Wer mit wem spielt, erfahrt ihr beim Reveal.']
]
const avg=a=>a.reduce((s,n)=>s+n,0)/a.length
export function history(rounds){
 const elo={}, games={}, played={}, last={},seen=new Set()
 for(const [i,r] of rounds.entries()){
  if(seen.has(r.id)||r.cancel)continue
  seen.add(r.id)
  const key=p=>p.id
  for(const p of [...r.a,...r.b]){played[p.id]=(played[p.id]||0)+1;last[p.id]=i}
  if(!r.rated||!['a','b'].includes(r.win))continue
  const rating=p=>elo[key(p)]??1000
  const expected=1/(1+10**((avg(r.b.map(rating))-avg(r.a.map(rating)))/400))
  const change=32*(Number(r.win==='a')-expected)
  for(const team of ['a','b'])for(const p of r[team]){
   elo[p.id]=rating(p)+(team==='a'?change:-change)
   games[p.id]=(games[p.id]||0)+1
  }
 }
 return {elo,games,played,last}
}
export function strength(players,h){
 const pct=(values,x)=>{
  const vs=values.filter(Number.isFinite)
  if(!Number.isFinite(x)||vs.length<2)return 50
  return 100*(vs.filter(v=>v<x).length+(vs.filter(v=>v===x).length-1)/2)/(vs.length-1)
 }
 const elo=p=>h.elo[p.id]??1000
 return players.map(p=>{
  const w=Math.min(10,h.games[p.id]||0)/20
  return {...p,elo:elo(p),s:(.75-w)*pct(players.map(x=>x.rank),p.rank)+w*pct(players.map(elo),elo(p))+.25*(p.ovr??50)}
 })
}
const roles=['TOP','JGL','MID','ADC','SUP']
function place(team,mode){
 let best
 function solve(rest,line,cost){
  if(best&&best.cost<=cost)return
  if(!rest.length){best={line,cost};return}
  const role=roles[line.length]
  for(const p of rest){
   if(p.no?.includes(role)||p.lock&&p.lock!==role||mode==='off'&&p.main===role)continue
   const c=p.main===role||p.fill?0:p.second===role?1:p.also?.includes(role)?3:Infinity
   if(Number.isFinite(c))solve(rest.filter(q=>q!==p),[...line,{...p,role}],cost+c)
  }
 }
 solve(team,[],0)
 return best
}
export function generate(roster,rounds,mode,seed,source='rank',pairs=[]){
 const h=history(rounds)
 let state=seed
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const ps=strength(roster,h).filter(p=>p.here).map(p=>({...p,lot:rand()})).sort((a,b)=>
 (h.played[a.id]||0)-(h.played[b.id]||0)||(h.last[a.id]??-1)-(h.last[b.id]??-1)||a.lot-b.lot)
 if(ps.length<10)throw Error('Es fehlen noch '+(10-ps.length)+' für ein 5v5.')
 const ten=ps.slice(0,10),bank=ps.slice(10)
 if(new Set(ps.map(p=>p.id)).size!==ps.length)throw Error('Doppelte Person.')
 if(ten.some(p=>!p.main&&(!p.fill||mode==='off')))throw Error('Bitte Hauptrolle oder Fill wählen. Offrole braucht eine Hauptrolle.')
 if(bank.some(p=>p.side||p.lock||pairs.some(pair=>pair.slice(0,2).includes(p.id))))throw Error('Fixierte Person auf der Bank. Anwesenheit oder Vorgabe prüfen.')
 if(mode==='extreme'){
  if(ten.some(p=>!Number.isFinite(p[source])))throw Error('Fehlendes Rating. Quelle wechseln oder Rang ergänzen.')
  ten.sort((a,b)=>b[source]-a[source]||a.lot-b.lot)
 }
 const options=[]
 for(let mask=1;mask<1024;mask++){
  if(mode==='extreme'&&mask!==31)continue
  if(!ten.some(p=>p.side)&&!(mask&1))continue
  const A=ten.filter((_,i)=>mask>>i&1)
  if(A.length!==5)continue
  const B=ten.filter(p=>!A.includes(p))
  if(A.some(p=>p.side==='b')||B.some(p=>p.side==='a'))continue
  const has=id=>A.some(p=>p.id===id)
  if(pairs.some(([x,y,same])=> (has(x)===has(y))!==same))continue
  const a=place(A,mode),b=place(B,mode)
  if(!a||!b)continue
  const diff=avg(A.map(p=>p.s))-avg(B.map(p=>p.s))
  options.push({a:a.line,b:b.line,score:Math.abs(diff)+a.cost+b.cost,chance:ten.filter(p=>p.rank==null&&p.ovr==null&&!h.games[p.id]).length>5?null:Math.round(100/(1+10**(-diff/60))),tie:rand()})
 }
 if(!options.length)throw Error('Keine gültige Rollenverteilung. Ausschlüsse, feste Teams und zweite Besetzung jeder Rolle prüfen.')
 options.sort((x,y)=>(mode==='random'||mode==='draft'?0:x.score-y.score)||x.tie-y.tie)
 return {...options[0],bank,mode,seed,version:1,choices:options.length}
}
