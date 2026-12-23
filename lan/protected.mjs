// Gemeinsames Dateiformat für Gruppeninhalte. Kopf = Salt, danach jeweils IV und authentifizierte Nutzdaten.
const utf8 = new TextEncoder()
export async function derive(groupKey, salt) {
  const input = await crypto.subtle.importKey('raw',utf8.encode(groupKey),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},input,
    {name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
const params = (id,iv)=>({name:'AES-GCM',iv,additionalData:utf8.encode('dk27/v1/'+id)})
export async function seal(key,id,bytes) {
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const ciphertext=await crypto.subtle.encrypt(params(id,iv),key,bytes)
  const output=new Uint8Array(12+ciphertext.byteLength)
  output.set(iv)
  output.set(new Uint8Array(ciphertext),12)
  return output
}
export function openPart(key,id,bytes) {
  return crypto.subtle.decrypt(params(id,bytes.subarray(0,12)),key,bytes.subarray(12))
}
export async function openIndex(groupKey,bytes) {
  const key=await derive(groupKey,bytes.subarray(0,16))
  const plain=await openPart(key,'index',bytes.subarray(16))
  return {key, info:JSON.parse(new TextDecoder().decode(plain))}
}
