if('serviceWorker' in navigator){
 const hint=document.createElement('div')
 hint.id='installHint'
 function status(){
  hint.replaceChildren()
  hint.classList.toggle('offline',!navigator.onLine)
  if(!navigator.onLine)hint.textContent='Offline · Verbindung prüfen.'
  else if(update){
   const b=document.createElement('button')
   b.className='btn ghost sm'
   b.textContent='Neu laden'
   b.onclick=()=>{if(confirm('Ungespeicherte Eingaben gehen verloren. Jetzt neu laden?'))location.reload()}
   const later=document.createElement('button')
   later.className='later'
   later.textContent='Später'
   later.onclick=()=>{update=false;status()}
   hint.append('Update bereit',b,later)
  }
  hint.hidden=!hint.childNodes.length
 }
 const updating=!!navigator.serviceWorker.controller
 let update=false
 document.body.append(hint)
 status()
 window.addEventListener('online',status)
 window.addEventListener('offline',status)
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  reg.onupdatefound=()=>{
   const worker=reg.installing
   if(!worker)return
   worker.onstatechange=()=>{if(worker.state==='activated'&&updating){update=true;status()}}
  }
 }).catch(()=>console.warn('Offline-Start nicht eingerichtet.'))
}
