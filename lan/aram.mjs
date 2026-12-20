// ARAM Chaos – isolierte Beispieldaten, keine Riot-IDs, keine Schreibzugriffe.
const champs = [
  'Jinx','Ashe','Brand','Kaisa','Malphite','Lux','Thresh','Sett','Seraphine','Ziggs','Vi','Riven',
  'Ahri','Jhin','Nautilus','Yone','Tristana','Rumble','Taric','Soraka','Nocturne','Vex','Ekko',
  'Syndra','Sion','Ezreal','Katarina','Draven','Karma','Blitzcrank','Belveth','Smolder','Senna','Morgana',
  'Zed','Amumu','Alistar','Vayne','Jayce','Leona','Braum','Nami','Caitlyn','Pyke','Varus','Veigar'
]
const augments = [
  'Blitzschnell','Juwelenhandschuh','Feuerbrand','Riesenschlächter','Fluch der Macht',
  'Schneeballschlacht','Goldrausch','Kettenreaktion','Eiskalt','Seelenverbindung',
  'Magischer Geschossregen','Unaufhaltsam','Zurück zur Basis','Überladung','Stahlherz'
]
const day = 86400000
export function demoMatches(names, start, end) {
  let seed = 27042027
  const rand = () => (seed = Math.imul(1664525,seed)+1013904223 >>> 0) / 4294967296
  const roll = max => Math.floor(rand()*max)
  function pick(list, n){
    const pool=list.slice(), out=[]
    while(pool.length && out.length<n) out.push(pool.splice(roll(pool.length),1)[0])
    return out
  }
  const matches=[]
  for(let i=0;i<260;i++){
    const time = i<205 ? start - (1+rand()*110)*day : start+rand()*(end-start)
    const duration=600+roll(1110), minutes=duration/60, win=roll(2)
    const size=1+roll(5), rivals=roll(4) ? 1+roll(4) : 0
    const party=pick(names,size+rivals), champions=pick(champs,10)
    const players=[]
    for(let side=0;side<2;side++){
      const group=side ? party.slice(size) : party.slice(0,size)
      const won=side===win
      // Simuliere auch die anonymen Plätze für realistische Teamanteile.
      const team=Array.from({length:5},(_,j)=>{
        const champ=champions[side*5+j]
        const tank=['Sion','Sett','Leona','Alistar','Taric','Amumu','Nautilus','Braum','Malphite'].includes(champ)
        const support=['Karma','Nami','Senna','Soraka','Seraphine','Taric'].includes(champ)
        const k=Math.round(minutes*(.1+rand()*.78)*(tank || support ? .65 : 1)*(won?1.18:.91))
        const damage=Math.round(minutes*(420+rand()*1660)*(tank || support ? .73 : 1)*(won?1.14:.96))
        const multi=k<2?1:Math.min(k,roll(95)===0?5:roll(21)===0?4:roll(5)===0?3:roll(2)+1)
        return {name:group[j],champ,won,side,k,damage,multi,
          aug:pick(augments,duration<850?3:4),
          taken:Math.round(minutes*(700+rand()*1200)*(tank?1.55:1)),
          heal:Math.round(minutes*rand()*(support?720:110)),
          shield:Math.round(minutes*rand()*(support?530:80)),
          gold:Math.round(minutes*(475+rand()*180)+k*170),
          cs:Math.round(minutes*rand()*(support?2:6)),
          cc:Math.round(minutes*(.2+rand()*1.65)*(tank?2:1)),
          tower:Math.round(rand()*minutes*(won?360:135)),
          snow:roll(12), teamSize:group.length}
      })
      const teamKills=sum(team,'k'), teamDamage=sum(team,'damage')
      for(const p of team){
        p.teamKills=teamKills; p.teamDamage=teamDamage
        p.a=Math.round((teamKills-p.k)*(.33+rand()*.55))
      }
      players.push(...team)
    }
    for(const side of [0,1]){
      const group=players.filter(p=>p.side===side)
      group.forEach(p=>{p.d=0})
      for(let j=0;j<players[(1-side)*5].teamKills;j++)group[roll(5)].d++
    }
    matches.push({id:'demo-'+i,time,duration,players:players.filter(p=>p.name)})
  }
  return matches.sort((a,b)=>a.time-b.time)
}

