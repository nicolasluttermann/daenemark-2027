import {questions} from './logic.mjs'
let token='',account=''
export function privateTools(c,add,helpers){
 const {r,S,esc,CM,idOf}=c
 const {act,btn,box,safe,el,options,stamp}=helpers
 const cfg=window.LAN_CONFIG
 if(!cfg?.personalApi||!['haus','pickem'].includes(r))return
 const api=new URL(cfg.personalApi)
 if(api.protocol!=='https:')return
 const root=add(box('Persönlicher Bereich','<section data-member></section>',true),true)
 const target=el(root,'[data-member]')
 const member=idOf(S.me)
 if(account!==member)token=''
 async function call(action){
  if(!navigator.onLine)throw Error('Bitte Verbindung herstellen.')
  const res=await fetch(api,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify(action)})
  if(!res.ok)throw Error('Zugang, Eingabe, Frist oder Verfügbarkeit prüfen. Bei abgelaufener Sitzung erneut anmelden.')
  const data=await res.json()
  if(data.id!==member){token='';throw Error('Das persönliche Konto passt nicht zum Spielerprofil.')}
  if(root.isConnected)show(data)
 }
 function login(){
  target.innerHTML='<form><p>Für private Angaben brauchst du dein separat eingerichtetes Firebase-Konto. Das Gruppenpasswort bleibt unverändert.</p><input type="email" placeholder="E-Mail" name="email" required autocomplete="username"><input name="password" type="password" placeholder="Persönliches Firebase-Passwort" required autocomplete="current-password"><button class="btn gold sm">Anmelden</button></form>'
  el(target,'form').onsubmit=safe(async e=>{
   const form=e.target
   const body=JSON.stringify({...Object.fromEntries(new FormData(form)),returnSecureToken:true})
   form.reset()
   const res=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+encodeURIComponent(cfg.firebase.apiKey),{method:'POST',headers:{'Content-Type':'application/json'},body})
   if(!res.ok)throw Error('Anmeldung fehlgeschlagen.')
   token=(await res.json()).idToken;account=member
   await call({type:'view'})
  })
 }
 function show(d){
  target.innerHTML='<h3>'+esc(d.id)+'</h3>'+btn('out','Abmelden')+btn('update','Aktualisieren')
  act(target,'out',()=>{token='';login()});act(target,'update',()=>call({type:'view'}))
  function section(html){
   const part=document.createElement('section')
   part.innerHTML=html;target.append(part);return part
  }
  function form(part,fn){
   el(part,'form').onsubmit=safe(e=>call(fn(Object.fromEntries(new FormData(e.target)))))
  }
  if(r==='pickem'){
   const points={}
   for(const [key,title,rule,unit] of questions){
    const game=d.pick[key],draft=S.ev.bonus?.[key]
    if(!game){
     if(d.admin&&draft?.active){
      const a=section('<p>'+esc(draft.title)+' · '+stamp(draft.close)+'</p>'+btn('activate','Frist bestätigen und aktivieren'))
      act(a,'activate',()=>call({type:'activate',key,title:draft.title,rule:draft.rule,close:draft.close}))
     }
     continue
    }
    const scale={cost:100,hours:100,pizza:2}[key]||1
    const format=x=>x==null?'–':key==='longest'?Math.floor(x/60)+':'+String(x%60).padStart(2,'0'):unit?String(x/scale):String(x)
    const result=game.result
    for(const id of result?.winners||[])points[id]=(points[id]||0)+1
    const a=section('<h3>'+esc(game.title||title)+'</h3><p>'+esc(game.rule||rule)+' · '+stamp(game.close)+'</p><p>Mein Tipp · '+esc(format(game.mine))+'</p>'+
    (game.canTip?'<form>'+(unit?'<input name="value" required placeholder="'+esc(unit)+'">':'<select name="value" required>'+options([['','Wählen'],...d.users.map(x=>[x,x]),['none','Niemand']],game.mine,esc)+'</select>')+'<button class="btn gold sm">Tipp speichern</button></form>':'<p>Abgabe gesperrt</p>')+
    (result?'<p>Ergebnis · '+esc(format(result.value))+' · '+esc(result.reason)+' · Punkt für '+esc(result.winners.join(', ')||'niemanden')+'</p>':''))
    if(game.canTip)form(a,x=>({type:'tip',key,value:x.value}))
    if(d.admin&&Date.now()>=game.close){
     const x=section('<form><label>Ergebnis · '+esc(unit||'Spieler-IDs mit Komma oder none')+'<input name="value"></label><label>Nachweis oder Begründung<input required name="reason"></label><label><input type="checkbox" name="cancel">Annullieren</label><button class="btn ghost sm">Ergebnis bestätigen</button></form>')
     form(x,v=>({...v,type:'resolve',key,cancel:!!v.cancel}))
    }
   }
   section('<h3>Zusatzpunkte</h3>'+Object.entries(points).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'<p>'+esc(k)+' · '+v+'</p>').join(''))
   return
  }
  const wish=section('<form><label>Privater Zimmer- und Mitbewohnerwunsch · keine Zusage<input name="value" maxlength="120" value="'+esc(d.wish)+'"></label><button class="btn ghost sm">Wunsch speichern</button></form>')
  form(wish,x=>({type:'wish',value:x.value}))
  if(d.admin)section(Object.entries(d.wishes||{}).map(([k,v])=>'<p>'+esc(k)+' · '+esc(v)+'</p>').join(''))
  for(const type of ['rooms','seats']){
   const seats=type==='seats',plan=d[type]||[]
   section('<h3>'+(seats?'Sitzplätze':'Zimmer')+'</h3>'+plan.map(x=>'<p>'+esc(x.group)+' · '+esc(x.place)+' · '+esc(x.blocked?'Gesperrt':x.who||'Frei')+'</p>').join(''))
   if(!(seats?d.owner:d.admin))continue
   const rows=d[type+'Draft']||plan
   const a=section('<form><p>Eine Zeile pro Platz. '+(seats?'Tisch | Platz | Spieler-ID':'Zimmer | Bett | Spieler-ID | Bettenzahl')+'. Für gesperrte Plätze X einsetzen. Freie Plätze ohne ID lassen.</p><p>'+esc(d.users.join(', '))+'</p><textarea name="rows" rows="6">'+esc(rows.map(x=>[x.group,x.place,x.blocked?'X':x.who,...(seats?[]:[x.beds])].join(' | ')).join('\n'))+'</textarea><label><input type="checkbox" name="publish">Plan jetzt veröffentlichen</label><button class="btn gold sm">Plan speichern</button></form>')
   form(a,v=>({type,publish:!!v.publish,rows:v.rows.split('\n').filter(l=>l.trim()).map(l=>{
    const [group,place,p,beds]=l.split('|').map(x=>x.trim())
    return {group,place,who:p==='X'?'':p,blocked:p==='X',beds:Number(beds)}
   })}))
  }
  for(const key of ['out','back']){
   const dir=d.rides[key]||{},mine=dir[d.id]||{}
   const a=section('<h3>'+(key==='out'?'Hinfahrt':'Rückfahrt')+'</h3><form><label>Treffpunkt<input name="place" required value="'+esc(mine.place)+'"></label><label>Abfahrt<input name="at" type="datetime-local" required value="'+CM.toLocal(mine.at)+'"></label><label>Mitfahrerplätze<input name="seats" type="number" min="1" max="12" value="'+(mine.seats||1)+'"></label><label>Platz für PCs, Monitore und Umweg<input name="note" value="'+esc(mine.note)+'"></label><button class="btn ghost sm">Als Fahrer speichern</button></form>')
   form(a,v=>({...v,type:'car',key,at:CM.fromLocal(v.at),seats:Number(v.seats)}))
   for(const [id,car] of Object.entries(dir)){
    const joined=car.yes.includes(d.id)||car.waiting.includes(d.id)
    const p=section('<p>'+esc(id)+' · '+stamp(car.at)+' · '+esc(car.place)+' · '+esc(car.note)+' · '+car.yes.length+'/'+car.seats+' · '+esc(car.yes.join(', '))+'</p>')
    function action(other,types){
     const row=section(esc(other)+types.map(([k,t])=>btn(k,t)).join(''))
     for(const [type] of types)act(row,type,()=>call({type,key,other}))
    }
    if(id===d.id)for(const oid of car.waiting)action(oid,[['agree','Zusagen'],['reject','Ablehnen']])
    else action(id,joined?[['leave','Absagen']]:[['request','Mitfahrt anfragen']])
   }
  }
 }
 if(token)call({type:'view'}).catch(login);else login()
}
