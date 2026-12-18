import test from 'node:test'
import assert from 'node:assert/strict'
import {estimate,groceries} from '../../lan/kitchen.mjs'
test('Preisvorschläge in Eurocent und unbekannte Zutaten',()=>{
 assert.equal(estimate('Nudeln',500,'g'),120)
 assert.equal(estimate('Milch',1.5,'l'),180)
 assert.equal(estimate('Milch',1,'kg'),null)
 assert.equal(estimate('Sonstiges',1,'Stück'),null)
})
test('Einkauf wird ohne Kopien aus dem Kochplan gebildet',()=>{
 const a={dish:'Pasta',ingredients:[{name:'Nudeln',qty:750,unit:'g',cost:190}]}
 const b={dish:'Auflauf',ingredients:[{name:'nudeln',qty:.5,unit:'kg',cost:130}]}
 const [x]=groceries([a,b])
 assert.deepEqual(x.dishes,['Pasta','Auflauf'])
 assert.equal(x.cents,320);assert.equal(x.qty,1.25);assert.equal(x.unit,'kg')
 assert.equal(groceries([b])[0].amount,500)
 assert.equal(groceries([]).length,0)
})
