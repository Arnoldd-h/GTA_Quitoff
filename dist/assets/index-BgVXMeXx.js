(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var or=`attached`,is=1e3,cu=1001,ip=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,N=35840,P=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,F=2303,ut=2400,dt=2401,ft=2402,I=2500,pt=3200,mt=`srgb`,L=`srgb-linear`,R=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,z(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log2(e))}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:V,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*nn},radToDeg:function(e){return e*rn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new U,hn=new pn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new W,_n=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?R:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:R,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=bt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new U,tr=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cu,i=cu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=an(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x-=Math.floor(e.x);break;case cu:e.x=e.x<0?0:1;break;case ip:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y-=Math.floor(e.y);break;case cu:e.y=e.y<0?0:1;break;case ip:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=cu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=cu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new U,cr=new K,lr=new U(0,0,0),ur=new U(1,1,1),dr=new U,fr=new U,pr=new U,mr=new K,hr=new pn,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vr=0,yr=new U,br=new pn,xr=new K,Sr=new U,Cr=new U,wr=new U,Tr=new pn,Er=new U(1,0,0),ei=new U(0,1,0),ti=new U(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=!0,si=!0,ci=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new gr,r=new pn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new W}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=oi,this.matrixWorldAutoUpdate=si,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si=e}};ci.DEFAULT_UP=new U(0,1,0);var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=on(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=fi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return G.workingToColorSpace(gi.copy(this),e),Math.round(V(gi.r*255,0,255))*65536+Math.round(V(gi.g*255,0,255))*256+Math.round(V(gi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=mt){G.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi),pi.s===0&&(pi.h=mi.h),mi.s===0&&(mi.h=pi.h);let n=sn(pi.h,mi.h,t),r=sn(pi.s,mi.s,t),i=sn(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new q;q.NAMES=fi;var _i=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},vi=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new U,bi=new U,xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new nr,ra=new nr,ia=new nr,aa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new U,new U,new U,new U,new U,new U,new U,new U],ca=new U,la=new oa,ua=new U,da=new U,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new U,Ca=new H,wa=0,Ta=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},to=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new oa,ro=new U,io=new U,ao=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new K,co=new ci,lo=new U,uo=new oa,fo=new oa,po=new U,mo=new U,ho=new U,go=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new to(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=an()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yo=new U,bo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ln(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){St(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ta(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){St(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.round(e*t)}},xo=new U,So=new U,Co=new W,wo=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=new U,ts=new U,ns=new U,rs=new U,t=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ts.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ns),o=rs.dot(this.direction),s=-rs.dot(ns),c=rs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ts).addScaledVector(ns,d),f}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let n=es.dot(this.direction),r=es.dot(es)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,N=T-M*D,P=E-ne*D,ie=ee-M*k,ae=O-ne*k,oe=A-M*j,se=te-ne*j,ce=oe*ae-se*ie,le=N*se-P*oe,ue=ie*P-ae*N;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=re*(ce*D+le*k+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},os=new K,ss=new t,cs=new ao,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new U,hs=new U,gs=new H,_s=new H,vs=new H,ys=new nr,bs=new nr,xs=new U,Ss=new U,Cs=class extends ci{constructor(e=new go,t=new as){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ys.fromBufferAttribute(a[e],t),o?bs.addScaledVector(ys,r):bs.addScaledVector(ys.sub(n),r))}n.add(bs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(i),ss.copy(e.ray).recast(e.near),cs.containsPoint(ss.origin)===!1&&(ss.intersectSphere(cs,ls)===null||ss.origin.distanceToSquared(ls)>(e.far-e.near)**2)||(os.copy(i).invert(),ss.copy(e.ray).applyMatrix4(os),(n.boundingBox===null||ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ws(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ws(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ws(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ws(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ws(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,us),e.getVertexAttribute(`position`,c,ds),e.getVertexAttribute(`position`,l,fs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ss.copy(s),Ss.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ss);return c<n.near||c>n.far?null:{distance:c,point:Ss.clone(),object:e}}(e,t,n,r,us,ds,fs,xs);if(u){let t=new U;aa.getBarycoord(xs,us,ds,fs,t),i&&(e.getVertexAttribute(`uv`,s,gs),e.getVertexAttribute(`uv`,c,_s),e.getVertexAttribute(`uv`,l,vs),u.uv=new H().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gs),e.getVertexAttribute(`uv1`,c,_s),e.getVertexAttribute(`uv1`,l,vs),u.uv1=new H().addScaledVector(gs,t.x).addScaledVector(_s,t.y).addScaledVector(vs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ps),e.getVertexAttribute(`normal`,c,ms),e.getVertexAttribute(`normal`,l,hs),u.normal=new U().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};aa.getNormal(us,ds,fs,n.normal),u.face=n,u.barycoord=t}return u}var Ts=new nr,Es=new nr,ec=new nr,tc=new nr,nc=new nr,rc=new U,ic=new ao,ac=new K,oc=new t,sc=class extends Cs{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=or,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rc),this.boundingBox.expandByPoint(rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ao),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rc),this.boundingSphere.expandByPoint(rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(r),e.ray.intersectsSphere(ic)!==!1&&(ac.copy(r).invert(),oc.copy(e.ray).applyMatrix4(ac),this.boundingBox===null||oc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,oc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(nc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,nc),n.x=nc.x,n.y=nc.y,n.z=nc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Es.fromBufferAttribute(r.attributes.skinIndex,e),ec.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ts.copy(t),t.set(0,0,0,0)):(Ts.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ts.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ec.getComponent(e);if(r!==0){let i=Es.getComponent(e);tc.copy(Ts).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(tc,r)}}return t.isVector4&&(t.w=Ts.w),t.applyMatrix4(this.bindMatrixInverse)}},cc=class extends ci{constructor(){super(),this.isBone=!0,this.type=`Bone`}},lc=class extends tr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uc=new K,dc=new K,fc=class e{constructor(e=[],t=[]){this.uuid=an(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:dc;uc.multiplyMatrices(i,t[r]),uc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new lc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new cc),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},pc=class extends Ta{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mc=new K,hc=new K,gc=[],_c=new oa,vc=new K,yc=new Cs,bc=new ao,xc=class extends Cs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mc),_c.copy(e.boundingBox).applyMatrix4(mc),this.boundingBox.union(_c)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mc),bc.copy(e.boundingSphere).applyMatrix4(mc),this.boundingSphere.union(bc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yc.geometry=this.geometry,yc.material=this.material,yc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(n),e.ray.intersectsSphere(bc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,mc),hc.multiplyMatrices(n,mc),yc.matrixWorld=hc,yc.raycast(e,gc);for(let e=0,n=gc.length;e<n;e++){let n=gc[e];n.instanceId=i,n.object=this,t.push(n)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new lc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sc=new ao,Cc=new H(.5,.5),wc=new U,Tc=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sc)}intersectsSprite(e){return Sc.center.set(0,0,0),Sc.radius=.7071067811865476+Cc.distanceTo(e.center),Sc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wc.x=r.normal.x>0?e.max.x:e.min.x,wc.y=r.normal.y>0?e.max.y:e.min.y,wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ec=new K,el=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Tc),n[e].setFromProjectionMatrix(Ec,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},tl=class extends Eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new U,rl=new U,il=new K,al=new t,ol=new ao,sl=new U,cl=new U,ll=class extends ci{constructor(e=new go,t=new tl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)nl.fromBufferAttribute(t,e-1),rl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=nl.distanceTo(rl);e.setAttribute(`lineDistance`,new to(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),ol.radius+=i,e.ray.intersectsSphere(ol)===!1)return;il.copy(r).invert(),al.copy(e.ray).applyMatrix4(il);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ul(this,e,al,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ul(this,e,al,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ul(this,e,al,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ul(this,e,al,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ul(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(nl.fromBufferAttribute(s,i),rl.fromBufferAttribute(s,a),n.distanceSqToSegment(nl,rl,sl,cl)>r)return;sl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(sl);if(!(c<t.near||c>t.far))return{distance:c,point:cl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var dl=new U,fl=new U,pl=class extends ll{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)dl.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+dl.distanceTo(fl);e.setAttribute(`lineDistance`,new to(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ml=class extends ll{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},hl=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gl=new K,_l=new t,vl=new ao,yl=new U,bl=class extends ci{constructor(e=new go,t=new hl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(r),vl.radius+=i,e.ray.intersectsSphere(vl)===!1)return;gl.copy(r).invert(),_l.copy(e.ray).applyMatrix4(gl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);yl.fromBufferAttribute(l,n),xl(yl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)yl.fromBufferAttribute(l,a),xl(yl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xl(e,t,n,r,i,a,o){let s=_l.distanceSqToPoint(e);if(s<n){let n=new U;_l.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sl=class extends tr{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Cl=class extends Sl{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=cu,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wl=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tl=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},El=class extends tr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eu=class extends El{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tu=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new to(c,3)),this.setAttribute(`normal`,new to(l,3)),this.setAttribute(`uv`,new to(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ru=class e extends go{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new to(o,3)),this.setAttribute(`normal`,new to(s,3)),this.setAttribute(`uv`,new to(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},iu=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new to(u,3)),this.setAttribute(`normal`,new to(d,3)),this.setAttribute(`uv`,new to(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},au=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ou=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function su(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lu(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=su(e[n]);for(let e in r)t[e]=r[e]}return t}function lu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var du={clone:su,merge:n},fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mu=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fu,this.fragmentShader=pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=su(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hu=class extends mu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gu=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_u=class extends gu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},vu=class extends Eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yu=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bu=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Su(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Cu(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function wu(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var Tu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Eu=class extends Tu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ed=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},td=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nd=class extends Tu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ad(n,t,g,y,r);i[p]=rd(x,o,_,b,m)}return i}};function rd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function id(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ad(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=id(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var od=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xu(t,this.TimeBufferType),this.values=xu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xu(e.times,Array),values:xu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Su(e.settings)&&(n.settings={inTangents:xu(e.settings.inTangents,Array),outTangents:xu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case F:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return F}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Su(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Su(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Su(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}od.prototype.ValueTypeName=``,od.prototype.TimeBufferType=Float32Array,od.prototype.ValueBufferType=Float32Array,od.prototype.DefaultInterpolation=ct;var ld=class extends od{constructor(e,t,n){super(e,t,n)}};ld.prototype.ValueTypeName=`bool`,ld.prototype.ValueBufferType=Array,ld.prototype.DefaultInterpolation=st,ld.prototype.InterpolantFactoryMethodLinear=void 0,ld.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends od{constructor(e,t,n,r){super(e,t,n,r)}};ud.prototype.ValueTypeName=`color`;var dd=class extends od{constructor(e,t,n,r){super(e,t,n,r)}};dd.prototype.ValueTypeName=`number`;var fd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},pd=class extends od{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fd(this.times,this.values,this.getValueSize(),e)}};pd.prototype.ValueTypeName=`quaternion`,pd.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends od{constructor(e,t,n){super(e,t,n)}};md.prototype.ValueTypeName=`string`,md.prototype.ValueBufferType=Array,md.prototype.DefaultInterpolation=st,md.prototype.InterpolantFactoryMethodLinear=void 0,md.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends od{constructor(e,t,n,r){super(e,t,n,r)}};hd.prototype.ValueTypeName=`vector`;var gd=class{constructor(e=``,t=-1,n=[],r=I){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=an(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(_d(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(od.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Cu(o);o=wu(o,1,c),s=wu(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new dd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _d(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return dd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return hd;case`color`:return ud;case`quaternion`:return pd;case`bool`:case`boolean`:return ld;case`string`:return md}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Su(e.settings)&&(n.settings={inTangents:xu(e.settings.inTangents,Float32Array),outTangents:xu(e.settings.outTangents,Float32Array)}),n}var vd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(yd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!yd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function yd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var bd=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},xd=class{constructor(e){this.manager=e===void 0?bd:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Sd={},Cd=class extends Error{constructor(e,t){super(e),this.response=t}},wd=class extends xd{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=vd.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Sd[e]!==void 0){Sd[e].push({onLoad:t,onProgress:n,onError:r});return}Sd[e]=[],Sd[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Sd[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Cd(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{vd.add(`file:${e}`,t);let n=Sd[e];delete Sd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Sd[e];if(n===void 0)throw this.manager.itemError(e),t;delete Sd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Td=new WeakMap,Ed=class extends xd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Td.get(a);e===void 0&&(e=[],Td.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=bt(`img`);function s(){l(),t&&t(this);let n=Td.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Td.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),vd.remove(`image:${e}`);let n=Td.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Td.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ef=class extends xd{constructor(e){super(e)}load(e,t,n,r){let i=new tr,a=new Ed(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},tf=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nf=class extends tf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rf=new K,af=new U,of=new U,sf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;af.setFromMatrixPosition(e.matrixWorld),t.position.copy(af),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cf=new U,lf=new pn,uf=new U,df=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cf,lf,uf),uf.x===1&&uf.y===1&&uf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cf,lf,uf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cf,lf,uf),uf.x===1&&uf.y===1&&uf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cf,lf,uf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ff=new U,pf=new H,mf=new H,hf=class extends df{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ff.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ff.x,ff.y).multiplyScalar(-e/ff.z),ff.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ff.x,ff.y).multiplyScalar(-e/ff.z)}getViewSize(e,t){return this.getViewBounds(e,pf,mf),t.subVectors(mf,pf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gf=class extends sf{constructor(){super(new hf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_f=class extends tf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vf=class extends sf{constructor(){super(new hf(90,1,.5,500)),this.isPointLightShadow=!0}},yf=class extends tf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new vf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bf=class extends df{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xf=class extends sf{constructor(){super(new bf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sf=class extends tf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cf=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},wf=new WeakMap,Tf=class extends xd{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vd.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{wf.has(a)===!0?(r&&r(wf.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return vd.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),wf.set(s,t),vd.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});vd.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ef=-90,ep=1,tp=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hf(Ef,ep,e,t);r.layers=this.layers,this.add(r);let i=new hf(Ef,ep,e,t);i.layers=this.layers,this.add(i);let a=new hf(Ef,ep,e,t);a.layers=this.layers,this.add(a);let o=new hf(Ef,ep,e,t);o.layers=this.layers,this.add(o);let s=new hf(Ef,ep,e,t);s.layers=this.layers,this.add(s);let c=new hf(Ef,ep,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},np=class extends hf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rp=RegExp(`[\\[\\]\\.:\\/]`,`g`),r=`[^\\[\\]\\.:\\/]`,ap=`((?:WC+[\\/:])*)`.replace(`WC`,r),op=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,r),sp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,r),cp=RegExp(`^`+ap+`([^\\[\\]:\\/]+)?`+op+sp+`$`),lp=[`material`,`materials`,`bones`,`map`],up=[`__proto__`,`constructor`,`prototype`],dp=class{constructor(e,t,n){let r=n||fp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rp,``)}static parseTrackName(e){let t=cp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(up.includes(r)||up.includes(n.objectIndex)||up.includes(i)||up.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fp.Composite=dp,fp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fp.prototype.GetterByBindingType=[fp.prototype._getValue_direct,fp.prototype._getValue_array,fp.prototype._getValue_arrayElement,fp.prototype._getValue_toArray],fp.prototype.SetterByBindingTypeAndVersioning=[[fp.prototype._setValue_direct,fp.prototype._setValue_direct_setNeedsUpdate,fp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fp.prototype._setValue_array,fp.prototype._setValue_array_setNeedsUpdate,fp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fp.prototype._setValue_arrayElement,fp.prototype._setValue_arrayElement_setNeedsUpdate,fp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fp.prototype._setValue_fromArray,fp.prototype._setValue_fromArray_setNeedsUpdate,fp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var pp=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),mp=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&z(`DataUtils.toHalfFloat(): Value out of range.`),e=V(e,-65504,65504),pp.floatView[0]=e;let t=pp.uint32View[0],n=t>>23&511;return pp.baseTable[n]+((t&8388607)>>pp.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return pp.uint32View[0]=pp.mantissaTable[pp.offsetTable[t]+(e&1023)]+pp.exponentTable[t],pp.floatView[0]}(e)}};function hp(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _p(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},vp=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nu(5,5,5),i=new mu({name:`CubemapFromEquirect`,uniforms:su(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new tp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tp(1,10,null),this._boxMesh=new Cs(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bp(e,t,n){return new vp(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:L,depthBuffer:n})}function xp(e,t,n){return new mu({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sp(e){return xp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cp(e){return xp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wp=256,Tp=256,Ep=512,em=class{constructor(e){this._cubeMapGenerator=new yp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cn(6/i),16),wp),o=Math.min(2*a,Tp),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bp(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cn(n),Tp),Ep);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},tm={basic:{uniforms:n([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:n([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:n([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:n([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:n([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:n([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:n([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:n([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:n([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:n([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:n([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:n([Y.common,Y.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:n([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};tm.physical={uniforms:n([tm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var nm={r:0,b:0,g:0},rm=new K,im=new W;im.set(-1,0,0,0,1,0,0,0,1);function am(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new em(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(nm,uu(e)),n.buffers.color.setClear(nm.r,nm.g,nm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cs(new nu(1,1,1),new mu({name:`BackgroundCubeMaterial`,uniforms:su(tm.backgroundCube.uniforms),vertexShader:tm.backgroundCube.vertexShader,fragmentShader:tm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(im),l.material.toneMapped=G.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cs(new au(2,2),new mu({name:`BackgroundMaterial`,uniforms:su(tm.background.uniforms),vertexShader:tm.background.vertexShader,fragmentShader:tm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function om(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function sm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var um=256,dm=3,fm=20,pm=256,mm=16,hm=3,gm=new U,_m=new q,vm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_m));let h=new tp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(um,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bp(e,!1,!1),n=Math.log2(e)-dm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pm}u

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
	`),this._integrationMaterial=xp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ym(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function wm(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ar(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Em={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function eh(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new to([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new to([0,2,0,0,2,0],2));let d=new hu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Cs(u,d),p=new bf(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ir(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new El(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Em[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var th=new tr,nh=new El(1,1),rh=new eu(1),ih=new ar,ah=new e,oh=new wl,sh=[],ch=[],lh=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function fh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sh[i];if(a===void 0&&(a=new Float32Array(i),sh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ph(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hh(e,t){let n=ch[t];n===void 0&&(n=new Int32Array(t),ch[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2fv(this.addr,t),mh(n,t)}}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ph(n,t))return;e.uniform3fv(this.addr,t),mh(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4fv(this.addr,t),mh(n,t)}}function bh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;dh.set(r),e.uniformMatrix2fv(this.addr,!1,dh),mh(n,r)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;uh.set(r),e.uniformMatrix3fv(this.addr,!1,uh),mh(n,r)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ph(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mh(n,t)}else{if(ph(n,r))return;lh.set(r),e.uniformMatrix4fv(this.addr,!1,lh),mh(n,r)}}function Ch(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2iv(this.addr,t),mh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ph(n,t))return;e.uniform3iv(this.addr,t),mh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4iv(this.addr,t),mh(n,t)}}function eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ph(n,t))return;e.uniform2uiv(this.addr,t),mh(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ph(n,t))return;e.uniform3uiv(this.addr,t),mh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ph(n,t))return;e.uniform4uiv(this.addr,t),mh(n,t)}}function ig(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ag(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ig(nh):th,n.setTexture2D(t||a,i)}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ah,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ig(rh):oh,n.setTextureCube(t||a,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ih,i)}function lg(e,t){e.uniform1fv(this.addr,t)}function ug(e,t){let n=fh(t,this.size,2);e.uniform2fv(this.addr,n)}function dg(e,t){let n=fh(t,this.size,3);e.uniform3fv(this.addr,n)}function fg(e,t){let n=fh(t,this.size,4);e.uniform4fv(this.addr,n)}function pg(e,t){let n=fh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mg(e,t){let n=fh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hg(e,t){let n=fh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gg(e,t){e.uniform1iv(this.addr,t)}function _g(e,t){e.uniform2iv(this.addr,t)}function vg(e,t){e.uniform3iv(this.addr,t)}function yg(e,t){e.uniform4iv(this.addr,t)}function bg(e,t){e.uniform1uiv(this.addr,t)}function xg(e,t){e.uniform2uiv(this.addr,t)}function Sg(e,t){e.uniform3uiv(this.addr,t)}function Cg(e,t){e.uniform4uiv(this.addr,t)}function wg(e,t,n){let r=this.cache,i=t.length,a=hh(n,i),o;ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ig(nh):th;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tg(e,t,n){let r=this.cache,i=t.length,a=hh(n,i);ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ah,a[e])}function Eg(e,t,n){let r=this.cache,i=t.length,a=hh(n,i),o;ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ig(rh):oh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=hh(n,i);ph(r,a)||(e.uniform1iv(this.addr,a),mh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ih,a[e])}var t_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return gh;case 35664:return _h;case 35665:return vh;case 35666:return yh;case 35674:return bh;case 35675:return xh;case 35676:return Sh;case 5124:case 35670:return Ch;case 35667:case 35671:return wh;case 35668:case 35672:return Th;case 35669:case 35673:return Eh;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return cg}}(t.type)}},n_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return lg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return hg;case 5124:case 35670:return gg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return xg;case 36295:return Sg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return e_}}(t.type)}},r_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i_=/(\w+)(\])?(\[|\.)?/g;function a_(e,t){e.seq.push(t),e.map[t.id]=t}function o_(e,t,n){let r=e.name,i=r.length;for(i_.lastIndex=0;;){let a=i_.exec(r),o=i_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a_(n,l===void 0?new t_(s,e,t):new n_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r_(s),a_(n,e)),n=e}}}var s_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l_=37297,u_=0,d_=new W;function f_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var p_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m_=new U;function h_(e){return e!==``}function g_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function __(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function y_(e){return e.replace(v_,b_)}function b_(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return y_(n)}var x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S_(e){return e.replace(x_,C_)}function C_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function w_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var T_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},E_={302:`ENVMAP_MODE_REFRACTION`},e1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return T_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(h_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h_).join(`
`)).length>0&&(g+=`
`)):(h=[w_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(h_).join(`
`),g=[w_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p_[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){G._getMatrix(d_,G.workingColorSpace,e);let t=`mat3( ${d_.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case R:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(m_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m_.x.toFixed(4)}, ${m_.y.toFixed(4)}, ${m_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(h_).join(`
`)),o=y_(o),o=g_(o,n),o=__(o,n),s=y_(s),s=g_(s,n),s=__(s,n),o=S_(o),s=S_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c_(i,i.VERTEX_SHADER,v),x=c_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f_(i,b,`vertex`),n=f_(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n1=0,r1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i1(e),t.set(e,n)),n}},i1=class{constructor(e){this.id=n1++,this.code=e,this.usedTimes=0}};function a1(e,t,n,r,i,a){let o=new _r,s=new r1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tm[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!x,P=N&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:P,envMapMaxLod:P?ft.length-1:null,envMapSize:P?ft[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tm[t];n=du.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s1),r.length>1&&r.sort(t||c1),i.length>1&&i.sort(t||c1)}}}function u1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l1,e.set(t,[i])):n>=r.length?(i=new l1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new q};break;case`SpotLight`:n={position:new U,direction:new U,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var f1=0;function p1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m1(e){let t=new d1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(p1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=f1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h1(e){let t=new m1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h1(e),t.set(n,[a])):r>=i.length?(a=new h1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,y1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],b1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],x1=new K,S1=new U,C1=new U;function w1(e,t,n){let r=new Tc,a=new H,o=new H,c=new nr,l=new yu,u=new bu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new mu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:_1,fragmentShader:v1}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new Ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Cs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ir(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new El(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new vp(a.x),p.map.depthTexture=new eu(a.x,h)):(p.map=new ir(a.x,a.y),p.map.depthTexture=new El(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S1.setFromMatrixPosition(d.matrixWorld),e.position.copy(S1),C1.copy(e.position),C1.add(y1[t]),e.up.copy(b1[t]),e.lookAt(C1),e.updateMatrixWorld(),n.makeTranslation(-S1.x,-S1.y,-S1.z),x1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(x1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T1(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new nr().fromArray(ne),P=new nr().fromArray(re);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,N.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E1(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new H,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):bt(`canvas`)}function w(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?R:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){N(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function N(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ie=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[is]:e.REPEAT,[cu]:e.CLAMP_TO_EDGE,[ip]:e.MIRRORED_REPEAT},ce={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,se[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=xe(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=hp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=hp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(u.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ie;return e>=u.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):re(t))}b.clear(),_.clear()}}function e0(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`,r0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mu({vertexShader:t0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cs(new au(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i0=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new r0,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new H,O=null,k=null,A=new hf;A.viewport=new nr;let te=new hf;te.viewport=new nr;let j=[A,te],M=new np,ne=null,re=null;function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new El(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new gp;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new hf,o.layers.enable(n),o.viewport=new nr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},a0=new K,o0=new W;o0.set(-1,0,0,0,1,0,0,0,1);function s0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,uu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u0=null,d0=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=mt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new nr,he=new nr,ge=null,_e=new q(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new nr(0,0,ye,be),Te=new nr(0,0,ye,be),Ee=!1,et=new Tc,tt=new el,nt=!1,rt=!1,it=new K,at=new U,ot=new nr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,pt,L,R,ht,gt,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,V,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),B(`WebGLRenderer: `+e.message),e}function cn(){dt=new bm(F),dt.init(),V=new e0(F,dt),ft=new cm(F,dt,e,V),I=new T1(F,dt),ft.reversedDepthBuffer&&g&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),pt=new Cm(F),L=new o1,R=new E1(F,dt,I,L,ft,V,pt),ht=new ym(P),gt=new _p(F),on=new om(F,gt),_t=new xm(F,gt,pt,on),vt=new Tm(F,_t,gt,on,pt),nn=new wm(F,ft,R),Et=new lm(L),xt=new a1(P,ht,dt,ft,on,Et),Ct=new s0(P,L),wt=new u1,Tt=new g1(dt),tn=new am(P,ht,I,vt,S,c),en=new w1(P,vt,ft),sn=new c0(F,pt,ft,I),rn=new sm(F,dt,pt),an=new Sm(F,dt,pt),pt.programs=xt.programs,P.capabilities=ft,P.extensions=dt,P.properties=L,P.renderLists=wt,P.shadowMap=en,P.state=I,P.info=pt}C!==1009&&(N=new eh(C,t.width,t.height,o,r,i));let ln=new i0(P,F);function un(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),ie=!0}function dn(){St(`WebGLRenderer: Context Restored.`),ie=!1;let e=pt.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;cn(),pt.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function fn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function H(e){let t=e.target;t.removeEventListener(`dispose`,H),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function pn(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),nt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=ln,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ln.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),N!==null&&N.dispose(),tn.dispose(),wt.dispose(),Tt.dispose(),R.dispose(),L.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),on.dispose(),sn.dispose(),xt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,hn),ln.removeEventListener(`sessionend`,W),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:G.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(g=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=M.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Et.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Et.numPlanes||b.numIntersection!==Et.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Sn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Cn(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,R),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,R),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,R),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,R)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,R),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,R),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&nn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(u0===null&&(u0=new lc(l0,16,16,k,_),u0.name=`DFG_LUT`,u0.minFilter=s,u0.magFilter=s,u0.wrapS=cu,u0.wrapT=cu,u0.generateMipmaps=!1,u0.needsUpdate=!0),u0)),E){if(O.setValue(F,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Ct.refreshFogUniforms(A,a),Ct.refreshMaterialUniforms(A,r,xe,be,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}s_.upload(F,wn(b),A,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s_.upload(F,wn(b),A,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;on.setup(i,r,c,n,l);let g,v=rn;if(l!==null&&(g=gt.get(l),(v=an).setIndex(g)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),M=Tt.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ae!==null&&ae.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(nt=Et.init(this.clippingPlanes,rt))===!0&&Et.setGlobalState(this.clippingPlanes,t),ae!==null&&en.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),M=re.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){gn.stop()}function W(){gn.start()}let gn=new gp;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=vt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),nt===!0&&Et.setGlobalState(P.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(_e),(ve=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&tn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),nt===!0&&Et.setGlobalState(P.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),P.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,H),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=xt.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,P),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){mn=e,ln.setAnimationLoop(e),e===null?gn.stop():gn.start()},ln.addEventListener(`sessionstart`,hn),ln.addEventListener(`sessionend`,W),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=N!==null&&(de===null||n)&&N.begin(P,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,de),M=Tt.get(e,re.length),M.init(t),M.state.textureUnits=R.getTextureUnits(),re.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,yt,t.reversedDepth),rt=this.localClippingEnabled,nt=Et.init(this.clippingPlanes,rt),j=wt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,P.sortObjects)}_n(e,t,0,P.sortObjects),j.finish(),ae!==null&&ae.updateLights(M.state.lightsArray),P.sortObjects===!0&&j.sort(Se,Ce),(ct=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&tn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Et.beginShadows();let i=M.state.shadowsArray;if(en.render(i,e,t),nt===!0&&Et.endShadows(),(r&&N.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);ct&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(j,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),ct&&tn.render(e),vn(j,e,t)}de!==null&&ue===0&&(R.updateMultisampleRenderTarget(de),R.updateRenderTargetMipmap(de)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),on.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(M=re[re.length-1],R.setTextureUnits(M.state.textureUnits),nt===!0&&Et.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,ae!==null&&ae.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,V.convert(c),V.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,V.convert(u),V.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=V.convert(t.format),_=V.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},f0=`assets/`,p0={i8:Int8Array,u8:Uint8Array,i16:Int16Array,u16:Uint16Array,i32:Int32Array,u32:Uint32Array,f32:Float32Array};async function m0(e){let t=await fetch(f0+e);if(!t.ok||(t.headers.get(`content-type`)||``).includes(`html`))return null;let n=await t.arrayBuffer(),r=new Uint8Array(n,0,2);r[0]===31&&r[1]===139&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer());let i=new DataView(n).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i))),o={extra:a.extra||{}};for(let e in a)if(e!==`extra`){let[t,,r,s]=a[e];o[e]=new p0[t](n,4+i+r,s)}return o}var h0=async e=>(await fetch(f0+e)).json(),g0=24,_0=16,v0=(e,t)=>(e+2048)*4096+(t+2048),y0=class{async cargar(){let[e,t]=await Promise.all([m0(`ciudad/relieve.bin`),h0(`ciudad/desniveles.json`)]);return Object.assign(this,e.extra),this.H=e.h,this.clases=new Map,this.muros=new Map,this.desniv=t,this.cajon=new Map,t.forEach((e,t)=>{let n=e.p;for(let r=0;r<n.length/3-1;r++){let i=Math.min(n[r*3],n[r*3+3])-e.a,a=Math.max(n[r*3],n[r*3+3])+e.a,o=Math.min(n[r*3+2],n[r*3+5])-e.a,s=Math.max(n[r*3+2],n[r*3+5])+e.a;for(let e=Math.floor(i/g0);e<=Math.floor(a/g0);e++)for(let n=Math.floor(o/g0);n<=Math.floor(s/g0);n++){let i=v0(e,n),a=this.cajon.get(i);a||this.cajon.set(i,a=[]),a.push(t,r)}}}),this}relieve(e,t){let n=(e-this.x0)/this.celda,r=(t-this.z0)/this.celda,i=Math.min(Math.max(Math.floor(n),0),this.nx-2),a=Math.min(Math.max(Math.floor(r),0),this.nz-2),o=n-i,s=r-a,c=this.nx,l=this.H,u=l[a*c+i],d=l[a*c+i+1],f=l[(a+1)*c+i],p=l[(a+1)*c+i+1];return o>=s?u+(d-u)*o+(p-d)*s:u+(p-f)*o+(f-u)*s}ponClases(e,t,n){this.clases.set(e+`,`+t,n)}quitaClases(e,t){this.clases.delete(e+`,`+t)}clase(e,t){let n=Math.floor(e/256),r=Math.floor(t/256);return n===this._ix&&r===this._iz&&this._c||(this._ix=n,this._iz=r,this._c=this.clases.get(n+`,`+r)),this._c?this._c[Math.floor(t-r*256)*256+Math.floor(e-n*256)]:-1}en(e,t,n,r=1.3){let i=this.r||={},a=this.clase(e,t),o=this.relieve(e,t);a>2&&(o+=.15),i.y=-1e9,i.tramo=null,i.capa=a<0?6:a;let s=!1,c=this.cajon.get(v0(Math.floor(e/g0),Math.floor(t/g0)));if(c)for(let a=0;a<c.length;a+=2){let o=this.desniv[c[a]],l=c[a+1],u=o.p,d=u[l*3],f=u[l*3+2],p=u[l*3+3]-d,m=u[l*3+5]-f,h=p*p+m*m,g=((e-d)*p+(t-f)*m)/h;if(g<-.12||g>1.12)continue;g=Math.min(1,Math.max(0,g));let _=Math.sqrt(h),v=((e-d)*-m+(t-f)*p)/_,y=v<0?o.l:o.r,b=y?y[l]+(y[l+1]-y[l])*g:o.a;if(Math.abs(v)>b)continue;let x=u[l*3+1]+(u[l*3+4]-u[l*3+1])*g;o.k[l+1]===`z`&&(s=!0),x<=n+r&&x>i.y&&(i.y=x,i.tramo=o,i.lat=v,i.lim=b,i.nx=-m/_,i.nz=p/_,i.i=l,i.tipo=o.k[l+1],i.capa=0)}return!s&&o<=n+r&&o>i.y&&(i.y=o,i.tramo=null,i.capa=a<0?6:a),i.y<-1e8&&(i.y=s&&c?n:o,i.tramo=null),i}ponEdificios(e,t,n,r,i){let a=e*256,o=t*256,s=e+`,`+t,c=[],l=0;for(let e=0;e<r.length;e++){let t=r[e],u=new Float32Array(t*2);for(let e=0;e<t*2;e+=2)u[e]=a+n[l+e]/10,u[e+1]=o+n[l+e+1]/10;l+=t*2,this._ponPoligono(u,i[e*2],i[e*2+1],s,c)}(this._usadas||=new Map).set(s,c)}_ponPoligono(e,t,n,r,i){let a=1e9,o=1e9,s=-1e9,c=-1e9;for(let t=0;t<e.length;t+=2)a=Math.min(a,e[t]),s=Math.max(s,e[t]),o=Math.min(o,e[t+1]),c=Math.max(c,e[t+1]);let l={P:e,y0:t,y1:n,id:r,a,b:o,c:s,d:c};for(let e=Math.floor(a/_0);e<=Math.floor(s/_0);e++)for(let t=Math.floor(o/_0);t<=Math.floor(c/_0);t++){let n=v0(e,t),r=this.muros.get(n);r||this.muros.set(n,r=[]),r.push(l),i.push(n)}}quitaEdificios(e,t){let n=e+`,`+t,r=this._usadas&&this._usadas.get(n);if(r){for(let e of r){let t=this.muros.get(e);if(!t)continue;let r=t.filter(e=>e.id!==n);r.length?this.muros.set(e,r):this.muros.delete(e)}this._usadas.delete(n)}}chocaMuros(e,t,n,r){let i=0,a=0,o=0,s=[];for(let c=Math.floor((e-n)/_0);c<=Math.floor((e+n)/_0);c++)for(let l=Math.floor((t-n)/_0);l<=Math.floor((t+n)/_0);l++){let u=this.muros.get(v0(c,l));if(u)for(let c of u){if(r>c.y1-.3||r+1.5<c.y0||e<c.a-n||e>c.c+n||t<c.b-n||t>c.d+n||s.includes(c))continue;s.push(c);let l=c.P,u=l.length,d=1e9,f=0,p=0,m=!1;for(let n=0,r=u-2;n<u;r=n,n+=2){let i=l[r],a=l[r+1],o=l[n],s=l[n+1],c=o-i,u=s-a,h=((e-i)*c+(t-a)*u)/(c*c+u*u+1e-9);h=h<0?0:h>1?1:h;let g=i+c*h-e,_=a+u*h-t,v=g*g+_*_;v<d&&(d=v,f=g,p=_),s>t!=a>t&&e<(i-o)*(t-s)/(a-s)+o&&(m=!m)}d=Math.sqrt(d);let h=m?d+n:n-d;if(h<=0||d<1e-5)continue;let g=m?1:-1,_=f/d*g,v=p/d*g;h>o&&(o=h,i=_,a=v)}}return o>0?{nx:i,nz:a,prof:o}:null}rayo(e,t,n,r,i){let a=Math.hypot(n-e,r-t),o=Math.max(1,Math.ceil(a/.6));for(let a=1;a<=o;a++){let s=a/o;if(this.chocaMuros(e+(n-e)*s,t+(r-t)*s,.25,i))return(a-1)/o}return 1}},X={noche:{value:0},luzM:{value:null},luzO:{value:new nr(0,0,384,0)},mojado:{value:0},tiempo:{value:0},horizonte:{value:new q(0xbfd3e6)},cenit:{value:new q(4882368)},soldir:{value:new U(0,1,0)},facC:{value:null},facN:{value:null},facCg:{value:null},facNg:{value:null},corte:{value:new U},sueC:{value:null},sueN:{value:null},desg:{value:null},ruido:{value:null},detal:{value:null},marcoI:{value:null},marcoT:{value:null},marcoD:{value:null},ranura:{value:null},cargadas:{value:null},aerea:{value:null},colorSol:{value:new q(1,1,1)}},b0=`uniform sampler2D luzM; uniform vec4 luzO;
vec3 farolas(vec3 p, vec3 n){ vec2 q=(p.xz+n.xz*1.2-luzO.xy)/luzO.z+.5; if(q.x<.01||q.y<.01||q.x>.99||q.y>.99) return vec3(0.); vec2 l=texture2D(luzM,q).rg; float h=p.y-luzO.w-l.g/max(l.r,.002); return vec3(1.,.69,.37)*min(l.r,1.7)*smoothstep(13.,1.5,h)*smoothstep(-6.,-1.,h)*(.35+.65*clamp(n.y+.55,0.,1.)); }`,x0=b0+`
uniform float noche, mojado, tiempo; uniform vec3 horizonte, cenit, soldir, colorSol;
vec3 cieloEn(vec3 r){ float h=max(r.y,0.); vec3 c=mix(horizonte,cenit,smoothstep(0.,.55,h)); c+=colorSol*pow(max(dot(r,soldir),0.),90.)*1.6; return r.y<0.? mix(c,vec3(.16,.16,.17)*(1.-noche*.8),min(1.,-r.y*5.)) : c; }`;function S0(e,{vp:t=``,v:n=``,fp:r=``,mapa:i=``,normal:a=``,emite:o=``,fin:s=``,proy:c=``},l){return e.onBeforeCompile=l=>{Object.assign(l.uniforms,X),e.userData.s=l,l.vertexShader=l.vertexShader.replace(`#include <common>`,`#include <common>
`+t).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+n).replace(`#include <project_vertex>`,`#include <project_vertex>
`+c),l.fragmentShader=l.fragmentShader.replace(`#include <common>`,`#include <common>
`+x0+r).replace(`#include <map_fragment>`,i).replace(`#include <normal_fragment_maps>`,a||`#include <normal_fragment_maps>`).replace(`#include <emissivemap_fragment>`,o).replace(`#include <opaque_fragment>`,s+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>l,e}var C0=(e,t,n=4)=>{let r=new e.constructor(t.length*n),i=0;for(let a=0;a<t.length;a++)for(let o=t[a]*n,s=o+n;o<s;)r[i++]=e[o++];return r};function w0(e,t,n){let r=new _o(t,n.reduce((e,t)=>e+t[1],0)),i=0;for(let[t,a,o]of n)t&&e.setAttribute(t,new bo(r,a,i,!!o)),i+=a}var T0=class{constructor(){let e=this.n=20,t=(t,n,r,i,a,o,s)=>{let c=new ar(t,n,r,e);return c.format=i,c.type=a,c.internalFormat=o,c.minFilter=c.magFilter=s,c.generateMipmaps=!1,c.unpackAlignment=1,c.needsUpdate=!0,c};this.I=t(new Uint16Array(131072*e),256,256,A,p,`RG16UI`,i),this.T=t(new Float32Array(12288*e),1024,3,T,g,`RGBA32F`,i),this.D=t(new Uint8Array(133128*e),258,258,k,u,`RG8`,s),this.mask=new Uint8Array(750),this.R=new lc(this.mask,25,30,ee),this.R.unpackAlignment=1,this.R.needsUpdate=!0,this.libres=[...Array(e).keys()],Object.assign(X.marcoI,{value:this.I}),X.marcoT.value=this.T,X.marcoD.value=this.D,X.ranura.value=this.R,this.W=1024}async pon(e,t){t.mk=1;let n=await m0(`ciudad/t/m_${t.ix}_${t.iz}.bin`);if(!t.g||t.mk!==1)return;if(!n||!this.libres.length){t.mk=n?0:3;return}let r=t.ran=this.libres.pop(),i=Math.min(this.W,n.s.length/12),a=this.T.image.data,o=r*this.W*12;t.mk=2,this.I.image.data.set(n.i,r*256*256*2),this.D.image.data.set(n.d,r*258*258*2);for(let e=0;e<i;e++)for(let t=0;t<3;t++)for(let r=0;r<4;r++)a[o+(t*this.W+e)*4+r]=n.s[e*12+t*4+r];for(let e of[this.I,this.T,this.D])e.addLayerUpdate(r),e.needsUpdate=!0;if(this.mask[(t.iz+15)*25+t.ix+13]=r+1,this.R.needsUpdate=!0,n.q){let r=new go,i=n.q.length/16,a=new Uint16Array(i*6),o=new Int8Array(n.q.length);for(let e=0;e<i;e++)a.set([e*4,e*4+1,e*4+2,e*4,e*4+2,e*4+3],e*6);for(let e=1;e<o.length;e+=4)o[e]=127;w0(r,n.q,[[`position`,3],[`capa`,1]]),w0(r,o,[[`normal`,3,!0],[null,1]]),r.setIndex(new Ta(a,1)),t.tapas=e._malla(t,r,e.mats.tapas,n.extra.y),t.tapas.receiveShadow=!0,t.tapas.renderOrder=1}}quita(e){e.mk===2&&(this.libres.push(e.ran),this.mask[(e.iz+15)*25+e.ix+13]=0,this.R.needsUpdate=!0,e.tapas&&=(e.g.remove(e.tapas),e.tapas.geometry.dispose(),null)),e.mk=0}},E0=class{constructor(e,t,n,r){Object.assign(this,{escena:e,suelo:t,objetos:n,mats:r}),this.t=new Map,this.cola=0,this.radio=700,this.grupo=new li,e.add(this.grupo),this.mask=new Uint8Array(750);let i=new lc(this.mask,25,30,ee);i.needsUpdate=!0,X.cargadas.value=i,this.listas=[],this.marcos=new T0}async vistaLejana(){let[e,t]=await Promise.all([m0(`ciudad/lejana.bin`),m0(`ciudad/lejos.bin`)]),n=this.suelo,r=this.mats;for(let[t,n]of e.extra.grupos){let i=new go;w0(i,e.p.slice(t*80,(t+n)*80),[[`position`,3],[`tes`,1]]),i.setAttribute(`tinte`,new Ta(e.c.slice(t*80,(t+n)*80),4,!0));let a=new Uint32Array(n*30);for(let e=0;e<n*5;e++)a.set([e*4,e*4+1,e*4+2,e*4,e*4+2,e*4+3],e*6);i.setIndex(new Ta(a,1));let o=new Cs(i,r.lejana);o.renderOrder=2,o.scale.setScalar(e.extra.esc),o.matrixAutoUpdate=!1,o.updateMatrix(),this.escena.add(o)}r.lejana.side=2;for(let e=0;e<5;e++)for(let t=0;t<6;t++){let i=new au(1280,1280,40,40);i.rotateX(-Math.PI/2),i.translate(-3328+1280*(e+.5),0,-3840+1280*(t+.5));let a=i.attributes.position;for(let e=0;e<a.count;e++)a.setY(e,n.relieve(a.getX(e),a.getZ(e))-.7);i.computeVertexNormals();let o=new Cs(i,r.aereo);o.renderOrder=3,o.matrixAutoUpdate=!1,this.escena.add(o)}let i=t.extra.n,a=t.extra.lado,o=new au(a,a,i-1,i-1);o.rotateX(-Math.PI/2);let s=o.attributes.position;for(let e=0;e<s.count;e++){let r=s.getX(e),i=s.getZ(e),a=Math.max(-3328-r,r-3072,-3840-i,i-3840);s.setY(e,a<0?n.relieve(r,i)-60:a<300?Math.min(t.h[e],n.relieve(r,i))-4:t.h[e])}o.computeVertexNormals();let c=new Cs(o,r.monte);c.renderOrder=4,c.matrixAutoUpdate=!1,c.frustumCulled=!1,this.escena.add(c)}async _carga(e,t,n){let r=`${e}_${t}.bin`,[i,a,o]=await Promise.all([m0(`ciudad/t/s_`+r),m0(`ciudad/t/e_`+r),m0(`ciudad/t/o_`+r)]);this.cola--,this.t.get(e+`,`+t)===n&&this.listas.push([n,i,a,o])}_malla(e,t,n,r,i=100){let a=new Cs(t,n);return a.position.set(e.ix*256,r,e.iz*256),a.scale.setScalar(1/i),a.matrixAutoUpdate=!1,a.updateMatrix(),a.updateMatrixWorld(),t.computeBoundingSphere(),e.g.add(a),a}_monta(e,t,n,r){let{ix:i,iz:a}=e,o=this.mats,s=e.g=new li,c=(t,n,r,i)=>this._malla(e,t,n,r,i);if(t){if(i<-10||i>-4||a<5||a>10)for(let e=3;e<t.sp.length;e+=4)t.sp[e]===2&&(t.sp[e]=12);let n=new go;if(w0(n,t.sp,[[`position`,3],[`capa`,1]]),w0(n,t.sn,[[`normal`,3,!0],[null,1]]),n.setIndex(new Ta(t.si,1)),e.suelo=c(n,o.suelo,t.extra.y),e.suelo.receiveShadow=!0,e.ss=t,t.mp){n=new go;let r=C0(t.mp,t.mi);w0(n,r,[[`position`,3],[`capa`,1]]);let i=new Int8Array(r.length);for(let e=1;e<i.length;e+=4)i[e]=127;w0(n,i,[[`normal`,3,!0],[null,1]]),e.marcas=c(n,o.marcas,t.extra.y),e.marcas.receiveShadow=!0,e.marcas.renderOrder=1}this.suelo.ponClases(i,a,t.cl),this.suelo._c=null}if(n){let t=new go;w0(t,n.ep,[[`position`,3],[`capa`,1]]),w0(t,n.en,[[`normal`,3,!0],[`semilla`,1]]),t.setAttribute(`uvf`,new Ta(n.eu,2)),t.setAttribute(`tinte`,new Ta(n.ec,4,!0));let r=o.fach;if(X.corte.value.z){let{x:e,y:i}=X.corte.value,a=n.ei,s=a.length,c=new a.constructor(s),l=0,u=s;for(let t=0;t<s;t+=3){let r=n.ep[a[t]*4+3],o=r>=e&&r<e+i?u-=3:(l+=3)-3;c[o]=a[t],c[o+1]=a[t+1],c[o+2]=a[t+2]}n.ei=c,t.addGroup(0,l,0),t.addGroup(l,s-l,1),r=[o.fach,o.fachG]}t.setIndex(new Ta(n.ei,1)),e.edif=c(t,r,n.extra.y,n.extra.esc||100),e.edif.castShadow=e.edif.receiveShadow=!0,e.edif.renderOrder=-2,this.suelo.ponEdificios(i,a,n.cp,n.cn,n.cy)}if(r){if(r.cb){let t=new go;t.setAttribute(`position`,new Ta(r.cb,3)),e.cable=new pl(t,o.cable),e.cable.matrixAutoUpdate=!1,s.add(e.cable)}this.objetos.pon(i,a,r)}this.grupo.add(s),e.lista=!0,i>=-13&&i<12&&a>=-15&&a<15&&(this.mask[(a+15)*25+i+13]=255,X.cargadas.value.needsUpdate=!0)}_suelta(e,t){let n=e.suelo,r=e.ss;if(n){if(t<60&&!e.lejos){let t=new go;w0(t,C0(r.sp,r.si),[[`position`,3],[`capa`,1]]),w0(t,C0(r.sn,r.si),[[`normal`,3,!0],[null,1]]),t.boundingSphere=n.geometry.boundingSphere,e.lejos=n.geometry,n.geometry=t}else t>90&&e.lejos&&(n.geometry.dispose(),n.geometry=e.lejos,e.lejos=null)}}_quita(e,t){this.t.delete(e),t.g&&(t.lejos&&t.lejos.dispose(),this.marcos.quita(t),this.grupo.remove(t.g),t.g.traverse(e=>e.geometry&&e.geometry.dispose()),this.suelo.quitaClases(t.ix,t.iz),this.suelo._c=null,this.suelo.quitaEdificios(t.ix,t.iz),this.objetos.quita(t.ix,t.iz),this.mask[(t.iz+15)*25+t.ix+13]=0,X.cargadas.value.needsUpdate=!0)}dist(e,t,n,r){let i=Math.max(e*256-n,0,n-(e+1)*256),a=Math.max(t*256-r,0,r-(t+1)*256);return Math.hypot(i,a)}actualizar(e,t,n=0,r=0){let i=performance.now(),a=this.prisa?6:1;for(;this.listas.length&&a--;){this.listas.sort((n,r)=>this.dist(n[0].ix,n[0].iz,e,t)-this.dist(r[0].ix,r[0].iz,e,t));let n=this.listas.shift();this.t.get(n[0].ix+`,`+n[0].iz)===n[0]&&this._monta(...n)}if(i-(this._ult||0)<160)return;this._ult=i;let o=this.radio,s=e+n*3,c=t+r*3,l=[];for(let n=Math.max(-13,Math.floor((e-o)/256));n<=Math.min(11,Math.floor((e+o)/256));n++)for(let r=Math.max(-15,Math.floor((t-o)/256));r<=Math.min(14,Math.floor((t+o)/256));r++){if(this.dist(n,r,e,t)>o)continue;let i=n+`,`+r;this.t.has(i)||l.push([this.dist(n,r,s,c),n,r,i])}l.sort((e,t)=>e[0]-t[0]);for(let[,e,t,n]of l){if(this.cola>=(this.prisa?8:4))break;let r={ix:e,iz:t};this.t.set(n,r),this.cola++,this._carga(e,t,r)}this.pendientes=l.length+this.cola+this.listas.length;for(let[n,r]of this.t){let i=this.dist(r.ix,r.iz,e,t);i>o+140?this._quita(n,r):(this._suelta(r,i),r.marcas&&(r.marcas.visible=i<380),r.cable&&(r.cable.visible=i<170),r.edif&&(r.edif.castShadow=i<130),r.lista&&(i<270&&!r.mk?this.marcos.pon(this,r):i>340&&r.mk===2&&this.marcos.quita(r),r.tapas&&(r.tapas.visible=i<110)))}}listo(e,t,n=260){for(let r=Math.floor((e-n)/256);r<=Math.floor((e+n)/256);r++)for(let e=Math.floor((t-n)/256);e<=Math.floor((t+n)/256);e++)if(r>=-13&&r<12&&e>=-15&&e<15&&!(this.t.get(r+`,`+e)||{}).lista)return!1;return!0}},ev=26,tv=14,nv=16,rv=6,iv={alta:{lejos:2048,cerca:2048,normal:1024,suelo:1024},media:{lejos:1024,cerca:2048,normal:1024,suelo:1024},baja:{lejos:512,cerca:1024,normal:512,suelo:512}},av=e=>String(e).padStart(2,`0`);function ov(e,t,n){return e.wrapS=e.wrapT=is,e.minFilter=l,e.magFilter=s,e.anisotropy=t,n&&(e.colorSpace=mt),e}function sv(e,t,n,r,i,a){let o=[];for(let e=t;e>=1;e>>=1)o.push({data:null,width:e,height:e});let s=ov(new Cl(o,t,t,n,r),i,a);return s.source.dataReady=!1,s.needsUpdate=!0,e.initTexture(s),s}function cv(e,t,n,r,i){let a=e.getContext(),o=t.image.width,s=t.userData.gl,c=0;e.state.bindTexture(a.TEXTURE_2D_ARRAY,e.properties.get(t).__webglTexture);for(let e=i;e>=1&&c<r.length;e>>=1){let t=Math.max(1,e>>2)**2*16;e<=o&&a.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Math.log2(o/e),0,0,n,e,e,1,s,r.subarray(c,c+t)),c+=t}}async function lv(e,t,n){let r=0;await Promise.all(Array.from({length:t},async()=>{for(;r<e.length;)await n(e[r++])}))}async function uv(e,t,n=!0){let r=await m0(`tex/${e}.bin`);if(!r)return null;let i=ov(new lc(r.p,r.extra.lado,r.extra.lado,T),t);return i.generateMipmaps=!0,n||(i.wrapS=i.wrapT=cu),i.needsUpdate=!0,i}async function dv(e,t,n,r,i,a){let o=iv[t]||iv.media,s=0,c=()=>r(++s/40),l=i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT,u=a.COMPRESSED_RED_GREEN_RGTC2_EXT,d=o.cerca>1024?await m0(`tex/f${av(17)}_g.bin`):null,f=d?o.cerca:Math.min(1024,o.cerca),p=o.lejos>1024&&await m0(`tex/f00_g.bin`)?o.lejos:Math.min(1024,o.lejos),m=(t,n,r)=>{let i=sv(e,t,n,et,r,!0);return i.userData.gl=l,i},h=(t,n,r)=>{let i=sv(e,t,n,at,r,!1);return i.userData.gl=u,i};return X.facC.value=m(p,20,n),X.facN.value=h(Math.min(o.normal,p),20,2),X.facCg.value=m(f,rv,n),X.facNg.value=h(Math.min(o.normal,f),rv,2),X.sueC.value=m(o.suelo,tv,n),X.sueN.value=h(o.suelo,tv,Math.min(4,n)),await lv([...Array(ev).keys()],3,async t=>{let n=t>=nv&&t<22,r=n?t-nv:t<nv?t:t-rv,i=n?X.facCg.value:X.facC.value,a=n?X.facNg.value:X.facN.value,o=await m0(`tex/f${av(t)}.bin`);if(o&&(cv(e,i,r,o.c,1024),cv(e,a,r,o.n,1024)),i.image.width>1024){let a=n&&t===17&&d?d:await m0(`tex/f${av(t)}_g.bin`);a&&cv(e,i,r,a.c,2048)}c()}),await lv([...Array(tv).keys()],3,async t=>{let n=await m0(`tex/s${av(t)}.bin`);n&&(cv(e,X.sueC.value,t,n.c,1024),cv(e,X.sueN.value,t,n.n,1024)),c()}),X.corte.value.set(nv,rv,1),!0}async function fv(e,t){let n=await fetch(f0+e);if(!n.ok||(n.headers.get(`content-type`)||``).includes(`html`))return null;let r=await createImageBitmap(await n.blob(),{resizeWidth:t,resizeHeight:t,resizeQuality:`high`,premultiplyAlpha:`none`,colorSpaceConversion:`none`,imageOrientation:`flipY`}),i=fv.c||=document.createElement(`canvas`);i.width=i.height=t;let a=i.getContext(`2d`,{willReadFrequently:!0});return a.drawImage(r,0,0),r.close(),a.getImageData(0,0,t,t).data}function pv(e,t,n,r,i){let a=ov(new ar(e,t,t,n),i,r);return a.format=T,a.generateMipmaps=!0,a.needsUpdate=!0,a.onUpdate=()=>{a.source.data.data=null,a.onUpdate=null},a}async function mv(e,t,n){let r=e===`alta`?1024:e===`media`?512:256,i=Math.min(r,512),a=r*r*4,o=i*i*4,s=new Uint8Array(a*ev),c=new Uint8Array(o*ev).fill(128);for(let e=0;e<ev;e++){let t=`fachadas/f`+av(e),l=await fv(t+`_color.jpg`,r);l&&s.set(l,a*e);let u=await fv(t+`_mascara.png`,r),d=a*e;for(let e=0;e<a;e+=4)s[d+e+3]=u?127.5+(u[e]-u[e+1])*.5:255;let f=await fv(t+`_normal.jpg`,i);f&&c.set(f,o*e),n((e+1)/40)}X.facC.value=X.facCg.value=pv(s,r,ev,!0,t),X.facN.value=X.facNg.value=pv(c,i,ev,!1,2);let l=new Uint8Array(o*tv),u=new Uint8Array(o*tv).fill(128);for(let e=0;e<tv;e++){let t=`suelo/s`+av(e),r=await fv(t+`_color.jpg`,i),a=await fv(t+`_normal.jpg`,i);r&&l.set(r,o*e),a&&u.set(a,o*e),n((ev+e+1)/40)}X.sueC.value=pv(l,i,tv,!0,t),X.sueN.value=pv(u,i,tv,!1,t),X.corte.value.set(0,0,0)}async function hv(e,t,n,r){let i=e.extensions,a=i.get(`EXT_texture_compression_bptc`),o=i.get(`EXT_texture_compression_rgtc`),s=Promise.all([uv(`desgaste`,n),uv(`ruido`,2),uv(`detalles`,n,!1),new ef().loadAsync(f0+`suelo/aerea.jpg`)]);a&&o&&!hv.sinComprimir?await dv(e,t,n,r,a,o):await mv(t,n,r);let[c,l,u,d]=await s;X.desg.value=c,X.ruido.value=l,X.detal.value=u,u&&(u.colorSpace=mt),d.colorSpace=mt,d.anisotropy=4,X.aerea.value=d}async function gv(e,t){let n=e.extensions,r=n.get(`EXT_texture_compression_bptc`)&&n.get(`EXT_texture_compression_rgtc`)&&!hv.sinComprimir,i={},a=(e,t,n)=>{let r=[],i=0;for(let t=1024;t>=1;t>>=1){let n=Math.max(1,t>>2)**2*16;r.push({data:e.subarray(i,i+n),width:t,height:t}),i+=n}return ov(new Sl(r,1024,1024,t),4,n)};return await Promise.all(t.map(async e=>{let t=r?await m0(`tex/h_${e}.bin`):null,n,o;if(t)n=a(t.c,et,!0),o=a(t.n,at,!1);else{let t=new ef,[r,i]=await Promise.all([`c`,`n`].map(n=>t.loadAsync(`${f0}hitos/${e}_${n}.jpg`).catch(()=>null)));if(!r)return;n=ov(r,4,!0),o=i&&ov(i,4,!1)}for(let e of[n,o])e&&(e.repeat.set(1,-1),e.needsUpdate=!0);i[e]={c:n,n:o}})),i}var Z=e=>new q(e),_v=[[0,Z(461848),Z(2107452),Z(0x9db4e6),.5,Z(4873352),Z(2762532),1.25],[5.4,Z(792112),Z(3422804),Z(0x9db4e6),.45,Z(5268110),Z(2894118),1.25],[6.2,Z(3495295),Z(0xe8a877),Z(0xffb070),1.1,Z(9412544),Z(4866104),1.2],[7.5,Z(4159672),Z(0xcfdbe4),Z(0xffe2bd),2.5,Z(0xb4cbe6),Z(6972504),1.45],[12,Z(3108797),Z(0xc4d9ea),Z(0xfff6e6),3.2,Z(0xbdd6f0),Z(7827551),1.5],[16.8,Z(3830964),Z(0xd6dce0),Z(0xffe6c0),2.6,Z(0xb4cbe6),Z(7300694),1.4],[18,Z(3426936),Z(0xf09a5c),Z(0xff9850),1.2,Z(0x9a93b0),Z(4997176),1.15],[18.8,Z(1187130),Z(5523038),Z(0x9db4e6),.45,Z(5398666),Z(2894118),1.25],[24,Z(461848),Z(2107452),Z(0x9db4e6),.5,Z(4873352),Z(2762532),1.25]],vv=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},yv=class{constructor(e,t=!0){this.escena=e,this.hora=9.5,this.lluvia=0,this.nubes=.28,this.niebla=0,this.granizo=0,this.viento=5,this.rayo=0,this.gris=new q,this.soplo=new U,this.sol=new Sf(0xffffff,3),this.amb=new nf(0xffffff,7829367,1.4),e.add(this.sol,this.sol.target,this.amb);let n=this.sol.shadow;n.mapSize.set(2048,2048),n.camera.near=10,n.camera.far=700,this.medio=95,Object.assign(n.camera,{left:-95,right:95,top:95,bottom:-95}),n.bias=-12e-5,n.normalBias=.03,this.sombras(t),e.fog=new _i(0xc4d9ea,16e-5),this.cen=new q,this.hor=new q,this.tmp=new U;let r=new mu({side:1,depthWrite:!1,fog:!1,uniforms:{...X,lluvia:{value:0},nubes:{value:.28},niebla:{value:0},rayo:{value:0},deriva:{value:0},bruma:{value:new q},luna:{value:new U(.3,.7,.4).normalize()}},vertexShader:`varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 d; uniform float noche,lluvia,nubes,niebla,rayo,deriva; uniform vec3 bruma,horizonte,cenit,soldir,colorSol,luna;
        float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float r1(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
        float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*r1(p); p=p*2.03+17.; a*=.5; } return s; }
        void main(){ vec3 r=normalize(d); float h=max(r.y,0.); vec3 c=mix(horizonte,cenit,pow(smoothstep(0.,.75,h),.62)); float s=max(dot(r,soldir),0.);
          c+=colorSol*(pow(s,900.)*14.+pow(s,24.)*.16+pow(s,4.)*.05)*(1.-lluvia)*(1.-noche); c+=vec3(.9,.93,1.)*noche*(smoothstep(.9994,.9997,dot(r,luna))*1.1+pow(max(dot(r,luna),0.),300.)*.12)*(1.-lluvia);
          if(noche>.05){ vec3 q=floor(r*130.); float e=fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453); if(e>.985){ float br=fract(e*991.), ds=length(r-normalize(q+.5)); c+=mix(vec3(1.,.86,.70),vec3(.78,.88,1.),fract(e*577.))*smoothstep(.0011+.0012*br*br,.0003,ds)*(.25+1.1*br*br)*noche*(1.-lluvia)*smoothstep(.02,.3,h); } }
          if(r.y>.01){ vec2 u=r.xz/(r.y+.13)*1.15+deriva; float n=fb(u); float cu=mix(.64,.14,nubes); float a=smoothstep(cu,cu+.26,n)*smoothstep(.01,.16,r.y); float l=fb(u+soldir.xz*.16); float so=clamp(.62+(n-l)*2.2,0.,1.);
            vec3 bl=mix(cenit*.75+horizonte*.35,horizonte*.35+colorSol*.62,so); bl=mix(bl,vec3(.36,.39,.43)*(1.-noche*.88),lluvia*.85); bl=mix(bl,vec3(.05,.06,.09),noche*.9); c=mix(c,bl,a*.92); if(rayo>.01) c+=vec3(.75,.82,1.)*rayo*(.35+1.3*a*fb(u*2.3+3.)); }
          c=mix(c,bruma,niebla*smoothstep(.75,.0,r.y));
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.domo=new Cs(new ou(1,32,16),r),this.domo.frustumCulled=!1,this.domo.renderOrder=9,e.add(this.domo);let i=2600,a=new Float32Array(i*6),o=new go;for(let e=0;e<i;e++){let t=Math.random(),n=Math.random(),r=Math.random();a.set([t,n,r,t,n,r],e*6)}o.setAttribute(`position`,new Ta(a,3));let s=new Float32Array(i*2);for(let e=0;e<i;e++)s[e*2+1]=1;o.setAttribute(`ext`,new Ta(s,1)),this.gotas=new pl(o,new mu({transparent:!0,depthWrite:!1,uniforms:{t:X.tiempo,c:{value:new U},v:{value:new U},o:{value:new U},gr:{value:0},a:{value:0}},vertexShader:`attribute float ext; uniform float t,gr; uniform vec3 c,v,o; varying float al; void main(){ vec3 L=vec3(46.,26.,46.); vec3 p=position*L+o; p.y-=t*21.*(.8+.4*fract(position.x*91.)); vec3 e=ext*mix(vec3(0.,.62,0.)+v*.022,vec3(0.,.07,0.),step(fract(position.z*57.),gr*.7)); vec3 q=mod(p-c+L*.5,L)-L*.5+c+e; al=1.-ext*.8; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:`uniform float a; varying float al; void main(){ gl_FragColor=vec4(.72,.78,.86,a*al*.34); }`})),this.gotas.frustumCulled=!1,this.gotas.visible=!1,e.add(this.gotas)}relampago(e){this.rayo=Math.max(this.rayo,e)}sombras(e){this.sol.castShadow=e}actualizar(e,t,n,r){let i=(this.hora%24+24)%24,a=0;for(;a<_v.length-2&&_v[a+1][0]<=i;)a++;let o=_v[a],s=_v[a+1],c=(i-o[0])/(s[0]-o[0]),l=this.lluvia,u=Math.min(1,Math.max(l,.8*vv(.62,.98,this.nubes),.7*this.niebla)),d=(e,t)=>e+(t-e)*c;this.cen.copy(o[1]).lerp(s[1],c),this.hor.copy(o[2]).lerp(s[2],c);let f=i<5.6||i>18.7?1:i<6.4?1-(i-5.6)/.8:i>17.9?(i-17.9)/.8:0,p=.42-.37*f;this.cen.lerp(this.gris.setRGB(p*.8,p*.87,p),u*.85),this.hor.lerp(this.gris.setRGB(p*1.15,p*1.2,p*1.27),u*.85);let m=(i-6.15)/12*Math.PI,h=Math.sin(m),g=this.tmp;h>.02?g.set(Math.cos(m),Math.max(h,.07),.24).normalize():g.set(.35,.75,.42).normalize(),this.sol.color.copy(o[3]).lerp(s[3],c),this.sol.intensity=d(o[4],s[4])*(1-.8*u);let _=this.deriva=(this.deriva||0)+r*(.0016+28e-5*this.viento),v=.5+.28*Math.sin(_*19)+.22*Math.sin(_*47+1.3),y=vv(1-this.nubes-.16,1-this.nubes+.16,v)*(1-u)*vv(.2,.45,this.nubes);this.sol.intensity*=1-.55*y,this.rayo*=Math.exp(-r*6),this.amb.color.copy(o[5]).lerp(s[5],c),this.amb.groundColor.copy(o[6]).lerp(s[6],c),this.amb.intensity=d(o[7],s[7])*(1-.12*u)+this.rayo*(1.3+1.4*f);let b=this.medio*2/1024;this.sol.target.position.set(Math.round(e.x/b)*b,Math.round(e.y),Math.round(e.z/b)*b),this.sol.position.copy(this.sol.target.position).addScaledVector(g,320),X.noche.value=f,X.soldir.value.copy(g),X.horizonte.value.copy(this.hor),X.cenit.value.copy(this.cen),X.colorSol.value.copy(this.sol.color).multiplyScalar(f>.5?0:(1-u)*(1-.6*y)),X.tiempo.value+=r;let x=Math.min(1,l*2.2+this.niebla*.12),S=x>X.mojado.value;X.mojado.value+=(x-X.mojado.value)*Math.min(1,r*(S?.04+.12*l:.01+.026*(1-f)*(1-u)+6e-4*this.viento)),this.escena.fog.color.copy(this.hor).lerp(this.cen,.22),this.escena.fog.density=11e-5+28e-5*u+5e-4*l+.0115*this.niebla*this.niebla+3e-5*f;let C=this.domo.material.uniforms;if(C.lluvia.value=u,C.nubes.value=this.nubes,C.niebla.value=Math.min(1,this.niebla*1.2),C.rayo.value=this.rayo,C.deriva.value=_,C.bruma.value.copy(this.escena.fog.color),this.domo.position.copy(t.position),this.gotas.visible=l>.04,this.gotas.visible){let e=this.gotas.material.uniforms,i=this.soplo.set(-this.viento*.16,0,this.viento*.07);e.c.value.copy(t.position),e.v.value.copy(n).sub(i),e.o.value.addScaledVector(i,r),e.a.value=.35+.65*l,e.gr.value=this.granizo,this.gotas.geometry.setDrawRange(0,2*Math.round(2600*Math.min(1,.12+l)))}}};new Int32Array(new Float64Array(1).buffer);function bv(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function xv(e){let t=new Map,n=new Map,r=e.clone();return Sv(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function Sv(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Sv(e.children[r],t.children[r],n)}var Cv=class extends xd{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ny(e)}),this.register(function(e){return new ry(e)}),this.register(function(e){return new iy(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new my(e)}),this.register(function(e){return new hy(e)}),this.register(function(e){return new oy(e)}),this.register(function(e){return new sy(e)}),this.register(function(e){return new cy(e)}),this.register(function(e){return new ly(e)}),this.register(function(e){return new ty(e)}),this.register(function(e){return new uy(e)}),this.register(function(e){return new ay(e)}),this.register(function(e){return new fy(e)}),this.register(function(e){return new dy(e)}),this.register(function(e){return new Ev(e)}),this.register(function(e){return new gy(e,Q.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new gy(e,Q.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _y(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Cf.extractUrlBase(e);a=Cf.resolveURL(t,this.path)}else a=Cf.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new wd(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===vy){try{a[Q.KHR_BINARY_GLTF]=new xy(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new v2(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Q.KHR_MATERIALS_UNLIT:a[t]=new ey;break;case Q.KHR_DRACO_MESH_COMPRESSION:a[t]=new Sy(i,this.dracoLoader);break;case Q.KHR_TEXTURE_TRANSFORM:a[t]=new Cy;break;case Q.KHR_MESH_QUANTIZATION:a[t]=new wy;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function wv(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Tv(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ev=class{constructor(e){this.parser=e,this.name=Q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new q(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],L);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new Sf(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new yf(s),o.distance=c;break;case`spot`:o=new _f(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),f2(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ey=class{constructor(){this.name=Q.KHR_MATERIALS_UNLIT}getMaterialType(){return as}extendParams(e,t,n){let r=[];e.color=new q(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],L),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,mt))}return Promise.all(r)}},ty=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ny=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},ry=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},iy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},ay=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},oy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SHEEN}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],L)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,mt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},sy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},cy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_VOLUME}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new q().setRGB(i[0],i[1],i[2],L),Promise.all(r)}},ly=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IOR}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},uy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new q().setRGB(i[0],i[1],i[2],L),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,mt)),Promise.all(r)}},dy=class{constructor(e){this.parser=e,this.name=Q.EXT_MATERIALS_BUMP}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},fy=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Tv(this.parser,e,this.name)===null?null:_u}extendMaterialParams(e,t){let n=Tv(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},py=class{constructor(e){this.parser=e,this.name=Q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},my=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},hy=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},gy=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},_y=class{constructor(e){this.name=Q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==t2.TRIANGLES&&e.mode!==t2.TRIANGLE_STRIP&&e.mode!==t2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new K,n=new U,a=new pn,s=new U(1,1,1),c=new xc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new pc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new go,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new pc(t.array,t.itemSize,t.normalized))}ci.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},vy=`glTF`,yy=12,by={JSON:0x4e4f534a,BIN:5130562},xy=class{constructor(e){this.name=Q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,yy),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vy)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-yy,i=new DataView(e,yy),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===by.JSON){let r=new Uint8Array(e,yy+a,t);this.content=n.decode(r)}else if(r===by.BIN){let n=yy+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Sy=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=o2[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=o2[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=n2[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,L,n)})})}},Cy=class{constructor(){this.name=Q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},wy=class{constructor(){this.name=Q.KHR_MESH_QUANTIZATION}},Ty=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Ey=new pn,e2=class extends Ty{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Ey.fromArray(i).normalize().toArray(i),i}},t2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},n2={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},r2={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},i2={33071:cu,33648:ip,10497:is},a2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},o2={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},s2={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},c2={CUBICSPLINE:void 0,LINEAR:ct,STEP:st},l2={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function u2(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new gu({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function d2(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function f2(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function p2(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function m2(e){let t,n=e.extensions&&e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+h2(n.attributes):e.indices+`:`+h2(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+h2(e.targets[n]);return t}function h2(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function g2(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var _2=new K,v2=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new ef(this.options.manager):new Tf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wd(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return d2(i,a,r),f2(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Cf.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=a2[r.type],t=n2[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ta(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=a2[r.type],o=n2[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new _o(f,u/s),t.cache.add(n,c)),p=new bo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ta(f,a,d);if(r.sparse!==void 0){let t=a2.SCALAR,n=n2[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ta(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=r2[n.magFilter]||1006,t.minFilter=r2[n.minFilter]||1008,t.wrapS=i2[n.wrapS]||1e3,t.wrapT=i2[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new tr(e);t.needsUpdate=!0,n(t)}),t.load(Cf.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),f2(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new hl,Eo.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new tl,Eo.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return gu}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Q.KHR_MATERIALS_UNLIT]){let e=r[Q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new q(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],L),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,mt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||l2.OPAQUE;if(l===l2.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===l2.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==as&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==as&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==as){let e=i.emissiveFactor;o.emissive=new q().setRGB(e[0],e[1],e[2],L)}return i.emissiveTexture!==void 0&&a!==as&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,mt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),f2(n,i),t.associations.set(n,{materials:e}),i.extensions&&d2(r,n,i),n})}createUniqueName(e){let t=fp.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return y2(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=m2(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Q.KHR_DRACO_MESH_COMPRESSION]?i(o):y2(new go,o,t),o.mode===t2.TRIANGLE_STRIP?e=e.then(e=>bv(e,1)):o.mode===t2.TRIANGLE_FAN&&(e=e.then(e=>bv(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?u2(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===t2.TRIANGLES||u.mode===t2.TRIANGLE_STRIP||u.mode===t2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new sc(l,f):new Cs(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===t2.LINES)d=new pl(l,f);else if(u.mode===t2.LINE_STRIP)d=new ll(l,f);else if(u.mode===t2.LINE_LOOP)d=new ml(l,f);else if(u.mode===t2.POINTS)d=new bl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&p2(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),f2(d,i),u.extensions&&d2(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&d2(r,c[0],i),c[0];let l=new li;i.extensions&&d2(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new hf(fn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new bf(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),f2(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new K;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new fc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new gd(i,void 0,l);return f2(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,_2)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new cc:t.length>1?new li:t.length===1?t[0]:new ci)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),f2(o,i),i.extensions&&d2(n,o,i),i.matrix!==void 0){let e=new K;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new li;n.name&&(i.name=r.createUniqueName(n.name)),f2(i,n),n.extensions&&d2(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(xv(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Eo||e instanceof tr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(s2[i.path]===s2.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),s2[i.path]){case s2.weights:c=dd;break;case s2.rotation:c=pd;break;case s2.translation:case s2.scale:c=hd;break;default:c=n.itemSize===1?dd:hd}let u=r.interpolation===void 0?ct:c2[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+s2[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=g2(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof pd?e2:Ty)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function y2(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=o2[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return G.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${G.workingColorSpace}" not supported.`),f2(e,t),function(e,t,n){let r=t.attributes,i=new oa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=g2(n2[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=g2(n2[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ao;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var b2=`uniform sampler2D ruido; uniform vec3 horizonte, cenit, soldir, colorSol; uniform float mojado;
vec3 entorno(vec3 r, vec3 p){
  vec3 hd=mix(horizonte,vec3(dot(horizonte,vec3(.33))),.4), cd=mix(cenit,vec3(dot(cenit,vec3(.33))),.4)*.8;
  vec4 s=textureLod(ruido,normalize(r.xz+vec2(1e-4))*.17+p.xz/230.,0.); float nb=textureLod(ruido,r.xz/(abs(r.y)+.35)*.13+.4,1.).x;
  float alto=.05+.36*smoothstep(.40,.62,s.x); vec3 cielo=mix(hd,cd,smoothstep(.02,.65,r.y)); cielo=mix(cielo,hd*1.12,.55*smoothstep(.52,.70,nb)*smoothstep(.1,.4,r.y));
  vec3 casas=hd*mix(vec3(.17,.17,.18),vec3(.52,.47,.41),smoothstep(.38,.62,s.y))*(.7+1.1*max(r.y,0.)), calle=hd*.15;
  return mix(calle,mix(casas,cielo,smoothstep(alto-.035,alto+.035,r.y)),smoothstep(-.12,.0,r.y)); }`,x2={vidrio:{f0:.1,fg:.85,e:3.2,suc:.1},pintura:{f0:.085,fg:.7,e:3.2,suc:.4},metal:{f0:.34,fg:.5,e:3,suc:.25},plastico:{f0:.02,fg:.22,e:4,suc:.5},faro:{f0:.1,fg:.6,e:3,suc:.1},cola:{f0:.06,fg:.5,e:3,suc:.15},mate:{f0:0,fg:0,e:1,suc:.45}};function S2(e,t,{rueda:n=!1}={}){let r=t===`vidrio`?`vidrio`:/^(pintura|franja|lod)/.test(t)?`pintura`:t===`metal`?`metal`:t===`plastico`||t===`rotulos`||t===`luz_ambar`?`plastico`:t===`luz_delantera`?`faro`:t===`luz_trasera`?`cola`:`mate`,i=x2[r],a=e=>e.toFixed(3);return e.onBeforeCompile=e=>{for(let t of[`horizonte`,`cenit`,`soldir`,`colorSol`,`noche`,`luzM`,`luzO`,`ruido`,`mojado`])e.uniforms[t]=X[t];e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPw, vLo;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{ vec4 q=vec4(transformed,1.); vLo=transformed;
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vPw=(modelMatrix*q).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPw, vLo; uniform float noche; ${b0}
${b2}`).replace(`#include <color_fragment>`,`#include <color_fragment>
      vec4 rs=texture(ruido,vec2(vLo.z+vLo.x*.7,vLo.y*1.3)*.21+.13); vec4 rf=texture(ruido,vec2(vLo.z-vLo.x,vLo.y)*1.7);
      float suc=${n?`(.35+.65*rs.x)`:`smoothstep(.78,.16,vLo.y+(rs.x-.5)*.8)*(.5+.5*rf.y)`}*${a(i.suc)}*(1.-.7*mojado);
      ${r===`faro`?`float qf=abs(fract(vLo.x*10.)-.5)*2.; diffuseColor.rgb*=mix(vec3(.20,.21,.23),vec3(1.),smoothstep(.2,.8,qf)*.75+.25*smoothstep(.45,.55,fract(vLo.y*26.)));`:r===`cola`?`vec2 qc=abs(fract(vLo.xy*vec2(24.,30.))-.5)*2.; diffuseColor.rgb*=.55+.55*smoothstep(1.35,.5,qc.x+qc.y)+.25*step(.5,fract(vLo.y*7.5));`:``}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.215,.17),suc);`).replace(`#include <opaque_fragment>`,`{ vec3 vd=normalize(vPw-cameraPosition), n=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 la=noche>.01?farolas(vPw,n)*noche:vec3(0.); outgoingLight+=diffuseColor.rgb*la*1.3;
      ${n?``:`outgoingLight*=mix(.42,1.,smoothstep(.10,.60,vLo.y+max(n.y,0.)*.5));`}
      ${i.f0?`float nv=max(dot(-vd,n),0.); ${r===`pintura`?`outgoingLight*=mix(.66,1.12,smoothstep(.05,.8,nv));`:``} vec3 r=reflect(vd,n); float F=(${a(i.f0)}+${a(i.fg)}*pow(1.-nv,${a(i.e)}))*(1.-suc*1.2); vec3 en=entorno(r,vPw)+la*.3; ${r===`metal`?`en*=mix(vec3(1.),diffuseColor.rgb*1.2,.6);`:``} float so=max(dot(r,soldir),0.); outgoingLight=mix(outgoingLight,en,min(F,.9))+colorSol*(pow(so,420.)*2.2+pow(so,36.)*.10)*(1.-suc)${r===`plastico`?`*.25`:``};`:``} }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`auto2${r}${n?`r`:``}`,e}var C2={muro:.6,sillar:.75,hormigon:1,teja:.5,pizarra:.5,liso:.45,metal:.3,lod1:.5,cesped:0};function w2(e,{y:t,alto:n,relieve:r=``}){let i=(C2[e.name]??.5).toFixed(2),a={value:new H(t,n)};return e.onBeforeCompile=t=>{t.uniforms.noche=X.noche,t.uniforms.ruido=X.ruido,t.uniforms.base=a,r&&(t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,r)),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPm, vNm;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPm=(modelMatrix*vec4(transformed,1.)).xyz; vNm=(modelMatrix*vec4(normal,0.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D ruido; uniform float noche; uniform vec2 base; varying vec3 vPm, vNm;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      { vec3 nm=normalize(vNm); bool pla=abs(nm.y)>.7; vec2 um=pla?vPm.xz:vec2(dot(vPm.xz,normalize(vec2(nm.z,-nm.x)+vec2(1e-5,0.))),vPm.y); float ap=vPm.y-base.x; bool mad=false;
      vec4 g1=texture(ruido,um/19.), g2=texture(ruido,um*vec2(.42,.04)+.3), g3=texture(ruido,um*.83);
      #if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)
      ${e.name===`muro`?`mad=vColor.r<.16&&vColor.r>.012&&vColor.r>vColor.g*1.55&&vColor.g>vColor.b*1.25&&!pla;
      if(mad){ float tb=um.x/.21, id=floor(tb), ju=abs(fract(tb)-.5)*2., oc=clamp(vColor.r/.085,.22,1.25), lod=clamp(length(vPm-cameraPosition)/45.,0.,1.); vec4 v=texture(ruido,vec2(um.x*2.7+id*.37,um.y*.19)), v2=texture(ruido,vec2(um.x*9.,um.y*.42+id*.21));
        vec3 c=mix(vec3(.050,.021,.010),vec3(.165,.077,.034),smoothstep(.3,.7,v.x*.55+v2.y*.45))*(.85+.3*fract(id*.618)); c*=mix(mix(.30,1.,smoothstep(1.,.88,ju)),.9,lod); float tr=abs(fract(um.y/.92)-.5)*2.; c*=mix(mix(.42,1.,smoothstep(1.,.955,tr)),.95,lod);
        vec2 q=(fract(vec2(tb*.5+.25,um.y/.46+.25))-.5)*vec2(.42,.46); float cl=smoothstep(.036,.026,length(q)); c=mix(c,vec3(.17,.125,.065)*(1.+q.y*22.),cl*(1.-lod)); diffuseColor.rgb=c*oc; }`:``}
      #endif
      if(!mad){ float ch=pla?0.:smoothstep(.50,.72,g2.y)*smoothstep(.38,.60,g1.x), zo=smoothstep(2.4,0.,ap+(g3.x-.5)*2.2); diffuseColor.rgb*=mix(1.,(.86+.28*g1.y)*(.92+.16*g3.y),${i}); diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.52,.46),clamp(.50*ch+.62*zo+.22*smoothstep(.52,.72,g3.z)*smoothstep(.45,.6,g1.z),0.,.85)*${i}); } }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ float va=clamp((vPm.y-base.x)/base.y,0.,1.); totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(1.,.66,.3),vec3(1.,.86,.62),va)*noche*(${e.name===`muro`?`.62-.32*va`:`1.05-.55*va`})*(1.-.75*max(normalize(vNm).y,0.)); }`)},e.customProgramCacheKey=()=>`patina${e.name}${+!!r}`,e}var T2=new Cv;async function E2(e){try{return await T2.loadAsync(f0+`modelos/`+e)}catch{return null}}function e4(e,t,n){let r=(e+t%8e3*7.31+n*46/2)%46;return r<18?2:+(r<21)}var t4={arbol_urbano:85,eucalipto:100,palmera:90,cipres:80,arupo:80},n4={farola:420,farol_colonial:200,poste_electrico:300,semaforo_brazo:330,semaforo_poste:220,parada_bus:330,parada_trole:420,parada_trole_c:360,metro_boca:400,valla_publicitaria:450,kiosco:260,puesto_comida:220,arbusto:130,agave:110,senal_guia:400},r4=[`arbol_urbano`,`eucalipto`,`palmera`,`cipres`,`arupo`,`arbusto`,`agave`,`seto`],i4={farola:[{x:2.1,y:8.9,r:17,i:1}],farol_colonial:[{x:0,y:3.05,r:11,i:.95}],poste_electrico:[{x:0,y:7.7,r:14,i:.6}],parada_trole:[-6,0,6].map(e=>({x:e,y:3.2,r:12,i:.8,sh:1})),parada_trole_c:[-3,3].map(e=>({x:e,y:3.2,r:10,i:.8,sh:1}))},a4=e=>e.startsWith(`parada_trole`),o4=class{constructor(e,t){Object.assign(this,{escena:e,suelo:t}),this.tes=new Map,this.tipos=[],this.radioArbol=520,this.px=1e9,this.sucio=!1,this.volando=[],this.G=new li,e.add(this.G)}async cargar(e,t){this.vallas=await new ef().loadAsync(f0+`vallas/vallas.jpg`).catch(()=>null),this.rotulos=await new ef().loadAsync(f0+`vallas/paradas.png`).catch(()=>null);for(let e of[this.vallas,this.rotulos])e&&(e.colorSpace=mt,e.anisotropy=8);this.info=await fetch(f0+`modelos/mobiliario/mobiliario.json`).then(e=>e.json()).catch(()=>({}));let n=0;this.tipos=await Promise.all(e.map(async r=>{let[i,a]=await Promise.all([E2(`mobiliario/${r}.glb`),t4[r]?E2(`mobiliario/${r}_lejos.glb`):null]);return t&&t(++n/e.length),{k:r,inf:this.info[r]||{},cerca:this._inst(i,r,0),lejos:this._inst(a,r,1),d:n4[r]||150,trole:a4(r)}})),this.lz=new Uint16Array(131072),this.lf=new Float32Array(131072),this.lt=new lc(this.lz,256,256,k,_),this.lt.minFilter=this.lt.magFilter=s,this.lt.needsUpdate=!0,X.luzM.value=this.lt;let r=document.createElement(`canvas`);r.width=r.height=64;let i=r.getContext(`2d`),a=i.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,`rgba(255,240,214,1)`),a.addColorStop(.12,`rgba(255,206,140,.75)`),a.addColorStop(.4,`rgba(255,170,80,.16)`),a.addColorStop(1,`rgba(255,160,70,0)`),i.fillStyle=a,i.fillRect(0,0,64,64);let o=new go;o.setAttribute(`position`,new Ta(new Float32Array(2700),3).setUsage(vt)),this.halo=new bl(o,new hl({map:new Tl(r),size:4.2,blending:2,transparent:!0,depthWrite:!1,opacity:0,fog:!1})),this.halo.frustumCulled=!1,this.halo.renderOrder=3,this.G.add(this.halo)}_inst(e,t,n){if(!e)return null;let r=[],i=t.startsWith(`semaforo_brazo`);return e.scene.updateMatrixWorld(!0),e.scene.traverse(e=>{var a;if(!e.isMesh)return;let o=e.geometry.clone().applyMatrix4(e.matrixWorld);if(i){for(let e of[`position`,`normal`]){let t=o.attributes[e];for(let e=0;e<t.count;e++)t.setX(e,-t.getX(e))}let e=o.index;if(e)for(let t=0;t<e.count;t+=3){let n=e.getX(t);e.setX(t,e.getX(t+1)),e.setX(t+1,n)}}let s=e.material,c=new vu({color:s.color,map:s.map,vertexColors:!!o.attributes.color,side:s.side,alphaTest:s.alphaTest||(s.transparent||n?.5:0),emissive:s.emissive,emissiveMap:s.emissiveMap,emissiveIntensity:s.emissiveIntensity}),l=r4.includes(t),u=t.startsWith(`semaforo`)&&o.attributes.uv1,d=s.name===`luz_farola`;if(c.name=s.name,s.name===`vidrio`&&(c.transparent=!0,c.depthWrite=!1,c.alphaTest=0,c.color.multiplyScalar(.55)),t===`valla_publicitaria`&&s.name===`placa_texto`&&this.vallas){let e=o.attributes.position,t=new Float32Array(e.count*2);for(let n=0;n<e.count;n++)t[n*2]=(e.getX(n)+4)/8,t[n*2+1]=(e.getY(n)-5)/4;o.setAttribute(`uv`,new Ta(t,2)),c.map=this.vallas,c.color.set(0xffffff),c.vertexColors=!1,c.onBeforeCompile=e=>{e.uniforms.noche=X.noche,e.vertexShader=e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
{ float c=floor(fract(sin(dot(floor(instanceMatrix[3].xz),vec2(12.9898,78.233)))*43758.5453)*7.999); vec2 a=clamp(uv,.004,.996); vMapUv=vec2((mod(c,2.)+a.x)*.5,1.-(floor(c*.5)+1.-a.y)*.25); }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float noche;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=diffuseColor.rgb*noche*.75;`)},c.customProgramCacheKey=()=>`valla`}let f=s.name===`rotulo_parada`&&this.rotulos;if(f){let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setY(t,1-e.getY(t));c.map=this.rotulos,c.vertexColors=!1,c.onBeforeCompile=e=>{e.uniforms.noche=X.noche,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float ext;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
if(uv.y<1.5){ vec2 a=clamp(uv,.003,.997); vMapUv=vec2((mod(ext,2.)+a.x)*.5,1.-(floor(ext*.5)+1.-a.y)/16.); } else vMapUv=vec2(uv.x,uv.y-2.);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float noche;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=diffuseColor.rgb*noche*.8;`)},c.customProgramCacheKey=()=>`rotulo`}else a4(t)&&s.name===`mobiliario`?(c.onBeforeCompile=e=>{e.uniforms.noche=X.noche,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vDen;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vDen=uv.x;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float noche; varying float vDen;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.93,.8)*noche*vDen*.75;`)},c.customProgramCacheKey=()=>`estacion`):a4(t)&&s.name===`vidrio`&&(c.onBeforeCompile=e=>{e.uniforms.noche=X.noche,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float noche;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=vec3(1.,.84,.58)*noche*.55;`)},c.customProgramCacheKey=()=>`vitrina`);d&&(c.emissive.set(0xffc583),this.foco=this.foco||[],this.foco.push(c)),(l||u)&&(c.onBeforeCompile=e=>{Object.assign(e.uniforms,{tiempo:X.tiempo,noche:X.noche}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float tiempo; ${o.attributes.uv1?`attribute vec2 uv1;`:``} ${u?`attribute float ext; varying float vLu; varying float vEst;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${u?`vLu=uv1.x; float gs=floor(ext/2.); float fa=ext-gs*2.; ${t===`semaforo_poste`?`fa=1.-fa;`:``} float cc=mod(tiempo+mod(gs,8000.)*7.31+fa*23.0,46.0); vEst=cc<18.0?2.:cc<21.0?${t===`semaforo_poste`?`(fract(tiempo*1.6)<.5?2.:3.)`:`1.`}:0.;`:o.attributes.uv1||n?`{ float w=${n?`uv.y`:`uv1.x`}; vec3 o=instanceMatrix[3].xyz; float f=sin(tiempo*1.5+o.x*.3+o.z*.2)*.5+sin(tiempo*3.7+o.x+position.y*.8)*.2; transformed.x+=f*w*.13; transformed.z+=f*w*.09; }`:``}`),l&&!n&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;`)),u&&(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vLu; varying float vEst; uniform float noche;`).replace(`#include <emissivemap_fragment>`,`if(vLu<.75){ float q=floor(vLu*4.); vec3 c=q<.5?vec3(1.,.06,.03):q<1.5?vec3(1.,.55,.02):vec3(.05,1.,.42); float on=abs(q-vEst)<.5?1.:0.; diffuseColor.rgb=c*.09; totalEmissiveRadiance=c*on*2.4; }`))}),c.customProgramCacheKey=()=>`obj${+!!l}${u?t:0}${n}${+!!o.attributes.uv1}`,s.name===`agua`?(a=c,a.transparent=!0,a.depthWrite=!1,a.alphaTest=0,a.color.set(0xffffff),a.vertexColors=!1,a.onBeforeCompile=e=>{for(let t of[`horizonte`,`cenit`,`soldir`,`colorSol`,`ruido`,`mojado`,`tiempo`])e.uniforms[t]=X[t];e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPm, vLm, vNm;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{ vec4 q=vec4(transformed,1.); vLm=transformed; vNm=normal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vPm=(modelMatrix*q).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPm, vLm, vNm; uniform float tiempo; ${b2}`).replace(`#include <opaque_fragment>`,`{ vec3 vd=normalize(vPm-cameraPosition); if(abs(normalize(vNm).y)>.8){ vec2 o=texture(ruido,vPm.xz*.9+tiempo*.11).xy-texture(ruido,vPm.zx*1.3-tiempo*.09).yx; vec3 n=normalize(vec3(o.x*.5,1.,o.y*.5)), r=reflect(vd,n); float F=.12+.8*pow(1.-max(dot(-vd,n),0.),3.); outgoingLight=mix(outgoingLight*vec3(.13,.20,.20),entorno(r,vPm),F)+colorSol*pow(max(dot(r,soldir),0.),90.)*.8; diffuseColor.a=.62+.35*F; }
      else { float e=texture(ruido,vec2(atan(vLm.x,vLm.z)*2.3,vLm.y*.42+tiempo*.75)).x, d=texture(ruido,vec2(atan(vLm.x,vLm.z)*7.1,vLm.y*1.3+tiempo*2.1)).y; outgoingLight*=.95+.35*d; diffuseColor.a=.10+.62*smoothstep(.40,.72,e*.6+d*.4); } }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>`aguapileta`):l||n||d||function(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey?e.customProgramCacheKey():``,i=e.name===`vidrio`;return e.onBeforeCompile=(t,r)=>{n&&n.call(e,t,r);for(let e of[`horizonte`,`cenit`,`soldir`,`colorSol`,`ruido`,`mojado`])t.uniforms[e]=X[e];t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPm, vLm;`).replace(`#include <project_vertex>`,`#include <project_vertex>
{ vec4 q=vec4(transformed,1.); vLm=transformed;
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vPm=(modelMatrix*q).xyz; }`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPm, vLm; ${b2}`).replace(`#include <color_fragment>`,`#include <color_fragment>
      bool pla=abs((vec4(vNormal,0.)*viewMatrix).y)>.7; vec2 um=pla?vPm.xz:vec2(vPm.x+vPm.z,vPm.y); vec4 g1=texture(ruido,um*vec2(.33,.21)), g2=texture(ruido,um*(pla?vec2(.9):vec2(2.3,.35))+.31), g3=texture(ruido,um*3.1);
      float sum=smoothstep(.75,.0,vLm.y-(g1.x-.5)*.9)*.5+.30*smoothstep(.50,.72,g2.y)*smoothstep(.35,.6,g1.z)+.16*smoothstep(.45,.7,g3.x);
      diffuseColor.rgb=mix(diffuseColor.rgb*(.90+.22*g3.y),vec3(.15,.13,.105),clamp(sum,0.,.7)${i?`*.35`:``});`).replace(`#include <opaque_fragment>`,`{ vec3 vd=normalize(vPm-cameraPosition), n=normalize((vec4(normal,0.)*viewMatrix).xyz); float nv=max(dot(-vd,n),0.), F=(${i?`.16+.75`:`.03+.30`}*pow(1.-nv,${i?`3.`:`4.`}))*(1.-clamp(sum*1.4,0.,.9)); vec3 r=reflect(vd,n); ${i?`diffuseColor.a=clamp(.20+F*1.1+sum*.5,0.,.95);`:``} outgoingLight=mix(outgoingLight,entorno(r,vPm),F)+colorSol*pow(max(dot(r,soldir),0.),60.)*${i?`.8`:`.14`}; }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`des${t}${i?`v`:``}${r}`,e}(c,s.name);let p=n?5e3:l?700:t===`poste_electrico`||t===`farola`?500:160,m=new xc(o,c,p);m.count=0,m.frustumCulled=!1,m.instanceMatrix.setUsage(vt),m.castShadow=!n&&!/senal|placa/.test(t),m.receiveShadow=!n&&!l,(u||f)&&(m.ext=new pc(new Float32Array(p),1),o.setAttribute(`ext`,m.ext)),m.renderOrder=-1,this.G.add(m),r.push(m)}),r}pon(e,t,n){this.tes.set(e+`,`+t,{ix:e,iz:t,p:n.op,t:n.ot,x:n.ox,n:n.ot.length,roto:new Uint8Array(n.ot.length),placas:n.extra.placas||[]}),this.sucio=!0}quita(e,t){this.tes.delete(e+`,`+t),this.sucio=!0}_rellena(e,t){let n=this.tipos.map(()=>[0,0]),r=this._m||=new Float32Array(16),i=0,a=this.halo.geometry,o=a.attributes.position.array,s=this.radioArbol,c=this.lf,l=Math.round(e/1.5)*1.5,u=Math.round(t/1.5)*1.5;c.fill(0),this.y0=this.suelo.relieve(e,t);for(let a of this.tes.values()){if(!a.limpio){a.limpio=!0;for(let e=0;e<a.n;e++)if(r4.includes(this.tipos[a.t[e]].k)){let t=this.suelo.clase(a.p[e*5],a.p[e*5+2]);(t===9||t===10)&&(a.roto[e]=1)}}let d=Math.max(a.ix*256-e,0,e-(a.ix+1)*256),f=Math.max(a.iz*256-t,0,t-(a.iz+1)*256);if(!(d*d+f*f>s*s))for(let d=0;d<a.n;d++){if(a.roto[d])continue;let f=d*5,p=a.p[f],m=a.p[f+2],h=Math.hypot(p-e,m-t),g=this.tipos[a.t[d]],_=t4[g.k];if(h>(_?s:g.d))continue;let v=_&&h>_&&g.lejos?g.lejos:g.cerca,y=+(v===g.lejos);if(!v)continue;let b=n[a.t[d]][y],x=a.p[f+4],S=a.p[f+3],C=Math.cos(S)*x,w=Math.sin(S)*x;r[0]=C,r[2]=-w,r[5]=x,r[8]=w,r[10]=C,r[12]=p,r[13]=a.p[f+1],r[14]=m,r[15]=1;let T=!1,E=a.x[d];r[1]=0,g.trole&&(r[1]=((E>>5)-1024)/5e3*x,E&=31);for(let e of v)b<e.instanceMatrix.count&&(e.instanceMatrix.array.set(r,b*16),e.ext&&(e.ext.array[b]=E),T=!0);T&&n[a.t[d]][y]++;let D=i4[g.k];if(D&&h<420)for(let e of D){let t=p+Math.cos(S)*e.x,n=m-Math.sin(S)*e.x,r=a.p[f+1];i<900&&!e.sh&&(o[i*3]=t,o[i*3+1]=r+e.y*x,o[i*3+2]=n,i++);let s=(t-l)/1.5+128,d=(n-u)/1.5+128,h=e.r/1.5;if(s>h&&d>h&&s<255-h&&d<255-h)for(let t=Math.ceil(d-h);t<=d+h;t++)for(let n=Math.ceil(s-h);n<=s+h;n++){let i=((n-s)**2+(t-d)**2)/(h*h);if(i<1){let a=e.i*(1-i)*(1-i),o=(t*256+n)*2;c[o]+=a,c[o+1]+=a*(r-this.y0)}}}}}this.tipos.forEach((e,t)=>[e.cerca,e.lejos].forEach((e,r)=>e&&e.forEach(e=>{e.count=Math.min(n[t][r],e.instanceMatrix.count),e.instanceMatrix.needsUpdate=!0,e.ext&&(e.ext.needsUpdate=!0)}))),a.setDrawRange(0,i),a.attributes.position.needsUpdate=!0;for(let e=0;e<c.length;e++)this.lz[e]=c[e]?mp.toHalfFloat(c[e]):0;this.lt.needsUpdate=!0,X.luzO.value.set(l+.75,u+.75,384,this.y0)}actualizar(e,t,n){(this.sucio&&(this._e=(this._e||0)+1)%8==0||Math.hypot(e-this.px,t-this.pz)>16)&&(this.px=e,this.pz=t,this.sucio=!1,this._rellena(e,t));let r=X.noche.value;if(this.halo.material.opacity=r*.8,this.halo.visible=r>.02,this.foco)for(let e of this.foco)e.emissiveIntensity=r*3.2;for(let e=this.volando.length;e--;){let t=this.volando[e];t.t+=n,t.v.y-=9.8*n,t.g.position.addScaledVector(t.v,n),t.g.rotation.x+=t.w.x*n,t.g.rotation.z+=t.w.z*n;let r=this.suelo.relieve(t.g.position.x,t.g.position.z)+.1;t.g.position.y<r&&(t.g.position.y=r,t.v.multiplyScalar(.35),t.v.y=Math.abs(t.v.y)*.3,t.w.multiplyScalar(.5)),t.t>6&&(this.escena.remove(t.g),this.volando.splice(e,1))}}cerca(e,t,n,r){for(let i=Math.floor((e-n-14)/256);i<=Math.floor((e+n+14)/256);i++)for(let a=Math.floor((t-n-14)/256);a<=Math.floor((t+n+14)/256);a++){let o=this.tes.get(i+`,`+a);if(o)for(let i=0;i<o.n;i++){if(o.roto[i])continue;let a=o.p[i*5],s=o.p[i*5+2],c=a-e,l=s-t;if(c>32||c<-32||l>32||l<-32)continue;let u=this.tipos[o.t[i]],d=u.inf.caja;if(d){let f=Math.cos(o.p[i*5+3]),p=Math.sin(o.p[i*5+3]),m=o.p[i*5+4],h=Math.max(d[0]*m,Math.min(d[2]*m,-c*f+l*p)),g=Math.max(d[1]*m,Math.min(d[3]*m,-c*p-l*f)),_=a+h*f+g*p,v=s-h*p+g*f;(_-e)**2+(v-t)**2<(n+.1)**2&&r(o,i,u,_,o.p[i*5+1],v,.1);continue}let f=u.inf.radio_colision??.2;!f||c*c+l*l>(n+f)*(n+f)||r(o,i,u,a,o.p[i*5+1],s,f)}}}romper(e,t,n,r,i,a){e.roto[t]=1;let o=new li;if(n.cerca)for(let e of n.cerca)o.add(new Cs(e.geometry,e.ext?new vu({color:4473924}):e.material));let s=t*5;o.position.set(e.p[s],e.p[s+1],e.p[s+2]),o.rotation.y=e.p[s+3],this.escena.add(o),this.volando.push({g:o,t:0,v:new U(r,i,a),w:new U((Math.random()-.5)*8,0,(Math.random()-.5)*8)}),this.sucio=!0,this._e=7}},s4=class{constructor(e,t){Object.assign(this,{escena:e,objetos:t}),this.l=[],this.px=1e9,this.cache=new Map}async cargar(){this.m=await E2(`mobiliario/placa_calle.glb`)}_textura(e,t){let n=e+`|`+t,r=this.cache.get(n);if(r)return r;if(this.cache.size>90){let[e,t]=this.cache.entries().next().value;t.dispose(),this.cache.delete(e)}let i=document.createElement(`canvas`);i.width=512,i.height=256;let a=i.getContext(`2d`);return[e,t].forEach((e,t)=>{a.fillStyle=`#10437c`,a.fillRect(0,t*128,512,128),a.strokeStyle=`#fff`,a.lineWidth=5,a.strokeRect(9,t*128+9,494,110),a.fillStyle=`#fff`,a.textAlign=`center`,a.textBaseline=`middle`;let n=62,r=e.replace(/^Avenida /,`Av. `);do a.font=`600 ${n}px "Segoe UI",Arial,sans-serif`;while(a.measureText(r).width>466&&--n>20);a.fillText(r,256,t*128+67)}),r=new Tl(i),r.flipY=!1,r.colorSpace=mt,r.anisotropy=4,this.cache.set(n,r),r}actualizar(e,t){if(!this.m||Math.hypot(e-this.px,t-this.pz)<14)return;this.px=e,this.pz=t;let n=[];for(let r of this.objetos.tes.values())for(let i of r.placas){let r=Math.hypot(i[0]-e,i[2]-t);r<130&&n.push([r,i])}n.sort((e,t)=>e[0]-t[0]);for(let e=0;e<24;e++){let t=this.l[e];if(e>=n.length){t&&(t.visible=!1);continue}t||(t=this.m.scene.clone(!0),t.traverse(e=>{if(e.isMesh){let n=e.material;e.material=new vu({color:n.color,map:n.map,vertexColors:!!e.geometry.attributes.color,side:n.side}),/placa_texto/.test(n.name)&&(t.userData.cara=e.material,e.material.color.set(0xffffff))}}),this.l[e]=t,this.escena.add(t));let r=n[e][1];if(t.visible=!0,t.position.set(r[0],r[1],r[2]),t.rotation.y=r[3],t.userData.cara){let e=this._textura(r[4],r[5]);if(t.userData.cara.map!==e){let n=!t.userData.cara.map;t.userData.cara.map=e,n&&(t.userData.cara.needsUpdate=!0)}}}}},c4=`vec3 mapN; mapN.xy=texture2D(normalMap,vNormalMapUv).xy*2.-1.; mapN.z=sqrt(max(.1,1.-dot(mapN.xy,mapN.xy))); normal=normalize(tbn*mapN);`,l4=class{constructor(e,t){Object.assign(this,{escena:e,suelo:t}),this.l=[],this.luces=[]}async cargar(e,t,n){let r=await gv(e,[`muro`,`sillar`,`teja`,`pizarra`,`hormigon`,`cesped`]),i=await h0(`modelos/hitos/hitos_info.json`).catch(()=>({})),a=0;await Promise.all(t.map(async e=>{let o=await E2(`hitos/${e.k}.glb`);if(n&&n(++a/t.length),!o)return;let s=o.scene,c=this.suelo.relieve(e.x,e.z);s.position.set(e.x,c,e.z);let l=s.getObjectByName(`lod0`)||s,u=s.getObjectByName(`lod1`);s.traverse(t=>{var n;if(!t.isMesh)return;let a=t.material,o=r[a.userData.tex]||{},s=/^luz_/.test(a.name),l=a.name===`vidrio`;t.material=new vu({name:a.name,color:a.color,map:o.c||a.map,normalMap:o.n||a.normalMap,vertexColors:!!t.geometry.attributes.color,side:a.side,emissive:s?0xffc98a:a.emissive,emissiveIntensity:s?0:a.emissiveIntensity,transparent:a.transparent,opacity:a.opacity,alphaTest:a.alphaTest}),a.name===`muro`&&t.material.color.multiplyScalar(1.7),s?this.luces.push(t.material):l?(n=t.material,n.onBeforeCompile=e=>{for(let t of[`horizonte`,`cenit`,`soldir`,`colorSol`,`ruido`,`mojado`,`noche`])e.uniforms[t]=X[t];e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPm;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPm=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPm; uniform float noche; ${b2}`).replace(`#include <opaque_fragment>`,`{ vec3 vd=normalize(vPm-cameraPosition), n=normalize((vec4(normal,0.)*viewMatrix).xyz); float nv=abs(dot(vd,n)); vec3 r=reflect(vd,dot(vd,n)>0.?-n:n); r.y+=(texture(ruido,vPm.xz*.11+vPm.y*.07).x-.5)*.10; float F=.22+.70*pow(1.-nv,3.); outgoingLight=mix(outgoingLight*.55,entorno(normalize(r),vPm),F)+colorSol*pow(max(dot(r,soldir),0.),200.)*1.4+vec3(1.,.72,.40)*noche*.22; diffuseColor.a=max(diffuseColor.a,F); }
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`vidriohito`):w2(t.material,{y:c,alto:(i[e.k]||{}).alto||20,relieve:o.n?c4:``}),t.castShadow=t.receiveShadow=!0,t.renderOrder=-2,t.matrixAutoUpdate=!1,t.updateMatrix()}),u&&u.traverse(e=>{e.castShadow=!1}),this.escena.add(s);let d=i[e.k]||{};this.l.push({h:e,s,a:l,b:u,alto:d.alto||20});for(let t of d.colision||[]){let n=new Float32Array(t.length);for(let r=0;r<t.length;r+=2)n[r]=t[r]+e.x,n[r+1]=t[r+1]+e.z;this.suelo._ponPoligono(n,c-8,c+(d.alto||20),`h_`+e.k,[])}}))}actualizar(e){for(let t of this.l){if(!t.b)continue;let n=Math.hypot(e.x-t.h.x,e.z-t.h.z)<260+t.alto*5;t.a.visible=n,t.b.visible=!n}for(let e of this.luces)e.emissiveIntensity=X.noche.value*1.6}},u4=`quito.explora.v1`,d4=class{constructor(e){this.J=e,this.B=e.mapa.barrios.map((e,t)=>{let n=e.p,r=[1e9,1e9,-1e9,-1e9];for(let e=0;e<n.length;e+=2)r[0]=Math.min(r[0],n[e]),r[1]=Math.min(r[1],n[e+1]),r[2]=Math.max(r[2],n[e]),r[3]=Math.max(r[3],n[e+1]);return{i:t,n:e.n,x:e.x,z:e.z,p:n,c:r,total:0,hecho:0,calles:[]}});let t=e.mapa.limites,n=e.grafo.A,r={};this.v=new Uint8Array(n.length),this.trazo=new Path2D,this.total=0,this.hecho=0,this.t=0,this.act=null,this.dud=0,this.vistos=new Set,this.juntos=new Set,this.dichos=new Set,this.firma=Math.round(n.reduce((e,t)=>e+t.len,0));let i=e.grafo.sal.length,a=Array.from({length:i},()=>[]),o=e.grafo.sal,s=(e,t)=>t>0?n[e].b:n[e].a,c=t=>{let n=new Uint8Array(i),r=e.grafo.proyecta(-1500,2075,300),a=[r.a.a];for(n[r.a.a]=1;a.length;)for(let e of t(a.pop()))n[e]||(n[e]=1,a.push(e));return n};o.forEach((e,t)=>e.forEach(([e,n])=>a[s(e,n)].push(t)));let l=c(e=>o[e].map(([e,t])=>s(e,t))),u=c(e=>a[e]),d=e=>l[e]&&u[e];for(let i of n){if(e.grafo.punto(i,i.len/2,1,0,r),i.bar=null,i.c===`service`||!d(i.a)||!d(i.b)||r.x<t[0]||r.x>t[2]||r.z<t[1]||r.z>t[3])continue;let n=this.en(r.x,r.z);n&&(i.bar=n,n.total+=i.len,n.calles.push(i),this.total+=i.len)}this.B=this.B.filter(e=>e.total>250),this._leer()}en(e,t){let n=null,r=1500;for(let i of this.B){let a=i.p;if(a.length){let o=i.c;if(e>=o[0]&&e<=o[2]&&t>=o[1]&&t<=o[3]){let n=!1;for(let r=0,i=a.length-2;r<a.length;i=r,r+=2)a[r+1]>t!=a[i+1]>t&&e<(a[i]-a[r])*(t-a[r+1])/(a[i+1]-a[r+1])+a[r]&&(n=!n);if(n)return i}let s=1e9;for(let n=0;n<a.length;n+=2)s=Math.min(s,Math.hypot(a[n]-e,a[n+1]-t));(s+=120)<r&&(r=s,n=i)}else{let a=Math.hypot(i.x-e,i.z-t);a<r&&(r=a,n=i)}}return n}pct(e){let t=e||this,n=t.total?t.hecho/t.total*100:0;return n>0&&n<1?1:Math.floor(n+.5)}_marca(e){if(this.v[e.id]||!e.bar)return!1;this.v[e.id]=1,e.bar.hecho+=e.len,this.hecho+=e.len;let t=e.p;this.trazo.moveTo(t[0],t[2]);for(let n=1;n<e.n;n++)this.trazo.lineTo(t[n*3],t[n*3+2]);return!0}guia(e){let t=this.J,n=t.foco();if(!e){t.destino||(this.dichos=new Set);let r=1e9;for(let t of this.B){if(this.vistos.has(t.i)||t===this.act||this.dichos.has(t))continue;let i=Math.hypot(t.x-n.x,t.z-n.z);i<r&&(r=i,e=t)}if(!e)for(let t of this.B)t!==this.act&&(!e||this.pct(t)<this.pct(e))&&(e=t);this.dichos.add(e)}let r=this.llegada(e);return t.ui.irA(r,e.n),t.ui.mensaje(`Rumbo a ${e.n}`,{tipo:`info`,ms:3500}),r}llegada(e){if(e.ll)return e.ll;let t=1e9,n={};for(let r of e.calles){if(r.len<30)continue;this.J.grafo.punto(r,r.len/2,1,0,n);let i=Math.hypot(n.x-e.x,n.z-e.z)+(r.enlace||r.c===`trunk`?150:0)+(Math.abs(n.y-this.J.suelo.relieve(n.x,n.z))>1?500:0);i<t&&(t=i,e.ll={x:n.x,z:n.z})}return e.ll||={x:e.x,z:e.z}}actualizar(e,t){if(this.t-=e,this.t>0)return;this.t=.25;let n=this.J,r=n.grafo.proyecta(t.x,t.z,n.modo===`pie`?16:11,t.y),i=Math.hypot(t.vx||0,t.vz||0);r&&i>.5&&Math.abs(t.vx*r.dx+t.vz*r.dz)>.85*i&&this._marca(r.a);let a=this.en(t.x,t.z);if(a!==this.act){if(this.dud=a===this.cand?this.dud+1:0,this.cand=a,this.dud>5||!this.act){let e=!this.act;if(this.act=a,this.dud=0,a&&!this.vistos.has(a.i)){this.vistos.add(a.i);let t=`${this.vistos.size} de ${this.B.length}`;e?n.ui.mensaje(`${a.n}, barrio ${t}`,{tipo:`info`,ms:5e3}):n.ui.titular(a.n,`Barrio ${t}`)}}}else this.dud=0;for(let e of n.mapa.hitos){let r=Math.hypot(e.x-t.x,e.z-t.z);r<70&&!this.juntos.has(e.k)?(this.juntos.add(e.k),n.ui.mensaje(e.n,{tipo:`exito`,ms:4500})):r>160&&this.juntos.delete(e.k)}}guardar(){try{let e=``;for(let t=0;t<this.v.length;t+=8){let n=0;for(let e=0;e<8;e++)this.v[t+e]&&(n|=1<<e);e+=String.fromCharCode(n)}localStorage.setItem(u4,JSON.stringify({n:this.v.length,f:this.firma,v:btoa(e),b:[...this.vistos].map(e=>this.J.mapa.barrios[e].n)}))}catch{}}_leer(){try{let e=JSON.parse(localStorage.getItem(u4));if(!e||e.n!==this.v.length||(e.f??this.firma)!==this.firma)return;let t=atob(e.v),n=this.J.grafo.A;for(let e=0;e<n.length;e++)t.charCodeAt(e>>3)>>(e&7)&1&&this._marca(n[e]);for(let t of this.B)e.b.includes(t.n)&&this.vistos.add(t.i)}catch{}}lista(){let e=this.J.foco();return{pct:this.pct(),km:this.hecho/1e3,kmTotal:this.total/1e3,conocidos:this.vistos.size,barrios:this.B.map(t=>({i:t.i,n:t.n,pct:this.pct(t),km:t.total/1e3,d:Math.hypot(t.x-e.x,t.z-e.z),aqui:t===this.act})).sort((e,t)=>e.d-t.d)}}},f4=class{constructor(e){this.nom=e.nombres;let t=e.nodos.length/2;this.nx=new Float32Array(t),this.nz=new Float32Array(t);for(let n=0;n<t;n++)this.nx[n]=e.nodos[n*2],this.nz[n]=e.nodos[n*2+1];this.sal=Array.from({length:t},()=>[]),this.celdas=new Map,this.A=e.aristas.map((e,t)=>{let n=e.p.length/3,r=new Float32Array(n);for(let t=1;t<n;t++)r[t]=r[t-1]+Math.hypot(e.p[t*3]-e.p[t*3-3],e.p[t*3+2]-e.p[t*3-1]);let i={id:t,a:e.a,b:e.b,nombre:this.nom[e.n],c:e.c.replace(`_link`,``),enlace:e.c.endsWith(`_link`),w:e.w,l:e.l,ow:e.ow,v:e.v/3.6,p:e.p,L:r,len:r[n-1],s:e.s||[],n,an:e.an||null};i.car=i.ow?Math.max(1,i.l):Math.max(1,Math.floor(i.l/2)),this.sal[e.a].push([t,1]),i.ow||this.sal[e.b].push([t,-1]);for(let e=0;e<=i.len+60;e+=60){let t=this.punto(i,Math.min(e,i.len),1,0,{}),n=Math.floor(t.x/128)+`,`+Math.floor(t.z/128),r=this.celdas.get(n);r||this.celdas.set(n,r=[]),r.includes(i)||r.push(i)}return i})}punto(e,t,n,r,i){let a=n>0?t:e.len-t;a=Math.max(0,Math.min(e.len,a));let o=0,s=e.n-1;for(;s-o>1;){let t=o+s>>1;e.L[t]<=a?o=t:s=t}let c=e.p,l=Math.max(1e-4,e.L[s]-e.L[o]),u=(a-e.L[o])/l,d=(c[s*3]-c[o*3])/l*n,f=(c[s*3+2]-c[o*3+2])/l*n;return i.x=c[o*3]+(c[s*3]-c[o*3])*u-f*r,i.y=c[o*3+1]+(c[s*3+1]-c[o*3+1])*u,i.z=c[o*3+2]+(c[s*3+2]-c[o*3+2])*u+d*r,i.dx=d,i.dz=f,i}anden(e,t,n,r=0){if(e.an){let i=n>0?t:e.len-t;for(let t of e.an)if(t[2]===n&&i>t[0]-r&&i<t[1]+r)return t}}carril(e,t){let n=e.w-.5;return e.ow?-n/2+n*(t+.5)/e.car:n/2*(t+.5)/e.car}cercanas(e,t,n){let r=new Set;for(let i=Math.floor((e-n)/128);i<=Math.floor((e+n)/128);i++)for(let e=Math.floor((t-n)/128);e<=Math.floor((t+n)/128);e++)for(let t of this.celdas.get(i+`,`+e)||[])r.add(t);return[...r]}proyecta(e,t,n=60,r=null){let i=null,a=n;for(let o of this.cercanas(e,t,n+60)){let n=o.p;for(let s=0;s<o.n-1;s++){let c=n[s*3],l=n[s*3+2],u=n[s*3+3]-c,d=n[s*3+5]-l,f=u*u+d*d+1e-6,p=((e-c)*u+(t-l)*d)/f;p=p<0?0:p>1?1:p;let m=c+u*p,h=l+d*p,g=Math.hypot(e-m,t-h),_=n[s*3+1]+(n[s*3+4]-n[s*3+1])*p;if(r!==null&&(g+=Math.max(0,Math.abs(_-r)-2.5)*4),g<a){a=g;let n=Math.sqrt(f);i={a:o,s:o.L[s]+n*p,lat:(-(e-m)*d+(t-h)*u)/n,d:g,x:m,y:_,z:h,dx:u/n,dz:d/n}}}}return i}ruta(e,t,n,r,i=null){let a=this.proyecta(e,t,160,i),o=this.proyecta(n,r,260);if(!a||!o)return null;let s=new Map,c=new Map,l=e=>Math.hypot(this.nx[e]-n,this.nz[e]-r)/16,u=[],d=(e,t)=>{u.push([e,t]);let n=u.length-1;for(;n;){let e=n-1>>1;if(u[e][0]<=u[n][0])break;[u[e],u[n]]=[u[n],u[e]],n=e}},f=()=>{let e=u[0],t=u.pop();if(u.length){u[0]=t;let e=0;for(;;){let t=2*e+1;if(t>=u.length||(t+1<u.length&&u[t+1][0]<u[t][0]&&t++,u[e][0]<=u[t][0]))break;[u[t],u[e]]=[u[e],u[t]],e=t}}return e},p=(e,t,n)=>{(!s.has(e)||t<s.get(e))&&(s.set(e,t),c.set(e,[-1,a.a.id,n]),d(t+l(e),e))};p(a.a.b,(a.a.len-a.s)/a.a.v,1),a.a.ow||p(a.a.a,a.s/a.a.v,-1);let m=new Map([[o.a.a,1]]);if(o.a.ow||m.set(o.a.b,-1),a.a===o.a&&(o.s>=a.s||!a.a.ow))return{pts:[e,t,o.x,o.z],aristas:[[a.a,o.s>=a.s?1:-1]],len:Math.abs(o.s-a.s)};let h=new Set,g=-1;for(;u.length;){let[,e]=f();if(!h.has(e)){if(h.add(e),m.has(e)){g=e;break}for(let[t,n]of this.sal[e]){let r=this.A[t],i=n>0?r.b:r.a,a=s.get(e)+r.len/r.v+1.5;a<(s.get(i)??1e9)&&(s.set(i,a),c.set(i,[e,t,n]),d(a+l(i),i))}}}if(g<0)return null;let _=[],v=g;for(;v>=0;){let[e,t,n]=c.get(v);_.push([this.A[t],n]),v=e}_.reverse(),_.push([o.a,m.get(g)]);let y=[],b={},x=0;return _.forEach(([e,t],n)=>{let r=0,i=e.len;n===0&&(r=t>0?a.s:e.len-a.s),n===_.length-1&&(i=t>0?o.s:e.len-o.s);for(let n=t>0?0:e.n-1;n>=0&&n<e.n;n+=t){let a=t>0?e.L[n]:e.len-e.L[n];a>=r&&a<=i&&y.push(e.p[n*3],e.p[n*3+2])}x+=Math.max(0,i-r)}),this.punto(o.a,o.s,1,0,b),y.unshift(a.x,a.z),y.push(b.x,b.z),{pts:y,aristas:_,len:x}}},p4={sedan:{nombre:`Sedán`,ace:5.4,vmax:46,mu:1.12,masa:1.1},hatchback:{nombre:`Hatchback`,ace:5.8,vmax:45,mu:1.16,masa:1},suv:{nombre:`SUV`,ace:5.2,vmax:45,mu:1.05,masa:1.7,campo:1},camioneta:{nombre:`Camioneta doble cabina`,ace:5,vmax:43,mu:1.02,masa:1.9,campo:1},taxi:{nombre:`Taxi`,ace:5.6,vmax:46,mu:1.12,masa:1.1},patrullero:{nombre:`Patrullero`,ace:7.6,vmax:56,mu:1.25,masa:1.5},deportivo:{nombre:`Deportivo`,ace:9.8,vmax:70,mu:1.42,masa:1.2},moto:{nombre:`Moto`,ace:8.6,vmax:52,mu:1.2,masa:.35,moto:1},bus:{nombre:`Bus urbano`,ace:2.6,vmax:27,mu:.95,masa:9},trole:{nombre:`Trolebús`,ace:2.4,vmax:25,mu:.95,masa:14},camion:{nombre:`Camión de reparto`,ace:3.2,vmax:32,mu:.95,masa:4.5}},m4=[0xe9eaec,0xe9eaec,0xc9ccd0,0x9da2a8,4935766,1513756,1513756,9182240,1915494,3364474,7023134,0xb8b09a,2376762,0xc2571c],h4=()=>m4[Math.floor(Math.random()*m4.length)],g4=class{constructor(e){this.escena=e,this.m={},this.l=[],this.pint=new Map,this.G=new li,e.add(this.G)}async cargar(e){let t=await h0(`modelos/vehiculos/vehiculos.json`).catch(()=>({})),n=0,r=Object.keys(p4);this.freno=S2(new vu({color:9046538,emissive:0xff1a0a,emissiveIntensity:1.6}),`luz_trasera`),this.cola=S2(new vu({color:9046538,emissive:0xff1a0a,emissiveIntensity:.1}),`luz_trasera`),this.faro=S2(new vu({color:0xdfe4e8,emissive:0xfff2d0,emissiveIntensity:.1}),`luz_delantera`),this.polR=new as({color:5570560}),this.polA=new as({color:85}),await Promise.all(r.map(async i=>{let a=await E2(`vehiculos/${i}.glb`);if(e&&e(++n/r.length),!a)return;let o=a.scene,s=o.getObjectByName(`lod1`);s&&s.parent.remove(s),o.updateMatrixWorld(!0),o.traverse(e=>{if(!e.isMesh)return;let t=e.material,n=t.name;e.castShadow=!0,e.receiveShadow=!1,e.material=n===`luz_trasera`?this.cola:n===`luz_delantera`?this.faro:n===`luz_policia_roja`?this.polR:n===`luz_policia_azul`?this.polA:this._mat(t,!!e.geometry.attributes.color,/^rueda/.test(e.name)||/^rueda/.test(e.parent.name))});let c=null;if(s){let e=null;if(s.updateMatrixWorld(!0),s.traverse(t=>{t.isMesh&&(e||=t)}),e){let t=e.geometry.clone().applyMatrix4(e.matrixWorld);c=new xc(t,S2(new vu({vertexColors:!!t.attributes.color}),`lod`),70),c.count=0,c.frustumCulled=!1,c.setColorAt(0,new q(1,1,1)),this.G.add(c)}}let l=new oa().setFromObject(o).getSize(new U),u=t[i]||{},d=(...e)=>{let t=e.map(e=>o.getObjectByName(e)).find(Boolean);return t?t.position:null},f=d(`rueda_DD`,`rueda_D`),p=d(`rueda_TD`,`rueda_T`);this.m[i]={s:o,inst:c,ejes:f&&p?[Math.abs(f.x),f.z,Math.abs(p.x),p.z]:[l.x*.4,-l.z*.3,l.x*.4,l.z*.3],largo:u.largo||l.z,ancho:u.ancho||l.x,alto:u.alto||l.y,batalla:u.batalla||l.z*.6,via:u.via||l.x*.8,radio:u.radio_rueda||.32,faros:u.faros||[[-.6,.7,-l.z/2],[.6,.7,-l.z/2]],asiento:u.asiento||[-.35,.9,0]}}))}_mat(e,t,n){let r=e.name,i=new vu({name:r,color:e.color,map:e.map,vertexColors:t,side:e.side,transparent:r!==`vidrio`&&e.transparent,opacity:r===`vidrio`?1:e.opacity,alphaTest:e.alphaTest});return r===`vidrio`&&i.color.set(790547),S2(i,r,{rueda:n})}_conos(){let e=document.createElement(`canvas`);e.width=64,e.height=128;let t=e.getContext(`2d`),n=t.createImageData(64,128);for(let e=0;e<128;e++)for(let t=0;t<64;t++){let r=1-e/127,i=(t-31.5)/32,a=.32+r*.62,o=Math.max(0,1-(i/a)**2)**1.5*Math.min(1,r*9)*(1-r)**1.35;n.data.set([255,238,205,255*o],(e*64+t)*4)}t.putImageData(n,0,0);let r=new au(6.4,15);r.rotateX(-Math.PI/2),r.translate(0,0,-7.5);let i=this.conos=new xc(r,new as({map:new Tl(e),blending:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-14,opacity:.5}),40);i.count=0,i.frustumCulled=!1,i.renderOrder=3,this.G.add(i)}tipos(){return Object.keys(this.m)}_modelo(e){let t=this.m[e.tipo].s.clone(!0),n=this.pint.get(e.color+e.tipo);return t.traverse(t=>{t.isMesh&&t.material.name===`pintura`&&(n||(n=t.material.clone(),n.onBeforeCompile=t.material.onBeforeCompile,n.customProgramCacheKey=t.material.customProgramCacheKey,n.color.set(e.color),this.pint.set(e.color+e.tipo,n)),t.material=n)}),t.rotation.order=`YXZ`,e.luces=[],t.traverse(t=>{t.isMesh&&t.material===this.cola&&e.luces.push(t)}),e.ruedas=[`rueda_DI`,`rueda_DD`,`rueda_TI`,`rueda_TD`,`rueda_D`,`rueda_T`].map(e=>t.getObjectByName(e)).filter(Boolean),e.ruedas.forEach(e=>{e.rotation.order=`YXZ`}),e.cuerpo=t.getObjectByName(`carroceria`),e.cuerpo&&(e.cy0=e.cuerpo.position.y),t}crear(e,t,n,r,i,a=h4()){this.m[e]||(e=this.tipos()[0]);let o=new v4(e,this.m[e],a);return o.x=t,o.y=n,o.z=r,o.rumbo=i,this.l.push(o),o}quitar(e){let t=this.l.indexOf(e);t>=0&&this.l.splice(t,1),e.g&&this.G.remove(e.g),e.g=null,e.muerto=!0}dibujar(e,t,n){let r={},i=new K,a=new pn,o=new gr(0,0,0,`YXZ`),s=new U,c=new U(1,1,1),l=new q,u=Math.max(X.noche.value,(this.penumbra||0)*.55);this.cola.emissiveIntensity=.08+u*.55,this.faro.emissiveIntensity=.15+u*2.2;let d=performance.now()%700<350;this.polR.color.setHex(d?0xff2020:3342336),this.polA.color.setHex(d?51:2642175),this.conos||this._conos(),this.contacto||this.G.add(this.contacto=function(e){let t=document.createElement(`canvas`);t.width=64,t.height=128;let n=t.getContext(`2d`),r=n.createImageData(64,128),i=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};for(let e=0;e<128;e++)for(let t=0;t<64;t++){let n=Math.abs((t+.5)/64*2-1),a=Math.abs((e+.5)/128*2-1),o=Math.hypot(Math.max(0,n-.55)/.45,Math.max(0,a-.72)/.28);r.data.set([0,0,0,255*(1-i(0,1,o))*(.8+.2*i(.35,.7,n))],(e*64+t)*4)}n.putImageData(r,0,0);let a=new au(1,1);a.rotateX(-Math.PI/2),a.setAttribute(`ejes`,new pc(new Float32Array(480),4));let o=new xc(a,new as({color:0,map:new Tl(t),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-12,opacity:.72}),e);return o.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 ejes; varying vec4 vEj; varying vec2 vPl;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEj=ejes; vPl=position.xz*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vEj; varying vec2 vPl;`).replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec2 p=vec2(abs(vPl.x),vPl.y), a=(p-vEj.xy)/vec2(.25,.32), b=(p-vEj.zw)/vec2(.25,.32); diffuseColor.a=max(diffuseColor.a,.95*max(exp(-dot(a,a)),exp(-dot(b,b)))); }`)},o.material.customProgramCacheKey=()=>`contacto`,o.count=0,o.frustumCulled=!1,o.renderOrder=2,o}(120));let f=0,p=0,m=u>.25,h=new U;for(let u of this.l){let d=Math.hypot(u.x-e.x,u.z-e.z,u.y-e.y),g=d<(u.g&&u.g.visible?50:42)||u===t;if(m&&u!==t&&d<130&&f<40&&u.ia!==`quieto`&&!u.abandonado){o.set(u.cab,-u.rumbo,-u.alab);let e=u.M.largo/2;this.conos.setMatrixAt(f++,i.compose(s.set(u.x+Math.sin(u.rumbo)*e,u.y+.12,u.z-Math.cos(u.rumbo)*e),a.setFromEuler(o),c))}if(d<170&&!u.aire&&p<120&&(o.set(u.cab,-u.rumbo,-u.alab),this.contacto.geometry.attributes.ejes.setXYZW(p,...u.M.ejes),this.contacto.setMatrixAt(p++,i.compose(s.set(u.x,u.y+.03,u.z),a.setFromEuler(o),h.set(u.M.ancho*1.3,1,u.M.largo*1.1)))),u!==t&&d<u.M.largo+1){let t=Math.sin(u.rumbo),n=Math.cos(u.rumbo),r=e.x-u.x,i=e.z-u.z;if(Math.abs(r*t-i*n)<u.M.largo/2+.35&&Math.abs(r*n+i*t)<u.M.ancho/2+.35&&e.y-u.y<u.M.alto+.3){u.g&&(u.g.visible=!1);continue}}if(g){u.g||(u.g=this._modelo(u),this.G.add(u.g)),u.g.visible=!0,u.g.position.set(u.x,u.y,u.z),u.g.rotation.set(u.cab,-u.rumbo,-u.alab),u.cuerpo&&(u.cuerpo.rotation.set(u.bx,0,u.bz),u.cuerpo.position.y=u.cy0+u.by),u.rod-=u.vf*n/u.M.radio;let e=u.ruedas.length>2?2:1;u.ruedas.forEach((t,n)=>{t.rotation.set(u.rod,n<e?-u.dir:0,0)});for(let e of u.luces)e.material=u.frenando?this.freno:this.cola;continue}u.g&&(u.g.visible=!1);let _=u.M.inst;if(!_||d>700)continue;let v=r[u.tipo]||0;v>=70||(o.set(u.cab,-u.rumbo,-u.alab),_.setMatrixAt(v,i.compose(s.set(u.x,u.y,u.z),a.setFromEuler(o),c)),_.setColorAt(v,l.set(u.color)),r[u.tipo]=v+1)}this.contacto.count=p,p&&(this.contacto.instanceMatrix.needsUpdate=this.contacto.geometry.attributes.ejes.needsUpdate=!0),this.conos.count=f,f&&(this.conos.instanceMatrix.needsUpdate=!0,this.conos.material.opacity=u*.5);for(let e in this.m){let t=this.m[e].inst;t&&(t.count=r[e]||0,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}}},_4=9.81,v4=class{constructor(e,t,n){Object.assign(this,{tipo:e,M:t,F:p4[e],color:/taxi|patrullero|bus|trole/.test(e)?0xffffff:n,x:0,y:0,z:0,rumbo:0,vx:0,vz:0,vy:0,giro:0,dir:0,cab:0,alab:0,bx:0,bz:0,by:0,vbx:0,vbz:0,vby:0,rod:0,vf:0,vl:0,ax:0,gas:0,freno:0,mano:!1,volante:0,frenando:!1,derrape:0,aire:!1,danio:0,golpe:0,marcha:1,rpm:.15});let r=Math.max(2,Math.round(t.largo/t.ancho)),i=t.ancho/2,a=t.largo/2-i;this.circ=Array.from({length:r},(e,t)=>-a+2*a*t/(r-1)),this.r=i,this.rad=t.largo/2}get vel(){return Math.hypot(this.vx,this.vz)}paso(e,t,n){let r=this.F,i=Math.sin(this.rumbo),a=Math.cos(this.rumbo),o=-a,s=this.M.batalla/2,c=this.M.via/2,l=this.vx*i+this.vz*o,u=this.vx*a+this.vz*i,d=Math.abs(l),f=this._h||=[0,0,0,0],p=0,m=this.y+.25;for(let e=0;e<4;e++){let n=e<2?s:-s,r=e%2?c:-c,l=t.en(this.x+i*n+a*r,this.z+o*n+i*r,m);f[e]=l.y,l.capa>p&&(p=l.capa)}this.capa=p;let h=(f[0]+f[1]+f[2]+f[3])/4,g=Math.atan2((f[0]+f[1]-f[2]-f[3])/2,s*2),_=Math.atan2((f[0]+f[2]-f[1]-f[3])/2,c*2),v=l*Math.tan(g)-u*Math.tan(_);this.vy-=_4*e;let y=this.y+this.vy*e;if(y<=h+.02||!this.aire&&y<h+.1&&this.vy<v+1){let t=v-this.vy;this.aire&&t>3&&(this.vby-=Math.min(t,9)*.35,this.golpe=Math.max(this.golpe,(t-5)*.06));let n=h-this.y;this.by-=Math.abs(n-v*e)>.03?(n-v*e)*.8:0,y=h,this.vy=v,this.aire=!1}else this.aire=!0;this.y=y;let b=this.aire?.02:.3;this.cab+=(g-this.cab)*b,this.alab+=(_-this.alab)*b;let x=(r.moto?.5:.6)/(1+(d/13)**1.35)+.035,S=this.volante*x;this.dir+=Math.max(-3.2*e,Math.min(3.2*e,S-this.dir));let C=p>=4&&p!==7&&p!==9?r.campo?.82:.64:p===2?.94:1,w=r.mu*C*(1-.24*n)*_4,T=0;this.frenando=!1;let E=!this.aire;if(E){let t=this.gas,i=Math.sin(this.cab)*_4,a=e=>(Math.min(5,Math.max(0,e))+1.7)*Math.max(0,1-d/8);t>0?l<-.6?(T+=9,this.frenando=!0):T+=t*Math.max(a(i),r.ace*Math.min(1,.55+7/(d+6))*(1-(d/r.vmax)**2.4)):t<0&&(l>.6?(T-=10.5*-t*Math.min(1,C+.1)*(1-.2*n),this.frenando=!0):T-=-t*Math.max(a(-i),r.ace*.55*Math.max(0,1-d/9))),this.freno&&(T-=Math.sign(l)*Math.min(d/e,9*this.freno),this.frenando=!0),this.mano&&(T-=Math.sign(l)*Math.min(d/e,4.6),this.frenando=!0),T-=Math.sin(this.cab)*_4,T-=Math.sign(l)*Math.min(d/e,.22+l*l*42e-5+(C<.9?1.1+d*.06:0)),Math.abs(t)<.02&&d<.8&&(this.freno||this.mano||Math.abs(this.cab)<.16)&&(T=0,l*=.8);let o=w*1.02;T=Math.max(-o,Math.min(o,T));let c=Math.max(d,2.2),f=l>=0?1:-1,p=Math.atan2(u+this.giro*s,c)-this.dir*f,m=Math.atan2(u-this.giro*s,c),h=(e,t)=>{let n=e/.085;return-t*n/Math.sqrt(1+n*n)*(1-.16*Math.min(1,Math.abs(e)/.6))},g=Math.min(.55,Math.abs(T)/(w*1.5)),_=w*(this.mano?.42:1-g*.5),v=h(p,w*(1-g*.3))/2,y=h(m,_)/2,b=Math.cos(this.dir),x=v*b+y,S=s*s*1.25,E=(v*b*s-y*s)/S,D=u+x*e,ee=this.giro+E*e,O=Math.min(1,Math.max(0,(d-2)/3.5)),k=l*Math.tan(this.dir)/(2*s);this.giro=k+(ee-k)*O,u=u*(1-O)*.6+D*O,this.giro*=1-.6*e,T-=v*Math.sin(this.dir)*f*O*.6,this.derrape=d>3||Math.abs(u)>2?Math.min(1,Math.max(0,(Math.abs(u-this.giro*s)-1.7)/5)+(this.mano&&d>5?.35:0)):0,this.al=x,l+=T*e,u+=Math.sin(this.alab)*_4*e*.25}else this.al=0,this.derrape=0;this.ax=T,this.vf=l,this.vl=u,this.rumbo+=this.giro*e,Math.sin(this.rumbo),Math.cos(this.rumbo),this.giro*e,this.vx=i*l+a*u,this.vz=-a*l+i*u,this.x+=this.vx*e,this.z+=this.vz*e;let D=(t,n,r,i,a)=>n+((r-t)*i-n*a)*e;this.vbx=D(this.bx,this.vbx,E?Math.max(-.06,Math.min(.07,T*.0062)):0,90,11),this.bx+=this.vbx*e;let ee=r.moto?Math.max(-.7,Math.min(.7,-(this.al||0)*.062)):Math.max(-.075,Math.min(.075,(this.al||0)*.0066));this.vbz=D(this.bz,this.vbz,ee,90,11),this.bz+=this.vbz*e,this.vby=D(this.by,this.vby,0,150,13),this.by=Math.max(-.12,Math.min(.12,this.by+this.vby*e));let O=[0,.13,.27,.44,.64,.84,1.05],k=d/r.vmax;if(l<-.5)this.marcha=`R`,this.rpm=Math.min(1,.2+d/9*.7);else{let t=typeof this.marcha==`number`?this.marcha:1;k>O[t]*.97&&t<6?t++:t>1&&k<O[t-1]*.78&&t--,this.marcha=t;let n=.22+.75*Math.min(1,k/O[t]);this.rpm+=(Math.max(.14,d<1?.14+Math.max(0,this.gas)*.5:n)-this.rpm)*Math.min(1,e*9)}}impulso(e,t,n,r,i,a){let o=this.F.masa,s=o*this.M.batalla*this.M.batalla*.36,c=n*t-r*e,l=-1.22*i/(1/o+c*c/s+(a?1/a:0));return this.vx+=e*l/o,this.vz+=t*l/o,this.giro+=Math.max(-3,Math.min(3,c*l/s)),this.giro=Math.max(-4,Math.min(4,this.giro)),l}velEn(e,t){return[this.vx-this.giro*t,this.vz+this.giro*e]}chocar(e,t,n){let r=Math.sin(this.rumbo),i=Math.cos(this.rumbo),a=0,o=(e,t,n,r,i)=>{this.x+=e*n,this.z+=t*n;let[o,s]=this.velEn(r,i),c=o*e+s*t;c<0&&(this.impulso(e,t,r,i,c),this.vx*=.985,this.vz*=.985,a=Math.max(a,-c))};for(let t of this.circ){let n=r*t,a=-i*t,s=e.chocaMuros(this.x+n,this.z+a,this.r,this.y+.3);s&&o(s.nx,s.nz,Math.min(s.prof,1.2),n-s.nx*this.r,a-s.nz*this.r);let c=e.en(this.x+n,this.z+a,this.y+.3);if(c.tramo){let t=c.lim-this.r-.05,r=Math.abs(c.lat)-t;if(r>0){let t=Math.sign(c.lat),i=-c.nx*t,s=-c.nz*t,l=this.x+n-i*(this.r+r+.7),u=this.z+a-s*(this.r+r+.7),d=c.y,f=e.en(l,u,d+.3);(f.y-d>.55||d-f.y>1.25)&&o(i,s,Math.min(r,.6),n-i*this.r,a-s*this.r)}}}return t.cerca(this.x,this.z,this.rad+.4,(e,s,c,l,u,d,f)=>{if(Math.abs(u-this.y)>2.5)return;let p=l-this.x,m=d-this.z,h=p*r-m*i,g=p*i+m*r,_=Math.max(-this.rad,Math.min(this.rad,h)),v=Math.max(-this.r,Math.min(this.r,g)),y=h-_,b=g-v,x=Math.hypot(y,b);if(x>=f)return;let S=this.vel;if(c.inf.rompible&&S>2.2){t.romper(e,s,c,this.vx*.9+(Math.random()-.5)*3,2.5+S*.12,this.vz*.9+(Math.random()-.5)*3),this.vx*=.95,this.vz*=.95,a=Math.max(a,Math.min(S*.25,4)),n&&n(c.k,S);return}x<.001&&(y=h>=0?1:-1,b=0,x=1);let C=-(y*r+b*i)/x,w=-(-y*i+b*r)/x;o(C,w,Math.min(.5,f-(x===1?0:x)),_*r+v*i,-_*i+v*r)}),a>1.5&&(this.golpe=Math.max(this.golpe,Math.min(1,a/14)),this.danio=Math.min(100,this.danio+Math.max(0,a-3)*1.5)),a}static entre(e,t){if(Math.hypot(e.x-t.x,e.z-t.z)>e.rad+t.rad||Math.abs(e.y-t.y)>2.2)return 0;let n=Math.sin(e.rumbo),r=Math.cos(e.rumbo),i=Math.sin(t.rumbo),a=Math.cos(t.rumbo),o=e.r+t.r,s=0,c,l,u,d,f,p;for(let m of e.circ)for(let h of t.circ){let g=e.x+n*m,_=e.z-r*m,v=g-(t.x+i*h),y=_-(t.z-a*h),b=Math.hypot(v,y),x=o-b;x>s&&(s=x,f=v/(b||1),p=y/(b||1),c=n*m-f*e.r,l=-r*m-p*e.r,u=i*h+f*t.r,d=-a*h+p*t.r)}if(!s)return 0;let m=e.F.masa,h=t.F.masa,g=m+h;e.x+=f*s*h/g,e.z+=p*s*h/g,t.x-=f*s*m/g,t.z-=p*s*m/g;let _=e.velEn(c,l),v=t.velEn(u,d),y=(_[0]-v[0])*f+(_[1]-v[1])*p;if(y>=0)return 0;let b=-1.18*y/(1/m+1/h),x=m*e.M.batalla**2*.4,S=h*t.M.batalla**2*.4;e.vx+=f*b/m,e.vz+=p*b/m,t.vx-=f*b/h,t.vz-=p*b/h,e.giro=Math.max(-4,Math.min(4,e.giro+(c*p-l*f)*b/x)),t.giro=Math.max(-4,Math.min(4,t.giro-(u*p-d*f)*b/S));let C=-y;for(let n of[e,t])n.golpe=Math.max(n.golpe,Math.min(1,C/14)),n.danio=Math.min(100,n.danio+Math.max(0,C-3)*1.4*(g-n.F.masa)/g);return C}},y4=[[`sedan`,22],[`hatchback`,17],[`suv`,16],[`taxi`,17],[`camioneta`,12],[`moto`,7],[`camion`,4],[`patrullero`,2]],b4=e=>{let t=0;for(let n of e)t+=n[1];let n=Math.random()*t;for(let t of e)if((n-=t[1])<=0)return t[0];return e[0][0]},x4={},S4={},C4=e=>Math.atan2(Math.sin(e),Math.cos(e)),w4=class{constructor(e,t,n){Object.assign(this,{flota:e,G:t,S:n}),this.autos=[],this.quietos=[],this.max=26,this.maxQ=26,this.t=0,this.densidad=.7,this.pits=0,this.usados=new Map}_nuevo(e,t,n,r,i){let a=this.G.cercanas(e,t,i).filter(e=>e.len>22&&!(e.p[1]>1e8));if(!a.length)return;let o={trunk:6,primary:6,secondary:5,tertiary:3.5,residential:1,unclassified:1,living_street:.3,busway:0};for(let s=0;s<14;s++){let s=a[Math.floor(Math.random()*a.length)];if(Math.random()*6>(o[s.c]??.6))continue;let c=s.ow||Math.random()<.5?1:-1,l=Math.floor(Math.random()*s.car),u=5+Math.random()*(s.len-10);this.G.punto(s,u,c,this.G.carril(s,l),x4);let d=Math.hypot(x4.x-e,x4.z-t);if(d<r||d>i)continue;if(d<140&&n){let e=-Math.sin(n.r),t=-Math.cos(n.r);if(((x4.x-n.x)*e+(x4.z-n.z)*t)/d>.35)continue}if(this.flota.l.some(e=>Math.hypot(e.x-x4.x,e.z-x4.z)<13))continue;let f=b4(y4);/primary|secondary|trunk/.test(s.c)&&Math.random()<.12&&(f=Math.random()<.75?`bus`:`trole`),this.flota.m[f]||(f=`sedan`),f===`trole`&&s.nombre!==`Avenida 10 de Agosto`&&!/Agosto|Maldonado|Guayaquil|Flores/.test(s.nombre)&&(f=`bus`);let p=this.flota.crear(f,x4.x,x4.y,x4.z,Math.atan2(x4.dx,-x4.dz),f===`taxi`?0xffffff:h4());return Object.assign(p,{ia:`via`,e:s,sd:c,s:u,c:l,v0:.8+Math.random()*.25,esp:0,sig:null,cur:null}),p.v=Math.min(s.v*.6,7),this.autos.push(p),p}}_estaciona(e,t){let n=this.G.cercanas(e,t,170);for(let r of n){if(r.len<34||r.w<6||/trunk|primary|busway/.test(r.c))continue;let n=Math.floor((r.len-24)/9);for(let i=0;i<n;i++){let n=r.id*64+i;if(this.usados.has(n))continue;let a=Math.abs(Math.sin(n*12.9898)*43758.5453)%1;if(a>.2*this.densidad+.04)continue;if(this.quietos.length>=this.maxQ)return;let o=13+i*9;if(this.G.anden(r,o,1,3))continue;this.G.punto(r,o,1,r.w/2-1.05,x4);let s=Math.hypot(x4.x-e,x4.z-t);if(s>165||s<45||Math.abs(x4.y-this.S.relieve(x4.x,x4.z))>.3||this.flota.l.some(e=>Math.hypot(e.x-x4.x,e.z-x4.z)<6))continue;let c=[`sedan`,`hatchback`,`suv`,`camioneta`,`sedan`,`taxi`,`moto`,`deportivo`][Math.floor(a*97777)%(a*1e4%1<.06?8:6)],l=this.flota.crear(c,x4.x,x4.y,x4.z,Math.atan2(x4.dx,-x4.dz));l.ia=`quieto`,l.k=n,l.duerme=!1,this.usados.set(n,1),this.quietos.push(l)}}}soltar(e){this.autos=this.autos.filter(t=>t!==e),this.quietos=this.quietos.filter(t=>t!==e),e.ia=null}_siguiente(e){let t=e.sd>0?e.e.b:e.e.a,n=this.G.sal[t].filter(([t,n])=>(t!==e.e.id||n!==-e.sd)&&this.G.A[t].len>3);if(!n.length)return null;this.G.punto(e.e,e.e.len,e.sd,0,x4);let r=n.map(([e,t])=>(this.G.punto(this.G.A[e],0,t,0,S4),C4(Math.atan2(S4.dx,-S4.dz)-Math.atan2(x4.dx,-x4.dz)))),i=n.map(([t,n],i)=>{let a=this.G.A[t],o=Math.abs(r[i]);return(o>2.4?.02:o<.5?5:1.4)*(/primary|secondary|trunk/.test(a.c)?2.4:a.c===`tertiary`?1.6:.7)*(e.F.masa>4&&a.w<7?.05:1)*(this.G.sal[n>0?a.b:a.a].some(([e,r])=>e!==t||r===n)?1:.02)}),a=i.reduce((e,t)=>e+t,0)*Math.random(),o=0;for(;o<i.length-1&&(a-=i[o])>0;)o++;let s=this.G.A[n[o][0]];return{a:s,d:n[o][1],c:r[o]>.5?s.car-1:r[o]<-.5?0:Math.min(e.c,s.car-1),g:r[o]}}_via(e,t,n,r){let i=e.e;e.sig||=this._siguiente(e)||0;let a=e.sig?Math.abs(e.sig.g):3,o=Math.min(i.len*.45,a>.5?7+i.w*.25:4),s=Math.sin(e.rumbo),c=-Math.cos(e.rumbo),l=i.v*e.v0*(i.c===`residential`?.85:1)*(1-.15*X.mojado.value)*(this.cuidado??1),u=1e9,d=i.len-e.s;if(e.cur)l=Math.min(l,a>.9?5.2:a>.5?6.5:l);else{a>.5&&(l=Math.min(l,Math.sqrt(20+5*Math.max(0,d-o)))),e.sig||(u=d-4,e.v<.5&&d<12&&(e.ciego=(e.ciego||0)+t,e.ciego>3&&Math.hypot(e.x-this.fx,e.z-this.fz)>45&&(e.fin=1)));for(let t of i.s){if(t[1]!==e.sd)continue;let n=(e.sd>0?t[0]:i.len-t[0])-e.s-e.M.largo/2;if(n<-1||n>45)continue;let r=e4(X.tiempo.value,t[2],t[3]);(r===0||r===1&&n>e.v*1.2)&&(u=Math.min(u,n+.5))}}let f=7+e.v*1.8,p=null;for(let t of this.flota.l){if(t===e||Math.abs(t.y-e.y)>3)continue;let r=t.x-e.x,i=t.z-e.z;if(r>45||r<-45||i>45||i<-45)continue;let a=r*s+i*c,o=-r*c+i*s,l=t.r+e.r*.8,d=Math.abs(o);if(a>0&&a<f+t.rad+e.rad&&d<l+(t===n?.25:.1)+(e.cur?.3:0)){if(t.ia===`quieto`&&d>l-.5)continue;let n=a-t.rad-e.rad;n<u&&(u=n,p=t)}}for(let t of r){let n=t.x-e.x,r=t.z-e.z;if(n*n+r*r>500||Math.abs(t.y-e.y)>3)continue;let i=n*s+r*c,a=Math.abs(-n*c+r*s);if(i>0&&i<f+e.rad&&a<e.r+.7&&t.est!==`cae`){let n=i-e.rad-1;n<u&&(u=n,p=t)}}let m=2.4*(1-(e.v/Math.max(1,l))**4),h,g;if(u<60){let t=p&&p.vx!==void 0?p.vx*s+p.vz*c:0,n=1.6+e.v*1.05+e.v*(e.v-Math.max(0,t))/6.5;m-=2.6*(Math.max(0,n)/Math.max(.4,u))**2}if(m=Math.max(-9,Math.min(2.4,m)),e.empuja>0&&(e.empuja-=t,m=Math.max(m,.9)),e.v=Math.max(0,e.v+m*t),e.frenando=m<-1,e.v<.25&&p?(e.esp+=t,e.esp>3.5&&!e.pito&&Math.random()<t*.35&&(e.pito=.5,this.alPitar&&this.alPitar(e)),e.esp>9&&p!==n&&(e.empuja=1.6,e.esp=4)):e.esp=Math.max(0,e.esp-t*2),e.pito&&=Math.max(0,e.pito-t),e.cur){let n=e.cur;n.u+=e.v*t/n.L;let r=Math.min(1,n.u),i=1-r;h=i*i*n.p[0]+2*i*r*n.p[2]+r*r*n.p[4],g=i*i*n.p[1]+2*i*r*n.p[3]+r*r*n.p[5];let a=i*(n.p[2]-n.p[0])+r*(n.p[4]-n.p[2]),o=i*(n.p[3]-n.p[1])+r*(n.p[5]-n.p[3]);e._r=Math.atan2(a,-o),e._y=n.y0+(n.y1-n.y0)*r,r>=1&&(e.e=e.sig.a,e.sd=e.sig.d,e.c=e.sig.c,e.s=n.s1,e.sig=null,e.cur=null)}else if(e.s+=e.v*t,e.sig&&e.s>=i.len-o){let t=e.sig,n=Math.min(t.a.len*.45,a>.5?7+t.a.w*.25:4),r=this.G.punto(i,e.s,e.sd,this.G.carril(i,e.c),{}),o=this.G.punto(t.a,n,t.d,this.G.carril(t.a,t.c),{}),s=r.dx*o.dz-r.dz*o.dx,c=(r.x+o.x)/2,l=(r.z+o.z)/2;if(Math.abs(s)>.25){let e=((o.x-r.x)*o.dz-(o.z-r.z)*o.dx)/s;e>0&&e<40&&(c=r.x+r.dx*e,l=r.z+r.dz*e)}e.cur={p:[r.x,r.z,c,l,o.x,o.z],L:Math.max(2,(Math.hypot(c-r.x,l-r.z)+Math.hypot(o.x-c,o.z-l)+Math.hypot(o.x-r.x,o.z-r.z))/2),u:0,y0:r.y,y1:o.y,s1:n},h=r.x,g=r.z,e._r=Math.atan2(r.dx,-r.dz),e._y=r.y}else e.s>=i.len-2&&!e.sig&&(e.fin=1),this.G.punto(i,e.s,e.sd,this.G.carril(i,e.c),x4),h=x4.x,g=x4.z,e._r=Math.atan2(x4.dx,-x4.dz),e._y=x4.y;let _=e.mezcla>0?(e.mezcla-=t,.06):1,v=e.x+(h-e.x)*_,y=e.z+(g-e.z)*_;e.x=v,e.z=y;let b=C4(e._r-e.rumbo);e.dir=Math.max(-.5,Math.min(.5,b*1.6)),e.rumbo+=b*Math.min(1,t*(3+e.v*.7)),e.vx=Math.sin(e.rumbo)*e.v,e.vz=-Math.cos(e.rumbo)*e.v,e.vf=e.v,e.giro=0;let x=e.M.batalla/2,S=Math.sin(e.rumbo),C=-Math.cos(e.rumbo),w=this.S.en(e.x+S*x,e.z+C*x,e._y+.4).y,T=this.S.en(e.x-S*x,e.z-C*x,e._y+.4).y,E=e.M.via/2,D=this.S.en(e.x-C*E,e.z+S*E,e._y+.4).y,ee=this.S.en(e.x+C*E,e.z-S*E,e._y+.4).y,O=Math.min(1,t*12);e.y+=((w+T)/2-e.y)*(Math.abs((w+T)/2-e.y)>1?1:O),e.cab+=(Math.atan2(w-T,2*x)-e.cab)*O,e.alab+=(Math.atan2(ee-D,2*E)-e.alab)*O,e.bx+=(Math.max(-.05,Math.min(.05,m*.008))-e.bx)*Math.min(1,t*5)}_persigue(e,t,n,r){e.tr=(e.tr||0)-t;let i=Math.hypot(r.x-e.x,r.z-e.z);e.tr<=0&&(e.tr=1.6+Math.random(),e.libre=i<45||i<90&&this.S.rayo(e.x,e.z,r.x,r.z,e.y+1)>.97,e.ruta=e.libre?null:this.G.ruta(e.x,e.z,r.x,r.z,e.y),e.ri=0);let a=r.x+(r.vx||0)*Math.min(1.2,i/30),o=r.z+(r.vz||0)*Math.min(1.2,i/30),s=0;if(e.ruta){let t=e.ruta.pts,n=7+e.vel*.55;for(;e.ri<t.length-2&&Math.hypot(t[e.ri]-e.x,t[e.ri+1]-e.z)<n;)e.ri+=2;if(a=t[e.ri],o=t[e.ri+1],e.ri<t.length-4){let n=Math.atan2(a-e.x,-(o-e.z)),r=Math.atan2(t[e.ri+2]-a,-(t[e.ri+3]-o));s=Math.abs(C4(r-n))}}let c=C4(Math.atan2(a-e.x,-(o-e.z))-e.rumbo),l=Math.abs(c),u=Math.max(6,(l>1?7:l>.4?15:34)*(1-Math.min(.6,s*.5)));e.atras>0?(e.atras-=t,e.gas=-1,e.volante=-Math.sign(c)):(e.volante=Math.max(-1,Math.min(1,c*2.1)),e.gas=r.quieto&&i<9?e.vf>1?-1:0:e.vf<u?1:e.vf>u+5?-1:0,e.vel<1&&e.gas>0?(e.ata=(e.ata||0)+t,e.ata>1.4&&(e.atras=1.2,e.ata=0)):e.ata=0),e.freno=r.quieto&&i<8?1:0,e.mano=!1,e.paso(t,this.S,X.mojado.value),e.chocar(this.S,n)}golpeado(e){e.ia===`via`?(e.ia=`golpe`,e.tg=3.5+Math.random()*2):e.ia===`quieto`&&(e.duerme=!1)}actualizar(e,t,n,r,i,a,o){this.fx=n.x,this.fz=n.z,this.t-=e;let s=Math.round(this.max*this.densidad);if(this.t<=0){if(this.t=.25,this.autos.length<s)for(let e=0;e<(this.autos.length<s/2?4:1);e++)this._nuevo(n.x,n.z,r,this.inicio?25:70,270);this._estaciona(n.x,n.z)}for(let e of[this.autos,this.quietos])for(let t=e.length;t--;){let r=e[t],i=Math.hypot(r.x-n.x,r.z-n.z);(i>(r.ia===`quieto`?200:r.ia===`policia`?420:310)||r.fin||r.ia===`golpe`&&i>130)&&(e.splice(t,1),r.k!==void 0&&this.usados.delete(r.k),this.flota.quitar(r))}for(let n of this.autos)if(n.ia===`via`)this._via(n,e,t,a);else if(n.ia===`policia`)this._persigue(n,e,i,o);else if(n.ia===`golpe`&&(n.gas=0,n.freno=1,n.volante=0,n.paso(e,this.S,X.mojado.value),n.chocar(this.S,i),n.tg-=e,n.tg<0&&n.vel<1&&n.danio<55&&!n.abandonado)){let e=this.G.proyecta(n.x,n.z,12,n.y);if(e&&e.a.len>12){let t=Math.atan2(e.dx,-e.dz),r=Math.abs(C4(t-n.rumbo)),i=r<1.2?1:r>1.94&&!e.a.ow?-1:0;i&&(n.ia=`via`,n.e=e.a,n.sd=i,n.s=Math.min(e.a.len-3,i>0?e.s:e.a.len-e.s),n.c=Math.min(n.c||0,e.a.car-1),n.sig=null,n.cur=null,n.v=0,n.mezcla=1.6)}}for(let t of this.quietos)t.duerme&&t.vel<.05||(t.gas=0,t.freno=1,t.volante=0,t.paso(e,this.S,0),t.chocar(this.S,i),t.vel<.03&&(t.vx=t.vz=t.giro=0,t.duerme=!0))}},T4=8,E4=14,e3={},t3=e=>Math.atan2(Math.sin(e),Math.cos(e)),n3=class{constructor(e,t,n){Object.assign(this,{escena:e,G:t,S:n}),this.l=[],this.max=46,this.t=0,this.densidad=.7}async cargar(e){let t=0;this.m=await Promise.all(Array.from({length:T4},async(n,r)=>{let i=await E2(`peatones/peaton_${r}.glb`);e&&e(++t/T4);let a=null;i&&i.scene.updateMatrixWorld(!0),i&&i.scene.traverse(e=>{e.isMesh&&(a||=e)});let o,s=!0,c=null,l=0xffffff;a?(o=a.geometry.clone().applyMatrix4(a.matrixWorld),s=!!o.attributes.color,c=a.material.map,l=a.material.color):((o=new ru(.24,1.2,4,8)).translate(0,.86,0),s=!1,l=[8930355,3364232,5601092,0xaa8833][r%4]);let u=new vu({vertexColors:s,map:c,color:l}),d=!!o.attributes.uv1;u.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 anda; ${d?`attribute vec2 uv1;`:``}
vec3 gx(vec3 p,float y,float a){ float c=cos(a),s=sin(a); p.y-=y; p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); p.y+=y; return p; }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${d?`float pt=floor(uv1.x*8.); float sw=sin(anda.x)*anda.y; float an=pt==1.?sw:pt==2.?-sw:pt==3.?-sw*.8+anda.z:pt==4.?sw*.8+anda.z:0.; objectNormal=gx(objectNormal,0.,an);`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${d?`if(pt>0.) transformed=gx(transformed,pt<2.5?.92:1.42,an); transformed.y+=abs(cos(anda.x))*anda.y*.05;`:``}`)},u.customProgramCacheKey=()=>`pea`+d;let f=new xc(o,u,E4);return f.anda=new pc(new Float32Array(42),3),o.setAttribute(`anda`,f.anda),f.count=0,f.frustumCulled=!1,f.castShadow=!0,this.escena.add(f),f}))}crear(e,t,n,r,i=Math.floor(Math.random()*T4)){let a={x:e,y:t,z:n,rumbo:r,k:i,v:0,vq:.95+Math.random()*.7,fase:Math.random()*6,est:`camina`,t:0,cab:0,vx:0,vz:0};return this.l.push(a),a}_nuevo(e,t){let n=this.G.cercanas(e.x,e.z,95).filter(e=>e.len>12&&!/trunk|busway/.test(e.c)&&e.p[1]<1e8);if(!n.length)return;let r=n[Math.floor(Math.random()*n.length)],i=Math.random()<.5?1:-1,a=Math.random()*r.len;if(this.G.punto(r,a,i,r.w/2+.9,e3),this.G.anden(r,a,i,1))return;let o=Math.hypot(e3.x-e.x,e3.z-e.z);if(o>120||o<40&&!this.inicio||Math.abs(this.S.relieve(e3.x,e3.z)-e3.y)>.4||this.S.chocaMuros(e3.x,e3.z,.3,e3.y+.3))return;if(t&&o<80){let e=-Math.sin(t.r),n=-Math.cos(t.r);if(((e3.x-t.x)*e+(e3.z-t.z)*n)/o>.4&&!this.inicio)return}let s=this.crear(e3.x,e3.y+.15,e3.z,Math.atan2(e3.dx,-e3.dz));return Object.assign(s,{e:r,sd:i,s:a,lat:.55+Math.random()*.7}),s}asustar(e,t,n){for(let r of this.l)r.est===`camina`&&Math.hypot(r.x-e,r.z-t)<n&&(r.est=`huye`,r.t=3+Math.random()*3,r.rumbo=Math.atan2(r.x-e,-(r.z-t))+(Math.random()-.5))}actualizar(e,t,n,r,i){if(this.t-=e,this.t<=0){this.t=.12;let e=this.inicio?8:1;for(let r=0;r<e;r++)this.l.length<this.max*this.densidad*(1-.55*(this.lluvia||0))&&this._nuevo(t,n)}let a=Array(T4).fill(0),o=this._M||=new K,s=new gr(0,0,0,`YXZ`),c=new pn,l=new U,u=new U(1,1,1);for(let n=this.l.length;n--;){let d=this.l[n];if(Math.hypot(d.x-t.x,d.z-t.z)>135&&!d.fijo){this.l.splice(n,1);continue}if(d.est===`camina`&&d.e){let t=d.vq*(1+.55*(this.lluvia||0));if(d.v+=(t-d.v)*Math.min(1,e*4),d.s+=d.v*e,d.s>d.e.len-1){let e=d.sd>0?d.e.b:d.e.a,t=this.G.sal[e].filter(([e])=>this.G.A[e].len>6&&!/trunk/.test(this.G.A[e].c));if(t.length>1&&Math.random()<.7){let[e,n]=t[Math.floor(Math.random()*t.length)];d.e=this.G.A[e],d.sd=n,d.s=1}else d.sd=-d.sd,d.s=1;d.mez=3}let n=this.G.anden(d.e,d.s,d.sd);n&&!n[3]&&(d.sd=-d.sd,d.s=d.e.len-d.s),this.G.punto(d.e,d.s,d.sd,n&&n[3]?n[3]+(d.lat-.9)*.5:d.e.w/2+d.lat,e3);let i=e3.x-d.x,a=e3.z-d.z,o=Math.hypot(i,a);if(o>.02){let t=Math.min(o/e,d.v*1.5);d.x+=i/o*t*e,d.z+=a/o*t*e;let r=o>.25?Math.atan2(i,-a):Math.atan2(e3.dx,-e3.dz);d.rumbo+=t3(r-d.rumbo)*Math.min(1,e*7),o>(n?1.2:6)&&(d.s-=d.v*e)}for(let e of r){if(e.vel<5)continue;let t=d.x-e.x,n=d.z-e.z,r=Math.hypot(t,n);if(r<7+e.vel*.35&&(t*e.vx+n*e.vz)/(r*e.vel)>.93&&e.ia!==`via`){d.est=`huye`,d.t=2;let r=Math.sign(-t*e.vz+n*e.vx)||1;d.rumbo=Math.atan2(-e.vz*r,-e.vx*r)}}}else if(d.est===`huye`){d.v+=(4.6-d.v)*Math.min(1,e*6),d.x+=Math.sin(d.rumbo)*d.v*e,d.z-=Math.cos(d.rumbo)*d.v*e,d.t-=e;let t=this.S.chocaMuros(d.x,d.z,.3,d.y+.3);if(t&&(d.x+=t.nx*t.prof,d.z+=t.nz*t.prof,d.rumbo+=1.2),d.t<=0){if(d.e){let e=this.G.proyecta(d.x,d.z,40,d.y);e&&(d.e=e.a,d.sd=e.lat>0?1:-1,d.s=d.sd>0?e.s:e.a.len-e.s),d.est=`camina`}else d.est=`quieto`}}else if(d.est===`cae`){d.t+=e,d.x+=d.vx*e,d.z+=d.vz*e;let t=this.S.chocaMuros(d.x,d.z,.35,d.y+.3);t&&(d.x+=t.nx*t.prof,d.z+=t.nz*t.prof,d.vx*=.3,d.vz*=.3),d.vx*=1-2.6*e,d.vz*=1-2.6*e,d.cab+=(1.5-d.cab)*Math.min(1,e*9),d.v=0,d.t>9&&(d.cab*=1-e*3,d.t>10.5&&(d.cab=0,d.est=`huye`,d.t=4))}else d.est!==`jugador`&&(d.v*=1-5*e);if(d.y+=(this.S.en(d.x,d.z,d.y+.4).y-d.y)*Math.min(1,e*14),d.fase+=d.v*e*4.1,d.est!==`cae`)for(let e of r){let t=d.x-e.x,n=d.z-e.z;if(t*t+n*n>60||Math.abs(d.y-e.y)>1.6)continue;let r=Math.sin(e.rumbo),a=Math.cos(e.rumbo),o=t*r-n*a,s=t*a+n*r;if(Math.abs(o)<e.M.largo/2+.2&&Math.abs(s)<e.r+.2){if(e.vel>2.5)d.est=`cae`,d.t=0,d.vx=e.vx*.8,d.vz=e.vz*.8,d.rumbo=e.rumbo+Math.PI,i(d,e);else{let e=Math.sign(s)||1;d.x+=a*e*.05,d.z+=r*e*.05}}}let f=a[d.k];if(f>=E4||d.oculto)continue;let p=this.m[d.k];s.set(d.cab,-d.rumbo,0),p.setMatrixAt(f,o.compose(l.set(d.x,d.y+(d.salto||0)+Math.sin(Math.min(1.5,d.cab))*.16,d.z),c.setFromEuler(s),u)),p.anda.array.set([d.fase,Math.min(.95,d.v*.3),d.v>3.6?-.5:0],f*3),a[d.k]++}this.m.forEach((e,t)=>{e.count=a[t],e.instanceMatrix.needsUpdate=!0,e.anda.needsUpdate=!0})}},r3=e=>Math.atan2(Math.sin(e),Math.cos(e));function i3(e,t,n,r,i){let a=2/r,o=a*i,s=1/(1+o+.48*o*o+.235*o*o*o),c=e-t,l=(n.v+a*c)*i;return n.v=(n.v-a*l)*s,t+(c+l)*s}function a3(e,t,n,{roto:r=1,sens:i=1}={}){let a=Math.abs(e.vf),o=t.y>0?t.y*r:t.y,s=e.pedal||0;if(t.analogico)e.pedal=o;else if(o*s<0)e.pedal=0;else{let t=Math.abs(o)<Math.abs(s)?9:o<0?7:4.5;e.pedal=s+Math.max(-t*n,Math.min(t*n,o-s))}e.gas=e.pedal,e.freno=0,e.mano=!!t.mano,t.y>=0?e.retiene=0:e.vf>1?e.retiene=.35:e.retiene>0&&(e.retiene-=n,e.gas=0,e.freno=1);let c=e.sv||={v:0},l=Math.abs(t.x)<Math.abs(e.volante)||t.x*e.volante<0,u=t.analogico?.05:(l?.1:.13+Math.min(.11,a*.0028))/i;e.volante=Math.max(-1,Math.min(1,i3(e.volante,t.x,c,u,n)))}var o3=[`x`,`y`,`z`,`rumbo`,`cab`,`alab`,`bx`,`bz`,`by`,`dir`];function s3(e){let t=e.ant||={};for(let n of o3)t[n]=e[n]}var c3=class{constructor(e){this.k=new Set,this.pul=new Set,this.mx=0,this.my=0,this.activa=!1,this.mando=null,this.bp=[],addEventListener(`keydown`,e=>{!this.activa||e.ctrlKey||e.metaKey||(/^(Arrow|Space|Tab)/.test(e.code)&&e.preventDefault(),e.repeat||this.pul.add(e.code),this.k.add(e.code))}),addEventListener(`keyup`,e=>this.k.delete(e.code)),addEventListener(`blur`,()=>this.k.clear()),e.addEventListener(`mousedown`,()=>{if(this.activa){this.arr=!0;let t=e.requestPointerLock&&e.requestPointerLock();t&&t.catch&&t.catch(()=>{})}}),addEventListener(`mouseup`,()=>{this.arr=!1}),addEventListener(`mousemove`,t=>{this.activa&&(this.arr||document.pointerLockElement===e)&&(this.mx+=t.movementX,this.my+=t.movementY)})}soltar(){this.k.clear(),this.pul.clear(),document.pointerLockElement&&document.exitPointerLock()}leer(){let e=this.k,t=(...t)=>t.some(t=>e.has(t)),n={x:+!!t(`KeyD`,`ArrowRight`)-!!t(`KeyA`,`ArrowLeft`),y:+!!t(`KeyW`,`ArrowUp`)-!!t(`KeyS`,`ArrowDown`),mano:t(`Space`),correr:t(`ShiftLeft`,`ShiftRight`),bocina:t(`KeyH`),cx:this.mx*.0024,cy:this.my*.002,analogico:!1};this.mx=this.my=0;let r=navigator.getGamepads&&[...navigator.getGamepads()].find(e=>e&&e.connected);if(r&&this.activa){let e=e=>Math.abs(e)<.14?0:(e-Math.sign(e)*.14)/.86,t=e=>r.buttons[e]?r.buttons[e].value:0,i=t(7)-t(6),a=e(r.axes[0]||0),o=-e(r.axes[1]||0);Math.abs(a)>.01&&(n.x=a,n.analogico=!0),Math.abs(i)>.03&&(n.y=i),n.py=o,n.cx+=e(r.axes[2]||0)*.045,n.cy+=e(r.axes[3]||0)*.03,n.mano=n.mano||t(0)>.5||t(5)>.5,n.correr=n.correr||t(10)>.5,n.bocina=n.bocina||t(2)>.5;let s={3:`KeyF`,15:`KeyR`,8:`KeyC`,9:`Escape`,12:`KeyL`,13:`KeyM`,14:`KeyT`};for(let e in s){let n=t(e)>.5;n&&!this.bp[e]&&this.pul.add(s[e]),this.bp[e]=n}}return n.pul=new Set(this.pul),this.pul.clear(),n}},l3=class{constructor(e,t){this.c=e,this.S=t,this.modo=0,this.g=0,this.i=.16,this.r=0,this.des=0,this.d=6,this.t=0,this.fov=62,this.v=new U,this.sens=1,this.vr={v:0},this.vy={v:0},this.ac=0}siguiente(){return this.modo=(this.modo+1)%4,[`Persecución`,`Persecución lejana`,`Capó`,`Cenital`][this.modo]}_alto(e,t,n){return!t||this.ya===void 0||Math.abs(this.ya-e.y)>1.5?(this.ya=e.y,this.vy.v=0):this.ya=i3(this.ya,e.y,this.vy,.1,n),this.ya}actualizar(e,t,n){let r=!!t.M,i=this.c;Math.abs(n.cx)+Math.abs(n.cy)>1e-4?(this.t=1.6,this.des-=n.cx*this.sens,this.i=Math.max(-.25,Math.min(1.1,this.i+n.cy*this.sens))):this.t-=e;let a=r?t.vel:0,o=r&&t.vf<-2;if(r){this.t<0&&(this.des*=Math.exp(-e*3),this.i+=(.16-this.i)*Math.min(1,e*2));let n=a>4&&!o?Math.atan2(t.vx,-t.vz):t.rumbo;this.r=((e,t,n,r,i)=>i3(e,e+r3(t-e),n,r,i))(this.r,((e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n)(t.rumbo,n,.45)+(o?Math.PI:t.giro*.07),this.vr,o?.42:.24,e),this.ac+=(Math.max(-9,Math.min(6,t.ax||0))-this.ac)*Math.min(1,e*3.5)}else this.r-=0;let s=r?this.r-this.des:(this.r-=this.des,this.des=0,this.r),c=Math.sin(s),l=-Math.cos(s);this.dirPie=this.r;let u=62+Math.min(16,a*.3);if(r&&this.modo===2){let e=Math.sin(t.rumbo),n=-Math.cos(t.rumbo),r=t.M.largo*.16;i.position.set(t.x+e*r,t.y+t.M.alto*.86+t.by+Math.sin(t.cab)*r,t.z+n*r),i.rotation.order=`YXZ`,i.rotation.set(t.cab+t.bx*.5-(this.i-.16)*.6,-(t.rumbo-this.des),-t.alab*.7+t.bz*.5),u=70+a*.2}else if(this.modo===3){let e=46+a*.9;i.position.set(t.x,t.y+e,t.z+.01),i.up.set(0,0,-1),i.lookAt(t.x,t.y,t.z),i.up.set(0,1,0),u=50}else{let n=r?t.M.largo:0,o=r?2.6+n*.82+(this.modo?4.5:(this.extra||0)*1.7)+a*.035+this.ac*.05:3.3,s=r?.75+t.M.alto*.5:1.52,u=this._alto(t,r,e)+s+(r?0:t.salto||0),d=Math.cos(this.i),f=Math.sin(this.i+(this.modo?.05:0)),p=t.x+(r?0:-l*.38),m=t.z+(r?0:c*.38),h=this.S.en(t.x,t.z,t.y+.5).tipo===`t`&&this.S.r.tramo,g=this.S.rayo(p,m,p-c*o*d,m-l*o*d,u+f*o*.5),_=Math.max(.7,o*g-.25);this.d+=(_-this.d)*(_<this.d?g<1?1:1-Math.exp(-e*7):1-Math.exp(-e*3));let v=p-c*this.d*d,y=m-l*this.d*d,b=u+this.d*f,x=this.S.en(v,y,t.y+2.5).y+.35;b=Math.max(b,x),h&&(b=Math.min(b,t.y+4.2)),i.position.set(v,b,y),this.v.set(p+c*(r?2+a*.06:2),u+(r?.25:.1),m+l*(r?2+a*.06:2)),i.lookAt(this.v)}this.temblor>0&&(this.temblor-=e,i.position.x+=(Math.random()-.5)*this.temblor*.35,i.position.y+=(Math.random()-.5)*this.temblor*.35),this.fov+=(u-this.fov)*Math.min(1,e*4),Math.abs(i.fov-this.fov)>.05&&(i.fov=this.fov,i.updateProjectionMatrix())}},u3=[.18,.15,.11,.08,.06,.03,0,.11,.38,.6,.8,.94,1,.99,.92,.83,.72,.6,.45,.36,.3,.27,.24,.21],d3=[.07,.06,.05,.04,.02,.01,-.01,-.04,-.07,-.09,-.07,-.04,-.02,.02,.05,.08,.1,.1,.12,.12,.1,.1,.09,.08],f3=[{mm:82.5,dias:13,tmin:9.8,tmax:21.2,racha:.46,nubes:[.7,.83],fresco:1.8,niebla:.25,horas:[.02,.019,.021,.019,.019,.019,.017,.015,.016,.014,.015,.024,.041,.074,.097,.113,.118,.1,.072,.053,.039,.029,.026,.022],viento:[2.9,3,3.1,3.3,3.5,3.7,3.8,4,3.3,2.7,3.9,5.9,7.4,8.3,8.6,8.5,7.9,6.8,5.3,3.8,2.7,2.4,2.4,2.6]},{mm:111,dias:14,tmin:10.1,tmax:21,racha:.45,nubes:[.78,.87],fresco:1.3,niebla:.25,horas:[.015,.015,.019,.017,.017,.019,.015,.012,.011,.01,.011,.018,.047,.074,.108,.121,.122,.107,.079,.064,.036,.028,.02,.015],viento:[2.7,2.8,2.9,3.1,3.4,3.4,3.6,3.6,2.9,2.5,4.1,6.4,7.6,8.5,8.6,8.2,7.7,6.4,5.3,3.5,2.5,2.4,2.4,2.5]},{mm:146.6,dias:19,tmin:10.1,tmax:20.8,racha:.49,nubes:[.8,.88],fresco:1.3,niebla:.18,horas:[.017,.017,.018,.016,.014,.013,.01,.01,.008,.009,.012,.026,.058,.1,.109,.111,.112,.105,.081,.056,.035,.026,.021,.018],viento:[3,3.1,3.2,3.4,3.6,3.8,4,3.9,3,2.6,4.1,6.2,7.4,8,8.2,7.9,7.3,6.1,4.8,3.1,2.4,2.5,2.7,2.8]},{mm:171.2,dias:20,tmin:10.2,tmax:20.9,racha:.48,nubes:[.78,.86],fresco:1.7,niebla:.14,horas:[.014,.014,.016,.014,.014,.014,.011,.009,.009,.01,.011,.026,.069,.115,.131,.126,.105,.089,.071,.048,.032,.021,.017,.015],viento:[3.2,3.3,3.4,3.7,3.9,4.3,4.5,4.5,3.1,2.5,3.7,6,7.1,7.7,7.9,7.5,6.9,5.7,4.2,2.8,2.5,2.7,2.9,3.1]},{mm:105.5,dias:17,tmin:10.1,tmax:21,racha:.54,nubes:[.71,.83],fresco:1.8,niebla:.11,horas:[.012,.013,.014,.013,.013,.012,.009,.007,.008,.009,.014,.031,.066,.107,.124,.121,.116,.097,.08,.05,.03,.025,.017,.013],viento:[3.4,3.6,3.7,4,4.2,4.5,4.8,4.9,3.4,2.5,3.4,5.1,6.4,7.1,7.6,7.4,6.8,5.6,4,2.9,2.6,2.8,3,3.2]},{mm:39.5,dias:10,tmin:9.8,tmax:21.1,racha:.53,nubes:[.65,.78],fresco:1.8,niebla:.04,horas:[.014,.012,.01,.01,.009,.008,.01,.01,.005,.005,.009,.018,.051,.103,.126,.127,.142,.115,.088,.051,.029,.021,.014,.011],viento:[4,4.2,4.4,4.6,4.9,5.2,5.4,5.4,4.3,3.2,3.3,4.5,5.5,6.2,6.8,6.8,6.7,5.8,4,3.1,3,3.2,3.6,3.8]},{mm:21.5,dias:7,tmin:9.4,tmax:21.5,racha:.49,nubes:[.62,.75],fresco:2.2,niebla:.02,horas:[.009,.008,.01,.009,.006,.004,.005,.005,.006,.007,.008,.019,.059,.112,.151,.138,.122,.109,.082,.049,.029,.02,.019,.014],viento:[4.2,4.4,4.6,4.8,5,5.3,5.6,5.6,4.9,3.7,3.7,4.7,5.5,6.2,7,7.4,7.2,6.8,5.1,3.7,3.4,3.4,3.6,3.9]},{mm:27.7,dias:7,tmin:9.6,tmax:22.2,racha:.5,nubes:[.62,.75],fresco:2.5,niebla:.01,horas:[.015,.017,.009,.006,.004,.003,.002,.001,.002,.004,.004,.015,.049,.093,.115,.113,.13,.124,.114,.066,.041,.031,.023,.019],viento:[4.1,4.4,4.6,4.8,5.1,5.5,5.8,5.9,4.9,3.6,3.8,5.2,6.3,7.3,8.1,8.5,8.3,7.5,5.8,4,3.3,3.1,3.3,3.7]},{mm:68.9,dias:12,tmin:9.4,tmax:22.3,racha:.48,nubes:[.6,.75],fresco:3,niebla:.01,horas:[.018,.014,.005,.005,.005,.004,.004,.004,.007,.005,.005,.024,.077,.136,.113,.123,.117,.099,.081,.04,.031,.03,.029,.025],viento:[3.8,4.1,4.4,4.7,5.1,5.4,5.7,6.2,4.3,3.1,4,6.1,7.3,8.3,8.9,8.8,8.6,7.4,5.5,4,3.3,3.1,3.1,3.5]},{mm:114.9,dias:18,tmin:9.5,tmax:21.8,racha:.45,nubes:[.74,.82],fresco:2.2,niebla:.15,horas:[.018,.015,.013,.011,.009,.008,.007,.007,.008,.006,.014,.037,.084,.113,.128,.117,.11,.092,.06,.039,.031,.027,.025,.02],viento:[3.2,3.3,3.4,3.7,4,4.4,4.7,4.9,2.8,3,4.9,7.2,8.3,8.8,8.8,8.3,7.8,6.5,4.5,3.2,2.7,2.5,2.6,2.9]},{mm:108.5,dias:16,tmin:9.6,tmax:21.3,racha:.43,nubes:[.78,.85],fresco:1,niebla:.29,horas:[.019,.018,.017,.015,.014,.013,.01,.008,.008,.006,.01,.026,.06,.086,.111,.127,.131,.1,.071,.043,.034,.03,.024,.021],viento:[2.8,2.8,3,3.2,3.5,3.9,4.2,4.4,2.5,3.1,5.2,7.5,8.7,9.1,8.7,8.1,7.6,6.4,4.4,3.3,2.7,2.4,2.4,2.7]},{mm:100.4,dias:15,tmin:9.7,tmax:21.3,racha:.45,nubes:[.71,.82],fresco:1.7,niebla:.28,horas:[.022,.022,.025,.023,.021,.02,.017,.013,.011,.01,.012,.026,.053,.074,.102,.116,.108,.093,.066,.049,.038,.03,.026,.022],viento:[2.9,3,3.1,3.2,3.5,3.8,4.1,4.4,2.9,2.8,4.4,6.5,7.9,8.5,8.8,8.3,7.7,6.6,4.9,3.5,2.8,2.5,2.6,2.7]}],p3=864e5,m3=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),h3=(e,t,n)=>{let r=m3((n-e)/(t-e));return r*r*(3-2*r)},g3=[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],_3=[`Domingo`,`Lunes`,`Martes`,`Miércoles`,`Jueves`,`Viernes`,`Sábado`],v3={despejado:{mm:0,nubes:.28,niebla:0},nublado:{mm:0,nubes:.86,niebla:0},llovizna:{mm:.9,nubes:.86,niebla:.06},lluvia:{mm:6,nubes:.95,niebla:0},tormenta:{mm:17,nubes:1,niebla:0,tormenta:1,racha:26},niebla:{mm:0,nubes:.75,niebla:1}},y3=.48**(1/30),b3=(e,t)=>{t=(t%24+24)%24;let n=Math.floor(t),r=t-n;return e[n]+(e[(n+1)%24]-e[n])*r},x3=e=>e<=0||e>=1?0:e<.25?h3(0,.25,e):(1-(e-.25)/.75)**1.3,S3=class e{constructor({fecha:e=new Date,azar:t=Math.random}={}){this.az=t,this.modo=`dinamico`,this.epoca=`real`,this.n=Math.floor(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/p3),this.reinicia()}reinicia(){this.z=this._normal();let e=null;for(let t=-6;t<0;t++)e=this._plan(this.n+t,e);this.ayer=e,this.hoy=this._plan(this.n,e),this.manana=this._plan(this.n+1,this.hoy)}_normal(){return Math.sqrt(-2*Math.log(1-this.az()))*Math.cos(2*Math.PI*this.az())}_exp(e){return-Math.log(1-this.az())*e}_mes(e){return this.epoca===`real`?new Date(e*p3).getUTCMonth():this.epoca}_norma(e){let t=this._mes(e),n=f3[t];if(this.epoca!==`real`)return{...n,m:t,p:n.dias/30.4};let r=(new Date(e*p3).getUTCDate()-15.5)/30.4,i=f3[(t+(r<0?11:1))%12],a=Math.abs(r),o=(e,t)=>e+(t-e)*a;return{m:t,p:o(n.dias,i.dias)/30.4,mm:o(n.mm,i.mm),dias:o(n.dias,i.dias),tmin:o(n.tmin,i.tmin),tmax:o(n.tmax,i.tmax),racha:o(n.racha,i.racha),nubes:[o(n.nubes[0],i.nubes[0]),o(n.nubes[1],i.nubes[1])],fresco:o(n.fresco,i.fresco),niebla:o(n.niebla,i.niebla),horas:n.horas,viento:n.viento}}_hora(e){let t=this.az()*e.reduce((e,t)=>e+t,0);for(let n=0;n<24;n++)if((t-=e[n])<=0)return n+this.az();return 15}_plan(e,t){let n=this._norma(e);this.z=this.z*y3+this._normal()*Math.sqrt(1-y3*y3);let r=Math.log(n.p/(1-n.p))+this.z*.45,i=1/(1+Math.exp(-r)),a=Math.max(0,n.racha),o=this.az()<(t?t.llueve?i+a*(1-i):i*(1-a):i),s={n:e,llueve:o,mm:0,ev:[],niebla:0,z:this.z,racha:t&&t.llueve===o?t.racha+1:1},c=(e,t)=>{let n=m3(.6+this._exp(1.1)+e/9,.6,6),r=e/(n*.451),i=t-n*.35,a=r>9&&t>11&&t<21;s.mm+=e,s.ev.push({h0:i,h1:i+n,pico:r,t:a,g:a&&r>14&&this.az()<.35})};if(o){let e=n.mm/n.dias,t=1+this._exp(Math.max(.5,e-1))*Math.exp(.25*this.z-.03),r=t>8&&this.az()<.4;c(r?t*.65:t,this._hora(n.horas)),r&&c(t*.35,this._hora(n.horas))}else this.az()<n.p*.35&&c(.2+this.az()*.6,this._hora(n.horas));s.nubes=m3(n.nubes[+!!o]+this._normal()*.1,.1,1),this.az()<n.niebla*(t&&t.llueve?1.3:.7)&&(s.niebla=.45+this.az()*.55);let l=this._normal();return s.tmin=+(n.tmin+l*.9+(o?.4:-.3)).toFixed(1),s.tmax=+(n.tmax+l*1.1+n.fresco*(o?n.p-1:n.p)).toFixed(1),s.aire=.7+this.az()*.65,s.mes=n.m,s}siguienteDia(){this.n++,this.ayer=this.hoy,this.hoy=this.manana,this.manana=this._plan(this.n+1,this.hoy)}ponEpoca(e){e!==this.epoca&&(this.epoca=e,this.reinicia())}lluviaEn(e,t){let n=0;for(let[r,i]of[[this.ayer,24],[this.hoy,0],[this.manana,-24]])for(let a of r.ev){let r=(e+i-a.h0)/(a.h1-a.h0),o=a.pico*x3(r);n+=o,t&&o>.3&&a.t&&(t.tormenta=Math.max(t.tormenta,h3(3,9,o))),t&&a.g&&r>.2&&r<.42&&(t.granizo=Math.max(t.granizo,h3(.2,.25,r)*h3(.42,.37,r)))}return n}en(e){let t=this.hoy,n={mm:0,nubes:0,niebla:0,viento:0,temp:0,tormenta:0,granizo:0},r=this.modo!==`dinamico`&&v3[this.modo];if(n.viento=b3(f3[t.mes].viento,e)*t.aire,r)n.mm=r.mm,n.nubes=r.nubes,n.niebla=r.niebla,n.tormenta=r.tormenta||0,n.viento+=r.racha||0;else{n.mm=this.lluviaEn(e,n);let r=Math.max(n.mm,this.lluviaEn(e+.6)*.8,this.lluviaEn(e-.5)*.5),i=e/24,a=h3(.25,0,i)*.5,o=h3(.75,1,i)*.5;n.nubes=m3(t.nubes*(1-a-o)+this.ayer.nubes*a+this.manana.nubes*o+b3(d3,e)-(t.llueve?.22:.3)),n.nubes+=(1-n.nubes)*h3(0,2.2,r),n.niebla=Math.max(t.niebla*h3(3.8,5.6,e)*h3(9,7,e),.12*h3(0,6,n.mm)),n.viento+=22*n.tormenta}let i=b3(u3,e),a=e<6?this.ayer.tmax:t.tmax,o=e>13?this.manana.tmin:t.tmin;return n.temp=o+(a-o)*i-Math.min(3.5,n.mm*.5)*(.4+.6*i)-n.granizo,n}static nombre(e,t){return e.granizo>.3?`Granizo`:e.tormenta>.35&&e.mm>2?`Tormenta`:e.mm>1.8?`Lluvia`:e.mm>.15?`Llovizna`:e.niebla>.3?`Niebla`:e.nubes>.74?`Nublado`:e.nubes>.42?`Nubes y claros`:t?`Despejado`:`Soleado`}rotulo(t,n,r){let i=e.nombre(n,r);if(this.modo!==`dinamico`||n.mm>.15)return i;let a=this.lluviaEn(t+.75);return a>.4?a>9?`Se acerca tormenta`:`Se acerca lluvia`:i}fecha(e=this.n){let t=new Date(e*p3);return this.epoca===`real`?`${_3[t.getUTCDay()]} ${t.getUTCDate()} de ${g3[t.getUTCMonth()]}`:`${_3[t.getUTCDay()]} de ${g3[this.epoca]}`}parte(e=this.hoy){let t=e.ev.reduce((e,t)=>!e||t.pico>e.pico?t:e,null),n=t&&(t.h0+t.h1)/2,r=t?n<6?`de madrugada`:n<12?`por la mañana`:n<18.5?`por la tarde`:`por la noche`:``,i=e.llueve?`${t.g?`Tormenta con granizo`:t.t?`Tormenta`:`Lluvia`} ${r}`:t?`Seco, con algo de garúa ${r}`:e.niebla?`Niebla al amanecer y día seco`:`Sin lluvia`,a=e.racha>2?`${e.racha} días seguidos ${e.llueve?`con lluvia`:`sin lluvia`}`:e.z>1?`Temporada más lluviosa de lo normal`:e.z<-1?`Temporada más seca de lo normal`:``;return`${this.fecha(e.n)}: de ${Math.round(e.tmin)} a ${Math.round(e.tmax)} °C. ${i}.${a?` ${a}.`:``}`}guardado(){let{n:e,z:t,ayer:n,hoy:r,manana:i,epoca:a}=this;return{n:e,z:t,ayer:n,hoy:r,manana:i,epoca:a}}lee(e){return!e||!Number.isFinite(e.n)||!Number.isFinite(e.z)||![e.ayer,e.hoy,e.manana].every(e=>e&&Number.isFinite(e.n)&&Number.isFinite(e.tmin)&&Number.isFinite(e.tmax)&&Number.isFinite(e.nubes)&&f3[e.mes]&&Array.isArray(e.ev)&&e.ev.every(e=>e&&Number.isFinite(e.pico)&&e.h1>e.h0))?!1:(Object.assign(this,{n:e.n,z:e.z,ayer:e.ayer,hoy:e.hoy,manana:e.manana,epoca:e.epoca===`real`||f3[e.epoca]?e.epoca:`real`}),!0)}},C3=e=>e<=.05?0:1-Math.exp(-e/4),w3=class{constructor(e){this.J=e;let t=e.grafo,n=Object.fromEntries(e.mapa.hitos.map(e=>[e.k,e]));this.H=n;let r=(e,n)=>{let r=t.proyecta(e,n,400);return r?{x:r.x,z:r.z}:{x:e,z:n}};this.via=r;let i=e=>r(n[e].x,n[e].z);({...r(-1290,1880)}),{...r(-1560,1985)},[`independencia`,`compania`,`san_francisco`,`santo_domingo`,`basilica`].map(e=>({n:n[e].n,...i(e)})),{...r(-560,1330)},{...i(`virgen`)},{...r(1040,-1500)},[[960,-2150],[1090,-2790],[1660,-2700],[1700,-2150],[1560,-1520],[1300,-1290],[1040,-1500]].map(([e,t],n)=>({n:`Control ${n+1} de 7`,...r(e,t)})),{...r(-2030,700)},{...r(-1420,2230)},{...i(`circasiana`)},{...i(`cruz_papa`)},{...i(`estadio`)},this.lista=[],this.talleres=[[-900,1250],[560,250],[830,-2350],[-1900,2600],[2050,-1700]].map(([e,t])=>({...r(e,t),tipo:`taller`})),this.act=null,this.nivel=0,this.calor=0,this.visto=0,this.arresto=0,this.enfria=0;let a=new iu(1,1,1,28,1,!0);a.translate(0,.5,0);let o=e=>new Cs(a,new mu({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{c:{value:new q(e)}},vertexShader:`varying float h; void main(){ h=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 c; varying float h; void main(){ gl_FragColor=vec4(c,pow(1.-h,1.6)*.75); }`}));this.mallas=[...this.lista,...this.talleres].map(t=>{let n=o(t.tipo===`taller`?3785354:t.tipo===`taxi`?0xffc62e:0xff9a3c);return n.scale.set(3.4,3,3.4),e.escena.add(n),[n,t]}),this.meta=o(0xffd23c),this.meta.visible=!1,e.escena.add(this.meta)}delito(e,t){if(this.J.sinPolicia)return;let n=this.nivel;this.calor=Math.min(5.5,Math.max(this.calor,Math.floor(this.calor))+e),this.nivel=Math.min(5,Math.floor(this.calor)),this.enfria=0,this.nivel>n&&this.J.ui.mensaje(t||`La policía te busca`,{tipo:`alerta`,ms:3500})}_tiempo(e,t,n,r){let i=0,a=this.J.foco().y;return n.forEach((n,r)=>{let o=this.J.grafo.ruta(e,t,n.x,n.z,r?null:a);i+=o?o.len:Math.hypot(n.x-e,n.z-t)*1.5,e=n.x,t=n.z}),Math.round((i/r+12+n.length*5)/5)*5}limpia(){this.nivel=0,this.calor=0,this.enfria=0,this.arresto=0;for(let e of this.J.trafico.autos)e.ia===`policia`&&(e.ia=`golpe`,e.tg=.5)}empezar(e){let t=this.J;if(e.tipo===`taller`){let e=t.auto;if(!e||e.danio<3&&!this.nivel)return;if(t.dinero<0){t.ui.mensaje(`El taller cobra $60 y no te alcanza`,{tipo:`alerta`,ms:3e3});return}t.dinero-=0,e.danio=0,t.vida=100,this.nivel&&this.nivel<=2&&this.limpia(),t.ui.mensaje(`Auto reparado`,{tipo:`exito`,ms:3e3}),t.son.ui(`compra`)}else this.nivel>0?t.ui.mensaje(`Primero despista a la policía`,{tipo:`alerta`,ms:2500}):(this.act={m:e,i:0,t:e.t,d0:t.auto?t.auto.danio:0,viajes:0},t.ui.titular(e.titulo,e.desc),t.son.ui(`mision`),e.tipo===`taxi`?this._pasajero(!0):e.pasos&&e.t!==null?this.act.t=this._tiempo(t.foco().x,t.foco().z,e.pasos,e.ritmo||11):e.fuga&&(this.calor=e.fuga,this.nivel=e.fuga,this.act.vis=1),this._ruta())}_pasajero(e){let t=this.act,n=this.J,r=n.foco();if(e){for(let e=0;e<40;e++){let e=Math.random()*6.28,i=180+Math.random()*260,a=n.grafo.proyecta(r.x+Math.cos(e)*i,r.z+Math.sin(e)*i,60);if(a&&!/trunk|primary/.test(a.a.c)&&a.a.len>25){t.obj={n:`Recoge al pasajero`,x:a.x,z:a.z};break}}t.obj=t.obj||{n:`Recoge al pasajero`,...this.via(r.x+250,r.z)};let e=n.grafo.proyecta(t.obj.x,t.obj.z,30),i=e?e.a.w/2+1:4,a=t.obj.x-(e?e.dz:0)*i,o=t.obj.z+(e?e.dx:1)*i;t.pea=n.gente.crear(a,n.suelo.relieve(a,o)+.2,o,0),t.pea.est=`quieto`,t.pea.fijo=!0,t.lleva=!1,t.t=Math.max(0,t.t||0)+this._tiempo(r.x,r.z,[t.obj],8.5)}else{let e=n.mapa.hitos.filter(e=>{let t=Math.hypot(e.x-r.x,e.z-r.z);return t>450&&t<2600}),i=e[Math.floor(Math.random()*e.length)]||n.mapa.hitos[0];t.obj={n:`Lleva al pasajero a ${i.n}`,...this.via(i.x,i.z)},t.t=Math.max(0,t.t)+this._tiempo(r.x,r.z,[t.obj],8.5),t.lleva=!0}}objetivo(){let e=this.act;return e?e.obj?e.obj:e.m.pasos?e.m.pasos[e.i]:null:null}_ruta(){this.tr=0}fin(e,t){let n=this.J,r=this.act;if(r){if(this.act=null,r.pea&&(r.pea.fijo=!1,r.pea.est=`huye`,r.pea.t=2,r.pea.oculto=!1),this.meta.visible=!1,n.ui.ruta(null),n.trazo=null,e){let e=r.pagado??r.m.pago;r.pagado===void 0&&(n.dinero+=e),n.ui.titular(`MISIÓN CUMPLIDA`,`${r.m.titulo}: +$${e}`),n.son.ui(`exito`),n.guardar()}else n.ui.titular(`MISIÓN FALLIDA`,t),n.son.ui(`fallo`);this.pausaMarca=4}}estado(){let e=this.act;if(!e)return null;let t=this.objetivo();return{titulo:e.m.titulo,objetivo:t?t.n:e.m.fuga?`Pierde a la policía`:``,x:t?t.x:null,z:t?t.z:null,tiempo:e.t??null}}marcas(){let e=this.act?[]:this.lista.map(e=>({x:e.x,z:e.z,tipo:e.tipo}));for(let t of this.talleres)e.push(t);for(let t of this.J.trafico.autos)t.ia===`policia`&&e.push({x:t.x,z:t.z,tipo:`policia`});return e}actualizar(e){let t=this.J,n=t.foco(),r=t.auto?t.auto.vel:0;this.pausaMarca=Math.max(0,(this.pausaMarca||0)-e);let i=1+Math.sin(performance.now()/260)*.04;for(let[e,a]of this.mallas){let o=Math.hypot(a.x-n.x,a.z-n.z);e.visible=o<350&&(a.tipo===`taller`||!this.act),e.visible&&(e.position.set(a.x,t.suelo.en(a.x,a.z,t.suelo.relieve(a.x,a.z)+3).y+.05,a.z),e.scale.set(3.4*i,3,3.4*i),o<4&&r<2.5&&!this.pausaMarca&&Math.abs(n.y-e.position.y)<4&&(a.tipo!==`taller`&&!t.auto?(t.ui.ayuda(`Vuelve en un vehículo para empezar`),this.ay=1):(this.pausaMarca=5,this.empezar(a))))}let a=this.act;if(a){if(a.t!==null&&a.t!==void 0&&!a.m.fuga&&(a.t-=e,a.t<=0))return a.m.tipo===`taxi`&&a.pagado?this.fin(!0):this.fin(!1,`Se acabó el tiempo`);if(a.m.cuida&&t.auto&&t.auto.danio-a.d0>a.m.cuida)return this.fin(!1,`El paquete llegó destrozado`);if(a.m.fuga&&!this.nivel)return this.fin(!0);let i=this.objetivo();if(i){let o=Math.hypot(i.x-n.x,i.z-n.z);this.meta.visible=o<600;let s=t.suelo.en(i.x,i.z,t.suelo.relieve(i.x,i.z)+3).y;this.meta.position.set(i.x,s,i.z),this.meta.scale.set(5,o>70?45:7,5);let c=a.m.id===`carolina`?11:7.5;if(this.tr=(this.tr||0)-e,this.tr<=0){this.tr=3;let e=t.grafo.ruta(n.x,n.z,i.x,i.z,n.y);t.trazo=e,t.ui.ruta(e&&e.pts)}if(o<c&&t.auto&&(a.m.id===`carolina`||r<(a.m.tipo===`taxi`?1.5:9))){if(t.son.ui(`punto`),a.m.tipo===`taxi`){if(!a.lleva)a.pea.oculto=!0,t.son.puerta(),this._pasajero(!1),t.ui.mensaje(a.obj.n,{tipo:`info`,ms:4500});else{let e=a.m.pago+Math.round(Math.max(0,a.t)*.6);if(t.dinero+=e,a.pagado=(a.pagado||0)+e,t.ui.mensaje(`Carrera pagada: +$${e}`,{tipo:`dinero`,ms:3500}),t.son.puerta(),a.pea.oculto=!1,a.pea.fijo=!1,a.pea.x=n.x+Math.cos(t.auto.rumbo)*2,a.pea.z=n.z+Math.sin(t.auto.rumbo)*2,a.pea.est=`huye`,a.pea.t=1.5,a.pea=null,++a.viajes>=3)return this.fin(!0);a.t=Math.min(Math.max(a.t,0),40),this._pasajero(!0)}}else{if(a.i++,a.i>=a.m.pasos.length)return this.fin(!0);t.ui.mensaje(a.m.pasos[a.i].n,{tipo:`exito`,ms:2500})}this.tr=0}}else this.meta.visible=!1}this._policia(e,n,r)}_policia(e,t,n){let r=this.J,i=r.trafico,a=i.autos.filter(e=>e.ia===`policia`);if(!this.nivel){r.son.sirena(!1,0);return}let o=Math.min(4,this.nivel),s=!1,c=1e9;for(let e of a){let n=Math.hypot(e.x-t.x,e.z-t.z);c=Math.min(c,n),n<85&&Math.abs(e.y-t.y)<8&&r.suelo.rayo(e.x,e.z,t.x,t.z,t.y+1.2)>.95&&(s=!0)}if(this.tp=(this.tp||0)-e,a.length<o&&this.tp<=0){this.tp=2.5;let e=r.camInfo();for(let e of i.autos)if(e.ia===`via`&&e.tipo===`patrullero`){e.ia=`policia`;break}if(i.autos.filter(e=>e.ia===`policia`).length<o)for(let n=0;n<6;n++){let n=i._nuevo(t.x,t.z,e,90,210);if(!n)continue;let a=[n.x,n.y,n.z,n.rumbo];i.autos.splice(i.autos.indexOf(n),1),r.flota.quitar(n);let o=r.flota.crear(`patrullero`,...a);o.ia=`policia`,i.autos.push(o);break}}r.son.sirena(c<260,c),s?this.enfria=0:(this.enfria+=e,this.enfria>9+this.nivel*5&&(this.nivel--,this.calor=this.nivel,this.enfria=0,this.nivel||(this.limpia(),r.ui.mensaje(`Perdiste a la policía`,{tipo:`exito`,ms:3e3})))),c<8&&n<1.8?(this.arresto+=e,this.arresto>3.4&&(this.arresto=0,this.act&&this.fin(!1,`Te arrestaron`),r.arrestado())):this.arresto=Math.max(0,this.arresto-e*2)}},T3=512,E3=1,e6=24,t6={suelo:`#0c2a66`,parque:`#1d6a55`,agua:`#2b93c4`,mayor:`#ffffff`,media:`#cfdcf6`,menor:`#94b0e4`,barrio:`#5c80c8`,servicio:`#2f5299`,borde:`#081d4a`},n6={service:{orden:0,color:t6.servicio,min:.7,desde:.25},steps:{orden:1,color:t6.menor,min:.8,desde:.5,guion:!0},pedestrian:{orden:2,color:t6.barrio,min:.8,desde:.25},residential:{orden:3,color:t6.barrio,min:.6,desde:0},tertiary:{orden:4,color:t6.menor,min:1,desde:0},secondary:{orden:5,color:t6.media,min:1.5,desde:0},primary:{orden:6,color:t6.mayor,min:2.1,desde:0}},r6={living_street:`residential`,unclassified:`residential`,trunk:`primary`,primary_link:`secondary`,trunk_link:`secondary`,secondary_link:`tertiary`,tertiary_link:`tertiary`},i6=e=>n6[e]?e:r6[e]||`service`;function a6(e){let t=new Float32Array(e.length*4);return e.forEach(({p:e},n)=>{let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let t=0;t<e.length;t+=2)e[t]<r&&(r=e[t]),e[t]>a&&(a=e[t]),e[t+1]<i&&(i=e[t+1]),e[t+1]>o&&(o=e[t+1]);t.set([r,i,a,o],n*4)}),t}function o6(e,t){e.moveTo(t[0],t[1]);for(let n=2;n<t.length;n+=2)e.lineTo(t[n],t[n+1])}var s6=class{constructor(e){this.vias=e.vias||[],this.parques=e.parques||[],this.cajasVias=a6(this.vias),this.cajasParques=a6(this.parques),this.vivas=new Map,this.cola=[],this.reloj=0,this.creadas=0,this.msCreando=0,this._procesar=this._procesar.bind(this),this._esperando=!1}densidad(e){return Math.min(2,Math.max(1/16,2**Math.ceil(Math.log2(e*.72))))}pintar(e,t,n,r,i,a,o=0){let s=510/a,c=E3/a,l=Math.floor(r/s),u=Math.floor(i/s),d=o?performance.now():0,f=0;this.reloj++;for(let r=Math.floor(n/s);r<=u;r++)for(let n=Math.floor(t/s);n<=l;n++){let t=(Math.log2(a)+8)*1e6+(n+500)*1e3+(r+500),i=this.vivas.get(t);if(!i){if(o&&performance.now()-d<o)i=this._crear(t,a,n,r,s);else{f++,o||this._pedir(t,a,n,r,s);continue}}i.uso=this.reloj,e.drawImage(i.lienzo,n*s-c,r*s-c,s+2*c,s+2*c)}return f}_pedir(e,t,n,r,i){this.cola.some(t=>t[0]===e)||(this.cola.push([e,t,n,r,i]),this._programar())}_programar(){!this._esperando&&this.cola.length&&(this._esperando=!0,window.requestIdleCallback?requestIdleCallback(this._procesar,{timeout:120}):setTimeout(this._procesar,16))}_procesar(){this._esperando=!1;let e=this.cola.shift();e&&!this.vivas.has(e[0])&&this._crear(...e),this._programar()}_crear(e,t,n,r,i){let a=performance.now(),o;if(this.vivas.size>=e6){let e=null,t;for(let[n,r]of this.vivas)(!e||r.uso<e.uso)&&(e=r,t=n);this.vivas.delete(t),o=e.lienzo}else o=document.createElement(`canvas`),o.width=o.height=T3;this._rasterizar(o.getContext(`2d`,{alpha:!1}),t,n*i,r*i,i);let s={lienzo:o,uso:this.reloj};return this.vivas.set(e,s),this.creadas++,this.msCreando+=performance.now()-a,s}_rasterizar(e,t,n,r,i){let a=(e,t)=>e[t*4]<n+i+24&&e[t*4+2]>n-24&&e[t*4+1]<r+i+24&&e[t*4+3]>r-24;e.setTransform(1,0,0,1,0,0),e.fillStyle=t6.suelo,e.fillRect(0,0,T3,T3),e.setTransform(t,0,0,t,E3-n*t,E3-r*t),e.lineJoin=`round`;for(let t of[`verde`,`agua`]){e.beginPath();for(let n=0;n<this.parques.length;n++)this.parques[n].k===t&&a(this.cajasParques,n)&&(o6(e,this.parques[n].p),e.closePath());e.fillStyle=t===`agua`?t6.agua:t6.parque,e.fill()}let o=new Map;for(let e=0;e<this.vias.length;e++){if(!a(this.cajasVias,e))continue;let n=this.vias[e],r=n6[i6(n.c)];if(t<r.desde)continue;let i=r.orden*1e4+Math.round(n.a*10)*2+ +!!n.tun,s=o.get(i);s||o.set(i,s={k:i,clase:r,ancho:Math.max(n.a,r.min/t),tun:n.tun,vias:[]}),s.vias.push(n)}let s=[...o.values()].sort((e,t)=>e.k-t.k),c=(t,n,r)=>{e.beginPath();for(let n of t.vias)o6(e,n.p);e.strokeStyle=n,e.lineWidth=r,e.lineCap=t.tun||t.clase.guion?`butt`:`round`,e.setLineDash(t.tun?[10,7]:t.clase.guion?[2.4,1.6]:[]),e.stroke()};if(t>=.25)for(let e of s)e.clase.orden>3&&!e.tun&&c(e,t6.borde,e.ancho+2.4/t);for(let e of s)c(e,e.clase.color,e.ancho);e.setLineDash([])}},c6={cobalto:`#123c8c`,noche:`#081d4a`,loza:`#f7f8f3`,taxi:`#ffc61a`,rojo:`#d3202c`,verde:`#1f7a4d`};function l6(e,t,n,r){e.beginPath();for(let i=0;i<16;i++){let a=i*Math.PI/8,o=i%2?r*.72:r;e.lineTo(t+Math.sin(a)*o,n-Math.cos(a)*o)}e.closePath()}function u6(e,t,n,r){e.fillStyle=c6.noche,e.fillRect(1,1,22,22),e.fillStyle=t,e.fillRect(2.5,2.5,19,19),e.fillStyle=e.strokeStyle=n,e.lineWidth=2.2,r(e)}var d6={policia:e=>u6(e,c6.rojo,c6.loza,()=>{l6(e,12,12,7),e.fill()}),policia2:e=>u6(e,c6.cobalto,c6.loza,()=>{l6(e,12,12,7),e.fill()}),mision:e=>u6(e,c6.taxi,c6.noche,()=>{e.fillRect(10.4,5.5,3.2,8),e.fillRect(10.4,15.4,3.2,3.2)}),taxi:e=>u6(e,c6.taxi,c6.noche,()=>{for(let t=0;t<4;t++)for(let n=0;n<2;n++)(t+n)%2&&e.fillRect(4+t*4,8+n*4,4,4)}),taller:e=>u6(e,c6.verde,c6.loza,()=>{e.beginPath(),e.moveTo(7,17),e.lineTo(14,10),e.stroke(),e.beginPath(),e.arc(15.5,8.5,3.2,-.2,4.9),e.stroke()}),hito:e=>{e.fillStyle=c6.noche,l6(e,12,12,9.5),e.fill(),e.fillStyle=c6.loza,l6(e,12,12,7.4),e.fill(),e.fillStyle=c6.cobalto,e.beginPath(),e.arc(12,12,2.6,0,7),e.fill()},destino:e=>{e.fillStyle=c6.noche,e.fillRect(5,1,4.6,22),e.beginPath(),e.moveTo(7,.5),e.lineTo(23,7.5),e.lineTo(7,15),e.fill(),e.fillStyle=c6.loza,e.fillRect(6.3,2,2,20),e.fillStyle=c6.taxi,e.beginPath(),e.moveTo(8.3,2.8),e.lineTo(20,7.6),e.lineTo(8.3,12.6),e.fill()}},f6=new Map;function p6(e,t){let n=e+t,r=f6.get(n);if(!r){r=document.createElement(`canvas`),r.width=r.height=t;let i=r.getContext(`2d`);i.scale(t/24,t/24),(d6[e]||d6.mision)(i),f6.set(n,r)}return r}function m6(e,t){e.beginPath(),e.moveTo(0,-t),e.lineTo(t*.72,t*.8),e.lineTo(0,t*.38),e.lineTo(-t*.72,t*.8),e.closePath(),e.fillStyle=c6.taxi,e.strokeStyle=c6.noche,e.lineWidth=t*.3,e.lineJoin=`round`,e.stroke(),e.fill()}function h6(e,t,n,r){e.lineJoin=e.lineCap=`round`,e.strokeStyle=c6.noche,e.lineWidth=(r+3)/n,e.stroke(t),e.strokeStyle=c6.taxi,e.lineWidth=r/n,e.stroke(t)}var g6=[{n:`Cotacachi`,g:14,alto:.42,ancho:20,filo:1.25},{n:`Cayambe`,g:65,alto:.68,ancho:36,filo:1.15,nieve:.26,truncado:.05},{n:`Antisana`,g:128,alto:.58,ancho:26,filo:1,nieve:.2,dientes:.1},{n:`Cotopaxi`,g:173,alto:.8,ancho:31,filo:1.5,nieve:.3,truncado:.06},{n:`Atacazo`,g:220,alto:.5,ancho:34,filo:1.05},{n:`Guagua Pichincha`,g:284,alto:.86,ancho:46,filo:.95,dientes:.08},{n:`Rucu Pichincha`,g:308,alto:.98,ancho:40,filo:1,dientes:.1}],_6=Math.PI/180,v6=e=>.5+.22*Math.sin(e*_6*23)+.16*Math.sin(e*_6*41+1.3)+.12*Math.sin(e*_6*97+.4);function y6(e,t=1){let n=.1+.09*t*v6(e);for(let r of g6){let i=Math.abs((e-r.g+540)%360-180);if(i>=r.ancho)continue;let a=1-Math.max(i/r.ancho,r.truncado||0);a=a**r.filo*r.alto,r.dientes&&(a-=r.dientes*t*v6(e*2)*Math.min(1,i/2)),n=Math.max(n,a+.05*t*v6(e*2)*(1-a))}return n}var b6=.3,x6=class{constructor({caja:e,lienzo:t,anillo:n,norte:r},i,a){Object.assign(this,{caja:e,lienzo:t,anillo:n,norte:r,teselas:i,hitos:a}),this.ctx=t.getContext(`2d`,{alpha:!1}),this.metros=230,this.px=0}medir(){let e=this.caja.clientWidth;if(!e)return;let t=Math.min(window.devicePixelRatio||1,1.5),n=this.lienzo.clientWidth;this.px=Math.round(n*t),this.escala=t,this.lienzo.width=this.lienzo.height=this.px,function(e,t,n){e.width=e.height=t;let r=e.getContext(`2d`),i=t/2,a=i-n-t*.012,o=(e,t)=>[i+Math.sin(e*_6)*t,i-Math.cos(e*_6)*t],s=n+a*.1,c=e=>y6(e,.3);r.beginPath();for(let e=0;e<360;e+=.75)r.lineTo(...o(e,s+c(e)*(a*.9)));r.closePath(),r.arc(i,i,n-1,0,7),r.fillStyle=`#123c8c`,r.fill(`evenodd`),r.strokeStyle=`#f7f8f3`,r.lineJoin=`round`,r.lineWidth=Math.max(1.2,t*.007),r.beginPath();for(let e=0;e<360;e+=.75)r.lineTo(...o(e,s+c(e)*(a*.9)));r.closePath(),r.stroke(),r.fillStyle=`#f7f8f3`;for(let e of g6){if(!e.nieve)continue;let t=e.alto-e.nieve;r.beginPath();for(let n=e.g-e.ancho;n<=e.g+e.ancho;n+=.5)c(n)>t&&r.lineTo(...o(n,s+c(n)*a*.9));for(let n=e.g+e.ancho;n>=e.g-e.ancho;n-=.5)c(n)>t&&r.lineTo(...o(n,s+t*a*.9));r.fill()}r.beginPath(),r.arc(i,i,n,0,7),r.lineWidth=Math.max(1.5,t*.009),r.stroke()}(this.anillo,Math.round(e*t),this.px/2),this.radioNorte=n/2,this.icono=Math.round(17*t*Math.max(1,n/170))}dibujar(e,t,n,r,i){if(!this.px)return;let{ctx:a,px:o}=this,s=o/2,c=e.modo===`pie`?140:190+Math.min(e.velocidad,130)*1.3;this.metros+=(c-this.metros)*Math.min(1,n*1.5);let l=s/this.metros,u=Math.cos(e.rumbo),d=-Math.sin(e.rumbo),f=s,p=s*1.3,{x:m,z:h}=e;a.setTransform(1,0,0,1,0,0),a.fillStyle=t6.suelo,a.fillRect(0,0,o,o),a.setTransform(l*u,l*d,-l*d,l*u,f-(m*u-h*d)*l,p-(m*d+h*u)*l);let g=this.teselas.densidad(l),_=m+Math.sin(e.rumbo)*this.metros*b6,v=h-Math.cos(e.rumbo)*this.metros*b6,y=this.metros*1.12;this.teselas.pintar(a,_-y,v-y,_+y,v+y,g),i&&h6(a,i,l,5*this.escala),a.setTransform(1,0,0,1,0,0);let b=(e,t,n,r)=>{let i=t-m,o=n-h,c=(i*u-o*d)*l,g=(i*d+o*u)*l,_=s*b6,v=s-this.icono*.62;if(c*c+(g+_)*(g+_)>v*v){if(!r)return;let e=c*c+g*g,t=g*_,n=_*_-v*v,i=(-t+Math.sqrt(t*t-e*n))/e;c*=i,g*=i}let y=this.icono;a.drawImage(p6(e,y),Math.round(f+c-y/2),Math.round(p+g-y/2))};for(let e=0;e<this.hitos.length;e++)b(`hito`,this.hitos[e].x,this.hitos[e].z,!1);if(e.marcas){let n=(t*3|0)%2;for(let t=0;t<e.marcas.length;t++){let r=e.marcas[t];b(r.tipo===`policia`&&n?`policia2`:r.tipo,r.x,r.z,r.tipo===`mision`)}}e.mision&&Number.isFinite(e.mision.x)&&b(`mision`,e.mision.x,e.mision.z,!0),r&&b(`destino`,r.x,r.z,!0),a.setTransform(1,0,0,1,f,p),m6(a,9.5*this.escala),this.anillo.style.transform=`rotate(${(-e.rumbo).toFixed(4)}rad)`,this.norte.style.transform=`translate(${(Math.sin(-e.rumbo)*this.radioNorte).toFixed(1)}px,${(-Math.cos(e.rumbo)*this.radioNorte).toFixed(1)}px)`}},S6=`Radio apagada`,C6=[{nombre:`Radio Chagra 98.1`,frecuencia:98.1,genero:`Pasillos y sanjuanitos`,frases:[`Buenos días, vecinos. Si hoy no ve el Pichincha, abríguese.`,`Para el que baja del páramo con el poncho todavía mojado.`,`Suena la quena. Baje el vidrio y salude al de al lado.`,`Un canelazo, una guitarra y ninguna prisa.`]},{nombre:`La Choclo 101.5`,frecuencia:101.5,genero:`Cumbia de patio y bus`,frases:[`Cumbia para el trancón: si no avanza, al menos baile.`,`¡Siga, siga, que atrás hay puesto!`,`Saludos a la mesa del fondo, que ya pidió otra ronda de empanadas.`,`Agárrese del pasamanos, que viene la curva y viene el coro.`]},{nombre:`Páramo 94.9`,frecuencia:94.9,genero:`Rock de altura`,frases:[`A dos mil ochocientos metros las guitarras respiran distinto.`,`Sin permiso y sin afinador: esto es Páramo.`,`Granizó en el ensayo. Grabamos igual.`,`Suba el volumen antes de entrar al túnel.`]},{nombre:`Neblina 107.3`,frecuencia:107.3,genero:`Electrónica nocturna`,frases:[`Luces bajas, neblina en la Occidental. Maneje suave.`,`Desde una terraza que no aparece en ningún mapa.`,`Son las tres de la mañana en algún sintetizador.`,`Ciudad larga, noche larga.`]}],w6=[[0,96],[22,90],[40,92],[66,78],[88,81],[112,64],[130,66],[152,46],[170,49],[190,30],[204,34],[222,14],[232,19],[244,8],[256,20],[270,17],[284,33],[300,38]],T6=e=>w6.map(([t,n],r)=>`${r?`L`:`M`}${t} ${n+e}`).join(``),E6=T6(2)+(e=>[...w6].reverse().map(([t,n])=>`L${t} ${n+e}`).join(``))(13)+`Z`,eb=e=>`<svg class="${e}" viewBox="0 0 300 190" preserveAspectRatio="none" aria-hidden="true">
  <path d="${E6}"/><path class="iu-corte" d="${E6}" clip-path="url(#iu-zona-roja)"/></svg>`,tb=`
<div class="iu-hud" hidden>
  <svg width="0" height="0" class="iu-defs" aria-hidden="true"><clipPath id="iu-zona-roja"><rect x="246" y="0" width="54" height="190"/></clipPath></svg>
  <section class="iu-mision iu-esmalte" hidden aria-label="Misión">
    <h2 data-r="misTitulo"></h2><p data-r="misObjetivo"></p>
    <p class="iu-mision-datos"><span data-r="misDistancia"></span><strong data-r="misTiempo" hidden></strong></p>
  </section>
  <div class="iu-derecha">
    <div class="iu-hora-dinero"><span class="iu-tiempo" data-r="tiempo"></span><span class="iu-hora" data-r="hora"></span><span class="iu-dinero" data-r="dinero"></span></div>
    <div class="iu-busqueda" data-r="busqueda" role="img" hidden>${`<svg viewBox="0 0 24 24"><polygon points="${Array.from({length:16},(e,t)=>{let n=t*Math.PI/8,r=t%2?7.4:10.5;return`${(12+Math.sin(n)*r).toFixed(1)},${(12-Math.cos(n)*r).toFixed(1)}`}).join(` `)}"/></svg>`.repeat(5)}</div>
    <div class="iu-mensajes" data-r="mensajes" role="status"></div>
  </div>
  <div class="iu-emisora iu-esmalte" data-r="emisora" role="status" hidden>
    <p class="iu-emisora-nombre" data-r="emNombre"></p><p data-r="emFrase"></p>
    <div class="iu-dial" aria-hidden="true"><i data-r="emAguja"></i></div>
  </div>
  <div class="iu-minimapa" data-r="caja" aria-hidden="true">
    <canvas class="iu-mini-mapa" data-r="lienzo"></canvas><canvas class="iu-mini-anillo" data-r="anillo"></canvas>
    <b class="iu-norte"><span data-r="norte">N</span></b>
  </div>
  <div class="iu-calle iu-loza" data-r="placa"><p data-r="calle"></p><p class="iu-barrio" data-r="barrio"></p></div>
  <p class="iu-ayuda iu-loza" data-r="ayuda" role="status" hidden></p>
  <div class="iu-tablero">
    <div class="iu-monte" data-r="monte">
      <svg viewBox="0 0 300 190" preserveAspectRatio="none" aria-hidden="true"><path class="iu-monte-cuerpo" d="${T6(0)}L300 190L0 190Z"/></svg>
      ${eb(`iu-rpm`)}
      <div class="iu-rpm-luz" data-r="rpmFuera"><div data-r="rpmDentro">${eb(`iu-rpm iu-rpm-viva`)}</div></div>
      <span class="iu-marcha" data-r="marcha"></span>
      <span class="iu-velocidad" data-r="velocidad"></span><span class="iu-kmh">km/h</span>
    </div>
    <div class="iu-estado">
      <span>Vida</span><i class="iu-barra"><i data-r="vida"></i></i>
      <span class="iu-solo-auto" data-r="vehiculo"></span><i class="iu-barra iu-solo-auto"><i data-r="danio"></i></i>
    </div>
  </div>
  <div class="iu-titular" data-r="titular" role="status" hidden><p data-r="titTexto"></p><p data-r="titSub"></p></div>
</div>`,nb={info:`i`,exito:`✓`,alerta:`!`,dinero:`$`},rb=e=>(e<10?`0`:``)+e,ib=class{constructor(e,t,n){this.raiz=e;let r=this.r={};e.querySelectorAll(`[data-r]`).forEach(e=>{r[e.dataset.r]=e}),this.panelMision=e.querySelector(`.iu-mision`),this.mini=new x6(r,t,n.hitos||[]),this.v={},this.t=0,this.lento=0,this.plazos={}}ver(e){this.raiz.hidden!==!e&&(this.raiz.hidden=!e,e&&this.mini.medir())}_cambia(e,t){return this.v[e]!==t&&(this.v[e]=t,!0)}_texto(e,t){this._cambia(e,t)&&(this.r[e].textContent=t)}_escala(e,t){let n=Math.round(Math.max(0,Math.min(1,t))*200)/200;this._cambia(e,n)&&(this.r[e].style.transform=`scaleX(${n})`)}actualizar(e,t,n,r){this.t+=t,this.mini.dibujar(e,this.t,t,n,r);let{r:i}=this;if(this._cambia(`modo`,e.modo)&&this.raiz.classList.toggle(`iu-a-pie`,e.modo===`pie`),e.modo===`auto`){this._texto(`velocidad`,Math.round(Math.abs(e.velocidad))),this._texto(`marcha`,e.marcha);let t=Math.round(Math.max(0,Math.min(1,e.rpm))*250)/250;this._cambia(`rpm`,t)&&(i.rpmFuera.style.transform=`translateX(${(t-1)*100}%)`,i.rpmDentro.style.transform=`translateX(${(1-t)*100}%)`)}if(this.lento-=t,this.lento>0)return;this.lento=.12,this._escala(`vida`,e.vida/100),this._escala(`danio`,1-e.danio/100),this._cambia(`vidaBaja`,e.vida<30)&&i.vida.classList.toggle(`iu-bajo`,e.vida<30),this._cambia(`danioAlto`,e.danio>70)&&i.danio.classList.toggle(`iu-bajo`,e.danio>70),this._texto(`vehiculo`,e.vehiculo||`Auto`);let a=Math.floor((e.hora%24+24)%24*60);if(this._cambia(`minutos`,a)&&this._texto(`hora`,`${rb(Math.floor(a/60))}:${rb(a%60)}`),this._texto(`tiempo`,e.tiempo?`${e.tiempo}, ${Math.round(e.temp)} °C`:``),this._cambia(`monto`,e.dinero)&&this._texto(`dinero`,e.dinero==null?``:`${e.dinero<0?`−`:``}$${(e=>String(Math.abs(Math.round(e))).replace(/\B(?=(\d{3})+$)/g,`.`))(e.dinero)}`),this._cambia(`nivel`,e.busqueda|0)){let e=this.v.nivel;i.busqueda.hidden=!e,i.busqueda.setAttribute(`aria-label`,`Nivel de búsqueda ${e} de 5`),[...i.busqueda.children].forEach((t,n)=>t.classList.toggle(`iu-activa`,n<e))}this._mision(e),this._calle(e)}_mision(e){let t=e.mision;if(this._cambia(`hayMision`,!!t)&&(this.panelMision.hidden=!t),!t)return;this._texto(`misTitulo`,t.titulo||``),this._texto(`misObjetivo`,t.objetivo||``),this._texto(`misDistancia`,Number.isFinite(t.x)?`A ${(e=>e<1e3?`${Math.round(e/10)*10} m`:`${(e/1e3).toFixed(1).replace(`.`,`,`)} km`)(Math.hypot(t.x-e.x,t.z-e.z))}`:``);let n=t.tiempo!==null&&t.tiempo!==void 0;if(this._cambia(`hayTiempo`,n)&&(this.r.misTiempo.hidden=!n),!n)return;let r=Math.max(0,Math.ceil(t.tiempo));this._texto(`misTiempo`,`${Math.floor(r/60)}:${rb(r%60)}`),this._cambia(`apuro`,r<=10)&&this.panelMision.classList.toggle(`iu-apuro`,r<=10)}_calle(e){let t=e.calle||``,n=e.barrio||``,r=this._cambia(`nomCalle`,t),i=this._cambia(`nomBarrio`,n);(r||i)&&(t||n)&&(this.r.calle.textContent=t||n,this.r.barrio.textContent=t?n:``,this._mostrarUnRato(`placa`,5e3))}_mostrarUnRato(e,t,n){let r=this.r[e];clearTimeout(this.plazos[e]),r.hidden=!1,requestAnimationFrame(()=>r.classList.add(`iu-visible`)),this.plazos[e]=setTimeout(()=>{r.classList.remove(`iu-visible`),n&&(this.plazos[e]=setTimeout(n,350))},t)}mensaje(e,{tipo:t=`info`,ms:n=4e3}={}){let r=this.r.mensajes,i=document.createElement(`p`);i.className=`iu-mensaje iu-${nb[t]?t:`info`}`;let a=document.createElement(`b`);for(a.textContent=nb[t]||`i`,a.setAttribute(`aria-hidden`,`true`),i.append(a,document.createTextNode(e)),r.append(i);r.children.length>4;)r.firstChild.remove();setTimeout(()=>{i.classList.add(`iu-sale`),setTimeout(()=>i.remove(),250)},n)}titular(e,t=``){this.r.titTexto.textContent=e,this.r.titSub.textContent=t,this._mostrarUnRato(`titular`,4200,()=>{this.r.titular.hidden=!0})}ayuda(e){if(!this._cambia(`txtAyuda`,e||null))return;let t=this.r.ayuda;if(t.hidden=!e,t.textContent=``,!e)return;let n=/^(.*?\b(?:Pulsa|Mantén|Presiona|Usa)\s+)([A-ZÑ]|Espacio|Esc|Mayús|Intro|Tab)(?![\p{L}])(.*)$/u.exec(e);if(!n){t.textContent=e;return}let r=document.createElement(`kbd`);r.textContent=n[2],t.append(n[1],r,n[3])}emisora(e){let t=C6.find(t=>t.nombre===e),{r:n}=this;n.emNombre.textContent=t?t.nombre:S6,n.emFrase.textContent=t?t.frases[Math.floor(Math.random()*t.frases.length)]:``,n.emisora.classList.toggle(`iu-muda`,!t),t&&(n.emAguja.style.left=`${(t.frecuencia-88)/20*100}%`),this._mostrarUnRato(`emisora`,t?5200:1800,()=>{n.emisora.hidden=!0})}},ab=[[`Conducir o caminar`,[`W`,`A`,`S`,`D`],`Palanca izquierda; RT acelera, LT frena`],[`Freno de mano o saltar`,[`Espacio`],`A`],[`Correr`,[`Mayús`],`Pulsar palanca izquierda`],[`Subir o bajar del vehículo`,[`F`],`Y`],[`Bocina`,[`H`],`X`],[`Cambiar de emisora`,[`R`],`Cruceta derecha`],[`Cambiar de cámara`,[`C`],`Vista (Back)`],[`Luces`,[`L`],`Cruceta arriba`],[`Abrir el mapa`,[`M`],`Cruceta abajo`],[`Guía a un barrio nuevo`,[`N`],`Menú, Barrios`],[`Reaparecer en la vía`,[`T`],`Cruceta izquierda`],[`Pausa`,[`Esc`],`Menú (Start)`]],ob=e=>`${Math.round(e*100)} %`,sb=[[`dinamica`,`Avanza sola`],[6.25,`Amanecer, 6:15`],[9,`Mañana, 9:00`],[12.5,`Mediodía, 12:30`],[16,`Tarde, 16:00`],[18.1,`Atardecer, 18:06`],[21,`Noche, 21:00`],[2,`Madrugada, 2:00`]],cb=[[`dinamico`,`Cambia solo`],[`despejado`,`Despejado`],[`nublado`,`Nublado`],[`llovizna`,`Llovizna`],[`lluvia`,`Lluvia`],[`tormenta`,`Tormenta`],[`niebla`,`Niebla`]],lb=[[`real`,`La fecha de hoy`],...[`Enero`,`Febrero`,`Marzo`,`Abril`,`Mayo`,`Junio`,`Julio`,`Agosto`,`Septiembre`,`Octubre`,`Noviembre`,`Diciembre`].map((e,t)=>[t,e])],ub=[{t:`Imagen`},{k:`calidad`,n:`Calidad gráfica`,op:[[`baja`,`Baja`],[`media`,`Media`],[`alta`,`Alta`]],nota:`Baja la calidad si el juego va a tirones.`},{k:`distancia`,n:`Distancia de dibujado`,min:400,max:1500,paso:50,ver:e=>`${e} m`,lento:!0},{k:`sombras`,n:`Sombras`,si:!0},{t:`Ciudad`},{k:`trafico`,n:`Tráfico`,min:0,max:1,paso:.05,ver:ob,lento:!0},{k:`hora`,n:`Hora del día`,lista:sb},{k:`clima`,n:`Clima`,lista:cb},{k:`epoca`,n:`Época del año`,lista:lb},{t:`Sonido`},{k:`volumen.general`,n:`Volumen general`,min:0,max:1,paso:.05,ver:ob},{k:`volumen.efectos`,n:`Efectos`,min:0,max:1,paso:.05,ver:ob},{k:`volumen.radio`,n:`Radio`,min:0,max:1,paso:.05,ver:ob},{k:`radio`,n:`Emisora`,lista:[...C6.map(e=>[e.nombre,`${e.nombre} (${e.genero.toLowerCase()})`]),[S6,S6]]},{t:`Manejo`},{k:`sensibilidad`,n:`Sensibilidad de la dirección`,min:.2,max:2,paso:.1,ver:ob},{k:`raton`,n:`Sensibilidad de la cámara`,min:.2,max:2,paso:.1,ver:ob},{k:`camara`,n:`Cámara`,op:[[`cercana`,`Cercana`],[`media`,`Media`],[`lejana`,`Lejana`],[`interior`,`Interior`]]}],db=e=>`<kbd>${e}</kbd>`,fb={mapa:`<div class="iu-mapa"><canvas tabindex="0" role="application" aria-label="Mapa de Quito. Flechas para moverte, más y menos para acercar, Intro para poner el destino en la mira."></canvas>
    <div class="iu-mapa-botones"><button type="button" data-m="mas" aria-label="Acercar">+</button><button type="button" data-m="menos" aria-label="Alejar">−</button>
      <button type="button" data-m="centrar">Volver a mi posición</button><button type="button" data-m="quitar" hidden>Quitar destino</button></div>
    <p class="iu-mapa-pie"><span class="iu-regla"></span><span data-m="texto"></span></p></div>`,barrios:`<h2>Explora la ciudad</h2><p class="iu-exp-total"></p><ul class="iu-barrios"></ul>`,controles:`<h2>Controles</h2><table class="iu-controles"><thead><tr><th scope="col">Acción</th><th scope="col">Teclado</th><th scope="col">Mando</th></tr></thead><tbody>${ab.map(([e,t,n],r)=>`<tr><th scope="row">${e}</th><td>${t.map(db).join(``)}${r?``:` o flechas`}</td><td>${n}</td></tr>`).join(``)}</tbody></table>`,opciones:`<h2>Opciones</h2><form class="iu-opciones">${ub.map(function(e){if(e.t)return`<h3>${e.t}</h3>`;let t=`iu-op-${e.k.replace(`.`,`-`)}`,n;return e.op?`<fieldset class="iu-campo"><legend>${e.n}</legend><div class="iu-segmentos">${e.op.map(([n,r])=>`<label><input type="radio" name="${t}" data-k="${e.k}" value="${n}"><span>${r}</span></label>`).join(``)}</div>${e.nota?`<small>${e.nota}</small>`:``}</fieldset>`:(n=e.si?`<input type="checkbox" role="switch" id="${t}" data-k="${e.k}">`:e.lista?`<select id="${t}" data-k="${e.k}">${e.lista.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select>`:`<input type="range" id="${t}" data-k="${e.k}" min="${e.min}" max="${e.max}" step="${e.paso}"><output for="${t}"></output>`,`<div class="iu-campo"><label for="${t}">${e.n}</label><div>${n}</div></div>`)}).join(``)}</form>`,creditos:`<h2>Créditos</h2><div class="iu-creditos">
    <p>Quito a escala real, del Panecillo a La Carolina, hecho para recorrerse manejando.</p>
    <dl><dt>Calles, edificios y barrios</dt><dd>© colaboradores de OpenStreetMap (ODbL)</dd>
    <dt>Edificios añadidos</dt><dd>Microsoft Global ML Building Footprints (ODbL)</dd>
    <dt>Relieve</dt><dd>AWS Terrain Tiles / SRTM</dd>
    <dt>Texturas</dt><dd>ambientCG (CC0)</dd>
    <dt>Motor gráfico</dt><dd>Three.js, licencia MIT</dd>
    <dt>Música y sonido</dt><dd>Se generan mientras juegas. Las emisoras, sus locutores y sus temas son inventados.</dd></dl>
    <p>Los personajes y los rótulos comerciales son ficticios.</p></div>`},pb={inicio:[[`jugar`,`Jugar`],[`barrios`,`Barrios`],[`controles`,`Controles`],[`opciones`,`Opciones`],[`creditos`,`Créditos`]],pausa:[[`reanudar`,`Reanudar`],[`mapa`,`Mapa`],[`barrios`,`Barrios`],[`reaparecer`,`Reaparecer en la vía`],[`controles`,`Controles`],[`opciones`,`Opciones`],[`creditos`,`Créditos`]]},mb=[[`destino`,`Tu destino`],[`policia`,`Patrulla`],[`taller`,`Taller`],[`hito`,`Lugar destacado`],[`recorrida`,`Calle recorrida`]],hb=e=>e in fb,gb=class{constructor(e,t,{alAccion:n,alCambiar:r,alSonar:i,mapaGrande:a,alListar:o,alBarrio:s}){Object.assign(this,{raiz:e,opciones:t,alAccion:n,alSonar:i,alListar:o}),this.modo=null,this.nav=e.querySelector(`.iu-entradas`),this.panel=e.querySelector(`.iu-panel`),this.secciones={};for(let e in fb){let t=document.createElement(`section`);t.className=`iu-seccion iu-seccion-${e}`,t.hidden=!0,t.innerHTML=fb[e],this.panel.append(t),this.secciones[e]=t}this.mapaGrande=a(this.secciones.mapa.querySelector(`.iu-mapa`)),this.leyenda=e.querySelector(`.iu-leyenda`),this.leyenda.append(...mb.map(([e,t])=>{let n=document.createElement(`li`),r=document.createElement(`canvas`);r.width=r.height=40;let i=r.getContext(`2d`);return e===`recorrida`?(i.strokeStyle=`#4fd08c`,i.lineWidth=7,i.lineCap=`round`,i.beginPath(),i.moveTo(6,20),i.lineTo(34,20),i.stroke()):i.drawImage(p6(e,40),0,0),n.append(r,t),n})),this._formulario(r),this.secciones.barrios.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-i]`);t&&(i(`aceptar`),s(+t.dataset.i,t.dataset.v===`1`))}),this.nav.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&this.elegir(t.dataset.id)}),this.nav.addEventListener(`focusin`,()=>i(`mover`)),window.addEventListener(`keydown`,e=>this._tecla(e),!0)}get abierto(){return this.modo!==null}abrir(e,t){this.modo=e,this.abiertoEn=performance.now(),this.raiz.hidden=!1,this.raiz.dataset.modo=e,this.raiz.setAttribute(`aria-label`,e===`inicio`?`Menú principal`:`Juego en pausa`),this.nav.replaceChildren(...pb[e].map(([e,t])=>{let n=document.createElement(`button`);return n.type=`button`,n.dataset.id=e,n.textContent=t,n})),this.mostrar(e===`pausa`?`mapa`:null),e===`pausa`&&this.mapaGrande.abrir(t),this.nav.firstElementChild.focus({preventScroll:!0}),this._mando()}cerrar(){this.abierto&&(this.modo=null,this.raiz.hidden=!0,clearInterval(this.sondeo),this.raiz.contains(document.activeElement)&&document.activeElement.blur())}mostrar(e){this.vista=e,this.panel.hidden=!e,this.raiz.classList.toggle(`iu-con-panel`,!!e);for(let t in this.secciones)this.secciones[t].hidden=t!==e;for(let t of this.nav.children)hb(t.dataset.id)&&t.setAttribute(`aria-expanded`,t.dataset.id===e);this.leyenda.hidden=e!==`mapa`,e===`mapa`&&this.mapaGrande.medir(),e===`barrios`&&this._barrios(),this.panel.scrollTop=0}_barrios(){let e=this.alListar();if(!e)return;let t=this.secciones.barrios,n=(e,t=0)=>e.toFixed(t).replace(`.`,`,`);t.querySelector(`.iu-exp-total`).textContent=`Has recorrido ${n(e.km,1)} de ${n(e.kmTotal)} km de calles (${e.pct} %) y conoces ${e.conocidos} de ${e.barrios.length} barrios.`,t.querySelector(`.iu-barrios`).replaceChildren(...e.barrios.map(e=>{let t=document.createElement(`li`);t.innerHTML=`<div><strong></strong><span></span></div><i class="iu-exp-barra"><i></i></i>`,t.querySelector(`strong`).textContent=e.n,t.querySelector(`span`).textContent=`${e.aqui?`Estás aquí`:`a ${e.d<1e3?`${Math.round(e.d/50)*50} m`:`${n(e.d/1e3,1)} km`}`}, ${e.pct} % de ${n(e.km,1)} km`,t.querySelector(`.iu-exp-barra i`).style.width=`${e.pct}%`;for(let[n,r]of[[`0`,`Guiarme`],[`1`,`Viajar`]]){let i=document.createElement(`button`);i.type=`button`,i.dataset.i=e.i,i.dataset.v=n,i.textContent=r,i.setAttribute(`aria-label`,`${r}: ${e.n}`),t.append(i)}return t}))}elegir(e){if(this.alSonar(`aceptar`),!hb(e))return this.alAccion(e);this.mostrar(this.vista===e&&this.modo===`inicio`?null:e)}_atras(){this.alSonar(`atras`),this.panel.contains(document.activeElement)?(this.nav.querySelector(`[data-id="${this.vista}"]`)||this.nav.firstElementChild).focus():this.modo===`pausa`?this.alAccion(`reanudar`):this.vista&&this.mostrar(null)}_enfocables(){return[...this.raiz.querySelectorAll(`button,select,input,canvas[tabindex]`)].filter(e=>e.offsetParent&&!(e.type===`radio`&&!e.checked))}_tecla(e){if(!this.abierto||e.timeStamp<=this.abiertoEn)return;e.stopImmediatePropagation();let t=document.activeElement,n=this.nav.contains(t),r=e.key;if(r===`Escape`)e.preventDefault(),this._atras();else if((r===`m`||r===`M`)&&this.modo===`pausa`&&!e.repeat)e.preventDefault(),this.alAccion(`reanudar`);else if(t===this.mapaGrande.lienzo&&this.mapaGrande.tecla(r))e.preventDefault();else if(r===`Tab`){let n=this._enfocables(),r=n.indexOf(t);(e.shiftKey?r<=0:r===n.length-1)&&(e.preventDefault(),n.at(e.shiftKey?-1:0)?.focus())}else n&&(r===`ArrowDown`||r===`ArrowUp`)?(e.preventDefault(),this._mover(r===`ArrowDown`?1:-1)):n&&r===`ArrowRight`&&this.vista?(e.preventDefault(),this._entrar()):!n&&!this.panel.contains(t)&&r.startsWith(`Arrow`)&&(e.preventDefault(),this.nav.firstElementChild.focus())}_mover(e){let t=[...this.nav.children];t[(t.indexOf(document.activeElement)+e+t.length)%t.length].focus()}_entrar(){this._enfocables().find(e=>this.panel.contains(e))?.focus()}_mando(){clearInterval(this.sondeo);let e=null;this.sondeo=setInterval(()=>{let t=navigator.getGamepads?.().find(e=>e&&e.connected);if(!t)return;let n=t.axes[1]||0,r=t.axes[0]||0,i=e=>!!t.buttons[e]?.pressed,a={arriba:i(12)||n<-.6,abajo:i(13)||n>.6,izq:i(14)||r<-.6,der:i(15)||r>.6,a:i(0),b:i(1)},o=t=>e&&a[t]&&!e[t],s=this.nav.contains(document.activeElement),c=document.activeElement;if(o(`b`))this._atras();else if(o(`a`))c===this.mapaGrande.lienzo?this.mapaGrande.tecla(`Enter`):c?.click?.();else if(c===this.mapaGrande.lienzo)for(let[e,t]of[[`arriba`,`ArrowUp`],[`abajo`,`ArrowDown`],[`izq`,`ArrowLeft`],[`der`,`ArrowRight`]])a[e]&&this.mapaGrande.tecla(t);else if(o(`abajo`)||o(`arriba`)){let e=a.abajo?1:-1;if(s||!this.panel.contains(c))this._mover(e);else{let t=this._enfocables().filter(e=>this.panel.contains(e));t[Math.max(0,Math.min(t.length-1,t.indexOf(c)+e))]?.focus()}}else(o(`der`)||o(`izq`))&&(s?a.der&&this.vista&&this._entrar():c.type===`range`?(a.der?c.stepUp():c.stepDown(),c.dispatchEvent(new Event(`input`,{bubbles:!0})),c.dispatchEvent(new Event(`change`,{bubbles:!0}))):c.tagName===`SELECT`?(c.selectedIndex=Math.max(0,Math.min(c.length-1,c.selectedIndex+(a.der?1:-1))),c.dispatchEvent(new Event(`change`,{bubbles:!0}))):a.izq&&this._atras());e=a},70)}_formulario(e){let t=this.secciones.opciones.querySelector(`form`);t.addEventListener(`submit`,e=>e.preventDefault());let n=Object.fromEntries(ub.filter(e=>e.k).map(e=>[e.k,e])),r=e=>{let t=n[e.dataset.k];return t.si?e.checked:t.op?e.value:t.lista?e.value!==``&&!Number.isNaN(+e.value)?+e.value:e.value:+e.value},i=(e,t)=>{t.ver&&(e.nextElementSibling.textContent=t.ver(+e.value),e.style.setProperty(`--lleno`,`${(e.value-t.min)/(t.max-t.min)*100}%`))},a=t=>{let a=t.target,o=n[a.dataset.k];if(!o)return;i(a,o);let s=!!o.ver;if(s&&(o.lento?t.type===`input`:t.type===`change`)||!s&&t.type===`input`)return;let[c,l]=o.k.split(`.`);e(c,l?{...this.opciones[c],[l]:r(a)}:r(a))};t.addEventListener(`input`,a),t.addEventListener(`change`,a),this.refrescar=()=>{for(let e of t.querySelectorAll(`[data-k]`)){let t=n[e.dataset.k],[r,a]=t.k.split(`.`),o=a?this.opciones[r][a]:this.opciones[r];t.si?e.checked=o:t.op?e.checked=e.value===o:e.value=o,i(e,t)}},this.refrescar()}},_b={primary:3,secondary:2,tertiary:1,residential:0},vb={3:.16,2:.3,1:.55,0:1.1},yb=`"Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",sans-serif`,bb=class{constructor(e,t,n,r){Object.assign(this,{caja:e,teselas:t,mapa:n,alElegir:r}),this.lienzo=e.querySelector(`canvas`),this.ctx=this.lienzo.getContext(`2d`,{alpha:!1}),this.lim=n.limites||[-3e3,-3e3,3e3,3e3],this.cx=this.cz=0,this.zoom=.45,this.jugador=null,this.destino=null,this.trazo=null,this.recorrido=null,this.marcas=[],this.mision=null,this.rotulos=this._prepararRotulos(),this.anchos=new Map,this._pintar=this._pintar.bind(this),this._gestos()}_prepararRotulos(){let e=new Map;for(let t of this.mapa.vias||[]){let n=_b[i6(t.c)];if(!t.n||n===void 0||t.p.length<4)continue;let r=0,i=null;for(let e=0;e+3<t.p.length;e+=2){let n=t.p[e+2]-t.p[e],a=t.p[e+3]-t.p[e+1],o=Math.hypot(n,a);o>r&&(r=o,i={x:t.p[e]+n/2,z:t.p[e+1]+a/2,a:Math.atan2(a,n),l:o})}if(!i)continue;i.a>Math.PI/2&&(i.a-=Math.PI),i.a<=-Math.PI/2&&(i.a+=Math.PI);let a=e.get(t.n);a||e.set(t.n,a={n:t.n.replace(/^Avenida /,`Av. `),peso:0,tramos:[]}),a.peso=Math.max(a.peso,n),a.tramos.push(i)}return[...e.values()].sort((e,t)=>t.peso-e.peso||t.tramos.length-e.tramos.length)}abrir(e){e&&(this.jugador={x:e.x,z:e.z,rumbo:e.rumbo},this.marcas=e.marcas||[],this.mision=e.mision,this.cx=e.x,this.cz=e.z),this.medir()}medir(){let e=this.caja.clientWidth,t=this.caja.clientHeight;e&&t&&(this.escala=Math.min(window.devicePixelRatio||1,1.5),this.w=e,this.h=t,this.lienzo.width=Math.round(e*this.escala),this.lienzo.height=Math.round(t*this.escala),this.min=Math.min(e/(this.lim[2]-this.lim[0]),t/(this.lim[3]-this.lim[1]))*.94,this._encuadrar(),this.repintar())}repintar(){this._pendiente||=requestAnimationFrame(this._pintar)}_encuadrar(){this.zoom=Math.min(3,Math.max(this.min||.05,this.zoom)),this.cx=Math.min(this.lim[2],Math.max(this.lim[0],this.cx)),this.cz=Math.min(this.lim[3],Math.max(this.lim[1],this.cz))}acercar(e,t=this.w/2,n=this.h/2){let r=t-this.w/2,i=n-this.h/2,a=this.zoom;this.zoom*=e,this._encuadrar(),this.cx+=r/a-r/this.zoom,this.cz+=i/a-i/this.zoom,this._encuadrar(),this.repintar()}centrar(){this.jugador&&(this.cx=this.jugador.x,this.cz=this.jugador.z),this.zoom=Math.max(this.zoom,.45),this._encuadrar(),this.repintar()}_elegir(e,t){let n=this.cx+(e-this.w/2)/this.zoom,r=this.cz+(t-this.h/2)/this.zoom,i=null,a=(e,t)=>e&&Math.hypot(e.x-n,e.z-r)*this.zoom<t;if(a(this.destino,14))return this.alElegir(null);for(let e of this.mapa.hitos||[])if(a(e,16)){({x:n,z:r}=e),i=e.n;break}this.alElegir({x:Math.round(n*10)/10,z:Math.round(r*10)/10},i)}_gestos(){let e=this.lienzo,t=null;e.addEventListener(`pointerdown`,n=>{n.button||(t={x:n.offsetX,y:n.offsetY,cx:this.cx,cz:this.cz,movido:!1},e.setPointerCapture(n.pointerId))}),e.addEventListener(`pointermove`,n=>{if(!t)return;let r=n.offsetX-t.x,i=n.offsetY-t.y;!t.movido&&Math.hypot(r,i)<5||(t.movido=!0,e.classList.add(`iu-arrastrando`),this.cx=t.cx-r/this.zoom,this.cz=t.cz-i/this.zoom,this._encuadrar(),this.repintar())});let n=n=>{t&&!t.movido&&n.type===`pointerup`&&this._elegir(n.offsetX,n.offsetY),t=null,e.classList.remove(`iu-arrastrando`)};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.acercar(Math.exp(-Math.max(-160,Math.min(160,e.deltaY))*.0022),e.offsetX,e.offsetY)},{passive:!1}),e.addEventListener(`focus`,()=>this.repintar()),e.addEventListener(`blur`,()=>this.repintar())}tecla(e){let t=90/this.zoom,n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e];if(n)this.cx+=n[0]*t,this.cz+=n[1]*t,this._encuadrar(),this.repintar();else if(e===`+`||e===`=`)this.acercar(1.35);else if(e===`-`)this.acercar(1/1.35);else if(e===`Enter`||e===` `)this._elegir(this.w/2,this.h/2);else return!1;return!0}_medirTexto(e,t){let n=e+t,r=this.anchos.get(n);return r===void 0&&(this.ctx.font=e,this.anchos.set(n,r=this.ctx.measureText(t).width)),r}_pintar(){if(this._pendiente=0,!this.w)return;let{ctx:e,w:t,h:n,escala:r,zoom:i}=this,a=i*r,o=this.cx-t/2/i,s=this.cz-n/2/i,c=o+t/i,l=s+n/i;e.setTransform(1,0,0,1,0,0),e.fillStyle=t6.suelo,e.fillRect(0,0,this.lienzo.width,this.lienzo.height),e.setTransform(a,0,0,a,-o*a,-s*a);let u=this.teselas.densidad(a),d=()=>510/u;for(;(Math.ceil((c-o)/d())+1)*(Math.ceil((l-s)/d())+1)>24;)u/=2;this.teselas.pintar(e,o,s,c,l,u,10)&&this.repintar(),this.recorrido&&(e.lineCap=e.lineJoin=`round`,e.strokeStyle=`#4fd08c`,e.lineWidth=Math.max(5,3*r/a),e.stroke(this.recorrido)),this.trazo&&h6(e,this.trazo,i*r,5.5*r),e.setTransform(r,0,0,r,0,0);let f=e=>(e-o)*i,p=e=>(e-s)*i,m=[],h=(e,t,n,r)=>{for(let i of m)if(Math.abs(i[0]-e)<i[2]+n&&Math.abs(i[1]-t)<i[3]+r)return!1;return m.push([e,t,n,r]),!0},g=(t,n,r,i,a,o,s)=>{e.font=i,e.lineWidth=s,e.strokeStyle=o,e.strokeText(t,n,r),e.fillStyle=a,e.fillText(t,n,r)};e.textBaseline=`middle`,e.lineJoin=`round`;let _=[],v=`600 14px ${yb}`;for(let e of this.mapa.hitos||[]){let r=f(e.x),a=p(e.z);if(r<-200||a<-20||r>t+200||a>n+20)continue;let o=this._medirTexto(v,e.n);m.push([r,a,11,11]);let s=i>.14&&h(r+15+o/2,a,o/2,9),c=!s&&i>.14&&h(r-15-o/2,a,o/2,9);_.push([e,r,a,s?15:c?-15-o:0])}e.textAlign=`center`;let y=`italic 600 ${Math.round(Math.min(24,14+i*9))}px Constantia,Georgia,serif`;if(i>.1&&i<1.6)for(let e of this.mapa.barrios||[]){let r=f(e.x),i=p(e.z);r<0||i<0||r>t||i>n||h(r,i,this._medirTexto(y,e.n)/2+4,12)&&g(e.n,r,i,y,`#a9e3cf`,t6.borde,4)}for(let t of this.rotulos){if(i<vb[t.peso])continue;let n=`600 ${t.peso===3?13:12}px ${yb}`,r=0,a=null,u=t.tramos.filter(e=>e.x>o&&e.x<c&&e.z>s&&e.z<l).sort((e,t)=>t.l-e.l);for(let o of u){if(r||=this._medirTexto(n,t.n),t.peso<2&&o.l*i<r*.8)break;let s=f(o.x),c=p(o.z);if(!a?.some(e=>Math.hypot(e[0]-s,e[1]-c)<520)&&h(s,c,Math.abs(Math.cos(o.a))*r/2+5,Math.abs(Math.sin(o.a))*r/2+6)&&((a||=[]).push([s,c]),e.save(),e.translate(s,c),e.rotate(o.a),g(t.n,0,0,n,`#ffffff`,t6.borde,4),e.restore(),a.length>2))break}}e.textAlign=`left`;let b=(t,n,i,a=22)=>e.drawImage(p6(t,Math.round(a*r)),n-a/2,i-a/2,a,a);for(let[e,t,n,r]of _)b(`hito`,t,n),r&&g(e.n,t+r,n,v,`#ffffff`,t6.borde,5);for(let e of this.marcas)b(e.tipo,f(e.x),p(e.z));this.mision&&Number.isFinite(this.mision.x)&&b(`mision`,f(this.mision.x),p(this.mision.z),26),this.destino&&b(`destino`,f(this.destino.x)+8,p(this.destino.z)-12,30),this.jugador&&(e.save(),e.translate(f(this.jugador.x),p(this.jugador.z)),e.rotate(this.jugador.rumbo),m6(e,13),e.restore()),document.activeElement===this.lienzo&&this.lienzo.matches(`:focus-visible`)&&(e.strokeStyle=`#ffc61a`,e.lineWidth=2.5,l6(e,t/2,n/2,17),e.stroke(),e.fillStyle=`#ffc61a`,e.fillRect(t/2-1.5,n/2-1.5,3,3)),this._escala()}_escala(){let e=[100,200,500,1e3,2e3].find(e=>e*this.zoom>70)||2e3;if(e===this._m&&Math.abs(this.zoom-(this._z||0))<.002)return;this._m=e,this._z=this.zoom;let t=this.caja.querySelector(`.iu-regla`);t.style.width=`${e*this.zoom}px`,t.textContent=e<1e3?`${e} m`:`${e/1e3} km`}},xb=`quito.opciones.v1`,Sb={calidad:`media`,distancia:700,sombras:!0,trafico:.5,hora:`dinamica`,clima:`dinamico`,epoca:`real`,volumen:{general:.8,efectos:.8,radio:.6},radio:C6[0].nombre,sensibilidad:1,raton:1,camara:`media`},Cb=(e,t)=>n=>typeof n==`number`&&n>=e&&n<=t,wb=(...e)=>t=>e.includes(t),Tb={calidad:wb(`baja`,`media`,`alta`),distancia:Cb(400,1500),sombras:e=>typeof e==`boolean`,trafico:Cb(0,1),hora:e=>e===`dinamica`||Cb(0,24)(e),clima:wb(`dinamico`,`despejado`,`nublado`,`llovizna`,`lluvia`,`tormenta`,`niebla`),epoca:wb(`real`,0,1,2,3,4,5,6,7,8,9,10,11),volumen:e=>!!e&&[`general`,`efectos`,`radio`].every(t=>Cb(0,1)(e[t])),radio:wb(S6,...C6.map(e=>e.nombre)),sensibilidad:Cb(.2,2),raton:Cb(.2,2),camara:wb(`cercana`,`media`,`lejana`,`interior`)};function Eb(e){try{localStorage.setItem(xb,JSON.stringify(e))}catch{}}var e8=()=>{},t8=`<div class="iu-azulejos" role="img" aria-label="Quito">${[...`QUITO`].map(e=>`
  <svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" class="iu-az-fondo"/>
  <g class="iu-az-dibujo"><path d="M0 26A26 26 0 0 0 26 0M100 26A26 26 0 0 1 74 0M0 74A26 26 0 0 1 26 100M100 74A26 26 0 0 0 74 100"/>
  <path d="M0 15A15 15 0 0 0 15 0M100 15A15 15 0 0 1 85 0M0 85A15 15 0 0 1 15 100M100 85A15 15 0 0 0 85 100"/></g>
  <text x="50" y="71">${e}</text></svg>`).join(``)}</div>`,n8=`<div class="iu-menu" role="dialog" aria-modal="true" hidden>
  <svg class="iu-ladera" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
    <path class="iu-ladera-cuerpo" d="M-20 400L46 368L88 376L150 322L186 334L232 282L262 296L300 262L322 280L352 270L402 326L436 332L486 392L528 404L566 456L620 476L664 540L716 566L764 628L832 660L900 716L984 738L1060 762L1130 756L1186 738L1236 700L1284 646L1318 606L1336 598L1352 604L1392 652L1440 704L1492 742L1546 760L1620 766L1620 920L-20 920Z"/>
    <path class="iu-pan-nieve" d="M1262 671L1284 646L1318 606L1336 598L1352 604L1392 652L1412 674L1394 668L1378 684L1360 664L1344 682L1326 662L1308 680L1290 664Z"/></svg>
  <span class="iu-cumbre iu-cumbre-pichincha">Pichincha</span><span class="iu-cumbre iu-cumbre-cotopaxi">Cotopaxi</span>
  <header>${t8}<p class="iu-lema">Del Panecillo a La Carolina</p></header>
  <nav class="iu-entradas" aria-label="Menú"></nav>
  <ul class="iu-leyenda" aria-label="Símbolos del mapa" hidden></ul>
  <div class="iu-panel"></div></div>`,r8=class{constructor(e,t,n={}){let r=this.f={alCambiarOpcion:e8,alEmpezar:e8,alReanudar:e8,alPonerDestino:e8,alReaparecer:e8,alBarrio:e8,alListar:()=>null,...n};this.opciones=function(){let e=structuredClone(Sb);try{let t=JSON.parse(localStorage.getItem(xb))||{};t.lluvia===!0&&!t.clima&&(t.clima=`lluvia`),t.raton===void 0&&(t.raton=t.sensibilidad,delete t.sensibilidad);for(let n in Tb)Tb[n](t[n])&&(e[n]=t[n])}catch{}return e}(),this.destino=null,this.trazo=null,this.estado=null,this.raiz=document.createElement(`div`),this.raiz.className=`iu`,this.raiz.lang=`es`,this.raiz.innerHTML=tb+n8+function(){let e=function(e,t){let n=e=>t-y6(e)*t*.94,r=t=>t/360*e,i=``;for(let e=0;e<=360;e+=.6)i+=`${i?`L`:`M`}${r(e).toFixed(1)} ${n(e).toFixed(1)}`;let a=``;for(let e of g6){if(!e.nieve)continue;let i=e.alto-e.nieve,o=``,s=``;for(let a=e.g-e.ancho;a<=e.g+e.ancho;a+=.6)y6(a)<=i||(o+=`${o?`L`:`M`}${r(a).toFixed(1)} ${n(a).toFixed(1)}`,s=`L${r(a).toFixed(1)} ${(t-(i+.08*v6(a*9))*t*.94).toFixed(1)}`+s);a+=o+s+`Z`}let o=g6.map(e=>({n:e.n,x:r(e.g),y:n(e.g)}));return{linea:i,relleno:`${i}L${e} ${t}L0 ${t}Z`,nieve:a,nombres:o}}(1600,260),t=`<svg viewBox="0 0 1600 260" preserveAspectRatio="none" aria-hidden="true"><path class="iu-pan-relleno" d="${e.relleno}"/><path class="iu-pan-nieve" d="${e.nieve}"/><path class="iu-pan-linea" d="${e.linea}"/></svg>`;return`<div class="iu-carga" hidden>
    ${t8}<p class="iu-lema">Del Panecillo a La Carolina</p>
    <div class="iu-panorama" role="progressbar" aria-label="Carga" aria-valuemin="0" aria-valuemax="100">
      <div class="iu-pan-tenue">${t}</div>
      <div class="iu-pan-fuera"><div>${t}</div></div>
      ${e.nombres.map(e=>`<span style="left:${(e.x/16).toFixed(2)}%;bottom:${(100-e.y/2.6).toFixed(1)}%">${e.n}</span>`).join(``)}
    </div>
    <p class="iu-carga-texto"><span></span><b></b></p></div>`}(),e.append(this.raiz),this.teselas=new s6(t),this.hud=new ib(this.raiz.querySelector(`.iu-hud`),this.teselas,t);let i=t=>e.dispatchEvent(new CustomEvent(`interfaz:sonido`,{detail:t}));this.menu=new gb(this.raiz.querySelector(`.iu-menu`),this.opciones,{alSonar:i,mapaGrande:e=>new bb(e,this.teselas,t,(e,t)=>this._ponerDestino(e,t)),alCambiar:(e,t)=>this.opcion(e,t),alListar:()=>r.alListar(),alBarrio:(e,t)=>{let n=this.menu.modo===`inicio`;this._cerrarMenu(),r.alBarrio(e,t),n?r.alEmpezar():r.alReanudar()},alAccion:e=>{e===`jugar`?(this._cerrarMenu(),r.alEmpezar()):(this._cerrarMenu(),e===`reaparecer`&&r.alReaparecer(),r.alReanudar())}}),this.mapaGrande=this.menu.mapaGrande,this._botonesMapa(),this.pantallaCarga=this.raiz.querySelector(`.iu-carga`);let a=this.pantallaCarga.querySelector(`.iu-pan-fuera`);this.refCarga={barra:this.pantallaCarga.querySelector(`.iu-panorama`),fuera:a,dentro:a.firstElementChild,nombres:[...this.pantallaCarga.querySelectorAll(`.iu-panorama span`)],texto:this.pantallaCarga.querySelector(`.iu-carga-texto span`),pct:this.pantallaCarga.querySelector(`.iu-carga-texto b`)},this._alMedir=()=>{this.hud.mini.medir(),this.menu.vista===`mapa`&&this.menu.abierto&&this.mapaGrande.medir()},window.addEventListener(`resize`,this._alMedir)}carga(e,t){let n=Math.max(0,Math.min(1,e||0)),r=this.refCarga;this.pantallaCarga.hidden=!1,r.fuera.style.transform=`translateX(${(n-1)*100}%)`,r.dentro.style.transform=`translateX(${(1-n)*100}%)`,r.nombres.forEach((e,t)=>e.classList.toggle(`iu-visible`,n*360>=g6[t].g)),r.barra.setAttribute(`aria-valuenow`,Math.round(n*100)),r.pct.textContent=`${Math.round(n*100)} %`,t!==void 0&&(r.texto.textContent=t)}mostrarInicio(){this.pantallaCarga.hidden=!0,this.hud.ver(!1),this.menu.abrir(`inicio`)}pausa(e){if(e!==(this.menu.modo===`pausa`)){if(!e)return this._cerrarMenu();this.hud.ver(!1),this.menu.abrir(`pausa`,this.estado),this._textoMapa()}}_cerrarMenu(){this.menu.cerrar(),this.pantallaCarga.hidden=!0,this.hud.ver(!0)}actualizar(e,t){this.estado=e,!this.menu.abierto&&this.pantallaCarga.hidden&&(this.hud.raiz.hidden&&this.hud.ver(!0),this.hud.actualizar(e,t,this.destino,this.trazo),this.destino&&Math.hypot(this.destino.x-e.x,this.destino.z-e.z)<18&&this._ponerDestino(null))}mensaje(e,t){this.hud.mensaje(e,t)}titular(e,t){this.hud.titular(e,t)}ayuda(e){this.hud.ayuda(e)}emisora(e){this.hud.emisora(e),this.opciones.radio=e,Eb(this.opciones),this.menu.refrescar()}ruta(e){if(this.trazo=null,e&&e.length>=4){this.trazo=new Path2D,this.trazo.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)this.trazo.lineTo(e[t],e[t+1])}this.mapaGrande.trazo=this.trazo,this.menu.abierto&&this.mapaGrande.repintar()}opcion(e,t){this.opciones[e]=t,Eb(this.opciones),this.menu.refrescar(),this.f.alCambiarOpcion(e,t)}aplicarOpciones(){for(let e in this.opciones)this.f.alCambiarOpcion(e,this.opciones[e])}_ponerDestino(e,t){this.destino=this.mapaGrande.destino=e,this.nombreDestino=t||null,e||this.ruta(null),this.f.alPonerDestino(e),this.menu.abierto&&(this._textoMapa(),this.mapaGrande.repintar())}irA(e,t){this._ponerDestino(e,t)}_botonesMapa(){let e=this.menu.secciones.mapa,t=this.mapaGrande;this.refMapa={quitar:e.querySelector(`[data-m=quitar]`),texto:e.querySelector(`[data-m=texto]`)};let n={mas:()=>t.acercar(1.35),menos:()=>t.acercar(1/1.35),centrar:()=>t.centrar(),quitar:()=>{this._ponerDestino(null),t.lienzo.focus()}};e.querySelector(`.iu-mapa-botones`).addEventListener(`click`,e=>n[e.target.dataset.m]?.())}_textoMapa(){let{quitar:e,texto:t}=this.refMapa,n=this.destino;e.hidden=!n,t.textContent=n?`Destino: ${this.nombreDestino||`punto en el mapa`}. Haz clic en el banderín para quitarlo.`:`Haz clic en el mapa para poner un destino. Arrastra para moverte y usa la rueda para acercar.`}},i8=e=>440*2**((e-69)/12);function a8(e,t=2,n=!1){let r=e.createBuffer(1,Math.round(e.sampleRate*t),e.sampleRate),i=r.getChannelData(0),a=0,o=0,s=0;for(let e=0;e<i.length;e++){let t=Math.random()*2-1;n?(a=.997*a+.03*t,o=.963*o+.1*t,s=.57*s+.35*t,i[e]=(a+o+s)*.55):i[e]=t}return r}function o8(e,t,n){let r=e.createGain();return r.gain.value=t,n&&r.connect(n),r}function s8(e,t,n,r,i){let a=e.createBiquadFilter();return a.type=t,a.frequency.value=n,a.Q.value=r,i&&a.connect(i),a}function c8(e,t,n){let r=e.createWaveShaper(),i=new Float32Array(1024);for(let e=0;e<1024;e++)i[e]=Math.tanh((e/511.5-1)*t);return r.curve=i,n&&r.connect(n),r}function l8(e,t,n,r=0){let i=o8(e,0,n),a=e.createBufferSource();return a.buffer=t,a.loop=!0,a.start(0,r%t.duration),{entrada:a,g:i}}function u8(e,t,{f:n,t:r,dur:i,g:a,onda:o=`sine`,ataque:s=.005,caida:c=.08,desafino:l=0,hasta:u=0}){let d=e.createOscillator(),f=e.createGain();return typeof o==`string`?d.type=o:d.setPeriodicWave(o),d.frequency.setValueAtTime(n,r),u&&d.frequency.exponentialRampToValueAtTime(u,r+i),d.detune.value=l,f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(a,r+s),f.gain.setValueAtTime(a,Math.max(r+s,r+i-c)),f.gain.exponentialRampToValueAtTime(1e-4,r+i+c),d.connect(f).connect(t),d.start(r),d.stop(r+i+c+.02),d}function d8(e,t,n,{t:r,dur:i,g:a,f:o,q:s=1,tipo:c=`bandpass`,hasta:l=0,ataque:u=.001}){let d=e.createBufferSource(),f=s8(e,c,o,s),p=e.createGain();d.buffer=t,l&&(f.frequency.setValueAtTime(o,r),f.frequency.exponentialRampToValueAtTime(l,r+i)),p.gain.setValueAtTime(1e-4,r),p.gain.linearRampToValueAtTime(a,r+u),p.gain.exponentialRampToValueAtTime(1e-4,r+u+i),d.connect(f).connect(p).connect(n),d.start(r,Math.random()*(t.duration-.6),i+.1)}var f8=.25,p8=[0,2,3,5,7,8,10],m8=[0,2,3,5,7,8,11],h8=[0,3,5,7,10],g8={m:[0,3,7],M:[0,4,7],7:[0,4,10]},_8=(e,t)=>t[Math.floor(e()*t.length)],v8=(e,t)=>{let n=t,r=99;for(let i=t-7;i<=t+7;i++)e.includes((i%12+12)%12)&&Math.abs(i-t)<r&&(r=Math.abs(i-t),n=i);return n};function y8(e,{tonica:t,escala:n,acordes:r,ritmos:i,min:a,max:o,saltos:s=[-2,-1,-1,1,1,2]}){let c=n.map(e=>(e+t)%12),l=n=>{let l=n,u=[_8(e,i),_8(e,i)];return r.map((n,r)=>u[r%2].map(([r,i],u)=>{if(u===0)l=v8(g8[n.c].map(e=>(e+n.r+t)%12),l+_8(e,[-3,0,2,4]));else for(let t=_8(e,s),n=Math.sign(t);t!==0;t-=n)l=v8(c,l+n*2);return l>o&&(l-=12),l<a&&(l+=12),{paso:r,dur:i,n:l}}))},u=l((a+o)/2|0),d=l(o-5),f=u.map((e,n)=>n<u.length-1?e:[{paso:0,dur:6,n:v8([t%12],e[0].n)}]);return[...u,...f,...d,...f]}function b8(e,t,n,r,i){let{ctx:a}=e,o=i8(n),s=u8(a,e.eco,{f:o,t,dur:r,g:i,onda:e.ondaQuena,ataque:.07,caida:.09});if(s.frequency.setValueAtTime(o*.965,t),s.frequency.exponentialRampToValueAtTime(o,t+.07),r>.35){let e=a.createOscillator(),n=o8(a,0,s.detune);e.frequency.value=5.3,n.gain.setValueAtTime(0,t+.2),n.gain.linearRampToValueAtTime(22,t+Math.min(r,.6)),e.connect(n),e.start(t),e.stop(t+r+.1)}d8(a,e.blanco,e.eco,{t,dur:Math.min(r,.5),g:i*.35,f:o*2,q:5,ataque:.03})}function x8(e,t,n,r,i=1.2){let a=e.cuerdas.reduce((e,t)=>Math.abs(t.raiz-n)<Math.abs(e.raiz-n)?t:e),o=e.ctx.createBufferSource(),s=e.ctx.createGain();o.buffer=a,o.playbackRate.value=2**((n-a.raiz)/12),s.gain.setValueAtTime(r,t),s.gain.exponentialRampToValueAtTime(.001,t+i),o.connect(s).connect(e.bus),o.start(t),o.stop(t+i)}function S8(e,t,n,r,i,a=`triangle`){u8(e.ctx,e.bus,{f:i8(n),t,dur:r,g:i,onda:a,ataque:.008,caida:.05}),u8(e.ctx,e.bus,{f:i8(n),t,dur:r,g:i*.6,ataque:.008,caida:.05})}var C8=(e,t,n=.8)=>{u8(e.ctx,e.bus,{f:130,hasta:44,t,dur:.16,g:n,caida:.1,ataque:.002})},w8=(e,t,n=.4)=>{d8(e.ctx,e.blanco,e.bus,{t,dur:.17,g:n,f:1900,q:.6}),u8(e.ctx,e.bus,{f:210,hasta:150,t,dur:.07,g:n*.6,onda:`triangle`})},T8=(e,t,n=.05,r=.16)=>d8(e.ctx,e.blanco,e.bus,{t,dur:n,g:r,f:7500,tipo:`highpass`,q:.7}),E8=(e,t,n,r)=>u8(e.ctx,e.bus,{f:n*1.25,hasta:n,t,dur:.12,g:r,ataque:.002,caida:.1}),ex=[{preparar(e,t){let n=_8(t,[57,59,62,64]),r=t()<.6,i=_8(t,r?[[[0,`m`],[5,`m`],[7,`7`],[0,`m`],[8,`M`],[3,`M`],[7,`7`],[0,`m`]],[[0,`m`],[0,`m`],[10,`M`],[3,`M`],[5,`m`],[0,`m`],[7,`7`],[0,`m`]],[[0,`m`],[7,`7`],[7,`7`],[0,`m`],[5,`m`],[3,`M`],[7,`7`],[0,`m`]]]:[[[0,`m`],[3,`M`],[3,`M`],[0,`m`],[8,`M`],[3,`M`],[7,`m`],[0,`m`]],[[3,`M`],[3,`M`],[0,`m`],[0,`m`],[3,`M`],[10,`M`],[7,`m`],[0,`m`]]]).map(([e,t])=>({r:e,c:t})),a=r?[[[0,4],[4,2],[6,2],[8,4]],[[0,6],[6,2],[8,2],[10,2]],[[2,2],[4,4],[8,4]],[[0,10]]]:[[[0,2],[2,1],[3,1],[4,2],[6,2]],[[0,3],[3,1],[4,4]],[[0,1],[1,1],[2,2],[4,3]],[[0,6]]];return{bpm:r?96+t()*14:92+t()*10,pasos:r?12:8,pasillo:r,tonica:n,acordes:i,compases:32,voz:y8(t,{tonica:n,escala:r?m8:h8,acordes:i,ritmos:a,min:69,max:86})}},tocar(e,t,n,r,i,a){let o=t.acordes[n%8],s=t.tonica-12+o.r,c=s>52?s-12:s,l=g8[o.c].map(e=>v8([(t.tonica+o.r+e)%12],60+e)),u=(t,n)=>(n?[...l].reverse():l).forEach((n,r)=>x8(e,i+r*.012,n,t,.55));if(t.pasillo?(r===0&&x8(e,i,c,.5,1.4),(r===4||r===6)&&u(r===4?.2:.13,r===6),r===8&&(u(.19),n%2&&x8(e,i,c+7,.33,.7))):((r===0||r===4)&&x8(e,i,r?c+7:c,.46,.8),(r===2||r===3||r===6)&&u(r===3?.12:.19,r===3),r===0&&E8(e,i,72,.42),(r===4||r===6)&&E8(e,i,96,.2)),n>=4)for(let o of t.voz[n])o.paso===r&&b8(e,i,o.n,o.dur*a*.92,.2)}},{preparar(e,t){let n=_8(t,[57,60,62,55]),r=_8(t,[[[0,`m`],[0,`m`],[7,`7`],[7,`7`],[7,`7`],[7,`7`],[0,`m`],[0,`m`]],[[0,`m`],[10,`M`],[8,`M`],[7,`7`],[0,`m`],[10,`M`],[7,`7`],[0,`m`]],[[0,`m`],[5,`m`],[7,`7`],[0,`m`],[3,`M`],[10,`M`],[7,`7`],[0,`m`]]]).map(([e,t])=>({r:e,c:t}));return{bpm:90+t()*12,pasos:16,tonica:n,acordes:r,compases:32,voz:y8(t,{tonica:n,escala:m8,acordes:r,ritmos:[[[0,2],[2,2],[4,3],[8,2],[10,2],[12,3]],[[2,2],[4,2],[6,2],[10,2],[12,2],[14,2]],[[0,3],[3,3],[6,2],[8,4]],[[0,6],[8,2],[10,4]]],min:67,max:84})}},tocar(e,t,n,r,i){let a=t.acordes[n%8],o=t.tonica+a.r,s=o-24+(o-24<34?12:0),c=r%8;if(d8(e.ctx,e.blanco,e.bus,{t:i,dur:r%4==0?.11:.035,g:r%4==0?.13:r%2?.04:.09,f:5200,q:1.2}),c===0&&S8(e,i,s,.3,.4),c===4&&S8(e,i,s+7,.14,.34),c===6&&S8(e,i,s+(a.c===`m`?3:4),.14,.32),r%4==0&&C8(e,i,c===0?.5:.3),(c===4||c===6)&&E8(e,i,c===4?230:180,.24),r===15&&n%4==3&&E8(e,i,320,.26),r%4==2)for(let t of g8[a.c])u8(e.ctx,e.fuelle,{f:i8(v8([(o+t)%12],62+t)),t:i,dur:.11,g:.055,onda:`sawtooth`,ataque:.012,caida:.05});if(n>=4){for(let a of t.voz[n])if(a.paso===r){let n=a.dur*(60/t.bpm/4)*.85;for(let t of[-7,7])u8(e.ctx,e.fuelle,{f:i8(a.n),t:i,dur:n,g:.085,onda:`square`,desafino:t,ataque:.02,caida:.05})}}}},{preparar(e,t){let n=_8(t,[40,42,45,38]),r=_8(t,[[0,8,10,0,0,8,5,7],[0,0,5,3,0,0,10,8],[0,3,10,5,0,3,8,7]]).map(e=>({r:e,c:`m`})),i=[[[0,3],[3,3],[6,2],[8,6]],[[0,2],[2,2],[4,4],[10,2],[12,4]],[[4,2],[6,2],[8,8]],[[0,12]]],a=_8(t,[[0,3,6,8,11,14],[0,2,4,6,8,10,12,14],[0,6,7,8,14]]),o=_8(t,[[0,6,8],[0,7,10],[0,3,8,10]]);return{bpm:118+t()*34,pasos:16,tonica:n,acordes:r,golpes:a,bombos:o,compases:32,voz:y8(t,{tonica:n+24,escala:h8,acordes:r,ritmos:i,min:62,max:81})}},tocar(e,t,n,r,i,a){let o=t.tonica+t.acordes[n%8].r-(t.acordes[n%8].r>7?12:0),s=n>=16;if(t.bombos.includes(r)&&C8(e,i,.75),(r===4||r===12)&&w8(e,i,.5),r%2==0&&T8(e,i,s?.16:.05,s?.13:.11),r===0&&n%8==0&&T8(e,i,1.3,.26),n%8==7&&r>=12&&w8(e,i,.3+(r-12)*.06),r%2==0&&S8(e,i,o-12+(o-12<28?12:0),a*1.7,.2,`sawtooth`),s?r%8==0:t.golpes.includes(r)){let t=s?a*7.5:a*1.5;for(let[n,r]of[[0,-6],[0,6],[7,4],[12,-4]])u8(e.ctx,e.valvulas,{f:i8(o+12+n),t:i,dur:t,g:.17,onda:`sawtooth`,desafino:r,ataque:.004,caida:.03})}if(n>=8){for(let o of t.voz[n])if(o.paso===r){let t=u8(e.ctx,e.solista,{f:i8(o.n),t:i,dur:o.dur*a*.95,g:.3,onda:`sawtooth`,ataque:.01,caida:.06});o.dur>3&&(t.detune.setValueAtTime(-90,i),t.detune.linearRampToValueAtTime(0,i+.12))}}}},{preparar(e,t){let n=_8(t,[45,47,43,48]),r=_8(t,[[0,0,8,8,3,3,10,10],[0,0,5,5,8,8,7,7],[0,0,3,3,10,10,5,5]]).map(e=>({r:e,c:[0,5,7].includes(e)?`m`:`M`})),i=Array.from({length:16},()=>t()<.72?Math.floor(t()*6):-1);return{bpm:116+t()*10,pasos:16,tonica:n,acordes:r,arpegio:i,compases:32,voz:y8(t,{tonica:n+24,escala:p8,acordes:r,ritmos:[[[0,6],[6,6]],[[4,4],[10,6]],[[0,14]]],min:67,max:82})}},tocar(e,t,n,r,i,a){let o=t.acordes[n%8],s=t.tonica+o.r-(o.r>6?12:0),c=g8[o.c],l=n>=4&&!(n>=16&&n<20);l&&r%4==0&&(C8(e,i,.8),e.bombeo.gain.setValueAtTime(.35,i),e.bombeo.gain.linearRampToValueAtTime(1,i+a*3)),l&&r%4==2&&T8(e,i,.07,.13),l&&(r===4||r===12)&&d8(e.ctx,e.blanco,e.eco,{t:i,dur:.14,g:.2,f:1500,q:.8}),(r%4==2||r===15)&&u8(e.ctx,e.bombeo,{f:i8(s-12+(s<42?12:0)),t:i,dur:a*1.2,g:.3,onda:`triangle`,caida:.05});let u=t.arpegio[r];if(u>=0&&(e.barrido.frequency.setTargetAtTime(700+2300*(.5-.5*Math.cos((n*16+r)/512*Math.PI*4)),i,.1),u8(e.ctx,e.barrido,{f:i8(s+12+c[u%3]+12*(u/3|0)),t:i,dur:a*.55,g:.13,onda:`sawtooth`,caida:.07})),r===0&&n%2==0)for(let t of c)for(let n of[-9,9])u8(e.ctx,e.niebla,{f:i8(s+12+t),t:i,dur:a*30,g:.06,onda:`sawtooth`,desafino:n,ataque:.7,caida:.6});if(n>=8)for(let o of t.voz[n])o.paso===r&&u8(e.ctx,e.eco,{f:i8(o.n),t:i,dur:o.dur*a,g:.1,onda:`triangle`,ataque:.03,caida:.25})}}],tx=class{constructor(e,t,n){Object.assign(this,{ctx:e,salida:t,blanco:n}),this.actual=-1,this.m=null}_mesa(e){let{ctx:t}=this,n=o8(t,0,this.salida),r={ctx:t,bus:n,blanco:this.blanco};r.eco=o8(t,1,n);let i=t.createDelay(1),a=o8(t,.32,i);return i.delayTime.value=e===3?.37:.19,r.eco.connect(s8(t,`lowpass`,2600,.5,a)),i.connect(a),i.connect(o8(t,.55,n)),e===0&&(this.cuerdas||=[40,47,54,60,66].map(e=>function(e,t,n,r){let i=e.sampleRate,a=Math.round(i*n),o=e.createBuffer(1,a,i),s=o.getChannelData(0),c=Math.round(i/i8(t)-.5),l=new Float32Array(c),u=0;for(let e=0;e<c;e++)u+=(Math.random()*2-1-u)*r,l[e]=u;for(let e=0,t=0,n=0;e<a;e++){let r=l[t],o=l[(t+1)%c];l[t]=.4985*(r+o),t=(t+1)%c,n=r,s[e]=n*Math.min(1,(a-e)/(i*.05))}let d=0;for(let e=0;e<a;e++)d=Math.max(d,Math.abs(s[e]));for(let e=0;e<a;e++)s[e]/=d;return o.raiz=t-12*Math.log2((c+.5)*i8(t)/i),o}(t,e,1.5,.45)),r.cuerdas=this.cuerdas,r.ondaQuena=t.createPeriodicWave(new Float32Array([0,0,0,0,0]),new Float32Array([0,1,.22,.3,.05]))),e===1&&(r.fuelle=s8(t,`lowpass`,2300,.8,r.eco)),e===2&&(r.valvulas=c8(t,5,s8(t,`lowpass`,3e3,.9,s8(t,`highpass`,90,.5,o8(t,.36,n)))),r.solista=c8(t,3,s8(t,`lowpass`,3400,1,o8(t,.27,r.eco)))),e===3&&(r.bombeo=o8(t,1,n),r.barrido=s8(t,`lowpass`,900,6,o8(t,1.9,r.bombeo)),r.barrido.connect(o8(t,.4,r.eco)),r.niebla=s8(t,`lowpass`,850,.7,r.bombeo)),r}sintonizar(e){if(e===this.actual)return;let t=this.ctx.currentTime;if(this.m){let e=this.m.bus;e.gain.cancelScheduledValues(t),e.gain.setTargetAtTime(0,t,.05),setTimeout(()=>e.disconnect(),700)}this.actual=e,this.m=null,d8(this.ctx,this.blanco,this.salida,{t,dur:.32,g:.16,f:900,hasta:3800,q:1.5,ataque:.03}),e<0||(this.m=this._mesa(e),this.m.bus.gain.setValueAtTime(0,t),this.m.bus.gain.linearRampToValueAtTime([.95,.72,.62,.72][e],t+.5),this._tema(t+.3),this.compas=4*Math.floor(1+Math.random()*5))}_tema(e){this.tema=ex[this.actual].preparar(this.m,function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}(Math.random()*2**32)),this.compas=this.paso=0,this.proximo=e}avanzar(){if(this.actual<0||!this.m)return;let e=this.ctx.currentTime;for(this.proximo<e-.3&&(this.proximo=e+.05);this.proximo<e+f8;){let e=60/this.tema.bpm/4;ex[this.actual].tocar(this.m,this.tema,this.compas,this.paso,this.proximo,e),this.proximo+=e,++this.paso===this.tema.pasos&&(this.paso=0,++this.compas===this.tema.compases&&this._tema(this.proximo+1.1))}}},nx=[...C6.map(e=>e.nombre),S6],rx=(e,t=0,n=1)=>e>t?e<n?e:n:t,ix=class{constructor(){this.ctx=null,this.vol={general:.8,efectos:.8,radio:.6},this.emisora=0,this.previos={},this.ultimoGolpe=0,this.pie=0,this.azarCiudad=3}iniciar(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`});t.resume();let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,n.attack.value=.004,n.release.value=.2,n.connect(t.destination),this.salida=n,this.maestro=o8(t,0,n),this.busEfectos=o8(t,1,this.maestro),this.busRadio=o8(t,1,this.maestro),this.busVivo=o8(t,0,this.busEfectos),this.blanco=a8(t,2),this.rosa=a8(t,4,!0),this._motor(),this._ambiente(),this.musica=new tx(t,this.busRadio,this.blanco),this._volumen(),this._sintonizar(),this.reloj=setInterval(()=>{this.musica.avanzar(),performance.now()-this.ultimo>300&&this._suave(this.busVivo.gain,0,.08)},50)}_motor(){let{ctx:e}=this,t=new Float32Array(13),n=new Float32Array([0,.12,.3,.1,1,.14,.34,.1,.62,.08,.2,.06,.34]),r=e.createPeriodicWave(t,n);this.mFiltro=s8(e,`lowpass`,500,.8),this.mGan=o8(e,0,this.busVivo),this.mFiltro.connect(this.mGan);let i=c8(e,2.2,this.mFiltro);this.mOsc=[0,9].map(t=>{let n=e.createOscillator();return n.setPeriodicWave(r),n.detune.value=t,n.frequency.value=7,n.connect(o8(e,.5,i)),n.start(),n});let a=l8(e,this.rosa,null);a.entrada.playbackRate.value=.05,a.entrada.connect(a.g),a.g.gain.value=45,this.mOsc.forEach(e=>a.g.connect(e.detune)),this.admision=this._capa(this.blanco,`bandpass`,700,.9),this.rodadura=this._capa(this.rosa,`lowpass`,320,.5),this.chirrido=this._capa(this.blanco,`bandpass`,1050,11),this.chirrido2=this._capa(this.blanco,`bandpass`,1630,14,.7),this.viento=this._capa(this.rosa,`bandpass`,500,.6,1.3)}_ambiente(){this.lluvia=this._capa(this.blanco,`bandpass`,2600,.35,.3),this.gotas=this._capa(this.rosa,`lowpass`,420,1.2,2),this.ciudad=this._capa(this.rosa,`lowpass`,260,.6,2.7)}_capa(e,t,n,r,i=0){let a=s8(this.ctx,t,n,r),o=l8(this.ctx,e,this.busVivo,i);return o.entrada.connect(a).connect(o.g),{f:a.frequency,g:o.g.gain}}_suave(e,t,n=.05){let r=e._meta;r!==void 0&&Math.abs(r-t)<=Math.abs(r)*.004+1e-5||(e._meta=t,e.setTargetAtTime(t,this.ctx.currentTime,n))}actualizar(e,t){if(this.ultimo=performance.now(),!this.ctx||this.ctx.state!==`running`||(this._suave(this.busVivo.gain,+!e.pausa,.08),e.pausa))return;let n=e.modo===`auto`,r=this.previos,i=Math.abs(e.velocidad)||0,a=rx(e.rpm),o=rx(e.acelerador);if(e.vehiculo!==r.vehiculo){r.vehiculo=e.vehiculo;let t=e.vehiculo||``;this.tamano=/bus|cami|trole|volquet/i.test(t)?.58:/moto/i.test(t)?1.45:/deport/i.test(t)?1.12:1}if(n){let n=(850+a*5650)/120*this.tamano;for(let e of this.mOsc)this._suave(e.frequency,n,.03);this._suave(this.mFiltro.frequency,260+a*1500+o*1700,.05),e.marcha!==r.marcha&&(r.marcha=e.marcha,r.cambio=.13),r.cambio=Math.max(0,(r.cambio||0)-t),this._suave(this.mGan.gain,(.1+o*.15+a*.08)*(r.cambio?.45:1),.04),this._suave(this.admision.f,380+a*1500,.06),this._suave(this.admision.g,o*(.02+a*.07),.06);let s=rx((e.derrape-.25)/.75)*rx(i/12);this._suave(this.chirrido.g,s*.75,.04),this._suave(this.chirrido2.g,s*s*.5,.04),this._suave(this.chirrido.f,930+i*2.6,.08),this._suave(this.chirrido2.f,1500+i*3.4,.08)}else{for(let e of[this.admision,this.chirrido,this.chirrido2])this._suave(e.g,0);this._suave(this.mGan.gain,0,.12)}this._suave(this.rodadura.g,n?rx(i/90)*.3:0,.1),this._suave(this.viento.g,rx((i-25)/130)**1.6*.6+.012+rx(((e.viento||0)-6)/40)*(n?.1:.22),.15),this._suave(this.viento.f,320+i*6,.15);let s=rx(e.lluvia),c=rx(e.granizo);this._suave(this.lluvia.f,2600+c*1900,.4),this._suave(this.lluvia.g,s*(n?.055:.12)*(1+c*1.4),.4),this._suave(this.gotas.g,s*(n?.42:.12),.4);let l=rx(1-Math.abs(e.hora-13.5)/9);this._suave(this.ciudad.g,.07+l*.13,.5),this.azarCiudad-=t,this.azarCiudad<=0&&this._sucesoLejano(e,l,s)}_sucesoLejano(e,t,n){let{ctx:r}=this,i=r.currentTime+.02,a=Math.random();this.azarCiudad=2+Math.random()*7;let o=r.createStereoPanner();o.pan.value=Math.random()*1.6-.8;let s=s8(r,`lowpass`,1500,.3,o);if(o.connect(this.busVivo),setTimeout(()=>o.disconnect(),6e3),a<.1&&e.hora%1<.12)for(let e=0;e<3;e++)for(let[t,n]of[[1,.04],[2.4,.024],[3.9,.012]])u8(r,s,{f:392*t,t:i+e*1.3,dur:.05,g:n,caida:1.6});else if(a<.2+t*.4){let e=330+Math.random()*160,t=1+Math.floor(Math.random()*3);for(let n=0;n<t;n++)for(let t of[1,1.26])u8(r,s,{f:e*t,t:i+n*.24,dur:.13,g:.018,onda:`sawtooth`,caida:.04})}else if(t>.35&&n<.2)for(let e=0;e<4;e++){let t=2500+Math.random()*1700;u8(r,o,{f:t,hasta:t*(.8+Math.random()*.5),t:i+e*.16,dur:.07,g:.011,caida:.03})}else if(a<.75)for(let e=0;e<2+a*4;e++)u8(r,s,{f:480,hasta:210,t:i+e*.42,dur:.1,g:.04,onda:`sawtooth`,caida:.05});else if(n<.2)for(let e=0;e<9;e++)u8(r,o,{f:4300,t:i+e*.075,dur:.03,g:.006,caida:.015})}_listo(){return this.ctx&&this.ctx.state===`running`}golpe(e){let t=rx(e);if(!this._listo()||t<.03||performance.now()-this.ultimoGolpe<70)return;this.ultimoGolpe=performance.now();let{ctx:n,busEfectos:r,blanco:i}=this,a=n.currentTime;if(u8(n,r,{f:120+50*t,hasta:38,t:a,dur:.12+.16*t,g:.25+.6*t,ataque:.002,caida:.1}),d8(n,i,r,{t:a,dur:.12+.25*t,g:.2+.7*t,f:700+1600*t,hasta:260,q:.7,tipo:`lowpass`}),t>.25)for(let e of[310,523,871,1290])u8(n,r,{f:e*(.9+Math.random()*.2),t:a,dur:.03,g:.07*t,onda:`square`,caida:.1+.25*t});if(t>.6)for(let e=0;e<9;e++)d8(n,i,r,{t:a+.04+Math.random()*.4,dur:.05,g:.16*t,f:4200+Math.random()*3800,q:9})}trueno(e){if(!this._listo())return;let{ctx:t,rosa:n,blanco:r,busVivo:i}=this,a=t.currentTime+e/.343,o=1/(1+e*.7);e<1.6&&d8(t,r,i,{t:a,dur:.35,g:.5*o,f:2400,hasta:300,q:.5,tipo:`lowpass`});let s=5+Math.round(e);for(let e=0;e<s;e++)d8(t,n,i,{t:a+e*(.22+Math.random()*.2),dur:.55,ataque:.06,g:1.5*o*(1-e/(s+2))*(.6+Math.random()*.6),f:420*o+90,hasta:70,q:.6,tipo:`lowpass`})}bocina(e){if(!e){if(!this.pito)return;let{g:e,osc:t}=this.pito,n=this.ctx.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,.018),t.forEach(e=>e.stop(n+.15)),this.pito=null;return}if(this.pito||!this._listo())return;let{ctx:t}=this,n=o8(t,0,this.busEfectos),r=s8(t,`bandpass`,1300,.55,n),i=395*(this.tamano<.7?.55:1),a=[1,1.26].map(e=>{let n=t.createOscillator();return n.type=`sawtooth`,n.frequency.value=i*e,n.connect(r),n.start(),n});n.gain.setTargetAtTime(.3,t.currentTime,.012),this.pito={g:n,osc:a}}sirena(e,t=0){if(!e){if(!this.ulular)return;let{g:e,osc:t}=this.ulular,n=this.ctx.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(0,n,.12),t.forEach(e=>e.stop(n+.8)),this.ulular=null;return}if(!this._listo())return;let{ctx:n}=this;if(!this.ulular){let e=o8(n,0,this.busEfectos),t=s8(n,`lowpass`,3e3,.4,e),r=n.createOscillator(),i=n.createOscillator();r.type=`square`,r.frequency.value=940,i.type=`triangle`,i.frequency.value=.42,i.connect(o8(n,370,r.frequency)),r.connect(o8(n,.5,t)),r.start(),i.start(),this.ulular={g:e,aire:t,osc:[r,i]}}let r=Math.max(0,t);this._suave(this.ulular.g.gain,.62/(1+(r/45)**1.5),.15),this._suave(this.ulular.aire.frequency,500+3200/(1+r/90),.15)}paso(){if(!this._listo())return;let e=this.ctx.currentTime;this.pie^=1,d8(this.ctx,this.blanco,this.busEfectos,{t:e,dur:.06,g:.42,f:this.pie?620:540,q:.9}),d8(this.ctx,this.blanco,this.busEfectos,{t:e+.045,dur:.04,g:.16,f:1900,q:.8})}puerta(){if(!this._listo())return;let{ctx:e,busEfectos:t,blanco:n}=this,r=e.currentTime;d8(e,n,t,{t:r,dur:.02,g:.22,f:2600,q:2}),u8(e,t,{f:135,hasta:52,t:r+.09,dur:.12,g:.55,ataque:.002,caida:.07}),d8(e,n,t,{t:r+.09,dur:.1,g:.4,f:520,q:.8,tipo:`lowpass`}),d8(e,n,t,{t:r+.13,dur:.02,g:.12,f:3100,q:3})}ui(e){if(!this._listo())return;let t={mover:[[660,0,.02,.035]],aceptar:[[523,0,.04,.09],[784,.06,.07,.09]],atras:[[523,0,.04,.08],[392,.06,.06,.08]],info:[[698,0,.08,.08]],exito:[[523,0,.09,.1],[659,.1,.09,.1],[880,.2,.22,.1]],alerta:[[311,0,.11,.13],[294,.16,.16,.13]],dinero:[[1175,0,.03,.08],[1568,.07,.2,.08]]},n=this.ctx.currentTime;for(let[r,i,a,o]of t[e]||t.info)u8(this.ctx,this.busEfectos,{f:r,t:n+i,dur:a,g:o,onda:`triangle`,caida:.07})}radio(e=!0){return typeof e==`string`?this.emisora=Math.max(0,nx.indexOf(e)):e&&(this.emisora=(this.emisora+1)%nx.length),this._sintonizar(),nx[this.emisora]}_sintonizar(){this.musica&&this.musica.sintonizar(this.emisora<C6.length?this.emisora:-1)}volumen(e={}){for(let t in this.vol)Number.isFinite(e[t])&&(this.vol[t]=rx(e[t]));this._volumen()}_volumen(){if(!this.ctx)return;let{general:e,efectos:t,radio:n}=this.vol;this._suave(this.maestro.gain,e**2*1.3,.04),this._suave(this.busEfectos.gain,t**2,.04),this._suave(this.busRadio.gain,n**2*1.4,.04)}},ax=document.getElementById(`lienzo`),ox=document.getElementById(`ui`),sx=1/60,cx=e=>Math.atan2(Math.sin(e),Math.cos(e)),$={dinero:120,vida:100,modo:`auto`,auto:null,pie:null,estadoJuego:`carga`,luces:null,escala:1,trazo:null,destino:null};window.J=$;var lx=matchMedia(`(prefers-reduced-motion: reduce)`);function ux(){let e=innerWidth,t=innerHeight,n=$.ui.opciones.calidad;$.R.setPixelRatio(Math.min(devicePixelRatio,n===`alta`?1.5:1)*(n===`baja`?.75:1)*$.escala),$.R.setSize(e,t,!1),$.C.aspect=e/t,$.C.updateProjectionMatrix()}function dx(){$.son.iniciar(),$.estadoJuego===`inicio`&&($.son.volumen($.ui.opciones.volumen),$.son.radio($.ui.opciones.radio),$.ui.titular(`Quito`,`Recorre la ciudad a tu aire. Pulsa N y te guío a un barrio nuevo`),$.clima.modo===`dinamico`&&$.ui.mensaje($.clima.parte(),{tipo:`info`,ms:9e3})),$.estadoJuego=`juego`,$.entrada.activa=!0,$.entrada.soltar(),$.t=performance.now(),ax.focus()}function fx(){$.estadoJuego=`pausa`,$.entrada.activa=!1,$.entrada.soltar(),$.guardar(),$.ui.pausa(!0)}function px(e,t){let n=$.foco(),r=$.grafo.proyecta(e??n.x,t??n.z,600,e===void 0?n.y:null)||$.grafo.proyecta(-1500,2075,500);$.modo!==`auto`&&($.auto=$.flota.crear(`sedan`,0,0,0,0),$.modo=`auto`,$.gente.l=$.gente.l.filter(e=>e!==$.pie),$.pie=null);let i=$.auto,a=$.grafo.carril(r.a,0);i.x=r.x-r.dz*a,i.z=r.z+r.dx*a,i.y=r.y+.1,i.rumbo=Math.atan2(r.dx,-r.dz),i.vx=i.vz=i.vy=i.giro=0,i.danio=Math.min(i.danio,60),$.cam.r=i.rumbo,$.ciudad.prisa=!0,$.espera=3}$.foco=()=>$.modo===`auto`?$.auto:$.pie,$.camInfo=()=>({x:$.C.position.x,z:$.C.position.z,r:$.C.rotation.y}),$.guardar=()=>{try{let e=$.foco();localStorage.setItem(`quito.partida.v1`,JSON.stringify({dinero:$.dinero,x:e.x,z:e.z,r:e.rumbo,tipo:$.auto?$.auto.tipo:null,color:$.auto?$.auto.color:0,hora:$.cielo.hora,clima:$.clima.guardado()})),$.exp&&$.exp.guardar()}catch{}},$.reaparecer=px,$.arrestado=()=>{$.dinero-=0,$.mis.limpia(),$.ui.titular(`ARRESTADO`,`Sales de la comisaría`),$.vida=100,px(-1330,2010)};function mx(e,t){let n=$.auto;if($.tGolpe=Math.max(0,($.tGolpe||0)-e),n){a3(n,t,e,{roto:n.danio>=100?.22:1,sens:$.sens}),$.espera>0&&(n.gas=n.pedal=0,n.freno=1),n.paso(e,$.suelo,X.mojado.value),n.chocar($.suelo,$.obj,(e,t)=>{$.son.golpe(Math.min(1,.25+t*.02)),e.startsWith(`semaforo`)&&$.mis.delito(.3)});let r=$.mapa.limites,i=Math.max(r[0]+15,Math.min(r[2]-15,n.x)),a=Math.max(r[1]+15,Math.min(r[3]-15,n.z));(i!==n.x||a!==n.z)&&(i!==n.x&&(n.vx=0),a!==n.z&&(n.vz=0),n.x=i,n.z=a,function(){let e=performance.now();e-($.tBorde||-1e9)<9e3||($.tBorde=e,$.ui.mensaje(`Aquí termina la zona modelada. Da la vuelta`,{tipo:`alerta`,ms:4e3}))}())}else{let n=$.pie,r=$.suelo,i=t.py!==void 0&&Math.abs(t.py)>Math.abs(t.y)?t.py:t.y,a=Math.hypot(t.x,i),o=$.cam.r;if(a>.1){let r=o+Math.atan2(t.x,i);n.rumbo+=cx(r-n.rumbo)*Math.min(1,e*11),n.v+=((t.correr?6.2:2.3)*Math.min(1,a)-n.v)*Math.min(1,e*8)}else n.v*=1-Math.min(1,e*9);let s=n.x,c=n.z;n.x+=Math.sin(n.rumbo)*n.v*e,n.z-=Math.cos(n.rumbo)*n.v*e;for(let e=0;e<2;e++){let e=r.chocaMuros(n.x,n.z,.32,n.y+.3);e&&(n.x+=e.nx*e.prof,n.z+=e.nz*e.prof)}$.obj.cerca(n.x,n.z,.3,(e,t,r,i,a,o,s)=>{let c=n.x-i,l=n.z-o,u=Math.hypot(c,l)||.01,d=s+.3-u;d>0&&(n.x+=c/u*d,n.z+=l/u*d)});for(let e of $.flota.l){let t=n.x-e.x,r=n.z-e.z;if(t*t+r*r>90||Math.abs(e.y-n.y)>2)continue;let i=Math.sin(e.rumbo),a=Math.cos(e.rumbo),o=t*i-r*a,s=t*a+r*i,c=e.M.largo/2+.3,l=e.r+.3;if(Math.abs(o)<c&&Math.abs(s)<l){if(e.vel>4&&!($.tGolpe>0)&&($.vida-=e.vel*3.2,$.tGolpe=1,$.son.golpe(.7),$.cam.temblor=.4),l-Math.abs(s)<c-Math.abs(o)){let e=(l-Math.abs(s))*Math.sign(s||1);n.x+=a*e,n.z+=i*e}else{let e=(c-Math.abs(o))*Math.sign(o||1);n.x+=i*e,n.z-=a*e}}}let l=r.en(n.x,n.z,n.y+.5);if(l.tramo){let e=Math.abs(l.lat)-(l.lim-.4),t=r.relieve(n.x,n.z)-l.y;e>0&&(t>.6||t<-1.25)&&(n.x=s,n.z=c)}t.mano&&!n.sv&&!(n.salto>0)&&(n.sv=4.4),(n.sv||n.salto>0)&&(n.sv=(n.sv||0)-12*e,n.salto=Math.max(0,(n.salto||0)+n.sv*e),n.salto===0&&(n.sv=0)),n.vx=Math.sin(n.rumbo)*n.v,n.vz=-Math.cos(n.rumbo)*n.v;let u=Math.floor(n.fase/Math.PI);u!==n.uf&&n.v>.8&&!n.salto&&(n.uf=u,$.son.paso())}let r=$.flota.l;for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++){let i=r[e],a=r[t];if(i.ia===`via`&&a.ia===`via`||i.duerme&&a.duerme)continue;let o=i.x-a.x,s=i.z-a.z;if(o>14||o<-14||s>14||s<-14)continue;let c=v4.entre(i,a);if(c>.8&&($.trafico.golpeado(i),$.trafico.golpeado(a),i===n||a===n)){let e=i===n?a:i;e.tipo===`patrullero`&&c>5?$.mis.delito(.5,`Chocaste a la policía`):e.ia!==`quieto`&&c>7&&$.mis.delito(.35),c>5&&$.gente.asustar(n.x,n.z,18)}}}function hx(e){let t=Math.min(.1,Math.max(.001,(e-$.t)/1e3));$.t=e,_x(t)}var gx=0;function _x(e,t=!0){let n=null;if($.estadoJuego===`juego`){let t=$.simula?{x:0,y:0,cx:0,cy:0,pul:new Set,...$.simula}:$.entrada.leer(),r=t.pul;if(r.has(`Escape`)||r.has(`KeyM`))return fx();if(r.has(`KeyF`)&&function(){if($.modo===`auto`){let e=$.auto;if(e.vel>5)return;let t=Math.cos(e.rumbo),n=Math.sin(e.rumbo),r=e.r+.55,i=e.x-t*r,a=e.z-n*r;$.suelo.chocaMuros(i,a,.3,e.y+.4)&&(i=e.x+t*r,a=e.z+n*r);let o=$.gente.crear(i,e.y+.1,a,e.rumbo,2);o.est=`jugador`,o.fijo=!0,$.pie=o,e.ia=`golpe`,e.abandonado=!0,e.tg=1e9,e.volante=e.gas=0,e.freno=1,$.trafico.autos.push(e),$.auto=null,$.modo=`pie`,$.cam.d=2,$.son.puerta();return}let e=$.pie,t=null,n=4.2;for(let r of $.flota.l){let i=Math.hypot(r.x-e.x,r.z-e.z)-r.r*.6;i<n&&Math.abs(r.y-e.y)<2.5&&r.vel<7&&(n=i,t=r)}if(!t)return;let r=t.ia===`via`||t.ia===`policia`||t.ia===`golpe`&&!t.abandonado;if($.trafico.soltar(t),r){let e=Math.cos(t.rumbo),n=Math.sin(t.rumbo),r=$.gente.crear(t.x-e*(t.r+.8),t.y,t.z-n*(t.r+.8),t.rumbo-1.57);r.est=`huye`,r.t=6,$.gente.asustar(t.x,t.z,14),t.tipo===`patrullero`?$.mis.delito(2,`Robaste un patrullero`):($.trafico.autos.some(e=>/patrullero/.test(e.tipo)&&Math.hypot(e.x-t.x,e.z-t.z)<80)||Math.random()<.35)&&$.mis.delito(1,`Robaste un vehículo`)}$.gente.l.splice($.gente.l.indexOf(e),1),$.pie=null,$.auto=t,t.ia=null,t.freno=0,$.modo=`auto`,$.cam.r=t.rumbo,$.cam.des=0,$.son.puerta(),$.ui.mensaje(t.F.nombre,{tipo:`info`,ms:1800})}(),r.has(`KeyC`)&&$.ui.mensaje(`Cámara: ${$.cam.siguiente()}`,{tipo:`info`,ms:1200}),r.has(`KeyR`)&&$.modo===`auto`&&$.ui.emisora($.son.radio(!0)),r.has(`KeyL`)&&($.luces=!($.luces??X.noche.value>.3)),r.has(`KeyT`)&&px(),r.has(`KeyN`)&&$.exp.guia(),t.bocina!==$.bocina&&($.bocina=t.bocina,$.son.bocina(!!t.bocina&&$.modo===`auto`),t.bocina)){let e=$.foco();$.gente.asustar(e.x,e.z,9)}$.espera=$.espera>0?$.ciudad.listo($.foco().x,$.foco().z,150)?0:$.espera-e:0,$.espera||($.ciudad.prisa=!1),gx+=e;let i=0;for(;gx>=sx&&i<6;)i++,s3($.auto||$.pie),mx(sx,t),gx-=sx;gx>=sx&&(gx=0),n=function(e,t){let n=e&&e.ant;if(!n||Math.abs(n.x-e.x)+Math.abs(n.z-e.z)+Math.abs(n.y-e.y)>4)return null;let r={o:e,real:{},puesto:{}};for(let i of o3){if(e[i]===void 0)continue;r.real[i]=e[i];let a=e[i]-n[i];e[i]=r.puesto[i]=n[i]+(i===`rumbo`?r3(a):a)*t}return r}($.auto||$.pie,gx/sx);let a=$.foco(),o=$.camInfo();if($.trafico.actualizar(e,$.auto,a,o,$.obj,$.pie?[...$.gente.l]:$.gente.l,{x:a.x,z:a.z,y:a.y,vx:a.vx,vz:a.vz,quieto:$.modo===`pie`||a.vel<2}),$.gente.actualizar(e,a,o,$.flota.l,(e,t)=>{e!==$.pie&&t===$.auto&&($.son.golpe(.5),$.mis.delito(1,`Atropellaste a una persona`),$.gente.asustar(e.x,e.z,25))}),$.mis.actualizar(e),$.exp.actualizar(e,a),$.cam.actualizar(e,a,t),$.auto&&$.auto.golpe>.02){let e=$.auto.golpe;$.auto.golpe=0,$.son.golpe(e),$.cam.temblor=e*.6,e>.45&&($.vida-=(e-.45)*28)}for(let e of $.flota.l)e!==$.auto&&(e.golpe=0);$.vida<=0?($.dinero-=0,$.mis.act&&$.mis.fin(!1,`Quedaste fuera de combate`),$.mis.limpia(),$.vida=100,$.auto&&($.auto.danio=0),$.ui.titular(`AL HOSPITAL`,`Ya estás bien`),px(-560,1330)):$.vida<100&&!$.mis.nivel&&($.vida=Math.min(100,$.vida+e*1.2)),yx(e),function(e,t){if($.tn=($.tn||0)-e,$.tn<=0){$.tn=.35;let e=$.grafo.proyecta(t.x,t.z,28,t.y);e&&e.a.nombre&&($.calle=e.a.nombre.replace(/^Avenida /,`Av. `));let n=$.exp.en(t.x,t.z);$.barrio=n?`${n.n}, ${$.exp.pct(n)} % recorrido`:`Quito`,$.mar=$.mis.marcas();let r=null;$.modo===`pie`&&$.flota.l.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<4&&e.vel<7)?r=`Pulsa F para subir`:$.auto&&$.auto.danio>=100?r=`Motor averiado: busca un taller o cambia de auto`:$.mis.ay&&(r=`Vuelve en un vehículo para empezar`,$.mis.ay=0),r!==$.ay&&($.ay=r,$.ui.ayuda(r))}if($.destino&&!$.mis.act&&($.trD=($.trD||0)-e,$.trD<=0)){$.trD=3;let e=$.grafo.ruta(t.x,t.z,$.destino.x,$.destino.z,t.y);$.ui.ruta(e&&e.pts)}let n=$.auto,r=$.est||={};Object.assign(r,{modo:$.modo,pausa:!1,vehiculo:n?n.F.nombre:``,velocidad:n?n.vel*3.6:t.v*3.6,marcha:n?n.vel<.4&&!n.gas?`N`:n.marcha:`N`,rpm:n?n.rpm:0,acelerador:n?Math.abs(n.gas):0,derrape:n?n.derrape:0,vida:Math.max(0,$.vida),danio:n?n.danio:0,dinero:null,busqueda:$.mis.nivel,x:t.x,z:t.z,rumbo:(t.rumbo%(2*Math.PI)+2*Math.PI)%(2*Math.PI),calle:$.calle||``,barrio:$.barrio,hora:$.cielo.hora,lluvia:$.cielo.lluvia,viento:$.cielo.viento,granizo:$.cielo.granizo,temp:$.temp,tiempo:$.clim?$.clima.rotulo($.cielo.hora,$.clim,X.noche.value>.5):``,mision:$.mis.estado(),marcas:$.mar||[],fps:$.md?1/$.md:0}),$.ui.actualizar(r,e),$.son.actualizar(r,e)}(e,a)}else if($.estadoJuego===`inicio`){let t=$.foco();$.giroI=($.giroI||0)+e*.07;let n=$.giroI,r=13*$.suelo.rayo(t.x,t.z,t.x+Math.sin(n)*13,t.z+Math.cos(n)*13,t.y+1.8)-.8,i=$.dI=Math.max(3.6,Math.min(r,($.dI??13)+(13-($.dI??13))*Math.min(1,e*.8))),a=t.x+Math.sin(n)*i,o=t.z+Math.cos(n)*i;$.C.position.set(a,Math.max(t.y+3.2,$.suelo.relieve(a,o)+1.6),o),$.C.lookAt(t.x,t.y+1.3,t.z),$.trafico.actualizar(e,$.auto,t,$.camInfo(),$.obj,$.gente.l,t),$.gente.actualizar(e,t,$.camInfo(),[],()=>{})}if($.estadoJuego===`pausa`&&!$.simula)return;let r=$.foco();$.ciudad.actualizar(r.x,r.z,r.vx||0,r.vz||0),$.obj.actualizar(r.x,r.z,e),$.placas.actualizar(r.x,r.z),$.hitos.actualizar($.C.position),$.flota.dibujar($.C.position,$.auto,e),function(e){let t=$.modo===`auto`&&($.luces??(X.noche.value>.3||$.cielo.lluvia>.6||$.cielo.niebla>.3)),n=$.faros;if(n.intensity=t?90:0,!t)return;let r=Math.sin(e.rumbo),i=-Math.cos(e.rumbo),a=e.M.largo/2;n.position.set(e.x+r*a,e.y+.8,e.z+i*a),n.target.position.set(e.x+r*(a+22),e.y+Math.tan(e.cab)*22-.6,e.z+i*(a+22))}(r),$.cielo.actualizar(r,$.C,vx.set(r.vx||0,0,r.vz||0),e),t&&($.R.render($.escena,$.C),function(e){if($.sinEscala||($.md=($.md??e)*.95+e*.05,$.te=($.te||0)+e,$.te<2.5||document.hidden))return;$.te=0;let t=$.escala;$.md>.037&&t>.6?$.escala=Math.max(.6,t-.1):$.md<.0185&&t<1&&($.escala=Math.min(1,t+.05)),t!==$.escala&&ux()}(e)),function(e){if(e)for(let t in e.real)e.o[t]=e.real[t]+(e.o[t]-e.puesto[t])}(n)}var vx=new U;function yx(e,t=!1){let n=$.cielo,r=$.clima,i=n.hora;$.horaFija?($.diaFijo=($.diaFijo||0)+e/1440,$.diaFijo>=1&&($.diaFijo=0,r.siguienteDia())):(n.hora=(i+e/60)%24,n.hora<i&&r.siguienteDia(),i<6&&n.hora>=6&&r.modo===`dinamico`&&$.ui.mensaje(r.parte(),{tipo:`info`,ms:9e3}));let a=$.clim=r.en(n.hora),o=t?1:1-Math.exp(-e*.3),s=(e,t)=>{n[e]+=(t-n[e])*o};if(s(`lluvia`,C3(a.mm)),a.mm<.05&&n.lluvia<.004&&(n.lluvia=0),s(`nubes`,a.nubes),s(`niebla`,a.niebla),s(`granizo`,a.granizo),s(`viento`,a.viento),$.temp=t?a.temp:$.temp+(a.temp-$.temp)*o,$.tRayo=($.tRayo??8)-e*+(a.tormenta>.3),$.tRayo<=0&&n.lluvia>.3){$.tRayo=9+Math.random()*22;let e=.5+Math.random()**1.5*5;lx.matches||n.relampago(1.1/(.8+e)),$.son.trueno(e)}$.trafico.cuidado=1-.22*Math.max(n.lluvia,n.niebla),$.gente.lluvia=n.lluvia,$.flota.penumbra=Math.max(n.niebla,n.lluvia>.5?.5:0)}$.tic=_x,addEventListener(`visibilitychange`,()=>{document.hidden&&$.estadoJuego===`juego`&&!$.simula&&fx()}),addEventListener(`beforeunload`,()=>{$.estadoJuego!==`carga`&&$.guardar()}),async function(){let e=$.mapa=await h0(`ciudad/mapa.json`),t,n=$.ui=new r8(ox,e,{alCambiarOpcion:(e,t)=>function(e,t){if($.cielo){if(e===`distancia`)$.ciudad.radio=t,$.obj.radioArbol=Math.min(520,t*.75);else if(e===`sombras`)$.cielo.sombras(t);else if(e===`trafico`)$.trafico.densidad=t*1.4,$.gente.densidad=.3+t;else if(e===`hora`)t!==`dinamica`&&($.cielo.hora=t),$.horaFija=t!==`dinamica`;else if(e===`clima`)$.clima.modo=t;else if(e===`epoca`)$.clima.ponEpoca(t);else if(e===`volumen`)$.son.volumen(t);else if(e===`radio`)$.son.radio(t);else if(e===`sensibilidad`)$.sens=t;else if(e===`raton`)$.cam.sens=t;else if(e===`camara`)$.cam.modo={cercana:0,media:0,lejana:1,interior:2}[t],$.cam.extra=+(t===`media`);else if(e===`calidad`){let e=$.cielo.sol.shadow,n=t===`alta`?2048:t===`media`?1536:1024;e.mapSize.x!==n&&(e.mapSize.set(n,n),e.map&&=(e.map.dispose(),null)),ux(),$.calidad0&&$.calidad0!==t&&$.ui.mensaje(`Las texturas nuevas se cargan al reiniciar el juego`,{tipo:`info`,ms:4e3}),$.calidad0=$.calidad0||t}}}(e,t),alEmpezar:()=>dx(),alReanudar:()=>dx(),alPonerDestino:e=>{$.destino=e,$.trD=0,!e&&!$.mis.act&&($.trazo=null)},alReaparecer:()=>px(),alBarrio:(e,t)=>{let n=$.exp.B.find(t=>t.i===e);if(n){if(t){let e=$.exp.llegada(n);$.ui.irA(null),px(e.x,e.z)}else $.exp.guia(n)}},alListar:()=>$.exp.lista()});t=n.opciones,n.carga(.02,`Trazando las calles`);let r=$.son=new ix;ox.addEventListener(`interfaz:sonido`,e=>r.ui(e.detail));let i=$.R=new d0({canvas:ax,antialias:t.calidad!==`baja`,powerPreference:`high-performance`});i.shadowMap.enabled=!0,i.shadowMap.type=1,i.toneMapping=4,i.toneMappingExposure=1.02,i.info.autoReset=!0,ax.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),n.mensaje(`La gráfica se reinició. Recarga la página para seguir.`,{tipo:`alerta`,ms:2e4})});let a=$.escena=new vi,o=$.C=new hf(62,1,.25,3e4);o.rotation.order=`YXZ`;let s=$.suelo=await new y0().cargar();n.carga(.08,`Levantando el relieve`);let c=await h0(`ciudad/trafico.json`),l=$.grafo=new f4(c);await hv(i,t.calidad,Math.min(t.calidad===`alta`?8:4,i.capabilities.getMaxAnisotropy()),e=>n.carga(.08+e*.3,`Pintando fachadas`));let u=$.obj=new o4(a,s),d=$.ciudad=new E0(a,s,u,function(){let e=S0(new vu,{vp:`attribute float capa; uniform sampler2D ranura; varying float vCapa, vRan; varying vec3 vP, vNw; varying vec2 vLo;`,v:`vCapa=capa; vP=(modelMatrix*vec4(transformed,1.)).xyz; vNw=normal; vLo=transformed.xz*.01; vRan=texelFetch(ranura,ivec2(floor(modelMatrix[3].xz/256.+.5))+ivec2(13,15),0).r*255.;`,fp:`uniform highp sampler2DArray sueC, sueN, marcoT, marcoD; uniform highp usampler2DArray marcoI; uniform sampler2D desg, ruido; varying float vCapa, vRan; varying vec3 vP, vNw; varying vec2 vLo;
      vec3 Tw, Bw; vec2 uvS, gx, gy; float capaS, brillo, fuN, charco;
      float h1(float n){ return fract(sin(n)*43758.5453); } vec2 h2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
      float escS(float c){ return c<1.5?4.: c<2.5?2.6: c<3.5?4.: c<4.5?6.: c<5.5?3.5: c<6.5?2.8: c<7.5?3.: c<8.5?9.: c<11.5?5.: c<12.5?2.4:5.; }
      void tramo(uint k,int sl,inout float m,inout vec4 A,inout vec4 B,inout int j){ if(k==0u) return; int i=int(k)-1; vec4 a=texelFetch(marcoT,ivec3(i,0,sl),0), b=texelFetch(marcoT,ivec3(i,1,sl),0); vec2 q=vLo-a.xy; float al=dot(q,a.zw), la=q.y*a.z-q.x*a.w, d=length(vec2(max(max(-al,al-b.x),0.),la))-b.y; if(d<m){ m=d; A=a; B=vec4(al+b.z,la,b.y,b.w); j=i; } }`,mapa:`capaS=floor(vCapa+.5); vec3 nw=normalize(vNw); bool pared=abs(nw.y)<.5, hex=capaS>11.5&&capaS<12.5, via=capaS<2.5||hex; float dc=length(vP-cameraPosition); vec2 px=dFdx(vP.xz), py=dFdy(vP.xz); vec3 Tp=normalize(vec3(nw.z,0.,-nw.x)+vec3(1e-5,0.,0.)); vec2 uw=vec2(dot(vP,Tp),vP.y), wx=dFdx(uw), wy=dFdy(uw);
      vec4 rz=texture(ruido,vP.xz/90.); vec2 um; if(pared){ Tw=Tp; Bw=vec3(0.,1.,0.); um=uw; gx=wx; gy=wy; } else { Tw=vec3(1.,0.,0.); Bw=vec3(0.,0.,-1.); um=vec2(vP.x,-vP.z); gx=vec2(px.x,-px.y); gy=vec2(py.x,-py.y); }
      if(capaS==7.&&!pared){ Tw=vec3(.6756,0.,-.7373); Bw=vec3(-.7373,0.,-.6756); um=vec2(dot(vP,Tw),dot(vP,Bw)); gx=vec2(dot(px,Tw.xz),dot(px,Bw.xz)); gy=vec2(dot(py,Tw.xz),dot(py,Bw.xz)); }   // losas de plaza giradas como las calles del Centro
      float de=2., dp=3., hay=0., libre=0., cruce=99., sem=.5; vec4 mz=vec4(0.); vec2 tx_=gx, ty_=gy;
      if(vRan>.5&&dc<170.&&capaS<9.5||vRan>.5&&dc<170.&&capaS>11.5){ int sl=int(vRan-.5); vec2 dd=textureLod(marcoD,vec3((vLo+1.)/258.,float(sl)),0.).rg; de=dd.r*4.-2.; dp=dd.g*3.;
        uvec2 k=texelFetch(marcoI,ivec3(clamp(ivec2(floor(vLo)),ivec2(0),ivec2(255)),sl),0).xy;
        if(k.x>0u&&(capaS<4.5||hex)){ float m=1e9; vec4 A=vec4(0.); int j=0; tramo(k.x,sl,m,A,mz,j); tramo(k.y,sl,m,A,mz,j); vec4 c=texelFetch(marcoT,ivec3(j,2,sl),0); hay=1.; sem=c.z; cruce=min(mz.x-c.x,c.y-mz.x); libre=clamp(cruce/6.,0.,1.);
          vec3 T=vec3(-A.w,0.,A.z), B=vec3(A.z,0.,A.w); tx_=vec2(dot(px,T.xz),dot(px,B.xz)); ty_=vec2(dot(py,T.xz),dot(py,B.xz));
          if(!pared&&capaS>1.5){ um=vec2(via?mz.y:mz.y-sign(mz.y)*mz.z,mz.x); Tw=T; Bw=B; gx=tx_; gy=ty_; } } }
      float e=escS(capaS), tono=1.; bool bord=capaS==3.&&(pared||de<.175&&hay>.5); uvS=um/e;
      if(bord) uvS=pared?vec2(um.x/4.,.04+fract(vP.y)*.045):vec2(.04+max(de,0.)*.25,mz.x/4.);
      else if(capaS==3.){ vec2 id=floor(um), h=h2(id+floor(sem*97.)), k=floor(h*4.); if(k.x==2.&&k.y==2.&&fract(h.x*91.7)>.35) k.x=3.; uvS=(um-id+k)/4.; tono=.92+.16*fract(h.x*7.3+h.y); }
      else if(capaS==4.){ vec2 id=floor(um/3.), h=h2(id+floor(sem*97.)); uvS=(um/3.-id+floor(h*2.))/2.; tono=.93+.14*fract(h.x*7.3+h.y); }
      gx/=e; gy/=e; vec3 co=textureGrad(sueC,vec3(uvS,capaS),gx,gy).rgb*tono; fuN=.85; float seco=capaS<1.5?.05:.02;
      if(capaS==5.||capaS==6.){ mat2 g2=mat2(.289,.229,-.229,.289); co=mix(co,textureGrad(sueC,vec3(g2*uvS+.3,capaS),g2*gx,g2*gy).rgb,.30+.40*smoothstep(.42,.58,rz.z)); co*=.72+.56*rz.x; co=mix(co,co*vec3(1.35,1.12,.72),smoothstep(.45,.72,rz.y)*.65); co*=.86+.28*rz.w; }
      else co*=.86+.28*rz.y;
      float cerca=1.-smoothstep(105.,165.,dc);
      if(hay>.5&&via&&de<.05){
        float s=mz.x, t=mz.y, hw=mz.z, ca=mz.w, q=(fract((t+hw)/ca)-.5)*ca, ro=exp(-pow((abs(q)-.78)/.27,2.)), oil=exp(-q*q/.2), f=cerca*libre*(.35+1.1*rz.y); vec4 d=textureGrad(desg,vec2(t,s)/8.+sem*vec2(3.7,1.3),tx_/8.,ty_/8.);
        if(capaS<1.5){ co*=mix(1.,.80+.42*sem,cerca*libre);
          float z=floor(s/17.), hh=h1(z*12.99+sem*78.2+sign(t)*3.1); if(hh<.36){ float an=.7+1.3*h1(hh*17.3), lar=1.6+6.5*h1(hh*91.7); vec2 r=abs(vec2(t-sign(t)*hw*(.22+.5*h1(hh*33.)),s-(z+.5)*17.-(h1(hh*53.1)-.5)*8.))-vec2(an,lar)*.5; float m=max(r.x,r.y)+(d.a-.5)*.05, w=.012+dc*.0012; co=mix(co,co*(h1(hh*7.)<.75?.66:1.14),(1.-smoothstep(-w,w,m))*.9*cerca); co*=1.-.40*(1.-smoothstep(.008,.016+w,abs(m)))*cerca; fuN*=m<0.?.6:1.; }
          float gr=d.r*smoothstep(.47,.66,rz.z+(capaS<.5?-.05:.03)); co*=1.-.55*gr*cerca; float se=d.g*step(.62,h1(floor(s/31.)+sem*91.)); co=mix(co,vec3(.02),.72*se*cerca); co*=1.-.30*d.b*(.35+.65*oil)*cerca; co*=1.+(.09*ro-.17*oil)*f; seco+=.035*ro*f+.05*se; }
        else { co*=1.+(.10*ro-.13*oil)*f; co*=1.-.22*d.b*cerca; }
        float cu=smoothstep(-.75,-.02,de)*cerca; co=mix(co,vec3(.17,.15,.125)*(.55+.9*d.a),cu*.55*smoothstep(.25,.75,d.a*.6+rz.z*.5)); co*=1.-.34*exp(min(de,0.)*11.)*cerca; }
      if(bord){ co=co*1.04; float lado=sign(mz.y), am=step(h1(floor(sem*911.)+lado*7.),.62)*(1.-smoothstep(9.,9.15,cruce))*hay*step(-1.5,cruce); float gas=smoothstep(.30,.52,texture(desg,vec2(um.x+um.y,vP.y*3.+vP.x)*.35).a+.12*rz.z); co=mix(co,vec3(.60,.39,.03)*(.75+.5*rz.z),am*gas*.88); if(!pared) co*=1.-.5*smoothstep(.150,.170,de)*cerca; else co*=.92; }
      else if(!via&&hay>.5&&capaS==3.) co*=1.-.16*exp(-max(de-.17,0.)*7.)*cerca;
      if(!pared){ float b=exp(-dp*2.6)*cerca; co=mix(co,co*vec3(.70,.64,.55),clamp(b*1.4*(.35+rz.z),0.,1.)); co*=1.-.40*b; }
      charco=0.; bool duro=capaS<4.5||capaS==7.||capaS>11.5; if(mojado>.01&&duro&&!pared){ vec4 r2=texture(ruido,vP.xz/31.+.37); charco=smoothstep(0.,.022,r2.x*.6+r2.w*.4+(via&&hay>.5?.13*smoothstep(-1.2,-.1,de):0.)-mix(.86,.60,smoothstep(.9960,.9994,nw.y)))*mojado*cerca; fuN*=1.-.93*charco; co*=1.-.28*charco; }   // charcos solo en lo llano y junto al bordillo
      brillo=mojado*(duro?.34:.08); brillo=mix(brillo,1.,charco); if(capaS==10.) brillo=1.; co*=1.-.42*mojado*(capaS>9.5&&capaS<11.5?0.:1.); brillo=max(brillo,seco); diffuseColor.rgb*=co;`,normal:`{ vec2 t=(textureGrad(sueN,vec3(uvS,capaS),gx,gy).xy*2.-1.)*fuN*(1.-mojado*.5*step(capaS,4.5)); if(bord) t*=.6; if(capaS==10.){ vec2 o1=texture(ruido,vP.xz/13.+tiempo*vec2(.010,.006)).xy-.5, o2=texture(ruido,vP.zx/5.1-tiempo*vec2(.013,-.009)).zw-.5, o3=texture(ruido,vP.xz/1.9+tiempo*vec2(-.03,.02)).wx-.5; float dc=length(vP-cameraPosition); t=(o1*.10+o2*.16+o3*.30*exp(-dc*.03))*.55/(1.+dc*.012); }
      vec3 n2=normalize(Tw*t.x+Bw*t.y+nw*sqrt(max(.12,1.-dot(t,t)))); normal=normalize((viewMatrix*vec4(n2,0.)).xyz); }`,emite:`if(capaS==11.) totalEmissiveRadiance+=vec3(1.,.88,.62)*1.5; if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,nw)*noche*(1.+mojado)*1.5;`,fin:`{ vec3 vd=normalize(vP-cameraPosition); vec3 nn=normalize(mix(nw,normalize((vec4(normal,0.)*viewMatrix).xyz),capaS==10.?1.:.25)); float f=pow(1.-max(dot(-vd,nn),0.),4.5); vec3 rf=reflect(vd,nn); outgoingLight=mix(outgoingLight,cieloEn(rf)*(capaS==10.?1.:mix(.26,.95,smoothstep(.06,.52,rf.y))),clamp(brillo*(.045+.86*f),0.,.92)); }`},`suelo3`),t=e=>{let t=S0(new vu,{vp:`attribute float capa, semilla; attribute vec2 uvf; attribute vec4 tinte; uniform vec3 corte; uniform float esCerca; varying float vCapa, vSem, vIx; varying vec2 vUvf; varying vec3 vTin, vP, vNw;`,v:`vCapa=capa; vIx=corte.z<.5?capa:esCerca>.5?capa-corte.x:capa<corte.x?capa:capa-corte.y; vSem=semilla; vUvf=uvf/512.; vTin=tinte.rgb; vP=(modelMatrix*vec4(transformed,1.)).xyz; vNw=normal;`,fp:`uniform highp sampler2DArray facC, facN; uniform sampler2D ruido; varying float vCapa, vSem, vIx; varying vec2 vUvf; varying vec3 vTin, vP, vNw; float vid; vec2 nm; float capaF; vec3 nwF, TF;`,mapa:`capaF=floor(vCapa+.5); vec3 uvc=vec3(vUvf,floor(vIx+.5)); vec4 tx=texture(facC,uvc); nm=texture(facN,uvc).rg*2.-1.; vid=clamp(1.-2.*tx.a,0.,1.); vec3 tn=vTin*vTin*(.305306011*vTin+.682171111)+vTin*.012522878;
        nwF=normalize(vNw); TF=abs(nwF.y)>.97?vec3(1.,0.,0.):normalize(vec3(nwF.z,0.,-nwF.x)); bool techo=capaF>21.5; vec4 rz=texture(ruido,techo?vP.xz/53.:vec2(dot(vP,TF),vP.y*1.6)/41.+vSem*.137);
        if(capaF==22.){ float ed=fract(vSem*7.13); tn=mix(vec3(.47,.355,.30),vec3(.33,.30,.26),ed*ed)*(.82+.36*fract(vSem*3.71)); tn=mix(tn,tn*vec3(.62,.70,.60),smoothstep(.50,.85,rz.x*.55+rz.w*.35+ed*.25)*.75); }   // teja: barro que envejece, con musgo
        vec3 co=tx.rgb*mix(vec3(1.),tn,techo?1.:clamp(2.*tx.a-1.,0.,1.))*1.04; co*=mix(techo?.78+.44*rz.y:.87+.26*rz.y,1.,vid);
        if(capaF>16.5&&capaF<21.5){ float al=fract(vUvf.y*4.)*3.2; co*=mix(vec3(.60,.55,.48),vec3(1.),smoothstep(-.10,.85,al+(rz.z-.5)*.9)); } diffuseColor.rgb*=co;`,normal:`{ vec3 B=abs(nwF.y)>.97?vec3(0.,0.,-1.):normalize(cross(nwF,TF)); vec2 t=nm; if(capaF==22.) t.x=-t.x; normal=normalize((viewMatrix*vec4(normalize(TF*t.x+B*t.y+nwF*sqrt(max(.15,1.-dot(t,t)))),0.)).xyz); }`,emite:`if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,nwF)*noche*1.25; if(noche>.01&&vid>.3){ vec2 id=floor(vUvf*4.)+vec2(vSem*3.7,capaF); float h=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453); float on=step(h,capaF>16.5?.55:.34); vec3 lz=mix(vec3(1.,.72,.38),vec3(.85,.93,1.),step(.72,fract(h*17.))); totalEmissiveRadiance+=lz*on*vid*noche*(.35+.65*fract(h*91.))*max(tx.g,.25)*1.5; }`,fin:`if(vid>.05){ vec3 vd=normalize(vP-cameraPosition); vec3 nn=normalize((vec4(normal,0.)*viewMatrix).xyz); float f=.16+.84*pow(1.-max(dot(-vd,nn),0.),3.); outgoingLight=mix(outgoingLight,cieloEn(reflect(vd,nn)),vid*f*(capaF>16.5?.38:.8)); }`},`fachada2`),n=t.onBeforeCompile;return t.onBeforeCompile=t=>{n(t),t.fragmentShader=t.fragmentShader.replace(`#include <lights_fragment_begin>`,J.lights_fragment_begin.replaceAll(`directionalLightShadow.shadowBias`,`(directionalLightShadow.shadowBias-4.8e-4)`)),t.vertexShader=t.vertexShader.replace(`#include <shadowmap_vertex>`,J.shadowmap_vertex.replaceAll(`directionalLightShadows[ i ].shadowNormalBias`,`(directionalLightShadows[ i ].shadowNormalBias+.09)`)),t.uniforms.esCerca={value:+!!e},e&&(t.uniforms.facC=X.facCg,t.uniforms.facN=X.facNg)},t},n=t(!1),r=t(!0);n.shadowSide=r.shadowSide=2;let i=S0(new vu({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{vp:`attribute float capa; varying float vCapa; varying vec3 vP;`,v:`vCapa=capa; vP=(modelMatrix*vec4(transformed,1.)).xyz;`,fp:`uniform highp sampler2DArray sueC; uniform sampler2D ruido, desg; varying float vCapa; varying vec3 vP;`,mapa:`vec3 as=texture(sueC,vec3(vP.x*.25,-vP.z*.25,0.)).rgb; float w=texture(desg,vP.xz*.17).a, z=texture(ruido,vP.xz/90.).z; float g=smoothstep(.16,.36,w*.75+z*.35-as.g*1.1); if(g<.12) discard; diffuseColor.rgb=mix(as*.9,mix(vec3(.66),vec3(.72,.43,.035),step(.5,vCapa))*(.72+.5*w),g*.94)*(1.-.3*mojado);`,emite:`if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,vec3(0.,1.,0.))*noche*1.4;`},`marcas2`);return i.normalMap=null,{suelo:e,fach:n,fachG:r,marcas:i,tapas:S0(new vu({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,alphaTest:.45}),{vp:`attribute float capa; varying vec2 vAt; varying vec3 vP;`,v:`{ float q=floor(capa*.25+.01), e=capa-4.*q; vec2 c=vec2(e>.5&&e<2.5?1.:0.,e>1.5?1.:0.)*.97+.015; vAt=vec2((mod(q,4.)+c.x)*.25,1.-(floor(q*.25)+1.-c.y)*.25); } vP=(modelMatrix*vec4(transformed,1.)).xyz;`,fp:`uniform sampler2D detal; varying vec2 vAt; varying vec3 vP;`,mapa:`diffuseColor=texture(detal,vAt); diffuseColor.rgb*=1.-.35*mojado;`,emite:`if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,vec3(0.,1.,0.))*noche*1.4;`},`tapas`),lejana:S0(new vu({flatShading:!0}),{vp:`uniform sampler2D cargadas; attribute float tes; attribute vec4 tinte; varying vec3 vTin; varying float vSem; varying vec3 vP;`,v:`vTin=tinte.rgb; vSem=tinte.a; vP=(modelMatrix*vec4(transformed,1.)).xyz;`,proy:`int tt=int(tes+.5); if(texelFetch(cargadas,ivec2(tt%25,tt/25),0).r>.5) gl_Position=vec4(2.,2.,2.,1.);`,fp:`varying vec3 vTin; varying float vSem; varying vec3 vP;`,mapa:`vec3 tn=vTin*vTin; float pis=.82+.18*step(.45,fract(vP.y/3.2)); diffuseColor.rgb*=tn*(vSem>.998?1.:pis);`,emite:`if(noche>.01&&vSem<.998){ vec2 id=floor(vec2(vP.x+vP.z,vP.y)/vec2(3.5,3.2)); float h=fract(sin(dot(id,vec2(12.9898,78.233))+vSem*31.)*43758.5453); totalEmissiveRadiance+=mix(vec3(1.,.7,.36),vec3(.9,.95,1.),step(.75,fract(h*13.)))*step(h,.2)*noche*.55; }`},`lejana`),aereo:S0(new vu,{vp:`uniform sampler2D cargadas; varying vec3 vP;`,v:`vP=(modelMatrix*vec4(transformed,1.)).xyz;`,fp:`uniform sampler2D cargadas, aerea; varying vec3 vP;`,mapa:`ivec2 tt=ivec2(floor(vP.xz/256.))+ivec2(13,15); if(tt.x>=0&&tt.y>=0&&tt.x<25&&tt.y<30&&texelFetch(cargadas,tt,0).r>.5) discard; vec2 ua=(vP.xz+vec2(3328.,3840.))/vec2(6400.,7680.); diffuseColor.rgb*=texture(aerea,vec2(ua.x,1.-ua.y)).rgb;`},`aereo`),monte:S0(new vu,{vp:`varying vec3 vP, vNw;`,v:`vP=transformed; vNw=normal;`,fp:`varying vec3 vP, vNw; float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); } float urb;`,mapa:`{ float h=vP.y, pn=normalize(vNw).y, r=ru(vP.xz*.004)*.5+ru(vP.xz*.017)*.3+ru(vP.xz*.06)*.2; vec3 bosque=vec3(.075,.105,.045), pasto=vec3(.17,.19,.075), paramo=vec3(.24,.2,.1), roca=vec3(.17,.155,.145);
      vec3 c=mix(bosque,pasto,smoothstep(.35,.65,r)); c=mix(c,paramo,smoothstep(650.,1050.,h+r*200.)); c=mix(c,roca,smoothstep(1350.,1700.,h+r*250.)); c=mix(c,roca,smoothstep(.8,.62,pn)*.55);
      urb=smoothstep(190.,60.,h+r*110.)*smoothstep(.9,.97,pn)*smoothstep(-650.,-250.,h)*smoothstep(16000.,9000.,abs(vP.x)+abs(vP.z)*.35); float q=hs(floor(vP.xz/26.)); vec3 ciu=mix(vec3(.3,.27,.25),vec3(.5,.36,.29),q)*(.65+.6*hs(floor(vP.xz/9.))); c=mix(c,ciu,urb*(.45+.5*step(.25,q))); diffuseColor.rgb=c; }`,emite:`if(noche>.01){ float l=step(.9,hs(floor(vP.xz/15.))); totalEmissiveRadiance+=vec3(1.,.72,.4)*l*urb*noche*.6; }`},`monte`),cable:new tl({color:1447963,transparent:!0,opacity:.75})}}());await d.vistaLejana(),n.carga(.42,`Plantando árboles y semáforos`),await u.cargar(c.tipos,e=>n.carga(.42+e*.12)),$.placas=new s4(a,u),await $.placas.cargar(),await($.hitos=new l4(a,s)).cargar(i,e.hitos,e=>n.carga(.54+e*.14,`Subiendo la Virgen al Panecillo`));let f=$.flota=new g4(a);await f.cargar(e=>n.carga(.68+e*.1,`Encendiendo motores`));let p=$.gente=new n3(a,l,s);await p.cargar(e=>n.carga(.78+e*.05,`Despertando a la gente`)),$.cielo=new yv(a,t.sombras),$.clima=new S3,$.trafico=new w4(f,l,s),$.entrada=new c3(ax),$.cam=new l3(o,s),$.mis=new w3($),$.exp=new d4($),n.mapaGrande.recorrido=$.exp.trazo,$.faros=new _f(0xfff0d0,0,62,.52,.55,1.1),$.faros.castShadow=!1,a.add($.faros,$.faros.target),$.trafico.alPitar=e=>{let t=$.foco();Math.hypot(e.x-t.x,e.z-t.z)<45&&(r.bocina(!0),setTimeout(()=>{$.bocina||r.bocina(!1)},260))},function(){let e=null;try{e=JSON.parse(localStorage.getItem(`quito.partida.v1`))}catch{}let t=$.grafo.proyecta(e?e.x:-1500,e?e.z:2075,200)||$.grafo.proyecta(-1500,2075,500),n=Math.atan2(t.dx,-t.dz),r=$.grafo.carril(t.a,0);$.auto=$.flota.crear(e&&p4[e.tipo]?e.tipo:`sedan`,t.x-t.dz*r,t.y,t.z+t.dx*r,n,e&&e.color?e.color:9182240),e&&($.dinero=e.dinero||120,$.cielo.hora=e.hora||9.5,$.clima.lee(e.clima)),$.cam.r=n}(),n.aplicarOpciones(),yx(0,!0),ux(),addEventListener(`resize`,ux),d.prisa=!0;let m=$.foco();for(;!d.listo(m.x,m.z,300);)d.actualizar(m.x,m.z),n.carga(.84+.14*Math.min(1,d.t.size/14),`Acercándonos a la Plaza Grande`),await new Promise(e=>setTimeout(e,16));$.trafico.inicio=p.inicio=!0;for(let e=0;e<50;e++)$.trafico.actualizar(.05,$.auto,m,null,u,p.l,m),p.actualizar(.05,m,null,[],()=>{});$.trafico.inicio=p.inicio=!1,d.prisa=!1,function(){let e=$.auto;for(let t=0;t<40;t++)e.paso(sx,$.suelo,0);e.vx=e.vz=e.giro=0}(),$.estadoJuego=`inicio`,$.t=performance.now(),n.mostrarInicio(),i.setAnimationLoop(hx)}().catch(e=>{console.error(e),$.ui&&$.ui.carga(0,`No se pudo cargar la ciudad. Recarga la página; si sigue igual, abre el juego con Jugar.bat.`)});