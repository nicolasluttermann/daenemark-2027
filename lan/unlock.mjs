import {readChunk,readPart} from './group-store.mjs'
import {openIndex,openPart} from './protected.mjs'

const $ = s=>document.querySelector(s)
const form=$('#pwForm'), input=$('#pw'), button=form.querySelector('button[type=submit]'), msg=$('#pwErr')
const auth='dk27-auth'
let busy=false
const firebase=window.LAN_CONFIG.firebase
async function unlock(groupKey, restore=false) {
  if(busy)return
  busy=true
  button.disabled=true
  msg.textContent='Wird geöffnet …'
  const media=Object.create(null)
  let verified=false
  try {
    const {info,key}=await openIndex(groupKey,await readChunk(firebase,groupKey,'index'))
    verified=true
    const parts=await Promise.all(Object.entries(info.parts).map(async ([id,files])=>{
      const data=await openPart(key,id,await readPart(firebase,groupKey,id,files))
      return {data,files}
    }))
    for(const {data,files} of parts) {
      let off=0
      for(const [name,type,size] of files) {
        media[name]=URL.createObjectURL(new Blob([data.slice(off,off+size)],{type}))
        off+=size
      }
      if(off!==data.byteLength)throw Error('Dateigröße')
    }
    if(!restore) sessionStorage.setItem(auth,JSON.stringify({key:groupKey}))
    input.value=''
    form.hidden=true
    $('#login .sub').hidden=true
    window.DK_GROUP={info,media}
    const style=document.documentElement.style
    style.setProperty('--room-picture','url("'+media['haus-raum-klein']+'")')
    style.setProperty('--house-picture','url("'+media.haus+'")')
    $('.crew-hero').classList.remove('gone')
    await import('../app.bundle.js?v=92')
    msg.textContent=''
    window.dispatchEvent(new Event('dk-ready'))
  } catch(e) {
    for(const url of Object.values(media)) URL.revokeObjectURL(url)
    delete window.DK_GROUP
    if(restore)sessionStorage.removeItem(auth)
    msg.textContent=!verified && e.name==='OperationError' ? (restore?'Bitte erneut anmelden.':'Falsches Gruppenpasswort.') : 'Laden fehlgeschlagen. Bitte die Seite neu laden.'
    form.hidden=false
    $('#login .sub').hidden=false
    $('#login').hidden=false
    input.select()
    button.disabled=busy=false
  }
}
form.onsubmit=async e=>{
  e.preventDefault()
  const bytes=new TextEncoder().encode('dk27|'+input.value.trim())
  const digest=await crypto.subtle.digest('SHA-256',bytes)
  const key=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
  await unlock(key)
}
try { localStorage.removeItem(auth) } catch {}
let saved
try { saved=JSON.parse(sessionStorage.getItem(auth)) } catch {}
if(saved?.key) unlock(saved.key,true)
else input.focus()
window.addEventListener('pageshow',e=>{
  if(e.persisted && window.DK_GROUP && !JSON.parse(sessionStorage.getItem(auth))?.key)location.reload()
})
