import test from 'node:test'
import assert from 'node:assert/strict'
import {calculate,cents,emptyLedger,summary,statement,excelSheets} from '../../lan/house-math.mjs'
import {workbook} from '../../lan/house-xlsx.mjs'
const make=(nights=[7,7],rent=40000,utilities=0,base=50)=>{
  const d=emptyLedger(nights.map((_,i)=>'Test'+i))
  d.people.forEach((p,i)=>{p.nights=nights[i]})
  return Object.assign(d,{rent,utilities,base})
}
function add(d,kind,amount,index=null){
  d.entries.push({id:String(d.entries.length),kind,amount,person:index===null?'':d.people[index].name,date:'2027-04-04',note:''})
}
test('Haus · Euro ohne Gleitkommafehler und ohne stilles Runden',()=>{
  for (const [s,v] of [['1.234,56',123456],['23.40',2340],['0,5',50],['0',0],[' 2,01 ',201],['1.000.000',100000000]])
    assert.equal(cents(s),v)
  assert.equal(cents('',true),null)
  for(const s of ['-2','1e2','','3,567','3,','00.1.1','1000000000','Infinity'])assert.throws(()=>cents(s))
})
test('Haus · offene Daten, null Nächte und bewusste Nullbeträge',()=>{
  const d=emptyLedger(['A','B'])
  assert.equal(calculate(d).ready,false)
  assert.throws(()=>summary(d))
  d.rent=15000;d.utilities=0
  d.people[0].nights=7
  assert.equal(calculate(d).assigned,false)
  d.people[1].nights=0
  assert.deepEqual(summary(d).rows.map(p=>p.share),[15000,0])
  d.people[0].nights=0
  assert.throws(()=>summary(d))
  d.people[0].nights=8
  assert.throws(()=>calculate(d))
})
test('Haus · feste und variable Anteile, getrennte Posten, An- und Abreise',()=>{
  const d=make([7,3,0],80000,10000)
  add(d,'shopping',10000)
  for(const [base,shares] of [[50,[54000,36000,0]],[100,[45000,45000,0]],[0,[63000,27000,0]],[30,[57600,32400,0]]]){
    d.base=base
    const {rows}=summary(d)
    assert.deepEqual(rows.map(p=>p.share),shares)
    assert.deepEqual(rows.map(p=>p.utilities),shares.map(n=>n/9))
    assert.ok(rows.every(p=>!('shopping' in p)))
  }
})
test('Haus · von 600 € bleiben 400 €, keine automatische Verteilung des Rests',()=>{
  const d=make()
  add(d,'payment',50000,0);add(d,'payment',50000,1);add(d,'shopping',20000)
  const r=summary(d)
  assert.deepEqual([r.afterHouse,r.afterShopping,r.remaining,r.back,r.due],[60000,40000,40000,0,0])
  assert.deepEqual(r.rows.map(p=>p.share),[20000,20000])
  d.entries[2].person=d.people[0].name
  const p=summary(d)
  assert.deepEqual([p.afterShopping,p.remaining,p.advanced,p.back,p.cash,p.available],[40000,40000,20000,20000,60000,40000])
  assert.deepEqual(p.rows.map(x=>x.outstanding),[20000,0])
  add(d,'refund',20000,0)
  assert.deepEqual(summary(d).rows.map(x=>x.outstanding),[0,0])
  assert.equal(summary(d).remaining,40000)
})
test('Haus · Teilbeträge, freie Erstattungen, Überzahlung und Abschluss',()=>{
  const d=make([7,7],40000,4000)
  add(d,'payment',25000,0);add(d,'payment',5000,0);add(d,'shopping',10000)
  d.people[0].extra=3000
  add(d,'refund',1200,0)
  assert.equal(summary(d).rows[0].outstanding,1800)
  add(d,'refund',1800,0)
  d.checked=['Test0','Test1']
  let r=summary(d)
  assert.deepEqual(r.rows.map(p=>p.done),[true,false])
  assert.equal(r.due,22000)
  assert.match(statement(r.rows[1],r,String),/fehlen noch 22000/)
  add(d,'refund',1,0)
  r=summary(d)
  assert.equal(r.rows[0].done,false)
  assert.equal(r.rows[0].over,1)
  assert.equal(r.remaining,-27001)
})
test('Haus · Auslagen und weitere geplante Rückzahlungen auch in Teilbeträgen',()=>{
  const d=make()
  add(d,'payment',75000,0);add(d,'payment',25000,1)
  add(d,'shopping',20000,1)
  d.people[1].extra=12500
  assert.equal(summary(d).available,27500)
  for(const part of [5000,18000,9500]){
    add(d,'refund',part,1)
    const r=summary(d)
    assert.equal(r.available,27500)
    assert.equal(r.cash-r.back,27500)
  }
  assert.equal(summary(d).back,0)
  add(d,'refund',2500,0)
  const r=summary(d)
  assert.equal(r.available,25000)
  assert.equal(r.rows[0].over,0)
})
test('Haus · centgenau bei unterschiedlichen Nächten und Restcent',()=>{
  for(let i=1;i<220;i++){
    const d=make([7,1,7,3,2,6,0],(i*3791)%70000,i%9,i%101)
    add(d,'payment',i*100,2);add(d,'shopping',i,0);add(d,'shopping',i+1);add(d,'refund',37,2)
    const r=summary(d)
    for(const k of ['rent','utilities'])assert.equal(r.rows.reduce((v,p)=>v+p[k],0),r[k])
    assert.equal(r.cash-r.back,r.available)
    assert.equal(r.cash,r.paid-r.total-r.shopping+r.advanced-r.refunded)
    for(const p of r.rows){
      assert.ok(Math.min(p.rent,p.utilities)>=0)
      assert.equal(p.rent+p.utilities,p.share)
    }
    assert.ok(Math.abs(r.rows[0].share-r.rows[2].share)<=1)
  }
})
import {saveLedger,readLedger} from '../../lan/house-store.mjs'
test('Haus · nur Admin speichert, konkurrierende Buchungen geschützt, Freigabe ohne Notizen',async()=>{
  let doc=null
  const store={tx:async(n,id,fn)=>{
    assert.deepEqual([n,id],['meta','houseCosts'])
    const patch=fn(doc)
    if(patch)doc=patch
    return !!patch
  }}
  const d=make()
  add(d,'payment',1200,0)
  d.entries[0].note='Testnotiz'
  await assert.rejects(saveLedger(store,null,d,()=>false),/Admin/)
  const first=await saveLedger(store,null,d,()=>true)
  assert.equal(doc.overview,null)
  assert.deepEqual(readLedger(first),d)
  await assert.rejects(saveLedger(store,null,d,()=>true),/anderswo/)
  d.shared=true
  await saveLedger(store,first,d,()=>true)
  assert.equal(JSON.parse(doc.overview).paid,1200)
  assert.doesNotMatch(doc.overview,/Testnotiz|entries/)
  d.shared=false
  await saveLedger(store,doc,d,()=>true)
  assert.equal(doc.overview,null)
})
test('Haus · Excel mit Zahlenwerten, Notizen sind keine Formeln',async()=>{
  const d=make()
  add(d,'payment',12345,0)
  d.entries[0].note='=A5&<B3'
  const sheets=excelSheets(d)
  assert.equal(sheets[2].rows[1][3],12345)
  const bytes=Buffer.from(await workbook(sheets).arrayBuffer())
  assert.equal(bytes.readUInt32LE(0),0x04034b50)
  assert.equal(bytes.readUInt32LE(bytes.length-22),0x06054b50)
  const xml=bytes.toString()
  assert.match(xml,/xl\/worksheets\/sheet3.xml/)
  assert.match(xml,/<v>123.45<\/v>/)
  assert.match(xml,/=A5&amp;&lt;B3/)
  assert.doesNotMatch(xml,/<f>/)
})


