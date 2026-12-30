// Alle Beträge intern als ganze Cent, auch bei Teilzahlungen.
export const labels={payment:'Einzahlung',refund:'Rückzahlung',shopping:'Einkauf'}
export function cents(input,optional=false){
  const s=String(input??'').trim()
  if(!s && optional)return null
  if(!/^(?:\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)$/.test(s))
    throw Error('Bitte einen Eurobetrag mit höchstens zwei Nachkommastellen eingeben.')
  const [whole,fraction='']=s.replace(/\.(?=\d{3}(?:\.|,|$))/g,'').split(/[.,]/)
  const value=Number(whole)*100+Number(fraction.padEnd(2,'0'))
  if(!Number.isSafeInteger(value)||value>999999999)throw Error('Bitte den Betrag prüfen.')
  return value
}
export function emptyLedger(names){
  return {rent:null,utilities:null,base:50,people:[...new Set(names)].map(name=>({name,nights:null,extra:null})),entries:[],checked:[],shared:false}
}
// Der Ratenplan dokumentiert die Zahlung an den Vermieter. In das
// Budget und die Verteilung fließt ausschließlich die Gesamtmiete ein.
const realDay=s=>typeof s==='string' && /^\d{4}-\d\d-\d\d$/.test(s) &&
  Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s
export function rentTotals(plan){
  if(!Array.isArray(plan)||plan.length!==2||plan.some(p=>
    !Number.isSafeInteger(p?.amount)||p.amount<=0||
    (p.due!==null&&!realDay(p.due))||(p.paidOn!==null&&!realDay(p.paidOn))||
    !(p.paidOn||p.due)))
    throw Error('Bitte je Rate einen positiven Betrag und einen Zahlungs- oder Fälligkeitstag eintragen.')
  const total=plan.reduce((sum,p)=>sum+p.amount,0)
  if(total>999999999)throw Error('Bitte die Gesamtmiete prüfen.')
  const paid=plan.reduce((sum,p)=>sum+(p.paidOn?p.amount:0),0)
  return {total,paid,open:total-paid}
}
export function setRentPlan(data,plan){
  const {total}=rentTotals(plan)
  if(data.rent!==total)data.checked=[]
  data.rent=total
  data.rentPlan=plan
}
export function dueLabel(due,today){
  const days=(Date.parse(due)-Date.parse(today))/86400000
  if(days<0)return 'Überfällig'
  if(days===0)return 'Heute fällig'
  return days===1?'Morgen fällig':'Noch '+days+' Tage'
}


