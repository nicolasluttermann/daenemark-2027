import test from 'node:test'
import {mainAccounts} from '../../_quellcode/riot-accounts.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

test('Profilvorgaben in Quelle und Website stimmen überein',()=>{
  for(const path of ['_quellcode/app.js','app.bundle.js']){
    const code=readFileSync(path,'utf8')
    assert.match(code,/const BASE_NAMES = group\.names;/)
    assert.match(code,/const DEFAULT_MAIN = \{ \.\.\.group\.champions \};/)
    const setup=code.slice(code.indexOf('const championByPortrait ='),code.indexOf('const PROFILE_POOL ='))
    const defaults=new Function('group',setup+';return DEFAULT_MAIN')
    const champions=Object.freeze({First:null,Second:null,Third:'Rumble'})
    const portraits={Second:'p3',Third:'p0',First:'p2'}
    assert.deepEqual(defaults({champions,portraits}),{First:'Braum',Second:'Malzahar',Third:'Rumble'})
    assert.equal(defaults({champions:{First:'Lux'},portraits}).First,'Lux')
    assert.match(code,/mainAccounts\(S\.fun\.riot, group\.ids\)/)
    assert.doesNotMatch(code,/GUEST_KEY|guestBtn|\.webp\?v=91/)
    assert.match(code,/S\.fun\.mains\[n\]\) \|\| defMain\(n\)/)
  }
})

test('Riot · Vorgaben für die beiden Neuzugänge, eigene Änderungen und Löschungen',()=>{
  const initial={Sally:'DemoOne#EUW',Jens:'DemoTwo#EUW'}
  assert.deepEqual(mainAccounts(undefined,initial),initial)
  const saved=Object.freeze({Sally:'Testkonto#123',Jens:'',Lenny:'DemoName#123'})
  assert.deepEqual(mainAccounts(saved,initial),saved)
  assert.deepEqual(mainAccounts({Lenny:saved.Lenny},initial),{...initial,Lenny:saved.Lenny})
  assert.ok(readFileSync('app.bundle.js','utf8').includes(mainAccounts.toString()))
})

import {derive,seal,openIndex,openPart} from '../../lan/protected.mjs'
test('Gruppenzugang · falscher Schlüssel, veränderte und vertauschte Dateien',async()=>{
  const salt=crypto.getRandomValues(new Uint8Array(16))
  const key=await derive('fixture',salt)
  const data=Buffer.from('{"name":"Test"}')
  const header=Buffer.concat([salt,await seal(key,'index',data)])
  await assert.rejects(openIndex('wrong',header),{name:'OperationError'})
  const result=await openIndex('fixture',header)
  assert.equal(result.info.name,'Test')
  const bytes=await seal(key,'a',data)
  assert.deepEqual(Buffer.from(await openPart(result.key,'a',bytes)),data)
  await assert.rejects(openPart(result.key,'b',bytes),{name:'OperationError'})
  bytes[bytes.length-1]^=1
  await assert.rejects(openPart(result.key,'a',bytes),{name:'OperationError'})
})