import {mountHouse} from '../../lan/house.mjs'
test('Haus · privater Direktlink, Freigabe und Widerruf in der Spieleransicht',()=>{
  class Container {
    childNodes=[]
    isConnected=false
    setAttribute(){}
    querySelector(){return null}
    prepend(node){node.isConnected=true;this.childNodes.unshift(node)}
    replaceChildren(...children){
      this.childNodes.forEach(el=>{el.isConnected=false})
      this.childNodes=children
      this.innerHTML=''
      children.forEach(el=>{el.isConnected=true})
    }
  }
  const old=globalThis.document
  globalThis.document={createElement:()=>new Container(),querySelector:()=>null}
  try{
    let notify,admin=false
    const store={onDoc:(n,id,fn)=>{notify=fn;return ()=>{notify=null}}}
    const view=new Container()
    const info=new Container()
    view.prepend(info)
    const mount=()=>mountHouse({view,costs:true,store,isAdmin:()=>admin,names:()=>['A','B'],
      esc:String,ava:()=>'',eur:String,toast:()=>{}})
    const d=make()
    add(d,'payment',1800,0)
    d.entries[0].note='PrivateNotiz'
    const ui=mount()
    notify(null)
    assert.equal(view.childNodes[0].hidden,true)
    assert.equal(view.childNodes[1],info)
    notify({rev:1,ledger:JSON.stringify(d),overview:null})
    assert.equal(view.childNodes[1],info)
    notify({rev:2,ledger:JSON.stringify(d),overview:JSON.stringify(summary(d))})
    assert.match(view.childNodes[1].innerHTML,/Spieleransicht/)
    assert.doesNotMatch(view.childNodes[1].innerHTML,/PrivateNotiz|Kosten & Nächte|Excel-Export|Rückzahlung buchen/)
    notify({rev:3,ledger:JSON.stringify(d),overview:null})
    assert.equal(view.childNodes[1],info)
    assert.equal(view.childNodes[0].hidden,true)
    admin=true
    assert.equal(ui.keep(true),false)
    ui.destroy()
    assert.equal(notify,null)
    view.replaceChildren(info)
    const owner=mount()
    notify({rev:3,ledger:JSON.stringify(d),overview:null})
    assert.match(view.childNodes[1].innerHTML,/Kosten & Nächte/)
    assert.match(view.childNodes[1].innerHTML,/Nur Admin/)
    owner.destroy()
  }finally{if(old)globalThis.document=old;else delete globalThis.document}
})

