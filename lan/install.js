if('serviceWorker' in navigator){
 const hint=document.createElement('div')
 hint.id='installHint'
 function status(){
  hint.replaceChildren()
  if(!navigator.onLine)hint.textContent='Offline · Änderungen erst nach dem Verbinden senden.'
  else if(update){
   const b=document.createElement('button')
   b.className='btn ghost sm'
   b.textContent='Neue Version verfügbar · Neu laden'
   b.onclick=()=>{if(confirm('Ungespeicherte Eingaben gehen verloren. Jetzt neu laden?'))location.reload()}
   hint.append(b)
  }
  hint.hidden=!hint.childNodes.length
 }
 let update=false
 document.body.append(hint)
 status()
 window.addEventListener('online',status)
 window.addEventListener('offline',status)
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  reg.onupdatefound=()=>{
   const worker=reg.installing
   worker.onstatechange=()=>{if(worker.state==='activated'&&navigator.serviceWorker.controller){update=true;status()}}
  }
 }).catch(()=>console.warn('Offline-Start nicht eingerichtet.'))
}
