// Einmalige Übernahme aus der bestehenden Website. Die Ursprungsdateien bleiben unverändert.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
import {packGroup} from './pack-group.mjs'

const sha=s=>createHash('sha256').update(s).digest('hex')
export function sourceInfo(load){
  const app=load('_quellcode/app.js').toString()
  const intro=load('_quellcode/intro.js').toString()
  const accounts=load('_quellcode/riot-accounts.mjs').toString()
  const names=[...app.match(/const BASE_NAMES = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
  const champions=Object.fromEntries([...app.match(/const DEFAULT_MAIN = \{([^}]+)\}/)[1].matchAll(/(\w+): (?:'([^']+)'|null)/g)].map(m=>[m[1],m[2]??null]))
  const ids=Object.fromEntries([...accounts.matchAll(/(\w+): '([^']+#\w+)'/g)].map(m=>[m[1],m[2]]))
  const pairs=k=>[...app.split('const '+k+' = new Map([')[1].split(']);')[0].matchAll(/\['([^']+)', ['"](.+)['"]\]/g)].map(m=>[m[1],m[2]])
  const lines=pairs('greetings')
  const photos=pairs('teamArt')
  const portraits=Object.fromEntries(photos.map(([n],i)=>[n,'p'+i]))
  if(names.length!==17||Object.keys(champions).length!==17||Object.keys(ids).length!==2||photos.length!==4||lines.length!==13)throw Error('Unvollständig')
  const roles={admin:names[13],legacyRide:names[7],updatedPhoto:names[1],cropPhoto:names[5]}
  const house=JSON.parse(intro.match(/const HOUSE = (\[[^\]]+\])/)[1])
  const houseLink=app.match(/https:\/\/esmark.de\/ferienhaus-\d+\//)[0]
  const address=app.match(/const addr = '([^']+)'/)[1]
  const files={
    a:[['team',app.match(/const CREW_IMG = '([^'?]+)/)[1],'image/webp']],
    b:[...photos.map(([,file],i)=>['p'+i,file,'image/webp']),['music',intro.match(/audio\/[^"]*?\.mp3/)[0],'audio/mpeg']],
    c:['haus','himmel','boden','birken'].map(id=>[id,'img/houstrup/'+id+'.webp','image/webp']),
    d:['zukunft-2027','haus-raum','haus-raum-klein','raum-nacht'].map(id=>[id,'img/'+id+'.jpg','image/jpeg'])
  }
  return {names,champions,lines,ids,address,house,portraits,files,roles,houseLink}
}
async function migrate(){
  const source=process.env.SOURCE_SITE
  const load=path=>{
    if(!/^(_quellcode|img|audio)\/[\w./-]+$|^config\.js$/.test(path)||path.includes('..'))throw Error()
    return readFileSync(join(source,path))
  }
  const config=load('config.js').toString()
  const groupKey=sha('dk27|'+process.env.LAN_PASSWORD.trim())
  if(sha('check|'+groupKey)!==config.match(/passCheck:\s*"([a-f0-9]{64})"/)[1])throw Error()
  const firebase={projectId:config.match(/projectId:\s*"([\w-]+)"/)[1],apiKey:config.match(/apiKey:\s*"([\w-]+)"/)[1]}
  if(firebase.projectId!=='daenemark-2027')throw Error()
  await packGroup(firebase,groupKey,sourceInfo(load),load)
  console.log('Privater Gruppenbereich geprüft. 14 Medien, 17 Profile und die Kontovorgaben sind vollständig.')
}
if(process.env.SOURCE_SITE) migrate().catch(()=>{
  console.error('Übernahme nicht bestätigt. Website noch nicht umstellen.')
  process.exitCode=1
})
