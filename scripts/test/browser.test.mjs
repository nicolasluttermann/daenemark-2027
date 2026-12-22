import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {createHash,pbkdf2Sync} from 'node:crypto'
import {existsSync} from 'node:fs'
const chrome=['/usr/bin/google-chrome','/usr/lib/chromium/chromium'].find(p=>existsSync(p))
test('Browser · Spieleransicht als Standard, Musikeinsatz, To-dos, Begrüßung, Hausflug, Mitfahrer, Navigation, Kochplan, Spiele, Rollen, Vorschau und Gast',{skip:!chrome,timeout:60000},async()=>{
 const root='/daenemark-2027/'
 const files=['intro.bundle.js','app.bundle.js','style.css','index.html','lan/app.css','lan/aram.css','lan/aram.mjs','lan/aram-ui.mjs','lan/install.js','manifest.webmanifest','sw.js']
 const hash=createHash('sha256').update('check|demo').digest('hex')
 const server=createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname.slice(root.length)||'index.html'
  const type=path.endsWith('.js')||path.endsWith('.mjs')?'text/javascript':path.endsWith('.css')?'text/css':'text/html'
  if(path==='sync-test')return setTimeout(()=>res.writeHead(200,{'Cache-Control':'no-store'}).end('ok'),125)
  if(path==='config.js')return res.writeHead(200,{'Content-Type':type}).end(`
   localStorage.setItem('dk27-intro','1')
   window.LAN_CONFIG={passCheck:'${hash}'}
   localStorage.setItem('dk27-auth',JSON.stringify(location.search==='?guest'?{guest:true}:{key:'demo',name:'Nicolas',pwv:'fixture'}))
   const mobile=location.search==='?mobile'
   if(mobile){
     Object.defineProperty(navigator,'maxTouchPoints',{value:5})
     Object.defineProperty(navigator,'geolocation',{value:null,configurable:true})
     const realMatch=window.matchMedia.bind(window)
     window.matchMedia=q=>q.includes('prefers-reduced-motion')?{matches:true}:realMatch(q)
   }
   const welcome=location.search==='?welcome'
   if(welcome) localStorage.setItem('dk27-auth',JSON.stringify({key:'demo'}))
   const oldKey='a'.repeat(24), otherKey='b'.repeat(24)
   const past=Date.parse('2026-12-18T10:00:00+01:00')
   const sample={name:'Testperson',by:'Paul',at:past,state:'open',voted:{Nicolas:true,Paul:true},ballots:{[oldKey]:'y',[otherKey]:'n'}}
   const nomination={...sample,by:'Nicolas'}
   const decisions={
     fourth:{...nomination,name:'Später',at:past+4},
     second:{...nomination,name:'Zwei',at:past+2},
     gone:{...nomination,name:'Zurückgezogen',state:'gone',at:past},
     mewes:{...sample,name:'Mitfahrt',by:'Mewes',at:Date.parse('2026-12-20T13:00Z')},
     first:{...nomination,name:'Justus',at:past+1,ballots:{[oldKey]:'y',[otherKey]:null}},
     third:{...nomination,name:'Drei',at:past+3,ballots:{[oldKey]:'a'}}
   }
   localStorage.setItem('dk27-pv',JSON.stringify({old:oldKey,extra:'keep'}))
   const challenge={updatedAt:123,main:{},p:{}}
   const qualify=location.search==='?qualify'
   if(qualify){
     Date.now=()=>Date.parse('2027-01-08T11:00Z')
     challenge.updatedAt=Date.now()
     for(const [name,played,wins] of [['Lasse',41,20],['Nicolas',9,8],['Timmy',4,4],['Matze',0,0]]){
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
     for(const [name,solo,flex] of [['Lasse',34,8],['Timmy',34,40],['Nils',26,30],['Jojo',23,46],['Paul',49,49]]){
       challenge.main[name]=name
       const matches=q=>Array.from({length:name==='Paul'?49:50},(_,i)=>
         [name+q+i,q,Date.parse('2026-12-20T01:00Z')/1000+i*1800,+(i<(q==='s'?solo:flex)),'Sion',2,1,3].join(','))
       challenge.p[name]={m:[...matches('s'),...matches('f')].join(';')}
     }
   }
   localStorage.setItem('dk27-demo',JSON.stringify({fun:welcome?{people:['Justus','Sammy','Jannes'],pw:{Paul:{s:'fixture',h:'${pbkdf2Sync("demo-pass","fixture",150000,32,"sha256").toString("hex")}'}}}:location.search==='?admin'?{pw:{Nicolas:{h:'fixture'}},riot:{Lasse:'DemoName#123'},alts:{Lasse:['DemoAlt#456']}}:{},meta:{'pic-lasse':{d:'old',at:1,by:'Nicolas'},challenge,votes:{props:{...decisions,old:sample,missing:{...sample,name:'Andere Person'}}}}}))
   window.addEventListener('error',e=>document.title='error '+e.message)
   window.addEventListener('load',async()=>{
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
      if(find('#intro') || find('.arrival') || !localStorage.getItem('dk27-flight-mobile-v1-Nicolas')){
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
         !find('[data-n=Lasse] .art')?.style.backgroundImage.includes('Rumble_0.jpg') ||
         !find('[data-n=Justus] .art')?.style.backgroundImage.includes('Belveth_0.jpg') ||
         !find('[data-n=Sammy] .art')?.style.backgroundImage.includes('sammy-trikot.webp') ||
         !find('[data-n=Jannes] .art')?.style.backgroundImage.includes('jannes-trikot.webp')){
        document.body.dataset.result='failed-new-players';return
      }
      for(const player of ['Justus','Sammy','Jannes']){
        find('[data-n='+player+']').click()
        if(!find('#psForm h2')?.textContent.includes(player) || !find('#psBack')){
          document.body.dataset.result='failed-first-login';return
        }
        find('#psBack').click()
      }
      find('[data-n=Paul]').click()
      find('#plPw').value='demo-pass'
      find('#plForm').requestSubmit()
      // Virtual time runs faster than the separate Web Crypto worker.
      for(let i=0;i<16 && !find('.in-skip');i++){await fetch('./sync-test');await wait()}
      if(!find('.in-skip') || find('.arrival')){document.body.dataset.result=find('.arrival')?'failed-early':find('#plErr')?.textContent?'failed-login':find('dialog[open]')?'failed-pending':'failed-no-intro';return}
      find('.in-skip').click()
      await wait();await wait()
      if(find('.arrival p')?.textContent!=='Warst du heute schon getiltet?' || find('#intro')){document.body.dataset.result='failed-popup';return}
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
      let roomFrames=0, crewFirst=0, flightStart=0, mapStart=performance.now()
      const drawImage=CanvasRenderingContext2D.prototype.drawImage
      CanvasRenderingContext2D.prototype.drawImage=function(image,...rest){
        if(image.src?.endsWith('/img/haus-raum.jpg'))roomFrames++
        if(image.src?.endsWith('/img/pyo-dk2027-v4.webp?v=91') && !crewFirst)crewFirst=performance.now()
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
          if(!song?.src.endsWith('/audio/DK2027-Krieger-Intro.mp3?v=2') || document.querySelector('#intro iframe')){document.body.dataset.result='failed-player';return}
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
        check(leads==='Nicolas,Timmy,Lasse' && Array.from(document.querySelectorAll('.ch-row'),x=>x.dataset.chp).join()===leads)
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
        check(find('.ch-wait[open] [data-chp=Matze]'))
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
        check(find('.rk-list .ar-row').dataset.p==='Lasse')
        find('#rkSort').value='rate';find('#rkSort').onchange()
        check(find('.rk-list .ar-row').dataset.p==='Timmy' && fitStats())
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
     check(document.querySelector('#meName').textContent==='Nicolas')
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
     check(banners.length===2 && banners.every(x=>x.src.endsWith('/img/pyo-dk2027-v4.webp?v=91')))
     const portraits=['Justus','Sammy','Jannes','Lasse']
     const accounts={Sammy:'Proteintoaster#EUW',Jannes:'JumpFroggi#EUW'}
     for(const name of portraits)check(document.querySelector('[data-pic='+name+']')?.closest('li').querySelector('.ava.pic')?.style.backgroundImage.includes(name.toLowerCase()+'-trikot.webp'))
     for(const route of ['heute','duell','meilensteine','pickem','awards','kalender','programm','haus','hilfe','technik','kasse','rangliste','community','teams','statistik','aram','power-ranking','spielerkarten','essen','einkauf','mitfahrer','spiele','wrapped']){
      document.body.dataset.result='checking-'+route
      location.hash=route;await wait();check(document.querySelector('#view').innerText.length>10)
      if(route==='teams'){
       const rows=document.querySelectorAll('.lan-person')
       check(rows.length===17)
       for(const n of ['Justus','Sammy','Jannes'])check([...rows].filter(x=>x.textContent.includes(n)).length===1)
       rows.forEach(x=>{x.querySelector('input').checked=true;x.querySelector('select').value='fill'})
       document.querySelector('[data-do=roll]').click();check(document.querySelector('[data-do=begin]'))
      }
      const find=q=>document.querySelector(q)
      if(route==='rangliste'){
        for(const [name,id] of Object.entries(accounts)){
          const row=find('[data-row='+name+']')
          check(row.querySelector('.rid').textContent.includes(id))
          check(row.querySelector('.ava.pic').style.backgroundImage.includes(name.toLowerCase()+'-trikot.webp'))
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
        check(leaders()==='1 Lasse,1 Timmy,3 Nils')
        check(find('.home-ch-score').textContent.includes('56,00'))
        check(find('.home-ch').scrollWidth<=find('.home-ch').clientWidth+1)
        find('[data-home-q=f]').click()
        check(leaders()==='1 Jojo,2 Timmy,3 Nils')
        find('.home-ch-link').click();await wait()
        check(location.hash==='#challenge' && find('.on[data-chq=f]') && find('.ch-row').dataset.chp==='Jojo')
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
        const account=find('[data-ar-account=Lasse]')
        check(account.textContent.includes('DemoName#123')&&account.textContent.includes('DemoAlt#456'))
        for(const [name,id] of Object.entries(accounts))check(find('[data-ar-account='+name+']').textContent.includes(id))
        account.click()
        check(find('#aMain').value==='DemoName#123')
        find('#aForm [data-close]').click()
        find('.ar-accounts summary').click()
        choose('[data-filter=sort]','dpm')
        check(find('.ar-label span:nth-child(3)').textContent==='Schaden / Min.')
        const initial=find('.ar-kpis dd').textContent
        find('.ar-scope [value=lan]').click()
        check(find('.ar-kpis dd').textContent!==initial && fits())
        find('.ar-row[data-player=Justus]').click()
        check(find('.ar-identity h2').textContent==='Justus' && fits())
        const options=find('[data-filter=focus]').options
        choose('[data-filter=focus]',options[1].value)
        check(find('.ar-match') && document.querySelectorAll('.ar-values dd').length>=30)
        find('.ar-action').click()
        check(find('.ar-vs') && fits())
        choose('[data-filter=b]','Sammy')
        find('[data-swap]').click()
        check(find('[data-filter=a]').value==='Sammy')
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
              portrait.src='img/'+id+'-trikot.webp'
            })
            check(portrait.naturalWidth===480 && portrait.naturalHeight===640)
            check(find('[data-pc='+id+'] .pc-art')?.style.backgroundImage.includes(id+'-trikot.webp'))
          }))
          const pic=find('[data-pc=timmy] .pc-art')
          check(pic?.style.backgroundImage.includes('data:image/png'))
          check(!find('[data-pc=paul] .pc-art')?.style.backgroundImage)
        }
        find('#sampleSwitch').click()
        check(find('.sampleLabel')&&find(route==='power-ranking'?'.pr-pod':'[data-skill]'))
        if(route==='spielerkarten'){
          check(find('[data-pc=justus] .pc-art')?.style.backgroundImage.includes('justus-trikot.webp'))
          location.hash='spieler/justus';await wait()
          check(find('.pd-card .pc-art')?.style.backgroundImage.includes('justus-trikot.webp'))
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
        check(+find('[data-prop=mewes] .ride-clock .ocd')?.dataset.ot===end)
        check(find('[data-prop=mewes] time')?.textContent.includes('18:00'))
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
        check(!read().old.voted.Nicolas && read().old.ballots[oldKey]===null)
        check(read().old.voted.Paul && read().old.ballots[otherKey]==='n')
        check(read().missing.ballots[oldKey]==='y' && JSON.parse(localStorage.getItem('dk27-pv')).extra==='keep')
        find('[data-id=old][data-pv=y]').click();await wait()
        check(find('[data-id=old][data-pv=y].on'))
        find('[data-id=old][data-pv=y]').click();find('#cOk').click();await wait()
        check(!read().old.voted.Nicolas && read().old.ballots[otherKey]==='n')
        find('#pNew').click();find('#prName').value='Neu';find('#prForm').requestSubmit();await wait()
        const fresh=Object.keys(read()).find(id=>read()[id].name==='Neu')
        check(find('[data-id='+fresh+'][data-pv=y].on'))
        find('[data-id='+fresh+'][data-pv=undo]').click();find('#cOk').click();await wait()
        check(!read()[fresh].voted.Nicolas)
        check(read()[fresh].deadline-read()[fresh].at===14*86400e3)
        check(+find('[data-prop='+fresh+'] .ocd').dataset.ot===read()[fresh].deadline)
        Date.now=()=>end
        for(let i=0;i<5 && find('[data-prop=mewes].open');i++)await wait()
        check(find('[data-prop=mewes].no') && !find('[data-id=mewes]'))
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
  if(path==='audio/DK2027-Krieger-Intro.mp3')return res.writeHead(200,{'Content-Type':'audio/mpeg'}).end(await readFile(path))
  if(path==='img/haus-raum.jpg')return res.writeHead(200,{'Content-Type':'image/jpeg'}).end(await readFile(path))
  if(path==='lan/aram-sky.svg')return res.writeHead(200,{'Content-Type':'image/svg+xml'}).end(await readFile(path))
  if(path==='lan/challenge-coast.svg')return res.writeHead(200,{'Content-Type':'image/svg+xml'}).end(await readFile(path))
  if(path==='leaflet.css')return res.writeHead(200,{'Content-Type':'text/css'}).end('')
  if(['img/pyo-dk2027-v4.webp','img/justus-trikot.webp','img/sammy-trikot.webp','img/jannes-trikot.webp','img/lasse-trikot.webp'].includes(path))return res.writeHead(200,{'Content-Type':'image/webp'}).end(await readFile(path))
  if(!files.includes(path))return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':type,'Content-Security-Policy':"default-src 'self' data: 'unsafe-inline'"}).end(await readFile(path))
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 try{
  for(const [user,size] of [['mobile','390,844'],['admin','390,844'],['admin','1440,960'],['guest','390,844'],['qualify','320,720'],['qualify','768,900'],['qualify','1440,960'],['welcome','390,844'],['flight','390,844'],['flight','680,840'],['flight','800,800'],['flight','1440,960']]){
   const {stdout}=await promisify(execFile)(chrome,['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--window-size='+size,'--virtual-time-budget=50000','--dump-dom','http://127.0.0.1:'+server.address().port+root+'?'+user+'#admin'],{timeout:25000,maxBuffer:4000000})
   assert.equal(stdout.match(/data-result="([^"]+)"/)?.[1],user+'-ok',size+' '+stdout.match(/<title>(.*?)<\/title>/)?.[1])
  }
 }finally{server.close()}
})
