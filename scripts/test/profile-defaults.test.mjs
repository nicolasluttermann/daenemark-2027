import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

test('Profilvorgaben in Quelle und Website stimmen überein',()=>{
  const expected=['Riven','Rumble','Syndra','Yone','Kaisa','Soraka','Nocturne','Taric','Thresh','Smolder','Tristana','Sion','Thresh','Jhin']
  for(const path of ['_quellcode/app.js','app.bundle.js']){
    const code=readFileSync(path,'utf8')
    const names=[...code.match(/const BASE_NAMES = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
    const defaults=Object.fromEntries([...code.match(/const DEFAULT_MAIN = \{([^}]+)\}/)[1].matchAll(/(\w+): '([^']+)'/g)].map(m=>[m[1],m[2]]))
    assert.deepEqual(names.map(name=>defaults[name]),expected)
    assert.match(code,/S\.fun\.mains\[n\]\) \|\| defMain\(n\)/)
  }
})
