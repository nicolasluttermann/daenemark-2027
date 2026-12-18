export const stations=[
 [100,'Der Grind beginnt','challenge','Regeln ansehen'],
 [75,'Große Klappe, kleiner Championpool','power-ranking','Team sortieren','power'],
 [50,'Scouting-Abteilung eröffnet','spielerkarten/bewerten','Mitspieler bewerten','cards'],
 [30,'Die pYo Börse öffnet','prognosen','Ersten Tipp abgeben','market'],
 [14,'Zeit für persönliche Differenzen','duell','Rivalen auswählen','h2h'],
 [7,'Letzter Reality Check','power-ranking','Finales Ranking abgeben','power'],
 [3,'Wer hat die Mehrfachsteckdose?','technik','Packliste prüfen'],
 [1,'Morgen ist es so weit','haus','Anreise prüfen'],
 [0,'Willkommen in Houstrup','heute','Zum Tagesplan']
]
export function schedule(ev,cm){
 return stations.map(([day,title,link,cta,feature])=>{
  const date=new Date(Date.UTC(2027,2,29-day)).toISOString().slice(0,10)
  const cfg=ev.road?.['d'+day]||{}
  return {day,title:cfg.title||title,link:stations.some(s=>s[2]===cfg.link)?cfg.link:link,cta:cfg.cta||cta,feature,
   note:cfg.note||'',at:cfg.at||cm.fromLocal(date+'T15:00'),active:cfg.active===true}
 }).sort((a,b)=>a.at-b.at)
}
export const questions=[
 ['victim','Wer wird das fünfte Opfer des ersten Pentakills?','Clip oder Ereignisverlauf erforderlich.'],
 ['ten','Wer geht zuerst 0/10?','Zehnter Tod vor dem ersten Kill derselben Partie.'],
 ['ff','Wer startet den ersten Surrender-Vote?','Auch gescheiterte Votes zählen.'],
 ['loss','Wer hat die längste Niederlagenserie?','Keine Remakes. Pausen unterbrechen die Serie nicht.'],
 ['uninstall','Wer deinstalliert League zuerst?','Nur bestätigte Deinstallation.'],
 ['time','Wer spielt die meisten Stunden?','Spielzeit ohne Warteschlangen.'],
 ['sleep','Wer geht in der ersten Nacht zuerst schlafen?','Nachtruhe, kein Powernap.'],
 ['wake','Wer steht am ersten vollen Tag zuletzt auf?','Endgültiges Aufstehen.'],
 ['shower','Wer duscht nach Ankunft zuletzt zum ersten Mal?','Nur freiwillige, vollständige Bestätigung.'],
 ['forgot','Wer vergisst zuerst etwas zu Hause?','Bei Anreise bestätigt.'],
 ['damage','Wer verursacht den ersten Sachschaden?','Bestätigtes Ereignis ohne persönliche Details.'],
 ['food','Wer beschwert sich zuerst über das Essen?','Von der Gruppe bestätigte Beschwerde.'],
 ['games','Wie viele League-Partien spielen wir?','Jede Match-ID einmal.','Spiele'],
 ['hours','Wie viele Ingame-Stunden sammeln wir?','Summe aller Personenstunden.','Stunden'],
 ['deaths','Wie oft sterben wir insgesamt?','Nur LAN-Teilnehmer.','Tode'],
 ['cost','Wie hoch ist der gemeinsame Einkauf?','Nach Erstattungen, ohne private Ausgaben.','Euro'],
 ['pizza','Wie viele Pizzen essen wir?','Geteilte Pizza nur einmal.','Pizzen'],
 ['strikes','Wie viele Strikes werden vergeben?','Nur gültige Vergaben während der LAN.','Strikes'],
 ['longest','Wie lange dauert das längste Spiel?','Keine Abbrüche oder Remakes.','mm:ss']
]
export function number(id,value){
 const s=String(value).trim().replace(',','.')
 if(id==='longest')return /^\d{1,4}:[0-5]\d$/.test(s)?+s.split(':')[0]*60 + +s.split(':')[1]:null
 if(!/^\d{1,8}(\.\d{1,2})?$/.test(s))return null
 const scale={cost:100,hours:100,pizza:2}[id]||1
 const v=Math.round(+s*100)*scale/100
 return Number.isInteger(v)?v:null
}
export function winners(bets,result){
 if(result==null)return []
 const dist=Object.entries(bets).filter(([,v])=>v!=null).map(([k,v])=>[k,Array.isArray(result)?(result.includes(v)?0:Infinity):Math.abs(v-result)])
 const min=Math.min(...dist.map(x=>x[1]))
 return dist.filter(x=>Number.isFinite(min)&&x[1]===min).map(x=>x[0])
}
export function purchases(rows){
 const groups=new Map()
 for(const r of rows){
  const u={kg:'g',l:'ml'}[r.unit]||r.unit,f=u===r.unit?1:1000
  if(!r.name.trim()||!(r.base>0&&r.count>0&&r.qty>0&&r.pack>0&&r.stock>=0))throw Error('Mengen und Portionen prüfen.')
  const key=[r.name.trim().toLowerCase(),u,r.variant||''].join('|')
  const g=groups.get(key)||{name:r.name,unit:u,qty:0,stock:r.stock*f,pack:r.pack*f,meals:[]}
  if(g.stock!==r.stock*f||g.pack!==r.pack*f)throw Error('Für dieselbe Zutat Vorrat und Packungsgröße einheitlich angeben.')
  g.qty+=r.qty*f*r.count/r.base
  g.meals.push(r.dish)
  groups.set(key,g)
 }
 return [...groups].map(([key,g])=>({...g,key,need:Math.max(0,g.qty-g.stock),packs:Math.max(0,Math.ceil((g.qty-g.stock)/g.pack-1e-10))}))
}
export function recap(groups){
 const games=new Map()
 let seconds=0, timed=0,longest=0
 for(const list of groups)for(const m of new Map(list.map(m=>[m.id,m])).values()){
  games.set(m.id,m)
  if(m.dur>0){seconds+=m.dur;timed++;longest=Math.max(longest,m.dur)}
 }
 return {games:games.size,seconds,timed,longest}
}
export function splitCash(amount,weights,fixed=false){
 if(!Number.isSafeInteger(amount)||!weights.length||weights.some(x=>!Number.isSafeInteger(x)||x<=0))throw Error('Anteile positiv und vollständig angeben.')
 const sum=weights.reduce((a,b)=>a+b,0)
 if(fixed){
  if(sum!==amount)throw Error('Teilbeträge müssen genau der Gesamtsumme entsprechen.')
  return weights
 }
 const raw=weights.map(x=>Math.abs(amount)*x/sum)
 const result=raw.map(Math.floor)
 const order=raw.map((x,i)=>[i,x-result[i]]).sort((a,b)=>b[1]-a[1])
 const rest=Math.abs(amount)-result.reduce((a,b)=>a+b,0)
 for(let i=0;i<rest;i++)result[order[i][0]]++
 return result.map(x=>x*Math.sign(amount))
}
export function fewerTransfers(bal,greedy){
 const rows=Object.entries(bal).filter(x=>x[1]!==0)
 if(rows.length>12||rows.reduce((s,x)=>s+x[1],0)!==0)return greedy
 let best=greedy,steps=0
 function visit(i,path){
  while(i<rows.length&&!rows[i][1])i++
  if(i===rows.length){if(path.length<best.length)best=path;return}
  if(++steps>25000||path.length+1>=best.length)return
  const tried=new Set()
  for(let j=i+1;j<rows.length;j++){
   const [a,x]=rows[i],[b,y]=rows[j]
   if(x*y>=0||tried.has(y))continue
   tried.add(y)
   const z=Math.min(Math.abs(x),Math.abs(y)),delta=x<0?z:-z
   rows[i][1]+=delta;rows[j][1]-=delta
   visit(i,[...path,x<0?[a,b,z]:[b,a,z]])
   rows[i][1]-=delta;rows[j][1]+=delta
   if(x===-y)break
  }
 }
 visit(0,[])
 return best
}
