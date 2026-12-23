// Intro: Karte von Kiel zum Haus, Kamerafahrt, danach Zukunftsbild mit „Warriors“
import L from 'leaflet';

const HOUSE = window.DK_GROUP.info.house;
const KIEL = [54.3233, 10.1228];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Gemeinsame Fluglinie ab Kiel. Weder GPS-Abfrage noch externer Routendienst.
function flightArc(start,end) {
  const pts=Array.from({length:81},(_,i)=>{
    const t=i/80, bend=4*t*(1-t);
    return [start[0]+(end[0]-start[0])*t+.094*bend,
            start[1]+(end[1]-start[1])*t+.126*bend];
  });
  return {pts};
}
const VOCAL_MS=22000, APPROACH_MS=9850, ARRIVAL_MS=550, DISSOLVE_MS=4000, AUDIO_MS=36000;
const OVERVIEW_MS=2400, ROUTE_END_MS=5900;
const APPROACH_AT=VOCAL_MS-APPROACH_MS;
const smoothStep=t=>t*t*(3-2*t);

// The vocal cue sits halfway through the dissolve. The track fades out at 36s.
let stopOutro;
// Keep the camera moving silently when playback is blocked or fails.
function soundtrack(el) {
  const audio=el.querySelector('audio'), button=el.querySelector('#inPlay');
  let started=false, stopped=false, playing=false, last=0, anchor=0, pending=false;
  function silent() {
    playing=false;
    anchor=performance.now()-last;
  }
  function position() {
    const now=performance.now();
    if(playing) {
      const ms=audio.currentTime*1000;
      if(ms>last) { last=ms; anchor=now-last; }
      // A stalled media request must never trap the visitor in the intro.
      if(now-anchor-last>1600) {
        silent();
        audio.pause();
        update();
      }
    } else if(started) last=Math.max(last,now-anchor);
    return last;
  }
  function update() {
    button.hidden=stopped || !started || pending || audio.ended || !!audio.error;
    button.textContent=playing && !audio.muted ? 'Ton aus' : '▶ Ton an';
  }
  async function play() {
    if(pending || stopped || audio.ended || audio.error)return;
    pending=true;
    update();
    try {
      const at=position();
      if(at>=AUDIO_MS) { stopped=true; return; }
      if(at>30)audio.currentTime=at/1000;
      await audio.play();
      if(stopped) { audio.pause(); return; }
      // A late tap or download joins the running sequence at its current position.
      const target=position();
      if(target>=AUDIO_MS) { audio.pause(); stopped=true; return; }
      if(Math.abs(target-audio.currentTime*1000)>120)audio.currentTime=target/1000;
      playing=true;
      anchor=performance.now()-last;
    } catch {
      silent();
    } finally { pending=false; update(); }
  }
  button.onclick=()=>{
    if(!playing)play();
    else { audio.muted=!audio.muted; update(); }
  };
  audio.onended=audio.onerror=()=>{ silent(); button.hidden=true; };
  return {
    position,
    start(at=0) {
      if(started || stopped)return;
      started=true;
      last=at;
      silent();
      play();
    },
    continueOutro() {
      if (!playing || audio.muted || audio.ended || audio.error) return this.stop();
      // Keep the same decoder and playback position. No second play() on mobile.
      const stop = document.createElement('button');
      stop.type = 'button';
      stop.className = 'btn ghost sm intro-outro';
      stop.textContent = 'Musik stoppen';
      const finish = () => {
        clearTimeout(timeout);
        stop.remove();
        audio.onended = audio.onerror = null;
        stopOutro = null;
        this.stop();
      };
      const timeout = setTimeout(finish, Math.max(0,AUDIO_MS-audio.currentTime*1000)+1800);
      stopOutro = stop.onclick = audio.onended = audio.onerror = finish;
      // A detached playing element is retained until ended or explicit stop.
      document.body.appendChild(stop);
    },
    stop() {
      stopped=true;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      update();
    }
  };
}

// Schematische Küste für den Flug, wenn der Kartenanbieter nicht erreichbar ist.
// Die Linie, die Kamera und die Uhr für den Musikeinsatz laufen unverändert weiter.
function drawLocalCoast(map) {
  map.getContainer().classList.add('in-coast');
  const land = [
    [[51,3],[53.4,6],[53.7,8],[53.9,8.7],[54.32,8.6],[54.55,9],[54.9,8.65],
      [55.35,8.67],[55.49,8.34],[55.55,8.09],[56.05,8.16],[56.53,8.12],
      [57.1,8.63],[57.21,9.54],[57.58,10.06],[57.73,10.64],[57.28,10.51],
      [56.56,10.26],[56.46,10.95],[56.1,10.74],[56.17,10.19],[55.82,10.04],
      [55.62,9.73],[55.51,9.46],[55.17,9.65],[54.88,9.49],[54.73,9.99],
      [54.51,10.03],[54.35,10.14],[54.4,10.76],[54.2,11.06],[53.97,10.83],
      [54.17,12.1],[54.43,13.4],[54,14.4],[54.3,17],[52,20],[47,20],[47,3]],
    [[55.53,9.73],[55.62,10.34],[55.46,10.79],[55.12,10.77],[55.05,10.26],[55.31,9.85]],
    [[55.7,10.92],[55.97,11.65],[55.81,12.04],[56.12,12.33],[55.68,12.61],
      [55.28,12.4],[54.98,12.12],[55.14,11.7],[55.21,11.26]],
    [[54.91,11],[54.98,11.85],[54.77,12.18],[54.65,11.47]],
    [[55.4,12.83],[56.18,12.56],[56.7,12.66],[57.61,11.8],[58.7,11.2],
      [62,11.2],[62,21],[56.2,16],[55.53,14.35],[55.38,13.52]]
  ];
  for (const shape of land) {
    L.polygon(shape,{interactive:false,weight:1.5,color:'#5babb2',opacity:.68,
      fillColor:'#266265',fillOpacity:.46}).addTo(map).bringToBack();
  }
}

