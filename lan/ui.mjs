import {privateTools} from './private.mjs'
import {starters,addDrafts} from './markets.mjs'
import {schedule,stations,questions,number,winners,purchases,recap} from './logic.mjs'
import {generate,history,modes} from './teams.mjs'
const stamp=t=>new Date(t).toLocaleString('de-DE',{timeZone:'Europe/Berlin',dateStyle:'medium',timeStyle:'short'})
const btn=(a,t)=>'<button type="button" class="btn ghost sm" data-do="'+a+'">'+t+'</button>'
const box=(t,h,open=false)=>'<details class="frame lan" '+(open?'open':'')+'><summary>'+t+'</summary>'+h+'</details>'
const save='<button class="btn gold sm">Speichern</button>'
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
const write=(k,x)=>localStorage.setItem(k,JSON.stringify(x))
const safe=fn=>async e=>{e.preventDefault();try{await fn(e)}catch(err){alert(err.message||'Konnte nicht gespeichert werden.')}}
const el=(v,s)=>v.querySelector(s)
const act=(v,k,fn)=>{const b=el(v,'[data-do="'+k+'"]');if(b)b.onclick=safe(fn)}
const check=x=>x?' checked':''
const options=(a,current,esc)=>a.map(([v,t])=>'<option value="'+esc(v)+'" '+(v===current?'selected':'')+'>'+esc(t)+'</option>').join('')
export function roadOpen(ev,id){
 return !!ev.features?.milestones&&stations.some(([day,,,,f])=>{
  const c=ev.road?.['d'+day]
  return f===id&&c?.active&&c.at<=Date.now()
 })
}
let timer,slideTimer
export function extend(c){
 const {r,v,S,admin,esc,featVisible,featOn,CM,render,names,toast}=c
 clearInterval(timer);clearTimeout(slideTimer)
 const key='dk27-'+S.ev.id+'-'+c.idOf(S.me)+'-'
 const add=(html,first=false)=>{
  const div=document.createElement('div')
  div.className='lan-wrap'
  div.innerHTML=html
  if(first)v.prepend(div);else v.append(div)
  return div
 }
 const setup=async patch=>{
  if(!admin||!navigator.onLine)throw Error('Nur online als Admin verfügbar.')
  await S.store.put('meta','event',patch)
  toast('Gespeichert.')
 }
 const enabled=k=>admin||S.ev.extra?.[k]===true
 if(r==='admin'&&admin){
  const flags=[['teams','LAN-Teams'],['pick','Zusatzfragen'],['orga','Orga-Hilfen'],['story','Wrapped'],['inbox','Postfach']]
  const a=add(box('LAN-Erweiterungen',flags.map(([k,t])=>'<label><input type="checkbox" data-extra="'+k+'"'+check(S.ev.extra?.[k])+'>'+t+'</label>').join('')+'<p>Freigabe zeigt die Werkzeuge. Private Eingaben und Sitzplätze bleiben ohne persönliches Backend gesperrt.</p><a href="#meilensteine">Road to Houstrup bearbeiten</a>',true))
  a.querySelectorAll('[data-extra]').forEach(x=>x.onchange=safe(()=>setup({extra:{[x.dataset.extra]:x.checked}})))
 }
 if(r==='prognosen'&&admin){
  const a=add(box('Startmärkte vorbereiten','<p>Vier Entwürfe ohne Einsätze. Die SoloQ-Prognose berücksichtigt den laufenden Wettbewerb. Vor dem Planen alle Fristen prüfen.</p><label><input type="checkbox">Vollständige SoloQ-Historie geprüft – Siegesserie ergänzen</label>'+btn('draft','Fehlende Entwürfe anlegen')+'<p role="status"></p>',true))
  act(a,'draft',async()=>{
   if(!navigator.onLine)throw Error('Bitte online erneut versuchen.')
   const drafts=starters(names,el(a,'input').checked)
   if(names.length>18)throw Error('Teilnehmerfeld zu groß für die aktuellen Antwortlimits.')
   const added=await S.store.tx('meta','bank',d=>addDrafts(d,drafts,Date.now(),S.me))
   S.mkF='draft';render(true);toast(added?'Entwürfe angelegt.':'Keine fehlenden Vorlagen mit offener Frist.')
  })
 }
 const road=schedule(S.ev,CM)
 const active=road.filter(x=>x.active)
 const now=Date.now()
 const due=active.filter(x=>x.at<=now)
 const next=active[due.length]
 if(featVisible('milestones')&&['meilensteine','kalender','heute'].includes(r)){
  if(r==='meilensteine')v.replaceChildren()
  const line=(x,when)=>'<li><b>'+(x.at<=when?'✓ '+esc(x.title):'🔒 '+(admin?esc(x.title):'Noch gesperrt'))+'</b> · '+stamp(x.at)+(x.at<=when?'<p>'+esc(x.note)+' <a href="#'+x.link+'">'+esc(x.cta)+'</a></p>':'')+'</li>'
  const banner=now>=c.T_LEAVE?'Danke, Houstrup! <a href="#statistik">Rückblick</a>':now>=c.T_ARRIVE?'<img src="img/pyo-dk2027-v4.webp" alt="pYo in Houstrup"><a href="#heute">Zum Tagesplan</a>':now>=Date.parse('2026-12-19T15:00:00+01:00')&&now<Date.parse('2026-12-19T18:00:00+01:00')?'Challenge-Start heute um 18 Uhr':now>=Date.parse('2027-03-28T15:00:00+02:00')&&now<Date.parse('2027-03-28T18:00:00+02:00')?'Die Challenge endet heute um 18 Uhr.':''
  const a=add(box('Road to Houstrup · '+due.length+' / '+active.length+' <small data-tick></small>',banner+'<ol>'+active.map(x=>line(x,now)).join('')+'</ol>'+(admin?'<a href="#meilensteine">Stationen verwalten</a>':'')+'<p><a href="#technik">Technik</a> · <a href="#einkauf">Einkauf</a> · <a href="#haus">Haus</a></p>',r==='meilensteine'||!!banner),true)
  if(next){
   const tick=()=>{
    if(!a.isConnected){clearInterval(timer);return}
    const s=Math.ceil((next.at-Date.now())/1000)
    if(s<=0){clearInterval(timer);if(!v.querySelector('input:focus,textarea:focus'))render(true);return}
    el(a,'[data-tick]').textContent=' · Nächste Freischaltung in '+Math.floor(s/86400)+' T '+[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')
   }
   timer=setInterval(tick,1000);tick()
  }
  if(admin&&r==='meilensteine'){
   const m=add('<section class="frame lan"><h2>Vorschau</h2><p>Berliner Ortszeit. Nur sichtbare Bereiche werden freigeschaltet. Runden und Märkte separat planen. Keine vertraulichen Inhalte eintragen.</p><input type="datetime-local" value="'+CM.toLocal(now)+'"><ol></ol></section>')
   const preview=()=>el(m,'ol').innerHTML=road.map(x=>line(x,CM.fromLocal(el(m,'input').value))).join('')
   el(m,'input').onchange=preview;preview()
   for(const x of road){
    const row=add(box('T−'+x.day+' · '+esc(x.title)+' · '+(x.active?'Geplant':'Entwurf'),'<form><label>Titel<input name="title" required maxlength="90" value="'+esc(x.title)+'"></label><label>Hinweis<input name="note" maxlength="400" value="'+esc(x.note)+'"></label><label>Ziel<select name="link">'+options(stations.map(z=>[z[2],z[2]]),x.link,esc)+'</select></label><label>Linktext<input name="cta" required value="'+esc(x.cta)+'"></label><label>Termin<input name="at" type="datetime-local" required value="'+CM.toLocal(x.at)+'"></label><label><input type="checkbox" name="active"'+check(x.active)+'>Bei aktivierter Road freigeben</label>'+save+'</form>'))
    el(row,'form').onsubmit=safe(e=>{
     const data=Object.fromEntries(new FormData(e.target)),at=CM.fromLocal(data.at)
     if(CM.toLocal(at)!==data.at)throw Error('Ungültige Berliner Ortszeit.')
     return setup({road:{['d'+x.day]:{...data,at,active:!!data.active}}})
    })
   }
  }
 }
 if(enabled('inbox')&&['heute','community','kalender'].includes(r)){
  const readIds=read(key+'read',[])
  const messages=(featOn('milestones')?due:[]).filter(x=>now-x.at<7*86400000)
  const deadline=Date.parse('2027-03-29T15:00:00+02:00')
  if(deadline-now>0&&deadline-now<=7200000)messages.push({title:'Letzte Chance für Pick’ems',at:deadline-7200000,link:'pickem'})
  const unread=messages.filter(x=>!readIds.includes(x.at))
  const a=add(box('Postfach · '+unread.length+' ungelesen',messages.map(x=>'<p><a href="#'+x.link+'">'+esc(x.title)+'</a> · '+stamp(x.at)+'</p>').join('')+(unread.length?btn('read','Auf diesem Gerät als gelesen markieren'):'<p>Alles gelesen.</p>')+'<p>Externer Push ist nicht eingerichtet.</p>',!!unread.length))
  act(a,'read',()=>{write(key+'read',messages.map(x=>x.at));render(true)})
 }
 if(window.LAN_CONFIG?.personalApi)privateTools(c,add,{act,btn,box,safe,el,options,stamp})
 if(r==='haus')add(box('Sitzplan','<p>Sitzplatzvergabe gesperrt – Nicolas verteilt die Plätze</p><p>Zimmerwünsche und Fahrten benötigen ein verifiziertes Konto.</p>',true))
 if(r==='teams'&&enabled('teams'))teamUI(c,add,key)
 if(r==='pickem'&&enabled('pick'))pickUI(c,add,setup)
 if(enabled('orga'))orga(c,add,key)
 if(['community','heute'].includes(r)&&enabled('story'))story(c,add)
 if(r==='hilfe')add(box('Als App installieren','<p>iPhone oder iPad · In Safari „Teilen“ und „Zum Home-Bildschirm“ wählen.</p><p>Android · In Chrome das Menü öffnen und „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.</p><p>Am Computer das Installationssymbol in der Adressleiste verwenden, sofern verfügbar. Für Änderungen brauchst du eine Verbindung.</p>',true),true)
}

function teamUI(c,add,key){
 const {names,S,idOf,profOf,scoreOf,cardData,admin,EV,esc,render}=c
 const rounds=S.ev.lanRounds||[],h=history(rounds)
 const prefs=read(key+'teams',{})
 const roleOptions=[['','Profil'],['fill','Fill'],...EV.ROLES.map(x=>[x.id,x.t])]
 const roster=names.map(n=>{
  const id=idOf(n),p=profOf(n),s=scoreOf(n)
  return {...p,id,n,rank:s.src==='none'||/\((Solo|Flex)\)/.test(s.txt)?null:s.v,txt:s.txt,ovr:S.cards&&c.featOn('cards')?cardData(n).o:null}
 })
 const panel=add(box('LAN-Lobby · 5 gegen 5','<p>Wer ist da? Auswahl und Rollenwünsche bleiben auf diesem Gerät. Die Queue wählst du im bisherigen Generator.</p>'+
 roster.map(p=>'<div class="lan-person"><label><input type="checkbox" value="'+p.id+'"'+check(prefs[p.id]?.here)+'>'+esc(p.n)+' · '+Math.round(h.elo[p.id]??1000)+'</label><select aria-label="Rolle für heute">'+options(roleOptions,prefs[p.id]?.temp,esc)+'</select><select aria-label="Team fixieren">'+options([['','Frei'],['a','Blau'],['b','Rot']],prefs[p.id]?.side,esc)+'</select><small>'+esc(p.txt)+' · '+esc(p.main|| (p.fill?'Fill':'Profil fehlt'))+' · OVR '+(p.ovr??'–')+'</small></div>').join('')+
 '<label>Modus<select id="lanmode">'+options(modes,prefs.mode,esc)+'</select></label><p data-info></p><label>Quelle für höchste gegen niedrigste Elo<select id="source"><option value="rank">Riot</option><option value="elo">LAN-Elo</option></select></label>'+
 '<p>Für den lokalen Captains Draft die Captains auf Blau und Rot fixieren. Bei fehlenden Profilen Fill nur mit Zustimmung setzen.</p>'+btn('roll','Teams ansehen')+'<section data-out></section><p>Modellschätzung vor dem Spiel · 75 % Rang, 25 % OVR. Pro gewerteter Partie wechseln 5 Prozentpunkte vom Rang zur LAN-Elo, maximal 50. Fehlende Werte zählen neutral.</p>'+
 rounds.map((r,i)=>'<p>Runde '+(i+1)+' · '+esc(r.mode)+' · '+(r.cancel?'Abbruch':r.win==='a'?'Blau gewinnt':r.win==='b'?'Rot gewinnt':'läuft')+' '+(admin?btn('a'+i,'Blau')+btn('b'+i,'Rot')+btn('x'+i,'Remake'):'')+'</p>').join(''),true),true)
 const out=el(panel,'[data-out]'),mode=el(panel,'#lanmode')
 const list=()=>roster.map((p,i)=>{
  const row=panel.querySelectorAll('.lan-person')[i], [role,side]=row.querySelectorAll('select')
  const temp=role.value,here=el(row,'input').checked
  prefs[p.id]={temp,here,side:side.value}
  return {...p,here,side:side.value,fill:temp?temp==='fill':p.fill,main:temp&&temp!=='fill'?temp:p.main}
 })
 const refresh=()=>{
  list();prefs.mode=mode.value;write(key+'teams',prefs)
  el(panel,'[data-info]').textContent=(modes.find(x=>x[0]===mode.value)||modes[0])[2]
  out.replaceChildren()
 }
 panel.onchange=e=>{if(!out.contains(e.target))refresh()};refresh()
 const commit=async fn=>{
  if(!admin||!navigator.onLine)throw Error('Nur für die Spielleitung mit Verbindung.')
  await S.store.tx('meta','event',d=>{
   const live=d?.lanRounds||[]
   if(JSON.stringify(live)!==JSON.stringify(rounds))throw Error('Die Runde wurde bereits geändert. Bitte neu laden.')
   return {lanRounds:fn([...live])}
  })
 }
 rounds.forEach((r,i)=>['a','b','x'].forEach(w=>act(panel,w+i,()=>{
  if(confirm('Ergebnis für Runde '+(i+1)+' bestätigen? Die LAN-Elo wird neu berechnet.'))return commit(rs=>{
   rs[i]={...rs[i],win:w,cancel:w==='x'};return rs
  })
 })))
 function show(g){
  const side=(a,t)=>'<h3>'+t+' · '+(a.reduce((s,p)=>s+p.s,0)/5).toFixed(1)+'</h3>'+a.map(p=>'<p>'+esc(p.role)+' · '+esc(p.n)+(p.role===p.main?' ✓':p.fill?' · Fill':'')+'</p>').join('')
  out.innerHTML='<h2>'+(g.chance==null?'Datenlage zu dünn':'Blau '+g.chance+' % · Rot '+(100-g.chance)+' %')+'</h2>'+side(g.a,'Blau')+side(g.b,'Rot')+'<p>Bank nach Einsätzen und Wartezeit · '+(g.bank.map(p=>esc(p.n)).join(', ')||'niemand')+'</p>'+btn('copy','Teams kopieren')+(admin?'<label><input type="checkbox" id="rated"'+check(g.mode!=='extreme')+'>Gewertet</label>'+btn('begin','Runde starten'):'')
  act(out,'copy',()=>navigator.clipboard.writeText(out.innerText.split('Teams kopieren')[0]))
  act(out,'begin',()=>{
   const rated=el(out,'#rated').checked
   if(rounds.some(r=>!r.win))throw Error('Bitte die letzte Runde zuerst abschließen.')
   const trim=team=>team.map(({id,role,s})=>({id,role,s}))
   return commit(rs=>rs.concat({a:trim(g.a),b:trim(g.b),bank:g.bank.map(p=>p.id),id:crypto.randomUUID(),seed:g.seed,mode:g.mode,version:1,chance:g.chance,at:Date.now(),rated}))
  })
 }
 act(panel,'roll',()=>{
  const roster=list(),m=mode.value,seed=crypto.getRandomValues(new Uint32Array(1))[0]
  const solve=()=>generate(roster,rounds,m,seed,el(panel,'#source').value)
  const g=solve()
  if(m==='draft'){
   const ten=[...g.a,...g.b]
   if(['a','b'].some(k=>ten.filter(p=>p.side===k).length!==1))throw Error('Genau einen Captain pro Seite fixieren.')
   const order=seed%2?'abbaabba':'baabbaab'
   const pick=i=>{
    if(i===8)return show(solve())
    const side=order[i]
    out.innerHTML='<h3>Lokaler Draft · '+(side==='a'?'Blau':'Rot')+' wählt</h3>'
    for(const p of roster.filter(p=>!p.side&&ten.some(x=>x.id===p.id))){
     p.side=side
     let ok=true
     try{solve()}catch{ok=false}
     p.side=''
     if(ok){out.insertAdjacentHTML('beforeend',btn('p'+p.id,esc(p.n)));act(out,'p'+p.id,()=>{p.side=side;pick(i+1)})}
    }
   }
   return pick(0)
  }
  if(m==='mystery'){
   out.innerHTML='<p>Lokale Vorschau auf einem Gerät. Noch keine gemeinsame Freigabe.</p>'+btn('reveal','Teams aufdecken')
   act(out,'reveal',()=>show(g))
  }else show(g)
 })
}
function pickUI(c,add,setup){
 const {S,admin,esc,CM}=c
 const cfg=S.ev.bonus||{}
 const visible=questions.filter(([k])=>admin||cfg[k]?.active)
 if(!visible.length)return
 const panel=add(box('Das war doch absehbar · Zusatzfragen','<p>Vorlagen ohne Coins. Die persönliche Abgabe erfordert ein verifiziertes Konto. Die bisherigen Kategorien oben laufen unverändert.</p>'+visible.map(([k,t,n,u])=>{
  const d=cfg[k]||{},at=d.close||CM.fromLocal(k==='forgot'?'2027-03-28T18:00':'2027-03-29T15:00')
  const title=esc(d.title||t)
  return admin?box(title,'<form data-q="'+k+'"><label>Frage<input name="title" value="'+title+'" required></label><label>Regel<input name="rule" value="'+esc(d.rule||n)+'" required></label><label>Frist<input type="datetime-local" name="close" value="'+CM.toLocal(at)+'" required></label><label><input type="checkbox" name="active"'+check(d.active)+'>Vorlage anzeigen</label>'+save+'</form>'):'<p><b>'+title+'</b> · '+esc(d.rule||n)+' · '+stamp(at)+'</p>'
 }).join('')))
 panel.querySelectorAll('form').forEach(f=>f.onsubmit=safe(()=>{
  const d=Object.fromEntries(new FormData(f)),close=CM.fromLocal(d.close)
  if(!(close>CM.fromLocal('2027-03-07T18:00')&&close<=c.T_ARRIVE))throw Error('Frist zwischen Öffnung und Anreise festlegen.')
  return setup({bonus:{[f.dataset.q]:{...d,close,active:!!d.active}}})
 }))
}

function orga(c,add,key){
 const {r,S,admin,esc,names,toast}=c
 if(r==='technik'){
  const items=['PC','Monitor und Standfuß','Netz- und Displaykabel','LAN-Kabel','Maus und Mauspad','Tastatur','Headset','Ladekabel','Ausweis','Kleidung','Hygieneartikel','Handtücher','Bettwäsche',...S.gear.filter(g=>g.who?.includes(S.me)).map(g=>'Gruppe · '+g.name)]
  for(const dir of ['Hinfahrt','Rückfahrt']){
   const state=read(key+dir,[])
   const a=add(box('Packliste · '+dir,'<p>Nur auf diesem Browser gespeichert. Auf geteilten Geräten einsehbar.</p><progress max="'+items.length+'"></progress>'+items.map(x=>'<label><input type="checkbox" value="'+esc(x)+'"'+check(state.includes(x))+'>'+esc(x)+'</label>').join('')))
   const checked=()=>[...a.querySelectorAll('input:checked')].map(e=>e.value)
   el(a,'progress').value=checked().length
   a.onchange=()=>{write(key+dir,checked());el(a,'progress').value=checked().length}
  }
 }
 if(['essen','einkauf'].includes(r)){
  const meals=S.meals.filter(m=>m.dish)
  if(!meals.length)return
  const recipes=S.ev.recipes||{}
  if(admin&&r==='essen')for(const m of meals){
   const rec=recipes[m.id]||{}
   const a=add(box('Rezept · '+esc(m.dish),'<form><label>Basisportionen<input name="base" type="number" min="1" value="'+(Number(rec.base)||4)+'" required></label><label>Geplante Portionen<input name="count" type="number" min="1" value="'+(Number(rec.count)||names.length)+'" required></label><label>Eine Zutat pro Zeile · Name, Menge, Einheit, Vorrat, Packungsgröße und optional Variante mit | trennen<textarea name="lines" rows="5" placeholder="Nudeln | 500 | g | 250 | 500">'+esc(rec.lines||'')+'</textarea></label>'+save+'</form>'))
   el(a,'form').onsubmit=safe(async e=>{
    const d={...Object.fromEntries(new FormData(e.target)),dish:m.dish}
    purchases(parse(d))
    await S.store.put('meta','event',{recipes:{[m.id]:d}});toast('Rezept gespeichert.')
   })
  }
  function parse(d){
   const num=x=>Number(String(x).replace(',','.'))
   return d.lines.split('\n').filter(l=>l.trim()).map(l=>{
    const [name,qty,unit,stock,pack,variant]=l.split('|').map(s=>s.trim())
    if(!['g','kg','ml','l','Stück'].includes(unit))throw Error('Einheiten g, kg, ml, l oder Stück verwenden.')
    return {...d,name,qty:num(qty),unit,stock:num(stock),pack:num(pack),variant}
   })
  }
  let rows
  try{rows=purchases(meals.flatMap(m=>recipes[m.id]?.dish===m.dish?parse(recipes[m.id]):[]))}
  catch(err){add(box('Zutaten prüfen',esc(err.message),true));return}
  if(!rows.length)return
  const a=add(box('Rezeptbedarf',rows.map((g,i)=>'<p><b>'+esc(g.name)+' · '+esc(g.meals.join(', '))+'</b><br>'+g.qty.toFixed(1)+' '+esc(g.unit)+' − '+g.stock+' Vorrat = '+g.need.toFixed(1)+' · '+g.packs+' Packungen à '+g.pack+' '+esc(g.unit)+' '+(admin&&g.packs?btn('buy'+i,'Einkauf aktualisieren'):'')+'</p>').join('')+'<p>Gekaufte Einträge bleiben unverändert. Bitte Teilkäufe im Vorrat berücksichtigen.</p>',true))
  rows.forEach((g,i)=>act(a,'buy'+i,async()=>{
   const id='recipe-'+encodeURIComponent(g.key)
   const ok=await S.store.tx('shop',id,d=>d?.done||d&&d.generated!==g.key?null:{name:g.name,qty:String(g.packs),unit:'Pkg. à '+g.pack+' '+g.unit,generated:g.key,cat:'Sonstiges',at:Date.now(),done:false,by:S.me})
   toast(ok?'Einkauf aktualisiert.':'Bereits gekauft oder manuell angelegt.')
  }))
 }
 if(r==='kasse'){
  const a=add(box('DKK in Euro umrechnen','<form><label>Betrag in DKK<input inputmode="decimal" required name="dkk"></label><label>Abrechnungskurs · DKK pro Euro<input inputmode="decimal" required name="rate"></label><button class="btn ghost sm">Berechnen</button><output></output></form>'))
  el(a,'form').onsubmit=safe(e=>{
   const [dkk,rate]=[...new FormData(e.target).values()].map(x=>Number(x.replace(',','.')))
   if(!(dkk>0&&rate>0))throw Error('Bitte Betrag und Kurs prüfen.')
   el(a,'output').textContent=' '+(dkk/rate).toFixed(2).replace('.',',')+' € · Noch keine Buchung'
  })
 }
}
function story(c,add){
 const {S,names,admin,T_ARRIVE,T_LEAVE,h2hGames,esc}=c
 const demo=Date.now()<T_LEAVE
 if(demo&&!admin)return
 const a=add(box('pYo Wrapped 2027'+(demo?' · Vorschau mit Testdaten':''),'<p>Eine Woche Houstrup in 60 Sekunden</p>'+btn('mine','Für mich')+btn('all','Für die Gruppe')+'<div data-story></div>'))
 for(const mode of ['mine','all'])act(a,mode,()=>{
  const all=mode==='all',who=all?names:[S.me]
  const stats=demo?{games:8,seconds:all?72000:14400,longest:2422}:recap(who.map(n=>h2hGames(n,'lan').filter(x=>x.t>=T_ARRIVE&&x.t<T_LEAVE)))
  const slides=[['29.03. – 05.04.2027',all?'pYo':S.me,'Eine Woche Houstrup']]
  if(stats.games)slides.push(['Solo/Duo und Flex',stats.games+' Spiele','Eindeutige Matches'])
  if(stats.seconds)slides.push(['Zeit in der Kluft',(stats.seconds/3600).toFixed(1).replace('.',',')+' h',all?'Personenstunden':'Spielzeit'],['Längstes Match',Math.floor(stats.longest/60)+':'+String(stats.longest%60).padStart(2,'0'),'Minuten'])
  const n=demo?3:(S.ev.lanRounds||[]).filter(r=>r.win&&!r.cancel&&(all||[...r.a,...r.b].some(p=>p.id===c.idOf(S.me)))).length
  if(n)slides.push(['Gemeinsam gespielt',n+' interne','Bestätigte Partien'])
  slides.push(['Houstrup · Dänemark','Bis bald!','pYo 2027'])
  const root=el(a,'[data-story]')
  root.innerHTML='<canvas tabindex="0" aria-label="Rückblick" width="1080" height="1920"></canvas><div>'+btn('back','Zurück')+btn('pause','Pause')+btn('next','Weiter')+btn('png','PNG speichern')+'</div>'
  const canvas=el(root,'canvas'),ctx=canvas.getContext('2d')
  let i=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
  function draw(){
   clearTimeout(slideTimer)
   const grad=ctx.createLinearGradient(0,0,1080,1920)
   grad.addColorStop(0,'#063d47');grad.addColorStop(.65,'#031526');grad.addColorStop(1,'#281840')
   ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1920)
   ctx.strokeStyle='#c8aa6e';ctx.lineWidth=4
   for(let j=0;j<6;j++){ctx.beginPath();ctx.arc(540,950,465+j*38,3.8+j*.08,5.6+j*.08);ctx.stroke()}
   ctx.textAlign='center'
   const drawText=(t,y,size,color)=>{ctx.fillStyle=color;ctx.font='bold '+size+'px sans-serif';ctx.fillText(t,540,y,950)}
   drawText(demo?'TESTDATEN · VORSCHAU':'pYo WRAPPED',170,50,'#c8aa6e')
   drawText(slides[i][0],830,54,'#8fe6d9');drawText(slides[i][1],1020,146,'#fff');drawText(slides[i][2],1160,52,'#eee')
   drawText((i+1)+' / '+slides.length,1750,44,'#c8aa6e')
   el(root,'[data-do="pause"]').textContent=paused?'Abspielen':'Pause'
   if(!paused&&i<slides.length-1)slideTimer=setTimeout(()=>move(1),6500)
  }
  function move(n){i=(i+n+slides.length)%slides.length;draw()}
  act(root,'next',()=>move(1));act(root,'back',()=>move(-1));act(root,'pause',()=>{paused=!paused;draw()})
  canvas.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}
  let start
  canvas.onpointerdown=e=>start=e.clientX
  canvas.onpointerup=e=>move(e.clientX-start>30?-1:1)
  act(root,'png',()=>{const link=document.createElement('a');link.download='pYo-'+(i+1)+'.png';link.href=canvas.toDataURL();link.click()})
  draw()
 })
}
