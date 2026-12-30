import {rentTotals,setRentPlan,dueLabel,calculate,cents,emptyLedger,excelSheets,labels,statement} from './house-math.mjs?v=96'
import {ledgerID,readLedger,saveLedger} from './house-store.mjs?v=96'
import {workbook} from './house-xlsx.mjs?v=95'

const number=c=>c==null?'':(c/100).toFixed(2).replace('.',',')
const date=s=>s.split('-').reverse().join('.')
const button=(id,text,style='ghost')=>`<button type="button" class="btn ${style}" data-hk="${id}">${text}</button>`
const cashInput=(field,title,value,required=false)=>`<label>${title} (€)<input type="text" name="${field}" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="14" value="${number(value)}" ${required?'required':''}></label>`
const select=(field,title,options)=>`<label>${title}<select name="${field}">${options}</select></label>`
const tabsHtml=costs=>`<a href="#haus" ${costs?'':'aria-current="page"'}>Unser Haus</a><a href="#haus/kosten" ${costs?'aria-current="page"':''}>Hauskosten</a>`
// Die Anzeige darf nur berechnete Beträge und einfache Texte verwenden.
function readOverview(text){
  const r=JSON.parse(text)
  if(!r.ready||!Array.isArray(r.rows)||!Number.isInteger(r.base)||
     !Number.isInteger(r.count)||!r.rows.every(p=>typeof p.name==='string'&&Number.isInteger(p.nights)&&
        Object.entries(p).every(([k,v])=>k==='name'||typeof v==='boolean'||Number.isSafeInteger(v))))throw Error('Ungültige Übersicht')
  return r
}
const dismissed='[data-hk-dialog]'
const outline=(title,body)=>`<div class="hk-box"><h2>${title}</h2>${body}</div>`