function addFlightMap(map) {
  // Fehlerseiten können selbst PNGs sein. Nur erfolgreiche Bildantworten anzeigen.
  const pending=new WeakMap();
  const tiles=new L.GridLayer({
    maxZoom:19, updateWhenIdle:true, updateWhenZooming:false, keepBuffer:1,
    attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>-Mitwirkende'
  });
  const fallback=()=>{
    if(!map.hasLayer(tiles))return;
    map.removeLayer(tiles);
    drawLocalCoast(map);
  };
  tiles.on('tileunload',({tile})=>pending.get(tile)?.abort());
  tiles.createTile=({z,x,y},done)=>{
    const tile=document.createElement('img');
    tile.alt='';
    const controller=new AbortController();
    const {signal}=controller;
    pending.set(tile,controller);
    const timeout=setTimeout(fallback,5000);
    signal.addEventListener('abort',()=>clearTimeout(timeout),{once:true});
    const load=async()=>{
      let url;
      try {
        // Nur für die öffentlichen Kartenausschnitte die Herkunfts-Domain senden.
        const res=await fetch(`https://tile.openstreetmap.org/${z}/${x}/${y}.png`,{
          referrerPolicy:'strict-origin-when-cross-origin',credentials:'omit',signal
        });
        if(!res.ok || !res.headers.get('content-type')?.startsWith('image/png'))throw Error('Karte nicht verfügbar');
        const image=await res.blob();
        if(signal.aborted)return;
        url=URL.createObjectURL(image);
        tile.src=url;
        await tile.decode();
        if(!signal.aborted)done(null,tile);
      } catch {
        if(!signal.aborted)fallback();
      } finally {
        clearTimeout(timeout);
        pending.delete(tile);
        if(url)URL.revokeObjectURL(url);
      }
    };
    load();
    return tile;
  };
  tiles.addTo(map);
}


