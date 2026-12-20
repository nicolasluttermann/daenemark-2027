import {demoMatches,selectGames,playerRows,compareRows,summary,breakdown,combinations,teamRows,combinationsTable,sum} from './aram.mjs?v=84'

const fmt=(x,d=0)=>x==null?'–':x.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d})
const pct=x=>x==null?'–':fmt(x,1)+' %'
const time=s=>s==null?'–':Math.floor(Math.round(s)/60)+':'+String(Math.round(s)%60).padStart(2,'0')
const hours=s=>fmt(s/3600,1)+' h'
const dateFmt=new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})
const hourFmt=new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',hour:'2-digit',hourCycle:'h23'})
const when=t=>dateFmt.format(t)
const timeGroup=r=>{
  const h=Number(hourFmt.format(r.time))
  return h<6?'00–06 Uhr':h<12?'06–12 Uhr':h<18?'12–18 Uhr':'18–24 Uhr'
}
const num1=x=>fmt(x,1)
const num2=x=>fmt(x,2)
const metrics=[
  ['Ergebnis',[
    ['n','Spiele'],['w','Siege'],['l','Niederlagen',fmt,-1],['wr','Winrate',pct],
    ['champs','Champions'],['augCount','Augmente'],['seconds','Spielzeit',hours,0],['length','Ø Dauer',time,0],
    ['best','Längste Siegesserie'],['worst','Längste Verlustserie',fmt,-1],['perfect','Ohne Tod']
  ]],
  ['Teamfights',[
    ['kda','KDA',num2],['kAvg','Kills / Spiel',num1],['dAvg','Tode / Spiel',num1,-1],
    ['aAvg','Assists / Spiel',num1],['kp','Killbeteiligung',pct],['share','Schadensanteil',pct],
    ['dpm','Schaden / Min.'],['tank','Erlitten / Min.',fmt,0],['heal','Heilung / Min.'],
    ['shield','Schilde / Min.'],['cc','CC-Sekunden / Spiel',num1],['snow','Schneeballtreffer / Spiel',num1]
  ]],
  ['Ressourcen und Rekorde',[
    ['gold','Gold / Min.'],['cs','CS / Min.',num1],['tower','Turmschaden / Spiel'],
    ['damage','Schaden gesamt'],['k','Kills'],['d','Tode',fmt,-1],['a','Assists'],
    ['triple','Spiele mit Triplekill oder mehr'],['quadra','Spiele mit Quadrakill oder mehr'],['penta','Spiele mit Pentakill']
  ]]
]
const metricMap=new Map(metrics.flatMap(([,items])=>items.map(([k,t,f=fmt])=>[k,{t,f}])))
const tabs=[['overview','Übersicht'],['profile','Spieler'],['compare','Vergleich'],['group','Teamplay']]
const sortKeys=['wr','n','w','kda','champs','kp','dpm','heal','cc','snow','penta','gold','best']
const card=(title,body,extra='')=>`<section class="ar-card ${extra}"><h2>${title}</h2>${body}</section>`
const empty='<p class="ar-muted">Keine passenden Spiele in diesem Zeitraum.</p>'
function groupButtons(key,options,active,label){
  return `<div class="ar-seg ar-${key}" role="group" aria-label="${label}">${options.map(([value,text])=>`<button type="button" data-choice="${key}" value="${value}" aria-pressed="${value===active}">${text}</button>`).join('')}</div>`
}
const kpis=items=>`<dl class="ar-kpis">${items.map(([k,v,sub])=>`<div><dt>${k}</dt><dd>${v}</dd>${sub?`<small>${sub}</small>`:''}</div>`).join('')}</dl>`
function form(rows){
  const last=rows.slice(-10)
  return `<span class="ar-form" aria-label="Letzte ${last.length} Spiele, ältestes zuerst">${last.map(p=>`<i class="${p.won?'win':'loss'}" title="${when(p.time)} · ${p.champ} · ${p.k}/${p.d}/${p.a}">${p.won?'S':'N'}</i>`).join('')}</span>`
}
const wrTag=x=>`<span class="ar-rate ${x>=50?'win':'loss'}">${pct(x)}</span>`
const hint=`<details class="ar-hint"><summary>So liest du die Zahlen</summary>
  <p>Alle Partien und Augmente sind simuliert. Der Zeitraum grenzt nach Spielbeginn ein. ARAM zählt nicht zum Challenge-Score.</p>
  <p>KDA = (Kills + Assists) ÷ Tode, bei null Toden durch eins. Killbeteiligung und Schadensanteil beziehen sich auf die Teamsumme. Minutenwerte berücksichtigen die gesamte Spielzeit.</p>
  <p>Die Form zeigt bis zu zehn Spiele, das neueste rechts. S steht für Sieg, N für Niederlage. Kombinationen zeigen gemeinsame Spiele und Siege. Wenige Partien sind wenig aussagekräftig.</p></details>`

