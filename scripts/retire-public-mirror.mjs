// Ausschließlich die vier früheren Gastkopien. Kein Zugriff auf den privaten Bereich.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'

const mirror = createHash('sha256').update('dk27-gast-spiegel').digest('hex')
const cfg = readFileSync(new URL('../config.js',import.meta.url),'utf8')
const project = cfg.match(/projectId:\s*"([\w-]+)"/)[1]
const api = cfg.match(/apiKey:\s*"([\w-]+)"/)[1]
const root = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/lan/${mirror}/meta`
const closed = {fields:{closed:{booleanValue:true}}}
export async function retireMirror() {
  const calls = ['snap','challenge','stats','live'].map(async id=>{
    const url = `${root}/${id}?key=${api}`
    const read = async () => {
      const r=await fetch(url,{signal:AbortSignal.timeout(15000)})
      if (r.status===404 || r.status===403) return true
      if (!r.ok) throw Error('Gastkopie nicht prüfbar')
      const {fields}=await r.json()
      return fields?.closed?.booleanValue === true && Object.keys(fields).length===1
    }
    if (await read()) return
    const r=await fetch(url,{method:'PATCH',headers:{'content-type':'application/json'},
      signal:AbortSignal.timeout(15000),body:JSON.stringify(closed)})
    if (!r.ok || !await read()) throw Error('Gastkopie noch erreichbar')
  })
  const results=await Promise.allSettled(calls)
  if (results.some(r=>r.status==='rejected')) throw Error('Früheren Gastzugang prüfen')
  console.log('Alle vier Gastkopien sind gesperrt, leer oder nicht vorhanden.')
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) await retireMirror()
