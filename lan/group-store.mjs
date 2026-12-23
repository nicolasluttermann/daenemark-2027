// Teilstücke unterhalb des Größenlimits eines einzelnen Firestore-Dokuments.
export const chunkSize=600000
export function groupURL(firebase,groupKey,id) {
  if(!/^[a-f0-9]{64}$/.test(groupKey) || !/^(index|[a-z]-(0|[1-9]\d*))$/.test(id))throw Error('Ungültiger Schlüssel')
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebase.projectId)}/databases/(default)/documents/lan/${groupKey}/meta/group92-${id}?key=${encodeURIComponent(firebase.apiKey)}`
}
export async function readChunk(firebase,groupKey,id) {
  const r=await fetch(groupURL(firebase,groupKey,id),{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'})
  if (r.status===404 && id==='index') throw new DOMException('Gruppe nicht gefunden','OperationError')
  if (!r.ok) throw Error('Download')
  const b64=(await r.json()).fields?.payload?.bytesValue
  if(!b64)throw Error('Daten fehlen')
  return Uint8Array.from(atob(b64),c=>c.charCodeAt(0))
}
export async function readPart(firebase,groupKey,id,files) {
  const length=files.reduce((n,[,,size])=>n+size,28) // IV und GCM-Tag
  const result=new Uint8Array(length)
  await Promise.all(Array.from({length:Math.ceil(length/chunkSize)},async(_,i)=>{
    const bytes=await readChunk(firebase,groupKey,id+'-'+i)
    if(bytes.length!==Math.min(chunkSize,length-chunkSize*i)) throw Error('Teil unvollständig')
    result.set(bytes,i*chunkSize)
  }))
  return result
}