export function validate(data){
  if(data.rentPlan!=null && rentTotals(data.rentPlan).total!==data.rent)
    throw Error('Gesamtmiete und Raten stimmen nicht überein. Bitte die Raten prüfen.')
  const {rent,utilities,base,people,entries,checked,shared}=data
  const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max
  const names=new Set(people.map(p=>p.name))
  if(![rent,utilities].every(v=>v===null||valid(v,999999999))||!valid(base,100)||
      !people.length||names.size!==people.length||people.some(p=>typeof p.name!=='string'||!p.name||(p.extra!==null&&!valid(p.extra,999999999))||(p.nights!==null&&!valid(p.nights,7)))||
      typeof shared!=='boolean'||checked.some(n=>!names.has(n))||
      new Set(entries.map(e=>e.id)).size!==entries.length||
      entries.some(e=>typeof e.id!=='string'||!Object.hasOwn(labels,e.kind)||!valid(e.amount,999999999)||!e.amount||
        !(names.has(e.person)||(e.person===''&&e.kind==='shopping'))||
        typeof e.note!=='string'||e.note.length>180||!/^\d{4}-\d\d-\d\d$/.test(e.date)||
        !Number.isFinite(Date.parse(e.date))||new Date(e.date).toISOString().slice(0,10)!==e.date))
    throw Error('Bitte Beträge, Datum und Übernachtungen prüfen.')
  return data
}
const sum=xs=>xs.reduce((a,b)=>a+b,0)
// Größte Reste, bei Gleichstand stabile Reihenfolge. Keine verlorenen Cent.
function divide(amount,weights){
  const total=BigInt(sum(weights))
  if(!total||!amount)return weights.map(()=>0)
  const parts=weights.map(w=>BigInt(amount)*BigInt(w))
  const out=parts.map(p=>Number(p/total))
  const order=parts.map((p,i)=>({i,rest:Number(p%total)})).sort((a,b)=>b.rest-a.rest)
  for(let i=0,n=amount-sum(out);i<n;i++)out[order[i].i]++
  return out
}
export function calculate(data){
  validate(data)
  const {people,base,entries}=data
  const count=people.filter(p=>p.nights>0).length
  const nights=sum(people.map(p=>p.nights||0))
  const assigned=count>0&&people.every(p=>p.nights!==null)
  const ready=assigned&&data.rent!==null&&data.utilities!==null
  const rent=data.rent??0, utilities=data.utilities??0
  const shopping=sum(entries.filter(e=>e.kind==='shopping').map(e=>e.amount))
  const total=rent+utilities
  const weights=people.map(p=>assigned&&p.nights?base*nights+(100-base)*p.nights*count:0)
  // Erst den Endbetrag aufteilen, dann die Posten. So ist bei gleich
  // vielen Nächten die Endsumme höchstens einen Cent unterschiedlich.
  const share=divide(total,weights)
  const rents=divide(rent,share)

  const rows=people.map(({name,nights,extra},i)=>{
    const amount=k=>sum(entries.filter(e=>e.person===name&&e.kind===k).map(e=>e.amount))
    const paid=amount('payment'), advanced=amount('shopping'), refunded=amount('refund')
    // Auslagen immer zuerst erstatten. Freie Rückzahlungen können auch
    // direkt, ohne vorherige Planung, als bereits ausgezahlt gebucht werden.
    const extraPaid=Math.max(0,refunded-advanced)
    const advanceDue=Math.max(0,advanced-refunded)
    const planned=extra??extraPaid
    const outstanding=advanceDue+Math.max(0,planned-extraPaid)
    const over=Math.max(0,extraPaid-planned)
    const active=!!(nights||paid||advanced||refunded||planned)
    const due=assigned?Math.max(0,share[i]-paid):0
    return {name,nights,paid,advanced,refunded,extraPaid,advanceDue,planned,outstanding,over,due,
      rent:rents[i],utilities:share[i]-rents[i],share:share[i],active,
      done:ready&&active&&!outstanding&&!over&&!due&&data.checked.includes(name)}
  })
  const col=k=>sum(rows.map(r=>r[k]))
  const paid=col('paid'), refunded=col('refunded'), advanced=col('advanced')
  const afterHouse=paid-rent-utilities, afterShopping=afterHouse-shopping
  const advanceDue=col('advanceDue'), extraPaid=col('extraPaid')
  const remaining=afterShopping-extraPaid
  const cash=remaining+advanceDue
  const due=col('due'),back=col('outstanding')
  const available=cash-back
  return {assigned,ready,count,nights,rent,utilities,shopping,total,paid,advanced,refunded,
    afterHouse,afterShopping,advanceDue,extraPaid,remaining,cash,available,due,back,rows,base}
}
export function summary(data){
  const report=calculate(data)
  if(!report.ready)throw Error('Bitte zuerst Miete, Nebenkosten und alle Aufenthalte eintragen. 0 ist möglich.')
  return report
}
export function statement(row,report,eur){
  if(!report.ready||!row.active)throw Error('Noch keine fertige Einzelabrechnung.')
  return [
    `Dänemark 2027 · Hauskosten für ${row.name}`,
    `${row.nights} von 7 Nächten · ${report.base} % gleich, ${100-report.base} % nach Nächten`,
    `Miete ${eur(row.rent)} · Nebenkosten ${eur(row.utilities)}`,
    `Dein Hausanteil: ${eur(row.share)}`,
    `Eingezahlt: ${eur(row.paid)}`,
    'Der Einkauf geht vom gemeinsamen Budget ab.',
    `Für den Einkauf vorgestreckt: ${eur(row.advanced)}`,
    `Für dich aus dem Restbudget vorgesehen: ${eur(row.planned)}`,
    `Bereits zurück: ${eur(row.refunded)}`,
    row.due?`Vom Hausanteil fehlen noch ${eur(row.due)}.`:'Hausanteil bezahlt.',
    row.over?`Über die Planung hinaus erstattet: ${eur(row.over)}`:row.outstanding?`Du bekommst noch ${eur(row.outstanding)} zurück.`:'Aktuell ist keine weitere Rückzahlung vorgesehen.'
  ].join('\n')
}
export function excelSheets(data){
  const r=calculate(data)
  const {ready,assigned}=r
  return [
    {name:'Überblick',widths:[40,26],currency:[1],rows:[
      ['Dänemark 2027',ready?'Abrechnung':'Vorläufig'],
      ['Eingezahlt',r.paid],['Miete',data.rent??'Offen'],['Nebenkosten',data.utilities??'Offen'],
      ['Nach Hauskosten',r.afterHouse],['Einkauf gesamt',r.shopping],['Nach Einkauf',r.afterShopping],
      ['Davon privat vorgestreckt',r.advanced],['Bereits zurückgezahlt',r.refunded],
      ['Davon aus dem Restbudget',r.extraPaid],['Restbudget',r.remaining],
      ['Noch offene Auslagen',r.advanceDue],['Kassenstand inkl. offener Auslagen',r.cash],
      ['Noch zurückzuzahlen inkl. Auslagen',r.back],['Frei nach geplanten Rückzahlungen',r.available],
      ['Offene Hausanteile',ready?r.due:'Offen'],
      ['Verteilung',r.base+' % gleich'],['Nach Nächten',(100-r.base)+' %'],['Personen',String(r.count)],['Nächte gesamt',String(r.nights)]
    ]},
    {name:'Personen',widths:[22,12,16,19,16,17,19,18,22,18,18,19,16],currency:[2,3,4,5,6,7,8,9,10,11],rows:[
      ['Name','Nächte','Miete','Nebenkosten','Hausanteil','Eingezahlt','Hausanteil offen','Vorgestreckt','Aus Rest geplant','Erstattet','Noch zurück','Über Plan','Geprüft'],
      ...r.rows.map(p=>[p.name,p.nights??'Offen',...[p.rent,p.utilities,p.share].map(v=>assigned?v:''),
        p.paid,ready?p.due:'',p.advanced,p.planned,p.refunded,p.outstanding,p.over,p.done?'Ja':''])
    ]},
    {name:'Buchungen',widths:[18,20,25,18,62],currency:[3],rows:[
      ['Datum','Buchung','Person','Betrag','Notiz'],
      ...data.entries.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(e=>[e.date,labels[e.kind],e.person||'Gemeinsamer Topf',e.amount,e.note])
    ]},
    ...(data.rentPlan?[{name:'Mietraten',widths:[15,19,19,19,18],currency:[1],rows:[
      ['Rate','Betrag','Fällig bis','Abgebucht am','Status'],
      ...data.rentPlan.map((p,i)=>[i+1,p.amount,p.due||'',p.paidOn||'',p.paidOn?'Bezahlt':'Offen']),
      ['Gesamt',data.rent,'','',''],['Bezahlt',rentTotals(data.rentPlan).paid,'','',''],['Offen',rentTotals(data.rentPlan).open,'','','']
    ]}]:[])
  ]
}