function css() {
  return new Promise((res) => {
    if (document.getElementById('lfcss')) return res();
    const l = document.createElement('link'); l.id = 'lfcss'; l.rel = 'stylesheet'; l.href = 'leaflet.css?v=1';
    l.onload = l.onerror = () => res(); document.head.appendChild(l); setTimeout(res, 3000);
  });
}
// Courtyard, roof, French doors and garden in metres. Only create a graphics
// context for the intro. The small Canvas renderer also works without WebGL.
function houstrupScene(){
  const surface=document.createElement('canvas');
  let gl,disposed=false,draw,fence,issued=0,limit=2048000;
  // Do not queue stale views behind a slow GPU. Only lower the render
  // resolution of the exterior, never the map, the controls or the crew.
  function busy(){
    if(!gl || !fence || gl.isContextLost())return false;
    if(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return true;
    gl.deleteSync(fence);fence=null;
    const elapsed=performance.now()-issued;
    if(elapsed>55)limit=Math.max(110000,Math.min(limit,surface.width*surface.height*.60));
    return false;
  }
  function stop(){
    if(disposed)return;
    disposed=true;draw=null;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();gl=null;
  }
  Promise.all(['haus','himmel','boden','birken'].map(name=>{
    const im=new Image();im.decoding='async';im.src=window.DK_GROUP.media[name];
    return im.decode().then(()=>im);
  })).then(images=>{
    if(disposed)return;
    gl=surface.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'default'});
    if(!gl)return;
    const program=gl.createProgram();
    function shader(type,code){
      const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(program,s);gl.deleteShader(s);
    }
    shader(gl.VERTEX_SHADER,`#version 300 es
    precision highp float;
    layout(location=0) in vec3 p;
    layout(location=1) in vec2 uv;
    layout(location=2) in vec3 tint;
    layout(location=3) in float mat;
    uniform mat3 basis;
    uniform vec3 eye;
    uniform vec2 lens;
    out vec2 tex;
    out vec3 world,paint;
    flat out int kind;
    void main(){
      tex=uv;paint=tint;world=p;
      kind=int(mat);
      vec3 v=basis*(p-eye);
      if(kind==-1){
        world=vec3(p.xy/lens,1.)*basis;
        gl_Position=vec4(p.xy,.999999,1.);
      }else gl_Position=vec4(v.xy*lens,v.z*1.0003-.08,v.z);
    }`);
    shader(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    uniform sampler2D facade,sky,ground,leaves,shade;
    uniform vec3 eye;
    uniform vec2 pixel;
    in vec2 tex;
    in vec3 world,paint;
    flat in int kind;
    out vec4 result;
    vec3 tiles(vec2 p,vec2 origin){
      return textureGrad(ground,origin+.002+.496*fract(p),.496*dFdx(p),.496*dFdy(p)).rgb;
    }
    void main(){
      vec2 pos=gl_FragCoord.xy*pixel-.5;
      float edge=1.-dot(pos,pos)*.57;
      vec3 c=paint;
      float d=distance(eye,world);
      if(kind==-1){
        vec3 ray=normalize(world);
        vec2 st=vec2(.5+atan(ray.x,ray.z)*.412,.79-asin(ray.y)*.86);
        c=texture(sky,st).rgb;
        c=mix(c,vec3(.11,.18,.31),smoothstep(.72,.93,ray.y));
        c=mix(c,vec3(.24,.283,.26),smoothstep(.926,1.02,st.y));
        result=vec4(c*edge,1.);return;
      }else if(kind==1){
        c*=texture(facade,tex).rgb;
      }else if(kind==2){
        vec2 uv=vec2(.5+(tex.x-.5)*mix(.902,.996,tex.y),mix(.133,.482,tex.y));
        c*=texture(facade,uv).rgb;
        c+=vec3(.09,.16,.24)*pow(clamp((eye.y-3.)/12.,0.,1.),1.2)*smoothstep(.042,.12,c.b-c.r);
      }else if(kind==3){
        vec2 q=world.xz;
        vec3 lawn=tiles(q/5.,vec2(0));
        vec3 variation=texture(ground,fract(q/31.)*.48+.01).rgb;
        vec3 pebbles=tiles(q/3.3,vec2(.5,0));
        float r=length((q+vec2(.7,8.))*vec2(.69,1.));
        float drive=min(r-9.4,abs(q.x-1.-.013*(q.y+17.)*(q.y+17.))-2.3);
        float gravel=1.-smoothstep(-.4,.4,drive+.66*(variation.r-.5)+.28*(lawn.g-.5));
        if(q.y>0.)gravel=0.;
        float hedges=.5+.5*sin(q.y*.7+q.x*.14+variation.g);
        c=mix(lawn*vec3(.55,.53,.52)+vec3(.045,.065,.089),pebbles*vec3(.59,.57,.60),gravel);
        c*=.74+variation.g*.47+hedges*.15;
        if(q.y>18.)c*=vec3(1.+.21*sin(q.y*.31),1.+.18*cos(q.y*.36),.95);
        if(q.y<-3.97 && q.y>-10.4 && abs(q.x)<1.36)c*=.85;
        if(abs(q.y+28.)<3.)c=pebbles*vec3(.26,.32,.4);
        if(abs(q.y+28.)<.08 && fract(q.x*.16)<.52)c+=.28;
        if(abs(abs(q.y+28.)-2.8)<.05)c+=.2;
        c*=texture(shade,(q+vec2(50.,40.))*.01).rgb;
      }else if(kind==4){
        c*=tiles(tex,vec2(0,.5))*texture(shade,(world.xz+vec2(50.,40.))*.01).rgb;
        c+=vec3(.52,.265,.073)*exp(-abs(world.z)*.68-abs(world.x)*.59);
        c+=vec3(.35,.15,.043)*exp(-1.35*length(vec2(abs(world.x)-1.6,world.z+.28)));
      }else if(kind==5){
        c*=tiles(tex,vec2(.5));
      }else if(kind==6){
        vec4 leaf=texture(leaves,tex);
        float detail=leaf.g-leaf.b;
        if(leaf.r>.31 && detail<.065 && leaf.b>.29)discard;
        if(leaf.r>.58 && detail<.18)discard;
        if(leaf.a<.73)discard;
        c*=min(leaf.rgb,vec3(.50,.515,.44))*vec3(.79,.86,.9)+vec3(.015,.043,.066);
      }else if(kind==7){
        c*=texture(facade,tex).rgb*(.5+.5*exp(-.4*world.z));
      }else if(kind==8){
        float a=pow(max(0.,1.-2.*length(tex-.5)),3.)*.52;
        result=vec4(c*a,1.);return;
      }
      float mist=1.-exp(-.000069*d*d);
      vec3 haze=mix(vec3(.38,.435,.52),vec3(.75,.55,.45),clamp(.4-world.x*.013,0.,1.));
      result=vec4(mix(c,haze,mist*.63)*edge,1.);
    }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const data=[],halos=[];
    const X=x=>(x-1082)/90,Y=y=>(664-y)/96+.085;
    const uv=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
    const photo=(a,b,c,d)=>uv(a/2172,b/724,c/2172,d/724);
    const full=uv(0,0,1,1);
    function quad(m,xyz,st=full,tint=1){
      const out=m===8?halos:data;
      const color=typeof tint==='number'?[tint,tint,tint]:tint;
      for(const i of [0,1,2,0,2,3])out.push(...xyz[i],...st[i],...color,m);
    }
    const front=(m,x,y,z,w,h,st,tint)=>quad(m,[[x,y+h,z],[x+w,y+h,z],[x+w,y,z],[x,y,z]],st,tint);
    const floor=(m,x,y,z,w,l,st,tint)=>quad(m,[[x,y,z+l],[x+w,y,z+l],[x+w,y,z],[x,y,z]],st,tint);
    function block(x,y,z,w,h,l,c){
      front(0,x,y,z,w,h,full,c);
      floor(0,x,y+h,z,w,l,full,c.map(n=>n*1.28));
      for(const a of [x,x+w])quad(0,[[a,y,z],[a,y+h,z],[a,y+h,z+l],[a,y,z+l]],full,c.map(n=>n*.72));
    }
    const shadows=document.createElement('canvas');shadows.width=shadows.height=1536;
    const s=shadows.getContext('2d');s.fillStyle='#fff';s.fillRect(0,0,1536,1536);
    s.scale(15.36,15.36);s.translate(50,40);
    function shadow(x,z,w,h,opacity){
      s.save();s.translate(x,z);s.scale(w,h);
      const g=s.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'rgba(9,14,24,'+opacity+')');g.addColorStop(1,'rgba(32,39,50,0)');
      s.fillStyle=g;s.fillRect(-1,-1,2,2);s.restore();
    }
    front(-1,-1,-1,0,2,2);
    floor(3,-248,0,-65,496,319);
    floor(4,-12,.083,-4.05,24,4.2,uv(0,0,8,1.4),[.67,.66,.72]);
    front(0,-12,0,-4.05,24,.083,full,[.24,.22,.21]);
    floor(4,-1.23,.04,-10,2.46,6,uv(0,0,1,2.44),[.62,.63,.72]);
    for(let i=-12;i<=12;i++)shadow(i,.1,2.5,1.45,.31);
    // Split the front elevation around the entrance and raise the ridge.
    const wall=(a,b,c,d,z=0)=>front(1,X(a),Y(d),z,X(c)-X(a),Y(b)-Y(d),photo(a,b,c,d));
    wall(4,365,991,664);wall(1174,365,2167,664);wall(991,365,1174,402);wall(991,649,1174,664);
    const ridge=6.75,eaves=Y(350),a=12.19;
    quad(2,[[-a,ridge,4.9],[a,ridge,4.9],[a,eaves,-.31],[-a,eaves,-.31]]);
    quad(2,[[a,ridge,4.9],[-a,ridge,4.9],[-a,eaves,10.1],[a,eaves,10.1]],full,[.61,.68,.78]);
    for(const x of [-12,12]){
      quad(0,[[x,0,0],[x,0,10],[x,eaves,10],[x,eaves,0]],full,[.47,.36,.28]);
      quad(0,[[x,eaves,0],[x,eaves,10],[x,ridge,4.9],[x,ridge,4.9]],full,[.52,.40,.32]);
    }
    front(1,-a,Y(368),-.31,2*a,Y(349)-Y(368),photo(3,349,2169,368));
    floor(0,-a,Y(368),-.31,2*a,.32,full,[.32,.22,.18]);
    block(-a,ridge-.03,4.8,2*a,.105,.2,[.41,.2,.13]);
    for(const left of [121,333,545,758,1286,1499,1711,1924]){
      wall(left,552,left+128,565,-.107);
      floor(0,X(left),Y(552),-.11,1.42,.12,full,[.83,.75,.67]);
    }
    for(const x of [934,1232]){
      wall(x-16,410,x+16,478,-.17);
      front(8,X(x)-.85,Y(448)-.85,-.194,1.7,1.7,full,[.8,.33,.06]);
    }
    for(const sign of [-1,1]){
      const x=sign*1.02,inner=sign*.78;
      quad(1,[[x,Y(402),0],[inner,Y(402),.99],[inner,Y(649),.99],[x,Y(649),0]],
        sign<0?photo(991,404,1045,646):photo(1174,404,1120,646));
      block(x-.034,.094,-.065,.068,2.73,.11,[.76,.66,.58]);
      const xx=1.36*sign;
      quad(7,[[xx,2.95,0],[xx,2.95,6],[xx,0,6],[xx,0,0]],photo(1046,422,1116,588));
    }
    front(7,-1.45,0,5.5,2.9,3.1,photo(1048,413,1118,593));
    floor(7,-1.4,.14,0,2.8,5.5,photo(1048,595,1118,644));
    floor(0,-1.4,2.84,0,2.8,5.5,full,[.19,.12,.08]);
    block(-1.17,.085,-.24,2.34,.067,.25,[.61,.51,.42]);
    // Wooden screens, lane lights and the shelter on the left.
    const posts=[.59,.55,.53],metal=[.077,.094,.116],lamp=[1.6,1.08,.56];
    for(const sign of [-1,1]){
      const x=sign<0?-11.6:1.75;
      for(let j=0;j<5;j++){
        const xx=x+j*1.97;
        front(5,xx,.18,-3.84,1.98,.93,uv(.1,0,.91,.98),.53);
        shadow(xx+.95,-3.87,2.4,.59,.65);
      }
      for(let j=0;j<=5;j++)block(x+j*1.97-.061,.08,-3.93,.122,1.17,.145,posts);
      block(x,1.08,-3.90,9.85,.055,.118,posts);
      for(let j=0;j<4;j++){
        const xx=sign*(1.55+j*.77),z=-4.53-j*3.48;
        block(xx-.065,0,z,.13,.61,.13,metal);
        block(xx-.07,.60,z-.01,.14,.103,.15,lamp);
        block(xx-.076,.708,z-.016,.152,.04,.16,metal);
        front(8,xx-.8,-.13,z-.035,1.6,1.6,full,[1.34,.62,.18]);
        shadow(xx,z,.55,.54,.67);
      }
    }
    const timber=[.23,.155,.132];
    for(const x of [-11.9,-7.2])for(const z of [-12.9,-9.2]){
      block(x,0,z,.18,2.67,.18,timber);shadow(x,z,.85,.58,.72);
    }
    for(const x of [-12,-7.2])block(x,2.51,-13.1,.21,.23,4.4,timber);
    for(let i=0;i<13;i++){
      const z=-13.1+i*.36;
      block(-12.2,2.73,z,5.48,.13,.18,timber);
      floor(5,-12.2,2.862,z,5.48,.18,uv(0,0,2.5,.09),[.55,.405,.326]);
    }
    shadow(-9.4,-11,5,4,.78);
    let seed=733;
    const random=()=>((seed=seed*16807%2147483647)/2147483647);
    function tree(x,z,h,k){
      const [u,v,base,aspect]=[[.006,.311,.084,.485],[.238,.704,.506,.89],[.706,.997,.834,.46]][k];
      const width=h*aspect,top=k===1?.19:.005;
      const light=(.53+.25*random())*(k===2?.8:1);
      const flip=random()>.5?-1:1;
      const left=x-flip*width*(base-u)/(v-u);
      const dx=width*flip;
      const turn=-Math.min(.75,Math.max(-.75,(x+4)/(z+32)));
      // Split the canopies along the gaps between branches in the atlas.
      const limits=k===0?[[.005,u,v],[.245,u,v],[.30,u,.274],[.38,u,.307],[.426,u,.248],[.64,u,.229],[.73,u,.155],[.98,u,.155]]:
          k===1?[[top,.35,.685],[.38,.323,.685],[.435,.275,.685],[.55,.248,.696],[.81,.238,.694],[.98,.29,.652]]:
          [[top,.711,v],[.98,.711,v]];
      function at(a,b){
        const offset=(a-u)/(v-u)*dx;
        return [left+offset,h*(.98-b)/(.98-top)-.13,z+(offset+left-x)*turn];
      }
      for(let j=1;j<limits.length;j++){
        const [v0,l,r]=limits[j-1],[v1,ll,rr]=limits[j];
        quad(6,[at(l,v0),at(r,v0),at(rr,v1),at(ll,v1)],
             [[l,v0],[r,v0],[rr,v1],[ll,v1]],light);
      }
      shadow(x+.13*h,z+.03*h,.49*h,.33*h,.47);
      shadow(x,z,Math.min(1.36,h*.45),Math.min(1.2,h*.33),.57);
    }
    for(let j=0;j<3;j++)for(let i=0;i<80;i++)tree(random()*232-116,51+j*18+random()*11,3+random()*11,i%3);
    for(let i=0;i<130;i++)tree(random()*106-53,24+random()*27,4+random()*10,i%3);
    for(let i=0;i<28;i++)tree(random()*52-26,13+random()*8,3+random()*7,i%3);
    for(const sign of [-1,1]){
      for(let i=0;i<40;i++)tree(sign*(14+random()*11),13-random()*34,4+random()*10,i%3);
      for(let i=0;i<23;i++)tree(sign*(11.9+random()*2),5-random()*24,1.4+random()*2.2,1);
      for(let i=0;i<23;i++){
        const xx=sign*(2.55+i*.396),zz=-4.21-random()*.42;
        tree(xx,zz,.86+random()*.58,1);
        tree(xx,zz-.19,.52+random()*.45,1);
      }
      tree(sign*10.4,-15.8,7.9,0);
      tree(sign*8.15,-18.3,6.1,2);
      tree(sign*6.05,-21.6,9,1);
    }
    const uni=name=>gl.getUniformLocation(program,name);
    const ext=gl.getExtension('WEBGL_debug_renderer_info');
    const software=ext && /swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
    if(software)limit=245000;
    const aniso=!software && gl.getExtension('EXT_texture_filter_anisotropic');
    [...images,shadows].forEach((im,i)=>{
      gl.activeTexture(gl.TEXTURE0+i);
      gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
      if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(2,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      gl.uniform1i(uni(['facade','sky','ground','leaves','shade'][i]),i);
    });
    const buf=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data.concat(halos)),gl.STATIC_DRAW);
    [3,2,3,1].forEach((n,i)=>{
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,[0,12,20,32][i]);
    });
    const basis=uni('basis'),eye=uni('eye'),lens=uni('lens'),pixel=uni('pixel');
    gl.enable(gl.DEPTH_TEST);
    gl.blendFunc(gl.ONE,gl.ONE);
    const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
    const unit=a=>a.map(x=>x/Math.hypot(...a));
    draw=(w,h,t)=>{
      if(gl.isContextLost())return null;
      const scale=Math.min(1,Math.sqrt(limit/(w*h)));
      w=Math.round(w*scale);h=Math.round(h*scale);
      if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h;gl.viewport(0,0,w,h);}
      const u=1-t, y=1.54+40*u**3.8, x=-13*u**2.8+1.6*u*u, z=.84-25*u-14*u*u;
      const center=1.54+1.62*smoothStep(Math.min(1,2.7*u));
      const f=unit([-x,center-y,Math.max(1.6,-z+4*u)]),r=unit(cross([0,1,0],f)),up=cross(f,r);
      const focal=Math.max(h*.485,Math.min(h*1.05,w*.952));
      gl.uniform3f(eye,x,y,z);
      gl.uniformMatrix3fv(basis,false,new Float32Array([0,1,2].flatMap(i=>[r[i],up[i],f[i]])));
      gl.uniform2f(lens,2*focal/w,2*focal/h);
      gl.uniform2f(pixel,1/w,1/h);
      gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES,0,data.length/9);
      gl.enable(gl.BLEND);gl.depthMask(false);
      gl.drawArrays(gl.TRIANGLES,data.length/9,halos.length/9);
      gl.depthMask(true);gl.disable(gl.BLEND);
      if(w>80){
        fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
        issued=performance.now();gl.flush();
      }
      return surface;
    };
    draw(80,48,0);
  }).catch(err=>{console.warn('Houstrup: 2D-Ersatzansicht',err);stop()});
  return {stop,busy,frame:(w,h,t)=>draw?.(w,h,t)};
}

