(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=null,t=null,n=`unknown`;function r(r,i=null){e=r,t=i,n=`unknown`}function i(e=n){switch(e){case`hand`:return`gesture`;case`touch`:return`touch`;case`mouse`:case`wheel`:case`pen`:return`mouse`;case`keys`:return`keyboard`;default:return`unknown`}}function a(r){(e||t)&&(n=r)}function o(t,r=!1,a=n){if(e)try{e(t,r,i(a))}catch{}}function s(e,n=`hand`){if(t)try{t(e,i(n))}catch{}}var c=null;function l(e,t){try{c?.(e,t,i())}catch{}}var u=`84ba0db5-d088-404a-bb1f-cd3bc5b51231`,d=`https://cloud.umami.is/script.js`,f=`umami.disabled`,p=4e3,m=120,h=[`couture`,`gaia`,`lumina`],g=new Set(`rotate zoom petal_pull dual_pull stamen ribbon close bloom burst scatter supernova tilt aurora pulse link gravity day_night rebirth core clear_links swim pluck string_pull current feed gather resonance breath depth tide switch_world`.split(` `)),_=new Set([`granted`,`denied`,`cancel`,`busy`,`missing`,`model`,`unsupported`]),v=new Set([`no_hand_10s`,`lost_mid_action`,`pinch_miss`,`circle_abort`,`wave_abort`,`hold_short`,`no_gesture_session`]),y=new Set([`petal_pull`,`dual_pull`,`ribbon`,`pulse`,`link`,`swim`,`string_pull`]),b=e=>typeof document<`u`?document.getElementById(e):null;function x(){try{return localStorage.getItem(f)===`1`}catch{return!1}}function S(e=null,t=null,n={}){let i=(n.websiteId??`84ba0db5-d088-404a-bb1f-cd3bc5b51231`??u)?.trim(),o=b(`privacy`),s=b(`privacyDetails`);o&&s&&(o.onclick=()=>{s.hidden=!s.hidden,o.setAttribute(`aria-expanded`,String(!s.hidden)),s.hidden||s.scrollIntoView?.({block:`nearest`})});let l=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(i||``),S=typeof location<`u`&&new URLSearchParams(location.search).has(`perf`);if(!l||S||typeof window<`u`&&window.top!==window.self&&!n.track)return null;let C=n.now||(()=>performance.now()),w=!x(),T=!1,E=0,D=null,O=0,k=!1,A=!1,j=0,M=0,N=0,P=null,F=-1e9,I=-1e9,ee=-1e9,L=new Map,R=[],z=new Map,B=null,te=!1,V=null,ne=()=>h[t?.index??O]||`couture`;function re(){let e=b(`statsOn`),t=b(`statsOff`),n=b(`statsDisabled`),r=b(`statsOptions`),i=b(`statsYes`),a=b(`statsNo`);r&&(r.hidden=!1),n&&(n.hidden=!T),e&&(e.hidden=!w||T),t&&(t.hidden=w||T),i&&i.setAttribute(`aria-pressed`,String(w)),a&&a.setAttribute(`aria-pressed`,String(!w))}function ie(){if(!w||T)return;let e=n.track||(typeof window<`u`&&typeof window.umami?.track==`function`?window.umami.track.bind(window.umami):null);if(e)for(;R.length;){let[t,n]=R.shift();try{e(t,n)}catch{}}}function ae(){if(!(n.track||D||!w||typeof document>`u`))try{let e=document.querySelector(`script[data-website-id="${i}"]`);if(e){D=e,ie();return}let t=document.createElement(`script`);t.defer=!0,t.src=d,t.dataset.websiteId=i,t.dataset.excludeSearch=`true`,t.onload=()=>{T=!1,re(),ie()},t.onerror=()=>{T=!0,re()},D=t,document.head.append(t)}catch{T=!0,re()}}function oe(e,t,n=null,r=p){if(!w||E>=m)return!1;let i=C();if(n){let e=L.get(n);if(e!==void 0&&i-e<r)return!1;L.set(n,i)}let a={};for(let[e,n]of Object.entries(t))[`world`,`gesture`,`reason`,`result`,`method`].includes(e)&&typeof n==`string`&&n.length<=32&&(a[e]=n);return E++,R.length<32&&R.push([e,a]),ie(),!0}function se(e){if(!v.has(e))return!1;let t=ne();return oe(`gesture_fail`,{world:t,reason:e},`fail:${t}:${e}`)}function ce(){P!=null&&(clearTimeout(P),P=null)}function le(){ce(),k&&A&&j>=15e3&&N===0&&se(`no_gesture_session`),k=!1,A=!1,j=0,M=0,N=0,z.clear(),B=null,V=null}function ue(e,t,n){if(!g.has(e))return;let r=C(),i=ne();if(y.has(e)){F=r;for(let e of z.values())e.matched=!0,e.timer&&=(clearTimeout(e.timer),null)}e===`breath`&&(I=r),(e===`scatter`||e===`supernova`)&&(ee=r,V=null),(e===`day_night`||e===`rebirth`||e===`depth`)&&(B=null),n===`gesture`&&(N++,oe(`gesture_trigger`,{world:i,gesture:e},`trig:${i}:${e}`,t?p:900))}if(r(ue,function(e,t){t===`gesture`&&se(e)}),function(e){c=e}((e,t,r)=>{if(e===`depart`)ue(`switch_world`,!1,r),B=null,V=null;else if(e===`arrive`){typeof t==`number`&&(O=t);let e=h[O]||`couture`;oe(`world_enter`,{world:e},`enter:${e}`,1500)}else if(e===`camera_auth`){let e=String(t||``);if(!_.has(e))return;oe(`camera_auth`,{result:e,world:ne()},`auth:${e}`,1e3),e===`granted`&&(k=!0,A=!1,j=0,M=0,N=0,ce(),P=setTimeout(()=>{P=null,!k||A||typeof document<`u`&&document.hidden||se(`no_hand_10s`)},n.noHandMs??1e4))}else e===`camera_close`&&le()}),e?.events){let r=e.events;r.addEventListener(`pinchStart`,({detail:e})=>{e?.source===`hand`&&e.point&&z.set(e.id,{x0:e.point.x,y0:e.point.y,travel:0,at:C(),matched:C()-F<120,timer:null})}),r.addEventListener(`pinchMove`,({detail:e})=>{if(e?.source!==`hand`||!e.point)return;let t=z.get(e.id);t&&(t.travel=Math.max(t.travel,Math.hypot(e.point.x-t.x0,e.point.y-t.y0)),C()-F<120&&(t.matched=!0))}),r.addEventListener(`pinchEnd`,({detail:e})=>{if(e?.source!==`hand`)return;let r=z.get(e.id);if(z.delete(e.id),!r)return;if(e.interrupted){(r.matched||t?.world?.ribbonActive||r.travel>.025)&&se(`lost_mid_action`);return}if(r.matched||C()-F<120)return;let i=ne();if(!(((i===`couture`||i===`gaia`)&&r.travel<.04?n.pairWaitMs??1450:0)>0&&r.travel<.035)&&(r.travel>=.035||i===`lumina`)){let e=C();setTimeout(()=>{F<e&&se(`pinch_miss`)},n.missDelayMs??180)}}),r.addEventListener(`trackingLost`,()=>{t&&(t.circling||t.ribbonActive||t.intent===`ZOOM`||t.intent===`BLOOM`)&&se(`lost_mid_action`)}),r.addEventListener(`handSample`,({detail:e})=>{let n=(e?.hands||[]).filter(e=>e&&!e.missing),r=C();n.length?(A||(A=!0,ce()),M>0&&(j+=Math.min(250,Math.max(0,r-M))),M=r):M=0;let i=ne();if(i===`gaia`||i===`lumina`){let e=e=>!!(e.form?.curled&&e.form.amount<.3&&!e.pinched),t=i===`gaia`&&n.length===2&&n.every(e),a=n.length===1&&e(n[0]);if(t||a)(B===null||te!==t)&&(B=r,te=t);else if(B!==null){let e=r-B,t=te?1150:760;B=null,e>=260&&e<t&&r-I>350&&se(`hold_short`)}}else B=null;if(i===`couture`&&n.length===1&&!t?.busy&&!t?.circling){let e=n[0];if((e.form?.spread||e.form?.amount>.58)&&(e.gap??1)>=.48&&!e.pinched&&e.center){if(!V||V.id!==e.id||r-V.last>240)V={id:e.id,x0:e.center.x,y0:e.center.y,maxDx:0,t0:r,last:r};else{let t=Math.abs(e.center.x-V.x0);Math.abs(e.center.y-V.y0)<.26&&t>=V.maxDx&&(V.maxDx=t,V.peakAt=r),V.last=r}}else if(V){let e=V;V=null;let t=Math.max(1,(e.peakAt||e.last)-e.t0),n=e.maxDx*1e3/t;r-ee>500&&e.maxDx>=.105&&n<.47&&n>=.14&&se(`wave_abort`)}}else if(V&&r-V.last>260){let e=V;V=null;let t=Math.max(1,(e.peakAt||e.last)-e.t0),n=e.maxDx*1e3/t;r-ee>500&&e.maxDx>=.105&&n<.47&&n>=.14&&se(`wave_abort`)}})}function de(e){w=!!e,function(e){try{e?localStorage.setItem(f,`1`):localStorage.removeItem(f)}catch{}}(!w),w?ae():R.length=0,re()}let fe=b(`statsYes`),pe=b(`statsNo`);return fe&&(fe.onclick=()=>de(!0)),pe&&(pe.onclick=()=>de(!1)),typeof window<`u`&&(window.addEventListener(`pointerdown`,e=>a(e.pointerType),!0),window.addEventListener(`click`,e=>{e.detail===0?a(`keys`):e.pointerType&&a(e.pointerType)},!0),window.addEventListener(`keydown`,()=>a(`keys`),!0),window.addEventListener(`pagehide`,()=>le()),window.addEventListener(`storage`,e=>{(e.key===f||e.key===null)&&(w=!x(),re())})),re(),ae(),{setEnabled:de,finishCameraSession:le,get enabled(){return w},get sentCount(){return E}}}var C=1e3,w=1001,T=1002,E=1003,D=1004,O=1005,k=1006,A=1007,j=1008,M=1009,N=1010,P=1011,F=1012,I=1013,ee=1014,L=1015,R=1016,z=1017,B=1018,te=1020,V=35902,ne=35899,re=1021,ie=1022,ae=1023,oe=1026,se=1027,ce=1028,le=1029,ue=1030,de=1031,fe=1033,pe=33776,me=33777,he=33778,ge=33779,_e=35840,ve=35841,ye=35842,be=35843,H=36196,xe=37492,Se=37496,Ce=37488,we=37489,Te=37490,Ee=37491,U=37808,et=37809,tt=37810,nt=37811,W=37812,rt=37813,G=37814,it=37815,at=37816,ot=37817,K=37818,st=37819,ct=37820,lt=37821,ut=36492,dt=36494,ft=36495,pt=36283,mt=36284,ht=36285,gt=36286,_t=2300,vt=2301,yt=2302,bt=2303,xt=2400,St=2401,Ct=2402,wt=3200,Tt=`srgb`,Et=`srgb-linear`,en=`linear`,tn=`srgb`,nn=7680,rn=35044,an=35048,on=2e3;function sn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function cn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ln(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function un(){let e=ln(`canvas`);return e.style.display=`block`,e}var dn={};function fn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function q(...e){e=pn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function J(...e){e=pn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mn(...e){let t=e.join(` `);t in dn||(dn[t]=!0,q(...e))}function hn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var gn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yn=1234567,bn=Math.PI/180,xn=180/Math.PI;function Sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vn[e&255]+vn[e>>8&255]+vn[e>>16&255]+vn[e>>24&255]+`-`+vn[t&255]+vn[t>>8&255]+`-`+vn[t>>16&15|64]+vn[t>>24&255]+`-`+vn[n&63|128]+vn[n>>8&255]+`-`+vn[n>>16&255]+vn[n>>24&255]+vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]).toLowerCase()}function Cn(e,t,n){return Math.max(t,Math.min(n,e))}function wn(e,t){return(e%t+t)%t}function Tn(e,t,n){return(1-n)*e+n*t}function En(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function er(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function tr(e,t){if(t.constructor===Float32Array)return e;let n=er(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function nr(e,t){if(t.constructor===Float32Array)return e;let n=er(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var rr={DEG2RAD:bn,RAD2DEG:xn,generateUUID:Sn,clamp:Cn,euclideanModulo:wn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Tn,damp:function(e,t,n,r){return Tn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(yn=e);let t=yn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*bn},radToDeg:function(e){return e*xn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:En,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:q(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:nr,denormalize:tr},Y=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Cn(this.x,e.x,t.x),this.y=Cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Cn(this.x,e,t),this.y=Cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ir=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:q(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(or.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(or.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Cn(this.x,e.x,t.x),this.y=Cn(this.y,e.y,t.y),this.z=Cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Cn(this.x,e,t),this.y=Cn(this.y,e,t),this.z=Cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ar.copy(this).projectOnVector(e),this.sub(ar)}reflect(e){return this.sub(ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ar=new X,or=new ir,Z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(sr.makeScale(e,t)),this}rotate(e){return mn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(sr.makeRotation(-e)),this}translate(e,t){return mn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sr=new Z,cr=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lr=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ur=function(){let e={enabled:!0,workingColorSpace:Et,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=dr(e.r),e.g=dr(e.g),e.b=dr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?en:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Et]:{primaries:t,whitePoint:r,transfer:en,toXYZ:cr,fromXYZ:lr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:cr,fromXYZ:lr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),e}();function dr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pr,mr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=ln(`canvas`)),pr.width=e.width,pr.height=e.height;let t=pr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ln(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=dr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(dr(t[e]/255)*255):t[e]=dr(t[e]);return{data:t,width:e.width,height:e.height}}return q(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hr=0,gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_r(r[t].image)):e.push(_r(r[t]))}else e=_r(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _r(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(q(`Texture: Unable to serialize Texture.`),{})}var vr=0,yr=new X,br=class e extends _n{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=w,i=w,a=k,o=j,s=ae,c=M,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=Sn(),this.name=``,this.source=new gr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yr).x}get height(){return this.source.getSize(yr).y}get depth(){return this.source.getSize(yr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){q(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case C:e.x-=Math.floor(e.x);break;case w:e.x=e.x<0?0:1;break;case T:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case C:e.y-=Math.floor(e.y);break;case w:e.y=e.y<0?0:1;break;case T:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};br.DEFAULT_IMAGE=null,br.DEFAULT_MAPPING=300,br.DEFAULT_ANISOTROPY=1;var xr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Cn(this.x,e.x,t.x),this.y=Cn(this.y,e.y,t.y),this.z=Cn(this.z,e.z,t.z),this.w=Cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Cn(this.x,e,t),this.y=Cn(this.y,e,t),this.z=Cn(this.z,e,t),this.w=Cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sr=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:k,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xr(0,0,e,t),this.scissorTest=!1,this.viewport=new xr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new br({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:k,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cr=class extends Sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends br{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=E,this.minFilter=E,this.wrapR=w,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Tr=class extends br{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=E,this.minFilter=E,this.wrapR=w,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Er=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ei.setFromMatrixColumn(e,0).length(),i=1/ei.setFromMatrixColumn(e,1).length(),a=1/ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ni,e,ri)}lookAt(e,t,n){let r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ii.crossVectors(n,oi),ii.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ii.crossVectors(n,oi)),ii.normalize(),ai.crossVectors(oi,ii),r[0]=ii.x,r[4]=ai.x,r[8]=oi.x,r[1]=ii.y,r[5]=ai.y,r[9]=oi.y,r[2]=ii.z,r[6]=ai.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ei.set(r[0],r[1],r[2]).length(),o=ei.set(r[4],r[5],r[6]).length(),s=ei.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ti.copy(this);let c=1/a,l=1/o,u=1/s;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=l,ti.elements[5]*=l,ti.elements[6]*=l,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ei=new X,ti=new Er,ni=new X(0,0,0),ri=new X(1,1,1),ii=new X,ai=new X,oi=new X,si=new Er,ci=new ir,li=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:q(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return si.makeRotationFromQuaternion(e),this.setFromRotationMatrix(si,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ci.setFromEuler(this),this.setFromQuaternion(ci,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER=`XYZ`;var ui=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},di=0,fi=new X,pi=new ir,mi=new Er,hi=new X,gi=new X,_i=new X,vi=new ir,yi=new X(1,0,0),bi=new X(0,1,0),xi=new X(0,0,1),Si={type:`added`},Ci={type:`removed`},wi={type:`childadded`,child:null},Ti={type:`childremoved`,child:null},Ei=class e extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=Sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new li,r=new ir,i=new X(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Er},normalMatrix:{value:new Z}}),this.matrix=new Er,this.matrixWorld=new Er,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ui,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.multiply(pi),this}rotateOnWorldAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.premultiply(pi),this}rotateX(e){return this.rotateOnAxis(yi,e)}rotateY(e){return this.rotateOnAxis(bi,e)}rotateZ(e){return this.rotateOnAxis(xi,e)}translateOnAxis(e,t){return fi.copy(e).applyQuaternion(this.quaternion),this.position.add(fi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yi,e)}translateY(e){return this.translateOnAxis(bi,e)}translateZ(e){return this.translateOnAxis(xi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hi.copy(e):hi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(gi,hi,this.up):mi.lookAt(hi,gi,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),pi.setFromRotationMatrix(mi),this.quaternion.premultiply(pi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(J(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null):J(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ci),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,e,_i),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,vi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Ei.DEFAULT_UP=new X(0,1,0),Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ea=class extends Ei{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ta={type:`move`},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ea,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ea,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ea,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ta)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ea;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ra={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ia={h:0,s:0,l:0},aa={h:0,s:0,l:0};function oa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var sa=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ur.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ur.workingColorSpace){return this.r=e,this.g=t,this.b=n,ur.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ur.workingColorSpace){if(e=wn(e,1),t=Cn(t,0,1),n=Cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oa(i,r,e+1/3),this.g=oa(i,r,e),this.b=oa(i,r,e-1/3)}return ur.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(t){t!==void 0&&parseFloat(t)<1&&q(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:q(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);q(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=ra[e.toLowerCase()];return n===void 0?q(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return ur.workingToColorSpace(ca.copy(this),e),Math.round(Cn(ca.r*255,0,255))*65536+Math.round(Cn(ca.g*255,0,255))*256+Math.round(Cn(ca.b*255,0,255))}getHexString(e=Tt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ur.workingColorSpace){ur.workingToColorSpace(ca.copy(this),t);let n=ca.r,r=ca.g,i=ca.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ur.workingColorSpace){return ur.workingToColorSpace(ca.copy(this),t),e.r=ca.r,e.g=ca.g,e.b=ca.b,e}getStyle(e=Tt){ur.workingToColorSpace(ca.copy(this),e);let t=ca.r,n=ca.g,r=ca.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ia),this.setHSL(ia.h+e,ia.s+t,ia.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ia),e.getHSL(aa);let n=Tn(ia.h,aa.h,t),r=Tn(ia.s,aa.s,t),i=Tn(ia.l,aa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ca=new sa;sa.NAMES=ra;var la=class extends Ei{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ua=new X,da=new X,fa=new X,pa=new X,ma=new X,ha=new X,ga=new X,_a=new X,va=new X,ya=new X,ba=new xr,xa=new xr,Sa=new xr,Ca=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ua.subVectors(e,t),r.cross(ua);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ua.subVectors(r,t),da.subVectors(n,t),fa.subVectors(e,t);let a=ua.dot(ua),o=ua.dot(da),s=ua.dot(fa),c=da.dot(da),l=da.dot(fa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pa)!==null&&pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,pa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,pa.x),s.addScaledVector(a,pa.y),s.addScaledVector(o,pa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ba.setScalar(0),xa.setScalar(0),Sa.setScalar(0),ba.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ba,i.x),a.addScaledVector(xa,i.y),a.addScaledVector(Sa,i.z),a}static isFrontFacing(e,t,n,r){return ua.subVectors(n,t),da.subVectors(e,t),ua.cross(da).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ua.subVectors(this.c,this.b),da.subVectors(this.a,this.b),ua.cross(da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ma.subVectors(r,n),ha.subVectors(i,n),_a.subVectors(e,n);let s=ma.dot(_a),c=ha.dot(_a);if(s<=0&&c<=0)return t.copy(n);va.subVectors(e,r);let l=ma.dot(va),u=ha.dot(va);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ma,a);ya.subVectors(e,i);let f=ma.dot(ya),p=ha.dot(ya);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ha,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ga.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ga,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ma,a).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wa=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ea):Ea.fromBufferAttribute(r,t),Ea.applyMatrix4(e.matrixWorld),this.expandByPoint(Ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ea),Ea.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),co.subVectors(this.max,so),to.subVectors(e.a,so),no.subVectors(e.b,so),ro.subVectors(e.c,so),io.subVectors(no,to),ao.subVectors(ro,no),oo.subVectors(to,ro);let t=[0,-io.z,io.y,0,-ao.z,ao.y,0,-oo.z,oo.y,io.z,0,-io.x,ao.z,0,-ao.x,oo.z,0,-oo.x,-io.y,io.x,0,-ao.y,ao.x,0,-oo.y,oo.x,0];return!fo(t,to,no,ro,co)||(t=[1,0,0,0,1,0,0,0,1],!fo(t,to,no,ro,co))?!1:(lo.crossVectors(io,ao),t=[lo.x,lo.y,lo.z],fo(t,to,no,ro,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ta=[new X,new X,new X,new X,new X,new X,new X,new X],Ea=new X,eo=new wa,to=new X,no=new X,ro=new X,io=new X,ao=new X,oo=new X,so=new X,co=new X,lo=new X,uo=new X;function fo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){uo.fromArray(e,a);let o=i.x*Math.abs(uo.x)+i.y*Math.abs(uo.y)+i.z*Math.abs(uo.z),s=t.dot(uo),c=n.dot(uo),l=r.dot(uo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var po=new X,mo=new Y,ho=0,go=class extends _n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ho++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rn,this.updateRanges=[],this.gpuType=L,this.version=0,this._normalizationScale=e===void 0?void 0:er(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXYZ(t,po.x,po.y,po.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix4(e),this.setXYZ(t,po.x,po.y,po.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyNormalMatrix(e),this.setXYZ(t,po.x,po.y,po.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.transformDirection(e),this.setXYZ(t,po.x,po.y,po.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?tr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nr(e,this.array):Math.round(e*t)}},_o=class extends go{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vo=class extends go{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yo=class extends go{constructor(e,t,n){super(new Float32Array(e),t,n)}},bo=new wa,xo=new X,So=new X,Co=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(So)),this.expandByPoint(xo.copy(e.center).sub(So))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wo=0,To=new Er,Eo=new Ei,es=new X,ts=new wa,ns=new wa,rs=new X,is=class e extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=Sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(sn(e)?vo:_o)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return To.makeRotationFromQuaternion(e),this.applyMatrix4(To),this}rotateX(e){return To.makeRotationX(e),this.applyMatrix4(To),this}rotateY(e){return To.makeRotationY(e),this.applyMatrix4(To),this}rotateZ(e){return To.makeRotationZ(e),this.applyMatrix4(To),this}translate(e,t,n){return To.makeTranslation(e,t,n),this.applyMatrix4(To),this}scale(e,t,n){return To.makeScale(e,t,n),this.applyMatrix4(To),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&q(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ts.setFromBufferAttribute(n),this.morphTargetsRelative?(rs.addVectors(this.boundingBox.min,ts.min),this.boundingBox.expandByPoint(rs),rs.addVectors(this.boundingBox.max,ts.max),this.boundingBox.expandByPoint(rs)):(this.boundingBox.expandByPoint(ts.min),this.boundingBox.expandByPoint(ts.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&J(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(ts.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ns.setFromBufferAttribute(n),this.morphTargetsRelative?(rs.addVectors(ts.min,ns.min),ts.expandByPoint(rs),rs.addVectors(ts.max,ns.max),ts.expandByPoint(rs)):(ts.expandByPoint(ns.min),ts.expandByPoint(ns.max))}ts.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rs.fromBufferAttribute(a,t),o&&(es.fromBufferAttribute(e,t),rs.add(es)),r=Math.max(r,n.distanceToSquared(rs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&J(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){J(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new go(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Y,p=new Y,m=new Y,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new go(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rs.fromBufferAttribute(e,t),rs.normalize(),e.setXYZ(t,rs.x,rs.y,rs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new go(a,r,i)}if(this.index===null)return q(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},as=new X,os=new X,ss=new Z,cs=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=as.subVectors(n,t).cross(os.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(as),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ss.getNormalMatrix(e),r=this.coplanarPoint(as).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ls=0,us=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=Sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new sa(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nn,this.stencilZFail=nn,this.stencilZPass=nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){q(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new sa().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Y().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ds=new X,fs=new X,ps=new X,ms=new X,hs=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fs.copy(e).add(t).multiplyScalar(.5),ps.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(fs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ps),o=ms.dot(this.direction),s=-ms.dot(ps),c=ms.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fs).addScaledVector(ps,d),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),r=ds.dot(ds)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,R=O-P*A,z=k-F*A,B=j-P*N,te=M-F*N,V=B*z-te*R,ne=ee*te-L*B,re=R*L-z*ee;if(r){if(V<0||ne<0||re<0)return null}else if((V<0||ne<0||re<0)&&(V>0||ne>0||re>0))return null;let ie=V+ne+re;if(ie===0)return null;let ae=I*(V*D+ne*A+re*N);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new sa(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_s=new Er,vs=new hs,ys=new Co,bs=new X,xs=new X,Ss=new X,Cs=new X,ws=new X,Ts=new X,Es=new X,ec=new X,tc=class extends Ei{constructor(e=new is,t=new gs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ts.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ws.fromBufferAttribute(s,e),a?Ts.addScaledVector(ws,r):Ts.addScaledVector(ws.sub(t),r))}t.add(Ts)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(i),vs.copy(e.ray).recast(e.near),ys.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ys,bs)===null||vs.origin.distanceToSquared(bs)>(e.far-e.near)**2)||(_s.copy(i).invert(),vs.copy(e.ray).applyMatrix4(_s),(n.boundingBox===null||vs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ec.copy(s),ec.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ec);return c<n.near||c>n.far?null:{distance:c,point:ec.clone(),object:e}}function rc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xs),e.getVertexPosition(c,Ss),e.getVertexPosition(l,Cs);let u=nc(e,t,n,r,xs,Ss,Cs,Es);if(u){let e=new X;Ca.getBarycoord(Es,xs,Ss,Cs,e),i&&(u.uv=Ca.getInterpolatedAttribute(i,s,c,l,e,new Y)),a&&(u.uv1=Ca.getInterpolatedAttribute(a,s,c,l,e,new Y)),o&&(u.normal=Ca.getInterpolatedAttribute(o,s,c,l,e,new X),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new X,materialIndex:0};Ca.getNormal(xs,Ss,Cs,t.normal),u.face=t,u.barycoord=e}return u}var ic=class extends br{constructor(e=null,t=1,n=1,r,i,a,o,s,c=E,l=E,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ac=new Co,oc=new Y(.5,.5),sc=new X,cc=class{constructor(e=new cs,t=new cs,n=new cs,r=new cs,i=new cs,a=new cs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new Er,uc=class e{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new sa(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new X,pc=new X,mc=new Er,hc=new hs,gc=new Co,_c=new X,vc=new X,yc=class extends Ei{constructor(e=new is,t=new dc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fc.fromBufferAttribute(t,e-1),pc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fc.distanceTo(pc);e.setAttribute(`lineDistance`,new yo(n,1))}else q(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),gc.radius+=i,e.ray.intersectsSphere(gc)===!1)return;mc.copy(r).invert(),hc.copy(e.ray).applyMatrix4(mc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bc(this,e,hc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bc(this,e,hc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bc(this,e,hc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bc(this,e,hc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fc.fromBufferAttribute(s,i),pc.fromBufferAttribute(s,a),n.distanceSqToSegment(fc,pc,_c,vc)>r)return;_c.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_c);if(!(c<t.near||c>t.far))return{distance:c,point:vc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xc=new X,Sc=new X,Cc=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xc.distanceTo(Sc);e.setAttribute(`lineDistance`,new yo(n,1))}else q(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wc=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new sa(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tc=new Er,Ec=new hs,el=new Co,tl=new X,nl=class extends Ei{constructor(e=new is,t=new wc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=i,e.ray.intersectsSphere(el)===!1)return;Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);tl.fromBufferAttribute(l,n),rl(tl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)tl.fromBufferAttribute(l,a),rl(tl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function rl(e,t,n,r,i,a,o){let s=Ec.distanceSqToPoint(e);if(s<n){let n=new X;Ec.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var il=class extends br{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=E,this.minFilter=E,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this}},al=class extends br{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ol=class extends br{constructor(e,t,n=ee,r,i,a,o=E,s=E,c,l=oe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sl=class extends ol{constructor(e,t=ee,n=301,r,i,a=E,o=E,s,c=oe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cl=class extends br{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ll=class e extends is{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yo(c,3)),this.setAttribute(`normal`,new yo(l,3)),this.setAttribute(`uv`,new yo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ul=class e extends is{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new X,r=new X,i=new X;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new X;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new X;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new yo(i,3)),this.setAttribute(`normal`,new yo(i.slice(),3)),this.setAttribute(`uv`,new yo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new X,t=new X,n=new X,r=new X,o=new Y,s=new Y,c=new Y;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},dl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){q(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new Y:new X);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],i=[],a=[],o=new X,s=new Er;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new X)}i[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Cn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Cn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fl=class extends dl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Y){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pl=class extends fl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ml(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hl=new X,gl=new X,_l=new ml,vl=new ml,yl=new ml,bl=class extends dl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(gl.subVectors(r[0],r[1]).add(r[0]),c=gl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(hl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=hl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_l.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),vl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),yl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(_l.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),vl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),yl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(_l.calc(s),vl.calc(s),yl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Cl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var wl=class extends dl{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Cl(e,r.x,i.x,a.x,o.x),Cl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends dl{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Cl(e,r.x,i.x,a.x,o.x),Cl(e,r.y,i.y,a.y,o.y),Cl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends dl{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends dl{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends dl{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sl(e,r.x,i.x,a.x),Sl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends dl{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Sl(e,r.x,i.x,a.x),Sl(e,r.y,i.y,a.y),Sl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:bl,CubicBezierCurve:wl,CubicBezierCurve3:Tl,EllipseCurve:fl,LineCurve:El,LineCurve3:eu,QuadraticBezierCurve:tu,QuadraticBezierCurve3:nu,SplineCurve:class extends dl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Y){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(xl(o,s.x,c.x,l.x,u.x),xl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this}}}),iu=class e extends ul{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},au=class e extends ul{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ou=class e extends is{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yo(p,3)),this.setAttribute(`normal`,new yo(m,3)),this.setAttribute(`uv`,new yo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},su=class e extends is{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new X,d=new X,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yo(p,3)),this.setAttribute(`normal`,new yo(m,3)),this.setAttribute(`uv`,new yo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cu=class e extends is{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new X,f=new X,p=new X;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yo(c,3)),this.setAttribute(`normal`,new yo(l,3)),this.setAttribute(`uv`,new yo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lu=class e extends is{constructor(e=new nu(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,s=new X,c=new Y,l=new X,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new yo(u,3)),this.setAttribute(`normal`,new yo(d,3)),this.setAttribute(`uv`,new yo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ru[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function uu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fu(i))i.isRenderTargetTexture?(q(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function du(e){let t={};for(let n=0;n<e.length;n++){let r=uu(e[n]);for(let e in r)t[e]=r[e]}return t}function fu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ur.workingColorSpace}var hu={clone:uu,merge:du},gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vu=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uu(e.uniforms),this.uniformsGroups=pu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new sa().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new xr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Er().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yu=class extends vu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bu=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=wt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xu=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Su(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Tu=class extends wu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xt,endingEnd:xt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case St:i=e,o=2*t-n;break;case Ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case St:a=e,s=2*n-t;break;case Ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Eu=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ed=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},td=class extends wu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=id(n,t,g,y,r);i[p]=nd(x,o,_,b,m)}return i}};function nd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function id(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=nd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ad=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Su(t,this.TimeBufferType),this.values=Su(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Su(e.times,Array),values:Su(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cu(e.settings)&&(n.settings={inTangents:Su(e.settings.inTangents,Array),outTangents:Su(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new td(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _t:t=this.InterpolantFactoryMethodDiscrete;break;case vt:t=this.InterpolantFactoryMethodLinear;break;case yt:t=this.InterpolantFactoryMethodSmooth;break;case bt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return q(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _t;case this.InterpolantFactoryMethodLinear:return vt;case this.InterpolantFactoryMethodSmooth:return yt;case this.InterpolantFactoryMethodBezier:return bt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cu(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cu(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(J(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(J(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){J(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){J(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&cn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){J(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function od(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ad.prototype.ValueTypeName=``,ad.prototype.TimeBufferType=Float32Array,ad.prototype.ValueBufferType=Float32Array,ad.prototype.DefaultInterpolation=vt;var cd=class extends ad{constructor(e,t,n){super(e,t,n)}};cd.prototype.ValueTypeName=`bool`,cd.prototype.ValueBufferType=Array,cd.prototype.DefaultInterpolation=_t,cd.prototype.InterpolantFactoryMethodLinear=void 0,cd.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends ad{constructor(e,t,n,r){super(e,t,n,r)}};ld.prototype.ValueTypeName=`color`;var ud=class extends ad{constructor(e,t,n,r){super(e,t,n,r)}};ud.prototype.ValueTypeName=`number`;var dd=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ir.slerpFlat(i,0,a,c-o,a,c,s);return i}},fd=class extends ad{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dd(this.times,this.values,this.getValueSize(),e)}};fd.prototype.ValueTypeName=`quaternion`,fd.prototype.InterpolantFactoryMethodSmooth=void 0;var pd=class extends ad{constructor(e,t,n){super(e,t,n)}};pd.prototype.ValueTypeName=`string`,pd.prototype.ValueBufferType=Array,pd.prototype.DefaultInterpolation=_t,pd.prototype.InterpolantFactoryMethodLinear=void 0,pd.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends ad{constructor(e,t,n,r){super(e,t,n,r)}};md.prototype.ValueTypeName=`vector`;var hd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(gd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!gd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function gd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var _d=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},vd=class{constructor(e){this.manager=e===void 0?_d:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var yd=new WeakMap,bd=class extends vd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=yd.get(a);e===void 0&&(e=[],yd.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ln(`img`);function s(){l(),t&&t(this);let n=yd.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}yd.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),hd.remove(`image:${e}`);let n=yd.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}yd.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},xd=class extends vd{constructor(e){super(e)}load(e,t,n,r){let i=new br,a=new bd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Sd=new X,Cd=new ir,wd=new X,Td=class extends Ei{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Er,this.projectionMatrix=new Er,this.projectionMatrixInverse=new Er,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sd,Cd,wd),wd.x===1&&wd.y===1&&wd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sd,Cd,wd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Sd,Cd,wd),wd.x===1&&wd.y===1&&wd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sd,Cd,wd.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ed=new X,ef=new Y,tf=new Y,nf=class extends Td{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xn*2*Math.atan(Math.tan(bn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ed.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ed.x,Ed.y).multiplyScalar(-e/Ed.z),Ed.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ed.x,Ed.y).multiplyScalar(-e/Ed.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rf=class extends Td{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=-90,of=1,sf=class extends Ei{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nf(af,of,e,t);r.layers=this.layers,this.add(r);let i=new nf(af,of,e,t);i.layers=this.layers,this.add(i);let a=new nf(af,of,e,t);a.layers=this.layers,this.add(a);let o=new nf(af,of,e,t);o.layers=this.layers,this.add(o);let s=new nf(af,of,e,t);s.layers=this.layers,this.add(s);let c=new nf(af,of,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cf=class extends nf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lf=RegExp(`[\\[\\]\\.:\\/]`,`g`),uf=`[^\\[\\]\\.:\\/]`,df=`((?:WC+[\\/:])*)`.replace(`WC`,uf),ff=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uf),pf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uf),mf=RegExp(`^`+df+`([^\\[\\]:\\/]+)?`+ff+pf+`$`),hf=[`material`,`materials`,`bones`,`map`],gf=class{constructor(e,t,n){let r=n||_f.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_f=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lf,``)}static parseTrackName(e){let t=mf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){q(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){J(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){J(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){J(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){J(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){J(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){J(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_f.Composite=gf,_f.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_f.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_f.prototype.GetterByBindingType=[_f.prototype._getValue_direct,_f.prototype._getValue_array,_f.prototype._getValue_arrayElement,_f.prototype._getValue_toArray],_f.prototype.SetterByBindingTypeAndVersioning=[[_f.prototype._setValue_direct,_f.prototype._setValue_direct_setNeedsUpdate,_f.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_array,_f.prototype._setValue_array_setNeedsUpdate,_f.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_arrayElement,_f.prototype._setValue_arrayElement_setNeedsUpdate,_f.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_fromArray,_f.prototype._setValue_fromArray_setNeedsUpdate,_f.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vf=new Er,yf=class{constructor(e,t,n=0,r=1/0){this.ray=new hs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ui,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):J(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vf),this}intersectObject(e,t=!0,n=[]){return xf(e,this,n,t),n.sort(bf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xf(e[r],this,n,t);return n.sort(bf),n}};function bf(e,t){return e.distance-t.distance}function xf(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xf(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Sf(e,t,n,r){let i=Cf(r);switch(n){case re:return e*t;case ce:case le:return e*t/i.components*i.byteLength;case ue:case de:return e*t*2/i.components*i.byteLength;case ie:return e*t*3/i.components*i.byteLength;case ae:case fe:return e*t*4/i.components*i.byteLength;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:case be:return Math.max(e,16)*Math.max(t,8)/4;case _e:case ye:return Math.max(e,8)*Math.max(t,8)/2;case H:case xe:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Se:case Te:case Ee:case U:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case et:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case W:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case G:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case K:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ct:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ut:case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Cf(e){switch(e){case M:case N:return{byteLength:1,components:1};case F:case P:case R:return{byteLength:2,components:1};case z:case B:return{byteLength:2,components:4};case ee:case I:case L:return{byteLength:4,components:1};case V:case ne:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?q(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function wf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Ef={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new sa(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new sa(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new sa(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new sa(0xffffff)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},ep={basic:{uniforms:du([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Ef.meshbasic_vert,fragmentShader:Ef.meshbasic_frag},lambert:{uniforms:du([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new sa(0)},envMapIntensity:{value:1}}]),vertexShader:Ef.meshlambert_vert,fragmentShader:Ef.meshlambert_frag},phong:{uniforms:du([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new sa(0)},specular:{value:new sa(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ef.meshphong_vert,fragmentShader:Ef.meshphong_frag},standard:{uniforms:du([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new sa(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ef.meshphysical_vert,fragmentShader:Ef.meshphysical_frag},toon:{uniforms:du([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new sa(0)}}]),vertexShader:Ef.meshtoon_vert,fragmentShader:Ef.meshtoon_frag},matcap:{uniforms:du([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Ef.meshmatcap_vert,fragmentShader:Ef.meshmatcap_frag},points:{uniforms:du([Q.points,Q.fog]),vertexShader:Ef.points_vert,fragmentShader:Ef.points_frag},dashed:{uniforms:du([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ef.linedashed_vert,fragmentShader:Ef.linedashed_frag},depth:{uniforms:du([Q.common,Q.displacementmap]),vertexShader:Ef.depth_vert,fragmentShader:Ef.depth_frag},normal:{uniforms:du([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Ef.meshnormal_vert,fragmentShader:Ef.meshnormal_frag},sprite:{uniforms:du([Q.sprite,Q.fog]),vertexShader:Ef.sprite_vert,fragmentShader:Ef.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ef.background_vert,fragmentShader:Ef.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:Ef.backgroundCube_vert,fragmentShader:Ef.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ef.cube_vert,fragmentShader:Ef.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ef.equirect_vert,fragmentShader:Ef.equirect_frag},distance:{uniforms:du([Q.common,Q.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ef.distance_vert,fragmentShader:Ef.distance_frag},shadow:{uniforms:du([Q.lights,Q.fog,{color:{value:new sa(0)},opacity:{value:1}}]),vertexShader:Ef.shadow_vert,fragmentShader:Ef.shadow_frag}};ep.physical={uniforms:du([ep.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new sa(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new sa(0)},specularColor:{value:new sa(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:Ef.meshphysical_vert,fragmentShader:Ef.meshphysical_frag};var tp={r:0,b:0,g:0},np=new Er,rp=new Z;rp.set(-1,0,0,0,1,0,0,0,1);function ip(e,t,n,r,i,a){let o=new sa(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(tp,mu(e)),n.buffers.color.setClear(tp.r,tp.g,tp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new tc(new ll(1,1,1),new vu({name:`BackgroundCubeMaterial`,uniforms:uu(ep.backgroundCube.uniforms),vertexShader:ep.backgroundCube.vertexShader,fragmentShader:ep.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(np.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rp),l.material.toneMapped=ur.getTransfer(i.colorSpace)!==tn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new tc(new ou(2,2),new vu({name:`BackgroundMaterial`,uniforms:uu(ep.background.uniforms),vertexShader:ep.background.vertexShader,fragmentShader:ep.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ur.getTransfer(i.colorSpace)!==tn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ap(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function op(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(q(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&q(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&q(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cs,s=new Z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lp=class extends Cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new al(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ll(5,5,5),i=new vu({name:`CubemapFromEquirect`,uniforms:uu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new tc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=k),new sf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},up=256,dp=3,fp=20,pp=256,mp=16,hp=3,gp=new X,_p=new sa,vp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sf(1,10,null),this._boxMesh=new tc(new ll(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_p));let h=new sf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,En(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yp(e,!1,!1),n=Math.log2(e)-dp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xp(),this._integrationMaterial=Sp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hp)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function yp(e,t,n){return new lp(e,{minFilter:j,generateMipmaps:t,type:R,colorSpace:Et,depthBuffer:n})}function bp(e,t,n){return new vu({name:e,uniforms:t,vertexShader:Ef.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xp(){return bp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sp(){return bp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cp(){return bp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wp(){return bp(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tp(){return bp(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ep(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new lp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new vp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function em(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function tm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?vo:_o)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function nm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function rm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:J(`WebGLInfo: Unknown draw mode:`,r)}}}}function im(e,t,n){let r=new WeakMap,i=new xr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new wr(h,p,m,u);g.type=L,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Y(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function am(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var om={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sm(e,t,n,r,i,a){let o=new Cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new is;u.setAttribute(`position`,new yo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yo([0,2,0,0,2,0],2));let d=new yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new tc(u,d),p=new rf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Cr(t,n,{type:R,depthBuffer:!1,stencilBuffer:!1}),c=new Cr(t,n,{type:R,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ol(t,n),a===!0&&(l.format=se,l.type=te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ur.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=om[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var cm=new br,lm=new ol(1,1),um=new sl(1),dm=new wr,fm=new Tr,pm=new al,mm=[],hm=[],gm=new Float32Array(16),_m=new Float32Array(9),vm=new Float32Array(4);function ym(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mm[i];if(a===void 0&&(a=new Float32Array(i),mm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sm(e,t){let n=hm[t];n===void 0&&(n=new Int32Array(t),hm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bm(n,t))return;e.uniform2fv(this.addr,t),xm(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bm(n,t))return;e.uniform3fv(this.addr,t),xm(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bm(n,t))return;e.uniform4fv(this.addr,t),xm(n,t)}}function eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xm(n,t)}else{if(bm(n,r))return;vm.set(r),e.uniformMatrix2fv(this.addr,!1,vm),xm(n,r)}}function th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xm(n,t)}else{if(bm(n,r))return;_m.set(r),e.uniformMatrix3fv(this.addr,!1,_m),xm(n,r)}}function nh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xm(n,t)}else{if(bm(n,r))return;gm.set(r),e.uniformMatrix4fv(this.addr,!1,gm),xm(n,r)}}function rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bm(n,t))return;e.uniform2iv(this.addr,t),xm(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bm(n,t))return;e.uniform3iv(this.addr,t),xm(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bm(n,t))return;e.uniform4iv(this.addr,t),xm(n,t)}}function sh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bm(n,t))return;e.uniform2uiv(this.addr,t),xm(n,t)}}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bm(n,t))return;e.uniform3uiv(this.addr,t),xm(n,t)}}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bm(n,t))return;e.uniform4uiv(this.addr,t),xm(n,t)}}function dh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dh(lm):cm,n.setTexture2D(t||a,i)}function ph(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fm,i)}function mh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dh(um):pm,n.setTextureCube(t||a,i)}function hh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dm,i)}function gh(e){switch(e){case 5126:return Cm;case 35664:return wm;case 35665:return Tm;case 35666:return Em;case 35674:return eh;case 35675:return th;case 35676:return nh;case 5124:case 35670:return rh;case 35667:case 35671:return ih;case 35668:case 35672:return ah;case 35669:case 35673:return oh;case 5125:return sh;case 36294:return ch;case 36295:return lh;case 36296:return uh;case 35678:case 36198:case 36298:case 36306:case 35682:return fh;case 35679:case 36299:case 36307:return ph;case 35680:case 36300:case 36308:case 36293:return mh;case 36289:case 36303:case 36311:case 36292:return hh}}function _h(e,t){e.uniform1fv(this.addr,t)}function vh(e,t){let n=ym(t,this.size,2);e.uniform2fv(this.addr,n)}function yh(e,t){let n=ym(t,this.size,3);e.uniform3fv(this.addr,n)}function bh(e,t){let n=ym(t,this.size,4);e.uniform4fv(this.addr,n)}function xh(e,t){let n=ym(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sh(e,t){let n=ym(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ch(e,t){let n=ym(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wh(e,t){e.uniform1iv(this.addr,t)}function Th(e,t){e.uniform2iv(this.addr,t)}function Eh(e,t){e.uniform3iv(this.addr,t)}function eg(e,t){e.uniform4iv(this.addr,t)}function tg(e,t){e.uniform1uiv(this.addr,t)}function ng(e,t){e.uniform2uiv(this.addr,t)}function rg(e,t){e.uniform3uiv(this.addr,t)}function ig(e,t){e.uniform4uiv(this.addr,t)}function ag(e,t,n){let r=this.cache,i=t.length,a=Sm(n,i),o;bm(r,a)||(e.uniform1iv(this.addr,a),xm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dh(lm):cm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function og(e,t,n){let r=this.cache,i=t.length,a=Sm(n,i);bm(r,a)||(e.uniform1iv(this.addr,a),xm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fm,a[e])}function sg(e,t,n){let r=this.cache,i=t.length,a=Sm(n,i),o;bm(r,a)||(e.uniform1iv(this.addr,a),xm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?dh(um):pm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cg(e,t,n){let r=this.cache,i=t.length,a=Sm(n,i);bm(r,a)||(e.uniform1iv(this.addr,a),xm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dm,a[e])}function lg(e){switch(e){case 5126:return _h;case 35664:return vh;case 35665:return yh;case 35666:return bh;case 35674:return xh;case 35675:return Sh;case 35676:return Ch;case 5124:case 35670:return wh;case 35667:case 35671:return Th;case 35668:case 35672:return Eh;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return rg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return cg}}var ug=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gh(t.type)}},dg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lg(t.type)}},fg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pg=/(\w+)(\])?(\[|\.)?/g;function mg(e,t){e.seq.push(t),e.map[t.id]=t}function hg(e,t,n){let r=e.name,i=r.length;for(pg.lastIndex=0;;){let a=pg.exec(r),o=pg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mg(n,l===void 0?new ug(s,e,t):new dg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fg(s),mg(n,e)),n=e}}}var gg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _g(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vg=37297,yg=0;function bg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xg=new Z;function Sg(e){ur._getMatrix(xg,ur.workingColorSpace,e);let t=`mat3( ${xg.elements.map(e=>e.toFixed(4))} )`;switch(ur.getTransfer(e)){case en:return[t,`LinearTransferOETF`];case tn:return[t,`sRGBTransferOETF`];default:return q(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Cg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+bg(e.getShaderSource(t),r)}return i}var wg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Tg=new X;function Eg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function e_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function t_(e){return e!==``}function n_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function a_(e){return e.replace(i_,o_)}function o_(e,t){let n=Ef[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return a_(n)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c_(e){return e.replace(s_,l_)}function l_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function u_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var d_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},f_={302:`ENVMAP_MODE_REFRACTION`},p_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function m_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return d_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:f_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:p_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(t_).join(`
`),p=Eg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t_).join(`
`)).length>0&&(g+=`
`)):(h=[u_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(t_).join(`
`),g=[u_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ef.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=wg[t];return n===void 0?(q(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ef.colorspace_pars_fragment,function(e,t){let n=Sg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ur.getLuminanceCoefficients(Tg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Tg.x.toFixed(4)}, ${Tg.y.toFixed(4)}, ${Tg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(t_).join(`
`)),o=a_(o),o=n_(o,n),o=r_(o,n),s=a_(s),s=n_(s,n),s=r_(s,n),o=c_(o),s=c_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_g(i,i.VERTEX_SHADER,v),x=_g(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Cg(i,b,`vertex`),n=Cg(i,x,`fragment`);J(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):q(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new gg(i,m),w=e_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,vg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var h_=0,g_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new __(e),t.set(e,n)),n}},__=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};function v_(e,t,n,r,i,a){let o=new ui,s=new g_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&q(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ep[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,L=ee&&x.isPMREMTexture===!0,R=!!i.aoMap,z=!!i.lightMap,B=!!i.bumpMap&&i.wireframe===!1,te=!!i.normalMap,V=!!i.displacementMap,ne=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,H=de&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=fe&&!!i.transmissionMap,Te=fe&&!!i.thicknessMap,Ee=!!i.gradientMap,U=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,W=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(W=e.toneMapping);let rt=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,G={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ur.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:L,envMapMaxLod:L?rt.length-1:null,envMapSize:L?rt[0].width:null,aoMap:R,lightMap:z,bumpMap:B,normalMap:te,displacementMap:V,emissiveMap:ne,normalMapObjectSpace:te&&i.normalMapType===1,normalMapTangentSpace:te&&i.normalMapType===0,packedNormalMap:te&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:H,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:fe,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:U,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:z&&p(i.lightMap.channel),bumpMapUv:B&&p(i.bumpMap.channel),normalMapUv:te&&p(i.normalMap.channel),displacementMapUv:V&&p(i.displacementMap.channel),emissiveMapUv:ne&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:U&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(te||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||U),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&te===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:W,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&ur.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ne&&i.emissiveMap.isVideoTexture===!0&&ur.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return G.vertexUv1s=c.has(1),G.vertexUv2s=c.has(2),G.vertexUv3s=c.has(3),c.clear(),G},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ep[t];n=hu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function y_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function b_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||b_),r.length>1&&r.sort(t||x_),i.length>1&&i.sort(t||x_)}}}function C_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new S_,e.set(t,[i])):n>=r.length?(i=new S_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function w_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new sa};break;case`SpotLight`:n={position:new X,direction:new X,color:new sa,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new sa,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new sa,groundColor:new sa};break;case`RectAreaLight`:n={color:new sa,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}function T_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var E_=0;function e1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t1(e){let t=new w_,n=T_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new X);let i=new X,a=new Er,o=new Er;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(e1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=E_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n1(e){let t=new t1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n1(e),t.set(n,[a])):r>=i.length?(a=new n1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],s1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],c1=new Er,l1=new X,u1=new X;function d1(e,t,n){let r=new cc,i=new Y,a=new Y,o=new xr,s=new bu,c=new xu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new vu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:i1,fragmentShader:a1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new is;m.setAttribute(`position`,new go(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new tc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(q(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){q(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){q(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Cr(i.x,i.y,{format:ue,type:R,minFilter:k,magFilter:k,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ol(i.x,i.y,L),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=oe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=E,d.map.depthTexture.magFilter=E}else l.isPointLight?(d.map=new lp(i.x),d.map.depthTexture=new sl(i.x,ee)):(d.map=new Cr(i.x,i.y),d.map.depthTexture=new ol(i.x,i.y,ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=oe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=k,d.map.depthTexture.magFilter=k):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=E,d.map.depthTexture.magFilter=E);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l1.setFromMatrixPosition(l.matrixWorld),e.position.copy(l1),u1.copy(e.position),u1.add(o1[t]),e.up.copy(s1[t]),e.lookAt(u1),e.updateMatrixWorld(),n.makeTranslation(-l1.x,-l1.y,-l1.z),c1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Cr(i.x,i.y,{format:ue,type:R}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f1(e,t){let n=new function(){let t=!1,n=new xr,r=null,i=new xr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):te(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):te(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new sa(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new xr().fromArray(F),L=new xr().fromArray(I);function R(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),B(e.DEPTH_TEST),r.setFunc(3),ie(!1),ae(1),B(e.CULL_FACE),re(0);function B(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function te(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let ne={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(te(e.BLEND),p=!1);else if(p===!1&&(B(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:J(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:J(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:J(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:J(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(V[n],V[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ne[r],ne[i],ne[o],ne[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ie(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ae(t){t===0?te(e.CULL_FACE):(B(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(B(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):te(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:B,disable:te,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?te(e.CULL_FACE):B(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):te(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:ae,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?B(e.SCISSOR_TEST):te(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new sa(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ln(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),q(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&q(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];q(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||q(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?en:ur.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,q(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function I(e){L(e.target)}function ee(e){R(e.target)}function L(e){e.removeEventListener(`dispose`,I),F(e),z(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function R(e){e.removeEventListener(`dispose`,ee),F(e),te(e)}function z(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&B(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function B(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function te(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let V=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)q(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)q(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[C]:e.REPEAT,[w]:e.CLAMP_TO_EDGE,[T]:e.MIRRORED_REPEAT},oe={[E]:e.NEAREST,[D]:e.NEAREST_MIPMAP_NEAREST,[O]:e.NEAREST_MIPMAP_LINEAR,[k]:e.LINEAR,[A]:e.LINEAR_MIPMAP_NEAREST,[j]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&q(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&B(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ur.getPrimaries(ur.workingColorSpace),r=o.colorSpace===``?null:ur.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,C=u.dataReady,w=N(o,t);if(o.isDepthTexture)m=M(o.format===se,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,w,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height),C&&fe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(C){if(o.layerUpdates.size>0){let t=Sf(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,w,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,m,t.width,t.height,t.depth),C){if(o.layerUpdates.size>0){let i=Sf(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,w,m,t.width,t.height,t.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,w,m,r.width,r.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ur.getPrimaries(ur.workingColorSpace),r=o.colorSpace===``?null:ur.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),C=o.isVideoTexture!==!0,w=u.__version===void 0||c===!0,T=l.dataReady,E=N(o,h),D;if(le(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=M(o.format===se,o.type),w){if(C)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){C&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,x,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let i=D[r];o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(D=o.mipmaps,C&&w){D.length>0&&E++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),H(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;H(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);H(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)H(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)H(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function H(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ur.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&q(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):J(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=V;return e>=i.maxTextures&&q(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),V+=1,e},this.resetTextureUnits=function(){V=0},this.getTextureUnits=function(){return V},this.setTextureUnits=function(e){V=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&H(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(H(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=H,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?R(t):L(t))}m.clear(),d.clear()}}function m1(e,t){return{convert:function(n,r=``){let i,a=ur.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vu({vertexShader:h1,fragmentShader:g1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tc(new ou(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v1=class extends _n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Y,C=null,w=null,T=new nf;T.viewport=new xr;let E=new nf;E.viewport=new xr;let D=[T,E],O=new cf,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new na,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new na,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new na,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,P),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?se:oe,a=_.stencil?te:ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Cr(d.textureWidth,d.textureHeight,{format:ae,type:M,depthTexture:new ol(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Cr(f.framebufferWidth,f.framebufferHeight,{format:ae,type:M,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;F(O,i);for(let e=0;e<a.length;e++)F(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),I(e,O,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let L=null,R=new wf;R.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new nf,o.layers.enable(n),o.viewport=new xr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new cl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},y1=new Er,b1=new Z;b1.set(-1,0,0,0,1,0,0,0,1);function x1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,mu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?q(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):q(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w1=null;function T1(){return w1===null&&(w1=new ic(C1,16,16,ue,R),w1.name=`DFG_LUT`,w1.minFilter=k,w1.magFilter=k,w1.wrapS=w,w1.wrapT=w,w1.generateMipmaps=!1,w1.needsUpdate=!0),w1}var E1=class{constructor(e={}){let{canvas:t=un(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=M}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([fe,de,le]),g=new Set([M,ee,F,te,z,B]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Tt;let N=0,P=0,I=null,L=-1,V=null,ne=new xr,re=new xr,ie=null,ae=new sa(0),oe=0,se=t.width,ce=t.height,ue=1,pe=null,me=null,he=new xr(0,0,se,ce),ge=new xr(0,0,se,ce),_e=!1,ve=new cc,ye=new uc,be=!1,H=!1,xe=new Er,Se=new X,Ce=new xr,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return I===null?ue:1}let U=n;function et(e,n){return t.getContext(e,n)}let tt,nt,W,rt,G,it,at,ot,K,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ct,!1),t.addEventListener(`webglcontextrestored`,wt,!1),t.addEventListener(`webglcontextcreationerror`,Et,!1),U===null){let t=`webgl2`;if((U=et(t,e))===null)throw et(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}xt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,wt,!1),t.removeEventListener(`webglcontextcreationerror`,Et,!1),J(`WebGLRenderer: `+e.message),e}function xt(){tt=new em(U),tt.init(),vt=new m1(U,tt),nt=new sp(U,tt,e,vt),W=new f1(U,tt),nt.reversedDepthBuffer&&d&&W.buffers.depth.setReversed(!0),O=U.createFramebuffer(),k=U.createFramebuffer(),A=U.createFramebuffer(),rt=new rm(U),G=new y_,it=new p1(U,tt,W,G,nt,vt,rt),at=new Ep(T),ot=new Tf(U),yt=new ap(U,ot),K=new tm(U,ot,rt,yt),st=new am(U,K,ot,yt,rt),ht=new im(U,nt,it),ft=new cp(G),ct=new v_(T,at,tt,nt,yt,ft),lt=new x1(T,G),ut=new C_,dt=new r1(tt),mt=new ip(T,at,W,st,p,s),pt=new d1(T,st,nt),bt=new S1(U,rt,nt,W),gt=new op(U,tt,rt),_t=new nm(U,tt,rt),rt.programs=ct.programs,T.capabilities=nt,T.extensions=tt,T.properties=G,T.renderLists=ut,T.shadowMap=pt,T.state=W,T.info=rt}m!==1009&&(w=new sm(m,t.width,t.height,o,r,i));let St=new v1(T,U);this.xr=St,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){St.isPresenting?q(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*ue,ce*ue).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)J(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){q(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),W.viewport(ne.copy(he).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),W.scissor(re.copy(ge).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){W.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=h.has(t)}if(e){let e=I.texture.type,t=g.has(e),n=mt.getClearColor(),r=mt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,U.clearBufferuiv(U.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,U.clearBufferiv(U.COLOR,0,v))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,wt,!1),t.removeEventListener(`webglcontextcreationerror`,Et,!1),mt.dispose(),ut.dispose(),dt.dispose(),it.dispose(),G.dispose(),at.dispose(),st.dispose(),K.dispose(),yt.dispose(),bt.dispose(),ct.dispose(),St.dispose(),St.removeEventListener(`sessionstart`,rn),St.removeEventListener(`sessionend`,an),sn.stop()};function Ct(e){e.preventDefault(),fn(`WebGLRenderer: Context Lost.`),E=!0}function wt(){fn(`WebGLRenderer: Context Restored.`),E=!1;let e=rt.autoReset,t=pt.enabled,n=pt.autoUpdate,r=pt.needsUpdate,i=pt.type;xt(),rt.autoReset=e,pt.enabled=t,pt.autoUpdate=n,pt.needsUpdate=r,pt.type=i}function Et(e){J(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function en(e){let t=e.target;t.removeEventListener(`dispose`,en),function(e){(function(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial&&ct.releaseShaderCache(e))})(e),G.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=xn(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=K.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;yt.setup(i,r,s,n,c);let h,g=gt;if(c!==null&&(h=ot.get(c),(g=_t).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(tt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ot.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function tn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),be===!0&&ft.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_n(e,t,r),e.side=0,e.needsUpdate=!0,_n(e,t,r),e.side=2):_n(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=dt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),H=this.localClippingEnabled,(be=ft.init(this.clippingPlanes,H))===!0&&ft.setGlobalState(this.clippingPlanes,t),D!==null&&pt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];tn(o,n,t,e),r.add(o)}else tn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}tt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let nn=null;function rn(){sn.stop()}function an(){sn.start()}let sn=new wf;sn.setAnimationLoop(function(e){nn&&nn(e)}),typeof self<`u`&&sn.setContext(self),this.setAnimationLoop=function(e){nn=e,St.setAnimationLoop(e),e===null?sn.stop():sn.start()},St.addEventListener(`sessionstart`,rn),St.addEventListener(`sessionend`,an),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){J(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=St.enabled===!0&&St.isPresenting===!0,r=w!==null&&(I===null||n)&&w.begin(T,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(t),t=St.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,I),x=dt.get(e,C.length),x.init(t),x.state.textureUnits=it.getTextureUnits(),C.push(x),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(xe,on,t.reversedDepth),H=this.localClippingEnabled,be=ft.init(this.clippingPlanes,H),b=ut.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&cn(e,t,-1/0,T.sortObjects)}cn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(pe,me),(Te=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1)&&mt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&ft.beginShadows();let i=x.state.shadowsArray;if(pt.render(i,e,t),be===!0&&ft.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)dn(n,r,e,i[t]);Te&&mt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ln(b,e,n,n.viewport)}}else r.length>0&&dn(n,r,e,t),Te&&mt.render(e),ln(b,e,t)}I!==null&&P===0&&(it.updateMultisampleRenderTarget(I),it.updateRenderTargetMipmap(I)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),yt.resetDefaultState(),L=-1,V=null,C.pop(),C.length>0?(x=C[C.length-1],it.setTextureUnits(x.state.textureUnits),be===!0&&ft.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=st.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=st.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)cn(i[e],t,n,r)}function ln(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),be===!0&&ft.setGlobalState(T.clippingPlanes,n),r&&W.viewport(ne.copy(r)),i.length>0&&pn(i,t,n),a.length>0&&pn(a,t,n),o.length>0&&pn(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function dn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=tt.has(`EXT_color_buffer_half_float`)||tt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Cr(1,1,{generateMipmaps:!0,type:e?R:M,minFilter:j,samples:Math.max(4,nt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ur.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Te&&mt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),be===!0&&ft.setGlobalState(T.clippingPlanes,r),pn(e,n,r),it.updateMultisampleRenderTarget(a),it.updateRenderTargetMipmap(a),tt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(it.updateMultisampleRenderTarget(a),it.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function pn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mn(o,t,n,s,l,c)}}function mn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function gn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function _n(e,t,n){t.isScene!==!0&&(t=we);let r=G.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=at.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,en),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return bn(e,s),d}else s.uniforms=ct.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ft.uniform),bn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=gn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function vn(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=_n(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function yn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bn(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function xn(e,t,n,r,i){t.isScene!==!0&&(t=we),it.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?T.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ur.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=at.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),b=x.state.lights;if(be===!0&&(H===!0||e!==V)){let t=e===V&&r.id===L;ft.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ft.numPlanes||v.numIntersection!==ft.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===gn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?vn(r,t,i,s,h):_n(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(W.useProgram(w.program)&&(k=O=E=!0),r.id!==L&&(L=r.id,O=!0),E||V!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(U,`projectionMatrix`,e.projectionMatrix),A.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(U,Se.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&A.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),V!==e&&(V=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(U,`sunShadowMap`,b.state.sunShadowMap,it),b.state.directionalShadowMap.length>0&&A.setValue(U,`directionalShadowMap`,b.state.directionalShadowMap,it),b.state.spotShadowMap.length>0&&A.setValue(U,`spotShadowMap`,b.state.spotShadowMap,it),b.state.pointShadowMap.length>0&&A.setValue(U,`pointShadowMap`,b.state.pointShadowMap,it)),i.isSkinnedMesh){A.setOptional(U,i,`bindMatrix`),A.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(U,`boneTexture`,e.boneTexture,it))}i.isBatchedMesh&&(A.setOptional(U,i,`batchingTexture`),A.setValue(U,`batchingTexture`,i._matricesTexture,it),A.setOptional(U,i,`batchingIdTexture`),A.setValue(U,`batchingIdTexture`,i._indirectTexture,it),A.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(U,`batchingColorTexture`,i._colorsTexture,it));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ht.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=T1()),O){if(A.setValue(U,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Sn(j,k),a&&r.fog===!0&&lt.refreshFogUniforms(j,a),lt.refreshMaterialUniforms(j,r,ue,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}gg.upload(U,yn(v),j,it)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gg.upload(U,yn(v),j,it),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(U,`center`,i.center),A.setValue(U,`modelViewMatrix`,i.modelViewMatrix),A.setValue(U,`normalMatrix`,i.normalMatrix),A.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];bt.update(n,w),bt.bind(n,w)}}return w}function Sn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,N=t,P=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,W.viewport(ne),W.scissor(re),W.setScissorTest(ie),L=-1;return}if(o.__webglFramebuffer===void 0)it.setupRenderTarget(e);else if(o.__hasExternalTextures)it.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);it.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&it.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(he).multiplyScalar(ue).floor(),re.copy(ge).multiplyScalar(ue).floor(),ie=_e;if(n!==0&&(r=O),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(ne),W.scissor(re),W.setScissorTest(ie),i){let r=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}L=-1};function Cn(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=Cn(o);if(u.__formatReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,vt.convert(c),vt.convert(l),a)}finally{let e=I===null?null:G.get(I).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let d=Cn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,vt.convert(l),vt.convert(u),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let p=I===null?null:G.get(I).__webglFramebuffer;W.bindFramebuffer(U.FRAMEBUFFER,p);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hn(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(f),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;it.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=vt.convert(t.format),_=vt.convert(t.type),v;t.isData3DTexture?(it.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(it.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(it.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,k),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&it.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?it.setTextureCube(e,0):e.isData3DTexture?it.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?it.setTexture2DArray(e,0):it.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){N=0,P=0,I=null,W.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ur._getDrawingBufferColorSpace(e),t.unpackColorSpace=ur._getUnpackColorSpace()}},e0={sinkFrom:.99,sinkTo:.54,sinkDepth:2.7,riseFrom:.8,riseTo:.55,riseColor:[.11,.36,.6],riseStrength:.5,rippleDensity:24,rippleSpeed:1.3},t0=e=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,e)));function n0(e){return t0((e0.sinkFrom-e)/(e0.sinkFrom-e0.sinkTo))}var r0=`
uniform float f;
varying vec3 world,normalSea;
void swell(inout vec3 wave,vec2 p,vec2 k,float a,float rate,float phase){
  float u=dot(k,p)+rate*(f*5.-2.5)+phase;
  float s=sin(u),c=cos(u);
  wave+=a*vec3(s+.145*s*s,k*c*(1.+.29*s));
}
void main(){
  float q=uv.y;
  float dist=.03+q*(1.5+q*(10.+q*q*126.));
  float width=(dist+1.25)*1.87/projectionMatrix[0][0];
  vec2 p=vec2((uv.x*2.-1.)*width+cameraPosition.x,cameraPosition.z-dist);
  vec3 wave=vec3(0.);
  swell(wave,p,vec2(.43,1.18),.231,2.53,.13);
  swell(wave,p,vec2(-1.41,.73),.107,3.46,-.64);
  swell(wave,p,vec2(.95,2.85),.051,4.18,1.36);
  swell(wave,p,vec2(-3.74,2.10),.028,5.66,-.47);
  swell(wave,p,vec2(1.9,6.1),.013,7.16,.32);
  swell(wave,p,vec2(6.35,4.7),.009,8.43,-1.14);
  world=vec3(p.x,wave.x,p.y);
  normalSea=normalize(vec3(-wave.y,1.,-wave.z));
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,i0=`
varying vec3 direction;
void main(){
  direction=vec3(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
  gl_Position=vec4(position.xy,.99999,1.);
}`,a0=`
uniform sampler2D above,below;
uniform float f,rise,riseStrength,rippleDensity,rippleSpeed;
uniform vec3 riseColor;
uniform vec2 size;
const vec3 sun=vec3(-.411,.239,-.879);
float sat(float x){return clamp(x,0.,1.);}
float band(float x,float w){return exp2(-abs(x)/w);}
float wet(){return smoothstep(.468,.526,f);}
float emerge(){return smoothstep(.253,.405,f);}
float descent(){return 1.-smoothstep(.578,.846,f);}
vec3 air(vec3 d){
  float h=max(0.,d.y);
  float beam=sat(dot(d,sun));
  vec3 sky=mix(vec3(.015,.062,.166),vec3(.19,.46,.70),exp(-h*5.4));
  sky+=vec3(.13,.24,.32)*band(h,.037);
  sky+=vec3(.28,.41,.48)*pow(beam,15.)+vec3(.34,.42,.48)*pow(beam,155.);
  return sky;
}
vec3 deep(vec3 d,vec2 uv){
  float k=descent();
  float x=d.x-.38*d.y+.54;
  float ray=sin(x*17.+.8*sin(3.*x+f*5.))+sin(x*35.-f*4.)*.64+sin(x*62.+.9)*.37;
  float shaft=band(x,.296)*sat(.45+.28*ray)*sat(.87+d.y*1.46);
  float up=sat(.49+.83*d.y);
  vec3 volume=vec3(.003,.034,.084)+vec3(.018,.175,.245)*up*up;
  volume+=vec3(.11,.34,.43)*shaft;
  // The living scene sits behind a veil of water that thins with travel.
  vec3 life=texture2D(below,uv).rgb;
  vec3 water=life*(1.-k*vec3(.73,.57,.46))+k*volume;
  // Return only: blue light and drifting ripple glints rise from the bottom of the frame.
  float front=rise*1.3-uv.y;
  float cover=smoothstep(-.18,.14,front);
  float tt=f*5.*rippleSpeed;
  vec2 q=uv*vec2(rippleDensity*size.x/size.y,rippleDensity);
  float glint=pow(.5+.5*sin(q.x+1.4*sin(q.y*.62-tt)+tt*.6),6.)*pow(.5+.5*sin(q.y*.83-1.2*sin(q.x*.5+tt*.7)-tt),4.);
  vec3 add=riseColor*riseStrength*cover*(.55+.45*uv.y+1.1*glint)+riseColor*.35*riseStrength*band(front,.06)*step(.001,rise);
  return water+add*smoothstep(.47,.56,f);
}
`,o0=a0+`
varying vec3 direction;
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec3 d=normalize(direction);
  vec3 color=mix(air(d),deep(d,uv),wet());
  vec4 globe=texture2D(above,uv);
  gl_FragColor=mix(globe,vec4(color,1.),emerge());
}`,s0=a0+`
varying vec3 world,normalSea;
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec3 eye=world-cameraPosition;
  float dist=length(eye);
  vec3 d=eye/dist;
  vec2 p=world.xz;
  float t=f*5.;
  // Short capillary waves ride the larger gravity waves, with the smallest
  // detail filtered out at grazing angles and in the distance.
  float fade=1.-smoothstep(.025,.24,length(fwidth(p)));
  vec2 r=p*vec2(7.2,10.8);
  r+=1.14*sin(r.yx*.39+vec2(t*1.7,-t*2.3))+.49*cos(r*.73+t*1.35);
  vec2 chop=sin(r.yx+vec2(2.5,-4.)*t)+.44*sin(2.74*r+sin(r.yx)*1.51-t*3.72)
           +.23*cos(5.08*r.yx+1.8*sin(r)+t*5.2);
  vec3 n=normalize(normalSea+fade*vec3(.061*chop.x,0.,.075*chop.y));
  vec3 reflectRay=reflect(d,n);
  vec3 transmit=refract(d,n,.751);
  float facing=abs(dot(d,n));
  float fres=.022+.978*pow(1.-sat(facing),5.);
  vec2 aspect=vec2(size.y/size.x,1.);
  vec2 shift=(transmit.xz-d.xz)*aspect*vec2(.135,.19);
  float gain=emerge();
  vec4 globe=texture2D(above,uv+gain*shift*.72);
  vec3 sky=air(reflectRay);
  float spec=pow(sat(dot(sun,reflectRay)),145.);
  float tight=pow(sat(dot(sun,reflectRay)),680.);
  float crest=smoothstep(-.19,.31,world.y);
  vec3 body=mix(vec3(.003,.041,.115),vec3(.035,.257,.36),crest*.69+.2*n.z);
  body+=vec3(.021,.13,.18)*pow(sat(dot(-transmit,sun)),3.)*crest;
  vec3 upper=mix(body,sky,.088+.82*fres);
  upper+=vec3(.74,.89,.99)*(.48*spec+1.43*tight);
  upper+=vec3(.08,.21,.25)*crest*crest*sat(chop.x)*fade;
  upper=mix(upper,air(d),1.-exp(-dist*.009));

  // Under the surface: Snell's window surrounded by total internal reflection.
  vec3 through=refract(d,-n,1.333);
  float windowLight=smoothstep(.60,.72,facing);
  vec3 underside=deep(reflectRay,uv-shift*.73);
  vec3 light=air(through)*vec3(.28,.74,.9);
  vec3 lower=mix(underside*.78,light,windowLight);
  lower+=vec3(.05,.25,.29)*band(facing-.69,.072)*(.7+.3*chop.x);
  lower+=vec3(.34,.52,.61)*pow(sat(dot(through,sun)),37.);
  lower=mix(deep(d,uv),lower,exp(-dist*.066)*descent());
  float crossing=smoothstep(.465,.529,f+.011*n.z);
  vec3 water=mix(upper,lower,crossing);
  // A close wave curves around the lens. Rays near its lip see a short,
  // refracted slice of the submerged view before the crest passes overhead.
  float lens=1.-smoothstep(.06,.87,dist);
  vec2 distortion=aspect*(n.xz+chop*.14)*(.095+.17*lens);
  vec3 meniscus=deep(d,uv+distortion);
  meniscus+=vec3(.12,.34,.45)*(spec+.38*crest+.13*chop.x+.44*fres);
  water=mix(water,meniscus,lens*.86);
  gl_FragColor=mix(globe,vec4(water,1.),gain);
}`;function c0(e){let t=new Float32Array(960),n=543;function r(){return((n=Math.imul(n,1664525)+0x3c6ef35f|0)>>>0)/4294967296}for(let e=0;e<t.length;e+=3)t[e]=22*(r()-.5),t[e+1]=-.45-14*r(),t[e+2]=1-21*r();let i=new is;i.setAttribute(`position`,new go(t,3));let a=new nl(i,new vu({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform vec2 size;
      uniform float f;
      varying float strength;
      void main(){
        vec3 p=position;
        p.y+=1.7*(f-.5);
        p.x+=.19*sin(p.z+f*7.);
        vec4 v=modelViewMatrix*vec4(p,1.);
        float d=max(.1,-v.z);
        float a=smoothstep(.47,.556,f)*(1.-smoothstep(.663,.835,f));
        strength=a*smoothstep(.42,2.4,d)*(1.-smoothstep(5.,16.,d));
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(size.y*(.009+.011*fract(p.z*34.))/d,1.25,27.);
      }
    `,fragmentShader:`
      varying float strength;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float glow=exp(-dot(p,p)*22.)+.41*exp(-dot(p,p)*115.);
        gl_FragColor=vec4(.41,.84,1.,.42*glow*strength);
      }
    `}));return a.frustumCulled=!1,a}var l0=(e,t,n)=>rr.smoothstep(e,t,n),u0=rr.lerp;function d0(e,t){let n=new Cr(1,1),r=new Cr(1,1),i=new Y,a={f:{value:0},size:{value:i},above:{value:null},below:{value:null},rise:{value:0},riseStrength:{value:e0.riseStrength},rippleDensity:{value:e0.rippleDensity},rippleSpeed:{value:e0.rippleSpeed},riseColor:{value:new sa(...e0.riseColor)}},o=new tc(new ou(2,2),new vu({vertexShader:i0,fragmentShader:o0,uniforms:a,depthWrite:!1,depthTest:!1})),s=new tc(new ou(1,1,256,236),new vu({vertexShader:r0,fragmentShader:s0,uniforms:a,side:2}));o.frustumCulled=s.frustumCulled=!1,o.renderOrder=-1;let c=new la;c.add(o,s,c0(a));let l=new nf(58,1,.055,190),u=new nf(45,1,1,3e4);function d(e,t){let n=e.top-e.bottom,r=n*1.025/Math.max(.003,t);return u.fov=2*Math.atan(n/(2*r))*180/Math.PI,u.aspect=(e.right-e.left)/n,u.position.x=e.position.x+(e.left+e.right)*.5,u.position.y=e.position.y+(e.top+e.bottom)*.5,r}function f(e,t){u.near=Math.max(.5,u.position.z-3400),u.far=u.position.z+5600,u.updateProjectionMatrix(),e.render(t.scene,u)}let p=-164*Math.PI/180,m=-11*Math.PI/180,h=new ir().setFromUnitVectors(new X(Math.sin(p)*Math.cos(m),Math.sin(m),Math.cos(p)*Math.cos(m)),new X(0,0,1)),g=new ir,_=new X,v=new X;function y(t,n,r){let{orbit:i,pivot:a}=e;if(r<.006)return t.render(e.scene,n);let o=d(n,l0(r,.005,.317));g.copy(i.quaternion),i.quaternion.slerp(h,l0(r,.004,.348));let s=n.right-n.left,c=n.top-n.bottom,l=376*a.scale.x,p=l+(r/.363)**3.44*Math.hypot(s,c)*.61;u.position.z=Math.hypot(l,o*l/p),u.position.y=u0(u.position.y,a.position.y,l0(r,.108,.32));try{f(t,e)}finally{i.quaternion.copy(g)}}function b(e,n,r){let i=n0(r);if(i<=5e-4)return e.render(t.scene,n);let a=t.group,o=d(n,1-l0(r,.7,.985));_.copy(a.position),v.copy(a.scale);let s=a.rotation.z,c=n.right-n.left,l=n.top-n.bottom;u.position.z=o,a.position.x=_.x+i*.05*c,a.position.y=_.y-i*e0.sinkDepth*l,a.scale.y*=1+.09*Math.sin(i*Math.PI),a.rotation.z-=.16*i,a.visible=i<.999;try{f(e,t)}finally{a.visible=!0,a.position.copy(_),a.scale.copy(v),a.rotation.z=s}}function x(e,n,r,i){if(i)return b(e,n,r);if(r>=.985)return e.render(t.scene,n);let a=t.group,o=l0(r,.512,.987),s=d(n,1-l0(r,.63,.985));_.copy(a.position),v.copy(a.scale);let c=a.rotation.z,l=n.right-n.left,p=n.top-n.bottom,m=.113+.887*o;u.position.z=s/m;let h=1-o;a.position.x=u0(u.position.x+.145*l/m,_.x,o),a.position.y=u0(u.position.y-.096*p/m,_.y,o)+.065*p*Math.sin(o*Math.PI*1.65)*h/m,a.scale.x*=.74+.26*l0(r,.63,.96),a.rotation.z-=.235*h;try{f(e,t)}finally{a.position.copy(_),a.scale.copy(v),a.rotation.z=c}}return{draw:function(e,t,o,s=!1){if(o<=.253)return y(e,t,o);if(o>=.846)return x(e,t,o,s);e.getDrawingBufferSize(i),a.f.value=o,a.rise.value=s?function(e){return t0((e0.riseFrom-e)/(e0.riseFrom-e0.riseTo))}(o):0;let u=Math.min(1,1920/i.x,1360/i.y),d=Math.round(i.x*u),f=Math.round(i.y*u),p=e.getRenderTarget();try{o<.405&&(n.setSize(d,f),e.setRenderTarget(n),y(e,t,o)),o>.295&&(r.setSize(d,f),e.setRenderTarget(r),x(e,t,o,s))}finally{e.setRenderTarget(p)}a.above.value=o<.405?n.texture:r.texture,a.below.value=o>.295?r.texture:n.texture;let m=o-.5;l.aspect=i.x/i.y,l.fov=55+9*l0(o,.275,.507)-8*l0(o,.54,.84),l.updateProjectionMatrix(),l.position.set(.33*Math.sin(6*m),-m*(11+Math.abs(m)*(m<0?89:47)),-m*23);let h=-.794+.679*l0(o,.265,.453)+.223*l0(o,.47,.593)-.365*l0(o,.599,.827);l.rotation.set(h,0,-.052*Math.cos(12*m)*(1-l0(o,.53,.76)),`YXZ`),e.render(c,l)},release(){n.dispose(),r.dispose()}}}var f0=`
varying vec3 vN;
varying vec3 vP;
varying vec2 vUv;
void main(){
 vUv=uv;
 vP=(modelMatrix*vec4(position,1.)).xyz;
 vN=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,p0=`
uniform float satin;
uniform float phase;
uniform float drift;
uniform vec3 preview;
uniform float detail;
uniform float charge;
uniform float echo;
uniform vec2 echoCenter;
uniform float echoR;
uniform float echoW;
uniform float opacity;
float soft(float x,float span){return exp2(-x*x/(span*span));}
float card(float x,float width,float blur){return 1.-smoothstep(width,width+blur,abs(x));}
vec3 studio(vec3 r,float blur){
 float a=dot(r,vec3(.26,.86,-.44));
 float b=dot(r,vec3(.87,-.45,.17));
 float c=dot(r,vec3(.58,.31,.75));
 float d=dot(r,vec3(.27,.48,.835));
 // Broad satin fill under long, bright softboxes with dark gaps.
 float t=.042+.22*soft(a-.24,.53)+.128*soft(b+.56,.42);
 t+=.20*soft(c+.12,.56)*smoothstep(-.64,.38,r.y);
 t*=1.-.67*soft(b-.38,.34);
 t+=.18*soft(a-.58,.22+blur)+.13*soft(r.x+.17,.34+blur);
 t+=.93*card(a-.63,.029,.048+blur)*smoothstep(-.48,.42,b);
 t+=.18*soft(b+.67,.18+blur)*smoothstep(-.55,.4,r.z);
 t+=.92*card(b+.71,.041,.059+blur)*smoothstep(-.45,.51,r.z);
 t+=.27*soft(c+.66,.15+blur)*smoothstep(.15,.98,-r.z);
 t+=.57*card(c+.655,.034,.043+blur)*smoothstep(-.39,.24,-r.y);
 t+=.72*soft(d-.29,.037+blur)*smoothstep(-.19,.53,r.x);
 t+=.11*soft(d-.34,.115+blur)*smoothstep(-.11,.6,r.x);
 t+=.21*soft(a+.51,.086+blur)*smoothstep(-.35,.52,r.x);
 t+=.76*soft(a+.65,.048+blur)*smoothstep(-.52,.02,-r.x);
 t+=.63*soft(b-.91,.039+blur);
 t+=.32*soft(r.x-.08,.032+blur)*smoothstep(-.34,.25,r.y);
 t+=.42*soft(r.y-.12,.013+blur)*smoothstep(.26,.83,-r.x);
 t+=.79*soft(d+.88,.027+blur);
 t+=.23*soft(d+.83,.09+blur);
 t+=.31*soft(c-.85,.014+blur);
 t+=.54*soft(dot(r,vec3(.12,.88,-.46))+.016,.093+blur)*smoothstep(-.76,.06,r.z);
 t+=.18*soft(d-.79,.017+blur)*smoothstep(-.25,.14,r.y);
 t*=1.-.36*soft(d+.13,.37);
 t*=1.-.26*soft(b+.18,.18);
 vec3 col=vec3(.967,.959,1.)*t;
 col+=vec3(.13,.09,.028)*soft(a+.23,.14)*smoothstep(-.18,.85,-r.z);
 col+=vec3(.01,.02,.035)*soft(b-.55,.19);
 return col;
}
vec3 silverLight(vec3 vN,vec3 vP,vec2 vUv){
 vec3 n=normalize(vN);
 if(n.z<0.) n=-n;
 float u=vUv.x,v=vUv.y;
 float border=min(1.-u,min(v,1.-v));
 float edge=detail*(1.-smoothstep(0.,.024,border));
 vec3 eye=normalize(vec3((vP.xy-vec2(770.,-470.))*.00024,-1.));
 vec3 r=reflect(eye,n);
 float fres=pow(1.-clamp(dot(n,-eye),0.,1.),3.);
 float blur=.014+satin*.108;
 // Move the reflected strip-light rig, never the global brightness.
 float tilt=drift*(.55+.45*u);
 r.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*r.yz;
 vec3 col=studio(r,blur);
 vec3 shade=vec3(.128,.127,.14)+.49*vec3(.87,.87,.94)*soft(r.y-r.x*.28-.24,.72);
 col=mix(col,shade,satin*.84);
 float flutes=v+.036*sin(u*5.4+phase)+.01*sin(11.*u+phase+6.*v);
 float grain=.45*sin(181.*flutes)+.27*cos(373.*flutes+u)+.14*sin(632.*flutes);
 col+=detail*(.009+.018*satin)*grain;
 col+=vec3(.20,.20,.23)*detail*soft(r.y-.17,.46)*soft(r.x-.35,.75)*(1.-satin);
 float cusp=soft(dot(r,vec3(.9,-.27,-.33))-.61,.12);
 float grazing=smoothstep(.25,.94,1.-n.z);
 float film=(.025+.4*edge+.4*fres+.77*grazing*detail)*cusp;
 film+=.31*soft(r.x+.46,.13)*soft(r.z+.29,.43)*detail;
 film+=.38*soft(r.y-.39,.14)*soft(r.z+.28,.27)*detail;
 film*=.26+.43*smoothstep(.11,.44,abs(r.z));
 film*=1.+charge*1.45;
 // Neutral silver sheen: keep the polished-metal glints but drop the
 // thin-film rainbow phase so petals stay liquid silver.
 float filmSheen=.5+.5*cos(28.*r.y+19.*r.x+phase);
 col+=film*(.04+.30*filmSheen)*vec3(.86,.89,.95);
 float lip=detail*(1.-smoothstep(.0,.11,border));
 col+=vec3(.23,.12,.01)*soft(r.z+.22,.105)*(lip+fres);
 col+=vec3(.06,.11,.28)*soft(r.z+.05,.09)*(lip+fres);
 col+=.33*lip*soft(r.x+.29,.045);
 col*=1.-.21*soft(r.y-.2,.104)*lip;
 float warm=detail*soft(length(vP.xy-vec2(573.,-567.)),164.);
 float vein=soft(r.y-r.x*.28-.24,.72);
 col+=warm*vec3(.179,.127,.044)*(.5+.5*r.y)*(1.+charge*.7);
 col+=charge*(.085+.10*vein)*vec3(.88,.92,.98);
 col*=mix(1.,.57+.43*smoothstep(0.,.42,u),detail);
 col+=fres*vec3(.18,.17,.15)+edge*(.115+.15*r.y);
 col+=.22*detail*(1.-smoothstep(0.,.004,border));
 col*=.92;
 col*=.69+.31*smoothstep(.09,.42,col.g);
 col+=vec3(.106,.08,.026)*soft(r.x-.27,.26)*warm;
 col+=.20*detail*soft(border-.024,.005)*smoothstep(-.12,.9,r.y);
 col=mix(col,col*vec3(.86,.86,.93)+.08*soft(r.y-.2,.2),satin*.38);
 col=min(col,vec3(.69))+.30*(1.-exp(-3.25*max(vec3(0.),col-.69)));
 col*=.91+.09*smoothstep(-170.,120.,vP.z);
 col+=vec3(.006,.003,0.);
 col=mix(col,vec3(.043,.047,.064),.43*detail*(1.-smoothstep(-126.,94.,vP.z))*(1.-satin));
 // A local silver glint follows the sheet's ribs and rolls off at its margins.
 if(preview.z>0.){
   vec2 d=(vUv-preview.xy)*vec2(5.3,6.8);
   float sheen=exp2(-dot(d,d)*1.65)*(.42+.58*soft(d.y+.18*d.x,.38));
   col=mix(col,vec3(.965,.976,1.),preview.z*sheen*.31);
 }
 if(echo>0.){
  float ed=length(vP.xy-echoCenter);
  float ew=max(echoW,12.);
  float ring=exp(-((ed-echoR)/ew)*((ed-echoR)/ew));
  float wake=soft(ed-echoR,ew*2.4);
  col+=echo*(.95*ring+.16*wake)*vec3(.94,.97,1.);
 }
 col=clamp(col,.025,.997);
 return col;
}`,m0=`
varying vec3 vN;
varying vec3 vP;
varying vec2 vUv;
${p0}
void main(){
 gl_FragColor=vec4(silverLight(vN,vP,vUv),opacity);
}`;function h0(e=0,t=0,n=1){return new vu({uniforms:{preview:{value:new X},drift:{value:0},satin:{value:e},phase:{value:t},detail:{value:n},charge:{value:0},echo:{value:0},echoCenter:{value:new Y},echoR:{value:0},echoW:{value:40},opacity:{value:1}},vertexShader:f0,fragmentShader:m0,side:2})}var g0={pushIn:.12,yawDeg:6,perspective:.42,lensEnd:.88,envSize:256,envStrength:.34,envSpin:1.1,easeMix:.6,squeeze:.08,squeezePeak:.18,squeezeRelease:.32,seep:.07,grooveTint:.16,bounceFrom:.88,bounceAmount:.05},_0=`
uniform float journey;
uniform vec3 center;
uniform float fit;
uniform mat3 toLocal;
uniform sampler2D terrain;
uniform float squeeze;
varying vec3 surface,incident,axis,slope;
varying vec2 rail;
varying float melted,crease;
vec2 atlas(vec3 p){
  return vec2(.5+atan(p.x,p.z)/6.2831853,.5+asin(clamp(p.y,-1.,1.))/3.14159265);
}
`,v0=_0+`
uniform vec2 sector;
float silk(vec2 p,float t){
  vec2 q=p+.16*vec2(sin(4.*p.y+1.8*t),cos(3.*p.x-t));
  return .74*sin(q.y*6.5+q.x*2.4-t*2.1)
    +.43*sin(q.x*8.-q.y*2.6+t*1.7+1.45*sin(4.1*q.y+t))
    +.16*cos(q.y*14.+q.x*8.+t*2.2);
}
void main(){
  float f=journey,r=uv.x,t=f*5.;
  rail=uv;
  vec3 old=(modelMatrix*vec4(position,1.)).xyz;
  // Gather in before the swell: the whole flower contracts towards its heart.
  old.xy=center.xy+(old.xy-center.xy)*(1.-squeeze);
  incident=normalMatrix*normal;
  float az=sector.x+sector.y*(uv.y-.5);
  float lag=.5+.30*sin(sector.x*2.+.35)+.20*cos(sector.x*3.-.7);
  float petalTime=f-.087*lag*smoothstep(0.,.47,r);
  float lift=sin(3.14159*smoothstep(.015,.367,petalTime));
  // The wave runs out from the receptacle. Edges join before their raised
  // centre ribs settle, stretching a thin neck between neighbouring petals.
  float rib=sin(3.14159*uv.y);
  float delay=r*(.123+.021*rib)+.023*r*sin(az*3.+.4);
  melted=smoothstep(.006+delay,.284+delay,petalTime);
  float bridge=4.*melted*(1.-melted);
  vec2 outward=vec2(cos(sector.x),sin(sector.x));
  vec2 curl=vec2(-outward.y,outward.x);
  old.xy+=fit*r*lift*(88.*outward+curl*34.*sin(6.*r-t*2.6+sector.x));
  old.z+=fit*r*lift*(53.*sin(r*6.6-t*3.8)+18.*cos(uv.y*7.+sector.x+t));

  // An expanding spherical cap cups the membrane continuously. At the limit
  // it has exactly Gaia's radius, normals and local longitude/latitude.
  float bend=smoothstep(.315,.782,f);
  float angle=mix(.24,1.5707963,bend);
  float fluid=1.-smoothstep(.37,.765,f);
  float theta=az+fluid*(.76*(1.-r)+.21*sin(3.7*r-t*2.2)+.45*sin(t*1.28-.71));
  vec2 d=vec2(cos(theta),sin(theta)),p=r*d;
  float edge=pow(r,3.)*(.074*sin(3.*theta+t*1.4)+.047*sin(5.*theta-1.85*t)+.021*cos(9.*theta+t));
  float radius=mix(445.,376.,bend);
  float globeR=radius/sin(angle);
  vec3 cap=vec3(d*sin(r*angle),cos(r*angle));
  axis=vec3(d*sin(r*1.5707963),cos(r*1.5707963));
  vec3 relief=texture2D(terrain,atlas(toLocal*axis)).rgb;
  float liftMap=dot(relief,vec3(2.7,4.8,4.1))*smoothstep(.415,.646,f);
  float wave=silk(p,t);
  crease=wave*fluid;
  vec2 dx=vec2(.003,0.);
  vec2 grad=vec2(silk(p+dx,t)-silk(p-dx,t),silk(p+dx.yx,t)-silk(p-dx.yx,t))/.006;
  float crown=exp2(-100.*(melted-.77)*(melted-.77))*rib;
  vec3 sheet=globeR*(cap-vec3(0.,0.,cos(angle)));
  sheet.xy+=d*radius*edge*fluid;
  sheet+=cap*(fluid*(wave*36.+crown*15.)+liftMap*mix(1.25,.47,bend));
  slope=normalize(cap-vec3(grad*.077*fluid,0.));

  // A curved approach maintains momentum perpendicular to the seam, without
  // pulling every vertex through the same straight interpolation path.
  vec3 bow=vec3(curl*(31.+57.*r)+outward*(34.-52.*r),49.+54.*rib);
  surface=mix(old,center+fit*sheet,melted)+fit*bow*bridge*r;
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
}`,y0=_0+p0+`
uniform samplerCube envMap;
uniform float envStrength,envTurn,seep,grooveTint;
vec3 roomLight(vec3 n){
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  float c=cos(envTurn),s=sin(envTurn);
  r.xz=mat2(c,-s,s,c)*r.xz;
  return textureCube(envMap,r).rgb;
}
void main(){
  float f=journey, t=f*5.;
  vec3 p=normalize(axis),src=normalize(incident);
  if(src.z<0.)src=-src;
  float join=smoothstep(.09,.97,melted);
  vec3 n=normalize(mix(src,normalize(slope),join));
  vec3 silver=silverLight(n,surface,rail);
  // Coarse banks of mercury first, then a moving fine coastline. In the last
  // part of the roll both the distortion and mip bias reach zero.
  vec3 q=p*4.6;
  q+=.56*sin(q.zxy*1.62+t*.71+sin(q.yzx*1.25-t*.56));
  vec3 flow=sin(q.yzx*1.93+1.38*sin(q.zxy*1.64+t*.99))+.32*sin(q.zxy*4.5-t*1.46);
  float freezeMap=smoothstep(.396,.745,f);
  vec3 local=toLocal*normalize(p+.093*(1.-freezeMap)*flow);
  vec2 uv=atlas(local);
  vec3 h=texture2D(terrain,uv,(1.-freezeMap)*4.35).rgb;
  float resolve=smoothstep(.375,.61,f+.032*flow.x-.021*p.y);
  float land=smoothstep(.20,.59,h.r);
  float shore=soft(h.g-.52,.23)*resolve;
  vec2 e=vec2(1./3072.,0.);
  vec2 rim=vec2(texture2D(terrain,uv+e).g-texture2D(terrain,uv-e).g,
                texture2D(terrain,uv+e.yx).g-texture2D(terrain,uv-e.yx).g);
  float edgeWave=soft(melted-.75,.164);
  vec3 m=normalize(n+flow*(.105+.158*land*resolve)-vec3(rim,0.)*resolve*1.77);
  vec3 r=reflect(normalize(vec3((surface.xy-center.xy)*.00020,-1.)),m);
  vec3 alloy=studio(r,.031)+vec3(.064,.075,.102)+.19*pow(1.-abs(m.z),3.);
  alloy+=vec3(.26,.30,.37)*shore+.17*edgeWave*soft(r.y-.37,.24);
  float pool=(1.-land)*resolve;
  alloy=mix(alloy,vec3(.04,.112,.216)+alloy*vec3(.21,.32,.51),pool);
  alloy=min(alloy,.72)+.28*(1.-exp(-3.57*max(alloy-.72,vec3(0.))));
  vec3 col=mix(silver,alloy,join);
  // Ocean breaks through the thinnest parts first. A moving meniscus picks
  // up the studio highlights, then recedes as the live water takes over.
  float groove=smoothstep(.1,1.,-crease);
  float arrival=.544+.095*rail.x+.048*flow.x+.023*flow.y+.027*h.b-seep*groove;
  arrival=max(.534-seep,arrival);
  float wet=smoothstep(arrival,arrival+.145,f);
  float clear=mix(wet,smoothstep(.69,.927,f+.025*flow.z),land);
  col+=vec3(.09,.183,.252)*pool*4.*wet*(1.-wet)*(.42+soft(r.y-.38,.23));
  // Blue first gathers in the folds, then spreads out of them.
  col+=vec3(.05,.16,.34)*grooveTint*groove*smoothstep(.4,.56,f)*(1.-wet);
  // Baked room reflections slide over the metal as the lens swings.
  vec3 nn=normalize(mix(n,m,join));
  col+=roomLight(nn)*envStrength*(.45+.55*pow(1.-abs(nn.z),2.))*(1.-clear);
  gl_FragColor=vec4(col,(1.-clear)*opacity);
}`,b0=(e,t,n)=>rr.smoothstep(e,t,n),x0=e=>(e=Math.min(1,Math.max(0,e)))<.5?4*e*e*e:1-(-2*e+2)**3/2;function S0(e,t){let n=new la;n.add(new tc(new su(10,48,24),new vu({side:1,depthWrite:!1,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;
      float strip(float x,float w){return exp(-x*x/(w*w));}
      void main(){
        vec3 n=normalize(d);
        vec3 c=mix(vec3(.012,.016,.026),vec3(.05,.06,.085),.5+.5*n.y);
        c+=vec3(.95,.97,1.)*strip(n.y-.55,.06)*smoothstep(-.2,.6,n.x+.3);
        c+=vec3(.55,.75,1.)*strip(n.x+.62,.05)*smoothstep(-.4,.4,n.y);
        c+=vec3(.9,.82,.7)*.55*strip(n.z-.7+.25*n.x,.07);
        c+=vec3(.4,.55,.8)*.3*strip(n.y+.35,.12);
        gl_FragColor=vec4(c,1.);
      }`})));let r=new lp(t,{generateMipmaps:!0,minFilter:j});return new sf(.1,100,r).update(e,n),r}function C0(e,t){let n={journey:{value:0},center:{value:t.pivot.position},fit:{value:1},terrain:t.layers.uniforms.terrain,toLocal:{value:new Z},squeeze:{value:0},envMap:{value:null},envStrength:{value:g0.envStrength},envTurn:{value:0},seep:{value:g0.seep},grooveTint:{value:g0.grooveTint}},r=null,i=new nf(30,1,1,1e4),a=new X,o=e.surfaces.map(e=>{let{position:t,uv:n}=e.geometry.attributes,r=t.count-1,i=r;for(;i>0&&n.getX(i-1)===1;)i--;let a=i+r>>1,o=t.getX(a)-570,s=t.getY(a)+570,c=o*(t.getY(r)-t.getY(i))-s*(t.getX(r)-t.getX(i));return{mesh:e,original:e.material,angle:Math.atan2(s,o),dir:Math.sign(c)||1}}).sort((e,t)=>e.angle-t.angle),s=2*Math.PI/o.length,c=o.reduce((e,t,n)=>e+t.angle-n*s,0)/o.length;for(let[e,t]of o.entries())t.sheet=new vu({vertexShader:v0,fragmentShader:y0,transparent:!0,side:2,forceSinglePass:!0,depthWrite:!0,uniforms:{...t.original.uniforms,...n,sector:{value:new Y(c+e*s,t.dir*s)}}});let l=[...new Set(e.ornaments.objects.map(e=>e.material))];function u(e,n){let r=Math.sin(Math.PI*x0(n/g0.lensEnd))*+(n<g0.lensEnd);if(r<.002)return e;let o=e.zoom*(1+g0.pushIn*r),s=(e.top-e.bottom)/o,c=(e.right-e.left)/o,l=Math.max(.004,g0.perspective*r),u=s*1.025/l;i.fov=2*Math.atan(s/(2*u))*180/Math.PI,i.aspect=c/s;let d=e.position.x+(e.left+e.right)*.5/e.zoom,f=e.position.y+(e.top+e.bottom)*.5/e.zoom,p=g0.yawDeg*Math.PI/180*r;a.copy(t.pivot.position);let m=d-a.x,h=u;return i.position.set(a.x+m*Math.cos(p)+h*Math.sin(p),f,-m*Math.sin(p)+h*Math.cos(p)),i.rotation.set(0,p,0),i.near=Math.max(.5,u-3400),i.far=u+5600,i.updateProjectionMatrix(),i.updateMatrixWorld(),i}return function(i,a,s,c=!1){r||=S0(i,g0.envSize),n.envMap.value=r.texture;let d=rr.lerp(s,x0(s),g0.easeMix),f=u(a,s);n.envTurn.value=g0.envSpin*s,n.squeeze.value=g0.squeeze*(s<g0.squeezePeak?x0(s/g0.squeezePeak):1-x0((s-g0.squeezePeak)/(g0.squeezeRelease-g0.squeezePeak)));let{pivot:p,orbit:m,space:h}=t,g=p.scale.x,_=Math.min((a.right-a.left)/985,(a.top-a.bottom)/941),v=Math.max(0,(s-g0.bounceFrom)/(1-g0.bounceFrom)),y=c?1:1+g0.bounceAmount*Math.sin(Math.PI*x0(v));p.scale.setScalar(rr.lerp(1.365*_,g,b0(d,.31,.975))*y),n.fit.value=p.scale.x,n.journey.value=d,m.updateMatrix(),n.toLocal.value.setFromMatrix4(m.matrix).transpose();let b=b0(d,.52,.86),x=h.dust.material.opacity;h.dust.material.opacity=x*b;for(let{m:e,r:t}of h.shards)e.scale.set(t,t*1.83,t*.97).multiplyScalar(b);d>=.52&&i.render(t.scene,f);for(let{m:e,r:t}of h.shards)e.scale.set(t,t*1.83,t*.97);if(h.dust.material.opacity=x,p.scale.setScalar(g),d>=.96)return;let S=i.autoClear;d>=.52&&(i.autoClear=!1,i.clearDepth());for(let e of o)e.sheet.transparent=d>.448,e.mesh.material=e.sheet;for(let e of l)e.visible=d<.245,e.transparent=!0,e.uniforms.opacity.value=1-b0(d,.035,.245);try{i.render(e.scene,f)}finally{i.autoClear=S;for(let e of o)e.mesh.material=e.original;for(let e of l)e.visible=!0,e.transparent=!1,e.uniforms.opacity.value=1}}}var w0={hold:70,cooldown:1e3,mirrored:!0},T0=class{constructor(){this.clear(),this.lastFire=-1e9}clear(){this.since=-1,this.dir=0,this.candidate=!1}sample(e,t){let n=e[0];if(e.length!==1||!n||n.missing||n.pinched||n.count||!n.form?.thumbSide)return this.clear(),0;let r=n.form.thumbX>0==!w0.mirrored?1:-1;return(r!==this.dir||n.id!==this.id)&&(this.dir=r,this.id=n.id,this.since=t),this.candidate=t-this.since>=120,t-this.since<w0.hold||t-this.lastFire<w0.cooldown?0:(this.lastFire=t,this.clear(),r)}};function E0(e,t,n=globalThis){let r=null,i=null,a=null;function o(){r=i=a=null}function s(e){return e&&e.uv.x>=.14&&!e.object.userData.motion.held?e:null}return{choose:function(c,l,u=!1){if(!c)return o(),null;let d=s(e.pick(c));if(r&&!r.object.userData.motion.held&&d?.object!==r.object){let o=n.innerWidth,d=n.innerHeight,f=r.object,p=f.matrixWorld.elements,m=Math.hypot(p[0],p[1],p[2]),h=f.userData.radius*m*o/(t.right-t.left),g=Math.max(3,Math.min(14,.016*Math.min(o,d),h*.028)),_=Math.hypot((i.x-c.x)*o,(i.y-c.y)*d);a===null&&(a=l);let v=_<g*.35?175:95;if(_<=g&&l-a<v){if(!u)return r;let t=s(e.pick(i));if(t?.object===r.object)return t}}return r=d,i=d?c:null,a=null,d},clear:o}}var ev=(e,t,n)=>rr.smoothstep(n,e,t),{sin:tv,cos:nv,PI:rv}=Math;function iv(e,t){let n=new X(570,-570,0),r=e.map((e,t)=>{let r=e.geometry.attributes.position,i=new X().fromBufferAttribute(r,e.userData.index(.82,.5)).sub(n),a=Math.atan2(i.y,i.x);return{mesh:e,dx:nv(a),dy:tv(a),twist:tv(t*4.2+.4),lift:nv(t*3.8),lag:t*7%10*.026}}),i=-1,a=0,o=!1,s=1,c=!1,l=1,u=3.55,d=1.96;function f(){for(let{mesh:e}of r)e.rotation.set(0,0,0),e.position.setScalar(0);i=-1}return{start:function(e=!1,n=!1){return a>0||i>=0?!1:(i=0,o=!1,s=e?.22:1,c=!!n,l=c?1.55:1,u=c?5.3:3.55,d=c?2.75:1.96,a=c?6.2:5,t.cue(c?`supernova`:`scatter`),!0)},advance:function(e){if(a=Math.max(0,a-e),i<0)return 0;if((i+=e)>=u)return f(),0;i>d&&!o&&(o=!0,t.cue(`gather`));for(let{mesh:e,dx:t,dy:a,twist:o,lift:u,lag:d}of r){let r=i-d,f=c?ev(0,1.9,r)-ev(2.75,4.95,r):ev(0,1.25,r)-ev(1.74,3.22,r),p=f*s,m=tv(rv*f)*s,h=m*68*o*l+p*13*tv(r*2.4+u);e.rotation.set(p*(.24+u*.29)*l,p*o*.55*l,p*u*.21*l),e.position.copy(n).applyQuaternion(e.quaternion).negate().add(n),e.position.x+=t*p*(192+48*o)*l-a*h,e.position.y+=a*p*(162+32*u)*l+t*h+m*61*(c?1.4:1),e.position.z+=p*245*u*l+m*94*l}return s*(ev(0,c?1.8:1.4,i)-ev(c?2.9:1.85,c?5.15:3.5,i))},clear:f,get active(){return i>=0},get isSuper(){return i>=0&&c},get pulse(){return i<0?0:c?i<3.2?0:Math.min(1,s*1.35)*tv(rv*(i-3.2)/1.7)**2:i<2.72?0:s*tv(rv*(i-2.72)/.83)**2}}}function av(e=2.5){let t=new X,n=new X,r=new X,i=!1;return{offset:t,advance:function(e){if(!i&&t.lengthSq()+n.lengthSq()===0)return!1;let a=Math.min(.08,Math.max(0,e)),o=i?52:8.5,s=i?12:10.5,c=Math.exp(-o*a),l=Math.cos(s*a),u=Math.sin(s*a)/s,d=c*(l+o*u),f=c*u,p=c*(l-o*u),m=-(s*s+o*o)*f;for(let e=0;e<3;e++){let i=t.getComponent(e)-r.getComponent(e),a=n.getComponent(e);t.setComponent(e,r.getComponent(e)+d*i+f*a),n.setComponent(e,m*i+p*a)}return!i&&t.lengthSq()<1e-7&&n.lengthSq()<1e-5&&(t.setScalar(0),n.setScalar(0)),!0},aim:function(t){let n=t.length(),i=e*.78,a=e-i;r.copy(t),n>i&&r.multiplyScalar((i+a*Math.tanh((n-i)/a))/n)},limit:e,get held(){return i},restart(){t.setScalar(0),n.setScalar(0),r.setScalar(0),i=!1},grab(){i=!0,r.copy(t),n.setScalar(0)},release(){i&&(i=!1,r.setScalar(0),n.clampLength(0,Math.min(4,t.length()*3)))}}}var ov=[[`veil`,.78,1.2,[[530,560,-166,550,532,-72,595,555,-70],[417,433,-40,483,380,-130,664,400,-165],[178,483,-88,387,233,-186,712,237,-220],[93,240,-112,428,98,-218,740,129,-242],[220,122,-160,493,17,-248,663,67,-215]]],[`crown`,.72,3.1,[[541,535,-65,580,541,-50,618,558,-45],[554,367,-65,683,352,-112,751,431,-111],[668,259,-115,778,232,-155,919,332,-97],[703,159,-72,807,119,-88,972,210,-130],[767,136,-84,821,83,-149,956,143,-135]]],[`train`,.58,5.2,[[565,540,-42,587,562,-40,589,588,-18],[830,492,-62,836,579,-103,722,711,-45],[1034,545,-80,985,632,-116,803,814,-28],[1220,568,-116,1140,696,-185,976,877,-80],[1284,614,-168,1242,780,-66,1072,946,-158]]],[`spear`,.09,1.75,[[570,525,-24,570,560,-32,612,562,5],[687,330,-48,750,380,-44,816,409,4],[890,194,-40,955,258,72,1034,307,18],[1038,118,87,1089,178,164,1168,213,36],[1056,-62,132,1152,65,2,1134,154,-55],[1130,-75,31,1194,38,-114,1220,182,-116]]],[`spire`,.06,4.5,[[515,535,0,554,550,-17,583,519,-31],[483,326,55,536,341,35,567,352,-68],[484,200,74,531,205,-68,637,159,-41],[421,62,57,534,79,-101,657,104,34],[456,-67,85,555,-59,28,628,49,76]]],[`ruff`,.02,3.9,[[520,579,45,539,553,32,569,554,15],[412,452,25,468,421,123,563,435,52],[337,395,112,392,347,196,479,318,94],[246,295,92,385,230,211,542,177,63],[322,163,18,466,180,66,506,321,-16]]],[`fan`,.06,2.5,[[576,545,8,597,573,40,603,599,35],[733,399,34,725,458,104,739,552,91],[879,285,96,844,479,48,839,676,130],[943,255,137,983,442,8,976,632,69],[1008,333,85,1086,446,85,998,571,78]]],[`cascade`,.03,5.6,[[589,559,52,609,605,46,572,672,9],[797,519,69,749,572,185,662,671,74],[920,578,38,884,774,31,726,808,179],[1130,681,88,1044,790,205,800,963,95],[1346,802,2,1209,818,262,962,1041,-80],[1430,716,-63,1385,940,112,1261,1072,-68]]],[`wing`,.08,.6,[[502,516,52,539,591,71,565,631,67],[336,478,69,323,512,118,361,668,86],[146,323,115,145,489,43,123,702,107],[12,421,56,-17,568,198,-21,774,54],[-92,527,6,-95,732,82,-111,805,5]]],[`apron`,.02,2.2,[[505,497,136,610,585,178,627,675,112],[413,449,171,466,538,223,717,717,177],[175,459,97,335,625,309,723,887,221],[39,520,117,164,771,97,396,555,285],[-97,622,196,-32,914,197,241,820,195],[-180,792,133,-46,1038,148,192,1040,120]]]],{sin:sv,cos:cv,exp:lv,sqrt:uv,PI:dv}=Math,fv=102,pv=70,mv=71;function hv(e,t,n){let r=e.length-1,i=t*r,a=Math.min(r-1,Math.floor(i)),o=i-a,s=e[a][n],c=e[a+1][n],l=a>0?e[a-1][n]:2*s-c,u=a+2<=r?e[a+2][n]:2*c-s;return((1-o)**3*l+(4-6*o*o+3*o**3)*s+(1+3*o+3*o*o-3*o**3)*c+o**3*u)/6}function gv(e,t,n,r,i,a,o){let s=t**5,c=Math.sign(n),l=o===`apron`&&c>0?.31:.135,u=Math.max(0,(Math.abs(n)-1+l)/l),d=o===`apron`&&c>0?2.78:1.83+.5*sv(t*7+r),f=u*d;u>0&&(n=c*(1-l+l*sv(f)/d));let p=n*n,m=t-s*(.144*p**2+.016*sv(r+n*7)),h=m*m*p**3;for(let t=0;t<3;t++){let r=hv(e,m,t),o=hv(e,m,t+3),s=hv(e,m,t+6),c=o+.5*n*(s-r+n*(r+s-2*o));i[a+t]=t===1?-c:c}let g=sv(4.7*m+r+n*3.2);i[a]+=h*(18*g+6*sv(m*19+r))+s*9*sv(r+n*6),i[a+1]+=h*19*sv(m*13+r)+s*11*cv(n*7+r),i[a+2]-=l*254*t*(1-cv(f));let _=sv(7*n+r+3.4*m+1.2*sv(4*m+r));if(i[a+2]+=11*m*_+2.1*m*sv(14*n+r+2*m+_),i[a+2]+=h*2.8*sv(29*m+r)+s*2.3*sv(16*n+r),i[a]+=h*3.8*sv(m*32+r)+s*2.4*sv(18*n+r),i[a+1]+=h*4*cv(m*25+r)+s*3.4*sv(15*n+r),o===`apron`&&c>0){let e=(1-cv(f))*rr.smoothstep(m,0,.34);i[a]+=e*17,i[a+1]+=e*(34*m+8),i[a+2]+=24*sv(6*m)*e}o===`cascade`&&(i[a]-=c>0?38*sv(11*m)*h:0,i[a+2]+=27*sv(7*m-3*n)*sv(dv*m)),o===`fan`&&(i[a+1]+=20*sv(7*m+n*.7)*sv(dv*m),i[a+2]+=19*sv(n*4+5*m+r)*sv(dv*m)),i[a+2]+=m*(10*sv(n*5+r+m*2)+4*cv(9*n+r-m*4))+h*(25*g+9*sv(m*15+r))+s*(20*cv(n*5+r)-16)}function _v(e,t){for(let n=0;n<=fv;n++)for(let r=0;r<=pv;r++){let i=(n*mv+r)*3,a=n?i-213:i,o=n<fv?i+213:i,s=r?i-3:i,c=r<pv?i+3:i,l=e[o]-e[a],u=e[o+1]-e[a+1],d=e[o+2]-e[a+2],f=e[c]-e[s],p=e[c+1]-e[s+1],m=e[c+2]-e[s+2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f,v=1/uv(h*h+g*g+_*_+1e-18);t[i]=h*v,t[i+1]=g*v,t[i+2]=_*v}}function vv(e){let t=[];for(let e=0;e<fv;e++)for(let n=0;n<pv;n++){let r=e*mv+n;t.push(r,r+mv,r+1,r+1,r+mv,r+mv+1)}return ov.map(([n,r,i,a],o)=>{let s=7313,c=new Float32Array(s*3),l=new Float32Array(s*2),u=c.slice(),d=[-2.78,2.79,2.12,1.58,-2.09,-1.46,.95,.34,-.87,-.27][o],f=new Float32Array(s*3),p=new Float32Array(s),m=new Float32Array(s),h=m.slice(),g=m.slice(),_=m.slice(),v=new Float32Array(s),y=a.at(-1),b=Math.atan2(571-y[4],y[3]-571),x=cv(b),S=sv(b),C=.84+.086*sv(i*2.47),w=1.11+.16*cv(i),T=0,E=0,D=1,O=0;for(let e=0;e<=fv;e++)for(let t=0;t<=pv;t++){let r=e*mv+t,o=e/fv,s=2*t/pv-1;gv(a,o,s,i,c,r*3,n);let p=Math.max(0,sv(dv*o))**.72,y=d+s*(.46+.18*p)+.95*(o-.55)+.08*sv(5*o+i),b=27+p*(150+11*sv(i)+22*cv(3*s+o*5+i))+o*o*(14*cv(i+3*s)+9*sv(6*s))-24*s*s*p;u[3*r]=570+b*sv(y)+49*o*o,u[3*r+1]=-582+o*(413+35*cv(i)-42*s*s+17*sv(s*3+i))+19*p*sv(y),u[3*r+2]=b*cv(y)+17*o,l[2*r]=o,l[2*r+1]=t/pv;let x=o*o*(.2+.8*s*s),S=o*4.4+i+s*2.1,C=6.7*o+2.9*s+i+sv(s*3+i)*.48;f[3*r]=o*o*(19+4*cv(i)+4*s),f[3*r+1]=o*(.3+.7*o)*(11+5*s),f[3*r+2]=o*(24+7*cv(i+s*2)),m[r]=x*sv(S),h[r]=x*cv(S),g[r]=o*sv(C),_[r]=o*cv(C),v[r]=o*o*(.3+.7*o)}let k=new is,A=c.slice(),j=new Float32Array(A.length);k.setIndex(t),k.setAttribute(`position`,new go(A,3).setUsage(an)),k.setAttribute(`normal`,new go(j,3).setUsage(an)),k.setAttribute(`uv`,new go(l,2));let M=new tc(k,e(r,i));M.name=n;let N=av(525),P=c.slice(),F=new Float32Array(A.length),I=new X,ee=0;function L(e,t,n=1,r=0,a=!1,y=null){N.advance(t),D+=(+!N.held-D)*(1-lv(-t*(N.held?24:4.6))),T+=(e-E)*D*(a?.065:1),O+=(e-E)*D*(a?.48:1),E=e;let b=N.offset,L=.66*r+.67*sv(T*.811+.52*sv(i*2))+.43*sv(T*C+i),R=cv(T*w+i*.78),z=T*(1.26+.13*sv(i)),B=cv(z),te=sv(z),V=T*(.7+.083*cv(i*2.4)),ne=cv(V),re=sv(V);M.material.uniforms?.drift&&(M.material.uniforms.drift.value=.09*r+.165*sv(.51*O+.42*i)+.052*sv(.73*O+i));let ie=b.length(),ae=1/uv(1+(ie/164)**2),oe=.93*rr.smoothstep(ie,38,315),se=-b.y/(ie||1),ce=b.x/(ie||1);(ee*=lv(-t*14))<1e-4&&(ee=0);let le=1-rr.smoothstep(n,o*.014,.85+o*.016),ue=1-.84*le,de=le*(1-le)*355,fe=sv(T*C+i+.6);for(let e=0,t=0;e<s;e++,t+=3){let n=p[e],r=m[e]*B-h[e]*te,i=g[e]*ne-_[e]*re,a=f[t]*L+5*r,o=f[t+1]*R+10*r,s=P[t]=c[t]+le*(u[t]-c[t])+ue*(x*a-S*o),C=P[t+1]=c[t+1]+le*(u[t+1]-c[t+1])+ue*(S*a+x*o),w=P[t+2]=c[t+2]+le*(u[t+2]-c[t+2])+ue*(f[t+2]*fe+14*r+10*i)+de*l[2*e]*cv(d),T=((s-I.x)*se+(C-I.y)*ce)*oe;if(A[t]=s+F[t]*ee+n*(ae*b.x-se*T),A[t+1]=C+F[t+1]*ee+n*(ae*b.y-ce*T),A[t+2]=w+F[t+2]*ee+n*(oe*(I.z-w)*.72+ae*(ie*.23+b.z)),y){let n=v[e]*y.amount;A[t]+=y.x*n,A[t+1]+=y.y*n,A[t+2]+=y.z*n}}_v(A,j),k.attributes.position.needsUpdate=k.attributes.normal.needsUpdate=!0,k.boundingSphere||k.computeBoundingSphere(),M.userData.radius||(M.userData.radius=k.boundingSphere.radius+124),k.boundingSphere.radius=M.userData.radius+le*680+N.offset.length()+ee*460+(y?Math.hypot(y.x,y.y,y.z)*y.amount:0)}return L(0,0),M.userData.index=(e,t)=>Math.round(e*fv)*mv+Math.round(t*pv),M.userData.grip=function(e){if(N.offset.lengthSq()||ee>0){for(let e=0;e<A.length;e++)F[e]=A[e]-P[e];ee=1}N.restart(),I.copy(e.point);let{x:t,y:n}=e.uv;for(let e=0;e<s;e++){let r=l[2*e],i=l[2*e+1],a=(r-t)/.294,o=(i-n)/.315,s=lv(-1.12*(a*a+o*o));p[e]=Math.min(1,r/Math.min(t,.24))**2*s}N.grab()},M.userData.motion=N,M.userData.update=L,M})}var{sin:yv,cos:bv,exp:xv}=Math,Sv=(e,t,n)=>new X(e,-t,n);function Cv(e,t,n,r){let i=new lu(new bl(e),60,1,12,!1),{position:a,normal:o}=i.attributes,s=new X,c=new X;for(let e=0;e<=60;e++){let r=e/60,i=t*(1-r)**2+n+3*r**12;for(let t=0;t<=12;t++){let n=e*13+t;s.fromBufferAttribute(a,n).addScaledVector(c.fromBufferAttribute(o,n),i-1),a.setXYZ(n,s.x,s.y,s.z)}}return i.computeVertexNormals(),new tc(i,r)}function wv(e){let t=[],n=[],r=[],i=[],a=[,,,,,].fill(-1),o=h0(0,.2,0),s=new su(1,40,26);function c(n,r=e){return t.push(n),r.add(n),n}function l(t,n,r,i,a,l,u=e){let d=c(new tc(s,o),u);return d.position.set(t,-n,r),d.scale.set(i,a,i*.95),d.rotation.z=l,d}c(Cv([Sv(574,575,-29),Sv(546,773,-80),Sv(357,1060,-158),Sv(177,1650,-216)],29,42,o)),l(570,570,-44,62,77,-.24),l(548,573,-51,31,70,.57),l(600,562,-37,32,72,-.61),l(575,567,66,43,57,-.43);for(let[t,[r,a,s,u,d]]of[[655,242,14,105,-9],[699,294,15,83,0],[717,345,12,69,8],[634,339,7,63,6],[638,401,7,51,11]].entries()){let f=new ea;f.position.copy(Sv(556+d,578,74+t*4)),e.add(f);let p=r-556-d,m=a-578;c(Cv([Sv(0,0,0),Sv(p*.16,m*.53,14),Sv(p*.57,m*.9,31),Sv(p-22,m+(t===2?-4:11),u),Sv(p,m,u)],5.6,1.85,o),f),l(p-5,m+1,u,s*1.28,s*.72,t===2?-.27:.58,f),l(p+2,m-2,u+1,s*.77,s*.88,-.3,f),n.push(f),i.push({index:t,group:f,localTip:Sv(p,m,u)})}for(let[e,t,n,i,a]of[[1266,196,20,33,-.54],[1347,644,21,39,.81],[1385,747,7,11,.65],[91,335,13,20,-.12],[1140,372,6,10,.8],[1204,395,4,5,.7],[1134,524,6,14,-.89],[1232,406,2,3,1],[1231,501,2.4,3.4,1],[1425,303,8,13,.4],[1324,241,3,5,-.7],[1016,115,5,8,.83]]){let o=40+162*yv(1.95*r.length+.5),s=l(e,t,o,n,i,a);r.push({m:s,x:e,y:t,z:o,angle:a,w:n,h:i,rate:.76+.17*bv(2.2*r.length)})}return{objects:t,stamens:i,pluck:function(e){e>=0&&e<a.length&&a[e]<0&&(a[e]=0)},update(e,t=1,i=0,o={}){let s=Math.max(0,Math.min(1.4,o.burst||0)),c=0;for(let r=0;r<n.length;r++){let i=a[r],s=0,l=0;i>=0&&((i+=o.dt||0)>1.15?a[r]=-1:(a[r]=i,s=xv(-i*4.6)*yv(i*30)*.36,l=xv(-i*6),c=Math.max(c,l)));let u=.39+.61*t;n[r].scale.setScalar(u*(1+.14*l*Math.cos(Math.max(0,i)*24))),n[r].position.z=(74+r*4)*t,n[r].rotation.z=.032*yv((.72+.04*r)*e+r*.87)+.009*yv(.49*e+r)+s,n[r].rotation.x=.024*bv(.77*e+r*.87)+s*.55,n[r].rotation.y=s*.25}for(let n=0;n<r.length;n++){let{m:a,x:o,y:l,z:u,angle:d,w:f,h:p,rate:m}=r[n],h=e*m+n*1.78,g=s*Math.min(1,s*2.2),_=.69+.31*t+.19*i+g*(.035+.025*yv(n*2.1)),v=1+.055*g*(.5+.5*yv(n*1.7))+.18*c*(.5+.5*yv(n*1.7));a.position.set(570+(o-570)*_+10*yv(h*.74)+4*bv(h)+g*11*bv(n*1.9),-475+(475-l)*_+16*bv(h)+g*9*yv(n*2.3)-c*34*(.55+.45*yv(n*2.1+.6)),u+47*yv(h)+g*14*yv(n*1.3+.4)+c*22*bv(n*1.4)),a.rotation.set(.17*yv(h)+g*.5*yv(n)+c*.9*yv(n*1.6),.22*bv(h*.64)+g*.35*bv(n*.7),d+.19*yv(h*.8)+c*1.1*bv(n)),a.scale.set(f*v,p*v,f*.95*v)}}}}function Tv(e,t,n=[]){let r=new yf,i=new Y,a=[],o=[...t,...n],s=new Set(t),c=new cs,l=new X,u=new X,d=new X,f=null;function p(t){i.set(2*t.x-1,1-2*t.y),e.updateWorldMatrix(!0,!1),r.setFromCamera(i,e)}function m(e){if(!e||!(e.x>=0&&e.x<=1&&e.y>=0&&e.y<=1))return null;p(e),a.length=0;for(let e of o)e.visible&&(e.updateWorldMatrix(!0,!1),r.intersectObject(e,!1,a));let t=a[0];return t&&s.has(t.object)?t:null}return{pick:m,lock:function(t,n=m(t)){return n?(f=n.object,e.getWorldDirection(l),c.setFromNormalAndCoplanarPoint(l,n.point),p(t),r.ray.intersectPlane(c,u),f.worldToLocal(u),n):null},displacement:function(e,t){return!f||(p(e),!r.ray.intersectPlane(c,d))?null:t.copy(f.worldToLocal(d)).sub(u)},unlock(){f=null}}}var{sin:Ev,cos:ey,exp:ty,PI:ny,sqrt:ry,min:iy,max:ay}=Math,oy=(e,t,n)=>rr.smoothstep(n,e,t),sy=new X(0,1,0),cy=new X,ly=new X,uy=new ir;function dy(e){let t=new ea;t.name=`mercury`,t.position.set(570,-405,178),e.add(t);let n=h0(.18,1.8,0),r=h0(.03,2.6,0);r.uniforms.charge.value=.85;let i=new su(1,36,24),a=new su(1,18,12),o=new tc(i,n);o.name=`mercuryOrb`,t.add(o);let s=[];for(let e=0;e<3;e++){let r=new tc(a,n);r.name=`mercurySatellite`,t.add(r),s.push({m:r,phase:e*2.1+.4,radius:100+e*22,size:13+e*4})}let c=function(e){let t=20261219;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}(20261219),l=[];for(let e=0;e<16;e++){let n=new tc(a,r);n.name=`mercuryDrop`,n.visible=!1,t.add(n);let i=e/16*ny*2+(c()-.5)*.55,o=360+c()*600,s=1.25+c()*.48;l.push({m:n,vx:ey(i)*o,vy:Ev(i)*o*.72+90,vz:(c()-.5)*240,r:5.2+c()**1.7*9.6,life:.95+c()*.62,delay:e%5*.011,k:s,gy:540/s,spin:(c()-.5)*6,phase:c()*6})}let u=new Float32Array(288),d=new Float32Array(96),f=new Float32Array(96),p=new is;p.setAttribute(`position`,new go(u,3).setUsage(an)),p.setAttribute(`alpha`,new go(d,1).setUsage(an)),p.setAttribute(`size`,new go(f,1).setUsage(an));let m=new nl(p,new vu({uniforms:{uPixelRatio:{value:iy(globalThis.devicePixelRatio||1,1.5)}},vertexShader:`attribute float alpha;attribute float size;varying float vA;uniform float uPixelRatio;
void main(){vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=size*uPixelRatio;}`,fragmentShader:`varying float vA;
void main(){vec2 p=gl_PointCoord-.5;float r=length(p);if(r>.5)discard;float core=exp(-r*r*18.);float halo=(1.-smoothstep(0.,.5,r))*.34;gl_FragColor=vec4(vec3(.9,.94,1.)*(core+halo),(core*.9+halo)*vA);}`,transparent:!0,depthWrite:!1,blending:2}));m.name=`mercuryMist`,m.frustumCulled=!1,m.visible=!1,t.add(m);let h=[];for(let e=0;e<96;e++){let e=c()*ny*2,t=240+c()*680,n=1.05+c()*1.2;h.push({vx:ey(e)*t,vy:Ev(e)*t*.7+70+c()*110,vz:(c()-.5)*260,k:n,gy:360/n,life:.5+c()*.6,delay:c()*.06,size:2.8+c()*6.2,bright:.65+c()*.55})}let g=-1,_=1,v=0,y=0,b=!1;function x(e,t,n){let r=1-ty(-e.k*t),i=1/e.k;return n.set(e.vx*r*i,(e.vy+e.gy)*r*i-e.gy*t,e.vz*r*i),n}return{group:t,update:function(e,n,r=0){v+=(r-v)*(1-ty(-e*9)),g>=0&&((g+=e)>=1.9?(g=-1,y=0,m.visible=!1):(y=_*ty(-g*5.5)*iy(1,g/.035),m.visible=!0));let i=v>.002||g>=0;if(t.visible=i,!i)return;let a=b?.4:1,c=oy(.05,.85,v),S=1+.035*Ev(n*2.1)+.02*Ev(n*3.4+1),C=1+.045*ey(n*1.7+.6),w=(28+58*c)*S;if(g>=0){let e=iy(1,g/.075);w*=(1+a*.22*e*ty(-ay(0,g-.05)*10))*(1-oy(.045,.3,g)*.97)}o.visible=w>.8,o.scale.set(w*C,w*S*.98,w),o.rotation.y=n*.24;for(let e of s){let t=n*(.7+e.phase*.13)+e.phase,r=oy(.25,1,v)*(.55+.45*Ev(n*.8+e.phase)),i=e.radius*r;e.m.position.set(ey(t)*i,Ev(t*.83+e.phase)*i*.62+Ev(n*1.3+e.phase)*8,Ev(t*.67)*i*.35);let a=e.size*(.4+.6*oy(.15,.8,v))*(1+.12*Ev(n*2.6+e.phase));e.m.scale.setScalar(ay(.01,a)),e.m.visible=v>.03&&g<0}if(g>=0){for(let e of l){let t=g-e.delay;if(t<=0||t>=e.life){e.m.visible=!1;continue}e.m.visible=!0;let n=iy(1,t/e.life),r=1-ty(-e.k*t),i=1/e.k;e.m.position.set(e.vx*r*i,(e.vy+e.gy)*r*i-e.gy*t,150+e.vz*r*i),cy.set(e.vx*r,(e.vy+e.gy)*r-e.gy,e.vz*r);let o=cy.length();o>.001&&(cy.multiplyScalar(1/o),uy.setFromUnitVectors(sy,cy),e.m.quaternion.copy(uy));let s=1+iy(1.2,o/230)*.82*(1-n*.35),c=e.r*(1-n)**.42*a;e.m.scale.set(c/ry(s),c*s,c/ry(s))}for(let e=0;e<96;e++){let t=h[e],n=g-t.delay;if(n<=0||n>=t.life){d[e]=0,u[e*3]=u[e*3+1]=u[e*3+2]=0;continue}x(t,n,ly),u[e*3]=ly.x*a,u[e*3+1]=ly.y*a,u[e*3+2]=165+ly.z*a;let r=n/t.life;d[e]=t.bright*(1-r)**1.55*_,f[e]=t.size*(1-r*.45)}p.attributes.position.needsUpdate=!0,p.attributes.alpha.needsUpdate=!0,p.attributes.size.needsUpdate=!0}else for(let e of l)e.m.visible&&(e.m.visible=!1)},burst:function(e=1,t=!1){return g>=0?!1:(g=0,_=e,b=t,y=1,m.visible=!0,!0)},drops:l,mist:m,get level(){return v},get age(){return g},get pulse(){return y},get visible(){return t.visible}}}var{sin:fy,cos:py,PI:my}=Math,hy=new X(0,0,1);function gy(e){let t=new is,n=new Float32Array(294),r=new Float32Array(196),i=[];for(let e=0;e<=48;e++){let t=e/48;if(r[e*2*2]=t,r[e*2*2+1]=0,r[(e*2+1)*2]=t,r[(e*2+1)*2+1]=1,e<48){let t=e*2,n=t+1,r=t+2,a=t+3;i.push(t,r,n,n,r,a)}}t.setIndex(i),t.setAttribute(`position`,new go(n,3).setUsage(an)),t.setAttribute(`uv`,new go(r,2));let a=h0(.1,2.4,0);a.transparent=!0,a.depthWrite=!1,a.uniforms.opacity.value=0;let o=new tc(t,a);o.name=`silverRibbon`,o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,e.add(o);let s=new su(1,18,12),c=h0(.2,.6,0),l=[];for(let t=0;t<5;t++){let t=new tc(s,c);t.name=`ribbonBead`,t.frustumCulled=!1,t.renderOrder=7,t.visible=!1,e.add(t),l.push(t)}let u=new X,d=new X,f=new X,p=new X,m=new X,h=new X,g=new X,_=new X,v=new X,y=new X,b=new X,x=new X,S=!1,C=!1,w=1,T=0,E=0,D=0;function O(){S=!1,C=!1,w=0,T=0,o.visible=!1;for(let e of l)e.visible=!1}function k(e,t){let n=d.x-u.x,r=d.y-u.y,i=Math.hypot(n,r)||1,a=-r/i,o=n/i,s=fy(my*e),c=Math.min(1,i/460),l=(26*fy(E*1.5+e*4.2)+11*fy(E*2.3-e*6.3))*s,f=(72*(.4+.6*c)+12*fy(E*1.15+.5)+15*fy(E*1.9+e*7))*s;return t.set(u.x+n*e+a*l,u.y+r*e+o*l-f+s*12*fy(E*2.1+e*8),u.z+(d.z-u.z)*e+s*(44+18*fy(E*1.3+e*2.6)+16*fy(e*9+E*2.1))),t}function A(){D=u.distanceTo(d);let e=Math.max(.05,Math.min(1,w));for(let t=0;t<=48;t++){let r=t/48;k(r,m),k(Math.min(1,r+.012),g),k(Math.max(0,r-.012),h),_.subVectors(g,h).normalize(),v.crossVectors(_,hy),v.lengthSq()<1e-8&&v.set(1,0,0),v.normalize(),y.crossVectors(_,v).normalize();let i=.72*fy(r*my*1.7+E*1.15)+.32*fy(E*.8+r*4.5),a=Math.sin(my*r)**.5*(52+11*fy(E*2.1+r*7))*e+1.5;a*=1+.2*fy(E*3.1+r*11)+.09*fy(E*1.7+r*17),b.copy(v).multiplyScalar(py(i)).addScaledVector(y,fy(i));let o=t*2*3,s=a*.5;n[o]=m.x+b.x*s,n[o+1]=m.y+b.y*s,n[o+2]=m.z+b.z*s,n[o+3]=m.x-b.x*s,n[o+4]=m.y-b.y*s,n[o+5]=m.z-b.z*s}t.attributes.position.needsUpdate=!0,t.computeVertexNormals();for(let e=0;e<l.length;e++){let t=(E*.26+e/l.length)%1;k(t,x),x.z+=10,l[e].position.copy(x);let n=(6.4+3*fy(E*3+e*2.1))*(S?1:w);l[e].scale.setScalar(Math.max(.01,n*(.6+.4*fy(my*t)))),l[e].visible=S||C}}return{mesh:o,geometry:t,update:function(e,t){if(E=t,S||C){let t=1-Math.exp(-e*18);u.lerp(f,t),d.lerp(p,t)}if(S)T+=(1-T)*(1-Math.exp(-e*14)),a.uniforms.opacity.value=T,A();else if(C){if((w-=e/.55)<=0){O();return}T=w**1.35*.95,a.uniforms.opacity.value=T,A()}},start:function(e,t){return!S&&(u.copy(e),f.copy(e),d.copy(t),p.copy(t),S=!0,C=!1,w=1,T=0,E=0,o.visible=!0,!0)},setTargets:function(e,t){S&&(f.copy(e),p.copy(t))},release:function(){S&&(S=!1,C=!0,w=1)},clear:O,midpoint:function(e){return k(.5,e)},get active(){return S},get fading(){return C},get opacity(){return T},get length(){return D},get visible(){return o.visible}}}var{min:_y,max:vy}=Math,yy=(e,t,n)=>rr.smoothstep(n,e,t);function by(e){let t=new Float32Array(960),n=new is,r=new go(t,3).setUsage(an);n.setAttribute(`position`,r);let i=new dc({color:0xf7f3ff,transparent:!0,depthWrite:!1}),a=new Cc(n,i);a.frustumCulled=!1,a.visible=!1,e.add(a);let o=new X,s=new X;return function(e,n,c){if(a.visible=!!e&&c>68,!a.visible)return;let l=e.object,u=l.geometry.attributes.position,d=yy(68,330,c);i.opacity=.84*yy(68,165,c);let f=0;for(let r=-2;r<=2;r++){let i=(r===0?0:Math.sign(r)*(Math.abs(r)===2?.49:.15))*d,a=l.userData.index(e.uv.x,_y(1,vy(0,e.uv.y+i)));o.fromBufferAttribute(u,a),s.copy(o);for(let e=1;e<=32;e++){s.toArray(t,f);let i=e/32;s.lerpVectors(o,n,i),s.y-=i*(1-i)*(r*25+10)*d,s.z+=i*(1-i)*78,s.toArray(t,f+3),f+=6}}r.needsUpdate=!0}}var xy=()=>new X,Sy=()=>new ir,Cy=xy().set(0,1,0),wy=Sy().setFromEuler(new li(.19,-2.283,0)),Ty=5.6,Ey=[0,5,9,13,17];function e2(e,t,n){let r=t*t+n*n;return e.set(t,n,r<.5?Math.sqrt(1-r):.5/Math.sqrt(r)).normalize()}function t2(e){let t=Sy(),n=Sy(),r=Sy(),i=Sy(),a=xy(),s=xy(),c=xy(),l=xy(),u=xy(),d=xy(),f=null,p=0,m=0,h=0,g=0,_=!1,v=0,y=0,b=0,x=!1;function S(){t.copy(e),l.setScalar(0),u.setScalar(0),f=null,_=x=!1,v=0}function C(){e.copy(wy),y=b=0,S()}C();function w(r){let i=c.length();if(!i)return;let a=Math.min(i,Ty*r);c.divideScalar(i),c.dot(l)<-.12&&(t.copy(e),l.setScalar(0),u.setScalar(0)),t.premultiply(n.setFromAxisAngle(c,a)).normalize(),t.angleTo(e)>.26&&t.rotateTowards(e,t.angleTo(e)-.26),l.lerp(c.multiplyScalar(a/r),.65),v=0}function T(e,t,n,r,i,o,l){e2(a,e,t),e2(s,n,r),c.crossVectors(a,s);let u=c.length();u>1e-8&&c.multiplyScalar(o*Math.atan2(u,a.dot(s))/u),c.z-=i,w(l)}let E=new li;return{stop:S,reset:C,sample:function(e,t){let n=0,r=0;for(let t of Ey)n+=e.points[t].x,r+=e.points[t].y;n=(.5-n/5)*e.ratio,r=.5-r/5;let i=Math.hypot(n-p,r-m),a=(t-g)/1e3,s=Math.atan2(Math.sin(e.angle-h),Math.cos(e.angle-h));if(f!==e.id||a<=0||a>.135||i>.165||Math.abs(s)>.54){S(),f=e.id,x=!0,p=n,m=r,h=e.angle,g=t;return}g=t;let c=i>.0018,u=Math.abs(s)>.009;if(!c&&!u){l.multiplyScalar(.35);return}c&&o(`rotate`,!0,`hand`),u&&o(`tilt`,!0,`hand`);let d=c?n:p,_=c?r:m;T(p*1.72,m*1.72,d*1.72,_*1.72,u?s*.78:0,2.05,Math.max(.016,a)),p=d,m=_,u&&(h=e.angle)},pointer:function(e,t,n,r,i){T((e.x-.5)*n,(.5-e.y)*r,(t.x-.5)*n,(.5-t.y)*r,0,1.13,rr.clamp(i,.006,.07))},release:function(){_=v<.085&&l.length()>.35},rotate:function(e,r=0){_=!1,t.premultiply(n.setFromEuler(E.set(r,e,0))).normalize()},advance:function(a,o){if(a<=0)return 0;if(v+=a,_){let e=Math.exp(-a*9),r=l.length();r<.025?_=!1:(c.copy(l).divideScalar(r),t.premultiply(n.setFromAxisAngle(c,r*(1-e)/9)),l.multiplyScalar(e))}i.copy(e);let s=e.angleTo(t);if(x&&s>1e-6){r.copy(t).multiply(n.copy(e).invert()),c.set(r.x,r.y,r.z).normalize().multiplyScalar(s*Math.sign(r.w));let i=32+9*rr.smoothstep(s,.012,.16),o=Math.exp(-a*i);d.copy(c).multiplyScalar(1-(1+a*i)*o).addScaledVector(u,a*o),u.multiplyScalar((1-a*i)*o).addScaledVector(c,i*i*a*o);let l=d.length();l>=s||d.dot(c)<0?(e.rotateTowards(t,Ty*a),u.setScalar(0)):l>0&&(n.setFromAxisAngle(d.divideScalar(l),Math.min(Ty*a,l)),e.premultiply(n).normalize())}else s>1e-6?e.slerp(t,Math.min(-Math.expm1(-a/.027),Ty*a/s)):(e.copy(t),u.setScalar(0));r.copy(e).multiply(i.invert());let f=2*(r.y-r.z)*Math.sign(r.w);return y+=f,b+=2*r.x*Math.sign(r.w),o&&(n.setFromAxisAngle(Cy,o),e.multiply(n),t.multiply(n)),f/a},get active(){return f!==null},get angle(){return y},get tilt(){return b}}}function n2(e,t=7921663){let n=new vu({uniforms:{tint:{value:new sa(t)}},transparent:!0,blending:2,depthWrite:!1,vertexShader:`varying vec2 v;
    void main(){v=uv-.5;
      vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
      c.xy+=position.xy*length(modelMatrix[0].xyz);
      gl_Position=projectionMatrix*c;}`,fragmentShader:`varying vec2 v;uniform vec3 tint;
      void main(){float f=length(v);
      float b=exp(-f*f*33.)*.34+exp(-f*f*156.)*.82+1.5*(1.-smoothstep(.047,.069,f));
      gl_FragColor=vec4(tint+vec3(.8)*exp(-f*f*270.),b);}`}),r=new tc(new ou(e,e),n);return r.renderOrder=9,r}function r2(e,t,n){let r=new is,i=[],a=[],o=1329,s=()=>(o=Math.imul(1664525,o)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<810;e++){i.push(2600*(s()-.5),2200*(s()-.5),-900-s()*370);let e=.056+.54*s()**5;a.push(e*.42,e*.76,e)}r.setAttribute(`position`,new yo(i,3)),r.setAttribute(`color`,new yo(a,3));let c=new nl(r,new wc({size:1.25,vertexColors:!0,sizeAttenuation:!1,transparent:!0,opacity:.65,depthWrite:!1}));e.add(c);let l=[],u=new su(1,48,30);for(let[e,r,i,a]of[[-507,-8,52,18],[418,284,-105,10],[447,-186,93,19],[-480,-55,-42,4.2],[394,-239,26,5.4],[258,17,404,4.5]]){let o=new tc(u,n);o.renderOrder=7,o.scale.set(a,a*1.83,a*.97),o.position.set(e,r,i),t.add(o),l.push({m:o,x:e,y:r,z:i,r:a,velocity:new X})}let d=new X,f=new X,p=null;return{shards:l,dust:c,update:function(e,n){c.position.set(t.position.x,t.position.y,0),c.rotation.z=.004*e;for(let[t,r]of l.entries()){let i=e*(.46+t*.033)+t*1.6;d.set(r.x+9*Math.sin(i),r.y+14*Math.cos(i),r.z+33*Math.cos(i*.71)),p===r&&d.set(f.x+28*Math.sin(2.8*e),f.y+24*Math.cos(2.8*e),90+26*Math.sin(3*e));let a=p===r?17:8;r.velocity.addScaledVector(d.sub(r.m.position),a*a*n).multiplyScalar(1/(1+a*n)**2),r.m.position.addScaledVector(r.velocity,n),r.m.rotation.set(.12*Math.cos(i),.24*Math.sin(i*.89),-.69+.19*Math.sin(i))}},aim:function(e,t){let n=p;if(p=null,!e||e.length()<388)return null;let r=t*3;for(let i of l){let a=Math.hypot(i.m.position.x-e.x,i.m.position.y-e.y);(a<r||i===n&&a<t*4)&&(p=i,r=a)}return p&&f.copy(e),p?`gravity`:null},reset:function(){p=null;for(let e of l)e.m.position.set(e.x,e.y,e.z),e.velocity.setScalar(0)},get attracted(){return!!p}}}function i2(){let e=[],t=[],n=[],r=[],i=[],a=(e,t)=>{let n=2*Math.PI*e,r=(t-.5)*Math.PI,i=Math.cos(r);return[-Math.cos(n)*i,Math.sin(r),Math.sin(n)*i]};for(let o=0;o<16;o++)for(let s=0;s<8;s++)for(let c of[1,-1]){let l=o+ +(c<0),u=s+ +(c<0),d=a((l+c/3)/16,(u+c/3)/8);for(let o=0;o<=30;o++){let s=30-o+1;for(let f=0;f<s;f++){let p=f/30,m=o/30,h=(l+p*c)/16,g=(u+m*c)/8,_=e.length/3,[v,y,b]=a(h,g);e.push(v*370,y*370,b*370),t.push(h,g),n.push(...d),r.push(p,m,1-p-m),f+1<s&&i.push(_,_+1,_+s),f+2<s&&i.push(_+1,_+s+1,_+s)}}}let o=new is;for(let[i,a,s]of[[`position`,e,3],[`uv`,t,2],[`shard`,n,3],[`bary`,r,3]])o.setAttribute(i,new yo(a,s));return o.setIndex(i),o}function a2(e){let t=new ea;e.add(t);let n=n2(430);n.renderOrder=1,t.add(n);let r=new vu({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`varying vec3 n;varying vec3 p;
    void main(){p=position;n=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n;varying vec3 p;uniform float time;
    void main(){
      vec3 v=normalize(n);
      float f=1.-abs(v.z),k=.5+.5*sin(dot(v,vec3(9.,5.,3.))+time*.58);
      float seam=pow(.5+.5*sin(dot(p,vec3(3.,5.,2.))+.53*time),11.);
      vec3 col=mix(vec3(.035,.11,.32),vec3(.31,.83,1.),k*k);
      col+=vec3(.28,.18,.49)*f+.7*pow(k,13.)+.11*seam;
      gl_FragColor=vec4(col,.36+.52*k);
    }`}),i=new tc(new iu(1,1),r);i.scale.setScalar(64),i.renderOrder=1,t.add(i);let a=new au(1,0);for(let e=0;e<62;e++){let n=1-2*(e+.5)/62,i=Math.sqrt(1-n*n),o=e*2.399963,s=new tc(a,r);s.position.set(i*Math.cos(o),n,i*Math.sin(o)).multiplyScalar(111+33*Math.sin(4.1*e)),s.quaternion.setFromUnitVectors(new X(0,1,0),s.position.clone().normalize()),s.scale.set(6+e%4*6,18+26*(.5+.5*Math.sin(e)),10),s.renderOrder=1,t.add(s)}let o=[];for(let e=0;e<3;e++){let n=new tc(new cu(159+e*22,.64,6,144),new gs({color:e===1?0xc0abff:8641274,transparent:!0,opacity:.53,depthWrite:!1}));n.rotation.x=.7+.68*e,n.renderOrder=1,t.add(n),o.push(n)}return(e,i)=>{if(t.visible=i>.005,t.visible){t.scale.setScalar(.38+.62*i),t.rotation.set(.21*e,.24*e,.05*e),r.uniforms.time.value=e,n.scale.setScalar(.92+.09*Math.sin(e*1.85));for(let t=0;t<3;t++)o[t].rotation.y=e*.27+t}}}function o2(){let e=null,t=null,n=-1/0,r=!1,i=!1,a=null,o=null;function s(){e=t=a=o=null,r=i=!1,n=-1/0}return{sample:function(c,l){if(l-n>155&&s(),!c.length||c.some(e=>e.missing||e.pinched)){s();return}n=l;let u=e=>e.form?.curled&&e.form.amount<.3;if(c.length===2){if(e=o=null,r=!1,c.every(u))t??=l,l-t>=1200&&(i=!0),a=null;else if(i){if(a??=l,l-a>560){s();return}if(c.every(e=>e.form?.spread))return s(),`rebirth`}else t=null;return}if(t!==null||i){s();return}let d=c[0];if(d.id!==o&&(o=d.id,e=null,r=!1),!u(d))e=null,d.form?.amount>.55&&(r=!1);else if(e??=l,!r&&l-e>=800)return r=!0,`night`},reset:s,get armed(){return i},get dual(){return t!==null},get single(){return e!==null&&!r}}}var{PI:s2,sin:c2,cos:l2}=Math,u2=()=>new X,d2=(e,t,n)=>rr.smoothstep(e,t,n);function f2(e,t){let n=Array.from({length:240},u2),r=Array.from({length:240},u2),i=new Float64Array(240),a=new Float64Array(240),o=new Uint32Array(240),s=new is,c=new go(new Uint16Array(38718),1),l=(e,t)=>{let n=new go(new Float32Array(7200*t),t).setUsage(an);return s.setAttribute(e,n),n},u=l(`position`,3),d=l(`lean`,3),f=l(`uv`,2),p=l(`life`,3);s.setIndex(c.setUsage(an)),s.setDrawRange(0,0);let m=new vu({transparent:!0,side:2,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`
    attribute vec3 lean,life;
    uniform float time;
    varying vec4 coord;
    varying float fade;
    void main(){
      float s=uv.x,h=uv.y,l=life.z,t=time;
      float a=max(0.,time-life.x);
      float twist=sin(s*13.-.69*t+.82*l+1.4*sin(s*5.7+.46*t));
      float fold=sin(29.*s+.71*t+l+2.*twist);
      float flow=.60*twist+.24*fold+.16*sin(51.*s-.62*t);
      float loft=h*(1.+.2*twist+.13*fold+.12*l);
      vec3 side=cross(position,lean);
      float wave=flow*(.016+.036*h)+.021*l+.013*sin(t*1.2+s*8.+3.*h);
      vec3 dir=normalize(position+lean*(loft*.216-.032+.026*l+.019*flow)+side*wave);
      vec3 v=dir*(383.9+5.*(l+1.)+loft*64.+a*3.);
      coord=vec4(s,h,l,flow);
      fade=life.y*(1.-smoothstep(.14,3.1,a));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,fragmentShader:`
    uniform float time;
    varying vec4 coord;
    varying float fade;
    void main(){
      float s=coord.x,h=coord.y,l=coord.z,f=coord.w;
      float drift=2.4*f+.84*sin(s*16.+time*.77+h*2.)-.69*time+.82*l;
      float billow=.5+.5*sin(19.*s+drift+h*.75);
      float ray=.5+.5*sin(144.*s+drift*3.+sin(s*63.+time)*1.4+h*1.2);
      float silk=.5+.5*sin(323.*s+drift*5.+h*.72);
      float y=h+.052*f+.023*sin(24.*s+time);
      float edge=smoothstep(.0,.26,y)*smoothstep(.0,.17,h)*(1.-smoothstep(.24+.23*billow,1.,y));
      float light=(.28+.50*billow+.15*ray+.07*silk)*edge;
      vec3 ice=mix(vec3(.12,.99,.91),vec3(.31,.72,1.),smoothstep(.12,.43,y+.1*l));
      vec3 ink=mix(ice,vec3(.73,.52,1.),smoothstep(.32,.77,y+.13*f+.1*l));
      gl_FragColor=vec4(ink,fade*light*(.56-.23*abs(l)));
    }`});m.forceSinglePass=!0;let h=new tc(s,m);h.frustumCulled=!1,h.visible=!1,h.renderOrder=7,e.add(h);let g=u2(),_=u2(),v=u2(),y=u2(),b=!1,x=0,S=0,C=0,w=!1;function T(){C++}return{add:function(e,s){let c=e.distanceTo(n[S]),l=!x||o[S]!==C||s-i[S]>.29||c>.34;if(!l&&c<.006)return;l?(T(),b=!1,_.set(0,1,0)):b||=(v.subVectors(e,n[S]),y.crossVectors(n[S],v).normalize(),y.dot(t)<0&&y.negate(),_.copy(y),r[S].copy(_),!0);let u=l?1:Math.ceil(c/.016);g.copy(n[S]);let d=i[S],f=l?0:a[S];for(let t=1;t<=u;t++){let p=t/u;S=(S+1)%240;let m=n[S].lerpVectors(g,e,p).normalize();r[S].copy(_).addScaledVector(m,-_.dot(m)).normalize(),i[S]=d+(s-d)*p,a[S]=f+(l?0:c*p),o[S]=C,x=Math.min(240,x+1)}return w=!0,!l},update:function(e){for(;x&&e-i[(S-x+1+240)%240]>3.1;)x--,w=!0;if(h.visible=x>1,m.uniforms.time.value=e,!h.visible||!w)return;w=!1;let t=0,l=0,g=0,_=e=>(S-x+1+e+240)%240;for(let e=0;e<x;e++){let s=_(e),m=n[s],h=r[s];if(e===0||o[s]!==o[_(e-1)])for(l=g=e;g+1<x&&o[_(g+1)]===o[s];)g++;let v=d2(Math.min(a[s]-a[_(l)],a[_(g)]-a[s]),0,.097);for(let n=0;n<3;n++)for(let r=0;r<10;r++){let o=e*30+n*10+r;if(u.setXYZ(o,m.x,m.y,m.z),d.setXYZ(o,h.x,h.y,h.z),f.setXY(o,a[s],r/9),p.setXYZ(o,i[s],v,n-1),e>l&&r){let e=o-30;c.array[t++]=e-1,c.array[t++]=e,c.array[t++]=o,c.array[t++]=e-1,c.array[t++]=o,c.array[t++]=o-1}}}s.setDrawRange(0,t),c.needsUpdate=u.needsUpdate=d.needsUpdate=f.needsUpdate=p.needsUpdate=!0},end:T,clear(){x=0,h.visible=!1,T()},get count(){return x}}}function p2(e){let t=new ea,n=u2(),r=u2(),i=u2();e.add(t),t.visible=!1;let a=n2(58),o=n2(54),s=n2(54),c=new gs({color:0xb2ebff,transparent:!0,depthWrite:!1}),l=new bl(Array.from({length:45},u2)),u=new tc(new is,c);u.renderOrder=7,t.add(u,o,s,a);let d=0,f=0;function p(e,t){return t.copy(n).applyAxisAngle(r,f*e).multiplyScalar(385+(48+f*54)*c2(e*s2))}return{group:t,place:function(e,i,a){f=e.angleTo(i),r.crossVectors(e,i),r.lengthSq()<1e-8&&r.crossVectors(e,Math.abs(e.x)>.9?new X(0,1,0):new X(1,0,0)),r.normalize(),n.copy(e);for(let e=0;e<45;e++)p(e/44,l.points[e]);l.updateArcLengths(),u.geometry.dispose(),u.geometry=new lu(l,96,1.35,6,!1),p(0,o.position),p(1,s.position),d=a,t.visible=!0},update:function(e){if(!t.visible)return;let n=e-d;if(n>=26){t.visible=!1;return}let r=(1-d2(n,20,26))*d2(n,0,.28);c.opacity=r*.94;let l=n*.46%1;a.position.copy(p(l,i)),a.scale.setScalar(r),o.scale.setScalar(r*(.85+.52*(1-l)**6)),s.scale.setScalar(r*(.85+.52*l**6))},get born(){return d},get endpoints(){return[o.position,s.position]}}}function m2(e,t,n){let r=u2(),i=f2(e,r),a=n2(77),o=u2(),s=Array.from({length:5},()=>p2(e));e.add(a),a.visible=!1;let c=0,l=0,u=t.pulses.value;return{trail:i,links:s,clear:function(){for(let e of s)e.group.visible=!1;a.visible=!1,u.forEach(e=>e.w=-100),i.clear()},tap:function(e,t,r,i=!0){return u[l++%u.length].set(e.x,e.y,e.z,t),i?a.visible&&t<c&&e.angleTo(o)>.11?((s.find(e=>!e.group.visible)??s.reduce((e,t)=>e.born<t.born?e:t)).place(o,e,t),a.visible=!1,n.crystal?.(`link`,r),`link`):(o.copy(e),a.position.copy(e).multiplyScalar(386),c=t+8,a.visible=!0,n.crystal?.(`pulse`,r),`pulse`):(n.crystal?.(`pulse`,r),`pulse`)},update:function(e){i.update(e),e>=c&&(a.visible=!1),a.visible&&a.scale.setScalar(.9+.16*c2(e*4));for(let t of s)t.update(e)},localUp:r,get pending(){return a.visible},get count(){return s.filter(e=>e.group.visible).length}}}var h2=`
uniform sampler2D terrain;
uniform float t,fracture,collapse;
attribute vec3 shard,bary;
varying vec3 B;
varying vec3 P,N;
varying vec2 U;
void main(){
  U=vec2(uv.x+.25,uv.y);
  P=normalize(position);
  N=normalMatrix*P;
  vec3 relief=texture2D(terrain,U).rgb;
  float lift=dot(relief,vec3(2.7,4.8,4.1));
  B=bary;
  vec3 pt=position+(6.+.47*lift)*P;
  if(fracture>0. || collapse>0.){
    float seed=fract(sin(dot(shard,vec3(12.8,78.2,36.3)))*439.42);
    float k=smoothstep(seed*.13,1.,fracture);
    vec3 axis=normalize(shard.yzx+vec3(.4,-.26,.57));
    float angle=k*(seed-.5)*3.7;
    vec3 delta=pt-shard*373.;
    vec3 twist=delta*cos(angle)+cross(axis,delta)*sin(angle)+axis*dot(axis,delta)*(1.-cos(angle));
    vec3 center=shard*(373.+k*(64.+132.*seed)-collapse*37.);
    float a=k*(.39+.71*seed);
    center.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*center.xz;
    pt=center+twist*(1.-k*.34);
    N=normalMatrix*normalize(mix(P,normalize(shard+axis*.7),k));
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
}`,g2=`
uniform sampler2D terrain;
uniform float t,night,inside,clock,fracture,collapse;
varying vec3 B;
uniform vec4 pulses[3];
uniform mat3 normalMatrix;
varying vec3 P,N;
varying vec2 U;

float band(float x,float size){return exp2(-x*x/(size*size));}
vec3 lightbox(vec3 d){
  float a=dot(d,normalize(vec3(.28,.87,-.43)));
  float b=dot(d,normalize(vec3(.86,-.38,.34)));
  float c=dot(d,normalize(vec3(.47,.42,.78)));
  float q=.063+.17*smoothstep(-.52,.66,a)+.165*band(b+.41,.44);
  q+=.59*band(a-.38,.17)+.34*band(a-.32,.052)+.64*band(b-.73,.078);
  q+=.42*band(c+.42,.21)+.83*band(c+.47,.035)+.43*band(b+.84,.15);
  q*=1.-.735*band(c-.23,.13);
  q+=.29*band(c-.68,.023)+.19*band(a+.91,.045);
  q+=.22*band(a+.19,.22)+.25*band(a+.20,.022)+.31*band(c-.58,.058);
  q*=.79+.17*band(a,.53);
  return vec3(.96,.97,1.04)*q+vec3(.13,.09,.045)*band(b+.47,.16)+vec3(.01,.042,.1)*band(a+.58,.33);
}
vec3 film(float p){return .5+.5*cos(p+vec3(0.,2.1,4.2));}

float heightAt(vec2 uv){return dot(texture2D(terrain,uv).rgb,vec3(.22,.53,.25));}
vec3 ribbons(vec3 p){
  p.xy+=.13*sin(4.2*p.yx+vec2(.18,-.12)*t+2.*p.z);
  vec3 field=vec3(0.);
  for(int i=0;i<4;i++){
    float f=float(i),k=f*2.13;
    float x=p.x*cos(k)+p.z*sin(k);
    float y=p.y+.25*sin(x*3.9+.36*t+k)+.12*sin(p.z*6.2+x*3.-.28*t+k);
    float d=y-.39*cos(k+.15*t)+.075*sin(x*9.2+k+t*.23);
    float a=band(d,.10),l=band(d,.013),w=.5+.5*sin(72.*d+7.*sin(1.6+x*3.+k)+t*.48);
    float strands=pow(w,10.)*a;
    vec3 ink=mix(vec3(.07,.42,.94),vec3(.45,.30,.94),.5+.5*sin(k+x*3.));
    field+=ink*(.21*a+.09*l+.18*strands+.062*band(d,.27))*(.59+.42*sin(k+4.*x+t*.28));
  }
  return field;
}
void main(){
  vec3 p=normalize(P),n=normalize(N);
  float f=clamp(1.-abs(n.z),0.,1.);
  vec3 h=texture2D(terrain,U).rgb;
  float land=smoothstep(.20,.59,h.r);
  vec2 e=vec2(1./3072.,1./1536.);
  float dx=heightAt(U+vec2(e.x,0.))-heightAt(U-vec2(e.x,0.));
  float dy=heightAt(U+vec2(0.,e.y))-heightAt(U-vec2(0.,e.y));
  vec3 u=normalize(normalMatrix*vec3(p.z,0.,-p.x)+.000001);
  vec3 v=normalize(cross(n,u));
  vec3 q=p*5.35;
  q+=.61*sin(q.zxy*1.79+.36*sin(q.yzx*2.1)+t*.093);
  vec3 waves=sin(q.yzx*2.37+1.4*sin(q.zxy*1.61+t*.125)+t*.1)
      +.46*sin(q.zxy*5.3+q.yzx*1.83-t*.104)+.13*cos(q*11.3+q.zxy*4.2);
  vec3 m=normalize(n + normalMatrix*waves*.38-3.95*(u*dx+v*dy));
  vec3 r=reflect(vec3(0.,0.,-1.),m);
  r.xy+=.09*sin(t*.36+vec2(.4,1.9));
  float shore=band(h.g-.52,.25);
  vec3 silver=lightbox(r);
  silver+=vec3(.13,.13,.15)*shore+vec3(.22,.27,.35)*pow(1.-abs(m.z),3.);
  silver+=.12*film(18.*r.y+6.*r.z)*band(r.x+.68,.1);
  vec3 base=vec3(.009,.038,.089)+vec3(.024,.074,.135)*(.5+.5*sin(7.*q.y+sin(q.z*5.)));
  // Material frame aligned to the Pacific. Only the incident light and
  // the refracted view direction depend on the camera.
  vec3 basin=vec3(-.653*p.x-.757*p.z,p.y,.757*p.x-.653*p.z);
  basin.yz=mat2(.982,.189,-.189,.982)*basin.yz;
  vec3 grain=waves+.31*sin(q*6.4+waves.zxy*1.8);
  vec3 glassN=normalize(n+normalMatrix*grain*(.038+.053*f));
  vec3 ray=refract(vec3(0.,0.,-1.),glassN,.724);
  vec3 offset=transpose(normalMatrix)*ray;
  vec3 depth=p+.072*normalize(offset)+grain*.008;
  vec3 water=base+ribbons(depth+.058*basin);
  vec3 focus=basin-vec3(.24,.08,.968);
  water+=vec3(.06,.17,.31)*band(length(focus),.16);
  water+=vec3(.38,.57,.84)*band(length(focus),.024);
  for(int i=0;i<3;i++){
    float k=float(i),x=focus.x;
    float d=focus.y-x*(.24+.29*k)+sin(x*6.+.6*k+t*.29)*x*.28;
    d+=x*.12*sin(q.z*3.+k*3.+t*.26);
    float w=.014+abs(x)*.08;
    float threads=.5+.5*cos(227.*d+5.*sin(8.*x+k+t*.25));
    water+=mix(vec3(.15,.38,.68),vec3(.41,.25,.71),k*.46)*
        (band(d,w)*(.4+.45*threads)+.19*band(d,w*2.5))*band(x,.49)*band(focus.z,.52);
  }
  water+=.56*ribbons(1.4*depth.zxy-.55*basin.yzx);
  water*=.8+.21*band(q.x-q.y*.71,1.5);
  water+=vec3(.04,.24,.54)*pow(f,1.6)+vec3(.06,.11,.17)*h.b;
  water*=1.-.47*band(h.g-.33,.19);
  vec3 col=mix(water,silver,land);
  col+=shore*vec3(.24,.26,.31)*smoothstep(.19,.42,h.r);

  if(night>.001){
    vec2 grid=U*vec2(330.,165.);
    float seed=fract(sin(dot(floor(grid),vec2(127.1,311.7)))*43758.545);
    float dotLight=band(length(fract(grid)-.5),.114)*smoothstep(.72,.98,seed);
    vec3 city=vec3(.37,.71,1.)*dotLight*land*(.67+.33*sin(t+seed*12.));
    vec3 nocturne=mix(water*vec3(.53,.42,.92)+vec3(.013,.002,.041),silver*vec3(.21,.27,.41),land);
    nocturne+=vec3(.18,.51,.97)*shore*(.52+.28*sin(4.*q.x+q.y+t*.56));
    col=mix(col,nocturne+city,night);
  }
  for(int i=0;i<3;i++){
    float age=clock-pulses[i].w;
    if(age>=0.&&age<2.2){
      float radius=age*.96;
      float d=length(p-pulses[i].xyz)-radius;
      float wave=(band(d,.013)+.40*band(d,.072)+.24*band(d+.073,.009))*(1.-smoothstep(.1,2.2,age));
      col+=wave*mix(vec3(.2,.76,1.),vec3(.84,.9,1.),land);
    }
  }
  float edge=1.-smoothstep(.0,.046,min(B.x,min(B.y,B.z)));
  col+=vec3(.43,.78,1.)*(edge*.78*fracture+.24*collapse);
  col+=fracture*vec3(.08,.12,.19);
  // The clear coat lives on the relief itself. Surface grain and thin-film
  // thickness turn with the map, studio highlights follow the reflection ray.
  vec3 reflected=reflect(vec3(0.,0.,-1.),glassN);
  float fres=1.-abs(glassN.z);
  float seam=dot(grain,vec3(.56,-.26,.34));
  float crest=band(fres-.78-.11*seam,.064)+.58*band(fres-.59+.09*seam,.036);
  float fibre=.5+.5*sin(14.*q.z+3.*q.x+4.*seam);
  vec3 coat=lightbox(reflected)*vec3(.73,.88,1.15);
  coat+=vec3(.02,.09,.18)+film(22.*seam+fres*41.+q.y*3.)*.34*crest;
  float rim=pow(f,2.45)*(.43+.23*fibre)+crest*(.18+.26*fibre);
  float shine=.052*band(reflected.y-.67,.13)+.24*band(reflected.y-.56,.064)*band(reflected.x+.6,.32);
  // Roll off overlapping softbox highlights without bleaching coast detail.
  vec3 excess=max(col-.68,vec3(0.));
  col=min(col,vec3(.68))+excess/(1.+excess*2.75);
  float frost=band(fres-.84-.096*seam,.036)*(.23+.77*fibre);
  coat+=vec3(.1,.38,.78)*frost+film(14.*seam+q.x*3.)*.27*crest;
  col=mix(col,vec3(.11,.3,.63),.36*pow(f,3.)*land);
  col+=coat*(.017+shine*.58+rim)*(1.-.61*land)*(1.-.85*fracture)*(1.-.74*inside);
  float alpha=(.97-.18*f)*(1.-inside*(.96-.51*pow(f,.55)));
  gl_FragColor=vec4(col,alpha);
}`;function _2(e){let t=typeof document<`u`?new xd().load(`/morph-interactive-art/gaia-relief.png`):new br;t.wrapS=C,t.anisotropy=4;let n={fracture:{value:0},collapse:{value:0},clock:{value:0},pulses:{value:Array.from({length:3},()=>new xr(0,0,0,-100))},terrain:{value:t},t:{value:0},night:{value:0},inside:{value:0}},r=new tc(i2(),new vu({vertexShader:h2,fragmentShader:g2,uniforms:n,transparent:!0,depthWrite:!0}));return r.renderOrder=2,r.frustumCulled=!1,e.add(r),{skin:r,uniforms:n}}var{sin:v2,cos:y2,exp:b2,PI:x2,min:S2,max:C2,abs:w2}=Math,T2=rr.clamp;function E2(e,t){let n=new tc(new su(1,112,54),new vu({uniforms:t,transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`
      uniform float uTime;
      varying vec3 p,n;
      void main(){
        p=position;
        float a=atan(p.z,p.x);
        float r=1.+(1.-p.y*p.y)*(.021*sin(9.*a+6.*p.y-uTime*2.)+.017*cos(p.y*21.+a*5.+uTime));
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p*r,1.);
      }`,fragmentShader:`
      uniform float opacity;
      varying vec3 p,n;
      uniform float uTime;
      void main(){
        float a=atan(p.z,p.x);
        float f=1.-abs(normalize(n).z);
        float wave=sin(18.*a-6.*p.y+uTime)+.65*sin(a*37.+p.y*14.-uTime*1.7);
        float g=p.y+.09*wave+.28*cos(a*3.+uTime);
        float caustic=exp(-g*g*50.)*(.3+.7*pow(.5+.5*sin(49.*a+wave),3.));
        vec3 color=mix(vec3(.37,.84,1.),vec3(.75,.48,1.),.5+.5*sin(5.*a+g));
        gl_FragColor=vec4(color,(pow(f,2.)*.22+caustic*.44+.018)*(.66+.32*sin(13.*a+wave))*opacity);
      }`}));n.material.uniforms={...t,opacity:{value:0}},n.material.forceSinglePass=!0,n.visible=!1,n.renderOrder=7,e.add(n);let r=new is,i=new Float32Array(252);r.setAttribute(`position`,new go(i,3).setUsage(an));let a=new nl(r,new vu({transparent:!0,depthWrite:!1,blending:2,uniforms:{gain:{value:0}},vertexShader:`void main(){
      gl_PointSize=clamp(6.+position.z*.13,3.,16.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`uniform float gain;
      void main(){
        vec2 d=gl_PointCoord-.5;
        gl_FragColor=vec4(.54,1.,.91,gain*(exp(-dot(d,d)*61.)+.25*exp(-dot(d,d)*16.)));
      }`}));return a.visible=!1,a.frustumCulled=!1,a.renderOrder=8,e.add(a),(e,t,o,s,c,l)=>{let u=s>=0,d=u?Math.min(s/3.2,1):c;if(n.visible=d>=0&&d<1,n.visible){let e=(u?780:320)*(1-(1-d)**2)+18;n.position.copy(o),n.scale.set(e,e*.74,e*.81),n.rotation.set(.28,d*1.4,.26),n.material.uniforms.opacity.value=Math.sin(Math.PI*Math.sqrt(d))*(u?.91:.52)}let f=a.material.uniforms.gain;if(f.value+=(+!!l-f.value)*(1-Math.exp(-t*9)),a.visible=f.value>.01,a.visible){l&&a.position.set(l.x,l.y,54);for(let t=0;t<84;t++){let n=t*2.39996+e*(1.1+t%7*.27),r=(5+t%17*1.8)*(1+.22*Math.sin(e*2+t))*(2-f.value);i[3*t]=Math.cos(n)*r,i[3*t+1]=Math.sin(n)*r*.71+Math.cos(t+e)*6,i[3*t+2]=Math.sin(n+t)*27}r.attributes.position.needsUpdate=!0}}}var{sin:e4,cos:t4,PI:n4}=Math,r4=320,i4=72,a4=321,o4=.88992,s4=.788,c4=rr.smoothstep,l4=`
uniform float inner;
varying vec3 P,N;
varying vec2 q,screenUnit;
varying float wall;
void main(){
  q=uv;
  float angle=q.x*6.2831853;
  float tissue=1.-smoothstep(.64,1.,q.y);
  wall=.86+tissue*(7.46+2.4*sin(angle*5.+q.y*6.)*q.y);
  vec3 p=position-normal*(inner*wall);
  p.y-=inner*tissue*2.2;
  P=p;
  N=normalMatrix*normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  screenUnit=.5*vec2(projectionMatrix[0][0],projectionMatrix[1][1])
      *length(modelMatrix[0].xyz)/gl_Position.w;
}`,u4=`
uniform float uTime,uBeat,uWave,uNight,uGrow,uTide,uTideR,charge,inner,breath;
#ifdef WINDOW
uniform sampler2D transmitted;
uniform vec2 inverseSize;
#endif
varying vec3 P,N;
varying vec2 q,screenUnit;
varying float wall;
float band(float d,float w){return exp2(-d*d/(w*w));}
float saturate1(float x){return clamp(x,0.,1.);}
float capillary(float x,float radius){
  float span=max(.0001,fwidth(x));
  return (1.-smoothstep(max(0.,radius-span*.52),radius+span*.52,abs(x)))
    *min(1.,radius*2./span);
}
// Branches emerge at different heights on each canal. Their tips taper and
// terminate in the veil, rather than repeating full-length radial stripes.
float canals(float a,float h,float ripple,float t){
  float sway=sin(3.*a+4.2*h)+.56*sin(7.*a-3.5*h);
  float path=56.*a/6.2831853+.49*sway+.12*sin(14.*a+5.4*h+sway)
    +.032*ripple+.039*sin(21.*a-18.*h+1.4*sway);
  float id=floor(path+.5),d=path-id;
  float k=mod(id,56.);
  float seed=fract(sin(k*49.825)*251.97);
  float fork=.17+.49*seed;
  float branch=smoothstep(fork,fork+.28,h);
  float hand=seed>.48?1.:-1.;
  float b=d-hand*branch*(.31+.064*sin(h*25.+k)+.019*sin(66.*h+k));
  float tip=1.-smoothstep(fork+.19,fork+.5,h);
  float mainVein=capillary(d,.011+.013*seed)*(.76+.24*sin(h*9.+k));
  float small=capillary(b,.014-.007*branch)*sqrt(branch)*tip;
  float fork2=smoothstep(.36,.87,branch);
  float fine=capillary(b+hand*.17*fork2,.008)*fork2*tip;
  float run=band(h-fract(t*.152+.152*seed+.047*breath)*1.35+.15,.078);
  float lit=.34+.35*seed+.33*run+.11*breath+.22*uBeat;
  float root=capillary(d+.023*ripple,.012+.07*smoothstep(.65,.86,h));
  return (mainVein+small+.66*fine+.51*root*band(h-.84-.044*seed,.081))
    *lit*smoothstep(.028,.29,h)*(1.-.69*smoothstep(.87,.97,h));
}
void main(){
  float h=q.y,a=q.x*6.2831853,t=uTime;
  vec3 n=normalize(N);
  if(n.z<0.)n=-n;
  float depth=smoothstep(-186.,171.,P.z);
  float roll=sin(11.*a+4.*h+.36*t)+.51*sin(17.*a-6.*h-.27*t);
  float ridge=sin(43.*a+4.*h+roll*1.73)+.44*sin(84.*a-11.*h+roll*2.74);
  float lip=smoothstep(.68,.972,h);
  float front=.52+.48*depth;
  vec3 blue=vec3(.28,.63,1.),violet=vec3(.65,.44,1.);
  vec3 shade=mix(violet,blue,smoothstep(.34,.96,h));
  vec3 micro=vec3(.021*ridge,.017*roll,.017*sin(27.*a+15.*h))*h;
  vec3 m=normalize(n+micro*(.69+1.52*lip));
  float grazing=1.-saturate1(m.z);
  float fresnel=.016+.984*pow(grazing,3.85);
  vec3 r=reflect(vec3(0.,0.,-1.),m);
  float facet=.5+.5*sin(a*7.+h*8.+.86*roll+t*.32);
  float flake=(.5+.5*sin(128.*a+8.*ridge+31.*h+2.*sin(h*94.+a*17.)))*smoothstep(.08,.25,h);
  float key=dot(m,normalize(vec3(-.58,.77,.28)));
  float skylight=band(key-.996,.0024)+.34*band(key-.977,.005);
  float left=band(a-2.86,.54);
  float skim=band(m.z-.19-.032*ridge,.062);
  float glint=band(r.y-.45+.076*ridge,.044)*band(r.x+.55,.51);
  float pool=band(P.x+48.,43.)*band(P.y-119.,34.);
  vec3 film=.5+.5*cos(vec3(.7,2.45,4.6)+13.*m.x+17.*m.y+.91*ridge+wall*1.2);
  vec3 pearl=mix(vec3(.59,.76,1.),vec3(1.,.88,.78),.21+.41*facet)+.255*(film-.5);
  // Caustics gather just inside the rolled rim. The warm pinpoints occupy
  // a much smaller area than the diffuse ice-blue band.
  float seam=band(h-.963+.006*ridge+.009*roll,.012);
  float curl=band(h-.913-.018*roll,.042);
  float rim=band(h-.869+.025*roll,.089);
  float lens=band(sin(56.*a+1.5*ridge+h*14.),.17);
  float droplets=pow(flake,6.)*band(h-.913+.017*ridge,.032);
  float seedLight=sin(a*115.+ridge*2.6+roll);
  float drop=band(h-.869-.037*roll,.013)*band(seedLight-.92,.099);
  float fire=pow(.5+.5*sin(a*97.+roll*4.1+h*21.+1.4*ridge),9.);
  float sparks=fire*band(h-.962-.009*ridge,.024)+.69*droplets;
  float caustic=band(m.z-.39+.05*ridge,.069)*(1.+.64*facet);
  float tissue=canals(a,h,ridge,t);
  float pulse=band(h-uWave,.115)*uBeat;
  float tide=band(length(P.xz/vec2(.824,.788))/246.-uTideR,.17)*uTide;
  float striae=pow(.5+.5*cos(63.*a+ridge+2.*h),3.);
  vec3 light=shade*(.021+.033*grazing+.021*facet+.015*striae);
  light+=shade*(tissue+.18*pulse+.046*charge+.25*tide);
  light+=mix(violet,blue,.63+.31*roll)*(.039+.14*striae+.15*facet)*rim;
  light+=blue*(.13*curl+.26*rim*lens+.19*lip*glint+.18*drop);
  light+=pearl*(seam*(.21+.39*facet)+curl*(.078+.29*caustic)+.29*lip*skim);
  light+=vec3(1.,.714,.47)*(1.1*sparks+.31*seam*caustic+.15*seam+.48*drop);
  // Tiny refractive inclusions sit in the folded tissue. They do not
  // move independently of the rim or require a second particle pass.
  float motePhase=81.*a+2.1*sin(16.*a);
  float firefly=band(sin(motePhase),.205)*band(h-.92-.037*sin(a*31.)-.015*ridge,.011);
  float gold=.45+.55*facet;
  light+=vec3(1.,.648,.36)*gold*(1.26*firefly+.16*seam+.091*curl);
  // Broad skylight and broken highlights on the convex shoulder.
  light+=pearl*(.17+.46*left+.26*pool)*fresnel;
  float broken=.22+.73*pow(.5+.5*sin(P.z*.41+P.x*.14+.83*ridge),3.);
  light+=vec3(.4,.61,1.)*pool*(.23+.74*skim+.61*fresnel+.8*glint)*broken;
  light+=vec3(.84,.85,1.)*pool*band(m.z-.28-.036*ridge,.027)*broken;
  light+=vec3(.29,.45,1.)*lip*rim*(.115+.27*lens)*depth;
  light+=pearl*(skylight+.38*glint+.29*skim*left)*(.33+.65*facet);
  float internalGlow=band(P.x-9.,36.)*band(P.y-62.,37.);
  light+=vec3(.6,.33,1.)*internalGlow*.143;
  light+=vec3(.93,.91,1.)*(.13*fire+.34*flake*flake)*skim;
  light*=front*mix(vec3(1.),vec3(.65,.71,1.13),uNight);
  light+=front*shade*(.042*uGrow+.074*uNight+.064*charge)*(.28+lip);
  vec3 excess=max(light-.52,vec3(0.));
  light=min(light,.52)+excess/(1.+excess*2.17);
#ifdef WINDOW
  vec3 ray=refract(vec3(0.,0.,-1.),m,.88);
  vec2 screen=gl_FragCoord.xy*inverseSize;
  vec2 delta=ray.xy*screenUnit*(wall+4.*lip)*(1.28+1.56*grazing);
  vec3 behind=texture2D(transmitted,screen+delta).rgb;
  float dispersion=.044+.052*lip;
  behind.r=texture2D(transmitted,screen+delta*(1.+dispersion)).r;
  behind.b=texture2D(transmitted,screen+delta*(1.-dispersion)).b;
  float path=wall/(6.+13.*abs(ray.z));
  vec3 passing=behind*exp(-vec3(.21,.155,.072)*path)*(1.-.5*fresnel-.18*lip);
  float cover=smoothstep(.29,.98,max(behind.r,max(behind.g,behind.b)));
  float weight=mix(.51+.36*grazing,.92,cover);
  gl_FragColor=vec4(passing*weight*(1.-.10*cover)+light*(1.-.49*cover),weight);
#else
  // Inside the bell, let the eye see through to the same fold on the far
  // side. Scattering is strongest close to the tissue, away from the edge.
  float strength=mix(.72,.315,inner);
  vec3 internal=blue*(.048+.083*striae+.046*facet)*smoothstep(.49,.84,h);
  float opacity=(.12+.21*lip+.23*grazing)*strength;
  gl_FragColor=vec4((light+internal)*strength,opacity);
#endif
}`;function d4(e,t){let n=new is,r=a4*73,i=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),s=[],c=[],l=[];for(let e=0;e<=i4;e++){let t=e/i4,n=c4(t,.53,.99),r=2e-4+1.61*t,i=c4(t,.84,1),a=i*2.38,l=246*e4(r)+2.45*e4(a)-6.25*i*i,u=c4(t,.48,1),d=142-113.5*(1-t4(1.674*t))-11*u+8.5*i*i,f=Math.max(0,(t-.815)/.185),p=14*f*f-3.4*c4(t,.59,.856);c.push({u:t,lip:n,r:l,y:d,hem:i,inset:p,w:c4(t,.17,.93)});for(let n=0;n<=r4;n++){let r=e*a4+n;o[2*r]=n/r4,o[2*r+1]=t,e&&n&&s.push(r-a4-1,r-a4,r,r-a4-1,r,r-1)}}for(let e=0;e<=r4;e++){let t=e*2*n4/r4;l.push({a:t,c:t4(t),s:e4(t),lobe:.015*e4(3*t+.8)+.016*t4(5*t-.5),phase:13*t+.48*e4(4*t+.9)+.39*e4(7*t),small:29*t+.68*e4(9*t-.46)})}n.setAttribute(`position`,new go(i,3).setUsage(an)),n.setAttribute(`normal`,new go(a,3).setUsage(an)),n.setAttribute(`uv`,new go(o,2)),n.setIndex(s);let u=new Y,d={value:new Y},f={value:null},p={value:0};function m(e){let t=e.getRenderTarget();t?u.set(t.width,t.height):e.getDrawingBufferSize(u);let n=f.value;if(!n||n.image.width!==u.x||n.image.height!==u.y){n?.dispose();let e=new il(u.x,u.y);e.minFilter=e.magFilter=k,f.value=e,d.value.set(1/u.x,1/u.y)}e.copyFramebufferToTexture(f.value)}let h=[1,2,0].map((r,i)=>{let a=i===2,o=new vu({defines:a?{WINDOW:1}:{},uniforms:{...t,inner:{value:+(i===1)},breath:p,...a?{transmitted:f,inverseSize:d}:{}},vertexShader:l4,fragmentShader:u4,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:1,side:r});o.forceSinglePass=!0;let s=new tc(n,o);return s.renderOrder=[-.5,3,4][i],s.frustumCulled=!1,a&&(s.onBeforeRender=m,o.addEventListener(`dispose`,()=>{f.value?.dispose(),f.value=null})),e.add(s),o}),g=new yf,_=new Er,v=[],y=new tc(n,h[1]);return n.boundingSphere=new Co(new X,320),{shape:function(t,r=0){p.value=c4(e.scale.y,1.098,1.222);let o=7.5*p.value+11*c4(e.scale.y,1.225,1.34);for(let e=0;e<=r4;e++){let{a:n,c:a,s,lobe:u,phase:d,small:f}=l[e],p=d+.89*e4(t*.81+3*n),m=e4(p),h=t4(f+t*.71),g=e4(3*n+.8*t)+.55*e4(7*n-.73*t),_=t4(p+.27*h),v=t4(43*n+.6*t+.8*m),y=a*a,b=.93-.43*y,x=m*(6.35+2.53*e4(5*n+t*.73))+.94*h*b+2.55*g,S=e4(2*n+t*.52)+.73*t4(3*n-1.2),C=-2.9*s-9.2*Math.max(0,s)-1.97*t4(2*n)+1.27*e4(6*n-t*.7)-3.4;for(let l=0;l<=i4;l++){let d=(l*a4+e)*3,{u:w,r:T,y:E,lip:D,w:O,hem:k,inset:A}=c[l],j=e4(p+2.65*w)+.37*e4(f-3*w+.56*t),M=D*D,N=_*k,P=T*(1+O*u)+O*(j*1.62+g*2.4)+M*(2.9*m+b*(1.88*h+1.07*v))+N*4,F=2.95*M*_+k*(1.5*h*b+2.17*g);i[d]=a*(P*o4-y*A)-s*F+6+19*(1-T/246)+2.6*w*D*g,i[d+1]=E-o*(1-.62*D)+.8*r*O+D*(x+C-8*y)+N*1.91+O*(1.47*j+1.3*g)+w*(1-w)*15*S+w*(1.38*e4(7*n+5*w+.37*t)+.86*e4(13*n+9*w-.46*t))+M*(2.33*t4(p+w*12)+.88*v*b+.45*j)+k*1.25*h*b,i[d+2]=s*P*s4+a*F+M*(3.7*_+1.68*h)}}for(let e=0;e<=i4;e++)for(let t=0;t<=r4;t++){let n=(e*a4+t)*3,r=t===0?n+957:n-3,o=t===r4?n-957:n+3,s=e?n-a4*3:n,c=e===i4?n:n+a4*3,l=i[o]-i[r],u=i[o+1]-i[r+1],d=i[o+2]-i[r+2],f=i[c]-i[s],p=i[c+1]-i[s+1],m=i[c+2]-i[s+2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f,v=1/Math.sqrt(h*h+g*g+_*_+1e-14);a[n]=h*v,a[n+1]=g*v,a[n+2]=_*v}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,e.updateMatrix()},attach:function(t,n){return n.fromArray(i,3*(i4*a4+t)).applyMatrix4(e.matrix)},contains:function(t,n){return _.copy(e.matrix).invert(),g.ray.origin.set(t,n,500).applyMatrix4(_),g.ray.direction.set(0,0,-1).transformDirection(_),v.length=0,y.raycast(g,v),v.length>0},slices:r4}}function f4(e,t,n){let r=new Float32Array(t);for(let e=0;e<t;e++)r[e]=1.1+n()**3*5.4;return e.setAttribute(`diameter`,new go(r,1)),new nl(e,new vu({uniforms:{strength:{value:1}},transparent:!0,depthWrite:!1,blending:2,premultipliedAlpha:!0,vertexShader:`
    attribute float diameter;
    varying float intensity;
    void main(){
      float focus=abs(position.z-18.)/139.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=diameter*(1.7+focus*focus*2.8);
      intensity=(.52+diameter*.083)*(1.-focus*.86);
    }`,fragmentShader:`
    uniform float strength;
    varying float intensity;
    void main(){
      vec2 p=gl_PointCoord-.5;
      gl_FragColor=vec4(.5,.72,1.,1.)*(strength*intensity*exp(-18.*dot(p,p)));
    }`}))}function p4(e,t,n){let r=[],i=[],a=[];function o(e,t,s,c,l,u){let d=e.clone(),f=t.clone(),p=new X;for(let e=0,t=0;e<=10;e++){let m=r.length/3,h=e/10;e&&(f.x+=(n()-.5)*.68,f.z+=(n()-.5)*.57,f.y+=(n()-.44)*.38,f.normalize(),d.addScaledVector(f,s*.1),a.push(t,t+1,m,m,t+1,m+1)),t=m;let g=c*(1-.68*h);p.set(-f.y,f.x,0).normalize();for(let e of[-1,1])r.push(d.x+p.x*e*g,d.y+p.y*e*g,d.z),i.push(e,u);if(l>0&&(e===4||e===8)){let t=(e===4?-1:1)*(.37+n()*.64);o(d,f.clone().applyAxisAngle(new X(0,0,1),t),s*.61,c*.69,l-1,u+t)}}}for(let e=0;e<34;e++){let t=(n()-.5)*2.31,r=new X(Math.sin(t),Math.cos(t),n()*1.7-.74).normalize();o(new X(9+(n()-.5)*23,38+n()*17,(n()-.48)*51),r,44+n()*34,.67+n()*.78,3,e)}let s=new is;s.setAttribute(`position`,new yo(r,3)),s.setAttribute(`uv`,new yo(i,2)),s.setIndex(a);let c=new tc(s,new vu({uniforms:t,transparent:!0,depthWrite:!1,blending:2,side:2,premultipliedAlpha:!0,vertexShader:`
      uniform float uTime;
      varying vec3 v;
      void main(){
        vec3 p=position;
        p.x=1.16*p.x+2.6*sin(uTime*.78+p.y*.068+p.z*.05)+1.1*sin(p.z*.14+p.y*.26-uTime*.42);
        p.z+=3.*sin(p.x*.058-uTime*.7);
        v=vec3(uv,p.y+.09*p.z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform float uTime,uBeat,uGrow,charge;
      varying vec3 v;
      void main(){
        float wave=pow(.5+.5*sin(v.z*.103+.21*v.y-2.27*uTime),4.);
        float a=pow(max(0.,1.-abs(v.x)),1.15)*(.37+.54*wave+.2*uBeat+.1*charge+.05*uGrow);
        a*=smoothstep(42.,67.,v.z)*(1.-smoothstep(101.,134.,v.z));
        gl_FragColor=vec4(.74,.50,1.,1.)*a;
      }`}));c.material.forceSinglePass=!0,c.renderOrder=2,e.add(c);let l=new tc(new su(1,112,48),new vu({uniforms:t,transparent:!0,depthWrite:!1,side:2,premultipliedAlpha:!0,vertexShader:`
      varying vec3 local;
      varying float thickness;
      uniform float uTime,uBeat;
      void main(){
        vec3 p=position;
        float a=atan(p.z,p.x+.00001);
        float s=sin(5.*a+1.6*p.y+.62*sin(p.y*5.+uTime*.53));
        float fold=cos(11.*a+2.4*p.y-.54*uTime);
        float lobe=.85+.112*s+.043*fold+.045*sin(uTime*1.18)+.08*uBeat;
        local=p;
        thickness=lobe;
        p.xz*=lobe*(.81+.12*p.y);
        p.y+=.055*fold*(1.-abs(p.y));
        p.x+=.09*p.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform float uTime,uBeat,uGrow,uNight,charge;
      varying vec3 local;
      varying float thickness;
      void main(){
        float f=abs(local.z);
        float caul=exp2(-pow(6.*abs(f-.3),2.));
        float pulse=.52+.48*cos(5.*local.y-uTime*1.33+thickness);
        float core=exp2(-6.*local.x*local.x-3.8*(local.y+.08)*(local.y+.08));
        float scatter=(.54*f*f+.04*caul+.55*pow(f,6.)+.28*core)*smoothstep(-.98,-.27,local.y);
        float light=scatter*(.49+.135*pulse+.13*uBeat+.07*uGrow+.1*uNight+.16*charge);
        light*=.67+.33*thickness;
        vec3 tissue=mix(vec3(.56,.36,1.),vec3(.83,.67,1.),.53*pulse+.28*core);
        gl_FragColor=vec4(tissue*light*.88,.12*f);
      }`}));l.material.forceSinglePass=!0,l.position.set(12,78,6),l.scale.set(83,62,61),l.renderOrder=1.5,e.add(l);let u=new tc(new ou(1,1,144,60),new vu({uniforms:t,transparent:!0,depthWrite:!1,side:2,premultipliedAlpha:!0,vertexShader:`
      uniform float uTime;
      varying vec3 eye;
      varying vec2 param;
      void main(){
        float u=uv.y,angle=uv.x*6.2831853,t=uTime*.84-u*6.1;
        float ribs=sin(9.*angle+.57*sin(t)+.63*sin(2.*angle+t));
        float seam=sin(17.*angle+u*5.3+1.3*ribs);
        float r=(12.+25.*u*u+1.55*cos(t))*(1.+.23*ribs+.086*seam);
        float a=angle+.155*sin(t*.89)+.14*sin(t+3.*angle);
        vec3 p=vec3(cos(a)*r+13.-11.*u+4.1*sin(t)+5.*sin(7.*u+.32*uTime)*sin(3.14159*u),
                    83.-125.*u+6.*ribs*u,
                    sin(a)*r+26.+u*15.);
        param=vec2(angle,u);
        vec4 v=modelViewMatrix*vec4(p,1.);
        eye=v.xyz;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      uniform float uTime,uBeat,charge,uNight;
      varying vec2 param;
      varying vec3 eye;
      void main(){
        float a=param.x,u=param.y;
        float t=uTime*.87-u*7.2;
        float grazing=1.-abs(normalize(cross(dFdx(eye),dFdy(eye))).z);
        float thread=sin(a*13.+1.51*sin(5.*a+t)+.39*sin(19.*u+a*4.-uTime));
        float path=pow(.5+.5*thread,8.);
        float caul=pow(.5+.5*cos(t+2.*a),3.);
        float f=smoothstep(0.,.25,u)*(1.-smoothstep(.41,1.,u));
        float light=(.104+.29*path+.142*grazing*grazing+.084*caul)*f;
        vec3 tint=mix(vec3(.54,.38,1.),vec3(.83,.69,1.),path*.57+.31*caul);
        gl_FragColor=vec4(tint*light*(.89+.15*uBeat+.07*charge+.24*uNight),.09*f);
      }`}));return u.material.forceSinglePass=!0,u.renderOrder=2.1,e.add(u),l.position}var{sin:m4,cos:h4,exp:g4,PI:_4}=Math,v4={flowDir:[1,-.22],omega:1.6,amp:22,armStrength:1,fineStrength:.8,ownMotion:.35,delay:.9,tipGain:2.5,undulate:10,undulateCycles:1.5,taper:.25,maxX:.92,softZone:90,reach:.75,fadeTail:.3,baseX:30,baseY:-8,rootColor:[.72,.55,1],tipColor:[.4,.7,1]},y4=e=>Number(e).toFixed(4),b4=e=>`vec3(${e.map(y4).join(`,`)})`,x4=Math.hypot(...v4.flowDir),S4=v4.flowDir[0]/x4,C4=v4.flowDir[1]/x4;function w4(e,t){let n=v4.omega*(t-v4.delay*e);return(m4(n)+.35*m4(1.7*n+1.3))*v4.amp*e*(1+(v4.tipGain-1)*e)}function T4(){return[new Y,new Y,new Y,new Y]}function E4(e,t,n,r,i,a,o){let s=r-t.x,c=i-t.y,l=Math.hypot(s,c),u=Math.atan2(c,s),d=u>=Math.atan2(n.y,n.x)?1:-1,f=u+d*Math.max(.025,d*(Math.atan2(o,a)-u)),p=h4(f),m=m4(f),h=n.x*m-n.y*p,g=(s*m-c*p)/h,_=(n.x*c-n.y*s)/h,v=Math.min(.88*g,.46*l),y=Math.min(.88*_,.38*l);e[0].set(t.x,t.y),e[1].set(v*n.x,v*n.y),e[2].set(y*p,y*m),e[3].set(r,i)}var e3=v4.baseX,t3=v4.baseY;function n3(e,t,n,r,i){let a=2*Math.sqrt(i)*.6,o=Math.max(-150,Math.min(150,e3-n*.55)),s=Math.max(-150,Math.min(150,t3-r*.55)),c=Math.min(t,.033);e.svx+=((o-e.sx)*i-e.svx*a)*c,e.svy+=((s-e.sy)*i-e.svy*a)*c,e.sx+=e.svx*c,e.sy+=e.svy*c}var r3=`
uniform float uTime,phase,width,rootZ;
uniform vec3 c1,c2,tip;
uniform vec2 arc[4];
varying vec2 q;
varying vec3 normalEye;
varying float depth,strain;
vec3 sheet(float hem,float v){
  // Follow the existing curve up to 80%. Keep the full taper and UV fade.
  float u=hem-.20*smoothstep(.32,1.,hem);
  float t=uTime*.72,p=phase,s=1.-u;
  float travel=t-u*6.2;
  float flutter=sin(travel+p)+.4*sin(2.12*travel+p*.71);
  // Keep the old depth profile and moving tip.
  float a=2.5*u*s*s*s*(1.+3.*u),b=2.5*s*u*u*u*(1.+3.*s);
  vec2 chord=arc[3]-arc[0];
  vec2 xy=chord*u*u*u*(10.+u*(6.*u-15.))+a*arc[1]-b*arc[2];
  vec2 dir=30.*u*u*s*s*chord+2.5*s*s*(1.+2.*u-15.*u*u)*arc[1]
                            +2.5*u*u*(1.+2.*s-15.*s*s)*arc[2];
  float z0=3.*u*s*s*c1.z+3.*s*u*u*c2.z+u*u*u*tip.z;
  vec3 spine=vec3(xy,z0);
  float dz=3.*(c1.z*s*s+2.*(c2.z-c1.z)*s*u+(tip.z-c2.z)*u*u);
  vec3 axis=normalize(vec3(dir,dz));
  float reach=length(spine.xy);
  float unfold=smoothstep(34.,192.+16.*sin(p),reach);
  float swell=smoothstep(.04,.77,u);
  vec3 side=normalize(vec3(-axis.y,axis.x,0.));
  vec3 across=cross(axis,side);

  spine.z+=u*39.*sin(p+travel)*${y4(v4.ownMotion)};
  vec3 origin=vec3(arc[0],mix(rootZ,25.,smoothstep(.06,.75,u)));

  // Retain the broad cross-section and slow roll, without travelling edge ripples.
  float edge=v*v;
  float pleating=mix(.34,1.,unfold);
  float turn=.48*sin(6.5*u-travel+p)+.44*cos(5.2*u-travel*.62+p*.6);
  turn*=1.07*(.65+.35*unfold);
  float roll=(.26+.45*swell)*v+.12*sin(p+travel);
  float flutes=v*(5.8+2.55*u)+p+.65*sin(7.*u-travel+.8*v);
  float fold=sin(flutes)+.37*sin(2.12*flutes+p+2.4*u);
  float flare=.155+.845*smoothstep(.01,.414+.034*sin(p),u);
  float w=width*flare*(1.-.68*smoothstep(.38,1.,hem))*(1.+pleating*.1*flutter);
  float theta=turn+roll+.14*fold*pleating;
  float x=v-.064*v*edge*cos(flutes);
  float centre=p+.65*sin(7.*u-travel);
  float centreFold=sin(centre)+.37*sin(2.12*centre+p+2.4*u);
  float z=.196*(fold-(1.-edge)*centreFold);
  float sn=sin(theta),c=cos(theta);
  vec3 P=side*(x*c-z*sn)+across*(x*sn+z*c);
  return origin+spine+P*w;
}
void main(){
  q=uv;
  float u=q.x,v=q.y*2.-1.;
  vec3 P=sheet(u,v);
  vec3 a=sheet(u+.00048,v)-P,b=sheet(u,v+.0018)-P;
  normalEye=normalMatrix*normalize(cross(a,b));
  depth=P.z;
  strain=clamp(length(b)/(.0018*width),0.,2.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
}`,i3=`
uniform float phase,uTime,uTide,uBeat,uNight,charge,uGrow;
varying vec2 q;
varying vec3 normalEye;
varying float depth,strain;
float band(float x,float w){return exp2(-x*x/(w*w));}
void main(){
  float u=q.x,v=q.y,p=phase,t=uTime*.69;
  float edge=abs(v*2.-1.);
  vec3 n=normalize(normalEye);
  if(n.z<0.) n=-n;
  float nearSide=smoothstep(-72.,119.,depth);
  float path=1.-clamp(n.z,0.,1.);
  // The weave bends with the macroscopic folds. Anti-alias the fine veins
  // on receding folds so they do not sparkle as the animal swims.
  float grain=sin(9.*v+u*11.+p-t)+.34*sin(21.*v-13.*u+1.7*t);
  float thread=v+.022*grain+.007*sin(29.*u+grain+p-t);
  float pleat=sin(55.*thread+8.*u+p)+.51*sin(87.*thread-8.*u+grain);
  float hair=pow(.5+.5*cos(138.*thread+p),10.)*(1.-smoothstep(.009,.041,fwidth(thread)));
  vec3 m=normalize(n+vec3(.046*pleat,.037*sin(23.*u+4.*grain-t),0.));
  vec3 r=reflect(vec3(0.,0.,-1.),m);
  float key=pow(max(0.,dot(m,normalize(vec3(-.57,.67,.54)))),19.);
  float reflection=band(r.y+.41*r.x-.42,.092);
  float glints=.5+.5*sin(53.*u-13.*v+grain*5.-t);
  float panel=.5+.5*sin(4.*v+p+u*12.+grain);
  float lip=smoothstep(.84,.99,edge);
  float fold=path*path;
  // Only the lengthwise edges catch the light. No transverse rim at u=1.
  float hem=band(edge-.977,.023);
  float curl=band(edge-.925+.021*grain,.016);
  float speck=pow(.5+.5*sin(u*199.+71.*thread+4.3*pleat),7.)*pow(glints,4.);
  float shine=reflection*(.064+.095*fold)+.127*key+.16*fold*fold;
  float veil=.69+.31*band(strain-.75,.94);
  float light=(.46+.54*nearSide)*veil;
  float fading=1.-smoothstep(.58,1.,u);
  fading*=mix(.42,1.,smoothstep(.035,.31,u))*(1.-.48*pow(edge,10.));
  float thickness=(.239+.2*path+.114*panel+.067*lip)*light;
  vec3 icy=${b4(v4.tipColor)};
  vec3 violet=${b4(v4.rootColor)};
  // Same ramp as the filaments: violet at the root, blue at the tip.
  vec3 dye=mix(violet,icy,smoothstep(0.,1.,u))*(.88+.24*panel);
  vec3 pearl=mix(vec3(.53,.76,1.),vec3(1.,.835,.72),.18+.55*glints);
  float caustic=band(dot(r,vec3(-.33,.79,.514))-.8,.064)*(.55+.45*panel);
  vec3 c=dye*(.117+.072*panel+.13*fold+.068*hair);
  float undulation=pow(.5+.5*sin(36.*thread+7.*u+p+.6*grain),6.);
  c+=icy*(.064+.057*reflection)*undulation;
  float fibre=band(thread-.36-.11*sin(17.*u-t),.007);
  c+=mix(icy,violet,panel)*(.112*fibre+.165*band(u-.23,.162))*glints;
  c+=dye*(.25+.17*glints)*band(u-.097,.115);
  c+=pearl*(.212*curl+.077*caustic+.072*fold*fold)*(.56+.44*nearSide);
  c+=pearl*(shine*.82+lip*.125+hem*.36)*(.23+.77*glints);
  c+=vec3(.99,.754,.53)*(.083*hem*glints);
  c+=vec3(.92,.764,.91)*speck*(.12+.54*lip+.16*key);
  c*=mix(vec3(.97,.98,1.077),vec3(.86,.72,1.1),uNight);
  float energy=.98+.26*uTide+.12*uNight+.19*uBeat+.1*charge+.14*uGrow;
  gl_FragColor=vec4(c*energy*fading*light,thickness*fading);
}`,a3=[[-33,-165,-59,146,-286,-94,474,-313,-125,56,2.11],[38,-138,-48,211,-301,-82,588,-49,-60,46,4.29],[-8,-163,16,166,-266,27,526,-196,4,46,.38],[-16,-184,23,95,-265,71,483,-233,54,47,5.71]];function o3(e,t,n,r,i,a){let[,,,o,s,,c,l,,,u]=e,d=i*.72-6.2,f=14.2-d+.51*u,p=m4(d+u)+.4*m4(2.12*d+u*.71),m=m4(f)+.39*h4(1.69*f+u),h=c-o,g=l-s,_=(14.3*m+10.4*p)*v4.ownMotion/Math.hypot(h,g),v=w4(1,i)*v4.armStrength;E4(t,n,r,c-4-g*_+v*S4+a.x,l+69+h*_+v*C4+a.y+4*m4(1.49*i-5.6),h,g)}function s3(e,t,n,r,i,a){let o=new X,s=new Y,c=new X,l=new X,u=new Y,d={value:0},f=a3.map(T4),p=new ou(1,1,180,56);for(let[t,n]of a3.entries()){let i=new vu({uniforms:{...r,arc:{value:f[t]},rootZ:d,phase:{value:n[10]},c1:{value:new X(...n.slice(0,3))},c2:{value:new X(...n.slice(3,6))},tip:{value:new X(...n.slice(6,9))},width:{value:n[9]}},vertexShader:r3,fragmentShader:i3,transparent:!0,side:2,blending:1,depthWrite:!1,premultipliedAlpha:!0});i.forceSinglePass=!0;let a=new tc(p,i);a.frustumCulled=!1,a.renderOrder=1.61+t*.05,e.add(a)}let m=[],h=16640,g=new Float32Array(h*3),_=new Float32Array(h*3),v=[];for(let e=0;e<128;e++){let t=e%4!=0,r=e<46,a=r?e/46:i(),o=_4*(.91+1.18*a),s=r?Math.floor(o/(_4*2)*n.slices)%n.slices:-1,c=r?a:i(),l=r?(c-.5)*2.1:(c-.5)*.73+(i()-.5)*.27,u=.71+i()*.63,d=(t?.33:.51)*(.32+1.31*i()**2);m.push({a:s,offset:l,ph:i()*6.28,w:t?.83:1.26,x1:r?-54+174*c:-149+251*c,y1:-123+45*c-i()*71,x2:r?-16+244*c:-118+364*c,y2:-319+(r?172:127)*c,x3:u*(r?173+372*c:120+556*c)*v4.reach,y3:u*(-354+(r?573:469)*c)+69*(i()-.5),mx:0,my:0,kx:0,ky:0,sx:0,sy:0,svx:0,svy:0});for(let t=0;t<=64;t++){let n=(e*65+t)*2;_.set([t/64,-1,d,t/64,1,d],n*3),t<64&&v.push(n,n+2,n+1,n+1,n+2,n+3)}}let y=new is;y.setIndex(v),y.setAttribute(`position`,new go(g,3).setUsage(an)),y.setAttribute(`strand`,new go(_,3));let b=new vu({uniforms:r,side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 strand; varying vec3 v; varying vec2 depth;
      void main(){v=strand;depth=position.zy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v;varying vec2 depth;uniform float uTime,uNight,uTide;
      void main(){
        float l=.69+.24*sin(v.x*15.-uTime*.74+v.z*107.);
        float a=smoothstep(0.,.035,v.x)*(1.-smoothstep(${y4(1-v4.fadeTail)},.997,v.x))*v.z;
        a*=.74+.26*smoothstep(.1,.42,v.x);
        vec3 c=mix(${b4(v4.rootColor)},${b4(v4.tipColor)},smoothstep(0.,1.,v.x))*(.85+.3*l);
        // Far strands (behind) are dimmer, near ones brighter; everything sinks into the deep toward the bottom.
        float near=.37+.84*smoothstep(-170.,85.,depth.x);
        float fog=.46+.54*smoothstep(-370.,-70.,depth.y);
        float current=.81+.26*sin(9.*v.x+depth.x*.026+uTime*.32);
        gl_FragColor=vec4(c,a*l*current*near*fog*exp2(-3.75*v.y*v.y)*(.75+.64*pow(.5+.5*sin(48.*v.x-uTime*1.21+v.z*83.),5.))*(1.+uNight*.6+2.2*uTide));
      }`});b.forceSinglePass=!0;let x=new tc(y,b);x.frustumCulled=!1,x.renderOrder=1,e.add(x);let S=1/0;return{tentacles:m,update:function(e,r,i=0,p=0){o.set(0,24,26).applyMatrix4(t.matrix),l.copy(a).applyMatrix4(t.matrix),d.value=l.z;let h=t.matrix.elements;u.set(-h[4],-h[5]).normalize();let _=0,v=0,b=0,x=g4(-r*1.4);for(let[a,o]of m.entries()){o.kx*=x,o.ky*=x,n3(o,r,i,p,6+a*.37%1*8),_+=o.kx+o.sx,v+=o.ky+o.sy;let s=Math.min(1,Math.hypot(o.sx,o.sy)/90);o.a>=0?n.attach(o.a,c):c.set(o.offset*112+7,38+13*m4(o.ph),46*h4(o.ph)).applyMatrix4(t.matrix);let l=c.x,u=c.y+1;for(let t=0;t<=64;t++){let n=t/64,r=1-n,i=3*r*r*n,a=3*r*n*n,d=n*n*n,f=e*.79+o.ph-n*5.6,p=.124*n*(n-38/64)*Math.min(1,2.1*r),m=w4(n,e+.12*m4(o.ph))*v4.fineStrength*(1+.25*s),h=v4.undulate*n*m4(2*_4*v4.undulateCycles*n+o.ph+.3*e),_=c.x-o.svx*p+o.x1*i+o.x2*a+o.x3*d+o.offset*16*i+n*n*(o.kx+o.sx)+S4*m+h,v=c.y-o.svy*p+o.y1*i+o.y2*a+o.y3*d+n*n*(o.ky+o.sy)+C4*m+.35*h,y=S-v4.softZone;_>y&&(_=y+v4.softZone*Math.tanh((_-y)/v4.softZone));let x=c.z+n*(41*m4(f)+14*h4(f*1.9)+97*h4(o.ph)),C=_-l,w=v-u,T=o.w*(1-n*(1-v4.taper))*(1+.19*m4(f+n*12)+.09*h4(n*31+o.ph))/Math.sqrt(C*C+w*w+1e-5);t===38&&(o.mx=_,o.my=v),g[b++]=_-w*T,g[b++]=v+C*T,g[b++]=x,g[b++]=_+w*T,g[b++]=v-C*T,g[b++]=x,l=_,u=v}}let C=1-g4(-r*3.2);s.x+=(_/128-s.x)*C,s.y+=(v/128-s.y)*C;for(let t=0;t<a3.length;t++)o3(a3[t],f[t],l,u,e,s);y.attributes.position.needsUpdate=!0},root:o,setLimit(e){S=e},reset(){s.set(0,0);for(let e of m)e.sx=e.sy=e.svx=e.svy=0}}}var{sin:c3,cos:l3,exp:u3,PI:d3,min:f3,max:p3,abs:m3,hypot:h3}=Math,g3=(e,t,n)=>f3(n,p3(t,e)),_3=36,v3=2,y3=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,b3=`
uniform float uGlow;
uniform float uWave;
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
void main(){
  float crossUV=vUv.y*2.-1.;
  float d=abs(crossUV);
  float a=vUv.x;
  float wave=(a-uWave)*10.;
  float travel=exp(-wave*wave)*uGlow;
  float phase=a*30.-uTime*1.1+uColor.g*17.;
  float glint=pow(.5+.5*sin(phase+.68*sin(.52*phase+uColor.r)),4.);
  // Keep the luminous core at the exact centre of the picked strip.
  float width=(1.17-.29*a)+.11*glint+.075*sin(phase*.66);
  float core=exp2(-d*d*251./(width*width));
  float halo=exp2(-d*d*5.3);
  float fade=smoothstep(.036,.143,a)*(1.-smoothstep(.75,1.,a));
  float flow=sin(a*62.+uColor.r*18.-uTime*1.36);
  float fringe=exp2(-pow(abs(crossUV-.41*flow)*4.,2.));
  float sheath=exp2(-d*d*2.6)*glint;
  float hue=.5+.5*sin(a*28.+uTime*.2);
  vec3 c=mix(uColor,vec3(.71,.91,1.),.21+core*.37);
  c+=vec3(.26,.37,.51)*fringe*glint;
  vec3 shimmer=mix(vec3(.57,.4,.98),vec3(.23,.72,1.),hue);
  float filament=exp2(-pow(abs(crossUV-.33*flow)*12.,2.));
  vec3 extra=shimmer*(fringe*.21*glint+.145*sheath+.039*halo+filament*.19*glint)*smoothstep(0.,.26,1.-d);
  float light=core*(.715+.215*glint)+halo*(.035+.139*glint+travel*.85);
  gl_FragColor=vec4((c*light+extra)*fade*(1.+uGlow*.54+travel),1.);
}`,x3=`
attribute float alpha;attribute float size;varying float vA;uniform float uPixelRatio;
void main(){vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=size*uPixelRatio;}`,S3=`
varying float vA;
void main(){vec2 p=gl_PointCoord-.5;float r=length(p);if(r>.5)discard;float core=exp(-r*r*17.);float halo=(1.-smoothstep(0.,.5,r))*.35;gl_FragColor=vec4(vec3(.88,.8,1.)*(core+halo),(core*.9+halo)*vA);}`;function C3(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function w3(e,t,n,r,i){let a=new Map,o=new Map;function s(t,n){let r=e=>n(e.detail);o.set(t,r),e.addEventListener(t,r)}function c(e,i=!1){let o=a.get(e);a.delete(e),t.ribbonUp?.(e),t.circleUp?.(e),o?.held&&(r?.()?.release(i,e),t.release(e),n.release(e,i))}function l(){for(let e of a.keys())c(e,!0);t.hover(null)}s(`intentChange`,e=>t.setIntent(e.mode)),s(`pinchStart`,e=>{if(a.has(e.id)||a.size>=2||t.busy)return;t.circleUp?.(e.id);let i=t.grab(e.point,e.id);a.set(e.id,{source:e.source,held:i}),r?.()?.grab(i,e.id),i?n.strike(e.id,(e.point.x-.5)*1.34):(t.ribbonDown?.(e.id,e.point),e.source!==`hand`&&t.circleDown?.(e.id,e.point))}),s(`pinchMove`,e=>{let n=a.get(e.id);n?.held?t.move(e.point,e.id):n&&(t.ribbonMove?.(e.id,e.point),n.source!==`hand`&&t.circleMove?.(e.id,e.point))}),s(`pinchEnd`,e=>{c(e.id,!!e.interrupted),t.hover(e.source===`hand`&&!e.interrupted&&!t.busy?e.point:null,e.id)}),s(`pointerMove`,e=>{if(a.has(e.id)||t.busy)return;let n=e.source!==`hand`||e.hand?.aiming||t.intent===`AIMING`;if(e.source===`hand`){if(e.hand?.twoFinger&&!a.size){t.pluckReset?.([e.id]),t.indexCircle?.(e.id,e.hand.pair??e.point),t.hover(null,e.id);return}if(t.circleUp?.(e.id),e.hand?.unsure){t.hover(null,e.id);return}}else if(!a.size&&t.circleEngaged?.()){t.hover(null,e.id);return}(e.source===`hand`?e.hand?.one:n)&&!a.size&&t.pluckStamen?.(e.point,e.id)?t.hover(null,e.id):t.hover(n?e.point:null,e.id)}),s(`trackingRestored`,()=>{a.size||t.hover(null)});function u(e){for(let[t,n]of a)n.source===`hand`&&(!e.ids||e.ids.includes(t))&&c(t,!0);if(t.pluckReset?.(e.ids),t.circleReset?.(e.ids),e.ids)for(let n of e.ids)t.hover(null,n);else t.hover(null)}return s(`trackingLost`,u),s(`handInterrupted`,u),s(`inputReset`,e=>{e.reason===`reset`||e.reason===`blur`||e.reason===`pointer`?(t.pluckReset?.(),t.circleReset?.(),l()):u(e)}),{get held(){for(let e of a.values())if(e.held)return!0;return!1},get count(){let e=0;for(let t of a.values())t.held&&e++;return e},get source(){return a.values().next().value?.source},reset:l,dispose(){l();for(let[t,n]of o)e.removeEventListener(t,n)}}}function T3(e,t){if(typeof e.cancelAndHoldAtTime==`function`){e.cancelAndHoldAtTime(t);return}let n=e.value;e.cancelScheduledValues(t),e.setValueAtTime(n,t)}function E3(e,t,n,r){let i=t-e;return Math.abs(i)<5e-5?t:e+i*function(e,t,n){let r=t/n,i=15+22/(1+r*r);return-Math.expm1(-Math.min(50,Math.max(0,e))/i)}(n,i,r)}function e6(e,t,n,r=null){let i=e.screen;if(e.missing)return;let a=r!=null&&e.sampleTime!=null?Math.max(0,r-e.sampleTime):0,o=Math.min(a,55),s=e.ratio||1;for(let r=0;r<21;r++){if(r!==8&&!n)continue;let a=e.points[r],c=i[r],l=a.x,u=a.y,d=e.vel?.[r];if(o>0&&d){let e=Math.hypot(d.x*s,d.y),t=Math.max(0,Math.min(1,(e-14e-5)/36e-5));if(t>0){let e=d.x*o*t,n=d.y*o*t,r=Math.hypot(e*s,n);if(r>.06){let t=.06/r;e*=t,n*=t}l=Math.max(0,Math.min(1,l+e)),u=Math.max(0,Math.min(1,u+n))}}let f=l-c.x,p=u-c.y;if(e.snap||!e.previewed&&r!==8)c.x=l,c.y=u;else{let e=Math.hypot(f*s,p);if(e<3e-4)continue;if(e>.003)c.x=l,c.y=u;else{let e=-Math.expm1(-Math.min(50,Math.max(0,t))/4);c.x+=f*e,c.y+=p*e}}}e.snap=!1,e.previewed=n}var t6=e=>Math.atan2(Math.sin(e),Math.cos(e)),n6=class{clear(){this.id=null,this.active=!1,this.direction=0}sample(e,t){let n=e.angle;if((this.id!==e.id||t-this.last>115||Math.abs(t6(n-this.previous))>.48)&&(this.clear(),this.id=e.id,this.since=t,this.count=0,this.base=n),this.previous=n,this.last=t,++this.count<4||t-this.since<105)return this.base=n,0;this.active&&t-this.moved>220&&(this.active=!1,this.direction=0,this.base=n);let r=t6(n-this.base);if(!this.active){let e=Math.abs(r)>=.12?Math.sign(r):0;return!e||e!==this.direction?(this.direction=e,0):(this.active=!0,this.base=n,this.moved=t,0)}return Math.abs(r)<.009?0:(this.moved=t,this.base=n,Math.max(-.16,Math.min(.16,r)))}},r6=class{constructor(){this.path=[],this.until=0}clear(){this.path.length=0}sample(e,t){if(!e.form?.spread&&!(e.form?.amount>.56)||e.gap<.46||t<this.until)return this.clear(),!1;let n=this.path,r=n.at(-1);for(r&&(r.id!==e.id||t-r.t>240)&&this.clear(),n.push({id:e.id,t,x:e.center.x,y:e.center.y,a:e.angle});t-n[0].t>420;)n.shift();if(n.length<3)return!1;let i=n[n.length-1],a=n[n.length-2],o=Math.sign(i.x-a.x);if(!o)return!1;let s=n.length-2;for(let e=n.length-2;e>0&&!((n[e].x-n[e-1].x)*o<-.012);e--)s=e-1;for(;s<n.length-2&&(n[s+1].x-n[s].x)*o<.005;)s++;let c=n[s],l=t-c.t,u=Math.abs(i.x-c.x);if(n.length-s<3||l<50||u<.17||u*1e3/l<.48)return!1;if(l<75){let e=!1;for(let t=s+1;t<n.length-1;t++){let r=n[t];if((r.x-c.x)*o>.014&&(i.x-r.x)*o>.014){e=!0;break}}if(!e)return!1}let d=0;for(let e=s+1;e<n.length;e++){let t=n[e],r=t.a-c.a;if(Math.abs(t.y-c.y)>.28||Math.abs(Math.atan2(Math.sin(r),Math.cos(r)))>.72)return!1;d+=Math.abs(t.x-n[e-1].x)}return u<.78*d?!1:(this.clear(),this.until=t+450,!0)}},i6=e=>Math.min(1,Math.max(0,e));function a6(e,t,n,r){let i=e[t],a=e[t+1],o=e[t+3],s=(a.x-i.x)*n,c=a.y-i.y,l=(a.z-i.z)*n,u=(o.x-a.x)*n,d=o.y-a.y,f=(o.z-a.z)*n,p=Math.hypot(s,c,l)*Math.hypot(u,d,f);if(p<1e-10)return NaN;let m=i6(((s*u+c*d+l*f)/p+.52)/1.42),h=Math.hypot((o.x-(e[0].x+e[9].x)*.5)*n,o.y-(e[0].y+e[9].y)*.5,(o.z-(e[0].z+e[9].z)*.5)*n)/r;return .24*m+.76*i6((h-.45)/1.14)}function o6(e){let t=e.world?.length===21,n=t?e.world:e.points,r=t?1:e.ratio,i=Math.hypot((n[0].x-n[9].x)*r,n[0].y-n[9].y,(n[0].z-n[9].z)*r);if(i<1e-6)return null;let a=a6(n,5,r,i),o=a6(n,9,r,i),s=a6(n,13,r,i),c=a6(n,17,r,i),l=(a+o+s+c)/4;if(!Number.isFinite(l))return null;let u=n[4],d=e=>Math.hypot((u.x-e.x)*r,u.y-e.y,(u.z-e.z)*r)/i,f=d(n[5])>.48&&(d(n[0])>1.18||d(n[9])>.88),p=a>.56&&(o+s+c)/3<.58,m=e.points,h=e.ratio||1,g=Math.hypot((m[0].x-m[9].x)*h,m[0].y-m[9].y)||1e-6,_=(m[4].x-m[5].x)*h/g,v=(m[4].y-m[5].y)/g,y=(a+o+s+c)/4<.5&&a<.62&&Math.abs(_)>.45&&Math.abs(v)<Math.abs(_)*1.3,b=a>.56&&o>.58&&(s+c)/2<.52&&Math.min(a,o)-(s+c)/2>.22;return{amount:l,pointing:p,lone:a-(o+s+c)/3>.2,two:b,middle:o,thumbSide:y,thumbX:_,curled:!f&&(o+s+c)/3<.34&&a<.43,spread:Math.min(a,o,s,c)>.59&&l>.78}}var s6=class{reset(){this.id=null,this.closed=0,this.opened=0,this.active=!1,this.raw=0}sample(e,t){this.id!==e.id&&(this.reset(),this.id=e.id);let n=e.form;if(!n)return this.reset(),!1;if(!this.active){if(this.closed=n.curled&&n.amount<.3?this.closed+1:0,this.closed<4)return!!this.closed;this.active=!0,this.value=0,this.raw=0}let r=i6((n.amount-.29)/.57);return this.raw+=(r-this.raw)*.68,this.raw>.985&&(this.raw=1),this.raw<.015&&(this.raw=0),(Math.abs(this.raw-this.value)>.024||this.raw===1||this.raw===0)&&(this.value=this.raw),t(`bloomChange`,{value:this.value}),this.opened=this.value>.97?this.opened+1:0,this.opened>=4&&this.reset(),!0}},c6={enter:.32,exit:.45,confirm:1,grace:150,jump:.48},l6=(e,t,n)=>Math.hypot((e.x-t.x)*n,e.y-t.y),u6=e=>Math.atan2(Math.sin(e),Math.cos(e));function d6(e,t,n){let r={x:1-t.x,y:t.y,z:t.z};return e&&l6(e,r,n)<8e-4?e:r}function f6(e,t,n,r,i){e.filtered??=Array.from({length:21},()=>({x:0,y:0,z:0})),e.vel??=Array.from({length:21},()=>({x:0,y:0}));let a=e.sampleTime??n,o=Math.max(8,Math.min(120,n-a));for(let n=0;n<21;n++){let a=t[n],s=e.filtered[n],c=e.vel[n];if(i||!e.sampleTime){s.x=a.x,s.y=a.y,s.z=a.z,c.x=0,c.y=0;continue}let l=a.x-s.x,u=a.y-s.y,d=o/1e3,f=Math.hypot(l*r,u)/d,p=3.5+45*f,m=1/(1+1/(2*Math.PI*p)/d),h=s.x+l*m,g=s.y+u*m,_=s.z+(a.z-s.z)*m,v=(h-s.x)/o,y=(g-s.y)/o,b=v*c.x+y*c.y;f<.18||b<0?(c.x=v*.2,c.y=y*.2):(c.x=c.x*.42+v*.58,c.y=c.y*.42+y*.58),s.x=h,s.y=g,s.z=_}return e.sampleTime=n,e.filtered}function p6(e,t){if(!e||!t)return null;let n=e[5],r=e[17],i=e[0],a=n.x-i.x,o=n.y-i.y,s=n.z-i.z,c=r.x-i.x,l=r.y-i.y,u=r.z-i.z,d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p);if(m<1e-8)return null;let h=(t===`Right`?1:-1)/m;return{x:-d*h,y:f*h,z:p*h}}var m6=(e,t)=>!!e.form&&!e.form.pointing&&!e.form.curled&&e.form.amount>t;function h6(e){let t=e.world;if(t?.length!==21)return!0;let n=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),r=n(t[5],t[17]);return!(r>1e-6)||n(t[4],t[8])/r<.75}function g6(e,t,n){let r=e.form,i=!!r?.two&&!e.pinched&&n>.45;i?(e.twoSeen=t,e.twoCount=(e.twoCount||0)+1):(e.twoCount=0,e.twoFinger&&(!r||r.curled||r.spread||e.pinched||t-e.twoSeen>130)&&(e.twoFinger=!1)),e.twoCount>=2&&(e.twoFinger=!0),e.unsure=!e.twoFinger&&(i||r?.pointing&&r.middle>.5);let a=e.points;e.pair={x:1-(a[8].x+a[12].x)/2,y:(a[8].y+a[12].y)/2}}var _6=class{constructor(e,t={}){this.emit=(t,n={})=>e(t,{source:`hand`,...n}),this.config={...c6,...t},this.hands=[],this.serial=0,t.expressive&&(this.form=new s6,this.wave=new r6,this.wrist=new n6,this.handRotation=t.handRotation!==!1,this.intent=`IDLE`)}setHandRotation(e){this.form&&(this.trackball=e===`trackball`,this.handRotation=!!e,this.wrist.clear())}mode(e){this.form&&(e!==`READY`&&e!==`ROTATING`&&this.wrist?.clear(),e!==`ZOOM`&&(this.zoomUntil=0),e!==this.intent&&(this.intent=e,this.emit(`intentChange`,{mode:e})))}release(e){e.pinched&&this.emit(`pinchEnd`,{id:e.id,point:e.index,interrupted:!0}),e.pinched=!1,e.count=0}reset(e=`reset`){for(let e of this.hands)this.release(e);this.hands.length&&this.emit(`trackingLost`,{reason:e,ids:this.hands.map(e=>e.id)}),this.mode(`IDLE`),this.releasedUntil=0,this.wave?.clear(),this.form?.reset(),this.hands=[],this.baseline=null,this.emit(`inputReset`,{reason:e})}expire(e){if(!this.hands.some(t=>e-t.time>this.config.grace))return;let t=this.hands.filter(t=>e-t.time>this.config.grace);for(let e of t)this.release(e);this.hands=this.hands.filter(e=>!t.includes(e)),this.baseline=null,this.mode(this.hands.length?`AIMING`:`IDLE`),this.emit(`trackingLost`,{ids:t.map(e=>e.id),remaining:this.hands.length}),this.hands.length||this.emit(`inputReset`,{reason:`lost`})}frame(e,t,n,r,i=t){this.expire(t);let a=n/r,o=this.intent===`ZOOM`?this.baseline:null,s=[];for(let[t,n]of e.landmarks.entries()){if(n.length!==21||n.some(e=>!Number.isFinite(e.x+e.y+e.z)))continue;let r=l6(n[5],n[17],a);if(r<.012)continue;let i=e.handedness?.[t]?.[0];s.push({p:n,world:e.worldLandmarks?.[t],side:i?.categoryName,confidence:i?.score,center:n[9],gap:l6(n[4],n[8],a)/r})}let c=[];for(let e of this.hands)for(let n of s){let r=l6(e.center,n.center,a);if(r>=this.config.jump)continue;let i=Math.min(75,t-e.time),o=this.form?Math.hypot((e.center.x+e.vx*i-n.center.x)*a,e.center.y+e.vy*i-n.center.y):r;c.push({hand:e,c:n,cost:o+(e.side===n.side?0:this.form?.012:.065)})}if(c.sort((e,t)=>e.cost-t.cost),this.form&&this.hands.length===2&&s.length===2){let e,t=1/0;for(let n of c)for(let r of c)n.c!==r.c&&n.hand!==r.hand&&n.cost+r.cost<t&&(t=n.cost+r.cost,e=[n,r]);e&&c.splice(0,c.length,...e)}let l=[];for(let{hand:e,c:t}of c)t.track||l.includes(e)||(t.track=e,l.push(e));for(let e of s){if(e.track||this.hands.length>=2||this.hands.length>=s.length)continue;let t={id:++this.serial,side:e.side,trail:[],count:0,pinched:!1};this.hands.push(t),l.push(t),e.track=t,this.emit(`trackingRestored`,{id:t.id})}for(let e of this.hands)l.includes(e)||(e.missing=!0,e.count=0,this.baseline=null);let u=this.hands.length===2;u&&this.form?.reset();for(let{track:e,p:n,world:r,side:o,confidence:c,center:d,gap:f}of s){if(!e)continue;let s=e.missing||!e.index;if(s&&(e.trail.length=0),!s&&l6(e.index,{x:1-n[8].x,y:n[8].y},a)>this.config.jump){e.missing=!0,e.count=0,l.splice(l.indexOf(e),1),this.baseline=null;continue}e.screen??=Array.from({length:21},()=>({x:0,y:0})),e.ratio=a,s&&(e.snap=!0);let p=f6(e,n,i,a,s);e.index=d6(s?null:e.index,p[8],a),e.thumb=d6(s?null:e.thumb,p[4],a);let m=e.trail.length===32?e.trail.shift():{};if(m.x=e.index.x,m.y=e.index.y,m.time=t,e.trail.push(m),this.form){let n=Math.max(16,t-e.time);e.vx=s?0:.72*(d.x-e.center.x)/n+.28*e.vx,e.vy=s?0:.72*(d.y-e.center.y)/n+.28*e.vy}if(e.center=d,e.points=p,e.world=r,e.time=t,e.missing=!1,(!e.side||c>.85)&&(e.side=o),e.confidence=c,e.palmNormal=p6(r,e.side),e.angle=Math.atan2((n[0].x-n[9].x)*a,n[0].y-n[9].y),e.gap=f,this.form){e.form=o6(e),this.easyZoom?e.twoFinger=e.unsure=!1:g6(e,t,f);let n=!this.easyZoom,r=n&&this.intent===`ZOOM`;n&&(r&&t<this.zoomedUntil||e.twoFinger)&&(e.busyUntil=t+200);let i=n&&t<(e.busyUntil||0),a=e.form;e.oneCount=n&&a?.pointing&&!e.twoFinger&&!e.unsure&&a.lone?(e.oneCount||0)+1:0,e.one=e.oneCount>=(i?3:2);let o=!!(e.twoFinger||a?.pointing||!a?.curled&&!this.form.active&&f<.66);e.aimCount=o?(e.aimCount||0)+1:0,e.aiming=r?e.aimCount>=3:o,e.busy=i,e.need=i?3:r?2:1}let h={id:e.id,point:e.index,thumb:e.thumb,hand:e};this.emit(`pointerMove`,h),u&&!this.form?this.release(e):this.form&&!e.pinched&&(e.form?.curled||this.form.active&&!e.form?.pointing||e.form&&e.form.amount<.42&&!e.form.pointing)?e.count=0:(e.count=(e.pinched?f>=this.config.exit:f<=this.config.enter&&(!this.form||this.easyZoom||!e.twoFinger&&h6(e)))?e.count+1:0,e.count>=(e.pinched?this.config.confirm:Math.max(e.need||1,this.config.confirm))?(e.pinched=!e.pinched,this.form&&!e.pinched&&(this.releasedUntil=t+200),e.count=0,this.emit(e.pinched?`pinchStart`:`pinchEnd`,h)):e.pinched&&this.emit(`pinchMove`,h))}if(u&&!this.form)for(let e of this.hands)this.release(e);if(this.form&&(u||!this.hands.length)&&(this.form.reset(),this.wave.clear()),!l.length||l.length!==this.hands.length){if(this.form&&this.hands.length===1&&!l.length)return l;let e=l[0];return u&&e&&o&&t-o.seen<=(this.easyZoom?this.config.grace:130)&&!e.pinched&&!e.count&&!e.aiming&&e.form?.amount>.5?(this.baseline=o,o.gap=!0,l):(this.mode(this.hands.length?`AIMING`:`IDLE`),this.baseline=null,l)}let d=this.baseline,[f,p]=l;if(this.form){let e=l.some(e=>e.pinched||e.count&&!(u&&!this.easyZoom&&this.intent===`ZOOM`)||e.aiming);if(!e&&u&&!this.easyZoom&&this.intent===`ZOOM`&&l.some(e=>e.count||e.aimCount))return l;if(e||t<this.releasedUntil)return this.form.reset(),this.wave.clear(),this.mode(`AIMING`),this.baseline=null,l;if(!u){if(this.baseline=null,this.form.sample(f,this.emit))return this.wave.clear(),this.mode(`BLOOM`),l;if(this.trackball){let e=this.intent===`ROTATING`&&f.form?.amount>.7;return this.mode((f.form?.spread||e)&&f.gap>=(e?.67:.74)?`ROTATING`:`AIMING`),this.wave.clear(),l}if(!f.form?.spread&&!(f.form?.amount>.58)||f.gap<.56)return this.wave.clear(),this.mode(`AIMING`),l;if(this.handRotation&&this.wrist.active)this.wave.clear();else if(this.wave.sample(f,t))return this.mode(`IDLE`),this.emit(`wave`,{id:f.id}),l;if(this.handRotation){let e=this.wrist.sample(f,t);this.mode(this.wrist.active?`ROTATING`:`READY`),e&&this.emit(`rotationChange`,{dx:0,dy:0,roll:e,id:f.id})}else this.mode(`READY`);return l}let n=this.easyZoom,r=this.intent===`ZOOM`;if(l.every(e=>m6(e,n?r?.42:.56:r?.48:.64)))this.zoomUntil=t+300;else if(!(t<this.zoomUntil&&l.every(e=>n?m6(e,.3):e.form?.amount>.3)))return this.mode(`AIMING`),this.baseline=null,l;this.mode(`ZOOM`)}if(u){let e=l6(f.center,p.center,a);if(this.baseline={span:e,seen:t},e>.07&&d?.span>.07&&(!d.gap||t-d.seen<=this.config.grace)){let n=e/d.span,r=t<d.activeUntil,i=this.form?Math.abs(Math.log(n)):Math.abs(n-1);i<(this.form?r?9e-4:.015:r?.0015:.005)?(d.seen=t,d.gap=!1,this.baseline=d):(this.form?i<(this.easyZoom?d.gap?.5:.8:d.gap?.2:.5):n>.72&&n<1.38)&&(this.baseline.activeUntil=t+(this.form?220:100),this.zoomedUntil=t+250,this.emit(`zoomChange`,{scale:n**(this.easyZoom?1:.72),distance:e}))}}else if(this.baseline={id:f.id,angle:f.angle},d?.id===f.id){let e=u6(f.angle-d.angle);Math.abs(e)<(t<d.activeUntil?.002:.016)?this.baseline=d:Math.abs(e)<.6&&(this.baseline.activeUntil=t+100,this.emit(`rotationChange`,{dx:0,dy:0,roll:e,id:f.id}))}return l}},v6={palm:`<path d="M14 27V14.2a2.2 2.2 0 0 1 4.4 0V27M19.5 27V10.2a2.2 2.2 0 0 1 4.4 0V27M25 27V9.2a2.2 2.2 0 0 1 4.4 0V27M30.5 27V12.2a2.2 2.2 0 0 1 4.4 0V27M14 27v3c0 8 5 13 11 13s9.9-3 9.9-8V27M14 31 9 25a2.2 2.2 0 0 1 3.4-2.8L16 27"/>`,fist:`<path d="M13 27.5a2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 5.5 0 2.75 2.75 0 0 1 5.5 0V35c0 6-4 10-10 10h-1.5c-5.5 0-9-4-9-9.5zM13 35c-3 0-4.5-3-2.5-5l3-2"/>`,point:`<path d="M13 28V11.2a2.2 2.2 0 0 1 4.4 0V28M17.4 28a2.4 2.4 0 0 1 4.8 0 2.4 2.4 0 0 1 4.8 0 2.4 2.4 0 0 1 4.8 0M13 28v8c0 5 4 9 9 9h3c5 0 6.8-4 6.8-8V28M13 34c-3 0-4.5-3-2.5-5l2.5-1.5"/>`,two:`<path d="M13 28V11.2a2.2 2.2 0 0 1 4.4 0V28M18.6 28V9.6a2.2 2.2 0 0 1 4.4 0V28M23 28a2.4 2.4 0 0 1 4.8 0 2.4 2.4 0 0 1 4.8 0M13 28v8c0 5 4 9 9 9h3c5 0 7.6-4 7.6-8V28M13 34c-3 0-4.5-3-2.5-5l2.5-1.5"/>`,pinch:`<path d="M15 43C10.5 33 13 21 25 17.5M34 43c2.5-9-.5-19-9-22.5M23 43c-1.5-5-1-8 1-10"/><circle cx="25" cy="18.8" r="1.7"/>`},y6=1.28,b6=(e,t,n)=>e-24*t*y6+n*t*y6,x6=(e,t,n,r,i=``,a=``)=>{let o=r*y6;return`<g transform="translate(${t-24*o} ${n-24*o}) scale(${o})"><g class="m ${i}">${v6[e]}${a}</g></g>`},S6=(e,t=``)=>`<path class="dash ${t}" d="${e}"/>`,C6=(e,t,n=5,r=0)=>`<circle class="ripple" style="animation-delay:${r}s" cx="${e}" cy="${t}" r="${n}"/>`,w6=()=>[16,24,32,40,48].map(e=>`<path class="faint" d="M${e} 8V50"/>`).join(``),T6={slide:()=>x6(`palm`,32,29,.82,`m-slide`)+S6(`M10 50H54`),twist:()=>x6(`palm`,32,31,.8,`m-twist`)+S6(`M12 18a24 24 0 0 1 40 0`),spread:()=>x6(`palm`,17,30,.5,`m-l`)+x6(`palm`,47,30,.5,`m-r`)+S6(`M26 10H38`),circle:()=>`<circle class="dash spin" cx="32" cy="19" r="10.5"/>`+x6(`two`,32,40,.58,`m-nod`),point:()=>x6(`point`,32,31,.82,`m-nod`)+C6(b6(32,.82,15),b6(31,.82,11),3.4),pinchpull:()=>x6(`pinch`,26,31,.8,`m-pull`)+S6(`M32 28 52 42`),pair:()=>x6(`pinch`,17,31,.55,`m-pl`)+x6(`pinch`,47,31,.55,`m-pr`)+S6(`M26 12H38`),sweep:()=>w6()+x6(`point`,32,32,.7,`m-sweep`),tap:()=>x6(`pinch`,32,32,.82,`m-tap`)+C6(b6(32,.82,25),b6(32,.82,18.8),4),twotap:()=>C6(20,22,5)+C6(44,38,5,1.2)+S6(`M25 25 39 35`)+`<circle cx="20" cy="22" r="1.4"/><circle cx="44" cy="38" r="1.4"/>`,hold:()=>x6(`fist`,32,30,.74)+`<circle class="ring" cx="32" cy="29" r="22"/>`,fistopen:()=>x6(`fist`,32,30,.8,`m-a`)+x6(`palm`,32,30,.8,`m-b`)+C6(32,28,6,.6),breath:()=>x6(`fist`,32,30,.8,`m-a`)+x6(`palm`,32,30,.8,`m-b`)+C6(32,28,8,1.2)+C6(32,28,8,2),wave:()=>x6(`palm`,32,29,.82,`m-slide fast`)+S6(`M12 51q10-5 20 0t20 0`),thumbside:()=>x6(`fist`,17,31,.5,`m-nod`,`<path d="M13 34H2M2 34l4-4M2 34l4 4"/>`)+x6(`fist`,47,31,.5,`m-nod`,`<path d="M35 34h11M46 34l-4-4M46 34l-4 4"/>`),twofists:()=>x6(`fist`,17,31,.5,`m-a`)+x6(`fist`,47,31,.5,`m-a`)+x6(`palm`,17,31,.5,`m-b`)+x6(`palm`,47,31,.5,`m-b`)+`<circle class="ring" cx="32" cy="29" r="22"/>`,drag:()=>`<g class="m m-drag"><ellipse class="faint" cx="30" cy="27" rx="16" ry="9"/>${x6(`pinch`,30,35,.62)}</g>`,stir:()=>x6(`palm`,32,28,.78,`m-slide`)+S6(`M8 50q6-5 12 0t12 0 12 0 12 0`,`flow`),feed:()=>x6(`point`,32,34,.7,`m-nod`)+`<circle class="food f1" cx="14" cy="14" r="2"/><circle class="food f2" cx="50" cy="16" r="2"/><circle class="food f3" cx="48" cy="40" r="2"/>`,tide:()=>x6(`palm`,16,31,.5,`m-l`)+x6(`palm`,48,31,.5,`m-r`)+`<circle class="ripple big" cx="32" cy="28" r="9"/><circle class="ripple big" style="animation-delay:1.1s" cx="32" cy="28" r="9"/>`,near:()=>x6(`point`,22,34,.62,`m-nod`)+`<path class="m m-crystal" d="M46 12l5 6-5 8-5-8z"/>`,aurora:()=>x6(`point`,32,32,.62,`m-nod`)+S6(`M6 50c8-9 14 5 22-3s14 5 28-5`,`flow`)},E6=(e,t)=>({en:e,zh:t}),eb=[E6(`View`,`视角控制`),E6(`Interactions`,`交互效果`),E6(`Special triggers`,`特殊触发`)],tb=(e,t,n,r,i,a,o,s)=>({g:e,icon:t,name:E6(n,r),desc:E6(i,a),alt:o?E6(o,s):null}),nb=[[tb(0,`circle`,`Circle to rotate`,`两指画圈旋转`,`Extend index and middle finger (together or apart) and trace a loose circle—clockwise turns right, counter-clockwise turns left; when you stop, the flower always returns to the stamen front.`,`伸出食指和中指（并拢、分开都可以）画圈：顺时针右转、逆时针左转；停手后不管转了多少，都自动回到花蕊正面。`,`Mouse / touch: drag a circle or ↶ ↷ buttons · Keys: J / L`,`鼠标 / 触屏：空白处画圈或 ↶ ↷ 按钮 · 键盘：J / L`),tb(0,`spread`,`Spread to zoom`,`双手缩放`,`Pull two open hands apart or together.`,`双手张开拉开或合拢。`,`Scroll or pinch the screen · Keys: + −`,`滚轮或双指捏合 · 键盘：+ −`),tb(1,`pinchpull`,`Pinch & pull`,`捏合拉伸`,`Point one index finger at a petal to highlight it, pinch, pull, then let go.`,`只伸食指瞄准花瓣，捏住拉伸再松手。`,`Mouse: drag a petal · Touch: press and pull`,`鼠标：拖动花瓣 · 触屏：按住拉伸`),tb(1,`pair`,`Pull two petals`,`双手各拉一瓣`,`Pinch a different petal with each hand and pull together.`,`两只手各捏一片花瓣，同时拉伸。`,`Touch: turn on Two-finger pull`,`触屏：打开「双指独立拉伸」`),tb(1,`sweep`,`Stamen harp`,`花蕊拨弦`,`Sweep one index finger across the five stamen tips like a harp.`,`只伸食指扫过五根花蕊，像拨竖琴。`,`Mouse: hover across them`,`鼠标：悬停扫过`),tb(1,`twotap`,`Liquid ribbon`,`掌心银丝桥`,`Two empty pinches draw a silver ribbon between them.`,`两次空捏，在两点间拉出银丝桥。`,`Mouse / touch: tap two empty spots`,`鼠标 / 触屏：连点两处空白`),tb(2,`fistopen`,`Mercury burst`,`银珠绽放`,`Make a fist to condense a mercury orb, then open slowly to bloom.`,`握拳收拢成银珠，再慢慢张开让花绽放。`,`Keys: F close · B bloom · Bloom slider`,`键盘：F 收拢 · B 绽放 · 开合滑块`),tb(2,`wave`,`Wave to scatter`,`挥掌散开`,`Make a short sideways sweep to scatter. At full resonance it becomes a supernova.`,`短距离横挥单掌，花瓣散开后重组；共鸣满时变成超新星。`,`Key: W · Scatter button`,`键盘：W · 散开重组按钮`)],[tb(0,`slide`,`Move an open palm`,`移掌旋转`,`Move one open palm in any direction to turn the globe.`,`张开单掌向任意方向移动，地球随之转动。`,`Mouse / touch: drag · Keys: J / L`,`鼠标 / 触屏：拖动 · 键盘：J / L`),tb(0,`twist`,`Twist to tilt`,`转腕倾斜`,`Twist your wrist to tilt the globe.`,`转动手腕，调整地球倾斜。`,`Mouse: drag up or down`,`鼠标：上下拖动`),tb(0,`spread`,`Spread to zoom`,`双掌缩放`,`Spread two hands to zoom in. Past 1.8× you can enter the core.`,`双掌拉开放大，放大到 1.8 倍以上可进入内核。`,`Scroll or pinch · Keys: + − · Core / Surface button`,`滚轮或双指 · 键盘：+ − · 「内核 / 表层」按钮`),tb(1,`aurora`,`Aurora touch`,`指尖极光`,`Trace the surface with one finger to leave an aurora.`,`伸食指在球面划过，留下极光。`,`Mouse: hover across the globe`,`鼠标：在球面上移动`),tb(1,`tap`,`Energy pulse`,`能量脉冲`,`A short pinch sends a pulse across the surface.`,`短捏一下，从该点扩散能量脉冲。`,`Mouse / touch: tap`,`鼠标 / 触屏：轻点`),tb(1,`near`,`Gravity field`,`晶体引力`,`Point near a floating crystal to attract it.`,`食指靠近外围漂浮的晶体，它会被吸引。`,`Mouse: move close to it`,`鼠标：靠近晶体`),tb(2,`hold`,`Day & night`,`昼夜切换`,`Hold one fist for about 0.8 s to shift the light.`,`单手握拳约 0.8 秒，光线在昼夜间切换。`,`Day / Night button`,`「切换昼夜」按钮`),tb(2,`twofists`,`Crystal rebirth`,`水晶重组`,`Hold both fists for 1.2 s, then open both hands together.`,`双拳保持 1.2 秒，再同时张开，水晶解构重组。`,`Crystal Rebirth button`,`「解构重组」按钮`)],[tb(0,`drag`,`Guide the swim`,`引导游动`,`Pinch the bell and move to set a bearing. Release to glide.`,`捏住伞盖后向目标方向移动，水母收缩推进，松开滑行。`,`Mouse or touch · hold the bell and move`,`鼠标或触屏按住伞盖移动`),tb(0,`spread`,`Spread to zoom`,`双手缩放`,`Spread two hands to zoom.`,`双手拉开或合拢缩放。`,`Scroll or pinch · Keys: + −`,`滚轮或双指 · 键盘：+ −`),tb(1,`sweep`,`Pluck a strand`,`拨触须`,`Sweep a finger across the five bright strands; the light runs back into the bell.`,`食指扫过五根亮触须，每根一个音，光波传回伞体。`,`Sweep across · Keys 1–5`,`鼠标或触屏划过 · 数字键 1–5`),tb(1,`pinchpull`,`Pull a string`,`拉弦`,`Pinch a strand, pull sideways and release; further means higher.`,`捏住一根触须向侧面拉开再松手，拉得越远音越高。`,`Press a bright strand and pull sideways`,`鼠标或触屏按住亮弦侧拉`),tb(1,`stir`,`Stir the water`,`水流`,`Sweep an open palm through the water to bend the tentacles.`,`张开手掌划过水面，触须被带动，留下发光水痕。`,`Mouse: move through the water`,`鼠标：在水中移动`),tb(1,`feed`,`Feed on plankton`,`喂食成长`,`Brush green lights to feed. Every meal makes the jellyfish a little bigger, up to about 136%.`,`扫过绿光直接喂食，每吃一次身体就明显长大一点，最大约 136%。`,`Sweep the lights with mouse or touch`,`鼠标或触屏扫过光点`),tb(1,`feed`,`Gather spirits`,`指尖聚灵`,`Hold a still fingertip on any empty spot for about 0.4 s; the lights rush in, then guide them to the luminous heart.`,`食指停在任意空白处约 0.4 秒，绿光迅速聚拢，再引到伞心喂食。`,`Hover or hold near a light · G to gather, G again to feed`,`鼠标悬停或触屏长按后移动 · G 聚灵，再按 G 喂食`),tb(1,`sweep`,`Living resonance`,`生物共鸣`,`Play different strands in sequence to build resonance faster.`,`连续拨动不同亮弦，光波回传，交替演奏能更快蓄满共鸣。`,`Sweep across strands · Keys 1–5`,`鼠标或触屏连续划弦 · 数字键 1–5`),tb(2,`hold`,`Deep-sea night`,`深海夜`,`Hold one fist for about a second; do it again to return.`,`单手握拳约 1 秒进入深海夜，再握一次回到浅海。`,`Key: F`,`键盘：F`)]],rb=(e,t,n)=>({keys:e,t:E6(t,n)}),ib=[[rb([`Drag`],`Pull a petal; release to let it spring back`,`拖动花瓣拉伸，松开回弹`),rb([`Hover`],`Sweep across the stamen tips to play the harp`,`悬停扫过花蕊尖拨弦`),rb([`Click ×2`],`Two empty spots draw a silver ribbon`,`连点两处空白，拉出银丝桥`),rb([`Scroll`],`Zoom in or out (touch: pinch)`,`缩放（触屏：双指捏合）`),rb([`Buttons`],`↶ ↷ turn · Bloom slider · Scatter · Two-finger pull (touch)`,`↶ ↷ 旋转 · 开合滑块 · 散开重组 · 双指独立拉伸（触屏）`)],[rb([`Drag`],`Turn the globe; up and down tilts it`,`转动地球，上下拖动调整倾斜`),rb([`Hover`],`Leave an aurora; move near a crystal to attract it`,`划过留下极光，靠近晶体会被吸引`),rb([`Click`],`Send an energy pulse; click two points to link them`,`轻点发出脉冲，连点两处连线`),rb([`Scroll`],`Zoom (touch: pinch); past 1.8× you enter the core`,`缩放（触屏：双指捏合），超过 1.8 倍进入内核`),rb([`Buttons`],`↶ ↷ turn · Core / Surface · Day / Night · Rebirth · Clear links`,`↶ ↷ 旋转 · 内核 / 表层 · 切换昼夜 · 解构重组 · 清除连线`)],[rb([`Hold bell`],`Hold the bell and move to steer; release to glide`,`按住伞盖移动引导游动，松开滑行`),rb([`Sweep`],`Cross the bright strands to play; press one and pull sideways for a higher note`,`划过亮触须弹奏，按住侧拉音更高`),rb([`Hover`],`Move through the water to stir; rest on an empty spot about 0.4 s to gather the lights`,`在水中移动带出水流；停在空白处约 0.4 秒聚拢绿光`),rb([`Scroll`],`Zoom (touch: pinch)`,`缩放（触屏：双指捏合）`),rb([`Buttons`],`Breathing pulse · Change depth · Light tide`,`呼吸脉冲 · 切换深浅海 · 光潮`)]],ab=[[rb([`J`,`L`],`Turn the flower`,`旋转花朵`),rb([`+`,`−`],`Zoom`,`缩放`),rb([`F`,`B`],`Close into a mercury orb · bloom`,`收拢成银珠 · 绽放`),rb([`W`],`Scatter and reform`,`散开重组`),rb([`0`],`Reset view`,`重置视角`)],[rb([`J`,`L`],`Turn the globe`,`旋转地球`),rb([`+`,`−`],`Zoom`,`缩放`),rb([`0`],`Reset view`,`重置视角`)],[rb([`1`,`–`,`5`],`Play the five strands`,`弹奏五根触须`),rb([`G`],`Gather lights · press again to feed`,`聚灵，再按一次喂食`),rb([`B`],`Breathing pulse`,`呼吸脉冲`),rb([`F`],`Deep-sea night / shallow day`,`深海夜 / 浅海`),rb([`W`],`Light tide at full resonance`,`满共鸣时释放光潮`),rb([`+`,`−`],`Zoom`,`缩放`),rb([`0`],`Reset view`,`重置视角`)]];for(let[e,t]of nb.entries()){let n=e===0?[`→`]:e===2?[`←`]:[`←`,`→`],r=[`Next world`,`Previous / next world`,`Previous world`][e],i=[`下一世界`,`上一世界 / 下一世界`,`上一世界`][e];t.push(tb(0,`thumbside`,[`Switch world · thumb right → next`,`Switch world · thumb left / right`,`Switch world · thumb left ← previous`][e],[`切换世界 · 拇指向右 → 下一世界`,`切换世界 · 拇指向左 / 向右`,`切换世界 · 拇指向左 ← 上一世界`][e],[`Make a fist with one hand and stretch the thumb out to the right. Hold for a moment to go to the next world.`,`Make a fist with one hand and stretch the thumb out sideways, then hold: right goes to the next world, left to the previous one.`,`Make a fist with one hand and stretch the thumb out to the left. Hold for a moment to go back to the previous world.`][e],[`单手握拳，拇指向右侧伸出，稳住片刻，进入下一世界。`,`单手握拳，拇指向侧面伸出并稳住片刻：向右进入下一世界，向左回到上一世界。`,`单手握拳，拇指向左侧伸出，稳住片刻，回到上一世界。`][e])),ib[e].push(rb(n,r+` · bottom right`,i+` · 右下角`)),ab[e].push(rb(n,r,i))}var ob={Drag:`拖动`,Hover:`悬停`,Click:`点击`,"Click ×2":`连点两下`,Scroll:`滚轮`,"Hold bell":`按住伞盖`,Sweep:`划过`,Buttons:`按钮`},sb=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`);function cb(e,t,n){if(!e)return;let r=nb[t]||[];e.innerHTML=eb.map((e,t)=>{let i=r.filter(e=>e.g===t);return i.length?`<h3>${sb(e[n?`zh`:`en`])}</h3>`+i.map(e=>`<div class="gi"><svg viewBox="0 0 64 56" aria-hidden="true">${T6[e.icon]()}</svg><div><b>${sb(e.name[n?`zh`:`en`])}</b><span>${sb(e.desc[n?`zh`:`en`])}</span></div></div>`).join(``):``}).join(``)}function lb(e,t){let n=t?`zh`:`en`,r=e=>e===`–`?`<i>–</i>`:`<kbd>${sb(t&&ob[e]||e)}</kbd>`;return`<dl class="km">`+e.map(e=>`<dt>${e.keys.map(r).join(``)}</dt><dd>${sb(e.t[n])}</dd>`).join(``)+`</dl>`}var ub=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]],db={"Liquid Couture":`#d9ff43`,Gaia:`#a6e6ff`,Lumina:`#d3baff`};function fb(e,t=db[`Liquid Couture`]){let n=e.getContext(`2d`);function r(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=96;let i=r.getContext(`2d`);return i.fillStyle=i.shadowColor=e,i.shadowBlur=n*3,i.beginPath(),i.arc(48,48,t*3,0,2*Math.PI),i.fill(),r}let i=r(`#8fe9ff`,2.4,6),a=r(t,2.7,8),o=!1;function s(){o&&n.clearRect(0,0,e.width,e.height),o=!1}return{draw:function(t,r,c){if(s(),!t.length)return;(e.width!==r||e.height!==c)&&(e.width=r,e.height=c);let l=r/220;for(let e of t){if(e.missing)continue;o=!0;let t=e.screen;n.beginPath();for(let e of ub){n.moveTo(t[e[0]].x*r,t[e[0]].y*c);for(let i=1;i<e.length;i++)n.lineTo(t[e[i]].x*r,t[e[i]].y*c)}n.lineWidth=.85*l,n.strokeStyle=`rgba(234,242,255,.66)`,n.stroke(),n.beginPath();for(let o=0;o<t.length;o++){let s=t[o].x*r,u=t[o].y*c;o===8||e.pinched&&o===4?n.drawImage(e.pinched?a:i,s-16*l,u-16*l,32*l,32*l):(n.moveTo(s+1.12*l,u),n.arc(s,u,1.12*l,0,Math.PI*2))}n.fillStyle=`rgba(240,246,255,.87)`,n.fill()}},clear:s}}var pb=`/morph-interactive-art/assets/vision_wasm_internal-CiXkB9C3.js`,mb=`/morph-interactive-art/assets/vision_wasm_internal-71BQElmk.wasm`,hb=`modulepreload`,gb=function(e){return`/morph-interactive-art/`+e},_b={},vb={},yb=function(e){return e.pathname.endsWith(`.css`)},bb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},xb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=gb(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=yb(i);return bb(_b,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?vb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:hb,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete vb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(vb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Sb={off:[`Enable Camera`,`开启摄像头`],ask:[`Hand tracking runs locally on your device. No video or landmarks are uploaded; anonymous stats only.`,`手势在本地识别，画面不上传，仅做匿名统计。`],allow:[`Continue`,`继续开启`],cancel:[`Cancel`,`取消`],waiting:[`Allow video in your browser`,`请在浏览器中允许视频权限`],loading:[`Loading hand model…`,`正在加载手部模型…`],stop:[`Turn camera off`,`彻底关闭摄像头`],fold:[`Hide preview · tracking stays on`,`隐藏预览，继续识别`],show:[`Show camera preview`,`展开摄像头预览`],live:[`LIVE`,`实时`],tracking:[`Hand detected`,`已识别手部`],seeking:[`Show your hand`,`请将手放入画面`],denied:[`Camera access denied. Allow video in site settings or drag a petal.`,`摄像头权限被拒绝。可在网站设置中允许视频，或拖动花瓣。`],busy:[`Camera busy or unavailable. Close other camera apps or drag a petal.`,`摄像头被占用或无法读取。请关闭其他相机应用，或拖动花瓣。`],missing:[`No camera found. Connect a camera or drag a petal.`,`未找到摄像头。请连接设备，或拖动花瓣。`],model:[`Hand model unavailable. Retry or drag a petal.`,`手部模型加载或运行失败。请重试，或拖动花瓣。`],unsupported:[`Camera unavailable in this browser. Use localhost in Chrome or drag a petal.`,`当前浏览器无法使用摄像头。请在 Chrome 中打开本机地址，或拖动花瓣。`]},Cb=e=>document.getElementById(e),wb=e=>e?.getTracks().forEach(e=>{e.onended=null,e.stop()}),Tb=`morph-lang`,Eb={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{localStorage.setItem(e,t)}catch{}}};(Eb.get(Tb)||`en`)===`zh`&&(document.documentElement.lang=`zh-CN`);var e8=function(e=()=>new(window.AudioContext||window.webkitAudioContext)){let t,n,r,i=!1,a=!1,o=!1,s=new Map,c=new Set,l=[146.83,220,293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880,987.77,1174.66],u=()=>t.currentTime;function d(e,t,n=.035){T3(e,u()),e.setTargetAtTime(t,u(),n)}function f(e,n){let r=t.createGain();return r.gain.value=n,r.connect(e),r}function p(e,n){let r=Math.floor(t.sampleRate*e),i=t.createBuffer(2,r,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<r;e++)t[e]=(Math.random()*2-1)*(n?(1-e/r)**3:1)}return i}let m=null,h=null,g=null,_=0;function v(){return m?Promise.resolve(m):h||(!t||typeof fetch!=`function`||typeof t.decodeAudioData!=`function`?(m={bells:null},Promise.resolve(m)):h=(async()=>{let e=null;try{let n=await fetch(`/morph-interactive-art/audio/gaia/aurora_bells.m4a`);if(!n.ok)throw Error(`http`);let r=await n.arrayBuffer();try{let n=t.decodeAudioData(r);e=n&&typeof n.then==`function`?await n:await new Promise((e,n)=>t.decodeAudioData(r,e,n))}catch{e=await new Promise((e,n)=>t.decodeAudioData(r,e,n)).catch(()=>null)}}catch{e=null}return m={bells:e}})())}function y(){t=e();let i=t.createDynamicsCompressor();i.threshold.value=-19,i.ratio.value=5,i.attack.value=.006,i.release.value=.23;let a=t.createBiquadFilter();a.type=`highpass`,a.frequency.value=130,a.Q.value=.7,a.connect(i),i.connect(t.destination),n=f(a,0);let o=t.createBiquadFilter();o.type=`lowpass`,o.frequency.value=2450,o.Q.value=.4,o.connect(n),r=f(o,.86)}function b(e,n,i=r,a=u()){let o=t.createOscillator(),s=t.createGain(),l=t.createStereoPanner();o.type=`sine`,o.frequency.value=e,l.pan.value=n,s.gain.value=0,o.connect(s).connect(l).connect(i);let d={osc:o,g:s.gain,hz:e};return c.add(d),o.onended=()=>{c.delete(d),o.disconnect(),s.disconnect(),l.disconnect()},o.start(a),d}function x(e=!1){let n=g;if(!n||!t)return;g=null;let r=u();try{n.src.buffer&&n.src.buffer.duration&&(_=(n.offset+(r-n.t0))%n.src.buffer.duration),T3(n.g.gain,r),n.g.gain.setTargetAtTime(0,r,e?.015:.45),n.stopAt=r+(e?.12:2.6),n.src.stop(n.stopAt)}catch{}}function S(e){let n=u(),i=t.createGain(),a=t.createStereoPanner(),o=t.createBiquadFilter();o.type=`lowpass`,o.frequency.value=1500,o.Q.value=.3,i.gain.value=0,a.pan&&(a.pan.value=e);let s,c=0,l=m?.bells;if(l){s=t.createBufferSource(),s.buffer=l,s.loop=!0;let e=l.duration||40;s.loopStart=Math.min(.06,e*.01),s.loopEnd=Math.max(s.loopStart+1,e-.06),c=_>=s.loopStart&&_<s.loopEnd?_:s.loopStart,s.connect(o),s.start(n,c)}else{s=t.createOscillator(),s.type=`sine`,s.frequency.value=293.66;let e=t.createOscillator(),r=t.createGain();e.type=`sine`,e.frequency.value=440,r.gain.value=.5,e.connect(r).connect(o),s.connect(o),s.start(n),e.start(n);let i=s.stop.bind(s);s.stop=t=>{i(t);try{e.stop(t)}catch{}},s.onended=()=>{try{e.disconnect(),r.disconnect()}catch{}}}o.connect(i).connect(a).connect(r);let d={src:s,g:i,p:a,f:o,t0:n,offset:c,stopAt:0},f=s.onended;return s.onended=()=>{f?.();try{s.disconnect(),o.disconnect(),i.disconnect(),a.disconnect()}catch{}},d}function C(){x(!0),s.clear();for(let e of c)d(e.g,0,.012),e.osc.stop(u()+.1)}let w=()=>i&&!a,T=[2,4,5,7,9],E=[4,5,7],D={close:[7,5,4,5],bloom:[4,5,7,9,12,9],scatter:[7,10,8,12,9,11],gather:[9,7,5,4],ribbon:[5,9,7,12],charged:[5,9,7,12],supernova:[4,5,7,9,12,9,7,12,9,7]},O=new Set,k={pulse:[2,5,7],link:[5,9],night:[6,4,1],day:[2,5,7],gatherCore:[4,2,1,0],resolve:[0,2,4,7,9],gravity:[7,10]};return{journey:function(e,n,i=0){if(!w()||i>=4.8)return;let a=u(),o=n?-1:1,s=e?[293.66,440,659.25]:[293.66,369.99,554.37],l=e?[880,659.25,493.88,587.33]:[554.37,739.99,880,1108.73];n&&l.reverse();function d(e,t,n,s,l,u){if(c.size>=23||e<i-.18)return;let d=a+Math.max(0,e-i),f=b(t,u*o,r,d);f.g.setValueAtTime(0,d),f.g.linearRampToValueAtTime(n,d+s),f.g.setTargetAtTime(0,d+s,l),f.osc.stop(d+s+6*l)}if(s.forEach((e,t)=>{let n=.14+t*.18;d(n,e,.038-t*.005,1.44,.6,(t-1)*.34),d(n,e*2.003,.009,1.54,.5,(1-t)*.46)}),l.forEach((e,t)=>{let r=(n?.47:2.67)+[0,.23,.51,.91][t];d(r,e,.048-t*.005,.035,.33,(t-1.5)*.32),d(r+.016,e*2.01,.009,.024,.15,(t-1.5)*.22)}),i>1.8||c.size>=24)return;let f=t.createBufferSource(),m=t.createBiquadFilter(),h=t.createGain(),g=a+(e?2.45:n?3:2)-i;f.buffer=p(4.8,!1),m.type=`bandpass`,m.Q.value=e?.72:1.18,m.frequency.setValueAtTime(n?390:965,a),m.frequency.exponentialRampToValueAtTime(e?610:1310,g),m.frequency.exponentialRampToValueAtTime(n?965:320,g+1.45),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(.035,g-.15),h.gain.linearRampToValueAtTime(e?.135:.072,g),h.gain.setTargetAtTime(0,g+.04,e?.42:.33),f.connect(m).connect(h).connect(r);let _={osc:f,g:h.gain};c.add(_),f.onended=()=>{c.delete(_),f.disconnect(),m.disconnect(),h.disconnect()},f.start(a)},endDepth:function(){for(let e of O)c.has(e)&&(d(e.g,0,.055),e.osc.stop(u()+.31));O.clear()},depth:function(e){for(let e of O)c.has(e)||O.delete(e)},toggle:async function(){if(o)return i;t||(y(),v()),o=!0;try{return!i&&t.state!==`running`&&await Promise.race([Promise.resolve(t.resume?.()).catch(()=>{}),new Promise(e=>setTimeout(e,600))]),(i=!i&&t.state===`running`)&&v(),i||C(),d(n.gain,i?.31:0,i?.12:.012),i}finally{o=!1}},unlock:function(){i&&t&&t.state!==`running`&&Promise.resolve(t.resume?.()).catch(()=>{})},aurora:function(e=0,t=0){if(!w()||!(e>0)){x();return}let n=Math.max(.1,Math.min(1.25,e)),r=u();t=Math.max(-.6,Math.min(.6,t*.6)),g||=S(t);let i=g,a=.16*(m?.bells?1:.35)*(.55+.45*Math.min(1,n));try{T3(i.g.gain,r),i.g.gain.setTargetAtTime(a,r,.32),T3(i.f.frequency,r),i.f.frequency.setTargetAtTime(1500+1100*Math.min(1,n),r,.4),i.p.pan&&(T3(i.p.pan,r),i.p.pan.setTargetAtTime(t,r,.5))}catch{}},crystal:function(e,t=0,n=!1){if(w()&&k[e])for(let[i,a]of k[e].entries()){if(c.size>=18)break;let o=u()+i*(e===`link`?.19:e===`pulse`?.035:.11),s=b(n&&l[a]<290?l[a]*2:l[a],Math.max(-.85,Math.min(.85,t*(i?-1:1))),r,o);s.g.setValueAtTime(0,o),s.g.linearRampToValueAtTime((e===`gravity`?.038:.101)/(1+.35*i),o+.042),s.g.setTargetAtTime(0,o+.05,.34),s.osc.stop(o+2.2)}},strike:function(e=0,t=0){if(!w()||s.has(e)||c.size>24)return;let n=u(),r=s.size?5:2,i=[r,r+2,r+5,r+7].map((e,r)=>{let i=b(l[e],Math.max(-.92,Math.min(.92,t+(r-1.5)*.075))),a=i.osc.frequency;return r>=2&&(a.setValueAtTime(i.hz*(r===2?.81:.92),n),a.exponentialRampToValueAtTime(i.hz,n+.075)),i.g.setValueAtTime(0,n),i.g.linearRampToValueAtTime([.16,.055,.21,.044][r],n+(r===2?.014:.028)),i.g.setTargetAtTime(r<2?.023:0,n+.037,r===2?.075:.17),i});s.set(e,{bank:i,last:-1})},release:function(e=0,t=!1){let n=s.get(e);if(!n)return;s.delete(e);let r=u();for(let[e,{osc:i,g:a,hz:o}]of n.bank.entries())d(i.frequency,o,.08),T3(a,r),t?a.setTargetAtTime(0,r,.025):(a.linearRampToValueAtTime([.125,.036,.06,.016][e],r+.033+e*.018),a.setTargetAtTime(0,r+.044+e*.018,.24-.036*e)),i.stop(r+(t?.18:1.5))},tension:function(e,t=0){let n=s.get(t);if(w()&&n&&(e=Math.max(0,Math.min(1,e)),!(Math.abs(e-n.last)<.008))){n.last=e;for(let t=0;t<2;t++){let{osc:r,hz:i,g:a}=n.bank[t];r.frequency.setTargetAtTime(i*(1+e*(t?.008:.004)),u(),.1),a.setTargetAtTime(.023+e*(t?.075:.045),u()+.058,.115)}}},space:function(){},cue:function(e){if(!w())return;let t=e===`scatter`,n=e===`ribbon`||e===`charged`,i=t?.061:e===`gather`?.058:n?.085:.155;for(let[a,o]of D[e].entries()){if(c.size>=22)break;let e=u()+a*i,s=b(l[o],.52*Math.sin(a*2),r,e);s.g.setValueAtTime(0,e),s.g.linearRampToValueAtTime(t?.046:n?.07:.109,e+(t?.027:n?.05:.095)),s.g.setTargetAtTime(0,e+(t?.031:n?.06:.105),t?.16:n?.2:.36),s.osc.stop(e+(n?1.05:2.15))}},pluck:function(e=0,t=0,n=1,i=0){if(!w()||c.size>22)return;let a=u(),o=l[T[Math.max(0,Math.min(4,Math.round(e)))]]*2**(Math.max(0,Math.min(12,i||0))/12),s=Math.max(.3,Math.min(1,n||1));for(let[e,n,i,l]of[[1,.15*s,.72,`sine`],[2,.048*s,.4,`triangle`],[3,.02*s,.24,`sine`]]){if(c.size>25)break;let s=b(o*e,Math.max(-.9,Math.min(.9,t+(e-1)*.09*Math.sign(t||1))),r,a);s.osc.type=l,s.g.setValueAtTime(0,a),s.g.linearRampToValueAtTime(n,a+.009),s.g.setTargetAtTime(0,a+.014,i*.34),s.osc.stop(a+i*2.3+.1)}},burst:function(){if(!w()||c.size>18)return;let e=u(),t=b(520,-.06,r,e);t.osc.type=`triangle`,t.osc.frequency.setValueAtTime(540,e),t.osc.frequency.exponentialRampToValueAtTime(300,e+.11),t.g.setValueAtTime(0,e),t.g.linearRampToValueAtTime(.085,e+.006),t.g.setTargetAtTime(0,e+.024,.045),t.osc.stop(e+.34);for(let[t,n]of[4,5,7,9,12,9,7,12].entries()){if(c.size>24)break;let i=e+.008+t*.017,a=b(l[n],.45*Math.sin(t*1.9),r,i);a.g.setValueAtTime(0,i),a.g.linearRampToValueAtTime(.04,i+.007),a.g.setTargetAtTime(0,i+.012,.06),a.osc.stop(i+.36)}},tier:function(e=0,t=0){if(!w()||c.size>23)return;let n=u(),i=l[E[Math.max(0,Math.min(E.length-1,Math.round(e)))]],a=b(i,Math.max(-.7,Math.min(.7,t)),r,n);a.g.setValueAtTime(0,n),a.g.linearRampToValueAtTime(.05,n+.012),a.g.setTargetAtTime(0,n+.018,.075),a.osc.stop(n+.5);let o=b(i*2,t*.4,r,n);o.g.setValueAtTime(0,n),o.g.linearRampToValueAtTime(.016,n+.008),o.g.setTargetAtTime(0,n+.013,.055),o.osc.stop(n+.38)},silence:function(){t&&(C(),d(n.gain,0,.015),a=!0)},resume:function(){a=!1,i&&t.state!==`running`&&Promise.resolve(t.resume?.()).catch(()=>{}),i&&d(n.gain,.31,.17)},get enabled(){return i}}}(),t8=document.querySelector(`.sound`),n8=!1,r8=null,i8=()=>e8.enabled||!n8;function a8(){let e=document.documentElement.lang!==`en`,t=i8(),n=t?e?`声音开`:`Sound on`:e?`声音关`:`Sound off`;t8.querySelector(`span`).textContent=n,t8.setAttribute(`aria-pressed`,String(t)),t8.setAttribute(`aria-label`,n)}function o8(){n8||(e8.enabled?e8.unlock():r8||=e8.toggle().catch(()=>!1).then(()=>{r8=null,a8()}))}for(let e of[`touchend`,`click`,`pointerup`,`keydown`])window.addEventListener(e,o8,!0);t8.onclick=async()=>{try{r8&&await r8;let e=!e8.enabled;await e8.toggle(),n8=!e,a8()}catch{t8.title=`Sound unavailable / 声音不可用`}};var s8,c8=e=>document.querySelector(e),l8=c8(`#scene`),u8=c8(`aside`),d8=[{en:`Liquid Couture`,zh:`液态银花`},{en:`Gaia`,zh:`水晶地球`},{en:`Lumina`,zh:`流光水母`}],$=0;function f8(e){document.documentElement.lang=e?`zh-CN`:`en`;let t=d8[$],n=c8(`#worldTitle`);n.dataset.en=t.en,n.dataset.zh=t.zh,document.querySelectorAll(`[data-en]`).forEach(t=>t.textContent=e?t.dataset.zh:t.dataset.en),s8?.(),a8();for(let t of document.querySelectorAll(`#langList [data-lang]`))t.setAttribute(`aria-current`,String(t.dataset.lang===`zh`===e));cb(c8(`#gestureList`),$,e),function(e,t,n){e&&(e.innerHTML=lb(ib[t]||[],n))}(c8(`#mouseList`),$,e),function(e,t,n){e&&(e.innerHTML=lb(ab[t]||[],n))}(c8(`#keyList`),$,e)}function p8(){let e=document.documentElement.lang!==`en`;document.body.dataset.world=String($),c8(`#left`).disabled=$===0,c8(`#right`).disabled=$===d8.length-1,c8(`#stage`).textContent=String($+1).padStart(2,`0`)+` / 03`;let t=c8(`#worldTitle`),n=d8[$];t.dataset.en=n.en,t.dataset.zh=n.zh,document.querySelectorAll(`#mouseHelp [data-world]`).forEach(e=>{e.hidden=!e.dataset.world.split(`,`).includes(String($))}),f8(e)}c8(`#language`).onclick=()=>function(e){c8(`#language`).setAttribute(`aria-expanded`,String(e)),c8(`#langList`).classList.toggle(`open`,e),c8(`#langList`).inert=!e}(c8(`#language`).getAttribute(`aria-expanded`)!==`true`);for(let e of document.querySelectorAll(`#langList [data-lang]`))e.onclick=()=>{let t=e.dataset.lang===`zh`;Eb.set(Tb,t?`zh`:`en`),f8(t)};function m8(e){u8.hidden=!e,c8(`#menu`).setAttribute(`aria-expanded`,String(e))}c8(`#menu`).onclick=()=>m8(u8.hidden),window.addEventListener(`pointerdown`,e=>{u8.hidden||u8.contains(e.target)||c8(`#menu`).contains(e.target)||(m8(!1),e.target.closest?.(`button,a,input,label`)||e.stopPropagation())},!0),window.onkeydown=e=>{e.key===`Escape`&&m8(!1)},c8(`#full`).hidden=!document.fullscreenEnabled,c8(`#full`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{c8(`main`).textContent=`Fullscreen unavailable / 无法全屏`,setTimeout(()=>{c8(`main`).textContent=``},3e3)}};var h8=l8.getContext(`webgl2`,{alpha:!0,antialias:!0,powerPreference:`high-performance`});if(!h8)c8(`main`).textContent=`WebGL 2 unavailable / 请检查浏览器图形加速`;else{let e=new E1({canvas:l8,context:h8,alpha:!0}),t=new rf(0,1672,0,-941,1,4e3);t.position.z=1800;let r=[function(e,t,r,i){let a=new la,c=vv(h0),l=new ea,u=new ea;u.position.set(-570,570,0),l.add(u),u.add(...c),a.add(l);let d=wv(u),f=iv(c,t),p=dy(u),m=gy(a),h=`IDLE`,g=null,_=0,v=0,y=0,b=0,x=0,S=!1,C=99,w=0,T=0,E=0,D=!1,O=0,k=!1,A=0,j=0,M=0,N=0,P=!1,F=null,I=new Map,ee=new Map,L=new Map,R=new X(570,-570,0),z={x:0,y:0,z:0,amount:0},B=new X,te=new X,V=new X,ne=new X,re=new X,ie=()=>globalThis.innerWidth||1280,ae=()=>globalThis.innerHeight||720;function oe(e){if(!(e<=0||v>=1)){for(b=0,v=Math.min(1,v+e);y<3&&v>=.25*(y+1);)t.tier?.(y),y++;v>=1&&!S&&(S=!0,t.cue?.(`charged`))}}function se(e){C=0,w=e}function ce(t,n){return n.set(t.x*2-1,1-t.y*2,.5).unproject(e),n.z=360,n}function le(){let t=[];u.updateWorldMatrix(!0,!1);for(let n of d.stamens)re.copy(n.group.position).add(n.localTip),u.localToWorld(re),re.project(e),t.push({x:(re.x+1)*.5,y:(1-re.y)*.5});return t}let ue=Math.PI*2,de=1.1;function fe(){L.clear(),k=!1,A=0,j=0,P=!1,N=0,M=0,F=null}function pe(e,t,n,r){return e?(P&&(P=!1,U=Se),k=!0,A=0,j=0,N=1,M=t,F=r,G(e,!0),!0):!1}function me(){if(!k)return;let e=0;for(let t of L.values())if(t.live&&Math.abs(t.debt)>1e-4){let n=W(t.debt,-ue,ue);U+=n,e+=Math.abs(n)}let t=M;k=!1,M=0,F=null;let n=1.15+e,r=Se+W(U-Se,-n,n);U=Math.round(r/ue+t*.1)*ue,Math.abs(U-Se)>.0012?(P=!0,N=1):(Se=U,P=!1,N=0);for(let e of L.values())e.live=!1,e.arc=0,e.rawArc=0,e.debt=0,e.reverse=0,e.peak=0,e.last=e.prev=e.rawPrev=e.smooth=null}function he(e,t){return{type:e,recent:[],last:null,prev:null,rawPrev:null,smooth:null,arc:0,rawArc:0,peak:0,debt:0,reverse:0,live:!1,everLive:!1,plucked:!1,liveSign:0,time:t,lastTurn:t,lastMove:t}}function ge(e){e&&e.type===`hand`&&!e.everLive&&!e.plucked&&e.peak>=de*.5&&e.peak<de&&s(`circle_abort`)}function _e(e,t,n){if(t.type===`hand`&&(D||ye.some(e=>e.held)||f.active)||k&&F!==null&&F!==e)return!1;let r=ie(),i=ae(),a=n.x*r,o=n.y*i,s=t.type===`hand`?Math.max(6,Math.min(r,i)*.016):Math.max(1.4,Math.min(r,i)*.0024),c=Math.max(170,Math.min(r,i)*.32),l=performance.now(),u=Math.max(0,l-t.time);t.live||(u>950?(ge(t),t.arc=0,t.rawArc=0,t.peak=0,t.prev=t.rawPrev=t.smooth=null):(t.arc*=Math.exp(-Math.min(80,u)/(t.type===`hand`?2400:760)),t.rawArc*=Math.exp(-Math.min(80,u)/3040))),t.time=l;let d=1/0,p=0,m=!0;if(t.type===`hand`){let e=Math.min(r,i);for(p=e*.024,t.recent.push({x:a,y:o,time:l});l-t.recent[0].time>460;)t.recent.shift();let n=a,s=a,c=o,u=o;for(let e of t.recent)n=_y(n,e.x),s=vy(s,e.x),c=_y(c,e.y),u=vy(u,e.y);d=Math.hypot(s-n,u-c),m=d>=e*.042;let f=l-t.recent[0].time>322;if(t.live&&f&&d<p)return me(),!1;if(!t.live&&(P||f&&d<p))return t.arc=0,t.rawArc=0,t.peak=0,t.prev=t.rawPrev=t.smooth=null,t.last={x:a,y:o},t.lastMove=l,!1}if(!t.last)return t.last={x:a,y:o},t.lastMove=l,!1;let h=a-t.last.x,g=o-t.last.y,_=Math.hypot(h,g);if(_<s)return!1;if(_>c)return t.prev=null,t.rawPrev=null,t.smooth=null,t.arc=0,t.rawArc=0,t.debt=0,t.reverse=0,t.last={x:a,y:o},t.lastMove=l,!1;t.live&&d>=p&&(A=0,j=0);let v={x:h/_,y:g/_};if(!t.live&&t.rawPrev&&t.rawPrev.x*v.x+t.rawPrev.y*v.y<-.88)return t.arc=0,t.rawArc=0,t.peak=0,t.prev=v,t.rawPrev=v,t.smooth=v,t.last={x:a,y:o},t.lastMove=l,!1;if(!t.live&&t.rawPrev){let e=Math.atan2(t.rawPrev.x*v.y-t.rawPrev.y*v.x,t.rawPrev.x*v.x+t.rawPrev.y*v.y);Math.abs(e)<=2.78&&(t.rawArc+=W(e,-1.45,1.45)*(t.prev?1:1.5))}t.rawPrev=v;let y=v;if(t.smooth){let e=t.smooth.x*.28+v.x*.72,n=t.smooth.y*.28+v.y*.72,r=Math.hypot(e,n)||1;y={x:e/r,y:n/r}}if(t.smooth=y,!t.prev)return t.prev=y,t.last={x:a,y:o},t.lastMove=l,!1;let b=t.prev.x*y.y-t.prev.y*y.x,x=t.prev.x*y.x+t.prev.y*y.y,S=Math.atan2(b,x);if(t.prev=y,t.last={x:a,y:o},t.lastMove=l,Math.abs(S)>2.78)return t.live||(t.arc=0),!1;let C=!1,w=t.live?.002:.004;if(Math.abs(S)>=w){let n=+W(S,-1.45,1.45),r=Math.sign(n),i=t.type===`pointer`?.16:de;if(!t.live){t.arc+=n,t.peak=Math.max(t.peak,Math.abs(t.arc)),t.lastTurn=l;let a=Math.sign(t.arc);if(Math.abs(t.arc)>=i&&a===r&&m){t.live=!0,t.everLive=!0,t.peak=0,t.liveSign=a,t.debt=(Math.sign(t.rawArc)===a&&Math.abs(t.rawArc)>Math.abs(t.arc)?W(t.rawArc,-ue,ue):t.arc)-n;let r=n,i=Math.sign(t.debt)*Math.min(Math.abs(t.debt),Math.abs(n)*.65);t.debt-=i,r+=i,C=pe(r,a,l,e)}}else if(t.lastTurn=l,r===t.liveSign){t.reverse*=.5;let r=n;if(Math.abs(t.debt)>1e-4){let e=Math.sign(t.debt)*Math.min(Math.abs(t.debt),Math.abs(n)*.62);t.debt-=e,r+=e}C=pe(r,t.liveSign,l,e)}else t.reverse+=n,Math.abs(t.reverse)>=(t.type===`pointer`?i:.56)*.82?(t.liveSign=r,t.debt=t.reverse-n,t.reverse=0,C=pe(n,r,l,e)):(A=0,j=0)}return C}function ve(n){let r=Tv(e,c,d.objects),i=by(u),a=E0(r,e),s=new X,l=new X,f=new X,p=null,m=null,h=null,g=!1,_=-1;function v(e){e||(a.clear(),h=null),m=e,g=!0}function y(t,r){if(!n)return;if(!t){n.hidden||(n.hidden=!0,n.classList.remove(`pinched`));return}f.copy(t).project(e);let i=(f.x+1)*innerWidth*.5,a=(1-f.y)*innerHeight*.5;n.style.transform=`translate3d(`+i+`px,`+a+`px,0)`,n.hidden&&=!1,n.classList.contains(`pinched`)!==r&&n.classList.toggle(`pinched`,r)}let b={id:null,grab:function(e){let t=typeof b.id==`number`&&h?r.lock(e,a.choose(e,performance.now(),!0)):r.lock(e);if(!t||t.uv.x<.14||t.object.userData.motion.held)return r.unlock(),v(null),!1;for(let e of ye)e!==b&&e.detach(t.object);return k&&me(),P=!1,L.clear(),rt(),t.object.worldToLocal(t.point),p=t,v(null),t.object.userData.grip(t),o(`petal_pull`),ye.every(e=>e.held)&&o(`dual_pull`),!0},move:function(e){p&&r.displacement(e,s)&&p.object.userData.motion.aim(s)},release:function(){p&&p.object.userData.motion.offset.length()>140&&oe(.08),p?.object.userData.motion.release(),r.unlock(),v(null)},hover:v,refresh:function(e){(g&&(!m||!h||e===0||e-_>=.041)||m&&e-_>.125)&&(_=e,h=m?a.choose(m,performance.now()):null,g=!1);let n=p?.object.userData.motion,r=n?.offset.length()||0;p&&(l.copy(p.point).add(n.offset),l.z+=yy(0,150,r)*48*Math.cos(Se)**2,n.held?t.tension(r/n.limit,b.id):r===0&&(p=null)),i(p,l,r),y(n?.held?p.object.localToWorld(l):h?.point,!!n?.held)},detach(e){p?.object===e&&(p=null)},get held(){return!!p?.object.userData.motion.held},get name(){return p?.object.name??null},get hovered(){return h?.object.name??null},get candidate(){return h?.object.userData.motion.held?null:h},get distance(){return p?.object.userData.motion.offset.length()??0}};return b}let ye=[ve(r),ve(i)];function be(e){return ye.find(t=>t.id===e)}function H(e){let t=be(e)??ye.find(e=>e.id===null)??ye.find(e=>!e.held);return t&&(t.id=e),t}function xe(e,t){if(e)f.active||H(t??0)?.hover(e);else for(let e of ye)(t==null||e.id===t)&&(e.hover(null),e.held||(e.id=null))}let Se=0,Ce=0,we=1,Te=1,Ee=0,U=0,et=1,tt=1,nt=!1,W=rr.clamp;function rt(){P||(U=Se),et=we,tt=Te}function G(e,t=!1){e&&o(`rotate`,!0),t?U+=W(e,-1.6,1.6):(P=!1,U=Se+W(U-Se+e,-.68,.68))}let it=!1,at,ot=1,K=!1,st=!1;function ct(n){let r;if(k||P){let e=k?11:7,t=k?9.5:6.5,i=Math.exp(-e*n),a=W(Se-U,-2*t/e,2*t/e),o=Se-a,s=(Ce+e*a)*n,c=o+(a+s)*i;Ce=W((Ce-e*s)*i,-t,t),r=W(c-Se,-t*n,t*n)}else{let e=n*(N>.02?14:3.6);r=W((U-Se)*(1-Math.exp(-n*18)),-e,e),Ce=r/(n||1)}if(Se+=r,N>0&&(N*=Math.exp(-n*3.6)),P&&Math.abs(U-Se)<.0015&&Math.abs(Ce)<.05?(Ce=0,Se=U,P=!1,N=0,M=0):!k&&!P&&Math.abs(U-Se)<6e-4&&(Se=U),it){let e=Math.log(et/we)*-Math.expm1(-n/.042);we*=Math.exp(W(e,-n*1.65,n*1.65))}else we+=(et-we)*(1-Math.exp(-n*15));let i=W((tt-Te)*8,-1.65,1.65);Ee+=(i-Ee)*(1-Math.exp(-n*22));let a=Te;n>0&&(Te+=Ee*n),((tt-Te)*(tt-a)<=0||Math.abs(tt-Te)<3e-4&&Math.abs(Ee)<.004)&&(Te=tt,Ee=0),Te=W(Te,0,1);let o=Math.max(yy(0,.35,1-we),1-Te,yy(0,1,1-Math.cos(Se))),s=(e.left+e.right)/2,c=(e.top+e.bottom)/2;l.position.set(570+(s-570)*o,-570+(c+570)*o-(1-Te)*136-46*yy(0,.35,1-we),0),l.rotation.y=Se,l.scale.setScalar(we),t.space(lt,we,r/(n||1))}let lt=0,ut=0,dt=1;return{scene:a,update:function(n,r){let i=h===`AIMING`;i?dt=0:dt+=((ye[0].held||ye[1].held?0:1)-dt)*(1-Math.exp(-8*r)),lt+=(n-ut)*dt,ut=n,e.position.x=3.3*Math.sin(.47*lt),e.position.y=4.6*Math.sin(.56*lt),e.updateMatrixWorld(),ct(r),(b=D?0:b+r)>5&&v<1&&(v=Math.max(0,v-.028*r)),x+=(v-x)*(1-Math.exp(-r*6));let a=1-yy(0,.38,Te);if(st?Te>.42&&(st=!1):(a>.72&&(K=!0),K&&ot<.16&&Te>=.16&&(K=!1,p.burst(1)&&(E++,o(`burst`,!1,at),t.burst?.(),oe(.1),se(1.05)))),ot=Te,p.update(r,n,a),C+=r,T=C<.95?w*(1-C/.95)**1.25:0,D&&ee.size===2){let[e,t]=[...ee.values()];ce(e,B),ce(t,te),m.setTargets(B,te),O=Math.max(O,Math.hypot(B.x-te.x,B.y-te.y))}m.update(r,n);let s=0;if(D&&m.visible){m.midpoint(V),u.updateWorldMatrix(!0,!1),ne.copy(V),u.worldToLocal(ne);let e=ne.x-R.x,t=ne.y-R.y,n=(ne.z-R.z)*.35,i=1/Math.max(1,Math.hypot(e,t,n)/240),a=1-Math.exp(-r*11);z.x+=(e*i-z.x)*a,z.y+=(t*i-z.y)*a,z.z+=(n*i-z.z)*a,s=.24}z.amount+=(s-z.amount)*(1-Math.exp(-r*8));let _=f.advance(r),y=f.pulse,S=p.pulse,M=z.amount>.0015?z:null;for(let e of c){e.userData.update(n,r,Te,y,i&&!f.active,M);let t=e.material.uniforms;t.charge&&(t.charge.value=x,t.echo.value=T,t.echoCenter.value.set(l.position.x,l.position.y),t.echoR.value=22+C*620,t.echoW.value=26+C*62)}k&&(A+=r,++j>=2&&A>.36&&me()),d.update(n,Te,_,{dt:r,burst:S});for(let e of ye)e.refresh(n);let N=ye[0].candidate??ye[1].candidate;if(g&&g.object!==N?.object&&(g.object.material.uniforms.preview.value.z=0),g=N){let e=g.object.material.uniforms.preview.value;e.set(g.uv.x,g.uv.y,1-(1-e.z)*Math.exp(-r*32))}},setIntent:function(e){e!==h&&(e!==`AIMING`&&(L.clear(),k&&me()),P||N>.02||e!==`AIMING`&&e!==`ZOOM`&&e!==`READY`&&e!==`BLOOM`||(U=Se),e===`AIMING`&&rt(),h=e)},get intent(){return h},rotate:G,magnify:function(e,t=!1){it=t;let n=W(et*e,.65,2.2);Math.abs(n-et)>.002&&o(`zoom`,!0),et=n},blossom:function(e){at=n,(tt=W(e,0,1))<.12&&!nt&&(o(`close`),t.cue(`close`),nt=!0,oe(.07)),tt>.78&&nt&&(o(`bloom`),t.cue(`bloom`),nt=!1,oe(.07))},reset:function(){it=!1,f.clear(),U=0,Ce=0,Se=Math.atan2(Math.sin(Se),Math.cos(Se)),tt=et=1,Ee=0,nt=!1,K=!1,ot=1,st=!0,ee.clear(),D=!1,m.clear(),I.clear(),P=!1,k=!1,fe(),v=x=0,y=0,S=!1,b=0,C=99,z.amount=0,z.x=z.y=z.z=0},freeze:rt,scatter:function(e,t=!1){let n=!!t&&v>=1;return ye.some(e=>e.held)||Te<.86||D||!f.start(e,n)?!1:(o(n?`supernova`:`scatter`),xe(null),rt(),n&&(v=0,y=0,S=!1,b=0,se(1.25)),!0)},get busy(){return f.active},get superbusy(){return f.active&&f.isSuper},cancelFlight:f.clear,get opening(){return Te},get pose(){return{angle:Se,zoom:we,bloom:Te,open:tt}},grab:function(e,t=0){return!f.active&&!!H(t)?.grab(e)},move:function(e,t=0){be(t)?.move(e)},release:function(e=0){be(e)?.release()},hover:xe,surfaces:c,ornaments:d,unfold(){K=!1,st=!0,tt=1},pluckStamen:function(e,n=0,r=performance.now()){if(!e||f.active||ye.some(e=>e.held))return I.delete(n),!1;let i=ie(),a=ae(),s=le(),c=Math.max(26,Math.min(42,Math.min(i,a)*.045)),l=-1,u=c;for(let t=0;t<s.length;t++){let n=Math.hypot((e.x-s[t].x)*i,(e.y-s[t].y)*a);n<u&&(u=n,l=t)}return l<0?(I.delete(n),!1):(I.get(n)===l||(I.set(n,l),d.pluck(l),t.pluck?.(l,(s[l].x-.5)*1.6,.9),oe(.11),_++,o(`stamen`),se(.72)),!0)},pluckReset:function(e){if(e)for(let t of e)I.delete(t);else I.clear()},ribbonDown:function(e,n){if(!n||f.active||ye.some(e=>e.held))return!1;if(ee.set(e,{x:n.x,y:n.y}),ee.size===2&&!D){let[e,n]=[...ee.values()];D=!0,O=0,o(`ribbon`),fe(),m.start(ce(e,B),ce(n,te)),t.cue?.(`ribbon`),se(.55),oe(.08)}return!0},ribbonMove:function(e,t){let n=ee.get(e);n&&t&&(n.x=t.x,n.y=t.y)},ribbonUp:function(e){ee.has(e)&&(ee.delete(e),D&&ee.size<2&&(D=!1,m.release(),O>150&&oe(.12)))},circleDown:function(e,t){return!t||D||ye.some(e=>e.held)?!1:(L.set(e,he(`pointer`,performance.now())),!0)},circleMove:function(e,t){if(!t||D)return;let n=L.get(e);n||(n=he(`pointer`,performance.now()),L.set(e,n)),_e(e,n,t)},circleUp:function(e,t=!1){let n=L.get(e);n&&(t?n.plucked=!0:ge(n),L.delete(e),k&&(F===null||F===e)&&me())},circleReset:function(e){if(e){for(let t of e)L.delete(t);k&&(F===null||e.includes(F))&&me()}else fe()},indexCircle:function(e,t){if(!t)return`none`;if(D||ye.some(e=>e.held)||f.active)return L.delete(e),`none`;let n=performance.now(),r=L.get(e);return r&&r.type===`hand`||(r=he(`hand`,n),L.set(e,r)),_e(e,r,t),`blank`},circleLocked:function(){return!1},circleEngaged:function(){return k},circleRecent:function(){return k},get charge(){return v},get charged(){return v>=.999},get plucks(){return _},get ribbonActive(){return D},get circling(){return k},get circleDir(){return k?M:0},get circleSettling(){return P},get ribbonOpacity(){return m.opacity},get orbLevel(){return p.level},get burstAge(){return p.age},get burstCount(){return E},get echoStrength(){return T},get stamenTips(){return le()},get selected(){return ye[0].name??ye[1].name},get locks(){return ye.map(e=>e.held?e.name:null)},get distance(){return vy(ye[0].distance,ye[1].distance)},get hovered(){return ye[0].hovered??ye[1].hovered}}}(t,e8,c8(`#tip1`),c8(`#tip2`)),function(e,t){let n=new la,r=new ea,i=new ea;n.add(r),r.add(i);let a=t2(i.quaternion),s=_2(i),c=r2(n,r,h0(.05,.27,0)),l=new ea;i.add(l);let u=m2(l,s.uniforms,t),d=a2(i),f=0,p=0,m=!1,h=0,g=(e,t,n)=>rr.smoothstep(e,t,n);function _(){return k||z||p>0?!1:(oe(),x.reset(),o(`rebirth`),f=0,z=!0,m=!1,p=7,t.crystal?.(`gatherCore`),!0)}function v(e,n,r){p=Math.max(0,p-n),z&&((f+=n)>=2.85&&!m&&(t.crystal?.(`resolve`),m=!0),f>=4.65&&(f=0,z=!1,ae()));let i=g(f,.62,2.16)-g(f,2.56,4.62),a=g(f,0,.53)-g(f,.53,1.36);h=(1-r)*g(B,1.8,2.39)*(1-g(f,0,.64)+g(f,4.06,4.65)),s.uniforms.fracture.value=i,s.uniforms.collapse.value=a,s.uniforms.inside.value=h,l.visible=i<.08,d(e,Math.max(h,i))}let y=new X,b=new ir,x=o2(),S=0,C=0,w=``,T=0,E=()=>T2(25/r.scale.x,15,52);function D(){z||k||x.dual||(o(`day_night`),C=1-C,M(C?`night`:`day`,1.65),t.crystal?.(C?`night`:`day`))}let O=0,k=null,A=``,j=0;function M(e,t=1.3){A=e,j=O+t}function N(t){let n=(t.x-.5)*(e.right-e.left)/r.scale.x,i=(.5-t.y)*(e.top-e.bottom)/r.scale.x-15/B;return y.set(n,i,0)}function P(e){let t=N(e),n=377**2-t.lengthSq();return n<0?null:(t.z=Math.sqrt(n),t.normalize().applyQuaternion(b.copy(i.quaternion).invert()))}let F=null;function I(){F!==null&&(F=null,t.aurora?.(0))}function ee(e){let n=e.point,r=performance.now()/1e3;if(F&&F.id===e.id){let e=r-F.t,i=n.x-F.x,a=n.y-F.y,o=Math.hypot(i,a);if(e>.004&&e<.24){let r=o/e;o>=.0011&&r>=.02?t.aurora?.(Math.max(.1,Math.min(1.25,r*.75)),Math.max(-.9,Math.min(.9,n.x*1.8-.9))):t.aurora?.(0)}else e>=.24&&t.aurora?.(0)}F={id:e.id,x:n.x,y:n.y,t:r}}function L(){I(),k=null,x.reset(),c.aim(null),w=``,u.trail.end(),oe()}let R=`IDLE`,z=!1,B=1,te=1,V=!1,ne=1.5,re=0,ie=0;function ae(){ne=0,re=0}function oe(){a.stop(),te=B,ae()}function se(t,n){k||R===`AIMING`||R===`ZOOM`||R===`ROTATING`||z?ae():ne+=t,re+=(+(ne>.9)-re)*(1-b2(-t*2.3));let i=a.advance(t,Math.min(t,n)*re*.024);if(V){let e=Math.log(te/B)*-Math.expm1(-t/.042);B*=Math.exp(T2(e,-t*4.5,t*4.5))}else B+=(te-B)*(1-b2(-t*14));let o=e.right-e.left,s=S2((e.top-e.bottom)/941,o/985);return r.position.set(e.position.x+(e.left+e.right)/2,e.position.y+(e.top+e.bottom)/2+15*s,0),r.scale.setScalar(B*s),i}return{id:`gaia`,scene:n,layers:s,update:function(e,n,r=0){z||(O+=n),F&&performance.now()/1e3-F.t>.16&&I(),s.uniforms.clock.value=O,u.update(O);let i=se(n,e-ie);ie=e,s.uniforms.t.value=e,S+=(C-S)*(1-b2(-n*3.1)),s.uniforms.night.value=S,w&&O>T&&!k&&(c.aim(null),w=``),c.update(e,n),v(e,n,r),t.space?.(e,B,i)},paths:u,space:c,gate:x,sample:function(e,t){if(z||k){x.reset();return}let n=x.sample(e,t);n===`night`&&D(),n===`rebirth`&&_();let r=e[0];!z&&R===`ROTATING`&&e.length===1&&!x.dual&&r.points&&!r.missing&&!r.pinched&&!r.aiming&&!r.count&&r.form?.amount>.7?(a.sample(r,t),ae()):a.active&&a.stop()},toggleNight:D,rebirth:_,get phase(){return f},get inside(){return h},get fracture(){return s.uniforms.fracture.value},get night(){return S},press:function(e){if(z||k||R===`ZOOM`)return;I(),oe();let t=P(e.point);k={stamp:performance.now(),id:e.id,source:e.source,at:O,start:e.point,last:e.point,hit:t?.clone(),moved:!1}},point:function(e){if(z||k||R===`ZOOM`||e.source===`touch`||e.source===`hand`&&(!e.hand?.form?.pointing||e.hand.pinched)){I();return}e.source===`hand`&&oe();let n=w;if(w=c.aim(N(e.point),E()),T=O+.24,w){I(),w===`gravity`&&n!==w&&t.crystal?.(`gravity`,e.point.x-.5),w===`gravity`&&o(`gravity`,!0,e.source),M(w,.48);return}let r=P(e.point);r?(ae(),u.localUp.set(0,1,0).applyQuaternion(b),u.trail.add(r,O)&&o(`aurora`,!0,e.source),M(`aurora`,.45),e.source===`hand`||e.source===`mouse`?ee(e):I()):I()},move:function(t){if(!k||k.id!==t.id||z)return;let n=t.point,i=k;if(Math.hypot(n.x-i.start.x,n.y-i.start.y)>(i.source===`hand`?.054:.009)&&(i.moved=!0),i.moved&&i.source!==`hand`){let t=performance.now(),s=377*r.scale.x;(i.last.x!==n.x||i.last.y!==n.y)&&o(`rotate`,!0,i.source),a.pointer(i.last,n,(e.right-e.left)/s,(e.top-e.bottom)/s,(t-i.stamp)/1e3),i.stamp=t}i.last=n},release:function(e){if(!k||k.id!==e.id)return;let t=k;if(k=null,e.interrupted?oe():t.moved&&t.source!==`hand`&&a.release(),!z&&!e.interrupted&&!t.moved&&t.hit&&O-t.at<.46){let e=u.tap(t.hit,O,(t.start.x-.5)*1.5,t.source!==`hand`);o(`pulse`,!1,t.source),e===`link`&&o(`link`,!1,t.source),M(e)}},cancel:L,surface:P,orbit:i,pivot:r,get hint(){return z?`rebirth`:x.armed?`unfold`:x.dual?`twoFists`:x.single?`holdNight`:O<j?A:u.pending?`pendingLink`:h>.45?`core`:null},rotate:function(e){if(z||k||x.dual||R===`ZOOM`||R===`AIMING`)return!1;ae(),e&&o(`rotate`,!0),a.rotate(T2(e,-.9,.9))},drag:function(e,t=0){z||(ae(),a.rotate(e*4.4,t*3.4))},magnify:function(e,t=!1){if(z||k||x.dual||!Number.isFinite(e)||e<=0)return!1;ae(),V=t;let n=T2(te*e,.65,2.8);Math.abs(n-te)>.002&&o(`zoom`,!0),te<=1.8&&n>1.8&&o(`core`,!0),te=n,a.stop()},reset:function(){z=!1,f=p=0,L(),c.reset(),C=S=0,u.clear(),j=0,a.reset(),te=B=1,R=`IDLE`,ae()},freeze:oe,setIntent:function(e){e!==R&&(e!==`AIMING`&&I(),R===`AIMING`&&u.trail.end(),R===`ZOOM`?(a.stop(),ae()):oe(),R=e)},cancelFlight(){},get intent(){return R},get busy(){return z},get opening(){return 1},get pose(){return{angle:a.angle,zoom:B,bloom:1,tilt:a.tilt}},hasPull:!1,handRotation:!0,tips:[`gaiaRotate`,`gaiaZoom`],baseHint:`gaiaDrag`}}(t,e8),function(e,t){let n=new la,r=new ea;r.position.set(640,-468,0),n.add(r);let i=1,a=v3,s={x:640,y:-468},c=new ea;c.rotation.order=`ZXY`,r.add(c);let l={};for(let e of[`uTime`,`uBeat`,`uWave`,`uNight`,`uGrow`,`uTide`,`uTideR`,`charge`])l[e]={value:0};let u=E2(r,l),d=d4(c,l),f=p4(c,l,C3(310));(function(e,t){let n=new tc(new ou(2,2),new vu({depthWrite:!1,depthTest:!1,uniforms:t,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,.9999,1.);}`,fragmentShader:`
      varying vec2 q;
      uniform float uTime,uNight,uTide;
      float random(float v){return fract(sin(mod(v,1531.)*73.632)*6453.7);}
      float noise(float x){
        float a=floor(x),u=fract(x);
        return mix(random(a),random(a+1.),u*u*(3.-2.*u));
      }
      void main(){
        vec2 p=vec2(q.x,1.-q.y);
        float t=uTime*.065;
        // Light fans out from the broken surface at upper left. The broad
        // penumbra changes more slowly than the bright folds within it.
        float x=(p.x-.34*p.y+.067)/(1.+p.y*.83);
        float caustic=noise(x*17.+.71*t)*.39+noise(x*43.-t)*.29
          +noise(x*103.+1.12*t)*.21+noise(x*286.-.63*t)*.11;
        float wave=sin(x*35.+.58*sin(t*4.+x*11.)+t*1.8);
        float shaftsFine=noise(190.*x+1.45*t)*.6+noise(368.*x-.47*t)*.4;
        float beam=pow(caustic,3.6)*(.76+.24*wave)*(.55+.83*shaftsFine);
        // Fine streaks split and briefly rejoin as the surface moves.
        float ripple=noise(x*52.+noise(12.*x-.49*t)+t*.97);
        beam+=.32*pow(ripple,5.)*shaftsFine*(.72+.28*sin(x*34.+t));
        float haze=exp(-7.*dot(p-vec2(.32,.34),p-vec2(.32,.34)));
        float shafts=beam*exp(-p.y*3.07-21.*(x-.21)*(x-.21));
        float falloff=exp(-p.y*6.-9.*(p.x-.14)*(p.x-.14));
        float waterlight=noise(57.*x+noise(13.*x-t)+t);
        vec3 base=vec3(.0009,.003,.008)+vec3(.013,.053,.104)*haze;
        base+=vec3(.005,.024,.052)*exp(-9.*length(p-vec2(.63,.55)));
        base+=vec3(.34,.68,1.)*shafts*(.74+.56*waterlight);
        base+=vec3(.021,.057,.084)*pow(shaftsFine,3.)*exp(-p.y*3.-18.*(x-.19)*(x-.19));
        base+=vec3(.035,.115,.196)*falloff*(.58+.42*waterlight);
        base+=vec3(.021,.079,.155)*exp(-p.y*2.66-1.75*p.x);
        base=mix(base,vec3(.001,.003,.013)+base*vec3(.26,.18,.29)+vec3(.018,.008,.068)*haze,uNight);
        base+=vec3(.06,.095,.205)*uTide*haze;
        gl_FragColor=vec4(base,1.);
      }`}));n.frustumCulled=!1,n.renderOrder=-20,e.add(n)})(n,l);let p=s3(r,c,d,l,C3(77),f),{tentacles:m}=p,h=[0x9986d8,7850751,0xb8a5fc,0xc3afff,9166335],g=[];for(let e=0;e<5;e++){let t=new Float32Array(222),n=new Float32Array(148),i=[];for(let e=0;e<=_3;e++){let t=e/_3;if(n[e*2*2]=t,n[e*2*2+1]=0,n[(e*2+1)*2]=t,n[(e*2+1)*2+1]=1,e<_3){let t=e*2,n=t+1,r=t+2,a=t+3;i.push(t,r,n,n,r,a)}}let a=new is;a.setIndex(i),a.setAttribute(`position`,new go(t,3).setUsage(an)),a.setAttribute(`uv`,new go(n,2));let o=new vu({uniforms:{uTime:{value:0},uGlow:{value:0},uWave:{value:0},uColor:{value:new sa(h[e])}},vertexShader:y3,fragmentShader:b3,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,blending:2,side:2});o.forceSinglePass=!0;let s=new tc(a,o);s.frustumCulled=!1,s.renderOrder=6,r.add(s),g.push({i:e,geo:a,mat:o,mesh:s,ph:e*1.3,kx:0,ky:0,sx:0,sy:0,svx:0,svy:0,px:0,py:1,strum:-1,glow:0,hitT:.5,held:!1,pull:0,pullT:.5,rel:0,world:new Float32Array(74)})}let _=.6,v=.92,y=[757.53152,272.59294,1044.30831,559.41941,574.07366],b=[577.53138939,545.48066106,523.92678667,514.2432114,517.12815816],x=new X;function S(e,t,n,r){let i=n*.78-t*5.3+e.ph;return r.set(17*c3(i)*t,(21*l3(i*1.25)+10*c3(i-8*t)+5*c3(n*1.49-.6-t*5))*t+c3(t*d3)*3.8*c3(i*1.2-15*t),c3(t*4-n*.66+e.i)*27*t)}let C=g.map(e=>{let t=e.i,n=(t-2)*26,r=446+t*34,i=-325+t*87,a=S(e,1,y[t],x),o=new Y(r-n+v4.baseX+a.x,i+v4.baseY+a.y),s=v*o.length();return{x0:n,x3:r,y3:i,axis:o.normalize(),reach:s,tip:a.clone(),trim:0}});function w(e,t){let n=C[e.i],{axis:r,reach:i,tip:a}=n,o=S(e,1,t,x).sub(a).multiplyScalar(_),s=i+.7*(o.x*r.x+o.y*r.y),c=o.y*r.x-o.x*r.y,l=h3(s,c),u=l-.3475373248*p3(0,l-b[e.i]);n.trim=s-Math.sqrt(p3(0,u*u-c*c))}function T(e,t,n,r){let i=e.strum>=0?u3(-e.strum*4.4)*(c3(e.strum*44+t*d3*2.2)*22*c3(d3*f3(1,t*1.3))+e.rel*c3(d3*f3(1,t*1.3))*l3(e.strum*44)):0,a=e.pullT,o=e.held?t<a?t/a:(1-t)/(1-a):0,s=e.i,c=1-t,l=3*c*c*t,u=3*c*t*t,d=t*t*t,f=-138+s*57,m=-201+s*21,h=54+s*53,g=-351+s*41,{x0:b,x3:w,y3:T,axis:E,trim:D}=C[s];S(e,t,y[s],x),S(e,t,n,r).sub(x).multiplyScalar(_);let O=t**2.8,k=i+o*e.pull,A=(r.x*E.x+r.y*E.y)*-.30000000000000004-D*O,{root:j}=p,M=b*(c*c-1)+f*l+h*u+w*d+x.x+v4.baseX*O,N=m*l+g*u+T*d+x.y+v4.baseY*O;return r.set(j.x+b+v*M+r.x+E.x*A+e.px*k+(e.kx+e.sx-v4.baseX)*O,j.y+(38-j.y)*t+v*N+r.y+E.y*A+e.py*k+(e.ky+e.sy-v4.baseY)*O,j.z+42+v*x.z+r.z)}let E=new Float32Array(6),D=new Float32Array(2),O=new Float32Array(2),k=new is;k.setAttribute(`position`,new go(E,3).setUsage(an)),k.setAttribute(`alpha`,new go(D,1).setUsage(an)),k.setAttribute(`size`,new go(O,1).setUsage(an));let A=new vu({uniforms:{uPixelRatio:{value:f3(globalThis.devicePixelRatio||1,1.5)},uTime:{value:0}},vertexShader:x3+``,fragmentShader:`varying float vA;uniform float uTime;
      void main(){vec2 p=gl_PointCoord-.5;float r=length(p);
        float dot_=exp(-r*r*70.)*step(vA,1.5);
        float ang=atan(p.y,p.x)+uTime*.8;
        float ring=smoothstep(.04,.0,abs(r-.44))*step(.5,fract(ang*3.1831))*step(1.5,vA);
        float a=(dot_+ring*.6)*min(1.,vA);
        if(a<.01)discard;
        gl_FragColor=vec4(vec3(.72,.95,1.)*a,a);}`,transparent:!0,depthWrite:!1,blending:2}),j=new nl(k,A);j.frustumCulled=!1,j.renderOrder=9,j.visible=!1,r.add(j);function M(e){let t=g.find(e=>e.held);if(j.visible=!!t,t){T(t,t.pullT,e,P);for(let e=0;e<2;e++)E[e*3]=P.x,E[e*3+1]=P.y,E[e*3+2]=P.z+20;D[0]=.9,O[0]=24,D[1]=2.4,O[1]=74,A.uniforms.uTime.value=e,k.attributes.position.needsUpdate=k.attributes.alpha.needsUpdate=k.attributes.size.needsUpdate=!0}}let N=e=>.12+.5*e.hitT,P=new X,F=new X,I=new X,ee=new X,L=new X,R=new X(0,0,1);function z(e,t){for(let t of g)w(t,e);M(e);for(let n of g){n.kx*=u3(-t*1.4),n.ky*=u3(-t*1.4),n.held?n.glow=.45+f3(.5,m3(n.pull)/200):n.strum>=0&&(n.strum+=t,n.glow=u3(-n.strum*3.4),n.strum>1.5&&(n.strum=-1,n.glow=0,n.rel=0));let r=n.mat.uniforms;r.uTime.value=e,r.uGlow.value=n.glow,r.uWave.value=n.held?n.pullT:n.strum>=0?n.hitT*(1-f3(1,n.strum/N(n))):1;let i=n.geo.attributes.position.array;for(let t=0;t<=_3;t++){let r=t/_3;T(n,r,e,P),T(n,Math.min(1,r+.012),e,F),T(n,Math.max(0,r-.012),e,I),ee.subVectors(F,I).setZ(0),ee.lengthSq()<1e-8&&ee.set(0,1,0),ee.normalize(),L.crossVectors(ee,R).normalize();let a=(15.6+4*n.glow)*(1-.36*r)*(.44+.56*f3(1,r*8)),o=t*2*3,s=a*.5;i[o]=P.x+L.x*s,i[o+1]=P.y+L.y*s,i[o+2]=P.z+L.z*s,i[o+3]=P.x-L.x*s,i[o+4]=P.y-L.y*s,i[o+5]=P.z-L.z*s,n.world[t*2]=P.x,n.world[t*2+1]=P.y}n.geo.attributes.position.needsUpdate=!0}}let B=C3(20261220),te=new Float32Array(330),V=[],ne=new Float32Array(110),re=new Float32Array(110);for(let e=0;e<110;e++){let t={x:(B()-.5)*820,y:(B()-.5)*560-60,z:(B()-.5)*220,ph:B()*6,sp:.25+B()*.5};V.push(t),te[e*3]=t.x,te[e*3+1]=t.y,te[e*3+2]=t.z}let ie=new is;ie.setAttribute(`position`,new go(te,3).setUsage(an));let ae=f4(ie,110,C3(822));ae.frustumCulled=!1,r.add(ae);let oe=new Float32Array(330),se=new Float32Array(110),ce=new Float32Array(110),le=new is;le.setAttribute(`position`,new go(oe,3).setUsage(an)),le.setAttribute(`alpha`,new go(se,1).setUsage(an)),le.setAttribute(`size`,new go(ce,1).setUsage(an));let ue=new nl(le,new vu({uniforms:{uPixelRatio:{value:f3(globalThis.devicePixelRatio||1,1.5)}},vertexShader:x3,fragmentShader:S3,transparent:!0,depthWrite:!1,blending:2}));ue.frustumCulled=!1,ue.renderOrder=8,r.add(ue);let de=[];for(let e=0;e<110;e++)de.push({age:-1,life:0,vx:0,vy:0,vz:0,x:0,y:0,z:0,size:0,bright:0});let fe=0;function pe(e,t,n,r=10){for(let i=0;i<r;i++){let r=de[fe];fe=(fe+1)%110;let i=B()*d3*2,a=26+B()*90;r.age=0,r.life=.55+B()*.6,r.x=e,r.y=t,r.z=n+18,r.vx=l3(i)*a,r.vy=c3(i)*a*.65+22+B()*38,r.vz=(B()-.5)*40,r.size=2.4+B()*4.2,r.bright=.5+B()*.5}}let me=`IDLE`,he=1,ge=1,_e=!1,ve=0,ye=0,be=0,H=0,xe=0,Se=0,Ce=0,we=0,Te=0,Ee=0,U=0,et=0,tt={x:0,y:0,until:-1},nt=[],W={x:0,y:0,dx:0,dy:0,until:-1},rt=[],G=[],it=!1,at=!1,ot=null,K=null,st=0,ct=0,lt=0,ut=0,dt=-1e9,ft=-1e9,pt=-1e9,mt=0,ht={x:0,y:0},gt=0,_t=0,vt=0,yt=0,bt=-1,xt=-1e9,St=-1e9,Ct=null,wt=null,Tt=0,Et=0,en=-1,tn=-9,nn=0,rn=0;function on(){Ct=wt=null;for(let e of Tr)e.follow=!1,e.brushed=null}function sn(e,t){K||ot||fn>=0||H<Tt||(Ct&&t!==Ct.source&&on(),(!Ct||t!==Ct.source||h3(e.x-Ct.x0,e.y-Ct.y0)>.016)&&(Ct={point:e,source:t,since:H,x0:e.x,y0:e.y}),Ct.point=e)}function cn(e){if(!Ct)return;if(si(Ct.point,fi),!wt&&H-Ct.since>sr){let e=Ct.source===`hand`;if(e&&d.contains(fi.x,fi.y))return;let n=0;for(let t of Tr)!t.state&&(e||h3(fi.x-t.x,fi.y-t.y)<96)&&(t.follow=!0,n++);if(!n)return;o(`gather`,!1,Ct.source),wt={x:fi.x,y:fi.y,at:H,hand:Ct.source===`hand`},t.crystal?.(`gravity`,0,!0)}if(!wt)return;let n=1-u3(-e*21);wt.x+=(fi.x-wt.x)*n,wt.y+=(fi.y-wt.y)*n;for(let e of Tr){if(e.state||(h3(wt.x-e.x,wt.y-e.y)<69&&(e.follow=!0),!e.follow))continue;let t=e.ph+H*1.95;e.x+=(wt.x+17*l3(t)-e.x)*n,e.y+=(wt.y+14*c3(t)-e.y)*n}if(H-wt.at>.36&&h3(wt.x-cr.x,wt.y-cr.y)<82){for(let e of Tr)e.follow&&ei(e);on(),Tt=H+.64}}let ln=0,un=0,dn=0,fn=-1,pn=0,q=null,J=!0,mn=``,hn=0,gn=new Map,_n=e=>{if(!(fn>=0||ln>=1)&&(ln=f3(1,ln+e))>=1){t.cue?.(`charged`);let e=rt.slice(-8),n=H+.92;G=e.map((t,r)=>(r&&(n+=g3(t.at-e[r-1].at,.14,.5)),{i:t.i,crossT:t.crossT,at:n,strength:.5})),rt=[]}},vn=(e,t=1.6)=>{mn=e,hn=H+t},yn=new gs({color:131852,transparent:!0,opacity:0,depthWrite:!1}),bn=new tc(new ou(6e3,4e3),yn);bn.position.set(836,-470,-260),bn.renderOrder=-10,bn.visible=!1,n.add(bn);let xn=new Float32Array(900),Sn=[];for(let e=0;e<300;e++)Sn.push({x:(B()-.5)*1500,y:(B()-.5)*900,z:(B()-.5)*220,ph:B()*6,sp:.25+B()*.45});let Cn=new is;Cn.setAttribute(`position`,new go(xn,3).setUsage(an));let wn=f4(Cn,300,C3(311));wn.frustumCulled=!1,wn.material.uniforms.strength.value=.38,wn.renderOrder=-5,r.add(wn);let Tn=new Float32Array(21),En=new Float32Array(7).fill(.07),er=new Float32Array(7),tr=[];for(let e=0;e<7;e++)tr.push({x:(B()-.5)*1300,y:(B()-.5)*800,ph:B()*6,sp:.3+B()*.4}),er[e]=38+B()*52;let nr=new is;nr.setAttribute(`position`,new go(Tn,3).setUsage(an)),nr.setAttribute(`alpha`,new go(En,1)),nr.setAttribute(`size`,new go(er,1));let rr=new nl(nr,new vu({uniforms:{uPixelRatio:{value:f3(globalThis.devicePixelRatio||1,1.5)}},vertexShader:x3,fragmentShader:S3.replace(`vec3(.88,.8,1.)`,`vec3(.5,.62,1.)`),transparent:!0,depthWrite:!1,blending:2}));rr.frustumCulled=!1,rr.renderOrder=10,r.add(rr);let ir=new Float32Array(270),ar=[];for(let e=0;e<90;e++)ar.push({x:(B()-.5)*900,y:(B()-.5)*600-40,z:(B()-.5)*160,ph:B()*6,sp:.4+B()*.5});let or=new is;or.setAttribute(`position`,new go(ir,3).setUsage(an));let Z=f4(or,90,C3(864));Z.frustumCulled=!1,Z.visible=!1,r.add(Z);let sr=.4,cr={x:-5,y:62},lr=new Float32Array(27),ur=new Float32Array(9),dr=new Float32Array(9),fr=new is;fr.setAttribute(`position`,new go(lr,3).setUsage(an)),fr.setAttribute(`alpha`,new go(ur,1).setUsage(an)),fr.setAttribute(`size`,new go(dr,1).setUsage(an));let pr=new vu({uniforms:{uPixelRatio:{value:f3(globalThis.devicePixelRatio||1,1.5)}},vertexShader:x3,fragmentShader:S3.replace(`vec3(.88,.8,1.)`,`vec3(.66,1.,.84)`),transparent:!0,depthWrite:!1,blending:2}),mr=new nl(fr,pr);mr.frustumCulled=!1,mr.renderOrder=8,r.add(mr);let hr=new Float32Array(219),gr=new Float32Array(73),_r=new Float32Array(73),vr=[];for(let e=0;e<72;e++)vr.push({a:B()*6.283,r:80+B()*110,ph:B(),sp:.9+B()*.7,s:5+B()*5,dir:B()<.5?-1:1});let yr=new is;yr.setAttribute(`position`,new go(hr,3).setUsage(an)),yr.setAttribute(`alpha`,new go(gr,1).setUsage(an)),yr.setAttribute(`size`,new go(_r,1).setUsage(an));let br=new nl(yr,pr);br.frustumCulled=!1,br.renderOrder=9,br.visible=!1,r.add(br);let xr=0,Sr=0,Cr=0;function wr(e,t){let n=!!(wt&&wt.hand);if(n&&(Sr=wt.x,Cr=wt.y),xr+=(+!!n-xr)*(1-u3(-e*(n?9:4.5))),br.visible=xr>.01,br.visible){for(let e=0;e<72;e++){let n=vr[e],r=(t*.55*n.sp+n.ph)%1,i=n.r*(1-r)**1.7+4,a=n.a+n.dir*r*3.1;hr[e*3]=Sr+i*l3(a),hr[e*3+1]=Cr+i*c3(a)*.82,hr[e*3+2]=62,gr[e]=f3(1,c3(r*d3)*1.25)*xr*.85,_r[e]=n.s*(.55+.7*r)}hr[216]=Sr,hr[217]=Cr,hr[218]=64,gr[72]=xr*(.5+.12*c3(t*7)),_r[72]=40+6*c3(t*5),yr.attributes.position.needsUpdate=yr.attributes.alpha.needsUpdate=yr.attributes.size.needsUpdate=!0}}let Tr=[];function Er(e,t){e.x=t?-250+B()*700:330+B()*220,e.y=-190+B()*340,e.vx=-(10+B()*16),e.vy=(B()-.5)*8,e.ph=B()*6,e.state=0,e.t=0}for(let e=0;e<9;e++){let e={x:0,y:0,vx:0,vy:0,ph:0,state:0,t:0,sx:0,sy:0};Er(e,!0),Tr.push(e)}function ei(e){return!e.state&&(fn<0&&o(`feed`,!1,Ct?.source),e.follow=!1,e.brushed=null,e.state=1,e.t=0,e.sx=e.x,e.sy=e.y,H-St>.15&&(St=H,t.pluck?.((U+Tr.indexOf(e))%5,g3(e.x/400,-.6,.6),.32,5)),pe(e.x,e.y,60,4),!0)}function ti(e){U++,ve=p3(ve,.5),ye=0,pe(cr.x,cr.y,70,5),_n(.04),Er(e,!1),et<8&&(et++,bt=0,ve=p3(ve,.8),fn<0&&vn(`luminaGrow`,1.4),ii(200+et*5,18))}function ni(e,n=.5,r=null,i={}){let a=g[e];if(a&&(a.strum=0,a.glow=1,a.hitT=g3(n,.05,1),a.rel=i.rel||0,i.echo?xe++:(be++,i.rel||o(`pluck`),rt.push({i:e,at:H,crossT:n}),rt.length>8&&rt.shift(),(Et=e!==en&&H-tn<1.7?f3(5,Et+1):1)===2&&o(`resonance`),tn=H,en=e,_n(.04+.033*(Et-1))),ve=p3(ve,.25),nt.push({at:H+N(a),k:i.echo?.55:1}),t.pluck?.(e,r??(e-2)*.32,i.strength??(i.echo?.5:.92),i.lift||0),T(a,n,H,P),pe(P.x,P.y,P.z,i.echo?5:12),!i.echo&&it))for(let e=0;e<7;e++)ri(tt.x+(B()-.5)*60,tt.y+(B()-.5)*30,30)}function ri(e,t,n){let r=de[fe];fe=(fe+1)%110,r.age=0,r.life=.7+B()*.5,r.x=e,r.y=t,r.z=n,r.vx=(B()-.5)*30,r.vy=-(24+B()*55),r.vz=(B()-.5)*20,r.size=2+B()*3,r.bright=.5+B()*.4}function ii(e=215,t=30){for(let n=0;n<t;n++){let r=de[fe];fe=(fe+1)%110;let i=n/t*d3*2;r.age=0,r.life=.9+B()*.4,d.attach(Math.floor(i*d.slices/(d3*2)),P),r.x=P.x*e/222,r.y=P.y,r.z=P.z,r.vx=l3(i)*(100+B()*40),r.vy=-18-B()*45,r.vz=c3(i)*55,r.size=3.2+B()*3.4,r.bright=.7+B()*.3}}function ai(e,t,n,r,i=46){i&&(n||r)&&function(e,t,n){for(let r of Tr)!r.state&&h3(r.x-e,r.y-t)<n&&ei(r)}(e,t,i);let a=h3(n,r);if(!(a<1.2)){for(let i of m){let a=h3(i.mx-e,i.my-t);if(a<230){let e=(1-a/230)**2*2.2;i.kx=g3(i.kx+n*e,-150,150),i.ky=g3(i.ky+r*e,-150,150)}}for(let i of g){let a=h3(i.world[42]-e,i.world[43]-t);if(a<230){let e=(1-a/230)**2*1.6;i.kx=g3(i.kx+n*e,-120,120),i.ky=g3(i.ky+r*e,-120,120)}}W.x=e,W.y=t,W.dx=g3(W.dx*.6+n,-12,12),W.dy=g3(W.dy*.6+r,-12,12),W.until=H+.4;for(let i=0;i<f3(3,1+(a/8|0));i++){let i=de[fe];fe=(fe+1)%110,i.age=0,i.life=.8+B()*.5,i.x=e+(B()-.5)*16,i.y=t+(B()-.5)*16,i.z=40,i.vx=n*4+(B()-.5)*14,i.vy=r*4+(B()-.5)*14,i.vz=0,i.size=2+B()*3.4,i.bright=.6+B()*.4}Ce++,o(`current`,!0),_n(f3(.0012,a*8e-5))}}let oi=new X;function si(t,n){e.updateMatrixWorld(),yi(t,oi);let i=a;return n.x=(oi.x-r.position.x)/i,n.y=(oi.y-r.position.y)/i,n}function ci(){return ot||K||fn>=0||H<pt?!1:(pt=H+1.2,o(`depth`),dn=1-dn,Te++,nn=.65,t.crystal?.(dn?`night`:`day`,0,!0),vn(dn?`luminaDeep`:`luminaDay`,2),_n(.12),!0)}function li(){if(ln<1||fn>=0||K||ot)return!1;o(`tide`),on(),fn=0,ln=0,Et=0,tn=-9,we++,ve=1,t.crystal?.(`resolve`,0,!0),G=(rt.length>=2?rt.slice(-5).map(e=>e.i):[0,1,2,3,4]).map((e,t)=>({i:e,crossT:.5,at:H+.05+t*.11,strength:.8})),ii(215,30);for(let e of Tr)ei(e);return!0}function ui(){if(K||ot||H<ft||fn>=0)return!1;ft=H+.25,ut=H-dt<1.3?f3(6,ut+1):1,o(`breath`),dt=H,Ee++;let e=1+.25*ut;return lt=1,ve=p3(ve,.5),ii(205+ut*14,22),ht.x=g3(ht.x-27*e,-250,250),ht.y=g3(ht.y+66*e,-250,250),t.pluck?.((ut-1)%5,0,.5+.07*ut,0),ut>=4&&t.crystal?.(`pulse`,0,!0),_n(.03+.01*ut),!0}let di={x:0,y:0},fi={x:0,y:0},pi=new X,mi=new X;function hi(e,t){let n={i:-1,d:1/0},i=(e-r.position.x)/a,o=(t-r.position.y)/a;for(let e of g)for(let t=3;t<_3;t++){let r=e.world,a=2*t,s=r[a+2]-r[a],c=r[a+3]-r[a+1],l=h3(s,c);if(l<.001)continue;let u=g3(((i-r[a])*s+(o-r[a+1])*c)/(l*l),0,1),d=h3(r[a]+u*s-i,r[a+1]+u*c-o);d<n.d&&(n={i:e.i,t:(t+u)/_3,d,nx:-c/l,ny:s/l})}return n}function gi(t){return K||ot||!t.point||(e.updateMatrixWorld(),yi(t.point,pi),!function(e,t){return d.contains((e-r.position.x)/a,(t-r.position.y)/a)}(pi.x,pi.y))?!1:(on(),K={id:t.id,ox:pi.x,oy:pi.y,tx:0,ty:0},!0)}function _i(t){return!K||t.id!==K.id?!1:(t.point&&(e.updateMatrixWorld(),yi(t.point,pi),K.tx=pi.x-K.ox,K.ty=pi.y-K.oy,!K.guided&&h3(K.tx,K.ty)>7&&(K.guided=!0,o(`swim`,!1,t.source))),!0)}function vi(e){return!K||e&&e.id!==K.id?!1:(K=null,!0)}function yi(t,n){return n.set(t.x*2-1,1-t.y*2,.5).unproject(e)}function bi(e,t,n,r,i,a,o,s){let c=n-e,l=r-t,u=o-i,d=s-a,f=c*d-l*u;if(m3(f)<1e-9)return!1;let p=i-e,m=a-t,h=(p*d-m*u)/f,g=(p*l-m*c)/f;return h>=0&&h<=1&&g>=0&&g<=1}function xi(){on(),gt=_t=vt=yt=Et=rn=Tt=0,nn=0,tn=xt=St=-1e9,bt=-1,he=ge=1,ve=0,ye=0,ot=null,K=null,q=null,J=!0,gn.clear(),ht.x=ht.y=0,r.position.x=s.x,r.position.y=s.y,st=ct=lt=0,ut=0,U=0,et=0,i=1,mt=0;for(let e of Tr)Er(e,!0);rt=[],G=[],nt.length=0,tt.until=-1,W.until=-1,ln=0,un=dn=0,fn=-1,pn=0,mn=``,p.reset(),xr=0,l.uTide.value=0;for(let e of m)e.kx=e.ky=0;for(let e of g)e.kx=e.ky=e.sx=e.sy=e.svx=e.svy=0;for(let e of g)e.strum=-1,e.glow=0,e.held=!1,e.pull=0,e.rel=0;ne.fill(0),re.fill(0);for(let e of de)e.age=-1;se.fill(0)}function Si(e){return e*e*Math.sqrt(Math.max(0,e))}return xi(),{id:`lumina`,scene:n,group:r,update:function(n,o,f=1,m=0){H=n,it=n<tt.until,at=n<W.until,W.dx*=u3(-o*3),W.dy*=u3(-o*3),un+=(dn-un)*(1-u3(-o*1.3));for(let e=nt.length-1;e>=0;e--)n>=nt[e].at&&(ve=p3(ve,nt[e].k),ye=0,nt.splice(e,1));for(;G.length&&n>=G[0].at;){let e=G.shift();ni(e.i,e.crossT,null,{echo:!0,strength:e.strength})}if(fn>=0&&(fn+=o,pn=u3(-fn*1.1),l.uTide.value=pn,l.uTideR.value=f3(1.7,fn/1.9),fn>.4&&fn-o<=.4&&ii(260,28),fn>.8&&fn-o<=.8&&ii(310,26),fn>3.2&&(fn=-1,pn=0,l.uTide.value=0)),l.uNight.value=un,yn.opacity=.5*un,bn.visible=un>.01,Z.material.uniforms.strength.value=un,Z.visible=un>.01,un>.01)for(let e=0;e<90;e++){let t=ar[e];ir[e*3]=t.x+c3(n*.3+t.ph)*26,ir[e*3+1]=(t.y+280+n*t.sp*8)%600-280,ir[e*3+2]=t.z}Z.visible&&(or.attributes.position.needsUpdate=!0);for(let e=0;e<300;e++){let t=Sn[e];xn[e*3]=t.x+c3(n*.17+t.ph)*20,xn[e*3+1]=((t.y+450-n*t.sp*6)%900+900)%900-450,xn[e*3+2]=t.z}Cn.attributes.position.needsUpdate=!0;for(let e=0;e<7;e++){let t=tr[e];Tn[e*3]=t.x+c3(n*.12*t.sp+t.ph)*40,Tn[e*3+1]=((t.y+400-n*t.sp*5)%800+800)%800-400,Tn[e*3+2]=150}nr.attributes.position.needsUpdate=!0,ae.material.uniforms.strength.value=.55+.35*un,l.charge.value=ln;{let t=r.position.x,c=r.position.y,l=K?.tx||0,u=K?.ty||0,d=h3(l,u),f=g3((d-7)/104,0,1);yt+=(f-yt)*(1-u3(-o*6)),_t+=o*(1.2+yt*1.5);let p=.39+.61*p3(0,l3(_t))**2,m=yt*p*1100/p3(1,d),h=u3(-o*(K?3.7:1.91));gt+=o;let _=g3((gt-.12)*.64,0,1),v=((e.left+e.right)*.5-s.x)*g3((i-1)/.3,0,1),y=s.x+v+_*11*c3(.56*n),b=s.y-(i-1)*385+_*10*c3(.81*n),x=K?.19:1.03;ht.x=(ht.x+o*(l*m+(y-t)*x))*h,ht.y=(ht.y+o*(u*m+(b-c)*x))*h;let S=f3(1,200/p3(1,h3(ht.x,ht.y)));ht.x*=S,ht.y*=S,r.position.x=g3(t+ht.x*o,e.left+30,e.right-30),r.position.y=g3(c+ht.y*o,e.bottom+30,e.top-30),vt+=(-ht.x*83e-5-vt)*(1-u3(-o*4.6)),K&&_n(.014*o*yt);for(let[e,t]of g.entries())n3(t,o,ht.x/a,ht.y/a,7+e*1.3)}st+=(ct-st)*(1-u3(-o*14)),lt*=u3(-o*5);{let t=st*.14-lt*.06*l3(n*18),l=st*.12-lt*.05*l3(n*18),u=c3(_t)*(1+yt*.95)+.25*c3(n*2.76+.6),h=(1-t-.033*u)*(1-.32*(1-f));c.scale.set(1.22*h,1.16*(1+l+.043*u),1.17*h);let g=g3((f3(1.42,he*i)-i)/.36,0,1),_=(e.left+e.right)*.5,v=g3((i-1)/.36,0,1),y=g*(_-s.x)*g3(1.3-1.2*v,0,1)/a-24*v-19*g*(1-v);c.position.set(3*c3(n*.54)+y,11+4.2*c3(n*1.49-.62)+3.1*c3(n*.63)-54*g,0),c.rotation.set(-.145+.021*c3(n*.77),.11*c3(n*.42),.231+vt+.018*c3(n*.52)),d.shape(n,g),p.setLimit((e.left+(e.right-e.left)*v4.maxX-r.position.x)/r.scale.x),p.update(n,o,ht.x/a-180*(1-f),ht.y/a+100*(1-f)+360*m*(1-m*.4)),cr.x=p.root.x,cr.y=p.root.y+15}cn(o);for(let e=0;e<9;e++){let t=Tr[e];if(t.state===0){t.follow||(t.x+=t.vx*o+c3(n*.8+t.ph)*6*o,t.y+=t.vy*o+l3(n*.6+t.ph)*5*o),!t.follow&&(t.x<-340||t.y<-250||t.y>235)&&Er(t,!1);let r=t.follow&&wt?.hand?xr:0;ur[e]=(.7+.3*c3(n*3+t.ph))*(1+.4*un)*(1+.55*r),dr[e]=(13+3*c3(n*2.4+t.ph))*(1+.3*r)}else{t.t+=o;let n=f3(1,t.t/.6),r=n*n*(3-2*n);t.x=t.sx+(cr.x-t.sx)*r,t.y=t.sy+(cr.y-t.sy)*r+c3(n*d3)*30,ur[e]=1-n*.5,dr[e]=15*(1-n*.6),n>=1&&ti(t)}lr[e*3]=t.x,lr[e*3+1]=t.y,lr[e*3+2]=60}wr(o,n),fr.attributes.position.needsUpdate=!0,fr.attributes.alpha.needsUpdate=!0,fr.attributes.size.needsUpdate=!0;let h=(1+.045*et-i)*(1-u3(-o*1.6));r.position.x+=h*((e.left+e.right)*.5-s.x)/.3,r.position.y-=h*385,i+=h,mt+=(et/8-mt)*(1-u3(-o*1.6)),l.uGrow.value=mt,he+=(ge-he)*(1-u3(-o*(_e?22:12))),ve*=u3(-o*2.8),ye=f3(1,ye+o*.9),a=v3*f3(1,(e.right-e.left)/1660,(e.top-e.bottom)/927)*f3(1.42,he*i),bt>=0&&(bt+=o*.79),u(n,o,p.root,fn,bt,wt),(nn-=o)<=0&&(nn=4.1),r.scale.setScalar(a),l.uTime.value=n,l.uBeat.value=ve+.56*Math.sin(Math.PI*f)**2,l.uWave.value=ye,z(n,o);for(let e=0;e<110;e++){let t=V[e],r=(t.y+55+n*t.sp)%560-280,i=t.x+c3(n*.28+t.ph)*18,a=0,s=0;if(at){let e=h3(W.x-i,W.y-r);if(e<220){let t=1-e/220;a=W.dx*t*18,s=W.dy*t*18}}let c=1-u3(-o*(at?6:2.2));ne[e]+=(a-ne[e])*c,re[e]+=(s-re[e])*c,te[e*3]=i+ne[e],te[e*3+1]=r+re[e],te[e*3+2]=t.z+l3(n*.22+t.ph)*12}ie.attributes.position.needsUpdate=!0;for(let e=0;e<110;e++){let t=de[e];if(t.age<0){se[e]=0;continue}if(t.age+=o,t.age>=t.life){t.age=-1,se[e]=0;continue}t.vy-=60*o,t.vx*=1-1.6*o,t.vz*=1-1.6*o,t.x+=t.vx*o,t.y+=t.vy*o,t.z+=t.vz*o;let n=t.age/t.life;oe[e*3]=t.x,oe[e*3+1]=t.y,oe[e*3+2]=t.z,se[e]=t.bright*Si(1-n),ce[e]=t.size*(1-n*.35)}le.attributes.position.needsUpdate=!0,le.attributes.alpha.needsUpdate=!0,le.attributes.size.needsUpdate=!0,t.space?.(n,he,0)},pointerMove:function(t,n,i,o){if(t&&o&&H-xt>=.16&&sn(t,o),wt||fn>=0||H-xt<.16||(t&&(e.updateMatrixWorld(),yi(t,mi),tt.x=(mi.x-r.position.x)/a,tt.y=(mi.y-r.position.y)/a,tt.until=H+.7),!t||!n||ot||K))return 0;yi(n,pi),yi(t,mi);{let e=a;ai((mi.x-r.position.x)/e,(mi.y-r.position.y)/e,(mi.x-pi.x)/e,(mi.y-pi.y)/e,o?0:46)}let s=0;for(let e of g)if(!(e.strum>=0&&e.strum<.11))for(let t=3;t<_3;t++){let n=r.position.x+e.world[t*2]*a,i=r.position.y+e.world[t*2+1]*a,o=r.position.x+e.world[t*2+2]*a,c=r.position.y+e.world[t*2+3]*a;if(bi(pi.x,pi.y,mi.x,mi.y,n,i,o,c)){let n=(t+.5)/_3;ni(e.i,n,(e.i-2)*.3),s++;break}}if(o&&!s)for(let e of Tr){if(e.state)continue;let t=h3(e.x-tt.x,e.y-tt.y);t<22?e.brushed=o:t>32&&e.brushed===o&&(e.brushed=null,ei(e))}return s&&on(),s},magnify:function(e,t=!1){if(ot||K||fn>=0)return!1;rn+=Math.log(e),m3(rn)>.024&&(xt=H,rn=0),on(),_e=t;let n=g3(ge*e,.78,f3(1.36,1.42/i));m3(n-ge)>.002&&o(`zoom`,!0),ge=n},reset:xi,freeze:function(){ge=he},setIntent:function(e){me=e},cancelFlight(){},playKey(t){if(!(ot||K||fn>=0)){if(/^[1-5]$/.test(t)){let e=Number(t)-1;(g[e].strum<0||g[e].strum>.11)&&ni(e)}else if(t===`g`){if(wt){for(let e of Tr)e.follow&&ei(e);on()}else{let t=Tr.find(e=>!e.state&&e.x<340);if(t){let n=r.position.x+t.x*a,i=r.position.y+t.y*a;sn({x:(n-e.left)/(e.right-e.left),y:(e.top-i)/(e.top-e.bottom)},`keys`)}}}}},dropFocus:on,get gathering(){return!!wt},get spiritGlow(){return xr},get growth(){return i},sample:function(e,t){if(e.length||gn.clear(),Ct?.source===`hand`&&(e.length!==1||!e[0].aiming||e[0].missing)&&on(),e.length===2){q=null,gn.clear();return}for(let t of e){if(t.missing||t.pinched||t.aiming||t.form?.curled||!t.center||!(t.form?.amount>.55)){gn.delete(t.id);continue}di.x=1-t.center.x,di.y=t.center.y,si(di,fi);let e=gn.get(t.id);e&&ai(fi.x,fi.y,fi.x-e.x,fi.y-e.y),gn.set(t.id,{x:fi.x,y:fi.y})}let n=e[0];if(e.length!==1||!n||n.missing||n.pinched||n.aiming||ot||K){q=null;return}let r=n.form?.amount??1;n.form?.curled&&r<.3?(q??=t,J&&t-q>=800&&(J=!1,ci())):(q=null,r>.55&&(J=!0))},pinchDown:function(t){if(ot||K||!t.point||fn>=0||wt&&t.source!==`hand`)return!1;on(),e.updateMatrixWorld(),yi(t.point,pi);let n=a,i=hi(pi.x,pi.y);if(i.i<0||i.d>(t.source===`hand`?46:10))return gi(t);if(i.t<.22&&gi(t))return!0;let o=g[i.i];return o.px=i.nx,o.py=i.ny,ot={id:t.id,i:i.i,p0:((pi.x-r.position.x)*o.px+(pi.y-r.position.y)*o.py)/n},o.held=!0,o.pull=0,o.pullT=g3(i.t,.12,.88),o.hitT=i.t,o.strum=-1,!0},pinchMove:function(t){if(K&&t.id===K.id){_i(t);return}if(!ot||t.id!==ot.id||!t.point)return;e.updateMatrixWorld(),yi(t.point,pi);let n=g[ot.i],i=a;n.pull=g3(((pi.x-r.position.x)*n.px+(pi.y-r.position.y)*n.py)/i-ot.p0,-110,110)},pinchUp:function(e){if(!e||e.interrupted){if(on(),ot){let e=g[ot.i];e.held=!1,e.pull=0,ot=null}K=null}else if(K&&e.id===K.id)vi(e);else if(ot&&e.id===ot.id){let t=g[ot.i],n=m3(t.pull),r=t.pullT,i=t.pull;if(t.held=!1,t.pull=0,ot=null,n>=14){Se++,o(`string_pull`,!1,e.source),_n(.1),ni(t.i,r,null,{lift:f3(7,n/110*7),strength:.6+.4*n/110,rel:i*.8});return}t.glow=0}},steerStart:gi,steerMove:_i,steerEnd:vi,tide:li,toggleNight:ci,pulse:ui,blossom(e){return e<.13?ci():e>.9&&ui()},scatter(e,t){return t?li():!1},rotate(){return!1},get intent(){return me},get busy(){return!1},get tideActive(){return fn>=0},get opening(){return 1},get pose(){return{angle:0,zoom:he,bloom:1}},toWorld(e,t){return{x:r.position.x+e*a,y:r.position.y+t*a}},get plucks(){return be},get echoes(){return xe},get pulls(){return Se},get stirs(){return Ce},get tides(){return we},get nights(){return Te},get night(){return un},get pulses(){return Ee},get combo(){return ut},get eaten(){return U},get stage(){return et},get steering(){return!!K},food:Tr,get pos(){return{x:r.position.x,y:r.position.y}},get charge(){return ln},get charged(){return ln>=1},get hint(){return fn>=0?`luminaTideGo`:H<hn&&!(ln>=1&&mn===`luminaGrow`)?mn:ln>=1?`luminaTide`:null},pluckWord:`luminaPluck`,strings:g,hasPull:!1,handRotation:!1,tips:[`luminaPoint`,`luminaStir`,`luminaPulse`,`luminaSteer`,`luminaFeed`,`luminaNight`,`luminaPull`,`luminaZoom`],baseHint:`luminaHover`}}(t,e8)],i=function(e,{pullOnly:t=!1,expressive:n=!1,handRotation:r=!0}={}){let i={x:0,y:0,roll:0,scale:1},o={...i},s=0,c=!1;function l(e){e!==s&&(s===1&&(i.roll=o.roll),s===2&&(i.scale=o.scale),s=e)}let u=new EventTarget,d=new Map,f=[document.querySelector(`#tip1`),document.querySelector(`#tip2`)],p=f.map(()=>({}));function m(e,t){c||(e===`handSample`?a(`hand`):t.source&&a(t.source),u.dispatchEvent(new CustomEvent(e,{detail:t})))}let h=new _6(m,{expressive:n,handRotation:r});u.addEventListener(`rotationChange`,({detail:e})=>{t||(i.x+=e.dx,i.y+=e.dy,i.roll-=e.roll)}),u.addEventListener(`zoomChange`,({detail:e})=>{t||(i.scale=Math.max(.52,Math.min(1.48,i.scale*e.scale)))}),u.addEventListener(`trackingLost`,()=>l(0));function g(){if(!t)for(let e=0;e<f.length;e++){let t=f[e],n=h.hands[e],r=p[e];if(t.hidden!==!n&&(t.hidden=!n),!n)continue;let i=n.screen[8],a=(1-i.x)*innerWidth,o=i.y*innerHeight;(r.x!==a||r.y!==o)&&(t.style.transform=`translate3d(`+a+`px,`+o+`px,0)`,r.x=a,r.y=o),r.pinched!==n.pinched&&(t.classList.toggle(`pinched`,n.pinched),r.pinched=n.pinched)}}function _(e){l(0),h.reset(e),g()}function v(e){return{source:e.pointerType,id:`p`+e.pointerId,point:{x:e.clientX/innerWidth,y:e.clientY/innerHeight}}}function y(){let[e,t]=d.values();return Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)}let b=!1,x=!1;n&&(e.onwheel=e=>{e.preventDefault(),d.size||m(`zoomChange`,{source:`wheel`,scale:Math.exp(-Math.max(-90,Math.min(90,e.deltaY))*.0024)})}),e.onpointerdown=r=>{c||r.button!==0||d.size>=(t&&!n?1:2)||(d.size?x||m(`pinchEnd`,{...v(d.values().next().value),interrupted:!0}):_(`pointer`),e.setPointerCapture(r.pointerId),d.set(r.pointerId,r),b=n&&(r.shiftKey||d.size>1&&!x),(d.size===1||x)&&!b&&m(`pinchStart`,v(r)))},e.onpointermove=e=>{let n=d.get(e.pointerId);if(!n){t&&!d.size&&e.pointerType!==`touch`&&!h.hands.length&&m(`pointerMove`,v(e));return}let r=d.size===2?y():0;d.set(e.pointerId,e);let i=v(e);m(`pointerMove`,i),d.size===2&&!x?r>10&&y()>10&&m(`zoomChange`,{...i,scale:y()/r}):b?m(`rotationChange`,{...i,dy:(e.clientX-n.clientX)*.008}):(m(`pinchMove`,i),t||m(`rotationChange`,{...i,dx:(e.clientY-n.clientY)*.009,dy:(e.clientX-n.clientX)*.009,roll:0}))},t&&(e.onpointerleave=()=>{!d.size&&!h.hands.length&&m(`inputReset`,{reason:`leave`})});function S(e){d.delete(e.pointerId)&&(x?m(`pinchEnd`,v(e)):d.size&&n||(d.size?m(`pinchStart`,v(d.values().next().value)):m(`pinchEnd`,v(e))))}e.onpointerup=e.onlostpointercapture=e.onpointercancel=S;function C(t){for(let t of[...d.values()])e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),S(t);_(t)}if(window.addEventListener(`blur`,()=>C(`blur`)),!t)for(let[e,t]of[[`#left`,-.4],[`#right`,.4]])document.querySelector(e).onclick=()=>{d.size||m(`rotationChange`,{source:`button`,dx:0,dy:t,roll:0})};return document.querySelector(`#reset`).onclick=()=>{C(`reset`),Object.assign(i,{x:0,y:0,roll:0,scale:1})},{pose:i,shown:o,advance:function(e,t=!1,n=null){if(h.hands.length){for(let r of h.hands)e6(r,e,t,n);g()}o.x=i.x,o.y=i.y,o.roll=s===1?E3(o.roll,i.roll,e,.034):i.roll,o.scale=s===2?E3(o.scale,i.scale,e,.024):i.scale},events:u,resetHands:_,lock(e){c=e},setHandRotation(e){h.setHandRotation(e)},setEasyZoom(e){h.easyZoom=!!e},setGrace(e){h.config.grace=e},dualTouch(e){d.size||(x=e)},get touching(){return!!d.size},get hands(){return h.hands},expire(e){h.expire(e),l(0),g()},frame(e,r,i,a,o=r){if(c||d.size)return[];let s=h.frame(e,r,i,a,o);return n&&m(`handSample`,{hands:h.hands,time:r}),t&&s.length!==h.hands.length&&(n?m(`handInterrupted`,{ids:h.hands.filter(e=>e.missing).map(e=>e.id)}):m(`inputReset`,{reason:`interrupted`})),l(s.length===h.hands.length?s.length:0),h.hands.length||g(),s}}}(l8,{pullOnly:!0,expressive:!0,handRotation:!1}),c=null,u={get held(){return c?.held??!1},get count(){return c?.count??0},get source(){return c?.source}};function d(e){c&&=(c.dispose(),null),e===0&&(c=w3(i.events,r[0],e8,null,()=>i.hands))}d(0);let f=function(e,t,[n,r,i]){let a=C0(n,r),o=d0(r,i),s=null;return{begin:function(e,t){return s||!Number.isInteger(t)||t<0||t>2||Math.abs(t-e)!==1?!1:(s={from:e,to:t,sea:Math.min(e,t)===1,reverse:e>t,elapsed:0},s.reverse&&!s.sea&&(s.elapsed=5*(1-g0.bounceFrom)),!0)},frame:function(c,l){let u=s;u.elapsed=Math.min(5,u.elapsed+l);let d=u.reverse?1-u.elapsed/5:u.elapsed/5;return u.sea?(d<.405&&r.update(c,l,rr.smoothstep(d,0,.28)),d>.295&&i.update(c,l,u.reverse?1:rr.smoothstep(d,.49,.88),u.reverse?n0(d):0),o.draw(e,t,d,u.reverse)):(d<.96&&n.update(c,l),r.update(c,l,1-rr.smoothstep(d,.72,1)),a(e,t,d,u.reverse)),u.elapsed<5?null:(u.sea&&o.release(),s=null,u.to)},get current(){return s}}}(e,t,r),p=new T0,m={get travelling(){return!!f.current},get world(){return r[$]},get id(){return[`couture`,`gaia`,`lumina`][$]},get index(){return $},get handRotation(){return!!this.world.handRotation},get hasPull(){return $===0},get hint(){return this.world.hint},get tips(){return this.world.tips},get baseHint(){return this.world.baseHint},get pluckWord(){return this.world.pluckWord},get intent(){return this.world.intent??`IDLE`},get busy(){return this.travelling||!!this.world.busy},get superbusy(){return this.world.superbusy??!1},get ribbonActive(){return this.world.ribbonActive??!1},get circling(){return this.world.circling??!1},get circleDir(){return this.world.circleDir??0},get opening(){return this.world.opening??1},get charge(){return this.world.charge??0},get charged(){return this.world.charged??!1},get plucks(){return this.world.plucks??0},get burstCount(){return this.world.burstCount??0},rotate(e){return this.world.rotate?this.world.rotate(e):!1},magnify(e,t){return this.world.magnify?this.world.magnify(e,t):!1},blossom(e){return this.world.blossom?this.world.blossom(e):!1},scatter(e,t){return this.world.scatter?this.world.scatter(e,t):!1},reset(){this.world.reset?.()},freeze(){this.world.freeze?.()},cancelFlight(){this.world.cancelFlight?.()},setIntent(e){this.world.setIntent?.(e)}};i.events.addEventListener(`handSample`,({detail:e})=>{if(m.busy||u.held||m.circling||m.ribbonActive||m.intent===`BLOOM`||!u8.hidden)p.clear();else{let t=p.sample(e.hands,e.time);if(t&&y($+t))return;if(p.candidate&&$===1){m.world.freeze();return}if(p.candidate&&$===2){m.world.sample([],e.time);return}}$!==0&&m.world.sample?.(e.hands,e.time)}),i.events.addEventListener(`inputReset`,()=>p.clear()),i.events.addEventListener(`intentChange`,e=>m.setIntent(e.detail.mode));let h=new Map,g=!1;function _(e){if($===1){(e.source!==`hand`||i.hands.length===1)&&m.world.press(e);return}if(e.source===`hand`){$===2&&r[2].pinchDown?.(e);return}let t=r[$];g=!1,$===2&&!t.pinchDown(e)&&t.pointerMove(e.point,null,e.id,e.source),h.set(e.id,e.point)}function v(e){if($===1){m.world.move(e);return}if(e.source===`hand`){$===2&&r[2].pinchMove?.(e);return}let t=r[$];h.set(e.id,e.point),$===2&&t.pinchMove(e)}i.events.addEventListener(`pinchStart`,e=>_(e.detail)),i.events.addEventListener(`pinchMove`,e=>v(e.detail)),i.events.addEventListener(`pinchEnd`,({detail:e})=>{$===1&&m.world.release(e),$===2&&(m.world.pinchUp(e),e.source!==`hand`&&(g=!!e.interrupted,m.world.dropFocus())),e.source!==`hand`&&h.delete(e.id)}),i.events.addEventListener(`pointerMove`,e=>{let t=e.detail,n=r[$];if($===1){(t.source!==`hand`||i.hands.length===1)&&n.point(t);return}if(!n.pointerMove||t.source===`hand`&&!t.hand?.aiming)return;let a=h.get(t.id);if(h.set(t.id,t.point),n.id===`lumina`){if(g||t.source===`hand`&&i.hands.length!==1)return;n.pointerMove(t.point,a,t.id,t.source)}else a&&n.pointerMove(t.point,a,t.id)}),i.events.addEventListener(`inputReset`,()=>{h.clear(),$===1&&m.world.cancel(),$===2&&(g=!1,r[2].pinchUp())});for(let e of[`trackingLost`,`handInterrupted`])i.events.addEventListener(e,e=>{$===2&&m.world.pinchUp(),$===1&&m.world.intent!==`ZOOM`&&m.world.cancel();let t=e.detail?.ids;if(t)for(let e of t)h.delete(e);else h.clear()});function y(e){if(m.busy||m.world.tideActive||u.held||i.touching||i.hands.some(e=>e.pinched)||!f.begin($,e))return!1;l(`depart`),m8(!1);let t=f.current;document.body.classList.add(`travelling`),document.body.dataset.target=String(e);for(let e of b)e.inert=!0;$===2&&e8.endDepth(),c?.reset?.(),i.resetHands(`transition`),i.lock(!0),$===0&&m.world.unfold(),c&&=(c.dispose(),null),r[e].reset();let n=()=>{f.current===t&&e8.journey(t.sea,t.reverse,t.elapsed)};return r8?r8.then(n):n(),!0}let b=document.querySelectorAll(`#camera,nav,aside,footer,#scene`);function x(e){$=e,l(`arrive`,e),i.lock(!1);let t=m.world;i.setHandRotation(t.id===`gaia`?`trackball`:!!t.handRotation),i.setEasyZoom(e!==0),d($);for(let e of b)e.inert=!1;document.body.classList.remove(`travelling`),delete document.body.dataset.target,p8(),M(performance.now())}c8(`#rebirth`).onclick=()=>{$===1&&m.world.rebirth()},c8(`#gaiaCore`).onclick=()=>{$===1&&m.world.magnify((m.world.pose.zoom>2.1?1:2.45)/m.world.pose.zoom)},c8(`#gaiaNight`).onclick=()=>{$===1&&m.world.toggleNight()},c8(`#clearLinks`).onclick=()=>{$!==1||m.busy||((m.world.paths.count||m.world.paths.pending)&&o(`clear_links`),m.world.paths.clear())},window.addEventListener(`keydown`,e=>{f.current||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches(`input,textarea`)||(e.key===`ArrowLeft`||e.key===`ArrowRight`?(e.preventDefault(),y($+(e.key===`ArrowRight`?1:-1))):$===2&&u8.hidden&&m.world.playKey(e.key.toLowerCase()))}),c8(`#left`).onclick=()=>y($-1),c8(`#right`).onclick=()=>y($+1),document.addEventListener(`visibilitychange`,()=>{document.hidden?(c?.reset?.(),e8.silence()):e8.resume()}),window.addEventListener(`pagehide`,()=>{c?.reset?.(),e8.silence()}),window.addEventListener(`pageshow`,e8.resume),i.shown;try{S(i,m)}catch{}let C=function(e){let t=Cb(`camera`),n=Cb(`feed`),r=fb(Cb(`bones`)),i=null,a=`off`,o=``,s=!1,c=new URLSearchParams(location.search).has(`perf`),u=matchMedia(`(pointer:coarse)`);u.addEventListener(`change`,()=>m());let d=()=>a===`open`||a===`hidden`,f=e=>Sb[e][document.documentElement.lang===`en`?0:1];function p(e,t){Cb(e).title=f(t),Cb(e).setAttribute(`aria-label`,f(t))}function m(){t.dataset.state=a,Cb(`enable`).hidden=a!==`off`,Cb(`notice`).hidden=a!==`ask`,Cb(`preview`).hidden=!i?.stream,Cb(`stop`).hidden=!i,Cb(`fold`).hidden=a!==`open`,Cb(`show`).hidden=a!==`hidden`,Cb(`live`).hidden=a!==`open`,Cb(`perfReadout`)&&(Cb(`perfReadout`).hidden=!c||a!==`open`),Cb(`pending`).hidden=![`waiting`,`loading`].includes(a),Cb(`enableText`).textContent=f(`off`),Cb(`disclosure`).textContent=f(`ask`),Cb(`allow`).textContent=f(`allow`),Cb(`cancel`).textContent=f(`cancel`),Cb(`liveText`).textContent=f(`live`),Cb(`pending`).textContent=Cb(`pending`).hidden?``:f(a),Cb(`cameraError`).textContent=o?f(o):``,Cb(`cameraError`).hidden=!o,p(`enable`,`off`),p(`stop`,`stop`),p(`fold`,`fold`),p(`show`,`show`),h()}function h(){let e=f(t.dataset.tracked===`true`?`tracking`:`seeking`);Cb(`live`).title=e,Cb(`show`).title=f(`show`)+` · `+e}function g(e){t.dataset.tracked!==String(e)&&(t.dataset.tracked=String(e),h())}function _(t){t.epoch++,t.frameId!=null&&n.cancelVideoFrameCallback?.(t.frameId),t.raf!=null&&cancelAnimationFrame(t.raf),t.frameId=t.raf=null,t.dirty=!1,clearTimeout(t.expiry),r.clear(),e.resetHands(`suspended`),g(!1)}function v(e=``){let t=i,r=!!t?.reported,s=!!t&&!t.reported;if(i=null,a=`off`,o=e,s&&e?l(`camera_auth`,e):r&&l(`camera_close`,e||`user`),t&&(_(t),clearTimeout(t.watch),wb(t.stream),n.pause(),n.srcObject=null,t.detector)){try{t.detector.close()}catch{}t.detector=null}m()}function y(e){e===i&&e.ready&&!document.hidden&&e.frameId==null&&e.raf==null&&(n.requestVideoFrameCallback?e.frameId=n.requestVideoFrameCallback((t,n)=>b(e,n.mediaTime)):e.raf=requestAnimationFrame(()=>b(e,n.currentTime)))}function b(t,a){if(t.frameId=t.raf=null,t!==i||!t.ready||!t.detector||document.hidden)return;let o=(u.matches?.028:.014)+(t.inferMs>32?.014:0);if(n.readyState<2||!n.videoWidth||t.mediaTime===a||a>t.mediaTime&&a-t.mediaTime<o)return y(t);t.mediaTime=a;let s=performance.now(),c=Math.max(s,(t.lastTs||0)+1);t.lastTs=c;try{let{landmarks:a,worldLandmarks:o,handedness:l}=t.detector.detectForVideo(n,c),u=performance.now(),d=Math.max(0,u-s),f=t.lastResult?u-t.lastResult:0;if(t.lastResult=u,t.inferMs=t.count?t.inferMs*.8+d*.2:d,t.lag=t.inferMs,f>0&&f<1500&&(t.gap=t.gap?t.gap*.8+f*.2:f),t.count=(t.count||0)+1,t.count%4==0&&Cb(`perfReadout`)){let e=t.gap?Math.round(1e3/t.gap):0,r=Math.round(t.inferMs),i=`${t.delegate}直连 ${e}Hz · 推理${r}ms`;Cb(`perfReadout`).textContent=i,window.__morphStats={delegate:t.delegate,direct:!0,inferHz:e,inferMs:r,e2eMs:r,w:n.videoWidth,h:n.videoHeight}}e.setGrace?.(Math.min(250,Math.max(150,(t.gap||0)*2.4)));let p=n.videoWidth,m=n.videoHeight,h={landmarks:a,worldLandmarks:o,handedness:l,time:s,captureTime:s,epoch:t.epoch,inferMs:d};g(e.frame(h,u,p,m,s).length>0),t.paintWidth=p,t.paintHeight=m,clearTimeout(t.expiry),e.hands.length&&(t.expiry=setTimeout(()=>{t===i&&(e.expire(performance.now()),g(!1),r.clear())},Math.min(265,Math.max(165,(t.gap||0)*2.4+15))))}catch{return S(t)}y(t)}async function x(e,t){clearTimeout(e.watch),e.delegate=t,e.watch=setTimeout(()=>{e===i&&!e.ready&&S(e)},45e3);try{let{HandLandmarker:n}=await xb(async()=>{let{HandLandmarker:e}=await import(`./vision_bundle-68XvD2Ht.js`);return{HandLandmarker:e}},[]);if(e!==i)return;let r=e=>new URL(e,location.href).href,o=r(`/morph-interactive-art/hand/hand_landmarker.task`),s=await n.createFromOptions({wasmLoaderPath:r(pb),wasmBinaryPath:r(mb)},{baseOptions:{modelAssetPath:o,delegate:t},runningMode:`VIDEO`,numHands:2,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45});if(e!==i){try{s.close()}catch{}return}clearTimeout(e.watch),e.detector=s,e.ready=!0,e.reported||(e.reported=!0,l(`camera`),l(`camera_auth`,`granted`)),a!==`hidden`&&(a=`open`),m(),y(e)}catch{e===i&&S(e)}}function S(e){if(e!==i)return;if(e.delegate!==`GPU`)return v(`model`);let t=a===`hidden`;if(_(e),e.detector){try{e.detector.close()}catch{}e.detector=null}e.ready=!1,t||(a=`loading`),m(),x(e,`CPU`)}async function C(){if(i)return;if(l(`attempt`),!navigator.mediaDevices?.getUserMedia)return v(`unsupported`);let e={epoch:0};i=e,a=`waiting`,o=``,m();try{let t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:`user`,width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}}});if(e!==i)return wb(t);e.stream=t;let r=t.getVideoTracks()[0];if(!r||r.readyState===`ended`)return v(`missing`);if(r.onended=()=>{e===i&&v(`busy`)},a=`loading`,n.muted=!0,n.playsInline=!0,n.srcObject=t,m(),e.watch=setTimeout(()=>{i===e&&v(`model`)},3e4),await n.play(),e!==i)return;x(e,`GPU`)}catch(t){if(e!==i)return;v({NotAllowedError:`denied`,SecurityError:`denied`,NotFoundError:`missing`,OverconstrainedError:`missing`,NotReadableError:`busy`,AbortError:`busy`}[t.name]||(e.stream?`model`:`busy`))}}Cb(`enable`).onclick=()=>{if(s)return C();a=`ask`,o=``,m(),Cb(`allow`).focus()},Cb(`allow`).onclick=()=>{s=!0,C()},Cb(`cancel`).onclick=()=>{a===`ask`&&l(`camera_auth`,`cancel`),v(),Cb(`enable`).focus()},Cb(`stop`).onclick=()=>{v(),Cb(`enable`).focus()},Cb(`fold`).onclick=()=>{a=`hidden`,r.clear(),m(),Cb(`show`).focus()},Cb(`show`).onclick=()=>{a=`open`,m(),Cb(`fold`).focus()},document.addEventListener(`visibilitychange`,()=>{i&&(document.hidden?_(i):y(i))}),window.addEventListener(`pagehide`,()=>v()),m();function w(){return a===`open`&&!document.hidden}return{view:m,previewing:w,draw:function(){w()&&i.paintWidth&&r.draw(e.hands,i.paintWidth,i.paintHeight)},lag:function(){return d()&&i?.ready&&i.count>6?i.lag:0}}}(i);s8=C.view;let w=matchMedia(`(pointer:coarse)`).matches,T=Math.min(devicePixelRatio,w?1.35:1.5),E=[...new Set(w?[T,1,.85]:[T,Math.max(1,T-.25),1])].filter(e=>e<=T+1e-6),D={level:0,calm:0,hold:0,backoff:8e3,lastUp:-1e9,cap:!1,skip:!1};function O(t,n){D.hold=n+($&&t>D.level?900:2500),D.level=t,e.setPixelRatio(E[t]),e.setSize(innerWidth,innerHeight,!1)}function k(e,t){if(E.length<2||e<D.hold)return;let n=C.lag();n?n>($?48:75)&&(D.level<E.length-1||$!==0&&!D.cap)?(e-D.lastUp<2e4&&(D.backoff=Math.min(64e3,D.backoff*2)),D.level<E.length-1?O(D.level+1,e):(D.cap=!0,D.hold=e+2500),D.calm=0):n<($?36:60)?(D.calm+=t,(D.level||D.cap)&&D.calm>D.backoff&&(D.lastUp=e,D.cap?(D.cap=!1,D.hold=e+2500):O(D.level-1,e),D.calm=0)):D.calm=0:(D.cap=!1,D.level&&O(0,e),D.calm=0)}function A(){let n=innerWidth/innerHeight,r=n<1?Math.max(890,1320*n):Math.min(1810,Math.max(1390,941*n)),i=n<1?630+Math.max(0,n-.65)*365:Math.min(836,570+r*.159),a=n<1?478:470.5;t.left=i-r/2,t.right=i+r/2,t.top=-a+r/(n*2),t.bottom=-a-r/(n*2),t.updateProjectionMatrix(),e.setPixelRatio(E[D.level]),e.setSize(innerWidth,innerHeight,!1)}A(),window.addEventListener(`resize`,A);let j=matchMedia(`(prefers-reduced-motion: reduce)`);if(!j.matches)for(let n of r){let r=[];n.scene.traverse(e=>{e.visible||=(r.push(e),!0)}),e.render(n.scene,t);for(let e of r)e.visible=!1}e.render(r[0].scene,t);let M=function(e,t,n,r){let i=e=>document.querySelector(e),a=i(`#opening`),o=i(`#mouseHelp`);i(`#camera`);let s=i(`#dual`),c=-1,l=()=>!n.held&&!t.busy,u={rotate:e=>t.rotate(e),zoom:e=>t.magnify(e),bloom:e=>t.blossom(e),wave:()=>t.scatter(r.matches,t.charge>=1)};function d(e,n){!l()||t.intent===`AIMING`&&t.hasPull!==!1&&e!==`bloom`||u[e](n)}let f=(t,n)=>e.events.addEventListener(t,e=>n(e.detail));f(`rotationChange`,e=>{e.source===`hand`?t.handRotation&&d(`rotate`,e.roll?e.roll*1.65:e.dy):d(`rotate`,e.dy)}),f(`zoomChange`,e=>{if(e.source!==`hand`)return d(`zoom`,e.scale);l()&&t.intent===`ZOOM`&&t.magnify(e.scale,!0)}),f(`bloomChange`,e=>d(`bloom`,e.value)),f(`wave`,()=>{t.id===`couture`&&d(`wave`)}),f(`inputReset`,e=>{e.reason===`reset`?t.reset():[`suspended`,`blur`].includes(e.reason)&&!n.held&&(t.cancelFlight?.(),t.freeze?.())});for(let[e,t]of[[`#help`,`#gestureHelp`],[`#helpMouse`,`#mouseHelp`],[`#helpKeys`,`#keyHelp`]]){let n=i(e),r=i(t);n.onclick=()=>{r.hidden=!r.hidden,n.setAttribute(`aria-expanded`,String(!r.hidden))}}s.onclick=()=>{if(e.touching)return;let t=s.getAttribute(`aria-pressed`)!==`true`;e.dualTouch(t),s.setAttribute(`aria-pressed`,String(t))},a.oninput=()=>d(`bloom`,a.valueAsNumber/100);for(let e of o.querySelectorAll(`[data-action]`))e.onclick=()=>d(e.dataset.action,+e.dataset.step);let p={j:[`rotate`,-.48],l:[`rotate`,.48],"=":[`zoom`,1.12],"+":[`zoom`,1.12],"-":[`zoom`,.89],f:[`bloom`,0],b:[`bloom`,1],w:[`wave`]};window.addEventListener(`keydown`,e=>{if(t.travelling||!i(`aside`).hidden||e.metaKey||e.ctrlKey||e.altKey||e.target.matches(`input`))return;let n=e.key.toLowerCase();n===`0`?i(`#reset`).click():Object.hasOwn(p,n)&&(e.preventDefault(),d(...p[n]))});let m=[...o.querySelectorAll(`[data-action="rotate"]`)];return function(e){let n=typeof t.circleDir==`number`?t.circleDir:0;for(let e of m){let t=n!==0&&Math.sign(+e.dataset.step)===n;e.classList.contains(`active`)!==t&&e.classList.toggle(`active`,t)}if(!o.hidden&&document.activeElement!==a&&typeof t.opening==`number`){let e=Math.round(t.opening*100);(e!==c||a.valueAsNumber!==e)&&(a.value=e,c=e)}}}(i,m,u,j);p8();let N=0,P=0;e.setAnimationLoop(n=>{let a=Math.min(64,Math.max(0,n-P));if(P=n,j.matches||(N+=a/1e3),k(n,a),i.advance(a,C.previewing(),performance.now()),C.draw(),f.current){let e=f.frame(N,a/1e3);e!==null&&x(e);return}let o=r[$];o.update(N,a/1e3),M(n),D.skip=D.cap&&$!==0?!D.skip:!1,D.skip||e.render(o.scene,t)})}