// Der Prototyp arbeitet ausschließlich mit lokalen Beispielen. Auswahl bleibt beim Wechsel im Menü erhalten.
export function renderChaos(v,ctx){
  const {names,esc,ava,champName,champIcon,me,limits,state}=ctx
  const samples=demoMatches(names,limits.start,limits.end)
  // Nur im Admin-Entwurf: dieselben Konten wie unter Rangliste. Keine Kontodaten an die Simulation.
  const accounts=ctx.accounts||[]
  const linked=accounts.filter(x=>x.main).length
  const accountPanel=()=>`<details class="ar-accounts ar-card"${state.showAccounts?' open':''}>
    <summary>Riot-Accounts <small>${linked} von ${accounts.length} Hauptaccounts hinterlegt</small></summary>
    <p>Die Zuordnung kommt aus der Rangliste. Riot liefert über die Match-API keine Chaos-Partien. Alle Spielwerte hier sind Beispiele.</p>
    <div>${accounts.map(({name,main,alts})=>`<button type="button" class="ar-account" data-ar-account="${esc(name)}">
      ${ava(name,'ava sm')}<span><b>${esc(name)}</b><small>${main?esc(main):'Riot-ID ergänzen'}</small>
      ${alts.length?`<small>Weitere · ${alts.map(esc).join(' · ')}</small>`:''}</span>
      <span class="${main?'win':'ar-pending'}">${main?'Bearbeiten':'Ergänzen'}</span>
    </button>`).join('')}</div>
  </details>`
  if(!state.tab)Object.assign(state,{tab:'overview',scope:'challenge',a:me,b:names.find(n=>n!==me),mode:'all',sort:'wr',focus:'all'})
  if(!names.includes(state.a))state.a=names[0]
  if(!names.includes(state.b)||state.b===state.a)state.b=names.find(n=>n!==state.a)
  const nameBtn=(n,small=false)=>`<button class="ar-name" type="button" data-player="${esc(n)}">${small?'':ava(n,'ava sm')}<b>${esc(n)}</b></button>`
  const champ=c=>`<span class="ar-champ">${champIcon(c,'ci xs')}${esc(champName(c))}</span>`
  const choose=(key,label,list)=>`<label class="ar-select"><span>${label}</span><select data-filter="${key}">${list.map(([val,txt])=>`<option value="${esc(val)}"${state[key]===val?' selected':''}>${esc(txt)}</option>`).join('')}</select></label>`
  const choosePlayer=(key,label)=>choose(key,label,names.map(n=>[n,n]))
  function ranks(list,label=x=>esc(x.key),max=5){
    if(!list.length)return empty
    const render=x=>`<li><span>${label(x)}</span><small>${x.w} S · ${x.n-x.w} N</small>${wrTag(x.wr)}</li>`
    return `<ol class="ar-ranks">${list.slice(0,max).map(render).join('')}</ol>`+
      (list.length>max?`<details><summary>Weitere ${list.length-max} anzeigen</summary><ol class="ar-ranks">${list.slice(max).map(render).join('')}</ol></details>`:'')
  }
  function records(rows){
    if(!rows.length)return empty
    return `<ul class="ar-records">${[
      ['k','Kills'],['a','Assists'],['damage','Championschaden'],['taken','Schaden eingesteckt'],
      ['heal','Verbündete geheilt'],['shield','Schilde'],['tower','Turmschaden'],['snow','Schneeballtreffer']
    ].map(([key,title])=>{
      const r=rows.reduce((best,p)=>p[key]>best[key]?p:best)
      return `<li><small>${title}</small><strong>${fmt(r[key])}</strong>${nameBtn(r.name,true)}<span>${champ(r.champ)}</span></li>`
    }).join('')}</ul>`
  }
  function overview(matches,players){
    const all=players.flatMap(p=>p.rows),sumTeam=teamRows(matches)
    const board=players.slice().sort((a,b)=>b[state.sort]-a[state.sort]||b.n-a.n||a.name.localeCompare(b.name,'de'))
    const played=board.filter(p=>p.n)
    if(!played.length)return empty
    const f=metricMap.get(state.sort).f
    const cols=[state.sort,...['n','wr','kda','dpm','champs'].filter(k=>k!==state.sort)].slice(0,5)
    const featured=played.filter(x=>x[state.sort]===played[0][state.sort])
    const wins=sum(sumTeam,'won')
    return kpis([
      ['Spiele',fmt(matches.length),hours(sum(matches,'duration'))+' auf der Brücke'],
      ['Winrate',pct(100*wins/sumTeam.length),wins+' von '+sumTeam.length+' Teams'],
      ['Champions',new Set(all.map(r=>r.champ)).size,played.length+' Spieler'],
      ['Pentakill-Spiele',new Set(all.filter(r=>r.multi===5).map(r=>r.id)).size,fmt(sum(all,'k'))+' Kills']
    ])+`<section class="ar-card ar-board">
      <div class="ar-toolbar"><div><h2>Rangliste</h2><p class="ar-muted">${featured.length>1?featured.length+' Spieler gleichauf':esc(featured[0].name)+' führt'} · ${f(played[0][state.sort])}</p></div>
      ${choose('sort','Sortieren nach',sortKeys.map(k=>[k,metricMap.get(k).t]))}</div>
      <div class="ar-line ar-label"><span>#</span><span>Spieler</span>${cols.map(k=>`<span>${metricMap.get(k).t}</span>`).join('')}<span>Form</span></div>
      ${played.map(p=>{
        const rank=played.findIndex(x=>x[state.sort]===p[state.sort])+1
        return `<button type="button" class="ar-line ar-row${p.name===me?' self':''}" data-player="${esc(p.name)}">
        <span class="ar-position p${rank}">${rank}</span><span class="ar-person">${ava(p.name,'ava')}<b>${esc(p.name)}</b></span>
        ${cols.map(k=>`<span class="ar-stat" aria-label="${metricMap.get(k).t}">${metricMap.get(k).f(p[k])}</span>`).join('')}${form(p.rows)}</button>`
      }).join('')}</section>
      ${card('Rekorde in einer Partie',records(all))}
      <div class="ar-grid">
        ${card('Meistgespielte Champions',ranks(breakdown(all,r=>[r.champ]),x=>champ(x.key)))}
        ${card('Häufigste Augmente',ranks(breakdown(all,r=>r.aug)))}
      </div>`
  }
  function history(rows){
    if(!rows.length)return empty
    const match=p=>`<details class="ar-match"><summary><span class="${p.won?'win':'loss'}">${p.won?'Sieg':'Niederlage'}</span>${champ(p.champ)}<b>${p.k}/${p.d}/${p.a}</b><small>${when(p.time)} · ${time(p.duration)}</small></summary>
        <p>${p.aug.map(a=>`<span class="ar-gem">${esc(a)}</span>`).join(' ')}</p>
        <p>${fmt(p.damage)} Schaden · ${pct(p.teamKills?100*(p.k+p.a)/p.teamKills:null)} Killbeteiligung · ${fmt(p.gold)} Gold · ${p.cs} CS · ${p.cc} s CC · ${p.snow} Schneeballtreffer</p>
        ${p.mates.length?`<p>Mit ${p.mates.map(n=>nameBtn(n,true)).join(' · ')}</p>`:''}
        ${p.rivals.length?`<p>Gegen ${p.rivals.map(n=>nameBtn(n,true)).join(' · ')}</p>`:''}</details>`
    const reversed=rows.slice().reverse()
    return reversed.slice(0,8).map(match).join('')+(rows.length>8?`<details><summary>Ältere Partien (${rows.length-8})</summary>${reversed.slice(8).map(match).join('')}</details>`:'')
  }
  function profile(all){
    const rows=state.focus==='all'?all:all.filter(r=>r.champ===state.focus)
    const s=summary(rows)
    const champs=[...new Set(all.map(r=>r.champ))].sort()
    const top=`<div class="ar-tools">${choosePlayer('a','Spieler') }${choose('focus','Champion',[['all','Alle Champions'],...champs.map(c=>[c,champName(c)])])}
      <button type="button" class="ar-action" data-choice="tab" value="compare">Vergleichen ↗</button></div>`
    if(!s.n)return top+empty
    const side=rows.map(r=>({...r,block:r.duration<900?'Unter 15 Min.':r.duration<1200?'15–20 Min.':'Ab 20 Min.'}))
    return top+`<section class="ar-card ar-profile"><div class="ar-identity">${ava(state.a,'ava lg')}<div><h2>${esc(state.a)}</h2>
      <p>${s.n} Spiele · ${s.w} Siege · ${s.l} Niederlagen · ${hours(s.seconds)}</p></div><div>${form(rows)}<small>${s.hot||s.cold} ${s.hot?'Sieg'+(s.hot>1?'e':''):'Niederlage'+(s.cold>1?'n':'')} in Folge</small></div></div>
      ${kpis([['Winrate',pct(s.wr),s.champs+' Champions'],['KDA',num2(s.kda),[s.kAvg,s.dAvg,s.aAvg].map(num1).join(' / ')],['Schaden / Min.',fmt(s.dpm),pct(s.share)+' vom Team'],['Killbeteiligung',pct(s.kp),s.k+' Kills · '+s.a+' Assists']])}</section>
      <div class="ar-grid">
        ${card('Champions',ranks(breakdown(rows,r=>[r.champ]),x=>champ(x.key)))}
        ${card('Augmente',ranks(breakdown(rows,r=>r.aug)))}
        ${card('Augment-Paare',ranks(breakdown(rows,r=>combinations(r.aug.slice().sort(),2).map(pair=>pair.join(' + ')))))}
        ${card('Mitspieler',ranks(breakdown(rows,r=>r.mates),x=>nameBtn(x.key)))}
      </div>
      ${card('Alle Werte',`<div class="ar-values">${metrics.map(([title,items])=>`<div><h3>${title}</h3><dl>${items.map(([k,t,f=fmt])=>`<div><dt>${t}</dt><dd>${f(s[k])}</dd></div>`).join('')}</dl></div>`).join('')}</div>`)}
      <div class="ar-grid">${card('Nach Uhrzeit',ranks(breakdown(rows,r=>[timeGroup(r)])))}
      ${card('Nach Spieldauer',ranks(breakdown(side,r=>[r.block])))}</div>
      ${card('Spielverlauf',history(rows))}`
  }

  function compare(matches){
    const first=state.a,second=state.b
    const [left,right]=compareRows(matches,first,second,state.mode)
    const a=summary(left),b=summary(right)
    const common=compareRows(matches,first,second,'with')[0]
    const duels=compareRows(matches,first,second,'against')[0]
    const filters=`<div class="ar-compare-tools">${choosePlayer('a','Spieler 1')}
      <button class="ar-swap" type="button" aria-label="Spieler tauschen" data-swap>⇄</button>${choosePlayer('b','Spieler 2')}</div>
      ${groupButtons('mode',[['all','Alle Spiele'],['with','Im Team · '+common.length],['against','Gegeneinander · '+duels.length]],state.mode,'Vergleich filtern')}`
    if(!a.n||!b.n)return filters+empty
    const face=(n,s,rows)=>`<div>${ava(n,'ava lg')}${nameBtn(n,true)}<strong>${pct(s.wr)}</strong><small>${s.w} Siege · ${s.l} Niederlagen</small>${form(rows)}</div>`
    const both=(label,text)=>`<div><small>${label}</small><b>${text}</b></div>`
    const score=summary(duels)
    const stat=([key,label,f=fmt,direction=1])=>{
      const av=a[key],bv=b[key], diff=(av-bv)*direction, show=direction&&f(av)!==f(bv)
      const width=av+bv?100*av/(av+bv):50
      return `<div class="ar-dual"><b class="${show&&diff>0?'ar-better':''}">${f(av)}</b><span>${label}</span><b class="${show&&diff<0?'ar-better':''}">${f(bv)}</b>
        <div aria-hidden="true" style="--pct:${width}%"></div></div>`
    }
    const commonChamps=breakdown(left,r=>[r.champ]).filter(x=>right.some(r=>r.champ===x.key))
    return filters+`<section class="ar-card ar-vs">${face(first,a,left)}
       <div class="ar-joint">${both('Zusammen',common.length?fmt(sum(common,'won'))+' / '+common.length+' gewonnen':'–')}
       ${both('Direkte Duelle',score.n?score.w+' : '+score.l:'–')}</div>${face(second,b,right)}</section>
       <section class="ar-card ar-matchup"><div class="ar-sticky"><b>${esc(first)}</b><small>${state.mode==='with'?'Im Team':state.mode==='against'?'Gegeneinander':'Alle Spiele'}</small><b>${esc(second)}</b></div>
        ${metrics.map(([title,items])=>`<h3>${title}</h3>${items.map(stat).join('')}`).join('')}</section>
       <div class="ar-grid">${[[first,left],[second,right]].map(([n,rows])=>card(esc(n)+' · Champions',ranks(breakdown(rows,r=>[r.champ]),x=>champ(x.key)))+card(esc(n)+' · Augmente',ranks(breakdown(rows,r=>r.aug)))).join('')}</div>
       ${commonChamps.length?card('Gleiche Champions',`<p class="ar-muted">Winrate von ${esc(first)} und ${esc(second)} · Spiele in Klammern</p>${commonChamps.map(x=>{
         const other=summary(right.filter(r=>r.champ===x.key))
         return `<div class="ar-common"><span>${pct(x.wr)} (${x.n})</span>${champ(x.key)}<span>${pct(other.wr)} (${other.n})</span></div>`
       }).join('')}`):''}
       ${state.mode==='all'?'':card('Gemeinsame Partien aus Sicht von '+esc(first),history(left))}`
  }
  function teamplay(matches,players){
    const teams=teamRows(matches), pairs=combinationsTable(teams,'names',2)
    const byWr=(a,b)=>b.wr-a.wr||b.n-a.n
    const eligible=pairs.filter(p=>p.n>=3)
    const linkPair=x=>`<button type="button" class="ar-pair" data-duo="${esc(JSON.stringify(x.group))}">${esc(x.group.join(' + '))} ↗</button>`
    const pairsView=(title,list)=>card(title,ranks(list.slice(0,5),linkPair))
    const trios=combinationsTable(teams,'names',3).filter(p=>p.n>=2).sort(byWr)
    const combos=combinationsTable(teams,'champs',2)
    const table=new Map(pairs.map(x=>[JSON.stringify(x.group),x]))
    const roster=players.filter(x=>x.n).map(x=>x.name)
    const matrix=`<p class="ar-muted">Siege / Spiele im selben Team · Feld für den Vergleich auswählen</p>
    <div class="ar-scroll" tabindex="0" role="region" aria-label="Gemeinsame Spiele"><table class="ar-matrix"><thead><tr><th>Spieler</th>${roster.map(n=>`<th scope="col">${esc(n)}</th>`).join('')}</tr></thead><tbody>
    ${roster.map(n=>`<tr><th scope="row">${nameBtn(n,true)}</th>${roster.map(m=>{
      const data=table.get(JSON.stringify([n,m].sort()))
      return `<td>${data?`<button data-duo="${esc(JSON.stringify([n,m]))}" aria-label="${esc(n)} und ${esc(m)}, ${data.w} Siege in ${data.n} Spielen" style="--shade:${data.wr>=50?'76,221,192':'255,118,150'};--fade:${.10+Math.abs(data.wr-50)/170}">${data.w}/${data.n}</button>`:'–'}</td>`
    }).join('')}</tr>`).join('')}</tbody></table></div>`
    return `<div class="ar-grid">
      ${pairsView('Beste Duos · ab 3 Spielen',eligible.slice().sort(byWr))}
      ${pairsView('Schwächste Duos · ab 3 Spielen',eligible.slice().sort((a,b)=>a.wr-b.wr||b.n-a.n))}
      ${card('Beste Trios · ab 2 Spielen',ranks(trios.slice(0,5),x=>esc(x.group.join(' + '))))}
      ${card('Häufigste Champion-Duos',ranks(combos.slice(0,5),x=>x.group.map(c=>esc(champName(c))).join(' + ')))}
      ${card('Gruppengröße',ranks(breakdown(teams,t=>[t.names.length]).sort((a,b)=>a.key-b.key),x=>x.key===1?'Allein':x.key+' aus der Gruppe'))}
      ${card('Spielbeginn',ranks(breakdown(teams,t=>[timeGroup(t)]).sort((a,b)=>a.key.localeCompare(b.key))))}
    </div>${card('Wer mit wem',matrix)}`
  }
  v.innerHTML='<div class="ar" id="chaos"></div>'
  const host=v.querySelector('#chaos')
  function paint(){
    const matches=selectGames(samples,state.scope,limits)
    const players=names.map(name=>{
      const rows=playerRows(matches,name)
      return {name,rows,...summary(rows)}
    })
    const period=state.scope==='lan'?[limits.start,limits.end]:[limits.from,limits.until]
    const content=()=>({
      overview:()=>overview(matches,players),profile:()=>profile(players.find(x=>x.name===state.a).rows),
      compare:()=>compare(matches),group:()=>teamplay(matches,players)
    })[state.tab]()
    host.innerHTML=`<header class="ar-hero"><div><span class="ar-badge">Admin-Entwurf · Beispieldaten</span>
      <h1>ARAM <em>Chaos</em></h1><p>ARAM Mayhem · ${when(period[0])} – ${when(period[1])} Uhr</p></div>
      ${groupButtons('scope',[['challenge','Challenge-Zeitraum'],['lan','LAN-Woche']],state.scope,'Zeitraum')}</header>
      ${accounts.length?accountPanel():''}
      ${groupButtons('tab',tabs,state.tab,'ARAM-Statistiken')}
      <div class="ar-body" aria-live="polite">${matches.length?content():empty}</div>${hint}`
  }
  host.addEventListener('toggle',event=>{
    if(event.target.matches('.ar-accounts') && host.contains(event.target))state.showAccounts=event.target.open
  },true)
  const jump=()=>{
    host.querySelector('.ar-tab').scrollIntoView({block:'start'})
    host.querySelector('.ar-tab [aria-pressed=true]').focus({preventScroll:true})
  }
  function setName(key,val){
    const other=key==='a'?'b':'a'
    if(state[other]===val)state[other]=state[key]
    state[key]=val
    state.focus='all'
  }
  host.onclick=e=>{
    const button=e.target.closest('button')
    if(!button)return
    const data=button.dataset
    const active=document.activeElement===button
    if(data.arAccount)return ctx.editAccount(data.arAccount)
    if(data.player){
      setName('a',data.player)
      state.tab='profile';state.mode='all'
    }else if(data.duo){
      ;[state.a,state.b]=JSON.parse(data.duo)
      state.tab='compare';state.mode='with';state.focus='all'
    }else if('swap' in data){
      ;[state.a,state.b]=[state.b,state.a]
      state.focus='all'
    }else if(data.choice){
      if(data.choice==='scope')state.focus='all'
      if(data.choice==='tab'&&button.value==='compare'&&state.tab==='profile')state.mode='all'
      state[data.choice]=button.value
    }else return
    paint()
    if(data.player||data.duo||button.classList.contains('ar-action'))jump()
    else if(active)host.querySelector('swap' in data?'[data-swap]':'.ar-'+data.choice+' [aria-pressed=true]')?.focus({preventScroll:true})
  }
  host.onchange=e=>{
    const key=e.target.dataset.filter
    if(!key)return
    if(key==='a'||key==='b')setName(key,e.target.value)
    else state[key]=e.target.value
    paint()
    host.querySelector('[data-filter='+key+']')?.focus({preventScroll:true})
  }
  paint()
}