// Perspective flight in metres. The doorway sits in the z=0 plane.
function houseFrame(canvas, ctx, t) {
  const W=canvas.width, H=canvas.height, u=1-t;
  const f=Math.min(H*.94,W*.99), x=-8*u**3+1.6*u*u, y=1.55+41*u**4.25+24*u**8, z=3.55-6*u-21*u*u;
  const pitch=Math.atan2(y-1.55,Math.max(3,3-z));
  const co=Math.cos(pitch), si=Math.sin(pitch);
  const camera=([a,b,c])=>[a-x,(b-y)*co+(c-z)*si,(c-z)*co-(b-y)*si];
  const screen=([a,b,d])=>[W/2+f*a/d,H/2-f*b/d];
  const point=(a,b,c)=>screen(camera([a,b,c]));
  function face(color,...vertices) {
    // Clip at the near plane so the door frame passes around the lens.
    const vs=vertices.map(camera), near=.075;
    let prev=vs[vs.length-1], first=true;
    ctx.beginPath();
    function add(p) {
      const [a,b]=screen(p);
      if(first) ctx.moveTo(a,b); else ctx.lineTo(a,b);
      first=false;
    }
    for(const v of vs) {
      if((prev[2]>=near)!==(v[2]>=near)) {
        const a=(near-prev[2])/(v[2]-prev[2]);
        add(prev.map((n,i)=>n+a*(v[i]-n)));
      }
      if(v[2]>=near) add(v);
      prev=v;
    }
    if(!first){ctx.closePath();ctx.fillStyle=color;ctx.fill();}
  }
  const front=(a,b,c,w,h,col)=>face(col,[a,b,c],[a+w,b,c],[a+w,b+h,c],[a,b+h,c]);
  const floor=(a,c,w,d,b,col)=>face(col,[a,b,c],[a+w,b,c],[a+w,b,c+d],[a,b,c+d]);
  function light(a,b,c,r,col) {
    const p=camera([a,b,c]); if(p[2]<.3)return;
    const [i,j]=screen(p), size=Math.min(f*r/p[2],W);
    const g=ctx.createRadialGradient(i,j,0,i,j,size);
    g.addColorStop(0,col);g.addColorStop(1,'#ffb65600');
    ctx.fillStyle=g;ctx.fillRect(i-size,j-size,2*size,2*size);
  }
  const grad=(a,b,colors)=>{
    const g=ctx.createLinearGradient(0,a,0,b);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  };
  ctx.fillStyle=grad(0,H*.62,['#08192e','#39627a','#ffc78e']);ctx.fillRect(0,0,W,H);
  let seed=127;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function pine(a,c,h){
    const p=camera([a,0,c]);
    if(p[2]<1 || (Math.abs(p[0])-h*.35)*f>W*.58*(p[2]+h*.3))return;
    floor(a-h*.21,c-h*.24,h*.5,h*.58,.01,'#081b2470');
    for(let i=0;i<3;i++){
      const b=h*(.04+i*.23), r=h*(.27-i*.052);
      face(['#0b2630','#103542','#1c464a'][i],[a-r,b,c],[a,b+h*.50,c],[a+r,b,c],[a,b+.05*h,c-r]);
      face('#051b2859',[a,b+.05*h,c-r],[a,b+h*.5,c],[a+r,b,c]);
    }
  }
  if(z<0){
    floor(-260,-130,520,440,0,grad(0,H,['#40666a','#34594a','#102c33']));
    // A coastal strip of fields and the access lane behind the property.
    for(let i=0;i<6;i++)floor(-140,23+i*13,280,12.5,.01,i%2?'#546c52':'#486746');
    floor(-160,-35,320,7,.01,'#53636a');
    for(let j=-20;j<=20;j++)floor(j*6,-31.6,3,.14,.02,'#a9b5b4');
    floor(-5,-28,10,6,.02,'#a79986');
    for(const sign of [-1,1]) {
      for(let j=0;j<4;j++)floor(sign<0?-90:24,-22+j*10,66,9.7,.01,j%2?'#304d40':'#3e5b42');
      floor(sign<0?-19:13,-24,6,36,.01,'#274334');
    }
    for(let i=0;i<96;i++)pine(rand()*132-66,65-i*.47,5+rand()*12);
    for(let i=0;i<28;i++)pine((i%2?1:-1)*(13+rand()*10),18-i*.8,4+rand()*6);
    // Pale gravel court and the stone terrace along the house.
    floor(-13,-23,26,24,.01,grad(0,H,['#c7c0ad','#b4a590','#877360']));
    for(let i=0;i<300;i++){
      const a=rand()*25-12.5,c=-rand()*21;
      if(c<=z+.4)continue;
      const [l,h]=point(a,.02,c),r=Math.min(2,f*.023/(c-z));
      ctx.fillStyle=i%2?'#ffebc760':'#58483142';ctx.fillRect(l,h,r*1.6,r);
    }
    floor(-11,-3.9,22,4,.06,'#99897d');
    for(let i=0;i<8;i++)floor(-11,-3.9+i*.5,22,.012,.07,'#675958');
    for(let i=-21;i<=21;i++)floor(i*.5,-3.9,.012,4,.07,'#675958');
    // Timber shelter across the yard.
    for(const a of [-12,-7])for(const c of [-13,-9])front(a,0,c,.24,2.4,'#64452c');
    floor(-12.4,-13.4,6,5,2.4,'#503930');
    for(let i=0;i<19;i++)floor(-12.4+i*.31,-13.4,.035,5,2.42,'#745440');
  }
  // The door frames the transition to the crew. No intermediate photograph.
  if(t>.28){
    floor(-11,-.04,22,9,.08,grad(H*.48,H,['#101d29','#604438','#302622']));
    for(let i=-12;i<=12;i++)floor(i*.38,0,.012,8,.09,'#24191c99');
    floor(-11,0,22,9,3.1,'#0c1826');
    front(-11,0,5.6,22,3.2,grad(0,H,['#081222','#123044','#05121c']));
    for(const s of [-1,1]){
      face('#192331',[1.24*s,0,0],[1.24*s,3.1,0],[3.25*s,3.1,5.6],[3.25*s,0,5.6]);
      for(let i=5;i>=0;i--){
        const a=s*(1.24+i*.33),c=i*.92;
        front(a-.065,0,c,.13,3.1,'#12171f');
        front(a-.025,.15,c,.05,2.72,'#704832');
        if(i%2===0){
          front(a-.05,1.77,c-.02,.1,.34,'#ffe7bb');
          light(a,1.94,c-.04,.6,'#ffaf53ac');
        }
      }
      face('#edaf6c',[1.1*s,.1,0],[1.13*s,.1,0],[2.82*s,.1,5.5],[2.78*s,.1,5.5]);
    }
    for(let i=5;i>=0;i--){
      const r=1.24+i*.33;
      front(-r,2.96,i*.92,2*r,.15,'#151c25');
      if(i%2===1)front(-r,2.94,i*.92,2*r,.014,'#9cc3c2');
    }
  }
  if(z<0){
    const wall=grad(point(0,3.3,0)[1],point(0,0,0)[1],['#b98d73','#f3d9bb','#e7c2a8']);
    front(-11,0,0,9.78,3.4,wall);front(1.22,0,0,9.78,3.4,wall);
    front(-1.23,2.88,0,2.46,.55,'#847365');
    for(const sign of [-1,1]){
      for(let j=0;j<4;j++){
        const a=sign*(2.88+j*2.17);
        front(a-.78,.54,-.02,1.56,1.94,'#fff4dc');
        front(a-.68,.64,-.03,1.36,1.74,grad(point(a,2.4,0)[1],point(a,.6,0)[1],['#354352','#7a6155','#f1b265']));
        front(a-.04,.6,-.04,.08,1.8,'#fff6de');
        for(const b of [1.18,1.78])front(a-.7,b,-.04,1.4,.065,'#fff6de');
        front(a-.85,.48,-.05,1.7,.1,'#ece0ca');
        light(a,1.4,-.08,1.75,'#ffb65c25');
      }
      front(sign*1.27-.08,0,-.05,.16,2.92,'#fff4de');
      front(sign*1.51-.09,1.96,-.08,.18,.36,'#fff4c2');
      light(sign*1.51,2.13,-.1,1.25,'#ffb43ebb');
    }
    front(-1.36,2.87,-.06,2.72,.14,'#fff1d2');
    front(-1.36,2.85,-.07,2.72,.024,'#ffdf97');
    const roof=(a,w,col,lo=0,hi=1)=>{
      const p=(l,h)=>[l,3.25+2.85*h,-.42+5.12*h];
      face(col,p(a,lo),p(a+w,lo),p(a+w,hi),p(a,hi));
    };
    if(y>6.1)face('#72382c',[-11.4,6.1,4.7],[11.4,6.1,4.7],[11.4,3.25,10],[-11.4,3.25,10]);
    roof(-11.4,22.8,grad(point(0,6.1,4.7)[1],point(0,3.25,-.42)[1],['#a34e38','#ce6c49','#943b30']));
    if(z<-.42 && point(0,3.25,-.42)[1]>-H*.1)for(let j=0;j<114;j++){
      roof(-11.4+j*.20,.042,'#6726218c');
      roof(-11.36+j*.20,.029,'#ffc39982');
    }
    for(let j=0;j<19;j++)roof(-11.4,22.8,'#63241970',j/19,j/19+.009);
    for(const a of [-8.7,1.9,5.9]){
      roof(a-.58,1.16,'#423633',.26,.64);
      roof(a-.52,1.04,'#e1d6c6',.27,.63);
      roof(a-.45,.9,'#354554',.29,.61);
      roof(a-.45,.9,'#7a97a8',.52,.60);
    }
    front(-11.4,3.16,-.42,22.8,.14,'#efe5d3');
    // Pendants follow the sagging wire along the eaves.
    for(let i=-16;i<=16;i++){
      const a=i*.68,b=2.92+.19*Math.cos(i*Math.PI/4);
      const next=2.92+.19*Math.cos((i+1)*Math.PI/4);
      if(i!==16)face('#323034',[a,b,-.44],[a+.68,next,-.44],[a+.68,next+.02,-.44],[a,b+.02,-.44]);
      front(a-.042,b-.095,-.45,.084,.093,'#fff4cf');
      light(a,b-.04,-.46,.26,'#ffbc5ac0');
    }
    // Low grey slatted fences with white uprights, leaving the gate clear.
    for(const sign of [-1,1]){
      const a=sign<0?-10.9:1.9;
      front(a,0,-3.8,9,1.05,'#666971');
      for(let j=0;j<9;j++)front(a,.09+j*.11,-3.81,9,.022,'#898b90');
      for(let j=0;j<=5;j++)front(a+j*1.8-.06,0,-3.82,.12,1.17,'#fff2dc');
      front(a,1.03,-3.84,9,.06,'#dcd6cb');
      for(let i=0;i<5;i++)pine(sign*(10+i*1.5),-6-i*3,4+rand()*3);
      for(let i=0;i<6;i++){
        const a=sign*(1.8+i*.36),c=-3.9-i*2.7;
        front(a-.09,0,c,.18,.7,'#162330');
        front(a-.08,.5,c-.025,.16,.12,'#ffe4b2');
        light(a,.56,c-.04,.68,'#ffad5fbb');
      }
    }
  }
  const shade=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.hypot(W,H)*.54);
  shade.addColorStop(.4,'#01142000');shade.addColorStop(1,'#011420a0');
  ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
}


