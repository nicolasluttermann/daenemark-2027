import test from 'node:test'
import {mainAccounts} from '../../_quellcode/riot-accounts.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

test('Profilvorgaben in Quelle und Website stimmen überein',()=>{
  const expected={
    Dolze:'Riven', Lasse:'Rumble', Menko:'Syndra', Faho:'Yone', Jojo:'Kaisa',
    Timmy:'Soraka', Matze:'Nocturne', Mewes:'Taric', Paul:'Thresh', Nils:'Smolder',
    Pascal:'Tristana', Tjorven:'Sion', Maxi:'Thresh', Nicolas:'Jhin',
    Justus:'Belveth', Sammy:null, Jannes:null
  }
  for(const path of ['_quellcode/app.js','app.bundle.js']){
    const code=readFileSync(path,'utf8')
    const names=[...code.match(/const BASE_NAMES = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
    const defaults=Object.fromEntries([...code.match(/const DEFAULT_MAIN = \{([^}]+)\}/)[1].matchAll(/(\w+): (?:'([^']+)'|null)/g)].map(m=>[m[1],m[2]??null]))
    assert.deepEqual(names,Object.keys(expected))
    assert.deepEqual(defaults,expected)
    assert.match(code,/S\.fun\.mains\[n\]\) \|\| defMain\(n\)/)
  }
})

test('Riot · Vorgaben für die beiden Neuzugänge, eigene Änderungen und Löschungen',()=>{
  const initial={Sammy:'Proteintoaster#EUW',Jannes:'JumpFroggi#EUW'}
  assert.deepEqual(mainAccounts(),initial)
  const saved=Object.freeze({Sammy:'Testkonto#123',Jannes:'',Lasse:'DemoName#123'})
  assert.deepEqual(mainAccounts(saved),saved)
  assert.deepEqual(mainAccounts({Lasse:saved.Lasse}),{...initial,Lasse:saved.Lasse})
  assert.ok(readFileSync('app.bundle.js','utf8').includes(mainAccounts.toString()))
})