export function mountHouse({view,costs,store,isAdmin,names,esc,ava,eur,openDlg,closeDlg,toast,today}){
  const admin=isAdmin(), info=[...view.childNodes]
  const nav=document.createElement('nav'),root=document.createElement('div')
  nav.className='hk-tabs'
  nav.setAttribute('aria-label','Haus')
  if(admin)nav.innerHTML=tabsHtml(costs)
  nav.hidden=!admin
  view.prepend(nav)
  root.id='houseLedger'
  root.className='hk'
  let active=true, doc, data, report, busy=false, filter='all', page='people'
  const alive=()=>active&&nav.isConnected&&admin===isAdmin()
  const editable=()=>alive()&&admin&&costs
  const getDialog=()=>document.querySelector('#dlgBody '+dismissed)
  function clearDialog(){
    const form=getDialog()
    if(form){closeDlg();form.remove()}
  }
  function display(show){
    nav.hidden=!show
    if(!show){report=null;nav.replaceChildren()}
    else if(!nav.childNodes.length)nav.innerHTML=tabsHtml(costs)
    if(show&&costs){
      if(!root.isConnected)view.replaceChildren(nav,root)
    }else if(root.isConnected){
      clearDialog()
      view.replaceChildren(nav,...info)
      root.replaceChildren()
    }
  }
  if(admin&&costs){
    display(true)
    root.innerHTML='<p role="status">Abrechnung wird geladen …</p>'
  }
  function fail(){
    if(!alive())return
    clearDialog()
    data=report=null
    if(!admin)return display(false)
    root.innerHTML=outline('Hauskosten','<p>Abrechnung nicht verfügbar. Bitte Verbindung prüfen und die Seite neu laden.</p>')
  }
  function receive(next){
    if(!alive())return
    if(doc!==undefined&&next?.rev===doc?.rev&&next?.ledger===doc?.ledger&&next?.overview===doc?.overview)return
    if(next?.rev<doc?.rev)return
    doc=next
    display(admin||!!doc?.overview)
    if(!costs||!root.isConnected)return
    if(!admin){
      clearDialog()
      try{report=readOverview(doc.overview);draw()}catch{display(false)}
      return
    }
    if(busy)return
    if(data){clearDialog();toast('Abrechnung wurde geändert. Der aktuelle Stand ist geladen.')}
    try{data=doc?readLedger(doc):emptyLedger(names());draw()}catch{fail()}
  }
  const stop=store.onDoc('meta',ledgerID,receive,fail)
  function refreshAfterConflict(){
    clearDialog()
    data=report=null
    const latest=doc
    doc=undefined
    busy=false
    receive(latest)
    toast('Stand wurde geändert. Bitte erneut prüfen.',true)
  }
  function dialog(title,content,submit,handler){
    const source=doc
    openDlg(`<form class="dlg-form hk-form" data-hk-dialog>
      <button class="x" type="button" data-dismiss aria-label="Schließen">×</button>
      <h2>${title}</h2>${content}<p role="alert"></p>
      <div class="dlg-actions"><button type="button" class="btn ghost" data-dismiss>${submit?'Abbrechen':'Schließen'}</button>
      ${submit?`<button type="submit" class="btn gold">${submit}</button>`:''}</div></form>`)
    const f=getDialog()
    const modal=f.closest('dialog')
    modal.scrollTop=0
    modal.addEventListener('close',()=>{if(!modal.open)f.remove()},{once:true})
    f.querySelectorAll('[data-dismiss]').forEach(b=>b.onclick=clearDialog)
    f.onsubmit=async ev=>{
      ev.preventDefault()
      if(!handler||busy||!editable()||!data)return
      const target=f.querySelector('button[type=submit]')
      const message=f.querySelector('[role=alert]')
      target.disabled=true
      busy=true
      try{
        if(doc!==source)throw Error('Stand geändert. Bitte neu öffnen.')
        const next=structuredClone(data)
        handler(next,new FormData(f))
        const nextReport=calculate(next)
        next.checked=nextReport.rows.filter(p=>p.done).map(p=>p.name)
        if(next.shared&&!nextReport.ready)throw Error('Bitte zuerst die Freigabe aufheben, bevor du Felder leerst.')
        const result=await saveLedger(store,source,next,editable)
        if(!editable())return
        if(doc!==source&&doc?.ledger!==result.ledger)return refreshAfterConflict()
        doc=result
        data=next
        if(getDialog()===f)clearDialog()
        draw()
        toast('Gespeichert')
      }catch(e){
        if(!editable())return
        if(doc!==source)return refreshAfterConflict()
        message.textContent=e.code?'Speichern fehlgeschlagen. Bitte Verbindung prüfen.':e.message
      }finally{busy=false;target.disabled=false}
    }
    return f
  }
  function rentPanel(){
    const plan=data.rentPlan
    if(!plan)return ''
    const {total,paid,open}=rentTotals(plan),day=today()
    return `<section class="hk-box hk-rent" aria-label="Mietraten">
      <div class="hk-row"><h2>Mietraten</h2>${button('rates','Raten bearbeiten')}</div>
      <div class="hk-rate-grid">
        <div class="hk-rate-summary">
          <small>Gesamtmiete</small><strong>${eur(total)}</strong>
          <progress aria-label="Bezahlter Anteil der Miete" value="${paid}" max="${total}"></progress>
          <small>${open?eur(open)+' offen':'Miete vollständig bezahlt'}</small>
        </div>
        ${plan.map((p,i)=>`<div class="hk-rate">
          <div class="hk-row"><small>${i+1}. Rate</small>
            <b class="${p.paidOn?'aqua':p.due<=day?'warn':'hk-due'}">${p.paidOn?'✓ Bezahlt':dueLabel(p.due,day)}</b></div>
          <strong>${eur(p.amount)}</strong>
          <span>${p.paidOn?'Abgebucht am '+date(p.paidOn):'Fällig bis '+date(p.due)}</span>
          ${p.paidOn?'':button('paid-'+i,'Als bezahlt markieren')}
        </div>`).join('')}
      </div>
      <p class="hk-sub">Beide Raten sind bereits im Budget berücksichtigt.</p>
    </section>`
  }
  function rates(){
    const plan=data.rentPlan||[{},{}]
    const f=dialog('Mietraten',`
      ${plan.map((p,i)=>`<fieldset class="hk-rate-form"><legend>${i+1}. Rate</legend>
        ${cashInput('rate'+i,'Betrag',p.amount,true)}
        <div class="hk-cols">
          <label>Fällig bis<input type="date" name="due${i}" value="${p.due||''}"></label>
          <label>Abgebucht am<input type="date" name="paidOn${i}" max="${today()}" value="${p.paidOn||''}"></label>
        </div></fieldset>`).join('')}
      <p class="hk-sub">Bei offenen Raten „Abgebucht am“ leer lassen. Die Summe beider Raten ersetzt die bisherige Miete.</p>
      <div class="hk-line hk-bold"><span>Gesamtmiete</span><b id="hkRateSum"></b></div>`,'Speichern',(d,values)=>{
      setRentPlan(d,plan.map((_,i)=>({amount:cents(values.get('rate'+i)),
        due:values.get('due'+i)||null,paidOn:values.get('paidOn'+i)||null})))
    })
    f.oninput=()=>{
      const out=f.querySelector('#hkRateSum')
      try{out.textContent=eur(cents(f.elements.rate0.value)+cents(f.elements.rate1.value))}
      catch{out.textContent='–'}
    }
    f.oninput()
  }
  function markPaid(i){
    const p=data.rentPlan[i]
    if(!p||p.paidOn)return
    const day=today()
    dialog((i+1)+'. Rate als bezahlt markieren',`
      ${line('Betrag',p.amount,true)}
      <label>Abgebucht am<input type="date" name="paidOn" required value="${day}" max="${day}"></label>
      <p class="hk-sub">Hier bestätigst du eine bereits erfolgte Abbuchung. Die Website löst keine Zahlung aus.</p>`,
      'Als bezahlt speichern',(d,values)=>{d.rentPlan[i].paidOn=values.get('paidOn')})
  }

  function settings(){
    const people=data.people.slice()
    for(const name of names())if(!people.some(p=>p.name===name))people.push({name,nights:null,extra:null})
    const f=dialog('Hauskosten & Nächte',`
      <div class="hk-cols">${data.rentPlan?`<label>Miete aus Raten (€)<input readonly value="${number(data.rent)}"></label>`:cashInput('rent','Miete',data.rent)}${cashInput('utilities','Nebenkosten',data.utilities)}</div>
      <p class="hk-sub">Leer bedeutet noch offen. Wenn nichts anfällt, trage 0 ein.</p>
      <label class="hk-split">Verteilung für Miete und Nebenkosten
        <output></output><input type="range" min="0" max="100" step="1" name="base" value="${data.base}"></label>
      <div class="hk-row"><strong>Aufenthalt</strong>${button('full','Alle 7 Nächte')}</div>
      <p class="hk-sub">0 Nächte schließt die Person von den Hauskosten aus.</p>
      <div class="hk-nights">${people.map((p,i)=>select('n'+i,esc(p.name),
        '<option value="">Offen</option>'+Array.from({length:8},(_,n)=>`<option value="${n}" ${n===p.nights?'selected':''}>${n}</option>`).join(''))).join('')}</div>
      <p class="hk-sub">Änderungen an den Kosten oder Nächten setzen die Prüfhäkchen zurück.</p>`,'Übernehmen',(d,values)=>{
        if(!d.rentPlan)d.rent=cents(values.get('rent'),true)
        d.utilities=cents(values.get('utilities'),true)
        d.base=Number(values.get('base'))
        d.people=people.map((p,i)=>({...p,nights:values.get('n'+i)===''?null:Number(values.get('n'+i))}))
        if(d.rent!==data.rent||d.utilities!==data.utilities||d.base!==data.base||JSON.stringify(d.people)!==JSON.stringify(data.people))d.checked=[]
      })
    const ratio=f.elements.base
    ratio.oninput=()=>{f.querySelector('output').textContent=ratio.value+' % gleich · '+(100-ratio.value)+' % nach Nächten'}
    ratio.oninput()
    f.querySelector('[data-hk=full]').onclick=()=>{for(const s of f.querySelectorAll('select'))s.value='7'}
  }
  function booking(kind,person='',amount=null,old=null){
    const shopping=kind==='shopping'
    const options=(shopping?'<option value="">Gemeinsamer Topf</option>':'<option value="" disabled>Person wählen</option>')+
      data.people.map(p=>`<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('')
    const f=dialog(labels[kind]+(old?' bearbeiten':''),`
      ${select('person',shopping?'Bezahlt von':kind==='refund'?'Zurück an':'Erhalten von',options)}
      ${shopping?'<p class="hk-sub">Nur den tatsächlichen Betrag eintragen. Private Auslagen werden der Person in voller Höhe gutgeschrieben.</p>':''}
      ${kind==='refund'?'<p class="hk-sub">Hier nur tatsächlich gezahlte Beträge buchen. Offene Auslagen werden zuerst erstattet.</p>':''}
      <div class="hk-cols">${cashInput('amount','Betrag',amount,true)}
      <label>Datum<input name="date" type="date" required value="${esc(old?.date||today())}"></label></div>
      <label>Notiz (optional)<input type="text" name="note" maxlength="180" value="${esc(old?.note)}"></label>
      ${old?button('remove','Buchung löschen','danger'):''}`,'Speichern',(d,values)=>{
        const entry={id:old?.id||crypto.randomUUID(),date:values.get('date'),amount:cents(values.get('amount')),
          note:values.get('note').trim(),person:values.get('person')||'',kind}
        if(!entry.amount)throw Error('Der Betrag muss größer als 0 sein.')
        if(old)d.entries[d.entries.findIndex(e=>e.id===old.id)]=entry
        else d.entries.push(entry)
        d.checked=d.checked.filter(n=>n!==entry.person&&n!==old?.person)
      })
    f.elements.person.required=!shopping
    f.elements.person.value=person
    if(old)f.querySelector('[data-hk=remove]').onclick=()=>dialog('Buchung löschen?',`<p>${labels[kind]} · ${esc(person||'Gemeinsamer Topf')} · ${eur(old.amount)} · ${date(old.date)}</p>`,'Löschen',d=>{
      d.entries=d.entries.filter(e=>e.id!==old.id)
      d.checked=d.checked.filter(n=>n!==person)
    })
  }
  function plan(i){
    const p=report.rows[i]
    dialog('Rückzahlung festlegen',`
      <div class="hk-row"><strong>${esc(p.name)}</strong><span>Restbudget ${eur(report.remaining)}</span></div>
      ${cashInput('extra','Aus dem Restbudget insgesamt',data.people[i].extra??(p.extraPaid||null))}
      <p class="hk-sub">Hier bestimmst du die gesamte Rückzahlung aus dem Restbudget. Schon ausgezahlte Teilbeträge zählen mit. Leer bedeutet keine weitere Planung.</p>
      ${line('Bisher aus dem Rest gezahlt',p.extraPaid)}
      ${line('Zusätzlich offene Auslagen',p.advanceDue)}
      <p class="hk-sub">Auslagen werden automatisch vorgemerkt. Diese Planung bucht noch keine Zahlung.</p>`,'Festlegen',(d,values)=>{
        d.people[i].extra=cents(values.get('extra'),true)
        d.checked=d.checked.filter(n=>n!==p.name)
      })
  }
  function share(){
    const on=!data.shared
    dialog(on?'Übersicht freigeben?':'Freigabe aufheben?',on?
      '<p>Alle angemeldeten Spieler sehen das Budget und die Beträge für jede Person, auch bei späteren Änderungen. Buchungsdetails und Notizen bleiben in der Admin-Ansicht. Gäste sehen keinen Reiter.</p>':
      '<p>Die Übersicht verschwindet für alle Spieler. Deine Buchungen bleiben erhalten.</p>',on?'Für Spieler freigeben':'Nur Admin',d=>{d.shared=on})
  }
  function mark(i){
    const p=report.rows[i]
    dialog(p.done?'Prüfung zurücknehmen?':'Abrechnung geprüft?',`<p>${esc(p.name)} · Hausanteil ${eur(p.share)} · Erstattet ${eur(p.refunded)}</p><p class="hk-sub">Das Häkchen ändert keine Beträge.</p>`,p.done?'Häkchen entfernen':'Abhaken',d=>{
      d.checked=p.done?d.checked.filter(n=>n!==p.name):[...d.checked,p.name]
    })
  }
  function copy(p){
    const text=statement(p,report,eur)
    const f=dialog('Einzelabrechnung',`<textarea readonly rows="10" aria-label="Abrechnung zum Kopieren">${esc(text)}</textarea>${button('copy','Text kopieren','gold')}`)
    f.querySelector('[data-hk=copy]').onclick=async ev=>{
      const b=ev.currentTarget
      try{await navigator.clipboard.writeText(text);b.textContent='Kopiert ✓'}
      catch{f.querySelector('textarea').select();b.textContent='Markiert · bitte kopieren'}
    }
  }
  function download(){
    const link=document.createElement('a')
    link.href=URL.createObjectURL(workbook(excelSheets(data)))
    link.download='Hauskosten-'+today()+'.xlsx'
    document.body.append(link);link.click();link.remove()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  }
  const line=(name,value,bold=false)=>`<div class="hk-line${bold?' hk-bold':''}"><span>${name}</span><b>${value==null?'Offen':eur(value)}</b></div>`
  function history(person){
    const entries=data.entries.map((e,i)=>({...e,i})).filter(e=>person===undefined||e.person===person).sort((a,b)=>b.date.localeCompare(a.date)||b.i-a.i)
    return entries.length?entries.map(e=>`<button type="button" class="hk-item" data-hk="edit-${e.i}">
      <span><strong>${labels[e.kind]} · ${esc(e.person||'Gemeinsamer Topf')}</strong>
      <small>${date(e.date)}${e.note?' · '+esc(e.note):''}</small></span><b>${eur(e.amount)} ›</b></button>`).join(''):'<p class="hk-sub hk-empty">Noch keine Buchungen.</p>'
  }
  function detail(i){
    const p=report.rows[i], ready=report.ready
    const f=dialog(esc(p.name),`
      <p class="hk-sub">${p.nights==null?'Aufenthalt offen':p.nights===1?'1 Nacht':p.nights+' Nächte'} · ${report.base} % gleich · ${100-report.base} % nach Nächten</p>
      ${line('Miete',report.assigned?p.rent:null)}${line('Nebenkosten',report.assigned?p.utilities:null)}
      ${line('Hausanteil',ready?p.share:null,true)}${line('Eingezahlt',p.paid)}
      ${ready?line(p.due?'Hausanteil offen':'Über dem Hausanteil',Math.abs(p.paid-p.share)):''}
      <p class="hk-sub">Der Einkauf geht vom gemeinsamen Budget ab.</p>
      ${line('Vorgestreckt',p.advanced)}${line('Aus dem Restbudget vorgesehen',p.planned)}
      ${line('Bereits zurückgezahlt',p.refunded)}
      ${line(p.over?'Über Plan ausgezahlt':'Noch zurück',p.over||p.outstanding,true)}
      ${admin?`<div class="hk-actions">
        ${button('plan','Rückzahlung festlegen')}
        ${button('pay','+ Einzahlung')}
        ${button('return','Rückzahlung buchen',p.outstanding?'gold':'ghost')}
        ${ready&&p.active?button('text','Einzelabrechnung kopieren'):''}
      </div><h3>Buchungen</h3>${history(p.name)}`:''}`)
    if(!admin)return
    f.onclick=ev=>{
      if(!editable()||busy)return
      const id=ev.target.closest('[data-hk]')?.dataset.hk
      if(id==='plan')plan(i)
      if(id==='pay')booking('payment',p.name,p.due&&ready?p.due:null)
      if(id==='return')booking('refund',p.name,p.outstanding||null)
      if(id==='text')copy(p)
      if(id?.startsWith('edit-'))edit(Number(id.slice(5)))
    }
  }
  function edit(i){
    const e=data.entries[i]
    booking(e.kind,e.person,e.amount,e)
  }
  function personRow(p,i){
    const r=report
    const canCheck=r.ready&&p.active&&!p.due&&!p.outstanding&&!p.over
    const status=p.over?'Über Plan '+eur(p.over):p.outstanding?'Zurück '+eur(p.outstanding):p.done?'✓ Geprüft':r.ready&&p.due?'Fehlt '+eur(p.due):!r.ready?'Vorläufig':!p.active?'Ohne Anteil':'Ausgeglichen'
    return `<div class="hk-person">
      <button type="button" class="hk-person-main" data-hk="person-${i}">
        <span class="hk-name">${ava(p.name,'ava sm')}<span><b>${esc(p.name)}</b><small>${p.nights===null?'Nächte offen':p.nights===1?'1 Nacht':p.nights+' Nächte'}</small></span></span>
        <span data-label="Hausanteil">${r.ready?eur(p.share):'–'}</span>
        <span data-label="Eingezahlt">${eur(p.paid)}</span>
        <span data-label="Vorgestreckt">${eur(p.advanced)}</span>
        <span data-label="Erstattet">${eur(p.refunded)}</span>
        <span class="hk-out ${p.over||p.due&&r.ready?'warn':p.outstanding?'aqua':''}">${status}${p.outstanding&&p.due&&r.ready?`<small>Fehlt ${eur(p.due)}</small>`:''}</span>
      </button>
      ${admin?`<button type="button" role="checkbox" class="hk-check" aria-checked="${p.done}" aria-label="${esc(p.name)} geprüft" title="${canCheck?'Prüfung ändern':'Erst alle offenen Beträge klären'}" data-hk="mark-${i}" ${canCheck?'':'disabled'}>${p.done?'✓':''}</button>`:''}
    </div>`
  }
  function peopleList(){
    const r=report
    const rows=r.rows.map((p,i)=>({p,i})).filter(({p})=>filter==='all'||(filter==='back'&&p.outstanding)||(filter==='due'&&r.ready&&p.due)||(filter==='todo'&&p.active&&!p.done))
    return `<div class="hk-row hk-filter">
      <small>${r.rows.filter(p=>p.done).length} / ${r.rows.filter(p=>p.active).length} geprüft · Name für Details wählen</small>
      <select aria-label="Personen filtern" id="hkFilter">
        ${[['all','Alle'],['back','Rückzahlung offen'],['due','Hausanteil offen'],['todo','Ungeprüft']].map(([id,t])=>`<option value="${id}" ${id===filter?'selected':''}>${t}</option>`).join('')}
      </select>
    </div>
    <div class="hk-head"><span>Person</span><span>Hausanteil</span><span>Eingezahlt</span><span>Vorgestreckt</span><span>Erstattet</span><span>Status</span></div>
    ${rows.map(({p,i})=>personRow(p,i)).join('')||'<p class="hk-sub hk-empty">Keine passenden Personen.</p>'}`
  }
  function draw(){
    if(!alive()||!root.isConnected)return
    if(admin)report=calculate(data)
    const r=report
    const stat=(title,value,cls='')=>`<div><small>${title}</small><strong class="${cls}">${value==null?'–':eur(value)}</strong></div>`
    const unresolved=r.rows.filter(p=>p.nights===null).length
    const ready=r.ready
    const pending=admin&&!ready?[data.rent==null?'Miete':'',data.utilities==null?'Nebenkosten':'',unresolved?unresolved+(unresolved===1?' Aufenthalt':' Aufenthalte'):!r.count?'mindestens eine Übernachtung':''].filter(Boolean).join(' · '):''
    root.innerHTML=`<header class="hk-row hk-title">
      <div><small class="hk-kicker">Dänemark 2027 · ${admin?(data.shared?'Mit Spielern geteilt':'Nur Admin'):'Spieleransicht'}</small><h1>Hauskosten</h1></div>
      ${admin?`<div class="hk-actions">${button('xlsx','Excel-Export')+button('share',data.shared?'Freigabe aufheben':'Freigeben')}</div>`:''}
    </header>
    <div class="hk-top">
      <section class="hk-box hk-rest">
        <small class="hk-kicker">${ready?'Restbudget':'Vorläufiges Restbudget'}</small>
        <strong class="${r.remaining<0?'warn':''}" id="hkRest">${eur(r.remaining)}</strong>
        <div class="hk-stats">
        ${stat('Nach Hauskosten',r.afterHouse)}
        ${stat('Einkauf gesamt',r.shopping)}
        ${stat('Noch zurück',r.back)}
        ${stat('Frei nach Planung',r.available,r.available<0?'warn':'aqua')}</div>
        ${r.available<0?`<p class="warn">Es fehlen ${eur(-r.available)} für Kosten und geplante Rückzahlungen.</p>`:''}
        ${admin?`<div class="hk-actions">${button('payment','+ Einzahlung','gold')+button('shopping','+ Einkauf')+button('refund','Rückzahlung buchen')}</div>`:''}
      </section>
      <section class="hk-box">
        <div class="hk-row"><h2>Gemeinsamer Topf</h2>${admin?button('setup','Kosten & Nächte',ready?'ghost':'gold'):''}</div>
        ${line('Einzahlungen',r.paid)}
        ${line('− Miete',admin?data.rent:r.rent)}
        ${admin&&!data.rentPlan?button('rates','Miete in zwei Raten'):''}
        ${line('− Nebenkosten',admin?data.utilities:r.utilities)}
        ${line('− Einkäufe',r.shopping)}
        ${line('− Aus dem Rest ausgezahlt',r.extraPaid)}
        ${line('Restbudget',r.remaining,true)}
        <p class="hk-sub">${r.base} % gleich · ${100-r.base} % nach Nächten · ${r.count} Personen</p>
      </section>
    </div>
    ${admin?rentPanel():''}
    ${pending?`<div class="hk-notice">Noch offen · ${esc(pending)}. Unter „Kosten & Nächte“ ergänzen. Leere Kosten zählen vorläufig als 0 €.</div>`:''}
    ${admin&&names().some(n=>!r.rows.some(p=>p.name===n))?'<div class="hk-notice">Neue Personen verfügbar. Bitte unter „Kosten & Nächte“ ergänzen.</div>':''}
    <details class="hk-info"><summary>So rechnet das Budget · ${eur(r.advanceDue)} offene Auslagen</summary>
      <p>Nur Miete und Nebenkosten werden auf Personen verteilt. Einkäufe reduzieren den gemeinsamen Rest einmal. Wer privat bezahlt hat, bekommt die volle Auslage gutgeschrieben. Rückzahlungen decken zuerst diese Auslage.</p>
      ${line('Nach Abzug aller Hauskosten und Einkäufe',r.cash)}
      ${line('− Offene Auslagen',r.advanceDue)}
      ${line('− Weitere geplante Rückzahlungen',r.back-r.advanceDue)}
      ${line('Frei nach Planung',r.available,true)}
      ${line('Noch ausstehende Hausanteile',ready?r.due:null)}
    </details>
    <section class="hk-box hk-list ${admin?'hk-admin':''}">
      <div class="hk-row">
        ${admin?`<div class="seg"><button type="button" class="${page==='people'?'on':''}" data-hk="people">Personen</button><button type="button" data-hk="bookings" class="${page==='bookings'?'on':''}">Buchungen (${data.entries.length})</button></div>`:'<h2>Personen</h2>'}
        ${ready?`<b>Hausanteile offen · ${eur(r.due)}</b>`:''}
      </div>
      ${admin&&page==='bookings'?history():peopleList()}
    </section>
    ${admin?'<p class="hk-sub">Die Freigabe steuert die Anzeige auf der Website. Mit technischem Zugriff auf die gemeinsame Datenbank sind auch private Buchungen lesbar.</p>':''}`
    const picker=root.querySelector('#hkFilter')
    if(picker)picker.onchange=()=>{filter=picker.value;draw();root.querySelector('#hkFilter').focus({preventScroll:true})}
  }
  root.onclick=ev=>{
    if(!alive()||busy||!report)return
    const action=ev.target.closest('[data-hk]')?.dataset.hk
    if(!action)return
    const [key,index]=action.split('-')
    if(key==='person')return detail(Number(index))
    if(!editable()||!data)return
    if(key==='rates')rates()
    if(key==='paid')markPaid(Number(index))
    if(key==='setup')settings()
    if(key==='share')share()
    if(key==='xlsx')download()
    if(key==='mark')mark(Number(index))
    if(key==='edit')edit(Number(index))
    if(Object.hasOwn(labels,key))booking(key)
    if(key==='people'||key==='bookings'){page=key;draw()}
  }
  return {
    keep:target=>alive()&&target===costs,
    destroy(){active=false;stop?.();clearDialog();root.replaceChildren();data=doc=report=null}
  }
}