// The pivot is the rounded end of the prop, in the coordinates of the original photo.
function crewGag(photo, root) {
  const prop=document.createElement('div');
  prop.className='crew-prop';
  prop.setAttribute('aria-hidden','true');
  prop.innerHTML=`<svg viewBox="0 0 220 86" width="100%" height="100%">
    <defs>
      <linearGradient id="toyPink" x2="0" y2="1">
        <stop stop-color="#ff74c7"/><stop offset=".24" stop-color="#ffb5e3"/>
        <stop offset=".47" stop-color="#ff49ac"/><stop offset="1" stop-color="#bc096a"/>
      </linearGradient>
    </defs>
    <g fill="url(#toyPink)" stroke="#94115b" stroke-width="3">
      <path d="M25 21 Q108 6 188 23 L194 61 Q123 52 28 65Z"/>
      <path d="M45 15 Q55 42 45 67 C27 75 2 65 2 43 C2 24 20 12 45 15Z"/>
      <path d="M185 23 Q199 21 199 7 Q207 -1 216 9 L216 77 Q208 86 199 79 Q198 65 185 61Z"/>
    </g>
    <path d="M13 35 Q21 23 32 25 M61 27 Q121 20 169 30" stroke="#fff" opacity=".7" stroke-width="5" stroke-linecap="round" fill="none"/>
  </svg>`;
  prop.style.opacity='0';
  root.appendChild(prop);
  let frame, start;
  function draw(now) {
    if(!root.isConnected || calm()){prop.remove();return;}
    if(start===undefined)start=now;
    const age=(now-start)/1.15;
    if(age>=4900){prop.remove();return;}
    const box=photo.getBoundingClientRect();
    const fit=getComputedStyle(photo).objectFit==='contain'?Math.min:Math.max;
    const scale=fit(box.width/1672,box.height/941);
    const tx=box.left+(box.width-1672*scale)*.5+875*scale;
    const ty=box.top+(box.height-941*scale)*.46+271*scale;
    const size=3*Math.max(58,Math.min(230,216*scale));
    const travel=Math.min(size,root.clientWidth*.55);
    const t=Math.min(1,age/3200), q=Math.max(0,(age-3650)/1250);
    const arc=Math.min(ty*.55,160*scale);
    const x=tx+(root.clientWidth+size*.06-tx)*(1-t)+travel*q*1.35;
    const y=ty+(1-t)*travel*.38-4*arc*t*(1-t)+travel*(3.25*q*q-1.42*q);
    const turn=-12+9*Math.sin(t*Math.PI)+q*260;
    // Keep the tip (2,43) fixed at the forehead for a complete contact frame.
    const tip=size*2/220;
    const squish=age>=3200 && age<3650 ? 1-.08*Math.sin((age-3200)*Math.PI/450) : 1;
    prop.style.width=size+'px';
    prop.style.transformOrigin=`${tip}px 50%`;
    prop.style.transform=`translate3d(${x-tip}px,${y}px,0) translateY(-50%) rotate(${turn}deg) scaleX(${squish})`;
    prop.style.opacity=String(Math.min(1,4*(1-q)));
    frame=requestAnimationFrame(draw);
  }
  frame=requestAnimationFrame(draw);
  return ()=>{cancelAnimationFrame(frame);prop.remove();};
}

