import {derive,seal} from '../../lan/protected.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {createHash,pbkdf2Sync} from 'node:crypto'
import {existsSync} from 'node:fs'
const chrome=['/usr/bin/google-chrome','/usr/lib/chromium/chromium'].find(p=>existsSync(p))
test('Browser · Spieleransicht als Standard, Musikeinsatz, To-dos, Begrüßung, Hausflug, Mitfahrer, Navigation, Kochplan, Spiele, Rollen, Vorschau und Gast',{skip:!chrome,timeout:110000},async()=>{
 const root='/daenemark-2027/'
 const files=['lan/lp.mjs','lan/house.css','lan/house.mjs','lan/house-math.mjs','lan/house-store.mjs','lan/house-xlsx.mjs','lan/group-store.mjs','lan/unlock.mjs','lan/protected.mjs','intro.bundle.js','app.bundle.js','style.css','index.html','lan/app.css','lan/aram.css','lan/aram.mjs','lan/aram-ui.mjs','lan/install.js','manifest.webmanifest','sw.js']
 const hash=createHash('sha256').update('dk27|demo').digest('hex')
 const salt=crypto.getRandomValues(new Uint8Array(16))
 const key=await derive(hash,salt)
 const svg=(w,h)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="teal"/></svg>`)
 const names=["Dany", "Lenny", "Miles", "Finn", "Jana", "Teddy", "Mara", "Micha", "Pia", "Nora", "Pep", "Theo", "Matti", "NicoTest", "Juri", "Sally", "Jens"]
 const champions={...Object.fromEntries(names.map(n=>[n,'Lux'])),Lenny:'Rumble',Juri:'Belveth',Sally:null,Jens:null}
 const pictures=['team','p0','p1','p2','p3','haus-raum','haus-raum-klein','himmel','boden','birken','haus','zukunft-2027']
 const assets=pictures.map((name,i)=>[name,'image/svg+xml',i===0?svg(1672,941):svg(480,640)])
 // Gültige Stille, damit der echte Decoder die simulierte Wiedergabe nicht per Fehler beendet.
 const wav=Buffer.alloc(44+8000,128)
 wav.write('RIFF',0);wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8)
 wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22)
 wav.writeUInt32LE(8000,24);wav.writeUInt32LE(8000,28);wav.writeUInt16LE(1,32)
 wav.writeUInt16LE(8,34);wav.write('data',36);wav.writeUInt32LE(wav.length-44,40)
 assets.push(['music','audio/wav',wav])
 const info={names,champions,portraits:{Lenny:'p0',Juri:'p1',Sally:'p2',Jens:'p3'},ids:{Sally:'DemoOne#EUW',Jens:'DemoTwo#EUW'},
   roles:{admin:'NicoTest',legacyRide:'Micha',updatedPhoto:'Lenny',cropPhoto:'Teddy'},
   lines:[['Pia','Hallo Testperson!']],address:'Test',houseLink:'https://example.org/',house:[55.7,8.2],
   parts:{t:assets.map(([name,type,bytes])=>[name,type,bytes.length])}}
 const encrypted=await seal(key,'t',Buffer.concat(assets.map(a=>a[2])))
 const header=Buffer.concat([salt,await seal(key,'index',Buffer.from(JSON.stringify(info)))])
 const server=createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname.slice(root.length)||'index.html'
  const type=path.endsWith('.js')||path.endsWith('.mjs')?'text/javascript':path.endsWith('.css')?'text/css':'text/html'
  if(path==='mock/index'||path==='mock/t-0'){
    const bytes=path==='mock/index'?header:encrypted
    return res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify({fields:{payload:{bytesValue:Buffer.from(bytes).toString('base64')}}}))
  }
  if(path==='sync-test')return setTimeout(()=>res.writeHead(200,{'Cache-Control':'no-store'}).end('ok'),125)
  if(path==='config.js')return res.writeHead(200,{'Content-Type':type}).end(`
   localStorage.setItem('dk27-intro','1')
   window.LAN_CONFIG={firebase:{}}
   const realFetch=window.fetch.bind(window)
   window.fetch=(url,options)=>{
     if(typeof url==='string' && url.startsWith('https://firestore.googleapis.com/')){
       const id=new URL(url).pathname.split('/meta/group92-')[1]
       return realFetch('./mock/'+id,options)
     }
     return realFetch(url,options)
   }
   sessionStorage.setItem('dk27-auth',JSON.stringify(location.search==='?guest'?{guest:true,key:'${hash}'}:{key:'${hash}',name:'NicoTest',pwv:'fixture'}))
   const mobile=location.search==='?mobile'
   if(mobile){
     Object.defineProperty(navigator,'maxTouchPoints',{value:5})
     Object.defineProperty(navigator,'geolocation',{value:null,configurable:true})
     const realMatch=window.matchMedia.bind(window)
     window.matchMedia=q=>q.includes('prefers-reduced-motion')?{matches:true}:realMatch(q)
   }
   const welcome=location.search==='?welcome'
   if(welcome) sessionStorage.setItem('dk27-auth',JSON.stringify({key:'${hash}'}))
   const oldKey='a'.repeat(24), otherKey='b'.repeat(24)
   const past=Date.parse('2026-12-18T10:00:00+01:00')
   const sample={name:'Testperson',by:'Pia',at:past,state:'open',voted:{NicoTest:true,Pia:true},ballots:{[oldKey]:'y',[otherKey]:'n'}}
   const nomination={...sample,by:'NicoTest'}
   const decisions={
     fourth:{...nomination,name:'Später',at:past+4},
     second:{...nomination,name:'Zwei',at:past+2},
     gone:{...nomination,name:'Zurückgezogen',state:'gone',at:past},
     micha:{...sample,name:'Mitfahrt',by:'Micha',at:Date.parse('2026-12-20T13:00Z')},
     first:{...nomination,name:'Juri',at:past+1,ballots:{[oldKey]:'y',[otherKey]:null}},
     third:{...nomination,name:'Drei',at:past+3,ballots:{[oldKey]:'a'}}
   }
   localStorage.setItem('dk27-pv',JSON.stringify({old:oldKey,extra:'keep'}))
   const challenge={updatedAt:123,main:{},p:{}}
   const qualify=location.search==='?qualify'
   if(qualify){
     Date.now=()=>Date.parse('2027-01-08T11:00Z')
     challenge.updatedAt=Date.now()
     for(const [name,played,wins] of [['Lenny',41,20],['NicoTest',9,8],['Teddy',4,4],['Mara',0,0]]){
       challenge.main[name]=name
       challenge.p[name]={m:Array.from({length:played},(_,i)=>
         [name+i,'s',Date.parse('2027-01-01T10:00Z')/1000+i*1800,+(i<wins),'Sion',2,1,3].join(',')).join(';')}
     }
   }
   if(location.search==='?admin'){
     window.LAN_CONFIG.spotify={clientId:'fixture'}
     const originalFetch=window.fetch.bind(window)
     const track=name=>({name,artists:[{name:'pYo'}]})
     window.fetch=async (url,options)=>{
       if(typeof url!=='string' || !url.startsWith('https://api.spotify.com/v1/'))return originalFetch(url,options)
       if(url.endsWith('/queue')){
         if(window.noQueue)return new Response('',{status:403})
         return Response.json({currently_playing:track('Jetzt'),queue:[track('Später')]})
       }
       return Response.json({is_playing:true,item:track('Einzeltitel')})
     }
     for(const [name,solo,flex] of [['Lenny',34,8],['Teddy',34,40],['Nora',26,30],['Jana',23,46],['Pia',49,49]]){
       challenge.main[name]=name
       const matches=q=>Array.from({length:name==='Pia'?49:50},(_,i)=>
         [name+q+i,q,Date.parse('2026-12-20T01:00Z')/1000+i*1800,+(i<(q==='s'?solo:flex)),'Sion',2,1,3].join(','))
       challenge.p[name]={m:[...matches('s'),...matches('f')].join(';')}
     }
   }
   const lpStart=Date.parse('2026-12-20T09:00Z')
   const lpHistory=(s,f)=>[{t:lpStart,s:1200,sg:10,f:1500,fg:14},{t:lpStart+7200000,s:1200+s,sg:11,f:1500+f,fg:15}]
   const rankDemo=location.search==='?admin'?{stats:{phase:'pre',hist:{'DemoName#123':lpHistory(21,-17),'DemoAlt#456':lpHistory(-15,23)}}}:{}
   localStorage.setItem('dk27-demo',JSON.stringify({fun:welcome?{people:['Juri','Sally','Jens'],pw:{Pia:{s:'fixture',h:'${pbkdf2Sync("demo-pass","fixture",150000,32,"sha256").toString("hex")}'}}}:location.search==='?admin'?{pw:{NicoTest:{h:'fixture'}},riot:{Lenny:'DemoName#123'},alts:{Lenny:['DemoAlt#456']}}:{},meta:{...rankDemo,'pic-lenny':{d:'old',at:1,by:'NicoTest'},challenge,votes:{props:{...decisions,old:sample,missing:{...sample,name:'Andere Person'}}}}}))
   window.addEventListener('error',e=>document.title='error '+e.message)
   const gate=location.search==='?gate'
   if(gate){
     sessionStorage.removeItem('dk27-auth')
     localStorage.setItem('dk27-auth',JSON.stringify({guest:true}))
   }
   window.addEventListener('load',async()=>{
     const find=q=>document.querySelector(q)
     if(gate){
       if(window.DK_GROUP || !find('#pw')?.offsetWidth || find('[data-guest], #guestBtn, .crew-src[src]') || !find('#app').hidden || localStorage.getItem('dk27-auth')){
         document.body.dataset.result='failed-locked';return
       }
       find('#pw').value='false'
       find('#pwForm').requestSubmit()
       for(let i=0;i<32 && !find('#pwErr').textContent.includes('Falsch');i++)await fetch('./sync-test')
       if(window.DK_GROUP || find('.crew-src[src]') || !find('#pwErr').textContent.includes('Falsch')){
         document.body.dataset.result='failed-wrong';return
       }
       find('#pw').value='demo'
       find('#pwForm').requestSubmit()
     }
     for(let i=0;i<32 && !window.DK_GROUP;i++)await fetch('./sync-test')
   })
   window.addEventListener('dk-ready',async()=>{
    const profileMains={Sally:'Braum',Jens:'Malzahar'}
    const hasChampion=(node,name)=>node?.style.backgroundImage.includes('/loading/'+profileMains[name]+'_0.jpg') && !node.classList.contains('pic')
    const mediaURL=name=>window.DK_GROUP.media[window.DK_GROUP.info.portraits[name]]
    if(gate){
      document.body.dataset.result=document.querySelectorAll('#names [data-n]').length===17 && document.querySelector('[data-guest]') && window.DK_GROUP.media.team.startsWith('blob:')?'gate-ok':'failed-open'
      return
    }
    const wait=()=>new Promise(r=>setTimeout(r,300))
    await wait()
    if(mobile){
      const find=q=>document.querySelector(q)
      const until=async q=>{for(let i=0;i<15 && !find(q);i++)await wait();return find(q)}
      if(!await until('.in-choice button') || find('#intro.final') || find('.in-flight')){
        document.body.dataset.result='failed-mobile-choice';return
      }
      find('.in-choice button').click()
      if(!await until('.in-house') || find('.in-choice')){document.body.dataset.result='failed-mobile-play';return}
      find('.in-skip').click();await wait();await wait()
      if(find('#intro') || find('.arrival') || !localStorage.getItem('dk27-flight-mobile-v1-NicoTest')){
        document.body.dataset.result='failed-mobile-skip';return
      }
      location.hash='heute';await wait()
      if(!find('#introReplay')?.offsetWidth){document.body.dataset.result='failed-mobile-button';return}
      find('#introReplay').click()
      if(!await until('.in-house') || find('.in-choice') || document.querySelectorAll('#intro').length!==1){
        document.body.dataset.result='failed-mobile-replay';return
      }
      find('.in-skip').click();await wait();await wait()
      if(!find('#intro') && !find('.arrival') && !document.title.startsWith('error'))document.body.dataset.result='mobile-ok'
      return
    }
    if(welcome){
      const find=q=>document.querySelector(q)
      Object.defineProperty(navigator,'geolocation',{value:null,configurable:true})
      if(document.querySelectorAll('#names [data-n]').length!==17 ||
         !find('[data-n=Lenny] .art')?.style.backgroundImage.includes('Rumble_0.jpg') ||
         !find('[data-n=Juri] .art')?.style.backgroundImage.includes('Belveth_0.jpg') ||
         !hasChampion(find('[data-n=Sally] .art'),'Sally') ||
         !hasChampion(find('[data-n=Jens] .art'),'Jens')){
        document.body.dataset.result='failed-new-players';return
      }
      for(const player of ['Juri','Sally','Jens']){
        find('[data-n='+player+']').click()
        if(!find('#psForm h2')?.textContent.includes(player) || !find('#psBack')){
          document.body.dataset.result='failed-first-login';return
        }
        if(profileMains[player] && !hasChampion(find('#psForm .ava'),player)){
          document.body.dataset.result='failed-welcome-avatar';return
        }
        find('#psBack').click()
      }
      find('[data-n=Pia]').click()
      find('#plPw').value='demo-pass'
      find('#plForm').requestSubmit()
      // Virtual time runs faster than the separate Web Crypto worker.
      for(let i=0;i<16 && !find('.in-skip');i++){await fetch('./sync-test');await wait()}
      if(!find('.in-skip') || find('.arrival')){document.body.dataset.result=find('.arrival')?'failed-early':find('#plErr')?.textContent?'failed-login':find('dialog[open]')?'failed-pending':'failed-no-intro';return}
      find('.in-skip').click()
      await wait();await wait()
      if(find('.arrival p')?.textContent!=='Hallo Testperson!' || find('#intro')){document.body.dataset.result='failed-popup';return}
      find('#arrivalGo').click()
      location.hash='mitfahrer';await wait()
      if(!find('.prop.open') || !find('.prop.yes') || find('.prop-tally,.vote-progress') || !find('#viewSwitch').hidden) {
        document.body.dataset.result='failed-player-privacy';return
      }
      if(!find('dialog[open]')) document.body.dataset.result='welcome-ok'
      return
    }
    if(location.search==='?flight'){
      Object.defineProperty(navigator,'geolocation',{value:null,configurable:true})
      window.requestAnimationFrame=fn=>setTimeout(()=>fn(performance.now()),90)
      window.cancelAnimationFrame=clearTimeout
      const missing=innerWidth===800, block=innerWidth<600
      // Eine 403-Antwort kann eine gültige Bilddatei enthalten. Sie darf nie im Intro landen.
      const refused=innerWidth===680, offline=innerWidth===800
      const tileImage=document.createElement('canvas')
      tileImage.width=tileImage.height=256
      const png=Uint8Array.from(atob(tileImage.toDataURL().split(',')[1]),c=>c.charCodeAt(0))
      const appFetch=window.fetch
      let tileRequests=0, policyOK=true, checkedMap=false
      window.fetch=async (url,options)=>{
        if(!String(url).startsWith('https://tile.openstreetmap.org/'))return appFetch(url,options)
        tileRequests++
        policyOK=policyOK && options?.referrerPolicy==='strict-origin-when-cross-origin' && options?.credentials==='omit' && !options?.cache
        if(offline)throw new TypeError('offline')
        return new Response(png,{status:refused?403:200,headers:{'content-type':'image/png'}})
      }
      let roomFrames=0, crewFirst=0, flightStart=0, mapStart=performance.now()
      const drawImage=CanvasRenderingContext2D.prototype.drawImage
      CanvasRenderingContext2D.prototype.drawImage=function(image,...rest){
        if(image.src===window.DK_GROUP.media['haus-raum'])roomFrames++
        if(image.src===window.DK_GROUP.media.team && !crewFirst)crewFirst=performance.now()
        return drawImage.call(this,image,...rest)
      }
      let songStart, revealAt, plays=0, paused=false, position=0
      // Virtual time does not drive the native decoder. Simulate its media clock.
      const media=HTMLMediaElement.prototype
      Object.defineProperty(media,'currentTime',{
        get(){return songStart===undefined ? position/1000 : (performance.now()-songStart)/1000},
        set(t){position=t*1000;if(songStart!==undefined)songStart=performance.now()-position}
      })
      Object.defineProperty(media,'error',{get(){return missing ? {code:4} : null}})
      media.play=async function(){
        plays++
        if(block && plays===1)throw new DOMException('Gesture required','NotAllowedError')
        songStart=performance.now()-position
      }
      media.pause=()=>{paused=true}
      document.querySelector('.logo').click()
      let targetAt=0, targetPin, drawn=false, arrived=0, retried=false, hit=false
      for(let n=0;n<155;n++){
        await wait()
        if(block && !retried && document.querySelector('#inPlay')?.offsetWidth){
          document.querySelector('#inPlay').click();retried=true
        }
        if(!checkedMap && performance.now()-mapStart>=4000){
          const coast=document.querySelector('#inMap.in-coast')
          const loaded=document.querySelector('#inMap img.leaflet-tile-loaded')
          const expectsCoast=refused||offline
          if(!tileRequests || !policyOK || document.querySelector('meta[name=referrer]')?.content!=='no-referrer' ||
             (expectsCoast ? (!coast || coast.querySelector('img.leaflet-tile') || !coast.querySelector('path')) : (coast || !loaded?.naturalWidth))){
            document.body.dataset.result='failed-map-'+[tileRequests,policyOK,!!coast,!!loaded].join('-')
            return
          }
          checkedMap=true
        }
        const canvas=document.querySelector('.in-flight')
        const pin=document.querySelector('.in-destination')
        if(pin && !canvas){
          if(!targetAt){targetAt=performance.now();targetPin=pin}
          const rect=pin.getBoundingClientRect(), map=document.querySelector('#intro').getBoundingClientRect()
          if(pin!==targetPin || document.querySelectorAll('.in-destination').length!==1 ||
             Math.abs(rect.x+rect.width/2-map.x-map.width/2)>2 || Math.abs(rect.y+rect.height/2-map.y-map.height/2)>2 ||
             !pin.textContent.includes('Unser Haus')){document.body.dataset.result='failed-highlight';return}
        }
        if(canvas && !flightStart){
          flightStart=performance.now()
          if(!targetAt || flightStart-targetAt<900){document.body.dataset.result='failed-target-duration';return}
        }
        if(canvas?.dataset.revealed && !revealAt)revealAt=performance.now()-songStart
        if(canvas && canvas.style.opacity==='1' && canvas.getContext('2d').getImageData(5,5,1,1).data[3]) drawn=true
        if(document.querySelector('#intro.final.crew')){
          if(roomFrames || !crewFirst){document.body.dataset.result='failed-room-'+roomFrames;return}
          if(!arrived && (flightStart-mapStart<11800 || performance.now()-flightStart<9400 || performance.now()-crewFirst<3600)){
            document.body.dataset.result='failed-pace-'+[flightStart-mapStart,performance.now()-flightStart,performance.now()-crewFirst].join('-')
            return
          }
          if(plays!==(missing?0:block?2:1)){document.body.dataset.result='failed-plays-'+plays;return}
          if(!missing && !(revealAt>=21950 && revealAt<=22450)){document.body.dataset.result='failed-cue-'+revealAt;return}
          if(!arrived)arrived=performance.now()
          const elapsed=performance.now()-arrived
          const song=document.querySelector('#intro audio')
          if(song?.src!==window.DK_GROUP.media.music || document.querySelector('#intro iframe')){document.body.dataset.result='failed-player';return}
          const prop=document.querySelector('.crew-prop')
          if(!prop || !prop.style.width){if(elapsed>10800){document.body.dataset.result='missed-contact';return}continue}
          const photo=document.querySelector('#inCrewPic img')
          const scale=(getComputedStyle(photo).objectFit==='contain'?Math.min:Math.max)(photo.clientWidth/1672,photo.clientHeight/941)
          const svg=prop.querySelector('svg')
          const rect=photo.getBoundingClientRect()
          if(photo.naturalWidth!==1672 || photo.naturalHeight!==941){document.body.dataset.result='failed-photo';return}
          const tip=new DOMPoint(2,43).matrixTransform(svg.getScreenCTM())
          const headX=rect.left+rect.width*.5+(875-836)*scale
          const headY=rect.top+(rect.height-941*scale)*.46+271*scale
          if(Math.hypot(tip.x-headX,tip.y-headY)<2)hit=true
          const expectedWidth=3*Math.max(58,Math.min(230,216*scale))
          const style=getComputedStyle(svg)
          if(Math.abs(parseFloat(style.width)-expectedWidth)>2 || Math.abs(parseFloat(style.height)-expectedWidth*86/220)>2){document.body.dataset.result='failed-scale';return}
          if(elapsed<5000 || getComputedStyle(document.querySelector('#inCrewPic')).animationName!=='none'){
            document.body.dataset.result='failed-still';return
          }
          if(!hit && elapsed<10000)continue
          if(!hit || (block && !retried)){document.body.dataset.result='failed-contact';return}
          if(innerWidth===680){
            document.querySelector('#inCrew [data-x]').click()
            await wait();await wait()
            const stop=document.querySelector('.intro-outro')
            if(!stop||paused||song.currentTime<29){document.body.dataset.result='failed-outro';return}
            stop.click()
          }else document.querySelector('#intro .in-skip').click()
          await wait();await wait()
          if(drawn && paused && !document.querySelector('.arrival') && !document.querySelector('#intro') && !document.title.startsWith('error'))document.body.dataset.result='flight-ok'
          else document.body.dataset.result=drawn?'failed-close':'failed-frame'
          return
        }
      }
      document.body.dataset.result='failed-arrival'
      return
    }
    if(location.search==='?guest'){
      if(document.querySelector('#aramLink').hidden && document.querySelector('.home-ch-link') && !document.querySelector('.home-ch li') && !document.querySelector('.arrival-tasks') && !document.querySelector('.lan-wrap')&&location.hash==='#heute')document.body.dataset.result='guest-ok'
      location.hash='haus/kosten';await wait()
      if(document.querySelector('#houseLedger,.hk-tabs')||!document.querySelector('.house-hero'))document.body.dataset.result='failed-guest-house'
      return
    }
    const check=cond=>{if(!cond)throw Error(location.hash)}
    const fitStats=()=>[...document.querySelectorAll('.ranked-top,.ar-hero,.ar-kpis,.rk-nav,.ar-seg,.rk-list .ar-row,.rk-list .ar-label,.rk-list .ar-card,.versus,.league-form,.rk-more')].every(x=>x.scrollWidth<=x.clientWidth+1)
    const fitBoard=()=>[...document.querySelectorAll('.challenge,.ch-banner,.ch-tools,.ch-board,.ch-row,.ch-head,.ch-wait,.ch-hof')].every(x=>x.scrollWidth<=x.clientWidth+1)
    if(qualify){
      const find=q=>document.querySelector(q)
      try{
        location.hash='heute';await wait()
        const leads=Array.from(document.querySelectorAll('.home-ch li b'),b=>b.textContent).join()
        find('.home-ch-link').click();await wait()
        check(find('.ch-title h2').textContent==='Vorläufige Rangliste')
        check(leads==='NicoTest,Teddy,Lenny' && Array.from(document.querySelectorAll('.ch-row'),x=>x.dataset.chp).join()===leads)
        check(find('.ch-own strong').textContent==='Noch 41 Spiele' && !find('.ch-row.g1'))
        check(find('.ch-me .ch-meter i').style.width==='18%' && fitBoard())
        if(innerWidth<=740){
          const label=find('.ch-own-label').getBoundingClientRect()
          const value=find('.ch-own strong').getBoundingClientRect()
          check(value.left>=label.right && find('.ch-own').clientHeight<=90)
        }
        find('.ch-own').click()
        check(find('dialog[open] .ch-breakdown') && find('.ch-chart'))
        find('.ch-dlg [data-close]').click()
        find('[data-chinfo]').click()
        check(find('dialog[open] .ch-formula') && find('.ch-ex tbody').rows.length===3)
        find('.ch-how [data-close]').click()
        find('.ch-wait summary').click()
        check(find('.ch-wait[open] [data-chp=Mara]'))
        find('.ch-hof summary').click()
        check(document.querySelectorAll('.ch-hof[open] .ch-aw').length===9 && fitBoard())
        find('[data-chq=f]').click()
        check(!find('.ch-row') && find('.ch-empty') && find('.ch-own strong').textContent==='Noch 50 Spiele')
        check(find('.league-jump').getAttribute('href')==='#statistik/ch/flex')
        find('.ch-q [data-chq=s]').click()
        check(find('.league-numbers .ar-kpis dd').textContent==='54')
        find('.league-jump').click();await wait()
        check(location.hash==='#statistik/ch/solo' && find('[data-q=solo][aria-pressed=true]'))
        check(find('.league-numbers .ar-kpis dd').textContent==='54' && fitStats())
        check(find('.rk-list .ar-row').dataset.p==='Lenny')
        find('#rkSort').value='rate';find('#rkSort').onchange()
        check(find('.rk-list .ar-row').dataset.p==='Teddy' && fitStats())
        find('.rk-list .ar-row').click()
        check(find('dialog[open] .st-dlg .ar-kpis') && find('.rk-form-label .league-form'))
        find('.st-dlg [data-close]').click()
        find('[data-section=team]').click()
        check(!find('[data-rk-panel=team]').hidden && find('[data-rk-panel=overview]').hidden)
        find('[data-section=records]').click()
        check(!find('[data-rk-panel=records]').hidden && find('[data-rk-panel=records] .st-rec'))
        find('[data-section=overview]').click()
        find('[data-q=flex]').click()
        check(find('.st-empty') && !find('.rk-list') && location.hash==='#statistik/ch/flex')
        find('[data-period=lan]').click()
        check(find('.st-empty') && find('[data-period=lan][aria-pressed=true]'))
        find('[data-period=recent]').click()
        check(find('#altTg') && !find('#chaos') && fitStats())
        document.body.dataset.result='qualify-ok'
      }catch(e){document.body.dataset.result='failed-qualify';document.title=String(e.stack).split('\\n').slice(0,4).join(' ')}
      return
    }
    try{
     const toggle=document.querySelector('#viewSwitch')
     check(document.querySelector('#meName').textContent==='NicoTest')
     check(document.querySelector('#aramLink').hidden)
     check(!toggle.hidden && toggle.textContent==='Spieleransicht' && toggle.getAttribute('aria-pressed')==='true')
     check(location.hash==='#community' && !document.querySelector('.adm'))
     document.querySelector('#meBtn').click()
     check(!document.querySelector('#admLink'))
     document.querySelector('#profileSwitch').click()
     check(toggle.getAttribute('aria-pressed')==='false')
     location.hash='admin';await wait()
     check(document.querySelector('.adm'))
     check(document.querySelector('[data-extra]'))
     const banners=[...document.querySelectorAll('img.crew-src')]
     check(banners.length===2 && banners.every(x=>x.src===window.DK_GROUP.media.team))
     const portraits=['Juri','Sally','Jens','Lenny']
     const accounts={Sally:'DemoOne#EUW',Jens:'DemoTwo#EUW'}
     for(const name of portraits)check(document.querySelector('[data-pic='+name+']')?.closest('li').querySelector('.ava.pic')?.style.backgroundImage.includes(mediaURL(name)))
     for(const route of ['heute','duell','meilensteine','pickem','awards','kalender','programm','haus','hilfe','technik','kasse','rangliste','community','teams','statistik','aram','power-ranking','spielerkarten','essen','einkauf','mitfahrer','spiele','wrapped']){
      document.body.dataset.result='checking-'+route
      location.hash=route;await wait();check(document.querySelector('#view').innerText.length>10)
      if(route==='teams'){
       const rows=document.querySelectorAll('.lan-person')
       check(rows.length===17)
       for(const n of ['Juri','Sally','Jens'])check([...rows].filter(x=>x.textContent.includes(n)).length===1)
       rows.forEach(x=>{x.querySelector('input').checked=true;x.querySelector('select').value='fill'})
       document.querySelector('[data-do=roll]').click();check(document.querySelector('[data-do=begin]'))
      }
      const find=q=>document.querySelector(q)
      if(route==='haus'){
        const hk=id=>find('[data-hk="'+id+'"]')
        const input=(key,value)=>{find('.hk-form [name="'+key+'"]').value=value}
        const save=async()=>{
          find('.hk-form').requestSubmit();await wait()
          check(!find('#dlg').open)
        }
        check(find('.house-hero')&&find('.hk-tabs'))
        find('.hk-tabs a[href="#haus/kosten"]').click();await wait()
        check(hk('setup')&&!find('.house-hero')&&find('#hkRest').textContent.startsWith('0,00'))
        hk('setup').click()
        check(find('.hk-form [name=rent]').value===''&&find('.hk-form [name=n0]').value==='')
        input('rent','1.600');input('utilities','100')
        hk('full').click()
        await save()
        hk('rates').click()
        input('rate0','500');input('paidOn0','2026-03-16')
        input('rate1','1100');input('due1','2027-02-25')
        await save()
        check(find('.hk-rent').textContent.includes('16.03.2026') && find('.hk-rent').textContent.includes('25.02.2027'))
        check(find('.hk-rent progress').value===50000 && find('.hk-rent progress').max===160000)
        check(!hk('paid-0') && hk('paid-1'))
        const beforeRate=find('#hkRest').textContent
        hk('paid-1').click();await save()
        check(!hk('paid-1')&&find('.hk-rent').textContent.includes('vollständig bezahlt')&&find('#hkRest').textContent===beforeRate)
        hk('setup').click();check(!find('.hk-form [name=rent]'));await save()
        hk('rates').click();input('paidOn1','');await save()
        check(hk('paid-1')&&find('#hkRest').textContent===beforeRate)
        check([...document.querySelectorAll('.hk-rate-grid,.hk-rate,.hk-rent')].every(x=>x.scrollWidth<=x.clientWidth+1))
        hk('payment').click()
        input('amount','2300');input('note','AdminTestNotiz');input('person','Dany')
        await save()
        check(find('#hkRest').textContent.startsWith('600,00'))
        hk('shopping').click();input('amount','200');await save()
        check(find('#hkRest').textContent.startsWith('400,00'))
        hk('person-0').click();hk('plan').click();input('extra','40');await save()
        hk('person-0').click();hk('return').click()
        check(find('.hk-form [name=amount]').value==='40,00')
        input('amount','25');await save()
        check(find('#hkRest').textContent.startsWith('375,00'))
        hk('person-0').click();hk('text').click()
        check(find('.hk-form textarea').value.includes('15,00')&&!find('.hk-form textarea').value.includes('AdminTestNotiz'))
        find('.hk-form [data-dismiss]').click()
        hk('person-0').click();hk('return').click();await save()
        hk('mark-0').click();await save()
        check(hk('mark-0').getAttribute('aria-checked')==='true')
        hk('bookings').click();check(find('.hk-list').textContent.includes('AdminTestNotiz'))
        hk('edit-1').click();input('amount','150');await save()
        check(find('#hkRest').textContent.startsWith('410,00'))
        hk('people').click()
        check([...document.querySelectorAll('#houseLedger,.hk-person-main,.hk-top,.hk-list')].every(x=>x.scrollWidth<=x.clientWidth+1))
        find('#viewSwitch').click();await wait()
        check(!find('#houseLedger')&&!find('.hk-tabs:not([hidden])')&&find('.house-hero'))
        find('#viewSwitch').click();await wait()
        hk('share').click();await save()
        find('#viewSwitch').click();await wait()
        check(find('#houseLedger')&&!find('.hk-rent')&&!hk('rates')&&!hk('payment')&&!hk('setup')&&!hk('bookings')&&!hk('xlsx')&&hk('person-0'))
        hk('person-0').click()
        check(!hk('plan')&&!find('#dlg').textContent.includes('AdminTestNotiz'))
        find('.hk-form [data-dismiss]').click()
        find('#viewSwitch').click();await wait()
        hk('share').click();await save()
        check(!JSON.parse(localStorage.getItem('dk27-demo')).meta.houseCosts.overview)
        find('.hk-tabs a[href="#haus"]').click();await wait()
        check(find('.house-hero')&&!find('#houseLedger'))
      }

      if(route==='rangliste'){
        const checkLP=(text,games)=>{
          const btn=find('.legend [data-hi=Lenny]')
          check(btn.querySelector('b').textContent===text && btn.querySelector('small').textContent===games+' Sp.')
          check(find('[data-row=Lenny] [data-lp-total]').textContent.includes(text+' LP'))
        }
        checkLP('+4',2)
        find('#altTg').click();await wait()
        checkLP('+12',4)
        find('[data-cm=solo]').click();await wait()
        checkLP('+6',2)
        find('[data-cx=time]').click();await wait()
        checkLP('+6',2)
        find('[data-cm=flex]').click();await wait()
        checkLP('+6',2)
        find('[data-row=Lenny]').click();await wait()
        check(find('.rr-more table').textContent.includes('DemoAlt#456'))
        find('[data-row=Lenny]').click();await wait()
        find('#altTg').click();await wait()
        checkLP('−17',1)
        find('[data-cm=all]').click();await wait()
        find('[data-cx=games]').click();await wait()
        checkLP('+4',2)
        for(const [name,id] of Object.entries(accounts)){
          const row=find('[data-row='+name+']')
          check(row.querySelector('.rid').textContent.includes(id))
          check(hasChampion(row.querySelector('.ava'),name))
          row.querySelector('[data-acc]').click()
          check(find('#aMain').value===id)
          find('#aForm [data-close]').click()
        }
      }
      if(route==='teams'){
        find('#viewSwitch').click()
        check(!find('.lan-person'))
        find('#viewSwitch').click()
        check(find('.lan-person'))
      }
      if(route==='hilfe'){
        const summary=find('.quick-help summary')
        check(!find('.quick-help [open]'))
        summary.click()
        check(find('.quick-help [open] p') && !find('.quick-help').textContent.includes('Prediction Market'))
      }
      if(route==='heute'){
        check(!find('[data-home-task=vote]'))
        const leaders=()=>Array.from(document.querySelectorAll('.home-ch li'),row=>row.dataset.place+' '+row.querySelector('b').textContent).join(',')
        check(leaders()==='1 Lenny,1 Teddy,3 Nora')
        check(find('.home-ch-score').textContent.includes('56,00'))
        check(find('.home-ch').scrollWidth<=find('.home-ch').clientWidth+1)
        find('[data-home-q=f]').click()
        check(leaders()==='1 Jana,2 Teddy,3 Nora')
        find('.home-ch-link').click();await wait()
        check(location.hash==='#challenge' && find('.on[data-chq=f]') && find('.ch-row').dataset.chp==='Jana')
        location.hash='heute';await wait()
        check(find('[data-home-q=f]').getAttribute('aria-pressed')==='true')
        find('[data-home-q=s]').click()
        const task=find('[data-home-task=calendar]')
        check(task && !task.checked)
        task.click()
        find('[data-open-jam]').click()
        check(find('#jForm'))
        find('#jForm [data-close]').click()
        localStorage.setItem('dk27-sp',JSON.stringify({rt:'test',at:'demo',exp:Date.now()+3600e3}))
        find('#jamBtn').click()
        find('#jUrl').value='https://spotify.link/demo'
        find('#jForm').requestSubmit();await wait()
        check(find('.jt .song')?.textContent.includes('Jetzt') && find('.jt .nx')?.textContent.includes('Später'))
        window.noQueue=true
        find('#jamBtn').click();find('#spRetry').click();await wait()
        check(find('.jt .song')?.textContent.includes('Einzeltitel') && !find('.jt .nx'))
        check(find('#spInfo')?.innerText.includes('keinen nächsten Titel'))
        find('#jEnd').click();await wait()
        localStorage.removeItem('dk27-sp')
        check(!find('.jam'))
        location.hash='kalender';await wait()
        location.hash='heute';await wait()
        check(find('[data-home-task=calendar]').checked)
      }
      if(route==='statistik'){
        check(find('#vsStart') && find('.rk-list') && fitStats())
        check(find('[data-period=ch][aria-pressed=true]'))
        find('[data-q=flex]').click()
        check(find('.rk-list .ar-row') && fitStats())
        find('[data-section=team]').click()
        check(find('[data-rk-panel=team]:not([hidden]) .st-mx'))
        find('[data-section=overview]').click()
      }
      if(route==='aram'){
        for(let i=0;i<8&&!find('.ar-row');i++)await wait()
        const fits=()=>[...document.querySelectorAll('#chaos,.ar-card,.ar-seg,.ar-line,.ar-body,.ar-vs,.ar-matchup,.ar-hero')].every(x=>x.scrollWidth<=x.clientWidth+1)
        const choose=(sel,value)=>{const x=find(sel);x.value=value;x.dispatchEvent(new Event('change',{bubbles:true}))}
        check(find('.ar-badge').textContent.includes('Beispieldaten') && !find('#aramLink').hidden)
        check(document.querySelectorAll('.ar-row').length===17 && fits())
        find('.ar-accounts summary').click()
        check(document.querySelectorAll('.ar-account').length===17 && fits())
        const account=find('[data-ar-account=Lenny]')
        check(account.textContent.includes('DemoName#123')&&account.textContent.includes('DemoAlt#456'))
        for(const [name,id] of Object.entries(accounts)){
          const member=find('[data-ar-account='+name+']')
          check(member.textContent.includes(id) && hasChampion(member.querySelector('.ava'),name))
        }
        account.click()
        check(find('#aMain').value==='DemoName#123')
        find('#aForm [data-close]').click()
        find('.ar-accounts summary').click()
        choose('[data-filter=sort]','dpm')
        check(find('.ar-label span:nth-child(3)').textContent==='Schaden / Min.')
        const initial=find('.ar-kpis dd').textContent
        find('.ar-scope [value=lan]').click()
        check(find('.ar-kpis dd').textContent!==initial && fits())
        find('.ar-row[data-player=Juri]').click()
        check(find('.ar-identity h2').textContent==='Juri' && fits())
        const options=find('[data-filter=focus]').options
        choose('[data-filter=focus]',options[1].value)
        check(find('.ar-match') && document.querySelectorAll('.ar-values dd').length>=30)
        find('.ar-action').click()
        check(find('.ar-vs') && fits())
        choose('[data-filter=b]','Sally')
        find('[data-swap]').click()
        check(find('[data-filter=a]').value==='Sally')
        find('.ar-scope [value=challenge]').click()
        find('.ar-mode [value=against]').click()
        check(find('.ar-mode [value=against]').getAttribute('aria-pressed')==='true' && fits())
        find('.ar-tab [value=group]').click()
        check(find('.ar-matrix') && fits())
        find('.ar-matrix button[data-duo]').click()
        check(find('.ar-mode [value=with]').getAttribute('aria-pressed')==='true' && find('.ar-dual'))
        find('#viewSwitch').click()
        check(!find('#chaos') && !find('.ar-accounts') && find('#aramLink').hidden)
        await wait();check(location.hash==='#statistik')
        location.hash='aram';await wait()
        check(!find('#chaos') && location.hash==='#statistik')
        find('#viewSwitch').click()
      }
      if(route==='power-ranking'||route==='spielerkarten'){
        if(route==='spielerkarten'){
          await Promise.all(portraits.map(async name=>{
            const id=name.toLowerCase()
            const portrait=new Image()
            await new Promise((resolve,reject)=>{
              portrait.onload=resolve
              portrait.onerror=()=>reject(new Error('Foto fehlt: '+id))
              portrait.src=mediaURL(name)
            })
            check(portrait.naturalWidth===480 && portrait.naturalHeight===640)
            check(find('[data-pc='+id+'] .pc-art')?.style.backgroundImage.includes(mediaURL(name)))
          }))
          const pic=find('[data-pc=teddy] .pc-art')
          check(pic?.style.backgroundImage.includes('data:image/png'))
          check(!find('[data-pc=pia] .pc-art')?.style.backgroundImage)
        }
        find('#sampleSwitch').click()
        check(find('.sampleLabel')&&find(route==='power-ranking'?'.pr-pod':'[data-skill]'))
        if(route==='power-ranking'){
          for(const name of Object.keys(profileMains)){
            const member=[...document.querySelectorAll('.pr-who')].find(row=>row.textContent.trim()===name)
            check(hasChampion(member?.querySelector('.ava'),name))
          }
        }
        if(route==='spielerkarten'){
          check(find('[data-pc=juri] .pc-art')?.style.backgroundImage.includes(mediaURL('Juri')))
          location.hash='spieler/juri';await wait()
          check(find('.pd-card .pc-art')?.style.backgroundImage.includes(mediaURL('Juri')))
          find('#pdPng').click();await wait()
          check(find('.png-prev')?.src.startsWith('data:image/png'))
          find('.png-dlg [data-close]').click()
        }
      }
      if(route==='essen'){
        find('[data-meal]').click()
        find('#mDish').value='Testpasta'
        const [name,qty,unit,price]=document.querySelectorAll('.food-line input,.food-line select')
        name.value='Nudeln';name.oninput();qty.value='500';qty.oninput()
        check(unit.value==='g'&&price.value==='1,20')
        find('#mForm').requestSubmit();await wait()
      }
      if(route==='einkauf')check(find('.grocery')?.innerText.includes('Nudeln'))
      if(route==='mitfahrer'){
        const realNow=Date.now
        Date.now=()=>Date.parse('2026-12-20T19:00Z')
        find('#viewSwitch').click();find('#viewSwitch').click()
        const end=Date.parse('2027-01-03T17:00Z')
        check(+find('[data-prop=micha] .ride-clock .ocd')?.dataset.ot===end)
        check(find('[data-prop=micha] time')?.textContent.includes('18:00'))
        const read=()=>JSON.parse(localStorage.getItem('dk27-demo')).meta.votes.props
        const undo=()=>find('[data-id=old][data-pv=undo]')
        for(const [id,status] of [['first','yes'],['second','no'],['third','yes']]){
          const row=find('.prop.'+status+'[data-prop='+id+']')
          check(row && !row.querySelector('[data-pv],[data-pdel]'))
          check(row.querySelector('.prop-st').textContent.includes(status==='no'?'Kommt nicht mit':'Kommt mit'))
          check((getComputedStyle(row.querySelector('h2')).textDecorationLine==='line-through')===(status==='no'))
          check(row.scrollWidth<=row.clientWidth+1)
        }
        check(find('[data-prop=second] .t-n').textContent==='1 Nein' && find('[data-prop=third] .t-a').textContent==='1 Enthaltung')
        check(find('[data-prop=first] .t-n').textContent==='0 Nein' && find('[data-prop=old] .t-y').textContent==='1 Ja')
        find('#viewSwitch').click()
        check(!find('.prop-tally,.vote-progress,.prop .t-y,.prop .t-n,.prop .t-a'))
        check(find('.prop.open .prop-st').textContent==='Offen' && undo())
        check(find('.prop.yes .prop-st').textContent.includes('Kommt mit') && find('.prop.no .prop-st').textContent.includes('Kommt nicht mit'))
        find('#viewSwitch').click()
        check(find('.prop.open .prop-tally') && find('.prop.no .prop-tally') && find('.prop.yes .prop-tally'))
        check(find('.prop.open[data-prop=fourth]') && !find('[data-prop=gone]'))
        check(getComputedStyle(find('.prop.yes')).backgroundImage!==getComputedStyle(find('.prop.no')).backgroundImage)
        check(find('#nav > #gamesLink + #wrapLink:last-child'))
        check(!find('[data-id=missing]'))
        check(find('.props').scrollWidth<=find('.props').clientWidth+1)
        undo().click();find('#cNo').click()
        check(read().old.ballots[oldKey]==='y')
        undo().click();find('#cOk').click();await wait()
        check(!read().old.voted.NicoTest && read().old.ballots[oldKey]===null)
        check(read().old.voted.Pia && read().old.ballots[otherKey]==='n')
        check(read().missing.ballots[oldKey]==='y' && JSON.parse(localStorage.getItem('dk27-pv')).extra==='keep')
        find('[data-id=old][data-pv=y]').click();await wait()
        check(find('[data-id=old][data-pv=y].on'))
        find('[data-id=old][data-pv=y]').click();find('#cOk').click();await wait()
        check(!read().old.voted.NicoTest && read().old.ballots[otherKey]==='n')
        find('#pNew').click();find('#prName').value='Neu';find('#prForm').requestSubmit();await wait()
        const fresh=Object.keys(read()).find(id=>read()[id].name==='Neu')
        check(find('[data-id='+fresh+'][data-pv=y].on'))
        find('[data-id='+fresh+'][data-pv=undo]').click();find('#cOk').click();await wait()
        check(!read()[fresh].voted.NicoTest)
        check(read()[fresh].deadline-read()[fresh].at===14*86400e3)
        check(+find('[data-prop='+fresh+'] .ocd').dataset.ot===read()[fresh].deadline)
        Date.now=()=>end
        for(let i=0;i<5 && find('[data-prop=micha].open');i++)await wait()
        check(find('[data-prop=micha].no') && !find('[data-id=micha]'))
        check(find('[data-prop='+fresh+'].open'))
        Date.now=realNow
        for(const k in decisions)check(JSON.stringify(read()[k])===JSON.stringify(decisions[k]))
      }
      if(route==='spiele'){
        find('#gameAdd').click()
        find('#gameForm [name=title]').value='LAN-Test'
        find('#gameForm').requestSubmit();await wait()
        check(!find('.play-card .game-tags') && !find('.play-card p:empty'))
        find('[data-ga=join]').click();await wait()
        check(find('[data-ga=join]').textContent.includes('1'))
      }
      if(route==='wrapped')check(find('.wrap-cover'))
     }
     if(!document.title.startsWith('error'))document.body.dataset.result='admin-ok'
    }catch(e){document.body.dataset.result='failed-'+location.hash;document.title=String(e.stack).split('\\n').slice(0,4).join(' ')}
   })`)
  if(path==='lan/aram-sky.svg')return res.writeHead(200,{'Content-Type':'image/svg+xml'}).end(await readFile(path))
  if(path==='lan/challenge-coast.svg')return res.writeHead(200,{'Content-Type':'image/svg+xml'}).end(await readFile(path))
  if(path==='leaflet.css')return res.writeHead(200,{'Content-Type':'text/css'}).end('')
  if(!files.includes(path))return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':type,'Content-Security-Policy':"default-src 'self' data: blob: 'unsafe-inline'"}).end(await readFile(path))
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 try{
  for(const [user,size] of [['gate','390,844'],['mobile','390,844'],['admin','390,844'],['admin','1440,960'],['guest','390,844'],['qualify','320,720'],['qualify','768,900'],['qualify','1440,960'],['welcome','390,844'],['flight','390,844'],['flight','680,840'],['flight','800,800'],['flight','1440,960']]){
   const {stdout}=await promisify(execFile)(chrome,['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--window-size='+size,'--virtual-time-budget=50000','--dump-dom','http://127.0.0.1:'+server.address().port+root+'?'+user+'#admin'],{timeout:25000,maxBuffer:4000000})
   assert.equal(stdout.match(/data-result="([^"]+)"/)?.[1],user+'-ok',size+' '+stdout.match(/<title>(.*?)<\/title>/)?.[1])
  }
 }finally{server.close()}
})
