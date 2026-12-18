import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {createHash} from 'node:crypto'
import {existsSync} from 'node:fs'
const chrome=['/usr/bin/google-chrome','/usr/lib/chromium/chromium'].find(p=>existsSync(p))
test('Browser · isolierte Demo mit Teamgenerator, Börse, Gast und Deep Links',{skip:!chrome,timeout:60000},async()=>{
 const root='/daenemark-2027/'
 const files=['app.bundle.js','style.css','index.html','lan/app.css','lan/install.js','manifest.webmanifest','sw.js']
 const hash=createHash('sha256').update('check|demo').digest('hex')
 const server=createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname.slice(root.length)||'index.html'
  const type=path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':'text/html'
  if(path==='config.js')return res.writeHead(200,{'Content-Type':type}).end(`
   window.LAN_CONFIG={passCheck:'${hash}'}
   localStorage.setItem('dk27-auth',JSON.stringify(location.search==='?guest'?{guest:true}:{key:'demo',name:'Nicolas'}))
   window.addEventListener('error',e=>document.title='error '+e.message)
   window.addEventListener('load',async()=>{
    const wait=()=>new Promise(r=>setTimeout(r,300))
    await wait()
    if(location.search==='?guest'){
      if(!document.querySelector('.lan-wrap')&&location.hash==='#heute')document.body.dataset.result='guest-ok'
      return
    }
    const check=cond=>{if(!cond)throw Error(location.hash)}
    try{
     check(document.querySelector('[data-extra]'))
     for(const route of ['duell','meilensteine','pickem','awards','kalender','haus','hilfe','community','teams','prognosen']){
      location.hash=route;await wait();check(document.querySelector('#view').innerText.length>10)
      if(route==='teams'){
       const rows=document.querySelectorAll('.lan-person')
       check(rows.length===14)
       rows.forEach(x=>{x.querySelector('input').checked=true;x.querySelector('select').value='fill'})
       document.querySelector('[data-do=roll]').click();check(document.querySelector('[data-do=begin]'))
      }
      if(route==='prognosen'){
       document.querySelector('[data-do=draft]').click();await wait()
       check(document.querySelectorAll('.bx-top').length===4)
      }
     }
     if(!document.title.startsWith('error'))document.body.dataset.result='admin-ok'
    }catch(e){document.body.dataset.result='failed-'+location.hash}
   })`)
  if(!files.includes(path))return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':type,'Content-Security-Policy':"default-src 'self' data: 'unsafe-inline'"}).end(await readFile(path))
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 try{
  for(const user of ['admin','guest']){
   const {stdout}=await promisify(execFile)(chrome,['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--window-size=390,844','--virtual-time-budget=9000','--dump-dom','http://127.0.0.1:'+server.address().port+root+'?'+user+'#admin'],{timeout:25000,maxBuffer:4000000})
   assert.equal(stdout.match(/data-result="([^"]+)"/)?.[1],user+'-ok',stdout.match(/<title>(.*?)<\/title>/)?.[1])
  }
 }finally{server.close()}
})