// Schluss: nach der Ankunft das Gruppenfoto (crew) mit langsamem Zoom.
// Lädt es nicht, bleibt es beim bisherigen Abschlussbild (img) mit Text.
const calm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export async function dkIntro({ img, crew, countdown, onClose, member=false, replay=false, seen=()=>{} }) {
  // Honour reduced motion on automatic entry. An explicit replay opts into the flight.
  const still = () => !replay && calm();
  // Gruppenfoto sofort vorladen und dekodieren, damit die Überblendung ohne Ruckeln startet
  let crewOk = null; const crewEl = crew ? new Image() : null;
  if (crewEl) {
    crewEl.alt = 'Die pYo-Crew im LAN-Raum';
    crewEl.decoding = 'async';
    crewEl.onload = () => { crewOk = crewEl.naturalWidth > 0; };
    crewEl.onerror = () => { crewOk = false; };
    crewEl.src = crew;
    // Some mobile decoders reject decode() even when the image loads normally.
    crewEl.decode?.().then(() => { crewOk = true; }, () => {});
  }
  const styles = css();
  if (document.getElementById("intro")) return;
  stopOutro?.();
  const el = document.createElement('div'); el.id = 'intro';
  el.innerHTML = `<div class="in-map" id="inMap"></div>
    <div class="in-top"><span class="in-logo">DK <b>27</b></span><button type="button" id="inPlay" hidden>▶ Ton an</button><button type="button" class="in-skip" data-x>Überspringen ✕</button></div>
    <div class="in-card" id="inCard"><small>Unterwegs nach</small><b>Nørre Nebel</b><span id="inInfo">Abflug in Kiel</span></div>
    <div class="in-final" id="inFinal"><div class="in-img" style="background-image:url('${img}')"></div><div class="in-shade"></div>
      <div class="in-txt"><small>Ostern 2027 · Westjütland</small><h1>Dänemark <span>2027</span></h1>${countdown || ''}<button type="button" class="btn gold" data-x>Zur Seite</button></div>
      ${crewEl ? `<div class="in-crew" id="inCrew"><div class="in-crew-bg" style="background-image:url('${crew}')"></div><div class="in-crew-body"><div class="in-crew-pic" id="inCrewPic"></div><div class="in-crew-shade"></div>
        <div class="in-txt2"><small>29.03. – 05.04.2027 · Houstrup · Westjütland</small>${countdown || ''}<button type="button" class="btn gold" data-x>Zur Seite</button></div></div></div>` : ''}</div>
    <audio preload="auto" src="${window.DK_GROUP.media.music}"></audio>`;
  document.body.appendChild(el);
  let done = false, map, frameId, stopGag;
  const timers = [];
  const card = el.querySelector('#inCard');
  const final = el.querySelector('#inFinal');
  final.inert = true;
  const release = () => { if (map) { map.stop(); map.remove(); map=null; } };
  if (crewEl) el.querySelector('#inCrewPic').appendChild(crewEl);
  const close = (withMusic=false) => { if (done) return; done = true; seen(); stopGag?.(); cancelAnimationFrame(frameId); timers.forEach(clearTimeout); release(); scene?.stop(); el.classList.add('out'); if (withMusic) clock.continueOutro(); else clock.stop(); setTimeout(() => { el.remove(); onClose && onClose(); }, 450); document.removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', key);
  el.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) close(final.contains(e.target) && !final.inert); });
  requestAnimationFrame(() => el.classList.add('in'));
  const clock=soundtrack(el);
  let scene;
  const prepareScene = () => {
    try { scene=houstrupScene(); } catch { scene=null; }
  };

  function finish() {
    if(done || el.classList.contains('final')) return;
    scene?.stop();
    seen();
    if(crewOk) el.classList.add('crew','crew-now');
    final.inert=false;
    el.classList.add('final');
    clock.start(VOCAL_MS); // No camera movement in reduced-motion mode.
    if(member && crewOk && !calm()){
      // Let the final dissolve finish, then leave the photo still for five seconds.
      timers.push(setTimeout(()=>{
        if(!done && !calm()) stopGag=crewGag(crewEl,el);
      },el.classList.contains('approach')?5700:6600));
    }
    timers.push(setTimeout(() => {
      release();
      el.querySelector('.in-flight')?.remove();
    },1800));
  }
  async function approach() {
    if (crewEl) for(let i=0;i<10 && crewOk===null;i++){await wait(150); if(done)return;}
    if (!crewOk || still()) return finish();
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx) return finish();
    canvas.className='in-flight';
    canvas.setAttribute('aria-hidden','true');
    el.insertBefore(canvas,final);
    let start, target, width, height, last=0, use3D=!!scene;
    const draw=now=>{
      if(done)return;
      try{
        if(start===undefined) start=now;
        if(width!==el.clientWidth || height!==el.clientHeight){
          width=el.clientWidth; height=el.clientHeight;
          const scale=Math.min(devicePixelRatio||1, 1920/Math.max(width,height),Math.sqrt(2048000/(width*height)));
          canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
          const box=crewEl.getBoundingClientRect();
          const contain=getComputedStyle(crewEl).objectFit==='contain';
          const ratio=(contain?Math.min:Math.max)(box.width/crewEl.naturalWidth,box.height/crewEl.naturalHeight);
          const w=crewEl.naturalWidth*ratio, h=crewEl.naturalHeight*ratio;
          target={x:(box.left+(box.width-w)*.5)*scale,y:(box.top+(box.height-h)*.46)*scale,w:w*scale,h:h*scale};
        }
        const elapsed=now-start, msLeft=VOCAL_MS-clock.position();
        const t=Math.max(last,Math.min(1,(APPROACH_MS-msLeft)/(APPROACH_MS+DISSOLVE_MS/2)));
        last=t;
        if(use3D && t<1 && scene.busy()){frameId=requestAnimationFrame(draw);return}
        // Gentle bank on approach, level out before the door.
        // Spend the extra time outside and settle just past the threshold.
        const path=.735*(.78*t+.22*smoothStep(t));
        ctx.save();
        ctx.translate(canvas.width/2,canvas.height/2);
        ctx.rotate(-.022*Math.sin(t*2*Math.PI)*(1-t)**2);
        const overscan=1+.1*(1-t)**2;
        ctx.scale(overscan,overscan);
        ctx.translate(-canvas.width/2,-canvas.height/2);
        const exterior=t<1 && use3D && scene.frame(canvas.width,canvas.height,.76*t+.24*smoothStep(t));
        if(exterior){
          ctx.drawImage(exterior,0,0,canvas.width,canvas.height);
          canvas.dataset.scene='houstrup';
        }else{
          // Stay on the same camera track if the connection is slow.
          use3D=false;
          houseFrame(canvas,ctx,path);
        }
        ctx.restore();
        // Dissolve through the entrance in time for the chorus.
        const fade=t===1 ? 1 : smoothStep(Math.max(0,Math.min(1,.5-msLeft/DISSOLVE_MS)));
        if(fade>0){
          ctx.save();
          ctx.globalAlpha=fade;
          if(target.h<canvas.height || target.w<canvas.width){
            ctx.fillStyle='#061320';ctx.fillRect(0,0,canvas.width,canvas.height);
          }
          const push=1+.012*(1-fade);
          ctx.drawImage(crewEl,target.x-.5*target.w*(push-1),target.y-.5*target.h*(push-1),target.w*push,target.h*push);
          ctx.restore();
        }
        if(fade>=.5)canvas.dataset.revealed='yes';
        canvas.style.opacity=String(smoothStep(Math.min(1,elapsed/1350)));
        if(t===1 || still()) finish();
        else frameId=requestAnimationFrame(draw);
      }catch{finish();}
    };
    el.classList.add('approach');
    frameId=requestAnimationFrame(draw);
  }
  function begin(){
    if(done)return;
    // A real tap can start sound before the stylesheet has loaded.
    if(replay)clock.start();
    prepareScene();
    startJourney().catch(finish);
  }
  if(still()){
    card.hidden=true;
    const prompt=document.createElement('div');
    prompt.className='in-choice';
    prompt.innerHTML='<button type="button" class="btn gold"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M3 1.8v12.4L14 8z"/></svg>Intro mit Bewegung starten</button>';
    prompt.querySelector('button').onclick=()=>{
      replay=true;
      prompt.remove();
      card.hidden=false;
      begin();
    };
    el.appendChild(prompt);
    return;
  }
  begin();
  async function startJourney(){
    await styles;
    if(done)return;
    map = L.map('inMap', { zoomControl: false, attributionControl: true, zoomSnap: 0.1, scrollWheelZoom: false, dragging: false, doubleClickZoom: false, touchZoom: false, keyboard: false }).setView([55,9], 4);
    addFlightMap(map);
    const glow = L.polyline([], { color: '#0ac8b9', weight: 9, opacity: 0.25 }).addTo(map);
    const line = L.polyline([], { color: '#c8aa6e', weight: 3.5, opacity: 1 }).addTo(map);
    timers.push(setTimeout(() => map?.invalidateSize(), 50));
    const house = L.marker(HOUSE, { icon: L.divIcon({ className: 'in-house', html: '<i></i><span>Unser Haus</span>', iconSize: [24, 24], iconAnchor: [12, 12] }) }).addTo(map);
    const start = KIEL;
    clock.start();
    const origin=L.marker(start, { icon: L.divIcon({ className: 'in-me', html: `<i></i><span>Kiel</span>`, iconSize: [18, 18], iconAnchor: [9, 9] }) }).addTo(map);
    map.flyToBounds(L.latLngBounds([start, HOUSE]), { padding: [60, 85], maxZoom:7.5, duration: OVERVIEW_MS/1000 });
    const r=flightArc(start,HOUSE);
    await wait(OVERVIEW_MS+50); if (done) return;
    document.getElementById('inInfo').textContent = 'Auf nach Westjütland';
    // Use distance rather than vertex count, including on winding stretches.
    const n=r.pts.length, distance=[0];
    for(let i=1;i<n;i++)distance.push(distance[i-1]+L.latLng(r.pts[i-1]).distanceTo(r.pts[i]));
    let j=0;
    const traveler=L.circleMarker(start,{radius:6,color:'#fff6da',weight:2,fillColor:'#14c4ae',fillOpacity:1}).addTo(map);
    const routeStart=clock.position();
    const routeEnd=Math.max(routeStart+1200,ROUTE_END_MS);
    let progress=0;
    while(progress<1){
      if(done)return;
      progress=Math.min(1,(clock.position()-routeStart)/(routeEnd-routeStart));
      const traveled=distance[n-1]*(.55*progress+.45*smoothStep(progress));
      while(j<n-1 && distance[j+1]<=traveled)j++;
      const part=j===n-1 ? 0 : (traveled-distance[j])/(distance[j+1]-distance[j]);
      const pt=r.pts[j].map((v,i)=>v+(r.pts[Math.min(n-1,j+1)][i]-v)*part);
      const seg=r.pts.slice(0,j+1);seg.push(pt);
      traveler.setLatLng(pt);line.setLatLngs(seg);glow.setLatLngs(seg);
      if(progress<1)await new Promise(resolve=>requestAnimationFrame(resolve));
    }
    traveler.remove();
    // Never magnify the route stroke or the house marker during the long zoom.
    el.classList.add('inbound');
    line.setStyle({opacity:0}); glow.setStyle({opacity:0});
    await wait(ARRIVAL_MS); if(done)return;
    card.classList.add('arrive');
    line.remove(); glow.remove(); house.remove(); origin.remove();
    const zoom=Math.max(0,APPROACH_AT-clock.position());
    // Finish the zoom before marking the centre once. Keep the chorus in sync.
    const hold=Math.min(1550,zoom*.38);
    const flight=zoom-hold;
    if(flight>200){
      map.flyTo(HOUSE,18,{duration:flight/1000});
      await wait(flight); if(done)return;
    }
    map.stop().setView(HOUSE,18,{animate:false});
    el.classList.add('focus-house');
    const pin=document.createElement('div');
    pin.className='in-destination';
    pin.innerHTML='<div class="destination-reticle"></div><div class="destination-tag"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 11 12 3 22 11 M5 9v12h5v-6h4v6h5V9"/></svg>Unser Haus</div>';
    el.insertBefore(pin,final);
    await wait(Math.max(0,APPROACH_AT-clock.position())); if(done)return;
    await approach();
  }
}
window.dkIntro = dkIntro;
