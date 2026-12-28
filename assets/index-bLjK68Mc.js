(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ds=`attached`,mu=1e3,hu=1001,xu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,P=33778,te=33779,F=35840,I=35841,ne=35842,L=35843,re=36196,ie=37492,ae=37496,oe=37488,se=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,et=36283,tt=36284,nt=36285,rt=36286,it=2201,at=2202,ot=2300,R=2301,st=2302,ct=2303,lt=2400,z=2401,ut=2402,B=2500,dt=2501,ft=3200,pt=`srgb`,mt=`srgb-linear`,ht=`linear`,gt=`srgb`,_t=7680,vt=7682,yt=5386,bt=35044,xt=35048,St=`300 es`,Ct=2e3;function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Tt={};function Et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function en(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in Tt||(Tt[t]=!0,V(...e))}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=1234567,sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log2(e))}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var gn={DEG2RAD:sn,RAD2DEG:cn,generateUUID:ln,clamp:U,euclideanModulo:un,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:dn,damp:function(e,t,n,r){return dn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(un(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(on=e);let t=on+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*sn},radToDeg:function(e){return e*cn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:fn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:hn,denormalize:mn},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vn.copy(this).projectOnVector(e),this.sub(vn)}reflect(e){return this.sub(vn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vn=new G,yn=new _n,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new K,xn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=wt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new G,or=class e extends rn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=hu,i=hu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=ln(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mu:e.x-=Math.floor(e.x);break;case hu:e.x=e.x<0?0:1;break;case xu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mu:e.y-=Math.floor(e.y);break;case hu:e.y=e.y<0?0:1;break;case xu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=hu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends lr{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ur(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},fr=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=hu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new G,mr=new q,hr=new G(0,0,0),gr=new G(1,1,1),_r=new G,vr=new G,yr=new G,br=new q,xr=new _n,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new G,Er=new _n,ei=new q,ti=new G,ni=new G,ri=new G,ii=new _n,ai=new G(1,0,0),oi=new G(0,1,0),si=new G(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=!0,pi=!0,mi=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Sr,r=new _n,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=fi,this.matrixWorldAutoUpdate=pi,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi=e}};mi.DEFAULT_UP=new G(0,1,0);var hi=class extends mi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=un(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=vi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Cn.workingToColorSpace(Si.copy(this),e),Math.round(U(Si.r*255,0,255))*65536+Math.round(U(Si.g*255,0,255))*256+Math.round(U(Si.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=pt){Cn.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi),yi.s===0&&(yi.h=bi.h),bi.s===0&&(bi.h=yi.h);let n=dn(yi.h,bi.h,t),r=dn(yi.s,bi.s,t),i=dn(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new J;J.NAMES=vi;var Ci=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new J(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends mi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new G,Ei=new G,ea=new G,ta=new G,na=new G,ra=new G,ia=new G,aa=new G,oa=new G,sa=new G,ca=new sr,la=new sr,ua=new sr,da=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),ea.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(ea),c=Ei.dot(Ei),l=Ei.dot(ea),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ta)!==null&&ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ta)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ta.x),s.addScaledVector(a,ta.y),s.addScaledVector(o,ta.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ca.setScalar(0),la.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),la.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ca,i.x),a.addScaledVector(la,i.y),a.addScaledVector(ua,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;na.subVectors(r,n),ra.subVectors(i,n),aa.subVectors(e,n);let s=na.dot(aa),c=ra.dot(aa);if(s<=0&&c<=0)return t.copy(n);oa.subVectors(e,r);let l=na.dot(oa),u=ra.dot(oa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(na,a);sa.subVectors(e,i);let f=na.dot(sa),p=ra.dot(sa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ra,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ia.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ia,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(na,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fa=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ma.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ma.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ma.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ma):ma.fromBufferAttribute(r,t),ma.applyMatrix4(e.matrixWorld),this.expandByPoint(ma);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ma),ma.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),Ca.subVectors(this.max,Sa),ga.subVectors(e.a,Sa),_a.subVectors(e.b,Sa),va.subVectors(e.c,Sa),!eo(Ea,ga,_a,va,Ca)))return!1;ya.subVectors(_a,ga),ba.subVectors(va,_a),xa.subVectors(ga,va);let t=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-xa.z,xa.y,ya.z,0,-ya.x,ba.z,0,-ba.x,xa.z,0,-xa.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-xa.y,xa.x,0];return eo(t,ga,_a,va,Ca)?(wa.crossVectors(ya,ba),t=[wa.x,wa.y,wa.z],eo(t,ga,_a,va,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ma).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ma).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pa=[new G,new G,new G,new G,new G,new G,new G,new G],ma=new G,ha=new fa,ga=new G,_a=new G,va=new G,ya=new G,ba=new G,xa=new G,Sa=new G,Ca=new G,wa=new G,Ta=new G,Ea=[1,0,0,0,1,0,0,0,1];function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ta.fromArray(e,a);let o=i.x*Math.abs(Ta.x)+i.y*Math.abs(Ta.y)+i.z*Math.abs(Ta.z),s=t.dot(Ta),c=n.dot(Ta),l=r.dot(Ta);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new G,no=new W,ro=0,io=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Int8Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint8Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},co=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=new fa,uo=new G,fo=new G,po=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fo)),this.expandByPoint(uo.copy(e.center).sub(fo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mo=0,ho=new q,go=new mi,_o=new G,vo=new fa,yo=new fa,bo=new G,xo=new G,So=new G,Co=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?co:so)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(this.boundingBox.min,vo.min),So.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(xo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(vo.min,yo.min),So.addVectors(vo.max,yo.max),vo.expandByPoint(xo),vo.expandByPoint(So)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=To(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=To(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function To(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ln()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Eo=new G,es=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix4(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyNormalMatrix(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.transformDirection(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Et(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new io(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Et(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.round(e*t)}},ts=new G,ns=new G,rs=new K,is=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ts.subVectors(n,t).cross(ns.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ts),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rs.getNormalMatrix(e),r=this.coplanarPoint(ts).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},as=0,os=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new is().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ss=new G,cs=new G,ls=new G,us=new G,e=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cs.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),us.copy(this.origin).sub(cs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ls),o=us.dot(this.direction),s=-us.dot(ls),c=us.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cs).addScaledVector(ls,d),f}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),r=ss.dot(ss)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,F=T-N*D,I=E-P*D,ne=O-N*A,L=k-P*A,re=j-N*M,ie=ee-P*M,ae=re*L-ie*ne,oe=F*ie-I*re,se=ne*I-L*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fs=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ps=new q,ms=new e,hs=new po,gs=new G,_s=new G,vs=new G,ys=new G,bs=new G,xs=new G,Ss=new G,Cs=new W,ws=new W,Ts=new W,Es=new sr,ec=new sr,tc=new G,nc=new G,rc=class extends mi{constructor(e=new Co,t=new fs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ec.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Es.fromBufferAttribute(a[e],t),o?ec.addScaledVector(Es,r):ec.addScaledVector(Es.sub(n),r))}n.add(ec)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(i),ms.copy(e.ray).recast(e.near),hs.containsPoint(ms.origin)===!1&&(ms.intersectSphere(hs,gs)===null||ms.origin.distanceToSquared(gs)>(e.far-e.near)**2)||(ps.copy(i).invert(),ms.copy(e.ray).applyMatrix4(ps),(n.boundingBox===null||ms.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ic(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ic(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ic(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ic(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ic(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_s),e.getVertexAttribute(`position`,c,vs),e.getVertexAttribute(`position`,l,ys);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nc.copy(s),nc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nc);return c<n.near||c>n.far?null:{distance:c,point:nc.clone(),object:e}}(e,t,n,r,_s,vs,ys,tc);if(u){let t=new G;da.getBarycoord(tc,_s,vs,ys,t),i&&(e.getVertexAttribute(`uv`,s,Cs),e.getVertexAttribute(`uv`,c,ws),e.getVertexAttribute(`uv`,l,Ts),u.uv=new W().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cs),e.getVertexAttribute(`uv1`,c,ws),e.getVertexAttribute(`uv1`,l,Ts),u.uv1=new W().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),o&&(e.getVertexAttribute(`normal`,s,bs),e.getVertexAttribute(`normal`,c,xs),e.getVertexAttribute(`normal`,l,Ss),u.normal=new G().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};da.getNormal(_s,vs,ys,n.normal),u.face=n,u.barycoord=t}return u}var ac=new sr,oc=new sr,sc=new sr,cc=new sr,lc=new sr,uc=new G,dc=new po,fc=new q,pc=new e,mc=class extends rc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ds,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,uc),this.boundingBox.expandByPoint(uc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new po),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,uc),this.boundingSphere.expandByPoint(uc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dc.copy(this.boundingSphere),dc.applyMatrix4(r),e.ray.intersectsSphere(dc)!==!1&&(fc.copy(r).invert(),pc.copy(e.ray).applyMatrix4(fc),this.boundingBox===null||pc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,pc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(lc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,lc),n.x=lc.x,n.y=lc.y,n.z=lc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;oc.fromBufferAttribute(r.attributes.skinIndex,e),sc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ac.copy(t),t.set(0,0,0,0)):(ac.set(t.x,t.y,t.z,1),t.set(0,0,0)),ac.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=sc.getComponent(e);if(r!==0){let i=oc.getComponent(e);cc.copy(ac).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(cc,r)}}return t.isVector4&&(t.w=ac.w),t.applyMatrix4(this.bindMatrixInverse)}},hc=class extends mi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},gc=class extends or{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_c=new q,vc=new q,yc=class e{constructor(e=[],t=[]){this.uuid=ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:vc;_c.multiplyMatrices(i,t[r]),_c.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new hc),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},bc=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xc=new q,Sc=new q,Cc=[],wc=new fa,Tc=new q,Ec=new rc,el=new po,tl=class extends rc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xc),wc.copy(e.boundingBox).applyMatrix4(xc),this.boundingBox.union(wc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xc),el.copy(e.boundingSphere).applyMatrix4(xc),this.boundingSphere.union(el)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ec.geometry=this.geometry,Ec.material=this.material,Ec.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(n),e.ray.intersectsSphere(el)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xc),Sc.multiplyMatrices(n,xc),Ec.matrixWorld=Sc,Ec.raycast(e,Cc);for(let e=0,n=Cc.length;e<n;e++){let n=Cc[e];n.instanceId=i,n.object=this,t.push(n)}Cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nl=new po,rl=new W(.5,.5),il=new G,al=class{constructor(e=new is,t=new is,n=new is,r=new is,i=new is,a=new is){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nl)}intersectsSprite(e){return nl.center.set(0,0,0),nl.radius=.7071067811865476+rl.distanceTo(e.center),nl.applyMatrix4(e.matrixWorld),this.intersectsSphere(nl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(il.x=r.normal.x>0?e.max.x:e.min.x,il.y=r.normal.y>0?e.max.y:e.min.y,il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ol=new q,sl=class e{constructor(){this.coordinateSystem=Ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ol.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new al),n[e].setFromProjectionMatrix(ol,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new al),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cl=class extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new G,ul=new G,dl=new q,fl=new e,pl=new po,ml=new G,hl=new G,gl=class extends mi{constructor(e=new Co,t=new cl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ll.fromBufferAttribute(t,e-1),ul.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ll.distanceTo(ul);e.setAttribute(`lineDistance`,new Y(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),pl.radius+=i,e.ray.intersectsSphere(pl)===!1)return;dl.copy(r).invert(),fl.copy(e.ray).applyMatrix4(dl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=_l(this,e,fl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=_l(this,e,fl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=_l(this,e,fl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=_l(this,e,fl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _l(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ll.fromBufferAttribute(s,i),ul.fromBufferAttribute(s,a),n.distanceSqToSegment(ll,ul,ml,hl)>r)return;ml.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ml);if(!(c<t.near||c>t.far))return{distance:c,point:hl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var vl=new G,yl=new G,bl=class extends gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)vl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+vl.distanceTo(yl);e.setAttribute(`lineDistance`,new Y(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},xl=class extends gl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Sl=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cl=new q,wl=new e,Tl=new po,El=new G,eu=class extends mi{constructor(e=new Co,t=new Sl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),Tl.radius+=i,e.ray.intersectsSphere(Tl)===!1)return;Cl.copy(r).invert(),wl.copy(e.ray).applyMatrix4(Cl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);El.fromBufferAttribute(l,n),tu(El,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)El.fromBufferAttribute(l,a),tu(El,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tu(e,t,n,r,i,a,o){let s=wl.distanceSqToPoint(e);if(s<n){let n=new G;wl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nu=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},iu=class extends or{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},au=class extends iu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ou=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},su=class e extends Co{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cu=class e extends Co{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`normal`,new Y(o,3)),this.setAttribute(`uv`,new Y(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lu=class e extends Co{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class e extends lu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},du=class e extends Co{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pu=class extends fu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends pu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var gu=new G,_u=new G,vu=new n,yu=new n,bu=new n,r=class extends fu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(_u.subVectors(n[0],n[1]).add(n[0]),s=_u);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(gu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=gu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),vu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),yu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),bu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(vu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),yu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),bu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(vu.calc(o),yu.calc(o),bu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Su(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Cu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function wu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Tu=class extends fu{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wu(e,n.x,r.x,i.x,a.x),wu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends fu{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wu(e,n.x,r.x,i.x,a.x),wu(e,n.y,r.y,i.y,a.y),wu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends fu{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends fu{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends fu{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(Cu(e,n.x,r.x,i.x),Cu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends fu{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(Cu(e,n.x,r.x,i.x),Cu(e,n.y,r.y,i.y),Cu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends fu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Su(a,o.x,s.x,c.x,l.x),Su(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},ad=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:Tu,CubicBezierCurve3:Eu,EllipseCurve:pu,LineCurve:ed,LineCurve3:td,QuadraticBezierCurve:nd,QuadraticBezierCurve3:rd,SplineCurve:id}),od=class extends fu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ad[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ad[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},sd=class extends od{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ed(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new nd(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Tu(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new id([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cd=class extends sd{constructor(e){super(e),this.uuid=ln(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new sd().fromJSON(n))}return this}};function ld(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ud(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ud(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(xd(o))}i.sort(_d);for(let e=0;e<i.length;e++)n=vd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fd(a,o,n,s,c,l,0),o}function ud(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=of(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=of(i/r|0,e[i],e[i+1],a);return a&&Ed(a,a.next)&&(sf(a),a=a.next),a}function dd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ed(n,n.next)||Td(n.prev,n,n.next)===0)){if(sf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=bd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?md(e,r,i,a):pd(e))t.push(c.i,e.i,l.i),sf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=hd(dd(e),t),fd(e,t,n,r,i,a,2)):o===2&&gd(e,t,n,r,i,a):fd(dd(e),t,n,r,i,a,1);break}}}function pd(e){let t=e.prev,n=e.next;if(Td(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Cd(r,o,i,s,a,c,p.x,p.y)&&Td(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function md(e,t,n,r){let i=e.prev,a=e.next;if(Td(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=bd(f,p,t,n,r),_=bd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cd(o,l,s,u,c,d,v.x,v.y)&&Td(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cd(o,l,s,u,c,d,y.x,y.y)&&Td(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Cd(o,l,s,u,c,d,v.x,v.y)&&Td(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Cd(o,l,s,u,c,d,y.x,y.y)&&Td(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ed(r,i)&&ef(r,n,n.next,i)&&rf(r,i)&&rf(i,r)&&(t.push(r.i,n.i,i.i),sf(n),sf(n.next),n=e=i),n=n.next}while(n!==e);return dd(n)}function gd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&wd(o,e)){let s=af(o,e);o=dd(o,o.next),s=dd(s,s.next),fd(o,t,n,r,i,a,0),fd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _d(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function vd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ed(e,n))return n;do{if(Ed(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Sd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);rf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&yd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=af(n,e);return dd(r,r.next),dd(n,n.next)}function yd(e,t){return Td(e.prev,e,t.prev)<0&&Td(t.next,e,e.next)<0}function bd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function xd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Sd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Cd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Sd(e,t,n,r,i,a,o,s)}function wd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ef(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(rf(e,t)&&rf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Td(e.prev,e,t.prev)||Td(e,t.prev,t))||Ed(e,t)&&Td(e.prev,e,e.next)>0&&Td(t.prev,t,t.next)>0)}function Td(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ed(e,t){return e.x===t.x&&e.y===t.y}function ef(e,t,n,r){let i=nf(Td(e,t,n)),a=nf(Td(e,t,r)),o=nf(Td(n,r,e)),s=nf(Td(n,r,t));return!!(i!==a&&o!==s||i===0&&tf(e,n,t)||a===0&&tf(e,r,t)||o===0&&tf(n,e,r)||s===0&&tf(n,t,r))}function tf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function nf(e){return e>0?1:e<0?-1:0}function rf(e,t){return Td(e.prev,e,e.next)<0?Td(e,t,e.next)>=0&&Td(e,e.prev,t)>=0:Td(e,t,e.prev)<0||Td(e,e.next,t)<0}function af(e,t){let n=cf(e.i,e.x,e.y),r=cf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function of(e,t,n,r){let i=cf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function sf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function cf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var lf=class{static triangulate(e,t,n=2){return ld(e,t,n)}},uf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];df(e),ff(n,e);let a=e.length;t.forEach(df);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ff(n,t[e]);let o=lf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function df(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ff(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var pf=class e extends Co{constructor(e=new cd([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`uv`,new Y(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?mf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;uf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];uf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let P;if(p===0)P=uf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=uf.triangulateShape(e,t)}let te=P.length,F=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];L(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];L(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];L(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];L(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;I(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function L(e,t,i){ie(e),ie(t),ie(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function re(e,t,i,a){ie(e),ie(t),ie(a),ie(t),ie(i),ie(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function ie(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ad[i.type]().fromJSON(i)),new e(r,t.options)}},mf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}},hf=class e extends du{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gf=class e extends Co{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=U(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`uv`,new Y(o,2)),this.setAttribute(`normal`,new Y(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},_f=class e extends Co{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vf=class e extends Co{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yf=class e extends Co{constructor(e=new rd(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new W,l=new G,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ad[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sf(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xf(e){let t={};for(let n=0;n<e.length;n++){let r=bf(e[n]);for(let e in r)t[e]=r[e]}return t}function Sf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var wf={clone:bf,merge:xf},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ep=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tp=class extends ep{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},np=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rp=class extends np{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ip=class extends os{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ap=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},op=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function cp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function lp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function up(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var dp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fp=class extends dp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case z:i=e,o=2*t-n;break;case ut:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case z:a=e,s=2*n-t;break;case ut:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hp=class extends dp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vp(n,t,g,y,r);i[p]=gp(x,o,_,b,m)}return i}};function gp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _p(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_p(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=sp(t,this.TimeBufferType),this.values=sp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sp(e.times,Array),values:sp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),cp(e.settings)&&(n.settings={inTangents:sp(e.settings.inTangents,Array),outTangents:sp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case R:t=this.InterpolantFactoryMethodLinear;break;case st:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return R;case this.InterpolantFactoryMethodSmooth:return st;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;cp(this.settings)&&(bp(this.settings.inTangents,e),bp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;cp(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===st,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,cp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yp.prototype.ValueTypeName=``,yp.prototype.TimeBufferType=Float32Array,yp.prototype.ValueBufferType=Float32Array,yp.prototype.DefaultInterpolation=R;var Sp=class extends yp{constructor(e,t,n){super(e,t,n)}};Sp.prototype.ValueTypeName=`bool`,Sp.prototype.ValueBufferType=Array,Sp.prototype.DefaultInterpolation=ot,Sp.prototype.InterpolantFactoryMethodLinear=void 0,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};Cp.prototype.ValueTypeName=`color`;var wp=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`number`;var Tp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_n.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ep=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tp(this.times,this.values,this.getValueSize(),e)}};Ep.prototype.ValueTypeName=`quaternion`,Ep.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends yp{constructor(e,t,n){super(e,t,n)}};em.prototype.ValueTypeName=`string`,em.prototype.ValueBufferType=Array,em.prototype.DefaultInterpolation=ot,em.prototype.InterpolantFactoryMethodLinear=void 0,em.prototype.InterpolantFactoryMethodSmooth=void 0;var tm=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`vector`;var nm=class{constructor(e=``,t=-1,n=[],r=B){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(rm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(yp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=lp(o);o=up(o,1,c),s=up(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new wp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function rm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return wp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return tm;case`color`:return Cp;case`quaternion`:return Ep;case`bool`:case`boolean`:return Sp;case`string`:return em}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),cp(e.settings)&&(n.settings={inTangents:sp(e.settings.inTangents,Float32Array),outTangents:sp(e.settings.outTangents,Float32Array)}),n}var im={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(am(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!am(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function am(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var om=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},sm=class{constructor(e){this.manager=e===void 0?om:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var cm={},lm=class extends Error{constructor(e,t){super(e),this.response=t}},um=class extends sm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=im.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(cm[e]!==void 0){cm[e].push({onLoad:t,onProgress:n,onError:r});return}cm[e]=[],cm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=cm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new lm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{im.add(`file:${e}`,t);let n=cm[e];delete cm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=cm[e];if(n===void 0)throw this.manager.itemError(e),t;delete cm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},dm=new WeakMap,fm=class extends sm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=im.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=dm.get(a);e===void 0&&(e=[],dm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=wt(`img`);function s(){l(),t&&t(this);let n=dm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}dm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),im.remove(`image:${e}`);let n=dm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}dm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),im.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},pm=class extends sm{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new fm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},mm=class extends mi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hm=class extends mm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gm=new q,_m=new G,vm=new G,ym=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_m.setFromMatrixPosition(e.matrixWorld),t.position.copy(_m),vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bm=new G,xm=new _n,Sm=new G,Cm=class extends mi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=Ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bm,xm,Sm),Sm.x===1&&Sm.y===1&&Sm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bm,xm,Sm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bm,xm,Sm),Sm.x===1&&Sm.y===1&&Sm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bm,xm,Sm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wm=new G,Tm=new W,Em=new W,eh=class extends Cm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wm.x,wm.y).multiplyScalar(-e/wm.z),wm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wm.x,wm.y).multiplyScalar(-e/wm.z)}getViewSize(e,t){return this.getViewBounds(e,Tm,Em),t.subVectors(Em,Tm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},th=class extends ym{constructor(){super(new eh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=cn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nh=class extends mm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},rh=class extends ym{constructor(){super(new eh(90,1,.5,500)),this.isPointLightShadow=!0}},ih=class extends mm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ah=class extends Cm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends ym{constructor(){super(new ah(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sh=class extends mm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ch=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},lh=class extends Co{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},uh=class extends wo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},dh=new WeakMap,fh=class extends sm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=im.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{dh.has(a)===!0?(r&&r(dh.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return im.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),dh.set(s,t),im.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});im.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ph=-90,mh=1,hh=class extends mi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eh(ph,mh,e,t);r.layers=this.layers,this.add(r);let i=new eh(ph,mh,e,t);i.layers=this.layers,this.add(i);let a=new eh(ph,mh,e,t);a.layers=this.layers,this.add(a);let o=new eh(ph,mh,e,t);o.layers=this.layers,this.add(o);let s=new eh(ph,mh,e,t);s.layers=this.layers,this.add(s);let c=new eh(ph,mh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gh=class extends eh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_h=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){_n.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;_n.multiplyQuaternionsFlat(e,a,e,t,e,n),_n.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},vh=RegExp(`[\\[\\]\\.:\\/]`,`g`),yh=`[^\\[\\]\\.:\\/]`,bh=`((?:WC+[\\/:])*)`.replace(`WC`,yh),xh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yh),Sh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yh),Ch=RegExp(`^`+bh+`([^\\[\\]:\\/]+)?`+xh+Sh+`$`),wh=[`material`,`materials`,`bones`,`map`],Th=[`__proto__`,`constructor`,`prototype`],Eh=class{constructor(e,t,n){let r=n||eg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},eg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vh,``)}static parseTrackName(e){let t=Ch.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Th.includes(r)||Th.includes(n.objectIndex)||Th.includes(i)||Th.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};eg.Composite=Eh,eg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},eg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},eg.prototype.GetterByBindingType=[eg.prototype._getValue_direct,eg.prototype._getValue_array,eg.prototype._getValue_arrayElement,eg.prototype._getValue_toArray],eg.prototype.SetterByBindingTypeAndVersioning=[[eg.prototype._setValue_direct,eg.prototype._setValue_direct_setNeedsUpdate,eg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[eg.prototype._setValue_array,eg.prototype._setValue_array_setNeedsUpdate,eg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[eg.prototype._setValue_arrayElement,eg.prototype._setValue_arrayElement_setNeedsUpdate,eg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[eg.prototype._setValue_fromArray,eg.prototype._setValue_fromArray_setNeedsUpdate,eg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tg=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:lt,endingEnd:lt};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=it,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case dt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case B:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===at;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=z,r.endingEnd=z):(r.endingStart=e?this.zeroSlopeAtStart?z:lt:ut,r.endingEnd=t?this.zeroSlopeAtEnd?z:lt:ut),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},ng=new Float32Array(1),rg=class extends rn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new _h(eg.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new pp(new Float32Array(2),new Float32Array(2),1,ng),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?nm.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?B:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new tg(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?nm.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function ig(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case L:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ag(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function og(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var sg={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},cg=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new su(5,5,5),i=new ep({name:`CubemapFromEquirect`,uniforms:bf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new hh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hh(1,10,null),this._boxMesh=new rc(new su(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ug(e,t,n){return new cg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:mt,depthBuffer:n})}function dg(e,t,n){return new ep({name:e,uniforms:t,vertexShader:sg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fg(e){return dg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pg(e){return dg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mg=256,hg=256,gg=512,_g=class{constructor(e){this._cubeMapGenerator=new lg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),mg),o=Math.min(2*a,hg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ug(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),hg),gg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ug(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},vg={basic:{uniforms:xf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:sg.meshbasic_vert,fragmentShader:sg.meshbasic_frag},lambert:{uniforms:xf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:sg.meshlambert_vert,fragmentShader:sg.meshlambert_frag},phong:{uniforms:xf([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sg.meshphong_vert,fragmentShader:sg.meshphong_frag},standard:{uniforms:xf([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sg.meshphysical_vert,fragmentShader:sg.meshphysical_frag},toon:{uniforms:xf([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:sg.meshtoon_vert,fragmentShader:sg.meshtoon_frag},matcap:{uniforms:xf([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:sg.meshmatcap_vert,fragmentShader:sg.meshmatcap_frag},points:{uniforms:xf([X.points,X.fog]),vertexShader:sg.points_vert,fragmentShader:sg.points_frag},dashed:{uniforms:xf([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sg.linedashed_vert,fragmentShader:sg.linedashed_frag},depth:{uniforms:xf([X.common,X.displacementmap]),vertexShader:sg.depth_vert,fragmentShader:sg.depth_frag},normal:{uniforms:xf([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:sg.meshnormal_vert,fragmentShader:sg.meshnormal_frag},sprite:{uniforms:xf([X.sprite,X.fog]),vertexShader:sg.sprite_vert,fragmentShader:sg.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sg.background_vert,fragmentShader:sg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:sg.backgroundCube_vert,fragmentShader:sg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sg.cube_vert,fragmentShader:sg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sg.equirect_vert,fragmentShader:sg.equirect_frag},distance:{uniforms:xf([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sg.distance_vert,fragmentShader:sg.distance_frag},shadow:{uniforms:xf([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:sg.shadow_vert,fragmentShader:sg.shadow_frag}};vg.physical={uniforms:xf([vg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:sg.meshphysical_vert,fragmentShader:sg.meshphysical_frag};var yg={r:0,b:0,g:0},bg=new q,xg=new K;xg.set(-1,0,0,0,1,0,0,0,1);function Sg(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _g(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(yg,Cf(e)),n.buffers.color.setClear(yg.r,yg.g,yg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new rc(new su(1,1,1),new ep({name:`BackgroundCubeMaterial`,uniforms:bf(vg.backgroundCube.uniforms),vertexShader:vg.backgroundCube.vertexShader,fragmentShader:vg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xg),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==gt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rc(new _f(2,2),new ep({name:`BackgroundMaterial`,uniforms:bf(vg.background.uniforms),vertexShader:vg.background.vertexShader,fragmentShader:vg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==gt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Cg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Eg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new is,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var e_=256,t_=3,n_=20,r_=256,i_=16,a_=3,o_=new G,s_=new J,c_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=o_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(s_));let h=new hh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(e_,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?e_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ug(e,!1,!1),n=Math.log2(e)-t_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ug(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r_}u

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
	`),this._integrationMaterial=dg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i_}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/i_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-a_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(r_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n_}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function l_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new c_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new c_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new cg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function u_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function d_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?co:so)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function f_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function p_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function m_(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ur(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function h_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var g_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function __(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Co;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new tp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new rc(u,d),p=new ah(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new iu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=g_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var v_=new or,y_=new iu(1,1),b_=new au(1),x_=new ur,S_=new fr,C_=new nu,w_=[],T_=[],E_=new Float32Array(16),e1=new Float32Array(9),t1=new Float32Array(4);function n1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=w_[i];if(a===void 0&&(a=new Float32Array(i),w_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function r1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function i1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function a1(e,t){let n=T_[t];n===void 0&&(n=new Int32Array(t),T_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function o1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r1(n,t))return;e.uniform2fv(this.addr,t),i1(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(r1(n,t))return;e.uniform3fv(this.addr,t),i1(n,t)}}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r1(n,t))return;e.uniform4fv(this.addr,t),i1(n,t)}}function u1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),i1(n,t)}else{if(r1(n,r))return;t1.set(r),e.uniformMatrix2fv(this.addr,!1,t1),i1(n,r)}}function d1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),i1(n,t)}else{if(r1(n,r))return;e1.set(r),e.uniformMatrix3fv(this.addr,!1,e1),i1(n,r)}}function f1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),i1(n,t)}else{if(r1(n,r))return;E_.set(r),e.uniformMatrix4fv(this.addr,!1,E_),i1(n,r)}}function p1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r1(n,t))return;e.uniform2iv(this.addr,t),i1(n,t)}}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r1(n,t))return;e.uniform3iv(this.addr,t),i1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r1(n,t))return;e.uniform4iv(this.addr,t),i1(n,t)}}function _1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r1(n,t))return;e.uniform2uiv(this.addr,t),i1(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r1(n,t))return;e.uniform3uiv(this.addr,t),i1(n,t)}}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r1(n,t))return;e.uniform4uiv(this.addr,t),i1(n,t)}}function x1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?x1(y_):v_,n.setTexture2D(t||a,i)}function C1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||S_,i)}function w1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?x1(b_):C_,n.setTextureCube(t||a,i)}function T1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||x_,i)}function E1(e,t){e.uniform1fv(this.addr,t)}function e0(e,t){let n=n1(t,this.size,2);e.uniform2fv(this.addr,n)}function t0(e,t){let n=n1(t,this.size,3);e.uniform3fv(this.addr,n)}function n0(e,t){let n=n1(t,this.size,4);e.uniform4fv(this.addr,n)}function r0(e,t){let n=n1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i0(e,t){let n=n1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a0(e,t){let n=n1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o0(e,t){e.uniform1iv(this.addr,t)}function s0(e,t){e.uniform2iv(this.addr,t)}function c0(e,t){e.uniform3iv(this.addr,t)}function l0(e,t){e.uniform4iv(this.addr,t)}function u0(e,t){e.uniform1uiv(this.addr,t)}function d0(e,t){e.uniform2uiv(this.addr,t)}function f0(e,t){e.uniform3uiv(this.addr,t)}function p0(e,t){e.uniform4uiv(this.addr,t)}function m0(e,t,n){let r=this.cache,i=t.length,a=a1(n,i),o;r1(r,a)||(e.uniform1iv(this.addr,a),i1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?x1(y_):v_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h0(e,t,n){let r=this.cache,i=t.length,a=a1(n,i);r1(r,a)||(e.uniform1iv(this.addr,a),i1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||S_,a[e])}function g0(e,t,n){let r=this.cache,i=t.length,a=a1(n,i),o;r1(r,a)||(e.uniform1iv(this.addr,a),i1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?x1(b_):C_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _0(e,t,n){let r=this.cache,i=t.length,a=a1(n,i);r1(r,a)||(e.uniform1iv(this.addr,a),i1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||x_,a[e])}var v0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return o1;case 35664:return s1;case 35665:return c1;case 35666:return l1;case 35674:return u1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return h1;case 35669:case 35673:return g1;case 5125:return _1;case 36294:return v1;case 36295:return y1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}(t.type)}},y0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return E1;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return r0;case 35675:return i0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return s0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}(t.type)}},b0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x0=/(\w+)(\])?(\[|\.)?/g;function S0(e,t){e.seq.push(t),e.map[t.id]=t}function C0(e,t,n){let r=e.name,i=r.length;for(x0.lastIndex=0;;){let a=x0.exec(r),o=x0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S0(n,l===void 0?new v0(s,e,t):new y0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b0(s),S0(n,e)),n=e}}}var w0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E0=37297,ev=0,tv=new K;function nv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var rv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},iv=new G;function av(e){return e!==``}function ov(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function lv(e){return e.replace(cv,uv)}function uv(e,t){let n=sg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lv(n)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fv(e){return e.replace(dv,pv)}function pv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var hv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gv={302:`ENVMAP_MODE_REFRACTION`},_v={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_v[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(av).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(av).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(av).join(`
`)).length>0&&(g+=`
`)):(h=[mv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(av).join(`
`),g=[mv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=rv[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sg.colorspace_pars_fragment,function(e,t){let n=function(e){Cn._getMatrix(tv,Cn.workingColorSpace,e);let t=`mat3( ${tv.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case gt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(iv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${iv.x.toFixed(4)}, ${iv.y.toFixed(4)}, ${iv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(av).join(`
`)),o=lv(o),o=ov(o,n),o=sv(o,n),s=lv(s),s=ov(s,n),s=sv(s,n),o=fv(o),s=fv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T0(i,i.VERTEX_SHADER,v),x=T0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=nv(i,b,`vertex`),n=nv(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yv=0,bv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xv(e),t.set(e,n)),n}},xv=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Sv(e,t,n,r,i,a){let o=new Cr,s=new bv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,R=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?lt.length-1:null,envMapSize:I?lt[0].width:null,aoMap:ne,lightMap:L,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:R,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vg[t];n=wf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new vv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Cv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function wv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ev(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||wv),r.length>1&&r.sort(t||Tv),i.length>1&&i.sort(t||Tv)}}}function ey(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Ev,e.set(t,[i])):n>=r.length?(i=new Ev,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ty(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var ny=0;function ry(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function iy(e){let t=new ty,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ry);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ny++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ay(e){let t=new iy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function oy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ay(e),t.set(n,[a])):r>=i.length?(a=new ay(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`,ly=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],uy=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],dy=new q,fy=new G,py=new G;function my(e,t,n){let r=new al,a=new W,o=new W,c=new sr,l=new ap,u=new op,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ep({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:sy,fragmentShader:cy}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Co;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new rc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new iu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new cg(a.x),p.map.depthTexture=new au(a.x,h)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new iu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fy.setFromMatrixPosition(d.matrixWorld),e.position.copy(fy),py.copy(e.position),py.add(ly[t]),e.up.copy(uy[t]),e.lookAt(py),e.updateMatrixWorld(),n.makeTranslation(-fy.x,-fy.y,-fy.z),dy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(dy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hy(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new sr().fromArray(P),I=new sr().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gy(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new W,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):wt(`canvas`)}function w(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:Cn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function N(e){te(e.target)}function P(e){F(e.target)}function te(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function F(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ne=0;function L(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ce(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Cn.getPrimaries(Cn.workingColorSpace),r=i.colorSpace===``?null:Cn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ve(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(se(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[mu]:e.REPEAT,[hu]:e.CLAMP_TO_EDGE,[xu]:e.MIRRORED_REPEAT},ae={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),ee(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ce(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=i.colorSpace===``?null:Cn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=ve(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);se(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ig(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ig(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=ye(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function de(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ge(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);_e(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):L(i.depthTexture,0);let l=s.__webglTexture,u=ge(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(u.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ne;return e>=u.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=L,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&_e(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),se(l,o),de(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):te(t))}b.clear(),_.clear()}}function _y(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,by=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ep({vertexShader:vy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rc(new _f(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xy=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new by,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new W,k=null,A=null,j=new eh;j.viewport=new sr;let ee=new eh;ee.viewport=new sr;let M=[j,ee],N=new gh,P=null,te=null;function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new iu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(P!==N.near||te!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,te=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;L(N,i);for(let e=0;e<a.length;e++)L(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let re=null,ie=new ag;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new eh,o.layers.enable(n),o.viewport=new sr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ou,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},Sy=new q,Cy=new K;Cy.set(-1,0,0,0,1,0,0,0,1);function wy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Ty(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e2=null,t2=class{constructor(e={}){let{canvas:t=function(){let e=wt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,P=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,L=null,re=null,ie=null,ae=null;this._outputColorSpace=pt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new sr,fe=new sr,pe=null,me=new J(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new sr(0,0,ge,_e),Se=new sr(0,0,ge,_e),Ce=!1,we=new al,Te=new sl,Ee=!1,et=!1,tt=new q,nt=new G,rt=new sr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let R=n;function st(e,n){return t.getContext(e,n)}let ct,lt,z,ut,B,dt,ft,mt,ht,gt,_t,vt,yt,bt,xt,St,Tt,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,U,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),R===null){let t=`webgl2`;if((R=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,U,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),H(`WebGLRenderer: `+e.message),e}function sn(){ct=new u_(R),ct.init(),rn=new _y(R,ct),lt=new Tg(R,ct,e,rn),z=new hy(R,ct),lt.reversedDepthBuffer&&g&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),ut=new p_(R),B=new Cv,dt=new gy(R,ct,z,B,lt,rn,ut),ft=new l_(I),mt=new og(R),an=new Cg(R,mt),ht=new d_(R,mt,ut,an),gt=new h_(R,ht,mt,an,ut),en=new m_(R,lt,dt),xt=new Eg(B),_t=new Sv(I,ft,ct,lt,an,xt),vt=new wy(I,B),yt=new ey,bt=new oy(ct),Tt=new Sg(I,ft,z,gt,S,c),St=new my(I,gt,lt),on=new Ty(R,ut,lt,z),tn=new wg(R,ct,ut),nn=new f_(R,ct,ut),ut.programs=_t.programs,I.capabilities=lt,I.extensions=ct,I.properties=B,I.renderLists=yt,I.shadowMap=St,I.state=z,I.info=ut}C!==1009&&(F=new __(C,t.width,t.height,o,r,i));let cn=new xy(I,R);function ln(e){e.preventDefault(),Et(`WebGLRenderer: Context Lost.`),ne=!0}function U(){Et(`WebGLRenderer: Context Restored.`),ne=!1;let e=ut.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;sn(),ut.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function un(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),B.remove(e)}(t)}function fn(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Ee===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=cn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){cn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,U,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),F!==null&&F.dispose(),Tt.dispose(),yt.dispose(),bt.dispose(),dt.dispose(),B.dispose(),ft.dispose(),gt.dispose(),ht.dispose(),an.dispose(),on.dispose(),_t.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=it),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Cn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ft.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(g=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=N.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;xt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===bn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):xn(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(R,`projectionMatrix`,e.projectionMatrix),k.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(R,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&k.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(R,`sunShadowMap`,x.state.sunShadowMap,dt),x.state.directionalShadowMap.length>0&&k.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,dt),x.state.spotShadowMap.length>0&&k.setValue(R,`spotShadowMap`,x.state.spotShadowMap,dt),x.state.pointShadowMap.length>0&&k.setValue(R,`pointShadowMap`,x.state.pointShadowMap,dt)),i.isSkinnedMesh){k.setOptional(R,i,`bindMatrix`),k.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(R,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(k.setOptional(R,i,`batchingTexture`),k.setValue(R,`batchingTexture`,i._matricesTexture,dt),k.setOptional(R,i,`batchingIdTexture`),k.setValue(R,`batchingIdTexture`,i._indirectTexture,dt),k.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(R,`batchingColorTexture`,i._colorsTexture,dt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&en.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(e2===null&&(e2=new gc(Ey,16,16,A,_),e2.name=`DFG_LUT`,e2.minFilter=s,e2.magFilter=s,e2.wrapS=hu,e2.wrapT=hu,e2.generateMipmaps=!1,e2.needsUpdate=!0),e2)),E){if(k.setValue(R,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&vt.refreshFogUniforms(j,a),vt.refreshMaterialUniforms(j,r,ve,_e,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}w0.upload(R,Sn(b),j,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w0.upload(R,Sn(b),j,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(R,`center`,i.center),k.setValue(R,`modelViewMatrix`,i.modelViewMatrix),k.setValue(R,`normalMatrix`,i.normalMatrix),k.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=ht.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;an.setup(i,r,c,n,l);let g,v=tn;if(l!==null&&(g=mt.get(l),(v=nn).setIndex(g)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ot()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ot()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?mt.get(l).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),N=bt.get(n),N.init(t),te.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),L!==null&&L.updateLights(N.state.lightsArray),et=this.localClippingEnabled,(Ee=xt.init(this.clippingPlanes,et))===!0&&xt.setGlobalState(this.clippingPlanes,t),L!==null&&St.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),N=te.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new ag;function W(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=gt.update(e),a=e.material;a.visible&&M.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,rt.z,s,t)}}else a.visible&&M.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)W(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),Ee===!0&&xt.setGlobalState(I.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(me),(he=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),at&&Tt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),Ee===!0&&xt.setGlobalState(I.clippingPlanes,r),yn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,K(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(me,he),p!==void 0&&(r.viewport=p),I.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&K(o,t,n,s,l,c)}}function K(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=it);let r=B.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=_t.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?gn.stop():gn.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;L!==null&&L.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=F!==null&&(ce===null||n)&&F.begin(I,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,ce),N=bt.get(e,te.length),N.init(t),N.state.textureUnits=dt.getTextureUnits(),te.push(N),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,Ct,t.reversedDepth),et=this.localClippingEnabled,Ee=xt.init(this.clippingPlanes,et),M=yt.get(e,P.length),M.init(),P.push(M),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&W(e,t,-1/0,I.sortObjects)}W(e,t,0,I.sortObjects),M.finish(),L!==null&&L.updateLights(N.state.lightsArray),I.sortObjects===!0&&M.sort(ye,be),(at=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Tt.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&xt.beginShadows();let i=N.state.shadowsArray;if(St.render(i,e,t),Ee===!0&&xt.endShadows(),(r&&F.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);at&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(M,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),at&&Tt.render(e),_n(M,e,t)}ce!==null&&se===0&&(dt.updateMultisampleRenderTarget(ce),dt.updateRenderTargetMipmap(ce)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),an.resetDefaultState(),le=-1,ue=null,te.pop(),te.length>0?(N=te[te.length-1],dt.setTextureUnits(N.state.textureUnits),Ee===!0&&xt.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,P.pop(),M=P.length>0?P[P.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},Z={title:`Greensboro Quest`,origin:{lat:36.06975,lon:-79.80025},download:{south:36.0592,west:-79.8231,north:36.0895,east:-79.7831},areas:[{id:`downtown`,name:`Downtown`,phase:1,south:36.0625,west:-79.7985,north:36.079,east:-79.7835},{id:`uncg`,name:`UNC Greensboro`,phase:1,south:36.0605,west:-79.817,north:36.0742,east:-79.8045},{id:`connector`,name:`Spring Garden Street`,phase:1,south:36.064,west:-79.8045,north:36.0735,east:-79.7985},{id:`grimsley`,name:`Grimsley High School and Latham Park`,phase:1,south:36.0742,west:-79.8231,north:36.0895,east:-79.7985},{id:`fisherpark`,name:`Fisher Park`,phase:1,south:36.079,west:-79.7985,north:36.0895,east:-79.7831}],pavedCores:[{name:`Downtown blocks`,south:36.0664,west:-79.795,north:36.0764,east:-79.7868}],grid:{chunk:256,cols:14,rows:13,x0:-2048,z0:-2176,nearCell:4,farCell:16},views:[{name:`Downtown`,lat:36.069,lon:-79.7902,height:170,yaw:0,pitch:-32,walk:{lat:36.0709,lon:-79.79042,yaw:4}},{name:`Depot & rail`,lat:36.066,lon:-79.7885,height:75,yaw:5,pitch:-18,walk:{lat:36.06895,lon:-79.78905,yaw:60}},{name:`Spring Garden St`,lat:36.066,lon:-79.8052,height:70,yaw:75,pitch:-20,walk:{lat:36.06658,lon:-79.8044,yaw:85}},{name:`UNCG`,lat:36.0625,lon:-79.8088,height:190,yaw:0,pitch:-32,walk:{lat:36.068,lon:-79.80868,yaw:185}},{name:`Grimsley High`,lat:36.0803,lon:-79.8118,height:85,yaw:318,pitch:-22,walk:{lat:36.08294,lon:-79.81384,yaw:270}},{name:`Whole map`,lat:36.0575,lon:-79.8031,height:1700,yaw:0,pitch:-45}],landmarks:[{name:`Jefferson Standard & Lincoln Financial`,lat:36.07288,lon:-79.79085},{name:`Civil Rights Center & Museum`,lat:36.07176,lon:-79.79072},{name:`Tanger Center`,lat:36.07565,lon:-79.78957},{name:`Carolina Theatre`,lat:36.06974,lon:-79.79224},{name:`J. Douglas Galyon Depot`,lat:36.06947,lon:-79.7877},{name:`First National Bank Field`,lat:36.07646,lon:-79.7952},{name:`Vacc Bell Tower`,lat:36.0664,lon:-79.80883},{name:`Foust Building`,lat:36.06719,lon:-79.80786},{name:`Jackson Library`,lat:36.06822,lon:-79.80974},{name:`Weatherspoon Art Museum`,lat:36.06607,lon:-79.80587},{name:`Grimsley High School`,lat:36.08294,lon:-79.81466},{name:`Jamieson Stadium`,lat:36.08598,lon:-79.81629}],roads:{laneWidth:3.3,defaultWidth:{primary:10,secondary:9,tertiary:9,unclassified:8,residential:8,primary_link:5,secondary_link:5,tertiary_link:5,service:5,parking_aisle:6,driveway:3.6,alley:4,track:3,pedestrian:5,footway:2,sidewalk:1.8,path:1.6,cycleway:3,steps:2.2,rail:3.6},curb:.25},surfaces:{grass:`#9fd47a`,yard:`#aedb88`,urban:`#e6dcc6`,dirt:`#d2b48a`,park:`#83cc68`,wood:`#5fae5c`,pitch:`#6cc779`,sport:`#e08e6d`,water:`#62c3ea`,parking:`#aab0ba`,building:`#f3c9a0`,path:`#f1e8d6`,plaza:`#ecd2b4`,service:`#9da4b0`,road:`#747c8c`,curb:`#f7f2e7`,white:`#ffffff`,yellow:`#ffd154`,ballast:`#b7a596`,rail:`#6d5f5b`,concrete:`#cfc9be`},trees:{near:90,leaves:[`#6cbf5a`,`#7fcb62`,`#58ad58`,`#93d06c`,`#a5cf63`],pines:[`#3f8f5b`,`#4a9a5f`,`#38805a`]},minimap:{radius:230,file:`minimap.webp`},nearby:{named:45,address:14},buildings:{stateOutlines:!1,ink:`#3a3550`,names:[{lat:36.07573,lon:-79.79111,name:`300 North Greene Street`},{lat:36.07288,lon:-79.79085,name:`Jefferson Standard & Lincoln Financial`}],temporaryHeights:{"Steven Tanger Center for the Performing Arts":24},roofs:`#e9e4da`,colors:{house:[`#f6e3b4`,`#cfe3ee`,`#f3c6b0`,`#dcebc8`,`#efe9dd`,`#e3d1ea`],apartments:[`#e8a587`,`#f0cf9b`,`#cf8a74`,`#e6d9c3`],retail:[`#d9826b`,`#e9b483`,`#c96f5b`,`#efd7a7`,`#b7c9c4`,`#e4a3a0`],office:[`#c9d5df`,`#e5dccb`,`#b9c8d6`,`#dcc7ab`],campus:[`#cf7f68`,`#d98f74`,`#c4745f`],church:[`#d98f74`,`#f0e8da`],industrial:[`#c6cbd0`,`#d6c6ae`],parking:[`#cfcac0`],roof:[`#f4efe5`],other:[`#e4c39d`,`#d8d2c4`,`#dda586`,`#cfd8d3`]},pitched:[`#8b6f66`,`#6f7885`,`#9a7a62`,`#7d6d74`]},sky:{top:`#7ccaf5`,horizon:`#dff3fb`,fogNear:900,fogFar:4200},stream:{nearRadius:520,dropRadius:800,parallel:6},walk:{stroll:1.6,run:5,sprint:11,jump:6.2,gravity:18,radius:.4,step:1.2,zoom:7},car:{color:`#ffc93c`,roof:`#fff6e0`,top:22,reverse:6,accel:7,brake:15,coast:1.8,wheelbase:2.6,radius:.95,reach:5,zoom:8.5},crowd:{max:90,metresEach:22,range:130,slow:1.1,fast:1.7,closer:7,mid:20,people:[`maya`,`walt`,`june`,`marcus`,`elena`,`luis`]},traffic:{max:60,metresEach:32,range:260,colors:[`#d9534f`,`#4f86c6`,`#f4f1ea`,`#3f4656`,`#7fb77e`,`#b8bcc6`,`#e8955a`,`#7d6bb0`,`#2f6f73`]},signals:{green:13,amber:3,clear:2},camera:{fov:55,speed:70,boost:4,minAbove:1.7}},n2=`gq-graphics`,r2=`gq-blur`,i2=new URLSearchParams(location.search),a2=e=>e===`low`||e===`medium`||e===`high`?e:null,o2=e=>{try{return localStorage.getItem(e)}catch{return null}},s2=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},c2=a2(i2.get(`gfx`))??a2(o2(n2))??(matchMedia(`(pointer: coarse)`).matches?`low`:`medium`);function l2(e){s2(n2,e)}var u2=(e,t,n)=>({low:e,medium:t,high:n})[c2],d2=u2(.42,.46,.7),f2=u2(1,1.5,1.5),p2=u2(45,62,90),m2=u2(12,20,34),h2=u2(400,650,9999),g2={sky:1,shadow:u2(0,3,5),rain:u2(1300,2600,3800),splash:u2(0,420,900),mist:u2(0,1,1),glow:u2(10,14,24),skin:u2(0,1,1),plane:u2(0,0,1),ao:u2(0,6,14),maps:u2(1,1,2),film:1,blur:o2(r2)===`off`?0:1};for(let e of(i2.get(`fx`)??``).split(`,`)){let[t,n]=e.replace(/^-/,``).split(`=`);t in g2&&(g2[t]=e[0]===`-`?0:Number(n??1))}var _2=40,v2=-9,y2=`precision highp sampler3D; uniform sampler3D uFilm;
vec3 film(vec3 c) { vec3 k = clamp((log2(max(c, vec3(1e-6))) - ${v2.toFixed(1)}) / ${13 .toFixed(1)}, 0., 1.); return textureLod(uFilm, k * ${(39/_2).toFixed(6)} + ${(.5/_2).toFixed(6)}, 0.).rgb; }`,b2=e=>Math.min(1,Math.max(0,e)),x2=(e,t,n)=>{let r=b2((n-e)/(t-e));return r*r*(3-2*r)},S2=e=>b2(e*(2.51*e+.03)/(e*(2.43*e+.59)+.14)),C2=`uniform sampler2D uSky;
vec2 skyMap(vec3 d) { return vec2(atan(d.z, d.x) * .15915494 + .5, asin(clamp(d.y, -1., 1.)) * .31830989 + .5); }
/** Sky in a direction; rough 0 is a mirror, 1 is fully blurred. */
vec3 skyAt(vec3 d, float rough) { return textureLod(uSky, skyMap(d), rough * 6.5).rgb; }`;function w2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Co;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=T2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=T2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function T2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new io(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function E2(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var e4=class{at;n=0;array;ring;turn=0;views=[];stride;parts=[];constructor(e,t){let n=16;for(let[e,r]of Object.entries(t))this.parts.push([e,r,n]),n+=r;this.stride=n,this.array=new Float32Array(e*n),this.ring=[0,1,2].map(()=>new uh(this.array,n).setUsage(xt)),this.at=this.view(16,0)}view(e,t){let n=new es(this.ring[this.turn],e,t);return this.views.push(n),n}mesh(e,t){for(let[t,n,r]of this.parts)e.getAttribute(t)||e.setAttribute(t,this.view(n,r));let n=new tl(e,t,0);return n.instanceMatrix=this.at,n.count=0,n.frustumCulled=!1,n}add(e,...t){let n=this.array,r=this.n++*this.stride;n.set(e.elements,r),n.set(t,r+16)}send(e){for(let t of e)t.count=this.n,t.visible=this.n>0;if(!this.n)return;this.turn=(this.turn+1)%3;let t=this.ring[this.turn];for(let e of this.views)e.data=t;t.clearUpdateRanges(),t.addUpdateRange(0,this.n*this.stride),t.needsUpdate=!0}},t4=class{was=[];check(e){let t=e.length===this.was.length&&e.every((e,t)=>e===this.was[t]);return t||(this.was=e.slice()),t}},n4=e=>`if (gOwn < .5) { vec3 c0 = diffuseColor.rgb; float l0 = dot(c0, vec3(.3, .59, .11)); diffuseColor.rgb = pow(max(mix(vec3(l0), c0, ${e}), vec3(0.)), vec3(1.32)) * .92; }`,r4={lifelike:{sun:[-.62,.62,.48],sunColor:`#fff0d8`,sunPower:5.2,dome:`#c4dcff`,domePower:1.7,top:`#3f86cf`,low:`#cfe2ee`,cloud:[1,1,1],fog:[350,3600],tone:4,exposure:1.02,shafts:1.5,ink:null,edge:0,leafy:!0,night:0,head:1,albedo:n4(`.6`),soft:1.1,grade:`c += max(soft, 0.) * .35;`},adventure:{sun:[-.7,.55,.42],sunColor:`#fff1cf`,sunPower:4.6,dome:`#cfe6ff`,domePower:2.1,top:`#4fa8e8`,low:`#d9f3f0`,cloud:[1.05,1.05,1.02],fog:[120,1500],tone:7,exposure:1.02,shafts:1.6,ink:`#3a2f3c`,edge:.35,leafy:!0,night:0,head:1.14,albedo:`if (gOwn < .5) { diffuseColor.rgb = pow(diffuseColor.rgb, vec3(1.12)); } roughnessFactor = max(roughnessFactor, .5);`,lit:`{ float nl = dot(normal, directionalLights[0].direction), band = smoothstep(.03, .09, nl) * smoothstep(.4, .55, sunlit); vec3 k = diffuseColor.rgb * RECIPROCAL_PI * directionalLights[0].color; sunlit = 1.;
reflectedLight.directDiffuse = k * band * .74; float rim = pow(1. - max(dot(normal, geometryViewDir), 0.), 3.); reflectedLight.directSpecular = (k * .9 + .12) * smoothstep(.38, .5, rim) * smoothstep(-.25, .3, nl) * gOwn; }`,grade:`float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.14); c = mix(c, vec3(.62, .86, .92), .55 * (1. - exp(-pow(min(len, 3000.) / 900., 1.3))) * step(d, .9999999));`},golden:{sun:[-.93,.27,.26],sunColor:`#ff9d4a`,sunPower:6.4,dome:`#9d8fd0`,domePower:1.9,top:`#4b4a8c`,low:`#ffb169`,cloud:[1,.6,.62],fog:[9e3,9999],tone:7,exposure:1.32,shafts:2.6,ink:null,edge:0,leafy:!0,night:.35,head:1,albedo:`if (gOwn < .5) { float l0 = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(vec3(l0), diffuseColor.rgb, .7) * vec3(.9, .74, .74); } normal = normalize(mix(normal, vNormalFlat, .5)); roughnessFactor = max(roughnessFactor, .6);`,lit:`reflectedLight.directSpecular += directionalLights[0].color * vec3(1., .62, .34) * .16 * pow(1. - max(dot(normal, geometryViewDir), 0.), 3.) * smoothstep(-.3, .5, dot(normal, directionalLights[0].direction)) * sunlit * (.35 + .65 * gOwn);`,soft:.95,grade:`if (d < 1.) { float f = 1. - exp(-pow(max(len - 14., 0.) / 330., .85)); f = mix(f, (floor(f * 6.) + smoothstep(.25, .75, fract(f * 6.))) / 6., .7); float west = .5 + .5 * dot(normalize(v.xz), normalize(uDir.xz));
vec3 haze = f < .5 ? mix(vec3(.42, .2, .36), vec3(.86, .4, .33), f * 2.) : mix(vec3(.86, .4, .33), vec3(1.05, .62, .38), f * 2. - 1.); haze = mix(haze * vec3(.62, .62, .95), haze, west); c = mix(c, haze, f * .86); } else { float s = max(dot(v, uDir), 0.); c += vec3(1.2, .5, .18) * (pow(s, 7.) * .5 + pow(s, 60.) * .8); }
c += max(soft, 0.) * .5; c = mix(c, c * c * (3. - 2. * min(c, vec3(1.))), .16) + vec3(.02, .008, .026);`},miniature:{sun:[-.5,.72,.55],sunColor:`#fff2dc`,sunPower:4.8,dome:`#fff6ea`,domePower:1.9,top:`#8fd0ee`,low:`#f4efe2`,cloud:[1.1,1.08,1.02],fog:[900,4200],tone:7,exposure:1.04,shafts:0,ink:null,edge:0,leafy:!1,night:0,head:1.55,albedo:`{ float l0 = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(vec3(l0), diffuseColor.rgb, 1.12); float thumb = grain(spot.xz * 2.3 + spot.y * 3.1) * .6 + grain(spot.xy * 6. + spot.z * 5.) * .4, cl = 1. - smoothstep(20., 70., length(vViewPosition)); normal = bump(normal, -vViewPosition, thumb * .028 * cl); roughnessFactor = mix(.34, .46, thumb); }`,soft:0,after:`float far = len / max(uFocus, .1), blur = clamp(abs(1. - 1. / max(far, .02)) * 2.5 - .2, 0., 1.); c = mix(c, soft, smoothstep(0., .8, blur)); c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.08); vec2 e = q - .5; c *= 1. - dot(e, e) * .5;`},night:{sun:[-.4,.75,-.5],sunColor:`#7f9fe0`,sunPower:.42,dome:`#6f86c8`,domePower:.46,top:`#070c1c`,low:`#26283f`,cloud:[.07,.075,.12],fog:[60,1100],tone:4,exposure:1.3,shafts:.6,rain:!0,ink:null,edge:0,leafy:!0,night:1,head:1,albedo:`${n4(`.8`)} if (gOwn < .5 && facing.y > .8) { diffuseColor.rgb *= ${g2.maps?`mix(.75, mix(.46, .3, gPool), gWet)`:`.42`}; roughnessFactor = ${g2.maps?`mix(roughnessFactor, mix(roughnessFactor * .45, .3, gPool), gWet)`:`mix(.95, .35, gWet)`}; }`,soft:.8,grade:`c += damp; c += max(soft, 0.) * .85; c = mix(c, vec3(.022, .028, .046), .6 * (1. - exp(-min(len, 900.) / 260.)));
${g2.film?`{ vec2 e = q - .5; c *= 1. - dot(e, e) * .5; }`:`c += vec3(.0025, .0032, .005) * (1. - smoothstep(0., .12, dot(c, vec3(.33)))); { float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c = mix(c * vec3(.86, 1., 1.14), c * vec3(1.05, 1., .93), smoothstep(.03, .5, l)); vec2 e = q - .5; c *= 1. - dot(e, e) * .55; c *= 1. + (h1(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .02; }`}`}},i4=`gq-look`,a4=new URLSearchParams(location.search),o4=e=>e===`night`||e===`day`||e===`simple`?e:null,s4=a4.get(`style`)??``,c4=a4.get(`look`),l4=null;try{l4=localStorage.getItem(i4)}catch{}var u4=r4[s4]?`night`:c4===`rich`?`day`:o4(c4)??o4(l4)??(matchMedia(`(pointer: coarse)`).matches?`simple`:`night`),d4=r4[s4]?s4:u4===`night`?`night`:``,Q=r4[d4]??null,f4=!!Q?.ink,p4=Q?.night===1?`#c01a20`:Z.car.color;function m4(e){return e.blending=5,e.blendSrc=204,e.blendDst=205,e.blendSrcAlpha=200,e.blendDstAlpha=201,e}function h4(e,t,n,r,i){return new tl(new _f(e,t).rotateX(-Math.PI/2).translate(0,.045,0),m4(new ep({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q; void main() { q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 q; void main() { gl_FragColor = vec4(.01, .012, .02, ${n.toFixed(2)} * (${r})); }`})),i)}function g4(e){let[t,n,r]=Q.sun,i=new fs({color:`#0b1020`,transparent:!0,opacity:.5,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilZPass:vt});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,c3),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vOn;`).replace(`#include <project_vertex>`,`mat4 whole = modelMatrix * instanceMatrix; vec4 w = whole * vec4(transformed, 1.); float base = (whole * vec4(0., 0., 0., 1.)).y, h = max(w.y - base, 0.);
w.xz -= vec2(${(t/n).toFixed(4)}, ${(r/n).toFixed(4)}) * h; w.y = base + .03; vOn = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vOn;
${l3}`).replace(`#include <color_fragment>`,`diffuseColor.a *= smoothstep(-1.1, -.25, vOn.y - land(vOn.xz).x);`)},e(i)}var _4=class{whole;group=new hi;at=new W(1e9,0);list=[];data=new Uint8Array(1048576);map;kinds=[];constructor(e,t,n,r){this.whole=r;for(let r of e)if(![`footway`,`path`,`cycleway`,`steps`,`service`,`track`].includes(r.k))for(let e of r.l){let r=9,i=1;for(let a=0;a+3<e.length;a+=2){let o=e[a+2]-e[a],s=e[a+3]-e[a+1],c=Math.hypot(o,s)||1;for(;r<c;r+=17){i=-i;let l=e[a]+o/c*r-s/c*6.6*i,u=e[a+1]+s/c*r+o/c*6.6*i;n(l,u)&&this.list.push([l,u,t(l,u),Math.atan2(s/c*i,-o/c*i)])}r-=c}}this.map=new gc(this.data,512,512),this.map.minFilter=this.map.magFilter=s,c3.uLamp.value=this.map;let i=new np({color:`#20252c`,roughness:.5,metalness:.6}),a=(e,t,n,r,i=10)=>new lu(t,e,n,i,1).translate(0,r+n/2,0),o=new fs({color:new J(9,5.4,2.4)}),c=new rd(new G(0,6.1,0),new G(0,7.25,.15),new G(0,7.3,1.75)),l=new vf(1,14,9).scale(.17,.085,.42).translate(0,7.3,2),u=[a(.17,.15,.5,0),a(.095,.062,5.7,.45),new yf(c,10,.045,8),l],d=new vf(1,12,6).scale(.125,.06,.29).translate(0,7.245,2.02),f=[a(.16,.13,.35,0),a(.12,.07,.25,.35),a(.055,.045,3.2,.55),a(.05,.13,.16,3.72),new uu(.24,.2,10).translate(0,4.38,0),new vf(.04,8,6).translate(0,4.51,0)],p=a(.12,.165,.42,3.87);for(let[e,t]of[[u,d],[f,p]]){let n={pole:new tl(w2(e),i,400),bulb:new tl(t,o,400),n:0};n.pole.frustumCulled=n.bulb.frustumCulled=!1,this.kinds.push(n),this.group.add(n.pole,n.bulb)}this.dots.frustumCulled=!1,this.group.add(this.dots),this.city()}walks(e,t,n){let r=new Map,i=(e,t)=>Math.floor(e/21)*4096+Math.floor(t/21),a=(e,t)=>{let n=i(e,t),a=r.get(n);a?a.push([e,t]):r.set(n,[[e,t]])},o=(e,t)=>{for(let n=-1;n<2;n++)for(let a=-1;a<2;a++)for(let[o,s]of r.get(i(e+n*21,t+a*21))??[])if(Math.hypot(o-e,s-t)<21)return!1;return!0};for(let[e,t]of this.list)a(e,t);e.next.forEach((r,i)=>{for(let s of r)if(s.to>i&&!s.flags){let r=e.x[s.to]-e.x[i],c=e.z[s.to]-e.z[i],l=Math.hypot(r,c);for(let s=2;s<l;s+=6){let u=e.x[i]+(r*s-c*1.7)/l,d=e.z[i]+(c*s+r*1.7)/l;o(u,d)&&n(u,d)&&(a(u,d),this.list.push([u,d,t(u,d),99]))}}}),this.city(),this.at.x=1e9}city(){let e=1024,[t,n,r]=this.whole,i=e/r,a=new Float32Array(e*e),o=new Float32Array(e*e),c=new Uint8Array(e*e*4),l=[];for(let[r,s,c]of this.list){l.push(r,c+6.35,s);let u=Math.round((r-t)*i),d=Math.round((s-n)*i);for(let l=-6;l<=6;l++)for(let f=-6;f<=6;f++){let p=u+f,m=d+l;if(p<0||m<0||p>=e||m>=e)continue;let h=((p+.5)/i+t-r)**2+((m+.5)/i+n-s)**2,g=m*e+p;a[g]+=Math.max(0,230/(h+36)**1.5-.02)*.9,o[g]=c}}for(let e=0;e<a.length;e++)c[e*4]=Math.min(255,a[e]*200),c[e*4+1]=Math.min(255,Math.max(0,(o[e]-c3.uBase.value)/160*255));c3.uLampF.value?.dispose();let u=new gc(c,e,e);u.minFilter=u.magFilter=s,u.needsUpdate=!0,c3.uLampF.value=u,c3.uLampFar.value.set(t,n,1/r,1),this.dots.geometry.dispose(),this.dots.geometry=new Co().setAttribute(`position`,new Y(l,3))}dots=new eu(new Co,new ep({transparent:!0,depthWrite:!1,blending:2,premultipliedAlpha:!0,uniforms:{uAt:{value:this.at}},vertexShader:`uniform vec2 uAt; varying float vK; void main() { vec4 v = viewMatrix * vec4(position, 1.); float d = -v.z; vec2 o = abs(position.xz - uAt); vK = max(o.x, o.y) < 250. ? 0. : 1. / (1. + d * d * 2e-7); gl_Position = projectionMatrix * v; gl_PointSize = vK > 0. ? clamp(900. / d, 1.6, 5.) : 0.; }`,fragmentShader:`varying float vK; void main() { float r = length(gl_PointCoord - .5) * 2.; if (vK <= 0. || r > 1.) discard; gl_FragColor = vec4(vec3(2.6, 1.5, .68) * vK * (1. - r * r), 0.); }`}));close=[];ball=new po(new G,9);same=new t4;m=new q;show(e){let t=this.close.flatMap(([t,n,r],i)=>(this.ball.center.set(t,r+4,n),e.intersectsSphere(this.ball)?[i]:[]));if(t.push(-this.at.x,-this.at.y),!this.same.check(t)){for(let e of this.kinds)e.n=0;for(let e of t.slice(0,-2)){let[t,n,r,i]=this.close[e],a=i>50,o=this.kinds[+!!a];o.n<400&&(this.m.makeRotationY(a?0:i).setPosition(t,r,n),o.pole.setMatrixAt(o.n,this.m),o.bulb.setMatrixAt(o.n++,this.m))}for(let e of this.kinds){e.pole.count=e.bulb.count=e.n;for(let t of[e.pole,e.bulb])t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,e.n*16);e.pole.instanceMatrix.needsUpdate=e.bulb.instanceMatrix.needsUpdate=!0}}}aim(e,t){let n=0,r=0,i=0,a=0;for(let[t,o,s,c]of this.close){let l=t-e.x,u=o-e.z,d=l*l+u*u;if(d>900)continue;let f=s+(c>50?3.6:7.5)-e.y-1,p=Math.sqrt(d+f*f),m=1/(p*p*p*p);r+=l/p*m,i+=f/p*m,a+=u/p*m,n+=1/(p*p*p)}return n&&(t.set(r,i,a).normalize(),t.y<.45&&(t.y=.45,t.normalize())),(g2.shadow?.38:.25)+.42*Math.min(1,n*500)}update(e,t){if(Math.hypot(e-this.at.x,t-this.at.y)<110)return;this.at.set(e,t);let n=Math.round(e)-256,r=Math.round(t)-256,i=new Float32Array(262144),a=new Float32Array(262144),o=new Float32Array(262144),s=new Float32Array(262144),c=new Float32Array(262144);this.close=[];for(let[l,u,d,f]of this.list)if(!(Math.abs(l-e)>250||Math.abs(u-t)>250)){this.close.push([l,u,d,f]);for(let e=-20;e<=20;e++)for(let t=-20;t<=20;t++){let f=Math.round(l-n)+t,p=Math.round(u-r)+e;if(f<0||p<0||f>511||p>511)continue;let m=(n+f+.5-l)**2+(r+p+.5-u)**2,h=p*512+f,g=Math.max(0,230/(m+36)**1.5-.02)*.9,_=1/Math.sqrt(m+40);i[h]+=g,s[h]+=(l-n-f-.5)*_*g,c[h]+=(u-r-p-.5)*_*g,g>a[h]&&(a[h]=g,o[h]=d)}}for(let e=0;e<i.length;e++){this.data[e*4]=Math.min(255,i[e]*200),this.data[e*4+1]=Math.min(255,Math.max(0,(o[e]-c3.uBase.value)/160*255));let t=i[e]||1;this.data[e*4+2]=127.5+127*s[e]/t,this.data[e*4+3]=127.5+127*c[e]/t}this.map.needsUpdate=!0,c3.uLampArea.value.set(n,r,1/512,1)}},v4=d4===`night`,y4=v4?g2.ao:0,b4=v4&&g2.plane>0,x4=g2.glow||16,S4=1,C4=(e,t=T,n=1,r=e)=>new lr(e,r,{type:_,format:t,count:n,minFilter:s,magFilter:s,depthBuffer:!1}),w4=class{r;cam=new ah(-1,1,1,-1,0,1);scene=new wi;quad;constructor(e){this.r=e;let t=new Co;t.setAttribute(`position`,new Y([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new rc(t),this.quad.frustumCulled=!1,this.scene.add(this.quad)}draw(e,t,n=0){this.quad.material=e,this.r.setRenderTarget(t,n),this.r.render(this.scene,this.cam)}},T4=(e,t,n=!1)=>new ep({uniforms:e,fragmentShader:t,depthTest:!1,depthWrite:!1,toneMapped:!1,glslVersion:n?St:null,vertexShader:`${n?`out`:`varying`} vec2 q; void main() { q = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`}),E4=class{r;scene;map;size;ready=!1;screen;cam=new ah(-1,1,1,-1,1,2e3);top;walls;front;back;far;job=null;seen=-1;at=new W(1e9,0);farAt=-1;topMat;wallMat;reach;bounce;slope;dir;constructor(e,t,n,r,i,a=512){this.r=e,this.scene=t,this.map=n,this.size=a,this.screen=new w4(e),c3.uBase.value=n.base-S4;let o=r.position.clone().normalize(),s=Math.hypot(o.x,o.z);this.slope=o.y/s,this.dir=new W(o.x/s,o.z/s),this.top=C4(1024),this.top.depthBuffer=!0,this.walls=C4(512),this.walls.depthBuffer=!0;let c=(e,t)=>({land:[C4(e,A),C4(e,A)],gi:[C4(t,T,2),C4(t,T,2)],area:new sr});this.front=c(1024,256),this.back=c(1024,256),this.far=c(1024,256);let l=`vec4 w = vec4(transformed, 1.);
#ifdef USE_INSTANCING
w = instanceMatrix * w;
#endif
w = modelMatrix * w;`;this.topMat=new ep({vertexColors:!0,side:2,toneMapped:!1,uniforms:{uBase:c3.uBase},vertexShader:`#include <common>
#include <color_pars_vertex>
varying float vH; void main() {
#include <color_vertex>
vec3 transformed = position; ${l} vH = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`#include <common>
#include <color_pars_fragment>
varying float vH; uniform float uBase; void main() { gl_FragColor = vec4(vColor.rgb, vH - uBase); }`}),this.wallMat=new ep({vertexColors:!0,side:2,toneMapped:!1,vertexShader:`#include <common>
#include <color_pars_vertex>
attribute vec2 aWall; attribute vec4 aStyle; varying float vUp, vShop; void main() {
#include <color_vertex>
vShop = aStyle.z > 12.5 && aStyle.z < 13.5 ? 1. : 0.; vec3 transformed = position; vUp = abs(normal.y); transformed.xz += normal.xz * (aWall.y < .6 ? 1. : -5.); ${l} gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`#include <common>
#include <color_pars_fragment>
varying float vUp, vShop; void main() { if (vUp > .3) discard; gl_FragColor = vec4(vColor.rgb, 1. + vShop); }`}),this.reach=T4({uFrom:{value:null},uStep:{value:new W},uDrop:{value:0},uFirst:{value:0}},`
varying vec2 q; uniform sampler2D uFrom; uniform vec2 uStep; uniform float uDrop, uFirst;
vec2 get(vec2 p) { vec4 t = textureLod(uFrom, p, 0.); return uFirst > .5 ? t.aa : t.rg; }
void main() { vec2 a = get(q); gl_FragColor = vec4(max(a.r, get(q + uStep).r - uDrop), a.g, 0., 1.); }`);let u=e=>new G(e.color.r,e.color.g,e.color.b).multiplyScalar(e.intensity);this.bounce=T4({uTop:{value:null},uWall:{value:null},uLand:{value:null},uUp:{value:null},uCell:{value:0},uFirst:{value:0},uSun:{value:u(r)},uSky:{value:u(i)},uDir:{value:new sr(this.dir.x,-this.dir.y,o.y,s)}},`
in vec2 q; layout(location = 0) out vec4 oUp; layout(location = 1) out vec4 oSide;
uniform sampler2D uTop, uWall, uLand, uUp; uniform float uCell, uFirst; uniform vec3 uSun, uSky; uniform vec4 uDir;
const float R[7] = float[7](1.6, 3.6, 7., 12., 20., 34., 58.);
void main() {
  float y = textureLod(uLand, q, 0.).g; vec3 up = vec3(0.), ground = vec3(0.), sides = vec3(0.); float shut = 0., seen = 0.;
  for (int i = 0; i < 12; i++) {
    float a = (float(i) + .37) * .5235988, high = 0., litBefore = 1.; vec2 d = vec2(cos(a), sin(a));
    for (int j = 0; j < 7; j++) {
      vec2 p = q + d * R[j] * uCell; if (abs(p.x - .5) > .5 || abs(p.y - .5) > .5) break;
      vec2 l = textureLod(uLand, p, 0.).rg; vec3 c = textureLod(uTop, p, 0.).rgb; vec4 prev = uFirst > .5 ? vec4(0., 0., 0., 1.) : textureLod(uUp, p, 0.);
      float lit = smoothstep(-1.1, -.25, l.g - l.r), t = max(l.g - y, 0.) / R[j], s = t * t / (1. + t * t);
      if (s > high) {
        vec4 w = textureLod(uWall, p, 0.); vec3 tint = w.a > .5 ? w.rgb : c;
        vec3 b = tint * (uSun * uDir.w * max(dot(-d, uDir.xy), 0.) * litBefore + uSky * .5 * prev.a + prev.rgb * .5)${v4?` + vec3(1.5, .95, .5) * step(1.5, w.a) * step(R[j], 13.)`:``};
        up += b * (s - high); sides += b * (s - high); high = s;
      }
      if (j < 5 && l.g - y < 1.5) { float w = 1. / (1. + R[j] * .15); ground += w * c * (uSun * uDir.z * lit + uSky * prev.a + prev.rgb); seen += w; }
      litBefore = lit;
    }
    shut += high;
  }
  oUp = vec4(up / 12., 1. - shut / 12.); oSide = vec4(.5 * ground / max(seen, 1.) + .25 * sides / 12., 1.);
}`,!0)}look(e,t,n,r){let i=1/e.z,a=this.cam,o=this.scene.background,s=new J,c=this.r.getClearAlpha();this.r.getClearColor(s),a.left=-i/2,a.right=i/2,a.top=i/2,a.bottom=-i/2,a.position.set(e.x+i/2,this.map.base+900,e.y+i/2),a.rotation.set(-Math.PI/2,0,0),a.updateProjectionMatrix(),a.updateMatrixWorld(),a.layers.set(r),this.scene.background=null,this.scene.overrideMaterial=n,this.r.setRenderTarget(t),this.r.setClearColor(0,0),this.r.clear(),this.r.render(this.scene,a),this.scene.overrideMaterial=null,this.scene.background=o,this.r.setClearColor(s,c)}*bake(e,t,n,r){e.area.set(t,n,1/r,1),this.look(e.area,this.top,this.topMat,1),this.look(e.area,this.walls,this.wallMat,2),yield;let i=r/e.land[0].width,a=this.reach.uniforms,o=Math.min(9,Math.ceil(Math.log2(130/i))),s=0;for(let t=0;t<o;t++){let n=i*2**t;a.uFirst.value=+!t,a.uFrom.value=t?e.land[1-s].texture:this.top.texture,a.uStep.value.set(this.dir.x,-this.dir.y).multiplyScalar(n/r),a.uDrop.value=n*this.slope,this.screen.draw(this.reach,e.land[s]),s=1-s,t%2&&(yield)}let c=e.land[1-s],l=this.bounce.uniforms,u=0;l.uTop.value=this.top.texture,l.uWall.value=this.walls.texture,l.uLand.value=c.texture,l.uCell.value=1/r;for(let t=0;t<3;t++)l.uFirst.value=+!t,l.uUp.value=e.gi[1-u].textures[0],this.screen.draw(this.bounce,e.gi[u]),u=1-u,yield;let d=e.gi[1-u],f=e===this.far;c3[f?`uLandF`:`uLandN`].value=c.texture,c3[f?`uUpF`:`uUpN`].value=d.textures[0],c3[f?`uSideF`:`uSideN`].value=d.textures[1],c3[f?`uAreaF`:`uAreaN`].value.copy(e.area)}step(e,t,n,r){if(!this.job){if(Math.hypot(e-this.at.x,t-this.at.y)>70||n!==this.seen){this.at.set(e,t),this.seen=n;let r=this.size,i=e=>Math.round(e-r/2),a=this.back;this.job=(function*(n){yield*n.bake(a,i(e),i(t),r),n.back=n.front,n.front=a,n.ready=!0})(this)}else if(r&&this.farAt<0){this.farAt=n;let e=this.map;this.job=this.bake(this.far,e.x0,e.z0,Math.max(e.w,e.h))}else return}do this.job.next().done&&(this.job=null);while(this.job&&!this.ready);this.r.setRenderTarget(null)}},e3=64,t3=e3/256,n3=class{r;scene;base;screen;cam=new ah(-32,e3/2,-32,e3/2,1,2e3);mask=C4(256);state=[C4(256),C4(256)];on=0;owed=0;at=new W(1e9,0);seen=-1;maskMat;flow;level;prev=new G(1e9,0,0);constructor(e,t,n,r){this.r=e,this.scene=t,this.base=n,this.screen=new w4(e),this.mask.depthBuffer=!0,this.maskMat=new ep({vertexColors:!0,side:2,toneMapped:!1,vertexShader:`#include <common>
#include <color_pars_vertex>
varying float vH; void main() {
#include <color_vertex>
vec4 w = modelMatrix * vec4(position, 1.); vH = w.y; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`#include <common>
#include <color_pars_fragment>
varying float vH; void main() { gl_FragColor = vec4(abs(vColor.a * 255. - ${r}.) < .5 ? 1. : 0., vH - ${n.toFixed(2)}, 0., 1.); }`});let i=`varying vec2 q; uniform sampler2D uState, uMask; uniform vec2 uShift; const float T = 1. / 256.; float wet(vec2 p) { return textureLod(uMask, p, 0.).r; }
`,a=()=>({uState:{value:null},uMask:{value:this.mask.texture},uShift:{value:new W},uWho:{value:new sr},uDrop:{value:new G}});this.flow=T4(a(),`${i}uniform vec4 uWho;
void main() {
  vec2 p = q + uShift; vec4 s = textureLod(uState, p, 0.); vec2 v = textureLod(uState, p - s.yz / 60. / ${e3}., 0.).yz;
  float L = wet(q - vec2(T, 0.)), R = wet(q + vec2(T, 0.)), D = wet(q - vec2(0., T)), U = wet(q + vec2(0., T));
  float hL = mix(s.x, textureLod(uState, p - vec2(T, 0.), 0.).x, L), hR = mix(s.x, textureLod(uState, p + vec2(T, 0.), 0.).x, R), hD = mix(s.x, textureLod(uState, p - vec2(0., T), 0.).x, D), hU = mix(s.x, textureLod(uState, p + vec2(0., T), 0.).x, U);
  v -= 9.8 / 60. * vec2(hR - hL, hU - hD) / ${(2*t3).toFixed(3)};
  float far = 8. * T; vec2 bed = vec2(textureLod(uMask, q + vec2(far, 0.), 0.).g - textureLod(uMask, q - vec2(far, 0.), 0.).g, textureLod(uMask, q + vec2(0., far), 0.).g - textureLod(uMask, q - vec2(0., far), 0.).g) / 4.;
  v -= clamp(bed, -.12, .12) * min(min(wet(q + vec2(far, 0.)) + wet(q - vec2(far, 0.)) + wet(q + vec2(0., far)) + wet(q - vec2(0., far)), 1.), 1.) * 3. / 60.;
  vec2 to = (q - uWho.xy) * ${e3}.; v = mix(v, uWho.zw, .5 * exp(-dot(to, to) / .05));
  v *= .985; if (L < .5) v.x = max(v.x, 0.); if (R < .5) v.x = min(v.x, 0.); if (D < .5) v.y = max(v.y, 0.); if (U < .5) v.y = min(v.y, 0.);
  gl_FragColor = vec4(s.x, clamp(v, -3., 3.) * wet(q), 1.);
}`),this.level=T4(a(),`${i}uniform vec3 uDrop;
void main() {
  vec4 s = textureLod(uState, q, 0.); vec2 x = vec2(T, 0.), y = vec2(0., T); float w = wet(q);
  float spread = (textureLod(uState, q + x, 0.).y - textureLod(uState, q - x, 0.).y + textureLod(uState, q + y, 0.).z - textureLod(uState, q - y, 0.).z) / ${(2*t3).toFixed(3)};
  float mean = 0., n = 0.; for (int i = 0; i < 4; i++) { vec2 p = q + (i == 0 ? x : i == 1 ? -x : i == 2 ? y : -y); float k = wet(p); mean += k * textureLod(uState, p, 0.).x; n += k; } mean = n > 0. ? mean / n : s.x;
  vec2 to = (q - uDrop.xy) * ${e3}.; float h = mix(s.x, mean, .06) - .3 / 60. * spread - uDrop.z * exp(-dot(to, to) / .05);
  vec2 rim = abs(q - .5); h *= .998 * (1. - .1 * smoothstep(.44, .5, max(rim.x, rim.y)));
  gl_FragColor = vec4(clamp(h, -.25, .25) * w, s.yz * w, 1.);
}`)}update(e,t,n,r,i){if(c3.uPool.value.w=+!r,r){this.prev.x=1e9;return}let a=new W,o=this.at;if(Math.max(Math.abs(t.x-o.x),Math.abs(t.z-o.y))>12||i!==this.seen){let e=Math.round(t.x/t3)*t3,n=Math.round(t.z/t3)*t3;o.x<1e8&&a.set((e-o.x)/e3,(n-o.y)/e3),o.set(e,n),this.seen=i;let r=this.cam,s=this.scene.background;r.position.set(e,this.base+900,n),r.rotation.set(-Math.PI/2,0,0),r.updateProjectionMatrix(),r.updateMatrixWorld(),r.layers.set(3),this.scene.background=null,this.scene.overrideMaterial=this.maskMat,this.r.setRenderTarget(this.mask),this.r.clear(),this.r.render(this.scene,r),this.scene.overrideMaterial=null,this.scene.background=s,c3.uPool.value.set(e-e3/2,n-e3/2,1/e3,1),this.owed=Math.max(this.owed,1/60)}this.owed=Math.min(this.owed+e,.05);let s=this.flow.uniforms,c=this.level.uniforms,l=e?(t.x-this.prev.x)/e:0,u=e?(t.z-this.prev.z)/e:0,d=n&&Math.hypot(l,u)<40;for(;this.owed>=1/60-1e-6;)this.owed-=1/60,s.uShift.value.copy(a),a.set(0,0),d?s.uWho.value.set((t.x-o.x)/e3+.5,(t.z-o.y)/e3+.5,l,u):s.uWho.value.set(9,9,0,0),Math.random()<.25?c.uDrop.value.set(Math.random(),Math.random(),.02):d&&Math.hypot(l,u)>.5?c.uDrop.value.set(s.uWho.value.x,s.uWho.value.y,.015):c.uDrop.value.z=0,s.uState.value=this.state[this.on].texture,this.screen.draw(this.flow,this.state[1-this.on]),c.uState.value=this.state[1-this.on].texture,this.screen.draw(this.level,this.state[this.on]);c3.uWaves.value=this.state[this.on].texture,this.prev.copy(t),this.r.setRenderTarget(null)}},r3=`float h1(vec2 p) { vec3 k = fract(vec3(p.xyx) * .1031); k += dot(k, k.yzx + 33.33); return fract((k.x + k.y) * k.z); } float n1(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }`,i3=class{r;screen;main;raw=C4(4,T,2);low=C4(4,T,2);blur;size=new W;march;mix;focus={value:6};softA=C4(4);softB=C4(4);shrink;spread;past=[C4(4),C4(4)];turn=0;count=0;wetA=C4(4);wetB=C4(4);blend;mirror;streak;rain=new wi;aoA=C4(4,A);aoB=C4(4,A);shut=null;even=null;smear=null;rush=C4(4);motion=0;dt=1/60;before=new q;now=new q;depth;plane=null;reflect(e){this.plane=e;let t=this.mirror.uniforms;t.uPlane.value=e.to.texture,t.uPlaneAt.value=e.at}over(e){this.rain.add(e)}constructor(e,t,n,r){this.r=e,this.screen=new w4(e),this.main=new lr(4,4,{type:_,samples:v4?0:Q?4:2,stencilBuffer:!!Q,depthTexture:Q?new iu(4,4,b,void 0,void 0,void 0,void 0,void 0,void 0,D):new iu(4,4,h)});let i={value:t.position.clone().normalize()},a={value:new G(t.color.r,t.color.g,t.color.b).multiplyScalar(t.intensity/Math.PI)},o={value:new G(n.r,n.g,n.b)},c={uInv:{value:new q},uEye:{value:new G},uDir:i,uDepth:{value:this.main.depthTexture}},l=`uniform mat4 uInv; uniform vec3 uEye, uDir; uniform sampler2D uDepth;
vec3 to(vec2 p, float d) { vec4 v = uInv * vec4(vec3(p, d) * 2. - 1., 1.); return v.xyz / v.w - uEye; }
`;this.march=T4({...c,...Object.fromEntries([`uLandN`,`uLandF`,`uAreaN`,`uAreaF`,`uBase`,`uTime`,`uLamp`,`uLampArea`,`uLampF`,`uLampFar`,`uBeam`,`uAim`,`uUpN`].map(e=>[e,c3[e]])),uPuffs:{value:function(){let e=new Uint8Array(65536),t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=e=>{let t=Float32Array.from({length:e*e*e*3},n);return(n,r,i)=>{let a=9,o=Math.floor(n*e),s=Math.floor(r*e),c=Math.floor(i*e);for(let l=-1;l<2;l++)for(let u=-1;u<2;u++)for(let d=-1;d<2;d++){let f=((o+l+e)%e*e*e+(s+u+e)%e*e+(c+d+e)%e)*3,p=o+l+t[f]-n*e,m=s+u+t[f+1]-r*e,h=c+d+t[f+2]-i*e;a=Math.min(a,p*p+m*m+h*h)}return 1-Math.min(1,Math.sqrt(a))}},i=r(4),a=r(8),o=r(12);for(let t=0,n=0;t<32;t++)for(let r=0;r<32;r++)for(let s=0;s<32;s++){let c=s/32,l=r/32,u=t/32,d=a(c,l,u);e[n++]=255*(i(c,l,u)*.7+d*.3),e[n++]=255*(d*.5+o(c,l,u)*.5)}let c=new fr(e,32,32,32);return c.format=A,c.minFilter=c.magFilter=s,c.wrapS=c.wrapT=c.wrapR=mu,c.needsUpdate=!0,c}()},uTexel:{value:new W},uSun:a,uHaze:o,uShafts:{value:Q?Q.shafts:3.4},uSkyLit:{value:new G(...Q?.cloud??[1,1,1])}},`
precision highp sampler3D; in vec2 q; layout(location = 0) out vec4 oAir; layout(location = 1) out vec4 oCloud; uniform sampler3D uPuffs; uniform vec2 uTexel; uniform vec3 uSun, uHaze; uniform float uTime, uShafts; uniform vec3 uSkyLit;
${l}${l3}${v4?`${f3}
uniform vec4 uBeam[5]; uniform vec3 uAim[5]; uniform sampler2D uUpN;`:``}
const float LOW = 520., HIGH = 900.;
float cloud(vec3 p, bool fine) {
  float h = (p.y - uBase - LOW) / (HIGH - LOW); if (h < 0. || h > 1.) return 0.; p.x -= uTime * 7.;
  float n = textureLod(uPuffs, p / vec3(2600., 1500., 2600.), 0.).r * .62 + textureLod(uPuffs, p / 890. + .37, 0.).r * .38, shape = smoothstep(0., .12, h) * (1. - smoothstep(.35, 1., h));
  float d = n * (.55 + .45 * shape) - .5 + .06 * shape; if (d <= 0.) return 0.;
  if (fine) d -= (1. - textureLod(uPuffs, p / 240., 0.).g) * .11 * (1. - smoothstep(.0, .22, d)); return clamp(d * 9., 0., 1.) * shape;
}
float hg(float c, float g) { return (1. - g * g) / (12.566 * pow(1. + g * g - 2. * g * c, 1.5)); }
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy) & 3; int bx = px.x ^ px.y; float dots = float(((bx & 1) << 3) | ((px.y & 1) << 2) | (bx & 2) | ((px.y & 2) >> 1)) / 16. + .03125;
  float d = textureLod(uDepth, q, 0.).r, open = d; for (int i = 0; i < 4; i++) open = max(open, textureLod(uDepth, q + (vec2(i & 1, i >> 1) * 2. - 1.) * uTexel * 2., 0.).r);
  vec3 v = to(q, d); float len = length(v); v /= len; float c = dot(v, uDir);
  ${v4?`// glow of street lamps in the wet air
  float end = min(len, 130.), sum = 0., white = 0., past = 0.; vec3 shop = vec3(0.); for (int i = 0; i < ${x4}; i++) { float a = (float(i) + dots) / ${x4}.; float t = end * a * a; vec3 p = uEye + v * t;
    ${g2.glow?`vec4 l = lampFrom(p, vec2(0.)); float up = p.y - uBase - l.g * 160., mist = ${g2.mist?`.6 + 2.8 * smoothstep(.42, .72, textureLod(uPuffs, vec3(p.xz * .043 + uTime * vec2(.011, .006), p.y * .07 - uTime * .004).xzy, 0.).r) * exp(-max(up, 0.) * .38)`:`1.`};
    vec2 aside = l.ba * 2.008 - 1.004; float off = min(dot(aside, aside), .96), out_ = 6.4 * sqrt(off / (1. - off)), cone = smoothstep(1.15, .35, out_ / max((7.3 - up) * .85, .12)) * step(up, 7.3); // under each lamp the light falls in a cone
    sum += l.r * (1. + 16. * cone) * mist * (t - past);
    vec2 at = (p.xz - uAreaN.xy) * uAreaN.z; if (abs(at.x - .5) < .49 && abs(at.y - .5) < .49) { vec3 u = textureLod(uUpN, vec2(at.x, 1. - at.y), 0.).rgb; shop += max(u.r - u.b * .9, 0.) * vec3(1., .66, .36) * exp(-max(up - 2.2, 0.) * 1.1) * mist * (t - past); }`:`sum += lampAt(p, vec2(0.)) * (t - past);`}
    for (int k = 0; k < 5; k++) { vec3 to = p - uBeam[k].xyz; float far = dot(to, to); if (uBeam[k].w <= 0. || far > 400.) continue; far = sqrt(far); white += smoothstep(.93, 1., dot(to / far, uAim[k])) / (1. + far * far * .03) * uBeam[k].w * (t - past); } past = t; }
  oAir = vec4((vec3(1., .6, .3) * sum * ${g2.glow?`.0022`:`.0042`} + ${g2.glow?`shop * .027 +`:``} vec3(1., .92, .78) * white * .02) * uShafts, len);`:`// sunlight in the air: each step is bright only if the sun reaches it
  float end = min(len, 300.), sum = 0., past = 0.; for (int i = 0; i < 22; i++) { float a = (float(i) + dots) / 22.; float t = end * a * a; vec3 p = uEye + v * t; sum += smoothstep(-1., 1., p.y - land(p.xz).x) * (t - past) * exp(-max(p.y - uBase - 40., 0.) / 70.); past = t; }
  oAir = vec4(uSun * sum * .0035 * (hg(c, .62) + .02) * uShafts, len);`}
  oCloud = vec4(0., 0., 0., 1.);
  ${d3?`if (false) {`:`if (open >= 1. && abs(v.y) > .012) {`}
    float a = (uBase + LOW - uEye.y) / v.y, b = (uBase + HIGH - uEye.y) / v.y, t0 = max(min(a, b), 0.), t1 = min(max(a, b), 11000.);
    if (t1 > t0) {
      float dt = min((t1 - t0) / 26., 110.), t = t0 + dt * dots, T = 1.; vec3 sum = vec3(0.); float glow = mix(hg(c, .7), hg(c, -.15), .55) * 9., mist = 0.;
      for (int i = 0; i < 26 && T > .03; i++, t += dt) {
        vec3 p = uEye + v * t; float k = cloud(p, true); if (k <= 0.) continue;
        float s = cloud(p + uDir * 45., false) * 45. + cloud(p + uDir * 120., false) * 85. + cloud(p + uDir * 260., false) * 140., h = (p.y - uBase - LOW) / (HIGH - LOW);
        vec3 lit = uSun * glow * (exp(-s * .02) + .28 * exp(-s * .005)) * .85 + mix(vec3(.36, .45, .58), vec3(.72, .82, .95), h) * uSkyLit;
        float gone = exp(-k * dt * .02); sum += T * (1. - gone) * lit; mist += T * (1. - gone) * t; T *= gone;
      }
      float far = 1. - exp(-pow(mist / max(1. - T, .001) / 6500., 2.)); oCloud = vec4(mix(sum, uHaze * (1. - T), far), T); // far clouds melt into the horizon
    }
  }
}`,!0),this.blur=T4({uAir:{value:this.raw.textures[0]},uCloud:{value:this.raw.textures[1]}},`
in vec2 q; layout(location = 0) out vec4 oAir; layout(location = 1) out vec4 oCloud; uniform sampler2D uAir, uCloud;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(uAir, 0) - 1; float len = min(texelFetch(uAir, at, 0).a, 300.), sum = 0.; vec3 air = vec3(0.); vec4 cloud = vec4(0.);
  for (int i = 0; i < 16; i++) { ivec2 p = clamp(at + ivec2(i & 3, i >> 2) - 2, ivec2(0), top); vec4 a = texelFetch(uAir, p, 0); float w = 1. / (.15 + abs(min(a.a, 300.) - len) / len); w *= w; air += a.rgb * w; sum += w; cloud += texelFetch(uCloud, p, 0); }
  oAir = vec4(air / sum, texelFetch(uAir, at, 0).a); oCloud = cloud / 16.;
}`,!0),this.depth=this.main.depthTexture,this.blend=T4({...c,uScene:{value:this.main.texture},uPast:{value:null},uPrev:{value:this.before}},`
varying vec2 q; uniform sampler2D uScene, uPast; uniform mat4 uPrev; ${l}
vec3 squash(vec3 c) { return c / (1. + max(c.r, max(c.g, c.b))); } vec3 stretch(vec3 c) { return c / max(1. - max(c.r, max(c.g, c.b)), .002); }
vec3 sharp(vec2 p, vec2 n) { // smooth lookup that keeps detail
  vec2 s = p * n, c = floor(s - .5) + .5, f = s - c, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w = w1 + w2, a = (c - 1.) / n, b = (c + w2 / w) / n, d = (c + 2.) / n;
  vec4 r = vec4(textureLod(uPast, vec2(b.x, a.y), 0.).rgb, 1.) * w.x * w0.y + vec4(textureLod(uPast, vec2(a.x, b.y), 0.).rgb, 1.) * w0.x * w.y + vec4(textureLod(uPast, b, 0.).rgb, 1.) * w.x * w.y + vec4(textureLod(uPast, vec2(d.x, b.y), 0.).rgb, 1.) * w3.x * w.y + vec4(textureLod(uPast, vec2(b.x, d.y), 0.).rgb, 1.) * w.x * w3.y; return max(r.rgb / r.a, 0.);
}
void main() {
  vec2 n = vec2(textureSize(uScene, 0)), px = 1. / n; vec4 mid = textureLod(uScene, q, 0.); vec3 c = squash(mid.rgb), m = vec3(0.), v = vec3(0.); float near = 1.; vec2 at = q;
  for (int i = 0; i < 5; i++) { vec2 o = i == 4 ? vec2(0.) : vec2(i & 1, 1 - (i & 1)) * (i < 2 ? px : -px); vec3 t = i == 4 ? c : squash(textureLod(uScene, q + o, 0.).rgb); m += t; v += t * t; float d = textureLod(uDepth, q + o, 0.).r; if (d < near) { near = d; at = q + o; } }
  m /= 5.; v = sqrt(max(v / 5. - m * m, 0.)) * 1.2; vec2 h = q; if (mid.a < 1.5) { vec4 p = uPrev * vec4(to(at, near) + uEye, 1.); h = q + p.xy / p.w * .5 + .5 - at; }
  float keep = h.x < 0. || h.y < 0. || h.x > 1. || h.y > 1. ? 0. : .9; vec3 old = clamp(squash(sharp(h, n)), m - v, m + v); gl_FragColor = vec4(stretch(mix(c, old, keep)), mid.a);
}`),this.mirror=T4({...c,uScene:{value:null},uMark:{value:this.main.texture},uVP:{value:new q},uTime:c3.uTime,uSky:c3.uSky,uMaps:c3.uMaps,uPlane:{value:null},uPlaneAt:{value:new q},uLevel:{value:0}},`varying vec2 q; ${b4?`uniform sampler2D uPlane; uniform mat4 uPlaneAt; uniform float uLevel;`:``} ${d3?C2:``} ${u3?a3:``} uniform sampler2D uScene, uMark; uniform float uTime; uniform mat4 uVP; ${l}${r3}
/** Reflections in wet ground: follows the bounced ray across the picture until it meets something. */
vec3 wet(float d, vec3 v, float len) {
  float shine = textureLod(uMark, q, 0.).a; if (shine > 1.) return vec3(0.); if (d >= 1. || len > 160. || shine < .02) return vec3(0.); vec2 px = 1. / vec2(textureSize(uDepth, 0)); vec3 p = v * len, a = to(q + vec2(px.x, 0.), textureLod(uDepth, q + vec2(px.x, 0.), 0.).r) - p, b = to(q + vec2(0., px.y), textureLod(uDepth, q + vec2(0., px.y), 0.).r) - p, n = normalize(cross(a, b)); if (n.y < 0.) n = -n; if (n.y < .965) return vec3(0.);
  vec2 g = p.xz + uEye.xz; float pool = ${u3?`clamp(shine * 2. - 1., 0., 1.); shine = min(shine * 2., 1.)`:`smoothstep(.42, .62, n1(g * .33) * .65 + n1(g * 1.1) * .35)`}; ${u3?`vec4 k1 = cloudy(g * .55, len * .02), k2 = cloudy(g * 1.9, len * .05); vec2 rough = (k1.rg - .5) * mix(.16, .012, pool) + (k2.ba - .5) * mix(.05, .003, pool);`:`vec2 rough = (vec2(n1(g * 9.), n1(g * 9. + 40.)) - .5) * mix(.075, .008, pool) + (vec2(n1(g * 31.), n1(g * 31. + 7.)) - .5) * mix(.03, .002, pool);`}
  if (len < 26.) { // raindrops: each cell of ground gets a ring that spreads and fades, again and again
    vec2 k = g / .34, cell = floor(k); float when = uTime * 1.5 + h1(cell) * 9., life = fract(when); vec2 mid = vec2(h1(cell + floor(when)), h1(cell + floor(when) + 5.)) * .4 + .3, o = fract(k) - mid; float ro = length(o), ring = exp(-pow((ro - life * .3) * 26., 2.)) * (1. - life) * (1. - smoothstep(14., 26., len));
    rough += o / max(ro, .01) * ring * mix(.1, .3, pool);
  }
  vec3 r = reflect(v, normalize(vec3(rough.x, 1., rough.y))); float f = mix(mix(.05, .2, pool), 1., pow(1. - max(dot(-v, vec3(0., 1., 0.)), 0.), 4.)) * mix(.42, .95, pool), t = .25 + .25 * h1(gl_FragCoord.xy); vec3 hit = ${d3?`skyAt(normalize(vec3(r.x, abs(r.y), r.z)), .12)`:`vec3(.02, .022, .04)`};
  ${b4?`float flat_ = 1. - smoothstep(.5, 2.2, abs(p.y + uEye.y - uLevel)); if (flat_ > 0.) { vec4 m = uPlaneAt * vec4(p + uEye + r * 9., 1.); vec2 k = m.xy / m.w * .5 + .5; if (m.w > 0. && k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) { vec4 s = textureLod(uPlane, k, 0.); vec2 e = smoothstep(vec2(0.), vec2(.08), k) * smoothstep(vec2(0.), vec2(.08), 1. - k); hit = mix(hit, min(s.rgb, vec3(1.1)), step(-.02, s.a) * flat_ * e.x * e.y); } }`:``}
  vec4 from = uVP * vec4(p + uEye, 1.), go = uVP * vec4(r, 0.); // both in screen space, so each step is one addition
  for (int i = 0; i < 24; i++) { vec4 s = from + go * t; if (s.w <= 0.) break; vec2 k = s.xy / s.w * .5 + .5; if (k.x < 0. || k.x > 1. || k.y < 0. || k.y > 1.) break; float z = textureLod(uDepth, k, 0.).r, gap = s.w - 1. / (uInv[2][3] * (z * 2. - 1.) + uInv[3][3]); if (z < 1. && gap > 0. && gap < .5 + t * .3) { vec2 e = smoothstep(vec2(0.), vec2(.06), k) * smoothstep(vec2(0.), vec2(.06), 1. - k); hit = mix(hit, min(textureLod(uScene, k, 0.).rgb, vec3(1.1)), e.x * e.y); break; } t *= 1.28; }
  return hit * f * shine;
}
void main() { float d = textureLod(uDepth, q, 0.).r; vec3 v = to(q, d); float len = length(v); gl_FragColor = vec4(wet(d, v / len, len), len); }`),this.streak=T4({uFrom:{value:this.wetA.texture}},`varying vec2 q; uniform sampler2D uFrom; void main() { vec2 px = 1. / vec2(textureSize(uFrom, 0)); vec4 m = textureLod(uFrom, q, 0.); vec3 c = vec3(0.); float s = 0.; for (int y = -4; y <= 4; y++) { int x = (y & 1) * (y > 0 ? 1 : -1); vec4 t = textureLod(uFrom, q + vec2(x, y) * px * vec2(1., 1.5), 0.); float w = exp(-float(y * y) * .09) * step(abs(t.a - m.a), m.a * .12); c += t.rgb / (1. + max(t.r, max(t.g, t.b))) * w; s += w; } c /= max(s, .001); gl_FragColor = vec4(c / (1. - max(c.r, max(c.g, c.b)) * .98), m.a); }`),v4&&(this.smear=T4({...c,uScene:{value:null},uPrev:{value:this.before},uMuch:{value:0}},`varying vec2 q; uniform sampler2D uScene; uniform mat4 uPrev; uniform float uMuch; ${l}${r3}
void main() { // each spot is spread along the way it came since the last picture; whoever you play stays sharp
  vec4 mid = textureLod(uScene, q, 0.); if (mid.a > 1.5) { gl_FragColor = mid; return; }
  vec4 p = uPrev * vec4(to(q, textureLod(uDepth, q, 0.).r) + uEye, 1.); vec2 way = (q - (p.xy / p.w * .5 + .5)) * uMuch; if (p.w <= 0.) way = vec2(0.); float l = length(way); way *= min(1., .028 / max(l, 1e-5)); if (l < .0008) { gl_FragColor = mid; return; }
  vec3 c = mid.rgb; float s = 1., start = h1(gl_FragCoord.xy) - .5; for (int i = 0; i < 7; i++) { vec4 t = textureLod(uScene, q + way * ((float(i) + .5 + start) / 7. - .5), 0.); float w = step(t.a, 1.5); c += min(t.rgb, vec3(4.)) * w; s += w; } gl_FragColor = vec4(c / s, mid.a);
}`)),y4&&(this.shut=T4({...c,uTall:{value:1},uTurn:{value:0}},`varying vec2 q; uniform float uTall, uTurn; ${l}
void main() {
  float d = textureLod(uDepth, q, 0.).r; vec3 p = to(q, d); float len = length(p); if (d >= 1. || len > 90.) { gl_FragColor = vec4(1., len, 0., 1.); return; }
  vec2 px = 1. / vec2(textureSize(uDepth, 0)); vec3 r = to(q + vec2(px.x, 0.), textureLod(uDepth, q + vec2(px.x, 0.), 0.).r) - p, l = p - to(q - vec2(px.x, 0.), textureLod(uDepth, q - vec2(px.x, 0.), 0.).r), u = to(q + vec2(0., px.y), textureLod(uDepth, q + vec2(0., px.y), 0.).r) - p, b = p - to(q - vec2(0., px.y), textureLod(uDepth, q - vec2(0., px.y), 0.).r);
  vec3 n = normalize(cross(dot(r, r) < dot(l, l) ? r : l, dot(u, u) < dot(b, b) ? u : b)); if (dot(n, p) > 0.) n = -n;
  float W = uInv[2][3] + uInv[3][3]; vec3 D = to(vec2(0.), 1.) * W, X = to(vec2(1., 0.), 1.) * W - D, Y = to(vec2(0., 1.), 1.) * W - D; // any spot is this ray, divided by one number from the depth
  float reach = mix(.55, 2.2, smoothstep(4., 40., len)), wide = min(reach * uTall / len, .16), sum = 0.; vec2 shape = vec2(px.x / px.y, 1.); ivec2 g = ivec2(gl_FragCoord.xy) & 3; float spin = float(g.x * 4 + g.y) * .3927 + uTurn, start = float((g.x + g.y * 2) & 3) * .25;
  for (int i = 0; i < ${y4}; i++) { float a = spin + float(i) * 2.4, k = (float(i) + .3 + start) / ${y4}.; vec2 s = q + vec2(cos(a), sin(a)) * shape * wide * k; vec3 o = (D + X * s.x + Y * s.y) / (uInv[2][3] * (textureLod(uDepth, s, 0.).r * 2. - 1.) + uInv[3][3]) - p; float m = dot(o, o); sum += max(dot(n, o) / sqrt(m + 1e-5) - .12 - len * .0015, 0.) * max(1. - m / (reach * reach), 0.); }
  gl_FragColor = vec4(mix(clamp(1. - sum * ${(3.6/y4).toFixed(4)}, 0., 1.), 1., smoothstep(60., 90., len)), len, 0., 1.);
}`),this.even=T4({uFrom:{value:this.aoA.texture}},`varying vec2 q; uniform sampler2D uFrom; void main() { ivec2 at = ivec2(gl_FragCoord.xy), top = textureSize(uFrom, 0) - 1; float len = texelFetch(uFrom, at, 0).g, c = 0., s = 1e-4; for (int i = 0; i < 16; i++) { vec2 t = texelFetch(uFrom, clamp(at + ivec2(i & 3, i >> 2) - 2, ivec2(0), top), 0).rg; float w = step(abs(t.g - len), len * .06 + .05); c += t.r * w; s += w; } gl_FragColor = vec4(c / s, len, 0., 1.); }`));let u=Q?.soft??0;this.shrink=T4({uScene:{value:this.main.texture},uTexel:{value:new W}},`varying vec2 q; uniform sampler2D uScene; uniform vec2 uTexel; void main() { vec3 c = vec3(0.); for (int i = 0; i < 4; i++) c += min(textureLod(uScene, q + (vec2(i & 1, i >> 1) - .5) * uTexel, 0.).rgb, vec3(12.)) * .25; ${u?`float l = max(c.r, max(c.g, c.b)); c *= max(l - ${u.toFixed(2)}, 0.) / max(l, .001);`:``} gl_FragColor = vec4(c, 1.); }`),this.spread=T4({uFrom:{value:null},uStep:{value:new W}},`varying vec2 q; uniform sampler2D uFrom; uniform vec2 uStep; void main() { vec3 c = vec3(0.); float s = 0.; for (int i = -6; i <= 6; i++) { float w = exp(-float(i * i) / 14.); c += textureLod(uFrom, q + uStep * float(i), 0.).rgb * w; s += w; } gl_FragColor = vec4(c / s, 1.); }`);let d=v4&&g2.film>0;this.mix=T4({...d?{uFilm:{value:function(e){let t=new Uint8Array(1600*_2*4),n=e=>2**(v2+13*e/39)-(e?0:2**v2),r=0;for(let i=0;i<_2;i++)for(let a=0;a<_2;a++)for(let o=0;o<_2;o++){let s=[n(o),n(a),n(i)].map(t=>t*e*.94),c=(s[0]+s[1]+s[2])/3;s=s.map(e=>e*.91+c*.09),s=s.map(S2);let l=s[0]*.2126+s[1]*.7152+s[2]*.0722,u=1-x2(0,.2,l),d=x2(.12,.75,l),f=u*(1-.65*b2((s[0]-s[2])/Math.max(s[0],.02)));s=[s[0]*(1-.13*f+.035*d),s[1]*(1+.015*f+.005*d),s[2]*(1+.13*f-.07*d)],l=s[0]*.2126+s[1]*.7152+s[2]*.0722;let p=Math.max(...s),m=Math.min(...s),h=1.1-.24*x2(.5,.95,p>0?(p-m)/p:0);s=s.map(e=>l+(e-l)*h),s.forEach((e,n)=>{e=b2(e);let i=e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;i+=.15*(i*i*(3-2*i)-i)*2,i=.012*[.75,.95,1.35][n]+i*.988,t[r+n]=Math.round(b2(i)*255)}),t[r+3]=255,r+=4}let i=new fr(t,_2,_2,_2);return i.format=T,i.minFilter=i.magFilter=s,i.needsUpdate=!0,i}(Q.exposure)}}:{},...c,uWet:{value:this.wetB.texture},uShut:{value:this.aoB.texture},uSoft:{value:this.softA.texture},uFocus:this.focus,uVP:{value:new q},uTime:c3.uTime,uScene:{value:this.main.texture},uAir:{value:this.low.textures[0]},uCloud:{value:this.low.textures[1]},uTexel:{value:new W},uSun:a},`
${d?y2:``}
varying vec2 q; uniform sampler2D uScene, uAir, uCloud, uWet; uniform vec2 uTexel; uniform vec3 uSun; uniform sampler2D uSoft; uniform float uFocus, uTime; uniform mat4 uVP; ${l}
${v4?r3:``}
${v4?`vec3 crisp() { vec2 px = 1. / vec2(textureSize(uScene, 0)); vec3 c = textureLod(uScene, q, 0.).rgb, a = textureLod(uScene, q + vec2(px.x, 0.), 0.).rgb, b = textureLod(uScene, q - vec2(px.x, 0.), 0.).rgb, e = textureLod(uScene, q + vec2(0., px.y), 0.).rgb, f = textureLod(uScene, q - vec2(0., px.y), 0.).rgb; return clamp(c + (c - (a + b + e + f) * .25) * .55, min(c, min(min(a, b), min(e, f))), max(c, max(max(a, b), max(e, f)))); }
${y4?`uniform sampler2D uShut;`:``} float gOpen = 1.;
vec3 wetness(float len) { vec2 n = vec2(textureSize(uWet, 0)), p = q * n - .5, i = floor(p), f = p - i; vec3 c = vec3(0.); float s = 1e-4, dim = 0.; for (int k = 0; k < 4; k++) { vec2 o = vec2(k & 1, k >> 1), w = mix(1. - f, f, o); vec4 t = textureLod(uWet, (i + o + .5) / n, 0.); float g = w.x * w.y / (.01 + abs(t.a - len) / len); c += t.rgb * g; s += g; ${y4?`dim += texelFetch(uShut, ivec2(i + o), 0).r * g;`:``} } ${y4?`gOpen = s > 2e-4 ? dim / s : 1.;`:``} return c / s; }`:``}
void main() {
  vec3 c = ${v4?`crisp()`:`textureLod(uScene, q, 0.).rgb`}; float d = textureLod(uDepth, q, 0.).r; vec3 v = to(q, d); float len = length(v), sum = 0.; v /= len; vec3 air = vec3(0.); vec4 cloud = vec4(0.);
  for (int i = 0; i < 4; i++) { // taps at a very different distance count for little
    vec2 p = q + (vec2(i & 1, i >> 1) - .5) * uTexel; vec4 a = textureLod(uAir, p, 0.); float w = 1. / (.02 + abs(min(a.a, 300.) - min(len, 300.)) / min(len, 300.)); air += a.rgb * w; sum += w; cloud += textureLod(uCloud, p, 0.) * .25;
  }
  if (d >= 1.) { float s = max(dot(v, uDir), 0.); c += uSun * (pow(s, 900.) * 6. + pow(s, 40.) * .22); c = c * cloud.a + cloud.rgb; }
  ${v4?`vec3 damp = wetness(len);`:``}
  ${y4?`if (d < 1.) { float dim = gOpen; c *= mix(vec3(1.), mix(vec3(dim), vec3(1.), .12 * vec3(1., .8, .7)), 1. - smoothstep(.45, 1.1, max(c.r, max(c.g, c.b)))); } // lit windows and lamps stay bright`:``}
  c += air / sum; vec3 soft = textureLod(uSoft, q, 0.).rgb;
  ${Q?.grade??``}
  ${Q?.after??``}
  ${d?`gl_FragColor = vec4(film(c) + (h1(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .014, 1.);`:`gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>`}
}`),this.mix.toneMapped=!d}render(e,t){let n=this.r.getDrawingBufferSize(this.size);if(n.x!==this.main.width||n.y!==this.main.height){this.main.setSize(n.x,n.y),this.low.setSize(Math.ceil(n.x/4),Math.ceil(n.y/4)),this.raw.setSize(this.low.width,this.low.height);for(let e of[this.march,this.mix])e.uniforms.uTexel.value.set(1/this.low.width,1/this.low.height)}if(v4){let e=Math.ceil(n.x/2),t=Math.ceil(n.y/2);if(this.past[0].width!==n.x||this.past[0].height!==n.y){for(let e of this.past)e.setSize(n.x,n.y);this.wetA.setSize(e,t),this.wetB.setSize(e,t),y4&&(this.aoA.setSize(e,t),this.aoB.setSize(e,t))}}let r=t.projectionMatrix.elements,[i,a]=[r[8],r[9]],o=(e,t)=>{let n=1,r=0;for(;e;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r};if(v4&&(this.count=this.count%8+1,r[8]+=(o(this.count,2)-.5)*2/n.x,r[9]+=(o(this.count,3)-.5)*2/n.y),this.plane){let r=this.r.autoClear;this.plane.render(e,t,Math.ceil(n.x/2),Math.ceil(n.y/2)),this.mirror.uniforms.uLevel.value=this.plane.level,this.r.autoClear=r}this.r.setRenderTarget(this.main),this.r.render(e,t),r[8]=i,r[9]=a;for(let e of[this.march,this.mix,this.blend,this.mirror,this.shut,this.smear])e&&(e.uniforms.uInv.value.copy(t.matrixWorld).multiply(t.projectionMatrixInverse),e.uniforms.uEye.value.setFromMatrixPosition(t.matrixWorld));if(v4){let e=this.past[1-this.turn];this.now.copy(t.projectionMatrix).multiply(t.matrixWorldInverse),this.blend.uniforms.uPast.value=this.past[this.turn].texture,this.screen.draw(this.blend,e),this.turn=1-this.turn;let i=this.motion*g2.blur,a=this.smear&&i>.02;if(a){(this.rush.width!==n.x||this.rush.height!==n.y)&&this.rush.setSize(n.x,n.y);let t=this.smear.uniforms;t.uScene.value=e.texture,t.uMuch.value=i*.0125/Math.max(this.dt,.004),this.screen.draw(this.smear,this.rush)}this.before.copy(this.now),this.mirror.uniforms.uScene.value=this.shrink.uniforms.uScene.value=this.mix.uniforms.uScene.value=e.texture,this.mirror.uniforms.uVP.value.copy(this.now),this.screen.draw(this.mirror,this.wetA),this.screen.draw(this.streak,this.wetB),this.shut&&this.even&&(this.shut.uniforms.uTall.value=r[5]/2,this.screen.draw(this.shut,this.aoA),this.screen.draw(this.even,this.aoB)),a&&(this.mix.uniforms.uScene.value=this.rush.texture)}if(Q){let e=Math.ceil(n.x/(Q.soft?4:3)),r=Math.ceil(n.y/(Q.soft?4:3)),i=this.spread.uniforms;(this.softA.width!==e||this.softA.height!==r)&&(this.softA.setSize(e,r),this.softB.setSize(e,r)),this.mix.uniforms.uVP.value.copy(t.projectionMatrix).multiply(t.matrixWorldInverse),this.shrink.uniforms.uTexel.value.set(2/n.x,2/n.y),this.screen.draw(this.shrink,this.softA);for(let t of Q.soft?[1,2.6]:[.9])i.uFrom.value=this.softA.texture,i.uStep.value.set(t/e,0),this.screen.draw(this.spread,this.softB),i.uFrom.value=this.softB.texture,i.uStep.value.set(0,t/r),this.screen.draw(this.spread,this.softA)}if(this.screen.draw(this.march,this.raw),this.screen.draw(this.blur,this.low),this.screen.draw(this.mix,null),this.rain.children.length){let e=this.r.autoClear;this.r.autoClear=!1,this.r.render(this.rain,t),this.r.autoClear=e}}},a3=`uniform highp sampler2DArray uMaps;
vec4 mapAt(vec2 p, float which, vec2 dx, vec2 dy) { return textureGrad(uMaps, vec3(p, which), dx, dy); }
/** Slow noise: lod keeps it calm far away. */
vec4 cloudy(vec2 p, float lod) { return textureLod(uMaps, vec3(p, 5.), lod); }
/** Where rain has collected, 0 to 1: broad noise with finer noise breaking its edge. */
float pool(float broad, float fine) { return smoothstep(.545, .625, broad * .64 + fine * .36); }`,o3=`varying vec2 q; uniform float uWhich;
float h(vec2 p) { vec3 k = fract(vec3(p.xyx) * .1031); k += dot(k, k.yzx + 33.33); return fract((k.x + k.y) * k.z); }
/** Noise that repeats every n cells. */
float v(vec2 p, float n, float seed) { p *= n; vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec2 a = mod(i, n) + seed, b = mod(i + 1., n) + seed; return mix(mix(h(a), h(vec2(b.x, a.y)), f.x), mix(h(vec2(a.x, b.y)), h(b), f.x), f.y); }
float f5(vec2 p, float n, float s) { float r = 0., a = .5; for (int i = 0; i < 5; i++) { r += a * v(p, n, s + float(i) * 17.); n *= 2.; a *= .5; } return r / .97; }
/** Pebbles: distance to the nearest one and its number. */
vec2 stones(vec2 p, float n, float s) { p *= n; vec2 i = floor(p), f = fract(p), best = vec2(9.); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 o = vec2(x, y), c = mod(i + o, n) + s, at = o + vec2(h(c), h(c + 7.7)) - f; float d = dot(at, at); if (d < best.x) best = vec2(d, h(c + 3.1)); } return vec2(sqrt(best.x), best.y); }
/** x height in millimetres, y roughness, z tone. */
vec3 tile(vec2 p) {
  if (uWhich < .5) { vec2 a = stones(p, 72., 3.), b = stones(p, 150., 50.); float worn = f5(p, 5., 9.), up = max((1. - a.x * 1.35) * (.5 + .9 * a.y), (.62 - b.x * .8) * (.5 + b.y * .6)); up = smoothstep(-.1, .75, up); return vec3(up * 5.2 + worn * 2.5, mix(.95, .62, up * (.6 + .4 * a.y)), mix(.16, .35 + .65 * a.y, up) * (.75 + .5 * worn)); }
  if (uWhich < 1.5) { float broom = v(vec2(p.x * .06, p.y), 190., 2.) * .5 + v(vec2(p.x * .1, p.y), 90., 5.) * .5, fine = v(p, 170., 8.), pit = smoothstep(.2, .02, stones(p + v(p, 9., 2.) * .02, 26., 6.).x) * step(.55, v(p, 26., 4.)), big = f5(p, 4., 21.); return vec3(broom * .75 + fine * .55 - pit * 3. + big * 2.2, .72 + .16 * fine + .1 * pit - .1 * big, .32 + big * .5 + fine * .16 - pit * .3); }
  if (uWhich < 2.5) { float row = floor(p.y * 8.); vec2 b = vec2(p.x * 4. + mod(row, 2.) * .5, p.y * 8.); vec2 id = vec2(mod(floor(b.x), 4.), row), f = fract(b); float r = h(id + 11.), chip = f5(p, 20., 31.), fine = f5(p, 64., 4.); vec2 e = min(f, 1. - f) * vec2(300., 105.) - 5. - (chip - .5) * 9.; float in_ = smoothstep(0., 4., min(e.x, e.y)); // sizes in millimetres
    return vec3(mix(fine * 1.3, 8. + (r - .5) * 1.6 + chip * 2.4 + fine * 1.6, in_), mix(.95, .7 + .22 * fine, in_), in_ < .5 ? .1 * fine : .28 + .5 * r + .24 * (chip - .3)); }
  if (uWhich < 3.5) { vec2 t = p * 64.; float over = mod(floor(t.x) + floor(t.y), 2.); vec2 f = sin(fract(t) * 3.14159); float th = over > .5 ? f.x * (.55 + .45 * f.y) : f.y * (.55 + .45 * f.x); return vec3(th * 1.1 + v(p, 128., 3.) * .4, .8 + .2 * th, .35 + .4 * th + .25 * v(p, 40., 9.)); }
  vec2 a = stones(p, 60., 2.), b = stones(p, 25., 77.); float crease = smoothstep(.0, .12, abs(v(p, 34., 6.) - .5)); return vec3((1. - smoothstep(.05, .32, a.x)) * -1.1 + crease * .5 + smoothstep(.6, .1, b.x) * .5, .5 + .35 * smoothstep(.1, .5, a.x) + .15 * v(p, 9., 5.), .5 + .3 * (f5(p, 6., 3.) - .5));
}`,s3=u4!==`simple`,c3={uSky:{value:null},uMaps:{value:null},uLandN:{value:null},uLandF:{value:null},uUpN:{value:null},uUpF:{value:null},uSideN:{value:null},uSideF:{value:null},uAreaN:{value:new sr},uAreaF:{value:new sr},uBase:{value:0},uWaves:{value:null},uPool:{value:new sr},uTime:{value:0},uLamp:{value:null},uLampArea:{value:new sr},uLampF:{value:null},uLampFar:{value:new sr},uBeam:{value:Array.from({length:5},()=>new sr)},uAim:{value:Array.from({length:5},()=>new G(0,0,1))},uTop:{value:new J(Z.sky.top)},uLow:{value:new J(Z.sky.horizon)}};Q&&(c3.uTop.value.set(Q.top),c3.uLow.value.set(Q.low));var l3=`
uniform sampler2D uLandN, uLandF; uniform vec4 uAreaN, uAreaF; uniform float uBase;
vec2 inArea(vec2 p, vec4 a) { p = (p - a.xy) * a.z; return vec2(p.x, 1. - p.y); }
bool holds(vec2 q, vec4 a) { q = abs(q - .5); return a.w > .5 && max(q.x, q.y) < .49; }
vec2 land(vec2 p) {
  vec2 r = vec2(-1e4), q = inArea(p, uAreaN), f = inArea(p, uAreaF);
  if (holds(q, uAreaN)) r = textureLod(uLandN, q, 0.).rg + uBase; else if (holds(f, uAreaF)) r = textureLod(uLandF, f, 0.).rg + uBase;
  return r;
}`,u3=Q?.night===1&&g2.maps>0,d3=Q?.night===1&&g2.sky>0,f3=`
uniform sampler2D uLamp, uLampF; uniform vec4 uLampArea, uLampFar;
float lampAt(vec3 p, vec2 out_) { vec2 q = (p.xz + out_ - uLampArea.xy) * uLampArea.z; vec2 t; if (abs(q.x - .5) < .49 && abs(q.y - .5) < .49) t = textureLod(uLamp, q, 0.).rg; else t = textureLod(uLampF, (p.xz + out_ - uLampFar.xy) * uLampFar.z, 0.).rg; return t.r * exp(-max(p.y - uBase - t.g * 160. - 5., 0.) * .4); }
vec4 lampFrom(vec3 p, vec2 out_) { vec2 q = (p.xz + out_ - uLampArea.xy) * uLampArea.z; vec4 t = abs(q.x - .5) < .49 && abs(q.y - .5) < .49 ? textureLod(uLamp, q, 0.) : vec4(textureLod(uLampF, (p.xz + out_ - uLampFar.xy) * uLampFar.z, 0.).rg, .5, .5); t.r *= exp(-max(p.y - uBase - t.g * 160. - 5., 0.) * .4); return t; }`,p3=`
float hash1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float grain(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash1(i), hash1(i + vec2(1, 0)), f.x), mix(hash1(i + vec2(0, 1)), hash1(i + vec2(1, 1)), f.x), f.y); }
/** Tilts a normal by a height given in metres. */
vec3 bump(vec3 n, vec3 view, float h) { vec3 a = dFdx(view), b = dFdy(view), r = cross(b, n), s = cross(n, a); float d = dot(a, r); return normalize(abs(d) * n - sign(d) * (dFdx(h) * r + dFdy(h) * s)); }`,m3=e=>u3?`{ float away = length(vViewPosition); vec2 u = vMapUv * ${e===`cloth`?`13.`:`11.`}, ux = dFdx(u), uy = dFdy(u); float show = (1. - smoothstep(2.5, 9., away)); if (show > 0.) { vec4 t = mapAt(u, ${e===`cloth`?`3.`:`4.`}, ux, uy); normal = bump(normal, -vViewPosition, t.a * ${e===`cloth`?`.0006`:`.0005`} * show); ${e===`cloth`?`diffuseColor.rgb *= mix(1., .8 + .4 * t.a, show);`:``} roughnessFactor = mix(roughnessFactor, ${e===`cloth`?`t.b`:`roughnessFactor * (.72 + .4 * t.b)`}, show); }
  float rained = smoothstep(.25, .9, facing.y + (cloudy(spot.xz * 1.7 + spot.y, 0.).g - .5) * .9); ${e===`cloth`?`diffuseColor.rgb *= 1. - .3 * rained; roughnessFactor = mix(roughnessFactor, .5, rained * .7);`:`roughnessFactor = mix(roughnessFactor, .34, rained * .7);`} }`:``,h3=`
vec3 sunk(vec3 smooth_, vec3 fine, vec3 from, vec3 eye) {
  vec3 wrap = vec3(.5, .2, .1), n = vec3(dot(normalize(mix(fine, smooth_, .75)), from), dot(normalize(mix(fine, smooth_, .4)), from), dot(fine, from));
  float rim = 1. - max(dot(smooth_, eye), 0.); return .2 + 1.05 * clamp((n + wrap) / ((1. + wrap) * (1. + wrap)), 0., 1.) * vec3(1.18, 1., .96) + vec3(.62, .13, .05) * pow(max(dot(-eye, from), 0.), 3.) * rim * rim;
}`,g3=[[`else if (holds(f, uAreaF)) r = textureLod(uLandF, f, 0.).rg + uBase;`,``],[`else t = textureLod(uLampF, (p.xz + out_ - uLampFar.xy) * uLampFar.z, 0.).rg;`,`else t = vec2(0.);`],[`vec4(textureLod(uLampF, (p.xz + out_ - uLampFar.xy) * uLampFar.z, 0.).rg, .5, .5)`,`vec4(0., 0., .5, .5)`],[`if (holds(at, uAreaF)) { up = textureLod(uUpF, at, 0.); side = textureLod(uSideF, at, 0.).rgb; }`,``]];function _3(e,t={}){if(!s3)return new ip(e);let n=new np({...e,roughness:t.rough??.85,metalness:t.metal??0}),r=()=>{},i=(e,n)=>{if(r(e,n),Object.assign(e.uniforms,c3,t.uniforms),e.fragmentShader=`float gGlass = 0., gGlow = 0., gMatte = 0.; vec3 gNeon = vec3(0.); float gWet = 1., gPool = 0.; const float gOwn = ${t.own?`1.`:`0.`};
${e.fragmentShader}`.replace(`#include <common>`,`#include <common>
uniform sampler2D uUpN, uUpF, uSideN, uSideF; uniform float uTime; uniform vec3 uTop, uLow; uniform vec4 uBeam[5]; uniform vec3 uAim[5];
${l3}
${f3}
${p3}
${d3?C2:``}
${u3?a3:``}
${t.lit?.pars??``}
${t.pars??``}${t.flesh&&g2.skin?h3:``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${u3?`vec2 mapX, mapY;`:``}
vec3 spot = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz, facing = (vec4(normal, 0.) * viewMatrix).xyz;
roughnessFactor = mix(roughnessFactor, .07, gGlass);
${Q?`vec3 vNormalFlat = normal;`:``}
${t.detail??``}
${Q?.albedo??``}
${Q?.night?`totalEmissiveRadiance += gGlow * vec3(1.5, .82, .36) * ${Q.night.toFixed(2)} + gNeon;`:``}`).replace(`#include <lights_fragment_begin>`,`#include <lights_fragment_begin>
vec2 beside = spot.xz + facing.xz * .9, place = land(beside); float sunlit = smoothstep(-1.1, -.25, spot.y - place.x);
${Q?.lit??``}
reflectedLight.directDiffuse *= sunlit; reflectedLight.directSpecular *= sunlit;
vec4 up = vec4(0., 0., 0., 1.); vec3 side = vec3(.16, .17, .13); vec2 at = inArea(beside, uAreaN);
if (holds(at, uAreaN)) { up = textureLod(uUpN, at, 0.); side = textureLod(uSideN, at, 0.).rgb; } else { at = inArea(beside, uAreaF); if (holds(at, uAreaF)) { up = textureLod(uUpF, at, 0.); side = textureLod(uSideF, at, 0.).rgb; } }
float under = clamp((place.y - spot.y - .6) * .5, 0., 1.), lift = clamp((spot.y - place.y) / 22., 0., 1.), open = mix(up.a, 1., lift) * (1. - .45 * under);
${d3?`irradiance = textureLod(uSky, skyMap(normalize(facing + vec3(0., .55, 0.))), 7.).rgb * (.5 + .5 * facing.y) * 4.6;`:``}
irradiance = irradiance * open * mix(.55 + .45 * open, 1., .5 + .5 * facing.y) + mix(side * (1. - .7 * lift), up.rgb, .5 + .5 * facing.y);
${Q?.night===1?`// street lamps: looked up a little way out along the surface's facing, so the side towards a lamp is brighter
${u3?`{ vec4 lampy = lampFrom(spot, facing.xz * 2.6); float lamp = lampy.r; vec3 glow = lamp * vec3(5.2, 3.1, 1.45); float away = length(vViewPosition);
  if (lamp > .01 && away < 70.) { // the light map also holds which way its light comes from
    vec2 aside = lampy.ba * 2.008 - 1.004; vec3 from = normalize(vec3(aside.x, max(.12, 1. - length(aside)), aside.y)), fine = (vec4(normal, 0.) * viewMatrix).xyz, eye = normalize(cameraPosition - spot);
    float keep = 1. - smoothstep(35., 70., away), nl = max(dot(fine, from), 0.), r2 = max(roughnessFactor * roughnessFactor, .03), nh = max(dot(fine, normalize(from + eye)), 0.), k = nh * nh * (r2 * r2 - 1.) + 1.; irradiance += glow * ${t.flesh&&g2.skin?`sunk(normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz), fine, from, eye);`:`mix(.5 + .5 * abs(facing.y), .22 + 1.05 * nl, keep);`}
    reflectedLight.directSpecular += glow * nl * min(r2 * r2 / (k * k) * .32, 6.) * (.04 + .5 * pow(1. - max(dot(eye, normalize(from + eye)), 0.), 5.)) * keep * (1. - .6 * gMatte);
  } else irradiance += glow * (.5 + .5 * abs(facing.y)); }`:`irradiance += lampAt(spot, facing.xz * 2.6) * vec3(5.2, 3.1, 1.45) * (.5 + .5 * abs(facing.y));`}
for (int i = 0; i < 5; i++) { // headlights
  vec3 to = spot - uBeam[i].xyz; float far = dot(to, to); if (uBeam[i].w <= 0. || far > 1800.) continue; far = sqrt(far); to /= far;
  float across = dot(normalize(to * vec3(1., .3, 1.)), uAim[i]), a = smoothstep(.86, .995, across) * (1. - far / 42.4) / (1. + far * far * .014) * uBeam[i].w; if (a > 0.) irradiance += vec3(9., 8.3, 7.) * a * max(dot(-to, facing), 1.3 * smoothstep(.6, .95, facing.y));
}`:``}
${t.lit?.code??``}`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>${Q?.night===1?`
gl_FragColor.a = ${t.mine?`2.`:u3?`min(gWet, 1.) * .5 + gPool * .5`:`gWet`}; // how strongly the finished picture may reflect here`:``}`).replace(`#include <lights_fragment_maps>`,`// reflections: the sky is a plain gradient, so it is worked out here instead of looked up; rough surfaces see it blurred
vec3 seen = (vec4(reflect(-geometryViewDir, geometryNormal), 0.) * viewMatrix).xyz; float blur = material.roughness * .8, rise = smoothstep(-blur, .45 + blur * .5, seen.y);
radiance += ${d3?`mix(side * .32, skyAt(normalize(vec3(seen.x, abs(seen.y) + .02, seen.z)), material.roughness) * 1.15, smoothstep(-.12 - blur, .04 + blur, seen.y))`:`mix(mix(side * .32, uLow, smoothstep(-.12 - blur, .04 + blur, seen.y)), uTop, rise)`} * mix(.3, 1., open);${Q?.night===1?`
if (material.roughness < .4) { // glossy things mirror the lit street: a row of shopfronts, windows above, and lamps overhead
  float az = atan(seen.x, seen.z) * 3.2 + spot.x * .05 + spot.z * .05, up_ = seen.y / max(length(seen.xz), .05), soft_ = .06 + material.roughness * .5 + min(fwidth(az), .5);
  float shops = smoothstep(-.03 - soft_ * .3, .03, up_) * smoothstep(.2 + soft_ * .3, .1, up_) * (.35 + .65 * smoothstep(.5 - soft_, .5 + soft_, abs(fract(az * .7) - .5) * 2.));
  float cell_ = fract(sin(floor(az * 2.4) * 12.9898 + floor(up_ * 6.) * 78.233) * 43758.5453), wins = step(.72, cell_) * smoothstep(.22, .3, up_) * smoothstep(1.3, .9, up_) * smoothstep(.45, .3, abs(fract(az * 2.4) - .5)) * smoothstep(.42, .3, abs(fract(up_ * 6.) - .5)) * (1. - min(soft_ * 1.5, 1.));
  float lamps_ = smoothstep(.1 + soft_, 0., abs(up_ - 1.7)) * smoothstep(.25 + soft_, 0., abs(fract(az * .32) - .5));
  radiance += ${d3?`(1. - .85 * gGlass) * `:``}(vec3(1., .66, .36) * (shops * .55 + lamps_ * 1.7) + vec3(1., .8, .55) * wins * .7) * (.35 + .65 * lampAt(spot, vec2(0.)));
}`:``}
${u3?`if (gOwn < .5 && facing.y > .8) gMatte = max(gMatte, .8 * gWet); // wet ground gets its reflections from the finished picture instead`:``}
radiance *= 1. - gMatte; // cloth and hair barely mirror the sky`),t.mine&&u3)for(let[t,n]of g3)e.fragmentShader=e.fragmentShader.replace(t,n)};return i.toString=()=>`${t.flesh?`flesh`:``}rich${t.mine?`mine`:``}${r.toString()}${t.detail??``}${t.lit?`lit`:``}`,Object.defineProperty(n,"onBeforeCompile",{get:()=>i,set:e=>{r=e}}),n}var v3=Q?.night===1,y3=`
vec3 into() {
  vec3 p = -vViewPosition, a = dFdx(p), b = dFdy(p), up = (viewMatrix * vec4(0., 1., 0., 0.)).xyz, n = normalize(cross(a, b)), t = normalize(cross(up, n)), d = normalize(p);
  t *= sign(dot(a, t) * dFdx(vWall.x) + dot(b, t) * dFdy(vWall.x)); return vec3(dot(d, t), dot(d, up), max(-dot(d, n), .06));
}
float spot1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
vec3 room(vec2 at, vec2 size, vec3 d, float id, bool shop) {
  float deep = shop ? 5. : 3.4; vec3 far = vec3(((d.x > 0. ? size.x : 0.) - at.x) / (d.x > 0. ? max(d.x, .001) : min(d.x, -.001)), ((d.y > 0. ? size.y : 0.) - at.y) / (d.y > 0. ? max(d.y, .001) : min(d.y, -.001)), deep / d.z);
  float t = min(far.x, min(far.y, far.z)); vec3 h = vec3(at, 0.) + d * t; vec3 paint = mix(vec3(.95, .74, .5), id < .4 ? vec3(.98, .84, .66) : id < .7 ? vec3(.85, .8, .72) : vec3(.72, .8, .86), .7), c;
  if (t == far.y) c = d.y > 0. ? paint * .85 + vec3(2.2, 1.9, 1.4) * smoothstep(.5, .35, abs(h.x - size.x * .5) / (size.x * .5)) * smoothstep(.22, .16, abs(fract(h.z / 1.7) - .5)) : vec3(.3, .2, .13);
  else { c = paint * (t == far.z ? .62 : .5) * (.7 + .5 * h.y / size.y); float u = t == far.z ? h.x : h.z;
    if (shop) { vec2 s = vec2(u / .32, h.y / .52); float bay = spot1(floor(u / 1.6) + floor(s.y) * 7. + id * 31.), r = spot1(floor(s.x) + floor(s.y) * 17. + id * 99.); vec3 goods = mix(vec3(.62, .5, .38), .5 + .5 * cos(6.283 * (bay + r * .12 + vec3(0., .3, .6))), .42) * (.55 + .5 * r); vec2 f = fract(s); if (h.y < 2.2) c = mix(vec3(.2, .13, .08), goods * .6 + .04, step(.12, f.x) * step(f.x, .9) * step(.1, f.y) * step(f.y, .4 + r * .5)); }
    else { if (t == far.z && abs(h.x - size.x * (.3 + .4 * id)) < .42 && abs(h.y - 1.75) < .3) c = mix(vec3(.15, .1, .07), .35 + .3 * cos(6.283 * (id * 3. + vec3(0., .3, .6))), step(abs(h.x - size.x * (.3 + .4 * id)), .36) * step(abs(h.y - 1.75), .24)); if (h.y < .95 && t == far.z && fract(id * 7.) > .4) c *= vec3(.4, .3, .25); } }
  c *= exp(-h.z * .07); // further back is dimmer
  if (!shop) { float side = abs(at.x / size.x - .5), blind = fract(id * 13.) < .45 ? .55 + .35 * fract(id * 29.) : 9.; if (side > .5 - .5 * .38 - .02 * sin(at.x * 60.) && fract(id * 5.) > .3) c = mix(c, vec3(.8, .62, .42) * (.45 + .12 * sin(at.x * 75.)), .85); if (at.y / size.y > blind) c = vec3(.8, .68, .5) * (.5 + .12 * step(.2, fract(at.y * 16.))); }
  return c;
}`,b3={rough:.88,detail:`if (abs(facing.y) < .5) {
  vec2 q = vStyle.x > .01 ? vWall : vec2(abs(facing.x) > abs(facing.z) ? spot.z : spot.x, spot.y); float px = max(fwidth(q.x), fwidth(q.y)), solid = 1. - min(1., gGlass * 4.);
  vec3 c = diffuseColor.rgb; float red = smoothstep(1.35, 1.9, c.r / max(c.g, .01)) * solid, close = 1. - smoothstep(.025, .07, px);
  ${u3?`if (solid > 0. && px < .3) { // bricks, or cast stone and render, with rain streaks below ledges
    vec3 along = normalize(vec3(facing.z, 0., -facing.x)); vec2 dx = dFdx(q), dy = dFdy(q); float way = sign(dot(dFdx(spot), along) * dx.x + dot(dFdy(spot), along) * dy.x); vec2 size = red > .5 ? vec2(1.2, .84) : vec2(2.); float keep = 1. - smoothstep(.08, .3, px);
    vec4 t = mapAt(q / size, red > .5 ? 2. : 1., dx / size, dy / size), run = cloudy(vec2(q.x * .4, q.y * .035), 0.); float mortar = red > .5 ? 1. - smoothstep(.12, .24, t.a) : 0.; vec2 slope = (t.xy * 2. - 1.) * vec2(way == 0. ? 1. : way, 1.) * keep;
    vec3 body = c * (red > .5 ? .6 + .75 * t.a : .74 + .5 * t.a); body = mix(body, mix(c, vec3(.5, .47, .43), .6) * .62, mortar); diffuseColor.rgb = mix(c, body, keep) * (.8 + .4 * run.r) * mix(1., .74, smoothstep(.55, .72, run.g) * .8);
    roughnessFactor = mix(.86, t.b, keep) - .22 * smoothstep(.5, .7, run.g); normal = normalize((viewMatrix * vec4(normalize(facing + along * slope.x + vec3(0., slope.y, 0.)), 0.)).xyz);
  } else `:``}if (close * solid > 0.) {
    float course = q.y / .105, row = floor(course); vec2 b = vec2(q.x / .3 + mod(row, 2.) * .5, course), f = fract(b); vec2 e = smoothstep(vec2(0.), vec2(.05, .14), f) * smoothstep(vec2(0.), vec2(.05, .14), 1. - f); float face = e.x * e.y;
    diffuseColor.rgb = mix(c, mix(mix(c, vec3(.62, .58, .52), .45), c * (.8 + .4 * hash1(floor(b))), face), red * close);
    float rub = grain(q * 26.); diffuseColor.rgb *= 1. + (rub - .5) * .1 * close * (1. - red);
    normal = bump(normal, -vViewPosition, (face * .012 * red + rub * .003) * close * solid);
  }
}
if (gGlass > .5) diffuseColor.rgb *= .55; // panes show the sky they reflect more than their own colour`};function x3(e,t=Z.buildings.ink){let n=new fs({color:t,side:1});return Q&&!Q.ink&&(n.visible=!1),n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position + normalize(normal) * ${e.toFixed(4)};`).replace(`#include <common>`,`#include <common>`)},n.customProgramCacheKey=()=>`ink${e}`,n}var S3=16,C3=(e,t)=>e*4096+t,w3=[0,0,0,0],T3=[w3,w3,w3],E3={house:1,apartments:2,retail:3,office:4,campus:5,church:6,industrial:7,parking:8,roof:0,other:3},e6=class{p=[];n=[];c=[];w=[];s=[];tri(e,t,n,r,i,a=T3,o=w3){let s=t[0]-e[0],c=t[1]-e[1],l=t[2]-e[2],u=n[0]-e[0],d=n[1]-e[1],f=n[2]-e[2],p=(c*f-l*d)*r[0]+(l*u-s*f)*r[1]+(s*d-c*u)*r[2]>=0?[0,1,2]:[0,2,1],m=[e,t,n];for(let e of p)this.p.push(m[e][0],m[e][1],m[e][2]),this.n.push(r[0],r[1],r[2]),this.c.push(i.r,i.g,i.b),this.w.push(a[e][0],a[e][1]),this.s.push(o[0],o[1],o[2],o[3])}geometry(){let e=new Co;return e.setAttribute(`position`,new Y(this.p,3)),e.setAttribute(`normal`,new ao(this.n.map(e=>Math.round(e*127)),3,!0)),e.setAttribute(`color`,new oo(this.c.map(e=>Math.round(e*255)),3,!0)),e.setAttribute(`aWall`,new Y(this.w,2)),e.setAttribute(`aStyle`,new Y(this.s,4)),e.computeBoundingSphere(),e}},t6=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([e[n]/20,e[n+1]/20]);return t};function n6(e,t,n){let r=[];return e.forEach((i,a)=>{let o=e[(a+1)%e.length],s=t(i)*n,c=t(o)*n;if(s>=0&&r.push(i),s*c<0){let e=s/(s-c);r.push([i[0]+(o[0]-i[0])*e,i[1]+(o[1]-i[1])*e])}}),r}var r6=Q?.night===1,i6=(e,t)=>{let n=t6(e.t[0][1][0][0]),r=n.map(e=>e[0]),i=n.map(e=>e[1]);return!e.n&&Math.min(...r)<t[0]&&Math.max(...r)>t[0]&&Math.min(...i)<t[1]&&Math.max(...i)>t[1]},a6=class{file;ground;street;group=new hi;walls=new Map;solid=new Map;modelled=new Set;extras=new Set;extra(e,t,n){let r={k:this.file.kinds.indexOf(`other`),b:t-1,n,t:[[t,[[e.flatMap(e=>[Math.round(e[0]*20),Math.round(e[1]*20)])]]]]};return this.modelled.add(r),this.extras.add(r),r}constructor(e,t,n,r,i=[]){this.file=e,this.ground=n,this.street=r;let a=new Map,o=Z.grid.chunk;for(let t of i){for(let n of t.replaces){let r=e.buildings.find(e=>typeof n==`string`?e.n===n:i6(e,n));r?(this.modelled.add(r),t.edit?.(r)):console.warn(`no footprint for`,t.name)}for(let n of t.kit.bumps)e.buildings.push(this.extra(n.ring,n.top,t.name))}e.buildings.forEach((e,n)=>{let r=e.t[0][1][0][0],i=C3(Math.floor((r[0]/20-t.x0)/o),Math.floor((r[1]/20-t.z0)/o)),s=a.get(i);s||a.set(i,s=new e6),this.modelled.has(e)||this.build(s,e,n),e.f||this.addWalls(e,n)});let s=function(e){let t=new J(Z.buildings.ink),n=s3?``:`float gGlass = 0., gGlow = 0.;`;return e.onBeforeCompile=e=>{e.uniforms.uInk={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aWall; attribute vec4 aStyle; varying vec2 vWall; varying vec4 vStyle;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWall = aWall; vStyle = aStyle;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${n} varying vec2 vWall; varying vec4 vStyle; uniform vec3 uInk;
float boxy(vec2 p, vec2 c, vec2 half_, vec2 aa) { vec2 d = smoothstep(half_ + aa, half_ - aa, abs(p - c)); return d.x * d.y; }
${v3?y3:``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
if (vStyle.x > .01) {
  float len = vStyle.x, high = vStyle.y, style = floor(vStyle.z + .5); bool front = style > 9.5; if (front) style -= 10.;
  vec2 px = max(fwidth(vWall), vec2(1e-4)); float u = vWall.x, v = vWall.y;
  vec3 wall = diffuseColor.rgb;
${v3?`  if (style > 9.5 && front) { // sign board standing out from the shopfront
    vec3 hue = .5 + .5 * cos(6.283 * (fract(len * 2.9) + vec3(0., .33, .67))); hue = mix(hue * hue, vec3(1., .5, .16), step(.5, fract(len * 9.1))); float wide = .02 + px.y * .6;
    float in_ = smoothstep(.1, .14, u) * smoothstep(.1, .14, len - u), tube = smoothstep(wide + px.y, wide, abs(v - .1)) + smoothstep(wide + px.y, wide, abs(v - high + .1));
    diffuseColor.rgb = vec3(.03, .034, .045); gNeon = hue * (tube * 3.2 * min(1., .03 / wide + .25) * in_ + .07); style = 0.;
  }
`:``}  // spacing, storey height, window half width / half height (share of a cell), sill offset
  vec4 g = style < 1.5 ? vec4(3.1, 2.9, .17, .24) : style < 2.5 ? vec4(3.2, 3.1, .22, .26) : style < 3.5 ? vec4(2.7, 3.7, .2, .27)
    : style < 4.5 ? vec4(2.4, 3.8, .36, .31) : style < 5.5 ? vec4(3.0, 3.9, .24, .3) : style < 6.5 ? vec4(4.4, 6., .13, .33)
    : style < 7.5 ? vec4(5.5, 5., .3, .1) : vec4(6., 3.1, .46, .2);
  float cols = floor((len - .5) / g.x), rows = max(1., floor(high / g.y + .25));
  float storey = high / rows; bool shop = style > 2.5 && style < 3.5 && front;
  diffuseColor.rgb *= mix(.8, 1., smoothstep(0., 1.6, v)); // soft shade where walls meet the ground
  if (style > .5 && cols > .5 && high > 2.1) {
    vec2 cell = vec2((u - (len - cols * g.x) * .5) / g.x, v / storey), aa = px / vec2(g.x, storey);
    vec2 f = fract(cell), id = floor(cell);
    float fade = 1. - smoothstep(.22, .6, max(aa.x, aa.y));
    float ok = step(0., cell.x) * step(cell.x, cols) * step(0., cell.y) * step(cell.y, rows);
    float rnd = fract(sin(dot(id, vec2(12.9898, 78.233)) + len * 3.7) * 43758.5453);
    vec3 glass = mix(vec3(.16, .36, .50), vec3(.42, .68, .80), clamp(f.y * 1.1 - .1 + rnd * .25, 0., 1.));
    if (rnd > .86) glass = vec3(.95, .74, .38);
    if (style > 7.5) glass = vec3(.13, .13, .17);
    vec2 mid = vec2(.5, style > 7.5 ? .62 : .54), hw = g.zw;
    bool ground = id.y < .5; float door = 0.;
    if (front && ground && style < 7.5) {
      if (shop) { mid.y = .4; hw = vec2(.44, .34); }
      if (abs(id.x - floor(cols * .5)) < .5) { door = 1.; hw = vec2(min(.62 / g.x * (style > 3.5 ? 1.7 : 1.), .4), min(2.15 / storey, .8) * .5); mid.y = hw.y; }
    }
    vec2 rim = vec2(.13 / g.x, .13 / storey);
    float frame = boxy(f, mid, hw + rim, aa) * ok * fade, pane = boxy(f, mid, hw, aa) * ok * fade;
    vec3 trim = mix(vec3(1.), wall, style > 7.5 ? 1. : .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, trim, frame);
${v3?`    float glow_ = shop ? .8 : step(.62, rnd) * (.4 + .6 * fract(rnd * 57.)), close = fade * (1. - smoothstep(35., 60., length(vViewPosition)));
    if (close > 0. && pane > 0. && (door < .5 || shop)) { // set back into the wall, with a room behind the glass
      vec3 d = into(); vec2 size = vec2(g.x, storey), set = (f - mid) * size + d.xy / d.z * .16, edge2 = hw * size; vec2 aa2 = px + .004;
      float glassy = boxy(set, vec2(0.), edge2, aa2); vec2 bar = shop ? abs(vec2(mod(set.x + .75, 1.5) - .75, set.y - edge2.y * .45)) : abs(vec2(set.x, set.y - edge2.y * .1)); float frame2 = max(smoothstep(.028 + aa2.x, .028, min(bar.x, bar.y)), 1. - boxy(set, vec2(0.), edge2 - .055, aa2));
      vec3 look = room(set + mid * size, size, d, fract(rnd * 91.7), shop), reveal = wall * (d.y > 0. && abs(set.y) - edge2.y > abs(set.x) - edge2.x ? .25 : .5);
      vec3 seen = mix(reveal, mix(vec3(.02, .024, .03), trim * .55, frame2), glassy); diffuseColor.rgb = mix(diffuseColor.rgb, seen, pane * close); gGlass = pane * glassy * (1. - frame2) * close; gNeon += look * glow_ * 1.25 * gGlass; gGlow = pane * (1. - close) * glow_ * .8;
      pane *= 1. - close; if (pane <= .001) door = 1.;
    }
`:``}    vec3 inside = door > .5 && !shop ? mix(vec3(.45, .16, .12), vec3(.10, .27, .33), step(.5, fract(len * 7.3))) : glass;
    diffuseColor.rgb = mix(diffuseColor.rgb, inside, pane); gGlass = max(gGlass, pane * (door > .5 ? .3 : 1.)); gGlow = max(gGlow, pane * step(door, .5) * (shop ? ${Q?`(.1 + .55 * smoothstep(.3, .8, f.y)) * (.45 + .75 * fract(sin(floor(u * 2.6) * 12.9898 + len * 7.) * 437.5)) * (.5 + .5 * step(.12, fract(v * 2.1 + .2)))`:`.55 + .45 * f.y`} : step(.62, rnd) * (.35 + .65 * fract(rnd * 57.))));
    if (door < .5 && style < 6.5) diffuseColor.rgb = mix(diffuseColor.rgb, trim, pane * (1. - smoothstep(.03 / g.x, .03 / g.x + aa.x, abs(f.x - .5))) * .9);
    float amount = ok * 4. * hw.x * hw.y * (1. - fade); diffuseColor.rgb = mix(diffuseColor.rgb, glass, amount * .8); gGlass = max(gGlass, amount * .6);
    ${v3?`if (shop) {} else if (shop && high > 3.4 && fract(len * 5.3) > .35) { // lit sign: dark board, glowing tubes
      vec3 hue = .5 + .5 * cos(6.283 * (fract(len * 2.9) + vec3(0., .33, .67))); hue = mix(hue * hue, vec3(1., .5, .16), step(.5, fract(len * 9.1)));
      float a = smoothstep(2.72 - px.y, 2.72 + px.y, v) * smoothstep(3.42 + px.y, 3.42 - px.y, v) * step(.5, u) * step(u, len - .5), wide = .022 + px.y * .6;
      float tube = smoothstep(wide + px.y, wide, abs(v - 2.84)) + smoothstep(wide + px.y, wide, abs(v - 3.3)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.03, .034, .045), a); gNeon = hue * a * (tube * 3.2 * min(1., .03 / wide + .25) + .1); gGlass = max(gGlass, a * .5);
    } else `:``}if (shop && high > 3.) { // striped awning over the shopfront
      float a = smoothstep(2.75 - px.y, 2.75 + px.y, v) * smoothstep(3.35 + px.y, 3.35 - px.y, v) * step(.4, u) * step(u, len - .4);
      vec3 cloth = .5 + .42 * cos(6.283 * (fract(len * 1.7) + vec3(0., .33, .67))); float w = fwidth(u / .9);
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.98), cloth, w > .5 ? .5 : step(.5, fract(u / .9))), a);
    }
  }
  float band = style > 1.5 && high > 5. ? smoothstep(high - .55 - px.y, high - .55 + px.y, v) * step(v, high + .01) : 0.;
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(wall, vec3(1.), .45), band); // pale cornice
  float corner = floor(vStyle.w + .5), edge = 1e3; // ink on real corners and rooflines
  if (mod(corner, 2.) > .5) edge = min(edge, u / px.x);
  if (corner > 1.5) edge = min(edge, (len - u) / px.x);
  float wide = clamp(.05 / max(px.x, px.y), .9, 3.5), roofline = abs(high - v) / px.y;
  float line = max(1. - smoothstep(wide, wide + 1.2, edge), 1. - smoothstep(wide, wide + 1.2, roofline));
  diffuseColor.rgb = mix(diffuseColor.rgb, uInk, line * ${(Q?Q.edge:.72).toFixed(2)} * clamp(.35 / max(px.x, px.y), .12, 1.));
}`)},e}(_3({vertexColors:!0},b3)),c=_3({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{rough:.38});Q?.night&&(c.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aStyle; varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGlow = aStyle.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGlow;`).replace(`#include <color_fragment>`,`#include <color_fragment>
gGlow = vGlow;`)});for(let e of i)this.group.add(e.kit.meshes(s,c));for(let e of a.values()){let t=new rc(e.geometry(),s);t.matrixAutoUpdate=!1,this.group.add(t)}}mark(){this.group.traverse(e=>{e.geometry?.attributes.aWall&&(e.layers.enable(1),e.layers.enable(2))})}build(e,t,n){let r=this.file.kinds[t.k],i=e=>e[(n*7919+(n>>3))%e.length],a=new J(i(Z.buildings.colors[r])),o=new J(t.g?i(Z.buildings.pitched):Z.buildings.roofs),s=a.clone().multiplyScalar(.72),c=this.front(t),l=r6&&E3[r]>1.5,u=E3[r];r===`other`&&t.g&&(u=1),t.t.forEach(([n,r],i)=>{let d=i===0?t.g:void 0,f=i===0?t.b:t.t[i-1][0]-.1,p=e=>d?(e[0]-d[0])*d[2]+(e[1]-d[1])*d[3]:0,m=e=>d?n+d[5]*Math.max(0,1-Math.abs(p(e))/d[4]):n;for(let h of r.map(e=>e.map(t6))){h.forEach((r,o)=>{let s=0;r.forEach((e,t)=>{let n=r[(t+1)%r.length];s+=e[0]*n[1]-n[0]*e[1]});let h=(s>0?1:-1)*(o===0?1:-1);r.forEach((s,g)=>{let _=r[(g+1)%r.length],v=_[0]-s[0],y=_[1]-s[1],b=Math.hypot(v,y);if(b<.02)return;let x=[y/b*h,0,-v/b*h],S=[s],C=p(s),w=p(_),T=i===0&&!t.f?Math.max(f,this.ground.at((s[0]+_[0])/2,(s[1]+_[1])/2)):f,E=r[(g+r.length-1)%r.length],D=r[(g+2)%r.length],O=(e,t,n,r)=>+(e*n+t*r<.92*Math.hypot(e,t)*Math.hypot(n,r)),k=[b,n-T,u+(i===0&&o===0&&g===c?10:0),O(s[0]-E[0],s[1]-E[1],v,y)+2*O(v,y,D[0]-_[0],D[1]-_[1])],A=e=>Math.hypot(e[0]-s[0],e[1]-s[1]);if(d&&C*w<0){let e=C/(C-w);S.push([s[0]+v*e,s[1]+y*e])}S.push(_);for(let t=0;t+1<S.length;t++){let[n,r]=[S[t],S[t+1]],i=A(n),o=A(r);{let t=f,s=f,c=m(n),l=m(r),u=a,d=[i,t-T],p=[o,s-T],h=[o,l-T],g=[i,c-T];e.tri([n[0],t,n[1]],[r[0],s,r[1]],[r[0],l,r[1]],x,u,[d,p,h],k),e.tri([n[0],t,n[1]],[r[0],l,r[1]],[n[0],c,n[1]],x,u,[d,h,g],k)}}l&&!d&&o===0&&b>2.2&&n-T>3&&this.trim(e,s,_,x,b,n,T,k,a,i===0&&g===c&&u===3)})});for(let n of d?[1,-1]:[0]){let r=n?h.map(e=>n6(e,p,n)):h;if(r[0].length<3)continue;let a=r.filter(e=>e.length>2).map(e=>e.map(e=>new W(e[0],e[1]))),c=a.flat(),l=[0,1,0];if(d&&n){let e=d[5]/d[4],t=Math.hypot(e,1);l=[d[2]*n*e/t,1/t,d[3]*n*e/t]}for(let[t,n,r]of uf.triangulateShape(a[0],a.slice(1))){let i=[t,n,r].map(e=>[c[e].x,m([c[e].x,c[e].y]),c[e].y]);e.tri(i[0],i[1],i[2],l,o)}if(t.f&&i===0)for(let[t,n,r]of uf.triangulateShape(a[0],a.slice(1))){let i=[t,n,r].map(e=>[c[e].x,f,c[e].y]);e.tri(i[0],i[1],i[2],[0,-1,0],s)}}}})}trim(e,t,n,r,i,a,o,s,c,l){let u=(n[0]-t[0])/i,d=(n[1]-t[1])/i,f=(e,n,i)=>[t[0]+u*e+r[0]*i,n,t[1]+d*e+r[2]*i],p=[0,1,0],m=[0,-1,0],h=(t,n,r,i,a,o,s,c)=>{e.tri(t,n,r,a,o,s&&[s[0],s[1],s[2]],c),e.tri(t,r,i,a,o,s&&[s[0],s[2],s[3]],c)},g=(e,t,n,i,a,o,s)=>{let c=t-e,l=i-n;h(f(e,n,a),f(t,n,a),f(t,i,a),f(e,i,a),r,o,s&&[[0,0],[c,0],[c,l],[0,l]],s),h(f(e,i,0),f(t,i,0),f(t,i,a),f(e,i,a),p,o),h(f(e,n,0),f(t,n,0),f(t,n,a),f(e,n,a),m,o),h(f(e,n,0),f(e,n,a),f(e,i,a),f(e,i,0),[-u,0,-d],o),h(f(t,n,0),f(t,n,a),f(t,i,a),f(t,i,0),[u,0,d],o)},_=s[3]%2?1:0,v=+(s[3]>1.5),y=c.clone().lerp(new J(1,1,1),.3),b=a-o;for(let[e,t,n]of b>6?[[-.62,-.4,.1],[-.4,-.12,.2],[-.12,.3,.34]]:[[-.3,.22,.16]])g(-_*n,i+v*n,a+e,a+t,n,y);if(l||g(-_*.07,i+v*.07,o-.3,o+.42,.07,c.clone().multiplyScalar(.6)),!l||b<3.4||i<2.5)return;let x=e=>e-Math.floor(e);if(x(i*5.3)>.35)g(.4,i-.4,o+2.78,o+3.46,.2,c,[i-.8,.68,20,0]);else{let e=new J().setHSL(x(i*1.7),.55,.3),t=new J(.8,.78,.72),n=Math.round((i-.8)/.55),a=(i-.8)/n,s=[r[0]*.42,.9,r[2]*.42];for(let i=0;i<n;i++){let n=.4+i*a,c=i%2?t:e,l=f(n,o+3.45,.02),u=f(n+a,o+3.45,.02),d=f(n+a,o+2.85,1.25),p=f(n,o+2.85,1.25);h(l,u,d,p,s,c),h(l,u,d,p,[-s[0],-s[1],-s[2]],c),h(p,d,f(n+a,o+2.62,1.27),f(n,o+2.62,1.27),r,c)}}}front(e){let t=t6(e.t[0][1][0][0]),n=-1,r=0,i=0,a=0,o=0;t.forEach((e,n)=>{let r=t[(n+1)%t.length];i+=e[0]*r[1]-r[0]*e[1],a+=e[0]/t.length,o+=e[1]/t.length});let s=i>0?1:-1,[c,l]=this.street(a,o),u=Math.hypot(c-a,l-o)||1;return t.forEach((e,i)=>{let d=t[(i+1)%t.length],f=((d[1]-e[1])*(c-a)-(d[0]-e[0])*(l-o))*s/u;f>r&&(r=f,n=i)}),n}nearest(e,t,n,r){let i=n,a=null;for(let o=Math.floor((e-n)/S3);o<=Math.floor((e+n)/S3);o++)for(let s=Math.floor((t-n)/S3);s<=Math.floor((t+n)/S3);s++)for(let n of this.walls.get(C3(o,s))??[]){let o=this.file.buildings[n.id];if(!r(o))continue;let s=n.bx-n.ax,c=n.bz-n.az,l=Math.min(1,Math.max(0,((e-n.ax)*s+(t-n.az)*c)/(s*s+c*c||1))),u=Math.hypot(e-n.ax-s*l,t-n.az-c*l);u<i&&(i=u,a=o)}return a&&{b:a,d:i}}addWalls(e,t){let n=e.t[e.t.length-1][0]+(e.g?.[5]??0),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let s of e.t[0][1])for(let e of s.map(t6))e.forEach((s,c)=>{let l=e[(c+1)%e.length],u={ax:s[0],az:s[1],bx:l[0],bz:l[1],top:n,id:t};r=Math.min(r,s[0]),i=Math.max(i,s[0]),a=Math.min(a,s[1]),o=Math.max(o,s[1]);for(let e=Math.floor((Math.min(s[0],l[0])-1)/S3);e<=Math.floor((Math.max(s[0],l[0])+1)/S3);e++)for(let t=Math.floor((Math.min(s[1],l[1])-1)/S3);t<=Math.floor((Math.max(s[1],l[1])+1)/S3);t++){let n=C3(e,t),r=this.walls.get(n);r?r.push(u):this.walls.set(n,[u])}});for(let e=Math.floor(r/S3);e<=Math.floor(i/S3);e++)for(let n=Math.floor(a/S3);n<=Math.floor(o/S3);n++){let r=C3(e,n),i=this.solid.get(r);i?i.push(t):this.solid.set(r,[t])}}inside(e,t){for(let n of this.solid.get(C3(Math.floor(e/S3),Math.floor(t/S3)))??[]){let r=!1;for(let i of this.file.buildings[n].t[0][1])for(let n of i)for(let i=0,a=n.length-2;i<n.length;a=i,i+=2){let o=n[i+1]/20,s=n[a+1]/20;o>t!=s>t&&e<(n[a]/20-n[i]/20)*(t-o)/(s-o)+n[i]/20&&(r=!r)}if(r)return n}return-1}open(e,t){return this.inside(e,t)<0&&!this.nearest(e,t,3,e=>this.extras.has(e))}push(e,t,n){for(let r=0;r<5;r++){let r=!1;for(let i of this.walls.get(C3(Math.floor(e/S3),Math.floor(t/S3)))??[]){let a=i.bx-i.ax,o=i.bz-i.az,s=Math.min(1,Math.max(0,((e-i.ax)*a+(t-i.az)*o)/(a*a+o*o||1))),c=e-i.ax-a*s,l=t-i.az-o*s,u=Math.hypot(c,l);u>=n-1e-4||u<1e-6||(e+=c/u*(n-u),t+=l/u*(n-u),r=!0)}if(!r)return this.inside(e,t)<0?[e,t]:null}return null}free(e,t,n){for(let r=0;r<80;r+=1)for(let i=0;i<6.28;i+=r?1/r:7){let a=this.push(e+Math.cos(i)*r,t+Math.sin(i)*r,n);if(a)return a}return[e,t]}sight(e,t){let n=1,r=t.x-e.x,i=t.z-e.z,a=Math.max(1,Math.ceil(Math.hypot(r,i)/7)),o=new Set;for(let s=0;s<=a;s++){let c=C3(Math.floor((e.x+r*s/a)/S3),Math.floor((e.z+i*s/a)/S3));if(!o.has(c)){o.add(c);for(let a of this.walls.get(c)??[]){let o=a.bx-a.ax,s=a.bz-a.az,c=r*s-i*o;if(Math.abs(c)<1e-9)continue;let l=((a.ax-e.x)*s-(a.az-e.z)*o)/c,u=((a.ax-e.x)*i-(a.az-e.z)*r)/c;l>0&&l<n&&u>=-.01&&u<=1.01&&e.y+(t.y-e.y)*l<a.top&&(n=l)}}}return n}};async function o6(e){let t=await fetch(e);if(!t.ok||!t.body)throw Error(`${e}: ${t.status}`);return new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}function s6(e,t,n,r=n){let i=Z.grid,a=(e,t)=>e+t*i.chunk;return[Math.min(a(i.x0,i.cols)-n,Math.max(i.x0+n,e)),Math.min(a(i.z0,i.rows)-r,Math.max(i.z0+r,t))]}function c6(e,t,n,r,i,a){let o=Math.sin(t),s=Math.cos(t),c=n-e.x,l=r-e.z,u=c*o-l*s,d=c*s+l*o,f=2.1+i-Math.abs(u),p=.95+i-Math.abs(d);if(f<=0||p<=0||Math.abs(a-e.y)>2)return[n,r];let m=f<p?f*(Math.sign(u)||1):0,h=f<p?0:p*(Math.sign(d)||1);return[n+o*m+s*h,r-s*m+o*h]}function l6(e){let t=new Map,n=new Map,r=e.clone();return u6(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function u6(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)u6(e.children[r],t.children[r],n)}var d6=class extends sm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new v6(e)}),this.register(function(e){return new y6(e)}),this.register(function(e){return new b6(e)}),this.register(function(e){return new nb(e)}),this.register(function(e){return new rb(e)}),this.register(function(e){return new ib(e)}),this.register(function(e){return new S6(e)}),this.register(function(e){return new C6(e)}),this.register(function(e){return new w6(e)}),this.register(function(e){return new T6(e)}),this.register(function(e){return new _6(e)}),this.register(function(e){return new E6(e)}),this.register(function(e){return new x6(e)}),this.register(function(e){return new tb(e)}),this.register(function(e){return new eb(e)}),this.register(function(e){return new h6(e)}),this.register(function(e){return new ab(e,m6.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ab(e,m6.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new ob(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ch.extractUrlBase(e);a=ch.resolveURL(t,this.path)}else a=ch.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new um(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===sb){try{a[m6.KHR_BINARY_GLTF]=new ub(e)}catch(e){r&&r(e);return}i=JSON.parse(a[m6.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new s8(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case m6.KHR_MATERIALS_UNLIT:a[t]=new g6;break;case m6.KHR_DRACO_MESH_COMPRESSION:a[t]=new db(i,this.dracoLoader);break;case m6.KHR_TEXTURE_TRANSFORM:a[t]=new fb;break;case m6.KHR_MESH_QUANTIZATION:a[t]=new pb;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function f6(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function p6(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var m6={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},h6=class{constructor(e){this.parser=e,this.name=m6.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],mt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new sh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ih(s),o.distance=c;break;case`spot`:o=new nh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),t8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},g6=class{constructor(){this.name=m6.KHR_MATERIALS_UNLIT}getMaterialType(){return fs}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],mt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,pt))}return Promise.all(r)}},_6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},v6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},y6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},b6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_DISPERSION}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},x6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},S6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_SHEEN}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],mt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,pt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},C6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},w6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_VOLUME}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],mt),Promise.all(r)}},T6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_IOR}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},E6=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_SPECULAR}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],mt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,pt)),Promise.all(r)}},eb=class{constructor(e){this.parser=e,this.name=m6.EXT_MATERIALS_BUMP}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},tb=class{constructor(e){this.parser=e,this.name=m6.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return p6(this.parser,e,this.name)===null?null:rp}extendMaterialParams(e,t){let n=p6(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},nb=class{constructor(e){this.parser=e,this.name=m6.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},rb=class{constructor(e){this.parser=e,this.name=m6.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ib=class{constructor(e){this.parser=e,this.name=m6.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ab=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},ob=class{constructor(e){this.name=m6.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==_b.TRIANGLES&&e.mode!==_b.TRIANGLE_STRIP&&e.mode!==_b.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new G,a=new _n,s=new G(1,1,1),c=new tl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new bc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Co,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new bc(t.array,t.itemSize,t.normalized))}mi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},sb=`glTF`,cb=12,lb={JSON:0x4e4f534a,BIN:5130562},ub=class{constructor(e){this.name=m6.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,cb),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sb)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-cb,i=new DataView(e,cb),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===lb.JSON){let r=new Uint8Array(e,cb+a,t);this.content=n.decode(r)}else if(r===lb.BIN){let n=cb+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},db=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=m6.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Sb[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Sb[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=vb[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,mt,n)})})}},fb=class{constructor(){this.name=m6.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pb=class{constructor(){this.name=m6.KHR_MESH_QUANTIZATION}},mb=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},hb=new _n,gb=class extends mb{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return hb.fromArray(i).normalize().toArray(i),i}},_b={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vb={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yb={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},bb={33071:hu,33648:xu,10497:mu},xb={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Sb={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Cb={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},wb={CUBICSPLINE:void 0,LINEAR:R,STEP:ot},Tb={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Eb(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new np({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function e8(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function t8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function n8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function r8(e){let t,n=e.extensions&&e.extensions[m6.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+i8(n.attributes):e.indices+`:`+i8(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+i8(e.targets[n]);return t}function i8(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function a8(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var o8=new q,s8=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f6,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new pm(this.options.manager):new fh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new um(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return e8(i,a,r),t8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[m6.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ch.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=xb[r.type],t=vb[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new io(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=xb[r.type],o=vb[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new wo(f,u/s),t.cache.add(n,c)),p=new es(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new io(f,a,d);if(r.sparse!==void 0){let t=xb.SCALAR,n=vb[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new io(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=yb[n.magFilter]||1006,t.minFilter=yb[n.minFilter]||1008,t.wrapS=bb[n.wrapS]||1e3,t.wrapT=bb[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new or(e);t.needsUpdate=!0,n(t)}),t.load(ch.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),t8(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[m6.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[m6.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[m6.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Sl,os.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new cl,os.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return np}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[m6.KHR_MATERIALS_UNLIT]){let e=r[m6.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],mt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,pt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Tb.OPAQUE;if(l===Tb.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Tb.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==fs&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==fs&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==fs){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],mt)}return i.emissiveTexture!==void 0&&a!==fs&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,pt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),t8(n,i),t.associations.set(n,{materials:e}),i.extensions&&e8(r,n,i),n})}createUniqueName(e){let t=eg.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[m6.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return c8(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=r8(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[m6.KHR_DRACO_MESH_COMPRESSION]?i(o):c8(new Co,o,t),o.mode===_b.TRIANGLE_STRIP?e=e.then(e=>E2(e,1)):o.mode===_b.TRIANGLE_FAN&&(e=e.then(e=>E2(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Eb(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===_b.TRIANGLES||u.mode===_b.TRIANGLE_STRIP||u.mode===_b.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new mc(l,f):new rc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===_b.LINES)d=new bl(l,f);else if(u.mode===_b.LINE_STRIP)d=new gl(l,f);else if(u.mode===_b.LINE_LOOP)d=new xl(l,f);else if(u.mode===_b.POINTS)d=new eu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&n8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),t8(d,i),u.extensions&&e8(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&e8(r,c[0],i),c[0];let l=new hi;i.extensions&&e8(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new eh(gn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ah(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),t8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new q;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new yc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new nm(i,void 0,l);return t8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,o8)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new hc:t.length>1?new hi:t.length===1?t[0]:new mi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),t8(o,i),i.extensions&&e8(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new hi;n.name&&(i.name=r.createUniqueName(n.name)),t8(i,n),n.extensions&&e8(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(l6(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof os||e instanceof or)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(Cb[i.path]===Cb.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),Cb[i.path]){case Cb.weights:c=wp;break;case Cb.rotation:c=Ep;break;case Cb.translation:case Cb.scale:c=tm;break;default:c=n.itemSize===1?wp:tm}let u=r.interpolation===void 0?R:wb[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Cb[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=a8(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Ep?gb:mb)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function c8(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Sb[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Cn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Cn.workingColorSpace}" not supported.`),t8(e,t),function(e,t,n){let r=t.attributes,i=new fa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=a8(vb[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=a8(vb[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new po;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var l8=Z.crowd,u8=l8.people,d8=48,f8=256,p8=36,m8=64,h8={eye:new G,view:null},g8=`
attribute vec4 skinIndex, skinWeight; attribute vec4 iPose, iMix; attribute vec3 iTop, iLow; uniform highp sampler2D uBones; uniform float uNow; varying vec3 vDye;
#ifdef LIDS
attribute vec3 aLid;
#endif
#ifdef DYED
attribute vec2 uv1;
#endif
mat4 gBody;
mat4 bone(int b, int row) { return transpose(mat4(texelFetch(uBones, ivec2(b * 3, row), 0), texelFetch(uBones, ivec2(b * 3 + 1, row), 0), texelFetch(uBones, ivec2(b * 3 + 2, row), 0), vec4(0., 0., 0., 1.))); }
mat4 stance(float row) { int r = int(row + .5); mat4 m = bone(int(skinIndex.x), r) * skinWeight.x + bone(int(skinIndex.y), r) * skinWeight.y;
#ifndef FAR
  if (skinWeight.z > 0.) m += bone(int(skinIndex.z), r) * skinWeight.z; if (skinWeight.w > 0.) m += bone(int(skinIndex.w), r) * skinWeight.w;
#endif
  return m; }
void pose() { // walking, standing and waving, blended
  float go = iMix.x, up = iMix.y, still = (1. - go) * (1. - up); gBody = mat4(0.);
  if (go > .001) gBody += stance(iPose.x) * go; if (still > .001) gBody += stance(iPose.y) * still; if (up * (1. - go) > .001) gBody += stance(iPose.z) * (up * (1. - go));
  gBody /= max(gBody[3][3], 1e-4);
}`;function _8(e,t,n){e.rotation.y=Math.PI,e.position.y=-n;let r=null;e.traverse(e=>{e.isSkinnedMesh&&(r??=e.skeleton)});let i=r,a=new rg(e),o=new Float32Array(261120),s=new q,c=0;for(let[n,r]of[[`idle`,d8],[`walk`,f8],[`wave`,p8]]){let l=a.clipAction(t.find(e=>e.name===n)),u=l.getClip().duration;a.stopAllAction(),l.play();for(let t=0;t<r;t++,c++)l.time=t/r*u,a.update(0),e.updateMatrixWorld(!0),i.bones.forEach((e,t)=>{let n=s.multiplyMatrices(e.matrixWorld,i.boneInverses[t]).elements;for(let e=0;e<3;e++)o.set([n[e],n[4+e],n[8+e],n[12+e]],(c*m8*3+t*3+e)*4)})}let l=new gc(o,192,340,T,g);return l.needsUpdate=!0,{bones:l,order:i.bones.map(e=>e.name)}}var v8={skin:{rough:.62,matte:.6},cloth:{rough:.95,matte:.85},shoe:{rough:.7,matte:.7},hair:{rough:.62,matte:.6,cut:.4},brow:{rough:.9,matte:.8,cut:.3},lash:{rough:.9,matte:.8,cut:.3},eye:{rough:.12,matte:0},far:{rough:.85,matte:.8,cut:.35}},y8={pars:`uniform vec3 uFill;`,code:`irradiance = irradiance * .85 + uFill * (.3 + .7 * max(dot(normal, geometryViewDir), 0.)); irradiance /= 1. + .09 * max(irradiance.r, irradiance.g);`},b8=`varying vec3 vDye; varying float vTone;`,x8=`if (vDye.x >= 0.) { float l_ = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722)); diffuseColor.rgb = vDye * clamp(l_ / vTone, .35, 2.2); }`,S8=class{max;group=new hi;models=[];slots=[[],[],[]];all=[];casters=[];floor=()=>0;ball=new po(new G,1.3);now={value:0};near=new Set;loader=new d6;q=new _n;p=new G;s=new G;fill={value:Q?.night===1?new G(.75,.68,.64):new G(.8,.78,.76)};constructor(e){this.max=e;for(let t=0;t<e;t++)this.all.push({at:new q,seen:!1,phase:0,go:0,wave:0,seed:t*.618%1,top:new J(-1,0,0),low:new J(-1,0,0)});u8.reduce((e,t,n)=>e.then(()=>this.load(n)),Promise.resolve())}url(e,t){return`./people/${u8[e]}${t?`-far`:``}.glb`}async load(e){try{let t=await this.loader.loadAsync(this.url(e,!0)),n=t.scene.getObjectByName(`person`),r=n.userData.sole,i=JSON.parse(n.userData.clips).walk;this.models[e]={..._8(t.scene,t.animations,r),walk:i.speed*i.frames/30,dyes:JSON.parse(n.userData.dyes)},this.all.forEach((t,n)=>{n%u8.length===e&&this.wear(t,n,e)});for(let[n,r]of[[`far_mid`,1],[`far_low`,2]])this.slots[r][e]=this.slot(e,[t.scene.getObjectByName(n)],r);Q?.night===1&&g2.shadow&&(this.casters[e]=this.caster(e,t.scene.getObjectByName(`far_low`).geometry))}catch(e){console.warn(`someone did not load`,e)}}async closer(e){try{let t=await this.loader.loadAsync(this.url(e,!1)),n=[];t.scene.traverse(e=>{e.isSkinnedMesh&&n.push(e)}),this.slots[0][e]=this.slot(e,n,0)}catch(e){console.warn(`a close-up did not load`,e)}}wear(e,t,n){let r=Math.floor(t/u8.length),{top:i=[],low:a=[]}=this.models[n].dyes,o=(e,t,n)=>{let r=t%(e.length+1);r?n.set(e[r-1]):n.setRGB(-1,0,0)};o(i,r,e.top),o(a,r*2+ +(r>4),e.low)}slot(e,t,n){let r=new e4(this.max,{iPose:4,iMix:4,iTop:3,iLow:3}),i=[],a=this.models[e],o=(e,t)=>{let n=r.mesh(e,t);i.push(n),this.group.add(n)};for(let e of t){let t=e.geometry,r=t.morphAttributes.position?.[0],i=e.material,s=i.name.split(`.`)[0],c=e.skeleton.bones.map(e=>a.order.indexOf(e.name));if(c.some((e,t)=>e!==t)){let e=t.attributes.skinIndex;for(let t=0;t<e.count;t++)for(let n=0;n<4;n++)e.setComponent(t,n,Math.max(0,c[e.getComponent(t,n)]))}t.morphAttributes={},r&&t.setAttribute(`aLid`,r);let l=v8[s]??v8.cloth,u=!!t.attributes.uv1,d=(r?`#define LIDS
`:``)+(u?`#define DYED
`:``)+(n===2?`#define FAR
`:``);i.map&&(i.map.anisotropy=n?2:4);let f=_3({},{rough:l.rough,own:!0,flesh:!n&&s===`skin`,detail:`${u?x8:``} gMatte = ${l.matte.toFixed(2)}; ${!n&&(s===`cloth`||s===`skin`)?m3(s):``}`,pars:b8,lit:y8,uniforms:{uFill:this.fill}});f.map=i.map,s3&&i.normalMap&&(f.normalMap=i.normalMap,f.normalScale.copy(i.normalScale)),l.cut&&(f.alphaTest=l.cut,n||(f.side=2)),s===`cloth`&&(f.side=2),o(t,this.pose(f,a,d,`lit`,this.tone(i.map,t))),n&&Q&&Q.night<1&&o(t,g4(e=>this.pose(e,a,d,`shade`))),!n&&Q&&Q.night<1&&s!==`lash`&&s!==`brow`&&s!==`eye`&&o(t,g4(e=>this.pose(e,a,d,`shade`))),f4&&s!==`lash`&&s!==`brow`&&o(t,this.pose(new fs({color:Q?.ink??`#000`,side:1}),a,d,`ink`))}if(!Q||Q.night===1){let e=h4(1,.9,Q?g2.shadow?.42:.62:.4,`pow(max(1. - dot(q, q), 0.), 1.5)`,0);e.instanceMatrix=r.at,e.count=0,e.frustumCulled=!1,i.push(e),this.group.add(e)}return{all:i,batch:r}}caster(e,t){let n=new e4(24,{iPose:4,iMix:4,iTop:3,iLow:3}),r=new Co;r.setIndex(t.index);for(let e of[`position`,`normal`,`uv`,`skinIndex`,`skinWeight`])r.setAttribute(e,t.getAttribute(e));return{all:Array.from({length:g2.shadow},(t,i)=>{let a=n.mesh(r,function(e,t,n){let r=1<<e,i=e*2.4+.6,a=Math.sqrt((e+.35)/t)*.11,o=new fs({color:`#05070d`,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12,stencilWrite:!0,stencilFunc:514,stencilRef:0,stencilFuncMask:r,stencilWriteMask:r,stencilZPass:yt});return o.userData.copy=e,o.onBeforeCompile=e=>{Object.assign(e.uniforms,c3),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vDark;
${l3}
${f3}`).replace(`#include <project_vertex>`,`mat4 whole = modelMatrix * instanceMatrix; vec4 w = whole * vec4(transformed, 1.); vec3 base = (whole * vec4(0., 0., 0., 1.)).xyz; float h = max(w.y - base.y, 0.); vec4 lampy = lampFrom(base, vec2(0.)); vec2 aside = lampy.ba * 2.008 - 1.004, lean = aside / max(1. - length(aside), .3);
w.xz -= (lean + vec2(${(Math.cos(i)*a).toFixed(4)}, ${(Math.sin(i)*a).toFixed(4)})) * h; w.y = base.y + .03 + dot(w.xz - base.xz, vec2(iPose.w, iMix.z)); vDark = (1. - pow(1. - .92 * lampy.r / (lampy.r + .035), ${(1/t).toFixed(4)})) * (1. - .22 * h); vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vDark;`).replace(`#include <color_fragment>`,`diffuseColor.a *= vDark;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>`)},n(m4(o))}(i,g2.shadow,t=>this.pose(t,this.models[e],`#define FAR
`,`shade`)));return a.renderOrder=4,this.group.add(a),a}),batch:n}}tone(e,t){let n=t.attributes.uv,r=t.attributes.uv1,i=new W(.2,.2);if(!e||!r)return i;let a=document.createElement(`canvas`);a.width=a.height=128;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(e.image,0,0,128,128);let s=o.getImageData(0,0,128,128).data,c=[[],[]],l=e=>(e/255)**2.2;for(let e=0;e<n.count;e+=3){let t=Math.round(r.getX(e));if(t!==1&&t!==2)continue;let i=(Math.min(127,Math.floor(n.getY(e)*128))*128+Math.min(127,Math.floor(n.getX(e)*128)))*4;c[t-1].push(l(s[i])*.2126+l(s[i+1])*.7152+l(s[i+2])*.0722)}let u=e=>e.sort((e,t)=>e-t)[e.length>>1]??.2;return i.set(Math.max(u(c[0]),.004),Math.max(u(c[1]),.004))}pose(e,t,n,r,i=new W(.2,.2)){let a=e.onBeforeCompile,o={uBones:{value:t.bones},uNow:this.now,uTones:{value:i}};e.onBeforeCompile=(t,i)=>{Object.assign(t.uniforms,o),t.vertexShader=n+t.vertexShader.replace(`#include <common>`,`#include <common>
${g8}
uniform vec2 uTones; varying float vTone;`).replace(`#include <beginnormal_vertex>`,r===`lit`?`pose(); vec3 objectNormal = mat3(gBody) * normal;`:``).replace(`#include <begin_vertex>`,`${r===`lit`?``:`pose(); // plain materials skip the step above
`}vec3 rest = position;
#ifdef LIDS
float tick = fract(uNow * (.17 + .09 * iMix.w) + iMix.w * 7.); rest += aLid * smoothstep(.035, .018, abs(tick - .5)); // blinks
#endif
vec3 transformed = (gBody * vec4(rest, 1.)).xyz; ${r===`ink`?`transformed += normalize(mat3(gBody) * normal) * .006;`:``}
vDye = vec3(-1.); vTone = .2;
#ifdef DYED
int dye = int(uv1.x + .5); if (dye == 1) { vDye = iTop; vTone = uTones.x; } else if (dye == 2) { vDye = iLow; vTone = uTones.y; }
#endif`),r===`lit`?s3||(t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${b8}`).replace(`#include <map_fragment>`,`#include <map_fragment>
${n.includes(`DYED`)?x8:``}`)):a.call(e,t,i)};let s=e.userData.copy??``;return e.customProgramCacheKey=()=>`people${r}${s}${n}${r===`lit`?e.onBeforeCompile.toString():``}`,e}set(e,t,n,r,i,a,o,s,c=0,l=0){let u=this.all[e],d=e%u8.length,f=this.models[d];u.seen=!0,u.go=s,u.wave=c,u.at.compose(this.p.set(t,n+l,r),this.q.setFromAxisAngle(mi.DEFAULT_UP,-i),this.s.setScalar(a)),f&&(u.phase=(u.phase+o/(f.walk*a))%1)}hide(e){this.all[e].seen=!1}flush(e){this.now.value=c3.uTime.value||performance.now()/1e3;let{eye:t,view:n}=h8;for(let e of[...this.slots,this.casters])for(let t of e)t&&(t.batch.n=0);for(let r=0;r<e;r++){let e=this.all[r];if(!e.seen)continue;let i=e.at.elements,a=r%u8.length;if(this.ball.center.set(i[12],i[13]+.9,i[14]),n&&!n.intersectsSphere(this.ball))continue;let o=this.ball.center.distanceTo(t);s3&&o<l8.closer*1.6&&!this.near.has(a)&&this.models[a]&&(this.near.add(a),this.closer(a));let s=(o<l8.closer?this.slots[0][a]:void 0)??(o<l8.mid?this.slots[1][a]:void 0)??this.slots[2][a];if(!s)continue;let c=this.now.value,l=o<34?this.casters[a]:void 0,u=[d8+Math.floor(e.phase*f8)%f8,Math.floor((c*.5+e.seed)*d8*.6)%d8,304+Math.floor((c*1.1+e.seed)*p8)%p8];l&&l.batch.n<24&&l.batch.add(e.at,...u,(this.floor(i[12]+1,i[14])-this.floor(i[12]-1,i[14]))/2,e.go,e.wave,(this.floor(i[12],i[14]+1)-this.floor(i[12],i[14]-1))/2,e.seed,-1,0,0,-1,0,0),s.batch.add(e.at,d8+Math.floor(e.phase*f8)%f8,Math.floor((c*.5+e.seed)*d8*.6)%d8,304+Math.floor((c*1.1+e.seed)*p8)%p8,0,e.go,e.wave,0,e.seed,e.top.r,e.top.g,e.top.b,e.low.r,e.low.g,e.low.b)}for(let e of[...this.slots,this.casters])for(let t of e)t?.batch.send(t.all)}},C8=1.3,w8=.335,T8=[{hood:.86,deck:.96,nose:.66,tail:.86,base:[-1.02,1.72],roof:[-.22,.88],top:1.42,belt:.92},{hood:1.02,deck:1.08,nose:.82,tail:1,base:[-1,2],roof:[-.36,1.72],top:1.72,belt:1.04},{hood:1.06,deck:1.08,nose:.9,tail:1.05,base:[-.98,.72],roof:[-.38,.5],top:1.76,belt:1.04,bed:!0},{hood:.8,deck:.93,nose:.6,tail:.86,base:[-.72,1.86],roof:[.18,.74],top:1.27,belt:.87}],E8=(e,t,n)=>e+(t-e)*n,ex=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function tx(e){let t=e[0].length,n=[],r=[];for(let t of e)for(let e of t)n.push(e.x,e.y,e.z);for(let n=0;n+1<e.length;n++)for(let e=0;e<t;e++){let i=n*t+e,a=n*t+(e+1)%t;r.push(i,a,i+t,a,a+t,i+t)}for(let[i,a]of[[0,1],[e.length-1,0]]){let o=e[i].reduce((e,t)=>e.add(t),new G).divideScalar(t),s=n.length/3;n.push(o.x,o.y,o.z);for(let e=0;e<t;e++){let n=i*t+e,o=i*t+(e+1)%t;a?r.push(s,o,n):r.push(s,n,o)}}let i=new Co;return i.setAttribute(`position`,new Y(n,3)),i.setIndex(r),i.computeVertexNormals(),i}var nx=(e,t)=>{let n=Math.cos(e),r=Math.sin(e);return[Math.sign(n)*Math.abs(n)**t,Math.sign(r)*Math.abs(r)**t]};function rx(e,t){let n=[],r=(e,t,r=99)=>{e.deleteAttribute(`uv`);let i=e.attributes.position.count;e.setAttribute(`aPart`,new Y(Array.from({length:i*2},(e,n)=>n%2?r:t),2)),n.push(e)},i=[],a=t?44:18,o=t?40:16,s=t?44:16,c=t?16:7,l=t?28:12;for(let t=0;t<=a;t++){let n=t/a,r=-2.12+4.24*(.5-.5*Math.cos(Math.PI*n)),s=Math.sqrt(Math.max(0,1-(Math.max(0,Math.abs(r)-1.86)/.262)**2)),c=(.9-.075*ex(1.1,2.12,Math.abs(r)))*E8(.8,1,s),l=.24+.1*(1-s),u=r<e.base[0]?E8(e.nose,e.hood,ex(-2.15,-1.15,r)):r>e.base[1]?E8(e.deck,e.tail,ex(e.base[1],2.15,r)):E8(e.hood,e.deck,ex(e.base[0],e.base[1],r)),d=E8((u+l)/2+.05,u,s),f=[];for(let e=0;e<o;e++){let[t,n]=nx(e/o*Math.PI*2,.42),i=E8(l,d,.5+.5*n),a=1-.075*Math.max(0,n)**2-.05*Math.max(0,-n)**2;f.push(new G(t*c*a,i,r))}i.push(f)}r(tx(i),0);let u=[];for(let t=0;t<=c;t++){let n=t/c,r=Math.min(1,n/.72),i=n<.72?E8(e.belt-.08,e.top-.09,r):e.top-.09*Math.cos((n-.72)/.28*Math.PI*.5),a=n<.72?r:1,o=n<.72?0:1-Math.sqrt(Math.max(0,1-((n-.72)/.28)**2*.985)),l=E8(e.base[0],e.roof[0],a)+o*.5,d=E8(e.base[1],e.roof[1],a)-o*.5,f=E8(.8,.635,a)*(1-o*.75),p=[];for(let e=0;e<s;e++){let[t,n]=nx(e/s*Math.PI*2,.36);p.push(new G(t*f*(1-.05*n*n),i,E8(l,d,.5-.5*n)))}u.push(p)}r(tx(u),1);for(let e of[-1.3,C8])for(let t of[-1,1])r(new gf([[.2,-.1],[.3,-.112],[.325,-.095],[.335,-.05],[.335,.05],[.325,.095],[.3,.112],[.2,.1]].map(([e,t])=>new W(e,t)),l).rotateZ(-Math.PI/2).translate(t*.795,w8,e),2,e),r(new lu(.215,.215,.02,l).rotateZ(Math.PI/2).translate(t*.868,w8,e),3,e),r(new su(.5,.4,.84).translate(t*.42,.44,e),4);for(let n of[-1,1])r(new vf(1,t?20:8,t?12:6).scale(.17,.062,.1).rotateY(n*.42).translate(n*.6,e.nose-.12,-2.055),5),r(new vf(1,t?20:8,t?12:6).scale(.17,.07,.07).rotateY(-n*.36).translate(n*.62,e.tail-.15,2.075),6),r(new vf(1,t?12:6,t?8:5).scale(.1,.075,.07).translate(n*(e.top<1.3?.835:.86),e.belt+.03,e.base[0]+.5),0),r(new su(.16,.03,.05).translate(n*.77,e.belt,e.base[0]+.5),4);return w2(n)}var ix=`varying vec3 vRest, vTint; varying float vPart, vBrake;`,ax=e=>`
{ int k = int(vPart + .5); float dusk = float(${Q.night.toFixed(2)}); vec3 p = vRest, c = vTint; float px = length(fwidth(p)), ax = abs(p.x); roughnessFactor = float(${Q.night===1?`.16`:`.28`}); metalnessFactor = float(${Q.night===1?`.42`:`.25`}); vec3 glow = vec3(0.);
  if (k == 0) {
    vec2 h = vec2(abs(p.z) - ${C8}, p.y - ${w8}); if (length(h) < .4 && p.y < .8 && ax > .5 && facing.y < .5) discard;
    if (p.y < .32) { c = vec3(.02); roughnessFactor = .8; }
    if (p.z < -1.8 && facing.y < .62) { float y = p.y - ${(e.nose-.13).toFixed(3)}; if (ax < .38 && abs(y + .02) < .06) { c = vec3(.015) + .09 * step(.55, fract(p.y * 42.)); } else if (ax < .55 && p.y > .34 && p.y < .47) c = vec3(.02); }
    if (p.z > 1.8 && facing.y < .62) { float y = p.y - ${(e.tail-.14).toFixed(3)}; if (ax < .17 && abs(y + .04) < .05) { c = vec3(.72); roughnessFactor = .6; metalnessFactor = 0.; } else if (p.y < .42) c = vec3(.03); }
    if (ax > .6 && p.y > .36) { float seam = min(min(abs(p.z - ${(e.base[0]+.3).toFixed(2)}), abs(p.z - ${e.bed?`.62`:`.34`})), ${e.bed?`9.`:`abs(p.z - 1.28 + max(0., .75 - p.y) * .5)`}); c *= 1. - .7 * smoothstep(.006 + px, .001, seam); vec2 q = vec2(abs(p.z - ${e.bed?`.45`:`.18`}), p.y - ${(e.belt-.13).toFixed(2)}); if (${e.bed?`false`:`true`}) q.x = min(q.x, abs(p.z - 1.08)); if (q.x < .075 && abs(q.y) < .014) c *= .45; }
    ${e.bed?`if (p.z > .86 && p.z < 1.96 && ax < .72 && facing.y > .6) c = vec3(.03);`:``}
  } else if (k == 1) {
    float t = clamp((p.y - ${(e.belt-.08).toFixed(2)}) / ${(e.top-.01-e.belt).toFixed(2)}, 0., 1.), f = mix(${e.base[0].toFixed(2)}, ${e.roof[0].toFixed(2)}, t), b = mix(${e.base[1].toFixed(2)}, ${e.roof[1].toFixed(2)}, t), w = mix(.8, .635, t);
    bool level = p.y > ${(e.belt+.03).toFixed(2)} && p.y < ${(e.top-.1).toFixed(2)}, ends = ax < w - .11, sides = p.z > f + .17 && p.z < b - .17 && abs(p.z - ${e.bed?`9.`:`.34`}) > .045 && ${e.bed?`true`:`abs(p.z - 1.3) > .035`};
    if (level && (sides || ends)) { c = vec3(.012, .018, .022); roughnessFactor = .04; metalnessFactor = 0.; } else if (level) { c = vec3(.015); }
    ${Q.night===1?`if (!level && abs(p.y - ${(e.belt+.03).toFixed(2)}) < .014) { c = vec3(.6); metalnessFactor = .9; roughnessFactor = .15; }`:``}
  } else if (k == 2) { c = vec3(.018); roughnessFactor = .9; metalnessFactor = 0.; }
  else if (k == 3) { vec2 q = vec2(p.y - ${w8}, p.z - sign(p.z) * ${C8}); float r = length(q), a = atan(q.y, q.x); c = mix(vec3(.03), vec3(float(${Q.night===1?`.85`:`.55`})), max(smoothstep(.25, .45, cos(a * 5.) + (.1 - r) * 2.), step(.185, r))); metalnessFactor = .8; roughnessFactor = .3; }
  else if (k == 5) { float ring = length(vec2(ax - .62, p.y - ${(e.nose-.12).toFixed(3)})); c = mix(vec3(.9), vec3(.3, .33, .36), smoothstep(.034, .05, ring)); roughnessFactor = .06; metalnessFactor = .1; glow = vec3(1., .93, .8) * (.12 + dusk * 7.) * smoothstep(.075, .03, ring); }
  else if (k == 6) { c = vec3(.3, .01, .01); roughnessFactor = .1; metalnessFactor = 0.; glow = vec3(1., .04, .02) * (dusk * .9 + vBrake * 2.2 + .03); }
  else { c = vec3(.006); roughnessFactor = 1.; }
  diffuseColor.rgb = c; totalEmissiveRadiance += glow; }`,ox=class{only;group=new hi;ball=new po(new G,2.6);sets=[];m=new q;q=new _n;e=new Sr(0,0,0,`YXZ`);p=new G;s=new G;constructor(e,t=[0,1,2]){this.only=t;for(let n of e>1?[1,0]:[1])t.forEach(t=>{let r=T8[t],i=rx(r,n),a=new e4(e,{iTint:3,iRoll:3}),o=[this.pose(_3({},{rough:.3,own:!0,mine:e===1,pars:ix,detail:ax(r)}),`lit${t}`)];Q.night<1&&o.push(g4(e=>this.pose(e,`shade`))),f4&&o.push(this.pose(new fs({color:Q?.ink??`#000`,side:1}),`ink`));let s=o.map(e=>a.mesh(i,e)),c=h4(2.3,4.7,.72,`smoothstep(1., .6, abs(q.x)) * smoothstep(1., .78, abs(q.y))`,0);c.instanceMatrix=a.at,s.push(c);for(let e of s)e.count=0,e.frustumCulled=!1,this.group.add(e);this.sets.push({all:s,batch:a})})}pose(e,t){let n=e.onBeforeCompile,r=e=>`if (aPart.y < 50.) { float c = cos(iRoll.x), s = sin(iRoll.x), a = aPart.y < 0. ? iRoll.z : 0., ca = cos(a), sa = sin(a); ${e} }`,i=t.startsWith(`lit`);return e.onBeforeCompile=(a,o)=>{a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aPart; attribute vec3 iRoll; attribute vec3 iTint; varying vec3 vRest, vTint; varying float vPart, vBrake;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${r(`objectNormal.yz = mat2(c, s, -s, c) * objectNormal.yz; objectNormal.xz = mat2(ca, sa, -sa, ca) * objectNormal.xz;`)}`).replace(`#include <begin_vertex>`,`vec3 transformed = position${t===`ink`?` + normal * .012`:``}; vRest = position; vTint = pow(iTint, vec3(1.25)); vPart = aPart.x; vBrake = iRoll.y; ${r(`vec2 hub = vec2(${w8}, aPart.y); transformed.yz = hub + mat2(c, s, -s, c) * (transformed.yz - hub); vec2 pin = vec2(sign(position.x) * .795, aPart.y); transformed.xz = pin + mat2(ca, sa, -sa, ca) * (transformed.xz - pin);`)}`),i||n.call(e,a,o)},e.customProgramCacheKey=()=>`auto${t}`,e}begin(){for(let e of this.sets)e.batch.n=0}add(e,t,n,r,i,a,o,s,c,l,u=0){if(this.only.length>1){if(this.ball.center.set(n,r+.8,i),h8.view&&!h8.view.intersectsSphere(this.ball))return;this.ball.center.distanceToSquared(h8.eye)>784&&(e+=this.only.length)}this.sets[e].batch.add(this.m.compose(this.p.set(n,r,i),this.q.setFromEuler(this.e.set(o,-a,0)),this.s.setScalar(s)),t.r,t.g,t.b,-c%(Math.PI*2),+!!l,u*.6)}end(){for(let e of this.sets)e.batch.send(e.all)}},sx=.36,cx=Z.car.wheelbase/2;function lx(e,t,n=.07,r=2){return new pf(new cd(e.map(([e,t])=>new W(e,t))),{depth:t-n*2,bevelSize:n,bevelThickness:n,bevelSegments:r}).translate(0,0,n-t/2).rotateY(-Math.PI/2)}var ux=new Set([`primary`,`secondary`,`tertiary`]),dx=46,fx=new Set([`path`,`cycleway`,`pedestrian`]);function px(e,t,n,r=!1){let i=``,a=1/0,o=t,s=n,c=0;for(let l of e)if(!r||!fx.has(l.k))for(let e of l.l)for(let r=0;r+3<e.length;r+=2){let u=e[r],d=e[r+1],f=e[r+2]-u,p=e[r+3]-d,m=Math.min(1,Math.max(0,((t-u)*f+(n-d)*p)/(f*f+p*p||1))),h=u+f*m,g=d+p*m,_=(h-t)**2+(g-n)**2;_<a&&(a=_,i=l.n,o=h,s=g,c=Math.atan2(f,-p)*180/Math.PI)}return{name:i,d:Math.sqrt(a),x:o,z:s,yaw:c}}var mx=class{sight;items=[];beside=null;pool=[];v=new G;constructor(e,t,n,r){this.sight=r;for(let t of e.landmarks)this.items.push({text:t.name,p:new G(t.x,t.y+14,t.z),reach:2600,kind:`landmark`});for(let n of e.streets){let e=1e9;for(let r of n.l)for(let i=0;i+3<r.length;i+=2){let a=Math.hypot(r[i+2]-r[i],r[i+3]-r[i+1]);if((e+=a)<220||a<12)continue;e=0;let o=(r[i]+r[i+2])/2,s=(r[i+1]+r[i+3])/2;this.items.push({text:n.n,p:new G(o,t.at(o,s)+2,s),reach:ux.has(n.k)?700:330,kind:`street`})}}for(let e=0;e<dx;e++){let e=document.createElement(`span`);e.hidden=!0,n.append(e),this.pool.push(e)}}update(e,t,n,r){let i=innerWidth,a=innerHeight,o=n.map(e=>[e.x+e.width/2,e.y+e.height/2,e.width/2,e.height/2]),s=this.items.map(t=>({it:t,d:t.p.distanceTo(e.position)})).filter(e=>e.d<e.it.reach*t).sort((e,t)=>e.it.kind===t.it.kind?e.d-t.d:e.it.kind===`landmark`?-1:1);this.beside&&!s.some(e=>e.it.text===this.beside.text)&&s.unshift({it:{...this.beside,reach:1,kind:`landmark beside`},d:0});let c=0;for(let{it:t}of s){if(c>=dx)break;let n=this.v.copy(t.p).project(e);if(n.z>1||Math.abs(n.x)>1||Math.abs(n.y)>1)continue;let s=(n.x*.5+.5)*i,l=(-n.y*.5+.5)*a,u=t.text.length*3.6+10;if(o.some(e=>Math.abs(e[0]-s)<e[2]+u&&Math.abs(e[1]-l)<e[3]+12)||t.kind===`street`&&((!t.at||r-t.at>250)&&(t.at=r,t.seen=this.sight(e.position,t.p)===1),!t.seen))continue;o.push([s,l,u,12]);let d=this.pool[c++];d.textContent!==t.text&&(d.textContent=t.text),d.className=t.kind,d.hidden=!1,d.style.transform=`translate(${s.toFixed(1)}px,${l.toFixed(1)}px) translate(-50%,-50%)`}for(;c<dx;c++)this.pool[c].hidden=!0}},hx=Z.car,gx=Math.PI/180,_x=class{ground;blds;trees;pos=new G;yaw=0;speed=0;zoom=hx.zoom;view=0;pitch=-13;dist=hx.zoom;idle=0;solid=null;vy=0;tilt=0;lean=0;showY=0;wheel=0;model=function(){let e=new hi,t=new hi;e.add(t);let n=e=>_3({color:e},{rough:.32,metal:.15}),r=n(Z.car.color),i=n(Z.car.roof),a=n(`#5d8ea3`),o=n(`#2b3246`),s=n(`#f4f1ea`),c=new fs({color:`#fffbe6`}),l=new fs({color:`#b3302f`}),u=(e,t,n,r,i,a,o=0)=>{let s=new rc(t,n);return s.position.set(r,i,a),o&&s.add(new rc(t,x3(o))),e.add(s),s};u(t,lx([[-1.98,.36],[-1.98,.78],[-1.85,.9],[-.9,1],[1.8,1.02],[1.95,.85],[1.95,.36]],1.76),r,0,0,0,.025),u(t,lx([[-.85,.98],[-.25,1.48],[1.35,1.48],[1.78,.98]],1.5),a,0,0,0,.022),u(t,lx([[-.28,1.5],[-.2,1.57],[1.3,1.57],[1.4,1.5]],1.56),i,0,0,0,.022);for(let e of[-1,1]){u(t,lx([[.5,1],[.5,1.5],[.62,1.5],[.62,1]],.08,.02),i,e*.8,0,0),u(t,new su(.03,.05,.2),o,e*.96,.82,.42),u(t,new su(.2,.14,.1),r,e*.98,1.08,-.55,.015),u(t,new vf(.17,14,10).scale(1,1,.45),c,e*.62,.72,-2.04,.02),u(t,new su(.28,.16,.06),l,e*.66,.78,2.02,.012);for(let n of[-cx,cx])u(t,new lu(.44,.44,.04,20).rotateZ(Math.PI/2),o,e*.945,.41,n)}for(let e of[-2.06,2.03])u(t,new su(1.5,.14,.12),s,0,.45,e,.015);let d=[],f=[];for(let t of[-cx,cx])for(let n of[-1,1]){let r=new hi,i=new hi;r.position.set(n*.88,sx,t),r.add(i),e.add(r),u(i,new lu(sx,sx,.24,18).rotateZ(Math.PI/2),o,0,0,0),u(i,new lu(.2,.2,.27,6).rotateZ(Math.PI/2),s,0,0,0),f.push(i),t<0&&d.push(r)}let p=new rc(new cu(1,24).scale(1.15,2.35,1).rotateX(-Math.PI/2),new fs({color:`#26324a`,transparent:!0,opacity:.28,depthWrite:!1}));return p.position.y=.05,e.add(p),{root:e,body:t,steer:d,wheels:f,brakes:l}}();get object(){return this.model.root}auto=Q?new ox(1,[3]):null;roll=0;stopping=!1;paint=new J(p4);constructor(e,t,n){this.ground=e,this.blds=t,this.trees=n,this.auto&&(this.model.root.clear(),this.model.root.add(this.auto.group))}place(e,t,n,r=this.ground.at(e,t)){this.pos.set(e,this.ground.stand(e,t,r),t),this.yaw=this.view=n,this.speed=this.wheel=this.vy=0,this.showY=this.pos.y,this.settle(1),this.show()}update(e,t){this.pedals(e,t);let n=1/(1+(this.speed/9)**2),r=(t?.right??0)*(6+29*n)*gx;this.wheel+=(r-this.wheel)*Math.min(1,e*7);let i=this.speed*e/hx.wheelbase*Math.tan(this.wheel)/gx;this.drive(this.speed*e,i);for(let t of this.model.wheels)t.rotation.x-=this.speed*e/sx;for(let e of this.model.steer)e.rotation.y=-this.wheel;this.roll+=this.speed*e/sx,this.settle(e),this.show()}drive(e,t){let n=Math.max(1,Math.ceil(Math.abs(e)/.25));for(let r=0;r<n;r++){let r=this.yaw+t/n,i=r*gx,a=this.pos.x+Math.sin(i)*e/n,o=this.pos.z-Math.cos(i)*e/n,s=r,c=this.fit(a,o,r);if(!(c||=(s=this.yaw,this.fit(a,o,s)))){this.speed*=-.2;return}let l=c[0]-a,u=c[1]-o,d=Math.hypot(l,u);if(this.pos.x=c[0],this.pos.z=c[1],this.yaw=s,d>.001){let e=Math.abs(l*Math.sin(i)-u*Math.cos(i))/d;if(this.speed*=1-.8*e*e,e>.7)return}}}fit(e,t,n){let r=Math.sin(n*gx),i=-Math.cos(n*gx);[e,t]=s6(e,t,30);for(let n=0;n<6;n++){let n=!1;for(let a of[1.2,-1.2,0]){let o=e+r*a,s=t+i*a,c=this.blds.push(...this.trees.push(...this.solid?this.solid(o,s,hx.radius,this.pos.y):[o,s],hx.radius),hx.radius);if(!c)return null;Math.hypot(c[0]-o,c[1]-s)>.001&&(e+=c[0]-o,t+=c[1]-s,n=!0)}if(!n)return[e,t]}return null}call(e,t,n,r,i){let a=px(e,t,n,!0),o=Math.cos((a.yaw-r)*gx)<0?a.yaw+180:a.yaw,s=o*gx;for(let e=0;e<60;e+=2)for(let t of e?[e,-e]:[0]){let e=this.fit(a.x+Math.sin(s)*t+Math.cos(s)*2,a.z-Math.cos(s)*t+Math.sin(s)*2,o);if(e)return this.place(e[0],e[1],o,i)}this.place(a.x,a.z,o,i)}door(){let e=this.yaw*gx,t=Math.sin(e),n=Math.cos(e),r=this.pos.clone().setY(this.pos.y+1);for(let[e,i]of[[0,-1.6],[0,1.6],[-2.9,0],[2.9,0]]){let a=this.pos.x+t*e+n*i,o=this.pos.z-n*e+t*i,s=this.blds.push(a,o,Z.walk.radius);if(s&&Math.hypot(s[0]-a,s[1]-o)<.05&&this.blds.sight(r,new G(a,r.y,o))===1)return s}return this.blds.free(this.pos.x,this.pos.z,Z.walk.radius)}push(e,t,n,r){return c6(this.pos,this.yaw*gx,e,t,n,r)}pedals(e,t){let n=t?.fwd??0,r=this.speed,i=t=>{this.speed=Math.sign(r)*Math.max(0,Math.abs(r)-t*e)},a=n*r<-.05||!!t?.hold;if(this.stopping=a,this.model.brakes.color.set(a?`#ff4a3d`:`#b3302f`),t?.hold)i(hx.brake*1.5);else if(Math.abs(n)<.08)i(t?hx.coast:hx.brake);else if(a)i(hx.brake*Math.abs(n));else{let t=n>0?hx.top:hx.reverse;this.speed+=n*hx.accel*Math.max(0,1-(r/t)**2)*e}}follow(e,t,n){this.view-=n.look.x*.22,this.pitch=Math.min(25,Math.max(-70,this.pitch+n.look.y*.18)),this.zoom=Math.min(30,Math.max(5,this.zoom*n.zoom)),this.idle=n.dragging||n.look.x?0:this.idle+t,this.idle>.8&&Math.abs(this.speed)>1&&(this.view+=(((this.yaw-this.view)%360+540)%360-180)*Math.min(1,t*3.5));let r=this.view*gx,i=this.pitch*gx,a=new G(this.pos.x,this.showY+1.7,this.pos.z),o=this.zoom+.5,s=new G(-Math.sin(r)*Math.cos(i),-Math.sin(i),Math.cos(r)*Math.cos(i)),c=Math.max(2.4,this.blds.sight(a,a.clone().addScaledVector(s,o))*o-.5);this.dist=c<this.dist?c:this.dist+(c-this.dist)*Math.min(1,t*5);let l=e.position.copy(a).addScaledVector(s,this.dist);l.y=Math.max(l.y,this.ground.at(l.x,l.z)+.6),e.rotation.set(i,-r,0,`YXZ`)}settle(e){let t=this.yaw*gx,n=Math.sin(t),r=Math.cos(t),i=(e,t)=>this.ground.stand(this.pos.x+n*e+r*t,this.pos.z-r*e+n*t,this.pos.y),a=i(cx,0),o=i(-cx,0),s=i(0,-.8),c=i(0,.8),l=Math.max((a+o)/2,this.ground.stand(this.pos.x,this.pos.z,this.pos.y)),u=Math.min(1,e*12);l>this.pos.y-.35?(this.pos.y=l,this.vy=0):(this.vy-=Z.walk.gravity*e,this.pos.y=Math.max(l,this.pos.y+this.vy*e)),this.showY+=(this.pos.y-this.showY)*Math.min(1,e*18),this.tilt+=(Math.atan2(a-o,cx*2)-this.tilt)*u,this.lean+=(Math.atan2(s-c,1.6)-this.lean)*u}show(){this.object.position.set(this.pos.x,this.showY,this.pos.z),this.object.rotation.set(this.tilt,-this.yaw*gx,-this.lean,`YXZ`),this.auto&&(this.auto.begin(),this.auto.add(0,this.paint,0,0,0,0,0,1,this.roll,this.stopping,this.wheel),this.auto.end())}},vx=32,yx=(e,t)=>Math.floor(e/vx)*4096+Math.floor(t/vx),bx=class{x;z;next;cells=new Map;constructor(e,t,n){let[r,i]=new Uint16Array(e,0,2),a=(t,n)=>new Uint16Array(e,4+t*2,n);this.x=Float32Array.from(a(0,r),e=>e/16+t.x0),this.z=Float32Array.from(a(r,r),e=>e/16+t.z0);let o=a(r*2,i),s=a(r*2+i,i),c=new Uint8Array(e,4+(r*2+i*2)*2,i);this.next=Array.from({length:r},()=>[]);for(let e=0;e<i;e++)this.clear(o[e],s[e],n)&&(this.next[o[e]].push({to:s[e],flags:c[e]}),this.next[s[e]].push({to:o[e],flags:c[e]}));this.dropScraps(),this.next.forEach((e,t)=>e.forEach(e=>{if(e.to<t||e.flags)return;let n=this.length(t,e.to),r=Math.max(1,Math.ceil(n/8));for(let n=0;n<r;n++){let i=(n+.5)/r,a=yx(this.x[t]+(this.x[e.to]-this.x[t])*i,this.z[t]+(this.z[e.to]-this.z[t])*i),o=this.cells.get(a);o?o.push([t,e.to]):this.cells.set(a,[[t,e.to]])}}))}length(e,t){return Math.hypot(this.x[e]-this.x[t],this.z[e]-this.z[t])}clear(e,t,n){let r=Math.ceil(this.length(e,t)/.8);for(let i=0;i<=r;i++){let a=this.x[e]+(this.x[t]-this.x[e])*i/(r||1),o=this.z[e]+(this.z[t]-this.z[e])*i/(r||1),s=n.push(a,o,.4);if(!s||Math.hypot(s[0]-a,s[1]-o)>.01)return!1}return!0}dropScraps(){let e=new Uint8Array(this.next.length);for(let t=0;t<e.length;t++){if(e[t])continue;let n=[t],r=0;e[t]=1;for(let t=0;t<n.length;t++)for(let i of this.next[n[t]])r+=this.length(n[t],i.to)/2,e[i.to]||(e[i.to]=1,n.push(i.to));if(r<150)for(let e of n)this.next[e]=[]}}around(e,t,n){let r=[];for(let i=Math.floor((e-n)/vx);i<=Math.floor((e+n)/vx);i++)for(let e=Math.floor((t-n)/vx);e<=Math.floor((t+n)/vx);e++)for(let t of this.cells.get(i*4096+e)??[])r.push(t);return r}},xx=Z.crowd,Sx=(e,t)=>e+Math.random()*(t-e),Cx=e=>e[Math.floor(Math.random()*e.length)],wx=class{paths;ground;blds;trees;car;bots=[];signals=null;traffic=null;near=[];want=0;check=0;people=new S8(xx.max);get object(){return this.people.group}constructor(e,t,n,r,i){this.paths=e,this.ground=t,this.blds=n,this.trees=r,this.car=i,this.people.floor=(e,n)=>t.at(e,n);for(let e=0;e<xx.max;e++)this.bots.push({on:!1,x:0,y:0,z:0,a:0,b:0,flags:0,side:Sx(.15,.6),pace:Sx(xx.slow,xx.fast),speed:0,yaw:0,ox:0,oz:0,size:Sx(.96,1.05),age:0,stuck:0,rest:0,wave:0,shy:0,hop:0,rise:0,wait:0})}refill(e,t,n){let r=this.bots.every(n=>!n.on||Math.hypot(n.x-e,n.z-t)>xx.range);this.near=this.paths.around(e,t,xx.range),this.want=Math.min(xx.max,Math.round(this.near.length*8/xx.metresEach)),this.bots.forEach((i,a)=>{i.on&&Math.hypot(i.x-e,i.z-t)>xx.range*1.12&&(i.on=!1),!i.on&&a<this.want?this.spawn(i,e,t,r?()=>!1:n):i.on&&a>=this.want&&!n(i.x,i.y,i.z)&&(i.on=!1)})}spawn(e,t,n,r){let{paths:i,near:a}=this;for(let o=0;o<12&&a.length;o++){let[o,s]=Cx(a);Math.random()<.5&&([o,s]=[s,o]);let c=Math.random(),l=i.x[o]+(i.x[s]-i.x[o])*c,u=i.z[o]+(i.z[s]-i.z[o])*c,d=Math.hypot(l-t,u-n);if(!(d>xx.range||d<6||d<xx.range*.75&&r(l,this.ground.at(l,u),u))){Object.assign(e,{on:!0,x:l,z:u,ox:l,oz:u,y:this.ground.at(l,u),a:o,b:s,flags:0,age:0,stuck:0,rest:0,wave:0,hop:0,rise:0,wait:0,yaw:Math.atan2(i.x[s]-l,u-i.z[s])});return}}}turn(e){let{paths:t}=this,n=e.a,r=e.b,i=t.x[r]-t.x[n],a=t.z[r]-t.z[n],o=Math.hypot(i,a)||1,s=null,c=-1;for(let e of t.next[r]){if(e.to===n)continue;let l=t.x[e.to]-t.x[r],u=t.z[e.to]-t.z[r],d=(1.3+(i*l+a*u)/(o*(Math.hypot(l,u)||1)))*Math.random();d>c&&(c=d,s=e)}s&&s.flags&1&&!(e.flags&1)&&!this.may(e,r,s.to)?e.rest=.4:(e.wait=0,e.a=r,e.b=s?.to??n,e.flags=s?.flags??e.flags),e.stuck=0}may(e,t,n){let{x:r,z:i}=this.paths,a=this.signals?.walk(r[t],i[t],r[n],i[n])??null;return a===null?!this.coming(t,n)||(e.wait+=.4)>8:a}coming(e,t){let{car:n,paths:r}=this,i=(r.x[e]+r.x[t])/2,a=(r.z[e]+r.z[t])/2,o=(e,t,n,r)=>{let o=Math.abs(r),s=i-e,c=a-t,l=(s*Math.sin(n)-c*Math.cos(n))*Math.sign(r);return o>1.5&&l>-4&&l<10+o*3&&Math.abs(s*Math.cos(n)+c*Math.sin(n))<12};return o(n.pos.x,n.pos.z,n.yaw*Math.PI/180,n.speed)||!!this.traffic?.cars.some(e=>e.on&&o(e.pos.x,e.pos.z,e.yaw,e.speed))}update(e,t,n,r,i,a){if(this.people.group.visible=!r,r)return;(this.check-=e)<0&&(this.check=.4,this.refill(t,n,a));let{paths:o}=this,s=0;for(let t of this.bots){if(!t.on)continue;t.age+=e,t.stuck+=e;let n=o.x[t.b]-o.x[t.a],r=o.z[t.b]-o.z[t.a],a=Math.hypot(n,r)||1,s=o.x[t.b]-r/a*t.side-t.x,c=o.z[t.b]+n/a*t.side-t.z,l=Math.hypot(s,c);(l<.35&&t.rest<=0||t.stuck>4+a/xx.slow*1.5)&&this.turn(t);let u=Math.atan2(s,-c);if(t.rest-=e,t.shy-=e,i){let e=i.x-t.x,n=i.z-t.z,r=Math.hypot(e,n);r<.75&&this.shift(t,-e/(r||1)*(.75-r),-n/(r||1)*(.75-r)),r<3.5&&i.still&&t.shy<0&&(t.rest=1.8,t.shy=Sx(15,40)),t.rest>0&&t.shy>0&&(u=Math.atan2(e,-n))}let d=t.rest>0&&t.shy>0;t.wave+=(+!!d-t.wave)*Math.min(1,e*8),t.rest>0&&(t.stuck=0),t.speed+=((t.rest>0?0:t.pace)-t.speed)*Math.min(1,e*5);let f=Math.min(l,t.speed*e);l>.001&&this.shift(t,s/l*f,c/l*f);let p=(u-t.yaw+Math.PI*3)%(Math.PI*2)-Math.PI;t.yaw+=p*Math.min(1,e*7),t.y+=(this.ground.stand(t.x,t.z,t.y)-t.y)*Math.min(1,e*14)}this.spread();for(let t of this.bots)t.on&&(this.dodge(t,e),this.outside(t,e));this.bots.forEach((e,t)=>{e.on?(s=t+1,this.people.set(t,e.x,e.y,e.z,e.yaw,e.size*Math.min(1,e.age*2.5),Math.hypot(e.x-e.ox,e.z-e.oz),gn.smoothstep(e.speed,.05,.7),e.wave,e.hop),e.ox=e.x,e.oz=e.z):this.people.hide(t)}),this.people.flush(s)}dodge(e,t){let{car:n}=this,r=n.yaw*Math.PI/180,i=Math.sin(r),a=Math.cos(r),o=e.x-n.pos.x,s=e.z-n.pos.z;if((e.hop>0||e.rise>0)&&(e.rise-=14*t,e.hop=Math.max(0,e.hop+e.rise*t),e.hop||(e.rise=0)),Math.abs(o)>40||Math.abs(s)>40||Math.abs(e.y-n.pos.y)>2)return;let c=(o*i-s*a)*(Math.sign(n.speed)||1),l=o*a+s*i,u=Math.abs(n.speed);if(u>1.5&&c>-2.5&&c<3+u*.9&&Math.abs(l)<1.9){let n=(l<0?-1:1)*5.5*t;!e.hop&&!e.rise&&(e.rise=3),this.shift(e,a*n,i*n)||this.shift(e,-a*n,-i*n),e.stuck=0}}outside(e,t){let n=t=>{let n=this.car.push(e.x,e.z,t,e.y);return this.traffic?this.traffic.push(n[0],n[1],t,e.y):n},[r,i]=n(.3);if(r===e.x&&i===e.z)return;if(!this.shift(e,r-e.x,i-e.z)){e.on=!1;return}let a=[{pos:this.car.pos,yaw:this.car.yaw*Math.PI/180},...this.traffic?.cars.filter(e=>e.on)??[]].reduce((t,n)=>Math.hypot(n.pos.x-e.x,n.pos.z-e.z)<Math.hypot(t.pos.x-e.x,t.pos.z-e.z)?n:t),o=Math.sin(a.yaw),s=Math.cos(a.yaw),c=(e.x-a.pos.x)*s+(e.z-a.pos.z)*o,l=e.pace*1.5*t;Math.abs(c)>1.1?this.shift(e,-o*l,s*l):this.shift(e,s*l*(c<0?-1:1),o*l*(c<0?-1:1));let[u,d]=n(.25);(u!==e.x||d!==e.z)&&(e.on=!1)}spread(){let e=this.bots;for(let t=0;t<e.length;t++)if(e[t].on)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n];if(!i.on)continue;let a=i.x-r.x,o=i.z-r.z;if(Math.abs(a)>.6||Math.abs(o)>.6)continue;let s=Math.hypot(a,o)||.01;if(s<.6){let e=(.6-s)/s*.25;this.shift(r,-a*e,-o*e),this.shift(i,a*e,o*e)}}}shift(e,t,n){let r=this.blds.push(...this.trees.push(e.x+t,e.z+n,.3),.3);return r?(e.x=r[0],e.z=r[1],!0):!1}},Tx=Math.PI/180,Ex=class{cam;ground;yaw=0;pitch=0;constructor(e,t){this.cam=e,this.ground=t}above(){return this.cam.position.y-this.ground(this.cam.position.x,this.cam.position.z)}go(e,t,n,r,i){this.cam.position.set(e,t,n),this.yaw=r,this.pitch=i}update(e,t){this.yaw-=t.look.x*.22,this.pitch=Math.min(80,Math.max(-89,this.pitch+t.look.y*.18));let n=Z.camera,r=n.speed*e*(t.sprint?n.boost:1),i=this.yaw*Tx,a=this.pitch*Tx,o=this.cam.position;o.x+=(Math.sin(i)*t.fwd+Math.cos(i)*t.right)*r,o.z+=(-Math.cos(i)*t.fwd+Math.sin(i)*t.right)*r,o.y+=t.up*r*.7;let s=-Math.log(t.zoom)*Math.max(20,this.above());o.x+=Math.sin(i)*Math.cos(a)*s,o.z-=Math.cos(i)*Math.cos(a)*s,o.y+=Math.sin(a)*s,[o.x,o.z]=s6(o.x,o.z,-200,-1500),o.y=Math.min(2600,Math.max(o.y,this.ground(o.x,o.z)+n.minAbove)),this.cam.rotation.set(a,-i,0,`YXZ`)}},e5=class{r;scale=1;gpuMs=0;frameMs=0;last=0;hold=0;wait=6e3;ext;gl;query=null;busy=!1;at=0;max=Math.min(devicePixelRatio,f2);constructor(e){this.r=e,this.gl=e.getContext(),this.ext=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`),e.setPixelRatio(this.max)}render(e,t){let{gl:n,ext:r}=this;if(this.busy&&this.query&&n.getQueryParameter(this.query,n.QUERY_RESULT_AVAILABLE)){let e=r&&n.getParameter(r.GPU_DISJOINT_EXT),t=n.getQueryParameter(this.query,n.QUERY_RESULT)/1e6;e||(this.gpuMs=this.gpuMs?this.gpuMs*.9+t*.1:t),n.deleteQuery(this.query),this.busy=!1}let i=!!r&&!this.busy;i&&(this.query=n.createQuery(),n.beginQuery(r.TIME_ELAPSED_EXT,this.query)),e(),i&&(n.endQuery(r.TIME_ELAPSED_EXT),this.busy=!0);let a=Math.min(t-this.last,100);if(this.last=t,this.frameMs=this.frameMs?this.frameMs*.95+a*.05:a,t-this.at<1200)return;this.at=t;let o=this.frameMs>18.5&&this.gpuMs>11,s=this.gpuMs<8||this.frameMs<17.6&&this.gpuMs<14.5&&t>this.hold;o&&this.scale>d2&&(this.hold=t+this.wait,this.wait=Math.min(this.wait*2,6e4));let c=o?Math.max(d2,this.scale*.88):s?Math.min(1,this.scale*1.08):this.scale;Math.abs(c-this.scale)>.01&&(this.scale=c,this.r.setPixelRatio(this.max*c))}},t5=Z.grid.nearCell,n5=Z.grid.chunk/t5,r5=Z.grid.cols*n5+1,i5=Z.grid.rows*n5+1,a5=32,o5=class{m;h=new Float32Array(r5*i5);decks=new Map;constructor(e,t,n){this.m=t;let r=new Int16Array(e);for(let e=0,n=0;e<i5;e++)for(let e=0,i=0;e<r5;e++,n++)i+=r[n],this.h[n]=i/100+t.ybase;for(let[e,...t]of n){let n={w:e,p:t};for(let r=0;r+5<t.length;r+=3){let i=Math.min(t[r],t[r+3])-e,a=Math.max(t[r],t[r+3])+e,o=Math.min(t[r+2],t[r+5])-e,s=Math.max(t[r+2],t[r+5])+e;for(let e=Math.floor(i/a5);e<=Math.floor(a/a5);e++)for(let t=Math.floor(o/a5);t<=Math.floor(s/a5);t++){let r=e*4096+t,i=this.decks.get(r);i||this.decks.set(r,i=new Set),i.add(n)}}}}at(e,t){let n=Math.min(Math.max((e-this.m.x0)/t5,0),r5-1.0001),r=Math.min(Math.max((t-this.m.z0)/t5,0),i5-1.0001),i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=a*r5+i,l=this.h,u=l[c],d=l[c+1],f=l[c+r5+1],p=l[c+r5];return o>s?u+(d-u)*o+(f-d)*s:u+(f-p)*o+(p-u)*s}stand(e,t,n){let r=this.at(e,t);for(let{w:i,p:a}of this.decks.get(Math.floor(e/a5)*4096+Math.floor(t/a5))??[])for(let o=0;o+5<a.length;o+=3){let s=a[o+3]-a[o],c=a[o+5]-a[o+2],l=Math.min(1,Math.max(0,((e-a[o])*s+(t-a[o+2])*c)/(s*s+c*c||1)));if(Math.hypot(a[o]+s*l-e,a[o+2]+c*l-t)>i/2+.1)continue;let u=a[o+1]+(a[o+4]-a[o+1])*l;u>r&&u<n+Z.walk.step&&(r=u)}return r}},s5={KeyW:[1,0],ArrowUp:[1,0],KeyS:[-1,0],ArrowDown:[-1,0],KeyD:[0,1],ArrowRight:[0,1],KeyA:[0,-1],ArrowLeft:[0,-1]},c5=52,l5=class{pad;fwd=0;right=0;up=0;sprint=!1;stroll=!1;jump=!1;hold=!1;dragging=!1;zoom=1;look={x:0,y:0};keys=new Set;stick;drags=new Map;pinch=0;jumpQueued=!1;pressed=!1;constructor(e,t,n){this.pad=t,addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||e.code===`Space`&&e.target instanceof HTMLButtonElement||(this.keys.add(e.code),e.code===`Space`&&!e.repeat&&(this.jumpQueued=!0),e.code===`KeyC`&&!e.repeat&&(this.stroll=!this.stroll),(e.code in s5||e.code===`Space`)&&e.preventDefault())}),addEventListener(`keyup`,e=>this.keys.delete(e.code));let r=()=>{this.keys.clear(),this.drags.clear(),this.pinch=0,this.pressed=!1,this.drop()};addEventListener(`blur`,r),document.addEventListener(`visibilitychange`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,n=>{try{e.setPointerCapture(n.pointerId)}catch{}n.pointerType===`touch`&&!this.stick&&n.clientX<innerWidth*.45&&n.clientY>innerHeight*.35?(this.stick={id:n.pointerId,x:n.clientX,y:n.clientY,dx:0,dy:0},t.style.left=`${n.clientX}px`,t.style.top=`${n.clientY}px`,t.classList.add(`on`)):this.drags.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pinch=0}),e.addEventListener(`pointermove`,e=>this.moved(e));let i=e=>{this.stick?.id===e.pointerId&&this.drop(),this.drags.delete(e.pointerId),this.pinch=0};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom*=Math.exp(e.deltaY*.001)},{passive:!1}),n.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.jumpQueued=this.pressed=!0});for(let e of[`pointerup`,`pointercancel`,`pointerleave`])n.addEventListener(e,()=>{this.pressed=!1})}drop(){this.stick=void 0,this.pad.classList.remove(`on`),this.pad.firstElementChild.style.transform=``}moved(e){if(this.stick?.id===e.pointerId){let t=this.stick,n=e.clientX-t.x,r=e.clientY-t.y,i=Math.min(1,c5/(Math.hypot(n,r)||1));t.dx=n*i/c5,t.dy=r*i/c5,this.pad.firstElementChild.style.transform=`translate(${n*i}px,${r*i}px)`;return}let t=this.drags.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.drags.size===1){this.look.x+=n,this.look.y+=r;return}let[i,a]=[...this.drags.values()],o=Math.hypot(i.x-a.x,i.y-a.y);this.pinch&&(this.zoom*=this.pinch/Math.max(o,1)),this.pinch=o}read(){let e=0,t=0;for(let n of this.keys){let r=s5[n];r&&(e+=r[0],t+=r[1])}e=Math.max(-1,Math.min(1,e)),t=Math.max(-1,Math.min(1,t));let n=(...e)=>e.some(e=>this.keys.has(e));return this.sprint=n(`ShiftLeft`,`ShiftRight`),this.stick&&(e=-this.stick.dy,t=this.stick.dx,this.sprint=Math.hypot(e,t)>.97),this.fwd=e,this.right=t,this.up=+!!n(`KeyE`)-!!n(`KeyQ`),this.hold=this.pressed||n(`Space`),this.jump=this.jumpQueued,this.jumpQueued=!1,this.dragging=this.drags.size>0,this}clear(){this.look.x=this.look.y=0,this.zoom=1}},u5=new Map,d5=e=>{let t=u5.get(e);return t||u5.set(e,t=new J(e)),t},$=(e,t,n,r)=>[[e,r],[t,r],[t,n],[e,n]],f5=(e,t,n,r,i=.5,a=n)=>Array.from({length:r},(o,s)=>{let c=-(s+i)/r*Math.PI*2;return[e+Math.cos(c)*n,t+Math.sin(c)*a]}),p5=e=>{let t=0;return e.forEach((n,r)=>{let i=e[(r+1)%e.length];t+=n[0]*i[1]-i[0]*n[1]}),t>0?[...e].reverse():e},m5=class{ox;oz;y0;solid=new e6;decal=new e6;signs=new hi;bumps=[];c;s;constructor(e,t,n,r){this.ox=e,this.oz=t,this.y0=r,this.c=Math.cos(n*Math.PI/180),this.s=Math.sin(n*Math.PI/180)}at(e,t,n){return[this.ox+e*this.c-t*this.s,this.y0+n,this.oz+e*this.s+t*this.c]}local(e,t){return e-=this.ox,t-=this.oz,[e*this.c+t*this.s,-e*this.s+t*this.c]}poly(e,t,n,r=this.solid,i,a){let o=e.map(e=>this.at(e[0],e[1],e[2])),s=[n[0]*this.c-n[1]*this.s,n[2],n[0]*this.s+n[1]*this.c];for(let e=1;e+1<o.length;e++){let[n,c,l]=[o[0],o[e],o[e+1]],u=[c[0]-n[0],c[1]-n[1],c[2]-n[2]],d=[l[0]-n[0],l[1]-n[1],l[2]-n[2]],f=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],p=Math.hypot(f[0],f[1],f[2]);if(p<1e-6)continue;let m=f[0]*s[0]+f[1]*s[1]+f[2]*s[2]<0?-1/p:1/p;f=f.map(e=>e*m),r.tri(n,c,l,f,d5(t),i&&[i[0],i[e],i[e+1]],a)}}cap(e,t,n,r=1){let i=e.map(e=>new W(e[0],e[1]));for(let a of uf.triangulateShape(i,[]))this.poly(a.map(n=>[e[n][0],e[n][1],t]),n,[0,0,r])}block(e,t,n,r,i=`#cfc8b8`){let a=p5(e),o=a.map((e,t)=>new h5(this,e,a[(t+1)%a.length]));for(let e of o)e.wall(t,n,r);return i&&this.cap(a,n,i),o}ledge(e,t,n,r,i){let a=p5(e);a.forEach((e,o)=>{let s=new h5(this,e,a[(o+1)%a.length]);s.box(-r,s.len+r,t,n,0,r,i)})}slope(e,t,n,r,i,a){let o=e.reduce((t,n)=>[t[0]+n[0]/e.length,t[1]+n[1]/e.length],[0,0]);e.forEach((a,s)=>{let c=(s+1)%e.length,l=e[c],u=[(a[0]+l[0])/2-o[0],(a[1]+l[1])/2-o[1],4],d=[[...a,t],[...l,t],[...n[c],r],[...n[s],r]],f=Math.hypot(n[c][0]-n[s][0],n[c][1]-n[s][1])<.01;this.poly(f?d.slice(0,3):d,i,u,this.solid)}),this.cap(p5(e),t,i,-1),a&&this.cap(p5(n),r,a)}round(e,t,n,r,i,a,o,s=12,c=!0){let l=d5(o),u=(n-r)/(a-i||1),d=Math.hypot(1,u);for(let o=0;o<s;o++){let f=[o,o+1].map(e=>e/s*Math.PI*2),p=(f[0]+f[1])/2,m=(n,r,i)=>this.at(e+Math.cos(n)*r,t+Math.sin(n)*r,i),h=[(Math.cos(p)*this.c-Math.sin(p)*this.s)/d,u/d,(Math.cos(p)*this.s+Math.sin(p)*this.c)/d],g=m(f[0],n,i),_=m(f[1],n,i),v=m(f[1],r,a),y=m(f[0],r,a);this.solid.tri(g,_,v,h,l),r>.01&&this.solid.tri(g,v,y,h,l),c&&r>.01&&this.solid.tri(m(0,0,a),y,v,[0,1,0],l)}}column(e,t,n,r,i,a,o=!0){this.block($(e-n*1.4,e+n*1.4,t-n*1.4,t+n*1.4),r,r+n*.6,a,a),this.round(e,t,n,n*.86,r+n*.6,i-n*.9,a,12,!1),this.block($(e-n*1.45,e+n*1.45,t-n*1.2,t+n*1.2),i-n*.9,i,a,null),o&&this.bump($(e-n,e+n,t-n,t+n),i)}bump(e,t){this.bumps.push({ring:e.map(e=>{let t=this.at(e[0],e[1],0);return[t[0],t[2]]}),top:this.y0+t})}meshes(e,t){let n=new hi;return n.add(new rc(this.solid.geometry(),e),new rc(this.decal.geometry(),t),this.signs),n}},h5=class e{k;p;len;d;n;constructor(e,t,n){this.k=e,this.p=t;let r=n[0]-t[0],i=n[1]-t[1];this.len=Math.hypot(r,i),this.d=[r/this.len,i/this.len],this.n=[-this.d[1],this.d[0]]}pt(e,t,n=0){return[this.p[0]+this.d[0]*e+this.n[0]*n,this.p[1]+this.d[1]*e+this.n[1]*n,t]}shift(t,n=0,r=this.len){let i=this.pt(n,0,t),a=this.pt(r,0,t);return new e(this.k,[i[0],i[1]],[a[0],a[1]])}get out(){return[this.n[0],this.n[1],0]}wall(e,t,n,r=0,i=this.len,a=0){let o=e>.5?10:0,s=[[0,o],[i-r,o],[i-r,o+t-e],[0,o+t-e]];this.k.poly([this.pt(r,e,a),this.pt(i,e,a),this.pt(i,t,a),this.pt(r,t,a)],n,this.out,this.k.solid,s,[i-r,o+t-e,0,3])}rect(e,t,n,r,i,a=.05,o=0){this.k.poly([this.pt(e,n,a),this.pt(t,n,a),this.pt(t,r,a),this.pt(e,r,a)],i,this.out,this.k.decal,void 0,[0,0,o,0])}shape(e,t,n=.05,r=0){this.k.poly(e.map(e=>this.pt(e[0],e[1],n)),t,this.out,this.k.decal,void 0,[0,0,r,0])}arch(e,t,n,r,i,a=.05,o=0){let s=n/2,c=[[e-s,t],[e+s,t]];for(let n=0;n<=10;n++)c.push([e+Math.cos(n/10*Math.PI)*s,t+r-s+Math.sin(n/10*Math.PI)*s]);this.shape(c,i,a,o)}box(e,t,n,r,i,a,o){this.wall(n,r,o,e,t,a);let s=(e,t)=>this.k.poly(e,o,t),c=(e,t,n)=>this.pt(e,t,n),l=this.d;s([c(e,r,i),c(t,r,i),c(t,r,a),c(e,r,a)],[0,0,1]),s([c(e,n,i),c(t,n,i),c(t,n,a),c(e,n,a)],[0,0,-1]),s([c(e,n,i),c(e,n,a),c(e,r,a),c(e,r,i)],[-l[0],-l[1],0]),s([c(t,n,i),c(t,n,a),c(t,r,a),c(t,r,i)],[l[0],l[1],0])}lit(e,t){let n=Math.sin(e*12.9898+t*78.233+this.p[0]*3.17+this.p[1]*5.71)*43758.5453,r=n-Math.floor(n);return r>.5?.3+(r-.5)*1.2:0}win(e,t){let n=t.frame??`#f1ede2`,r=t.glass??`#5d8ba6`,i=t.rim??.13,a=(n,r,i,a,o,s=0)=>t.arch?this.arch(e,i,n,r,a,o,s):this.rect(e-n/2,e+n/2,i,i+r,a,o,s);a(t.w+i*2,t.h+i*2,t.v-i,n,.04),a(t.w,t.h,t.v,r,.08,this.lit(e,t.v));let[o,s]=t.bars??[2,2],c=.035,l=t.arch?t.h-t.w*.2:t.h;for(let r=1;r<o;r++){let i=e-t.w/2+t.w*r/o;this.rect(i-c,i+c,t.v,t.v+l,n,.11)}for(let r=1;r<s;r++){let i=t.v+(t.arch?t.h-t.w/2:t.h)*r/(t.arch?s-1||1:s);this.rect(e-t.w/2,e+t.w/2,i-c,i+c,n,.11)}t.sill&&this.box(e-t.w/2-.25,e+t.w/2+.25,t.v-.35,t.v-.1,0,.18,t.sill)}row(e,t,n=.6,r=0,i=this.len,a){let o=i-r-n*2,s=Math.floor(o/e+.15);if(s<1)o>t.w&&this.win((r+i)/2,t);else for(let e=0;e<s;e++){let n=(r+i)/2+(e-(s-1)/2)*(o/s);a?.(n)||this.win(n,t)}}glazing(e,t,n,r,i,a,o=`#6da3ad`,s=`#3c4650`,c=.04,l=.07){this.rect(e,t,n,r,o,c,.45);for(let a=0;a<=i;a++){let o=e+(t-e)*a/i;this.rect(o-l,o+l,n,r,s,c+.05)}for(let i=0;i<=a;i++){let o=n+(r-n)*i/a;this.rect(e,t,o-l,o+l,s,c+.05)}}text(e,t,n,r,i,a,o=.14,s=`700 100px Georgia, serif`,c=!1){let l=document.createElement(`canvas`),u=l.getContext(`2d`);u.font=s;let d=c?90:u.measureText(e).width+8,f=c?e.length*92:104;l.width=Math.min(2048,d),l.height=f,u.font=s,u.fillStyle=a,u.textAlign=`center`,u.textBaseline=`middle`,c?[...e].forEach((e,t)=>u.fillText(e,d/2,46+t*92)):u.fillText(e,l.width/2,55,l.width);let p=new ru(l);p.colorSpace=pt,p.anisotropy=8;let m=new rc(new _f(r,i),_3({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),h=this.pt(t,n,o),g=this.k.at(h[0],h[1],h[2]),_=this.pt(t,n,o+1),v=this.k.at(_[0],_[1],_[2]);m.position.set(g[0],g[1],g[2]),m.rotation.y=Math.atan2(v[0]-g[0],v[2]-g[2]),this.k.signs.add(m)}spandrel(e,t,n,r,i,a){let o=(t-e)/2,s=(e+t)/2,c=e=>[s-Math.cos(e/10*Math.PI)*o,n+Math.sin(e/10*Math.PI)*o],l=[-this.n[0],-this.n[1],0];for(let e=0;e<10;e++){let t=c(e),o=c(e+1),u=e=>[this.pt(t[0],t[1],e),this.pt(o[0],o[1],e),this.pt(o[0],r,e),this.pt(t[0],r,e)];this.k.poly(u(0),a,this.out),this.k.poly(u(-i),a,l);let d=this.pt(s,n),f=this.pt((t[0]+o[0])/2,0);this.k.poly([this.pt(t[0],t[1],0),this.pt(o[0],o[1],0),this.pt(o[0],o[1],-i),this.pt(t[0],t[1],-i)],a,[d[0]-f[0],d[1]-f[1],-1])}}},g5=`#a8523f`,_5=`#d9d1bd`,v5=`#e8dec6`,y5=`#cdc5b8`,b5=`#dbe2e4`,x5=`#d6d0c2`,S5=Q?.night===1,C5=Z.grid.cols*Z.grid.chunk,w5=Z.grid.rows*Z.grid.chunk,T5=class{m;small;full;travel;img=new Image;ready=!1;lastKey=``;ctx;big;open=!1;constructor(e,t,n,r){this.m=e,this.small=t,this.full=n,this.travel=r,this.ctx=t.getContext(`2d`);let i=n.querySelector(`canvas`);this.big=i.getContext(`2d`),this.img.onload=()=>{this.ready=!0,this.lastKey=``},this.img.src=`./map/${Z.minimap.file}`,t.parentElement.addEventListener(`click`,()=>this.show()),i.addEventListener(`click`,t=>{let n=i.getBoundingClientRect();this.hide(),this.travel((t.clientX-n.left)/n.width*C5+e.x0,(t.clientY-n.top)/n.height*w5+e.z0)}),n.querySelector(`button`).addEventListener(`click`,()=>this.hide()),n.addEventListener(`close`,()=>{this.open=!1})}show(){this.open=!0,this.lastKey=``,this.full.showModal()}hide(){this.full.close(),this.open=!1}dim(e,t,n){if(S5){for(let[r,i]of[[`saturation`,`#808080cc`],[`multiply`,`#6a7694`],[`color-burn`,`#dcdcdc`]])e.globalCompositeOperation=r,e.fillStyle=i,e.fillRect(0,0,t,n);e.globalCompositeOperation=`source-over`}}arrow(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(r*Math.PI/180),e.beginPath(),e.moveTo(0,-1.25*i),e.lineTo(.85*i,i),e.lineTo(0,.55*i),e.lineTo(-.85*i,i),e.closePath(),e.fillStyle=`#ff8a4c`,e.strokeStyle=`#26324a`,e.lineWidth=i*.28,e.lineJoin=`round`,e.stroke(),e.fill(),e.restore()}box(e,t,n,r){e.beginPath(),e.roundRect(t-r,n-r,r*2,r*2,r*.5),e.fillStyle=p4,e.strokeStyle=`#26324a`,e.lineWidth=r*.45,e.fill(),e.stroke()}draw(e,t,n,r=null){if(!this.ready)return;let i=`${this.open}${e.toFixed(1)},${t.toFixed(1)},${n.toFixed(0)},${this.small.clientWidth},${r?.x.toFixed(0)},${r?.z.toFixed(0)}`;if(i===this.lastKey)return;this.lastKey=i;let a=Math.min(devicePixelRatio,2),o=Math.round(this.small.clientWidth*a),s=this.ctx,c=Z.minimap.radius,l=this.img.width/C5;this.small.width!==o&&(this.small.width=this.small.height=o),s.fillStyle=Z.surfaces.grass,s.fillRect(0,0,o,o),s.imageSmoothingEnabled=!0,s.drawImage(this.img,(e-c-this.m.x0)*l,(t-c-this.m.z0)*l,2*c*l,2*c*l,0,0,o,o),this.dim(s,o,o);for(let n of this.m.landmarks){let r=(n.x-e)/c,i=(n.z-t)/c,l=Math.hypot(r,i),u=l>.9;l>4||(u&&(r*=.9/l,i*=.9/l),s.beginPath(),s.arc((r+1)*o/2,(i+1)*o/2,(u?2.6:4.5)*a,0,7),s.fillStyle=`#ffd154`,s.strokeStyle=`#26324a`,s.lineWidth=1.5*a,s.fill(),s.stroke())}if(r&&Math.hypot(r.x-e,r.z-t)<c*.92&&this.box(s,((r.x-e)/c+1)*o/2,((r.z-t)/c+1)*o/2,4.5*a),this.arrow(s,o/2,o/2,n,7*a),!this.open)return;let u=this.big,d=Math.round(u.canvas.clientWidth*a),f=Math.round(d*w5/C5),p=d/C5;u.canvas.width=d,u.canvas.height=f,u.drawImage(this.img,0,0,d,f),this.dim(u,d,f);let m=Math.max(9.5,Math.min(13,u.canvas.clientWidth/75))*a;u.font=`700 ${m}px "Trebuchet MS", sans-serif`,u.textBaseline=`middle`;let h=[...[...this.m.landmarks.map(e=>[e.x,e.z,.5]),[e,t,1.2]].map(([e,t,n])=>[(e-this.m.x0)*p-m*n,(t-this.m.z0)*p-m*n,m*n*2,m*n*2])];for(let e of this.m.landmarks){let t=(e.x-this.m.x0)*p,n=(e.z-this.m.z0)*p,r=u.measureText(e.name).width+m;u.beginPath(),u.arc(t,n,m*.4,0,7),u.fillStyle=`#ffd154`,u.strokeStyle=`#26324a`,u.lineWidth=1.5*a,u.fill(),u.stroke();let i=[[m*.7,0],[-r-m*.7,0],[-r/2,m*1.4],[-r/2,-m*1.4],[m*.5,m*1.4],[m*.5,-m*1.4],[-r-m*.5,m*1.4],[-r-m*.5,-m*1.4]].map(([e,i])=>[t+e,n+i-m*.75,r,m*1.5]).find(e=>e[0]>0&&e[0]+e[2]<d&&e[1]>0&&e[1]+e[3]<f&&h.every(t=>e[0]>t[0]+t[2]||e[0]+e[2]<t[0]||e[1]>t[1]+t[3]||e[1]+e[3]<t[1]));i&&(h.push(i),u.fillStyle=`#fffffff0`,u.beginPath(),u.roundRect(i[0],i[1],i[2],i[3],m*.4),u.fill(),u.stroke(),u.fillStyle=`#26324a`,u.fillText(e.name,i[0]+m/2,i[1]+i[3]/2))}r&&this.box(u,(r.x-this.m.x0)*p,(r.z-this.m.z0)*p,6*a),this.arrow(u,(e-this.m.x0)*p,(t-this.m.z0)*p,n,9*a)}},E5=class{x;z;d=[0];constructor(e,t){this.x=e,this.z=t;for(let n=1;n<e.length;n++)this.d.push(this.d[n-1]+Math.hypot(e[n]-e[n-1],t[n]-t[n-1]))}get length(){return this.d[this.d.length-1]}at(e,t){let n=1;for(;n<this.d.length-1&&this.d[n]<e;)n++;let r=this.x[n]-this.x[n-1],i=this.z[n]-this.z[n-1],a=(e-this.d[n-1])/(this.d[n]-this.d[n-1]||1);t.x=this.x[n-1]+r*a,t.z=this.z[n-1]+i*a,t.yaw=Math.atan2(r,-i)}},e7=64,t7=class{file;lanes;cells=new Map;clash=new Map;constructor(e,t){this.file=e,this.lanes=e.lanes.map((e,t)=>{let n=[],r=[];for(let t=0;t<e.p.length;t+=2)n.push(e.p[t]/20),r.push(e.p[t+1]/20);return{id:t,track:new E5(n,r),limit:e.v,rank:e.k,junction:e.j,signal:e.g,stop:!!e.s,bridge:!!e.b,next:[]}});let n=0;e.lanes.forEach((e,t)=>{this.lanes[t].next=e.n.map(([e,r])=>({to:e,kind:r,track:this.curve(this.lanes[t].track,this.lanes[e].track,r),id:n++}))});for(let e of this.lanes)if(!e.bridge)for(let n=6;n<e.track.length-8;n+=10){e.track.at(n,n7);let r=Math.floor((n7.x-t.x0)/e7)*256+Math.floor((n7.z-t.z0)/e7),i=this.cells.get(r);i?i.push([e.id,n]):this.cells.set(r,[[e.id,n]])}this.x0=t.x0,this.z0=t.z0}x0;z0;curve(e,t,n){e.at(e.length,n7);let r=n7.x,i=n7.z,a=n7.yaw;t.at(0,n7);let o=n7.x,s=n7.z,c=n7.yaw,l=Math.hypot(o-r,s-i)*(n===0?.35:n===3?1.6:.42),u=n===0?6:12,d=[],f=[],p=[r,r+Math.sin(a)*l,o-Math.sin(c)*l,o],m=[i,i-Math.cos(a)*l,s+Math.cos(c)*l,s];for(let e=0;e<=u;e++){let t=e/u,n=1-t,r=[n*n*n,3*n*n*t,3*n*t*t,t*t*t];d.push(r.reduce((e,t,n)=>e+t*p[n],0)),f.push(r.reduce((e,t,n)=>e+t*m[n],0))}return new E5(d,f)}conflict(e,t){let n=Math.min(e.id,t.id)*65536+Math.max(e.id,t.id),r=this.clash.get(n);if(r===void 0){r=!1;let i={x:0,z:0,yaw:0};for(let n=0;n<=e.track.length&&!r;n+=1){e.track.at(n,n7);for(let e=0;e<=t.track.length;e+=1)if(t.track.at(e,i),Math.hypot(i.x-n7.x,i.z-n7.z)<2.3){r=!0;break}}this.clash.set(n,r)}return r}around(e,t,n){let r=[],i=(e,t)=>Math.floor((e-t)/e7);for(let a=i(e-n,this.x0);a<=i(e+n,this.x0);a++)for(let e=i(t-n,this.z0);e<=i(t+n,this.z0);e++)for(let t of this.cells.get(a*256+e)??[])r.push(t);return r}},n7={x:0,z:0,yaw:0},r7=Z.signals,i7=r7.green+r7.amber+r7.clear,a7=i7*2,o7=16,s7=(e,t)=>Math.floor(e/o7)*4096+Math.floor(t/o7),c7=class{group=new hi;time=0;heads;posts=new Map;walks=new Map;constructor(e,t){let n=_3({color:`#6b7280`},{rough:.42,metal:.7}),r=e.poles.length,i=e.poles.reduce((e,t)=>e+t[4].length,0),a=new q,o=new _n,s=mi.DEFAULT_UP,c=this.pair(w2([new lu(.09,.12,6.1,8).translate(0,3.05,0),new lu(.2,.24,.3,8).translate(0,.15,0)]),n,r),l=this.pair(new lu(.06,.08,1,7).rotateZ(Math.PI/2).translate(-.5,0,0),n,r),u=this.head(),d=new bc(new Float32Array(i).fill(2),1);u.setAttribute(`iState`,d),this.heads={mesh:this.pair(u,this.lamps(),i),state:d,groups:[]},e.poles.forEach(([e,n,r,i,u],d)=>{let f=e/20,p=n/20,m=t.at(f,p),h=r*Math.PI/180;o.setFromAxisAngle(s,-h),this.post(f,p),c.setMatrixAt(d,a.compose(new G(f,m,p),o,new G(1,1,1))),l.setMatrixAt(d,a.compose(new G(f,m+5.95,p),o,new G(Math.max(...u)+.4,1,1)));for(let e of u)this.heads.mesh.setMatrixAt(this.heads.groups.push(i)-1,a.compose(new G(f-Math.cos(h)*e,m+5.35,p-Math.sin(h)*e),o,new G(1,1,1)))});let f=this.pair(new lu(.42,.42,.05,8,1).rotateY(Math.PI/8).rotateX(Math.PI/2),[_3({color:`#c9302c`},{rough:.5}),this.face(),_3({color:`#9aa1ab`},{rough:.45,metal:.7})],e.stops.length),p=this.pair(new lu(.035,.035,2.5,6).translate(0,1.25,-.06),n,e.stops.length);e.stops.forEach(([e,n,r],i)=>{let c=e/20,l=n/20,u=t.at(c,l);o.setFromAxisAngle(s,-r*Math.PI/180),this.post(c,l),p.setMatrixAt(i,a.compose(new G(c,u,l),o,new G(1,1,1))),f.setMatrixAt(i,a.compose(new G(c,u+2.3,l),o,new G(1,1,1)))});for(let[t,n,r]of e.walks){let e=s7(t/20,n/20),i=this.walks.get(e),a=[t/20,n/20,r];i?i.push(a):this.walks.set(e,[a])}this.update(0)}pair(e,t,n){let r=new tl(e,t,n),i=new tl(e,x3(.022),n);return i.instanceMatrix=r.instanceMatrix,r.frustumCulled=i.frustumCulled=!1,i.visible=!Q||f4,this.group.add(r,i),r}face(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#c9302c`,t.fillRect(0,0,128,128),t.translate(64,64),t.rotate(-Math.PI*.375),t.translate(-64,-64),t.strokeStyle=`#fff`,t.lineWidth=5,t.beginPath();for(let e=0;e<8;e++){let n=(e+.5)*Math.PI/4;t.lineTo(64+Math.cos(n)*57,64+Math.sin(n)*57)}t.closePath(),t.stroke(),t.fillStyle=`#fff`,t.font=`800 40px "Trebuchet MS", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`STOP`,64,67);let n=new ru(e);return n.colorSpace=pt,_3({map:n},{rough:.5})}head(){let e=(e,t)=>(e.setAttribute(`aLamp`,new Y(new Float32Array(e.attributes.position.count).fill(t),1)),e),t=[e(new su(.42,1.16,.26),-1)];for(let[n,r]of[[2,.36],[1,0],[0,-.36]])t.push(e(new lu(.135,.135,.05,12).rotateX(Math.PI/2).translate(0,r,.145),n),e(new su(.3,.03,.16).translate(0,r+.155,.2),-1));return w2(t)}lamps(){let e=_3({},{rough:.5});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aLamp, iState; varying vec4 vLamp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec3 hue = aLamp < .5 ? vec3(.12, 1., .42) : aLamp < 1.5 ? vec3(1., .66, .05) : vec3(1., .13, .1);
vLamp = aLamp < -.5 ? vec4(.055, .065, .1, 0.) : abs(aLamp - iState) < .5 ? vec4(hue, 1.) : vec4(hue * .13, 0.);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vLamp;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vLamp.rgb;`).replace(`#include <opaque_fragment>`,`outgoingLight = mix(outgoingLight, vLamp.rgb${Q?.night===1?` * 6.`:``}, vLamp.a);
#include <opaque_fragment>`)},e}post(e,t){let n=s7(e,t),r=this.posts.get(n);r?r.push([e,t]):this.posts.set(n,[[e,t]])}clock(e){let t=e>>1;return(this.time+t*7.3+(e&1)*i7)%a7}state(e){let t=this.clock(e);return t<r7.green?0:t<r7.green+r7.amber?1:2}untilGreen(e){let t=this.clock(e);return t<r7.green+r7.amber?0:a7-t}walk(e,t,n,r){let i=Math.hypot(n-e,r-t)||1,a=(n-e)/i,o=(r-t)/i,s=3.5,c=-1;for(let n=-1;n<2;n++)for(let r=-1;r<2;r++)for(let[i,l,u]of this.walks.get(s7(e+n*o7,t+r*o7))??[]){let n=(i-e)*a+(l-t)*o,r=Math.abs((i-e)*o-(l-t)*a);n>-1&&n<18&&r<s&&(s=r,c=u)}return c<0?null:this.untilGreen(c)>9}push(e,t,n){for(let[r,i]of this.posts.get(s7(e,t))??[]){let a=e-r,o=t-i,s=Math.hypot(a,o),c=n+.12;if(s<c&&s>1e-5)return[r+a/s*c,i+o/s*c]}return[e,t]}update(e){this.time+=e;let{state:t,groups:n}=this.heads,r=!1;n.forEach((e,n)=>{let i=this.state(e);t.getX(n)!==i&&(t.setX(n,i),r=!0)}),r&&(t.needsUpdate=!0)}},l7=0,u7=1,d7=2,f7=3,p7=4,m7=5,h7=99;function g7(e){let t=[],n=(e,n,r=0,i=0,a=0,o=h7)=>{let s=e.index?e.toNonIndexed():e;s.translate(r,i,a).deleteAttribute(`uv`),s.clearGroups();let c=s.attributes.position.count,l=new Float32Array(c*2);for(let e=0;e<c;e++)l[e*2]=n,l[e*2+1]=o;s.setAttribute(`aPart`,new io(l,2)),t.push(s)};if(n(lx([[[-1.98,.36],[-1.98,.78],[-.95,.96],[1.9,.98],[1.98,.36]],[[-1.98,.36],[-1.98,.88],[-1.5,1.05],[1.95,1.05],[1.98,.36]],[[-1.98,.4],[-1.98,.95],[-1,1.06],[1.98,1.06],[1.98,.4]]][e],1.76,.07,1),l7),n(lx([[[-.9,.96],[-.25,1.42],[1,1.42],[1.7,.96]],[[-1.45,1.03],[-.85,1.75],[1.85,1.75],[1.92,1.03]],[[-.9,1.04],[-.4,1.62],[.45,1.62],[.6,1.04]]][e],1.5,.06,1),u7),n(lx([[[-.27,1.43],[-.2,1.5],[.95,1.5],[1.05,1.43]],[[-.87,1.76],[-.8,1.85],[1.82,1.85],[1.88,1.76]],[[-.42,1.63],[-.36,1.7],[.4,1.7],[.47,1.63]]][e],1.54,.05,1),l7),e===1)for(let e of[-1,1])n(new su(.04,.66,1.3),l7,e*.755,1.4,1.15);e===2&&n(new su(1.45,.02,1.2),d7,0,1.135,1.3);for(let t of[-1,1]){n(new su(.34,.18,.08),p7,t*.62,e?.82:.7,-2.02),n(new su(.26,.17,.06),m7,t*.68,.8,2.03);for(let e of[-cx,cx])n(new lu(sx,sx,.24,12).rotateZ(Math.PI/2),d7,t*.86,sx,e,e),n(new lu(.19,.19,.27,5).rotateZ(Math.PI/2),f7,t*.86,sx,e,e)}for(let e of[-2.04,2.03])n(new su(1.5,.13,.1),f7,0,.47,e);return w2(t)}var _7=class{group=new hi;sets=[];m=new q;q=new _n;e=new Sr(0,0,0,`YXZ`);p=new G;s=new G;constructor(e){let t=this.material(_3({},{rough:.32,metal:.15}),0),n=this.material(new fs({color:Z.buildings.ink,side:1}),.024),r=new fs({color:`#26324a`,transparent:!0,opacity:.28,depthWrite:!1}),i=new cu(1,20).scale(1.15,2.3,1).rotateX(-Math.PI/2).translate(0,.05,0);for(let a=0;a<3;a++){let o=g7(a),s=new bc(new Float32Array(e*3),3),c=new bc(new Float32Array(e*2),2);o.setAttribute(`iTint`,s),o.setAttribute(`iRoll`,c);let l=[new tl(o,t,e),new tl(o,n,e),new tl(i,r,e)];for(let e of l)e.instanceMatrix=l[0].instanceMatrix,e.count=0,e.frustumCulled=!1,this.group.add(e);this.sets.push({body:l[0],all:l,tint:s,roll:c,n:0})}}material(e,t){let n=e=>`if (aPart.y < 50.) { float c = cos(iRoll.x), s = sin(iRoll.x); ${e} }`;return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aPart, iRoll; attribute vec3 iTint; varying vec3 vTint;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${n(`objectNormal.yz = mat2(c, s, -s, c) * objectNormal.yz;`)}`).replace(`#include <begin_vertex>`,`vec3 transformed = position${t?` + normalize(normal) * ${t.toFixed(4)}`:``};
${n(`vec2 hub = vec2(${sx}, aPart.y); transformed.yz = hub + mat2(c, s, -s, c) * (transformed.yz - hub);`)}
vTint = aPart.x < .5 ? iTint : aPart.x < 1.5 ? vec3(.11, .27, .37) : aPart.x < 2.5 ? vec3(.025, .032, .062) : aPart.x < 3.5 ? vec3(.85, .83, .78) : aPart.x < 4.5 ? vec3(1.15, 1.12, .95) : mix(vec3(.38, .03, .03), vec3(1.7, .12, .08), iRoll.y);`),t||(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTint;`).replace(`#include <color_fragment>`,`diffuseColor.rgb *= vTint;`))},e.customProgramCacheKey=()=>`traffic${t}`,e}begin(){for(let e of this.sets)e.n=0}add(e,t,n,r,i,a,o,s,c,l){let u=this.sets[e],d=u.n++;u.body.setMatrixAt(d,this.m.compose(this.p.set(n,r,i),this.q.setFromEuler(this.e.set(o,-a,0)),this.s.setScalar(s))),u.tint.setXYZ(d,t.r,t.g,t.b),u.roll.setXY(d,-c%(Math.PI*2),+!!l)}end(){for(let e of this.sets){for(let t of e.all)t.count=e.n;e.body.instanceMatrix.needsUpdate=e.tint.needsUpdate=e.roll.needsUpdate=!0}}},v7=Z.traffic,y7=2.1,b7=e=>e[Math.floor(Math.random()*e.length)],x7=class{roads;ground;signals;car;blds;cars=[];vehicles=Q?new ox(v7.max):new _7(v7.max);near=[];want=0;check=0;people={bots:[],you:null};things=[];claims=new Map;spot={x:0,z:0,yaw:0};get object(){return this.vehicles.group}constructor(e,t,n,r,i){this.roads=e,this.ground=t,this.signals=n,this.car=r,this.blds=i;for(let t=0;t<v7.max;t++)this.cars.push({on:!1,lane:e.lanes[0],turn:null,next:null,s:0,speed:0,pos:new G,yaw:0,tilt:0,kind:t%5<3?0:t%3||1,colour:new J(b7(v7.colors)),age:0,roll:0,braking:!1,go:!1,paused:0,hold:0,side:0,swing:0})}refill(e,t,n){let r=this.cars.every(n=>!n.on||Math.hypot(n.pos.x-e,n.pos.z-t)>v7.range);this.near=this.roads.around(e,t,v7.range),this.want=Math.min(v7.max,Math.round(this.near.length*10/v7.metresEach)),this.cars.forEach((i,a)=>{i.on&&Math.hypot(i.pos.x-e,i.pos.z-t)>v7.range*1.15&&this.remove(i),!i.on&&a<this.want?this.spawn(i,e,t,r?()=>!1:n):i.on&&a>=this.want&&!n(i.pos.x,i.pos.y,i.pos.z)&&this.remove(i)})}remove(e){e.on=!1,this.release(e,null)}release(e,t){for(let[n,r]of this.claims)r.some(n=>n.who===e&&n.turn!==t)&&this.claims.set(n,r.filter(n=>n.who!==e||n.turn===t))}spawn(e,t,n,r){for(let i=0;i<10&&this.near.length;i++){let[i,a]=b7(this.near),o=this.roads.lanes[i];if(Math.random()>.2+o.rank/4)continue;o.track.at(a,this.spot);let s=this.spot,c=Math.hypot(s.x-t,s.z-n),l=this.ground.at(s.x,s.z);if(!(c>v7.range||c<14||!this.room(s.x,s.z,11)||c<v7.range*.9&&r(s.x,l,s.z))){Object.assign(e,{on:!0,lane:o,turn:null,next:null,s:a,speed:o.limit*.6,yaw:s.yaw,tilt:0,age:0,paused:0,hold:0,side:0,swing:0}),e.pos.set(s.x,l,s.z),this.plan(e);return}}}room(e,t,n){return Math.hypot(this.car.pos.x-e,this.car.pos.z-t)>n&&!this.cars.some(r=>r.on&&Math.hypot(r.pos.x-e,r.pos.z-t)<n)}plan(e){let t=e.lane.next;e.next=null,e.go=!1,e.paused=0;let n=-1;for(let r of t){let t=Math.random()*(r.kind===0?2.4:1);t>n&&(n=t,e.next=r)}}ahead(e,t,n){let r=e.s+t;if(!e.turn){if(r<=e.lane.track.length||!e.next)return e.lane.track.at(r,n);r-=e.lane.track.length}let i=e.turn??e.next;if(r<=i.track.length)return i.track.at(r,n);this.roads.lanes[i.to].track.at(r-i.track.length,n)}pace(e){let t=e.lane.limit*.85,n=e=>e.kind===0?t:e.kind===1?4.5:e.kind===2?6:2.5;return e.turn?Math.min(t,n(e.turn)):e.next?Math.min(t,Math.sqrt(n(e.next)**2+5*Math.max(0,e.lane.track.length-e.s))):t}enter(e,t,n){let{roads:r,signals:i}=this,a=e.lane,o=e.next,s=a.signal<0?0:i.state(a.signal);if(s===2||s===1&&t>e.speed*e.speed/8&&!(o.kind===2&&e.hold>5))return e.hold=0,!1;if(a.stop&&(e.speed<.4&&t<2&&(e.paused+=n),e.paused<1))return!1;let c=r.lanes[o.to],l=e.hold>14;for(let t of this.cars)if(t.on&&t!==e&&!t.turn&&t.lane===c&&t.s<7.800000000000001&&t.speed<3)return!1;let u=this.claims.get(a.junction)??[];if(u.some(e=>e.from!==a&&r.conflict(e.turn,o)))return!1;let d=e=>(e.lane.signal>=0?9:e.lane.stop?0:e.lane.rank)-(e.next?.kind===2?.5:0);if(!l){for(let t of this.cars)if(!(!t.on||t===e||t.turn||t.go||!t.next||t.lane===a||t.lane.junction!==a.junction||d(t)<=d(e)||t.speed<.5)&&!(t.lane.signal>=0&&i.state(t.lane.signal)!==0)&&(t.lane.track.length-t.s-y7)/t.speed<4&&r.conflict(t.next,o))return!1}return u.push({who:e,from:a,turn:o}),this.claims.set(a.junction,u),!0}look(){this.things.length=0;let e=this.things,t=(t,n,r)=>{for(let i of[-1.2,0,1.2])e.push({x:t.x+Math.sin(n)*i,z:t.z-Math.cos(n)*i,y:t.y,r:.95,who:r})};for(let e of this.cars)e.on&&t(e.pos,e.yaw,e);t(this.car.pos,this.car.yaw*Math.PI/180,this.car);for(let t of this.people.bots)t.on&&e.push({x:t.x,z:t.z,y:t.y,r:.6,who:t});let{you:n}=this.people;n&&e.push({x:n.x,z:n.z,y:n.y,r:.6,who:n})}gap(e,t,n=e.swing,r=y7){let i=this.things.filter(n=>n.who!==e&&Math.abs(n.x-e.pos.x)<t+5&&Math.abs(n.z-e.pos.z)<t+5&&Math.abs(n.y-e.pos.y)<3),a=this.spot;if(i.length)for(let o=r;o<t+y7;o+=.8){this.ahead(e,o,a);let t=o>5?n:e.side+(n-e.side)*Math.max(0,o-y7)/3;a.x+=Math.cos(a.yaw)*t,a.z+=Math.sin(a.yaw)*t;for(let e of i)if(Math.hypot(e.x-a.x,e.z-a.z)<e.r+.9)return o-y7}return 1/0}pass(e){let{car:t}=this,n=t.pos.x-e.pos.x,r=t.pos.z-e.pos.z,i=n*Math.sin(e.yaw)-r*Math.cos(e.yaw),a=Math.abs(t.speed)<.3;if(e.swing)(i<-5||Math.hypot(n,r)>18||!a)&&(e.swing=0);else if(a&&e.speed<.3&&e.hold>1.5&&i>0&&i<9&&Math.abs(t.pos.y-e.pos.y)<2){for(let t of[-3.1,3.1])if(!(this.gap(e,22,t,-6)<1/0||!this.clear(e,t))){e.swing=t;return}}}clear(e,t){let n=this.spot;for(let r=3;r<16;r+=1.5)if(this.ahead(e,r,n),this.blds.inside(n.x+Math.cos(n.yaw)*t*1.35,n.z+Math.sin(n.yaw)*t*1.35)>=0)return!1;return!0}push(e,t,n,r){for(let i of this.cars)i.on&&Math.abs(i.pos.x-e)<5&&Math.abs(i.pos.z-t)<5&&([e,t]=c6(i.pos,i.yaw,e,t,n,r));return[e,t]}drive(e,t){this.pass(e),e.side+=Math.max(-1,Math.min(1,e.swing-e.side))*Math.min(1,e.speed*.45*t);let n=e.swing?Math.min(4,this.pace(e)):this.pace(e),r=e.speed;if(e.age+=t,!e.turn&&e.go&&e.lane.signal>=0&&this.signals.state(e.lane.signal)!==0){let t=e.lane.track.length-e.s-y7-.3;t>-1&&t>e.speed*e.speed/10-.3&&(e.go=!1,this.release(e,null))}if(!e.turn&&e.next&&!e.go){let r=e.lane.track.length-e.s-y7-.3;r<e.speed*e.speed/5+5+e.speed*.4&&(e.go=this.enter(e,r,t)),e.go||(n=Math.min(n,Math.sqrt(5*Math.max(0,r))))}let i=!e.turn&&e.next&&!e.go?e.lane.track.length-e.s-y7+.3:1/0,a=this.gap(e,Math.min(i,6+e.speed*.6+e.speed*e.speed/7));if(a<1/0&&(n=Math.min(n,Math.sqrt(6*Math.max(0,a-1.6))),e.speed=Math.min(e.speed,Math.sqrt(18*Math.max(0,a-.4)))),e.speed<.2?e.hold+=t:e.hold=0,e.speed=n>e.speed?Math.min(n,e.speed+2.6*t):Math.max(n,e.speed-7*t),e.braking=e.speed<r-1.2*t||e.speed<.1,e.s+=e.speed*t,e.roll+=e.speed*t/.36,!e.turn&&e.s>=e.lane.track.length){if(!e.next)return this.remove(e);e.s-=e.lane.track.length,e.turn=e.next}e.turn&&e.s>=e.turn.track.length&&(e.s-=e.turn.track.length,e.lane=this.roads.lanes[e.turn.to],this.release(e,e.turn),e.turn=null,this.plan(e)),!e.turn&&e.s>2.6&&!e.go&&this.release(e,null),this.seat(e,t)}seat(e,t){let n=this.spot;this.ahead(e,0,n),e.pos.x=n.x+Math.cos(n.yaw)*e.side,e.pos.z=n.z+Math.sin(n.yaw)*e.side;let r=Math.max(-.4,Math.min(.4,(e.swing-e.side)*.35));e.yaw+=((n.yaw+r-e.yaw+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,t*9);let i=Math.sin(e.yaw),a=Math.cos(e.yaw),o=t=>this.ground.stand(e.pos.x+i*t,e.pos.z-a*t,e.pos.y),s=o(1.3),c=o(-1.3);e.pos.y+=(Math.max((s+c)/2,o(0))-e.pos.y)*Math.min(1,t*14),e.tilt+=(Math.atan2(s-c,2.6)-e.tilt)*Math.min(1,t*10)}update(e,t,n,r,i){if(this.object.visible=!r,!r){(this.check-=e)<0&&(this.check=.5,this.refill(t,n,i)),this.look(),this.vehicles.begin();for(let t of this.cars)t.on&&this.drive(t,e),t.on&&this.vehicles.add(t.kind,t.colour,t.pos.x,t.pos.y,t.pos.z,t.yaw,t.tilt,Math.min(1,t.age*2.5),t.roll,t.braking);this.vehicles.end()}}},S7=class{r;solid;to=new lr(4,4,{type:_,minFilter:s,magFilter:s});at=new q;level=0;cam=new eh;look=new G;clip=new is;v4=new sr;q=new sr;eye=new G(1e9,0,0);old=new J;box=new po;constructor(e,t,n){this.r=e,this.solid=t,this.cam.layers.set(5);for(let e of n)e.traverse(e=>e.layers.enable(5))}choose(){for(let e of this.solid)e.traverse(e=>{if(!e.isMesh)return;e.geometry.boundingSphere||e.geometry.computeBoundingSphere();let t=this.box.copy(e.geometry.boundingSphere).applyMatrix4(e.matrixWorld);t.center.distanceTo(this.eye)-t.radius<85?e.layers.enable(5):e.layers.disable(5)})}render(e,t,n,r){let i=this.cam,a=this.look,o=this.level;if(a.setFromMatrixPosition(t.matrixWorld),a.y<o+.05)return;this.eye.distanceTo(a)>12&&(this.eye.copy(a),this.choose()),(this.to.width!==n||this.to.height!==r)&&this.to.setSize(n,r);let s=t.matrixWorld.elements;i.position.set(a.x,2*o-a.y,a.z),i.up.set(s[4],-s[5],s[6]),i.lookAt(a.x-s[8],2*o-(a.y-s[9]),a.z-s[10]),i.updateMatrixWorld(),i.projectionMatrix.copy(t.projectionMatrix),this.at.copy(i.projectionMatrix).multiply(i.matrixWorldInverse),this.clip.set(i.up.set(0,1,0),-o).applyMatrix4(i.matrixWorldInverse);let c=i.projectionMatrix.elements,l=this.clip.normal,u=this.v4.set(l.x,l.y,l.z,this.clip.constant);this.q.set((Math.sign(u.x)+c[8])/c[0],(Math.sign(u.y)+c[9])/c[5],-1,(1+c[10])/c[14]),u.multiplyScalar(2/u.dot(this.q)),c[2]=u.x,c[6]=u.y,c[10]=u.z+1,c[14]=u.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert();let d=e.background,f=this.r.getClearAlpha();this.r.getClearColor(this.old),e.background=null,this.r.setClearColor(0,-1),this.r.setRenderTarget(this.to),this.r.render(e,i),e.background=d,this.r.setClearColor(this.old,f)}},C7=g2.rain,w7=[26,13,26],T7=class{object;at={value:new G};constructor(e){let t=new lh,n=new Float32Array(C7*3).map(()=>Math.random());t.instanceCount=C7,t.setAttribute(`position`,new Y([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`aSeed`,new bc(n,3));let r=new rc(t,new ep({transparent:!0,depthWrite:!1,blending:2,premultipliedAlpha:!0,side:2,toneMapped:!1,uniforms:{...c3,uAt:this.at,uDepth:{value:e}},vertexShader:`attribute vec3 aSeed; uniform vec3 uAt; uniform float uTime; ${l3}${f3}
varying vec3 vC; varying vec2 q;
void main() {
  const vec3 box = vec3(${w7.map(e=>e.toFixed(1)).join(`, `)}); vec3 v = vec3(1.1, -10.5 - 2.5 * aSeed.x, .5);
  vec3 w = mod(aSeed.zxy * box + v * uTime - uAt, box) - box * .5; float far = length(w); vec3 p = w + uAt;
  vec3 dir = normalize(v), side = normalize(cross(dir, w)); float len = .32 + .3 * aSeed.y, wide = .0032 + far * .00055;
  float lamp = lampAt(p, vec2(0.));
  float dry = step(land(p.xz).y, p.y); vC = (vec3(.09, .11, .15) + lamp * vec3(.8, .58, .36) * .75) * smoothstep(.6, 2., far) * (1. - smoothstep(9., 13., far)) * dry; q = position.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(p + side * position.x * wide + dir * (position.y - .5) * len, 1.);
}`,fragmentShader:`uniform sampler2D uDepth; varying vec3 vC; varying vec2 q; void main() { if (gl_FragCoord.z > textureLod(uDepth, gl_FragCoord.xy / vec2(textureSize(uDepth, 0)), 0.).r) discard; gl_FragColor = vec4(vC * (1. - q.x * q.x) * smoothstep(0., .4, q.y) * smoothstep(1., .7, q.y), 0.); }`}));r.frustumCulled=!1,r.renderOrder=5,this.object=new hi,this.object.add(r),g2.splash&&this.object.add(this.splashes(e))}splashes(e){let t=new lh;t.instanceCount=g2.splash,t.setAttribute(`position`,new Y([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`aSeed`,new bc(new Float32Array(g2.splash*3).map(()=>Math.random()),3));let n=new rc(t,new ep({transparent:!0,depthWrite:!1,blending:2,premultipliedAlpha:!0,side:2,toneMapped:!1,uniforms:{...c3,uAt:this.at,uDepth:{value:e}},vertexShader:`attribute vec3 aSeed; uniform vec3 uAt; uniform float uTime; ${l3}${f3}
varying vec3 vC; varying vec2 q; varying float vLife, vOdd;
float hs(vec2 p) { vec3 k = fract(vec3(p.xyx) * .1031); k += dot(k, k.yzx + 33.33); return fract((k.x + k.y) * k.z); }
void main() {
  float clock = uTime * (2.6 + aSeed.z) + aSeed.x * 17., turn = floor(clock); vLife = fract(clock); q = position.xy; vOdd = hs(vec2(turn, aSeed.x * 97.)) * 40.;
  vec2 spot = vec2(hs(vec2(turn, aSeed.y * 531.)), hs(vec2(turn + 7., aSeed.z * 713.))) * 16.; vec2 w = mod(spot - uAt.xz, 16.) - 8.; vec3 p = vec3(w.x + uAt.x, 0., w.y + uAt.z); vec2 on = land(p.xz); p.y = on.y + .01; // stays still in the city while you walk
  float far = length(p - uAt), size = (.04 + .045 * aSeed.x) * (.5 + vLife), lamp = lampAt(p, vec2(0.)); vec3 side = normalize(vec3(uAt.z - p.z, 0., p.x - uAt.x));
  vC = (vec3(.34, .4, .52) + lamp * vec3(3.4, 2.5, 1.7)) * (1. - vLife) * smoothstep(1., 2., far) * (1. - smoothstep(7., 9., far)) * step(abs(p.y - uAt.y), 4.);
  gl_Position = projectionMatrix * viewMatrix * vec4(p + side * position.x * size + vec3(0., position.y * size * 1.5, 0.), 1.);
}`,fragmentShader:`uniform sampler2D uDepth; varying vec3 vC; varying vec2 q; varying float vLife, vOdd;
void main() { if (gl_FragCoord.z > textureLod(uDepth, gl_FragCoord.xy / vec2(textureSize(uDepth, 0)), 0.).r + 2e-5) discard;
  float a = 0.; for (int i = 0; i < 5; i++) { float r = fract(sin(vOdd + float(i) * 7.3) * 91.7), k = (float(i) - 2.) * .36 + (r - .5) * .5, t = vLife * 1.1; vec2 at = vec2(k * (.25 + t), .05 + (.35 + .75 * r) * t * (2.4 - 2.3 * t)); vec2 o = (q - at) * vec2(1., 1.5); a += smoothstep(.06 + .1 * r, .0, length(o * vec2(1.4, .8))) * (.4 + .6 * r); } // five beads thrown up and falling back
  a += smoothstep(.1, 0., abs(length(q * vec2(1., 5.)) - .25 - vLife * .7)) * .5; gl_FragColor = vec4(vC * a, 0.); }`}));return n.frustumCulled=!1,n.renderOrder=5,n}update(e,t){this.at.value.copy(e),this.object.visible=!t}},E7={rough:.9,detail:`gWet = 0.; float near = 1. - smoothstep(20., 90., length(vViewPosition)); if (near > 0. && ${Q?.night===1?`length(vViewPosition) < 0.`:`true`}) { float leaf = grain(spot.xz * 3.1 + spot.y * 2.3) * .6 + grain(spot.zy * 7. + spot.x * 4.) * .4; normal = bump(normal, -vViewPosition, leaf * .12 * near); diffuseColor.rgb *= 1. + (leaf - .5) * .45 * near; } diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(.3, .6, .1))), diffuseColor.rgb, .86) * .84;${Q?.night===1?` totalEmissiveRadiance += diffuseColor.rgb * vec3(.05, .06, .075) * (.6 + .4 * facing.y);`:``}`},e9=32,t9=Q?Math.min(p2,Z.trees.near):Z.trees.near,n9=1600,r9=Q?.night===1?m2:34,i9=(e,t)=>Math.floor(e/e9)*4096+Math.floor(t/e9),a9=Q?.night===1;function o9(e,t=!1){let n=e?5:9,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=[],a=[],o=[],s=[],c=new G,l=new _n,u=new G,d=new G,f=new G(0,0,1),p=0,m=(e,n)=>{let m=t&&p++%5>1;if(t&&(e*=1.5),l.setFromUnitVectors(f,c.copy(u).add(new G(r()-.5,r()-.5,r()-.5).multiplyScalar(1.3)).normalize()).multiply(new _n().setFromAxisAngle(f,r()*6.28)),!m)for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])c.set(t*e,r*e,0).applyQuaternion(l).add(d),i.push(c.x,c.y,c.z),a.push(u.x,u.y,u.z),o.push(n,n,n),s.push(t,r)};if(e)for(let e=0;e<(a9?380:620);e++){let e=Math.sqrt(r()),t=.98-e*.76,n=r()*6.283,i=.8+.2*Math.sin(e*34),a=(.02+e*.2)*i*(.72+r()*.32);u.set(Math.cos(n),.45,Math.sin(n)).normalize(),d.set(Math.cos(n)*a,t,Math.sin(n)*a),m((.036+e*.018)*(a9?1.3:1),.55+.5*r()*(1-e*.3))}else{let e=[[0,.68,0,.235,.25],[.14,.53,.05,.165,.14],[-.135,.56,-.08,.165,.15],[-.03,.52,.15,.15,.13],[.07,.6,-.14,.15,.14],[.05,.82,.03,.14,.12],[-.1,.74,.1,.13,.12]];for(let t=0;t<(a9?460:900);t++){let t=e[Math.min(6,Math.floor(r()**1.35*7))],n=r()*2-1,i=r()*6.283,a=Math.sqrt(1-n*n),o=.72+.34*r();u.set(a*Math.cos(i),n,a*Math.sin(i)),d.set(t[0]+u.x*t[3]*o,t[1]+n*t[4]*o,t[2]+u.z*t[3]*o),u.lerp(c.set(d.x,(d.y-.62)*.8,d.z).normalize(),.45).normalize(),m((.03+r()*.017)*(a9?1.42:1),(.45+.6*Math.min(1,Math.max(0,(d.y-.36)/.5)))*(.75+.35*r())*(o<.85?.7:1))}}let h=new Co;h.setAttribute(`position`,new Y(i,3)),h.setAttribute(`normal`,new Y(a,3)),h.setAttribute(`color`,new Y(o,3)),h.setAttribute(`aLeaf`,new Y(s,2));let g=[],_=(e,t,n,r)=>{let i=new lu(r,n,e.distanceTo(t),9,1,!0);i.applyQuaternion(new _n().setFromUnitVectors(new G(0,1,0),t.clone().sub(e).normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),g.push(i)},v=(e,t,n)=>new G(e,t,n);if(e)_(v(0,-.02,0),v(0,.9,0),.02,.004);else{_(v(0,-.02,0),v(.004,.1,0),.034,.024),_(v(.004,.1,0),v(0,.4,.005),.024,.017);for(let[e,t,n]of[[.12,.6,.04],[-.12,.62,-.07],[-.03,.6,.13],[.06,.66,-.11],[.01,.78,.01]])_(v(0,.36,0),v(e,t,n),.013,.004)}return w2([h,...g.map(e=>{let t=e.toNonIndexed(),n=t.attributes.position.count;return t.deleteAttribute(`uv`),t.setAttribute(`color`,new Y(Array.from({length:n*3},(e,t)=>(Q?.night===1?[2.3,.85,1.5]:[.72,.21,.38])[t%3]),3)),t.setAttribute(`aLeaf`,new Y(new Float32Array(n*2).fill(Q?.night===1?9:0),2)),t})])}function s9(e,t){let n=[],r=(e,t)=>{let r=e.index?e.toNonIndexed():e;r.deleteAttribute(`uv`);let i=r.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++){let n=.82+.3*Math.min(1,Math.max(0,r.attributes.position.getY(e)));a.set([t[0]*n,t[1]*n,t[2]*n],e*3)}r.setAttribute(`color`,new io(a,3)),n.push(r)},i=[1,1,1],a=[1.5,.3,.75],o=(e,n,a,o,s=1)=>{let c=new hf(e,+!!t);if(c.scale(1,s,1),c.translate(n,a,o),t||Q?.night===1){let e=c.attributes.position,t=c.attributes.normal,r=new G;for(let i=0;i<e.count;i++)r.set(e.getX(i)-n,(e.getY(i)-a)/s,e.getZ(i)-o).normalize(),t.setXYZ(i,r.x,r.y,r.z)}r(c,i)};if(r(new lu(.018,.03,.42,t?6:3,1,!0).translate(0,.19,0),a),e){let e=t?9:5;if(t)for(let[t,n,a]of[[.42,.2,.36],[.62,.155,.34],[.82,.1,.36]])r(new uu(n,a,e).translate(0,t,0),i);else r(new uu(.19,.76,e).translate(0,.62,0),i)}else t?(o(.25,0,.68,0,1.2),o(.17,.15,.5,.05),o(.165,-.13,.53,-.09),o(.14,-.02,.5,.17)):o(.29,0,.64,0,1.2);return w2(n)}var c9=class{group=new hi;count;x;z;y;h;kind;cells=new Map;woods=[];from=new G(1e9,0,0);close=[];ball=new po;was=new q;shown=new t4;near=[];across=[];last=new W(1e9,0);clear={value:0};focus={value:new G(0,0,0)};tint;constructor(e,t,n,r){let i=e.byteLength/6,a=new Uint16Array(e,0,i),o=new Uint16Array(e,i*2,i),s=new Uint8Array(e,i*4,i);this.kind=new Uint8Array(e,i*5,i),this.count=i,this.x=new Float32Array(i),this.y=new Float32Array(i),this.z=new Float32Array(i),this.h=new Float32Array(i),this.tint=[Z.trees.leaves,Z.trees.pines].map(e=>e.map(e=>new J(e)));let c=new Map,l=Z.grid.chunk;for(let e=0;e<i;e++){let i=this.x[e]=a[e]/16+t.x0,u=this.z[e]=o[e]/16+t.z0;if(this.h[e]=s[e]/5,this.y[e]=n.at(i,u)-.1,!r(i,u))continue;let d=i9(i,u),f=this.cells.get(d);f?f.push(e):this.cells.set(d,[e]);let p=(Math.floor((i-t.x0)/l)*64+Math.floor((u-t.z0)/l))*2+this.kind[e],m=c.get(p);m?m.push(e):c.set(p,[e])}let u=[s9(!1,!1),s9(!0,!1)],d=this.material(!1);for(let[e,t]of c){let n=new tl(u[e&1],d,t.length);t.forEach((e,t)=>this.place(n,t,e)),n.computeBoundingSphere(),n.layers.enable(1),this.group.add(n),this.woods.push(n)}let f=!!Q?.leafy,p=this.material(!0),m=this.lod(new fs({color:`#2c5a45`,side:1}),!0,.005);for(let e of[!1,!0]){let t=f?o9(e):s9(e,!0),n=new tl(t,p,n9),r=new tl(t,m,n9);if(r.instanceMatrix=n.instanceMatrix,n.count=r.count=0,n.frustumCulled=r.frustumCulled=!1,(Q&&!Q.ink||f)&&(r.visible=!1),f&&(p.side=2),this.near.push(n,r),this.group.add(n,r),f){let t=new tl(o9(e,!0),p,n9);t.count=0,t.frustumCulled=!1,this.across.push(t),this.group.add(t)}}}material(e){return this.lod(_3({vertexColors:!0,flatShading:!e&&Q?.night!==1},E7),e,0)}lod(e,t,n){return e.onBeforeCompile=e=>{e.uniforms.uFocus=this.focus,e.uniforms.uClear=this.clear,t&&Q?.leafy&&!n&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aLeaf; varying vec2 vLeaf;`).replace(`#include <begin_vertex>`,`vLeaf = aLeaf;
#include <begin_vertex>`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vLeaf;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
${Q.night===1?`{ vec2 k = vLeaf * 2.1, w = fwidth(vLeaf); float r = length(vLeaf), hit = 0.; if (r < 8.) { // a spray of small leaves on each card, thinning to a ragged edge
  if (r > 1.) discard; if (max(w.x, w.y) < .3) { for (int i = 0; i < 2; i++) { vec2 at = k + float(i) * vec2(.5, .47), c = floor(at), f = fract(at) - .5; float h = fract(sin(dot(c, vec2(12.9898, 78.233)) + float(i) * 3.1) * 43758.5453), a = h * 6.283; f = mat2(cos(a), sin(a), -sin(a), cos(a)) * f; hit = max(hit, step(length(f * vec2(3.3 + abs(f.y) * 2.5, 2.)), 1.) * step(r, .72 + h * .3)); } if (hit < .5) discard; } } }
if (false)`:``} { float r = length(vLeaf); if (r > .02) { float a = atan(vLeaf.y, vLeaf.x), leaf = abs(cos(a * 2.5)); if (r > .28 + .74 * sqrt(leaf) || r > 1.02) discard; } }`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);`),Q.night===1&&(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
if (vLeaf.x > 8.) diffuseColor.rgb = vec3(.17, .115, .075); else diffuseColor.rgb *= .92 + .16 * fract(sin(dot(floor(vLeaf * 2.1), vec2(3.1, 7.7))) * 437.5);`))),!t&&Q?.night===1&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCrown;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCrown = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCrown;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
if (vCrown.y > .3) { float rim = abs(dot(normalize(vNormal), normalize(vViewPosition))); vec3 c = floor(vCrown * 26.); float h = fract(sin(dot(c, vec3(12.99, 78.23, 37.72))) * 43758.5453); if (rim < .62 * h) discard; }`)),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uClear;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
float gone = smoothstep(uClear + 2.5, uClear, 1. / gl_FragCoord.w), dots = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); if (dots < gone) discard;`)),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec3 uFocus;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${n?`transformed += normal * ${n.toFixed(4)};`:``}
float inRing = step(distance(instanceMatrix[3].xz, uFocus.xy), uFocus.z); transformed *= ${t?`inRing`:`1. - inRing`};`)},e.customProgramCacheKey=()=>`tree${t}${n}`,e}place(e,t,n){let r=this.h[n],i=n*2.399%6.283,a=Math.min(r,7+r*.45)*(.9+n*37%10*.025),o=Math.cos(i)*a,s=Math.sin(i)*a;e.instanceMatrix.array.set([o,0,-s,0,0,r,0,0,s,0,o,0,this.x[n],this.y[n],this.z[n],1],t*16);let c=this.tint[this.kind[n]];e.setColorAt(t,c[n*7%c.length])}update(e,t,n,r,i){let a=n>15||Q?.night!==1;if(Math.hypot(e-this.from.x,t-this.from.z)>30||this.from.y>0!==a){this.from.set(e,a?1:-1,t);for(let n of this.woods){let r=n.boundingSphere;a||Math.hypot(r.center.x-e,r.center.z-t)-r.radius<h2?n.layers.enable(0):n.layers.disable(0)}}let o=n>120?0:t9,s=o===this.focus.value.z&&Math.hypot(e-this.last.x,t-this.last.y)<8;if(s&&this.was.equals(r))return;this.was.copy(r),s||this.gather(e,t,o);let c=[],l=[this.near[0],this.near[2],...this.across],u=l.map(()=>0);for(let n of this.close){let r=this.h[n];this.ball.center.set(this.x[n],this.y[n]+r*.5,this.z[n]),this.ball.radius=r*.75+4,i.intersectsSphere(this.ball)&&c.push(n*4+this.kind[n]+(this.across.length&&Math.hypot(this.x[n]-e,this.z[n]-t)>r9?2:0))}if(!this.shown.check(c)){for(let e of c){let t=e&3;u[t]<n9&&this.place(l[t],u[t]++,e>>2)}l.forEach((e,t)=>{e.count=u[t],e.visible=u[t]>0,t<2&&(this.near[t*2+1].count=u[t]),u[t]&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,u[t]*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,u[t]*3),e.instanceColor.needsUpdate=!0))})}}gather(e,t,n){this.last.set(e,t),this.focus.value.set(e,t,n),this.close.length=0;let r=n+1;if(n)for(let i=Math.floor((e-r)/e9);i<=Math.floor((e+r)/e9);i++)for(let a=Math.floor((t-r)/e9);a<=Math.floor((t+r)/e9);a++)for(let r of this.cells.get(i*4096+a)??[])Math.hypot(this.x[r]-e,this.z[r]-t)<=n&&this.close.push(r)}push(e,t,n){for(let r=-1;r<2;r++)for(let i=-1;i<2;i++)for(let a of this.cells.get(i9(e+r,t+i))??[]){let r=e-this.x[a],i=t-this.z[a],o=Math.hypot(r,i),s=n*.6+.1+this.h[a]*.012;o<s&&o>1e-5&&(e+=r/o*(s-o),t+=i/o*(s-o))}return[e,t]}},l9=16,u9=6,d9=73,f9=`uniform sampler2D uShadeMap; uniform mat4 uShadeAt; uniform float uShadeSoft;
float shadeSpin(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))) * 6.2832; }
/** 1 in the light, 0 in shadow. */
float shadeAt(vec3 p, float slack) {
  vec3 q = (uShadeAt * vec4(p, 1.)).xyz * .5 + .5; if (q.x < .01 || q.x > .99 || q.y < .01 || q.y > .99) return 1.;
  float a = shadeSpin(gl_FragCoord.xy), hit = 0., deep = 0., sum = 0.; q.z -= slack;
  for (int i = 0; i < 5; i++) { float t = a + float(i) * 2.4, r = sqrt((float(i) + .5) / 5.) * .03; float d = texture2D(uShadeMap, q.xy + vec2(cos(t), sin(t)) * r).r; if (d < q.z) { hit += 1.; deep += q.z - d; } }
  if (hit < .5) return 1.; float wide = clamp(deep / hit * uShadeSoft, .0022, .03);
  for (int i = 0; i < 9; i++) { float t = a + float(i) * 2.4, r = sqrt((float(i) + .5) / 9.) * wide; sum += step(q.z, texture2D(uShadeMap, q.xy + vec2(cos(t), sin(t)) * r).r); }
  return sum / 9.;
}`,p9=class{floor;ground;parts=[];to=new G(...Q?.sun??[-.55,.75,.45]).normalize();dark=Q?.night===1?.6:.5;map=new lr(768,768,{depthTexture:new iu(768,768,h),generateMipmaps:!1,minFilter:i,magFilter:i});cam=new ah(-1.45,1.45,1.45,-1.45,.1,9);flat=new fs({side:2,colorWrite:!1});now=this.to.clone();last=new G(1e9,0,0);heights=Array.from({length:d9},()=>new sr);uniforms={uShadeMap:{value:this.map.depthTexture},uShadeAt:{value:new q},uShadeSoft:{value:Q?.night===1?.1:.05},uShadeDark:{value:this.dark},uShadeMid:{value:new G},uShadeTo:{value:this.now},uShadeFill:{value:Q?.night===1?new G(1.15,1.02,.95):s3?new G(1.75,1.68,1.64):new G(.4,.4,.4)}};glsl={pars:`${f9}
uniform vec3 uShadeTo, uShadeFill;`,code:`float own_ = min(shadeAt(spot + facing * .012, .0016), smoothstep(-.05, .3, dot(facing, uShadeTo))); ${s3&&Q?.night!==1?`own_ = mix(1., own_, sunlit);`:``} reflectedLight.directDiffuse *= own_; reflectedLight.directSpecular *= own_; irradiance = irradiance * mix(.62, 1., own_) + uShadeFill * (.3 + .7 * max(dot(normal, geometryViewDir), 0.)); irradiance /= 1. + .09 * max(irradiance.r, irradiance.g);`};flesh={pars:this.glsl.pars,code:this.glsl.code.replace(`irradiance * mix(.62, 1., own_)`,`irradiance * mix(vec3(.62), vec3(1.), pow(vec3(own_), vec3(.5, .9, 1.1)))`)};constructor(e){this.floor=e;let t=new _f(u9,u9,l9,l9).rotateX(-Math.PI/2);t.setAttribute(`nth`,new io(Float32Array.from({length:289},(e,t)=>t),1));let n=new ep({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,uniforms:{...c3,...this.uniforms,uHigh:{value:this.heights}},vertexShader:`attribute float nth; uniform vec4 uHigh[${d9}]; varying vec3 vAt; void main() { int i = int(nth + .5); vec4 w = modelMatrix * vec4(position, 1.); w.y += uHigh[i / 4][i % 4]; vAt = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${f9}
uniform float uShadeDark; uniform vec3 uShadeMid, uShadeTo; varying vec3 vAt;
${s3?l3:``}
void main() { vec2 o = vAt.xz - uShadeMid.xz, lean = uShadeTo.xz / uShadeTo.y; float up = clamp(-dot(o, lean) / max(dot(lean, lean), 1e-4), 0., 2.); // most of the patch can't be reached by the shadow: skip it cheaply
  float k = length(o + lean * up) > 1. ? 0. : (1. - shadeAt(vAt, .002)) * smoothstep(${(u9/2).toFixed(1)}, ${(u9/2-1).toFixed(1)}, length(o)); ${s3&&Q?.night!==1?`k *= smoothstep(-1.1, -.25, vAt.y - land(vAt.xz).x);`:``}
  float near = exp(-dot(o, o) * 9.) * clamp(1. - (uShadeMid.y - vAt.y) * 2., 0., 1.); k = max(k * uShadeDark, near * .3); if (k < .004) discard; gl_FragColor = vec4(.012, .014, .024, k); }`});this.ground=new rc(t,m4(n)),this.ground.frustumCulled=!1,this.ground.visible=!1}plain(e){e.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${this.glsl.pars}`).replace(`#include <lights_fragment_maps>`,`{ vec3 spot = cameraPosition + (vec4(-vViewPosition, 0.) * viewMatrix).xyz, facing = (vec4(normal, 0.) * viewMatrix).xyz; ${this.glsl.code} }
#include <lights_fragment_maps>`)}}render(e,t,n){if(!this.parts.length)return;this.now.lerp(this.to,Math.min(1,n*5)).normalize(),this.uniforms.uShadeDark.value+=(this.dark-this.uniforms.uShadeDark.value)*Math.min(1,n*5);let{cam:r,ground:i}=this;r.position.copy(t).addScaledVector(this.now,4.5),r.position.y+=.9,r.lookAt(t.x,t.y+.9,t.z),r.updateMatrixWorld(),this.uniforms.uShadeMid.value.copy(t),this.uniforms.uShadeAt.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let a=i.geometry.attributes.position,o=this.heights;if(i.position.set(t.x,0,t.z),i.updateMatrixWorld(),i.visible=!0,this.last.distanceToSquared(t)>1e-6){this.last.copy(t);for(let e=0;e<a.count;e++)o[e>>2].setComponent(e&3,this.floor(t.x+a.getX(e),t.z+a.getZ(e),t.y)+.035)}let s=e.getRenderTarget(),c=e.autoClear,l=this.parts.map(e=>e.material);e.setRenderTarget(this.map),e.autoClear=!1,e.clear(!0,!0,!1);for(let e of this.parts)e.material=this.flat;e.render(this.parts[0].parent,r),this.parts.forEach((e,t)=>{e.material=l[t]}),e.setRenderTarget(s),e.autoClear=c}},m9=[`walk`,`jog`,`sprint`],h9=[`idle`,...m9,`air`],g9={skin:{rough:1,detail:`gMatte = .6; ${m3(`skin`)}`},cloth:{rough:1,detail:`gMatte = .8; ${m3(`cloth`)}`},waffle:{rough:.95,detail:`gMatte = .8;`},shoe:{rough:.85,detail:`gMatte = .85;`},hair:{rough:.62,detail:`gMatte = .55;`,cut:.45},brow:{rough:.9,detail:`gMatte = .8;`,cut:.3},lash:{rough:.9,detail:`gMatte = .8;`,cut:.3},eye:{rough:.12,detail:``}},_9=()=>new G,v9=_9(),y9=_9(),b9=_9(),x9=_9(),S9=_9(),C9=_9(),w9=_9(),T9=new _n,E9=new _n,eS=new _n;function tS(e,t){e.parent.getWorldQuaternion(T9),e.getWorldQuaternion(E9),e.quaternion.copy(T9.invert().multiply(eS.copy(t).multiply(E9))),e.updateWorldMatrix(!1,!0)}var nS=class{floor;group=new hi;shade;body=null;mixer;acts={};clips;sole=0;legs=[];hips;phase=0;rest=0;pace=0;air=0;sink=0;turn=new _n;lids=[];blink=2;get ready(){return!!this.body}get feet(){return this.legs}constructor(e,t){this.floor=t,this.shade=new p9(t),new d6().loadAsync(e).then(e=>this.dress(e.scene,e.animations)).catch(e=>console.warn(`character did not load`,e))}dress(e,t){let n=e.getObjectByName(`person`),r=t=>e.getObjectByName(t);this.clips=JSON.parse(n.userData.clips),this.sole=n.userData.sole??0,e.rotation.y=Math.PI,e.position.y=-this.sole;let i=[];e.traverse(e=>{if(!e.isSkinnedMesh)return;let t=e.material,n=g9[t.name]??g9.cloth;i.push(e),e.frustumCulled=!1,e.morphTargetInfluences?.length&&this.lids.push(e);for(let e of[t.map,t.normalMap])e&&(e.anisotropy=8);let r=s3?_3({},{rough:n.rough,own:!0,mine:!0,detail:n.detail,flesh:t.name===`skin`,lit:t.name===`skin`&&g2.skin?this.shade.flesh:this.shade.glsl,uniforms:this.shade.uniforms}):new np({roughness:n.rough});r.map=t.map,r.normalMap=t.normalMap,r.normalScale.copy(t.normalScale),r.roughnessMap=t.roughnessMap,r.name=t.name,n.cut&&(r.alphaTest=n.cut,r.side=2),t.name===`cloth`&&(r.side=2),s3||this.shade.plain(r),e.material=r}),this.legs=[`l`,`r`].map(e=>({thigh:r(`thigh_${e}`),calf:r(`calf_${e}`),foot:r(`foot_${e}`),ball:r(`ball_${e}`),down:!1,free:!1,hold:_9(),off:_9(),step:0,from:_9(),at:_9()})),this.hips=r(`pelvis`),this.mixer=new rg(e);for(let e of h9){let n=this.mixer.clipAction(t.find(t=>t.name===e));n.play(),n.setEffectiveWeight(+(e===`idle`)),this.acts[e]=n}this.shade.parts=i,this.group.add(e),this.body=e}reset(){this.phase=0,this.pace=0;for(let e of this.legs)e.down=!1,e.off.set(0,0,0),e.step=0}planted(e,t,n){let r=this.clips[e],i=Math.floor(n*r.frames)%r.frames,a=r.planted[t];return a.includes(i)&&a.includes((i+1)%r.frames)}update(e,t,n){if(!this.body||e<=0)return;let{acts:r,clips:i}=this,a=Math.min(t/e,14);this.pace+=(a-this.pace)*Math.min(1,e*14);let o=gn.smoothstep(this.pace,.12,.7),s=gn.smoothstep(this.pace,2,3.4),c=gn.smoothstep(this.pace,5.6,8.5);this.air+=(+!n-this.air)*Math.min(1,e*(n?16:10));let l=1-this.air,u={idle:(1-o)*l,walk:o*(1-s)*l,jog:o*s*(1-c)*l,sprint:o*c*l,air:this.air},d=e=>i[e].speed*i[e].frames/30,f=d(`walk`)*(1-s)+(d(`jog`)*(1-c)+d(`sprint`)*c)*s;n&&(this.phase=(this.phase+t/f)%1),this.rest+=e;for(let e of h9){let t=r[e],n=t.getClip().duration;t.setEffectiveWeight(u[e]),t.time=e===`idle`||e===`air`?this.rest%n:this.phase*n}this.mixer.update(0),this.blink-=e,this.blink<-.17&&(this.blink=Math.random()<.15?.12:2+Math.random()*4);for(let e of this.lids)e.morphTargetInfluences[0]=this.blink<0?Math.min(1,1.7*Math.sin(this.blink/-.17*Math.PI)):0;this.group.updateWorldMatrix(!0,!0),this.stand(e,u,n)}stand(e,t,n){let r=this.group.getWorldPosition(w9).clone(),i=m9.reduce((e,n)=>t[n]>t[e]?n:e),a=t.idle>.55,o=0,s=[];this.legs.forEach((t,c)=>{let l=c?`r`:`l`,u=t.ball.getWorldPosition(v9),d=n&&this.air<.3&&(a||this.planted(i,l,this.phase));(!d||a)&&(t.free=!1);let f=d&&!t.free;if(f&&!t.down&&t.hold.copy(u).add(t.off).setY(0),f){if(a){let n=this.legs[1-c];if(x9.set(t.hold.x-u.x,0,t.hold.z-u.z),!t.step&&!n.step&&this.pace<.7&&x9.length()>.05&&(t.step=1e-4,t.from.copy(x9)),t.step){t.step=Math.min(1,t.step+e/.3);let n=t.step*t.step*(3-2*t.step);t.off.copy(t.from).multiplyScalar(1-n),t.off.y=Math.sin(t.step*Math.PI)*.06,t.step>=1&&(t.step=0,t.off.set(0,0,0),t.hold.set(u.x,0,u.z))}else t.off.copy(x9)}else t.step=0,t.off.set(t.hold.x-u.x,0,t.hold.z-u.z),t.off.length()>.42&&(t.free=!0,t.down=!1)}else t.step=0,t.off.multiplyScalar(Math.exp(-e*14));t.down=f&&!t.free;let p=n?gn.clamp(this.floor(u.x+t.off.x,u.z+t.off.z,r.y+.3)-r.y,-.35,.35):0;s.push(p),o=Math.min(o,p)}),this.sink+=(o-this.sink)*Math.min(1,e*12),Math.abs(this.sink)>1e-4&&(this.hips.parent.worldToLocal(this.hips.getWorldPosition(v9).setY(v9.y+this.sink)),this.hips.position.copy(v9),this.hips.updateWorldMatrix(!1,!0)),this.legs.forEach((e,t)=>{let n=e.foot.getWorldPosition(b9).clone().add(e.off);n.y+=s[t]-this.sink,e.foot.getWorldQuaternion(this.turn),this.reach(e,n),e.foot.parent.getWorldQuaternion(T9),e.foot.quaternion.copy(T9.invert().multiply(this.turn)),e.foot.updateWorldMatrix(!1,!0),e.ball.getWorldPosition(e.at)})}reach(e,t){if(e.thigh.getWorldPosition(v9),e.calf.getWorldPosition(y9),e.foot.getWorldPosition(b9),t.distanceToSquared(b9)<1e-8)return;let n=v9.distanceTo(y9),r=y9.distanceTo(b9);x9.copy(t).sub(v9);let i=Math.min(x9.length(),(n+r)*.9992);x9.normalize();let a=b9.clone().sub(v9).normalize(),o=new G(0,0,-1).applyQuaternion(this.group.getWorldQuaternion(T9));S9.copy(y9).sub(v9),S9.addScaledVector(a,-S9.dot(a)),(S9.lengthSq()<4e-4||S9.dot(o)<0)&&S9.copy(o),S9.normalize().applyQuaternion(T9.setFromUnitVectors(a,x9)),S9.addScaledVector(x9,-S9.dot(x9)).normalize();let s=gn.clamp((n*n+i*i-r*r)/(2*n*i),-1,1);S9.multiplyScalar(n*Math.sqrt(1-s*s)).addScaledVector(x9,n*s),C9.copy(x9).multiplyScalar(i).sub(S9);let c=b9.sub(y9).normalize().clone();tS(e.thigh,new _n().setFromUnitVectors(y9.sub(v9).normalize(),S9.normalize())),e.calf.getWorldPosition(y9),e.foot.getWorldPosition(b9),c.copy(b9).sub(y9).normalize(),tS(e.calf,new _n().setFromUnitVectors(c,C9.normalize()))}},rS=Z.walk,iS=Math.PI/180,aS=class{cam;ground;blds;trees;pos=new G;yaw=0;pitch=-14;zoom=rS.zoom;solid=null;vy=0;grounded=!0;face=0;speed=0;dist=rS.zoom;camY=0;showY=0;you;was=new G;get still(){return this.speed<.3}get object(){return this.you.group}constructor(e,t,n,r){this.cam=e,this.ground=t,this.blds=n,this.trees=r,this.you=new nS(`./people/you.glb`,(e,n,r)=>t.stand(e,n,r))}go(e,t,n,r=-1e9){[e,t]=this.blds.free(...s6(e,t,60),rS.radius),this.pos.set(e,this.ground.stand(e,t,r),t),this.camY=this.showY=this.pos.y,this.yaw=this.face=n,this.pitch=-14,this.vy=this.speed=0,this.dist=this.zoom,this.was.copy(this.pos),this.you.reset()}visit(e,t){this.go(e,t,this.yaw);let n=new G(this.pos.x,this.pos.y+1.75,this.pos.z),r=-1,i=this.yaw;for(let e=0;e<16;e++){let t=this.yaw+e*22.5,a=Math.sin(t*iS),o=-Math.cos(t*iS),s=e=>Math.abs(e)*this.blds.sight(n,new G(n.x+a*e,n.y,n.z+o*e)),c=s(-10)*3+s(30);c>r+.5&&(r=c,i=t)}this.yaw=this.face=(i%360+360)%360}move(e,t){let n=Math.ceil(Math.hypot(e,t)/.25);for(let r=0;r<n;r++){let r=this.blds.push(...this.trees.push(...this.around(this.pos.x+e/n,this.pos.z+t/n),rS.radius),rS.radius);if(!r)return;[this.pos.x,this.pos.z]=s6(r[0],r[1],30),this.grounded&&(this.pos.y=this.ground.stand(this.pos.x,this.pos.z,this.pos.y))}}around(e,t){return this.solid?this.solid(e,t,rS.radius,this.pos.y):[e,t]}update(e,t){this.yaw-=t.look.x*.22,this.pitch=Math.min(35,Math.max(-75,this.pitch+t.look.y*.18)),this.zoom=Math.min(30,Math.max(2.5,this.zoom*t.zoom));let n=t.fwd,r=t.right,i=Math.min(1,Math.hypot(n,r)),a=i>.05?i*(t.sprint?rS.sprint:t.stroll?rS.stroll:rS.run):0;if(this.speed+=(a-this.speed)*Math.min(1,e*12),i>.05){let a=this.yaw+Math.atan2(r,n)/iS;this.face+=(((a-this.face)%360+540)%360-180)*Math.min(1,e*12),this.move(Math.sin(a*iS)*this.speed*e,-Math.cos(a*iS)*this.speed*e),t.dragging||(this.yaw+=Math.sin(Math.atan2(r,n))*38*e*i)}this.grounded&&t.jump&&(this.vy=rS.jump,this.grounded=!1);let o=this.ground.stand(this.pos.x,this.pos.z,this.pos.y);this.grounded?this.pos.y=o:(this.vy-=rS.gravity*e,this.pos.y+=this.vy*e,this.pos.y<=o&&(this.pos.y=o,this.vy<=0&&(this.vy=0,this.grounded=!0))),this.showY=this.grounded?this.showY+(this.pos.y-this.showY)*Math.min(1,e*18):this.pos.y;let s=this.you.group;s.position.set(this.pos.x,this.showY,this.pos.z),s.rotation.y=-this.face*iS,this.you.update(e,Math.hypot(this.pos.x-this.was.x,this.pos.z-this.was.z),this.grounded),this.was.copy(this.pos),this.follow(e)}follow(e){this.camY+=(this.pos.y-this.camY)*Math.min(1,e*10);let t=this.yaw*iS,n=this.pitch*iS,r=new G(this.pos.x,this.camY+1.75,this.pos.z),i=new G(-Math.sin(t)*Math.cos(n),-Math.sin(n),Math.cos(t)*Math.cos(n)),a=Math.max(.6,this.blds.sight(r,r.clone().addScaledVector(i,this.zoom+.5))*(this.zoom+.5)-.5);this.dist=a<this.dist?a:this.dist+(a-this.dist)*Math.min(1,e*5);let o=this.cam.position.copy(r).addScaledVector(i,this.dist);o.y=Math.max(o.y,this.ground.at(o.x,o.z)+.45),this.cam.rotation.set(n,-t,0,`YXZ`),this.you.group.visible=this.dist>1.1}},oS=`vec4 big = cloudy(g * .017, 0.), mid = cloudy(g * .083 + .31, log2(1. + dist * .03));`,sS=e=>`normal = normalize((viewMatrix * vec4(normalize(facing + vec3(slope.x, 0., slope.y) * ${e}), 0.)).xyz);`,cS=`
  float grey = dot(diffuseColor.rgb, vec3(.3, .6, .1)); vec3 base = vec3(grey) * vec3(.76, .735, .71); vec4 t = mapAt(g / 1.3, 0., mapX / 1.3, mapY / 1.3), few = cloudy(g * .37, log2(1. + dist * .13));${g2.maps>1?` vec4 b = mapAt(vec2(g.y, -g.x) / 1.77 + .4, 0., vec2(mapX.y, -mapX.x) / 1.77, vec2(mapY.y, -mapY.x) / 1.77); b.xy = vec2(1. - b.y, b.x); t = mix(t, b, smoothstep(.42, .58, mid.b));`:``}
  vec2 slope = t.xy * 2. - 1.; gPool = pool(mid.r, few.g) * smoothstep(.95, .99, facing.y);
  vec2 lot = floor(g / vec2(7., 9.) + (big.rg - .5) * .06), in_ = abs(fract(g / vec2(7., 9.)) - .5); float patch_ = step(.7, fract(sin(dot(lot, vec2(12.98, 78.23))) * 43758.5)) * step(max(in_.x, in_.y), .33) * near;
  float seam = smoothstep(.0075 + fwidth(g.x) * .12, .001, abs(mid.g + (few.b - .5) * .16 - .5)) * near * step(.42, big.b);
  base *= 1.25 * (.55 + .9 * t.a) * (.74 + .52 * mid.r) * (.86 + .3 * big.g) * mix(1., .72, patch_); base = mix(base, vec3(.012), seam * .8); diffuseColor.rgb = base;
  gWet = clamp(.55 + (mid.r - .5) * 1.5 + (big.r - .5) * 1.4 + patch_ * .15, .3, 1.); roughnessFactor = mix(t.b, .4, seam); slope *= (1. - gPool) * (1. - seam * .7); ${sS(`1.5`)}`,lS=`
  vec4 t = mapAt(g / 1.3, 0., mapX / 1.3, mapY / 1.3); vec2 slope = t.xy * 2. - 1.; float worn = smoothstep(.14, .36, mid.b * .75 + mid.r * .35 - t.a * .28 + (1. - near) * .1); gPool = pool(mid.r, cloudy(g * .37, log2(1. + dist * .13)).g) * smoothstep(.95, .99, facing.y);
  diffuseColor.rgb = mix(vec3(.05), diffuseColor.rgb * .72 * (.8 + .3 * t.a), worn) * (.74 + .5 * mid.g); gWet = .75; roughnessFactor = mix(t.b, .55, worn); slope *= 1. - gPool; ${sS(`.7`)}`,uS=`
  vec2 k = g / 1.5, f = abs(fract(k) - .5), id = floor(k); float px = max(abs(mapX.x) + abs(mapY.x), abs(mapX.y) + abs(mapY.y)), pick = fract(sin(dot(id, vec2(12.98, 78.23))) * 43758.5); vec2 turn = slab && pick > .5 ? g.yx : g; vec2 tx = slab && pick > .5 ? mapX.yx : mapX, ty = slab && pick > .5 ? mapY.yx : mapY;
  vec4 t = mapAt(turn / 2. + pick, 1., tx / 2., ty / 2.); vec2 slope = t.xy * 2. - 1.; if (slab && pick > .5) slope = slope.yx; float edge = max(f.x, f.y), joint = slab ? smoothstep(.4945 - px * .4, .4965, edge) * (1. - smoothstep(.02, .1, px)) * .8 : 0.;
  slope += (slab ? smoothstep(.484, .4925, edge) * step(edge, .4965) * near : 0.) * (f.x > f.y ? vec2(sign(fract(k.x) - .5), 0.) : vec2(0., sign(fract(k.y) - .5))) * .5; gPool = pool(mid.b, big.r) * smoothstep(.95, .99, facing.y) * .9;
  float gum = smoothstep(.028, .02, length(fract(g / .9) - vec2(fract(pick * 7.3 + floor(g.x / .9) * .37), fract(pick * 3.7 + floor(g.y / .9) * .61))) * .9) * step(.72, fract(sin(dot(floor(g / .9), vec2(3.98, 7.23))) * 4375.5)) * near;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.34))), .3) * (.62 + .6 * t.a) * (slab ? .88 + .22 * pick : 1.) * (.72 + .56 * mid.r) * (.88 + .24 * big.g) * mix(1., .45, joint) * mix(1., .6, gum);
  gWet = clamp(.72 + (mid.r - .5) * 1.7 + (big.b - .5) + joint * .3, .15, 1.); roughnessFactor = t.b; slope *= 1. - gPool; ${sS(`1.`)}`,dS=12,fS=class{m;base;group=new hi;version=0;chunks;busy=0;palette;material;size=Z.grid.chunk;constructor(e,t){this.m=e,this.base=t,this.material=_3({vertexColors:!0},function(e){let t=t=>e.indexOf(t),n=(...e)=>e.map(e=>`kind == ${t(e)}`).join(` || `);return{rough:.95,uniforms:{uWaves:c3.uWaves,uPool:c3.uPool},pars:`uniform sampler2D uWaves; uniform vec4 uPool;`,detail:`
int kind = int(vColor.a * 255. + .5); float near = 1. - smoothstep(18., 80., length(vViewPosition)), far = 1. - smoothstep(150., 700., length(vViewPosition)); vec2 g = spot.xz; ${u3?`float dist = length(vViewPosition); mapX = dFdx(g); mapY = dFdy(g); ${oS}`:``}
if (${n(`water`)}) {
  // slow swell everywhere; close to you the simulated surface takes over
  vec2 s = vec2(grain(g * .9 + uTime * vec2(.5, .2)) - grain(g * .9 + vec2(.35, 0.) + uTime * vec2(.5, .2)), grain(g * .9 + uTime * vec2(-.3, .4)) - grain(g * .9 + vec2(0., .35) + uTime * vec2(-.3, .4))) * .22 * far;
  vec2 q = (g - uPool.xy) * uPool.z; vec2 rim = abs(q - .5); float foam = 0.;
  if (uPool.w > .5 && max(rim.x, rim.y) < .5) {
    float t = 1. / 256.; float fade = 1. - smoothstep(.4, .5, max(rim.x, rim.y)); vec4 w = textureLod(uWaves, q, 0.);
    s += vec2(textureLod(uWaves, q - vec2(t, 0.), 0.).x - textureLod(uWaves, q + vec2(t, 0.), 0.).x, textureLod(uWaves, q - vec2(0., t), 0.).x - textureLod(uWaves, q + vec2(0., t), 0.).x) / (2. * t / uPool.z) * 1.6 * fade;
    float fizz = grain(g * 5. - w.yz * uTime * .3) * .55 + grain(g * 13. + w.yz * uTime * .2) * .45; foam = smoothstep(.45, 2.2, length(w.yz)) * fade; foam = smoothstep(1. - foam, 1.25 - foam, fizz) * .85;
  }
  normal = normalize((viewMatrix * vec4(normalize(vec3(s.x, 1., s.y)), 0.)).xyz);
  diffuseColor.rgb = mix(vec3(.035, .16, .2), vec3(.85), foam); roughnessFactor = mix(.06, .7, foam);
} else if (${n(`grass`,`yard`,`park`,`wood`,`pitch`)}) {
  gWet = 0.; if (far > 0.) diffuseColor.rgb *= 1. + (grain(g * .13) * .6 + grain(g * .55) * .4 - .5) * .28 * far;
  if (near > 0.) { float blade = grain(g * vec2(23., 17.)) * .6 + grain(g * 51.) * .4; diffuseColor.rgb *= 1. + (blade - .5) * .5 * near; normal = bump(normal, -vViewPosition, blade * .035 * near); }
} ${u3?`else if (${n(`road`,`parking`,`service`)}) {${cS}} else if (${n(`path`,`plaza`,`curb`,`urban`,`concrete`)}) { bool slab = !(${n(`curb`)});${uS}}`:``} else if (${n(`road`,`parking`,`service`)}) {
  ${Q?.night===1?`float grey = dot(diffuseColor.rgb, vec3(.3, .6, .1)); diffuseColor.rgb = vec3(grey) * vec3(.74, .72, .7); if (near > 0.) { // tar-filled cracks and square patches
    float line = abs(grain(g * .55) + grain(g * 2.3) * .22 - .61); diffuseColor.rgb *= 1. - .45 * near * smoothstep(.012 + fwidth(g.x) * .3, .002, line); vec2 lot = floor(g / vec2(7., 9.)), in_ = abs(fract(g / vec2(7., 9.)) - .5); if (grain(lot * 3.7 + .5) > .66) diffuseColor.rgb *= mix(1., .8, near * step(max(in_.x, in_.y), .32)); }`:``}
  float worn = .5; if (far > 0.) worn = grain(g * .4) * .6 + grain(g * 1.7) * .4;
  diffuseColor.rgb *= 1. + (worn - .5) * .16 * far; roughnessFactor = .82 - worn * .12;
  if (near > 0.) { float chips = grain(g * 38.); diffuseColor.rgb *= 1. + (chips - .5) * .3 * near; normal = bump(normal, -vViewPosition, chips * .006 * near); }
} else if (${n(`path`,`plaza`,`curb`,`urban`,`concrete`)}) {
  vec2 f = abs(fract(g / 1.5) - .5); float joint = smoothstep(.5, .485, max(f.x, f.y)), px = fwidth(g.x) + fwidth(g.y), rub = grain(g * 19.);
  joint = mix(1., joint, (${n(`urban`,`curb`)}) ? 0. : 1. - smoothstep(.02, .09, px));
  diffuseColor.rgb *= (1. + (rub - .5) * .12 * near) * (1. + (grain(g * .5) - .5) * .1 * far) * mix(.82, 1., joint); roughnessFactor = .86;
} ${u3?`else if (${n(`white`,`yellow`)}) {${lS}}`:``} else { gWet = 0.; diffuseColor.rgb *= 1. + (grain(g * 6.) - .5) * .25 * near; }`}}(e.classes)),this.palette=new Uint8Array(e.classes.length*3),e.classes.forEach((e,t)=>{let n=new J(Z.surfaces[e]);this.palette.set([n.r,n.g,n.b].map(e=>Math.round(e*255)),t*3)}),this.chunks=e.chunks.map(t=>({info:t,busy:!1,retryAt:0,cx:e.x0+(t.x+.5)*this.size,cz:e.z0+(t.z+.5)*this.size}))}mesh(e,t,n){let r=new DataView(e,t,8),i=r.getUint32(0,!0),a=r.getUint32(4,!0),o=a>>>31==1,s=a&0x7fffffff,c=e.slice(t+8,t+8+i*dS),l=new Uint8Array(c),u=new Uint8Array(i*4);for(let e=0;e<i;e++){let t=l[e*dS+6]*3;u[e*4]=this.palette[t],u[e*4+1]=this.palette[t+1],u[e*4+2]=this.palette[t+2],u[e*4+3]=l[e*dS+6]}let d=t+8+i*dS,f=o?new Uint32Array(e.slice(d,d+s*4)):new Uint16Array(e.slice(d,d+s*2)),p=new Co;p.setAttribute(`position`,new es(new wo(new Uint16Array(c),6),3,0)),p.setAttribute(`normal`,new es(new wo(new Int8Array(c),dS),3,8,!0)),p.setAttribute(`color`,new io(u,4,!0)),p.setIndex(new io(f,1)),p.computeBoundingSphere();let m=new rc(p,this.material);return m.scale.setScalar(1/this.m.scale),m.position.set(this.m.x0+n.x*this.size-this.m.pad,this.m.ybase,this.m.z0+n.z*this.size-this.m.pad),m.updateMatrixWorld(),m.matrixAutoUpdate=!1,m.layers.enable(1),m.layers.enable(3),this.group.add(m),this.version++,m}async loadFar(){let e=await o6(`${this.base}far.gqz`);for(let t of this.chunks)t.far=this.mesh(e,t.info.far[0],t.info),t.far.visible=!t.near}dist(e,t,n){let r=this.size/2;return Math.hypot(Math.max(Math.abs(e.cx-t)-r,0),Math.max(Math.abs(e.cz-n)-r,0))}update(e,t,n){let r=Z.stream,i=Math.max(r.nearRadius-Math.max(n-250,0),0),a=[];for(let n of this.chunks){let o=this.dist(n,e,t);n.near&&o>i+r.dropRadius-r.nearRadius?(this.group.remove(n.near),n.near.geometry.dispose(),n.near=void 0,n.far&&(n.far.visible=!0)):!n.near&&!n.busy&&o<i&&performance.now()>n.retryAt&&a.push([o,n])}a.sort((e,t)=>e[0]-t[0]);for(let[,e]of a){if(this.busy>=r.parallel)break;this.fetchNear(e)}}async fetchNear(e){e.busy=!0,this.busy++;try{e.near=this.mesh(await o6(`${this.base}${e.info.x}_${e.info.z}.gqz`),0,e.info),e.far&&(e.far.visible=!1)}catch(t){console.warn(`chunk failed, will retry`,t),e.retryAt=performance.now()+3e3}finally{e.busy=!1,this.busy--}}ready(e,t,n){return this.chunks.every(r=>r.near||this.dist(r,e,t)>n)}get idle(){return this.busy===0}},pS=e=>document.getElementById(e),mS={walk:`WASD to move · C to walk or jog · Shift to sprint · Space to jump · E to drive · drag to look · wheel to zoom · M for map · F to fly`,drive:`W to go · S to brake and reverse · A / D to steer · Space for the handbrake · drag to look · E to get out`,fly:`WASD to move · drag to look · Q / E down and up · Shift for speed · F to walk`},hS=`./map/`;(async function(){let e=new t2({canvas:pS(`view`),antialias:!s3,powerPreference:`high-performance`});if(s3&&!e.getContext().getExtension(`EXT_color_buffer_float`)){e.dispose(),location.replace(`${location.pathname}?look=simple`);return}let t=new e5(e),n=new wi;n.background=new J(Z.sky.horizon),n.fog=new Ci(Q?.low??Z.sky.horizon,Z.sky.fogNear,Z.sky.fogFar);let r=new eh(Z.camera.fov,1,.3,8e3);d3&&function(e){let t=c2===`low`?1024:2048,n=C4(t,T,1,t/2);n.texture.wrapS=mu,n.texture.minFilter=l,n.texture.generateMipmaps=!0;let r=T4({},`varying vec2 q;
float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float fbm(vec3 p) { float s = 0., a = .5; for (int i = 0; i < 7; i++) { s += a * n3(p); p = p * 2.03 + vec3(17.1, 3.7, 9.2); a *= .52; } return s; }
void main() {
  float az = (q.x - .5) * 6.2831853, el = (q.y - .5) * 3.14159265; vec3 d = vec3(cos(az) * cos(el), sin(el), sin(az) * cos(el));
  float up = max(d.y, 0.), west = .5 + .5 * dot(normalize(d.xz + 1e-5), normalize(vec2(-1., .12))), dusk = pow(west, 3.);
  vec3 clear = mix(vec3(.12, .14, .21), vec3(.03, .055, .125), smoothstep(0., .6, up)); clear += vec3(.34, .17, .085) * dusk * exp(-up * 9.) + vec3(.05, .06, .1) * dusk * exp(-up * 2.6);
  vec2 flat_ = d.xz / (up + .16); vec3 p = vec3(flat_ * 1.15, 1.7); vec2 bend = vec2(fbm(p * .7 + 4.), fbm(p * .7 + 31.)) - .5; p.xy += bend * 1.5;
  float body = fbm(p), torn = fbm(vec3(flat_ * 3.4 + bend * 2.5, 7.3)), thick = smoothstep(.4, .64, body * .74 + torn * .3), edge = smoothstep(.0, .5, thick) * (1. - smoothstep(.45, 1., thick)); // rain cloud with ragged, thinner rims
  vec3 under = mix(vec3(.075, .085, .125), vec3(.018, .021, .036), smoothstep(.1, 1., thick)) * (.55 + .9 * torn) + vec3(.085, .055, .034) * exp(-up * 3.2) * (.55 + .6 * torn); // sodium and neon from below
  under += vec3(.3, .15, .08) * dusk * exp(-up * 6.) * edge + vec3(.07, .085, .125) * edge * .7;
  vec3 c = mix(clear, under, thick * smoothstep(-.02, .1, d.y) * .94); vec3 murk = vec3(.062, .062, .088) + vec3(.13, .07, .035) * dusk; c = mix(murk, c, smoothstep(-.02, .16, d.y)); // rain in the distance
  c = mix(vec3(.02, .019, .022), c, smoothstep(-.12, .01, d.y)); gl_FragColor = vec4(c, 1.);
}`);new w4(e).draw(r,n),e.setRenderTarget(null),r.dispose(),c3.uSky.value=n.texture}(e),u3&&function(e){let t=new w4(e),n=C4(512),r=new dr(512,512,6,{type:u,format:T,depthBuffer:!1,minFilter:l,magFilter:s,generateMipmaps:!0});n.texture.wrapS=n.texture.wrapT=r.texture.wrapS=r.texture.wrapT=mu,r.texture.anisotropy=4;let i=T4({uWhich:{value:0}},`${o3}
void main() { gl_FragColor = vec4(tile(q), 1.); }`),a=T4({uFrom:{value:n.texture},uMm:{value:new W}},`varying vec2 q; uniform sampler2D uFrom; uniform vec2 uMm; void main() { float t = 1. / 512.; vec4 c = textureLod(uFrom, q, 0.); vec2 s = vec2(textureLod(uFrom, q - vec2(t, 0.), 0.).r - textureLod(uFrom, q + vec2(t, 0.), 0.).r, textureLod(uFrom, q - vec2(0., t), 0.).r - textureLod(uFrom, q + vec2(0., t), 0.).r) / (2. * uMm); vec3 n = normalize(vec3(s, 1.)); gl_FragColor = vec4(n.xy * .5 + .5, c.g, c.b); }`),o=T4({},`${o3}
void main() { gl_FragColor = vec4(f5(q, 4., 40.), f5(q, 6., 90.), f5(q + (f5(q, 5., 60.) - .5) * .25, 9., 12.), v(q, 128., 7.)); }`);[[1300,1300],[2e3,2e3],[1200,840],[220,220],[160,160]].forEach(([e,o],s)=>{i.uniforms.uWhich.value=s,t.draw(i,n),a.uniforms.uMm.value.set(e/512,o/512),t.draw(a,r,s)}),t.draw(o,r,5),e.setRenderTarget(null),n.dispose();for(let e of[i,a,o])e.dispose();c3.uMaps.value=r.texture}(e);let i=function(){if(d3){let e=new rc(new vf(6e3,24,12),new ep({side:1,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uSky:c3.uSky},vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`${C2}
varying vec3 vD; void main() { gl_FragColor = vec4(skyAt(normalize(vD), 0.), 0.); }`}));return e.renderOrder=-1,e}let e=new ep({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new J(Q?.top??Z.sky.top)},low:{value:new J(Q?.low??Z.sky.horizon)}},vertexShader:`varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`uniform vec3 top, low; varying float h; void main(){ gl_FragColor = vec4(mix(low, top, smoothstep(0., .45, h)), 1.);
#include <colorspace_fragment>
}`}),t=new rc(new vf(6e3,24,12),e);return t.renderOrder=-1,t}(),a=new sh(Q?.sunColor??`#fff3da`,2.3);a.position.set(...Q?.sun??[-.55,.75,.45]);let o=new sh(`#ffe9d6`,.85);o.position.set(.7,.25,-.45);let c=Q?new hm(Q.dome,`#000000`,Q.domePower):s3?new hm(`#dcebff`,`#000000`,1.9):new hm(`#ffffff`,`#d8d6c4`,1.6);n.add(i,c,a),s3?(a.intensity=Q?.sunPower??4.2,e.toneMapping=Q?.tone??7,e.toneMappingExposure=Q?.exposure??1):n.add(o);let[d,f,p,m]=await Promise.all([fetch(`${hS}manifest.json`).then(e=>e.json()),o6(`${hS}ground.gqz`),o6(`${hS}buildings.gqz`).then(e=>JSON.parse(new TextDecoder().decode(e))),o6(`${hS}trees.gqz`)]),h=new o5(f,d,p.decks),g=new a6(p,d,h,(e,t)=>{let n=px(d.streets,e,t);return[n.x,n.z]},function(e){return[function(){let e=new m5(850,-340,3.98,248.43),t=`#e3e0d6`,n=`#f3f1ea`,r=`#58809a`,i=(e,t,i)=>{let a=Math.max(1,Math.round((e.len-1)/4.5)),o=(e.len-1)/a;for(let s=0;s<a;s++){let a=.5+o*(s+.5),c=Math.min(1.35,o*.32),l=o*.215;i&&o>3&&e.win(a,{w:Math.min(2.7,o*.62),h:6.6,v:7,arch:!0,bars:[3,4],glass:r});for(let n of[-l,l]){t<17&&e.win(a+n,{w:c,h:2.2,v:16.6,glass:r,bars:[1,2],rim:.08});for(let t=20.8;t<60;t+=3.55)e.win(a+n,{w:c,h:2.2,v:t,glass:r,bars:[1,2],rim:.08}),e.rect(a+n-c/2,a+n+c/2,t-1.05,t-.3,`#c9c5b8`,.05)}e.arch(a,63.6,o*.78,6.2,n,.05);for(let t of[-l*.9,l*.9])e.win(a+t,{w:c,h:5,v:63.9,arch:!0,glass:`#41637a`,bars:[1,3],rim:.05})}for(let t=0;t<=a;t++)e.box(Math.max(0,.5+o*t-.4),Math.min(e.len,.5+o*t+.4),15.5,70,0,.35,n)},a=[[5,24.4],[41,24.4],[41,9.1],[21.5,9.1],[21.5,-2.2],[41,-2.2],[41,-18],[5,-18]];e.block(a,0,72,t,x5).forEach((e,t)=>{t<7&&i(e,t>=2&&t<=4?18:15,t<2||t>=5)}),e.ledge(a,14.4,15.4,.45,n),e.ledge(a,19.3,19.9,.3,n),e.ledge(a,62.4,63,.45,n),e.ledge(a,70.4,72,.9,n),e.ledge(a,72,73.1,.1,t);let o=e.block($(21.5,41,-2.2,9.1),0,18.2,t)[1];o.arch(5.65,5.6,3.6,6.6,n),o.win(5.65,{w:2.8,h:5.8,v:5.7,arch:!0,bars:[4,4],glass:r}),o.box(0,o.len,14.4,15.4,0,.45,n);for(let e of[2,9.3])o.win(e,{w:2,h:5,v:7,arch:!0,bars:[2,3],glass:r});o.box(3.9,7.4,18.2,20.4,-.5,.2,n),e.block($(7.2,41,-29.4,-18),0,15,t)[1].row(3.4,{w:2.2,h:3,v:7}),e.block($(6,16,-9,13),72,79.6,t),e.ledge($(6,16,-9,13),78.8,79.8,.4,n);let s=(e,t,n,r,i)=>[[e+i,r],[t-i,r],[t,r-i],[t,n+i],[t-i,n],[e+i,n],[e,n+i],[e,r-i]],c=$(-44,-6,-17,22.3);e.block(c,0,72,t,x5).forEach((e,t)=>{t!==1&&i(e,15,!0)}),e.ledge(c,14.4,15.4,.45,n),e.ledge(c,62.4,63,.45,n),e.ledge(c,70.4,72,.9,n),e.block($(-6,5,-14.5,20),0,72,`#cfd0cb`).forEach((e,n)=>{n%2==0&&e.glazing(.6,e.len-.6,6,70,6,18,`#4d6f87`,t)});let l=s(-42.6,-6.6,-15.4,20.6,4.5);e.block(l,72,86,t,x5).forEach(e=>{e.row(4,{w:2.1,h:8.2,v:74.4,arch:!0,bars:[2,4],glass:r,frame:n})}),e.ledge(l,84.6,86,.7,n),e.ledge(l,86,87.1,.05,t);let u=s(-37,-10.2,-10,15.2,3);return e.block(u,86,94,t,null).forEach(e=>{e.row(3.2,{w:1.8,h:5,v:87.6,arch:!0,bars:[2,3],glass:r,frame:n})}),e.ledge(u,93,94.2,.7,n),e.slope(u,94.2,s(-28.7,-18.5,-2.5,7.7,1),102,`#8fb0a0`,`#5e7f73`),e.ledge(s(-28.7,-18.5,-2.5,7.7,1),101.6,102.8,.1,n),{name:`Jefferson Standard & Lincoln Financial`,replaces:[`Jefferson Standard & Lincoln Financial`],kit:e}}(),function(){let e=new m5(860,-215,3.9,251.1),t=`#cdbb98`,n=`#dccdae`,r=`#3f5650`,i=$(-21.6,22.6,-16.3,14.5),a=e.block(i,0,11.3,t,`#b9b2a2`),o=(e,i,a)=>{let o=e.len/i;e.rect(0,e.len,0,3.0999999999999996,`#23262b`),e.rect(0,e.len,7.300000000000001,7.75,r,.07),e.box(0,e.len,10.7,11.3,0,.2,n);for(let n=0;n<i;n++){let r=o*(n+.5);e.glazing(r-o/2+.4,r+o/2-.4,3.0999999999999996,5.9,a(n)?3:4,1,a(n)?`#7fb5ad`:`#8fb4c2`,`#e9e4d8`),e.rect(r-o/2+.4,r+o/2-.4,6,7.199999999999999,a(n)?`#a9adb3`:`#8f2430`),e.win(r,{w:o*.38,h:2,v:8.15,bars:[2,2],glass:`#6d98a8`,frame:t});for(let n of[-1,1])e.win(r+n*o*.31,{w:o*.15,h:2,v:8.15,bars:[1,2],glass:`#6d98a8`,frame:t});e.box(r-o*.3,r+o*.3,11.3,11.75,-.4,.1,t)}for(let t=0;t<=i;t++){let i=Math.min(e.len-.35,Math.max(.35,o*t));e.box(i-.35,i+.35,2.4,7.1,0,.25,n),e.box(i-.45,i+.45,7.1,8,0,.35,r),e.shape([[i-.4,8],[i+.4,8],[i,8.9]],r,.2),e.box(i-.3,i+.3,8.4,11.9,0,.18,n)}};o(a[0],8,()=>!0),o(a[1],6,e=>e<2);let s=a[1],c=s.len/3+.4,l=s.len-.4;s.box(c,l,5.949999999999999,7.25,.1,.3,`#a32633`),s.text(`F. W. WOOLWORTH CO.`,(c+l)/2,6.6,14,.95,`#f2d58b`,.36);for(let t=0;t<30;t++){let n=c+(l-c)*t/30,r=c+(l-c)*(t+1)/30,i=(e,t,n)=>s.pt(e,t,n);e.poly([i(n,5.9,.2),i(r,5.9,.2),i(r,5.4,1.5),i(n,5.4,1.5)],t%2?`#f5f0e6`:`#a32633`,[.7,0,1]),s.wall(5.15,5.4,t%2?`#f5f0e6`:`#a32633`,n,r,1.5)}s.box(c-.75,c-.15,6,12.6,.1,1.1,`#6f757c`),e.block([[22.6,14.5],[26.4,15.6],[26,5.5],[22.6,4.6]],6,6.4,`#b4b8bd`,`#b4b8bd`),e.cap([[22.6,14.5],[26.4,15.6],[26,5.5],[22.6,4.6]],6,`#9da2a8`,-1),s.text(`INTERNATIONAL CIVIL RIGHTS CENTER & MUSEUM`,c/2+.2,6.85,9,.5,`#3a3f45`,.3,`700 100px Trebuchet MS, sans-serif`);for(let t=0;t<8;t++){let n=t/8*Math.PI,r=7.699999999999999-Math.cos(n)*1.2,i=7.699999999999999-Math.cos(n+Math.PI/8)*1.2;e.round(24.4,13.4,Math.sin(n)*1.2||.01,Math.sin(n+Math.PI/8)*1.2,r,i,t%2?`#c5c9ce`:`#8d949c`,14,!1)}return e.block($(-6.2,10.2,-16,.3),11.3,15.2,`#b5a88f`),e.block($(-17.5,17,-1.2,6),11.3,15,`#c3b79c`),{name:`Civil Rights Center & Museum`,replaces:[`International Civil Rights Center & Museum`],kit:e}}(),function(){let e=new m5(722,4,4.01,249.79),t=`#e8e2d3`,n=`#f4efe2`,r=`#93a878`,i=`#c9a45a`,a=`#bc6e57`;e.block($(-33.3,-21,-11.3,14.8),0,23.6,a,`#8d8f8e`),e.block($(-33.3,-21,14.8,17.5),0,10.8,a),e.block($(-33.3,-21,-16.3,-11.3),0,16,a);let o=$(-21,9.6,-16.3,17.5);e.block(o,0,17.4,a,null).forEach(e=>{for(let t=3;t<e.len-1;t+=5)e.box(t-.35,t+.35,0,16.6,0,.25,`#a9604c`)}),e.slope(o,17.4,$(-21,5,-7,9.5),23,`#e4ddca`,`#e9e3d2`),e.block($(9.6,23,-12.7,12.8),0,16.4,a),e.block($(22,30.6,-7.7,8.9),0,16.4,a);for(let[t,n]of[[-11.4,-7.7],[8.9,12.7]])e.block($(22.9,30.6,t,n),0,3.6,a,null),e.block($(22.9,30.6,t,n),3.6,14.6,`#8fb0bd`,`#6f6a55`).forEach(e=>e.glazing(.1,e.len-.1,3.6,14.5,Math.max(2,Math.round(e.len/1.2)),9,`#86abb9`,`#a4946c`));let s=e.block([[30.6,8.9],[33,8.9],[33,-7.7],[30.6,-7.7]],0,16.9,t)[1],c=s.len/2,l=`#6b2f26`;for(let e of[2.7,s.len-2.7])s.glazing(e-1.9,e+1.9,1.85,4.05,3,1,`#7d9aa3`,l),s.rect(e-1.9,e+1.9,4.15,4.95,l),s.rect(e-.45,e+.45,1.05,3.55,l,.12);s.rect(c-2.9,c+2.9,1.05,5.1499999999999995,`#3a211d`);for(let e=0;e<4;e++){let t=c-2.1+e*1.4;s.rect(t-.55,t+.55,1.1500000000000001,3.55,`#7e9aa0`,.1),s.rect(t-.55,t+.55,1.1500000000000001,1.55,i,.13)}for(let e of[.45,5.05,s.len-5.05,s.len-.45])s.box(e-.45,e+.45,.050000000000000044,5.1499999999999995,0,.2,n);s.box(-.9,s.len+.9,5.25,7.25,0,3.2,`#46585a`),s.rect(-.6,c-2.9,5.55,6.95,`#fbfaf4`,3.26),s.rect(c+2.9,s.len+.6,5.55,6.95,`#fbfaf4`,3.26),s.box(c-2.6,c+2.6,5.1499999999999995,7.6499999999999995,3.2,3.45,`#46585a`),s.shape([[c-2.4,5.35],[c+2.4,5.35],[c+2.4,7.25],[c+1.2,7.8],[c,8],[c-1.2,7.8],[c-2.4,7.25]],`#efe3bd`,3.5),s.text(`CAROLINA`,c,6.35,4.2,1.05,`#5b2a20`,3.56,`900 100px Trebuchet MS, sans-serif`);for(let e=0;e<5;e++){let t=c+(e-2)*2.85;s.win(t,{w:1.45,h:4.6,v:7.75,bars:[3,5],glass:`#54738f`,frame:`#d8c79a`,rim:.1}),s.rect(t-.72,t+.72,9.75,10.350000000000001,`#d8c79a`,.12)}for(let e=0;e<4;e++){let t=c+(e-1.5)*2.85;s.box(t-.5,t+.5,7.25,12.350000000000001,0,.32,n),s.box(t-.68,t+.68,12.350000000000001,12.950000000000001,0,.45,`#d79f8a`)}for(let e of[.75,s.len-.75])s.box(e-.75,e+.75,7.25,12.350000000000001,0,.3,n),s.box(e-.8,e+.8,12.350000000000001,12.950000000000001,0,.38,r);s.box(-.2,s.len+.2,12.950000000000001,13.950000000000001,0,.4,n),s.rect(0,s.len,13.15,13.75,r,.46);for(let e=.6;e<s.len;e+=.9)s.shape([[e-.25,13.200000000000001],[e+.25,13.200000000000001],[e,13.700000000000001]],i,.5);s.box(-.4,s.len+.4,13.950000000000001,14.25,0,.8,n);let u=(e,t,n)=>s.pt(e,t,n);e.poly([u(0,14.25,.3),u(s.len,14.25,.3),u(c,16.55,.3)],t,[1,0,0]);for(let t of[0,1]){let n=t?s.len+.4:-.4;e.poly([u(n,14.25,.8),u(c,16.65,.8),u(c,17.05,.8),u(n,14.65,.8)],r,[1,0,0]),e.poly([u(n,14.65,0),u(c,17.05,0),u(c,17.05,.8),u(n,14.65,.8)],i,[0,0,1])}e.round(33.5,.6,.3,.02,17.05,18.05,i,8),s.box(1,s.len-1,16.9,17.8,-.6,0,t);for(let t of[-1.1,s.len+1.1]){s.box(t-.18,t+.18,7.6499999999999995,15.05,.4,1.9,`#6e2028`);for(let n of[new h5(e,[s.pt(t-.2,0,1.8)[0],s.pt(t-.2,0,1.8)[1]],[s.pt(t-.2,0,.5)[0],s.pt(t-.2,0,.5)[1]]),new h5(e,[s.pt(t+.2,0,.5)[0],s.pt(t+.2,0,.5)[1]],[s.pt(t+.2,0,1.8)[0],s.pt(t+.2,0,1.8)[1]])])n.text(`CAROLINA`,.65,11.350000000000001,.85,6.6,`#f2d58b`,.04,`900 100px Trebuchet MS, sans-serif`,!0)}return{name:`Carolina Theatre`,replaces:[`Carolina Theatre`],kit:e}}(),function(){let e=new m5(1198,20,2.62,248.64),t=`#dccfb0`,n=`#eadfc4`,r=`#bd6a51`,i=$(-12.4,4.6,-15.6,-11.6),a=e.block($(-12.4,4.6,-11.6,22),0,10.4,r,`#8b857a`),o=a[2];o.box(4.9,12.1,0,8.4,0,.25,t),o.arch(8.5,.6,5.8,7.2,n,.3),o.arch(8.5,.6,5,6.8,`#4a5560`,.34),o.glazing(6,11,3.5,4.8999999999999995,5,1,`#5d8ba6`,`#3a2a26`,.38);for(let e=-2;e<=2;e++)o.rect(8.5+e-.05,8.5+e+.05,4.8999999999999995,7.1-Math.abs(e)*.45,`#cfc3a4`,.4);o.rect(6.2,10.8,.6,3.3000000000000003,`#5b2a22`,.38);for(let e of[2.6,o.len-2.6])o.win(e,{w:1.7,h:3.2,v:1.6,bars:[4,5],frame:n,rim:.3}),o.shape(f5(e,6.6,.95,14),n,.06),o.shape(f5(e,6.6,.62,14),t,.1);e.cap(i,.65,`#cfc7b4`),e.cap(i,8.1,n,-1);for(let n=0;n<6;n++)e.column(-11.6+n*3.08,-14.9,.52,.6,8.1,t);e.block(i,8.1,9.5,t,x5),e.ledge(i,9.2,9.7,.55,n);let s=new h5(e,[4.6,-15.6],[-12.4,-15.6]);s.box(2.4,s.len-2.4,9.7,11.2,-.8,0,t),s.box(2.2,s.len-2.2,11.2,11.45,-.9,.12,n),s.text(`SOUTHERN RAILWAY`,8.5,10.45,10.5,.85,`#8a7a58`,.05);let c=(e,t,r,i)=>{e.box(t,r,i+.75,i+.95,-.35,0,n);for(let a=t+.2;a<r;a+=.45)e.box(a-.09,a+.09,i,i+.75,-.25,-.05,n)};c(s,0,2.4,9.7),c(s,s.len-2.4,s.len,9.7),e.slope($(-12,4,-10,22),10.4,$(-6,-2,-10,22),11.6,`#9b9488`,`#a39c8f`);for(let e of[a[1],a[3]])e.row(5.4,{w:3.6,h:2.2,v:7.4,arch:!0,bars:[4,2],frame:n});for(let i of[$(4.6,11.9,-12.4,22),$(-20,-12.4,-11.5,22),$(-43,-20,6.7,18.7)])e.block(i,0,6.1,r).forEach(e=>{e.box(0,e.len,4.9,5.4,0,.25,n),e.rect(0,e.len,0,1.2999999999999998,t),e.row(3.7,{w:1.7,h:2.9,v:1.6,bars:[4,5],frame:n,rim:.25});for(let n of[.35,e.len-.35])e.box(n-.35,n+.35,0,4.9,0,.12,t);c(e,0,e.len,6.1)});let l=[[11.9,21.6],[17,19.2],[20.9,21.7],[19.3,24],[21.9,31.6],[4,39.4],[-10.6,44.6],[-25.6,49],[-37.6,51.8],[-66,55.1],[-74.1,55.9],[-111.6,55.2],[-111.6,56.3],[-113.7,56.3],[-113.9,60.3],[-154,59.5],[-154.5,36.7],[-101.2,35.8],[-101.3,48.2],[-74.7,48.9],[-74.2,36.3],[-50.8,36.5],[-36.1,33.8],[-25.5,31.5],[-25.7,22]],u=e.block(l,0,9.3,r);e.ledge(l,8.5,9.4,.3,n);for(let e of u)if(e.len>4){let t=e.pt(e.len/2,0,3),r=t[1]>40||t[0]>0&&t[1]>30;e.row(4,{w:1.9,h:2.4,v:5.4,bars:[3,4],frame:n,rim:.18}),r||(e.row(4,{w:1.9,h:2.5,v:1.4,bars:[3,4],frame:n,rim:.18}),e.box(0,e.len,4.2,4.6,0,.15,n))}return e.block($(-154,-134.5,37.5,52),9.3,12.8,r).forEach(e=>e.row(4,{w:1.9,h:1.9,v:10,bars:[3,3],frame:n,rim:.18})),e.ledge($(-154,-134.5,37.5,52),12.2,12.9,.3,n),{name:`J. Douglas Galyon Depot`,replaces:[`J. Douglas Galyon Depot`],kit:e,edit:t=>{let n=t.t[0][1][0][0],r=[],[i,,a]=e.at(-12.4,-11.6,0),[o,,s]=e.at(4.6,-11.6,0);for(let t=0;t<n.length;t+=2){let[c,l]=e.local(n[t]/20,n[t+1]/20),u=l<-12.45;u&&c<-4?r.push(Math.round(i*20),Math.round(a*20)):u?r.push(Math.round(o*20),Math.round(s*20)):r.push(n[t],n[t+1])}t.t[0][1][0][0]=r}}}(),function(e){let t=new m5(465,-740,-74.19,241.02),n=`#bb5f4c`,r=`#e5dcc6`,i=`#3f7d5e`,a=(n,r)=>{let i=t.at(n,r,0);return e(i[0],i[2])-241.02},o=[[-46.8,64.9],[-66.1,67.5],[-78.8,-21.9],[-77.8,-27.6],[-74.4,-32.4],[-69.5,-34.9],[16.3,-53],[19.4,-39.1],[20.1,-22.5],[-21.8,-22.1],[-32,-17.5],[-40.6,-9.6],[-45.4,1.1],[-46.7,12.6],[-37.2,39.1],[-40.4,40],[-49.9,43.8]],s=t.block(o,0,9.9,n,`#c9b79c`);t.ledge(o,9.4,10,.2,r);for(let e of s){if(e.len<30)continue;let t=e.pt(e.len/2,0,1);if(t[0]>-50&&t[1]>-40)continue;let o=Math.floor((e.len-2)/5.4),s=(e.len-2)/o;for(let t=0;t<o;t++){let r=1+s*(t+.5),o=e.pt(r,0,.5),c=a(o[0],o[1]);e.arch(r,c+.1,3.9,4.4,`#c9886d`,.05),e.arch(r,c+.1,3.4,4.1,`#33292a`,.09),t%3&&(e.rect(r-1.7,r+1.7,c,c+1.1,n,.13),e.rect(r-1.7,r+1.7,c+1.1,c+1.9,i,.12)),e.box(r+s/2-.35,r+s/2+.35,0,8.4,0,.18,`#a65340`)}e.box(0,e.len,8.3,8.5,0,.14,r)}let c=s.find(e=>e.len>88&&e.p[0]<-60),l=c.p[1]>0?c.p[1]-16:16-c.p[1],u=c.shift(.6,l-10.5,l+10.5),d=a(-75,16),f=e=>14.6+3*(1-((e-10.5)/10.5)**2),p=u.pt(0,0,0),m=[];for(let e=0;e<=12;e++)m.push([e/12*u.len,f(e/12*u.len)]);for(let e=0;e<12;e++){let[i,a]=[m[e],m[e+1]];t.poly([u.pt(i[0],9,0),u.pt(a[0],9,0),u.pt(a[0],a[1],0),u.pt(i[0],i[1],0)],n,[u.pt(0,0,1)[0]-p[0],u.pt(0,0,1)[1]-p[1],0]),t.poly([u.pt(i[0],i[1],.3),u.pt(a[0],a[1],.3),u.pt(a[0],a[1],-17),u.pt(i[0],i[1],-17)],`#d7d2c4`,[0,0,1]),t.poly([u.pt(i[0],i[1]-.6,.3),u.pt(a[0],a[1]-.6,.3),u.pt(a[0],a[1],.3),u.pt(i[0],i[1],.3)],r,[u.pt(0,0,1)[0]-p[0],u.pt(0,0,1)[1]-p[1],0])}u.wall(0,9,n);let h=u.pt(0,0,-17),g=u.pt(u.len,0,-17),_=u.pt(0,0,0),v=u.pt(u.len,0,0);new h5(t,[h[0],h[1]],[_[0],_[1]]).wall(0,14.6,n),new h5(t,[v[0],v[1]],[g[0],g[1]]).wall(0,14.6,n),new h5(t,[g[0],g[1]],[h[0],h[1]]).wall(0,14.6,n);for(let e=0;e<4;e++){let t=2.7+e*5.2;u.arch(t,d+.1,4.1,5,`#c9886d`,.05),u.arch(t,d+.1,3.5,4.6,`#33292a`,.09)}for(let e=0;e<7;e++)for(let t of[9.7,12]){let n=2+e*2.83;t>11&&e===3?u.arch(n,t,1.7,2.4,`#33292a`):(t<11||e>0&&e<6)&&u.rect(n-.65,n+.65,t,t+1.5,`#33292a`)}u.text(`FIRST NATIONAL BANK FIELD`,10.5,15.6,11,.95,`#ffffff`,.12,`700 100px Trebuchet MS, sans-serif`);let y=[[448.8,-765.5],[443,-745],[437.8,-725],[439.5,-714],[444.7,-703.5],[453.7,-696],[464.4,-691.6],[492.5,-693]].map(e=>t.local(...e)),b=[[434,-767],[427.5,-745],[424,-725],[426.5,-706],[435,-692.5],[448,-681.5],[462,-677],[491,-678.5]].map(e=>t.local(...e)),x=y.map((e,t)=>[(e[0]+b[t][0])/2,(e[1]+b[t][1])/2]),S=[...y,...[...b].reverse()];t.block(S,15.2,16,i,i),t.ledge(S,15.2,16,.8,i),t.cap(S,15.2,`#8b9a92`,-1),t.block([...x,...[...b].reverse()],9.9,13.4,`#6d8f9c`,`#b9b2a4`).forEach(e=>e.glazing(0,e.len,10.1,13.2,Math.max(1,Math.round(e.len/2.4)),1,`#7ea5b2`,`#2f4f42`));for(let e of[y,b])e.slice(1).forEach((n,r)=>{let i=e[r],a=Math.max(1,Math.round(Math.hypot(n[0]-i[0],n[1]-i[1])/7));for(let e=0;e<=a;e++){let r=i[0]+(n[0]-i[0])*e/a,o=i[1]+(n[1]-i[1])*e/a;t.block($(r-.2,r+.2,o-.2,o+.2),9.9,15.2,`#2f4f42`,null)}});for(let e of s){let t=e.pt(e.len/2,0,2);if(e.len>8&&t[0]>-45&&t[1]>-23&&t[1]<42){e.rect(0,e.len,5,8.4,`#3a3f42`);for(let t=.3;t<e.len;t+=5)e.rect(t-.2,t+.2,5,8.4,`#b9b2a4`,.1)}}let C=[[37.8,-24.8],[20.2,-24],[-21.8,-22.1],[-32,-17.5],[-40.6,-9.6],[-45.4,1.1],[-46.7,12.6],[-37.2,39.1],[-38.5,46.5],[-29.8,70.3]],w=[[35.6,-7.7],[20,-8.2],[-18.4,-8.3],[-24.6,-5.2],[-29.2,-.6],[-31.7,5],[-32.1,11.6],[-22.3,39.1],[-19.7,46.3],[-13.9,62.6]],T=e=>5-3.8*e,E=(e,t)=>[C[e][0]+(w[e][0]-C[e][0])*t,C[e][1]+(w[e][1]-C[e][1])*t];for(let e=0;e+1<C.length;e++)for(let n=0;n<10;n++){let[r,i,a,o]=[E(e,n/10),E(e+1,n/10),E(e+1,(n+1)/10),E(e,(n+1)/10)],s=T(n/10),c=n===9?0:T((n+1)/10),l=[a[0]-i[0],a[1]-i[1],0];t.poly([[...r,s],[...i,s],[...a,s],[...o,s]],n%2?`#37795c`:`#418a69`,[0,0,1]),t.poly([[...o,c],[...a,c],[...a,s],[...o,s]],n===9?`#93a199`:`#2c5a45`,l)}let D=(e,n)=>t.poly([[...C[e],0],[...w[e],0],[...w[e],1.5],[...C[e],5]],`#93a199`,n);D(0,[1,0,0]),D(C.length-1,[.3,1,0]);let O=(e,n,r)=>t.poly(e.map(e=>[e[0],e[1],a(e[0],e[1])+r]),n,[0,0,1],t.decal),[k,A]=t.local(470,-722.6),[j,ee]=t.local(483,-732),M=Math.hypot(j-k,ee-A),N=(j-k)/M,P=(ee-A)/M,te=(e,t)=>[k+N*e-P*t,A+P*e+N*t],F=[te(0,0)];for(let e=0;e<=14;e++){let t=(e/14*2-1)*.86;F.push(te(Math.cos(t)*41,Math.sin(t)*38))}O(F,`#c98a62`,.06),O([te(3,0),te(19.4,-17),te(36,0),te(19.4,17)],`#8fce6c`,.1);for(let[e,t,n]of[[0,0,4],[18.4,0,2.7]])O(f5(...te(e,t),n,16),`#c98a62`,.13);for(let[e,t]of[[.4,0],[19.4,-19.4],[38.8,0],[19.4,19.4]])O(f5(...te(e,t),.4,4),`#ffffff`,.17);return{name:`First National Bank Field`,replaces:[`First National Bank Field`,[452,-765]],kit:t}}(e),function(){let e=new m5(967,-640,4.58,249.28),t=`#dacdb2`,n=`#bfc2c4`,r=`#74aab0`,i=`#4a4640`;e.block($(-27.7,27.4,-43.6,-36),0,12,`#55585c`),e.block($(-17,21.5,-36,-14),0,31,n,`#dcdcd8`),e.ledge($(-17,21.5,-36,-14),30.3,31.2,.2,`#d6d8d8`),e.block($(-23,23,-14,29),0,25,n,`#e7e6e1`),e.block($(-27.7,-17,-36,-14),0,13,`#55585c`),e.block($(21.5,27.4,-36,-14),0,13,`#55585c`);let a=e.block($(-27.7,-23,-14,28.9),0,18.5,t),o=e.block($(23,27.4,-14,47.8),0,18.5,t);a[3].glazing(6,14,4,16.5,5,7,r,i),a[3].box(a[3].len-14,a[3].len-4,8.5,16.5,0,.35,`#2d3036`),a[3].rect(a[3].len-13.6,a[3].len-4.4,8.9,16.1,`#e8a33d`,.4),a[3].text(`ON STAGE`,a[3].len-9,12.5,7,1.7,`#3a2430`,.46,`900 100px Trebuchet MS, sans-serif`),o[1].glazing(2,9,3.5,17,4,7,r,i),o[1].row(8,{w:1.4,h:9,v:6,glass:r,frame:i,bars:[1,4]},2,12);let s=e.block($(-20.6,23,28.9,54.5),0,19.6,t,`#eceae3`);e.ledge($(-20.6,23,28.9,54.5),19.2,19.7,.12,`#e9dfc8`),s[0].glazing(0,7,3,19,4,7,r,i),s[0].glazing(s[0].len-6,s[0].len,3,19,4,7,r,i),s[3].glazing(s[3].len-7,s[3].len,3,19,4,7,r,i),s[1].glazing(0,6.4,3,19,4,7,r,i),s[0].glazing(22,36,3.1,15.2,9,5,`#8cc0c0`,i),s[0].box(21,37,8.6,9.1,0,4,i);for(let e of[21.4,26.4,31.4,36.6])s[0].box(e-.15,e+.15,0,8.6,3.5,3.8,i);for(let e=6.4;e<19;e+=3.4)s[0].rect(7.4,21.4,e,e+.06,`#c4b698`);return s[3].box(8,12.5,0,6.6,0,3,`#a9c6c6`),s[3].box(7.8,12.7,6.6,7,0,3.3,i),{name:`Tanger Center`,replaces:[`Steven Tanger Center for the Performing Arts`],kit:e}}(),function(){let e=new m5(-855,165,2.94,246.23),t=`#ba6d52`,n=`#f1eee5`,r=`#dcd9cf`,i=(e,t=0,r=e.len,i)=>{e.row(3.9,{w:1.5,h:2,v:8.7,bars:[3,4],frame:n,rim:.14,sill:n},1,t,r,i),e.row(3.9,{w:1.6,h:2.6,v:5,bars:[3,5],frame:n,rim:.3,sill:n},1,t,r,i)},a=[[10.2,-34.3],[49.3,-34.3],[49.2,-23.1],[43.2,-23.1],[43.2,21.2],[48.4,21.2],[48.3,32.1],[9.1,32.1]];e.block(a,0,12.3,t).forEach(e=>{e.len<7||(e.pt(e.len/2,0,1)[0]>43&&e.len>40?(i(e,0,e.len/2-7),i(e,e.len/2+7)):i(e))}),e.ledge(a,11.3,11.7,.25,n),e.ledge(a,12,12.4,.12,n),e.ledge(a,7.6,7.85,.1,n),e.block($(13.4,38,-18.6,14),12.3,15.4,t),e.ledge($(13.4,38,-18.6,14),15,15.5,.12,n);let o=e.block($(38,44.4,-7,4.8),0,15.2,t);e.ledge($(38,44.4,-7,4.8),14.7,15.3,.2,n),o[1].rect(3.3,8.5,4,11.4,n),o[1].rect(5,6.8,4.3,7.2,`#2e3740`,.1),o[1].win(5.9,{w:1.6,h:2,v:8,bars:[3,3],frame:n});let s=[44.4,-1.1],c=e=>Array.from({length:13},(t,n)=>{let r=Math.PI/2-n/12*Math.PI;return[s[0]+Math.cos(r)*e,s[1]+Math.sin(r)*e]});for(let[t,n]of[[5.4,4.15],[5,4.3],[4.6,4.45]])e.block(c(t),0,n,`#d5d0c4`,`#ddd8cc`);for(let t=0;t<6;t++){let r=Math.PI/2-(t+.35)/5.7*Math.PI;e.column(s[0]+Math.cos(r)*4.1,s[1]+Math.sin(r)*4.1,.36,4.45,11,n)}e.block(c(4.7),11,12.7,n,`#e6e2d6`),e.cap(c(4.7),11,`#e6e2d6`,-1),e.ledge(c(4.7),12.4,12.9,.3,n),e.block(c(3.6),12.9,13.5,n,`#cfd2cf`),new h5(e,[s[0]+4.72,s[1]+1.5],[s[0]+4.72,s[1]-1.5]).text(`LIBRARY`,1.5,11.7,2.7,.62,`#4a4a48`,.06),e.block($(-19.8,10.2,-15.1,14.5),0,10.2,t).forEach(e=>i(e)),e.block($(-6.4,4,14.5,31.9),0,12.8,t).forEach(e=>e.row(4,{w:1.5,h:5,v:5,bars:[2,5],frame:n}));let l=[[-48.4,8.6],[-41.5,8.6],[-41.5,14.4],[-19.8,14.4],[-19.8,-18.4],[-41.3,-18.4],[-41.3,-13.2],[-48.4,-13.2]];return e.block(l,0,41.3,r,x5).forEach(e=>{for(let t=8;t<41;t+=4.1)e.rect(0,e.len,t,t+.1,`#b9b5a8`);let t=Math.max(2,Math.round(e.len/2.7));for(let n=1;n<t;n++)e.rect(e.len*n/t-.05,e.len*n/t+.05,4,41,`#b9b5a8`)}),e.block($(-19.8,-9.5,-9,5),0,46,r),e.ledge(l,40.6,41.5,.1,`#e8e5dc`),{name:`Jackson Library`,replaces:[`Jackson Library`],kit:e}}(),function(){let e=new m5(-695,280,-7.03,250.99),t=`#b85e4e`,n=`#d3cbbb`,r=`#8a949c`,i={w:1.35,h:2.3,v:2.1,bars:[2,2],frame:n,rim:.2,sill:n},a={w:1.3,h:2.8,v:7.1,arch:!0,bars:[2,3],frame:n,rim:.2,sill:n},o=(r,o)=>{let s=e.block(r,0,o,t,null);for(let e of s)e.len>2&&(e.row(2.9,i),e.row(2.9,a));return e.ledge(r,1.55,1.85,.12,n),e.ledge(r,5.800000000000001,6.1,.12,n),e.ledge(r,o-.4,o,.45,`#a35245`),s},s=$(-35,35,-3.1,8.4),c=$(-20.2,20.2,-6.2,10.6),l=$(-9.4,9.6,-15.4,-6.2),u=(e,t)=>$(e[0][0]-t,e[1][0]+t,e[2][1]-t,e[0][1]+t);o(s,11.4),e.slope(u(s,.6),11.3,$(-30.5,30.5,2.6,2.7),17,r),o(c,11.4),e.slope(u(c,.6),11.3,$(-9.5,9.5,2.1,2.3),20.4,r),o(l,11.8),e.slope($(-10,10.2,-16,2),11.7,$(0,.2,-10,2),19.5,r);for(let[n,r,i]of[[-15,1,19.5],[16,1,19.5],[-28,3,18.6],[28,3,18.6],[-9.8,8.5,20.5],[10.8,8.5,20]])e.block($(n-.5,n+.5,r-.5,r+.5),12,i,t,`#6d3329`),e.ledge($(n-.5,n+.5,r-.5,r+.5),i-.5,i,.15,t);for(let o of[-5.9,7.7]){let s=f5(o,10.3,3.75,8),c=e.block(s,0,16.6,t,null);for(let e of c)e.pt(1,0,1)[1]>10&&(e.win(e.len/2,{...i,w:1.5,sill:void 0}),e.win(e.len/2,{...a,w:1.35,sill:void 0}));for(let e of c)for(let t of[.85,2])e.arch(t,13.7,.95,2.1,n,.05),e.arch(t,13.7,.68,1.9,`#2c2224`,.1);e.ledge(s,1.55,1.85,.12,n),e.ledge(s,5.300000000000001,5.9,.12,n),e.ledge(s,12.5,13.1,.3,n),e.ledge(s,16.2,16.7,.55,`#a35245`),e.slope(f5(o,10.3,4.5,8),16.7,f5(o,10.3,.05,8),20.6,r),e.round(o,10.3,.12,.02,20.5,21.6,`#5c666d`,6)}let d=e.block($(-2.5,4.3,8,12.4),0,11.6,t,null)[0],f=d.len/2;d.rect(0,d.len,1.3,5,n);for(let[e,t,n]of[[f-2.15,1.35,2.7],[f,1.9,3.1],[f+2.15,1.35,2.7]])d.arch(e,1.7000000000000002,t,n,`#33211f`,.1);d.rect(f-.6,f+.6,1.7000000000000002,3.8000000000000003,`#6e4a33`,.14);for(let e=0;e<26;e++)for(let t=0;t<2;t++)(e+t)%2&&d.rect(e*.26,e*.26+.24,5.050000000000001+t*.26,5.290000000000001+t*.26,n,.06);d.box(0,d.len,5.699999999999999,5.949999999999999,0,.18,n),d.box(0,d.len,6.800000000000001,7,0,.2,n);for(let e=.3;e<d.len;e+=.45)d.box(e-.08,e+.08,5.949999999999999,6.800000000000001,0,.14,n);for(let e=0;e<5;e++)d.arch(f+(e-2)*1.28,7.050000000000001,1,2.6,`#33211f`,.06);for(let e=0;e<6;e++){let t=f+(e-2.5)*1.28;d.box(t-.12,t+.12,7,9.1,0,.18,n)}d.box(-.2,d.len+.2,11.2,11.7,0,.5,`#a35245`),e.poly([d.pt(-.3,11.7,.6),d.pt(d.len+.3,11.7,.6),d.pt(d.len+.3,17,-5),d.pt(-.3,17,-5)],r,[0,1,1]);for(let t of[-.4,2.2]){let n=$(t-.95,t+.95,8.6,11.2);e.block(n,11.8,14.6,`#6c777e`,null)[0].win(.95,{w:1.2,h:1.1,v:13.2,bars:[2,2],frame:`#e4dfd3`}),e.slope($(t-1.2,t+1.2,8.4,11.5),14.6,$(t,t+.01,9.9,9.91),17.4,r)}for(let t=0;t<4;t++)e.block($(-1.9,3.7,12.4,14.6-t*.55),0,1.25+t*.15,n,`#ddd6c8`);return{name:`Foust Building`,replaces:[`Foust Building`],kit:e}}(),function(e){let t=new m5(-776.2,365,8,e(-776.2,365)-.05),n=`#c56c51`,r=`#d9d3c5`,i=1.75;for(let e of[-1,1])for(let a of[-1,1]){let o=[e*i,e*1.13].sort((e,t)=>e-t),s=[a*i,a*1.13].sort((e,t)=>e-t),c=$(o[0],o[1],s[0],s[1]);t.block(c,0,9.9,n,null),t.block($(o[0]-.12,o[1]+.12,s[0]-.12,s[1]+.12),0,.6,r,r),t.bump(c,9.9)}let a=$(-1.75,i,-1.75,i);a.forEach((e,i)=>{let o=new h5(t,e,a[(i+1)%4]);o.spandrel(.62,o.len-.62,3.5,5.1,.5,n),o.spandrel(.62,o.len-.62,8.2,9.9,.5,n),o.box(-.08,o.len+.08,5.1,5.4,-.55,.08,r)}),t.cap($(-1.85,1.85,-1.85,1.85),9.9,`#8a4c39`,-1),t.block($(-1.85,1.85,-1.85,1.85),9.9,12.5,`#f6f4ee`,null).forEach(e=>{let t=e.len/2;e.shape(f5(t,11.2,.98,24),`#2b3036`,.05),e.shape(f5(t,11.2,.88,24),`#ffffff`,.09);for(let n=0;n<12;n++){let r=n/12*Math.PI*2;e.rect(t+Math.sin(r)*.72-.035,t+Math.sin(r)*.72+.035,11.2+Math.cos(r)*.72-.07,11.2+Math.cos(r)*.72+.07,`#2b3036`,.12)}e.rect(t-.04,t+.04,11.2,11.85,`#2b3036`,.13),e.shape([[t,11.16],[t+.42,11.4],[t+.42,11.47],[t,11.24]],`#2b3036`,.13)}),t.ledge($(-1.85,1.85,-1.85,1.85),12.4,12.65,.25,`#ffffff`),t.slope($(-2.1,2.1,-2.1,2.1),12.65,$(-.02,.02,-.02,.02),14.3,`#a9b3b9`);for(let[e,n,r,i]of[[0,0,8.6,.42],[-.55,.5,8.4,.28],[.55,-.5,8.4,.28],[0,0,7.4,.5],[.6,.5,7.3,.3],[-.6,-.5,7.3,.3],[0,0,6.2,.55]])t.round(e,n,i,i*.55,r-i*.9,r-i*.2,`#b99a55`,10),t.cap(f5(e,n,i,10,0),r-i*.9,`#6e5a30`,-1),t.round(e,n,i*.55,i*.3,r-i*.2,r,`#b99a55`,10);return t.block($(-.05,.05,-.05,.05),5.4,9.8,`#33383d`,null),{name:`Vacc Bell Tower`,replaces:[],kit:t}}(e),function(){let e=new m5(-511,404,-6.74,246.28),t=`#c26852`,n=`#a55443`,r=`#eceae4`,i=e.block($(-11.5,26.3,-25.5,-9),0,15.5,t,`#efede8`);e.ledge($(-11.5,26.3,-25.5,-9),15.2,15.6,.1,r);let a=i[2];a.rect(6,a.len-1.5,0,6.2,`#7a382c`);for(let t=8;t<a.len-2;t+=6.6){a.rect(t-.5,t+.5,7.4,14,n),a.box(t-.5,t+.5,6.1,7.2,0,.35,`#b9b5ab`);let i=a.pt(t,0,.55);e.round(i[0],i[1],.42,.42,0,6.2,r,12),a.rect(t+2.2,t+4.6,.4,3,`#cfd6d8`,.09)}a.text(`WEATHERSPOON ART MUSEUM`,11.5,13.9,17,1.05,`#f4f4f0`,.12,`700 100px Trebuchet MS, sans-serif`),i[3].win(4,{w:3,h:3.4,v:9,bars:[3,2],frame:r});let o=[[-22.9,25.1],[-10.4,25.1],[-10.4,6.9],[26.3,6.9],[26.3,-9],[-11.5,-9],[-11.5,-10.4],[-24.2,-10.5],[-26,-9.9],[-27,-8.8],[-26.2,-6.9],[-22.9,-6.2]],s=e.block(o,0,13.2,t,`#f1efea`);e.ledge(o,12.9,13.3,.1,r);let c=s.find(e=>e.len>36&&e.pt(1,0,1)[1]>6);c.glazing(14.5,18.5,2,13,3,6,`#7c98a3`,`#c9ccc9`),c.text(`WEATHERSPOON ART MUSEUM`,28,11.7,9.5,.6,`#f4f4f0`,.12,`700 100px Trebuchet MS, sans-serif`);let l=f5(-3,-4.4,7.6,20,.5,3.6);e.block(l,13.2,16.6,`#c98d7c`,`#f1efea`),e.ledge(l,16.1,16.7,.2,r);let u=new h5(e,[-11.5,-10.4],[-22.9,-10.5]);u.glazing(3.4,8.4,2,7,5,3,`#8fb0b8`,r),u.shape([[3.2,7],[8.6,7],[5.9,9]],`#a9c4ca`,.06);for(let[t,n]of[[-13.4,9.5],[-16,10.5],[-18.6,9.5],[-21.2,8.5]])e.round(t,-13.6,.42,.42,0,n,r,12),e.bump($(t-.4,t+.4,-14,-13.2),n);let d=(e,t)=>[29.6+e*2.5,-26.1+t*2.5],f=(e,t)=>[29.6+e*2.2,-26.1+t*2.2],p=[d(-1,1),d(1,1),d(1,-1),d(-1,-1)];for(let t of[-1,1])for(let n of[-1,1]){let i=d(t,n),a=f(t,n);e.slope($(i[0]-.5,i[0]+.5,i[1]-.5,i[1]+.5),0,$(a[0]-.4,a[0]+.4,a[1]-.4,a[1]+.4),t>0?17.6:16.4,r,r),e.bump($(i[0]-.5,i[0]+.5,i[1]-.5,i[1]+.5),16)}e.block(p,6,16,`#dddcd4`,`#efede8`).forEach(e=>{e.glazing(.3,e.len-.3,6.6,11,4,1,`#7c98a3`,`#c9ccc9`),e.glazing(.3,e.len-.3,11.4,15.7,3,2,`#e3e2da`,`#b5b3a8`)}),e.cap(p,6,`#c4c1b6`,-1),e.block($(26.3,27.3,-25.4,-21.5),6.6,11,`#c9ccc9`,r).forEach(e=>e.glazing(0,e.len,6.6,11,3,1,`#a9c0c6`,`#d9dad5`));for(let r of[$(-10.4,7.6,24.8,25.2),$(12.4,26.5,24.8,25.2),$(26.1,26.5,6.9,24.8)])e.block(r,0,4.9,t,n),e.bump(r,4.9);for(let t of[7.9,12.1])e.round(t,25,.4,.4,0,5.5,r,12);return{name:`Weatherspoon Art Museum`,replaces:[`Weatherspoon Art Museum`],kit:e}}(),function(){let e=new m5(-1286,-1474,2.2,238.9),t={w:2.6,h:2.6,bars:[2,3],frame:`#f5f3ec`,glass:`#7d99a6`,rim:.16},n=[1.2,5.2,9.1],r=[[16.3,-41.8],[16.3,-12.2],[18.1,-11.8],[18.1,11.9],[15.8,11.9],[15.7,42.6],[8.9,42.7],[8.9,39.5],[-2.9,39.5],[-2.9,11.8],[-31.3,11.9],[-31.2,-12.9],[-1.9,-12.9],[-1.9,-39.4],[10.3,-39.4],[10.3,-41.7]],i=e.block(r,-1.5,12.6,g5,y5);e.ledge(r,12.3,12.7,.12,_5),e.block($(-2.9,18.1,-12,11.9),12.5,13.4,g5,y5),e.block($(-31.2,-2.9,-12.9,11.8),12.5,13.3,g5,y5),e.block($(-31.2,-26,-12.9,11.8),13.2,14.5,g5,y5);let a=(e,t,n,r=1.05)=>{e.box(t-r/2,t+r/2,-1.5,n,0,.5,g5),e.box(t-r/2-.06,t+r/2+.06,4.55,4.85,0,.58,_5),e.box(t-r/2-.06,t+r/2+.06,8.5,8.75,0,.55,_5),e.box(t-r/2-.05,t+r/2+.05,n,n+.35,-.35,.56,_5),e.box(t-r/4,t+r/4,n+.35,n+.65,-.15,.35,_5)},o=e=>e.pt(1,0,1)[0]-e.pt(1,0,0)[0]>.9,s=e=>e.pt(1,0,1)[0]-e.pt(1,0,0)[0]<-.9;for(let e of i)if(o(e)&&e.len>28){let r=e.p[1]>0,i=(e.len-6.4)/3,o=r?6.4:0;for(let r=0;r<3;r++)for(let a of n)for(let n of[-1.75,1.75])e.win(o+i*(r+.5)+n,{...t,v:a});for(let t=0;t<=3;t++)a(e,Math.min(e.len-.6,Math.max(.6,o+i*t)),13);a(e,r?.6:e.len-.6,13)}else if(!o(e)&&e.len>11){if(s(e)&&e.len>20&&e.p[0]>-10)for(let r of n)e.row(3.6,{...t,w:2.4,v:r},1);else if(e.p[0]<-2&&!s(e)&&e.len>25){for(let t=0;t<=5;t++)a(e,.6+(e.len-1.2)*t/5,13.6);for(let n=0;n<5;n++)e.win(.6+(e.len-1.2)*(n+.5)/5,{...t,w:2.8,h:5.6,v:4.6,bars:[3,5]})}}let c=i.find(e=>o(e)&&e.len>20&&e.len<26),l=c.len/2;c.box(0,c.len,12.6,13.5,-.3,0,g5);for(let e of[.6,l-5.1,l+5.1,c.len-.6])a(c,e,14.1,1.15);for(let e of[l-1.65,l+1.65])c.box(e-.35,e+.35,9,14.4,0,.4,g5),c.box(e-.4,e+.4,14.4,14.8,-.3,.45,_5);for(let e=l-4.2;e<l+4.4;e+=1.2)c.box(e-.35,e+.35,13.5,14.2,-.3,.15,`#96463a`);for(let e of[-1,1])for(let r of[3,5.9]){let i=e<0?r-.55:c.len-r+.55;for(let e of n)c.win(i,{...t,w:2.3,v:e})}for(let e of[l-3.3,l,l+3.3])for(let r of n.slice(1))c.win(e,{...t,w:2.2,v:r+(r<6?.9:0),h:r<6?2:2.6});c.box(l-4.5,l+4.5,-1,5.1,0,.75,_5),c.box(l-4.7,l+4.7,4.4,4.6,0,.9,`#c5bca6`),c.box(l-4.7,l+4.7,5.1,5.5,0,.9,_5);let u=c.shift(.75);for(let e of[l-2.9,l,l+2.9])u.arch(e,0,2.2,3.7,`#b9b09a`,.04),u.arch(e,0,1.8,3.45,`#3b4652`,.08),u.rect(e-.03,e+.03,0,2.4,`#8d99a5`,.12),u.rect(e-.9,e+.9,2.35,2.45,`#8d99a5`,.12);for(let e of[l-4.35,l-1.45,l+1.45,l+4.35])c.box(e-.14,e+.14,2.7,3.3,.75,1.05,`#f2c65c`);for(let t of[-1,1]){let n=t<0?.4:l+5.6,r=t<0?l-5.6:c.len-.4;c.box(n,r,-1,1.1,3.2,3.6,g5),c.box(n-.05,r+.05,1.1,1.25,3.12,3.68,_5);let i=c.pt(n,0,3.2),a=c.pt(r,0,3.6);e.bump($(Math.min(i[0],a[0]),Math.max(i[0],a[0]),Math.min(i[1],a[1]),Math.max(i[1],a[1])),1.2)}e.round(24.5,-5,.09,.05,-.5,13,`#c9cdd2`,8),e.bump($(24.4,24.6,-5.1,-4.9),13);let d=(t,n,r,i)=>{let a=e.local(t,n),o=e.local(r,i),s=Math.hypot(o[0]-a[0],o[1]-a[1]),c=[(o[0]-a[0])/s,(o[1]-a[1])/s],l=[-c[1]*2.5,c[0]*2.5],u=[[a[0]+l[0],a[1]+l[1]],[o[0]+l[0],o[1]+l[1]],[o[0]-l[0],o[1]-l[1]],[a[0]-l[0],a[1]-l[1]]];e.cap(u,4.4,`#cfc9ba`),e.cap(u,4.05,v5,-1),e.block(u,7.9,8.1,b5,b5),e.cap(u,7.9,`#aeb8bd`,-1);for(let t of[new h5(e,u[0],u[1]),new h5(e,u[2],u[3])]){let n=Math.max(1,Math.round(t.len/4.3)),r=t.len/n;for(let e=0;e<n;e++)t.spandrel(r*e+.35,r*(e+1)-.35,2,4.4,.35,v5);t.box(0,t.len,4.4,5.4,-.25,0,v5),t.box(0,t.len,5.4,5.55,-.3,.06,_5);for(let i=0;i<=n;i++){let n=Math.min(t.len-.4,Math.max(.4,r*i)),a=t.pt(n,0,-.1);t.box(n-.42,n+.42,-1.5,5.8,-.5,.25,g5),t.box(n-.47,n+.47,5.8,6,-.55,.3,_5),t.box(n-.07,n+.07,6,7.9,-.2,-.05,`#5d6b75`),e.bump($(a[0]-.4,a[0]+.4,a[1]-.4,a[1]+.4),5.8)}}};return d(-1276.6,-1515.8,-1275.8,-1542),d(-1275.8,-1546,-1250.5,-1561.5),d(-1281.2,-1430.4,-1281.6,-1407),d(-1280,-1403.5,-1257,-1388.3),{name:`Grimsley High School`,replaces:[`Main Building 100-317`],kit:e}}(),function(e){let t=new m5(-1434,-1812,0,240.5),n=t=>e(t[0]-1434,t[1]-1812)-240.5,r=(e,t)=>[e+1434,t+1812],i=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],a=(e,r,i,a=t.decal)=>t.poly(e.map(e=>[e[0],e[1],n(e)+i]),r,[0,0,1],a),o=[[[r(-1490.4,-1800.3),r(-1475,-1827),r(-1459.4,-1846.4),r(-1444.5,-1859.8),r(-1426.6,-1872.9)],[r(-1507.6,-1808),r(-1490.3,-1837.7),r(-1473,-1858.3),r(-1455.1,-1875),r(-1435.9,-1888.4)]],[[r(-1376.6,-1828.2),r(-1384,-1812.8),r(-1398.6,-1792),r(-1419.6,-1770.8),r(-1439.9,-1756.1)],[r(-1359.2,-1820.6),r(-1368.4,-1803),r(-1384.7,-1779.5),r(-1403.9,-1759.9),r(-1430.6,-1739.9)]]];for(let[e,r]of o)for(let o=0;o+1<e.length;o++)for(let s=0;s<2;s++){let c=(t,n)=>{let a=(s+t)/2;return i(i(e[o],e[o+1],a),i(r[o],r[o+1],a),n)};for(let e=0;e<17;e++){let r=e/17,i=(e+1)/17,o=r+.4/17,s=r+.75/17;a([c(0,r),c(1,r),c(1,i),c(0,i)],e%2?`#c3c7c6`:`#cdd1cf`,.07);let l=[c(.05,o),c(.95,o),c(.95,s),c(.05,s)],u=l.map(e=>n(e)+.45),d=c(.5,0),f=c(.5,1),p=[d[0]-f[0],d[1]-f[1],0];t.poly(l.map((e,t)=>[e[0],e[1],u[t]]),`#eef0ed`,[0,0,1]),t.poly([[...l[0],u[0]],[...l[1],u[1]],[...l[1],u[1]-.16],[...l[0],u[0]-.16]],`#9fa7a8`,p)}}let s=r(-1387,-1772),c=[.66,-.75],l=[-.75,-.66],u=(e,t)=>[s[0]+c[0]*e+l[0]*t,s[1]+c[1]*e+l[1]*t],d=[u(-5.5,-3),u(5.5,-3),u(5.5,3),u(-5.5,3)];for(let e of t.block(d,5,12.7,`#eef0ec`,b5))e.glazing(.4,e.len-.4,9.6,11.8,Math.round(e.len/1.6),1,`#54707f`,`#f5f5f0`);t.bump(d,12.7);let f=r(-1420.2,-1872.1),p=r(-1491.9,-1791.7),m=r(-1376.4,-1833.1),h=(e,t)=>{let n=.5+e/107.7,r=.5+t/58.6;return[f[0]+(p[0]-f[0])*n+(m[0]-f[0])*r,f[1]+(p[1]-f[1])*n+(m[1]-f[1])*r]},g=(e,t,n,r,i,o)=>{let s=Math.max(1,Math.ceil((t-e)/4)),c=Math.max(1,Math.ceil((r-n)/4));for(let l=0;l<s;l++)for(let u=0;u<c;u++){let d=e+(t-e)*l/s,f=e+(t-e)*(l+1)/s,p=n+(r-n)*u/c,m=n+(r-n)*(u+1)/c;a([h(d,p),h(f,p),h(f,m),h(d,m)],i,o)}},_=24.4,v=52.4;for(let e of[-1,1])g(Math.min(e*44,e*v),Math.max(e*44,e*v),-24.4,_,`#34507f`,.07),g(-52.4,v,e*_-.11,e*_+.11,`#ffffff`,.1),g(e*v-.11,e*v+.11,-24.4,_,`#ffffff`,.1);for(let e=0;e<=20;e++){let t=-44+88*e/20;g(t-.11,t+.11,-24.4,_,`#ffffff`,.1)}for(let e of[-1,1]){let r=h(e*53,0),i=n(r),a=h(e*53,-3.6),o=h(e*53,3.6),s=`#f4c63d`;t.round(r[0],r[1],.1,.1,i-.3,i+3,s,8),t.bump($(r[0]-.12,r[0]+.12,r[1]-.12,r[1]+.12),i+3);for(let e of[a,o])t.round(e[0],e[1],.07,.07,i+3,i+9,s,6);let c=new h5(t,a,o);c.box(0,c.len,i+2.92,i+3.08,-.08,.08,s),c.shift(-.08).wall(i+2.92,i+3.08,s)}return{name:`Jamieson Stadium`,replaces:[`Comer Family Building`,[-1469,-1846]],kit:t,edit:e=>{e.f=1}}}(e)]}((e,t)=>h.at(e,t))),_=new c9(m,d,h,(e,t)=>g.open(e,t)),v=function(){let e=11,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=new tl(new hf(1,2),new ip({color:`#ffffff`,emissive:`#dfeaf5`,emissiveIntensity:.55,fog:!1}),110),r=new q,i=new _n;for(let e=0;e<22;e++){let a=t()*6.283,o=700+t()*2300,s=Math.cos(a)*o,c=Math.sin(a)*o,l=430+t()*260,u=45+t()*50;for(let a=0;a<5;a++)n.setMatrixAt(e*5+a,r.compose(new G(s+(a-2)*u*.85,l+t()*u*.2,c+(t()-.5)*u*.7),i,new G(u*(1.05-Math.abs(a-2)*.24),u*(.6-Math.abs(a-2)*.14),u*.8)))}return n.frustumCulled=!1,n}(),y=new fS(d,hS),b=new l5(e.domElement,pS(`pad`),pS(`jump`)),x=new aS(r,h,g,_),S=new _x(h,g,_);x.solid=(e,t,n,r)=>S.push(e,t,n,r);let C=new Ex(r,(e,t)=>h.at(e,t)),w=new mx(d,h,pS(`labels`),(e,t)=>g.sight(e,t));n.add(y.group,g.group,_.group,x.object,x.you.shade.ground,S.object),s3||n.add(v);let E=Z.grid,D=s3?new E4(e,n,{x0:d.x0,z0:d.z0,w:E.cols*E.chunk,h:E.rows*E.chunk,base:d.ybase},a,c):null,O=s3?new n3(e,n,d.ybase,d.classes.indexOf(`water`)):null,k=s3?new i3(e,a,new J(Q?.low??Z.sky.horizon),d.ybase):null;s3&&g.mark();let A=Q?.night===1?new _4(d.streets,(e,t)=>h.at(e,t),(e,t)=>g.inside(e,t)<0,[d.x0,d.z0,Math.max(E.cols,E.rows)*E.chunk]):null;A&&n.add(A.group);let j=Q?.night===1&&g2.plane&&k?new S7(e,[g.group],[a,c,...A?[A.group]:[]]):null;j&&k.reflect(j);let ee=Q?.rain&&k?new T7(k.depth):null;if(ee&&k.over(ee.object),Q){let e=new hi;e.renderOrder=3,e.add(i),n.add(e),y.group.renderOrder=2,_.group.renderOrder=1}document.body.classList.toggle(`night`,Q?.night===1);let M=()=>{let e=(e,t,n)=>{let r=c3.uBeam.value[e];if(!t){r.w=0;return}let i=Math.sin(t.yaw*n),a=-Math.cos(t.yaw*n);r.set(t.pos.x+i*2.15,t.pos.y+.62,t.pos.z+a*2.15,1),c3.uAim.value[e].set(i,-.05,a).normalize()};e(0,S,Math.PI/180);let t=r.position,n=(ot?.cars??[]).filter(e=>e.on&&e.pos.distanceToSquared(t)<8100).sort((e,n)=>e.pos.distanceToSquared(t)-n.pos.distanceToSquared(t));for(let t=1;t<5;t++)e(t,n[t-1]??null,1)},N=(e,t)=>{let[n,r,i]=d.lat,[a,o,s]=d.lon,c=n*o-r*a;return[((e-i)*o-r*(t-s))/c,(n*(t-s)-a*(e-i))/c]},P=`walk`,te=0,F=document.createElement(`button`);F.id=`mode`,F.textContent=`Fly`;let I=document.createElement(`button`);I.id=`drive`;let ne=()=>({walk:x.yaw,drive:S.yaw,fly:C.yaw})[P],L=e=>{if(e===`fly`&&P!==`fly`)C.go(r.position.x,r.position.y+25,r.position.z,ne(),-20);else if(e===`walk`&&P===`fly`)x.go(r.position.x,r.position.z,C.yaw);else if(e===`walk`&&P===`drive`){let[e,t]=S.door();S.speed=0,x.go(e,t,S.view,S.pos.y)}if(e===`drive`&&P!==`drive`){let e=P===`fly`?r.position:x.pos,t=P===`fly`?-1e9:x.pos.y;e.distanceTo(S.pos)>Z.car.reach?S.call(d.streets,e.x,e.z,ne(),t):S.view=S.yaw}P=e,x.object.visible=e===`walk`,F.setAttribute(`aria-pressed`,String(e===`fly`)),document.body.classList.toggle(`walk`,e===`walk`),pS(`jump`).textContent=e===`drive`?`Brake`:`Jump`,pS(`jump`).setAttribute(`aria-label`,pS(`jump`).textContent),I.setAttribute(`aria-pressed`,String(e===`drive`)),I.textContent=e===`drive`?`Get out`:`Drive`,document.body.classList.toggle(`drive`,e===`drive`),pS(`help`).classList.remove(`off`),clearTimeout(te),te=window.setTimeout(()=>pS(`help`).classList.add(`off`),12e3),pS(`help`).textContent=mS[e]},re=e=>{let t=Z.views[e];if(t.walk&&P===`walk`){let[e,n]=N(t.walk.lat,t.walk.lon);x.go(e,n,t.walk.yaw);return}if(t.walk&&P===`drive`){let[e,n]=N(t.walk.lat,t.walk.lon);S.call(d.streets,e,n,t.walk.yaw,-1e9);return}L(`fly`);let[n,r]=N(t.lat,t.lon);C.go(n,h.at(n,r)+t.height,r,t.yaw,t.pitch)};Z.views.forEach((e,t)=>{let n=document.createElement(`button`);n.textContent=e.name,n.onclick=()=>{re(t),n.blur()},pS(`views`).append(n)});let ie=()=>L(P===`fly`?`walk`:`fly`);F.onclick=()=>{ie(),F.blur()};let ae=()=>L(P===`drive`?`walk`:`drive`);I.onclick=()=>{ae(),I.blur()};let oe=document.createElement(`button`);oe.id=`look`;let se={night:`day`,day:`simple`,simple:`night`}[u4];oe.textContent={night:`Rainy night`,day:`Sunny day`,simple:`Simple graphics`}[se],oe.title={night:`Switch to a rainy night with city lights`,day:`Switch to a sunny day`,simple:`Switch to the lighter cartoon look`}[se];let ce=(e,t)=>{let n=P===`drive`?S.pos:P===`fly`?r.position:x.pos;try{sessionStorage.setItem(`gq-at`,JSON.stringify([n.x,n.z,ne()]))}catch{}let i=new URL(location.href);e===`look`&&i.searchParams.delete(`style`),i.searchParams.set(e,t),location.replace(i)};oe.onclick=()=>{(function(e){try{localStorage.setItem(i4,e)}catch{}})(se),ce(`look`,se)};let le=document.createElement(`button`),ue=pS(`graphics`);le.textContent=`Graphics`,le.onclick=()=>{ue.showModal(),le.blur()},ue.querySelector(`button`).onclick=()=>ue.close(),ue.onclick=e=>{e.target===ue&&ue.close()};for(let e of ue.querySelectorAll(`[name=level]`))e.checked=e.value===c2,e.onchange=()=>{l2(e.value),ce(`gfx`,e.value)};let de=ue.querySelector(`#blur`);de.checked=g2.blur>0,de.onchange=()=>function(e){g2.blur=+!!e,s2(r2,e?`on`:`off`)}(de.checked),pS(`views`).append(I,F,oe,le),addEventListener(`keydown`,e=>{e.code!==`KeyE`||e.repeat||e.ctrlKey||e.metaKey||P===`fly`||fe.open||ae()}),addEventListener(`keydown`,e=>{e.code!==`KeyF`||e.repeat||e.ctrlKey||e.metaKey||ie()});let fe=new T5(d,pS(`mini`).querySelector(`canvas`),pS(`map`),(e,t)=>{P===`fly`?C.go(e,h.at(e,t)+Math.max(60,C.above()),t,C.yaw,C.pitch):P===`drive`?S.call(d.streets,e,t,S.yaw,-1e9):x.visit(e,t)});addEventListener(`keydown`,e=>{e.code!==`KeyM`||e.repeat||e.ctrlKey||e.metaKey||(fe.open?fe.hide():fe.show())}),L(`walk`),re(0),S.call(d.streets,x.pos.x,x.pos.z-9,x.yaw,-1e9);let pe=new URLSearchParams(location.search).get(`cam`)?.split(`,`).map(Number);if(pe?.length===5&&pe.every(Number.isFinite)){L(`fly`);let[e,t]=N(pe[0],pe[1]);C.go(e,h.at(e,t)+pe[2],t,pe[3],pe[4])}try{let e=JSON.parse(sessionStorage.getItem(`gq-at`)??`null`);sessionStorage.removeItem(`gq-at`),e?.length===3&&e.every(Number.isFinite)&&(x.go(e[0],e[1],e[2]),S.call(d.streets,x.pos.x,x.pos.z,e[2],x.pos.y))}catch{}let me=()=>{e.setSize(innerWidth,innerHeight,!1),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()};addEventListener(`resize`,me),me();let he=performance.now(),ge=0,_e=!1,ve=[],ye=pS(`here`).querySelector(`b`),be=pS(`here`).querySelector(`span`),xe=(e,t)=>{let n=g.nearest(e,t,Z.nearby.named,e=>!!e.n),r=n?.d??Z.nearby.named,i=null;for(let n of d.landmarks){let a=Math.hypot(n.x-e,n.z-t);a<r&&(r=a,i=n)}if(i)return{text:i.name,p:new G(i.x,i.y+14,i.z)};if(n)return{text:n.b.n,b:n.b};let a=g.nearest(e,t,Z.nearby.address,e=>!!e.a);return a&&{text:a.b.a}},Se=new G,Ce=0,we=a=>{let o=Math.min((a-he)/1e3,.1);he=a,b.read();let s=P===`fly`;if(s?C.update(o,b):P===`walk`&&x.update(o,b),S.update(o,P===`drive`?b:null),P===`drive`&&S.follow(r,o,b),b.clear(),r.updateMatrixWorld(),i.position.copy(r.position),s3){let e=s?Math.max(0,C.above()):0,t=n.fog;if(t.near=(Q?.fog[0]??Z.sky.fogNear)+e,t.far=(Q?.fog[1]??Z.sky.fogFar)+e*3,Q?.night===1){let e=Math.min(8e3,Math.ceil(t.far/200)*200+200);r.far!==e&&(r.far=e,r.updateProjectionMatrix(),i.scale.setScalar(e/6600))}A?.update(r.position.x,r.position.z)}let c=s?r.position:P===`drive`?S.pos:x.pos;if(a-ge>150){ge=a,ve=[...document.querySelectorAll(`nav button, #here, #mini, h1`)].map(e=>e.getBoundingClientRect()),y.update(c.x,c.z,s?C.above():0);let e=px(d.streets,c.x,c.z),t=d.lat[0]*c.x+d.lat[1]*c.z+d.lat[2],n=d.lon[0]*c.x+d.lon[1]*c.z+d.lon[2],r=e.d<60?e.name:`Off street`,i=P===`walk`?xe(c.x,c.z):null;if(ye.textContent=i?.text??r,i&&(i.b||i.p)){let e=i.b?.t[0][1][0][0],t=e?e.length/2:1,n=0,r=0;e?.forEach((e,i)=>{i%2?r+=e/20/t:n+=e/20/t}),w.beside={text:i.text,p:i.p??new G(n,Math.min(i.b.t[0][0]+2,c.y+11),r)}}else w.beside=null;be.textContent=P===`drive`?`Driving`:s?`${t.toFixed(5)}, ${n.toFixed(5)} · ground ${Math.round(h.at(c.x,c.z)*3.28084)} ft`:i?r:`Greensboro, NC`}if(w.update(r,s?1:.35,ve,a),_.clear.value=s?1:r.position.distanceTo(c)+.5,P===`drive`){let e=String(Math.round(Math.abs(S.speed)*2.237));Te.textContent!==e&&(Te.textContent=e)}at&&(at.update(o),at.group.visible=!s||C.above()<400),et.setFromProjectionMatrix(tt.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse.copy(r.matrixWorld).invert())),h8.view=et,h8.eye.copy(r.position),A?.show(et),_.update(c.x,c.z,s?C.above():0,tt,et),ot&&(ot.people={bots:Ee?.bots??[],you:P===`walk`?x.pos:null}),ot?.update(o,c.x,c.z,s&&C.above()>320,rt),Ee&&(Ee.signals=at,Ee.traffic=ot,Ee.update(o,c.x,c.z,s&&C.above()>140,P===`walk`?{x:c.x,z:c.z,still:x.still}:null,rt)),v.position.x=a*.0025%1600-800,fe.draw(c.x,c.z,ne(),P===`drive`?null:S.pos);let l=_e||y.ready(c.x,c.z,120)||st&&y.idle;D&&l&&D.step(c.x,c.z,y.version,st),c3.uTime.value=a/1e3%3600,A&&M(),ee?.update(r.position,s&&C.above()>120),O?.update(o,c,P!==`fly`&&c.y-h.at(c.x,c.z)<.4,s&&C.above()>90,y.version);let u=x.you.shade;if(P===`walk`&&x.object.visible?(A&&(u.dark=A.aim(x.pos,u.to)),u.render(e,x.object.position,o)):u.ground.visible=!1,k){let e=Math.min(60,Math.hypot(c.x-Se.x,c.z-Se.z)/Math.max(o,.001));Se.copy(c),Ce+=(e-Ce)*Math.min(1,o*8),k.dt=o,k.motion=s?0:P===`drive`?gn.smoothstep(Ce,3,18):.8*gn.smoothstep(Ce,6,10.5)}if(j){let e=P===`drive`?S.pos:x.pos;j.level=h.at(e.x,e.z)+.02}t.render(()=>k?k.render(n,r):e.render(n,r),a),!_e&&l&&(_e=!0,pS(`loading`).classList.add(`done`),performance.mark(`playable`),R(),it())},Te=pS(`speed`).querySelector(`b`),Ee=null,et=new al,tt=new q,nt=new G,rt=(e,t,n)=>et.containsPoint(nt.set(e,t+1,n))&&g.sight(r.position,nt)===1,it=()=>void o6(`${hS}paths.gqz`).then(e=>{let t=new bx(e,d,g);A?.walks(t,(e,t)=>h.at(e,t),(e,t)=>g.inside(e,t)<0),Ee=new wx(t,h,g,_,S),n.add(Ee.object),window.gq&&(window.gq.crowd=Ee)}).catch(e=>console.warn(`no people today`,e)),at=null,ot=null,R=()=>void o6(`${hS}roads.gqz`).then(e=>{let t=JSON.parse(new TextDecoder().decode(e)),r=new t7(t,d);at=new c7(t,h),ot=new x7(r,h,at,S,g),n.add(at.group,ot.object),x.solid=(e,t,n,r)=>S.push(...ot.push(...at.push(e,t,n),n,r),n,r),S.solid=(e,t,n,r)=>ot.push(e,t,n,r),window.gq&&Object.assign(window.gq,{roads:r,signals:at,traffic:ot})}).catch(e=>console.warn(`no traffic today`,e)),st=!1;y.update(x.pos.x,x.pos.z,0),y.loadFar().then(()=>{st=!0}),e.setAnimationLoop(we),new URLSearchParams(location.search).has(`debug`)&&Object.assign(window,{gq:{renderer:e,scene:n,cam:r,fly:C,walker:x,car:S,world:y,m:d,ground:h,buildings:g,input:b,trees:_,governor:t,bake:D,water:O,air:k,light:c3,minimap:fe,labels:w,nearby:xe,locate:N,setMode:L,frame:we,fx:g2}})})().catch(e=>{console.error(e),pS(`loading`).textContent=`Sorry, the map could not load. Please refresh.`});