import {setRentPlan,rentTotals,dueLabel} from '../../lan/house-math.mjs'
const twoRates=()=>[{amount:15000,due:null,paidOn:'2026-09-11'},{amount:25000,due:'2027-01-21',paidOn:null}]
test('Haus · Die Miete zählt genau einmal, der Zahlungsstatus ändert keine Personensalden',()=>{
  const d=make()
  add(d,'payment',40000,0)
  add(d,'shopping',1250)
  d.checked=['Test0']
  const before=calculate(d)
  setRentPlan(d,twoRates())
  assert.deepEqual(calculate(d),before)
  assert.deepEqual(d.checked,['Test0'])
  assert.deepEqual(rentTotals(d.rentPlan),{total:40000,paid:15000,open:25000})
  const sheet=excelSheets(d).find(s=>s.name==='Mietraten')
  assert.equal(sheet.rows[1][3],'2026-09-11')
  assert.equal(sheet.rows[2][2],'2027-01-21')
  assert.equal(sheet.rows.at(-1)[1],25000)
  d.rentPlan[1].paidOn='2027-01-19'
  assert.deepEqual(rentTotals(d.rentPlan),{total:40000,paid:40000,open:0})
  assert.deepEqual(calculate(d),before)
  assert.equal(d.entries.length,2)
  assert.equal(excelSheets(d).at(-1).rows.at(-1)[1],0)
  assert.doesNotMatch(JSON.stringify(summary(d)),/paidOn|rentPlan|2026-09-11/)
})
test('Haus · Raten übernehmen, fehlende Termine und widersprüchliche Summen erkennen',()=>{
  const d=make([7,3],null,null)
  d.checked=['Test0']
  setRentPlan(d,twoRates())
  assert.equal(d.rent,40000)
  assert.deepEqual(d.checked,[])
  assert.equal(calculate(d).afterHouse,-40000)
  d.rent++
  assert.throws(()=>calculate(d),/stimmen nicht/)
  for(const entry of [{due:null},{due:'2027-02-31'},{amount:-1},{amount:0},{paidOn:'2027-02-29'}]){
    const p=twoRates()
    Object.assign(p[1],entry)
    assert.throws(()=>rentTotals(p))
  }
})
test('Haus · Fälligkeit am Kalendertag auch um die Zeitumstellung',()=>{
  assert.equal(dueLabel('2027-03-29','2027-03-27'),'Noch 2 Tage')
  assert.equal(dueLabel('2027-03-29','2027-03-28'),'Morgen fällig')
  assert.equal(dueLabel('2027-03-29','2027-03-29'),'Heute fällig')
  assert.equal(dueLabel('2027-03-29','2027-03-30'),'Überfällig')
})
