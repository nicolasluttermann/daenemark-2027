const {createStore,overlaps}=(()=>{var kI=Object.defineProperty;var xI=(n,e,t)=>e in n?kI(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Q=(n,e,t)=>xI(n,typeof e!="symbol"?e+"":e,t);var SE=()=>{};var RE=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},RI=function(n){let e=[],t=0,s=0;for(;t<n.length;){let r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){let i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=n[t++],a=n[t++],o=n[t++],l=((r&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{let i=n[t++],a=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|a&63)}}return e.join("")},NE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){let i=n[r],a=r+1<n.length,o=a?n[r+1]:0,l=r+2<n.length,c=l?n[r+2]:0,u=i>>2,B=(i&3)<<4|o>>4,f=(o&15)<<2|c>>6,m=c&63;l||(m=64,a||(f=64)),s.push(t[u],t[B],t[f],t[m])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(RE(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):RI(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){let i=t[n.charAt(r++)],o=r<n.length?t[n.charAt(r)]:0;++r;let c=r<n.length?t[n.charAt(r)]:64;++r;let B=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||o==null||c==null||B==null)throw new Ed;let f=i<<2|o>>4;if(s.push(f),c!==64){let m=o<<4&240|c>>2;if(s.push(m),B!==64){let g=c<<6&192|B;s.push(g)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Ed=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},NI=function(n){let e=RE(n);return NE.encodeByteArray(e,!0)},wd=function(n){return NI(n).replace(/\./g,"")},$E=function(n){try{return NE.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function yd(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var $I=()=>yd().__FIREBASE_DEFAULTS__,OI=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},FI=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,PI=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,kE=new Set;function bd(n){kE.has(n)||(kE.add(n),console.warn(`[@firebase/util] ${n}`))}function LI(n){if(typeof n!="string")return!1;let e=PI.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function MI(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(bd("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!FI.test(t))bd(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let s of Object.keys(e.emulatorHosts)){let r=e.emulatorHosts[s];LI(r)||(bd(`Ignoring \`emulatorHosts.${s}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${s}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[s])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var VI=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&$E(n[1]);return e?MI(JSON.parse(e)):void 0},OE=()=>{try{return SE()||$I()||OI()||VI()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};var FE=()=>OE()?.config;var tu=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}};function Zo(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function PE(){let n=OE()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Dd(){return!PE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function vd(){return!PE()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function nu(){try{return typeof indexedDB=="object"}catch{return!1}}function LE(){return new Promise((n,e)=>{try{let t=!0,s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(t){e(t)}})}var GI="FirebaseError",hs=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=GI,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Xo.prototype.create)}},Xo=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],a=i?HI(i,s):"Error",o=`${this.serviceName}: ${a} (${r}).`;return new hs(r,o,s)}};function HI(n,e){try{let t=0,s="";for(;t<n.length;){let r=n.indexOf("{$",t);if(r===-1){s+=n.substring(t);break}let i=n.indexOf("}",r+2);if(i===-1){s+=n.substring(t);break}let a=n.substring(r+2,i),o=e[a];s+=n.substring(t,r)+(o!=null?String(o):`<${a}?>`),t=i+1}return s}catch{return n}}function Bs(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let r of t){if(!s.includes(r))return!1;let i=n[r],a=e[r];if(xE(i)&&xE(a)){if(!Bs(i,a))return!1}else if(i!==a)return!1}for(let r of s)if(!t.includes(r))return!1;return!0}function xE(n){return n!==null&&typeof n=="object"}var PR=14400*1e3;function Wt(n){return n&&n._delegate?n._delegate:n}function _d(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ME(n){return(await fetch(n,{credentials:"include"})).ok}var ds=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Jr="[DEFAULT]";var Td=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let s=new tu;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),s=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(r){if(s)return null;throw r}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(jI(e))try{this.getOrInitializeService({instanceIdentifier:Jr})}catch{}for(let[t,s]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=Jr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Jr){return this.instances.has(e)}getOptions(e=Jr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);s===o&&a.resolve(r)}return r}onInit(e,t){let s=this.normalizeInstanceIdentifier(t),r=this.onInitCallbacks.get(s)??new Set;r.add(e),this.onInitCallbacks.set(s,r);let i=this.instances.get(s);return i&&e(i,s),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){let s=this.onInitCallbacks.get(t);if(s)for(let r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:UI(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Jr){return this.component?this.component.multipleInstances?e:Jr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function UI(n){return n===Jr?void 0:n}function jI(n){return n.instantiationMode==="EAGER"}var su=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Td(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var VE;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(VE||(VE={}));var GE;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(GE||(GE={}));var zI=[],ke;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ke||(ke={}));var qI={debug:ke.DEBUG,verbose:ke.VERBOSE,info:ke.INFO,warn:ke.WARN,error:ke.ERROR,silent:ke.SILENT},KI=ke.INFO,JI={[ke.DEBUG]:"log",[ke.VERBOSE]:"log",[ke.INFO]:"info",[ke.WARN]:"warn",[ke.ERROR]:"error"},QI=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),r=JI[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},ca=class{constructor(e){this.name=e,this._logLevel=KI,this._logHandler=QI,this._userLogHandler=null,zI.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ke))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?qI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ke.DEBUG,...e),this._logHandler(this,ke.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ke.VERBOSE,...e),this._logHandler(this,ke.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ke.INFO,...e),this._logHandler(this,ke.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ke.WARN,...e),this._logHandler(this,ke.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ke.ERROR,...e),this._logHandler(this,ke.ERROR,...e)}};var WI=(n,e)=>e.some(t=>n instanceof t),HE,UE;function YI(){return HE||(HE=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function XI(){return UE||(UE=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var jE=new WeakMap,Ad=new WeakMap,zE=new WeakMap,Id=new WeakMap,kd=new WeakMap;function ZI(n){let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(Jn(n.result)),r()},a=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&jE.set(t,n)}).catch(()=>{}),kd.set(e,n),e}function eA(n){if(Ad.has(n))return;let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),r()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});Ad.set(n,e)}var Sd={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ad.get(n);if(e==="objectStoreNames")return n.objectStoreNames||zE.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Jn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function qE(n){Sd=n(Sd)}function tA(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let s=n.call(ru(this),e,...t);return zE.set(s,e.sort?e.sort():[e]),Jn(s)}:XI().includes(n)?function(...e){return n.apply(ru(this),e),Jn(jE.get(this))}:function(...e){return Jn(n.apply(ru(this),e))}}function nA(n){return typeof n=="function"?tA(n):(n instanceof IDBTransaction&&eA(n),WI(n,YI())?new Proxy(n,Sd):n)}function Jn(n){if(n instanceof IDBRequest)return ZI(n);if(Id.has(n))return Id.get(n);let e=nA(n);return e!==n&&(Id.set(n,e),kd.set(e,n)),e}var ru=n=>kd.get(n);function JE(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){let a=indexedDB.open(n,e),o=Jn(a);return s&&a.addEventListener("upgradeneeded",l=>{s(Jn(a.result),l.oldVersion,l.newVersion,Jn(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),o.then(l=>{i&&l.addEventListener("close",()=>i()),r&&l.addEventListener("versionchange",c=>r(c.oldVersion,c.newVersion,c))}).catch(()=>{}),o}var sA=["get","getKey","getAll","getAllKeys","count"],rA=["put","add","delete","clear"],xd=new Map;function KE(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(xd.get(e))return xd.get(e);let t=e.replace(/FromIndex$/,""),s=e!==t,r=rA.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||sA.includes(t)))return;let i=async function(a,...o){let l=this.transaction(a,r?"readwrite":"readonly"),c=l.store;return s&&(c=c.index(o.shift())),(await Promise.all([c[t](...o),r&&l.done]))[0]};return xd.set(e,i),i}qE(n=>({...n,get:(e,t,s)=>KE(e,t)||n.get(e,t,s),has:(e,t)=>!!KE(e,t)||n.has(e,t)}));var Nd=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(iA(t)){let s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}};function iA(n){return n.getComponent()?.type==="VERSION"}var $d="@firebase/app",QE="0.16.8";var fs=new ca("@firebase/app"),aA="@firebase/app-compat",oA="@firebase/analytics-compat",lA="@firebase/analytics",cA="@firebase/app-check-compat",uA="@firebase/app-check",hA="@firebase/auth",BA="@firebase/auth-compat",dA="@firebase/crashlytics",fA="@firebase/database",pA="@firebase/data-connect",mA="@firebase/database-compat",gA="@firebase/functions",CA="@firebase/functions-compat",bA="@firebase/installations",EA="@firebase/installations-compat",wA="@firebase/messaging",yA="@firebase/messaging-compat",DA="@firebase/performance",vA="@firebase/performance-compat",_A="@firebase/remote-config",TA="@firebase/remote-config-compat",IA="@firebase/storage",AA="@firebase/storage-compat",SA="@firebase/firestore",kA="@firebase/ai",xA="@firebase/firestore-compat",RA="firebase",NA="13.5.0";var $A="[DEFAULT]",OA={[$d]:"fire-core",[aA]:"fire-core-compat",[lA]:"fire-analytics",[oA]:"fire-analytics-compat",[uA]:"fire-app-check",[cA]:"fire-app-check-compat",[hA]:"fire-auth",[BA]:"fire-auth-compat",[dA]:"fire-cls",[fA]:"fire-rtdb",[pA]:"fire-data-connect",[mA]:"fire-rtdb-compat",[gA]:"fire-fn",[CA]:"fire-fn-compat",[bA]:"fire-iid",[EA]:"fire-iid-compat",[wA]:"fire-fcm",[yA]:"fire-fcm-compat",[DA]:"fire-perf",[vA]:"fire-perf-compat",[_A]:"fire-rc",[TA]:"fire-rc-compat",[IA]:"fire-gcs",[AA]:"fire-gcs-compat",[SA]:"fire-fst",[xA]:"fire-fst-compat",[kA]:"fire-vertex","fire-js":"fire-js",[RA]:"fire-js-all"};var Od=new Map,FA=new Map,Fd=new Map;function WE(n,e){try{n.container.addComponent(e)}catch(t){fs.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function el(n){let e=n.name;if(Fd.has(e))return fs.debug(`There were multiple attempts to register component ${e}.`),!1;Fd.set(e,n);for(let t of Od.values())WE(t,n);for(let t of FA.values())WE(t,n);return!0}function e0(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function t0(n){return n==null?!1:n.settings!==void 0}var PA={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},sr=new Xo("app","Firebase",PA);var Pd=class{constructor(e,t,s){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new ds("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw sr.create("app-deleted",{appName:this._name})}};var n0=NA;function s0(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let s={name:$A,automaticDataCollectionEnabled:!0,...e},r=s.name;if(typeof r!="string"||!r)throw sr.create("bad-app-name",{appName:String(r)});if(t||(t=FE()),!t)throw sr.create("no-options");let i=Od.get(r);if(i)if(Bs(t,i.options)){if(Bs(s,i.config))return i;throw sr.create("duplicate-app",{appName:r,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(s)})}else throw sr.create("duplicate-app",{appName:r,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new su(r);for(let l of Fd.values())a.addComponent(l);let o=new Pd(t,s,a);return Od.set(r,o),o}function rr(n,e,t){let s=OA[n]??n;t&&(s+=`-${t}`);let r=s.match(/\s|\//),i=e.match(/\s|\//);if(r||i){let a=[`Unable to register library "${s}" with version "${e}":`];r&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),r&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),fs.warn(a.join(" "));return}el(new ds(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}var LA="firebase-heartbeat-database",MA=1,tl="firebase-heartbeat-store",Rd=null;function r0(){return Rd||(Rd=JE(LA,MA,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(tl)}catch(t){console.warn(t)}}}}).catch(n=>{throw sr.create("idb-open",{originalErrorMessage:n.message})})),Rd}async function VA(n){try{let t=(await r0()).transaction(tl),s=await t.objectStore(tl).get(i0(n));return await t.done,s}catch(e){if(e instanceof hs)fs.warn(e.message);else{let t=sr.create("idb-get",{originalErrorMessage:e?.message});fs.warn(t.message)}}}async function YE(n,e){try{let s=(await r0()).transaction(tl,"readwrite");await s.objectStore(tl).put(e,i0(n)),await s.done}catch(t){if(t instanceof hs)fs.warn(t.message);else{let s=sr.create("idb-set",{originalErrorMessage:t?.message});fs.warn(s.message)}}}function i0(n){return`${n.name}!${n.options.appId}`}var GA=1024,HA=30,Ld=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Md(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=XE();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(r=>r.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:t}),this._heartbeatsCache.heartbeats.length>HA){let r=jA(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){fs.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=XE(),{heartbeatsToSend:t,unsentEntries:s}=UA(this._heartbeatsCache.heartbeats),r=wd(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return fs.warn(e),""}}};function XE(){return new Date().toISOString().substring(0,10)}function UA(n,e=GA){let t=[],s=n.slice();for(let r of n){let i=t.find(a=>a.agent===r.agent);if(i){if(i.dates.push(r.date),ZE(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),ZE(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}var Md=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return nu()?LE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await VA(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let s=await this.read();return YE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let s=await this.read();return YE(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}};function ZE(n){return wd(JSON.stringify({version:2,heartbeats:n})).length}function jA(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}function zA(n){el(new ds("platform-logger",e=>new Nd(e),"PRIVATE")),el(new ds("heartbeat",e=>new Ld(e),"PRIVATE")),rr($d,QE,n),rr($d,QE,"esm2020"),rr("fire-js","")}zA("");var qA="firebase",KA="13.5.0";rr(qA,KA,"app");var a0=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},o0={};var ps,Vd;(function(){var n;function e(I,v){function A(){}A.prototype=v.prototype,I.F=v.prototype,I.prototype=new A,I.prototype.constructor=I,I.D=function($,N,P){for(var k=Array(arguments.length-2),We=2;We<arguments.length;We++)k[We-2]=arguments[We];return v.prototype[N].apply($,k)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(s,t),s.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(I,v,A){A||(A=0);let $=Array(16);if(typeof v=="string")for(var N=0;N<16;++N)$[N]=v.charCodeAt(A++)|v.charCodeAt(A++)<<8|v.charCodeAt(A++)<<16|v.charCodeAt(A++)<<24;else for(N=0;N<16;++N)$[N]=v[A++]|v[A++]<<8|v[A++]<<16|v[A++]<<24;v=I.g[0],A=I.g[1],N=I.g[2];let P=I.g[3],k;k=v+(P^A&(N^P))+$[0]+3614090360&4294967295,v=A+(k<<7&4294967295|k>>>25),k=P+(N^v&(A^N))+$[1]+3905402710&4294967295,P=v+(k<<12&4294967295|k>>>20),k=N+(A^P&(v^A))+$[2]+606105819&4294967295,N=P+(k<<17&4294967295|k>>>15),k=A+(v^N&(P^v))+$[3]+3250441966&4294967295,A=N+(k<<22&4294967295|k>>>10),k=v+(P^A&(N^P))+$[4]+4118548399&4294967295,v=A+(k<<7&4294967295|k>>>25),k=P+(N^v&(A^N))+$[5]+1200080426&4294967295,P=v+(k<<12&4294967295|k>>>20),k=N+(A^P&(v^A))+$[6]+2821735955&4294967295,N=P+(k<<17&4294967295|k>>>15),k=A+(v^N&(P^v))+$[7]+4249261313&4294967295,A=N+(k<<22&4294967295|k>>>10),k=v+(P^A&(N^P))+$[8]+1770035416&4294967295,v=A+(k<<7&4294967295|k>>>25),k=P+(N^v&(A^N))+$[9]+2336552879&4294967295,P=v+(k<<12&4294967295|k>>>20),k=N+(A^P&(v^A))+$[10]+4294925233&4294967295,N=P+(k<<17&4294967295|k>>>15),k=A+(v^N&(P^v))+$[11]+2304563134&4294967295,A=N+(k<<22&4294967295|k>>>10),k=v+(P^A&(N^P))+$[12]+1804603682&4294967295,v=A+(k<<7&4294967295|k>>>25),k=P+(N^v&(A^N))+$[13]+4254626195&4294967295,P=v+(k<<12&4294967295|k>>>20),k=N+(A^P&(v^A))+$[14]+2792965006&4294967295,N=P+(k<<17&4294967295|k>>>15),k=A+(v^N&(P^v))+$[15]+1236535329&4294967295,A=N+(k<<22&4294967295|k>>>10),k=v+(N^P&(A^N))+$[1]+4129170786&4294967295,v=A+(k<<5&4294967295|k>>>27),k=P+(A^N&(v^A))+$[6]+3225465664&4294967295,P=v+(k<<9&4294967295|k>>>23),k=N+(v^A&(P^v))+$[11]+643717713&4294967295,N=P+(k<<14&4294967295|k>>>18),k=A+(P^v&(N^P))+$[0]+3921069994&4294967295,A=N+(k<<20&4294967295|k>>>12),k=v+(N^P&(A^N))+$[5]+3593408605&4294967295,v=A+(k<<5&4294967295|k>>>27),k=P+(A^N&(v^A))+$[10]+38016083&4294967295,P=v+(k<<9&4294967295|k>>>23),k=N+(v^A&(P^v))+$[15]+3634488961&4294967295,N=P+(k<<14&4294967295|k>>>18),k=A+(P^v&(N^P))+$[4]+3889429448&4294967295,A=N+(k<<20&4294967295|k>>>12),k=v+(N^P&(A^N))+$[9]+568446438&4294967295,v=A+(k<<5&4294967295|k>>>27),k=P+(A^N&(v^A))+$[14]+3275163606&4294967295,P=v+(k<<9&4294967295|k>>>23),k=N+(v^A&(P^v))+$[3]+4107603335&4294967295,N=P+(k<<14&4294967295|k>>>18),k=A+(P^v&(N^P))+$[8]+1163531501&4294967295,A=N+(k<<20&4294967295|k>>>12),k=v+(N^P&(A^N))+$[13]+2850285829&4294967295,v=A+(k<<5&4294967295|k>>>27),k=P+(A^N&(v^A))+$[2]+4243563512&4294967295,P=v+(k<<9&4294967295|k>>>23),k=N+(v^A&(P^v))+$[7]+1735328473&4294967295,N=P+(k<<14&4294967295|k>>>18),k=A+(P^v&(N^P))+$[12]+2368359562&4294967295,A=N+(k<<20&4294967295|k>>>12),k=v+(A^N^P)+$[5]+4294588738&4294967295,v=A+(k<<4&4294967295|k>>>28),k=P+(v^A^N)+$[8]+2272392833&4294967295,P=v+(k<<11&4294967295|k>>>21),k=N+(P^v^A)+$[11]+1839030562&4294967295,N=P+(k<<16&4294967295|k>>>16),k=A+(N^P^v)+$[14]+4259657740&4294967295,A=N+(k<<23&4294967295|k>>>9),k=v+(A^N^P)+$[1]+2763975236&4294967295,v=A+(k<<4&4294967295|k>>>28),k=P+(v^A^N)+$[4]+1272893353&4294967295,P=v+(k<<11&4294967295|k>>>21),k=N+(P^v^A)+$[7]+4139469664&4294967295,N=P+(k<<16&4294967295|k>>>16),k=A+(N^P^v)+$[10]+3200236656&4294967295,A=N+(k<<23&4294967295|k>>>9),k=v+(A^N^P)+$[13]+681279174&4294967295,v=A+(k<<4&4294967295|k>>>28),k=P+(v^A^N)+$[0]+3936430074&4294967295,P=v+(k<<11&4294967295|k>>>21),k=N+(P^v^A)+$[3]+3572445317&4294967295,N=P+(k<<16&4294967295|k>>>16),k=A+(N^P^v)+$[6]+76029189&4294967295,A=N+(k<<23&4294967295|k>>>9),k=v+(A^N^P)+$[9]+3654602809&4294967295,v=A+(k<<4&4294967295|k>>>28),k=P+(v^A^N)+$[12]+3873151461&4294967295,P=v+(k<<11&4294967295|k>>>21),k=N+(P^v^A)+$[15]+530742520&4294967295,N=P+(k<<16&4294967295|k>>>16),k=A+(N^P^v)+$[2]+3299628645&4294967295,A=N+(k<<23&4294967295|k>>>9),k=v+(N^(A|~P))+$[0]+4096336452&4294967295,v=A+(k<<6&4294967295|k>>>26),k=P+(A^(v|~N))+$[7]+1126891415&4294967295,P=v+(k<<10&4294967295|k>>>22),k=N+(v^(P|~A))+$[14]+2878612391&4294967295,N=P+(k<<15&4294967295|k>>>17),k=A+(P^(N|~v))+$[5]+4237533241&4294967295,A=N+(k<<21&4294967295|k>>>11),k=v+(N^(A|~P))+$[12]+1700485571&4294967295,v=A+(k<<6&4294967295|k>>>26),k=P+(A^(v|~N))+$[3]+2399980690&4294967295,P=v+(k<<10&4294967295|k>>>22),k=N+(v^(P|~A))+$[10]+4293915773&4294967295,N=P+(k<<15&4294967295|k>>>17),k=A+(P^(N|~v))+$[1]+2240044497&4294967295,A=N+(k<<21&4294967295|k>>>11),k=v+(N^(A|~P))+$[8]+1873313359&4294967295,v=A+(k<<6&4294967295|k>>>26),k=P+(A^(v|~N))+$[15]+4264355552&4294967295,P=v+(k<<10&4294967295|k>>>22),k=N+(v^(P|~A))+$[6]+2734768916&4294967295,N=P+(k<<15&4294967295|k>>>17),k=A+(P^(N|~v))+$[13]+1309151649&4294967295,A=N+(k<<21&4294967295|k>>>11),k=v+(N^(A|~P))+$[4]+4149444226&4294967295,v=A+(k<<6&4294967295|k>>>26),k=P+(A^(v|~N))+$[11]+3174756917&4294967295,P=v+(k<<10&4294967295|k>>>22),k=N+(v^(P|~A))+$[2]+718787259&4294967295,N=P+(k<<15&4294967295|k>>>17),k=A+(P^(N|~v))+$[9]+3951481745&4294967295,I.g[0]=I.g[0]+v&4294967295,I.g[1]=I.g[1]+(N+(k<<21&4294967295|k>>>11))&4294967295,I.g[2]=I.g[2]+N&4294967295,I.g[3]=I.g[3]+P&4294967295}s.prototype.v=function(I,v){v===void 0&&(v=I.length);let A=v-this.blockSize,$=this.C,N=this.h,P=0;for(;P<v;){if(N==0)for(;P<=A;)r(this,I,P),P+=this.blockSize;if(typeof I=="string"){for(;P<v;)if($[N++]=I.charCodeAt(P++),N==this.blockSize){r(this,$),N=0;break}}else for(;P<v;)if($[N++]=I[P++],N==this.blockSize){r(this,$),N=0;break}}this.h=N,this.o+=v},s.prototype.A=function(){var I=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);I[0]=128;for(var v=1;v<I.length-8;++v)I[v]=0;v=this.o*8;for(var A=I.length-8;A<I.length;++A)I[A]=v&255,v/=256;for(this.v(I),I=Array(16),v=0,A=0;A<4;++A)for(let $=0;$<32;$+=8)I[v++]=this.g[A]>>>$&255;return I};function i(I,v){var A=o;return Object.prototype.hasOwnProperty.call(A,I)?A[I]:A[I]=v(I)}function a(I,v){this.h=v;let A=[],$=!0;for(let N=I.length-1;N>=0;N--){let P=I[N]|0;$&&P==v||(A[N]=P,$=!1)}this.g=A}var o={};function l(I){return-128<=I&&I<128?i(I,function(v){return new a([v|0],v<0?-1:0)}):new a([I|0],I<0?-1:0)}function c(I){if(isNaN(I)||!isFinite(I))return B;if(I<0)return y(c(-I));let v=[],A=1;for(let $=0;I>=A;$++)v[$]=I/A|0,A*=4294967296;return new a(v,0)}function u(I,v){if(I.length==0)throw Error("number format error: empty string");if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(I.charAt(0)=="-")return y(u(I.substring(1),v));if(I.indexOf("-")>=0)throw Error('number format error: interior "-" character');let A=c(Math.pow(v,8)),$=B;for(let P=0;P<I.length;P+=8){var N=Math.min(8,I.length-P);let k=parseInt(I.substring(P,P+N),v);N<8?(N=c(Math.pow(v,N)),$=$.j(N).add(c(k))):($=$.j(A),$=$.add(c(k)))}return $}var B=l(0),f=l(1),m=l(16777216);n=a.prototype,n.m=function(){if(w(this))return-y(this).m();let I=0,v=1;for(let A=0;A<this.g.length;A++){let $=this.i(A);I+=($>=0?$:4294967296+$)*v,v*=4294967296}return I},n.toString=function(I){if(I=I||10,I<2||36<I)throw Error("radix out of range: "+I);if(g(this))return"0";if(w(this))return"-"+y(this).toString(I);let v=c(Math.pow(I,6));var A=this;let $="";for(;;){let N=V(A,v).g;A=x(A,N.j(v));let P=((A.g.length>0?A.g[0]:A.h)>>>0).toString(I);if(A=N,g(A))return P+$;for(;P.length<6;)P="0"+P;$=P+$}},n.i=function(I){return I<0?0:I<this.g.length?this.g[I]:this.h};function g(I){if(I.h!=0)return!1;for(let v=0;v<I.g.length;v++)if(I.g[v]!=0)return!1;return!0}function w(I){return I.h==-1}n.l=function(I){return I=x(this,I),w(I)?-1:g(I)?0:1};function y(I){let v=I.g.length,A=[];for(let $=0;$<v;$++)A[$]=~I.g[$];return new a(A,~I.h).add(f)}n.abs=function(){return w(this)?y(this):this},n.add=function(I){let v=Math.max(this.g.length,I.g.length),A=[],$=0;for(let N=0;N<=v;N++){let P=$+(this.i(N)&65535)+(I.i(N)&65535),k=(P>>>16)+(this.i(N)>>>16)+(I.i(N)>>>16);$=k>>>16,P&=65535,k&=65535,A[N]=k<<16|P}return new a(A,A[A.length-1]&-2147483648?-1:0)};function x(I,v){return I.add(y(v))}n.j=function(I){if(g(this)||g(I))return B;if(w(this))return w(I)?y(this).j(y(I)):y(y(this).j(I));if(w(I))return y(this.j(y(I)));if(this.l(m)<0&&I.l(m)<0)return c(this.m()*I.m());let v=this.g.length+I.g.length,A=[];for(var $=0;$<2*v;$++)A[$]=0;for($=0;$<this.g.length;$++)for(let N=0;N<I.g.length;N++){let P=this.i($)>>>16,k=this.i($)&65535,We=I.i(N)>>>16,W=I.i(N)&65535;A[2*$+2*N]+=k*W,F(A,2*$+2*N),A[2*$+2*N+1]+=P*W,F(A,2*$+2*N+1),A[2*$+2*N+1]+=k*We,F(A,2*$+2*N+1),A[2*$+2*N+2]+=P*We,F(A,2*$+2*N+2)}for(I=0;I<v;I++)A[I]=A[2*I+1]<<16|A[2*I];for(I=v;I<2*v;I++)A[I]=0;return new a(A,0)};function F(I,v){for(;(I[v]&65535)!=I[v];)I[v+1]+=I[v]>>>16,I[v]&=65535,v++}function S(I,v){this.g=I,this.h=v}function V(I,v){if(g(v))throw Error("division by zero");if(g(I))return new S(B,B);if(w(I))return v=V(y(I),v),new S(y(v.g),y(v.h));if(w(v))return v=V(I,y(v)),new S(y(v.g),v.h);if(I.g.length>30){if(w(I)||w(v))throw Error("slowDivide_ only works with positive integers.");for(var A=f,$=v;$.l(I)<=0;)A=X(A),$=X($);var N=H(A,1),P=H($,1);for($=H($,2),A=H(A,2);!g($);){var k=P.add($);k.l(I)<=0&&(N=N.add(A),P=k),$=H($,1),A=H(A,1)}return v=x(I,N.j(v)),new S(N,v)}for(N=B;I.l(v)>=0;){for(A=Math.max(1,Math.floor(I.m()/v.m())),$=Math.ceil(Math.log(A)/Math.LN2),$=$<=48?1:Math.pow(2,$-48),P=c(A),k=P.j(v);w(k)||k.l(I)>0;)A-=$,P=c(A),k=P.j(v);g(P)&&(P=f),N=N.add(P),I=x(I,k)}return new S(N,I)}n.B=function(I){return V(this,I).h},n.and=function(I){let v=Math.max(this.g.length,I.g.length),A=[];for(let $=0;$<v;$++)A[$]=this.i($)&I.i($);return new a(A,this.h&I.h)},n.or=function(I){let v=Math.max(this.g.length,I.g.length),A=[];for(let $=0;$<v;$++)A[$]=this.i($)|I.i($);return new a(A,this.h|I.h)},n.xor=function(I){let v=Math.max(this.g.length,I.g.length),A=[];for(let $=0;$<v;$++)A[$]=this.i($)^I.i($);return new a(A,this.h^I.h)};function X(I){let v=I.g.length+1,A=[];for(let $=0;$<v;$++)A[$]=I.i($)<<1|I.i($-1)>>>31;return new a(A,I.h)}function H(I,v){let A=v>>5;v%=32;let $=I.g.length-A,N=[];for(let P=0;P<$;P++)N[P]=v>0?I.i(P+A)>>>v|I.i(P+A+1)<<32-v:I.i(P+A);return new a(N,I.h)}s.prototype.digest=s.prototype.A,s.prototype.reset=s.prototype.u,s.prototype.update=s.prototype.v,Vd=o0.Md5=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=c,a.fromString=u,ps=o0.Integer=a}).apply(typeof a0<"u"?a0:typeof self<"u"?self:typeof window<"u"?window:{});function _t(n,e,t,s){if(t==="a"&&!s)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!s:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?s:t==="a"?s.call(n):s?s.value:e.get(n)}var iu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},ms={};var Gd,JA,ua,Hd,nl,au,Ud,jd,zd;(function(){var n,e=Object.defineProperty;function t(h){h=[typeof globalThis=="object"&&globalThis,h,typeof window=="object"&&window,typeof self=="object"&&self,typeof iu=="object"&&iu];for(var p=0;p<h.length;++p){var C=h[p];if(C&&C.Math==Math)return C}throw Error("Cannot find global object")}var s=t(this);function r(h,p){if(p)e:{var C=s;h=h.split(".");for(var D=0;D<h.length-1;D++){var L=h[D];if(!(L in C))break e;C=C[L]}h=h[h.length-1],D=C[h],p=p(D),p!=D&&p!=null&&e(C,h,{configurable:!0,writable:!0,value:p})}}r("Symbol.dispose",function(h){return h||Symbol("Symbol.dispose")}),r("Array.prototype.values",function(h){return h||function(){return this[Symbol.iterator]()}}),r("Object.entries",function(h){return h||function(p){var C=[],D;for(D in p)Object.prototype.hasOwnProperty.call(p,D)&&C.push([D,p[D]]);return C}});var i=i||{},a=this||self;function o(h){var p=typeof h;return p=="object"&&h!=null||p=="function"}function l(h,p,C){return h.call.apply(h.bind,arguments)}function c(h,p,C){return c=l,c.apply(null,arguments)}function u(h,p){var C=Array.prototype.slice.call(arguments,1);return function(){var D=C.slice();return D.push.apply(D,arguments),h.apply(this,D)}}function B(h,p){function C(){}C.prototype=p.prototype,h.Z=p.prototype,h.prototype=new C,h.prototype.constructor=h,h.Ob=function(D,L,U){for(var le=Array(arguments.length-2),Te=2;Te<arguments.length;Te++)le[Te-2]=arguments[Te];return p.prototype[L].apply(D,le)}}var f=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?h=>h&&AsyncContext.Snapshot.wrap(h):h=>h;function m(h){let p=h.length;if(p>0){let C=Array(p);for(let D=0;D<p;D++)C[D]=h[D];return C}return[]}function g(h,p){for(let D=1;D<arguments.length;D++){let L=arguments[D];var C=typeof L;if(C=C!="object"?C:L?Array.isArray(L)?"array":C:"null",C=="array"||C=="object"&&typeof L.length=="number"){C=h.length||0;let U=L.length||0;h.length=C+U;for(let le=0;le<U;le++)h[C+le]=L[le]}else h.push(L)}}class w{constructor(p,C){this.i=p,this.j=C,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function y(h){a.setTimeout(()=>{throw h},0)}function x(){var h=I;let p=null;return h.g&&(p=h.g,h.g=h.g.next,h.g||(h.h=null),p.next=null),p}class F{constructor(){this.h=this.g=null}add(p,C){let D=S.get();D.set(p,C),this.h?this.h.next=D:this.g=D,this.h=D}}var S=new w(()=>new V,h=>h.reset());class V{constructor(){this.next=this.g=this.h=null}set(p,C){this.h=p,this.g=C,this.next=null}reset(){this.next=this.g=this.h=null}}let X,H=!1,I=new F,v=()=>{let h=Promise.resolve(void 0);X=()=>{h.then(A)}};function A(){for(var h;h=x();){try{h.h.call(h.g)}catch(C){y(C)}var p=S;p.j(h),p.h<100&&(p.h++,h.next=p.g,p.g=h)}H=!1}function $(){this.u=this.u,this.C=this.C}$.prototype.u=!1,$.prototype.dispose=function(){this.u||(this.u=!0,this.N())},$.prototype[Symbol.dispose]=function(){this.dispose()},$.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function N(h,p){this.type=h,this.g=this.target=p,this.defaultPrevented=!1}N.prototype.h=function(){this.defaultPrevented=!0};var P=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var h=!1,p=Object.defineProperty({},"passive",{get:function(){h=!0}});try{let C=()=>{};a.addEventListener("test",C,p),a.removeEventListener("test",C,p)}catch{}return h})();function k(h){return/^[\s\xa0]*$/.test(h)}function We(h,p){N.call(this,h?h.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,h&&this.init(h,p)}B(We,N),We.prototype.init=function(h,p){let C=this.type=h.type,D=h.changedTouches&&h.changedTouches.length?h.changedTouches[0]:null;this.target=h.target||h.srcElement,this.g=p,p=h.relatedTarget,p||(C=="mouseover"?p=h.fromElement:C=="mouseout"&&(p=h.toElement)),this.relatedTarget=p,D?(this.clientX=D.clientX!==void 0?D.clientX:D.pageX,this.clientY=D.clientY!==void 0?D.clientY:D.pageY,this.screenX=D.screenX||0,this.screenY=D.screenY||0):(this.clientX=h.clientX!==void 0?h.clientX:h.pageX,this.clientY=h.clientY!==void 0?h.clientY:h.pageY,this.screenX=h.screenX||0,this.screenY=h.screenY||0),this.button=h.button,this.key=h.key||"",this.ctrlKey=h.ctrlKey,this.altKey=h.altKey,this.shiftKey=h.shiftKey,this.metaKey=h.metaKey,this.pointerId=h.pointerId||0,this.pointerType=h.pointerType,this.state=h.state,this.i=h,h.defaultPrevented&&We.Z.h.call(this)},We.prototype.h=function(){We.Z.h.call(this);let h=this.i;h.preventDefault?h.preventDefault():h.returnValue=!1};var W="closure_listenable_"+(Math.random()*1e6|0),ve=0;function tt(h,p,C,D,L){this.listener=h,this.proxy=null,this.src=p,this.type=C,this.capture=!!D,this.ha=L,this.key=++ve,this.da=this.fa=!1}function nn(h){h.da=!0,h.listener=null,h.proxy=null,h.src=null,h.ha=null}function G(h,p,C){for(let D in h)p.call(C,h[D],D,h)}function ue(h,p){for(let C in h)p.call(void 0,h[C],C,h)}function ye(h){let p={};for(let C in h)p[C]=h[C];return p}let nt="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Lt(h,p){let C,D;for(let L=1;L<arguments.length;L++){D=arguments[L];for(C in D)h[C]=D[C];for(let U=0;U<nt.length;U++)C=nt[U],Object.prototype.hasOwnProperty.call(D,C)&&(h[C]=D[C])}}function yn(h){this.src=h,this.g={},this.h=0}yn.prototype.add=function(h,p,C,D,L){let U=h.toString();h=this.g[U],h||(h=this.g[U]=[],this.h++);let le=Vt(h,p,D,L);return le>-1?(p=h[le],C||(p.fa=!1)):(p=new tt(p,this.src,U,!!D,L),p.fa=C,h.push(p)),p};function Mt(h,p){let C=p.type;if(C in h.g){var D=h.g[C],L=Array.prototype.indexOf.call(D,p,void 0),U;(U=L>=0)&&Array.prototype.splice.call(D,L,1),U&&(nn(p),h.g[C].length==0&&(delete h.g[C],h.h--))}}function Vt(h,p,C,D){for(let L=0;L<h.length;++L){let U=h[L];if(!U.da&&U.listener==p&&U.capture==!!C&&U.ha==D)return L}return-1}var XB="closure_lm_"+(Math.random()*1e6|0),ZB={};function xb(h,p,C,D,L){if(Array.isArray(p)){for(let U=0;U<p.length;U++)xb(h,p[U],C,D,L);return null}return C=$b(C),h&&h[W]?h.J(p,C,o(D)?!!D.capture:!1,L):tI(h,p,C,!1,D,L)}function tI(h,p,C,D,L,U){if(!p)throw Error("Invalid event type");let le=o(L)?!!L.capture:!!L,Te=td(h);if(Te||(h[XB]=Te=new yn(h)),C=Te.add(p,C,D,le,U),C.proxy)return C;if(D=nI(),C.proxy=D,D.src=h,D.listener=C,h.addEventListener)P||(L=le),L===void 0&&(L=!1),h.addEventListener(p.toString(),D,L);else if(h.attachEvent)h.attachEvent(Nb(p.toString()),D);else if(h.addListener&&h.removeListener)h.addListener(D);else throw Error("addEventListener and attachEvent are unavailable.");return C}function nI(){function h(C){return p.call(h.src,h.listener,C)}let p=sI;return h}function Rb(h,p,C,D,L){if(Array.isArray(p))for(var U=0;U<p.length;U++)Rb(h,p[U],C,D,L);else D=o(D)?!!D.capture:!!D,C=$b(C),h&&h[W]?(h=h.i,U=String(p).toString(),U in h.g&&(p=h.g[U],C=Vt(p,C,D,L),C>-1&&(nn(p[C]),Array.prototype.splice.call(p,C,1),p.length==0&&(delete h.g[U],h.h--)))):h&&(h=td(h))&&(p=h.g[p.toString()],h=-1,p&&(h=Vt(p,C,D,L)),(C=h>-1?p[h]:null)&&ed(C))}function ed(h){if(typeof h!="number"&&h&&!h.da){var p=h.src;if(p&&p[W])Mt(p.i,h);else{var C=h.type,D=h.proxy;p.removeEventListener?p.removeEventListener(C,D,h.capture):p.detachEvent?p.detachEvent(Nb(C),D):p.addListener&&p.removeListener&&p.removeListener(D),(C=td(p))?(Mt(C,h),C.h==0&&(C.src=null,p[XB]=null)):nn(h)}}}function Nb(h){return h in ZB?ZB[h]:ZB[h]="on"+h}function sI(h,p){if(h.da)h=!0;else{p=new We(p,this);let C=h.listener,D=h.ha||h.src;h.fa&&ed(h),h=C.call(D,p)}return h}function td(h){return h=h[XB],h instanceof yn?h:null}var nd="__closure_events_fn_"+(Math.random()*1e9>>>0);function $b(h){return typeof h=="function"?h:(h[nd]||(h[nd]=function(p){return h.handleEvent(p)}),h[nd])}function Gt(){$.call(this),this.i=new yn(this),this.M=this,this.G=null}B(Gt,$),Gt.prototype[W]=!0,Gt.prototype.removeEventListener=function(h,p,C,D){Rb(this,h,p,C,D)};function Jt(h,p){var C,D=h.G;if(D)for(C=[];D;D=D.G)C.push(D);if(h=h.M,D=p.type||p,typeof p=="string")p=new N(p,h);else if(p instanceof N)p.target=p.target||h;else{var L=p;p=new N(D,h),Lt(p,L)}L=!0;let U,le;if(C)for(le=C.length-1;le>=0;le--)U=p.g=C[le],L=Hc(U,D,!0,p)&&L;if(U=p.g=h,L=Hc(U,D,!0,p)&&L,L=Hc(U,D,!1,p)&&L,C)for(le=0;le<C.length;le++)U=p.g=C[le],L=Hc(U,D,!1,p)&&L}Gt.prototype.N=function(){if(Gt.Z.N.call(this),this.i){var h=this.i;for(let p in h.g){let C=h.g[p];for(let D=0;D<C.length;D++)nn(C[D]);delete h.g[p],h.h--}}this.G=null},Gt.prototype.J=function(h,p,C,D){return this.i.add(String(h),p,!1,C,D)},Gt.prototype.K=function(h,p,C,D){return this.i.add(String(h),p,!0,C,D)};function Hc(h,p,C,D){if(p=h.i.g[String(p)],!p)return!0;p=p.concat();let L=!0;for(let U=0;U<p.length;++U){let le=p[U];if(le&&!le.da&&le.capture==C){let Te=le.listener,bt=le.ha||le.src;le.fa&&Mt(h.i,le),L=Te.call(bt,D)!==!1&&L}}return L&&!D.defaultPrevented}function rI(h,p){if(typeof h!="function")if(h&&typeof h.handleEvent=="function")h=c(h.handleEvent,h);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:a.setTimeout(h,p||0)}function Ob(h){h.g=rI(()=>{h.g=null,h.i&&(h.i=!1,Ob(h))},h.l);let p=h.h;h.h=null,h.m.apply(null,p)}class iI extends ${constructor(p,C){super(),this.m=p,this.l=C,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:Ob(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Fo(h){$.call(this),this.h=h,this.g={}}B(Fo,$);var Fb=[];function Pb(h){G(h.g,function(p,C){this.g.hasOwnProperty(C)&&ed(p)},h),h.g={}}Fo.prototype.N=function(){Fo.Z.N.call(this),Pb(this)},Fo.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var sd=a.JSON.stringify,aI=a.JSON.parse,oI=class{stringify(h){return a.JSON.stringify(h,void 0)}parse(h){return a.JSON.parse(h,void 0)}};function Lb(){}function Mb(){}var Po={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function rd(){N.call(this,"d")}B(rd,N);function id(){N.call(this,"c")}B(id,N);var Ur={},Vb=null;function Uc(){return Vb=Vb||new Gt}Ur.Ia="serverreachability";function Gb(h){N.call(this,Ur.Ia,h)}B(Gb,N);function Lo(h){let p=Uc();Jt(p,new Gb(p))}Ur.STAT_EVENT="statevent";function Hb(h,p){N.call(this,Ur.STAT_EVENT,h),this.stat=p}B(Hb,N);function Qt(h){let p=Uc();Jt(p,new Hb(p,h))}Ur.Ja="timingevent";function Ub(h,p){N.call(this,Ur.Ja,h),this.size=p}B(Ub,N);function Mo(h,p){if(typeof h!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){h()},p)}function Vo(){this.g=!0}Vo.prototype.ua=function(){this.g=!1};function lI(h,p,C,D,L,U){h.info(function(){if(h.g)if(U){var le="",Te=U.split("&");for(let ze=0;ze<Te.length;ze++){var bt=Te[ze].split("=");if(bt.length>1){let vt=bt[0];bt=bt[1];let Kn=vt.split("_");le=Kn.length>=2&&Kn[1]=="type"?le+(vt+"="+bt+"&"):le+(vt+"=redacted&")}}}else le=null;else le=U;return"XMLHTTP REQ ("+D+") [attempt "+L+"]: "+p+`
`+C+`
`+le})}function cI(h,p,C,D,L,U,le){h.info(function(){return"XMLHTTP RESP ("+D+") [ attempt "+L+"]: "+p+`
`+C+`
`+U+" "+le})}function aa(h,p,C,D){h.info(function(){return"XMLHTTP TEXT ("+p+"): "+hI(h,C)+(D?" "+D:"")})}function uI(h,p){h.info(function(){return"TIMEOUT: "+p})}Vo.prototype.info=function(){};function hI(h,p){if(!h.g)return p;if(!p)return null;try{let U=JSON.parse(p);if(U){for(h=0;h<U.length;h++)if(Array.isArray(U[h])){var C=U[h];if(!(C.length<2)){var D=C[1];if(Array.isArray(D)&&!(D.length<1)){var L=D[0];if(L!="noop"&&L!="stop"&&L!="close")for(let le=1;le<D.length;le++)D[le]=""}}}}return sd(U)}catch{return p}}var jc={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},jb={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},zb;function ad(){}B(ad,Lb),ad.prototype.g=function(){return new XMLHttpRequest},zb=new ad;function Go(h){return encodeURIComponent(String(h))}function BI(h){var p=1;h=h.split(":");let C=[];for(;p>0&&h.length;)C.push(h.shift()),p--;return h.length&&C.push(h.join(":")),C}function Ys(h,p,C,D){this.j=h,this.i=p,this.l=C,this.S=D||1,this.V=new Fo(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new qb}function qb(){this.i=null,this.g="",this.h=!1}var Kb={},od={};function ld(h,p,C){h.M=1,h.A=qc(qn(p)),h.u=C,h.R=!0,Jb(h,null)}function Jb(h,p){h.F=Date.now(),zc(h),h.B=qn(h.A);var C=h.B,D=h.S;Array.isArray(D)||(D=[String(D)]),oE(C.i,"t",D),h.C=0,C=h.j.L,h.h=new qb,h.g=_E(h.j,C?p:null,!h.u),h.P>0&&(h.O=new iI(c(h.Y,h,h.g),h.P)),p=h.V,C=h.g,D=h.ba;var L="readystatechange";Array.isArray(L)||(L&&(Fb[0]=L.toString()),L=Fb);for(let U=0;U<L.length;U++){let le=xb(C,L[U],D||p.handleEvent,!1,p.h||p);if(!le)break;p.g[le.key]=le}p=h.J?ye(h.J):{},h.u?(h.v||(h.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",h.g.ea(h.B,h.v,h.u,p)):(h.v="GET",h.g.ea(h.B,h.v,null,p)),Lo(),lI(h.i,h.v,h.B,h.l,h.S,h.u)}Ys.prototype.ba=function(h){h=h.target;let p=this.O;p&&er(h)==3?p.j():this.Y(h)},Ys.prototype.Y=function(h){try{if(h==this.g)e:{let Te=er(this.g),bt=this.g.ya(),ze=this.g.ca();if(!(Te<3)&&(Te!=3||this.g&&(this.h.h||this.g.la()||fE(this.g)))){this.K||Te!=4||bt==7||(bt==8||ze<=0?Lo(3):Lo(2)),cd(this);var p=this.g.ca();this.X=p;var C=dI(this);if(this.o=p==200,cI(this.i,this.v,this.B,this.l,this.S,Te,p),this.o){if(this.U&&!this.L){t:{if(this.g){var D,L=this.g;if((D=L.g?L.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!k(D)){var U=D;break t}}U=null}if(h=U)aa(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,ud(this,h);else{this.o=!1,this.m=3,Qt(12),jr(this),Ho(this);break e}}if(this.R){h=!0;let vt;for(;!this.K&&this.C<C.length;)if(vt=fI(this,C),vt==od){Te==4&&(this.m=4,Qt(14),h=!1),aa(this.i,this.l,null,"[Incomplete Response]");break}else if(vt==Kb){this.m=4,Qt(15),aa(this.i,this.l,C,"[Invalid Chunk]"),h=!1;break}else aa(this.i,this.l,vt,null),ud(this,vt);if(Qb(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Te!=4||C.length!=0||this.h.h||(this.m=1,Qt(16),h=!1),this.o=this.o&&h,!h)aa(this.i,this.l,C,"[Invalid Chunked Response]"),jr(this),Ho(this);else if(C.length>0&&!this.W){this.W=!0;var le=this.j;le.g==this&&le.aa&&!le.P&&(le.j.info("Great, no buffering proxy detected. Bytes received: "+C.length),gd(le),le.P=!0,Qt(11))}}else aa(this.i,this.l,C,null),ud(this,C);Te==4&&jr(this),this.o&&!this.K&&(Te==4?wE(this.j,this):(this.o=!1,zc(this)))}else AI(this.g),p==400&&C.indexOf("Unknown SID")>0?(this.m=3,Qt(12)):(this.m=0,Qt(13)),jr(this),Ho(this)}}}catch{}};function dI(h){if(!Qb(h))return h.g.la();let p=fE(h.g);if(p==="")return"";let C="",D=p.length,L=er(h.g)==4;if(!h.h.i){if(typeof TextDecoder>"u")return jr(h),Ho(h),"";h.h.i=new a.TextDecoder}for(let U=0;U<D;U++)h.h.h=!0,C+=h.h.i.decode(p[U],{stream:!(L&&U==D-1)});return p.length=0,h.h.g+=C,h.C=0,h.h.g}function Qb(h){return h.g?h.v=="GET"&&h.M!=2&&h.j.Aa:!1}function fI(h,p){var C=h.C,D=p.indexOf(`
`,C);return D==-1?od:(C=Number(p.substring(C,D)),isNaN(C)?Kb:(D+=1,D+C>p.length?od:(p=p.slice(D,D+C),h.C=D+C,p)))}Ys.prototype.cancel=function(){this.K=!0,jr(this)};function zc(h){h.T=Date.now()+h.H,Wb(h,h.H)}function Wb(h,p){if(h.D!=null)throw Error("WatchDog timer not null");h.D=Mo(c(h.aa,h),p)}function cd(h){h.D&&(a.clearTimeout(h.D),h.D=null)}Ys.prototype.aa=function(){this.D=null;let h=Date.now();h-this.T>=0?(uI(this.i,this.B),this.M!=2&&(Lo(),Qt(17)),jr(this),this.m=2,Ho(this)):Wb(this,this.T-h)};function Ho(h){h.j.I==0||h.K||wE(h.j,h)}function jr(h){cd(h);var p=h.O;p&&typeof p.dispose=="function"&&p.dispose(),h.O=null,Pb(h.V),h.g&&(p=h.g,h.g=null,p.abort(),p.dispose())}function ud(h,p){try{var C=h.j;if(C.I!=0&&(C.g==h||hd(C.h,h))){if(!h.L&&hd(C.h,h)&&C.I==3){try{var D=C.Ba.g.parse(p)}catch{D=null}if(Array.isArray(D)&&D.length==3){var L=D;if(L[0]==0){e:if(!C.v){if(C.g)if(C.g.F+3e3<h.F)Xc(C),Wc(C);else break e;md(C),Qt(18)}}else C.xa=L[1],0<C.xa-C.K&&L[2]<37500&&C.F&&C.A==0&&!C.C&&(C.C=Mo(c(C.Va,C),6e3));Zb(C.h)<=1&&C.ta&&(C.ta=void 0)}else qr(C,11)}else if((h.L||C.g==h)&&Xc(C),!k(p))for(L=C.Ba.g.parse(p),p=0;p<L.length;p++){let ze=L[p],vt=ze[0];if(!(vt<=C.K))if(C.K=vt,ze=ze[1],C.I==2)if(ze[0]=="c"){C.M=ze[1],C.ba=ze[2];let Kn=ze[3];Kn!=null&&(C.ka=Kn,C.j.info("VER="+C.ka));let Kr=ze[4];Kr!=null&&(C.za=Kr,C.j.info("SVER="+C.za));let tr=ze[5];tr!=null&&typeof tr=="number"&&tr>0&&(D=1.5*tr,C.O=D,C.j.info("backChannelRequestTimeoutMs_="+D)),D=C;let nr=h.g;if(nr){let eu=nr.g?nr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(eu){var U=D.h;U.g||eu.indexOf("spdy")==-1&&eu.indexOf("quic")==-1&&eu.indexOf("h2")==-1||(U.j=U.l,U.g=new Set,U.h&&(Bd(U,U.h),U.h=null))}if(D.G){let Cd=nr.g?nr.g.getResponseHeader("X-HTTP-Session-Id"):null;Cd&&(D.wa=Cd,Xe(D.J,D.G,Cd))}}C.I=3,C.l&&C.l.ra(),C.aa&&(C.T=Date.now()-h.F,C.j.info("Handshake RTT: "+C.T+"ms")),D=C;var le=h;if(D.na=vE(D,D.L?D.ba:null,D.W),le.L){eE(D.h,le);var Te=le,bt=D.O;bt&&(Te.H=bt),Te.D&&(cd(Te),zc(Te)),D.g=le}else bE(D);C.i.length>0&&Yc(C)}else ze[0]!="stop"&&ze[0]!="close"||qr(C,7);else C.I==3&&(ze[0]=="stop"||ze[0]=="close"?ze[0]=="stop"?qr(C,7):pd(C):ze[0]!="noop"&&C.l&&C.l.qa(ze),C.A=0)}}Lo(4)}catch{}}var pI=class{constructor(h,p){this.g=h,this.map=p}};function Yb(h){this.l=h||10,a.PerformanceNavigationTiming?(h=a.performance.getEntriesByType("navigation"),h=h.length>0&&(h[0].nextHopProtocol=="hq"||h[0].nextHopProtocol=="h2")):h=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=h?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Xb(h){return h.h?!0:h.g?h.g.size>=h.j:!1}function Zb(h){return h.h?1:h.g?h.g.size:0}function hd(h,p){return h.h?h.h==p:h.g?h.g.has(p):!1}function Bd(h,p){h.g?h.g.add(p):h.h=p}function eE(h,p){h.h&&h.h==p?h.h=null:h.g&&h.g.has(p)&&h.g.delete(p)}Yb.prototype.cancel=function(){if(this.i=tE(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let h of this.g.values())h.cancel();this.g.clear()}};function tE(h){if(h.h!=null)return h.i.concat(h.h.G);if(h.g!=null&&h.g.size!==0){let p=h.i;for(let C of h.g.values())p=p.concat(C.G);return p}return m(h.i)}var nE=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function mI(h,p){if(h){h=h.split("&");for(let C=0;C<h.length;C++){let D=h[C].indexOf("="),L,U=null;D>=0?(L=h[C].substring(0,D),U=h[C].substring(D+1)):L=h[C],p(L,U?decodeURIComponent(U.replace(/\+/g," ")):"")}}}function Xs(h){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;h instanceof Xs?(this.l=h.l,Uo(this,h.j),this.o=h.o,this.g=h.g,jo(this,h.u),this.h=h.h,dd(this,lE(h.i)),this.m=h.m):h&&(p=String(h).match(nE))?(this.l=!1,Uo(this,p[1]||"",!0),this.o=zo(p[2]||""),this.g=zo(p[3]||"",!0),jo(this,p[4]),this.h=zo(p[5]||"",!0),dd(this,p[6]||"",!0),this.m=zo(p[7]||"")):(this.l=!1,this.i=new Ko(null,this.l))}Xs.prototype.toString=function(){let h=[];var p=this.j;p&&h.push(qo(p,sE,!0),":");var C=this.g;return(C||p=="file")&&(h.push("//"),(p=this.o)&&h.push(qo(p,sE,!0),"@"),h.push(Go(C).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),C=this.u,C!=null&&h.push(":",String(C))),(C=this.h)&&(this.g&&C.charAt(0)!="/"&&h.push("/"),h.push(qo(C,C.charAt(0)=="/"?bI:CI,!0))),(C=this.i.toString())&&h.push("?",C),(C=this.m)&&h.push("#",qo(C,wI)),h.join("")},Xs.prototype.resolve=function(h){let p=qn(this),C=!!h.j;C?Uo(p,h.j):C=!!h.o,C?p.o=h.o:C=!!h.g,C?p.g=h.g:C=h.u!=null;var D=h.h;if(C)jo(p,h.u);else if(C=!!h.h){if(D.charAt(0)!="/")if(this.g&&!this.h)D="/"+D;else{var L=p.h.lastIndexOf("/");L!=-1&&(D=p.h.slice(0,L+1)+D)}if(L=D,L==".."||L==".")D="";else if(L.indexOf("./")!=-1||L.indexOf("/.")!=-1){D=L.lastIndexOf("/",0)==0,L=L.split("/");let U=[];for(let le=0;le<L.length;){let Te=L[le++];Te=="."?D&&le==L.length&&U.push(""):Te==".."?((U.length>1||U.length==1&&U[0]!="")&&U.pop(),D&&le==L.length&&U.push("")):(U.push(Te),D=!0)}D=U.join("/")}else D=L}return C?p.h=D:C=h.i.toString()!=="",C?dd(p,lE(h.i)):C=!!h.m,C&&(p.m=h.m),p};function qn(h){return new Xs(h)}function Uo(h,p,C){h.j=C?zo(p,!0):p,h.j&&(h.j=h.j.replace(/:$/,""))}function jo(h,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);h.u=p}else h.u=null}function dd(h,p,C){p instanceof Ko?(h.i=p,yI(h.i,h.l)):(C||(p=qo(p,EI)),h.i=new Ko(p,h.l))}function Xe(h,p,C){h.i.set(p,C)}function qc(h){return Xe(h,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),h}function zo(h,p){return h?p?decodeURI(h.replace(/%25/g,"%2525")):decodeURIComponent(h):""}function qo(h,p,C){return typeof h=="string"?(h=encodeURI(h).replace(p,gI),C&&(h=h.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h):null}function gI(h){return h=h.charCodeAt(0),"%"+(h>>4&15).toString(16)+(h&15).toString(16)}var sE=/[#\/\?@]/g,CI=/[#\?:]/g,bI=/[#\?]/g,EI=/[#\?@]/g,wI=/#/g;function Ko(h,p){this.h=this.g=null,this.i=h||null,this.j=!!p}function zr(h){h.g||(h.g=new Map,h.h=0,h.i&&mI(h.i,function(p,C){h.add(decodeURIComponent(p.replace(/\+/g," ")),C)}))}n=Ko.prototype,n.add=function(h,p){zr(this),this.i=null,h=oa(this,h);let C=this.g.get(h);return C||this.g.set(h,C=[]),C.push(p),this.h+=1,this};function rE(h,p){zr(h),p=oa(h,p),h.g.has(p)&&(h.i=null,h.h-=h.g.get(p).length,h.g.delete(p))}function iE(h,p){return zr(h),p=oa(h,p),h.g.has(p)}n.forEach=function(h,p){zr(this),this.g.forEach(function(C,D){C.forEach(function(L){h.call(p,L,D,this)},this)},this)};function aE(h,p){zr(h);let C=[];if(typeof p=="string")iE(h,p)&&(C=C.concat(h.g.get(oa(h,p))));else for(h=Array.from(h.g.values()),p=0;p<h.length;p++)C=C.concat(h[p]);return C}n.set=function(h,p){return zr(this),this.i=null,h=oa(this,h),iE(this,h)&&(this.h-=this.g.get(h).length),this.g.set(h,[p]),this.h+=1,this},n.get=function(h,p){return h?(h=aE(this,h),h.length>0?String(h[0]):p):p};function oE(h,p,C){rE(h,p),C.length>0&&(h.i=null,h.g.set(oa(h,p),m(C)),h.h+=C.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let h=[],p=Array.from(this.g.keys());for(let D=0;D<p.length;D++){var C=p[D];let L=Go(C);C=aE(this,C);for(let U=0;U<C.length;U++){let le=L;C[U]!==""&&(le+="="+Go(C[U])),h.push(le)}}return this.i=h.join("&")};function lE(h){let p=new Ko;return p.i=h.i,h.g&&(p.g=new Map(h.g),p.h=h.h),p}function oa(h,p){return p=String(p),h.j&&(p=p.toLowerCase()),p}function yI(h,p){p&&!h.j&&(zr(h),h.i=null,h.g.forEach(function(C,D){let L=D.toLowerCase();D!=L&&(rE(this,D),oE(this,L,C))},h)),h.j=p}function DI(h,p){let C=new Vo;if(a.Image){let D=new Image;D.onload=u(Zs,C,"TestLoadImage: loaded",!0,p,D),D.onerror=u(Zs,C,"TestLoadImage: error",!1,p,D),D.onabort=u(Zs,C,"TestLoadImage: abort",!1,p,D),D.ontimeout=u(Zs,C,"TestLoadImage: timeout",!1,p,D),a.setTimeout(function(){D.ontimeout&&D.ontimeout()},1e4),D.src=h}else p(!1)}function vI(h,p){let C=new Vo,D=new AbortController,L=setTimeout(()=>{D.abort(),Zs(C,"TestPingServer: timeout",!1,p)},1e4);fetch(h,{signal:D.signal}).then(U=>{clearTimeout(L),U.ok?Zs(C,"TestPingServer: ok",!0,p):Zs(C,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(L),Zs(C,"TestPingServer: error",!1,p)})}function Zs(h,p,C,D,L){try{L&&(L.onload=null,L.onerror=null,L.onabort=null,L.ontimeout=null),D(C)}catch{}}function _I(){this.g=new oI}function Kc(h){this.i=h.Sb||null,this.h=h.ab||!1}B(Kc,Lb),Kc.prototype.g=function(){return new Jc(this.i,this.h)};function Jc(h,p){Gt.call(this),this.H=h,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}B(Jc,Gt),n=Jc.prototype,n.open=function(h,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=h,this.D=p,this.readyState=1,Qo(this)},n.send=function(h){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};h&&(p.body=h),(this.H||a).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Jo(this)),this.readyState=0},n.Pa=function(h){if(this.g&&(this.l=h,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=h.headers,this.readyState=2,Qo(this)),this.g&&(this.readyState=3,Qo(this),this.g)))if(this.responseType==="arraybuffer")h.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in h){if(this.j=h.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;cE(this)}else h.text().then(this.Oa.bind(this),this.ga.bind(this))};function cE(h){h.j.read().then(h.Ma.bind(h)).catch(h.ga.bind(h))}n.Ma=function(h){if(this.g){if(this.o&&h.value)this.response.push(h.value);else if(!this.o){var p=h.value?h.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!h.done}))&&(this.response=this.responseText+=p)}h.done?Jo(this):Qo(this),this.readyState==3&&cE(this)}},n.Oa=function(h){this.g&&(this.response=this.responseText=h,Jo(this))},n.Na=function(h){this.g&&(this.response=h,Jo(this))},n.ga=function(){this.g&&Jo(this)};function Jo(h){h.readyState=4,h.l=null,h.j=null,h.B=null,Qo(h)}n.setRequestHeader=function(h,p){this.A.append(h,p)},n.getResponseHeader=function(h){return this.h&&this.h.get(h.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let h=[],p=this.h.entries();for(var C=p.next();!C.done;)C=C.value,h.push(C[0]+": "+C[1]),C=p.next();return h.join(`\r
`)};function Qo(h){h.onreadystatechange&&h.onreadystatechange.call(h)}Object.defineProperty(Jc.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(h){this.m=h?"include":"same-origin"}});function uE(h){let p="";return G(h,function(C,D){p+=D,p+=":",p+=C,p+=`\r
`}),p}function fd(h,p,C){e:{for(D in C){var D=!1;break e}D=!0}D||(C=uE(C),typeof h=="string"?C!=null&&Go(C):Xe(h,p,C))}function at(h){Gt.call(this),this.headers=new Map,this.L=h||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}B(at,Gt);var TI=/^https?$/i,II=["POST","PUT"];n=at.prototype,n.Fa=function(h){this.H=h},n.ea=function(h,p,C,D){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+h);p=p?p.toUpperCase():"GET",this.D=h,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():zb.g(),this.g.onreadystatechange=f(c(this.Ca,this));try{this.B=!0,this.g.open(p,String(h),!0),this.B=!1}catch(U){hE(this,U);return}if(h=C||"",C=new Map(this.headers),D)if(Object.getPrototypeOf(D)===Object.prototype)for(var L in D)C.set(L,D[L]);else if(typeof D.keys=="function"&&typeof D.get=="function")for(let U of D.keys())C.set(U,D.get(U));else throw Error("Unknown input type for opt_headers: "+String(D));D=Array.from(C.keys()).find(U=>U.toLowerCase()=="content-type"),L=a.FormData&&h instanceof a.FormData,!(Array.prototype.indexOf.call(II,p,void 0)>=0)||D||L||C.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[U,le]of C)this.g.setRequestHeader(U,le);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(h),this.v=!1}catch(U){hE(this,U)}};function hE(h,p){h.h=!1,h.g&&(h.j=!0,h.g.abort(),h.j=!1),h.l=p,h.o=5,BE(h),Qc(h)}function BE(h){h.A||(h.A=!0,Jt(h,"complete"),Jt(h,"error"))}n.abort=function(h){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=h||7,Jt(this,"complete"),Jt(this,"abort"),Qc(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Qc(this,!0)),at.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?dE(this):this.Xa())},n.Xa=function(){dE(this)};function dE(h){if(h.h&&typeof i<"u"){if(h.v&&er(h)==4)setTimeout(h.Ca.bind(h),0);else if(Jt(h,"readystatechange"),er(h)==4){h.h=!1;try{let U=h.ca();e:switch(U){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var C;if(!(C=p)){var D;if(D=U===0){let le=String(h.D).match(nE)[1]||null;!le&&a.self&&a.self.location&&(le=a.self.location.protocol.slice(0,-1)),D=!TI.test(le?le.toLowerCase():"")}C=D}if(C)Jt(h,"complete"),Jt(h,"success");else{h.o=6;try{var L=er(h)>2?h.g.statusText:""}catch{L=""}h.l=L+" ["+h.ca()+"]",BE(h)}}finally{Qc(h)}}}}function Qc(h,p){if(h.g){h.m&&(clearTimeout(h.m),h.m=null);let C=h.g;h.g=null,p||Jt(h,"ready");try{C.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function er(h){return h.g?h.g.readyState:0}n.ca=function(){try{return er(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(h){if(this.g){var p=this.g.responseText;return h&&p.indexOf(h)==0&&(p=p.substring(h.length)),aI(p)}};function fE(h){try{if(!h.g)return null;if("response"in h.g)return h.g.response;switch(h.F){case"":case"text":return h.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in h.g)return h.g.mozResponseArrayBuffer}return null}catch{return null}}function AI(h){let p={};h=(h.g&&er(h)>=2&&h.g.getAllResponseHeaders()||"").split(`\r
`);for(let D=0;D<h.length;D++){if(k(h[D]))continue;var C=BI(h[D]);let L=C[0];if(C=C[1],typeof C!="string")continue;C=C.trim();let U=p[L]||[];p[L]=U,U.push(C)}ue(p,function(D){return D.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Wo(h,p,C){return C&&C.internalChannelParams&&C.internalChannelParams[h]||p}function pE(h){this.za=0,this.i=[],this.j=new Vo,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Wo("failFast",!1,h),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Wo("baseRetryDelayMs",5e3,h),this.Za=Wo("retryDelaySeedMs",1e4,h),this.Ta=Wo("forwardChannelMaxRetries",2,h),this.va=Wo("forwardChannelRequestTimeoutMs",2e4,h),this.ma=h&&h.xmlHttpFactory||void 0,this.Ua=h&&h.Rb||void 0,this.Aa=h&&h.useFetchStreams||!1,this.O=void 0,this.L=h&&h.supportsCrossDomainXhr||!1,this.M="",this.h=new Yb(h&&h.concurrentRequestLimit),this.Ba=new _I,this.S=h&&h.fastHandshake||!1,this.R=h&&h.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=h&&h.Pb||!1,h&&h.ua&&this.j.ua(),h&&h.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&h&&h.detectBufferingProxy||!1,this.ia=void 0,h&&h.longPollingTimeout&&h.longPollingTimeout>0&&(this.ia=h.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=pE.prototype,n.ka=8,n.I=1,n.connect=function(h,p,C,D){Qt(0),this.W=h,this.H=p||{},C&&D!==void 0&&(this.H.OSID=C,this.H.OAID=D),this.F=this.X,this.J=vE(this,null,this.W),Yc(this)};function pd(h){if(mE(h),h.I==3){var p=h.V++,C=qn(h.J);if(Xe(C,"SID",h.M),Xe(C,"RID",p),Xe(C,"TYPE","terminate"),Yo(h,C),p=new Ys(h,h.j,p),p.M=2,p.A=qc(qn(C)),C=!1,a.navigator&&a.navigator.sendBeacon)try{C=a.navigator.sendBeacon(p.A.toString(),"")}catch{}!C&&a.Image&&(new Image().src=p.A,C=!0),C||(p.g=_E(p.j,null),p.g.ea(p.A)),p.F=Date.now(),zc(p)}DE(h)}function Wc(h){h.g&&(gd(h),h.g.cancel(),h.g=null)}function mE(h){Wc(h),h.v&&(a.clearTimeout(h.v),h.v=null),Xc(h),h.h.cancel(),h.m&&(typeof h.m=="number"&&a.clearTimeout(h.m),h.m=null)}function Yc(h){if(!Xb(h.h)&&!h.m){h.m=!0;var p=h.Ea;X||v(),H||(X(),H=!0),I.add(p,h),h.D=0}}function SI(h,p){return Zb(h.h)>=h.h.j-(h.m?1:0)?!1:h.m?(h.i=p.G.concat(h.i),!0):h.I==1||h.I==2||h.D>=(h.Sa?0:h.Ta)?!1:(h.m=Mo(c(h.Ea,h,p),yE(h,h.D)),h.D++,!0)}n.Ea=function(h){if(this.m)if(this.m=null,this.I==1){if(!h){this.V=Math.floor(Math.random()*1e5),h=this.V++;let L=new Ys(this,this.j,h),U=this.o;if(this.U&&(U?(U=ye(U),Lt(U,this.U)):U=this.U),this.u!==null||this.R||(L.J=U,U=null),this.S)e:{for(var p=0,C=0;C<this.i.length;C++){t:{var D=this.i[C];if("__data__"in D.map&&(D=D.map.__data__,typeof D=="string")){D=D.length;break t}D=void 0}if(D===void 0)break;if(p+=D,p>4096){p=C;break e}if(p===4096||C===this.i.length-1){p=C+1;break e}}p=1e3}else p=1e3;p=CE(this,L,p),C=qn(this.J),Xe(C,"RID",h),Xe(C,"CVER",22),this.G&&Xe(C,"X-HTTP-Session-Id",this.G),Yo(this,C),U&&(this.R?p="headers="+Go(uE(U))+"&"+p:this.u&&fd(C,this.u,U)),Bd(this.h,L),this.Ra&&Xe(C,"TYPE","init"),this.S?(Xe(C,"$req",p),Xe(C,"SID","null"),L.U=!0,ld(L,C,null)):ld(L,C,p),this.I=2}}else this.I==3&&(h?gE(this,h):this.i.length==0||Xb(this.h)||gE(this))};function gE(h,p){var C;p?C=p.l:C=h.V++;let D=qn(h.J);Xe(D,"SID",h.M),Xe(D,"RID",C),Xe(D,"AID",h.K),Yo(h,D),h.u&&h.o&&fd(D,h.u,h.o),C=new Ys(h,h.j,C,h.D+1),h.u===null&&(C.J=h.o),p&&(h.i=p.G.concat(h.i)),p=CE(h,C,1e3),C.H=Math.round(h.va*.5)+Math.round(h.va*.5*Math.random()),Bd(h.h,C),ld(C,D,p)}function Yo(h,p){h.H&&G(h.H,function(C,D){Xe(p,D,C)}),h.l&&G({},function(C,D){Xe(p,D,C)})}function CE(h,p,C){C=Math.min(h.i.length,C);let D=h.l?c(h.l.Ka,h.l,h):null;e:{var L=h.i;let Te=-1;for(;;){let bt=["count="+C];Te==-1?C>0?(Te=L[0].g,bt.push("ofs="+Te)):Te=0:bt.push("ofs="+Te);let ze=!0;for(let vt=0;vt<C;vt++){var U=L[vt].g;let Kn=L[vt].map;if(U-=Te,U<0)Te=Math.max(0,L[vt].g-100),ze=!1;else try{U="req"+U+"_"||"";try{var le=Kn instanceof Map?Kn:Object.entries(Kn);for(let[Kr,tr]of le){let nr=tr;o(tr)&&(nr=sd(tr)),bt.push(U+Kr+"="+encodeURIComponent(nr))}}catch(Kr){throw bt.push(U+"type="+encodeURIComponent("_badmap")),Kr}}catch{D&&D(Kn)}}if(ze){le=bt.join("&");break e}}le=void 0}return h=h.i.splice(0,C),p.G=h,le}function bE(h){if(!h.g&&!h.v){h.Y=1;var p=h.Da;X||v(),H||(X(),H=!0),I.add(p,h),h.A=0}}function md(h){return h.g||h.v||h.A>=3?!1:(h.Y++,h.v=Mo(c(h.Da,h),yE(h,h.A)),h.A++,!0)}n.Da=function(){if(this.v=null,EE(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var h=4*this.T;this.j.info("BP detection timer enabled: "+h),this.B=Mo(c(this.Wa,this),h)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Qt(10),Wc(this),EE(this))};function gd(h){h.B!=null&&(a.clearTimeout(h.B),h.B=null)}function EE(h){h.g=new Ys(h,h.j,"rpc",h.Y),h.u===null&&(h.g.J=h.o),h.g.P=0;var p=qn(h.na);Xe(p,"RID","rpc"),Xe(p,"SID",h.M),Xe(p,"AID",h.K),Xe(p,"CI",h.F?"0":"1"),!h.F&&h.ia&&Xe(p,"TO",h.ia),Xe(p,"TYPE","xmlhttp"),Yo(h,p),h.u&&h.o&&fd(p,h.u,h.o),h.O&&(h.g.H=h.O);var C=h.g;h=h.ba,C.M=1,C.A=qc(qn(p)),C.u=null,C.R=!0,Jb(C,h)}n.Va=function(){this.C!=null&&(this.C=null,Wc(this),md(this),Qt(19))};function Xc(h){h.C!=null&&(a.clearTimeout(h.C),h.C=null)}function wE(h,p){var C=null;if(h.g==p){Xc(h),gd(h),h.g=null;var D=2}else if(hd(h.h,p))C=p.G,eE(h.h,p),D=1;else return;if(h.I!=0){if(p.o)if(D==1){C=p.u?p.u.length:0,p=Date.now()-p.F;var L=h.D;D=Uc(),Jt(D,new Ub(D,C)),Yc(h)}else bE(h);else if(L=p.m,L==3||L==0&&p.X>0||!(D==1&&SI(h,p)||D==2&&md(h)))switch(C&&C.length>0&&(p=h.h,p.i=p.i.concat(C)),L){case 1:qr(h,5);break;case 4:qr(h,10);break;case 3:qr(h,6);break;default:qr(h,2)}}}function yE(h,p){let C=h.Qa+Math.floor(Math.random()*h.Za);return h.isActive()||(C*=2),C*p}function qr(h,p){if(h.j.info("Error code "+p),p==2){var C=c(h.bb,h),D=h.Ua;let L=!D;D=new Xs(D||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Uo(D,"https"),qc(D),L?DI(D.toString(),C):vI(D.toString(),C)}else Qt(2);h.I=0,h.l&&h.l.pa(p),DE(h),mE(h)}n.bb=function(h){h?(this.j.info("Successfully pinged google.com"),Qt(2)):(this.j.info("Failed to ping google.com"),Qt(1))};function DE(h){if(h.I=0,h.ja=[],h.l){let p=tE(h.h);(p.length!=0||h.i.length!=0)&&(g(h.ja,p),g(h.ja,h.i),h.h.i.length=0,m(h.i),h.i.length=0),h.l.oa()}}function vE(h,p,C){var D=C instanceof Xs?qn(C):new Xs(C);if(D.g!="")p&&(D.g=p+"."+D.g),jo(D,D.u);else{var L=a.location;D=L.protocol,p=p?p+"."+L.hostname:L.hostname,L=+L.port;let U=new Xs(null);D&&Uo(U,D),p&&(U.g=p),L&&jo(U,L),C&&(U.h=C),D=U}return C=h.G,p=h.wa,C&&p&&Xe(D,C,p),Xe(D,"VER",h.ka),Yo(h,D),D}function _E(h,p,C){if(p&&!h.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=h.Aa&&!h.ma?new at(new Kc({ab:C})):new at(h.ma),p.Fa(h.L),p}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function TE(){}n=TE.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Zc(){}Zc.prototype.g=function(h,p){return new Bn(h,p)};function Bn(h,p){Gt.call(this),this.g=new pE(p),this.l=h,this.h=p&&p.messageUrlParams||null,h=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(h?h["X-Client-Protocol"]="webchannel":h={"X-Client-Protocol":"webchannel"}),this.g.o=h,h=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(h?h["X-WebChannel-Content-Type"]=p.messageContentType:h={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(h?h["X-WebChannel-Client-Profile"]=p.sa:h={"X-WebChannel-Client-Profile":p.sa}),this.g.U=h,(h=p&&p.Qb)&&!k(h)&&(this.g.u=h),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!k(p)&&(this.g.G=p,h=this.h,h!==null&&p in h&&(h=this.h,p in h&&delete h[p])),this.j=new la(this)}B(Bn,Gt),Bn.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Bn.prototype.close=function(){pd(this.g)},Bn.prototype.o=function(h){var p=this.g;if(typeof h=="string"){var C={};C.__data__=h,h=C}else this.v&&(C={},C.__data__=sd(h),h=C);p.i.push(new pI(p.Ya++,h)),p.I==3&&Yc(p)},Bn.prototype.N=function(){this.g.l=null,delete this.j,pd(this.g),delete this.g,Bn.Z.N.call(this)};function IE(h){rd.call(this),h.__headers__&&(this.headers=h.__headers__,this.statusCode=h.__status__,delete h.__headers__,delete h.__status__);var p=h.__sm__;if(p){e:{for(let C in p){h=C;break e}h=void 0}(this.i=h)&&(h=this.i,p=p!==null&&h in p?p[h]:void 0),this.data=p}else this.data=h}B(IE,rd);function AE(){id.call(this),this.status=1}B(AE,id);function la(h){this.g=h}B(la,TE),la.prototype.ra=function(){Jt(this.g,"a")},la.prototype.qa=function(h){Jt(this.g,new IE(h))},la.prototype.pa=function(h){Jt(this.g,new AE)},la.prototype.oa=function(){Jt(this.g,"b")},Zc.prototype.createWebChannel=Zc.prototype.g,Bn.prototype.send=Bn.prototype.o,Bn.prototype.open=Bn.prototype.m,Bn.prototype.close=Bn.prototype.close,zd=ms.createWebChannelTransport=function(){return new Zc},jd=ms.getStatEventTarget=function(){return Uc()},Ud=ms.Event=Ur,au=ms.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},jc.NO_ERROR=0,jc.TIMEOUT=8,jc.HTTP_ERROR=6,nl=ms.ErrorCode=jc,jb.COMPLETE="complete",Hd=ms.EventType=jb,Mb.EventType=Po,Po.OPEN="a",Po.CLOSE="b",Po.ERROR="c",Po.MESSAGE="d",Gt.prototype.listen=Gt.prototype.J,ua=ms.WebChannel=Mb,JA=ms.FetchXmlHttpFactory=Kc,at.prototype.listenOnce=at.prototype.K,at.prototype.getLastError=at.prototype.Ha,at.prototype.getLastErrorCode=at.prototype.ya,at.prototype.getStatus=at.prototype.ca,at.prototype.getResponseJson=at.prototype.La,at.prototype.getResponseText=at.prototype.la,at.prototype.send=at.prototype.ea,at.prototype.setWithCredentials=at.prototype.Fa,Gd=ms.XhrIo=at}).apply(typeof iu<"u"?iu:typeof self<"u"?self:typeof window<"u"?window:{});var Ke,K=(Ke=class{},Q(Ke,"FOLD_CASE",1),Q(Ke,"LITERAL",2),Q(Ke,"CLASS_NL",4),Q(Ke,"DOT_NL",8),Q(Ke,"ONE_LINE",16),Q(Ke,"NON_GREEDY",32),Q(Ke,"PERL_X",64),Q(Ke,"UNICODE_GROUPS",128),Q(Ke,"WAS_DOLLAR",256),Q(Ke,"LOOKBEHIND",512),Q(Ke,"MATCH_NL",Ke.CLASS_NL|Ke.DOT_NL),Q(Ke,"PERL",Ke.CLASS_NL|Ke.ONE_LINE|Ke.PERL_X|Ke.UNICODE_GROUPS),Q(Ke,"POSIX",0),Q(Ke,"UNANCHORED",0),Q(Ke,"ANCHOR_START",1),Q(Ke,"ANCHOR_BOTH",2),Ke),Rt={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},al=128,Yd=new Int32Array(al),Xd=new Int32Array(al),ou=65535;for(let n=0;n<al;n++)n>=97&&n<=122?Yd[n]=n-32:Yd[n]=n,n>=65&&n<=90?Xd[n]=n+32:Xd[n]=n;var Wd,J=(Wd=class{static toUpperCase(n){if(n<al)return Yd[n];let e=String.fromCodePoint(n).toUpperCase(),t=e.codePointAt(0)>ou?2:1;if(e.length>t)return n;let s=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),r=s.codePointAt(0)>ou?2:1;return s.length>r||s.codePointAt(0)!==n?n:e.codePointAt(0)}static toLowerCase(n){if(n<al)return Xd[n];let e=String.fromCodePoint(n).toLowerCase(),t=e.codePointAt(0)>ou?2:1;if(e.length>t)return n;let s=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),r=s.codePointAt(0)>ou?2:1;return s.length>r||s.codePointAt(0)!==n?n:e.codePointAt(0)}},Q(Wd,"CODES",Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125})),Wd),_=class{constructor(n,e=!1){this.data=n,this.isStride1=e,this.SIZE=e?2:3}getLo(n){return this.data[n*this.SIZE]}getHi(n){return this.data[n*this.SIZE+1]}getStride(n){return this.isStride1?1:this.data[n*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},QA="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",M0=new Uint8Array(256);for(let n=0;n<64;n++)M0[QA.charCodeAt(n)]=n;var V0=n=>{let e=[],t=0,s=0;for(let r=0;r<n.length;r++){let i=M0[n.charCodeAt(r)];t|=(i&31)<<s,(i&32)===0?(e.push(t),t=0,s=0):s+=5}return e},T=(n,e)=>{let t=V0(n),s=e?t.length/2:t.length/3,r=new Uint32Array(s*3),i=0,a=0;for(let o=0;o<s;o++)i+=t[a++],r[o*3]=i,i+=t[a++],r[o*3+1]=i,r[o*3+2]=e?1:t[a++];return r},WA=n=>{let e=V0(n),t=new Map,s=0;for(let r=0;r<e.length;r+=2){s+=e[r];let i=e[r+1],a=i>>>1^-(i&1);t.set(s,s+a)}return t},lu=class{constructor(n){this.initializer=n,this.cache=new Map}has(n){return Object.hasOwn(this.initializer,n)}get(n){if(this.cache.has(n))return this.cache.get(n);let e=this.has(n)?this.initializer[n]():null;return this.cache.set(n,e),e}},ir,dn=(ir=class{static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=WA("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static get Print(){return this._Print||(this._Print=new _(T("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}},Q(ir,"_CASE_ORBIT",null),Q(ir,"_Print",null),Q(ir,"CATEGORIES",new lu({C:()=>new _(T("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new _(T("AfgDgB",!0)),Cf:()=>new _(T("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new _(T("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new _(T("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new _(T("gg2B--B",!0)),L:()=>new _(T("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new _(T("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new _(T("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new _(T("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new _(T("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new _(T("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new _(T("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new _(T("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new _(T("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new _(T("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new _(T("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new _(T("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new _(T("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new _(T("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new _(T("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new _(T("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new _(T("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new _(T("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new _(T("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new _(T("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new _(T("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new _(T("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new _(T("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new _(T("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new _(T("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new _(T("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new _(T("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new _(T("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new _(T("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new _(T("ohIA",!0)),Zp:()=>new _(T("phIA",!0)),Zs:()=>new _(T("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new _(T("wBJIFbF",!0)),Alphabetic:()=>new _(T("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new _(T("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new _(T("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new _(T("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new _(T("7-8DE",!0)),Emoji_Modifier_Base:()=>new _(T("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new _(T("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new _(T("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new _(T("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new _(T("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new _(T("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new _(T("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new _(T("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new _(T("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new _(T("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))})),Q(ir,"SCRIPTS",new lu({Adlam:()=>new _(T("go6DrCFJFB",!0)),Ahom:()=>new _(T("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new _(T("ggxCmS",!0)),Arabic:()=>new _(T("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new _(T("xpBlBDxBDCks9BE",!0)),Avestan:()=>new _(T("g4iC1BEG",!0)),Balinese:()=>new _(T("g4GsCCxB",!0)),Bamum:()=>new _(T("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new _(T("w26CdDF",!0)),Batak:()=>new _(T("g+GzBJD",!0)),Bengali:()=>new _(T("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new _(T("g17CYDY",!0)),Bhaiksuki:()=>new _(T("ggnCICsBCNLc",!0)),Bopomofo:()=>new _(T("qXB6wLqBxDf",!0)),Brahmi:()=>new _(T("ggkCtCFjBKA",!0)),Braille:()=>new _(T("ggK-H",!0)),Buginese:()=>new _(T("gwGbDB",!0)),Buhid:()=>new _(T("g6FT",!0)),Canadian_Aboriginal:()=>new _(T("ggF-TxRlC7tgCP",!0)),Carian:()=>new _(T("g1gCwB",!0)),Caucasian_Albanian:()=>new _(T("wphCzBMA",!0)),Chakma:()=>new _(T("gokC0BCR",!0)),Cham:()=>new _(T("gwqB2BKNDJDD",!0)),Cherokee:()=>new _(T("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new _(T("w9jCb",!0)),Common:()=>new _(T("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new _(T("ifNxkKzDGG",!0)),Cuneiform:()=>new _(T("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new _(T("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new _(T("w8rCiD",!0)),Cyrillic:()=>new _(T("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new _(T("gghCvC",!0)),Devanagari:()=>new _(T("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new _(T("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new _(T("ggmC7B",!0)),Duployan:()=>new _(T("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new _(T("ggsC1iBL68D",!0)),Elbasan:()=>new _(T("gohCnB",!0)),Elymaic:()=>new _(T("g-jCW",!0)),Ethiopic:()=>new _(T("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new _(T("gqjClBEcJB",!0)),Georgian:()=>new _(T("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new _(T("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new _(T("w5gCa",!0)),Grantha:()=>new _(T("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new _(T("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new _(T("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new _(T("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new _(T("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new _(T("go4C5B",!0)),Han:()=>new _(T("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new _(T("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new _(T("gojCnBJJ",!0)),Hanunoo:()=>new _(T("g5FU",!0)),Hatran:()=>new _(T("gniCSCBGE",!0)),Hebrew:()=>new _(T("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new _(T("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new _(T("giiCVCI",!0)),Inherited:()=>new _(T("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new _(T("g7iCSGH",!0)),Inscriptional_Parthian:()=>new _(T("g6iCVDH",!0)),Javanese:()=>new _(T("gsqBtCDJFB",!0)),Kaithi:()=>new _(T("gkkCiCLA",!0)),Kannada:()=>new _(T("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new _(T("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new _(T("g4nCQCoBEc",!0)),Kayah_Li:()=>new _(T("goqBtBCA",!0)),Kharoshthi:()=>new _(T("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new _(T("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new _(T("g8F9CDJHJnPf",!0)),Khojki:()=>new _(T("gwkCRCuB",!0)),Khudawadi:()=>new _(T("w1kC6BGJ",!0)),Kirat_Rai:()=>new _(T("gq7C5B",!0)),Lao:()=>new _(T("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new _(T("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new _(T("ggH3BEOEC",!0)),Limbu:()=>new _(T("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new _(T("gwhC2JKVLH",!0)),Linear_B:()=>new _(T("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new _(T("wmpBvBx1eA",!0)),Lycian:()=>new _(T("g0gCc",!0)),Lydian:()=>new _(T("gpiCZGA",!0)),Mahajani:()=>new _(T("wqkCmB",!0)),Makasar:()=>new _(T("g3nCY",!0)),Malayalam:()=>new _(T("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new _(T("giCbDA",!0)),Manichaean:()=>new _(T("g2iCmBFL",!0)),Marchen:()=>new _(T("wjnCfDVCN",!0)),Masaram_Gondi:()=>new _(T("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new _(T("gy7C6C",!0)),Meetei_Mayek:()=>new _(T("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new _(T("gg6DkGDP",!0)),Meroitic_Cursive:()=>new _(T("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new _(T("gsiCf",!0)),Miao:()=>new _(T("g47CqCF4BIQ",!0)),Modi:()=>new _(T("gwlCkCMJ",!0)),Mongolian:()=>new _(T("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new _(T("gy6CeCJFB",!0)),Multani:()=>new _(T("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new _(T("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new _(T("gkiCeJI",!0)),Nag_Mundari:()=>new _(T("wm5DpB",!0)),Nandinagari:()=>new _(T("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new _(T("gsGrBFZHKEB",!0)),Newa:()=>new _(T("gglC7CCE",!0)),Nko:()=>new _(T("g+B6BDC",!0)),Nushu:()=>new _(T("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new _(T("go4DsBENDJFB",!0)),Ogham:()=>new _(T("g0Fc",!0)),Ol_Chiki:()=>new _(T("wiHvB",!0)),Ol_Onal:()=>new _(T("wu5DqBFA",!0)),Old_Hungarian:()=>new _(T("gkjCyBOyBIF",!0)),Old_Italic:()=>new _(T("g4gCjBKC",!0)),Old_North_Arabian:()=>new _(T("g0iCf",!0)),Old_Permic:()=>new _(T("w6gCqB",!0)),Old_Persian:()=>new _(T("g9gCjBFN",!0)),Old_Sogdian:()=>new _(T("g4jCnB",!0)),Old_South_Arabian:()=>new _(T("gziCf",!0)),Old_Turkic:()=>new _(T("ggjCoC",!0)),Old_Uyghur:()=>new _(T("w7jCZ",!0)),Oriya:()=>new _(T("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new _(T("wlhCjBFjB",!0)),Osmanya:()=>new _(T("gkhCdDJ",!0)),Pahawh_Hmong:()=>new _(T("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new _(T("gjiCf",!0)),Pau_Cin_Hau:()=>new _(T("g2mC4B",!0)),Phags_Pa:()=>new _(T("giqB3B",!0)),Phoenician:()=>new _(T("goiCbEA",!0)),Psalter_Pahlavi:()=>new _(T("g8iCRIDNG",!0)),Rejang:()=>new _(T("wpqBjBMA",!0)),Runic:()=>new _(T("g1FqCEK",!0)),Samaritan:()=>new _(T("ggCtBDO",!0)),Saurashtra:()=>new _(T("gkqBlCJL",!0)),Sharada:()=>new _(T("gskC-ChsCH",!0)),Shavian:()=>new _(T("wihCvB",!0)),Siddham:()=>new _(T("gslC1BDlB",!0)),Sidetic:()=>new _(T("gqiCZ",!0)),SignWriting:()=>new _(T("gg2DrUQECO",!0)),Sinhala:()=>new _(T("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new _(T("w5jCpB",!0)),Sora_Sompeng:()=>new _(T("wmkCYIJ",!0)),Soyombo:()=>new _(T("wymCyC",!0)),Sundanese:()=>new _(T("g8G-BhIH",!0)),Sunuwar:()=>new _(T("g+mChBPJ",!0)),Syloti_Nagri:()=>new _(T("ggqBsB",!0)),Syriac:()=>new _(T("g4BNC7BDCxIK",!0)),Tagalog:()=>new _(T("g4FVKA",!0)),Tagbanwa:()=>new _(T("g7FMCCCB",!0)),Tai_Le:()=>new _(T("wqGdDE",!0)),Tai_Tham:()=>new _(T("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new _(T("g0qBiCZE",!0)),Tai_Yo:()=>new _(T("g25DeCVJB",!0)),Takri:()=>new _(T("g0lC5BHJ",!0)),Tamil:()=>new _(T("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new _(T("wz6CuCCJ",!0)),Tangut:()=>new _(T("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new _(T("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new _(T("g8BxB",!0)),Thai:()=>new _(T("hwD5BGb",!0)),Tibetan:()=>new _(T("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new _(T("wpL3BIBPA",!0)),Tirhuta:()=>new _(T("gklCnCJJ",!0)),Todhri:()=>new _(T("guhCzB",!0)),Tolong_Siki:()=>new _(T("wtnCrBFJ",!0)),Toto:()=>new _(T("w04De",!0)),Tulu_Tigalari:()=>new _(T("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new _(T("g8gCdCA",!0)),Unknown:()=>new _(T("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new _(T("gopBrJ",!0)),Vithkuqi:()=>new _(T("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new _(T("g24D5BGA",!0)),Warang_Citi:()=>new _(T("glmCyCNA",!0)),Yezidi:()=>new _(T("g0jCpBCCDB",!0)),Yi:()=>new _(T("ggoBskBE2B",!0)),Zanabazar_Square:()=>new _(T("gwmCnC",!0))})),Q(ir,"FOLD_CATEGORIES",new lu({L:()=>new _(T("laA",!0)),LC:()=>new _(T("laA",!0)),Ll:()=>new _(T("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new _(T("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new _(T("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new _(T("5cgBgBlgHAB",!1)),Mn:()=>new _(T("5cgBgBlgHAB",!1)),Emoji:()=>new _(T("8mJA",!0)),Extended_Pictographic:()=>new _(T("8mJA",!0)),Lowercase:()=>new _(T("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new _(T("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new _(T("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))})),Q(ir,"FOLD_SCRIPT",new lu({Common:()=>new _(T("8cgBgB",!1)),Greek:()=>new _(T("1FwUwU",!1)),Inherited:()=>new _(T("5cgBgBlgHAB",!1))})),ir),Ve,he=(Ve=class{static isUnsearchable(e){return e===Ve.RUNE_ERROR||e>=Ve.MIN_HIGH_SURROGATE&&e<=Ve.MAX_LOW_SURROGATE}static is32(e,t){let s=0,r=e.length;for(;s<r;){let i=s+Math.floor((r-s)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let l=e.getStride(i);return(t-a)%l===0}t<a?r=i:s=i+1}return!1}static is(e,t){if(t<=Ve.MAX_LATIN1){for(let s=0;s<e.length;s++){if(t>e.getHi(s))continue;let r=e.getLo(s);if(t<r)return!1;let i=e.getStride(s);return(t-r)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Ve.is32(e,t)}static isPrint(e){return e<=Ve.MAX_LATIN1?e>=32&&e<Ve.MAX_ASCII||e>=161&&e!==173:Ve.is(dn.Print,e)}static simpleFold(e){if(dn.CASE_ORBIT.has(e))return dn.CASE_ORBIT.get(e);if(e<=Ve.MAX_ASCII){let t=J.toLowerCase(e);return t!==e?t:J.toUpperCase(e)}return e}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Ve.MAX_ASCII&&t<=Ve.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let s=Ve.simpleFold(e);s!==e;s=Ve.simpleFold(s))if(s===t)return!0;return!1}},Q(Ve,"MAX_RUNE",1114111),Q(Ve,"RUNE_ERROR",65533),Q(Ve,"MAX_ASCII",127),Q(Ve,"MAX_LATIN1",255),Q(Ve,"MAX_BMP",65535),Q(Ve,"MIN_FOLD",65),Q(Ve,"MAX_FOLD",125251),Q(Ve,"MIN_HIGH_SURROGATE",55296),Q(Ve,"MAX_HIGH_SURROGATE",56319),Q(Ve,"MIN_LOW_SURROGATE",56320),Q(Ve,"MAX_LOW_SURROGATE",57343),Q(Ve,"MIN_SUPPLEMENTARY_CODE_POINT",65536),Ve),ol=class extends Error{constructor(n){super(n),this.name="RE2JSException"}},He=class extends ol{constructor(n,e=null){let t=`error parsing regexp: ${n}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=n,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},il=class extends ol{constructor(n){super(n),this.name="RE2JSCompileException"}},sn=class extends ol{constructor(n){super(n),this.name="RE2JSGroupException"}},G0=class extends ol{constructor(n){super(n),this.name="RE2JSFlagsException"}},pu=class extends ol{constructor(n){super(n),this.name="RE2JSInternalException"}},ef=256,H0=new Uint8Array(ef);for(let n=0;n<ef;n++)H0[n]=97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57||n===95?1:0;var qd=null,Kd=null,Me,ie=(Me=class{static emptyInts(){return[]}static isString(e){return typeof e=="string"||Object.prototype.toString.call(e)==="[object String]"}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static checkPattern(e){if(!Me.isString(e))throw new TypeError(`The pattern must be a string, not ${Me.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(e){if(!Me.isString(e)&&!Me.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Me.typeName(e)}`)}static checkFlags(e){let t=Rt.MULTILINE|Rt.DOTALL|Rt.CASE_INSENSITIVE|Rt.DISABLE_UNICODE_GROUPS|Rt.LONGEST_MATCH|Rt.LOOKBEHINDS;if(!Number.isInteger(e)||(e&~t)!==0)throw new G0("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return J.CODES[0]<=e&&e<=J.CODES[9]||J.CODES.a<=e&&e<=J.CODES.z||J.CODES.A<=e&&e<=J.CODES.Z}static unhex(e){return J.CODES[0]<=e&&e<=J.CODES[9]?e-J.CODES[0]:J.CODES.a<=e&&e<=J.CODES.f?e-J.CODES.a+10:J.CODES.A<=e&&e<=J.CODES.F?e-J.CODES.A+10:-1}static escapeRune(e){let t="";if(he.isPrint(e))Me.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case J.CODES['"']:t+='\\"';break;case J.CODES["\\"]:t+="\\\\";break;case J.CODES["	"]:t+="\\t";break;case J.CODES[`
`]:t+="\\n";break;case J.CODES["\r"]:t+="\\r";break;case J.CODES["\b"]:t+="\\b";break;case J.CODES["\f"]:t+="\\f";break;default:{let s=e.toString(16);e<256?(t+="\\x",s.length===1&&(t+="0"),t+=s):t+=`\\x{${s}}`;break}}return t}static stringToRunes(e){let t=String(e),s=[],r=0;for(;r<t.length;){let i=t.codePointAt(r);s.push(i),r+=i>he.MAX_BMP?2:1}return new Int32Array(s)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<ef?H0[e]===1:!1}static emptyOpContext(e,t){let s=0;return e<0&&(s|=Me.EMPTY_BEGIN_TEXT|Me.EMPTY_BEGIN_LINE),e===10&&(s|=Me.EMPTY_BEGIN_LINE),t<0&&(s|=Me.EMPTY_END_TEXT|Me.EMPTY_END_LINE),t===10&&(s|=Me.EMPTY_END_LINE),Me.isWordRune(e)!==Me.isWordRune(t)?s|=Me.EMPTY_WORD_BOUNDARY:s|=Me.EMPTY_NO_WORD_BOUNDARY,s}static quoteMeta(e){return e.split("").map(t=>Me.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>he.MAX_BMP?2:1}static toArray(e){let t=e.length,s=new Array(t);for(let r=0;r<t;r++)s[r]=e[r];return s}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return qd||(qd=new TextEncoder),qd.encode(e);{let t=[],s=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[s++]=i:i<2048?(t[s++]=i>>6|192,t[s++]=i&63|128):(i&64512)===he.MIN_HIGH_SURROGATE&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===he.MIN_LOW_SURROGATE?(i=he.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[s++]=i>>18|240,t[s++]=i>>12&63|128,t[s++]=i>>6&63|128,t[s++]=i&63|128):(t[s++]=i>>12|224,t[s++]=i>>6&63|128,t[s++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){Kd||(Kd=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return Kd.decode(t)}else{let t=[],s=0,r=0;for(;s<e.length;){let i=e[s++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[s++];t[r++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[s++],o=e[s++],l=e[s++],c=((i&7)<<18|(a&63)<<12|(o&63)<<6|l&63)-he.MIN_SUPPLEMENTARY_CODE_POINT;t[r++]=String.fromCharCode(he.MIN_HIGH_SURROGATE+(c>>10)),t[r++]=String.fromCharCode(he.MIN_LOW_SURROGATE+(c&1023))}else{let a=e[s++],o=e[s++];t[r++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},Q(Me,"METACHARACTERS","\\.+*?()|[]{}^$"),Q(Me,"EMPTY_BEGIN_LINE",1),Q(Me,"EMPTY_END_LINE",2),Q(Me,"EMPTY_BEGIN_TEXT",4),Q(Me,"EMPTY_END_TEXT",8),Q(Me,"EMPTY_WORD_BOUNDARY",16),Q(Me,"EMPTY_NO_WORD_BOUNDARY",32),Q(Me,"EMPTY_ALL",-1),Me),U0=(n=[],e=0)=>{let t=Object.create(null);for(let s=0;s<n.length;s++){let r=n[s],i=e+s;t[r]=i,t[i]=r}return Object.freeze(t)},ar,ei=(ar=class{getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===ar.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===ar.Encoding.UTF_16}},Q(ar,"Encoding",U0(["UTF_16","UTF_8"])),ar),l0=class extends ei{constructor(n=null){super(),this.bytes=n}getEncoding(){return ei.Encoding.UTF_8}asCharSequence(){return ie.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},YA=class extends ei{constructor(n=null){super(),this.charSequence=n}getEncoding(){return ei.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return ie.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Yr=class{static utf16(n){return ie.checkInput(n),new YA(n)}static utf8(n){return ie.isByteArray(n)?new l0(n):new l0(ie.stringToUtf8ByteArray(n))}},Yt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},On,XA=(On=class extends Yt{constructor(e,t=0,s=e.length){super(),this.bytes=e,this.start=t,this.end=s}hasString(e,t){let s=e.bytes;if(s.length===0)return!0;let r=this.indexOf(this.bytes,s,this.start+t);return r!==-1&&r<=this.end-s.length}hasAnyString(e,t){return e.automaton8().searchUTF8(this.bytes,this.start+t,this.end)}step(e){if(e+=this.start,e>=this.end)return Yt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let s,r,i=128,a=191;if(t>=194&&t<=223)s=2,r=t&31;else if(t>=224&&t<=239)s=3,r=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)s=4,r=t&7,t===240?i=144:t===244&&(a=143);else return On.RUNE_ERROR_STEP;if(e+s>this.end)return On.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return On.RUNE_ERROR_STEP;if(r=r<<6|o&63,s>2){let l=this.bytes[e+2]&255;if((l&192)!==128)return On.RUNE_ERROR_STEP;if(r=r<<6|l&63,s>3){let c=this.bytes[e+3]&255;if((c&192)!==128)return On.RUNE_ERROR_STEP;r=r<<6|c&63}}return r<<3|s}index(e,t){t+=this.start;let s=this.indexOf(this.bytes,e.prefixUTF8,t);return s<0?s:s-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let r=e-1;if(t=this.bytes[r--],t>=128){let i=e-4;for(i<this.start&&(i=this.start);r>=i&&(this.bytes[r]&192)===128;)r--;r<this.start&&(r=this.start);let a=this.step(r-this.start);t=r+(a&7)===e?a>>3:he.RUNE_ERROR}}let s=e<this.end?this.step(e-this.start)>>3:-1;return ie.emptyOpContext(t,s)}indexOf(e,t,s=0){let r=t.length;if(r===0)return s<=this.end?s:-1;let i=t[0],a=this.end-r,o=typeof e.indexOf=="function",l=s;for(;l<=a;){if(o){if(l=e.indexOf(i,l),l===-1||l>a)return-1}else{for(;l<=a&&e[l]!==i;)l++;if(l>a)return-1}let c=!0;for(let u=1;u<r;u++)if(e[l+u]!==t[u]){c=!1;break}if(c)return l;l++}return-1}prefixLength(e){return e.prefixUTF8.length}},Q(On,"RUNE_ERROR_STEP",he.RUNE_ERROR<<3|1),On),ZA=class extends Yt{constructor(n,e=0,t=n.length){super(),this.charSequence=n,this.start=e,this.end=t}hasString(n,e){let t=this.charSequence.indexOf(n.str,this.start+e);return t!==-1&&t<=this.end-n.str.length}hasAnyString(n,e){return n.automaton16().searchUTF16(this.charSequence,this.start+e,this.end)}step(n){if(n+=this.start,n>=this.end)return Yt.EOF();let e=this.charSequence.charCodeAt(n);if(e<he.MIN_HIGH_SURROGATE||e>he.MAX_HIGH_SURROGATE||n+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(n+1);return t>=he.MIN_LOW_SURROGATE&&t<=he.MAX_LOW_SURROGATE?(e-he.MIN_HIGH_SURROGATE)*1024+(t-he.MIN_LOW_SURROGATE)+he.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(n,e){e+=this.start;let t=this.charSequence.indexOf(n.prefix,e);return t<0||t>this.end-n.prefix.length?-1:t-e}context(n){n+=this.start;let e=n>this.start&&n<=this.end?this.charSequence.charCodeAt(n-1):-1,t=n<this.end?this.charSequence.charCodeAt(n):-1;return ie.emptyOpContext(e,t)}prefixLength(n){return n.prefix.length}},qe=class{static fromUTF8(n,e=0,t=n.length){return new XA(n,e,t)}static fromUTF16(n,e=0,t=void 0){return ie.checkInput(n),new ZA(n,e,t??n.length)}},Xr,c0=(Xr=class{static quoteReplacement(e,t=!1){return t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(s=>{let r=s.codePointAt(0);return r===J.CODES["\\"]||r===J.CODES.$?`\\${s}`:s}).join(""):e.indexOf("$")<0?e:e.split("").map(s=>s.codePointAt(0)===J.CODES.$?"$$":s).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let s=this.patternInput.re2();this.patternGroupCount=s.numberOfCapturingGroups(),this.groups=[],this.namedGroups=s.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=s.numberOfInstructions(),this.lookbehindState=null,t instanceof ei?this.resetMatcherInput(t):ie.isByteArray(t)?this.resetMatcherInput(Yr.utf8(t)):this.resetMatcherInput(Yr.utf16(t))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof ei||(ie.isByteArray(e)?e=Yr.utf8(e):e=Yr.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new sn(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new sn(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){let r=this.namedGroups[e];if(!Number.isFinite(r))throw new sn(`group '${e}' not found`);e=r}let t=this.start(e),s=this.end(e);return t<0&&s<0?null:this.substring(t,s)}getNamedGroups(){if(!this.hasMatch)throw new sn("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new sn(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new sn("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.matcherInputLength,s=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],t,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!s[0])throw new sn("inconsistency in matching group data");this.groups=s[1],this.hasGroups=!0}matches(){return this.genMatch(0,K.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,K.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new sn(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?qe.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):qe.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,K.UNANCHORED)}genMatch(e,t){let s=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState);return s[0]?(this.groups=s[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?ie.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){let s="",r=this.start(),i=this.end();return this.appendPos<r&&(s+=this.substring(this.appendPos,r)),this.appendPos=i,s+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),s}appendReplacementInternalJava(e){let t="",s=0,r=e.length,i=0;for(;i<r;){let a=e.codePointAt(i);if(a===J.CODES["\\"]){if(s<i&&(t+=e.substring(s,i)),i++,i>=r)throw new sn("character to be escaped is missing");s=i,i++;continue}if(a===J.CODES.$){if(s<i&&(t+=e.substring(s,i)),i+1>=r)throw new sn("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(J.CODES[0]<=o&&o<=J.CODES[9]){let l=o-J.CODES[0],c=i+2;for(;c<r;c++){let B=e.codePointAt(c);if(B<J.CODES[0]||B>J.CODES[9]||l*10+B-J.CODES[0]>this.patternGroupCount)break;l=l*10+B-J.CODES[0]}if(l>this.patternGroupCount)throw new sn(`n > number of groups: ${l}`);let u=this.group(l);u!==null&&(t+=u),i=c,s=i}else if(o===J.CODES["{"]){let l=i+2;for(;l<r&&e.codePointAt(l)!==J.CODES["}"];)l++;if(l>=r)throw new sn("named capture group is missing trailing '}'");let c=e.substring(i+2,l),u=this.group(c);u!==null&&(t+=u),i=l+1,s=i}else throw new sn("Illegal group reference");continue}i++}return s<r&&(t+=e.substring(s,r)),t}appendReplacementInternalJs(e){let t=a=>a>=48&&a<=57,s=this.patternGroupCount,r="",i=0;for(;i<e.length;){let a=e.indexOf("$",i);if(a<0)break;r+=e.substring(i,a),i=a;let o=e.charCodeAt(i+1);if(o===J.CODES.$)r+="$",i+=2;else if(o===J.CODES["&"])r+=this.group(0),i+=2;else if(o===J.CODES["`"])r+=this.substring(0,this.start(0)),i+=2;else if(o===J.CODES["'"])r+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(o)){let l=1,c=o-48,u=e.charCodeAt(i+2);if(t(u)&&c*10+u-48<=s&&(l=2,c=c*10+u-48),c>=1&&c<=s){let B=this.group(c);B!==null&&(r+=B)}else r+=e.substring(i,i+1+l);i+=1+l}else if(o===J.CODES["<"]&&this.hasNamedGroups){let l=e.indexOf(">",i+2);if(l<0)r+="$<",i+=2;else{let c=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,c)){let u=this.group(c);u!==null&&(r+=u)}i=l+1}}else r+="$",i+=1}return r+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,s=!1){let r="";this.reset();let i=typeof e=="function",a=null;if(i){if(this.groupCount()>=Xr.MAX_REPLACER_ARGS)throw new sn("Too many capture groups to safely invoke replacer function");a=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(r+=i?this.appendReplacementFunc(e,a):this.appendReplacement(e,s),!!t););return r+=this.appendTail(),r}appendReplacementFunc(e,t){let s="",r=this.start(),i=this.end();this.appendPos<r&&(s+=this.substring(this.appendPos,r)),this.appendPos=i;let a=this.matchArray();return a.push(r,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),s+=String(e(...a)),s}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let s=this.group(t);e.push(s===null?void 0:s)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},Q(Xr,"MAX_REPLACER_ARGS",65535),Xr),xe,j=(xe=class{static isRuneOp(e){return xe.RUNE<=e&&e<=xe.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let s of e)t+=ie.escapeRune(s);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&K.FOLD_CASE)!==0?he.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let s=0,r=t>>1;for(;r>1;){let a=r>>1;s+=this.runes[s+a<<1]<=e?a:0,r-=a}s+=this.runes[s<<1]<=e?1:0;let i=s-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&K.FOLD_CASE)!==0?he.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let s=0,r=t>>1;for(;r>1;){let a=r>>1;s+=this.runes[s+a<<1]<=e?a:0,r-=a}s+=this.runes[s<<1]<=e?1:0;let i=s-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case xe.ALT:return`alt -> ${this.out}, ${this.arg}`;case xe.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case xe.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case xe.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case xe.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case xe.FAIL:return"fail";case xe.NOP:return`nop -> ${this.out}`;case xe.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case xe.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case xe.RUNE:return this.runes===null?"rune <null>":["rune ",xe.escapeRunes(this.runes),(this.arg&K.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case xe.RUNE1:return`rune1 ${xe.escapeRunes(this.runes)} -> ${this.out}`;case xe.RUNE_ANY:return`any -> ${this.out}`;case xe.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},Q(xe,"ALT",1),Q(xe,"ALT_MATCH",2),Q(xe,"CAPTURE",3),Q(xe,"EMPTY_WIDTH",4),Q(xe,"FAIL",5),Q(xe,"MATCH",6),Q(xe,"NOP",7),Q(xe,"RUNE",8),Q(xe,"RUNE1",9),Q(xe,"RUNE_ANY",10),Q(xe,"RUNE_ANY_NOT_NL",11),Q(xe,"LB_WRITE",12),Q(xe,"LB_CHECK",13),xe),Zr,u0=(Zr=class{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}init(e){this.ncap=e;let t=Math.min(this.densePcs.length,Zr.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,s=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));s.set(this.denseCaps),this.denseCaps=s}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},Q(Zr,"INITIAL_THREADS",32),Zr),e1=class{constructor(n){this.pos=-1,this.pcs=new Int32Array(n.numInst()),this.size=0,this.lbTable=new Int32Array(n.numLb+1)}reset(){this.pos=-1,this.size=0}},j0=class z0{static fromRE2(e){let t=new z0;return t.prog=e.prog,t.re2=e,t.q0=new u0(t.prog.numInst()),t.q1=new u0(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?ie.emptyInts():ie.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,s,r=null){let i=this.re2.cond;if(i===ie.EMPTY_ALL||(s===K.ANCHOR_START||s===K.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,l=t,c=!1;a&&(r!==null&&r.pos>=0&&r.pos<=t?(l=r.pos,c=!0):l=0);let u=a&&r!==null,B=this.q0,f=this.q1,m=e.step(l),g=m>>3,w=m&7,y=-1,x=0;m!==Yt.EOF()&&(m=e.step(l+w),y=m>>3,x=m&7);let F;for(l===0?F=ie.emptyOpContext(-1,g):F=e.context(l),a&&(c?this.restoreLookbehinds(r,B,F):this.spawnLookbehinds(B,l,F));;){if(B.mainThreads===0){if((i&ie.EMPTY_BEGIN_TEXT)!==0&&l!==0||(s===K.ANCHOR_START||s===K.ANCHOR_BOTH)&&l!==0||this.matched)break;if(this.prog.numLb===0&&B.isEmpty()&&this.re2.prefix.length!==0&&y!==this.re2.prefixRune&&e.canCheckPrefix()){let X=e.index(this.re2,l);if(X<0)break;l+=X,m=e.step(l),g=m>>3,w=m&7,m=e.step(l+w),y=m>>3,x=m&7,F=e.context(l)}}l>=o&&(u&&(this.saveLookbehinds(r,B,l),u=!1),!this.matched&&(l===0||s===K.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=l),this.add(B,this.prog.start,l,this.matchcap,0,F)));let S=l+w;if(F=e.context(S),this.step(B,f,l,S,g,F,s,l===e.endPos()),w===0||this.ncap===0&&this.matched)break;l+=w,g=y,w=x,g!==-1&&(m=e.step(l+w),y=m>>3,x=m&7);let V=B;B=f,f=V}return B.clear(),f.clear(),this.matched}matchSet(e,t,s){let r=this.re2.cond;if(r===ie.EMPTY_ALL)return[];if((s===K.ANCHOR_START||s===K.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,l=this.q1,c=e.step(i),u=c>>3,B=c&7,f=-1,m=0;c!==Yt.EOF()&&(c=e.step(i+B),f=c>>3,m=c&7);let g=i===0?ie.emptyOpContext(-1,u):e.context(i),w=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,g);!(o.mainThreads===0&&((r&ie.EMPTY_BEGIN_TEXT)!==0&&i!==0||(s===K.ANCHOR_START||s===K.ANCHOR_BOTH)&&i!==0));){(i===0||s===K.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,g);let y=i+B;g=e.context(y);for(let F=0;F<o.size;F++){let S=o.densePcs[F],V=this.prog.inst[S],X=F*this.ncap,H=!1;switch(V.op){case j.MATCH:if(s===K.ANCHOR_BOTH&&i!==e.endPos())break;w.add(V.arg);break;case j.RUNE:H=V.matchRune(u);break;case j.RUNE1:H=u===V.runes[0];break;case j.RUNE_ANY:H=!0;break;case j.RUNE_ANY_NOT_NL:H=u!==10;break;default:continue}H&&this.add(l,V.out,y,o.denseCaps,X,g)}if(o.clear(),B===0)break;i+=B,u=f,B=m,u!==-1&&(c=e.step(i+B),f=c>>3,m=c&7);let x=o;o=l,l=x}return l.clear(),Array.from(w).sort((y,x)=>y-x)}step(e,t,s,r,i,a,o,l){let c=this.re2.longest;for(let u=0;u<e.size;u++){let B=e.densePcs[u],f=u*this.ncap;if(c&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[f])continue;let m=this.prog.inst[B],g=!1;switch(m.op){case j.MATCH:if(o===K.ANCHOR_BOTH&&!l)break;if(this.ncap>0&&(!c||!this.matched||this.matchcap[1]<s)){e.denseCaps[f+1]=s;for(let w=0;w<this.ncap;w++)this.matchcap[w]=e.denseCaps[f+w]}c||(e.size=0),this.matched=!0;break;case j.RUNE:g=m.matchRune(i);break;case j.RUNE1:g=i===m.runes[0];break;case j.RUNE_ANY:g=!0;break;case j.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,m.out,r,e.denseCaps,f,a)}e.clear()}spawnLookbehinds(e,t,s){for(let r=0;r<this.prog.lbStarts.length;r++)this.add(e,this.prog.lbStarts[r],t,this.matchcap,0,s)}restoreLookbehinds(e,t,s){this.lbTable.set(e.lbTable);for(let r=0;r<e.size;r++)this.add(t,e.pcs[r],e.pos,this.matchcap,0,s)}saveLookbehinds(e,t,s){let r=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&j.isRuneOp(this.prog.inst[a].op)&&(e.pcs[r++]=a)}e.size=r,e.pos=s,e.lbTable.set(this.lbTable)}add(e,t,s,r,i,a){let o=this.addStack,l=0;for(;;){for(;t!==0&&!e.contains(t);){let u=e.add(t),B=this.prog.inst[t];switch(B.op){case j.FAIL:t=0;break;case j.ALT:case j.ALT_MATCH:o[l++]=B.arg,o[l++]=0,t=B.out;break;case j.EMPTY_WIDTH:t=(B.arg&~a)===0?B.out:0;break;case j.NOP:t=B.out;break;case j.CAPTURE:B.arg<this.ncap&&(o[l++]=-B.arg-1,o[l++]=r[i+B.arg],r[i+B.arg]=s),t=B.out;break;case j.LB_WRITE:this.lbTable[Math.abs(B.arg)]=s,t=B.out;break;case j.LB_CHECK:B.arg>0?t=this.lbTable[B.arg]===s?B.out:0:t=this.lbTable[-B.arg]!==s?B.out:0;break;case j.MATCH:case j.RUNE:case j.RUNE1:case j.RUNE_ANY:case j.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let f=u*this.ncap;f+this.ncap>e.denseCaps.length&&e.growCaps(f+this.ncap);for(let m=0;m<this.ncap;m++)e.denseCaps[f+m]=r[i+m]}t=0;break;default:throw new pu("unhandled")}}if(l===0)return;l-=2;let c=o[l];c<0?(r[i-c-1]=o[l+1],t=0):t=c}}},t1=(n,e,t)=>{let s=-2128831035;for(let r=0;r<n.length;r++)s^=n[r],s=Math.imul(s,16777619);s^=e,s=Math.imul(s,16777619);for(let r=0;r<t.length;r++)s^=t[r],s=Math.imul(s,16777619);return s},h0=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},B0=(n,e,t,s)=>n.flag===t&&h0(n.nfaStates,e)&&h0(n.matchIDs,s),Jd=[],sl=-1,cu=class{constructor(n,e,t){this.nfaStates=n,this.flag=e,this.isMatch=(e&tf.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Le,tf=(Le=class{constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let s=0;s<e.numInst();s++){let r=e.getInst(s).op;if(r===j.LB_WRITE||r===j.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(r,i)=>{e.add(r),e.add(i+1)};for(let r=0;r<this.prog.numInst();r++){let i=this.prog.getInst(r);switch(i.op){case j.RUNE:case j.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&K.FOLD_CASE)!==0)for(let a=he.simpleFold(i.runes[0]);a!==i.runes[0];a=he.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case j.RUNE_ANY_NOT_NL:t(10,10);break;case j.EMPTY_WIDTH:(i.arg&(ie.EMPTY_BEGIN_LINE|ie.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(ie.EMPTY_WORD_BOUNDARY|ie.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let s=new Int32Array(he.MAX_LATIN1+1);for(let r=0;r<=he.MAX_LATIN1;r++)s[r]=this.searchClass(r);this.latin1Class=s}runeClass(e){return e<=he.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,s=0,r=t.length;for(;s<r;){let i=s+r>>1;t[i]<=e?s=i+1:r=i}return s}closure(e,t){let s=new Set,r=Array.from(e),i=0;for(;r.length>0;){let a=r.pop();if(a===0||s.has(a))continue;s.add(a);let o=this.prog.getInst(a);switch(o.op){case j.ALT:case j.ALT_MATCH:r.push(o.out),r.push(o.arg);break;case j.NOP:case j.CAPTURE:r.push(o.out);break;case j.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&r.push(o.out)}}return{pcs:Array.from(s).sort((a,o)=>a-o),needflags:i}}getState(e,t,s){let r=t1(e,t,s),i=this.stateCache.get(r);if(i instanceof cu){if(B0(i,e,t,s))return i}else if(i!==void 0){for(let l=0;l<i.length;l++)if(B0(i[l],e,t,s))return i[l]}let a=Le.stateCost(e,s);if(this.memBudget<a)return null;this.memBudget-=a;let o=new cu(e,t,s);return i===void 0?this.stateCache.set(r,o):i instanceof cu?this.stateCache.set(r,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let s=t.length===0?0:Le.ARRAY_OVERHEAD+Le.ELEMENT_SIZE*t.length;return Le.STATE_OVERHEAD+Le.ELEMENT_SIZE*e.length+s}*cachedStates(){for(let e of this.stateCache.values())e instanceof cu?yield e:yield*e}makeState(e,t,s){let r=this.closure(e,t&Le.FLAG_EMPTY_MASK),i=t;return r.needflags===0&&(i&=Le.FLAG_MATCH),i|=r.needflags<<Le.FLAG_NEED_SHIFT,this.getState(r.pcs,i,s)}allocTable(e,t){let s=this.numClasses+1,r=Le.TABLE_OVERHEAD+Le.ELEMENT_SIZE*s;if(this.memBudget<r)return null;this.memBudget-=r;let i=new Array(s).fill(null);return t===K.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,s,r){let i=r===K.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let F=i[t];if(F!==null)return F}else if(i=this.allocTable(e,r),i===null)return null;let a=e.flag>>>Le.FLAG_NEED_SHIFT,o=e.flag&Le.FLAG_EMPTY_MASK,l=o,c=0;s===10&&(l|=ie.EMPTY_END_LINE,c|=ie.EMPTY_BEGIN_LINE),s===sl&&(l|=ie.EMPTY_END_LINE|ie.EMPTY_END_TEXT);let u=(e.flag&Le.FLAG_LAST_WORD)!==0,B=s!==sl&&ie.isWordRune(s);l|=B===u?ie.EMPTY_NO_WORD_BOUNDARY:ie.EMPTY_WORD_BOUNDARY;let f=e.nfaStates;(l&~o&a)!==0&&(f=this.closure(f,l).pcs);let m=[],g=!1,w=Jd;for(let F=0;F<f.length;F++){let S=this.prog.getInst(f[F]);S.op===j.MATCH?(g||(g=!0,w=[]),w.push(S.arg)):s!==sl&&j.isRuneOp(S.op)&&S.matchRune(s)&&m.push(S.out)}w.length>1&&w.sort((F,S)=>F-S),r===K.UNANCHORED&&s!==sl&&m.push(this.prog.start);let y=c;g&&(y|=Le.FLAG_MATCH),B&&(y|=Le.FLAG_LAST_WORD);let x=this.makeState(m,y,w);return x===null?null:(i[t]=x,x)}start(e,t){let s=e.context(t),r;if((s&ie.EMPTY_BEGIN_TEXT)!==0)r=ie.EMPTY_BEGIN_TEXT|ie.EMPTY_BEGIN_LINE;else if((s&ie.EMPTY_BEGIN_LINE)!==0)r=ie.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&ie.isWordRune(a>>3);r=(s&ie.EMPTY_WORD_BOUNDARY)!==0!==o?Le.FLAG_LAST_WORD:0}let i=this.startStates.get(r);if(i===void 0){if(i=this.makeState([this.prog.start],r,Jd),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],r,Jd),i===null))return null;this.startStates.set(r,i)}return i}stepOrReset(e,t,s,r,i,a){let o=this.step(e,t,s,r);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<Le.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let l=this.resetCache(e);return l===null?null:(o=this.step(l,t,s,r),o)}run(e,t,s,r,i){let a=e.endPos(),o=this.latin1Class,l=s===K.UNANCHORED,c={resetPos:-1},u=t;for(;u<a;){let B=e.step(u),f=B>>3,m=B&7;if(m===0)break;let g=f<=he.MAX_LATIN1?o[f]:this.runeClass(f),w=l&&r.next!==null?r.next[g]:null;if(w===null&&(w=this.stepOrReset(r,g,f,s,u,c),w===null))return null;if(r=w,r.isMatch&&i(r,!1))return!0;if(!l&&r.nfaStates.length===0)return!1;u+=m}return r=this.stepOrReset(r,this.numClasses,sl,s,u,c),r===null?null:r.isMatch&&i(r,!0)}match(e,t,s){if(this.failed)return null;if((s===K.ANCHOR_START||s===K.ANCHOR_BOTH)&&t!==0)return!1;let r=this.start(e,t);return r===null?null:this.run(e,t,s,r,(i,a)=>s!==K.ANCHOR_BOTH||a)}matchSet(e,t,s){if(this.failed)return null;if((s===K.ANCHOR_START||s===K.ANCHOR_BOTH)&&t!==0)return[];let r=this.start(e,t);if(r===null)return null;let i=new Set,a=(o,l)=>{if(s!==K.ANCHOR_BOTH||l)for(let c=0;c<o.matchIDs.length;c++)i.add(o.matchIDs[c]);return!1};return this.run(e,t,s,r,a)===null?null:Array.from(i).sort((o,l)=>o-l)}},Q(Le,"FLAG_EMPTY_MASK",255),Q(Le,"FLAG_MATCH",256),Q(Le,"FLAG_LAST_WORD",512),Q(Le,"FLAG_NEED_SHIFT",16),Q(Le,"STATE_OVERHEAD",150),Q(Le,"ARRAY_OVERHEAD",40),Q(Le,"ELEMENT_SIZE",8),Q(Le,"TABLE_OVERHEAD",48),Q(Le,"PROGRESS_PER_STATE",10),Le),n1=32,s1=500,Qd=256,r1=262144,i1=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(Qd),this.jobArg=new Uint8Array(Qd),this.jobPos=new Int32Array(Qd),this.jobLen=0,this.visited=new Uint32Array(0)}reset(n,e,t){this.end=e,this.jobLen=0,this.ncap=t;let s=n.numInst()*(e+1)+n1-1>>>5;this.visited.length<s?this.visited=new Uint32Array(s):this.visited.fill(0,0,s),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(n,e){let t=n*(this.end+1)+e,s=t>>>5,r=1<<(t&31);return(this.visited[s]&r)!==0?!1:(this.visited[s]|=r,!0)}push(n,e,t,s){if(n.prog.getInst(e).op!==j.FAIL&&(s||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let r=this.jobPc.length*2,i=new Int32Array(r);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(r);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(r);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=s?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(n,e,t,s,r){let i=n.longest;for(this.push(n,t,s,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,l=this.jobPos[this.jobLen],c=!0;for(;!(!c&&!this.shouldVisit(a,l));){c=!1;let u=n.prog.getInst(a);switch(u.op){case j.FAIL:break;case j.ALT:if(o){o=!1,a=u.arg;continue}else{this.push(n,a,l,!0),a=u.out;continue}case j.ALT_MATCH:{let B=n.prog.getInst(u.out);if(j.isRuneOp(B.op)){this.push(n,u.arg,l,!1),a=u.arg,l=this.end;continue}this.push(n,u.out,this.end,!1),a=u.out;continue}case j.RUNE:{let B=e.step(l);if(B===Yt.EOF()||!u.matchRune(B>>3))break;l+=B&7,a=u.out;continue}case j.RUNE1:{let B=e.step(l);if(B===Yt.EOF()||B>>3!==u.runes[0])break;l+=B&7,a=u.out;continue}case j.RUNE_ANY_NOT_NL:{let B=e.step(l);if(B===Yt.EOF()||B>>3===10)break;l+=B&7,a=u.out;continue}case j.RUNE_ANY:{let B=e.step(l);if(B===Yt.EOF())break;l+=B&7,a=u.out;continue}case j.CAPTURE:if(o){this.cap[u.arg]=l;break}else{u.arg<this.ncap&&(this.push(n,a,this.cap[u.arg],!0),this.cap[u.arg]=l),a=u.out;continue}case j.EMPTY_WIDTH:{let B=e.context(l);if((u.arg&~B)!==0)break;a=u.out;continue}case j.NOP:a=u.out;continue;case j.MATCH:{if(r===K.ANCHOR_BOTH&&l!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=l);let B=this.matchcap[1];if((B===-1||i&&l>0&&l>B)&&this.matchcap.set(this.cap),!i||l===this.end)return!0;break}case j.LB_WRITE:case j.LB_CHECK:throw new pu("Backtracker cannot evaluate Lookbehind instructions");default:throw new pu("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},uu=[],hu=class q0{static shouldBacktrack(e){return e.numInst()<=s1}static maxBitStateLen(e){return q0.shouldBacktrack(e)?Math.floor(r1/e.numInst()):0}static execute(e,t,s,r,i){let a=e.cond;if(a===ie.EMPTY_ALL||(r===K.ANCHOR_START||r===K.ANCHOR_BOTH)&&s!==0||(a&ie.EMPTY_BEGIN_TEXT)!==0&&s!==0)return null;let o=uu.length>0?uu.pop():new i1,l=t.endPos();o.reset(e.prog,l,i);let c=!1;if((a&ie.EMPTY_BEGIN_TEXT)!==0||r===K.ANCHOR_START||r===K.ANCHOR_BOTH)o.ncap>0&&(o.cap[0]=s),o.tryBacktrack(e,t,e.prog.start,s,r)&&(c=!0);else{let B=-1;for(;s<=l&&B!==0;s+=B){if(e.prefix.length>0){let m=t.index(e,s);if(m<0)break;s+=m}if(o.ncap>0&&(o.cap[0]=s),o.tryBacktrack(e,t,e.prog.start,s,r)){c=!0;break}let f=t.step(s);B=f===Yt.EOF()?0:f&7}}if(!c)return uu.push(o),null;let u=i===0?[]:ie.toArray(o.matchcap.subarray(0,i));return uu.push(o),u}},d0=class{constructor(n){this.sparse=new Uint32Array(n),this.dense=new Uint32Array(n),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(n){return n<this.sparse.length&&this.sparse[n]<this.size&&this.dense[this.sparse[n]]===n}insert(n){this.contains(n)||this.insertNew(n)}insertNew(n){n>=this.sparse.length||(this.sparse[n]=this.size,this.dense[this.size]=n,this.size++)}},a1=(n,e,t,s)=>{let r=n.length,i=e.length,a=0,o=0,l=[],c=[],u=!0,B=-1,f=m=>{let g=m?n:e,w=m?a:o,y=m?t:s;return B>0&&g[w]<=l[B]?!1:(l.push(g[w],g[w+1]),m?a+=2:o+=2,B+=2,c.push(y),!0)};for(;a<r||o<i;)if(o>=i?u=f(!0):a>=r||e[o]<n[a]?u=f(!1):u=f(!0),!u)return null;return{merged:l,next:c}},o1=class{constructor(n){this.start=n.start,this.numCap=n.numCap,this.inst=new Array(n.inst.length);for(let e=0;e<n.inst.length;e++){let t=n.inst[e],s=new j(t.op);s.out=t.out,s.arg=t.arg,s.runes=t.runes?new Int32Array(t.runes):new Int32Array(0),s.next=null,this.inst[e]=s}}},l1=n=>{let e=new o1(n);for(let t=0;t<e.inst.length;t++){let s=e.inst[t];if(s.op!==j.ALT&&s.op!==j.ALT_MATCH)continue;let r="out",i="arg",a=e.inst[s[i]];if(a.op!==j.ALT&&a.op!==j.ALT_MATCH&&(r="arg",i="out",a=e.inst[s[i]],a.op!==j.ALT&&a.op!==j.ALT_MATCH))continue;let o=e.inst[s[r]];if(o.op===j.ALT||o.op===j.ALT_MATCH)continue;let l="out",c="arg",u=!1;a.out===t?u=!0:a.arg===t&&(u=!0,l="arg",c="out"),u&&(a[l]=s[r]),s[r]===a[l]&&(s[i]=a[c])}return e},c1=n=>{if(n.inst.length>=1e3)return null;let e=new d0(n.inst.length),t=new d0(n.inst.length),s=new Array(n.inst.length),r=new Array(n.inst.length).fill(!1),i=a=>{let o=!0,l=n.inst[a];if(t.contains(a))return!0;switch(t.insert(a),l.op){case j.ALT:case j.ALT_MATCH:{o=i(l.out)&&i(l.arg);let c=r[l.out],u=r[l.arg];if(c&&u)return!1;if(u){let g=l.out;l.out=l.arg,l.arg=g;let w=c;c=u,u=w}c&&(r[a]=!0,l.op=j.ALT_MATCH);let B=s[l.out]||[],f=s[l.arg]||[],m=a1(B,f,l.out,l.arg);if(!m)return!1;s[a]=new Int32Array(m.merged),l.next=new Uint32Array(m.next);break}case j.CAPTURE:case j.EMPTY_WIDTH:case j.NOP:o=i(l.out),r[a]=r[l.out],s[a]=s[l.out]?new Int32Array(s[l.out]):new Int32Array(0),l.next=new Uint32Array(Math.floor(s[a].length/2)+1).fill(l.out);break;case j.MATCH:case j.FAIL:r[a]=l.op===j.MATCH;break;case j.RUNE:{if(r[a]=!1,l.next&&l.next.length>0)break;if(e.insert(l.out),!l.runes||l.runes.length===0){s[a]=new Int32Array(0),l.next=new Uint32Array([l.out]);break}let c=[];if(l.runes.length===1&&(l.arg&K.FOLD_CASE)!==0){let u=l.runes[0];c.push(u,u);for(let B=he.simpleFold(u);B!==u;B=he.simpleFold(B))c.push(B,B);c.sort((B,f)=>B-f)}else for(let u=0;u<l.runes.length;u++)c.push(l.runes[u]);s[a]=new Int32Array(c),l.next=new Uint32Array(Math.floor(c.length/2)+1).fill(l.out),l.op=j.RUNE;break}case j.RUNE1:{if(r[a]=!1,l.next&&l.next.length>0)break;e.insert(l.out);let c=[];if((l.arg&K.FOLD_CASE)!==0){let u=l.runes[0];c.push(u,u);for(let B=he.simpleFold(u);B!==u;B=he.simpleFold(B))c.push(B,B);c.sort((B,f)=>B-f)}else c.push(l.runes[0],l.runes[0]);s[a]=new Int32Array(c),l.next=new Uint32Array(Math.floor(c.length/2)+1).fill(l.out),l.op=j.RUNE;break}case j.RUNE_ANY:if(r[a]=!1,l.next&&l.next.length>0)break;e.insert(l.out),s[a]=new Int32Array([0,he.MAX_RUNE]),l.next=new Uint32Array([l.out]);break;case j.RUNE_ANY_NOT_NL:if(r[a]=!1,l.next&&l.next.length>0)break;e.insert(l.out),s[a]=new Int32Array([0,9,11,he.MAX_RUNE]),l.next=new Uint32Array(Math.floor(s[a].length/2)+1).fill(l.out)}return o};for(e.clear(),e.insert(n.start);!e.empty();)if(t.clear(),!i(e.next()))return null;for(let a=0;a<n.inst.length;a++)s[a]&&(n.inst[a].runes=s[a]);return n},u1=(n,e)=>{for(let t=0;t<e.inst.length;t++){let s=e.inst[t];switch(s.op){case j.ALT:case j.ALT_MATCH:case j.RUNE:break;case j.CAPTURE:case j.EMPTY_WIDTH:case j.NOP:case j.MATCH:case j.FAIL:n.inst[t].next=null;break;case j.RUNE1:case j.RUNE_ANY:case j.RUNE_ANY_NOT_NL:n.inst[t].next=null,n.inst[t].op=s.op,n.inst[t].runes=s.runes?new Int32Array(s.runes):new Int32Array(0)}}},f0=class K0{static compile(e){if(e.start===0||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==j.EMPTY_WIDTH||(t.arg&ie.EMPTY_BEGIN_TEXT)===0)return null;let s=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===j.ALT||e.inst[i].op===j.ALT_MATCH){s=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case j.ALT:case j.ALT_MATCH:if(o===j.MATCH||e.inst[a.arg].op===j.MATCH)return null;break;case j.EMPTY_WIDTH:if(o===j.MATCH){if((a.arg&ie.EMPTY_END_TEXT)===ie.EMPTY_END_TEXT)continue;return null}break;default:if(o===j.MATCH&&s)return null}}let r=l1(e);return r=c1(r),r!==null&&u1(r,e),r}static next(e,t){let s=e.matchRunePos(t);return s>=0?e.next[s]:e.op===j.ALT_MATCH?e.out:0}static execute(e,t,s,r,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),l=!1,c=t.step(s),u=c>>3,B=c&7,f=Yt.EOF(),m=-1,g=0;c!==Yt.EOF()&&(f=t.step(s+B),f!==Yt.EOF()&&(m=f>>3,g=f&7));let w=s===0?ie.emptyOpContext(-1,u):t.context(s),y=a.start,x;for(;;){switch(x=a.inst[y],y=x.out,x.op){case j.MATCH:return r===K.ANCHOR_BOTH&&s!==t.endPos()?null:(l=!0,o.length>0&&(o[0]=0,o[1]=s),i===0?[]:ie.toArray(o));case j.RUNE:if(!x.matchRune(u))return null;break;case j.RUNE1:if(u!==x.runes[0])return null;break;case j.RUNE_ANY:break;case j.RUNE_ANY_NOT_NL:if(u===10)return null;break;case j.ALT:case j.ALT_MATCH:y=K0.next(x,u);continue;case j.FAIL:return null;case j.NOP:continue;case j.EMPTY_WIDTH:if((x.arg&~w)!==0)return null;continue;case j.CAPTURE:x.arg<o.length&&(o[x.arg]=s);continue;default:throw new pu("bad inst")}if(B===0)break;w=ie.emptyOpContext(u,m),s+=B,u=m,B=g,u!==-1&&(f=t.step(s+B),f!==Yt.EOF()?(m=f>>3,g=f&7):(m=-1,g=0))}return l?i===0?[]:ie.toArray(o):null}},pe,R=(pe=class{static isPseudoOp(e){return e>=pe.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===J.CODES["-"]?"\\":""}static fromRegexp(e){let t=new pe(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=pe.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=pe.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case pe.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case pe.Op.EMPTY_MATCH:e+="(?:)";break;case pe.Op.STAR:case pe.Op.PLUS:case pe.Op.QUEST:case pe.Op.REPEAT:{let t=this.subs[0];switch(t.op>pe.Op.CAPTURE||t.op===pe.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case pe.Op.STAR:e+="*";break;case pe.Op.PLUS:e+="+";break;case pe.Op.QUEST:e+="?";break;case pe.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&K.NON_GREEDY)!==0&&(e+="?");break}case pe.Op.CONCAT:for(let t of this.subs)t.op===pe.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case pe.Op.ALTERNATE:{let t="";for(let s of this.subs)e+=t,t="|",e+=s.appendTo();break}case pe.Op.LITERAL:(this.flags&K.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=ie.escapeRune(t);(this.flags&K.FOLD_CASE)!==0&&(e+=")");break;case pe.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case pe.Op.ANY_CHAR:e+="(?s:.)";break;case pe.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case pe.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case pe.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==pe.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case pe.Op.BEGIN_TEXT:e+="\\A";break;case pe.Op.END_TEXT:(this.flags&K.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case pe.Op.BEGIN_LINE:e+="^";break;case pe.Op.END_LINE:e+="$";break;case pe.Op.WORD_BOUNDARY:e+="\\b";break;case pe.Op.NO_WORD_BOUNDARY:e+="\\B";break;case pe.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===he.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let s=this.runes[t]+1,r=this.runes[t+1]-1;e+=pe.quoteIfHyphen(s),e+=ie.escapeRune(s),s!==r&&(e+="-",e+=pe.quoteIfHyphen(r),e+=ie.escapeRune(r))}}else for(let t=0;t<this.runes.length;t+=2){let s=this.runes[t],r=this.runes[t+1];e+=pe.quoteIfHyphen(s),e+=ie.escapeRune(s),s!==r&&(e+="-",e+=pe.quoteIfHyphen(r),e+=ie.escapeRune(r))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0;if(this.op===pe.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let t of this.subs){let s=t.maxCap();e<s&&(e=s)}return e}equals(e){if(!(e!==null&&e instanceof pe)||this.op!==e.op)return!1;switch(this.op){case pe.Op.END_TEXT:if((this.flags&K.WAS_DOLLAR)!==(e.flags&K.WAS_DOLLAR))return!1;break;case pe.Op.LITERAL:case pe.Op.CHAR_CLASS:if((this.flags&K.FOLD_CASE)!==(e.flags&K.FOLD_CASE))return!1;if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let t=0;t<this.runes.length;t++)if(this.runes[t]!==e.runes[t])return!1;break;case pe.Op.ALTERNATE:case pe.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let t=0;t<this.subs.length;++t)if(!this.subs[t].equals(e.subs[t]))return!1;break;case pe.Op.STAR:case pe.Op.PLUS:case pe.Op.QUEST:if((this.flags&K.NON_GREEDY)!==(e.flags&K.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case pe.Op.REPEAT:if((this.flags&K.NON_GREEDY)!==(e.flags&K.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case pe.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case pe.Op.PLB:case pe.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1}return!0}},Q(pe,"Op",U0(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"])),pe),nf=class{static walk(n,e){let t=[],s=n,r;for(;;){if(s.subs.length===0)r=e.leaf(s);else{let i=e.enter(s);if(i.result===void 0){t.push({re:s,state:i,i:0}),s=s.subs[0];continue}r=i.result}for(;;){if(t.length===0)return r;let i=t[t.length-1];if(e.child(i.re,i.state,r,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){s=i.re.subs[i.i];break}t.pop(),r=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},p0=class{constructor(n,e){let t=new Map,s=[0],r=[0],i=[0],a=[0];for(let g of n){let w=0;for(let y=0;y<g.length;y++){let x=w*e+g[y],F=t.get(x);F===void 0&&(F=s.length,t.set(x,F),s.push(w),r.push(g[y]),i.push(i[w]+1),a.push(0)),w=F}a[w]=1}let o=s.length,l=new Int32Array(o-1);for(let g=1;g<o;g++)l[g-1]=g;l.sort((g,w)=>s[g]-s[w]||r[g]-r[w]);let c=new Int32Array(o+1);for(let g=1;g<o;g++)c[s[g]+1]++;for(let g=0;g<o;g++)c[g+1]+=c[g];let u=new Int32Array(o-1);for(let g=0;g<l.length;g++)u[g]=r[l[g]];this.childStart=c,this.childUnit=u,this.childNode=l;let B=new Int32Array(o);for(let g=0;g<o;g++)B[g]=g;B.sort((g,w)=>i[g]-i[w]);let f=new Int32Array(o),m=Uint8Array.from(a);for(let g=1;g<o;g++){let w=B[g],y=s[w];if(y!==0){let x=f[y],F=this.next(x,r[w]);for(;F<0&&x!==0;)x=f[x],F=this.next(x,r[w]);f[w]=F>=0?F:0}m[w]|=m[f[w]]}this.fail=f,this.match=m}next(n,e){let t=this.childStart[n],s=this.childStart[n+1],r=this.childUnit;for(;t<s;){let i=t+s>>1,a=r[i];if(a===e)return this.childNode[i];a<e?t=i+1:s=i}return-1}advance(n,e){for(;;){let t=this.next(n,e);if(t>=0)return t;if(n===0)return 0;n=this.fail[n]}}searchUTF16(n,e,t){let s=0;for(let r=e;r<t;r++)if(s=this.advance(s,n.charCodeAt(r)),this.match[s]===1)return!0;return!1}searchUTF8(n,e,t){let s=0;for(let r=e;r<t;r++)if(s=this.advance(s,n[r]),this.match[s]===1)return!0;return!1}},fn,Ie=(fn=class{constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===fn.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let s=new Array(t.str.length);for(let r=0;r<t.str.length;r++)s[r]=t.str.charCodeAt(r);return s});this.ac16=new p0(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new p0(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t){switch(this.type){case fn.Type.NONE:return!0;case fn.Type.EXACT:return e.hasString(this,t);case fn.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t))return!1;return!0;case fn.Type.OR:if(this.allExact)return e.hasAnyString(this,t);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t))return!0;return!1;default:return!0}}},Q(fn,"Type",{NONE:0,EXACT:1,AND:2,OR:3}),Q(fn,"MAX_SCANS",32),Q(fn,"MAX_AC_UNITS",1<<18),fn),Fn,h1=(Fn=class{static build(e){return e?nf.walk(e,Fn.WALKER):new Ie(Ie.Type.NONE)}static leaf(e){if(e.op!==R.Op.LITERAL)return new Ie(Ie.Type.NONE);if(e.runes.length===0||(e.flags&K.FOLD_CASE)!==0)return new Ie(Ie.Type.NONE);let t="";for(let r=0;r<e.runes.length;r++){if(he.isUnsearchable(e.runes[r]))return new Ie(Ie.Type.NONE);t+=String.fromCodePoint(e.runes[r])}let s=new Ie(Ie.Type.EXACT);return s.str=t,s.bytes=ie.stringToUtf8ByteArray(s.str),s}static enter(e){switch(e.op){case R.Op.CAPTURE:case R.Op.PLUS:return{sub:null};case R.Op.REPEAT:return e.min>=1?{sub:null}:{result:new Ie(Ie.Type.NONE)};case R.Op.CONCAT:return{pf:new Ie(Ie.Type.AND),subs:[]};case R.Op.ALTERNATE:return{pf:new Ie(Ie.Type.OR),subs:[]};default:return{result:new Ie(Ie.Type.NONE)}}}static child(e,t,s){if(t.subs===void 0){t.sub=s;return}if(t.pf.type===Ie.Type.AND){if(s.type===Ie.Type.NONE)return;if(s.type===Ie.Type.AND){for(let r=0;r<s.subs.length;r++)t.subs.push(s.subs[r]);return}t.subs.push(s);return}if(s.type===Ie.Type.NONE){t.result=new Ie(Ie.Type.NONE);return}if(s.type===Ie.Type.OR){for(let r=0;r<s.subs.length;r++)t.subs.push(s.subs[r]);return}t.subs.push(s)}static leave(e,t){if(t.subs===void 0)return t.sub;let s=t.pf,r=new Set,i=[];for(let c of t.subs){if(c.type===Ie.Type.EXACT){if(r.has(c.str))continue;r.add(c.str)}i.push(c)}if(s.type===Ie.Type.AND){let c=[],u=0;for(let B of i)u+B.cost>Ie.MAX_SCANS||(c.push(B),u+=B.cost);return c.length===0?new Ie(Ie.Type.NONE):c.length===1?c[0]:(s.subs=c,s.cost=u,s)}if(i.length===0)return new Ie(Ie.Type.NONE);if(i.length===1)return i[0];s.subs=i;let a=!0,o=0,l=0;for(let c of i)c.type!==Ie.Type.EXACT?a=!1:l+=c.bytes.length,o+=c.cost;return a?l>Ie.MAX_AC_UNITS?new Ie(Ie.Type.NONE):(s.allExact=!0,s.cost=1,s):o>Ie.MAX_SCANS?new Ie(Ie.Type.NONE):(s.cost=o,s)}},Q(Fn,"WALKER",{leaf:e=>Fn.leaf(e),enter:e=>Fn.enter(e),child:(e,t,s)=>Fn.child(e,t,s),leave:(e,t)=>Fn.leave(e,t)}),Fn),Dn=class{constructor(n=0,e=0){this.head=n,this.tail=e}},B1=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(n){return this.inst[n]}numInst(){return this.inst.length}addInst(n){this.inst.push(new j(n))}markLookbehindInsts(){let n=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||n[t]===1)continue;n[t]=1;let s=this.inst[t];switch(s.op){case j.ALT:case j.ALT_MATCH:e.push(s.out,s.arg);break;case j.MATCH:case j.FAIL:break;default:e.push(s.out)}}this.lbInst=n}skipNop(n){let e=this.inst[n];for(;e.op===j.NOP||e.op===j.CAPTURE;)e=this.inst[n],n=e.out;return e}prefix(){let n="",e=this.skipNop(this.start);if(!j.isRuneOp(e.op)||e.runes.length!==1)return[e.op===j.MATCH,n];for(;j.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&K.FOLD_CASE)===0&&!he.isUnsearchable(e.runes[0]);)n+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===j.MATCH,n]}startCond(){let n=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case j.EMPTY_WIDTH:n|=t.arg;break;case j.FAIL:return-1;case j.CAPTURE:case j.NOP:break;default:break e}e=t.out}return n}patch(n,e){let t=n.head;for(;t!==0;){let s=this.inst[t>>1];(t&1)===0?(t=s.out,s.out=e):(t=s.arg,s.arg=e)}}append(n,e){if(n.head===0)return e;if(e.head===0)return n;let t=this.inst[n.tail>>1];return(n.tail&1)===0?t.out=e.head:t.arg=e.head,new Dn(n.head,e.tail)}toString(){let n="";for(let e=0;e<this.inst.length;e++){let t=n.length;n+=e,e===this.start&&(n+="*"),n+="        ".substring(n.length-t),n+=this.inst[e],n+=`
`}return n}},d1=new Int32Array([0,J.CODES[`
`]-1,J.CODES[`
`]+1,he.MAX_RUNE]),m0=new Int32Array([0,he.MAX_RUNE]),Bu=class{constructor(n=0,e=new Dn,t=!1){this.i=n,this.out=e,this.nullable=t}},J0=class Zd{static compileRegexp(e){let t=new Zd,s=t.compile(e);return t.prog.patch(s.out,t.newInst(j.MATCH).i),t.prog.start=s.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new Zd;if(e.length===0)return t.prog.start=t.newInst(j.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let s=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(j.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),s.push(a.i)}let r=s[0];for(let i=1;i<s.length;i++){let a=t.newInst(j.ALT),o=t.prog.getInst(a.i);o.out=r,o.arg=s[i],r=a.i}return t.prog.start=r,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new B1,this.newInst(j.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,s)=>this.child(e,t,s),leave:(e,t)=>this.leave(e,t)}}newInst(e){return this.prog.addInst(e),new Bu(this.prog.numInst()-1,new Dn,!0)}nop(){let e=this.newInst(j.NOP);return e.out=new Dn(e.i<<1,e.i<<1),e}fail(){return new Bu}cap(e){let t=this.newInst(j.CAPTURE);return t.out=new Dn(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Bu(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let s=this.newInst(j.ALT),r=this.prog.getInst(s.i);return r.out=e.i,r.arg=t.i,s.out=this.prog.append(e.out,t.out),s.nullable=e.nullable||t.nullable,s}loop(e,t){let s=this.newInst(j.ALT),r=this.prog.getInst(s.i);return t?(r.arg=e.i,s.out=new Dn(s.i<<1,s.i<<1)):(r.out=e.i,s.out=new Dn(s.i<<1|1,s.i<<1|1)),this.prog.patch(e.out,s.i),s}quest(e,t){if(e.i===0)return this.nop();let s=this.newInst(j.ALT),r=this.prog.getInst(s.i);return t?(r.arg=e.i,s.out=new Dn(s.i<<1,s.i<<1)):(r.out=e.i,s.out=new Dn(s.i<<1|1,s.i<<1|1)),s.out=this.prog.append(s.out,e.out),s}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Bu(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(j.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new Dn(t.i<<1,t.i<<1),t}rune(e,t){let s=this.newInst(j.RUNE);s.nullable=!1;let r=this.prog.getInst(s.i);return r.runes=e,t&=K.FOLD_CASE,(e.length!==1||he.simpleFold(e[0])===e[0])&&(t&=~K.FOLD_CASE),r.arg=t,s.out=new Dn(s.i<<1,s.i<<1),(t&K.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?r.op=j.RUNE1:e.length===2&&e[0]===0&&e[1]===he.MAX_RUNE?r.op=j.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===J.CODES[`
`]-1&&e[2]===J.CODES[`
`]+1&&e[3]===he.MAX_RUNE&&(r.op=j.RUNE_ANY_NOT_NL),s}lookBehind(e,t){let s=Math.sign(t)*(Math.abs(t)+this.lbOffset),r=this.newInst(j.LB_WRITE);this.prog.getInst(r.i).arg=s;let i=this.rune(m0,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,r.i);let l=this.newInst(j.LB_CHECK);return this.prog.getInst(l.i).arg=s,this.prog.lbStarts.push(o.i),Math.abs(s)>this.prog.numLb&&(this.prog.numLb=Math.abs(s)),l.out=new Dn(l.i<<1,l.i<<1),l}compile(e){return nf.walk(e,this.walker)}leaf(e){switch(e.op){case R.Op.NO_MATCH:return this.fail();case R.Op.EMPTY_MATCH:return this.nop();case R.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let s of e.runes){let r=this.runeCache.get(s);r===void 0&&(r=new Int32Array([s]),this.runeCache.set(s,r));let i=this.rune(r,e.flags);t=t===null?i:this.cat(t,i)}return t}case R.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case R.Op.ANY_CHAR_NOT_NL:return this.rune(d1,0);case R.Op.ANY_CHAR:return this.rune(m0,0);case R.Op.BEGIN_LINE:return this.empty(ie.EMPTY_BEGIN_LINE);case R.Op.END_LINE:return this.empty(ie.EMPTY_END_LINE);case R.Op.BEGIN_TEXT:return this.empty(ie.EMPTY_BEGIN_TEXT);case R.Op.END_TEXT:return this.empty(ie.EMPTY_END_TEXT);case R.Op.WORD_BOUNDARY:return this.empty(ie.EMPTY_WORD_BOUNDARY);case R.Op.NO_WORD_BOUNDARY:return this.empty(ie.EMPTY_NO_WORD_BOUNDARY);case R.Op.CONCAT:case R.Op.ALTERNATE:return this.nop();default:throw new il("regexp: unhandled case in compile")}}enter(e){switch(e.op){case R.Op.PLB:case R.Op.NLB:case R.Op.STAR:case R.Op.PLUS:case R.Op.QUEST:return{sub:null};case R.Op.CAPTURE:return{bra:this.cap(e.cap<<1),sub:null};case R.Op.CONCAT:case R.Op.ALTERNATE:return{f:null};default:throw new il("regexp: unhandled case in compile")}}child(e,t,s){e.op===R.Op.CONCAT?t.f=t.f===null?s:this.cat(t.f,s):e.op===R.Op.ALTERNATE?t.f=t.f===null?s:this.alt(t.f,s):t.sub=s}leave(e,t){switch(e.op){case R.Op.PLB:case R.Op.NLB:return this.lookBehind(t.sub,e.lb);case R.Op.CAPTURE:{let s=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),s)}case R.Op.STAR:return this.star(t.sub,(e.flags&K.NON_GREEDY)!==0);case R.Op.PLUS:return this.plus(t.sub,(e.flags&K.NON_GREEDY)!==0);case R.Op.QUEST:return this.quest(t.sub,(e.flags&K.NON_GREEDY)!==0);case R.Op.CONCAT:case R.Op.ALTERNATE:return t.f;default:throw new il("regexp: unhandled case in compile")}}},ut,Q0=(ut=class{static simplify(e){return e===null?null:nf.walk(e,ut.WALKER)}static leaf(e){if(e.op===R.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new R(R.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===he.MAX_RUNE)return new R(R.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===J.CODES[`
`]-1&&e.runes[2]===J.CODES[`
`]+1&&e.runes[3]===he.MAX_RUNE)return new R(R.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case R.Op.PLB:case R.Op.NLB:case R.Op.CAPTURE:case R.Op.STAR:case R.Op.PLUS:case R.Op.QUEST:return{sub:null};case R.Op.CONCAT:case R.Op.ALTERNATE:return{subs:[],changed:!1};case R.Op.REPEAT:return e.min===0&&e.max===0?{result:new R(R.Op.EMPTY_MATCH)}:{sub:null};default:return{result:e}}}static child(e,t,s,r){if(t.subs===void 0){t.sub=s;return}if(s!==e.subs[r]&&(t.changed=!0),e.op===R.Op.CONCAT){if(s.op===R.Op.NO_MATCH){t.result=new R(R.Op.NO_MATCH);return}if(s.op===R.Op.EMPTY_MATCH){t.changed=!0;return}if(s.op===R.Op.CONCAT){t.changed=!0;for(let i=0;i<s.subs.length;i++)t.subs.push(s.subs[i]);return}}else{if(s.op===R.Op.NO_MATCH){t.changed=!0;return}if(s.op===R.Op.ALTERNATE){t.changed=!0;for(let i=0;i<s.subs.length;i++)t.subs.push(s.subs[i]);return}}t.subs.push(s)}static leave(e,t){switch(e.op){case R.Op.PLB:case R.Op.NLB:case R.Op.CAPTURE:{let s=t.sub;if(s!==e.subs[0]){let r=R.fromRegexp(e);return r.runes=new Int32Array(0),r.subs=[s],r}return e}case R.Op.CONCAT:case R.Op.ALTERNATE:if(t.changed){let s=t.subs;if(s.length===0)return new R(e.op===R.Op.CONCAT?R.Op.EMPTY_MATCH:R.Op.NO_MATCH);if(s.length===1)return s[0];let r=R.fromRegexp(e);return r.runes=new Int32Array(0),r.subs=s,r}return e;case R.Op.STAR:case R.Op.PLUS:case R.Op.QUEST:return ut.simplify1(e.op,e.flags,t.sub,e);case R.Op.REPEAT:return ut.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return ut.simplify1(R.Op.STAR,e.flags,t,null);if(e.min===1)return ut.simplify1(R.Op.PLUS,e.flags,t,null);let r=[];for(let i=0;i<e.min-1;i++)r.push(t);return r.push(ut.simplify1(R.Op.PLUS,e.flags,t,null)),ut.concat(r)}if(e.min===1&&e.max===1)return t;let s=null;if(e.min>0){s=[];for(let r=0;r<e.min;r++)s.push(t)}if(e.max>e.min){let r=ut.simplify1(R.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)r=ut.simplify1(R.Op.QUEST,e.flags,ut.concat([t,r]),null);if(s===null)return r;s.push(r)}return s!==null?ut.concat(s):new R(R.Op.NO_MATCH)}static concat(e){let t=[];for(let r=0;r<e.length;r++){let i=e[r];if(i.op===R.Op.NO_MATCH)return new R(R.Op.NO_MATCH);if(i.op!==R.Op.EMPTY_MATCH){if(i.op===R.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new R(R.Op.EMPTY_MATCH);if(t.length===1)return t[0];let s=new R(R.Op.CONCAT);return s.subs=t,s}static simplify1(e,t,s,r){if(s.op===R.Op.EMPTY_MATCH)return s;if(s.op===R.Op.NO_MATCH)return e===R.Op.PLUS?s:new R(R.Op.EMPTY_MATCH);if(e===s.op&&(t&K.NON_GREEDY)===(s.flags&K.NON_GREEDY))return s;if(r!==null&&r.op===e&&(r.flags&K.NON_GREEDY)===(t&K.NON_GREEDY)&&s===r.subs[0])return r;let i=new R(e);return i.flags=t,i.subs=[s],i}},Q(ut,"WALKER",{leaf:e=>ut.leaf(e),enter:e=>ut.enter(e),child:(e,t,s,r)=>ut.child(e,t,s,r),leave:(e,t)=>ut.leave(e,t)}),ut),Re=class{constructor(n,e){this.sign=n,this.cls=e}},g0=[48,57],C0=[9,10,12,13,32,32],b0=[48,57,65,90,95,95,97,122],E0=new Map([["\\d",new Re(1,g0)],["\\D",new Re(-1,g0)],["\\s",new Re(1,C0)],["\\S",new Re(-1,C0)],["\\w",new Re(1,b0)],["\\W",new Re(-1,b0)]]),w0=[48,57,65,90,97,122],y0=[65,90,97,122],D0=[0,127],v0=[9,9,32,32],_0=[0,31,127,127],T0=[48,57],I0=[33,126],A0=[97,122],S0=[32,126],k0=[33,47,58,64,91,96,123,126],x0=[9,13,32,32],R0=[65,90],N0=[48,57,65,90,95,95,97,122],$0=[48,57,65,70,97,102],O0=new Map([["[:alnum:]",new Re(1,w0)],["[:^alnum:]",new Re(-1,w0)],["[:alpha:]",new Re(1,y0)],["[:^alpha:]",new Re(-1,y0)],["[:ascii:]",new Re(1,D0)],["[:^ascii:]",new Re(-1,D0)],["[:blank:]",new Re(1,v0)],["[:^blank:]",new Re(-1,v0)],["[:cntrl:]",new Re(1,_0)],["[:^cntrl:]",new Re(-1,_0)],["[:digit:]",new Re(1,T0)],["[:^digit:]",new Re(-1,T0)],["[:graph:]",new Re(1,I0)],["[:^graph:]",new Re(-1,I0)],["[:lower:]",new Re(1,A0)],["[:^lower:]",new Re(-1,A0)],["[:print:]",new Re(1,S0)],["[:^print:]",new Re(-1,S0)],["[:punct:]",new Re(1,k0)],["[:^punct:]",new Re(-1,k0)],["[:space:]",new Re(1,x0)],["[:^space:]",new Re(-1,x0)],["[:upper:]",new Re(1,R0)],["[:^upper:]",new Re(-1,R0)],["[:word:]",new Re(1,N0)],["[:^word:]",new Re(-1,N0)],["[:xdigit:]",new Re(1,$0)],["[:^xdigit:]",new Re(-1,$0)]]),Qr=class du{static charClassToString(e,t){let s="[";for(let r=0;r<t;r+=2){r>0&&(s+=" ");let i=e[r],a=e[r+1];i===a?s+=`0x${i.toString(16)}`:s+=`0x${i.toString(16)}-0x${a.toString(16)}`}return s+="]",s}static sortRanges(e,t){let s=t>>1,r=new Array(s);for(let a=0;a<s;a++)r[a]=a;r.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<s;a++)e[2*a]=i[2*r[a]],e[2*a+1]=i[2*r[a]+1]}constructor(e=ie.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;du.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let s=this.r[t],r=this.r[t+1];if(s<=this.r[e-1]+1){r>this.r[e-1]&&(this.r[e-1]=r);continue}this.r[e]=s,this.r[e+1]=r,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&K.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let s=2;s<=4;s+=2)if(this.len>=s){let r=this.r[this.len-s],i=this.r[this.len-s+1];if(e<=i+1&&r<=t+1)return e<r&&(this.r[this.len-s]=e),t>i&&(this.r[this.len-s+1]=t),this}}return this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=he.MIN_FOLD&&t>=he.MAX_FOLD)return this.appendRange(e,t);if(t<he.MIN_FOLD||e>he.MAX_FOLD)return this.appendRange(e,t);e<he.MIN_FOLD&&(this.appendRange(e,he.MIN_FOLD-1),e=he.MIN_FOLD),t>he.MAX_FOLD&&(this.appendRange(he.MAX_FOLD+1,t),t=he.MAX_FOLD);for(let s=e;s<=t;s++){this.appendRange(s,s);for(let r=he.simpleFold(s);r!==s;r=he.simpleFold(r))this.appendRange(r,r)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let s=0;s<e.length;s+=2){let r=e[s],i=e[s+1];t<=r-1&&this.appendRange(t,r-1),t=i+1}return t<=he.MAX_RUNE&&this.appendRange(t,he.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let s=e.getLo(t),r=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(s,r);continue}for(let a=s;a<=r;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let s=0;s<e.length;++s){let r=e.getLo(s),i=e.getHi(s),a=e.getStride(s);if(a===1){t<=r-1&&this.appendRange(t,r-1),t=i+1;continue}for(let o=r;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=he.MAX_RUNE&&this.appendRange(t,he.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let s=0;s<this.len;s+=2){let r=this.r[s],i=this.r[s+1];e<=r-1&&(this.r[t]=e,this.r[t+1]=r-1,t+=2),e=i+1}return this.len=t,e<=he.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=he.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let s=e.cls;return t&&(s=new du().appendFoldedClass(s).cleanClass().toArray()),this.appendClassWithSign(s,e.sign)}toString(){return du.charClassToString(this.r,this.len)}},f1=class{constructor(n){this.str=n,this.position=0}pos(){return this.position}rewindTo(n){this.position=n}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(n){this.position+=n}skipString(n){this.position+=n.length}pop(){let n=this.str.codePointAt(this.position);return this.position+=ie.charCount(n),n}lookingAt(n){return this.str.startsWith(n,this.position)}rest(){return this.str.substring(this.position)}from(n){return this.str.substring(n,this.position)}toString(){return this.rest()}},ne,rl=(ne=class{static unicodeTable(e){return e==="Any"?{tab:ne.ANY_TABLE,fold:ne.ANY_TABLE,sign:1}:e==="Ascii"?{tab:ne.ASCII_TABLE,fold:ne.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:dn.CATEGORIES.get("Cn"),fold:dn.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:dn.CATEGORIES.get("LC"),fold:dn.FOLD_CATEGORIES.get("LC"),sign:1}:dn.CATEGORIES.has(e)?{tab:dn.CATEGORIES.get(e),fold:dn.FOLD_CATEGORIES.get(e),sign:1}:dn.SCRIPTS.has(e)?{tab:dn.SCRIPTS.get(e),fold:dn.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<he.MIN_FOLD||e>he.MAX_FOLD)return e;let t=e,s=e;for(e=he.simpleFold(e);e!==s;e=he.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===R.Op.EMPTY_MATCH)return null;if(e.op===R.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===R.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let s=new R(R.Op.LITERAL);return s.flags=t,s.runes=ie.stringToRunes(e),s}static parse(e,t){return new ne(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let s=ne.parseInt(e);if(s===-1||!e.more())return-1;let r;if(!e.lookingAt(","))r=s;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))r=-1;else if((r=ne.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),s<0||s>1e3||r===-2||r>1e3||r>=0&&s>r)throw new He(ne.ERR_INVALID_REPEAT_SIZE,e.from(t));return s<<16|r&he.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let s=e.codePointAt(t);if(s!==J.CODES._&&!ie.isalnum(s))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=J.CODES[0]&&e.peek()<=J.CODES[9];)e.skip(1);let s=e.from(t);return s.length===0||s.length>1&&s.codePointAt(0)===J.CODES[0]?-1:s.length>8?-2:parseInt(s,10)}static isCharClass(e){return e.op===R.Op.LITERAL&&e.runes.length===1||e.op===R.Op.CHAR_CLASS||e.op===R.Op.ANY_CHAR_NOT_NL||e.op===R.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case R.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case R.Op.CHAR_CLASS:for(let s=0;s<e.runes.length;s+=2)if(e.runes[s]<=t&&t<=e.runes[s+1])return!0;return!1;case R.Op.ANY_CHAR_NOT_NL:return t!==J.CODES[`
`];case R.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case R.Op.ANY_CHAR:break;case R.Op.ANY_CHAR_NOT_NL:ne.matchRune(t,J.CODES[`
`])&&(e.op=R.Op.ANY_CHAR);break;case R.Op.CHAR_CLASS:{let s=new Qr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===R.Op.LITERAL?s.appendLiteral(t.runes[0],t.flags):s.appendClass(t.runes),e.runes=s.toGrowableArray();break}case R.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=R.Op.CHAR_CLASS,e.runes=new Qr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new He(ne.ERR_TRAILING_BACKSLASH);let s=e.pop();e:switch(s){case J.CODES[1]:case J.CODES[2]:case J.CODES[3]:case J.CODES[4]:case J.CODES[5]:case J.CODES[6]:case J.CODES[7]:if(!e.more()||e.peek()<J.CODES[0]||e.peek()>J.CODES[7])break;case J.CODES[0]:{let r=s-J.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<J.CODES[0]||e.peek()>J.CODES[7]);i++)r=r*8+e.peek()-J.CODES[0],e.skip(1);return r}case J.CODES.x:{if(!e.more())break;if(s=e.pop(),s===J.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(s=e.pop(),s===J.CODES["}"])break;let l=ie.unhex(s);if(l<0||(o=o*16+l,o>he.MAX_RUNE))break e;a++}if(a===0)break e;return o}let r=ie.unhex(s);if(!e.more())break;s=e.pop();let i=ie.unhex(s);if(r<0||i<0)break;return r*16+i}case J.CODES.a:return J.CODES["\x07"];case J.CODES.f:return J.CODES["\f"];case J.CODES.n:return J.CODES[`
`];case J.CODES.r:return J.CODES["\r"];case J.CODES.t:return J.CODES["	"];case J.CODES.v:return J.CODES["\v"];default:if(s<=he.MAX_ASCII&&!ie.isalnum(s))return s}throw new He(ne.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new He(ne.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?ne.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;if(e.op===R.Op.CAPTURE)return!0;if(e.subs){for(let t of e.subs)if(ne.hasCapture(t))return!0}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new R(e),this.numRegexp+=1),t}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>ne.MAX_RUNES)throw new He(ne.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===R.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(ne.MAX_SIZE/this.repeats)?this.repeats=ne.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(ne.MAX_SIZE/this.repeats))return;this.size=new Map;for(let t of this.stack)this.checkSize(t)}if(this.calcSize(e,!0)>ne.MAX_SIZE)throw new He(ne.ERR_LARGE)}calcSize(e,t=!1){if(!t&&this.size!==null&&this.size.has(e))return this.size.get(e);let s=0;switch(e.op){case R.Op.LITERAL:s=e.runes.length;break;case R.Op.PLB:case R.Op.NLB:case R.Op.CAPTURE:case R.Op.STAR:s=2+this.calcSize(e.subs[0]);break;case R.Op.PLUS:case R.Op.QUEST:s=1+this.calcSize(e.subs[0]);break;case R.Op.CONCAT:for(let r of e.subs)s=s+this.calcSize(r);break;case R.Op.ALTERNATE:for(let r of e.subs)s=s+this.calcSize(r);e.subs.length>1&&(s=s+e.subs.length-1);break;case R.Op.REPEAT:{let r=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?s=2+r:s=1+e.min*r;break}s=e.max*r+(e.max-e.min);break}}return s=Math.max(1,s),this.size===null&&(this.size=new Map),this.size.set(e,s),s}checkHeight(e){if(!(this.numRegexp<ne.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let t of this.stack)this.checkHeight(t)}if(this.calcHeight(e,!0)>ne.MAX_HEIGHT)throw new He(ne.ERR_NESTING_DEPTH)}}calcHeight(e,t=!1){if(!t&&this.height!==null&&this.height.has(e))return this.height.get(e);let s=1;for(let r of e.subs){let i=this.calcHeight(r);s<1+i&&(s=1+i)}return this.height===null&&(this.height=new Map),this.height.set(e,s),s}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!R.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){if(this.numRunes+=e.runes.length,e.op===R.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~K.FOLD_CASE))return null;e.op=R.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~K.FOLD_CASE}else if(e.op===R.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&he.simpleFold(e.runes[0])===e.runes[2]&&he.simpleFold(e.runes[2])===e.runes[0]||e.op===R.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&he.simpleFold(e.runes[0])===e.runes[1]&&he.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|K.FOLD_CASE))return null;e.op=R.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|K.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let s=this.stack.length;if(s<2)return!1;let r=this.stack[s-1],i=this.stack[s-2];if(r.op!==R.Op.LITERAL||i.op!==R.Op.LITERAL||(r.flags&K.FOLD_CASE)!==(i.flags&K.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<r.runes.length;a++)i.runes.push(r.runes[a]);return e>=0?(r.runes=[e],r.flags=t,!0):(this.pop(),this.reuse(r),!1)}newLiteral(e,t){let s=this.newRegexp(R.Op.LITERAL);return s.flags=t,(t&K.FOLD_CASE)!==0&&(e=ne.minFoldRune(e)),s.runes=[e],s}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}repeat(e,t,s,r,i,a){let o=this.flags;if((o&K.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=K.NON_GREEDY),a!==-1))throw new He(ne.ERR_INVALID_REPEAT_OP,i.from(a));let l=this.stack.length;if(l===0)throw new He(ne.ERR_MISSING_REPEAT_ARGUMENT,i.from(r));let c=this.stack[l-1];if(R.isPseudoOp(c.op))throw new He(ne.ERR_MISSING_REPEAT_ARGUMENT,i.from(r));let u=this.newRegexp(e);if(u.min=t,u.max=s,u.flags=o,u.subs=[c],this.stack[l-1]=u,this.checkLimits(u),e===R.Op.REPEAT&&(t>=2||s>=2)&&!this.repeatIsValid(u,1e3))throw new He(ne.ERR_INVALID_REPEAT_SIZE,i.from(r))}repeatIsValid(e,t){if(e.op===R.Op.REPEAT){let s=e.max;if(s===0)return!0;if(s<0&&(s=e.min),s>t)return!1;s>0&&(t=Math.trunc(t/s))}for(let s of e.subs)if(!this.repeatIsValid(s,t))return!1;return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(R.Op.EMPTY_MATCH)):this.push(this.collapse(e,R.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(R.Op.NO_MATCH)):this.push(this.collapse(e,R.Op.ALTERNATE))}cleanAlt(e){e.op===R.Op.CHAR_CLASS&&(e.runes=new Qr(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===he.MAX_RUNE?(e.runes=new Int32Array(0),e.op=R.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===J.CODES[`
`]-1&&e.runes[2]===J.CODES[`
`]+1&&e.runes[3]===he.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=R.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let s=0;for(let o of e)s+=o.op===t?o.subs.length:1;let r=new Array(s).fill(null),i=0;for(let o of e)if(o.op===t){for(let l=0;l<o.subs.length;l++)r[i++]=o.subs[l];this.reuse(o)}else r[i++]=o;let a=this.newRegexp(t);if(a.subs=r,t===R.Op.ALTERNATE&&(a.subs=this.factor(a.subs),a.subs.length===1)){let o=a;a=a.subs[0],this.reuse(o)}return a}factor(e){if(e.length<2)return e;let t=0,s=e.length,r=0,i=null,a=0,o=0,l=0;for(let u=0;u<=s;u++){let B=null,f=0,m=0;if(u<s){let g=e[t+u];if(g.op===R.Op.CONCAT&&g.subs.length>0&&(g=g.subs[0]),g.op===R.Op.LITERAL&&(B=g.runes,f=g.runes.length,m=g.flags&K.FOLD_CASE),m===o){let w=0;for(;w<a&&w<f&&i[w]===B[w];)w++;if(w>0){a=w;continue}}}if(u!==l)if(u===l+1)e[r++]=e[t+l];else{let g=this.newRegexp(R.Op.LITERAL);g.flags=o,g.runes=i.slice(0,a);for(let x=l;x<u;x++)e[t+x]=this.removeLeadingString(e[t+x],a),this.checkLimits(e[t+x]);let w=this.collapse(e.slice(t+l,t+u),R.Op.ALTERNATE),y=this.newRegexp(R.Op.CONCAT);y.subs=[g,w],e[r++]=y}l=u,i=B,a=f,o=m}s=r,t=0,l=0,r=0;let c=null;for(let u=0;u<=s;u++){let B=null;if(!(u<s&&(B=ne.leadingRegexp(e[t+u]),c!==null&&c.equals(B)&&(ne.isCharClass(c)||c.op===R.Op.REPEAT&&c.min===c.max&&ne.isCharClass(c.subs[0]))))){if(u!==l)if(u===l+1)e[r++]=e[t+l];else{let f=c;for(let w=l;w<u;w++){let y=w!==l;e[t+w]=this.removeLeadingRegexp(e[t+w],y),this.checkLimits(e[t+w])}let m=this.collapse(e.slice(t+l,t+u),R.Op.ALTERNATE),g=this.newRegexp(R.Op.CONCAT);g.subs=[f,m],e[r++]=g}l=u,c=B}}s=r,t=0,l=0,r=0;for(let u=0;u<=s;u++)if(!(u<s&&ne.isCharClass(e[t+u]))){if(u!==l)if(u===l+1)e[r++]=e[t+l];else{let B=l;for(let m=l+1;m<u;m++){let g=e[t+B],w=e[t+m];(g.op<w.op||g.op===w.op&&(g.runes!==null?g.runes.length:0)<(w.runes!==null?w.runes.length:0))&&(B=m)}let f=e[t+l];e[t+l]=e[t+B],e[t+B]=f;for(let m=l+1;m<u;m++)ne.mergeCharClass(e[t+l],e[t+m]),this.reuse(e[t+m]);this.cleanAlt(e[t+l]),e[r++]=e[t+l]}u<s&&(e[r++]=e[t+u]),l=u+1}s=r,t=0,l=0,r=0;for(let u=0;u<s;++u)u+1<s&&e[t+u].op===R.Op.EMPTY_MATCH&&e[t+u+1].op===R.Op.EMPTY_MATCH||(e[r++]=e[t+u]);return s=r,t=0,e.slice(t,s)}removeLeadingString(e,t){if(e.op===R.Op.CONCAT&&e.subs.length>0){let s=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=s,s.op===R.Op.EMPTY_MATCH)switch(this.reuse(s),e.subs.length){case 0:case 1:e.op=R.Op.EMPTY_MATCH,e.subs=R.emptySubs();break;case 2:{let r=e;e=e.subs[1],this.reuse(r);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===R.Op.LITERAL&&(e.runes=e.runes.slice(t,e.runes.length),e.runes.length===0&&(e.op=R.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===R.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=R.Op.EMPTY_MATCH,e.subs=R.emptySubs();break;case 1:{let s=e;e=e.subs[0],this.reuse(s);break}}return e}return t&&this.reuse(e),this.newRegexp(R.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&K.LITERAL)!==0)return ne.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,s=-1,r=new f1(this.wholeRegexp);for(;r.more();){let i=-1;e:switch(r.peek()){case J.CODES["("]:if((this.flags&K.LOOKBEHIND)!==0){if(r.lookingAt("(?<=")){this.parsePosLookBehind(),r.skip(4);break}if(r.lookingAt("(?<!")){this.parseNegLookBehind(),r.skip(4);break}}if((this.flags&K.PERL_X)!==0&&r.lookingAt("(?")){this.parsePerlFlags(r);break}this.op(R.Op.LEFT_PAREN).cap=++this.numCap,r.skip(1);break;case J.CODES["|"]:this.parseVerticalBar(),r.skip(1);break;case J.CODES[")"]:this.parseRightParen(),r.skip(1);break;case J.CODES["^"]:(this.flags&K.ONE_LINE)!==0?this.op(R.Op.BEGIN_TEXT):this.op(R.Op.BEGIN_LINE),r.skip(1);break;case J.CODES.$:(this.flags&K.ONE_LINE)!==0?this.op(R.Op.END_TEXT).flags|=K.WAS_DOLLAR:this.op(R.Op.END_LINE),r.skip(1);break;case J.CODES["."]:(this.flags&K.DOT_NL)!==0?this.op(R.Op.ANY_CHAR):this.op(R.Op.ANY_CHAR_NOT_NL),r.skip(1);break;case J.CODES["["]:this.parseClass(r);break;case J.CODES["*"]:case J.CODES["+"]:case J.CODES["?"]:{i=r.pos();let a=null;switch(r.pop()){case J.CODES["*"]:a=R.Op.STAR;break;case J.CODES["+"]:a=R.Op.PLUS;break;case J.CODES["?"]:a=R.Op.QUEST}this.repeat(a,t,s,i,r,e);break}case J.CODES["{"]:{let a=r.pos(),o=ne.parseRepeat(r);if(o<0){r.rewindTo(a),this.literal(r.pop());break}i=a,t=o>>16,s=(o&he.MAX_BMP)<<16>>16,this.repeat(R.Op.REPEAT,t,s,i,r,e);break}case J.CODES["\\"]:{let a=r.pos();if(r.skip(1),(this.flags&K.PERL_X)!==0&&r.more())switch(r.pop()){case J.CODES.A:this.op(R.Op.BEGIN_TEXT);break e;case J.CODES.b:this.op(R.Op.WORD_BOUNDARY);break e;case J.CODES.B:this.op(R.Op.NO_WORD_BOUNDARY);break e;case J.CODES.C:throw new He(ne.ERR_INVALID_ESCAPE,"\\C");case J.CODES.Q:{let c=r.rest(),u=c.indexOf("\\E");u>=0?(c=c.substring(0,u),r.skipString(c),r.skipString("\\E")):r.skipString(c);let B=0;for(;B<c.length;){let f=c.codePointAt(B);this.literal(f),B+=ie.charCount(f)}break e}case J.CODES.z:this.op(R.Op.END_TEXT);break e;default:r.rewindTo(a)}else r.rewindTo(a);let o=this.newRegexp(R.Op.CHAR_CLASS);if(o.flags=this.flags,r.lookingAt("\\p")||r.lookingAt("\\P")){let c=new Qr;if(this.parseUnicodeClass(r,c)){o.runes=c.toArray(),this.push(o);break e}}let l=new Qr;if(this.parsePerlClassEscape(r,l)){o.runes=l.toArray(),this.push(o);break e}r.rewindTo(a),this.reuse(o),this.literal(ne.parseEscape(r));break}default:this.literal(r.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new He(ne.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),s=e.rest();if(s.startsWith("(?P<")||s.startsWith("(?<")){let o=s.charAt(2)==="P"?4:3,l=s.indexOf(">");if(l<0)throw new He(ne.ERR_INVALID_NAMED_CAPTURE,s);let c=s.substring(o,l);if(e.skipString(c),e.skip(o+1),!ne.isValidCaptureName(c))throw new He(ne.ERR_INVALID_NAMED_CAPTURE,s.substring(0,l+1));let u=this.op(R.Op.LEFT_PAREN);if(u.cap=++this.numCap,this.namedGroups[c])throw new He(ne.ERR_DUPLICATE_NAMED_CAPTURE,c);this.namedGroups[c]=this.numCap,u.name=c;return}e.skip(2);let r=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case J.CODES.i:r|=K.FOLD_CASE,a=!0;break;case J.CODES.m:r&=~K.ONE_LINE,a=!0;break;case J.CODES.s:r|=K.DOT_NL,a=!0;break;case J.CODES.U:r|=K.NON_GREEDY,a=!0;break;case J.CODES["-"]:if(i<0)break e;i=-1,r=~r,a=!1;break;case J.CODES[":"]:case J.CODES[")"]:if(i<0){if(!a)break e;r=~r}o===J.CODES[":"]&&this.op(R.Op.LEFT_PAREN),this.flags=r;return;default:break e}}throw new He(ne.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.newRegexp(R.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){let e=this.newRegexp(R.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(R.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===R.Op.VERTICAL_BAR&&ne.isCharClass(this.stack[e-1])&&ne.isCharClass(this.stack[e-3])){let t=this.stack[e-1],s=this.stack[e-3];if(t.op>s.op){let r=s;s=t,t=r,this.stack[e-3]=s}return ne.mergeCharClass(s,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],s=this.stack[e-2];if(s.op===R.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=s,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new He(ne.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==R.Op.LEFT_PAREN)throw new He(ne.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=t.flags,t.lb!==0){if(ne.hasCapture(e))throw new He(ne.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=R.Op.PLB:t.op=R.Op.NLB,t.subs=[e],this.push(t);return}t.cap===0?this.push(e):(t.op=R.Op.CAPTURE,t.subs=[e],this.push(t))}parsePerlClassEscape(e,t){let s=e.pos();if((this.flags&K.PERL_X)===0||!e.more()||e.pop()!==J.CODES["\\"]||!e.more())return!1;e.pop();let r=e.from(s),i=E0.has(r)?E0.get(r):null;return i===null?!1:(t.appendGroup(i,(this.flags&K.FOLD_CASE)!==0),!0)}parseNamedClass(e,t){let s=e.rest(),r=s.indexOf(":]");if(r<0)return!1;let i=s.substring(0,r+2);e.skipString(i);let a=O0.has(i)?O0.get(i):null;if(a===null)throw new He(ne.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&K.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let s=e.pos();if((this.flags&K.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let r=1,i=e.pop();if(i===J.CODES.P&&(r=-1),!e.more())throw e.rewindTo(s),new He(ne.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==J.CODES["{"])a=ie.runeToString(i);else{let u=e.rest(),B=u.indexOf("}");if(B<0)throw e.rewindTo(s),new He(ne.ERR_INVALID_CHAR_RANGE,e.rest());a=u.substring(0,B),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===J.CODES["^"]&&(r=0-r,a=a.substring(1));let o=ne.unicodeTable(a);if(o===null)throw new He(ne.ERR_INVALID_CHAR_RANGE,e.from(s));o.sign<0&&(r=0-r);let l=o.tab,c=o.fold;if((this.flags&K.FOLD_CASE)===0||c===null)t.appendTableWithSign(l,r);else{let u=new Qr().appendTable(l).appendTable(c).cleanClass().toArray();t.appendClassWithSign(Array.from(u),r)}return!0}parseClass(e){let t=e.pos();e.skip(1);let s=this.newRegexp(R.Op.CHAR_CLASS);s.flags=this.flags;let r=new Qr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&K.CLASS_NL)===0&&r.appendRange(J.CODES[`
`],J.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==J.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&K.PERL_X)===0&&!a){let u=e.rest();if(u==="-"||!u.startsWith("-]"))throw e.rewindTo(t),new He(ne.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,r))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,r)||this.parsePerlClassEscape(e,r))continue;e.rewindTo(o);let l=ne.parseClassChar(e,t),c=l;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(c=ne.parseClassChar(e,t),c<l)throw new He(ne.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&K.FOLD_CASE)===0?r.appendRange(l,c):r.appendFoldedRange(l,c)}e.skip(1),r.cleanClass(),i<0&&r.negateClass(),s.runes=r.toArray(),this.push(s)}},Q(ne,"ERR_INTERNAL_ERROR","regexp/syntax: internal error"),Q(ne,"ERR_INVALID_CHAR_RANGE","invalid character class range"),Q(ne,"ERR_INVALID_ESCAPE","invalid escape sequence"),Q(ne,"ERR_INVALID_NAMED_CAPTURE","invalid named capture"),Q(ne,"ERR_INVALID_PERL_OP","invalid or unsupported Perl syntax"),Q(ne,"ERR_INVALID_REPEAT_OP","invalid nested repetition operator"),Q(ne,"ERR_INVALID_REPEAT_SIZE","invalid repeat count"),Q(ne,"ERR_MISSING_BRACKET","missing closing ]"),Q(ne,"ERR_MISSING_PAREN","missing closing )"),Q(ne,"ERR_MISSING_REPEAT_ARGUMENT","missing argument to repetition operator"),Q(ne,"ERR_TRAILING_BACKSLASH","trailing backslash at end of expression"),Q(ne,"ERR_DUPLICATE_NAMED_CAPTURE","duplicate capture group name"),Q(ne,"ERR_UNEXPECTED_PAREN","unexpected )"),Q(ne,"ERR_NESTING_DEPTH","expression nests too deeply"),Q(ne,"ERR_LARGE","expression too large"),Q(ne,"ERR_INVALID_CAPTURE_IN_LOOKBEHIND","invalid capture in lookbehind"),Q(ne,"MAX_HEIGHT",1e3),Q(ne,"MAX_SIZE",1398101),Q(ne,"MAX_RUNES",33554432),Q(ne,"ANY_TABLE",new _(new Uint32Array([0,he.MAX_RUNE,1]))),Q(ne,"ASCII_TABLE",new _(new Uint32Array([0,127,1]))),Q(ne,"ASCII_FOLD_TABLE",new _(new Uint32Array([0,127,1,383,383,1,8490,8490,1]))),ne),p1=class Wr{static initTest(e){let t=Wr.compile(e),s=new Wr(t.expr,t.prog,t.numSubexp,t.longest);return s.cond=t.cond,s.prefix=t.prefix,s.prefixUTF8=t.prefixUTF8,s.prefixComplete=t.prefixComplete,s.prefixRune=t.prefixRune,s.prefilter=t.prefilter,s.namedGroups=t.namedGroups,s}static compile(e){return Wr.compileImpl(e,K.PERL,!1)}static compilePOSIX(e){return Wr.compileImpl(e,K.POSIX,!0)}static compileImpl(e,t,s){let r=rl.parse(e,t),i=r.maxCap(),a=r.namedGroups;r=Q0.simplify(r);let o=h1.build(r),l=J0.compileRegexp(r),c=new Wr(e,l,i,s);c.prefilter=o.type===Ie.Type.NONE?null:o;let[u,B]=l.prefix();return c.prefixComplete=u,c.prefix=B,c.prefixUTF8=ie.stringToUtf8ByteArray(c.prefix),c.prefix.length>0&&(c.prefixRune=c.prefix.codePointAt(0)),c.namedGroups=a,c}static match(e,t){return Wr.compile(e).match(t)}constructor(e,t,s=0,r=0){this.expr=e,this.prog=t,this.numSubexp=s,this.longest=r,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=f0.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new tf(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,s,r){if((s===K.ANCHOR_START||s===K.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(s===K.UNANCHORED){let l=e.index(this,t);if(l<0)return null;i=t+l,a=i+o}else if(s===K.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(s===K.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}if(i<0)return null;if(r>0){let l=new Int32Array(r).fill(-1);return l[0]=i,l[1]=a,Array.from(l)}return[]}createLookbehindState(){return this.prog.numLb>0?new e1(this.prog):null}executeEngine(e,t,s,r,i=null){if(this.prefixComplete&&(r===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,s,r);if(this.prefilter!==null&&s===K.UNANCHORED&&!this.prefilter.eval(e,t))return null;if(this.onepass!==null)return f0.execute(this,e,t,s,r);if(r>0)return this.prog.numLb===0&&e.endPos()<=hu.maxBitStateLen(this.prog)?hu.execute(this,e,t,s,r):this.doExecuteNFA(e,t,s,r,i);if(this.prog.numLb===0){let a=this.dfa.match(e,t,s);if(a!==null)return a?[]:null;if(e.endPos()<=hu.maxBitStateLen(this.prog))return hu.execute(this,e,t,s,r)}return this.doExecuteNFA(e,t,s,r,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,s,r,i=null){let a=this.get();a||(a=j0.fromRE2(this)),a.init(r);let o=a.match(e,t,s,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(qe.fromUTF16(e),0,K.UNANCHORED,0)!==null}matchWithGroup(e,t,s,r,i,a=null){return e instanceof ei||(ie.isByteArray(e)?e=Yr.utf8(e):e=Yr.utf16(e)),this.matchMachineInput(e,t,s,r,i,a)}matchMachineInput(e,t,s,r,i,a=null){if(t>s)return[!1,null];let o=e.isUTF16Encoding()?qe.fromUTF16(e.asCharSequence(),0,s):qe.fromUTF8(e.asBytes(),0,s),l=this.executeEngine(o,t,r,2*i,a);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(qe.fromUTF8(e),0,K.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,s){let r=0,i=0,a="",o=qe.fromUTF16(e),l=this.createLookbehindState(),c=0;for(;i<=e.length;){let u=this.executeEngine(o,i,K.UNANCHORED,2,l);if(u===null||u.length===0)break;a+=e.substring(r,u[0]),(u[1]>r||u[0]===0)&&(a+=t(e.substring(u[0],u[1])),c++),r=u[1];let B=o.step(i)&7;if(i+B>u[1]?i+=B:i+1>u[1]?i++:i=u[1],c>=s)break}return a+=e.substring(r),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let s=new Array(t).fill(-1);for(let r=0;r<e.length;r++)s[r]=e[r];e=s}return e}allMatches(e,t,s=r=>r){let r=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,l=-1,c=this.createLookbehindState();for(;o<t&&a<=i;){let u=this.executeEngine(e,a,K.UNANCHORED,this.prog.numCap,c);if(u===null||u.length===0)break;let B=!0;if(u[1]===a){u[0]===l&&(B=!1);let f=e.step(a);f<0?a=i+1:a+=f&7}else a=u[1];l=u[1],B&&(r.push(s(this.pad(u))),o++)}return r}findUTF8(e){let t=this.executeEngine(qe.fromUTF8(e),0,K.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(qe.fromUTF8(e),0,K.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(qe.fromUTF16(e),0,K.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(qe.fromUTF16(e),0,K.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(qe.fromUTF8(e),0,K.UNANCHORED,this.prog.numCap);if(t===null)return null;let s=new Array(1+this.numSubexp).fill(null);for(let r=0;r<s.length;r++)2*r<t.length&&t[2*r]>=0&&(s[r]=e.slice(t[2*r],t[2*r+1]));return s}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(qe.fromUTF8(e),0,K.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(qe.fromUTF16(e),0,K.UNANCHORED,this.prog.numCap);if(t===null)return null;let s=new Array(1+this.numSubexp).fill(null);for(let r=0;r<s.length;r++)2*r<t.length&&t[2*r]>=0&&(s[r]=e.substring(t[2*r],t[2*r+1]));return s}findSubmatchIndex(e){return this.pad(this.executeEngine(qe.fromUTF16(e),0,K.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let s=this.allMatches(qe.fromUTF8(e),t,r=>e.slice(r[0],r[1]));return s.length===0?null:s}findAllUTF8Index(e,t){let s=this.allMatches(qe.fromUTF8(e),t,r=>r.slice(0,2));return s.length===0?null:s}findAll(e,t){let s=this.allMatches(qe.fromUTF16(e),t,r=>e.substring(r[0],r[1]));return s.length===0?null:s}findAllIndex(e,t){let s=this.allMatches(qe.fromUTF16(e),t,r=>r.slice(0,2));return s.length===0?null:s}findAllUTF8Submatch(e,t){let s=this.allMatches(qe.fromUTF8(e),t,r=>{let i=new Array(r.length/2|0).fill(null);for(let a=0;a<i.length;a++)r[2*a]>=0&&(i[a]=e.slice(r[2*a],r[2*a+1]));return i});return s.length===0?null:s}findAllUTF8SubmatchIndex(e,t){let s=this.allMatches(qe.fromUTF8(e),t);return s.length===0?null:s}findAllSubmatch(e,t){let s=this.allMatches(qe.fromUTF16(e),t,r=>{let i=new Array(r.length/2|0).fill(null);for(let a=0;a<i.length;a++)r[2*a]>=0&&(i[a]=e.substring(r[2*a],r[2*a+1]));return i});return s.length===0?null:s}findAllSubmatchIndex(e,t){let s=this.allMatches(qe.fromUTF16(e),t);return s.length===0?null:s}},rn,uN=(rn=class{constructor(e=rn.UNANCHORED,t=0,s=8388608){if(![rn.UNANCHORED,rn.ANCHOR_START,rn.ANCHOR_BOTH].includes(e))throw new G0("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");ie.checkFlags(t),this.anchor=e,this.jsFlags=t,this.maxMem=s;let r=K.PERL;(t&Rt.DISABLE_UNICODE_GROUPS)!==0&&(r&=~K.UNICODE_GROUPS),(t&Rt.LOOKBEHINDS)!==0&&(r|=K.LOOKBEHIND),this.re2Flags=r,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new il("Cannot add patterns after compile");ie.checkPattern(e);let t=e;(this.jsFlags&Rt.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&Rt.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&Rt.MULTILINE)!==0&&(t=`(?m)${t}`);let s=rl.parse(t,this.re2Flags);return this.regexps.push(Q0.simplify(s)),this.regexps.length-1}compile(){if(this.prog)return;let e=J0.compileSet(this.regexps);if(e.numInst()>rl.MAX_SIZE)throw new il(`${rl.ERR_LARGE}: the set compiles to ${e.numInst()} instructions, more than ${rl.MAX_SIZE}`);this.prog=e,this.dfa=new tf(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1}}match(e){this.prog||this.compile();let t=ie.isByteArray(e)?qe.fromUTF8(e):qe.fromUTF16(e),s=K.UNANCHORED;this.anchor===rn.ANCHOR_START?s=K.ANCHOR_START:this.anchor===rn.ANCHOR_BOTH&&(s=K.ANCHOR_BOTH);let r=this.dfa.matchSet(t,0,s);if(r!==null)return r;let i=j0.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,s)}},Q(rn,"UNANCHORED",K.UNANCHORED),Q(rn,"ANCHOR_START",K.ANCHOR_START),Q(rn,"ANCHOR_BOTH",K.ANCHOR_BOTH),rn),W0=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],m1=n=>{let e=[],t=0;for(let[s,r]of n)s>t&&e.push([t,s-1]),t=r+1;return t<=he.MAX_RUNE&&e.push([t,he.MAX_RUNE]),e},fu=n=>`\\x{${n.toString(16).toUpperCase()}}`,Y0=n=>n.map(([e,t])=>e===t?fu(e):`${fu(e)}-${fu(t)}`).join(""),F0=Y0(W0),g1=Y0(m1(W0)),C1="[^\\n\\r\\x{2028}\\x{2029}]",b1="unsupported named backreference",P0="unsupported class set syntax of the v flag",E1=class gs{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let s=t+2;s<t+6;s++)if(!gs.isHexadecimal(e[s]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,s){let r=s,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return r;if(o==="-"&&i)i=!1;else if(o==="s")r=i;else if(o!=="i"&&o!=="m")break}return s}static translate(e){let t="",s=!1,r=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),s=!0,r=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),typeof e!="string")return e;let a="",o=!1,l=e.length;l===0&&(a="(?:)",o=!0);let c=!1,u=0,B=[],f=!1,m=null,g=0;for(;g<l;){let y=e[g];if(y==="\\"){if(g+1<l)switch(y=e[g+1],y){case"\\":a+="\\\\",g+=2;continue;case"c":if(g+2<l){let S=e[g+2].charCodeAt(0);if(S>=65&&S<=90||S>=97&&S<=122){let V=S%32;a+="\\x",a+=(V>>4).toString(16).toUpperCase(),a+=(V&15).toString(16).toUpperCase(),g+=3,o=!0;continue}}a+="c",g+=2,o=!0;continue;case"u":if(g+2<l)if(e[g+2]==="{"){let S=g+3,V=!1,X=!1;for(;S<l;){let H=e[S];if(H==="}"){X=!0;break}if(!gs.isHexadecimal(H))break;V=!0,S++}if(X&&V){a+="\\x",g+=2,o=!0;continue}}else{let S=gs.unicodeEscapeAt(e,g);if(S>=0){let V=S>=55296&&S<=56319?gs.unicodeEscapeAt(e,g+6):-1;V>=56320&&V<=57343?(a+=fu((S-55296<<10)+(V-56320)+65536),g+=12):(a+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),o=!0;continue}}a+="u",g+=2,o=!0;continue;case"x":{let S=!1;if(g+2<l&&e[g+2]==="{"){let V=g+3,X=!1,H=!1;for(;V<l;){let I=e[V];if(I==="}"){H=!0;break}if(!gs.isHexadecimal(I))break;X=!0,V++}H&&X&&(S=!0)}else g+3<l&&gs.isHexadecimal(e[g+2])&&gs.isHexadecimal(e[g+3])&&(S=!0);S?(a+="\\x",g+=2):(a+="x",g+=2,o=!0);continue}case"s":case"S":{c?(a+=y==="s"?F0:g1,g+=2,e[g]==="-"&&!i&&(a+="\\-",g+=1)):(a+=(y==="s"?"[":"[^")+F0+"]",g+=2),o=!0;continue}case"k":if(!c&&m===null){let S=e[g+2]==="<"?e.indexOf(">",g+3):-1;m=S<0?"\\k":e.substring(g,S+1)}a+="k",g+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+y,g+=2;continue;default:{if(y==="q"&&c&&i)throw new He(P0,e.substring(u));let S=e.codePointAt(g+1);if(S>=48&&S<=57||S>=65&&S<=90||S>=97&&S<=122){let V=ie.charCount(S);a+=e.substring(g+1,g+1+V),g+=V+1,o=!0}else{a+="\\";let V=ie.charCount(S);a+=e.substring(g+1,g+1+V),g+=V+1}continue}}}else if(y==="/"){a+="\\/",g+=1,o=!0;continue}else if(y==="."&&!c&&s&&!r){a+=C1,g+=1,o=!0;continue}else{if(c&&i&&(y==="["||(y==="-"||y==="&")&&e[g+1]===y))throw new He(P0,e.substring(u));if(c&&y==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){a+="\\-",g+=1,o=!0;continue}else if(y==="["){if(!c&&e[g+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",g+=2,o=!0;continue}if(!c&&e[g+1]==="^"&&e[g+2]==="]"){a+="[\\x00-\\x{10FFFF}]",g+=3,o=!0;continue}c||(u=g),c=!0}else if(y==="]")c=!1;else if(!c&&y==="("){if(B.push(r),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<l&&!"=!>)".includes(e[g+3])){f=!0,a+="(?P<",g+=3,o=!0;continue}r=gs.dotAllInGroup(e,g+2,r)}}else!c&&y===")"&&B.length>0&&(r=B.pop())}let x=e.codePointAt(g),F=ie.charCount(x);a+=e.substring(g,g+F),g+=F}if(f&&m!==null)throw new He(b1,m);let w=o?a:e;return t.length>0?`(?${t})${w}`:w}},L0=(n,e)=>{let t=n.matchArray();return t.index=n.start(0),t.input=e,t.groups=n.namedGroupsObject(),t},dt,mu=(dt=class{static quote(e){return ie.quoteMeta(e)}static quoteReplacement(e,t=!1){return c0.quoteReplacement(e,t)}static translateRegExp(e){return E1.translate(e)}static compile(e,t=0){ie.checkPattern(e),ie.checkFlags(t);let s=e;(t&dt.CASE_INSENSITIVE)!==0&&(s=`(?i)${s}`),(t&dt.DOTALL)!==0&&(s=`(?s)${s}`),(t&dt.MULTILINE)!==0&&(s=`(?m)${s}`);let r=K.PERL;(t&dt.DISABLE_UNICODE_GROUPS)!==0&&(r&=~K.UNICODE_GROUPS),(t&dt.LOOKBEHINDS)!==0&&(r|=K.LOOKBEHIND);let i=new dt(e,t);return i.re2Input=p1.compileImpl(s,r,(t&dt.LONGEST_MATCH)!==0),i}static matches(e,t){return dt.compile(e).testExact(t)}static initTest(e,t,s){if(e==null)throw new Error("pattern is null");if(s==null)throw new Error("re2 is null");let r=new dt(e,t);return r.re2Input=s,r}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return ie.isByteArray(e)&&(e=Yr.utf8(e)),new c0(this,e)}test(e){return ie.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=ie.isByteArray(e)?qe.fromUTF8(e):qe.fromUTF16(e);return this.re2Input.executeEngine(t,0,K.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?L0(t,e):null}split(e,t=0){let s=this.matcher(e),r=[],i=0,a=0;for(;s.find();){if(a===0&&s.end()===0){a=s.end();continue}if(t>0&&r.length===t-1)break;if(a===s.start()){if(t===0){i+=1,a=s.end();continue}}else for(;i>0;)r.push(""),i-=1;r.push(s.substring(a,s.start())),a=s.end()}if(t===0&&a!==s.inputLength()){for(;i>0;)r.push(""),i-=1;r.push(s.substring(a,s.inputLength()))}return(t!==0||r.length===0&&!(a===s.inputLength()&&a>0))&&r.push(s.substring(a,s.inputLength())),r}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield L0(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}},Q(dt,"CASE_INSENSITIVE",Rt.CASE_INSENSITIVE),Q(dt,"DOTALL",Rt.DOTALL),Q(dt,"MULTILINE",Rt.MULTILINE),Q(dt,"DISABLE_UNICODE_GROUPS",Rt.DISABLE_UNICODE_GROUPS),Q(dt,"LONGEST_MATCH",Rt.LONGEST_MATCH),Q(dt,"LOOKBEHINDS",Rt.LOOKBEHINDS),dt);var ao="13.5.0";function ay(n){ao=n}var bi=new ca("@firebase/firestore");function Ca(){return bi.logLevel}function Z(n,...e){if(bi.logLevel<=ke.DEBUG){let t=e.map(yg);bi.debug(`Firestore (${ao}): ${n}`,...t)}}function Xt(n,...e){if(bi.logLevel<=ke.ERROR){let t=e.map(yg);bi.error(`Firestore (${ao}): ${n}`,...t)}}function Vn(n,...e){if(bi.logLevel<=ke.WARN){let t=e.map(yg);bi.warn(`Firestore (${ao}): ${n}`,...t)}}function yg(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function Be(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,oy(n,s,t)}function oy(n,e,t){let s=`FIRESTORE (${ao}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw Xt(s),new Error(s)}function te(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||oy(e,r,s)}function De(n,e){return n}function w1(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}var Sa=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),s="";for(;s.length<20;){let r=w1(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}};function we(n,e){return n<e?-1:n>e?1:0}function Dl(n,e){let t=Math.min(n.length,e.length);for(let s=0;s<t;s++){let r=n.charAt(s),i=e.charAt(s);if(r!==i)return sf(r)===sf(i)?we(r,i):sf(r)?1:-1}return we(n.length,e.length)}var y1=55296,D1=57343;function sf(n){let e=n.charCodeAt(0);return e>=y1&&e<=D1}function ka(n,e,t){return n.length===e.length&&n.every((s,r)=>t(s,e[r]))}function ly(n){return n+"\0"}var et=class n{constructor(e,t){this.comparator=e,this.root=t||Zn.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Zn.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Zn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){let r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,s)=>(e(t,s),!1))}toString(){let e=[];return this.inorderTraversal((t,s)=>(e.push(`${t}:${s}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new va(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new va(this.root,e,this.comparator,!1)}getReverseIterator(){return new va(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new va(this.root,e,this.comparator,!0)}},va=class{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Zn=class n{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??n.RED,this.left=r??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new n(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this,i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return n.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Be(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Be(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw Be(27949);return e+(this.isRed()?0:1)}};Zn.EMPTY=null,Zn.RED=!0,Zn.BLACK=!1;Zn.EMPTY=new class{constructor(){this.size=0}get key(){throw Be(57766)}get value(){throw Be(16141)}get color(){throw Be(16727)}get left(){throw Be(29726)}get right(){throw Be(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new Zn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Ue=class n{constructor(e){this.comparator=e,this.data=new et(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,s)=>(e(t),!1))}forEachInRange(e,t){let s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){let r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ru(this.data.getIterator())}getIteratorFrom(e){return new Ru(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(s=>{t=t.add(s)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Ru=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function ha(n){return n.hasNext()?n.getNext():void 0}var z={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Y=class extends hs{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var xa="__name__",Nu=class n{constructor(e,t,s){t===void 0?t=0:t>e.length&&Be(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&Be(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(s=>{t.push(s)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let s=Math.min(e.length,t.length);for(let r=0;r<s;r++){let i=n.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return we(e.length,t.length)}static compareSegments(e,t){let s=n.isNumericId(e),r=n.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?n.extractNumericId(e).compare(n.extractNumericId(t)):Dl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ps.fromString(e.substring(4,e.length-2))}},Ae=class n extends Nu{construct(e,t,s){return new n(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let s of e){if(s.indexOf("//")>=0)throw new Y(z.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter(r=>r.length>0))}return new n(t)}static emptyPath(){return new n([])}},v1=/^[_a-zA-Z][_a-zA-Z0-9]*$/,gt=class ba extends Nu{construct(e,t,s){return new ba(e,t,s)}static isValidIdentifier(e){return v1.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ba.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===xa}static keyField(){return new ba([xa])}static fromServerFormat(e){let t=[],s="",r=0,i=()=>{if(s.length===0)throw new Y(z.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""},a=!1;for(;r<e.length;){let o=e[r];if(o==="\\"){if(r+1===e.length)throw new Y(z.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[r+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new Y(z.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=l,r+=2}else o==="`"?(a=!a,r++):o!=="."||a?(s+=o,r++):(i(),r++)}if(i(),a)throw new Y(z.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ba(t)}static emptyPath(){return new ba([])}};var gn=class n{constructor(e){this.fields=e,e.sort(gt.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ue(gt.comparator);for(let s of this.fields)t=t.add(s);for(let s of e)t=t.add(s);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ka(this.fields,e.fields,(t,s)=>t.isEqual(s))}};function Ei(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Rr(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function cy(n,e){let t=[];for(let s in n)Object.prototype.hasOwnProperty.call(n,s)&&t.push(e(n[s],s,n));return t}function uy(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var ce=class n{constructor(e){this.path=e}static fromPath(e){return new n(Ae.fromString(e))}static fromName(e){return new n(Ae.fromString(e).popFirst(5))}static empty(){return new n(Ae.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ae.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ae.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Ae(e.slice()))}};function hy(n,e,t){if(!t)throw new Y(z.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function By(n,e,t,s){if(e===!0&&s===!0)throw new Y(z.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function X0(n){if(!ce.isDocumentKey(n))throw new Y(z.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Z0(n){if(ce.isDocumentKey(n))throw new Y(z.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function ic(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function ac(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Be(12329,{type:typeof n})}function En(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new Y(z.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=ac(n);throw new Y(z.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function dy(n,e){if(e<=0)throw new Y(z.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}function Bt(n,e){let t={typeString:n};return e&&(t.value=e),t}function oc(n,e){if(!ic(n))throw new Y(z.INVALID_ARGUMENT,"JSON must be an object");let t;for(let s in e)if(e[s]){let r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0,a=e[s].optional;if(!(s in n)){if(a)continue;t=`JSON missing required field: '${s}'`;break}let o=n[s];if(r&&typeof o!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new Y(z.INVALID_ARGUMENT,t);return!0}var ew=-62135596800,tw=1e6,Je=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*tw);return new n(t,s)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new Y(z.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,s;if(e>=0n)t=Number(e/1000000000n),s=Number(e%1000000000n);else{let r=e%1000000000n;r===0n?(t=Number(e/1000000000n),s=0):(t=Number(e/1000000000n-1n),s=Number(r+1000000000n))}return new n(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Y(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Y(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<ew)throw new Y(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Y(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/tw}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new Y(z.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?we(this.nanoseconds,e.nanoseconds):we(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(oc(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-ew;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Je._jsonSchemaVersion="firestore/timestamp/1.0",Je._jsonSchema={type:Bt("string",Je._jsonSchemaVersion),seconds:Bt("number"),nanoseconds:Bt("number")};var $u=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Qe=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new $u("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(r){let i="";for(let a=0;a<r.length;++a)i+=String.fromCharCode(r[a]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return we(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Qe.EMPTY_BYTE_STRING=new Qe("");var _1=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ts(n){if(te(!!n,39018),typeof n=="string"){let e=0,t=_1.exec(n);if(te(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}let s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:Ye(n.seconds),nanos:Ye(n.nanos)}}function Ye(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Ln(n){return typeof n=="string"?Qe.fromBase64String(n):Qe.fromUint8Array(n)}var fy="server_timestamp",py="__type__",my="__previous_value__",gy="__local_write_time__";function Gh(n){return(n?.mapValue?.fields||{})[py]?.stringValue===fy}function lc(n){let e=n.mapValue.fields[my];return Gh(e)?lc(e):e}function Ra(n){let e=Ts(n.mapValue.fields[gy].timestampValue);return new Je(e.seconds,e.nanos)}var df=class{constructor(e,t,s,r,i,a,o,l,c,u,B,f,m){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=l,this.useFetchStreams=c,this.isUsingEmulator=u,this.apiKey=B,this._customHeaders=f,this.grpcFlowControlWindow=m}},Ou="(default)",pr=class n{constructor(e,t){this.projectId=e,this.database=t||Ou}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Ou}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function Cy(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new Y(z.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new pr(n.options.projectId,e)}var ht=class n{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let s=new n;return s.parse(e,t),s}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let s=this.I,r=this.V(e,s);if(r==0&&this.isEmpty(s)||(t+=r)<n.m)return;if(t>n.p)return void(this.exponent=Number(n.S));let i=this.v(t,s);this.D(t,i,s)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let s=0;for(;s<e.length&&e[s]==0;)s+=1;if(s==e.length)return 0;let r=-s;if(e.length-s>n.C){let i=e[n.C]>=5,a=new Array(n.C).fill(0);for(let o=0;o<n.C;o++)a[o]=e[o+s];i&&(r+=this.F(a)),e=a,s=0}for(let i=e.length-1;i>=s;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return r}O(e){let t=e.length;for(let s=0;s<t;s++){let r=e[s]%10n;e[s]=e[s]/10n,s+1<t&&(e[s+1]+=r<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let s=t[0]<<31n|t[1]>>1n,r=Number(s)/n.M;return Math.floor(Number(e)*n.N+this.log2(r))}log2(e){return n.B*Math.log(e)}D(e,t,s){let r=this.h;this.L(-t,r);let i=this.R;this.$(s,r,i),this.U(i),BigInt(r[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=n.q)<=0||(t+=this.K(i),BigInt(t)>=n.S?this.exponent=Number(n.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(n.G[0],t);let s=n.G;e<0&&(e=-e,s=n.j);let r=n.H,i=32,a=!0;for(;e>0;)e>=r&&(a?(this.W(s[i],t),a=!1):this.J(t,s[i],t),e-=r),i-=1,r*=.5}W(e,t){for(let s=0;s<t.length;s++)t[s]=e[s]}J(e,t,s){this.Y(e,t,this.R);let r=this.Z(this.R);this.X(this.R,s),s[0]=e[0]+t[0]+BigInt(r)}Y(e,t,s){for(let r=0;r<s.length;r++)s[r]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let r=5;r>=0;r--)for(let i=5;i>=0;i--){let a=this.T[r]*this.P[i];s[i+r+1]=s[i+r+1]+(a&n.te)&0xffffffffffffffffn,s[i+r]=s[i+r]+(a>>32n)&0xffffffffffffffffn}for(let r=11;r>=1;r--)s[r-1]=s[r-1]+(s[r]>>32n)&0xffffffffffffffffn,s[r]&=n.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,s){for(let a=0;a<s.length;a++)s[a]=0n;let r=this.P;this.ee(t,r);let i=e.length;for(let a=i-1;a>=0;a--)for(let o=i-1;o>=0;o--){let l=e[a]*r[o];s[o+a+1]=s[o+a+1]+(l&n.te)&0xffffffffffffffffn,s[o+a]=s[o+a]+(l>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)s[a-1]=s[a-1]+(s[a]>>32n)&0xffffffffffffffffn,s[a]&=n.te}U(e){let t=e.length-1;e[0]&=n.te,e[t]*=10n;for(let s=t-1;s>=0;s--)e[s]=10n*e[s]+(e[s+1]>>32n)&0xffffffffffffffffn,e[s+1]&=n.te}k(e){let t=31-n.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&n._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.te,t[2]=e[2]>>32n,t[3]=e[2]&n.te,t[4]=e[3]>>32n,t[5]=e[3]&n.te}ie(e,t){let s=e.length-1,r=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=s+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<r&n.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>r);for(let a=1;a<s;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&n.te|e[a+1]>>r);e[s]=e[s]<<i&n.te}}se(e,t,s){let r=t;e[r]=e[r]+s&0xffffffffffffffffn;for(let i=r+1-1;i>=1&&(e[i]&n._e)!=0n;i--)e[i]&=n.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};var Tt,_a,ff,vu,_u,dl;ht.C=59,ht.p=646456993,ht.m=-646457032,ht.M=0xccccccccccccd00,ht.oe=0x8000000000000000n,ht.H=2147483648,ht.te=0x00000000ffffffffn,ht._e=0xffffffff00000000n,ht.N=Math.log(10)/Math.log(2),ht.B=1/Math.log(2),ht.q=2147483647,ht.S=0xffffffffn,ht.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],ht.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var je=class n{constructor(e,t,s,r){this.negative=e,this.ae=t,this.u=s,this.l=r}exponent(){return this.ae-ht.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===_t(n,Tt,"f",_a)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===_t(n,Tt,"f",_a)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,s;if(this.negative){if(!e.negative)return-1;t=1,s=-1}else{if(e.negative)return 1;t=-1,s=1}return this.ae<e.ae?t:this.ae>e.ae?s:this.u<e.u?t:this.u>e.u?s:this.l<e.l?t:this.l>e.l?s:0}debug(){return(this.negative?"+":"-")+_t(n,Tt,"m",ff).call(n,this.u)+_t(n,Tt,"m",ff).call(n,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.le:n.Ee;if(e===0)return Math.sign(1/e)>0?n.he:n.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let s=t.getBigUint64(0),r=BigInt.asUintN(64,s<<12n),i=2047&Number(s>>52n);if(i===0){let a=ht.re(r);r=a<63?r<<BigInt(a+1):0n,i=-a}return new n(e<0,_t(n,Tt,"m",dl).call(n,i-1023),r,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.le;if(e==="Infinity"||e==="+Infinity")return n.Ee;let t=new Array(e.length).fill(0),s=0,r=0,i=0,a=!1;for(e[s]==="-"?(a=!0,s++):e[s]==="+"&&s++;_t(n,Tt,"m",vu).call(n,e,s);)t[r++]=_t(n,Tt,"m",_u).call(n,e,s++);if(e[s]==="."){let l=++s;for(;_t(n,Tt,"m",vu).call(n,e,s);)t[r++]=_t(n,Tt,"m",_u).call(n,e,s++);i=l-s}if(e[s]==="e"||e[s]==="E"){let l=0;s++;let c=1;e[s]==="-"?(c=-1,s++):e[s]==="+"&&s++;let u=s;for(;_t(n,Tt,"m",vu).call(n,e,s);)if(l=10*l+_t(n,Tt,"m",_u).call(n,e,s++),s-u>9)throw new Error("Exponent too large "+e);if(s===u)throw new Error("Invalid number "+e);i+=l*c}if(r===0||s!==e.length)throw new Error("Invalid number "+e);let o=ht.A(t.slice(0,r),i);return new n(a,o.exponent,o.u,o.l)}};Tt=je,ff=function(e){return e.toString(16).padStart(16,"0")},vu=function(e,t){let s=e.codePointAt(t);return s!==void 0&&s>=48&&s<=57},_u=function(e,t){return e.codePointAt(t)-48},dl=function(e){return e+ht.q},_a={value:Number(ht.S)},je.he=new je(!1,0,0n,0n),je.Te=new je(!0,0,0n,0n),je.NaN=new je(!1,_t(je,Tt,"f",_a),1n<<63n,0n),je.le=new je(!0,_t(je,Tt,"f",_a),0n,0n),je.Ee=new je(!1,_t(je,Tt,"f",_a),0n,0n),new je(!0,_t(je,Tt,"m",dl).call(je,63),0n,0n),new je(!1,_t(je,Tt,"m",dl).call(je,0),0n,0n),new je(!0,_t(je,Tt,"m",dl).call(je,0),0n,0n);var hi=-1;function cc(n){return n==null}function Na(n){return n===0&&1/n==-1/0}function T1(n){return typeof n=="number"&&Number.isInteger(n)&&!Na(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}function by(n){return typeof n=="string"}var Hh="__type__",Uh="__vector__",wi="value",I1="server_timestamp",Dg="__min__",uc="__max__",Qn="__regex__",$a="pattern",Oa="options",yi="__oid__",Nr="__int__",Is="__decimal128__",bs="__request_timestamp__",vl="seconds",_l="increment",Fa="__binary__",As={nullValue:"NULL_VALUE"},oi={mapValue:{fields:{__type__:{stringValue:uc}}}},Ey={mapValue:{fields:{[Hh]:{stringValue:Uh},[wi]:{arrayValue:{}}}}},vg={mapValue:{fields:{[Dg]:{nullValue:"NULL_VALUE"}}}},_g={mapValue:{fields:{[uc]:{nullValue:"NULL_VALUE"}}}},wy={mapValue:{fields:{[yi]:{stringValue:""}}}},yy={mapValue:{fields:{[bs]:{mapValue:{fields:{[vl]:{integerValue:0},[_l]:{integerValue:0}}}}}}},Dy={mapValue:{fields:{[Qn]:{mapValue:{fields:{[$a]:{stringValue:""},[Oa]:{stringValue:""}}}}}}},ge,vn;(vn=ge||(ge={})).Pe="regexValue",vn.Ie="bsonObjectIdValue",vn.Re="int32Value",vn.Ae="decimal128Value",vn.Ve="bsonTimestampValue",vn.de="bsonBinaryValue",vn.fe="minKeyValue",vn.me="maxKeyValue",vn.pe="maxValue",vn.ge="vectorValue",vn.ye="serverTimestampValue",vn.we="regularMapValue";var nw={[Uh]:ge.ge,[uc]:ge.pe,[I1]:ge.ye},vy={[Qn]:ge.Pe,[yi]:ge.Ie,[Nr]:ge.Re,[Is]:ge.Ae,[bs]:ge.Ve,[Fa]:ge.de,[Dg]:ge.fe,[uc]:ge.me},A1=new Set(Object.values(vy)),ln={booleanValue:!0},At={booleanValue:!1};function Ct(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return Be(28295,{value:n});switch(hc(n)){case ge.ye:return 6;case ge.pe:return 9007199254740991;case ge.ge:return 14;case ge.Pe:return 12;case ge.Ie:return 10;case ge.Re:case ge.Ae:return 3;case ge.Ve:return 5;case ge.de:return 8;case ge.fe:return 1;case ge.me:return 16;default:return 15}}function An(n,e,t){if(n===e)return!0;let s=Ct(n);if(s!==Ct(e))return!1;switch(s){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return Ra(n).isEqual(Ra(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=Ts(i.timestampValue),l=Ts(a.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(i,a){return Ay(i,a)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(i,a){return Ye(i.geoPointValue.latitude)===Ye(a.geoPointValue.latitude)&&Ye(i.geoPointValue.longitude)===Ye(a.geoPointValue.longitude)})(n,e);case 3:return(function(i,a,o){if(Sn(i)&&Sn(a))return Ty(i,a)===0;if("integerValue"in i&&"integerValue"in a||mr(i)&&mr(a))return Il(i)===Il(a);let l,c;if("doubleValue"in i&&"doubleValue"in a)l=Ye(i.doubleValue),c=Ye(a.doubleValue);else{if(!o?.be)return!1;l=Ye(i.integerValue??i.doubleValue),c=Ye(a.integerValue??a.doubleValue)}return l===c?!!o?.Se||Na(l)===Na(c):!!(o===void 0||o.xe)&&isNaN(l)&&isNaN(c)})(n,e,t);case 13:return ka(n.arrayValue.values||[],e.arrayValue.values||[],(r,i)=>An(r,i,t));case 14:case 15:return(function(i,a,o){let l=i.mapValue.fields||{},c=a.mapValue.fields||{};if(Ei(l)!==Ei(c))return!1;for(let u in l)if(l.hasOwnProperty(u)&&(c[u]===void 0||!An(l[u],c[u],o)))return!1;return!0})(n,e,t);case 5:return Iy(n,e)===0;case 12:return Sy(n,e)===0;case 10:return ky(n,e)===0;default:return Be(52216,{left:n})}}function Tl(n,e){return(n.values||[]).find(t=>An(t,e))!==void 0}function jt(n,e){if(n===e)return 0;let t=Ct(n),s=Ct(e);if(t!==s)return we(t,s);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return we(n.booleanValue,e.booleanValue);case 3:return Al(n,e);case 4:return rw(n.timestampValue,e.timestampValue);case 6:return rw(Ra(n),Ra(e));case 7:return Dl(n.stringValue,e.stringValue);case 8:return Ay(n,e);case 9:return(function(i,a){let o=i.split("/"),l=a.split("/");for(let c=0;c<o.length&&c<l.length;c++){let u=we(o[c],l[c]);if(u!==0)return u}return we(o.length,l.length)})(n.referenceValue,e.referenceValue);case 11:return(function(i,a){let o=we(Ye(i.latitude),Ye(a.latitude));return o!==0?o:we(Ye(i.longitude),Ye(a.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return iw(n.arrayValue,e.arrayValue);case 14:return(function(i,a){let o=i.fields||{},l=a.fields||{},c=o[wi]?.arrayValue,u=l[wi]?.arrayValue,B=we(c?.values?.length||0,u?.values?.length||0);return B!==0?B:iw(c,u)})(n.mapValue,e.mapValue);case 15:return(function(i,a){if(i===oi.mapValue&&a===oi.mapValue)return 0;if(i===oi.mapValue)return 1;if(a===oi.mapValue)return-1;let o=i.fields||{},l=Object.keys(o),c=a.fields||{},u=Object.keys(c);l.sort(),u.sort();for(let B=0;B<l.length&&B<u.length;++B){let f=Dl(l[B],u[B]);if(f!==0)return f;let m=jt(o[l[B]],c[u[B]]);if(m!==0)return m}return we(l.length,u.length)})(n.mapValue,e.mapValue);case 5:return Iy(n,e);case 12:return Sy(n,e);case 10:return ky(n,e);default:throw Be(23264,{ve:t})}}function Il(n){let e;return e=mr(n)?n.mapValue.fields[Nr].integerValue:n.integerValue||n.doubleValue,Ye(e)}function _y(n){return n.mapValue.fields[Is].stringValue}function Al(n,e){if(Sn(n)||Sn(e))return Ty(n,e);let t=Il(n),s=Il(e);return isNaN(t)?isNaN(s)?0:-1:isNaN(s)?1:we(t,s)}function Ty(n,e){let t=sw(n),s=sw(e);return t.ue()&&s.ue()?0:t.isNaN()?s.isNaN()?0:-1:s.isNaN()?1:t.compareTo(s)}function sw(n){return Sn(n)?je.fromString(_y(n)):je.fromNumber(Il(n))}function rw(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return we(n,e);let t=Ts(n),s=Ts(e),r=we(t.seconds,s.seconds);return r!==0?r:we(t.nanos,s.nanos)}function iw(n,e){let t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){let i=jt(t[r],s[r]);if(i!==void 0&&i!==0)return i}return we(t.length,s.length)}function Iy(n,e){let t=n.mapValue.fields?.[bs].mapValue?.fields?.[vl],s=e.mapValue.fields?.[bs].mapValue?.fields?.[vl],r=n.mapValue.fields?.[bs].mapValue?.fields?.[_l],i=e.mapValue.fields?.[bs].mapValue?.fields?.[_l],a=Al(t,s);return a!==0?a:Al(r,i)}function aw(n){if("bytesValue"in n)return{subtype:0,bytes:Ln(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[Fa],s=t?.bytesValue;if(!s)throw new Error("Received incorrect value for BsonBinaryData");let r=Ln(s).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=r[0],a=r.slice(1);return{subtype:i,bytes:Qe.fromUint8Array(a)}}function Ay(n,e){let t=aw(n),s=aw(e);return t.subtype!==s.subtype?t.subtype<s.subtype?-1:1:t.bytes.compareTo(s.bytes)}function Sy(n,e){let t=n.mapValue.fields,s=t?.[Qn]?.mapValue?.fields?.[$a]?.stringValue??"",r=t?.[Qn]?.mapValue?.fields?.[Oa]?.stringValue??"",i=e.mapValue.fields,a=i?.[Qn]?.mapValue?.fields?.[$a]?.stringValue??"",o=i?.[Qn]?.mapValue?.fields?.[Oa]?.stringValue??"",l=Dl(s,a);return l!==0?l:we(r,o)}function ky(n,e){return Dl(n.mapValue.fields?.[yi]?.stringValue??"",e.mapValue.fields?.[yi]?.stringValue??"")}function Pa(n){return pf(n)}function pf(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let s=Ts(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Ln(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ce.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(let i of t.values||[])r?r=!1:s+=",",s+=pf(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){let s=Object.keys(t.fields||{}).sort(),r="{",i=!0;for(let a of s)i?i=!1:r+=",",r+=`${a}:${pf(t.fields[a])}`;return r+"}"})(n.mapValue):Be(61005,{value:n})}function Fu(n){switch(Ct(n)){case 0:case 2:return 4;case 3:return Sn(n)?16:8;case 4:case 11:return 16;case 6:let e=lc(n);return e?16+Fu(e):16;case 7:return 2*n.stringValue.length;case 8:return"bytesValue"in n?Ln(n.bytesValue).approximateByteSize():ow(n.mapValue);case 9:return n.referenceValue.length;case 13:return(function(s){return(s.values||[]).reduce((r,i)=>r+Fu(i),0)})(n.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return ow(n.mapValue);default:throw Be(13486,{value:n})}}function ow(n){let e=0;return Rr(n.fields,(t,s)=>{e+=t.length+Fu(s)}),e}function Di(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Wn(n){return!!n&&"integerValue"in n}function Yn(n){return!!n&&"doubleValue"in n}function Sn(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return Ei(e)===1&&e[Is]&&!!e[Is].stringValue}function mr(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return Ei(e)===1&&e[Nr]?.integerValue!==void 0}function Ss(n){return Wn(n)||Yn(n)||!!n&&mr(n)||!!n&&Sn(n)}function gr(n){return!!n&&"arrayValue"in n}function Cn(n){return!!n&&"nullValue"in n}function St(n){return!(!Yn(n)||!isNaN(Number(n.doubleValue)))||!(!Sn(n)||_y(n)!=="NaN")}function Bi(n){return!!n&&"mapValue"in n}function hc(n){if(!n.mapValue?.fields)return ge.we;let e=n.mapValue.fields,t=e[Hh]?.stringValue;if(t&&nw[t])return nw[t];if(Ei(e)===1){let s=Object.keys(e);return vy[s[0]]??ge.we}return ge.we}function mf(n){return(n?.mapValue?.fields||{})[Hh]?.stringValue===Uh}function gf(n){return(n?.mapValue?.fields||{})[wi]?.arrayValue}function pl(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Rr(n.mapValue.fields,(t,s)=>e.mapValue.fields[t]=pl(s)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=pl(n.arrayValue.values[t]);return e}return{...n}}function S1(n){if("nullValue"in n)return As;if("booleanValue"in n)return{booleanValue:!1};if("integerValue"in n||"doubleValue"in n)return{doubleValue:NaN};if("timestampValue"in n)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in n)return{stringValue:""};if("bytesValue"in n)return{bytesValue:""};if("referenceValue"in n)return Di(pr.empty(),ce.empty());if("geoPointValue"in n)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in n)return{arrayValue:{}};if(!("mapValue"in n))return Be(35942,{value:n});switch(hc(n)){case ge.ge:return Ey;case ge.Ie:return wy;case ge.Ve:return yy;case ge.de:return{bytesValue:""};case ge.Pe:return Dy;case ge.Re:case ge.Ae:return{doubleValue:NaN};case ge.fe:return vg;case ge.me:return _g;default:return{mapValue:{}}}}function k1(n){if("nullValue"in n)return vg;if("booleanValue"in n)return{doubleValue:NaN};if("integerValue"in n||"doubleValue"in n)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in n)return yy;if("stringValue"in n)return{bytesValue:""};if("bytesValue"in n)return Di(pr.empty(),ce.empty());if("referenceValue"in n)return wy;if("geoPointValue"in n)return Dy;if("arrayValue"in n)return Ey;if(!("mapValue"in n))return Be(61959,{value:n});switch(hc(n)){case ge.ge:return{mapValue:{}};case ge.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case ge.Ve:return{stringValue:""};case ge.de:return Di(pr.empty(),ce.empty());case ge.Pe:return{arrayValue:{}};case ge.Re:case ge.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case ge.fe:return{booleanValue:!1};case ge.me:return oi;default:return _g}}function lw(n,e){let t=jt(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function cw(n,e){let t=jt(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}var It=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Bi(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=pl(t)}setAll(e){let t=gt.emptyPath(),s={},r=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let l=this.getFieldsMap(t);this.applyChanges(l,s,r),s={},r=[],t=o.popLast()}a?s[o.lastSegment()]=pl(a):r.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){let t=this.field(e.popLast());Bi(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return An(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];Bi(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){Rr(t,(r,i)=>e[r]=i);for(let r of s)delete e[r]}clone(){return new n(pl(this.value))}};function xy(n){let e=[];return Rr(n.fields,(t,s)=>{let r=new gt([t]);if(Bi(s)&&!(function(a){return A1.has(hc(a))})(s)){let i=xy(s.mapValue).fields;if(i.length===0)e.push(r);else for(let a of i)e.push(r.child(a))}else e.push(r)}),new gn(e)}function Tg(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Na(e)?"-0":e}}function Ta(n){return{integerValue:""+n}}function Bc(n,e,t){return T1(e)?Ta(e):Tg(n,e)}var La=class{constructor(){this._=void 0}};function x1(n,e,t){return n instanceof Cr?(function(r,i){let a={fields:{[py]:{stringValue:fy},[gy]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&Gh(i)&&(i=lc(i)),i&&(a.fields[my]=i),{mapValue:a}})(t,e):n instanceof ks?Ny(n,e):n instanceof xs?$y(n,e):n instanceof Rs?(function(r,i){let a=Ry(r,i),o=uw(a)+uw(r.De);return Sn(a)||Sn(r.De)?{mapValue:{fields:{[Is]:{stringValue:o.toString()}}}}:mr(a)?Yn(r.De)?{doubleValue:o}:Wn(r.De)?{integerValue:o.toString()}:{mapValue:{fields:{[Nr]:Ta(o)}}}:Wn(a)&&(Wn(r.De)||mr(r.De))?Ta(o):Tg(r.serializer,o)})(n,e):n instanceof vi?(function(r,i){return!Ss(i)||St(r.De)?r.De:St(i)?i:Al(r.De,i)<0?r.De:i})(n,e):n instanceof _i?(function(r,i){return!Ss(i)||St(r.De)?r.De:St(i)?i:Al(r.De,i)>0?r.De:i})(n,e):void 0}function R1(n,e,t){return n instanceof ks?Ny(n,e):n instanceof xs?$y(n,e):t}function Ry(n,e){return n instanceof Rs?Ss(e)?e:{integerValue:0}:null}var Cr=class extends La{},ks=class extends La{constructor(e){super(),this.elements=e}};function Ny(n,e){let t=Oy(e);for(let s of n.elements)t.some(r=>An(r,s))||t.push(s);return{arrayValue:{values:t}}}var xs=class extends La{constructor(e){super(),this.elements=e}};function $y(n,e){let t=Oy(e);for(let s of n.elements)t=t.filter(r=>!An(r,s));return{arrayValue:{values:t}}}var Sl=class extends La{constructor(e,t){super(),this.serializer=e,this.De=t}},Rs=class extends Sl{},vi=class extends Sl{},_i=class extends Sl{};function uw(n){return Wn(n)?Ye(n.integerValue):Yn(n)?Ye(n.doubleValue):mr(n)?Ye(n.mapValue.fields[Nr].integerValue):Sn(n)?parseFloat(n.mapValue.fields[Is].stringValue):0}function Oy(n){return gr(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var Ti=class{constructor(e,t){this.field=e,this.transform=t}};function N1(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof ks&&r instanceof ks||s instanceof xs&&r instanceof xs?ka(s.elements,r.elements,An):s instanceof Rs&&r instanceof Rs||s instanceof vi&&r instanceof vi||s instanceof _i&&r instanceof _i?An(s.De,r.De):s instanceof Cr&&r instanceof Cr})(n.transform,e.transform)}var Cf=class{constructor(e,t){this.version=e,this.transformResults=t}},ot=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Tu(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Ma=class{};function Fy(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Ns(n.key,ot.none()):new br(n.key,n.data,ot.none());{let t=n.data,s=It.empty(),r=new Ue(gt.comparator);for(let i of e.fields)if(!r.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?s.delete(i):s.set(i,a),r=r.add(i)}return new Gn(n.key,s,new gn(r.toArray()),ot.none())}}function $1(n,e,t){n instanceof br?(function(r,i,a){let o=r.value.clone(),l=Bw(r.fieldTransforms,i,a.transformResults);o.setAll(l),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(n,e,t):n instanceof Gn?(function(r,i,a){if(!Tu(r.precondition,i))return void i.convertToUnknownDocument(a.version);let o=Bw(r.fieldTransforms,i,a.transformResults),l=i.data;l.setAll(Py(r)),l.setAll(o),i.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(r,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ml(n,e,t,s){return n instanceof br?(function(i,a,o,l){if(!Tu(i.precondition,a))return o;let c=i.value.clone(),u=dw(i.fieldTransforms,l,a);return c.setAll(u),a.convertToFoundDocument(a.version,c).setHasLocalMutations(),null})(n,e,t,s):n instanceof Gn?(function(i,a,o,l){if(!Tu(i.precondition,a))return o;let c=dw(i.fieldTransforms,l,a),u=a.data;return u.setAll(Py(i)),u.setAll(c),a.convertToFoundDocument(a.version,u).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(B=>B.field))})(n,e,t,s):(function(i,a,o){return Tu(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(n,e,t)}function O1(n,e){let t=null;for(let s of n.fieldTransforms){let r=e.data.field(s.field),i=Ry(s.transform,r||null);i!=null&&(t===null&&(t=It.empty()),t.set(s.field,i))}return t||null}function hw(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&ka(s,r,(i,a)=>N1(i,a))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var br=class extends Ma{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},Gn=class extends Ma{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function Py(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let s=n.data.field(t);e.set(t,s)}}),e}function Bw(n,e,t){let s=new Map;te(n.length===t.length,32656,{Ce:t.length,Fe:n.length});for(let r=0;r<t.length;r++){let i=n[r],a=i.transform,o=e.data.field(i.field);s.set(i.field,R1(a,o,t[r]))}return s}function dw(n,e,t){let s=new Map;for(let r of n){let i=r.transform,a=t.data.field(r.field);s.set(r.field,x1(i,a,e))}return s}var Ns=class extends Ma{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},kl=class extends Ma{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var $s=class{constructor(e,t){this.position=e,this.inclusive=t}};function fw(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){let i=e[r],a=n.position[r];if(i.field.isKeyField()?s=ce.comparator(ce.fromName(a.referenceValue),t.key):s=jt(a,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function pw(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!An(n.position[t],e.position[t]))return!1;return!0}var Pu=class{},Se=class n extends Pu{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new wf(e,t,s):t==="array-contains"?new vf(e,s):t==="in"?new Lu(e,s):t==="not-in"?new _f(e,s):t==="array-contains-any"?new Tf(e,s):new n(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new yf(e,s):new Df(e,s)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(jt(t,this.value)):t!==null&&Ct(this.value)===Ct(t)&&this.matchesComparison(jt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Be(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ge=class n extends Pu{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new n(e,t)}matches(e){return Va(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function Va(n){return n.op==="and"}function bf(n){return n.op==="or"}function Ig(n){return Ly(n)&&Va(n)}function Ly(n){for(let e of n.filters)if(e instanceof Ge)return!1;return!0}function Ef(n){if(n instanceof Se)return n.field.canonicalString()+n.op.toString()+Pa(n.value);if(Ig(n))return n.filters.map(e=>Ef(e)).join(",");{let e=n.filters.map(t=>Ef(t)).join(",");return`${n.op}(${e})`}}function My(n,e){return n instanceof Se?(function(s,r){return r instanceof Se&&s.op===r.op&&s.field.isEqual(r.field)&&An(s.value,r.value)})(n,e):n instanceof Ge?(function(s,r){return r instanceof Ge&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce((i,a,o)=>i&&My(a,r.filters[o]),!0):!1})(n,e):void Be(19439)}function Vy(n,e){let t=n.filters.concat(e);return Ge.create(t,n.op)}function Gy(n){return n instanceof Se?(function(t){return`${t.field.canonicalString()} ${t.op} ${Pa(t.value)}`})(n):n instanceof Ge?(function(t){return t.op.toString()+" {"+t.getFilters().map(Gy).join(" ,")+"}"})(n):"Filter"}var wf=class extends Se{constructor(e,t,s){super(e,t,s),this.key=ce.fromName(s.referenceValue)}matches(e){let t=ce.comparator(e.key,this.key);return this.matchesComparison(t)}},yf=class extends Se{constructor(e,t){super(e,"in",t),this.keys=Hy("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Df=class extends Se{constructor(e,t){super(e,"not-in",t),this.keys=Hy("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function Hy(n,e){return(e.arrayValue?.values||[]).map(t=>ce.fromName(t.referenceValue))}var vf=class extends Se{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return gr(t)&&Tl(t.arrayValue,this.value)}},Lu=class extends Se{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Tl(this.value.arrayValue,t)}},_f=class extends Se{constructor(e,t){super(e,"not-in",t)}matches(e){if(Tl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Tl(this.value.arrayValue,t)}},Tf=class extends Se{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!gr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(s=>Tl(this.value.arrayValue,s))}};var Er=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function F1(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var me=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Je(0,0))}static max(){return new n(new Je(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var wt=class n{constructor(e,t,s,r,i,a,o){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new n(e,0,me.min(),me.min(),me.min(),It.empty(),0)}static newFoundDocument(e,t,s,r){return new n(e,1,t,me.min(),s,r,0)}static newNoDocument(e,t){return new n(e,2,t,me.min(),me.min(),It.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,me.min(),me.min(),It.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(me.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=It.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=It.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=me.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var xl=-1,Ii=class{constructor(e,t,s,r){this.indexId=e,this.collectionGroup=t,this.fields=s,this.indexState=r}};function If(n){return n.fields.find(e=>e.kind===2)}function ti(n){return n.fields.filter(e=>e.kind!==2)}Ii.UNKNOWN_ID=-1;var di=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Ga=class n{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new n(0,kn.min())}};function P1(n,e){let t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=me.fromTimestamp(s===1e9?new Je(t+1,0):new Je(t,s));return new kn(r,ce.empty(),e)}function Uy(n){return new kn(n.readTime,n.key,xl)}var kn=class n{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new n(me.min(),ce.empty(),xl)}static max(){return new n(me.max(),ce.empty(),xl)}};function Ag(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ce.comparator(n.documentKey,e.documentKey),t!==0?t:we(n.largestBatchId,e.largestBatchId))}var Af=class{constructor(e,t=null,s=[],r=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function Sf(n,e=null,t=[],s=[],r=null,i=null,a=null){return new Af(n,e,t,s,r,i,a)}function Mu(n){let e=De(n);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(s=>Ef(s)).join(","),t+="|ob:",t+=e.orderBy.map(s=>(function(i){return i.field.canonicalString()+i.dir})(s)).join(","),cc(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(s=>Pa(s)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(s=>Pa(s)).join(",")),e.Me=t}return e.Me}function Sg(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!F1(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!My(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!pw(n.startAt,e.startAt)&&pw(n.endAt,e.endAt)}function hr(n){return!!n.isCorePipeline}function kg(n){return!!n.path&&ce.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function Vu(n,e){return n.filters.filter(t=>t instanceof Se&&t.field.isEqual(e))}function mw(n,e,t){let s=As,r=!0;for(let i of Vu(n,e)){let a=As,o=!0;switch(i.op){case"<":case"<=":a=S1(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=vg}lw({value:s,inclusive:r},{value:a,inclusive:o})<0&&(s=a,r=o)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){let a=t.position[i];lw({value:s,inclusive:r},{value:a,inclusive:t.inclusive})<0&&(s=a,r=t.inclusive);break}}return{value:s,inclusive:r}}function gw(n,e,t){let s=oi,r=!0;for(let i of Vu(n,e)){let a=oi,o=!0;switch(i.op){case">=":case">":a=k1(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=_g}cw({value:s,inclusive:r},{value:a,inclusive:o})>0&&(s=a,r=o)}if(t!==null){for(let i=0;i<n.orderBy.length;++i)if(n.orderBy[i].field.isEqual(e)){let a=t.position[i];cw({value:s,inclusive:r},{value:a,inclusive:t.inclusive})>0&&(s=a,r=t.inclusive);break}}return{value:s,inclusive:r}}var wr=class{constructor(e,t=null,s=[],r=[],i=null,a="F",o=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=l,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function L1(n,e,t,s,r,i,a,o){return new wr(n,e,t,s,r,i,a,o)}function oo(n){return new wr(n)}function Cw(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function M1(n){return ce.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function xg(n){return n.collectionGroup!==null}function Ia(n){let e=De(n);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Ue(gt.comparator);return a.filters.forEach(l=>{l.getFlattenedFilters().forEach(c=>{c.isInequality()&&(o=o.add(c.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Er(i,s))}),t.has(gt.keyField().canonicalString())||e.Ne.push(new Er(gt.keyField(),s))}return e.Ne}function Tn(n){let e=De(n);return e.Be||(e.Be=V1(e,Ia(n))),e.Be}function V1(n,e){if(n.limitType==="F")return Sf(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(r=>{let i=r.dir==="desc"?"asc":"desc";return new Er(r.field,i)});let t=n.endAt?new $s(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new $s(n.startAt.position,n.startAt.inclusive):null;return Sf(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function jh(n,e){let t=n.filters.concat([e]);return new wr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function jy(n,e){let t=n.explicitOrderBy.concat([e]);return new wr(n.path,n.collectionGroup,t,n.filters.slice(),n.limit,n.limitType,n.startAt,n.endAt)}function Rl(n,e,t){return new wr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function G1(n,e){return Sg(Tn(n),Tn(e))&&n.limitType===e.limitType}function gl(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map(r=>Gy(r)).join(", ")}]`),cc(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map(r=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(r)).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map(r=>Pa(r)).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map(r=>Pa(r)).join(",")),`Target(${s})`})(Tn(n))}; limitType=${n.limitType})`}function zh(n,e){return e.isFoundDocument()&&(function(s,r){let i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):ce.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(let i of Ia(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(let i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(a,o,l){let c=fw(a,o,l);return a.inclusive?c<=0:c<0})(s.startAt,Ia(s),r)||s.endAt&&!(function(a,o,l){let c=fw(a,o,l);return a.inclusive?c>=0:c>0})(s.endAt,Ia(s),r))})(n,e)}function Rg(n){return(e,t)=>{let s=!1;for(let r of Ia(n)){let i=H1(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function H1(n,e,t){let s=n.field.isKeyField()?ce.comparator(e.key,t.key):(function(i,a,o){let l=a.data.field(i),c=o.data.field(i);return l!==null&&c!==null?jt(l,c):Be(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return Be(19790,{direction:n.dir})}}var kf=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var ft,Ne;function zy(n){switch(n){case z.OK:return Be(64938);case z.CANCELLED:case z.UNKNOWN:case z.DEADLINE_EXCEEDED:case z.RESOURCE_EXHAUSTED:case z.INTERNAL:case z.UNAVAILABLE:case z.UNAUTHENTICATED:return!1;case z.INVALID_ARGUMENT:case z.NOT_FOUND:case z.ALREADY_EXISTS:case z.PERMISSION_DENIED:case z.FAILED_PRECONDITION:case z.ABORTED:case z.OUT_OF_RANGE:case z.UNIMPLEMENTED:case z.DATA_LOSS:return!0;default:return Be(15467,{code:n})}}function qy(n){if(n===void 0)return Xt("GRPC error has no .code"),z.UNKNOWN;switch(n){case ft.OK:return z.OK;case ft.CANCELLED:return z.CANCELLED;case ft.UNKNOWN:return z.UNKNOWN;case ft.DEADLINE_EXCEEDED:return z.DEADLINE_EXCEEDED;case ft.RESOURCE_EXHAUSTED:return z.RESOURCE_EXHAUSTED;case ft.INTERNAL:return z.INTERNAL;case ft.UNAVAILABLE:return z.UNAVAILABLE;case ft.UNAUTHENTICATED:return z.UNAUTHENTICATED;case ft.INVALID_ARGUMENT:return z.INVALID_ARGUMENT;case ft.NOT_FOUND:return z.NOT_FOUND;case ft.ALREADY_EXISTS:return z.ALREADY_EXISTS;case ft.PERMISSION_DENIED:return z.PERMISSION_DENIED;case ft.FAILED_PRECONDITION:return z.FAILED_PRECONDITION;case ft.ABORTED:return z.ABORTED;case ft.OUT_OF_RANGE:return z.OUT_OF_RANGE;case ft.UNIMPLEMENTED:return z.UNIMPLEMENTED;case ft.DATA_LOSS:return z.DATA_LOSS;default:return Be(39323,{code:n})}}(Ne=ft||(ft={}))[Ne.OK=0]="OK",Ne[Ne.CANCELLED=1]="CANCELLED",Ne[Ne.UNKNOWN=2]="UNKNOWN",Ne[Ne.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ne[Ne.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ne[Ne.NOT_FOUND=5]="NOT_FOUND",Ne[Ne.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ne[Ne.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ne[Ne.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ne[Ne.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ne[Ne.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ne[Ne.ABORTED=10]="ABORTED",Ne[Ne.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ne[Ne.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ne[Ne.INTERNAL=13]="INTERNAL",Ne[Ne.UNAVAILABLE=14]="UNAVAILABLE",Ne[Ne.DATA_LOSS=15]="DATA_LOSS";var Hn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(let[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){Rr(this.inner,(t,s)=>{for(let[r,i]of s)e(r,i)})}isEmpty(){return uy(this.inner)}size(){return this.innerSize}};var U1=new et(ce.comparator);function Et(){return U1}var Ky=new et(ce.comparator);function Ea(...n){let e=Ky;for(let t of n)e=e.insert(t.key,t);return e}function Jy(n){let e=Ky;return n.forEach((t,s)=>e=e.insert(t,s.overlayedDocument)),e}function _n(){return Cl()}function Qy(){return Cl()}function Cl(){return new Hn(n=>n.toString(),(n,e)=>n.isEqual(e))}var j1=new et(ce.comparator),z1=new Ue(ce.comparator);function _e(...n){let e=z1;for(let t of n)e=e.add(t);return e}var q1=new Ue(we);function K1(){return q1}var J1=null;function Q1(){return new TextEncoder}var W1=new ps([4294967295,4294967295],0);function bw(n){let e=Q1().encode(n),t=new Vd;return t.update(e),new Uint8Array(t.digest())}function Ew(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new ps([t,s],0),new ps([r,i],0)]}var xf=class n{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new li(`Invalid padding: ${t}`);if(s<0)throw new li(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new li(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new li(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=ps.fromNumber(this.$e)}ke(e,t,s){let r=e.add(t.multiply(ps.fromNumber(s)));return r.compare(W1)===1&&(r=new ps([r.getBits(0),r.getBits(1)],0)),r.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=bw(e),[s,r]=Ew(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(s,r,i);if(!this.Qe(a))return!1}return!0}static create(e,t,s){let r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new n(i,r,t);return s.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=bw(e),[s,r]=Ew(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(s,r,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}},li=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Nl=class n{constructor(e,t,s,r,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,s){let r=new Map;return r.set(e,$l.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new n(me.min(),r,new et(we),Et(),Et(),_e())}},$l=class n{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new n(s,t,_e(),_e(),_e())}};var Aa=class{constructor(e,t,s,r){this.Ke=e,this.removedTargetIds=t,this.key=s,this.We=r}},Gu=class{constructor(e,t){this.targetId=e,this.Ge=t}},Hu=class{constructor(e,t,s=Qe.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}},Uu=class{constructor(e){this.targetId=e,this.je=0,this.ze=ww(),this.He=Qe.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=_e(),t=_e(),s=_e();return this.ze.forEach((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:Be(38017,{changeType:i})}}),new $l(this.He,this.Je,e,t,s)}nt(){this.Ye=!1,this.ze=ww()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,te(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},ll="WatchChangeAggregator",Rf=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=Et(),this.Et=gu(),this.ht=Et(),this.Tt=gu(),this.Pt=new et(we)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let s=this.ct.get(t);if(s)switch(e.state){case 0:this.dt(t)&&s.et(e.resumeToken);break;case 1:s._t(),s.Ze||s.nt(),s.et(e.resumeToken);break;case 2:s._t(),s.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(s.ot(),s.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),s.et(e.resumeToken));break;default:Be(56790,{state:e.state})}else Z(ll,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((s,r)=>{this.dt(r)&&t(r)})}gt(e){return hr(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:kg(e)}yt(e){let t=e.targetId,s=e.Ge.count,r=this.wt(t);if(r){let i=r.target;if(this.gt(i))if(s===0){let a=new ce(hr(i)?Ae.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,wt.newNoDocument(a,me.min()))}else te(s===1,20013,"Single document existence filter with count: "+s);else{let a=this.bt(t);if(a!==s){let o=this.St(e),l=o?this.xt(o,e,a):1;if(l!==0){this.ft(t);let c=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,c)}J1?.o((function(u,B,f,m,g){let w={localCacheCount:u,existenceFilterCount:B.count,databaseId:f.database,projectId:f.projectId},y=B.unchangedNames;return y&&(w.bloomFilter={applied:g===0,hashCount:y?.hashCount??0,bitmapLength:y?.bits?.bitmap?.length??0,padding:y?.bits?.padding??0,mightContain:x=>m?.mightContain(x)??!1}),w})(a,e.Ge,this.ut.vt(),o,l))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t,a,o;try{a=Ln(s).toUint8Array()}catch(l){if(l instanceof $u)return Vn("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{o=new xf(a,r,i)}catch(l){return Vn(l instanceof li?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return o.$e===0?null:o}xt(e,t,s){return t.Ge.count===s-this.Dt(e,t.targetId)?0:2}Dt(e,t){let s=this.ut.getRemoteKeysForTarget(t),r=0;return s.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),r++)}),r}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let l=hr(o.target)?Ae.fromString(o.target.getPipelineDocuments()[0]):o.target.path,c=new ce(l);this.Ft(c).has(a)||this.Ot(a,c)||this.At(a,c,wt.newNoDocument(c,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let s=_e();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(l=>{let c=this.wt(l);return!c||c.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(s=s.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let r=new Nl(e,t,this.Pt,this.lt,this.ht,s);return this.lt=Et(),this.Et=gu(),this.ht=Et(),this.Tt=gu(),this.Pt=new et(we),r}Rt(e,t){let s=this.ct.get(e);if(!s||!this.dt(e))return void Z(ll,`addDocumentToTarget received document for unknown inactive target (${e})`);let r=this.Ot(e,t.key)?2:0;s.rt(t.key,r),hr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,s){let r=this.ct.get(e);r&&this.dt(e)?(this.Ot(e,t)?r.rt(t,1):r.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),s&&(hr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,s):this.lt=this.lt.insert(t,s))):Z(ll,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let s=t.tt();return this.ut.getRemoteKeysForTarget(e).size+s.addedDocuments.size-s.removedDocuments.size}st(e){let t=this.ct.get(e);t||(Z(ll,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new Uu(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Ue(we),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Ue(we),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||Z(ll,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new Uu(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function gu(){return new et(ce.comparator)}function ww(){return new et(ce.comparator)}var Y1={asc:"ASCENDING",desc:"DESCENDING"},X1={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Z1={and:"AND",or:"OR"},Nf=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function $f(n,e){return n.useProto3Json||cc(e)?e:{value:e}}function fi(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Ng(n){let e=Ts(n);return new Je(e.seconds,e.nanos)}function Of(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Iu(n,e){return fi(n,e.toTimestamp())}function kt(n){return te(!!n,49232),me.fromTimestamp(Ng(n))}function $g(n,e){return Ff(n,e).canonicalString()}function Ff(n,e){let t=(function(r){return new Ae(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Wy(n){let e=Ae.fromString(n);return te(aD(e),10190,{key:e.toString()}),e}function Ha(n,e){return $g(n.databaseId,e.path)}function ws(n,e){let t=Wy(e);if(t.get(1)!==n.databaseId.projectId)throw new Y(z.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new Y(z.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ce(Zy(t))}function Yy(n,e){return $g(n.databaseId,e)}function Xy(n){let e=Wy(n);return e.length===4?Ae.emptyPath():Zy(e)}function Pf(n){return new Ae(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Zy(n){return te(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function yw(n,e,t){return{name:Ha(n,e),fields:t.value.mapValue.fields}}function eS(n,e,t){let s=ws(n,e.name),r=kt(e.updateTime),i=e.createTime?kt(e.createTime):me.min(),a=new It({mapValue:{fields:e.fields}}),o=wt.newFoundDocument(s,r,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function tS(n,e){return"found"in e?(function(s,r){te(!!r.found,43571),r.found.name,r.found.updateTime;let i=ws(s,r.found.name),a=kt(r.found.updateTime),o=r.found.createTime?kt(r.found.createTime):me.min(),l=new It({mapValue:{fields:r.found.fields}});return wt.newFoundDocument(i,a,o,l)})(n,e):"missing"in e?(function(s,r){te(!!r.missing,3894),te(!!r.readTime,22933);let i=ws(s,r.missing),a=kt(r.readTime);return wt.newNoDocument(i,a)})(n,e):Be(7234,{result:e})}function nS(n,e){let t;if("targetChange"in e){e.targetChange;let s=(function(c){return c==="NO_CHANGE"?0:c==="ADD"?1:c==="REMOVE"?2:c==="CURRENT"?3:c==="RESET"?4:Be(39313,{state:c})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(c,u){return c.useProto3Json?(te(u===void 0||typeof u=="string",58123),Qe.fromBase64String(u||"")):(te(u===void 0||u instanceof Buffer||u instanceof Uint8Array,16193),Qe.fromUint8Array(u||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(c){let u=c.code===void 0?z.UNKNOWN:qy(c.code);return new Y(u,c.message||"")})(a);t=new Hu(s,r,i,o||null)}else if("documentChange"in e){e.documentChange;let s=e.documentChange;s.document,s.document.name,s.document.updateTime;let r=ws(n,s.document.name),i=kt(s.document.updateTime),a=s.document.createTime?kt(s.document.createTime):me.min(),o=new It({mapValue:{fields:s.document.fields}}),l=wt.newFoundDocument(r,i,a,o),c=s.targetIds||[],u=s.removedTargetIds||[];t=new Aa(c,u,l.key,l)}else if("documentDelete"in e){e.documentDelete;let s=e.documentDelete;s.document;let r=ws(n,s.document),i=s.readTime?kt(s.readTime):me.min(),a=wt.newNoDocument(r,i),o=s.removedTargetIds||[];t=new Aa([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let s=e.documentRemove;s.document;let r=ws(n,s.document),i=s.removedTargetIds||[];t=new Aa([],i,r,null)}else{if(!("filter"in e))return Be(11601,{Bt:e});{e.filter;let s=e.filter;s.targetId;let{count:r=0,unchangedNames:i}=s,a=new kf(r,i),o=s.targetId;t=new Gu(o,a)}}return t}function Ol(n,e){let t;if(e instanceof br)t={update:yw(n,e.key,e.value)};else if(e instanceof Ns)t={delete:Ha(n,e.key)};else if(e instanceof Gn)t={update:yw(n,e.key,e.data),updateMask:lS(e.fieldMask)};else{if(!(e instanceof kl))return Be(16599,{Lt:e.type});t={verify:Ha(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(s=>(function(i,a){let o=a.transform;if(o instanceof Cr)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof ks)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof xs)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Rs)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof vi)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof _i)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw Be(20930,{transform:a.transform})})(0,s))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:Iu(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Be(27497)})(n,e.precondition)),t}function Lf(n,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?ot.updateTime(kt(i.updateTime)):i.exists!==void 0?ot.exists(i.exists):ot.none()})(e.currentDocument):ot.none(),s=e.updateTransforms?e.updateTransforms.map(r=>(function(a,o){let l=null;if("setToServerValue"in o)te(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),l=new Cr;else if("appendMissingElements"in o){let u=o.appendMissingElements.values||[];l=new ks(u)}else if("removeAllFromArray"in o){let u=o.removeAllFromArray.values||[];l=new xs(u)}else"increment"in o?l=new Rs(a,o.increment):"minimum"in o?l=new vi(a,o.minimum):"maximum"in o?l=new _i(a,o.maximum):Be(16584,{proto:o});let c=gt.fromServerFormat(o.fieldPath);return new Ti(c,l)})(n,r)):[];if(e.update){e.update.name;let r=ws(n,e.update.name),i=new It({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(l){let c=l.fieldPaths||[];return new gn(c.map(u=>gt.fromServerFormat(u)))})(e.updateMask);return new Gn(r,i,a,t,s)}return new br(r,i,t,s)}if(e.delete){let r=ws(n,e.delete);return new Ns(r,t)}if(e.verify){let r=ws(n,e.verify);return new kl(r,t)}return Be(1463,{proto:e})}function sS(n,e){return n&&n.length>0?(te(e!==void 0,14353),n.map(t=>(function(r,i){let a=r.updateTime?kt(r.updateTime):kt(i);return a.isEqual(me.min())&&(a=kt(i)),new Cf(a,r.transformResults||[])})(t,e))):[]}function eD(n,e){return{documents:[Yy(n,e.path)]}}function tD(n,e){let t={structuredQuery:{}},s=e.path,r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=Yy(n,r);let i=(function(c){if(c.length!==0)return iD(Ge.create(c,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(c){if(c.length!==0)return c.map(u=>(function(f){return{field:wa(f.field),direction:iS(f.dir)}})(u))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=$f(n,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(c){return{before:c.inclusive,values:c.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(c){return{before:!c.inclusive,values:c.position}})(e.endAt)),{$t:t,parent:r}}function nD(n){let e=Xy(n.parent),t=n.structuredQuery,s=t.from?t.from.length:0,r=null;if(s>0){te(s===1,65062);let u=t.from[0];u.allDescendants?r=u.collectionId:e=e.child(u.collectionId)}let i=[];t.where&&(i=(function(B){let f=rD(B);return f instanceof Ge&&Ig(f)?f.getFilters():[f]})(t.where));let a=[];t.orderBy&&(a=(function(B){return B.map(f=>(function(g){return new Er(ya(g.field),(function(y){switch(y){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(f))})(t.orderBy));let o=null;t.limit&&(o=(function(B){let f;return f=typeof B=="object"?B.value:B,cc(f)?null:f})(t.limit));let l=null;t.startAt&&(l=(function(B){let f=!!B.before,m=B.values||[];return new $s(m,f)})(t.startAt));let c=null;return t.endAt&&(c=(function(B){let f=!B.before,m=B.values||[];return new $s(m,f)})(t.endAt)),L1(e,r,a,i,o,"F",l,c)}function rS(n,e){let t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Be(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function sD(n,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(n))}}}}function rD(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let s=ya(t.unaryFilter.field);return Se.create(s,"==",{doubleValue:NaN});case"IS_NULL":let r=ya(t.unaryFilter.field);return Se.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=ya(t.unaryFilter.field);return Se.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=ya(t.unaryFilter.field);return Se.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Be(61313);default:return Be(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Se.create(ya(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Be(58110);default:return Be(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ge.create(t.compositeFilter.filters.map(s=>rD(s)),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return Be(1026)}})(t.compositeFilter.op))})(n):Be(30097,{filter:n})}function iS(n){return Y1[n]}function aS(n){return X1[n]}function oS(n){return Z1[n]}function wa(n){return{fieldPath:n.canonicalString()}}function ya(n){return gt.fromServerFormat(n.fieldPath)}function iD(n){return n instanceof Se?(function(t){if(t.op==="=="){if(St(t.value))return{unaryFilter:{field:wa(t.field),op:"IS_NAN"}};if(Cn(t.value))return{unaryFilter:{field:wa(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(St(t.value))return{unaryFilter:{field:wa(t.field),op:"IS_NOT_NAN"}};if(Cn(t.value))return{unaryFilter:{field:wa(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:wa(t.field),op:aS(t.op),value:t.value}}})(n):n instanceof Ge?(function(t){let s=t.getFilters().map(r=>iD(r));return s.length===1?s[0]:{compositeFilter:{op:oS(t.op),filters:s}}})(n):Be(54877,{filter:n})}function lS(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function aD(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function oD(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function Fl(n,e){let t={fields:{}};return e.forEach((s,r)=>{if(typeof r!="string")throw new Error(`Cannot encode map with non-string key: ${r}`);t.fields[r]=s._toProto(n)}),{mapValue:t}}function ju(n){return{stringValue:n}}function qh(n){return new Nf(n,!0)}var Ua=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var ja=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};var Mn=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new Y(z.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(Qe.fromBase64String(e),t)}catch(s){throw new Y(z.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+s)}}static fromUint8Array(e,t=0){return new n(Qe.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(oc(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};Mn._jsonSchemaVersion="firestore/bytes/1.0",Mn._jsonSchema={type:Bt("string",Mn._jsonSchemaVersion),bytes:Bt("string"),subtype:{...Bt("number"),optional:!0}};var za=class{constructor(e){this.stringValue=e,this.value=je.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};var Os=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Y(z.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new gt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function lD(){return new Os(xa)}var es=class{constructor(e){this._methodName=e}};var ys=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Y(z.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Y(z.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return we(this._lat,e._lat)||we(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(oc(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};ys._jsonSchemaVersion="firestore/geoPoint/1.0",ys._jsonSchema={type:Bt("string",ys._jsonSchemaVersion),latitude:Bt("number"),longitude:Bt("number")};var qa=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};var Ai=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};Ai.MAX_KEY_VALUE_INSTANCE=null;var Si=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};Si.MIN_KEY_VALUE_INSTANCE=null;var Nt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Nt.UNAUTHENTICATED=new Nt(null),Nt.GOOGLE_CREDENTIALS=new Nt("google-credentials-uid"),Nt.FIRST_PARTY=new Nt("first-party-uid"),Nt.MOCK_USER=new Nt("mock-user");var In=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var Mf=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},zu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Nt.UNAUTHENTICATED))}shutdown(){}};var qu=class{constructor(e){this.Qt=e,this.currentUser=Nt.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){te(this.Kt===void 0,42304);let s=this.qt,r=l=>this.qt!==s?(s=this.qt,t(l)):Promise.resolve(),i=new In;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new In,e.enqueueRetryable(()=>r(this.currentUser))};let a=()=>{let l=i;e.enqueueRetryable(async()=>{await l.promise,await r(this.currentUser)})},o=l=>{Z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(l=>o(l)),setTimeout(()=>{if(!this.auth){let l=this.Qt.getImmediate({optional:!0});l?o(l):(Z("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new In)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(s=>this.qt!==e?(Z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(te(typeof s.accessToken=="string",31837,{Gt:s}),new Mf(s.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return te(e===null||typeof e=="string",2055,{jt:e}),new Nt(e)}},Vf=class{constructor(e,t,s){this.zt=e,this.Ht=t,this.Jt=s,this.type="FirstParty",this.user=Nt.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},Gf=class{constructor(e,t,s){this.zt=e,this.Ht=t,this.Jt=s}getToken(){return Promise.resolve(new Vf(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Nt.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Ku=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ju=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,t0(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){te(this.Kt===void 0,3512);let s=i=>{if(i.error!=null)return Z("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,Z("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>s(i))};let r=i=>{Z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>r(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?r(i):Z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Ku(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(te(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new Ku(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function cD(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Hf=class{nn(e){}shutdown(){}};var Dw="ConnectivityMonitor",Qu=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){Z(Dw,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){Z(Dw,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Cu=null;function Uf(){return Cu===null?Cu=(function(){return 268435456+Math.round(2147483648*Math.random())})():Cu++,"0x"+Cu.toString(16)}var rf="RestConnection",cS={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},jf=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${s}/databases/${r}`,this.In=this.databaseId.database===Ou?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Rn(e,t,s,r,i){let a=Uf(),o=this.An(e,t.toUriEncodedString());Z(rf,`Sending RPC '${e}' ${a}:`,o,s);let l={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(l,r,i);let{host:c}=new URL(o),u=_d(c);return this.dn(e,o,l,s,u).then(B=>(Z(rf,`Received RPC '${e}' ${a}: `,B),B),B=>{throw Vn(rf,`RPC '${e}' ${a} failed with error: `,B,"url: ",o,"request:",s),B})}fn(e,t,s,r,i,a){return this.Rn(e,t,s,r,i)}Vn(e,t,s){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ao})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((r,i)=>e[i]=r),s&&s.headers.forEach((r,i)=>e[i]=r),this.databaseInfo._customHeaders)for(let r of Object.keys(this.databaseInfo._customHeaders))e[r]=this.databaseInfo._customHeaders[r]}An(e,t){let s=cS[e],r=`${this.Tn}/v1/${t}:${s}`;return this.databaseInfo.apiKey&&(r=`${r}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),r}terminate(){}};var zf=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};var Ht="WebChannelConnection",cl=(n,e,t)=>{n.listen(e,s=>{try{t(s)}catch(r){setTimeout(()=>{throw r},0)}})},Wu=class n extends jf{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!n.Bn){let e=jd();cl(e,Ud.STAT_EVENT,t=>{t.stat===au.PROXY?Z(Ht,"STAT_EVENT: detected buffering proxy"):t.stat===au.NOPROXY&&Z(Ht,"STAT_EVENT: detected no buffering proxy")}),n.Bn=!0}}dn(e,t,s,r,i){let a=Uf();return new Promise((o,l)=>{let c=new Gd;c.setWithCredentials(!0),c.listenOnce(Hd.COMPLETE,()=>{try{switch(c.getLastErrorCode()){case nl.NO_ERROR:let B=c.getResponseJson();Z(Ht,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(B)),o(B);break;case nl.TIMEOUT:Z(Ht,`RPC '${e}' ${a} timed out`),l(new Y(z.DEADLINE_EXCEEDED,"Request time out"));break;case nl.HTTP_ERROR:let f=c.getStatus();if(Z(Ht,`RPC '${e}' ${a} failed with status:`,f,"response text:",c.getResponseText()),f>0){let m=c.getResponseJson();Array.isArray(m)&&(m=m[0]);let g=m?.error;if(g&&g.status&&g.message){let w=(function(x){let F=x.toLowerCase().replace(/_/g,"-");return Object.values(z).indexOf(F)>=0?F:z.UNKNOWN})(g.status);l(new Y(w,g.message))}else l(new Y(z.UNKNOWN,"Server responded with status "+c.getStatus()))}else l(new Y(z.UNAVAILABLE,"Connection failed."));break;default:Be(9055,{Ln:e,streamId:a,$n:c.getLastErrorCode(),Un:c.getLastError()})}}finally{Z(Ht,`RPC '${e}' ${a} completed.`)}});let u=JSON.stringify(r);Z(Ht,`RPC '${e}' ${a} sending request:`,r),c.send(t,"POST",u,s,15)})}kn(e,t,s){let r=Uf(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},l=this.longPollingOptions.timeoutSeconds;l!==void 0&&(o.longPollingTimeout=Math.round(1e3*l)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,s),o.encodeInitMessageHeaders=!0;let c=i.join("");Z(Ht,`Creating RPC '${e}' stream ${r}: ${c}`,o);let u=a.createWebChannel(c,o);this.Qn(u);let B=!1,f=!1,m=new zf({mn:g=>{f?Z(Ht,`Not sending because RPC '${e}' stream ${r} is closed:`,g):(B||(Z(Ht,`Opening RPC '${e}' stream ${r} transport.`),u.open(),B=!0),Z(Ht,`RPC '${e}' stream ${r} sending:`,g),u.send(g))},pn:()=>u.close()});return cl(u,ua.EventType.OPEN,()=>{f||(Z(Ht,`RPC '${e}' stream ${r} transport opened.`),m.Dn())}),cl(u,ua.EventType.CLOSE,()=>{f||(f=!0,Z(Ht,`RPC '${e}' stream ${r} transport closed`),m.Fn(),this.qn(u))}),cl(u,ua.EventType.ERROR,g=>{f||(f=!0,Vn(Ht,`RPC '${e}' stream ${r} transport errored. Name:`,g.name,"Message:",g.message),m.Fn(new Y(z.UNAVAILABLE,"The operation could not be completed")))}),cl(u,ua.EventType.MESSAGE,g=>{if(!f){let w=g.data[0];te(!!w,16349);let y=w,x=y?.error||y[0]?.error;if(x){Z(Ht,`RPC '${e}' stream ${r} received error:`,x);let F=x.status,S=(function(H){let I=ft[H];if(I!==void 0)return qy(I)})(F),V=x.message;F==="NOT_FOUND"&&V.includes("database")&&V.includes("does not exist")&&V.includes(this.databaseId.database)&&Vn(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),S===void 0&&(S=z.INTERNAL,V="Unknown error status: "+F+" with message "+x.message),f=!0,m.Fn(new Y(S,V)),u.close()}else Z(Ht,`RPC '${e}' stream ${r} received:`,w),m.On(w)}}),n.Nn(),setTimeout(()=>{m.Cn()},0),m}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,s){super.Vn(e,t,s),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return zd()}};function uS(n){return new Wu(n)}Wu.Bn=!1;var Pl=class{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=s,this.Gn=r,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),s=Math.max(0,Date.now()-this.Jn),r=Math.max(0,t-s);r>0&&Z("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,r,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};var vw="PersistentStream",Yu=class{constructor(e,t,s,r,i,a,o,l){this.Kn=e,this.tr=s,this.nr=r,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=l,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Pl(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===z.RESOURCE_EXHAUSTED?(Xt(t.toString()),Xt("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===z.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([s,r])=>{this.rr===t&&this.dr(s,r)},s=>{e(()=>{let r=new Y(z.UNKNOWN,"Fetching auth token failed: "+s.message);return this.mr(r)})})}dr(e,t){let s=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{s(()=>this.listener.gn())}),this.stream.wn(()=>{s(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(r=>{s(()=>this.mr(r))}),this.stream.onMessage(r=>{s(()=>++this._r===1?this.gr(r):this.onNext(r))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return Z(vw,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(Z(vw,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},qf=class extends Yu{constructor(e,t,s,r,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=nS(this.serializer,e),s=(function(i){if(!("targetChange"in i))return me.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?me.min():a.readTime?kt(a.readTime):me.min()})(e);return this.listener.yr(t,s)}wr(e){let t={};t.database=Pf(this.serializer),t.addTarget=(function(i,a){let o,l=a.target;if(o=hr(l)?{pipelineQuery:sD(i,l)}:kg(l)?{documents:eD(i,l)}:{query:tD(i,l).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=Of(i,a.resumeToken);let c=$f(i,a.expectedCount);c!==null&&(o.expectedCount=c)}else if(a.snapshotVersion.compareTo(me.min())>0){o.readTime=fi(i,a.snapshotVersion.toTimestamp());let c=$f(i,a.expectedCount);c!==null&&(o.expectedCount=c)}return o})(this.serializer,e);let s=rS(this.serializer,e);s&&(t.labels=s),this.Pr(t)}br(e){let t={};t.database=Pf(this.serializer),t.removeTarget=e,this.Pr(t)}},Kf=class extends Yu{constructor(e,t,s,r,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return te(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,te(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){te(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=sS(e.writeResults,e.commitTime),s=kt(e.commitTime);return this.listener.Cr(s,t)}Fr(){let e={};e.database=Pf(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(s=>Ol(this.serializer,s))};this.Pr(t)}};var Jf=class{},Qf=class extends Jf{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.Or=!1}Mr(){if(this.Or)throw new Y(z.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,s,r){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Ff(t,s),r,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Y(z.UNKNOWN,i.toString())})}fn(e,t,s,r,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,Ff(t,s),r,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Y(z.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function hS(n,e,t,s){return new Qf(n,e,t,s)}var BS="ComponentProvider",_w=new Map;function dS(n,e,t,s,r){return new df(n,e,t,r.host,r.ssl,r.experimentalForceLongPolling,r.experimentalAutoDetectLongPolling,cD(r.experimentalLongPollingOptions),r.useFetchStreams,r.isUsingEmulator,s,r._customHeaders,r.grpcFlowControlWindow)}var Tw={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},uD=41943040,an=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}};an.DEFAULT_COLLECTION_PERCENTILE=10,an.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,an.DEFAULT=new an(uD,an.DEFAULT_COLLECTION_PERCENTILE,an.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),an.DISABLED=new an(-1,0,0);var on=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this.Nr(s),this.Br=s=>t.writeSequenceNumber(s))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};on.Lr=-1;var hD="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Xu=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function Li(n){if(n.code!==z.FAILED_PRECONDITION||n.message!==hD)throw n;Z("LocalStore","Unexpectedly lost primary lease")}var M=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Be(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,s)=>{t(e)})}static reject(e){return new n((t,s)=>{s(e)})}static waitFor(e){return new n((t,s)=>{let r=0,i=0,a=!1;e.forEach(o=>{++r,o.next(()=>{++i,a&&i===r&&t()},l=>s(l))}),a=!0,i===r&&t()})}static or(e){let t=n.resolve(!1);for(let s of e)t=t.next(r=>r?n.resolve(r):s());return t}static forEach(e,t){let s=[];return e.forEach((r,i)=>{s.push(t.call(this,r,i))}),this.waitFor(s)}static mapArray(e,t){return new n((s,r)=>{let i=e.length,a=new Array(i),o=0;for(let l=0;l<i;l++){let c=l;t(e[c]).next(u=>{a[c]=u,++o,o===i&&s(a)},u=>r(u))}})}static doWhile(e,t){return new n((s,r)=>{let i=()=>{e()===!0?t().next(()=>{i()},r):s()};i()})}};var mn="SimpleDb",Zu=class n{static open(e,t,s,r){try{return new n(t,e.transaction(r,s))}catch(i){throw new pi(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new In,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new pi(e,t.error)):this.$r.resolve()},this.transaction.onerror=s=>{let r=Og(s.target.error);this.$r.reject(new pi(e,r))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||(Z(mn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Yf(t)}},Ka=class n{static delete(e){return Z(mn,"Removing database:",e),si(yd().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!nu())return!1;if(n.Qr())return!0;let e=Zo(),t=n.qr(e),s=0<t&&t<10,r=BD(e),i=0<r&&r<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||s||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),s=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(s)}constructor(e,t,s){this.name=e,this.version=t,this.Wr=s,this.Gr=null,n.qr(Zo())===12.2&&Xt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||(Z(mn,"Opening database:",this.name),this.db=await new Promise((t,s)=>{let r=indexedDB.open(this.name,this.version);r.onsuccess=i=>{let a=i.target.result;t(a)},r.onblocked=()=>{s(new pi(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},r.onerror=i=>{let a=i.target.error;a.name==="VersionError"?s(new Y(z.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?s(new Y(z.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):s(new pi(e,a))},r.onupgradeneeded=i=>{Z(mn,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,r.transaction,i.oldVersion,this.version).next(()=>{Z(mn,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,s,r){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=Zu.open(this.db,e,i?"readonly":"readwrite",s),l=r(o).next(c=>(o.kr(),c)).catch(c=>(o.abort(c),M.reject(c))).toPromise();return l.catch(()=>{}),await o.Ur,l}catch(o){let l=o,c=l.name!=="FirebaseError"&&a<3;if(Z(mn,"Transaction failed with error:",l.message,"Retrying:",c),this.close(),!c)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}};function BD(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Wf=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return si(this.Yr.delete())}},pi=class extends Y{constructor(e,t){super(z.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function $r(n){return n.name==="IndexedDbTransactionError"}var Yf=class{constructor(e){this.store=e}put(e,t){let s;return t!==void 0?(Z(mn,"PUT",this.store.name,e,t),s=this.store.put(t,e)):(Z(mn,"PUT",this.store.name,"<auto-key>",e),s=this.store.put(e)),si(s)}add(e){return Z(mn,"ADD",this.store.name,e,e),si(this.store.add(e))}get(e){return si(this.store.get(e)).next(t=>(t===void 0&&(t=null),Z(mn,"GET",this.store.name,e,t),t))}delete(e){return Z(mn,"DELETE",this.store.name,e),si(this.store.delete(e))}count(){return Z(mn,"COUNT",this.store.name),si(this.store.count())}ni(e,t){let s=this.options(e,t),r=s.index?this.store.index(s.index):this.store;if(typeof r.getAll=="function"){let i=r.getAll(s.range);return new M((a,o)=>{i.onerror=l=>{o(l.target.error)},i.onsuccess=l=>{a(l.target.result)}})}{let i=this.cursor(s),a=[];return this.ri(i,(o,l)=>{a.push(l)}).next(()=>a)}}ii(e,t){let s=this.store.getAll(e,t===null?void 0:t);return new M((r,i)=>{s.onerror=a=>{i(a.target.error)},s.onsuccess=a=>{r(a.target.result)}})}si(e,t){Z(mn,"DELETE ALL",this.store.name);let s=this.options(e,t);s._i=!1;let r=this.cursor(s);return this.ri(r,(i,a,o)=>o.delete())}oi(e,t){let s;t?s=e:(s={},t=e);let r=this.cursor(s);return this.ri(r,t)}ai(e){let t=this.cursor({});return new M((s,r)=>{t.onerror=i=>{let a=Og(i.target.error);r(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():s()}):s()}})}ri(e,t){let s=[];return new M((r,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void r();let l=new Wf(o),c=t(o.primaryKey,o.value,l);if(c instanceof M){let u=c.catch(B=>(l.done(),M.reject(B)));s.push(u)}l.isDone?r():l.ei===null?o.continue():o.continue(l.ei)}}).next(()=>M.waitFor(s))}options(e,t){let s;return e!==void 0&&(typeof e=="string"?s=e:t=e),{index:s,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let s=this.store.index(e.index);return e._i?s.openKeyCursor(e.range,t):s.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function si(n){return new M((e,t)=>{n.onsuccess=s=>{let r=s.target.result;e(r)},n.onerror=s=>{let r=Og(s.target.error);t(r)}})}var Iw=!1;function Og(n){let e=Ka.qr(Zo());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){let s=new Y("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Iw||(Iw=!0,setTimeout(()=>{throw s},0)),s}}return n}var Aw="LruGarbageCollector",dD=1048576;function Sw([n,e],[t,s]){let r=we(n,t);return r===0?we(e,s):r}var Xf=class{constructor(e){this.ui=e,this.buffer=new Ue(Sw),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let s=this.buffer.last();Sw(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}},eh=class{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){Z(Aw,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){$r(t)?Z(Aw,"Ignoring IndexedDB error during garbage collection: ",t):await Li(t)}await this.Ti(3e5)})}},Zf=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(s=>Math.floor(t/100*s))}nthSequenceNumber(e,t){if(t===0)return M.resolve(on.Lr);let s=new Xf(t);return this.Pi.forEachTarget(e,r=>s.Ei(r.sequenceNumber)).next(()=>this.Pi.Ri(e,r=>s.Ei(r))).next(()=>s.maxValue)}removeTargets(e,t,s){return this.Pi.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Z("LruGarbageCollector","Garbage collection skipped; disabled"),M.resolve(Tw)):this.getCacheSize(e).next(s=>s<this.params.cacheSizeCollectionThreshold?(Z("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Tw):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let s,r,i,a,o,l,c,u=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(B=>(B>this.params.maximumSequenceNumbersToCollect?(Z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${B}`),r=this.params.maximumSequenceNumbersToCollect):r=B,a=Date.now(),this.nthSequenceNumber(e,r))).next(B=>(s=B,o=Date.now(),this.removeTargets(e,s,t))).next(B=>(i=B,l=Date.now(),this.removeOrphanedDocuments(e,s))).next(B=>(c=Date.now(),Ca()<=ke.DEBUG&&Z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-u}ms
	Determined least recently used ${r} in `+(o-a)+`ms
	Removed ${i} targets in `+(l-o)+`ms
	Removed ${B} documents in `+(c-l)+`ms
Total Duration: ${c-u}ms`),M.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:B})))}};function fD(n,e){return new Zf(n,e)}var fS="firestore.googleapis.com",kw=!0,th=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Y(z.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=fS,this.ssl=kw}else this.host=e.host,this.ssl=e.ssl??kw;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=uD;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<dD)throw new Y(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(By("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=cD(e.experimentalLongPollingOptions??{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new Y(z.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new Y(z.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new Y(z.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new Y(z.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(s,r){if(s===r)return!0;if(!s||!r)return!1;let i=Object.keys(s),a=Object.keys(r);if(i.length!==a.length)return!1;for(let o of i)if(s[o]!==r[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},Fg=class{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new th({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Y(z.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Y(z.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new th(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new zu;switch(s.type){case"firstParty":return new Gf(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new Y(z.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let s=_w.get(t);s&&(Z(BS,"Removing Datastore"),_w.delete(t),s.terminate())})(this),Promise.resolve()}};var Fs=class n{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},lt=class n{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Ds(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(oc(t,n._jsonSchema))return new n(e,s||null,new ce(Ae.fromString(t.referencePath)))}};lt._jsonSchemaVersion="firestore/documentReference/1.0",lt._jsonSchema={type:Bt("string",lt._jsonSchemaVersion),referencePath:Bt("string")};var Ds=class n extends Fs{constructor(e,t,s){super(e,t,oo(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new lt(this.firestore,null,new ce(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Pg(n,e,...t){if(n=Wt(n),hy("collection","path",e),n instanceof Fg){let s=Ae.fromString(e,...t);return Z0(s),new Ds(n,null,s)}{if(!(n instanceof lt||n instanceof Ds))throw new Y(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(Ae.fromString(e,...t));return Z0(s),new Ds(n.firestore,null,s)}}function Lg(n,e,...t){if(n=Wt(n),arguments.length===1&&(e=Sa.newId()),hy("doc","path",e),n instanceof Fg){let s=Ae.fromString(e,...t);return X0(s),new lt(n,null,new ce(s))}{if(!(n instanceof lt||n instanceof Ds))throw new Y(z.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(Ae.fromString(e,...t));return X0(s),new lt(n.firestore,n instanceof Ds?n.converter:null,new ce(s))}}var Ja=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};var bn=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(oc(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new Y(z.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};bn._jsonSchemaVersion="firestore/vectorValue/1.0",bn._jsonSchema={type:Bt("string",bn._jsonSchemaVersion),vectorValues:Bt("object")};var pS=/^__.*__$/,ep=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new Gn(e,this.data,this.fieldMask,t,this.fieldTransforms):new br(e,this.data,t,this.fieldTransforms)}},nh=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new Gn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function pD(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Be(40011,{dataSource:n})}}var sh=class n{constructor(e,t,s,r,i,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),s=this.contextWith({path:t,arrayElement:!1});return s.validatePathSegment(e),s}childContextForFieldPath(e){let t=this.path?.child(e),s=this.contextWith({path:t,arrayElement:!1});return s.validatePath(),s}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return rh(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(pD(this.dataSource)&&pS.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},tp=class{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||qh(e)}createContext(e,t,s,r=!1){return new sh({dataSource:e,methodName:t,targetDoc:s,path:gt.emptyPath(),arrayElement:!1,hasConverter:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function lo(n){let e=n._freezeSettings(),t=qh(n._databaseId);return new tp(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Kh(n,e,t,s,r,i={}){let a=n.createContext(i.merge||i.mergeFields?2:0,e,t,r);Mg("Data must be an object, but it was:",a,s);let o=CD(s,a),l,c;if(i.merge)l=new gn(a.fieldMask),c=a.fieldTransforms;else if(i.mergeFields){let u=[];for(let B of i.mergeFields){let f=Ps(e,B,t);if(!a.contains(f))throw new Y(z.INVALID_ARGUMENT,`Field '${f}' is specified in your field mask but missing from your input data.`);wD(u,f)||u.push(f)}l=new gn(u),c=a.fieldTransforms.filter(B=>l.covers(B.field))}else l=null,c=a.fieldTransforms;return new ep(new It(o),l,c)}var Ll=class n extends es{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function mD(n,e,t){return new sh({dataSource:3,targetDoc:e.settings.targetDoc,methodName:n._methodName,arrayElement:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var np=class n extends es{_toFieldTransform(e){return new Ti(e.path,new Cr)}isEqual(e){return e instanceof n}},sp=class n extends es{constructor(e,t){super(e),this.Vi=t}_toFieldTransform(e){let t=mD(this,e,!0),s=this.Vi.map(i=>ts(i,t)),r=new ks(s);return new Ti(e.path,r)}isEqual(e){return e instanceof n&&Bs(this.Vi,e.Vi)}},rp=class n extends es{constructor(e,t){super(e),this.Vi=t}_toFieldTransform(e){let t=mD(this,e,!0),s=this.Vi.map(i=>ts(i,t)),r=new xs(s);return new Ti(e.path,r)}isEqual(e){return e instanceof n&&Bs(this.Vi,e.Vi)}},ip=class n extends es{constructor(e,t){super(e),this.di=t}_toFieldTransform(e){let t=new Rs(e.serializer,Bc(e.serializer,this.di));return new Ti(e.path,t)}isEqual(e){return e instanceof n&&(this.di===e.di||Number.isNaN(this.di)&&Number.isNaN(e.di))}};function Jh(n,e,t,s){let r=n.createContext(1,e,t);Mg("Data must be an object, but it was:",r,s);let i=[],a=It.empty();Rr(s,(l,c)=>{let u=Vg(e,l,t);c=Wt(c);let B=r.childContextForFieldPath(u);if(c instanceof Ll)i.push(u);else{let f=ts(c,B);f!=null&&(i.push(u),a.set(u,f))}});let o=new gn(i);return new nh(a,o,r.fieldTransforms)}function Qh(n,e,t,s,r,i){let a=n.createContext(1,e,t),o=[Ps(e,s,t)],l=[r];if(i.length%2!=0)throw new Y(z.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let f=0;f<i.length;f+=2)o.push(Ps(e,i[f])),l.push(i[f+1]);let c=[],u=It.empty();for(let f=o.length-1;f>=0;--f)if(!wD(c,o[f])){let m=o[f],g=l[f];g=Wt(g);let w=a.childContextForFieldPath(m);if(g instanceof Ll)c.push(m);else{let y=ts(g,w);y!=null&&(c.push(m),u.set(m,y))}}let B=new gn(c);return new nh(u,B,a.fieldTransforms)}function gD(n,e,t,s=!1){return ts(t,n.createContext(s?4:3,e))}function ts(n,e,t){if(ED(n=Wt(n)))return Mg("Unsupported field value:",e,n),CD(n,e);if(n instanceof es)return(function(r,i){if(!pD(i.dataSource))throw i.createError(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${r._methodName}() is not currently supported inside arrays`);let a=r._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(r,i){let a=[],o=0;for(let l of r){let c=ts(l,i.childContextForArray(o));c==null&&(c={nullValue:"NULL_VALUE"}),a.push(c),o++}return{arrayValue:{values:a}}})(n,e)}return(function(r,i,a){if((r=Wt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Bc(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let o=Je.fromDate(r);return{timestampValue:fi(i.serializer,o)}}if(r instanceof Je){let o=new Je(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:fi(i.serializer,o)}}if(bD(r)){let o=Je.fromInstant(r),l=new Je(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:fi(i.serializer,l)}}if(r instanceof ys)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Mn)return r.subtype===0?{bytesValue:Of(i.serializer,r._byteString)}:(function(l,c){let u=c.toUint8Array(),B=new Uint8Array(u.length+1);return B[0]=c.subtype,B.set(u,1),{mapValue:{fields:{[Fa]:{bytesValue:Of(l,Qe.fromUint8Array(B))}}}}})(i.serializer,r);if(r instanceof lt){let o=i.databaseId,l=r.firestore._databaseId;if(!l.isEqual(o))throw i.createError(`Document reference is for database ${l.projectId}/${l.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:$g(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof bn)return(function(l,c){let u=l instanceof bn?l.toArray():l;return{mapValue:{fields:{[Hh]:{stringValue:Uh},[wi]:{arrayValue:{values:u.map(f=>{if(typeof f!="number")throw c.createError("VectorValues must only contain numeric values.");return Tg(c.serializer,f)})}}}}}})(r,i);if(r instanceof Ja)return(function(l){return{mapValue:{fields:{[Qn]:{mapValue:{fields:{[$a]:{stringValue:l.pattern},[Oa]:{stringValue:l.options}}}}}}}})(r);if(r instanceof Ua)return(function(l){return{mapValue:{fields:{[yi]:{stringValue:l.value}}}}})(r);if(r instanceof qa)return(function(l){return{mapValue:{fields:{[Nr]:Ta(l.value)}}}})(r);if(r instanceof za)return(function(l){return{mapValue:{fields:{[Is]:{stringValue:l.stringValue}}}}})(r);if(r instanceof ja)return(function(l){return{mapValue:{fields:{[bs]:{mapValue:{fields:{[vl]:Ta(l.seconds),[_l]:Ta(l.increment)}}}}}}})(r);if(r instanceof Si)return(function(){return{mapValue:{fields:{[Dg]:{nullValue:"NULL_VALUE"}}}}})();if(r instanceof Ai)return(function(){return{mapValue:{fields:{[uc]:{nullValue:"NULL_VALUE"}}}}})();if(oD(r))return r._toProto(i.serializer);throw i.createError(`Unsupported field value: ${ac(r)}`)})(n,e)}function CD(n,e){let t={};return uy(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Rr(n,(s,r)=>{let i=ts(r,e.childContextForField(s));i!=null&&(t[s]=i)}),{mapValue:{fields:t}}}function bD(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function ED(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Je||n instanceof ys||n instanceof Mn||n instanceof lt||n instanceof es||n instanceof bn||n instanceof Si||n instanceof Ai||n instanceof qa||n instanceof za||n instanceof Ja||n instanceof Ua||n instanceof ja||bD(n)||oD(n))}function Mg(n,e,t){if(!ED(t)||!ic(t)){let s=ac(t);throw s==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+s)}}function Ps(n,e,t){if((e=Wt(e))instanceof Os)return e._internalPath;if(typeof e=="string")return Vg(n,e);throw rh("Field path arguments must be of type string or ",n,!1,void 0,t)}var mS=new RegExp("[~\\*/\\[\\]]");function Vg(n,e,t){if(e.search(mS)>=0)throw rh(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Os(...e.split("."))._internalPath}catch{throw rh(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function rh(n,e,t,s,r){let i=s&&!s.isEmpty(),a=r!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let l="";return(i||a)&&(l+=" (found",i&&(l+=` in field ${s}`),a&&(l+=` in document ${r}`),l+=")"),new Y(z.INVALID_ARGUMENT,o+n+l)}function wD(n,e){return n.some(t=>t.isEqual(e))}function gS(n){return typeof n._readUserData=="function"}var zt=class n{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let s=It.empty();for(let r in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(r)){let i=this.optionDefinitions[r];if(r in e){let a=e[r],o;i.nestedOptions&&ic(a)?o={mapValue:{fields:new n(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=ts(a,t)??void 0),o&&s.set(gt.fromServerFormat(i.serverName),o)}}return s}getOptionsProto(e,t,s){let r=this._getKnownOptions(t,e);if(s){let i=new Map(cy(s,(a,o)=>[gt.fromServerFormat(o),a!==void 0?ts(a,e):null]));r.setAll(i)}return r.value.mapValue.fields??{}}};function CS(n){return typeof n=="object"&&n!==null&&!!("nullValue"in n&&(n.nullValue===null||n.nullValue==="NULL_VALUE")||"booleanValue"in n&&(n.booleanValue===null||typeof n.booleanValue=="boolean")||"integerValue"in n&&(n.integerValue===null||typeof n.integerValue=="number"||typeof n.integerValue=="string")||"doubleValue"in n&&(n.doubleValue===null||typeof n.doubleValue=="number")||"timestampValue"in n&&(n.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(n.timestampValue))||"stringValue"in n&&(n.stringValue===null||typeof n.stringValue=="string")||"bytesValue"in n&&(n.bytesValue===null||n.bytesValue instanceof Uint8Array)||"referenceValue"in n&&(n.referenceValue===null||typeof n.referenceValue=="string")||"geoPointValue"in n&&(n.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(n.geoPointValue))||"arrayValue"in n&&(n.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(n.arrayValue))||"mapValue"in n&&(n.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!ic(t.fields))})(n.mapValue))||"fieldReferenceValue"in n&&(n.fieldReferenceValue===null||typeof n.fieldReferenceValue=="string")||"functionValue"in n&&(n.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(n.functionValue))||"pipelineValue"in n&&(n.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(n.pipelineValue)))}function Gg(){return new Ll("deleteField")}function Hg(){return new np("serverTimestamp")}function Mi(...n){return new sp("arrayUnion",n)}function Vi(...n){return new rp("arrayRemove",n)}function Ug(n){return new ip("increment",n)}function yD(n){return new bn(n)}function se(n){let e;return n instanceof ns?n:(e=ic(n)?wS(n):n instanceof Array?yS(n):DD(n,void 0),e)}function af(n){if(n instanceof ns)return n;if(n instanceof bn)return Ml(n);if(Array.isArray(n))return Ml(yD(n));throw new Error("Unsupported value: "+typeof n)}function Wh(n){return by(n)?bS(n):se(n)}var ns=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new q("add",[this,se(e)],"add")}asBoolean(){if(this instanceof Dr)return this;if(this instanceof ki)return new ah(this);if(this instanceof yr)return new lp(this);if(this instanceof q)return new ih(this);throw new Y("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new q("subtract",[this,se(e)],"subtract")}multiply(e){return new q("multiply",[this,se(e)],"multiply")}divide(e){return new q("divide",[this,se(e)],"divide")}mod(e){return new q("mod",[this,se(e)],"mod")}equal(e){return new q("equal",[this,se(e)],"equal").asBoolean()}notEqual(e){return new q("not_equal",[this,se(e)],"notEqual").asBoolean()}lessThan(e){return new q("less_than",[this,se(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new q("less_than_or_equal",[this,se(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new q("greater_than",[this,se(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new q("greater_than_or_equal",[this,se(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let s=[e,...t].map(r=>se(r));return new q("array_concat",[this,...s],"arrayConcat")}arrayContains(e){return new q("array_contains",[this,se(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new ci(e.map(se),"arrayContainsAll"):e;return new q("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new ci(e.map(se),"arrayContainsAny"):e;return new q("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new q("array_reverse",[this])}arrayLength(){return new q("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new ci(e.map(se),"equalAny"):e;return new q("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new ci(e.map(se),"notEqualAny"):e;return new q("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new q("exists",[this],"exists").asBoolean()}charLength(){return new q("char_length",[this],"charLength")}like(e){return new q("like",[this,se(e)],"like").asBoolean()}regexContains(e){return new q("regex_contains",[this,se(e)],"regexContains").asBoolean()}regexFind(e){return new q("regex_find",[this,se(e)],"regexFind")}regexFindAll(e){return new q("regex_find_all",[this,se(e)],"regexFindAll")}regexMatch(e){return new q("regex_match",[this,se(e)],"regexMatch").asBoolean()}stringContains(e){return new q("string_contains",[this,se(e)],"stringContains").asBoolean()}startsWith(e){return new q("starts_with",[this,se(e)],"startsWith").asBoolean()}endsWith(e){return new q("ends_with",[this,se(e)],"endsWith").asBoolean()}toLower(){return new q("to_lower",[this],"toLower")}toUpper(){return new q("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(se(e)),new q("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(se(e)),new q("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(se(e)),new q("rtrim",t,"rtrim")}type(){return new q("type",[this])}isType(e){return new q("is_type",[this,Ml(e)],"isType").asBoolean()}stringConcat(e,...t){let s=[e,...t].map(se);return new q("string_concat",[this,...s],"stringConcat")}stringIndexOf(e){return new q("string_index_of",[this,se(e)],"stringIndexOf")}stringRepeat(e){return new q("string_repeat",[this,se(e)],"stringRepeat")}stringReplaceAll(e,t){return new q("string_replace_all",[this,se(e),se(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new q("string_replace_one",[this,se(e),se(t)],"stringReplaceOne")}concat(e,...t){let s=[e,...t].map(se);return new q("concat",[this,...s],"concat")}reverse(){return new q("reverse",[this],"reverse")}arrayFilter(e,t){return new q("array_filter",[this,se(e),t],"arrayFilter")}arrayTransform(e,t){return new q("array_transform",[this,se(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,s){return new q("array_transform",[this,se(e),se(t),s],"arrayTransformWithIndex")}arraySlice(e,t){let s=[this,se(e)];return t!==void 0&&s.push(se(t)),new q("array_slice",s,"arraySlice")}arrayFirst(){return new q("array_first",[this],"arrayFirst")}arrayFirstN(e){return new q("array_first_n",[this,se(e)],"arrayFirstN")}arrayLast(){return new q("array_last",[this],"arrayLast")}arrayLastN(e){return new q("array_last_n",[this,se(e)],"arrayLastN")}arrayMaximum(){return new q("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new q("maximum_n",[this,se(e)],"arrayMaximumN")}arrayMinimum(){return new q("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new q("minimum_n",[this,se(e)],"arrayMinimumN")}arrayIndexOf(e){return new q("array_index_of",[this,se(e),se("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new q("array_index_of",[this,se(e),se("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new q("array_index_of_all",[this,se(e)],"arrayIndexOfAll")}byteLength(){return new q("byte_length",[this],"byteLength")}ceil(){return new q("ceil",[this])}floor(){return new q("floor",[this])}abs(){return new q("abs",[this])}exp(){return new q("exp",[this])}mapGet(e){return new q("map_get",[this,Ml(e)],"mapGet")}mapSet(e,t,...s){let r=[this,se(e),se(t),...s.map(se)];return new q("map_set",r,"mapSet")}mapKeys(){return new q("map_keys",[this],"mapKeys")}mapValues(){return new q("map_values",[this],"mapValues")}mapEntries(){return new q("map_entries",[this],"mapEntries")}getField(e){return new q("get_field",[this,se(e)],"get_field")}count(){return pn._create("count",[this],"count")}sum(){return pn._create("sum",[this],"sum")}average(){return pn._create("average",[this],"average")}minimum(){return pn._create("minimum",[this],"minimum")}maximum(){return pn._create("maximum",[this],"maximum")}first(){return pn._create("first",[this],"first")}last(){return pn._create("last",[this],"last")}arrayAgg(){return pn._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return pn._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return pn._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let s=[e,...t];return new q("maximum",[this,...s.map(se)],"logicalMaximum")}logicalMinimum(e,...t){let s=[e,...t];return new q("minimum",[this,...s.map(se)],"minimum")}vectorLength(){return new q("vector_length",[this],"vectorLength")}cosineDistance(e){return new q("cosine_distance",[this,af(e)],"cosineDistance")}dotProduct(e){return new q("dot_product",[this,af(e)],"dotProduct")}euclideanDistance(e){return new q("euclidean_distance",[this,af(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new q("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new q("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new q("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new q("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new q("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new q("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new q("timestamp_add",[this,se(e),se(t)],"timestampAdd")}timestampSubtract(e,t){return new q("timestamp_subtract",[this,se(e),se(t)],"timestampSubtract")}timestampDiff(e,t){return new q("timestamp_diff",[this,Wh(e),se(t)],"timestampDiff")}timestampExtract(e,t){let s=[this,se(e)];return t&&s.push(se(t)),new q("timestamp_extract",s,"timestampExtract")}documentId(){return new q("document_id",[this],"documentId")}parent(){return new q("parent",[this],"parent")}substring(e,t){let s=se(e);return new q("substring",t===void 0?[this,s]:[this,s,se(t)],"substring")}arrayGet(e){return new q("array_get",[this,se(e)],"arrayGet")}isError(){return new q("is_error",[this],"isError").asBoolean()}ifError(e){let t=new q("if_error",[this,se(e)],"ifError");return e instanceof Dr?t.asBoolean():t}isAbsent(){return new q("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new q("map_remove",[this,se(e)],"mapRemove")}mapMerge(e,...t){let s=se(e),r=t.map(se);return new q("map_merge",[this,s,...r],"mapMerge")}pow(e){return new q("pow",[this,se(e)])}trunc(e){return e===void 0?new q("trunc",[this]):new q("trunc",[this,se(e)],"trunc")}round(e){return e===void 0?new q("round",[this]):new q("round",[this,se(e)],"round")}collectionId(){return new q("collection_id",[this])}length(){return new q("length",[this])}ln(){return new q("ln",[this])}sqrt(){return new q("sqrt",[this])}stringReverse(){return new q("string_reverse",[this])}ifAbsent(e){return new q("if_absent",[this,se(e)],"ifAbsent")}ifNull(e){return new q("if_null",[this,se(e)],"ifNull")}coalesce(e,...t){return new q("coalesce",[this,se(e),...t.map(se)],"coalesce")}join(e){return new q("join",[this,se(e)],"join")}log10(){return new q("log10",[this])}arraySum(){return new q("sum",[this])}split(e){return new q("split",[this,se(e)])}timestampTruncate(e,t){let s=[this,se(e)];return t&&s.push(se(t)),new q("timestamp_trunc",s)}ascending(){return DS(this)}descending(){return vS(this)}as(e){return new op(this,e,"as")}},pn=class n{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,s){let r=new n(e,t);return r._methodName=s,r}as(e){return new ap(this,e,"as")}over(e){return new up(this.name,this.params,new cp(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},ap=class{constructor(e,t,s){this.aggregate=e,this.alias=t,this._methodName=s}_readUserData(e){this.aggregate._readUserData(e)}},op=class{constructor(e,t,s){this.expr=e,this.alias=t,this._methodName=s,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},ci=class extends ns{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},yr=class extends ns{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new q("geo_distance",[this,se(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function bS(n){return ES(n,"field")}function ES(n,e){return new yr(typeof n=="string"?xa===n?lD()._internalPath:Ps("field",n):n._internalPath,e)}var ki=class n extends ns{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new n(e,void 0);return t._protoValue=e,t}_toProto(e){return te(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,CS(this._protoValue)||(this._protoValue=ts(this.value,e))}};function Ml(n,e){return DD(n,"constant")}function DD(n,e){let t=new ki(n,e);return typeof n=="boolean"?new ah(t):t}var q=class extends ns{constructor(e,t,s,r){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,s!==void 0&&(this._methodName=s),r!==void 0&&(this._options=r)}get _optionsUtil(){return new zt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(s=>s._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Dr=class n extends ns{get _methodName(){return this._expr._methodName}countIf(){return pn._create("count_if",[this],"countIf")}not(){return new q("not",[this],"not").asBoolean()}conditional(e,t){return new q("conditional",[this,e,t],"conditional")}ifError(e){let t=se(e),s=new q("if_error",[this,t],"ifError");return t instanceof n?s.asBoolean():s}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},ih=class extends Dr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},ah=class extends Dr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},lp=class extends Dr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function wS(n,e){let t=[];for(let s in n)if(Object.prototype.hasOwnProperty.call(n,s)){let r=n[s];t.push(Ml(s)),t.push(se(r))}return new q("map",t,"map")}function yS(n){return(function(t,s){return new q("array",t.map(r=>se(r)),s)})(n,"array")}function DS(n){return new Vl(Wh(n),"ascending","ascending")}function vS(n){return new Vl(Wh(n),"descending","descending")}var Vl=class{constructor(e,t,s){this.expr=e,this.direction=t,this._methodName=s,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:ju(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function of(n){return n instanceof ns}var cp=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(Wh),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(s=>s._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(s=>s._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(of(t.preceding)&&t.preceding._readUserData(e),of(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let s={};t.preceding!==void 0&&(s.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(s.following=this.frameBoundToProto(e,t.following,"following"));let r=t.unit;return r!==void 0&&(s.unit=ju(r)),{mapValue:{fields:s}}}frameBoundToProto(e,t,s){if(typeof t=="number")return Bc(e,t);if(by(t))return ju(t);if(of(t))return t._toProto(e);throw new Y("invalid-argument",`Invalid window frame bound: '${s}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},up=class{constructor(e,t=[],s,r){this.name=e,this.params=t,this.window=s,this._methodName=r,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new hp(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(s=>s._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},hp=class{constructor(e,t,s){this.windowFunction=e,this.alias=t,this._methodName=s}_readUserData(e){this.windowFunction._readUserData(e)}};var Zt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},oh=class extends Zt{get _name(){return"add_fields"}get _optionsUtil(){return new zt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Fl(e,this.fields)]}}_readUserData(e){super._readUserData(e),_r(this.fields,e)}};var lh=class extends Zt{get _name(){return"aggregate"}get _optionsUtil(){return new zt({})}constructor(e,t,s){super(s),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Fl(e,this.accumulators),Fl(e,this.groups)]}}_readUserData(e){super._readUserData(e),_r(this.groups,e),_r(this.accumulators,e)}},ch=class extends Zt{get _name(){return"distinct"}get _optionsUtil(){return new zt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Fl(e,this.groups)]}}_readUserData(e){super._readUserData(e),_r(this.groups,e)}},xi=class extends Zt{get _name(){return"collection"}get _optionsUtil(){return new zt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=_S(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Ri=class extends Zt{get _name(){return"collection_group"}get _optionsUtil(){return new zt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Qa=class extends Zt{get _name(){return"database"}get _optionsUtil(){return new zt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Wa=class extends Zt{get _name(){return"documents"}get _optionsUtil(){return new zt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new Y(z.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let s=e.map(i=>i.startsWith("/")?i:"/"+i),r=new Set(s);if(r.size!==s.length)throw new Y(z.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=s,this.wi=r}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Ya=class extends Zt{get _name(){return"where"}get _optionsUtil(){return new zt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),_r(this.condition,e)}};var vr=class extends Zt{get _name(){return"limit"}get _optionsUtil(){return new zt({})}constructor(e,t){te(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Bc(e,this.limit)]}}},uh=class extends Zt{get _name(){return"offset"}get _optionsUtil(){return new zt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Bc(e,this.offset)]}}},Bp=class extends Zt{get _name(){return"select"}get _optionsUtil(){return new zt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Fl(e,this.selections)]}}_readUserData(e){super._readUserData(e),_r(this.selections,e)}},Xa=class extends Zt{get _name(){return"sort"}get _optionsUtil(){return new zt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),_r(this.orderings,e)}};var dp=class n extends Zt{get _name(){return"replace_with"}get _optionsUtil(){return new zt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),ju(n.Si)]}}_readUserData(e){super._readUserData(e),_r(this.map,e)}};dp.Si="full_replace";function _S(n){let e=typeof n=="string"?n:n.path;return e.startsWith("/")?e:"/"+e}function _r(n,e){return gS(n)?n._readUserData(e):Array.isArray(n)?n.forEach(t=>t._readUserData(e)):n instanceof Map?n.forEach(t=>t._readUserData(e)):Object.values(n).forEach(t=>t._readUserData(e)),n}var $t=class{constructor(e,t,s){this.serializer=e,this.stages=t,this.listenOptions=s,this.isCorePipeline=!0}getPipelineCollection(){return dc(this)}getPipelineCollectionGroup(){return jg(this)}getPipelineCollectionId(){return TS(this)}getPipelineDocuments(){return fp(this)}getPipelineFlavor(){return(function(t){let s="exact";return t.stages.forEach((r,i)=>{r._name!==ch.name&&r._name!==lh.name||(s="keyless"),r._name===Bp.name&&s==="exact"&&(s="augmented"),r._name===oh.name&&i<t.stages.length-1&&s==="exact"&&(s="augmented")}),s})(this)}getPipelineSourceType(){return dr(this)}};function dr(n){let e=n.stages[0];return e instanceof xi||e instanceof Ri||e instanceof Qa||e instanceof Wa?e._name:"unknown"}function dc(n){if(dr(n)==="collection")return n.stages[0].gi}function jg(n){if(dr(n)==="collection_group")return n.stages[0].collectionId}function TS(n){switch(dr(n)){case"collection":return Ae.fromString(dc(n)).lastSegment();case"collection_group":return jg(n);default:return}}function fp(n){if(dr(n)==="documents")return n.stages[0].yi}var O=class n{constructor(e,t){this.type=e,this.value=t}static Mi(){return new n("ERROR",void 0)}static Ni(){return new n("UNSET",void 0)}static Bi(){return new n("NULL",As)}static newValue(e){return Cn(e)?new n("NULL",As):(function(s){return!!s&&"booleanValue"in s})(e)?new n("BOOLEAN",e):Wn(e)?new n("INT",e):Yn(e)?new n("DOUBLE",e):(function(s){return!!s&&"timestampValue"in s&&!!s.timestampValue})(e)?new n("TIMESTAMP",e):(function(s){return!!s&&"stringValue"in s})(e)?new n("STRING",e):(function(s){return!!s&&"bytesValue"in s})(e)?new n("BYTES",e):e.referenceValue?new n("REFERENCE",e):e.geoPointValue?new n("GEO_POINT",e):gr(e)?new n("ARRAY",e):mf(e)?new n("VECTOR",e):Bi(e)?new n("MAP",e):new n("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function bl(n){if(!n.Li())return n.value}function vD(n){return n instanceof Dr?n._expr:n}function be(n){if((n=vD(n))instanceof yr)return new pp(n);if(n instanceof ki)return new mp(n);if(n instanceof ci)return new gp(n);if(n instanceof q){if(n.name==="add")return new Cp(n);if(n.name==="subtract")return new bp(n);if(n.name==="multiply")return new Ep(n);if(n.name==="divide")return new wp(n);if(n.name==="mod")return new yp(n);if(n.name==="and")return new Dp(n);if(n.name==="equal")return new Fp(n);if(n.name==="not_equal")return new Pp(n);if(n.name==="less_than")return new Lp(n);if(n.name==="less_than_or_equal")return new Mp(n);if(n.name==="greater_than")return new Vp(n);if(n.name==="greater_than_or_equal")return new Gp(n);if(n.name==="array_concat")return new Hp(n);if(n.name==="array_reverse")return new Up(n);if(n.name==="array_contains")return new jp(n);if(n.name==="array_contains_all")return new zp(n);if(n.name==="array_contains_any")return new qp(n);if(n.name==="array_length")return new Kp(n);if(n.name==="array_element")return new Jp(n);if(n.name==="equal_any")return new hh(n);if(n.name==="not_equal_any")return new Tp(n);if(n.name==="is_nan")return new Ip(n);if(n.name==="is_not_nan")return new Ap(n);if(n.name==="is_null")return new Sp(n);if(n.name==="is_not_null")return new kp(n);if(n.name==="is_error")return new xp(n);if(n.name==="exists")return new Rp(n);if(n.name==="not")return new Za(n);if(n.name==="or")return new vp(n);if(n.name==="xor")return new _p(n);if(n.name==="conditional")return new Np(n);if(n.name==="maximum")return new $p(n);if(n.name==="minimum")return new Op(n);if(n.name==="reverse")return new Qp(n);if(n.name==="replace_first")return new Wp(n);if(n.name==="replace_all")return new Yp(n);if(n.name==="char_length")return new Xp(n);if(n.name==="byte_length")return new Zp(n);if(n.name==="like")return new em(n);if(n.name==="regex_contains")return new tm(n);if(n.name==="regex_match")return new nm(n);if(n.name==="string_contains")return new sm(n);if(n.name==="starts_with")return new rm(n);if(n.name==="ends_with")return new im(n);if(n.name==="to_lower")return new am(n);if(n.name==="to_upper")return new om(n);if(n.name==="trim")return new lm(n);if(n.name==="string_concat")return new cm(n);if(n.name==="map_get")return new um(n);if(n.name==="cosine_distance")return new hm(n);if(n.name==="dot_product")return new Bm(n);if(n.name==="euclidean_distance")return new dm(n);if(n.name==="vector_length")return new fm(n);if(n.name==="unix_micros_to_timestamp")return new pm(n);if(n.name==="timestamp_to_unix_micros")return new Cm(n);if(n.name==="unix_millis_to_timestamp")return new mm(n);if(n.name==="timestamp_to_unix_millis")return new bm(n);if(n.name==="unix_seconds_to_timestamp")return new gm(n);if(n.name==="timestamp_to_unix_seconds")return new Em(n);if(n.name==="timestamp_add")return new wm(n);if(n.name==="timestamp_subtract")return new ym(n)}throw new Error(`Unknown Expr : ${n}`)}var pp=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===xa)return O.newValue({referenceValue:Ha(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return O.newValue({timestampValue:Iu(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return O.newValue({timestampValue:Iu(e.serializer,t.createTime)});let s=t.data.field(this.expr._fieldPath);return s?Gh(s)?O.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Iu(i.serializer,me.fromTimestamp(Ra(a)))};if(i.serverTimestampBehavior==="previous"){let o=lc(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,s)):O.newValue(s):O.Ni()}},mp=class{constructor(e){this.expr=e}evaluate(e,t){return O.newValue(this.expr._getValue())}},gp=class{constructor(e){this.expr=e}evaluate(e,t){let s=this.expr.fi.map(r=>be(r).evaluate(e,t));return s.some(r=>r.Li())?O.Mi():O.newValue({arrayValue:{values:s.map(r=>r.value)}})}};function Ot(n){return Yn(n)?Number(n.doubleValue):Number(n.integerValue)}function ss(n){return BigInt(n.integerValue)}var IS=BigInt("0x7fffffffffffffff"),AS=-BigInt("0x8000000000000000"),Ni=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length>=2,24778);let s=be(this.expr.params[0]).evaluate(e,t),r=be(this.expr.params[1]).evaluate(e,t),i=this.Ui(s,r);for(let a of this.expr.params.slice(2)){let o=be(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return O.Mi();if(e.$i()||t.$i())return O.Bi();let s=e.value,r=t.value;if(!Yn(s)&&!Wn(s)||!Yn(r)&&!Wn(r))return O.Mi();if(Yn(s)||Yn(r)){let i=this.ki(s,r);return i?O.newValue(i):O.Mi()}if(Wn(s)&&Wn(r)){let i=this.Qi(s,r);return i===void 0?O.Mi():typeof i=="number"?O.newValue({doubleValue:i}):i<AS||i>IS?O.Mi():O.newValue({integerValue:`${i}`})}return O.Mi()}};function Ls(n,e){return Ct(n)!==Ct(e)?"TYPE_MISMATCH":St(n)||St(e)?"NOT_EQ":Cn(n)&&Cn(e)?"EQ":Cn(n)||Cn(e)?"NULL":gr(n)&&gr(e)?(function(s,r){if(s.values?.length!==r.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(s.values?.length??0);a++){let o=s.values[a],l=r.values[a];switch(Ls(o,l)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:Be(44609,{qi:o,Ki:l})}}return i?"NULL":"EQ"})(n.arrayValue,e.arrayValue):mf(n)&&mf(e)||Bi(n)&&Bi(e)?(function(s,r){let i=s.fields||{},a=r.fields||{};if(Ei(i)!==Ei(a))return"NOT_EQ";let o=!1;for(let l in i)if(i.hasOwnProperty(l)){if(a[l]===void 0)return"NOT_EQ";switch(Ls(i[l],a[l])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(n.mapValue,e.mapValue):(function(s,r){return An(s,r,{xe:!1,be:!0,Se:!0})})(n,e)?"EQ":"NOT_EQ"}var Cp=class extends Ni{Qi(e,t){return ss(e)+ss(t)}ki(e,t){return{doubleValue:Ot(e)+Ot(t)}}},bp=class extends Ni{constructor(e){super(e),this.expr=e}Qi(e,t){return ss(e)-ss(t)}ki(e,t){return{doubleValue:Ot(e)-Ot(t)}}},Ep=class extends Ni{constructor(e){super(e),this.expr=e}Qi(e,t){return ss(e)*ss(t)}ki(e,t){return{doubleValue:Ot(e)*Ot(t)}}},wp=class extends Ni{constructor(e){super(e),this.expr=e}Qi(e,t){let s=ss(t);if(s!==BigInt(0))return ss(e)/s}ki(e,t){let s=Ot(t);return s===0?{doubleValue:Na(s)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:Ot(e)/s}}},yp=class extends Ni{constructor(e){super(e),this.expr=e}Qi(e,t){let s=ss(t);if(s!==BigInt(0))return ss(e)%s}ki(e,t){let s=Ot(t);if(s!==0)return{doubleValue:Ot(e)%s}}},Dp=class{constructor(e){this.expr=e}evaluate(e,t){let s=!1,r=!1;for(let i of this.expr.params){let a=be(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return O.newValue(At);break;case"NULL":r=!0;break;default:s=!0}}return s?O.Mi():r?O.Bi():O.newValue(ln)}},Za=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,9634);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"BOOLEAN":return O.newValue({booleanValue:!s.value?.booleanValue});case"NULL":return O.Bi();default:return O.Mi()}}},vp=class{constructor(e){this.expr=e}evaluate(e,t){let s=!1,r=!1;for(let i of this.expr.params){let a=be(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return O.newValue(ln);break;case"NULL":r=!0;break;default:s=!0}}return s?O.Mi():r?O.Bi():O.newValue(At)}},_p=class n{constructor(e){this.expr=e}evaluate(e,t){let s=!1,r=!1;for(let i of this.expr.params){let a=be(i).evaluate(e,t);switch(a.type){case"BOOLEAN":s=n.xor(s,!!a.value?.booleanValue);break;case"NULL":r=!0;break;default:return O.Mi()}}return r?O.Bi():O.newValue({booleanValue:s})}static xor(e,t){return(e||t)&&!(e&&t)}},hh=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,55094);let s=!1,r=be(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":s=!0;break;case"ERROR":case"UNSET":return O.Mi()}let i=be(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":s=!0;break;default:return O.Mi()}if(s)return O.Bi();for(let a of i.value?.arrayValue?.values??[])switch(Cn(r.value)&&Cn(a)?"EQ":Ls(r.value,a)){case"EQ":return O.newValue(ln);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":s=!0;break;default:Be(44608,{value:r.value,candidate:a})}return s?O.Bi():O.newValue(At)}},Tp=class{constructor(e){this.expr=e}evaluate(e,t){return new Za(new q("not",[new q("equal_any",this.expr.params)])).evaluate(e,t)}},Ip=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,23322);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"INT":return O.newValue(At);case"DOUBLE":return O.newValue({booleanValue:isNaN(Ot(s.value))});case"NULL":return O.Bi();default:return O.Mi()}}},Ap=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,50406),new Za(new q("not",[new q("is_nan",this.expr.params)])).evaluate(e,t)}},Sp=class{constructor(e){this.expr=e}evaluate(e,t){switch(te(this.expr.params.length===1,23123),be(this.expr.params[0]).evaluate(e,t).type){case"NULL":return O.newValue(ln);case"UNSET":case"ERROR":return O.Mi();default:return O.newValue(At)}}},kp=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,23167),new Za(new q("not",[new q("is_null",this.expr.params)])).evaluate(e,t)}},xp=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===1,5228),be(this.expr.params[0]).evaluate(e,t).type==="ERROR"?O.newValue(ln):O.newValue(At)}},Rp=class{constructor(e){this.expr=e}evaluate(e,t){switch(te(this.expr.params.length===1,6877),be(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return O.Mi();case"UNSET":return O.newValue(At);default:return O.newValue(ln)}}},Np=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===3,11706);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"BOOLEAN":return s.value?.booleanValue?be(this.expr.params[1]).evaluate(e,t):be(this.expr.params[2]).evaluate(e,t);case"NULL":return be(this.expr.params[2]).evaluate(e,t);default:return O.Mi()}}},$p=class{constructor(e){this.expr=e}evaluate(e,t){let s=this.expr.params.map(i=>be(i).evaluate(e,t)),r;for(let i of s)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:r=r===void 0||jt(i.value,r.value)>0?i:r}return r===void 0?O.Bi():r}},Op=class{constructor(e){this.expr=e}evaluate(e,t){let s=this.expr.params.map(i=>be(i).evaluate(e,t)),r;for(let i of s)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:r=r===void 0||jt(i.value,r.value)<0?i:r}return r===void 0?O.Bi():r}},Tr=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return O.Mi()}let r=be(this.expr.params[1]).evaluate(e,t);switch(r.type){case"ERROR":case"UNSET":return O.Mi()}return this.Wi(s,r)}},Fp=class extends Tr{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return O.newValue(ln);if(e.$i()||t.$i()||St(e.value)||St(t.value)||Ct(e.value)!==Ct(t.value))return O.newValue(At);switch(Ls(e.value,t.value)){case"EQ":return O.newValue(ln);case"NOT_EQ":return O.newValue(At);case"NULL":return O.Bi();default:Be(44615,{left:e,right:t})}}},Pp=class extends Tr{constructor(e){super(e),this.expr=e}Wi(e,t){switch(Ls(e.value,t.value)){case"EQ":return O.newValue(At);case"NOT_EQ":case"TYPE_MISMATCH":return O.newValue(ln);case"NULL":return O.Bi();default:Be(44614,{left:e,right:t})}}},Lp=class extends Tr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ct(e.value)!==Ct(t.value)||St(e.value)||St(t.value)?O.newValue(At):O.newValue({booleanValue:jt(e.value,t.value)<0})}},Mp=class extends Tr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ct(e.value)!==Ct(t.value)||St(e.value)||St(t.value)?O.newValue(At):Ls(e.value,t.value)==="EQ"?O.newValue(ln):O.newValue({booleanValue:jt(e.value,t.value)<0})}},Vp=class extends Tr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ct(e.value)!==Ct(t.value)||St(e.value)||St(t.value)?O.newValue(At):O.newValue({booleanValue:jt(e.value,t.value)>0})}},Gp=class extends Tr{constructor(e){super(e),this.expr=e}Wi(e,t){return Ct(e.value)!==Ct(t.value)||St(e.value)||St(t.value)?O.newValue(At):Ls(e.value,t.value)==="EQ"?O.newValue(ln):O.newValue({booleanValue:jt(e.value,t.value)>0})}},Hp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Up=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,216);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":return O.Bi();case"ARRAY":{let r=s.value.arrayValue?.values??[];return O.newValue({arrayValue:{values:[...r].reverse()}})}default:return O.Mi()}}},jp=class{constructor(e){this.expr=e}evaluate(e,t){return te(this.expr.params.length===2,52884),new hh(new q("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},zp=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,1392);let s=!1,r=be(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ARRAY":break;case"NULL":s=!0;break;default:return O.Mi()}let i=be(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":s=!0;break;default:return O.Mi()}if(s)return O.Bi();let a=i.value?.arrayValue?.values??[],o=r.value?.arrayValue?.values??[];for(let l of a){let c=!1;s=!1;for(let u of o){switch(Cn(l)&&Cn(u)?"EQ":Ls(l,u)){case"EQ":c=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":s=!0;break;default:Be(44613,{value:u,search:l})}if(c)break}if(!c)return O.newValue(At)}return O.newValue(ln)}},qp=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,2680);let s=!1,r=be(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ARRAY":break;case"NULL":s=!0;break;default:return O.Mi()}let i=be(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":s=!0;break;default:return O.Mi()}if(s)return O.Bi();let a=i.value?.arrayValue?.values??[],o=r.value?.arrayValue?.values??[];for(let l of o)for(let c of a)switch(Cn(l)&&Cn(c)?"EQ":Ls(l,c)){case"EQ":return O.newValue(ln);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":s=!0;break;default:Be(60403,{value:l,search:c})}return s?O.Bi():O.newValue(At)}},Kp=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,38605);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":return O.Bi();case"ARRAY":return O.newValue({integerValue:`${s.value?.arrayValue?.values?.length??0}`});default:return O.Mi()}}},Jp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Qp=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,1508);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":return O.Bi();case"BYTES":{let r=s.value?.bytesValue;if(typeof r=="string"){let i=Qe.fromBase64String(r).toUint8Array();return i.reverse(),O.newValue({bytesValue:Qe.fromUint8Array(i).toBase64()})}return O.newValue({bytesValue:new Uint8Array(r).reverse()})}case"STRING":{let r=s.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(r),a=Array.from(i,o=>o.segment).reverse();return O.newValue({stringValue:a.join("")})}default:return O.Mi()}}},Wp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Yp=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Xp=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,19400);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":return O.Bi();case"STRING":{let r=(function(a){let o=0;for(let l=0;l<a.length;l++){let c=a.codePointAt(l);if(c===void 0)return;if(c<=65535)if(c>=55296&&c<=57343)if(c<=56319){let u=a.codePointAt(l+1);u!==void 0&&u>=56320&&u<=57343?(o+=1,l++):o+=1}else o+=1;else o+=1;else{if(!(c<=1114111))return;o+=1,l++}}return o})(s.value.stringValue);return r===void 0?O.Mi():O.newValue({integerValue:r})}default:return O.Mi()}}},Zp=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,8486);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"BYTES":{let r=s.value?.bytesValue;return typeof r=="string"?O.newValue({integerValue:Qe.fromBase64String(r).toUint8Array().length}):O.newValue({integerValue:new Uint8Array(r).length})}case"STRING":{let r=(function(a){let o=0;for(let l=0;l<a.length;l++){let c=a.codePointAt(l);if(c===void 0)return;if(c>=55296&&c<=57343){if(!(c<=56319))return;{let u=a.codePointAt(l+1);if(u===void 0||!(u>=56320&&u<=57343))return;o+=4,l++}}else if(c<=127)o+=1;else if(c<=2047)o+=2;else if(c<=65535)o+=3;else{if(!(c<=1114111))return;o+=4,l++}}return o})(s.value?.stringValue);return r===void 0?O.Mi():O.newValue({integerValue:r})}case"NULL":return O.Bi();default:return O.Mi()}}},Ir=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let s=!1,r=be(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":break;case"NULL":s=!0;break;default:return O.Mi()}let i=be(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":s=!0;break;default:return O.Mi()}return s?O.Bi():this.Gi(r.value?.stringValue,i.value?.stringValue)}},em=class extends Ir{Gi(e,t){try{let s=(function(a){let o="";for(let l=0;l<a.length;l++){let c=a.charAt(l);switch(c){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+c;break;default:o+=c}}return"^"+o+"$"})(t),r=mu.compile(s);return O.newValue({booleanValue:r.matches(e)})}catch(s){return Vn(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${s}`),O.Mi()}}},tm=class extends Ir{Gi(e,t){try{let s=mu.compile(t);return O.newValue({booleanValue:s.test(e)})}catch{return Vn(`Invalid regex pattern found in regex_contains: ${t}, returning error`),O.Mi()}}},nm=class extends Ir{Gi(e,t){try{return O.newValue({booleanValue:mu.compile(t).matches(e)})}catch{return Vn(`Invalid regex pattern found in regex_match: ${t}, returning error`),O.Mi()}}},sm=class extends Ir{Gi(e,t){return O.newValue({booleanValue:e.includes(t)})}},rm=class extends Ir{Gi(e,t){return O.newValue({booleanValue:e.startsWith(t)})}},im=class extends Ir{Gi(e,t){return O.newValue({booleanValue:e.endsWith(t)})}},am=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,29079);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":return O.newValue({stringValue:s.value?.stringValue?.toLowerCase()});case"NULL":return O.Bi();default:return O.Mi()}}},om=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,60487);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":return O.newValue({stringValue:s.value?.stringValue?.toUpperCase()});case"NULL":return O.Bi();default:return O.Mi()}}},lm=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,28544);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":return O.newValue({stringValue:s.value?.stringValue?.trim()});case"NULL":return O.Bi();default:return O.Mi()}}},cm=class{constructor(e){this.expr=e}evaluate(e,t){let s=this.expr.params.map(a=>be(a).evaluate(e,t)),r="",i=!1;for(let a of s)switch(a.type){case"STRING":r+=a.value.stringValue;break;case"NULL":i=!0;break;default:return O.Mi()}return i?O.Bi():O.newValue({stringValue:r})}},um=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,4483);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"UNSET":return O.Ni();case"MAP":break;default:return O.Mi()}let r=be(this.expr.params[1]).evaluate(e,t);if(r.type!=="STRING")return O.Mi();let i=s.value?.mapValue?.fields?.[r.value?.stringValue];return i===void 0?O.Ni():O.newValue(i)}},Gl=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let s=!1,r=be(this.expr.params[0]).evaluate(e,t);switch(r.type){case"VECTOR":break;case"NULL":s=!0;break;default:return O.Mi()}let i=be(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":s=!0;break;default:return O.Mi()}if(s)return O.Bi();let a=gf(r.value),o=gf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return O.Mi();let l=this.ji(a,o);return l===void 0||isNaN(l)?O.Mi():O.newValue({doubleValue:l})}},hm=class extends Gl{ji(e,t){let s=e?.values??[],r=t?.values??[];if(s.length===0)return;let i=0,a=0,o=0;for(let c=0;c<s.length;c++){if(!Ss(s[c])||!Ss(r[c]))return;let u=Ot(s[c]),B=Ot(r[c]);i+=u*B,a+=u*u,o+=B*B}let l=Math.sqrt(a)*Math.sqrt(o);if(l!==0)return 1-Math.max(-1,Math.min(1,i/l))}},Bm=class extends Gl{ji(e,t){let s=e?.values??[],r=t?.values??[];if(s.length===0)return 0;let i=0;for(let a=0;a<s.length;a++){if(!Ss(s[a])||!Ss(r[a]))return;i+=Ot(s[a])*Ot(r[a])}return i}},dm=class extends Gl{ji(e,t){let s=e?.values??[],r=t?.values??[];if(s.length===0)return 0;let i=0;for(let a=0;a<s.length;a++){if(!Ss(s[a])||!Ss(r[a]))return;let o=Ot(s[a]),l=Ot(r[a]);i+=Math.pow(o-l,2)}return Math.sqrt(i)}},fm=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,39044);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":{let r=gf(s.value);return O.newValue({integerValue:r?.values?.length??0})}case"NULL":return O.Bi();default:return O.Mi()}}},Hl=BigInt(-62135596800),Ul=BigInt(253402300799),Bh=BigInt(1e3),fr=BigInt(1e6),SS=Hl*Bh,kS=Ul*Bh+BigInt(999),xS=Hl*fr,RS=Ul*fr+BigInt(999999);function zg(n){return n>=xS&&n<=RS}function _D(n){return n>=Hl&&n<=Ul}function jl(n,e){let t=BigInt(n);return!(t<Hl||t>Ul)&&!(e<0||e>=1e9)&&(t!==Hl||e===0)&&!(t===Ul&&e>999999999)}function TD(n,e){return e<0?{seconds:n-1,nanos:e+1e9}:{seconds:n,nanos:e}}function qg(n){return BigInt(n.seconds)*fr+BigInt(Math.trunc(n.nanoseconds/1e3))}var zl=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"INT":return this.toTimestamp(BigInt(s.value.integerValue));case"NULL":return O.Bi();default:return O.Mi()}}},pm=class extends zl{toTimestamp(e){if(!zg(e))return O.Mi();let t=Number(e/fr),s=Number(e%fr*BigInt(1e3)),r=TD(t,s);return t=r.seconds,s=r.nanos,jl(t,s)?O.newValue({timestampValue:{seconds:t,nanos:s}}):O.Mi()}},mm=class extends zl{toTimestamp(e){if(!(function(a){return a>=SS&&a<=kS})(e))return O.Mi();let t=Number(e/Bh),s=Number(e%Bh*BigInt(1e6)),r=TD(t,s);return t=r.seconds,s=r.nanos,jl(t,s)?O.newValue({timestampValue:{seconds:t,nanos:s}}):O.Mi()}},gm=class extends zl{toTimestamp(e){if(!_D(e))return O.Mi();let t=Number(e);return O.newValue({timestampValue:{seconds:t,nanos:0}})}},ql=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let s=be(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":return O.Bi();default:return O.Mi()}let r=Ng(s.value.timestampValue);return jl(r.seconds,r.nanoseconds)?this.zi(r):O.Mi()}},Cm=class extends ql{zi(e){let t=qg(e);return zg(t)?O.newValue({integerValue:`${t.toString()}`}):O.Mi()}},bm=class extends ql{zi(e){let t=qg(e),s=t/BigInt(1e3),r=t%BigInt(1e3);return s>BigInt(0)||r===BigInt(0)?O.newValue({integerValue:s.toString()}):O.newValue({integerValue:(s-BigInt(1)).toString()})}},Em=class extends ql{zi(e){let t=BigInt(e.seconds);return _D(t)?O.newValue({integerValue:t.toString()}):O.Mi()}},dh=class{constructor(e){this.expr=e}evaluate(e,t){te(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let s=!1,r=be(this.expr.params[0]).evaluate(e,t);switch(r.type){case"TIMESTAMP":break;case"NULL":s=!0;break;default:return O.Mi()}let i=be(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(F){switch(F){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return O.Mi();break;case"NULL":s=!0;break;default:return O.Mi()}let o=be(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":s=!0;break;default:return O.Mi()}if(s)return O.Bi();let l=BigInt(o.value.integerValue),c;try{switch(a){case"microsecond":c=l;break;case"millisecond":c=l*BigInt(1e3);break;case"second":c=l*BigInt(1e6);break;case"minute":c=l*BigInt(6e7);break;case"hour":c=l*BigInt(36e8);break;case"day":c=l*BigInt(864e8);break;default:return O.Mi()}if(a!=="microsecond"&&l!==BigInt(0)&&c/l!==BigInt(this.Hi(a)))return O.Mi()}catch(x){return Vn(`Error during timestamp arithmetic: ${x}`),O.Mi()}let u=Ng(r.value.timestampValue);if(!jl(u.seconds,u.nanoseconds))return O.Mi();let B=qg(u),f=this.Ji(B,c);if(!zg(f))return O.Mi();let m=Number(f/fr),g=f%fr,w=Number((g<0?g+fr:g)*BigInt(1e3)),y=g<0?m-1:m;return jl(y,w)?O.newValue({timestampValue:{seconds:y,nanos:w}}):O.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},wm=class extends dh{Ji(e,t){return e+t}},ym=class extends dh{Ji(e,t){return e-t}};function Kl(n){if((n=vD(n))instanceof yr)return`fld(${n.fieldName})`;if(n instanceof ki)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof lt?`ref(${t.path})`:t instanceof bn?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(n.value)})`;if(n instanceof q)return`fn(${n.name},[${n.params.map(Kl).join(",")}])`;if(n.expressionType==="ListOfExpressions")return`list([${n.fi.map(Kl).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(n,null,2)}`)}function NS(n){if(n instanceof oh)return`${n._name}(${bu(n.fields)})`;if(n instanceof lh){let e=`${n._name}(${bu(n.accumulators)})`;return n.groups.size>0&&(e+=`grouping(${bu(n.groups)})`),e}if(n instanceof ch)return`${n._name}(${bu(n.groups)})`;if(n instanceof xi)return`${n._name}(${n.gi})`;if(n instanceof Ri)return`${n._name}(${n.collectionId})`;if(n instanceof Qa)return`${n._name}()`;if(n instanceof Wa)return`${n._name}(${n.yi.sort()})`;if(n instanceof Ya)return`${n._name}(${Kl(n.condition)})`;if(n instanceof vr)return`${n._name}(${n.limit})`;if(n instanceof Xa)return`${n._name}(${(function(t){return t.map(s=>`${Kl(s.expr)}${s.direction}`).join(",")})(n.orderings)})`;throw new Error(`Unrecognized stage ${n._name}`)}function bu(n){return`${Array.from(n.entries()).sort().map(([e,t])=>`${e}=${Kl(t)}`).join(",")}`}function vs(n){return n.stages.map(e=>NS(e)).join("|")}function ID(n,e){return vs(n)===vs(e)}function mt(n){return n instanceof $t}function xw(n){return mt(n)?vs(n):gl(n)}function AD(n){return mt(n)?vs(n):(function(t){return`${Mu(Tn(t))}|lt:${t.limitType}`})(n)}function Yh(n,e){return n instanceof $t&&e instanceof $t?ID(n,e):!(n instanceof $t&&!(e instanceof $t)||!(n instanceof $t)&&e instanceof $t)&&G1(n,e)}function Xh(n){return hr(n)?vs(n):Mu(n)}function Kg(n,e){return n instanceof $t&&e instanceof $t?ID(n,e):!(n instanceof $t&&!(e instanceof $t)||!(n instanceof $t)&&e instanceof $t)&&Sg(n,e)}var Jl=class{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){let s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){let i=this.mutations[r];i.key.isEqual(e.key)&&$1(i,e,s[r])}}applyToLocalView(e,t){for(let s of this.baseMutations)s.key.isEqual(e.key)&&(t=ml(s,e,t,this.localWriteTime));for(let s of this.mutations)s.key.isEqual(e.key)&&(t=ml(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let s=Qy();return this.mutations.forEach(r=>{let i=e.get(r.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(r.key)?null:o;let l=Fy(a,o);l!==null&&s.set(r.key,l),a.isValidDocument()||a.convertToNoDocument(me.min())}),s}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),_e())}isEqual(e){return this.batchId===e.batchId&&ka(this.mutations,e.mutations,(t,s)=>hw(t,s))&&ka(this.baseMutations,e.baseMutations,(t,s)=>hw(t,s))}},Dm=class n{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){te(e.mutations.length===s.length,58842,{Yi:e.mutations.length,Zi:s.length});let r=(function(){return j1})(),i=e.mutations;for(let a=0;a<i.length;a++)r=r.insert(i[a].key,s[a].version);return new n(e,t,s,r)}};var fh="";function Ut(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Rw(e)),e=$S(n.get(t),e);return Rw(e)}function $S(n,e){let t=e,s=n.length;for(let r=0;r<s;r++){let i=n.charAt(r);switch(i){case"\0":t+="";break;case fh:t+="";break;default:t+=i}}return t}function Rw(n){return n+fh+""}function Xn(n){let e=n.length;if(te(e>=2,64408,{path:n}),e===2)return te(n.charAt(0)===fh&&n.charAt(1)==="",56145,{path:n}),Ae.emptyPath();let t=e-2,s=[],r="";for(let i=0;i<e;){let a=n.indexOf(fh,i);switch((a<0||a>t)&&Be(50515,{path:n}),n.charAt(a+1)){case"":let o=n.substring(i,a),l;r.length===0?l=o:(r+=o,l=r,r=""),s.push(l);break;case"":r+=n.substring(i,a),r+="\0";break;case"":r+=n.substring(i,a+1);break;default:Be(61167,{path:n})}i=a+2}return new Ae(s)}var ni="remoteDocuments",fc="owner",Ba="owner",Ql="mutationQueues",OS="userId",Pn="mutations",Nw="batchId",ui="userMutationsIndex",$w=["userId","batchId"];function Au(n,e){return[n,Ut(e)]}function SD(n,e,t){return[n,Ut(e),t]}var FS={},eo="documentMutations",ph="remoteDocumentsV14",PS=["prefixPath","collectionGroup","readTime","documentId"],Su="documentKeyIndex",LS=["prefixPath","collectionGroup","documentId"],kD="collectionGroupIndex",MS=["collectionGroup","readTime","prefixPath","documentId"],Wl="remoteDocumentGlobal",vm="remoteDocumentGlobalKey",to="targets",xD="queryTargetsIndex",VS=["canonicalId","targetId"],no="targetDocuments",GS=["targetId","path"],Jg="documentTargetsIndex",HS=["path","targetId"],mh="targetGlobalKey",mi="targetGlobal",Yl="collectionParents",US=["collectionId","parent"],so="clientMetadata",jS="clientId",Zh="bundles",zS="bundleId",eB="namedQueries",qS="name",Qg="indexConfiguration",KS="indexId",_m="collectionGroupIndex",JS="collectionGroup",El="indexState",QS=["indexId","uid"],RD="sequenceNumberIndex",WS=["uid","sequenceNumber"],wl="indexEntries",YS=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],ND="documentKeyIndex",XS=["indexId","uid","orderedDocumentKey"],tB="documentOverlays",ZS=["userId","collectionPath","documentId"],Tm="collectionPathOverlayIndex",ek=["userId","collectionPath","largestBatchId"],$D="collectionGroupOverlayIndex",tk=["userId","collectionGroup","largestBatchId"],Wg="globals",nk="name",OD=[Ql,Pn,eo,ni,to,fc,mi,no,so,Wl,Yl,Zh,eB],sk=[...OD,tB],FD=[Ql,Pn,eo,ph,to,fc,mi,no,so,Wl,Yl,Zh,eB,tB],PD=FD,Yg=[...PD,Qg,El,wl],rk=Yg,LD=[...Yg,Wg],ik=LD;function MD(n,e,t){let s=n.store(Pn),r=n.store(eo),i=[],a=IDBKeyRange.only(t.batchId),o=0,l=s.oi({range:a},(u,B,f)=>(o++,f.delete()));i.push(l.next(()=>{te(o===1,47070,{batchId:t.batchId})}));let c=[];for(let u of t.mutations){let B=SD(e,u.key.path,t.batchId);i.push(r.delete(B)),c.push(u.key)}return M.waitFor(i).next(()=>c)}function gh(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw Be(14731);e=n.noDocument}return JSON.stringify(e).length}var Xl=class extends Xu{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function yt(n,e){let t=De(n);return Ka.Kr(t.Xi,e)}var Zl=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var $i=class n{constructor(e,t,s,r,i=me.min(),a=me.min(),o=Qe.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var Ch=class{constructor(e){this.es=e}};function ak(n,e){let t;if(e.document)t=eS(n.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let s=ce.fromSegments(e.noDocument.path),r=Fi(e.noDocument.readTime);t=wt.newNoDocument(s,r),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return Be(56709);{let s=ce.fromSegments(e.unknownDocument.path),r=Fi(e.unknownDocument.version);t=wt.newUnknownDocument(s,r)}}return e.readTime&&t.setReadTime((function(r){let i=new Je(r[0],r[1]);return me.fromTimestamp(i)})(e.readTime)),t}function Ow(n,e){let t=e.key,s={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:bh(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())s.document=(function(i,a){return{name:Ha(i,a.key),fields:a.data.value.mapValue.fields,updateTime:fi(i,a.version.toTimestamp()),createTime:fi(i,a.createTime.toTimestamp())}})(n.es,e);else if(e.isNoDocument())s.noDocument={path:t.path.toArray(),readTime:Oi(e.version)};else{if(!e.isUnknownDocument())return Be(57904,{document:e});s.unknownDocument={path:t.path.toArray(),version:Oi(e.version)}}return s}function bh(n){let e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function Oi(n){let e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Fi(n){let e=new Je(n.seconds,n.nanoseconds);return me.fromTimestamp(e)}function ri(n,e){let t=(e.baseMutations||[]).map(i=>Lf(n.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let s=e.mutations.map(i=>Lf(n.es,i)),r=Je.fromMillis(e.localWriteTimeMs);return new Jl(e.batchId,r,t,s)}function fl(n,e){let t=Fi(e.readTime),s=e.lastLimboFreeSnapshotVersion!==void 0?Fi(e.lastLimboFreeSnapshotVersion):me.min(),r;return r=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let l=a.structuredPipeline;te((l?.pipeline?.stages??[]).length>0,1845);let c=l?.pipeline?.stages.map(ok);return new $t(o,c)})(e.query,n.es):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return te(o===1,1966,{count:o}),Tn(oo(Xy(a.documents[0])))})(e.query):(function(a){return Tn(nD(a))})(e.query),new $i(r,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,s,Qe.fromBase64String(e.resumeToken))}function VD(n,e){let t=Oi(e.snapshotVersion),s=Oi(e.lastLimboFreeSnapshotVersion),r;r=hr(e.target)?sD(n.es,e.target):kg(e.target)?eD(n.es,e.target):tD(n.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Xh(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:s,query:r}}function GD(n){let e=nD({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Rl(e,e.limit,"L"):e}function Eu(n,e){return new Zl(e.largestBatchId,Lf(n.es,e.overlayMutation))}function Fw(n,e){let t=e.path.lastSegment();return[n,Ut(e.path.popLast()),t]}function Pw(n,e,t,s){return{indexId:n,uid:e,sequenceNumber:t,readTime:Oi(s.readTime),documentKey:Ut(s.documentKey.path),largestBatchId:s.largestBatchId}}function ok(n){switch(n.name){case"collection":return new xi(n.args[0].referenceValue,{});case"collection_group":return new Ri(n.args[1].stringValue,{});case"database":return new Qa({});case"documents":return new Wa(n.args.map(e=>e.referenceValue),{});case"where":return new Ya(Im(n.args[0]),{});case"limit":{let e=n.args[0].integerValue??n.args[0].doubleValue;return new vr(typeof e=="number"?e:Number(e),{})}case"sort":return new Xa(n.args.map(e=>(function(s){let r=s.mapValue?.fields;return new Vl(Im(r.expression),r.direction?.stringValue,"orderingFromProto")})(e)),{});default:throw new Error(`Stage type: ${n.name} not supported.`)}}function Im(n){return n.fieldReferenceValue?new yr(Ps("_exprFromProto",n.fieldReferenceValue),"_exprFromProto"):n.functionValue?(function(t){return new q(t.functionValue.name,t.functionValue.args?.map(Im)||[])})(n):ki._fromProto(n)}var Eh=class n{constructor(e,t,s,r){this.userId=e,this.serializer=t,this.indexManager=s,this.referenceDelegate=r,this.ts={}}static ns(e,t,s,r){te(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new n(i,t,s,r)}checkEmpty(e){let t=!0,s=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return or(e).oi({index:ui,range:s},(r,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,s,r){let i=Da(e),a=or(e);return a.add({}).next(o=>{te(typeof o=="number",49019);let l=new Jl(o,t,s,r),c=(function(m,g,w){let y=w.baseMutations.map(F=>Ol(m.es,F)),x=w.mutations.map(F=>Ol(m.es,F));return{userId:g,batchId:w.batchId,localWriteTimeMs:w.localWriteTime.toMillis(),baseMutations:y,mutations:x}})(this.serializer,this.userId,l),u=[],B=new Ue((f,m)=>we(f.canonicalString(),m.canonicalString()));for(let f of r){let m=SD(this.userId,f.key.path,o);B=B.add(f.key.path.popLast()),u.push(a.put(c)),u.push(i.put(m,FS))}return B.forEach(f=>{u.push(this.indexManager.addToCollectionParentIndex(e,f))}),e.addOnCommittedListener(()=>{this.ts[o]=l.keys()}),M.waitFor(u).next(()=>l)})}lookupMutationBatch(e,t){return or(e).get(t).next(s=>s?(te(s.userId===this.userId,48,"Unexpected user for mutation batch",{userId:s.userId,batchId:t}),ri(this.serializer,s)):null)}rs(e,t){return this.ts[t]?M.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(s=>{if(s){let r=s.keys();return this.ts[t]=r,r}return null})}getNextMutationBatchAfterBatchId(e,t){let s=t+1,r=IDBKeyRange.lowerBound([this.userId,s]),i=null;return or(e).oi({index:ui,range:r},(a,o,l)=>{o.userId===this.userId&&(te(o.batchId>=s,47524,{ss:s}),i=ri(this.serializer,o)),l.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),s=hi;return or(e).oi({index:ui,range:t,reverse:!0},(r,i,a)=>{s=i.batchId,a.done()}).next(()=>s)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,hi],[this.userId,Number.POSITIVE_INFINITY]);return or(e).ni(ui,t).next(s=>s.map(r=>ri(this.serializer,r)))}getAllMutationBatchesAffectingDocumentKey(e,t){let s=Au(this.userId,t.path),r=IDBKeyRange.lowerBound(s),i=[];return Da(e).oi({range:r},(a,o,l)=>{let[c,u,B]=a,f=Xn(u);if(c===this.userId&&t.path.isEqual(f))return or(e).get(B).next(m=>{if(!m)throw Be(61480,{_s:a,batchId:B});te(m.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:m.userId,batchId:B}),i.push(ri(this.serializer,m))});l.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Ue(we),r=[];return t.forEach(i=>{let a=Au(this.userId,i.path),o=IDBKeyRange.lowerBound(a),l=Da(e).oi({range:o},(c,u,B)=>{let[f,m,g]=c,w=Xn(m);f===this.userId&&i.path.isEqual(w)?s=s.add(g):B.done()});r.push(l)}),M.waitFor(r).next(()=>this.us(e,s))}getAllMutationBatchesAffectingQuery(e,t){let s=t.path,r=s.length+1,i=Au(this.userId,s),a=IDBKeyRange.lowerBound(i),o=new Ue(we);return Da(e).oi({range:a},(l,c,u)=>{let[B,f,m]=l,g=Xn(f);B===this.userId&&s.isPrefixOf(g)?g.length===r&&(o=o.add(m)):u.done()}).next(()=>this.us(e,o))}us(e,t){let s=[],r=[];return t.forEach(i=>{r.push(or(e).get(i).next(a=>{if(a===null)throw Be(35274,{batchId:i});te(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),s.push(ri(this.serializer,a))}))}),M.waitFor(r).next(()=>s)}removeMutationBatch(e,t){return MD(e.Xi,this.userId,t).next(s=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),M.forEach(s,r=>this.referenceDelegate.markPotentiallyOrphaned(e,r))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return M.resolve();let s=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),r=[];return Da(e).oi({range:s},(i,a,o)=>{if(i[0]===this.userId){let l=Xn(i[1]);r.push(l)}else o.done()}).next(()=>{te(r.length===0,56720,{ls:r.map(i=>i.canonicalString())})})})}containsKey(e,t){return HD(e,this.userId,t)}Es(e){return UD(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:hi,lastStreamToken:""})}};function HD(n,e,t){let s=Au(e,t.path),r=s[1],i=IDBKeyRange.lowerBound(s),a=!1;return Da(n).oi({range:i,_i:!0},(o,l,c)=>{let[u,B,f]=o;u===e&&B===r&&(a=!0),c.done()}).next(()=>a)}function or(n){return yt(n,Pn)}function Da(n){return yt(n,eo)}function UD(n){return yt(n,Ql)}var Am=class{getBundleMetadata(e,t){return Lw(e).get(t).next(s=>{if(s)return(function(i){return{id:i.bundleId,createTime:Fi(i.createTime),version:i.version}})(s)})}saveBundleMetadata(e,t){return Lw(e).put((function(r){return{bundleId:r.id,createTime:Oi(kt(r.createTime)),version:r.version}})(t))}getNamedQuery(e,t){return Mw(e).get(t).next(s=>{if(s)return(function(i){return{name:i.name,query:GD(i.bundledQuery),readTime:Fi(i.readTime)}})(s)})}saveNamedQuery(e,t){return Mw(e).put((function(r){return{name:r.name,readTime:Oi(kt(r.readTime)),bundledQuery:r.bundledQuery}})(t))}};function Lw(n){return yt(n,Zh)}function Mw(n){return yt(n,eB)}var wh=class n{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let s=t.uid||"";return new n(e,s)}getOverlay(e,t){return da(e).get(Fw(this.userId,t)).next(s=>s?Eu(this.serializer,s):null)}getOverlays(e,t){let s=_n();return M.forEach(t,r=>this.getOverlay(e,r).next(i=>{i!==null&&s.set(r,i)})).next(()=>s)}getAllOverlays(e,t){let s=_n();return da(e).oi((r,i)=>{let a=Eu(this.serializer,i);a.largestBatchId>t&&s.set(a.getKey(),a)}).next(()=>s)}saveOverlays(e,t,s){let r=[];return s.forEach((i,a)=>{let o=new Zl(t,a);r.push(this.hs(e,o))}),M.waitFor(r)}removeOverlaysForBatchId(e,t,s){let r=new Set;t.forEach(a=>r.add(Ut(a.getCollectionPath())));let i=[];return r.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,s],[this.userId,a,s+1],!1,!0);i.push(da(e).si(Tm,o))}),M.waitFor(i)}getOverlaysForCollection(e,t,s){let r=_n(),i=Ut(t),a=IDBKeyRange.bound([this.userId,i,s],[this.userId,i,Number.POSITIVE_INFINITY],!0);return da(e).ni(Tm,a).next(o=>{for(let l of o){let c=Eu(this.serializer,l);r.set(c.getKey(),c)}return r})}getOverlaysForCollectionGroup(e,t,s,r){let i=_n(),a,o=IDBKeyRange.bound([this.userId,t,s],[this.userId,t,Number.POSITIVE_INFINITY],!0);return da(e).oi({index:$D,range:o},(l,c,u)=>{let B=Eu(this.serializer,c);i.size()<r||B.largestBatchId===a?(i.set(B.getKey(),B),a=B.largestBatchId):u.done()}).next(()=>i)}hs(e,t){return da(e).put((function(r,i,a){let[o,l,c]=Fw(i,a.mutation.key);return{userId:i,collectionPath:l,documentId:c,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:Ol(r.es,a.mutation)}})(this.serializer,this.userId,t))}};function da(n){return yt(n,tB)}var Sm=class{Ts(e){return yt(e,Wg)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let s=t?.value;return s?Qe.fromUint8Array(s):Qe.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};var Cs=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Ye(e.integerValue));else if("doubleValue"in e){let s=Ye(e.doubleValue);this.ds(s,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(Ln(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let s=hc(e);if(s===ge.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(s===ge.ge)this.Ss(e.mapValue,t);else if(s===ge.me)this.As(t,999);else if(s===ge.fe)this.As(t,7);else if(s===ge.de){let r=e.mapValue?.fields,i=r?.[Fa],a=i?.bytesValue,o=Ln(a).toUint8Array();if(o[0]===0){let l=o.slice(1);this.As(t,30),t.ys(Qe.fromUint8Array(l)),this.gs(t)}else this.xs(e.mapValue,t)}else if(s===ge.Pe)this.vs(e.mapValue,t);else if(s===ge.Ve)this.Ds(e.mapValue,t);else if(s===ge.Ie)this.Cs(e.mapValue,t);else if(s===ge.Re)this.Fs(e.mapValue,t);else if(s===ge.Ae){let r=parseFloat(e.mapValue.fields[Is].stringValue);this.ds(r,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):Be(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),Na(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Ye(e.fields[Nr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=Ts(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let s=e.fields||{};this.As(t,55);for(let r of Object.keys(s))this.ps(r,t),this.Is(s[r],t)}Ss(e,t){let s=e.fields||{};this.As(t,53);let r=wi,i=s[r].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Ye(i)),this.ps(r,t),this.Is(s[r],t)}Ms(e,t){let s=e.values||[];this.As(t,50);for(let r of s)this.Is(r,t)}ws(e,t){this.As(t,37);let s=e.split("/").filter(r=>r.length>0);ce.fromSegments(s.slice(5)).path.forEach(r=>{this.As(t,60),this.Bs(r,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let s=e.fields||{};s&&this.Os(s[bs].mapValue,t)}Cs(e,t){this.As(t,43);let s=e.fields||{},r=s[yi]?.stringValue||"";t.ys(Ln(r))}xs(e,t){this.As(t,31);let s=e.fields||{},r=s[Fa]?.bytesValue||"";t.ys(Ln(r)),this.gs(t)}vs(e,t){this.As(t,47);let s=e.fields||{},r=s[Qn]?.mapValue?.fields||{};r&&(t.Ls(r[$a]?.stringValue||""),t.Ls(r[Oa]?.stringValue||"")),this.gs(t)}};Cs.$s=new Cs;var fa=255;function lk(n){if(n===0)return 8;let e=0;return n>>4||(e+=4,n<<=4),n>>6||(e+=2,n<<=2),n>>7||(e+=1),e}function Vw(n){let e=64-(function(s){let r=0;for(let i=0;i<8;++i){let a=lk(255&s[i]);if(r+=a,a!==8)break}return r})(n);return Math.ceil(e/8)}var km=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),s=t.next();for(;!s.done;)this.ks(s.value),s=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),s=t.next();for(;!s.done;)this.Ks(s.value),s=t.next();this.Ws()}Gs(e){for(let t of e){let s=t.charCodeAt(0);if(s<128)this.ks(s);else if(s<2048)this.ks(960|s>>>6),this.ks(128|63&s);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s);else{let r=t.codePointAt(0);this.ks(240|r>>>18),this.ks(128|63&r>>>12),this.ks(128|63&r>>>6),this.ks(128|63&r)}}this.Qs()}js(e){for(let t of e){let s=t.charCodeAt(0);if(s<128)this.Ks(s);else if(s<2048)this.Ks(960|s>>>6),this.Ks(128|63&s);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s);else{let r=t.codePointAt(0);this.Ks(240|r>>>18),this.Ks(128|63&r>>>12),this.Ks(128|63&r>>>6),this.Ks(128|63&r)}}this.Ws()}zs(e){let t=this.Hs(e),s=Vw(t);this.Js(1+s),this.buffer[this.position++]=255&s;for(let r=t.length-s;r<t.length;++r)this.buffer[this.position++]=255&t[r]}Ys(e){let t=this.Hs(e),s=Vw(t);this.Js(1+s),this.buffer[this.position++]=~(255&s);for(let r=t.length-s;r<t.length;++r)this.buffer[this.position++]=~(255&t[r])}Zs(){this.Xs(fa),this.Xs(255)}e_(){this.t_(fa),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),s=!!(128&t[0]);t[0]^=s?255:128;for(let r=1;r<t.length;++r)t[r]^=s?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===fa?(this.Xs(fa),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===fa?(this.t_(fa),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let s=2*this.buffer.length;s<t&&(s=t);let r=new Uint8Array(s);r.set(this.buffer),this.buffer=r}},xm=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},Rm=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},ii=class{constructor(){this.r_=new km,this.ascending=new xm(this.r_),this.descending=new Rm(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};var ai=class n{constructor(e,t,s,r){this.s_=e,this.__=t,this.o_=s,this.a_=r}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,s=new Uint8Array(t);return s.set(this.a_,0),t!==e?s.set([0],this.a_.length):++s[s.length-1],new n(this.s_,this.__,this.o_,s)}c_(e,t,s){return{indexId:this.s_,uid:e,arrayValue:ku(this.o_),directionalValue:ku(this.a_),orderedDocumentKey:ku(t),documentKey:s.path.toArray()}}l_(e,t,s){let r=this.c_(e,t,s);return[r.indexId,r.uid,r.arrayValue,r.directionalValue,r.orderedDocumentKey,r.documentKey]}};function lr(n,e){let t=n.s_-e.s_;return t!==0?t:(t=Gw(n.o_,e.o_),t!==0?t:(t=Gw(n.a_,e.a_),t!==0?t:ce.comparator(n.__,e.__)))}function Gw(n,e){for(let t=0;t<n.length&&t<e.length;++t){let s=n[t]-e[t];if(s!==0)return s}return n.length-e.length}function ku(n){return vd()?(function(t){let s="";for(let r=0;r<t.length;r++)s+=String.fromCharCode(t[r]);return s})(n):n}function Hw(n){return typeof n!="string"?n:(function(t){let s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(n)}var yh=class{constructor(e){this.E_=new Ue((t,s)=>gt.comparator(t.field,s.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let s=t;s.isInequality()?this.E_=this.E_.add(s):this.T_.push(s)}}get P_(){return this.E_.size>1}I_(e){if(te(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=If(e);if(t!==void 0&&!this.R_(t))return!1;let s=ti(e),r=new Set,i=0,a=0;for(;i<s.length&&this.R_(s[i]);++i)r=r.add(s[i].fieldPath.canonicalString());if(i===s.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!r.has(o.field.canonicalString())){let l=s[i];if(!this.A_(o,l)||!this.V_(this.h_[a++],l))return!1}++i}for(;i<s.length;++i){let o=s[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new Ue(gt.comparator),t=[];for(let s of this.T_)if(!s.field.isKeyField())if(s.op==="array-contains"||s.op==="array-contains-any")t.push(new di(s.field,2));else{if(e.has(s.field))continue;e=e.add(s.field),t.push(new di(s.field,0))}for(let s of this.h_)s.field.isKeyField()||e.has(s.field)||(e=e.add(s.field),t.push(new di(s.field,s.dir==="asc"?0:1)));return new Ii(Ii.UNKNOWN_ID,this.collectionId,t,Ga.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let s=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===s}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function jD(n){if(te(n instanceof Se||n instanceof Ge,20012),n instanceof Se){if(n instanceof Lu){let t=n.value.arrayValue?.values?.map(s=>Se.create(n.field,"==",s))||[];return Ge.create(t,"or")}return n}let e=n.filters.map(t=>jD(t));return Ge.create(e,n.op)}function ck(n){if(n.getFilters().length===0)return[];let e=Om(jD(n));return te(zD(e),7391),Nm(e)||$m(e)?[e]:e.getFilters()}function Nm(n){return n instanceof Se}function $m(n){return n instanceof Ge&&Ig(n)}function zD(n){return Nm(n)||$m(n)||(function(t){if(t instanceof Ge&&bf(t)){for(let s of t.getFilters())if(!Nm(s)&&!$m(s))return!1;return!0}return!1})(n)}function Om(n){if(te(n instanceof Se||n instanceof Ge,34018),n instanceof Se)return n;if(n.filters.length===1)return Om(n.filters[0]);let e=n.filters.map(s=>Om(s)),t=Ge.create(e,n.op);return t=Dh(t),zD(t)?t:(te(t instanceof Ge,64498),te(Va(t),40251),te(t.filters.length>1,57927),t.filters.reduce((s,r)=>Xg(s,r)))}function Xg(n,e){let t;return te(n instanceof Se||n instanceof Ge,38388),te(e instanceof Se||e instanceof Ge,25473),t=n instanceof Se?e instanceof Se?(function(r,i){return Ge.create([r,i],"and")})(n,e):Uw(n,e):e instanceof Se?Uw(e,n):(function(r,i){if(te(r.filters.length>0&&i.filters.length>0,48005),Va(r)&&Va(i))return Vy(r,i.getFilters());let a=bf(r)?r:i,o=bf(r)?i:r,l=a.filters.map(c=>Xg(c,o));return Ge.create(l,"or")})(n,e),Dh(t)}function Uw(n,e){if(Va(e))return Vy(e,n.getFilters());{let t=e.filters.map(s=>Xg(n,s));return Ge.create(t,"or")}}function Dh(n){if(te(n instanceof Se||n instanceof Ge,11850),n instanceof Se)return n;let e=n.getFilters();if(e.length===1)return Dh(e[0]);if(Ly(n))return n;let t=e.map(r=>Dh(r)),s=[];return t.forEach(r=>{r instanceof Se?s.push(r):r instanceof Ge&&(r.op===n.op?s.push(...r.filters):s.push(r))}),s.length===1?s[0]:Ge.create(s,n.op)}var Fm=class{constructor(){this.f_=new ec}addToCollectionParentIndex(e,t){return this.f_.add(t),M.resolve()}getCollectionParents(e,t){return M.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return M.resolve()}deleteFieldIndex(e,t){return M.resolve()}deleteAllFieldIndexes(e){return M.resolve()}createTargetIndexes(e,t){return M.resolve()}getDocumentsMatchingTarget(e,t){return M.resolve(null)}getIndexType(e,t){return M.resolve(0)}getFieldIndexes(e,t){return M.resolve([])}getNextCollectionGroupToUpdate(e){return M.resolve(null)}getMinOffset(e,t){return M.resolve(kn.min())}getMinOffsetFromCollectionGroup(e,t){return M.resolve(kn.min())}updateCollectionGroup(e,t,s){return M.resolve()}updateIndexEntries(e,t){return M.resolve()}},ec=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new Ue(Ae.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new Ue(Ae.comparator)).toArray()}};var jw="IndexedDbIndexManager",wu=new Uint8Array(0),Pm=class{constructor(e,t){this.databaseId=t,this.m_=new ec,this.p_=new Hn(s=>Mu(s),(s,r)=>Sg(s,r)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let s=t.lastSegment(),r=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:s,parent:Ut(r)};return zw(e).put(i)}return M.resolve()}getCollectionParents(e,t){let s=[],r=IDBKeyRange.bound([t,""],[ly(t),""],!1,!0);return zw(e).ni(r).next(i=>{for(let a of i){if(a.collectionId!==t)break;s.push(Xn(a.parent))}return s})}addFieldIndex(e,t){let s=ul(e),r=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(l=>[l.fieldPath.canonicalString(),l.kind])}})(t);delete r.indexId;let i=s.add(r);if(t.indexState){let a=ma(e);return i.next(o=>{a.put(Pw(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let s=ul(e),r=ma(e),i=pa(e);return s.delete(t.indexId).next(()=>r.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=ul(e),s=pa(e),r=ma(e);return t.si().next(()=>s.si()).next(()=>r.si())}createTargetIndexes(e,t){return M.forEach(this.g_(t),s=>this.getIndexType(e,s).next(r=>{if(r===0||r===1){let i=new yh(s).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let s=pa(e),r=!0,i=new Map;return M.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{r&&(r=!!o),i.set(a,o)})).next(()=>{if(r){let a=_e(),o=[];return M.forEach(i,(l,c)=>{Z(jw,`Using index ${(function(S){return`id=${S.indexId}|cg=${S.collectionGroup}|f=${S.fields.map(V=>`${V.fieldPath}:${V.kind}`).join(",")}`})(l)} to execute ${Mu(t)}`);let u=(function(S,V){let X=If(V);if(X===void 0)return null;for(let H of Vu(S,X.fieldPath))switch(H.op){case"array-contains-any":return H.value.arrayValue.values||[];case"array-contains":return[H.value]}return null})(c,l),B=(function(S,V){let X=new Map;for(let H of ti(V))for(let I of Vu(S,H.fieldPath))switch(I.op){case"==":case"in":X.set(H.fieldPath.canonicalString(),I.value);break;case"not-in":case"!=":return X.set(H.fieldPath.canonicalString(),I.value),Array.from(X.values())}return null})(c,l),f=(function(S,V){let X=[],H=!0;for(let I of ti(V)){let v=I.kind===0?mw(S,I.fieldPath,S.startAt):gw(S,I.fieldPath,S.startAt);X.push(v.value),H&&(H=v.inclusive)}return new $s(X,H)})(c,l),m=(function(S,V){let X=[],H=!0;for(let I of ti(V)){let v=I.kind===0?gw(S,I.fieldPath,S.endAt):mw(S,I.fieldPath,S.endAt);X.push(v.value),H&&(H=v.inclusive)}return new $s(X,H)})(c,l),g=this.w_(l,c,f),w=this.w_(l,c,m),y=this.b_(l,c,B),x=this.S_(l.indexId,u,g,f.inclusive,w,m.inclusive,y);return M.forEach(x,F=>s.ii(F,t.limit).next(S=>{S.forEach(V=>{let X=ce.fromSegments(V.documentKey);a.has(X)||(a=a.add(X),o.push(X))})}))}).next(()=>o)}return M.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=ck(Ge.create(e.filters,"and")).map(s=>Sf(e.path,e.collectionGroup,e.orderBy,s.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,s,r,i,a,o){let l=(t!=null?t.length:1)*Math.max(s.length,i.length),c=l/(t!=null?t.length:1),u=[];for(let B=0;B<l;++B){let f=t?this.x_(t[B/c]):wu,m=this.v_(e,f,s[B%c],r),g=this.D_(e,f,i[B%c],a),w=o.map(y=>this.v_(e,f,y,!0));u.push(...this.createRange(m,g,w))}return u}v_(e,t,s,r){let i=new ai(e,ce.empty(),t,s);return r?i:i.u_()}D_(e,t,s,r){let i=new ai(e,ce.empty(),t,s);return r?i.u_():i}y_(e,t){let s=new yh(t),r=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,r).next(i=>{let a=null;for(let o of i)s.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let s=2,r=this.g_(t);return M.forEach(r,i=>this.y_(e,i).next(a=>{a?s!==0&&a.fields.length<(function(l){let c=new Ue(gt.comparator),u=!1;for(let B of l.filters)for(let f of B.getFlattenedFilters())f.field.isKeyField()||(f.op==="array-contains"||f.op==="array-contains-any"?u=!0:c=c.add(f.field));for(let B of l.orderBy)B.field.isKeyField()||(c=c.add(B.field));return c.size+(u?1:0)})(i)&&(s=1):s=0})).next(()=>(function(a){return a.limit!==null})(t)&&r.length>1&&s===2?1:s)}C_(e,t){let s=new ii;for(let r of ti(e)){let i=t.data.field(r.fieldPath);if(i==null)return null;let a=s.i_(r.kind);Cs.$s.Ps(i,a)}return s.n_()}x_(e){let t=new ii;return Cs.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let s=new ii;return Cs.$s.Ps(Di(this.databaseId,t),s.i_((function(i){let a=ti(i);return a.length===0?0:a[a.length-1].kind})(e))),s.n_()}b_(e,t,s){if(s===null)return[];let r=[];r.push(new ii);let i=0;for(let a of ti(e)){let o=s[i++];for(let l of r)if(this.O_(t,a.fieldPath)&&gr(o))r=this.M_(r,a,o);else{let c=l.i_(a.kind);Cs.$s.Ps(o,c)}}return this.N_(r)}w_(e,t,s){return this.b_(e,t,s.position)}N_(e){let t=[];for(let s=0;s<e.length;++s)t[s]=e[s].n_();return t}M_(e,t,s){let r=[...e],i=[];for(let a of s.arrayValue.values||[])for(let o of r){let l=new ii;l.seed(o.n_()),Cs.$s.Ps(a,l.i_(t.kind)),i.push(l)}return i}O_(e,t){return!!e.filters.find(s=>s instanceof Se&&s.field.isEqual(t)&&(s.op==="in"||s.op==="not-in"))}getFieldIndexes(e,t){let s=ul(e),r=ma(e);return(t?s.ni(_m,IDBKeyRange.bound(t,t)):s.ni()).next(i=>{let a=[];return M.forEach(i,o=>r.get([o.indexId,this.uid]).next(l=>{a.push((function(u,B){let f=B?new Ga(B.sequenceNumber,new kn(Fi(B.readTime),new ce(Xn(B.documentKey)),B.largestBatchId)):Ga.empty(),m=u.fields.map(([g,w])=>new di(gt.fromServerFormat(g),w));return new Ii(u.indexId,u.collectionGroup,m,f)})(o,l))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((s,r)=>{let i=s.indexState.sequenceNumber-r.indexState.sequenceNumber;return i!==0?i:we(s.collectionGroup,r.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,s){let r=ul(e),i=ma(e);return this.B_(e).next(a=>r.ni(_m,IDBKeyRange.bound(t,t)).next(o=>M.forEach(o,l=>i.put(Pw(l.indexId,this.uid,a,s)))))}updateIndexEntries(e,t){let s=new Map;return M.forEach(t,(r,i)=>{let a=s.get(r.collectionGroup);return(a?M.resolve(a):this.getFieldIndexes(e,r.collectionGroup)).next(o=>(s.set(r.collectionGroup,o),M.forEach(o,l=>this.L_(e,r,l).next(c=>{let u=this.U_(i,l);return c.isEqual(u)?M.resolve():this.k_(e,i,l,c,u)}))))})}Q_(e,t,s,r){return pa(e).put(r.c_(this.uid,this.F_(s,t.key),t.key))}q_(e,t,s,r){return pa(e).delete(r.l_(this.uid,this.F_(s,t.key),t.key))}L_(e,t,s){let r=pa(e),i=new Ue(lr);return r.oi({index:ND,range:IDBKeyRange.only([s.indexId,this.uid,ku(this.F_(s,t))])},(a,o)=>{i=i.add(new ai(s.indexId,t,Hw(o.arrayValue),Hw(o.directionalValue)))}).next(()=>i)}U_(e,t){let s=new Ue(lr),r=this.C_(t,e);if(r==null)return s;let i=If(t);if(i!=null){let a=e.data.field(i.fieldPath);if(gr(a))for(let o of a.arrayValue.values||[])s=s.add(new ai(t.indexId,e.key,this.x_(o),r))}else s=s.add(new ai(t.indexId,e.key,wu,r));return s}k_(e,t,s,r,i){Z(jw,"Updating index entries for document '%s'",t.key);let a=[];return(function(l,c,u,B,f){let m=l.getIterator(),g=c.getIterator(),w=ha(m),y=ha(g);for(;w||y;){let x=!1,F=!1;if(w&&y){let S=u(w,y);S<0?F=!0:S>0&&(x=!0)}else w!=null?F=!0:x=!0;x?(B(y),y=ha(g)):F?(f(w),w=ha(m)):(w=ha(m),y=ha(g))}})(r,i,lr,o=>{a.push(this.Q_(e,t,s,o))},o=>{a.push(this.q_(e,t,s,o))}),M.waitFor(a)}B_(e){let t=1;return ma(e).oi({index:RD,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(s,r,i)=>{i.done(),t=r.sequenceNumber+1}).next(()=>t)}createRange(e,t,s){s=s.sort((a,o)=>lr(a,o)).filter((a,o,l)=>!o||lr(a,l[o-1])!==0);let r=[];r.push(e);for(let a of s){let o=lr(a,e),l=lr(a,t);if(o===0)r[0]=e.u_();else if(o>0&&l<0)r.push(a),r.push(a.u_());else if(l>0)break}r.push(t);let i=[];for(let a=0;a<r.length;a+=2){if(this.K_(r[a],r[a+1]))return[];let o=r[a].l_(this.uid,wu,ce.empty()),l=r[a+1].l_(this.uid,wu,ce.empty());i.push(IDBKeyRange.bound(o,l))}return i}K_(e,t){return lr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(qw)}getMinOffset(e,t){return M.mapArray(this.g_(t),s=>this.y_(e,s).next(r=>r||Be(44426))).next(qw)}};function zw(n){return yt(n,Yl)}function pa(n){return yt(n,wl)}function ul(n){return yt(n,Qg)}function ma(n){return yt(n,El)}function qw(n){te(n.length!==0,28825);let e=n[0].indexState.offset,t=e.largestBatchId;for(let s=1;s<n.length;s++){let r=n[s].indexState.offset;Ag(r,e)<0&&(e=r),t<r.largestBatchId&&(t=r.largestBatchId)}return new kn(e.readTime,e.documentKey,t)}var Ar=class n{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new n(0)}static j_(){return new n(-1)}};var Lm=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let s=new Ar(t.highestTargetId);return t.highestTargetId=s.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>me.fromTimestamp(new Je(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,s){return this.z_(e).next(r=>(r.highestListenSequenceNumber=t,s&&(r.lastRemoteSnapshotVersion=s.toTimestamp()),t>r.highestListenSequenceNumber&&(r.highestListenSequenceNumber=t),this.H_(e,r)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(s=>(s.targetCount+=1,this.Y_(t,s),this.H_(e,s))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>ga(e).delete(t.targetId)).next(()=>this.z_(e)).next(s=>(te(s.targetCount>0,8065),s.targetCount-=1,this.H_(e,s)))}removeTargets(e,t,s){let r=0,i=[];return ga(e).oi((a,o)=>{let l=fl(this.serializer,o);l.sequenceNumber<=t&&s.get(l.targetId)===null&&(r++,i.push(this.removeTargetData(e,l)))}).next(()=>M.waitFor(i)).next(()=>r)}forEachTarget(e,t){return ga(e).oi((s,r)=>{let i=fl(this.serializer,r);t(i)})}z_(e){return Kw(e).get(mh).next(t=>(te(t!==null,2888),t))}H_(e,t){return Kw(e).put(mh,t)}J_(e,t){return ga(e).put(VD(this.serializer,t))}Y_(e,t){let s=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,s=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,s=!0),s}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let s=Xh(t),r=IDBKeyRange.bound([s,Number.NEGATIVE_INFINITY],[s,Number.POSITIVE_INFINITY]),i=null;return ga(e).oi({range:r,index:xD},(a,o,l)=>{let c=fl(this.serializer,o);Kg(t,c.target)&&(i=c,l.done())}).next(()=>i)}addMatchingKeys(e,t,s){let r=[],i=Br(e);return t.forEach(a=>{let o=Ut(a.path);r.push(i.put({targetId:s,path:o})),r.push(this.referenceDelegate.addReference(e,s,a))}),M.waitFor(r)}removeMatchingKeys(e,t,s){let r=Br(e);return M.forEach(t,i=>{let a=Ut(i.path);return M.waitFor([r.delete([s,a]),this.referenceDelegate.removeReference(e,s,i)])})}removeMatchingKeysForTargetId(e,t){let s=Br(e),r=IDBKeyRange.bound([t],[t+1],!1,!0);return s.delete(r)}getMatchingKeysForTargetId(e,t){let s=IDBKeyRange.bound([t],[t+1],!1,!0),r=Br(e),i=_e();return r.oi({range:s,_i:!0},(a,o,l)=>{let c=Xn(a[1]),u=new ce(c);i=i.add(u)}).next(()=>i)}containsKey(e,t){let s=Ut(t.path),r=IDBKeyRange.bound([s],[ly(s)],!1,!0),i=0;return Br(e).oi({index:Jg,_i:!0,range:r},([a,o],l,c)=>{a!==0&&(i++,c.done())}).next(()=>i>0)}Nt(e,t){return ga(e).get(t).next(s=>s?fl(this.serializer,s):null)}};function ga(n){return yt(n,to)}function Kw(n){return yt(n,mi)}function Br(n){return yt(n,no)}var Mm=class{constructor(e,t){this.db=e,this.garbageCollector=fD(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(s=>t.next(r=>s+r))}Z_(e){let t=0;return this.Ri(e,s=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(s,r)=>t(r))}addReference(e,t,s){return yu(e,s)}removeReference(e,t,s){return yu(e,s)}removeTargets(e,t,s){return this.db.getTargetCache().removeTargets(e,t,s)}markPotentiallyOrphaned(e,t){return yu(e,t)}eo(e,t){return(function(r,i){let a=!1;return UD(r).ai(o=>HD(r,o,i).next(l=>(l&&(a=!0),M.resolve(!l)))).next(()=>a)})(e,t)}removeOrphanedDocuments(e,t){let s=this.db.getRemoteDocumentCache().newChangeBuffer(),r=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let l=this.eo(e,a).next(c=>{if(!c)return i++,s.getEntry(e,a).next(()=>(s.removeEntry(a,me.min()),Br(e).delete((function(B){return[0,Ut(B.path)]})(a))))});r.push(l)}}).next(()=>M.waitFor(r)).next(()=>s.apply(e)).next(()=>i)}removeTarget(e,t){let s=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,s)}updateLimboDocument(e,t){return yu(e,t)}X_(e,t){let s=Br(e),r,i=on.Lr;return s.oi({index:Jg},([a,o],{path:l,sequenceNumber:c})=>{a===0?(i!==on.Lr&&t(new ce(Xn(r)),i),i=c,r=l):i=on.Lr}).next(()=>{i!==on.Lr&&t(new ce(Xn(r)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function yu(n,e){return Br(n).put((function(s,r){return{targetId:0,path:Ut(s.path),sequenceNumber:r}})(e,n.currentSequenceNumber))}function qD(n,e){let t=e;for(let s of n.stages)t=uk({serializer:n.serializer,serverTimestampBehavior:n.listenOptions?.serverTimestampBehavior},s,t);return t}function nB(n,e){return qD(n,[e]).length>0}function KD(n,e){return mt(n)?nB(n,e):zh(n,e)}function uk(n,e,t){if(e instanceof xi)return(function(r,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Ya)return(function(r,i,a){return a.filter(o=>{let l=bl(be(i.condition).evaluate(r,o));return l!==void 0&&An(l,ln)})})(n,e,t);if(e instanceof Ri)return(function(r,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Qa)return(function(r,i,a){return a.filter(o=>o.isFoundDocument())})(0,0,t);if(e instanceof Wa)return(function(r,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof vr)return(function(r,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof Xa)return(function(r,i,a){let o=i.orderings.map(l=>({no:be(l.expr),direction:l.direction}));return[...a].sort((l,c)=>{for(let{no:u,direction:B}of o){let f=bl(u.evaluate(r,l)),m=bl(u.evaluate(r,c)),g=jt(f??As,m??As);if(g!==0)return B==="ascending"?g:-g}return 0})})(n,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Vm(n){let e=(function(s){for(let r=s.stages.length-1;r>=0;r--){let i=s.stages[r];if(i instanceof Xa)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(n);return(t,s)=>{for(let r of e){let i=bl(be(r.expr).evaluate({serializer:n.serializer},t)),a=bl(be(r.expr).evaluate({serializer:n.serializer},s)),o=jt(i||As,a||As);if(o!==0)return r.direction==="ascending"?o:-o}return 0}}function lf(n){for(let e=n.stages.length-1;e>=0;e--){let t=n.stages[e];if(t instanceof vr)return{limit:t.limit}}}var vh=class{constructor(){this.changes=new Hn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,wt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let s=this.changes.get(t);return s!==void 0?M.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Gm=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,s){return cr(e).put(s)}removeEntry(e,t,s){return cr(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],bh(a),o[o.length-1]]})(t,s))}updateMetadata(e,t){return this.getMetadata(e).next(s=>(s.byteSize+=t,this.ro(e,s)))}getEntry(e,t){let s=wt.newInvalidDocument(t);return cr(e).oi({index:Su,range:IDBKeyRange.only(hl(t))},(r,i)=>{s=this.io(t,i)}).next(()=>s)}so(e,t){let s={size:0,document:wt.newInvalidDocument(t)};return cr(e).oi({index:Su,range:IDBKeyRange.only(hl(t))},(r,i)=>{s={document:this.io(t,i),size:gh(i)}}).next(()=>s)}getEntries(e,t){let s=Et();return this._o(e,t,(r,i)=>{let a=this.io(r,i);s=s.insert(r,a)}).next(()=>s)}getAllEntries(e){let t=Et();return cr(e).oi((s,r)=>{let i=this.io(ce.fromSegments(r.prefixPath.concat(r.collectionGroup,r.documentId)),r);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let s=Et(),r=new et(ce.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);s=s.insert(i,o),r=r.insert(i,gh(a))}).next(()=>({documents:s,ao:r}))}_o(e,t,s){if(t.isEmpty())return M.resolve();let r=new Ue(Ww);t.forEach(l=>r=r.add(l));let i=IDBKeyRange.bound(hl(r.first()),hl(r.last())),a=r.getIterator(),o=a.getNext();return cr(e).oi({index:Su,range:i},(l,c,u)=>{let B=ce.fromSegments([...c.prefixPath,c.collectionGroup,c.documentId]);for(;o&&Ww(o,B)<0;)s(o,null),o=a.getNext();o&&o.isEqual(B)&&(s(o,c),o=a.hasNext()?a.getNext():null),o?u.ti(hl(o)):u.done()}).next(()=>{for(;o;)s(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,s,r,i){let a=mt(t)?Ae.fromString(dc(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),bh(s.readTime),s.documentKey.path.isEmpty()?"":s.documentKey.path.lastSegment()],l=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return cr(e).ni(IDBKeyRange.bound(o,l,!0)).next(c=>{i?.incrementDocumentReadCount(c.length);let u=Et();for(let B of c){let f=this.io(ce.fromSegments(B.prefixPath.concat(B.collectionGroup,B.documentId)),B);f.isFoundDocument()&&(KD(t,f)||r.has(f.key))&&(u=u.insert(f.key,f))}return u})}getAllFromCollectionGroup(e,t,s,r){let i=Et(),a=Qw(t,s),o=Qw(t,kn.max());return cr(e).oi({index:kD,range:IDBKeyRange.bound(a,o,!0)},(l,c,u)=>{let B=this.io(ce.fromSegments(c.prefixPath.concat(c.collectionGroup,c.documentId)),c);i=i.insert(B.key,B),i.size===r&&u.done()}).next(()=>i)}newChangeBuffer(e){return new Hm(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Jw(e).get(vm).next(t=>(te(!!t,20021),t))}ro(e,t){return Jw(e).put(vm,t)}io(e,t){if(t){let s=ak(this.serializer,t);if(!(s.isNoDocument()&&s.version.isEqual(me.min())))return s}return wt.newInvalidDocument(e)}};function JD(n){return new Gm(n)}var Hm=class extends vh{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new Hn(s=>s.toString(),(s,r)=>s.isEqual(r))}applyChanges(e){let t=[],s=0,r=new Ue((i,a)=>we(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let l=Ow(this.uo.serializer,a);r=r.add(i.path.popLast());let c=gh(l);s+=c-o.size,t.push(this.uo.addEntry(e,i,l))}else if(s-=o.size,this.trackRemovals){let l=Ow(this.uo.serializer,a.convertToNoDocument(me.min()));t.push(this.uo.addEntry(e,i,l))}}),r.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,s)),M.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(s=>(this.co.set(t,{size:s.size,readTime:s.document.readTime}),s.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:s,ao:r})=>(r.forEach((i,a)=>{this.co.set(i,{size:a,readTime:s.get(i).readTime})}),s))}};function Jw(n){return yt(n,Wl)}function cr(n){return yt(n,ph)}function hl(n){let e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Qw(n,e){let t=e.documentKey.path.toArray();return[n,bh(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Ww(n,e){let t=n.path.toArray(),s=e.path.toArray(),r=0;for(let i=0;i<t.length-2&&i<s.length-2;++i)if(r=we(t[i],s[i]),r)return r;return r=we(t.length,s.length),r||(r=we(t[t.length-2],s[s.length-2]),r||we(t[t.length-1],s[s.length-1]))}var Um=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var _h=class{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next(r=>(s=r,this.remoteDocumentCache.getEntry(e,t))).next(r=>(s!==null&&ml(s.mutation,r,gn.empty(),Je.now()),r))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(s=>this.getLocalViewOfDocuments(e,s,_e()).next(()=>s))}getLocalViewOfDocuments(e,t,s=_e()){let r=_n();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,s).next(i=>{let a=Ea();return i.forEach((o,l)=>{a=a.insert(o,l.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let s=_n();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,_e()))}populateOverlays(e,t,s){let r=[];return s.forEach(i=>{t.has(i)||r.push(i)}),this.documentOverlayCache.getOverlays(e,r).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,s,r){let i=Et(),a=Cl(),o=(function(){return Cl()})();return t.forEach((l,c)=>{let u=s.get(c.key);r.has(c.key)&&(u===void 0||u.mutation instanceof Gn)?i=i.insert(c.key,c):u!==void 0?(a.set(c.key,u.mutation.getFieldMask()),ml(u.mutation,c,u.mutation.getFieldMask(),Je.now())):a.set(c.key,gn.empty())}),this.recalculateAndSaveOverlays(e,i).next(l=>(l.forEach((c,u)=>a.set(c,u)),t.forEach((c,u)=>o.set(c,new Um(u,a.get(c)??null))),o))}recalculateAndSaveOverlays(e,t){let s=Cl(),r=new et((a,o)=>a-o),i=_e();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(l=>{let c=t.get(l);if(c===null)return;let u=s.get(l)||gn.empty();u=o.applyToLocalView(c,u),s.set(l,u);let B=(r.get(o.batchId)||_e()).add(l);r=r.insert(o.batchId,B)})}).next(()=>{let a=[],o=r.getReverseIterator();for(;o.hasNext();){let l=o.getNext(),c=l.key,u=l.value,B=Qy();u.forEach(f=>{if(!i.has(f)){let m=Fy(t.get(f),s.get(f));m!==null&&B.set(f,m),i=i.add(f)}}),a.push(this.documentOverlayCache.saveOverlays(e,c,B))}return M.waitFor(a)}).next(()=>s)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(s=>this.recalculateAndSaveOverlays(e,s))}getDocumentsMatchingQuery(e,t,s,r){return mt(t)?this.getDocumentsMatchingPipeline(e,t,s,r):M1(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):xg(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next(i=>{let a=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):M.resolve(_n()),o=xl,l=i;return a.next(c=>M.forEach(c,(u,B)=>(o<B.largestBatchId&&(o=B.largestBatchId),i.get(u)?M.resolve():this.remoteDocumentCache.getEntry(e,u).next(f=>{l=l.insert(u,f)}))).next(()=>this.populateOverlays(e,c,i)).next(()=>this.computeViews(e,l,c,_e())).next(u=>({batchId:o,changes:Jy(u)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ce(t)).next(s=>{let r=Ea();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r})}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){let i=t.collectionGroup,a=Ea();return this.indexManager.getCollectionParents(e,i).next(o=>M.forEach(o,l=>{let c=(function(B,f){return new wr(f,null,B.explicitOrderBy.slice(),B.filters.slice(),B.limit,B.limitType,B.startAt,B.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,c,s,r).next(u=>{u.forEach((B,f)=>{a=a.insert(B,f)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>zh(t,o)))}getDocumentsMatchingPipeline(e,t,s,r){if(dr(t)==="collection_group"){let i=jg(t),a=Ea();return this.indexManager.getCollectionParents(e,i).next(o=>M.forEach(o,l=>{let c=(function(B,f){let m=B.stages.map(g=>g instanceof Ri?new xi(f.canonicalString(),{}):g);return new $t(B.serializer,m)})(t,l.child(i));return this.getDocumentsMatchingPipeline(e,c,s,r).next(u=>{u.forEach((B,f)=>{a=a.insert(B,f)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,s.largestBatchId).next(a=>{switch(i=a,dr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r);case"documents":let o=_e();for(let l of fp(t))o=o.add(ce.fromPath(l));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new Y("invalid-argument",`Invalid pipeline source to execute offline: ${vs(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>nB(t,o)))}}retrieveMatchingLocalDocuments(e,t,s){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,wt.newInvalidDocument(o)))});let r=Ea();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&ml(o.mutation,a,gn.empty(),Je.now()),s(a)&&(r=r.insert(i,a))}),r}getOverlaysForPipeline(e,t,s){switch(dr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Ae.fromString(dc(t)),s);case"collection_group":throw new Y("invalid-argument",`Unexpected collection group pipeline: ${vs(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,fp(t).map(r=>ce.fromPath(r)));case"database":return this.documentOverlayCache.getAllOverlays(e,s);default:throw new Y("invalid-argument",`Failed to get overlays for pipeline: ${vs(t)}`)}}};var jm=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return M.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:kt(r.createTime)}})(t)),M.resolve()}getNamedQuery(e,t){return M.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(r){return{name:r.name,query:GD(r.bundledQuery),readTime:kt(r.readTime)}})(t)),M.resolve()}};var zm=class{constructor(){this.overlays=new et(ce.comparator),this.ho=new Map}getOverlay(e,t){return M.resolve(this.overlays.get(t))}getOverlays(e,t){let s=_n();return M.forEach(t,r=>this.getOverlay(e,r).next(i=>{i!==null&&s.set(r,i)})).next(()=>s)}getAllOverlays(e,t){let s=_n();return this.overlays.forEach((r,i)=>{i.largestBatchId>t&&s.set(r,i)}),M.resolve(s)}saveOverlays(e,t,s){return s.forEach((r,i)=>{this.hs(e,t,i)}),M.resolve()}removeOverlaysForBatchId(e,t,s){let r=this.ho.get(s);return r!==void 0&&(r.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(s)),M.resolve()}getOverlaysForCollection(e,t,s){let r=_n(),i=t.length+1,a=new ce(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let l=o.getNext().value,c=l.getKey();if(!t.isPrefixOf(c.path))break;c.path.length===i&&l.largestBatchId>s&&r.set(l.getKey(),l)}return M.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new et((c,u)=>c-u),a=this.overlays.getIterator();for(;a.hasNext();){let c=a.getNext().value;if(c.getKey().getCollectionGroup()===t&&c.largestBatchId>s){let u=i.get(c.largestBatchId);u===null&&(u=_n(),i=i.insert(c.largestBatchId,u)),u.set(c.getKey(),c)}}let o=_n(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((c,u)=>o.set(c,u)),!(o.size()>=r)););return M.resolve(o)}hs(e,t,s){let r=this.overlays.get(s.key);if(r!==null){let a=this.ho.get(r.largestBatchId).delete(s.key);this.ho.set(r.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new Zl(t,s));let i=this.ho.get(t);i===void 0&&(i=_e(),this.ho.set(t,i)),this.ho.set(t,i.add(s.key))}};var qm=class{constructor(){this.sessionToken=Qe.EMPTY_BYTE_STRING}getSessionToken(e){return M.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,M.resolve()}};var tc=class{constructor(){this.To=new Ue(pt.Po),this.Io=new Ue(pt.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let s=new pt(e,t);this.To=this.To.add(s),this.Io=this.Io.add(s)}Ao(e,t){e.forEach(s=>this.addReference(s,t))}removeReference(e,t){this.Vo(new pt(e,t))}fo(e,t){e.forEach(s=>this.removeReference(s,t))}mo(e){let t=new ce(new Ae([])),s=new pt(t,e),r=new pt(t,e+1),i=[];return this.Io.forEachInRange([s,r],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new ce(new Ae([])),s=new pt(t,e),r=new pt(t,e+1),i=_e();return this.Io.forEachInRange([s,r],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new pt(e,0),s=this.To.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}},pt=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ce.comparator(e.key,t.key)||we(e.wo,t.wo)}static Ro(e,t){return we(e.wo,t.wo)||ce.comparator(e.key,t.key)}};var Km=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Ue(pt.Po)}checkEmpty(e){return M.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Jl(i,t,s,r);this.mutationQueue.push(a);for(let o of r)this.bo=this.bo.add(new pt(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return M.resolve(a)}lookupMutationBatch(e,t){return M.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let s=t+1,r=this.xo(s),i=r<0?0:r;return M.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return M.resolve(this.mutationQueue.length===0?hi:this.ss-1)}getAllMutationBatches(e){return M.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let s=new pt(t,0),r=new pt(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([s,r],a=>{let o=this.So(a.wo);i.push(o)}),M.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Ue(we);return t.forEach(r=>{let i=new pt(r,0),a=new pt(r,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{s=s.add(o.wo)})}),M.resolve(this.vo(s))}getAllMutationBatchesAffectingQuery(e,t){let s=t.path,r=s.length+1,i=s;ce.isDocumentKey(i)||(i=i.child(""));let a=new pt(new ce(i),0),o=new Ue(we);return this.bo.forEachWhile(l=>{let c=l.key.path;return!!s.isPrefixOf(c)&&(c.length===r&&(o=o.add(l.wo)),!0)},a),M.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(s=>{let r=this.So(s);r!==null&&t.push(r)}),t}removeMutationBatch(e,t){te(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.bo;return M.forEach(t.mutations,r=>{let i=new pt(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)}).next(()=>{this.bo=s})}cs(e){}containsKey(e,t){let s=new pt(t,0),r=this.bo.firstAfterOrEqual(s);return M.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,M.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Jm=class{constructor(e){this.Co=e,this.docs=(function(){return new et(ce.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let s=t.key,r=this.docs.get(s),i=r?r.size:0,a=this.Co(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let s=this.docs.get(t);return M.resolve(s?s.document.mutableCopy():wt.newInvalidDocument(t))}getEntries(e,t){let s=Et();return t.forEach(r=>{let i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():wt.newInvalidDocument(r))}),M.resolve(s)}getAllEntries(e){let t=Et();return this.docs.forEach((s,r)=>{t=t.insert(s,r.document)}),M.resolve(t)}getDocumentsMatchingQuery(e,t,s,r){let i,a;mt(t)?(i=Ae.fromString(dc(t)),a=u=>nB(t,u)):(i=t.path,a=u=>zh(t,u));let o=Et(),l=new ce(i.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){let{key:u,value:{document:B}}=c.getNext();if(!i.isPrefixOf(u.path))break;u.path.length>i.length+1||Ag(Uy(B),s)<=0||(r.has(B.key)||a(B))&&(o=o.insert(B.key,B.mutableCopy()))}return M.resolve(o)}getAllFromCollectionGroup(e,t,s,r){Be(9500)}Fo(e,t){return M.forEach(this.docs,s=>t(s))}newChangeBuffer(e){return new Qm(this)}getSize(e){return M.resolve(this.size)}},Qm=class extends vh{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((s,r)=>{r.isValidDocument()?t.push(this.uo.addEntry(e,r)):this.uo.removeEntry(s)}),M.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};var Wm=class{constructor(e){this.persistence=e,this.Oo=new Hn(t=>Xh(t),Kg),this.lastRemoteSnapshotVersion=me.min(),this.highestTargetId=0,this.Mo=0,this.No=new tc,this.targetCount=0,this.Bo=Ar.G_()}forEachTarget(e,t){return this.Oo.forEach((s,r)=>t(r)),M.resolve()}getLastRemoteSnapshotVersion(e){return M.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return M.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),M.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.Mo&&(this.Mo=t),M.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Ar(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,M.resolve()}updateTargetData(e,t){return this.J_(t),M.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,M.resolve()}removeTargets(e,t,s){let r=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&s.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),r++)}),M.waitFor(i).next(()=>r)}getTargetCount(e){return M.resolve(this.targetCount)}getTargetData(e,t){let s=this.Oo.get(t)||null;return M.resolve(s)}addMatchingKeys(e,t,s){return this.No.Ao(t,s),M.resolve()}removeMatchingKeys(e,t,s){this.No.fo(t,s);let r=this.persistence.referenceDelegate,i=[];return r&&t.forEach(a=>{i.push(r.markPotentiallyOrphaned(e,a))}),M.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),M.resolve()}getMatchingKeysForTargetId(e,t){let s=this.No.yo(t);return M.resolve(s)}containsKey(e,t){return M.resolve(this.No.containsKey(t))}};var nc=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new on(0),this.Uo=!1,this.Uo=!0,this.ko=new qm,this.referenceDelegate=e(this),this.Qo=new Wm(this),this.indexManager=new Fm,this.remoteDocumentCache=(function(r){return new Jm(r)})(s=>this.referenceDelegate.qo(s)),this.serializer=new Ch(t),this.Ko=new jm(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new zm,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.Lo[e.toKey()];return s||(s=new Km(t,this.referenceDelegate),this.Lo[e.toKey()]=s),s}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,s){Z("MemoryPersistence","Starting transaction:",e);let r=new Ym(this.$o.next());return this.referenceDelegate.Wo(),s(r).next(i=>this.referenceDelegate.Go(r).next(()=>i)).toPromise().then(i=>(r.raiseOnCommittedEvent(),i))}jo(e,t){return M.or(Object.values(this.Lo).map(s=>()=>s.containsKey(e,t)))}},Ym=class extends Xu{constructor(e){super(),this.currentSequenceNumber=e}},Th=class n{constructor(e){this.persistence=e,this.zo=new tc,this.Ho=null}static Jo(e){return new n(e)}get Yo(){if(this.Ho)return this.Ho;throw Be(60996)}addReference(e,t,s){return this.zo.addReference(s,t),this.Yo.delete(s.toString()),M.resolve()}removeReference(e,t,s){return this.zo.removeReference(s,t),this.Yo.add(s.toString()),M.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),M.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(r=>this.Yo.add(r.toString()));let s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next(r=>{r.forEach(i=>this.Yo.add(i.toString()))}).next(()=>s.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return M.forEach(this.Yo,s=>{let r=ce.fromPath(s);return this.Zo(e,r).next(i=>{i||t.removeEntry(r,me.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(s=>{s?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return M.or([()=>M.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},Ih=class n{constructor(e,t){this.persistence=e,this.Xo=new Hn(s=>Ut(s.path),(s,r)=>s.isEqual(r)),this.garbageCollector=fD(this,t)}static Jo(e,t){return new n(e,t)}Wo(){}Go(e){return M.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(s=>t.next(r=>s+r))}Z_(e){let t=0;return this.Ri(e,s=>{t++}).next(()=>t)}Ri(e,t){return M.forEach(this.Xo,(s,r)=>this.eo(e,s,r).next(i=>i?M.resolve():t(r)))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0,r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(s++,i.removeEntry(a,me.min()))})).next(()=>i.apply(e)).next(()=>s)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),M.resolve()}removeTarget(e,t){let s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.Xo.set(s,e.currentSequenceNumber),M.resolve()}removeReference(e,t,s){return this.Xo.set(s,e.currentSequenceNumber),M.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),M.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Fu(e.data.value)),t}eo(e,t,s){return M.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let r=this.Xo.get(t);return M.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Xm=class{constructor(e){this.serializer=e}zr(e,t,s,r){let i=new Zu("createOrUpgrade",t);s<1&&r>=1&&((function(l){l.createObjectStore(fc)})(e),(function(l){l.createObjectStore(Ql,{keyPath:OS}),l.createObjectStore(Pn,{keyPath:Nw,autoIncrement:!0}).createIndex(ui,$w,{unique:!0}),l.createObjectStore(eo)})(e),Yw(e),(function(l){l.createObjectStore(ni)})(e));let a=M.resolve();return s<3&&r>=3&&(s!==0&&((function(l){l.deleteObjectStore(no),l.deleteObjectStore(to),l.deleteObjectStore(mi)})(e),Yw(e)),a=a.next(()=>(function(l){let c=l.store(mi),u={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:me.min().toTimestamp(),targetCount:0};return c.put(mh,u)})(i))),s<4&&r>=4&&(s!==0&&(a=a.next(()=>(function(l,c){return c.store(Pn).ni().next(B=>{l.deleteObjectStore(Pn),l.createObjectStore(Pn,{keyPath:Nw,autoIncrement:!0}).createIndex(ui,$w,{unique:!0});let f=c.store(Pn),m=B.map(g=>f.put(g));return M.waitFor(m)})})(e,i))),a=a.next(()=>{(function(l){l.createObjectStore(so,{keyPath:jS})})(e)})),s<5&&r>=5&&(a=a.next(()=>this.ea(i))),s<6&&r>=6&&(a=a.next(()=>((function(l){l.createObjectStore(Wl)})(e),this.ta(i)))),s<7&&r>=7&&(a=a.next(()=>this.na(i))),s<8&&r>=8&&(a=a.next(()=>this.ra(e,i))),s<9&&r>=9&&(a=a.next(()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(e)})),s<10&&r>=10&&(a=a.next(()=>this.ia(i))),s<11&&r>=11&&(a=a.next(()=>{(function(l){l.createObjectStore(Zh,{keyPath:zS})})(e),(function(l){l.createObjectStore(eB,{keyPath:qS})})(e)})),s<12&&r>=12&&(a=a.next(()=>{(function(l){let c=l.createObjectStore(tB,{keyPath:ZS});c.createIndex(Tm,ek,{unique:!1}),c.createIndex($D,tk,{unique:!1})})(e)})),s<13&&r>=13&&(a=a.next(()=>(function(l){let c=l.createObjectStore(ph,{keyPath:PS});c.createIndex(Su,LS),c.createIndex(kD,MS)})(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(ni))),s<14&&r>=14&&(a=a.next(()=>this._a(e,i))),s<15&&r>=15&&(a=a.next(()=>(function(l){l.createObjectStore(Qg,{keyPath:KS,autoIncrement:!0}).createIndex(_m,JS,{unique:!1}),l.createObjectStore(El,{keyPath:QS}).createIndex(RD,WS,{unique:!1}),l.createObjectStore(wl,{keyPath:YS}).createIndex(ND,XS,{unique:!1})})(e))),s<16&&r>=16&&(a=a.next(()=>{t.objectStore(El).clear()}).next(()=>{t.objectStore(wl).clear()})),s<17&&r>=17&&(a=a.next(()=>{(function(l){l.createObjectStore(Wg,{keyPath:nk})})(e)})),s<18&&r>=18&&vd()&&(a=a.next(()=>{t.objectStore(El).clear()}).next(()=>{t.objectStore(wl).clear()})),a}ta(e){let t=0;return e.store(ni).oi((s,r)=>{t+=gh(r)}).next(()=>{let s={byteSize:t};return e.store(Wl).put(vm,s)})}ea(e){let t=e.store(Ql),s=e.store(Pn);return t.ni().next(r=>M.forEach(r,i=>{let a=IDBKeyRange.bound([i.userId,hi],[i.userId,i.lastAcknowledgedBatchId]);return s.ni(ui,a).next(o=>M.forEach(o,l=>{te(l.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:l.batchId});let c=ri(this.serializer,l);return MD(e,i.userId,c).next(()=>{})}))}))}na(e){let t=e.store(no),s=e.store(ni);return e.store(mi).get(mh).next(r=>{let i=[];return s.oi((a,o)=>{let l=new Ae(a),c=(function(B){return[0,Ut(B)]})(l);i.push(t.get(c).next(u=>u?M.resolve():(B=>t.put({targetId:0,path:Ut(B),sequenceNumber:r.highestListenSequenceNumber}))(l)))}).next(()=>M.waitFor(i))})}ra(e,t){e.createObjectStore(Yl,{keyPath:US});let s=t.store(Yl),r=new ec,i=a=>{if(r.add(a)){let o=a.lastSegment(),l=a.popLast();return s.put({collectionId:o,parent:Ut(l)})}};return t.store(ni).oi({_i:!0},(a,o)=>{let l=new Ae(a);return i(l.popLast())}).next(()=>t.store(eo).oi({_i:!0},([a,o,l],c)=>{let u=Xn(o);return i(u.popLast())}))}ia(e){let t=e.store(to);return t.oi((s,r)=>{let i=fl(this.serializer,r),a=VD(this.serializer,i);return t.put(a)})}sa(e,t){let s=t.store(ni),r=[];return s.oi((i,a)=>{let o=t.store(ph),l=(function(B){return B.document?new ce(Ae.fromString(B.document.name).popFirst(5)):B.noDocument?ce.fromSegments(B.noDocument.path):B.unknownDocument?ce.fromSegments(B.unknownDocument.path):Be(36783)})(a).path.toArray(),c={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};r.push(o.put(c))}).next(()=>M.waitFor(r))}_a(e,t){let s=t.store(Pn),r=JD(this.serializer),i=new nc(Th.Jo,this.serializer.es);return s.ni().next(a=>{let o=new Map;return a.forEach(l=>{let c=o.get(l.userId)??_e();ri(this.serializer,l).keys().forEach(u=>c=c.add(u)),o.set(l.userId,c)}),M.forEach(o,(l,c)=>{let u=new Nt(c),B=wh.ns(this.serializer,u),f=i.getIndexManager(u),m=Eh.ns(u,this.serializer,f,i.referenceDelegate);return new _h(r,m,B,f).recalculateAndSaveOverlaysForDocumentKeys(new Xl(t,on.Lr),l).next()})})}};function Yw(n){n.createObjectStore(no,{keyPath:GS}).createIndex(Jg,HS,{unique:!0}),n.createObjectStore(to,{keyPath:"targetId"}).createIndex(xD,VS,{unique:!0}),n.createObjectStore(mi)}var ur="IndexedDbPersistence",cf=18e5,uf=5e3,hf="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",hk="main",Zm=class n{constructor(e,t,s,r,i,a,o,l,c,u,B=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=s,this.Kn=i,this.window=a,this.document=o,this.oa=c,this.aa=u,this.ua=B,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=f=>Promise.resolve(),!n.En())throw new Y(z.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Mm(this,r),this.Pa=t+hk,this.serializer=new Ch(l),this.Ia=new Ka(this.Pa,this.ua,new Xm(this.serializer)),this.ko=new Sm,this.Qo=new Lm(this.referenceDelegate,this.serializer),this.remoteDocumentCache=JD(this.serializer),this.Ko=new Am,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,u===!1&&Xt(ur,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Y(z.FAILED_PRECONDITION,hf);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new on(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Du(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if($r(e))return Z(ur,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return Z(ur,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return Bl(e).get(Ba).next(t=>M.resolve(this.ba(t)))}Sa(e){return Du(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,cf)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let s=yt(t,so);return s.ni().next(r=>{let i=this.Da(r,cf),a=r.filter(o=>i.indexOf(o)===-1);return M.forEach(a,o=>s.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?M.resolve(!0):Bl(e).get(Ba).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,uf)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new Y(z.FAILED_PRECONDITION,hf);return!1}}return!(!this.networkEnabled||!this.inForeground)||Du(e).ni().next(s=>this.Da(s,uf).find(r=>{if(this.clientId!==r.clientId){let i=!this.networkEnabled&&r.networkEnabled,a=!this.inForeground&&r.inForeground,o=this.networkEnabled===r.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&Z(ur,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[fc,so],e=>{let t=new Xl(e,on.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(s=>this.va(s.updateTimeMs,t)&&!this.Fa(s.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>Du(e).ni().next(t=>this.Da(t,cf).map(s=>s.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return Eh.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Pm(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return wh.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,s){Z(ur,"Starting transaction:",e);let r=t==="readonly"?"readonly":"readwrite",i=(function(l){return l===18?ik:l===17?LD:l===16?rk:l===15?Yg:l===14?PD:l===13?FD:l===12?sk:l===11?OD:void Be(60245)})(this.ua),a;return this.Ia.runTransaction(e,r,i,o=>(a=new Xl(o,this.$o?this.$o.next():on.Lr),t==="readwrite-primary"?this.pa(a).next(l=>!!l||this.ga(a)).next(l=>{if(!l)throw Xt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new Y(z.FAILED_PRECONDITION,hD);return s(a)}).next(l=>this.wa(a).next(()=>l)):this.$a(a).next(()=>s(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return Bl(e).get(Ba).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,uf)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new Y(z.FAILED_PRECONDITION,hf)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Bl(e).put(Ba,t)}static En(){return Ka.En()}ya(e){let t=Bl(e);return t.get(Ba).next(s=>this.ba(s)?(Z(ur,"Releasing primary lease."),t.delete(Ba)):M.resolve())}va(e,t){let s=Date.now();return!(e<s-t)&&(!(e>s)||(Xt(`Detected an update time that is in the future: ${e} > ${s}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;Dd()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return Z(ur,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Xt(ur,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){Xt("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function Bl(n){return yt(n,fc)}function Du(n){return yt(n,so)}function Bk(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}var eg=class n{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Ua=s,this.ka=r}static Qa(e,t){let s=_e(),r=_e();for(let i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new n(e,t.fromCache,s,r)}};function dk(n,e){return ce.comparator(n.key,e.key)}var tg=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Ah=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return Dd()?8:BD(Zo())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,s,r){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,r,s).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new tg;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,s,r){return mt(t)?M.resolve():s.documentReadCount<this.Wa?(Ca()<=ke.DEBUG&&Z("QueryEngine","SDK will not create cache indexes for query:",gl(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),M.resolve()):(Ca()<=ke.DEBUG&&Z("QueryEngine","Query:",gl(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.Ga*r?(Ca()<=ke.DEBUG&&Z("QueryEngine","The SDK decides to create cache indexes for query:",gl(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Tn(t))):M.resolve())}za(e,t){if(mt(t))return M.resolve(null);let s=t;if(Cw(s))return M.resolve(null);let r=Tn(s);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(s.limit!==null&&i===1&&(s=Rl(s,null,"F"),r=Tn(s)),this.indexManager.getDocumentsMatchingTarget(e,r).next(a=>{let o=_e(...a);return this.ja.getDocuments(e,o).next(l=>this.indexManager.getMinOffset(e,r).next(c=>{let u=this.Za(s,l);return this.Xa(s,u,o,c.readTime)?this.za(e,Rl(s,null,"F")):this.eu(e,u,s,c)}))})))}Ha(e,t,s,r){return(mt(t)?(function(a){for(let o of a.stages){if(o instanceof vr||o instanceof uh)return!1;if(o instanceof Ya){if(o.condition instanceof ih&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof yr&&o.condition._expr.params[0].fieldName===xa)continue;return!1}}return!0})(t):Cw(t))||r.isEqual(me.min())?M.resolve(null):this.ja.getDocuments(e,s).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,s,r)?M.resolve(null):(Ca()<=ke.DEBUG&&Z("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),xw(t)),this.eu(e,a,t,P1(r,xl)).next(o=>o))})}Za(e,t){let s,r;return mt(e)?(s=new Ue(dk),r=i=>nB(e,i)):(s=new Ue(Rg(e)),r=i=>zh(e,i)),t.forEach((i,a)=>{r(a)&&(s=s.add(a))}),s}Xa(e,t,s,r){if(mt(e))return(function(o){return o.stages.some(l=>l instanceof vr||l instanceof uh)})(e);if(e.limit===null)return!1;if(s.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}Ja(e,t,s){return Ca()<=ke.DEBUG&&Z("QueryEngine","Using full collection scan to execute query:",xw(t)),this.ja.getDocumentsMatchingQuery(e,t,kn.min(),s)}eu(e,t,s,r){return this.ja.getDocumentsMatchingQuery(e,s,r).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};var Zg="LocalStore",fk=3e8,ng=class{constructor(e,t,s,r){this.persistence=e,this.tu=t,this.serializer=r,this.nu=new et(we),this.ru=new Hn(i=>Xh(i),Kg),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(s)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new _h(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function QD(n,e,t,s){return new ng(n,e,t,s)}async function WD(n,e){let t=De(n);return await t.persistence.runTransaction("Handle user change","readonly",s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next(i=>(r=i,t._u(e),t.mutationQueue.getAllMutationBatches(s))).next(i=>{let a=[],o=[],l=_e();for(let c of r){a.push(c.batchId);for(let u of c.mutations)l=l.add(u.key)}for(let c of i){o.push(c.batchId);for(let u of c.mutations)l=l.add(u.key)}return t.localDocuments.getDocuments(s,l).next(c=>({ou:c,removedBatchIds:a,addedBatchIds:o}))})})}function pk(n,e){let t=De(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",s=>{let r=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(o,l,c,u){let B=c.batch,f=B.keys(),m=M.resolve();return f.forEach(g=>{m=m.next(()=>u.getEntry(l,g)).next(w=>{let y=c.docVersions.get(g);te(y!==null,48541),w.version.compareTo(y)<0&&(B.applyToRemoteDocument(w,c),w.isValidDocument()&&(w.setReadTime(c.commitVersion),u.addEntry(w)))})}),m.next(()=>o.mutationQueue.removeMutationBatch(l,B))})(t,s,e,i).next(()=>i.apply(s)).next(()=>t.mutationQueue.performConsistencyCheck(s)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(o){let l=_e();for(let c=0;c<o.mutationResults.length;++c)o.mutationResults[c].transformResults.length>0&&(l=l.add(o.batch.mutations[c].key));return l})(e))).next(()=>t.localDocuments.getDocuments(s,r))})}function YD(n){let e=De(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function mk(n,e){let t=De(n),s=e.snapshotVersion,r=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});r=t.nu;let o=[];e.targetChanges.forEach((u,B)=>{let f=r.get(B);if(!f)return;o.push(t.Qo.removeMatchingKeys(i,u.removedDocuments,B).next(()=>t.Qo.addMatchingKeys(i,u.addedDocuments,B)));let m=f.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(B)!==null?m=m.withResumeToken(Qe.EMPTY_BYTE_STRING,me.min()).withLastLimboFreeSnapshotVersion(me.min()):u.resumeToken.approximateByteSize()>0&&(m=m.withResumeToken(u.resumeToken,s)),r=r.insert(B,m),(function(w,y,x){return w.resumeToken.approximateByteSize()===0||y.snapshotVersion.toMicroseconds()-w.snapshotVersion.toMicroseconds()>=fk?!0:x.addedDocuments.size+x.modifiedDocuments.size+x.removedDocuments.size>0})(f,m,u)&&o.push(t.Qo.updateTargetData(i,m))});let l=Et(),c=_e();if(e.documentUpdates.forEach(u=>{e.resolvedLimboDocuments.has(u)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,u))}),o.push(gk(i,a,e.documentUpdates).next(u=>{l=u.au,c=u.uu})),!s.isEqual(me.min())){let u=t.Qo.getLastRemoteSnapshotVersion(i).next(B=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,s));o.push(u)}return M.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,l,c)).next(()=>l)}).then(i=>(t.nu=r,i))}function gk(n,e,t){let s=_e(),r=_e();return t.forEach(i=>s=s.add(i)),e.getEntries(n,s).next(i=>{let a=Et();return t.forEach((o,l)=>{let c=i.get(o);l.isFoundDocument()!==c.isFoundDocument()&&(r=r.add(o)),l.isNoDocument()&&l.version.isEqual(me.min())?(e.removeEntry(o,l.readTime),a=a.insert(o,l)):!c.isValidDocument()||l.version.compareTo(c.version)>0||l.version.compareTo(c.version)===0&&c.hasPendingWrites?(e.addEntry(l),a=a.insert(o,l)):Z(Zg,"Ignoring outdated watch update for ",o,". Current version:",c.version," Watch version:",l.version)}),{au:a,uu:r}})}function Ck(n,e){let t=De(n);return t.persistence.runTransaction("Get next mutation batch","readonly",s=>(e===void 0&&(e=hi),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e)))}function bk(n,e){let t=De(n);return t.persistence.runTransaction("Allocate target","readwrite",s=>{let r;return t.Qo.getTargetData(s,e).next(i=>i?(r=i,M.resolve(r)):t.Qo.allocateTargetId(s).next(a=>(r=new $i(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.Qo.addTargetData(s,r).next(()=>r))))}).then(s=>{let r=t.nu.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.nu=t.nu.insert(s.targetId,s),t.ru.set(e,s.targetId)),s})}async function sg(n,e,t){let s=De(n),r=s.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,a=>s.persistence.referenceDelegate.removeTarget(a,r))}catch(a){if(!$r(a))throw a;Z(Zg,`Failed to update sequence numbers for target ${e}: ${a}`)}s.nu=s.nu.remove(e),s.ru.delete(r.target)}function Xw(n,e,t){let s=De(n),r=me.min(),i=_e();return s.persistence.runTransaction("Execute query","readwrite",a=>(function(l,c,u){let B=De(l),f=B.ru.get(u);return f!==void 0?M.resolve(B.nu.get(f)):B.Qo.getTargetData(c,u)})(s,a,mt(e)?e:Tn(e)).next(o=>{if(o)return r=o.lastLimboFreeSnapshotVersion,s.Qo.getMatchingKeysForTargetId(a,o.targetId).next(l=>{i=l})}).next(()=>s.tu.getDocumentsMatchingQuery(a,e,t?r:me.min(),t?i:_e())).next(o=>(Ek(s,o),{documents:o,cu:i})))}function Ek(n,e){e.forEach((t,s)=>{let r=s.key.getCollectionGroup(),i=n.iu.get(r)||me.min();s.readTime.compareTo(i)>0&&n.iu.set(r,s.readTime)})}var rg=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(Xt(t),this.Au=!1):Z("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};var rs="RemoteStore",ig=class{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Ar(1e3),this.xu=new Ar(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{s.enqueueAndForget(async()=>{Gi(this)&&(Z(rs,"Restarting streams for network reachability change."),await(async function(l){let c=De(l);c.vu.add(4),await pc(c),c.Fu.set("Unknown"),c.vu.delete(4),await sB(c)})(this))})}),this.Fu=new rg(s,r)}};async function sB(n){if(Gi(n))for(let e of n.Du)await e(!0)}async function pc(n){for(let e of n.Du)await e(!1)}function ag(n,e){return n.wu.get(e)||void 0}function XD(n,e){let t=De(n),s=ag(t,e.targetId);if(s!==void 0&&t.yu.has(s))return;let r=(function(o,l){let c=ag(o,l);c!==void 0&&o.bu.delete(c);let u=(function(f,m){return m%2!=0?f.xu.next():f.Su.next()})(o,l);return o.wu.set(l,u),o.bu.set(u,l),u})(t,e.targetId);Z(rs,"remoteStoreListen mapping SDK target ID to remote",e.targetId,r);let i=new $i(e.target,r,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(r,i),sC(t)?nC(t):co(t).cr()&&tC(t,i)}function eC(n,e){let t=De(n),s=co(t),r=ag(t,e);Z(rs,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,r),t.yu.delete(r),t.wu.delete(e),t.bu.delete(r),s.cr()&&ZD(t,r),t.yu.size===0&&(s.cr()?s.hr():Gi(t)&&t.Fu.set("Unknown"))}function tC(n,e){if(n.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(me.min())>0){let t=n.bu.get(e.targetId);if(t===void 0)return void Z(rs,"SDK target ID not found for remote ID: "+e.targetId);let s=n.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(s)}co(n).wr(e)}function ZD(n,e){n.Ou.st(e),co(n).br(e)}function nC(n){n.Ou=new Rf({getRemoteKeysForTarget:e=>{let t=n.bu.get(e);return t!==void 0?n.remoteSyncer.getRemoteKeysForTarget(t):_e()},Nt:e=>n.yu.get(e)||null,vt:()=>n.datastore.serializer.databaseId}),co(n).start(),n.Fu.Vu()}function sC(n){return Gi(n)&&!co(n).ur()&&n.yu.size>0}function Gi(n){return De(n).vu.size===0}function ev(n){n.Ou=void 0}async function wk(n){n.Fu.set("Online")}async function yk(n){n.yu.forEach((e,t)=>{tC(n,e)})}async function Dk(n,e){ev(n),sC(n)?(n.Fu.mu(e),nC(n)):n.Fu.set("Unknown")}async function vk(n,e,t){if(n.Fu.set("Online"),e instanceof Hu&&e.state===2&&e.cause)try{await(async function(r,i){let a=i.cause;for(let o of i.targetIds){if(r.yu.has(o)){let l=r.bu.get(o);l!==void 0&&(await r.remoteSyncer.rejectListen(l,a),r.wu.delete(l),r.bu.delete(o)),r.yu.delete(o)}r.Ou.removeTarget(o)}})(n,e)}catch(s){Z(rs,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Sh(n,s)}else if(e instanceof Aa?n.Ou.It(e):e instanceof Gu?n.Ou.yt(e):n.Ou.Vt(e),!t.isEqual(me.min()))try{let s=await YD(n.localStore);t.compareTo(s)>=0&&await(function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((c,u)=>{if(c.resumeToken.approximateByteSize()>0){let B=i.yu.get(u);B&&i.yu.set(u,B.withResumeToken(c.resumeToken,a))}}),o.targetMismatches.forEach((c,u)=>{let B=i.yu.get(c);if(!B)return;i.yu.set(c,B.withResumeToken(Qe.EMPTY_BYTE_STRING,B.snapshotVersion)),ZD(i,c);let f=new $i(B.target,c,u,B.sequenceNumber);tC(i,f)});let l=(function(u,B){let f=new Map;B.targetChanges.forEach((g,w)=>{let y=u.bu.get(w);y!==void 0&&f.set(y,g)});let m=new et(we);return B.targetMismatches.forEach((g,w)=>{let y=u.bu.get(g);y!==void 0&&(m=m.insert(y,w))}),new Nl(B.snapshotVersion,f,m,B.documentUpdates,B.augmentedDocumentUpdates,B.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(s){Z(rs,"Failed to raise snapshot:",s),await Sh(n,s)}}async function Sh(n,e,t){if(!$r(e))throw e;n.vu.add(1),await pc(n),n.Fu.set("Offline"),t||(t=()=>YD(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{Z(rs,"Retrying IndexedDB access"),await t(),n.vu.delete(1),await sB(n)})}function tv(n,e){return e().catch(t=>Sh(n,t,e))}async function mc(n){let e=De(n),t=Sr(e),s=e.gu.length>0?e.gu[e.gu.length-1].batchId:hi;for(;_k(e);)try{let r=await Ck(e.localStore,s);if(r===null){e.gu.length===0&&t.hr();break}s=r.batchId,Tk(e,r)}catch(r){await Sh(e,r)}nv(e)&&sv(e)}function _k(n){return Gi(n)&&n.gu.length<10}function Tk(n,e){n.gu.push(e);let t=Sr(n);t.cr()&&t.Sr&&t.vr(e.mutations)}function nv(n){return Gi(n)&&!Sr(n).ur()&&n.gu.length>0}function sv(n){Sr(n).start()}async function Ik(n){Sr(n).Fr()}async function Ak(n){let e=Sr(n);for(let t of n.gu)e.vr(t.mutations)}async function Sk(n,e,t){let s=n.gu.shift(),r=Dm.from(s,e,t);await tv(n,()=>n.remoteSyncer.applySuccessfulWrite(r)),await mc(n)}async function kk(n,e){e&&Sr(n).Sr&&await(async function(s,r){if((function(a){return zy(a)&&a!==z.ABORTED})(r.code)){let i=s.gu.shift();Sr(s).Er(),await tv(s,()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r)),await mc(s)}})(n,e),nv(n)&&sv(n)}async function Zw(n,e){let t=De(n);t.asyncQueue.verifyOperationInProgress(),Z(rs,"RemoteStore received new credentials");let s=Gi(t);t.vu.add(3),await pc(t),s&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await sB(t)}async function xk(n,e){let t=De(n);e?(t.vu.delete(2),await sB(t)):e||(t.vu.add(2),await pc(t),t.Fu.set("Unknown"))}function co(n){return n.Mu||(n.Mu=(function(t,s,r){let i=De(t);return i.Mr(),new qf(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{gn:wk.bind(null,n),wn:yk.bind(null,n),Sn:Dk.bind(null,n),yr:vk.bind(null,n)}),n.Du.push(async e=>{e?(n.Mu.Er(),sC(n)?nC(n):n.Fu.set("Unknown")):(await n.Mu.stop(),ev(n))})),n.Mu}function Sr(n){return n.Nu||(n.Nu=(function(t,s,r){let i=De(t);return i.Mr(),new Kf(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{gn:()=>Promise.resolve(),wn:Ik.bind(null,n),Sn:kk.bind(null,n),Dr:Ak.bind(null,n),Cr:Sk.bind(null,n)}),n.Du.push(async e=>{e?(n.Nu.Er(),await mc(n)):(await n.Nu.stop(),n.gu.length>0&&(Z(rs,`Stopping write stream with ${n.gu.length} pending writes`),n.gu=[]))})),n.Nu}var kh=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):Xt("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var og=class n{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new In,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){let a=Date.now()+s,o=new n(e,t,a,r,i);return o.start(s),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Y(z.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function rC(n,e){if(Xt("AsyncQueue",`${e}: ${n}`),$r(n))return new Y(z.UNAVAILABLE,`${e}: ${n}`);throw n}var yl="IndexBackfiller",lg=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){Z(yl,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();Z(yl,`Documents written: ${t}`)}catch(t){$r(t)?Z(yl,"Ignoring IndexedDB error during index backfill: ",t):await Li(t)}await this.Ju(6e4)})}},cg=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let s=new Set,r=t,i=!0;return M.doWhile(()=>i===!0&&r>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!s.has(a))return Z(yl,`Processing collection: ${a}`),this.Xu(e,a,r).next(o=>{r-=o,s.add(a)});i=!1})).next(()=>t-r)}Xu(e,t,s){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(r=>this.localStore.localDocuments.getNextDocuments(e,t,r,s).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(r,i)).next(o=>(Z(yl,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let s=e;return t.changes.forEach((r,i)=>{let a=Uy(i);Ag(a,s)>0&&(s=a)}),new kn(s.readTime,s.documentKey,Math.max(t.batchId,e.largestBatchId))}};var xh=class{constructor(){this.activeTargetIds=K1()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Rh=class{constructor(){this.Qc=new xh,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,s){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new xh,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};function Rk(){return typeof window<"u"?window:null}function xu(){return typeof document<"u"?document:null}var sc=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||ce.comparator(t.key,s.key):(t,s)=>ce.comparator(t.key,s.key),this.keyedMap=Ea(),this.sortedSet=new et(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,s)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let s=new n;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}};var Nh=class{constructor(){this.Kc=new et(ce.comparator)}track(e){let t=e.doc.key,s=this.Kc.get(t);s?e.type!==0&&s.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&s.type!==1?this.Kc=this.Kc.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.Kc=this.Kc.remove(t):e.type===1&&s.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):Be(63341,{Bt:e,Wc:s}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,s)=>{e.push(s)}),e}},ro=class n{constructor(e,t,s,r,i,a,o,l,c){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=l,this.hasCachedResults=c}static fromInitialDocuments(e,t,s,r,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new n(e,t,sc.emptySet(t),a,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Yh(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}};var ug=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},hg=class{constructor(){this.queries=ey(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,s){let r=De(t),i=r.queries;r.queries=ey(),i.forEach((a,o)=>{for(let l of o.zc)l.onError(s)})})(this,new Y(z.ABORTED,"Firestore shutting down"))}};function ey(){return new Hn(n=>AD(n),Yh)}async function rv(n,e){let t=De(n),s=3,r=e.query,i=t.queries.get(r);i?!i.Hc()&&e.Jc()&&(s=2):(i=new ug,s=e.Jc()?0:1);try{switch(s){case 0:i.jc=await t.onListen(r,!0);break;case 1:i.jc=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(a){let o=rC(a,`Initialization of query '${mt(e.query)?vs(e.query):gl(e.query)}' failed`);return void e.onError(o)}t.queries.set(r,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&iC(t)}async function iv(n,e){let t=De(n),s=e.query,r=3,i=t.queries.get(s);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?r=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function Nk(n,e){let t=De(n),s=!1;for(let r of e){let i=r.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(r)&&(s=!0);a.jc=r}}s&&iC(t)}function $k(n,e,t){let s=De(n),r=s.queries.get(e);if(r)for(let i of r.zc)i.onError(t);s.queries.delete(e)}function iC(n){n.Yc.forEach(e=>{e.next()})}var Bg;(function(n){n.Default="default",n.Cache="cache"})(Bg||(Bg={}));var $h=class{constructor(e,t,s){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=s||{}}Xc(e){if(!this.options.includeMetadataChanges){let s=[];for(let r of e.docChanges)r.type!==3&&s.push(r);e=new ro(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let s=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=ro.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Bg.Cache}};var Oh=class{constructor(e){this.key=e}},Fh=class{constructor(e){this.key=e}},dg=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=_e(),this.mutatedKeys=_e(),this.Rl=mt(e)?Vm(e):Rg(e),this.Al=new sc(this.Rl)}get Vl(){return this.Tl}dl(e,t){let s=t?t.fl:new Nh,r=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=r,o=!1,[l,c]=this.ml(this.query,r);e.inorderTraversal((B,f)=>{let m=r.get(B),g=KD(this.query,f)?f:null,w=!!m&&this.mutatedKeys.has(m.key),y=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),x=!1;m&&g?m.data.isEqual(g.data)?w!==y&&(s.track({type:3,doc:g}),x=!0):this.pl(m,g)||(s.track({type:2,doc:g}),x=!0,(l&&this.Rl(g,l)>0||c&&this.Rl(g,c)<0)&&(o=!0)):!m&&g?(s.track({type:0,doc:g}),x=!0):m&&!g&&(s.track({type:1,doc:m}),x=!0,(l||c)&&(o=!0)),x&&(g?(a=a.add(g),i=y?i.add(B):i.delete(B)):(a=a.delete(B),i=i.delete(B)))});let u=this.gl(this.query);if(u)if(mt(this.query)){let B=[];a.forEach(g=>B.push(g));let f=qD(this.query,B),m=new sc(Vm(this.query));for(let g of f)m=m.add(g);a.forEach(g=>{m.has(g.key)||(i=i.delete(g.key),s.track({type:1,doc:g}))}),a=m}else{let B=this.yl(this.query);for(;a.size>u;){let f=B==="F"?a.last():a.first();a=a.delete(f.key),i=i.delete(f.key),s.track({type:1,doc:f})}}return{Al:a,fl:s,Xa:o,mutatedKeys:i}}gl(e){return mt(e)?lf(e)?.limit:e.limit||void 0}yl(e){if(mt(e)){let t=lf(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(mt(e)){let s=lf(e)?.limit;return[t.size===s?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((u,B)=>(function(m,g){let w=y=>{switch(y){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Be(20277,{Bt:y})}};return w(m)-w(g)})(u.type,B.type)||this.Rl(u.doc,B.doc)),this.wl(s),r=r??!1;let o=t&&!r?this.bl():[],l=this.Il.size===0&&this.current&&!r?1:0,c=l!==this.Pl;return this.Pl=l,a.length!==0||c?{snapshot:new ro(this.query,e.Al,i,a,e.mutatedKeys,l===0,c,!1,!!s&&s.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Nh,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=_e(),this.Al.forEach(s=>{this.xl(s.key)&&(this.Il=this.Il.add(s.key))});let t=[];return e.forEach(s=>{this.Il.has(s)||t.push(new Fh(s))}),this.Il.forEach(s=>{e.has(s)||t.push(new Oh(s))}),t}vl(e){this.Tl=e.cu,this.Il=_e();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return ro.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},aC="SyncEngine",fg=class{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}},pg=class{constructor(e){this.key=e,this.Cl=!1}},mg=class{constructor(e,t,s,r,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new Hn(o=>AD(o),Yh),this.Ml=new Map,this.Nl=new Set,this.Bl=new et(ce.comparator),this.Ll=new Map,this.$l=new tc,this.Ul={},this.kl=new Map,this.Ql=Ar.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function Ok(n,e,t=!0){let s=hv(n),r,i=s.Ol.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.Dl()):r=await av(s,e,t,!0),r}async function Fk(n,e){let t=hv(n);await av(t,e,!0,!1)}async function av(n,e,t,s){let r=await bk(n.localStore,mt(e)?e:Tn(e)),i=r.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t),o;return s&&(o=await Pk(n,e,i,a==="current",r.resumeToken)),n.isPrimaryClient&&t&&XD(n.remoteStore,r),o}async function Pk(n,e,t,s,r){n.Kl=(B,f,m)=>(async function(w,y,x,F){let S=y.view.dl(x);S.Xa&&(S=await Xw(w.localStore,y.query,!1).then(({documents:I})=>y.view.dl(I,S)));let V=F&&F.targetChanges.get(y.targetId),X=F&&F.targetMismatches.get(y.targetId)!=null,H=y.view.applyChanges(S,w.isPrimaryClient,V,X);return ny(w,y.targetId,H.Sl),H.snapshot})(n,B,f,m);let i=await Xw(n.localStore,e,!0),a=new dg(e,i.cu),o=a.dl(i.documents),l=$l.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),c=a.applyChanges(o,n.isPrimaryClient,l);ny(n,t,c.Sl);let u=new fg(e,t,a);return n.Ol.set(e,u),n.Ml.has(t)?n.Ml.get(t).push(e):n.Ml.set(t,[e]),c.snapshot}async function Lk(n,e,t){let s=De(n),r=s.Ol.get(e),i=s.Ml.get(r.targetId);if(i.length>1)return s.Ml.set(r.targetId,i.filter(a=>!Yh(a,e))),void s.Ol.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await sg(s.localStore,r.targetId,!1).then(()=>{s.sharedClientState.clearQueryState(r.targetId),t&&eC(s.remoteStore,r.targetId),gg(s,r.targetId)}).catch(Li)):(gg(s,r.targetId),await sg(s.localStore,r.targetId,!0))}async function Mk(n,e){let t=De(n),s=t.Ol.get(e),r=t.Ml.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),eC(t.remoteStore,s.targetId))}async function Vk(n,e,t){let s=Bv(n);try{let r=await(function(a,o){let l=De(a),c=Je.now(),u=o.reduce((m,g)=>m.add(g.key),_e()),B,f;return l.persistence.runTransaction("Locally write mutations","readwrite",m=>{let g=Et(),w=_e();return l.su.getEntries(m,u).next(y=>{g=y,g.forEach((x,F)=>{F.isValidDocument()||(w=w.add(x))})}).next(()=>l.localDocuments.getOverlayedDocuments(m,g)).next(y=>{B=y;let x=[];for(let F of o){let S=O1(F,B.get(F.key).overlayedDocument);S!=null&&x.push(new Gn(F.key,S,xy(S.value.mapValue),ot.exists(!0)))}return l.mutationQueue.addMutationBatch(m,c,x,o)}).next(y=>{f=y;let x=y.applyToLocalDocumentSet(B,w);return l.documentOverlayCache.saveOverlays(m,y.batchId,x)})}).then(()=>({batchId:f.batchId,changes:Jy(B)}))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(a,o,l){let c=a.Ul[a.currentUser.toKey()];c||(c=new et(we)),c=c.insert(o,l),a.Ul[a.currentUser.toKey()]=c})(s,r.batchId,t),await gc(s,r.changes),await mc(s.remoteStore)}catch(r){let i=rC(r,"Failed to persist write");t.reject(i)}}async function ov(n,e){let t=De(n);try{let s=await mk(t.localStore,e);e.targetChanges.forEach((r,i)=>{let a=t.Ll.get(i);a&&(te(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?a.Cl=!0:r.modifiedDocuments.size>0?te(a.Cl,14607):r.removedDocuments.size>0&&(te(a.Cl,42227),a.Cl=!1))}),await gc(t,s,e)}catch(s){await Li(s)}}function ty(n,e,t){let s=De(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){let r=[];s.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&r.push(o.snapshot)}),(function(a,o){let l=De(a);l.onlineState=o;let c=!1;l.queries.forEach((u,B)=>{for(let f of B.zc)f.Zc(o)&&(c=!0)}),c&&iC(l)})(s.eventManager,e),r.length&&s.Fl.yr(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function Gk(n,e,t){let s=De(n);s.sharedClientState.updateQueryState(e,"rejected",t);let r=s.Ll.get(e),i=r&&r.key;if(i){let a=new et(ce.comparator);a=a.insert(i,wt.newNoDocument(i,me.min()));let o=_e().add(i),l=new Nl(me.min(),new Map,new et(we),a,Et(),o);await ov(s,l),s.Bl=s.Bl.remove(i),s.Ll.delete(e),oC(s)}else await sg(s.localStore,e,!1).then(()=>gg(s,e,t)).catch(Li)}async function Hk(n,e){let t=De(n),s=e.batch.batchId;try{let r=await pk(t.localStore,e);cv(t,s,null),lv(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await gc(t,r)}catch(r){await Li(r)}}async function Uk(n,e,t){let s=De(n);try{let r=await(function(a,o){let l=De(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",c=>{let u;return l.mutationQueue.lookupMutationBatch(c,o).next(B=>(te(B!==null,37113),u=B.keys(),l.mutationQueue.removeMutationBatch(c,B))).next(()=>l.mutationQueue.performConsistencyCheck(c)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(c,u,o)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(c,u)).next(()=>l.localDocuments.getDocuments(c,u))})})(s.localStore,e);cv(s,e,t),lv(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await gc(s,r)}catch(r){await Li(r)}}function lv(n,e){(n.kl.get(e)||[]).forEach(t=>{t.resolve()}),n.kl.delete(e)}function cv(n,e,t){let s=De(n),r=s.Ul[s.currentUser.toKey()];if(r){let i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ul[s.currentUser.toKey()]=r}}function gg(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let s of n.Ml.get(e))n.Ol.delete(s),t&&n.Fl.Wl(s,t);n.Ml.delete(e),n.isPrimaryClient&&n.$l.mo(e).forEach(s=>{n.$l.containsKey(s)||uv(n,s)})}function uv(n,e){n.Nl.delete(e.path.canonicalString());let t=n.Bl.get(e);t!==null&&(eC(n.remoteStore,t),n.Bl=n.Bl.remove(e),n.Ll.delete(t),oC(n))}function ny(n,e,t){for(let s of t)s instanceof Oh?(n.$l.addReference(s.key,e),jk(n,s)):s instanceof Fh?(Z(aC,"Document no longer in limbo: "+s.key),n.$l.removeReference(s.key,e),n.$l.containsKey(s.key)||uv(n,s.key)):Be(19791,{Gl:s})}function jk(n,e){let t=e.key,s=t.path.canonicalString();n.Bl.get(t)||n.Nl.has(s)||(Z(aC,"New document in limbo: "+t),n.Nl.add(s),oC(n))}function oC(n){for(;n.Nl.size>0&&n.Bl.size<n.maxConcurrentLimboResolutions;){let e=n.Nl.values().next().value;n.Nl.delete(e);let t=new ce(Ae.fromString(e)),s=n.Ql.next();n.Ll.set(s,new pg(t)),n.Bl=n.Bl.insert(t,s),XD(n.remoteStore,new $i(Tn(oo(t.path)),s,"TargetPurposeLimboResolution",on.Lr))}}async function gc(n,e,t){let s=De(n),r=[],i=[],a=[];s.Ol.isEmpty()||(s.Ol.forEach((o,l)=>{a.push(s.Kl(l,e,t).then(c=>{if((c||t)&&s.isPrimaryClient){let u=c?!c.fromCache:t?.targetChanges.get(l.targetId)?.current;s.sharedClientState.updateQueryState(l.targetId,u?"current":"not-current")}if(c){r.push(c);let u=eg.Qa(l.targetId,c);i.push(u)}}))}),await Promise.all(a),s.Fl.yr(r),await(async function(l,c){let u=De(l);try{await u.persistence.runTransaction("notifyLocalViewChanges","readwrite",B=>M.forEach(c,f=>M.forEach(f.Ua,m=>u.persistence.referenceDelegate.addReference(B,f.targetId,m)).next(()=>M.forEach(f.ka,m=>u.persistence.referenceDelegate.removeReference(B,f.targetId,m)))))}catch(B){if(!$r(B))throw B;Z(Zg,"Failed to update sequence numbers: "+B)}for(let B of c){let f=B.targetId;if(!B.fromCache){let m=u.nu.get(f),g=m.snapshotVersion,w=m.withLastLimboFreeSnapshotVersion(g);u.nu=u.nu.insert(f,w)}}})(s.localStore,i))}async function zk(n,e){let t=De(n);if(!t.currentUser.isEqual(e)){Z(aC,"User change. New user:",e.toKey());let s=await WD(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(o=>{o.forEach(l=>{l.reject(new Y(z.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await gc(t,s.ou)}}function qk(n,e){let t=De(n),s=t.Ll.get(e);if(s&&s.Cl)return _e().add(s.key);{let r=_e(),i=t.Ml.get(e);if(!i)return r;for(let a of i??[]){let o=t.Ol.get(a);r=r.unionWith(o.view.Vl)}return r}}function hv(n){let e=De(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=ov.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=qk.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Gk.bind(null,e),e.Fl.yr=Nk.bind(null,e.eventManager),e.Fl.Wl=$k.bind(null,e.eventManager),e}function Bv(n){let e=De(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Hk.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Uk.bind(null,e),e}var kr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=qh(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return QD(this.persistence,new Ah,e.initialUser,this.serializer)}Hl(e){return new nc(Th.Jo,this.serializer)}zl(e){return new Rh}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};kr.provider={build:()=>new kr};var Ph=class extends kr{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){te(this.persistence.referenceDelegate instanceof Ih,46915);let s=this.persistence.referenceDelegate.garbageCollector;return new eh(s,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?an.withCacheSize(this.cacheSizeBytes):an.DEFAULT;return new nc(s=>Ih.Jo(s,t),this.serializer)}},Lh=class extends kr{constructor(e,t,s){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=s,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await Bv(this.Xl.syncEngine),await mc(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return QD(this.persistence,new Ah,e.initialUser,this.serializer)}Yl(e,t){let s=this.persistence.referenceDelegate.garbageCollector;return new eh(s,e.asyncQueue,t)}Zl(e,t){let s=new cg(t,this.persistence);return new lg(e.asyncQueue,s)}Hl(e){let t=Bk(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),s=this.cacheSizeBytes!==void 0?an.withCacheSize(this.cacheSizeBytes):an.DEFAULT;return new Zm(this.synchronizeTabs,t,e.clientId,s,e.asyncQueue,Rk(),xu(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new Rh}};var Pi=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>ty(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=zk.bind(null,this.syncEngine),await xk(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new hg})()}createDatastore(e){let t=qh(e.databaseInfo.databaseId),s=uS(e.databaseInfo);return hS(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,a,o){return new ig(s,r,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,t=>ty(this.syncEngine,t,0),(function(){return Qu.En()?new Qu:new Hf})())}createSyncEngine(e,t){return(function(r,i,a,o,l,c,u){let B=new mg(r,i,a,o,l,c);return u&&(B.ql=!0),B})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let s=De(t);Z(rs,"RemoteStore shutting down."),s.vu.add(5),await pc(s),s.Cu.shutdown(),s.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Pi.provider={build:()=>new Pi};var Cg=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Y(z.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(r,i){let a=De(r),o={documents:i.map(B=>Ha(a.serializer,B))},l=await a.fn("BatchGetDocuments",a.serializer.databaseId,Ae.emptyPath(),o,i.length),c=new Map;l.forEach(B=>{let f=tS(a.serializer,B);c.set(f.key.toString(),f)});let u=[];return i.forEach(B=>{let f=c.get(B.toString());te(!!f,55234,{key:B}),u.push(f)}),u})(this.datastore,e);return t.forEach(s=>this.recordVersion(s)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(s){this.lastTransactionError=s}this.writtenDocs.add(e.toString())}delete(e){this.write(new Ns(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,s)=>{let r=ce.fromPath(s);this.mutations.push(new kl(r,this.precondition(r)))}),await(async function(s,r){let i=De(s),a={writes:r.map(o=>Ol(i.serializer,o))};await i.Rn("Commit",i.serializer.databaseId,Ae.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw Be(50498,{eE:e.constructor.name});t=me.min()}let s=this.readVersions.get(e.key.toString());if(s){if(!t.isEqual(s))throw new Y(z.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(me.min())?ot.exists(!1):ot.updateTime(t):ot.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(me.min()))throw new Y(z.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ot.updateTime(t)}return ot.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};var bg=class{constructor(e,t,s,r,i){this.asyncQueue=e,this.datastore=t,this.options=s,this.updateFunction=r,this.deferred=i,this.tE=s.maxAttempts,this.ar=new Pl(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new Cg(this.datastore),t=this.iE(e);t&&t.then(s=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(s)}).catch(r=>{this.sE(r)}))}).catch(s=>{this.sE(s)})})}iE(e){try{let t=this.updateFunction(e);return!cc(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!zy(t)}return!1}};var xr="FirestoreClient",Eg=class{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this._databaseInfo=r,this.user=Nt.UNAUTHENTICATED,this.clientId=Sa.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,async a=>{Z(xr,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(s,a=>(Z(xr,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new In;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let s=rC(t,"Failed to shutdown persistence");e.reject(s)}}),e.promise}};async function Bf(n,e){n.asyncQueue.verifyOperationInProgress(),Z(xr,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener(async r=>{s.isEqual(r)||(await WD(e.localStore,r),s=r)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function sy(n,e){n.asyncQueue.verifyOperationInProgress();let t=await Kk(n);Z(xr,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(s=>Zw(e.remoteStore,s)),n.setAppCheckTokenChangeListener((s,r)=>Zw(e.remoteStore,r)),n._onlineComponents=e}async function Kk(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){Z(xr,"Using user provided OfflineComponentProvider");try{await Bf(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===z.FAILED_PRECONDITION||r.code===z.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Vn("Error using user provided cache. Falling back to memory cache: "+t),await Bf(n,new kr)}}else Z(xr,"Using default OfflineComponentProvider"),await Bf(n,new Ph(void 0));return n._offlineComponents}async function lC(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(Z(xr,"Using user provided OnlineComponentProvider"),await sy(n,n._uninitializedComponentsProvider._online)):(Z(xr,"Using default OnlineComponentProvider"),await sy(n,new Pi))),n._onlineComponents}function Jk(n){return lC(n).then(e=>e.syncEngine)}function Qk(n){return lC(n).then(e=>e.datastore)}async function wg(n){let e=await lC(n),t=e.eventManager;return t.onListen=Ok.bind(null,e.syncEngine),t.onUnlisten=Lk.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Fk.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Mk.bind(null,e.syncEngine),t}function dv(n,e,t,s){let r=new kh(s),i=new $h(e,r,t);return n.asyncQueue.enqueueAndForget(async()=>rv(await wg(n),i)),()=>{r.Lu(),n.asyncQueue.enqueueAndForget(async()=>iv(await wg(n),i))}}function fv(n,e,t={}){let s=new In;return n.asyncQueue.enqueueAndForget(async()=>(function(i,a,o,l,c){let u=new kh({next:f=>{u.Lu(),a.enqueueAndForget(()=>iv(i,B));let m=f.docs.has(o);!m&&f.fromCache?c.reject(new Y(z.UNAVAILABLE,"Failed to get document because the client is offline.")):m&&f.fromCache&&l&&l.source==="server"?c.reject(new Y(z.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):c.resolve(f)},error:f=>c.reject(f)}),B=new $h(oo(o.path),u,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return rv(i,B)})(await wg(n),n.asyncQueue,e,t,s)),s.promise}function pv(n,e){let t=new In;return n.asyncQueue.enqueueAndForget(async()=>Vk(await Jk(n),e,t)),t.promise}function mv(n,e,t){let s=new In;return n.asyncQueue.enqueueAndForget(async()=>{let r=await Qk(n);new bg(n.asyncQueue,r,t,e,s).nE()}),s.promise}var Cc=class{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new lt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Wk(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Ps("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Wk=class extends Cc{data(){return super.data()}};var rc=class{convertValue(e,t="none"){switch(Ct(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(mr(e))return this.convertToInt32Value(e.mapValue);if(Sn(e))return this.convertToDecimal128Value(e.mapValue)}return Ye(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Ln(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Ai.instance();case 1:return Si.instance();default:throw Be(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let s={};return Rr(e,(r,i)=>{s[r]=this.convertValue(i,t)}),s}convertVectorValue(e){let t=e.fields?.[wi].arrayValue?.values?.map(s=>Ye(s.doubleValue));return new bn(t)}convertToBsonObjectId(e){let t=e.fields?.[yi]?.stringValue??"";return new Ua(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Fa],s=t?.bytesValue;if(!s)throw new Error("Received incorrect bytesValue for Bytes with subtype");let r=Ln(s).toUint8Array();if(r.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=r[0],a=r.slice(1);return new Mn(Qe.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[bs],s=Number(t?.mapValue?.fields?.[vl]?.integerValue),r=Number(t?.mapValue?.fields?.[_l]?.integerValue);return new ja(s,r)}convertToRegexValue(e){let t=e.fields?.[Qn]?.mapValue?.fields?.[$a]?.stringValue??"",s=e.fields?.[Qn]?.mapValue?.fields?.[Oa]?.stringValue??"";return new Ja(t,s)}convertToInt32Value(e){let t=Number(e.fields?.[Nr]?.integerValue);return new qa(t)}convertToDecimal128Value(e){let t=e.fields?.[Is]?.stringValue??"";return new za(t)}convertGeoPoint(e){return new ys(Ye(e.latitude),Ye(e.longitude))}convertArray(e,t){return(e.values||[]).map(s=>this.convertValue(s,t))}convertServerTimestamp(e,t){switch(t){case"previous":let s=lc(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(Ra(e));default:return null}}convertTimestamp(e){let t=Ts(e);return new Je(t.seconds,t.nanos)}convertDocumentKey(e,t){let s=Ae.fromString(e);te(aD(s),9688,{name:e});let r=new pr(s.get(1),s.get(3)),i=new ce(s.popFirst(5));return r.isEqual(t)||Xt(`A document reference to ${i} refers to a different database (${r.projectId}/${r.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};function rB(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}var Mh=class extends rc{constructor(e){super(),this.firestore=e}convertBytes(e){return new Mn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new lt(this.firestore,null,t)}};var ry="AsyncQueue",Vh=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Pl(this,"async_queue_retry"),this.TE=()=>{let s=xu();s&&Z(ry,"Visibility state changed to "+s.visibilityState),this.ar.er()},this.PE=e;let t=xu();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=xu();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new In;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!$r(e))throw e;Z(ry,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(s=>{throw this.cE=s,this.lE=!1,Xt("INTERNAL UNHANDLED ERROR: ",iy(s)),s}).then(s=>(this.lE=!1,s))));return this.PE=t,t}enqueueAfterDelay(e,t,s){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let r=og.createAndSchedule(this,e,t,s,i=>this.VE(i));return this.uE.push(r),r}IE(){this.cE&&Be(47125,{dE:iy(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,s)=>t.targetTimeMs-s.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function iy(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}var xn=class extends Fg{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new Vh,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Vh(e),this._firestoreClient=void 0,await e}}};function iB(n,e,t){t||(t=Ou);let s=e0(n,"firestore");if(s.isInitialized(t)){let r=s.getImmediate({identifier:t}),i=s.getOptions(t);if(Bs(i,e))return r;throw new Y(z.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Y(z.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<dD)throw new Y(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&_d(e.host)&&ME(e.host),s.initialize({options:e,instanceIdentifier:t})}function uo(n){if(n._terminated)throw new Y(z.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Yk(n),n._firestoreClient}function Yk(n){let e=n._freezeSettings(),t=dS(n._databaseId,n._app?.options.appId||"",n._persistenceKey,n._app?.options.apiKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Eg(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(r){let i=r?._online.build();return{_offline:r?._offline.build(i),_online:i}})(n._componentsProvider))}var io=class extends rc{constructor(e){super(),this.firestore=e}convertBytes(e){return new Mn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new lt(this.firestore,null,t)}};var Es=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},_s=class n extends Cc{constructor(e,t,s,r,i,a){super(e,t,s,r,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new gi(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let s=this._document.data.field(Ps("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(z.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};_s._jsonSchemaVersion="firestore/documentSnapshot/1.0",_s._jsonSchema={type:Bt("string",_s._jsonSchemaVersion),bundleSource:Bt("string","DocumentSnapshot"),bundleName:Bt("string"),bundle:Bt("string")};var gi=class extends _s{data(e={}){return super.data(e)}},Ci=class n{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new Es(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(s=>{e.call(t,new gi(this._firestore,this._userDataWriter,s.key,s,new Es(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Y(z.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let a=0;return r._snapshot.docChanges.map(o=>{mt(r._snapshot.query)?Vm(r._snapshot.query):Rg(r.query._query);let l=new gi(r._firestore,r._userDataWriter,o.doc.key,o.doc,new Es(r._snapshot.mutatedKeys.has(o.doc.key),r._snapshot.fromCache),r.query.converter);return o.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}})}{let a=r._snapshot.oldDocs;return r._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let l=new gi(r._firestore,r._userDataWriter,o.doc.key,o.doc,new Es(r._snapshot.mutatedKeys.has(o.doc.key),r._snapshot.fromCache),r.query.converter),c=-1,u=-1;return o.type!==0&&(c=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),u=a.indexOf(o.doc.key)),{type:Xk(o.type),doc:l,oldIndex:c,newIndex:u}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(z.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Sa.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],s=[],r=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Xk(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Be(61501,{type:n})}}Ci._jsonSchemaVersion="firestore/querySnapshot/1.0",Ci._jsonSchema={type:Bt("string",Ci._jsonSchemaVersion),bundleSource:Bt("string","QuerySnapshot"),bundleName:Bt("string"),bundle:Bt("string")};function Zk(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new Y(z.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var bc=class{},Ec=class extends bc{};function yv(n,e,...t){let s=[];e instanceof bc&&s.push(e),s=s.concat(t),(function(i){let a=i.filter(l=>l instanceof uC).length,o=i.filter(l=>l instanceof cC).length;if(a>1||a>0&&o>0)throw new Y(z.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(let r of s)n=r._apply(n);return n}var cC=class n extends Ec{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new n(e,t,s)}_apply(e){let t=this._parse(e);return _v(e._query,t),new Fs(e.firestore,e.converter,jh(e._query,t))}_parse(e){let t=lo(e.firestore);return(function(i,a,o,l,c,u,B){let f;if((function(w,y){if(typeof w=="number"&&isNaN(w)&&y!=="=="&&y!=="!="&&y!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(w===null&&y!=="=="&&y!=="!="&&y!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")})(B,u),c.isKeyField()){if(u==="array-contains"||u==="array-contains-any")throw new Y(z.INVALID_ARGUMENT,`Invalid Query. You can't perform '${u}' queries on documentId().`);if(u==="in"||u==="not-in"){Cv(B,u);let g=[];for(let w of B)g.push(gv(l,i,w));f={arrayValue:{values:g}}}else f=gv(l,i,B)}else u!=="in"&&u!=="not-in"&&u!=="array-contains-any"||Cv(B,u),f=gD(o,a,B,u==="in"||u==="not-in");return Se.create(c,u,f)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};var uC=class n extends bc{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(s=>s._parse(e)).filter(s=>s.getFilters().length>0);return t.length===1?t[0]:Ge.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(r,i){let a=r,o=i.getFlattenedFilters();for(let l of o)_v(a,l),a=jh(a,l)})(e._query,t),new Fs(e.firestore,e.converter,jh(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var hC=class n extends Ec{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=(function(r,i,a){if(r.startAt!==null)throw new Y(z.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(r.endAt!==null)throw new Y(z.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Er(i,a)})(e._query,this._field,this._direction);return new Fs(e.firestore,e.converter,jy(e._query,t))}};function Dv(n,e="asc"){let t=e,s=Ps("orderBy",n);return hC._create(s,t)}var BC=class n extends Ec{constructor(e,t,s){super(),this.type=e,this._limit=t,this._limitType=s}static _create(e,t,s){return new n(e,t,s)}_apply(e){return new Fs(e.firestore,e.converter,Rl(e._query,this._limit,this._limitType))}};function vv(n){return dy("limit",n),BC._create("limit",n,"F")}function gv(n,e,t){if(typeof(t=Wt(t))=="string"){if(t==="")throw new Y(z.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!xg(e)&&t.indexOf("/")!==-1)throw new Y(z.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let s=e.path.child(Ae.fromString(t));if(!ce.isDocumentKey(s))throw new Y(z.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return Di(n,new ce(s))}if(t instanceof lt)return Di(n,t._key);throw new Y(z.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${ac(t)}.`)}function Cv(n,e){if(!Array.isArray(n)||n.length===0)throw new Y(z.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function _v(n,e){let t=(function(r,i){for(let a of r)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Y(z.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Y(z.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}function bv(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;let r=t;for(let i of s)if(i in r&&typeof r[i]=="function")return!0;return!1})(n,["next","error","complete"])}var dC=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=ex(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function Tv(n){return new dC(n)}var fC=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Pi.provider,this._offlineComponentProvider={build:t=>new Lh(t,e?.cacheSizeBytes,this.forceOwnership)}}};function ex(n){return new fC(n?.forceOwnership)}var tx={maxAttempts:5};var pC=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=lo(e)}set(e,t,s){this._verifyNotCommitted();let r=Or(e,this._firestore),i=rB(r.converter,t,s),a=Kh(this._dataReader,"WriteBatch.set",r._key,i,r.converter!==null,s);return this._mutations.push(a.toMutation(r._key,ot.none())),this}update(e,t,s,...r){this._verifyNotCommitted();let i=Or(e,this._firestore),a;return a=typeof(t=Wt(t))=="string"||t instanceof Os?Qh(this._dataReader,"WriteBatch.update",i._key,t,s,r):Jh(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,ot.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Or(e,this._firestore);return this._mutations=this._mutations.concat(new Ns(t._key,ot.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Y(z.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Or(n,e){if((n=Wt(n)).firestore!==e)throw new Y(z.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}var nx=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=lo(e)}get(e){let t=Or(e,this._firestore),s=new Mh(this._firestore);return this._transaction.lookup([t._key]).then(r=>{if(!r||r.length!==1)return Be(24041);let i=r[0];if(i.isFoundDocument())return new Cc(this._firestore,s,i.key,i,t.converter);if(i.isNoDocument())return new Cc(this._firestore,s,t._key,null,t.converter);throw Be(18433,{doc:i})})}set(e,t,s){let r=Or(e,this._firestore),i=rB(r.converter,t,s),a=Kh(this._dataReader,"Transaction.set",r._key,i,r.converter!==null,s);return this._transaction.set(r._key,a),this}update(e,t,s,...r){let i=Or(e,this._firestore),a;return a=typeof(t=Wt(t))=="string"||t instanceof Os?Qh(this._dataReader,"Transaction.update",i._key,t,s,r):Jh(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,a),this}delete(e){let t=Or(e,this._firestore);return this._transaction.delete(t._key),this}};var mC=class extends nx{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Or(e,this._firestore),s=new io(this._firestore);return super.get(e).then(r=>new _s(this._firestore,s,t._key,r._document,new Es(!1,!1),t.converter))}};function aB(n,e,t){n=En(n,xn);let s={...tx,...t};(function(a){if(a.maxAttempts<1)throw new Y(z.INVALID_ARGUMENT,"Max attempts must be at least 1")})(s);let r=uo(n);return mv(r,i=>e(new mC(n,i)),s)}function Iv(n){n=En(n,lt);let e=En(n.firestore,xn),t=uo(e);return fv(t,n._key).then(s=>Sv(e,n,s))}function ho(n,e,t){n=En(n,lt);let s=En(n.firestore,xn),r=rB(n.converter,e,t),i=lo(s);return oB(s,[Kh(i,"setDoc",n._key,r,n.converter!==null,t).toMutation(n._key,ot.none())])}function gC(n,e,t,...s){n=En(n,lt);let r=En(n.firestore,xn),i=lo(r),a;return a=typeof(e=Wt(e))=="string"||e instanceof Os?Qh(i,"updateDoc",n._key,e,t,s):Jh(i,"updateDoc",n._key,e),oB(r,[a.toMutation(n._key,ot.exists(!0))])}function Av(n){return oB(En(n.firestore,xn),[new Ns(n._key,ot.none())])}function Hi(n,...e){n=Wt(n);let t={includeMetadataChanges:!1,source:"default"},s=0;typeof e[s]!="object"||bv(e[s])||(t=e[s++]);let r={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(bv(e[s])){let c=e[s];e[s]=c.next?.bind(c),e[s+1]=c.error?.bind(c),e[s+2]=c.complete?.bind(c)}let i,a,o;if(n instanceof lt)a=En(n.firestore,xn),o=oo(n._key.path),i={next:c=>{e[s]&&e[s](Sv(a,n,c))},error:e[s+1],complete:e[s+2]};else{let c=En(n,Fs);a=En(c.firestore,xn),o=c._query;let u=new io(a);i={next:B=>{e[s]&&e[s](new Ci(a,u,c,B))},error:e[s+1],complete:e[s+2]},Zk(n._query)}let l=uo(a);return dv(l,o,r,i)}function oB(n,e){let t=uo(n);return pv(t,e)}function Sv(n,e,t){let s=t.docs.get(e._key),r=new io(n);return new _s(n,r,e._key,s,new Es(t.hasPendingWrites,t.fromCache),e.converter)}function wc(n){return n=En(n,xn),uo(n),new pC(n,e=>oB(n,e))}var Ev="@firebase/firestore",wv="4.21.0";(function(e,t=!0){ay(n0),el(new ds("firestore",(s,{instanceIdentifier:r,options:i})=>{let a=s.getProvider("app").getImmediate(),o=new xn(new qu(s.getProvider("auth-internal")),new Ju(a,s.getProvider("app-check-internal")),Cy(a,r),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),rr(Ev,wv,e),rr(Ev,wv,"esm2020")})();function yc(n,e,t,s){for(let[r,i]of Object.entries(n||{}))if(r!==s&&e<i.e&&i.s<t)return r;return null}var en=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),lB=null;function sx(n,e){if(!lB){let u=s0(n);try{lB=iB(u,{localCache:Tv()})}catch{lB=iB(u,{})}}let t=lB,s=["lan",e],r=u=>Pg(t,...s,u),i=(u,B)=>Lg(t,...s,u,B),a=i("meta","schedule"),o=i("meta","fun"),l=u=>u.docs.map(B=>({id:B.id,...B.data()})),c=()=>Date.now();return{mode:"firebase",onEvents:(u,B)=>Hi(r("events"),f=>u(l(f)),B),onComments:(u,B)=>Hi(r("comments"),f=>u(l(f)),B),onLog:(u,B)=>Hi(yv(r("log"),Dv("at","desc"),vv(400)),f=>u(l(f)),B),onFun:(u,B)=>Hi(o,f=>u(f.exists()?f.data():{}),B),async saveEvent(u,B,f){let m=u.id||en();return await aB(t,async g=>{let w=await g.get(a),y=w.exists()?w.data().slots||{}:{},x=yc(y,u.s,u.e,m);if(x){let S=new Error("overlap");throw S.code="overlap",S.with=x,S}let F={title:u.title,desc:u.desc||"",s:u.s,e:u.e,stern:!!u.stern,updatedAt:c(),updatedBy:B};f||Object.assign(F,{creator:u.creator||B,createdAt:c(),up:[],down:[]}),g.set(i("events",m),F,{merge:!0}),g.set(a,{slots:{[m]:{s:u.s,e:u.e}}},{merge:!0}),g.set(i("log",en()),{at:c(),who:B,action:f?"edit":"create",eventId:m,before:f||null,after:{title:u.title,desc:u.desc||"",s:u.s,e:u.e,stern:!!u.stern,creator:f?f.creator:B}})}),m},async deleteEvent(u,B){await aB(t,async f=>{f.delete(i("events",u.id)),f.set(a,{slots:{[u.id]:Gg()}},{merge:!0}),f.set(i("log",en()),{at:c(),who:B,action:"delete",eventId:u.id,before:{title:u.title,desc:u.desc||"",s:u.s,e:u.e,stern:!!u.stern,creator:u.creator}})})},async vote(u,B,f){let m=f==="up",g=f==="none";await gC(i("events",u),{up:m&&!g?Mi(B):Vi(B),down:!m&&!g?Mi(B):Vi(B)})},async addComment(u,B,f){await ho(i("comments",en()),{eventId:u.id,who:B,text:f,at:c()}),await ho(i("log",en()),{at:c(),who:B,action:"comment",eventId:u.id,text:f,title:u.title})},deleteComment:u=>Av(i("comments",u)),stern:(u,B)=>ho(o,{stern:{[u]:Ug(B)}},{merge:!0}),setMain:(u,B)=>ho(o,{mains:{[u]:B}},{merge:!0}),setFun:u=>ho(o,u,{merge:!0}),onColl:(u,B,f)=>Hi(r(u),m=>B(l(m)),f),onDoc:(u,B,f,m)=>Hi(i(u,B),g=>f(g.exists()?g.data({serverTimestamps:"estimate"}):null),m),async get(u,B){let f=await Iv(i(u,B));return f.exists()?f.data():null},async tx(u,B,f,m){return aB(t,async g=>{let w=await g.get(i(u,B)),y=f(w.exists()?w.data():null);return y?(g.set(i(u,B),y,{merge:!0}),m&&g.set(i("log",en()),{at:c(),...m,itemId:B}),!0):!1})},ts:()=>Hg(),async put(u,B,f,m,g=!0){B=B||en();let w=wc(t);return w.set(i(u,B),f,{merge:g}),m&&w.set(i("log",en()),{at:c(),...m,itemId:B}),await w.commit(),B},async del(u,B,f){let m=wc(t);m.delete(i(u,B)),f&&m.set(i("log",en()),{at:c(),...f,itemId:B}),await m.commit()},async voteIn(u,B,f,m){await gC(i(u,B),{up:m==="up"?Mi(f):Vi(f),down:m==="down"?Mi(f):Vi(f)})},async person(u,B,f){let m=wc(t);m.set(o,{people:f?Mi(u):Vi(u)},{merge:!0}),m.set(i("log",en()),{at:c(),who:B,action:f?"person-add":"person-del",name:u}),await m.commit()},async setFunLogged(u,B){let f=wc(t);f.set(o,u,{merge:!0}),B&&f.set(i("log",en()),{at:c(),...B}),await f.commit()}}}var cB=(n,e)=>{let t={...n};for(let[s,r]of Object.entries(e))t[s]=r&&typeof r=="object"&&!Array.isArray(r)&&n[s]&&typeof n[s]=="object"&&!Array.isArray(n[s])?cB(n[s],r):r;return t};function rx(){let n="dk27-demo",t=Object.assign({events:{},comments:{},log:{},slots:{},fun:{},shop:{},meals:{},meta:{}},(()=>{try{return JSON.parse(localStorage.getItem(n))||{}}catch{return{}}})()),s={events:[],comments:[],log:[],fun:[]},r=[],i=c=>Object.entries(c).map(([u,B])=>({id:u,...B})),a=()=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}s.events.forEach(c=>c(i(t.events))),s.comments.forEach(c=>c(i(t.comments))),s.log.forEach(c=>c(i(t.log).sort((u,B)=>B.at-u.at))),s.fun.forEach(c=>c(t.fun)),r.forEach(([c,u,B])=>B(u?t[c][u]||null:i(t[c])))},o=c=>u=>(s[c].push(u),setTimeout(a,0),()=>{}),l=c=>{t.log[en()]={at:Date.now(),...c}};return{mode:"demo",onEvents:o("events"),onComments:o("comments"),onLog:o("log"),onFun:o("fun"),async saveEvent(c,u,B){let f=c.id||en(),m=yc(t.slots,c.s,c.e,f);if(m){let w=new Error("overlap");throw w.code="overlap",w.with=m,w}let g=t.events[f]||{creator:c.creator||u,createdAt:Date.now(),up:[],down:[]};return t.events[f]={...g,title:c.title,desc:c.desc||"",s:c.s,e:c.e,stern:!!c.stern,updatedAt:Date.now(),updatedBy:u},t.slots[f]={s:c.s,e:c.e},l({who:u,action:B?"edit":"create",eventId:f,before:B||null,after:{title:c.title,desc:c.desc||"",s:c.s,e:c.e,stern:!!c.stern,creator:g.creator}}),a(),f},async deleteEvent(c,u){delete t.events[c.id],delete t.slots[c.id],l({who:u,action:"delete",eventId:c.id,before:{title:c.title,desc:c.desc||"",s:c.s,e:c.e,stern:!!c.stern,creator:c.creator}}),a()},async vote(c,u,B){let f=t.events[c];f&&(f.up=(f.up||[]).filter(m=>m!==u),f.down=(f.down||[]).filter(m=>m!==u),B==="up"&&f.up.push(u),B==="down"&&f.down.push(u),a())},async addComment(c,u,B){t.comments[en()]={eventId:c.id,who:u,text:B,at:Date.now()},l({who:u,action:"comment",eventId:c.id,text:B,title:c.title}),a()},async deleteComment(c){delete t.comments[c],a()},async stern(c,u){t.fun.stern=t.fun.stern||{},t.fun.stern[c]=(t.fun.stern[c]||0)+u,a()},async setMain(c,u){t.fun.mains=t.fun.mains||{},t.fun.mains[c]=u,a()},async setFun(c){Object.assign(t.fun,cB(t.fun,c)),a()},onColl:(c,u)=>(t[c]=t[c]||{},r.push([c,null,u]),setTimeout(a,0),()=>{}),onDoc:(c,u,B)=>(t[c]=t[c]||{},r.push([c,u,B]),setTimeout(a,0),()=>{}),async get(c,u){return t[c]&&t[c][u]?JSON.parse(JSON.stringify(t[c][u])):null},async tx(c,u,B,f){t[c]=t[c]||{};let m=B(t[c][u]?JSON.parse(JSON.stringify(t[c][u])):null);return m?(t[c][u]=cB(t[c][u]||{},m),f&&l({...f,itemId:u}),a(),!0):!1},ts:()=>Date.now(),async put(c,u,B,f,m=!0){return u=u||en(),t[c]=t[c]||{},t[c][u]=m?cB(t[c][u]||{},B):B,f&&l({...f,itemId:u}),a(),u},async del(c,u,B){delete t[c][u],B&&l({...B,itemId:u}),a()},async voteIn(c,u,B,f){let m=t[c][u];m&&(m.up=(m.up||[]).filter(g=>g!==B),m.down=(m.down||[]).filter(g=>g!==B),f==="up"&&m.up.push(B),f==="down"&&m.down.push(B),a())},async person(c,u,B){let f=new Set(t.fun.people||[]);B?f.add(c):f.delete(c),t.fun.people=[...f],l({who:u,action:B?"person-add":"person-del",name:c}),a()},async setFunLogged(c,u){for(let[B,f]of Object.entries(c))t.fun[B]=f&&typeof f=="object"&&!Array.isArray(f)?{...t.fun[B]||{},...f}:f;u&&l(u),a()}}}function uB(n,e){return n&&n.apiKey?sx(n,e):kv||(kv=rx())}var kv=null;return {createStore:uB,overlaps:yc}})();
const CH=(()=>{
// pYo-Score-Challenge: gemeinsame Rechenlogik für die Website (app.js) und den Riot-Abgleich (scripts/riot-sync.mjs).
// Die Einstellungen stehen zentral in config.js unter LAN_CONFIG.challenge. Was dort fehlt, kommt aus DEFAULTS.

const DEFAULTS = {
  start: '2026-12-19T18:00:00+01:00', // erstes Spiel, das zählt (Spielbeginn, deutsche Zeit)
  end: '2027-03-28T17:59:59+02:00',   // letzte Sekunde, in der ein Spiel noch beginnen darf (am 28.03. gilt schon Sommerzeit)
  virtualWins: 50,                     // pYo Score = (Siege + virtualWins) / (Spiele + virtualGames) × 100
  virtualGames: 100,
  minGames: 50,                        // so viele Spiele braucht man je Queue für die Wertung
  freezeHours: 12,                     // so lange nach dem Ende werden noch Spiele nachgetragen, die vor dem Ende begonnen haben
};
const QUEUE_ID = { s: 420, f: 440 };
const QUEUE_NAME = { s: 'Solo/Duo', f: 'Flex' };

const num = (v, d) => (Number.isFinite(+v) && +v >= 0 ? +v : d);
function settings(c) {
  const x = { ...DEFAULTS, ...(c && typeof c === 'object' ? c : {}) };
  let start = Date.parse(x.start), endIncl = Date.parse(x.end);
  if (!Number.isFinite(start)) start = Date.parse(DEFAULTS.start);
  if (!Number.isFinite(endIncl) || endIncl <= start) endIncl = Date.parse(DEFAULTS.end);
  let vw = num(x.virtualWins, DEFAULTS.virtualWins), vg = num(x.virtualGames, DEFAULTS.virtualGames);
  if (vw > vg) { vw = DEFAULTS.virtualWins; vg = DEFAULTS.virtualGames; }
  const end = endIncl + 1000; // exklusiv
  return { start, end, vw, vg, min: Math.round(num(x.minGames, DEFAULTS.minGames)), freeze: end + num(x.freezeHours, DEFAULTS.freezeHours) * 3600e3, raw: { ...x } };
}

// ---------- Score ----------
const score = (w, g, S) => (w + S.vw) / (g + S.vg) * 100;
// exakter Vergleich ohne Rundung: > 0, wenn (w1, g1) den höheren Score hat
const cmpScore = (w1, g1, w2, g2, S) => { const d = (w1 + S.vw) * (g2 + S.vg) - (w2 + S.vw) * (g1 + S.vg); return Math.abs(d) < 1e-9 ? 0 : d; };
const fmtScore = (x) => (Math.round(x * 100) / 100).toFixed(2).replace('.', ',');

// ---------- deutsche Zeit ----------
const BER = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
function berlin(ms) {
  const o = {}; for (const p of BER.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second };
}
const offset = (t) => { const b = berlin(t); return Date.UTC(b.y, b.mo - 1, b.d, b.h, b.mi, b.s) - Math.floor(t / 1000) * 1000; };
// Beginn (00:00 deutsche Zeit) des Tages, in dem ms liegt
function berlinMidnight(ms) {
  const b = berlin(ms), u = Date.UTC(b.y, b.mo - 1, b.d);
  return u - offset(u - offset(u));
}
const dayKey = (ms) => { const b = berlin(ms); return `${b.y}-${String(b.mo).padStart(2, '0')}-${String(b.d).padStart(2, '0')}`; };

// ---------- gespeicherte Spiele ----------
// Ein Spiel: { id: Match-ID, q: 's' (Solo/Duo) | 'f' (Flex), t: Spielbeginn (ms), w: 1/0, c: Champion, k, d, a }
// In Firestore als Text "id,q,sek,w,c,k,d,a;..." – so bleibt das Dokument klein.
// Zusatzfelder (nur Statistik/Head-to-Head, nicht für die Wertung): Dauer s, Team 1/2, CS, Schaden, Vision, Team-Kills, Position
const XF = ['dur', 'tm', 'cs', 'dmg', 'vis', 'tk', 'pos'];
// Match-IDs ohne „EUW1_“ (spart Platz), decode setzt das Präfix wieder davor.
// liteBefore: Zusatzfelder nur für Spiele ab diesem Zeitpunkt (Notbremse, falls das Dokument zu groß wird)
function encode(list, liteBefore = 0) {
  return list.map((m) => {
    const b = [String(m.id).replace(/^EUW1_/, ''), m.q, Math.floor(m.t / 1000), m.w ? 1 : 0, String(m.c || '').replace(/[,;]/g, ''), m.k | 0, m.d | 0, m.a | 0];
    if (m.dur != null && m.t >= liteBefore) b.push(...XF.map((k) => (m[k] == null ? '' : String(m[k]).replace(/[,;]/g, ''))));
    return b.join(',');
  }).join(';');
}
function decode(s) {
  if (!s) return [];
  return String(s).split(';').filter(Boolean).map((e) => {
    const f = e.split(','), [id0, q, t, w, c, k, d, a] = f, id = id0.includes('_') ? id0 : 'EUW1_' + id0, o = { id, q, t: +t * 1000, w: +w ? 1 : 0, c, k: +k, d: +d, a: +a };
    if (f.length > 8) XF.forEach((key, i) => { const v = f[8 + i]; o[key] = v === '' || v == null ? null : key === 'pos' ? v : +v; });
    return o;
  });
}
const byT = (a, b) => a.t - b.t || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
// zusammenführen: jede Match-ID nur einmal (die Liste gehört immer zu genau einem Spieler, also Schlüssel Match-ID + PUUID)
function merge(...lists) {
  const m = new Map();
  for (const l of lists) for (const x of l || []) if (x && x.id && !m.has(x.id)) m.set(x.id, x);
  return [...m.values()].sort(byT);
}

// Remake: Riot setzt gameEndedInEarlySurrender. Eine normale frühe Aufgabe (ab Minute 15) ist eine reguläre Niederlage.
function isRemake(info) {
  const ps = (info && info.participants) || [];
  if (ps.some((p) => p.gameEndedInEarlySurrender)) return true;
  if (typeof info.endOfGameResult === 'string' && /abort/i.test(info.endOfGameResult)) return true;
  if (!ps.some((p) => 'gameEndedInEarlySurrender' in p) && info.gameDuration < 300) return true; // alte Spiele ohne das Feld
  return false;
}
// Match-V5-Antwort prüfen: { m: Spiel } oder { skip: Grund }
function classify(match, puuid, S) {
  const info = match && match.info;
  if (!info || !match.metadata) return { skip: 'fehlt' };
  const q = info.queueId === QUEUE_ID.s ? 's' : info.queueId === QUEUE_ID.f ? 'f' : null;
  if (!q) return { skip: 'queue' };
  const t = info.gameStartTimestamp || info.gameCreation;
  if (!(t >= S.start && t < S.end)) return { skip: 'zeit' };
  const p = (info.participants || []).find((x) => x.puuid === puuid);
  if (!p) return { skip: 'spieler' };
  if (isRemake(info)) return { skip: 'remake' };
  const tk = (info.participants || []).filter((x) => x.teamId === p.teamId).reduce((s2, x) => s2 + (x.kills || 0), 0);
  const POS = { TOP: 'T', JUNGLE: 'J', MIDDLE: 'M', BOTTOM: 'B', UTILITY: 'U' };
  return { m: { id: match.metadata.matchId, q, t: Math.floor(t / 1000) * 1000, w: p.win ? 1 : 0, c: p.championName || '', k: p.kills || 0, d: p.deaths || 0, a: p.assists || 0,
    dur: info.gameDuration || null, tm: p.teamId === 100 ? 1 : p.teamId === 200 ? 2 : null, cs: (p.totalMinionsKilled || 0) + (p.neutralMinionsKilled || 0), dmg: p.totalDamageDealtToChampions ?? null, vis: p.visionScore ?? null, tk, pos: POS[p.teamPosition] || '' } };
}

// ---------- Auswertung eines Spielers in einer Queue ----------
// cutoff: nur Spiele, die vorher begonnen haben (für „seit gestern“ und Tagesstände)
function stats(list, q, S, cutoff = Infinity) {
  const ms = (list || []).filter((m) => m.q === q && m.t >= S.start && m.t < S.end && m.t < cutoff).sort(byT);
  let w = 0, g = 0, k = 0, d = 0, a = 0, run = 0, maxW = 0, maxL = 0, best = null, night = 0;
  const series = [], champs = {};
  for (const m of ms) {
    g++; w += m.w; k += m.k; d += m.d; a += m.a;
    run = m.w ? (run > 0 ? run + 1 : 1) : (run < 0 ? run - 1 : -1);
    if (run > maxW) maxW = run; if (-run > maxL) maxL = -run;
    const sc = score(w, g, S);
    series.push([m.t, g, sc, m.w]);
    if (g >= S.min && (best == null || sc > best)) best = sc;
    if (berlin(m.t).h < 6) night++;
    const c = champs[m.c] || (champs[m.c] = { c: m.c, g: 0, w: 0, k: 0, d: 0, a: 0 }); c.g++; c.w += m.w; c.k += m.k; c.d += m.d; c.a += m.a;
  }
  return {
    g, w, l: g - w, wr: g ? w / g : 0, score: score(w, g, S), q: g >= S.min, missing: Math.max(0, S.min - g),
    streak: run, maxW, maxL, best, night, k, d, a, kda: (k + a) / Math.max(1, d),
    last10: ms.slice(-10).map((m) => m.w), recent: ms.slice(-10).reverse(), series,
    champs: Object.values(champs).sort((x, y) => y.g - x.g || y.w - x.w || (x.c < y.c ? -1 : 1)),
  };
}

// ---------- Rangliste ----------
// players: [{ n: Name, list: [Spiele] }]. Sortiert nach ungerundetem Score, bei Gleichstand mehr Spiele vorn, sonst geteilter Platz.
function standings(players, q, S, cutoff = Infinity) {
  const rows = players.map((p) => ({ n: p.n, ...stats(p.list, q, S, cutoff) }));
  const cmp = (a, b) => -cmpScore(a.w, a.g, b.w, b.g, S) || b.g - a.g;
  const ranked = rows.filter((r) => r.q).sort((a, b) => cmp(a, b) || a.n.localeCompare(b.n, 'de'));
  ranked.forEach((r, i) => { r.place = i && cmp(ranked[i - 1], r) === 0 ? ranked[i - 1].place : i + 1; });
  const open = rows.filter((r) => !r.q).sort((a, b) => b.g - a.g || -cmpScore(a.w, a.g, b.w, b.g, S) || a.n.localeCompare(b.n, 'de'));
  return { ranked, open, rows };
}

// Wie viele Siege in Folge, bis man vor dem aktuellen Ersten liegt (Mindestspiele eingerechnet)?
// leader: { w, g } oder null (noch niemand qualifiziert). null als Ergebnis = nicht erreichbar.
function winsNeeded(me, leader, S) {
  for (let n = 0; n <= 100000; n++) {
    const w = me.w + n, g = me.g + n;
    if (g < S.min) continue;
    if (!leader) return n;
    const c = cmpScore(w, g, leader.w, leader.g, S);
    if (c > 0 || (c === 0 && g > leader.g)) return n;
  }
  return null;
}
// Wie viele Niederlagen in Folge, bis der Zweite vorbeizieht? (für den aktuellen Ersten)
function lossesToLose(me, second, S) {
  if (!second) return null;
  for (let n = 0; n <= 100000; n++) {
    const c = cmpScore(me.w, me.g + n, second.w, second.g, S);
    if (c < 0 || (c === 0 && second.g > me.g + n)) return n;
  }
  return null;
}

// ---------- Hall of Fame & Shame (je Queue, ohne Einfluss auf die Wertung) ----------
// Leistungs-Durchschnitte erst ab der Mindestspielzahl (q).
const AWARDS = [
  { id: 'chosen', e: '🏆', t: 'The Chosen One', d: 'Höchster pYo Score', fmt: 'score' },
  { id: 'elo', e: '👑', t: 'Elo-König', d: 'Höchster Rang während der Challenge', fmt: 'rank' },
  { id: 'grind', e: '💼', t: 'Bürgergeldbeauftragter', d: 'Meiste Spiele', f: (r) => r.g || null, fmt: 'games' },
  { id: 'unstop', e: '🔥', t: 'Unstoppable', d: 'Längste Siegesserie', f: (r) => r.maxW || null, fmt: 'wins' },
  { id: 'insolv', e: '📉', t: 'Insolvenzverwalter', d: 'Längste Niederlagenserie', f: (r) => r.maxL || null, fmt: 'losses' },
  { id: 'hard', e: '🧱', t: 'Hardstuck des Jahres', d: 'Meiste Spiele bei 49–51 % Winrate', f: (r) => (r.q && r.w * 100 >= 49 * r.g && r.w * 100 <= 51 * r.g ? r.g : null), fmt: 'games' },
  { id: 'gepaeck', e: '🎒', t: 'Schweres Gepäck', d: 'Niedrigster pYo Score', fmt: 'score' },
  { id: 'night', e: '🌙', t: 'Noch eine letzte Runde', d: 'Meiste Spiele zwischen 0 und 6 Uhr', f: (r) => r.night || null, fmt: 'games' },
  { id: 'feed', e: '☠️', t: 'Internationaler Feedmeister', d: 'Meiste Tode pro Spiel', f: (r) => (r.q ? r.d / r.g : null), fmt: 'avg' },
  { id: 'kda', e: '🐀', t: 'KDA-Player', d: 'Höchste KDA', f: (r) => (r.q ? r.kda : null), fmt: 'kda' },
  { id: 'otp', e: '🎭', t: 'One-Trick-Pony', d: 'Höchster Anteil eines Champions', f: (r) => (r.q && r.champs[0] ? r.champs[0].g / r.g : null), fmt: 'share' },
  { id: 'social', e: '🤝', t: 'Sozialarbeiter', d: 'Meiste Assists pro Spiel', f: (r) => (r.q ? r.a / r.g : null), fmt: 'avg' },
];
// st: Ergebnis von standings(); peaks: { Name: { v, tier, rank, lp } }. Liefert je Titel { ...def, who: [Namen], v, row }.
function awards(st, peaks, S) {
  const out = [];
  for (const def of AWARDS) {
    let who = [], v = null, extra = null;
    if (def.id === 'chosen' || def.id === 'gepaeck') {
      if (st.ranked.length >= (def.id === 'gepaeck' ? 2 : 1)) {
        const pl = def.id === 'chosen' ? 1 : st.ranked[st.ranked.length - 1].place;
        const rs = st.ranked.filter((r) => r.place === pl); who = rs.map((r) => r.n); v = rs[0].score;
      }
    } else if (def.id === 'elo') {
      for (const [n, p] of Object.entries(peaks || {})) {
        if (!p || p.v == null) continue;
        if (v == null || p.v > v) { v = p.v; who = [n]; extra = p; } else if (p.v === v) who.push(n);
      }
    } else {
      for (const r of st.rows) {
        const x = def.f(r); if (x == null || !Number.isFinite(x)) continue;
        if (v == null || x > v + 1e-9) { v = x; who = [r.n]; } else if (Math.abs(x - v) <= 1e-9) who.push(r.n);
      }
    }
    if (def.id === 'otp' && who.length) extra = st.rows.find((r) => r.n === who[0]).champs[0].c;
    out.push({ ...def, who, v, extra });
  }
  return out;
}

// Tagesstände (Stand jeweils 24 Uhr deutscher Zeit) für Verlauf und Pfeile; als Text, damit Firestore wenig indexieren muss
function dailySnapshots(players, S, now) {
  const out = {}, last = Math.min(now, S.end);
  for (let t = berlinMidnight(S.start + 3600e3); t < last;) {
    const next = berlinMidnight(t + 30 * 3600e3), cut = Math.min(next, S.end);
    if (cut > now) break;
    const day = {};
    for (const q of ['s', 'f']) { const st = standings(players, q, S, cut); day[q] = [...st.ranked, ...st.open].map((r) => [r.n, r.place || 0, Math.round(r.score * 100) / 100, r.g]); }
    out[dayKey(t)] = JSON.stringify(day);
    t = next;
  }
  return out;
}

return {DEFAULTS,QUEUE_ID,QUEUE_NAME,settings,score,cmpScore,fmtScore,berlin,berlinMidnight,dayKey,encode,decode,merge,isRemake,classify,stats,standings,winsNeeded,lossesToLose,AWARDS,awards,dailySnapshots}})();
const EV=(()=>{
// Gemeinsame Grundlage für die Community-Funktionen: Event-Konfiguration, Funktionsschalter, Teilnehmer-IDs, Profile.
// Reine Logik ohne Browser-Abhängigkeiten (auch in Node testbar).

const EVENT_DEFAULTS = {
  id: 'dk2027',
  tz: 'Europe/Berlin',
  // alle Funktionen starten ausgeschaltet; der Admin schaltet sie einzeln frei (oder ein Meilenstein tut es)
  features: { power: false, cards: false, h2h: false, market: false, milestones: false },
  allOpen: false, // „Alle fünf Bereiche sofort verfügbar“: betrifft nur die Sichtbarkeit
};
const FEATURES = [
  { id: 'power', t: 'Power Rankings', route: 'power-ranking', d: 'Wen würdest du zuerst ins Team holen? Die Gruppe sortiert sich gegenseitig.' },
  { id: 'cards', t: 'Spielerkarten', route: 'spielerkarten', d: 'Eigene pYo-Sammelkarten mit Werten, die ihr euch gegenseitig gebt.' },
  { id: 'h2h', t: 'Head-to-Head', route: 'duell', d: 'Zwei Spieler, dieselben Daten. Wer carried hier eigentlich wen?' },
  { id: 'market', t: 'pYo Börse', route: 'prognosen', d: 'Prediction Market: Tipps mit virtuellen pYo Coins, ohne echtes Geld.' },
  { id: 'milestones', t: 'Road to Houstrup', route: 'meilensteine', d: 'Bis zur Anreise schalten sich Schritt für Schritt neue Inhalte frei.' },
];
const ROLES = [
  { id: 'TOP', t: 'Top' }, { id: 'JGL', t: 'Jungle' }, { id: 'MID', t: 'Mid' }, { id: 'ADC', t: 'Bot/ADC' }, { id: 'SUP', t: 'Support' },
];
const ROLE_IDS = ROLES.map((r) => r.id);
const roleName = (id) => (ROLES.find((r) => r.id === id) || {}).t || '';
const FLAGS = ['🇩🇪', '🇩🇰', '🇦🇹', '🇨🇭', '🇳🇱', '🇵🇱', '🇹🇷', '🇮🇹', '🇪🇸', '🇬🇷', '🇭🇷', '🇷🇺', '🇺🇦', '🇬🇧', '🇺🇸', '🏴‍☠️'];

function eventCfg(doc) {
  const d = doc && typeof doc === 'object' ? doc : {};
  return { ...EVENT_DEFAULTS, ...d, features: { ...EVENT_DEFAULTS.features, ...(d.features || {}) } };
}

// URL-sichere, stabile Kennung aus dem Namen (Name ändert sich bei uns nie, neue Leute bekommen automatisch eine)
function slug(name) {
  return String(name || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
}
// Namen -> IDs, eindeutig auch bei gleichem Slug
function idMap(names) {
  const byName = {}, byId = {};
  for (const n of names) { let id = slug(n), k = 2; while (byId[id]) id = slug(n) + '-' + k++; byName[n] = id; byId[id] = n; }
  return { byName, byId };
}

// Profil prüfen und bereinigen (nur bekannte Felder, Rollen ohne Widersprüche)
function cleanProfile(p) {
  const x = p && typeof p === 'object' ? p : {};
  const r = (v) => (ROLE_IDS.includes(v) ? v : '');
  const main = r(x.main), second = r(x.second) !== main ? r(x.second) : '';
  const list = (a) => [...new Set((Array.isArray(a) ? a : []).filter((v) => ROLE_IDS.includes(v)))];
  const no = list(x.no).filter((v) => v !== main && v !== second);
  const also = list(x.also).filter((v) => v !== main && v !== second && !no.includes(v));
  return {
    main, second, fill: !!x.fill, also, no,
    flag: FLAGS.includes(x.flag) ? x.flag : '',
    nick: String(x.nick || '').replace(/\s+/g, ' ').trim().slice(0, 24),
    hideFun: !!x.hideFun,
  };
}
function profileErrors(p) {
  const e = [];
  if (p.main && p.second && p.main === p.second) e.push('Haupt- und Nebenrolle müssen verschieden sein.');
  if ((p.no || []).some((v) => v === p.main || v === p.second)) e.push('Eine ausgeschlossene Rolle kann nicht Haupt- oder Nebenrolle sein.');
  if ((p.no || []).length >= 5) e.push('Mindestens eine Rolle muss möglich bleiben.');
  return e;
}

return {EVENT_DEFAULTS,FEATURES,ROLES,ROLE_IDS,roleName,FLAGS,eventCfg,slug,idMap,cleanProfile,profileErrors}})();
const CM=(()=>{
// Power Rankings und Spielerkarten: reine Logik ohne Browser-Abhängigkeiten (auch in Node testbar).
// Datenablage (alles in der Sammlung meta):
//   meta/pr                {rounds:{<rid>:{name,status,open,close,min,auto,members,prog,result,...}}}
//   meta/prb-<rid>-<id>    Stimmzettel einer Person {start,draft,draftAt,final,finalAt,skip,tok}
//   meta/cards             {rounds:{...wie oben},tol:{<id>:true}}
//   meta/cr-<rid>-<id>     Kartenbewertungen einer Person {r:{<ziel>:{MECH..FLEX:1-10|0,f:{..},at}}}
//   meta/pic-<id>          Porträt {d:'data:image/...',at,by}

// ---------- Zeit (Europe/Berlin) ----------
const TZ = 'Europe/Berlin';
const parts = (t) => {
  const p = {}; for (const x of new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(t))) p[x.type] = x.value;
  return p;
};
// Ortszeit Berlin -> Zeitstempel (beachtet Sommerzeit, keine N×24-h-Rechnung)
function berlinTs(y, mo, d, h = 0, mi = 0) {
  let t = Date.UTC(y, mo - 1, d, h, mi);
  for (let i = 0; i < 3; i++) {
    const p = parts(t);
    const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
    t += Date.UTC(y, mo - 1, d, h, mi) - asUtc;
  }
  return t;
}
// "2027-01-13T15:00" (Berlin) <-> Zeitstempel, für datetime-local-Felder
function fromLocal(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(s || ''));
  return m ? berlinTs(+m[1], +m[2], +m[3], +m[4], +m[5]) : NaN;
}
function toLocal(t) {
  if (!Number.isFinite(t)) return '';
  const p = parts(t); return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

// ---------- Runden (gemeinsam für Power Rankings und Karten) ----------
// gespeichert: draft | planned | published | archived | cancelled; open/closed ergeben sich aus der Zeit
const ROUND_LABEL = { draft: 'Entwurf', planned: 'Geplant', open: 'Offen', closed: 'Geschlossen', published: 'Veröffentlicht', archived: 'Archiviert', cancelled: 'Verworfen' };
function roundState(r, now) {
  if (!r) return 'none';
  if (r.status !== 'planned') return ROUND_LABEL[r.status] ? r.status : 'draft';
  if (!(now >= r.open)) return 'planned';
  if (now < r.close) return 'open';
  return 'closed';
}
const roundList = (rounds) => Object.entries(rounds || {}).map(([id, r]) => ({ id, ...r })).sort((a, b) => (a.open || a.createdAt || 0) - (b.open || b.createdAt || 0) || a.id.localeCompare(b.id));
// zuletzt veröffentlichte Runde (und die davor, für Platzänderungen)
function published(rounds) {
  return roundList(rounds).filter((r) => (r.status === 'published' || r.status === 'archived') && r.result).sort((a, b) => (a.publishedAt || 0) - (b.publishedAt || 0));
}
function roundErrors(r) {
  const e = [];
  if (!String(r.name || '').trim()) e.push('Die Runde braucht einen Namen.');
  if (!Number.isFinite(r.open) || !Number.isFinite(r.close)) e.push('Beginn und Frist fehlen.');
  else if (r.close <= r.open) e.push('Die Frist muss nach dem Beginn liegen.');
  if (!(r.min >= 1 && r.min <= 20)) e.push('Mindestbewertungen zwischen 1 und 20.');
  return e;
}
// Zeitstempel aus Firestore (Timestamp) oder Zahl
const ms = (v) => (v && typeof v.toMillis === 'function' ? v.toMillis() : typeof v === 'number' ? v : v && typeof v.seconds === 'number' ? v.seconds * 1000 : null);

// ---------- Power Rankings ----------
const PR_TEMPLATES = [
  { name: 'Preseason – Große Klappe', open: [2027, 1, 13, 15, 0], close: [2027, 1, 20, 15, 0] },
  { name: 'Halbzeit – Reality Check', open: [2027, 2, 14, 15, 0], close: [2027, 2, 21, 18, 0] },
  { name: 'Vor der LAN – Final Power Ranking', open: [2027, 3, 22, 15, 0], close: [2027, 3, 26, 18, 0] },
  { name: 'Nach der LAN – Wer hat geliefert?', open: [2027, 4, 5, 12, 0], close: [2027, 4, 12, 18, 0] },
];
const bordaPoints = (m, r) => (100 * (m - r)) / (m - 1);

// Prüft einen Stimmzettel. Gibt '' zurück, wenn er gültig ist, sonst den Grund.
function ballotError(order, members, voter) {
  if (!members.includes(voter)) return 'not-member';
  if (!Array.isArray(order)) return 'missing';
  const others = members.filter((x) => x !== voter);
  if (order.includes(voter)) return 'self';
  if (order.some((x) => !members.includes(x))) return 'foreign';
  if (new Set(order).size !== order.length) return 'duplicate';
  if (order.length !== others.length) return 'incomplete';
  return '';
}
const BALLOT_ERR = { 'not-member': 'Du bist in dieser Runde nicht dabei.', missing: 'Kein Ranking vorhanden.', self: 'Du kannst dich nicht selbst einordnen.', foreign: 'Im Ranking steht jemand, der nicht zur Runde gehört.', duplicate: 'Jemand steht doppelt im Ranking.', incomplete: 'Es fehlen Personen im Ranking.', late: 'Die Frist ist abgelaufen.' };

// Wertung: ballots = {voterId: Stimmzettel-Dokument}. Zählt nur bestätigte, gültige, rechtzeitige Abgaben.
function prResult(round, ballots, prev) {
  const members = round.members || [], m = members.length - 1, min = round.min || 5;
  const acc = Object.fromEntries(members.map((id) => [id, { id, sum: 0, n: 0 }]));
  let valid = 0, skipped = 0; const rejected = [];
  for (const voter of members) {
    const b = ballots[voter]; if (!b) continue;
    if (b.skip) { skipped++; continue; }
    if (!b.final) continue;
    const at = ms(b.finalAt);
    let why = ballotError(b.final, members, voter);
    if (!why && at != null && at >= round.close) why = 'late';
    if (why) { rejected.push({ voter, why }); continue; }
    valid++;
    b.final.forEach((id, i) => { acc[id].sum += m - (i + 1); acc[id].n++; });
  }
  const rows = Object.values(acc);
  // exakter Vergleich ohne Rundung: sum/n (m ist für alle gleich)
  const cmp = (a, b) => (a.n && b.n ? b.sum * a.n - a.sum * b.n : (b.n ? 1 : 0) - (a.n ? 1 : 0));
  rows.sort((a, b) => cmp(a, b) || a.id.localeCompare(b.id));
  rows.forEach((r, i) => { r.score = r.n && m >= 2 ? (100 * r.sum) / (r.n * (m - 1)) : null; r.place = i && !cmp(rows[i - 1], r) ? rows[i - 1].place : i + 1; });
  const short = rows.filter((r) => r.n < min).length;
  const out = { rows, valid, skipped, rejected, short, ok: m >= 2 && short === 0 };
  if (prev) withDelta(out.rows, prev);
  return out;
}
// Platzänderung zur vorigen veröffentlichten Runde; 'new' bei erster Teilnahme
function withDelta(rows, prevRows) {
  const pp = Object.fromEntries((prevRows || []).map((r) => [r.id, r.place ?? r.p]));
  for (const r of rows) r.delta = pp[r.id] == null ? 'new' : pp[r.id] - (r.place ?? r.p);
  return rows;
}
// Kompakte, unveränderliche Form fürs Speichern
const packPr = (res) => ({ rows: res.rows.map((r) => ({ id: r.id, s: r.score, n: r.n, p: r.place })), valid: res.valid, skipped: res.skipped });

// zufällige Startreihenfolge (Fisher-Yates)
function shuffle(a, rnd = Math.random) {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}
// Reihenfolge mit dem aktuellen Teilnehmerkreis abgleichen (z. B. Startreihenfolge aus älterem Stand)
function alignOrder(order, members, voter) {
  const others = members.filter((x) => x !== voter);
  const keep = (order || []).filter((x, i, a) => others.includes(x) && a.indexOf(x) === i);
  return [...keep, ...others.filter((x) => !keep.includes(x))];
}
function move(order, from, to) {
  const x = order.slice(); if (from < 0 || from >= x.length) return x;
  to = Math.max(0, Math.min(x.length - 1, to));
  const [v] = x.splice(from, 1); x.splice(to, 0, v); return x;
}

// ---------- Spielerkarten ----------
const CARD_CFG = {
  min: 5, cap: 99,
  attrs: [
    { id: 'MECH', t: 'Mechanik', d: 'Präzise Ausführung und Reaktionen', w: 20 },
    { id: 'MAK', t: 'Makro', d: 'Map Awareness, Objectives und Rotationen', w: 20 },
    { id: 'TEAM', t: 'Teamplay', d: 'Zusammenspiel und Unterstützung', w: 20 },
    { id: 'MENT', t: 'Mentalität', d: 'Ruhe nach Fehlern und Rückschlägen', w: 15 },
    { id: 'KOM', t: 'Kommunikation', d: 'Klare Calls und Zuhören', w: 15 },
    { id: 'FLEX', t: 'Flexibilität', d: 'Anpassung an Rollen, Champions und Spielsituationen', w: 10 },
  ],
  fun: [
    { id: 'TRASH', t: 'Trashtalk' }, { id: 'ENT', t: 'Entertainment' }, { id: 'COOK', t: 'Kochkünste' }, { id: 'TILT', t: 'Tilt-Gefahr' },
  ],
  tiers: [
    { min: 90, id: 'legendary', t: 'Legendary' }, { min: 80, id: 'elite', t: 'Elite' }, { min: 70, id: 'gold', t: 'Gold' },
    { min: 60, id: 'silver', t: 'Silber' }, { min: 0, id: 'bronze', t: 'Bronze' },
  ],
};
const CARD_TEMPLATES = [
  { name: 'Scouting 1 – Erste Eindrücke', open: [2027, 2, 7, 15, 0], close: [2027, 2, 21, 18, 0] },
  { name: 'Scouting 2 – Vor der LAN', open: [2027, 3, 15, 15, 0], close: [2027, 3, 26, 18, 0] },
];
function cardCfg(over) {
  const o = over && typeof over === 'object' ? over : {};
  const c = { ...CARD_CFG, ...o };
  if (o.weights) c.attrs = CARD_CFG.attrs.map((a) => ({ ...a, w: o.weights[a.id] ?? a.w }));
  return c;
}
const tierOf = (ovr, cfg = CARD_CFG) => (ovr == null ? null : cfg.tiers.find((t) => ovr >= t.min) || cfg.tiers[cfg.tiers.length - 1]);
const okVal = (v) => Number.isInteger(v) && v >= 1 && v <= 10;
// gültiger Kartenwert eines Merkmals: Mittelwert × 10, höchstens cap; null unter der Mindestzahl
function attrValue(vals, cfg = CARD_CFG) {
  const v = vals.filter(okVal);
  if (v.length < cfg.min) return { v: null, n: v.length };
  return { v: Math.min(cfg.cap, (v.reduce((s, x) => s + x, 0) / v.length) * 10), n: v.length };
}
// OVR aus sechs ungerundeten Kartenwerten, kaufmännisch gerundet; null, solange ein Wert fehlt
function ovr(a, cfg = CARD_CFG) {
  if (cfg.attrs.some((x) => a[x.id] == null)) return null;
  const sum = cfg.attrs.reduce((s, x) => s + x.w * a[x.id], 0) / cfg.attrs.reduce((s, x) => s + x.w, 0);
  return Math.min(cfg.cap, Math.floor(sum + 0.5 + 1e-9));
}
const cardRound = (v) => (v == null ? null : Math.floor(v + 0.5 + 1e-9));
// docs = {voterId: {r:{zielId:{MECH:..,f:{..},at}}}}
function cardResult(round, docs, cfg = CARD_CFG) {
  const members = round.members || [];
  const out = {};
  for (const t of members) {
    const a = {}, n = {}, f = {}, fn = {};
    const got = members.filter((v) => v !== t).map((v) => {
      const x = docs[v] && docs[v].r && docs[v].r[t]; if (!x) return null;
      const at = ms(x.at); if (at != null && at >= round.close) return null;
      return x;
    }).filter(Boolean);
    for (const x of cfg.attrs) { const r = attrValue(got.map((g) => g[x.id]), cfg); a[x.id] = r.v; n[x.id] = r.n; }
    for (const x of cfg.fun) { const r = attrValue(got.map((g) => g.f && g.f[x.id]), cfg); f[x.id] = r.v; fn[x.id] = r.n; }
    out[t] = { a, n, ovr: ovr(a, cfg), f, fn, raters: got.length };
  }
  return out;
}
// Fortschritt einer Person: wie viele Mitspieler vollständig (alle sechs Felder gesetzt, auch „kann ich nicht beurteilen“)
function rateState(x, cfg = CARD_CFG) {
  if (!x) return 'open';
  const set = cfg.attrs.filter((a) => Number.isInteger(x[a.id]) && x[a.id] >= 0 && x[a.id] <= 10).length;
  return set === cfg.attrs.length ? 'done' : set ? 'part' : 'open';
}
// Kompakt speichern (Werte ungerundet)
function packCards(res) {
  const o = {};
  for (const [id, r] of Object.entries(res)) o[id] = { a: r.a, n: r.n, o: r.ovr, f: r.f, fn: r.fn };
  return o;
}

return {berlinTs,fromLocal,toLocal,ROUND_LABEL,roundState,roundList,published,roundErrors,ms,PR_TEMPLATES,bordaPoints,ballotError,BALLOT_ERR,prResult,withDelta,packPr,shuffle,alignOrder,move,CARD_CFG,CARD_TEMPLATES,cardCfg,tierOf,attrValue,ovr,cardRound,cardResult,rateState,packCards}})();
const H=(()=>{
// Head-to-Head: reine Logik ohne Browser-Abhängigkeiten (auch in Node testbar).
// Ein Spiel: { id, q ('s'|'f'), t (ms), w (0|1), c, k, d, a, dur (s), tm (1|2), cs, dmg, vis, tk, pos } – fehlende Felder = null.

const POSL = { TOP: 'T', JUNGLE: 'J', MIDDLE: 'M', BOTTOM: 'B', UTILITY: 'U' };
// Eintrag aus stats.matches (Array, siehe riot-sync) in dieselbe Form bringen
function fromStats(id, m) {
  const q = m[5] === 420 ? 's' : m[5] === 440 ? 'f' : null;
  const n = (i) => (m[i] == null || m[i] === '' ? null : m[i]);
  return { id, q, t: m[6] || 0, w: m[1] ? 1 : 0, c: m[0], k: n(2), d: n(3), a: n(4), dur: n(7), tm: m[8] === 100 ? 1 : m[8] === 200 ? 2 : null,
    pos: POSL[m[9]] || '', dmg: n(10), cs: n(11), vis: n(12), tk: n(17) };
}
const num = (x) => typeof x === 'number' && Number.isFinite(x);

// Kennzahlen eines Spielers; fehlende Werte zählen nicht als 0, sondern verringern die Abdeckung (n von N)
function summary(games) {
  const G = games.slice().sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
  const g = G.length, w = G.filter((x) => x.w).length;
  const kda = G.filter((x) => num(x.k) && num(x.d) && num(x.a));
  const K = kda.reduce((s, x) => s + x.k, 0), D = kda.reduce((s, x) => s + x.d, 0), A = kda.reduce((s, x) => s + x.a, 0);
  const per = (f) => { const L = G.filter((x) => num(x[f]) && num(x.dur) && x.dur > 0); const min = L.reduce((s, x) => s + x.dur, 0) / 60; return { v: L.length ? L.reduce((s, x) => s + x[f], 0) / min : null, n: L.length }; };
  const kpL = G.filter((x) => num(x.tk) && x.tk > 0 && num(x.k) && num(x.a));
  let best = 0, cur = 0; for (const x of G) { cur = x.w ? cur + 1 : 0; best = Math.max(best, cur); }
  const ch = {}; for (const x of G) { const c = ch[x.c] || (ch[x.c] = { c: x.c, g: 0, w: 0 }); c.g++; c.w += x.w; }
  return {
    g, w, l: g - w, wr: g ? w / g : null,
    kdaN: kda.length, k: kda.length ? K / kda.length : null, d: kda.length ? D / kda.length : null, a: kda.length ? A / kda.length : null,
    ratio: !kda.length ? null : D === 0 ? 'perfect' : (K + A) / D, K, D, A,
    csm: per('cs'), dpm: per('dmg'), vpm: per('vis'),
    kp: { v: kpL.length ? kpL.reduce((s, x) => s + x.k + x.a, 0) / kpL.reduce((s, x) => s + x.tk, 0) : null, n: kpL.length },
    streak: best, last10: G.slice(-10).map((x) => x.w),
    champs: Object.values(ch).sort((a, b) => b.g - a.g || b.w - a.w || String(a.c).localeCompare(String(b.c))).slice(0, 3),
  };
}

// Direkte Duelle: nur Spiele mit identischer Match-ID. Gleiches Ergebnis = gleiches Team (zwei Teams pro Spiel).
// Widersprechen sich Team-Angabe und Ergebnis, wird das Spiel ausgeschlossen und gezählt.
function duels(A, B) {
  const bm = new Map(B.map((x) => [x.id, x]));
  const seen = new Set(), together = [], against = [];
  let bad = 0;
  for (const a of A) {
    if (seen.has(a.id)) continue; seen.add(a.id);
    const b = bm.get(a.id); if (!b) continue;
    if (a.q !== b.q) { bad++; continue; }
    const same = a.w === b.w;
    if (a.tm != null && b.tm != null && (a.tm === b.tm) !== same) { bad++; continue; }
    (same ? together : against).push({ id: a.id, q: a.q, t: a.t, dur: a.dur ?? b.dur ?? null, a, b });
  }
  const byT = (x, y) => y.t - x.t;
  together.sort(byT); against.sort(byT);
  const tw = together.filter((x) => x.a.w).length, aw = against.filter((x) => x.a.w).length;
  return {
    together: { g: together.length, w: tw, l: together.length - tw, wr: together.length ? tw / together.length : null, list: together },
    against: { g: against.length, a: aw, b: against.length - aw, list: against },
    bad,
  };
}

// Zeiträume; Challenge- und LAN-Daten werden nie gemischt
function range(key, now, ch, lan, custom) {
  const day = 864e5;
  if (key === 'lan') return { src: 'lan', from: lan.start, to: lan.end };
  if (key === '30') return { src: 'ch', from: Math.max(ch.start, now - 30 * day), to: Math.min(ch.end, now) };
  if (key === '7') return { src: 'ch', from: Math.max(ch.start, now - 7 * day), to: Math.min(ch.end, now) };
  if (key === 'custom' && custom && custom.from < custom.to) return { src: 'ch', from: Math.max(ch.start, custom.from), to: Math.min(ch.end, custom.to) };
  return { src: 'ch', from: ch.start, to: ch.end };
}
const within = (games, r, q) => games.filter((x) => x.t >= r.from && x.t < r.to && (!q || x.q === q));

// sachlicher Spruch aus den echten Zahlen
function line(d, an, bn) {
  const parts = [];
  if (d.together.g) parts.push(`Zusammen ${d.together.w} von ${d.together.g} gewonnen.`);
  if (d.against.g) parts.push(d.against.a === d.against.b ? `Gegeneinander steht's ${d.against.a}:${d.against.b}.` : `Gegeneinander steht's ${Math.max(d.against.a, d.against.b)}:${Math.min(d.against.a, d.against.b)} für ${d.against.a > d.against.b ? an : bn}.`);
  return parts.join(' ');
}

return {fromStats,summary,duels,range,within,line}})();
const Kitchen=(()=>{// Planwerte für die Einkaufsliste, kein Live-Preisvergleich.
const foods=[
 ['Nudeln','g',2.4],['Spaghetti','g',2.4],['Reis','g',3],['Kartoffeln','kg',1.8],['Mehl','g',1],['Zucker','g',1.5],['Haferflocken','g',2],
 ['Rinderhack','g',13],['Hackfleisch','g',10],['Hähnchenbrust','g',11],['Hähnchen','g',10],['Speck','g',14],['Salami','g',16],['Tofu','g',8],
 ['Tomaten','g',3.5],['Paprika','Stück',1],['Gurke','Stück',1],['Zwiebeln','Stück',.25],['Knoblauch','Zehen',.1],['Brokkoli','g',3.5],['Zucchini','Stück',1],
 ['Milch','l',1.2],['Sahne','ml',5],['Joghurt','g',2.5],['Butter','g',10],['Käse','g',10],['Gouda','g',9],['Parmesan','g',22],['Mozzarella','Packungen',1.1],
 ['Eier','Stück',.32],['Brötchen','Stück',.45],['Brot','Stück',2.8],['Toast','Packungen',1.8],['Öl','ml',3],['Olivenöl','ml',10],['Tomatenmark','g',6],
 ['Gehackte Tomaten','Dosen',1],['Kidneybohnen','Dosen',1],['Mais','Dosen',1],['Passierte Tomaten','ml',2],['Pizza','Stück',3],['Tortillas','Packungen',2.5],
 ['Salz','g',1],['Pfeffer','g',24],['Ketchup','ml',4],['Wasser','l',.5],['Cola','l',1.5],['Kaffee','g',18]
]
const units=['g','kg','ml','l','Stück','Packungen','Dosen','Flaschen','Zehen','Bund','EL','TL']
const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ')
const base=u=>({kg:'g',l:'ml'}[u]||u)
const factor=u=>['kg','l'].includes(u)?1000:1
const lookup=name=>foods.find(([n])=>norm(n)===norm(name))
function estimate(name,qty,unit){
 const entry=lookup(name)
 if(!entry||base(entry[1])!==base(unit))return null
 return Math.round(entry[2]*qty*factor(unit)*100/(['g','ml'].includes(base(unit))?1000:1))
}
function groceries(meals){
 const groups=new Map()
 for(const m of meals)for(const item of m.ingredients||[]){
  if(!item?.name||!units.includes(item.unit)||!(item.qty>0))continue
  const u=base(item.unit),id='food_'+encodeURIComponent(norm(item.name)+'|'+u).replaceAll('.','%2E')
  const g=groups.get(id)||{id,name:item.name,qty:0,unit:u,cents:0,unknown:false,dishes:new Set()}
  g.qty+=item.qty*factor(item.unit)
  if(item.cost==null)g.unknown=true
  else g.cents+=item.cost
  g.dishes.add(m.dish)
  groups.set(id,g)
 }
 return Array.from(groups.values(),g=>{
  const amount=Math.round(g.qty*1000)/1000
  const large=['g','ml'].includes(g.unit)&&amount>=1000
  return {...g,amount,qty:large?amount/1000:amount,unit:large?(g.unit==='g'?'kg':'l'):g.unit,dishes:[...g.dishes]}
 }).sort((a,b)=>a.name.localeCompare(b.name,'de'))
}

return {foods,units,estimate,lookup,groceries}})();
const {extend,roadOpen,splitCash,fewerTransfers}=(()=>{
const stations=[
 [100,'Der Grind beginnt','challenge','Regeln ansehen'],
 [75,'Große Klappe, kleiner Championpool','power-ranking','Team sortieren','power'],
 [50,'Scouting-Abteilung eröffnet','spielerkarten/bewerten','Mitspieler bewerten','cards'],
 [30,'Was spielen wir in Houstrup?','spiele','Spiel vorschlagen'],
 [14,'Zeit für persönliche Differenzen','duell','Rivalen auswählen','h2h'],
 [7,'Letzter Reality Check','power-ranking','Finales Ranking abgeben','power'],
 [3,'Wer hat die Mehrfachsteckdose?','technik','Packliste prüfen'],
 [1,'Morgen ist es so weit','haus','Anreise prüfen'],
 [0,'Willkommen in Houstrup','heute','Zum Tagesplan']
]
function schedule(ev,cm){
 return stations.map(([day,title,link,cta,feature])=>{
  const date=new Date(Date.UTC(2027,2,29-day)).toISOString().slice(0,10)
  const cfg=ev.road?.['d'+day]||{}
  return {day,title:cfg.title||title,link:stations.some(s=>s[2]===cfg.link)?cfg.link:link,cta:cfg.cta||cta,feature,
   note:cfg.note||'',at:cfg.at||cm.fromLocal(date+'T15:00'),active:cfg.active===true}
 }).sort((a,b)=>a.at-b.at)
}
const questions=[
 ['victim','Wer wird das fünfte Opfer des ersten Pentakills?','Clip oder Ereignisverlauf erforderlich.'],
 ['ten','Wer geht zuerst 0/10?','Zehnter Tod vor dem ersten Kill derselben Partie.'],
 ['ff','Wer startet den ersten Surrender-Vote?','Auch gescheiterte Votes zählen.'],
 ['loss','Wer hat die längste Niederlagenserie?','Keine Remakes. Pausen unterbrechen die Serie nicht.'],
 ['uninstall','Wer deinstalliert League zuerst?','Nur bestätigte Deinstallation.'],
 ['time','Wer spielt die meisten Stunden?','Spielzeit ohne Warteschlangen.'],
 ['sleep','Wer geht in der ersten Nacht zuerst schlafen?','Nachtruhe, kein Powernap.'],
 ['wake','Wer steht am ersten vollen Tag zuletzt auf?','Endgültiges Aufstehen.'],
 ['shower','Wer duscht nach Ankunft zuletzt zum ersten Mal?','Nur freiwillige, vollständige Bestätigung.'],
 ['forgot','Wer vergisst zuerst etwas zu Hause?','Bei Anreise bestätigt.'],
 ['damage','Wer verursacht den ersten Sachschaden?','Bestätigtes Ereignis ohne persönliche Details.'],
 ['food','Wer beschwert sich zuerst über das Essen?','Von der Gruppe bestätigte Beschwerde.'],
 ['games','Wie viele League-Partien spielen wir?','Jede Match-ID einmal.','Spiele'],
 ['hours','Wie viele Ingame-Stunden sammeln wir?','Summe aller Personenstunden.','Stunden'],
 ['deaths','Wie oft sterben wir insgesamt?','Nur LAN-Teilnehmer.','Tode'],
 ['cost','Wie hoch ist der gemeinsame Einkauf?','Nach Erstattungen, ohne private Ausgaben.','Euro'],
 ['pizza','Wie viele Pizzen essen wir?','Geteilte Pizza nur einmal.','Pizzen'],
 ['strikes','Wie viele Strikes werden vergeben?','Nur gültige Vergaben während der LAN.','Strikes'],
 ['longest','Wie lange dauert das längste Spiel?','Keine Abbrüche oder Remakes.','mm:ss']
]
function number(id,value){
 const s=String(value).trim().replace(',','.')
 if(id==='longest')return /^\d{1,4}:[0-5]\d$/.test(s)?+s.split(':')[0]*60 + +s.split(':')[1]:null
 if(!/^\d{1,8}(\.\d{1,2})?$/.test(s))return null
 const scale={cost:100,hours:100,pizza:2}[id]||1
 const v=Math.round(+s*100)*scale/100
 return Number.isInteger(v)?v:null
}
function winners(bets,result){
 if(result==null)return []
 const dist=Object.entries(bets).filter(([,v])=>v!=null).map(([k,v])=>[k,Array.isArray(result)?(result.includes(v)?0:Infinity):Math.abs(v-result)])
 const min=Math.min(...dist.map(x=>x[1]))
 return dist.filter(x=>Number.isFinite(min)&&x[1]===min).map(x=>x[0])
}
function purchases(rows){
 const groups=new Map()
 for(const r of rows){
  const u={kg:'g',l:'ml'}[r.unit]||r.unit,f=u===r.unit?1:1000
  if(!r.name.trim()||!(r.base>0&&r.count>0&&r.qty>0&&r.pack>0&&r.stock>=0))throw Error('Mengen und Portionen prüfen.')
  const key=[r.name.trim().toLowerCase(),u,r.variant||''].join('|')
  const g=groups.get(key)||{name:r.name,unit:u,qty:0,stock:r.stock*f,pack:r.pack*f,meals:[]}
  if(g.stock!==r.stock*f||g.pack!==r.pack*f)throw Error('Für dieselbe Zutat Vorrat und Packungsgröße einheitlich angeben.')
  g.qty+=r.qty*f*r.count/r.base
  g.meals.push(r.dish)
  groups.set(key,g)
 }
 return [...groups].map(([key,g])=>({...g,key,need:Math.max(0,g.qty-g.stock),packs:Math.max(0,Math.ceil((g.qty-g.stock)/g.pack-1e-10))}))
}
function recap(groups){
 const games=new Map()
 let seconds=0, timed=0,longest=0
 for(const list of groups)for(const m of new Map(list.map(m=>[m.id,m])).values()){
  games.set(m.id,m)
  if(m.dur>0){seconds+=m.dur;timed++;longest=Math.max(longest,m.dur)}
 }
 return {games:games.size,seconds,timed,longest}
}
function splitCash(amount,weights,fixed=false){
 if(!Number.isSafeInteger(amount)||!weights.length||weights.some(x=>!Number.isSafeInteger(x)||x<=0))throw Error('Anteile positiv und vollständig angeben.')
 const sum=weights.reduce((a,b)=>a+b,0)
 if(fixed){
  if(sum!==amount)throw Error('Teilbeträge müssen genau der Gesamtsumme entsprechen.')
  return weights
 }
 const raw=weights.map(x=>Math.abs(amount)*x/sum)
 const result=raw.map(Math.floor)
 const order=raw.map((x,i)=>[i,x-result[i]]).sort((a,b)=>b[1]-a[1])
 const rest=Math.abs(amount)-result.reduce((a,b)=>a+b,0)
 for(let i=0;i<rest;i++)result[order[i][0]]++
 return result.map(x=>x*Math.sign(amount))
}
function fewerTransfers(bal,greedy){
 const rows=Object.entries(bal).filter(x=>x[1]!==0)
 if(rows.length>12||rows.reduce((s,x)=>s+x[1],0)!==0)return greedy
 let best=greedy,steps=0
 function visit(i,path){
  while(i<rows.length&&!rows[i][1])i++
  if(i===rows.length){if(path.length<best.length)best=path;return}
  if(++steps>25000||path.length+1>=best.length)return
  const tried=new Set()
  for(let j=i+1;j<rows.length;j++){
   const [a,x]=rows[i],[b,y]=rows[j]
   if(x*y>=0||tried.has(y))continue
   tried.add(y)
   const z=Math.min(Math.abs(x),Math.abs(y)),delta=x<0?z:-z
   rows[i][1]+=delta;rows[j][1]-=delta
   visit(i,[...path,x<0?[a,b,z]:[b,a,z]])
   rows[i][1]-=delta;rows[j][1]+=delta
   if(x===-y)break
  }
 }
 visit(0,[])
 return best
}

const modes=[
 ['balanced','Balanced Teams','Wir suchen zwei möglichst gleich starke Teams und achten auf eure Wunschrollen.'],
 ['random','Komplett zufällig','Das Los entscheidet. Beschwerden bitte direkt an den Zufallsgenerator.'],
 ['draft','Captains Draft','Zwei Captains wählen ihre Teams abwechselnd selbst.'],
 ['off','Offrole Only','Heute darf jeder zeigen, warum er seine Mainrolle spielt.'],
 ['extreme','Höchste gegen niedrigste Elo','Die fünf höchsten Ratings gegen die fünf niedrigsten. David gegen Goliath.'],
 ['mystery','Mystery Teams','Die Teams stehen schon fest. Wer mit wem spielt, erfahrt ihr beim Reveal.']
]
const avg=a=>a.reduce((s,n)=>s+n,0)/a.length
function history(rounds){
 const elo={}, games={}, played={}, last={},seen=new Set()
 for(const [i,r] of rounds.entries()){
  if(seen.has(r.id)||r.cancel)continue
  seen.add(r.id)
  const key=p=>p.id
  for(const p of [...r.a,...r.b]){played[p.id]=(played[p.id]||0)+1;last[p.id]=i}
  if(!r.rated||!['a','b'].includes(r.win))continue
  const rating=p=>elo[key(p)]??1000
  const expected=1/(1+10**((avg(r.b.map(rating))-avg(r.a.map(rating)))/400))
  const change=32*(Number(r.win==='a')-expected)
  for(const team of ['a','b'])for(const p of r[team]){
   elo[p.id]=rating(p)+(team==='a'?change:-change)
   games[p.id]=(games[p.id]||0)+1
  }
 }
 return {elo,games,played,last}
}
function strength(players,h){
 const pct=(values,x)=>{
  const vs=values.filter(Number.isFinite)
  if(!Number.isFinite(x)||vs.length<2)return 50
  return 100*(vs.filter(v=>v<x).length+(vs.filter(v=>v===x).length-1)/2)/(vs.length-1)
 }
 const elo=p=>h.elo[p.id]??1000
 return players.map(p=>{
  const w=Math.min(10,h.games[p.id]||0)/20
  return {...p,elo:elo(p),s:(.75-w)*pct(players.map(x=>x.rank),p.rank)+w*pct(players.map(elo),elo(p))+.25*(p.ovr??50)}
 })
}
const roles=['TOP','JGL','MID','ADC','SUP']
function place(team,mode){
 let best
 function solve(rest,line,cost){
  if(best&&best.cost<=cost)return
  if(!rest.length){best={line,cost};return}
  const role=roles[line.length]
  for(const p of rest){
   if(p.no?.includes(role)||p.lock&&p.lock!==role||mode==='off'&&p.main===role)continue
   const c=p.main===role||p.fill?0:p.second===role?1:p.also?.includes(role)?3:Infinity
   if(Number.isFinite(c))solve(rest.filter(q=>q!==p),[...line,{...p,role}],cost+c)
  }
 }
 solve(team,[],0)
 return best
}
function generate(roster,rounds,mode,seed,source='rank',pairs=[]){
 const h=history(rounds)
 let state=seed
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const ps=strength(roster,h).filter(p=>p.here).map(p=>({...p,lot:rand()})).sort((a,b)=>
 (h.played[a.id]||0)-(h.played[b.id]||0)||(h.last[a.id]??-1)-(h.last[b.id]??-1)||a.lot-b.lot)
 if(ps.length<10)throw Error('Es fehlen noch '+(10-ps.length)+' für ein 5v5.')
 const ten=ps.slice(0,10),bank=ps.slice(10)
 if(new Set(ps.map(p=>p.id)).size!==ps.length)throw Error('Doppelte Person.')
 if(ten.some(p=>!p.main&&(!p.fill||mode==='off')))throw Error('Bitte Hauptrolle oder Fill wählen. Offrole braucht eine Hauptrolle.')
 if(bank.some(p=>p.side||p.lock||pairs.some(pair=>pair.slice(0,2).includes(p.id))))throw Error('Fixierte Person auf der Bank. Anwesenheit oder Vorgabe prüfen.')
 if(mode==='extreme'){
  if(ten.some(p=>!Number.isFinite(p[source])))throw Error('Fehlendes Rating. Quelle wechseln oder Rang ergänzen.')
  ten.sort((a,b)=>b[source]-a[source]||a.lot-b.lot)
 }
 const options=[]
 for(let mask=1;mask<1024;mask++){
  if(mode==='extreme'&&mask!==31)continue
  if(!ten.some(p=>p.side)&&!(mask&1))continue
  const A=ten.filter((_,i)=>mask>>i&1)
  if(A.length!==5)continue
  const B=ten.filter(p=>!A.includes(p))
  if(A.some(p=>p.side==='b')||B.some(p=>p.side==='a'))continue
  const has=id=>A.some(p=>p.id===id)
  if(pairs.some(([x,y,same])=> (has(x)===has(y))!==same))continue
  const a=place(A,mode),b=place(B,mode)
  if(!a||!b)continue
  const diff=avg(A.map(p=>p.s))-avg(B.map(p=>p.s))
  options.push({a:a.line,b:b.line,score:Math.abs(diff)+a.cost+b.cost,chance:ten.filter(p=>p.rank==null&&p.ovr==null&&!h.games[p.id]).length>5?null:Math.round(100/(1+10**(-diff/60))),tie:rand()})
 }
 if(!options.length)throw Error('Keine gültige Rollenverteilung. Ausschlüsse, feste Teams und zweite Besetzung jeder Rolle prüfen.')
 options.sort((x,y)=>(mode==='random'||mode==='draft'?0:x.score-y.score)||x.tie-y.tie)
 return {...options[0],bank,mode,seed,version:1,choices:options.length}
}


let token='',account=''
function privateTools(c,add,helpers){
 const {r,S,esc,CM,idOf}=c
 const {act,btn,box,safe,el,options,stamp}=helpers
 const cfg=window.LAN_CONFIG
 if(!cfg?.personalApi||!['haus','pickem'].includes(r))return
 const api=new URL(cfg.personalApi)
 if(api.protocol!=='https:')return
 const root=add(box('Persönlicher Bereich','<section data-member></section>',true),true)
 const target=el(root,'[data-member]')
 const member=idOf(S.me)
 if(account!==member)token=''
 async function call(action){
  if(!navigator.onLine)throw Error('Bitte Verbindung herstellen.')
  const res=await fetch(api,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify(action)})
  if(!res.ok)throw Error('Zugang, Eingabe, Frist oder Verfügbarkeit prüfen. Bei abgelaufener Sitzung erneut anmelden.')
  const data=await res.json()
  if(data.id!==member){token='';throw Error('Das persönliche Konto passt nicht zum Spielerprofil.')}
  if(root.isConnected)show(data)
 }
 function login(){
  target.innerHTML='<form><p>Für private Angaben brauchst du dein separat eingerichtetes Firebase-Konto. Das Gruppenpasswort bleibt unverändert.</p><input type="email" placeholder="E-Mail" name="email" required autocomplete="username"><input name="password" type="password" placeholder="Persönliches Firebase-Passwort" required autocomplete="current-password"><button class="btn gold sm">Anmelden</button></form>'
  el(target,'form').onsubmit=safe(async e=>{
   const form=e.target
   const body=JSON.stringify({...Object.fromEntries(new FormData(form)),returnSecureToken:true})
   form.reset()
   const res=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+encodeURIComponent(cfg.firebase.apiKey),{method:'POST',headers:{'Content-Type':'application/json'},body})
   if(!res.ok)throw Error('Anmeldung fehlgeschlagen.')
   token=(await res.json()).idToken;account=member
   await call({type:'view'})
  })
 }
 function show(d){
  target.innerHTML='<h3>'+esc(d.id)+'</h3>'+btn('out','Abmelden')+btn('update','Aktualisieren')
  act(target,'out',()=>{token='';login()});act(target,'update',()=>call({type:'view'}))
  function section(html){
   const part=document.createElement('section')
   part.innerHTML=html;target.append(part);return part
  }
  function form(part,fn){
   el(part,'form').onsubmit=safe(e=>call(fn(Object.fromEntries(new FormData(e.target)))))
  }
  if(r==='pickem'){
   const points={}
   for(const [key,title,rule,unit] of questions){
    const game=d.pick[key],draft=S.ev.bonus?.[key]
    if(!game){
     if(d.admin&&draft?.active){
      const a=section('<p>'+esc(draft.title)+' · '+stamp(draft.close)+'</p>'+btn('activate','Frist bestätigen und aktivieren'))
      act(a,'activate',()=>call({type:'activate',key,title:draft.title,rule:draft.rule,close:draft.close}))
     }
     continue
    }
    const scale={cost:100,hours:100,pizza:2}[key]||1
    const format=x=>x==null?'–':key==='longest'?Math.floor(x/60)+':'+String(x%60).padStart(2,'0'):unit?String(x/scale):String(x)
    const result=game.result
    for(const id of result?.winners||[])points[id]=(points[id]||0)+1
    const a=section('<h3>'+esc(game.title||title)+'</h3><p>'+esc(game.rule||rule)+' · '+stamp(game.close)+'</p><p>Mein Tipp · '+esc(format(game.mine))+'</p>'+
    (game.canTip?'<form>'+(unit?'<input name="value" required placeholder="'+esc(unit)+'">':'<select name="value" required>'+options([['','Wählen'],...d.users.map(x=>[x,x]),['none','Niemand']],game.mine,esc)+'</select>')+'<button class="btn gold sm">Tipp speichern</button></form>':'<p>Abgabe gesperrt</p>')+
    (result?'<p>Ergebnis · '+esc(format(result.value))+' · '+esc(result.reason)+' · Punkt für '+esc(result.winners.join(', ')||'niemanden')+'</p>':''))
    if(game.canTip)form(a,x=>({type:'tip',key,value:x.value}))
    if(d.admin&&Date.now()>=game.close){
     const x=section('<form><label>Ergebnis · '+esc(unit||'Spieler-IDs mit Komma oder none')+'<input name="value"></label><label>Nachweis oder Begründung<input required name="reason"></label><label><input type="checkbox" name="cancel">Annullieren</label><button class="btn ghost sm">Ergebnis bestätigen</button></form>')
     form(x,v=>({...v,type:'resolve',key,cancel:!!v.cancel}))
    }
   }
   section('<h3>Zusatzpunkte</h3>'+Object.entries(points).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'<p>'+esc(k)+' · '+v+'</p>').join(''))
   return
  }
  const wish=section('<form><label>Privater Zimmer- und Mitbewohnerwunsch · keine Zusage<input name="value" maxlength="120" value="'+esc(d.wish)+'"></label><button class="btn ghost sm">Wunsch speichern</button></form>')
  form(wish,x=>({type:'wish',value:x.value}))
  if(d.admin)section(Object.entries(d.wishes||{}).map(([k,v])=>'<p>'+esc(k)+' · '+esc(v)+'</p>').join(''))
  for(const type of ['rooms','seats']){
   const seats=type==='seats',plan=d[type]||[]
   section('<h3>'+(seats?'Sitzplätze':'Zimmer')+'</h3>'+plan.map(x=>'<p>'+esc(x.group)+' · '+esc(x.place)+' · '+esc(x.blocked?'Gesperrt':x.who||'Frei')+'</p>').join(''))
   if(!(seats?d.owner:d.admin))continue
   const rows=d[type+'Draft']||plan
   const a=section('<form><p>Eine Zeile pro Platz. '+(seats?'Tisch | Platz | Spieler-ID':'Zimmer | Bett | Spieler-ID | Bettenzahl')+'. Für gesperrte Plätze X einsetzen. Freie Plätze ohne ID lassen.</p><p>'+esc(d.users.join(', '))+'</p><textarea name="rows" rows="6">'+esc(rows.map(x=>[x.group,x.place,x.blocked?'X':x.who,...(seats?[]:[x.beds])].join(' | ')).join('\n'))+'</textarea><label><input type="checkbox" name="publish">Plan jetzt veröffentlichen</label><button class="btn gold sm">Plan speichern</button></form>')
   form(a,v=>({type,publish:!!v.publish,rows:v.rows.split('\n').filter(l=>l.trim()).map(l=>{
    const [group,place,p,beds]=l.split('|').map(x=>x.trim())
    return {group,place,who:p==='X'?'':p,blocked:p==='X',beds:Number(beds)}
   })}))
  }
  for(const key of ['out','back']){
   const dir=d.rides[key]||{},mine=dir[d.id]||{}
   const a=section('<h3>'+(key==='out'?'Hinfahrt':'Rückfahrt')+'</h3><form><label>Treffpunkt<input name="place" required value="'+esc(mine.place)+'"></label><label>Abfahrt<input name="at" type="datetime-local" required value="'+CM.toLocal(mine.at)+'"></label><label>Mitfahrerplätze<input name="seats" type="number" min="1" max="12" value="'+(mine.seats||1)+'"></label><label>Platz für PCs, Monitore und Umweg<input name="note" value="'+esc(mine.note)+'"></label><button class="btn ghost sm">Als Fahrer speichern</button></form>')
   form(a,v=>({...v,type:'car',key,at:CM.fromLocal(v.at),seats:Number(v.seats)}))
   for(const [id,car] of Object.entries(dir)){
    const joined=car.yes.includes(d.id)||car.waiting.includes(d.id)
    const p=section('<p>'+esc(id)+' · '+stamp(car.at)+' · '+esc(car.place)+' · '+esc(car.note)+' · '+car.yes.length+'/'+car.seats+' · '+esc(car.yes.join(', '))+'</p>')
    function action(other,types){
     const row=section(esc(other)+types.map(([k,t])=>btn(k,t)).join(''))
     for(const [type] of types)act(row,type,()=>call({type,key,other}))
    }
    if(id===d.id)for(const oid of car.waiting)action(oid,[['agree','Zusagen'],['reject','Ablehnen']])
    else action(id,joined?[['leave','Absagen']]:[['request','Mitfahrt anfragen']])
   }
  }
 }
 if(token)call({type:'view'}).catch(login);else login()
}





const stamp=t=>new Date(t).toLocaleString('de-DE',{timeZone:'Europe/Berlin',dateStyle:'medium',timeStyle:'short'})
const btn=(a,t)=>'<button type="button" class="btn ghost sm" data-do="'+a+'">'+t+'</button>'
const box=(t,h,open=false)=>'<details class="frame lan" '+(open?'open':'')+'><summary>'+t+'</summary>'+h+'</details>'
const save='<button class="btn gold sm">Speichern</button>'
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
const write=(k,x)=>localStorage.setItem(k,JSON.stringify(x))
const safe=fn=>async e=>{e.preventDefault();try{await fn(e)}catch(err){alert(err.message||'Konnte nicht gespeichert werden.')}}
const el=(v,s)=>v.querySelector(s)
const act=(v,k,fn)=>{const b=el(v,'[data-do="'+k+'"]');if(b)b.onclick=safe(fn)}
const check=x=>x?' checked':''
const options=(a,current,esc)=>a.map(([v,t])=>'<option value="'+esc(v)+'" '+(v===current?'selected':'')+'>'+esc(t)+'</option>').join('')
function roadOpen(ev,id){
 return !!ev.features?.milestones&&stations.some(([day,,,,f])=>{
  const c=ev.road?.['d'+day]
  return f===id&&c?.active&&c.at<=Date.now()
 })
}
let timer,slideTimer
function extend(c){
 const {r,v,S,admin,esc,featVisible,featOn,CM,render,names,toast}=c
 clearInterval(timer);clearTimeout(slideTimer)
 const key='dk27-'+S.ev.id+'-'+c.idOf(S.me)+'-'
 const add=(html,first=false)=>{
  const div=document.createElement('div')
  div.className='lan-wrap'
  div.innerHTML=html
  if(first)v.prepend(div);else v.append(div)
  return div
 }
 const setup=async patch=>{
  if(!admin||!navigator.onLine)throw Error('Nur online als Admin verfügbar.')
  await S.store.put('meta','event',patch)
  toast('Gespeichert.')
 }
 const enabled=k=>admin||S.ev.extra?.[k]===true
 if(r==='admin'&&admin){
  const flags=[['pick','Zusatzfragen'],['orga','Orga-Hilfen'],['inbox','Postfach']]
  const a=add(box('LAN-Erweiterungen',flags.map(([k,t])=>'<label><input type="checkbox" data-extra="'+k+'"'+check(S.ev.extra?.[k])+'>'+t+'</label>').join('')+'<p>Freigabe zeigt die Werkzeuge. Private Eingaben und Sitzplätze bleiben ohne persönliches Backend gesperrt.</p><a href="#meilensteine">Road to Houstrup bearbeiten</a>',true))
  a.querySelectorAll('[data-extra]').forEach(x=>x.onchange=safe(()=>setup({extra:{[x.dataset.extra]:x.checked}})))
 }
 const road=schedule(S.ev,CM)
 const active=road.filter(x=>x.active)
 const now=Date.now()
 const due=active.filter(x=>x.at<=now)
 const next=active[due.length]
 if(featVisible('milestones')&&['meilensteine','kalender','heute'].includes(r)){
  if(r==='meilensteine')v.replaceChildren()
  const line=(x,when)=>'<li><b>'+(x.at<=when?'✓ '+esc(x.title):'🔒 '+(admin?esc(x.title):'Noch gesperrt'))+'</b> · '+stamp(x.at)+(x.at<=when?'<p>'+esc(x.note)+' <a href="#'+x.link+'">'+esc(x.cta)+'</a></p>':'')+'</li>'
  const banner=now>=c.T_LEAVE?'Danke, Houstrup! <a href="#statistik">Rückblick</a>':now>=c.T_ARRIVE?'<img src="img/pyo-dk2027-v4.webp?v=91" alt="pYo in Houstrup"><a href="#heute">Zum Tagesplan</a>':now>=Date.parse('2026-12-19T15:00:00+01:00')&&now<Date.parse('2026-12-19T18:00:00+01:00')?'Challenge-Start heute um 18 Uhr':now>=Date.parse('2027-03-28T15:00:00+02:00')&&now<Date.parse('2027-03-28T18:00:00+02:00')?'Die Challenge endet heute um 18 Uhr.':''
  const a=add(box('Road to Houstrup · '+due.length+' / '+active.length+' <small data-tick></small>',banner+'<ol>'+active.map(x=>line(x,now)).join('')+'</ol>'+(admin?'<a href="#meilensteine">Stationen verwalten</a>':'')+'<p><a href="#technik">Technik</a> · <a href="#einkauf">Einkauf</a> · <a href="#haus">Haus</a></p>',r==='meilensteine'||!!banner),true)
  if(next){
   const tick=()=>{
    if(!a.isConnected){clearInterval(timer);return}
    const s=Math.ceil((next.at-Date.now())/1000)
    if(s<=0){clearInterval(timer);if(!v.querySelector('input:focus,textarea:focus'))render(true);return}
    el(a,'[data-tick]').textContent=' · Nächste Freischaltung in '+Math.floor(s/86400)+' T '+[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')
   }
   timer=setInterval(tick,1000);tick()
  }
  if(admin&&r==='meilensteine'){
   const m=add('<section class="frame lan"><h2>Vorschau</h2><p>Berliner Ortszeit. Nur sichtbare Bereiche werden freigeschaltet. Runden und Märkte separat planen. Keine vertraulichen Inhalte eintragen.</p><input type="datetime-local" value="'+CM.toLocal(now)+'"><ol></ol></section>')
   const preview=()=>el(m,'ol').innerHTML=road.map(x=>line(x,CM.fromLocal(el(m,'input').value))).join('')
   el(m,'input').onchange=preview;preview()
   for(const x of road){
    const row=add(box('T−'+x.day+' · '+esc(x.title)+' · '+(x.active?'Geplant':'Entwurf'),'<form><label>Titel<input name="title" required maxlength="90" value="'+esc(x.title)+'"></label><label>Hinweis<input name="note" maxlength="400" value="'+esc(x.note)+'"></label><label>Ziel<select name="link">'+options(stations.map(z=>[z[2],z[2]]),x.link,esc)+'</select></label><label>Linktext<input name="cta" required value="'+esc(x.cta)+'"></label><label>Termin<input name="at" type="datetime-local" required value="'+CM.toLocal(x.at)+'"></label><label><input type="checkbox" name="active"'+check(x.active)+'>Bei aktivierter Road freigeben</label>'+save+'</form>'))
    el(row,'form').onsubmit=safe(e=>{
     const data=Object.fromEntries(new FormData(e.target)),at=CM.fromLocal(data.at)
     if(CM.toLocal(at)!==data.at)throw Error('Ungültige Berliner Ortszeit.')
     return setup({road:{['d'+x.day]:{...data,at,active:!!data.active}}})
    })
   }
  }
 }
 if(enabled('inbox')&&['heute','community','kalender'].includes(r)){
  const readIds=read(key+'read',[])
  const messages=(featOn('milestones')?due:[]).filter(x=>now-x.at<7*86400000)
  const deadline=Date.parse('2027-03-29T15:00:00+02:00')
  if(deadline-now>0&&deadline-now<=7200000)messages.push({title:'Letzte Chance für Pick’ems',at:deadline-7200000,link:'pickem'})
  const unread=messages.filter(x=>!readIds.includes(x.at))
  const a=add(box('Postfach · '+unread.length+' ungelesen',messages.map(x=>'<p><a href="#'+x.link+'">'+esc(x.title)+'</a> · '+stamp(x.at)+'</p>').join('')+(unread.length?btn('read','Auf diesem Gerät als gelesen markieren'):'<p>Alles gelesen.</p>')+'<p>Externer Push ist nicht eingerichtet.</p>',!!unread.length))
  act(a,'read',()=>{write(key+'read',messages.map(x=>x.at));render(true)})
 }
 if(window.LAN_CONFIG?.personalApi)privateTools(c,add,{act,btn,box,safe,el,options,stamp})
 if(r==='haus')add(box('Sitzplan','<p>Sitzplatzvergabe gesperrt – Nicolas verteilt die Plätze</p><p>Zimmerwünsche und Fahrten benötigen ein verifiziertes Konto.</p>',true))
 if(r==='teams'&&admin)teamUI(c,add,key)
 if(r==='pickem'&&enabled('pick'))pickUI(c,add,setup)
 if(enabled('orga'))orga(c,add,key)
 if(r==='wrapped'&&Date.now()>=Date.parse('2027-04-05T18:00+02:00')&&S.wrapScope!=='ch')story(c,add)
 if(r==='hilfe')add(box('Als App installieren','<p>iPhone oder iPad · In Safari „Teilen“ und „Zum Home-Bildschirm“ wählen.</p><p>Android · In Chrome das Menü öffnen und „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.</p><p>Am Computer das Installationssymbol in der Adressleiste verwenden, sofern verfügbar. Für Änderungen brauchst du eine Verbindung.</p>',true),true)
}

function teamUI(c,add,key){
 const {names,S,idOf,profOf,scoreOf,cardData,admin,EV,esc,render}=c
 const rounds=S.ev.lanRounds||[],h=history(rounds)
 const prefs=read(key+'teams',{})
 const roleOptions=[['','Profil'],['fill','Fill'],...EV.ROLES.map(x=>[x.id,x.t])]
 const roster=names.map(n=>{
  const id=idOf(n),p=profOf(n),s=scoreOf(n)
  return {...p,id,n,rank:s.src==='none'||/\((Solo|Flex)\)/.test(s.txt)?null:s.v,txt:s.txt,ovr:S.cards&&c.featOn('cards')?cardData(n).o:null}
 })
 const panel=add(box('LAN-Lobby · 5 gegen 5','<p>Wer ist da? Auswahl und Rollenwünsche bleiben auf diesem Gerät. Die Queue wählst du im bisherigen Generator.</p>'+
 roster.map(p=>'<div class="lan-person"><label><input type="checkbox" value="'+p.id+'"'+check(prefs[p.id]?.here)+'>'+esc(p.n)+' · '+Math.round(h.elo[p.id]??1000)+'</label><select aria-label="Rolle für heute">'+options(roleOptions,prefs[p.id]?.temp,esc)+'</select><select aria-label="Team fixieren">'+options([['','Frei'],['a','Blau'],['b','Rot']],prefs[p.id]?.side,esc)+'</select><small>'+esc(p.txt)+' · '+esc(p.main|| (p.fill?'Fill':'Profil fehlt'))+' · OVR '+(p.ovr??'–')+'</small></div>').join('')+
 '<label>Modus<select id="lanmode">'+options(modes,prefs.mode,esc)+'</select></label><p data-info></p><label>Quelle für höchste gegen niedrigste Elo<select id="source"><option value="rank">Riot</option><option value="elo">LAN-Elo</option></select></label>'+
 '<p>Für den lokalen Captains Draft die Captains auf Blau und Rot fixieren. Bei fehlenden Profilen Fill nur mit Zustimmung setzen.</p>'+btn('roll','Teams ansehen')+'<section data-out></section><p>Modellschätzung vor dem Spiel · 75 % Rang, 25 % OVR. Pro gewerteter Partie wechseln 5 Prozentpunkte vom Rang zur LAN-Elo, maximal 50. Fehlende Werte zählen neutral.</p>'+
 rounds.map((r,i)=>'<p>Runde '+(i+1)+' · '+esc(r.mode)+' · '+(r.cancel?'Abbruch':r.win==='a'?'Blau gewinnt':r.win==='b'?'Rot gewinnt':'läuft')+' '+(admin?btn('a'+i,'Blau')+btn('b'+i,'Rot')+btn('x'+i,'Remake'):'')+'</p>').join(''),false))
 const out=el(panel,'[data-out]'),mode=el(panel,'#lanmode')
 const list=()=>roster.map((p,i)=>{
  const row=panel.querySelectorAll('.lan-person')[i], [role,side]=row.querySelectorAll('select')
  const temp=role.value,here=el(row,'input').checked
  prefs[p.id]={temp,here,side:side.value}
  return {...p,here,side:side.value,fill:temp?temp==='fill':p.fill,main:temp&&temp!=='fill'?temp:p.main}
 })
 const refresh=()=>{
  list();prefs.mode=mode.value;write(key+'teams',prefs)
  el(panel,'[data-info]').textContent=(modes.find(x=>x[0]===mode.value)||modes[0])[2]
  out.replaceChildren()
 }
 panel.onchange=e=>{if(!out.contains(e.target))refresh()};refresh()
 const commit=async fn=>{
  if(!admin||!navigator.onLine)throw Error('Nur für die Spielleitung mit Verbindung.')
  await S.store.tx('meta','event',d=>{
   const live=d?.lanRounds||[]
   if(JSON.stringify(live)!==JSON.stringify(rounds))throw Error('Die Runde wurde bereits geändert. Bitte neu laden.')
   return {lanRounds:fn([...live])}
  })
 }
 rounds.forEach((r,i)=>['a','b','x'].forEach(w=>act(panel,w+i,()=>{
  if(confirm('Ergebnis für Runde '+(i+1)+' bestätigen? Die LAN-Elo wird neu berechnet.'))return commit(rs=>{
   rs[i]={...rs[i],win:w,cancel:w==='x'};return rs
  })
 })))
 function show(g){
  const side=(a,t)=>'<h3>'+t+' · '+(a.reduce((s,p)=>s+p.s,0)/5).toFixed(1)+'</h3>'+a.map(p=>'<p>'+esc(p.role)+' · '+esc(p.n)+(p.role===p.main?' ✓':p.fill?' · Fill':'')+'</p>').join('')
  out.innerHTML='<h2>'+(g.chance==null?'Datenlage zu dünn':'Blau '+g.chance+' % · Rot '+(100-g.chance)+' %')+'</h2>'+side(g.a,'Blau')+side(g.b,'Rot')+'<p>Bank nach Einsätzen und Wartezeit · '+(g.bank.map(p=>esc(p.n)).join(', ')||'niemand')+'</p>'+btn('copy','Teams kopieren')+(admin?'<label><input type="checkbox" id="rated"'+check(g.mode!=='extreme')+'>Gewertet</label>'+btn('begin','Runde starten'):'')
  act(out,'copy',()=>navigator.clipboard.writeText(out.innerText.split('Teams kopieren')[0]))
  act(out,'begin',()=>{
   const rated=el(out,'#rated').checked
   if(rounds.some(r=>!r.win))throw Error('Bitte die letzte Runde zuerst abschließen.')
   const trim=team=>team.map(({id,role,s})=>({id,role,s}))
   return commit(rs=>rs.concat({a:trim(g.a),b:trim(g.b),bank:g.bank.map(p=>p.id),id:crypto.randomUUID(),seed:g.seed,mode:g.mode,version:1,chance:g.chance,at:Date.now(),rated}))
  })
 }
 act(panel,'roll',()=>{
  const roster=list(),m=mode.value,seed=crypto.getRandomValues(new Uint32Array(1))[0]
  const solve=()=>generate(roster,rounds,m,seed,el(panel,'#source').value)
  const g=solve()
  if(m==='draft'){
   const ten=[...g.a,...g.b]
   if(['a','b'].some(k=>ten.filter(p=>p.side===k).length!==1))throw Error('Genau einen Captain pro Seite fixieren.')
   const order=seed%2?'abbaabba':'baabbaab'
   const pick=i=>{
    if(i===8)return show(solve())
    const side=order[i]
    out.innerHTML='<h3>Lokaler Draft · '+(side==='a'?'Blau':'Rot')+' wählt</h3>'
    for(const p of roster.filter(p=>!p.side&&ten.some(x=>x.id===p.id))){
     p.side=side
     let ok=true
     try{solve()}catch{ok=false}
     p.side=''
     if(ok){out.insertAdjacentHTML('beforeend',btn('p'+p.id,esc(p.n)));act(out,'p'+p.id,()=>{p.side=side;pick(i+1)})}
    }
   }
   return pick(0)
  }
  if(m==='mystery'){
   out.innerHTML='<p>Lokale Vorschau auf einem Gerät. Noch keine gemeinsame Freigabe.</p>'+btn('reveal','Teams aufdecken')
   act(out,'reveal',()=>show(g))
  }else show(g)
 })
}
function pickUI(c,add,setup){
 const {S,admin,esc,CM}=c
 const cfg=S.ev.bonus||{}
 const visible=questions.filter(([k])=>admin||cfg[k]?.active)
 if(!visible.length)return
 const panel=add(box('Das war doch absehbar · Zusatzfragen','<p>Vorlagen ohne Coins. Die persönliche Abgabe erfordert ein verifiziertes Konto. Die bisherigen Kategorien oben laufen unverändert.</p>'+visible.map(([k,t,n,u])=>{
  const d=cfg[k]||{},at=d.close||CM.fromLocal(k==='forgot'?'2027-03-28T18:00':'2027-03-29T15:00')
  const title=esc(d.title||t)
  return admin?box(title,'<form data-q="'+k+'"><label>Frage<input name="title" value="'+title+'" required></label><label>Regel<input name="rule" value="'+esc(d.rule||n)+'" required></label><label>Frist<input type="datetime-local" name="close" value="'+CM.toLocal(at)+'" required></label><label><input type="checkbox" name="active"'+check(d.active)+'>Vorlage anzeigen</label>'+save+'</form>'):'<p><b>'+title+'</b> · '+esc(d.rule||n)+' · '+stamp(at)+'</p>'
 }).join('')))
 panel.querySelectorAll('form').forEach(f=>f.onsubmit=safe(()=>{
  const d=Object.fromEntries(new FormData(f)),close=CM.fromLocal(d.close)
  if(!(close>CM.fromLocal('2027-03-07T18:00')&&close<=c.T_ARRIVE))throw Error('Frist zwischen Öffnung und Anreise festlegen.')
  return setup({bonus:{[f.dataset.q]:{...d,close,active:!!d.active}}})
 }))
}

function orga(c,add,key){
 const {r,S,admin,esc,names,toast}=c
 if(r==='technik'){
  const items=['PC','Monitor und Standfuß','Netz- und Displaykabel','LAN-Kabel','Maus und Mauspad','Tastatur','Headset','Ladekabel','Ausweis','Kleidung','Hygieneartikel','Handtücher','Bettwäsche',...S.gear.filter(g=>g.who?.includes(S.me)).map(g=>'Gruppe · '+g.name)]
  for(const dir of ['Hinfahrt']){
   const state=read(key+dir,[])
   const a=add(box('Packliste · '+dir,'<p>Nur auf diesem Browser gespeichert. Auf geteilten Geräten einsehbar.</p><progress max="'+items.length+'"></progress>'+items.map(x=>'<label><input type="checkbox" value="'+esc(x)+'"'+check(state.includes(x))+'>'+esc(x)+'</label>').join('')))
   const checked=()=>[...a.querySelectorAll('input:checked')].map(e=>e.value)
   el(a,'progress').value=checked().length
   a.onchange=()=>{write(key+dir,checked());el(a,'progress').value=checked().length}
  }
 }
}
function story(c,add){
 const {S,names,admin,T_ARRIVE,T_LEAVE,h2hGames,esc}=c
 const demo=Date.now()<T_LEAVE
 if(demo&&!admin)return
 const a=add(box('pYo Wrapped 2027'+(demo?' · Vorschau mit Testdaten':''),'<p>Eine Woche Houstrup in 60 Sekunden</p>'+btn('mine','Für mich')+btn('all','Für die Gruppe')+'<div data-story></div>'))
 for(const mode of ['mine','all'])act(a,mode,()=>{
  const all=mode==='all',who=all?names:[S.me]
  const stats=demo?{games:8,seconds:all?72000:14400,longest:2422}:recap(who.map(n=>h2hGames(n,'lan').filter(x=>x.t>=T_ARRIVE&&x.t<T_LEAVE)))
  const slides=[['29.03. – 05.04.2027',all?'pYo':S.me,'Eine Woche Houstrup']]
  if(stats.games)slides.push(['Solo/Duo und Flex',stats.games+' Spiele','Eindeutige Matches'])
  if(stats.seconds)slides.push(['Zeit in der Kluft',(stats.seconds/3600).toFixed(1).replace('.',',')+' h',all?'Personenstunden':'Spielzeit'],['Längstes Match',Math.floor(stats.longest/60)+':'+String(stats.longest%60).padStart(2,'0'),'Minuten'])
  const n=demo?3:(S.ev.lanRounds||[]).filter(r=>r.win&&!r.cancel&&(all||[...r.a,...r.b].some(p=>p.id===c.idOf(S.me)))).length
  if(n)slides.push(['Gemeinsam gespielt',n+' interne','Bestätigte Partien'])
  slides.push(['Houstrup · Dänemark','Bis bald!','pYo 2027'])
  const root=el(a,'[data-story]')
  root.innerHTML='<canvas tabindex="0" aria-label="Rückblick" width="1080" height="1920"></canvas><div>'+btn('back','Zurück')+btn('pause','Pause')+btn('next','Weiter')+btn('png','PNG speichern')+'</div>'
  const canvas=el(root,'canvas'),ctx=canvas.getContext('2d')
  let i=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
  function draw(){
   clearTimeout(slideTimer)
   const grad=ctx.createLinearGradient(0,0,1080,1920)
   grad.addColorStop(0,'#063d47');grad.addColorStop(.65,'#031526');grad.addColorStop(1,'#281840')
   ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1920)
   ctx.strokeStyle='#c8aa6e';ctx.lineWidth=4
   for(let j=0;j<6;j++){ctx.beginPath();ctx.arc(540,950,465+j*38,3.8+j*.08,5.6+j*.08);ctx.stroke()}
   ctx.textAlign='center'
   const drawText=(t,y,size,color)=>{ctx.fillStyle=color;ctx.font='bold '+size+'px sans-serif';ctx.fillText(t,540,y,950)}
   drawText(demo?'TESTDATEN · VORSCHAU':'pYo WRAPPED',170,50,'#c8aa6e')
   drawText(slides[i][0],830,54,'#8fe6d9');drawText(slides[i][1],1020,146,'#fff');drawText(slides[i][2],1160,52,'#eee')
   drawText((i+1)+' / '+slides.length,1750,44,'#c8aa6e')
   el(root,'[data-do="pause"]').textContent=paused?'Abspielen':'Pause'
   if(!paused&&i<slides.length-1)slideTimer=setTimeout(()=>move(1),6500)
  }
  function move(n){i=(i+n+slides.length)%slides.length;draw()}
  act(root,'next',()=>move(1));act(root,'back',()=>move(-1));act(root,'pause',()=>{paused=!paused;draw()})
  canvas.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}
  let start
  canvas.onpointerdown=e=>start=e.clientX
  canvas.onpointerup=e=>move(e.clientX-start>30?-1:1)
  act(root,'png',()=>{const link=document.createElement('a');link.download='pYo-'+(i+1)+'.png';link.href=canvas.toDataURL();link.click()})
  draw()
 })
}

return {extend,roadOpen,splitCash,fewerTransfers}})();









// Eine gespeicherte Änderung (auch eine leere ID) hat Vorrang vor den Vorgaben.
function mainAccounts(saved) {
  return { Sammy: 'Proteintoaster#EUW', Jannes: 'JumpFroggi#EUW', ...saved };
}
const CFG = window.LAN_CONFIG || {};
const BASE_NAMES = ['Dolze', 'Lasse', 'Menko', 'Faho', 'Jojo', 'Timmy', 'Matze', 'Mewes', 'Paul', 'Nils', 'Pascal', 'Tjorven', 'Maxi', 'Nicolas', 'Justus', 'Sammy', 'Jannes'];
const CHAMPS = ['Ahri', 'Jinx', 'Yasuo', 'Garen', 'Lux', 'Thresh', 'LeeSin', 'Ezreal', 'Darius', 'Teemo', 'Vi', 'Ekko', 'Katarina', 'Zed',
  'Jhin', 'Akali', 'MissFortune', 'Leona', 'Morgana', 'Caitlyn', 'Kaisa', 'Sett', 'Yone', 'Viego', 'Pyke', 'Senna', 'Aphelios', 'Gwen',
  'Vex', 'Nami', 'Braum', 'Blitzcrank', 'Annie', 'Malphite', 'Amumu', 'Draven', 'Riven', 'Vayne', 'Fiora', 'Kindred', 'Aatrox', 'Sylas',
  'Seraphine', 'Jayce', 'Viktor', 'Heimerdinger', 'Singed', 'Warwick', 'Rammus', 'Nasus', 'Renekton', 'Shaco', 'Sona', 'Janna', 'Twitch', 'Kayn'];
let NAMES = [...BASE_NAMES];
const syncNames = () => {
  const extra = Array.isArray(S.fun.people) ? S.fun.people.filter((n) => typeof n === 'string' && n && !BASE_NAMES.includes(n)) : [];
  NAMES = [...new Set([...BASE_NAMES, ...extra])];
};
const hashN = (n) => [...String(n)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const CHAMP_LABEL = { LeeSin: 'Lee Sin', MissFortune: 'Miss Fortune', Kaisa: "Kai'Sa", Belveth: "Bel'Veth" };
const DEFAULT_MAIN = {
  Dolze: 'Riven', Lasse: 'Rumble', Menko: 'Syndra', Faho: 'Yone', Jojo: 'Kaisa',
  Timmy: 'Soraka', Matze: 'Nocturne', Mewes: 'Taric', Paul: 'Thresh', Nils: 'Smolder',
  Pascal: 'Tristana', Tjorven: 'Sion', Maxi: 'Thresh', Nicolas: 'Jhin',
  Justus: 'Belveth', Sammy: null, Jannes: null,
};
const PROFILE_POOL = [...new Set([...CHAMPS,...Object.values(DEFAULT_MAIN).filter(Boolean)])];
const COLORS = ['#0ac8b9', '#c8aa6e', '#e84057', '#5b8cff', '#9b6bff', '#3fd17a', '#ff8a3d', '#ff5fb7', '#46d3ff', '#e8d26b', '#b0e04a', '#ff6b6b', '#7ee0c3', '#d9a0ff'];
const DD = 'https://ddragon.leagueoflegends.com/cdn/img/champion/';

// ---------- Zeit ----------
// Minuten seit Mo 29.03.2027 00:00 (Ortszeit Dänemark, keine Zeitumstellung im Zeitraum)
const BASE = Date.UTC(2027, 2, 29);
const DAYSTART = 360;              // Ein LAN-Tag geht von 06:00 bis 06:00
const NDAYS = 8;                   // Mo 29.03. … Mo 05.04.
const MAXM = 7 * 1440 + 720;       // Mo 05.04. 12:00
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const WDL = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const dt = (m) => new Date(BASE + m * 60000);
const p2 = (n) => String(n).padStart(2, '0');
const hm = (m) => { const d = dt(m); return p2(d.getUTCHours()) + ':' + p2(d.getUTCMinutes()); };
const dayOf = (m) => Math.floor((m - DAYSTART) / 1440);
const dayLabel = (i, long) => { const d = dt(i * 1440); return (long ? WDL : WD)[d.getUTCDay()] + ' ' + p2(d.getUTCDate()) + '.' + p2(d.getUTCMonth() + 1) + '.'; };
const whenLabel = (s, e) => dayLabel(dayOf(s)) + ' ' + hm(s) + '–' + hm(e) + ' Uhr';
const nowM = () => { // aktuelle dänische Zeit als Minuten relativ zu BASE
  const t = new Date(); const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(t);
  const g = (k) => +parts.find((p) => p.type === k).value;
  return (Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute')) - BASE) / 60000;
};
const ago = (ts) => {
  const s = (Date.now() - ts) / 1000;
  if (s < 60) return 'gerade eben'; if (s < 3600) return 'vor ' + Math.floor(s / 60) + ' Min.';
  if (s < 86400) return 'vor ' + Math.floor(s / 3600) + ' Std.';
  const d = new Date(ts); return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' }) + ' ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
};
const fullTs = (ts) => new Date(ts).toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

// ---------- Helfer ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
function sha256js(str) { // Fallback, falls crypto.subtle fehlt
  const K = [], H = []; let n = 2, c = 0;
  const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
  while (c < 64) { let p = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) { if (c < 8) H[c] = frac(n ** 0.5); K[c++] = frac(n ** (1 / 3)); } n++; }
  const b = [...new TextEncoder().encode(str)], l = b.length * 8; b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  const r = (x, y) => (x >>> y) | (x << (32 - y));
  for (let o = 0; o < b.length; o += 64) {
    const w = []; for (let i = 0; i < 16; i++) w[i] = (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3];
    for (let i = 16; i < 64; i++) { const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
    let [a, bb, cc, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) { const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0, t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & cc) ^ (bb & cc))) | 0; h = g; g = f; f = e; e = (d + t1) | 0; d = cc; cc = bb; bb = a; a = (t1 + t2) | 0; }
    [a, bb, cc, d, e, f, g, h].forEach((v, i) => (H[i] = (H[i] + v) | 0));
  }
  return H.map((v) => (v >>> 0).toString(16).padStart(8, '0')).join('');
}
const sha = async (s) => { try { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join(''); } catch { return sha256js(s); } };
const colorOf = (n) => { const i = NAMES.indexOf(n); return COLORS[(i >= 0 ? i : hashN(n)) % COLORS.length]; };
const defMain = (n) => Object.hasOwn(DEFAULT_MAIN, n) ? DEFAULT_MAIN[n] : CHAMPS[hashN(n) % CHAMPS.length];
const mainOf = (n) => (S.fun.mains && S.fun.mains[n]) || defMain(n);
const champName = (c) => (CH_NAMES && CH_NAMES[c]) || CHAMP_LABEL[c] || c;
const teamArt = new Map([
  ['Lasse', 'img/lasse-trikot.webp'],
  ['Justus', 'img/justus-trikot.webp'],
  ['Sammy', 'img/sammy-trikot.webp'],
  ['Jannes', 'img/jannes-trikot.webp'],
]);
const mainArt = (n, kind='loading') => {
  const champ = mainOf(n);
  return champ ? `${DD}${kind}/${encodeURIComponent(champ)}_0.jpg` : teamArt.get(n) || '';
};
const ava = (n, cls = 'ava') => {
  const art = mainArt(n), initial = esc((n || '?')[0]);
  return `<span class="${cls}${!art ? ' initial' : art === teamArt.get(n) ? ' pic' : ''}" style="--c:${colorOf(n)}${art ? `;background-image:url('${art}')` : ''}" data-i="${initial}">${art ? '' : `<span aria-hidden="true">${initial}</span>`}</span>`;
};
// Gruppenfoto (Anmeldeseite, Kalender, Ende des Intros). Zum Austauschen nur diese eine Datei ersetzen.
const CREW_IMG = 'img/pyo-dk2027-v4.webp?v=91';
document.querySelectorAll('img.crew-src').forEach((im) => {
  im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => im.closest('.crew-hero,.crew-ban').classList.add('on')); };
  im.onerror = () => im.closest('.crew-hero,.crew-ban').classList.add('gone');
  im.src = CREW_IMG;
});
const ICON = {
  trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.7zm10 0v2.7A2 2 0 0 0 18 8V7z" fill="currentColor"/></svg>',
  strike: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="currentColor"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5C6.5 5 2.7 8.6 1 12c1.7 3.4 5.5 7 11 7s9.3-3.6 11-7c-1.7-3.4-5.5-7-11-7zm0 11.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" fill="currentColor"/></svg>',
  food: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v8a3 3 0 0 0 2 2.8V22h2v-9.2A3 3 0 0 0 13 10V2h-2v7h-1V2H9v7H8V2zm10 0c-2 0-3 2.5-3 6v5h2v9h2V2z" fill="currentColor"/></svg>',
  cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM1 2v2h2l3.6 7.6-1.4 2.4A2 2 0 0 0 7 17h12v-2H7.4l1.1-2h7.5a2 2 0 0 0 1.7-1l3.6-6.5A1 1 0 0 0 20.4 4H5.2l-.9-2z" fill="currentColor"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a5 5 0 0 0-5 5v3H5v12h14V10h-2V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 1 1 6 0v3z" fill="currentColor"/></svg>',
  list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h2v2H4zm4 0h12v2H8zM4 11h2v2H4zm4 0h12v2H8zM4 17h2v2H4zm4 0h12v2H8z" fill="currentColor"/></svg>',
  cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v2H4a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3V2h-2v2H9V2zM5 9h14v10H5z" fill="currentColor"/></svg>',
  spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21zm4.8 15.15a.65.65 0 0 1-.9.22c-2.46-1.5-5.56-1.84-9.2-1.01a.65.65 0 1 1-.3-1.27c3.99-.91 7.4-.52 10.18 1.17.31.19.4.6.22.89zm1.28-2.85a.82.82 0 0 1-1.12.27c-2.82-1.73-7.12-2.23-10.45-1.22a.82.82 0 1 1-.47-1.57c3.8-1.15 8.54-.6 11.77 1.39.38.24.5.74.27 1.13zm.11-2.97C14.8 8.82 9.2 8.63 5.96 9.62a.98.98 0 1 1-.57-1.88c3.72-1.13 9.9-.91 13.8 1.4a.98.98 0 0 1-1 1.69z" fill="currentColor"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3a9 9 0 0 0-9 9H1l3.9 3.9L9 12H6a7 7 0 1 1 2.06 4.94l-1.42 1.42A9 9 0 1 0 13 3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z" fill="currentColor"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 21h4V9H2v12zm20-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3c0-.4-.2-.8-.4-1.1L13.2 1 6.6 7.6c-.4.4-.6.9-.6 1.4v10a2 2 0 0 0 2 2h9c.8 0 1.5-.5 1.8-1.2l3-7.1c.1-.2.2-.5.2-.7v-2z" fill="currentColor"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 3h-4v12h4V3zM2 14a2 2 0 0 0 2 2h6.3l-1 4.6v.3c0 .4.2.8.4 1.1l1.1 1 6.6-6.6c.4-.4.6-.9.6-1.4V5a2 2 0 0 0-2-2H7c-.8 0-1.5.5-1.8 1.2l-3 7.1c-.1.2-.2.5-.2.7v2z" fill="currentColor"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H7l-3 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" fill="currentColor"/></svg>',
  gift: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
};

function toast(msg, bad) {
  const t = $('#toast'); t.textContent = msg; t.className = 'show' + (bad ? ' bad' : '');
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.className = ''), 3200);
}

// ---------- Zustand ----------
const S = { me: null, normalView: true, key: null, store: null, events: [], comments: [], log: [], fun: {}, loaded: false, shop: [], meals: [], stats: null, gear: [], gearLoaded: false, cash: [], live: null,
  shopFilter: 'all', team: null, open: {},
  full: lsGet('dk27-full') || false, day: null, logFilter: 'all', seatSel: null };

// ---------- Login ----------
async function checkKey(key) { return (await sha('check|' + key)) === CFG.passCheck; }

async function boot() {
  setBg(true);
  await spCallback();
  const saved = lsGet('dk27-auth');
  if (saved && saved.guest) { S.me = GUEST; S.guest = true; return start(); }
  if (saved && saved.key && saved.name && await checkKey(saved.key)) { S.key = saved.key; S.me = saved.name; return start(); }
  showLogin(saved && saved.key && await checkKey(saved.key) ? saved.key : null);
}

function setBg(login) {
  const champ = ['Jinx', 'Ahri', 'Yasuo', 'Ekko', 'Vi', 'Lux', 'Thresh', 'Viego'][Math.floor(Math.random() * 8)];
  $('#bg').innerHTML = `<div class="bg-house"></div>${login ? `<div class="bg-splash" style="background-image:url('${DD}splash/${champ}_0.jpg')"></div>` : ''}<div class="bg-shade"></div>`;
}

function showLogin(knownKey) {
  $('#app').hidden = true; $('#login').hidden = false;
  const tiles = () => {
    $('#names').innerHTML = NAMES.map((n) => `<button type="button" class="name-tile" data-n="${esc(n)}" style="--c:${colorOf(n)}">
      ${mainArt(n) ? `<span class="art" style="background-image:url('${mainArt(n)}')"></span>` : `<span class="art initial" aria-hidden="true">${esc(n[0])}</span>`}${pwOf(n) ? `<span class="lock" title="Mit Passwort geschützt">${ICON.lock}</span>` : ''}<span class="nm">${esc(n)}</span></button>`).join('')
      + `<button type="button" class="name-tile new" data-guest="1"><span class="plus">${ICON.eye || '👁'}</span><span class="nm">Als Gast</span></button>`;
  };
  const pick = () => {
    $('#pwForm').hidden = true; $('#pick').hidden = false;
    ensureStore();
    S.store.onFun((f) => { S.fun = f || {}; syncNames(); if (!$('#pick').hidden) tiles(); }, () => {});
    tiles();
  };
  if (knownKey) { S.key = knownKey; pick(); }
  $('#pwForm').onsubmit = async (e) => {
    e.preventDefault();
    const pw = $('#pw').value.trim();
    const key = await sha('dk27|' + pw);
    if (!(await checkKey(key))) {
      $('#pwErr').textContent = 'Falsches Passwort. Frag Nicolas.'; $('#pw').select(); return;
    }
    S.key = key; $('#pwErr').textContent = ''; pick();
  };
  $('#guestBtn').onclick = () => { lsSet('dk27-auth', { guest: true }); S.me = GUEST; S.guest = true; start(); };
  $('#names').onclick = (e) => {
    if (e.target.closest('[data-guest]')) return $('#guestBtn').onclick();
    if (e.target.closest('[data-new]')) return addPersonDlg((n) => { S.me = n; saveAuth(); start(); });
    const b = e.target.closest('[data-n]'); if (!b) return;
    const n = b.dataset.n;
    if (!pwOf(n)) return pwFirstDlg(n);
    pwLoginDlg(n);
  };
  setTimeout(() => $('#pw') && !$('#pwForm').hidden && $('#pw').focus(), 50);
}


// ---------- Gastzugang (nur ansehen, ohne Passwort) ----------
// Gäste lesen nie die echten Daten, sondern einen Spiegel unter lan/<GUEST_KEY>/meta/snap (JSON-Text),
// den die Browser der Mitglieder nach Änderungen schreiben. Rangliste/Live schreiben die Riot-Skripte zusätzlich dorthin.
// Kasse, Awards, Mitfahrer, Verlauf und Passwörter sind nicht im Spiegel.
const GUEST = 'Gast';
const GUEST_KEY = 'ac135ab4fc26386c1cedc9ffbca620edce665a927bfc3a0a42b557540c94e683'; // sha256('dk27-gast-spiegel')
function guestStore(base) {
  const subs = []; let snap = null;
  base.onDoc('meta', 'snap', (x) => { try { snap = x && x.data ? JSON.parse(x.data) : {}; } catch { snap = {}; } subs.forEach((f) => f(snap)); }, () => {});
  const sub = (f) => { subs.push(f); if (snap) f(snap); };
  const deny = () => { setTimeout(() => toast('Als Gast kannst du nur ansehen.', true), 30); return Promise.reject(new Error('guest')); };
  const t = {
    mode: base.mode,
    onEvents: (cb) => sub((s) => cb(s.events || [])), onComments: (cb) => sub((s) => cb(s.comments || [])), onLog: (cb) => cb([]),
    onFun: (cb) => sub((s) => cb(s.fun || {})), onColl: (n, cb) => sub((s) => cb(s[n] || [])),
    onDoc: (n, id, cb, err) => (id === 'stats' || id === 'live' || id === 'challenge' ? base.onDoc(n, id, cb, err) : id === 'pickem' || id === 'strikes' ? sub((s) => cb(s[id] || {})) : cb(null)),
  };
  return new Proxy(t, { get: (o, k) => (k in o ? o[k] : deny) });
}
let mirT = null, mirLast = '';
function mirror() {
  if (S.guest || !S.loaded || !S.store) return;
  clearTimeout(mirT);
  mirT = setTimeout(async () => {
    const fun = { ...S.fun }; delete fun.pw; delete fun.guest;
    const data = JSON.stringify({ events: S.events, comments: S.comments, meals: S.meals, shop: S.shop, gear: S.gear, fun, pickem: S.pickem || {}, strikes: S.strikes || {} });
    if (data === mirLast) return; mirLast = data;
    try { await createStore(CFG.firebase, GUEST_KEY).put('meta', 'snap', { at: Date.now(), data }, null, false); } catch (e) { mirLast = ''; console.warn('Gast-Spiegel', e); }
  }, 8000);
}
function guestDlg() {
  openDlg(`<div class="dlg-form"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Gastzugang</h2><p class="muted">Du siehst die Seite als Gast und kannst nichts ändern.</p>
    <div class="dlg-actions"><span class="sp"></span><button type="button" class="btn gold" id="gOut">Mit Passwort anmelden</button></div></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#gOut').onclick = () => { lsSet('dk27-auth', null); location.hash = ''; location.reload(); };
}

// ---------- Start ----------
function ensureStore() {
  if (S.store) return;
  S.store = S.guest ? guestStore(createStore(CFG.firebase, GUEST_KEY)) : createStore(CFG.firebase, S.key);
}
function start(personalLogin = false) {
  S.app = true;
  $('#login').hidden = true; $('#app').hidden = false; setBg(false);
  ensureStore();
  document.body.classList.toggle('guest', !!S.guest);
  $('#demoBar').hidden = S.store.mode !== 'demo';
  const fail = (err) => { console.error(err); $('#offline').hidden = false; $('#offline').textContent = 'Datenbank nicht erreichbar (' + (err.code || err.message) + '). Bitte Seite neu laden.'; };
  const loadedTimer = setTimeout(() => { if (!S.loaded) { $('#offline').hidden = false; } }, 10000);
  S.store.onEvents((l) => { S.events = l.sort((a, b) => a.s - b.s); S.loaded = true; mirror(); clearTimeout(loadedTimer); $('#offline').hidden = true; render(); }, fail);
  S.store.onComments((l) => { S.comments = l.sort((a, b) => a.at - b.at); mirror(); render(true); }, fail);
  S.store.onLog((l) => { S.log = l.filter((x) => !/^prop-/.test(x.action)); // Mitfahrer bleibt anonym, auch alte Einträge
    if (route() === 'verlauf') render(); else { const b = $('#view .hist-btn'); if (b) { b.remove(); histButton(route()); } } }, fail);
  S.store.onFun((f) => {
    const previous = S.fun?.jams?.[S.me]?.at;
    S.fun = f || {}; syncNames(); pwGuard(); mirror(); header(); render(true);
    if (S.fun.jams?.[S.me]?.at !== previous) spPoll();
  }, fail);
  S.store.onColl('shop', (l) => { S.shop = l; mirror(); if (['einkauf', 'heute'].includes(route())) render(true); }, fail);
  S.store.onColl('meals', (l) => { S.meals = l; mirror(); if (['essen', 'einkauf','heute'].includes(route())) render(true); }, fail);
  S.store.onColl('gear', (l) => { S.gear = l; mirror(); S.gearLoaded = true; if (route() === 'technik') render(true); }, fail);
  S.store.onColl('cash', (l) => { S.cash = l; if (route() === 'kasse') render(true); }, fail);
  S.store.onDoc('meta', 'strikes', (x) => { S.strikes = x || {}; strikeHeader(); mirror(); const d = dlg(); if (d.open && $('#dlgBody .dlg-strike') && !($('#skText') && $('#skText').value) && document.activeElement !== $('#skWho')) sternDlg(); }, fail);
  S.store.onDoc('meta', 'pickem', (x) => { S.pickem = x || {}; mirror(); if (route() === 'pickem' && !dlg().open && !S.pkDirty) render(true); }, fail);
  S.store.onDoc('meta', 'votes', (x) => { S.votes = x || {}; propAuto(); propDot(); if (route() === 'mitfahrer' && !dlg().open) render(true); }, fail);
  S.store.onDoc('meta', 'klit', (x) => { S.klit = x || {}; if (route() === 'awards' && !dlg().open && !S.awDirty) render(true); }, fail);
  S.store.onDoc('meta', 'poll', (x) => { S.poll = x || {}; if (route() === 'awards' && !dlg().open && !S.awDirty) render(true); }, fail);
  S.store.onDoc('meta', 'live', (x) => { S.live = x; liveDot(); if (['rangliste', 'heute', 'statistik'].includes(route())) render(true); }, fail);
  setInterval(() => { liveDot(); if (route() === 'rangliste' && !dlg().open) render(true); }, 60000);
  S.store.onDoc('meta', 'event', (x) => { S.ev = EV.eventCfg(x); navFeat(); if (['community','admin','duell','teams','meilensteine','spieler','wrapped'].includes(route()) && !dlg().open) render(true); }, fail);
  S.store.onDoc('meta', 'pr', (x) => { S.pr = x || {}; roundAuto('pr'); if (['power-ranking', 'community', 'admin'].includes(route()) && !dlg().open && !S.prDrag) render(true); }, fail);
  if(!S.guest){
    S.store.onDoc('meta','gameIdeas',x=>{S.ideas=x||{};if(route()==='spiele'&&!dlg().open)render(true)},fail)
    S.store.onDoc('meta','foodChecks',x=>{S.foodChecks=x?.items||{};if(route()==='einkauf'&&!dlg().open)render(true)},fail)
  }
  S.store.onDoc('meta', 'cards', (x) => { S.cards = x || {}; roundAuto('cards'); if (['spielerkarten', 'spieler', 'community', 'admin', 'power-ranking'].includes(route()) && !dlg().open && !S.prDrag) render(true); }, fail);
  S.store.onDoc('meta', 'profiles', (x) => { S.prof = (x && x.p) || {}; if (['community', 'spielerkarten', 'spieler', 'power-ranking'].includes(route()) && !dlg().open && !S.prDrag) render(true); }, fail);
  S.store.onDoc('meta', 'challenge', (x) => { S.ch = x || {}; chMemo.k = null;
    if (route() === 'heute') return updateHomeChallenge();
    if (['challenge','rangliste','duell','statistik','wrapped'].includes(route()) && !dlg().open) render(true); }, fail);
  S.store.onDoc('meta', 'stats', (x) => { S.stats = x; if (['rangliste', 'statistik', 'teams', 'pickem', 'duell','wrapped'].includes(route()) && !S.pkDirty && !dlg().open) render(true); }, fail);
  loadChamps();
  header();
  window.addEventListener('hashchange', () => render());
  let w = innerWidth; window.addEventListener('resize', () => { if ((w >= 900) !== (innerWidth >= 900)) { w = innerWidth; render(); } });
  $('#meBtn').onclick = S.guest ? guestDlg : profileDlg;
  $('#sternBtn').onclick = sternDlg;
  $('#jamBtn').onclick = jamDlg;
  $('#twBtn').onclick = twDlg;
  const replay = e => { e.preventDefault(); showIntro(null, true); };
  $('.logo').onclick = replay;
  $('#introReplay').onclick = replay;
  // A restored session has no password data until the first store update.
  // Never wait on pwOf() to offer the flight, or show the greeting twice.
  if (touchIntro()) loadIntro().catch(() => {});
  if (personalLogin && !S.guest) {
    // Während des Anflugs das eigene Begrüßungsbild laden.
    loadPics([idOf(S.me)]);
    showIntro(S.me);
  }
  else if (touchIntro() ? !lsGet(mobileIntroKey()) : !lsGet('dk27-intro') && (S.guest || lsGet('dk27-auth')?.pwv)) {
    setTimeout(() => { if (!dlg().open && !introPending) showIntro(); }, 350);
  }
  setInterval(jamBar, 60000);
  setInterval(() => { if (route() === 'kalender') drawNow(); }, 60000);
  render();
}

function header() {
  const toggle=$('#viewSwitch')
  toggle.hidden=S.me!==ADMIN||S.guest
  toggle.textContent=S.normalView?'Spieleransicht':'⚙ Admin'
  toggle.title=S.normalView?'Zum Admin-Modus wechseln':'Zur Spieleransicht wechseln'
  toggle.setAttribute('aria-pressed',String(!!S.normalView))
  toggle.onclick=switchView
  $('#gamesLink').hidden=!!S.guest
  $('#aramLink').hidden=!isAdmin()
  $('#meName').textContent = S.me;
  $('#meAva').outerHTML = ava(S.me).replace('<span ', '<span id="meAva" ');
  strikeHeader();
  jamBar();
}

// ---------- Spotify-Jams ----------
const JAM_TTL = 12 * 3600e3;
const jams = () => Object.entries((S.fun && S.fun.jams) || {}).filter(([, j]) => j && j.url && Date.now() - (j.at || 0) < JAM_TTL).sort((a, b) => b[1].at - a[1].at);
const jamOk = (u) => /^https:\/\/([a-z0-9-]+\.)*(spotify\.com|spotify\.link)\/\S+$/i.test(u);
function jamBar() {
  const list = jams(), bar = $('#jamBar');
  $('#jamBtn').classList.toggle('on', list.length > 0);
  $('#jamCnt').textContent = list.length || '';
  bar.hidden = !list.length;
  bar.innerHTML = list.map(([n, j]) => {
    const p = j.now?.t ? j.now : null;
    const stale = p && (!p.at || Date.now() - p.at >= 300e3);
    const eq = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
    const track = x => esc(x.t) + (x.a ? ' · ' + esc(x.a) : '');
    const info = !p ? '<span class="nx">Noch keine Songdaten</span>' :
      stale ? `<span class="song">Zuletzt · ${track(p)}</span><span class="nx">${p.at ? ago(p.at) : 'Aktualisierung ausstehend'}</span>` :
      `<span class="song">${eq}${track(p)}</span>${p.next?.t ? `<span class="nx">Danach: ${track(p.next)}</span>` : ''}`;
    return `<a class="jam ${p ? 'np' : ''}" href="${esc(j.url)}" target="_blank" rel="noopener" style="--c:${colorOf(n)}">
      ${p?.img ? `<img class="cover" src="${esc(p.img)}" alt="">` : ava(n,'ava xs')}
      <span class="jt"><b>${esc(j.title || n + 's Jam')}</b>${info}</span><small>beitreten</small></a>`;
  }).join('')
    + `<button type="button" class="jam-add" data-jam-new>${ICON.plus}<span>Jam teilen</span></button>`;
  bar.onclick = (e) => { if (e.target.closest('[data-jam-new]')) jamDlg(); };
}

// ---------- Spotify: aktueller Song des eigenen Jams (PKCE, nur im Browser des Hosts) ----------
const SP_ID = (CFG.spotify && CFG.spotify.clientId) || '';
const SP_REDIRECT = location.origin + location.pathname;
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function spLogin() {
  const ver = b64u(crypto.getRandomValues(new Uint8Array(48))), state = b64u(crypto.getRandomValues(new Uint8Array(12)));
  lsSet('dk27-sp-pkce', { ver, state, hash: location.hash });
  const ch = b64u(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ver)));
  const q = new URLSearchParams({ response_type: 'code', client_id: SP_ID, scope: 'user-read-currently-playing user-read-playback-state', code_challenge_method: 'S256', code_challenge: ch, redirect_uri: SP_REDIRECT, state });
  location.href = 'https://accounts.spotify.com/authorize?' + q;
}
async function spToken(body) {
  const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: SP_ID, ...body }) });
  if (!r.ok) {
    const detail = await r.json().catch(() => ({}));
    throw spError(r, detail.error === 'invalid_grant' ? 401 : r.status);
  }
  if (body.refresh_token && lsGet('dk27-sp')?.rt !== body.refresh_token) throw Error('Verbindung geändert');
  const j = await r.json(); const old = lsGet('dk27-sp') || {};
  const t = { at: j.access_token, rt: j.refresh_token || old.rt, exp: Date.now() + (j.expires_in - 60) * 1000 };
  lsSet('dk27-sp', t); return t;
}
async function spCallback() {
  const q = new URLSearchParams(location.search), code = q.get('code'), st = q.get('state'), pk = lsGet('dk27-sp-pkce');
  if (!pk || !st) return;
  const back = pk.hash || '';
  localStorage.removeItem('dk27-sp-pkce');
  history.replaceState(null, '', SP_REDIRECT + back);
  if (!code || st !== pk.state) return setTimeout(() => toast('Spotify-Verbindung abgebrochen.', true), 800);
  try { await spToken({ grant_type: 'authorization_code', code, redirect_uri: SP_REDIRECT, code_verifier: pk.ver }); setTimeout(() => toast('Mit Spotify verbunden.'), 800); }
  catch { setTimeout(() => toast('Spotify-Anmeldung fehlgeschlagen. Ist dein Konto in der App freigeschaltet?', true), 800); }
}
let spBusy = false, spWait = 0, spStatus = '';
const spConnected = () => !!lsGet('dk27-sp')?.rt;
function spError(r, status = r.status) {
  if (status === 429) spWait = Date.now() + Math.max(15, Number(r.headers.get('Retry-After')) || 60) * 1000;
  return Object.assign(Error('Spotify'), {status});
}
async function spGet(path) {
  let t = lsGet('dk27-sp');
  if (!t?.rt) throw Object.assign(Error('Spotify'), {status:401});
  const refresh = () => spToken({ grant_type: 'refresh_token', refresh_token: t.rt });
  if (Date.now() >= t.exp) t = await refresh();
  for (let attempt=0; attempt<2; attempt++) {
    const r = await fetch('https://api.spotify.com/v1' + path, { headers:{ Authorization:'Bearer ' + t.at } });
    if (r.status === 401 && !attempt) { t = await refresh(); continue; }
    if (!r.ok) throw spError(r);
    return r.status === 204 ? {} : await r.json() || {};
  }
}
const spTrack = x => x?.name ? {
  t: x.name, a: (x.artists || [x.show || {}]).map(y => y.name).filter(Boolean).join(', '),
  img: ((x.album || x).images || []).slice(-1)[0]?.url || ''
} : null;
function spInfo(msg) {
  spStatus = msg;
  if ($('#spInfo')) $('#spInfo').textContent = msg;
  if ($('#spRetry')) $('#spRetry').disabled = spBusy;
}
async function saveJam(name, value) {
  await S.store.setFun({jams:{[name]:value}});
  S.fun.jams = {...S.fun.jams, [name]:value};
  jamBar();
}
async function spPoll(force = false) {
  const me = S.me, mine = S.fun?.jams?.[me];
  if (!S.app || !me || S.guest || !SP_ID || !spConnected() || !mine?.url || spBusy || Date.now()-mine.at >= JAM_TTL) return;
  if (Date.now()<spWait) return spInfo('Spotify begrenzt die Anfragen. Die Seite versucht es automatisch erneut.');
  const current = j => j?.url===mine.url && j.at===mine.at && S.me===me && spConnected() && !S.guest;
  spBusy = true;
  if (force) spInfo('Titel werden abgerufen …');
  try {
    let queue;
    try { queue = await spGet('/me/player/queue'); }
    catch (e) { if ([401,429].includes(e.status)) throw e; }
    let cur = spTrack(queue?.currently_playing);
    if (!cur) {
      const playback = await spGet('/me/player/currently-playing');
      if (playback.is_playing !== false) cur = spTrack(playback.item);
    }
    if (!current(S.fun.jams?.[me])) return;
    if (!cur) return spInfo('Keine aktive Wiedergabe. Starte in Spotify einen Song und aktualisiere hier.');
    const next = spTrack(queue?.queue?.[0]);
    const now = {...cur, next: next ? {t:next.t,a:next.a} : null, at:Date.now()};
    const signature = x => x && JSON.stringify([x.t,x.a,x.next?.t,x.next?.a]);
    if (force || signature(now)!==signature(mine.now) || now.at - (mine.now?.at || 0) >= 120e3) {
      if (S.store.mode === 'demo') await saveJam(me,{...mine,now});
      else await S.store.tx('meta','fun', doc => current(doc?.jams?.[me]) ? {jams:{[me]:{now}}} : null);
    }
    spInfo(next ? 'Aktueller und nächster Song sind sichtbar.' : 'Aktueller Song sichtbar. Spotify liefert gerade keinen nächsten Titel.');
  } catch (e) {
    if (!current(S.fun.jams?.[me])) return;
    if (e.status===401 || e.status===403) {
      spInfo('Spotify hat den Zugriff abgelehnt. Bitte verbinde dein Konto erneut.');
      if (e.status===401) spWait = Date.now()+60000;
    } else spInfo(e.status===429 ? 'Spotify begrenzt die Anfragen. Die Seite versucht es automatisch erneut.' :
      'Aktualisierung fehlgeschlagen. Prüfe deine Verbindung und versuche es erneut.');
  } finally { spBusy=false; if ($('#spRetry')) $('#spRetry').disabled=false; }
}
setInterval(spPoll, 15000);
function resumeJam() { if (S.app && !document.hidden) { jamBar(); spPoll(); } }
document.addEventListener('visibilitychange',resumeJam);
window.addEventListener('online',resumeJam);
function jamDlg() {
  const mine = jams().find(([n]) => n === S.me);
  const save = val => saveJam(S.me,val);
  openDlg(`<form class="dlg-form" id="jForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2 class="jam-h">${ICON.spotify} Spotify-Jam teilen</h2>
    ${jams().length ? `<ul class="alts">${jams().map(([n, j]) => `<li>${ava(n, 'ava xs')}<span>${esc(j.title || n + 's Jam')} <small class="muted">· ${ago(j.at)}</small></span><a href="${esc(j.url)}" target="_blank" rel="noopener">beitreten</a>${n === S.me ? '' : `<button type="button" class="ico" data-rm="${esc(n)}" aria-label="Jam entfernen">${ICON.x}</button>`}</li>`).join('')}</ul>` : ''}
    <label for="jUrl">Link zu deinem Jam</label><input id="jUrl" type="url" inputmode="url" placeholder="https://spotify.link/…" value="${esc(mine ? mine[1].url : '')}" autocomplete="off" required>
    <label for="jTitle">Name <span class="opt">optional</span></label><input id="jTitle" maxlength="40" placeholder="${esc(S.me)}s Jam" value="${esc(mine && mine[1].title ? mine[1].title : '')}">
    ${SP_ID ? `<div class="sp-con">${ICON.spotify}<span>Songvorschau</span>
      <button type="button" class="link" id="spOn">${spConnected() ? 'Neu verbinden' : 'Mit Spotify verbinden'}</button>
      ${spConnected() ? `<button type="button" class="link" id="spOff">Trennen</button>` : ''}
      <p>Für aktuelle Titel den Jam teilen und diese Seite im verbundenen Browser offen lassen.</p>
      ${mine && spConnected() ? `<p id="spInfo" role="status">${esc(spStatus || 'Spotify ist verbunden.')}</p>
      <button type="button" class="btn ghost sm" id="spRetry" ${spBusy ? 'disabled' : ''}>Jetzt aktualisieren</button>` : ''}</div>` : ''}
    <p class="err" id="jErr" role="alert"></p>
    <div class="dlg-actions">${mine ? '<button type="button" class="btn danger" id="jEnd">Meinen Jam beenden</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">${mine ? 'Aktualisieren' : 'Teilen'}</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  if ($('#spOn')) $('#spOn').onclick = spLogin;
  if ($('#spRetry')) $('#spRetry').onclick = () => spPoll(true);
  if ($('#spOff')) $('#spOff').onclick = async () => {
    localStorage.removeItem('dk27-sp');
    spStatus = ''; spWait = 0;
    if (mine) try { await save({...mine[1], now:null}); } catch { toast('Vorschau konnte nicht entfernt werden.',true); }
    jamDlg();
  };
  const ul = $('#dlgBody .alts');
  if (ul) ul.onclick = async e => {
    const b = e.target.closest('[data-rm]');
    if (!b) return;
    try { await saveJam(b.dataset.rm,null); jamDlg(); } catch { toast('Nicht gespeichert.',true); }
  };
  if (mine) $('#jEnd').onclick = async () => { try { await save(null); closeDlg(); toast('Jam beendet.'); } catch { toast('Nicht gespeichert.', true); } };
  $('#jForm').onsubmit = async (e) => {
    e.preventDefault();
    const url = $('#jUrl').value.trim();
    if (!jamOk(url)) { $('#jErr').textContent = 'Bitte einen Spotify-Link einfügen (spotify.link oder open.spotify.com).'; return; }
    try { await save({ url, title: $('#jTitle').value.trim(), at: Date.now(), now: mine?.[1].url === url ? mine[1].now || null : null }); closeDlg(); toast('Jam geteilt.'); spPoll(true); } catch { $('#jErr').textContent = 'Konnte nicht speichern.'; }
  };
}

const routeFull = () => (location.hash || '#heute').slice(1);
const route = () => routeFull().split('/')[0];
const routeArg = () => { try { return decodeURIComponent(routeFull().split('/').slice(1).join('/')); } catch { return ''; } };

const GUEST_HIDE = ['kasse', 'awards', 'mitfahrer', 'verlauf', 'community', 'admin', 'power-ranking', 'spielerkarten', 'spieler', 'duell', 'prognosen', 'spiele', 'meilensteine'];
// Menüpunkte für Community-Bereiche erst zeigen, wenn sie offen sind (Admin sieht die Vorschau)
function navFeat() { document.querySelectorAll('#nav [data-fv]').forEach((a) => (a.hidden = !!S.guest || !featVisible(a.dataset.fv))); }
function render(soft) {
  wrapBanner();
  if (S.guest && GUEST_HIDE.includes(route())) { location.hash = '#heute'; return; }
  const r = route();
  if (r === 'aram' && !isAdmin()) {
    $('#view').replaceChildren()
    location.hash = '#statistik'
    return
  }
  if(soft&&r==='spiele'&&document.activeElement?.closest?.('.talk'))return;
  if (!soft) { S.pkDirty = false; S.awDirty = false; }
  document.querySelectorAll('#nav [data-r]').forEach((a) => a.classList.toggle('on', a.dataset.r.split(' ').includes(r)));
  if ($('#infoBtn')) $('#infoBtn').classList.toggle('on', r === 'hilfe');
  document.querySelectorAll('#nav .ngm a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + r));
  navFeat();
  if (!soft) navClose();
  $('#crewBan').hidden = r !== 'kalender' && r !== 'heute';
  if (soft && (r === 'haus')) return;
  const v = $('#view');
  v.dataset.page = r;
  v.onclick = null;
  const keepScroll = v.querySelector('.cal-scroll');
  const sc = keepScroll ? [keepScroll.scrollLeft, keepScroll.scrollTop] : null;
  ({ heute: viewToday, kalender: viewCal, programm: viewList, essen: viewMeals, einkauf: viewShop, technik: viewGear, kasse: viewCash, rangliste: viewRank, challenge: viewChallenge, statistik: viewStats, aram: viewChaos, teams: viewTeams, verlauf: viewLog, awards: viewAwards, pickem: viewPicks, haus: viewHouse, mitfahrer: viewProps, hilfe: viewHelp, community: viewCommunity, admin: viewAdmin, 'power-ranking': viewPower, spielerkarten: (x) => (routeArg() === 'bewerten' ? viewRate(x) : viewCards(x)), spieler: viewPlayer, duell: viewDuel, spiele: viewGames, wrapped: viewWrapped, prognosen: viewCommunity, meilensteine: (x) => lockedView(x, 'milestones') }[r] || viewCal)(v);
  if (!S.guest) extend({v,r,S,names:NAMES,admin:isAdmin(),idOf,profOf,scoreOf,cardData,h2hGames,CM,EV,esc,toast,render,featOn,featVisible,T_ARRIVE,T_LEAVE});
  const ns = v.querySelector('.cal-scroll'); if (ns && sc) { ns.scrollLeft = sc[0]; ns.scrollTop = sc[1]; }
  histButton(r);
  if ($('#dlg').open && $('#dlg').dataset.ev) refreshEventDlg();
}

// ---------- Kalender ----------
function rangeH() { return S.full ? [6, 30] : [10, 28]; }
const ROWH = 26;

function viewCal(v) {
  const wide = innerWidth >= 900;
  if (S.day == null) { const n = dayOf(nowM()); S.day = n >= 0 && n < NDAYS ? n : 0; }
  const days = wide ? [...Array(NDAYS).keys()] : [S.day];
  const [h0, h1] = rangeH();
  const rows = (h1 - h0) * 2;
  const cnt = S.events.length;
  v.innerHTML = `
  <section class="cal-head">
    <div>
      <h1>Wer plant was?</h1>
      <p class="muted">${cnt} ${cnt === 1 ? 'Termin' : 'Termine'}</p>
      ${countdown()}
    </div>
    <div class="cal-tools">
      <button class="btn gold" id="newEv" type="button">${ICON.plus}<span>Termin eintragen</span></button>
      <a class="btn ghost" href="#programm">${ICON.list}<span>Listenansicht</span></a>
      <button class="btn ghost" id="fullT" type="button" aria-pressed="${S.full}">${S.full ? '10–04 Uhr zeigen' : 'Ganzen Tag zeigen'}</button>
    </div>
  </section>
  ${wide ? '' : `<div class="day-chips scroll" role="tablist">${[...Array(NDAYS).keys()].map((i) => `<button type="button" role="tab" class="chip ${i === S.day ? 'on' : ''}" data-day="${i}"><b>${WD[dt(i * 1440).getUTCDay()]}</b>${p2(dt(i * 1440).getUTCDate())}.${p2(dt(i * 1440).getUTCMonth() + 1)}.<i>${S.events.filter((e) => dayOf(e.s) === i).length || ''}</i></button>`).join('')}</div>`}
  <div class="cal-scroll">
    <div class="cal" style="--cols:${days.length};--rows:${rows};--rowh:${ROWH}px">
      <div class="corner"></div>
      ${days.map((d) => `<div class="dh ${d === dayOf(nowM()) ? 'today' : ''}"><b>${WD[dt(d * 1440).getUTCDay()]}</b> ${p2(dt(d * 1440).getUTCDate())}.${p2(dt(d * 1440).getUTCMonth() + 1)}.${d === 0 ? '<i>Anreise</i>' : d === 7 ? '<i>Abreise</i>' : d === 6 ? '<i>wohl Abreise</i>' : ''}</div>`).join('')}
      <div class="times">${[...Array(rows).keys()].map((r) => `<div class="t">${r % 2 === 0 ? p2((h0 + r / 2) % 24) + ':00' : ''}</div>`).join('')}</div>
      ${days.map((d) => dayCol(d, h0, h1, rows)).join('')}
    </div>
  </div>`;
  $('#newEv').onclick = () => eventForm(null, firstFree(days[0]));
  $('#fullT').onclick = () => { S.full = !S.full; lsSet('dk27-full', S.full); render(); };
  v.querySelectorAll('[data-day]').forEach((b) => (b.onclick = () => { S.day = +b.dataset.day; render(); }));
  v.querySelector('.cal').onclick = (e) => {
    const evb = e.target.closest('[data-ev]'); if (evb) return eventDlg(evb.dataset.ev);
    const col = e.target.closest('.col'); if (!col || e.target.closest('.blocked')) return;
    const rect = col.getBoundingClientRect();
    const slot = Math.floor((e.clientY - rect.top) / ROWH);
    const d = +col.dataset.d; const s = d * 1440 + h0 * 60 + slot * 30;
    if (s >= MAXM || s < 0) return;
    const nxt = S.events.filter((x) => x.s >= s + 30).map((x) => x.s).sort((a, b) => a - b)[0] ?? MAXM;
    eventForm(null, { s, e: Math.min(s + 60, nxt, MAXM) });
  };
  drawNow();
}

function dayCol(d, h0, h1, rows) {
  const top = d * 1440 + h0 * 60, bot = d * 1440 + h1 * 60;
  const evs = S.events.filter((e) => e.s < bot && e.e > top);
  const blk = [];
  if (d === 7 && MAXM < bot) blk.push([Math.max(MAXM, top), bot, 'Abreise']);
  if (d === 0 && top < 15 * 60) blk.push([top, 15 * 60, 'Schlüssel ab 15 Uhr']);
  return `<div class="col" data-d="${d}">
    ${blk.map(([a, b, t]) => `<div class="blocked" style="top:${(a - top) / 30 * ROWH}px;height:${(b - a) / 30 * ROWH}px"><span>${t}</span></div>`).join('')}
    ${evs.map((e) => {
      const a = Math.max(e.s, top), b = Math.min(e.e, bot);
      const h = (b - a) / 30 * ROWH;
      const nc = S.comments.filter((c) => c.eventId === e.id).length;
      const mine = (e.up || []).includes(S.me) ? 'up' : (e.down || []).includes(S.me) ? 'down' : '';
      return `<button type="button" class="ev ${h < 40 ? 'tiny' : ''} ${mine}" data-ev="${esc(e.id)}" style="top:${(a - top) / 30 * ROWH + 1}px;height:${h - 2}px;--c:${colorOf(e.creator)}">
        <span class="evt">${e.stern ? `<i class="st">${ICON.star}</i>` : ''}${esc(e.title)}</span>
        <span class="evm">${hm(e.s)}–${hm(e.e)} · ${esc(e.creator)}${!e.desc ? ' · Überraschung' : ''}</span>
        ${h >= 64 ? `<span class="evf">${(e.up || []).length ? `<i>${ICON.up}${e.up.length}</i>` : ''}${(e.down || []).length ? `<i>${ICON.down}${e.down.length}</i>` : ''}${nc ? `<i>${ICON.chat}${nc}</i>` : ''}</span>` : ''}
      </button>`;
    }).join('')}
    <div class="now" hidden></div>
  </div>`;
}

function drawNow() {
  const n = nowM(); const [h0] = rangeH();
  document.querySelectorAll('.col').forEach((c) => {
    const d = +c.dataset.d; const top = d * 1440 + h0 * 60; const el = c.querySelector('.now');
    const y = (n - top) / 30 * ROWH;
    if (el) { el.hidden = !(y >= 0 && y <= c.clientHeight); el.style.top = y + 'px'; }
  });
}

function firstFree(d) {
  const st = Math.max(d * 1440 + 18 * 60, 0);
  for (let s = st; s < MAXM - 30; s += 30) {
    if (!overlaps(slotsMap(), s, s + 60)) return { s, e: s + 60 };
  }
  return { s: st, e: st + 60 };
}
const slotsMap = () => Object.fromEntries(S.events.map((e) => [e.id, { s: e.s, e: e.e }]));

// ---------- Programm (Liste) ----------
function viewList(v) {
  const n = nowM();
  const next = S.events.find((e) => e.e > n);
  v.innerHTML = `
  <section class="page-head"><h1>Listenansicht</h1><p class="links"><a class="btn ghost sm" href="#kalender">${ICON.cal}<span>Zur Kalenderansicht</span></a></p></section>
  ${next ? `<button type="button" class="next-up" data-ev="${esc(next.id)}"><span class="lbl">${next.s <= n ? 'Läuft gerade' : 'Als Nächstes'}</span><b>${esc(next.title)}</b><span>${whenLabel(next.s, next.e)} · von ${esc(next.creator)}</span></button>` : ''}
  <div class="days">
  ${[...Array(NDAYS).keys()].map((d) => {
    const evs = S.events.filter((e) => dayOf(e.s) === d);
    return `<section class="day"><h2>${dayLabel(d, true)}</h2>
      ${evs.length ? evs.map(card).join('') : `<button type="button" class="empty" data-add="${d}">Termin eintragen</button>`}
    </section>`;
  }).join('')}
  </div>`;
  v.onclick = (e) => {
    const b = e.target.closest('[data-ev]'); if (b) return eventDlg(b.dataset.ev);
    const a = e.target.closest('[data-add]'); if (a) eventForm(null, firstFree(+a.dataset.add));
  };
}
function card(e) {
  const nc = S.comments.filter((c) => c.eventId === e.id).length;
  return `<button type="button" class="card" data-ev="${esc(e.id)}" style="--c:${colorOf(e.creator)}">
    <span class="when">${hm(e.s)}<small>${hm(e.e)}</small></span>
    <span class="body"><b>${e.stern ? `<i class="st">${ICON.star}</i>` : ''}${esc(e.title)}</b>
      <span class="muted">${e.desc ? esc(e.desc.length > 110 ? e.desc.slice(0, 110) + '…' : e.desc) : `${ICON.gift} Überraschung`}</span>
      <span class="meta">${ava(e.creator, 'ava sm')} ${esc(e.creator)}
        <span class="votes">${ICON.up}${(e.up || []).length} ${ICON.down}${(e.down || []).length} ${ICON.chat}${nc}</span></span>
    </span></button>`;
}

// ---------- Termin-Details ----------
const dlg = () => $('#dlg');
function openDlg(html, evId, lock) {
  const d = dlg(); $('#dlgBody').innerHTML = html; d.dataset.ev = evId || ''; d.dataset.lock = lock ? '1' : '';
  if (!d.open) d.showModal();
}
// Twitch-Kanal als eingebetteter Player (parent muss die eigene Domain sein)
const TW_CH = 'nillepilletv';
function twDlg() {
  openDlg(`<div class="dlg-form tw-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Twitch · ${TW_CH}</h2>
    <div class="tw-frame"><iframe src="https://player.twitch.tv/?channel=${TW_CH}&parent=${location.hostname}&autoplay=true" allowfullscreen allow="autoplay; fullscreen"></iframe></div>
    <a class="btn tw-open" href="https://www.twitch.tv/${TW_CH}" target="_blank" rel="noopener">Auf Twitch öffnen (mit Chat)</a></div>`);
  $("#dlgBody [data-close]").onclick = closeDlg;
}
document.addEventListener('change', (e) => { if (e.target.matches && e.target.matches('[data-pwshow]')) e.target.closest('form').querySelectorAll('input[type=password],input[data-pw]').forEach((i) => { i.dataset.pw = '1'; i.type = e.target.checked ? 'text' : 'password'; }); });
function closeDlg() { const d = dlg(); d.dataset.ev = ''; d.dataset.lock = ''; if (d.open) d.close(); }
dlg().addEventListener('click', (e) => { if (e.target === dlg() && !dlg().dataset.lock) closeDlg(); });
dlg().addEventListener('cancel', (e) => { if (dlg().dataset.lock) e.preventDefault(); });
dlg().addEventListener('close', () => { dlg().dataset.ev = ''; if ($('#dlgBody .tw-dlg')) $('#dlgBody').innerHTML = ''; });

function eventDlg(id) {
  const e = S.events.find((x) => x.id === id);
  if (!e) return toast('Der Termin wurde gerade gelöscht.', true);
  openDlg(eventHtml(e), id); bindEventDlg(e);
}
function refreshEventDlg() {
  const id = dlg().dataset.ev; const e = S.events.find((x) => x.id === id);
  if (!e) { closeDlg(); return toast('Der Termin wurde gelöscht.'); }
  const draft = $('#cmt') ? $('#cmt').value : ''; const focused = document.activeElement && document.activeElement.id === 'cmt';
  $('#dlgBody').innerHTML = eventHtml(e); bindEventDlg(e);
  if ($('#cmt')) { $('#cmt').value = draft; if (focused) $('#cmt').focus(); }
}
function eventHtml(e) {
  const cs = S.comments.filter((c) => c.eventId === e.id);
  const up = e.up || [], down = e.down || [];
  return `<div class="dlg-ev" style="--c:${colorOf(e.creator)}">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <p class="when-l">${whenLabel(e.s, e.e)}</p>
    <h2>${e.stern ? `<i class="st">${ICON.star}</i>` : ''}${esc(e.title)}</h2>
    <p class="by">${ava(e.creator, 'ava sm')} geplant von <b>${esc(e.creator)}</b>${e.updatedBy && e.updatedAt && e.updatedAt - (e.createdAt || 0) > 2000 ? ` · zuletzt geändert von ${esc(e.updatedBy)} ${ago(e.updatedAt)}` : ''}</p>
    ${e.desc ? `<p class="desc">${esc(e.desc)}</p>` : `<p class="surprise">${ICON.gift}<span><b>Überraschung!</b></span></p>`}
    ${e.stern ? `<p class="stern-note">${ICON.star} Mit Stern-Marke-Runde</p>` : ''}
    <div class="vote">
      <button type="button" class="vb up ${up.includes(S.me) ? 'on' : ''}" data-vote="up">${ICON.up}<b>${up.length}</b></button>
      <button type="button" class="vb down ${down.includes(S.me) ? 'on' : ''}" data-vote="down">${ICON.down}<b>${down.length}</b></button>
      <span class="who muted">${up.length ? 'Dafür: ' + up.map(esc).join(', ') : ''}${up.length && down.length ? ' · ' : ''}${down.length ? 'Dagegen: ' + down.map(esc).join(', ') : ''}</span>
    </div>
    <h3>Kommentare (${cs.length})</h3>
    <div class="cmts">${cs.length ? cs.map((c) => `<div class="cmt">${ava(c.who, 'ava sm')}<div><p><b>${esc(c.who)}</b> <small class="muted">${ago(c.at)}</small>${c.who === S.me ? ` <button type="button" class="link" data-delc="${esc(c.id)}">löschen</button>` : ''}</p><p>${esc(c.text)}</p></div></div>`).join('') : '<p class="muted">Noch keine Kommentare.</p>'}</div>
    <form class="cform" id="cform"><input id="cmt" maxlength="500" placeholder="Kommentar schreiben…" autocomplete="off"><button class="btn gold" type="submit">Senden</button></form>
    <div class="dlg-actions">
      <button type="button" class="btn ghost" data-edit>Bearbeiten</button>
      <button type="button" class="btn danger" data-del>Löschen</button>
    </div>
  </div>`;
}
function bindEventDlg(e) {
  const b = $('#dlgBody');
  b.querySelector('[data-close]').onclick = closeDlg;
  b.querySelectorAll('[data-vote]').forEach((x) => (x.onclick = async () => {
    const dir = x.dataset.vote; const on = (e[dir] || []).includes(S.me);
    try { await S.store.vote(e.id, S.me, on ? 'none' : dir); } catch (err) { toast('Konnte nicht abstimmen.', true); }
  }));
  b.querySelector('#cform').onsubmit = async (ev) => {
    ev.preventDefault(); const t = $('#cmt').value.trim(); if (!t) return;
    $('#cmt').value = '';
    try { await S.store.addComment(e, S.me, t); } catch { toast('Kommentar nicht gespeichert.', true); $('#cmt').value = t; }
  };
  b.querySelectorAll('[data-delc]').forEach((x) => (x.onclick = () => S.store.deleteComment(x.dataset.delc)));
  b.querySelector('[data-edit]').onclick = () => eventForm(e);
  b.querySelector('[data-del]').onclick = () => confirmDlg(`„${esc(e.title)}“ wirklich löschen?`, 'Der Termin landet im Verlauf und kann dort wiederhergestellt werden.', 'Löschen', async () => {
    try { await S.store.deleteEvent(e, S.me); closeDlg(); toast('Termin gelöscht.'); } catch { toast('Löschen fehlgeschlagen.', true); }
  }, () => eventDlg(e.id));
}

function confirmDlg(title, text, okLabel, onOk, onCancel) {
  openDlg(`<div class="dlg-confirm"><h2>${title}</h2><p class="muted">${text}</p><div class="dlg-actions">
    <button type="button" class="btn ghost" id="cNo">Abbrechen</button><button type="button" class="btn danger" id="cOk">${okLabel}</button></div></div>`);
  $('#cNo').onclick = () => (onCancel ? onCancel() : closeDlg());
  $('#cOk').onclick = onOk;
}

// ---------- Formular ----------
function timeOpts(d, sel, from, to) {
  const out = [];
  for (let m = Math.max(from, d * 1440 + DAYSTART); m <= Math.min(to, (d + 1) * 1440 + DAYSTART); m += 30) {
    out.push(`<option value="${m}" ${m === sel ? 'selected' : ''}>${hm(m)}${m >= (d + 1) * 1440 ? ' (nachts)' : ''}</option>`);
  }
  return out.join('');
}
function eventForm(e, pre) {
  const isNew = !e;
  let s = e ? e.s : pre.s, en = e ? e.e : pre.e;
  let d = Math.min(NDAYS - 1, Math.max(0, dayOf(s)));
  openDlg(`<form class="dlg-form" id="evf" novalidate>
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${isNew ? 'Slot reservieren' : 'Termin bearbeiten'}</h2>
    <label for="fTitle">Titel <span class="req">Pflicht</span></label>
    <input id="fTitle" maxlength="80" required value="${esc(e ? e.title : '')}">
    <label for="fDesc">Beschreibung <span class="opt">optional</span></label>
    <textarea id="fDesc" maxlength="1000" rows="3">${esc(e ? e.desc : '')}</textarea>
    <div class="grid3">
      <div><label for="fDay">Tag</label><select id="fDay">${[...Array(NDAYS).keys()].map((i) => `<option value="${i}" ${i === d ? 'selected' : ''}>${dayLabel(i)}</option>`).join('')}</select></div>
      <div><label for="fS">Von</label><select id="fS"></select></div>
      <div><label for="fE">Bis</label><select id="fE"></select></div>
    </div>
    <label class="check"><input type="checkbox" id="fStern" ${e && e.stern ? 'checked' : ''}><span>${ICON.star} Mit Stern-Marke-Runde</span></label>
    <p class="err" id="fErr" role="alert"></p>
    <div class="dlg-actions">
      <button type="button" class="btn ghost" data-cancel>Abbrechen</button>
      <button type="submit" class="btn gold">${isNew ? 'Eintragen' : 'Speichern'}</button>
    </div>
  </form>`);
  const fill = () => {
    d = +$('#fDay').value;
    const minS = d * 1440 + DAYSTART, maxS = Math.min((d + 1) * 1440 + DAYSTART - 30, MAXM - 30);
    if (s < minS || s > maxS) { s = Math.max(minS, Math.min(maxS, d * 1440 + 18 * 60)); }
    $('#fS').innerHTML = timeOpts(d, s, minS, maxS);
    if (en <= s) en = s + 60;
    en = Math.min(en, s + 16 * 60, MAXM);
    $('#fE').innerHTML = (() => { const o = []; for (let m = s + 30; m <= Math.min(s + 16 * 60, MAXM); m += 30) o.push(`<option value="${m}" ${m === en ? 'selected' : ''}>${hm(m)}${dayOf(m) > d || m >= (d + 1) * 1440 ? ' (+1)' : ''} · ${((m - s) / 60).toString().replace('.', ',')} h</option>`); return o.join(''); })();
    checkOv();
  };
  const checkOv = () => {
    const hit = overlaps(slotsMap(), s, en, e && e.id);
    const ev = hit && S.events.find((x) => x.id === hit);
    $('#fErr').textContent = ev ? `Überschneidet sich mit „${ev.title}“ (${whenLabel(ev.s, ev.e)}).` : '';
    return !hit;
  };
  $('#fDay').onchange = () => { const dur = en - s, nd = +$('#fDay').value; s = s + (nd - d) * 1440; en = s + dur; fill(); };
  $('#fS').onchange = () => { const dur = en - s; s = +$('#fS').value; en = s + dur; fill(); };
  $('#fE').onchange = () => { en = +$('#fE').value; checkOv(); };
  fill();
  $('#evf [data-close]').onclick = $('#evf [data-cancel]').onclick = () => (isNew ? closeDlg() : eventDlg(e.id));
  $('#evf').onsubmit = async (ev) => {
    ev.preventDefault();
    const title = $('#fTitle').value.trim();
    if (!title) { $('#fErr').textContent = 'Bitte einen Titel eingeben.'; $('#fTitle').focus(); return; }
    if (!checkOv()) return;
    const data = { id: e && e.id, title, desc: $('#fDesc').value.trim(), s, e: en, stern: $('#fStern').checked };
    const before = e ? { title: e.title, desc: e.desc || '', s: e.s, e: e.e, stern: !!e.stern, creator: e.creator } : null;
    if (before && before.title === data.title && before.desc === data.desc && before.s === s && before.e === en && before.stern === data.stern) return eventDlg(e.id);
    const btn = ev.submitter || $('#evf [type=submit]'); btn.disabled = true;
    try {
      const id = await S.store.saveEvent(data, S.me, before);
      toast(isNew ? 'Slot reserviert.' : 'Gespeichert.');
      S.day = dayOf(s); eventDlg(id);
    } catch (err) {
      btn.disabled = false;
      if (err.code === 'overlap') { $('#fErr').textContent = 'Jemand war schneller: Der Slot überschneidet sich jetzt mit einem anderen Termin.'; }
      else { console.error(err); $('#fErr').textContent = 'Speichern fehlgeschlagen. Bist du online?'; }
    }
  };
  setTimeout(() => $('#fTitle').focus(), 30);
}

// ---------- Verlauf ----------
function viewLog(v) {
  const f = S.logFilter;
  const grp = (a) => (a.startsWith('shop') ? 'shop' : a.startsWith('gear') ? 'gear' : a.startsWith('cash') ? 'cash' : a.startsWith('meal') ? 'meal' : a === 'comment' ? 'comment' : ['create', 'edit', 'delete'].includes(a) ? 'cal' : 'other');
  const items = S.log.filter((l) => f === 'all' || (f === 'changes' ? /edit|del/.test(l.action) : grp(l.action) === f));
  v.innerHTML = `<section class="page-head"><h1>Verlauf</h1>
    <div class="seg">${[['all', 'Alles'], ['changes', 'Änderungen & Löschungen'], ['cal', 'Kalender'], ['shop', 'Einkauf'], ['gear', 'Technik'], ['cash', 'Kasse'], ['meal', 'Kochplan'], ['comment', 'Kommentare']].map(([k, t]) => `<button type="button" data-f="${k}" class="${f === k ? 'on' : ''}">${t}</button>`).join('')}</div></section>
    <ol class="log">${items.length ? items.map(logItem).join('') : '<li class="muted">Noch nichts passiert.</li>'}</ol>`;
  v.onclick = (e) => {
    const fb = e.target.closest('[data-f]'); if (fb) { S.logFilter = fb.dataset.f; return render(); }
    logClick(e);
  };
}
async function logClick(e) {
    const r = e.target.closest('[data-restore]');
    if (r) {
      const l = S.log.find((x) => x.id === r.dataset.restore); if (!l) return;
      try { const id = await S.store.saveEvent({ ...l.before, id: l.eventId }, S.me, null); toast('Termin wiederhergestellt.'); eventDlg(id); }
      catch (err) { toast(err.code === 'overlap' ? 'Geht nicht: Der Slot ist inzwischen belegt.' : 'Wiederherstellen fehlgeschlagen.', true); }
      return;
    }
    const o = e.target.closest('[data-ev]'); if (o) eventDlg(o.dataset.ev);
}
// Verlauf pro Seite: kleiner Knopf im Seitenkopf, öffnet nur die Änderungen dieser Seite
const PAGE_LOG = { heute: ['cal', 'meal'], kalender: ['cal', 'comment'], programm: ['cal', 'comment'], essen: ['meal'], einkauf: ['shop'], technik: ['gear'], kasse: ['cash'], rangliste: ['riot', 'person'], teams: ['teams'], 'power-ranking': ['pr'], spielerkarten: ['cards', 'pic'], admin: ['event', 'pr', 'cards', 'pic'] };
const PAGE_T = { hilfe: 'Hilfe', mitfahrer: 'Mitfahrer', heute: 'Heute', kalender: 'Kalender', programm: 'Listenansicht', essen: 'Kochplan', einkauf: 'Einkauf', technik: 'Technik', kasse: 'Kasse', rangliste: 'Rangliste', challenge: 'Challenge', community: 'Community', admin: 'Admin', 'power-ranking': 'Power Rankings', spielerkarten: 'Spielerkarten', spieler: 'Spielerkarte', duell: 'Head-to-Head', wrapped: 'pYo Wrapped', spiele: 'Spiele', statistik: 'Statistik', teams: 'Teamgenerator' };
const logGrp = (a) => (['create', 'edit', 'delete'].includes(a) ? 'cal' : a === 'comment' ? 'comment' : String(a).split('-')[0]);
function pageLog(r) { const g = PAGE_LOG[r] || []; return S.log.filter((l) => g.includes(logGrp(l.action))); }
function histButton(r) {
  if (!PAGE_LOG[r] || S.guest) return;
  const host = r === 'kalender' ? $('#view .cal-tools') : $('#view .page-head');
  if (!host || host.querySelector('.hist-btn')) return;
  const last = pageLog(r)[0];
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'hist-btn' + (r === 'kalender' ? ' inl' : '');
  b.title = 'Verlauf dieser Seite'; b.setAttribute('aria-label', 'Verlauf dieser Seite');
  b.innerHTML = `${ICON.clock}<span>Verlauf</span>${last ? `<small>${ago(last.at)}</small>` : ''}`;
  b.onclick = () => histDlg(r);
  host.appendChild(b);
}
function histDlg(r) {
  const items = pageLog(r);
  openDlg(`<div class="dlg-hist">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${ICON.clock} Verlauf · ${PAGE_T[r]}</h2>
    <ol class="log">${items.length ? items.slice(0, 80).map(logItem).join('') : '<li class="muted">Hier wurde noch nichts geändert.</li>'}</ol>
    <div class="dlg-actions"><a class="link" href="#verlauf" data-close>Gesamter Verlauf aller Seiten</a></div></div>`);
  $('#dlgBody').querySelectorAll('[data-close]').forEach((x) => (x.onclick = closeDlg));
  $('#dlgBody .log').onclick = logClick;
}
function logItem(l) {
  if (!['create', 'edit', 'delete', 'comment'].includes(l.action)) return logItem2(l);
  const b = l.before, a = l.after; const exists = S.events.some((x) => x.id === l.eventId);
  const t = esc((a || b || {}).title || l.title || '');
  let head = '', body = '';
  if (l.action === 'create') { head = `hat <b>„${t}“</b> eingetragen`; body = `<p class="muted">${whenLabel(a.s, a.e)}</p>`; }
  if (l.action === 'edit') {
    head = `hat <b>„${esc(b.title)}“</b> geändert`;
    const ch = [];
    if (b.title !== a.title) ch.push(`<li>Titel: <s>${esc(b.title)}</s> → ${esc(a.title)}</li>`);
    if (b.s !== a.s || b.e !== a.e) ch.push(`<li>Zeit: <s>${whenLabel(b.s, b.e)}</s> → ${whenLabel(a.s, a.e)}</li>`);
    if ((b.desc || '') !== (a.desc || '')) ch.push(`<li>Beschreibung: <s>${esc(b.desc) || 'leer'}</s> → ${esc(a.desc) || 'leer (Überraschung)'}</li>`);
    if (!!b.stern !== !!a.stern) ch.push(`<li>Stern-Marke-Runde: ${a.stern ? 'an' : 'aus'}</li>`);
    body = `<ul class="diff">${ch.join('')}</ul>`;
  }
  if (l.action === 'delete') {
    head = `hat <b>„${esc(b.title)}“</b> gelöscht`;
    body = `<p class="muted">War: ${whenLabel(b.s, b.e)} · geplant von ${esc(b.creator)}${b.desc ? ' · „' + esc(b.desc.slice(0, 120)) + '“' : ''}</p>${exists ? '' : `<button type="button" class="btn ghost sm" data-restore="${esc(l.id)}">Wiederherstellen</button>`}`;
  }
  if (l.action === 'comment') { head = `hat <b>„${t}“</b> kommentiert`; body = `<p class="quote">${esc(l.text)}</p>`; }
  return `<li class="li ${l.action}">${ava(l.who, 'ava sm')}<div><p><b>${esc(l.who)}</b> ${head} ${exists && l.action !== 'delete' ? `<button type="button" class="link" data-ev="${esc(l.eventId)}">öffnen</button>` : ''}</p>${body}<p class="ts" title="${fullTs(l.at)}">${ago(l.at)}</p></div></li>`;
}

// ---------- Haus ----------
// ---------- Hilfe (i-Knopf im Seitenkopf) ----------
function viewHelp(v) {
  const topics = [
    ['Profil und Anmeldung', S.guest
      ? 'Als Gast kannst du die öffentlichen Seiten ansehen. Zum Mitmachen meldest du dich mit dem Gruppenpasswort und deinem Profil an.'
      : 'Über dein Bild oben rechts änderst du Champion, Rollen und Passwort oder meldest dich ab. Passwort vergessen? Nicolas kann es zurücksetzen.'],
    ['Kalender und Orga', 'Im <a href="#kalender">Kalender</a> läuft jeder Tag von 10 bis 4 Uhr. Zutaten aus dem <a href="#essen">Kochplan</a> erscheinen automatisch im <a href="#einkauf">Einkauf</a>.' +
      (S.guest ? '' : ' Tatsächliche Ausgaben trägst du in der <a href="#kasse">Kasse</a> ein.')],
    !S.guest && ['Mitfahrer und Spiele', 'Bei offenen <a href="#mitfahrer">Mitfahrer-Abstimmungen</a> kannst du deine Stimme im selben Browser zurücknehmen. Unter <a href="#spiele">Spiele</a> entfernt ein zweiter Klick deinen Daumen. „Bin dabei“ zeigt deinen Namen.'],
    ['League und Challenge', 'Solo/Duo und Flex werden getrennt gewertet. In der <a href="#challenge">Challenge</a> öffnet ein Spielername die Details. Unter „Regeln &amp; Score“ findest du die Berechnung.' +
      (S.guest ? '' : ' Für ein Head-to-Head wählst du unter <a href="#statistik">Statistik</a> zwei Spieler aus.')],
    !S.guest && ['Tipps und Titel', 'Bei <a href="#pickem">Pick’em</a> gibt es je einen Punkt pro richtig getipptem Sieger. Unter <a href="#awards">Titel</a> kannst du schon vor der Abstimmung beim Markier-Spiel mitmachen.'],
    !S.guest && ['Community', 'In den <a href="#community">Power Rankings</a> zählt erst „Ranking abgeben“. Spielerkarten drehst du mit einem Klick um. Unter „Details“ kannst du deine Karte speichern.'],
    [S.guest ? 'Intro' : 'Spotify und Intro', (S.guest ? '' : 'Über das Spotify-Symbol teilst du deinen Jam. Aktive Jams findest du in der grünen Leiste. ') + 'Das DK-27-Logo startet den Anflug erneut.'],
  ];
  v.innerHTML = `<section class="page-head"><h1>Hilfe</h1></section>
    <div class="quick-help">${topics.filter(Boolean).map(([title,body]) =>
      `<details class="frame"><summary>${title}</summary><p>${body}</p></details>`).join('')}</div>`;
}

function viewHouse(v) {
  const facts = [['350 m²', 'Wohnfläche'], ['20', 'Schlafplätze'], ['7', 'Schlafzimmer'], ['3', 'Bäder + 2 Gäste-WCs'], ['4 km', 'zum Strand'], ['3 km', 'zum Supermarkt']];
  const fun = ['Glasfaser-Internet (kostenlos)', 'Poolbillard im Gemeinschaftsraum', 'Airhockey und Tischfußball im Spielraum', 'Tischtennis', 'Whirlpool für 2', 'Überdachte Badetonne für 6 (draußen)', 'Holzkohlegrill und überdachte Terrasse', 'Große Rasenfläche mit Schaukeln'];
  const basics = ['Spülmaschine, Mikrowelle, Kühlschrank', 'Extra Gefrierschrank (200 l)', 'Waschmaschine und Trockner', '2 Flachbild-TVs (dt. + dän. Programme)', 'Fußbodenheizung in den Bädern', 'Nichtraucherhaus', 'Kein Laden von E-Autos möglich', 'Schlüsselübergabe ab 15 Uhr'];
  const addr = 'Houstrupvej 164, 6830 Nørre Nebel, Dänemark';
  v.innerHTML = `
  <section class="house-hero"><img src="img/haus-raum.jpg" alt="Der große Gemeinschaftsraum mit Sofa, Billardtisch und langen Tischen" loading="lazy">
    <div class="cap"><h1>Unser Haus 2027</h1><p>${esc(addr)}</p>
      <p class="links"><a class="btn gold" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}" target="_blank" rel="noopener">Route öffnen</a>
      <a class="btn ghost" href="https://esmark.de/ferienhaus-30439/" target="_blank" rel="noopener">Alle Fotos bei Esmark</a></p></div></section>
  <section class="facts">${facts.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</section>
  <section class="two">
    <div class="panel"><h2>Freizeit</h2><ul class="ticks">${fun.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <div class="panel"><h2>Ausstattung</h2><ul class="ticks">${basics.map((x) => `<li>${x}</li>`).join('')}</ul></div>
  </section>
  <section class="panel wide"><h2>Lage</h2>
    <p>Supermärkte und Bäcker in Nørre Nebel, Minimarkt am Campingplatz Houstrup. Restaurants und Geschäfte in Henne Strand (4 km).</p>
  </section>`;
}

// ---------- Intro (lädt Karte erst bei Bedarf) ----------
const greetings = new Map([
  ['Nils', 'Ich habe auf der Website 2 Fußbilder für dich versteckt'],
  ['Paul', 'Warst du heute schon getiltet?'],
  ['Dolze', 'Heute schon mit Riven reingefahren?'],
  ['Lasse', 'Heute schon am PC eingeschlafen?'],
  ['Menko', 'Hast du schon mal einen Skillshot getroffen?'],
  ['Faho', 'Vielleicht triffst du heute ja mal eine Yone-Ult.'],
  ['Jojo', 'Du solltest mehr SoloQ spielen.'],
  ['Matze', 'Boah geil, heute mal wieder drei Objectives wegsmiten.'],
  ['Mewes', 'Ich will jeden Tag von dir mindestens 1x Taric sehen!!'],
  ['Pascal', 'Boah geil, da ist ein gefeedeter Toplaner, da springe ich mit Tristana rein.'],
  ['Tjorven', 'Ich schwöre, dass ich meinem Gegenspieler heute keinen Krebs wünsche.'],
  ['Maxi', "Für jeden daneben gesetzten Hook musst du n' Holsten wegknallen!!"],
  ['Justus', 'DU GRÜßT DICH JETZT VERDAMMTE SCHEIßE ERSTMAL, HAST DU MICH VERSTANDEN?'],
]);
function welcomePlayer(name) {
  if (!name || S.guest || S.me !== name || !S.app) return;
  if (dlg().open) {
    dlg().addEventListener('close', () => welcomePlayer(name), {once:true});
    return;
  }
  const line = greetings.get(name);
  openDlg(`<section class="arrival" aria-labelledby="arrivalTitle" style="--player:${colorOf(name)}">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="arrival-badge">${picAva(name,'ava lg')}</div>
    <small>pYo · Dänemark 2027</small>
    <h2 id="arrivalTitle">Willkommen, ${esc(name)}!</h2>
    ${line ? `<p>${esc(line)}</p>` : ''}
    <button type="button" class="btn gold" id="arrivalGo" autofocus>Los geht’s</button>
  </section>`);
  $('#arrivalGo').onclick = closeDlg;
  $('#dlgBody [data-close]').onclick = closeDlg;
}

const touchIntro = () => navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
const mobileIntroKey = () => 'dk27-flight-mobile-v1-' + S.me;
let introPending = false, introScript;
function loadIntro() {
  if (window.dkIntro) return Promise.resolve();
  if (introScript) return introScript;
  introScript = new Promise((resolve, reject) => {
    const sc = document.createElement('script');
    const fail = () => { clearTimeout(timeout); sc.remove(); introScript = null; reject(Error('Intro')); };
    const timeout = setTimeout(fail, 15000);
    sc.src = 'intro.bundle.js?v=19';
    sc.onload = () => { clearTimeout(timeout); if (window.dkIntro) resolve(); else fail(); };
    sc.onerror = fail;
    document.head.appendChild(sc);
  });
  return introScript;
}

async function showIntro(welcomeName = null, replay = false) {
  if ($('#intro') || introPending) return;
  introPending = true;
  const trigger = $('#introReplay');
  trigger.setAttribute('aria-busy', 'true');
  const onClose = () => {
    if (!introPending) return;
    introPending = false;
    if (!location.hash) location.hash = '#heute';
    welcomePlayer(welcomeName);
  };
  const seen = () => {
    lsSet('dk27-intro', 1);
    if (touchIntro()) lsSet(mobileIntroKey(), 1);
  };
  try {
    // When preloaded, stay inside the tap event for media playback.
    if (!window.dkIntro) await loadIntro();
    await window.dkIntro({ img:'img/zukunft-2027.jpg', crew:CREW_IMG, countdown:countdown(),
      member:!S.guest, onClose, replay, seen });
  } catch {
    $('#intro')?.remove();
    toast('Intro konnte nicht geladen werden. Tippe auf „Intro abspielen“, um es erneut zu versuchen.', true);
    onClose();
  } finally { trigger.removeAttribute('aria-busy'); }
}

// ---------- Countdown ----------
const T_ARRIVE = Date.UTC(2027, 2, 29, 13, 0), T_LEAVE = Date.UTC(2027, 3, 5, 10, 0);
function cdParts() {
  const now = Date.now();
  const [to, lbl] = now < T_ARRIVE ? [T_ARRIVE, 'bis zur Anreise'] : now < T_LEAVE ? [T_LEAVE, 'bis zur Abreise'] : [0, ''];
  if (!to) return null;
  const x = Math.max(0, Math.floor((to - now) / 1000));
  return { lbl, d: Math.floor(x / 86400), h: Math.floor(x / 3600) % 24, m: Math.floor(x / 60) % 60, s: x % 60 };
}
function countdown() {
  const c = cdParts(); if (!c) return '';
  const seg = (k, t) => `<span class="cd-s"><b data-cd="${k}">${k === 'd' ? c[k] : p2(c[k])}</b><small>${t}</small></span>`;
  return `<div class="cd" aria-label="Countdown ${c.lbl}">${seg('d', 'Tage')}<i>:</i>${seg('h', 'Std')}<i>:</i>${seg('m', 'Min')}<i>:</i>${seg('s', 'Sek')}<span class="cd-l">${c.lbl}</span></div>`;
}
setInterval(() => {
  const els = document.querySelectorAll('[data-cd]'); if (!els.length) return;
  const c = cdParts(); if (!c) return;
  els.forEach((e) => { const k = e.dataset.cd; e.textContent = k === 'd' ? c[k] : p2(c[k]); });
}, 1000);

// Freischaltungen (deutsche Zeit): Pick'em-Tipps ab 07.03.2027 18 Uhr, Titel-Abstimmung ab 29.03.2027 12 Uhr (Markier-Spiel geht immer)
const T_PK_OPEN = Date.UTC(2027, 2, 7, 17, 0), T_AW_OPEN = Date.UTC(2027, 2, 29, 10, 0);
const otTxt = (t) => { const x = Math.max(0, Math.floor((t - Date.now()) / 1000)); return `${Math.floor(x / 86400)}T ${p2(Math.floor(x / 3600) % 24)}:${p2(Math.floor(x / 60) % 60)}:${p2(x % 60)}`; };
const openCd = (t) => `<span class="ocd" data-ot="${t}">${otTxt(t)}</span>`;
setInterval(() => {
  if(Date.now()>=WRAP_AT&&$('#wrapLink')?.textContent?.includes('🔒')){
    if($('#dlgBody .wrap-cover'))closeDlg()
    wrapBanner()
  }
  let due = false;
  if (Date.now() >= rideDue) {
    propDot();
    propAuto();
    due = route() === 'mitfahrer';
  }
  document.querySelectorAll('[data-ot]').forEach((e) => { const t = +e.dataset.ot; if (Date.now() >= t) due = true; e.textContent = otTxt(t); });
  if (due && !dlg().open) render(true); // Zeitpunkt erreicht: Seite neu aufbauen, damit Felder bedienbar werden
}, 1000);

// ---------- Markier-Spiel oben auf „Titel“ ----------
// meta/klit = { marks: { Name: { x, y, at } } } in Koordinaten der Zeichnung (300 × 360); Ziel liegt bei KL_T
const KL_T = { x: 150, y: 101, r: 13 };
const klMarks = () => (S.klit && S.klit.marks) || {};
const klDist = (m) => Math.round(Math.hypot(m.x - KL_T.x, m.y - KL_T.y));
function klSvg(showAll, pend) {
  const marks = klMarks(), me = marks[S.me];
  const dots = (showAll ? Object.entries(marks) : me ? [[S.me, me]] : []).map(([n, m]) => `<g class="kl-m ${n === S.me ? 'me' : ''}" style="--c:${colorOf(n)}"><circle cx="${m.x}" cy="${m.y}" r="5.5"/><text x="${m.x + 8}" y="${m.y + 4}">${esc(n)}</text></g>`).join('');
  return `<svg class="kl-svg" viewBox="0 0 300 360" role="img" aria-label="Anatomische Zeichnung, hier tippen zum Markieren">
    <defs>
      <radialGradient id="klSkin" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#f3cdb6"/><stop offset=".7" stop-color="#e5b096"/><stop offset="1" stop-color="#c98d74"/></radialGradient>
      <radialGradient id="klMaj" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#c47d70"/><stop offset=".8" stop-color="#d89a86"/><stop offset="1" stop-color="#e2aa93"/></radialGradient>
      <linearGradient id="klMinL" x1="0" x2="1"><stop offset="0" stop-color="#a95a62"/><stop offset=".55" stop-color="#cf7f82"/><stop offset="1" stop-color="#dc9593"/></linearGradient>
      <linearGradient id="klMinR" x1="1" x2="0"><stop offset="0" stop-color="#a95a62"/><stop offset=".55" stop-color="#cf7f82"/><stop offset="1" stop-color="#dc9593"/></linearGradient>
      <radialGradient id="klVest" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#eaa7a8"/><stop offset="1" stop-color="#d48890"/></radialGradient>
      <radialGradient id="klHood" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#e9ab9f"/><stop offset="1" stop-color="#c47575"/></radialGradient>
      <radialGradient id="klGl" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#f4bcc3"/><stop offset=".6" stop-color="#d98a98"/><stop offset="1" stop-color="#b56575"/></radialGradient>
      <radialGradient id="klIntro" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#5a2230"/><stop offset=".6" stop-color="#83394a"/><stop offset="1" stop-color="#b45d6b"/></radialGradient>
      <filter id="klBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="klSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter>
    </defs>
    <path d="M150 30C88 30 52 106 54 196c2 92 42 150 96 150s94-58 96-150C248 106 212 30 150 30z" fill="url(#klSkin)" stroke="#b07a64" stroke-width="1.5"/>
    <g fill="none" stroke="#a8705c" stroke-opacity=".28" stroke-width="1" stroke-linecap="round">
      <path d="M78 150c-6 30-4 70 8 104"/><path d="M90 128c-8 34-8 84 6 128"/><path d="M70 196c0 30 6 56 18 80"/>
      <path d="M222 150c6 30 4 70-8 104"/><path d="M210 128c8 34 8 84-6 128"/><path d="M230 196c0 30-6 56-18 80"/>
      <path d="M120 44c10-4 20-6 30-6s20 2 30 6"/><path d="M110 56c12-6 26-8 40-8s28 2 40 8"/>
    </g>
    <path d="M150 52c-36 2-56 60-56 136 0 70 22 128 56 136 34-8 56-66 56-136 0-76-20-134-56-136z" fill="url(#klMaj)"/>
    <path d="M150 58c-28 4-44 58-44 128 0 66 18 118 44 126 26-8 44-60 44-126 0-70-16-124-44-128z" fill="#9c5257" opacity=".55" filter="url(#klBlur)"/>
    <path d="M150 66c-10 2-18 10-22 24-5 16-8 26-12 40-4 16-2 26-6 42-4 18 2 30 0 46-2 18 6 34 10 50 6 22 16 34 30 44 14-10 25-22 31-44 4-16 12-32 10-50-2-16 4-28 0-46-4-16-2-26-6-42-4-14-7-24-12-40-4-14-12-22-23-24z" fill="#8d4550" opacity=".5" filter="url(#klSoft)"/>
    <path d="M150 68c-10 2-17 10-21 24-4 14-8 24-11 38-3 15 0 26-5 42-4 17 2 30 0 46-1 17 5 32 9 48 6 22 15 34 28 44V68z" fill="url(#klMinL)"/>
    <path d="M150 68c11 2 18 11 22 25 4 15 7 24 10 38 3 15-1 25 4 41 5 17-1 31 1 46 1 17-5 33-10 49-6 21-14 33-27 43V68z" fill="url(#klMinR)"/>
    <g fill="none" stroke="#94485a" stroke-width="1.2" stroke-linejoin="round"><path d="M150 68c-10 2-17 10-21 24-4 14-8 24-11 38-3 15 0 26-5 42-4 17 2 30 0 46-1 17 5 32 9 48 6 22 15 34 28 44"/><path d="M150 68c11 2 18 11 22 25 4 15 7 24 10 38 3 15-1 25 4 41 5 17-1 31 1 46 1 17-5 33-10 49-6 21-14 33-27 43"/></g>
    <g fill="none" stroke="#8f4456" stroke-opacity=".35" stroke-width=".9" stroke-linecap="round">
      <path d="M124 140c-2 12 0 22-3 34"/><path d="M120 200c-1 12 2 24 4 34"/><path d="M128 262c3 10 8 18 14 26"/>
      <path d="M177 140c2 12 0 22 3 34"/><path d="M181 200c1 12-2 24-4 34"/><path d="M172 262c-3 10-8 18-14 26"/>
    </g>
    <path d="M150 104c-8 4-14 16-16 34-3 22-4 46-3 74 1 30 6 56 19 78 13-22 18-48 19-78 1-28 0-52-3-74-2-18-8-30-16-34z" fill="url(#klVest)" stroke="#b5647a" stroke-width="1"/>
    <path d="M150 60c-14 2-24 14-26 32-1 10 3 18 10 20 3-8 9-14 16-14s13 6 16 14c7-2 11-10 10-20-2-18-12-30-26-32z" fill="url(#klHood)" stroke="#a35a60" stroke-width="1.3"/>
    <g fill="none" stroke="#a35a60" stroke-opacity=".45" stroke-width=".9" stroke-linecap="round"><path d="M136 78c6-8 22-8 28 0"/><path d="M131 92c8-6 30-6 38 0"/></g>
    <ellipse cx="150" cy="103" rx="6" ry="6.5" fill="url(#klGl)" stroke="#a35468" stroke-width="1"/>
    <ellipse cx="148" cy="101" rx="2" ry="1.6" fill="#fff" opacity=".45"/>
    <g fill="none" stroke="#a35468" stroke-width="1.1" stroke-linecap="round"><path d="M146 109c-4 5-7 10-9 18"/><path d="M154 109c4 5 7 10 9 18"/></g>
    <path d="M150 142c-2.4 4-2.4 10 0 14 2.4-4 2.4-10 0-14z" fill="#7d3546"/>
    <circle cx="144.5" cy="150" r="1" fill="#9a4a5c"/><circle cx="155.5" cy="150" r="1" fill="#9a4a5c"/>
    <ellipse cx="150" cy="224" rx="17" ry="37" fill="url(#klIntro)" stroke="#c9707f" stroke-width="1.6"/>
    <g fill="#e39aa6" opacity=".9"><ellipse cx="135.5" cy="222" rx="2" ry="3"/><ellipse cx="164.5" cy="219" rx="2" ry="3.2"/><ellipse cx="141" cy="255" rx="2.4" ry="2"/><ellipse cx="160" cy="254" rx="2.2" ry="2"/></g>
    <circle cx="137" cy="268" r="1.3" fill="#8a3e52"/><circle cx="163" cy="268" r="1.3" fill="#8a3e52"/>
    <path d="M141 293c4 5 14 5 18 0" fill="none" stroke="#94485a" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/>
    <path d="M150 322v18" stroke="#a8705c" stroke-opacity=".3" stroke-width="1.2" stroke-linecap="round"/>
    ${showAll ? `<circle class="kl-zone" cx="${KL_T.x}" cy="${KL_T.y}" r="${KL_T.r}"/>` : ''}
    ${dots}${pend ? `<g class="kl-m me pend" style="--c:${colorOf(S.me)}"><circle cx="${pend.x}" cy="${pend.y}" r="6.5"/></g>` : ''}
  </svg>`;
}
function klBlock() {
  if (S.guest) return '';
  const marks = klMarks(), me = marks[S.me], n = Object.keys(marks).length, hits = Object.values(marks).filter((m) => klDist(m) <= KL_T.r).length;
  return `<section class="frame kl">
    <div class="kl-txt"><h2>Finde die Klitoris</h2>
      ${me ? `<p>Deine Markierung liegt <b>${klDist(me) <= KL_T.r ? 'im grünen Bereich' : klDist(me) + ' Punkte daneben'}</b>.</p><p class="muted small">${n} ${n === 1 ? 'hat' : 'haben'} markiert, ${hits} ${hits === 1 ? 'Treffer' : 'Treffer'}.</p>
        <ol class="kl-list">${Object.entries(marks).sort((a, b) => klDist(a[1]) - klDist(b[1])).map(([nm, m]) => `<li>${ava(nm, 'ava xs')}<span>${esc(nm)}</span><b class="${klDist(m) <= KL_T.r ? 'pos' : ''}">${klDist(m) <= KL_T.r ? 'Treffer' : klDist(m) + ' daneben'}</b></li>`).join('')}</ol>`
        : `<p>Markierung bestätigen, um die anderen Tipps und die Auflösung zu sehen.</p><p class="muted small">${n} ${n === 1 ? 'hat' : 'haben'} schon markiert.</p>
        <button type="button" class="btn gold" id="klOk" ${S.klPend ? '' : 'disabled'}>Markierung bestätigen</button>`}
    </div>
    <div class="kl-pic">${klSvg(!!me, me ? null : S.klPend)}</div>
  </section>`;
}
function bindKl() {
  const svg = $('#view .kl-svg'); if (!svg || klMarks()[S.me]) return;
  svg.onclick = (e) => {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    S.klPend = { x: Math.round(p.x), y: Math.round(p.y) }; render(true);
  };
  const ok = $('#klOk'); if (ok) ok.onclick = async () => {
    if (!S.klPend) return;
    try { await S.store.put('meta', 'klit', { marks: { [S.me]: { ...S.klPend, at: Date.now() } } }, null, true); S.klit = { marks: { ...klMarks(), [S.me]: { ...S.klPend, at: Date.now() } } }; S.klPend = null; render(true); }
    catch { toast('Nicht gespeichert.', true); }
  };
}

// ---------- Titel (anonyme Abstimmung, früher Awards) ----------
const ADMIN = 'Nicolas';
const AWARDS = [['mvp', 'MVP der LAN'], ['underrated', 'Underratedster Spieler'], ['carry', 'Carried jedes Game'], ['bank', 'Ist eine Bank'], ['tilt', 'Größter Tilter'], ['shotcaller', 'Bester Shotcaller'], ['inter', 'Inter der Woche'], ['clutch', 'Clutch-König'], ['flame', 'Meister des Voice-Flames'], ['excuse', 'Beste Ausreden nach dem Game'], ['stern', 'Stern-Marke-König'], ['koch', 'Bester Koch'], ['nacht', 'Geht nie ins Bett']];
const poll = () => S.poll || {};
const awardCats = () => (Array.isArray(poll().cats) && poll().cats.length ? poll().cats : AWARDS.map(([id, t]) => ({ id, t })));
const tokKey = () => 'dk27-poll-' + S.me;
function myToken(create) {
  let t = lsGet(tokKey());
  if (!t && create) { t = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join(''); lsSet(tokKey(), t); }
  return t;
}
function viewAwards(v) {
  const p = poll(), cats = awardCats(), votes = p.votes || {}, voted = p.voted || {};
  const nVoted = Object.keys(voted).filter((n) => voted[n]).length;
  const tok = myToken(false), mine = (tok && votes[tok]) || {};
  const lockedElsewhere = voted[S.me] && !tok;
  const admin = isAdmin(), early = Date.now() < T_AW_OPEN;
  const head = `<section class="page-head"><h1>Titel</h1></section>${klBlock()}<h2 class="sec-h">Titel-Abstimmung <small class="muted">anonym · ${nVoted} von ${NAMES.length} haben abgestimmt</small></h2>${early ? `<div class="pk-lock aw-lock"><span>Abstimmen ab 29.3. um 12 Uhr · noch</span>${openCd(T_AW_OPEN)}</div>` : ''}`;
  const adminBar = admin ? `<div class="aw-admin frame"><span>${p.released ? 'Ergebnisse sind für alle sichtbar.' : 'Ergebnisse sind verborgen.'}</span>
      <button type="button" class="btn ${p.released ? 'ghost' : 'gold'} sm" id="awRel">${p.released ? 'Wieder verbergen' : 'Ergebnisse freigeben'}</button>
      <button type="button" class="btn ghost sm" id="awCats">Kategorien bearbeiten</button></div>` : '';
  if (p.released) {
    const res = cats.map((c) => {
      const cnt = {}; Object.values(votes).forEach((m) => { const n = m && m[c.id]; if (n) cnt[n] = (cnt[n] || 0) + 1; });
      const rows = Object.entries(cnt).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const max = rows.length ? rows[0][1] : 1;
      const win = rows.filter((r) => r[1] === max).map((r) => r[0]);
      return `<article class="aw-res frame">${rows.length ? `<div class="aw-win"${mainArt(win[0]) ? ` style="background-image:url('${mainArt(win[0], 'splash')}')"` : ''}><div><small>${esc(c.t)}</small><b>${win.map(esc).join(' & ')}</b><span>${max} ${max === 1 ? 'Stimme' : 'Stimmen'}</span></div></div>` : `<div class="aw-win none"><div><small>${esc(c.t)}</small><b>–</b></div></div>`}
        <ol class="bars">${rows.map(([n, k]) => `<li>${ava(n, 'ava sm')}<span class="n">${esc(n)}</span><span class="bar"><i style="width:${k / max * 100}%;--c:${colorOf(n)}"></i></span><b>${k}</b></li>`).join('')}</ol></article>`;
    }).join('');
    v.innerHTML = `${head}${adminBar}<div class="aw-grid">${res}</div>`;
  } else {
    const opts = NAMES.filter((n) => n !== S.me);
    v.innerHTML = `${head}${adminBar}
    ${lockedElsewhere ? '<p class="empty-note">Du hast schon auf einem anderen Gerät abgestimmt.</p>' : `<form id="awForm"><div class="aw-grid">${cats.map((c) => `<label class="aw frame ${mine[c.id] ? 'set' : ''}" style="${mine[c.id] ? `--c:${colorOf(mine[c.id])}` : ''}">
        <span class="aw-t">${esc(c.t)}</span>
        ${mine[c.id] ? ava(mine[c.id], 'ava') : '<span class="ava aw-q">?</span>'}
        <select data-cat="${esc(c.id)}"${early ? ' disabled' : ''}><option value="">– niemand –</option>${opts.map((n) => `<option ${mine[c.id] === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`).join('')}</div>
      <div class="aw-go">${early ? '' : `<button class="btn gold" type="submit">${voted[S.me] ? 'Stimmen aktualisieren' : 'Abstimmen'}</button>${voted[S.me] ? '<span class="muted small">Du hast abgestimmt.</span>' : ''}`}</div></form>`}`;
    const f = $('#awForm');
    if (f) {
      f.onchange = (e) => { S.awDirty = true; const sel = e.target.closest('select'); if (!sel) return; const l = sel.closest('.aw'); const n = sel.value; l.classList.toggle('set', !!n); l.style.setProperty('--c', n ? colorOf(n) : ''); l.querySelector('.ava').outerHTML = n ? ava(n, 'ava') : '<span class="ava aw-q">?</span>'; };
      f.onsubmit = async (e) => {
        e.preventDefault(); if (Date.now() < T_AW_OPEN) return toast('Abstimmen geht erst ab 29.3. um 12 Uhr.', true);
        const m = {}; f.querySelectorAll('select[data-cat]').forEach((sel) => { m[sel.dataset.cat] = sel.value; });
        if (!Object.values(m).some(Boolean)) return toast('Wähl mindestens eine Kategorie.', true);
        const t = myToken(true);
        S.awDirty = false;
        try { await S.store.put('meta', 'poll', { votes: { ...(poll().votes || {}), [t]: m }, voted: { ...(poll().voted || {}), [S.me]: true } }, null, true); toast('Abgestimmt. Danke!'); }
        catch { toast('Nicht gespeichert.', true); }
      };
    }
  }
  if (admin) {
    $('#awRel').onclick = async () => { try { await S.store.put('meta', 'poll', { released: !p.released }, null, true); } catch { toast('Nicht gespeichert.', true); } };
    $('#awCats').onclick = awardCatsDlg;
  }
  v.onclick = null;
  bindKl();
}
function awardCatsDlg() {
  let cats = awardCats().map((c) => ({ ...c }));
  const draw = () => {
    openDlg(`<form class="dlg-form" id="acForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
      <h2>Award-Kategorien</h2>
      <ul class="alts">${cats.map((c, i) => `<li><span>${esc(c.t)}</span><button type="button" class="ico" data-rm="${i}" aria-label="Entfernen">${ICON.x}</button></li>`).join('')}</ul>
      <div class="row-add"><input id="acNew" maxlength="50" placeholder="Neue Kategorie" autocomplete="off"><button type="button" class="btn ghost" id="acAdd">${ICON.plus} Dazu</button></div>
      <div class="dlg-actions"><button type="button" class="link" id="acReset">Standard wiederherstellen</button><span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
    $('#dlgBody [data-close]').onclick = closeDlg;
    $('#dlgBody .alts').onclick = (e) => { const b = e.target.closest('[data-rm]'); if (b) { cats.splice(+b.dataset.rm, 1); draw(); } };
    $('#acAdd').onclick = () => { const t = $('#acNew').value.trim(); if (!t) return; cats.push({ id: 'c' + Date.now().toString(36), t }); draw(); $('#acNew').focus(); };
    $('#acReset').onclick = () => { cats = AWARDS.map(([id, t]) => ({ id, t })); draw(); };
    $('#acForm').onsubmit = async (e) => { e.preventDefault(); try { await S.store.put('meta', 'poll', { cats }, null, true); closeDlg(); toast('Gespeichert.'); } catch { toast('Nicht gespeichert.', true); } };
  };
  draw();
}

// ---------- Pick'em (Tipps auf die LAN-Woche, Auswertung aus Riot-Daten, nur Hauptaccounts, nur Ranked) ----------
const PICKS = [
  ['kills', 'Meiste Kills', (x) => x.k], ['deaths', 'Meiste Tode', (x) => x.d], ['assists', 'Meiste Assists', (x) => x.a],
  ['lp', 'Meiste LP gewonnen', (x) => x.lp], ['lpmin', 'Wenigste LP gewonnen', (x) => x.lp, 'min'], ['games', 'Meiste Games', (x) => x.g],
  ['minutes', 'Meiste Minuten im Spiel', (x) => Math.round(x.min)], ['wins', 'Meiste Siege', (x) => x.w], ['losses', 'Meiste Niederlagen', (x) => x.g - x.w],
  ['winrate', 'Beste Winrate', (x) => Math.round(x.w / x.g * 100), 'max', 5], ['kda', 'Beste KDA', (x) => +((x.k + x.a) / Math.max(1, x.d)).toFixed(2), 'max', 5],
  ['pool', 'Meiste verschiedene Champions', (x) => x.pool], ['poolmin', 'Wenigste verschiedene Champions', (x) => x.pool, 'min'],
  ['penta', 'Meiste Pentakills', (x) => x.penta], ['quadra', 'Meiste Quadrakills', (x) => x.quadra]];
const PICK_UNIT = { lp: ' LP', lpmin: ' LP', minutes: ' Min', winrate: ' %', kda: '' };
// Auflösung: 04.04.2027 18 Uhr (MESZ); gezählt werden Ranked-Spiele, die zwischen Anreise und Auflösung beginnen
const T_PK_END = Date.UTC(2027, 3, 4, 16, 0);
const PK_Q = { solo: { id: 420, t: 'Solo/Duo', f: 'picks', g: 'gainSolo', h: 's', b: 'solo' }, flex: { id: 440, t: 'Flex', f: 'picksF', g: 'gainFlex', h: 'f', b: 'flex' } };
const pk = () => S.pickem || {};
const pkQ = () => PK_Q[S.pkQ] || PK_Q.solo;
const pkResolved = () => Date.now() >= T_PK_END;
// LP-Gewinn in der Queue: bis zur Auflösung live, danach eingefroren auf den letzten Stand vor 18 Uhr
function pkLp(id, Q) {
  const st = S.stats || {}, a = (st.accounts || {})[id] || {};
  if (!pkResolved()) return a[Q.g] || 0;
  const b = ((st.base || {})[id] || {})[Q.b], h = ((st.hist || {})[id] || []).filter((p) => p.t <= T_PK_END && p[Q.h] != null);
  return b != null && h.length ? h[h.length - 1][Q.h] - b : 0;
}
function lanTotals(Q) {
  const st = S.stats; if (!st || st.phase !== 'lan') return null;
  const out = {};
  NAMES.forEach((n) => {
    const id = riotOf(n); if (!id) return;
    const ms = Object.values((st.matches || {})[id] || {}).filter((m) => m[6] >= T_ARRIVE && m[6] < T_PK_END && m[5] === Q.id);
    out[n] = ms.reduce((t, m) => ({ ...t, g: t.g + 1, w: t.w + m[1], k: t.k + m[2], d: t.d + m[3], a: t.a + m[4], min: t.min + (m[7] || 0) / 60,
      quadra: t.quadra + (m[15] != null ? m[15] : m[13] === 4 ? 1 : 0), penta: t.penta + (m[16] != null ? m[16] : m[13] >= 5 ? 1 : 0) }),
    { g: 0, w: 0, k: 0, d: 0, a: 0, min: 0, quadra: 0, penta: 0, lp: pkLp(id, Q), pool: new Set(ms.map((m) => m[0])).size });
  });
  return out;
}
// Platz 1–3 je Kategorie (Gleichstand = gleicher Platz); Punkt gibt es für Platz 1
function pickLeaders(tot) {
  const res = {};
  PICKS.forEach(([id, , f, dir = 'max', minG = 1]) => {
    const vals = Object.entries(tot || {}).filter(([, x]) => x.g >= minG).map(([n, x]) => [n, f(x)]).filter(([, v]) => dir === 'min' || v > 0).sort((a, b) => (dir === 'min' ? a[1] - b[1] : b[1] - a[1]));
    const top = vals.map(([n, v]) => ({ n, v, r: 1 + vals.filter((o) => (dir === 'min' ? o[1] < v : o[1] > v)).length })).filter((x) => x.r <= 3);
    res[id] = vals.length ? { names: top.filter((x) => x.r === 1).map((x) => x.n), val: vals[0][1], top } : null;
  });
  return res;
}
const fmtPick = (id, v) => (id === 'lp' || id === 'lpmin' ? sign(v) : v) + (PICK_UNIT[id] || '');
function viewPicks(v) {
  const Q = pkQ(), locked = Date.now() >= T_ARRIVE, early = Date.now() < T_PK_OPEN, done = pkResolved(), picks = pk()[Q.f] || {}, mine = picks[S.me] || {};
  const tippers = NAMES.filter((n) => picks[n] && Object.values(picks[n]).some(Boolean));
  const tot = lanTotals(Q), hasData = !!tot, lead = pickLeaders(tot);
  const pts = (n) => PICKS.filter(([id]) => lead[id] && picks[n] && lead[id].names.includes(picks[n][id])).length;
  const seg = `<div class="seg pk-q">${Object.entries(PK_Q).map(([k, x]) => `<button type="button" data-pq="${k}" class="${Q === x ? 'on' : ''}">${x.t}</button>`).join('')}</div>`;
  const status = done ? `Aufgelöst am 4.4. um 18 Uhr` : locked ? `Tipps geschlossen · Auflösung am 4.4. um 18 Uhr${S.stats && S.stats.updatedAt ? ' · Stand ' + ago(S.stats.updatedAt) : ''}` : early ? 'Tippen ab 7.3. um 18 Uhr' : `${tippers.length} von ${NAMES.length} haben für ${Q.t} getippt`;
  const head = `<section class="page-head"><h1>Pick'em</h1><p class="muted small">${status}</p>
    ${locked ? '' : early ? `<div class="pk-lock"><span>Freischaltung in</span>${openCd(T_PK_OPEN)}</div>` : `<div class="pk-lock"><span>Tipps schließen bei der Anreise</span>${countdown()}</div>`}</section>${seg}`;
  const board = locked && tippers.length ? `<section class="pk-board frame"><h2>Tipp-Rangliste ${Q.t}${done ? '' : ' <small class="muted">vorläufig</small>'}</h2><ol>${tippers.map((n) => [n, pts(n)]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([n, p], i) => `<li style="--c:${colorOf(n)}"><span class="pl">${i + 1}</span>${ava(n, 'ava sm')}<b>${esc(n)}</b><span class="pk-pts">${p}<small> / ${PICKS.length}</small></span></li>`).join('')}</ol></section>` : '';
  const podium = (id, L) => `<div class="pk-pod"><span class="pk-pod-t">${done ? 'Endstand' : 'Zwischenstand'}</span>${L ? L.top.slice(0, 5).map((x) => `<div class="pk-row r${x.r}"><span class="pk-rk">${x.r}</span>${ava(x.n, 'ava xs')}<b>${esc(x.n)}</b><small>${fmtPick(id, x.v)}</small></div>`).join('') + (L.top.length > 5 ? `<span class="muted small">+${L.top.length - 5} weitere gleichauf</span>` : '') : '<span class="muted small">noch offen</span>'}</div>`;
  const card = ([id, t]) => {
    const L = lead[id], my = mine[id];
    const who = locked ? NAMES.filter((n) => picks[n] && picks[n][id]) : [];
    const groups = {}; who.forEach((n) => { (groups[picks[n][id]] = groups[picks[n][id]] || []).push(n); });
    return `<article class="pk frame ${my ? 'set' : ''}" style="${my ? `--c:${colorOf(my)}` : ''}">
      <span class="pk-t">${esc(t)}</span>
      ${hasData ? podium(id, L) : ''}
      ${locked ? `<div class="pk-who">${Object.entries(groups).sort((a, b) => b[1].length - a[1].length).map(([p, ns]) => `<span class="pk-g ${L && L.names.includes(p) ? 'hit' : ''}" title="${ns.map(esc).join(', ')} → ${esc(p)}">${ava(p, 'ava xs')}${esc(p)} <small>${ns.length}×</small></span>`).join('') || '<span class="muted small">keine Tipps</span>'}</div>${my ? `<p class="pk-my">Dein Tipp: <b>${esc(my)}</b>${L && L.names.includes(my) ? ' ✓' : ''}</p>` : ''}`
        : `<select data-pk="${id}"${early ? ' disabled' : ''}><option value="">– kein Tipp –</option>${NAMES.map((n) => `<option ${my === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`}
    </article>`;
  };
  v.innerHTML = `${head}${board}${locked ? `<div class="pk-grid">${PICKS.map(card).join('')}</div>` : `<form id="pkForm"><div class="pk-grid">${PICKS.map(card).join('')}</div>
    <div class="aw-go">${early ? '' : `<button class="btn gold" type="submit">${picks[S.me] ? `${Q.t}-Tipps aktualisieren` : `${Q.t}-Tipps abgeben`}</button>`}${tippers.length ? `<span class="pk-tip">${tippers.map((n) => ava(n, 'ava xs')).join('')}</span>` : ''}</div></form>`}`;
  $('#view .pk-q').onclick = (e) => {
    const b = e.target.closest('[data-pq]'); if (!b || b.dataset.pq === (S.pkQ || 'solo')) return;
    if (S.pkDirty) return toast(`Erst die ${Q.t}-Tipps speichern.`, true);
    S.pkQ = b.dataset.pq; render(true);
  };
  const f = $('#pkForm');
  if (f) {
    f.onchange = (e) => { S.pkDirty = true; const sel = e.target.closest('select'); if (!sel) return; const c = sel.closest('.pk'); c.classList.toggle('set', !!sel.value); c.style.setProperty('--c', sel.value ? colorOf(sel.value) : ''); };
    f.onsubmit = async (e) => {
      e.preventDefault(); if (Date.now() >= T_ARRIVE) return toast('Tipps sind geschlossen.', true);
      if (Date.now() < T_PK_OPEN) return toast('Tippen geht erst ab 7.3. um 18 Uhr.', true);
      const m = {}; f.querySelectorAll('select[data-pk]').forEach((sel) => { m[sel.dataset.pk] = sel.value; });
      S.pkDirty = false;
      try { await S.store.put('meta', 'pickem', { [Q.f]: { [S.me]: m } }, null, true); toast(`${Q.t}-Tipps gespeichert.`); } catch { toast('Nicht gespeichert.', true); }
    };
  }
  v.onclick = null;
}

// ---------- Stern-Marke ----------
// ---------- Strike-Zähler ----------
// meta/strikes = { inc: { id: { who, text, by, at, s: { Name: true } } } }; jeder (außer der Person selbst) gibt höchstens einen Strike pro Vorfall
const strikeIncs = () => Object.entries((S.strikes && S.strikes.inc) || {}).map(([id, x]) => ({ id, ...x })).filter((x) => x && x.who && !x.gone).sort((a, b) => b.at - a.at);
const strikeCnt = (x) => Object.entries(x.s || {}).filter(([n, v]) => v && n !== x.who).length;
function strikeTotals() { const t = {}; for (const x of strikeIncs()) t[x.who] = (t[x.who] || 0) + strikeCnt(x); return t; }
function strikeHeader() { const el = $('#sternTotal'); if (el) el.textContent = Object.values(strikeTotals()).reduce((a, b) => a + b, 0); }
function sternDlg() {
  const tot = strikeTotals(), max = Math.max(1, ...Object.values(tot)), all = Object.values(tot).reduce((a, b) => a + b, 0);
  const rows = NAMES.map((n) => [n, tot[n] || 0]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const lim = NAMES.length - 1, incs = strikeIncs().slice(0, 40);
  openDlg(`<div class="dlg-stern dlg-strike">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="strike-top"><span class="strike-ico">${ICON.strike}</span><div><h2>Strike-Zähler</h2><p class="big">${all} <small>${all === 1 ? 'Strike' : 'Strikes'} insgesamt</small></p></div></div>
    ${S.guest ? '' : `<form class="strike-new" id="skForm"><select id="skWho" required aria-label="Wer bekommt den Strike?"><option value="">Wer?</option>${NAMES.filter((n) => n !== S.me).map((n) => `<option>${esc(n)}</option>`).join('')}</select>
      <input id="skText" maxlength="120" placeholder="Was ist passiert? (optional)" autocomplete="off"><button class="btn gold" type="submit">${ICON.strike} Strike</button></form>`}
    ${incs.length ? `<h3>Vorfälle</h3><ul class="incs">${incs.map((x) => { const c = strikeCnt(x), mine = x.s && x.s[S.me]; return `<li>
      <div class="inc-h">${ava(x.who, 'ava sm')}<div><b>${esc(x.who)}</b>${x.text ? ` <span>${esc(x.text)}</span>` : ''}<small class="muted">${esc(x.by)} · ${ago(x.at)}</small></div>
        <span class="inc-c" title="${c} von ${lim} möglichen Strikes">${c}<small>/${lim}</small></span></div>
      ${S.guest || x.who === S.me ? '' : `<div class="inc-a"><button type="button" class="btn sm ${mine ? 'gold' : 'ghost'}" data-sk="${esc(x.id)}" aria-pressed="${!!mine}">${mine ? '✓ Strike gegeben' : '+1 Strike'}</button>${x.by === S.me ? `<button type="button" class="link sm" data-skdel="${esc(x.id)}">Löschen</button>` : ''}</div>`}
    </li>`; }).join('')}</ul>` : ''}
    ${rows.some((r) => r[1]) ? `<h3>Rangliste</h3><ol class="bars">${rows.filter((r) => r[1]).map(([n, c]) => `<li>${ava(n, 'ava sm')}<span class="n">${esc(n)}</span><span class="bar"><i style="width:${c / max * 100}%;--c:${colorOf(n)}"></i></span><b>${c}</b></li>`).join('')}</ol>` : '<p class="muted">Noch keine Strikes.</p>'}
  </div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  const save = (id, data) => S.store.put('meta', 'strikes', { inc: { [id]: data } }, null, true);
  if ($('#skForm')) $('#skForm').onsubmit = async (e) => {
    e.preventDefault(); const who = $('#skWho').value; if (!who) return;
    try { await save('k' + Date.now().toString(36), { who, text: $('#skText').value.trim(), by: S.me, at: Date.now(), s: { [S.me]: true } }); toast('Strike für ' + who + '!'); setTimeout(sternDlg, 150); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#dlgBody').onclick = async (e) => {
    const b = e.target.closest('[data-sk]');
    if (b) { const x = strikeIncs().find((y) => y.id === b.dataset.sk); if (!x || x.who === S.me) return;
      try { await save(x.id, { s: { [S.me]: x.s && x.s[S.me] ? null : true } }); setTimeout(sternDlg, 150); } catch { toast('Nicht gespeichert.', true); } return; }
    const d = e.target.closest('[data-skdel]');
    if (d) { try { await save(d.dataset.skdel, { gone: true }); setTimeout(sternDlg, 150); } catch { toast('Nicht gespeichert.', true); } }
  };
}

// ---------- Profil ----------
// ---------- Eigenes Passwort pro Person (PBKDF2, Hash liegt in fun.pw) ----------
const pwOf = (n) => (S.fun && S.fun.pw && S.fun.pw[n] && S.fun.pw[n].h ? S.fun.pw[n] : null);
const hex = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
async function pwHash(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 150000 }, k, 256));
}
function saveAuth() { const p = pwOf(S.me); lsSet('dk27-auth', { key: S.key, name: S.me, pwv: p ? p.h.slice(0, 16) : '' }); }
function pwLoginDlg(n) {
  openDlg(`<form class="dlg-form" id="plForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="prof-top">${ava(n, 'ava lg')}<div><h2>${esc(n)}</h2><p class="muted">Dein Passwort</p></div></div>
    <input class="vh" type="text" name="username" autocomplete="username" value="${esc(n)}" tabindex="-1" aria-hidden="true">
    <input id="plPw" name="password" type="password" autocomplete="current-password" required aria-label="Passwort">
    <label class="pw-show"><input type="checkbox" data-pwshow> Passwort anzeigen</label>
    <p class="err" id="plErr" role="alert"></p>
    <div class="dlg-actions"><span class="muted small">Vergessen? Nicolas kann es zurücksetzen.</span><span class="sp"></span><button class="btn gold" type="submit">Anmelden</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  setTimeout(() => $('#plPw') && $('#plPw').focus(), 50);
  $('#plForm').onsubmit = async (e) => {
    e.preventDefault();
    const p = pwOf(n); if (!p) return pwFirstDlg(n);
    const tv = $('#plPw').value; if ((await pwHash(tv, p.s)) !== p.h && (tv.trim() === tv || (await pwHash(tv.trim(), p.s)) !== p.h)) { $('#plErr').textContent = 'Falsches Passwort.'; $('#plPw').select(); return; }
    closeDlg(); S.me = n; saveAuth(); start(true);
  };
}
// Erstes Anmelden mit einem Namen ohne Passwort: erst Passwort festlegen, dann geht es los
function pwFirstDlg(n) { S.me = n; pwSetDlg(true, () => start(true)); }
function pwSetDlg(force, done) {
  if (force !== true) force = false;
  const cur = force ? null : pwOf(S.me);
  openDlg(`<form class="dlg-form" id="psForm">${force ? '' : `<button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>`}
    ${force ? `<div class="prof-top">${ava(S.me, 'ava lg')}<div><h2>Hallo ${esc(S.me)}!</h2><p class="muted">Lege dein eigenes Passwort fest. Damit meldest du dich ab jetzt an.</p></div></div>` : `<h2>${cur ? 'Passwort ändern' : 'Eigenes Passwort festlegen'}</h2>`}
    <input class="vh" type="text" name="username" autocomplete="username" value="${esc(S.me)}" tabindex="-1" aria-hidden="true">
    ${cur ? '<label for="psOld">Aktuelles Passwort</label><input id="psOld" type="password" autocomplete="current-password" required>' : ''}
    <label for="psNew">${force ? 'Dein Passwort' : 'Neues Passwort'}</label><input id="psNew" name="new-password" type="password" autocomplete="new-password" minlength="4" required>
    <label for="psNew2">Wiederholen</label><input id="psNew2" type="password" autocomplete="new-password" minlength="4" required>
    <label class="pw-show"><input type="checkbox" data-pwshow> Passwort anzeigen</label>
    <p class="err" id="psErr" role="alert"></p>
    <div class="dlg-actions">${force && !S.app ? '<button type="button" class="btn ghost" id="psBack">Zurück</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`, '', force);
  if ($('#dlgBody [data-close]')) $('#dlgBody [data-close]').onclick = closeDlg;
  if ($('#psBack')) $('#psBack').onclick = () => { S.me = null; closeDlg(); };
  const write = async (val) => { const all = { ...((S.fun && S.fun.pw) || {}), [S.me]: val }; const prev = lsGet('dk27-auth'); lsSet('dk27-auth', { key: S.key, name: S.me, pwv: val ? val.h.slice(0, 16) : '' }); try { await S.store.setFun({ pw: { [S.me]: val } }); } catch (e) { lsSet('dk27-auth', prev); throw e; } S.fun.pw = all; };
  const checkOld = async () => !cur || (await pwHash($('#psOld').value, cur.s)) === cur.h;
  $('#psForm').onsubmit = async (e) => {
    e.preventDefault();
    const a = $('#psNew').value, b = $('#psNew2').value;
    if (a.length < 4) { $('#psErr').textContent = 'Mindestens 4 Zeichen.'; return; }
    if (a !== b) { $('#psErr').textContent = 'Die beiden Passwörter sind verschieden.'; return; }
    if (!(await checkOld())) { $('#psErr').textContent = 'Aktuelles Passwort stimmt nicht.'; return; }
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    try { await write({ s: salt, h: await pwHash(a, salt) }); closeDlg(); toast('Passwort gespeichert.'); if (done) done(); else if (force) showIntro(S.me); } catch { toast('Nicht gespeichert.', true); }
  };
}
// Wurde das Passwort woanders gesetzt oder geändert, muss sich dieses Gerät neu anmelden
function pwGuard() {
  if (S.guest) return;
  const p = pwOf(S.me), a = lsGet('dk27-auth') || {};
  if (!p && S.fun && S.fun.riot && !(dlg().open && $('#psForm'))) { pwSetDlg(true); return; }
  if (p && a.pwv !== p.h.slice(0, 16)) { lsSet('dk27-auth', { key: S.key, name: null }); location.hash = ''; location.reload(); }
}

function profileDlg() {
  const cur = mainOf(S.me);
  openDlg(`<div class="dlg-prof">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="prof-top">${ava(S.me, 'ava lg')}<div><h2>${esc(S.me)}</h2>${cur ? `<p class="muted">${esc(champName(cur))}</p>` : ''}</div></div>
    ${S.me===ADMIN&&!S.guest?`<button type="button" class="btn gold" id="profileSwitch">${S.normalView?'Zum Admin-Modus wechseln':'Zur Spieleransicht wechseln'}</button>`:''}
    <h3>Wähle deinen Main</h3>
    <input id="chSearch" type="search" placeholder="Champion suchen …" autocomplete="off" aria-label="Champion suchen">
    <div class="champs">${(CH_LIST || PROFILE_POOL.map((id) => ({ id, name: champName(id) }))).map((c) => `<button type="button" class="champ ${c.id === cur ? 'on' : ''}" data-c="${esc(c.id)}" data-q="${esc(c.name.toLowerCase())}" title="${esc(c.name)}"><img src="${DD}loading/${encodeURIComponent(c.id)}_0.jpg" alt="" loading="lazy"><i>${esc(c.name)}</i></button>`).join('')}</div>
    <div class="dlg-actions"><button type="button" class="btn ghost" id="ppEdit">Spielerprofil</button>${isAdmin() ? '<a class="btn ghost" href="#admin" id="admLink">Admin</a>' : ''}<button type="button" class="btn ghost" id="pwSet">${ICON.lock} ${pwOf(S.me) ? 'Passwort ändern' : 'Passwort festlegen'}</button><span class="sp"></span><button type="button" class="btn ghost" id="logout">Abmelden / Name wechseln</button></div>
  </div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#dlgBody .champs').onclick = async (e) => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    try { await S.store.setMain(S.me, b.dataset.c); S.fun.mains = { ...(S.fun.mains || {}), [S.me]: b.dataset.c }; header(); profileDlg(); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#chSearch').oninput = (e) => { const q = e.target.value.trim().toLowerCase(); $('#dlgBody .champs').querySelectorAll('.champ').forEach((b) => (b.hidden = !!q && !b.dataset.q.includes(q))); };
  if($('#profileSwitch'))$('#profileSwitch').onclick=switchView
  $('#pwSet').onclick = pwSetDlg;
  $('#ppEdit').onclick = () => playerProfileDlg(S.me);
  if ($('#admLink')) $('#admLink').onclick = closeDlg;
  if (!CH_LIST) loadChamps().then(() => { if (dlg().open && $('#chSearch') && !$('#chSearch').value) profileDlg(); });
  $('#logout').onclick = () => { lsSet('dk27-auth', { key: S.key, name: null }); location.hash = ''; location.reload(); };
}


// ---------- Alle Champions (Data Dragon) ----------
let CH_LIST = null, CH_NAMES = null, DD_VER = '15.1.1';
async function loadChamps() {
  if (CH_LIST) return CH_LIST;
  try {
    const cached = lsGet('dk27-champs');
    if (cached && cached.t > Date.now() - 7 * 864e5) { DD_VER = cached.v; CH_LIST = cached.l; }
    else {
      DD_VER = (await (await fetch('https://ddragon.leagueoflegends.com/api/versions.json')).json())[0];
      const j = await (await fetch(`https://ddragon.leagueoflegends.com/cdn/${DD_VER}/data/de_DE/champion.json`)).json();
      CH_LIST = Object.values(j.data).map((c) => ({ id: c.id, name: c.name })).sort((a, b) => a.name.localeCompare(b.name, 'de'));
      lsSet('dk27-champs', { t: Date.now(), v: DD_VER, l: CH_LIST });
    }
  } catch { CH_LIST = PROFILE_POOL.map((id) => ({ id, name: CHAMP_LABEL[id] || id })); }
  CH_NAMES = Object.fromEntries(CH_LIST.map((c) => [c.id, c.name]));
  return CH_LIST;
}
const champIcon = (id, cls = 'ci') => `<span class="${cls}" title="${esc(champName(id))}" style="background-image:url('https://ddragon.leagueoflegends.com/cdn/${DD_VER}/img/champion/${encodeURIComponent(id)}.png')"></span>`;

// ---------- Personen ----------
function addPersonDlg(done) {
  openDlg(`<form class="dlg-form" id="pForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Neue Person</h2>
    <label for="pName">Name</label><input id="pName" maxlength="20" required autocomplete="off">
    <p class="err" id="pErr" role="alert"></p>
    <div class="dlg-actions"><button class="btn gold" type="submit">${ICON.plus} Hinzufügen</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  setTimeout(() => $('#pName').focus(), 30);
  $('#pForm').onsubmit = async (e) => {
    e.preventDefault();
    const n = $('#pName').value.trim().replace(/\s+/g, ' ');
    if (!n) return;
    if (NAMES.some((x) => x.toLowerCase() === n.toLowerCase())) { $('#pErr').textContent = 'Den Namen gibt es schon.'; return; }
    try { await S.store.person(n, S.me || n, true); S.fun.people = [...new Set([...(S.fun.people || []), n])]; syncNames(); closeDlg(); toast(n + ' ist dabei.'); done && done(n); }
    catch { $('#pErr').textContent = 'Konnte nicht speichern.'; }
  };
}


// ---------- Mitfahrer-Vorschläge ----------
// Teilnahme und anonyme Stimmzettel bleiben getrennt. Nur lokale Schlüssel lesen.
const props = () => Object.entries((S.votes && S.votes.props) || {}).map(([id, p]) => ({ id, ...p })).filter((p) => p && p.name && p.state !== 'gone');
const ballotKey=()=> 'dk27-pv2-'+idOf(S.me)
const myBallot = id => (lsGet(ballotKey())||{})[id];
const voteLabels = {y:'Ja', n:'Nein', a:'Enthaltung'};
const isVote = value => ['y','n','a'].includes(value);
function tally(p) {
  const c = { y: 0, n: 0, a: 0 };
  for (const v of Object.values(p.ballots || {})) if (isVote(v)) c[v]++;
  return c;
}
function ballotAccess(p, me, scoped, legacy) {
  if (!p.voted?.[me]) return {kind:'new'};
  const active = token => typeof token === 'string' && /^[a-f0-9]{24}$/.test(token) && isVote(p.ballots?.[token]);
  if (active(scoped)) return {kind:'own', token:scoped};
  const votes = Object.keys(p.ballots || {}).filter(k => isVote(p.ballots[k]));
  const participants = Object.values(p.voted).filter(Boolean).length;
  // Shared browsers in older versions could have reused one key for two people.
  if (votes.length !== participants) return {kind:'missing'};
  if (active(legacy)) return {kind:'legacy', token:legacy};
  if (participants === 1 && active(votes[0])) return {kind:'sole', token:votes[0]};
  return {kind:'missing'};
}
const accessFor = p => ballotAccess(p, S.me, myBallot(p.id), lsGet('dk27-pv')?.[p.id]);
function ballotPatch(x, id, me, access, token, previous, action, doc) {
  if (!x || x.state === 'gone' || propState(x,id,doc) !== 'open' || x.name === me) return null;
  const undo = action === 'undo';
  if (!/^[a-f0-9]{24}$/.test(token) || (!undo && !isVote(action))) return null;
  const current = ballotAccess(x, me, myBallot(id), lsGet('dk27-pv')?.[id]);
  if (access.kind !== current.kind || current.kind === 'missing') return null;
  if (current.kind === 'new') {
    if (undo || myBallot(id) !== token || x.ballots?.[token] != null) return null;
  } else if (current.token !== token || x.ballots[token] !== previous || (!undo && current.kind !== 'own')) return null;
  return {props:{[id]:{voted:{[me]:!undo},ballots:{[token]:undo?null:action}}}};
}
// Abgeschlossene Sonntagsrunde. Nur die drei ältesten noch vorhandenen
// Vorschläge von Nicolas zum Stichtag, auch wenn noch Stimmen fehlen.
const RIDE_BATCH_END = Date.parse('2026-12-20T18:00:00+01:00');
function rideClosed(id, doc = S.votes) {
  return Object.entries(doc?.props || {})
    .filter(([,p]) => p?.name && p.by === ADMIN && p.state !== 'gone' && p.at > 0 && p.at <= RIDE_BATCH_END)
    .sort(([a,x],[b,y]) => x.at - y.at || a.localeCompare(b))
    .slice(0,3).some(([key]) => key === id);
}
const RIDE_DURATION = 14 * 86400e3;
const MEWES_END = Date.parse('2027-01-03T18:00:00+01:00');
const RIDE_ROLLOUT = Date.parse('2026-12-21T00:00:00+01:00');
function rideDeadline(p) {
  if (Number.isFinite(p.deadline) && p.deadline > 0) return p.deadline;
  // Offener Vorschlag aus der ersten Woche. Ältere Stimmen bleiben unverändert.
  if (p.by === 'Mewes' && p.at > 0 && p.at < RIDE_ROLLOUT) return MEWES_END;
  // Auch Vorschläge aus einem noch offenen Tab der alten Version begrenzen.
  return p.at >= RIDE_ROLLOUT ? Number(p.at) + RIDE_DURATION : 0;
}
function propState(p, id = p.id, doc = S.votes) {
  if (rideClosed(id, doc)) return tally(p).n ? 'no' : 'yes';
  const voted = p.voted || {}, missing = NAMES.filter((n) => !voted[n] && n !== p.name);
  if (p.added || NAMES.includes(p.name)) return 'yes';
  const deadline = rideDeadline(p);
  if (missing.length && (!deadline || Date.now() < deadline)) return 'open';
  const c = tally(p);
  return !c.n && c.y ? 'yes' : 'no';
}
let propBusy = false;
async function propAuto() {
  if (S.guest || propBusy) return;
  for (const p of props()) if (!p.added && !rideClosed(p.id) && propState(p) === 'yes') {
    propBusy = true;
    try {
      if (!NAMES.includes(p.name)) { await S.store.person(p.name, 'Abstimmung', true); S.fun.people = [...new Set([...(S.fun.people || []), p.name])]; syncNames(); }
      await S.store.put('meta', 'votes', { props: { [p.id]: { added: true } } }, null, true);
    } catch {} finally { propBusy = false; }
  }
}
let rideDue = Infinity;
function propDot() {
  const open = S.guest ? [] : props().filter(p => propState(p) === 'open');
  rideDue = Math.min(Infinity, ...open.map(rideDeadline).filter(Boolean));
  const n = open.filter(p => !p.voted?.[S.me] && p.name !== S.me).length;
  const a = $('#nav a[href="#mitfahrer"]'); if (a) a.dataset.cnt = n || '';
}
function viewProps(v) {
  const admin = isAdmin();
  const list = props().sort((a, b) => b.at - a.at), open = list.filter((p) => propState(p) === 'open'), done = list.filter((p) => propState(p) !== 'open');
  const card = (p) => {
    const st = propState(p), access = st === 'open' ? accessFor(p) : {}, cnt = admin ? tally(p) : null;
    const mine = access.kind === 'own' ? p.ballots[access.token] : null;
    const voters = admin && st === 'open' ? NAMES.filter(n => n !== p.name) : [];
    const total = voters.length, count = voters.filter(n => p.voted?.[n]).length;
    const deadline = st === 'open' && rideDeadline(p);
    const canVote = ['new','own'].includes(access.kind);
    return `<article class="frame prop ${st}" data-prop="${esc(p.id)}">
      <div class="prop-h">${ava(p.name, 'ava')}<div><h2>${esc(p.name)}</h2>${st === 'open' ? `<p class="muted small">Von ${esc(p.by)} · ${ago(p.at)}</p>` : ''}</div>
        <span class="prop-st">${st === 'yes' ? '<span aria-hidden="true">✓</span> Kommt mit' : st === 'no' ? '<span aria-hidden="true">✕</span> Kommt nicht mit' : admin ? `${count} von ${total} abgestimmt` : 'Offen'}</span></div>
      ${p.note ? `<p class="prop-note">${esc(p.note)}</p>` : ''}
      ${deadline ? `<div class="ride-clock"><span>Bis <time datetime="${new Date(deadline).toISOString()}">${fmtDT(deadline)}</time></span>${openCd(deadline)}</div>` : ''}
      ${admin && st === 'open' ? `<progress class="vote-progress" aria-label="Beteiligung" max="${total}" value="${count}"></progress>` : ''}
      ${st === 'open' ? `
      ${canVote ? `<div class="prop-vote" role="group" aria-label="Deine anonyme Stimme">${Object.entries(voteLabels).map(([k,label]) => `<button type="button" class="pv pv-${k} ${mine === k ? 'on' : ''}" data-pv="${k}" data-id="${esc(p.id)}" aria-pressed="${mine === k}">${mine===k?'✓ ':''}${label}</button>`).join('')}</div>` : ''}
      ${access.kind==='missing' ? '<p class="vote-info">Deine Stimme zählt. Ändern kannst du sie nur im ursprünglichen Browser und Profil mit gespeichertem Schlüssel.</p>' :
        access.kind!=='new' ? `<div class="vote-info"><span>${mine?'Deine Stimme · <strong>'+voteLabels[mine]+'</strong>':'Deine Stimme zählt.'}</span>
        <button type="button" class="vote-undo" data-pv="undo" data-id="${esc(p.id)}">Stimme zurücknehmen</button></div>` : ''}` : ''}
      ${admin ? `<div class="prop-tally" role="group" aria-label="Stimmen im Admin-Modus"><span class="t-y">${cnt.y} Ja</span><span class="t-n">${cnt.n} Nein</span><span class="t-a">${cnt.a} ${cnt.a === 1 ? 'Enthaltung' : 'Enthaltungen'}</span></div>` : ''}

      ${st === 'open' && p.by === S.me ? `<button type="button" class="link sm" data-pdel="${esc(p.id)}">Vorschlag zurückziehen</button>` : ''}
    </article>`;
  };
  v.innerHTML = `<section class="page-head"><h1>Mitfahrer</h1>
    <div class="st-tools"><button type="button" class="btn gold" id="pNew">${ICON.plus} Person vorschlagen</button></div></section>
    ${open.length ? `<p class="muted small prop-rule">Du kannst deine Stimme bis zum Fristende oder zur letzten Stimme ändern oder zurücknehmen. Ein Ja genügt, jedes Nein zählt als Veto.</p>
    <div class="props">${open.map(card).join('')}</div>` : ''}
    ${done.length ? `<h2 class="sec-h">Entschieden</h2><div class="props">${done.map(card).join('')}</div>` : ''}
    ${list.length ? '' : '<p class="muted">Noch keine Vorschläge.</p>'}`;
  $('#pNew').onclick = propDlg;
  v.onclick = async (e) => {
    const b = e.target.closest('[data-pv]');
    if (b) {
      const p = props().find((x) => x.id === b.dataset.id); if (!p || propState(p) !== 'open') return;
      const me = S.me, access = accessFor(p);
      if (S.guest || !NAMES.includes(me) || access.kind === 'missing') return;
      const previous = p.ballots?.[access.token];
      const action = b.dataset.pv === previous && access.kind === 'own' ? 'undo' : b.dataset.pv;
      const undo = action === 'undo';
      const save = async () => {
        if (S.me !== me || S.guest || b.disabled) return;
        if (undo) closeDlg();
        let token = access.token;
        if (access.kind === 'new') {
          token = myBallot(p.id);
          if (!token || p.ballots?.[token] != null) {
            token = hex(crypto.getRandomValues(new Uint8Array(12)));
            lsSet(ballotKey(), {...lsGet(ballotKey()), [p.id]:token});
            if (myBallot(p.id) !== token) return toast('Browser-Speicher nicht verfügbar.',true);
          }
        }
        b.disabled = true;
        try {
          const ok = await S.store.tx('meta','votes',doc =>
            S.me === me && !S.guest ? ballotPatch(doc?.props?.[p.id],p.id,me,access,token,previous,action,doc) : null);
          if (ok && access.kind === 'legacy') {
            const old = lsGet('dk27-pv');
            if (old?.[p.id] === token) { delete old[p.id]; lsSet('dk27-pv',old); }
          }
          toast(ok ? (undo?'Stimme zurückgenommen.':'Stimme gespeichert.') : 'Abstimmung geändert. Bitte erneut prüfen.', !ok);
        } catch { toast('Nicht gespeichert. Bitte erneut versuchen.',true); }
        finally { b.disabled = false; if (route()==='mitfahrer' && !dlg().open) render(true); }
      };
      if (undo) {
        const hint = access.kind === 'legacy'
          ? 'Auf diesem Gerät ist eine frühere Stimme gespeichert. Bestätige nur, wenn du hier selbst als <strong>'+esc(me)+'</strong> abgestimmt hast.'
          : 'Du kannst erneut abstimmen, solange die Abstimmung offen ist.';
        confirmDlg('Stimme zurücknehmen?', `Vorschlag für <strong>${esc(p.name)}</strong> · ${hint}`, 'Zurücknehmen', save, () => { closeDlg(); render(true); });
      } else await save();
      return;
    }
    const d = e.target.closest('[data-pdel]');
    if (d) { const p = props().find((x) => x.id === d.dataset.pdel); if (!p || S.guest || p.by !== S.me || propState(p) !== 'open') return;
      confirmDlg('Vorschlag zurückziehen?', `Der Vorschlag „${esc(p.name)}“ wird entfernt.`, 'Zurückziehen', async () => { try { const ok = await S.store.tx('meta', 'votes', doc => {
        const x = doc?.props?.[p.id];
        return x && x.by === S.me && !S.guest && x.state !== 'gone' && propState(x,p.id,doc)==='open' ? {props:{[p.id]:{state:'gone'}}} : null;
      }); closeDlg(); if (!ok) { render(true); toast('Abstimmung bereits beendet.'); } } catch { toast('Nicht gespeichert.', true); } }); }
  };
}
function propDlg() {
  if (S.guest) return;
  openDlg(`<form class="dlg-form" id="prForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Person vorschlagen</h2>
    <p class="muted small">Die Abstimmung läuft 14 Tage und endet früher, wenn alle abgestimmt haben. Mindestens ein Ja und kein Nein bedeuten eine Zusage.</p>
    <label for="prName">Name</label><input id="prName" maxlength="40" required autocomplete="off">
    <label for="prNote">Warum? <span class="opt">optional</span></label><input id="prNote" maxlength="200" autocomplete="off">
    <label class="chk"><input type="checkbox" id="prYes" checked> Ich stimme direkt mit Ja</label>
    <p class="err" id="prErr" role="alert"></p>
    <div class="dlg-actions"><span class="sp"></span><button class="btn gold" type="submit">${ICON.plus} Vorschlagen</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  setTimeout(() => $('#prName')?.focus(), 30);
  $('#prForm').onsubmit = async (e) => {
    e.preventDefault();
    const n = $('#prName').value.trim().replace(/\s+/g, ' '); if (!n) return;
    const low = n.toLowerCase();
    if (NAMES.some((x) => x.toLowerCase() === low)) { $('#prErr').textContent = n + ' ist schon dabei.'; return; }
    if (props().some((p) => propState(p) === 'open' && p.name.toLowerCase() === low)) { $('#prErr').textContent = n + ' ist schon vorgeschlagen.'; return; }
    const at = Date.now(), id = 'p' + at.toString(36);
    const yes = $('#prYes').checked, tok = hex(crypto.getRandomValues(new Uint8Array(12)));
    const data = { name: n, note: $('#prNote').value.trim(), by: S.me, at, deadline: at + RIDE_DURATION, state: 'open', voted: yes ? { [S.me]: true } : {}, ballots: yes ? { [tok]: 'y' } : {} };
    if (yes) {
      lsSet(ballotKey(), { ...lsGet(ballotKey()), [id]: tok });
      if (myBallot(id) !== tok) { $('#prErr').textContent = 'Browser-Speicher nicht verfügbar. Du kannst die Person ohne Ja-Stimme vorschlagen.'; return; }
    }
    try { await S.store.put('meta', 'votes', { props: { [id]: data } }, null, true); closeDlg(); render(true); toast(n + ' ist vorgeschlagen.'); } catch { $('#prErr').textContent = 'Konnte nicht speichern.'; }
  };
}

// ---------- Einkaufsliste ----------
const CATS = ['Getränke', 'Snacks', 'Frühstück', 'Kochen', 'Haushalt', 'Sonstiges'];
const UNITS = ['Stück', 'Packung', 'Flasche', 'Kiste', 'Dose', 'Liter', 'kg', 'g', 'Beutel', 'Glas'];
const shopSnap = (i) => ({ name: i.name, qty: i.qty ?? '', unit: i.unit || '', cat: i.cat, resp: i.resp || '', done: !!i.done });
const qtyLabel = (i) => [i.qty, i.unit].filter((x) => x !== '' && x != null).join(' ');

function viewShop(v) {
  const f = S.shopFilter;
  const food=Kitchen.groceries(S.meals).map(x=>({...x,done:(S.foodChecks?.[x.id]||0)>=x.amount}))
  const foodDone=food.filter(x=>x.done).length

  const all = S.shop.slice().sort((a, b) => (a.done - b.done) || (a.at || 0) - (b.at || 0));
  const done = all.filter((i) => i.done).length;
  const shown = all.filter((i) => f === 'all' || (f === 'open' ? !i.done : i.done));
  const cats = [...CATS, ...new Set(shown.map((i) => i.cat).filter((c) => !CATS.includes(c)))];
  v.innerHTML = `<section class="page-head"><h1>Einkaufsliste</h1></section>
  <form class="shop-add panel" id="shopAdd">
    <input id="sName" placeholder="Artikel" maxlength="60" required autocomplete="off" aria-label="Artikel">
    <input id="sQty" placeholder="Menge" inputmode="decimal" maxlength="8" aria-label="Menge">
    <select id="sUnit" aria-label="Einheit"><option value="">Einheit</option>${UNITS.map((u) => `<option>${u}</option>`).join('')}</select>
    <select id="sCat" aria-label="Kategorie">${CATS.map((c) => `<option ${c === (S.lastCat || 'Getränke') ? 'selected' : ''}>${c}</option>`).join('')}</select>
    <select id="sResp" aria-label="Verantwortlich"><option value="">Wer kauft?</option>${NAMES.map((n) => `<option>${esc(n)}</option>`).join('')}</select>
    <button class="btn gold" type="submit">${ICON.plus}<span>Dazu</span></button>
  </form>
  <div class="shop-bar"><div class="seg">${[['all', 'Alles'], ['open', 'Offen'], ['done', 'Gekauft']].map(([k, t]) => `<button type="button" data-sf="${k}" class="${f === k ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div class="prog"><span>${done+foodDone} von ${all.length+food.length} gekauft</span><i><b style="width:${(done+foodDone)/Math.max(1,all.length+food.length)*100}%"></b></i></div></div>
  ${foodPanel(food,f)}
  ${shown.length ? cats.map((c) => { const it = shown.filter((i) => (i.cat || 'Sonstiges') === c); return it.length ? `<section class="shop-cat"><h2>${esc(c)} <small>${it.length}</small></h2><ul class="shop">${it.map(shopRow).join('')}</ul></section>` : ''; }).join('')
    : food.length?'': `<p class="empty-note">${all.length ? 'Nichts in dieser Ansicht.' : 'Einkaufsliste leer.'}</p>`}`;
  $('#shopAdd').onsubmit = async (e) => {
    e.preventDefault();
    const name = $('#sName').value.trim(); if (!name) return;
    const it = { name, qty: $('#sQty').value.trim(), unit: $('#sUnit').value, cat: $('#sCat').value, resp: $('#sResp').value };
    S.lastCat = it.cat;
    try { await S.store.put('shop', null, { ...it, by: S.me, at: Date.now(), done: false, up: [], down: [] }, { who: S.me, action: 'shop-add', after: shopSnap(it) }, false); $('#sName').value = ''; $('#sQty').value = ''; $('#sName').focus(); }
    catch { toast('Nicht gespeichert.', true); }
  };
  v.onclick = async (e) => {
    const grocery=e.target.closest('[data-food]')
    if(grocery){
      const x=food.find(i=>i.id===grocery.dataset.food)
      if(!x||S.guest)return
      try{await S.store.put('meta','foodChecks',{items:{[x.id]:x.done?0:x.amount}})}catch{toast('Nicht gespeichert.',true)}
      return
    }
    const sf = e.target.closest('[data-sf]'); if (sf) { S.shopFilter = sf.dataset.sf; return render(); }
    const row = e.target.closest('[data-item]'); if (!row) return;
    const it = S.shop.find((x) => x.id === row.dataset.item); if (!it) return;
    try {
      if (e.target.closest('[data-done]')) {
        const nd = !it.done;
        await S.store.put('shop', it.id, { done: nd, doneBy: nd ? S.me : null, doneAt: nd ? Date.now() : null }, { who: S.me, action: nd ? 'shop-done' : 'shop-undone', after: shopSnap({ ...it, done: nd }) });
      } else if (e.target.closest('[data-v]')) {
        const dir = e.target.closest('[data-v]').dataset.v; const mine = (it[dir] || []).includes(S.me);
        await S.store.voteIn('shop', it.id, S.me, mine ? 'none' : dir);
      } else if (e.target.closest('[data-edit]')) shopForm(it);
    } catch { toast('Nicht gespeichert.', true); }
  };
}
function shopRow(i) {
  const up = i.up || [], dn = i.down || [];
  return `<li class="si ${i.done ? 'done' : ''}" data-item="${esc(i.id)}">
    <button type="button" class="tick" data-done aria-pressed="${!!i.done}" aria-label="${i.done ? 'Als offen markieren' : 'Als gekauft abhaken'}"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="si-main"><b>${esc(i.name)}</b>${qtyLabel(i) ? `<span class="qty">${esc(qtyLabel(i))}</span>` : ''}
      ${i.resp ? `<span class="resp ${i.resp === S.me ? 'me' : ''}" title="Verantwortlich">${ICON.cart}${ava(i.resp, 'ava xs')}${esc(i.resp)}</span>` : ''}
      <span class="si-meta">${ava(i.by, 'ava xs')} ${esc(i.by)}${i.done && i.doneBy ? ` · gekauft von ${esc(i.doneBy)}` : ''}</span></div>
    <div class="si-act">
      <button type="button" class="vote ${up.includes(S.me) ? 'on' : ''}" data-v="up" title="${esc(up.join(', ') || 'Daumen hoch')}">${ICON.up}<span>${up.length}</span></button>
      <button type="button" class="vote dn ${dn.includes(S.me) ? 'on' : ''}" data-v="down" title="${esc(dn.join(', ') || 'Daumen runter')}">${ICON.down}<span>${dn.length}</span></button>
      <button type="button" class="ico" data-edit aria-label="Bearbeiten"><svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>
    </div></li>`;
}
function shopForm(it) {
  openDlg(`<form class="dlg-form" id="seForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Artikel bearbeiten</h2><p class="muted small">Eingetragen von ${esc(it.by)} · ${ago(it.at)}</p>
    <label for="eName">Artikel</label><input id="eName" maxlength="60" required value="${esc(it.name)}">
    <div class="grid3"><div><label for="eQty">Menge</label><input id="eQty" maxlength="8" inputmode="decimal" value="${esc(it.qty ?? '')}"></div>
    <div><label for="eUnit">Einheit</label><select id="eUnit"><option value="">–</option>${UNITS.map((u) => `<option ${u === it.unit ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
    <div><label for="eCat">Kategorie</label><select id="eCat">${CATS.map((c) => `<option ${c === it.cat ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
    <label for="eResp">Wer kauft? <span class="opt">optional</span></label><select id="eResp"><option value="">– niemand –</option>${NAMES.map((n) => `<option ${n === it.resp ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
    <div class="dlg-actions"><button type="button" class="btn danger" id="eDel">Löschen</button><span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#seForm').onsubmit = async (e) => {
    e.preventDefault();
    const nu = { name: $('#eName').value.trim(), qty: $('#eQty').value.trim(), unit: $('#eUnit').value, cat: $('#eCat').value, resp: $('#eResp').value };
    if (!nu.name) return;
    try { await S.store.put('shop', it.id, nu, { who: S.me, action: 'shop-edit', before: shopSnap(it), after: shopSnap({ ...it, ...nu }) }); closeDlg(); toast('Gespeichert.'); }
    catch { toast('Nicht gespeichert.', true); }
  };
  $('#eDel').onclick = () => confirmDlg('Artikel löschen?', `„${esc(it.name)}“ verschwindet von der Liste. Im Verlauf bleibt es sichtbar.`, 'Löschen',
    async () => { try { await S.store.del('shop', it.id, { who: S.me, action: 'shop-del', before: { ...shopSnap(it), by: it.by } }); closeDlg(); toast('Gelöscht.'); } catch { toast('Nicht gelöscht.', true); } },
    () => shopForm(it));
}

// ---------- Heute ----------
const todoKey = () => 'dk27-welcome-tasks-' + idOf(S.me);
function homeTasks() {
  if (S.guest) return '';
  const saved = lsGet(todoKey()) || {};
  const items = [
    ['site','Seite testen und Nicolas Feedback geben',''],
    ['calendar','Aktivitäten planen','<a href="#kalender">Kalender ansehen</a>'],
    ['spotify','Jam testen','<button type="button" data-open-jam>Spotify öffnen</button>']
  ];
  const checked = items.filter(([id])=>saved[id]).length;
  return `<details class="frame arrival-tasks" ${saved.folded?'':'open'}>
    <summary>Deine To-dos <span aria-live="polite">${checked} von ${items.length} erledigt</span></summary>
    <div>${items.map(([id,text,link])=>`<div class="task-row"><label><input type="checkbox" data-home-task="${id}" ${saved[id]?'checked':''}><span>${text}</span></label>${link}</div>`).join('')}</div>
  </details>`;
}
function bindTasks(v) {
  const panel=v.querySelector('.arrival-tasks');
  if(S.guest || !panel || !panel.querySelectorAll('[data-home-task]').length)return;
  const key=todoKey();
  function save(field,value){
    lsSet(key,{...lsGet(key),[field]:value});
    if(lsGet(key)?.[field]!==value)toast('Fortschritt konnte auf diesem Gerät nicht gespeichert werden.',true);
  }
  panel.ontoggle=()=>{
    if(panel.isConnected && !panel.open!==!!lsGet(key)?.folded)save('folded',!panel.open);
  };
  panel.onchange=e=>{
    const input=e.target.closest('[data-home-task]');
    if(!input)return;
    save(input.dataset.homeTask,input.checked);
    const all=panel.querySelectorAll('[data-home-task]');
    panel.querySelector('summary span').textContent=`${[...all].filter(i=>i.checked).length} von ${all.length} erledigt`;
  };
  panel.querySelector('[data-open-jam]').onclick=jamDlg;
}

// Die Vorschau und die große Tabelle verwenden dieselbe Queue und dieselben Gleichstandsregeln.
function homeChallenge() {
  const q = chQ(), state = chState(), players = chPlayers();
  const st = CH.standings(players, q, CHS), preview = chPreview(players, q, state, st);
  const provisional = preview.length > 0;
  const top = (provisional ? preview : st.ranked).slice(0, 3);
  const note = !S.ch ? 'Wertung wird geladen …'
    : state === 'pre' ? `Start am ${chDate(CHS.start)} um ${chAt(CHS.start)} Uhr`
    : !top.length ? (state === 'done' ? 'Niemand hat sich qualifiziert.' : `Noch keine Spiele · Wertung ab ${CHS.min} Spielen`)
    : provisional ? `Vorläufig · Wertung ab ${CHS.min} Spielen`
    : S.ch.frozen ? 'Endstand' : top.length < 3 ? `Wertung ab ${CHS.min} Spielen` : '';
  return `<section class="frame home-ch" aria-label="Challenge">
    <div class="home-ch-head"><h2>${ICON.trophy} Challenge <span>Top 3</span></h2>
      <div class="seg" role="group" aria-label="Wertung">${['s','f'].map(k => `<button type="button" class="${q === k ? 'on' : ''}" aria-pressed="${q === k}" data-home-q="${k}">${CH.QUEUE_NAME[k]}</button>`).join('')}</div>
    </div>
    <a class="home-ch-link" href="#challenge">
      ${top.length ? `<ol>${top.map(r => `<li data-place="${r.place}"><span class="home-ch-place"><span class="vh">Platz </span>${r.place}</span>
        ${ava(r.n,'ava sm')}<b>${esc(r.n)}</b><span class="home-ch-score"><small>pYo Score</small>${CH.fmtScore(r.score)}</span></li>`).join('')}</ol>` : ''}
      <span class="home-ch-foot"><span aria-live="polite">${note}</span><strong>Zur Challenge <span aria-hidden="true">→</span></strong></span>
    </a>
  </section>`;
}
function updateHomeChallenge() {
  const card = $('#view .home-ch');
  if (!card) return;
  const focus = card.contains(document.activeElement) ? document.activeElement : null;
  card.outerHTML = homeChallenge();
  if (focus) $(focus.dataset.homeQ ? `.home-ch [data-home-q="${focus.dataset.homeQ}"]` : '.home-ch-link')?.focus({preventScroll:true});
}


function viewToday(v) {
  const n = nowM(), d0 = dayOf(n), pre = d0 < 0, d = Math.max(0, Math.min(NDAYS - 1, d0));
  const evs = S.events.filter((e) => dayOf(e.s) === d).sort((a, b) => a.s - b.s);
  const meal = S.meals.find((m) => m.day === d && m.slot === 'essen');
  const live = liveGames(), mineShop = S.shop.filter((i) => i.resp === S.me && !i.done);
  const ev = (e) => { const st = e.e <= n ? 'past' : e.s <= n ? 'now' : ''; return `<button type="button" class="td-ev ${st}" data-ev="${esc(e.id)}" style="--c:${colorOf(e.creator)}"><span class="td-t">${hm(e.s)}<small>${hm(e.e)}</small></span><span class="td-b"><b>${e.stern ? `<i class="st">${ICON.star || '★'}</i>` : ''}${esc(e.title)}</b><small>${st === 'now' ? '<span class="td-now">Läuft gerade</span> · ' : ''}von ${esc(e.creator)}</small></span></button>`; };
  v.innerHTML = `<section class="page-head"><h1>${pre ? 'Anreisetag' : d0 >= NDAYS ? 'Letzter Tag' : 'Heute'}</h1><p class="muted">${dayLabel(d, true)}</p>${pre ? countdown() : ''}</section>
  ${homeChallenge()}
  ${homeTasks()}
  <div class="td-grid">
    <section class="td-meal frame ${meal ? '' : 'empty'}">
      <h2>${ICON.food} Essen</h2>
      ${meal ? `<b class="td-dish">${esc(meal.dish)}</b><p class="muted">${esc(meal.time || '19:00')} Uhr${meal.note ? ' · ' + esc(meal.note) : ''}</p><p class="cooks">${(meal.cooks || []).map((c) => `<span class="ck">${ava(c, 'ava xs')}${esc(c)}</span>`).join('') || '<span class="muted">Koch gesucht</span>'}</p>` : `<p class="muted">Noch nichts geplant.</p>`}
      <a class="btn ghost sm" href="#essen">Kochplan</a>
    </section>
    <section class="td-evs frame"><h2>${ICON.cal} Programm</h2>
      ${evs.length ? evs.map(ev).join('') : '<p class="muted">Noch keine Termine.</p>'}
      <a class="btn ghost sm" href="#kalender">Kalender</a>
    </section>
    ${Object.keys(live).length ? `<section class="td-live frame"><h2><i class="dot"></i> Gerade im Spiel</h2>${liveBlock()}</section>` : ''}
    ${mineShop.length ? `<section class="td-shop frame"><h2>${ICON.cart} Du kaufst</h2><ul>${mineShop.map((i) => `<li><b>${esc(i.name)}</b>${qtyLabel(i) ? ` <span class="qty">${esc(qtyLabel(i))}</span>` : ''}</li>`).join('')}</ul><a class="btn ghost sm" href="#einkauf">Einkaufsliste</a></section>` : ''}
  </div>`;
  bindTasks(v);
  v.onclick = (e) => {
    const queue = e.target.closest('[data-home-q]');
    if (queue) { S.chQ = queue.dataset.homeQ; return updateHomeChallenge(); }
    const b = e.target.closest('[data-ev]'); if (b) eventDlg(b.dataset.ev);
  };
}

// ---------- Kochplan ----------
const MEAL_SLOTS = [['essen', 'Essen', '19:00']];
const mealDays = () => [...Array(7).keys()]; // Mo 29.03. bis So 04.04.
const mealSnap = (m) => ({ day: m.day, slot: m.slot, dish: m.dish, cooks: m.cooks || [], time: m.time || '', note: m.note || '' });
const mealWhen = (m) => `${dayLabel(m.day)}${m.time ? ' · ' + m.time + ' Uhr' : ''}`;

function viewMeals(v) {
  const byId = Object.fromEntries(S.meals.map((m) => [m.id, m]));
  const planned = S.meals.filter((m) => m.slot === 'essen').length, total = mealDays().length;
  v.innerHTML = `<section class="page-head"><h1>Kochplan</h1>
    <p class="muted">${planned} von ${total} Mahlzeiten geplant.</p></section>
  <div class="meals">${mealDays().map((d) => `<section class="meal-day"><h2>${dayLabel(d, true)}</h2>
    ${MEAL_SLOTS.map(([k, t, def]) => {
      const m = byId[d + '-' + k];
      return m ? `<button type="button" class="meal set" data-meal="${d}-${k}"><span class="ml">${t}<small>${esc(m.time || def)}</small></span>
          <span class="mb"><b>${esc(m.dish)}</b>${m.ingredients?.length?`<small>${m.ingredients.length} Zutaten · im Einkauf</small>`:''}${m.note ? `<span class="muted">${esc(m.note)}</span>` : ''}
          <span class="cooks">${(m.cooks || []).map((c) => `<span class="ck">${ava(c, 'ava xs')}${esc(c)}</span>`).join('') || '<span class="muted">Koch gesucht</span>'}</span></span></button>`
        : `<button type="button" class="meal" data-meal="${d}-${k}"><span class="ml">${t}<small>${def}</small></span><span class="muted">${ICON.plus} Eintragen</span></button>`;
    }).join('')}</section>`).join('')}</div>`;
  v.onclick = (e) => { const b = e.target.closest('[data-meal]'); if (b) mealForm(b.dataset.meal); };
}
function mealForm(id) {
  const [d, k] = id.split('-'); const day = +d;
  const m = S.meals.find((x) => x.id === id);
  const cooks = new Set(m ? m.cooks || [] : [S.me]);
  const slot = MEAL_SLOTS.find((x) => x[0] === k);
  openDlg(`<form class="dlg-form" id="mForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Essen · ${dayLabel(day, true)}</h2>${m ? `<p class="muted small">Eingetragen von ${esc(m.by)} · ${ago(m.at)}</p>` : ''}
    <label for="mDish">Was gibt es?</label><input id="mDish" maxlength="80" required value="${esc(m ? m.dish : '')}">
    <div class="grid3"><div><label for="mTime">Uhrzeit</label><input id="mTime" type="time" step="900" value="${esc(m && m.time ? m.time : slot[2])}"></div>
    <div style="grid-column:span 2"><label for="mNote">Notiz</label><input id="mNote" maxlength="120" value="${esc(m ? m.note || '' : '')}"></div></div>
    <fieldset class="ingredients"><legend>Zutaten für das ganze Gericht</legend><p class="muted small">Zutaten landen direkt im Einkauf. Gesamtpreis pro Zutat in € anpassen.</p>
    <datalist id="foodNames">${Kitchen.foods.map(([n])=>`<option value="${esc(n)}"></option>`).join('')}</datalist>
    <ul id="ingredients"></ul><div class="food-total"><button class="btn ghost sm" id="foodAdd" type="button">+ Zutat</button><b id="foodEstimate"></b></div><p id="foodErr" class="err"></p></fieldset>
    <label>Wer kocht?</label><div class="pick-names">${NAMES.map((n) => `<button type="button" class="pn ${cooks.has(n) ? 'on' : ''}" data-cook="${esc(n)}" aria-pressed="${cooks.has(n)}">${ava(n, 'ava xs')}${esc(n)}</button>`).join('')}</div>
    <div class="dlg-actions">${m ? '<button type="button" class="btn danger" id="mDel">Löschen</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#dlgBody .pick-names').onclick = (e) => { const b = e.target.closest('[data-cook]'); if (!b) return; const n = b.dataset.cook; cooks.has(n) ? cooks.delete(n) : cooks.add(n); b.classList.toggle('on'); b.setAttribute('aria-pressed', cooks.has(n)); };
  const getIngredients=mealEditor(m)
  $('#mForm').onsubmit = async (e) => {
    e.preventDefault();
    const nu = { day, slot: k, dish: $('#mDish').value.trim(), time: $('#mTime').value, note: $('#mNote').value.trim(), cooks: NAMES.filter((n) => cooks.has(n)) };
    if (!nu.dish) return;
    try{nu.ingredients=getIngredients()}catch(error){$('#foodErr').textContent=error.message;return}
    const data = m ? nu : { ...nu, by: S.me, at: Date.now() };
    try { await S.store.put('meals', id, data, { who: S.me, action: m ? 'meal-edit' : 'meal-add', before: m ? mealSnap(m) : null, after: mealSnap(nu) }); closeDlg(); toast('Gespeichert.'); }
    catch { toast('Nicht gespeichert.', true); }
  };
  if (m) $('#mDel').onclick = () => confirmDlg('Mahlzeit löschen?', `„${esc(m.dish)}“ wird aus dem Kochplan entfernt.`, 'Löschen',
    async () => { try { await S.store.del('meals', id, { who: S.me, action: 'meal-del', before: { ...mealSnap(m), by: m.by } }); closeDlg(); toast('Gelöscht.'); } catch { toast('Nicht gelöscht.', true); } },
    () => mealForm(id));
}

// ---------- Rangliste ----------
const TIERS = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER'];
const TIER_DE = { IRON: 'Eisen', BRONZE: 'Bronze', SILVER: 'Silber', GOLD: 'Gold', PLATINUM: 'Platin', EMERALD: 'Smaragd', DIAMOND: 'Diamant', MASTER: 'Meister', GRANDMASTER: 'Großmeister', CHALLENGER: 'Herausforderer' };
const TIER_C = { IRON: '#8a7f78', BRONZE: '#b0703f', SILVER: '#a8b4bd', GOLD: '#e0b54a', PLATINUM: '#3fc7b5', EMERALD: '#2fcf72', DIAMOND: '#6f8dff', MASTER: '#b85cff', GRANDMASTER: '#ff4d5e', CHALLENGER: '#f4d06f' };
const DIVS = { IV: 0, III: 1, II: 2, I: 3 };
const rankVal = (r) => { if (!r || !r.tier) return null; const t = TIERS.indexOf(r.tier); return t >= 7 ? 2800 + (r.lp || 0) : t * 400 + (DIVS[r.rank] || 0) * 100 + (r.lp || 0); };
const rankTxt = (r) => (!r || !r.tier ? 'Unranked' : TIER_DE[r.tier] + (TIERS.indexOf(r.tier) >= 7 ? '' : ' ' + r.rank) + ' · ' + (r.lp || 0) + ' LP');
const riotOf = (n) => mainAccounts(S.fun.riot)[n] || '';
const REGION = () => (S.fun.region || 'euw');
const opgg = (id) => `https://op.gg/lol/summoners/${REGION()}/${encodeURIComponent(id.replace('#', '-'))}`;
const ugg = (id) => `https://u.gg/lol/profile/${REGION() === 'euw' ? 'euw1' : REGION()}/${encodeURIComponent(id.replace('#', '-').toLowerCase())}/overview`;
const sign = (x) => (x > 0 ? '+' + x : x < 0 ? '−' + Math.abs(x) : '±0');
const pct = (w, g) => (g ? Math.round(w / g * 100) : 0);
const kdaOf = (k, d, a) => (d ? ((k + a) / d).toFixed(2) : (k + a ? 'Perfekt' : '–'));
function statsFrom(p) {
  if (!p) return null;
  if (p.error) return { error: p.error, champs: [], tot: { g: 0 }, gain: 0 };
  const champs = Object.entries(p.champs || {}).map(([c, x]) => ({ c, g: x.g || 0, w: x.w || 0, k: x.k || 0, d: x.d || 0, a: x.a || 0 })).sort((a, b) => b.g - a.g || b.w - a.w);
  const tot = champs.reduce((s, x) => ({ g: s.g + x.g, w: s.w + x.w, k: s.k + x.k, d: s.d + x.d, a: s.a + x.a }), { g: 0, w: 0, k: 0, d: 0, a: 0 });
  return { ...p, champs, tot, gain: (p.gainSolo || 0) + (p.gainFlex || 0) };
}
const altsOf = (n) => (S.fun.alts && Array.isArray(S.fun.alts[n]) ? S.fun.alts[n].filter(Boolean) : []);
function acctStats(id) { const a = S.stats && S.stats.accounts && S.stats.accounts[id]; return statsFrom(a); }
function playerStats(n) {
  const id = riotOf(n);
  return (id && acctStats(id)) || statsFrom(S.stats && S.stats.players && S.stats.players[n]);
}
function viewRank(v) {
  const st = S.stats; const lan = st && st.phase === 'lan';
  const rows = NAMES.map((n) => ({ n, id: riotOf(n), p: playerAgg(n) }))
    .sort((a, b) => { const k = (r) => (r.p ? (lan ? r.p.gain : rankVal(r.p.solo) ?? rankVal(r.p.flex) ?? -1) : -1e9); return k(b) - k(a) || a.n.localeCompare(b.n); });
  const missing = NAMES.filter((n) => !riotOf(n)).length;
  v.innerHTML = `<section class="page-head"><h1>Rangliste</h1>
    ${st?.updatedAt ? `<p class="muted small">Aktualisiert ${ago(st.updatedAt)}</p>` : ''}
    <div class="st-tools">${altToggle()}</div></section>
  ${liveGroups().length ? `<section class="frame lv-box"><h2><i class="dot"></i> Gerade im Spiel</h2>${liveBlock()}</section>` : ''}
  ${lan ? '' : compBanner()}
  ${lpChart(lan)}
  <div class="rank">${rows.map((r, i) => rankRow(r, i, lan)).join('')}</div>`;
  bindAltToggle();
  v.onclick = (e) => {
    const cm = e.target.closest('[data-cm]'); if (cm) { S.chartMode = cm.dataset.cm; return render(true); }
    const cx = e.target.closest('[data-cx]'); if (cx) { S.chartX = cx.dataset.cx; return render(true); }
    const hi = e.target.closest('[data-hi]'); if (hi) { S.chartHi = S.chartHi === hi.dataset.hi ? null : hi.dataset.hi; return render(true); }
    const ac = e.target.closest('[data-acc]'); if (ac) { e.stopPropagation(); return accountsDlg(ac.dataset.acc); }
    if (e.target.closest('a')) return;
    const row = e.target.closest('[data-row]'); if (row) { S.open[row.dataset.row] = !S.open[row.dataset.row]; render(); }
  };
}
// LP-Verlauf: x = gespielte Ranked-Spiele, y = LP-Differenz seit Beginn der Aufzeichnung
// mit Zweitaccounts: die Schritte aller Accounts einer Person nach Zeit zusammenführen
function lpSeries(n, mode) {
  const qs = mode === 'solo' ? [['s', 'sg']] : mode === 'flex' ? [['f', 'fg']] : [['s', 'sg'], ['f', 'fg']];
  const steps = []; let t0 = Infinity;
  for (const id of acctsOf(n)) {
    let h = (S.stats && S.stats.hist && S.stats.hist[id]) || []; if (!h.length) continue;
    // während des LP-Rennens zählt der Graph erst ab Rennstart (letzter Punkt davor ist der Ausgangswert)
    if (compOn()) { const i = h.findIndex((p) => p.t >= COMP_START); h = i < 0 ? h.slice(-1) : h.slice(Math.max(0, i - 1)); }
    t0 = Math.min(t0, h[0].t);
    for (let i = 1; i < h.length; i++) {
      const a = h[i - 1], b = h[i]; let dx = 0, dy = 0;
      for (const [v, g] of qs) {
        const dg = (b[g] || 0) - (a[g] || 0);
        if (dg <= 0) continue;
        dx += dg; if (a[v] != null && b[v] != null) dy += b[v] - a[v];
      }
      if (dx) steps.push([b.t, dx, dy]);
    }
  }
  if (!isFinite(t0)) return [];
  const pts = [[0, 0, t0]]; let x = 0, y = 0;
  for (const [t, dx, dy] of steps.sort((a, b) => a[0] - b[0])) { x += dx; y += dy; pts.push([x, y, t]); }
  return pts;
}
function niceStep(range, n) { const r = range / n; const p = 10 ** Math.floor(Math.log10(r || 1)); return [1, 2, 5, 10].map((m) => m * p).find((m) => m >= r) || p * 10; }
function lpChart(lan) {
  const mode = S.chartMode || 'all';
  const tracked = NAMES.filter((n) => riotOf(n)).map((n) => ({ n, pts: lpSeries(n, mode) })).filter((r) => r.pts.length);
  const all = tracked.filter((r) => r.pts.length > 1);
  const W = Math.round(Math.max(300, Math.min(1360, ($('#view').clientWidth || 900) - 34))), small = W < 640;
  const H = small ? 250 : 330, L = 46, R = small ? 14 : 92, T = 16, B = 34;
  // X-Achse: Spiele oder Zeit (Datum); Zeitachse im Rennen 19.12.–28.3., in der LAN-Woche Anreise–Abreise
  const tm = S.chartX === 'time', now = Date.now();
  const t0 = lan ? T_ARRIVE : compOn() ? COMP_START : Math.min(now - 864e5, ...all.map((r) => r.pts[0][2]));
  const t1 = lan ? T_LEAVE : compOn() ? COMP_END : now;
  if (tm) for (const r of all) { r.pts = r.pts.map((p) => [Math.max(t0, p[2]), p[1], p[2], p[0]]); const l = r.pts[r.pts.length - 1]; if (now > l[0]) r.pts.push([Math.min(now, t1), l[1], now, l[3], 1]); }
  const maxX = tm ? t1 : Math.max(5, ...all.flatMap((r) => r.pts.map((p) => p[0]))), minX = tm ? t0 : 0;
  let minY = Math.min(0, ...all.flatMap((r) => r.pts.map((p) => p[1]))), maxY = Math.max(0, ...all.flatMap((r) => r.pts.map((p) => p[1])));
  if (maxY - minY < 40) { maxY += 20; minY -= 20; }
  const ys = niceStep(maxY - minY, small ? 4 : 6), xs = Math.max(1, niceStep(maxX, small ? 5 : 10));
  minY = Math.floor(minY / ys) * ys; maxY = Math.ceil(maxY / ys) * ys;
  const X = (x) => L + (x - minX) / (maxX - minX) * (W - L - R), Y = (y) => T + (maxY - y) / (maxY - minY) * (H - T - B);
  let grid = '';
  for (let y = minY; y <= maxY; y += ys) grid += `<line x1="${L}" x2="${W - R}" y1="${Y(y)}" y2="${Y(y)}" class="${y === 0 ? 'zero' : ''}"/><text x="${L - 8}" y="${Y(y) + 4}" text-anchor="end">${y > 0 ? '+' + y : y < 0 ? '−' + -y : 0}</text>`;
  if (!tm) { for (let x = 0; x <= maxX; x += xs) if (X(x) < W - R - 50) grid += `<text x="${X(x)}" y="${H - 12}" text-anchor="middle">${x}</text>`; }
  else {
    const days = (t1 - t0) / 864e5, step = [1, 2, 7, 14, 21, 28, 42].find((d) => days / d <= (small ? 4 : 8)) || 56;
    const d0 = new Date(t0); d0.setHours(0, 0, 0, 0); if (d0.getTime() < t0) d0.setDate(d0.getDate() + 1);
    const fmt = (t) => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' });
    grid += `<text x="${X(t0)}" y="${H - 12}" text-anchor="start">${fmt(t0)}</text><text x="${X(t1)}" y="${H - 12}" text-anchor="end">${fmt(t1)}</text>`;
    for (let d = new Date(d0); d.getTime() < t1; d.setDate(d.getDate() + step)) { const x = X(d.getTime()); if (x - X(t0) > 46 && X(t1) - x > 46) grid += `<line class="vt" x1="${x}" x2="${x}" y1="${T}" y2="${H - B}"/><text x="${x}" y="${H - 12}" text-anchor="middle">${fmt(d.getTime())}</text>`; }
    if (now > t0 && now < t1) grid += `<line class="now" x1="${X(now)}" x2="${X(now)}" y1="${T}" y2="${H - B}"/>`;
  }
  const hi = S.chartHi && all.some((r) => r.n === S.chartHi) ? S.chartHi : null;
  const order = [...all].sort((a, b) => (a.n === hi) - (b.n === hi));
  const ly = {}; [...all].map((r) => ({ n: r.n, y: Y(r.pts[r.pts.length - 1][1]) + 4 })).sort((a, b) => a.y - b.y).forEach((r, i, arr) => { if (i && r.y - arr[i - 1].y < 13) r.y = arr[i - 1].y + 13; ly[r.n] = r.y; });
  const lines = order.map(({ n, pts }) => {
    const c = colorOf(n), last = pts[pts.length - 1], dim = hi && hi !== n ? ' dim' : '';
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('');
    return `<g class="ln${dim}${hi === n ? ' hi' : ''}" style="--c:${c}" data-hi="${esc(n)}"><path d="${d}"/>
      ${pts.slice(1).filter((p) => !p[4]).map((p) => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${hi === n ? 4 : 2.6}"><title>${esc(n)} · ${tm ? new Date(p[2]).toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' · ' + p[3] : p[0]} Spiele · ${sign(p[1])} LP</title></circle>`).join('')}
      ${small ? '' : `<text x="${X(last[0]) + 8}" y="${ly[n]}">${esc(n)} ${sign(last[1])}</text>`}</g>`;
  }).join('');
  const since = S.stats && S.stats.hist ? Math.min(...Object.values(S.stats.hist).map((h) => (h && h[0] ? h[0].t : Infinity))) : null;
  const sub = lan ? 'seit LAN-Start' : compOn() ? 'seit Start der Challenge (19.12., 18 Uhr)' : since && isFinite(since) ? 'seit ' + new Date(since).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' }) : '';
  const tot = tracked.map(({ n, pts }) => ({ n, g: tm ? (pts[pts.length - 1][3] ?? 0) : pts[pts.length - 1][0], lp: pts[pts.length - 1][1] })).sort((a, b) => b.lp - a.lp || b.g - a.g);
  return `<section class="chart frame">
    <div class="chart-h"><h2>LP-Verlauf <small>${sub}</small></h2>
      <div class="chart-segs"><div class="seg">${[['all', 'Gesamt'], ['solo', 'Solo/Duo'], ['flex', 'Flex']].map(([k, t]) => `<button type="button" data-cm="${k}" class="${mode === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="seg" aria-label="X-Achse">${[['games', 'Spiele'], ['time', 'Datum']].map(([k, t]) => `<button type="button" data-cx="${k}" class="${(S.chartX || 'games') === k ? 'on' : ''}">${t}</button>`).join('')}</div></div></div>
    <svg class="lp" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="LP-Veränderung je Spieler über die Anzahl gespielter Spiele">
      <g class="grid">${grid}</g>
      ${tm ? '' : `<text class="ax" x="${W - R}" y="${H - 12}" text-anchor="end">Spiele</text>`}
      ${all.length ? lines : `<text class="none" x="${W / 2}" y="${H / 2}" text-anchor="middle">Noch keine Ranked-Spiele erfasst</text>`}
    </svg>
    ${tot.length ? `<div class="legend">${tot.map((r) => `<button type="button" class="lg ${hi === r.n ? 'on' : ''} ${hi && hi !== r.n ? 'dim' : ''}" data-hi="${esc(r.n)}" style="--c:${colorOf(r.n)}"><i></i>${esc(r.n)} <b class="${r.lp > 0 ? 'pos' : r.lp < 0 ? 'neg' : ''}">${sign(r.lp)}</b><small>${r.g} Sp.</small></button>`).join('')}</div>` : ''}
  </section>`;
}
function rankRow({ n, id, p }, i, lan) {
  const q = (r, g) => !p ? '<div class="q"><span class="muted">–</span></div>' : `<div class="q"><span class="tier" style="--tc:${TIER_C[(r || {}).tier] || '#5c5b57'}">${esc(rankTxt(r))}</span>${lan && p ? `<b class="gain ${g > 0 ? 'pos' : g < 0 ? 'neg' : ''}">${sign(g || 0)} LP</b>` : r && r.tier ? `<small>${r.w || 0}S ${r.l || 0}N</small>` : ''}</div>`;
  const top = p ? p.champs.slice(0, 3) : [];
  const open = S.open[n];
  return `<article class="rr ${open ? 'open' : ''}" style="--c:${colorOf(n)}">
    <div class="rr-main" data-row="${esc(n)}">
      <span class="pl">${i + 1}</span>
      <div class="who">${ava(n, 'ava')}<div>${liveGames()[n] ? liveBadge(liveGames()[n]) : ''}<button type="button" class="pname" data-acc="${esc(n)}">${esc(n)}</button>${altsOf(n).length ? `<small class="alt-badge">+${altsOf(n).length} ${altsOf(n).length === 1 ? 'Account' : 'Accounts'}</small>` : ''}${id ? `<span class="rid">${esc(id)} <a href="${opgg(id)}" target="_blank" rel="noopener">op.gg</a> <a href="${ugg(id)}" target="_blank" rel="noopener">u.gg</a></span>` : ''}
${p && p.error ? `<span class="err small">${esc(p.error)}</span>` : ''}
        ${id ? '' : `<button type="button" class="link sm" data-acc="${esc(n)}">Riot-ID eintragen</button>`}</div></div>
      <div class="qs"><div><small class="ql">Solo/Duo</small>${q(p && p.solo, p && p.gainSolo)}</div><div><small class="ql">Flex</small>${q(p && p.flex, p && p.gainFlex)}</div></div>
      <div class="nums">${p && p.tot.g ? `<span><b>${pct(p.tot.w, p.tot.g)} %</b><small>WR · ${p.tot.g} Sp.</small></span><span><b>${kdaOf(p.tot.k, p.tot.d, p.tot.a)}</b><small>KDA</small></span>` : '<span class="muted small">keine Spiele</span>'}</div>
      <div class="top3">${top.map((c) => `<span class="tc">${champIcon(c.c)}<small>${c.g} · ${pct(c.w, c.g)} %</small></span>`).join('')}</div>
    </div>
    ${open ? `<div class="rr-more">${champTable(p, id)}${altsOf(n).map((a) => altBlock(a, lan)).join('')}</div>` : ''}
  </article>`;
}
function champTable(p, id) {
  return p && p.champs && p.champs.length ? `<table class="ct"><thead><tr><th>Champion</th><th>Spiele</th><th>Winrate</th><th>KDA</th><th>Ø K / D / A</th></tr></thead><tbody>
      ${p.champs.map((c) => `<tr><td>${champIcon(c.c, 'ci sm')} ${esc(champName(c.c))}</td><td>${c.g}</td><td><span class="wr" style="--w:${pct(c.w, c.g)}%">${pct(c.w, c.g)} %</span></td><td>${kdaOf(c.k, c.d, c.a)}</td><td>${(c.k / c.g).toFixed(1)} / ${(c.d / c.g).toFixed(1)} / ${(c.a / c.g).toFixed(1)}</td></tr>`).join('')}
      </tbody></table>` : `<p class="muted">${id ? (p && p.error ? esc(p.error) : 'Noch keine Ranked-Spiele erfasst.') : 'Ohne Riot-ID keine Daten.'}</p>`;
}
function altBlock(id, lan) {
  const p = acctStats(id);
  const q = (lbl, r, g) => `<span><small class="ql">${lbl}</small><span class="tier" style="--tc:${TIER_C[(r || {}).tier] || '#5c5b57'}">${esc(rankTxt(r))}</span>${lan && p ? ` <b class="gain ${g > 0 ? 'pos' : g < 0 ? 'neg' : ''}">${sign(g || 0)} LP</b>` : ''}</span>`;
  return `<section class="alt"><h3>Zweitaccount <span class="rid">${esc(id)} <a href="${opgg(id)}" target="_blank" rel="noopener">op.gg</a> <a href="${ugg(id)}" target="_blank" rel="noopener">u.gg</a></span></h3>
    <div class="alt-sum">${q('Solo/Duo', p && p.solo, p && p.gainSolo)}${q('Flex', p && p.flex, p && p.gainFlex)}${p && p.tot && p.tot.g ? `<span><small class="ql">Winrate</small><b>${pct(p.tot.w, p.tot.g)} %</b> · ${p.tot.g} Sp.</span><span><small class="ql">KDA</small><b>${kdaOf(p.tot.k, p.tot.d, p.tot.a)}</b></span>` : ''}</div>
    ${champTable(p, id)}</section>`;
}
function accountsDlg(n) {
  const main = riotOf(n), alts = altsOf(n);
  openDlg(`<form class="dlg-form" id="aForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <div class="prof-top">${ava(n, 'ava lg')}<div><h2>${esc(n)}</h2><p class="muted">League-Accounts · Server ${REGION().toUpperCase()}</p></div></div>
    <label for="aMain">Hauptaccount</label><input id="aMain" maxlength="40" placeholder="Name#Tag" value="${esc(main)}" autocomplete="off">
    <label>Weitere Accounts</label>
    <ul class="alts">${alts.map((a, i) => `<li><span>${esc(a)}</span><a href="${opgg(a)}" target="_blank" rel="noopener">op.gg</a><button type="button" class="ico" data-rm="${i}" aria-label="Account entfernen">${ICON.x}</button></li>`).join('') || '<li class="muted">noch keine</li>'}</ul>
    <div class="row-add"><input id="aAlt" maxlength="40" placeholder="Zweitaccount#Tag" autocomplete="off"><button type="button" class="btn ghost" id="aAdd">${ICON.plus} Hinzufügen</button></div>
    <p class="err" id="aErr" role="alert"></p>
    <div class="dlg-actions">${isAdmin() && n !== S.me && pwOf(n) ? '<button type="button" class="btn danger" id="aPwReset">Passwort zurücksetzen</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  if ($('#aPwReset')) $('#aPwReset').onclick = () => confirmDlg('Passwort zurücksetzen?', `${esc(n)} kann sich danach ohne eigenes Passwort anmelden und ein neues festlegen.`, 'Zurücksetzen',
    async () => { const all = { ...(S.fun.pw || {}), [n]: null }; try { await S.store.setFun({ pw: { [n]: null } }); S.fun.pw = all; toast('Zurückgesetzt.'); closeDlg(); } catch { toast('Nicht gespeichert.', true); } }, () => accountsDlg(n));
  $('#dlgBody [data-close]').onclick = closeDlg;
  const ok = (id) => /^[^#]{3,16}#[^#]{2,5}$/.test(id);
  const norm = (x) => x.trim().replace(/\s*#\s*/, '#');
  const save = async (nm, na) => {
    await S.store.setFunLogged({ riot: { [n]: nm }, alts: { [n]: na } }, { who: S.me, action: 'riot', name: n, before: [main, ...alts].filter(Boolean).join(', '), after: [nm, ...na].filter(Boolean).join(', ') });
    S.fun.riot = { ...(S.fun.riot || {}), [n]: nm }; S.fun.alts = { ...(S.fun.alts || {}), [n]: na };
  };
  $('#aAdd').onclick = async () => {
    const a = norm($('#aAlt').value); if (!a) return;
    if (!ok(a)) { $('#aErr').textContent = 'Format: Name#Tag'; return; }
    if (a === main || alts.includes(a)) { $('#aErr').textContent = 'Den Account gibt es schon.'; return; }
    try { await save(main, [...alts, a]); accountsDlg(n); render(); } catch { $('#aErr').textContent = 'Konnte nicht speichern.'; }
  };
  $('#dlgBody .alts').onclick = async (e) => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    try { await save(main, alts.filter((_, i) => i !== +b.dataset.rm)); accountsDlg(n); render(); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#aForm').onsubmit = async (e) => {
    e.preventDefault();
    const m = norm($('#aMain').value);
    if (m && !ok(m)) { $('#aErr').textContent = 'Format: Name#Tag, z. B. Faker#KR1'; return; }
    try { await save(m, alts.filter((a) => a !== m)); closeDlg(); render(); toast('Gespeichert. Die Werte kommen mit dem nächsten Abgleich.'); }
    catch { $('#aErr').textContent = 'Konnte nicht speichern.'; }
  };
}
function riotForm(n) {
  const cur = riotOf(n);
  openDlg(`<form class="dlg-form" id="rForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Riot-ID von ${esc(n)}</h2>
    <p class="muted">So, wie sie im Client steht: Name und Tag, getrennt durch #. Server ist ${REGION().toUpperCase()}.</p>
    <label for="rId">Riot-ID</label><input id="rId" maxlength="40" placeholder="Name#EUW" value="${esc(cur)}" autocomplete="off">
    <p class="err" id="rErr" role="alert"></p>
    <div class="dlg-actions"><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#rForm').onsubmit = async (e) => {
    e.preventDefault();
    const id = $('#rId').value.trim().replace(/\s*#\s*/, '#');
    if (id && !/^[^#]{3,16}#[^#]{2,5}$/.test(id)) { $('#rErr').textContent = 'Format: Name#Tag, z. B. Faker#KR1'; return; }
    try { await S.store.setFunLogged({ riot: { [n]: id } }, { who: S.me, action: 'riot', name: n, before: cur, after: id }); S.fun.riot = { ...(S.fun.riot || {}), [n]: id }; closeDlg(); render(); toast('Gespeichert. Die Werte kommen mit dem nächsten Abgleich.'); }
    catch { $('#rErr').textContent = 'Konnte nicht speichern.'; }
  };
}

// ---------- Team-Generator ----------
const RANK_OPTS = [['', 'unbekannt'], ...TIERS.slice(0, 7).flatMap((t) => (['IV', 'II'].map((d) => [t + ' ' + d, TIER_DE[t] + ' ' + d]))), ['MASTER I', 'Meister+']];
// Rang für den Teamgenerator: gewählte Queue (Solo/Duo oder Flex), sonst die andere, sonst manuell
function scoreOf(n) {
  const p = playerStats(n), q = (S.team && S.team.q) || 'solo';
  const a = p && (q === 'flex' ? p.flex : p.solo), b = p && (q === 'flex' ? p.solo : p.flex);
  const r = rankVal(a) != null ? a : rankVal(b) != null ? b : null;
  if (r) return { v: rankVal(r), src: 'riot', txt: rankTxt(r) + (r === b ? (q === 'flex' ? ' (Solo)' : ' (Flex)') : '') };
  const m = S.fun.rank && S.fun.rank[n];
  if (m) { const [t, d] = m.split(' '); return { v: rankVal({ tier: t, rank: d, lp: 50 }), src: 'manual', txt: (RANK_OPTS.find((x) => x[0] === m) || [0, m])[1] }; }
  return { v: 1250, src: 'none', txt: 'unbekannt (zählt als Silber)' };
}
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function makeTeams(players, k, mode) {
  if (k === 1) return [shuffle(players).slice(0, 5)]; // ein Team: 5 aus der Auswahl losen
  const sizes = [...Array(k)].map((_, i) => Math.floor(players.length / k) + (i < players.length % k ? 1 : 0));
  const split = (arr) => { const t = []; let o = 0; sizes.forEach((s) => { t.push(arr.slice(o, o + s)); o += s; }); return t; };
  if (mode === 'random') return split(shuffle(players));
  const sc = Object.fromEntries(players.map((n) => [n, scoreOf(n).v]));
  const spread = (t) => { const s = t.map((x) => x.reduce((a, n) => a + sc[n], 0) / x.length); return Math.max(...s) - Math.min(...s); };
  const sols = [];
  for (let run = 0; run < 40; run++) {
    let t = split(shuffle(players));
    for (let it = 0; it < 400; it++) {
      const a = Math.floor(Math.random() * k), b = Math.floor(Math.random() * k); if (a === b) continue;
      const i = Math.floor(Math.random() * t[a].length), j = Math.floor(Math.random() * t[b].length);
      const before = spread(t); [t[a][i], t[b][j]] = [t[b][j], t[a][i]];
      if (spread(t) > before) [t[a][i], t[b][j]] = [t[b][j], t[a][i]];
    }
    sols.push([spread(t), t]);
  }
  const best = Math.min(...sols.map((s) => s[0]));
  const good = sols.filter((s) => s[0] <= best + 40);
  return good[Math.floor(Math.random() * good.length)][1];
}
function viewTeams(v) {
  const T = S.team || (S.team = { sel: NAMES.slice(0, 10), k: 2, mode: 'fair', q: 'solo', res: null });
  if (!T.q) T.q = 'solo';
  T.sel = T.sel.filter((n) => NAMES.includes(n));
  const saved = S.fun.teams;
  const teamHtml = (teams, mode) => `<div class="teams">${teams.map((t, i) => { const avg = Math.round(t.reduce((a, n) => a + scoreOf(n).v, 0) / t.length);
    return `<section class="team t${i % 4}"><h2>${['Blau', 'Rot', 'Grün', 'Lila'][i % 4]} <small>${mode === 'fair' ? 'Ø ' + valTxt(avg) : ''}</small></h2><ul>${t.map((n) => `<li>${ava(n, 'ava sm')}<b>${esc(n)}</b><small>${esc(scoreOf(n).txt)}</small></li>`).join('')}</ul></section>`; }).join('')}</div>`;
  v.innerHTML = `<section class="page-head"><h1>Teamgenerator</h1></section>
  <div class="panel tg">
    <div class="tg-row"><div class="seg">${[['fair', 'Fair nach Rang'], ['random', 'Komplett zufällig']].map(([k, t]) => `<button type="button" data-mode="${k}" class="${T.mode === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      ${T.mode === 'fair' ? `<div class="seg">${[['solo', 'Solo/Duo-Rang'], ['flex', 'Flex-Rang']].map(([k, t]) => `<button type="button" data-tq="${k}" class="${T.q === k ? 'on' : ''}">${t}</button>`).join('')}</div>` : ''}
      <label class="inl">Teams <select id="tK">${[1, 2, 3, 4].map((k) => `<option ${k === T.k ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
      <span class="muted small">${T.sel.length} ausgewählt${T.k === 1 ? (T.sel.length ? ' · 5 davon werden gelost' : '') : T.sel.length ? ' · ' + Math.floor(T.sel.length / T.k) + (T.sel.length % T.k ? '–' + Math.ceil(T.sel.length / T.k) : '') + ' pro Team' : ''}</span>
      <span class="sp"></span><button type="button" class="link" data-all>Alle</button><button type="button" class="link" data-none>Keiner</button></div>
    <div class="pick-names">${NAMES.map((n) => { const s = scoreOf(n); return `<button type="button" class="pn ${T.sel.includes(n) ? 'on' : ''}" data-p="${esc(n)}" aria-pressed="${T.sel.includes(n)}">${ava(n, 'ava xs')}${esc(n)}<small>${s.src === 'none' ? '?' : esc(s.txt.split(' · ')[0])}</small></button>`; }).join('')}</div>
    <details class="manual"><summary>Rang ohne Riot-Daten festlegen</summary>
      <div class="man-grid">${NAMES.map((n) => `<label>${esc(n)}<select data-rank="${esc(n)}">${RANK_OPTS.map(([k, t]) => `<option value="${k}" ${(S.fun.rank && S.fun.rank[n] || '') === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('')}</div></details>
    <div class="tg-go"><button type="button" class="btn gold" id="tGo" ${T.sel.length < T.k ? 'disabled' : ''}>${T.res ? 'Neu würfeln' : 'Teams bilden'}</button>
      ${T.res ? '<button type="button" class="btn ghost" id="tSave">Für alle speichern</button>' : ''}</div>
  </div>
  ${T.res ? teamHtml(T.res, T.mode) : ''}
  ${saved && saved.teams ? `<section class="saved"><h2>Zuletzt gespeichert <small>von ${esc(saved.by)} · ${ago(saved.at)} · ${saved.mode === 'fair' ? 'fair' : 'zufällig'}</small></h2>${teamHtml(saved.teams.map((t) => String(t).split('|')), saved.mode)}</section>` : ''}`;
  v.onclick = async (e) => {
    const m = e.target.closest('[data-mode]'); if (m) { T.mode = m.dataset.mode; T.res = null; return render(); }
    const tq = e.target.closest('[data-tq]'); if (tq) { T.q = tq.dataset.tq; T.res = null; return render(); }
    const p = e.target.closest('[data-p]'); if (p) { const n = p.dataset.p; T.sel = T.sel.includes(n) ? T.sel.filter((x) => x !== n) : [...T.sel, n]; T.res = null; return render(); }
    if (e.target.closest('[data-all]')) { T.sel = NAMES.slice(); T.res = null; return render(); }
    if (e.target.closest('[data-none]')) { T.sel = []; T.res = null; return render(); }
    if (e.target.closest('#tGo')) { T.res = makeTeams(T.sel, T.k, T.mode); return render(); }
    if (e.target.closest('#tSave')) {
      try { await S.store.setFunLogged({ teams: { at: Date.now(), by: S.me, mode: T.mode, teams: T.res.map((t) => t.join('|')) } }, { who: S.me, action: 'teams', mode: T.mode, teams: T.res.map((t) => t.join('|')) }); toast('Teams gespeichert.'); }
      catch { toast('Nicht gespeichert.', true); }
    }
  };
  $('#tK').onchange = (e) => { T.k = +e.target.value; T.res = null; render(); };
  v.querySelectorAll('[data-rank]').forEach((s) => (s.onchange = async () => {
    try { await S.store.setFunLogged({ rank: { [s.dataset.rank]: s.value } }); S.fun.rank = { ...(S.fun.rank || {}), [s.dataset.rank]: s.value }; } catch { toast('Nicht gespeichert.', true); }
  }));
}
const valTxt = (v) => { if (v >= 2800) return 'Meister+'; const t = Math.min(6, Math.floor(v / 400)); const d = Math.floor((v - t * 400) / 100); return TIER_DE[TIERS[t]] + ' ' + ['IV', 'III', 'II', 'I'][Math.min(3, d)]; };

function logItem2(l) {
  const b = l.before || {}, a = l.after || {};
  const it = (o) => `<b>„${esc(o.name)}“</b>${qtyLabel(o) ? ` <span class="muted">(${esc(qtyLabel(o))})</span>` : ''}`;
  let head = '', body = '', cls = 'edit';
  switch (l.action) {
    case 'shop-add': head = `hat ${it(a)} auf die Einkaufsliste gesetzt`; body = `<p class="muted">${esc(a.cat || '')}</p>`; cls = 'create'; break;
    case 'shop-edit': {
      head = `hat ${it(b)} auf der Einkaufsliste geändert`;
      const ch = [];
      if (b.name !== a.name) ch.push(`<li>Artikel: <s>${esc(b.name)}</s> → ${esc(a.name)}</li>`);
      if (qtyLabel(b) !== qtyLabel(a)) ch.push(`<li>Menge: <s>${esc(qtyLabel(b)) || 'leer'}</s> → ${esc(qtyLabel(a)) || 'leer'}</li>`);
      if (b.cat !== a.cat) ch.push(`<li>Kategorie: <s>${esc(b.cat)}</s> → ${esc(a.cat)}</li>`);
      body = `<ul class="diff">${ch.join('') || '<li>keine sichtbare Änderung</li>'}</ul>`; break;
    }
    case 'shop-del': head = `hat ${it(b)} von der Einkaufsliste gelöscht`; body = `<p class="muted">${esc(b.cat || '')}${b.by ? ' · eingetragen von ' + esc(b.by) : ''}${b.done ? ' · war schon gekauft' : ''}</p>`; cls = 'delete'; break;
    case 'shop-done': head = `hat ${it(a)} als gekauft abgehakt`; cls = 'create'; break;
    case 'shop-undone': head = `hat bei ${it(a)} den Haken entfernt`; break;
    case 'meal-add': head = `hat <b>„${esc(a.dish)}“</b> in den Kochplan eingetragen`; body = `<p class="muted">${mealWhen(a)}${a.cooks && a.cooks.length ? ' · kocht: ' + a.cooks.map(esc).join(', ') : ''}</p>`; cls = 'create'; break;
    case 'meal-edit': {
      head = `hat <b>„${esc(b.dish)}“</b> im Kochplan geändert`;
      const ch = [];
      if (b.dish !== a.dish) ch.push(`<li>Gericht: <s>${esc(b.dish)}</s> → ${esc(a.dish)}</li>`);
      if ((b.time || '') !== (a.time || '')) ch.push(`<li>Uhrzeit: <s>${esc(b.time) || 'leer'}</s> → ${esc(a.time) || 'leer'}</li>`);
      if ((b.cooks || []).join() !== (a.cooks || []).join()) ch.push(`<li>Köche: <s>${(b.cooks || []).map(esc).join(', ') || 'niemand'}</s> → ${(a.cooks || []).map(esc).join(', ') || 'niemand'}</li>`);
      if ((b.note || '') !== (a.note || '')) ch.push(`<li>Notiz: <s>${esc(b.note) || 'leer'}</s> → ${esc(a.note) || 'leer'}</li>`);
      body = `<p class="muted">${mealWhen(a)}</p><ul class="diff">${ch.join('') || '<li>keine sichtbare Änderung</li>'}</ul>`; break;
    }
    case 'meal-del': head = `hat <b>„${esc(b.dish)}“</b> aus dem Kochplan gelöscht`; body = `<p class="muted">War: ${mealWhen(b)}${b.cooks && b.cooks.length ? ' · kocht: ' + b.cooks.map(esc).join(', ') : ''}</p>`; cls = 'delete'; break;
    case 'gear-add': head = `hat <b>„${esc(a.name)}“</b> zur Technikliste hinzugefügt`; cls = 'create'; break;
    case 'gear-edit': head = `hat <b>„${esc(b.name)}“</b> auf der Technikliste geändert`; body = `<ul class="diff">${b.name !== a.name ? `<li>Gerät: <s>${esc(b.name)}</s> → ${esc(a.name)}</li>` : ''}${b.qty !== a.qty ? `<li>Anzahl: <s>${b.qty}</s> → ${a.qty}</li>` : ''}</ul>`; break;
    case 'gear-del': head = `hat <b>„${esc(b.name)}“</b> von der Technikliste gelöscht`; cls = 'delete'; break;
    case 'gear-bring': head = `bringt <b>„${esc(a.name)}“</b> mit`; cls = 'create'; break;
    case 'gear-unbring': head = `bringt <b>„${esc(a.name)}“</b> doch nicht mit`; break;
    case 'cash-add': head = a.kind === 'settle' ? `hat einen Ausgleich eingetragen: <b>${esc(a.payer)} → ${(a.for || []).map(esc).join(', ')}</b>, ${eur(a.amount)}` : `hat <b>„${esc(a.title)}“</b> über ${eur(a.amount)} in die Kasse eingetragen`; body = a.kind === 'settle' ? '' : `<p class="muted">bezahlt von ${esc(a.payer)} · für ${(a.for || []).length === NAMES.length ? 'alle' : (a.for || []).map(esc).join(', ')}</p>`; cls = 'create'; break;
    case 'cash-edit': {
      head = `hat <b>„${esc(b.title)}“</b> in der Kasse geändert`;
      const ch = [];
      if (b.title !== a.title) ch.push(`<li>Wofür: <s>${esc(b.title)}</s> → ${esc(a.title)}</li>`);
      if (b.amount !== a.amount) ch.push(`<li>Betrag: <s>${eur(b.amount)}</s> → ${eur(a.amount)}</li>`);
      if (b.payer !== a.payer) ch.push(`<li>Bezahlt von: <s>${esc(b.payer)}</s> → ${esc(a.payer)}</li>`);
      if ((b.for || []).join() !== (a.for || []).join()) { const rm = (b.for || []).filter((n) => !(a.for || []).includes(n)), ad = (a.for || []).filter((n) => !(b.for || []).includes(n)); ch.push(`<li>Für wen: ${ad.length ? '+ ' + ad.map(esc).join(', ') : ''} ${rm.length ? '− ' + rm.map(esc).join(', ') : ''}</li>`); }
      body = `<ul class="diff">${ch.join('') || '<li>keine sichtbare Änderung</li>'}</ul>`; break;
    }
    case 'cash-del': head = `hat <b>„${esc(b.title)}“</b> über ${eur(b.amount)} aus der Kasse gelöscht`; body = `<p class="muted">bezahlt von ${esc(b.payer)}</p>`; cls = 'delete'; break;
    case 'prop-add': head = `hat <b>${esc(l.name)}</b> als Mitfahrer vorgeschlagen`; cls = 'create'; break;
    case 'prop-vote': head = `hat über <b>${esc(l.name)}</b> abgestimmt`; break;
    case 'prop-del': head = `hat den Vorschlag <b>${esc(l.name)}</b> zurückgezogen`; cls = 'delete'; break;
    case 'person-add': head = `hat <b>${esc(l.name)}</b> zur Gruppe hinzugefügt`; cls = 'create'; break;
    case 'person-del': head = `hat <b>${esc(l.name)}</b> aus der Gruppe entfernt`; cls = 'delete'; break;
    case 'riot': head = `hat die Riot-ID von <b>${esc(l.name)}</b> ${l.before ? 'geändert' : 'eingetragen'}`; body = `<p class="muted">${l.before ? `<s>${esc(l.before)}</s> → ` : ''}${esc(l.after) || 'entfernt'}</p>`; break;
    case 'teams': head = `hat Teams gespeichert (${l.mode === 'fair' ? 'fair' : 'zufällig'})`; body = `<p class="muted">${(l.teams || []).map((t) => String(t).split('|').map(esc).join(', ')).join(' <b>vs.</b> ')}</p>`; cls = 'create'; break;
    case 'event-feature': head = `hat „${esc(l.text)}“ geschaltet`; break;
    case 'pr-round': case 'cards-round': case 'pic': case 'market': head = esc(l.text || l.action); cls = /gelöscht|entfernt|abgebrochen|verworfen/.test(l.text || '') ? 'delete' : 'edit'; break;
    default: head = esc(l.action);
  }
  return `<li class="li ${cls}">${ava(l.who, 'ava sm')}<div><p><b>${esc(l.who)}</b> ${head}</p>${body}<p class="ts" title="${fullTs(l.at)}">${ago(l.at)}</p></div></li>`;
}

// ---------- Technikliste ----------
const GEAR_DEFAULT = [['Kabeltrommel', 2], ['Mehrfachsteckdosen', 6], ['Langes LAN-Kabel (20 m+)', 2], ['LAN-Switch', 2], ['LAN-Kabel (kurz)', 15], ['Router / Access Point', 1], ['Verlängerungskabel', 4], ['Beamer', 1], ['Lautsprecher', 1], ['Ersatz-Headset', 1], ['Ersatz-Maus und -Tastatur', 1], ['Kabelbinder und Panzertape', 1]];
const gearSnap = (g) => ({ name: g.name, qty: g.qty || 1, who: g.who || [] });
let gearSeeding = false;
function viewGear(v) {
  if (!S.gear.length && S.gearLoaded && !gearSeeding && !S.fun.gearSeeded) {
    gearSeeding = true;
    S.store.setFunLogged({ gearSeeded: true }).then(() => Promise.all(GEAR_DEFAULT.map(([name, qty], i) => S.store.put('gear', null, { name, qty, who: [], by: S.me, at: Date.now() + i }, null, false)))).catch(() => {}).finally(() => { gearSeeding = false; });
  }
  const list = S.gear.slice().sort((a, b) => (a.at || 0) - (b.at || 0));
  const open = list.filter((g) => (g.who || []).length < (g.qty || 1)).length;
  v.innerHTML = `<section class="page-head"><h1>Technik</h1><p class="muted small">${list.length ? (open ? `${open} von ${list.length} noch offen` : 'Alles abgedeckt') : ''}</p></section>
  <form class="shop-add gear-add panel" id="gAdd">
    <input id="gName" placeholder="Gerät" maxlength="60" required autocomplete="off" aria-label="Gerät">
    <input id="gQty" type="number" min="1" max="50" value="1" aria-label="Anzahl">
    <button class="btn gold" type="submit">${ICON.plus}<span>Dazu</span></button>
  </form>
  <ul class="gear">${list.map(gearRow).join('')}</ul>`;
  $('#gAdd').onsubmit = async (e) => {
    e.preventDefault();
    const name = $('#gName').value.trim(); if (!name) return;
    const qty = Math.max(1, Math.min(50, +$('#gQty').value || 1));
    try { await S.store.put('gear', null, { name, qty, who: [], by: S.me, at: Date.now() }, { who: S.me, action: 'gear-add', after: { name, qty, who: [] } }, false); $('#gName').value = ''; $('#gQty').value = 1; $('#gName').focus(); }
    catch { toast('Nicht gespeichert.', true); }
  };
  v.onclick = async (e) => {
    const row = e.target.closest('[data-gear]'); if (!row) return;
    const g = S.gear.find((x) => x.id === row.dataset.gear); if (!g) return;
    try {
      if (e.target.closest('[data-bring]')) {
        const who = g.who || []; const nu = who.includes(S.me) ? who.filter((x) => x !== S.me) : [...who, S.me];
        await S.store.put('gear', g.id, { who: nu }, { who: S.me, action: who.includes(S.me) ? 'gear-unbring' : 'gear-bring', after: gearSnap({ ...g, who: nu }) });
      } else if (e.target.closest('[data-edit]')) gearForm(g);
    } catch { toast('Nicht gespeichert.', true); }
  };
}
function gearRow(g) {
  const who = g.who || [], need = g.qty || 1, ok = who.length >= need, mine = who.includes(S.me);
  return `<li class="gi ${ok ? 'ok' : ''}" data-gear="${esc(g.id)}">
    <div class="gi-main"><b>${esc(g.name)}</b><span class="cnt ${ok ? 'ok' : ''}">${who.length} / ${need}</span>
      <span class="gi-who">${who.map((n) => `<span class="ck">${ava(n, 'ava xs')}${esc(n)}</span>`).join('') || '<span class="muted">Noch niemand</span>'}</span></div>
    <div class="si-act"><button type="button" class="btn sm ${mine ? 'gold' : 'ghost'}" data-bring>${mine ? 'Bringe ich mit ✓' : 'Bringe ich mit'}</button>
      <button type="button" class="ico" data-edit aria-label="Bearbeiten"><svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button></div></li>`;
}
function gearForm(g) {
  openDlg(`<form class="dlg-form" id="geForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Gerät bearbeiten</h2>
    <label for="geName">Gerät</label><input id="geName" maxlength="60" required value="${esc(g.name)}">
    <label for="geQty">Anzahl gebraucht</label><input id="geQty" type="number" min="1" max="50" value="${esc(g.qty || 1)}">
    <div class="dlg-actions"><button type="button" class="btn danger" id="geDel">Löschen</button><span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#geForm').onsubmit = async (e) => {
    e.preventDefault();
    const nu = { name: $('#geName').value.trim(), qty: Math.max(1, Math.min(50, +$('#geQty').value || 1)) };
    if (!nu.name) return;
    try { await S.store.put('gear', g.id, nu, { who: S.me, action: 'gear-edit', before: gearSnap(g), after: gearSnap({ ...g, ...nu }) }); closeDlg(); } catch { toast('Nicht gespeichert.', true); }
  };
  $('#geDel').onclick = () => confirmDlg('Gerät löschen?', `„${esc(g.name)}“ verschwindet von der Technikliste.`, 'Löschen',
    async () => { try { await S.store.del('gear', g.id, { who: S.me, action: 'gear-del', before: gearSnap(g) }); closeDlg(); } catch { toast('Nicht gelöscht.', true); } }, () => gearForm(g));
}

// ---------- Kasse ----------
const eur = (c) => (c / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const parseEur = (s) => { const n = Number(String(s).trim().replace(/\s|€/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : null; };
const cashSnap = (c) => ({ title: c.title, amount: c.amount, payer: c.payer, for: c.for || [], kind: c.kind || 'expense' });
function balances() {
  const bal = Object.fromEntries(NAMES.map((n) => [n, 0]));
  for (const c of S.cash) {
    const f = (c.for || []).filter(Boolean); if (!f.length || !c.amount) continue;
    bal[c.payer] = (bal[c.payer] || 0) + c.amount;
    if (Array.isArray(c.parts) && c.parts.length===f.length && c.parts.every(Number.isSafeInteger) && c.parts.reduce((a,b)=>a+b,0)===c.amount) {
      f.forEach((n,i)=>{bal[n]=(bal[n]||0)-c.parts[i]})
      continue
    }
    const share = Math.floor(c.amount / f.length); let rest = c.amount - share * f.length;
    f.forEach((n) => { bal[n] = (bal[n] || 0) - share - (rest-- > 0 ? 1 : 0); });
  }
  return bal;
}
function settle(bal) {
  const deb = Object.entries(bal).filter(([, v]) => v < 0).map(([n, v]) => [n, -v]).sort((a, b) => b[1] - a[1]);
  const cre = Object.entries(bal).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const out = []; let i = 0, j = 0;
  while (i < deb.length && j < cre.length) {
    const x = Math.min(deb[i][1], cre[j][1]);
    if (x > 0) out.push([deb[i][0], cre[j][0], x]);
    deb[i][1] -= x; cre[j][1] -= x;
    if (deb[i][1] <= 0) i++; if (cre[j][1] <= 0) j++;
  }
  return out;
}
function viewCash(v) {
  const list = S.cash.slice().sort((a, b) => (b.at || 0) - (a.at || 0));
  const total = list.filter((c) => c.kind !== 'settle').reduce((s, c) => s + (c.amount || 0), 0);
  const bal = balances(); const tr = fewerTransfers(bal,settle(bal));
  const rows = NAMES.map((n) => [n, bal[n] || 0]).filter(([n, b]) => b !== 0 || list.some((c) => c.payer === n)).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...rows.map(([, b]) => Math.abs(b)));
  v.innerHTML = `<section class="page-head"><h1>Kasse</h1>${list.length ? `<p class="muted small">Gesamt <b>${eur(total)}</b></p>` : ''}</section>
  <div class="cash-top"><button type="button" class="btn gold" id="cNew">${ICON.plus}<span>Ausgabe eintragen</span></button></div>
  ${list.length ? `<section class="two cash">
    <div class="panel"><h2>Wer zahlt wem</h2>${tr.length ? `<ul class="tr">${tr.map(([a, b, x]) => `<li>${ava(a, 'ava xs')}<b>${esc(a)}</b><span class="arr">→</span>${ava(b, 'ava xs')}<b>${esc(b)}</b><span class="amt">${eur(x)}</span><button type="button" class="btn ghost sm" data-paid="${esc(a)}|${esc(b)}|${x}">Bezahlt</button></li>`).join('')}</ul>` : `<p class="muted">${list.length ? 'Alles ausgeglichen.' : 'Noch keine Ausgaben.'}</p>`}</div>
    <div class="panel"><h2>Kontostand</h2>${rows.length ? `<ul class="bal">${rows.map(([n, b]) => `<li>${ava(n, 'ava xs')}<span class="n">${esc(n)}</span><span class="bbar"><i class="${b < 0 ? 'neg' : 'pos'}" style="width:${Math.abs(b) / max * 50}%"></i></span><b class="${b < 0 ? 'neg' : b > 0 ? 'pos' : ''}">${b > 0 ? '+' : ''}${eur(b)}</b></li>`).join('')}</ul>` : '<p class="muted">–</p>'}</div>
  </section>` : '<p class="muted">Noch keine Ausgaben.</p>'}
  ${list.length ? `<h2 class="sec-h">Einträge</h2><ul class="cash-list">${list.map(cashRow).join('')}</ul>` : ''}`;
  $('#cNew').onclick = () => cashForm(null);
  v.onclick = async (e) => {
    const p = e.target.closest('[data-paid]');
    if (p) {
      const [a, b, x] = p.dataset.paid.split('|');
      return confirmDlg('Als bezahlt eintragen?', `${esc(a)} hat ${esc(b)} ${eur(+x)} überwiesen.`, 'Eintragen', async () => {
        const c = { title: 'Ausgleich', amount: +x, payer: a, for: [b], kind: 'settle' };
        try { await S.store.put('cash', null, { ...c, by: S.me, at: Date.now() }, { who: S.me, action: 'cash-add', after: cashSnap(c) }, false); closeDlg(); toast('Eingetragen.'); } catch { toast('Nicht gespeichert.', true); }
      });
    }
    const r = e.target.closest('[data-cash]'); if (r) { const c = S.cash.find((x) => x.id === r.dataset.cash); if (c) cashForm(c); }
  };
}
function cashRow(c) {
  const f = c.for || []; const all = f.length === NAMES.length;
  const out = NAMES.filter((n) => !f.includes(n));
  return `<li><button type="button" class="ce ${c.kind === 'settle' ? 'settle' : ''}" data-cash="${esc(c.id)}">
    <span class="ce-amt">${eur(c.amount)}</span>
    <span class="ce-main"><b>${esc(c.title)}</b><span class="muted small">${ava(c.payer, 'ava xs')}${esc(c.payer)} ${c.kind === 'settle' ? 'an ' + f.map(esc).join(', ') : `hat bezahlt · für ${all ? 'alle' : f.length <= 4 ? f.map(esc).join(', ') : f.length + ' Leute'}${!all && out.length && out.length <= 4 ? ` (ohne ${out.map(esc).join(', ')})` : ''}`} · ${ago(c.at)}</span></span></button></li>`;
}
function cashForm(c) {
  const sel = new Set(c ? c.for || [] : NAMES);
  const settleKind = c && c.kind === 'settle';
  openDlg(`<form class="dlg-form" id="caForm">
    <button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${c ? (settleKind ? 'Ausgleich' : 'Ausgabe bearbeiten') : 'Ausgabe eintragen'}</h2>${c ? `<p class="muted small">Eingetragen von ${esc(c.by)} · ${ago(c.at)}</p>` : ''}
    <div class="grid3"><div style="grid-column:span 2"><label for="caTitle">Wofür?</label><input id="caTitle" maxlength="60" required value="${esc(c ? c.title : '')}"></div>
    <div><label for="caAmt">Betrag (€)</label><input id="caAmt" inputmode="decimal" required value="${c ? (c.amount / 100).toFixed(2).replace('.', ',') : ''}"></div></div>
    <label for="caPayer">Bezahlt von</label><select id="caPayer">${NAMES.map((n) => `<option ${n === (c ? c.payer : S.me) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
    <label>${settleKind ? 'An' : 'Für wen'} <span class="sel-tools"><button type="button" class="link sm" data-all>alle</button> <button type="button" class="link sm" data-none>keiner</button></span></label>
    <div class="pick-names">${NAMES.map((n) => `<button type="button" class="pn ${sel.has(n) ? 'on' : ''}" data-for="${esc(n)}" aria-pressed="${sel.has(n)}">${ava(n, 'ava xs')}${esc(n)}</button>`).join('')}</div>
    ${!settleKind && (S.ev.extra?.orga || c?.parts || c?.dkk) ? `<details class="lan"><summary>Abweichende Anteile</summary>
      <label>Aufteilung<select id="caHow"><option value="equal">Gleichmäßig</option><option value="weight">Gewichte</option><option value="fixed" ${c?.parts?'selected':''}>Teilbeträge in Euro</option></select></label>
      ${NAMES.map((n,i)=>`<label>${esc(n)}<input id="part${i}" inputmode="decimal" value="${c?.parts&&c.for.includes(n)?esc(c.parts[c.for.indexOf(n)]/100):''}"></label>`).join('')}
      <p>Nur ausgewählte Personen zählen. Bei Gewichten zum Beispiel 2 und 1 eingeben.</p></details>` : ''}
    <p class="muted small" id="caShare"></p><p class="err" id="caErr" role="alert"></p>
    <div class="dlg-actions">${c ? '<button type="button" class="btn danger" id="caDel">Löschen</button>' : ''}<span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  const share = () => { if ($('#caHow') && $('#caHow').value!=='equal') {$('#caShare').textContent='Individuelle Anteile';return} const a = parseEur($('#caAmt').value); $('#caShare').textContent = a && sel.size ? `${sel.size} ${sel.size === 1 ? 'Person' : 'Personen'} · je ${eur(Math.round(a / sel.size))}` : ''; };
  const paint = () => { $('#dlgBody .pick-names').querySelectorAll('[data-for]').forEach((b) => { const on = sel.has(b.dataset.for); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); share(); };
  $('#caAmt').oninput = share; if($('#caHow'))$('#caHow').onchange=share; share();
  $('#dlgBody .pick-names').onclick = (e) => { const b = e.target.closest('[data-for]'); if (!b) return; const n = b.dataset.for; sel.has(n) ? sel.delete(n) : sel.add(n); paint(); };
  $('#dlgBody [data-all]').onclick = () => { NAMES.forEach((n) => sel.add(n)); paint(); };
  $('#dlgBody [data-none]').onclick = () => { sel.clear(); paint(); };
  $('#caForm').onsubmit = async (e) => {
    e.preventDefault();
    const amount = parseEur($('#caAmt').value);
    if (!amount) { $('#caErr').textContent = 'Bitte einen Betrag eingeben, z. B. 23,50'; return; }
    if (!sel.size) { $('#caErr').textContent = 'Mindestens eine Person auswählen.'; return; }
    const nu = { title: $('#caTitle').value.trim(), amount, payer: $('#caPayer').value, for: NAMES.filter((n) => sel.has(n)), kind: c ? c.kind || 'expense' : 'expense' };
    if ($('#caHow')) {
      const mode=$('#caHow').value
      try {nu.parts=mode==='equal'?null:splitCash(amount,nu.for.map(n=>parseEur($('#part'+NAMES.indexOf(n)).value)),mode==='fixed')}
      catch(err){$('#caErr').textContent=err.message;return}
    }
    if (!nu.title) return;
    try { await S.store.put('cash', c ? c.id : null, c ? nu : { ...nu, by: S.me, at: Date.now() }, { who: S.me, action: c ? 'cash-edit' : 'cash-add', before: c ? cashSnap(c) : null, after: cashSnap(nu) }, !!c); closeDlg(); toast('Gespeichert.'); }
    catch { toast('Nicht gespeichert.', true); }
  };
  if (c) $('#caDel').onclick = () => confirmDlg('Eintrag löschen?', `„${esc(c.title)}“ über ${eur(c.amount)} wird aus der Kasse entfernt.`, 'Löschen',
    async () => { try { await S.store.del('cash', c.id, { who: S.me, action: 'cash-del', before: cashSnap(c) }); closeDlg(); } catch { toast('Nicht gelöscht.', true); } }, () => cashForm(c));
}

// ---------- pYo-Score-Challenge (Rechenlogik in challenge.mjs, Einstellungen in config.js) ----------
const CHS = CH.settings(CFG.challenge);
// der LP-Verlauf auf der Rangliste zeigt während der Challenge nur deren Zeitraum
const COMP_START = CHS.start, COMP_END = CHS.end;
const compOn = () => { const n = Date.now(); return n >= COMP_START && !(S.stats && S.stats.phase === 'lan'); };
const chQ = () => (S.chQ === 'f' ? 'f' : 's');
const chState = () => { const n = Date.now(); return n < CHS.start ? 'pre' : n < CHS.end ? 'run' : 'done'; };
const chAt = (t) => { const b = CH.berlin(t); return b.mi ? `${p2(b.h)}:${p2(b.mi)}` : String(b.h); };
const chDate = (t, o) => new Date(t).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', ...(o || { day: 'numeric', month: 'numeric', year: 'numeric' }) });
const chPct = (w, g) => (g ? (Math.round(w / g * 1000) / 10).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %' : '–');
const chDec = (x, n = 1) => x.toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n });
const chSd = (x) => (Math.abs(x) < 0.005 ? '±0,00' : (x > 0 ? '+' : '−') + CH.fmtScore(Math.abs(x)));
let chMemo = { k: null, v: null };
function chPlayers() {
  const d = S.ch || {}, P = d.p || {}, main = d.main || {};
  const k = (d.updatedAt || 0) + '|' + NAMES.join(',') + '|' + JSON.stringify(S.fun.riot || {});
  if (chMemo.k === k) return chMemo.v;
  const v = NAMES.map((n) => { const rid = main[n] || riotOf(n), e = (rid && P[rid]) || {}; return rid ? { n, rid, list: CH.decode(e.m), cur: e.cur || null, peak: e.peak || {} } : null; }).filter(Boolean);
  chMemo = { k, v }; return v;
}
// aktueller Rang: aus der Challenge (nach dem Ende eingefroren), sonst aus dem normalen Abgleich
function chRank(p, q) {
  if (p && p.cur) return p.cur[q] || null;
  const a = p && S.stats && S.stats.accounts && S.stats.accounts[p.rid]; return a ? (q === 'f' ? a.flex : a.solo) : null;
}
const chTier = (r) => `<span class="tier" style="--tc:${TIER_C[(r || {}).tier] || '#5c5b57'}">${esc(rankTxt(r))}</span>`;
// Rangliste jetzt und zum Beginn des heutigen Tages (deutsche Zeit) für die Pfeile
function chStand(q) {
  const P = chPlayers(), now = Date.now(), st = CH.standings(P, q, CHS);
  const cut = Math.min(CH.berlinMidnight(now), CH.berlinMidnight(CHS.end - 1));
  const prev = now > CHS.start && cut > CHS.start ? CH.standings(P, q, CHS, cut) : null;
  const pm = {}; if (prev) for (const r of prev.rows) pm[r.n] = r;
  for (const r of st.rows) { r.prev = prev ? pm[r.n] || null : null; r.p = P.find((x) => x.n === r.n); }
  return st;
}
function chCdTxt() {
  const now = Date.now(), to = now < CHS.start ? CHS.start : now < CHS.end ? CHS.end : 0;
  if (!to) return 'beendet';
  const x = Math.max(0, Math.floor((to - now) / 1000));
  return `${Math.floor(x / 86400)}T ${p2(Math.floor(x / 3600) % 24)}:${p2(Math.floor(x / 60) % 60)}:${p2(x % 60)}`;
}
const chCd = () => `<span class="comp-cd" data-ccd>${chCdTxt()}</span>`;
setInterval(() => {
  const board = $('#view .challenge');
  if (board && board.dataset.phase !== chState() && !dlg().open) render(true);
  document.querySelectorAll('[data-ccd]').forEach(e => { e.textContent = chCdTxt(); });
}, 1000);
// Banner auf der Rangliste
function compBanner() {
  const state = chState(), lead = (q) => { const r = CH.standings(chPlayers(), q, CHS).ranked[0]; return `${CH.QUEUE_NAME[q]}: ${r ? `<b>${esc(r.n)}</b> ${CH.fmtScore(r.score)}` : '–'}`; };
  const sub = state === 'pre' ? `Start in ${chCd()} · ${chDate(CHS.start, { day: 'numeric', month: 'numeric' })} um ${chAt(CHS.start)} Uhr`
    : state === 'run' ? `Ende in ${chCd()} · ${lead('s')} · ${lead('f')}` : `${S.ch && S.ch.frozen ? 'Endstand' : 'Beendet'} · ${lead('s')} · ${lead('f')}`;
  return `<a class="comp-ban" href="#challenge"><span class="comp-ico">${ICON.trophy}</span><span class="comp-t"><b>pYo-Score-Challenge</b><small>${sub}</small></span><span class="comp-go">Zur Challenge ›</span></a>`;
}
const chMedal = (pl) => (pl === 1 ? ' g1' : pl === 2 ? ' g2' : pl === 3 ? ' g3' : '');
const chStreak = (s) => (s > 0 ? `<b class="pos">${s} S</b>` : s < 0 ? `<b class="neg">${-s} N</b>` : '<span class="muted">–</span>');
const chDots = (l) => `<span class="ch-dots" aria-label="Letzte ${l.length} Spiele: ${l.map((w) => (w ? 'S' : 'N')).join(' ')}">${l.map((w) => `<i class="${w ? 'w' : 'l'}"></i>`).join('')}</span>`;
function chDelta(r) {
  const p = r.prev;
  if (!p) return '<span class="ch-d muted">–</span>';
  if (r.q && !p.q) return '<span class="ch-d new" title="Seit heute qualifiziert">NEU</span>';
  const sd = r.score - p.score, sdt = r.g !== p.g ? `<small class="${sd > 0 ? 'pos' : sd < 0 ? 'neg' : ''}">${chSd(sd)}</small>` : '';
  if (r.q) { const d = p.place - r.place; return `<span class="ch-d ${d > 0 ? 'up' : d < 0 ? 'down' : ''}" title="Gestern Platz ${p.place}">${d > 0 ? '▲ ' + d : d < 0 ? '▼ ' + -d : '='}${sdt}</span>`; }
  return `<span class="ch-d" title="Spiele seit heute 0 Uhr">${r.g - p.g ? '+' + (r.g - p.g) + ' Sp.' : '<span class="muted">–</span>'}${sdt}</span>`;
}
// Das Podium auf „Heute“ und die vorläufige Tabelle nutzen dieselben Regeln.
// Die echten Qualifikationsgrenzen gelten weiterhin für Punkte, Dialog und Auszeichnungen.
function chPreview(players, q, state, st) {
  if (state !== 'run' || st.ranked.length || CHS.min <= 1) return [];
  return CH.standings(players, q, { ...CHS, min: 1 }).ranked;
}
const chArrow = '<svg class="ch-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const chMeter = r => `<span class="ch-meter" aria-hidden="true"><i style="width:${Math.min(100, 100 * r.g / Math.max(1, CHS.min))}%"></i></span>`;
function chPersonal(r, q, state) {
  if (!r || state === 'pre' || S.guest) return '';
  const gap = r.missing === 1 ? '1 Spiel' : `${r.missing} Spiele`;
  const title = r.q ? `Platz ${r.place}` : state === 'done' ? 'Nicht qualifiziert' : `Noch ${gap}`;
  const sub = r.q ? `${CH.fmtScore(r.score)} pYo Score · ${r.g} Spiele` : `${r.g} von ${CHS.min} Spielen zur Qualifikation`;
  return `<button type="button" class="ch-own" data-chp="${esc(r.n)}">
    <span class="ch-own-label">Dein Stand · ${CH.QUEUE_NAME[q]}</span>
    <strong>${title}</strong><span class="ch-own-sub">${sub}</span>
    ${r.q ? '' : chMeter(r)}${chArrow}
  </button>`;
}
function chRow(r, q, previewPlace) {
  const me = r.n === S.me, place = r.q ? r.place : previewPlace;
  const score = CH.fmtScore(r.score), rate = chPct(r.w, r.g);
  const recent = r.last10.map(w => w ? 'Sieg' : 'Niederlage').join(', ');
  return `<button type="button" class="ch-row${r.q ? chMedal(place) : ' open'}${me ? ' ch-me' : ''}" data-chp="${esc(r.n)}">
    ${place ? `<span class="ch-pl"><span class="vh">${r.q ? 'Platz' : 'Vorläufiger Platz'} </span>${place}</span>` : ''}
    <span class="ch-who">${ava(r.n)}<span class="ch-nm">
      <span class="ch-name"><b>${esc(r.n)}</b>${me ? '<em>Du</em>' : ''}</span>
      <small>${esc(rankTxt(chRank(r.p, q)))}</small>
    </span></span>
    <span class="ch-sc"><span class="vh">${r.q ? '' : 'vorläufiger '}pYo Score </span>${score}</span>
    <span class="ch-games">${r.g}${r.q ? '' : `<small> / ${CHS.min}</small>${chMeter(r)}`}<span class="vh"> Spiele</span></span>
    <span class="ch-record"><span class="pos">${r.w} S</span><span class="neg">${r.l} N</span></span>
    <span class="ch-wr"><span class="vh">Winrate </span>${rate}</span>
    <span class="ch-form" title="${recent}"><span class="vh">Letzte Spiele ${recent}</span>${leagueForm(r.last10)}</span>
    <span class="ch-change"><span class="vh">Seit gestern </span>${chDelta(r)}</span>
    ${chArrow}
  </button>`;
}
function chTable(rows, q, kind, preview = []) {
  if (!rows.length) return '';
  const open = kind === 'open', ranked = kind === 'ranked', done = chState() === 'done';
  const heading = ranked ? 'Rangliste' : open ? (done ? 'Nicht qualifiziert' : 'In der Qualifikation') : 'Vorläufige Rangliste';
  const note = ranked ? '' : open ? (done ? `Weniger als ${CHS.min} Spiele` : `Vorläufige Scores · ab ${CHS.min} Spielen in der Rangliste`)
    : `Ab ${CHS.min} Spielen zählt dein Score für die Rangliste.`;
  return `<section class="ch-board${open ? ' ch-open' : ''}" aria-label="${heading}">
    <div class="ch-title"><h2>${heading}</h2>${note ? `<span>${note}</span>` : ''}</div>
    <div class="ch-head" aria-hidden="true">
      ${open ? '' : '<span>#</span>'}<span class="ch-who">Spieler</span><span class="ch-sc">pYo Score</span>
      <span class="ch-games">Spiele</span><span class="ch-record">Siege / Niederlagen</span>
      <span class="ch-wr">Winrate</span><span class="ch-form">Letzte 10</span><span class="ch-change">Seit gestern</span>
    </div>
    ${rows.map((r, i) => chRow(r, q, preview[i]?.place)).join('')}
  </section>`;
}

function chHow() {
  const examples = [[50,31],[100,60],[200,116]];
  return `<div class="dlg-form ch-how"><button type="button" class="x" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Regeln &amp; Score</h2>
    <h3>Wann zählt mein Score?</h3>
    <p>Ab <b>${CHS.min} Spielen</b> bist du qualifiziert. Solo/Duo und Flex werden getrennt gewertet. Bis zur ersten Qualifikation zeigt die Tabelle die vorläufige Reihenfolge. Danach stehen alle übrigen Spieler nach Anzahl ihrer Spiele unter der Rangliste.</p>
    <h3>Wie wird gerechnet?</h3>
    <p>Dein pYo Score ist eine gewichtete Winrate. Du startest rechnerisch mit ${CHS.vw} Siegen und ${CHS.vg - CHS.vw} Niederlagen. Je mehr du spielst, desto stärker zählt deine tatsächliche Winrate. Dein Rang und deine LP haben keinen Einfluss.</p>
    <p class="ch-formula">pYo Score = (Siege + ${CHS.vw}) ÷ (Spiele + ${CHS.vg}) × 100</p>
    <table class="ct ch-ex"><caption>Beispiele</caption><thead><tr><th>Spiele</th><th>Siege</th><th>Winrate</th><th>Score</th></tr></thead><tbody>
      ${examples.map(([g, w]) => `<tr><td>${g}</td><td>${w}</td><td>${chPct(w,g)}</td><td><b>${CH.fmtScore(CH.score(w,g,CHS))}</b></td></tr>`).join('')}</tbody></table>
    <p>Bei gleichem ungerundetem Score liegt vorn, wer mehr Spiele hat. Sind auch die gleich, teilt ihr euch den Platz.</p>
    <h3>Welche Spiele zählen?</h3>
    <ul class="ch-rules">
      <li>Ranked-Spiele auf deinem Hauptaccount ab ${chDate(CHS.start)} um ${chAt(CHS.start)} Uhr. Das letzte Spiel muss am ${chDate(CHS.end)} vor ${chAt(CHS.end)} Uhr beginnen. Es darf später enden.</li>
      <li>Remakes, Normals, ARAM, Arena, Custom- und Botspiele zählen nicht. Eine frühe Aufgabe zählt als Niederlage.</li>
      <li>Nach Ablauf werden ausstehende Spiele nachgetragen. Danach steht die Rangliste fest.</li>
    </ul>
    <p class="ch-quote">Möge derjenige gewinnen, der seine vier zufälligen Mitspieler am besten kompensieren kann.</p>
  </div>`;
}

function chAwardVal(a) {
  if (a.v == null) return '';
  if (a.fmt === 'score') return CH.fmtScore(a.v) + ' Punkte';
  if (a.fmt === 'rank') return rankTxt(a.extra);
  if (a.fmt === 'games') return a.v + (a.v === 1 ? ' Spiel' : ' Spiele');
  if (a.fmt === 'wins') return a.v + ' Siege in Folge';
  if (a.fmt === 'losses') return a.v + ' Niederlagen in Folge';
  if (a.fmt === 'avg') return chDec(a.v) + ' pro Spiel';
  if (a.fmt === 'kda') return chDec(a.v, 2) + ' KDA';
  if (a.fmt === 'share') return Math.round(a.v * 100) + ' % ' + champName(a.extra);
  return String(a.v);
}
function chHof(st, q) {
  const peaks = Object.fromEntries(chPlayers().map((p) => [p.n, p.peak && p.peak[q]]));
  const allAwards=CH.awards(st,peaks,CHS)
  const list=['chosen','elo','grind','unstop','kda','gepaeck','hard','otp','social'].map(id=>allAwards.find(a=>a.id===id)).filter(Boolean).map(a=>a.id==='chosen'?{...a,t:'Höchster pYo-Score',d:'Beste gewichtete Winrate'}:a);
  return `<details class="frame ch-hof"${S.chHof ? ' open' : ''}><summary><h2>Hall of Fame &amp; Shame <small>${list.filter(a => a.who.length).length} von ${list.length} vergeben</small></h2></summary>
    <div class="ch-hof-g">${list.map((a) => `<div class="ch-aw${a.who.length ? '' : ' none'}"><span class="ch-aw-e" aria-hidden="true">${a.e}</span><div><b>${esc(a.t)}</b><small>${esc(a.d)}</small>
      ${a.who.length ? `<span class="ch-aw-w">${a.who.map((n) => `<span class="st-n">${ava(n, 'ava xs')}${esc(n)}</span>`).join('')}</span><span class="ch-aw-v">${esc(chAwardVal(a))}</span>` : '<span class="ch-aw-v muted">noch offen</span>'}</div></div>`).join('')}</div>
    <p class="muted small">Leistungswerte (KDA, Assists, Champion-Anteil, Hardstuck) erst ab ${CHS.min} Spielen. Der Elo-König zählt den höchsten Rang, den der Abgleich während der Challenge gesehen hat. Kein Einfluss auf die Wertung.</p></details>`;
}
function leagueNumbers(cards) {
  return `<div class="ar league-numbers"><dl class="ar-kpis">${cards.map(([label,value,note])=>
    `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd><small>${esc(note)}</small></div>`
  ).join('')}</dl></div>`
}
function leagueForm(seq) {
  const games=seq.slice(-10)
  return `<span class="league-form" aria-label="Letzte ${games.length} Spiele, neuestes rechts">${games.map(w=>`<i class="${w?'win':'loss'}" title="${w?'Sieg':'Niederlage'}">${w?'S':'N'}</i>`).join('')}</span>`
}
function viewChallenge(v) {
  const q = chQ(), st = chStand(q), state = chState(), d = S.ch || {};
  const players = chPlayers(), preview = chPreview(players, q, state, st);
  const byName = new Map(st.rows.map(r => [r.n, r]));
  const playing = st.open.filter(r => r.g), waiting = st.open.filter(r => !r.g);
  const mine = byName.get(S.me);
  const active = st.rows.filter(r=>r.g>0);
  const games = new Set(players.flatMap(p=>p.list.filter(m=>m.q===q&&m.t>=CHS.start&&m.t<CHS.end).map(m=>m.id)));
  const champions = new Set(active.flatMap(r=>r.champs.map(c=>c.c).filter(Boolean)));
  const leaders = st.ranked.length ? st.ranked : preview;
  const leader = leaders[0];
  const shared = leaders.filter(r=>r.place===1);
  const metrics = active.length ? leagueNumbers([
    ['Spiele',games.size.toLocaleString('de-DE'),active.length+' aktive Spieler'],
    [st.ranked.length?'Bester pYo Score':'Vorläufiger Bestwert',leader?CH.fmtScore(leader.score):'–',shared.length>1?shared.length+' Spieler gleichauf':leader?.n||'Noch offen'],
    ['Champions',champions.size,CH.QUEUE_NAME[q]],
    ['Qualifiziert',st.ranked.length+' / '+st.rows.length,'Ab '+CHS.min+' Spielen']
  ]) : '';
  const date = t => chDate(t, {day:'2-digit', month:'2-digit', year:'numeric'});
  const dates = chAt(CHS.start) === chAt(CHS.end)
    ? `${date(CHS.start)} – ${date(CHS.end)} · jeweils ${chAt(CHS.end)} Uhr`
    : `${date(CHS.start)}, ${chAt(CHS.start)} Uhr – ${date(CHS.end)}, ${chAt(CHS.end)} Uhr`;
  const time = state === 'done' ? (d.frozen ? 'Endstand' : 'Beendet · Abgleich läuft')
    : `${state === 'pre' ? 'Start in' : 'Noch'} ${chCd()}`;
  const updated = d.updatedAt ? `<span class="ch-sync">Stand ${chDate(d.updatedAt, { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' })} Uhr</span>` : '';
  const empty = !S.ch ? 'Die Wertung wird geladen …' : state === 'pre' ? 'Die Rangliste öffnet zum Start der Challenge.'
    : !st.rows.length ? 'Für die Challenge sind noch keine Hauptaccounts erfasst.'
    : state === 'done' ? 'In dieser Wertung gab es keine Spiele.' : `Noch keine Spiele in ${CH.QUEUE_NAME[q]}.`;
  const board = preview.length
    ? chTable(preview.map(r => byName.get(r.n)), q, 'preview', preview)
    : chTable(st.ranked, q, 'ranked') + chTable(playing, q, 'open');
  v.innerHTML = `<div class="challenge" data-phase="${state}">
    <header class="ch-banner">
      <div class="ch-intro">
        <h1><i>pYo</i> Challenge</h1>
        <p>${dates}</p>
        <div class="ch-actions"><span class="ch-time">${ICON.clock}${time}</span>
          <button type="button" class="ch-help" data-chinfo aria-haspopup="dialog">Regeln &amp; Score</button>
        </div>
      </div>
      ${chPersonal(mine, q, state)}
    </header>
    <div class="ch-tools">
      <div class="ch-q" role="group" aria-label="Wertung">${['s','f'].map(k => `<button type="button" data-chq="${k}" aria-pressed="${q === k}" class="${q === k ? 'on' : ''}">${CH.QUEUE_NAME[k]}</button>`).join('')}</div>
      <a class="league-jump" href="#statistik/ch/${q==='s'?'solo':'flex'}">Statistik ${chArrow}</a>
      ${updated}
    </div>
    ${metrics}
    ${board || `<p class="ch-empty" role="status">${ICON.trophy}${empty}</p>`}
    ${waiting.length ? `<details class="ch-wait"${S.chWait ? ' open' : ''}><summary>Noch ohne Spiel <span>${waiting.length}</span></summary>
      <div>${waiting.map(r => `<button type="button" data-chp="${esc(r.n)}">${ava(r.n,'ava sm')}${esc(r.n)}${chArrow}</button>`).join('')}</div></details>` : ''}
    ${chHof(st, q)}
  </div>`;
  const wait = v.querySelector('.ch-wait');
  if (wait) wait.ontoggle = () => { if (wait.isConnected) S.chWait = wait.open; };
  v.querySelector('.ch-hof').ontoggle = e => { if (e.target.isConnected) S.chHof = e.target.open; };
  v.onclick = e => {
    const b = e.target.closest('[data-chq]');
    if (b) {
      if (q !== b.dataset.chq) {
        S.chQ = b.dataset.chq;
        render(true);
        v.querySelector('.ch-q .on').focus({preventScroll:true});
      }
      return;
    }
    if (e.target.closest('[data-chinfo]')) {
      openDlg(chHow());
      $('#dlgBody [data-close]').onclick = closeDlg;
      return;
    }
    const r = e.target.closest('[data-chp]');
    if (r) { S.chDq = q; chDlg(r.dataset.chp); }
  };
}

// Score-Verlauf als Liniendiagramm (x = Spiele, y = Score), mit Zeiger-Anzeige
function chChart(r, leader) {
  const pts = [[CHS.start, 0, CH.score(0, 0, CHS)], ...r.series];
  const W = 560, H = 220, L = 40, R = 12, T = 14, B = 28;
  const ys = pts.map((p) => p[2]).concat(leader ? [leader.score] : []);
  let y0 = Math.min(48, ...ys), y1 = Math.max(52, ...ys); const pad = (y1 - y0) * 0.12; y0 = Math.floor(y0 - pad); y1 = Math.ceil(y1 + pad);
  const maxX = Math.max(CHS.min, r.g), X = (x) => L + x / maxX * (W - L - R), Y = (y) => T + (y1 - y) / (y1 - y0) * (H - T - B);
  const step = niceStep(y1 - y0, 4); let grid = '';
  for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) grid += `<line x1="${L}" x2="${W - R}" y1="${Y(y)}" y2="${Y(y)}"${y === 50 ? ' class="zero"' : ''}/><text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`;
  const xs = Math.max(1, niceStep(maxX, 5)); for (let x = 0; x <= maxX; x += xs) grid += `<text x="${X(x)}" y="${H - 8}" text-anchor="middle">${x}</text>`;
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[1]).toFixed(1)} ${Y(p[2]).toFixed(1)}`).join('');
  return `<svg class="ch-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Entwicklung des pYo Scores über die Spiele">
    <g class="grid">${grid}</g>
    <line class="ch-min" x1="${X(CHS.min)}" x2="${X(CHS.min)}" y1="${T}" y2="${H - B}"/><text class="ch-min-t" x="${X(CHS.min) - 4}" y="${T + 10}" text-anchor="end">Quali</text>
    ${leader && leader.n !== r.n ? `<line class="ch-lead" x1="${L}" x2="${W - R}" y1="${Y(leader.score)}" y2="${Y(leader.score)}"/><text class="ch-lead-t" x="${W - R}" y="${Y(leader.score) - 4}" text-anchor="end">Platz 1: ${esc(leader.n)} ${CH.fmtScore(leader.score)}</text>` : ''}
    <path class="ch-line" d="${line}"/>
    ${r.g ? `<circle class="ch-end" cx="${X(r.g)}" cy="${Y(r.score)}" r="4"/>` : ''}
    <g class="ch-tip"><line y1="${T}" y2="${H - B}"/><circle r="5"/><rect rx="2" height="34"/><text class="a"></text><text class="b"></text></g>
  </svg>`;
}
function bindChChart(svg, r) {
  if (!svg || !r.g) return;
  const pts = [[CHS.start, 0, CH.score(0, 0, CHS), null], ...r.series], vb = svg.viewBox.baseVal, L = 40, R = 12, maxX = Math.max(CHS.min, r.g);
  const tip = svg.querySelector('.ch-tip'), path = svg.querySelector('.ch-line').getAttribute('d').slice(1).split('L').map((s) => s.split(' ').map(Number));
  const show = (ev) => {
    const b = svg.getBoundingClientRect(), x = (ev.clientX - b.left) / b.width * vb.width;
    const g = Math.max(0, Math.min(r.g, Math.round((x - L) / (vb.width - L - R) * maxX))), i = Math.min(pts.length - 1, g), [px, py] = path[i], p = pts[i];
    tip.classList.add('on'); tip.querySelector('line').setAttribute('x1', px); tip.querySelector('line').setAttribute('x2', px);
    const c = tip.querySelector('circle'); c.setAttribute('cx', px); c.setAttribute('cy', py);
    const a = tip.querySelector('.a'), bt = tip.querySelector('.b');
    a.textContent = i ? `Spiel ${p[1]} · ${p[3] ? 'Sieg' : 'Niederlage'}` : 'Start'; bt.textContent = `${CH.fmtScore(p[2])}${i ? ' · ' + chDate(p[0], { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}`;
    const w = Math.max(a.getComputedTextLength(), bt.getComputedTextLength()) + 14, rx = px + w + 10 > vb.width - R ? px - w - 8 : px + 8, ry = Math.max(4, Math.min(py - 40, vb.height - 70));
    const rc = tip.querySelector('rect'); rc.setAttribute('x', rx); rc.setAttribute('y', ry); rc.setAttribute('width', w);
    a.setAttribute('x', rx + 7); a.setAttribute('y', ry + 14); bt.setAttribute('x', rx + 7); bt.setAttribute('y', ry + 28);
  };
  svg.addEventListener('pointermove', show); svg.addEventListener('pointerdown', show);
  svg.addEventListener('pointerleave', () => { tip.classList.remove('on'); });
}
function chDlg(n) {
  const q = S.chDq || chQ(), st = chStand(q), r = st.rows.find((x) => x.n === n); if (!r) return;
  const leader = st.ranked[0] || null, second = st.ranked.find((x) => x.n !== n) || null;
  let need;
  if (leader && r.place === 1) {
    const k = CH.lossesToLose(r, second, CHS), tie = st.ranked.filter((x) => x.place === 1).length > 1;
    need = tie ? 'Du teilst dir Platz 1. Ein Sieg mehr und du bist allein vorn.' : `Du bist auf Platz 1. ${k == null ? 'Niemand ist hinter dir qualifiziert.' : k <= 1 ? 'Schon eine Niederlage kann dich Platz 1 kosten.' : `Du kannst dir ${k - 1} Niederlage${k - 1 === 1 ? '' : 'n'} in Folge leisten, bevor ${esc(second.n)} vorbeizieht.`}`;
  } else {
    const k = CH.winsNeeded(r, leader, CHS);
    need = !leader ? (r.q ? 'Noch ist niemand außer dir qualifiziert.' : `Noch ist niemand qualifiziert. ${r.missing === 1 ? 'Dir fehlt 1 Spiel' : `Dir fehlen ${r.missing} Spiele`} zur Qualifikation.`)
      : k == null ? 'Rechnerisch nicht erreichbar.' : `<b class="ch-need">${k === 1 ? "1 Sieg" : `${k} Siege in Folge`}</b> bräuchtest du, um ${esc(leader.n)} (${CH.fmtScore(leader.score)}) zu überholen${!r.q ? `, die ${r.missing} fehlenden Spiele zur Qualifikation eingerechnet` : ''}. Danach hättest du ${CH.fmtScore(CH.score(r.w + k, r.g + k, CHS))} Punkte.`;
  }
  const tile = (b, s, cls = '') => `<div class="ch-t ${cls}"><b>${b}</b><small>${s}</small></div>`;
  openDlg(`<div class="dlg-form ch-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${ava(n, 'ava sm')} ${esc(n)}</h2>
    <div class="ch-dlg-top">${chTier(chRank(r.p, q))}<div class="seg">${[['s', 'Solo/Duo'], ['f', 'Flex']].map(([k, t]) => `<button type="button" data-dq="${k}" class="${q === k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
    <div class="ch-tiles">
      ${tile(r.q ? r.place + '.' : `${r.g}/${CHS.min}`, r.q ? 'Platz' : 'noch nicht qualifiziert', r.q ? chMedal(r.place) : '')}
      ${tile(r.g ? CH.fmtScore(r.score) : '–', r.q ? 'pYo Score' : 'pYo Score (vorläufig)', 'sc')}
      ${tile(chPct(r.w, r.g), 'Winrate')}
      ${tile(`${r.g}<small> · ${r.w} S · ${r.l} N</small>`, 'Spiele')}
      ${tile(r.best != null ? CH.fmtScore(r.best) : '–', 'bester Score seit Quali')}
      ${tile(r.g ? chDec(r.kda, 2) : '–', r.g ? `KDA · Ø ${chDec(r.k / r.g)} / ${chDec(r.d / r.g)} / ${chDec(r.a / r.g)}` : 'KDA')}
      ${tile(chStreak(r.streak), 'aktuelle Serie')}
      ${tile(`<span class="pos">${r.maxW}</span> / <span class="neg">${r.maxL}</span>`, 'längste Sieges- / Niederlagenserie')}
    </div>
    ${r.g ? `<div class="ch-breakdown"><span>Letzte ${r.last10.length} ${r.last10.length === 1 ? 'Partie' : 'Partien'} ${chDots(r.last10)}</span><span>Seit gestern ${chDelta(r)}</span></div>` : ''}
    ${chState() === 'run' ? `<div class="ch-need-box"><h3>${r.place === 1 ? 'Platz 1 verteidigen' : 'Was brauche ich für Platz 1?'}</h3><p>${need}</p>${leader && r.place !== 1 ? '<p class="muted small">Die Rechnung setzt voraus, dass der Erste nicht weiterspielt.</p>' : ''}</div>` : ''}
    <h3>Score-Verlauf</h3>${r.g ? chChart(r, leader) : '<p class="muted small">Noch keine Spiele in dieser Queue.</p>'}
    ${r.champs.length ? `<h3>Meistgespielte Champions</h3><table class="ct"><thead><tr><th>Champion</th><th>Spiele</th><th>Winrate</th><th>KDA</th></tr></thead><tbody>
      ${r.champs.slice(0, 8).map((c) => `<tr><td>${champIcon(c.c, 'ci sm')} ${esc(champName(c.c))}</td><td>${c.g}</td><td><span class="wr" style="--w:${pct(c.w, c.g)}%">${chPct(c.w, c.g)}</span></td><td>${kdaOf(c.k, c.d, c.a)}</td></tr>`).join('')}</tbody></table>` : ''}
    ${r.recent.length ? `<h3>Letzte ${r.recent.length} Spiele</h3><ul class="ch-recent">${r.recent.map((m) => `<li class="${m.w ? 'w' : 'l'}"><b>${m.w ? 'S' : 'N'}</b>${champIcon(m.c, 'ci sm')}<span>${esc(champName(m.c))}</span><span class="kda">${m.k} / ${m.d} / ${m.a}</span><small>${chDate(m.t, { weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })}</small></li>`).join('')}</ul>` : ''}
  </div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#dlgBody .ch-dlg-top .seg').onclick = (e) => { const b = e.target.closest('[data-dq]'); if (b) { S.chDq = b.dataset.dq; chDlg(n); } };
  bindChChart($('#dlgBody .ch-chart'), r);
}

// ---------- Community-Grundlage: Event, Funktionsschalter, Profile ----------
// Vertrauensmodell (von Nicolas so gewählt): wie der Rest der Seite prüft die Seite selbst, wer was darf.
// Firestore kennt nur das Gruppenpasswort, nicht die einzelne Person.
S.ev = EV.eventCfg(null); S.prof = {};
const isAdmin = () => S.me === ADMIN && !S.guest && !S.normalView;
let idMemo = { k: '', v: null };
const ids = () => { const k = NAMES.join('|'); if (idMemo.k !== k) idMemo = { k, v: EV.idMap(NAMES) }; return idMemo.v; };
const idOf = (n) => ids().byName[n];
const nameOf = (id) => ids().byId[id];
const profOf = (n) => EV.cleanProfile(S.prof[idOf(n)]);
// Bereich offen: Schalter, „alle sichtbar“ oder eine geplante Runde ist gestartet/ausgewertet
const featOn = (id) => id==="h2h" ? !S.guest : !!(S.ev.features[id] || roadOpen(S.ev,id) || S.ev.allOpen || (id === 'power' && liveRound('pr')) || (id === 'cards' && liveRound('cards')));
const featVisible = (id) => featOn(id) || isAdmin();
const featPreview = (id) => !featOn(id) && isAdmin();
const previewBar = (id) => featPreview(id) ? `<p class="cm-prev">${ICON.lock} Admin-Vorschau · Für die Gruppe gesperrt <a href="#admin">Verwalten</a></p>` : '';
const roleChip = (id, cls = '') => (id ? `<span class="role-chip ${cls}">${esc(EV.roleName(id))}</span>` : '');
function lockedView(v, id) {
  const f = EV.FEATURES.find((x) => x.id === id);
  v.innerHTML = `<section class="page-head"><h1>${esc(f.t)}</h1></section>
    <section class="frame cm-locked"><span class="cm-lock">${ICON.lock}</span><h2>Noch gesperrt</h2><p>${esc(f.d)}</p><p class="muted small"><a href="#community">Zurück zur Community</a></p></section>`;
}
function viewCommunity(v) {
  const tiles = EV.FEATURES.filter(f=>['cards','power'].includes(f.id)).map((f) => {
    const on = featOn(f.id), see = featVisible(f.id);
    return `<${see ? `a href="#${f.route}"` : 'div'} class="frame cm-tile${on ? '' : ' off'}"><span class="cm-st">${on ? 'Offen' : isAdmin() ? 'Vorschau' : 'Gesperrt'}</span><h2>${esc(f.t)}</h2><p>${esc(f.d)}</p>${see ? '<span class="cm-go">Öffnen ›</span>' : ''}</${see ? 'a' : 'div'}>`;
  }).join('');
  v.innerHTML = `<section class="page-head"><h1>Community</h1></section>
    <div class="cm-grid">${tiles}</div>
    <section class="frame cm-me"><h2>Dein Spielerprofil</h2>
      ${profSummary(S.me)}<button type="button" class="btn ghost sm" id="cmProf">Profil bearbeiten</button>${isAdmin() ? ' <a class="btn ghost sm" href="#admin">Admin-Einstellungen</a>' : ''}</section>`;
  $('#cmProf').onclick = () => playerProfileDlg(S.me);
}
function profSummary(n) {
  const p = profOf(n);
  return `<div class="cm-ps">${ava(n, 'ava')}<div><b>${esc(n)}</b>${p.flag ? ` <span class="flag">${p.flag}</span>` : ''}${p.nick ? ` <i class="muted">„${esc(p.nick)}“</i>` : ''}
    <div class="cm-roles">${p.main ? roleChip(p.main, 'main') : '<span class="muted small">Keine Hauptrolle</span>'}${roleChip(p.second)}${p.fill ? '<span class="role-chip">Fill</span>' : ''}</div></div></div>`;
}
function playerProfileDlg(n) {
  if (n !== S.me && !isAdmin()) return;
  const p = profOf(n);
  const opt = (sel, none) => `<option value="">${none}</option>` + EV.ROLES.map((r) => `<option value="${r.id}"${sel === r.id ? ' selected' : ''}>${esc(r.t)}</option>`).join('');
  const box = (name, list) => EV.ROLES.map((r) => `<label class="chk"><input type="checkbox" name="${name}" value="${r.id}"${list.includes(r.id) ? ' checked' : ''}> ${esc(r.t)}</label>`).join('');
  openDlg(`<form class="dlg-form" id="ppForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Spielerprofil · ${esc(n)}</h2>
    <div class="row2"><div><label for="ppMain">Hauptrolle</label><select id="ppMain">${opt(p.main, '– keine –')}</select></div>
      <div><label for="ppSec">Nebenrolle</label><select id="ppSec">${opt(p.second, '– keine –')}</select></div></div>
    <label class="chk"><input type="checkbox" id="ppFill"${p.fill ? ' checked' : ''}> Ich spiele auch Fill</label>
    <label>Weitere Rollen, die gehen</label><div class="chks">${box('also', p.also)}</div>
    <label>Rollen, die ich auf keinen Fall spiele</label><div class="chks">${box('no', p.no)}</div>
    <div class="row2"><div><label for="ppFlag">Flagge <span class="opt">optional</span></label><select id="ppFlag"><option value="">– keine –</option>${EV.FLAGS.map((f) => `<option${p.flag === f ? ' selected' : ''}>${f}</option>`).join('')}</select></div>
      <div><label for="ppNick">Spitzname <span class="opt">optional, max. 24 Zeichen</span></label><input id="ppNick" maxlength="24" value="${esc(p.nick)}" autocomplete="off"></div></div>
    <label class="chk"><input type="checkbox" id="ppFun"${p.hideFun ? ' checked' : ''}> Fun-Werte auf meiner Karte ausblenden</label>
    <p class="err" id="ppErr"></p>
    <div class="dlg-actions"><span class="sp"></span><button class="btn gold" type="submit">Speichern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#ppForm').onsubmit = async (e) => {
    e.preventDefault();
    const vals = (name) => [...document.querySelectorAll(`#ppForm input[name=${name}]:checked`)].map((x) => x.value);
    const raw = { main: $('#ppMain').value, second: $('#ppSec').value, fill: $('#ppFill').checked, also: vals('also'), no: vals('no'), flag: $('#ppFlag').value, nick: $('#ppNick').value, hideFun: $('#ppFun').checked };
    const errs = EV.profileErrors(raw); if (errs.length) { $('#ppErr').textContent = errs.join(' '); return; }
    const clean = EV.cleanProfile(raw), id = idOf(n), btn = e.submitter || $('#ppForm .btn.gold');
    btn.disabled = true;
    try { await S.store.put('meta', 'profiles', { p: { [id]: { ...clean, name: n, at: Date.now(), by: S.me } } }); S.prof = { ...S.prof, [id]: { ...clean, name: n } }; closeDlg(); toast('Profil gespeichert.'); render(true); }
    catch { $('#ppErr').textContent = 'Speichern fehlgeschlagen. Bitte noch einmal versuchen.'; btn.disabled = false; }
  };
}
function viewAdmin(v) {
  if (!isAdmin()) { location.hash = '#community'; return; }
  const E = S.ev;
  v.innerHTML = `<section class="page-head"><h1>Admin</h1><p class="muted small"><b>${esc(E.id)}</b> · ${esc(E.tz)}</p></section>
    <section class="frame adm"><h2>Funktionen freischalten</h2>
      <p class="muted small">Ausgeschaltete Bereiche siehst nur du als Vorschau. Die Freigabe startet keine Runde.</p>
      ${EV.FEATURES.filter(f=>!['market','h2h'].includes(f.id)).map((f) => `<label class="adm-sw"><input type="checkbox" data-feat="${f.id}"${E.features[f.id] ? ' checked' : ''}><span><b>${esc(f.t)}</b><small>${esc(f.d)}</small></span></label>`).join('')}
      <label class="adm-sw all"><input type="checkbox" data-all${E.allOpen ? ' checked' : ''}><span><b>Alle Bereiche sofort verfügbar</b><small>Fristen und Abstimmungen bleiben bestehen.</small></span></label>
      <p class="muted small" id="admSt"></p></section>
    <section class="frame adm"><h2>Rechte</h2><p class="small">Die Website prüft die Rollen im Browser. Der Server prüft nur das Gruppenpasswort.</p></section>
    <section class="frame adm"><h2>Runden verwalten</h2><p class="small"><a href="#power-ranking">Power Rankings</a> · <a href="#spielerkarten">Spielerkarten und Team of the LAN</a></p></section>
    ${picAdmin()}`;
  v.onclick = (e) => { const b = e.target.closest('[data-pic]'); if (b) picDlg(b.dataset.pic); };
  v.onchange = async (e) => {
    const f = e.target.closest('[data-feat]'), all = e.target.closest('[data-all]'); if (!f && !all) return;
    const patch = f ? { features: { [f.dataset.feat]: f.checked } } : { allOpen: all.checked };
    e.target.disabled = true; $('#admSt').textContent = 'Speichere …';
    try { await S.store.put('meta', 'event', { ...patch, id: S.ev.id, at: Date.now(), by: S.me }, { who: S.me, action: 'event-feature', text: f ? `${EV.FEATURES.find((x) => x.id === f.dataset.feat).t}: ${f.checked ? 'an' : 'aus'}` : `Alle Bereiche sichtbar: ${all.checked ? 'an' : 'aus'}` }); $('#admSt').textContent = 'Gespeichert.'; }
    catch { e.target.checked = !e.target.checked; $('#admSt').textContent = 'Speichern fehlgeschlagen.'; }
    e.target.disabled = false;
  };
}

// ---------- Etappe 2: Power Rankings und Spielerkarten ----------
// Rechte wie überall auf der Seite: die Seite selbst prüft (Option c). Jede Person schreibt ihren Stimmzettel bzw. ihre
// Kartenbewertungen in ein eigenes Dokument (meta/prb-<runde>-<id>, meta/cr-<runde>-<id>). Die Seite lädt fremde
// Dokumente nur beim Auswerten und zeigt nie einzelne Stimmen an, auch dem Admin nicht.
S.pr = {}; S.cards = {}; S.bank = {}; S.pics = {}; S.mine = {}; S.prOrder = {}; S.prStart = {}; S.prTried = {};
const CARD = CM.cardCfg(CFG.cards);
const PI = {
  grip: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></g></svg>',
  cu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const fmtDT = (t) => new Date(t).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr';
const fmtD = (t) => new Date(t).toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const dec1 = (x) => (x == null ? '–' : x.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
const randTok = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => b.toString(16).padStart(2, '0')).join('');
const RK = { pr: { doc: 'pr', pre: 'prb', t: 'Power Ranking', tpl: CM.PR_TEMPLATES, route: 'power-ranking' }, cards: { doc: 'cards', pre: 'cr', t: 'Spielerkarten', tpl: CM.CARD_TEMPLATES, route: 'spielerkarten' } };
const rdata = (k) => (k === 'pr' ? S.pr : S.cards) || {};
const rounds = (k) => CM.roundList(rdata(k).rounds).filter((r) => r && r.status);
const rState = (r) => CM.roundState(r, Date.now());
const liveRound = (k) => rounds(k).some((r) => ['open', 'closed', 'published', 'archived'].includes(rState(r)));
const openRound = (k) => rounds(k).find((r) => rState(r) === 'open');
const membersOf = (r) => (r.members && r.members.length ? r.members : NAMES.map(idOf));
const myDocId = (k, rid) => `${RK[k].pre}-${rid}-${idOf(S.me)}`;
const progN = (r) => Object.values(r.prog || {}).filter(Boolean).length;

// nur das eigene Dokument einer Runde beobachten
const mineSubs = {};
function watchMine(k, rid) {
  const id = myDocId(k, rid);
  if (!mineSubs[id]) {
    mineSubs[id] = 'x';
    S.store.onDoc('meta', id, (x) => {
      const sig = x ? JSON.stringify([x.final, CM.ms(x.finalAt), !!x.skip, k === 'cards' ? x.r : 0]) : '-';
      const first = !(id in S.mine); S.mine[id] = x || {};
      if ((first || sig !== mineSubs[id]) && !dlg().open && !S.prDrag && [RK[k].route].includes(route())) render(true);
      mineSubs[id] = sig;
    }, () => { S.mine[id] = S.mine[id] || {}; });
  }
  return S.mine[id];
}

// automatische Schritte (jeder angemeldete Browser darf sie anstoßen, Transaktion verhindert Doppelungen)
function roundAuto(k) {
  if (S.guest || !S.me || !S.store || !S.store.tx) return;
  for (const r of rounds(k)) {
    const st = rState(r);
    if ((st === 'open' || st === 'closed') && !(r.members && r.members.length) && !S.prTried['m' + k + r.id]) {
      S.prTried['m' + k + r.id] = 1;
      S.store.tx('meta', RK[k].doc, (d) => { const x = d && d.rounds && d.rounds[r.id]; if (!x || (x.members && x.members.length)) return null; return { rounds: { [r.id]: { members: NAMES.map(idOf) } } }; }).catch(() => {});
    }
    if (st === 'closed' && r.auto && !r.result && !S.prTried['p' + k + r.id]) { S.prTried['p' + k + r.id] = 1; publishRound(k, r.id, true).catch(() => {}); }
  }
}
async function collect(k, r) {
  const docs = {};
  await Promise.all(membersOf(r).map(async (id) => { docs[id] = await S.store.get('meta', `${RK[k].pre}-${r.id}-${id}`); }));
  return docs;
}
async function evalRound(k, r) {
  const R = { ...r, members: membersOf(r) }, docs = await collect(k, R);
  if (k === 'pr') { const res = CM.prResult(R, docs); return { k, res, ok: res.ok, packed: CM.packPr(res) }; }
  const res = CM.cardResult(R, docs, CARD);
  return { k, res, ok: true, packed: CM.packCards(res), raters: Object.values(docs).filter((d) => d && d.r && Object.keys(d.r).length).length };
}
async function publishRound(k, rid, auto) {
  const r = rounds(k).find((x) => x.id === rid);
  if (!r || rState(r) !== 'closed' || r.result) return { done: false };
  const e = await evalRound(k, r);
  if (!e.ok) return { done: false, e };
  const done = await S.store.tx('meta', RK[k].doc, (d) => {
    const x = d && d.rounds && d.rounds[rid];
    if (!x || x.result || x.status !== 'planned' || Date.now() < x.close) return null;
    return { rounds: { [rid]: { status: 'published', result: e.packed, members: membersOf(r), publishedAt: Date.now(), publishedBy: auto ? 'automatisch' : S.me } } };
  }, { who: auto ? 'Auswertung' : S.me, action: k + '-round', text: `hat ${k === 'pr' ? 'das Power Ranking' : 'die Spielerkarten'} „${r.name}“ veröffentlicht` });
  return { done, e };
}

// ---------- Kartenfotos der Gruppe und öffentliche Team-Porträts ----------
const picLoad = {};
function dataToUrl(d) {
  try { const [h, b] = d.split(','); const bin = atob(b), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return URL.createObjectURL(new Blob([u], { type: h.slice(5).split(';')[0] })); } catch { return d; }
}
// Das private Kartenfoto bleibt im bestehenden Speicher. Für den alten Stand
// verwenden wir den Ausschnitt aus dem bereits geladenen Teamfoto lokal.
const TEAM_PORTRAIT_AT = Date.parse('2026-12-20T13:51:00Z');
// Öffentliches Team-Motiv nur als Vorgabe. Ein selbst gewähltes oder
// ausdrücklich entferntes Kartenfoto hat auch nach dem Neuladen Vorrang.
async function profilePic(id, record) {
  const name = nameOf(id);
  // Lasses altes Standardfoto ablösen. Eigene Fotos und Löschungen bleiben erhalten.
  const oldTeamPhoto = name === 'Lasse' && record?.by !== name && record?.d !== null &&
    !(record?.at >= Date.parse('2026-12-22T22:00:00Z'));
  if (teamArt.has(name) && (record == null || oldTeamPhoto)) return teamArt.get(name);
  if (id === idOf('Timmy') && !(record?.at >= TEAM_PORTRAIT_AT) && record?.d !== null) {
    const im = $('#crewBan .crew-src');
    try {
      if (!im.complete) await im.decode();
      if (im.naturalWidth === 1672 && im.naturalHeight === 941) {
        const cv = document.createElement('canvas');
        cv.width = 84; cv.height = 112;
        cv.getContext('2d').drawImage(im, 469, 220, cv.width, cv.height, 0, 0, cv.width, cv.height);
        return cv.toDataURL('image/png');
      }
    } catch { /* Bei einem Bildfehler das vorhandene Kartenfoto nutzen. */ }
  }
  return record?.d ? dataToUrl(record.d) : null;
}
function loadPics(list) {
  if (S.guest || !S.store || !S.store.get) return;
  const need = list.filter((id) => !(id in S.pics) && !picLoad[id]);
  if (!need.length) return;
  Promise.all(need.map(async (id) => {
    picLoad[id] = 1;
    try { const x = await S.store.get('meta', 'pic-' + id); S.pics[id] = await profilePic(id, x); } catch { S.pics[id] = null; }
    picLoad[id] = 0;
  })).then(() => {
    const badge = $('#dlgBody .arrival-badge');
    if (badge && !S.guest && need.includes(idOf(S.me))) badge.innerHTML = picAva(S.me,'ava lg');
    if (!dlg().open && !S.prDrag && ['power-ranking', 'spielerkarten', 'spieler', 'admin', 'duell'].includes(route())) render(true);
  });
}
const picAva = (n, cls = 'ava') => { const u = S.pics[idOf(n)]; return u ? `<span class="${cls} pic" style="--c:${colorOf(n)};background-image:url('${u}')"></span>` : ava(n, cls); };

// ---------- Rundenverwaltung (Admin), gemeinsam für beide Bereiche ----------
function roundAdmin(k) {
  if (!isAdmin()) return '';
  const L = rounds(k);
  const btn = (a, t, cls = 'ghost') => `<button type="button" class="btn ${cls} sm" data-rd="${a}">${t}</button>`;
  const row = (r) => {
    const st = rState(r);
    const acts = {
      draft: btn('edit', 'Bearbeiten') + (k === 'pr' ? btn('preview', 'Vorschau') : '') + btn('plan', 'Planen', 'gold') + btn('del', 'Löschen', 'danger'),
      planned: btn('edit', 'Bearbeiten') + btn('opennow', 'Sofort öffnen') + btn('todraft', 'Zurück zu Entwurf'),
      open: btn('extend', 'Frist verlängern') + btn('cancel', 'Abbrechen', 'danger'),
      closed: btn('check', 'Prüfen und veröffentlichen', 'gold') + btn('extend', 'Frist verlängern') + btn('cancel', 'Verwerfen', 'danger'),
      published: btn('archive', 'Archivieren'),
    }[st] || '';
    return `<li class="rd-row st-${st}" data-rid="${esc(r.id)}"><div><span class="rd-st">${CM.ROUND_LABEL[st]}</span> <b>${esc(r.name)}</b>
      <small class="muted">${Number.isFinite(r.open) ? fmtD(r.open) + ' – ' + fmtD(r.close) : 'ohne Zeitfenster'} · min. ${r.min || 5} Bewertungen${r.auto ? ' · automatisch veröffentlichen' : ''}${r.members ? ' · ' + r.members.length + ' Teilnehmer' : ''}${st === 'open' || st === 'closed' ? ' · ' + progN(r) + ' fertig' : ''}</small></div>
      <div class="rd-acts">${acts}</div></li>`;
  };
  return `<section class="frame adm rd-adm" data-k="${k}"><h2>${k === 'pr' ? 'Runden verwalten' : 'Bewertungsrunden verwalten'} <small class="muted">nur für dich</small></h2>
    <p class="muted small">Geplante Runden öffnen und schließen automatisch. Zum Start wird der Bereich für alle sichtbar.</p>
    ${L.length ? `<ul class="rd-list">${L.map(row).join('')}</ul>` : '<p class="muted small">Noch keine Runde angelegt.</p>'}
    <div class="rd-new">${btn('new', 'Neue Runde', 'gold')}</div><p class="small" data-rdst aria-live="polite"></p>
    ${k === 'cards' ? tolAdmin() : ''}</section>`;
}
function tolAdmin() {
  const T = S.cards.tol || {};
  return `<h3>Team of the LAN</h3><p class="muted small">Sonderedition nach der LAN. Ändert keine Bewertungen, nur das Aussehen der Karte.</p>
    <div class="chks tol-chks">${NAMES.map((n) => `<label class="chk"><input type="checkbox" data-tol="${idOf(n)}"${T[idOf(n)] ? ' checked' : ''}> ${esc(n)}</label>`).join('')}</div>`;
}
function bindRoundAdmin(v) {
  v.querySelectorAll('.rd-adm').forEach((box) => {
    const k = box.dataset.k, st = box.querySelector('[data-rdst]');
    const say = (t) => { st.textContent = t; };
    const save = async (rid, patch, text) => {
      try { await S.store.put('meta', RK[k].doc, { rounds: { [rid]: patch } }, text ? { who: S.me, action: k + '-round', text } : null); say('Gespeichert.'); }
      catch { say('Speichern fehlgeschlagen.'); }
    };
    box.onchange = async (e) => {
      const t = e.target.closest('[data-tol]'); if (!t) return;
      t.disabled = true;
      try { await S.store.put('meta', 'cards', { tol: { [t.dataset.tol]: t.checked } }, { who: S.me, action: 'cards-round', text: `hat ${nameOf(t.dataset.tol)} ${t.checked ? 'ins' : 'aus dem'} Team of the LAN ${t.checked ? 'gewählt' : 'genommen'}` }); }
      catch { t.checked = !t.checked; say('Speichern fehlgeschlagen.'); }
      t.disabled = false;
    };
    box.onclick = async (e) => {
      const b = e.target.closest('[data-rd]'); if (!b) return;
      const a = b.dataset.rd, rowEl = b.closest('[data-rid]'), rid = rowEl ? rowEl.dataset.rid : null;
      const r = rounds(k).find((x) => x.id === rid);
      if (a === 'new') return roundForm(k, null);
      if (!r) return;
      if (a === 'edit') return roundForm(k, r);
      if (a === 'preview') { S.prPreview = r.id; delete S.prOrder[r.id]; location.hash = '#power-ranking'; return render(); }
      if (a === 'plan') {
        const err = CM.roundErrors(r); if (err.length) return say(err.join(' '));
        if (r.open <= Date.now()) return say('Der Beginn liegt in der Vergangenheit. Stell ihn neu ein oder nimm „Sofort öffnen“ nach dem Planen.');
        return save(rid, { status: 'planned' }, `hat „${r.name}“ geplant (${fmtD(r.open)} – ${fmtD(r.close)})`);
      }
      if (a === 'todraft') return save(rid, { status: 'draft' }, `hat „${r.name}“ zurück in den Entwurf genommen`);
      if (a === 'opennow') {
        if (r.close <= Date.now() + 60000) return say('Die Frist ist zu nah. Bitte zuerst die Frist verschieben.');
        return confirmDlg(`„${esc(r.name)}“ jetzt öffnen?`, 'Die Runde startet sofort und der Bereich wird für alle sichtbar.', 'Jetzt öffnen', async () => { closeDlg(); await save(rid, { status: 'planned', open: Date.now(), members: NAMES.map(idOf) }, `hat „${r.name}“ sofort geöffnet`); });
      }
      if (a === 'extend') return extendDlg(k, r);
      if (a === 'cancel') return confirmDlg(`„${esc(r.name)}“ ${rState(r) === 'open' ? 'abbrechen' : 'verwerfen'}?`, 'Die Runde wird ohne Ergebnis beendet. Abgegebene Stimmen werden nicht ausgewertet. Für einen neuen Versuch legst du eine neue Runde an.', rState(r) === 'open' ? 'Abbrechen' : 'Verwerfen', async () => { closeDlg(); await save(rid, { status: 'cancelled', cancelledAt: Date.now() }, `hat „${r.name}“ ${rState(r) === 'open' ? 'abgebrochen' : 'verworfen'}`); });
      if (a === 'archive') return save(rid, { status: 'archived' }, `hat „${r.name}“ archiviert`);
      if (a === 'del') return confirmDlg(`Entwurf „${esc(r.name)}“ löschen?`, 'Der Entwurf verschwindet. Es gab noch keine Abstimmung.', 'Löschen', async () => { closeDlg(); try { await S.store.put('meta', RK[k].doc, { rounds: { [rid]: null } }); say('Entwurf gelöscht.'); } catch { say('Löschen fehlgeschlagen.'); } });
      if (a === 'check') return checkDlg(k, r);
    };
  });
}
function roundForm(k, r) {
  const isNew = !r, st = r ? rState(r) : 'draft', tpl = RK[k].tpl;
  const tt = (a) => CM.toLocal(CM.berlinTs(...a));
  openDlg(`<form class="dlg-form" id="rdForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${isNew ? 'Neue Runde' : 'Runde bearbeiten'} · ${esc(RK[k].t)}</h2>
    ${isNew ? `<label for="rdTpl">Vorlage</label><select id="rdTpl"><option value="">– eigene Runde –</option>${tpl.map((t, i) => `<option value="${i}">${esc(t.name)}</option>`).join('')}</select>` : ''}
    <label for="rdName">Name <span class="req">Pflicht</span></label><input id="rdName" maxlength="60" value="${esc(r ? r.name : '')}" autocomplete="off">
    <div class="row2"><div><label for="rdOpen">Beginn (deutsche Zeit)</label><input type="datetime-local" id="rdOpen" value="${r ? CM.toLocal(r.open) : ''}"></div>
      <div><label for="rdClose">Frist</label><input type="datetime-local" id="rdClose" value="${r ? CM.toLocal(r.close) : ''}"></div></div>
    <div class="row2"><div><label for="rdMin">Mindestbewertungen je Spieler</label><input type="number" id="rdMin" min="1" max="20" value="${r ? r.min || 5 : 5}"></div>
      <div><label class="chk rd-auto"><input type="checkbox" id="rdAuto"${r && r.auto ? ' checked' : ''}> Nach der Frist automatisch veröffentlichen</label></div></div>
    ${st === 'planned' ? '<p class="muted small">Die Runde ist geplant. Änderungen werden im Verlauf festgehalten.</p>' : ''}
    <p class="err" id="rdErr"></p>
    <div class="dlg-actions"><button type="button" class="btn ghost" data-close>Abbrechen</button><span class="sp"></span><button class="btn gold" type="submit">${isNew ? 'Als Entwurf anlegen' : 'Speichern'}</button></div></form>`);
  $('#dlgBody').querySelectorAll('[data-close]').forEach((x) => (x.onclick = closeDlg));
  if ($('#rdTpl')) $('#rdTpl').onchange = () => { const t = tpl[+$('#rdTpl').value]; if (!t) return; $('#rdName').value = t.name; $('#rdOpen').value = tt(t.open); $('#rdClose').value = tt(t.close); };
  $('#rdForm').onsubmit = async (e) => {
    e.preventDefault();
    const x = { name: $('#rdName').value.trim(), open: CM.fromLocal($('#rdOpen').value), close: CM.fromLocal($('#rdClose').value), min: +$('#rdMin').value, auto: $('#rdAuto').checked };
    const err = CM.roundErrors(x); if (err.length) { $('#rdErr').textContent = err.join(' '); return; }
    if (st === 'planned' && x.open <= Date.now()) { $('#rdErr').textContent = 'Der Beginn muss in der Zukunft liegen.'; return; }
    const rid = r ? r.id : 'r' + Date.now().toString(36);
    const btn = e.submitter || $('#rdForm .btn.gold'); btn.disabled = true;
    try {
      await S.store.put('meta', RK[k].doc, { rounds: { [rid]: isNew ? { ...x, status: 'draft', createdAt: Date.now(), by: S.me } : x } },
        isNew ? null : st === 'planned' ? { who: S.me, action: k + '-round', text: `hat „${x.name}“ geändert (${fmtD(x.open)} – ${fmtD(x.close)})` } : null);
      closeDlg(); toast(isNew ? 'Entwurf angelegt.' : 'Gespeichert.'); render(true);
    } catch { $('#rdErr').textContent = 'Speichern fehlgeschlagen.'; btn.disabled = false; }
  };
}
function extendDlg(k, r) {
  const def = Math.max(r.close, Date.now()) + 3 * 864e5;
  openDlg(`<form class="dlg-form" id="exForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>Frist verlängern</h2><p class="muted small">„${esc(r.name)}“ · bisher ${fmtDT(r.close)}</p>
    <label for="exClose">Neue Frist (deutsche Zeit)</label><input type="datetime-local" id="exClose" value="${CM.toLocal(def)}">
    <p class="err" id="exErr"></p><div class="dlg-actions"><span class="sp"></span><button class="btn gold" type="submit">Verlängern</button></div></form>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#exForm').onsubmit = async (e) => {
    e.preventDefault();
    const c = CM.fromLocal($('#exClose').value);
    if (!(c > Date.now() + 60000) || !(c > r.close)) { $('#exErr').textContent = 'Die neue Frist muss nach der alten und in der Zukunft liegen.'; return; }
    try { await S.store.put('meta', RK[k].doc, { rounds: { [r.id]: { close: c } } }, { who: S.me, action: k + '-round', text: `hat die Frist von „${r.name}“ auf ${fmtD(c)} verlängert` }); closeDlg(); toast('Frist verlängert.'); render(true); }
    catch { $('#exErr').textContent = 'Speichern fehlgeschlagen.'; }
  };
}
async function checkDlg(k, r) {
  openDlg(`<div class="dlg-form"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button><h2>„${esc(r.name)}“ prüfen</h2><p class="muted">Zähle die Abgaben …</p></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  let e;
  try { e = await evalRound(k, r); } catch { $('#dlgBody p').textContent = 'Konnte die Abgaben nicht laden.'; return; }
  const M = membersOf(r).length;
  let body;
  if (k === 'pr') {
    const why = {}; e.res.rejected.forEach((x) => { why[x.why] = (why[x.why] || 0) + 1; });
    body = `<ul class="chk-list"><li>Gültige Rankings: <b>${e.res.valid}</b> von ${M}</li><li>Ausgesetzt: <b>${e.res.skipped}</b></li>
      ${e.res.rejected.length ? `<li>Nicht gezählt: <b>${e.res.rejected.length}</b> (${Object.entries(why).map(([w, n]) => `${n}× ${esc(CM.BALLOT_ERR[w] || w)}`).join(' ')})</li>` : ''}
      <li>Mindestens ${r.min || 5} Bewertungen je Spieler: ${e.ok ? '<b class="ok">erfüllt</b>' : `<b class="bad">bei ${e.res.short} ${e.res.short === 1 ? 'Spieler' : 'Spielern'} nicht erfüllt</b>`}</li></ul>
      ${e.ok ? '<p class="small">Die Zahlen und Plätze siehst du erst nach dem Veröffentlichen, wie alle anderen.</p>' : '<p class="small">Zu wenige Bewertungen. Du kannst die Frist verlängern oder die Runde verwerfen. Zwischenstände gibt es nicht.</p>'}`;
  } else {
    const rows = Object.values(e.res), full = rows.filter((x) => x.ovr != null).length;
    const shortA = rows.reduce((s, x) => s + CARD.attrs.filter((a) => x.a[a.id] == null).length, 0);
    body = `<ul class="chk-list"><li>Haben bewertet: <b>${e.raters}</b> von ${M}</li><li>Karten mit vollständigem OVR: <b>${full}</b> von ${M}</li><li>Werte unter der Mindestzahl (${r.min || 5}): <b>${shortA}</b> (erscheinen als „–“)</li></ul>`;
  }
  $('#dlgBody').innerHTML = `<div class="dlg-form"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button><h2>„${esc(r.name)}“ prüfen</h2>${body}
    <div class="dlg-actions"><button type="button" class="btn ghost" id="ckExt">Frist verlängern</button><span class="sp"></span>${e.ok ? '<button type="button" class="btn gold" id="ckPub">Veröffentlichen</button>' : ''}</div><p class="err" id="ckErr"></p></div>`;
  $('#dlgBody [data-close]').onclick = closeDlg;
  $('#ckExt').onclick = () => extendDlg(k, r);
  if ($('#ckPub')) $('#ckPub').onclick = async () => {
    $('#ckPub').disabled = true;
    try { const x = await publishRound(k, r.id, false); if (x.done) { closeDlg(); toast('Veröffentlicht.'); render(true); } else { $('#ckErr').textContent = 'Nicht veröffentlicht. Vielleicht war ein anderer Browser schneller. Seite neu laden.'; } }
    catch { $('#ckErr').textContent = 'Veröffentlichen fehlgeschlagen.'; $('#ckPub').disabled = false; }
  };
}

// ---------- Power Rankings ----------
const prRows = (order) => order.map((id, i) => {
  const n = nameOf(id) || id, p = profOf(n), last = i === order.length - 1;
  return `<li class="pr-row" data-id="${esc(id)}">
    <button type="button" class="pr-h" data-h aria-label="${esc(n)}, Platz ${i + 1}. Ziehen oder Pfeiltasten zum Verschieben">${PI.grip}</button>
    <b class="pr-n">${i + 1}</b>${picAva(n, 'ava sm')}<span class="pr-nm"><b>${esc(n)}</b>${p.nick ? `<small>„${esc(p.nick)}“</small>` : ''}</span>${p.main ? roleChip(p.main) : '<span class="pr-rc"></span>'}
    <span class="pr-mv"><button type="button" class="pr-b" data-mv="-1" aria-label="${esc(n)} nach oben"${i ? '' : ' disabled'}>${PI.cu}</button><button type="button" class="pr-b" data-mv="1" aria-label="${esc(n)} nach unten"${last ? ' disabled' : ''}>${PI.cd}</button>
    <select class="pr-pos" aria-label="${esc(n)} auf Platz setzen">${order.map((_, j) => `<option value="${j}"${j === i ? ' selected' : ''}>Platz ${j + 1}</option>`).join('')}</select></span></li>`;
}).join('');
function prOrderOf(r, doc, preview) {
  const M = membersOf(r), me = idOf(S.me);
  if (!S.prOrder[r.id]) {
    let base = doc.draft || doc.final || doc.start;
    if (!base) {
      base = CM.shuffle(M.filter((x) => x !== me)); S.prStart[r.id] = base;
      if (!preview) setTimeout(() => S.store.put('meta', myDocId('pr', r.id), { start: base }).catch(() => {}), 0);
    }
    S.prOrder[r.id] = CM.alignOrder(base, M, me);
  }
  return (S.prOrder[r.id] = CM.alignOrder(S.prOrder[r.id], M, me));
}
function prStatus(r, doc, order, preview) {
  if (preview) return ['', 'Vorschau: Hier wird nichts gespeichert.'];
  const M = membersOf(r), me = idOf(S.me);
  if (doc.skip) return ['ok', 'Du setzt diese Runde aus.'];
  const fin = doc.final && !CM.ballotError(doc.final, M, me);
  if (!fin) return ['', 'Noch nicht abgegeben.'];
  const changed = JSON.stringify(doc.final) !== JSON.stringify(order);
  return [changed ? 'warn' : 'ok', `Abgegeben am ${fmtDT(CM.ms(doc.finalAt) || Date.now())}.${changed ? ' Deine Änderungen sind noch nicht abgegeben, es zählt weiter die letzte Abgabe.' : ''}`];
}
function prBallot(r, preview) {
  const me = idOf(S.me), M = membersOf(r);
  const head = `<div class="pr-hd"><div><span class="pk-lbl">${esc(r.name)}${preview ? ' · Vorschau' : ''}</span><h2>Wen würdest du zuerst ins Team holen?</h2></div>
    ${Number.isFinite(r.close) ? `<div class="pr-meta"><span>Frist: <b>${fmtDT(r.close)}</b></span>${!preview && r.close > Date.now() ? `<span>noch ${openCd(r.close)}</span>` : ''}</div>` : ''}</div>`;
  if (!preview && !M.includes(me)) return `<section class="frame pr-box">${head}<p>Diese Runde lief schon, als du dazugekommen bist. Ab der nächsten Runde bist du dabei.</p></section>`;
  const doc = preview ? {} : watchMine('pr', r.id);
  if (!preview && doc === undefined) return `<section class="frame pr-box">${head}<p class="muted">Lade deinen Stimmzettel …</p></section>`;
  const order = prOrderOf(r, doc, preview), [stc, stt] = prStatus(r, doc, order, preview);
  const fin = !preview && doc.final && !CM.ballotError(doc.final, M, me), n = progN(r);
  return `<section class="frame pr-box" data-rid="${esc(r.id)}">${head}
    <p class="small">Sortiere deine Mitspieler nach Einfluss aufs 5v5. Wer wäre dein erster Pick?</p>
    ${preview ? '' : `<div class="pr-prog"><span>${n} von ${M.length} sind fertig</span><i style="--p:${Math.round(n / M.length * 100)}%"></i></div>`}
    <p class="pr-st ${stc}" id="prSt">${esc(stt)}</p>
    ${doc.skip ? '' : `<ol class="pr-list" id="prList">${prRows(order)}</ol>`}
    <div class="pr-act">
      ${doc.skip ? '<button type="button" class="btn gold" data-pa="unskip">Doch mitmachen</button>' : `<button type="button" class="btn gold" data-pa="submit">${fin ? 'Abgabe aktualisieren' : 'Ranking abgeben'}</button>${fin ? '<button type="button" class="btn ghost" data-pa="withdraw">Abgabe zurückziehen</button>' : ''}<button type="button" class="btn ghost" data-pa="skip">Diese Runde aussetzen</button>`}
      ${preview ? '<button type="button" class="btn ghost" data-pa="endprev">Vorschau beenden</button>' : ''}
      <span class="pr-save" id="prSave" aria-live="polite"></span>
    </div></section>`;
}
let prSaveT = 0;
function prDraftSave(r) {
  const el = () => $('#prSave');
  clearTimeout(prSaveT);
  if (el()) { el().textContent = 'Speichere …'; el().className = 'pr-save'; }
  prSaveT = setTimeout(async () => {
    const o = S.prOrder[r.id];
    try { await S.store.put('meta', myDocId('pr', r.id), { draft: o, draftAt: S.store.ts() }); if (el()) { el().textContent = 'Entwurf gespeichert'; el().className = 'pr-save ok'; } }
    catch { if (el()) { el().textContent = 'Speichern fehlgeschlagen'; el().className = 'pr-save bad'; } }
  }, 700);
}
function prDrag(e, list, key, done) {
  const li = e.target.closest('.pr-row'), rows = [...list.children], from = rows.indexOf(li);
  if (from < 0) return;
  e.preventDefault();
  const tops = rows.map((x) => x.offsetTop), hs = rows.map((x) => x.offsetHeight);
  const step = rows.length > 1 ? Math.abs(tops[1] - tops[0]) : hs[from];
  const y0 = e.clientY, s0 = scrollY; let to = from, lastY = e.clientY, raf = 0;
  li.classList.add('drag'); list.classList.add('dragging'); S.prDrag = true;
  const place = () => {
    const dy = lastY - y0 + (scrollY - s0);
    li.style.transform = `translateY(${dy}px)`;
    const c = tops[from] + hs[from] / 2 + dy;
    to = from;
    for (let i = 0; i < rows.length; i++) { const mid = tops[i] + hs[i] / 2; if (i < from && c < mid) { to = i; break; } if (i > from && c > mid) to = i; }
    rows.forEach((x, i) => { if (x === li) return; const sh = from < to && i > from && i <= to ? -step : from > to && i >= to && i < from ? step : 0; x.style.transform = sh ? `translateY(${sh}px)` : ''; });
  };
  const tick = () => { const m = 90, sp = lastY < m ? -12 : lastY > innerHeight - m ? 12 : 0; if (sp) { scrollBy(0, sp); place(); } raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  const mv = (ev) => { lastY = ev.clientY; place(); };
  const up = () => {
    cancelAnimationFrame(raf); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    rows.forEach((x) => { x.style.transform = ''; }); li.classList.remove('drag'); list.classList.remove('dragging'); S.prDrag = false;
    if (to !== from) done(CM.move(S.prOrder[key], from, to), li.dataset.id);
  };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function bindBallot(box, r, preview) {
  const list = box.querySelector('#prList'), key = r.id;
  const doc = () => (preview ? {} : S.mine[myDocId('pr', r.id)] || {});
  const setO = (o, id, sel) => {
    S.prOrder[key] = o; list.innerHTML = prRows(o);
    const row = list.querySelector(`[data-id="${CSS.escape(id)}"]`);
    const el = row && (row.querySelector(sel) && !row.querySelector(sel).disabled ? row.querySelector(sel) : row.querySelector('[data-h]'));
    if (el) el.focus({ preventScroll: false });
    const [c, t] = prStatus(r, doc(), o, preview); const st = $('#prSt'); if (st) { st.className = 'pr-st ' + c; st.textContent = t; }
    if (!preview) prDraftSave(r);
  };
  if (list) {
    list.onclick = (e) => { const b = e.target.closest('[data-mv]'); if (!b) return; const id = b.closest('.pr-row').dataset.id, o = S.prOrder[key], i = o.indexOf(id); setO(CM.move(o, i, i + +b.dataset.mv), id, `[data-mv="${b.dataset.mv}"]`); };
    list.onchange = (e) => { const s = e.target.closest('.pr-pos'); if (!s) return; const id = s.closest('.pr-row').dataset.id, o = S.prOrder[key]; setO(CM.move(o, o.indexOf(id), +s.value), id, '.pr-pos'); };
    list.onkeydown = (e) => { const h = e.target.closest('[data-h]'); if (!h || !['ArrowUp', 'ArrowDown'].includes(e.key)) return; e.preventDefault(); const id = h.closest('.pr-row').dataset.id, o = S.prOrder[key], i = o.indexOf(id); setO(CM.move(o, i, i + (e.key === 'ArrowUp' ? -1 : 1)), id, '[data-h]'); };
    list.onpointerdown = (e) => { const h = e.target.closest('[data-h]'); if (h && (e.button === 0 || e.pointerType !== 'mouse')) prDrag(e, list, key, (o, id) => setO(o, id, '[data-h]')); };
  }
  box.querySelector('.pr-act').onclick = async (e) => {
    const b = e.target.closest('[data-pa]'); if (!b) return;
    const a = b.dataset.pa;
    if (a === 'endprev') { S.prPreview = null; delete S.prOrder[r.id]; return render(); }
    if (preview) return toast('Vorschau: Es wird nichts gespeichert.');
    if (Date.now() >= r.close) return toast('Die Frist ist abgelaufen.', true);
    const d = doc(), M = membersOf(r), me = idOf(S.me), o = S.prOrder[r.id], tok = d.tok || randTok();
    const go = async (patch, prog, msg) => {
      b.disabled = true;
      try {
        await S.store.put('meta', myDocId('pr', r.id), { ...patch, tok });
        await S.store.put('meta', 'pr', { rounds: { [r.id]: { prog: { [tok]: prog } } } });
        toast(msg);
      } catch { toast('Speichern fehlgeschlagen. Bitte noch einmal versuchen.', true); }
      b.disabled = false; render(true);
    };
    if (a === 'submit') {
      const err = CM.ballotError(o, M, me); if (err) return toast(CM.BALLOT_ERR[err], true);
      const start = d.start || S.prStart[r.id];
      const send = () => go({ final: o, finalAt: S.store.ts(), draft: o, draftAt: S.store.ts(), skip: false }, true, 'Ranking abgegeben. Bis zur Frist kannst du es noch ändern.');
      if (start && JSON.stringify(start) === JSON.stringify(o)) return confirmDlg('Zufällige Startreihenfolge abgeben?', 'Du hast die Reihenfolge noch nicht verändert. Willst du sie wirklich genau so abgeben?', 'Trotzdem abgeben', () => { closeDlg(); send(); });
      return send();
    }
    if (a === 'withdraw') return confirmDlg('Abgabe zurückziehen?', 'Dein Ranking zählt dann nicht mehr. Bis zur Frist kannst du neu abgeben.', 'Zurückziehen', () => { closeDlg(); go({ final: null, finalAt: null }, false, 'Abgabe zurückgezogen.'); });
    if (a === 'skip') return confirmDlg('Diese Runde aussetzen?', 'Du gibst kein Ranking ab und vergibst keine Punkte. Bis zur Frist kannst du es dir anders überlegen.', 'Aussetzen', () => { closeDlg(); go({ skip: true, final: null, finalAt: null }, true, 'Du setzt diese Runde aus.'); });
    if (a === 'unskip') return go({ skip: false }, false, 'Du bist wieder dabei.');
  };
}
function prResultsHtml(pubs, selId) {
  const i = pubs.findIndex((r) => r.id === selId), r = pubs[i], prev = i > 0 ? pubs[i - 1] : null;
  const nm = (id) => nameOf(id) || (r.result.names && r.result.names[id]) || id;
  const rows = CM.withDelta(r.result.rows.map((x) => ({ ...x, place: x.p })), prev ? prev.result.rows : null).sort((a, b) => a.p - b.p || nm(a.id).localeCompare(nm(b.id)));
  const dl = (x) => (x.delta === 'new' ? '<span class="dl new">Neu</span>' : x.delta > 0 ? `<span class="dl up" title="${x.delta} ${x.delta === 1 ? 'Platz' : 'Plätze'} besser">▲ ${x.delta}</span>` : x.delta < 0 ? `<span class="dl dn" title="${-x.delta} ${x.delta === -1 ? 'Platz' : 'Plätze'} schlechter">▼ ${-x.delta}</span>` : '<span class="dl eq" title="unverändert">=</span>');
  const pod = rows.filter((x) => x.p <= 3);
  return `<section class="pr-res">
    <div class="pr-res-hd"><div><span class="pk-lbl">Ergebnis</span><h2>${esc(r.name)}</h2><span class="muted small">${r.id.startsWith('sample')?'Simuliert zum':'Veröffentlicht'} ${fmtDT(r.publishedAt)} · ${r.result.valid} Rankings</span></div>
    ${pubs.length > 1 ? `<div class="seg pr-seg">${pubs.map((x) => `<button type="button" data-prsel="${esc(x.id)}" class="${x.id === r.id ? 'on' : ''}">${esc(String(x.name).split(' – ')[0])}</button>`).join('')}</div>` : ''}</div>
    <div class="pr-pod">${pod.map((x) => `<div class="pp p${x.p}">${picAva(nm(x.id), 'ava lg')}<b class="pp-pl">${x.p}</b><span class="pp-nm">${esc(nm(x.id))}</span><span class="pp-sc">${dec1(x.s)}</span></div>`).join('')}</div>
    <div class="pr-tbl${prev ? ' has-dl' : ''}">
      <div class="pr-tr th"><span>Platz</span>${prev ? '<span>±</span>' : ''}<span>Spieler</span><span>Punkte</span><span title="Anzahl Bewertungen">Bew.</span></div>
      ${rows.map((x) => `<div class="pr-tr${nm(x.id) === S.me ? ' pr-me' : ''}"><b class="pr-pl">${x.p}</b>${prev ? dl(x) : ''}<span class="pr-who">${picAva(nm(x.id), 'ava sm')}<span>${esc(nm(x.id))}</span></span><b>${dec1(x.s)}</b><span>${x.n}</span></div>`).join('')}
    </div>
    <p class="muted small">Ø Rangpunkte · Erster Platz 100, letzter Platz 0.</p></section>`;
}
const prInfo = () => `<details class="frame pr-info"><summary>Wie wird gerechnet und wer sieht was?</summary>
  <p>Platz 1 gibt 100 Punkte, der letzte Platz 0. Dazwischen fallen die Punkte gleichmäßig. Nur abgegebene Rankings zählen zum Durchschnitt.</p>
  <p>Ergebnisse erscheinen nach der Frist, sobald alle genug Bewertungen haben (standardmäßig fünf). Bei Gleichstand teilt ihr euch den Platz.</p>
  <p>Einzelne Rankings zeigt die Seite niemandem. Mit Gruppenpasswort und Entwicklerwerkzeugen lassen sie sich aber aus der Datenbank lesen.</p></details>`;
function viewPower(v) {
  if (!featVisible('power')) return lockedView(v, 'power');
  roundAuto('pr');
  const L=rounds('pr'), pubs=isAdmin()&&S.demoPower?sampleRounds():CM.published(S.pr.rounds);
  const prevR = isAdmin() && S.prPreview ? L.find((r) => r.id === S.prPreview) : null;
  const cur = prevR || openRound('pr');
  const closed = L.filter((r) => rState(r) === 'closed');
  const next = L.filter((r) => rState(r) === 'planned').sort((a, b) => a.open - b.open)[0];
  const selId = S.prSel && pubs.some((r) => r.id === S.prSel) ? S.prSel : pubs.length ? pubs[pubs.length - 1].id : null;
  const ids4 = new Set(); if (cur) membersOf(cur).forEach((x) => ids4.add(x)); pubs.forEach((r) => r.result.rows.forEach((x) => ids4.add(x.id)));
  loadPics([...ids4]);
  v.innerHTML = `<section class="page-head"><h1>Power Rankings</h1></section>
    ${previewBar('power')}${previewTools('pr')}
    ${cur ? prBallot(cur, !!prevR) : ''}
    ${closed.map((r) => `<section class="frame pr-wait"><span class="pk-lbl">${esc(r.name)}</span><p>Abgeschlossen · ${r.auto ? 'Ergebnis, sobald alle genug Bewertungen haben.' : 'Freigabe durch Nicolas ausstehend.'}</p></section>`).join('')}
    ${!cur && next ? `<section class="frame pr-next"><span class="pk-lbl">Nächste Runde</span><h2>${esc(next.name)}</h2><p>Startet ${fmtDT(next.open)}${next.open > Date.now() ? ` · noch ${openCd(next.open)}` : ''}</p></section>` : ''}
    ${selId ? prResultsHtml(pubs, selId) : !cur && !next && !closed.length ? '<section class="frame empty-note">Noch kein Ranking ausgewertet. Bis dahin hält sich jeder für Platz 1.</section>' : ''}
    ${prInfo()}
    ${roundAdmin('pr')}`;
  bindPreview('pr');
  const box = v.querySelector('.pr-box[data-rid]'); if (box) bindBallot(box, cur, !!prevR);
  v.querySelectorAll('[data-prsel]').forEach((b) => (b.onclick = () => { S.prSel = b.dataset.prsel; render(true); }));
  bindRoundAdmin(v);
}

// ---------- Spielerkarten ----------
const TIER_COL = { legendary: '#f2c14e', elite: '#0ac8b9', gold: '#c8aa6e', silver: '#c4ccd4', bronze: '#c08457', base: '#8a8577' };
function prPlace(id) {
  const pubs = CM.published(S.pr.rounds), r = pubs[pubs.length - 1];
  const x = r && r.result.rows.find((y) => y.id === id);
  return x ? { p: x.p, name: r.name } : null;
}
function titlesOf(n) {
  const p = poll(); if (!p.released) return [];
  return awardCats().filter((c) => { const cnt = {}; Object.values(p.votes || {}).forEach((m) => { const x = m && m[c.id]; if (x) cnt[x] = (cnt[x] || 0) + 1; }); const max = Math.max(0, ...Object.values(cnt)); return max > 0 && cnt[n] === max; }).map((c) => c.t);
}
function cardData(n) {
  const id = idOf(n), p = profOf(n), pubs = CM.published(S.cards.rounds), last = pubs[pubs.length - 1], prevE = pubs[pubs.length - 2];
  const res = last && last.result && last.result[id];
  const o = res ? res.o : null, prevO = prevE && prevE.result && prevE.result[id] ? prevE.result[id].o : null;
  return { n, id, p, a: (res && res.a) || {}, an: (res && res.n) || {}, o, tier: CM.tierOf(o, CARD), f: (res && res.f) || {}, fn: (res && res.fn) || {}, ed: last ? last.name : '',
    dO: o != null && prevO != null ? o - prevO : null, tol: !!(S.cards.tol && S.cards.tol[id]), rating: !!openRound('cards') };
}
const accOf = (n) => { const a = S.stats && S.stats.accounts && S.stats.accounts[riotOf(n)]; return a || null; };
const cardArt = c => S.pics[c.id] || (teamArt.has(c.n) && mainOf(c.n) && mainArt(c.n));
function cardHtml(c, big) {
  const t = c.tier ? c.tier.id : 'base', pic = cardArt(c), pr = prPlace(c.id), acc = accOf(c.n), tl = titlesOf(c.n);
  const fun = !c.p.hideFun && CARD.fun.some((x) => c.f[x.id] != null);
  return `<article class="pc t-${t}${c.tol ? ' tol' : ''}${big ? ' pc-lg' : ''}" data-pc="${esc(c.id)}" tabindex="0" role="button" aria-pressed="false" aria-label="Spielerkarte ${esc(c.n)}, antippen zum Umdrehen" style="--c:${colorOf(c.n)};--tc:${TIER_COL[t]}">
   <div class="pc-in">
    <div class="pc-face pc-front">
      <div class="pc-art${pic ? '' : ' none'}" ${pic ? `style="background-image:url('${pic}')"` : ''}>${pic ? '' : `<span class="pc-ini">${esc(c.n.slice(0, 2).toUpperCase())}</span>`}</div>
      <div class="pc-top"><b class="pc-ovr">${c.o ?? '–'}</b><span class="pc-tier">${c.tier ? esc(c.tier.t) : c.rating ? 'Bewertung läuft' : 'Basiskarte'}</span>${c.p.main ? `<span class="pc-role">${esc(c.p.main)}</span>` : ''}${c.p.second ? `<span class="pc-role s">${esc(c.p.second)}</span>` : ''}</div>
      ${c.p.flag ? `<span class="pc-flag">${c.p.flag}</span>` : ''}${c.tol ? '<span class="pc-tol">Team of the LAN</span>' : ''}
      <div class="pc-name"><b>${esc(c.n)}</b>${c.p.nick ? `<i>„${esc(c.p.nick)}“</i>` : ''}</div>
      <ul class="pc-at">${CARD.attrs.map((x) => `<li><b>${c.a[x.id] == null ? '–' : CM.cardRound(c.a[x.id])}</b><span>${x.id}</span></li>`).join('')}</ul>
      <span class="pc-brand">pYo · DK27${c.ed ? ' · ' + esc(String(c.ed).split(' – ')[0]) : ''}</span>
    </div>
    <div class="pc-face pc-back">
      <b class="pc-bn">${esc(c.n)}</b>
      <dl class="pc-kv"><dt>OVR</dt><dd>${c.o ?? 'noch offen'}${c.dO ? ` <small>(${c.dO > 0 ? '+' : '−'}${Math.abs(c.dO)})</small>` : ''}</dd>
        <dt>Power Ranking</dt><dd>${pr ? `Platz ${pr.p}` : '–'}</dd>
        <dt>Solo/Duo</dt><dd>${acc ? esc(rankTxt(acc.solo)) : '–'}</dd><dt>Flex</dt><dd>${acc ? esc(rankTxt(acc.flex)) : '–'}</dd>
        ${tl.length ? `<dt>Titel</dt><dd>${tl.map(esc).join(', ')}</dd>` : ''}</dl>
      ${fun ? `<ul class="pc-fun">${CARD.fun.map((x) => `<li><span>${esc(x.t)}</span><b>${c.f[x.id] == null ? '–' : CM.cardRound(c.f[x.id])}</b></li>`).join('')}</ul>` : ''}
      <a class="btn ghost sm pc-det" href="#spieler/${encodeURIComponent(c.id)}">Details</a>
    </div>
   </div></article>`;
}
function bindCards(root) {
  const flip = (el) => { const on = !el.classList.contains('flip'); el.classList.toggle('flip', on); el.setAttribute('aria-pressed', on); };
  root.addEventListener('click', (e) => { if (e.target.closest('a,button,input,select')) return; const el = e.target.closest('.pc'); if (el) flip(el); });
  root.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('pc')) { e.preventDefault(); flip(e.target); } });
}
const ROLE_ORDER = Object.fromEntries(EV.ROLE_IDS.map((r, i) => [r, i]));
function viewCards(v) {
  if (!featVisible('cards')) return lockedView(v, 'cards');
  roundAuto('cards');
  const r = openRound('cards'), me = idOf(S.me);
  const doc = r && membersOf(r).includes(me) ? watchMine('cards', r.id) : null;
  const done = r && doc ? membersOf(r).filter((x) => x !== me && CM.rateState(doc.r && doc.r[x], CARD) === 'done').length : 0;
  const sort = S.cSort || 'name', rf = S.cRole || '';
  let list = NAMES.map(isAdmin()&&S.demoCards?demoCard:cardData);
  if (rf) list = list.filter((c) => c.p.main === rf || c.p.second === rf);
  const last = (x) => (x == null ? 1e9 : x);
  if (sort === 'ovr') list.sort((a, b) => (a.o == null) - (b.o == null) || (b.o || 0) - (a.o || 0) || a.n.localeCompare(b.n));
  else if (sort === 'role') list.sort((a, b) => last(ROLE_ORDER[a.p.main]) - last(ROLE_ORDER[b.p.main]) || a.n.localeCompare(b.n));
  else if (sort === 'pr') list.sort((a, b) => last((prPlace(a.id) || {}).p) - last((prPlace(b.id) || {}).p) || a.n.localeCompare(b.n));
  else list.sort((a, b) => a.n.localeCompare(b.n));
  loadPics(NAMES.map(idOf));
  const pubs = CM.published(S.cards.rounds), ed = pubs[pubs.length - 1];
  v.innerHTML = `<section class="page-head"><h1>Spielerkarten</h1>${ed ? `<p class="muted small">${esc(ed.name)}</p>` : ''}</section>
    ${previewBar('cards')}${previewTools('cards')}
    ${r ? `<section class="frame pc-scout"><div><span class="pk-lbl">${esc(r.name)}</span><h2>Scouting-Abteilung geöffnet</h2><p class="small">Frist ${fmtDT(r.close)}${r.close > Date.now() ? ` · noch ${openCd(r.close)}` : ''}${doc ? ` · du hast ${done} von ${membersOf(r).length - 1} bewertet` : ''}</p></div>${doc ? '<a class="btn gold" href="#spielerkarten/bewerten">Mitspieler bewerten</a>' : '<span class="muted small">Du bist bei dieser Runde nicht dabei.</span>'}</section>` : ''}
    <div class="pc-tools"><div class="seg" role="group" aria-label="Sortieren">${[['name', 'Name'], ['role', 'Rolle'], ['ovr', 'OVR'], ['pr', 'Ranking']].map(([k, t]) => `<button type="button" data-cs="${k}" class="${sort === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      <label class="pc-rf"><span class="vh">Rolle filtern</span><select id="cRole"><option value="">Alle Rollen</option>${EV.ROLES.map((x) => `<option value="${x.id}"${rf === x.id ? ' selected' : ''}>${esc(x.t)}</option>`).join('')}</select></label></div>
    <div class="pc-grid">${list.length ? list.map((c) => cardHtml(c)).join('') : '<p class="muted">Niemand mit dieser Rolle.</p>'}</div>
    <details class="frame pr-info"><summary>Wie entstehen die Werte?</summary>
      <p>Bewertet euch gegenseitig von 1 bis 10. „Kann ich nicht beurteilen“ zählt nicht. Ab ${CARD.min} Bewertungen gilt der Durchschnitt × 10, maximal 99.</p>
      <p>OVR = ${CARD.attrs.map((x) => `${x.w} % ${x.id}`).join(' + ')}. Gerundet, sobald alle sechs Werte vorliegen. ${CARD.tiers.slice().reverse().map((x) => `${x.t} ab ${x.min}`).join(', ')}.</p>
      <p>Fun-Werte (${CARD.fun.map((x) => x.t).join(', ')}) sind freiwillig, ausblendbar und zählen nicht zum OVR. Einzelbewertungen bleiben auf der Seite verborgen, sind aber in der gemeinsamen Datenbank gespeichert.</p></details>
    ${roundAdmin('cards')}`;
  v.querySelectorAll('[data-cs]').forEach((b) => (b.onclick = () => { S.cSort = b.dataset.cs; render(true); }));
  bindPreview('cards');
  $('#cRole').onchange = (e) => { S.cRole = e.target.value; render(true); };
  bindCards(v.querySelector('.pc-grid'));
  bindRoundAdmin(v);
}
function viewRate(v) {
  const r = openRound('cards'), me = idOf(S.me);
  const back = '<p class="crumbs"><a href="#spielerkarten">‹ Zu den Karten</a></p>';
  if (!featVisible('cards')) return lockedView(v, 'cards');
  if (!r) { v.innerHTML = `<section class="page-head">${back}<h1>Mitspieler bewerten</h1></section><section class="frame empty-note">Gerade läuft keine Bewertungsrunde.</section>`; return; }
  const M = membersOf(r);
  if (!M.includes(me)) { v.innerHTML = `<section class="page-head">${back}<h1>Mitspieler bewerten</h1></section><section class="frame empty-note">Diese Runde lief schon, als du dazugekommen bist. Ab der nächsten bist du dabei.</section>`; return; }
  const doc = watchMine('cards', r.id);
  if (doc === undefined) { v.innerHTML = `<section class="page-head">${back}<h1>Mitspieler bewerten</h1></section><p class="muted">Lade deine Bewertungen …</p>`; return; }
  const R = doc.r || {}, others = M.filter((x) => x !== me), lbl = { open: 'Offen', part: 'Teilweise', done: 'Bewertet' };
  const done = others.filter((x) => CM.rateState(R[x], CARD) === 'done').length;
  loadPics(others);
  v.innerHTML = `<section class="page-head">${back}<h1>Mitspieler bewerten</h1><p class="muted small">${esc(r.name)} · Frist ${fmtDT(r.close)}${r.close > Date.now() ? ` · noch ${openCd(r.close)}` : ''}</p></section>
    <section class="frame rt-intro"><p><b>1</b> = deutlicher Schwachpunkt · <b>5</b> = solide · <b>10</b> = herausragend in unserer Gruppe · <b>?</b> = kann ich nicht beurteilen (zählt nicht).</p>
      <p class="muted small">Pro Person gespeichert. Änderungen sind bis zur Frist möglich.</p>
      <div class="pr-prog"><span>${done} von ${others.length} bewertet</span><i style="--p:${Math.round(done / others.length * 100)}%"></i></div></section>
    <ul class="rt-list">${others.map((id) => { const n = nameOf(id) || id, st = CM.rateState(R[id], CARD); return `<li class="rt-p st-${st}"><button type="button" data-rt="${esc(id)}">${picAva(n, 'ava')}<span><b>${esc(n)}</b><small>${lbl[st]}</small></span><span class="rt-go">${st === 'open' ? 'Bewerten' : 'Ändern'} ›</span></button></li>`; }).join('')}</ul>`;
  v.querySelector('.rt-list').onclick = (e) => { const b = e.target.closest('[data-rt]'); if (b) rateDlg(r, b.dataset.rt); };
}
function rateDlg(r, tid) {
  if (Date.now() >= r.close) return toast('Die Frist ist abgelaufen.', true);
  const did = myDocId('cards', r.id), doc = S.mine[did] || {}, cur = (doc.r && doc.r[tid]) || {}, n = nameOf(tid) || tid;
  const scale = (name, val, q) => `<div class="rt-scale" role="radiogroup" aria-label="${esc(name)}">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((x) => `<label><input type="radio" name="${name}" value="${x}"${val === x ? ' checked' : ''}><span>${x}</span></label>`).join('')}${q ? `<label class="q" title="Kann ich nicht beurteilen"><input type="radio" name="${name}" value="0"${val === 0 ? ' checked' : ''}><span>?</span></label>` : ''}<button type="button" class="rt-clr" data-clr="${name}" aria-label="Auswahl löschen">×</button></div>`;
  const f = cur.f || {};
  openDlg(`<form class="dlg-form rt-dlg" id="rtForm"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${picAva(n, 'ava')} ${esc(n)} bewerten</h2>
    <p class="muted small">1 = deutlicher Schwachpunkt · 5 = solide · 10 = herausragend in unserer Gruppe · ? = kann ich nicht beurteilen</p>
    ${CARD.attrs.map((a) => `<fieldset class="rt-row"><legend><b>${esc(a.t)}</b> <span class="muted">${a.id}</span><small>${esc(a.d)}</small></legend>${scale(a.id, cur[a.id], true)}</fieldset>`).join('')}
    ${tid === idOf(S.me) || profOf(n).hideFun ? '' : `<details class="rt-fun"${CARD.fun.some((x) => f[x.id] != null) ? ' open' : ''}><summary>Fun-Werte (freiwillig, zählen nirgends mit)</summary>
      ${CARD.fun.map((a) => `<fieldset class="rt-row"><legend><b>${esc(a.t)}</b></legend>${scale('f_' + a.id, f[a.id], false)}</fieldset>`).join('')}</details>`}
    <p class="err" id="rtErr"></p>
    <div class="dlg-actions"><button type="button" class="btn ghost" data-close>Abbrechen</button><span class="sp"></span><button type="submit" class="btn ghost" data-next="0">Speichern</button><button type="submit" class="btn gold" data-next="1">Speichern &amp; weiter</button></div></form>`);
  $('#dlgBody').querySelectorAll('[data-close]').forEach((x) => (x.onclick = closeDlg));
  $('#rtForm').onclick = (e) => { const c = e.target.closest('[data-clr]'); if (c) $('#rtForm').querySelectorAll(`input[name="${c.dataset.clr}"]`).forEach((i) => { i.checked = false; }); };
  $('#rtForm').onsubmit = async (e) => {
    e.preventDefault();
    if (Date.now() >= r.close) { $('#rtErr').textContent = 'Die Frist ist abgelaufen.'; return; }
    const val = (nm) => { const c = $('#rtForm').querySelector(`input[name="${nm}"]:checked`); return c ? +c.value : null; };
    const x = {}; CARD.attrs.forEach((a) => { x[a.id] = val(a.id); });
    const fx = {}; CARD.fun.forEach((a) => { fx[a.id] = val('f_' + a.id); });
    if (tid === idOf(S.me)) { $('#rtErr').textContent = 'Selbstbewertung ist nicht vorgesehen.'; return; }
    const btns = $('#rtForm').querySelectorAll('[type=submit]'); btns.forEach((b) => { b.disabled = true; });
    const tok = doc.tok || randTok(), nx = e.submitter && e.submitter.dataset.next === '1';
    try {
      await S.store.put('meta', did, { r: { [tid]: { ...x, f: fx, at: S.store.ts() } }, tok });
      if (!doc.tok) await S.store.put('meta', 'cards', { rounds: { [r.id]: { prog: { [tok]: true } } } });
      S.mine[did] = { ...doc, tok, r: { ...(doc.r || {}), [tid]: { ...x, f: fx, at: Date.now() } } };
      toast(`${n} gespeichert.`);
      const others = membersOf(r).filter((y) => y !== idOf(S.me)), R = S.mine[did].r;
      const i = others.indexOf(tid), nxt = [...others.slice(i + 1), ...others.slice(0, i)].find((y) => CM.rateState(R[y], CARD) !== 'done');
      if (nx && nxt) rateDlg(r, nxt); else { closeDlg(); render(true); }
    } catch { $('#rtErr').textContent = 'Speichern fehlgeschlagen. Bist du online?'; btns.forEach((b) => { b.disabled = false; }); }
  };
}
function viewPlayer(v) {
  if (!featVisible('cards')) return lockedView(v, 'cards');
  const id = routeArg(), n = nameOf(id);
  if (!n) { v.innerHTML = '<section class="page-head"><p class="crumbs"><a href="#spielerkarten">‹ Alle Karten</a></p><h1>Spieler nicht gefunden</h1></section>'; return; }
  loadPics([id]);
  const c = cardData(n), own = n === S.me, acc = accOf(n);
  const eds = CM.published(S.cards.rounds).map((r) => ({ name: r.name, o: r.result[id] ? r.result[id].o : null, at: r.publishedAt }));
  const ch = (q) => { try { const st = chStand(q), row = st.rows.find((x) => x.n === n); return row && row.g ? `pYo Score ${CH.fmtScore(row.score)}${row.q ? ` · Platz ${row.place}` : ' · noch nicht qualifiziert'}` : ''; } catch { return ''; } };
  const bar = (val) => `<i class="pd-bar"><i style="width:${val == null ? 0 : Math.min(100, val)}%"></i></i>`;
  v.innerHTML = `<section class="page-head"><p class="crumbs"><a href="#spielerkarten">‹ Alle Karten</a></p><h1>${esc(n)}</h1></section>${previewBar('cards')}${previewTools('cards')}
    <div class="pd">
      <div class="pd-card">${cardHtml(c, true)}<p class="muted small">Zum Umdrehen antippen.</p>
        <div class="pd-act">
          ${featVisible('h2h') ? `<a class="btn ghost" href="#duell/${encodeURIComponent(id)}">Vergleichen</a>` : '<button type="button" class="btn ghost" disabled title="Kommt mit Head-to-Head">Vergleichen</button>'}
          <button type="button" class="btn gold" id="pdPng">Karte speichern</button>
          ${own || isAdmin() ? '<button type="button" class="btn ghost" id="pdPic">Foto ändern</button><button type="button" class="btn ghost" id="pdProf">Profil bearbeiten</button>' : ''}
        </div></div>
      <div class="pd-info">
        <section class="frame"><h2>Werte ${c.ed ? `<small class="muted">${esc(c.ed)}</small>` : ''}</h2>
          ${CARD.attrs.map((a) => `<div class="pd-at"><span><b>${a.id}</b> ${esc(a.t)}</span>${bar(c.a[a.id])}<b>${c.a[a.id] == null ? '–' : CM.cardRound(c.a[a.id])}</b><small>${c.an[a.id] || 0} Bew.</small></div>`).join('')}
          <p class="muted small">${c.o == null ? (c.rating ? 'Bewertung läuft. Der OVR erscheint, wenn alle sechs Werte genug Bewertungen haben.' : 'Noch keine veröffentlichten Werte.') : `OVR ${c.o} (${esc(c.tier.t)})${c.dO ? `, ${c.dO > 0 ? '+' : '−'}${Math.abs(c.dO)} zur vorigen Edition` : ''}.`}</p></section>
        <section class="frame"><h2>Profil</h2>${profSummary(n)}${c.tol ? '<p class="pc-tol-l">Team of the LAN</p>' : ''}</section>
        <section class="frame"><h2>Ranked</h2><dl class="pd-kv"><dt>Solo/Duo</dt><dd>${acc ? esc(rankTxt(acc.solo)) : '–'}${ch('s') ? `<small>${esc(ch('s'))}</small>` : ''}</dd><dt>Flex</dt><dd>${acc ? esc(rankTxt(acc.flex)) : '–'}${ch('f') ? `<small>${esc(ch('f'))}</small>` : ''}</dd>
          <dt>Power Ranking</dt><dd>${prPlace(id) ? `Platz ${prPlace(id).p} <small>${esc(prPlace(id).name)}</small>` : '–'}</dd>${titlesOf(n).length ? `<dt>Titel</dt><dd>${titlesOf(n).map(esc).join(', ')}</dd>` : ''}</dl></section>
        ${!c.p.hideFun && CARD.fun.some((x) => c.f[x.id] != null) ? `<section class="frame"><h2>Fun-Werte <small class="muted">zählen nirgends mit</small></h2>${CARD.fun.map((a) => `<div class="pd-at"><span>${esc(a.t)}</span>${bar(c.f[a.id])}<b>${c.f[a.id] == null ? '–' : CM.cardRound(c.f[a.id])}</b><small>${c.fn[a.id] || 0} Bew.</small></div>`).join('')}</section>` : ''}
        ${eds.length > 1 ? `<section class="frame"><h2>Editionen</h2><ul class="pd-eds">${eds.map((x) => `<li><span>${esc(x.name)}</span><b>${x.o ?? '–'}</b></li>`).join('')}</ul></section>` : ''}
      </div></div>`;
  bindCards(v.querySelector('.pd-card'));
  $('#pdPng').onclick = () => cardPng(n);
  if ($('#pdPic')) $('#pdPic').onclick = () => picDlg(n);
  if ($('#pdProf')) $('#pdProf').onclick = () => playerProfileDlg(n);
}
function picDlg(n) {
  if (n !== S.me && !isAdmin()) return;
  const id = idOf(n), cur = S.pics[id];
  openDlg(`<div class="dlg-form pic-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button><h2>Kartenfoto · ${esc(n)}</h2>
    <p class="muted small">${cur && cur === teamArt.get(n) ? 'Aktuell ist das öffentliche Team-Porträt zu sehen. ' : ''}Hier hochgeladene Fotos sind nur für die Gruppe sichtbar.</p>
    <div class="pic-crop"><canvas id="picCv" width="480" height="640" aria-label="Bildausschnitt, zum Verschieben ziehen"></canvas></div>
    <label for="picZoom">Zoom</label><input type="range" id="picZoom" min="1" max="4" step="0.01" value="1">
    <p class="err" id="picErr"></p>
    <div class="dlg-actions"><label class="btn ghost" for="picFile">Bild wählen</label><input type="file" id="picFile" accept="image/*" class="vh">${cur ? '<button type="button" class="btn danger" id="picDel">Foto entfernen</button>' : ''}<span class="sp"></span><button type="button" class="btn gold" id="picOk" disabled>Speichern</button></div></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  const cv = $('#picCv'), g = cv.getContext('2d'), W = 480, H = 640; let img = null, z = 1, ox = 0, oy = 0;
  const draw = () => {
    g.fillStyle = '#0a1428'; g.fillRect(0, 0, W, H); if (!img) return;
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight) * z, dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    ox = Math.min(0, Math.max(W - dw, ox)); oy = Math.min(0, Math.max(H - dh, oy));
    g.drawImage(img, ox, oy, dw, dh);
  };
  const setImg = (src, fresh) => { const im = new Image(); im.onload = () => { img = im; z = 1; $('#picZoom').value = 1; const s = Math.max(W / im.naturalWidth, H / im.naturalHeight); ox = (W - im.naturalWidth * s) / 2; oy = (H - im.naturalHeight * s) / 2; draw(); $('#picOk').disabled = !fresh; }; im.onerror = () => { $('#picErr').textContent = 'Das Bild konnte nicht geladen werden.'; }; im.src = src; };
  draw(); if (cur) setImg(cur, false);
  $('#picFile').onchange = (e) => { const f = e.target.files[0]; if (!f) return; if (f.size > 25e6) { $('#picErr').textContent = 'Das Bild ist zu groß.'; return; } $('#picErr').textContent = ''; setImg(URL.createObjectURL(f), true); };
  $('#picZoom').oninput = (e) => { if (!img) return; const nz = +e.target.value, cx = W / 2, cy = H / 2; ox = cx - (cx - ox) * nz / z; oy = cy - (cy - oy) * nz / z; z = nz; draw(); $('#picOk').disabled = false; };
  cv.onpointerdown = (e) => {
    if (!img) return; e.preventDefault(); cv.setPointerCapture(e.pointerId);
    const k = W / cv.clientWidth; let x0 = e.clientX, y0 = e.clientY;
    cv.onpointermove = (m) => { ox += (m.clientX - x0) * k; oy += (m.clientY - y0) * k; x0 = m.clientX; y0 = m.clientY; draw(); $('#picOk').disabled = false; };
    cv.onpointerup = cv.onpointercancel = () => { cv.onpointermove = null; };
  };
  $('#picOk').onclick = async () => {
    let d = cv.toDataURL('image/webp', 0.82); if (!d.startsWith('data:image/webp')) d = cv.toDataURL('image/jpeg', 0.85);
    if (d.length > 900000) d = cv.toDataURL('image/jpeg', 0.7);
    $('#picOk').disabled = true;
    try { await S.store.put('meta', 'pic-' + id, { d, at: Date.now(), by: S.me }, { who: S.me, action: 'pic', text: `hat das Kartenfoto von ${n} geändert` }, false); S.pics[id] = dataToUrl(d); closeDlg(); toast('Foto gespeichert.'); render(true); }
    catch { $('#picErr').textContent = 'Speichern fehlgeschlagen.'; $('#picOk').disabled = false; }
  };
  if ($('#picDel')) $('#picDel').onclick = () => confirmDlg('Foto entfernen?', teamArt.has(n) ? `Die Karte zeigt dann ${mainOf(n) ? 'den Champion' : 'Initialen'}. Das öffentliche Team-Porträt bleibt unverändert.` : 'Die Karte zeigt dann wieder Initialen. Du kannst jederzeit ein neues Foto hochladen.', 'Entfernen', async () => {
    try { await S.store.put('meta', 'pic-' + id, { d: null, at: Date.now(), by: S.me }, { who: S.me, action: 'pic', text: `hat das Kartenfoto von ${n} entfernt` }, false); S.pics[id] = null; closeDlg(); toast('Foto entfernt.'); render(true); }
    catch { toast('Entfernen fehlgeschlagen.', true); }
  }, () => picDlg(n));
}
async function cardPng(n) {
  const c = cardData(n), W = 1080, H = 1440, t = c.tier ? c.tier.id : 'base', tc = TIER_COL[t];
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  try { await Promise.all(['900 150px Cinzel', '700 84px Cinzel', '600 34px Inter', '700 40px Inter'].map((f) => document.fonts.load(f))); } catch {}
  g.fillStyle = '#030c17'; g.fillRect(0, 0, W, H);
  const M = 36, AH = 930;
  g.save(); g.beginPath(); g.rect(M, M, W - 2 * M, AH); g.clip();
  const pic = cardArt(c);
  const im = pic && await new Promise((ok) => {
    const x = new Image();
    if (pic.startsWith(DD)) x.crossOrigin = 'anonymous';
    x.onload = () => ok(x); x.onerror = () => ok(null); x.src = pic;
  });
  if (im) {
    const scale = Math.max((W - 2 * M) / im.naturalWidth, AH / im.naturalHeight);
    const dw = im.naturalWidth * scale, dh = im.naturalHeight * scale;
    g.drawImage(im, M + (W - 2 * M - dw) / 2, M + Math.min(0, (AH - dh) * 0.3), dw, dh);
  } else {
    const rg = g.createRadialGradient(W / 2, 420, 40, W / 2, 420, 520); rg.addColorStop(0, colorOf(n)); rg.addColorStop(1, '#010a13'); g.fillStyle = rg; g.fillRect(M, M, W - 2 * M, AH);
    g.fillStyle = 'rgba(240,230,210,.85)'; g.font = '900 260px Cinzel, serif'; g.textAlign = 'center'; g.fillText(n.slice(0, 2).toUpperCase(), W / 2, 560);
  }
  const fade = g.createLinearGradient(0, 520, 0, M + AH); fade.addColorStop(0, 'rgba(3,12,23,0)'); fade.addColorStop(1, 'rgba(3,12,23,1)'); g.fillStyle = fade; g.fillRect(M, 520, W - 2 * M, AH - 484);
  const top = g.createLinearGradient(0, M, 0, 380); top.addColorStop(0, 'rgba(1,10,19,.75)'); top.addColorStop(1, 'rgba(1,10,19,0)'); g.fillStyle = top; g.fillRect(M, M, W - 2 * M, 344);
  g.restore();
  g.strokeStyle = tc; g.lineWidth = 6; g.strokeRect(M - 12, M - 12, W - 2 * M + 24, H - 2 * M + 24);
  g.strokeStyle = 'rgba(240,230,210,.25)'; g.lineWidth = 2; g.strokeRect(M + 6, M + 6, W - 2 * M - 12, H - 2 * M - 12);
  g.textAlign = 'left'; g.fillStyle = tc; g.font = '900 150px Cinzel, serif'; if (c.o != null) g.fillText(String(c.o), 80, 210);
  g.font = '700 38px Inter, sans-serif'; g.fillStyle = '#f0e6d2'; g.fillText((c.tier ? c.tier.t : c.rating ? 'Bewertung läuft' : 'Basiskarte').toUpperCase(), 84, 262);
  g.font = '700 34px Inter, sans-serif'; g.fillStyle = '#a09b8c'; g.fillText([c.p.main, c.p.second].filter(Boolean).join(' · '), 84, 310);
  if (c.p.flag) { g.font = '72px sans-serif'; g.textAlign = 'right'; g.fillText(c.p.flag, W - 80, 150); }
  if (c.tol) { g.textAlign = 'right'; g.font = '700 30px Inter, sans-serif'; g.fillStyle = '#f2c14e'; g.fillText('TEAM OF THE LAN', W - 80, 210); }
  g.textAlign = 'center'; g.fillStyle = '#f0e6d2'; g.font = '700 96px Cinzel, serif'; g.fillText(n, W / 2, 1010);
  if (c.p.nick) { g.font = 'italic 500 38px Inter, sans-serif'; g.fillStyle = '#c8aa6e'; g.fillText(`„${c.p.nick}“`, W / 2, 1062); }
  CARD.attrs.forEach((a, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 230 + col * 310, y = 1170 + row * 120;
    g.fillStyle = '#f0e6d2'; g.font = '700 70px Cinzel, serif'; g.textAlign = 'right'; g.fillText(c.a[a.id] == null ? '–' : String(CM.cardRound(c.a[a.id])), x, y);
    g.fillStyle = '#a09b8c'; g.font = '700 32px Inter, sans-serif'; g.textAlign = 'left'; g.fillText(a.id, x + 18, y - 4);
  });
  g.fillStyle = 'rgba(200,170,110,.7)'; g.font = '600 26px Inter, sans-serif'; g.textAlign = 'center'; g.fillText(`pYo · Dänemark 2027${c.ed ? ' · ' + c.ed : ''}`, W / 2, H - 58);
  let url; try { url = cv.toDataURL('image/png'); } catch { return toast('Die Karte konnte nicht als Bild erzeugt werden.', true); }
  openDlg(`<div class="dlg-form png-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button><h2>Karte speichern</h2>
    <img src="${url}" alt="Spielerkarte von ${esc(n)}" class="png-prev">
    <p class="muted small">1080 × 1440 px · Lokal erstellt. Zum Speichern alternativ lange drücken oder rechtsklicken.</p>
    <div class="dlg-actions">${navigator.share ? '<button type="button" class="btn ghost" id="pngShare">Teilen</button>' : ''}<span class="sp"></span><a class="btn gold" download="pyo-karte-${esc(c.id)}.png" href="${url}">Herunterladen</a></div></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
  if ($('#pngShare')) $('#pngShare').onclick = async () => {
    try { const b = await (await fetch(url)).blob(), f = new File([b], `pyo-karte-${c.id}.png`, { type: 'image/png' }); if (navigator.canShare && !navigator.canShare({ files: [f] })) throw new Error('x'); await navigator.share({ files: [f], title: `pYo-Karte ${n}` }); }
    catch (e) { if (e && e.name !== 'AbortError') toast('Teilen geht hier nicht, nutz „Herunterladen“.', true); }
  };
}
// Admin-Übersicht der Kartenfotos
function picAdmin() {
  if (!isAdmin()) return '';
  loadPics(NAMES.map(idOf));
  return `<section class="frame adm"><h2>Kartenfotos</h2><p class="muted small">Du kannst alle Fotos ändern, Mitspieler jeweils ihr eigenes.</p>
    <ul class="pic-adm">${NAMES.map((n) => { const id = idOf(n), u = S.pics[id]; return `<li>${u === undefined ? '<span class="ava sm"></span>' : picAva(n, 'ava sm')}<span>${esc(n)}</span><small class="muted">${u === undefined ? '…' : u ? 'Foto' : teamArt.has(n) && mainOf(n) ? 'Champion' : 'Initialen'}</small><button type="button" class="btn ghost sm" data-pic="${esc(n)}">Ändern</button></li>`; }).join('')}</ul></section>`;
}

// ---------- Head-to-Head ----------
// Nur bereits synchronisierte Daten: Challenge-Zeiträume aus meta/challenge (Hauptaccounts), LAN-Woche aus stats.matches. Nie gemischt.
const H2H_P = [['recent','Weitere erfasste Spiele'],['ch', 'Gesamte Challenge'], ['30', 'Letzte 30 Tage'], ['7', 'Letzte 7 Tage'], ['lan', 'LAN-Woche'], ['custom', 'Eigener Bereich']];
const H2H_ROLE = [['', 'Alle Rollen'], ['T', 'Top'], ['J', 'Jungle'], ['M', 'Mid'], ['B', 'Bot'], ['U', 'Support']];
function h2hGames(n, src) {
  if (src === 'lan'||src==='recent') {
    const M = (S.stats && S.stats.matches && S.stats.matches[riotOf(n)]) || {};
    return Object.entries(M).map(([id, m]) => H.fromStats(id, m)).filter((x) => x.q);
  }
  const p = chPlayers().find((x) => x.n === n); return p ? p.list : [];
}
function h2hSel() {
  const [a = '', b = ''] = routeArg().split('/');
  let A = nameOf(a) || '', B = nameOf(b) || '';
  if (!a && !b && !S.h2hClr && NAMES.includes(S.me)) A = S.me;
  if (B === A) B = '';
  return [A, B];
}
const h2hGo = (A, B) => { const h = '#duell' + (A || B ? '/' + (A ? idOf(A) : '-') + (B ? '/' + idOf(B) : '') : ''); if (location.hash !== h) location.hash = h; else render(true); };
const ymd = (t) => { const b = CH.berlin(t); return `${b.y}-${p2(b.mo)}-${p2(b.d)}`; };
const ymdTs = (s, plus = 0) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? CM.berlinTs(+m[1], +m[2], +m[3] + plus, 0, 0) : NaN; };
function h2hRange() {
  const k = S.h2hP || 'recent', c = S.h2hC || {}, from = ymdTs(c.from), to = ymdTs(c.to, 1);
  if(k==='recent')return {k,src:'recent',from:0,to:Date.now()+1}
  return { k, ...H.range(k, Date.now(), { start: CHS.start, end: CHS.end }, { start: T_ARRIVE, end: T_LEAVE }, Number.isFinite(from) && Number.isFinite(to) ? { from, to } : null) };
}
const hhDT = (t) => chDate(t, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const hhN = (x, n = 1) => (x == null ? '–' : x.toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n }));
const hhPct = (x) => (x == null ? '–' : hhN(x * 100) + ' %');
const hhDots = (l) => (l.length ? `<span class="hh-dots" aria-label="Letzte ${l.length}: ${l.map((w) => (w ? 'Sieg' : 'Niederlage')).join(', ')}">${l.map((w) => `<i class="${w ? 'w' : 'l'}" aria-hidden="true">${w ? 'S' : 'N'}</i>`).join('')}</span>` : '–');
const hhDur = (s) => (s ? `${Math.floor(s / 60)}:${p2(Math.round(s % 60))}` : '–');
function viewDuel(v) {
  if (!featVisible('h2h')) return lockedView(v, 'h2h');
  const [A, B] = h2hSel(), q = S.h2hQ === 'f' ? 'f' : 's', R = h2hRange(), now = Date.now();
  loadPics([A, B].filter(Boolean).map(idOf));
  const opt = (cur, other) => `<option value="">Spieler wählen</option>${NAMES.map((n) => `<option value="${esc(n)}"${n === cur ? ' selected' : ''}${n === other ? ' disabled' : ''}>${esc(n)}</option>`).join('')}`;
  const prof = (n, side) => {
    if (!n) return `<div class="hh-p ${side} empty"><span class="ava lg"></span><b>?</b></div>`;
    const p = profOf(n);
    return `<div class="hh-p ${side}" style="--c:${colorOf(n)}">${picAva(n, 'ava lg')}<b>${esc(n)}</b>${p.nick ? `<i class="muted">„${esc(p.nick)}“</i>` : ''}
      <span class="hh-roles">${p.main ? roleChip(p.main, 'main') : ''}${roleChip(p.second)}${p.fill ? '<span class="role-chip">Fill</span>' : ''}</span></div>`;
  };
  const bounds = R.src==='recent'?'Letzte synchronisierte Spiele':R.from >= R.to ? '' : R.k === 'custom' ? `${chDate(R.from)} bis ${chDate(R.to - 1)}` : `${hhDT(R.from)} bis ${R.to >= now ? 'jetzt' : hhDT(R.to)}`;
  const custom = R.k === 'custom' ? `<div class="hh-cust"><label>Von <input type="date" id="hhFrom" min="${ymd(CHS.start)}" max="${ymd(CHS.end - 1)}" value="${esc((S.h2hC || {}).from || '')}"></label><label>Bis <input type="date" id="hhTo" min="${ymd(CHS.start)}" max="${ymd(CHS.end - 1)}" value="${esc((S.h2hC || {}).to || '')}"></label></div>` : '';
  let body = '';
  if (!A || !B) body = `<section class="frame hh-empty"><p>${!A && !B ? 'Wähle zwei Spieler aus.' : 'Wähle noch einen zweiten Spieler.'}</p></section>`;
  else {
    const empty = R.from >= R.to || R.from > now
      ? (R.src === 'lan' ? `Die LAN-Woche beginnt am ${chDate(T_ARRIVE)} um ${chAt(T_ARRIVE)} Uhr. Vorher gibt es hier keine LAN-Spiele.` : R.src==='ch'&&now < CHS.start ? `Die Challenge startet am ${chDate(CHS.start)} um ${chAt(CHS.start)} Uhr. Vorher gibt es hier noch keine Spiele.` : 'In diesem Zeitraum gibt es keine Spiele.')
      : '';
    const gA = h2hGames(A, R.src), gB = h2hGames(B, R.src);
    body = h2hContext(A, B, q, R) + (empty ? `<section class="frame hh-empty"><p>${esc(empty)}</p></section>` : h2hCompare(A, B, H.within(gA, R, q), H.within(gB, R, q), q, R) + h2hDuels(A, B, H.within(gA, R), H.within(gB, R)));
  }
  v.innerHTML = `<section class="page-head"><a href="#statistik">← Statistik</a><h1>Head-to-Head</h1><p class="muted small">Wer carried hier eigentlich wen?</p></section>${previewBar('h2h')}
    <section class="frame hh-pick">
      <div class="hh-vs">${prof(A, 'a')}<span class="hh-vsx" aria-hidden="true">VS</span>${prof(B, 'b')}</div>
      <div class="hh-sel"><label class="vh" for="hhA">Spieler A</label><select id="hhA">${opt(A, B)}</select>
        <button type="button" class="btn ghost sm" id="hhSwap" ${A || B ? '' : 'disabled'} aria-label="Seiten tauschen">⇄ Tauschen</button>
        <label class="vh" for="hhB">Spieler B</label><select id="hhB">${opt(B, A)}</select></div>
      <div class="hh-acts"><button type="button" class="btn ghost sm" id="hhClr" ${A || B ? '' : 'disabled'}>Auswahl löschen</button><button type="button" class="btn ghost sm" id="hhShare" ${A && B ? '' : 'disabled'}>Link kopieren</button></div>
    </section>
    <section class="hh-ctl">
      <div class="seg" aria-label="Queue">${[['s', 'Solo/Duo'], ['f', 'Flex']].map(([k, t]) => `<button type="button" data-hq="${k}" class="${q === k ? 'on' : ''}" aria-pressed="${q === k}">${t}</button>`).join('')}</div>
      <div class="hh-per"><label class="vh" for="hhP">Zeitraum</label><select id="hhP">${H2H_P.map(([k, t]) => `<option value="${k}"${R.k === k ? ' selected' : ''}>${t}</option>`).join('')}</select>${custom}</div>
      ${bounds ? `<p class="muted small hh-b">${esc(bounds)}${R.src !== 'ch' ? ' · nur Ranked-Spiele der Hauptaccounts' : ' · gewertete Challenge-Spiele der Hauptaccounts'}</p>` : ''}
    </section>
    ${body}`;
  const sel = (k) => $('#hh' + k).value;
  $('#hhA').onchange = () => { S.h2hClr = false; h2hGo(sel('A'), sel('B')); };
  $('#hhB').onchange = () => { S.h2hClr = false; h2hGo(sel('A'), sel('B')); };
  $('#hhSwap').onclick = () => h2hGo(B, A);
  $('#hhClr').onclick = () => { S.h2hClr = true; h2hGo('', ''); };
  $('#hhShare').onclick = async () => {
    const url = location.href.split('#')[0] + '#duell/' + idOf(A) + '/' + idOf(B);
    try { await navigator.clipboard.writeText(url); toast('Link kopiert. Öffnen können ihn nur angemeldete Mitglieder.'); } catch { prompt('Link zum Kopieren:', url); }
  };
  v.querySelectorAll('[data-hq]').forEach((b) => (b.onclick = () => { S.h2hQ = b.dataset.hq; render(true); }));
  $('#hhP').onchange = (e) => { S.h2hP = e.target.value; if (S.h2hP === 'custom' && !S.h2hC) S.h2hC = { from: ymd(Math.max(CHS.start, Math.min(now, CHS.end - 1) - 7 * 864e5)), to: ymd(Math.min(now, CHS.end - 1)) }; render(true); };
  ['From', 'To'].forEach((k) => { const el = $('#hh' + k); if (el) el.onchange = () => { S.h2hC = { from: $('#hhFrom').value, to: $('#hhTo').value }; render(true); }; });
  const rf = $('#hhRole'); if (rf) rf.onchange = () => { S.h2hRole = rf.value; render(true); };
  v.querySelectorAll('[data-hhmore]').forEach((b) => (b.onclick = () => { S.h2hMore = { ...(S.h2hMore || {}), [b.dataset.hhmore]: true }; render(true); }));
}
// Kontext: offizielle Werte aus Rangliste und Community, klar getrennt vom Vergleich
function h2hContext(A, B, q, R) {
  const P = chPlayers(), pa = P.find((x) => x.n === A), pb = P.find((x) => x.n === B);
  const rank = (p, n) => { const r = p ? chRank(p, q) : (accOf(n) || {})[q === 'f' ? 'flex' : 'solo']; const t = (p && p.cur && p.cur.t) || (S.stats && S.stats.updatedAt); return `${esc(rankTxt(r))}${t ? `<small>Stand ${esc(fmtD(t))}</small>` : ''}`; };
  let score = null;
  if (R.k === 'ch' && Date.now() >= CHS.start) {
    const st = chStand(q), one = (n) => { const r = st.rows.find((x) => x.n === n); if (!r) return '–'; return r.q ? `${CH.fmtScore(r.score)}<small>Platz ${r.place}</small>` : `${CH.fmtScore(r.score)}<small>noch nicht qualifiziert (${r.g} von ${CHS.min} Spielen)</small>`; };
    score = [one(A), one(B)];
  }
  const ovr = (n) => { const c = cardData(n); return c.o == null ? '–' : `${c.o}<small>${esc(c.ed)}</small>`; };
  const pr = (n) => { const x = prPlace(idOf(n)); return x ? `Platz ${x.p}<small>${esc(x.name)}</small>` : '–'; };
  const row = (t, a, b) => `<div class="hh-r ctx"><span class="hh-l">${t}</span><div class="hh-v a"><b>${a}</b></div><div class="hh-v b"><b>${b}</b></div></div>`;
  return `<section class="frame hh-sec"><h2>Kontext <small class="muted">aus Rangliste und Community</small></h2>
    ${row(`Aktueller Rang ${CH.QUEUE_NAME[q]}`, rank(pa, A), rank(pb, B))}
    ${R.src === 'ch' ? (score ? row(`pYo Score ${CH.QUEUE_NAME[q]} (offiziell)`, score[0], score[1]) : `<p class="muted small hh-note">Der offizielle pYo Score steht nur bei „Gesamte Challenge“${Date.now() < CHS.start ? ' und ab dem Start der Challenge' : ''}. Aus kürzeren Zeiträumen wird kein Score berechnet.</p>`) : ''}
    <h3 class="hh-h3">Veröffentlichte Community-Werte</h3>
    ${row('OVR (Spielerkarte)', ovr(A), ovr(B))}${row('Power Ranking', pr(A), pr(B))}
  </section>`;
}
// E1: alle Spiele beider Spieler im Zeitraum, unabhängig voneinander
function h2hCompare(A, B, gA0, gB0, q, R) {
  const role = S.h2hRole || '';
  const gA = role ? gA0.filter((x) => x.pos === role) : gA0, gB = role ? gB0.filter((x) => x.pos === role) : gB0;
  const a=H.summary(gA), b=H.summary(gB), ax=gameExtras(gA), bx=gameExtras(gB);
  const cov = (m, s) => (m.n < s.g && s.g ? `<small>aus ${m.n} von ${s.g} Spielen</small>` : '');
  const small = (s) => (s.g < 10 ? `<small class="hh-small">kleine Stichprobe</small>` : '');
  const bars = (x, y, max) => { const M = max ?? Math.max(x || 0, y || 0); return M > 0 ? [x == null ? null : x / M, y == null ? null : y / M] : [null, null]; };
  const row = (t, va, vb, ba, bb, ea = '', eb = '') => `<div class="hh-r"><span class="hh-l">${t}</span>
    <div class="hh-v a"><b>${va}</b>${ea}${ba != null ? `<i class="hh-bar"><i style="width:${Math.round(ba * 100)}%"></i></i>` : ''}</div>
    <div class="hh-v b"><b>${vb}</b>${eb}${bb != null ? `<i class="hh-bar"><i style="width:${Math.round(bb * 100)}%"></i></i>` : ''}</div></div>`;
  const num = (t, x, y, f, max, ex = ['', '']) => { const [p, r] = bars(x, y, max); return row(t, f(x), f(y), p, r, ex[0], ex[1]); };
  const kd = (s) => (s.kdaN ? `${hhN(s.k)} / ${hhN(s.d)} / ${hhN(s.a)}` : '–');
  const ratio = (s) => (s.ratio == null ? '–' : s.ratio === 'perfect' ? 'Ohne Tod' : hhN(s.ratio, 2));
  const raw = (s) => (s.kdaN ? `<small>(${s.K} + ${s.A}) / ${s.D}</small>` : '');
  const rv = (s) => (typeof s.ratio === 'number' ? s.ratio : null);
  const champs = (s) => (s.champs.length ? `<ul class="hh-ch">${s.champs.map((c) => `<li>${champIcon(c.c, 'ci sm')}<span>${esc(champName(c.c))}</span><small>${c.g} Sp. · ${chPct(c.w, c.g)}</small></li>`).join('')}</ul>` : '–');
  const both = a.g + b.g;
  return `<section class="frame hh-sec"><h2>Im Vergleich <small class="muted">${CH.QUEUE_NAME[q]} · alle Spiele im Zeitraum, auch ohne einander</small></h2>
    <div class="hh-tools"><label for="hhRole" class="small">Rolle</label><select id="hhRole">${H2H_ROLE.map(([k, t]) => `<option value="${k}"${role === k ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
    ${!both ? `<p class="muted">Keiner von euch hat in diesem Zeitraum ${role ? 'auf dieser Rolle ' : ''}${CH.QUEUE_NAME[q]} gespielt.</p>` : `
    <div class="hh-r hh-head"><span class="hh-l"></span><div class="hh-v a"><b>${esc(A)}</b>${small(a)}</div><div class="hh-v b"><b>${esc(B)}</b>${small(b)}</div></div>
    ${num('Spiele', a.g, b.g, String)}
    ${num('Verschiedene Champions',ax.pool,bx.pool,String)}
    ${num('Spielstunden',ax.duration,bx.duration,x=>x==null?'–':hhN(x/3600))}
    ${num('Längstes Spiel',ax.longest,bx.longest,hhDur)}
    ${num('Längste Niederlagenserie',ax.worst,bx.worst,String)}
    ${num('Kills gesamt',a.K,b.K,String)}${num('Tode gesamt',a.D,b.D,String)}${num('Assists gesamt',a.A,b.A,String)}
    ${num('Siege', a.w, b.w, String)}
    ${num('Niederlagen', a.l, b.l, String)}
    ${num('Winrate', a.wr, b.wr, hhPct, 1)}
    ${row('K / D / A pro Spiel', kd(a), kd(b), null, null)}
    ${(() => { const [p, r] = rv(a) == null || rv(b) == null ? [null, null] : bars(rv(a), rv(b)); return row('KDA-Verhältnis', ratio(a), ratio(b), p, r, raw(a), raw(b)); })()}
    ${num('CS pro Minute', a.csm.v, b.csm.v, (x) => hhN(x), null, [cov(a.csm, a), cov(b.csm, b)])}
    ${num('Schaden an Champions pro Minute', a.dpm.v, b.dpm.v, (x) => hhN(x, 0), null, [cov(a.dpm, a), cov(b.dpm, b)])}
    ${num('Vision Score pro Minute', a.vpm.v, b.vpm.v, (x) => hhN(x, 2), null, [cov(a.vpm, a), cov(b.vpm, b)])}
    ${num('Kill-Beteiligung', a.kp.v, b.kp.v, hhPct, 1, [cov(a.kp, a), cov(b.kp, b)])}
    ${num('Längste Siegesserie', a.streak, b.streak, String)}
    ${row('Letzte 10 <small>(neueste rechts)</small>', hhDots(a.last10), hhDots(b.last10), null, null)}
    ${row('Meistgespielt', champs(a), champs(b), null, null)}
    <details class="hh-f"><summary>So wird gerechnet</summary><p class="small">KDA = (Kills + Assists) / Tode, über alle Spiele summiert; ohne Tod steht „Ohne Tod“. Werte pro Minute = Summe der Kennzahl / Summe der Spielminuten. CS = Lane- und Jungle-Minions. Kill-Beteiligung = (Kills + Assists) / Kills des eigenen Teams, nur Spiele mit bekannten Team-Kills über 0. Fehlende Werte zählen nicht als 0, dann steht „aus n von N Spielen“ dabei. Unter zehn Spielen sind die Zahlen wenig aussagekräftig. Unterschiedliche Rollen haben naturgemäß andere Werte, zum Beispiel weniger CS auf Support.</p></details>`}
  </section>`;
}
// E2: nur identische Match-IDs (beide Queues)
function h2hDuels(A, B, gA, gB) {
  const d = H.duels(gA, gB), more = S.h2hMore || {};
  const li = (x, kind) => {
    const res = kind === 't' ? (x.a.w ? 'Sieg' : 'Niederlage') : `${esc(x.a.w ? A : B)} gewinnt`;
    return `<li class="${kind === 't' ? (x.a.w ? 'w' : 'l') : x.a.w ? 'wa' : 'wb'}"><span class="hh-dt">${esc(fmtD(x.t))}</span><span class="hh-qn">${CH.QUEUE_NAME[x.q] || ''}</span>
      <span class="hh-cc">${champIcon(x.a.c, 'ci xs')}<span>${esc(champName(x.a.c))}</span><i>${kind === 't' ? '+' : 'vs'}</i>${champIcon(x.b.c, 'ci xs')}<span>${esc(champName(x.b.c))}</span></span>
      <span class="hh-du">${hhDur(x.dur)}</span><b class="hh-res">${res}</b></li>`;
  };
  const list = (L, kind) => { const all = more[kind], show = all ? L : L.slice(0, 5); return `<ol class="hh-ml">${show.map((x) => li(x, kind)).join('')}</ol>${L.length > show.length ? `<button type="button" class="btn ghost sm" data-hhmore="${kind}">Alle ${L.length} anzeigen</button>` : ''}`; };
  const T = d.together, V = d.against, none = !T.g && !V.g;
  let fun = '';
  if (T.g >= 5 && T.wr < 0.4) fun = 'Vielleicht solltet ihr doch öfter getrennt queuen.';
  else if (T.g >= 5 && T.wr >= 0.65) fun = 'Vielleicht solltet ihr doch öfter zusammen queuen.';
  return `<section class="frame hh-sec"><h2>Direkte Duelle <small class="muted">nur Spiele, in denen ihr beide wart · Solo/Duo und Flex</small></h2>
    ${none ? '<p class="hh-none">Ihr habt euch in diesem Zeitraum noch nicht auf der Kluft getroffen.</p>' : `
    <p class="hh-line">${esc(H.line(d, A, B))}${fun ? ` <i class="muted">${esc(fun)}</i>` : ''}</p>
    <div class="hh-duo">
      <div class="hh-box"><h3>Miteinander</h3>${T.g ? `<p class="hh-big"><b>${T.w}</b> ${T.w === 1 ? 'Sieg' : 'Siege'} · <b>${T.l}</b> ${T.l === 1 ? 'Niederlage' : 'Niederlagen'}</p><p class="small">Gemeinsame Winrate ${hhPct(T.wr)} aus ${T.g} ${T.g === 1 ? 'Spiel' : 'Spielen'}${T.g < 10 ? ' · kleine Stichprobe' : ''}</p>${list(T.list, 't')}` : '<p class="muted small">Noch kein gemeinsames Spiel im selben Team.</p>'}</div>
      <div class="hh-box"><h3>Gegeneinander</h3>${V.g ? `<p class="hh-big">${esc(A)} <b>${V.a}</b> : <b>${V.b}</b> ${esc(B)}</p><p class="small">${V.g} ${V.g === 1 ? 'Spiel' : 'Spiele'} in verschiedenen Teams (nicht unbedingt auf derselben Lane)</p>${list(V.list, 'v')}` : '<p class="muted small">Noch kein Spiel gegeneinander.</p>'}</div>
    </div>`}
    ${d.bad ? `<p class="muted small">${d.bad} ${d.bad === 1 ? 'Partie' : 'Partien'} mit widersprüchlichen Daten ausgeschlossen (unvollständig).</p>` : ''}
  </section>`;
}

// ---------- Zweitaccounts ein/aus (gilt für Rangliste, LP-Verlauf und Statistik, pro Gerät) ----------
const withAlts = () => !!lsGet('dk27-alts');
const altToggle = () => `<label class="alt-tg"><input type="checkbox" id="altTg" ${withAlts() ? 'checked' : ''}><span class="sw"></span>Zweitaccounts mitzählen</label>`;
function bindAltToggle() { const t = $('#altTg'); if (t) t.onchange = () => { lsSet('dk27-alts', t.checked); render(true); }; }
const acctsOf = (n) => [riotOf(n), ...(withAlts() ? altsOf(n) : [])].filter(Boolean);
function playerAgg(n) {
  const base = playerStats(n);
  if (!withAlts() || !altsOf(n).length || !base || base.error) return base;
  const champs = {}; let gs = 0, gf = 0;
  for (const id of acctsOf(n)) {
    const a = S.stats && S.stats.accounts && S.stats.accounts[id]; if (!a || a.error) continue;
    gs += a.gainSolo || 0; gf += a.gainFlex || 0;
    for (const [c, x] of Object.entries(a.champs || {})) { const y = champs[c] || (champs[c] = { g: 0, w: 0, k: 0, d: 0, a: 0 }); for (const k of ['g', 'w', 'k', 'd', 'a']) y[k] += x[k] || 0; }
  }
  return statsFrom({ ...base, champs, gainSolo: gs, gainFlex: gf });
}

// ---------- Gerade im Spiel: gruppiert nach Spiel, innerhalb eines Spiels nach Team ----------
function liveGroups() {
  const by = {};
  for (const [n, g] of Object.entries(liveGames())) {
    const k = g.game || 'x' + n; const G = by[k] || (by[k] = { g, teams: {} });
    (G.teams[g.team || 0] || (G.teams[g.team || 0] = [])).push(n);
  }
  return Object.values(by).map((G) => ({ ...G, n: Object.values(G.teams).flat().length })).sort((a, b) => b.n - a.n || (a.g.start || 0) - (b.g.start || 0));
}
function liveBlock() {
  const gs = liveGroups(); if (!gs.length) return '';
  const L = liveGames();
  return `<div class="lv">${gs.map(({ g, teams }) => `<div class="lv-g">
    <div class="lv-h"><i></i>${esc(QUEUES[g.queue] || 'Spiel')}${g.start ? ' · ' + Math.max(0, Math.round((Date.now() - g.start) / 60000)) + ' Min.' : ''}</div>
    <div class="lv-ts">${Object.values(teams).map((t) => `<div class="lv-t">${t.map((n) => `<span class="lv-p" title="${esc(L[n].acct || '')}">${L[n].champ ? champIcon(L[n].champ, 'ci sm') : ava(n, 'ava sm')}<b>${esc(n)}</b></span>`).join('')}</div>`).join('<span class="lv-vs">gegen</span>')}</div>
  </div>`).join('<span class="lv-sep" aria-hidden="true"></span>')}</div>`;
}

// Eigene Seite für die Admin-Vorschau. Der Ranked-Abgleich bleibt unabhängig.
async function viewChaos(v) {
  if (!isAdmin()) return
  const accounts = NAMES.map(name=>({name,main:riotOf(name),alts:altsOf(name)}))
  const roster = JSON.stringify([accounts,S.fun.mains])
  if (v.querySelector('#chaos') && S.arRoster === roster) return
  const loading = document.createElement('p')
  loading.className = 'muted'
  loading.textContent = 'ARAM Chaos wird geladen …'
  v.replaceChildren(loading)
  try {
    const {renderChaos} = await import('./lan/aram-ui.mjs?v=85')
    if (!loading.isConnected || route() !== 'aram' || !isAdmin()) return
    S.arRoster = roster
    S.arState ??= {}
    renderChaos(v, {names:NAMES,esc,ava,champName,champIcon,me:S.me,state:S.arState,
      accounts, editAccount:n=>{if(isAdmin() && route()==='aram' && NAMES.includes(n))accountsDlg(n)},
      limits:{from:CHS.start,until:CHS.end,start:T_ARRIVE,end:T_LEAVE}})
  } catch (error) {
    if (route() !== 'aram' || !isAdmin()) return
    console.warn('ARAM Chaos', error)
    v.innerHTML = '<p class="muted">Vorschau konnte nicht geladen werden.</p><button class="btn ghost" type="button" id="arRetry">Erneut versuchen</button>'
    $('#arRetry').onclick = () => viewChaos(v)
  }
}

// ---------- Statistik ----------
const POS_DE = { TOP: 'Top', JUNGLE: 'Jungle', MIDDLE: 'Mid', BOTTOM: 'Bot', UTILITY: 'Support' };
function statGames() {
  const scope=S.stScope||'ch'
  if(scope==='ch'){
    const games=new Map()
    for(const p of chPlayers())for(const x of p.list){
      if(x.t<CHS.start||x.t>=CHS.end||S.stQ==='solo'&&x.q!=='s'||S.stQ==='flex'&&x.q!=='f')continue
      const g=games.get(x.id)||{id:x.id,q:x.q==='s'?420:440,t:x.t,dur:x.dur||0,ps:[]}
      if(!g.ps.some(y=>y.n===p.n))g.ps.push({...x,n:p.n,rid:p.rid,pos:({T:'TOP',J:'JUNGLE',M:'MIDDLE',B:'BOTTOM',U:'UTILITY'})[x.pos]||''})
      games.set(x.id,g)
    }
    return [...games.values()].sort((a,b)=>a.t-b.t).map(g=>({...g,teams:[g.ps.filter(p=>p.w),g.ps.filter(p=>!p.w)].filter(a=>a.length)}))
  }
  const M = (S.stats && S.stats.matches) || {}, owner = {};
  for (const n of NAMES) for (const id of (scope==='lan'?[riotOf(n)]:acctsOf(n))) if(id)owner[id]=n;
  const q = S.stQ || 'all', games = {};
  for (const [rid, ms] of Object.entries(M)) {
    const n = owner[rid]; if (!n) continue;
    for (const [mid, m] of Object.entries(ms || {})) {
      if(![420,440].includes(m[5])||scope==='lan'&&!(m[6]>=T_ARRIVE&&m[6]<T_LEAVE))continue
      if (q !== 'all' && m[5] !== (q === 'solo' ? 420 : 440)) continue;
      const G = games[mid] || (games[mid] = { id: mid, q: m[5], t: m[6] || 0, dur: m[7] || 0, ps: [] });
      if (G.ps.some((p) => p.n === n)) continue;
      G.ps.push({ n, rid, c: m[0], w: m[1], k: m[2] || 0, d: m[3] || 0, a: m[4] || 0, pos: m[9] || '', dmg: m[10], cs: m[11], vis: m[12], multi: m[13] || 0 });
    }
  }
  // wer zusammen gewinnt oder verliert, war im selben Team
  return Object.values(games).sort((a, b) => a.t - b.t).map((G) => ({ ...G, teams: [G.ps.filter((p) => p.w), G.ps.filter((p) => !p.w)].filter((t) => t.length) }));
}
const pairKey = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
const bump = (o, k, w) => { const x = o[k] || (o[k] = { g: 0, w: 0 }); x.g++; x.w += w ? 1 : 0; return x; };
function statCalc(games) {
  const P = {}, pairs = {}, vs = {}, stack = {}, combos = {}, champs = {}, trios = {}, tod = {};
  for (const G of games) {
    for (const p of G.ps) {
      const x = P[p.n] || (P[p.n] = { n: p.n, g: 0, w: 0, k: 0, d: 0, a: 0, dur: 0, champs: {}, pos: {}, seq: [], mates: {}, solo: { g: 0, w: 0 }, grp: { g: 0, w: 0 } });
      x.g++; x.w += p.w; x.k += p.k; x.d += p.d; x.a += p.a; x.dur += G.dur; x.seq.push(p.w);
      bump(x.champs, p.c, p.w); if (p.pos) x.pos[p.pos] = (x.pos[p.pos] || 0) + 1;
      const c = champs[p.c] || (champs[p.c] = { c: p.c, g: 0, w: 0, who: {} }); c.g++; c.w += p.w; c.who[p.n] = (c.who[p.n] || 0) + 1;
      const h = new Date(G.t).getHours(); bump(tod, h >= 10 && h < 14 ? 0 : h >= 14 && h < 18 ? 1 : h >= 18 && h < 22 ? 2 : h >= 22 || h < 2 ? 3 : 4, p.w);
    }
    for (const t of G.teams) {
      const w = t[0].w; bump(stack, Math.min(5, t.length), w);
      for (const p of t) bump(t.length > 1 ? P[p.n].grp : P[p.n].solo, 'x', w);
      for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
        const a = t[i], b = t[j]; bump(pairs, pairKey(a.n, b.n), w);
        bump(P[a.n].mates, b.n, w); bump(P[b.n].mates, a.n, w);
        const ca = a.n + ':' + a.c, cb = b.n + ':' + b.c; bump(combos, ca < cb ? ca + '|' + cb : cb + '|' + ca, w);
        for (let k = j + 1; k < t.length; k++) bump(trios, [a.n, b.n, t[k].n].sort().join('|'), w);
      }
    }
    if (G.teams.length === 2) for (const a of G.teams[0]) for (const b of G.teams[1]) { const x = vs[pairKey(a.n, b.n)] || (vs[pairKey(a.n, b.n)] = { g: 0, wins: {} }); x.g++; x.wins[a.n] = (x.wins[a.n] || 0) + 1; }
  }
  for (const x of Object.values(P)) {
    let cw = 0, cl = 0; x.ws = 0; x.ls = 0;
    for (const w of x.seq) { if (w) { cw++; cl = 0; } else { cl++; cw = 0; } x.ws = Math.max(x.ws, cw); x.ls = Math.max(x.ls, cl); }
    x.solo = x.solo.x || { g: 0, w: 0 }; x.grp = x.grp.x || { g: 0, w: 0 };
  }
  return { P, pairs, vs, stack, combos, champs, trios, tod };
}
const wrCell = (x) => `<span class="wr" style="--w:${pct(x.w, x.g)}%">${pct(x.w, x.g)} %</span>`;
const minG = (o) => { const v = Object.values(o); return v.filter((x) => x.g >= 3).length >= 3 ? 3 : v.filter((x) => x.g >= 2).length >= 3 ? 2 : 1; };
function bestOf(o, dir, n = 5) {
  const m = minG(o);
  return Object.entries(o).filter(([, x]) => x.g >= m).sort((a, b) => dir * (pct(b[1].w, b[1].g) - pct(a[1].w, a[1].g)) || b[1].g - a[1].g).slice(0, n);
}
const names2 = (k) => k.split('|').map((n) => `<span class="st-n">${ava(n, 'ava xs')}${esc(n)}</span>`).join('<i class="plus">+</i>');
const statScopes=[['ch','Challenge'],['lan','LAN-Woche'],['recent','Weitere Spiele']]
const statQueues=[['all','Alle'],['solo','Solo/Duo'],['flex','Flex']]
const statSections=[['overview','Übersicht'],['team','Teamplay'],['records','Rekorde']]
function statTabs(key,options,active,label) {
  return `<div class="ar-seg rk-${key}" role="group" aria-label="${label}">${options.map(([k,t])=>
    `<button type="button" data-${key}="${k}" aria-pressed="${active===k}">${t}</button>`).join('')}</div>`
}
function statHeader(scope,q,stamp) {
  const caption=scope==='ch'?'Challenge · Hauptaccounts':scope==='lan'?'LAN-Woche · Hauptaccounts':'Letzte Ranked-Spiele · Überschneidungen möglich'
  return `<div class="ar ranked-top"><header class="ar-hero rk-hero">
    <div><h1>League <em>Statistik</em></h1><p>${caption}${stamp?' · Stand '+ago(stamp):''}</p></div>
    ${statTabs('q',statQueues,q,'Wertung')}</header>
    ${statTabs('period',statScopes,scope,'Zeitraum')}
    ${scope==='recent'?altToggle():''}
    </div>${duelLauncher()}`
}
const statKey=(options,id,fallback)=>options.some(([k])=>k===id)?id:fallback
function viewStats(v) {
  const [scopeArg,queueArg] = routeArg().split('/')
  S.stScope=statKey(statScopes,scopeArg,S.stScope||'ch')
  S.stQ=statKey(statQueues,queueArg,S.stQ||'all')
  const section=S.stSection||'overview'

  const st = S.stats, q = S.stQ;
  const games = statGames(), C = statCalc(games);
  const together = games.filter((G) => G.teams.some((t) => t.length > 1));
  const grpW = together.reduce((s, G) => { for (const t of G.teams) if (t.length > 1) { s.g++; s.w += t[0].w; } return s; }, { g: 0, w: 0 });
  const allP = games.flatMap((G) => G.ps);
  const tot = allP.reduce((s, p) => ({ k: s.k + p.k, d: s.d + p.d, w: s.w + p.w }), { k: 0, d: 0, w: 0 });
  const hours = Math.round(games.reduce((s, G) => s + G.dur, 0) / 3600);
  const pentas = allP.filter((p) => p.multi >= 5).length, quadras = allP.filter((p) => p.multi === 4).length;
  const ppl = Object.values(C.P).sort((a, b) => b.g - a.g);
  const players = NAMES.filter((n) => C.P[n]);
  const source=S.stScope
  const head=statHeader(source,q,(source==='ch'?S.ch:st)?.updatedAt)
  if(!games.length){
    const note=source==='lan' && Date.now()<T_ARRIVE?'Die LAN-Woche startet am 29. März 2027 um 15 Uhr.':'Noch keine Spiele für diese Auswahl.'
    v.innerHTML=head+`<section class="frame st-empty"><p class="muted">${note}</p></section>`
    bindStats(v)
    return
  }

  // Kennzahlen
  const knownTime=games.filter(g=>g.dur>0).length
  const kpi=leagueNumbers([
    ['Spiele',games.length.toLocaleString('de-DE'),players.length+' aktive Spieler'],
    ['Winrate zusammen',grpW.g?pct(grpW.w,grpW.g)+' %':'–',together.length+' gemeinsame Spiele'],
    ['Champions',Object.keys(C.champs).length,tot.k.toLocaleString('de-DE')+' Kills'],
    ['Spielzeit',knownTime?hours+' h':'–',knownTime<games.length?'Dauer für '+knownTime+' von '+games.length+' Spielen':source==='ch'?'Alle erfassten Partien':pentas+' Penta · '+quadras+' Quadra']
  ])
  const navigation=`<div class="ar rk-nav">${statTabs('section',statSections,section,'Statistikbereich')}</div>`
  // Duo-Matrix
  const cell = (a, b) => { if (a === b) return '<td class="self"></td>'; const x = C.pairs[pairKey(a, b)]; if (!x) return '<td class="nil"></td>'; const r = x.w / x.g; return `<td style="--h:${Math.round(r * 120)}" title="${esc(a)} + ${esc(b)}: ${x.w} Siege aus ${x.g} Spielen"><b>${pct(x.w, x.g)}</b><small>${x.g}</small></td>`; };
  const mx = players.length > 1 ? `<div class="mx-wrap"><table class="mx"><thead><tr><th></th>${players.map((n) => `<th><span>${esc(n)}</span></th>`).join('')}</tr></thead>
    <tbody>${players.map((a) => `<tr><th>${ava(a, 'ava xs')}${esc(a)}</th>${players.map((b) => cell(a, b)).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const duoList = (dir) => { const l = bestOf(C.pairs, dir); return l.length ? `<ol class="st-list">${l.map(([k, x]) => `<li><span class="st-who">${names2(k)}</span>${wrCell(x)}<small>${x.g} Sp.</small></li>`).join('')}</ol>` : '<p class="muted small">Noch keine gemeinsamen Spiele.</p>'; };
  const trioL = bestOf(C.trios, 1, 5);
  const comboL = bestOf(C.combos, 1, 8);
  const combo = (k) => k.split('|').map((s) => { const [n, c] = s.split(':'); return `<span class="st-n">${champIcon(c, 'ci xs')}<span>${esc(n)} <small>${esc(champName(c))}</small></span></span>`; }).join('<i class="plus">+</i>');
  const SL = ['', 'Allein', 'Duo', '3er', '4er', '5er'];
  const stackRows = [1, 2, 3, 4, 5].filter((s) => C.stack[s]).map((s) => `<div class="bar-r"><span>${SL[s]}</span><div class="bar"><i style="width:${pct(C.stack[s].w, C.stack[s].g)}%"></i></div><b>${pct(C.stack[s].w, C.stack[s].g)} %</b><small>${C.stack[s].g} Sp.</small></div>`).join('');
  const TOD = ['10–14 Uhr', '14–18 Uhr', '18–22 Uhr', '22–2 Uhr', '2–10 Uhr'];
  const todRows = TOD.map((t, i) => (C.tod[i] ? `<div class="bar-r"><span>${t}</span><div class="bar"><i style="width:${pct(C.tod[i].w, C.tod[i].g)}%"></i></div><b>${pct(C.tod[i].w, C.tod[i].g)} %</b><small>${C.tod[i].g} Sp.</small></div>` : '')).join('');
  const columns = {
    games:['Spiele',x=>x.g], rate:['Winrate',x=>x.w/x.g,x=>pct(x.w,x.g)+' %'],
    kda:['KDA',x=>(x.k+x.a)/Math.max(x.d,1),x=>kdaOf(x.k,x.d,x.a).replace('.',',')],
    champs:['Champions',x=>Object.keys(x.champs).length], wins:['Siege',x=>x.w],
    streak:['Siegesserie',x=>x.ws], kills:['Kills',x=>x.k], assists:['Assists',x=>x.a]
  }
  const key=Object.hasOwn(columns,S.stSort)?S.stSort:'games'
  const visible=[key,...['games','rate','kda','champs','wins'].filter(k=>k!==key)].slice(0,5)
  const value=columns[key][1]
  const sorted=ppl.slice().sort((a,b)=>value(b)-value(a)||b.g-a.g||a.n.localeCompare(b.n,'de'))
  const list=`<div class="ar rk-list"><section class="ar-card ar-board">
    <div class="ar-toolbar"><h2>Spieler</h2><label class="ar-select"><span>Sortieren nach</span>
      <select id="rkSort">${Object.entries(columns).map(([k,[t]])=>`<option value="${k}" ${k===key?'selected':''}>${t}</option>`).join('')}</select>
    </label></div>
    <div class="ar-line ar-label"><span>#</span><span>Spieler</span>${visible.map(k=>`<span>${columns[k][0]}</span>`).join('')}<span>Letzte 10</span></div>
    ${sorted.map(x=>{
      const rank=1+sorted.findIndex(y=>value(y)===value(x))
      return `<button class="ar-line ar-row${x.n===S.me?' self':''}" type="button" data-p="${esc(x.n)}">
        <span class="ar-position p${rank}">${rank}</span><span class="ar-person">${ava(x.n)}<b>${esc(x.n)}</b></span>
        ${visible.map(k=>`<span class="ar-stat" aria-label="${columns[k][0]}">${(columns[k][2]||columns[k][1])(x)}</span>`).join('')}
        ${leagueForm(x.seq)}</button>`
    }).join('')}
  </section></div>`
  // Spieler-Tabelle
  const fav = (o) => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
  const pRows = sorted.map((x) => {
    const mates = Object.entries(x.mates); const most = mates.sort((a, b) => b[1].g - a[1].g)[0];
    const best = mates.filter(([, y]) => y.g >= 2).sort((a, b) => pct(b[1].w, b[1].g) - pct(a[1].w, a[1].g) || b[1].g - a[1].g)[0];
    const ch = Object.entries(x.champs).sort((a, b) => b[1].g - a[1].g)[0]; const pos = fav(x.pos);
    return `<tr data-p="${esc(x.n)}"><td>${ava(x.n, 'ava xs')} <b>${esc(x.n)}</b></td><td>${x.g}</td><td>${wrCell(x)}</td><td>${kdaOf(x.k, x.d, x.a)}</td>
      <td>${x.solo.g ? pct(x.solo.w, x.solo.g) + ' %' : '–'} <small class="muted">/</small> ${x.grp.g ? pct(x.grp.w, x.grp.g) + ' %' : '–'}</td>
      <td>${most ? `${esc(most[0])} <small class="muted">${most[1].g}×</small>` : '–'}</td><td>${best ? `${esc(best[0])} <small class="muted">${pct(best[1].w, best[1].g)} %</small>` : '–'}</td>
      <td>${ch ? `${champIcon(ch[0], 'ci xs')} <small class="muted">${ch[1].g}× · ${pct(ch[1].w, ch[1].g)} %</small>` : ''}</td><td>${pos ? POS_DE[pos[0]] || pos[0] : '–'}</td><td>${x.ws} / ${x.ls}</td></tr>`;
  }).join('');
  // Champions der Gruppe
  const chL = Object.values(C.champs).sort((a, b) => b.g - a.g || b.w - a.w).slice(0, 12);
  // Rekorde (einzelne Spiele)
  const rec = (lbl, f, fmt, min = true) => { let best = null; for (const G of games) for (const p of G.ps) { const v2 = f(p, G); if (v2 == null) continue; if (!best || (min ? v2 > best.v : v2 < best.v)) best = { v: v2, p, G }; } return best ? { lbl, ...best, txt: fmt(best.v) } : null; };
  const recs = [
    rec('Meiste Kills', (p) => p.k, (x) => x + ' Kills'),
    rec('Meiste Tode', (p) => p.d, (x) => x + ' Tode'),
    rec('Beste KDA', (p) => (p.k + p.a) / Math.max(1, p.d), (x) => x.toFixed(1) + ' KDA'),
    rec('Meiste Assists', (p) => p.a, (x) => x + ' Assists'),
    rec('Höchster Schaden', (p) => p.dmg || null, (x) => Math.round(x / 1000) + 'k Schaden'),
    rec('Meiste CS/Min', (p, G) => (p.cs != null && G.dur ? p.cs / (G.dur / 60) : null), (x) => x.toFixed(1) + ' CS/Min'),
    rec('Längstes Spiel', (p, G) => G.dur||null, (x) => Math.round(x / 60) + ' Min.'),
    rec('Schnellster Sieg', (p, G) => (p.w ? G.dur||null : null), (x) => Math.round(x / 60) + ' Min.', false),
  ].filter(Boolean);
  const streakW = ppl.slice().sort((a, b) => b.ws - a.ws)[0], streakL = ppl.slice().sort((a, b) => b.ls - a.ls)[0];
  const vsL = Object.entries(C.vs).sort((a, b) => b[1].g - a[1].g).slice(0, 6);

  v.innerHTML = head + kpi + navigation + `<div class="ranked-content">
  <div data-rk-panel="overview" ${section==='overview'?'':'hidden'}>${list}
  <details class="frame st-pl rk-more"><summary>Partner, Rollen und Serien</summary><div class="mx-wrap"><table class="ct"><thead><tr><th>Spieler</th><th>Spiele</th><th>Winrate</th><th>KDA</th><th>WR allein / zusammen</th><th>Meist mit</th><th>Bester Partner</th><th>Main</th><th>Rolle</th><th>Serie S / N</th></tr></thead><tbody>${pRows}</tbody></table></div></details></div>
  <div data-rk-panel="team" ${section==='team'?'':'hidden'}>
  <div class="st-grid">
    <section class="frame"><h2>Beste Duos</h2>${duoList(1)}</section>
    <section class="frame"><h2>Schlechteste Duos</h2>${duoList(-1)}</section>
    ${trioL.length ? `<section class="frame"><h2>Beste Trios</h2><ol class="st-list">${trioL.map(([k, x]) => `<li><span class="st-who">${names2(k)}</span>${wrCell(x)}<small>${x.g} Sp.</small></li>`).join('')}</ol></section>` : ''}
    <section class="frame"><h2>Winrate nach Gruppengröße</h2>${stackRows}</section>
  </div>
  ${mx ? `<section class="frame st-mx"><h2>Wer mit wem <small>Winrate zusammen · Spiele</small></h2>${mx}</section>` : ''}</div>
  <div data-rk-panel="records" ${section==='records'?'':'hidden'}><div class="st-grid">
    ${comboL.length ? `<section class="frame"><h2>Beste Champion-Kombis</h2><ol class="st-list">${comboL.map(([k, x]) => `<li><span class="st-who">${combo(k)}</span>${wrCell(x)}<small>${x.g} Sp.</small></li>`).join('')}</ol></section>` : ''}
    <section class="frame"><h2>Champions der Gruppe</h2><ol class="st-list">${chL.map((c) => `<li><span class="st-who">${champIcon(c.c, 'ci xs')}<span>${esc(champName(c.c))}<small class="muted"> · ${Object.entries(c.who).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n, k]) => esc(n) + (k > 1 ? ' ' + k + '×' : '')).join(', ')}</small></span></span>${wrCell(c)}<small>${c.g} Sp.</small></li>`).join('')}</ol></section>
    <section class="frame"><h2>Winrate nach Uhrzeit</h2>${todRows}</section>
    <section class="frame"><h2>Rekorde</h2><ul class="st-rec">${recs.map((r) => `<li><small>${r.lbl}</small><span>${champIcon(r.p.c, 'ci xs')}<b>${esc(r.p.n)}</b> ${r.txt}</span></li>`).join('')}
      ${streakW && streakW.ws > 1 ? `<li><small>Längste Siegesserie</small><span>${ava(streakW.n, 'ava xs')}<b>${esc(streakW.n)}</b> ${streakW.ws} Siege</span></li>` : ''}
      ${streakL && streakL.ls > 1 ? `<li><small>Längste Pechsträhne</small><span>${ava(streakL.n, 'ava xs')}<b>${esc(streakL.n)}</b> ${streakL.ls} Niederlagen</span></li>` : ''}</ul></section>
    ${vsL.length ? `<section class="frame"><h2>Gegeneinander</h2><ol class="st-list">${vsL.map(([k, x]) => { const [a, b] = k.split('|'); return `<li><span class="st-who"><span class="st-n">${ava(a, 'ava xs')}${esc(a)}</span><b class="h2h">${x.wins[a] || 0} : ${x.wins[b] || 0}</b><span class="st-n">${ava(b, 'ava xs')}${esc(b)}</span></span><small>${x.g} Sp.</small></li>`; }).join('')}</ol></section>` : ''}
  </div></div></div>`;
  bindStats(v, C);
}
function bindStats(v,C) {
  bindAltToggle()
  if(!S.guest)$('#vsStart').onclick=()=>{
    const a=$('#vsA').value,b=$('#vsB').value
    if(!b||a===b)return toast('Bitte zwei verschiedene Spieler wählen.',true)
    S.h2hP=S.stScope||'ch';S.h2hQ=S.stQ==='flex'?'f':'s'
    h2hGo(nameOf(a),nameOf(b))
  }
  const select=$('#rkSort')
  if(select)select.onchange=()=>{S.stSort=select.value;render(true);$('#rkSort')?.focus({preventScroll:true})}
  const move=(period,queue)=>{
    S.stScope=period;S.stQ=queue
    history.replaceState(history.state,'',`#statistik/${period}/${queue}`)
    render(true)
  }
  v.onclick = (e) => {
    const b=e.target.closest('button')
    if(b?.dataset.period){move(b.dataset.period,S.stQ);return v.querySelector('[data-period][aria-pressed=true]')?.focus({preventScroll:true})}
    if(b?.dataset.q){move(S.stScope,b.dataset.q);return v.querySelector('[data-q][aria-pressed=true]')?.focus({preventScroll:true})}
    if(b?.dataset.section){
      S.stSection=b.dataset.section
      v.querySelectorAll('[data-section]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
      v.querySelectorAll('[data-rk-panel]').forEach(p=>p.hidden=p.dataset.rkPanel!==S.stSection)
      return
    }
    const r = e.target.closest('[data-p]'); if (r && C) statPlayerDlg(C, r.dataset.p);
  };
}
function statPlayerDlg(C, n) {
  const x = C.P[n]; if (!x) return;
  const mates = Object.entries(x.mates).sort((a, b) => b[1].g - a[1].g);
  const ch = Object.entries(x.champs).sort((a, b) => b[1].g - a[1].g);
  const vs = Object.entries(C.vs).filter(([k]) => k.split('|').includes(n)).map(([k, y]) => { const o = k.split('|').find((m) => m !== n); return [o, y.wins[n] || 0, y.g - (y.wins[n] || 0)]; });
  openDlg(`<div class="dlg-form st-dlg"><button class="x" type="button" data-close aria-label="Schließen">${ICON.x}</button>
    <h2>${ava(n, 'ava sm')} ${esc(n)}</h2>
    ${leagueNumbers([['Spiele',x.g,x.w+' S · '+(x.g-x.w)+' N'],['Winrate',pct(x.w,x.g)+' %',x.grp.g+' mit der Gruppe'],['KDA',kdaOf(x.k,x.d,x.a).replace('.',','),x.k+' / '+x.d+' / '+x.a],['Champions',ch.length,x.dur?'Ø '+Math.round(x.dur/x.g/60)+' Min.':'Dauer nicht erfasst']])}
    <div class="rk-form-label">Letzte Spiele ${leagueForm(x.seq)}</div>
    <h3>Mit wem</h3>${mates.length ? `<table class="ct"><thead><tr><th>Partner</th><th>Spiele</th><th>Winrate</th></tr></thead><tbody>${mates.map(([m, y]) => `<tr><td>${ava(m, 'ava xs')} ${esc(m)}</td><td>${y.g}</td><td>${wrCell(y)}</td></tr>`).join('')}</tbody></table>` : '<p class="muted small">Noch keine gemeinsamen Spiele.</p>'}
    ${vs.length ? `<h3>Gegeneinander</h3><table class="ct"><tbody>${vs.map(([o, w, l]) => `<tr><td>${ava(o, 'ava xs')} ${esc(o)}</td><td>${w} : ${l}</td></tr>`).join('')}</tbody></table>` : ''}
    <h3>Champions</h3><table class="ct"><thead><tr><th>Champion</th><th>Spiele</th><th>Winrate</th></tr></thead><tbody>${ch.map(([c, y]) => `<tr><td>${champIcon(c, 'ci sm')} ${esc(champName(c))}</td><td>${y.g}</td><td>${wrCell(y)}</td></tr>`).join('')}</tbody></table></div>`);
  $('#dlgBody [data-close]').onclick = closeDlg;
}

// ---------- Gerade im Spiel ----------
const QUEUES = { 420: 'Solo/Duo', 440: 'Flex', 450: 'ARAM', 400: 'Normal', 430: 'Normal', 490: 'Quickplay', 480: 'Swiftplay', 700: 'Clash', 1700: 'Arena', 1900: 'URF', 900: 'ARURF', 0: 'Custom' };
function liveGames() {
  const L = S.live; if (!L || !L.at || Date.now() - L.at > 12 * 60000) return {};
  return L.games || {};
}
const liveBadge = (g) => `<span class="live" title="${esc(g.acct || '')}"><i></i>LIVE ${g.champ ? champIcon(g.champ, 'ci xs') : ''}<span>${esc(QUEUES[g.queue] || 'Spiel')}${g.start ? ' · ' + Math.max(0, Math.round((Date.now() - g.start) / 60000)) + ' Min.' : ''}</span></span>`;

function liveDot() { const on = Object.keys(liveGames()).length > 0; ['#nav a[href="#rangliste"]', '#nav [data-r~="rangliste"] .ngb'].forEach((q) => { const a = $(q); if (a) a.classList.toggle('has-live', on); }); }
// Menü-Gruppen: Klick öffnet, Klick daneben schließt; Menü liegt fixed unter dem Knopf, damit es auf dem Handy nicht abgeschnitten wird
function navClose() { document.querySelectorAll('#nav .ng.open').forEach((g) => { g.classList.remove('open'); g.querySelector('.ngb').setAttribute('aria-expanded', 'false'); }); }
document.addEventListener('click', (e) => {
  const b = e.target.closest('#nav .ngb');
  if (b) {
    const g = b.parentElement, was = g.classList.contains('open'); navClose();
    if (!was) { const r = b.getBoundingClientRect(), m = g.querySelector('.ngm'); g.classList.add('open'); b.setAttribute('aria-expanded', 'true'); S.navY = scrollY; m.style.top = r.bottom + 6 + 'px'; m.style.left = Math.max(8, Math.min(r.left, innerWidth - m.offsetWidth - 8)) + 'px'; }
    return;
  }
  if (!e.target.closest('#nav .ngm')) navClose();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') navClose(); });
window.addEventListener('scroll', () => { if (Math.abs(scrollY - (S.navY || 0)) > 40) navClose(); }, { passive: true });


function switchView(){
  if(S.me!==ADMIN||S.guest)return
  S.normalView=!S.normalView
  S.prPreview=null;S.demoCards=false;S.demoPower=false
  closeDlg();header()
  if(route()==='admin'&&S.normalView)location.hash='#community'
  else render()
  toast(S.normalView?'Spieleransicht · du bleibst Nicolas':'Admin-Modus aktiv')
}
function gameLink(s){
  if(!s)return ''
  try{const u=new URL(s);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}
}
function gameForm(g){
  const field=(k,t,attr='')=>`<label>${t}<input name="${k}" ${attr} value="${esc(g?.[k]||'')}"></label>`
  openDlg(`<form class="dlg-form lan" id="gameForm"><button class="x" type="button" data-close>${ICON.x}</button><h2>${g?'Spiel bearbeiten':'Spiel vorschlagen'}</h2>
  ${field('title','Spielname','required maxlength="72"')}${field('url','Link','type="url" maxlength="400" placeholder="https://…"')}
  <div class="game-fields">${field('price','Preis','maxlength="30" placeholder="Kostenlos oder 9,99 €"')}${field('size','Spielerzahl','maxlength="25" placeholder="4–12"')}${field('genre','Genre','maxlength="40"')}</div>
  <label>Warum passt es zur LAN?<textarea name="note" maxlength="450">${esc(g?.note)}</textarea></label>
  <p class="err" role="alert"></p><button class="btn gold">Speichern</button></form>`)
  $('#gameForm [data-close]').onclick=closeDlg
  $('#gameForm').onsubmit=async e=>{
    e.preventDefault()
    const info=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
    const err=$('#gameForm .err')
    if(!info.title||info.url&&!gameLink(info.url)){err.textContent='Bitte Namen und Link prüfen.';return}
    const id=g?.id||randTok()
    try{
      const ok=await S.store.tx('meta','gameIdeas',d=>{
        const items=d?.items||{}
        if(g&&items[id]?.by!==S.me&&!isAdmin())return null
        if(Object.entries(items).some(([k,x])=>k!==id&&!x.removed&&x.title.toLowerCase()===info.title.toLowerCase()))return null
        return {items:{[id]:g?info:{...info,by:S.me,at:Date.now()}}}
      })
      if(!ok){err.textContent='Spiel bereits vorgeschlagen oder nicht mehr verfügbar.';return}
      closeDlg();render(true)
    }catch{err.textContent='Speichern fehlgeschlagen.'}
  }
}
function viewGames(v){
  const me=idOf(S.me),all=Object.entries(S.ideas?.items||{}).filter(([,g])=>!g.removed)
  const score=g=>Object.values(g.votes||{}).reduce((s,x)=>s+Number(x),0)
  all.sort(([,a],[,b])=>Number(!!b.star)-Number(!!a.star)||score(b)-score(a)||b.at-a.at)
  const card=([id,g])=>{
    const yes=Object.entries(g.join||{}).filter(([,x])=>x).map(([k])=>nameOf(k)).filter(Boolean)
    const comments=Object.values(g.comments||{}).sort((a,b)=>a.at-b.at)
    const button=(k,label,on)=>`<button type="button" class="btn ghost sm" data-ga="${k}" aria-pressed="${!!on}">${label}</button>`
    const count=x=>Object.values(g.votes||{}).filter(y=>y===x).length
    const tags=[g.genre,g.size?g.size+' Spieler':'',g.price].filter(Boolean)
    return `<article class="frame play-card ${g.star?'star':''}" data-game="${esc(id)}">
      <small>${g.star?'★ LAN-FAVORIT · ':''}Von ${esc(g.by)}</small><h2>${esc(g.title)}</h2>
      ${tags.length ? `<p class="game-tags">${tags.map(x=>'<span>'+esc(x)+'</span>').join('')}</p>` : ''}
      ${g.note ? `<p>${esc(g.note)}</p>` : ''}${gameLink(g.url)?`<a href="${esc(gameLink(g.url))}" target="_blank" rel="noopener noreferrer">Zum Spiel ↗</a>`:''}
      <div class="play-actions">${button('up','👍 '+count(1),g.votes?.[me]===1)}${button('down','👎 '+count(-1),g.votes?.[me]===-1)}${button('join','Bin dabei · '+yes.length,g.join?.[me])}</div>
      ${yes.length ? `<p class="muted small">${yes.map(esc).join(' · ')}</p>` : ''}
      <details ${S.chatOpen?.[id]?'open':''}><summary>Kommentare (${comments.length})</summary>
      ${comments.map(x=>`<p><b>${esc(x.by)}</b> · <small>${esc(fmtD(x.at))}</small><br>${esc(x.text)}</p>`).join('')}
      <form class="talk"><input maxlength="400" placeholder="Kommentar schreiben" required aria-label="Kommentar"><button class="btn gold sm">Senden</button></form></details>
      ${isAdmin()||g.by===S.me ? `<div class="play-actions">${isAdmin()?button('star',g.star?'★ Entfernen':'☆ Favorit',g.star):''}${button('edit','Bearbeiten')+button('remove','Zurückziehen')}</div>` : ''}</article>`
  }
  v.innerHTML=`<section class="page-head"><h1>Spiele für die LAN</h1><button class="btn gold" id="gameAdd">+ Spiel vorschlagen</button></section>
  <div class="play-grid">${all.map(card).join('')||'<section class="frame lan">Was spielen wir außer League?</section>'}</div>`
  $('#gameAdd').onclick=()=>gameForm()
  S.chatOpen??={};S.chatText??={}
  v.querySelectorAll('[data-game]').forEach(row=>{
    const id=row.dataset.game,form=row.querySelector('form'),input=form.querySelector('input')
    row.querySelector('details').ontoggle=e=>S.chatOpen[id]=e.target.open
    input.value=S.chatText[id]||'';input.oninput=()=>S.chatText[id]=input.value
    async function patch(fn){
      try{
        const ok=await S.store.tx('meta','gameIdeas',d=>{
          const x=d?.items?.[id];if(!x||x.removed)return null
          const change=fn(x);return change?{items:{[id]:change}}:null
        })
        if(!ok)toast('Nicht mehr verfügbar.',true)
        return ok
      }catch{toast('Speichern fehlgeschlagen.',true);return false}
    }
    form.onsubmit=async e=>{
      e.preventDefault();const text=input.value.trim();if(!text||input.disabled)return
      const k=randTok();input.disabled=true
      if(await patch(()=>({comments:{[k]:{text,at:Date.now(),by:S.me}}}))){delete S.chatText[id];S.chatOpen[id]=true;render()}
      input.disabled=false
    }
    row.onclick=e=>{
      const a=e.target.closest('[data-ga]')?.dataset.ga
      if(!a)return
      const g=S.ideas.items[id]
      if(a==='edit')return gameForm({...g,id})
      if(a==='remove'&&!confirm('Spielvorschlag zurückziehen?'))return
      patch(x=>{
        if(a==='star')return isAdmin()?{star:!x.star}:null
        if(a==='remove')return isAdmin()||x.by===S.me?{removed:true}:null
        if(a==='join')return {join:{[me]:!x.join?.[me]}}
        const vote=a==='up'?1:-1
        return {votes:{[me]:x.votes?.[me]===vote?0:vote}}
      })
    }
  })
}


function mealEditor(m) {
  const box=$('#ingredients'), total=$('#foodEstimate')
  const decimal=x=>Number(x.trim().replace(',','.'))
  function rows(strict=false){
    const items=[]
    for(const row of box.querySelectorAll('.food-line')){
      const [n,q,u,c]=row.querySelectorAll('input,select')
      if(!n.value.trim()&&!q.value&&!c.value)continue
      const qty=decimal(q.value),cost=c.value.trim()?Math.round(decimal(c.value)*100):null
      if(!n.value.trim()||!Number.isFinite(qty)||qty<=0||qty>1000000||cost!==null&&(!Number.isSafeInteger(cost)||cost<0)){
        if(strict){row.querySelector('input').focus();throw Error('Zutat, Menge und Preis prüfen.')}
        continue
      }
      items.push({name:n.value.trim(),qty,unit:u.value,cost,manual:row.dataset.manual==='yes'})
    }
    return items
  }
  function update(){
    const a=rows()
    total.textContent=a.length?'Ca. '+eur(a.reduce((s,x)=>s+(x.cost||0),0))+(a.some(x=>x.cost==null)?' · teilweise ohne Preis':''):''
  }
  function add(item={},focus=false){
    const row=document.createElement('li')
    row.className='food-line'
    row.innerHTML='<input aria-label="Zutat" placeholder="z. B. Nudeln" list="foodNames" maxlength="60"><input aria-label="Menge" inputmode="decimal" placeholder="Menge"><select aria-label="Einheit">'+Kitchen.units.map(u=>'<option>'+u+'</option>').join('')+'</select><input aria-label="Geschätzter Gesamtpreis in Euro" inputmode="decimal" placeholder="ca. €"><button class="link" type="button" aria-label="Zutat entfernen">×</button>'
    box.append(row)
    const [n,q,u,c]=row.querySelectorAll('input,select')
    n.value=item.name||'';q.value=item.qty==null?'':String(item.qty).replace('.',',');u.value=item.unit||'Stück'
    c.value=item.cost==null?'':(item.cost/100).toFixed(2).replace('.',',')
    if(item.manual)row.dataset.manual='yes'
    function suggest(){
      const cost=Kitchen.estimate(n.value,decimal(q.value),u.value)
      if(row.dataset.manual!=='yes')c.value=cost!=null&&decimal(q.value)>0&&Number.isFinite(cost)?(cost/100).toFixed(2).replace('.',','):''
      update()
    }
    n.oninput=()=>{const f=Kitchen.lookup(n.value);if(f)u.value=f[1];suggest()}
    q.oninput=u.onchange=suggest
    c.oninput=()=>{row.dataset.manual=c.value?'yes':'no';update()}
    c.onblur=()=>{if(!c.value)suggest()}
    row.querySelector('button').onclick=()=>{row.remove();update()}
    row.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add({},true)}}
    if(focus)n.focus()
  }
  for(const item of m?.ingredients?.length?m.ingredients:[{}])add(item)
  $('#foodAdd').onclick=()=>add({},true)
  update()
  return ()=>rows(true)
}
function foodPanel(items,filter){
  if(!items.length)return ''
  const sum=items.reduce((s,x)=>s+x.cents,0)
  return `<section class="frame grocery"><div class="food-total"><h2>Aus dem Kochplan</h2><b>ca. ${eur(sum)}</b></div>
  <p class="muted small">Planwert für alle Gerichte${items.some(x=>x.unknown)?' · unvollständig, Preise fehlen':''} · keine Buchung in der Kasse</p>
  <ul class="shop">${items.filter(x=>filter==='all'||x.done===(filter==='done')).map(x=>`<li class="si ${x.done?'done':''}"><button type="button" class="tick" data-food="${esc(x.id)}" aria-label="${esc(x.name)} gekauft" aria-pressed="${x.done}">${x.done?'✓':''}</button><div class="si-main"><b>${esc(x.name)}</b> <span class="qty">${x.qty.toLocaleString('de-DE')} ${esc(x.unit)}</span><small class="si-meta">${x.dishes.map(esc).join(' · ')}</small></div><span>${x.unknown?(x.cents?'ab '+eur(x.cents):'Preis offen'):'ca. '+eur(x.cents)}</span></li>`).join('')}</ul></section>`
}



function sampleRounds(){
  const members=NAMES.map(idOf)
  return CM.PR_TEMPLATES.map((t,i)=>{
    const close=CM.berlinTs(...t.close),r={members,close,min:5}
    const docs=Object.fromEntries(members.map((id,j)=>{
      const order=members.filter(k=>k!==id).sort((a,b)=>hashN(i+'-'+j+'-'+a)%997-hashN(i+'-'+j+'-'+b)%997)
      return [id,{final:order,finalAt:close-60000}]
    }))
    return {id:'sample'+i,name:t.name,result:CM.packPr(CM.prResult(r,docs)),publishedAt:close}
  })
}
function previewTools(k){
  if(!isAdmin())return ''
  const power=k==='pr',active=power?S.demoPower:S.demoCards
  const topics=power?['Erster Eindruck und Rollen','Entwicklung seit Januar','Aktuelle Form vor der LAN','Leistung vor Ort']:['Grundwerte für alle sechs Kategorien','Fortschritt seit der ersten Bewertung']
  return `<section class="frame sandbox65"><small>NUR FÜR DICH · VORSCHAU</small>
    <h2>${power?'Vier Runden im Vergleich':'Scouting und Kartenwerte'}</h2>
    <p>Die Vorschau verändert weder Stimmen noch Freigaben.</p>
    <button class="btn gold sm" id="sampleSwitch">${active?'Beispieldaten ausblenden':'Beispieldaten anzeigen'}</button>
    <details><summary>Rundenplan und Kriterien</summary>${RK[k].tpl.map((t,i)=>{
      const r=rounds(k).find(x=>x.name===t.name)
      return `<p><b>${esc(r?.name||t.name)}</b> · ${esc(r?CM.ROUND_LABEL[rState(r)]:'Vorlage')}<br>${fmtDT(r?.open||CM.berlinTs(...t.open))} bis ${fmtDT(r?.close||CM.berlinTs(...t.close))}<br>${topics[i]}</p>`
    }).join('')}</details>
    ${active?'<b class="sampleLabel">BEISPIELDATEN</b>':''}
    ${active&&!power?`<label>Spieler<select id="samplePlayer">${NAMES.map(n=>`<option ${n===S.testPlayer?'selected':''}>${esc(n)}</option>`).join('')}</select></label><div id="sampleMetrics"></div>`:''}
    </section>`
}
function demoCard(n){
 const c=cardData(n)
 const a=Object.fromEntries(CARD.attrs.map((x,i)=>[x.id,S.testStats?.[c.id]?.[x.id]??(48+hashN(n+x.id)%48)]))
 const o=CM.ovr(a,CARD)
 return {...c,a,o,tier:CM.tierOf(o,CARD),ed:'DEMO',dO:null,rating:false}
}
function bindPreview(k){
  if(!isAdmin())return
  const power=k==='pr'
  $('#sampleSwitch').onclick=()=>{if(power)S.demoPower=!S.demoPower;else S.demoCards=!S.demoCards;render(true)}
  if(power||!S.demoCards)return
  const select=$('#samplePlayer')
  select.onchange=()=>{S.testPlayer=select.value;render(true)}
  const n=select.value||NAMES[0],c=demoCard(n)
  $('#sampleMetrics').innerHTML=`<h3>${esc(n)} · OVR <b id="sampleOvr">${c.o} · ${esc(c.tier?.t)}</b></h3>${CARD.attrs.map(x=>`<label>${esc(x.t)} · ${x.w}% <small>${esc(x.d)}</small><input type="range" min="10" max="99" value="${c.a[x.id]}" data-skill="${x.id}"><output>${c.a[x.id]}</output></label>`).join('')}<button class="btn ghost sm" id="sampleReset">Zurücksetzen</button>`
  $('#sampleReset').onclick=()=>{S.testStats={};render(true)}
  $('#sampleMetrics').oninput=e=>{
    const key=e.target.dataset.skill
    if(!key)return
    S.testStats??={};S.testStats[c.id]??={};S.testStats[c.id][key]=+e.target.value
    e.target.nextElementSibling.textContent=e.target.value
    const next=demoCard(n);$('#sampleOvr').textContent=next.o+' · '+next.tier.t
    const tile=document.querySelector('.pc-grid [data-pc="'+c.id+'"]')
    if(tile)tile.outerHTML=cardHtml(next)
  }
}
function gameExtras(games){
  const pool=new Set(),roles={},champs={},time=games.filter(g=>g.dur>0)
  let loss=0,worst=0
  for(const g of [...games].sort((a,b)=>a.t-b.t)){
    if(g.c){pool.add(g.c);bump(champs,g.c,g.w)}
    if(g.pos)bump(roles,g.pos,g.w)
    loss=g.w?0:loss+1;worst=Math.max(worst,loss)
  }
  return {pool:pool.size,roles,champs,worst,duration:time.length?time.reduce((a,g)=>a+g.dur,0):null,longest:time.length?Math.max(...time.map(g=>g.dur)):null}
}
function duelLauncher(){
  if(S.guest)return ''
  const opts=n=>NAMES.map(x=>`<option value="${idOf(x)}" ${x===n?'selected':''}>${esc(x)}</option>`).join('')
  return `<section class="frame versus"><b>Head-to-Head</b><select aria-label="Erster Spieler" id="vsA">${opts(S.me)}</select><span>vs.</span><select id="vsB" aria-label="Gegner"><option value="">Gegner wählen</option>${opts()}</select><button type="button" class="btn gold sm" id="vsStart">Vergleich starten</button></section>`
}
const WRAP_AT=Date.parse('2027-04-05T18:00:00+02:00')
function wrapLock(){
  openDlg(`<div class="dlg-form wrap-cover"><button type="button" class="x" data-close>${ICON.x}</button><small>pYo · HOUSTRUP 2027</small><h2>🔒 pYo Wrapped</h2><p>Eure LAN-Woche und die Ranked-Challenge im Rückblick.</p><h2>${openCd(WRAP_AT)}</h2><p>5. April 2027 · 18 Uhr deutscher Zeit</p></div>`)
  $('#dlgBody [data-close]').onclick=closeDlg
}
function wrapBanner(){
  const b=$('#wrapLink')
  b.textContent=(Date.now()<WRAP_AT?'🔒 ':'')+'pYo Wrapped'
  b.onclick=e=>{if(Date.now()<WRAP_AT){e.preventDefault();wrapLock()}}
}
function viewWrapped(v){
  if(Date.now()<WRAP_AT){
    v.innerHTML=`<section class="frame wrap-cover"><h1>🔒 pYo Wrapped</h1><h2>${openCd(WRAP_AT)}</h2><p>5. April 2027 · 18 Uhr</p></section>`
    return
  }
  const scope=S.wrapScope||'lan',lan=scope==='lan'
  const source=lan?'lan':'ch',groups=NAMES.map(n=>[n,h2hGames(n,source).filter(g=>lan?g.t>=T_ARRIVE&&g.t<T_LEAVE:g.t>=CHS.start&&g.t<CHS.end)])
  const all=groups.flatMap(([,g])=>g),unique=new Set(all.map(x=>x.id))
  const hours=g=>g==null?'–':hhN(g/3600,1)+' h'
  const summary=gameExtras(all)
  const podium=(a,fn)=>Object.entries(a).sort((a,b)=>b[1].g-a[1].g).map(([k,x])=>`<li><span>${esc(fn(k))}</span><b>${x.g} · ${hhPct(x.w/x.g)}</b></li>`).join('')||'<li>Keine Einträge</li>'
  const metric=(t,val)=>`<div><small>${t}</small><b>${val}</b></div>`
  const rounds=lan?(S.ev?.lanRounds||[]).filter(r=>r.win&&!r.cancel):[]
  const standings=lan?{}:{s:chStand('s'),f:chStand('f')}
  const profile=([name,games])=>{
    const u=idOf(name),x=H.summary(games),e=gameExtras(games),duos={},vs={}
    const mine=rounds.filter(r=>[...r.a,...r.b].some(p=>p.id===u))
    const wins=mine.filter(r=>r[r.win]?.some(p=>p.id===u)).length
    for(const [other,list] of groups){
      if(other===name)continue
      const d=H.duels(games,list)
      if(d.together.g)duos[other]=d.together
      if(d.against.g)vs[other]={g:d.against.g,w:d.against.a}
    }
    const queue=['s','f'].map(q=>{
      const y=H.summary(games.filter(g=>g.q===q)),p=standings[q]?.rows.find(r=>r.n===name)
      return y.g?`<p><b>${CH.QUEUE_NAME[q]}</b> · ${y.w} Siege / ${y.l} Niederlagen · ${hhPct(y.wr)} ${p?' · pYo '+CH.fmtScore(p.score)+(p.q?' · Platz '+p.place:' · nicht qualifiziert'):''}</p>`:''
    }).join('')
    return `<details class="frame recap65" style="--player:${colorOf(name)}" ${S.wrapName===name?'open':''}><summary>${ava(name,'ava')}<b>${esc(name)}</b> <span>${games.length} Spiele · ${hhPct(x.wr)}</span></summary>
    ${mine.length?`<p>Internes 5v5 · ${wins} Siege aus ${mine.length} Partien</p>`:''}
    ${!games.length?'<p>Keine passenden Ranked-Spiele erfasst.</p>':`${queue}
    <div class="numbers65">${metric('Spielzeit',hours(e.duration))}${metric('Längstes Spiel',hhDur(e.longest))}${metric('Championpool',e.pool)}${metric('K / D / A',x.K+' / '+x.D+' / '+x.A)}${metric('KDA',x.ratio==='perfect'?'Perfect':hhN(x.ratio,2))}${metric('Kill-Beteiligung',hhPct(x.kp.v))}${metric('CS/min',hhN(x.csm.v))}${metric('Schaden/min',hhN(x.dpm.v,0))}${metric('Vision/min',hhN(x.vpm.v,2))}${metric('Siegesserie',x.streak)}${metric('Niederlagenserie',e.worst)}${metric('Ø Kills',hhN(x.k))}</div>
    <p>Letzte Spiele ${hhDots(x.last10)}</p>
    <div class="play-grid">${[['Champions',e.champs,champName],['Rollen',e.roles,k=>H2H_ROLE.find(z=>z[0]===k)?.[1]||k],['Zusammengespielt',duos,k=>k],['Gegeneinander',vs,k=>k]].map(([label,data,fn])=>`<div><h3>${label}</h3><small>Spiele · Siegquote</small><ul>${podium(data,fn)}</ul></div>`).join('')}</div>`}</details>`
  }
  v.innerHTML=`<section class="frame wrap-cover"><small>pYo · DÄNEMARK 2027</small><h1>${lan?'Eine Woche Houstrup':'Eure Ranked-Challenge'}</h1>
   <div class="seg"><button data-wscope="lan" class="${lan?'on':''}">LAN-Woche</button><button data-wscope="ch" class="${lan?'':'on'}">Challenge</button></div>
   <div class="numbers65">${metric('Matches',unique.size)}${metric('Personenstunden',hours(summary.duration))}${metric('Champions',summary.pool)}${metric('Längstes Spiel',hhDur(summary.longest))}</div></section>
   <p class="muted small">Solo/Duo und Flex · Hauptaccounts · nur erfasste Spiele. Fehlende Zeit- und Leistungswerte bleiben unberücksichtigt.</p>
   <button id="expandAll" class="btn ghost sm">Alle aufklappen</button>${groups.map(profile).join('')}`
  v.querySelectorAll('[data-wscope]').forEach(b=>b.onclick=()=>{S.wrapScope=b.dataset.wscope;render(true)})
  $('#expandAll').onclick=e=>{const nodes=[...v.querySelectorAll('.recap65')],open=nodes.some(x=>!x.open);nodes.forEach(x=>x.open=open);e.target.textContent=open?'Alle schließen':'Alle aufklappen'}
}


boot();