export function selectGames(matches, scope, {start,end,from,until}){
  if(scope==='lan')return matches.filter(m=>m.time>=start&&m.time<end)
  if(scope==='challenge')return matches.filter(m=>m.time>=from&&m.time<until)
  return matches
}
export function playerRows(matches,name){
  return matches.flatMap(({id,time,duration,players})=>{
    const p=players.find(x=>x.name===name)
    if(!p)return []
    return [{...p,id,time,duration,
      mates:players.filter(x=>x.side===p.side&&x.name!==name).map(x=>x.name),
      rivals:players.filter(x=>x.side!==p.side).map(x=>x.name)}]
  })
}
export function compareRows(matches,a,b,mode='all'){
  const left=playerRows(matches,a),right=playerRows(matches,b)
  if(mode==='all')return [left,right]
  const ids=new Set(left.filter(r=>(mode==='with'?r.mates:r.rivals).includes(b)).map(r=>r.id))
  return [left.filter(r=>ids.has(r.id)),right.filter(r=>ids.has(r.id))]
}
export function sum(rows,key){return rows.reduce((s,p)=>s+Number(p[key]||0),0)}
const ratio=(a,b)=>b?a/b:null
export function summary(rows){
  const n=rows.length,w=sum(rows,'won'), k=sum(rows,'k'),d=sum(rows,'d'),a=sum(rows,'a')
  let hot=0,cold=0,best=0,worst=0
  for(const p of rows){
    hot=p.won?hot+1:0;cold=p.won?0:cold+1
    best=Math.max(best,hot);worst=Math.max(worst,cold)
  }
  const seconds=sum(rows,'duration'),damage=sum(rows,'damage')
  const perMin=key=>ratio(60*sum(rows,key),seconds)
  const perGame=key=>ratio(sum(rows,key),n)
  return {n,w,l:n-w,wr:ratio(100*w,n),k,d,a,kda:n?(k+a)/Math.max(d,1):null,
    kAvg:perGame('k'),dAvg:perGame('d'),aAvg:perGame('a'), champs:new Set(rows.map(r=>r.champ)).size,
    hot,cold,best,worst,seconds,length:perGame('duration'),damage,dpm:perMin('damage'),
    kp:ratio(100*(k+a),sum(rows,'teamKills')), share:ratio(100*damage,sum(rows,'teamDamage')),
    tank:perMin('taken'),heal:perMin('heal'),shield:perMin('shield'),tower:perGame('tower'),
    cs:perMin('cs'),gold:perMin('gold'),cc:perGame('cc'),snow:perGame('snow'),
    triple:rows.filter(r=>r.multi>=3).length,quadra:rows.filter(r=>r.multi>=4).length,
    penta:rows.filter(r=>r.multi>=5).length,perfect:rows.filter(r=>r.d===0).length,
    solo:rows.filter(r=>r.teamSize===1).length,
    augCount:new Set(rows.flatMap(r=>r.aug)).size}
}
export function breakdown(rows,keys){
  const groups=new Map()
  for(const row of rows)for(const key of new Set(keys(row))){
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(row)
  }
  return [...groups].map(([key,part])=>({key,...summary(part)})).sort((a,b)=>b.n-a.n||b.wr-a.wr)
}
export function combinations(values,n){
  if(n===0)return [[]]
  return values.flatMap((x,i)=>combinations(values.slice(i+1),n-1).map(next=>[x,...next]))
}
// Eine Gruppe zählt pro Team und Partie genau einmal, auch wenn beide Seiten besetzt sind.
export function teamRows(matches){
  return matches.flatMap(m=>[0,1].flatMap(side=>{
    const ps=m.players.filter(x=>x.side===side)
    if(!ps.length)return []
    return [{id:m.id,time:m.time,duration:m.duration,won:ps[0].won,
      names:ps.map(p=>p.name).sort(),champs:ps.map(p=>p.champ).sort()}]
  }))
}
export function combinationsTable(teams,field,size){
  const buckets=new Map()
  for(const t of teams)for(const group of combinations(t[field],size)){
    const key=JSON.stringify(group)
    if(!buckets.has(key))buckets.set(key,{group,n:0,w:0})
    const row=buckets.get(key);row.n++;row.w+=Number(t.won)
  }
  return [...buckets.values()].map(x=>({...x,wr:100*x.w/x.n})).sort((a,b)=>b.n-a.n||b.wr-a.wr)
}
