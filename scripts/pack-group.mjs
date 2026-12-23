// Nur verschlüsselte Bytes an den vorhandenen Firestore-Gruppenbereich übertragen.
// Keine Kopien im Projekt, im Cache, als Workflow-Artefakt oder im Protokoll.
import {derive,seal,openIndex,openPart} from '../lan/protected.mjs'
import {groupURL,readChunk,readPart,chunkSize} from '../lan/group-store.mjs'
import {strict as assert} from 'node:assert'

export async function packGroup(firebase,groupKey,{files,...info},load) {
  const put=async(id,bytes)=>{
    const url=groupURL(firebase,groupKey,id)+'&currentDocument.exists=false'
    const body=JSON.stringify({fields:{payload:{bytesValue:Buffer.from(bytes).toString('base64')}}})
    const r=await fetch(url,{method:'PATCH',headers:{'Content-Type':'application/json'},body,redirect:'error'})
    if (!r.ok) throw Error('Schreiben fehlgeschlagen')
  }
  const salt=crypto.getRandomValues(new Uint8Array(16))
  const key=await derive(groupKey,salt)
  const parts={}
  info.parts={}
  for(const [id,items] of Object.entries(files)){
    const buffers=[]
    info.parts[id]=[]
    for(const [name,file,type] of items){
      const data=load(file)
      if(!data.length)throw Error('Datei ist leer')
      buffers.push(data)
      info.parts[id].push([name,type,data.length])
    }
    parts[id]=Buffer.concat(buffers)
  }
  // Ein zweiter Lauf prüft nur. Er überschreibt keine bestehenden Dokumente.
  let existing
  try {existing=await readChunk(firebase,groupKey,'index')}
  catch(e){if(e.name!=='OperationError') throw e}
  if(!existing){
    const header=Buffer.concat([salt,await seal(key,'index',Buffer.from(JSON.stringify(info)))])
    const check=await openIndex(groupKey,header)
    assert.deepEqual(check.info,info)
    for(const [id,data] of Object.entries(parts)){
      const bytes=await seal(key,id,data)
      for(let offset=0;offset<bytes.length;offset+=chunkSize){
        await put(id+'-'+offset/chunkSize,bytes.subarray(offset,offset+chunkSize))
      }
      const saved=await readPart(firebase,groupKey,id,info.parts[id])
      assert.ok(Buffer.from(await openPart(check.key,id,saved)).equals(data))
    }
    await put('index',header)
  }
  const fromDB=await openIndex(groupKey,await readChunk(firebase,groupKey,'index'))
  assert.deepEqual(fromDB.info,info)
  for(const [id,data] of Object.entries(parts)){
    const saved=await readPart(firebase,groupKey,id,info.parts[id])
    assert.ok(Buffer.from(await openPart(fromDB.key,id,saved)).equals(data))
  }
}
