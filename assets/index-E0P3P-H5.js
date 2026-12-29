(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var hr={rifle:{id:`rifle`,name:`Service Rifle`,damage:18,pellets:1,rpm:420,mag:30,reserve:150,maxReserve:300,spread:.018,range:78,reload:1.7,automatic:!0,burst:0,projectile:!1,splash:0,unlockCost:0,shop:!0},carbine:{id:`carbine`,name:`Tactical Carbine`,damage:16,pellets:1,rpm:640,mag:32,reserve:150,maxReserve:300,spread:.022,range:70,reload:1.55,automatic:!0,burst:0,projectile:!1,splash:0,unlockCost:200,shop:!0},shotgun:{id:`shotgun`,name:`Combat Shotgun`,damage:11,pellets:8,rpm:72,mag:6,reserve:50,maxReserve:100,spread:.11,range:22,reload:2.1,automatic:!1,burst:0,projectile:!1,splash:0,unlockCost:400,shop:!0},burst:{id:`burst`,name:`Burst Assault Rifle`,damage:20,pellets:1,rpm:520,mag:30,reserve:150,maxReserve:300,spread:.014,range:82,reload:1.65,automatic:!1,burst:3,projectile:!1,splash:0,unlockCost:700,shop:!0},lmg:{id:`lmg`,name:`Heavy LMG`,damage:15,pellets:1,rpm:780,mag:80,reserve:150,maxReserve:300,spread:.038,range:74,reload:2.6,automatic:!0,burst:0,projectile:!1,splash:0,unlockCost:1100,shop:!0},minigun:{id:`minigun`,name:`Minigun`,damage:30,pellets:1,rpm:1e3,mag:300,reserve:0,maxReserve:0,spread:.035,range:70,reload:0,automatic:!0,burst:0,projectile:!1,splash:0,unlockCost:0,shop:!1},sniper:{id:`sniper`,name:`Marksman Rifle`,damage:88,pellets:1,rpm:42,mag:5,reserve:20,maxReserve:40,spread:.002,range:120,reload:2.2,automatic:!1,burst:0,projectile:!1,splash:0,unlockCost:0,shop:!1},rocket:{id:`rocket`,name:`Rocket Launcher`,damage:92,pellets:1,rpm:36,mag:1,reserve:4,maxReserve:8,spread:.004,range:90,reload:2.4,automatic:!1,burst:0,projectile:!0,splash:5.5,unlockCost:0,shop:!1},sidearm:{id:`sidearm`,name:`Service Pistol`,damage:22,pellets:1,rpm:280,mag:12,reserve:30,maxReserve:100,spread:.02,range:42,reload:1.2,automatic:!1,burst:0,projectile:!1,splash:0,unlockCost:0,shop:!1}},us=[`rifle`,`carbine`,`shotgun`,`burst`,`lmg`],il=[{id:`health`,name:`Max Health`,blurb:`+12 HP per rank`,max:5,costs:[100,200,350,550,800]},{id:`shield`,name:`Max Shield`,blurb:`+10 shield capacity`,max:5,costs:[100,200,350,550,800]},{id:`speed`,name:`Move Speed`,blurb:`+4% movement`,max:5,costs:[90,180,300,480,700]},{id:`capture`,name:`Capture Speed`,blurb:`+8% capture rate`,max:5,costs:[110,220,380,580,850]},{id:`spawn`,name:`Bot Support`,blurb:`Faster Blue soldiers`,max:5,costs:[125,250,425,650,950]},{id:`coins`,name:`Coin Multiplier`,blurb:`+10% coins and +10 match coin cap per level (50 at level 0, 100 at level 5)`,max:5,costs:[150,300,500,750,1050]}],nu=`urban-front-difficulty`,i={easy:{reaction:.75,spread:1.9,fireDelay:1.35,coverChance:.4,nadeInterval:2.2,nadeChance:.35,capture:.88,teamwork:0},normal:{reaction:0,spread:.85,fireDelay:.94,coverChance:1,nadeInterval:.9,nadeChance:1,capture:1,teamwork:1},hard:{reaction:.25,spread:.55,fireDelay:.85,coverChance:1,nadeInterval:.6,nadeChance:1,capture:1.12,teamwork:1.6}},a={reaction:0,spread:1,fireDelay:1,coverChance:1,nadeInterval:1,nadeChance:1,capture:1,teamwork:0};function o(e){return e===`easy`||e===`normal`||e===`hard`}var s=`urban-front-sens`,c=.3,l=.85;function u(e){return Number.isFinite(e)?Math.max(c,Math.min(2,Math.round(e*20)/20)):l}function d(){try{let e=localStorage.getItem(s);if(e!==null)return u(Number(e))}catch{}return l}function f(e){let t=u(e);try{localStorage.setItem(s,String(t))}catch{}return t}var p={shotgun:`Combat Shotgun`,rocket:`Rocket Launcher`,lmg:`Heavy LMG`,sniper:`Marksman Rifle`,shield:`Shield Cell`,medkit:`Medkit`,grenade:`Grenades`},m=1e3,h=1001,g=1002,_=1003,v=1004,y=1005,b=1006,x=1007,S=1008,C=1009,w=1010,T=1011,E=1012,D=1013,O=1014,k=1015,A=1016,j=1017,M=1018,ee=1020,N=35902,P=35899,te=1021,ne=1022,re=1023,ie=1026,ae=1027,oe=1028,se=1029,ce=1030,le=1031,ue=1033,de=33776,fe=33777,pe=33778,me=33779,he=35840,ge=35841,_e=35842,ve=35843,ye=36196,be=37492,xe=37496,Se=37488,Ce=37489,we=37490,Te=37491,Ee=37808,et=37809,tt=37810,nt=37811,rt=37812,it=37813,at=37814,ot=37815,st=37816,ct=37817,lt=37818,ut=37819,F=37820,dt=37821,ft=36492,pt=36494,I=36495,mt=36283,L=36284,ht=36285,gt=36286,_t=2300,vt=2301,yt=2302,bt=2303,xt=2400,St=2401,Ct=2402,wt=3200,Tt=`srgb`,Et=`srgb-linear`,en=`linear`,tn=`srgb`,nn=7680,rn=35044,an=2e3;function on(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var sn={};function cn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ln(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function un(...e){let t=e.join(` `);t in sn||(sn[t]=!0,R(...e))}var dn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mn=Math.PI/180,hn=180/Math.PI;function gn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pn[e&255]+pn[e>>8&255]+pn[e>>16&255]+pn[e>>24&255]+`-`+pn[t&255]+pn[t>>8&255]+`-`+pn[t>>16&15|64]+pn[t>>24&255]+`-`+pn[n&63|128]+pn[n>>8&255]+`-`+pn[n>>16&255]+pn[n>>24&255]+pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]).toLowerCase()}function _n(e,t,n){return Math.max(t,Math.min(n,e))}function vn(e,t,n){return(1-n)*e+n*t}function yn(e){return 2**Math.floor(Math.log2(e))}function bn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this.z=_n(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this.z=_n(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sn=new V,Cn=new xn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return un(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return un(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return un(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wn=new H,Tn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:Et,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?en:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Et]:{primaries:t,whitePoint:r,transfer:en,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=on(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=on(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new V,ur=class e extends fn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=h,i=h,a=b,o=S,s=re,c=C,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=gn(),this.name=``,this.source=new or(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case m:e.x-=Math.floor(e.x);break;case h:e.x=e.x<0?0:1;break;case g:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case m:e.y-=Math.floor(e.y);break;case h:e.y=e.y<0?0:1;break;case g:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1;var dr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_n(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this.z=_n(this.z,e.z,t.z),this.w=_n(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this.z=_n(this.z,e,t),this.w=_n(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:b,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ur({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:b,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_,this.minFilter=_,this.wrapR=h,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_,this.minFilter=_,this.wrapR=h,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),i=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yr,e,br)}lookAt(e,t,n){let r=this.elements;return Cr.subVectors(e,t),Cr.lengthSq()===0&&(Cr.z=1),Cr.normalize(),xr.crossVectors(n,Cr),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cr.x+=1e-4:Cr.z+=1e-4,Cr.normalize(),xr.crossVectors(n,Cr)),xr.normalize(),Sr.crossVectors(Cr,xr),r[0]=xr.x,r[4]=Sr.x,r[8]=Cr.x,r[1]=xr.y,r[5]=Sr.y,r[9]=Cr.y,r[2]=xr.z,r[6]=Sr.z,r[10]=Cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),s=_r.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vr.copy(this);let c=1/a,l=1/o,u=1/s;return vr.elements[0]*=c,vr.elements[1]*=c,vr.elements[2]*=c,vr.elements[4]*=l,vr.elements[5]*=l,vr.elements[6]*=l,vr.elements[8]*=u,vr.elements[9]*=u,vr.elements[10]*=u,t.setFromRotationMatrix(vr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=an,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=an,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new V,vr=new gr,yr=new V(0,0,0),br=new V(1,1,1),xr=new V,Sr=new V,Cr=new V,wr=new gr,Tr=new xn,Er=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_n(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_n(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER=`XYZ`;var ei=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ti=0,ni=new V,ri=new xn,ii=new gr,ai=new V,oi=new V,si=new V,ci=new xn,li=new V(1,0,0),ui=new V(0,1,0),di=new V(0,0,1),fi={type:`added`},pi={type:`removed`},mi={type:`childadded`,child:null},hi={type:`childremoved`,child:null},gi=!0,_i=!0,vi=class e extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=gn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Er,r=new xn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gr},normalMatrix:{value:new H}}),this.matrix=new gr,this.matrixWorld=new gr,this.matrixAutoUpdate=gi,this.matrixWorldAutoUpdate=_i,this.matrixWorldNeedsUpdate=!1,this.layers=new ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(li,e)}rotateY(e){return this.rotateOnAxis(ui,e)}rotateZ(e){return this.rotateOnAxis(di,e)}translateOnAxis(e,t){return ni.copy(e).applyQuaternion(this.quaternion),this.position.add(ni.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(li,e)}translateY(e){return this.translateOnAxis(ui,e)}translateZ(e){return this.translateOnAxis(di,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ai.copy(e):ai.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(oi,ai,this.up):ii.lookAt(ai,oi,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(ii),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,e,si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return un(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){un(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return un(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){un(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i=e}};vi.DEFAULT_UP=new V(0,1,0);var yi=class extends vi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bi={type:`move`},xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ci={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Ti(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=_n(t,0,1),n=_n(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ti(i,r,e+1/3),this.g=Ti(i,r,e),this.b=Ti(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Si[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return er.workingToColorSpace(Ei.copy(this),e),Math.round(_n(Ei.r*255,0,255))*65536+Math.round(_n(Ei.g*255,0,255))*256+Math.round(_n(Ei.b*255,0,255))}getHexString(e=Tt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(Ei.copy(this),t);let n=Ei.r,r=Ei.g,i=Ei.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=Tt){er.workingToColorSpace(Ei.copy(this),e);let t=Ei.r,n=Ei.g,r=Ei.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wi),Ci.s===0&&(Ci.h=wi.h),wi.s===0&&(wi.h=Ci.h);let n=vn(Ci.h,wi.h,t),r=vn(Ci.s,wi.s,t),i=vn(Ci.l,wi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new U;U.NAMES=Si;var ea=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ta=class extends vi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=new V,ra=new V,ia=new V,aa=new V,oa=new V,sa=new V,ca=new V,la=new V,ua=new V,da=new V,fa=new dr,pa=new dr,ma=new dr,ha=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),na.subVectors(e,t),r.cross(na);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){na.subVectors(r,t),ra.subVectors(n,t),ia.subVectors(e,t);let a=na.dot(na),o=na.dot(ra),s=na.dot(ia),c=ra.dot(ra),l=ra.dot(ia),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,aa)!==null&&aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,aa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,aa.x),s.addScaledVector(a,aa.y),s.addScaledVector(o,aa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fa,i.x),a.addScaledVector(pa,i.y),a.addScaledVector(ma,i.z),a}static isFrontFacing(e,t,n,r){return na.subVectors(n,t),ra.subVectors(e,t),na.cross(ra).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return na.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),na.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;oa.subVectors(r,n),sa.subVectors(i,n),la.subVectors(e,n);let s=oa.dot(la),c=sa.dot(la);if(s<=0&&c<=0)return t.copy(n);ua.subVectors(e,r);let l=oa.dot(ua),u=sa.dot(ua);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(oa,a);da.subVectors(e,i);let f=oa.dot(da),p=sa.dot(da);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ca.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ca,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(oa,a).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ga=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(va.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(va.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=va.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,va):va.fromBufferAttribute(r,t),va.applyMatrix4(e.matrixWorld),this.expandByPoint(va);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,va),va.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ea),eo.subVectors(this.max,Ea),ba.subVectors(e.a,Ea),xa.subVectors(e.b,Ea),Sa.subVectors(e.c,Ea),!io(ro,ba,xa,Sa,eo)))return!1;Ca.subVectors(xa,ba),wa.subVectors(Sa,xa),Ta.subVectors(ba,Sa);let t=[0,-Ca.z,Ca.y,0,-wa.z,wa.y,0,-Ta.z,Ta.y,Ca.z,0,-Ca.x,wa.z,0,-wa.x,Ta.z,0,-Ta.x,-Ca.y,Ca.x,0,-wa.y,wa.x,0,-Ta.y,Ta.x,0];return io(t,ba,xa,Sa,eo)?(to.crossVectors(Ca,wa),t=[to.x,to.y,to.z],io(t,ba,xa,Sa,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,va).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(va).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_a=[new V,new V,new V,new V,new V,new V,new V,new V],va=new V,ya=new ga,ba=new V,xa=new V,Sa=new V,Ca=new V,wa=new V,Ta=new V,Ea=new V,eo=new V,to=new V,no=new V,ro=[1,0,0,0,1,0,0,0,1];function io(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){no.fromArray(e,a);let o=i.x*Math.abs(no.x)+i.y*Math.abs(no.y)+i.z*Math.abs(no.z),s=t.dot(no),c=n.dot(no),l=r.dot(no);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ao=new V,oo=new B,so=0,co=class extends fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:so++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rn,this.updateRanges=[],this.gpuType=k,this.version=0,this._normalizationScale=e===void 0?void 0:bn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix4(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyNormalMatrix(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.transformDirection(e),this.setXYZ(t,ao.x,ao.y,ao.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},lo=class extends co{constructor(e,t,n){super(new Uint16Array(e),t,n)}},uo=class extends co{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fo=class extends co{constructor(e,t,n){super(new Float32Array(e),t,n)}},po=new ga,mo=new V,ho=new V,go=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?po.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(mo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(ho)),this.expandByPoint(mo.copy(e.center).sub(ho)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_o=0,vo=new gr,yo=new vi,bo=new V,xo=new ga,So=new ga,Co=new V,wo=new V,To=new V,Eo=class e extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_o++}),this.uuid=gn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?uo:lo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vo.makeRotationFromQuaternion(e),this.applyMatrix4(vo),this}rotateX(e){return vo.makeRotationX(e),this.applyMatrix4(vo),this}rotateY(e){return vo.makeRotationY(e),this.applyMatrix4(vo),this}rotateZ(e){return vo.makeRotationZ(e),this.applyMatrix4(vo),this}translate(e,t,n){return vo.makeTranslation(e,t,n),this.applyMatrix4(vo),this}scale(e,t,n){return vo.makeScale(e,t,n),this.applyMatrix4(vo),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new fo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ga);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,xo.min),To.addVectors(this.boundingBox.max,xo.max),this.boundingBox.expandByPoint(wo),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(xo.min),this.boundingBox.expandByPoint(xo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(xo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(xo.min,So.min),To.addVectors(xo.max,So.max),xo.expandByPoint(wo),xo.expandByPoint(To)):(xo.expandByPoint(So.min),xo.expandByPoint(So.max))}xo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Co.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Co));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Co.fromBufferAttribute(a,t),o&&(bo.fromBufferAttribute(e,t),Co.add(bo)),r=Math.max(r,n.distanceToSquared(Co))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new co(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new co(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Co.fromBufferAttribute(e,t),Co.normalize(),e.setXYZ(t,Co.x,Co.y,Co.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new co(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},es=new V,ts=new V,ns=new H,rs=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=gn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nn,this.stencilZFail=nn,this.stencilZPass=nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=new V,ss=new V,cs=new V,ls=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,ne=T-N*D,re=E-P*D,ie=O-N*A,ae=k-P*A,oe=j-N*ee,se=M-P*ee,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=te*(ce*D+le*A+ue*ee);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new gr,ps=new t,ms=new go,hs=new V,gs=new V,_s=new V,vs=new V,ys=new V,bs=new V,xs=new V,Ss=new B,Cs=new B,ws=new B,Ts=new dr,Es=new dr,ec=new V,tc=new V,W=class extends vi{constructor(e=new Eo,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Es.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ts.fromBufferAttribute(a[e],t),o?Es.addScaledVector(Ts,r):Es.addScaledVector(Ts.sub(n),r))}n.add(Es)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gs),e.getVertexAttribute(`position`,c,_s),e.getVertexAttribute(`position`,l,vs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tc.copy(s),tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tc);return c<n.near||c>n.far?null:{distance:c,point:tc.clone(),object:e}}(e,t,n,r,gs,_s,vs,ec);if(u){let t=new V;ha.getBarycoord(ec,gs,_s,vs,t),i&&(e.getVertexAttribute(`uv`,s,Ss),e.getVertexAttribute(`uv`,c,Cs),e.getVertexAttribute(`uv`,l,ws),u.uv=new B().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ss),e.getVertexAttribute(`uv1`,c,Cs),e.getVertexAttribute(`uv1`,l,ws),u.uv1=new B().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),o&&(e.getVertexAttribute(`normal`,s,ys),e.getVertexAttribute(`normal`,c,bs),e.getVertexAttribute(`normal`,l,xs),u.normal=new V().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ha.getNormal(gs,_s,vs,n.normal),u.face=n,u.barycoord=t}return u}var rc=class extends ur{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_,l=_,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ic=new go,ac=new B(.5,.5),oc=new V,sc=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=an,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ic.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ic.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ic)}intersectsSprite(e){return ic.center.set(0,0,0),ic.radius=.7071067811865476+ac.distanceTo(e.center),ic.applyMatrix4(e.matrixWorld),this.intersectsSphere(ic)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oc.x=r.normal.x>0?e.max.x:e.min.x,oc.y=r.normal.y>0?e.max.y:e.min.y,oc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=new gr,lc=class e{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sc),n[e].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uc=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dc=new gr,fc=new t,pc=new go,mc=new V,hc=class extends vi{constructor(e=new Eo,t=new uc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=i,e.ray.intersectsSphere(pc)===!1)return;dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);mc.fromBufferAttribute(l,n),gc(mc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)mc.fromBufferAttribute(l,a),gc(mc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gc(e,t,n,r,i,a,o){let s=fc.distanceSqToPoint(e);if(s<n){let n=new V;fc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _c=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends ur{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yc=class extends ur{constructor(e,t,n=O,r,i,a,o=_,s=_,c,l=ie,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bc=class extends yc{constructor(e,t=O,n=301,r,i,a=_,o=_,s,c=ie){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xc=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sc=class e extends Eo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new fo(c,3)),this.setAttribute(`normal`,new fo(l,3)),this.setAttribute(`uv`,new fo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cc=class e extends Eo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new fo(a,3)),this.setAttribute(`normal`,new fo(o,3)),this.setAttribute(`uv`,new fo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wc=class e extends Eo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new fo(u,3)),this.setAttribute(`normal`,new fo(d,3)),this.setAttribute(`uv`,new fo(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tc=class e extends Eo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new fo(i,3)),this.setAttribute(`normal`,new fo(i.slice(),3)),this.setAttribute(`uv`,new fo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ec=class e extends Tc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},el=class e extends Eo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new fo(p,3)),this.setAttribute(`normal`,new fo(m,3)),this.setAttribute(`uv`,new fo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tl=class e extends Eo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new fo(s,3)),this.setAttribute(`normal`,new fo(c,3)),this.setAttribute(`uv`,new fo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nl=class e extends Eo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new fo(p,3)),this.setAttribute(`normal`,new fo(m,3)),this.setAttribute(`uv`,new fo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(al(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(al(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=rl(e[n]);for(let e in r)t[e]=r[e]}return t}function al(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ol(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var sl={clone:rl,merge:n},cl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ll=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ul=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cl,this.fragmentShader=ll,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends ul{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fl=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pl=class extends as{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ml=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=wt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _l(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var vl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},yl=class extends vl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xt,endingEnd:xt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case St:i=e,o=2*t-n;break;case Ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case St:a=e,s=2*n-t;break;case Ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},bl=class extends vl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xl=class extends vl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sl=class extends vl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Tl(n,t,g,y,r);i[p]=Cl(x,o,_,b,m)}return i}};function Cl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function wl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Tl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Cl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=wl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var El=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gl(t,this.TimeBufferType),this.values=gl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gl(e.times,Array),values:gl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_l(e.settings)&&(n.settings={inTangents:gl(e.settings.inTangents,Array),outTangents:gl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _t:t=this.InterpolantFactoryMethodDiscrete;break;case vt:t=this.InterpolantFactoryMethodLinear;break;case yt:t=this.InterpolantFactoryMethodSmooth;break;case bt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _t;case this.InterpolantFactoryMethodLinear:return vt;case this.InterpolantFactoryMethodSmooth:return yt;case this.InterpolantFactoryMethodBezier:return bt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_l(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_l(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_l(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}El.prototype.ValueTypeName=``,El.prototype.TimeBufferType=Float32Array,El.prototype.ValueBufferType=Float32Array,El.prototype.DefaultInterpolation=vt;var r=class extends El{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=_t,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends El{constructor(e,t,n,r){super(e,t,n,r)}};ru.prototype.ValueTypeName=`color`;var iu=class extends El{constructor(e,t,n,r){super(e,t,n,r)}};iu.prototype.ValueTypeName=`number`;var au=class extends vl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ou=class extends El{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};ou.prototype.ValueTypeName=`quaternion`,ou.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends El{constructor(e,t,n){super(e,t,n)}};su.prototype.ValueTypeName=`string`,su.prototype.ValueBufferType=Array,su.prototype.DefaultInterpolation=_t,su.prototype.InterpolantFactoryMethodLinear=void 0,su.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends El{constructor(e,t,n,r){super(e,t,n,r)}};cu.prototype.ValueTypeName=`vector`;var lu=class extends vi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uu=class extends lu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},du=new gr,fu=new V,pu=new V,mu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=C,this.map=null,this.mapPass=null,this.matrix=new gr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hu=new V,gu=new xn,_u=new V,vu=class extends vi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gr,this.projectionMatrix=new gr,this.projectionMatrixInverse=new gr,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hu,gu,_u),_u.x===1&&_u.y===1&&_u.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,gu,_u.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hu,gu,_u),_u.x===1&&_u.y===1&&_u.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,gu,_u.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yu=new V,bu=new B,xu=new B,Su=class extends vu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yu.x,yu.y).multiplyScalar(-e/yu.z),yu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yu.x,yu.y).multiplyScalar(-e/yu.z)}getViewSize(e,t){return this.getViewBounds(e,bu,xu),t.subVectors(xu,bu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cu=class extends mu{constructor(){super(new Su(90,1,.5,500)),this.isPointLightShadow=!0}},wu=class extends lu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tu=class extends vu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eu=class extends mu{constructor(){super(new Tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ed=class extends lu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new Eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},td=-90,nd=1,rd=class extends vi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Su(td,nd,e,t);r.layers=this.layers,this.add(r);let i=new Su(td,nd,e,t);i.layers=this.layers,this.add(i);let a=new Su(td,nd,e,t);a.layers=this.layers,this.add(a);let o=new Su(td,nd,e,t);o.layers=this.layers,this.add(o);let s=new Su(td,nd,e,t);s.layers=this.layers,this.add(s);let c=new Su(td,nd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},id=class extends Su{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ad=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=od.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function od(){this._document.hidden===!1&&this.reset()}var sd=RegExp(`[\\[\\]\\.:\\/]`,`g`),cd=`[^\\[\\]\\.:\\/]`,ld=`((?:WC+[\\/:])*)`.replace(`WC`,cd),ud=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cd),dd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cd),fd=RegExp(`^`+ld+`([^\\[\\]:\\/]+)?`+ud+dd+`$`),pd=[`material`,`materials`,`bones`,`map`],md=[`__proto__`,`constructor`,`prototype`],hd=class{constructor(e,t,n){let r=n||gd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sd,``)}static parseTrackName(e){let t=fd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(md.includes(r)||md.includes(n.objectIndex)||md.includes(i)||md.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function _d(e,t,n,r){let i=function(e){switch(e){case C:case w:return{byteLength:1,components:1};case E:case T:case A:return{byteLength:2,components:1};case j:case M:return{byteLength:2,components:4};case O:case D:case k:return{byteLength:4,components:1};case N:case P:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case te:return e*t;case oe:case se:return e*t/i.components*i.byteLength;case ce:case le:return e*t*2/i.components*i.byteLength;case ne:return e*t*3/i.components*i.byteLength;case re:case ue:return e*t*4/i.components*i.byteLength;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:case ve:return Math.max(e,16)*Math.max(t,8)/4;case he:case _e:return Math.max(e,8)*Math.max(t,8)/2;case ye:case be:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case we:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case et:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case F:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case dt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ft:case pt:case I:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mt:case L:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}gd.Composite=hd,gd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gd.prototype.GetterByBindingType=[gd.prototype._getValue_direct,gd.prototype._getValue_array,gd.prototype._getValue_arrayElement,gd.prototype._getValue_toArray],gd.prototype.SetterByBindingTypeAndVersioning=[[gd.prototype._setValue_direct,gd.prototype._setValue_direct_setNeedsUpdate,gd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_array,gd.prototype._setValue_array_setNeedsUpdate,gd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_arrayElement,gd.prototype._setValue_arrayElement_setNeedsUpdate,gd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_fromArray,gd.prototype._setValue_fromArray_setNeedsUpdate,gd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yd(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},bd=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sc(5,5,5),i=new ul({name:`CubemapFromEquirect`,uniforms:rl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=b),new rd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rd(1,10,null),this._boxMesh=new W(new Sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sd(e,t,n){return new bd(e,{minFilter:S,generateMipmaps:t,type:A,colorSpace:Et,depthBuffer:n})}function Cd(e,t,n){return new ul({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wd(e){return Cd(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Td(e){return Cd(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ed=256,ef=256,tf=512,nf=class{constructor(e){this._cubeMapGenerator=new xd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(yn(6/i),16),Ed),o=Math.min(2*a,ef),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sd(a,!1,!1),n.texture.minFilter=b);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cd(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yn(n),ef),tf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},rf={basic:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:n([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:n([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:n([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:n([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:n([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:n([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:n([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:n([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};rf.physical={uniforms:n([rf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var af={r:0,b:0,g:0},of=new gr,sf=new H;sf.set(-1,0,0,0,1,0,0,0,1);function cf(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new nf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(af,ol(e)),n.buffers.color.setClear(af.r,af.g,af.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new Sc(1,1,1),new ul({name:`BackgroundCubeMaterial`,uniforms:rl(rf.backgroundCube.uniforms),vertexShader:rf.backgroundCube.vertexShader,fragmentShader:rf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(of.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sf),l.material.toneMapped=er.getTransfer(i.colorSpace)!==tn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new el(2,2),new ul({name:`BackgroundMaterial`,uniforms:rl(rf.background.uniforms),vertexShader:rf.background.vertexShader,fragmentShader:rf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==tn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function lf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function uf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function df(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ff(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pf=256,mf=3,hf=20,gf=256,_f=16,vf=3,yf=new V,bf=new U,xf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(bf));let h=new rd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pf,yn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sd(e,!1,!1),n=Math.log2(e)-mf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gf}u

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
	`),this._integrationMaterial=Cd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_f);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Sf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new xf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new bd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&un(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?uo:lo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ef(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function ep(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mr(h,p,m,u);g.type=k,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function tp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var np={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rp(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Eo;u.setAttribute(`position`,new fo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new fo([0,2,0,0,2,0],2));let d=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new Tu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pr(t,n,{type:A,depthBuffer:!1,stencilBuffer:!1}),c=new pr(t,n,{type:A,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yc(t,n),a===!0&&(l.format=ae,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=np[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ip=new ur,ap=new yc(1,1),op=new bc(1),sp=new mr,cp=new e,lp=new _c,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function hp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=up[i];if(a===void 0&&(a=new Float32Array(i),up[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _p(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vp(e,t){let n=dp[t];n===void 0&&(n=new Int32Array(t),dp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gp(n,t))return;e.uniform2fv(this.addr,t),_p(n,t)}}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gp(n,t))return;e.uniform3fv(this.addr,t),_p(n,t)}}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gp(n,t))return;e.uniform4fv(this.addr,t),_p(n,t)}}function Cp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_p(n,t)}else{if(gp(n,r))return;mp.set(r),e.uniformMatrix2fv(this.addr,!1,mp),_p(n,r)}}function wp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_p(n,t)}else{if(gp(n,r))return;pp.set(r),e.uniformMatrix3fv(this.addr,!1,pp),_p(n,r)}}function Tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_p(n,t)}else{if(gp(n,r))return;fp.set(r),e.uniformMatrix4fv(this.addr,!1,fp),_p(n,r)}}function Ep(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gp(n,t))return;e.uniform2iv(this.addr,t),_p(n,t)}}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gp(n,t))return;e.uniform3iv(this.addr,t),_p(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gp(n,t))return;e.uniform4iv(this.addr,t),_p(n,t)}}function rm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gp(n,t))return;e.uniform2uiv(this.addr,t),_p(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gp(n,t))return;e.uniform3uiv(this.addr,t),_p(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gp(n,t))return;e.uniform4uiv(this.addr,t),_p(n,t)}}function sm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sm(ap):ip,n.setTexture2D(t||a,i)}function lm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cp,i)}function um(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sm(op):lp,n.setTextureCube(t||a,i)}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sp,i)}function fm(e,t){e.uniform1fv(this.addr,t)}function pm(e,t){let n=hp(t,this.size,2);e.uniform2fv(this.addr,n)}function mm(e,t){let n=hp(t,this.size,3);e.uniform3fv(this.addr,n)}function hm(e,t){let n=hp(t,this.size,4);e.uniform4fv(this.addr,n)}function gm(e,t){let n=hp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _m(e,t){let n=hp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vm(e,t){let n=hp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ym(e,t){e.uniform1iv(this.addr,t)}function bm(e,t){e.uniform2iv(this.addr,t)}function xm(e,t){e.uniform3iv(this.addr,t)}function Sm(e,t){e.uniform4iv(this.addr,t)}function Cm(e,t){e.uniform1uiv(this.addr,t)}function wm(e,t){e.uniform2uiv(this.addr,t)}function Tm(e,t){e.uniform3uiv(this.addr,t)}function Em(e,t){e.uniform4uiv(this.addr,t)}function eh(e,t,n){let r=this.cache,i=t.length,a=vp(n,i),o;gp(r,a)||(e.uniform1iv(this.addr,a),_p(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sm(ap):ip;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function th(e,t,n){let r=this.cache,i=t.length,a=vp(n,i);gp(r,a)||(e.uniform1iv(this.addr,a),_p(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cp,a[e])}function nh(e,t,n){let r=this.cache,i=t.length,a=vp(n,i),o;gp(r,a)||(e.uniform1iv(this.addr,a),_p(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sm(op):lp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rh(e,t,n){let r=this.cache,i=t.length,a=vp(n,i);gp(r,a)||(e.uniform1iv(this.addr,a),_p(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sp,a[e])}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return yp;case 35664:return bp;case 35665:return xp;case 35666:return Sp;case 35674:return Cp;case 35675:return wp;case 35676:return Tp;case 5124:case 35670:return Ep;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return rm;case 36294:return im;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return dm}}(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return hm;case 35674:return gm;case 35675:return _m;case 35676:return vm;case 5124:case 35670:return ym;case 35667:case 35671:return bm;case 35668:case 35672:return xm;case 35669:case 35673:return Sm;case 5125:return Cm;case 36294:return wm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return eh;case 35679:case 36299:case 36307:return th;case 35680:case 36300:case 36308:case 36293:return nh;case 36289:case 36303:case 36311:case 36292:return rh}}(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function ch(e,t){e.seq.push(t),e.map[t.id]=t}function lh(e,t,n){let r=e.name,i=r.length;for(sh.lastIndex=0;;){let a=sh.exec(r),o=sh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ch(n,l===void 0?new ih(s,e,t):new ah(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new oh(s),ch(n,e)),n=e}}}var uh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fh=37297,ph=0,mh=new H;function hh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var gh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_h=new V;function vh(e){return e!==``}function yh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(e){return e.replace(xh,Ch)}function Ch(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Sh(n)}var wh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(e){return e.replace(wh,Eh)}function Eh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function eg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var tg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ng={302:`ENVMAP_MODE_REFRACTION`},rg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ig(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return tg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ng[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:rg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vh).join(`
`)).length>0&&(g+=`
`)):(h=[eg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vh).join(`
`),g=[eg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=gh[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){er._getMatrix(mh,er.workingColorSpace,e);let t=`mat3( ${mh.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case en:return[t,`LinearTransferOETF`];case tn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(_h),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_h.x.toFixed(4)}, ${_h.y.toFixed(4)}, ${_h.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vh).join(`
`)),o=Sh(o),o=yh(o,n),o=bh(o,n),s=Sh(s),s=yh(s,n),s=bh(s,n),o=Th(o),s=Th(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dh(i,i.VERTEX_SHADER,v),x=dh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=hh(i,b,`vertex`),n=hh(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new uh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ph++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ag=0,og=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sg(e),t.set(e,n)),n}},sg=class{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}};function cg(e,t,n,r,i,a){let o=new ei,s=new og,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=rf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ft.length-1:null,envMapSize:re?ft[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rf[t];n=sl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ig(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function lg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ug(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ug),r.length>1&&r.sort(t||dg),i.length>1&&i.sort(t||dg)}}}function pg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fg,e.set(t,[i])):n>=r.length?(i=new fg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function mg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var hg=0;function gg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _g(e){let t=new mg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new gr,o=new gr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(gg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=hg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function vg(e){let t=new _g(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function yg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vg(e),t.set(n,[a])):r>=i.length?(a=new vg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Cg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],wg=new gr,Tg=new V,Eg=new V;function e_(e,t,n){let r=new sc,i=new B,a=new B,o=new dr,s=new ml,c=new hl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ul({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:bg,fragmentShader:xg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Eo;m.setAttribute(`position`,new co(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pr(i.x,i.y,{format:ce,type:A,minFilter:b,magFilter:b,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new yc(i.x,i.y,k),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ie,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_}else l.isPointLight?(d.map=new bd(i.x),d.map.depthTexture=new bc(i.x,O)):(d.map=new pr(i.x,i.y),d.map.depthTexture=new yc(i.x,i.y,O)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ie,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=b,d.map.depthTexture.magFilter=b):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tg.setFromMatrixPosition(l.matrixWorld),e.position.copy(Tg),Eg.copy(e.position),Eg.add(Sg[t]),e.up.copy(Cg[t]),e.lookAt(Eg),e.updateMatrixWorld(),n.makeTranslation(-Tg.x,-Tg.y,-Tg.z),wg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(wg,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&y(d,s),d.needsUpdate=!1}v=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function y(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pr(i.x,i.y,{format:ce,type:A}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t_(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let ee=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new dr().fromArray(P),re=new dr().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ee!==t&&(e.activeTexture(t),ee=t)},bindTexture:function(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+k-1:ee);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ee=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):on(`canvas`)}function D(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?en:er.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(t){t.removeEventListener(`dispose`,ne),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let se=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=er.getPrimaries(er.workingColorSpace),r=o.colorSpace===``?null:er.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=ee(o,h),C;if(pe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ae,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ue={[m]:e.REPEAT,[h]:e.CLAMP_TO_EDGE,[g]:e.MIRRORED_REPEAT},de={[_]:e.NEAREST,[v]:e.NEAREST_MIPMAP_NEAREST,[y]:e.NEAREST_MIPMAP_LINEAR,[b]:e.LINEAR,[x]:e.LINEAR_MIPMAP_NEAREST,[S]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&un(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_,s=s!==1003&&s!==1006&&a.mipmaps.length>0?v:_),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),N(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=er.getPrimaries(er.workingColorSpace),r=o.colorSpace===``?null:er.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=ee(o,r);if(o.isDepthTexture)h=M(o.format===ae,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=_d(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=_d(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),N(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),d.clear()}}function r_(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,o_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ul({vertexShader:i_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new el(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s_=class extends fn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new o_,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,w=null,T=null,E=new Su;E.viewport=new dr;let D=new Su;D.viewport=new dr;let k=[E,D],A=new id,j=null,M=null;function N(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}j=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new xi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new xi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new xi,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ae:ie,a=_.stencil?ee:O);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pr(d.textureWidth,d.textureHeight,{format:re,type:C,depthTexture:new yc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pr(f.framebufferWidth,f.framebufferHeight,{format:re,type:C,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=D.near=E.near=t,A.far=D.far=E.far=n,(j!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,E.layers.mask=A.layers.mask&-5,D.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ne(A,i);for(let e=0;e<a.length;e++)ne(a[e],i);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let oe=null,se=new vd;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new Su,o.layers.enable(n),o.viewport=new dr,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new xc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},c_=new gr,l_=new H;l_.set(-1,0,0,0,1,0,0,0,1);function u_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ol(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function d_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p_=null,m_=class{constructor(e={}){let{canvas:t=function(){let e=on(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=C}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,g=new Set([ue,le,se]),_=new Set([C,O,E,ee,j,M]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,D=[],k=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=Tt;let oe=0,de=0,fe=null,pe=-1,me=null,he=new dr,ge=new dr,_e=null,ve=new U(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new dr(0,0,be,xe),Ee=new dr(0,0,be,xe),et=!1,tt=new sc,nt=new lc,rt=!1,it=!1,at=new gr,ot=new V,st=new dr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,L,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Et,en,tn,nn,rn,sn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),z(`WebGLRenderer: `+e.message),e}function dn(){ft=new Cf(F),ft.init(),sn=new r_(F,ft),pt=new df(F,ft,e,sn),I=new t_(F,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),re=F.createFramebuffer(),ie=F.createFramebuffer(),ae=F.createFramebuffer(),mt=new Ef(F),L=new lg,ht=new n_(F,ft,I,L,pt,sn,mt),gt=new Sf(P),_t=new yd(F),ln=new lf(F,_t),vt=new wf(F,_t,mt,ln),yt=new tp(F,vt,_t,ln,mt),tn=new ep(F,pt,ht),wt=new ff(L),bt=new cg(P,gt,ft,pt,ln,wt),xt=new u_(P,L),St=new pg,Ct=new yg(ft),en=new cf(P,gt,I,yt,p,s),Et=new e_(P,yt,pt),un=new d_(F,mt,pt,I),nn=new uf(F,ft,mt),rn=new Tf(F,ft,mt),mt.programs=bt.programs,P.capabilities=pt,P.extensions=ft,P.properties=L,P.renderLists=St,P.shadowMap=Et,P.state=I,P.info=mt}m!==1009&&(N=new rp(m,t.width,t.height,o,r,i));let fn=new s_(P,F);function pn(e){e.preventDefault(),cn(`WebGLRenderer: Context Lost.`),te=!0}function mn(){cn(`WebGLRenderer: Context Restored.`),te=!1;let e=mt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;dn(),mt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function hn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function _n(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),rt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=fn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){fn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=g.has(t)}if(e){let e=fe.texture.type,t=_.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferiv(F.COLOR,0,y))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),N!==null&&N.dispose(),en.dispose(),St.dispose(),Ct.dispose(),ht.dispose(),L.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),ln.dispose(),un.dispose(),bt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),B.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=fe===null?P.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=P.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=L.get(r),S=T.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;wt.setState(r,e,t)}let C=!1,w=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==S.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?C=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==wt.numPlanes||y.numIntersection!==wt.numIntersection)?C=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.morphTargetsCount===v&&y.numLightProbeGrids===Tn(T.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==g)&&(w=!0):C=!0:C=!0:(C=!0,y.__version=r.version);let E=y.currentProgram;(C===!0||w===!0)&&(E=w===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):En(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,E,y));let D=!1,O=!1,k=!1,j=E.getUniforms(),M=y.uniforms;if(I.useProgram(E.program)&&(k=O=D=!0),r.id!==pe&&(pe=r.id,O=!0),D||me!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),j.setValue(F,`projectionMatrix`,e.projectionMatrix),j.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=j.map.cameraPosition;t!==void 0&&t.setValue(F,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&j.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&j.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,k=O=!0)}if(y.needsLights&&(S.state.sunShadowMap.length>0&&j.setValue(F,`sunShadowMap`,S.state.sunShadowMap,ht),S.state.directionalShadowMap.length>0&&j.setValue(F,`directionalShadowMap`,S.state.directionalShadowMap,ht),S.state.spotShadowMap.length>0&&j.setValue(F,`spotShadowMap`,S.state.spotShadowMap,ht),S.state.pointShadowMap.length>0&&j.setValue(F,`pointShadowMap`,S.state.pointShadowMap,ht)),i.isSkinnedMesh){j.setOptional(F,i,`bindMatrix`),j.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),j.setValue(F,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(j.setOptional(F,i,`batchingTexture`),j.setValue(F,`batchingTexture`,i._matricesTexture,ht),j.setOptional(F,i,`batchingIdTexture`),j.setValue(F,`batchingIdTexture`,i._indirectTexture,ht),j.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&j.setValue(F,`batchingColorTexture`,i._colorsTexture,ht));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&tn.update(i,n,E),(O||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,j.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(p_===null&&(p_=new rc(f_,16,16,ce,A),p_.name=`DFG_LUT`,p_.minFilter=b,p_.magFilter=b,p_.wrapS=h,p_.wrapT=h,p_.generateMipmaps=!1,p_.needsUpdate=!0),p_)),O){if(j.setValue(F,`toneMappingExposure`,P.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&xt.refreshFogUniforms(M,a),xt.refreshMaterialUniforms(M,r,Se,xe,T.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=x,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}uh.upload(F,tr(y),M,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(uh.upload(F,tr(y),M,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&j.setValue(F,`center`,i.center),j.setValue(F,`modelViewMatrix`,i.modelViewMatrix),j.setValue(F,`normalMatrix`,i.normalMatrix),j.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,E),un.bind(n,E)}}return E}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let g,_=nn;if(c!==null&&(g=_t.get(c),(_=rn).setIndex(g)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),_.setMode(F.LINES)):_.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?_.setMode(F.LINES):i.isLineLoop?_.setMode(F.LINE_LOOP):_.setMode(F.LINE_STRIP)}else i.isPoints?_.setMode(F.POINTS):i.isSprite&&_.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),T=Ct.get(n),T.init(t),k.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),ne!==null&&ne.updateLights(T.state.lightsArray),it=this.localClippingEnabled,(rt=wt.init(this.clippingPlanes,it))===!0&&wt.setGlobalState(this.clippingPlanes,t),ne!==null&&Et.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),T=k.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){B.stop()}function bn(){B.start()}let B=new vd;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=yt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,st.z,s,t)}}else a.visible&&w.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),rt===!0&&wt.setGlobalState(P.clippingPlanes,n),r&&I.viewport(he.copy(r)),i.length>0&&H(i,t,n),a.length>0&&H(a,t,n),o.length>0&&H(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?A:C,minFilter:S,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ve),(ye=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),lt&&en.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),rt===!0&&wt.setGlobalState(P.clippingPlanes,r),H(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),P.toneMapping=u}function H(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=L.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=bt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,P),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=uh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}B.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&B.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?B.stop():B.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=N!==null&&(fe===null||n)&&N.begin(P,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,fe),T=Ct.get(e,k.length),T.init(t),T.state.textureUnits=ht.getTextureUnits(),k.push(T),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,an,t.reversedDepth),it=this.localClippingEnabled,rt=wt.init(this.clippingPlanes,it),w=St.get(e,D.length),w.init(),D.push(w),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,P.sortObjects)}xn(e,t,0,P.sortObjects),w.finish(),ne!==null&&ne.updateLights(T.state.lightsArray),P.sortObjects===!0&&w.sort(Ce,we),(lt=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&en.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&wt.beginShadows();let i=T.state.shadowsArray;if(Et.render(i,e,t),rt===!0&&wt.endShadows(),(r&&N.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(w,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&en.render(e),Sn(w,e,t)}fe!==null&&de===0&&(ht.updateMultisampleRenderTarget(fe),ht.updateRenderTargetMipmap(fe)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ln.resetDefaultState(),pe=-1,me=null,k.pop(),k.length>0?(T=k[k.length-1],ht.setTextureUnits(T.state.textureUnits),rt===!0&&wt.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,D.pop(),w=D.length>0?D[D.length-1]:null,ne!==null&&ne.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,oe=t,de=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,I.viewport(he),I.scissor(ge),I.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=re),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(he),I.scissor(ge),I.setScissorTest(_e),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ie),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){oe=0,de=0,fe=null,I.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},h_={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},g_=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},__=new Tu(-1,1,1,-1,0,1),v_=new class extends Eo{constructor(){super(),this.setAttribute(`position`,new fo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new fo([0,2,0,0,2,0],2))}},y_=class{constructor(e){this._mesh=new W(v_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,__)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},b_=class extends g_{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ul?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=sl.clone(e.uniforms),this.material=new ul({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y_(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},x_=class extends g_{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},S_=class extends g_{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},C_=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new pr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:A}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new b_(h_),this.copyPass.material.blending=0,this.timer=new ad}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}x_!==void 0&&(r instanceof x_?n=!0:r instanceof S_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},w_={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},T_=class extends g_{constructor(){super(),this.isOutputPass=!0,this.uniforms=sl.clone(w_.uniforms),this.material=new dl({name:w_.name,uniforms:this.uniforms,vertexShader:w_.vertexShader,fragmentShader:w_.fragmentShader}),this._fsQuad=new y_(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},er.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},E_=class extends g_{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},e1={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},t1=class e extends g_{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pr(i,a,{type:A,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new pr(i,a,{type:A,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new pr(i,a,{type:A,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=e1;this.highPassUniforms=sl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ul({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=sl.clone(h_.uniforms),this.blendMaterial=new ul({uniforms:this.copyUniforms,vertexShader:h_.vertexShader,fragmentShader:h_.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new ds,this._fsQuad=new y_(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ul({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ul({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};t1.BlurDirectionX=new B(1,0),t1.BlurDirectionY=new B(0,1);var n1=class{ctx=null;muted=!1;unlock(){this.ctx||=new AudioContext,this.ctx.state===`suspended`&&this.ctx.resume()}setMuted(e){this.muted=e}tone(e,t,n,r,i=0,a=0){if(this.muted||r<=5e-4||(this.unlock(),!this.ctx))return;let o=this.ctx.currentTime+a,s=this.ctx.createOscillator(),c=this.ctx.createGain();s.type=n,s.frequency.setValueAtTime(e,o),i&&s.frequency.exponentialRampToValueAtTime(Math.max(30,e+i),o+t),c.gain.setValueAtTime(r,o),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c).connect(this.ctx.destination),s.start(o),s.stop(o+t+.02)}noise(e,t,n=400,r=2400,i=0){if(this.muted||t<=5e-4||(this.unlock(),!this.ctx))return;let a=this.ctx.currentTime+i,o=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*e),this.ctx.sampleRate),s=o.getChannelData(0);for(let e=0;e<s.length;e++)s[e]=Math.random()*2-1;let c=this.ctx.createBufferSource();c.buffer=o;let l=this.ctx.createBiquadFilter();l.type=`bandpass`,l.frequency.value=(n+r)/2;let u=this.ctx.createGain();u.gain.setValueAtTime(t,a),u.gain.exponentialRampToValueAtTime(1e-4,a+e),c.connect(l).connect(u).connect(this.ctx.destination),c.start(a)}dry(){this.noise(.02,.1,2400,6e3),this.tone(1500,.025,`square`,.04,-600),this.tone(260,.04,`square`,.03,-80,.025)}gun(e,t=1){let n=Math.max(0,Math.min(1,t));if(!(n<=.02))switch(e){case`shotgun`:this.noise(.03,.2*n,2e3,6e3),this.noise(.22,.3*n,140,1500),this.tone(70,.2,`sawtooth`,.1*n,-35),this.tone(48,.25,`sine`,.12*n,-14),this.noise(.08,.12*n,1200,3600,.2),this.tone(320,.04,`square`,.04*n,-120,.24);break;case`sniper`:this.noise(.025,.28*n,2500,8e3),this.noise(.1,.22*n,900,4200),this.tone(200,.22,`square`,.05*n,-130),this.tone(54,.3,`sine`,.12*n,-16),this.noise(.7,.07*n,100,650,.07);break;case`turret`:this.noise(.03,.14*n,1600,5e3),this.noise(.08,.16*n,300,1800),this.tone(88,.09,`sawtooth`,.07*n,-30),this.tone(55,.1,`sine`,.09*n,-10),this.tone(120,.05,`square`,.03*n,-40,.045);break;case`minigun`:this.noise(.03,.1*n,1400,5e3),this.noise(.05,.12*n,350,2e3),this.tone(95,.05,`sawtooth`,.05*n,-20),this.tone(52,.06,`sine`,.07*n,-8);break;case`lmg`:this.noise(.03,.1*n,1400,4500),this.noise(.06,.13*n,400,2200),this.tone(110,.06,`square`,.04*n,-30),this.tone(60,.08,`sine`,.07*n,-10);break;case`rocket`:this.noise(.3,.18*n,120,800),this.tone(64,.28,`sawtooth`,.06*n,50);break;case`sidearm`:this.noise(.02,.14*n,2200,7e3),this.noise(.06,.12*n,900,3200),this.tone(260,.05,`square`,.035*n,-90),this.tone(95,.07,`sine`,.05*n,-20);break;case`burst`:this.noise(.02,.14*n,1800,6e3),this.noise(.05,.13*n,700,3e3),this.tone(190,.05,`triangle`,.045*n,-60),this.tone(75,.06,`sine`,.06*n,-15);break;case`carbine`:this.noise(.02,.13*n,1800,6e3),this.noise(.07,.13*n,600,2800),this.tone(175,.06,`square`,.04*n,-55),this.tone(70,.07,`sine`,.06*n,-15);break;default:this.noise(.025,.16*n,1600,5500),this.noise(.09,.16*n,380,2200),this.tone(140,.08,`square`,.045*n,-45),this.tone(62,.09,`sine`,.08*n,-12)}}minigunSpin(e){e?(this.tone(90,.3,`sawtooth`,.05,260),this.noise(.3,.04,500,2600)):(this.tone(340,.6,`sawtooth`,.05,-280),this.noise(.5,.035,300,1800))}radio(e){this.noise(.05,.03,1800,3400),e===`order`?(this.tone(1850,.05,`square`,.025,0,.04),this.tone(1850,.05,`square`,.025,0,.12)):e===`capture`?(this.tone(1500,.06,`square`,.025,0,.04),this.tone(2e3,.08,`square`,.025,0,.12)):(this.tone(1500,.07,`square`,.025,0,.04),this.tone(1100,.1,`square`,.025,0,.13)),this.noise(.04,.025,1800,3400,.22)}explosion(e=1,t=1){let n=Math.max(0,Math.min(1,e));if(n<=.02)return;let r=Math.min(1.6,Math.max(.6,t));this.noise(.04,.3*n,1500,6e3),this.noise(.55,.38*n,70,900),this.tone(58,.45,`sawtooth`,.11*n,-20),this.tone(95,.18,`square`,.04*n,-50,.03),this.noise(.25,.08*n,900,3e3,.12),this.tone(40,.9*r,`sine`,.16*n,-8),this.noise(.9*r,.12*n,30,220,.08)}mortarWhistle(e,t=1){let n=Math.max(0,Math.min(1,t));n<=.02||e<=.1||(this.tone(1500,e,`sine`,.05*n,-1e3),this.tone(1520,e,`triangle`,.02*n,-1020,.02))}footstep(e=!1,t=!1,n=`concrete`){let r=t?.025:e?.07:.05;n===`metal`?(this.noise(.04,r*.8,900,4200),this.tone(e?330:280,.09,`triangle`,r*.55,-60)):n===`dirt`?(this.noise(.09,r*1.1,80,380),this.tone(e?70:60,.06,`sine`,r*.5,-15)):(this.noise(.05,r,120,520),this.tone(e?95:80,.05,`sine`,r*.7,-25))}hit(){this.tone(880,.05,`square`,.04)}headshot(){this.tone(1560,.07,`triangle`,.07),this.tone(2100,.1,`sine`,.05,0,.035)}killConfirm(){this.tone(660,.07,`square`,.04),this.tone(990,.1,`square`,.04,0,.06)}pickup(e){e===`shield`?(this.tone(520,.08,`sine`,.05),this.tone(780,.12,`sine`,.04)):e===`medkit`?(this.tone(420,.1,`triangle`,.05),this.tone(640,.12,`triangle`,.04)):(this.tone(300,.08,`square`,.04),this.tone(460,.1,`square`,.035))}capture(){this.tone(392,.12,`triangle`,.05),this.tone(523,.16,`triangle`,.05),this.tone(659,.22,`triangle`,.045)}alarm(){this.tone(740,.18,`square`,.04),this.tone(560,.18,`square`,.035)}baseLost(){this.tone(523,.16,`sawtooth`,.05),this.tone(392,.2,`sawtooth`,.05,0,.14),this.tone(294,.3,`sawtooth`,.05,0,.3)}streak(){this.tone(440,.09,`triangle`,.05),this.tone(660,.09,`triangle`,.05,0,.09),this.tone(880,.18,`triangle`,.05,0,.18)}uavPing(){this.tone(1200,.5,`sine`,.04,-700),this.tone(900,.5,`sine`,.03,-500,.25)}ui(){this.tone(480,.05,`triangle`,.03)}hurt(){this.tone(140,.1,`sawtooth`,.04,-40)}},r1=6,i1=class{cells=new Map;seen;stamp=1;boxes;constructor(e){this.boxes=e,this.seen=new Uint32Array(e.length),e.forEach((e,t)=>{e._i=t;let n=Math.floor(e.minX/r1),r=Math.floor(e.maxX/r1),i=Math.floor(e.minZ/r1),a=Math.floor(e.maxZ/r1);for(let t=n;t<=r;t++)for(let n=i;n<=a;n++){let r=t*73856093^n*19349663,i=this.cells.get(r);i?i.push(e):this.cells.set(r,[e])}})}forEach(e,t,n,r,i){this.stamp+=1,this.stamp===0xffffffff&&(this.seen.fill(0),this.stamp=1);let a=Math.floor(e/r1),o=Math.floor(t/r1),s=Math.floor(n/r1),c=Math.floor(r/r1);for(let e=a;e<=o;e++)for(let t=s;t<=c;t++){let n=this.cells.get(e*73856093^t*19349663);if(n)for(let e of n){let t=e._i??-1;t<0||this.seen[t]===this.stamp||(this.seen[t]=this.stamp,i(e))}}}},a1=null;function o1(e,t){let n=e.slice(t),r=[],i=(e,t)=>{let n=Math.abs(e.maxY-t.maxY);return e.minX<=t.maxX+.05&&t.minX<=e.maxX+.05&&e.minZ<=t.maxZ+.05&&t.minZ<=e.maxZ+.05&&Math.abs(e.minY-t.minY)<.01&&n>.01&&n<=.5},a=new Set;for(let e of n){if(a.has(e))continue;let t=[e];a.add(e);for(let e=0;e<t.length;e++)for(let r of n)!a.has(r)&&i(t[e],r)&&(a.add(r),t.push(r));if(t.length<2){r.push({...e,stair:!0});continue}t.sort((e,t)=>e.maxY-t.maxY);let o=t[0],s=t[t.length-1],c=(s.minX+s.maxX-o.minX-o.maxX)/2,l=(s.minZ+s.maxZ-o.minZ-o.maxZ)/2,u=Math.abs(c)>=Math.abs(l),d=o.maxY,f=s.maxY,p=(f-d)/(t.length-1);r.push({minX:Math.min(...t.map(e=>e.minX)),maxX:Math.max(...t.map(e=>e.maxX)),minZ:Math.min(...t.map(e=>e.minZ)),maxZ:Math.max(...t.map(e=>e.maxZ)),minY:o.minY,maxY:f,stair:!0,ramp:{alongX:u,lowAtMin:(u?c:l)>0,yLow:d-p/2,yRaw:f+p/2}})}e.length=t,e.push(...r)}function s1(e,t,n){let r=e.ramp;if(!r)return e.maxY;let i=r.alongX?e.minX:e.minZ,a=r.alongX?e.maxX:e.maxZ,o=r.alongX?t:n,s=a>i?(o-i)/(a-i):0;return s=Math.max(0,Math.min(1,s)),r.lowAtMin||(s=1-s),Math.min(e.maxY,r.yLow+(r.yRaw-r.yLow)*s)}function c1(e){a1=new i1(e)}var l1=[],u1=[];function d1(e,t,n,r,i,a){return a1&&a1.boxes===e?(a.length=0,a1.forEach(t,n,r,i,e=>a.push(e)),a):e}function f1(e,t,n,r,i){return d1(e,t,n,r,i,l1)}function p1(e,t,n,r,i,a=0){return d1(e,Math.min(t,r)-a,Math.max(t,r)+a,Math.min(n,i)-a,Math.max(n,i)+a,u1)}function m1(e,t,n,r,i,a,o,s){let c=0,l=s,u=[[e,r,o.minX,o.maxX],[t,i,o.minY,o.maxY],[n,a,o.minZ,o.maxZ]];for(let[e,t,n,r]of u){if(Math.abs(t)<1e-8){if(e<n||e>r)return null;continue}let i=(n-e)/t,a=(r-e)/t;if(i>a){let e=i;i=a,a=e}if(c=Math.max(c,i),l=Math.min(l,a),c>l)return null}if(o.ramp){for(let s=c;s<=l+1e-6;s+=.15){let c=Math.min(s,l);if(t+i*c<=s1(o,e+r*c,n+a*c))return c}return null}return c}function h1(e,t,n,r,i,a){let o=Math.max(.05,n-.012),s=d1(r,e-n-.2,e+n+.2,t-n-.2,t+n+.2,l1);for(let n of s){let r=Math.max(n.minX,Math.min(e,n.maxX)),s=Math.max(n.minZ,Math.min(t,n.maxZ)),c=n.ramp?s1(n,r,s):n.maxY;if(i+a<=n.minY+.04||i>=c-(n.stair?.56:.48))continue;let l=e-r,u=t-s;if(l*l+u*u<o*o)return!0}return!1}function g1(e,t,n,r,i,a){let o=e,s=t;for(let e=0;e<4;e++){let e=d1(r,o-n-.4,o+n+.4,s-n-.4,s+n+.4,u1);for(let t of e){let e=Math.max(t.minX,Math.min(o,t.maxX)),r=Math.max(t.minZ,Math.min(s,t.maxZ)),c=t.ramp?s1(t,e,r):t.maxY;if(i+a<=t.minY+.04||i>=c-(t.stair?.56:.48))continue;let l=o-e,u=s-r,d=l*l+u*u;if(d>=n*n)continue;if(d<1e-8){let e=o-t.minX,r=t.maxX-o,i=s-t.minZ,a=t.maxZ-s,c=Math.min(e,r,i,a);c===e?o=t.minX-n:c===r?o=t.maxX+n:s=c===i?t.minZ-n:t.maxZ+n;continue}let f=Math.sqrt(d),p=(n-f)/f;o+=l*p,s+=u*p}}if(!h1(o,s,n,r,i,a))return{x:o,z:s};for(let o=1;o<=20;o++){let s=o*.12;for(let o=0;o<24;o++){let c=o/24*Math.PI*2,l=e+Math.cos(c)*s,u=t+Math.sin(c)*s;if(!h1(l,u,n,r,i,a))return{x:l,z:u}}}return{x:o,z:s}}function _1(e,t,n,r,i){return e>=r.minX-i&&e<=r.maxX+i&&t>=r.minY-i&&t<=r.maxY+i&&n>=r.minZ-i&&n<=r.maxZ+i}function v1(e,t,n,r,i,a,o,s){if(_1(e,t,n,o,s-1e-4))return{t:0,...function(e,t,n,r,i){let a=Math.max(r.minX,Math.min(e,r.maxX)),o=Math.max(r.minY,Math.min(t,r.maxY)),s=Math.max(r.minZ,Math.min(n,r.maxZ)),c=e-a,l=t-o,u=n-s,d=c*c+l*l+u*u;if(d>1e-8){let e=Math.sqrt(d);return{nx:c/e,ny:l/e,nz:u/e}}let f=e-(r.minX-i),p=r.maxX+i-e,m=t-(r.minY-i),h=r.maxY+i-t,g=n-(r.minZ-i),_=r.maxZ+i-n,v=Math.min(f,p,m,h,g,_);return v===f?{nx:-1,ny:0,nz:0}:v===p?{nx:1,ny:0,nz:0}:v===m?{nx:0,ny:-1,nz:0}:v===h?{nx:0,ny:1,nz:0}:v===g?{nx:0,ny:0,nz:-1}:{nx:0,ny:0,nz:1}}(e,t,n,o,s)};let c=Math.hypot(r,i,a);if(c<1e-8)return null;let l=r/c,u=i/c,d=a/c,f={minX:o.minX-s,maxX:o.maxX+s,minY:o.minY-s,maxY:o.maxY+s,minZ:o.minZ-s,maxZ:o.maxZ+s},p=0,m=c,h=`x`,g=1,_=[[`x`,e,l,f.minX,f.maxX],[`y`,t,u,f.minY,f.maxY],[`z`,n,d,f.minZ,f.maxZ]];for(let[e,t,n,r,i]of _){if(Math.abs(n)<1e-8){if(t<r||t>i)return null;continue}let a=(r-t)/n,o=(i-t)/n,s=-1;if(a>o){let e=a;a=o,o=e,s=1}if(a>p&&(p=a,h=e,g=s),m=Math.min(m,o),p>m)return null}return p<0||p>c?null:{t:p/c,nx:h===`x`?g:0,ny:h===`y`?g:0,nz:h===`z`?g:0}}function y1(e,t,n,r,i,a,o,s){let c=r-e,l=i-t,u=a-n,d=p1(s,e,n,r,a,o+.08),f=null;for(let r of d){let i=v1(e,t,n,c,l,u,r,o);i&&(!f||i.t<f.t)&&(f=i)}return f}function b1(e,t,n,r,i,a,o){let s=r-e,c=i-t,l=a-n,u=Math.hypot(s,c,l)||1,d=s/u,f=c/u,p=l/u,m=p1(o,e,n,r,a,.04);for(let r of m){if(_1(e,t,n,r,.01))return!0;let i=m1(e,t,n,d,f,p,r,u);if(i!==null&&i<u-.012)return!0}return!1}function x1(e,t,n,r,i,a,o,s=0){let c=r-e,l=i-t,u=a-n,d=Math.hypot(c,l,u)||1,f=c/d,p=l/d,m=u/d,h=d1(o,Math.min(e,r)-s-.05,Math.max(e,r)+s+.05,Math.min(n,a)-s-.05,Math.max(n,a)+s+.05,u1);for(let r of h){let i=m1(e,t,n,f,p,m,s?{minX:r.minX-s,maxX:r.maxX+s,minZ:r.minZ-s,maxZ:r.maxZ+s,minY:r.minY,maxY:r.maxY}:r,d);if(i!==null&&i>.05&&i<d-.05)return!0}return!1}function S1(e,t){return e===t?null:e===`neutral`?`capture`:`neutralize`}function C1(e,t,n,r=1){let i=S1(e.owner,t);if(!i)return e.progress=0,e.capturing=null,null;e.capturing&&e.capturing!==t&&(e.progress=0),e.capturing=t,e.progress+=n/7*r;let a={phase:i,neutralized:!1,captured:!1,previous:e.owner};return e.progress>=1&&(e.progress=0,i===`neutralize`?(e.owner=`neutral`,a.neutralized=!0):(e.owner=t,e.capturing=null,a.captured=!0)),a}var w1={night:!1},T1=3.4,E1=.34,e0=1.58,t0=2.42,n0=1.04,r0=2.32,i0=1.12,a0=.38,o0=.4,s0=e=>new pl({color:e});function c0(e,t,n,r,i,a,o,s,c,l=0){let u=r-n,d=a-i,f=s-o;u<.04||d<.04||f<.04||(e.box((n+r)/2,(i+a)/2,(o+s)/2,u,d,f,c,l),r-n<.04||s-o<.04||a-i<.04||t.push({minX:n,maxX:r,minZ:o,maxZ:s,minY:i,maxY:a}))}function l0(e,t,n,r,i,a,o,s,c=0){let l=n-t,u=i-r,d=o-a;l<.03||u<.03||d<.03||e.box((t+n)/2,(r+i)/2,(a+o)/2,l,u,d,s,c)}function u0(e,t,n,r){return e<r-.01&&t>n+.01}function d0(e,t,n,r,i,a,o,s,c,l,u,d){let f=[a,o];for(let e of l)u0(e.y0,e.y1,s,c)&&f.push(Math.max(a,e.u0),Math.min(o,e.u1));f.sort((e,t)=>e-t);let p=[];for(let e of f)(!p.length||e-p[p.length-1]>.02)&&p.push(e);for(let a=0;a<p.length-1;a++){let o=p[a],f=p[a+1];if(f-o<.04)continue;let m=(o+f)/2,h=l.find(e=>m>e.u0&&m<e.u1&&u0(e.y0,e.y1,s,c)),g=(a,s)=>{n===`x`?c0(e,t,r,i,a,s,o,f,u,d):c0(e,t,o,f,a,s,r,i,u,d)};h?(h.y0>s+.03&&g(s,Math.min(c,h.y0)),h.y1<c-.03&&g(Math.max(s,h.y1),c)):g(s,c)}}function f0(e,t,n,r){let i=t-e,a=[],o=i>=9.2?2:1;for(let s=0;s<o;s++){let c=o===1?(e+t)/2:e+.72+r/2+s*((i-1.44-r)/Math.max(1,o-1)),l=c-r/2,u=c+r/2;l<e+.45||u>t-.45||n.some(([e,t])=>u0(l,u,e,t))||a.push([l,u])}return a}function p0(e,t,n,r,i,a,o,s){let c=Math.abs(o)>.5,l=c?{minX:i-E1*.55,maxX:i+E1*.55,minZ:a-e0/2,maxZ:a+e0/2,minY:0,maxY:t0}:{minX:i-e0/2,maxX:i+e0/2,minZ:a-E1*.55,maxZ:a+E1*.55,minY:0,maxY:t0},u={...l};t.push(u);let d=new yi,f=new W(new Sc(c?.08:1.5,2.34,c?1.5:.08),s0(6964784)),p=new W(new Sc(c?.03:1.5*.62,.72,c?1.5*.62:.03),s0(9067064)),m=new W(new nl(.045,8,6),s0(0xd8c27a));return c?(d.position.set(i,0,a-e0/2),f.position.set(0,t0/2,.75),p.position.set(o*.05,t0*.58,.75),m.position.set(o*.07,1.05,1.34)):(d.position.set(i-e0/2,0,a),f.position.set(.75,t0/2,0),p.position.set(.75,t0*.58,s*.05),m.position.set(1.34,1.05,s*.07)),d.add(f,p,m),e.add(d),{id:r,buildingId:n,x:i,z:a,nx:o,nz:s,open:!1,swing:0,swingSign:c?o>0?-1:1:o===0&&s>0?1:-1,hinge:d,collider:u,closed:l}}function m0(e,t){e.open=t,t?(e.collider.minX=e.closed.minX,e.collider.maxX=e.closed.maxX,e.collider.minZ=e.closed.minZ,e.collider.maxZ=e.closed.maxZ,e.collider.minY=-24,e.collider.maxY=-23):(e.collider.minX=e.closed.minX,e.collider.maxX=e.closed.maxX,e.collider.minZ=e.closed.minZ,e.collider.maxZ=e.closed.maxZ,e.collider.minY=e.closed.minY,e.collider.maxY=e.closed.maxY)}function h0(e,t,n,r,i,a,o,s,c){let l=`bldg-${r}-${i}`,u=r-a/2,d=r+a/2,f=i-o/2,p=i+o/2,m=function(e){let t=Math.min(255,(e>>16&255)+36),n=Math.min(255,(e>>8&255)+32),r=Math.min(255,(e&255)+28);return t<<16|n<<8|r}(c),h=Math.abs(r)>=Math.abs(i),g=h?r>=0?-1:1:i>=0?-1:1;l0(t,u+E1,d-E1,.01,.05,f+E1,p-E1,9273716);let _=Math.ceil(T1/a0),v=T1/_,y=(h?a:o)-E1*2-.7,b=Math.min(o0,Math.max(.3,(y-.15)/_)),x,S,C,w;h?(C=f+E1+.06,w=C+i0,x=u+E1+.28,S=x+_*b):(x=u+E1+.06,S=x+i0,C=f+E1+.28,w=C+_*b);let T=n.length;for(let e=0;e<_;e++){let r=(e+1)*v;if(h){let i=x+e*b,a=i+b;c0(t,n,i,a,0,r,C,w,7166534),l0(t,i,a,r-.03,r,C,w,0xcbb79a)}else{let i=C+e*b,a=i+b;c0(t,n,x,S,0,r,i,a,7166534),l0(t,x,S,r-.03,r,i,a,0xcbb79a)}}o1(n,T);let E=x-.04,D=Math.min(d-E1-.15,S+.08),O=C-.04,k=Math.min(p-E1-.15,w+.08),A=[[u,E,f,p],[D,d,f,p],[E,D,f,O],[E,D,k,p]];for(let[e,r,i,a]of A)c0(t,n,e,r,3.1999999999999997,T1,i,a,8221288),l0(t,Math.max(e,u+E1),Math.min(r,d-E1),3.4099999999999997,3.44,Math.max(i,f+E1),Math.min(a,p-E1),0x9a8d80);c0(t,n,u,d,s-.18,s,f,p,2896696),l0(t,u-.08,d+.08,s-.02,s+.08,f-.08,p+.08,3818056);let j={south:[],north:[],west:[],east:[]},M={south:[],north:[],west:[],east:[]},ee=e=>e===`x`?i:r,N=(t,r)=>{if(t===`south`||t===`north`){let i=ee(`z`);return j[t].push({u0:i-e0/2,u1:i+e0/2,y0:0,y1:t0}),p0(e,n,l,`${l}-${t}`,i,t===`south`?f+E1/2:p-E1/2,0,r)}let i=ee(`x`);return j[t].push({u0:i-e0/2,u1:i+e0/2,y0:0,y1:t0}),p0(e,n,l,`${l}-${t}`,t===`west`?u+E1/2:d-E1/2,i,r,0)},P=[];h?(P.push(N(g<0?`west`:`east`,g)),P.push(N(g<0?`east`:`west`,-g))):(P.push(N(g<0?`south`:`north`,g)),P.push(N(g<0?`north`:`south`,-g)));let te=(e,t,n,r)=>{let i=j[e].map(e=>[e.u0-.28,e.u1+.28]),a=n-t>=8?1.55:1.28;if(r)for(let[r,o]of f0(t,n,i,a))j[e].push({u0:r,u1:o,y0:n0,y1:r0});let o=n-t>=8?1.7:1.35,c=Math.min(s-.38,5.72);for(let[r,i]of f0(t,n,[],o))M[e].push({u0:r,u1:i,y0:4.4399999999999995,y1:c})};te(`south`,u,d,!0),te(`north`,u,d,!0),te(`west`,f,p,!0),te(`east`,f,p,!0);let ne=[{face:`south`,axis:`z`,wall0:f,wall1:f+E1,u0:u,u1:d},{face:`north`,axis:`z`,wall0:p-E1,wall1:p,u0:u,u1:d},{face:`west`,axis:`x`,wall0:u,wall1:u+E1,u0:f,u1:p},{face:`east`,axis:`x`,wall0:d-E1,wall1:d,u0:f,u1:p}];for(let e of ne){let r=[...j[e.face],...M[e.face]];d0(t,n,e.axis,e.wall0,e.wall1,e.u0,e.u1,0,T1,r,c,0),d0(t,n,e.axis,e.wall0,e.wall1,e.u0,e.u1,T1,s-.18,r,c,0),r.forEach((n,r)=>{let i=w1.night&&r%2==0,a=i?0xffd890:2765110,o=i?0xffc060:0;e.axis===`z`?(l0(t,n.u0-.05,n.u0+.04,n.y0,n.y1,e.wall0-.02,e.wall1+.02,a,o),l0(t,n.u1-.04,n.u1+.05,n.y0,n.y1,e.wall0-.02,e.wall1+.02,a,o),l0(t,n.u0,n.u1,n.y1,n.y1+.06,e.wall0-.02,e.wall1+.02,a,o)):(l0(t,e.wall0-.02,e.wall1+.02,n.y0,n.y1,n.u0-.05,n.u0+.04,a,o),l0(t,e.wall0-.02,e.wall1+.02,n.y0,n.y1,n.u1-.04,n.u1+.05,a,o),l0(t,e.wall0-.02,e.wall1+.02,n.y1,n.y1+.06,n.u0,n.u1,a,o))})}for(let[e,n,r,i]of A)l0(t,Math.max(e,u+E1),Math.min(n,d-E1),3.1599999999999997,3.1999999999999997,Math.max(r,f+E1),Math.min(i,p-E1),m,3813932);l0(t,u+E1+.3,d-E1-.3,s-.28,s-.2,i-.18,i+.18,0xffe2a8,0xffc978),l0(t,u+E1+.3,d-E1-.3,3.12,3.1999999999999997,i-.18,i+.18,0xffe2a8,0xffc978);let re=new wu(0xffe2c4,1.15,Math.max(a,o)+4,1.4);re.position.set(r,2.35,i);let ie=new wu(0xffe6cc,1.05,Math.max(a,o)+4,1.4);return ie.position.set(r,5.1,i),e.add(re,ie),{id:l,doors:P,shell:{id:l,minX:u,maxX:d,minZ:f,maxZ:p,roofY:s},stairs:1,rooms:1}}function g0(e,t,n,r,i,a=.38){let o=i.minX-a,s=i.maxX+a,c=i.minZ-a,l=i.maxZ+a;if(e>o&&e<s&&t>c&&t<l||n>o&&n<s&&r>c&&r<l)return!0;let u=n-e,d=r-t,f=0,p=1,m=(e,t)=>{if(Math.abs(e)<1e-8)return t>=0;let n=t/e;if(e<0){if(n>p)return!1;n>f&&(f=n)}else{if(n<f)return!1;n<p&&(p=n)}return!0};return m(-u,e-o)&&m(u,s-e)&&m(-d,t-c)&&m(d,l-t)&&f<=p}function _0(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Eo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=v0(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=v0(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function v0(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?k:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new co(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var y0={asphalt:8,concrete:4,brick:3,panel:4,corrugated:3,steel:3,sandbag:1.6,wood:1.6,grass:5,dirt:5,rust:2.4},b0={asphalt:256,concrete:256,brick:128,panel:128,corrugated:128,steel:128,sandbag:128,wood:128,grass:256,dirt:256,rust:128},x0=new Map,S0=new Map,C0=new Map,w0=!1;function T0(e,t,n,r,i,a){for(let o=0;o<t;o++)e.fillStyle=r()<.5?`rgba(0,0,0,${r()*i})`:`rgba(255,255,255,${r()*a})`,e.fillRect(r()*n,r()*n,1+r()*1.6,1+r()*1.6)}function E0(e,t,n,r,i){for(let a=0;a<r;a++){let r=n()*t,a=n()*t,o=t*(.08+n()*.18),s=e.createRadialGradient(r,a,0,r,a,o);s.addColorStop(0,`rgba(20,16,10,${i})`),s.addColorStop(1,`rgba(20,16,10,0)`),e.fillStyle=s,e.fillRect(r-o,a-o,o*2,o*2)}}function ev(e){if(x0.has(e))return x0.get(e)??null;if(typeof document>`u`)return x0.set(e,null),null;let t=b0[e],n=document.createElement(`canvas`);n.width=t,n.height=t;let r=n.getContext(`2d`);if(!r)return x0.set(e,null),null;(function(e,t,n){let r=function(e){let t=e>>>0||1;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}(e.length*7919+n);switch(e){case`asphalt`:t.fillStyle=`#b8bcc2`,t.fillRect(0,0,n,n),T0(t,2600,n,r,.55,.3),E0(t,n,r,9,.16),t.strokeStyle=`rgba(10,10,12,0.35)`,t.lineWidth=1;for(let e=0;e<3;e++){t.beginPath();let e=r()*n,i=r()*n;t.moveTo(e,i);for(let n=0;n<6;n++)e+=(r()-.5)*40,i+=(r()-.2)*30,t.lineTo(e,i);t.stroke()}break;case`grass`:t.fillStyle=`#b9c6a4`,t.fillRect(0,0,n,n),T0(t,3600,n,r,.4,.3);for(let e=0;e<900;e++){t.strokeStyle=`rgba(${r()<.5?`40,70,24`:`190,210,150`},${.1+r()*.18})`,t.lineWidth=1;let e=r()*n,i=r()*n;t.beginPath(),t.moveTo(e,i),t.lineTo(e+(r()-.5)*4,i-3-r()*5),t.stroke()}E0(t,n,r,8,.1);break;case`dirt`:t.fillStyle=`#c2b49c`,t.fillRect(0,0,n,n),T0(t,4200,n,r,.5,.4);for(let e=0;e<260;e++){let e=90+r()*110;t.fillStyle=`rgba(${e},${e*.95},${e*.85},${.25+r()*.3})`,t.beginPath(),t.arc(r()*n,r()*n,.8+r()*1.8,0,Math.PI*2),t.fill()}E0(t,n,r,9,.14);break;case`rust`:t.fillStyle=`#c7b8a8`,t.fillRect(0,0,n,n);for(let e=0;e<n;e+=n/16)t.fillStyle=`rgba(0,0,0,0.16)`,t.fillRect(e,0,2,n),t.fillStyle=`rgba(255,255,255,0.1)`,t.fillRect(e+3,0,2,n);for(let e=0;e<28;e++){let e=r()*n,i=r()*n,a=4+r()*16,o=t.createRadialGradient(e,i,0,e,i,a);o.addColorStop(0,`rgba(140,64,22,0.55)`),o.addColorStop(1,`rgba(140,64,22,0)`),t.fillStyle=o,t.fillRect(e-a,i-a,a*2,a*2)}for(let e=0;e<14;e++)t.fillStyle=`rgba(90,40,14,${.2+r()*.25})`,t.fillRect(r()*n,r()*n,1+r()*2,6+r()*26);T0(t,900,n,r,.4,.2);break;case`concrete`:t.fillStyle=`#cfcac0`,t.fillRect(0,0,n,n),T0(t,1800,n,r,.35,.3),E0(t,n,r,7,.12),t.strokeStyle=`rgba(30,28,24,0.55)`,t.lineWidth=2,t.strokeRect(0,0,n,n),t.beginPath(),t.moveTo(n/2,0),t.lineTo(n/2,n),t.moveTo(0,n/2),t.lineTo(n,n/2),t.stroke();break;case`brick`:{t.fillStyle=`#4a3a32`,t.fillRect(0,0,n,n);let e=n/12,i=n/5;for(let n=0;n<12;n++){let a=n%2?i/2:0;for(let o=-1;o<6;o++){let s=190+r()*60;t.fillStyle=`rgb(${s},${s*.78},${s*.68})`,t.fillRect(o*i+a+1,n*e+1,i-2,e-2)}}T0(t,700,n,r,.4,.15),E0(t,n,r,5,.2);break}case`panel`:t.fillStyle=`#c9ccce`,t.fillRect(0,0,n,n),T0(t,700,n,r,.3,.2),t.strokeStyle=`rgba(20,24,28,0.5)`,t.lineWidth=2,t.strokeRect(1,1,n-2,n-2),t.beginPath(),t.moveTo(n/2,0),t.lineTo(n/2,n),t.stroke();for(let e=0;e<10;e++)t.fillStyle=`rgba(20,20,20,${.05+r()*.08})`,t.fillRect(r()*n,0,1+r()*2,n*(.3+r()*.7));break;case`corrugated`:for(let e=0;e<n;e+=8){let r=t.createLinearGradient(e,0,e+8,0);r.addColorStop(0,`#9aa0a6`),r.addColorStop(.5,`#e0e4e8`),r.addColorStop(1,`#8a9096`),t.fillStyle=r,t.fillRect(e,0,8,n)}E0(t,n,r,6,.18),T0(t,400,n,r,.3,.1);break;case`steel`:for(let e=0;e<n;e+=16){let r=t.createLinearGradient(e,0,e+16,0);r.addColorStop(0,`#a8a8a8`),r.addColorStop(.45,`#f0f0f0`),r.addColorStop(.55,`#d8d8d8`),r.addColorStop(1,`#8c8c8c`),t.fillStyle=r,t.fillRect(e,0,16,n)}t.fillStyle=`rgba(0,0,0,0.35)`,t.fillRect(0,0,n,4),t.fillRect(0,n-4,n,4),E0(t,n,r,8,.2);for(let e=0;e<6;e++)t.fillStyle=`rgba(120,60,20,${.1+r()*.15})`,t.fillRect(r()*n,r()*n,3+r()*10,2+r()*6);T0(t,500,n,r,.3,.1);break;case`sandbag`:{t.fillStyle=`#6a5c42`,t.fillRect(0,0,n,n);let e=n/6,i=n/3;for(let n=0;n<6;n++){let a=n%2?i/2:0;for(let o=-1;o<4;o++){let s=o*i+a+2,c=n*e+2,l=t.createLinearGradient(s,c,s,c+e),u=200+r()*40;l.addColorStop(0,`rgb(${u},${u*.9},${u*.7})`),l.addColorStop(1,`rgb(${u*.62},${u*.55},${u*.42})`),t.fillStyle=l,t.beginPath(),t.roundRect(s,c,i-4,e-4,6),t.fill(),t.strokeStyle=`rgba(60,48,28,0.22)`,t.lineWidth=1;for(let n=4;n<i-4;n+=5)t.beginPath(),t.moveTo(s+n,c+2),t.lineTo(s+n-3,c+e-6),t.stroke()}}break}case`wood`:{t.fillStyle=`#b09070`,t.fillRect(0,0,n,n);let e=n/4;for(let i=0;i<4;i++){t.fillStyle=`rgba(${r()<.5?`0,0,0`:`255,255,255`},${.06+r()*.1})`,t.fillRect(0,i*e,n,e),t.fillStyle=`rgba(30,20,10,0.55)`,t.fillRect(0,i*e,n,2);for(let a=0;a<14;a++)t.fillStyle=`rgba(40,26,12,${.1+r()*.15})`,t.fillRect(r()*n,i*e+3+r()*(e-6),12+r()*40,1)}t.strokeStyle=`rgba(30,20,10,0.5)`,t.lineWidth=3,t.strokeRect(2,2,n-4,n-4)}}})(e,r,t),S0.set(e,n);let i=new vc(n);return i.wrapS=m,i.wrapT=m,i.colorSpace=Tt,i.anisotropy=2,x0.set(e,i),i}var tv={asphalt:.95,concrete:.9,brick:.88,panel:.8,corrugated:.55,steel:.5,sandbag:1,wood:.82,grass:1,dirt:.97,rust:.7};function nv(e,t,n=0,r=0){let i=e?ev(e):null;if(w0&&typeof document<`u`){let a=e?function(e){if(C0.has(e))return C0.get(e)??null;ev(e);let t=S0.get(e),n=t?.getContext(`2d`);if(!t||!n)return C0.set(e,null),null;let r=t.width,i=n.getImageData(0,0,r,r).data,a=new Float32Array(r*r);for(let e=0;e<r*r;e++)a[e]=(i[e*4]*.3+i[e*4+1]*.59+i[e*4+2]*.11)/255;let o=document.createElement(`canvas`);o.width=o.height=r;let s=document.createElement(`canvas`);s.width=s.height=r;let c=o.getContext(`2d`),l=s.getContext(`2d`),u=c.createImageData(r,r),d=l.createImageData(r,r),f=(e,t)=>a[(t+r)%r*r+(e+r)%r];for(let t=0;t<r;t++)for(let n=0;n<r;n++){let i=(f(n+1,t)-f(n-1,t))*2.6,a=(f(n,t+1)-f(n,t-1))*2.6,o=Math.hypot(i,a,1),s=(t*r+n)*4;u.data[s]=(-i/o*.5+.5)*255,u.data[s+1]=(a/o*.5+.5)*255,u.data[s+2]=(1/o*.5+.5)*255,u.data[s+3]=255;let c=Math.max(.3,Math.min(1,tv[e]+(.5-f(n,t))*.3));d.data[s]=d.data[s+1]=d.data[s+2]=c*255,d.data[s+3]=255}c.putImageData(u,0,0),l.putImageData(d,0,0);let p=e=>{let t=new vc(e);return t.wrapS=t.wrapT=m,t},h={normal:p(o),rough:p(s)};return C0.set(e,h),h}(e):null,o=new fl({color:t,map:i,emissive:n,emissiveIntensity:r,roughness:e?1:.85,metalness:e===`steel`||e===`corrugated`?.35:0});return a&&(o.normalMap=a.normal,o.normalScale.set(.8,.8),o.roughnessMap=a.rough),o}return new pl({color:t,map:i,emissive:n,emissiveIntensity:r})}function rv(e,t,n,r){let i=new el(e,t),a=y0[r],o=i.attributes.uv;for(let n=0;n<o.count;n++)o.setXY(n,o.getX(n)*(e/a),o.getY(n)*(t/a));let s=new W(i,nv(r,n));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}var iv=class{geos=new Map;mats=new Map;forceTex=null;box(e,t,n,r,i,a,o,s=0){let c=new Sc(r,i,a),l=this.forceTex??function(e,t,n,r,i){if(i)return null;let a=r>>16&255,o=r>>8&255,s=r&255,c=(a+o+s)/3;if(r===0xb7a27a)return`sandbag`;if(r===7035454)return`wood`;let l=Math.max(e,n);return t<=.3&&Math.min(e,n)>=2.5&&o>a+8&&o>s+8?`grass`:t<=.3&&Math.min(e,n)>=2.5&&a>s+24&&a>o&&c>90?`dirt`:t>=1&&l<3.5&&a>o+28&&o>=s&&a>110?`rust`:t<=.3&&Math.min(e,n)>=2.5?c<90?`asphalt`:`concrete`:t>=2.4&&l>=3.5&&c>55?a>s+12&&a>85?`brick`:t>=6?`panel`:`concrete`:t>=2.2&&l>=5&&c>55?`corrugated`:null}(r,i,a,o,s);l&&function(e,t,n,r,i){let a=e.attributes.uv,o=y0[i],s=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;a.setXY(n,a.getX(n)*(s[e][0]/o),a.getY(n)*(s[e][1]/o))}a.needsUpdate=!0}(c,r,i,a,l),c.translate(e,t,n);let u=`${o}:${s}:${l??``}`,d=this.geos.get(u);d?d.push(c):this.geos.set(u,[c])}finish(e){for(let[t,n]of this.geos){let r=_0(n,!1);for(let e of n)e.dispose();if(!r)continue;let i=this.mats.get(t);if(!i){let[e,n,r]=t.split(`:`),a=Number(e),o=Number(n),s=o?(o>>16&255)>160?1.1:.45:0;i=nv(r||null,a,o,s),this.mats.set(t,i)}let a=new W(r,i);a.matrixAutoUpdate=!1,a.castShadow=!0,a.receiveShadow=!0,e.add(a)}this.geos.clear()}},av={x:4.5,z:-3.3},ov=1.15,sv=1.32,cv=.52,lv=2.36,uv=2.24,dv=6,fv=.4,pv=1.22,mv=9077880,hv=7301728,gv=0xb7a27a,_v=6055276,vv=7035454,yv={halfX:7.8,halfZ:6.9,gate:4},bv={halfX:6.5,halfZ:6.5,gate:3.8},xv={hq:{x:5.55,z:3.15},standard:{x:4.25,z:3.15}};function Sv(e){let t=e.id.endsWith(`hq`)?yv:bv;return{baseId:e.id,...t,sides:[`n`,`s`,`e`,`w`]}}function Cv(e,t,n,r,i,a,o,s,c){e.box(n,r,i,a,o,s,c),t.push({minX:n-a/2,maxX:n+a/2,minZ:i-s/2,maxZ:i+s/2,minY:r-o/2,maxY:r+o/2})}function wv(e,t,n,r,i){return n===`n`?{x:t.x+r,z:t.z+e.halfZ+i}:n===`s`?{x:t.x+r,z:t.z-e.halfZ-i}:n===`e`?{x:t.x+e.halfX+i,z:t.z+r}:{x:t.x-e.halfX-i,z:t.z+r}}function Tv(e,t,n,r,i,a={mortars:!0}){let o=new iv,s=[],c=[],l=[],u=[],d=[];for(let e of r){if(e.fort===`none`)continue;let r=Sv(e),f=i(e.x,e.z),p=[],m=[];for(let n of[`n`,`s`,`e`,`w`]){let i=n===`n`||n===`s`,a=i?r.halfX:r.halfZ;if(!r.sides.includes(n)){let s=Math.max(1.2,a*2-lv),c=wv(r,e,n,0,0),l=i?s:cv,u=i?cv:s;Cv(o,t,c.x,f+sv/2,c.z,l,sv,u,mv),o.box(c.x,f+sv+.06,c.z,l+.08,.12,u+.08,hv);continue}let s=r.gate/2,c=lv*.52,l=Math.max(.7,a-s-c),u=s+l/2;for(let a of[-1,1]){let s=wv(r,e,n,a*u,0),c=i?l:cv,d=i?cv:l;Cv(o,t,s.x,f+sv/2,s.z,c,sv,d,mv),o.box(s.x,f+sv+.06,s.z,c+.08,.12,d+.08,hv)}let m=wv(r,e,n,0,0),h=r.baseId.endsWith(`hq`)&&(r.baseId===`blue-hq`&&n===`s`||r.baseId===`red-hq`&&n===`n`)?1.15:2.3,g=n===`n`?{x:m.x,z:m.z+h}:n===`s`?{x:m.x,z:m.z-h}:n===`e`?{x:m.x+h,z:m.z}:{x:m.x-h,z:m.z},_=n===`n`?{x:m.x,z:m.z-2.1}:n===`s`?{x:m.x,z:m.z+2.1}:n===`e`?{x:m.x-2.1,z:m.z}:{x:m.x+2.1,z:m.z};p.push({x:m.x,z:m.z,ix:_.x,iz:_.z,ox:g.x,oz:g.z}),d.push({x:g.x,z:g.z},{x:m.x,z:m.z},{x:_.x,z:_.z});let v=wv(r,e,n,s+.18,0),y=wv(r,e,n,-(s+.18),0);Cv(o,t,v.x,f+1.05,v.z,.38,2.1,.38,hv),Cv(o,t,y.x,f+1.05,y.z,.38,2.1,.38,hv)}[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([i,a],s)=>{let l=e.x+i*(r.halfX-lv/2),u=e.z+a*(r.halfZ-lv/2),d=f+uv;Cv(o,t,l,f+uv/2,u,lv,uv,lv,_v);let p=l+i*(lv/2-.12),h=u+a*(lv/2-.12);Cv(o,t,p,d+.38,u,.22,.76,2.26,mv),Cv(o,t,l,d+.38,h,2.26,.76,.22,mv);let g=r.halfZ-lv>=r.halfX-lv,_=uv/dv,v=g?u-lv/2*a:l-lv/2*i,y=g?-a:-i,b=t.length;for(let e=0;e<dv;e++){let n=_*(e+1),r=v+y*((5-e)*fv+fv/2),i=g?l:r,a=g?r:u,s=g?pv:fv,c=g?fv:pv;Cv(o,t,i,f+n/2,a,s,n,c,hv)}o1(t,b);let x=g?l:v+y*2.95,S=g?v+y*2.95:u,C=g?l:v-y*.55,w=g?v-y*.55:u,T=Math.atan2(i,a);c.push({id:`${e.id}-t${s}`,baseId:e.id,x:l,y:d,z:u,yaw:T}),m.push({x:l,y:d,z:u,stairX:x,stairZ:S,deckX:C,deckZ:w}),n.push({x:l-i*1.7,z:u-a*1.7})});let h=[[e.x-2.5,e.z-2.3,2.3,.85],[e.x+2.5,e.z+2.3,2.3,.85],[e.x-2.4,e.z+2.5,.85,2.2],[e.x+2.4,e.z-2.5,.85,2.2]];for(let[e,r,i,a]of h)Cv(o,t,e,f+.52,r,i,1.04,a,gv),n.push({x:e+(i>a?0:1.25),z:r+(a>i?0:1.25)});if(Cv(o,t,e.x+2.1,f+.55,e.z+3.35,1.15,1.1,1.15,vv),Cv(o,t,e.x-2.1,f+.55,e.z-3.35,1.15,1.1,1.15,vv),n.push({x:e.x+2.1,z:e.z+2.1},{x:e.x-2.1,z:e.z-2.1}),a.mortars&&(r.baseId===`blue-hq`||r.baseId===`red-hq`)){let n=r.baseId===`blue-hq`?1:-1,i=e.x+n*av.x,a=e.z+n*av.z,s=f+.3;Cv(o,t,i,s,a-ov,2.6999999999999997,.6,.4,gv),Cv(o,t,i,s,a+ov,2.6999999999999997,.6,.4,gv),Cv(o,t,i-ov,s,a,.4,.6,ov*2-.4,gv),Cv(o,t,i+ov,s,a,.4,.6,ov*2-.4,gv),o.box(i,f+.04,a,ov*2-.4,.08,ov*2-.4,3817542),u.push({id:`${e.id}-mortar`,baseId:e.id,faction:n===1?`blue`:`red`,x:i,y:f,z:a})}let g=e.id.endsWith(`hq`)?xv.hq:xv.standard,_=[[`resupply`,e.x-g.x,e.z-g.z],[`medic`,e.x+g.x,e.z+g.z]];for(let[n,r,i]of _){let a=n===`resupply`?.96:.82,o=n===`resupply`?.66:.46,s=n===`resupply`?.7:1.12;t.push({minX:r-a/2,maxX:r+a/2,minZ:i-o/2,maxZ:i+o/2,minY:f,maxY:f+s}),l.push({id:`${e.id}-${n}`,kind:n,baseId:e.id,x:r,y:f,z:i})}d.push({x:e.x,z:e.z}),s.push({baseId:e.id,x:e.x,z:e.z,halfX:r.halfX,halfZ:r.halfZ,baseY:f,gates:p,corners:m})}return o.finish(e),{forts:s,turrets:c,stations:l,mortars:u,waypoints:d}}var Ev=2765110;function ey(e,t,n,r,i,a,o,s=5.2){e.box(r,s/2,i,.18,s,.18,Ev);let c=r+a*.9,l=i+o*.9;e.box(r+a*.45,s-.05,i+o*.45,a?.9:.12,.1,o?.9:.12,Ev),w1.night?(e.box(c,s-.14,l,.55,.16,.55,0xfff1c8,0xffe49a),e.box(c,.05,l,6.4,.012,6.4,7038022,3814432)):e.box(c,s-.14,l,.5,.14,.5,0xb9b39e),t.push({minX:r-.2,maxX:r+.2,minZ:i-.2,maxZ:i+.2,minY:0,maxY:s}),n.push({x:c,y:s-.3,z:l,color:0xffe2a0,range:15})}function ty(e,t,n,r,i,a,o){e.box(n,r,i,.9,.5,.35,w1.night?0xfafcff:9279134,w1.night?0xdfe9ff:0),w1.night&&t.push({x:n+a*1.5,y:r-.5,z:i+o*1.5,color:0xdde8ff,range:26})}var ny=class{scene;lamps;lights=[];timer=0;constructor(e,t,n=5){this.scene=e,this.lamps=t;for(let t=0;t<n;t++){let t=new wu(0xffe2a0,0,16,1.6);t.visible=!1,e.add(t),this.lights.push(t)}}update(e,t,n,r=!1){if(this.timer-=e,this.timer>0&&!r)return;this.timer=.4;let i=this.lamps.map(e=>({lamp:e,d:(e.x-t)**2+(e.z-n)**2})).sort((e,t)=>e.d-t.d).slice(0,this.lights.length);this.lights.forEach((e,t)=>{let n=i[t];n?(e.visible=!0,e.position.set(n.lamp.x,n.lamp.y,n.lamp.z),e.color.setHex(n.lamp.color),e.distance=n.lamp.range,e.intensity=3.2):e.visible=!1})}dispose(){for(let e of this.lights)this.scene.remove(e)}},ry=4,iy=1713198,ay=1711392,oy=2765110,sy=0xd8c27a;function cy(e,t,n,r,i,a,o){e.push({minX:t-i/2,maxX:t+i/2,minZ:r-o/2,maxZ:r+o/2,minY:n-a/2,maxY:n+a/2})}function ly(e,t,n,r,i,a,o,s,c,l){let u=s-.15;e.box(r-o*.28,u/2,i-a*.28,.07,u,.07,9279134),e.box(r+o*.28,u/2,i+a*.28,.07,u,.07,9279134);for(let t=.35;t<s-.15;t+=.38)e.box(r,t,i,Math.abs(a)>.5?.05:.62,.05,Math.abs(o)>.5?.05:.62,0xc5ced6);t.push({id:n,x:r,z:i,nx:a,nz:o,bottom:0,top:s,roofX:c,roofZ:l})}function uy(e,t,n,r,i,a,o,s,c,l){let u={sedan:{w:2.02,len:4.25,roof:1.46,hood:1.02,body:.72},taxi:{w:2.02,len:4.25,roof:1.46,hood:1.02,body:.72},van:{w:2.12,len:5.05,roof:1.82,hood:1.12,body:.92},bus:{w:2.52,len:8.3,roof:2.62,hood:2.62,body:1.7},cargo:{w:2.48,len:7.15,roof:2.55,hood:1.85,body:1.15},military:{w:2.5,len:6.7,roof:2.48,hood:1.9,body:1.2}}[i],d=u.w,f=u.len,p=s?d:f,m=s?f:d,h=i===`sedan`||i===`taxi`||i===`van`;if(h||(e.box(a,u.body*.55+.28,o,p*.96,u.body,m*.96,c),function(e,t,n,r,i,a){let o=Math.min(1.15,i*.32),s=a*.42,c=r?[[t-s,n-o],[t+s,n-o],[t-s,n+o],[t+s,n+o]]:[[t-o,n-s],[t+o,n-s],[t-o,n+s],[t+o,n+s]];for(let[t,n]of c)e.box(t,.32,n,r?.28:.62,.52,r?.62:.28,ay)}(e,a,o,s,f,d)),h)cy(t,a,u.roof/2,o,p,u.roof,m);else if(i===`bus`)e.box(a,u.roof-.08,o,p*.98,.16,m*.98,oy),e.box(a,1.55,o,s?d*.72:f*.78,.7,s?f*.78:d*.72,iy),cy(t,a,u.roof/2,o,p,u.roof,m);else if(i===`cargo`||i===`military`){let n=2.15,r=f-n-.15,l=(f-n)/2,h=-(f-r)/2+.05,g=s?a:a+l,_=s?o+l:o,v=s?a:a+h,y=s?o+h:o;e.box(g,1.45,_,s?d*.92:n,1.15,s?n:d*.92,i===`military`?4082226:3818832),e.box(g,1.72,_,s?d*.7:n*.55,.42,s?n*.55:d*.7,iy),e.box(v,u.roof/2+.15,y,s?d:r,u.roof-.3,s?r:d,c),e.box(v,u.roof-.06,y,s?d*.98:r,.12,s?r:d*.98,oy),i===`military`&&e.box(v,u.roof+.18,y,s?d*.7:r*.55,.28,s?r*.55:d*.7,3818544),cy(t,a,u.roof/2,o,p,u.roof,m)}else{let n=i===`van`?1.15:1.35,r=i===`van`?2.5:2.05,l=f/2-n/2-.08,p=i===`van`?-.35:-.15,m=s?a:a+l,h=s?o+l:o,g=s?a:a+p,_=s?o+p:o;e.box(m,u.hood/2+.08,h,s?d*.9:n,u.hood-.16,s?n:d*.9,c),e.box(g,(u.hood+u.roof)/2,_,s?d*.88:r,u.roof-u.hood,s?r:d*.88,c),e.box(g,u.roof-.28,_,s?d*.7:r*.72,.38,s?r*.72:d*.7,iy),i===`taxi`&&e.box(g,u.roof+.12,_,.55,.18,.28,sy);let v=s?d:n,y=s?n:d,b=s?d:f-n,x=s?f-n:d,S=s?a:a-n/2,C=s?o-n/2:o;cy(t,m,u.hood/2,h,v,u.hood,y),cy(t,S,u.roof/2,C,b,u.roof,x)}(function(e,t,n,r,i,a,o){if(!w1.night)return;let s=i/2+.02;for(let i of[-1,1]){let c=r?t+i*a*.32:t+o*s,l=r?n+o*s:n+i*a*.32;e.box(c,.62,l,r?.34:.06,.22,r?.06:.34,0xfffbe6,0xfff2c0);let u=r?c:t-o*s,d=r?n-o*s:l;e.box(u,.62,d,r?.3:.06,.18,r?.06:.3,0xb01818,0xb01818)}let c=r?t:t+o*(s+2.2),l=r?n+o*(s+2.2):n;e.box(c,.045,l,r?a*.9:4,.01,r?4:a*.9,7038022,4866600)})(e,a,o,s,f,d,1),n.push({x:a+(s?d/2+1.3:0),z:o+(s?0:d/2+1.3)}),r.push({id:l,kind:i,x:a,z:o,roofY:u.roof,hoodY:u.hood,approachX:s?a:a-f/2-.72,approachZ:s?o-f/2-.72:o,faceYaw:s?0:Math.PI/2,mantle:u.roof>2.05,color:c,alongZ:s,explodable:h,halfW:p/2,halfL:m/2})}function dy(e,t,n,r,i,a,o,s,c,l,u,d,f){e.box(s,d/2,c,l,d,u,f),e.box(s,d+.06,c,l+.22,.12,u+.22,oy),d>=2.1&&e.box(s,Math.min(d-.55,1.45),c+u/2+.03,l*.55,.48,.06,iy),o===`shop`&&e.box(s,2.15,c+u/2+.45,l*.86,.1,.9,9256253),o===`shelter`&&(e.box(s-l/2+.12,d/2,c,.12,d,.12,9279134),e.box(s+l/2-.12,d/2,c,.12,d,.12,9279134),e.box(s,.48,c-u/2+.18,l*.7,.08,.28,7035454)),cy(t,s,d/2,c,l,d,u),r.push({x:s+l/2+1.2,z:c});let p=d>=ry,m=s,h=c-u/2-.72,g=0;if(p){let t=c>=0,r=t?1:-1,i=c+r*(u/2+.22);ly(e,n,`ladder-${a}`,s,i,0,r,d,s,c+r*(u/2-.65)),m=s,h=i+r*.7,g=t?Math.PI:0}i.push({id:a,kind:o,x:s,z:c,roofY:d,ladder:p,approachX:m,approachZ:h,faceYaw:g})}function fy(e,t,n,r,i,a,o,s){let c=Math.abs(i-n)>=Math.abs(a-r),l=Math.abs(c?i-n:a-r);if(l<.4)return;let u=(n+i)/2,d=(r+a)/2,f=s===`concrete`?.42:s===`metal`?.22:.12,p=s===`concrete`?9077880:s===`low`?7168596:s===`metal`?6055276:8226444,m=c?l:f,h=c?f:l;e.box(u,o/2,d,m,o,h,p),cy(t,u,o/2,d,m,o,h);let g=Math.max(2,Math.round(l/2.1)+1);for(let c=0;c<g;c++){let l=g===1?.5:c/(g-1),u=n+(i-n)*l,d=r+(a-r)*l,f=s===`low`?o+.12:o+.22,p=s===`concrete`?.38:.16;e.box(u,f/2,d,p,f,p,s===`concrete`?7301728:5134430),s!==`low`&&cy(t,u,f/2,d,p,f,p)}(s===`chain`||s===`metal`)&&(e.box(u,o-.06,d,c?l:.08,.07,c?.08:l,0xc5ced6),e.box(u,.18,d,c?l:.08,.07,c?.08:l,0xc5ced6))}var py=e=>new pl({color:e});function q(e,t,n,r,i,a,o,s,c,l=!0){e.box(n,r,i,a,o,s,c),l&&t.push({minX:n-a/2,maxX:n+a/2,minZ:i-s/2,maxZ:i+s/2,minY:r-o/2,maxY:r+o/2})}function my(e,t,n,r,i,a,o){let s=Math.max(2,Math.floor(i/2.4));for(let c=0;c<s;c++){let s=o+1.3+c*2.2;if(s>o+i-.8)break;let l=w1.night&&(c+Math.round(t+n))%2==0,u=l?0xffd890:1779766,d=l?0xffc060:2373708;e.box(t,s,n+a/2+.02,r*.72,.55,.08,u,d),e.box(t,s,n-a/2-.02,r*.72,.55,.08,u,d);for(let i of[1,-1]){let o=n+i*(a/2+.05);e.box(t,s-.34,o,r*.78,.1,.14,2830388),e.box(t,s+.34,o,r*.78,.1,.14,2830388),e.box(t,s,o,.07,.6,.12,2830388)}}}var hy=[-32,0,32],gy=[...hy.map(e=>({x:e,z:0,w:16,d:124})),...hy.map(e=>({x:0,z:e,w:124,d:16}))],_y=[{id:`blue-hq`,name:`Blue HQ`,x:0,z:-54,radius:6.2,home:`blue`},{id:`red-hq`,name:`Red HQ`,x:0,z:54,radius:6.2,home:`red`},{id:`plaza`,name:`Central Plaza`,x:0,z:0,radius:5.4,home:null},{id:`outpost`,name:`Outpost`,x:-32,z:-32,radius:5.2,home:null},{id:`depot`,name:`Supply Depot`,x:32,z:-32,radius:5.2,home:null},{id:`comms`,name:`Comms Tower`,x:-32,z:32,radius:5.2,home:null},{id:`north-crossing`,name:`North Crossing`,x:32,z:32,radius:5.2,home:null}];function vy(e,t){return 0}function yy(e,t,n,r=vy){let i=r(e.x,e.z);for(let t of n)if(e.x>t.minX-.7&&e.x<t.maxX+.7&&e.z>t.minZ-.7&&e.z<t.maxZ+.7)return!1;for(let n of t)if(!(n.maxY<i+.55||n.minY>i+1.6)&&e.x>n.minX-.55&&e.x<n.maxX+.55&&e.z>n.minZ-.55&&e.z<n.maxZ+.55)return!1;return!0}function by(e){let t=e>>>0||1;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function xy(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function Sy(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c===0?0:Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-(n+o*l),t-(r+s*l))}var Cy=26;function wy(e,t,n,r,i,a,o){if(e.groundHeight(i,a)!==0)return!1;for(let[t,n]of[[2,0],[-2,0],[0,2],[0,-2]])if(e.groundHeight(i+t,a+n)!==0)return!1;for(let e of t)if(Math.hypot(e.x-i,e.z-a)<e.r)return!1;for(let e of r)if(Math.hypot(e.x-i,e.z-a)<5)return!1;for(let t of e.water)if(i>t.x-t.w/2-3&&i<t.x+t.w/2+3&&a>t.z-t.d/2-3&&a<t.z+t.d/2+3)return!1;for(let t of e.shells)if(i>t.minX-2&&i<t.maxX+2&&a>t.minZ-2&&a<t.maxZ+2)return!1;for(let t of e.colliders)if(!(t.maxY<.2||t.minY>6)&&i>t.minX-o-1&&i<t.maxX+o+1&&a>t.minZ-o-1&&a<t.maxZ+o+1)return!1;let s=[];for(let e of n){let t=Math.hypot(e.x-i,e.z-a);if(t<o+1.4)return!1;t<13&&s.push(e)}for(let e=0;e<s.length;e++)for(let t=e+1;t<s.length;t++){let n=s[e],r=s[t];if(!(Math.hypot(n.x-r.x,n.z-r.z)>9.2)&&Sy(i,a,n.x,n.z,r.x,r.z)<o+.6)return!1}return!0}function Ty(e,t,n,r,i,a,o,s,c){t.box(n,r,i,a,o,s,c),e.colliders.push({minX:n-a/2,maxX:n+a/2,minZ:i-s/2,maxZ:i+s/2,minY:r-o/2,maxY:r+o/2})}function Ey(e,t,n,r,i,a){switch(n){case`barrels`:{let n=2+Math.floor(a()*2);for(let e=0;e<n;e++){let n=r+e%2*.72-.36,a=i+Math.floor(e/2)*.72-.36;t.box(n,.5,a,.6,1,.6,e%2?0xa4592b:4156044),t.box(n,1.02,a,.5,.06,.5,2303530)}e.colliders.push({minX:r-.75,maxX:r+.75,minZ:i-.75,maxZ:i+.75,minY:0,maxY:1.05});break}case`crates`:Ty(e,t,r,.6,i,1.4,1.2,1.4,7035454),a()<.6&&t.box(r+.15,1.42,i-.1,.9,.5,.9,7035454);break;case`sandbags`:{let n=a()<.5;Ty(e,t,r,.45,i,n?3.2:1,.9,n?1:3.2,0xb7a27a);break}case`rubble`:for(let e=0;e<5;e++){let n=.4+a()*.7,o=.25+a()*.45;t.box(r+(a()-.5)*1.5,o/2,i+(a()-.5)*1.5,n,o,.4+a()*.7,e%2?7828331:5789007)}e.colliders.push({minX:r-.9,maxX:r+.9,minZ:i-.9,maxZ:i+.9,minY:0,maxY:.7});break;case`burnt`:{let n=a()<.5,o=n?4:1.8,s=n?1.8:4;t.box(r,.6,i,o,.7,s,2367776),t.box(r,1.12,i,n?2:1.5,.45,n?1.5:2,1710103),t.box(r,.18,i,o-.2,.2,s-.2,4860440);for(let e of[-1,1])for(let a of[-1,1])t.box(r+(n?e*1.3:a*.95),.3,i+(n?a*.95:e*1.3),.5,.6,.5,1184274);e.colliders.push({minX:r-o/2,maxX:r+o/2,minZ:i-s/2,maxZ:i+s/2,minY:0,maxY:1.35});break}case`fence`:{let n=a()<.5;Ty(e,t,r,.4,i,n?3.4:.18,.8,n?.18:3.4,8023128);for(let e=-1;e<=1;e++)t.box(r+(n?e*1.5:0),.55,i+(n?0:e*1.5),.22,1.1,.22,4866102);break}case`lamp`:Ty(e,t,r,2.2,i,.3,4.4,.3,3817542),t.box(r,4.45,i,1.1,.14,.3,2830388)}}var e2=62,t2=12,n2=26,r2=8,i2=-3,a2=9,o2=6,s2=2.6,c2=[{id:`blue-hq`,name:`Blue HQ`,x:0,z:-54,radius:6.2,home:`blue`},{id:`bridge-west`,name:`West Bridge`,x:-26,z:0,radius:5.2,home:null},{id:`canal`,name:`Canal Crossing`,x:0,z:0,radius:5.2,home:null},{id:`bridge-east`,name:`East Bridge`,x:n2,z:0,radius:5.2,home:null},{id:`red-hq`,name:`Red HQ`,x:0,z:54,radius:6.2,home:`red`}],l2=[{x:-26,z:0,w:16,d:124},{x:n2,z:0,w:16,d:124},{x:0,z:-24,w:124,d:6},{x:0,z:24,w:124,d:6}],u2=[{x:-48,z:0,w:28,d:24},{x:-13.5,z:0,w:9,d:24},{x:13.5,z:0,w:9,d:24},{x:48,z:0,w:28,d:24}],d2=e=>Math.abs(Math.abs(e)-n2)<r2,f2=(e,t)=>Math.abs(e)<a2&&Math.abs(t)>=t2&&Math.abs(t)<18;function p2(e,t){return Math.abs(t)<t2?d2(e)?0:i2:Math.abs(e)<a2&&Math.abs(t)<18?i2:0}var m2=62,h2=[-36,0,36],g2=4,_2=10,v2=5,y2=4,b2=-14,x2=4.5,S2=[{id:`blue-hq`,name:`Blue HQ (Crane 1)`,x:h2[0],z:g2,radius:4.2,home:`blue`,y:_2,fort:`none`},{id:`dock-crane`,name:`Middle Crane`,x:h2[1],z:g2,radius:4.2,home:null,y:_2,fort:`none`},{id:`red-hq`,name:`Red HQ (Crane 3)`,x:h2[2],z:g2,radius:4.2,home:`red`,y:_2,fort:`none`},{id:`ship`,name:`Container Ship`,x:0,z:-36,radius:5.2,home:null},{id:`yard`,name:`Container Yard`,x:0,z:44,radius:5.2,home:null}],C2=[{x:0,z:0,w:124,d:28},{x:-34,z:38,w:14,d:48},{x:0,z:38,w:18,d:48},{x:34,z:38,w:14,d:48},{x:0,z:44,w:124,d:18},{x:0,z:20,w:124,d:12}];function w2(e,t){if(t<b2)return y2;for(let n of h2)if(Math.abs(e-n)<x2&&t>-.5&&t<8.5)return _2;return 0}var T2=.34,E2=3.4,e4=.2,t4=1.7,n4=2.42,r4=.38,i4=.4,a4=62,o4=8,s4=25,c4=10.5,l4=-10.4,u4=[{id:`blue-hq`,name:`Blue HQ`,x:0,z:-54,radius:6.2,home:`blue`},{id:`street-a`,name:`Base A`,x:0,z:-27,radius:5.2,home:null},{id:`street-mid`,name:`Middle`,x:0,z:0,radius:5.2,home:null},{id:`street-b`,name:`Base B`,x:0,z:27,radius:5.2,home:null},{id:`red-hq`,name:`Red HQ`,x:0,z:54,radius:6.2,home:`red`}],d4=[{x:0,z:0,w:16,d:124},{x:29,z:0,w:8,d:98}],f4=62,p4=[-40,-28,-16,16,28,40],m4=12,h4=3,g4=3.4,_4=7,v4=3.4,y4=.34,b4=[{id:`blue-hq`,name:`Blue HQ`,x:0,z:-54,radius:6.2,home:`blue`},{id:`yard-west`,name:`Yard West`,x:-46,z:0,radius:5.2,home:null},{id:`station`,name:`Depot Station`,x:0,z:0,radius:5.2,home:null},{id:`yard-east`,name:`Yard East`,x:46,z:0,radius:5.2,home:null},{id:`red-hq`,name:`Red HQ`,x:0,z:54,radius:6.2,home:`red`}],x4=[{x:-46,z:0,w:10,d:124},{x:46,z:0,w:10,d:124},{x:0,z:-54,w:22,d:14},{x:0,z:54,w:22,d:14}],S4=()=>0;function C4(e){return Math.abs(e)===28?[-24,-8,8,24]:[-32,-16,0,16,32]}var w4=[{id:`residential`,name:`Residential Block`,blurb:`Balanced street grid, 7 bases, HQ mortars`},{id:`mainstreet`,name:`Main Street`,blurb:`Linear tug-of-war: strip, alley and interior lane`},{id:`docks`,name:`Shipping Docks`,blurb:`Cranes, ziplines, parachutes, ship and yard`},{id:`bridges`,name:`Twin Bridges`,blurb:`River crossing: two bridges and a sunken canal flank`},{id:`railyard`,name:`Rail Depot`,blurb:`Train yard: weave between cars, enterable station`}];function T4(e){return e===`residential`||e===`mainstreet`||e===`docks`||e===`bridges`||e===`railyard`}var E4=5.5,e3=3.4,t3=3.3,n3=4.6;function r3(e=0xd8742a){let t=new yi,n=new W(new nl(1.6,12,6,0,Math.PI*2,0,Math.PI/2),new pl({color:e,side:2}));n.scale.set(1,.62,1),n.position.y=2.5,t.add(n);let r=new W(new nl(1.62,12,3,0,Math.PI*2,.3,.35),new pl({color:0xf2efe6,side:2}));r.scale.set(1,.62,1),r.position.y=2.5,t.add(r);let i=new ds({color:2106922});for(let[e,n]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let r=new W(new wc(.012,.012,2.5,3),i);r.position.set(e*.7,1.25,n*.7),r.rotation.z=-e*.28,r.rotation.x=n*.28,t.add(r)}return t}var i3=class{scene;active=new Map;after=new Map;constructor(e){this.scene=e}busy(e){return this.active.has(e)}ready(e,t){return t>=(this.after.get(e)??0)}hold(e,t){this.after.set(e,t)}begin(e,t,n,r){let i=0;for(let e=1;e<n.length;e++)i+=Math.hypot(n[e].x-n[e-1].x,n[e].y-n[e-1].y,n[e].z-n[e-1].z);this.active.set(e,{kind:t,t:0,dur:Math.max(.4,i/r),pts:n,canopy:null})}startLadder(e,t){this.begin(e,`ladder`,t,e3)}startZip(e,t){this.begin(e,`zip`,t,E4)}startChute(e,t,n){let r=Math.max(1,t.y-n.y)/t3+1.1,i=r3(e%2==0?0xd8742a:3832520);i.position.set(t.x,t.y,t.z),this.scene.add(i),this.active.set(e,{kind:`chute`,t:0,dur:r,pts:[t,n],canopy:i})}advance(e,t){let n=this.active.get(e);if(!n)return null;n.t=Math.min(1,n.t+t/n.dur);let r=n.t,i;if(n.kind===`chute`){let[e,t]=n.pts,a=1-(1-r)*(1-r),o=r<.12?r*.5:.06+(r-.12)*(.94/.88);i={x:e.x+(t.x-e.x)*a,y:e.y+(t.y-e.y)*Math.min(1,o),z:e.z+(t.z-e.z)*a},n.canopy&&(n.canopy.position.set(i.x,i.y,i.z),n.canopy.rotation.z=Math.sin(r*14)*.06,n.canopy.visible=r>.1&&r<.97)}else{let e=n.pts.length-1,t=r*e,a=Math.min(e-1,Math.floor(t)),o=t-a,s=n.pts[a],c=n.pts[a+1];i={x:s.x+(c.x-s.x)*o,y:s.y+(c.y-s.y)*o,z:s.z+(c.z-s.z)*o}}let a=n.t>=1;return a&&this.finish(e),{...i,done:a,kind:n.kind}}finish(e){let t=this.active.get(e);t?.canopy&&(t.canopy.visible=!1,this.scene.remove(t.canopy),t.canopy.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())})),this.active.delete(e)}cancel(e){this.finish(e)}prune(e){for(let t of[...this.active.keys()])e(t)||this.finish(t)}clear(){for(let e of[...this.active.keys()])this.finish(e);this.after.clear()}},a3=class{points;pos;col;vel;life;n;gravity;drag;next=0;constructor(e,t,n,r,i,a){this.n=e,this.gravity=i,this.drag=a,this.pos=new Float32Array(e*3).fill(-9999),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e);let o=new Eo;o.setAttribute(`position`,new co(this.pos,3)),o.setAttribute(`color`,new co(this.col,3));let s=new uc({size:t,vertexColors:!0,transparent:!0,opacity:r,depthWrite:!1,sizeAttenuation:!0,blending:n?2:1});this.points=new hc(o,s),this.points.frustumCulled=!1}emit(e,t,n,r,i,a,o,s){let c=this.next;this.next=(this.next+1)%this.n,this.pos[c*3]=e,this.pos[c*3+1]=t,this.pos[c*3+2]=n,this.vel[c*3]=r,this.vel[c*3+1]=i,this.vel[c*3+2]=a;let l=new U(o);this.col[c*3]=l.r,this.col[c*3+1]=l.g,this.col[c*3+2]=l.b,this.life[c]=s}update(e){let t=Math.max(0,1-this.drag*e);for(let n=0;n<this.n;n++){if(this.life[n]<=0)continue;if(this.life[n]-=e,this.life[n]<=0){this.pos[n*3+1]=-9999;continue}this.vel[n*3+1]-=this.gravity*e,this.vel[n*3]*=t,this.vel[n*3+1]*=t,this.vel[n*3+2]*=t,this.pos[n*3]+=this.vel[n*3]*e,this.pos[n*3+1]+=this.vel[n*3+1]*e,this.pos[n*3+2]+=this.vel[n*3+2]*e,this.pos[n*3+1]<.02&&this.gravity>0&&(this.pos[n*3+1]=.02,this.vel[n*3+1]*=-.3);let r=1-2.2*e;this.col[n*3]*=r,this.col[n*3+1]*=r,this.col[n*3+2]*=r}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}clear(){this.life.fill(0);for(let e=0;e<this.n;e++)this.pos[e*3+1]=-9999}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}},o3=class{group=new yi;sparks;dust;debris;holes=[];scorches=[];holeNext=0;scorchNext=0;holeGeo=new Cc(.07,8);holeMat=new ds({color:723724,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});scorchGeo=new Cc(1,20);scorchMat=new ds({color:657672,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});density;constructor(e){this.density=e,this.sparks=new a3(Math.round(160*e)+8,.1,!0,1,9,.5),this.dust=new a3(Math.round(140*e)+8,.95,!1,.32,-.25,1.4),this.debris=new a3(Math.round(120*e)+8,.16,!1,1,14,.2),this.group.add(this.sparks.points,this.dust.points,this.debris.points);let t=Math.max(10,Math.round(48*e));for(let e=0;e<t;e++){let e=new W(this.holeGeo,this.holeMat);e.visible=!1,this.holes.push(e),this.group.add(e)}let n=Math.max(4,Math.round(10*e));for(let e=0;e<n;e++){let e=new W(this.scorchGeo,this.scorchMat);e.rotation.x=-Math.PI/2,e.visible=!1,this.scorches.push(e),this.group.add(e)}}impact(e,t,n){let r=this.density,i=()=>Math.random()-.5;if(n===`flesh`){for(let n=0;n<3*r+1;n++)this.dust.emit(e.x,e.y,e.z,-t.x*.6+i(),Math.random()*.8,-t.z*.6+i(),8006182,.5);return}let a=Math.round((n===`metal`?7:3)*(.5+r));for(let n=0;n<a;n++)this.sparks.emit(e.x,e.y,e.z,-t.x*3+i()*5,Math.random()*4+.5,-t.z*3+i()*5,0xffc060,.25+Math.random()*.2);for(let n=0;n<Math.round(4*r)+1;n++)this.dust.emit(e.x,e.y,e.z,-t.x*.8+i()*.8,.3+Math.random()*.6,-t.z*.8+i()*.8,0xa59d90,.7+Math.random()*.4);if(n===`wall`||n===`ground`){let r=this.holes[this.holeNext];this.holeNext=(this.holeNext+1)%this.holes.length,n===`ground`?(r.position.set(e.x,e.y+.03,e.z),r.lookAt(e.x,e.y+1,e.z)):(r.position.copy(e).addScaledVector(t,-.03),r.lookAt(e.x-t.x,e.y-t.y,e.z-t.z)),r.visible=!0}}explosion(e,t,n,r,i){let a=this.density,o=Math.round(r*5*a)+4;for(let i=0;i<o;i++){let a=Math.random()*Math.PI*2,o=2+Math.random()*r*1.6;this.sparks.emit(e,t+.3,n,Math.cos(a)*o,2+Math.random()*6,Math.sin(a)*o,i%3?0xff9a3a:0xffe090,.4+Math.random()*.5)}for(let i=0;i<Math.round(r*3*a)+3;i++){let i=Math.random()*Math.PI*2,a=Math.random()*r*.5;this.dust.emit(e,t+.5,n,Math.cos(i)*a,1+Math.random()*2.4,Math.sin(i)*a,3356218,1.4+Math.random()*1.2)}for(let i=0;i<Math.round(r*3*a)+2;i++){let a=Math.random()*Math.PI*2,o=2+Math.random()*r*1.2;this.debris.emit(e,t+.4,n,Math.cos(a)*o,4+Math.random()*6,Math.sin(a)*o,i%2?5919304:3947062,1+Math.random()*.6)}let s=this.scorches[this.scorchNext];this.scorchNext=(this.scorchNext+1)%this.scorches.length,s.position.set(e,i+.045,n),s.scale.setScalar(Math.max(.9,r*.55)),s.visible=!0}update(e){this.sparks.update(e),this.dust.update(e),this.debris.update(e)}clear(){this.sparks.clear(),this.dust.clear(),this.debris.clear();for(let e of this.holes)e.visible=!1;for(let e of this.scorches)e.visible=!1}dispose(){this.sparks.dispose(),this.dust.dispose(),this.debris.dispose(),this.holeGeo.dispose(),this.holeMat.dispose(),this.scorchGeo.dispose(),this.scorchMat.dispose()}},s3=`urban-front-quality`,c3=`urban-front-headbob`,l3=[`low`,`medium`,`high`];function u3(){try{let e=localStorage.getItem(s3);if(e===`low`||e===`medium`||e===`high`)return e}catch{}return function(){if(typeof window>`u`)return`low`;let e=window.matchMedia?.(`(pointer: coarse)`).matches??!1,t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory??4;return e||window.innerWidth<900?t>=8&&n>=6?`medium`:`low`:t>=8&&n>=8?`high`:`medium`}()}function d3(){try{return localStorage.getItem(c3)!==`0`}catch{return!0}}function f3(e,t,n=!1){return!n&&e-t>=8}var p3=.6,m3=5.4;function h3(e,t){return 2+2*Math.max(0,Math.min(1,e/t))}function g3(e,t,n,r,i){let a=n-e,o=r-t,s=Math.hypot(a,o);return s<=i?{x:n,z:r}:{x:e+a/s*i,z:t+o/s*i}}function _3(){let e=new yi,t=new pl({color:4870744}),n=new pl({color:2896696}),r=new W(new wc(.5,.55,.1,10),n);r.position.y=.12;let i=new yi;i.position.set(0,.2,0),i.rotation.x=Math.PI/2-1.08;let a=new W(new wc(.11,.14,1.3,10),t);a.position.y=.65;let o=new W(new wc(.15,.12,.1,10),n);o.position.y=1.3,i.add(a,o);let s=new W(new Sc(.07,.07,.8),n);s.position.set(.28,.5,.2),s.rotation.set(.5,0,-.35);let c=s.clone();return c.position.x=-.28,c.rotation.z=.35,e.add(r,i,s,c),e}function v3(e){return 9+e*.28}function y3(e,t){let n=Math.min(1,e.t/e.duration);t.x=e.sx+(e.tx-e.sx)*n,t.z=e.sz+(e.tz-e.sz)*n,t.y=e.sy+(.2-e.sy)*n+e.peak*4*n*(1-n)}var b3=class{root=document.getElementById(`mortar-ui`);canvas=document.getElementById(`mortar-map`);status=document.getElementById(`mortar-status`);info=document.getElementById(`mortar-info`);fireBtn=document.getElementById(`mortar-fire`);exitBtn=document.getElementById(`mortar-exit`);dragging=!1;touchId=-1;pit=null;artillery=!1;maxRange=1;half=62;onAim=()=>{};onFire=()=>{};onExit=()=>{};constructor(){let e=this.canvas,t=this.root,n=e=>{this.visible&&e.preventDefault()};t.addEventListener(`touchstart`,n,{passive:!1}),t.addEventListener(`touchmove`,n,{passive:!1}),t.addEventListener(`touchend`,n,{passive:!1}),e.addEventListener(`touchstart`,e=>{e.preventDefault();let t=e.changedTouches[0];!t||this.touchId>=0||(this.touchId=t.identifier,this.aimAt(t.clientX,t.clientY))},{passive:!1});let r=e=>t=>{if(!(this.touchId<0))for(let n of Array.from(t.changedTouches))n.identifier===this.touchId&&(t.preventDefault(),e?this.touchId=-1:this.aimAt(n.clientX,n.clientY))};window.addEventListener(`touchmove`,r(!1),{passive:!1}),window.addEventListener(`touchend`,r(!0),{passive:!1}),window.addEventListener(`touchcancel`,r(!0),{passive:!1}),e.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&(e.preventDefault(),this.dragging=!0,this.aimAt(e.clientX,e.clientY))}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&this.dragging&&this.aimAt(e.clientX,e.clientY)}),window.addEventListener(`pointerup`,e=>{e.pointerType===`mouse`&&(this.dragging=!1)});let i=(e,t)=>{let n=0,r=r=>{r.preventDefault(),r.stopPropagation();let i=performance.now();i-n<350||(n=i,e.disabled||t())};e.addEventListener(`touchstart`,r,{passive:!1}),e.addEventListener(`click`,r)};i(this.fireBtn,()=>this.onFire()),i(this.exitBtn,()=>this.onExit())}get visible(){return!this.root.classList.contains(`hidden`)}open(e,t,n){this.pit=e,this.artillery=!1,this.maxRange=t,this.half=n,this.setLabels(`MORTAR`,`FIRE`,`EXIT`),this.root.classList.remove(`hidden`)}openArtillery(e){this.pit=null,this.artillery=!0,this.half=e,this.setLabels(`ARTILLERY BARRAGE`,`FIRE ARTILLERY`,`CANCEL`),this.status.textContent=`TARGET`,this.status.dataset.phase=`ready`,this.info.textContent=`Drag the reticle anywhere, then FIRE ARTILLERY`,this.fireBtn.disabled=!1,this.root.classList.remove(`hidden`)}setLabels(e,t,n){let r=this.root.querySelector(`.mortar-title`);r&&(r.textContent=e),this.fireBtn.textContent=t,this.exitBtn.textContent=n}close(){this.dragging=!1,this.touchId=-1,this.artillery=!1,this.root.classList.add(`hidden`)}worldFrom(e,t){let n=this.canvas.getBoundingClientRect(),r=(e-n.left)/n.width,i=(t-n.top)/n.height,a=this.span();return{x:(.5-r)*a,z:(.5-i)*a}}span(){return this.half*2+6}aimAt(e,t){let n=this.worldFrom(e,t);this.onAim(n.x,n.z)}setStatus(e,t,n,r,i){let a=e===`flight`?`IN FLIGHT`:e===`reloading`?`RELOADING`:`READY`;this.status.textContent=a,this.status.dataset.phase=e;let o=e===`flight`?`Impact in ${i.toFixed(1)}s`:e===`reloading`?`Ready in ${t.toFixed(1)}s`:`Drag the reticle, then FIRE`;this.info.textContent=`${o} · Range ${n.toFixed(0)}m / ${this.maxRange.toFixed(0)}m · Flight ${r.toFixed(1)}s`,this.fireBtn.disabled=e!==`ready`}draw(e,t,n,r,i,a=null){if(!this.pit&&!this.artillery)return;let o=this.canvas.getContext(`2d`);if(!o)return;let s=this.canvas.width,c=s/this.span(),l=e=>s/2-e*c,u=e=>s/2-e*c;o.clearRect(0,0,s,s),o.fillStyle=`#1b2128`,o.fillRect(0,0,s,s),o.fillStyle=`#2b3138`,o.fillRect(l(e.half),u(e.half),e.half*2*c,e.half*2*c),o.fillStyle=`#4a525b`;for(let t of e.roads)o.fillRect(l(t.x+t.w/2),u(t.z+t.d/2),t.w*c,t.d*c);o.fillStyle=`#6b6258`;for(let t of e.shells)o.fillRect(l(t.maxX),u(t.maxZ),(t.maxX-t.minX)*c,(t.maxZ-t.minZ)*c);for(let t of e.smallBuildings)o.fillRect(l(t.x)-2,u(t.z)-2,4,4);for(let e of i)o.strokeStyle=e.color,o.lineWidth=2,o.beginPath(),o.arc(l(e.x),u(e.z),5.2*c,0,Math.PI*2),o.stroke(),o.fillStyle=e.color,o.font=`11px sans-serif`,o.textAlign=`center`,o.fillText(e.name,l(e.x),u(e.z)-5.8*c-3);for(let e of r)o.fillStyle=e.color,o.beginPath(),o.arc(l(e.x),u(e.z),e.r,0,Math.PI*2),o.fill();a&&(o.save(),o.translate(l(a.x),u(a.z)),o.rotate(-a.yaw),o.fillStyle=`#ffffff`,o.strokeStyle=`#0c1218`,o.lineWidth=1.5,o.beginPath(),o.moveTo(0,-11),o.lineTo(7,8),o.lineTo(-7,8),o.closePath(),o.fill(),o.stroke(),o.restore()),this.pit&&(o.save(),o.setLineDash([10,7]),o.strokeStyle=`#ffcf5a`,o.lineWidth=2.5,o.beginPath(),o.arc(l(this.pit.x),u(this.pit.z),this.maxRange*c,0,Math.PI*2),o.stroke(),o.restore(),o.strokeStyle=`rgba(255,255,255,0.45)`,o.lineWidth=1.5,o.beginPath(),o.moveTo(l(this.pit.x),u(this.pit.z)),o.lineTo(l(t.x),u(t.z)),o.stroke(),o.fillStyle=`#ffffff`,o.beginPath(),o.arc(l(this.pit.x),u(this.pit.z),5,0,Math.PI*2),o.fill()),n&&(o.fillStyle=`#ffe08a`,o.beginPath(),o.arc(l(n.x),u(n.z),5,0,Math.PI*2),o.fill());let d=l(t.x),f=u(t.z);o.strokeStyle=`#ff5a4a`,o.lineWidth=2.5,o.beginPath(),this.artillery&&(o.save(),o.setLineDash([8,6]),o.fillStyle=`rgba(255,90,74,0.14)`,o.beginPath(),o.arc(d,f,S3*c,0,Math.PI*2),o.fill(),o.stroke(),o.restore()),o.beginPath(),o.arc(d,f,(this.artillery?x3:m3)*c,0,Math.PI*2),o.stroke(),o.beginPath(),o.arc(d,f,14,0,Math.PI*2),o.moveTo(d-22,f),o.lineTo(d+22,f),o.moveTo(d,f-22),o.lineTo(d,f+22),o.stroke()}},x3=m3*1.75,S3=10.4;function C3(e,t,n,r,i){let a=Math.sqrt(r)*n,o=i*Math.PI*2;return{x:e+Math.cos(o)*a,z:t+Math.sin(o)*a}}var w3=1711908,T3=2764854,E3=1053719,e6=2304044,t6=6965806,n6=0xd8d0b0,J=(e,t,n,r,i,a,o,s)=>({w:e,h:t,d:n,c:r,x:i,y:a,z:o,tag:s}),r6={rifle:{muzzle:.86,sight:.07,hand:.45,parts:[J(.08,.1,.34,w3,0,0,.1),J(.075,.08,.28,t6,0,-.005,.4),J(.03,.03,.3,E3,0,.01,.7),J(.03,.025,.3,T3,0,.06,.45),J(.02,.05,.02,E3,0,.05,.82),J(.06,.14,.08,E3,0,-.13,.2,`mag`),J(.06,.1,.08,E3,0,-.24,.25,`mag`),J(.07,.12,.24,t6,0,-.02,-.2),J(.06,.12,.06,e6,0,-.1,-.02)]},carbine:{muzzle:.68,sight:.1,hand:.38,parts:[J(.07,.1,.3,w3,0,0,.08),J(.075,.08,.22,T3,0,0,.36),J(.028,.028,.2,E3,0,.01,.58),J(.055,.2,.07,e6,0,-.17,.14,`mag`),J(.05,.06,.1,E3,0,.08,.12),J(.04,.04,.012,0xff3030,0,.082,.18),J(.05,.09,.2,e6,0,-.01,-.18),J(.03,.03,.14,T3,0,.02,-.12),J(.055,.11,.06,e6,0,-.1,-.02)]},shotgun:{muzzle:.83,sight:.05,hand:.4,parts:[J(.075,.1,.3,w3,0,0,.08),J(.04,.04,.55,E3,0,.02,.55),J(.035,.035,.5,T3,0,-.035,.52),J(.07,.07,.2,t6,0,-.035,.4,`pump`),J(.015,.03,.015,n6,0,.055,.82),J(.07,.14,.28,t6,0,-.03,-.2),J(.06,.1,.06,t6,0,-.09,-.02)]},burst:{muzzle:.64,sight:.12,hand:.3,parts:[J(.09,.13,.6,T3,0,0,.05),J(.04,.08,.2,E3,0,.1,0),J(.03,.03,.25,E3,0,.01,.5),J(.06,.18,.08,E3,0,-.14,-.1,`mag`),J(.05,.1,.05,e6,0,-.09,.3),J(.08,.12,.1,e6,0,-.01,-.28)]},lmg:{muzzle:1,sight:.09,hand:.5,parts:[J(.09,.12,.4,w3,0,0,.1),J(.09,.09,.4,T3,0,0,.5),J(.035,.035,.3,E3,0,.01,.85),J(.12,.16,.16,3817520,0,-.14,.1,`mag`),J(.03,.07,.3,E3,0,.1,.35),J(.02,.2,.02,E3,-.05,-.12,.7),J(.02,.2,.02,E3,.05,-.12,.7),J(.08,.14,.26,e6,0,-.02,-.22),J(.06,.12,.06,e6,0,-.1,-.02)]},sniper:{muzzle:1.2,sight:.16,hand:.5,parts:[J(.07,.1,.4,w3,0,0,.1),J(.032,.032,.75,E3,0,.015,.75),J(.05,.05,.1,E3,0,.015,1.15),J(.06,.06,.42,E3,0,.12,.15),J(.07,.07,.04,790032,0,.12,.38),J(.07,.07,.04,790032,0,.12,-.07),J(.03,.04,.03,T3,0,.07,0),J(.03,.04,.03,T3,0,.07,.3),J(.02,.18,.02,E3,-.05,-.1,.75),J(.02,.18,.02,E3,.05,-.1,.75),J(.1,.03,.03,w3,.07,.02,.05,`pump`),J(.05,.1,.08,E3,0,-.09,.15,`mag`),J(.07,.14,.32,t6,0,-.03,-.25),J(.06,.05,.14,t6,0,.05,-.3)]},rocket:{muzzle:1,sight:.13,hand:.45,parts:[J(.16,.16,.9,4870720,0,.03,.3),J(.22,.22,.18,8022570,0,.03,.82,`mag`),J(.12,.12,.1,8022570,0,.03,.95,`mag`),J(.22,.22,.1,E3,0,.03,-.2),J(.14,.14,.1,T3,0,.03,-.3),J(.06,.14,.06,e6,0,-.1,.1),J(.06,.12,.06,e6,0,-.1,.45),J(.03,.08,.1,E3,0,.14,.3)]},minigun:{muzzle:.95,sight:.14,hand:.3,parts:[J(.16,.16,.34,T3,0,0,.05),J(.2,.2,.08,w3,0,0,.3),J(.05,.05,.62,w3,.06,.06,.64,`spin`),J(.05,.05,.62,w3,-.06,.06,.64,`spin`),J(.05,.05,.62,w3,.09,-.01,.64,`spin`),J(.05,.05,.62,w3,-.09,-.01,.64,`spin`),J(.05,.05,.62,w3,.06,-.08,.64,`spin`),J(.05,.05,.62,w3,-.06,-.08,.64,`spin`),J(.24,.24,.05,E3,0,0,.93,`spin`),J(.14,.2,.24,4870720,.17,-.06,-.02),J(.03,.03,.03,n6,.17,.05,-.02),J(.04,.08,.24,E3,0,.14,.05),J(.2,.03,.05,E3,0,.18,.05),J(.06,.14,.06,e6,0,-.14,.05),J(.08,.12,.2,e6,0,-.02,-.26)]},sidearm:{muzzle:.3,sight:.07,hand:.06,parts:[J(.05,.06,.26,w3,0,.04,.1),J(.05,.04,.22,e6,0,-.01,.08),J(.05,.13,.07,e6,0,-.09,-.01),J(.04,.06,.06,E3,0,-.17,-.01,`mag`),J(.02,.02,.06,E3,0,.04,.25),J(.012,.02,.012,n6,0,.078,.2),J(.02,.02,.012,n6,0,.078,-.02)]}};function i6(e){return r6[e]??r6.rifle}function a6(e){return e<=0||e>=1?0:e<.3?e/.3:e<.6?1:e<.85?1-(e-.6)/.25:0}function o6(e,t=0){return new pl({color:e,emissive:t,emissiveIntensity:t?.4:0})}function s6(e,t){let n=e.index?e.toNonIndexed():e,r=new U(t),i=new Float32Array(n.attributes.position.count*3);for(let e=0;e<n.attributes.position.count;e++)i[e*3]=r.r,i[e*3+1]=r.g,i[e*3+2]=r.b;return n.setAttribute(`color`,new co(i,3)),n}function c6(e){let t=_0(e.map(e=>{let t=s6(e.geo,e.color);return t.translate(e.x??0,e.y??0,e.z??0),t}),!1);if(!t)throw Error(`Could not merge prop geometry`);return new W(t,new pl({vertexColors:!0}))}var Y=(e,t,n,r,i=0,a=0,o=0)=>({geo:new Sc(e,t,n),color:r,x:i,y:a,z:o});function l6(e){let t=_0(e.map(e=>{let t=s6(e.geo,e.color);return t.translate(e.x??0,e.y??0,e.z??0),t}),!1);if(!t)throw Error(`Could not merge soldier geometry`);return t}var u6=new Map,d6=null;function f6(e,t=!1){let n=`${e}:${t}`,r=u6.get(n);r||(r=function(e,t){let n=e===`blue`,r=n?3108827:e===`red`?0xc43c3c:9080982,i=n?1785734:8004644,a=n?2240842:4860456,o=n?1455470:7216156,s=n?0xd4b15a:0xe8e0c8,c=n?1920680:0x9a1f1f,l=2764338,u=t?1.12:1,d=[Y(.58,.62,.34,r,0,.36,0),Y(.64*u,.5,.4,a,0,.42,.01),Y(.4,.22,.06,l,0,.5,.23),Y(.16,.16,.08,3815984,-.2,.2,.22),Y(.16,.16,.08,3815984,0,.2,.22),Y(.16,.16,.08,3815984,.2,.2,.22),Y(.22,.1,.34,l,-.38*u,.68,0),Y(.22,.1,.34,l,.38*u,.68,0),Y(.42,.46,.2,i,0,.42,-.29),Y(.34,.12,.22,3815984,0,.1,-.28),Y(.5,.12,.36,2303787,0,.04,0),Y(.14,.2,.1,2830122,.3,-.04,.12),Y(.2,.06,.04,r,-.3,.52,.24),Y(.5,.1,.38,i,0,.74,0),Y(.3,.14,.06,3817267,0,.62,-.4),Y(.06,.34,.06,2303787,-.14,.6,.22),Y(.06,.34,.06,2303787,.14,.6,.22)];t&&d.push(Y(.22,.04,.36,s,-.38*u,.74,0),Y(.22,.04,.36,s,.38*u,.74,0),Y(.5,.05,.05,s,0,.62,.24),Y(.34,.5,.06,c,0,.42,-.4),Y(.03,.62,.03,1711908,n?.16:-.16,.95,-.34),Y(.1,.14,.08,1711908,n?.16:-.16,.5,-.36));let f=[Y(.3,.3,.3,0xd7b496,0,.17,0)];t?f.push(Y(.4,.14,.4,c,0,.4,0),Y(.34,.03,.18,1382427,0,.33,.27),Y(.07,.07,.03,s,0,.42,.21),Y(.32,.07,.04,858660,0,.2,.16)):f.push(Y(.4,.14,.42,o,0,.37,0),Y(.36,.1,.36,o,0,.47,0),Y(.42,.06,.1,2303787,0,.3,-.18),Y(.32,.1,.05,858660,0,.22,.17),Y(.05,.06,.1,2303787,.2,.38,.05),Y(.3,.05,.04,3817267,0,.45,.2),Y(.06,.12,.06,2303787,-.16,.1,.12),Y(.06,.12,.06,2303787,.16,.1,.12),Y(.14,.05,.06,2303787,0,.5,.12));let p=[Y(.21,.62,.24,i,0,-.31,0),Y(.23,.14,.1,l,0,-.4,.14),Y(.23,.16,.34,1776670,0,-.7,.05),Y(.25,.1,.26,l,0,-.03,0),Y(.22,.16,.08,l,0,-.56,.1),Y(.25,.05,.26,3815984,0,-.18,0)],m=[Y(.15,.5,.15,r,0,-.25,0),Y(.17,.1,.17,l,0,-.22,.03),Y(.16,.12,.16,1776670,0,-.56,0)];return{torso:l6(d),head:l6(f),leg:l6(p),arm:l6(m)}}(e,t),u6.set(n,r)),d6??=new pl({vertexColors:!0});let i=e=>new W(e,d6),a=new yi,o=new yi;a.add(o);let s=new yi;s.position.y=.78;let c=i(r.torso);s.add(c);let l=new yi;l.position.y=.72,l.add(i(r.head)),s.add(l);let u=new yi,d=new yi;u.position.set(-.4,.68,.02),d.position.set(.4,.68,.02),u.add(i(r.arm)),d.add(i(r.arm)),s.add(u,d);let f=new yi,p=new yi;f.position.set(-.14,.78,0),p.position.set(.14,.78,0),f.add(i(r.leg)),p.add(i(r.leg)),o.add(s,f,p),t&&a.scale.setScalar(1.12);let m=new yi,h=new Eo,g=i(h),_=i(h),v=i(h),y=i(h);m.add(g,_,v,y),m.position.set(.28,1.2,.2),a.add(m);let b=new W(new nl(.12,6,6),new ds({color:0xffe08a}));b.position.set(.28,1.22,.85),b.visible=!1,a.add(b);let x={root:a,body:c,gun:m,flash:b,anim:{rig:o,torso:s,head:l,legL:f,legR:p,armL:u,armR:d,phase:0,speed:0,aim:.45,lean:0,crouchK:0,deadT:0,reloadT:0,lastX:NaN,lastY:0,lastZ:0},gunBody:g,gunMag:_,gunPump:v,gunSpin:y,gunId:null};return m6(x,`rifle`),x}var p6=new Map;function m6(e,t){if(e.gunId===t)return;e.gunId=t;let n=function(e){let t=p6.get(e);if(!t){let n=i6(e),r=e=>n.parts.filter(t=>t.tag===e).map(e=>Y(e.w,e.h,e.d,e.c,e.x,e.y,e.z)),i=r(`mag`),a=r(`pump`),o=r(`spin`);t={body:l6(r(void 0)),mag:i.length?l6(i):null,pump:a.length?l6(a):null,spin:o.length?l6(o):null},p6.set(e,t)}return t}(t);e.gunBody.geometry=n.body,n.mag&&(e.gunMag.geometry=n.mag),e.gunMag.visible=!!n.mag,n.pump&&(e.gunPump.geometry=n.pump),e.gunPump.visible=!!n.pump,n.spin&&(e.gunSpin.geometry=n.spin),e.gunSpin.visible=!!n.spin,e.gunSpin.rotation.z=0,e.flash.position.set(.28,1.21,.2+i6(t).muzzle)}function h6(e,t,n){let r=a6(n);e?.position.set(0,-.28*r,-.06*r),e&&(e.rotation.x=.5*r),t?.position.set(0,0,-.2*(n<=0||n>=.95?0:Math.abs(Math.sin(n/.95*Math.PI*2))))}var g6=.55,_6=2.4;function v6(e,t,n){let r=e.anim,i=e=>1-Math.exp(-e*t);if(!n.alive){r.deadT+=t;let n=Math.min(1,r.deadT/g6),i=n*n*(3-2*n);r.rig.rotation.x=-i*1.42,r.rig.position.set(0,.14*i,-.25*i),r.torso.rotation.x=0,r.legL.rotation.x=r.legR.rotation.x=i*.3,r.armL.rotation.x=r.armR.rotation.x=-.4*i,e.gun.visible=!1,e.flash.visible=!1,e.root.visible=r.deadT<_6,r.lastX=NaN;return}r.deadT=0,n.weapon&&m6(e,n.weapon),e.gun.visible=!0,h6(e.gunMag,e.gunPump,n.reloading?n.reloadFrac??0:0),n.spin!==void 0&&(e.gunSpin.rotation.z=n.spin),r.rig.rotation.x=0,r.rig.position.set(0,0,0);let a=0;if(!Number.isNaN(r.lastX)&&t>0){let e=Math.hypot(n.x-r.lastX,n.z-r.lastZ)/t;a=e>22?0:e}r.lastX=n.x,r.lastY=n.y,r.lastZ=n.z,r.speed+=(a-r.speed)*i(12);let o=Math.min(1,r.speed/4.2);r.phase+=t*(2.2+r.speed*1.45);let s=Math.sin(r.phase),c=.8*o*(n.crouch?.6:1);r.legL.rotation.x=s*c,r.legR.rotation.x=-s*c,r.aim+=(n.aim-r.aim)*i(9),r.reloadT=n.reloading?r.reloadT+t:0;let l=1-o,u=Math.sin(r.phase*.5)*.02*l,d=Math.sin(r.phase*2)*.03*o+u;r.armR.rotation.x=-.55-r.aim*.8+d,r.armR.rotation.z=-.3*r.aim;let f=n.reloading?.5+.4*Math.sin(r.reloadT*9):0;r.armL.rotation.x=-.5-r.aim*.85+f-d,r.armL.rotation.z=.5*r.aim*(n.reloading?.4:1);let p=n.sprint&&r.speed>4?.24:.04*o;r.lean+=(p-r.lean)*i(8),r.torso.rotation.x=r.lean,r.torso.position.y=.78+Math.abs(Math.sin(r.phase))*.025*o+u*.6,r.head.rotation.x=-r.lean*.7,r.crouchK+=(+!!n.crouch-r.crouchK)*i(11)}var y6=new Map;function b6(e){let t=y6.get(e);return t||(t=o6(e),y6.set(e,t)),t}var x6=.6,S6=new Map;function C6(e,t,n){let r=[e,t,n].join(`|`),i=S6.get(r);return i||(i=new Sc(e,t,n),S6.set(r,i)),i}function w6(e=`rifle`){let t=new yi;return t.position.set(.2,-.16,-.48),t.rotation.y=.08,T6(t,e),t}function T6(e,t){e.userData.weapon=t,e.clear();let n=i6(t),r=new yi;r.name=`vm-rig`,r.rotation.y=Math.PI,r.scale.setScalar(x6);let i=new yi;i.name=`vm-mag`;let a=new yi;a.name=`vm-pump`;let o=new yi;o.name=`vm-spin`;for(let e of n.parts){let t=new W(C6(e.w,e.h,e.d),b6(e.c));t.position.set(e.x,e.y,e.z),(e.tag===`mag`?i:e.tag===`pump`?a:e.tag===`spin`?o:r).add(t)}let s=new W(C6(.13,.12,.17),b6(0xc9a48a));s.position.set(0,-.1,n.hand);let c=new W(C6(.15,.14,.3),b6(2832978));c.position.set(.02,-.14,n.hand-.22);let l=new W(new nl(.07,6,6),new ds({color:0xffe08a}));l.name=`muzzle-flash`,l.position.set(0,.01,n.muzzle+.04),l.visible=!1,r.add(i,a,o,s,c,l),e.add(r)}function E6(e,t,n,r=0){let i=e.getObjectByName(`vm-spin`);i&&(i.rotation.z=r);let a=-i6(e.userData.weapon??`rifle`).sight*x6-.005,o=n>=0?Math.min(1,n):0,s=n>=0?Math.sin(o*Math.PI):0,c=a6(o);e.position.set(.2*(1-t),-.16+(a- -.16)*t-.07*s,-.48+.04*s),e.rotation.set(.35*s,.08*(1-t),-.25*s-.1*c),h6(e.getObjectByName(`vm-mag`),e.getObjectByName(`vm-pump`),o)}var eb=1.28;function tb(){let e=new yi,t=new W(new wc(.42,.5,.28,8),o6(3817800));t.position.y=.14;let n=new W(new wc(.15,.2,.96,8),o6(2765110));n.position.y=.76,e.add(t,n);let r=new yi;r.position.y=1.28;let i=new W(new Sc(.52,.28,.62),o6(2370353)),a=new W(new Sc(.92,.62,.08),o6(4871260));a.position.set(0,.08,.28);let o=new W(new wc(.045,.045,.78,6),o6(1711908)),s=o.clone();o.rotation.x=Math.PI/2,s.rotation.x=Math.PI/2,o.position.set(-.1,.02,.62),s.position.set(.1,.02,.62);let c=new W(new Sc(.22,.18,.28),o6(3814184));c.position.set(.32,-.02,-.08),r.add(i,a,o,s,c);let l=new W(new nl(.11,6,6),new ds({color:0xffe08a}));l.position.set(0,.16,1.05),l.visible=!1,r.add(l);let u=new W(new nl(.09,8,6),new ds({color:0xe2b15a}));u.position.set(0,.28,-.22),r.add(u);let d=new W(new nl(.28,6,6),new ds({color:6975606,transparent:!0,opacity:0}));return d.position.set(0,.55,0),d.visible=!1,r.add(d),e.add(r),{root:e,head:r,flash:l,light:u,smoke:d}}function nb(e){let t=new yi,n=new W(new wc(.06,.07,4.2,6),o6(0xd9dee4));n.position.y=2.1;let r=new W(new Sc(1.3,.7,.05),o6(e,e));return r.position.set(.7,3.5,0),r.name=`flag`,t.add(n,r),t}function rb(e,t,n,r,i){let a=Math.min(1.15,n*.32),o=r*.42,s=t?[[-o,-a],[o,-a],[-o,a],[o,a]]:[[-a,-o],[a,-o],[-a,o],[a,o]];e.add(c6(s.map(([e,n])=>({geo:new Sc(t?.28:.62,.52,t?.62:.28),color:i,x:e,y:.32,z:n}))))}function ib(e,t,n){let r=e===`van`?{w:2.12,len:5.05,roof:1.82,body:.92,hood:1.12}:{w:2.02,len:4.25,roof:1.46,body:.72,hood:1.02},i=n?r.w:r.len,a=n?r.len:r.w,o=new yi,s=new W(new Sc(i*.96,r.body,a*.96),o6(t));s.position.y=r.body*.55+.28;let c=e===`van`?1.15:1.35,l=r.len/2-c/2-.08,u=new W(new Sc(n?r.w*.9:c,r.hood-.2,n?c:r.w*.9),o6(t));u.position.set(n?0:l,r.hood/2+.08,n?l:0);let d=e===`van`?-.35:-.15,f=e===`van`?2.5:2.05,p=new W(new Sc(n?r.w*.82:f,r.roof-r.body,n?f:r.w*.82),o6(t));p.position.set(n?0:d,(r.body+r.roof)/2,n?d:0);let m=new W(new Sc(n?r.w*.68:f*.72,.32,n?f*.72:r.w*.68),o6(1713198));if(m.position.copy(p.position),m.position.y+=.12,o.add(s,u,p,m),rb(o,n,r.len,r.w,1711392),e===`taxi`){let e=new W(new Sc(.55,.18,.28),o6(0xd8c27a,0xd8c27a));e.position.set(n?0:d,r.roof+.12,n?d:0),o.add(e)}let h=new yi,g=new W(new Sc(i*.94,r.body*.62,a*.94),o6(1711134));g.position.y=r.body*.38+.18;let _=new W(new Sc(n?r.w*.7:f*.78,.34,n?f*.78:r.w*.7),o6(2760988));_.position.set(n?0:d,r.body*.72+.16,n?d:0);let v=new W(new Sc(n?r.w*.78:c*.82,.16,n?c*.82:r.w*.78),o6(2366488));return v.position.set(n?0:l,r.hood*.42,n?l:0),h.add(g,_,v),rb(h,n,r.len,r.w,1184790),h.visible=!1,{intact:o,wreck:h}}function ab(e){let t=new yi,n=e===`large`?.78:.3,r=e===`large`?1.7:.86;return t.add(c6([{geo:new wc(n,n,r,10),color:e===`large`?0xe8e2d6:0xc43c3c,y:r/2},{geo:new wc(n+.02,n+.02,r*.22,10),color:e===`large`?0xc43c3c:0xf2f0ea,y:r*.55},{geo:new wc(n*.28,n*.34,.16,8),color:9279134,y:r+.06}])),t}function ob(){let e=new yi,t=new W(new nl(.19,8,6),new pl({color:9420618,emissive:5075488})),n=new W(new wc(.195,.195,.045,8),o6(0xf0d56a,6968352)),r=new W(new Sc(.05,.14,.035),o6(0xe8eef2));return r.position.set(.07,.14,0),e.add(t,n,r),e}function sb(){let e=new yi,t=new W(new Sc(.92,.62,.62),o6(4147762));t.position.y=.31;let n=new W(new Sc(.96,.08,.66),o6(2896932));n.position.y=.66;let r=new W(new Sc(.94,.08,.08),o6(0xd8c27a,6968352));r.position.set(0,.42,.32);let i=new W(new Sc(.7,.28,.18),o6(7035454));i.position.set(0,.86,0);for(let t=-1;t<=1;t++){let n=new W(new Sc(.1,.26,.08),o6(0xc4b48a));n.position.set(t*.18,1.08,0),e.add(n)}let a=new W(new Ec(.16),new pl({color:0xf0d56a,emissive:9071128,emissiveIntensity:.7}));return a.position.y=1.42,a.name=`glow`,e.add(t,n,r,i,a),e}function cb(){let e=new yi,t=new W(new Sc(.78,1.05,.42),o6(0xf2f5f4));t.position.y=.54;let n=new W(new Sc(.62,.72,.04),o6(0xe4ece8));n.position.set(0,.58,.22);let r=new W(new Sc(.12,.42,.05),o6(0xd23b3b,6950928));r.position.set(0,.62,.25);let i=new W(new Sc(.42,.12,.05),o6(0xd23b3b,6950928));i.position.set(0,.62,.25);let a=r.clone();a.position.z=-.25;let o=i.clone();o.position.z=-.25;let s=new W(new Sc(.82,.08,.46),o6(4168306));s.position.y=1.08;let c=new W(new Ec(.14),new pl({color:8244896,emissive:2058824,emissiveIntensity:.65}));return c.position.y=1.38,c.name=`glow`,e.add(t,n,r,i,a,o,s,c),e}function lb(e){let t=new yi,n=e===`shield`?6211839:e===`medkit`?6147744:e===`rocket`?0xe2b15a:e===`grenade`?8244896:0xd0d7de,r=new W(new Sc(.7,.45,.5),o6(3814184));r.position.y=.28;let i=new W(new Ec(.22),new pl({color:n,emissive:n,emissiveIntensity:.9}));i.position.y=.85,i.name=`glow`;let a=new W(new wc(.05,.12,2.4,6),new ds({color:n,transparent:!0,opacity:.28}));return a.position.y=1.4,t.add(r,i,a),t}var ub=`urban-front-save-v1`,db={health:0,shield:0,speed:0,capture:0,spawn:0,coins:0};function fb(){return{coins:0,unlocked:[`rifle`],loadout:`rifle`,upgrades:{...db},muted:!1,autoFire:!0}}function pb(){try{let e=localStorage.getItem(ub);if(!e)return fb();let t=JSON.parse(e),n=fb(),r=Array.isArray(t.unlocked)?t.unlocked.filter(e=>e in hr):n.unlocked;r.includes(`rifle`)||r.unshift(`rifle`);let i=t.loadout&&r.includes(t.loadout)?t.loadout:`rifle`,a={...db};for(let e of il){let n=t.upgrades?.[e.id];a[e.id]=typeof n==`number`?Math.max(0,Math.min(e.max,Math.floor(n))):0}return{coins:typeof t.coins==`number`?Math.max(0,Math.floor(t.coins)):0,unlocked:r,loadout:us.includes(i)?i:`rifle`,upgrades:a,muted:!!t.muted,autoFire:t.autoFire!==!1}}catch{return fb()}}function mb(e){localStorage.setItem(ub,JSON.stringify(e))}var hb=.8;function gb(e){return 50+10*Math.max(0,Math.floor(e))}var _b=34,vb=.55,yb=13,bb=17,xb=3.2,Sb=()=>({captures:0,botKills:0,commanderKills:0,coins:0,coinBreakdown:{kills:0,captures:0,result:0,timeBonus:0},won:!1}),Cb=10,wb=25,Tb=5,Eb=.5,e8=10,t8=24,n8=2,r8=Math.sqrt(48*n8),i8=3,a8=1.5,o8=.48,s8=25,c8=`urban-front-autofire`,l8=4.2,u8=92,d8=18,f8=3,p8=.11,m8=1.7,h8=600,g8=10,_8=3,v8=500,y8=100,b8=50,x8=0,S8=-20,C8=400,w8=4.6,T8=8,E8=24,ex=7.2,tx=3.1,nx=50,rx=100,ix=1,ax=1,ox=3,sx=18,cx=.19,lx=.9,ux=1.75,dx=2.5,fx=25,px=4,mx=15,hx=.3,gx=3,_x=12,vx=3,yx=5,bx=5,xx=5,Sx=1.4,Cx=9,wx=.1,Tx={follow:`Follow Me`,attack:`Attack`,hold:`Hold Here`};function X(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t}var Ex=class{audio=new n1;renderer;composer=null;scene=new ta;camera=new Su(70,1,.08,220);city;save;running=!1;paused=!1;ended=!1;firstPerson=!0;viewBeforeTurret=null;debugFocus=null;yaw=0;pitch=.12;keys=new Set;mouseDown=!1;fireHeld=!1;fireLeftId=-1;fireLeftHeld=!1;autoFirePref=(()=>{try{let e=localStorage.getItem(c8);return e===null?null:e===`1`}catch{return null}})();stick={x:0,y:0,active:!1,id:-1,cx:0,cy:0};aim={x:0,y:0,active:!1,id:-1,cx:0,cy:0};fireDrag={id:-1,lastX:0,lastY:0,dx:0,dy:0};actionQueued=!1;actionLabel=``;actionHeld=!1;aiFrozen=!1;healing=!1;healPulse=0;stationMeshes=[];sprintTouch=!1;crouch=!1;sens=d();vy=0;grounded=!0;jumpQueued=!1;climbQueued=!1;mantle=null;ladder=null;sprinting=!1;jumpPeak=0;jumpStartY=0;trackingJump=!1;player;commander;extraCommanders=[];bots=[];bases=[];pickups=[];rockets=[];tracers=[];turrets=[];mannedTurret=null;mortars=[];mannedMortar=null;mortarOverlay=new b3;cars=[];tanks=[];grenadesLive=[];blasts=[];grenadeCount=1;teamNadeReady={blue:0,red:0};nadeThrows=0;nadeBotThrows=0;nadeCommanderThrows=0;nadeHits=0;nadeKills=0;nadeChainBlasts=0;nadeSelfHits=0;nadeFriendlyHits=0;coverShots=0;coverReloads=0;unmannedTurretShots=0;overhead=!1;savedFog=null;weapons=[];slot=0;nextId=1;time=0;qp;fx;sun=null;headBob;bobPhase=0;bobAmt=0;landDip=0;swayX=0;swayY=0;lastYaw=0;lastPitch=0;fovCur=70;renderLast=0;mvx=0;mvz=0;slideT=0;lastMoveX=0;lastMoveZ=0;slideX=0;slideZ=0;announceTimer=0;hitTimer=0;hurtTimer=0;playerRespawn=0;commanderRespawn=0;stats=Sb();viewmodel=w6();viewFlash=0;lastDry=-9;sky;onEnd;bound=!1;touchMode=!1;last=0;lastHurt=-99;raf=0;homeLockAnnounced={blue:!1,red:!1};aiDuel=!1;ai3v3=!1;aiMatch=!1;revives=!0;botsEnabled=!0;simSpeed=1;score={blue:{captures:0,commanderKills:0,botKills:0,commanderDeaths:0,hqBonus:0},red:{captures:0,commanderKills:0,botKills:0,commanderDeaths:0,hqBonus:0}};winner=null;spawnChoice=null;spawnPickerKey=``;matchLog=[];duel={blue:this.emptyTelemetry(),red:this.emptyTelemetry()};contestLogged=new Set;lockState={blue:!1,red:!1};lastFightLog=-99;fightFocus=null;duelEndReason=null;lastBlow=null;pendingBlow=null;killCam=null;replayFrames=[];replayShots=[];replayBlasts=[];replaySampleAt=0;replayFx=[];replayShownShots=new Set;replayShownBlasts=new Set;replayVisuals=[];replayTurretVisuals=[];replayHidden=[];nav=new Map;routeGraph=null;stuckSample=new Map;progress=new Map;stuckAnchor=new Map;gatePick=new Map;headshotFlag=!1;ads=!1;adsT=0;headTimer=0;shake=0;stepClock=0;arcs=[];feed=[];feedKey=``;squadOrder=null;squadIds=new Set;squadPoint={x:0,z:0};streak=0;uavReady=!1;minigunReady=!1;artilleryReady=!1;artilleryOpen=!1;artilleryAim={x:0,z:0};barrages=[];artyShells=[];minigunSaved=null;minigunSpinT=0;minigunAngle=0;uavUntil=0;firePings=[];mapId=`residential`;night=!1;difficulty=`normal`;rally=new Map;roles=new Map;focusCount=new Map;nextPlan=0;flankGoal=new Map;reactGate=new Map;stuckStreak=new Map;lampRig=null;flashLight=null;flashLife=0;aiTravel;aiHops=new Map;aiWalk=new Map;aiChutes=new Set;aiKitChecked=new Set;inTravelSteer=!1;ladderIntent=new Map;chuteEquipped=!1;chuteOpen=!1;strafeFlipAt=new Map;detour=new Map;chuteMesh=null;peakY=0;zipRide=null;alertTimer=0;baseWatch=new Map;constructor(e,t,n,r={}){var i;this.save=t,this.onEnd=n,this.aiDuel=!!r.aiDuel,this.ai3v3=!!r.ai3v3,this.aiMatch=!!r.aiMatch,this.revives=!this.ai3v3||r.revives===!0,this.botsEnabled=this.aiDuel||this.ai3v3||this.aiMatch?r.bots===!0:r.bots!==!1,this.simSpeed=Math.max(1,Math.min(8,r.simSpeed??(this.spectator()?4:1))),this.audio.setMuted(t.muted),this.qp=(i=u3())===`high`?{toneMapping:!0,shadows:2048,pbr:!0,bloom:!0,fx:1,pixelRatio:1.6}:i===`medium`?{toneMapping:!0,shadows:1024,pbr:!0,bloom:!1,fx:.7,pixelRatio:1.4}:{toneMapping:!1,shadows:0,pbr:!1,bloom:!1,fx:.35,pixelRatio:1.25},this.headBob=d3(),function(e){w0=e}(this.qp.pbr),this.fx=new o3(this.qp.fx),this.renderer=new m_({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.qp.pixelRatio)),this.renderer.outputColorSpace=Tt,this.qp.toneMapping&&(this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.3),this.qp.shadows&&(this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.qp.shadows>=2048?2:1),this.mapId=r.map??`residential`,this.night=r.night===!0,this.difficulty=r.difficulty??`normal`;let a=this.night?{background:395796,fog:659488,fogNear:22,fogFar:92,hemiSky:4216714,hemiGround:1381662,hemiIntensity:.5,sun:9414360,sunIntensity:.22}:{background:0x9aa8b2,fog:0xa9b0b2,fogNear:38,fogFar:135,hemiSky:0xdbe8f6,hemiGround:6969928,hemiIntensity:1,sun:0xffe4bc,sunIntensity:1.65};this.scene.background=new U(a.background),this.scene.fog=new ea(a.fog,a.fogNear,a.fogFar),this.city=function(e,t){w1.night=t;let n=e===`mainstreet`?function(){let e=new yi,t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=new iv,f=()=>0,p=rv(132,132,0x9a9488,`concrete`);e.add(p);for(let{x:t,z:n,w:r,d:i}of d4){let a=rv(r,i,6515572,`asphalt`);a.position.set(t,.02,n),e.add(a)}for(let e=-58;e<=58;e+=6)d.box(0,.03,e,.28,.02,2.4,0xd8c27a);for(let e of[-1,1])d.box(e*9,.045,0,2,.05,118,8024936);let m=Tv(e,t,n,u4,f,{mortars:!0}),h=[6050636,5594726,6576204,5200224,5918792,5003620];[[-47,-33.5,4],[-30.5,-19.2,8],[-12.8,-1.5,4],[1.5,13.2,4],[18.8,30.5,8],[33.5,47,4]].forEach(([e,n,i],o)=>{let s=(e+n)/2;q(d,t,17.75,i/2,s,14.5,i,n-e,h[o]),d.box(17.75,i+.02,s,14.8,.14,n-e+.3,2896696),a.push({id:`east-${o}`,minX:c4,maxX:s4,minZ:e,maxZ:n,roofY:i});for(let[t,r]of[[c4,-1],[s4,1]])for(let a=e+2.5;a<n-1.5;a+=4.2){let e=w1.night&&Math.round(a+o)%2==0;d.box(t+r*.03,Math.min(i-1.4,2),a,.08,.7,1.5,e?0xffd890:1779766,e?0xffc060:2373708)}for(let r of[10.7,24.8])q(d,t,r,i+.6,s,.3,1,n-e-.6,7169628);ly(d,r,`ladder-east-${o}-alley`,25.22,s,1,0,i,24.05,s),i>4&&ly(d,r,`ladder-east-${o}-street`,10.28,s+2.4,-1,0,i,11.45,s+2.4)}),q(d,t,47.5,5,0,29,10,96,4542554),a.push({id:`rear-east`,minX:33,maxX:62,minZ:-48,maxZ:48,roofY:10}),q(d,t,-47,5,0,29,10,96,4867392),a.push({id:`rear-west`,minX:-61.5,maxX:-32.5,minZ:-48,maxZ:48,roofY:10});for(let e=-42;e<=42;e+=7)d.box(32.97,3,e,.08,.9,1.6,1779766,2373708),d.box(-32.45,3,e,.08,.9,1.6,1779766,2373708);uy(d,t,n,s,`sedan`,14.6,-16.4,!1,8007214,`crash-sedan`),uy(d,t,n,s,`taxi`,21.5,-16,!0,0xc9a227,`crash-taxi`),q(d,t,12.4,.35,-19,1.6,.7,1,8221286),q(d,t,23.6,.3,-12.6,1.2,.6,1.1,7628890),q(d,t,18.2,.45,-18.6,1,.9,.8,9075304),d.box(17.6,.12,-14,.18,.18,3.4,2765110),d.box(17.6,.1,-12.2,.5,.1,.5,w1.night?0xfff1c8:0xb9b39e,w1.night?0xffe49a:0),d.box(16.5,.05,-15.2,.3,.01,6,2369580),d.box(18.2,.05,-15.2,.3,.01,6,2369580);let g=(e,r)=>{q(d,t,e,.45,r,3,.9,.6,9077880),d.box(e,.93,r,3,.06,.62,0xe0c030),n.push({x:e,z:r+1.2})};g(14.4,14.4),g(18.4,17.6),g(22.6,14.6);let _=(e,n)=>{d.box(e,.25,n,.36,.5,.36,0xe8671a,w1.night?8007688:0),d.box(e,.3,n,.38,.1,.38,0xf2f2f2),cy(t,e,.25,n,.3,.5,.3)};for(let[e,t]of[[12.2,15.2],[12.2,17],[16.4,15.4],[16.6,18.6],[20.4,16],[20.6,18.4],[24.2,16.2],[24.2,17.6]])_(e,t);q(d,t,23.2,.4,18.4,2.2,.8,.7,5923176),d.box(11.6,1.1,18.2,.12,2.2,.12,2765110),d.box(11.6,2,18.2,1,.8,.08,0xe8a020,w1.night?8015880:0);let v=(e,r,i)=>{let a=i?1.5:2.4,o=i?2.4:1.5;q(d,t,e,.65,r,a,1.3,o,3561277),d.box(e,1.34,r,a+.1,.08,o+.1,2765110),n.push({x:e+1.6,z:r})};for(let[e,t,n]of[[31.4,-40,!0],[27.2,-34,!0],[31.4,-26,!0],[27.2,-6,!0],[31.4,6,!0],[27.2,26,!0],[31.4,34,!0],[27.2,40,!0]])v(e,t,n);for(let e of[-32,-16,0,16,32])q(d,t,29.6,.6,e,1.4,1.2,1.4,7035454),n.push({x:29.6,z:e+1.4});let y=function(e,t,n,r,i,a,o,s,c,l){let u=r-i,d=[],f=[],p=[],m=(e,r,i,a,o,s,c,l=0)=>{r-e<.04||a-i<.04||s-o<.04||(t.box((e+r)/2,(i+a)/2,(o+s)/2,r-e,a-i,s-o,c,l),n.push({minX:e,maxX:r,minZ:o,maxZ:s,minY:i,maxY:a}))},h=r-8.6,g=h-3.6,_=[-31.3,-15.7,0,15.7,31.3],v=[-35,-17,1,19,35],y=[a,..._,o].slice(0,-1).map((e,t)=>(e+[a,..._,o][t+1])/2),b=[a,...v,o].slice(0,-1).map((e,t)=>(e+[a,...v,o][t+1])/2),x=(e,r,i,a,o,s)=>{let l=s.map(e=>({u0:e.at-e.w/2,u1:e.at+e.w/2,y0:a,y1:a+n4}));d0(t,n,`z`,e-T2/2,e+T2/2,r,i,a,o,l,c,0)},S=(e,r,i,a,o,s)=>{let l=s.map(e=>({u0:e.at-e.w/2,u1:e.at+e.w/2,y0:a,y1:a+n4}));d0(t,n,`x`,e-T2/2,e+T2/2,r,i,a,o,l,c,0)},C=[{z:-30,dir:1},{z:30,dir:-1}],w=(g+h)/2-.6,T=w+1.2,E=Math.ceil(E2/r4),D=E2/E;for(let e of[0,1]){let i=e===0?0:E2,d=e===0?3.1999999999999997:s-e4,f=e===0?E2:s,p=[];for(let t of y)if(e===0&&l.some(e=>Math.abs(e-t)<1))p.push({u0:t-t4/2,u1:t+t4/2,y0:i,y1:i+n4});else for(let n of[-3.4,3.4])p.push({u0:t+n-.85,u1:t+n+.85,y0:i+1.04,y1:i+(e===0?2.32:2.4)});d0(t,n,`x`,r-T2,r,a,o,i,f===s?s-e4:d,p,c,0);let D=b.map(e=>({u0:e-.7,u1:e+.7,y0:i+1.04,y1:i+2.2}));d0(t,n,`x`,u,u+T2,a,o,i,f===s?s-e4:d,D,c,0),d0(t,n,`z`,a,a+T2,u,r,i,f===s?s-e4:d,[],c,0),d0(t,n,`z`,o-T2,o,u,r,i,f===s?s-e4:d,[],c,0);let O=e===0?3.1999999999999997:s-e4;if(S(h,a,o,i,O,y.map(e=>({at:e,w:t4}))),S(g,a,o,i,O,b.map(e=>({at:e,w:t4}))),_.forEach((e,t)=>x(e,h,r-T2,i,O,[{at:h+3.2+t%2*2.6,w:t4}])),v.forEach((e,t)=>x(e,u+T2,g,i,O,[{at:g-2.4-t%2*2.2,w:t4}])),[-40,-22,-8,8,22,40].forEach((e,t)=>{let n=t%2==0,r=n?h-1.5:g,a=n?h:g+1.5;m(r,a,i,O,e-.17,e+.17,c)}),e===0){let e=C.map(e=>({za:e.dir===1?e.z-.04:e.z-E*i4-.04,zb:e.dir===1?e.z+E*i4+.04:e.z+.04}));e.sort((e,t)=>e.za-t.za);let n=a,i=(e,n,r,i)=>{m(r,i,3.1999999999999997,E2,e,n,8221288),i-r>.1&&n-e>.1&&t.box((r+i)/2,3.42,(e+n)/2,i-r,.03,n-e,0x9a8d80)};for(let t of e)i(n,t.za,u,r),i(t.za,t.zb,u,w-.04),i(t.za,t.zb,T+.04,r),n=t.zb;i(n,o,u,r)}}m(u,r,s-e4,s,a,o,2896696),t.box((u+r)/2,7.04,0,19.76,.08,94.16,3818056),t.box((u+r)/2,.02,0,i-T2*2,.04,94-T2*2,9273716);let O=n.length;for(let e of C)for(let n=0;n<E;n++){let r=(n+1)*D,i=e.dir===1?e.z+n*i4:e.z-(n+1)*i4;m(w,T,0,r,i,i+i4,7166534),t.box((w+T)/2,r-.015,i+i4/2,1.2,.03,i4,0xcbb79a)}o1(n,O);for(let t of l){let i=y.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e,y[0]);d.push(p0(e,n,`mainstreet-interior`,`mainstreet-door-${i.toFixed(0)}`,r-T2/2,i,1,0)),p.push({x:r+1.8,z:i})}for(let e of[0,1]){let n=(e===0?3.1999999999999997:s-e4)-.08;for(let e of y)t.box(h+4.2,n,e,3.2,.06,.3,0xffe2a8,(w1.night,0xffc978));for(let e of b)t.box(g-3.8,n,e,3,.06,.3,0xffe2a8,0xffc978)}for(let t of[-32,-8,16,38]){let n=new wu(0xffe2c4,1.05,22,1.4);n.position.set(h+2,2.4,t),e.add(n);let r=new wu(0xffe6cc,.95,22,1.4);r.position.set(h+2,5.5,t),e.add(r)}let k=(g+h)/2;for(let e=-44;e<=44;e+=4)for(let t of[-1.3,1.3])f.push({x:k+t,z:e});for(let e of y)f.push({x:h+3.2,z:e},{x:h+4.6,z:e},{x:h-.6,z:e});for(let e of b)f.push({x:g-3,z:e},{x:g+.6,z:e});for(let e of l){let t=y.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t,y[0]);f.push({x:r-1.2,z:t},{x:r+1.8,z:t})}return{doors:d,waypoints:f,frontPoints:p}}(e,d,t,l4,19.6,-47,47,7,6970706,[-39.2,-7.8,7.8,39.2]);i.push(...y.doors),a.push({id:`west-interior`,minX:-30,maxX:l4,minZ:-47,maxZ:47,roofY:7});let b=(e,r,i,a,o)=>uy(d,t,n,s,e,r,i,!1,a,o);for(let[e,t,n,r,i]of[[`bus`,3.4,-44.5,3105408,`bus-hq-blue`],[`military`,-3.6,-40,4871480,`mil-hq-blue`],[`cargo`,-3.6,-15,6968128,`cargo-south`],[`bus`,3.4,-12,3497588,`bus-south`],[`cargo`,3.6,15,6048312,`cargo-north`],[`bus`,-3.4,12,4876864,`bus-north`],[`bus`,-3.4,44.5,5910576,`bus-hq-red`],[`military`,3.6,40,4476984,`mil-hq-red`]])b(e,t,n,r,i);for(let e of[-27,0,27])for(let n of[-9.2,9.2])fy(d,t,-8,e+n,-3.4,e+n,2.18,`chain`),fy(d,t,3.4,e+n,o4,e+n,2.18,`chain`);for(let e of[-44,-36,-21,-12,12,21,36,44])for(let n of[-1,1]){let r=n*9.2;y.frontPoints.some(t=>Math.hypot(t.x-r,t.z-e)<3)||ey(d,t,o,r,e,-n,0)}for(let e of[-40,-8,8,40])ey(d,t,o,32.4,e+3,-1,0,4.6);for(let e of[-24,24])ey(d,t,o,25.6,e+3,1,0,4.6);let x=new W(new Cc(8,20),py(2373708));x.rotation.x=-Math.PI/2,x.position.set(0,.03,-54);let S=x.clone();S.material=py(4991016),S.position.set(0,.03,54),e.add(x,S),q(d,t,0,2,-63,128,4,2,2765110),q(d,t,0,2,63,128,4,2,2765110),q(d,t,-63,2,0,2,4,128,2765110),q(d,t,63,2,0,2,4,128,2765110),d.finish(e);let C=[{id:`p-shot-b`,kind:`shotgun`,x:17.7,z:-7.3,y:4},{id:`p-shot-r`,kind:`shotgun`,x:17.7,z:7.3,y:4},{id:`p-lmg-b`,kind:`lmg`,x:-26.5,z:-9},{id:`p-lmg-r`,kind:`lmg`,x:-26.5,z:9},{id:`p-sniper-b`,kind:`sniper`,x:17.5,z:-24,y:8},{id:`p-sniper-r`,kind:`sniper`,x:17.5,z:24,y:8},{id:`p-shield-b`,kind:`shield`,x:-14.5,z:-7.8,y:3.4},{id:`p-shield-r`,kind:`shield`,x:-14.5,z:7.8,y:3.4},{id:`p-rocket-b`,kind:`rocket`,x:17.7,z:-40.3,y:4},{id:`p-rocket-r`,kind:`rocket`,x:17.7,z:40.3,y:4},{id:`p-med-b`,kind:`medkit`,x:-14.7,z:-39.2},{id:`p-med-r`,kind:`medkit`,x:-14.7,z:39.2},{id:`p-med-b2`,kind:`medkit`,x:-14.7,z:-23.5},{id:`p-med-r2`,kind:`medkit`,x:-14.7,z:23.5},{id:`p-nade-b`,kind:`grenade`,x:-26.3,z:-41},{id:`p-nade-r`,kind:`grenade`,x:-26.3,z:41},{id:`p-nade-b2`,kind:`grenade`,x:-26.3,z:-26},{id:`p-nade-r2`,kind:`grenade`,x:-26.3,z:26}],w=[];for(let e=-58;e<=58;e+=6){for(let t of[-6.5,-3.2,0,3.2,6.5,-9,9])w.push({x:t,z:e});for(let t of[27,29.5,31.5])Math.abs(e)<47&&w.push({x:t,z:e})}for(let e of[-32,-16,0,16,32])for(let t=11;t<=25;t+=2.5)for(let n of[-1,0,1])w.push({x:t,z:e+n*1.2});for(let e=-56;e<=56;e+=8)for(let t of[-58,-52,52,58])w.push({x:e,z:t});w.push(...y.waypoints,...y.frontPoints,...m.waypoints);let T=w.filter(e=>Math.abs(e.x)<60&&yy(e,t,a.filter(e=>e.id!==`west-interior`),f));return{group:e,colliders:t,bases:u4.map(e=>({...e})),pickups:C,cover:n,waypoints:T,ladders:r,vehicles:s,smallBuildings:u,fences:c,tanks:l,forts:m.forts,stations:m.stations,turrets:m.turrets,doors:i,shells:a.filter(e=>e.id!==`west-interior`),mortars:m.mortars,roads:d4,groundHeight:f,half:a4,id:`mainstreet`,name:`Main Street`,night:w1.night,lamps:o,mortarsEnabled:!0,zips:[],zipStations:[],chuteStations:[],dropPoints:[],water:[],craneRoutes:[]}}():e===`docks`?function(){let e=new yi,t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=[],m=new iv,h=rv(132,132,0x9e9a90,`concrete`);e.add(h);for(let{x:t,z:n,w:r,d:i}of C2){let a=rv(r,i,6975608,`asphalt`);a.position.set(t,.02,n),e.add(a)}m.box(0,.04,-13.6,124,.02,.4,0xe0c030);for(let e=-56;e<=56;e+=8)m.box(e,.3,-12.8,.5,.6,.5,2765110);let g=b2-23.5;q(m,t,0,y2/2,g,124,y2,47,7219748),m.box(0,4.02,g,123,.04,46,6056048),m.box(0,2.9,-13.96,124,.35,.06,0xd8d2c4),m.box(0,.55,-13.96,124,1.1,.06,2757906),q(m,t,53,10,-52,14,12,12,0xd8d2c4);for(let e=0;e<4;e++){let t=w1.night&&e%2==0;m.box(53,6+e*2.6,-45.95,11,.8,.08,t?0xffd890:1779766,t?0xffc060:2373708)}q(m,t,53,18,-52,4,4,4,0x9a2a20),a.push({id:`ship-bridge`,minX:46,maxX:60,minZ:-58,maxZ:-46,roofY:16});let _=[0xb23a2c,2908058,4160060,0xc9a227,6965900,0xa85a20,9279134,2783866],v=e=>_[Math.abs(Math.floor(e))%_.length],y=(e,r,i,a,o,s,c)=>{let l=2.6*o;m.forceTex=`steel`,q(m,t,e,s+l/2,r,i,l,a,v(c)),m.forceTex=null;for(let t=0;t<o;t++)m.box(e,s+2.6*t+.04,r,i+.04,.08,a+.04,2040872);n.push({x:e+i/2+1.3,z:r})};y(-38,-24,12.2,2.5,2,y2,1),y(-38,-26.7,12.2,2.5,2,y2,2),y(34,-49,12.2,2.5,2,y2,3),y(34,-51.7,12.2,2.5,3,y2,4),y(-30,-54,6.1,2.5,2,y2,5);for(let e of[-1,1])y(e*22,-40,6.1,2.5,1,y2,11),y(e*10,-48,6.1,2.5,1,y2,12);let b=t.length;for(let e of[-20,0,20]){for(let n=0;n<10;n++){let r=(n+1)*(y2/10),i=b2+(10-n-.5)*.4;q(m,t,e,r/2,i,3.2,r,.4,9077880)}m.box(e-1.7,1.2,-12,.12,2.4,4.2,0xe0c030),m.box(e+1.7,1.2,-12,.12,2.4,4.2,0xe0c030)}o1(t,b);let x=S2.map(e=>({...e})),S=(e,n,r,i,a)=>q(m,t,e,n+.55,r,i,1.1,a,0xe0a020);h2.forEach((e,n)=>{let i=n===0?`blue-hq`:n===1?`dock-crane`:`red-hq`;q(m,t,e,_2/2,g2,x2*2,_2,x2*2,0xc9a227);for(let t=1.5;t<_2;t+=2.5)m.box(e,t,g2,9.1,.18,9.1,2765110);for(let[n,r]of[[-7.3,-3.3],[7.3,-3.3],[-7.3,7.9],[7.3,7.9]])Math.abs(n)<4.9&&r>-1.1&&r<9.1||q(m,t,e+n,4.75,r,.9,9.5,.9,0xb48a1c);q(m,t,e,9.75,2.25,16,.5,12.5,6055276),m.box(e,10.01,2.25,15.4,.03,11.9,n===0?2373708:n===2?4991016:4870232),S(e-3.9,_2,8.42,8,.14),S(e+5.2,_2,8.42,5.6,.14),S(e-4.8,_2,-3.92,6.4,.14),S(e+4.8,_2,-3.92,6.4,.14);for(let t of[-1,1]){let r=t===1&&n<2||t===-1&&n>0,i=e+t*7.92;r?(S(i,_2,-2.4+.6,.14,3.2),S(i,_2,7.75,.14,1.9000000000000004)):S(i,_2,2.25,.14,12.5)}q(m,t,e-5.6,11.2,7.2,2.8,2.4,2.6,0xd8d2c4);let a=w1.night;m.box(e-5.6,11.5,5.88,2,.8,.08,a?0xffd890:1779766,a?0xffc060:2373708);for(let t of[-7.2,7.2])m.box(e+t,12.2,-3.5,.2,4.4,.2,2765110),ty(m,o,e+t,14.4,-3.5,0,-1);let s=(e,n,r)=>{let a=e===`resupply`?.96:.82,o=e===`resupply`?.66:.46,s=e===`resupply`?.7:1.12;t.push({minX:n-a/2,maxX:n+a/2,minZ:r-o/2,maxZ:r+o/2,minY:_2,maxY:_2+s}),c.push({id:`${i}-${e}`,kind:e,baseId:i,x:n,y:_2,z:r})};s(`resupply`,e-5.6,.6000000000000001),s(`medic`,e+5.6,.6000000000000001);let u=e-3.4,d=.6000000000000001;l.push({id:`${i}-chute`,baseId:i,x:u,y:_2,z:d}),m.box(u,10.55,d,.9,1.1,.5,3828364),m.box(u,11.2,d,.6,.3,.4,0xd8742a),t.push({minX:u-.45,maxX:u+.45,minZ:.3500000000000001,maxZ:.8500000000000001,minY:_2,maxY:11.2}),q(m,t,e,9.8,-19,2.6,.4,30,0xc9a227),m.box(e,8.6,-19,.3,2,30,9071124);for(let t of[-1,1])S(e+t*1.25,_2,-17.5,.12,23);m.box(e,10.35,-33.9,3,.7,.2,0xe0c030),f.push({id:`${i}-boom`,baseId:i,x:e,y:_2,z:-32.8,landings:[{x:e+6,z:-22,label:`ship`},{x:e-6,z:-46,label:`ship`},{x:e*.4,z:-34,label:`ship`}]}),f.push({id:`${i}-yard`,baseId:i,x:e+(n===2?-3:3),y:_2,z:7.5,landings:[{x:e,z:16,label:`dock`},{x:e*.8,z:22,label:`yard`},{x:e>0?34:e<0?-34:0,z:40,label:`yard`}]}),e-2.2,q(m,t,e,4.8,10.35,4.4,.4,3.7,6055276);for(let[t,n]of[[-2,3.5],[2,3.5]])m.box(e+t,v2/2,8.5+n,.2,4.6,.2,2765110);S(e-2.1,v2,10.35,.12,3.7),S(e+2.1,v2,10.35,.12,3.7);let h=(e,t,n,i,a,o,s)=>{for(let e of[-1,1])m.box(t+e*.28,(i+a)/2,n+.1,.07,a-i,.07,9279134);for(let e=i+.35;e<a-.1;e+=.38)m.box(t,e,n+.1,.62,.05,.05,0xc5ced6);for(let e=i+1.2;e<a-.2;e+=1.1)m.box(t,e,n+.62,.84,.05,.05,2765110),m.box(t-.42,e,n+.36,.05,.05,.56,2765110),m.box(t+.42,e,n+.36,.05,.05,.56,2765110);m.box(t-.42,(i+a)/2,n+.62,.04,a-i-1,.04,2765110),m.box(t+.42,(i+a)/2,n+.62,.04,a-i-1,.04,2765110),r.push({id:e,x:t,z:n,nx:0,nz:1,bottom:i,top:a,roofX:o,roofZ:s})},g=e+1.2;h(`ladder-${i}-a`,e,12.42,0,v2,e,11.52),h(`ladder-${i}-b`,g,8.72,v2,_2,g,7.7),p.push({baseId:i,approachX:e,approachZ:13.52,path:[{x:e,y:0,z:12.72},{x:e,y:v2,z:11.52},{x:g,y:v2,z:9.32},{x:g,y:_2,z:7.7}]})});for(let t=0;t<2;t++){let n=h2[t]+7.6,r=h2[t+1]-7.6,i={id:`zip-${t}`,fromBase:t===0?`blue-hq`:`dock-crane`,toBase:t===0?`dock-crane`:`red-hq`,ax:n,ay:11.5,az:5.2,bx:r,by:10.9,bz:5.2};u.push(i),d.push({id:`${i.id}-a`,zipId:i.id,end:`a`,x:n-.6,y:_2,z:5.2}),d.push({id:`${i.id}-b`,zipId:i.id,end:`b`,x:r+.6,y:_2,z:5.2});for(let[e,t]of[[n,i.ay],[r,i.by]])m.box(e,_2+(t-_2)/2-.2,5.2,.2,t-_2+.4,.2,2765110),m.box(e,t+.05,5.2,.5,.12,.4,0xe03020);let a=r-n,o=(n+r)/2,s=new W(new Sc(Math.abs(a),.04,.04),py(1842978));s.position.set(o,(i.ay+i.by)/2,5.2),s.rotation.z=Math.atan2(i.by-i.ay,a),e.add(s)}let C=(e,r,i,a)=>{uy(m,t,n,s,`cargo`,e,r,!1,3818832,`${a}-cab`);let o=e-4.4;for(let a=0;a<i;a++){o-=6.1,q(m,t,o,.9,r,12.2,.5,2.4,2040872);for(let e of[-4.5,4.5])m.box(o+e,.4,r,1.6,.8,2.7,1711392);q(m,t,o,2.25,r,12,2.6,2.5,v(e+a*3+r)),n.push({x:o,z:r+2.4}),o-=6.3999999999999995}};C(-7,-3,1,`train-west`),C(31,-3,1,`train-east`);for(let[e,t,n,r]of[[-50,-9,2,12.2],[-50,-6.2,1,12.2],[50,-9,2,12.2],[50,-6.2,1,12.2],[-52,9,1,6.1],[52,9,1,6.1],[-24,10,2,6.1],[24,10,2,6.1]])y(e,t,r,2.5,n,0,e*3+t);let w=(e,r,i)=>{let a=Math.abs(Math.cos(i))>.5;q(m,t,e,.7,r,a?2.7:1.3,1,a?1.3:2.7,0xe0a020),m.box(e,1.75,r,a?1.2:1.1,.12,a?1.1:1.2,2765110);let o=a?e+Math.sign(Math.cos(i))*1.6:e,s=a?r:r+Math.sign(Math.sin(i))*1.6;m.box(o,1.2,s,a?.12:1.1,2.4,a?1.1:.12,2765110),m.box(o,.12,s,a?.8:1,.1,a?1:.8,2765110),n.push({x:e+1.6,z:r})};w(-44,3,0),w(44,3,Math.PI),w(-14,11,Math.PI/2),w(14,11,-Math.PI/2),w(-52,-2,0);let T=[[-61,-41],[-27,-9],[9,27],[41,61]],E=[[29,35],[53,61]],D=7;for(let[e,t]of T)for(let[n,r]of E)for(let i=n+1.3;i<r-.9;i+=2.8){let n=e;for(;n<t-4;){let e=t-n>=18.5||t-n>=12.4?12.2:6.1;D+=1;let r=1+D%3;y(n+e/2,i,e,2.5,r,0,D),n+=e+.4}}uy(m,t,n,s,`cargo`,-36.5,31,!0,6968128,`yard-truck-w`),uy(m,t,n,s,`military`,36.5,31,!0,4871480,`yard-truck-e`),uy(m,t,n,s,`cargo`,-22,39.5,!1,6048312,`yard-truck-n`),uy(m,t,n,s,`cargo`,22,48.5,!1,3497588,`yard-truck-s`);let O=(e,r,i)=>{q(m,t,e,.7,r-.9,2,1.1,2,i),m.box(e,1.4,r-1.1,1.7,.45,1.1,1713198),q(m,t,e,.55,r+1.5,2,.5,2.2,i),m.box(e-.98,.9,r+1.5,.06,.4,2.2,i),m.box(e+.98,.9,r+1.5,.06,.4,2.2,i),n.push({x:e+2,z:r})};O(-31.5,46,0xb23a2c),O(31.5,46,2908058),O(-36.5,20,4160060),O(36.5,20,0xc9a227),w(-34,48,Math.PI/2),w(34,48,-Math.PI/2),w(-12,22,0),w(12,22,Math.PI);for(let[e,n]of[[-58,12],[-16,12],[16,12],[58,12],[-58,-11],[58,-11],[-16,-11],[16,-11],[-48,52],[-14,52],[14,52],[48,52],[-48,33],[48,33]])m.box(e,4.5,n,.3,9,.3,2765110),t.push({minX:e-.25,maxX:e+.25,minZ:n-.25,maxZ:n+.25,minY:0,maxY:9}),ty(m,o,e,9,n,0,n>0?-1:1);for(let[e,n]of[[-40,-40],[40,-30],[-10,-55],[10,-20],[-52,-20]])m.box(e,7,n,.25,6,.25,2765110),t.push({minX:e-.2,maxX:e+.2,minZ:n-.2,maxZ:n+.2,minY:y2,maxY:10}),ty(m,o,e,10,n,0,0);let k=Tv(e,t,n,x,w2,{mortars:!1});q(m,t,0,2,-63,128,4,2,2765110),q(m,t,0,2,63,128,4,2,2765110),q(m,t,-63,2,0,2,4,128,2765110),q(m,t,63,2,0,2,4,128,2765110),m.finish(e);let A=[[`shot`,`shotgun`,-36,-14,_2],[`lmg`,`lmg`,-22,-40,6.6],[`rocket`,`rocket`,-10,-48,6.6],[`sniper`,`sniper`,-36,-31,_2],[`shield`,`shield`,-31.5,5.5,_2],[`med`,`medkit`,-37.2,10.2,v2],[`med2`,`medkit`,-33,-2.5,_2],[`nade`,`grenade`,-36,-22,_2],[`nade2`,`grenade`,-40.5,3.2,_2]],j=[];for(let[e,t,n,r,i]of A)j.push({id:`p-${e}-w`,kind:t,x:n,z:r,...i===void 0?{}:{y:i}}),j.push({id:`p-${e}-e`,kind:t,x:-n,z:r,...i===void 0?{}:{y:i}});let M=[];for(let e=-58;e<=58;e+=6){for(let t=-12;t<=13;t+=5)M.push({x:e,z:t});for(let t=-58;t<=-16;t+=6)M.push({x:e,z:t});for(let t of[18,22,26,38,41,44,47,50])M.push({x:e,z:t})}for(let e of[-34,0,34])for(let t=28;t<=58;t+=5)M.push({x:e,z:t},{x:e-4,z:t},{x:e+4,z:t});for(let e of p)M.push({x:e.approachX,z:e.approachZ},{x:e.approachX-3,z:e.approachZ},{x:e.approachX+3,z:e.approachZ});M.push(...k.waypoints);let ee=M.filter(e=>Math.abs(e.x)<60&&yy(e,t,a,w2));for(let e of[-20,0,20])ee.push({x:e,z:-9},{x:e,z:-11.8},{x:e,z:-15.2},{x:e,z:-18});return{group:e,colliders:t,bases:x,pickups:j,cover:n,waypoints:ee,ladders:r,vehicles:s,smallBuildings:[],fences:[],tanks:[],forts:k.forts,stations:[...k.stations,...c],turrets:k.turrets,doors:i,shells:a,mortars:[],roads:C2,groundHeight:w2,half:m2,id:`docks`,name:`Shipping Docks`,night:w1.night,lamps:o,mortarsEnabled:!1,zips:u,zipStations:d,chuteStations:l,dropPoints:f,water:[],craneRoutes:p}}():e===`bridges`?function(){let e=new yi,t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=new iv,d=w1.night,f=(e,t,n,r)=>u.box((e+t)/2,-.5,(n+r)/2,t-e,1,r-n,6971992);for(let e of[-1,1]){let t=e*18,n=e*66;f(-66,66,Math.min(t,n),Math.max(t,n));let r=e*t2;f(-66,-9,Math.min(r,t),Math.max(r,t)),f(a2,66,Math.min(r,t),Math.max(r,t))}u.box(0,-3.5,0,18,1,36,6054248);let p=new pl({color:d?924718:3828358,emissive:d?1059396:662570,emissiveIntensity:d?.7:.3});for(let t of u2){let n=new W(new el(t.w,t.d),p);n.rotation.x=-Math.PI/2,n.position.set(t.x,-2.4,t.z),e.add(n),u.box(t.x,-4,t.z,t.w,3,t.d,2765112)}for(let e=0;e<28;e++){let t=e*37%120-60;if(d2(t)||Math.abs(t)<a2)continue;let n=e*11%18-9;u.box(t,-2.38,n,2.6,.01,.16,d?8038100:0xbfd8e8,d?4880552:0)}for(let e of[-26,n2]){u.box(e,-.6,0,16,1.2,24,5857386);for(let t of[-7,7])u.box(e,-1.8,t,14,2.6,1.6,4869974);for(let t=-11;t<=11;t+=4)u.box(e,.03,t,.26,.02,2,0xd8c27a)}for(let{x:t,z:n,w:r,d:i}of l2)for(let[a,o]of n===0?[[-37,50],[37,50]]:[[n,i]]){let s=rv(r,n===0?o:i,6515572,`asphalt`);s.position.set(t,.02,a),e.add(s)}let m=(e,n,r,i,a,o,s=8025192)=>{u.box(e,(a+o)/2,n,r,o-a,i,s),t.push({minX:e-r/2,maxX:e+r/2,minZ:n-i/2,maxZ:n+i/2,minY:a,maxY:o})},h=[[-64,-34],[-18,-9],[a2,18],[34,64]];for(let e of[-1,1]){for(let[t,n]of h)m((t+n)/2,e*12.3,n-t,.6,-3.2,s2);m(9.3,e*15,.6,o2,i2,1),m(-9.3,e*15,.6,o2,i2,1)}for(let e of[-26,n2])for(let t of[-1,1])m(e+t*7.7,0,.6,24,-3.2,s2,9077880);for(let e of[-1,1])m(e*9.3,0,.6,24,-3.2,s2,6975608);let g=t.length;for(let e of[-1,1]){for(let n=0;n<10;n++){let r=(n+1)*.3,i=e*(t2+(n+.5)*(o2/10));q(u,t,0,i2+r/2,i,18,r,o2/10,9077880)}u.box(-8.1,.55,e*15,.1,1.1,o2,0xe0c030),u.box(8.1,.55,e*15,.1,1.1,o2,0xe0c030)}o1(t,g);let _=Tv(e,t,n,c2,p2,{mortars:!0}),v=e=>{e(1),e(-1)},y=(e,r,i,a,s,c)=>v(l=>uy(u,t,n,o,e,r*l,i*l,a,s,`${c}-${l===1?`b`:`r`}`));y(`sedan`,31.2,-9.4,!0,8007214,`stall-sedan-e`),y(`van`,-31.2,-10,!0,5595500,`stall-van-w`),y(`taxi`,20.8,-21,!0,0xc9a227,`stall-taxi-e`),y(`cargo`,-21.6,-19,!0,6968128,`stall-cargo-w`),y(`bus`,30.2,-32,!0,3497588,`stall-bus-e`),y(`military`,-30.2,-36,!0,4871480,`stall-mil-w`),y(`sedan`,9,-26,!1,4020864,`mid-sedan`),y(`van`,-9,-41,!1,8026734,`hq-van`);let b=(e,n,r)=>{let i=r?3:.6,a=r?.6:3;q(u,t,e,.45,n,i,.9,a,9077880),u.box(e,.93,n,i,.06,a,0xe0c030)},x=(e,n,r)=>{q(u,t,e,.4,n,r?2.6:.9,.8,r?.9:2.6,0xb7a27a),u.box(e,.84,n,r?2.2:.7,.1,r?.7:2.2,0xa8946c)};v(e=>{for(let t of[-26,n2])b(e*(t-4.8),e*-11.2,!0),b(e*(t+4.8),e*-14.4,!0),x(e*(t+(t<0?-2.4:2.4)),e*-17.6,!0),n.push({x:e*t,z:e*-12.5});x(e*14,e*-45,!0),x(e*-14,e*-45,!0),b(e*4,e*-24,!0),b(e*-40,e*-23,!1),b(e*40,e*-25,!1),fy(u,t,e*11,e*-18.5,e*17,e*-18.5,2.18,`chain`),fy(u,t,e*-11,e*-18.5,e*-17,e*-18.5,2.18,`chain`)});let S=[[`small`,19.6,-9.2,`tank-east-deck`],[`small`,-19.6,-10.4,`tank-west-deck`],[`large`,32.2,-24.6,`tank-east-approach`],[`large`,-32.2,-27.4,`tank-west-approach`],[`small`,12,-16,`tank-canal-bank`],[`small`,-42,-34,`tank-bank-west`],[`small`,42,-40,`tank-bank-east`]];v(e=>{for(let[r,i,a,o]of S){let s=r===`large`?.82:.34,l=r===`large`?1.85:.95,u=i*e,d=a*e;c.push({id:`${o}-${e===1?`b`:`r`}`,size:r,x:u,z:d,radius:s,height:l}),cy(t,u,l/2,d,s*2,l,s*2),n.push({x:u+s+1.1,z:d})}});let C=(e,n,a,o,s,c,l,f)=>{q(u,t,e,s/2,n,a,s,o,f),u.box(e,s+.04,n,a+.3,.1,o+.3,2896696),i.push({id:l,minX:e-a/2,maxX:e+a/2,minZ:n-o/2,maxZ:n+o/2,roofY:s});let p=e+a/2*c;ly(u,r,`ladder-${l}`,p+c*.22,n,c,0,s,p-c*.95,n);for(let t=n-o/2+2;t<n+o/2-1;t+=3.6){let n=d&&Math.round(t+e)%2==0;u.box(e-a/2*c-c*.03,2,t,.08,.8,1.4,n?0xffd890:1779766,n?0xffc060:2373708)}};v(e=>{let t=e===1?`b`:`r`;C(e*-47,e*-38,12,9,4,e===1?1:-1,`warehouse-${t}1`,6050636),C(e*47,e*-38,12,9,4,e===1?-1:1,`warehouse-${t}2`,5594726)}),v(e=>{for(let[r,i]of[[-18,-32],[18,-34],[-36,-16.2],[36,-17]])q(u,t,e*r,.6,e*i,1.4,1.2,1.4,7035454),n.push({x:e*r+1.4,z:e*i})}),v(e=>{for(let n of[-26,n2]){for(let[r,i]of[[-6.8,-9],[6.8,-3.5]]){let o=e*(n+r),s=e*i;u.box(o,3.1,s,.22,6.2,.22,2765110),t.push({minX:o-.12,maxX:o+.12,minZ:s-.12,maxZ:s+.12,minY:0,maxY:6.2}),ty(u,a,o,6,s,-Math.sign(r)*e,0)}for(let r of[-30,-42])ey(u,t,a,e*(n+8.9),e*r,-e,0)}for(let n of[-50,-12,12,50])ey(u,t,a,e*n,e*-21,0,e);for(let n of[-9,9])ey(u,t,a,e*n,e*-52,0,e);for(let t of[-9,-3])u.box(e*8.55,-1.2,e*t,.14,.4,.5,d?0xfff1c8:0x9a9684,d?0xffe49a:0),d&&a.push({x:e*8,y:-.8,z:e*t,color:0xffe2a0,range:14})});let w=new W(new Cc(8,20),py(2373708));w.rotation.x=-Math.PI/2,w.position.set(0,.03,-54);let T=w.clone();T.material=py(4991016),T.position.set(0,.03,54),e.add(w,T),q(u,t,0,2,-63,128,4,2,2765110),q(u,t,0,2,63,128,4,2,2765110),q(u,t,-63,2,0,2,4,128,2765110),q(u,t,63,2,0,2,4,128,2765110),u.finish(e);let E=[],D=(e,t,n,r,i)=>{E.push({id:`${e}-b`,kind:t,x:n,z:r,...i?{y:i}:{}}),E.push({id:`${e}-r`,kind:t,x:-n,z:-r,...i?{y:i}:{}})};D(`p-shot`,`shotgun`,-50.5,-35,4),D(`p-lmg`,`lmg`,50.5,-35,4),D(`p-sniper`,`sniper`,-47,-38,4),D(`p-shield`,`shield`,47,-38,4),D(`p-rocket`,`rocket`,-50.5,-41,4),D(`p-med`,`medkit`,50.5,-41,4),D(`p-med2`,`medkit`,44.5,-35,4),D(`p-nade`,`grenade`,-44.5,-35,4),D(`p-nade2`,`grenade`,44.5,-41,4);let O=[];for(let e=-56;e<=56;e+=6)for(let t=-58;t<=-14;t+=6)O.push({x:e,z:t},{x:-e,z:-t});for(let e of[-26,n2])for(let t=-13;t<=13;t+=2.6)for(let n of[-5.8,-2.6,0,2.6,5.8])O.push({x:e+n,z:t});for(let e=-11;e<=11;e+=3.2)for(let t of[-6,-3,0,3,6])O.push({x:t,z:e});for(let e of[-1,1])for(let t of[-26,-14,14,26,0])O.push({x:t,z:e*21},{x:t,z:e*16});O.push(..._.waypoints);let k=O.filter(e=>Math.abs(e.x)<60&&!(Math.abs(e.z)<12.5&&!d2(e.x)&&Math.abs(e.x)>8)&&!f2(e.x,e.z)&&yy(e,t,i,p2)),A=[];for(let e of[-1,1])for(let t of[-3,0,3])for(let n of[12.8,14.6,16.4,18.6])A.push({x:t,z:e*n});let j=[...k,...A];return{group:e,colliders:t,bases:c2.map(e=>({...e})),pickups:E,cover:n,waypoints:j,ladders:r,vehicles:o,smallBuildings:l,fences:s,tanks:c,forts:_.forts,stations:_.stations,turrets:_.turrets,doors:[],shells:i,mortars:_.mortars,roads:l2,groundHeight:p2,half:e2,id:`bridges`,name:`Twin Bridges`,night:d,lamps:a,mortarsEnabled:!0,zips:[],zipStations:[],chuteStations:[],dropPoints:[],water:u2,craneRoutes:[]}}():e===`railyard`?function(){let e=new yi,t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=new iv,f=w1.night,p=[],m=rv(132,132,0xa09a8c,`dirt`);e.add(m);for(let{x:t,z:n,w:r,d:i}of x4){let a=rv(r,i,6515572,`asphalt`);a.position.set(t,.02,n),e.add(a)}for(let e of p4){d.box(0,.04,e,124,.08,4.2,5920076);for(let t of[-.72,.72])d.box(0,.2,e+t,124,.14,.12,9279134);for(let t=-60;t<=60;t+=2)d.box(t,.12,e,.4,.08,2.2,4864554)}let h=e=>{e(1),e(-1)},g=(e,n,r,i,a,o,s)=>{n-e<.04||i-r<.04||o-a<.04||(d.box((e+n)/2,(r+i)/2,(a+o)/2,n-e,i-r,o-a,s),t.push({minX:e,maxX:n,minZ:a,maxZ:o,minY:r,maxY:i}))},_=Tv(e,t,n,b4,S4,{mortars:!0}),v=[6965818,4872776,6047288,4477020,7232046];for(let e of p4){let i=Math.abs(e)===16,a=e<0?1:-1;C4(e).forEach((o,s)=>{let c=i?s%2?3891072:4876938:v[(s+(e>0?2:0))%v.length];d.forceTex=`steel`,d.box(o,1.75,e,m4,2.9,h4,c),d.forceTex=null,cy(t,o,g4/2,e,m4,g4,h4),d.box(o,3.34,e,12.1,.12,3.1,2896696);for(let t of[-4,4])d.box(o+t,.45,e,2.4,.5,2.5,2304044);if(i)for(let t=-4.8;t<=4.8;t+=2.4){let n=f&&(s+Math.round(t))%2==0;for(let r of[-1,1])d.box(o+t,2.1,e+r*1.53,1.4,.8,.06,n?0xffd890:1779766,n?0xffc060:2373708)}else for(let t=-5;t<=5;t+=2)d.box(o+t,1.75,e+a*1.52,.12,2.6,.04,2896696);if(n.push({x:o,z:e+a*2.4}),s%2==0){let t=e+h4/2*a;ly(d,r,`ladder-car-${e}-${s}`,o+3,t+a*.22,0,a,g4,o+3,t-a*.95)}})}let y=(n,r,a)=>{let o=n-6.5,s=n+6.5,c=8022616,l=e=>({u0:e-.85,u1:e+.85,y0:0,y1:2.42}),u=(e,t,n,r)=>({u0:e-t/2,u1:e+t/2,y0:n,y1:r});for(let r of[-1,1])d0(d,t,`z`,r>0?4.16:-4.5,r>0?4.5:-4.16,o,s,0,3.1999999999999997,[l(n),u(n-4,1.6,1,2.3),u(n+4,1.6,1,2.3)],c,0),d0(d,t,`z`,r>0?4.16:-4.5,r>0?4.5:-4.16,o,s,v4,6.8,[u(n-2.6,3.2,1.1,2.6),u(n+2.6,3.2,1.1,2.6)].map(e=>({...e,y0:e.y0+v4,y1:e.y1+v4})),c,0),i.push(p0(e,t,a,`${a}-door-${r}`,n,r*(4.5-y4/2),0,r)),p.push({x:n,z:r*6.3},{x:n,z:r*3.1});for(let f of[-1,1]){let m=f===r,h=f>0?s-y4:o;d0(d,t,`x`,h,h+y4,-4.5,4.5,0,3.1999999999999997,m?[l(0)]:[u(-2,1.4,1,2.3),u(2,1.4,1,2.3)],c,0),d0(d,t,`x`,h,h+y4,-4.5,4.5,v4,6.8,[u(-2,1.4,4.6,5.9),u(2,1.4,4.6,5.9)],c,0),m&&(i.push(p0(e,t,a,`${a}-door-inner`,h+y4/2,0,f,0)),p.push({x:n+f*8.3,z:0},{x:n+f*5.1,z:0}))}d.box(n,.02,0,12.6,.04,8.6,9273716);let f=v4/9,m=n-5.9,h=t.length;for(let e=0;e<9;e++)g(m+e*.4,m+(e+1)*.4,0,(e+1)*f,-4.16,-2.96,7166534);o1(t,h);let _=-4.16+1.26;g(o+y4,s-y4,3.1999999999999997,v4,_,4.16,8221288),g(m+3.6+.04,s-y4,3.1999999999999997,v4,-4.16,_,8221288),g(o+y4,m-.04,3.1999999999999997,v4,-4.16,_,8221288),g(o,s,6.8,7,-4.5,4.5,2896696),d.box(n,7.06,0,13.2,.12,9.2,3818056);for(let e of[3.1199999999999997,6.72])d.box(n,e,0,8,.06,.3,0xffe2a8,0xffc978);for(let e of[-1,1])d.box(n,3.2,e*5.9,13,.14,2.6,4867392);for(let e of[-1,1])for(let t of[-5.5,5.5])g(n+t-.12,n+t+.12,0,3.2,e*7-.12,e*7+.12,2765110);p.push({x:n-2,z:0},{x:n+2,z:0},{x:n+3.5,z:1.4},{x:n-1,z:2})};y(-17,1,`station-west`),y(17,-1,`station-east`);let b=(e,t,n,i)=>{g(e-.8,e+.8,0,_4,t-.8,t+.8,6975608),g(e-2,e+2,6.7,_4,t-2,t+2,4870232);for(let[r,i,a,o]of[[0,-1.85,4,.3],[0,1.85,4,.3],[-1.85,0,.3,3.4],[1.85,0,.3,3.4]])(n===0||Math.sign(r)!==n)&&g(e+r-a/2,e+r+a/2,_4,8,t+i-o/2,t+i+o/2,9077880);d.box(e,7.55,t,.5,.6,.5,f?0xff5030:9058858,f?0xff3010:0);let a=e+n*2;ly(d,r,`ladder-${i}`,a+n*.22,t,n,0,_4,a-n*.95,t),p.push({x:a+n*1.8,z:t})};b(30,-22,-1,`signal-b1`),b(-36,-34,1,`signal-b2`),b(-30,22,1,`signal-r1`),b(36,34,-1,`signal-r2`);let x=(e,r,i,a,o,c)=>h(l=>uy(d,t,n,s,e,r*l,i*l,a,o,`${c}-${l===1?`b`:`r`}`));x(`cargo`,51,-34,!0,6968128,`yard-cargo`),x(`military`,-51,-22,!0,4871480,`yard-mil`),x(`van`,41.5,-46,!0,5595500,`yard-van`),x(`sedan`,-41.5,-12,!0,8007214,`yard-sedan`),x(`taxi`,13,-9,!1,0xc9a227,`depot-taxi`),x(`bus`,-12,-45,!1,3497588,`hq-bus`),h(e=>{let r=(r,i,a)=>{q(d,t,e*r,.55,e*i,1.2,1.1,2,0xe0a020),d.box(e*r,1.5,e*i,1,.1,1.2,2765110),q(d,t,e*r,1,e*(i+a*1.2),.2,2,.2,2765110),n.push({x:e*r+1.6,z:e*i})};r(49,-20,1),r(-49,-37,-1),r(10,-23,1);for(let[r,i,a]of[[56,-14,1.4],[56,-16,2.8],[-56,-28,1.4],[-12,-30,1.4],[20,-34,1.4],[-24,-44,1.4]])q(d,t,e*r,a/2,e*i,1.5,a,1.5,7035454),n.push({x:e*r,z:e*i+e*1.6});for(let[n,r]of[[14,-47],[-14,-47],[46,-12],[-46,-12]])q(d,t,e*n,.4,e*r,2.6,.8,.9,0xb7a27a)});let S=[[`small`,-20,-22,`tank-lane-w`],[`small`,20,-34,`tank-lane-e`],[`large`,52,-22,`tank-yard-e`],[`large`,-54,-34,`tank-yard-w`],[`small`,-8,-10,`tank-depot`],[`large`,24,-46,`tank-hq`]];h(e=>{for(let[r,i,a,o]of S){let s=r===`large`?.82:.34,c=r===`large`?1.85:.95;l.push({id:`${o}-${e===1?`b`:`r`}`,size:r,x:i*e,z:a*e,radius:s,height:c}),cy(t,i*e,c/2,a*e,s*2,c,s*2),n.push({x:i*e+s+1.1,z:a*e})}}),h(e=>{for(let[t,n,r]of[[-54,-22,1],[54,-10,-1]]){let i=t*e,a=n*e;g(i-.3,i+.3,0,14,a-.3,a+.3,2765110),ty(d,o,i,13.6,a-.9,r*e,0),ty(d,o,i,12.6,a+.9,r*e,0)}for(let n of[-44,-14,14,44])ey(d,t,o,n*e,-22*e,0,e,4.2);for(let n of[-22,22])ey(d,t,o,n*e,-34*e,0,e,4.2);for(let n of[-10,10])ey(d,t,o,n*e,-50*e,0,e)});let C=new W(new Cc(8,20),py(2373708));C.rotation.x=-Math.PI/2,C.position.set(0,.03,-54);let w=C.clone();w.material=py(4991016),w.position.set(0,.03,54),e.add(C,w),q(d,t,0,2,-63,128,4,2,2765110),q(d,t,0,2,63,128,4,2,2765110),q(d,t,-63,2,0,2,4,128,2765110),q(d,t,63,2,0,2,4,128,2765110),d.finish(e);let T=[],E=(e,t,n,r,i)=>{T.push({id:`${e}-b`,kind:t,x:n,z:r,...i?{y:i}:{}}),T.push({id:`${e}-r`,kind:t,x:-n,z:-r,...i?{y:i}:{}})};E(`p-shot`,`shotgun`,-15,-2.5),E(`p-lmg`,`lmg`,-14,-2.5,3.4),E(`p-sniper`,`sniper`,30,-22,_4),E(`p-shield`,`shield`,32,-40,g4),E(`p-rocket`,`rocket`,0,-40,g4),E(`p-med`,`medkit`,-18,2.5),E(`p-med2`,`medkit`,-32,-16,g4),E(`p-nade`,`grenade`,0,-16,g4),E(`p-nade2`,`grenade`,-36,-34,_4);let D=[];for(let e=-58;e<=58;e+=6)for(let t=-58;t<=58;t+=6)D.push({x:e,z:t});for(let e of p4){let t=C4(e),n=t.slice(0,-1).map(e=>e+m4/2+2);for(let t of n)for(let n of[-3,-1.5,0,1.5,3])D.push({x:t,z:e+n});for(let n of t)D.push({x:n+3,z:e>0?e-2.6:e+2.6})}for(let e of[-58,-52,52,58])for(let t=-56;t<=56;t+=8)D.push({x:t,z:e});D.push(...p,..._.waypoints);let O=D.filter(e=>Math.abs(e.x)<60&&Math.abs(e.z)<60&&yy(e,t,a,S4));return{group:e,colliders:t,bases:b4.map(e=>({...e})),pickups:T,cover:n,waypoints:O,ladders:r,vehicles:s,smallBuildings:u,fences:c,tanks:l,forts:_.forts,stations:_.stations,turrets:_.turrets,doors:i,shells:a,mortars:_.mortars,roads:x4,groundHeight:S4,half:f4,id:`railyard`,name:`Rail Depot`,night:f,lamps:o,mortarsEnabled:!0,zips:[],zipStations:[],chuteStations:[],dropPoints:[],water:[],craneRoutes:[]}}():function(){let e=new yi,t=[],n=[],r=[],i=[],a=[],o=new iv,s=rv(132,132,0xa3ab92,`grass`);e.add(s);for(let{x:t,z:n,w:r,d:i}of gy){let a=rv(r,i,6515572,`asphalt`);a.position.set(t,.02,n),e.add(a)}let c=e=>hy.some(t=>Math.abs(e-t)<9);for(let e of hy)for(let t=-56;t<=56;t+=6)c(t)||(o.box(e,.03,t,.28,.02,2.4,0xd8c27a),o.box(t,.03,e,2.4,.02,.28,0xd8c27a));let l=[[-16,-16,10,10,9,5134690],[16,-16,10,10,9,6116942],[-16,16,10,10,13,5918792],[16,16,10,10,14,5003620],[-16,-47.5,10,9,8,7168600],[16,-47.5,10,9,7,7037270],[-16,47.5,10,9,9,6445134],[16,47.5,10,9,10,5791848],[-51,-16,12,10,12,6050636],[51,-16,12,10,8,5594726],[-51,16,12,10,11,5200224],[51,16,12,10,10,6576204],[-46,-48,7,9,9,6050634],[-56.5,-48,7,9,8,7628892],[46,-48,7,9,8,7364434],[56.5,-48,7,9,11,6116942],[-46,48,7,9,10,6971478],[-56.5,48,7,9,9,8022616],[46,48,7,9,8,7234134],[56.5,48,7,9,12,6641740],[-16,-57.5,6,5,4,6970704],[16,-57.5,6,5,4,6182476],[-16,57.5,6,5,4,6970704],[16,57.5,6,5,4,6182476]],u=(e,t,n,i,a,s,c,l)=>{let u=s-.15;o.box(t-a*.28,u/2,n-i*.28,.07,u,.07,9279134),o.box(t+a*.28,u/2,n+i*.28,.07,u,.07,9279134);for(let e=.35;e<s-.15;e+=.38)o.box(t,e,n,Math.abs(i)>.5?.05:.62,.05,Math.abs(a)>.5?.05:.62,0xc5ced6);r.push({id:e,x:t,z:n,nx:i,nz:a,bottom:0,top:s,roofX:c,roofZ:l})};for(let[n,r,s,c,d,f]of l){let l=r>=0?1:-1;if(d>4){let p=h0(e,o,t,n,r,s,c,d,f);i.push(...p.doors),a.push(p.shell);let m=Math.abs(r)>Math.abs(n)?n+s/2-.85:n;u(`ladder-${n}-${r}`,m,r+l*(c/2+.22),0,l,d,m,r+l*(c/2-.75))}else q(o,t,n,d/2,r,s,d,c,f),my(o,n,r,s,d,c,0),o.box(n,d-.02,r,s+.3,.18,c+.3,2896696),d>=4&&u(`ladder-${n}-${r}`,n,r+l*(c/2+.22),0,l,d,n,r+l*(c/2-.7))}q(o,t,-13,1.6,-4.2,5,3.2,1.1,9075304),q(o,t,13,1.4,4.2,5,2.8,1.1,8220770),q(o,t,-4.4,.7,28,2.2,1.4,1.6,6051406),q(o,t,4.4,.55,-28,1.6,1.1,1.4,5130564),q(o,t,10,1.5,-28.6,3.4,3,2.2,8024164),q(o,t,-10,.45,28.6,1.5,.9,1.4,7628890);for(let[e,r,i,a]of[[-5,-20,4.2,1.1],[5,20,4.2,1.1],[-21,-1.5,1.1,3.4],[21,1.5,1.1,3.2],[-4,-27,3.6,1.1],[4,27,3.6,1.1],[-9.4,-38.6,3.2,1.1],[9.4,38.6,3.2,1.1]])q(o,t,e,.55,r,i,1.1,a,0xb7a27a),n.push({x:e+(i>a?0:1.4),z:r+(a>i?0:1.4)});for(let[e,r]of[[-4.5,9.2],[4.5,-9.2],[-24,4.5],[24,-4.5],[-36.5,-10],[36.5,10],[4.5,-37],[-4.5,37],[-20,-35.5],[20,35.5]])q(o,t,e,.6,r,1.4,1.2,1.4,7035454),n.push({x:e+1.3,z:r});let d=function(e,t,n,r){let i=new iv,a=[],o=[],s=[],c=[],l=[];for(let e of[-32,0,32])for(let t of[-1,1]){let n=e+t*8.75;i.box(n,.045,0,1.5,.05,118,8024936),i.box(0,.046,n,118,.05,1.5,8024936)}for(let[e,r,o,s,c,l]of[[`sedan`,-5.2,-43.5,!0,3818832,`sedan-west-hq`],[`sedan`,5.2,43.5,!0,5910576,`sedan-east-hq`],[`sedan`,-5.2,-16,!0,4017210,`sedan-west-south`],[`taxi`,-5.2,14,!0,0xc9a227,`taxi-west-mid`],[`bus`,5.2,14,!0,3105408,`bus-east-north`],[`sedan`,5.2,-16,!0,4866104,`sedan-east-south`],[`van`,-26.8,-16,!0,7172992,`van-west-street`],[`military`,-37.2,16,!0,4871480,`military-west-street`],[`sedan`,-26.8,48,!0,3945516,`sedan-west-street-n`],[`cargo`,37.2,16,!0,6968128,`cargo-east-street`],[`bus`,26.8,-16,!0,3497588,`bus-east-street`],[`taxi`,37.2,-48,!0,0xc9a227,`taxi-east-street`],[`sedan`,16,-26.8,!1,3095092,`sedan-south-cross`],[`van`,-14.8,35.55,!1,5134690,`van-north-cross`],[`cargo`,48,26.8,!1,6048312,`cargo-north-cross`],[`sedan`,-16,5.2,!1,3818832,`sedan-west-avenue`],[`taxi`,16,-5.2,!1,0xd4ae2e,`taxi-east-avenue`],[`military`,-48,-37.2,!1,4476984,`military-south-cross`],[`van`,48,5.2,!1,6383728,`van-lot-east`]])uy(i,t,n,a,e,r,o,s,c,l);let u=[[`shelter-west`,`shelter`,-57,-57.5,3.6,1.55,2.45,5135460],[`shop-sw`,`shop`,-51,-57.5,5.2,4.4,ry,8020556],[`kiosk-west`,`kiosk`,-45,-57.5,2.2,2,2.3,8218692],[`guard-se`,`guard`,45,-57.5,3.6,3.4,ry,6186840],[`garage-west`,`garage`,51.5,-57.5,4.3,3.5,2.8,5919560],[`kiosk-east`,`kiosk`,57,-57.5,2.3,2.1,2.35,9072712],[`garage-nw`,`garage`,-45,57.5,5.4,4.6,ry,6051404],[`utility-ne`,`utility`,-52.5,57.5,4.4,4,ry,6643800],[`shed-east`,`shed`,-57.8,57.5,3.1,2.7,2.6,6970700],[`shelter-east`,`shelter`,48,57.5,3.6,1.55,2.45,5135460]];for(let[e,a,s,c,l,d,f,p]of u)dy(i,t,r,n,o,e,a,s,c,l,d,f,p);fy(i,t,-20,-6.9,-12,-6.9,1.18,`concrete`),fy(i,t,12,6.9,15,6.9,2.18,`chain`),fy(i,t,17,6.9,20,6.9,2.18,`chain`),fy(i,t,-39.2,8.8,-39.2,11.5,1.08,`low`),fy(i,t,-39.2,20.5,-39.2,23,1.08,`low`),fy(i,t,39.2,-11.5,39.2,-8.8,1.08,`low`),fy(i,t,39.2,-23,39.2,-20.5,1.08,`low`),l.push({x:16,z:6.9},{x:-39.2,z:16},{x:39.2,z:-16}),s.push({id:`low-outpost`,kind:`low`,x:-39.2,z:10.15,height:1.08,jumpable:!0,approachX:-37.8,approachZ:10.15,faceYaw:-Math.PI/2,crossX:-40.6,crossZ:10.15}),s.push({id:`chain-depot`,kind:`chain`,x:13.5,z:6.9,height:2.18,jumpable:!1,approachX:13.5,approachZ:5.4,faceYaw:0,crossX:13.5,crossZ:8.4}),s.push({id:`concrete-west`,kind:`concrete`,x:-16,z:-6.9,height:1.18,jumpable:!0,approachX:-16,approachZ:-5.4,faceYaw:Math.PI,crossX:-16,crossZ:-8.4});for(let[e,r,i,a]of[[`small`,12.5,22.3,`tank-shop-sw`],[`small`,-19.5,22.3,`tank-guard-se`],[`small`,19.5,-22.3,`tank-garage-nw`],[`small`,-12.5,-22.3,`tank-utility-ne`],[`small`,12.5,53.6,`tank-kiosk-east`],[`small`,-19.5,-53.6,`tank-kiosk-west`],[`small`,46.5,22.4,`tank-alley-west`],[`small`,-46.5,-22.4,`tank-fence-east`],[`small`,55.5,9.6,`tank-garage-west`],[`small`,-55.5,-9.6,`tank-depot-south`],[`small`,50.5,41.8,`tank-shelter-west`],[`small`,-50.5,-41.8,`tank-shelter-east`],[`large`,-44.5,4.5,`tank-west-yard`],[`large`,44.5,-4.5,`tank-east-yard`],[`large`,-12.4,29.2,`tank-north-lane`],[`large`,12.4,-33.5,`tank-south-lane`],[`large`,-50,-28,`tank-nw-block`],[`large`,50,35,`tank-ne-block`]]){let o=e===`large`?.82:.34,s=e===`large`?1.85:.95;c.push({id:a,size:e,x:r,z:i,radius:o,height:s}),cy(t,r,s/2,i,o*2,s,o*2),n.push({x:r+o+1.1,z:i})}return i.finish(e),{vehicles:a,buildings:o,fences:s,tanks:c,gaps:l}}(e,t,n,r),f=[],p=[];for(let e of hy)for(let t of[-1,1]){for(let n of[-48,-16,16,48])p.push([e+t*9.3,n,-t,0]);for(let n of[-48,-22,22,48])p.push([n,e+t*9.3,0,-t]);for(let n of hy)for(let r of[-1,1])p.push([e+t*9.3,n+r*9.3,-t,0])}let m=new Set;for(let[e,n,a,s]of p){let c=`${e},${n}`;if(m.has(c)||Math.abs(e)>59||Math.abs(n)>59)continue;m.add(c);let l=i.some(t=>Math.hypot(t.x-e,t.z-n)<2.8),u=r.some(t=>Math.hypot(t.x-e,t.z-n)<2.4),d=t.some(t=>e>t.minX-.9&&e<t.maxX+.9&&n>t.minZ-.9&&n<t.maxZ+.9&&t.maxY>.5);l||u||d||ey(o,t,f,e,n,a,s)}for(let[e,t]of[[-22.6,-16],[22.6,-16],[-22.6,16],[22.6,16]])o.box(e,.05,t,3.2,.05,3.4,9275516);for(let e of[-16,16])for(let n of[-1,1]){let r=n*9.9;fy(o,t,e-4.6,r,e-1.6,r,1.08,`low`),fy(o,t,e+1.6,r,e+4.6,r,1.08,`low`)}q(o,t,0,2,-63,128,4,2,2765110),q(o,t,0,2,63,128,4,2,2765110),q(o,t,-63,2,0,2,4,128,2765110),q(o,t,63,2,0,2,4,128,2765110);let h=new W(new Cc(8,20),py(2373708));h.rotation.x=-Math.PI/2,h.position.set(0,.03,-54);let g=h.clone();g.material=py(4991016),g.position.set(0,.03,54),e.add(h,g);let _=new W(new wc(.7,1.1,16,8),py(9147548));_.position.set(-42,8,9.6);let v=new W(new nl(1.3,8,6),py(0xc5ced6));v.position.set(-42,16.2,9.6),e.add(_,v),t.push({minX:-43.2,maxX:-40.8,minZ:8.4,maxZ:10.8,minY:0,maxY:16});let y=Tv(e,t,n,_y,vy,{mortars:!0});o.finish(e);let b=_y.map(e=>({...e})),x=[{id:`p-shot`,kind:`shotgun`,x:-16,z:-16},{id:`p-lmg`,kind:`lmg`,x:16,z:16},{id:`p-rocket`,kind:`rocket`,x:51,z:-16,y:3.4},{id:`p-rocket-red`,kind:`rocket`,x:-51,z:16,y:3.4},{id:`p-shield-a`,kind:`shield`,x:-16,z:-47.5,y:3.4},{id:`p-shield-b`,kind:`shield`,x:16,z:47.5,y:3.4},{id:`p-med-a`,kind:`medkit`,x:16,z:-16},{id:`p-med-b`,kind:`medkit`,x:-16,z:16},{id:`p-med-c`,kind:`medkit`,x:-16,z:47.5},{id:`p-med-d`,kind:`medkit`,x:16,z:-47.5},{id:`p-nade-a`,kind:`grenade`,x:-51,z:-16},{id:`p-nade-b`,kind:`grenade`,x:51,z:16},{id:`p-nade-c`,kind:`grenade`,x:-51,z:-16,y:3.4},{id:`p-nade-d`,kind:`grenade`,x:51,z:16,y:3.4},{id:`p-roof-shield`,kind:`shield`,x:-16,z:-57.5,y:4},{id:`p-roof-sniper`,kind:`sniper`,x:16,z:-57.5,y:4},{id:`p-roof-shield-red`,kind:`shield`,x:16,z:57.5,y:4},{id:`p-roof-sniper-red`,kind:`sniper`,x:-16,z:57.5,y:4}],S=[];for(let e of hy)for(let t=-56;t<=56;t+=8)for(let n of[-5,0,5])S.push({x:e+n,z:t}),S.push({x:t,z:e+n});let C=[...d.gaps];for(let e=-56;e<=56;e+=8)for(let t=-56;t<=56;t+=8)C.push({x:e,z:t});for(let e of i)C.push({x:e.x+e.nx*1.8,z:e.z+e.nz*1.8});for(let e of r)C.push({x:e.x+e.nx*1.6,z:e.z+e.nz*1.6});return{group:e,colliders:t,bases:b,pickups:x,cover:n,waypoints:[...S,...C,...y.waypoints].filter(e=>yy(e,t,a)),ladders:r,vehicles:d.vehicles,smallBuildings:d.buildings,fences:d.fences,tanks:d.tanks,forts:y.forts,stations:y.stations,turrets:y.turrets,doors:i,shells:a,mortars:y.mortars,roads:gy,groundHeight:vy,half:62,id:`residential`,name:`Residential Block`,night:w1.night,lamps:f,mortarsEnabled:!0,zips:[],zipStations:[],chuteStations:[],dropPoints:[],water:[],craneRoutes:[]}}();return function(e){let t=new iv;(function(e,t){let n=2830388;for(let r of e.doors){let e=Math.abs(r.nx)>.5,i=1.58,a=r.x+r.nx*.06,o=r.z+r.nz*.06;e?(t.box(a,1.25,r.z-i/2-.08,.18,2.5,.16,n),t.box(a,1.25,r.z+i/2+.08,.18,2.5,.16,n),t.box(a,2.55,r.z,.18,.16,1.9000000000000001,n),t.box(a+r.nx*.12,.05,r.z,.5,.1,1.78,9078397)):(t.box(r.x-i/2-.08,1.25,o,.16,2.5,.18,n),t.box(r.x+i/2+.08,1.25,o,.16,2.5,.18,n),t.box(r.x,2.55,o,1.9000000000000001,.16,.18,n),t.box(r.x,.05,o+r.nz*.12,1.78,.1,.5,9078397))}for(let n of e.shells){let r=n.maxX-n.minX,i=n.maxZ-n.minZ,a=(n.minX+n.maxX)/2,o=(n.minZ+n.maxZ)/2;if(e.groundHeight(a,o)!==0)continue;t.box(a,.45,o,r+.24,.9,i+.24,6052438),t.box(a,n.roofY+.14,o,r+.3,.28,i+.3,3488061);let s=by(xy(n.id)),c=a+(s()<.5?-1:1)*(r/2-1.3),l=o+(s()<.5?-1:1)*(i/2-1.3);t.box(c,n.roofY+.7,l,1.5,.9,1.1,7370364),t.box(c,n.roofY+1.22,l,.9,.14,.7,4869972),t.box(a-(c-a)*.6,n.roofY+.55,o-(l-o)*.6,.5,.6,.5,5922918);let u=(t,r,i,a,o)=>e.colliders.push({minX:t-i/2,maxX:t+i/2,minZ:r-a/2,maxZ:r+a/2,minY:n.roofY,maxY:n.roofY+o});u(c,l,1.5,1.1,1.29),u(a-(c-a)*.6,o-(l-o)*.6,.5,.5,.85)}})(e,t),function(e,t){let n=e.half,r=by(xy(e.id)^0x9e3779b9),i=[],a=(e,t)=>{for(let n of e)i.push({x:n.x,z:n.z,r:t})};a(e.bases,12.5),a(e.doors,3.2),a(e.ladders,3.2),a(e.pickups,3),a(e.stations,3.5),a(e.turrets,4),a(e.vehicles,5),a(e.tanks,3.2),a(e.fences,2.6),a(e.smallBuildings,5),a(e.mortars,5),a(e.zipStations,4),a(e.chuteStations,4),a(e.dropPoints,4),a(e.forts,11);for(let t of e.craneRoutes)i.push({x:t.approachX,z:t.approachZ,r:5});for(let t of e.craneRoutes)for(let e of t.path)i.push({x:e.x,z:e.z,r:3});let o=e.waypoints,s=[],c=[`barrels`,`crates`,`sandbags`,`rubble`,`burnt`,`fence`,`lamp`,`rubble`,`barrels`,`crates`],l=0,u=0;for(;u<Cy&&l<2500;){l++;let a=(r()*2-1)*(n-5),d=(r()*2-1)*(n-5),f=c[Math.floor(r()*c.length)];wy(e,i,o,s,a,d,f===`burnt`?3:f===`fence`?2.2:1.4)&&(s.push({x:a,z:d}),u++,Ey(e,t,f,a,d,r))}}(e,t),t.finish(e.group)}(n),n}(this.mapId,this.night),c1(this.city.colliders),this.scene.add(this.city.group),this.aiTravel=new i3(this.scene),this.sky=this.makeSky(),this.scene.add(this.sky),this.scene.add(new uu(a.hemiSky,a.hemiGround,a.hemiIntensity));let o=new ed(a.sun,a.sunIntensity);if(o.position.set(30,50,-20),this.scene.add(o,o.target),this.sun=o,this.qp.shadows){o.castShadow=!0,o.shadow.mapSize.set(this.qp.shadows,this.qp.shadows);let e=o.shadow.camera;e.left=e.bottom=-34,e.right=e.top=_b,e.near=5,e.far=140,o.shadow.bias=-5e-4,o.shadow.normalBias=.05,this.city.group.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)})}if(this.scene.add(this.fx.group),this.night&&(this.lampRig=new ny(this.scene,this.city.lamps),this.flashLight=new wu(0xffd9a0,0,26,1.5),this.scene.add(this.flashLight)),this.camera.add(this.viewmodel),this.scene.add(this.camera),this.viewmodel.visible=!1,this.qp.bloom){let e=new B(window.innerWidth,window.innerHeight);this.composer=new C_(this.renderer),this.composer.addPass(new E_(this.scene,this.camera)),this.composer.addPass(new t1(e.clone().multiplyScalar(.5),this.night?.55:.28,.5,this.night?.8:.92)),this.composer.addPass(new T_)}this.resize()}getSave(){return this.save}start(){this.resetMatch(),this.running=!0,this.paused=!1,this.ended=!1,this.bind(),this.last=performance.now(),cancelAnimationFrame(this.raf);let e=t=>{this.raf=requestAnimationFrame(e);let n=Math.min(.2,(t-this.last)/1e3);if(this.last=t,this.running&&!this.paused&&!this.ended){let e=this.spectator()?this.simSpeed:1;for(;n>0&&!this.ended;){let t=Math.min(.05,n);for(let n=0;n<e&&!this.ended;n++)this.update(t);n-=t}}this.render(),this.syncHud()};this.raf=requestAnimationFrame(e),this.resize(),this.announce(this.ai3v3?`3v3 simulation: three Blue commanders vs three Red commanders. No bots, no revives.`:this.aiMatch?`AI match: Blue commander vs Red commander. Bots hold bases until a commander captures.`:this.aiDuel?`AI duel: Blue commander vs Red commander. No soldier bots.`:`Claim a field base to lock your headquarters. Enemy HQ opens when Red holds nothing else.`)}stop(){this.running=!1,cancelAnimationFrame(this.raf),document.pointerLockElement&&document.exitPointerLock()}setPaused(e){this.paused=e,e&&document.pointerLockElement&&document.exitPointerLock()}getAutoFire(){return this.autoFirePref??this.touchMode}setAutoFire(e){this.autoFirePref=e;try{localStorage.setItem(c8,e?`1`:`0`)}catch{}this.refreshAutoButton()}toggleAutoFire(){return this.setAutoFire(!this.getAutoFire()),this.getAutoFire()}refreshAutoButton(){let e=this.getAutoFire(),t=X(`btn-auto`);t.classList.toggle(`on`,e),t.textContent=e?`AUTO`:`auto`;let n=document.getElementById(`btn-pause-auto`);n&&(n.textContent=`Auto-Fire: ${e?`ON`:`OFF`}`)}autoFireTarget(){if(!this.getAutoFire()||this.paused||!this.player.alive||this.spectator()||this.mortarOverlay.visible)return!1;let e;if(this.mannedTurret){if(this.mannedTurret.disabled>0)return!1;e=s8}else{if(this.player.reload>0)return!1;let t=this.currentWeapon();if(t.mag<=0||t.id===`sniper`&&this.ads)return!1;e=hr[t.id].range}let t=this.camera.position,n=new V;this.camera.getWorldDirection(n);for(let r of this.living()){if(!r.alive||r.faction===this.player.faction)continue;let i=r.y+(r.crouch?.72:1.12),a=r.x-t.x,o=i-t.y,s=r.z-t.z,c=Math.hypot(a,o,s);if(c<1||c>e)continue;let l=(a*n.x+o*n.y+s*n.z)/c;if(l<=0||Math.acos(Math.min(1,l))>Math.atan(.42/c)+.012)continue;let u=r.y+(r.crouch?.96:1.48);if(!b1(t.x,t.y,t.z,r.x,i,r.z,this.city.colliders)||!b1(t.x,t.y,t.z,r.x,u,r.z,this.city.colliders))return!0}return!1}setMuted(e){this.save.muted=e,this.audio.setMuted(e),mb(this.save)}setFirstPerson(e){this.firstPerson=e,X(`btn-view`).textContent=e?`1ST`:`3RD`}toggleView(){this.mannedTurret||this.setFirstPerson(!this.firstPerson)}debug(){return{running:this.running,firstPerson:this.firstPerson,player:{x:this.player.x,y:this.player.y,z:this.player.z,hp:this.player.hp,alive:this.player.alive,shield:this.player.shield,vy:this.vy,grounded:this.grounded,sprinting:this.sprinting,onLadder:!!this.ladder,mantling:!!this.mantle},camera:{x:this.camera.position.x,y:this.camera.position.y,z:this.camera.position.z,firstPerson:this.firstPerson||!!this.killCam},killCam:this.killCam?{name:this.killCam.name,weapon:this.killCam.weapon,complete:this.killCam.complete,killerId:this.killCam.killerId,x:this.killCam.x,y:this.killCam.y,z:this.killCam.z}:null,oneStoryHeight:4,jumpHeight:n8,mantleMax:i8,jumpPeak:this.jumpPeak,ladders:this.city.ladders.map(e=>({id:e.id,x:e.x,z:e.z,top:e.top,roofX:e.roofX,roofZ:e.roofZ})),vehicles:this.city.vehicles,smallBuildings:this.city.smallBuildings,fences:this.city.fences,forts:this.city.forts,turrets:this.turrets.map(e=>({id:e.id,baseId:e.baseId,owner:e.owner,hp:e.hp,disabled:e.disabled>0,manned:e.manned,gunnerId:e.gunnerId,shots:e.shots,x:e.x,y:e.y,z:e.z,yaw:e.yaw,pitch:e.model.head.rotation.x})),mannedTurret:this.mannedTurret?.id??null,mortars:this.mortarSnapshot(),map:{id:this.mapId,night:this.night,lamps:this.city.lamps.length},chute:{equipped:this.chuteEquipped,open:this.chuteOpen,zip:!!this.zipRide},grenades:this.grenadeCount,grenadeRadius:.19,liveGrenades:this.grenadesLive.map(e=>({x:e.x,y:e.y,z:e.z,fuse:e.fuse,ownerId:e.ownerId,faction:e.faction,fromPlayer:e.fromPlayer})),nadeThrows:this.nadeThrows,nadeBotThrows:this.nadeBotThrows,nadeCommanderThrows:this.nadeCommanderThrows,nadeHits:this.nadeHits,nadeKills:this.nadeKills,nadeChainBlasts:this.nadeChainBlasts,nadeSelfHits:this.nadeSelfHits,nadeFriendlyHits:this.nadeFriendlyHits,coverShots:this.coverShots,coverReloads:this.coverReloads,unmannedTurretShots:this.unmannedTurretShots,cars:this.cars.map(e=>({id:e.id,kind:e.kind,x:e.x,z:e.z,hp:e.hp,wrecked:e.wrecked})),tanks:this.tanks.map(e=>({id:e.id,size:e.size,x:e.x,z:e.z,alive:e.alive})),drawCalls:this.renderer.info.render.calls,units:[{id:this.player.id,kind:this.player.kind,faction:this.player.faction,x:this.player.x,y:this.player.y,z:this.player.z,alive:this.player.alive,turretId:this.player.turretId,mag:this.player.mag,reload:this.player.reload,flash:this.player.flash,hp:this.player.hp,damageDealt:this.player.damageDealt,crouch:this.player.crouch,combat:this.player.combat,goalX:this.player.goalX,goalZ:this.player.goalZ,nades:this.player.nades,shotsFired:this.player.shotsFired,maxHp:this.player.maxHp,pitch:this.player.pitch},{id:this.commander.id,kind:this.commander.kind,faction:this.commander.faction,x:this.commander.x,y:this.commander.y,z:this.commander.z,alive:this.commander.alive,turretId:this.commander.turretId,goalX:this.commander.goalX,goalZ:this.commander.goalZ,mag:this.commander.mag,reload:this.commander.reload,flash:this.commander.flash,hp:this.commander.hp,damageDealt:this.commander.damageDealt,crouch:this.commander.crouch,combat:this.commander.combat,nades:this.commander.nades,shotsFired:this.commander.shotsFired,maxHp:this.commander.maxHp,pitch:this.commander.pitch},...this.extraCommanders.map(e=>({id:e.id,kind:e.kind,faction:e.faction,x:e.x,y:e.y,z:e.z,alive:e.alive,turretId:e.turretId,mag:e.mag,reload:e.reload,flash:e.flash,hp:e.hp,damageDealt:e.damageDealt,crouch:e.crouch,combat:e.combat,nades:e.nades,shotsFired:e.shotsFired,maxHp:e.maxHp,pitch:e.pitch})),...this.bots.map(e=>({id:e.id,kind:e.kind,faction:e.faction,x:e.x,y:e.y,z:e.z,alive:e.alive,goalX:e.goalX,goalZ:e.goalZ,hp:e.hp,homeBase:e.homeBase,holdBase:e.holdBase,objectiveId:e.objectiveId,holding:e.holding,turretId:e.turretId,mag:e.mag,reload:e.reload,flash:e.flash,damageDealt:e.damageDealt,crouch:e.crouch,combat:e.combat,nades:e.nades,shotsFired:e.shotsFired,maxHp:e.maxHp,pitch:e.pitch,gunPitch:e.model.gun.rotation.x}))],commander:{x:this.commander.x,y:this.commander.y,z:this.commander.z,hp:this.commander.hp,alive:this.commander.alive},bots:this.bots.filter(e=>e.alive).length,blueBots:this.bots.filter(e=>e.alive&&e.faction===`blue`).length,redBots:this.bots.filter(e=>e.alive&&e.faction===`red`).length,bases:this.bases.map(e=>({id:e.def.id,name:e.def.name,owner:e.owner,locked:e.locked,progress:e.progress,contested:e.contested,x:e.def.x,z:e.def.z,radius:e.def.radius,spawn:e.spawn,spawnPaused:e.spawnPaused,spawnBlock:e.spawnBlock,liveBots:this.liveBotsFor(e)})),pickups:this.pickups.map(e=>({id:e.def.id,kind:e.def.kind,ready:e.ready,x:e.def.x,z:e.def.z})),stations:this.city.stations,healing:this.healing,weapons:this.weapons.map(e=>({id:e.id,mag:e.mag,reserve:e.reserve})),coins:this.save.coins,weapon:this.weapons[this.slot]?.id,ended:this.ended,stats:this.stats,aiDuel:this.aiDuel,ai3v3:this.ai3v3,aiMatch:this.aiMatch,action:this.actionLabel,time:this.time,remaining:Math.max(0,h8-this.time),respawn:this.playerRespawn,spawnChoice:this.spawnChoice,score:{blue:this.teamScore(`blue`,!0),red:this.teamScore(`red`,!0)},winner:this.ended?this.winner:null,blue:{x:this.player?.x,y:this.player?.y,z:this.player?.z,hp:this.player?.hp,shield:this.player?.shield,alive:this.player?.alive,weapon:this.player?.weapon,goalX:this.player?.goalX,goalZ:this.player?.goalZ},red:{x:this.commander?.x,y:this.commander?.y,z:this.commander?.z,hp:this.commander?.hp,shield:this.commander?.shield,alive:this.commander?.alive,weapon:this.commander?.weapon,goalX:this.commander?.goalX,goalZ:this.commander?.goalZ}}}getMatchReport(){return{duration:this.time,ended:this.ended,winner:this.ended?this.winner:null,endReason:this.duelEndReason,remaining:Math.max(0,h8-this.time),score:{blue:this.teamScore(`blue`,!0),red:this.teamScore(`red`,!0)},spawn:this.bases.map(e=>({id:e.def.id,owner:e.owner,liveBots:this.liveBotsFor(e),spawn:Number(e.spawn.toFixed(2)),paused:e.spawnPaused,block:e.spawnBlock})),lastBlow:this.lastBlow,botsSpawned:this.bots.length,log:this.matchLog,blue:this.duel.blue,red:this.duel.red,bases:this.bases.map(e=>({id:e.def.id,name:e.def.name,owner:e.owner,locked:e.locked})),commanders:this.commanders().map(e=>({id:e.id,name:e.label,faction:e.faction,kills:e.kills,deaths:e.deaths,damage:Math.round(e.damageDealt),captures:e.captures,weapons:e.weaponsUsed,alive:e.alive,hp:Math.max(0,Math.round(e.hp))})),ai3v3:this.ai3v3}}emptyTelemetry(){return{kills:0,deaths:0,respawns:0,damageDealt:0,basesCaptured:0,coins:0,weapons:[],supplies:[],maxY:0,coverMoments:0,stuckEvents:[]}}log(e,t){this.matchLog.push({t:this.time,type:e,text:t}),this.matchLog.length>4e3&&this.matchLog.splice(0,this.matchLog.length-4e3)}teleport(e,t,n){this.exitTurret(),this.exitMortar(),this.ladder=null,this.mantle=null,this.vy=0,this.player.x=e,this.player.z=t,this.player.y=n??this.supportHeight(e,t,(n??0)+.2),this.grounded=!0,this.place(this.player)}face(e){this.yaw=e,this.player.yaw=e}look(e,t){this.yaw=e,this.player.yaw=e,this.pitch=Math.max(-1.15,Math.min(1.2,t))}rayBlocked(e,t,n,r,i,a){return x1(e,t,n,r,i,a,this.city.colliders,0)}queueJump(){this.jumpQueued=!0}queueClimb(){this.climbQueued=!0}setSprint(e){this.sprintTouch=e}hurtCommander(e){this.damage(this.commander,e,!0)}hurtTurret(e,t){let n=this.turrets.find(t=>t.id===e);n&&this.damageTurret(n,t,!0)}hurtCar(e,t){let n=this.cars.find(t=>t.id===e);n&&this.damageCar(n,t,!0,this.player.id,`blue`)}blowTank(e){let t=this.tanks.find(t=>t.id===e);t&&this.detonateTank(t,!0,this.player.id,`blue`)}throwGrenade(){if(!this.player?.alive||this.grenadeCount<=0||this.mannedTurret||this.mannedMortar)return;--this.grenadeCount,this.player.protectUntil=0;let e=new V;this.camera.getWorldDirection(e);let t=ob(),n=this.player.x+e.x*.7,r=this.player.y+1.35,i=this.player.z+e.z*.7;t.position.set(n,r,i),this.scene.add(t),this.grenadesLive.push({mesh:t,x:n,y:r,z:i,vx:e.x*13.5,vy:e.y*8+5.4,vz:e.z*13.5,fuse:1.8+Math.random()*.4,spent:!1,ownerId:this.player.id,faction:this.player.faction,fromPlayer:!0}),this.audio.ui()}focusFight(e,t){let n=[[5.2,3.1,-5.2],[-5.2,3.1,-5.2],[5.2,3.1,5.2],[-5.2,3.1,5.2],[6.4,3.6,0],[-6.4,3.6,0],[0,3.6,6.4],[0,3.6,-6.4]],r=n[0];for(let i of n)if(!x1(e+i[0],i[1],t+i[2],e,1.15,t,this.city.colliders)){r=i;break}this.debugFocus={x:e,z:t,cx:e+r[0],cy:r[1],cz:t+r[2]}}setOverhead(e){this.overhead=e,X(`hud`).classList.toggle(`hidden`,e),e?(this.savedFog=this.scene.fog,this.scene.fog=null,this.sky.visible=!1,this.camera.far=520,this.camera.fov=50):(this.scene.fog=this.savedFog,this.sky.visible=!0,this.camera.far=220,this.camera.up.set(0,1,0),this.camera.fov=70),this.camera.updateProjectionMatrix()}makeSky(){let e=document.createElement(`canvas`);e.width=16,e.height=64;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,64);if(this.night?(n.addColorStop(0,`#03050c`),n.addColorStop(.42,`#0b1430`),n.addColorStop(.5,`#1c2a4a`),n.addColorStop(1,`#141c2c`)):(n.addColorStop(0,`#3f6590`),n.addColorStop(.4,`#8fb0cf`),n.addColorStop(.49,`#e2c294`),n.addColorStop(1,`#9aa8b2`)),t.fillStyle=n,t.fillRect(0,0,16,64),this.night){t.fillStyle=`#cfd8ff`;for(let e=0;e<9;e++)t.fillRect(e*7%16,e*11%28,1,1)}let r=new vc(e);return new W(new nl(160,16,12),new ds({map:r,side:1,fog:!1}))}resetMatch(){for(let e of this.bots)this.scene.remove(e.model.root);for(let e of this.extraCommanders)this.scene.remove(e.model.root);this.player&&this.scene.remove(this.player.model.root),this.commander&&this.scene.remove(this.commander.model.root),this.extraCommanders=[];for(let e of this.bases)this.scene.remove(e.ring,e.flag,e.beacon);for(let e of this.pickups)this.scene.remove(e.mesh);for(let e of this.stationMeshes)this.scene.remove(e);for(let e of this.rockets)this.scene.remove(e.mesh);for(let e of this.tracers)this.scene.remove(e.line);for(let e of this.turrets)this.scene.remove(e.model.root);for(let e of this.cars)this.scene.remove(e.intact,e.wreck,e.smoke,e.spark);for(let e of this.tanks)this.scene.remove(e.mesh);for(let e of this.grenadesLive)this.scene.remove(e.mesh);for(let e of this.blasts)this.scene.remove(e.fire,e.core,e.smoke);for(let e of this.mortars)this.scene.remove(e.tube),e.shell&&this.scene.remove(e.shell.mesh);this.mortars=[],this.mannedMortar=null,this.mortarOverlay.close();for(let e of this.artyShells)this.scene.remove(e.mesh);this.artyShells=[],this.barrages=[],this.artilleryOpen=!1,this.artilleryReady=!1,this.bots=[],this.bases=[],this.pickups=[],this.stationMeshes=[],this.healing=!1,this.actionHeld=!1,this.rockets=[],this.tracers=[],this.fx.clear(),this.mvx=this.mvz=0,this.slideT=0,this.landDip=0,this.turrets=[],this.mannedTurret=null,this.cars=[],this.tanks=[],this.grenadesLive=[],this.blasts=[],this.grenadeCount=1,this.ads=!1,this.adsT=0,this.headTimer=0,this.shake=0,this.arcs=[],this.feed=[],this.feedKey=``,this.squadOrder=null,this.squadIds.clear(),this.streak=0,this.uavReady=!1,this.minigunReady=!1,this.minigunSaved=null,this.minigunSpinT=0,this.uavUntil=0,this.firePings=[],this.alertTimer=0,this.baseWatch.clear(),this.teamNadeReady={blue:0,red:0},this.nadeThrows=0,this.nadeBotThrows=0,this.nadeCommanderThrows=0,this.nadeHits=0,this.nadeKills=0,this.nadeChainBlasts=0,this.nadeSelfHits=0,this.nadeFriendlyHits=0,this.coverShots=0,this.coverReloads=0,this.unmannedTurretShots=0,this.stats=Sb(),this.score={blue:{captures:0,commanderKills:0,botKills:0,commanderDeaths:0,hqBonus:0},red:{captures:0,commanderKills:0,botKills:0,commanderDeaths:0,hqBonus:0}},this.winner=null,this.spawnChoice=null,this.spawnPickerKey=``,this.matchLog=[],this.duelEndReason=null,this.lastBlow=null,this.pendingBlow=null,this.killCam=null,this.clearReplayFx(),this.replayFrames=[],this.replayShots=[],this.replayBlasts=[],this.replaySampleAt=0,this.replayShownShots.clear(),this.replayShownBlasts.clear(),this.nav.clear(),this.rally.clear(),this.roles.clear(),this.focusCount.clear(),this.aiding.clear(),this.nextPlan=0,this.flankGoal.clear(),this.stuckSample.clear(),this.progress.clear(),this.stuckAnchor.clear(),this.stuckStreak.clear(),this.reactGate.clear(),this.gatePick.clear(),this.duel={blue:this.emptyTelemetry(),red:this.emptyTelemetry()},this.contestLogged=new Set,this.lastFightLog=-99,this.fightFocus=null,this.lockState={blue:!1,red:!1},this.time=0,this.yaw=0,this.pitch=.18,this.slot=0,this.crouch=!1,this.refreshCrouchButton(),this.vy=0,this.grounded=!0,this.jumpQueued=!1,this.climbQueued=!1,this.mantle=null,this.ladder=null,this.closeChute(),this.aiTravel.clear(),this.aiWalk.clear(),this.aiHops.clear(),this.aiChutes.clear(),this.aiKitChecked.clear(),this.sprinting=!1,this.jumpPeak=0,this.trackingJump=!1,this.homeLockAnnounced={blue:!1,red:!1},function(e){for(let t of e)m0(t,!1),t.swing=0,t.hinge.rotation.y=0}(this.city.doors),c1(this.city.colliders),this.playerRespawn=0,this.commanderRespawn=0;let e=rx+this.save.upgrades.health*12,t=this.save.upgrades.shield*10;if(this.ai3v3){this.player=this.spawnAtHome(`commander`,`blue`,-3.2,rx,40),this.player.speed=5.4,this.player.label=`Blue 1`,this.extraCommanders.push(this.spawnAtHome(`commander`,`blue`,0,rx,40)),this.extraCommanders.push(this.spawnAtHome(`commander`,`blue`,3.2,rx,40)),this.extraCommanders[0].label=`Blue 2`,this.extraCommanders[1].label=`Blue 3`,this.commander=this.spawnAtHome(`commander`,`red`,-3.2,rx,40),this.commander.speed=5.4,this.commander.label=`Red 1`;let e=this.spawnAtHome(`commander`,`red`,0,rx,40),t=this.spawnAtHome(`commander`,`red`,3.2,rx,40);e.label=`Red 2`,t.label=`Red 3`,this.extraCommanders.push(e,t);for(let e of this.extraCommanders)e.speed=5.4;this.log(`start`,`3v3 started. Three Blue commanders vs three Red commanders. No bots, no revives.`)}else this.aiDuel||this.aiMatch?(this.player=this.spawnAtHome(`commander`,`blue`,0,rx,40),this.player.speed=5.4,this.player.label=`Blue`,this.commander=this.spawnAtHome(`commander`,`red`,0,rx,40),this.commander.speed=5.4,this.commander.label=`Red`,this.log(`start`,this.aiMatch?`AI match started. Blue commander vs Red commander. Bases spawn up to 3 bots on a 10s cadence.`:`AI duel started. Blue commander vs Red commander. Soldier bots disabled.`)):(this.player=this.spawnAtHome(`player`,`blue`,0,e,t),this.player.label=`You`,this.commander=this.spawnAtHome(`commander`,`red`,0,rx,40),this.commander.speed=5.4,this.commander.label=`Red`);this.grantSpawnChute();let n=hr[this.save.loadout];this.weapons=[{id:n.id,mag:n.mag,reserve:n.reserve},{id:`sidearm`,mag:hr.sidearm.mag,reserve:hr.sidearm.reserve}];for(let e of this.city.bases){let t=e.home??`neutral`,n=new W(new tl(e.radius-.55,e.radius,40),new ds({color:this.factionColor(t),side:2,transparent:!0,opacity:.85}));n.rotation.x=-Math.PI/2;let r=this.city.groundHeight(e.x,e.z)+.05;n.position.set(e.x,r,e.z);let i=nb(this.factionColor(t));i.position.set(e.x+1.55,r,e.z+1.15);let a=new W(new Ec(.38),new ds({color:this.factionColor(t),transparent:!0,opacity:.9}));a.position.set(e.x,r+4.6,e.z),this.scene.add(n,i,a),this.bases.push({def:e,owner:t,progress:0,capturing:null,contested:!1,locked:!!e.home,spawn:g8,spawnPaused:!1,spawnBlock:``,ring:n,flag:i,beacon:a})}for(let e of this.city.pickups){let t=lb(e.kind);t.position.set(e.x,e.y??this.city.groundHeight(e.x,e.z),e.z),this.scene.add(t),this.pickups.push({def:e,mesh:t,ready:!0,timer:0})}for(let e of this.city.stations){let t=e.kind===`resupply`?sb():cb();t.position.set(e.x,e.y,e.z),this.scene.add(t),this.stationMeshes.push(t)}for(let e of this.city.turrets){let t=tb();t.root.position.set(e.x,e.y,e.z),t.head.rotation.y=e.yaw,this.scene.add(t.root);let n=this.city.bases.find(t=>t.id===e.baseId);this.turrets.push({id:e.id,baseId:e.baseId,x:e.x,y:e.y,z:e.z,yaw:e.yaw,hp:u8,maxHp:u8,disabled:0,cooldown:.4,burstLeft:0,acquire:0,shots:0,flash:0,owner:n?.home??`neutral`,manned:!1,gunnerId:null,model:t})}this.syncTurretOwners();for(let e of this.city.vehicles){if(!e.explodable)continue;let t=ib(e.kind,e.color,e.alongZ);t.intact.position.set(e.x,0,e.z),t.wreck.position.set(e.x,0,e.z);let n=new W(new nl(.72,7,6),new ds({color:9146518,transparent:!0,opacity:.78}));n.position.set(e.x,e.roofY+.55,e.z),n.visible=!1;let r=new W(new nl(.14,6,6),new ds({color:0xffc46a}));r.position.set(e.x+.35,e.roofY*.55,e.z),r.visible=!1,this.scene.add(t.intact,t.wreck,n,r);let i=e.kind===`van`?96:74;this.cars.push({id:e.id,kind:e.kind,x:e.x,z:e.z,roofY:e.roofY,halfW:e.halfW,halfL:e.halfL,hp:i,maxHp:i,wrecked:!1,intact:t.intact,wreck:t.wreck,smoke:n,spark:r,lastHitBy:0,lastHitFaction:null})}for(let e of this.city.tanks){let t=ab(e.size);t.position.set(e.x,0,e.z),this.scene.add(t),this.tanks.push({id:e.id,size:e.size,x:e.x,z:e.z,radius:e.radius,height:e.height,alive:!0,mesh:t,lastHitBy:0,lastHitFaction:null})}for(let e of this.city.mortars){let t=_3();t.position.set(e.x,e.y,e.z),t.rotation.y=e.faction===`blue`?0:Math.PI,this.scene.add(t);let n=e.faction===`blue`?1:-1;this.mortars.push({id:e.id,baseId:e.baseId,faction:e.faction,x:e.x,y:e.y,z:e.z,tube:t,phase:`ready`,reload:0,aimX:e.x,aimZ:e.z+n*30,shell:null,shots:0})}this.refreshLocks(),this.log(`clock`,`Match clock started at 10:00.`),this.lockState={blue:this.bases.find(e=>e.def.id===`blue-hq`)?.locked??!1,red:this.bases.find(e=>e.def.id===`red-hq`)?.locked??!1},this.log(`lock`,`Opening HQ lock — Blue HQ ${this.lockState.blue?`locked`:`unlocked`}, Red HQ ${this.lockState.red?`locked`:`unlocked`}.`)}spawnActor(e,t,n,r,i,a){let o=f6(t,e===`commander`||e===`player`);this.qp.shadows&&o.root.traverse(e=>e.isMesh?e.castShadow=!0:0),e===`player`&&o.root.traverse(e=>{e instanceof W&&e.material instanceof pl&&(e.material=e.material.clone())}),this.scene.add(o.root);let s={id:this.nextId++,kind:e,faction:t,x:n,z:r,y:this.city.groundHeight(n,r),yaw:t===`blue`?0:Math.PI,hp:i,maxHp:i,shield:a,maxShield:Math.max(a,e===`player`?this.save.upgrades.shield*10:a),alive:!0,radius:e===`bot`?.38:.42,height:1.8,speed:e===`bot`?3.6+(t===`blue`?this.save.upgrades.spawn*.12:0):5.2,weapon:e===`commander`?`carbine`:`rifle`,label:e===`commander`?t===`blue`?`Blue`:`Red`:e===`player`?`You`:`Bot`,kills:0,deaths:0,damageDealt:0,captures:0,weaponsUsed:[e===`commander`?`carbine`:`rifle`],cooldown:0,reload:0,mag:hr[e===`commander`?`carbine`:`rifle`].mag,model:o,strafe:1,think:0,goalX:n,goalZ:r,lastHitByPlayer:!1,lastHitBy:0,lastHitFaction:null,flash:0,homeBase:null,holdBase:null,objectiveId:null,holding:!1,aimX:null,aimY:null,aimZ:null,pitch:0,turretId:null,crouch:!1,lastHurtAt:-99,combat:``,threatId:0,coverX:n,coverZ:r,peekX:n,peekZ:r,phaseUntil:0,contactUntil:0,combatSince:0,resumeUntil:0,nades:e===`bot`?ix:ax,shotsFired:0,nadeReadyAt:0,nadeThink:.35+Math.random()*.45,evadeUntil:0,evadeX:n,evadeZ:r,protectUntil:0,bubble:null};if(e!==`bot`){let e=new W(new nl(1.15,14,10),new ds({color:9427199,transparent:!0,opacity:.22,depthWrite:!1}));e.position.y=.95,e.scale.y=1.12,e.visible=!1,o.root.add(e),s.bubble=e}return e===`player`&&(s.speed=7.4*(1+this.save.upgrades.speed*.04)),this.place(s),s}spawnBot(e){if(!this.botsEnabled||e.owner!==`blue`&&e.owner!==`red`||this.liveBotsFor(e)>=_8)return;let t=e.owner,n=nx,r=this.findSpawnSpot(e.def.x,e.def.z),i=this.spawnActor(`bot`,t,r.x,r.z,n,0);i.y=r.y,this.fallVy.delete(i.id),this.place(i),i.homeBase=e.def.id,i.label=t===`blue`?`Blue bot`:`Red bot`,this.bots.push(i),this.log(`spawn`,`${t===`blue`?`Blue`:`Red`} bot spawned at ${e.def.name} (${this.liveBotsFor(e)}/${_8} live).`)}fallVy=new Map;fallFrom=new Map;findSpawnSpot(e,t){let n=[this.player,this.commander,...this.extraCommanders,...this.bots].filter(e=>e&&e.alive),r=(e,t,r)=>{let i=this.city.groundHeight(e,t),a=g1(e,t,.38,this.city.colliders,i,1.8);return Math.hypot(a.x-e,a.z-t)>.02||this.turrets.some(n=>Math.hypot(n.x-e,n.z-t)<1.1)||r&&n.some(n=>n.turretId==null&&Math.hypot(n.x-e,n.z-t)<1&&Math.abs(n.y-i)<2.5)?null:{x:e,z:t,y:this.supportHeight(e,t,i+.05)}};for(let n=0;n<40;n++){let i=.6+n/40*3.2,a=Math.random()*Math.PI*2,o=r(e+Math.cos(a)*i,t+Math.sin(a)*i,!0);if(o)return o}return r(e,t,!1)??{x:e,z:t,y:this.city.groundHeight(e,t)}}settleActors(e){let t=[this.commander,...this.extraCommanders,...this.bots];this.spectator()&&this.player&&t.push(this.player);let n=new Set(t.filter(e=>e?.alive).map(e=>e.id));this.aiTravel.prune(e=>n.has(e));for(let n of t){if(!n||!n.alive||n.turretId||this.aiTravel.busy(n.id)){n&&this.fallVy.delete(n.id);continue}let t=this.supportHeight(n.x,n.z,n.y);if(n.y>t+.03){this.fallVy.has(n.id)||this.fallFrom.set(n.id,n.y);let r=(this.fallVy.get(n.id)??0)-t8*e;if(this.fallVy.set(n.id,r),n.y=Math.max(t,n.y+r*e),n.y<=t){this.fallVy.delete(n.id);let e=this.fallFrom.get(n.id)??n.y;if(this.fallFrom.delete(n.id),f3(e,n.y)){n.model.root.position.y=n.y,this.fallKill(n);continue}}}else this.fallVy.delete(n.id),n.y<t&&t-n.y<=.5&&(n.y=t);n.model.root.position.y=n.y}}liveBotsFor(e){return e.owner!==`blue`&&e.owner!==`red`?0:this.bots.filter(t=>t.alive&&t.homeBase===e.def.id&&t.faction===e.owner).length}factionColor(e){return e===`blue`?4033533:e===`red`?0xe24b4b:0xd5dde6}bind(){if(this.bound)return;this.bound=!0,window.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`keydown`,e=>{this.keys.add(e.code),e.code===`KeyV`&&this.toggleView(),e.code===`KeyR`&&this.reload(),e.code===`Digit1`&&(this.slot=0),e.code===`Digit2`&&this.weapons[1]&&(this.slot=1),e.code===`Digit3`&&this.weapons[2]&&(this.slot=Math.min(2,this.weapons.length-1)),this.hasMinigun()&&(this.slot=0),e.code===`KeyC`&&!e.repeat&&this.toggleCrouch(),e.code===`Space`&&(e.preventDefault(),this.jumpQueued=!0),e.code===`KeyE`&&(this.actionQueued=!0,this.actionHeld=!0),e.code===`KeyG`&&this.throwGrenade(),e.repeat||(e.code===`KeyZ`&&this.squadCommand(`follow`),e.code===`KeyX`&&this.squadCommand(`attack`),e.code===`KeyH`&&this.squadCommand(`hold`),e.code===`KeyQ`&&this.useStreak())}),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code),e.code===`KeyE`&&(this.actionHeld=!1)}),X(`spawn-picker`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-base]`)?.getAttribute(`data-base`);t&&this.chooseSpawn(t)});let e=this.renderer.domElement;e.addEventListener(`mousedown`,t=>{!this.running||this.paused||this.touchMode||(this.audio.unlock(),document.pointerLockElement!==e&&e.requestPointerLock(),t.button===0&&(this.mouseDown=!0),t.button===2&&this.toggleAds())}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mouseup`,()=>{this.mouseDown=!1}),window.addEventListener(`mousemove`,t=>{if(document.pointerLockElement!==e||this.paused)return;let n=.0022*this.lookScale();this.yaw-=t.movementX*n,this.pitch-=t.movementY*n,this.pitch=Math.max(-1.15,Math.min(1.2,this.pitch))});let t=e=>{this.running&&e.preventDefault()};for(let e of[`touch`,`stick-zone`,`aim-zone`])X(e).addEventListener(`touchmove`,t,{passive:!1});e.addEventListener(`touchmove`,t,{passive:!1}),document.addEventListener(`gesturestart`,e=>e.preventDefault());let n=X(`stick-zone`),r=X(`aim-zone`);n.addEventListener(`touchstart`,e=>this.touchStart(e,`stick`),{passive:!1}),r.addEventListener(`touchstart`,e=>this.touchStart(e,`aim`),{passive:!1});let i=e=>t=>{for(let n of[`stick`,`aim`]){let r=n===`stick`?this.stick:this.aim;if(!(!r.active||r.id<0))for(let i of Array.from(t.changedTouches))i.identifier===r.id&&(t.preventDefault(),e?this.endJoy(n):this.moveJoy(n,i.clientX,i.clientY))}};window.addEventListener(`touchmove`,i(!1),{passive:!1}),window.addEventListener(`touchend`,i(!0),{passive:!1}),window.addEventListener(`touchcancel`,i(!0),{passive:!1}),n.addEventListener(`pointerdown`,e=>this.mouseJoy(e,`stick`)),r.addEventListener(`pointerdown`,e=>this.mouseJoy(e,`aim`)),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(this.stick.active&&this.stick.id===-2&&this.moveJoy(`stick`,e.clientX,e.clientY),this.aim.active&&this.aim.id===-2&&this.moveJoy(`aim`,e.clientX,e.clientY))}),window.addEventListener(`pointerup`,e=>{e.pointerType===`mouse`&&(this.stick.id===-2&&this.endJoy(`stick`),this.aim.id===-2&&this.endJoy(`aim`))});let a=X(`btn-fire`);a.addEventListener(`touchstart`,e=>{e.preventDefault();let t=e.changedTouches[0];!t||this.fireDrag.id>=0||(this.audio.unlock(),this.fireDrag={id:t.identifier,lastX:t.clientX,lastY:t.clientY,dx:0,dy:0},this.fireHeld=!0,a.classList.add(`held`))},{passive:!1});let o=e=>t=>{if(!(this.fireDrag.id<0))for(let n of Array.from(t.changedTouches))n.identifier===this.fireDrag.id&&(t.preventDefault(),e?(this.fireDrag={id:-1,lastX:0,lastY:0,dx:0,dy:0},this.fireHeld=!1,a.classList.remove(`held`)):(this.fireDrag.dx+=n.clientX-this.fireDrag.lastX,this.fireDrag.dy+=n.clientY-this.fireDrag.lastY,this.fireDrag.lastX=n.clientX,this.fireDrag.lastY=n.clientY))};window.addEventListener(`touchmove`,o(!1),{passive:!1}),window.addEventListener(`touchend`,o(!0),{passive:!1}),window.addEventListener(`touchcancel`,o(!0),{passive:!1}),a.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&(e.preventDefault(),this.audio.unlock(),this.fireHeld=!0)}),a.addEventListener(`pointerup`,e=>{e.pointerType===`mouse`&&(this.fireHeld=!1)}),a.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&(this.fireHeld=!1)});let s=X(`btn-fire-left`);s.addEventListener(`touchstart`,e=>{e.preventDefault();let t=e.changedTouches[0];!t||this.fireLeftId>=0||(this.audio.unlock(),this.fireLeftId=t.identifier,this.fireLeftHeld=!0,s.classList.add(`held`))},{passive:!1});let c=e=>{if(!(this.fireLeftId<0))for(let t of Array.from(e.changedTouches))t.identifier===this.fireLeftId&&(e.preventDefault(),this.fireLeftId=-1,this.fireLeftHeld=!1,s.classList.remove(`held`))};window.addEventListener(`touchend`,c,{passive:!1}),window.addEventListener(`touchcancel`,c,{passive:!1}),s.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&(e.preventDefault(),this.audio.unlock(),this.fireLeftHeld=!0,s.classList.add(`held`))});let l=e=>{e.pointerType===`mouse`&&(this.fireLeftHeld=!1,s.classList.remove(`held`))};s.addEventListener(`pointerup`,l),s.addEventListener(`pointerleave`,l),X(`btn-grenade`).addEventListener(`pointerdown`,e=>{e.preventDefault(),this.audio.unlock(),this.throwGrenade()}),X(`btn-jump`).addEventListener(`pointerdown`,e=>{e.preventDefault(),this.audio.unlock(),this.jumpQueued=!0}),X(`btn-action`).addEventListener(`pointerdown`,e=>{e.preventDefault(),this.audio.unlock(),this.actionQueued=!0,this.actionHeld=!0});let u=()=>{this.actionHeld=!1};X(`btn-action`).addEventListener(`pointerup`,u),X(`btn-action`).addEventListener(`pointercancel`,u),X(`btn-action`).addEventListener(`pointerleave`,u),this.mortarOverlay.onAim=(e,t)=>this.artilleryOpen?this.aimArtillery(e,t):this.aimMortar(e,t),this.mortarOverlay.onFire=()=>this.artilleryOpen?this.fireArtillery():this.fireMortar(),this.mortarOverlay.onExit=()=>this.artilleryOpen?this.cancelArtillery():this.exitMortar();let d=(e,t)=>{X(e).addEventListener(`pointerdown`,e=>{e.preventDefault(),this.audio.unlock(),t()})};d(`btn-reload`,()=>this.reload());let f=0,p=e=>{e.preventDefault(),e.stopPropagation();let t=performance.now();t-f<350||(f=t,this.audio.unlock(),this.toggleView())};X(`btn-view`).addEventListener(`touchstart`,p,{passive:!1}),X(`btn-view`).addEventListener(`pointerdown`,p),d(`btn-ads`,()=>this.toggleAds()),d(`btn-crouch`,()=>this.toggleCrouch()),d(`btn-streak`,()=>this.useStreak()),d(`squad-follow`,()=>this.squadCommand(`follow`)),d(`squad-attack`,()=>this.squadCommand(`attack`)),d(`squad-hold`,()=>this.squadCommand(`hold`))}toggleAds(){!this.player?.alive||this.spectator()||this.mannedTurret||(this.ads=!this.ads)}zoomScale(){return 1-.55*this.adsT}lookScale(){return this.sens*this.zoomScale()}getSensitivity(){return this.sens}setSensitivity(e){this.sens=u(e)}toggleCrouch(){if(!this.player?.alive||this.spectator()||this.mannedTurret||this.hasMinigun())return this.crouch;if(!this.crouch&&this.sprinting&&this.grounded&&!this.chuteOpen&&!this.ladder&&!this.mantle){let e=this.lastMoveX,t=this.lastMoveZ,n=Math.hypot(e,t);n>.001&&(this.slideT=vb,this.slideX=e/n,this.slideZ=t/n)}return this.crouch=!this.crouch,this.refreshCrouchButton(),this.crouch}refreshCrouchButton(){let e=document.getElementById(`btn-crouch`);e?.classList.toggle(`on`,this.crouch),e?.classList.toggle(`disabled`,this.hasMinigun())}adsFov(){let e=this.weapons[this.slot]?.id;return e===`sniper`?24:e===`shotgun`||e===`sidearm`||e===`rocket`?56:44}scoped(){return this.adsT>.6&&this.weapons[this.slot]?.id===`sniper`}touchStart(e,t){e.preventDefault();let n=t===`stick`?this.stick:this.aim,r=e.changedTouches[0];n.active||!r||this.mortarOverlay.visible||(n.active=!0,n.id=r.identifier,this.audio.unlock(),this.floatJoy(t,r.clientX,r.clientY),this.moveJoy(t,r.clientX,r.clientY))}mouseJoy(e,t){if(e.pointerType!==`mouse`)return;let n=t===`stick`?this.stick:this.aim;n.active||(e.preventDefault(),n.active=!0,n.id=-2,this.audio.unlock(),this.floatJoy(t,e.clientX,e.clientY),this.moveJoy(t,e.clientX,e.clientY))}floatJoy(e,t,n){let r=e===`stick`?this.stick:this.aim,i=X(e===`stick`?`stick-base`:`aim-base`);i.style.transition=`none`,i.style.transform=`translate(0, 0)`,i.classList.add(`live`);let a=i.getBoundingClientRect(),o=a.width/2,s=Math.max(o+6,Math.min(window.innerWidth-o-6,t)),c=Math.max(o+6,Math.min(window.innerHeight-o-6,n));r.cx=s,r.cy=c,i.style.transform=`translate(${s-(a.left+o)}px, ${c-(a.top+o)}px)`,X(e===`stick`?`stick-knob`:`aim-knob`).style.transition=`none`}moveJoy(e,t,n){let r=e===`stick`?this.stick:this.aim,i=X(e===`stick`?`stick-base`:`aim-base`).offsetWidth/2||56,a=(t-r.cx)/i,o=(n-r.cy)/i,s=Math.hypot(a,o)||1;s>1&&(a/=s,o/=s);let c=e===`stick`?this.stick:this.aim;c.x=a,c.y=o,X(e===`stick`?`stick-knob`:`aim-knob`).style.transform=`translate(${a*28}px, ${o*28}px)`}endJoy(e){let t={x:0,y:0,active:!1,id:-1,cx:0,cy:0};e===`stick`?this.stick=t:this.aim=t;let n=X(e===`stick`?`stick-base`:`aim-base`);n.style.transition=`transform 0.15s ease-out, opacity 0.12s`,n.style.transform=`translate(0, 0)`;for(let e of[`left`,`top`,`right`,`bottom`])n.style.removeProperty(e);n.classList.remove(`live`);let r=X(e===`stick`?`stick-knob`:`aim-knob`);r.style.transition=`transform 0.12s ease-out`,r.style.transform=`translate(0, 0)`}useAction(){this.actionQueued=!0}holdAction(e){this.actionHeld=e,e&&(this.actionQueued=!0)}drainSupplies(){this.grenadeCount=0;for(let e of this.weapons)e.mag=Math.min(e.mag,1),e.reserve=4}freezeAi(e){this.aiFrozen=e}placeUnit(e,t,n){let r=[this.player,this.commander,...this.extraCommanders,...this.bots].find(t=>t.id===e);r&&(r.x=t,r.z=n,r.y=this.city.groundHeight(t,n),r.goalX=t,r.goalZ=n,this.place(r))}mountUnit(e,t){let n=[this.player,this.commander,...this.extraCommanders,...this.bots].find(t=>t.id===e),r=this.turrets.find(e=>e.id===t);n&&r&&this.mountTurret(n,r)}launchGrenade(e,t,n,r,i,a,o=2.4){let s=ob();s.position.set(e,t,n),this.scene.add(s),this.grenadesLive.push({mesh:s,x:e,y:t,z:n,vx:r,vy:i,vz:a,fuse:o,spent:!1,ownerId:this.player.id,faction:this.player.faction,fromPlayer:!0})}resize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.composer?.setPixelRatio(this.renderer.getPixelRatio()),this.composer?.setSize(e,t),this.touchMode=window.matchMedia(`(pointer: coarse)`).matches||e<900,X(`touch`).classList.toggle(`hidden`,!this.touchMode||!this.running||!this.player.alive),X(`desktop-hint`).classList.toggle(`hidden`,this.touchMode||this.spectator()),X(`duel-banner`).classList.toggle(`hidden`,!this.spectator()||!this.running),this.spectator()&&X(`touch`).classList.add(`hidden`)}spectator(){return this.aiDuel||this.ai3v3||this.aiMatch}animateSoldiers(e){let t=[...this.commanders(),...this.bots];for(let n of t){let t=n.kind===`player`,r=n.flash>0||n.combat!==``||t&&this.ads;v6(n.model,e,{x:n.x,y:n.y,z:n.z,alive:n.alive,crouch:n.crouch,sprint:t&&this.sprinting,aim:r?1:.45,reloading:n.reload>0,spin:t?this.minigunAngle:void 0,weapon:t?this.currentWeapon().id:n.weapon,reloadFrac:n.reload>0?1-n.reload/Math.max(.2,hr[t?this.currentWeapon().id:n.weapon].reload):0}),t&&!n.alive&&this.firstPerson&&(n.model.root.visible=!1)}}commanders(){return this.ai3v3?[this.player,this.commander,...this.extraCommanders]:[this.player,this.commander]}update(e){if(this.time+=e,this.announceTimer=Math.max(0,this.announceTimer-e),this.hitTimer=Math.max(0,this.hitTimer-e),this.hurtTimer=Math.max(0,this.hurtTimer-e),this.viewFlash=Math.max(0,this.viewFlash-e),this.headTimer=Math.max(0,this.headTimer-e),this.shake*=Math.exp(-5.5*e),this.shake<.01&&(this.shake=0),(this.mannedTurret||!this.player.alive)&&(this.ads=!1),this.adsT+=(+!!this.ads-this.adsT)*Math.min(1,Cx*e),this.alertTimer>0&&(this.alertTimer-=e,this.alertTimer<=0&&X(`alert-banner`).classList.add(`hidden`)),this.lampRig&&this.lampRig.update(e,this.camera.position.x,this.camera.position.z),this.flashLight&&(this.flashLife=Math.max(0,this.flashLife-e),this.flashLight.intensity=this.flashLife>0?8*(this.flashLife/.07):0),this.updateSquad(),this.updateProtection(),this.spectator())for(let t of this.commanders()){let n=this.nearestFoe(t);n?this.updateAiCommander(t,n,e):t.alive&&this.updateAiCommander(t,t,e)}else this.updatePlayer(e),this.updateCommander(e);this.spectator()&&this.sampleDuel(),this.time>=this.nextPlan&&this.planTeams();for(let t of this.bots)this.updateBot(t,e);this.settleActors(e),this.updateBases(e),this.updateTurrets(e),this.updateCars(e),this.updateGrenades(e),this.updateMortars(e),this.updateBlasts(e),this.updatePickups(e),function(e,t){let n=Math.min(1,t*9);for(let t of e){let e=+!!t.open;t.swing+=(e-t.swing)*n,Math.abs(e-t.swing)<.002&&(t.swing=e),t.hinge.rotation.y=t.swing*t.swingSign*(Math.PI/2)}}(this.city.doors,e),this.updateRockets(e),this.updateTracers(e),this.animateSoldiers(e),this.bots=this.bots.filter(e=>{if(e.alive)return!0;let t=e.diedAt??this.time;return this.killCam&&!this.player.alive||this.time-t<2?!0:(this.scene.remove(e.model.root),!1)}),this.recordReplay(),this.checkEnd()}updatePlayer(e){if(!this.player.alive){this.exitMortar(),this.playerRespawn-=e,this.spectator()||this.keepSpawnChoice(),this.playerRespawn<=0&&this.respawnPlayer();return}if(this.artilleryOpen){this.actionHeld=!1,this.jumpQueued=!1,this.player.yaw=this.yaw,this.actionQueued&&(this.actionQueued=!1,this.cancelArtillery());return}if(this.mannedMortar){this.actionHeld=!1,this.jumpQueued=!1,this.player.yaw=this.yaw,this.time-this.lastHurt>3.2&&this.player.hp<this.player.maxHp&&(this.player.hp=Math.min(this.player.maxHp,this.player.hp+7*e)),this.tryPickup(),this.actionQueued&&(this.actionQueued=!1,this.exitMortar());return}if(this.fireDrag.id>=0&&(this.fireDrag.dx||this.fireDrag.dy)){let e=.0042*this.lookScale();this.yaw-=this.fireDrag.dx*e,this.pitch-=this.fireDrag.dy*e,this.pitch=Math.max(-1.15,Math.min(1.2,this.pitch)),this.fireDrag.dx=0,this.fireDrag.dy=0}if(this.aim.active){let t=this.touchMode?this.aimAssist():null,n=(t?1-.55*t.weight:1)*this.lookScale();if(this.yaw-=this.aim.x*2.5*e*n,this.pitch-=this.aim.y*1.7*e*n,t){let n=Math.min(1,2.4*e)*t.weight*.6;this.yaw+=t.yawErr*n,this.pitch+=t.pitchErr*n}this.pitch=Math.max(-1.15,Math.min(1.2,this.pitch))}let t=(this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||this.sprintTouch)&&!this.crouch&&!this.hasMinigun(),n=this.stick.x,r=this.stick.y,i=this.keys.has(`KeyA`)||this.keys.has(`KeyD`)||this.keys.has(`KeyW`)||this.keys.has(`KeyS`);this.keys.has(`KeyA`)&&--n,this.keys.has(`KeyD`)&&(n+=1),this.keys.has(`KeyW`)&&--r,this.keys.has(`KeyS`)&&(r+=1);let a=Math.hypot(n,r);if(i&&a>1)n/=a,r/=a;else if(!i&&a>.001){let e=Math.min(1,a),t=e<.08?0:(e-.08)/.92;n=n/a*t,r=r/a*t}let o=Math.hypot(n,r);if(this.sprinting=t&&o>.15&&!this.ladder&&!this.mantle,this.footsteps(e,o>.15),this.mannedTurret){this.holdTurretSeat(),this.time-this.lastHurt>3.2&&this.player.hp<this.player.maxHp&&(this.player.hp=Math.min(this.player.maxHp,this.player.hp+7*e)),this.player.yaw=this.yaw,this.mannedTurret.yaw=this.yaw,this.mannedTurret.model.head.rotation.y=this.yaw,this.mannedTurret.model.head.rotation.x=-this.pitch,(this.mouseDown||this.fireHeld||this.fireLeftHeld||this.autoFireTarget())&&this.fireMannedTurret(),this.tryPickup(),this.jumpQueued=!1,this.actionQueued&&(this.actionQueued=!1,this.exitTurret());return}this.updateVertical(e,n,r,t),this.time-this.lastHurt>3.2&&this.player.hp<this.player.maxHp&&(this.player.hp=Math.min(this.player.maxHp,this.player.hp+7*e)),this.player.yaw=this.yaw,this.player.cooldown=Math.max(0,this.player.cooldown-e),this.player.reload>0&&(this.player.reload-=e,this.player.reload<=0&&this.finishReload());let s=this.currentWeapon(),c=this.mouseDown||this.fireHeld||this.fireLeftHeld||this.autoFireTarget();s.id===`minigun`&&(c?(this.minigunSpinT<=0&&this.audio.minigunSpin(!0),this.minigunSpinT=Math.min(.44999999999999996,this.minigunSpinT+e)):this.minigunSpinT>0&&(this.minigunSpinT>=hx&&this.audio.minigunSpin(!1),this.minigunSpinT=0),this.minigunAngle+=this.minigunSpinT/hx*(c?28:0)*e),c&&this.player.reload<=0&&this.tryFire(this.player,s,!0),s.id===`minigun`&&s.mag<=0&&(this.announce(`Minigun empty.`),this.endMinigun()),this.tryPickup(),this.actionQueued&&(this.actionQueued=!1,this.performAction()),this.updateMedicHeal(e)}currentWeapon(){return this.weapons[this.slot]??this.weapons[0]}tryFire(e,t,n){let r=typeof t==`string`?hr[t]:hr[t.id],i=typeof t==`string`?null:t;if(e.cooldown>0||e.reload>0||n&&r.id===`minigun`&&this.minigunSpinT<hx||!n&&!this.shotIsClear(e))return;n&&(e.weapon=r.id);let o=n?a:this.diffFor(e);if(!n&&o.reaction>0){let t=this.reactGate.get(e.id)??{last:-99,until:0};if(this.time-t.last>.9&&(t.until=this.time+o.reaction*(.5+Math.random()*.5)),t.last=this.time,this.reactGate.set(e.id,t),this.time<t.until)return}if(i&&i.mag<=0){n&&(this.time-this.lastDry>.3&&(this.lastDry=this.time,this.audio.dry()),this.reload());return}if(!i&&e.mag<=0){e.reload=hr[e.weapon].reload,(e.crouch||e.combat===`hold`||e.combat===`peek`)&&(this.coverReloads+=1);return}(e.crouch||e.combat===`peek`||e.combat===`hold`)&&(this.coverShots+=1),e.cooldown=n?60/r.rpm:Math.max(.32,60/r.rpm)*o.fireDelay,i?--i.mag:--e.mag,e.shotsFired+=1,e.protectUntil=0,this.pingShot(e.faction,e.x,e.z),e.model.flash.visible=!0,e.flash=.05,n&&(this.viewFlash=.07);let s=n?1:Math.max(0,1-Math.hypot(e.x-this.player.x,e.z-this.player.z)/70);this.audio.gun(r.id,n?1:s*s);let c=this.muzzle(e,n),l=n?1-.55*this.adsT:1,u=this.aimDir(e,n,n?r.spread*l:(r.spread+(e.kind===`bot`?.07:.03))*o.spread);if(r.projectile)this.spawnRocket(c,u,e.faction,n,e.id);else for(let t=0;t<r.pellets;t++){let i=t===0?u:this.aimDir(e,n,r.spread*l),a=n?r.damage:r.damage*(e.kind===`commander`?.62:.38);this.hitscan(e,c,i,a,r.range,n)}}diffFor(e){return e.faction!==`red`||this.spectator()?a:i[this.difficulty]}muzzle(e,t){if(t){let e=new V;return this.camera.getWorldDirection(e),this.camera.position.clone().add(e.multiplyScalar(.4))}return new V(e.x,e.y+(e.crouch?.92:1.25),e.z)}aimDir(e,t,n){let r=new V;if(t)this.camera.getWorldDirection(r);else{let t=this.muzzle(e,!1),n=this.aimPoint(e);n?r.set(n.x-t.x,n.y-t.y,n.z-t.z).normalize():r.set(Math.sin(e.yaw),Math.sin(e.pitch),Math.cos(e.yaw)),e.pitch=Math.atan2(r.y,Math.hypot(r.x,r.z)),e.model.gun.rotation.x=-e.pitch}return r.x+=(Math.random()-.5)*n,r.y+=(Math.random()-.5)*n,r.z+=(Math.random()-.5)*n,r.normalize()}aimPoint(e){if(e.aimX!==null&&e.aimY!==null&&e.aimZ!==null)return{x:e.aimX,y:e.aimY,z:e.aimZ};let t=this.bestTarget(e);return t?{x:t.x,y:t.y+(t.crouch?.72:1.12),z:t.z}:null}hitscan(e,t,n,r,i,a){let o=i,s=null,c=t.x+n.x*o,l=t.z+n.z*o;for(let e of p1(this.city.colliders,t.x,t.z,c,l,.2)){let r=m1(t.x,t.y,t.z,n.x,n.y,n.z,e,o);r!==null&&r<o&&(o=r)}for(let r of this.living()){if(r.faction===e.faction||!r.alive)continue;let i=r.x,a=r.y+(r.kind===`bot`?1:1.15),c=r.z,l=this.raySphere(t,n,i,a,c,r.kind===`commander`?.7:.55);l!==null&&l<o&&(o=l,s=r)}let u=null;for(let r of this.turrets){if(r.owner===e.faction)continue;let i=this.raySphere(t,n,r.x,r.y+eb,r.z,.72);i!==null&&i<o&&(o=i,u=r,s=null)}let d=null;for(let e of this.cars){if(e.wrecked)continue;let r={minX:e.x-e.halfW,maxX:e.x+e.halfW,minZ:e.z-e.halfL,maxZ:e.z+e.halfL,minY:0,maxY:e.roofY},i=m1(t.x,t.y,t.z,n.x,n.y,n.z,r,o+.05);i!==null&&i<=o+.04&&(o=Math.min(o,i),d=e,u=s=null)}let f=null;for(let e of this.tanks){if(!e.alive)continue;let r=this.raySphere(t,n,e.x,e.height*.55,e.z,e.radius+.08);r!==null&&r<o+.04&&(o=Math.min(o,r),f=e,u=s=d=null)}let p=!1;if(n.y<-.01&&!s&&!u&&!d&&!f){let e=t.x+n.x*o,r=t.z+n.z*o,i=(this.city.groundHeight(e,r)-t.y)/n.y;i>.05&&i<o&&(o=i,p=!0)}let m=t.clone().add(n.clone().multiplyScalar(o)),h=t;if(a&&(this.firstPerson||this.adsT>.35?h=this.viewMuzzle():this.mannedTurret||(h=this.thirdPersonMuzzle())),this.addTracer(h,m,e.faction===`blue`?0x9fd0ff:0xffb0a0),o<i-.01&&this.fx.impact(m,n,p?`ground`:s?`flesh`:d||f||u?`metal`:`wall`),s){let c=a&&t.y+n.y*o>s.y+(s.crouch?1:1.32),l=e5(o,i)*(c?ux:1);this.pendingBlow={weapon:e.weapon,damage:r*l},this.headshotFlag=c,s.lastHitBy=e.id,s.lastHitFaction=e.faction,e.damageDealt+=r*l,this.damage(s,r*l,a),this.pendingBlow=null,this.headshotFlag=!1,a&&(this.hitTimer=.12,c?(this.headTimer=.28,this.audio.headshot()):this.audio.hit())}else u?(this.damageTurret(u,r*e5(o,i),a),a&&(this.hitTimer=.12,this.audio.hit())):f?(this.detonateTank(f,a,e.id,e.faction),a&&(this.hitTimer=.12,this.audio.hit())):d&&(this.damageCar(d,r*e5(o,i),a,e.id,e.faction),a&&(this.hitTimer=.12,this.audio.hit()))}raySphere(e,t,n,r,i,a){let o=e.x-n,s=e.y-r,c=e.z-i,l=o*t.x+s*t.y+c*t.z,u=o*o+s*s+c*c-a*a,d=l*l-u;if(d<0)return null;let f=-l-Math.sqrt(d);return f>.05?f:null}spawnRocket(e,t,n,r,i){let a=new W(new Sc(.12,.12,.4),new ds({color:0xffcc66}));a.position.copy(e),this.scene.add(a),this.rockets.push({mesh:a,x:e.x,y:e.y,z:e.z,vx:t.x*28,vy:t.y*28,vz:t.z*28,life:2.4,faction:n,fromPlayer:r,ownerId:i})}updateRockets(e){for(let t of this.rockets){t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.mesh.position.set(t.x,t.y,t.z);let n=t.life<=0||t.y<this.city.groundHeight(t.x,t.z);if(!n){for(let e of f1(this.city.colliders,t.x-.2,t.x+.2,t.z-.2,t.z+.2))if(t.x>e.minX&&t.x<e.maxX&&t.z>e.minZ&&t.z<e.maxZ&&t.y>e.minY&&t.y<s1(e,t.x,t.z)){n=!0;break}}if(!n)for(let e of this.living())e.faction!==t.faction&&Math.hypot(e.x-t.x,e.z-t.z)<.8&&Math.abs(e.y+1-t.y)<1.4&&(n=!0);n&&(this.explode(t),t.life=0)}this.rockets=this.rockets.filter(e=>e.life>0||(this.scene.remove(e.mesh),!1))}explode(e){this.blastAt(e.x,e.y,e.z,5.5,92,e.fromPlayer,e.faction,`rocket`,e.ownerId)}damage(e,t,n){if(!e.alive||t<=0||e.protectUntil>this.time&&(t=Math.min(t,Math.max(0,e.shield+e.hp-1)))<=0)return;let r=t;if(e.shield>0){let t=Math.min(e.shield,r);e.shield-=t,r-=t}if(e.hp-=r,e.lastHurtAt=this.time,n&&(e.lastHitByPlayer=!0),this.spectator()){let n=e.faction===`blue`?this.duel.red:this.duel.blue;n.damageDealt+=t,this.fightFocus={x:e.x,z:e.z},this.time-this.lastFightLog>3.5&&(this.lastFightLog=this.time,this.log(`fight`,`Gunfight: ${e.faction===`blue`?`Red`:`Blue`} hit ${e.faction===`blue`?`Blue`:`Red`} near ${e.x.toFixed(0)},${e.z.toFixed(0)}.`))}e.kind===`player`&&(this.hurtTimer=.2,this.lastHurt=this.time,this.audio.hurt(),this.addDamageArc(e.lastHitBy)),e.hp<=0&&this.kill(e,n)}addDamageArc(e){let t=e?this.actorById(e):null;if(!t||t.id===this.player.id||t.faction===this.player.faction)return;let n=Math.atan2(t.x-this.player.x,t.z-this.player.z)-this.yaw,r=this.arcs.find(e=>Math.abs(Math.atan2(Math.sin(e.angle-n),Math.cos(e.angle-n)))<.35);r?(r.angle=n,r.born=this.time):(this.arcs.push({angle:n,born:this.time}),this.arcs.length>8&&this.arcs.shift())}actorName(e){if(e.kind===`player`)return`You`;let t=e.faction===`blue`?`Blue`:`Red`;return e.kind===`commander`?`${t} Cmdr`:`${t} Bot`}feedWeapon(e){return e===`rocket`?`Rocket`:e===`car`?`Car`:e===`propane`||e===`propane-large`?`Propane`:this.killWeaponLabel(e).split(` `).pop()??e}pushFeed(e,t,n,r){let i=e&&e.id!==t.id?this.actorName(e):e?`Self`:`Blast`,a=n===`fall`?`[Fall] ${this.actorName(t)}`:`${i} [${this.feedWeapon(n)}${r?` HS`:``}] ${this.actorName(t)}`;this.feed.push({text:a,killer:e?e.faction:`none`,victim:t.faction,born:this.time}),this.feed.length>xx&&this.feed.shift()}alertBanner(e){let t=X(`alert-banner`);t.textContent=e,t.classList.remove(`hidden`),this.alertTimer=2.8}addStreak(){this.spectator()||(this.streak+=1,this.streak===gx?(this.uavReady=!0,this.audio.streak(),this.alertBanner(`${gx} STREAK — UAV READY (Q)`)):this.streak===yx?(this.minigunReady=!0,this.audio.streak(),this.alertBanner(`${yx} STREAK — MINIGUN READY (Q)`)):this.streak===_x&&(this.artilleryReady=!0,this.audio.streak(),this.alertBanner(`${_x} STREAK — ARTILLERY READY (Q)`)))}loseStreak(){this.streak=0,this.uavReady=!1,this.minigunReady=!1,this.artilleryReady=!1,this.uavUntil=0}openArtillery(){this.artilleryOpen||(this.closeChute(),this.artilleryOpen=!0,this.mouseDown=!1,this.fireHeld=!1,this.fireLeftHeld=!1,this.fireLeftId=-1,X(`btn-fire-left`).classList.remove(`held`),this.endJoy(`stick`),!this.artilleryAim.x&&!this.artilleryAim.z&&(this.artilleryAim={x:this.player.x,z:this.player.z}),document.pointerLockElement&&document.exitPointerLock(),this.mortarOverlay.openArtillery(this.city.half))}cancelArtillery(){this.artilleryOpen&&(this.artilleryOpen=!1,this.mortarOverlay.close())}aimArtillery(e,t){if(!this.artilleryOpen)return;let n=this.city.half-1.2;this.artilleryAim={x:Math.max(-n,Math.min(n,e)),z:Math.max(-n,Math.min(n,t))}}fireArtillery(){if(!this.artilleryOpen||!this.artilleryReady||!this.player.alive)return;this.artilleryReady=!1,this.artilleryOpen=!1,this.mortarOverlay.close();let e=this.city.bases.find(e=>e.home===`blue`);this.barrages.push({cx:this.artilleryAim.x,cz:this.artilleryAim.z,t:0,fired:0,ox:e?.x??0,oz:e?.z??-54}),this.alertBanner(`ARTILLERY INBOUND — 12 SHELLS`),this.log(`artillery`,`Barrage called on ${this.artilleryAim.x.toFixed(1)},${this.artilleryAim.z.toFixed(1)}.`)}updateArtillery(e){let t={x:0,y:0,z:0};for(let t of this.barrages)for(t.t+=e;t.fired<12&&t.t>=t.fired*.8333333333333334;){t.fired+=1;let e=C3(t.cx,t.cz,S3,Math.random(),Math.random()),n=this.city.half-1.2,r=Math.max(-n,Math.min(n,e.x)),i=Math.max(-n,Math.min(n,e.z)),a=ob();a.position.set(t.ox,1.4,t.oz),this.scene.add(a);let o=Math.hypot(r-t.ox,i-t.oz);this.artyShells.push({mesh:a,sx:t.ox,sy:1.4,sz:t.oz,tx:r,tz:i,t:0,duration:vx,peak:v3(o)}),this.audio.gun(`rocket`),this.incomingShell(r,i,vx)}this.barrages=this.barrages.filter(e=>e.fired<12),this.artyShells=this.artyShells.filter(n=>(n.t+=e,y3(n,t),n.mesh.position.set(t.x,t.y,t.z),n.mesh.rotation.x+=e*6,n.mesh.rotation.z+=e*4,n.t<n.duration||(this.scene.remove(n.mesh),this.blastAt(n.tx,.48,n.tz,x3,85,!0,`blue`,`artillery`,this.player?.id??0),!1)))}useStreak(){if(!(!this.player?.alive||this.spectator()||this.artilleryOpen)){if(this.uavReady)this.uavReady=!1,this.uavUntil=this.time+mx,this.audio.uavPing(),this.alertBanner(`UAV SWEEP — ENEMIES REVEALED ${mx}s`);else if(this.minigunReady){if(this.mannedTurret||this.mannedMortar){this.announce(`Leave the turret or mortar to use the Minigun.`);return}this.minigunReady=!1,this.equipMinigun()}else if(this.artilleryReady){if(this.mannedTurret||this.mannedMortar){this.announce(`Leave the turret or mortar to call artillery.`);return}this.openArtillery()}}}hasMinigun(){return this.minigunSaved!==null}equipMinigun(){this.minigunSaved||(this.minigunSaved={weapons:this.weapons,slot:this.slot},this.weapons=[{id:`minigun`,mag:hr.minigun.mag,reserve:0}],this.slot=0,this.player.reload=0,this.minigunSpinT=0,this.ads=!1,this.crouch=!1,this.player.crouch=!1,this.refreshCrouchButton(),this.audio.pickup(`shield`),this.alertBanner(`MINIGUN — 300 ROUNDS`))}endMinigun(){this.minigunSaved&&(this.minigunSpinT>.1&&this.audio.minigunSpin(!1),this.weapons=this.minigunSaved.weapons,this.slot=Math.min(this.minigunSaved.slot,this.weapons.length-1),this.minigunSaved=null,this.minigunSpinT=0,this.refreshCrouchButton())}squadCommand(e){if(!this.player?.alive||this.spectator()||this.mannedTurret)return;if(this.squadOrder===e&&this.squadIds.size){this.releaseSquad(`Squad released`);return}let t=this.bots.filter(e=>e.alive&&this.squadIds.has(e.id)),n=this.bots.filter(e=>e.alive&&e.faction===this.player.faction&&!this.squadIds.has(e.id)).map(e=>({b:e,d:Math.hypot(e.x-this.player.x,e.z-this.player.z)})).filter(e=>e.d<=fx).sort((e,t)=>e.d-t.d).map(e=>e.b),r=[...t,...n].slice(0,px);if(!r.length)this.announce(`No friendly bots within 25m.`);else{this.squadIds=new Set(r.map(e=>e.id)),this.squadOrder=e,e===`hold`?this.squadPoint={x:this.player.x,z:this.player.z}:e===`attack`&&(this.squadPoint=this.attackPoint());for(let e of r)e.turretId&&this.vacateTurret(e),e.holding=!1,e.holdBase=null,this.clearCombat(e),this.nav.delete(e.id);this.audio.radio(`order`),this.announce(`Squad: ${Tx[e]} (${r.length} bot${r.length>1?`s`:``})`)}}releaseSquad(e=``){(this.squadIds.size||this.squadOrder)&&(this.squadIds.clear(),this.squadOrder=null,e&&this.announce(e))}attackPoint(){let e=this.player,t=null,n=70;for(let r of this.living()){if(r.faction===e.faction)continue;let i=r.x-e.x,a=r.z-e.z,o=Math.atan2(Math.sin(Math.atan2(i,a)-this.yaw),Math.cos(Math.atan2(i,a)-this.yaw)),s=Math.hypot(i,a);Math.abs(o)<.45&&s<n&&(t=r,n=s)}return t?{x:t.x,z:t.z}:this.nearestEnemyBase(e.x,e.z,e.faction)??{x:e.x+Math.sin(this.yaw)*20,z:e.z+Math.cos(this.yaw)*20}}nearestEnemyBase(e,t,n){let r=null,i=1/0;for(let a of this.bases){if(a.owner===n)continue;let o=Math.hypot(a.def.x-e,a.def.z-t);o<i&&(r=a,i=o)}return r?{x:r.def.x,z:r.def.z}:null}squadGoal(e,t,n,r){let i=e.id*2.399,a=this.player;if(t===`hold`)return{x:this.squadPoint.x+Math.cos(i)*2.2,z:this.squadPoint.z+Math.sin(i)*2.2};if(t===`follow`)return Math.hypot(a.x-e.x,a.z-e.z)<4.5?{x:e.x,z:e.z}:{x:a.x+Math.cos(i)*2.4,z:a.z+Math.sin(i)*2.4};if(n&&r<20&&!this.pathBlocked(e.x,e.z,n.x,n.z,e.y+.95))return{x:n.x+e.strafe*2.2,z:n.z};if(Math.hypot(this.squadPoint.x-e.x,this.squadPoint.z-e.z)<5){let t=this.nearestEnemyBase(e.x,e.z,e.faction);t&&(this.squadPoint=t)}return{x:this.squadPoint.x+Math.cos(i)*1.5,z:this.squadPoint.z+Math.sin(i)*1.5}}updateSquad(){if(this.squadIds.size){for(let e of[...this.squadIds]){let t=this.bots.find(t=>t.id===e);t&&t.alive||this.squadIds.delete(e)}this.squadIds.size||(this.squadOrder=null)}}aimAssist(){let e=this.player,t=e.y+(this.crouch?1.15:1.62),n=null;for(let r of this.living()){if(r.faction===e.faction)continue;let i=r.x-e.x,a=r.z-e.z,o=Math.hypot(i,a);if(o<1.5||o>55)continue;let s=Math.atan2(i,a)-this.yaw,c=Math.atan2(Math.sin(s),Math.cos(s)),l=Math.atan2(r.y+(r.crouch?.8:1.2)-t,o)-this.pitch,u=wx+.9/o,d=Math.hypot(c,l);if(d>u)continue;let f=1-d/u,p=f*f*(3-2*f);(!n||p>n.weight)&&(n={weight:p,yawErr:c,pitchErr:l,foe:r})}return!n||!this.hasLos(e,n.foe)?null:n}footsteps(e,t){if(!t||!this.grounded||this.ladder||this.mantle||this.mannedTurret){this.stepClock=0;return}this.stepClock+=e;let n=this.sprinting?.27:this.crouch?.6:.42;this.stepClock>=n&&(this.stepClock=0,this.audio.footstep(this.sprinting,this.crouch,this.surfaceAt()))}surfaceAt(){let{x:e,y:t,z:n}=this.player;switch(this.mapId){case`docks`:return t>3?`metal`:`concrete`;case`railyard`:return t>1.5?`metal`:Math.abs(n)<44&&Math.abs(e)<52?`dirt`:`concrete`;case`bridges`:return t>1.5||Math.abs(n)<12?`concrete`:`dirt`;case`mainstreet`:return t>3?`metal`:`concrete`;default:{let r=e=>Math.abs(((e+16)%32+32)%32-16);return t<1&&r(e)>10.5&&r(n)>10.5?`dirt`:`concrete`}}}protect(e){e.protectUntil=this.time+dx}updateProtection(){for(let e of[this.player,this.commander,...this.extraCommanders]){if(!e?.bubble)continue;let t=e.alive&&e.protectUntil>this.time&&!(e===this.player&&this.firstPerson);if(e.bubble.visible=t,t){let t=e.protectUntil-this.time,n=e.bubble.material;n.opacity=(.16+.1*Math.sin(this.time*14))*Math.min(1,t*2)}}}shakeFrom(e,t,n,r){let i=Math.hypot(this.player.x-e,this.player.y+1.2-t,this.player.z-n),a=Math.max(0,1-i/42)*Math.min(1.3,.45+r*.14);this.shake=Math.min(1.4,Math.max(this.shake,a))}incomingShell(e,t,n){if(!this.player)return;let r=Math.hypot(this.player.x-e,this.player.z-t);this.audio.mortarWhistle(n,Math.max(.25,1-r/90))}kill(e,t){let n=e.lastHitBy?this.actorById(e.lastHitBy):null;if(this.pushFeed(n,e,this.pendingBlow?.weapon??n?.weapon??`impact`,this.headshotFlag),e.kind===`player`?(this.closeChute(),this.releaseSquad(),this.endMinigun(),this.loseStreak(),this.ads=!1):(t||e.lastHitByPlayer)&&(this.audio.killConfirm(),e.kind===`commander`&&!this.spectator()&&this.addStreak()),e.alive=!1,e.hp=0,this.aiTravel.cancel(e.id),this.aiChutes.delete(e.id),this.aiKitChecked.delete(e.id),e.turretId&&this.vacateTurret(e),e.diedAt=this.time,this.recordKill(e),this.spectator()&&e.kind===`commander`){let t=e.faction===`blue`?this.duel.blue:this.duel.red,n=e.faction===`blue`?this.duel.red:this.duel.blue;t.deaths+=1,n.kills+=1,e.deaths+=1;let r=[...this.commanders(),...this.bots].find(t=>t.id===e.lastHitBy)??null;r&&(r.kills+=1),this.revives&&(e.faction===`blue`?this.playerRespawn=e8:this.commanderRespawn=e8);let i=r?.label||(e.lastHitFaction===`blue`?`Blue`:e.lastHitFaction===`red`||e.faction===`blue`?`Red`:`Blue`),a=e.label||(e.faction===`blue`?`Blue`:`Red`),o=this.pendingBlow?.weapon??r?.weapon??`carbine`,s=this.pendingBlow?.damage??0;this.lastBlow={killer:e.lastHitFaction??(e.faction===`blue`?`red`:`blue`),victim:a.toLowerCase(),weapon:o,damage:s,x:e.x,z:e.z},this.log(`kill`,`${i} eliminated ${a} with ${o} for ${s.toFixed(1)} damage near ${e.x.toFixed(1)},${e.z.toFixed(1)}.`),this.announce(`${a} eliminated.`),this.aiDuel&&(this.duelEndReason=`first-death`,this.finish(e.faction===`red`))}else e.kind===`player`?(this.playerRespawn=Cb,this.spawnChoice=this.defaultSpawnId(`blue`),this.spawnPickerKey=``,this.pendingBlow?.weapon===`fall`?this.killCam=null:this.beginKillCam(),this.announce(this.pendingBlow?.weapon===`fall`?`You fell to your death. Choose a friendly base.`:`You were eliminated. Choose a friendly base.`)):e.kind===`commander`?(this.commanderRespawn=e8,(t||e.lastHitByPlayer)&&(this.stats.commanderKills+=1,this.award(2,`Commander down`,`kills`)),this.announce(`Enemy commander eliminated.`)):(this.log(`kill`,`${e.faction===`blue`?`Blue`:`Red`} bot down at ${e.x.toFixed(1)},${e.z.toFixed(1)}${e.homeBase?` (${e.homeBase})`:``}.`),(t||e.lastHitByPlayer)&&(this.stats.botKills+=1,this.stats.botKills<=10&&this.award(1,`Eliminated`,`kills`)))}fallKill(e){e.alive&&(e.hp=0,e.shield=0,e.lastHitBy=0,e.lastHitFaction=null,e.lastHitByPlayer=!1,this.pendingBlow={weapon:`fall`,damage:e.maxHp},this.kill(e,!1),this.pendingBlow=null,this.log(`fall`,`${this.actorName(e)} died from a fall near ${e.x.toFixed(1)},${e.z.toFixed(1)}.`))}recordKill(e){let t=e.lastHitFaction;e.kind===`bot`?t&&t!==e.faction&&(this.score[t].botKills+=1):(this.score[e.faction].commanderDeaths+=1,t&&t!==e.faction&&(this.score[t].commanderKills+=1))}respawnPlayer(){let e=this.aiDuel||this.aiMatch,t=e?this.chooseAiSpawn(`blue`):this.resolveSpawnBase(`blue`,this.spawnChoice);if(this.player.alive=!0,this.player.hp=this.player.maxHp,this.player.shield=e?40:this.save.upgrades.shield*10,this.player.x=t.def.x,this.player.z=t.def.z,this.player.y=this.city.groundHeight(t.def.x,t.def.z),this.player.weapon=e?`carbine`:this.player.weapon,this.player.model.root.visible=!0,this.player.lastHitByPlayer=!1,this.player.turretId=null,this.player.crouch=!1,this.crouch=!1,this.refreshCrouchButton(),this.player.combat=``,this.player.threatId=0,this.player.reload=0,this.player.mag=hr[this.player.weapon].mag,this.player.nades=ax,this.player.nadeReadyAt=0,this.player.evadeUntil=0,this.vy=0,this.grounded=!0,this.ladder=null,this.mantle=null,this.grantSpawnChute(),this.exitTurret(),this.spawnChoice=null,this.spawnPickerKey=``,this.killCam=null,this.clearReplayFx(),e)this.player.weapon=`carbine`,this.duel.blue.respawns+=1;else{this.grenadeCount=1;let e=hr[this.save.loadout];this.weapons=[{id:e.id,mag:e.mag,reserve:e.reserve},{id:`sidearm`,mag:hr.sidearm.mag,reserve:hr.sidearm.reserve}],this.slot=0}this.place(this.player),this.protect(this.player),this.log(`respawn`,`${e?`Blue commander`:`You`} redeployed at ${t.def.name}${t.contested?` (contested)`:``}.`),e||this.announce(`Redeployed at ${t.def.name}.`)}respawnCommander(){let e=this.chooseAiSpawn(`red`);this.commander.alive=!0,this.commander.hp=this.commander.maxHp,this.commander.shield=40,this.commander.x=e.def.x,this.commander.z=e.def.z,this.commander.y=this.city.groundHeight(e.def.x,e.def.z),this.commander.model.root.visible=!0,this.commander.lastHitByPlayer=!1,this.commander.turretId=null,this.commander.crouch=!1,this.commander.combat=``,this.commander.threatId=0,this.commander.reload=0,this.commander.weapon=`carbine`,this.commander.mag=hr.carbine.mag,this.commander.nades=ax,this.commander.nadeReadyAt=0,this.commander.evadeUntil=0,this.place(this.commander),this.protect(this.commander),(this.aiDuel||this.aiMatch)&&(this.duel.red.respawns+=1),this.log(`respawn`,`Red commander redeployed at ${e.def.name}${e.contested?` (contested)`:``}.`)}friendlyBases(e){return this.bases.filter(t=>t.owner===e)}defaultSpawnId(e){let t=this.friendlyBases(e);return t.find(t=>t.def.home===e)?.def.id??t[0]?.def.id??null}resolveSpawnBase(e,t){let n=this.friendlyBases(e);return n.find(e=>e.def.id===t)||n.find(t=>t.def.home===e)||(n[0]?n[0]:this.bases.find(t=>t.def.home===e)??this.bases[0])}chooseAiSpawn(e){let t=this.friendlyBases(e),n=t.filter(t=>t.contested||this.baseHasEnemy(t,e));return n.length?(n.sort((e,t)=>Number(t.contested)-Number(e.contested)||Math.hypot(e.def.x,e.def.z)-Math.hypot(t.def.x,t.def.z)),n[0]):t.length?[...t].sort((t,n)=>e===`blue`?n.def.z-t.def.z:t.def.z-n.def.z)[0]:this.resolveSpawnBase(e,null)}baseHasEnemy(e,t){return this.living().some(n=>n.faction!==t&&this.insideBaseZone(n.x,n.z,e))}chooseSpawn(e){if(this.player.alive||this.spectator())return!1;let t=this.friendlyBases(`blue`).find(t=>t.def.id===e);return t?(this.spawnChoice=t.def.id,this.spawnPickerKey=``,!0):!1}hurtPlayer(e){this.damage(this.player,e,!1)}hurtUnit(e,t){let n=[this.player,this.commander,...this.extraCommanders,...this.bots].find(t=>t.id===e);n?.alive&&this.damage(n,t,!0)}holdFire(e){this.fireHeld=e,this.mouseDown=e}watchHold(){let e=this.bots.find(e=>e.alive&&e.holding);return e?(this.fightFocus={x:e.x,z:e.z},!0):!1}keepSpawnChoice(){let e=this.friendlyBases(`blue`);this.spawnChoice&&e.some(e=>e.def.id===this.spawnChoice)||(this.spawnChoice=this.defaultSpawnId(`blue`),this.spawnPickerKey=``)}chooseMatchGoal(e){if(e.hp<55){let t=this.pickups.filter(e=>e.ready&&(e.def.kind===`medkit`||e.def.kind===`shield`)&&!(e.def.y&&e.def.y>1.2));if(t.sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z)),t[0]&&Math.hypot(t[0].def.x-e.x,t[0].def.z-e.z)<22){e.goalX=t[0].def.x,e.goalZ=t[0].def.z;return}}let t=this.friendlyBases(e.faction).find(t=>t.contested||this.baseHasEnemy(t,e.faction)),n=this.bases.find(t=>t.owner!==e.faction&&!t.locked&&Math.hypot(e.x-t.def.x,e.z-t.def.z)<=t.def.radius);if(n&&!t){e.goalX=n.def.x,e.goalZ=n.def.z;return}if(t){e.goalX=t.def.x,e.goalZ=t.def.z;return}let r=this.bases.filter(t=>t.owner!==e.faction&&!t.locked&&this.bots.some(n=>n.alive&&n.faction===e.faction&&n.holding&&n.holdBase===t.def.id));r.sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z));let i=this.bases.filter(t=>t.owner!==e.faction&&!t.locked);i.sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z));let a=r[0]??i[0];if(a&&(e.goalX=a.def.x,e.goalZ=a.def.z),e.nades<2&&e.hp>70){let t=this.nearestNadeCrate(e,18);t&&(e.goalX=t.def.x,e.goalZ=t.def.z)}}nearestFoe(e){let t=null,n=1/0;for(let r of this.living()){if(r.faction===e.faction)continue;let i=Math.hypot(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r)}return t}updateAiCommander(e,t,n){if(!e.alive){if(!this.revives)return;(this.aiDuel||this.aiMatch)&&e.faction===`blue`?(this.playerRespawn-=n,this.playerRespawn<=0&&this.respawnPlayer()):!this.ai3v3&&e.id===this.commander.id&&(this.commanderRespawn-=n,this.commanderRespawn<=0&&this.respawnCommander());return}if(e.cooldown=Math.max(0,e.cooldown-n),e.reload>0&&(e.reload-=n,e.reload<=0&&(e.mag=hr[e.weapon].mag)),e.think-=n,e.nadeThink-=n,e.think<=0&&(e.think=.45,this.chooseAiGoal(e,t)),this.driveNadeEvade(e,n,!0)){this.aiPickup(e);return}if(e.turretId&&this.updateAiTurretDuty(e,n)||(this.defendThreatenedBase(e)&&this.clearCombat(e),this.commanderTurretBase(e)&&this.updateAiTurretDuty(e,n)))return;let r=this.defendThreatenedBase(e)?null:this.scanThreat(e)??(t?.alive&&this.hasLos(e,t)&&Math.hypot(t.x-e.x,t.z-e.z)<26?t:null);r&&this.fightFromCover(e,r,n,!0)?(this.tryAiGrenade(e),this.aiPickup(e)):this.updateAiTurretDuty(e,n)||(this.steerCommander(e,n),this.unstickBot(e),t?.alive&&this.hasLos(e,t)?(e.yaw=Math.atan2(t.x-e.x,t.z-e.z),Math.hypot(t.x-e.x,t.z-e.z)<hr[e.weapon].range&&this.tryFire(e,e.weapon,!1)):t?.alive&&Math.hypot(t.x-e.x,t.z-e.z)<28&&this.flankHidden(e,t),this.tryAiGrenade(e),this.aiPickup(e))}chooseAiGoal(e,t){if(this.aiMatch){this.chooseMatchGoal(e);return}let n=e.faction===`blue`?-48:48,r=this.commanders().filter(t=>t.alive&&t.faction!==e.faction),i=this.commanders().filter(t=>t.alive&&t.faction===e.faction),a=r.length===1&&i.length===1,o=this.lastFightLog>0&&this.time-this.lastFightLog>10&&e.hp>=45;if(t?.alive&&(a||o)){e.goalX=t.x,e.goalZ=t.z;return}if(e.hp<50){let t=this.pickups.filter(e=>e.ready&&(e.def.kind===`medkit`||e.def.kind===`shield`)&&!(e.def.y&&e.def.y>1.2));t.sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z));let r=t[0];if(r){e.goalX=r.def.x,e.goalZ=r.def.z;return}e.goalX=0,e.goalZ=n;return}let s=this.bases.find(n=>n.owner===e.faction&&t?.alive&&Math.hypot(t.x-n.def.x,t.z-n.def.z)<n.def.radius+2);if(s){e.goalX=s.def.x,e.goalZ=s.def.z;return}let c=this.commanders().filter(t=>t.faction===e.faction),l=Math.max(0,c.findIndex(t=>t.id===e.id)),u=this.bases.filter(t=>t.owner!==e.faction&&!t.locked);u.sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z));let d=u[Math.min(l,Math.max(0,u.length-1))]??u[0];d&&(e.goalX=d.def.x,e.goalZ=d.def.z);let f=this.pickups.filter(t=>t.ready&&t.def.kind!==`medkit`&&t.def.kind!==`shield`&&t.def.kind!==`grenade`&&!(t.def.y&&t.def.y>1.2)&&Math.hypot(t.def.x-e.x,t.def.z-e.z)<(e.weapon===`carbine`?18:8));f.sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z));let p=f.find(t=>{let n=Math.hypot(t.def.x-e.x,t.def.z-e.z);return!c.some(r=>r.alive&&r.id!==e.id&&Math.hypot(t.def.x-r.x,t.def.z-r.z)+.4<n)});if(p&&e.hp>80&&(e.goalX=p.def.x,e.goalZ=p.def.z),e.nades<2){let t=this.nearestNadeCrate(e,16);t&&e.hp>70&&(e.goalX=t.def.x,e.goalZ=t.def.z)}}aiPickup(e){for(let t of this.pickups){if(!t.ready||t.def.y&&t.def.y>1.2||Math.hypot(t.def.x-e.x,t.def.z-e.z)>1.3)continue;t.ready=!1,t.timer=t.def.kind===`medkit`||t.def.kind===`shield`?16:24,t.mesh.visible=!1;let n=e.faction===`blue`?this.duel.blue:this.duel.red,r=`${t.def.kind} at ${t.def.x.toFixed(0)},${t.def.z.toFixed(0)}`;t.def.kind===`medkit`?(e.hp=Math.min(e.maxHp,e.hp+40),n.supplies.push(r)):t.def.kind===`shield`?(e.shield=Math.min(70,e.shield+35),n.supplies.push(r)):t.def.kind===`grenade`?(e.nades=Math.min(ox,e.nades+2),n.supplies.push(r)):(e.weapon=t.def.kind,e.mag=hr[t.def.kind].mag,e.weaponsUsed.includes(t.def.kind)||e.weaponsUsed.push(t.def.kind),n.weapons.push(`${e.label} ${r}`)),this.log(`pickup`,`${e.label} grabbed ${r}.`)}}sampleDuel(){for(let e of this.commanders()){if(!e?.alive)continue;let t=e.faction===`blue`?this.duel.blue:this.duel.red;t.maxY=Math.max(t.maxY,e.y),(this.city.cover.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<2.2)||e.combat===`hold`||e.combat===`peek`)&&(t.coverMoments+=1);let n=this.stuckSample.get(e.id)??{x:e.x,z:e.z,t:0};if(this.time-n.t>=6){let r=Math.hypot(e.x-n.x,e.z-n.z),i=this.bases.some(t=>Math.hypot(e.x-t.def.x,e.z-t.def.z)<=t.def.radius+.4);if(n.t>0&&r<1.6&&!i&&!e.turretId&&!e.combat){let n=`${e.label} stuck near ${e.x.toFixed(1)},${e.z.toFixed(1)} at ${this.time.toFixed(1)}s`;t.stuckEvents.length<12&&t.stuckEvents.push(n),this.log(`stuck`,n)}this.stuckSample.set(e.id,{x:e.x,z:e.z,t:this.time})}else this.stuckSample.has(e.id)||this.stuckSample.set(e.id,n)}}updateCommander(e){if(!this.commander.alive){this.commanderRespawn-=e,this.commanderRespawn<=0&&this.respawnCommander();return}if(this.commander.cooldown=Math.max(0,this.commander.cooldown-e),this.commander.reload>0&&(this.commander.reload-=e,this.commander.reload<=0&&(this.commander.mag=hr[this.commander.weapon].mag)),this.commander.think-=e,this.commander.think<=0&&(this.commander.think=.45,this.chooseCommanderGoal()),this.commander.nadeThink-=e,this.driveNadeEvade(this.commander,e,!0)){this.commanderPickup();return}if(this.commander.turretId&&this.updateAiTurretDuty(this.commander,e)||(this.defendThreatenedBase(this.commander)&&this.clearCombat(this.commander),this.commanderTurretBase(this.commander)&&this.updateAiTurretDuty(this.commander,e)))return;let t=this.defendThreatenedBase(this.commander)?null:this.scanThreat(this.commander);if(t&&this.fightFromCover(this.commander,t,e,!0)){this.tryAiGrenade(this.commander),this.commanderPickup();return}if(this.updateAiTurretDuty(this.commander,e))return;this.steerCommander(this.commander,e),this.unstickBot(this.commander);let n=this.bestTarget(this.commander);n&&this.hasLos(this.commander,n)?(this.commander.yaw=Math.atan2(n.x-this.commander.x,n.z-this.commander.z),Math.hypot(n.x-this.commander.x,n.z-this.commander.z)<hr[this.commander.weapon].range&&this.tryFire(this.commander,this.commander.weapon,!1)):n&&Math.hypot(n.x-this.commander.x,n.z-this.commander.z)<28&&this.flankHidden(this.commander,n),this.tryAiGrenade(this.commander),this.commanderPickup()}chooseCommanderGoal(){let e=this.commander;if(e.hp<50){let t=this.pickups.find(e=>e.ready&&(e.def.kind===`medkit`||e.def.kind===`shield`));if(t){e.goalX=t.def.x,e.goalZ=t.def.z;return}e.goalX=0,e.goalZ=48;return}let t=this.bases.find(e=>e.owner===`red`&&Math.hypot(this.player.x-e.def.x,this.player.z-e.def.z)<e.def.radius+2&&this.player.alive);if(t){e.goalX=t.def.x,e.goalZ=t.def.z;return}if(this.teamwork(e)>0&&e.hp>=60){let t=this.rallyBase(e,60);if(t){let n=this.rallyGoal(e,t);e.goalX=n.x,e.goalZ=n.z;return}}let n=this.bases.filter(e=>e.owner!==`red`&&!e.locked);n.sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z));let r=n[0];r&&(e.goalX=r.def.x,e.goalZ=r.def.z);let i=this.pickups.find(t=>t.ready&&t.def.kind!==`medkit`&&t.def.kind!==`shield`&&t.def.kind!==`grenade`&&Math.hypot(t.def.x-e.x,t.def.z-e.z)<(e.weapon===`carbine`?16:7));if(i&&e.hp>80&&(e.goalX=i.def.x,e.goalZ=i.def.z),e.nades<2){let t=this.nearestNadeCrate(e,16);t&&e.hp>70&&(e.goalX=t.def.x,e.goalZ=t.def.z)}}commanderPickup(){for(let e of this.pickups)e.ready&&(e.def.y&&e.def.y>1.2||Math.hypot(e.def.x-this.commander.x,e.def.z-this.commander.z)>1.3||(e.ready=!1,e.timer=e.def.kind===`medkit`||e.def.kind===`shield`?16:24,e.mesh.visible=!1,e.def.kind===`medkit`?this.commander.hp=Math.min(this.commander.maxHp,this.commander.hp+40):e.def.kind===`shield`?this.commander.shield=Math.min(70,this.commander.shield+35):e.def.kind===`grenade`?this.commander.nades=Math.min(ox,this.commander.nades+2):(e.def.kind===`rocket`||e.def.kind===`lmg`||e.def.kind===`sniper`||e.def.kind===`shotgun`)&&(this.commander.weapon=e.def.kind,this.commander.mag=hr[e.def.kind].mag)))}scanThreat(e){let t=null,n=this.time-e.lastHurtAt<2.2?36:26;for(let r of this.living()){if(r.faction===e.faction)continue;let i=Math.hypot(r.x-e.x,r.z-e.z),a=i-(this.teamwork(e)>0?Math.min(6,(this.focusCount.get(r.id)??0)*2.5):0);a>=n||i>hr[e.weapon].range+4||this.hasLos(e,r)&&(n=a,t=r)}if(t)return e.contactUntil=this.time+2.6,t;if(this.time-e.lastHurtAt<2.4){let t=this.living().find(t=>t.id===e.lastHitBy&&t.faction!==e.faction);if(t)return e.contactUntil=this.time+2.2,t;let n=this.bestTarget(e);if(n&&Math.hypot(n.x-e.x,n.z-e.z)<28)return e.contactUntil=this.time+1.8,n}if(e.combat&&this.time<e.contactUntil){let t=this.living().find(t=>t.id===e.threatId);if(t)return t}return null}standClear(e,t,n,r){let i=g1(e,t,r,this.city.colliders,n,1.7);return Math.hypot(i.x-e,i.z-t)<.16}pickCover(e,t){let n=[];for(let t of this.city.cover)Math.hypot(t.x-e.x,t.z-e.z)<16&&n.push(t);for(let t of this.city.vehicles){if(Math.hypot(t.x-e.x,t.z-e.z)>16)continue;let r=t.alongZ?t.halfW+1.25:t.halfL+1.25,i=t.alongZ?t.halfL+1.15:t.halfW+1.15;n.push({x:t.x+r,z:t.z},{x:t.x-r,z:t.z},{x:t.x,z:t.z+i},{x:t.x,z:t.z-i})}let r=null,i=1/0;for(let a of n){let n=Math.hypot(a.x-e.x,a.z-e.z);if(n>15.5||!this.standClear(a.x,a.z,e.y,e.radius)||!x1(t.x,t.y+1.25,t.z,a.x,e.y+.86,a.z,this.city.colliders))continue;let o=Math.hypot(t.x-a.x,t.z-a.z),s=n*1.15+o*.08;s<i&&(i=s,r=a)}return r}pickPeek(e,t,n,r){let i=t.x-n,a=t.z-r,o=Math.hypot(i,a)||1,s=-a/o,c=i/o,l=[{x:n+s*1.45,z:r+c*1.45},{x:n-s*1.45,z:r-c*1.45},{x:n+i/o*1.15+s*.7,z:r+a/o*1.15+c*.7},{x:n+i/o*1.15-s*.7,z:r+a/o*1.15-c*.7}];for(let n of l)if(this.standClear(n.x,n.z,e.y,e.radius)&&!x1(n.x,e.y+1.28,n.z,t.x,t.y+1.15,t.z,this.city.colliders))return n;for(let t of l)if(this.standClear(t.x,t.z,e.y,e.radius))return t;return{x:n,z:r}}fightFromCover(e,t,n,r){if(!t.alive)return this.clearCombat(e),!1;let i=Math.hypot(t.x-e.x,t.z-e.z),a=e.crouch;e.crouch=!1;let o=this.hasLos(e,t);e.crouch=a;let s=a?this.hasLos(e,t):o;if((o||this.time-e.lastHurtAt<1.6)&&(e.contactUntil=this.time+2.4),!s&&this.time>e.contactUntil)return this.clearCombat(e),!1;if(this.time<e.resumeUntil&&this.time-e.lastHurtAt>1.4)return!1;if(e.combat&&this.time-e.combatSince>6.5&&this.time-e.lastHurtAt>2.2&&i>12)return e.resumeUntil=this.time+4.5,this.clearCombat(e),!1;if(e.threatId!==t.id||!e.combat){let n=Math.random()<this.diffFor(e).coverChance?this.pickCover(e,t):null;if(e.threatId=t.id,n){e.coverX=n.x,e.coverZ=n.z;let r=this.pickPeek(e,t,n.x,n.z);e.peekX=r.x,e.peekZ=r.z,e.combat=Math.hypot(n.x-e.x,n.z-e.z)<1.15?`hold`:`seek`,e.combatSince=this.time}else e.coverX=e.x,e.coverZ=e.z,e.peekX=e.x+e.strafe*1.4,e.peekZ=e.z,e.combat=`peek`,e.combatSince=this.time;e.phaseUntil=this.time+.55,this.nav.delete(e.id)}let c=e.reload>0,l=e.hp<e.maxHp*.55||this.time-e.lastHurtAt<1.1;if(e.combat===`seek`)e.crouch=l||c,this.driveCombat(e,e.coverX,e.coverZ,n,r),Math.hypot(e.coverX-e.x,e.coverZ-e.z)<1.2&&(e.combat=`hold`,e.phaseUntil=this.time+(c?.7:.42));else if(e.combat===`hold`){if(e.crouch=c||l||!s,this.driveCombat(e,e.coverX,e.coverZ,n,r),this.time>=e.phaseUntil&&!c){let n=this.pickPeek(e,t,e.coverX,e.coverZ);e.peekX=n.x,e.peekZ=n.z,e.combat=`peek`,e.phaseUntil=this.time+1.05,this.nav.delete(e.id)}}else e.crouch=!1,this.driveCombat(e,e.peekX,e.peekZ,n,r),(this.time>=e.phaseUntil||c)&&(e.combat=`hold`,e.phaseUntil=this.time+(c?Math.max(.45,e.reload):.48),this.nav.delete(e.id));e.yaw=Math.atan2(t.x-e.x,t.z-e.z),(e.combat===`peek`||e.combat===`seek`&&s)&&s&&!c&&i<hr[e.weapon].range&&this.tryFire(e,e.weapon,!1);let u=e.goalX,d=e.goalZ;return e.goalX=e.combat===`peek`?e.peekX:e.coverX,e.goalZ=e.combat===`peek`?e.peekZ:e.coverZ,this.unstickBot(e),e.goalX=u,e.goalZ=d,this.place(e),!0}driveCombat(e,t,n,r,i){let a=e.goalX,o=e.goalZ;if(e.goalX=t,e.goalZ=n,i)this.steerCommander(e,r);else{let t=this.commanderRoute(e);e.goalX=t.x,e.goalZ=t.z,this.steer(e,r,1)}e.goalX=a,e.goalZ=o}clearCombat(e){(e.combat||e.crouch)&&(e.combat=``,e.crouch=!1,e.threatId=0,e.combatSince=0,this.nav.delete(e.id),this.place(e))}driveNadeEvade(e,t,n){return this.time>=e.evadeUntil&&this.considerNadeEvade(e),this.time>=e.evadeUntil?!1:(e.crouch=!1,this.driveCombat(e,e.evadeX,e.evadeZ,t,n),this.unstickBot(e),this.place(e),!0)}considerNadeEvade(e){let t=null,n=6.6;for(let r of this.grenadesLive){if(r.spent||r.faction===e.faction)continue;let i=Math.hypot(e.x-r.x,e.z-r.z);i>=n||r.fuse>1.55||(n=i,t=r)}if(!t)return;let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i)||1,o=[{x:e.x+r/a*3.5,z:e.z+i/a*3.5},{x:e.x+-i/a*3.3,z:e.z+r/a*3.3},{x:e.x- -i/a*3.3,z:e.z-r/a*3.3}];for(let n of o)if(this.standClear(n.x,n.z,e.y,e.radius)&&!(Math.hypot(n.x-t.x,n.z-t.z)<5.3)){e.evadeX=n.x,e.evadeZ=n.z,e.evadeUntil=this.time+.9,this.nav.delete(e.id);return}}tryAiGrenade(e){if(!e.alive||e.turretId||e.nades<=0||this.time<e.nadeReadyAt||this.time<this.teamNadeReady[e.faction]||e.nadeThink>0)return!1;let t=this.diffFor(e);if(e.nadeThink=(.38+Math.random()*.22)*t.nadeInterval,t.nadeChance<1&&Math.random()>t.nadeChance)return!1;let n=this.pickNadeTarget(e);if(!n)return!1;let r=this.solveNadeLob(e,n.x,n.z);if(!r||!this.nadeLandingSafe(e,r.landX,r.landZ)||!this.nadeLandingSafe(e,n.x,n.z))return!1;--e.nades,e.nadeReadyAt=this.time+ex,this.teamNadeReady[e.faction]=this.time+tx,e.yaw=Math.atan2(n.x-e.x,n.z-e.z);let i=ob(),a=e.x+Math.sin(e.yaw)*.7,o=e.y+1.35,s=e.z+Math.cos(e.yaw)*.7;return i.position.set(a,o,s),this.scene.add(i),this.grenadesLive.push({mesh:i,x:a,y:o,z:s,vx:r.vx,vy:r.vy,vz:r.vz,fuse:r.fuse,spent:!1,ownerId:e.id,faction:e.faction,fromPlayer:!1}),this.nadeThrows+=1,e.kind===`bot`?this.nadeBotThrows+=1:this.nadeCommanderThrows+=1,this.audio.ui(),this.log(`nade`,`${e.label} lobbed a grenade at ${n.reason} near ${n.x.toFixed(1)},${n.z.toFixed(1)}.`),!0}pickNadeTarget(e){let t=this.living().filter(t=>t.faction!==e.faction),n=null;for(let r of t){let i=Math.hypot(r.x-e.x,r.z-e.z);if(i<T8||i>26)continue;let a=t.filter(e=>Math.hypot(e.x-r.x,e.z-r.z)<=4.3);if(a.length<2)continue;let o=a.reduce((e,t)=>e+t.x,0)/a.length,s=a.reduce((e,t)=>e+t.z,0)/a.length,c=Math.hypot(o-e.x,s-e.z);c<T8||c>E8||(!n||a.length>n.count)&&(n={x:o,z:s,reason:`cluster`,count:a.length})}if(n)return n;let r=this.living().find(t=>t.id===e.threatId&&t.faction!==e.faction)??this.scanThreat(e);if(r){let t=Math.hypot(r.x-e.x,r.z-e.z);if((r.turretId||r.crouch||r.combat===`hold`||!this.hasLos(e,r))&&t>=T8&&t<=E8)return{x:r.x,z:r.z,reason:r.turretId?`turret`:`cover`}}for(let t of this.turrets){if(!t.manned||t.disabled>0)continue;let n=this.gunnerOf(t);if(!n||n.faction===e.faction)continue;let r=Math.hypot(t.x-e.x,t.z-e.z);if(r>=T8&&r<=E8)return{x:t.x,z:t.z,reason:`turret`}}return null}solveNadeLob(e,t,n){let r=e.x,i=e.y+1.35,a=e.z,o=this.city.groundHeight(t,n)+.2,s=null,c=1/0;for(let e of[.92,1.12,1.32,1.52,1.72]){let l=(t-r)/e,u=(n-a)/e,d=(o-i)/e+9*e,f=Math.hypot(l,u);if(f<5.5||f>18.5||d<2.4||d>13.5)continue;let p=this.simulateNade(r,i,a,l,d,u,1.95);if(p.blockedEarly)continue;let m=Math.hypot(p.x-t,p.z-n);m>3.3||m>=c||(c=m,s={vx:l,vy:d,vz:u,fuse:1.95,landX:p.x,landZ:p.z})}return s}simulateNade(e,t,n,r,i,a,o){let s=!1,c=1/30,l={x:e,y:t,z:n,vx:r,vy:i,vz:a};for(let t=0;t<o;t+=c)this.stepGrenade(l,c)&&t<.32&&Math.hypot(l.x-e,l.z-n)<2.6&&(s=!0);return{x:l.x,y:l.y,z:l.z,blockedEarly:s}}stepGrenade(e,t){e.vy-=18*t;let n=!1,r=t;for(let t=0;t<4&&r>1e-4;t++){let t=e.x+e.vx*r,i=e.y+e.vy*r,a=e.z+e.vz*r,o=y1(e.x,e.y,e.z,t,i,a,cx,this.city.colliders);if(!o){e.x=t,e.y=i,e.z=a;break}n=!0;let s=Math.max(0,o.t-.002);e.x+=(t-e.x)*s,e.y+=(i-e.y)*s,e.z+=(a-e.z)*s,o.t<=.001&&(e.x+=o.nx*.03,e.y+=o.ny*.03,e.z+=o.nz*.03);let c=e.vx*o.nx+e.vy*o.ny+e.vz*o.nz;if(c<0){e.vx-=1.4*c*o.nx,e.vy-=1.4*c*o.ny,e.vz-=1.4*c*o.nz;let t=e.vx*o.nx+e.vy*o.ny+e.vz*o.nz;e.vx=o.nx*t+(e.vx-o.nx*t)*lx,e.vy=o.ny*t+(e.vy-o.ny*t)*lx,e.vz=o.nz*t+(e.vz-o.nz*t)*lx}r*=Math.max(0,1-o.t)}let i=this.city.groundHeight(e.x,e.z)+cx;return e.y<=i&&(e.y=i,e.vy=Math.abs(e.vy)*.42,e.vx*=.72,e.vz*=.72),n}nadeLandingSafe(e,t,n){let r=5.1499999999999995;if(Math.hypot(e.x-t,e.z-n)<r)return!1;for(let i of this.living())if(i.faction===e.faction&&Math.hypot(i.x-t,i.z-n)<r)return!1;return!0}updateBot(e,t){if(!e.alive)return;e.cooldown=Math.max(0,e.cooldown-t),e.reload>0&&(e.reload-=t,e.reload<=0&&(e.reload=0,e.mag=hr[e.weapon].mag)),e.think-=t,e.aimX=null,e.aimY=null,e.aimZ=null;let n=this.squadOrder&&this.squadIds.has(e.id)?this.squadOrder:null,r=n?null:this.botObjective(e),i=!!(r&&this.insideBaseZone(e.x,e.z,r));if(r&&i&&r.owner!==e.faction)e.holding&&e.holdBase===r.def.id||(e.holding=!0,e.holdBase=r.def.id,this.log(`hold`,`${e.faction===`blue`?`Blue`:`Red`} bot holding ${r.def.name} until a commander captures it.`));else if(e.holding&&(!r||r.def.id!==e.holdBase||r.owner===e.faction)){let t=this.bases.find(t=>t.def.id===e.holdBase);t&&t.owner===e.faction&&this.log(`advance`,`${e.faction===`blue`?`Blue`:`Red`} bot leaving ${t.def.name} after the capture.`),e.holding=!1,e.holdBase=null}if(e.nadeThink-=t,this.driveNadeEvade(e,t,!1)||!n&&e.turretId&&this.updateBotTurretDuty(e,t)||(!n&&this.defendThreatenedBase(e)&&this.clearCombat(e),!n&&this.botTurretBase(e)&&this.updateBotTurretDuty(e,t)))return;let a=!n&&this.defendThreatenedBase(e)||this.time<e.resumeUntil&&this.time-e.lastHurtAt>1.4?null:this.scanThreat(e);if(a&&this.fightFromCover(e,a,t,!1)){this.tryAiGrenade(e);return}if(a&&this.hasLos(e,a)&&(e.yaw=Math.atan2(a.x-e.x,a.z-e.z),Math.hypot(a.x-e.x,a.z-e.z)<hr[e.weapon].range&&this.tryFire(e,e.weapon,!1)),!n&&this.updateBotTurretDuty(e,t))return;let o=this.bestTarget(e),s=o?Math.hypot(o.x-e.x,o.z-e.z):1/0,c=r?this.hostileTurret(e,r):null;if(e.think<=0){e.think=.35+Math.random()*.25,this.flipStrafe(e);let t=e.x,i=e.z,a=!n&&this.teamwork(e)>0?this.aidBase(e):null;if(a)t=a.def.x,i=a.def.z;else if(n){let r=this.squadGoal(e,n,o,s);t=r.x,i=r.z}else if(e.holding&&r){if(o&&s<18&&this.insideBaseZone(o.x,o.z,r,3.5)&&o)t=o.x+e.strafe*1.6,i=o.z;else{let n=this.holdPost(e,r);t=n.x,i=n.z}}else if(o&&s<22&&r&&Math.hypot(r.def.x-e.x,r.def.z-e.z)<26&&!this.pathBlocked(e.x,e.z,o.x,o.z,e.y+.95))t=o.x+e.strafe*2.2,i=o.z;else if(o&&s<28&&!this.hasLos(e,o)){let n=this.flankPoint(e,o);t=n.x,i=n.z}else if(r){let n=this.teamGoal(e,r);t=n?n.x:r.def.x,i=n?n.z:r.def.z}if(!n&&e.nades<=0&&!e.holding&&s>22){let n=this.nearestNadeCrate(e,16);n&&(t=n.def.x,i=n.def.z)}e.goalX=t,e.goalZ=i}let l=e.goalX,u=e.goalZ,d=this.commanderRoute(e);e.goalX=d.x,e.goalZ=d.z,this.steer(e,t,o?.85:1),e.goalX=l,e.goalZ=u,this.unstickBot(e);let f=o&&this.hasLos(e,o)&&s<36;if(f&&o?(e.yaw=Math.atan2(o.x-e.x,o.z-e.z),this.tryFire(e,e.weapon,!1)):c&&this.turretLos(e,c)&&(e.yaw=Math.atan2(c.x-e.x,c.z-e.z),e.aimX=c.x,e.aimY=c.y+eb,e.aimZ=c.z,this.tryFire(e,e.weapon,!1),e.aimX=null,e.aimY=null,e.aimZ=null),!f&&!c&&!e.reload&&this.teamwork(e)>0&&Math.sin(this.time*2.3+e.id)>-.2){let t=this.suppressTarget(e);t&&!this.pathBlocked(e.x,e.z,t.x,t.z,e.y+.95)&&(e.yaw=Math.atan2(t.x-e.x,t.z-e.z),e.aimX=t.x,e.aimY=e.y+1,e.aimZ=t.z,this.tryFire(e,e.weapon,!1),e.aimX=null,e.aimY=null,e.aimZ=null)}this.aidHeal(e,t),this.tryAiGrenade(e),this.botNadePickup(e)}aiding=new Set;aidBase(e){if(e.hp<e.maxHp*.35?this.aiding.add(e.id):e.hp>=e.maxHp*.8&&this.aiding.delete(e.id),!this.aiding.has(e.id)||this.time-e.lastHurtAt<1.2&&e.combat)return null;let t=null,n=1/0;for(let r of this.friendlyBases(e.faction)){let i=Math.hypot(r.def.x-e.x,r.def.z-e.z);i<n&&(n=i,t=r)}return t}aidHeal(e,t){!this.aiding.has(e.id)||this.teamwork(e)<=0||this.time-e.lastHurtAt<1.5||this.bases.find(t=>t.owner===e.faction&&this.insideBaseZone(e.x,e.z,t,0))&&(e.hp=Math.min(e.maxHp,e.hp+sx*t))}nearestNadeCrate(e,t){let n=null,r=t;for(let t of this.pickups){if(!t.ready||t.def.kind!==`grenade`||t.def.y&&t.def.y>1.2)continue;let i=Math.hypot(t.def.x-e.x,t.def.z-e.z);i<r&&(r=i,n=t)}return n}botNadePickup(e){if(!(e.nades>=ox))for(let t of this.pickups)t.ready&&t.def.kind===`grenade`&&(t.def.y&&t.def.y>1.2||Math.hypot(t.def.x-e.x,t.def.z-e.z)>1.35||(t.ready=!1,t.timer=24,t.mesh.visible=!1,e.nades=Math.min(ox,e.nades+2),this.log(`pickup`,`${e.label} grabbed grenade at ${t.def.x.toFixed(0)},${t.def.z.toFixed(0)}.`)))}teamwork(e){return this.spectator()?0:e.faction===`red`?this.diffFor(e).teamwork:e.kind===`bot`?i[this.difficulty].teamwork:0}planTeams(){this.nextPlan=this.time+2.5,this.roles.clear(),this.focusCount.clear();for(let e of[`blue`,`red`]){let t=this.bots.filter(t=>t.alive&&t.faction===e&&!t.turretId&&!(e===`blue`&&this.squadIds.has(t.id)));if(!t.length||this.teamwork(t[0])<=0)continue;for(let e of t)e.combat&&e.threatId&&this.focusCount.set(e.threatId,(this.focusCount.get(e.threatId)??0)+1);let n=new Set(t),r=this.bases.filter(t=>t.owner===e).map(t=>{let n=t.contested||this.baseHasEnemy(t,e);return{b:t,need:n?3:this.frontLine(t)?t.def.home?1:2:0,threatened:n}}).filter(e=>e.need>0).sort((e,t)=>Number(t.threatened)-Number(e.threatened)),i=Math.floor(t.length/2)+ +!!r.some(e=>e.threatened);for(let e of r){let t=[...n].sort((t,n)=>Math.hypot(t.x-e.b.def.x,t.z-e.b.def.z)-Math.hypot(n.x-e.b.def.x,n.z-e.b.def.z));for(let r of t.slice(0,Math.min(e.need,i)))Math.hypot(r.x-e.b.def.x,r.z-e.b.def.z)>90||(this.roles.set(r.id,{role:`defend`,base:e.b.def.id,squad:-1}),n.delete(r),--i)}let a=this.bases.find(t=>t.def.home===(e===`blue`?`red`:`blue`)),o=this.bases.filter(t=>t.owner!==e&&!t.locked);if(!o.length&&a&&(o=[a]),!o.length)continue;let s=[...n].sort((e,t)=>e.id-t.id);s.forEach((t,n)=>{let r=Math.floor(n/3),i=s.slice(r*3,r*3+3),a=i.reduce((e,t)=>e+t.x,0)/i.length,c=i.reduce((e,t)=>e+t.z,0)/i.length,l=[...o].sort((e,t)=>Math.hypot(e.def.x-a,e.def.z-c)-Math.hypot(t.def.x-a,t.def.z-c)),u=l[r%l.length];this.roles.set(t.id,{role:`attack`,base:u.def.id,squad:r+(e===`red`?100:0)})})}}roleGoal(e){let t=this.roles.get(e.id);if(!t)return null;let n=this.bases.find(e=>e.def.id===t.base);if(!n)return null;if(t.role===`defend`)return this.holdPost(e,n);let r=this.bots.filter(n=>n.alive&&n!==e&&this.roles.get(n.id)?.squad===t.squad&&this.roles.get(n.id)?.base===t.base),i=Math.hypot(n.def.x-e.x,n.def.z-e.z);if(r.length){let t=r.reduce((e,t)=>e+t.x,0)/r.length,a=r.reduce((e,t)=>e+t.z,0)/r.length;if(Math.hypot(n.def.x-t,n.def.z-a)>i&&Math.hypot(t-e.x,a-e.z)>18&&i>n.def.radius+10)return{x:t,z:a}}let a=Math.floor(this.time/5)%2;if(r.length>0&&e.id%2===a&&i<46){let t=e.x-n.def.x,r=e.z-n.def.z,i=Math.hypot(t,r)||1,a=n.def.radius+12;return i<=a+4?{x:e.x,z:e.z}:{x:n.def.x+t/i*a,z:n.def.z+r/i*a}}return this.flankWaypoint(e,n,this.teamwork(e))??{x:n.def.x,z:n.def.z}}suppressTarget(e){let t=this.roles.get(e.id);if(!t||t.role!==`attack`)return null;let n=this.bases.find(e=>e.def.id===t.base);if(!n||n.owner===e.faction)return null;let r=Math.floor(this.time/5)%2;if(e.id%2!==r)return null;let i=Math.hypot(n.def.x-e.x,n.def.z-e.z);return i>hr[e.weapon].range*.9||i<n.def.radius+4?null:{x:n.def.x,z:n.def.z}}rallyBase(e,t=70){let n=null,r=t;for(let t of this.bases){let i=this.rally.get(t.def.id),a=e.faction,o=t.owner===a&&(t.contested||this.baseHasEnemy(t,a)),s=!!(i&&i.loser===a&&i.until>this.time&&t.owner!==a&&!t.locked);if(!o&&!s)continue;let c=Math.hypot(t.def.x-e.x,t.def.z-e.z);c<r&&(r=c,n=t)}return n}rallyGoal(e,t){let n=e.x-t.def.x,r=e.z-t.def.z,i=Math.hypot(n,r)||1,a=t.def.radius+9,o={x:t.def.x+n/i*a,z:t.def.z+r/i*a};if(i<=a+3)return{x:t.def.x,z:t.def.z};let s=this.bots.filter(n=>n.alive&&n.faction===e.faction&&!n.holding&&Math.hypot(n.x-t.def.x,n.z-t.def.z)<70),c=s.filter(e=>Math.hypot(e.x-o.x,e.z-o.z)<14).length,l=Math.min(3,Math.max(1,Math.ceil(s.length*.5))),u=this.time-(this.rally.get(t.def.id)?.since??this.time)>10;return c>=l||u?{x:t.def.x,z:t.def.z}:o}escortGoal(e){let t=this.commander;if(!t?.alive||t.faction!==e.faction||t.turretId||Math.hypot(t.x-e.x,t.z-e.z)>30)return null;let n=this.living().find(n=>n.faction!==e.faction&&Math.hypot(n.x-t.x,n.z-t.z)<20);if(n)return{x:n.x+e.strafe*2,z:n.z};let r=t.goalX-t.x,i=t.goalZ-t.z,a=Math.hypot(r,i);if(a<6)return null;let o=r/a,s=i/a,c=e.id%2==0?1:-1,l=3+e.id%3*2;return{x:t.x+o*l-s*c*4.5,z:t.z+s*l+o*c*4.5}}flankWaypoint(e,t,n){if(Math.floor(e.id/2)%Math.max(2,Math.round(4-n*1.5))!==0)return null;let r=this.flankGoal.get(e.id);if(r){if(r.until>this.time&&Math.hypot(r.x-e.x,r.z-e.z)>4)return r;if(this.flankGoal.delete(e.id),r.until>this.time)return null}let i=e.x,a=e.z,o=t.def.x-i,s=t.def.z-a,c=Math.hypot(o,s);if(c<30)return null;let l=Math.floor(e.id/2)%2==0,u=null,d=1/0;for(let e of this.city.waypoints){let t=e.x-i,n=e.z-a,r=(t*o+n*s)/(c*c);if(r<.25||r>.8)continue;let f=(o*n-s*t)/c;if(Math.abs(f)<11||Math.abs(f)>40)continue;let p=Math.abs(f)+(f>0===l?0:25)+Math.abs(r-.5)*10;p<d&&(d=p,u={x:e.x,z:e.z})}if(!u)return null;let f={...u,until:this.time+14};return this.flankGoal.set(e.id,f),f}teamGoal(e,t){let n=this.teamwork(e);if(n<=0||e.holding)return null;let r=this.rallyBase(e);return r?this.rallyGoal(e,r):(n>=1?this.escortGoal(e):null)||this.roleGoal(e)||(t?this.flankWaypoint(e,t,n):null)}frontLine(e){let t=this.bases.filter(t=>t!==e);if(!t.length)return!1;let n=t=>Math.hypot(t.def.x-e.def.x,t.def.z-e.def.z),r=Math.min(...t.map(n));return t.some(t=>n(t)<=r*1.4&&t.owner!==e.owner)}watchTurretBase(e){if(this.teamwork(e)<=0)return null;let t=this.bases.find(t=>t.owner===e.faction&&this.insideBaseZone(e.x,e.z,t,1.2));if(!t||!this.frontLine(t))return null;if(e.turretId){let n=this.turrets.find(t=>t.id===e.turretId);return n&&n.baseId===t.def.id?t:null}return this.turrets.some(e=>e.baseId===t.def.id&&e.manned)?null:this.bots.filter(n=>n.alive&&n.faction===e.faction&&!n.holding&&!n.turretId&&this.insideBaseZone(n.x,n.z,t,1.2)).reduce((e,t)=>!e||t.id<e.id?t:e,null)?.id===e.id?t:null}botObjective(e){let t=e.faction===`blue`?`red`:`blue`,n=this.bases.find(e=>e.def.home===t),r=this.bases.filter(t=>t.owner!==e.faction);if(n?.locked){let e=r.filter(e=>!e.locked);e.length&&(r=e)}let i=r.find(t=>t.def.id===e.objectiveId);if(i)return i;r.sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z));let a=r[0]??null;return e.objectiveId=a?.def.id??null,a}insideBaseZone(e,t,n,r=0){let i=this.city.forts.find(e=>e.baseId===n.def.id);return i&&Math.abs(e-i.x)<=i.halfX+r&&Math.abs(t-i.z)<=i.halfZ+r?!0:Math.hypot(e-n.def.x,t-n.def.z)<=n.def.radius+r}holdPost(e,t){let n=e.id%3*2.1+(e.faction===`blue`?.4:1.2),r=Math.max(1.4,t.def.radius*.42);return{x:t.def.x+Math.cos(n)*r,z:t.def.z+Math.sin(n)*r}}hostileTurret(e,t){let n=null,r=28;for(let i of this.turrets){if(i.baseId!==t.def.id||i.disabled>0||i.owner!==`blue`&&i.owner!==`red`||i.owner===e.faction)continue;let a=Math.hypot(i.x-e.x,i.z-e.z);a<r&&(r=a,n=i)}return n}turretLos(e,t){return!x1(e.x,e.y+1.3,e.z,t.x,t.y+eb,t.z,this.city.colliders)}pathBlocked(e,t,n,r,i=.95){return this.stairLeg(e,t,n,r)?!1:this.crossesForeignFort(e,t,n,r)||this.startsInsidePad(e,t,n,r,i)||i<2.6&&this.city.shells.some(i=>g0(e,t,n,r,i))?!0:x1(e,i,t,n,i,r,this.city.colliders,.42)}startsInsidePad(e,t,n,r,i){for(let a of f1(this.city.colliders,e-.5,e+.5,t-.5,t+.5)){if(i<a.minY-.2||i>a.maxY+.2||!(e>a.minX-.42&&e<a.maxX+.42&&t>a.minZ-.42&&t<a.maxZ+.42))continue;let o=Math.hypot(e-Math.max(a.minX,Math.min(e,a.maxX)),t-Math.max(a.minZ,Math.min(t,a.maxZ)));if(Math.hypot(n-Math.max(a.minX,Math.min(n,a.maxX)),r-Math.max(a.minZ,Math.min(r,a.maxZ)))+.04<o)return!0}return!1}crossesForeignFort(e,t,n,r){for(let i of this.city.forts){let a=(e,t)=>Math.abs(e-i.x)<i.halfX-.15&&Math.abs(t-i.z)<i.halfZ-.15;if(!(a(e,t)||a(n,r)))for(let i=1;i<=6;i++){let o=i/7;if(a(e+(n-e)*o,t+(r-t)*o))return!0}}return!1}stairLeg(e,t,n,r){for(let i of this.city.forts){let a=Math.abs(e-i.x)<i.halfX+3.2&&Math.abs(t-i.z)<i.halfZ+3.2,o=Math.abs(n-i.x)<i.halfX+3.2&&Math.abs(r-i.z)<i.halfZ+3.2;if(a||o)for(let a of i.corners){let i=(e-a.stairX)**2+(t-a.stairZ)**2<1.3225,o=(n-a.stairX)**2+(r-a.stairZ)**2<1.3225,s=(e-a.deckX)**2+(t-a.deckZ)**2<1.3225||(e-a.x)**2+(t-a.z)**2<1.44,c=(n-a.deckX)**2+(r-a.deckZ)**2<1.3225||(n-a.x)**2+(r-a.z)**2<1.44;if(i&&c||o&&s||i&&o)return!0}}return!1}elevated(e,t){return this.city.groundHeight(e,t)>1.2}towerAt(e,t,n){for(let r of this.city.forts)for(let i of r.corners)if(!(Math.abs(n-i.y)>.7)&&(Math.hypot(e-i.x,t-i.z)<1.7||Math.hypot(e-i.deckX,t-i.deckZ)<1.1))return i;return null}towerNear(e,t){for(let n of this.city.forts)for(let r of n.corners)if(Math.hypot(e-r.deckX,t-r.deckZ)<.9||Math.hypot(e-r.stairX,t-r.stairZ)<.9)return r;return null}fortAt(e,t,n=.35){return this.city.forts.find(r=>Math.abs(e-r.x)<r.halfX-n&&Math.abs(t-r.z)<r.halfZ-n)??null}gateOpen(e){let t=this.city.half-1.8;return Math.abs(e.ox)<t&&Math.abs(e.oz)<t}pickGate(e,t,n,r,i,a,o=.95,s=!1,c){let l=`${e.baseId}:${+!!a}:${Math.round(t)}:${Math.round(n)}:${Math.round(r)}:${Math.round(i)}:${+!!s}`;if(c!=null){let e=this.gatePick.get(c);if(e&&e.key===l&&this.time-e.t<.7)return e.gate}let u=e.gates.find(e=>this.gateOpen(e))??e.gates[0],d=1/0;for(let s of e.gates){if(!this.gateOpen(s))continue;let e=a?s.ix:s.ox,c=a?s.iz:s.oz;if(!this.standClear(e,c,o>1.2?o:0,.42))continue;let l=Math.hypot(e-t,c-n),f=this.pathBlocked(t,n,e,c,o),p=a&&this.pathBlocked(s.ox,s.oz,r,i,o),m=(f||p?18:0)+l*.15+(a?Math.hypot(s.ox-r,s.oz-i)+Math.hypot(s.ix-t,s.iz-n)*.35:Math.hypot(s.ox-t,s.oz-n)+Math.hypot(s.ix-r,s.iz-i)*.2);m<d&&(d=m,u=s)}return c!=null&&this.gatePick.set(c,{key:l,t:this.time,gate:u}),u}ensureRouteGraph(){let e=`${this.city.colliders.length}:fort`;if(this.routeGraph?.key===e)return;let t=this.city.waypoints,n=t.map(()=>[]),r=t.map(()=>[]);for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let a=Math.hypot(t[e].x-t[i].x,t[e].z-t[i].z);if(a<1.15||a>26)continue;let o=this.city.groundHeight(t[e].x,t[e].z)>.25,s=this.city.groundHeight(t[i].x,t[i].z)>.25;this.pathBlocked(t[e].x,t[e].z,t[i].x,t[i].z,o||s?3.7:.95)||(r[e].push(i),r[i].push(e),!o&&!s&&(n[e].push(i),n[i].push(e)))}this.routeGraph={key:e,nodes:t,ground:n,high:r}}walkPath(e,t,n,r,i,a){if(!this.pathBlocked(e,t,n,r,i))return[];this.ensureRouteGraph();let o=this.routeGraph,s=this.elevated(n,r),c=a||s?o.high:o.ground,l=o.nodes,u=this.fortAt(e,t,-.4),d=this.fortAt(n,r,-.8)??this.city.forts.find(e=>e.gates.some(e=>Math.hypot(n-e.ox,r-e.oz)<1.3||Math.hypot(n-e.x,r-e.z)<1.3))??null,f=l.map(e=>{let t=this.city.groundHeight(e.x,e.z)>.25;if(!(a||s)&&t)return!1;let n=this.fortAt(e.x,e.z,-.2);return!(n&&n!==u&&n!==d)}),p=l.map(()=>1/0),m=l.map(()=>-1),h=l.map(()=>!1);for(let n=0;n<l.length;n++){if(!f[n])continue;let r=Math.hypot(l[n].x-e,l[n].z-t);r<.35||r>26||this.pathBlocked(e,t,l[n].x,l[n].z,i)||(p[n]=r)}let g=1/0,_=-1;for(let e=0;e<l.length;e++){let e=-1,t=1/0;for(let n=0;n<l.length;n++)f[n]&&!h[n]&&p[n]<t&&(e=n,t=p[n]);if(e<0)break;h[e]=!0;let a=Math.hypot(n-l[e].x,r-l[e].z);(a<=1.15||a<=26&&!this.pathBlocked(l[e].x,l[e].z,n,r,i))&&t+a<g&&(g=t+a,_=e);for(let n of c[e]){if(!f[n]||h[n])continue;let r=Math.hypot(l[n].x-l[e].x,l[n].z-l[e].z);t+r<p[n]&&(p[n]=t+r,m[n]=e)}}if(_<0){let i=-1,a=Math.hypot(n-e,r-t)-.8;for(let e=0;e<l.length;e++){if(!f[e]||!Number.isFinite(p[e]))continue;let t=Math.hypot(n-l[e].x,r-l[e].z);t<a&&(a=t,i=e)}if(i<0)return[];_=i}let v=[],y=_;for(;y>=0;)v.push({x:l[y].x,z:l[y].z}),y=m[y];return v.reverse(),v}buildUnitSteps(e,t,n){let r=[],i=this.towerAt(e.x,e.z,e.y);i&&Math.hypot(t-i.deckX,n-i.deckZ)>1.1&&r.push({x:i.deckX,z:i.deckZ},{x:i.stairX,z:i.stairZ});let a=this.towerNear(t,n),o=!!(a&&(Math.hypot(t-a.deckX,n-a.deckZ)<1.05||Math.hypot(t-a.x,n-a.z)<1.25));a&&o&&e.y<a.y-.45&&i!==a&&r.push({x:a.stairX,z:a.stairZ},{x:a.deckX,z:a.deckZ});let s=this.fortAt(e.x,e.z,.2),c=this.city.forts.find(e=>Math.hypot(t-e.x,n-e.z)<Math.max(2.4,Math.min(e.halfX,e.halfZ)-.4))??this.fortAt(t,n,.1),l=this.city.groundHeight(e.x,e.z)>.45,u=e.y+.95;if(s&&s!==c){let i=this.pickGate(s,e.x,e.z,t,n,!0,u,l,e.id);r.push({x:i.ix,z:i.iz},{x:i.x,z:i.z},{x:i.ox,z:i.oz})}let d=r[r.length-1]??{x:e.x,z:e.z};if(c&&s!==c){let i=this.pickGate(c,d.x,d.z,t,n,!1,u,l,e.id);this.appendRoute(r,i.ox,i.oz,u),this.appendRoute(r,i.x,i.z,u),this.appendRoute(r,i.ix,i.iz,u),this.appendRoute(r,t,n,u)}else Math.hypot(t-d.x,n-d.z)>1.2&&this.appendRoute(r,t,n,u);this.appendRoute(r,t,n,u);let f=[];for(let e of r){let t=f[f.length-1];t&&Math.hypot(e.x-t.x,e.z-t.z)<.35||f.push(e)}return f}appendRoute(e,t,n,r){let i=e[e.length-1];if(!i){e.push({x:t,z:n});return}if(Math.hypot(t-i.x,n-i.z)<.35)return;let a=this.city.groundHeight(i.x,i.z)>.25||this.city.groundHeight(t,n)>.25,o=a?Math.max(r,3.75):.95;this.pathBlocked(i.x,i.z,t,n,o)&&e.push(...this.walkPath(i.x,i.z,t,n,o,a));let s=e[e.length-1]??i;this.pathBlocked(s.x,s.z,t,n,o)&&Math.hypot(t-s.x,n-s.z)>1.2&&(e.push(...this.walkPath(s.x,s.z,t,n,o,this.city.groundHeight(s.x,s.z)>.25)),s=e[e.length-1]??s),Math.hypot(t-s.x,n-s.z)<.35||(!this.pathBlocked(s.x,s.z,t,n,o)||Math.hypot(t-s.x,n-s.z)<=1.2)&&e.push({x:t,z:n})}flipStrafe(e,t=!1){let n=this.strafeFlipAt.get(e.id)??-10;!t&&this.time-n<.9||(this.strafeFlipAt.set(e.id,this.time),e.strafe*=-1)}unstickBot(e){if(this.aiFrozen)return;if(e.turretId||this.aiTravel.busy(e.id)||Math.hypot(e.goalX-e.x,e.goalZ-e.z)<1.35){this.stuckAnchor.set(e.id,{x:e.x,z:e.z,t:this.time}),this.stuckStreak.delete(e.id);return}let t=this.stuckAnchor.get(e.id);if(!t||Math.hypot(e.x-t.x,e.z-t.z)>1.15){this.stuckAnchor.set(e.id,{x:e.x,z:e.z,t:this.time}),this.stuckStreak.delete(e.id);return}if(this.time-t.t<.95)return;let n=(this.stuckStreak.get(e.id)??0)+1;this.stuckStreak.set(e.id,n),this.nav.delete(e.id),this.sidestep(e),Math.hypot(e.x-t.x,e.z-t.z)<.7&&this.sidestep(e,2.1),Math.hypot(e.x-t.x,e.z-t.z)<1.15&&this.rescueStuck(e),n>=2&&this.repickRoute(e,n),this.stuckAnchor.set(e.id,{x:e.x,z:e.z,t:this.time})}repickRoute(e,t){if(this.nav.delete(e.id),this.ladderIntent.delete(e.id),this.aiWalk.delete(e.id),this.flipStrafe(e,!0),e.think=0,!(e.holding||e.turretId)){if(e.y>6&&this.city.dropPoints.length&&t>=3&&!this.aiTravel.busy(e.id)){let t=this.chooseDeckExit(e);if(t){this.aiWalk.set(e.id,{...t,t:t.fetch?this.time:this.time-100}),this.log(`stuck`,`${e.label} stuck on a crane deck; ${t.fetch?`fetching a parachute`:`forcing a ${t.kind===`zip`?`zipline`:`parachute`} exit`}.`);return}}if(e.kind===`bot`&&t>=3){let t=this.bases.filter(t=>t.owner!==e.faction&&t.def.id!==e.objectiveId).sort((t,n)=>Math.hypot(t.def.x-e.x,t.def.z-e.z)-Math.hypot(n.def.x-e.x,n.def.z-e.z));t.length&&(e.objectiveId=t[0].def.id)}}}rescueStuck(e){if(e.holding||e.turretId||(e.combat===`hold`||e.combat===`peek`)&&(Math.hypot(e.x-e.coverX,e.z-e.coverZ)<1.45||Math.hypot(e.x-e.peekX,e.z-e.peekZ)<1.45)||Math.hypot(e.goalX-e.x,e.goalZ-e.z)<1.3)return;let t=e.x,n=e.z,r=1/0,i=e.crouch?1.2:e.height,a=Math.hypot(e.goalX-e.x,e.goalZ-e.z);for(let o of this.city.waypoints){let s=Math.hypot(o.x-e.x,o.z-e.z);if(s<1.2||s>7.2)continue;let c=g1(o.x,o.z,e.radius,this.city.colliders,e.y,i);if(Math.hypot(c.x-o.x,c.z-o.z)>.22)continue;let l=!this.pathBlocked(e.x,e.z,c.x,c.z,e.y+.95);if(!l)continue;let u=Math.hypot(e.goalX-c.x,e.goalZ-c.z),d=u+s*.15+(l?0:1.4)+(u>a+1.5?3:0);d<r&&(r=d,t=c.x,n=c.z)}if(t===e.x&&n===e.z)for(let r of[2.4,3.6,4.8]){for(let o=0;o<16;o++){let s=o/16*Math.PI*2+e.id*.19,c=e.x+Math.cos(s)*r,l=e.z+Math.sin(s)*r,u=g1(c,l,e.radius,this.city.colliders,e.y,i);if(!(Math.hypot(u.x-c,u.z-l)>.2)&&!(this.pathBlocked(e.x,e.z,u.x,u.z,e.y+.95)&&r>2.6)&&!(Math.hypot(e.goalX-u.x,e.goalZ-u.z)+.4>=a)){t=u.x,n=u.z;break}}if(t!==e.x||n!==e.z)break}if(t===e.x&&n===e.z)return;e.x=t,e.z=n;let o=this.supportHeight(e.x,e.z,e.y);Math.abs(o-e.y)<=.5&&(e.y=o),this.place(e)}sidestep(e,t=1.2){let n=e.goalX,r=e.goalZ,i=e.x,a=e.z,o=Math.hypot(n-e.x,r-e.z),s=e.crouch?1.2:e.height;for(let c=0;c<12;c++){let l=c/12*Math.PI*2+e.id*.17,u=e.x+Math.cos(l)*t,d=e.z+Math.sin(l)*t,f=g1(u,d,e.radius,this.city.colliders,e.y,s);if(Math.hypot(f.x-u,f.z-d)>.18||this.pathBlocked(e.x,e.z,f.x,f.z,e.y+.95))continue;let p=Math.hypot(n-f.x,r-f.z);p+.05<o&&(o=p,i=f.x,a=f.z)}if(i===e.x&&a===e.z){let o=1/0;for(let c=0;c<16;c++){let l=c/16*Math.PI*2+e.id*.11,u=e.x+Math.cos(l)*Math.max(t,1.6),d=e.z+Math.sin(l)*Math.max(t,1.6),f=g1(u,d,e.radius,this.city.colliders,e.y,s);if(Math.hypot(f.x-u,f.z-d)>.18||this.pathBlocked(e.x,e.z,f.x,f.z,e.y+.95))continue;let p=Math.hypot(n-f.x,r-f.z);p<o&&(o=p,i=f.x,a=f.z)}}if(i===e.x&&a===e.z)return;e.x=i,e.z=a;let c=this.supportHeight(e.x,e.z,e.y);Math.abs(c-e.y)<=.5&&(e.y=c),this.place(e)}buildCommanderSteps(e){return this.buildUnitSteps(e,e.goalX,e.goalZ)}fortApproach(e){let t=this.city.forts.find(t=>Math.hypot(e.goalX-t.x,e.goalZ-t.z)<Math.max(2.4,Math.min(t.halfX,t.halfZ)-.4))??this.fortAt(e.goalX,e.goalZ,.1),n=this.fortAt(e.x,e.z,.15);if(n&&n!==t){let t=this.pickGate(n,e.x,e.z,e.goalX,e.goalZ,!0,e.y+.95,e.y>.45,e.id),r=Math.hypot(e.x-t.x,e.z-t.z),i=Math.hypot(e.x-t.ix,e.z-t.iz);return r>2.4&&i>1.15&&this.standClear(t.ix,t.iz,e.y,e.radius)?{x:t.ix,z:t.iz}:this.standClear(t.ox,t.oz,e.y,e.radius)?{x:t.ox,z:t.oz}:{x:t.x,z:t.z}}if(!t||n===t)return null;let r=this.pickGate(t,e.x,e.z,e.goalX,e.goalZ,!1,e.y+.95,e.y>.45,e.id);if(!this.standClear(r.ox,r.oz,e.y,e.radius))return null;let i=Math.hypot(e.x-r.ox,e.z-r.oz),a=Math.hypot(e.x-r.x,e.z-r.z),o=Math.hypot(e.x-r.ix,e.z-r.iz);if(a<=1.35||o+.2<i)return this.standClear(r.ix,r.iz,e.y,e.radius)?{x:r.ix,z:r.iz}:{x:r.x,z:r.z};if(i<=1.2)return null;let s=Math.abs(e.x-t.x)<t.halfX+5.5&&Math.abs(e.z-t.z)<t.halfZ+5.5,c=this.pathBlocked(e.x,e.z,e.goalX,e.goalZ,e.y+.95);return!s&&!c?null:{x:r.ox,z:r.oz}}commanderRoute(e){this.redirectElevatedGoal(e);let t=this.fortApproach(e);if(t)return t;let n=this.nav.get(e.id),r=!n||Math.hypot(n.goalX-e.goalX,n.goalZ-e.goalZ)>.4,i=n?.steps[n.index],a=i?Math.hypot(i.x-e.x,i.z-e.z):0,o=!!(i&&a>1.6&&this.pathBlocked(e.x,e.z,i.x,i.z,e.y+.95)),s=!!(n&&o&&this.time-n.t>.55);(r||s||!n)&&this.nav.set(e.id,{goalX:e.goalX,goalZ:e.goalZ,steps:this.buildCommanderSteps(e),index:0,t:this.time});let c=this.nav.get(e.id);for(;c.index<c.steps.length-1&&Math.hypot(c.steps[c.index].x-e.x,c.steps[c.index].z-e.z)<1.35;)c.index+=1;for(;c.index<c.steps.length-1;){let t=c.steps[c.index],n=c.steps[c.index+1],r=(t.x-e.x)*(n.x-t.x)+(t.z-e.z)*(n.z-t.z)<0,i=Math.hypot(t.x-e.x,t.z-e.z),a=Math.hypot(n.x-e.x,n.z-e.z);if(r&&a+.2<i&&!this.pathBlocked(e.x,e.z,n.x,n.z,e.y+.95))c.index+=1;else break}return c.steps[c.index]??{x:e.goalX,z:e.goalZ}}steerCommander(e,t){if(this.aiFrozen)return;let n=this.commanderRoute(e),r=e.goalX,i=e.goalZ;e.goalX=n.x,e.goalZ=n.z;let a=e.x,o=e.z;if(this.steer(e,t,1),Math.hypot(e.x-a,e.z-o)<e.speed*t*.2){let r=e.speed*t,i=n.x-a,s=n.z-o,c=Math.atan2(i,s),l=e.x,u=e.z,d=Math.hypot(n.x-e.x,n.z-e.z);for(let t of[.6,-.6,1.2,-1.2,1.8,-1.8,2.4,-2.4]){e.x=a,e.z=o;let i=c+t;this.moveActor(e,Math.sin(i)*r,Math.cos(i)*r);let s=Math.hypot(n.x-e.x,n.z-e.z);Math.hypot(e.x-a,e.z-o)>r*.25&&s<d&&(d=s,l=e.x,u=e.z)}e.x=l,e.z=u;let f=this.supportHeight(e.x,e.z,e.y);Math.abs(f-e.y)<=.5&&(e.y=f),this.place(e)}if(e.goalX=r,e.goalZ=i,Math.hypot(r-e.x,i-e.z)<1.35){this.progress.set(e.id,{x:e.x,z:e.z,t:this.time});return}let s=this.progress.get(e.id);!s||Math.hypot(e.x-s.x,e.z-s.z)>.9?this.progress.set(e.id,{x:e.x,z:e.z,t:this.time}):this.time-s.t<1.5||(this.nav.delete(e.id),this.sidestep(e),this.progress.set(e.id,{x:e.x,z:e.z,t:this.time}))}redirectElevatedGoal(e){if(!(!this.city.craneRoutes.length||e.y>2||this.aiTravel.busy(e.id)))for(let t of this.city.craneRoutes){let n=this.bases.find(e=>e.def.id===t.baseId);if(n&&n.owner!==e.faction&&Math.hypot(e.goalX-n.def.x,e.goalZ-n.def.z)<n.def.radius+2.5){e.goalX=t.approachX,e.goalZ=t.approachZ,this.ladderIntent.set(e.id,{baseId:t.baseId,t:this.time});return}}}driveTraversal(e,t){if(this.inTravelSteer||!this.city.craneRoutes.length&&!this.city.dropPoints.length)return!1;this.aiKitChecked.has(e.id)||(this.aiKitChecked.add(e.id),e.y>6&&this.city.chuteStations.length&&this.aiChutes.add(e.id)),e.y>6&&!this.aiChutes.has(e.id)&&this.atChuteStation(e)&&this.aiChutes.add(e.id);let n=this.aiTravel.advance(e.id,t);if(n)return e.x=n.x,e.y=n.y,e.z=n.z,n.done&&(this.aiTravel.hold(e.id,this.time+(n.kind===`ladder`?.5:2.2)),this.aiWalk.delete(e.id),n.kind===`zip`?this.aiHops.set(e.id,(this.aiHops.get(e.id)??0)+1):n.kind===`chute`&&this.aiHops.set(e.id,0)),this.place(e),!0;if(!this.aiTravel.ready(e.id,this.time))return!1;if(e.y>6){let n=this.bases.find(t=>(t.def.y??0)>6&&Math.hypot(e.x-t.def.x,e.z-t.def.z)<t.def.radius+1.5);if(n&&n.owner!==e.faction&&!this.aiWalk.has(e.id))return!1;let r=this.aiWalk.get(e.id);if(!r){if(!(r=this.chooseDeckExit(e)??void 0))return!1;this.aiWalk.set(e.id,r)}if(r.fetch&&(this.atChuteStation(e)&&this.aiChutes.add(e.id),this.aiChutes.has(e.id)||this.time-r.t>8))return this.aiWalk.delete(e.id),!1;if(!r.fetch&&(Math.hypot(r.x-e.x,r.z-e.z)<1||this.time-r.t>6))return this.launchFromDeck(e,r),this.aiTravel.busy(e.id);let i=e.goalX,a=e.goalZ;return e.goalX=r.x,e.goalZ=r.z,this.inTravelSteer=!0,this.steer(e,t,1.15),this.inTravelSteer=!1,e.goalX=i,e.goalZ=a,!0}let r=this.ladderIntent.get(e.id);if(e.y<2&&r&&this.time-r.t<.8){let t=this.city.craneRoutes.find(e=>e.baseId===r.baseId);if(t&&Math.hypot(e.x-t.approachX,e.z-t.approachZ)<1.6)return this.aiTravel.startLadder(e.id,[{x:e.x,y:e.y,z:e.z},...t.path]),this.ladderIntent.delete(e.id),!0}return!1}atChuteStation(e){return this.city.chuteStations.some(t=>Math.abs(t.y-e.y)<1.5&&Math.hypot(t.x-e.x,t.z-e.z)<1.9)}chooseDeckExit(e){let t=this.aiHops.get(e.id)??0,n=(e.id*37+Math.floor(this.time/3))%100,r=null,i=18;for(let t of this.city.zipStations){if(Math.abs(t.y-e.y)>1.5)continue;let n=Math.hypot(t.x-e.x,t.z-e.z);n<i&&(i=n,r=t)}let a=this.aiChutes.has(e.id);if(r&&a&&t<1&&n<45)return{x:r.x,z:r.z,t:this.time,kind:`zip`,station:r};if(!a){let t=null,n=40;for(let r of this.city.chuteStations){if(Math.abs(r.y-e.y)>1.5)continue;let i=Math.hypot(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r)}return t?{x:t.x,z:t.z,t:this.time,kind:`chute`,fetch:!0}:r?{x:r.x,z:r.z,t:this.time,kind:`zip`,station:r}:null}let o=-1,s=40;if(this.city.dropPoints.forEach((t,n)=>{if(Math.abs(t.y-e.y)>1.5)return;let r=Math.hypot(t.x-e.x,t.z-e.z);r<s&&(s=r,o=n)}),o<0)return null;let c=this.city.dropPoints[o];return{x:c.x,z:c.z,t:this.time,kind:`chute`,dp:o}}launchFromDeck(e,t){if(t.kind===`zip`&&t.station){let n=this.city.zips.find(e=>e.id===t.station.zipId),r=this.city.zipStations.find(e=>e.zipId===t.station.zipId&&e.end!==t.station.end);if(n&&r){let i=t.station.end===`a`,a={x:i?n.ax:n.bx,y:(i?n.ay:n.by)-1.7,z:i?n.az:n.bz},o={x:i?n.bx:n.ax,y:(i?n.by:n.ay)-1.7,z:i?n.bz:n.az};this.aiTravel.startZip(e.id,[{x:e.x,y:e.y,z:e.z},a,o,{x:r.x,y:r.y,z:r.z}]);return}}let n=t.dp===void 0?null:this.city.dropPoints[t.dp];if(!n||!this.aiChutes.has(e.id)){this.aiWalk.delete(e.id);return}let r=this.bases.filter(t=>t.owner!==e.faction),i=n.landings.map(e=>({l:e,d:Math.min(...r.map(t=>Math.hypot(t.def.x-e.x,t.def.z-e.z)),999)})).sort((e,t)=>e.d-t.d),a=i[+(e.id%5==0&&i.length>1)].l,o=e.id*13%7-3,s=e.id*29%7-3,c=a.x+o*.5,l=a.z+s*.5;this.aiChutes.delete(e.id),this.aiTravel.startChute(e.id,{x:e.x,y:e.y,z:e.z},{x:c,y:this.city.groundHeight(c,l),z:l})}steer(e,t,n){if(this.aiFrozen&&e.kind!==`player`||e.kind!==`player`&&this.driveTraversal(e,t))return;let r=e.goalX-e.x,i=e.goalZ-e.z,a=Math.hypot(r,i),o=this.city.forts.some(t=>t.corners.some(t=>Math.hypot(e.x-t.stairX,e.z-t.stairZ)<1.7&&e.y<t.y-.45));if(a<.6&&!o||a<.08)return;let s=Math.atan2(r,i);if(e.kind===`player`)e.yaw=s;else{let n=Math.atan2(Math.sin(s-e.yaw),Math.cos(s-e.yaw));e.yaw+=Math.abs(n)<.01?n:Math.sign(n)*Math.min(Math.abs(n),9*t)}let c=e.kind===`player`?1:this.diffFor(e).capture,l=e.speed*n*c*(e.crouch?.62:1)*t,u=e.x,d=e.z;if(this.moveActor(e,r/a*l,i/a*l),Math.hypot(e.x-u,e.z-d)<l*.25){let t=Math.atan2(r,i),n=e.x,a=e.z,o=Math.hypot(e.goalX-e.x,e.goalZ-e.z),s=this.detour.get(e.id);(!s||s.until<this.time)&&(s={side:e.strafe>=0?1:-1,until:this.time+.8},this.detour.set(e.id,s));let c=s.side>=0?[.7,-.7,1.3,-1.3,1.9,-1.9,2.5]:[-.7,.7,-1.3,1.3,-1.9,1.9,-2.5];for(let r of c){e.x=u,e.z=d;let i=t+r;this.moveActor(e,Math.sin(i)*l,Math.cos(i)*l);let s=Math.hypot(e.x-u,e.z-d),c=Math.hypot(e.goalX-e.x,e.goalZ-e.z);s>l*.2&&c<o+.35&&(o=c,n=e.x,a=e.z)}if(e.x=n,e.z=a,e.kind!==`player`){let t=this.supportHeight(e.x,e.z,e.y);Math.abs(t-e.y)<=.5&&(e.y=t)}this.place(e)}}moveActor(e,t,n){let r=e.kind===`player`&&this.crouch||e.crouch?1.2:e.height,i=e.x,a=e.z,o=g1(e.x+t,e.z+n,e.radius,this.city.colliders,e.y,r),s=this.city.half-1.2;if(e.x=Math.max(-s,Math.min(s,o.x)),e.z=Math.max(-s,Math.min(s,o.z)),e.kind===`player`){this.place(e);return}let c=this.supportHeight(e.x,e.z,e.y);Math.abs(c-e.y)<=.5?e.y=c:(e.x=i,e.z=a),this.place(e)}supportHeight(e,t,n){return function(e,t,n,r,i,a){let o=t(n,r);for(let t of f1(e,n-.28,n+.28,r-.28,r+.28)){let e=t.stair?.03:.28;if(n<t.minX-e||n>t.maxX+e||r<t.minZ-e||r>t.maxZ+e)continue;let s=t.ramp?s1(t,n,r):t.maxY;s<=i+a&&s>=o-.01&&(o=s)}return o}(this.city.colliders,this.city.groundHeight,e,t,n,o8)}findMantle(e=i8){let t=Math.sin(this.yaw),n=Math.cos(this.yaw),r=this.player.x+t*.85,i=this.player.z+n*.85,a=null;for(let o of f1(this.city.colliders,r-.4,r+.4,i-.4,i+.4)){if(r<o.minX-.15||r>o.maxX+.15||i<o.minZ-.15||i>o.maxZ+.15||o.stair)continue;let s=o.maxY-this.player.y;if(s<.55||s>e+.02)continue;let c=Math.max(o.minX+.35,Math.min(o.maxX-.35,r+t*.35)),l=Math.max(o.minZ+.35,Math.min(o.maxZ-.35,i+n*.35));(!a||o.maxY>a.top)&&(a={x:c,y:o.maxY,z:l,top:o.maxY})}return a}nearbyDoor(){if(!this.player?.alive||this.player.y>1.35)return null;let e=null,t=2.15;for(let n of this.city.doors){let r=Math.hypot(n.x-this.player.x,n.z-this.player.z);r>=t||!this.facingPoint(n.x,n.z)||(t=r,e=n)}return e}toggleDoor(e){m0(e,!e.open),c1(this.city.colliders),this.floater(e.open?`DOOR OPEN`:`DOOR CLOSED`)}indoorShell(){if(!this.player)return null;for(let e of this.city.shells)if(this.player.x>e.minX+.2&&this.player.x<e.maxX-.2&&this.player.z>e.minZ+.2&&this.player.z<e.maxZ-.2&&this.player.y<e.roofY-.35)return e;return null}nearbyLadder(){let e=null,t=.85;for(let n of this.city.ladders){let r=Math.hypot(this.player.x-n.x,this.player.z-n.z);r<t&&this.player.y<n.top+.4&&this.player.y>n.bottom-.7&&(t=r,e=n)}return e}updateVertical(e,t,n,r){let i=this.jumpQueued,a=this.climbQueued;if(this.jumpQueued=!1,this.climbQueued=!1,this.zipRide){if(i)this.zipRide=null,this.grounded=!1,this.vy=0,this.peakY=this.player.y;else if(this.updateZipRide(e))return}if(this.mantle){this.mantle.t+=e/.32;let t=Math.min(1,this.mantle.t),n=t*t*(3-2*t);this.player.x=this.mantle.x0+(this.mantle.x1-this.mantle.x0)*n,this.player.y=this.mantle.y0+(this.mantle.y1-this.mantle.y0)*n+Math.sin(t*Math.PI)*.25,this.player.z=this.mantle.z0+(this.mantle.z1-this.mantle.z0)*n,t>=1&&(this.player.y=this.mantle.y1,this.mantle=null,this.grounded=!0,this.vy=0),this.place(this.player);return}if(this.ladder){if(i)this.ladder=null,this.vy=r8*.45,this.grounded=!1,this.player.x+=Math.sin(this.yaw)*-.4,this.player.z+=Math.cos(this.yaw)*-.4;else{let t=-n;this.peakY=this.player.y,this.player.x=this.ladder.x+this.ladder.nx*.28,this.player.z=this.ladder.z+this.ladder.nz*.28,this.player.y+=t*3.4*e,this.vy=0,this.player.y>=this.ladder.top-.05&&t>.1?(this.player.x=this.ladder.roofX,this.player.z=this.ladder.roofZ,this.player.y=this.ladder.top,this.ladder=null,this.grounded=!0):this.player.y<=this.ladder.bottom+.02&&t<-.1?(this.player.y=this.supportHeight(this.player.x,this.player.z,this.ladder.bottom+.2),this.ladder=null,this.grounded=!0):(this.player.y=Math.max(this.ladder.bottom,Math.min(this.ladder.top,this.player.y)),this.grounded=!1),this.place(this.player);return}}let o=this.nearbyLadder(),s=o?Math.sin(this.yaw)*o.nx+Math.cos(this.yaw)*o.nz<-.15||-n>.35:!1;if(o&&this.grounded&&s&&Math.hypot(this.player.x-o.x,this.player.z-o.z)<.7){this.ladder=o,this.player.x=o.x+o.nx*.28,this.player.z=o.z+o.nz*.28,this.place(this.player);return}let c=(this.grounded&&!this.crouch&&this.slideT<=0&&!this.hasMinigun()&&-n>.6&&Math.hypot(this.mvx,this.mvz)>1.2?this.findMantle(a8):null)??((a||i)&&this.grounded?this.findMantle():null);if(c&&this.grounded){this.mantle={t:0,x0:this.player.x,y0:this.player.y,z0:this.player.z,x1:c.x,y1:c.y,z1:c.z},this.grounded=!1;return}i&&this.grounded&&!this.crouch&&(this.vy=r8,this.grounded=!1,this.trackingJump=!0,this.jumpStartY=this.player.y,this.jumpPeak=0),this.peakY=this.grounded?this.player.y:Math.max(this.peakY,this.player.y),!this.chuteOpen&&this.chuteEquipped&&!this.grounded&&this.vy<0&&this.peakY-this.player.y>4&&this.openChute(),this.chuteOpen&&(i||this.grounded)&&this.closeChute();let l=this.player.speed*(r?1.55:1)*(this.crouch?.55:1)*(this.grounded?1:.92)*(this.hasMinigun()?.6:1);this.chuteOpen&&(l=function(e){return n3+5.6*((Math.max(-1,Math.min(1,e))+1)/2)}(-n),t*=.6,n=-1);let u=Math.sin(this.yaw),d=Math.cos(this.yaw),f,p;if(this.chuteOpen)f=(-t*d-n*u)*l*e,p=(t*u-n*d)*l*e,this.mvx=this.mvz=0;else{let r=Math.hypot(t,n),i=Math.hypot(this.mvx,this.mvz),a=this.grounded?r>i?yb:bb:xb,o=Math.min(1,a*e);this.mvx+=(t-this.mvx)*o,this.mvz+=(n-this.mvz)*o,Math.hypot(this.mvx,this.mvz)<.01&&r<.01&&(this.mvx=this.mvz=0),f=(-this.mvx*d-this.mvz*u)*l*e,p=(this.mvx*u-this.mvz*d)*l*e}if(this.slideT>0&&this.grounded){this.slideT=Math.max(0,this.slideT-e);let t=this.slideT/vb,n=this.player.speed*(.55+1*t*t);f=this.slideX*n*e,p=this.slideZ*n*e}else this.slideT>0&&(this.slideT=0);this.lastMoveX=f,this.lastMoveZ=p,this.moveActor(this.player,f,p);let m=e/4;for(let e=0;e<4;e++){this.grounded||(this.chuteOpen?this.vy+=(-t3-this.vy)*Math.min(1,4.5*m):this.vy-=t8*m,this.player.y+=this.vy*m);let e=this.supportHeight(this.player.x,this.player.z,this.player.y);if(this.grounded)e>=this.player.y-o8&&e<=this.player.y+o8?this.player.y=e:e<this.player.y-o8&&(this.grounded=!1,this.vy=0);else if(this.vy<=0&&this.player.y<=e+.04){let t=f3(this.peakY,e,this.chuteOpen),n=this.peakY-e;if(n>.7&&!t&&(this.landDip=Math.min(.26,.05+n*.035)),this.player.y=e,this.vy=0,this.grounded=!0,this.trackingJump=!1,t){this.closeChute(),this.place(this.player),this.fallKill(this.player);return}}this.trackingJump&&(this.jumpPeak=Math.max(this.jumpPeak,this.player.y-this.jumpStartY))}this.player.y<-2&&(this.player.y=this.city.groundHeight(this.player.x,this.player.z),this.vy=0,this.grounded=!0,this.peakY=this.player.y),this.chuteOpen&&this.grounded&&this.closeChute(),this.chuteOpen&&this.chuteMesh?(this.chuteMesh.position.set(this.player.x,this.player.y,this.player.z),this.chuteMesh.rotation.y=this.yaw,this.chuteMesh.visible=!this.firstPerson):this.chuteMesh&&this.closeChute(),this.place(this.player)}spawnAtHome(e,t,n,r,i){if(this.mapId===`residential`)return this.spawnActor(e,t,n,t===`blue`?-43.4:43.4,r,i);let a=this.city.bases.find(e=>e.home===t);return this.spawnActor(e,t,(a?.x??0)+n*.6,a?.z??0,r,i)}grantSpawnChute(){this.closeChute(),this.zipRide=null,this.chuteEquipped=this.city.chuteStations.length>0&&this.player.y>6,this.peakY=this.player.y}openChute(){this.chuteOpen=!0,this.chuteEquipped=!1,this.chuteMesh=r3(0xd8742a),this.scene.add(this.chuteMesh),this.audio.ui(),this.floater(`PARACHUTE DEPLOYED`)}closeChute(){this.chuteOpen=!1;let e=this.chuteMesh;this.chuteMesh=null,e&&(e.visible=!1,this.scene.remove(e),e.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}))}zipStationNear(){if(!this.player?.alive)return null;let e=null,t=1.9;for(let n of this.city.zipStations){if(Math.abs(this.player.y-n.y)>1.2)continue;let r=Math.hypot(n.x-this.player.x,n.z-this.player.z);r<t&&(t=r,e=n)}return e}chuteStationNear(){return this.player?.alive?this.city.chuteStations.some(e=>Math.abs(this.player.y-e.y)<1.2&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<1.9):!1}startZip(e){let t=this.city.zips.findIndex(t=>t.id===e.zipId);if(t<0)return;let n=this.city.zips[t],r=Math.hypot(n.bx-n.ax,n.bz-n.az);this.closeChute(),this.zipRide={zip:t,reverse:e.end===`b`,t:0,dur:r/E4},this.grounded=!1,this.vy=0,this.ladder=null,this.floater(`ZIPLINE`)}updateZipRide(e){let t=this.zipRide;if(!t)return!1;let n=this.city.zips[t.zip];t.t=Math.min(1,t.t+e/t.dur);let r=t.reverse?1-t.t:t.t;if(this.player.x=n.ax+(n.bx-n.ax)*r,this.player.z=n.az+(n.bz-n.az)*r,this.player.y=n.ay+(n.by-n.ay)*r-1.7,this.vy=0,this.grounded=!1,this.place(this.player),t.t>=1){let e=this.city.zipStations.find(e=>e.zipId===n.id&&e.end===(t.reverse?`a`:`b`));this.zipRide=null,e&&(this.player.x=e.x,this.player.z=e.z,this.player.y=e.y),this.grounded=!0,this.peakY=this.player.y}return!0}place(e){let t=e.kind===`bot`?1:1.12;if(e.model.root.scale.set(t,t*(1-.32*e.model.anim.crouchK),t),e.model.root.position.set(e.x,e.y,e.z),e.model.root.rotation.y=e.yaw,e.kind!==`player`&&!e.turretId&&this.player&&this.commander){let t=this.aimPoint(e);if(t){let n=e.y+(e.crouch?.92:1.25);e.pitch=Math.atan2(t.y-n,Math.hypot(t.x-e.x,t.z-e.z)||1)}else e.pitch=0}e.model.gun.rotation.x=-e.pitch,e.model.flash.position.set(.28,1.22+Math.sin(e.pitch)*.55,.2+Math.cos(e.pitch)*.65),e.model.root.visible=e.alive&&!(e.kind===`player`&&this.firstPerson),e.flash>0&&(e.flash-=.016,e.model.flash.visible=e.flash>0)}updateBases(e){this.refreshLocks();for(let t of this.bases){let n=this.sideInBase(`blue`,t),r=this.sideInBase(`red`,t);if(t.contested=n&&r,this.spectator()&&t.contested&&!this.contestLogged.has(t.def.id)&&(this.contestLogged.add(t.def.id),this.log(`contest`,`${t.def.name} contested by both commanders.`)),t.contested||this.contestLogged.delete(t.def.id),this.watchBase(t),t.locked||t.contested||!n&&!r){!n&&!r&&(t.progress=Math.max(0,t.progress-e*.15)),!n&&!r&&(t.capturing=null),this.paintBase(t),this.tickSpawn(t,e);continue}let i=n?`blue`:`red`;if(t.owner===i){t.progress=0,t.capturing=null,this.paintBase(t),this.tickSpawn(t,e);continue}let a=C1(t,i,e,this.spectator()?1:i===`blue`?1+this.save.upgrades.capture*.08:.92);if(a&&(a.neutralized||a.captured)&&(a.previous===`red`||a.previous===`blue`)&&this.rally.set(t.def.id,{since:this.time,until:this.time+50,loser:a.previous}),a?.neutralized&&(t.spawn=g8,t.spawnPaused=!1,t.spawnBlock=``,this.spectator()||(a.previous===`blue`?this.audio.baseLost():this.audio.capture(),this.alertBanner(`BASE NEUTRALIZED — ${t.def.name}`)),this.announce(`${i===`blue`?`Blue`:`Red`} neutralized ${t.def.name}`),this.log(`neutralize`,`${i===`blue`?`Blue`:`Red`} neutralized ${t.def.name}.`),this.refreshLocks(),this.resetBaseTurrets(t.def.id)),a?.captured){let e=a.previous;!this.spectator()&&i===`red`&&e===`blue`?(this.audio.baseLost(),this.audio.radio(`lost`),this.alertBanner(`BASE LOST — ${t.def.name}`)):(this.audio.capture(),this.audio.radio(`capture`),i===`blue`&&!this.spectator()&&(this.alertBanner(`BASE CAPTURED — ${t.def.name}`),this.addStreak())),this.announce(`${i===`blue`?`Blue`:`Red`} captured ${t.def.name}`);for(let e of this.commanders())e.alive&&e.faction===i&&Math.hypot(e.x-t.def.x,e.z-t.def.z)<=t.def.radius&&(e.captures+=1);if(this.score[i].captures+=1,t.spawn=g8,t.spawnPaused=!1,t.spawnBlock=``,this.spectator()){let n=i===`blue`?this.duel.blue:this.duel.red;n.basesCaptured+=1,n.coins+=t.def.home?80:40;let r=e===`blue`||e===`red`?` from ${e}`:e===`neutral`?` from neutral`:``;this.log(`capture`,`${i===`blue`?`Blue`:`Red`} captured ${t.def.name}${r}. Spawn clock reset to 10s.`)}else this.log(`capture`,`${i===`blue`?`Blue`:`Red`} captured ${t.def.name}. Spawn clock reset to 10s.`);i===`blue`&&(this.stats.captures+=1,this.award(t.def.home?8:5,`Base captured`,`captures`)),this.refreshLocks(),this.resetBaseTurrets(t.def.id)}this.paintBase(t),this.tickSpawn(t,e)}}watchBase(e){let t=this.baseWatch.get(e.def.id)??{contested:!1,attacked:!1},n=e.owner===`blue`,r=n&&e.contested,i=n&&!e.contested&&e.capturing===`red`;this.spectator()||(r&&!t.contested?(this.audio.alarm(),this.alertBanner(`CONTESTED — ${e.def.name}`)):i&&!t.attacked&&(this.audio.alarm(),this.alertBanner(`UNDER ATTACK — ${e.def.name}`))),t.contested=r,t.attacked=i,this.baseWatch.set(e.def.id,t)}tickSpawn(e,t){if(!this.botsEnabled||e.owner!==`blue`&&e.owner!==`red`){e.spawnPaused=!1,e.spawnBlock=``;return}let n=this.spawnBlockReason(e);n?(e.spawnPaused&&e.spawnBlock===n||this.log(`spawn-pause`,`${e.def.name} spawn paused: ${n}.`),e.spawnPaused=!0,e.spawnBlock=n):(e.spawnPaused&&(this.log(`spawn-resume`,`${e.def.name} spawn resumed with ${e.spawn.toFixed(1)}s left.`),e.spawnPaused=!1,e.spawnBlock=``),this.liveBotsFor(e)>=_8||(e.spawn-=t,e.spawn>0||(e.spawn=g8,this.spawnBot(e))))}spawnBlockReason(e){if(e.contested)return`contested`;let t=e.owner===`blue`?`red`:`blue`,n=this.living().find(n=>n.faction===t&&this.insideBaseZone(n.x,n.z,e));return n?n.kind===`bot`?`enemy bot inside`:`enemy commander inside`:``}refreshLocks(){for(let e of[`blue`,`red`]){let t=this.bases.filter(t=>t.owner===e&&t.def.home!==e).length,n=this.bases.find(t=>t.def.home===e);if(!n)continue;let r=t>0;n.locked&&!r&&(this.announce(`${e===`blue`?`Blue`:`Red`} headquarters is vulnerable!`),this.audio.alarm(),this.homeLockAnnounced[e]=!0,this.log(`unlock`,`${e===`blue`?`Blue`:`Red`} headquarters unlocked.`)),!n.locked&&r&&(this.homeLockAnnounced[e]=!1,this.log(`lock`,`${e===`blue`?`Blue`:`Red`} headquarters locked.`)),n.locked=r}}syncTurretOwners(){for(let e of this.turrets)e.owner=this.bases.find(t=>t.def.id===e.baseId)?.owner??`neutral`,this.paintTurret(e)}resetBaseTurrets(e){for(let t of this.turrets)t.baseId===e&&(t.manned&&this.vacateTurret(this.gunnerOf(t)),t.hp=t.maxHp,t.disabled=0,t.cooldown=.35,t.burstLeft=0,t.acquire=0,this.paintTurret(t));this.syncTurretOwners()}paintTurret(e){let t=e.disabled>0?5923176:e.owner===`blue`?4033533:e.owner===`red`?0xe24b4b:0xe2b15a;e.model.light.material.color.setHex(t),e.model.smoke.visible=e.disabled>0,e.model.smoke.material.opacity=e.disabled>0?.42:0,e.disabled>0?e.model.head.rotation.x=.55:e.manned||(e.model.head.rotation.x=0)}mortarRange(){return this.city.half*2*p3}nearbyMortar(){if(!this.player?.alive||this.spectator()||this.mannedTurret)return null;for(let e of this.mortars){if(e.faction!==this.player.faction)continue;let t=this.bases.find(t=>t.def.id===e.baseId);if(t&&t.owner===e.faction&&!(Math.hypot(e.x-this.player.x,e.z-this.player.z)>3.4)&&!(Math.abs(this.player.y-e.y)>1.2)&&this.facingPoint(e.x,e.z))return e}return null}enterMortar(e){if(this.mannedMortar||!this.player.alive)return;if(this.hasMinigun()){this.announce(`Can't use a mortar with the Minigun.`);return}this.closeChute(),this.mannedMortar=e,this.ladder=null,this.mantle=null,this.mouseDown=!1,this.fireHeld=!1,this.fireLeftHeld=!1,this.fireLeftId=-1,X(`btn-fire-left`).classList.remove(`held`),this.endJoy(`stick`);let t=g3(e.x,e.z,e.aimX,e.aimZ,this.mortarRange());e.aimX=t.x,e.aimZ=t.z,document.pointerLockElement&&document.exitPointerLock(),this.mortarOverlay.open({x:e.x,z:e.z},this.mortarRange(),this.city.half),this.announce(`Manning mortar`)}exitMortar(){this.artilleryOpen&&this.cancelArtillery(),this.mannedMortar&&(this.mannedMortar=null,this.mortarOverlay.close())}aimMortar(e,t){let n=this.mannedMortar;if(!n)return;let r=g3(n.x,n.z,e,t,this.mortarRange());n.aimX=r.x,n.aimZ=r.z}fireMortar(){let e=this.mannedMortar;if(!e||e.phase!==`ready`||!this.player.alive)return;let t=Math.hypot(e.aimX-e.x,e.aimZ-e.z),n=Math.atan2(e.aimX-e.x,e.aimZ-e.z),r={x:e.x+Math.sin(n)*.55,y:e.y+1.25,z:e.z+Math.cos(n)*.55},i=ob();i.position.set(r.x,r.y,r.z),this.scene.add(i),e.tube.rotation.y=n,e.shell={mesh:i,sx:r.x,sy:r.y,sz:r.z,tx:e.aimX,tz:e.aimZ,t:0,duration:h3(t,this.mortarRange()),peak:v3(t)},e.phase=`flight`,e.shots+=1,this.pingShot(e.faction,e.x,e.z),this.audio.gun(`rocket`),this.incomingShell(e.aimX,e.aimZ,e.shell.duration),this.log(`mortar`,`${e.id} fired at ${e.aimX.toFixed(1)},${e.aimZ.toFixed(1)} (${e.shell.duration.toFixed(1)}s flight).`)}updateMortars(e){let t={x:0,y:0,z:0};for(let n of this.mortars){if(n.phase===`flight`&&n.shell){let r=n.shell;r.t+=e,y3(r,t),r.mesh.position.set(t.x,t.y,t.z),r.mesh.rotation.x+=e*6,r.mesh.rotation.z+=e*4,r.t>=r.duration&&(this.scene.remove(r.mesh),n.shell=null,this.blastAt(r.tx,.48,r.tz,m3,85,!0,n.faction,`propane`,this.player?.id??0),n.phase=`reloading`,n.reload=2)}else n.phase===`reloading`&&(n.reload-=e,n.reload<=0&&(n.reload=0,n.phase=`ready`));n===this.mannedMortar&&n.phase===`ready`&&(n.tube.rotation.y=Math.atan2(n.aimX-n.x,n.aimZ-n.z))}if(this.updateArtillery(e),this.artilleryOpen){let e=this.overlayData();this.mortarOverlay.draw(this.city,this.artilleryAim,null,e.units,e.bases,e.facing);return}let n=this.mannedMortar;if(!n)return;let r=Math.hypot(n.aimX-n.x,n.aimZ-n.z),i=n.shell?n.shell.duration:h3(r,this.mortarRange()),a=n.shell?Math.max(0,n.shell.duration-n.shell.t):0;this.mortarOverlay.setStatus(n.phase,n.reload,r,i,a);let o=n.shell?(y3(n.shell,t),{x:t.x,z:t.z}):null,s=this.overlayData();this.mortarOverlay.draw(this.city,{x:n.aimX,z:n.aimZ},o,s.units,s.bases,s.facing)}pingShot(e,t,n){e!==this.player?.faction&&(this.firePings.push({x:t,z:n,t:this.time}),this.firePings.length>60&&this.firePings.shift())}overlayData(){let e=[],t=this.time<this.uavUntil,n=this.player.faction;for(let r of this.bots)r.alive&&(r.faction===n||t)&&e.push({x:r.x,z:r.z,color:r.faction===`blue`?`#8cbcff`:`#ff9a9a`,r:3});for(let r of this.commanders())r.alive&&(r.faction===n||t)&&e.push({x:r.x,z:r.z,color:r===this.player?`#ffffff`:r.faction===`blue`?`#9ec5ff`:`#ffd36a`,r:5});this.firePings=this.firePings.filter(e=>this.time-e.t<3);for(let t of this.firePings){let n=1-(this.time-t.t)/3;e.push({x:t.x,z:t.z,color:`rgba(255,50,50,${(.35+.65*n).toFixed(2)})`,r:4+5*(1-n)})}return{units:e,bases:this.bases.map(e=>({x:e.def.x,z:e.def.z,color:e.owner===`blue`?`#3d8bfd`:e.owner===`red`?`#e24b4b`:`#d5dde6`,name:e.def.name})),facing:this.player.alive?{x:this.player.x,z:this.player.z,yaw:this.yaw}:null}}mortarSnapshot(){return this.mortars.map(e=>({id:e.id,baseId:e.baseId,faction:e.faction,x:e.x,z:e.z,phase:e.phase,reload:e.reload,aimX:e.aimX,aimZ:e.aimZ,shots:e.shots,flight:e.shell?{t:e.shell.t,duration:e.shell.duration}:null,manned:e===this.mannedMortar,maxRange:this.mortarRange()}))}useMortar(){let e=this.nearbyMortar();return e?(this.enterMortar(e),!0):!1}aimMortarAt(e,t){this.aimMortar(e,t)}fireMortarNow(){this.fireMortar()}leaveMortar(){this.exitMortar()}nearbyTurret(){let e=null,t=2.7;for(let n of this.turrets){if(n.disabled>0||n.manned)continue;let r=Math.hypot(this.player.x-n.x,this.player.z-n.z);r<t&&Math.abs(this.player.y-n.y)<.7&&(t=r,e=n)}return e}enterTurret(e){e.disabled>0||e.manned||(this.hasMinigun()?this.announce(`Can't man a turret with the Minigun.`):(this.exitTurret(),this.closeChute(),this.mannedTurret=e,e.manned=!0,e.gunnerId=this.player.id,this.player.turretId=e.id,this.ladder=null,this.mantle=null,this.viewBeforeTurret=this.firstPerson,this.setFirstPerson(!0),this.holdTurretSeat(),this.announce(`Manning turret`)))}exitTurret(){this.mannedTurret&&this.vacateTurret(this.player)}holdTurretSeat(){let e=this.mannedTurret;e&&(this.seatGunner(this.player,e,this.yaw),this.grounded=!0,this.vy=0)}gunnerOf(e){return e.gunnerId==null?null:[this.player,this.commander,...this.extraCommanders,...this.bots].find(t=>t.id===e.gunnerId)??null}seatGunner(e,t,n){e.x=t.x-Math.sin(n)*.78,e.z=t.z-Math.cos(n)*.78,e.y=t.y,e.yaw=n,this.place(e)}mountTurret(e,t){t.disabled>0||t.manned||!e.alive||(e.turretId&&this.vacateTurret(e),t.manned=!0,t.gunnerId=e.id,t.acquire=0,t.burstLeft=0,e.turretId=t.id,e.kind===`player`&&(this.mannedTurret=t),this.seatGunner(e,t,t.yaw),this.log(`turret`,`${e.label} manned ${t.id}.`))}vacateTurret(e){if(!e)return;let t=this.turrets.find(t=>t.id===e.turretId)??this.turrets.find(t=>t.gunnerId===e.id)??null;e.turretId=null,e.kind===`player`&&(this.mannedTurret&&this.viewBeforeTurret!==null&&this.setFirstPerson(this.viewBeforeTurret),this.viewBeforeTurret=null,this.mannedTurret=null),t&&(t.manned=!1,t.gunnerId=null,t.burstLeft=0,t.acquire=0,t.cooldown=Math.max(t.cooldown,.2),e.alive&&(e.x=t.x-Math.sin(t.yaw)*1.2,e.z=t.z-Math.cos(t.yaw)*1.2,e.y=t.y,this.place(e)),e.kind===`player`&&(this.grounded=!0,this.vy=0))}canReachTurret(e,t){return Math.hypot(e.x-t.x,e.z-t.z)<2.4&&Math.abs(e.y-t.y)<.55}turretCorner(e){return this.city.forts.find(t=>t.baseId===e.baseId)?.corners.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<.2)??null}turretApproach(e,t){let n=this.turretCorner(e);return n?t.y<e.y-.45?Math.hypot(t.x-n.stairX,t.z-n.stairZ)<1.3||t.y>e.y-1.7?{x:n.deckX,z:n.deckZ}:{x:n.stairX,z:n.stairZ}:{x:n.deckX,z:n.deckZ}:{x:e.x,z:e.z}}freeTurretOn(e,t){let n=null,r=1/0;for(let i of this.turrets){if(i.baseId!==e||i.disabled>0||i.manned)continue;let a=Math.hypot(i.x-t.x,i.z-t.z);a<r&&(r=a,n=i)}return n}botTurretBase(e){return e.holding&&e.holdBase?this.bases.find(t=>t.def.id===e.holdBase)??null:this.bases.find(t=>t.owner===e.faction&&this.insideBaseZone(e.x,e.z,t,1.2)&&(t.contested||this.baseHasEnemy(t,e.faction)))??this.watchTurretBase(e)}updateBotTurretDuty(e,t){if(this.aiFrozen&&!e.turretId)return!1;if(e.turretId){let t=this.turrets.find(t=>t.id===e.turretId),n=t?this.botTurretBase(e):null;return!t||t.disabled>0||!n||n.def.id!==t.baseId?(this.vacateTurret(e),!1):(this.seatGunner(e,t,t.yaw),!0)}let n=this.botTurretBase(e);if(!n)return!1;let r=this.freeTurretOn(n.def.id,e);if(!r)return!1;if(this.canReachTurret(e,r))return this.mountTurret(e,r),!0;let i=this.turretApproach(r,e);e.goalX=i.x,e.goalZ=i.z;let a=this.commanderRoute(e);return e.goalX=a.x,e.goalZ=a.z,this.steer(e,t,1),e.goalX=i.x,e.goalZ=i.z,this.unstickBot(e),!0}defendThreatenedBase(e){return this.friendlyBases(e.faction).some(t=>(t.contested||this.baseHasEnemy(t,e.faction))&&Math.hypot(e.x-t.def.x,e.z-t.def.z)<36)}commanderTurretBase(e){if(e.hp<50)return null;let t=this.friendlyBases(e.faction).find(t=>t.contested||this.baseHasEnemy(t,e.faction));return!t||Math.hypot(e.x-t.def.x,e.z-t.def.z)>t.def.radius+8?null:t}updateAiTurretDuty(e,t){if(this.aiFrozen&&!e.turretId)return!1;if(e.turretId){let t=this.turrets.find(t=>t.id===e.turretId),n=this.commanderTurretBase(e);return!t||t.disabled>0||!n||n.def.id!==t.baseId?(this.vacateTurret(e),!1):(this.seatGunner(e,t,t.yaw),!0)}let n=this.commanderTurretBase(e);if(!n)return!1;let r=this.freeTurretOn(n.def.id,e);if(!r)return!1;if(this.canReachTurret(e,r))return this.mountTurret(e,r),!0;let i=this.turretApproach(r,e);return e.goalX=i.x,e.goalZ=i.z,this.steerCommander(e,t),!0}turretMuzzle(e){let t=new V;return e.model.flash.getWorldPosition(t),t}damageTurret(e,t,n){t<=0||e.disabled>0||(e.hp-=t,n&&(this.hitTimer=.12),e.hp>0||(e.hp=0,e.disabled=d8,e.burstLeft=0,e.manned&&this.vacateTurret(this.gunnerOf(e)),this.paintTurret(e),this.announce(`Turret disabled`)))}fireTurretShot(e,t,n,r){let i=this.turretMuzzle(e);if(!e.manned||!this.gunnerOf(e)?.alive){this.unmannedTurretShots+=1;return}let a=i.clone().add(t.clone().multiplyScalar(.55)),o=this.gunnerOf(e),s=o?.faction??(e.owner===`red`?`red`:`blue`),c=31,l=null,u=a.x+t.x*c,d=a.z+t.z*c;for(let e of p1(this.city.colliders,a.x,a.z,u,d,.2)){let n=m1(a.x,a.y,a.z,t.x,t.y,t.z,e,c);n!==null&&n<c&&(c=n)}for(let e of this.living()){if(!e.alive||e.faction===s)continue;let n=this.raySphere(a,t,e.x,e.y+1.1,e.z,e.kind===`bot`?.55:.7);n!==null&&n<c&&(c=n,l=e)}let f=a.clone().add(t.clone().multiplyScalar(c));this.addTracer(i,f,s===`blue`?0x9fd0ff:0xffb0a0),e.model.flash.visible=!0,e.flash=.06,e.shots+=1,this.pingShot(s,e.x,e.z),this.audio.gun(`turret`),l&&(l.lastHitBy=o?.id??(r?this.player.id:0),l.lastHitFaction=s,r&&(l.lastHitByPlayer=!0),this.pendingBlow={weapon:`turret`,damage:n},this.damage(l,n,r),this.pendingBlow=null,r&&(this.hitTimer=.12,this.audio.hit()))}fireMannedTurret(){let e=this.mannedTurret;if(!e||e.disabled>0||e.cooldown>0)return;e.cooldown=.09,this.player.protectUntil=0;let t=new V(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch));t.x+=(Math.random()-.5)*.02,t.y+=(Math.random()-.5)*.02,t.z+=(Math.random()-.5)*.02,this.fireTurretShot(e,t.normalize(),6.2,!0)}turretTarget(e,t){let n=null,r=s8,i=new V(e.x,e.y+eb+.12,e.z);for(let a of this.living()){if(!a.alive||a.faction===t)continue;let o=Math.hypot(a.x-e.x,a.z-e.z);o>=r||this.turretSees(i,a)&&(r=o,n=a)}return n}operateAiTurret(e,t,n){let r=this.turretTarget(e,t.faction);if(!r){e.acquire=0,e.burstLeft=0,e.model.head.rotation.x=0,this.seatGunner(t,e,e.yaw);return}let i=Math.atan2(r.x-e.x,r.z-e.z)-e.yaw;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;e.yaw+=Math.max(-3.2*n,Math.min(3.2*n,i)),e.model.head.rotation.y=e.yaw;let a=this.turretMuzzle(e),o=r.y+(r.crouch?.72:1.12),s=Math.hypot(r.x-a.x,r.z-a.z)||1;if(e.model.head.rotation.x=-Math.atan2(o-a.y,s),e.model.head.updateMatrixWorld(!0),this.seatGunner(t,e,e.yaw),e.acquire+=n,e.acquire<.28||Math.abs(i)>.22)return;if(e.burstLeft<=0){if(e.cooldown>0)return;e.burstLeft=f8}if(e.cooldown>0)return;e.model.head.updateMatrixWorld(!0);let c=this.turretMuzzle(e);if(!this.turretSees(c,r)){e.burstLeft=0;return}let l=new V(r.x-c.x,r.y+(r.crouch?.72:1.12)-c.y,r.z-c.z).normalize();l.x+=(Math.random()-.5)*.035,l.y+=(Math.random()-.5)*.02,l.z+=(Math.random()-.5)*.035,this.fireTurretShot(e,l.normalize(),l8,!1),--e.burstLeft,e.cooldown=e.burstLeft>0?p8:m8}updateTurrets(e){this.syncTurretOwners();for(let t of this.turrets){if(t.cooldown=Math.max(0,t.cooldown-e),t.flash>0&&(t.flash-=e,t.model.flash.visible=t.flash>0),t.disabled>0){t.manned&&this.vacateTurret(this.gunnerOf(t)),t.disabled=Math.max(0,t.disabled-e),t.model.smoke.rotation.y+=e*1.6,t.model.smoke.position.y=.55+Math.sin(this.time*5+t.x)*.08,t.disabled<=0&&(t.hp=t.maxHp,this.paintTurret(t));continue}let n=t.manned?this.gunnerOf(t):null;!n||!n.alive?(t.manned&&this.vacateTurret(n),t.manned=!1,t.gunnerId=null,t.acquire=0,t.burstLeft=0,t.model.head.rotation.y=t.yaw):n.kind!==`player`&&this.operateAiTurret(t,n,e)}}blastAt(e,t,n,r,i,a,o,s,c){let l=Math.max(0,1-Math.hypot(this.player.x-e,this.player.z-n)/110);this.audio.explosion(.25+.75*l,r/4.5),this.shakeFrom(e,t,n,r),this.fx.explosion(e,t,n,r,Math.max(0,this.city.groundHeight(e,n)));let u=new W(new nl(Math.max(1.05,r*.38),10,8),new ds({color:0xffb15a,transparent:!0,opacity:.88}));u.position.set(e,t,n);let d=new W(new nl(Math.max(.55,r*.2),8,8),new ds({color:0xfff1b0,transparent:!0,opacity:.92}));d.position.set(e,t+.2,n);let f=new W(new nl(Math.max(.7,r*.26),8,6),new ds({color:3816770,transparent:!0,opacity:.55}));f.position.set(e,t+.7,n),this.scene.add(u,d,f),this.blasts.push({fire:u,core:d,smoke:f,life:.62,maxLife:.62}),this.replayBlasts.push({t:this.time,x:e,y:t,z:n,radius:r});for(let l of this.living()){if(o&&l.faction===o&&(s===`rocket`||s===`grenade`&&!a))continue;let u=Math.hypot(l.x-e,l.y+1-t,l.z-n);if(u>=r)continue;let d=i*(1-u/r),f=[...this.commanders(),...this.bots].find(e=>e.id===c)??null;f&&(f.damageDealt+=d),c?l.lastHitBy=c:f&&(l.lastHitBy=f.id),f?l.lastHitFaction=f.faction:o?l.lastHitFaction=o:a&&(l.lastHitFaction=`blue`),this.pendingBlow={weapon:s,damage:d},this.damage(l,d,a),this.pendingBlow=null,s===`grenade`&&(this.nadeHits+=1,f&&l.id===f.id?this.nadeSelfHits+=1:o&&l.faction===o&&(this.nadeFriendlyHits+=1),l.alive||(this.nadeKills+=1))}for(let s of this.turrets){if(o&&s.owner===o)continue;let c=Math.hypot(s.x-e,s.y+eb-t,s.z-n);c<r&&this.damageTurret(s,i*(1-c/r),a)}for(let l of this.cars){if(l.wrecked)continue;let u=Math.hypot(l.x-e,.8-t,l.z-n);if(u<r+.6){let e=l.wrecked;this.damageCar(l,i*(1-Math.min(1,u/(r+.6))),a,c,o),s===`grenade`&&!e&&l.wrecked&&(this.nadeChainBlasts+=1)}}for(let i of this.tanks)i.alive&&Math.hypot(i.x-e,i.height*.5-t,i.z-n)<r+i.radius&&(this.detonateTank(i,a,c,o),s===`grenade`&&(this.nadeChainBlasts+=1))}damageCar(e,t,n,r=0,i=null){if(e.wrecked||t<=0)return;if(e.hp-=t,r&&(e.lastHitBy=r),i?e.lastHitFaction=i:n&&(e.lastHitFaction=`blue`),n&&(this.hitTimer=.12),e.hp>0){let t=e.hp<e.maxHp*.45;e.smoke.visible=t,e.spark.visible=t;return}e.hp=0,e.wrecked=!0,e.intact.visible=!1,e.wreck.visible=!0,e.smoke.visible=!0,e.spark.visible=!1;let a=r||e.lastHitBy,o=i??e.lastHitFaction;this.blastAt(e.x,.9,e.z,5.2,68,n,o,`car`,a)}detonateTank(e,t,n=0,r=null){if(!e.alive)return;e.alive=!1,e.mesh.visible=!1,n&&(e.lastHitBy=n),r?e.lastHitFaction=r:t&&(e.lastHitFaction=`blue`);let i=e.size===`large`?7.2:3.6,a=e.size===`large`?96:52,o=n||e.lastHitBy,s=r??e.lastHitFaction;this.blastAt(e.x,e.height*.5,e.z,i,a,t,s,e.size===`large`?`propane-large`:`propane`,o)}updateCars(e){for(let t of this.cars){if(!t.smoke.visible)continue;t.smoke.position.y=t.roofY+.62+Math.sin(this.time*4+t.x)*.12,t.smoke.scale.setScalar(1+Math.sin(this.time*3+t.z)*.08),t.smoke.rotation.y+=e;let n=!t.wrecked&&t.hp<t.maxHp*.45;t.spark.visible=n&&Math.sin(this.time*28+t.z)>-.15,n&&(t.spark.position.y=t.roofY*.55+Math.abs(Math.sin(this.time*18+t.x))*.18)}}updateGrenades(e){for(let t of this.grenadesLive)t.spent||(t.fuse-=e,this.stepGrenade(t,e),t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.x+=e*8,t.mesh.rotation.z+=e*5,t.fuse<=0&&(t.spent=!0,this.blastAt(t.x,t.y+.4,t.z,w8,74,t.fromPlayer,t.faction,`grenade`,t.ownerId)));this.grenadesLive=this.grenadesLive.filter(e=>!e.spent||(this.scene.remove(e.mesh),!1))}updateBlasts(e){this.fx.update(e);for(let t of this.blasts){t.life-=e;let n=1-Math.max(0,t.life)/t.maxLife,r=.72+n*1.15;t.fire.scale.setScalar(r),t.core.scale.setScalar(.85+n*.7),t.smoke.scale.setScalar(.8+n*1.6),t.smoke.position.y+=e*1.6,t.fire.material.opacity=.88*(1-n),t.core.material.opacity=.92*(1-n*1.15),t.smoke.material.opacity=.55*(1-n*.7)}this.blasts=this.blasts.filter(e=>e.life>0||(this.scene.remove(e.fire,e.core,e.smoke),!1))}paintBase(e){let t=this.factionColor(e.owner);e.ring.material.color.setHex(e.locked?9147296:t);let n=e.flag.getObjectByName(`flag`);n instanceof W&&n.material instanceof pl&&(n.material.color.setHex(t),n.material.emissive.setHex(t)),e.beacon.material.color.setHex(t);let r=.28+Math.sin(this.time*3+e.def.x)*.08;e.beacon.material.opacity=e.locked?.18:r}updatePickups(e){for(let t of this.pickups){if(!t.ready){t.timer-=e,t.timer<=0&&(t.ready=!0,t.mesh.visible=!0);continue}let n=t.mesh.getObjectByName(`glow`);n&&(n.rotation.y+=e*2),t.mesh.position.y=(t.def.y??this.city.groundHeight(t.def.x,t.def.z))+Math.sin(this.time*3+t.def.x)*.08}for(let t of this.stationMeshes){let n=t.getObjectByName(`glow`);n&&(n.rotation.y+=e*1.6)}}facingPoint(e,t){let n=e-this.player.x,r=t-this.player.z,i=Math.hypot(n,r);if(i<.55)return!0;let a=Math.sin(this.yaw),o=Math.cos(this.yaw);return(a*n+o*r)/i>.42}refreshAction(e){if(this.actionLabel=``,this.mannedMortar){this.actionLabel=`EXIT MORTAR`;return}if(this.mannedTurret){this.actionLabel=`EXIT TURRET`;return}if(this.ladder)return;let t=this.nearbyTurret();if(t&&this.facingPoint(t.x,t.z)){this.actionLabel=`MAN TURRET`;return}if(this.nearbyMortar()){this.actionLabel=`USE MORTAR`;return}if(this.zipStationNear()){this.actionLabel=`USE ZIPLINE`;return}if(!this.chuteEquipped&&this.chuteStationNear()){this.actionLabel=`GRAB PARACHUTE`;return}let n=this.nearbyLadder();if(n&&this.facingPoint(n.x,n.z)&&Math.hypot(this.player.x-n.x,this.player.z-n.z)<1.15){this.actionLabel=`CLIMB LADDER`;return}let r=this.nearbyStation();if(r?.kind===`resupply`){this.actionLabel=`RESUPPLY`;return}if(r?.kind===`medic`&&this.player.hp<this.player.maxHp-.05){this.actionLabel=`HOLD TO HEAL`;return}if(r)return;let i=this.nearbyDoor();i?this.actionLabel=i.open?`CLOSE DOOR`:`OPEN DOOR`:this.findMantle()?this.actionLabel=`CLIMB`:e&&e.ready&&(e.def.kind===`shield`||e.def.kind===`grenade`||e.def.kind===`shotgun`||e.def.kind===`rocket`||e.def.kind===`lmg`||e.def.kind===`sniper`)&&this.facingPoint(e.def.x,e.def.z)&&(this.actionLabel=e.def.kind===`shield`?`PICK UP SHIELD`:e.def.kind===`grenade`?`PICK UP GRENADES`:`PICK UP ${p[e.def.kind].toUpperCase()}`)}nearbyStation(){let e=null,t=2.35;for(let n of this.city.stations){let r=this.bases.find(e=>e.def.id===n.baseId);if(!r||r.owner!==`blue`)continue;let i=Math.hypot(n.x-this.player.x,n.z-this.player.z);i>=t||Math.abs(this.player.y-n.y)>1.6||this.facingPoint(n.x,n.z)&&(t=i,e=n)}return e}updateMedicHeal(e){let t=this.nearbyStation(),n=this.actionHeld||this.keys.has(`KeyE`);t&&t.kind===`medic`&&n&&this.player.alive&&this.player.hp<this.player.maxHp-.05&&!this.mannedTurret?(this.healing=!0,this.player.hp=Math.min(this.player.maxHp,this.player.hp+sx*e),this.healPulse-=e,this.healPulse<=0&&(this.healPulse=.55,this.floater(`+HP`)),this.player.hp>=this.player.maxHp-.05&&(this.healing=!1)):this.healing=!1}resupplyPlayer(){for(let e of this.weapons){let t=hr[e.id];e.id!==`minigun`&&(e.reserve=t.maxReserve,e.mag=t.mag)}this.grenadeCount=ox,this.player.reload=0,this.floater(`RESUPPLIED`),this.audio.pickup(`grenade`)}performAction(){if(this.actionLabel===`EXIT MORTAR`){this.exitMortar();return}if(this.actionLabel===`USE MORTAR`){let e=this.nearbyMortar();e&&this.enterMortar(e);return}if(this.mannedTurret||this.actionLabel===`EXIT TURRET`){this.exitTurret();return}if(this.actionLabel===`MAN TURRET`){let e=this.nearbyTurret();e&&this.enterTurret(e);return}if(this.ladder)return;if(this.actionLabel===`USE ZIPLINE`){let e=this.zipStationNear();e&&this.startZip(e);return}if(this.actionLabel===`GRAB PARACHUTE`){this.chuteEquipped=!0,this.audio.ui(),this.floater(`PARACHUTE EQUIPPED`);return}let e=this.nearbyLadder();if(e&&this.actionLabel===`CLIMB LADDER`)this.ladder=e,this.player.x=e.x+e.nx*.28,this.player.z=e.z+e.nz*.28,this.place(this.player);else if(this.actionLabel===`OPEN DOOR`||this.actionLabel===`CLOSE DOOR`){let e=this.nearbyDoor();e&&this.toggleDoor(e)}else if(this.actionLabel===`CLIMB`)this.climbQueued=!0;else if(this.actionLabel===`RESUPPLY`)this.nearbyStation()?.kind===`resupply`&&this.resupplyPlayer();else if(this.actionLabel!==`HOLD TO HEAL`&&this.actionLabel.startsWith(`PICK UP`))for(let e of this.pickups){if(!e.ready||e.def.kind===`medkit`||this.hasMinigun()&&![`shield`,`grenade`].includes(e.def.kind))continue;let t=Math.hypot(e.def.x-this.player.x,e.def.z-this.player.z),n=e.def.y??this.city.groundHeight(e.def.x,e.def.z);if(t<2.4&&Math.abs(this.player.y-n)<=1.6&&this.facingPoint(e.def.x,e.def.z)){this.collect(e);return}}}tryPickup(){let e=null;for(let t of this.pickups){if(!t.ready)continue;let n=Math.hypot(t.def.x-this.player.x,t.def.z-this.player.z),r=t.def.y??this.city.groundHeight(t.def.x,t.def.z);Math.abs(this.player.y-r)>1.6||(n<2.4&&(!e||n<Math.hypot(e.def.x-this.player.x,e.def.z-this.player.z))&&(e=t),n<1.35&&t.def.kind===`medkit`&&this.collect(t))}this.refreshAction(e);let t=X(`prompt`);if(this.mannedMortar)t.classList.add(`hidden`);else if(this.mannedTurret)t.classList.remove(`hidden`),t.textContent=`EXIT TURRET`;else if(this.ladder)t.classList.remove(`hidden`),t.textContent=`Ladder — forward climbs, back descends, jump dismounts`;else if(this.actionLabel)t.classList.remove(`hidden`),t.textContent=this.healing?`HEALING`:this.touchMode?this.actionLabel:this.actionLabel===`HOLD TO HEAL`?`Hold E · HOLD TO HEAL`:`E · ${this.actionLabel}`;else if(e&&e.ready&&e.def.kind===`medkit`)t.classList.remove(`hidden`),t.textContent=`${p[e.def.kind]} nearby`;else{let e=this.bases.find(e=>{let t=Math.hypot(this.player.x-e.def.x,this.player.z-e.def.z);return t<e.def.radius+4&&t>e.def.radius});e&&e.owner!==`blue`?(t.classList.remove(`hidden`),t.textContent=e.locked?`${e.def.name} is locked`:`Enter ${e.def.name} to capture`):t.classList.add(`hidden`)}}collect(e){if(e.ready=!1,e.timer=e.def.kind===`medkit`||e.def.kind===`shield`?16:24,e.mesh.visible=!1,this.audio.pickup(e.def.kind),e.def.kind===`medkit`)this.player.hp=Math.min(this.player.maxHp,this.player.hp+45),this.floater(`+MED`);else if(e.def.kind===`shield`)this.player.maxShield=Math.max(this.player.maxShield,40+this.save.upgrades.shield*10),this.player.shield=Math.min(this.player.maxShield,this.player.shield+40),this.floater(`+SHIELD`);else if(e.def.kind===`grenade`)this.grenadeCount=Math.min(ox,this.grenadeCount+2),this.floater(`+GRENADES`);else{let t=e.def.kind,n=hr[t],r=this.weapons.findIndex(e=>e.id===t),i={id:t,mag:n.mag,reserve:n.reserve};r>=0?this.weapons[r]=i:this.weapons.length<3?this.weapons.push(i):this.weapons[1]=i,this.slot=this.weapons.findIndex(e=>e.id===t),this.floater(n.name)}}thirdPersonMuzzle(){let e=this.player.model;return e.root.position.set(this.player.x,this.player.y,this.player.z),e.root.rotation.y=this.yaw,e.root.updateMatrixWorld(!0),e.flash.getWorldPosition(new V)}viewMuzzle(){this.camera.updateMatrixWorld(),this.viewmodel.updateMatrixWorld(!0);let e=this.viewmodel.getObjectByName(`muzzle-flash`),t=new V;return e?e.getWorldPosition(t):this.camera.localToWorld(t.set(.2,-.14,-.96)),t}updateTracers(e){for(let t of this.tracers){t.life-=e;let n=t.line.material;n.opacity=Math.max(0,Math.min(.95,t.life*7))}this.tracers=this.tracers.filter(e=>e.life>0||(this.scene.remove(e.line),e.line.geometry.dispose(),e.line.material.dispose(),!1))}addTracer(e,t,n){let r=t.clone().sub(e),i=r.length();if(i<.08)return;let a=this.night?2.4:1,o=new W(new wc(.02*a,.012*a,i,5,1,!0),new ds({color:n,transparent:!0,opacity:this.night?1:.92,depthWrite:!1,fog:!1}));this.flashLight&&(this.flashLight.position.copy(e),this.flashLight.color.setHex(n),this.flashLife=.07),o.position.copy(e).add(t).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new V(0,1,0),r.normalize()),this.scene.add(o),this.tracers.push({line:o,life:.14}),this.replayShots.push({t:this.time,ax:e.x,ay:e.y,az:e.z,bx:t.x,by:t.y,bz:t.z,color:n})}reload(){let e=this.currentWeapon(),t=hr[e.id];e.id!==`minigun`&&(this.player.reload>0||e.mag>=t.mag||e.reserve<=0||(this.player.reload=t.reload))}finishReload(){let e=this.currentWeapon(),t=hr[e.id].mag-e.mag,n=Math.min(t,e.reserve);e.mag+=n,e.reserve-=n}living(){return[this.player,this.commander,...this.extraCommanders,...this.bots].filter(e=>e?.alive)}bestTarget(e){let t=null,n=48;for(let r of this.living()){if(r.faction===e.faction)continue;let i=Math.hypot(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r)}return t}hasLos(e,t){let n=this.muzzle(e,!1),r=t.y+(t.crouch?.72:1.12),i=t.y+(t.crouch?.96:1.48);return!b1(n.x,n.y,n.z,t.x,r,t.z,this.city.colliders)||!b1(n.x,n.y,n.z,t.x,i,t.z,this.city.colliders)}turretSees(e,t){let n=t.y+(t.crouch?.72:1.12),r=t.y+(t.crouch?.96:1.48);return!b1(e.x,e.y,e.z,t.x,n,t.z,this.city.colliders)||!b1(e.x,e.y,e.z,t.x,r,t.z,this.city.colliders)}shotIsClear(e){if(e.aimX!==null&&e.aimY!==null&&e.aimZ!==null){let t=this.muzzle(e,!1);return!b1(t.x,t.y,t.z,e.aimX,e.aimY,e.aimZ,this.city.colliders)}let t=this.bestTarget(e);return!!(t&&this.hasLos(e,t))}flankPoint(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r)||1,a=e.strafe||1;return{x:e.x+-r/i*a*4.5+n/i*1.6,z:e.z+n/i*a*4.5+r/i*1.6}}flankHidden(e,t){let n=this.flankPoint(e,t);e.goalX=n.x,e.goalZ=n.z}sideInBase(e,t){return this.ai3v3?this.commanders().some(n=>n.alive&&n.faction===e&&Math.hypot(n.x-t.def.x,n.z-t.def.z)<=t.def.radius):e===`blue`?this.player.alive&&Math.hypot(this.player.x-t.def.x,this.player.z-t.def.z)<=t.def.radius:this.commander.alive&&Math.hypot(this.commander.x-t.def.x,this.commander.z-t.def.z)<=t.def.radius}checkEnd(){if(this.ai3v3){let e=this.commanders().filter(e=>e.faction===`blue`&&e.alive).length,t=this.commanders().filter(e=>e.faction===`red`&&e.alive).length;if(t===0&&e>0){this.duelEndReason=`elimination`,this.finish(!0);return}if(e===0&&t>0){this.duelEndReason=`elimination`,this.finish(!1);return}}let e=this.bases.find(e=>e.def.id===`red-hq`),t=this.bases.find(e=>e.def.id===`blue-hq`);if(e?.owner===`blue`)this.duelEndReason=`hq`,this.score.blue.hqBonus=C8,this.finish(!0);else if(t?.owner===`red`)this.duelEndReason=`hq`,this.score.red.hqBonus=C8,this.finish(!1);else if(!this.aiDuel&&!this.ai3v3&&this.time>=h8){this.duelEndReason=`time`;let e=this.teamScore(`blue`,!0).total,t=this.teamScore(`red`,!0).total;e===t?this.finishDraw():this.finish(e>t)}}finish(e){if(this.ended)return;this.ended=!0,this.winner=e?`blue`:`red`,this.stats.won=e;let t=this.teamScore(`blue`,!0),n=this.teamScore(`red`,!0);if(this.spectator()){if(this.ai3v3){let t=this.duelEndReason===`hq`?`captured the enemy headquarters`:`eliminated every enemy commander`;this.log(`end`,`${e?`Blue`:`Red`} ${t}. Match over.`)}else if(this.duelEndReason===`first-death`)this.log(`end`,`Duel stopped at the first commander elimination. ${e?`Blue`:`Red`} scored the elimination.`);else if(this.duelEndReason===`time`)this.log(`end`,`Time expired. ${e?`Blue`:`Red`} wins on score, ${t.total} to ${n.total}.`);else{let r=e?this.duel.blue:this.duel.red;r.coins+=120,this.log(`end`,`${e?`Blue`:`Red`} captured the enemy headquarters. Match over. Score ${t.total} to ${n.total}.`)}}else{if(this.award(e?12:1,e?`Victory`:`Defeat`,`result`),e&&this.time<h8){let e=function(e,t){return e>=t?0:Math.round(30*(1-e/t))}(this.time,h8);e>0&&this.award(e,`Early victory`,`timeBonus`)}mb(this.save),this.log(`end`,`${e?`Blue`:`Red`} wins. Score ${t.total} to ${n.total}.`)}document.pointerLockElement&&document.exitPointerLock(),this.onEnd(this.stats,this.save)}finishDraw(){if(this.ended)return;this.ended=!0,this.winner=`draw`,this.stats.won=!1;let e=this.teamScore(`blue`,!0);this.log(`end`,`Time expired. Draw at ${e.total}.`),this.spectator()||mb(this.save),document.pointerLockElement&&document.exitPointerLock(),this.onEnd(this.stats,this.save)}teamScore(e,t){let n=this.score[e],r=t?this.bases.filter(t=>t.owner===e).length:0,i=r*v8,a=n.captures*y8,o=n.commanderKills*b8+n.botKills*x8,s=n.commanderDeaths*S8;return{endBases:r,endBasePoints:i,captures:n.captures,capturePoints:a,commanderKills:n.commanderKills,botKills:n.botKills,killPoints:o,commanderDeaths:n.commanderDeaths,deathPoints:s,hqBonus:n.hqBonus,total:i+a+o+s+n.hqBonus}}syncSpawnPicker(){let e=X(`spawn-picker`);if(this.player.alive||this.spectator()){e.childElementCount&&(e.innerHTML=``),this.spawnPickerKey=``;return}this.keepSpawnChoice();let t=this.friendlyBases(`blue`),n=`${this.spawnChoice}|${t.map(e=>`${e.def.id}:${+!!e.contested}`).join(`,`)}`;n!==this.spawnPickerKey&&(this.spawnPickerKey=n,e.innerHTML=t.map(e=>{let t=e.def.id===this.spawnChoice?` selected`:``,n=e.contested||this.commanders().some(t=>t.alive&&t.faction!==`blue`&&Math.hypot(t.x-e.def.x,t.z-e.def.z)<=e.def.radius)?`<em>CONTESTED</em>`:``;return`<button class="spawn-pick${t}" type="button" data-base="${e.def.id}"><span>${e.def.name}</span>${n}</button>`}).join(``))}clockText(){let e=Math.max(0,Math.ceil(h8-this.time));return`${Math.floor(e/60)}:${(e%60).toString().padStart(2,`0`)}`}award(e,t,n){if(this.spectator())return;let r=Math.round(e*function(e){return 1+e.upgrades.coins*.1}(this.save)),i=this.save.upgrades.coins,a=n===`timeBonus`,o=a?gb(i):function(e){return Math.floor(gb(e)*hb)}(i),s=a?this.stats.coins:this.stats.coins-this.stats.coinBreakdown.timeBonus,c=Math.max(0,Math.min(r,o-s));c<=0||(this.save.coins+=c,this.stats.coins+=c,this.stats.coinBreakdown[n]+=c,mb(this.save),this.floater(`+${c} ${t}`))}floater(e){let t=document.createElement(`div`);t.className=`floater`,t.textContent=e,t.style.left=`${46+Math.random()*8}%`,t.style.top=`42%`,t.style.color=e.includes(`+`)&&e.includes(` `)?`#ffe08a`:`#ffffff`,X(`floaters`).appendChild(t),window.setTimeout(()=>t.remove(),900)}announce(e){X(`announce`).textContent=e,this.announceTimer=3.2}actorById(e){return[this.player,this.commander,...this.extraCommanders,...this.bots].find(t=>t?.id===e)??null}killWeaponLabel(e){return e in hr?hr[e].name:e===`turret`?`Turret`:e===`grenade`?`Grenade`:e===`car`?`Car Explosion`:e===`propane`||e===`propane-large`?`Propane`:e===`rocket`?`Rocket Launcher`:e===`artillery`?`Artillery`:e===`fall`?`Fall`:`Impact`}killCamName(e){return e.kind===`commander`?e.faction===`red`?`Red Commander`:`Blue Commander`:e.kind===`bot`?e.faction===`red`?`Red Bot`:`Blue Bot`:e.label||`Enemy`}enemyKiller(){let e=this.player.lastHitBy?this.actorById(this.player.lastHitBy):null;return!e||e.id===this.player.id||e.faction===this.player.faction?null:e}finitePose(e,t,n,r,i){return[e,t,n,r,i].every(e=>Number.isFinite(e))}replayActors(){return[this.player,this.commander,...this.extraCommanders,...this.bots].filter(e=>!!e)}recordReplay(){let e=!!(this.killCam&&this.time<=this.killCam.clipEnd+.05);!e&&this.time<this.replaySampleAt||(this.time>=this.replaySampleAt||e&&this.replayFrames.at(-1)?.t!==this.time)&&(this.replaySampleAt=this.time+1/wb,this.replayFrames.push({t:this.time,units:this.replayActors().map(e=>({id:e.id,x:e.x,y:e.y,z:e.z,yaw:e.kind===`player`?this.yaw:e.yaw,pitch:e.kind===`player`?this.pitch:e.pitch,crouch:e.kind===`player`?this.crouch:e.crouch,alive:e.alive,turretId:e.turretId,flash:e.flash>0})),turrets:this.turrets.map(e=>({id:e.id,yaw:e.yaw,pitch:e.model.head.rotation.x,flash:e.flash>0})),cars:this.cars.map(e=>({id:e.id,wrecked:e.wrecked})),tanks:this.tanks.map(e=>({id:e.id,alive:e.alive}))})),this.trimReplayBuffer()}trimReplayBuffer(){if(this.killCam)return;let e=this.time-Tb-Eb-.4;this.replayFrames=this.replayFrames.filter(t=>t.t>=e),this.replayShots=this.replayShots.filter(t=>t.t>=e),this.replayBlasts=this.replayBlasts.filter(t=>t.t>=e)}beginKillCam(){let e=this.enemyKiller(),t=this.player.lastHitFaction&&this.player.lastHitFaction!==this.player.faction?this.player.lastHitFaction:null,n=this.pendingBlow?.weapon??(e?.turretId?`turret`:e?.weapon)??`impact`,r=this.replayFrames[0]?.t??this.time;this.replayShownShots.clear(),this.replayShownBlasts.clear(),this.clearReplayFx(),this.killCam={killerId:e?.id??null,name:e?this.killCamName(e):t===`red`?`Red`:t===`blue`?`Blue`:`Environment`,weapon:this.killWeaponLabel(n),deathAt:this.time,clipStart:Math.max(r,this.time-Tb),clipEnd:this.time+Eb,complete:!1,x:this.player.x,y:this.player.y+1.62,z:this.player.z,yaw:Number.isFinite(this.yaw)?this.yaw:0,pitch:Number.isFinite(this.pitch)?this.pitch:0,explosive:[`grenade`,`rocket`,`car`,`propane`,`propane-large`,`mortar`,`artillery`].includes(n),gun:null,gunFlash:!1},this.recordReplay()}lerpAngle(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*n}replayFrameAt(e){if(!this.replayFrames.length)return null;let t=0;for(;t<this.replayFrames.length-1&&this.replayFrames[t+1].t<=e;)t+=1;let n=this.replayFrames[t],r=this.replayFrames[Math.min(t+1,this.replayFrames.length-1)],i=r.t-n.t;return{frame:n,next:r,alpha:i>1e-4?Math.max(0,Math.min(1,(e-n.t)/i)):0}}sampleReplayUnit(e,t,n,r){let i=e.units.find(e=>e.id===r),a=t.units.find(e=>e.id===r)??i;return!i||!a?i??null:{id:r,x:i.x+(a.x-i.x)*n,y:i.y+(a.y-i.y)*n,z:i.z+(a.z-i.z)*n,yaw:this.lerpAngle(i.yaw,a.yaw,n),pitch:i.pitch+(a.pitch-i.pitch)*n,crouch:n<.5?i.crouch:a.crouch,alive:n<1?i.alive:a.alive,turretId:n<.5?i.turretId:a.turretId,flash:i.flash||a.flash}}clearReplayFx(){for(let e of this.replayFx)this.scene.remove(e.mesh),e.mesh.traverse(e=>{if(e instanceof W){e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(e=>e.dispose()):t.dispose()}});this.replayFx=[]}spawnReplayTracer(e){let t=new V(e.ax,e.ay,e.az),n=new V(e.bx,e.by,e.bz),r=n.clone().sub(t),i=r.length();if(i<.08)return;let a=new W(new wc(.045,.03,i,6,1,!0),new ds({color:0xfff2b0,transparent:!0,opacity:1,depthWrite:!1,fog:!1}));a.position.copy(t).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new V(0,1,0),r.normalize()),this.scene.add(a),this.replayFx.push({mesh:a,until:e.t+.32});let o=new W(new nl(.16,8,6),new ds({color:0xffe08a,fog:!1}));o.position.copy(t),this.scene.add(o),this.replayFx.push({mesh:o,until:e.t+.1});let s=new W(new nl(.22,8,6),new ds({color:0xffd070,transparent:!0,opacity:.95,fog:!1}));s.position.copy(n),this.scene.add(s),this.replayFx.push({mesh:s,until:e.t+.28})}spawnReplayBlast(e){let t=new W(new nl(Math.max(.8,e.radius*.28),10,8),new ds({color:0xffb15a,transparent:!0,opacity:.8}));t.position.set(e.x,e.y,e.z),this.scene.add(t),this.replayFx.push({mesh:t,until:e.t+.55})}hideForReplay(e){e.visible&&(e.visible=!1,this.replayHidden.push(e))}applyReplayVisuals(){if(!this.killCam)return;let e=Math.min(this.killCam.clipEnd,this.killCam.clipStart+Math.max(0,this.time-this.killCam.deathAt));this.killCam.complete=this.time>=this.killCam.clipEnd;let t=this.replayFrameAt(e);if(this.replayVisuals=[],this.replayTurretVisuals=[],this.replayHidden=[],t){for(let n of this.replayActors()){this.replayVisuals.push({id:n.id,visible:n.model.root.visible,x:n.model.root.position.x,y:n.model.root.position.y,z:n.model.root.position.z,yaw:n.model.root.rotation.y,scaleY:n.model.root.scale.y,gunPitch:n.model.gun.rotation.x,flash:n.model.flash.visible,gunVisible:n.model.gun.visible,rigRotX:n.model.anim.rig.rotation.x,rigPos:[n.model.anim.rig.position.x,n.model.anim.rig.position.y,n.model.anim.rig.position.z]});let r=this.sampleReplayUnit(t.frame,t.next,t.alpha,n.id);if(!r||!this.finitePose(r.x,r.y,r.z,r.yaw,r.pitch)){n.model.root.visible=!1;continue}let i=n.kind===`bot`?1:1.12;n.model.root.scale.set(i,r.crouch?i*.68:i,i),n.model.root.position.set(r.x,r.y,r.z),n.model.root.rotation.y=r.yaw,n.model.gun.rotation.x=-r.pitch,n.model.flash.visible=r.flash;let a=n.model.anim,o=n.id===this.player.id?e-this.killCam.deathAt:r.alive?-1:1,s=o<=0?0:Math.min(1,o/g6),c=s*s*(3-2*s);a.rig.rotation.x=-c*1.42,a.rig.position.set(0,.14*c,-.25*c),a.legL.rotation.x=a.legR.rotation.x=c*.3,a.armL.rotation.x=a.armR.rotation.x=-.9-.4*c,a.torso.rotation.x=0,n.model.gun.visible=c<.01;let l=this.killCam.killerId===n.id,u=n.id===this.player.id;n.model.root.visible=!l&&(r.alive||u)}for(let e of this.turrets){this.replayTurretVisuals.push({id:e.id,yaw:e.model.head.rotation.y,pitch:e.model.head.rotation.x,flash:e.model.flash.visible});let n=t.frame.turrets.find(t=>t.id===e.id),r=t.next.turrets.find(t=>t.id===e.id)??n;n&&r&&(e.model.head.rotation.y=this.lerpAngle(n.yaw,r.yaw,t.alpha),e.model.head.rotation.x=n.pitch+(r.pitch-n.pitch)*t.alpha,e.model.flash.visible=n.flash||r.flash)}for(let e of this.cars){let n=(t.alpha<.5?t.frame:t.next).cars.find(t=>t.id===e.id);n&&e.intact.visible===n.wrecked&&(this.replayHidden.push(e.intact,e.wreck),e.intact.visible=!n.wrecked,e.wreck.visible=n.wrecked)}for(let e of this.tanks){let n=(t.alpha<.5?t.frame:t.next).tanks.find(t=>t.id===e.id);n&&e.mesh.visible!==n.alive&&(this.replayHidden.push(e.mesh),e.mesh.visible=n.alive)}for(let e of this.tracers)this.hideForReplay(e.line);for(let e of this.blasts)this.hideForReplay(e.fire),this.hideForReplay(e.core),this.hideForReplay(e.smoke);for(let e of this.grenadesLive)this.hideForReplay(e.mesh);for(let e of this.rockets)this.hideForReplay(e.mesh);this.replayShots.forEach((t,n)=>{t.t<this.killCam.clipStart||t.t>e||this.replayShownShots.has(n)||(this.replayShownShots.add(n),this.spawnReplayTracer(t))}),this.replayBlasts.forEach((t,n)=>{t.t<this.killCam.clipStart||t.t>e||this.replayShownBlasts.has(n)||(this.replayShownBlasts.add(n),this.spawnReplayBlast(t))});for(let t of this.replayFx)t.mesh.visible=e<=t.until;this.aimReplayCamera(t.frame,t.next,t.alpha)}}aimReplayCamera(e,t,n){if(!this.killCam)return;let r=this.killCam.killerId,i=r==null?null:this.sampleReplayUnit(e,t,n,r),a=this.player.x,o=this.player.y+2.4,s=this.player.z,c=this.yaw,l=-.18,u=this.player.x,d=this.player.y+1.1,f=this.player.z,p=!i;if(i&&this.finitePose(i.x,i.y,i.z,i.yaw,i.pitch)){let u=i.turretId?(()=>{let r=e.turrets.find(e=>e.id===i.turretId),a=t.turrets.find(e=>e.id===i.turretId)??r;return!r||!a?null:{yaw:this.lerpAngle(r.yaw,a.yaw,n),pitch:-(r.pitch+(a.pitch-r.pitch)*n)}})():null;a=i.x,s=i.z,o=i.y+(u?1.52:i.crouch?1.15:1.62),c=u?.yaw??i.yaw,l=u?.pitch??i.pitch,p=!1;let d=Math.min(this.killCam.clipEnd,this.killCam.clipStart+Math.max(0,this.time-this.killCam.deathAt));if(this.killCam.explosive){let e=null;for(let t of this.replayBlasts){if(t.t<this.killCam.deathAt-1.5||t.t>this.killCam.deathAt+.3)continue;let n=Math.hypot(t.x-this.player.x,t.z-this.player.z);(!e||n<Math.hypot(e.x-this.player.x,e.z-this.player.z))&&(e=t)}if(e){let t=e.x-a,n=e.z-s,r=e.y+.6-o;c=Math.atan2(t,n),l=Math.atan2(r,Math.hypot(t,n))}}let f=this.actorById(r);this.killCam.gun=u||this.killCam.explosive||!f?null:f.weapon,this.killCam.gunFlash=this.replayShots.some(e=>e.t<=d&&d-e.t<.08&&Math.hypot(e.ax-a,e.az-s)<2.5)}else{let r=this.sampleReplayUnit(e,t,n,this.player.id);r&&this.finitePose(r.x,r.y,r.z,r.yaw,r.pitch)&&(u=r.x,d=r.y+1.1,f=r.z,a=r.x-Math.sin(r.yaw)*4.2,o=r.y+2.5,s=r.z-Math.cos(r.yaw)*4.2)}this.finitePose(a,o,s,c,l)&&(this.killCam.x=a,this.killCam.y=o,this.killCam.z=s,this.killCam.yaw=c,this.killCam.pitch=Math.max(-1.2,Math.min(1.2,l)),this.camera.up.set(0,1,0),this.camera.position.set(a,o,s),p?this.camera.lookAt(u,d,f):this.camera.lookAt(a+Math.sin(c)*Math.cos(l),o+Math.sin(l),s+Math.cos(c)*Math.cos(l)))}restoreReplayVisuals(){for(let e of this.replayVisuals){let t=this.actorById(e.id);t&&(t.model.root.visible=e.visible,t.model.root.position.set(e.x,e.y,e.z),t.model.root.rotation.y=e.yaw,t.model.root.scale.y=e.scaleY,t.model.gun.rotation.x=e.gunPitch,t.model.flash.visible=e.flash,t.model.gun.visible=e.gunVisible,t.model.anim.rig.rotation.x=e.rigRotX,t.model.anim.rig.position.set(e.rigPos[0],e.rigPos[1],e.rigPos[2]))}for(let e of this.replayTurretVisuals){let t=this.turrets.find(t=>t.id===e.id);t&&(t.model.head.rotation.y=e.yaw,t.model.head.rotation.x=e.pitch,t.model.flash.visible=e.flash)}for(let e of this.replayHidden)e.visible=!0;for(let e of this.cars)e.intact.visible=!e.wrecked,e.wreck.visible=e.wrecked;for(let e of this.tanks)e.mesh.visible=e.alive;for(let e of this.replayFx)e.mesh.visible=!1;this.replayVisuals=[],this.replayTurretVisuals=[],this.replayHidden=[]}render(){let e=!(!this.killCam||this.player.alive||this.spectator()||this.overhead);e&&this.applyReplayVisuals();let t=this.player.y+(this.crouch?1.15:1.62),n=new V(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)),r=performance.now(),i=Math.min(.1,Math.max(.001,(r-(this.renderLast||r-16))/1e3));this.renderLast=r;let a=this.overhead||e?0:this.sprinting?7:0;this.fovCur+=(70+a-this.fovCur)*Math.min(1,8*i);let o=this.overhead?50:e?70:this.fovCur,s=!this.overhead&&!e&&!this.spectator()&&this.adsT>.001,c=s?o+(this.adsFov()-o)*this.adsT:o,l=this.firstPerson||!!this.mannedTurret||s&&this.adsT>.35;if(Math.abs(this.camera.fov-c)>.05&&(this.camera.fov=c,this.camera.updateProjectionMatrix()),this.sun&&this.qp.shadows&&this.player){let e=68/this.qp.shadows,t=Math.round(this.player.x/e)*e,n=Math.round(this.player.z/e)*e;this.sun.target.position.set(t,0,n),this.sun.position.set(t+30,50,n-20)}if(e)this.camera.up.set(0,1,0);else if(this.overhead)this.camera.up.set(0,0,-1),this.camera.position.set(0,156,0),this.camera.lookAt(0,0,0);else if(this.spectator()){let e=this.commanders().filter(e=>e.alive),t=e.length?e:this.commanders(),n=t.reduce((e,t)=>e+t.x,0)/t.length,r=t.reduce((e,t)=>e+t.z,0)/t.length,i=this.debugFocus?this.debugFocus.x:this.fightFocus?this.fightFocus.x*.65+n*.35:n,a=this.debugFocus?this.debugFocus.z:this.fightFocus?this.fightFocus.z*.65+r*.35:r;this.debugFocus?this.camera.position.set(this.debugFocus.cx,this.debugFocus.cy,this.debugFocus.cz):this.camera.position.set(i+11,13.5,a-15),this.camera.lookAt(i,this.debugFocus?1.05:1.5,a)}else if(l){if(this.mannedTurret){let e=this.mannedTurret;this.camera.position.set(e.x-Math.sin(this.yaw)*.42,e.y+eb+.52,e.z-Math.cos(this.yaw)*.42)}else if(this.camera.position.set(this.player.x,t-this.landDip,this.player.z),this.headBob&&!e){let e=this.grounded&&!this.ladder&&!this.mantle?Math.hypot(this.mvx,this.mvz)*(this.sprinting?1.5:1):0;this.bobAmt+=(Math.min(1.4,e)-this.bobAmt)*Math.min(1,9*i),this.bobPhase+=i*(6+5*this.bobAmt);let t=.022*this.bobAmt*(1-this.adsT*.8),n=Math.cos(this.yaw),r=-Math.sin(this.yaw),a=Math.cos(this.bobPhase)*t*.6;this.camera.position.x+=n*a,this.camera.position.z+=r*a,this.camera.position.y+=Math.abs(Math.sin(this.bobPhase))*t*1.4-t*.7}this.camera.lookAt(this.camera.position.clone().add(n))}else{let e=this.indoorShell(),r=this.mannedTurret?4.4:e?2.15:5.1,i=new V(this.player.x-Math.sin(this.yaw)*r+Math.cos(this.yaw)*.85,t+(this.mannedTurret?.72:1.15)-this.pitch*1.1,this.player.z-Math.cos(this.yaw)*r-Math.sin(this.yaw)*.85),a=new V(this.player.x,t,this.player.z),o=i.clone().sub(a),s=o.length();o.normalize();let c=s;for(let e of p1(this.city.colliders,a.x,a.z,i.x,i.z,.3)){let t=m1(a.x,a.y,a.z,o.x,o.y,o.z,e,s);t!==null&&(c=Math.min(c,Math.max(.4,t-.2)))}this.camera.position.copy(a).add(o.multiplyScalar(c));for(let e of f1(this.city.colliders,this.camera.position.x-.3,this.camera.position.x+.3,this.camera.position.z-.3,this.camera.position.z+.3)){let t=this.camera.position;t.x>e.minX&&t.x<e.maxX&&t.z>e.minZ&&t.z<e.maxZ&&t.y>e.minY&&t.y<s1(e,t.x,t.z)&&this.camera.position.lerp(a,.72)}e&&(this.camera.position.x=Math.max(e.minX+.42,Math.min(e.maxX-.42,this.camera.position.x)),this.camera.position.z=Math.max(e.minZ+.42,Math.min(e.maxZ-.42,this.camera.position.z)),this.camera.position.y=Math.min(this.camera.position.y,e.roofY-.28),this.camera.position.y=Math.max(this.camera.position.y,this.player.y+.85));let l=a.clone().add(n.multiplyScalar(8));l.y+=.15,this.camera.lookAt(l)}if(this.shake>0&&!e&&!this.overhead&&!this.spectator()){let e=this.shake;this.camera.position.x+=(Math.random()-.5)*.22*e,this.camera.position.y+=(Math.random()-.5)*.22*e,this.camera.position.z+=(Math.random()-.5)*.22*e,this.camera.rotateZ((Math.random()-.5)*.05*e)}let u=e&&this.killCam?this.killCam.gun:null;if(this.viewmodel.visible=u?!0:l&&!this.scoped()&&this.player.alive&&!this.mannedTurret&&!this.mannedMortar&&!this.overhead&&!this.killCam,this.viewmodel.visible){let e=u??this.currentWeapon().id;this.viewmodel.userData.weapon!==e&&T6(this.viewmodel,e);let t=Math.max(.2,hr[e].reload);if(E6(this.viewmodel,u?0:this.adsT,!u&&this.player.reload>0?1-this.player.reload/t:-1,this.minigunAngle),this.headBob&&!u){let e=this.yaw-this.lastYaw;e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2);let t=this.pitch-this.lastPitch,n=Math.min(1,10*i);this.swayX+=(Math.max(-.05,Math.min(.05,e*.6))-this.swayX)*n,this.swayY+=(Math.max(-.04,Math.min(.04,-t*.6))-this.swayY)*n;let r=1-this.adsT*.85;this.viewmodel.position.x+=(this.swayX+Math.cos(this.bobPhase)*.006*this.bobAmt)*r,this.viewmodel.position.y+=(this.swayY-Math.abs(Math.sin(this.bobPhase))*.008*this.bobAmt)*r,this.viewmodel.rotation.z+=this.swayX*1.2*r}}this.lastYaw=this.yaw,this.lastPitch=this.pitch,this.landDip=Math.max(0,this.landDip-i*.5-this.landDip*i*4);let d=this.viewmodel.getObjectByName(`muzzle-flash`);d&&(d.visible=this.viewmodel.visible&&(u?!!this.killCam?.gunFlash:this.viewFlash>0)),e||(this.player.model.root.visible=this.player.alive&&!l),this.sky.position.copy(this.camera.position),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera),e&&this.restoreReplayVisuals()}syncHud(){if(!this.player)return;let e=Math.max(0,this.player.hp);X(`health-fill`).style.width=`${e/this.player.maxHp*100}%`,X(`health-text`).textContent=`HP ${Math.ceil(e)}`;let t=Math.max(1,this.player.maxShield);X(`shield-fill`).style.width=`${this.player.shield/t*100}%`,X(`shield-text`).textContent=`SHD ${Math.ceil(this.player.shield)}`;let n=this.currentWeapon(),r=hr[this.spectator()?`carbine`:n.id];X(`weapon-name`).textContent=r.name,X(`ammo-text`).textContent=this.spectator()?`BLUE ${this.commanders().filter(e=>e.faction===`blue`&&e.alive).length} · RED ${this.commanders().filter(e=>e.faction===`red`&&e.alive).length}`:this.player.reload>0?`RELOADING`:n.id===`minigun`?`${n.mag} · G ${this.grenadeCount}`:`${n.mag} / ${n.reserve} · G ${this.grenadeCount}`;let i=this.player.alive&&!this.spectator()&&!this.mannedTurret&&!this.mannedMortar&&!this.killCam,a=i&&this.player.reload>0,o=i&&!a&&n.mag<=0,s=X(`ammo-text`);s.classList.toggle(`empty`,o),s.classList.toggle(`low`,i&&!o&&n.mag/r.mag<.25);let c=X(`ammo-warn`);if(c.classList.toggle(`hidden`,!o),o&&(c.textContent=n.reserve>0?`RELOAD`:`EMPTY`),X(`reload-ring`).classList.toggle(`hidden`,!a),a){let e=Math.max(0,Math.min(1,1-this.player.reload/Math.max(.2,r.reload)));X(`reload-arc`).style.strokeDashoffset=String(175.93*(1-e))}let l=X(`btn-grenade`);l.textContent=`NADE ${this.grenadeCount}`,X(`match-clock`).textContent=this.clockText();let u=this.teamScore(`blue`,!0),d=this.teamScore(`red`,!0);X(`match-score`).textContent=`BLUE ${u.total} · RED ${d.total}`,X(`sprint-flag`).classList.toggle(`hidden`,!this.sprinting);let f=X(`btn-action`),p=!!this.actionLabel&&this.player.alive&&!this.spectator();f.classList.toggle(`hidden`,!p),f.textContent=this.healing?`HEALING`:this.actionLabel||`ACTION`,X(`health-fill`).parentElement?.classList.toggle(`healing`,this.healing),X(`desktop-hint`).classList.toggle(`hidden`,p||this.touchMode),X(`hitmarker`).classList.toggle(`hidden`,this.hitTimer<=0&&this.headTimer<=0),X(`hitmarker`).classList.toggle(`head`,this.headTimer>0),X(`damage-vignette`).classList.toggle(`on`,this.hurtTimer>0),this.syncTactical(),X(`respawn`).classList.toggle(`hidden`,this.player.alive||this.spectator());let m=!!this.killCam&&!this.player.alive&&!this.spectator();X(`killcam`).classList.toggle(`hidden`,!m),m&&this.killCam&&(X(`killcam`).textContent=this.killCam.complete?`KILL CAM REPLAY — ${this.killCam.name} (${this.killCam.weapon}) · REPLAY COMPLETE`:`KILL CAM REPLAY — ${this.killCam.name} (${this.killCam.weapon})`),X(`crosshair`).classList.toggle(`hidden`,m),X(`touch`).classList.toggle(`hidden`,!this.touchMode||!this.running||!this.player.alive||this.spectator()),X(`respawn-time`).textContent=`Redeploy in ${Math.max(0,this.playerRespawn).toFixed(1)}`,this.syncSpawnPicker(),this.announceTimer<=0&&X(`announce`).textContent&&(X(`announce`).textContent=``);let h=X(`base-strip`);h.innerHTML=this.bases.map(e=>{let t=e.locked?` 🔒`:``;return`<span class="base-chip ${e.owner}">${e.def.name}${t}</span>`}).join(``);let g=this.bases.find(e=>this.player.alive&&Math.hypot(this.player.x-e.def.x,this.player.z-e.def.z)<=e.def.radius),_=X(`capture-hud`);if(g){_.classList.remove(`hidden`),X(`capture-name`).textContent=g.def.name,X(`capture-status`).textContent=g.locked?`Locked — clear their other bases`:g.contested?`Contested`:g.owner===`blue`?`Secured`:g.capturing===`blue`?S1(g.owner,`blue`)===`neutralize`?`NEUTRALIZING`:`CAPTURING`:g.owner===`neutral`?`Neutral — stand to capture`:`Stand to neutralize`;let e=X(`capture-arc`),t=g.owner===`blue`?1:g.capturing===`blue`?g.progress:0;e.style.strokeDashoffset=String(188.4*(1-t))}else _.classList.add(`hidden`);if(this.drawMinimap(),X(`btn-mute`).textContent=this.save.muted?`OFF`:`SND`,this.refreshAutoButton(),this.spectator()){let e=this.commanders().filter(e=>e.faction===`blue`&&e.alive).length,t=this.commanders().filter(e=>e.faction===`red`&&e.alive).length;X(`duel-banner`).textContent=this.ai3v3?`3V3  ${this.time.toFixed(0)}s  ·  BLUE ${e}/3  ·  RED ${t}/3  ·  NO BOTS  ·  NO REVIVES`:this.aiMatch?`AI MATCH  ${this.clockText()}  ·  BLUE ${u.total}  ·  RED ${d.total}  ·  BOTS ${this.bots.filter(e=>e.alive).length}`:`AI DUEL  ${this.time.toFixed(0)}s  ·  BLUE ${Math.ceil(Math.max(0,this.player.hp))} HP  ·  RED ${Math.ceil(Math.max(0,this.commander.hp))} HP  ·  NO BOTS`}}syncTactical(){let e=this.player.alive&&!this.spectator();X(`btn-ads`).classList.toggle(`on`,this.ads),X(`crosshair`).classList.toggle(`ads`,this.adsT>.5),X(`scope`).classList.toggle(`hidden`,!(e&&this.scoped()));let t=e&&this.player.protectUntil>this.time;X(`protect-shimmer`).classList.toggle(`on`,t),this.arcs=this.arcs.filter(e=>this.time-e.born<Sx);let n=X(`damage-arcs`);for(;n.children.length<this.arcs.length;){let e=document.createElement(`i`);e.className=`dmg-arc`,n.appendChild(e)}for(let t=0;t<n.children.length;t++){let r=n.children[t],i=this.arcs[t];if(!i||!e){r.style.opacity=`0`;continue}let a=-i.angle*180/Math.PI;r.style.transform=`rotate(${a.toFixed(1)}deg)`,r.style.opacity=String(Math.max(0,1-(this.time-i.born)/Sx).toFixed(2))}this.feed=this.feed.filter(e=>this.time-e.born<bx);let r=this.feed.map(e=>`${e.born}:${e.text}:${+(this.time-e.born>4)}`).join(`|`);r!==this.feedKey&&(this.feedKey=r,X(`killfeed`).innerHTML=this.feed.map(e=>{let t=this.time-e.born>4?` fade`:``;return`<div class="feed-row ${e.killer}${t}">${e.text}</div>`}).join(``));for(let e of[`follow`,`attack`,`hold`])X(`squad-${e}`).classList.toggle(`on`,this.squadOrder===e&&this.squadIds.size>0);X(`squad-strip`).classList.toggle(`hidden`,!e||!this.touchMode);let i=X(`btn-streak`),a=this.uavReady?`UAV`:this.minigunReady?`MINIGUN`:this.artilleryReady?`ARTILLERY`:``,o=Math.max(0,this.uavUntil-this.time);i.classList.toggle(`hidden`,!e||!a&&o<=0),i.textContent=a?`${a} [Q]`:`UAV ${Math.ceil(o)}s`,i.classList.toggle(`ready`,!!a),X(`streak-count`).textContent=e&&this.streak>0?`STREAK ${this.streak}`:``,X(`chute-ind`).textContent=e&&this.chuteEquipped&&!this.chuteOpen?`PARACHUTE`:``}enemyRevealed(e){if(this.time<this.uavUntil)return!0;for(let t of this.living())if(t.faction!==e.faction&&Math.hypot(t.x-e.x,t.z-e.z)<30)return!0;return!1}drawMinimap(){let e=X(`minimap`),t=e.getContext(`2d`);if(!t)return;let n=e.width,r=e.height;t.clearRect(0,0,n,r),t.fillStyle=`rgba(10,14,18,0.85)`,t.fillRect(0,0,n,r);let i=(n-16)/(this.city.half*2),a=e=>n/2-e*i,o=e=>r/2-e*i;t.fillStyle=`rgba(255,255,255,0.07)`;for(let e of this.city.roads)t.fillRect(a(e.x+e.w/2),o(e.z+e.d/2),e.w*i,e.d*i);t.strokeStyle=`rgba(255,255,255,0.08)`,t.strokeRect(6,6,n-12,r-12);for(let e of this.bases)t.fillStyle=e.owner===`blue`?`#3d8bfd`:e.owner===`red`?`#e24b4b`:`#d5dde6`,t.beginPath(),t.arc(a(e.def.x),o(e.def.z),e.def.home?5:4,0,Math.PI*2),t.fill(),e.locked&&(t.fillStyle=`#f2f5f8`,t.fillRect(a(e.def.x)-2,o(e.def.z)-2,4,4));let s=!this.spectator(),c=this.time<this.uavUntil;if(c){let e=this.time*2.2%(Math.PI*2);t.strokeStyle=`rgba(120,255,170,0.35)`,t.beginPath(),t.moveTo(n/2,r/2),t.lineTo(n/2+Math.cos(e)*n*.7,r/2+Math.sin(e)*r*.7),t.stroke(),t.strokeStyle=`rgba(120,255,170,0.5)`,t.strokeRect(6,6,n-12,r-12)}for(let e of this.bots){if(!e.alive)continue;let n=e.faction!==this.player.faction;s&&n&&!this.enemyRevealed(e)||(t.fillStyle=e.faction===`blue`?`#8cbcff`:`#ff9a9a`,t.fillRect(a(e.x)-1.5,o(e.z)-1.5,3,3),this.squadIds.has(e.id)&&(t.strokeStyle=`#ffffff`,t.strokeRect(a(e.x)-3,o(e.z)-3,6,6)),c&&n&&(t.strokeStyle=`rgba(255,90,90,0.8)`,t.beginPath(),t.arc(a(e.x),o(e.z),4+2*Math.sin(this.time*6),0,Math.PI*2),t.stroke()))}for(let e of this.commanders()){if(!e.alive||e===this.player)continue;let n=e.faction!==this.player.faction;s&&n&&!this.enemyRevealed(e)||(t.fillStyle=e.faction===`blue`?`#9ec5ff`:`#ffd36a`,t.beginPath(),t.arc(a(e.x),o(e.z),4,0,Math.PI*2),t.fill(),c&&n&&(t.strokeStyle=`rgba(255,90,90,0.9)`,t.beginPath(),t.arc(a(e.x),o(e.z),7+2*Math.sin(this.time*6),0,Math.PI*2),t.stroke()))}this.player.alive&&(t.save(),t.translate(a(this.player.x),o(this.player.z)),t.rotate(-(this.spectator()?this.player.yaw:this.yaw)),t.fillStyle=`#ffffff`,t.beginPath(),t.moveTo(0,-6),t.lineTo(4,5),t.lineTo(-4,5),t.closePath(),t.fill(),t.restore())}};function e5(e,t){return e<t*.55?1:Math.max(.45,1-(e-t*.55)/t)}var t5=document.getElementById(`view`),Z=pb(),Q=null,n5=document.getElementById(`menu`),r5=document.getElementById(`setup`),i5=document.getElementById(`settings`),a5=document.getElementById(`armory`),o5=document.getElementById(`help`),s5=document.getElementById(`hud`),c5=document.getElementById(`pause`),l5=document.getElementById(`results`);function $(e,t){e.classList.toggle(`hidden`,!t)}function u5(){document.getElementById(`menu-coins`).textContent=String(Z.coins),document.getElementById(`menu-loadout`).textContent=hr[Z.loadout].name,document.getElementById(`armory-coins`).textContent=String(Z.coins)}function d5(){u5();let e=document.getElementById(`weapon-list`);e.innerHTML=``;for(let t of us){let n=hr[t],r=Z.unlocked.includes(t),i=document.createElement(`div`);i.className=`shop-row${Z.loadout===t?` selected`:``}`,i.innerHTML=`<div><strong>${n.name}</strong><p>${r?`Unlocked`:`${n.unlockCost} coins`} · ${n.damage} dmg · ${n.mag} mag</p></div>`;let a=document.createElement(`button`);a.className=`btn`,a.type=`button`,r?(a.textContent=Z.loadout===t?`Equipped`:`Equip`,a.disabled=Z.loadout===t,a.addEventListener(`click`,()=>{Z.loadout=t,mb(Z),d5()})):(a.textContent=`Unlock`,a.disabled=Z.coins<n.unlockCost,a.addEventListener(`click`,()=>{Z.coins<n.unlockCost||(Z.coins-=n.unlockCost,Z.unlocked.push(t),Z.loadout=t,mb(Z),Q?.audio.ui(),d5())})),i.appendChild(a),e.appendChild(i)}let t=document.getElementById(`upgrade-list`);t.innerHTML=``;for(let e of il){let n=Z.upgrades[e.id],r=document.createElement(`div`);r.className=`shop-row`,r.innerHTML=`<div><strong>${e.name}</strong><p>Rank ${n}/${e.max} · ${e.blurb}</p></div>`;let i=document.createElement(`button`);if(i.className=`btn`,i.type=`button`,n>=e.max)i.textContent=`Maxed`,i.disabled=!0;else{let t=e.costs[n];i.textContent=`${t}c`,i.disabled=Z.coins<t,i.addEventListener(`click`,()=>f5(e.id))}r.appendChild(i),t.appendChild(r)}}function f5(e){let t=il.find(t=>t.id===e);if(!t)return!1;let n=Z.upgrades[e];if(n>=t.max)return!1;let r=t.costs[n];return Z.coins<r?!1:(Z.coins-=r,Z.upgrades[e]=n+1,mb(Z),d5(),!0)}var p5=!1;function m5(e){p5=e,$(document.getElementById(`armory-note`),e),$(document.getElementById(`btn-armory-deploy`),!e)}var h5=`urban-front-autofire`;function g5(){if(Q)return Q.getAutoFire();try{let e=localStorage.getItem(h5);if(e!==null)return e===`1`}catch{}return window.matchMedia(`(pointer: coarse)`).matches||window.innerWidth<900}function _5(e){Z.muted=e,mb(Z),Q?.setMuted(e)}var v5=d();function y5(){for(let[e,t]of[[`sens-range`,`sens-val`],[`pause-sens-range`,`pause-sens-val`]])document.getElementById(e).value=String(v5),document.getElementById(t).textContent=`${v5.toFixed(2)}×`}function b5(){y5(),document.getElementById(`btn-set-auto`).textContent=g5()?`ON`:`OFF`,document.getElementById(`btn-set-mute`).textContent=Z.muted?`OFF`:`ON`,document.getElementById(`btn-set-bob`).textContent=d3()?`ON`:`OFF`,document.getElementById(`btn-set-quality`).textContent=u3().toUpperCase()}function x5(){y5(),document.getElementById(`btn-pause-auto`).textContent=`Auto-Fire: ${Q?.getAutoFire()?`ON`:`OFF`}`,document.getElementById(`btn-pause-mute`).textContent=`Mute: ${Z.muted?`ON`:`OFF`}`}for(let e of[`sens-range`,`pause-sens-range`])document.getElementById(e).addEventListener(`input`,e=>{v5=f(Number(e.target.value)),Q?.setSensitivity(v5),y5()});function S5(){Q?.setPaused(!0),x5(),$(c5,!0)}function C5(){Q?.setPaused(!1),$(c5,!1)}function w5(){m5(!1),Q?.stop(),$(n5,!0),$(r5,!1),$(i5,!1),$(a5,!1),$(o5,!1),$(s5,!1),$(c5,!1),$(l5,!1),u5()}var T5=new URLSearchParams(location.search),E5=T5.get(`mode`)===`ai-duel`,e7=T5.get(`mode`)===`ai-3v3`,t7=T5.get(`mode`)===`ai-match`,n7=E5||e7||t7,r7=t7?T5.get(`bots`)!==`0`:T5.get(`bots`)===`1`,i7=T5.get(`revives`)===`1`,a7=Math.max(1,Math.min(8,Number(T5.get(`speed`)||(n7?4:1))||1)),o7=T4(T5.get(`map`))?T5.get(`map`):`residential`,s7=T5.get(`time`)===`night`||T5.get(`night`)===`1`,c7=T5.get(`difficulty`),l7=o(c7)?c7:function(){try{let e=localStorage.getItem(nu);if(o(e))return e}catch{}return`normal`}();function u7(){document.querySelectorAll(`#difficulty-select .seg-btn`).forEach(e=>e.classList.toggle(`on`,e.dataset.difficulty===l7)),document.querySelectorAll(`#map-select .seg-btn`).forEach(e=>e.classList.toggle(`on`,e.dataset.map===o7)),document.querySelectorAll(`#time-select .seg-btn`).forEach(e=>e.classList.toggle(`on`,e.dataset.time===`night`===s7));let e=document.getElementById(`map-blurb`);e&&(e.textContent=w4.find(e=>e.id===o7)?.blurb??``)}function d7(){Z=pb(),$(n5,!1),$(r5,!1),$(i5,!1),$(a5,!1),$(o5,!1),$(l5,!1),$(c5,!1),$(s5,!0),Q&&Q.stop(),(Q=new Ex(t5,Z,f7,{aiDuel:E5,ai3v3:e7,aiMatch:t7,bots:!n7||r7,revives:!e7||i7,simSpeed:n7?a7:1,map:o7,night:s7,difficulty:l7})).start(),window.__UF__=p7()}function f7(e,t){Z=t,$(s5,!1),$(l5,!0);let n=Q?.getMatchReport(),r=!!(E5&&n?.endReason===`first-death`),i=n?.endReason===`time`,a=n?.winner===`draw`;if(document.getElementById(`result-kicker`).textContent=r?`First Elimination`:e7?`3v3 Simulation Complete`:t7?`AI Match Complete`:E5?`AI Duel Complete`:i?`Time Expired`:e.won?`Headquarters Secured`:`Headquarters Lost`,document.getElementById(`result-title`).textContent=r?`${n?.lastBlow?.killer===`blue`?`Blue`:`Red`} Eliminated ${n?.lastBlow?.victim===`blue`?`Blue`:`Red`}`:a?`Draw`:n7?n?.winner===`blue`||e.won?`Blue Wins`:`Red Wins`:e.won?`Victory`:`Defeat`,e7&&n){let e=(n.commanders??[]).map(e=>`<div><span>${e.name}</span><strong>${e.kills}K / ${e.deaths}D · ${e.damage} dmg · ${e.captures} cap · ${e.weapons.join(`, `)}</strong></div>`).join(``);document.getElementById(`result-lines`).innerHTML=`
      <div><span>Winner</span><strong>${n.winner===`blue`?`Blue`:`Red`}</strong></div>
      <div><span>Ended by</span><strong>${n.endReason===`hq`?`Headquarters capture`:`Enemy commanders eliminated`}</strong></div>
      <div><span>Match time</span><strong>${n.duration.toFixed(1)}s</strong></div>
      <div><span>Soldier bots spawned</span><strong>${n.botsSpawned}</strong></div>
      ${e}
    `}else E5&&n?document.getElementById(`result-lines`).innerHTML=`
      <div><span>Stopped</span><strong>${r?`First commander death`:`Headquarters capture`}</strong></div>
      <div><span>Match time</span><strong>${n.duration.toFixed(1)}s</strong></div>
      <div><span>Elimination</span><strong>${n.lastBlow?`${n.lastBlow.killer} downed ${n.lastBlow.victim} with ${n.lastBlow.weapon}`:`None`}</strong></div>
      <div><span>Blue captures / kills / deaths</span><strong>${n.blue.basesCaptured} / ${n.blue.kills} / ${n.blue.deaths}</strong></div>
      <div><span>Red captures / kills / deaths</span><strong>${n.red.basesCaptured} / ${n.red.kills} / ${n.red.deaths}</strong></div>
      <div><span>Blue damage / coins</span><strong>${Math.round(n.blue.damageDealt)} / ${n.blue.coins}</strong></div>
      <div><span>Red damage / coins</span><strong>${Math.round(n.red.damageDealt)} / ${n.red.coins}</strong></div>
      <div><span>Soldier bots spawned</span><strong>${n.botsSpawned}</strong></div>
    `:document.getElementById(`result-lines`).innerHTML=`${function(e){if(!e?.score)return``;let t=e.score.blue,n=e.score.red,r=e.endReason===`hq`?`Headquarters capture`:e.endReason===`time`?`Timer expired`:e.endReason??`Match over`,i=(e,t,n)=>`<tr><td>${e}</td><td class="blue">${t}</td><td class="red">${n}</td></tr>`;return`
    <div><span>Winner</span><strong>${e.winner===`draw`?`Draw`:e.winner===`red`?`Red`:`Blue`}</strong></div>
    <div><span>Ended by</span><strong>${r}</strong></div>
    <div><span>Match time</span><strong>${e.duration.toFixed(1)}s</strong></div>
    <table class="scoreboard">
      <thead><tr><th>Score</th><th class="blue">Blue</th><th class="red">Red</th></tr></thead>
      <tbody>
        ${i(`End bases`,`${t.endBases} · ${t.endBasePoints}`,`${n.endBases} · ${n.endBasePoints}`)}
        ${i(`Captures`,`${t.captures} · ${t.capturePoints}`,`${n.captures} · ${n.capturePoints}`)}
        ${i(`Commander kills`,`${t.commanderKills} · ${t.killPoints}`,`${n.commanderKills} · ${n.killPoints}`)}
        ${i(`Bot kills`,`${t.botKills} · 0`,`${n.botKills} · 0`)}
        ${i(`Commander deaths`,`${t.commanderDeaths} · ${t.deathPoints}`,`${n.commanderDeaths} · ${n.deathPoints}`)}
        ${i(`HQ bonus`,t.hqBonus,n.hqBonus)}
        ${i(`Total score`,t.total,n.total)}
      </tbody>
    </table>
  `}(n)}${t7?``:`
    <div><span>Bases captured</span><strong>${e.captures}</strong></div>
    <div><span>Soldiers eliminated</span><strong>${e.botKills}</strong></div>
    <div><span>Commanders eliminated</span><strong>${e.commanderKills}</strong></div>
    <div><span>Coins: kills</span><strong>${e.coinBreakdown.kills}</strong></div>
    <div><span>Coins: base captures</span><strong>${e.coinBreakdown.captures}</strong></div>
    <div><span>Coins: ${e.won?`victory`:`match result`}</span><strong>${e.coinBreakdown.result}</strong></div>
    <div><span>Coins: early victory time bonus</span><strong>${e.coinBreakdown.timeBonus}</strong></div>
    <div><span>Coins earned (your cap: ${gb(Z.upgrades.coins)})</span><strong>${e.coins}</strong></div>
    <div><span>Coin balance</span><strong>${Z.coins}</strong></div>`}`}function p7(){return{ready:!0,getState:()=>Q?.debug()??null,startMatch:()=>d7(),setView:e=>{Q&&Q.debug().firstPerson!==e&&Q.toggleView()},teleport:(e,t,n)=>Q?.teleport(e,t,n),face:e=>Q?.face(e),look:(e,t)=>Q?.look(e,t),rayBlocked:(e,t,n,r,i,a)=>Q?.rayBlocked(e,t,n,r,i,a)??!1,jump:()=>Q?.queueJump(),climb:()=>Q?.queueClimb(),action:()=>Q?.useAction(),holdAction:e=>Q?.holdAction(e),drainSupplies:()=>Q?.drainSupplies(),freezeAi:e=>Q?.freezeAi(e),placeUnit:(e,t,n)=>Q?.placeUnit(e,t,n),mountUnit:(e,t)=>Q?.mountUnit(e,t),launchGrenade:(e,t,n,r,i,a,o)=>Q?.launchGrenade(e,t,n,r,i,a,o),setSprint:e=>Q?.setSprint(e),giveCoins:e=>{Z.coins+=e,mb(Z),u5()},openArmory:()=>{d5(),$(n5,!1),$(l5,!1),$(a5,!0)},buyUpgrade:e=>f5(e),equip:e=>Z.unlocked.includes(e)?(Z.loadout=e,mb(Z),!0):!1,getSave:()=>pb(),hurtCommander:e=>Q?.hurtCommander(e),hurtPlayer:e=>Q?.hurtPlayer(e),hurtUnit:(e,t)=>Q?.hurtUnit(e,t),holdFire:e=>Q?.holdFire(e),chooseSpawn:e=>Q?.chooseSpawn(e)??!1,watchHold:()=>Q?.watchHold()??!1,hurtTurret:(e,t)=>Q?.hurtTurret(e,t),hurtCar:(e,t)=>Q?.hurtCar(e,t),blowTank:e=>Q?.blowTank(e),throwGrenade:()=>Q?.throwGrenade(),useMortar:()=>Q?.useMortar()??!1,aimMortar:(e,t)=>Q?.aimMortarAt(e,t),fireMortar:()=>Q?.fireMortarNow(),leaveMortar:()=>Q?.leaveMortar(),setOverhead:e=>Q?.setOverhead(e),focusFight:(e,t)=>Q?.focusFight(e,t),getMatchReport:()=>Q?.getMatchReport()??null}}document.querySelectorAll(`#difficulty-select .seg-btn`).forEach(e=>e.addEventListener(`click`,()=>{o(e.dataset.difficulty)&&(l7=e.dataset.difficulty);try{localStorage.setItem(nu,l7)}catch{}u7()})),document.querySelectorAll(`#map-select .seg-btn`).forEach(e=>e.addEventListener(`click`,()=>{T4(e.dataset.map)&&(o7=e.dataset.map),u7()})),document.querySelectorAll(`#time-select .seg-btn`).forEach(e=>e.addEventListener(`click`,()=>{s7=e.dataset.time===`night`,u7()})),u7(),document.getElementById(`btn-deploy`).addEventListener(`click`,()=>{Q?.audio.unlock(),d7()}),document.getElementById(`btn-armory`).addEventListener(`click`,()=>{d5(),$(n5,!1),$(a5,!0)}),document.getElementById(`btn-single`).addEventListener(`click`,()=>{u7(),$(n5,!1),$(r5,!0)}),document.getElementById(`btn-setup-back`).addEventListener(`click`,()=>{$(r5,!1),$(n5,!0)}),document.getElementById(`btn-settings`).addEventListener(`click`,()=>{b5(),$(n5,!1),$(i5,!0)}),document.getElementById(`btn-settings-back`).addEventListener(`click`,()=>{$(i5,!1),$(n5,!0)}),document.getElementById(`btn-set-auto`).addEventListener(`click`,()=>{(function(e){if(Q)Q.setAutoFire(e);else try{localStorage.setItem(h5,e?`1`:`0`)}catch{}})(!g5()),b5()}),document.getElementById(`btn-set-mute`).addEventListener(`click`,()=>{_5(!Z.muted),b5()}),document.getElementById(`btn-set-bob`).addEventListener(`click`,()=>{(function(e){try{localStorage.setItem(c3,e?`1`:`0`)}catch{}})(!d3()),b5()}),document.getElementById(`btn-set-quality`).addEventListener(`click`,()=>{(function(e){try{localStorage.setItem(s3,e)}catch{}})(l3[(l3.indexOf(u3())+1)%l3.length]),b5()}),document.getElementById(`btn-help`).addEventListener(`click`,()=>{$(n5,!1),$(o5,!0)}),document.getElementById(`btn-help-back`).addEventListener(`click`,()=>{$(o5,!1),$(n5,!0)}),document.getElementById(`btn-armory-back`).addEventListener(`click`,()=>{$(a5,!1),p5?(m5(!1),x5(),$(c5,!0)):(l5.classList.contains(`hidden`)?$(n5,!0):$(l5,!0),u5())}),document.getElementById(`btn-armory-deploy`).addEventListener(`click`,()=>d7()),document.getElementById(`btn-pause`).addEventListener(`click`,()=>S5()),document.getElementById(`btn-resume`).addEventListener(`click`,()=>C5()),document.getElementById(`btn-pause-loadout`).addEventListener(`click`,()=>{m5(!0),d5(),$(c5,!1),$(a5,!0)});var m7=()=>{Q?.toggleAutoFire(),x5()};document.getElementById(`btn-pause-auto`).addEventListener(`click`,m7),document.getElementById(`btn-auto`).addEventListener(`click`,m7),document.getElementById(`btn-pause-mute`).addEventListener(`click`,()=>{_5(!Z.muted),x5()}),document.getElementById(`btn-quit`).addEventListener(`click`,()=>w5()),document.getElementById(`btn-mute`).addEventListener(`click`,()=>_5(!Z.muted)),document.getElementById(`btn-again`).addEventListener(`click`,()=>d7()),document.getElementById(`btn-result-armory`).addEventListener(`click`,()=>{d5(),$(l5,!1),$(a5,!0)}),document.getElementById(`btn-result-menu`).addEventListener(`click`,()=>w5()),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&Q&&!s5.classList.contains(`hidden`)&&!p5&&l5.classList.contains(`hidden`)&&(c5.classList.contains(`hidden`)?S5():C5())}),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`,{scope:`./`}).catch(()=>{})}),u5(),window.__UF__=p7(),$(s5,!1),n7&&d7(),t5.getContext(`webgl2`)||t5.getContext(`webgl`)||(document.getElementById(`menu-loadout`).textContent=`WebGL unavailable`);