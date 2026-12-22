var rl=0,Dp=1,sl=2;var eo=1,al=2,Zo=3,Vn=0,Lt=1,rn=2,to=0,Ko=1,Xp=2,bp=3,yp=4,pl=5;var no=100,hl=101,fl=102,ll=103,cl=104,dl=200,ul=201,wl=202,_l=203,Tp=204,Ap=205,gl=206,Ul=207,xl=208,Pl=209,ml=210,Ol=211,Wl=212,Hl=213,Gl=214,ha=0,fa=1,la=2,Do=3,ca=4,da=5,ua=6,wa=7,Ba=0,Sl=1,Dl=2,Ln=0,Ep=1,vp=2,Cp=3,Fp=4,Mp=5,Bp=6,os=7,up="attached",Xl="detached",$p=300,ui=301,Di=302,rs=303,ss=304,Wi=1e3,dn=1001,Xo=1002,Ot=1003,Jo=1004;var as=1005;var vt=1006,$a=1007;var Nn=1008;var sn=1009,Rp=1010,Ip=1011,er=1012,Ra=1013,Dn=1014,en=1015,Xn=1016,Ia=1017,Va=1018,io=1020,Vp=35902,Lp=35899,Np=1021,zp=1022,_n=1023,Fn=1026,zn=1027,La=1028,Na=1029,Xi=1030,za=1031;var ka=1033,ps=33776,hs=33777,fs=33778,ls=33779,Qa=35840,qa=35841,Ya=35842,ja=35843,Za=36196,Ka=37492,Ja=37496,e0=37488,t0=37489,cs=37490,n0=37491,i0=37808,o0=37809,r0=37810,s0=37811,a0=37812,p0=37813,h0=37814,f0=37815,l0=37816,c0=37817,d0=37818,u0=37819,w0=37820,_0=37821,g0=36492,U0=36494,x0=36495,P0=36283,m0=36284,ds=36285,O0=36286,bl=2200,yl=2201,Tl=2202,Ii=2300,Vi=2301,aa=2302,wp=2303,$i=2400,Ri=2401,Dr=2402,W0=2500,Al=2501,kp=0,us=1,tr=2,El=3200;var ws=0,vl=1,bn="",xt="srgb",Jt="srgb-linear",Xr="linear",wt="srgb";var pa=7680;var Cl=519,Fl=512,Ml=513,Bl=514,Qp=515,$l=516,Rl=517,qp=518,Yp=519,jp=35044;var Zp="300 es",un=2e3,bo=2001;function Gd(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}var Sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sd.Float16Array=Float16Array);function Dd(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function yo(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Il(){let o=yo("canvas");return o.style.display="block",o}var ff={},To=null;function br(...o){let e="THREE."+o.shift();To?To("log",e,...o):console.log(e,...o)}function Vl(o){let e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=o[1];t&&t.isStackTrace?o[0]+=" "+t.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ze(...o){o=Vl(o);let e="THREE."+o.shift();if(To)To("warn",e,...o);else{let t=o[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...o)}}function je(...o){o=Vl(o);let e="THREE."+o.shift();if(To)To("error",e,...o);else{let t=o[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...o)}}function wn(...o){let e=o.join(" ");e in ff||(ff[e]=!0,ze(...o))}function Ll(o,e,t){return new Promise(function(n,i){function r(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nl={[ha]:ha,[la]:ua,[ca]:ca,[Do]:da,[fa]:fa,[ua]:la,[wa]:wa,[da]:Do},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,Wr=Math.PI/180,Li=180/Math.PI;function yn(){let o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[o&255]+kt[o>>8&255]+kt[o>>16&255]+kt[o>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function ot(o,e,t){return Math.max(e,Math.min(t,o))}function Kp(o,e){return(o%e+e)%e}function Xd(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function bd(o,e,t){return o!==e?(t-o)/(e-o):0}function Hr(o,e,t){return(1-t)*o+t*e}function yd(o,e,t,n){return Hr(o,e,1-Math.exp(-t*n))}function Td(o,e=1){return e-Math.abs(Kp(o,e*2)-e)}function Ad(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Ed(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function vd(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Cd(o,e){return o+Math.random()*(e-o)}function Fd(o){return o*(.5-Math.random())}function Md(o){o!==void 0&&(lf=o);let e=lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(o){return o*Wr}function $d(o){return o*Li}function Rd(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function Id(o){return Math.pow(2,Math.ceil(Math.log2(o)))}function _s(o){return Math.pow(2,Math.floor(Math.log2(o)))}function Vd(o,e,t,n,i){let r=Math.cos,s=Math.sin,p=r(t/2),h=s(t/2),a=r((e+n)/2),f=s((e+n)/2),l=r((e-n)/2),c=s((e-n)/2),d=r((n-e)/2),u=s((n-e)/2);switch(i){case"XYX":o.set(p*f,h*l,h*c,p*a);break;case"YZY":o.set(h*c,p*f,h*l,p*a);break;case"ZXZ":o.set(h*l,h*c,p*f,p*a);break;case"XZX":o.set(p*f,h*u,h*d,p*a);break;case"YXY":o.set(h*d,p*f,h*u,p*a);break;case"ZYZ":o.set(h*u,h*d,p*f,p*a);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function H0(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jp(o,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return o;let t=H0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/t,-1)}function eh(o,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return o;let t=H0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*t)}var kn={DEG2RAD:Wr,RAD2DEG:Li,generateUUID:yn,clamp:ot,euclideanModulo:Kp,mapLinear:Xd,inverseLerp:bd,lerp:Hr,damp:yd,pingpong:Td,smoothstep:Ad,smootherstep:Ed,randInt:vd,randFloat:Cd,randFloatSpread:Fd,seededRandom:Md,degToRad:Bd,radToDeg:$d,isPowerOfTwo:Rd,ceilPowerOfTwo:Id,floorPowerOfTwo:_s,setQuaternionFromProperEuler:Vd,normalize:eh,denormalize:Jp},Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,p){let h=n[i+0],a=n[i+1],f=n[i+2],l=n[i+3],c=r[s+0],d=r[s+1],u=r[s+2],U=r[s+3];if(l!==U||h!==c||a!==d||f!==u){let _=h*c+a*d+f*u+l*U;_<0&&(c=-c,d=-d,u=-u,U=-U,_=-_);let w=1-p;if(_<.9995){let x=Math.acos(_),S=Math.sin(x);w=Math.sin(w*x)/S,p=Math.sin(p*x)/S,h=h*w+c*p,a=a*w+d*p,f=f*w+u*p,l=l*w+U*p}else{h=h*w+c*p,a=a*w+d*p,f=f*w+u*p,l=l*w+U*p;let x=1/Math.sqrt(h*h+a*a+f*f+l*l);h*=x,a*=x,f*=x,l*=x}}e[t]=h,e[t+1]=a,e[t+2]=f,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,i,r,s){let p=n[i],h=n[i+1],a=n[i+2],f=n[i+3],l=r[s],c=r[s+1],d=r[s+2],u=r[s+3];return e[t]=p*u+f*l+h*d-a*c,e[t+1]=h*u+f*c+a*l-p*d,e[t+2]=a*u+f*d+p*c-h*l,e[t+3]=f*u-p*l-h*c-a*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,s=e._order,p=Math.cos,h=Math.sin,a=p(n/2),f=p(i/2),l=p(r/2),c=h(n/2),d=h(i/2),u=h(r/2);switch(s){case"XYZ":this._x=c*f*l+a*d*u,this._y=a*d*l-c*f*u,this._z=a*f*u+c*d*l,this._w=a*f*l-c*d*u;break;case"YXZ":this._x=c*f*l+a*d*u,this._y=a*d*l-c*f*u,this._z=a*f*u-c*d*l,this._w=a*f*l+c*d*u;break;case"ZXY":this._x=c*f*l-a*d*u,this._y=a*d*l+c*f*u,this._z=a*f*u+c*d*l,this._w=a*f*l-c*d*u;break;case"ZYX":this._x=c*f*l-a*d*u,this._y=a*d*l+c*f*u,this._z=a*f*u-c*d*l,this._w=a*f*l+c*d*u;break;case"YZX":this._x=c*f*l+a*d*u,this._y=a*d*l+c*f*u,this._z=a*f*u-c*d*l,this._w=a*f*l-c*d*u;break;case"XZY":this._x=c*f*l-a*d*u,this._y=a*d*l-c*f*u,this._z=a*f*u+c*d*l,this._w=a*f*l+c*d*u;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],p=t[5],h=t[9],a=t[2],f=t[6],l=t[10],c=n+p+l;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-a)*d,this._z=(s-i)*d}else if(n>p&&n>l){let d=2*Math.sqrt(1+n-p-l);this._w=(f-h)/d,this._x=.25*d,this._y=(i+s)/d,this._z=(r+a)/d}else if(p>l){let d=2*Math.sqrt(1+p-n-l);this._w=(r-a)/d,this._x=(i+s)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+l-n-p);this._w=(s-i)/d,this._x=(r+a)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,s=e._w,p=t._x,h=t._y,a=t._z,f=t._w;return this._x=n*f+s*p+i*a-r*h,this._y=i*f+s*h+r*p-n*a,this._z=r*f+s*a+n*h-i*p,this._w=s*f-n*p-i*h-r*a,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,s=e._w,p=this.dot(e);p<0&&(n=-n,i=-i,r=-r,s=-s,p=-p);let h=1-t;if(p<.9995){let a=Math.acos(p),f=Math.sin(a);h=Math.sin(h*a)/f,t=Math.sin(t*a)/f,this._x=this._x*h+n*t,this._y=this._y*h+i*t,this._z=this._z*h+r*t,this._w=this._w*h+s*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+i*t,this._z=this._z*h+r*t,this._w=this._w*h+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,s=e.y,p=e.z,h=e.w,a=2*(s*i-p*n),f=2*(p*t-r*i),l=2*(r*n-s*t);return this.x=t+h*a+s*l-p*f,this.y=n+h*f+p*a-r*l,this.z=i+h*l+r*f-s*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,s=t.x,p=t.y,h=t.z;return this.x=i*h-r*p,this.y=r*s-n*h,this.z=n*p-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $0.copy(this).projectOnVector(e),this.sub($0)}reflect(e){return this.sub($0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$0=new C,cf=new Xt,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,s,p,h,a){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,p,h,a)}set(e,t,n,i,r,s,p,h,a){let f=this.elements;return f[0]=e,f[1]=i,f[2]=p,f[3]=t,f[4]=r,f[5]=h,f[6]=n,f[7]=s,f[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],p=n[3],h=n[6],a=n[1],f=n[4],l=n[7],c=n[2],d=n[5],u=n[8],U=i[0],_=i[3],w=i[6],x=i[1],S=i[4],m=i[7],G=i[2],O=i[5],g=i[8];return r[0]=s*U+p*x+h*G,r[3]=s*_+p*S+h*O,r[6]=s*w+p*m+h*g,r[1]=a*U+f*x+l*G,r[4]=a*_+f*S+l*O,r[7]=a*w+f*m+l*g,r[2]=c*U+d*x+u*G,r[5]=c*_+d*S+u*O,r[8]=c*w+d*m+u*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],p=e[5],h=e[6],a=e[7],f=e[8];return t*s*f-t*p*a-n*r*f+n*p*h+i*r*a-i*s*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],p=e[5],h=e[6],a=e[7],f=e[8],l=f*s-p*a,c=p*h-f*r,d=a*r-s*h,u=t*l+n*c+i*d;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let U=1/u;return e[0]=l*U,e[1]=(i*a-f*n)*U,e[2]=(p*n-i*s)*U,e[3]=c*U,e[4]=(f*t-i*h)*U,e[5]=(i*r-p*t)*U,e[6]=d*U,e[7]=(n*h-a*t)*U,e[8]=(s*t-n*r)*U,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,s,p){let h=Math.cos(r),a=Math.sin(r);return this.set(n*h,n*a,-n*(h*s+a*p)+s+e,-i*a,i*h,-i*(-a*s+h*p)+p+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(R0.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(R0.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(R0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},R0=new Je,df=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){let o={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===wt&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===wt&&(i.r=So(i.r),i.g=So(i.g),i.b=So(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bn?Xr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Jt]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:df,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:df,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),o}var st=Ld();function oi(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function So(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var lo,_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lo===void 0&&(lo=yo("canvas")),lo.width=e.width,lo.height=e.height;let i=lo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=lo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=oi(r[s]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nd=0,Ao=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,p=i.length;s<p;s++)i[s].isDataTexture?r.push(I0(i[s].image)):r.push(I0(i[s]))}else r=I0(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function I0(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?_a.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var zd=0,V0=new C,Ct=class o extends Gn{constructor(e=o.DEFAULT_IMAGE,t=o.DEFAULT_MAPPING,n=dn,i=dn,r=vt,s=Nn,p=_n,h=sn,a=o.DEFAULT_ANISOTROPY,f=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=yn(),this.name="",this.source=new Ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=a,this.format=p,this.internalFormat=null,this.type=h,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(V0).x}get height(){return this.source.getSize(V0).y}get depth(){return this.source.getSize(V0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$p)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=$p;Ct.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,h=e.elements,a=h[0],f=h[4],l=h[8],c=h[1],d=h[5],u=h[9],U=h[2],_=h[6],w=h[10];if(Math.abs(f-c)<.01&&Math.abs(l-U)<.01&&Math.abs(u-_)<.01){if(Math.abs(f+c)<.1&&Math.abs(l+U)<.1&&Math.abs(u+_)<.1&&Math.abs(a+d+w-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(a+1)/2,m=(d+1)/2,G=(w+1)/2,O=(f+c)/4,g=(l+U)/4,H=(u+_)/4;return S>m&&S>G?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=O/n,r=g/n):m>G?m<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(m),n=O/i,r=H/i):G<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(G),n=g/r,i=H/r),this.set(n,i,r,t),this}let x=Math.sqrt((_-u)*(_-u)+(l-U)*(l-U)+(c-f)*(c-f));return Math.abs(x)<.001&&(x=1),this.x=(_-u)/x,this.y=(l-U)/x,this.z=(c-f)/x,this.w=Math.acos((a+d+w-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ct({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++){let p=this.textures[r],h=p.images?p.images[0]:p.image;h.width=e,h.height=t,h.depth=n,p.isData3DTexture!==!0&&(p.isArrayTexture=h.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ao(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class o{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,s,p,h,a,f,l,c,d,u,U,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,p,h,a,f,l,c,d,u,U,_)}set(e,t,n,i,r,s,p,h,a,f,l,c,d,u,U,_){let w=this.elements;return w[0]=e,w[4]=t,w[8]=n,w[12]=i,w[1]=r,w[5]=s,w[9]=p,w[13]=h,w[2]=a,w[6]=f,w[10]=l,w[14]=c,w[3]=d,w[7]=u,w[11]=U,w[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/co.setFromMatrixColumn(e,0).length(),r=1/co.setFromMatrixColumn(e,1).length(),s=1/co.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,s=Math.cos(n),p=Math.sin(n),h=Math.cos(i),a=Math.sin(i),f=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let c=s*f,d=s*l,u=p*f,U=p*l;t[0]=h*f,t[4]=-h*l,t[8]=a,t[1]=d+u*a,t[5]=c-U*a,t[9]=-p*h,t[2]=U-c*a,t[6]=u+d*a,t[10]=s*h}else if(e.order==="YXZ"){let c=h*f,d=h*l,u=a*f,U=a*l;t[0]=c+U*p,t[4]=u*p-d,t[8]=s*a,t[1]=s*l,t[5]=s*f,t[9]=-p,t[2]=d*p-u,t[6]=U+c*p,t[10]=s*h}else if(e.order==="ZXY"){let c=h*f,d=h*l,u=a*f,U=a*l;t[0]=c-U*p,t[4]=-s*l,t[8]=u+d*p,t[1]=d+u*p,t[5]=s*f,t[9]=U-c*p,t[2]=-s*a,t[6]=p,t[10]=s*h}else if(e.order==="ZYX"){let c=s*f,d=s*l,u=p*f,U=p*l;t[0]=h*f,t[4]=u*a-d,t[8]=c*a+U,t[1]=h*l,t[5]=U*a+c,t[9]=d*a-u,t[2]=-a,t[6]=p*h,t[10]=s*h}else if(e.order==="YZX"){let c=s*h,d=s*a,u=p*h,U=p*a;t[0]=h*f,t[4]=U-c*l,t[8]=u*l+d,t[1]=l,t[5]=s*f,t[9]=-p*f,t[2]=-a*f,t[6]=d*l+u,t[10]=c-U*l}else if(e.order==="XZY"){let c=s*h,d=s*a,u=p*h,U=p*a;t[0]=h*f,t[4]=-l,t[8]=a*f,t[1]=c*l+U,t[5]=s*f,t[9]=d*l-u,t[2]=u*l-d,t[6]=p*f,t[10]=U*l+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kd,e,Qd)}lookAt(e,t,n){let i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),Ui.crossVectors(n,an),Ui.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Ui.crossVectors(n,an)),Ui.normalize(),bs.crossVectors(an,Ui),i[0]=Ui.x,i[4]=bs.x,i[8]=an.x,i[1]=Ui.y,i[5]=bs.y,i[9]=an.y,i[2]=Ui.z,i[6]=bs.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],p=n[4],h=n[8],a=n[12],f=n[1],l=n[5],c=n[9],d=n[13],u=n[2],U=n[6],_=n[10],w=n[14],x=n[3],S=n[7],m=n[11],G=n[15],O=i[0],g=i[4],H=i[8],E=i[12],X=i[1],b=i[5],F=i[9],T=i[13],B=i[2],R=i[6],L=i[10],I=i[14],j=i[3],z=i[7],Z=i[11],se=i[15];return r[0]=s*O+p*X+h*B+a*j,r[4]=s*g+p*b+h*R+a*z,r[8]=s*H+p*F+h*L+a*Z,r[12]=s*E+p*T+h*I+a*se,r[1]=f*O+l*X+c*B+d*j,r[5]=f*g+l*b+c*R+d*z,r[9]=f*H+l*F+c*L+d*Z,r[13]=f*E+l*T+c*I+d*se,r[2]=u*O+U*X+_*B+w*j,r[6]=u*g+U*b+_*R+w*z,r[10]=u*H+U*F+_*L+w*Z,r[14]=u*E+U*T+_*I+w*se,r[3]=x*O+S*X+m*B+G*j,r[7]=x*g+S*b+m*R+G*z,r[11]=x*H+S*F+m*L+G*Z,r[15]=x*E+S*T+m*I+G*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],s=e[1],p=e[5],h=e[9],a=e[13],f=e[2],l=e[6],c=e[10],d=e[14],u=e[3],U=e[7],_=e[11],w=e[15],x=h*d-a*c,S=p*d-a*l,m=p*c-h*l,G=s*d-a*f,O=s*c-h*f,g=s*l-p*f;return t*(U*x-_*S+w*m)-n*(u*x-_*G+w*O)+i*(u*S-U*G+w*g)-r*(u*m-U*O+_*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],s=e[5],p=e[9],h=e[2],a=e[6],f=e[10];return t*(s*f-p*a)-n*(r*f-p*h)+i*(r*a-s*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],p=e[5],h=e[6],a=e[7],f=e[8],l=e[9],c=e[10],d=e[11],u=e[12],U=e[13],_=e[14],w=e[15],x=t*p-n*s,S=t*h-i*s,m=t*a-r*s,G=n*h-i*p,O=n*a-r*p,g=i*a-r*h,H=f*U-l*u,E=f*_-c*u,X=f*w-d*u,b=l*_-c*U,F=l*w-d*U,T=c*w-d*_,B=x*T-S*F+m*b+G*X-O*E+g*H;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/B;return e[0]=(p*T-h*F+a*b)*R,e[1]=(i*F-n*T-r*b)*R,e[2]=(U*g-_*O+w*G)*R,e[3]=(c*O-l*g-d*G)*R,e[4]=(h*X-s*T-a*E)*R,e[5]=(t*T-i*X+r*E)*R,e[6]=(_*m-u*g-w*S)*R,e[7]=(f*g-c*m+d*S)*R,e[8]=(s*F-p*X+a*H)*R,e[9]=(n*X-t*F-r*H)*R,e[10]=(u*O-U*m+w*x)*R,e[11]=(l*m-f*O-d*x)*R,e[12]=(p*E-s*b-h*H)*R,e[13]=(t*b-n*E+i*H)*R,e[14]=(U*S-u*G-_*x)*R,e[15]=(f*G-l*S+c*x)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,s=e.x,p=e.y,h=e.z,a=r*s,f=r*p;return this.set(a*s+n,a*p-i*h,a*h+i*p,0,a*p+i*h,f*p+n,f*h-i*s,0,a*h-i*p,f*h+i*s,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,s=t._y,p=t._z,h=t._w,a=r+r,f=s+s,l=p+p,c=r*a,d=r*f,u=r*l,U=s*f,_=s*l,w=p*l,x=h*a,S=h*f,m=h*l,G=n.x,O=n.y,g=n.z;return i[0]=(1-(U+w))*G,i[1]=(d+m)*G,i[2]=(u-S)*G,i[3]=0,i[4]=(d-m)*O,i[5]=(1-(c+w))*O,i[6]=(_+x)*O,i[7]=0,i[8]=(u+S)*g,i[9]=(_-x)*g,i[10]=(1-(c+U))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let s=co.set(i[0],i[1],i[2]).length(),p=co.set(i[4],i[5],i[6]).length(),h=co.set(i[8],i[9],i[10]).length();r<0&&(s=-s),Pn.copy(this);let a=1/s,f=1/p,l=1/h;return Pn.elements[0]*=a,Pn.elements[1]*=a,Pn.elements[2]*=a,Pn.elements[4]*=f,Pn.elements[5]*=f,Pn.elements[6]*=f,Pn.elements[8]*=l,Pn.elements[9]*=l,Pn.elements[10]*=l,t.setFromRotationMatrix(Pn),n.x=s,n.y=p,n.z=h,this}makePerspective(e,t,n,i,r,s,p=un,h=!1){let a=this.elements,f=2*r/(t-e),l=2*r/(n-i),c=(t+e)/(t-e),d=(n+i)/(n-i),u,U;if(h)u=r/(s-r),U=s*r/(s-r);else if(p===un)u=-(s+r)/(s-r),U=-2*s*r/(s-r);else if(p===bo)u=-s/(s-r),U=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return a[0]=f,a[4]=0,a[8]=c,a[12]=0,a[1]=0,a[5]=l,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=U,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,r,s,p=un,h=!1){let a=this.elements,f=2/(t-e),l=2/(n-i),c=-(t+e)/(t-e),d=-(n+i)/(n-i),u,U;if(h)u=1/(s-r),U=s/(s-r);else if(p===un)u=-2/(s-r),U=-(s+r)/(s-r);else if(p===bo)u=-1/(s-r),U=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return a[0]=f,a[4]=0,a[8]=0,a[12]=c,a[1]=0,a[5]=l,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=u,a[14]=U,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},co=new C,Pn=new et,kd=new C(0,0,0),Qd=new C(1,1,1),Ui=new C,bs=new C,an=new C,wf=new et,_f=new Xt,Mn=class o{constructor(e=0,t=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],s=i[4],p=i[8],h=i[1],a=i[5],f=i[9],l=i[2],c=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ot(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(c,a),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(p,d),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-s,a)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-s,a));break;case"YZX":this._z=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,a),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(p,d));break;case"XZY":this._z=Math.asin(-ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,a),this._y=Math.atan2(p,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qd=0,gf=new C,uo=new Xt,Kn=new et,ys=new C,cr=new C,Yd=new C,jd=new Xt,Uf=new C(1,0,0),xf=new C(0,1,0),Pf=new C(0,0,1),mf={type:"added"},Zd={type:"removed"},wo={type:"childadded",child:null},L0={type:"childremoved",child:null},N0=!0,z0=!0,Gt=class o extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let e=new C,t=new Mn,n=new Xt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new Je}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=N0,this.matrixWorldAutoUpdate=z0,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(Uf,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uf,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ys.copy(e):ys.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(cr,ys,this.up):Kn.lookAt(ys,cr,this.up),this.quaternion.setFromRotationMatrix(Kn),i&&(Kn.extractRotation(i.matrixWorld),uo.setFromRotationMatrix(Kn),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mf),wo.child=e,this.dispatchEvent(wo),wo.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zd),L0.child=e,this.dispatchEvent(L0),L0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mf),wo.child=e,this.dispatchEvent(wo),wo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let s=0,p=r.length;s<p;s++)r[s].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(p=>({...p})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(p,h){return p[h.uuid]===void 0&&(p[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){let h=p.shapes;if(Array.isArray(h))for(let a=0,f=h.length;a<f;a++){let l=h[a];r(e.shapes,l)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let p=[];for(let h=0,a=this.material.length;h<a;h++)p.push(r(e.materials,this.material[h]));i.material=p}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let p=0;p<this.children.length;p++)i.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let p=0;p<this.animations.length;p++){let h=this.animations[p];i.animations.push(r(e.animations,h))}}if(t){let p=s(e.geometries),h=s(e.materials),a=s(e.textures),f=s(e.images),l=s(e.shapes),c=s(e.skeletons),d=s(e.animations),u=s(e.nodes);p.length>0&&(n.geometries=p),h.length>0&&(n.materials=h),a.length>0&&(n.textures=a),f.length>0&&(n.images=f),l.length>0&&(n.shapes=l),c.length>0&&(n.skeletons=c),d.length>0&&(n.animations=d),u.length>0&&(n.nodes=u)}return n.object=i,n;function s(p){let h=[];for(let a in p){let f=p[a];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),N0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),N0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),z0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),z0=e}};Gt.DEFAULT_UP=new C(0,1,0);var dt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,s=null,p=this._targetRay,h=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){s=!0;for(let U of e.hand.values()){let _=t.getJointPose(U,n),w=this._getHandJoint(a,U);_!==null&&(w.matrix.fromArray(_.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.matrixWorldNeedsUpdate=!0,w.jointRadius=_.radius),w.visible=_!==null}let f=a.joints["index-finger-tip"],l=a.joints["thumb-tip"],c=f.position.distanceTo(l.position),d=.02,u=.005;a.inputState.pinching&&c>d+u?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&c<=d-u&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(p.matrix.fromArray(i.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,i.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(i.linearVelocity)):p.hasLinearVelocity=!1,i.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(i.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return p!==null&&(p.visible=i!==null),h!==null&&(h.visible=r!==null),a!==null&&(a.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},vi={h:0,s:0,l:0};function k0(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Kp(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=k0(s,r,e+1/3),this.g=k0(s,r,e),this.b=k0(s,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],p=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=zl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return st.workingToColorSpace(Qt.copy(this),e),Math.round(ot(Qt.r*255,0,255))*65536+Math.round(ot(Qt.g*255,0,255))*256+Math.round(ot(Qt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,i=Qt.g,r=Qt.b,s=Math.max(n,i,r),p=Math.min(n,i,r),h,a,f=(p+s)/2;if(p===s)h=0,a=0;else{let l=s-p;switch(a=f<=.5?l/(s+p):l/(2-s-p),s){case n:h=(i-r)/l+(i<r?6:0);break;case i:h=(r-n)/l+2;break;case r:h=(n-i)/l+4;break}h/=6}return e.h=h,e.s=a,e.l=f,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=xt){st.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,i=Qt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(vi),mn.s===0&&(mn.h=vi.h),vi.s===0&&(vi.h=mn.h);let n=Hr(mn.h,vi.h,t),i=Hr(mn.s,vi.s,t),r=Hr(mn.l,vi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Qe;Qe.NAMES=zl;var ri=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new C,Jn=new C,Q0=new C,ei=new C,_o=new C,go=new C,Of=new C,q0=new C,Y0=new C,j0=new C,Z0=new ct,K0=new ct,J0=new ct,Ar=class o{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){On.subVectors(i,t),Jn.subVectors(n,t),Q0.subVectors(e,t);let s=On.dot(On),p=On.dot(Jn),h=On.dot(Q0),a=Jn.dot(Jn),f=Jn.dot(Q0),l=s*a-p*p;if(l===0)return r.set(0,0,0),null;let c=1/l,d=(a*h-p*f)*c,u=(s*f-p*h)*c;return r.set(1-d-u,u,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,i,r,s,p,h){return this.getBarycoord(e,t,n,i,ei)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ei.x),h.addScaledVector(s,ei.y),h.addScaledVector(p,ei.z),h)}static getInterpolatedAttribute(e,t,n,i,r,s){return Z0.setScalar(0),K0.setScalar(0),J0.setScalar(0),Z0.fromBufferAttribute(e,t),K0.fromBufferAttribute(e,n),J0.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(Z0,r.x),s.addScaledVector(K0,r.y),s.addScaledVector(J0,r.z),s}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),Jn.subVectors(e,t),On.cross(Jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),On.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return o.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return o.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return o.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return o.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return o.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,s,p;_o.subVectors(i,n),go.subVectors(r,n),q0.subVectors(e,n);let h=_o.dot(q0),a=go.dot(q0);if(h<=0&&a<=0)return t.copy(n);Y0.subVectors(e,i);let f=_o.dot(Y0),l=go.dot(Y0);if(f>=0&&l<=f)return t.copy(i);let c=h*l-f*a;if(c<=0&&h>=0&&f<=0&&h-f>0)return s=h/(h-f),t.copy(n).addScaledVector(_o,s);j0.subVectors(e,r);let d=_o.dot(j0),u=go.dot(j0);if(u>=0&&d<=u)return t.copy(r);let U=d*a-h*u;if(U<=0&&a>=0&&u<=0)return p=a/(a-u),t.copy(n).addScaledVector(go,p);let _=f*u-d*l;if(_<=0&&l-f>=0&&d-u>=0)return Of.subVectors(r,i),p=(l-f)/(l-f+(d-u)),t.copy(i).addScaledVector(Of,p);let w=1/(_+U+c);return s=U*w,p=c*w,t.copy(n).addScaledVector(_o,s).addScaledVector(go,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,p=r.count;s<p;s++)e.isMesh===!0?e.getVertexPosition(s,Wn):Wn.fromBufferAttribute(r,s),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ts.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(e.matrixWorld),this.union(Ts)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dr),As.subVectors(this.max,dr),Uo.subVectors(e.a,dr),xo.subVectors(e.b,dr),Po.subVectors(e.c,dr),!ep(Jd,Uo,xo,Po,As)))return!1;xi.subVectors(xo,Uo),Pi.subVectors(Po,xo),Ci.subVectors(Uo,Po);let t=[0,-xi.z,xi.y,0,-Pi.z,Pi.y,0,-Ci.z,Ci.y,xi.z,0,-xi.x,Pi.z,0,-Pi.x,Ci.z,0,-Ci.x,-xi.y,xi.x,0,-Pi.y,Pi.x,0,-Ci.y,Ci.x,0];return ep(t,Uo,xo,Po,As)?(Es.crossVectors(xi,Pi),t=[Es.x,Es.y,Es.z],ep(t,Uo,xo,Po,As)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new C,new C,new C,new C,new C,new C,new C,new C],Wn=new C,Ts=new Rt,Uo=new C,xo=new C,Po=new C,xi=new C,Pi=new C,Ci=new C,dr=new C,As=new C,Es=new C,Fi=new C,Jd=[1,0,0,0,1,0,0,0,1];function ep(o,e,t,n,i){for(let r=0,s=o.length-3;r<=s;r+=3){Fi.fromArray(o,r);let p=i.x*Math.abs(Fi.x)+i.y*Math.abs(Fi.y)+i.z*Math.abs(Fi.z),h=e.dot(Fi),a=t.dot(Fi),f=n.dot(Fi);if(Math.max(-Math.max(h,a,f),Math.min(h,a,f))>p)return!1}return!0}var Tt=new C,vs=new Ue,eu=0,Vt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jp,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?H0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vs.fromBufferAttribute(this,t),vs.applyMatrix3(e),this.setXY(t,vs.x,vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):eh(e,this.array)}};var vo=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},tu=new Rt,ur=new C,tp=new C,nn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(tp)),this.expandByPoint(ur.copy(e.center).sub(tp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nu=0,cn=new et,np=new Gt,mo=new C,pn=new Rt,wr=new Rt,An=new C,Cs=new C,Fs=new C,Ft=class o extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gd(e)?Co:vo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return np.lookAt(e),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Cs.addVectors(this.boundingBox.min,pn.min),Fs.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Cs),this.boundingBox.expandByPoint(Fs)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let p=t[r];wr.setFromBufferAttribute(p),this.morphTargetsRelative?(Cs.addVectors(pn.min,wr.min),Fs.addVectors(pn.max,wr.max),pn.expandByPoint(Cs),pn.expandByPoint(Fs)):(pn.expandByPoint(wr.min),pn.expandByPoint(wr.max))}pn.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)An.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(An));if(t)for(let r=0,s=t.length;r<s;r++){let p=t[r],h=this.morphTargetsRelative;for(let a=0,f=p.count;a<f;a++)An.fromBufferAttribute(p,a),h&&(mo.fromBufferAttribute(e,a),An.add(mo)),i=Math.max(i,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let p=[],h=[],a=new Uint8Array(n.count);for(let E=0;E<n.count;E++)p[E]=new C,h[E]=new C;let f=new C,l=new C,c=new C,d=new Ue,u=new Ue,U=new Ue,_=new C,w=new C;function x(E,X,b){a[E]=a[X]=a[b]=1,f.fromBufferAttribute(n,E),l.fromBufferAttribute(n,X),c.fromBufferAttribute(n,b),d.fromBufferAttribute(r,E),u.fromBufferAttribute(r,X),U.fromBufferAttribute(r,b),l.sub(f),c.sub(f),u.sub(d),U.sub(d);let F=1/(u.x*U.y-U.x*u.y);isFinite(F)&&(_.copy(l).multiplyScalar(U.y).addScaledVector(c,-u.y).multiplyScalar(F),w.copy(c).multiplyScalar(u.x).addScaledVector(l,-U.x).multiplyScalar(F),p[E].add(_),p[X].add(_),p[b].add(_),h[E].add(w),h[X].add(w),h[b].add(w))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,X=S.length;E<X;++E){let b=S[E],F=b.start,T=b.count;for(let B=F,R=Math.min(e.count,F+T);B<R;B+=3)x(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let m=new C,G=new C,O=new C,g=new C;function H(E){O.fromBufferAttribute(i,E),g.copy(O);let X=p[E];m.copy(X),m.sub(O.multiplyScalar(O.dot(X))).normalize(),m.lengthSq()===0&&(Math.abs(g.x)<.9?m.set(1,0,0):m.set(0,1,0),m.crossVectors(g,m).normalize()),G.crossVectors(g,X);let F=G.dot(h[E])<0?-1:1;s.setXYZW(E,m.x,m.y,m.z,F)}for(let E=0,X=n.count;E<X;++E)a[E]&&H(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,d=n.count;c<d;c++)n.setXYZ(c,0,0,0);let i=new C,r=new C,s=new C,p=new C,h=new C,a=new C,f=new C,l=new C;if(e)for(let c=0,d=e.count;c<d;c+=3){let u=e.getX(c+0),U=e.getX(c+1),_=e.getX(c+2);i.fromBufferAttribute(t,u),r.fromBufferAttribute(t,U),s.fromBufferAttribute(t,_),f.subVectors(s,r),l.subVectors(i,r),f.cross(l),p.fromBufferAttribute(n,u),h.fromBufferAttribute(n,U),a.fromBufferAttribute(n,_),p.add(f),h.add(f),a.add(f),n.setXYZ(u,p.x,p.y,p.z),n.setXYZ(U,h.x,h.y,h.z),n.setXYZ(_,a.x,a.y,a.z)}else for(let c=0,d=t.count;c<d;c+=3)i.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),s.fromBufferAttribute(t,c+2),f.subVectors(s,r),l.subVectors(i,r),f.cross(l),n.setXYZ(c+0,f.x,f.y,f.z),n.setXYZ(c+1,f.x,f.y,f.z),n.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(p,h){let a=p.array,f=p.itemSize,l=p.normalized,c=new a.constructor(h.length*f),d=0,u=0;for(let U=0,_=h.length;U<_;U++){p.isInterleavedBufferAttribute?d=h[U]*p.data.stride+p.offset:d=h[U]*f;for(let w=0;w<f;w++)c[u++]=a[d++]}return new Vt(c,f,l)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new o,n=this.index.array,i=this.attributes;for(let p in i){let h=i[p],a=e(h,n);t.setAttribute(p,a)}let r=this.morphAttributes;for(let p in r){let h=[],a=r[p];for(let f=0,l=a.length;f<l;f++){let c=a[f],d=e(c,n);h.push(d)}t.morphAttributes[p]=h}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let p=0,h=s.length;p<h;p++){let a=s[p];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let a in h)h[a]!==void 0&&(e[a]=h[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let a=n[h];e.data.attributes[h]=a.toJSON(e.data)}let i={},r=!1;for(let h in this.morphAttributes){let a=this.morphAttributes[h],f=[];for(let l=0,c=a.length;l<c;l++){let d=a[l];f.push(d.toJSON(e.data))}f.length>0&&(i[h]=f,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let a in i){let f=i[a];this.setAttribute(a,f.clone(t))}let r=e.morphAttributes;for(let a in r){let f=[],l=r[a];for(let c=0,d=l.length;c<d;c++)f.push(l[c].clone(t));this.morphAttributes[a]=f}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let a=0,f=s.length;a<f;a++){let l=s[a];this.addGroup(l.start,l.count,l.materialIndex)}let p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jp,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wf(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=yn()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}var Kt=new C,Mo=class o{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?H0(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new o(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):eh(e,this.data.array)}},ip=new C,iu=new C,ou=new Je,Hn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ip.subVectors(n,t).cross(iu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ip),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ou.getNormalMatrix(e),i=this.coplanarPoint(ip).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ru=0,qt=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Ko,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tp,this.blendDst=Ap,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let s=[];for(let p in r){let h=r[p];delete h.metadata,s.push(h)}return s}if(t){let r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ni=new C,op=new C,Ms=new C,Bs=new C,Ni=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){op.copy(e).add(t).multiplyScalar(.5),Ms.copy(t).sub(e).normalize(),Bs.copy(this.origin).sub(op);let r=e.distanceTo(t)*.5,s=-this.direction.dot(Ms),p=Bs.dot(this.direction),h=-Bs.dot(Ms),a=Bs.lengthSq(),f=Math.abs(1-s*s),l,c,d,u;if(f>0)if(l=s*h-p,c=s*p-h,u=r*f,l>=0)if(c>=-u)if(c<=u){let U=1/f;l*=U,c*=U,d=l*(l+s*c+2*p)+c*(s*l+c+2*h)+a}else c=r,l=Math.max(0,-(s*c+p)),d=-l*l+c*(c+2*h)+a;else c=-r,l=Math.max(0,-(s*c+p)),d=-l*l+c*(c+2*h)+a;else c<=-u?(l=Math.max(0,-(-s*r+p)),c=l>0?-r:Math.min(Math.max(-r,-h),r),d=-l*l+c*(c+2*h)+a):c<=u?(l=0,c=Math.min(Math.max(-r,-h),r),d=c*(c+2*h)+a):(l=Math.max(0,-(s*r+p)),c=l>0?r:Math.min(Math.max(-r,-h),r),d=-l*l+c*(c+2*h)+a);else c=s>0?-r:r,l=Math.max(0,-(s*c+p)),d=-l*l+c*(c+2*h)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,l),i&&i.copy(op).addScaledVector(Ms,c),d}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),i=ni.dot(ni)-n*n,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),p=n-s,h=n+s;return h<0?null:p<0?this.at(h,t):this.at(p,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,s,p,h,a=1/this.direction.x,f=1/this.direction.y,l=1/this.direction.z,c=this.origin;return a>=0?(n=(e.min.x-c.x)*a,i=(e.max.x-c.x)*a):(n=(e.max.x-c.x)*a,i=(e.min.x-c.x)*a),f>=0?(r=(e.min.y-c.y)*f,s=(e.max.y-c.y)*f):(r=(e.max.y-c.y)*f,s=(e.min.y-c.y)*f),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),l>=0?(p=(e.min.z-c.z)*l,h=(e.max.z-c.z)*l):(p=(e.max.z-c.z)*l,h=(e.min.z-c.z)*l),n>h||p>i)||((p>n||n!==n)&&(n=p),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,i,r){let s=this.origin,p=this.direction,h=p.x,a=p.y,f=p.z,l=e.x-s.x,c=e.y-s.y,d=e.z-s.z,u=t.x-s.x,U=t.y-s.y,_=t.z-s.z,w=n.x-s.x,x=n.y-s.y,S=n.z-s.z,m=Math.abs(h),G=Math.abs(a),O=Math.abs(f),g,H,E,X,b,F,T,B,R,L,I,j;if(m>=G&&m>=O?(E=h,F=l,R=u,j=w,h>=0?(g=a,H=f,X=c,b=d,T=U,B=_,L=x,I=S):(g=f,H=a,X=d,b=c,T=_,B=U,L=S,I=x)):G>=O?(E=a,F=c,R=U,j=x,a>=0?(g=f,H=h,X=d,b=l,T=_,B=u,L=S,I=w):(g=h,H=f,X=l,b=d,T=u,B=_,L=w,I=S)):(E=f,F=d,R=_,j=S,f>=0?(g=h,H=a,X=l,b=c,T=u,B=U,L=w,I=x):(g=a,H=h,X=c,b=l,T=U,B=u,L=x,I=w)),E===0)return null;let z=g/E,Z=H/E,se=1/E,ge=X-z*F,Ie=b-Z*F,k=T-z*R,we=B-Z*R,be=L-z*j,Me=I-Z*j,Q=be*we-Me*k,ce=ge*Me-Ie*be,Ae=k*Ie-we*ge;if(i){if(Q<0||ce<0||Ae<0)return null}else if((Q<0||ce<0||Ae<0)&&(Q>0||ce>0||Ae>0))return null;let Pe=Q+ce+Ae;if(Pe===0)return null;let ye=se*(Q*F+ce*R+Ae*j);return(Pe>0?ye<0:ye>0)?null:this.at(ye/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class extends qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hf=new et,Mi=new Ni,$s=new nn,Gf=new C,Rs=new C,Is=new C,Vs=new C,Sf=new C,Df=new C,Xf=new C,Ls=new Ue,Ns=new Ue,zs=new Ue,rp=new ct,ks=new ct,bf=new C,Qs=new C,nt=class extends Gt{constructor(e=new Ft,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let p=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],s=i.morphAttributes[e],p=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let h=this.morphTargetInfluences;if(s&&h){ks.setScalar(0);for(let a=0,f=s.length;a<f;a++){let l=h[a];l!==0&&(rp.fromBufferAttribute(s[a],t),p?ks.addScaledVector(rp,l):ks.addScaledVector(rp.sub(n),l))}n.add(ks)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),Mi.copy(e.ray).recast(e.near),!($s.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere($s,Gf)===null||Mi.origin.distanceToSquared(Gf)>(e.far-e.near)**2))&&(Hf.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(Hf),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,n){let i,r=this.geometry,s=this.material,p=r.index,h=r.attributes.position,a=r.attributes.uv,f=r.attributes.uv1,l=r.attributes.normal,c=r.groups,d=r.drawRange;if(p!==null)if(Array.isArray(s))for(let u=0,U=c.length;u<U;u++){let _=c[u],w=s[_.materialIndex],x=Math.max(_.start,d.start),S=Math.min(p.count,Math.min(_.start+_.count,d.start+d.count));for(let m=x,G=S;m<G;m+=3){let O=p.getX(m),g=p.getX(m+1),H=p.getX(m+2);i=qs(this,w,e,n,a,f,l,O,g,H),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let u=Math.max(0,d.start),U=Math.min(p.count,d.start+d.count);for(let _=u,w=U;_<w;_+=3){let x=p.getX(_),S=p.getX(_+1),m=p.getX(_+2);i=qs(this,s,e,n,a,f,l,x,S,m),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(s))for(let u=0,U=c.length;u<U;u++){let _=c[u],w=s[_.materialIndex],x=Math.max(_.start,d.start),S=Math.min(h.count,Math.min(_.start+_.count,d.start+d.count));for(let m=x,G=S;m<G;m+=3){let O=m,g=m+1,H=m+2;i=qs(this,w,e,n,a,f,l,O,g,H),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=_.materialIndex,t.push(i))}}else{let u=Math.max(0,d.start),U=Math.min(h.count,d.start+d.count);for(let _=u,w=U;_<w;_+=3){let x=_,S=_+1,m=_+2;i=qs(this,s,e,n,a,f,l,x,S,m),i&&(i.faceIndex=Math.floor(_/3),t.push(i))}}}};function su(o,e,t,n,i,r,s,p){let h;if(e.side===Lt?h=n.intersectTriangle(s,r,i,!0,p):h=n.intersectTriangle(i,r,s,e.side===Vn,p),h===null)return null;Qs.copy(p),Qs.applyMatrix4(o.matrixWorld);let a=t.ray.origin.distanceTo(Qs);return a<t.near||a>t.far?null:{distance:a,point:Qs.clone(),object:o}}function qs(o,e,t,n,i,r,s,p,h,a){o.getVertexAttribute("position",p,Rs),o.getVertexAttribute("position",h,Is),o.getVertexAttribute("position",a,Vs);let f=su(o,e,t,n,Rs,Is,Vs,bf);if(f){let l=new C;Ar.getBarycoord(bf,Rs,Is,Vs,l),i&&(o.getVertexAttribute("uv",p,Ls),o.getVertexAttribute("uv",h,Ns),o.getVertexAttribute("uv",a,zs),f.uv=new Ue().addScaledVector(Ls,l.x).addScaledVector(Ns,l.y).addScaledVector(zs,l.z)),r&&(o.getVertexAttribute("uv1",p,Ls),o.getVertexAttribute("uv1",h,Ns),o.getVertexAttribute("uv1",a,zs),f.uv1=new Ue().addScaledVector(Ls,l.x).addScaledVector(Ns,l.y).addScaledVector(zs,l.z)),s&&(o.getVertexAttribute("normal",p,Sf),o.getVertexAttribute("normal",h,Df),o.getVertexAttribute("normal",a,Xf),f.normal=new C().addScaledVector(Sf,l.x).addScaledVector(Df,l.y).addScaledVector(Xf,l.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let c={a:p,b:h,c:a,normal:new C,materialIndex:0};Ar.getNormal(Rs,Is,Vs,c.normal),f.face=c,f.barycoord=l}return f}var _r=new ct,yf=new ct,Tf=new ct,Af=new ct,gr=new ct,Ys=new C,sp=new nn,Ef=new et,ap=new Ni,Er=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=up,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ys),this.boundingBox.expandByPoint(Ys)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ys),this.boundingSphere.expandByPoint(Ys)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sp.copy(this.boundingSphere),sp.applyMatrix4(i),e.ray.intersectsSphere(sp)!==!1&&(Ef.copy(i).invert(),ap.copy(e.ray).applyMatrix4(Ef),!(this.boundingBox!==null&&ap.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ap)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(gr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,gr),n.x=gr.x,n.y=gr.y,n.z=gr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===up?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xl?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;yf.fromBufferAttribute(i.attributes.skinIndex,e),Tf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(_r.copy(t),t.set(0,0,0,0)):(_r.set(t.x,t.y,t.z,1),t.set(0,0,0)),_r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let s=Tf.getComponent(r);if(s!==0){let p=yf.getComponent(r);Af.copy(_r).applyMatrix4(n.boneInverses[p]).applyMatrix4(n.bones[p].matrixWorld),t.addScaledVector(Af,s)}}return t.isVector4&&(t.w=_r.w),t.applyMatrix4(this.bindMatrixInverse)}},Bo=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},$o=class extends Ct{constructor(e=null,t=1,n=1,i,r,s,p,h,a=Ot,f=Ot,l,c){super(null,s,p,h,a,f,i,r,l,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vf=new et,au=new et,vr=class o{constructor(e=[],t=[]){this.uuid=yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,s=e.length;r<s;r++){let p=e[r]?e[r].matrixWorld:au;vf.multiplyMatrices(p,t[r]),vf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new o(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $o(t,e,e,_n,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],s=t[r];s===void 0&&(ze("Skeleton: No bone found with UUID:",r),s=new Bo),this.bones.push(s),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let s=t[i];e.bones.push(s.uuid);let p=n[i];e.boneInverses.push(p.toArray())}return e}},si=class extends Vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oo=new et,Cf=new et,js=[],Ff=new Rt,pu=new et,Ur=new nt,xr=new nn,zi=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oo),Ff.copy(e.boundingBox).applyMatrix4(Oo),this.boundingBox.union(Ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oo),xr.copy(e.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let p=0;p<n.length;p++)n[p]=i[s+p]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Oo),Cf.multiplyMatrices(n,Oo),Ur.matrixWorld=Cf,Ur.raycast(e,js);for(let s=0,p=js.length;s<p;s++){let h=js[s];h.instanceId=r,h.object=this,t.push(h)}js.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(i*this.count),i,this.count,La,en));let r=this.morphTexture.source.data.data,s=0;for(let a=0;a<n.length;a++)s+=n[a];let p=this.geometry.morphTargetsRelative?1:1-s,h=i*e;return r[h]=p,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bi=new nn,hu=new Ue(.5,.5),Zs=new C,Hi=class{constructor(e=new Hn,t=new Hn,n=new Hn,i=new Hn,r=new Hn,s=new Hn){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){let p=this.planes;return p[0].copy(e),p[1].copy(t),p[2].copy(n),p[3].copy(i),p[4].copy(r),p[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let i=this.planes,r=e.elements,s=r[0],p=r[1],h=r[2],a=r[3],f=r[4],l=r[5],c=r[6],d=r[7],u=r[8],U=r[9],_=r[10],w=r[11],x=r[12],S=r[13],m=r[14],G=r[15];if(i[0].setComponents(a-s,d-f,w-u,G-x).normalize(),i[1].setComponents(a+s,d+f,w+u,G+x).normalize(),i[2].setComponents(a+p,d+l,w+U,G+S).normalize(),i[3].setComponents(a-p,d-l,w-U,G-S).normalize(),n)i[4].setComponents(h,c,_,m).normalize(),i[5].setComponents(a-h,d-c,w-_,G-m).normalize();else if(i[4].setComponents(a-h,d-c,w-_,G-m).normalize(),t===un)i[5].setComponents(a+h,d+c,w+_,G+m).normalize();else if(t===bo)i[5].setComponents(h,c,_,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);let t=hu.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zs.x=i.normal.x>0?e.max.x:e.min.x,Zs.y=i.normal.y>0?e.max.y:e.min.y,Zs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new et,xa=class o{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Hi),n[i].setFromProjectionMatrix(Mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Hi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new o().copy(this)}};var Ro=class extends qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pa=new C,ma=new C,Bf=new et,Pr=new Ni,Ks=new nn,pp=new C,$f=new C,ki=class extends Gt{constructor(e=new Ft,t=new Ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Pa.fromBufferAttribute(t,i-1),ma.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Pa.distanceTo(ma);e.setAttribute("lineDistance",new mt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(i),Ks.radius+=r,e.ray.intersectsSphere(Ks)===!1)return;Bf.copy(i).invert(),Pr.copy(e.ray).applyMatrix4(Bf);let p=r/i.getMaxScaleOnAxis(),h=p*p,a=this.isLineSegments?2:1,f=n.index,c=n.attributes.position;if(f!==null){let d=Math.max(0,s.start),u=Math.min(f.count,s.start+s.count);for(let U=d,_=u-1;U<_;U+=a){let w=f.getX(U),x=f.getX(U+1),S=Js(this,e,Pr,h,w,x,U);S&&t.push(S)}if(this.isLineLoop){let U=f.getX(u-1),_=f.getX(d),w=Js(this,e,Pr,h,U,_,u-1);w&&t.push(w)}}else{let d=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);for(let U=d,_=u-1;U<_;U+=a){let w=Js(this,e,Pr,h,U,U+1,U);w&&t.push(w)}if(this.isLineLoop){let U=Js(this,e,Pr,h,u-1,d,u-1);U&&t.push(U)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let p=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=r}}}}};function Js(o,e,t,n,i,r,s){let p=o.geometry.attributes.position;if(Pa.fromBufferAttribute(p,i),ma.fromBufferAttribute(p,r),t.distanceSqToSegment(Pa,ma,pp,$f)>n)return;pp.applyMatrix4(o.matrixWorld);let a=e.ray.origin.distanceTo(pp);if(!(a<e.near||a>e.far))return{distance:a,point:$f.clone().applyMatrix4(o.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:o}}var Rf=new C,If=new C,Cr=class extends ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Rf.fromBufferAttribute(t,i),If.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rf.distanceTo(If);e.setAttribute("lineDistance",new mt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fr=class extends ki{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Io=class extends qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new et,_p=new Ni,ea=new nn,ta=new C,Mr=class extends Gt{constructor(e=new Ft,t=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;Vf.copy(i).invert(),_p.copy(e.ray).applyMatrix4(Vf);let p=r/i.getMaxScaleOnAxis(),h=p*p,a=n.index,l=n.attributes.position;if(a!==null){let c=Math.max(0,s.start),d=Math.min(a.count,s.start+s.count);for(let u=c,U=d;u<U;u++){let _=a.getX(u);ta.fromBufferAttribute(l,_),Lf(ta,_,h,i,e,t,this)}}else{let c=Math.max(0,s.start),d=Math.min(l.count,s.start+s.count);for(let u=c,U=d;u<U;u++)ta.fromBufferAttribute(l,u),Lf(ta,u,h,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let p=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=r}}}}};function Lf(o,e,t,n,i,r,s){let p=_p.distanceSqToPoint(o);if(p<t){let h=new C;_p.closestPointToPoint(o,h),h.applyMatrix4(n);let a=i.ray.origin.distanceTo(h);if(a<i.near||a>i.far)return;r.push({distance:a,distanceToRay:Math.sqrt(p),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Br=class extends Ct{constructor(e=[],t=ui,n,i,r,s,p,h,a,f){super(e,t,n,i,r,s,p,h,a,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ai=class extends Ct{constructor(e,t,n,i,r,s,p,h,a){super(e,t,n,i,r,s,p,h,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends Ct{constructor(e,t,n=Dn,i,r,s,p=Ot,h=Ot,a,f=Fn,l=1){if(f!==Fn&&f!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:l};super(c,i,r,s,p,h,f,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$r=class extends pi{constructor(e,t=Dn,n=ui,i,r,s=Ot,p=Ot,h,a=Fn){let f={width:e,height:e,depth:1},l=[f,f,f,f,f,f];super(e,e,t,n,i,r,s,p,h,a),this.image=l,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class o extends Ft{constructor(e=1,t=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let p=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let h=[],a=[],f=[],l=[],c=0,d=0;u("z","y","x",-1,-1,n,t,e,s,r,0),u("z","y","x",1,-1,n,t,-e,s,r,1),u("x","z","y",1,1,e,n,t,i,s,2),u("x","z","y",1,-1,e,n,-t,i,s,3),u("x","y","z",1,-1,e,t,n,i,r,4),u("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(l,2));function u(U,_,w,x,S,m,G,O,g,H,E){let X=m/g,b=G/H,F=m/2,T=G/2,B=O/2,R=g+1,L=H+1,I=0,j=0,z=new C;for(let Z=0;Z<L;Z++){let se=Z*b-T;for(let ge=0;ge<R;ge++){let Ie=ge*X-F;z[U]=Ie*x,z[_]=se*S,z[w]=B,a.push(z.x,z.y,z.z),z[U]=0,z[_]=0,z[w]=O>0?1:-1,f.push(z.x,z.y,z.z),l.push(ge/g),l.push(1-Z/H),I+=1}}for(let Z=0;Z<H;Z++)for(let se=0;se<g;se++){let ge=c+se+R*Z,Ie=c+se+R*(Z+1),k=c+(se+1)+R*(Z+1),we=c+(se+1)+R*Z;h.push(ge,Ie,we),h.push(Ie,k,we),j+=6}p.addGroup(d,j,E),d+=j,c+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vo=class o extends Ft{constructor(e=1,t=1,n=1,i=32,r=1,s=!1,p=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:p,thetaLength:h};let a=this;i=Math.floor(i),r=Math.floor(r);let f=[],l=[],c=[],d=[],u=0,U=[],_=n/2,w=0;x(),s===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(d,2));function x(){let m=new C,G=new C,O=0,g=(t-e)/n;for(let H=0;H<=r;H++){let E=[],X=H/r,b=X*(t-e)+e;for(let F=0;F<=i;F++){let T=F/i,B=T*h+p,R=Math.sin(B),L=Math.cos(B);G.x=b*R,G.y=-X*n+_,G.z=b*L,l.push(G.x,G.y,G.z),m.set(R,g,L).normalize(),c.push(m.x,m.y,m.z),d.push(T,1-X),E.push(u++)}U.push(E)}for(let H=0;H<i;H++)for(let E=0;E<r;E++){let X=U[E][H],b=U[E+1][H],F=U[E+1][H+1],T=U[E][H+1];(e>0||E!==0)&&(f.push(X,b,T),O+=3),(t>0||E!==r-1)&&(f.push(b,F,T),O+=3)}a.addGroup(w,O,0),w+=O}function S(m){let G=u,O=new Ue,g=new C,H=0,E=m===!0?e:t,X=m===!0?1:-1;for(let F=1;F<=i;F++)l.push(0,_*X,0),c.push(0,X,0),d.push(.5,.5),u++;let b=u;for(let F=0;F<=i;F++){let B=F/i*h+p,R=Math.cos(B),L=Math.sin(B);g.x=E*L,g.y=_*X,g.z=E*R,l.push(g.x,g.y,g.z),c.push(0,X,0),O.x=R*.5+.5,O.y=L*.5*X+.5,d.push(O.x,O.y),u++}for(let F=0;F<i;F++){let T=G+F,B=b+F;m===!0?f.push(B,B+1,T):f.push(B+1,B,T),H+=3}a.addGroup(w,H,m===!0?1:2),w+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,s;t?s=t:s=e*n[r-1];let p=0,h=r-1,a;for(;p<=h;)if(i=Math.floor(p+(h-p)/2),a=n[i]-s,a<0)p=i+1;else if(a>0)h=i-1;else{h=i;break}if(i=h,n[i]===s)return i/(r-1);let f=n[i],c=n[i+1]-f,d=(s-f)/c;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),p=this.getPoint(r),h=t||(s.isVector2?new Ue:new C);return h.copy(p).sub(s).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],r=[],s=[],p=new C,h=new et;for(let d=0;d<=e;d++){let u=d/e;i[d]=this.getTangentAt(u,new C)}r[0]=new C,s[0]=new C;let a=Number.MAX_VALUE,f=Math.abs(i[0].x),l=Math.abs(i[0].y),c=Math.abs(i[0].z);f<=a&&(a=f,n.set(1,0,0)),l<=a&&(a=l,n.set(0,1,0)),c<=a&&n.set(0,0,1),p.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],p),s[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),s[d]=s[d-1].clone(),p.crossVectors(i[d-1],i[d]),p.length()>Number.EPSILON){p.normalize();let u=Math.acos(ot(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(p,u))}s[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(p.crossVectors(r[0],r[e]))>0&&(d=-d);for(let u=1;u<=e;u++)r[u].applyMatrix4(h.makeRotationAxis(i[u],d*u)),s[u].crossVectors(i[u],r[u])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lo=class extends fn{constructor(e=0,t=0,n=1,i=1,r=0,s=Math.PI*2,p=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=p,this.aRotation=h}getPoint(e,t=new Ue){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);let p=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(p),a=this.aY+this.yRadius*Math.sin(p);if(this.aRotation!==0){let f=Math.cos(this.aRotation),l=Math.sin(this.aRotation),c=h-this.aX,d=a-this.aY;h=c*f-d*l+this.aX,a=c*l+d*f+this.aY}return n.set(h,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oa=class extends Lo{constructor(e,t,n,i,r,s){super(e,t,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let o=0,e=0,t=0,n=0;function i(r,s,p,h){o=r,e=p,t=-3*r+3*s-2*p-h,n=2*r-2*s+p+h}return{initCatmullRom:function(r,s,p,h,a){i(s,p,a*(p-r),a*(h-s))},initNonuniformCatmullRom:function(r,s,p,h,a,f,l){let c=(s-r)/a-(p-r)/(a+f)+(p-s)/f,d=(p-s)/f-(h-s)/(f+l)+(h-p)/l;c*=f,d*=f,i(s,p,c,d)},calc:function(r){let s=r*r,p=s*r;return o+e*r+t*s+n*p}}}var Nf=new C,zf=new C,hp=new th,fp=new th,lp=new th,No=class extends fn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e,p=Math.floor(s),h=s-p;this.closed?p+=p>0?0:(Math.floor(Math.abs(p)/r)+1)*r:h===0&&p===r-1&&(p=r-2,h=1);let a,f;this.closed||p>0?a=i[(p-1)%r]:(zf.subVectors(i[0],i[1]).add(i[0]),a=zf);let l=i[p%r],c=i[(p+1)%r];if(this.closed||p+2<r?f=i[(p+2)%r]:(Nf.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,u=Math.pow(a.distanceToSquared(l),d),U=Math.pow(l.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(f),d);U<1e-4&&(U=1),u<1e-4&&(u=U),_<1e-4&&(_=U),hp.initNonuniformCatmullRom(a.x,l.x,c.x,f.x,u,U,_),fp.initNonuniformCatmullRom(a.y,l.y,c.y,f.y,u,U,_),lp.initNonuniformCatmullRom(a.z,l.z,c.z,f.z,u,U,_)}else this.curveType==="catmullrom"&&(hp.initCatmullRom(a.x,l.x,c.x,f.x,this.tension),fp.initCatmullRom(a.y,l.y,c.y,f.y,this.tension),lp.initCatmullRom(a.z,l.z,c.z,f.z,this.tension));return n.set(hp.calc(h),fp.calc(h),lp.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kf(o,e,t,n,i){let r=(n-e)*.5,s=(i-t)*.5,p=o*o,h=o*p;return(2*t-2*n+r+s)*h+(-3*t+3*n-2*r-s)*p+r*o+t}function fu(o,e){let t=1-o;return t*t*e}function lu(o,e){return 2*(1-o)*o*e}function cu(o,e){return o*o*e}function Gr(o,e,t,n){return fu(o,e)+lu(o,t)+cu(o,n)}function du(o,e){let t=1-o;return t*t*t*e}function uu(o,e){let t=1-o;return 3*t*t*o*e}function wu(o,e){return 3*(1-o)*o*o*e}function _u(o,e){return o*o*o*e}function Sr(o,e,t,n,i){return du(o,e)+uu(o,t)+wu(o,n)+_u(o,i)}var Ir=class extends fn{constructor(e=new Ue,t=new Ue,n=new Ue,i=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ue){let n=t,i=this.v0,r=this.v1,s=this.v2,p=this.v3;return n.set(Sr(e,i.x,r.x,s.x,p.x),Sr(e,i.y,r.y,s.y,p.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends fn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,s=this.v2,p=this.v3;return n.set(Sr(e,i.x,r.x,s.x,p.x),Sr(e,i.y,r.y,s.y,p.y),Sr(e,i.z,r.z,s.z,p.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vr=class extends fn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends fn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends fn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Gr(e,i.x,r.x,s.x),Gr(e,i.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends fn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Gr(e,i.x,r.x,s.x),Gr(e,i.y,r.y,s.y),Gr(e,i.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,i=this.points,r=(i.length-1)*e,s=Math.floor(r),p=r-s,h=i[s===0?s:s-1],a=i[s],f=i[s>i.length-2?i.length-1:s+1],l=i[s>i.length-3?i.length-1:s+2];return n.set(kf(p,h.x,a.x,f.x,l.x),kf(p,h.y,a.y,f.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ue().fromArray(i))}return this}},gp=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:No,CubicBezierCurve:Ir,CubicBezierCurve3:zo,EllipseCurve:Lo,LineCurve:Vr,LineCurve3:Wa,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:Ha,SplineCurve:Nr}),Ga=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let s=i[r]-n,p=this.curves[r],h=p.getLength(),a=h===0?0:1-s/h;return p.getPointAt(a,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],p=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,h=s.getPoints(p);for(let a=0;a<h.length;a++){let f=h[a];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new gp[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},zr=class extends Ga{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vr(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Lr(this.currentPoint.clone(),new Ue(e,t),new Ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,s){let p=new Ir(this.currentPoint.clone(),new Ue(e,t),new Ue(n,i),new Ue(r,s));return this.curves.push(p),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Nr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,s){let p=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+p,t+h,n,i,r,s),this}absarc(e,t,n,i,r,s){return this.absellipse(e,t,n,n,i,r,s),this}ellipse(e,t,n,i,r,s,p,h){let a=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+a,t+f,n,i,r,s,p,h),this}absellipse(e,t,n,i,r,s,p,h){let a=new Lo(e,t,n,i,r,s,p,h);if(this.curves.length>0){let l=a.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(a);let f=a.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class extends zr{constructor(e){super(e),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new zr().fromJSON(i))}return this}};function gu(o,e,t=2){let n=e&&e.length,i=n?e[0]*t:o.length,r=kl(o,0,i,t,!0),s=[];if(!r||r.next===r.prev)return s;let p,h,a;if(n&&(r=Ou(o,e,r,t)),o.length>80*t){p=o[0],h=o[1];let f=p,l=h;for(let c=t;c<i;c+=t){let d=o[c],u=o[c+1];d<p&&(p=d),u<h&&(h=u),d>f&&(f=d),u>l&&(l=u)}a=Math.max(f-p,l-h),a=a!==0?32767/a:0}return kr(r,s,t,p,h,a,0),s}function kl(o,e,t,n,i){let r;if(i===Eu(o,e,t,n)>0)for(let s=e;s<t;s+=n)r=Qf(s/n|0,o[s],o[s+1],r);else for(let s=t-n;s>=e;s-=n)r=Qf(s/n|0,o[s],o[s+1],r);return r&&ko(r,r.next)&&(qr(r),r=r.next),r}function qi(o,e){if(!o)return o;e||(e=o);let t=o,n;do if(n=!1,!t.steiner&&(ko(t,t.next)||Ht(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kr(o,e,t,n,i,r,s){if(!o)return;!s&&r&&Du(o,n,i,r);let p=o;for(;o.prev!==o.next;){let h=o.prev,a=o.next;if(r?xu(o,n,i,r):Uu(o)){e.push(h.i,o.i,a.i),qr(o),o=a.next,p=a.next;continue}if(o=a,o===p){s?s===1?(o=Pu(qi(o),e),kr(o,e,t,n,i,r,2)):s===2&&mu(o,e,t,n,i,r):kr(qi(o),e,t,n,i,r,1);break}}}function Uu(o){let e=o.prev,t=o,n=o.next;if(Ht(e,t,n)>=0)return!1;let i=e.x,r=t.x,s=n.x,p=e.y,h=t.y,a=n.y,f=Math.min(i,r,s),l=Math.min(p,h,a),c=Math.max(i,r,s),d=Math.max(p,h,a),u=n.next;for(;u!==e;){if(u.x>=f&&u.x<=c&&u.y>=l&&u.y<=d&&mr(i,p,r,h,s,a,u.x,u.y)&&Ht(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function xu(o,e,t,n){let i=o.prev,r=o,s=o.next;if(Ht(i,r,s)>=0)return!1;let p=i.x,h=r.x,a=s.x,f=i.y,l=r.y,c=s.y,d=Math.min(p,h,a),u=Math.min(f,l,c),U=Math.max(p,h,a),_=Math.max(f,l,c),w=Up(d,u,e,t,n),x=Up(U,_,e,t,n),S=o.prevZ,m=o.nextZ;for(;S&&S.z>=w&&m&&m.z<=x;){if(S.x>=d&&S.x<=U&&S.y>=u&&S.y<=_&&S!==i&&S!==s&&mr(p,f,h,l,a,c,S.x,S.y)&&Ht(S.prev,S,S.next)>=0||(S=S.prevZ,m.x>=d&&m.x<=U&&m.y>=u&&m.y<=_&&m!==i&&m!==s&&mr(p,f,h,l,a,c,m.x,m.y)&&Ht(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;S&&S.z>=w;){if(S.x>=d&&S.x<=U&&S.y>=u&&S.y<=_&&S!==i&&S!==s&&mr(p,f,h,l,a,c,S.x,S.y)&&Ht(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;m&&m.z<=x;){if(m.x>=d&&m.x<=U&&m.y>=u&&m.y<=_&&m!==i&&m!==s&&mr(p,f,h,l,a,c,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Pu(o,e){let t=o;do{let n=t.prev,i=t.next.next;!ko(n,i)&&ql(n,t,t.next,i)&&Qr(n,i)&&Qr(i,n)&&(e.push(n.i,t.i,i.i),qr(t),qr(t.next),t=o=i),t=t.next}while(t!==o);return qi(t)}function mu(o,e,t,n,i,r){let s=o;do{let p=s.next.next;for(;p!==s.prev;){if(s.i!==p.i&&yu(s,p)){let h=Yl(s,p);s=qi(s,s.next),h=qi(h,h.next),kr(s,e,t,n,i,r,0),kr(h,e,t,n,i,r,0);return}p=p.next}s=s.next}while(s!==o)}function Ou(o,e,t,n){let i=[];for(let r=0,s=e.length;r<s;r++){let p=e[r]*n,h=r<s-1?e[r+1]*n:o.length,a=kl(o,p,h,n,!1);a===a.next&&(a.steiner=!0),i.push(bu(a))}i.sort(Wu);for(let r=0;r<i.length;r++)t=Hu(i[r],t);return t}function Wu(o,e){let t=o.x-e.x;if(t===0&&(t=o.y-e.y,t===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Hu(o,e){let t=Gu(o,e);if(!t)return e;let n=Yl(t,o);return qi(n,n.next),qi(t,t.next)}function Gu(o,e){let t=e,n=o.x,i=o.y,r=-1/0,s;if(ko(o,t))return t;do{if(ko(o,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let l=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(l<=n&&l>r&&(r=l,s=t.x<t.next.x?t:t.next,l===n))return s}t=t.next}while(t!==e);if(!s)return null;let p=s,h=s.x,a=s.y,f=1/0;t=s;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Ql(i<a?n:r,i,h,a,i<a?r:n,i,t.x,t.y)){let l=Math.abs(i-t.y)/(n-t.x);Qr(t,o)&&(l<f||l===f&&(t.x>s.x||t.x===s.x&&Su(s,t)))&&(s=t,f=l)}t=t.next}while(t!==p);return s}function Su(o,e){return Ht(o.prev,o,e.prev)<0&&Ht(e.next,o,o.next)<0}function Du(o,e,t,n){let i=o;do i.z===0&&(i.z=Up(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Xu(i)}function Xu(o){let e,t=1;do{let n=o,i;o=null;let r=null;for(e=0;n;){e++;let s=n,p=0;for(let a=0;a<t&&(p++,s=s.nextZ,!!s);a++);let h=t;for(;p>0||h>0&&s;)p!==0&&(h===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,p--):(i=s,s=s.nextZ,h--),r?r.nextZ=i:o=i,i.prevZ=r,r=i;n=s}r.nextZ=null,t*=2}while(e>1);return o}function Up(o,e,t,n,i){return o=(o-t)*i|0,e=(e-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function bu(o){let e=o,t=o;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==o);return t}function Ql(o,e,t,n,i,r,s,p){return(i-s)*(e-p)>=(o-s)*(r-p)&&(o-s)*(n-p)>=(t-s)*(e-p)&&(t-s)*(r-p)>=(i-s)*(n-p)}function mr(o,e,t,n,i,r,s,p){return!(o===s&&e===p)&&Ql(o,e,t,n,i,r,s,p)}function yu(o,e){return o.next.i!==e.i&&o.prev.i!==e.i&&!Tu(o,e)&&(Qr(o,e)&&Qr(e,o)&&Au(o,e)&&(Ht(o.prev,o,e.prev)||Ht(o,e.prev,e))||ko(o,e)&&Ht(o.prev,o,o.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(o,e,t){return(e.y-o.y)*(t.x-e.x)-(e.x-o.x)*(t.y-e.y)}function ko(o,e){return o.x===e.x&&o.y===e.y}function ql(o,e,t,n){let i=ia(Ht(o,e,t)),r=ia(Ht(o,e,n)),s=ia(Ht(t,n,o)),p=ia(Ht(t,n,e));return!!(i!==r&&s!==p||i===0&&na(o,t,e)||r===0&&na(o,n,e)||s===0&&na(t,o,n)||p===0&&na(t,e,n))}function na(o,e,t){return e.x<=Math.max(o.x,t.x)&&e.x>=Math.min(o.x,t.x)&&e.y<=Math.max(o.y,t.y)&&e.y>=Math.min(o.y,t.y)}function ia(o){return o>0?1:o<0?-1:0}function Tu(o,e){let t=o;do{if(t.i!==o.i&&t.next.i!==o.i&&t.i!==e.i&&t.next.i!==e.i&&ql(t,t.next,o,e))return!0;t=t.next}while(t!==o);return!1}function Qr(o,e){return Ht(o.prev,o,o.next)<0?Ht(o,e,o.next)>=0&&Ht(o,o.prev,e)>=0:Ht(o,e,o.prev)<0||Ht(o,o.next,e)<0}function Au(o,e){let t=o,n=!1,i=(o.x+e.x)/2,r=(o.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==o);return n}function Yl(o,e){let t=xp(o.i,o.x,o.y),n=xp(e.i,e.x,e.y),i=o.next,r=e.prev;return o.next=e,e.prev=o,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qf(o,e,t,n){let i=xp(o,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qr(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function xp(o,e,t){return{i:o,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eu(o,e,t,n){let i=0;for(let r=e,s=t-n;r<t;r+=n)i+=(o[s]-o[r])*(o[r+1]+o[s+1]),s=r;return i}var Pp=class{static triangulate(e,t,n=2){return gu(e,t,n)}},vn=class o{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return o.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];qf(e),Yf(n,e);let s=e.length;t.forEach(qf);for(let h=0;h<t.length;h++)i.push(s),s+=t[h].length,Yf(n,t[h]);let p=Pp.triangulate(n,i);for(let h=0;h<p.length;h+=3)r.push(p.slice(h,h+3));return r}};function qf(o){let e=o.length;e>2&&o[e-1].equals(o[0])&&o.pop()}function Yf(o,e){for(let t=0;t<e.length;t++)o.push(e[t].x),o.push(e[t].y)}var Yr=class o extends Ft{constructor(e=new Qi([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let p=0,h=e.length;p<h;p++){let a=e[p];s(a)}this.setAttribute("position",new mt(i,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function s(p){let h=[],a=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,l=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,u=t.bevelSize!==void 0?t.bevelSize:d-.1,U=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,w=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:vu,S,m=!1,G,O,g,H;if(w){S=w.getSpacedPoints(f),m=!0,c=!1;let Y=w.isCatmullRomCurve3?w.closed:!1;G=w.computeFrenetFrames(f,Y),O=new C,g=new C,H=new C}c||(_=0,d=0,u=0,U=0);let E=p.extractPoints(a),X=E.shape,b=E.holes;!vn.isClockWise(X)&&(X=X.reverse());for(let Y=0,de=b.length;Y<de;Y++){let oe=b[Y];vn.isClockWise(oe)&&(b[Y]=oe.reverse())}function T(Y){let oe=10000000000000001e-36,Ge=Y[0];for(let v=1;v<=Y.length;v++){let te=v%Y.length,pe=Y[te],ae=pe.x-Ge.x,he=pe.y-Ge.y,Ee=ae*ae+he*he,y=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(Ge.x),Math.abs(Ge.y)),Fe=oe*y*y;if(Ee<=Fe){Y.splice(te,1),v--;continue}Ge=pe}}T(X),b.forEach(T);let B=b.length,R=X;for(let Y=0;Y<B;Y++){let de=b[Y];X=X.concat(de)}function L(Y,de,oe){return de||je("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(de,oe)}let I=X.length;function j(Y,de,oe){let Ge,v,te,pe=Y.x-de.x,ae=Y.y-de.y,he=oe.x-Y.x,Ee=oe.y-Y.y,y=pe*pe+ae*ae,Fe=pe*Ee-ae*he;if(Math.abs(Fe)>Number.EPSILON){let Se=Math.sqrt(y),ke=Math.sqrt(he*he+Ee*Ee),re=de.x-ae/Se,ht=de.y+pe/Se,Ce=oe.x-Ee/ke,Le=oe.y+he/ke,D=((Ce-re)*Ee-(Le-ht)*he)/(pe*Ee-ae*he);Ge=re+pe*D-Y.x,v=ht+ae*D-Y.y;let P=Ge*Ge+v*v;if(P<=2)return new Ue(Ge,v);te=Math.sqrt(P/2)}else{let Se=!1;pe>Number.EPSILON?he>Number.EPSILON&&(Se=!0):pe<-Number.EPSILON?he<-Number.EPSILON&&(Se=!0):Math.sign(ae)===Math.sign(Ee)&&(Se=!0),Se?(Ge=-ae,v=pe,te=Math.sqrt(y)):(Ge=pe,v=ae,te=Math.sqrt(y/2))}return new Ue(Ge/te,v/te)}let z=[];for(let Y=0,de=R.length,oe=de-1,Ge=Y+1;Y<de;Y++,oe++,Ge++)oe===de&&(oe=0),Ge===de&&(Ge=0),z[Y]=j(R[Y],R[oe],R[Ge]);let Z=[],se,ge=z.concat();for(let Y=0,de=B;Y<de;Y++){let oe=b[Y];se=[];for(let Ge=0,v=oe.length,te=v-1,pe=Ge+1;Ge<v;Ge++,te++,pe++)te===v&&(te=0),pe===v&&(pe=0),se[Ge]=j(oe[Ge],oe[te],oe[pe]);Z.push(se),ge=ge.concat(se)}let Ie;if(_===0)Ie=vn.triangulateShape(R,b);else{let Y=[],de=[];for(let oe=0;oe<_;oe++){let Ge=oe/_,v=d*Math.cos(Ge*Math.PI/2),te=u*Math.sin(Ge*Math.PI/2)+U;for(let pe=0,ae=R.length;pe<ae;pe++){let he=L(R[pe],z[pe],te);ce(he.x,he.y,-v),Ge===0&&Y.push(he)}for(let pe=0,ae=B;pe<ae;pe++){let he=b[pe];se=Z[pe];let Ee=[];for(let y=0,Fe=he.length;y<Fe;y++){let Se=L(he[y],se[y],te);ce(Se.x,Se.y,-v),Ge===0&&Ee.push(Se)}Ge===0&&de.push(Ee)}}Ie=vn.triangulateShape(Y,de)}let k=Ie.length,we=u+U;for(let Y=0;Y<I;Y++){let de=c?L(X[Y],ge[Y],we):X[Y];m?(g.copy(G.normals[0]).multiplyScalar(de.x),O.copy(G.binormals[0]).multiplyScalar(de.y),H.copy(S[0]).add(g).add(O),ce(H.x,H.y,H.z)):ce(de.x,de.y,0)}for(let Y=1;Y<=f;Y++)for(let de=0;de<I;de++){let oe=c?L(X[de],ge[de],we):X[de];m?(g.copy(G.normals[Y]).multiplyScalar(oe.x),O.copy(G.binormals[Y]).multiplyScalar(oe.y),H.copy(S[Y]).add(g).add(O),ce(H.x,H.y,H.z)):ce(oe.x,oe.y,l/f*Y)}for(let Y=_-1;Y>=0;Y--){let de=Y/_,oe=d*Math.cos(de*Math.PI/2),Ge=u*Math.sin(de*Math.PI/2)+U;for(let v=0,te=R.length;v<te;v++){let pe=L(R[v],z[v],Ge);ce(pe.x,pe.y,l+oe)}for(let v=0,te=b.length;v<te;v++){let pe=b[v];se=Z[v];for(let ae=0,he=pe.length;ae<he;ae++){let Ee=L(pe[ae],se[ae],Ge);m?ce(Ee.x,Ee.y+S[f-1].y,S[f-1].x+oe):ce(Ee.x,Ee.y,l+oe)}}}be(),Me();function be(){let Y=i.length/3;if(c){let de=0,oe=I*de;for(let Ge=0;Ge<k;Ge++){let v=Ie[Ge];Ae(v[2]+oe,v[1]+oe,v[0]+oe)}de=f+_*2,oe=I*de;for(let Ge=0;Ge<k;Ge++){let v=Ie[Ge];Ae(v[0]+oe,v[1]+oe,v[2]+oe)}}else{for(let de=0;de<k;de++){let oe=Ie[de];Ae(oe[2],oe[1],oe[0])}for(let de=0;de<k;de++){let oe=Ie[de];Ae(oe[0]+I*f,oe[1]+I*f,oe[2]+I*f)}}n.addGroup(Y,i.length/3-Y,0)}function Me(){let Y=i.length/3,de=0;Q(R,de),de+=R.length;for(let oe=0,Ge=b.length;oe<Ge;oe++){let v=b[oe];Q(v,de),de+=v.length}n.addGroup(Y,i.length/3-Y,1)}function Q(Y,de){let oe=Y.length;for(;--oe>=0;){let Ge=oe,v=oe-1;v<0&&(v=Y.length-1);for(let te=0,pe=f+_*2;te<pe;te++){let ae=I*te,he=I*(te+1),Ee=de+Ge+ae,y=de+v+ae,Fe=de+v+he,Se=de+Ge+he;Pe(Ee,y,Fe,Se)}}}function ce(Y,de,oe){h.push(Y),h.push(de),h.push(oe)}function Ae(Y,de,oe){ye(Y),ye(de),ye(oe);let Ge=i.length/3,v=x.generateTopUV(n,i,Ge-3,Ge-2,Ge-1);Ye(v[0]),Ye(v[1]),Ye(v[2])}function Pe(Y,de,oe,Ge){ye(Y),ye(de),ye(Ge),ye(de),ye(oe),ye(Ge);let v=i.length/3,te=x.generateSideWallUV(n,i,v-6,v-3,v-2,v-1);Ye(te[0]),Ye(te[1]),Ye(te[3]),Ye(te[1]),Ye(te[2]),Ye(te[3])}function ye(Y){i.push(h[Y*3+0]),i.push(h[Y*3+1]),i.push(h[Y*3+2])}function Ye(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cu(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let p=t[e.shapes[r]];n.push(p)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new gp[i.type]().fromJSON(i)),new o(n,e.options)}},vu={generateTopUV:function(o,e,t,n,i){let r=e[t*3],s=e[t*3+1],p=e[n*3],h=e[n*3+1],a=e[i*3],f=e[i*3+1];return[new Ue(r,s),new Ue(p,h),new Ue(a,f)]},generateSideWallUV:function(o,e,t,n,i,r){let s=e[t*3],p=e[t*3+1],h=e[t*3+2],a=e[n*3],f=e[n*3+1],l=e[n*3+2],c=e[i*3],d=e[i*3+1],u=e[i*3+2],U=e[r*3],_=e[r*3+1],w=e[r*3+2];return Math.abs(p-f)<Math.abs(s-a)?[new Ue(s,1-h),new Ue(a,1-l),new Ue(c,1-u),new Ue(U,1-w)]:[new Ue(p,1-h),new Ue(f,1-l),new Ue(d,1-u),new Ue(_,1-w)]}};function Cu(o,e,t){if(t.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let r=o[n];t.shapes.push(r.uuid)}else t.shapes.push(o.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yt=class o extends Ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,s=t/2,p=Math.floor(n),h=Math.floor(i),a=p+1,f=h+1,l=e/p,c=t/h,d=[],u=[],U=[],_=[];for(let w=0;w<f;w++){let x=w*c-s;for(let S=0;S<a;S++){let m=S*l-r;u.push(m,-x,0),U.push(0,0,1),_.push(S/p),_.push(1-w/h)}}for(let w=0;w<h;w++)for(let x=0;x<p;x++){let S=x+a*w,m=x+a*(w+1),G=x+1+a*(w+1),O=x+1+a*w;d.push(S,m,O),d.push(m,G,O)}this.setIndex(d),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(U,3)),this.setAttribute("uv",new mt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gi=class o extends Ft{constructor(e=new Qi([new Ue(0,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],s=[],p=0,h=0;if(Array.isArray(e)===!1)a(e);else for(let f=0;f<e.length;f++)a(e[f]),this.addGroup(p,h,f),p+=h,h=0;this.setIndex(n),this.setAttribute("position",new mt(i,3)),this.setAttribute("normal",new mt(r,3)),this.setAttribute("uv",new mt(s,2));function a(f){let l=i.length/3,c=f.extractPoints(t),d=c.shape,u=c.holes;vn.isClockWise(d)===!1&&(d=d.reverse());for(let _=0,w=u.length;_<w;_++){let x=u[_];vn.isClockWise(x)===!0&&(u[_]=x.reverse())}let U=vn.triangulateShape(d,u);for(let _=0,w=u.length;_<w;_++){let x=u[_];d=d.concat(x)}for(let _=0,w=d.length;_<w;_++){let x=d[_];i.push(x.x,x.y,0),r.push(0,0,1),s.push(x.x,x.y)}for(let _=0,w=U.length;_<w;_++){let x=U[_],S=x[0]+l,m=x[1]+l,G=x[2]+l;n.push(S,m,G),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fu(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let s=t[e.shapes[i]];n.push(s)}return new o(n,e.curveSegments)}};function Fu(o,e){if(e.shapes=[],Array.isArray(o))for(let t=0,n=o.length;t<n;t++){let i=o[t];e.shapes.push(i.uuid)}else e.shapes.push(o.uuid);return e}var jr=class extends qt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function oo(o){let e={};for(let t in o){e[t]={};for(let n in o[t]){let i=o[t][n];if(jf(i))i.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(jf(i[0])){let r=[];for(let s=0,p=i.length;s<p;s++)r[s]=i[s].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function jt(o){let e={};for(let t=0;t<o.length;t++){let n=oo(o[t]);for(let i in n)e[i]=n[i]}return e}function jf(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Mu(o){let e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function nh(o){let e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var jl={clone:oo,merge:jt},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=Mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new et().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sa=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bt=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zr=class extends qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ba,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Da=class extends qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=El,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oi(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Or(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}function Ru(o){function e(i,r){return o[i]-o[r]}let t=o.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Zf(o,e,t){let n=o.length,i=new o.constructor(n);for(let r=0,s=0;s!==n;++r){let p=t[r]*e;for(let h=0;h!==e;++h)i[s++]=o[p+h]}return i}function Iu(o,e,t,n){let i=1,r=o[0];for(;r!==void 0&&r[n]===void 0;)r=o[i++];if(r===void 0)return;let s=r[n];if(s!==void 0)if(Array.isArray(s))do s=r[n],s!==void 0&&(e.push(r.time),t.push(...s)),r=o[i++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[n],s!==void 0&&(e.push(r.time),s.toArray(t,t.length)),r=o[i++];while(r!==void 0);else do s=r[n],s!==void 0&&(e.push(r.time),t.push(s)),r=o[i++];while(r!==void 0)}var Rn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let s;n:{i:if(!(e<i)){for(let p=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===p)break;if(r=i,i=t[++n],e<i)break t}s=t.length;break n}if(!(e>=r)){let p=t[1];e<p&&(n=2,r=p);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=r,r=t[--n-1],e>=r)break t}s=n,n=0;break n}break e}for(;n<s;){let p=n+s>>>1;e<t[p]?s=p:n=p+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ba=class extends Rn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$i,endingEnd:$i}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,s=e+1,p=i[r],h=i[s];if(p===void 0)switch(this.getSettings_().endingStart){case Ri:r=e,p=2*t-n;break;case Dr:r=i.length-2,p=t+i[r]-i[r+1];break;default:r=e,p=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ri:s=e,h=2*n-t;break;case Dr:s=1,h=n+i[1]-i[0];break;default:s=e-1,h=t}let a=(n-t)*.5,f=this.valueSize;this._weightPrev=a/(t-p),this._weightNext=a/(h-n),this._offsetPrev=r*f,this._offsetNext=s*f}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,p=this.valueSize,h=e*p,a=h-p,f=this._offsetPrev,l=this._offsetNext,c=this._weightPrev,d=this._weightNext,u=(n-t)/(i-t),U=u*u,_=U*u,w=-c*_+2*c*U-c*u,x=(1+c)*_+(-1.5-2*c)*U+(-.5+c)*u+1,S=(-1-d)*_+(1.5+d)*U+.5*u,m=d*_-d*U;for(let G=0;G!==p;++G)r[G]=w*s[f+G]+x*s[a+G]+S*s[h+G]+m*s[l+G];return r}},Kr=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,p=this.valueSize,h=e*p,a=h-p,f=(n-t)/(i-t),l=1-f;for(let c=0;c!==p;++c)r[c]=s[a+c]*l+s[h+c]*f;return r}},ya=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ta=class extends Rn{interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,p=this.valueSize,h=e*p,a=h-p,f=this.inTangents,l=this.outTangents;if(!f||!l){let u=(n-t)/(i-t),U=1-u;for(let _=0;_!==p;++_)r[_]=s[a+_]*U+s[h+_]*u;return r}let c=p*2,d=e-1;for(let u=0;u!==p;++u){let U=s[a+u],_=s[h+u],w=d*c+u*2,x=l[w],S=l[w+1],m=e*c+u*2,G=f[m],O=f[m+1],g=Lu(n,t,x,G,i);r[u]=Zl(g,U,S,O,_)}return r}};function Zl(o,e,t,n,i){let r=1-o;return r*r*r*e+3*r*r*o*t+3*r*o*o*n+o*o*o*i}function Vu(o,e,t,n,i){let r=1-o;return 3*r*r*(t-e)+6*r*o*(n-t)+3*o*o*(i-n)}function Lu(o,e,t,n,i){let r=(o-e)/(i-e);for(let s=0;s<8;s++){let p=Zl(r,e,t,n,i)-o;if(Math.abs(p)<1e-10)break;let h=Vu(r,e,t,n,i);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-p/h))}return r}var on=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oi(t,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oi(e.times,Array),values:Oi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Or(e.settings)&&(n.settings={inTangents:Oi(e.settings.inTangents,Array),outTangents:Oi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ii:t=this.InterpolantFactoryMethodDiscrete;break;case Vi:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break;case wp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ii;case this.InterpolantFactoryMethodLinear:return Vi;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return wp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Or(this.settings)&&(Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Or(this.settings)&&(Jf(this.settings.inTangents,e),Jf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let p=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*p,s*p)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let p=0;p!==r;p++){let h=n[p];if(typeof h=="number"&&isNaN(h)){je("KeyframeTrack: Time is not a valid number.",this,p,h),e=!1;break}if(s!==null&&s>h){je("KeyframeTrack: Out of order keys.",this,p,h,s),e=!1;break}s=h}if(i!==void 0&&Dd(i))for(let p=0,h=i.length;p!==h;++p){let a=i[p];if(isNaN(a)){je("KeyframeTrack: Value is not a valid number.",this,p,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===aa,r=e.length-1,s=1;for(let p=1;p<r;++p){let h=!1,a=e[p],f=e[p+1];if(a!==f&&(p!==1||a!==e[0]))if(i)h=!0;else{let l=p*n,c=l-n,d=l+n;for(let u=0;u!==n;++u){let U=t[l+u];if(U!==t[c+u]||U!==t[d+u]){h=!0;break}}}if(h){if(p!==s){e[s]=e[p];let l=p*n,c=s*n;for(let d=0;d!==n;++d)t[c+d]=t[l+d]}++s}}if(r>0){e[s]=e[r];for(let p=r*n,h=s*n,a=0;a!==n;++a)t[h+a]=t[p+a];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Or(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Kf(o,e){for(let t=0,n=o.length;t!==n;t+=2)o[t]+=e}function Jf(o,e){for(let t=0,n=o.length;t!==n;t+=2)o[t]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Vi;var hi=class extends on{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Ii;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Jr.prototype.ValueTypeName="color";var fi=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};fi.prototype.ValueTypeName="number";var Aa=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,p=this.valueSize,h=(n-t)/(i-t),a=e*p;for(let f=a+p;a!==f;a+=4)Xt.slerpFlat(r,0,s,a-p,s,a,h);return r}},li=class extends on{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends on{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Ii;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Si.prototype.ValueTypeName="vector";var Yi=class{constructor(e="",t=-1,n=[],i=W0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let s=0,p=n.length;s!==p;++s)t.push(zu(n[s]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,s=n.length;r!==s;++r)t.push(on.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,s=[];for(let p=0;p<r;p++){let h=[],a=[];h.push((p+r-1)%r,p,(p+1)%r),a.push(0,1,0);let f=Ru(h);h=Zf(h,1,f),a=Zf(a,1,f),!i&&h[0]===0&&(h.push(r),a.push(a[0])),s.push(new fi(".morphTargetInfluences["+t[p].name+"]",h,a).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let p=0,h=e.length;p<h;p++){let a=e[p],f=a.name.match(r);if(f&&f.length>1){let l=f[1],c=i[l];c||(i[l]=c=[]),c.push(a)}}let s=[];for(let p in i)s.push(this.CreateFromMorphTargetSequence(p,i[p],t,n));return s}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Nu(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fi;case"vector":case"vector2":case"vector3":case"vector4":return Si;case"color":return Jr;case"quaternion":return li;case"bool":case"boolean":return hi;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function zu(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Nu(o.type);if(o.times===void 0){let n=[],i=[];Iu(o.keys,n,i,"value"),o.times=n,o.values=i}let t;return e.parse!==void 0?t=e.parse(o):t=new e(o.name,o.times,o.values,o.interpolation),Or(o.settings)&&(t.settings={inTangents:Oi(o.settings.inTangents,Float32Array),outTangents:Oi(o.settings.outTangents,Float32Array)}),t}var Cn={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(el(o)||(this.files[o]=e))},get:function(o){if(this.enabled!==!1&&!el(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function el(o){try{let e=o.slice(o.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ea=class{constructor(e,t,n){let i=this,r=!1,s=0,p=0,h,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){p++,r===!1&&i.onStart!==void 0&&i.onStart(f,s,p),r=!0},this.itemEnd=function(f){s++,i.onProgress!==void 0&&i.onProgress(f,s,p),s===p&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,l){return a.push(f,l),this},this.removeHandler=function(f){let l=a.indexOf(f);return l!==-1&&a.splice(l,2),this},this.getHandler=function(f){for(let l=0,c=a.length;l<c;l+=2){let d=a[l],u=a[l+1];if(d.global&&(d.lastIndex=0),d.test(f))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kl=new Ea,In=class{constructor(e){this.manager=e!==void 0?e:Kl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};In.DEFAULT_MATERIAL_NAME="__DEFAULT";var ii={},mp=class extends Error{constructor(e,t){super(e),this.response=t}},Qo=class extends In{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Cn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ii[e]!==void 0){ii[e].push({onLoad:t,onProgress:n,onError:i});return}ii[e]=[],ii[e].push({onLoad:t,onProgress:n,onError:i});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),p=this.mimeType,h=this.responseType;fetch(s).then(a=>{if(a.status===200||a.status===0){if(a.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||a.body===void 0||a.body.getReader===void 0)return a;let f=ii[e],l=a.body.getReader(),c=a.headers.get("X-File-Size")||a.headers.get("Content-Length"),d=c?parseInt(c):0,u=d!==0,U=0,_=new ReadableStream({start(w){x();function x(){l.read().then(({done:S,value:m})=>{if(S)w.close();else{U+=m.byteLength;let G=new ProgressEvent("progress",{lengthComputable:u,loaded:U,total:d});for(let O=0,g=f.length;O<g;O++){let H=f[O];H.onProgress&&H.onProgress(G)}w.enqueue(m),x()}},S=>{w.error(S)})}}});return new Response(_)}else throw new mp(`fetch for "${a.url}" responded with ${a.status}: ${a.statusText}`,a)}).then(a=>{switch(h){case"arraybuffer":return a.arrayBuffer();case"blob":return a.blob();case"document":return a.text().then(f=>new DOMParser().parseFromString(f,p));case"json":return a.json();default:if(p==="")return a.text();{let l=/charset="?([^;"\s]*)"?/i.exec(p),c=l&&l[1]?l[1].toLowerCase():void 0,d=new TextDecoder(c);return a.arrayBuffer().then(u=>d.decode(u))}}}).then(a=>{Cn.add(`file:${e}`,a);let f=ii[e];delete ii[e];for(let l=0,c=f.length;l<c;l++){let d=f[l];d.onLoad&&d.onLoad(a)}}).catch(a=>{let f=ii[e];if(f===void 0)throw this.manager.itemError(e),a;delete ii[e];for(let l=0,c=f.length;l<c;l++){let d=f[l];d.onError&&d.onError(a)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wo=new WeakMap,va=class extends In{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=Cn.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let l=Wo.get(s);l===void 0&&(l=[],Wo.set(s,l)),l.push({onLoad:t,onError:i})}return s}let p=yo("img");function h(){f(),t&&t(this);let l=Wo.get(this)||[];for(let c=0;c<l.length;c++){let d=l[c];d.onLoad&&d.onLoad(this)}Wo.delete(this),r.manager.itemEnd(e)}function a(l){f(),i&&i(l),Cn.remove(`image:${e}`);let c=Wo.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];u.onError&&u.onError(l)}Wo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){p.removeEventListener("load",h,!1),p.removeEventListener("error",a,!1)}return p.addEventListener("load",h,!1),p.addEventListener("error",a,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(p.crossOrigin=this.crossOrigin),Cn.add(`image:${e}`,p),r.manager.itemStart(e),p.fetchPriority=this.priority,p.src=e,p}};var ji=class extends In{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,s=new va(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(p){r.image=p,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},qo=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var cp=new et,tl=new C,nl=new C,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tl.setFromMatrixPosition(e.matrixWorld),t.position.copy(tl),nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){cp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=i?i.z/r.x:1,p=i?i.w/r.y:1,h=i?i.x/r.x:0,a=i?i.y/r.y:0;e.coordinateSystem===bo||e.reversedDepth?t.set(.5*s,0,0,.5*s+h,0,.5*p,0,.5*p+a,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+h,0,.5*p,0,.5*p+a,0,0,.5,.5,0,0,0,1),t.multiply(cp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oa=new C,ra=new Xt,En=new C,es=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oa,ra,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,ra,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(oa,ra,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,ra,En.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},mi=new C,il=new Ue,ol=new Ue,Et=class extends es{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Li*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Li*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,il,ol),t.subVectors(ol,il)}setViewOffset(e,t,n,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let h=s.fullWidth,a=s.fullHeight;r+=s.offsetX*i/h,t-=s.offsetY*n/a,i*=s.width/h,n*=s.height/a}let p=this.filmOffset;p!==0&&(r+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Op=class extends Yo{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Li*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ts=class extends qo{constructor(e,t,n=0,i=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new Op}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wp=class extends Yo{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0}},Zi=class extends qo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ki=class extends es{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,s=n+e,p=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,s=r+a*this.view.width,p-=f*this.view.offsetY,h=p-f*this.view.height}this.projectionMatrix.makeOrthographic(r,s,p,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hp=class extends Yo{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var dp=new WeakMap,ns=class extends In{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=Cn.get(`image-bitmap:${e}`);if(s!==void 0){if(r.manager.itemStart(e),s.then){s.then(a=>{dp.has(s)===!0?(i&&i(dp.get(s)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(a),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);return}let p={};p.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",p.headers=this.requestHeader,p.priority=this.priority,p.cache=this.cache,p.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let h=fetch(e,p).then(function(a){return a.blob()}).then(function(a){return createImageBitmap(a,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(a){return Cn.add(`image-bitmap:${e}`,a),t&&t(a),r.manager.itemEnd(e),a}).catch(function(a){i&&i(a),dp.set(h,a),Cn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Cn.add(`image-bitmap:${e}`,h),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ho=-90,Go=1,jo=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Et(Ho,Go,e,t);i.layers=this.layers,this.add(i);let r=new Et(Ho,Go,e,t);r.layers=this.layers,this.add(r);let s=new Et(Ho,Go,e,t);s.layers=this.layers,this.add(s);let p=new Et(Ho,Go,e,t);p.layers=this.layers,this.add(p);let h=new Et(Ho,Go,e,t);h.layers=this.layers,this.add(h);let a=new Et(Ho,Go,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,p,h]=t;for(let a of t)this.remove(a);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,p,h,a,f]=this.children,l=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let U=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(n,3,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),n.texture.mipmapsAutoUpdate=U,e.setRenderTarget(n,5,i),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(l,c,d),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Ca=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fa=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,s;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,s=this.cumulativeWeight;if(s===0){for(let p=0;p!==i;++p)n[r+p]=n[p];s=t}else{s+=t;let p=t/s;this._mixBufferRegion(n,r,0,p,i)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,p=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let h=t*this._origIndex;this._mixBufferRegion(n,i,h,1-r,t)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let h=t,a=t+t;h!==a;++h)if(n[h]!==n[h+t]){p.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,s=i;r!==s;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let s=0;s!==r;++s)e[t+s]=e[n+s]}_slerp(e,t,n,i){Xt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let s=this._workIndex*r;Xt.multiplyQuaternionsFlat(e,s,e,t,e,n),Xt.slerpFlat(e,t,e,t,e,s,i)}_lerp(e,t,n,i,r){let s=1-i;for(let p=0;p!==r;++p){let h=t+p;e[h]=e[h]*s+e[n+p]*i}}_lerpAdditive(e,t,n,i,r){for(let s=0;s!==r;++s){let p=t+s;e[p]=e[p]+e[n+s]*i}}},ih="\\[\\]\\.:\\/",ku=new RegExp("["+ih+"]","g"),oh="[^"+ih+"]",Qu="[^"+ih.replace("\\.","")+"]",qu=/((?:WC+[\/:])*)/.source.replace("WC",oh),Yu=/(WCOD+)?/.source.replace("WCOD",Qu),ju=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Ku=new RegExp("^"+qu+Yu+ju+Zu+"$"),Ju=["material","materials","bones","map"],sa=["__proto__","constructor","prototype"],Gp=class{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class o{constructor(e,t,n){this.path=t,this.parsedPath=n||o.parseTrackName(t),this.node=o.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new o.Composite(e,t,n):new o(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ku,"")}static parseTrackName(e){let t=Ku.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ju.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let p=r[s];if(p.name===t||p.uuid===t)return p;let h=n(p.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=o.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(sa.includes(n)||sa.includes(t.objectIndex)||sa.includes(i)||sa.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===a){a=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(a!==void 0){if(e[a]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let s=e[i];if(s===void 0){let a=t.nodeName;je("PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",e);return}let p=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?p=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(p=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(s[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}h=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(h=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][p]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Gp;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ma=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,s=r.length,p=new Array(s),h={endingStart:$i,endingEnd:$i};for(let a=0;a!==s;++a){let f=r[a].createInterpolant(null);p[a]=f,f.settings=h}this._interpolantSettings=h,this._interpolants=p,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=yl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,s=r/i,p=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,s,t),this.warp(p,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,s=this.timeScale,p=this._timeScaleInterpolant;p===null&&(p=i._lendControlInterpolant(),this._timeScaleInterpolant=p);let h=p.parameterPositions,a=p.sampleValues;return h[0]=r,h[1]=r+n,a[0]=e/s,a[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let h=(e-r)*n;h<0||n===0?t=0:(this._startTime=null,t=n*h)}t*=this._updateTimeScale(e);let s=this._updateTime(t),p=this._updateWeight(e);if(p>0){let h=this._interpolants,a=this._propertyBindings;switch(this.blendMode){case Al:for(let f=0,l=h.length;f!==l;++f)h[f].evaluate(s),a[f].accumulateAdditive(p);break;case W0:default:for(let f=0,l=h.length;f!==l;++f)h[f].evaluate(s),a[f].accumulate(i,p)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,s=n===Tl;if(e===0)return r===-1?i:s&&(r&1)===1?t-i:i;if(n===bl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),i>=t||i<0){let p=Math.floor(i/t);i-=t*p,r+=Math.abs(p);let h=this.repetitions-r;if(h<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(h===1){let a=e<0;this._setEndings(a,!a,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:p})}}else this._loopCount=r,this.time=i;if(s&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,s=i.endingEnd;if(n?(i.endingStart=Ri,i.endingEnd=Ri):(e?i.endingStart=this.zeroSlopeAtStart?Ri:$i:i.endingStart=Dr,t?i.endingEnd=this.zeroSlopeAtEnd?Ri:$i:i.endingEnd=Dr),i.endingStart!==r||i.endingEnd!==s){let p=this._interpolants;for(let h=0,a=p.length;h!==a;++h)p[h]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,s=this._weightInterpolant;s===null&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);let p=s.parameterPositions,h=s.sampleValues;return p[0]=r,h[0]=t,p[1]=r+e,h[1]=n,this}},ew=new Float32Array(1),is=class extends Gn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,s=e._propertyBindings,p=e._interpolants,h=n.uuid,a=this._bindingsByRootAndName,f=a.get(h);f===void 0&&(f=new Map,a.set(h,f));for(let l=0;l!==r;++l){let c=i[l],d=c.name,u=f.get(d);if(u!==void 0)++u.referenceCount,s[l]=u;else{if(u=s[l],u!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,h,d));continue}let U=t&&t._propertyBindings[l].binding.parsedPath;u=new Fa(gt.create(n,d,U),c.ValueTypeName,c.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,h,d),s[l]=u}p[l].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,s=r.get(t);if(s===void 0)s={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,s);else{let p=s.knownActions;e._byClipCacheIndex=p.length,p.push(e)}e._cacheIndex=i.length,i.push(e),s.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,s=this._actionsByClip,p=s.get(r),h=p.knownActions,a=h[h.length-1],f=e._byClipCacheIndex;a._byClipCacheIndex=f,h[f]=a,h.pop(),e._byClipCacheIndex=null;let l=p.actionByRoot,c=(e._localRoot||this._root).uuid;l.delete(c),h.length===0&&s.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,s=i.get(t);s===void 0&&(s=new Map,i.set(t,s)),s.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,p=s.get(i),h=t[t.length-1],a=e._cacheIndex;h._cacheIndex=a,t[a]=h,t.pop(),p.delete(r),p.size===0&&s.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Kr(new Float32Array(2),new Float32Array(2),1,ew),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,s=typeof e=="string"?Yi.findByName(i,e):e,p=s!==null?s.uuid:e,h=this._actionsByClip.get(p),a=null;if(n===void 0&&(s!==null?n=s.blendMode:n=W0),h!==void 0){let l=h.actionByRoot.get(r);if(l!==void 0&&l.blendMode===n)return l;a=h.knownActions[0],s===null&&(s=a._clip)}if(s===null)return null;let f=new Ma(this,s,t,n);return this._bindAction(f,a),this._addInactiveAction(f,p,r),f}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Yi.findByName(n,e):e,s=r?r.uuid:e,p=this._actionsByClip.get(s);return p!==void 0&&p.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),s=this._accuIndex^=1;for(let a=0;a!==n;++a)t[a]._update(i,e,r,s);let p=this._bindings,h=this._nActiveBindings;for(let a=0;a!==h;++a)p[a].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let s=r.knownActions;for(let p=0,h=s.length;p!==h;++p){let a=s[p];this._deactivateAction(a);let f=a._cacheIndex,l=t[t.length-1];a._cacheIndex=null,a._byClipCacheIndex=null,l._cacheIndex=f,t[f]=l,t.pop(),this._removeInactiveBindingsForAction(a)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let s of n.values()){let p=s.actionByRoot.get(t);p!==void 0&&(this._deactivateAction(p),this._removeInactiveAction(p))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let s of r.values())s.restoreOriginalState(),this._removeInactiveBinding(s)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Sp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function rh(o,e,t,n){let i=tw(n);switch(t){case Np:return o*e;case La:return o*e/i.components*i.byteLength;case Na:return o*e/i.components*i.byteLength;case Xi:return o*e*2/i.components*i.byteLength;case za:return o*e*2/i.components*i.byteLength;case zp:return o*e*3/i.components*i.byteLength;case _n:return o*e*4/i.components*i.byteLength;case ka:return o*e*4/i.components*i.byteLength;case ps:case hs:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case fs:case ls:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case qa:case ja:return Math.max(o,16)*Math.max(e,8)/4;case Qa:case Ya:return Math.max(o,8)*Math.max(e,8)/2;case Za:case Ka:case e0:case t0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ja:case cs:case n0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case i0:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case o0:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case r0:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case s0:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case a0:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case p0:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case h0:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case f0:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case l0:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case c0:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case d0:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case u0:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case w0:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case _0:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case g0:case U0:case x0:return Math.ceil(o/4)*Math.ceil(e/4)*16;case P0:case m0:return Math.ceil(o/4)*Math.ceil(e/4)*8;case ds:case O0:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tw(o){switch(o){case sn:case Rp:return{byteLength:1,components:1};case er:case Ip:case Xn:return{byteLength:2,components:1};case Ia:case Va:return{byteLength:2,components:4};case Dn:case Ra:case en:return{byteLength:4,components:1};case Vp:case Lp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pc(){let o=null,e=!1,t=null,n=null;function i(r,s){n=o.requestAnimationFrame(i),t(r,s)}return{start:function(){e!==!0&&t!==null&&o!==null&&(n=o.requestAnimationFrame(i),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){o=r}}}function iw(o){let e=new WeakMap;function t(h,a){let f=h.array,l=h.usage,c=f.byteLength,d=o.createBuffer();o.bindBuffer(a,d),o.bufferData(a,f,l),h.onUploadCallback();let u;if(f instanceof Float32Array)u=o.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)u=o.HALF_FLOAT;else if(f instanceof Uint16Array)u=o.UNSIGNED_SHORT;else if(f instanceof Int16Array)u=o.SHORT;else if(f instanceof Uint32Array)u=o.UNSIGNED_INT;else if(f instanceof Int32Array)u=o.INT;else if(f instanceof Int8Array)u=o.BYTE;else if(f instanceof Uint8Array)u=o.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)u=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:u,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:c}}function n(h,a,f){let l=a.array,c=a.updateRanges;if(o.bindBuffer(f,h),c.length===0)o.bufferSubData(f,0,l);else{c.sort(i);let d=0;for(let u=1;u<c.length;u++){let U=c[d],_=c[u];_.start<=U.start+U.count+1?U.count=Math.max(U.count,_.start+_.count-U.start):(++d,c[d]=_)}c.length=d+1;for(let u=0,U=c.length;u<U;u++){let _=c[u];o.bufferSubData(f,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(h,a){return h.start-a.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function s(h){h.isInterleavedBufferAttribute&&(h=h.data);let a=e.get(h);a&&(o.deleteBuffer(a.buffer),e.delete(h))}function p(h,a){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let l=e.get(h);(!l||l.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let f=e.get(h);if(f===void 0)e.set(h,t(h,a));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,h,a),f.version=h.version}}return{get:r,remove:s,update:p}}var ow=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rw=`#ifdef USE_ALPHAHASH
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
#endif`,sw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fw=`#ifdef USE_AOMAP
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
#endif`,lw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cw=`#ifdef USE_BATCHING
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
#endif`,dw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ww=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_w=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gw=`#ifdef USE_IRIDESCENCE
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
#endif`,Uw=`#ifdef USE_BUMPMAP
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
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ow=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dw=`#define PI 3.141592653589793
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
} // validated`,Xw=`vec3 transformedNormal = objectNormal;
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
#endif`,bw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Aw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ew="gl_FragColor = linearToOutputTexel( gl_FragColor );",vw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cw=`#ifdef USE_ENVMAP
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
#endif`,Fw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mw=`#ifdef USE_ENVMAP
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
#endif`,Bw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$w=`#ifdef USE_ENVMAP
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
#endif`,Rw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nw=`#ifdef USE_GRADIENTMAP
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
}`,zw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yw=`#ifdef USE_ANISOTROPY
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
#endif`,jw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,__=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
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
#endif`,U_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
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
#endif`,D_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,Q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform float backgroundBlurriness;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,yg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:ow,alphahash_pars_fragment:rw,alphamap_fragment:sw,alphamap_pars_fragment:aw,alphatest_fragment:pw,alphatest_pars_fragment:hw,aomap_fragment:fw,aomap_pars_fragment:lw,batching_pars_vertex:cw,batching_vertex:dw,begin_vertex:uw,beginnormal_vertex:ww,bsdfs:_w,iridescence_fragment:gw,bumpmap_pars_fragment:Uw,clipping_planes_fragment:xw,clipping_planes_pars_fragment:Pw,clipping_planes_pars_vertex:mw,clipping_planes_vertex:Ow,color_fragment:Ww,color_pars_fragment:Hw,color_pars_vertex:Gw,color_vertex:Sw,common:Dw,defaultnormal_vertex:Xw,displacementmap_pars_vertex:bw,displacementmap_vertex:yw,emissivemap_fragment:Tw,emissivemap_pars_fragment:Aw,colorspace_fragment:Ew,colorspace_pars_fragment:vw,envmap_fragment:Cw,envmap_common_pars_fragment:Fw,envmap_pars_fragment:Mw,envmap_pars_vertex:Bw,envmap_physical_pars_fragment:Yw,envmap_vertex:$w,fog_vertex:Rw,fog_pars_vertex:Iw,fog_fragment:Vw,fog_pars_fragment:Lw,gradientmap_pars_fragment:Nw,lightmap_pars_fragment:zw,lights_lambert_fragment:kw,lights_lambert_pars_fragment:Qw,lights_pars_begin:qw,lights_toon_fragment:jw,lights_toon_pars_fragment:Zw,lights_phong_fragment:Kw,lights_phong_pars_fragment:Jw,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:o_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:s_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:h_,map_fragment:f_,map_pars_fragment:l_,map_particle_fragment:c_,map_particle_pars_fragment:d_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:w_,morphinstance_vertex:__,morphcolor_vertex:g_,morphnormal_vertex:U_,morphtarget_pars_vertex:x_,morphtarget_vertex:P_,normal_fragment_begin:m_,normal_fragment_maps:O_,normal_pars_fragment:W_,normal_pars_vertex:H_,normal_vertex:G_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:D_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:b_,iridescence_pars_fragment:y_,opaque_fragment:T_,packing:A_,premultiplied_alpha_fragment:E_,project_vertex:v_,dithering_fragment:C_,dithering_pars_fragment:F_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:R_,shadowmap_vertex:I_,shadowmask_pars_fragment:V_,skinbase_vertex:L_,skinning_pars_vertex:N_,skinning_vertex:z_,skinnormal_vertex:k_,specularmap_fragment:Q_,specularmap_pars_fragment:q_,tonemapping_fragment:Y_,tonemapping_pars_fragment:j_,transmission_fragment:Z_,transmission_pars_fragment:K_,uv_pars_fragment:J_,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:ig,background_frag:og,backgroundCube_vert:rg,backgroundCube_frag:sg,cube_vert:ag,cube_frag:pg,depth_vert:hg,depth_frag:fg,distance_vert:lg,distance_frag:cg,equirect_vert:dg,equirect_frag:ug,linedashed_vert:wg,linedashed_frag:_g,meshbasic_vert:gg,meshbasic_frag:Ug,meshlambert_vert:xg,meshlambert_frag:Pg,meshmatcap_vert:mg,meshmatcap_frag:Og,meshnormal_vert:Wg,meshnormal_frag:Hg,meshphong_vert:Gg,meshphong_frag:Sg,meshphysical_vert:Dg,meshphysical_frag:Xg,meshtoon_vert:bg,meshtoon_frag:yg,points_vert:Tg,points_frag:Ag,shadow_vert:Eg,shadow_frag:vg,sprite_vert:Cg,sprite_frag:Fg},xs=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Br(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Sn(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:to});r.uniforms.tEquirect.value=t;let s=new nt(i,r),p=t.minFilter;return t.minFilter===Nn&&(t.minFilter=vt),new jo(1,10,this).update(e,s),t.minFilter=p,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}},D0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jo(1,10,null),this._boxMesh=new nt(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function X0(o,e,t){return new xs(o,{minFilter:Nn,generateMipmaps:e,type:Xn,colorSpace:Jt,depthBuffer:t})}function ir(o,e,t){return new Bn({name:o,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Lt,blending:to,depthTest:!1,depthWrite:!1})}function Jl(o){return ir(o+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ec(o){return ir(o+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mg=256,tc=256,Bg=512,ph=class{constructor(e){this._cubeMapGenerator=new D0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,s=Math.min(Math.max(_s(6/r),16),Mg),p=Math.min(2*s,tc),h=2/p,a=2/s,f=Math.max(Math.sqrt(Math.max(r*r-a*a/3-h*h/6,0)),.25*a);n!==null&&n.width!==s&&(n.dispose(),n=null),n===null&&(n=X0(s,!1,!1),n.texture.minFilter=vt);let l=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=$g());let c=this._blurMaterial.uniforms;return c.envMap.value=l.texture,c.falloff.value=-.5/(f*f),c.level.value=Math.log2(l.width/p),c.sourceSize.value=p,c.radius.value=s>16?Math.ceil(4*f/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ui||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_s(i),tc),Bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=X0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function $g(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},qn={basic:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:jt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:jt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:jt([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:jt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:jt([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:jt([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:jt([Te.common,Te.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:jt([Te.lights,Te.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};qn.physical={uniforms:jt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var G0={r:0,b:0,g:0},Rg=new et,mc=new Je;mc.set(-1,0,0,0,1,0,0,0,1);function Ig(o,e,t,n,i,r){let s=new Qe(0),p=i===!0?0:1,h,a,f=null,l=0,c=null,d=new WeakMap,u=null;function U(G){let O=G.isScene===!0?G.background:null;if(O&&O.isTexture){let g=O.mapping;(g===ui||g===Di||g===rs||g===ss)&&G.backgroundBlurriness>0&&O.isPMREMTexture===!1?O=_(G):O=e.get(O)}return O}function _(G){let O=G.background,g=d.get(G);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(G,g));let H=G.backgroundBlurriness;if(g.texture!==O||g.version!==O.pmremVersion||g.blurriness!==H){let E=O.image;if(!(E&&(O.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;u===null&&(u=new ph(o)),g.renderTarget=u.fromTexture(O,H,g.renderTarget),g.texture!==O&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),O.addEventListener("dispose",g.onTextureDispose),g.texture=O),g.version=O.pmremVersion,g.blurriness=H}return g.renderTarget.texture}function w(G){let O=!1,g=U(G);g===null?S(s,p):g&&g.isColor&&(S(g,1),O=!0);let H=o.xr.getEnvironmentBlendMode();H==="additive"?t.buffers.color.setClear(0,0,0,1,r):H==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(o.autoClear||O)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(G,O){let g=U(O);g&&g.isCubeTexture?(a===void 0&&(a=new nt(new Sn(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:oo(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(H,E,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=g,a.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(O.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(mc),a.material.toneMapped=st.getTransfer(g.colorSpace)!==wt,(f!==g||l!==g.version||c!==o.toneMapping)&&(a.material.needsUpdate=!0,f=g,l=g.version,c=o.toneMapping),a.layers.enableAll(),G.unshift(a,a.geometry,a.material,0,0,null)):g&&g.isTexture&&(h===void 0&&(h=new nt(new Yt(2,2),new Bn({name:"BackgroundMaterial",uniforms:oo(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=g,h.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,h.material.toneMapped=st.getTransfer(g.colorSpace)!==wt,g.matrixAutoUpdate===!0&&g.updateMatrix(),h.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||l!==g.version||c!==o.toneMapping)&&(h.material.needsUpdate=!0,f=g,l=g.version,c=o.toneMapping),h.layers.enableAll(),G.unshift(h,h.geometry,h.material,0,0,null))}function S(G,O){G.getRGB(G0,nh(o)),t.buffers.color.setClear(G0.r,G0.g,G0.b,O,r)}function m(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return s},setClearColor:function(G,O=1){s.set(G),p=O,S(s,p)},getClearAlpha:function(){return p},setClearAlpha:function(G){p=G,S(s,p)},render:w,addToRenderList:x,dispose:m}}function Vg(o,e){let t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=c(null),r=i,s=!1;function p(b,F,T,B,R){let L=!1,I=l(b,B,T,F);r!==I&&(r=I,a(r.object)),L=d(b,B,T,R),L&&u(b,B,T,R),R!==null&&e.update(R,o.ELEMENT_ARRAY_BUFFER),(L||s)&&(s=!1,m(b,F,T,B),R!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function h(){return o.createVertexArray()}function a(b){return o.bindVertexArray(b)}function f(b){return o.deleteVertexArray(b)}function l(b,F,T,B){let R=B.wireframe===!0,L=n[F.id];L===void 0&&(L={},n[F.id]=L);let I=b.isInstancedMesh===!0?b.id:0,j=L[I];j===void 0&&(j={},L[I]=j);let z=j[T.id];z===void 0&&(z={},j[T.id]=z);let Z=z[R];return Z===void 0&&(Z=c(h()),z[R]=Z),Z}function c(b){let F=[],T=[],B=[];for(let R=0;R<t;R++)F[R]=0,T[R]=0,B[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:T,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,F,T,B){let R=r.attributes,L=F.attributes,I=0,j=T.getAttributes();for(let z in j)if(j[z].location>=0){let se=R[z],ge=L[z];if(ge===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor)),se===void 0||se.attribute!==ge||ge&&se.data!==ge.data)return!0;I++}return r.attributesNum!==I||r.index!==B}function u(b,F,T,B){let R={},L=F.attributes,I=0,j=T.getAttributes();for(let z in j)if(j[z].location>=0){let se=L[z];se===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let ge={};ge.attribute=se,se&&se.data&&(ge.data=se.data),R[z]=ge,I++}r.attributes=R,r.attributesNum=I,r.index=B}function U(){let b=r.newAttributes;for(let F=0,T=b.length;F<T;F++)b[F]=0}function _(b){w(b,0)}function w(b,F){let T=r.newAttributes,B=r.enabledAttributes,R=r.attributeDivisors;T[b]=1,B[b]===0&&(o.enableVertexAttribArray(b),B[b]=1),R[b]!==F&&(o.vertexAttribDivisor(b,F),R[b]=F)}function x(){let b=r.newAttributes,F=r.enabledAttributes;for(let T=0,B=F.length;T<B;T++)F[T]!==b[T]&&(o.disableVertexAttribArray(T),F[T]=0)}function S(b,F,T,B,R,L,I){I===!0?o.vertexAttribIPointer(b,F,T,R,L):o.vertexAttribPointer(b,F,T,B,R,L)}function m(b,F,T,B){U();let R=B.attributes,L=T.getAttributes(),I=F.defaultAttributeValues;for(let j in L){let z=L[j];if(z.location>=0){let Z=R[j];if(Z===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let se=Z.normalized,ge=Z.itemSize,Ie=e.get(Z);if(Ie===void 0)continue;let k=Ie.buffer,we=Ie.type,be=Ie.bytesPerElement,Me=we===o.INT||we===o.UNSIGNED_INT||Z.gpuType===Ra;if(Z.isInterleavedBufferAttribute){let Q=Z.data,ce=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ae=Z.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Pe=0;Pe<z.locationSize;Pe++)w(z.location+Pe,Q.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Pe=0;Pe<z.locationSize;Pe++)_(z.location+Pe);o.bindBuffer(o.ARRAY_BUFFER,k);for(let Pe=0;Pe<z.locationSize;Pe++)S(z.location+Pe,ge/z.locationSize,we,se,ce*be,(Ae+ge/z.locationSize*Pe)*be,Me)}else{if(Z.isInstancedBufferAttribute){for(let Q=0;Q<z.locationSize;Q++)w(z.location+Q,Z.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Q=0;Q<z.locationSize;Q++)_(z.location+Q);o.bindBuffer(o.ARRAY_BUFFER,k);for(let Q=0;Q<z.locationSize;Q++)S(z.location+Q,ge/z.locationSize,we,se,ge*be,ge/z.locationSize*Q*be,Me)}}else if(I!==void 0){let se=I[j];if(se!==void 0)switch(se.length){case 2:o.vertexAttrib2fv(z.location,se);break;case 3:o.vertexAttrib3fv(z.location,se);break;case 4:o.vertexAttrib4fv(z.location,se);break;default:o.vertexAttrib1fv(z.location,se)}}}}x()}function G(){E();for(let b in n){let F=n[b];for(let T in F){let B=F[T];for(let R in B){let L=B[R];for(let I in L)f(L[I].object),delete L[I];delete B[R]}}delete n[b]}}function O(b){if(n[b.id]===void 0)return;let F=n[b.id];for(let T in F){let B=F[T];for(let R in B){let L=B[R];for(let I in L)f(L[I].object),delete L[I];delete B[R]}}delete n[b.id]}function g(b){for(let F in n){let T=n[F];for(let B in T){let R=T[B];if(R[b.id]===void 0)continue;let L=R[b.id];for(let I in L)f(L[I].object),delete L[I];delete R[b.id]}}}function H(b){for(let F in n){let T=n[F],B=b.isInstancedMesh===!0?b.id:0,R=T[B];if(R!==void 0){for(let L in R){let I=R[L];for(let j in I)f(I[j].object),delete I[j];delete R[L]}delete T[B],Object.keys(T).length===0&&delete n[F]}}}function E(){X(),s=!0,r!==i&&(r=i,a(r.object))}function X(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:p,reset:E,resetDefaultState:X,dispose:G,releaseStatesOfGeometry:O,releaseStatesOfObject:H,releaseStatesOfProgram:g,initAttributes:U,enableAttribute:_,disableUnusedAttributes:x}}function Lg(o,e,t){let n;function i(h){n=h}function r(h,a){o.drawArrays(n,h,a),t.update(a,n,1)}function s(h,a,f){f!==0&&(o.drawArraysInstanced(n,h,a,f),t.update(a,n,f))}function p(h,a,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,a,0,f);let c=0;for(let d=0;d<f;d++)c+=a[d];t.update(c,n,1)}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=p}function Ng(o,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=o.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(g){return!(g!==_n&&n.convert(g)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(g){let H=g===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==sn&&g!==en&&!H&&n.convert(g)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function h(g){if(g==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",f=h(a);f!==a&&(ze("WebGLRenderer:",a,"not supported, using",f,"instead."),a=f);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;t.reversedDepthBuffer===!0&&l===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),u=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),_=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),w=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),S=o.getParameter(o.MAX_VARYING_VECTORS),m=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:s,textureTypeReadable:p,precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:d,maxVertexTextures:u,maxTextureSize:U,maxCubemapSize:_,maxAttributes:w,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:m,maxSamples:G,samples:O}}function zg(o){let e=this,t=null,n=0,i=!1,r=!1,s=new Hn,p=new Je,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(l,c){let d=l.length!==0||c||n!==0||i;return i=c,n=l.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,c){t=f(l,c,0)},this.setState=function(l,c,d){let u=l.clippingPlanes,U=l.clipIntersection,_=l.clipShadows,w=o.get(l);if(!i||u===null||u.length===0||r&&!_)r?f(null):a();else{let x=r?0:n,S=x*4,m=w.clippingState||null;h.value=m,m=f(u,c,S,d);for(let G=0;G!==S;++G)m[G]=t[G];w.clippingState=m,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=x}};function a(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(l,c,d,u){let U=l!==null?l.length:0,_=null;if(U!==0){if(_=h.value,u!==!0||_===null){let w=d+U*4,x=c.matrixWorldInverse;p.getNormalMatrix(x),(_===null||_.length<w)&&(_=new Float32Array(w));for(let S=0,m=d;S!==U;++S,m+=4)s.copy(l[S]).applyMatrix4(x,p),s.normal.toArray(_,m),_[m+3]=s.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,_}}var nc=256,kg=3,Qg=20,Oc=256,Wc=16,qg=3,Yg=new C,jg=new Qe,bi=class o{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new D0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:s=256,position:p=Yg}=r,h=this._renderer;this._setSize(s);let a=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let l=h.autoClear,c=h.autoClearColor,d=h.autoClearDepth,u=h.autoClearStencil,U=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,U===null&&(e.background=h.getClearColor(jg));let _=new jo(n,i,f);return _.position.copy(p),_.update(h,e),h.autoClear=l,h.autoClearColor=c,h.autoClearDepth=d,h.autoClearStencil=u,e.background=U,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(a,t)),this._applyPMREM(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nc,_s(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===Di?this._setSize(e.image.length===0?nc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=X0(e,!1,!1),n=Math.log2(e)-kg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=X0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zg(),this._integrationMaterial=Kg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wc);for(let s=0;s<=n;s++){let p=o.lodToRoughness(s,n);if(s>n-qg)r.roughness.value=p,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let h=p>0?Math.log2(t)+.5*Math.log2(6/(Oc*Math.pow(p,4)))+.5:0;i.roughness.value=p,i.lodBias.value=h,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Zg(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oc}u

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
	`)}function Kg(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wc}},`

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
	`)}function Jg(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qg}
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
	`)}function eU(o){let e=new WeakMap,t=new WeakMap,n=null;function i(c,d=!1){return c==null?null:d?s(c):r(c)}function r(c){if(c&&c.isTexture){let d=c.mapping;if(d===rs||d===ss)if(e.has(c)){let u=e.get(c).texture;return p(u,c.mapping)}else{let u=c.image;if(u&&u.height>0){let U=new xs(u.height);return U.fromEquirectangularTexture(o,c),e.set(c,U),c.addEventListener("dispose",a),p(U.texture,c.mapping)}else return null}}return c}function s(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let d=c.mapping,u=d===rs||d===ss,U=d===ui||d===Di;if(u||U){let _=t.get(c),w=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==w)return n===null&&(n=new bi(o)),_=u?n.fromEquirectangular(c,_):n.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),_.texture;if(_!==void 0)return _.texture;{let x=c.image;return u&&x&&x.height>0||U&&x&&h(x)?(n===null&&(n=new bi(o)),_=u?n.fromEquirectangular(c):n.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,t.set(c,_),c.addEventListener("dispose",f),_.texture):null}}}return c}function p(c,d){return d===rs?c.mapping=ui:d===ss&&(c.mapping=Di),c}function h(c){let d=0,u=6;for(let U=0;U<u;U++)c[U]!==void 0&&d++;return d===u}function a(c){let d=c.target;d.removeEventListener("dispose",a);let u=e.get(d);u!==void 0&&(e.delete(d),u.dispose())}function f(c){let d=c.target;d.removeEventListener("dispose",f);let u=t.get(d);u!==void 0&&(t.delete(d),u.dispose())}function l(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:l}}function tU(o){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=o.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&wn("WebGLRenderer: "+n+" extension not supported."),i}}}function nU(o,e,t,n){let i={},r=new WeakMap,s=new FinalizationRegistry(u=>delete i[u]);function p(u){h(u.target)}function h(u){u.index!==null&&e.remove(u.index);for(let _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",p),delete i[u.id],s.unregister(u);let U=r.get(u);U&&(e.remove(U),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(u,U){return i[U.id]!==void 0||(U.addEventListener("dispose",p),i[U.id]=new WeakRef(U),s.register(U,U.id,U),t.memory.geometries++),U}function f(u){let U=u.attributes;for(let _ in U)e.update(U[_],o.ARRAY_BUFFER)}function l(u){let U=u.index,_=u.attributes.position,w=0;if(_===void 0)return;let x=U!==null?U.count:_.count-1,S=_.count>=65535?Co:vo,m=new S(Math.ceil(x/3)*6,1),G=m.array;if(U!==null){let g=U.array;w=U.version;for(let H=0,E=0;H<x;H+=3){let X=g[H+0],b=g[H+1],F=g[H+2];G[E++]=X,G[E++]=b,G[E++]=b,G[E++]=F,G[E++]=F,G[E++]=X}}else{w=_.version;for(let g=0,H=0;g<x;g+=3){let E=g+0,X=g+1,b=g+2;G[H++]=E,G[H++]=X,G[H++]=X,G[H++]=b,G[H++]=b,G[H++]=E}}m.version=w;let O=r.get(u);O&&e.remove(O),r.set(u,m)}function c(u){let U=r.get(u);if(U){let _=u.index;_!==null&&U.version<_.version&&l(u)}else l(u);return r.get(u)}function d(){for(let u in i){let U=i[u].deref();U!==void 0&&h(U)}}return{get:a,update:f,getWireframeAttribute:c,dispose:d}}function iU(o,e,t){let n;function i(l){n=l}let r,s;function p(l){r=l.type,s=l.bytesPerElement}function h(l,c){o.drawElements(n,c,r,l*s),t.update(c,n,1)}function a(l,c,d){d!==0&&(o.drawElementsInstanced(n,c,r,l*s,d),t.update(c,n,d))}function f(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,l,0,d);let U=0;for(let _=0;_<d;_++)U+=c[_];t.update(U,n,1)}this.setMode=i,this.setIndex=p,this.render=h,this.renderInstances=a,this.renderMultiDraw=f}function oU(o){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,p){switch(t.calls++,s){case o.TRIANGLES:t.triangles+=p*(r/3);break;case o.LINES:t.lines+=p*(r/2);break;case o.LINE_STRIP:t.lines+=p*(r-1);break;case o.LINE_LOOP:t.lines+=p*r;break;case o.POINTS:t.points+=p*r;break;default:je("WebGLInfo: Unknown draw mode:",s);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function rU(o,e,t){let n=new WeakMap,i=new ct;function r(s,p,h){let a=s.morphTargetInfluences,f=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,l=f!==void 0?f.length:0,c=n.get(p);if(c===void 0||c.count!==l){let E=function(){g.dispose(),n.delete(p),p.removeEventListener("dispose",E)};c!==void 0&&c.texture.dispose();let d=p.morphAttributes.position!==void 0,u=p.morphAttributes.normal!==void 0,U=p.morphAttributes.color!==void 0,_=p.morphAttributes.position||[],w=p.morphAttributes.normal||[],x=p.morphAttributes.color||[],S=0;d===!0&&(S=1),u===!0&&(S=2),U===!0&&(S=3);let m=p.attributes.position.count*S,G=1;m>e.maxTextureSize&&(G=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let O=new Float32Array(m*G*4*l),g=new yr(O,m,G,l);g.type=en,g.needsUpdate=!0;let H=S*4;for(let X=0;X<l;X++){let b=_[X],F=w[X],T=x[X],B=m*G*4*X;for(let R=0;R<b.count;R++){let L=R*H;d===!0&&(i.fromBufferAttribute(b,R),O[B+L+0]=i.x,O[B+L+1]=i.y,O[B+L+2]=i.z,O[B+L+3]=0),u===!0&&(i.fromBufferAttribute(F,R),O[B+L+4]=i.x,O[B+L+5]=i.y,O[B+L+6]=i.z,O[B+L+7]=0),U===!0&&(i.fromBufferAttribute(T,R),O[B+L+8]=i.x,O[B+L+9]=i.y,O[B+L+10]=i.z,O[B+L+11]=T.itemSize===4?i.w:1)}}c={count:l,texture:g,size:new Ue(m,G)},n.set(p,c),p.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)h.getUniforms().setValue(o,"morphTexture",s.morphTexture,t);else{let d=0;for(let U=0;U<a.length;U++)d+=a[U];let u=p.morphTargetsRelative?1:1-d;h.getUniforms().setValue(o,"morphTargetBaseInfluence",u),h.getUniforms().setValue(o,"morphTargetInfluences",a)}h.getUniforms().setValue(o,"morphTargetsTexture",c.texture,t),h.getUniforms().setValue(o,"morphTargetsTextureSize",c.size)}return{update:r}}function sU(o,e,t,n,i){let r=new WeakMap;function s(a){let f=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==f&&(e.update(c),r.set(c,f)),a.isInstancedMesh&&(a.hasEventListener("dispose",h)===!1&&a.addEventListener("dispose",h),r.get(a)!==f&&(t.update(a.instanceMatrix,o.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,o.ARRAY_BUFFER),r.set(a,f))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return c}function p(){r=new WeakMap}function h(a){let f=a.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:p}}var aU={[Ep]:"LINEAR_TONE_MAPPING",[vp]:"REINHARD_TONE_MAPPING",[Cp]:"CINEON_TONE_MAPPING",[Fp]:"ACES_FILMIC_TONE_MAPPING",[Bp]:"AGX_TONE_MAPPING",[os]:"NEUTRAL_TONE_MAPPING",[Mp]:"CUSTOM_TONE_MAPPING"};function pU(o,e,t,n,i,r){let s=new hn(e,t,{type:o,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),p=null,h=null,a=null,f=new Ft;f.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new mt([0,2,0,0,2,0],2));let l=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new nt(f,l),d=new Ki(-1,1,1,-1,0,1),u=null,U=null,_=!1,w,x=null,S=[],m=!1,G=performance.now();this.setSize=function(O,g){s.setSize(O,g),p!==null&&p.setSize(O,g),h!==null&&h.setSize(O,g);for(let H=0;H<S.length;H++){let E=S[H];E.setSize&&E.setSize(O,g)}},this.setEffects=function(O){S=O,m=S.length>0&&S[0].isRenderPass===!0;let g=s.width,H=s.height;S.length>0&&p===null&&(p=new hn(g,H,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),h=new hn(g,H,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&S.some(X=>X.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&a===null&&(a=new pi(g,H),r===!0&&(a.format=zn,a.type=io)),s.dispose(),s.depthTexture=E?a:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let X=0;X<S.length;X++){let b=S[X];b.setSize&&b.setSize(g,H),E&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(a)}},this.begin=function(O,g){if(_||O.toneMapping===Ln&&S.length===0)return!1;if(x=g,g!==null){let H=g.width,E=g.height;(s.width!==H||s.height!==E)&&this.setSize(H,E)}return m===!1&&O.setRenderTarget(s),w=O.toneMapping,O.toneMapping=Ln,!0},this.hasRenderPass=function(){return m},this.end=function(O){O.toneMapping=w,_=!0;let g=performance.now(),H=(g-G)/1e3;G=g;let E=s,X=p;for(let b=0;b<S.length;b++){let F=S[b];F.enabled!==!1&&(F.render(O,X,E,H),F.needsSwap!==!1&&(E=X,X=X===p?h:p))}if(u!==O.outputColorSpace||U!==O.toneMapping){u=O.outputColorSpace,U=O.toneMapping,l.defines={},st.getTransfer(u)===wt&&(l.defines.SRGB_TRANSFER="");let b=aU[U];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,O.setRenderTarget(x),O.render(c,d),x=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),p!==null&&p.dispose(),h!==null&&h.dispose(),a!==null&&a.dispose(),f.dispose(),l.dispose()}}var Hc=new Ct,Gc=new pi(1,1),Sc=new $r(1),Dc=new yr,Xc=new Ua,bc=new Br,ic=[],oc=[],rc=new Float32Array(16),sc=new Float32Array(9),ac=new Float32Array(4);function or(o,e,t){let n=o[0];if(n<=0||n>0)return o;let i=e*t,r=ic[i];if(r===void 0&&(r=new Float32Array(i),ic[i]=r),e!==0){n.toArray(r,0);for(let s=1,p=0;s!==e;++s)p+=t,o[s].toArray(r,p)}return r}function Mt(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function Bt(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function y0(o,e){let t=oc[e];t===void 0&&(t=new Int32Array(e),oc[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function hU(o,e){let t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function fU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;o.uniform2fv(this.addr,e),Bt(t,e)}}function lU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;o.uniform3fv(this.addr,e),Bt(t,e)}}function cU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;o.uniform4fv(this.addr,e),Bt(t,e)}}function dU(o,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Mt(t,n))return;ac.set(n),o.uniformMatrix2fv(this.addr,!1,ac),Bt(t,n)}}function uU(o,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Mt(t,n))return;sc.set(n),o.uniformMatrix3fv(this.addr,!1,sc),Bt(t,n)}}function wU(o,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Mt(t,n))return;rc.set(n),o.uniformMatrix4fv(this.addr,!1,rc),Bt(t,n)}}function _U(o,e){let t=this.cache;e=Number(e),t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function gU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;o.uniform2iv(this.addr,e),Bt(t,e)}}function UU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;o.uniform3iv(this.addr,e),Bt(t,e)}}function xU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;o.uniform4iv(this.addr,e),Bt(t,e)}}function PU(o,e){let t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function mU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;o.uniform2uiv(this.addr,e),Bt(t,e)}}function OU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;o.uniform3uiv(this.addr,e),Bt(t,e)}}function WU(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;o.uniform4uiv(this.addr,e),Bt(t,e)}}function T0(o){return o.version===0&&(o.compareFunction=Yp,o.needsUpdate=!0),o}function HU(o,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let r;this.type===o.SAMPLER_2D_SHADOW?r=T0(Gc):r=Hc,t.setTexture2D(e||r,i)}function GU(o,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xc,i)}function SU(o,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let r;this.type===o.SAMPLER_CUBE_SHADOW?r=T0(Sc):r=bc,t.setTextureCube(e||r,i)}function DU(o,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Dc,i)}function XU(o){switch(o){case 5126:return hU;case 35664:return fU;case 35665:return lU;case 35666:return cU;case 35674:return dU;case 35675:return uU;case 35676:return wU;case 5124:case 35670:return _U;case 35667:case 35671:return gU;case 35668:case 35672:return UU;case 35669:case 35673:return xU;case 5125:return PU;case 36294:return mU;case 36295:return OU;case 36296:return WU;case 35678:case 36198:case 36298:case 36306:case 35682:return HU;case 35679:case 36299:case 36307:return GU;case 35680:case 36300:case 36308:case 36293:return SU;case 36289:case 36303:case 36311:case 36292:return DU}}function bU(o,e){o.uniform1fv(this.addr,e)}function yU(o,e){let t=or(e,this.size,2);o.uniform2fv(this.addr,t)}function TU(o,e){let t=or(e,this.size,3);o.uniform3fv(this.addr,t)}function AU(o,e){let t=or(e,this.size,4);o.uniform4fv(this.addr,t)}function EU(o,e){let t=or(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function vU(o,e){let t=or(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function CU(o,e){let t=or(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function FU(o,e){o.uniform1iv(this.addr,e)}function MU(o,e){o.uniform2iv(this.addr,e)}function BU(o,e){o.uniform3iv(this.addr,e)}function $U(o,e){o.uniform4iv(this.addr,e)}function RU(o,e){o.uniform1uiv(this.addr,e)}function IU(o,e){o.uniform2uiv(this.addr,e)}function VU(o,e){o.uniform3uiv(this.addr,e)}function LU(o,e){o.uniform4uiv(this.addr,e)}function NU(o,e,t){let n=this.cache,i=e.length,r=y0(t,i);Mt(n,r)||(o.uniform1iv(this.addr,r),Bt(n,r));let s;this.type===o.SAMPLER_2D_SHADOW?s=T0(Gc):s=Hc;for(let p=0;p!==i;++p)t.setTexture2D(e[p]||s,r[p])}function zU(o,e,t){let n=this.cache,i=e.length,r=y0(t,i);Mt(n,r)||(o.uniform1iv(this.addr,r),Bt(n,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||Xc,r[s])}function kU(o,e,t){let n=this.cache,i=e.length,r=y0(t,i);Mt(n,r)||(o.uniform1iv(this.addr,r),Bt(n,r));let s;this.type===o.SAMPLER_CUBE_SHADOW?s=T0(Sc):s=bc;for(let p=0;p!==i;++p)t.setTextureCube(e[p]||s,r[p])}function QU(o,e,t){let n=this.cache,i=e.length,r=y0(t,i);Mt(n,r)||(o.uniform1iv(this.addr,r),Bt(n,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||Dc,r[s])}function qU(o){switch(o){case 5126:return bU;case 35664:return yU;case 35665:return TU;case 35666:return AU;case 35674:return EU;case 35675:return vU;case 35676:return CU;case 5124:case 35670:return FU;case 35667:case 35671:return MU;case 35668:case 35672:return BU;case 35669:case 35673:return $U;case 5125:return RU;case 36294:return IU;case 36295:return VU;case 36296:return LU;case 35678:case 36198:case 36298:case 36306:case 35682:return NU;case 35679:case 36299:case 36307:return zU;case 35680:case 36300:case 36308:case 36293:return kU;case 36289:case 36303:case 36311:case 36292:return QU}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=XU(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qU(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let p=i[r];p.setValue(e,t[p.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function pc(o,e){o.seq.push(e),o.map[e.id]=e}function YU(o,e,t){let n=o.name,i=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),s=sh.lastIndex,p=r[1],h=r[2]==="]",a=r[3];if(h&&(p=p|0),a===void 0||a==="["&&s+2===i){pc(t,a===void 0?new hh(p,o,e):new fh(p,o,e));break}else{let l=t.map[p];l===void 0&&(l=new lh(p),pc(t,l)),t=l}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let p=e.getActiveUniform(t,s),h=e.getUniformLocation(t,p.name);YU(p,h,this)}let i=[],r=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(s):r.push(s);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){let p=t[r],h=n[p.id];h.needsUpdate!==!1&&p.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&n.push(s)}return n}};function hc(o,e,t){let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}var jU=37297,ZU=0;function KU(o,e){let t=o.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=i;s<r;s++){let p=s+1;n.push(`${p===e?">":" "} ${p}: ${t[s]}`)}return n.join(`
`)}var fc=new Je;function JU(o){st._getMatrix(fc,st.workingColorSpace,o);let e=`mat3( ${fc.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(o)){case Xr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function lc(o,e,t){let n=o.getShaderParameter(e,o.COMPILE_STATUS),r=(o.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let p=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+KU(o.getShaderSource(e),p)}else return r}function ex(o,e){let t=JU(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tx={[Ep]:"Linear",[vp]:"Reinhard",[Cp]:"Cineon",[Fp]:"ACESFilmic",[Bp]:"AgX",[os]:"Neutral",[Mp]:"Custom"};function nx(o,e){let t=tx[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var S0=new C;function ix(){st.getLuminanceCoefficients(S0);let o=S0.x.toFixed(4),e=S0.y.toFixed(4),t=S0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function rx(o){let e=[];for(let t in o){let n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sx(o,e){let t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=o.getActiveAttrib(e,i),s=r.name,p=1;r.type===o.FLOAT_MAT2&&(p=2),r.type===o.FLOAT_MAT3&&(p=3),r.type===o.FLOAT_MAT4&&(p=4),t[s]={type:r.type,location:o.getAttribLocation(e,s),locationSize:p}}return t}function Us(o){return o!==""}function cc(o,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dc(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(o){return o.replace(ax,px)}function px(o,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ch(t)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(o){return o.replace(hx,fx)}function fx(o,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wc(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var lx={[eo]:"SHADOWMAP_TYPE_PCF",[Zo]:"SHADOWMAP_TYPE_VSM"};function cx(o){return lx[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dx={[Di]:"ENVMAP_MODE_REFRACTION"};function ux(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":dx[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[Ba]:"ENVMAP_BLENDING_MULTIPLY",[Sl]:"ENVMAP_BLENDING_MIX",[Dl]:"ENVMAP_BLENDING_ADD"};function _x(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":wx[o.combine]||"ENVMAP_BLENDING_NONE"}function gx(o,e,t,n){let i=o.getContext(),r=t.defines,s=t.vertexShader,p=t.fragmentShader,h=cx(t),a=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=ux(t),l=_x(t),c=ox(t),d=rx(r),u=i.createProgram(),U,_,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(U=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Us).join(`
`),U.length>0&&(U+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Us).join(`
`),_.length>0&&(_+=`
`)):(U=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),_=[wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+f:"",t.envMap?"#define "+l:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ln?nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),s=ch(s),s=cc(s,t),s=dc(s,t),p=ch(p),p=cc(p,t),p=dc(p,t),s=uc(s),p=uc(p),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,U=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,_=["#define varying in",t.glslVersion===Zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=w+U+s,S=w+_+p,m=hc(i,i.VERTEX_SHADER,x),G=hc(i,i.FRAGMENT_SHADER,S);i.attachShader(u,m),i.attachShader(u,G),t.index0AttributeName!==void 0?i.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u);function O(X){if(o.debug.checkShaderErrors){let b=i.getProgramInfoLog(u)||"",F=i.getShaderInfoLog(m)||"",T=i.getShaderInfoLog(G)||"",B=b.trim(),R=F.trim(),L=T.trim(),I=!0,j=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(I=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,u,m,G);else{let z=lc(i,m,"vertex"),Z=lc(i,G,"fragment");je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+B+`
`+z+`
`+Z)}else B!==""?ze("WebGLProgram: Program Info Log:",B):(R===""||L==="")&&(j=!1);j&&(X.diagnostics={runnable:I,programLog:B,vertexShader:{log:R,prefix:U},fragmentShader:{log:L,prefix:_}})}i.deleteShader(m),i.deleteShader(G),g=new nr(i,u),H=sx(i,u)}let g;this.getUniforms=function(){return g===void 0&&O(this),g};let H;this.getAttributes=function(){return H===void 0&&O(this),H};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(u,jU)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ZU++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=m,this.fragmentShader=G,this}var Ux=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=Ux++,this.code=e,this.usedTimes=0}};function xx(o){return o===Xi||o===cs||o===ds}function Px(o,e,t,n,i,r){let s=new Tr,p=new dh,h=new Set,a=[],f=new Map,l=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return h.add(g),g===0?"uv":`uv${g}`}function u(g,H,E,X,b,F){let T=X.fog,B=b.geometry,R=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?X.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=e.get(g.envMap||R,L),j=c[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&ze("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,se=Z!==void 0?Z.length:0,ge=0;B.morphAttributes.position!==void 0&&(ge=1),B.morphAttributes.normal!==void 0&&(ge=2),B.morphAttributes.color!==void 0&&(ge=3);let Ie,k,we,be;if(j){let Xe=qn[j];Ie=Xe.vertexShader,k=Xe.fragmentShader}else{Ie=g.vertexShader,k=g.fragmentShader;let Xe=p.getVertexShaderStage(g),it=p.getFragmentShaderStage(g);p.update(g,Xe,it),we=Xe.id,be=it.id}let Me=o.getRenderTarget(),Q=o.state.buffers.depth.getReversed(),ce=b.isInstancedMesh===!0,Ae=b.isBatchedMesh===!0,Pe=!!g.map,ye=!!g.matcap,Ye=!!I,Y=Ye&&I.isPMREMTexture===!0,de=!!g.aoMap,oe=!!g.lightMap,Ge=!!g.bumpMap&&g.wireframe===!1,v=!!g.normalMap,te=!!g.displacementMap,pe=!!g.emissiveMap,ae=!!g.metalnessMap,he=!!g.roughnessMap,Ee=g.anisotropy>0,y=g.clearcoat>0,Fe=g.diffuseRoughness>0,Se=g.dispersion>0,ke=g.retroreflectivity>0,re=g.iridescence>0,ht=g.sheen>0,Ce=g.transmission>0,Le=Ee&&!!g.anisotropyMap,D=y&&!!g.clearcoatMap,P=y&&!!g.clearcoatNormalMap,$=y&&!!g.clearcoatRoughnessMap,ie=Fe&&!!g.diffuseRoughnessMap,ne=re&&!!g.iridescenceMap,ue=re&&!!g.iridescenceThicknessMap,xe=ht&&!!g.sheenColorMap,K=ht&&!!g.sheenRoughnessMap,ee=!!g.specularMap,me=!!g.specularColorMap,Be=!!g.specularIntensityMap,A=Ce&&!!g.transmissionMap,J=Ce&&!!g.thicknessMap,fe=!!g.gradientMap,_e=!!g.alphaMap,He=g.alphaTest>0,De=!!g.alphaHash,Ze=!!g.extensions,le=Ln;g.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(le=o.toneMapping);let tt=Y?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ne={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:Ie,fragmentShader:k,defines:g.defines,customVertexShaderID:we,customFragmentShaderID:be,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Ae,batchingColor:Ae&&b._colorsTexture!==null,instancing:ce,instancingColor:ce&&b.instanceColor!==null,instancingMorph:ce&&b.morphTexture!==null,outputColorSpace:Me===null?o.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:ye,envMap:Ye,envMapMode:Ye&&I.mapping,envMapPMREM:Y,envMapMaxLod:Y?tt.length-1:null,envMapSize:Y?tt[0].width:null,aoMap:de,lightMap:oe,bumpMap:Ge,normalMap:v,displacementMap:te,emissiveMap:pe,normalMapObjectSpace:v&&g.normalMapType===vl,normalMapTangentSpace:v&&g.normalMapType===ws,packedNormalMap:v&&g.normalMapType===ws&&xx(g.normalMap.format),metalnessMap:ae,roughnessMap:he,anisotropy:Ee,anisotropyMap:Le,clearcoat:y,clearcoatMap:D,clearcoatNormalMap:P,clearcoatRoughnessMap:$,diffuseRoughness:Fe,diffuseRoughnessMap:ie,dispersion:Se,retroreflection:ke,iridescence:re,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:ht,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:ee,specularColorMap:me,specularIntensityMap:Be,transmission:Ce,transmissionMap:A,thicknessMap:J,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Ko&&g.alphaToCoverage===!1,alphaMap:_e,alphaTest:He,alphaHash:De,combine:g.combine,mapUv:Pe&&d(g.map.channel),aoMapUv:de&&d(g.aoMap.channel),lightMapUv:oe&&d(g.lightMap.channel),bumpMapUv:Ge&&d(g.bumpMap.channel),normalMapUv:v&&d(g.normalMap.channel),displacementMapUv:te&&d(g.displacementMap.channel),emissiveMapUv:pe&&d(g.emissiveMap.channel),metalnessMapUv:ae&&d(g.metalnessMap.channel),roughnessMapUv:he&&d(g.roughnessMap.channel),anisotropyMapUv:Le&&d(g.anisotropyMap.channel),clearcoatMapUv:D&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(g.sheenRoughnessMap.channel),specularMapUv:ee&&d(g.specularMap.channel),specularColorMapUv:me&&d(g.specularColorMap.channel),specularIntensityMapUv:Be&&d(g.specularIntensityMap.channel),transmissionMapUv:A&&d(g.transmissionMap.channel),thicknessMapUv:J&&d(g.thicknessMap.channel),alphaMapUv:_e&&d(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(v||Ee),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!B.attributes.uv&&(Pe||_e),fog:!!T,useFog:g.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&v===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:Q,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ge,numSunLights:H.sun.length,numDirLights:H.directional.length,numPointLights:H.point.length,numSpotLights:H.spot.length,numSpotLightMaps:H.spotLightMap.length,numRectAreaLights:H.rectArea.length,numHemiLights:H.hemi.length,numSunLightShadows:H.sunShadowMap.length,numDirLightShadows:H.directionalShadowMap.length,numPointLightShadows:H.pointShadowMap.length,numSpotLightShadows:H.spotShadowMap.length,numSpotLightShadowsWithMaps:H.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:o.shadowMap.enabled&&E.length>0,shadowMapType:o.shadowMap.type,toneMapping:le,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:pe&&g.emissiveMap.isVideoTexture===!0&&st.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===rn,flipSided:g.side===Lt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&g.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ne.vertexUv1s=h.has(1),Ne.vertexUv2s=h.has(2),Ne.vertexUv3s=h.has(3),h.clear(),Ne}function U(g){let H=[];if(g.shaderID?H.push(g.shaderID):(H.push(g.customVertexShaderID),H.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)H.push(E),H.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(_(H,g),w(H,g)),H.push(g.customProgramCacheKey),H.join()}function _(g,H){g.push(H.precision),g.push(H.outputColorSpace),g.push(H.envMapMode),g.push(H.envMapPMREM),g.push(H.envMapMaxLod),g.push(H.envMapSize),g.push(H.mapUv),g.push(H.alphaMapUv),g.push(H.lightMapUv),g.push(H.aoMapUv),g.push(H.bumpMapUv),g.push(H.normalMapUv),g.push(H.displacementMapUv),g.push(H.emissiveMapUv),g.push(H.metalnessMapUv),g.push(H.roughnessMapUv),g.push(H.anisotropyMapUv),g.push(H.clearcoatMapUv),g.push(H.clearcoatNormalMapUv),g.push(H.clearcoatRoughnessMapUv),g.push(H.diffuseRoughnessMapUv),g.push(H.iridescenceMapUv),g.push(H.iridescenceThicknessMapUv),g.push(H.sheenColorMapUv),g.push(H.sheenRoughnessMapUv),g.push(H.specularMapUv),g.push(H.specularColorMapUv),g.push(H.specularIntensityMapUv),g.push(H.transmissionMapUv),g.push(H.thicknessMapUv),g.push(H.combine),g.push(H.fogExp2),g.push(H.sizeAttenuation),g.push(H.morphTargetsCount),g.push(H.numSunLights),g.push(H.numDirLights),g.push(H.numPointLights),g.push(H.numSpotLights),g.push(H.numSpotLightMaps),g.push(H.numHemiLights),g.push(H.numRectAreaLights),g.push(H.numSunLightShadows),g.push(H.numDirLightShadows),g.push(H.numPointLightShadows),g.push(H.numSpotLightShadows),g.push(H.numSpotLightShadowsWithMaps),g.push(H.numLightProbeGrids),g.push(H.shadowMapType),g.push(H.toneMapping),g.push(H.numClippingPlanes),g.push(H.numClipIntersection),g.push(H.depthPacking)}function w(g,H){s.disableAll(),H.instancing&&s.enable(0),H.instancingColor&&s.enable(1),H.instancingMorph&&s.enable(2),H.matcap&&s.enable(3),H.envMap&&s.enable(4),H.normalMapObjectSpace&&s.enable(5),H.normalMapTangentSpace&&s.enable(6),H.clearcoat&&s.enable(7),H.iridescence&&s.enable(8),H.alphaTest&&s.enable(9),H.vertexColors&&s.enable(10),H.vertexAlphas&&s.enable(11),H.vertexUv1s&&s.enable(12),H.vertexUv2s&&s.enable(13),H.vertexUv3s&&s.enable(14),H.vertexTangents&&s.enable(15),H.anisotropy&&s.enable(16),H.alphaHash&&s.enable(17),H.batching&&s.enable(18),H.dispersion&&s.enable(19),H.retroreflection&&s.enable(24),H.diffuseRoughness&&s.enable(25),H.batchingColor&&s.enable(20),H.gradientMap&&s.enable(21),H.packedNormalMap&&s.enable(22),H.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),H.fog&&s.enable(0),H.useFog&&s.enable(1),H.flatShading&&s.enable(2),H.logarithmicDepthBuffer&&s.enable(3),H.reversedDepthBuffer&&s.enable(4),H.skinning&&s.enable(5),H.morphTargets&&s.enable(6),H.morphNormals&&s.enable(7),H.morphColors&&s.enable(8),H.premultipliedAlpha&&s.enable(9),H.shadowMapEnabled&&s.enable(10),H.doubleSided&&s.enable(11),H.flipSided&&s.enable(12),H.useDepthPacking&&s.enable(13),H.dithering&&s.enable(14),H.transmission&&s.enable(15),H.sheen&&s.enable(16),H.opaque&&s.enable(17),H.pointsUvs&&s.enable(18),H.decodeVideoTexture&&s.enable(19),H.decodeVideoTextureEmissive&&s.enable(20),H.alphaToCoverage&&s.enable(21),H.numLightProbeGrids>0&&s.enable(22),H.hasPositionAttribute&&s.enable(23),g.push(s.mask)}function x(g){let H=c[g.type],E;if(H){let X=qn[H];E=jl.clone(X.uniforms)}else E=g.uniforms;return E}function S(g,H){let E=f.get(H);return E!==void 0?++E.usedTimes:(E=new gx(o,H,g,i),a.push(E),f.set(H,E)),E}function m(g){if(--g.usedTimes===0){let H=a.indexOf(g);a[H]=a[a.length-1],a.pop(),f.delete(g.cacheKey),g.destroy()}}function G(g){p.remove(g)}function O(){p.dispose()}return{getParameters:u,getProgramCacheKey:U,getUniforms:x,acquireProgram:S,releaseProgram:m,releaseShaderCache:G,programs:a,dispose:O}}function mx(){let o=new WeakMap;function e(s){return o.has(s)}function t(s){let p=o.get(s);return p===void 0&&(p={},o.set(s,p)),p}function n(s){o.delete(s)}function i(s,p,h){o.get(s)[p]=h}function r(){o=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ox(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function _c(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function gc(){let o=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function s(c){let d=0;return c.isInstancedMesh&&(d+=2),c.isSkinnedMesh&&(d+=1),d}function p(c,d,u,U,_,w){let x=o[e];return x===void 0?(x={id:c.id,object:c,geometry:d,material:u,materialVariant:s(c),groupOrder:U,renderOrder:c.renderOrder,z:_,group:w},o[e]=x):(x.id=c.id,x.object=c,x.geometry=d,x.material=u,x.materialVariant=s(c),x.groupOrder=U,x.renderOrder=c.renderOrder,x.z=_,x.group=w),e++,x}function h(c,d,u,U,_,w,x){x.reversedDepth===!0&&(_=-_);let S=p(c,d,u,U,_,w);u.transmission>0?n.push(S):u.transparent===!0?i.push(S):t.push(S)}function a(c,d,u,U,_,w){let x=p(c,d,u,U,_,w);u.transmission>0?n.unshift(x):u.transparent===!0?i.unshift(x):t.unshift(x)}function f(c,d){t.length>1&&t.sort(c||Ox),n.length>1&&n.sort(d||_c),i.length>1&&i.sort(d||_c)}function l(){for(let c=e,d=o.length;c<d;c++){let u=o[c];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:h,unshift:a,finish:l,sort:f}}function Wx(){let o=new WeakMap;function e(n,i){let r=o.get(n),s;return r===void 0?(s=new gc,o.set(n,[s])):i>=r.length?(s=new gc,r.push(s)):s=r[i],s}function t(){o=new WeakMap}return{get:e,dispose:t}}function Hx(){let o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Qe};break;case"SpotLight":t={position:new C,direction:new C,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new C,halfWidth:new C,halfHeight:new C};break}return o[e.id]=t,t}}}function Gx(){let o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}var Sx=0;function Dx(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Xx(o){let e=new Hx,t=Gx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,r=new et,s=new et;function p(a){let f=0,l=0,c=0,d=0,u=0,U=0,_=0,w=0,x=0,S=0,m=0,G=0,O=0,g=0,H=0,E=0;a.sort(Dx);for(let b=0,F=a.length;b<F;b++){let T=a[b],B=T.color,R=T.intensity,L=T.distance,I=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Xi?I=T.shadow.map.texture:I=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)f+=B.r*R,l+=B.g*R,c+=B.b*R;else if(T.isSunLight){let j=e.get(T);if(j.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,Z=t.get(T);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[u]=Z,n.sunShadowMap[u]=I;let se=z.getViewportCount();for(let ge=0;ge<se;ge++)n.sunShadowMatrix[U+ge]=z.getMatrix(ge),n.sunShadowCascade[U+ge]=z._cascadeData[ge];U+=se,u++}n.sun[d]=j,d++}else if(T.isDirectionalLight){let j=e.get(T);if(j.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,Z=t.get(T);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.directionalShadow[_]=Z,n.directionalShadowMap[_]=I,n.directionalShadowMatrix[_]=T.shadow.matrix,G++}n.directional[_]=j,_++}else if(T.isSpotLight){let j=e.get(T);j.position.setFromMatrixPosition(T.matrixWorld),j.color.copy(B).multiplyScalar(R),j.distance=L,j.coneCos=Math.cos(T.angle),j.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),j.decay=T.decay,n.spot[x]=j;let z=T.shadow;if(T.map&&(n.spotLightMap[H]=T.map,H++,z.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[x]=z.matrix,T.castShadow){let Z=t.get(T);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=I,g++}x++}else if(T.isRectAreaLight){let j=e.get(T);j.color.copy(B).multiplyScalar(R),j.halfWidth.set(T.width*.5,0,0),j.halfHeight.set(0,T.height*.5,0),n.rectArea[S]=j,S++}else if(T.isPointLight){let j=e.get(T);if(j.color.copy(T.color).multiplyScalar(T.intensity),j.distance=T.distance,j.decay=T.decay,T.castShadow){let z=T.shadow,Z=t.get(T);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,n.pointShadow[w]=Z,n.pointShadowMap[w]=I,n.pointShadowMatrix[w]=T.shadow.matrix,O++}n.point[w]=j,w++}else if(T.isHemisphereLight){let j=e.get(T);j.skyColor.copy(T.color).multiplyScalar(R),j.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[m]=j,m++}}S>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=l,n.ambient[2]=c;let X=n.hash;(X.sunLength!==d||X.directionalLength!==_||X.pointLength!==w||X.spotLength!==x||X.rectAreaLength!==S||X.hemiLength!==m||X.numSunShadows!==u||X.numDirectionalShadows!==G||X.numPointShadows!==O||X.numSpotShadows!==g||X.numSpotMaps!==H)&&(n.sun.length=d,n.directional.length=_,n.spot.length=x,n.rectArea.length=S,n.point.length=w,n.hemi.length=m,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=U,n.sunShadowCascade.length=U,n.directionalShadow.length=G,n.directionalShadowMap.length=G,n.directionalShadowMatrix.length=G,n.pointShadow.length=O,n.pointShadowMap.length=O,n.pointShadowMatrix.length=O,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+H-E,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=E,X.sunLength=d,X.directionalLength=_,X.pointLength=w,X.spotLength=x,X.rectAreaLength=S,X.hemiLength=m,X.numSunShadows=u,X.numDirectionalShadows=G,X.numPointShadows=O,X.numSpotShadows=g,X.numSpotMaps=H,n.version=Sx++)}function h(a,f){let l=0,c=0,d=0,u=0,U=0,_=0,w=f.matrixWorldInverse;for(let x=0,S=a.length;x<S;x++){let m=a[x];if(m.isSunLight){let G=n.sun[l];G.direction.setFromMatrixPosition(m.matrixWorld),G.direction.transformDirection(w),l++}else if(m.isDirectionalLight){let G=n.directional[c];G.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),G.direction.sub(i),G.direction.transformDirection(w),c++}else if(m.isSpotLight){let G=n.spot[u];G.position.setFromMatrixPosition(m.matrixWorld),G.position.applyMatrix4(w),G.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),G.direction.sub(i),G.direction.transformDirection(w),u++}else if(m.isRectAreaLight){let G=n.rectArea[U];G.position.setFromMatrixPosition(m.matrixWorld),G.position.applyMatrix4(w),s.identity(),r.copy(m.matrixWorld),r.premultiply(w),s.extractRotation(r),G.halfWidth.set(m.width*.5,0,0),G.halfHeight.set(0,m.height*.5,0),G.halfWidth.applyMatrix4(s),G.halfHeight.applyMatrix4(s),U++}else if(m.isPointLight){let G=n.point[d];G.position.setFromMatrixPosition(m.matrixWorld),G.position.applyMatrix4(w),d++}else if(m.isHemisphereLight){let G=n.hemi[_];G.direction.setFromMatrixPosition(m.matrixWorld),G.direction.transformDirection(w),_++}}}return{setup:p,setupView:h,state:n}}function Uc(o){let e=new Xx(o),t=[],n=[],i=[];function r(l){f.camera=l,t.length=0,n.length=0,i.length=0}function s(l){l.isLightProbeGrid?i.push(l):t.push(l)}function p(l){n.push(l)}function h(){e.setup(t),i.sort((l,c)=>l.priority-c.priority||l.id-c.id)}function a(l){e.setupView(t,l)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:a,pushLight:s,pushShadow:p}}function bx(o){let e=new WeakMap;function t(i,r=0){let s=e.get(i),p;return s===void 0?(p=new Uc(o),e.set(i,[p])):r>=s.length?(p=new Uc(o),s.push(p)):p=s[r],p}function n(){e=new WeakMap}return{get:t,dispose:n}}var yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`,Ax=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Ex=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],xc=new et,gs=new C,ah=new C;function vx(o,e,t){let n=new Hi,i=new Ue,r=new Ue,s=new ct,p=new Da,h=new Xa,a={},f=t.maxTextureSize,l={[Vn]:Lt,[Lt]:Vn,[rn]:rn},c=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:yx,fragmentShader:Tx}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let u=new Ft;u.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let U=new nt(u,c),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eo;let w=this.type;this.render=function(O,g,H){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||O.length===0)return;this.type===al&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eo);let E=o.getRenderTarget(),X=o.getActiveCubeFace(),b=o.getActiveMipmapLevel(),F=o.state;F.setBlending(to),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let T=w!==this.type;T&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(R=>R.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,R=O.length;B<R;B++){let L=O[B],I=L.shadow;if(I===void 0){ze("WebGLShadowMap:",L,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let j=I.getFrameExtents();i.multiply(j),r.copy(I.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/j.x),i.x=r.x*j.x,I.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/j.y),i.y=r.y*j.y,I.mapSize.y=r.y));let z=o.state.buffers.depth.getReversed();if(I.camera._reversedDepth=z,I.map===null||T===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Zo){if(L.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new hn(i.x,i.y,{format:Xi,type:Xn,minFilter:vt,magFilter:vt,generateMipmaps:!1}),I.map.texture.name=L.name+".shadowMap",I.map.depthTexture=new pi(i.x,i.y,en),I.map.depthTexture.name=L.name+".shadowMapDepth",I.map.depthTexture.format=Fn,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ot,I.map.depthTexture.magFilter=Ot}else L.isPointLight?(I.map=new xs(i.x),I.map.depthTexture=new $r(i.x,Dn)):(I.map=new hn(i.x,i.y),I.map.depthTexture=new pi(i.x,i.y,Dn)),I.map.depthTexture.name=L.name+".shadowMap",I.map.depthTexture.format=Fn,this.type===eo?(I.map.depthTexture.compareFunction=z?qp:Qp,I.map.depthTexture.minFilter=vt,I.map.depthTexture.magFilter=vt):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ot,I.map.depthTexture.magFilter=Ot);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==i.x||I.map.height!==i.y)&&I.map.setSize(i.x,i.y);let Z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();L.isPointLight!==!0&&I.updateMatrices(L,H);let se=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:H.layers;for(let ge=0;ge<Z;ge++){let Ie=I.getCamera(ge);if(L.isPointLight){let k=I.camera,we=I.matrix,be=L.distance||k.far;be!==k.far&&(k.far=be,k.updateProjectionMatrix()),gs.setFromMatrixPosition(L.matrixWorld),k.position.copy(gs),ah.copy(k.position),ah.add(Ax[ge]),k.up.copy(Ex[ge]),k.lookAt(ah),k.updateMatrixWorld(),we.makeTranslation(-gs.x,-gs.y,-gs.z),xc.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),I._frustum.setFromProjectionMatrix(xc,k.coordinateSystem,k.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)o.setRenderTarget(I.map,ge),o.clear();else{ge===0&&(o.setRenderTarget(I.map),o.clear());let k=I.getViewport(ge);s.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),F.viewport(s)}n=I.getFrustum(ge),m(g,H,Ie,L,se,this.type)}I.isPointLightShadow!==!0&&this.type===Zo&&x(I,H),I.needsUpdate=!1}w=this.type,_.needsUpdate=!1,o.setRenderTarget(E,X,b)};function x(O,g){let H=e.update(U);c.defines.VSM_SAMPLES!==O.blurSamples&&(c.defines.VSM_SAMPLES=O.blurSamples,d.defines.VSM_SAMPLES=O.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),O.mapPass===null?O.mapPass=new hn(i.x,i.y,{format:Xi,type:Xn}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),c.uniforms.shadow_pass.value=O.map.depthTexture,c.uniforms.resolution.value.set(O.map.width,O.map.height),c.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(g,null,H,c,U,null),d.uniforms.shadow_pass.value=O.mapPass.texture,d.uniforms.resolution.value.set(O.map.width,O.map.height),d.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(g,null,H,d,U,null)}function S(O,g,H,E){let X=null,b=H.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(b!==void 0)X=b;else if(X=H.isPointLight===!0?h:p,o.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=X.uuid,T=g.uuid,B=a[F];B===void 0&&(B={},a[F]=B);let R=B[T];R===void 0&&(R=X.clone(),B[T]=R,g.addEventListener("dispose",G)),X=R}if(X.visible=g.visible,X.wireframe=g.wireframe,E===Zo?X.side=g.shadowSide!==null?g.shadowSide:g.side:X.side=g.shadowSide!==null?g.shadowSide:l[g.side],X.alphaMap=g.alphaMap,X.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,X.map=g.map,X.clipShadows=g.clipShadows,X.clippingPlanes=g.clippingPlanes,X.clipIntersection=g.clipIntersection,X.displacementMap=g.displacementMap,X.displacementScale=g.displacementScale,X.displacementBias=g.displacementBias,X.wireframeLinewidth=g.wireframeLinewidth,X.linewidth=g.linewidth,H.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let F=o.properties.get(X);F.light=H}return X}function m(O,g,H,E,X,b){if(O.visible===!1)return;if(O.layers.test(X)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&b===Zo)&&(!O.frustumCulled||O.intersectsFrustum(n))){O.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,O.matrixWorld);let B=e.update(O),R=O.material;if(Array.isArray(R)){let L=B.groups;for(let I=0,j=L.length;I<j;I++){let z=L[I],Z=R[z.materialIndex];if(Z&&Z.visible){let se=S(O,Z,E,b);O.onBeforeShadow(o,O,g,H,B,se,z),o.renderBufferDirect(H,null,B,se,O,z),O.onAfterShadow(o,O,g,H,B,se,z)}}}else if(R.visible){let L=S(O,R,E,b);O.onBeforeShadow(o,O,g,H,B,L,null),o.renderBufferDirect(H,null,B,L,O,null),O.onAfterShadow(o,O,g,H,B,L,null)}}let T=O.children;for(let B=0,R=T.length;B<R;B++)m(T[B],g,H,E,X,b)}function G(O){O.target.removeEventListener("dispose",G);for(let H in a){let E=a[H],X=O.target.uuid;X in E&&(E[X].dispose(),delete E[X])}}}function Cx(o,e){function t(){let A=!1,J=new ct,fe=null,_e=new ct(0,0,0,0);return{setMask:function(He){fe!==He&&!A&&(o.colorMask(He,He,He,He),fe=He)},setLocked:function(He){A=He},setClear:function(He,De,Ze,le,tt){tt===!0&&(He*=le,De*=le,Ze*=le),J.set(He,De,Ze,le),_e.equals(J)===!1&&(o.clearColor(He,De,Ze,le),_e.copy(J))},reset:function(){A=!1,fe=null,_e.set(-1,0,0,0)}}}function n(){let A=!1,J=!1,fe=null,_e=null,He=null;return{setReversed:function(De){if(J!==De){let Ze=e.get("EXT_clip_control");De?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),J=De;let le=He;He=null,this.setClear(le)}},getReversed:function(){return J},setTest:function(De){De?Q(o.DEPTH_TEST):ce(o.DEPTH_TEST)},setMask:function(De){fe!==De&&!A&&(o.depthMask(De),fe=De)},setFunc:function(De){if(J&&(De=Nl[De]),_e!==De){switch(De){case ha:o.depthFunc(o.NEVER);break;case fa:o.depthFunc(o.ALWAYS);break;case la:o.depthFunc(o.LESS);break;case Do:o.depthFunc(o.LEQUAL);break;case ca:o.depthFunc(o.EQUAL);break;case da:o.depthFunc(o.GEQUAL);break;case ua:o.depthFunc(o.GREATER);break;case wa:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_e=De}},setLocked:function(De){A=De},setClear:function(De){He!==De&&(He=De,J&&(De=1-De),o.clearDepth(De))},reset:function(){A=!1,fe=null,_e=null,He=null,J=!1}}}function i(){let A=!1,J=null,fe=null,_e=null,He=null,De=null,Ze=null,le=null,tt=null;return{setTest:function(Ne){A||(Ne?Q(o.STENCIL_TEST):ce(o.STENCIL_TEST))},setMask:function(Ne){J!==Ne&&!A&&(o.stencilMask(Ne),J=Ne)},setFunc:function(Ne,Xe,it){(fe!==Ne||_e!==Xe||He!==it)&&(o.stencilFunc(Ne,Xe,it),fe=Ne,_e=Xe,He=it)},setOp:function(Ne,Xe,it){(De!==Ne||Ze!==Xe||le!==it)&&(o.stencilOp(Ne,Xe,it),De=Ne,Ze=Xe,le=it)},setLocked:function(Ne){A=Ne},setClear:function(Ne){tt!==Ne&&(o.clearStencil(Ne),tt=Ne)},reset:function(){A=!1,J=null,fe=null,_e=null,He=null,De=null,Ze=null,le=null,tt=null}}}let r=new t,s=new n,p=new i,h={},a=new WeakMap,f={},l={},c={},d=new WeakMap,u=[],U=null,_=!1,w=null,x=null,S=null,m=null,G=null,O=null,g=null,H=new Qe(0,0,0),E=0,X=!1,b=null,F=null,T=null,B=null,R=null,L=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,j=0,z=o.getParameter(o.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=j>=2);let Z=null,se={},ge=o.getParameter(o.SCISSOR_BOX),Ie=o.getParameter(o.VIEWPORT),k=new ct().fromArray(ge),we=new ct().fromArray(Ie);function be(A,J,fe,_e){let He=new Uint8Array(4),De=o.createTexture();o.bindTexture(A,De),o.texParameteri(A,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(A,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ze=0;Ze<fe;Ze++)A===o.TEXTURE_3D||A===o.TEXTURE_2D_ARRAY?o.texImage3D(J,0,o.RGBA,1,1,_e,0,o.RGBA,o.UNSIGNED_BYTE,He):o.texImage2D(J+Ze,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,He);return De}let Me={};Me[o.TEXTURE_2D]=be(o.TEXTURE_2D,o.TEXTURE_2D,1),Me[o.TEXTURE_CUBE_MAP]=be(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[o.TEXTURE_2D_ARRAY]=be(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Me[o.TEXTURE_3D]=be(o.TEXTURE_3D,o.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),p.setClear(0),Q(o.DEPTH_TEST),s.setFunc(Do),v(!1),te(Dp),Q(o.CULL_FACE),oe(to);function Q(A){f[A]!==!0&&(o.enable(A),f[A]=!0)}function ce(A){f[A]!==!1&&(o.disable(A),f[A]=!1)}function Ae(A,J){return A===o.FRAMEBUFFER?c[o.DRAW_FRAMEBUFFER]===J&&c[o.READ_FRAMEBUFFER]===J?!1:(o.bindFramebuffer(o.FRAMEBUFFER,J),c[o.DRAW_FRAMEBUFFER]=J,c[o.READ_FRAMEBUFFER]=J,!0):c[A]===J?!1:(o.bindFramebuffer(A,J),c[A]=J,!0)}function Pe(A){return A===o.FRAMEBUFFER&&(A=o.DRAW_FRAMEBUFFER),c[A]||null}function ye(A,J){let fe=u,_e=!1;if(A){fe=d.get(J),fe===void 0&&(fe=[],d.set(J,fe));let He=A.textures;if(fe.length!==He.length||fe[0]!==o.COLOR_ATTACHMENT0){for(let De=0,Ze=He.length;De<Ze;De++)fe[De]=o.COLOR_ATTACHMENT0+De;fe.length=He.length,_e=!0}}else fe[0]!==o.BACK&&(fe[0]=o.BACK,_e=!0);_e&&o.drawBuffers(fe)}function Ye(A){return U!==A?(o.useProgram(A),U=A,!0):!1}let Y={[no]:o.FUNC_ADD,[hl]:o.FUNC_SUBTRACT,[fl]:o.FUNC_REVERSE_SUBTRACT};Y[ll]=o.MIN,Y[cl]=o.MAX;let de={[dl]:o.ZERO,[ul]:o.ONE,[wl]:o.SRC_COLOR,[Tp]:o.SRC_ALPHA,[ml]:o.SRC_ALPHA_SATURATE,[xl]:o.DST_COLOR,[gl]:o.DST_ALPHA,[_l]:o.ONE_MINUS_SRC_COLOR,[Ap]:o.ONE_MINUS_SRC_ALPHA,[Pl]:o.ONE_MINUS_DST_COLOR,[Ul]:o.ONE_MINUS_DST_ALPHA,[Ol]:o.CONSTANT_COLOR,[Wl]:o.ONE_MINUS_CONSTANT_COLOR,[Hl]:o.CONSTANT_ALPHA,[Gl]:o.ONE_MINUS_CONSTANT_ALPHA};function oe(A,J,fe,_e,He,De,Ze,le,tt,Ne){if(A===to){_===!0&&(ce(o.BLEND),_=!1);return}if(_===!1&&(Q(o.BLEND),_=!0),A!==pl){if(A!==w||Ne!==X){if((x!==no||G!==no)&&(o.blendEquation(o.FUNC_ADD),x=no,G=no),Ne)switch(A){case Ko:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Xp:o.blendFunc(o.ONE,o.ONE);break;case bp:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case yp:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:je("WebGLState: Invalid blending: ",A);break}else switch(A){case Ko:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Xp:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case bp:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yp:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",A);break}S=null,m=null,O=null,g=null,H.set(0,0,0),E=0,w=A,X=Ne}return}He=He||J,De=De||fe,Ze=Ze||_e,(J!==x||He!==G)&&(o.blendEquationSeparate(Y[J],Y[He]),x=J,G=He),(fe!==S||_e!==m||De!==O||Ze!==g)&&(o.blendFuncSeparate(de[fe],de[_e],de[De],de[Ze]),S=fe,m=_e,O=De,g=Ze),(le.equals(H)===!1||tt!==E)&&(o.blendColor(le.r,le.g,le.b,tt),H.copy(le),E=tt),w=A,X=!1}function Ge(A,J){A.side===rn?ce(o.CULL_FACE):Q(o.CULL_FACE);let fe=A.side===Lt;J&&(fe=!fe),v(fe),A.blending===Ko&&A.transparent===!1?oe(to):oe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),s.setFunc(A.depthFunc),s.setTest(A.depthTest),s.setMask(A.depthWrite),r.setMask(A.colorWrite);let _e=A.stencilWrite;p.setTest(_e),_e&&(p.setMask(A.stencilWriteMask),p.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),p.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ae(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Q(o.SAMPLE_ALPHA_TO_COVERAGE):ce(o.SAMPLE_ALPHA_TO_COVERAGE)}function v(A){b!==A&&(A?o.frontFace(o.CW):o.frontFace(o.CCW),b=A)}function te(A){A!==rl?(Q(o.CULL_FACE),A!==F&&(A===Dp?o.cullFace(o.BACK):A===sl?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ce(o.CULL_FACE),F=A}function pe(A){A!==T&&(I&&o.lineWidth(A),T=A)}function ae(A,J,fe){A?(Q(o.POLYGON_OFFSET_FILL),(B!==J||R!==fe)&&(B=J,R=fe,s.getReversed()&&(J=-J,fe=-fe),o.polygonOffset(J,fe))):ce(o.POLYGON_OFFSET_FILL)}function he(A){A?Q(o.SCISSOR_TEST):ce(o.SCISSOR_TEST)}function Ee(A){A===void 0&&(A=o.TEXTURE0+L-1),Z!==A&&(o.activeTexture(A),Z=A)}function y(A,J,fe){fe===void 0&&(Z===null?fe=o.TEXTURE0+L-1:fe=Z);let _e=se[fe];_e===void 0&&(_e={type:void 0,texture:void 0},se[fe]=_e),(_e.type!==A||_e.texture!==J)&&(Z!==fe&&(o.activeTexture(fe),Z=fe),o.bindTexture(A,J||Me[A]),_e.type=A,_e.texture=J)}function Fe(){let A=se[Z];A!==void 0&&A.type!==void 0&&(o.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Se(){try{o.compressedTexImage2D(...arguments)}catch(A){je("WebGLState:",A)}}function ke(){try{o.compressedTexImage3D(...arguments)}catch(A){je("WebGLState:",A)}}function re(){try{o.texSubImage2D(...arguments)}catch(A){je("WebGLState:",A)}}function ht(){try{o.texSubImage3D(...arguments)}catch(A){je("WebGLState:",A)}}function Ce(){try{o.compressedTexSubImage2D(...arguments)}catch(A){je("WebGLState:",A)}}function Le(){try{o.compressedTexSubImage3D(...arguments)}catch(A){je("WebGLState:",A)}}function D(){try{o.texStorage2D(...arguments)}catch(A){je("WebGLState:",A)}}function P(){try{o.texStorage3D(...arguments)}catch(A){je("WebGLState:",A)}}function $(){try{o.texImage2D(...arguments)}catch(A){je("WebGLState:",A)}}function ie(){try{o.texImage3D(...arguments)}catch(A){je("WebGLState:",A)}}function ne(A){return l[A]!==void 0?l[A]:o.getParameter(A)}function ue(A,J){l[A]!==J&&(o.pixelStorei(A,J),l[A]=J)}function xe(A){k.equals(A)===!1&&(o.scissor(A.x,A.y,A.z,A.w),k.copy(A))}function K(A){we.equals(A)===!1&&(o.viewport(A.x,A.y,A.z,A.w),we.copy(A))}function ee(A,J){let fe=a.get(J);fe===void 0&&(fe=new WeakMap,a.set(J,fe));let _e=fe.get(A);_e===void 0&&(_e=o.getUniformBlockIndex(J,A.name),o.uniformBlockBinding(J,_e,_e),fe.set(A,_e))}function me(A,J,fe){let He=a.get(J).get(A);h[He]!==fe&&(o.bindBufferBase(o.UNIFORM_BUFFER,He,fe),h[He]=fe)}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),s.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),f={},l={},Z=null,se={},c={},h={},d=new WeakMap,u=[],U=null,_=!1,w=null,x=null,S=null,m=null,G=null,O=null,g=null,H=new Qe(0,0,0),E=0,X=!1,b=null,F=null,T=null,B=null,R=null,k.set(0,0,o.canvas.width,o.canvas.height),we.set(0,0,o.canvas.width,o.canvas.height),r.reset(),s.reset(),p.reset()}return{buffers:{color:r,depth:s,stencil:p},enable:Q,disable:ce,bindFramebuffer:Ae,getBoundFramebuffer:Pe,drawBuffers:ye,useProgram:Ye,setBlending:oe,setMaterial:Ge,setFlipSided:v,setCullFace:te,setLineWidth:pe,setPolygonOffset:ae,setScissorTest:he,activeTexture:Ee,bindTexture:y,unbindTexture:Fe,compressedTexImage2D:Se,compressedTexImage3D:ke,texImage2D:$,texImage3D:ie,pixelStorei:ue,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:me,texStorage2D:D,texStorage3D:P,texSubImage2D:re,texSubImage3D:ht,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Le,scissor:xe,viewport:K,reset:Be}}function Fx(o,e,t,n,i,r,s){let p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Ue,f=new WeakMap,l=new Set,c,d=new WeakMap,u=new Set,U=new FinalizationRegistry(D=>u.delete(D)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(D,P){return _?new OffscreenCanvas(D,P):yo("canvas")}function x(D,P,$){let ie=1,ne=Le(D);if((ne.width>$||ne.height>$)&&(ie=$/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ue=Math.floor(ie*ne.width),xe=Math.floor(ie*ne.height);c===void 0&&(c=w(ue,xe));let K=P?w(ue,xe):c;return K.width=ue,K.height=xe,K.getContext("2d").drawImage(D,0,0,ue,xe),ze("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+xe+")."),K}else return"data"in D&&ze("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),D;return D}function S(D){return D.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function m(D){o.generateMipmap(D)}function G(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(D,P,$,ie,ne,ue=!1){if(D!==null){if(o[D]!==void 0)return o[D];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xe;ie&&(xe=e.get("EXT_texture_norm16"),xe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=P;if(P===o.RED&&($===o.FLOAT&&(K=o.R32F),$===o.HALF_FLOAT&&(K=o.R16F),$===o.UNSIGNED_BYTE&&(K=o.R8),$===o.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),$===o.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),P===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(K=o.R8UI),$===o.UNSIGNED_SHORT&&(K=o.R16UI),$===o.UNSIGNED_INT&&(K=o.R32UI),$===o.BYTE&&(K=o.R8I),$===o.SHORT&&(K=o.R16I),$===o.INT&&(K=o.R32I)),P===o.RG&&($===o.FLOAT&&(K=o.RG32F),$===o.HALF_FLOAT&&(K=o.RG16F),$===o.UNSIGNED_BYTE&&(K=o.RG8),$===o.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),$===o.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),P===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(K=o.RG8UI),$===o.UNSIGNED_SHORT&&(K=o.RG16UI),$===o.UNSIGNED_INT&&(K=o.RG32UI),$===o.BYTE&&(K=o.RG8I),$===o.SHORT&&(K=o.RG16I),$===o.INT&&(K=o.RG32I)),P===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(K=o.RGB8UI),$===o.UNSIGNED_SHORT&&(K=o.RGB16UI),$===o.UNSIGNED_INT&&(K=o.RGB32UI),$===o.BYTE&&(K=o.RGB8I),$===o.SHORT&&(K=o.RGB16I),$===o.INT&&(K=o.RGB32I)),P===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(K=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(K=o.RGBA16UI),$===o.UNSIGNED_INT&&(K=o.RGBA32UI),$===o.BYTE&&(K=o.RGBA8I),$===o.SHORT&&(K=o.RGBA16I),$===o.INT&&(K=o.RGBA32I)),P===o.RGB&&($===o.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),$===o.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),$===o.UNSIGNED_INT_5_9_9_9_REV&&(K=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(K=o.R11F_G11F_B10F)),P===o.RGBA){let ee=ue?Xr:st.getTransfer(ne);$===o.FLOAT&&(K=o.RGBA32F),$===o.HALF_FLOAT&&(K=o.RGBA16F),$===o.UNSIGNED_BYTE&&(K=ee===wt?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),$===o.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),$===o.UNSIGNED_SHORT_4_4_4_4&&(K=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(K=o.RGB5_A1)}return(K===o.R16F||K===o.R32F||K===o.RG16F||K===o.RG32F||K===o.RGBA16F||K===o.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(D,P){let $;return D?P===null||P===Dn||P===io?$=o.DEPTH24_STENCIL8:P===en?$=o.DEPTH32F_STENCIL8:P===er&&($=o.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Dn||P===io?$=o.DEPTH_COMPONENT24:P===en?$=o.DEPTH_COMPONENT32F:P===er&&($=o.DEPTH_COMPONENT16),$}function H(D,P){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ot&&D.minFilter!==vt?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function E(D){let P=new WeakRef(D);n.get(D).__ref=P,u.add(P),U.register(D,P,P)}function X(D){let P=n.get(D).__ref;P!==void 0&&(u.delete(P),U.unregister(P))}function b(D){T(D.target)}function F(D){B(D.target)}function T(D){D.removeEventListener("dispose",b),X(D),L(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&l.delete(D)}function B(D){D.removeEventListener("dispose",F),X(D),j(D)}function R(){for(let D of u){let P=D.deref();P!==void 0&&(P.isRenderTarget===!0?B(P):T(P))}u.clear(),l.clear()}function L(D){let P=n.get(D);if(P.__webglInit===void 0)return;let $=D.source,ie=d.get($);if(ie){let ne=ie[P.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&I(D),Object.keys(ie).length===0&&d.delete($)}n.remove(D)}function I(D){let P=n.get(D);o.deleteTexture(P.__webglTexture);let $=D.source,ie=d.get($);delete ie[P.__cacheKey],s.memory.textures--}function j(D){let P=n.get(D);P.__depthDisposeCallback&&P.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&T($),D.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(P.__webglFramebuffer[ne]))for(let ue=0;ue<P.__webglFramebuffer[ne].length;ue++)o.deleteFramebuffer(P.__webglFramebuffer[ne][ue]);else o.deleteFramebuffer(P.__webglFramebuffer[ne]);P.__webglDepthbuffer&&o.deleteRenderbuffer(P.__webglDepthbuffer[ne])}else{if(Array.isArray(P.__webglFramebuffer))for(let ne=0;ne<P.__webglFramebuffer.length;ne++)o.deleteFramebuffer(P.__webglFramebuffer[ne]);else o.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&o.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&o.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ne=0;ne<P.__webglColorRenderbuffer.length;ne++)P.__webglColorRenderbuffer[ne]&&o.deleteRenderbuffer(P.__webglColorRenderbuffer[ne]);P.__webglDepthRenderbuffer&&o.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let ie=D.textures;for(let ne=0,ue=ie.length;ne<ue;ne++){let xe=n.get(ie[ne]);xe.__webglTexture&&(o.deleteTexture(xe.__webglTexture),s.memory.textures--),n.remove(ie[ne])}n.remove(D)}let z=0;function Z(){z=0}function se(){return z}function ge(D){z=D}function Ie(){let D=z;return D>=i.maxTextures&&ze("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,D}function k(D){let P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.mipmapsAutoUpdate),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function we(D,P){let $=n.get(D);if(D.isVideoTexture&&ht(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let ie=D.image;if(ie===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{oe($,D,P);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+P)}function be(D,P){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){oe($,D,P);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+P)}function Me(D,P){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){oe($,D,P);return}t.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+P)}function Q(D,P){let $=n.get(D);if(D.version>0&&$.__version!==D.version){Ge($,D,P);return}t.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+P)}let ce={[Wi]:o.REPEAT,[dn]:o.CLAMP_TO_EDGE,[Xo]:o.MIRRORED_REPEAT},Ae={[Ot]:o.NEAREST,[Jo]:o.NEAREST_MIPMAP_NEAREST,[as]:o.NEAREST_MIPMAP_LINEAR,[vt]:o.LINEAR,[$a]:o.LINEAR_MIPMAP_NEAREST,[Nn]:o.LINEAR_MIPMAP_LINEAR},Pe={[Fl]:o.NEVER,[Yp]:o.ALWAYS,[Ml]:o.LESS,[Qp]:o.LEQUAL,[Bl]:o.EQUAL,[qp]:o.GEQUAL,[$l]:o.GREATER,[Rl]:o.NOTEQUAL};function ye(D,P){let $=P.magFilter,ie=P.minFilter;if(P.type===en&&P.format!==Fn&&P.format!==zn&&e.has("OES_texture_float_linear")===!1&&(($!==Ot||ie!==Ot&&ie!==Jo)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ot,ie=ie!==Ot&&ie!==vt&&P.mipmaps.length>0?Jo:Ot),o.texParameteri(D,o.TEXTURE_WRAP_S,ce[P.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,ce[P.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,ce[P.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,Ae[$]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,Ae[ie]),P.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Pe[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ot||P.minFilter!==as&&P.minFilter!==Nn||P.type===en&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");o.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,i.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Ye(D,P){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",b),E(P));let ie=P.source,ne=d.get(ie);ne===void 0&&(ne={},d.set(ie,ne));let ue=k(P);if(ue!==D.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:o.createTexture(),usedTimes:0},s.memory.textures++,$=!0),ne[ue].usedTimes++;let xe=ne[D.__cacheKey];xe!==void 0&&(ne[D.__cacheKey].usedTimes--,xe.usedTimes===0&&I(P)),D.__cacheKey=ue,D.__webglTexture=ne[ue].texture}return $}function Y(D,P,$){return Math.floor(Math.floor(D/$)/P)}function de(D,P,$,ie){let ue=D.updateRanges;if(ue.length===0)t.texSubImage2D(o.TEXTURE_2D,0,0,0,P.width,P.height,$,ie,P.data);else{ue.sort((Be,A)=>Be.start-A.start);let xe=0;for(let Be=1;Be<ue.length;Be++){let A=ue[xe],J=ue[Be],fe=A.start+A.count,_e=Y(J.start,P.width,4),He=Y(A.start,P.width,4);J.start<=fe+1&&_e===He&&Y(J.start+J.count-1,P.width,4)===_e?A.count=Math.max(A.count,J.start+J.count-A.start):(++xe,ue[xe]=J)}ue.length=xe+1;let K=t.getParameter(o.UNPACK_ROW_LENGTH),ee=t.getParameter(o.UNPACK_SKIP_PIXELS),me=t.getParameter(o.UNPACK_SKIP_ROWS);t.pixelStorei(o.UNPACK_ROW_LENGTH,P.width);for(let Be=0,A=ue.length;Be<A;Be++){let J=ue[Be],fe=Math.floor(J.start/4),_e=Math.ceil(J.count/4),He=fe%P.width,De=Math.floor(fe/P.width),Ze=_e,le=1;t.pixelStorei(o.UNPACK_SKIP_PIXELS,He),t.pixelStorei(o.UNPACK_SKIP_ROWS,De),t.texSubImage2D(o.TEXTURE_2D,0,He,De,Ze,le,$,ie,P.data)}D.clearUpdateRanges(),t.pixelStorei(o.UNPACK_ROW_LENGTH,K),t.pixelStorei(o.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(o.UNPACK_SKIP_ROWS,me)}}function oe(D,P,$){let ie=o.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ie=o.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ie=o.TEXTURE_3D);let ne=Ye(D,P),ue=P.source;t.bindTexture(ie,D.__webglTexture,o.TEXTURE0+$);let xe=n.get(ue);if(ue.version!==xe.__version||ne===!0){if(t.activeTexture(o.TEXTURE0+$),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let le=st.getPrimaries(st.workingColorSpace),tt=P.colorSpace===bn?null:st.getPrimaries(P.colorSpace),Ne=P.colorSpace===bn||le===tt?o.NONE:o.BROWSER_DEFAULT_WEBGL;t.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(o.UNPACK_ALIGNMENT,P.unpackAlignment);let ee=x(P.image,!1,i.maxTextureSize);ee=Ce(P,ee);let me=r.convert(P.format,P.colorSpace),Be=r.convert(P.type),A=O(P.internalFormat,me,Be,P.normalized,P.colorSpace,P.isVideoTexture);ye(ie,P);let J,fe=P.mipmaps,_e=P.isVideoTexture!==!0,He=xe.__version===void 0||ne===!0,De=ue.dataReady,Ze=H(P,ee);if(P.isDepthTexture)A=g(P.format===zn,P.type),He&&(_e?t.texStorage2D(o.TEXTURE_2D,1,A,ee.width,ee.height):t.texImage2D(o.TEXTURE_2D,0,A,ee.width,ee.height,0,me,Be,null));else if(P.isDataTexture)if(fe.length>0){_e&&He&&t.texStorage2D(o.TEXTURE_2D,Ze,A,fe[0].width,fe[0].height);for(let le=0,tt=fe.length;le<tt;le++)J=fe[le],_e?De&&t.texSubImage2D(o.TEXTURE_2D,le,0,0,J.width,J.height,me,Be,J.data):t.texImage2D(o.TEXTURE_2D,le,A,J.width,J.height,0,me,Be,J.data);P.generateMipmaps=!1}else _e?(He&&t.texStorage2D(o.TEXTURE_2D,Ze,A,ee.width,ee.height),De&&de(P,ee,me,Be)):t.texImage2D(o.TEXTURE_2D,0,A,ee.width,ee.height,0,me,Be,ee.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){_e&&He&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ze,A,fe[0].width,fe[0].height,ee.depth);for(let le=0,tt=fe.length;le<tt;le++)if(J=fe[le],P.format!==_n)if(me!==null)if(_e){if(De)if(P.layerUpdates.size>0){let Ne=rh(J.width,J.height,P.format,P.type);for(let Xe of P.layerUpdates){let it=J.data.subarray(Xe*Ne/J.data.BYTES_PER_ELEMENT,(Xe+1)*Ne/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,le,0,0,Xe,J.width,J.height,1,me,it)}}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,ee.depth,me,J.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,le,A,J.width,J.height,ee.depth,0,J.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?De&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,ee.depth,me,Be,J.data):t.texImage3D(o.TEXTURE_2D_ARRAY,le,A,J.width,J.height,ee.depth,0,me,Be,J.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{_e&&He&&t.texStorage2D(o.TEXTURE_2D,Ze,A,fe[0].width,fe[0].height);for(let le=0,tt=fe.length;le<tt;le++)J=fe[le],P.format!==_n?me!==null?_e?De&&t.compressedTexSubImage2D(o.TEXTURE_2D,le,0,0,J.width,J.height,me,J.data):t.compressedTexImage2D(o.TEXTURE_2D,le,A,J.width,J.height,0,J.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?De&&t.texSubImage2D(o.TEXTURE_2D,le,0,0,J.width,J.height,me,Be,J.data):t.texImage2D(o.TEXTURE_2D,le,A,J.width,J.height,0,me,Be,J.data)}else if(P.isDataArrayTexture)if(_e){if(He&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ze,A,ee.width,ee.height,ee.depth),De)if(P.layerUpdates.size>0){let le=rh(ee.width,ee.height,P.format,P.type);for(let tt of P.layerUpdates){let Ne=ee.data.subarray(tt*le/ee.data.BYTES_PER_ELEMENT,(tt+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,tt,ee.width,ee.height,1,me,Be,Ne)}P.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,Be,ee.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,A,ee.width,ee.height,ee.depth,0,me,Be,ee.data);else if(P.isData3DTexture)_e?(He&&t.texStorage3D(o.TEXTURE_3D,Ze,A,ee.width,ee.height,ee.depth),De&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,Be,ee.data)):t.texImage3D(o.TEXTURE_3D,0,A,ee.width,ee.height,ee.depth,0,me,Be,ee.data);else if(P.isFramebufferTexture){if(He)if(_e)t.texStorage2D(o.TEXTURE_2D,Ze,A,ee.width,ee.height);else{let le=ee.width,tt=ee.height;for(let Ne=0;Ne<Ze;Ne++)t.texImage2D(o.TEXTURE_2D,Ne,A,le,tt,0,me,Be,null),le>>=1,tt>>=1}}else if(P.isHTMLTexture){if(typeof o.texElementSubImage2D=="function"){let le=o.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==le){le.appendChild(ee),l.add(P),le.onpaint=it=>{let yt=it.changedElements;for(let Un of l)yt.includes(Un.image)&&(Un.needsUpdate=!0)},le.requestPaint();return}let tt;try{tt=le.getElementImageDefaultSize(ee)}catch(it){if(it.name!=="InvalidStateError")throw it;le.requestPaint();return}let Ne=Math.ceil(tt.width),Xe=Math.ceil(tt.height);if(Ne===0||Xe===0)return;(He||D.__width!==Ne||D.__height!==Xe)&&(t.texImage2D(o.TEXTURE_2D,0,o.RGBA8,Ne,Xe,0,o.RGBA,o.UNSIGNED_BYTE,null),D.__width=Ne,D.__height=Xe),o.texElementSubImage2D(o.TEXTURE_2D,0,0,0,ee,{width:Ne,height:Xe}),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(fe.length>0){if(_e&&He){let le=Le(fe[0]);t.texStorage2D(o.TEXTURE_2D,Ze,A,le.width,le.height)}for(let le=0,tt=fe.length;le<tt;le++)J=fe[le],_e?De&&t.texSubImage2D(o.TEXTURE_2D,le,0,0,me,Be,J):t.texImage2D(o.TEXTURE_2D,le,A,me,Be,J);P.generateMipmaps=!1}else if(_e){if(He){let le=Le(ee);t.texStorage2D(o.TEXTURE_2D,Ze,A,le.width,le.height)}De&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,me,Be,ee)}else t.texImage2D(o.TEXTURE_2D,0,A,me,Be,ee);S(P)&&P.mipmapsAutoUpdate===!0&&m(ie),xe.__version=ue.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function Ge(D,P,$){if(P.image.length!==6)return;let ie=Ye(D,P),ne=P.source;t.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+$);let ue=n.get(ne);if(ne.version!==ue.__version||ie===!0){t.activeTexture(o.TEXTURE0+$);let xe=st.getPrimaries(st.workingColorSpace),K=P.colorSpace===bn?null:st.getPrimaries(P.colorSpace),ee=P.colorSpace===bn||xe===K?o.NONE:o.BROWSER_DEFAULT_WEBGL;t.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(o.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let me=P.isCompressedTexture||P.image[0].isCompressedTexture,Be=P.image[0]&&P.image[0].isDataTexture,A=[];for(let Xe=0;Xe<6;Xe++)!me&&!Be?A[Xe]=x(P.image[Xe],!0,i.maxCubemapSize):A[Xe]=Be?P.image[Xe].image:P.image[Xe],A[Xe]=Ce(P,A[Xe]);let J=A[0],fe=r.convert(P.format,P.colorSpace),_e=r.convert(P.type),He=O(P.internalFormat,fe,_e,P.normalized,P.colorSpace),De=P.isVideoTexture!==!0,Ze=ue.__version===void 0||ie===!0,le=ne.dataReady,tt=H(P,J);ye(o.TEXTURE_CUBE_MAP,P);let Ne;if(P.isDepthTexture){if(He=g(P.format===zn,P.type),Ze)if(De)t.texStorage2D(o.TEXTURE_CUBE_MAP,1,He,J.width,J.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,He,J.width,J.height,0,fe,_e,null)}else if(me){De&&Ze&&t.texStorage2D(o.TEXTURE_CUBE_MAP,tt,He,J.width,J.height);for(let Xe=0;Xe<6;Xe++){Ne=A[Xe].mipmaps;for(let it=0;it<Ne.length;it++){let yt=Ne[it];P.format!==_n?fe!==null?De?le&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,it,0,0,yt.width,yt.height,fe,yt.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,it,He,yt.width,yt.height,0,yt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?le&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,it,0,0,yt.width,yt.height,fe,_e,yt.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,it,He,yt.width,yt.height,0,fe,_e,yt.data)}}}else{if(Ne=P.mipmaps,De&&Ze){Ne.length>0&&tt++;let Xe=Le(A[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,tt,He,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(Be){De?le&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,A[Xe].width,A[Xe].height,fe,_e,A[Xe].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,He,A[Xe].width,A[Xe].height,0,fe,_e,A[Xe].data);for(let it=0;it<Ne.length;it++){let Un=Ne[it].image[Xe].image;De?le&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,it+1,0,0,Un.width,Un.height,fe,_e,Un.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,it+1,He,Un.width,Un.height,0,fe,_e,Un.data)}}else{De?le&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,fe,_e,A[Xe]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,He,fe,_e,A[Xe]);for(let it=0;it<Ne.length;it++){let yt=Ne[it];De?le&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,it+1,0,0,fe,_e,yt.image[Xe]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,it+1,He,fe,_e,yt.image[Xe])}}}S(P)&&P.mipmapsAutoUpdate===!0&&m(o.TEXTURE_CUBE_MAP),ue.__version=ne.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function v(D,P,$,ie,ne,ue){let xe=r.convert($.format,$.colorSpace),K=r.convert($.type),ee=O($.internalFormat,xe,K,$.normalized,$.colorSpace),me=n.get(P),Be=n.get($);if(Be.__renderTarget=P,!me.__hasExternalTextures){let A=Math.max(1,P.width>>ue),J=Math.max(1,P.height>>ue);ne===o.TEXTURE_3D||ne===o.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,ee,A,J,P.depth,0,xe,K,null):t.texImage2D(ne,ue,ee,A,J,0,xe,K,null)}t.bindFramebuffer(o.FRAMEBUFFER,D),re(P)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ie,ne,Be.__webglTexture,0,ke(P)):(ne===o.TEXTURE_2D||ne>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ie,ne,Be.__webglTexture,ue),t.bindFramebuffer(o.FRAMEBUFFER,null)}function te(D,P,$){if(o.bindRenderbuffer(o.RENDERBUFFER,D),P.depthBuffer){let ie=P.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,ue=g(P.stencilBuffer,ne),xe=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;re(P)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ke(P),ue,P.width,P.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,ke(P),ue,P.width,P.height):o.renderbufferStorage(o.RENDERBUFFER,ue,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,xe,o.RENDERBUFFER,D)}else{let ie=P.textures;for(let ne=0;ne<ie.length;ne++){let ue=ie[ne],xe=r.convert(ue.format,ue.colorSpace),K=r.convert(ue.type),ee=O(ue.internalFormat,xe,K,ue.normalized,ue.colorSpace);re(P)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ke(P),ee,P.width,P.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,ke(P),ee,P.width,P.height):o.renderbufferStorage(o.RENDERBUFFER,ee,P.width,P.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function pe(D,P,$){let ie=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(o.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(P.depthTexture);ne.__renderTarget=P;let ue=ie?P.depthTexture.image[0]:P.depthTexture.image;(!ne.__webglTexture||ue.width!==P.width||ue.height!==P.height)&&(ue.width=P.width,ue.height=P.height,P.depthTexture.needsUpdate=!0),ie?Q(P.depthTexture,0):we(P.depthTexture,0);let xe=ne.__webglTexture,K=ke(P),ee=ie?o.TEXTURE_CUBE_MAP_POSITIVE_X+$:o.TEXTURE_2D,me=P.depthTexture.format===zn?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(P.depthTexture.format===Fn)re(P)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,me,ee,xe,0,K):o.framebufferTexture2D(o.FRAMEBUFFER,me,ee,xe,0);else if(P.depthTexture.format===zn)re(P)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,me,ee,xe,0,K):o.framebufferTexture2D(o.FRAMEBUFFER,me,ee,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(D){let P=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){let ie=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ie){let ne=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),P.__depthDisposeCallback=ne}P.__boundDepthTexture=ie}if(D.depthTexture&&!P.__autoAllocateDepthBuffer)if($)for(let ie=0;ie<6;ie++)pe(P.__webglFramebuffer[ie],D,ie);else D.texture.mipmaps.length>0?pe(P.__webglFramebuffer[0],D,0):pe(P.__webglFramebuffer,D,0);else if($){P.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(o.FRAMEBUFFER,P.__webglFramebuffer[ie]),P.__webglDepthbuffer[ie]===void 0)P.__webglDepthbuffer[ie]=o.createRenderbuffer(),te(P.__webglDepthbuffer[ie],D,!1);else{let ne=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ue=P.__webglDepthbuffer[ie];o.bindRenderbuffer(o.RENDERBUFFER,ue),o.framebufferRenderbuffer(o.FRAMEBUFFER,ne,o.RENDERBUFFER,ue)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(o.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(o.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=o.createRenderbuffer(),te(P.__webglDepthbuffer,D,!1);else{let ne=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ue=P.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ue),o.framebufferRenderbuffer(o.FRAMEBUFFER,ne,o.RENDERBUFFER,ue)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function he(D,P,$){let ie=n.get(D);P!==void 0&&v(ie.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&ae(D)}function Ee(D){let P=D.texture,$=n.get(D),ie=n.get(P);D.addEventListener("dispose",F),E(D);let ne=D.textures,ue=D.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(ie.__webglTexture===void 0&&(ie.__webglTexture=o.createTexture()),ie.__version=P.version,s.memory.textures++),ue){$.__webglFramebuffer=[];for(let K=0;K<6;K++)if(P.mipmaps.length>0){$.__webglFramebuffer[K]=[];for(let ee=0;ee<P.mipmaps.length;ee++)$.__webglFramebuffer[K][ee]=o.createFramebuffer()}else $.__webglFramebuffer[K]=o.createFramebuffer()}else{if(P.mipmaps.length>0){$.__webglFramebuffer=[];for(let K=0;K<P.mipmaps.length;K++)$.__webglFramebuffer[K]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(xe)for(let K=0,ee=ne.length;K<ee;K++){let me=n.get(ne[K]);me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture(),s.memory.textures++)}if(D.samples>0&&re(D)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let K=0;K<ne.length;K++){let ee=ne[K];$.__webglColorRenderbuffer[K]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[K]);let me=r.convert(ee.format,ee.colorSpace),Be=r.convert(ee.type),A=O(ee.internalFormat,me,Be,ee.normalized,ee.colorSpace,D.isXRRenderTarget===!0),J=ke(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,J,A,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+K,o.RENDERBUFFER,$.__webglColorRenderbuffer[K])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),te($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ue){t.bindTexture(o.TEXTURE_CUBE_MAP,ie.__webglTexture),ye(o.TEXTURE_CUBE_MAP,P);for(let K=0;K<6;K++)if(P.mipmaps.length>0)for(let ee=0;ee<P.mipmaps.length;ee++)v($.__webglFramebuffer[K][ee],D,P,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee);else v($.__webglFramebuffer[K],D,P,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(P)?m(o.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let K=0,ee=ne.length;K<ee;K++){let me=ne[K],Be=n.get(me),A=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(A=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(A,Be.__webglTexture),ye(A,me),v($.__webglFramebuffer,D,me,o.COLOR_ATTACHMENT0+K,A,0),S(me)&&m(A)}t.unbindTexture()}else{let K=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),ye(K,P),P.mipmaps.length>0)for(let ee=0;ee<P.mipmaps.length;ee++)v($.__webglFramebuffer[ee],D,P,o.COLOR_ATTACHMENT0,K,ee);else v($.__webglFramebuffer,D,P,o.COLOR_ATTACHMENT0,K,0);S(P)?m(K):P.mipmaps.length>0&&o.texParameteri(K,o.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ae(D)}function y(D){let P=D.textures;for(let $=0,ie=P.length;$<ie;$++){let ne=P[$];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let ue=G(D),xe=n.get(ne).__webglTexture;t.bindTexture(ue,xe),m(ue),t.unbindTexture()}}}let Fe=[];function Se(D){if(D.samples>0){if(re(D)===!1){let P=D.textures,$=D.width,ie=D.height,ne=o.COLOR_BUFFER_BIT,ue=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xe=n.get(D),K=P.length>1;if(K)for(let me=0;me<P.length;me++)t.bindFramebuffer(o.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+me,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,xe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+me,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(o.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(o.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<P.length;me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ne|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ne|=o.STENCIL_BUFFER_BIT)),K){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Be=n.get(P[me]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Be,0)}o.blitFramebuffer(0,0,$,ie,0,0,$,ie,ne,o.NEAREST),h===!0&&(Fe.length=0,Fe.push(o.COLOR_ATTACHMENT0+me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Fe.push(ue),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<P.length;me++){t.bindFramebuffer(o.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+me,o.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Be=n.get(P[me]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,xe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+me,o.TEXTURE_2D,Be,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){let P=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[P])}}}function ke(D){return Math.min(i.maxSamples,D.samples)}function re(D){let P=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ht(D){let P=s.render.frame;f.get(D)!==P&&(f.set(D,P),D.update())}function Ce(D,P){let $=D.colorSpace,ie=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Jt&&$!==bn&&(st.getTransfer($)===wt?(ie!==_n||ne!==sn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",$)),P}function Le(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(a.width=D.naturalWidth||D.width,a.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(a.width=D.displayWidth,a.height=D.displayHeight):(a.width=D.width,a.height=D.height),a}this.allocateTextureUnit=Ie,this.resetTextureUnits=Z,this.getTextureUnits=se,this.setTextureUnits=ge,this.setTexture2D=we,this.setTexture2DArray=be,this.setTexture3D=Me,this.setTextureCube=Q,this.rebindTextures=he,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=y,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=v,this.useMultisampledRTT=re,this.dispose=R}function Mx(o,e){function t(n,i=bn){let r,s=st.getTransfer(i);if(n===sn)return o.UNSIGNED_BYTE;if(n===Ia)return o.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Vp)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Lp)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rp)return o.BYTE;if(n===Ip)return o.SHORT;if(n===er)return o.UNSIGNED_SHORT;if(n===Ra)return o.INT;if(n===Dn)return o.UNSIGNED_INT;if(n===en)return o.FLOAT;if(n===Xn)return o.HALF_FLOAT;if(n===Np)return o.ALPHA;if(n===zp)return o.RGB;if(n===_n)return o.RGBA;if(n===Fn)return o.DEPTH_COMPONENT;if(n===zn)return o.DEPTH_STENCIL;if(n===La)return o.RED;if(n===Na)return o.RED_INTEGER;if(n===Xi)return o.RG;if(n===za)return o.RG_INTEGER;if(n===ka)return o.RGBA_INTEGER;if(n===ps||n===hs||n===fs||n===ls)if(s===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ps)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ps)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ls)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===qa||n===Ya||n===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ka||n===Ja||n===e0||n===t0||n===cs||n===n0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Za||n===Ka)return s===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===e0)return r.COMPRESSED_R11_EAC;if(n===t0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cs)return r.COMPRESSED_RG11_EAC;if(n===n0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===i0||n===o0||n===r0||n===s0||n===a0||n===p0||n===h0||n===f0||n===l0||n===c0||n===d0||n===u0||n===w0||n===_0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===i0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===o0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===r0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===s0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===a0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===p0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===h0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===f0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===l0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===c0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===d0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===u0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===w0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_0)return s===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===g0||n===U0||n===x0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===g0)return s===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===U0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===x0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===P0||n===m0||n===ds||n===O0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===P0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===m0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ds)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===O0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}var Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:Bx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends Gn{constructor(e,t){super();let n=this,i=null,r=1,s=null,p="local-floor",h=1,a=null,f=null,l=null,c=null,d=null,u=null,U=typeof XRWebGLBinding<"u",_=new wh,w={},x=t.getContextAttributes(),S=null,m=null,G=[],O=[],g=new Ue,H=null,E=null,X=new Et;X.viewport=new ct;let b=new Et;b.viewport=new ct;let F=[X,b],T=new Ca,B=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let we=G[k];return we===void 0&&(we=new Eo,G[k]=we),we.getTargetRaySpace()},this.getControllerGrip=function(k){let we=G[k];return we===void 0&&(we=new Eo,G[k]=we),we.getGripSpace()},this.getHand=function(k){let we=G[k];return we===void 0&&(we=new Eo,G[k]=we),we.getHandSpace()};function L(k){let we=O.indexOf(k.inputSource);if(we===-1)return;let be=G[we];be!==void 0&&(be.update(k.inputSource,k.frame,a||s),be.dispatchEvent({type:k.type,data:k.inputSource}))}function I(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",j);for(let k=0;k<G.length;k++){let we=O[k];we!==null&&(O[k]=null,G[k].disconnect(we))}B=null,R=null,_.reset();for(let k in w)delete w[k];if(e.setRenderTarget(S),d=null,c=null,l=null,i=null,m=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(H),e.setSize(g.width,g.height,!1),E!==null){let k=E.camera;k.fov=E.fov,k.zoom=E.zoom,k.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){p=k,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||s},this.setReferenceSpace=function(k){a=k},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return l===null&&U&&(l=new XRWebGLBinding(i,t)),l},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",I),i.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(g),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Me=null,Q=null;x.depth&&(Q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=x.stencil?zn:Fn,Me=x.stencil?io:Dn);let ce={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};l=this.getBinding(),c=l.createProjectionLayer(ce),i.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),m=new hn(c.textureWidth,c.textureHeight,{format:_n,type:sn,depthTexture:new pi(c.textureWidth,c.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let be={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new hn(d.framebufferWidth,d.framebufferHeight,{format:_n,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(h),a=null,s=await i.requestReferenceSpace(p),Ie.setContext(i),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(k){for(let we=0;we<k.removed.length;we++){let be=k.removed[we],Me=O.indexOf(be);Me>=0&&(O[Me]=null,G[Me].disconnect(be))}for(let we=0;we<k.added.length;we++){let be=k.added[we],Me=O.indexOf(be);if(Me===-1){for(let ce=0;ce<G.length;ce++)if(ce>=O.length){O.push(be),Me=ce;break}else if(O[ce]===null){O[ce]=be,Me=ce;break}if(Me===-1)break}let Q=G[Me];Q&&Q.connect(be)}}function z(k,we){we===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(we.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let we=k.near,be=k.far;_.texture!==null&&(_.depthNear>0&&(we=_.depthNear),_.depthFar>0&&(be=_.depthFar)),T.near=b.near=X.near=we,T.far=b.far=X.far=be,(B!==T.near||R!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),B=T.near,R=T.far),T.layers.mask=k.layers.mask|6,X.layers.mask=T.layers.mask&-5,b.layers.mask=T.layers.mask&-3;let Me=k.parent,Q=T.cameras;z(T,Me);for(let ce=0;ce<Q.length;ce++)z(Q[ce],Me);T.projectionMatrix.copy(X.projectionMatrix),T.projectionMatrixInverse.copy(X.projectionMatrixInverse),E===null&&k.isPerspectiveCamera&&(E={camera:k,fov:k.fov,zoom:k.zoom}),Z(k,T,Me)};function Z(k,we,be){be===null?k.matrix.copy(we.matrixWorld):(k.matrix.copy(be.matrixWorld),k.matrix.invert(),k.matrix.multiply(we.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(we.projectionMatrix),k.projectionMatrixInverse.copy(we.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Li*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(c===null&&d===null))return h},this.setFoveation=function(k){h=k,c!==null&&(c.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)},this.getCameraTexture=function(k){return w[k]};let se=null;function ge(k,we){if(f=we.getViewerPose(a||s),u=we,f!==null){let be=f.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Me=!1;be.length!==T.cameras.length&&(T.cameras.length=0,Me=!0);for(let Pe=0;Pe<be.length;Pe++){let ye=be[Pe],Ye=null;if(d!==null)Ye=d.getViewport(ye);else{let de=l.getViewSubImage(c,ye);Ye=de.viewport,Pe===0&&(e.setRenderTargetTextures(m,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(m))}let Y=F[Pe];Y===void 0&&(Y=new Et,Y.layers.enable(Pe),Y.viewport=new ct,F[Pe]=Y),Y.matrix.fromArray(ye.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ye.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Pe===0&&(T.matrix.copy(Y.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Me===!0&&T.cameras.push(Y)}let Q=i.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&U){l=n.getBinding();let Pe=l.getDepthInformation(be[0]);Pe&&Pe.isValid&&Pe.texture&&_.init(Pe,i.renderState)}if(Q&&Q.includes("camera-access")&&U){e.state.unbindTexture(),l=n.getBinding();for(let Pe=0;Pe<be.length;Pe++){let ye=be[Pe].camera;if(ye){let Ye=w[ye];Ye||(Ye=new Rr,w[ye]=Ye);let Y=l.getCameraImage(ye);Ye.sourceTexture=Y}}}}for(let be=0;be<G.length;be++){let Me=O[be],Q=G[be];Me!==null&&Q!==void 0&&Q.update(Me,we,a||s)}se&&se(k,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),u=null}let Ie=new Pc;Ie.setAnimationLoop(ge),this.setAnimationLoop=function(k){se=k},this.dispose=function(){}}},Rx=new et,yc=new Je;yc.set(-1,0,0,0,1,0,0,0,1);function Ix(o,e){function t(_,w){_.matrixAutoUpdate===!0&&_.updateMatrix(),w.value.copy(_.matrix)}function n(_,w){w.color.getRGB(_.fogColor.value,nh(o)),w.isFog?(_.fogNear.value=w.near,_.fogFar.value=w.far):w.isFogExp2&&(_.fogDensity.value=w.density)}function i(_,w,x,S,m){w.isNodeMaterial?w.uniformsNeedUpdate=!1:w.isMeshBasicMaterial?r(_,w):w.isMeshLambertMaterial?(r(_,w),w.envMap&&(_.envMapIntensity.value=w.envMapIntensity)):w.isMeshToonMaterial?(r(_,w),l(_,w)):w.isMeshPhongMaterial?(r(_,w),f(_,w),w.envMap&&(_.envMapIntensity.value=w.envMapIntensity)):w.isMeshStandardMaterial?(r(_,w),c(_,w),w.isMeshPhysicalMaterial&&d(_,w,m)):w.isMeshMatcapMaterial?(r(_,w),u(_,w)):w.isMeshDepthMaterial?r(_,w):w.isMeshDistanceMaterial?(r(_,w),U(_,w)):w.isMeshNormalMaterial?r(_,w):w.isLineBasicMaterial?(s(_,w),w.isLineDashedMaterial&&p(_,w)):w.isPointsMaterial?h(_,w,x,S):w.isSpriteMaterial?a(_,w):w.isShadowMaterial?(_.color.value.copy(w.color),_.opacity.value=w.opacity):w.isShaderMaterial&&(w.uniformsNeedUpdate=!1)}function r(_,w){_.opacity.value=w.opacity,w.color&&_.diffuse.value.copy(w.color),w.emissive&&_.emissive.value.copy(w.emissive).multiplyScalar(w.emissiveIntensity),w.map&&(_.map.value=w.map,t(w.map,_.mapTransform)),w.alphaMap&&(_.alphaMap.value=w.alphaMap,t(w.alphaMap,_.alphaMapTransform)),w.bumpMap&&(_.bumpMap.value=w.bumpMap,t(w.bumpMap,_.bumpMapTransform),_.bumpScale.value=w.bumpScale,w.side===Lt&&(_.bumpScale.value*=-1)),w.normalMap&&(_.normalMap.value=w.normalMap,t(w.normalMap,_.normalMapTransform),_.normalScale.value.copy(w.normalScale),w.side===Lt&&_.normalScale.value.negate()),w.displacementMap&&(_.displacementMap.value=w.displacementMap,t(w.displacementMap,_.displacementMapTransform),_.displacementScale.value=w.displacementScale,_.displacementBias.value=w.displacementBias),w.emissiveMap&&(_.emissiveMap.value=w.emissiveMap,t(w.emissiveMap,_.emissiveMapTransform)),w.specularMap&&(_.specularMap.value=w.specularMap,t(w.specularMap,_.specularMapTransform)),w.alphaTest>0&&(_.alphaTest.value=w.alphaTest);let x=e.get(w),S=x.envMap,m=x.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(m)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(yc),_.reflectivity.value=w.reflectivity,_.ior.value=w.ior,_.refractionRatio.value=w.refractionRatio),w.lightMap&&(_.lightMap.value=w.lightMap,_.lightMapIntensity.value=w.lightMapIntensity,t(w.lightMap,_.lightMapTransform)),w.aoMap&&(_.aoMap.value=w.aoMap,_.aoMapIntensity.value=w.aoMapIntensity,t(w.aoMap,_.aoMapTransform))}function s(_,w){_.diffuse.value.copy(w.color),_.opacity.value=w.opacity,w.map&&(_.map.value=w.map,t(w.map,_.mapTransform))}function p(_,w){_.dashSize.value=w.dashSize,_.totalSize.value=w.dashSize+w.gapSize,_.scale.value=w.scale}function h(_,w,x,S){_.diffuse.value.copy(w.color),_.opacity.value=w.opacity,_.size.value=w.size*x,_.scale.value=S*.5,w.map&&(_.map.value=w.map,t(w.map,_.uvTransform)),w.alphaMap&&(_.alphaMap.value=w.alphaMap,t(w.alphaMap,_.alphaMapTransform)),w.alphaTest>0&&(_.alphaTest.value=w.alphaTest)}function a(_,w){_.diffuse.value.copy(w.color),_.opacity.value=w.opacity,_.rotation.value=w.rotation,w.map&&(_.map.value=w.map,t(w.map,_.mapTransform)),w.alphaMap&&(_.alphaMap.value=w.alphaMap,t(w.alphaMap,_.alphaMapTransform)),w.alphaTest>0&&(_.alphaTest.value=w.alphaTest)}function f(_,w){_.specular.value.copy(w.specular),_.shininess.value=Math.max(w.shininess,1e-4)}function l(_,w){w.gradientMap&&(_.gradientMap.value=w.gradientMap)}function c(_,w){_.metalness.value=w.metalness,w.metalnessMap&&(_.metalnessMap.value=w.metalnessMap,t(w.metalnessMap,_.metalnessMapTransform)),_.roughness.value=w.roughness,w.roughnessMap&&(_.roughnessMap.value=w.roughnessMap,t(w.roughnessMap,_.roughnessMapTransform)),w.envMap&&(_.envMapIntensity.value=w.envMapIntensity)}function d(_,w,x){_.ior.value=w.ior,w.diffuseRoughness>0&&(_.diffuseRoughness.value=w.diffuseRoughness,w.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=w.diffuseRoughnessMap,t(w.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),w.sheen>0&&(_.sheenColor.value.copy(w.sheenColor).multiplyScalar(w.sheen),_.sheenRoughness.value=w.sheenRoughness,w.sheenColorMap&&(_.sheenColorMap.value=w.sheenColorMap,t(w.sheenColorMap,_.sheenColorMapTransform)),w.sheenRoughnessMap&&(_.sheenRoughnessMap.value=w.sheenRoughnessMap,t(w.sheenRoughnessMap,_.sheenRoughnessMapTransform))),w.clearcoat>0&&(_.clearcoat.value=w.clearcoat,_.clearcoatRoughness.value=w.clearcoatRoughness,w.clearcoatMap&&(_.clearcoatMap.value=w.clearcoatMap,t(w.clearcoatMap,_.clearcoatMapTransform)),w.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=w.clearcoatRoughnessMap,t(w.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),w.clearcoatNormalMap&&(_.clearcoatNormalMap.value=w.clearcoatNormalMap,t(w.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(w.clearcoatNormalScale),w.side===Lt&&_.clearcoatNormalScale.value.negate())),w.dispersion>0&&(_.dispersion.value=w.dispersion),w.retroreflectivity>0&&(_.retroreflectivity.value=w.retroreflectivity),w.iridescence>0&&(_.iridescence.value=w.iridescence,_.iridescenceIOR.value=w.iridescenceIOR,_.iridescenceThicknessMinimum.value=w.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=w.iridescenceThicknessMaximum,w.iridescenceMap&&(_.iridescenceMap.value=w.iridescenceMap,t(w.iridescenceMap,_.iridescenceMapTransform)),w.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=w.iridescenceThicknessMap,t(w.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),w.transmission>0&&(_.transmission.value=w.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),w.transmissionMap&&(_.transmissionMap.value=w.transmissionMap,t(w.transmissionMap,_.transmissionMapTransform)),_.thickness.value=w.thickness,w.thicknessMap&&(_.thicknessMap.value=w.thicknessMap,t(w.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=w.attenuationDistance,_.attenuationColor.value.copy(w.attenuationColor)),w.anisotropy>0&&(_.anisotropyVector.value.set(w.anisotropy*Math.cos(w.anisotropyRotation),w.anisotropy*Math.sin(w.anisotropyRotation)),w.anisotropyMap&&(_.anisotropyMap.value=w.anisotropyMap,t(w.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=w.specularIntensity,_.specularColor.value.copy(w.specularColor),w.specularColorMap&&(_.specularColorMap.value=w.specularColorMap,t(w.specularColorMap,_.specularColorMapTransform)),w.specularIntensityMap&&(_.specularIntensityMap.value=w.specularIntensityMap,t(w.specularIntensityMap,_.specularIntensityMapTransform))}function u(_,w){w.matcap&&(_.matcap.value=w.matcap)}function U(_,w){let x=e.get(w).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Vx(o,e,t,n){let i={},r={};function s(x,S){let m=S.program;n.uniformBlockBinding(x,m,i[x.id])}function p(x,S){let m=i[x.id];m===void 0&&(u(x),m=h(x),i[x.id]=m,x.addEventListener("dispose",_));let G=S.program;n.updateUBOMapping(x,G);let O=e.render.frame;r[x.id]!==O&&(a(x),r[x.id]=O)}function h(x){let S=o.createBuffer(),m=x.__size,G=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,S),o.bufferData(o.UNIFORM_BUFFER,m,G),o.bindBuffer(o.UNIFORM_BUFFER,null),S}function a(x){let S=i[x.id],m=x.uniforms,G=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,S);for(let O=0,g=m.length;O<g;O++){let H=m[O];if(Array.isArray(H))for(let E=0,X=H.length;E<X;E++)f(H[E],O,E,G);else f(H,O,0,G)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,S,m,G){if(c(x,S,m,G)===!0){let O=x.__offset,g=x.value;if(Array.isArray(g)){let H=0;for(let E=0;E<g.length;E++){let X=g[E],b=U(X,!0);l(X,x.__data,H),H+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else l(g,x.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,x.__data)}}function l(x,S,m){typeof x=="number"||typeof x=="boolean"?S[m]=x:x.isMatrix3?(S[m]=x.elements[0],S[m+1]=x.elements[1],S[m+2]=x.elements[2],S[m+3]=0,S[m+4]=x.elements[3],S[m+5]=x.elements[4],S[m+6]=x.elements[5],S[m+7]=0,S[m+8]=x.elements[6],S[m+9]=x.elements[7],S[m+10]=x.elements[8],S[m+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-m),m):x.toArray(S,m)}function c(x,S,m,G){let O=x.value,g=S+"_"+m;if(Array.isArray(O)){G[g]===void 0&&(G[g]=[]);let H=G[g],E=!1;for(let X=0;X<O.length;X++)d(O[X],H,X)===!0&&(E=!0);return E}return d(O,G,g)}function d(x,S,m){if(S[m]===void 0)return typeof x=="number"||typeof x=="boolean"?S[m]=x:ArrayBuffer.isView(x)?S[m]=x.slice():S[m]=x.clone(),!0;{let G=S[m];if(typeof x=="number"||typeof x=="boolean"){if(G!==x)return S[m]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(G.equals(x)===!1)return G.copy(x),!0}}return!1}function u(x){let S=x.uniforms,m=0,G=16;for(let g=0,H=S.length;g<H;g++){let E=Array.isArray(S[g])?S[g]:[S[g]];for(let X=0,b=E.length;X<b;X++){let F=E[X],T=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(S[g])||Array.isArray(F.value),R=m;for(let I=0,j=T.length;I<j;I++){let z=T[I],Z=U(z,B),se=m%G,ge=se%Z.boundary,Ie=se+ge;m+=ge,Ie!==0&&G-Ie<Z.storage&&(m+=G-Ie),I===0&&(R=m),m+=Z.storage}let L=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new L((m-R)/Float32Array.BYTES_PER_ELEMENT),F.__offset=R}}let O=m%G;return O>0&&(m+=G-O),x.__size=m,x.__cache={},this}function U(x,S){let m={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(m.boundary=4,m.storage=4):x.isVector2?(m.boundary=8,m.storage=8):x.isVector3||x.isColor?(m.boundary=16,m.storage=12):x.isVector4?(m.boundary=16,m.storage=16):x.isMatrix3?(m.boundary=16,m.storage=48):x.isMatrix4?(m.boundary=16,m.storage=64):x.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(m.boundary=16,m.storage=x.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(m.boundary=16,m.storage=Math.ceil(m.storage/16)*16),m}function _(x){let S=x.target;S.removeEventListener("dispose",_),o.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function w(){for(let x in i)o.deleteBuffer(i[x]);i={},r={}}return{bind:s,update:p,dispose:w}}var Lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Nx(){return Qn===null&&(Qn=new $o(Lx,16,16,Xi,Xn),Qn.name="DFG_LUT",Qn.minFilter=vt,Qn.magFilter=vt,Qn.wrapS=dn,Qn.wrapT=dn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var b0=class{constructor(e={}){let{canvas:t=Il(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:p=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:a=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:c=!1,outputBufferType:d=sn}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=s;let U=d,_=new Set([ka,za,Na]),w=new Set([sn,Dn,er,io,Ia,Va]),x=new Uint32Array(4),S=new Int32Array(4),m={textures:[],min:[],max:[],resolution:[],intensity:[]},G=null,O=null,g=[],H=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,b=!1,F=null,T=null,B=null,R=null;this._outputColorSpace=xt;let L=0,I=0,j=null,z=-1,Z=null,se=new ct,ge=new ct,Ie=null,k=new Qe(0),we=0,be=t.width,Me=t.height,Q=1,ce=null,Ae=null,Pe=new ct(0,0,be,Me),ye=new ct(0,0,be,Me),Ye=!1,Y=new Hi,de=new xa,oe=!1,Ge=!1,v=new et,te=new C,pe=new ct,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Ee(){return j===null?Q:1}let y=n;function Fe(W,M){return t.getContext(W,M)}let Se,ke,re,ht,Ce,Le,D,P,$,ie,ne,ue,xe,K,ee,me,Be,A,J,fe,_e,He,De;try{let W={alpha:!0,depth:i,stencil:r,antialias:p,premultipliedAlpha:h,preserveDrawingBuffer:a,powerPreference:f,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),y===null){let M="webgl2";if(y=Fe(M,W),y===null)throw Fe(M)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(W){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),je("WebGLRenderer: "+W.message),W}function Ze(){Se=new tU(y),Se.init(),_e=new Mx(y,Se),ke=new Ng(y,Se,e,_e),re=new Cx(y,Se),ke.reversedDepthBuffer&&c&&re.buffers.depth.setReversed(!0),T=y.createFramebuffer(),B=y.createFramebuffer(),R=y.createFramebuffer(),ht=new oU(y),Ce=new mx,Le=new Fx(y,Se,re,Ce,ke,_e,ht),D=new eU(X),P=new iw(y),He=new Vg(y,P),$=new nU(y,P,ht,He),ie=new sU(y,$,P,He,ht),A=new rU(y,ke,Le),ee=new zg(Ce),ne=new Px(X,D,Se,ke,He,ee),ue=new Ix(X,Ce),xe=new Wx,K=new bx(Se),Be=new Ig(X,D,re,ie,u,h),me=new vx(X,ie,ke),De=new Vx(y,ht,ke,re),J=new Lg(y,Se,ht),fe=new iU(y,Se,ht),ht.programs=ne.programs,X.capabilities=ke,X.extensions=Se,X.properties=Ce,X.renderLists=xe,X.shadowMap=me,X.state=re,X.info=ht}U!==sn&&(E=new pU(U,t.width,t.height,p,i,r));let le=new _h(X,y);this.xr=le,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let W=Se.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=Se.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(W){W===void 0||W===Q||(Q=W,this.setSize(be,Me,!1))},this.getSize=function(W){return W.set(be,Me)},this.setSize=function(W,M,q=!0){if(le.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}be=W,Me=M,t.width=Math.floor(W*Q),t.height=Math.floor(M*Q),q===!0&&(t.style.width=W+"px",t.style.height=M+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,W,M)},this.getDrawingBufferSize=function(W){return W.set(be*Q,Me*Q).floor()},this.setDrawingBufferSize=function(W,M,q){be=W,Me=M,Q=q,t.width=Math.floor(W*q),t.height=Math.floor(M*q),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,W,M)},this.setEffects=function(W){if(U===sn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(W){for(let M=0;M<W.length;M++)if(W[M].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(W||[])},this.getCurrentViewport=function(W){return W.copy(se)},this.getViewport=function(W){return W.copy(Pe)},this.setViewport=function(W,M,q,V){W.isVector4?Pe.set(W.x,W.y,W.z,W.w):Pe.set(W,M,q,V),re.viewport(se.copy(Pe).multiplyScalar(Ee()).round())},this.getScissor=function(W){return W.copy(ye)},this.setScissor=function(W,M,q,V){W.isVector4?ye.set(W.x,W.y,W.z,W.w):ye.set(W,M,q,V),re.scissor(ge.copy(ye).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(W){re.setScissorTest(Ye=W)},this.setOpaqueSort=function(W){ce=W},this.setTransparentSort=function(W){Ae=W},this.getClearColor=function(W){return W.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(W=!0,M=!0,q=!0){let V=0;if(W){let N=!1;if(j!==null){let Oe=j.texture.format;N=_.has(Oe)}if(N){let Oe=j.texture.type,$e=w.has(Oe),We=Be.getClearColor(),ve=Be.getClearAlpha(),qe=We.r,Ke=We.g,ft=We.b;$e?(x[0]=qe,x[1]=Ke,x[2]=ft,x[3]=ve,y.clearBufferuiv(y.COLOR,0,x)):(S[0]=qe,S[1]=Ke,S[2]=ft,S[3]=ve,y.clearBufferiv(y.COLOR,0,S))}else V|=y.COLOR_BUFFER_BIT}M&&(V|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&y.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(W){W.setRenderer(this),F=W},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),E!==null&&E.dispose(),Be.dispose(),xe.dispose(),K.dispose(),Le.dispose(),Ce.dispose(),D.dispose(),ie.dispose(),$.dispose(),He.dispose(),De.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",Jh),le.removeEventListener("sessionend",ef),Ti.stop()};function tt(W){W.preventDefault(),br("WebGLRenderer: Context Lost."),b=!0}function Ne(){br("WebGLRenderer: Context Restored."),b=!1;let W=ht.autoReset,M=me.enabled,q=me.autoUpdate,V=me.needsUpdate,N=me.type;Ze(),ht.autoReset=W,me.enabled=M,me.autoUpdate=q,me.needsUpdate=V,me.type=N}function Xe(W){je("WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function it(W){let M=W.target;M.removeEventListener("dispose",it),yt(M)}function yt(W){Un(W),Ce.remove(W)}function Un(W){let M=Ce.get(W).programs;M!==void 0&&(M.forEach(function(q){ne.releaseProgram(q)}),(W.isShaderMaterial||W.isNodeMaterial)&&ne.releaseShaderCache(W))}this.renderBufferDirect=function(W,M,q,V,N,Oe){M===null&&(M=ae);let $e=N.isMesh&&N.matrixWorld.determinantAffine()<0,We=Od(W,M,q,V,N);re.setMaterial(V,$e);let ve=q.index,qe=1;if(V.wireframe===!0){if(ve=$.getWireframeAttribute(q),ve===void 0)return;qe=2}let Ke=q.drawRange,ft=q.attributes.position,Ve=Ke.start*qe,pt=(Ke.start+Ke.count)*qe;Oe!==null&&(Ve=Math.max(Ve,Oe.start*qe),pt=Math.min(pt,(Oe.start+Oe.count)*qe)),ve!==null?(Ve=Math.max(Ve,0),pt=Math.min(pt,ve.count)):ft!=null&&(Ve=Math.max(Ve,0),pt=Math.min(pt,ft.count));let Dt=pt-Ve;if(Dt<0||Dt===1/0)return;He.setup(N,V,We,q,ve);let Pt,Ut=J;if(ve!==null&&(Pt=P.get(ve),Ut=fe,Ut.setIndex(Pt)),N.isMesh)V.wireframe===!0?(re.setLineWidth(V.wireframeLinewidth*Ee()),Ut.setMode(y.LINES)):Ut.setMode(y.TRIANGLES);else if(N.isLine){let Nt=V.linewidth;Nt===void 0&&(Nt=1),re.setLineWidth(Nt*Ee()),N.isLineSegments?Ut.setMode(y.LINES):N.isLineLoop?Ut.setMode(y.LINE_LOOP):Ut.setMode(y.LINE_STRIP)}else N.isPoints?Ut.setMode(y.POINTS):N.isSprite&&Ut.setMode(y.TRIANGLES);if(N.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ut.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Nt=N._multiDrawStarts,Re=N._multiDrawCounts,Zt=N._multiDrawCount,ut=ve?P.get(ve).bytesPerElement:1,Ai=Ce.get(V).currentProgram.getUniforms();for(let zt=0;zt<Zt;zt++)Ai.setValue(y,"_gl_DrawID",zt),Ut.render(Nt[zt]/ut,Re[zt])}else if(N.isInstancedMesh)Ut.renderInstances(Ve,Dt,N.count);else if(q.isInstancedBufferGeometry){let Nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Re=Math.min(q.instanceCount,Nt);Ut.renderInstances(Ve,Dt,Re)}else Ut.render(Ve,Dt)};function Kh(W,M,q,V){F!==null&&W.isNodeMaterial&&F.setObject(V,W),oe===!0&&ee.setState(W,q,!1),W.transparent===!0&&W.side===rn&&W.forceSinglePass===!1?(W.side=Lt,W.needsUpdate=!0,lr(W,M,V),W.side=Vn,W.needsUpdate=!0,lr(W,M,V),W.side=rn):lr(W,M,V)}this.compile=function(W,M,q=null){q===null&&(q=W),F!==null&&F.renderStart(W,M,q),O=K.get(q),O.init(M),H.push(O),q.traverseVisible(function(N){N.isLight&&N.layers.test(M.layers)&&(O.pushLight(N),N.castShadow&&O.pushShadow(N))}),W!==q&&W.traverseVisible(function(N){N.isLight&&N.layers.test(M.layers)&&(O.pushLight(N),N.castShadow&&O.pushShadow(N))}),O.setupLights(),F!==null&&F.updateLights(O.state.lightsArray),Ge=this.localClippingEnabled,oe=ee.init(this.clippingPlanes,Ge),oe===!0&&ee.setGlobalState(this.clippingPlanes,M),F!==null&&me.render(O.state.shadowsArray,q,M);let V=new Set;return W.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let Oe=N.material;if(Oe)if(Array.isArray(Oe))for(let $e=0;$e<Oe.length;$e++){let We=Oe[$e];Kh(We,q,M,N),V.add(We)}else Kh(Oe,q,M,N),V.add(Oe)}),O=H.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(W,M,q=null){let V=this.compile(W,M,q);return new Promise(N=>{function Oe(){if(V.forEach(function($e){let ve=Ce.get($e).currentProgram;(ve===void 0||ve.isReady())&&V.delete($e)}),V.size===0){N(W);return}setTimeout(Oe,10)}Se.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let M0=null;function Pd(W){M0&&M0(W)}function Jh(){Ti.stop()}function ef(){Ti.start()}let Ti=new Pc;Ti.setAnimationLoop(Pd),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(W){M0=W,le.setAnimationLoop(W),W===null?Ti.stop():Ti.start()},le.addEventListener("sessionstart",Jh),le.addEventListener("sessionend",ef),this.render=function(W,M){if(M!==void 0&&M.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;F!==null&&F.renderStart(W,M);let q=le.enabled===!0&&le.isPresenting===!0,V=E!==null&&(j===null||q)&&E.begin(X,j);if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(M),M=le.getCamera()),W.isScene===!0&&W.onBeforeRender(X,W,M,j),O=K.get(W,H.length),O.init(M),O.state.textureUnits=Le.getTextureUnits(),H.push(O),v.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),M.isArrayCamera?de.setFromArrayCamera(M):Y.setFromProjectionMatrix(v,un,M.reversedDepth),Ge=this.localClippingEnabled,oe=ee.init(this.clippingPlanes,Ge),G=xe.get(W,g.length),G.init(),g.push(G),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let $e=X.xr.getDepthSensingMesh();$e!==null&&B0($e,M,-1/0,X.sortObjects)}B0(W,M,0,X.sortObjects),G.finish(),F!==null&&F.updateLights(O.state.lightsArray),X.sortObjects===!0&&G.sort(ce,Ae),he=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,he&&Be.addToRenderList(G,W),this.info.autoReset===!0&&this.info.reset(),oe===!0&&ee.beginShadows();let N=O.state.shadowsArray;if(me.render(N,W,M),oe===!0&&ee.endShadows(),(V&&E.hasRenderPass())===!1){let $e=G.opaque,We=G.transmissive;if(O.setupLights(),M.isArrayCamera){let ve=M.cameras;if(We.length>0)for(let qe=0,Ke=ve.length;qe<Ke;qe++){let ft=ve[qe];nf($e,We,W,ft)}he&&Be.render(W);for(let qe=0,Ke=ve.length;qe<Ke;qe++){let ft=ve[qe];tf(G,W,ft,ft.viewport)}}else We.length>0&&nf($e,We,W,M),he&&Be.render(W),tf(G,W,M)}j!==null&&I===0&&(Le.updateMultisampleRenderTarget(j),Le.updateRenderTargetMipmap(j)),V&&E.end(X),W.isScene===!0&&W.onAfterRender(X,W,M),He.resetDefaultState(),z=-1,Z=null,H.pop(),H.length>0?(O=H[H.length-1],Le.setTextureUnits(O.state.textureUnits),oe===!0&&ee.setGlobalState(X.clippingPlanes,O.state.camera)):O=null,g.pop(),g.length>0?G=g[g.length-1]:G=null,F!==null&&F.renderEnd()};function B0(W,M,q,V){if(W.visible===!1)return;if(W.layers.test(M.layers)){if(W.isGroup)q=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(M);else if(W.isLight)O.pushLight(W),W.castShadow&&O.pushShadow(W);else if(W.isSprite){let $e=M.isArrayCamera?de:Y;if(!W.frustumCulled||W.intersectsFrustum($e)){V&&pe.setFromMatrixPosition(W.matrixWorld).applyMatrix4(v);let We=ie.update(W),ve=W.material;ve.visible&&G.push(W,We,ve,q,pe.z,null,M)}}else if(W.isMesh||W.isLine||W.isPoints){let $e=M.isArrayCamera?de:Y;if(!W.frustumCulled||W.intersectsFrustum($e)){let We=ie.update(W),ve=W.material;if(V&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),pe.copy(W.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),pe.copy(We.boundingSphere.center)),pe.applyMatrix4(W.matrixWorld).applyMatrix4(v)),Array.isArray(ve)){let qe=We.groups;for(let Ke=0,ft=qe.length;Ke<ft;Ke++){let Ve=qe[Ke],pt=ve[Ve.materialIndex];pt&&pt.visible&&G.push(W,We,pt,q,pe.z,Ve,M)}}else ve.visible&&G.push(W,We,ve,q,pe.z,null,M)}}}let Oe=W.children;for(let $e=0,We=Oe.length;$e<We;$e++)B0(Oe[$e],M,q,V)}function tf(W,M,q,V){let{opaque:N,transmissive:Oe,transparent:$e}=W;O.setupLightsView(q),oe===!0&&ee.setGlobalState(X.clippingPlanes,q),V&&re.viewport(se.copy(V)),N.length>0&&Ds(N,M,q),Oe.length>0&&Ds(Oe,M,q),$e.length>0&&Ds($e,M,q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function nf(W,M,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[V.id]===void 0){let Ve=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:Ve?Xn:sn,minFilter:Nn,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Oe=O.state.transmissionRenderTarget[V.id],$e=V.viewport||se;Oe.setSize($e.z*X.transmissionResolutionScale,$e.w*X.transmissionResolutionScale);let We=X.getRenderTarget(),ve=X.getActiveCubeFace(),qe=X.getActiveMipmapLevel();X.setRenderTarget(Oe),X.getClearColor(k),we=X.getClearAlpha(),we<1&&X.setClearColor(16777215,.5),X.clear(),he&&Be.render(q);let Ke=X.toneMapping;X.toneMapping=Ln;let ft=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),O.setupLightsView(V),oe===!0&&ee.setGlobalState(X.clippingPlanes,V),Ds(W,q,V),Le.updateMultisampleRenderTarget(Oe),Le.updateRenderTargetMipmap(Oe),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let pt=0,Dt=M.length;pt<Dt;pt++){let Pt=M[pt],{object:Ut,geometry:Nt,material:Re,group:Zt}=Pt;if(Re.side===rn&&Ut.layers.test(V.layers)){let ut=Re.side;Re.side=Lt,Re.needsUpdate=!0,of(Ut,q,V,Nt,Re,Zt),Re.side=ut,Re.needsUpdate=!0,Ve=!0}}Ve===!0&&(Le.updateMultisampleRenderTarget(Oe),Le.updateRenderTargetMipmap(Oe))}X.setRenderTarget(We,ve,qe),X.setClearColor(k,we),ft!==void 0&&(V.viewport=ft),X.toneMapping=Ke}function Ds(W,M,q){let V=M.isScene===!0?M.overrideMaterial:null;for(let N=0,Oe=W.length;N<Oe;N++){let $e=W[N],{object:We,geometry:ve,group:qe}=$e,Ke=$e.material;Ke.allowOverride===!0&&V!==null&&(Ke=V),We.layers.test(q.layers)&&of(We,M,q,ve,Ke,qe)}}function of(W,M,q,V,N,Oe){F!==null&&N.isNodeMaterial&&F.setObject(W,N),W.onBeforeRender(X,M,q,V,N,Oe),W.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),N.onBeforeRender(X,M,q,V,W,Oe),N.transparent===!0&&N.side===rn&&N.forceSinglePass===!1?(N.side=Lt,N.needsUpdate=!0,X.renderBufferDirect(q,M,V,N,W,Oe),N.side=Vn,N.needsUpdate=!0,X.renderBufferDirect(q,M,V,N,W,Oe),N.side=rn):X.renderBufferDirect(q,M,V,N,W,Oe),W.onAfterRender(X,M,q,V,N,Oe)}function rf(W){let M=0;for(let q of W)q.texture!==null&&M++;return M}function lr(W,M,q){M.isScene!==!0&&(M=ae);let V=Ce.get(W),N=O.state.lights,Oe=O.state.shadowsArray,$e=N.state.version,We=ne.getParameters(W,N.state,Oe,M,q,O.state.lightProbeGridArray),ve=ne.getProgramCacheKey(We),qe=V.programs;V.environment=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?M.environment:null,V.fog=M.fog;let Ke=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap;V.envMap=D.get(W.envMap||V.environment,Ke),V.envMapRotation=V.environment!==null&&W.envMap===null?M.environmentRotation:W.envMapRotation,qe===void 0&&(W.addEventListener("dispose",it),qe=new Map,V.programs=qe,V.programVariants=new Map);let ft=qe.get(ve);if(ft!==void 0){if(V.currentProgram===ft&&V.lightsStateVersion===$e)return af(W,We),ft}else We.uniforms=ne.getUniforms(W),F!==null&&W.isNodeMaterial&&F.build(W,q,We),W.onBeforeCompile(We,X),ft=ne.acquireProgram(We,ve),qe.set(ve,ft),V.uniforms=We.uniforms;let Ve=V.uniforms;return(!W.isShaderMaterial&&!W.isRawShaderMaterial||W.clipping===!0)&&(Ve.clippingPlanes=ee.uniform),af(W,We),V.needsLights=Hd(W),V.lightsStateVersion=$e,V.needsLights&&(Ve.ambientLightColor.value=N.state.ambient,Ve.sunLights.value=N.state.sun,Ve.sunLightShadows.value=N.state.sunShadow,Ve.directionalLights.value=N.state.directional,Ve.directionalLightShadows.value=N.state.directionalShadow,Ve.spotLights.value=N.state.spot,Ve.spotLightShadows.value=N.state.spotShadow,Ve.rectAreaLights.value=N.state.rectArea,Ve.ltc_1.value=N.state.rectAreaLTC1,Ve.ltc_2.value=N.state.rectAreaLTC2,Ve.pointLights.value=N.state.point,Ve.pointLightShadows.value=N.state.pointShadow,Ve.hemisphereLights.value=N.state.hemi,Ve.sunShadowMatrix.value=N.state.sunShadowMatrix,Ve.sunShadowCascade.value=N.state.sunShadowCascade,Ve.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ve.spotLightMatrix.value=N.state.spotLightMatrix,Ve.spotLightMap.value=N.state.spotLightMap,Ve.pointShadowMatrix.value=N.state.pointShadowMatrix),V.numLightProbeGrids=rf(O.state.lightProbeGridArray),V.currentProgram=ft,V.uniformsList=null,ft}function md(W,M,q,V,N){let Oe=Ce.get(W),$e=Oe.currentProgram.id+","+V+","+N,We=Oe.programVariants.get($e);return We===void 0?(We=lr(W,M,q),Oe.programVariants.set($e,We)):(Oe.currentProgram=We,Oe.uniformsList=null,Oe.outputColorSpace=V,Oe.toneMapping=N),We}function sf(W){if(W.uniformsList===null){let M=W.currentProgram.getUniforms();W.uniformsList=nr.seqWithValue(M.seq,W.uniforms)}return W.uniformsList}function af(W,M){let q=Ce.get(W);q.outputColorSpace=M.outputColorSpace,q.batching=M.batching,q.batchingColor=M.batchingColor,q.instancing=M.instancing,q.instancingColor=M.instancingColor,q.instancingMorph=M.instancingMorph,q.skinning=M.skinning,q.morphTargets=M.morphTargets,q.morphNormals=M.morphNormals,q.morphColors=M.morphColors,q.morphTargetsCount=M.morphTargetsCount,q.numClippingPlanes=M.numClippingPlanes,q.numIntersection=M.numClipIntersection,q.vertexAlphas=M.vertexAlphas,q.vertexTangents=M.vertexTangents,q.toneMapping=M.toneMapping}function Od(W,M,q,V,N){M.isScene!==!0&&(M=ae),Le.resetTextureUnits();let Oe=M.fog,$e=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?M.environment:null,We=j===null?X.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:st.workingColorSpace,ve=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,qe=D.get(V.envMap||$e,ve),Ke=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ft=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ve=!!q.morphAttributes.position,pt=!!q.morphAttributes.normal,Dt=!!q.morphAttributes.color,Pt=Ln;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pt=X.toneMapping);let Ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Nt=Ut!==void 0?Ut.length:0,Re=Ce.get(V),Zt=O.state.lights;if(oe===!0&&(Ge===!0||W!==Z)){let Wt=W===Z&&V.id===z;ee.setState(V,W,Wt)}let ut=!1,Ai=!1;V.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Zt.state.version||N.isBatchedMesh&&Re.batching===!1||!N.isBatchedMesh&&Re.batching===!0||N.isBatchedMesh&&Re.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&Re.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&Re.instancing===!1||!N.isInstancedMesh&&Re.instancing===!0||N.isSkinnedMesh&&Re.skinning===!1||!N.isSkinnedMesh&&Re.skinning===!0||N.isInstancedMesh&&Re.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Re.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Re.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Re.instancingMorph===!1&&N.morphTexture!==null||Re.envMap!==qe||V.fog===!0&&Re.fog!==Oe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ee.numPlanes||Re.numIntersection!==ee.numIntersection)||Re.vertexAlphas!==Ke||Re.vertexTangents!==ft||Re.morphTargets!==Ve||Re.morphNormals!==pt||Re.morphColors!==Dt||Re.morphTargetsCount!==Nt||Re.numLightProbeGrids!==rf(O.state.lightProbeGridArray)?ut=!0:(Re.outputColorSpace!==We||Re.toneMapping!==Pt)&&(Ai=!0):(ut=!0,Re.__version=V.version);let zt=Re.currentProgram;(ut===!0||Ai===!0)&&(zt=Ai===!0?md(V,M,N,We,Pt):lr(V,M,N),F&&V.isNodeMaterial&&F.onUpdateProgram(V,zt,Re));let Xs=!1,gi=!1,Ei=!1,lt=zt.getUniforms(),$t=Re.uniforms;if(re.useProgram(zt.program)&&(Xs=!0,gi=!0,Ei=!0),V.id!==z&&(z=V.id,gi=!0),Xs||Z!==W){re.buffers.depth.getReversed()&&W.reversedDepth!==!0&&(W._reversedDepth=!0,W.updateProjectionMatrix()),lt.setValue(y,"projectionMatrix",W.projectionMatrix),lt.setValue(y,"viewMatrix",W.matrixWorldInverse);let At=lt.map.cameraPosition;At!==void 0&&At.setValue(y,te.setFromMatrixPosition(W.matrixWorld)),ke.logarithmicDepthBuffer&&lt.setValue(y,"logDepthBufFC",2/(Math.log(W.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&lt.setValue(y,"isOrthographic",W.isOrthographicCamera===!0),Z!==W&&(Z=W,gi=!0,Ei=!0)}if(Re.needsLights&&(Zt.state.sunShadowMap.length>0&&lt.setValue(y,"sunShadowMap",Zt.state.sunShadowMap,Le),Zt.state.directionalShadowMap.length>0&&lt.setValue(y,"directionalShadowMap",Zt.state.directionalShadowMap,Le),Zt.state.spotShadowMap.length>0&&lt.setValue(y,"spotShadowMap",Zt.state.spotShadowMap,Le),Zt.state.pointShadowMap.length>0&&lt.setValue(y,"pointShadowMap",Zt.state.pointShadowMap,Le)),N.isSkinnedMesh){lt.setOptional(y,N,"bindMatrix"),lt.setOptional(y,N,"bindMatrixInverse");let Wt=N.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),lt.setValue(y,"boneTexture",Wt.boneTexture,Le))}N.isBatchedMesh&&(lt.setOptional(y,N,"batchingTexture"),lt.setValue(y,"batchingTexture",N._matricesTexture,Le),lt.setOptional(y,N,"batchingIdTexture"),lt.setValue(y,"batchingIdTexture",N._indirectTexture,Le),lt.setOptional(y,N,"batchingColorTexture"),N._colorsTexture!==null&&lt.setValue(y,"batchingColorTexture",N._colorsTexture,Le));let xn=q.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&A.update(N,q,zt),(gi||Re.receiveShadow!==N.receiveShadow)&&(Re.receiveShadow=N.receiveShadow,lt.setValue(y,"receiveShadow",N.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&M.environment!==null&&($t.envMapIntensity.value=M.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=Nx()),gi){if(lt.setValue(y,"toneMappingExposure",X.toneMappingExposure),Re.needsLights&&Wd($t,Ei),Oe&&V.fog===!0&&ue.refreshFogUniforms($t,Oe),ue.refreshMaterialUniforms($t,V,Q,Me,O.state.transmissionRenderTarget[W.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Wt=m,At=0;for(let Tn of O.state.lightProbeGridArray)Tn.texture!==null&&(Wt.textures[At]=Tn.texture,Wt.min[At]=Tn.boundingBox.min,Wt.max[At]=Tn.boundingBox.max,Wt.resolution[At]=Tn.resolution,Wt.intensity[At]=Tn.intensity,At++);for(let Tn in Wt)Wt[Tn].length=At;$t.probesSH.value=Wt.textures,$t.probesMin.value=Wt.min,$t.probesMax.value=Wt.max,$t.probesResolution.value=Wt.resolution,$t.probesIntensity.value=Wt.intensity}nr.upload(y,sf(Re),$t,Le)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(nr.upload(y,sf(Re),$t,Le),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&lt.setValue(y,"center",N.center),lt.setValue(y,"modelViewMatrix",N.modelViewMatrix),lt.setValue(y,"normalMatrix",N.normalMatrix),lt.setValue(y,"modelMatrix",N.matrixWorld),V.uniformsGroups!==void 0){let Wt=V.uniformsGroups;for(let At=0,Tn=Wt.length;At<Tn;At++){let hf=Wt[At];De.update(hf,zt),De.bind(hf,zt)}}return zt}function Wd(W,M){W.ambientLightColor.needsUpdate=M,W.sunLights.needsUpdate=M,W.sunLightShadows.needsUpdate=M,W.directionalLights.needsUpdate=M,W.directionalLightShadows.needsUpdate=M,W.pointLights.needsUpdate=M,W.pointLightShadows.needsUpdate=M,W.spotLights.needsUpdate=M,W.spotLightShadows.needsUpdate=M,W.rectAreaLights.needsUpdate=M,W.hemisphereLights.needsUpdate=M}function Hd(W){return W.isMeshLambertMaterial||W.isMeshToonMaterial||W.isMeshPhongMaterial||W.isMeshStandardMaterial||W.isShadowMaterial||W.isShaderMaterial&&W.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(W,M,q){let V=Ce.get(W);V.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ce.get(W.texture).__webglTexture=M,Ce.get(W.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,M){let q=Ce.get(W);q.__webglFramebuffer=M,q.__useDefaultFramebuffer=M===void 0},this.setRenderTarget=function(W,M=0,q=0){j=W,L=M,I=q;let V=null,N=!1,Oe=!1;if(W){let We=Ce.get(W);if(We.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(y.FRAMEBUFFER,We.__webglFramebuffer),se.copy(W.viewport),ge.copy(W.scissor),Ie=W.scissorTest,re.viewport(se),re.scissor(ge),re.setScissorTest(Ie),z=-1;return}else if(We.__webglFramebuffer===void 0)Le.setupRenderTarget(W);else if(We.__hasExternalTextures)Le.rebindTextures(W,Ce.get(W.texture).__webglTexture,Ce.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){let Ke=W.depthTexture;if(We.__boundDepthTexture!==Ke){if(Ke!==null&&Ce.has(Ke)&&(W.width!==Ke.image.width||W.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(W)}}let ve=W.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Oe=!0);let qe=Ce.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(Array.isArray(qe[M])?V=qe[M][q]:V=qe[M],N=!0):W.samples>0&&Le.useMultisampledRTT(W)===!1?V=Ce.get(W).__webglMultisampledFramebuffer:Array.isArray(qe)?V=qe[q]:V=qe,se.copy(W.viewport),ge.copy(W.scissor),Ie=W.scissorTest}else se.copy(Pe).multiplyScalar(Q).round(),ge.copy(ye).multiplyScalar(Q).round(),Ie=Ye;if(q!==0&&(V=T),re.bindFramebuffer(y.FRAMEBUFFER,V)&&re.drawBuffers(W,V),re.viewport(se),re.scissor(ge),re.setScissorTest(Ie),N){let We=Ce.get(W.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+M,We.__webglTexture,q)}else if(Oe){let We=M;for(let ve=0;ve<W.textures.length;ve++){let qe=Ce.get(W.textures[ve]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+ve,qe.__webglTexture,q,We)}}else if(W!==null&&q!==0){let We=Ce.get(W.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,We.__webglTexture,q)}z=-1};function pf(W){let M=Ce.get(W);return(M.__readFormat!==W.format||M.__readType!==W.type)&&(M.__readFormat=W.format,M.__readType=W.type,M.__formatReadable=ke.textureFormatReadable(W.format),M.__typeReadable=ke.textureTypeReadable(W.type)),M}this.readRenderTargetPixels=function(W,M,q,V,N,Oe,$e,We=0){if(!(W&&W.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ce.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&$e!==void 0&&(ve=ve[$e]),Array.isArray(ve)&&(ve=ve[0]),ve){let qe=re.getBoundFramebuffer(y.READ_FRAMEBUFFER);re.bindFramebuffer(y.READ_FRAMEBUFFER,ve);try{let Ke=W.textures[We],ft=Ke.format,Ve=Ke.type;W.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+We);let pt=pf(Ke);if(pt.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=W.width-V&&q>=0&&q<=W.height-N&&y.readPixels(M,q,V,N,_e.convert(ft),_e.convert(Ve),Oe)}finally{re.bindFramebuffer(y.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(W,M,q,V,N,Oe,$e,We=0){if(!(W&&W.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ce.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&$e!==void 0&&(ve=ve[$e]),Array.isArray(ve)&&(ve=ve[0]),ve)if(M>=0&&M<=W.width-V&&q>=0&&q<=W.height-N){let qe=re.getBoundFramebuffer(y.READ_FRAMEBUFFER);re.bindFramebuffer(y.READ_FRAMEBUFFER,ve);let Ke=W.textures[We],ft=Ke.format,Ve=Ke.type;W.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+We);let pt=pf(Ke);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Dt),y.bufferData(y.PIXEL_PACK_BUFFER,Oe.byteLength,y.STREAM_READ),y.readPixels(M,q,V,N,_e.convert(ft),_e.convert(Ve),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(y.READ_FRAMEBUFFER,qe);let Pt=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Ll(y,Pt,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Dt),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,Oe),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(Dt),y.deleteSync(Pt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(W,M=null,q=0){let V=Math.pow(2,-q),N=Math.floor(W.image.width*V),Oe=Math.floor(W.image.height*V),$e=M!==null?M.x:0,We=M!==null?M.y:0;Le.setTexture2D(W,0),re.activeTexture(y.TEXTURE0),y.copyTexSubImage2D(y.TEXTURE_2D,q,0,0,$e,We,N,Oe),re.unbindTexture()},this.copyTextureToTexture=function(W,M,q=null,V=null,N=0,Oe=0){let $e,We,ve,qe,Ke,ft,Ve,pt,Dt,Pt=W.isCompressedTexture?W.mipmaps[Oe]:W.image;if(q!==null)$e=q.max.x-q.min.x,We=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,qe=q.min.x,Ke=q.min.y,ft=q.isBox3?q.min.z:0;else{let lt=Math.pow(2,-N);$e=Math.floor(W.width*lt),We=Math.floor(W.height*lt),W.isDataArrayTexture?ve=Pt.depth:W.isData3DTexture?ve=Math.floor(Pt.depth*lt):ve=1,qe=0,Ke=0,ft=0}V!==null?(Ve=V.x,pt=V.y,Dt=V.z):(Ve=0,pt=0,Dt=0);let Ut=_e.convert(M.format),Nt=_e.convert(M.type),Re;M.isData3DTexture?(Le.setTexture3D(M,0),Re=y.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(Le.setTexture2DArray(M,0),Re=y.TEXTURE_2D_ARRAY):(Le.setTexture2D(M,0),Re=y.TEXTURE_2D),re.activeTexture(y.TEXTURE0),re.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,M.flipY),re.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),re.pixelStorei(y.UNPACK_ALIGNMENT,M.unpackAlignment);let Zt=re.getParameter(y.UNPACK_ROW_LENGTH),ut=re.getParameter(y.UNPACK_IMAGE_HEIGHT),Ai=re.getParameter(y.UNPACK_SKIP_PIXELS),zt=re.getParameter(y.UNPACK_SKIP_ROWS),Xs=re.getParameter(y.UNPACK_SKIP_IMAGES);re.pixelStorei(y.UNPACK_ROW_LENGTH,Pt.width),re.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Pt.height),re.pixelStorei(y.UNPACK_SKIP_PIXELS,qe),re.pixelStorei(y.UNPACK_SKIP_ROWS,Ke),re.pixelStorei(y.UNPACK_SKIP_IMAGES,ft);let gi=W.isDataArrayTexture||W.isData3DTexture,Ei=M.isDataArrayTexture||M.isData3DTexture;if(W.isDepthTexture){let lt=Ce.get(W),$t=Ce.get(M),xn=Ce.get(lt.__renderTarget),Wt=Ce.get($t.__renderTarget);re.bindFramebuffer(y.READ_FRAMEBUFFER,xn.__webglFramebuffer),re.bindFramebuffer(y.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let At=0;At<ve;At++)gi&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Ce.get(W).__webglTexture,N,ft+At),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Ce.get(M).__webglTexture,Oe,Dt+At)),y.blitFramebuffer(qe,Ke,qe+$e,Ke+We,Ve,pt,Ve+$e,pt+We,y.DEPTH_BUFFER_BIT,y.NEAREST);re.bindFramebuffer(y.READ_FRAMEBUFFER,null),re.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(N!==0||W.isRenderTargetTexture||Ce.has(W)){let lt=Ce.get(W),$t=Ce.get(M);re.bindFramebuffer(y.READ_FRAMEBUFFER,B),re.bindFramebuffer(y.DRAW_FRAMEBUFFER,R);for(let xn=0;xn<ve;xn++)gi?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,lt.__webglTexture,N,ft+xn):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,lt.__webglTexture,N),Ei?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,$t.__webglTexture,Oe,Dt+xn):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,$t.__webglTexture,Oe),N!==0?y.blitFramebuffer(qe,Ke,qe+$e,Ke+We,Ve,pt,Ve+$e,pt+We,y.COLOR_BUFFER_BIT,y.NEAREST):Ei?y.copyTexSubImage3D(Re,Oe,Ve,pt,Dt+xn,qe,Ke,$e,We):y.copyTexSubImage2D(Re,Oe,Ve,pt,qe,Ke,$e,We);re.bindFramebuffer(y.READ_FRAMEBUFFER,null),re.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Ei?W.isDataTexture||W.isData3DTexture?y.texSubImage3D(Re,Oe,Ve,pt,Dt,$e,We,ve,Ut,Nt,Pt.data):M.isCompressedArrayTexture?y.compressedTexSubImage3D(Re,Oe,Ve,pt,Dt,Pt.width,Pt.height,ve,Ut,Pt.data):y.texSubImage3D(Re,Oe,Ve,pt,Dt,$e,We,ve,Ut,Nt,Pt):W.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,Oe,Ve,pt,$e,We,Ut,Nt,Pt.data):W.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,Oe,Ve,pt,Pt.width,Pt.height,Ut,Pt.data):y.texSubImage2D(y.TEXTURE_2D,Oe,Ve,pt,$e,We,Ut,Nt,Pt);re.pixelStorei(y.UNPACK_ROW_LENGTH,Zt),re.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ut),re.pixelStorei(y.UNPACK_SKIP_PIXELS,Ai),re.pixelStorei(y.UNPACK_SKIP_ROWS,zt),re.pixelStorei(y.UNPACK_SKIP_IMAGES,Xs),Oe===0&&M.generateMipmaps===!0&&M.mipmapsAutoUpdate===!0&&y.generateMipmap(Re),re.unbindTexture()},this.initRenderTarget=function(W){Ce.get(W).__webglFramebuffer===void 0&&Le.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?Le.setTextureCube(W,0):W.isData3DTexture?Le.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?Le.setTexture2DArray(W,0):Le.setTexture2D(W,0),re.unbindTexture()},this.resetState=function(){L=0,I=0,j=null,re.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var A0=class extends ri{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Sn;e.deleteAttribute("uv");let t=new $n({side:Lt}),n=new $n,i=new Zi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let s=new zi(e,n,6),p=new Gt;p.position.set(-10.906,2.009,1.846),p.rotation.set(0,-.195,0),p.scale.set(2.328,7.905,4.651),p.updateMatrix(),s.setMatrixAt(0,p.matrix),p.position.set(-5.607,-.754,-.758),p.rotation.set(0,.994,0),p.scale.set(1.97,1.534,3.955),p.updateMatrix(),s.setMatrixAt(1,p.matrix),p.position.set(6.167,.857,7.803),p.rotation.set(0,.561,0),p.scale.set(3.927,6.285,3.687),p.updateMatrix(),s.setMatrixAt(2,p.matrix),p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),p.updateMatrix(),s.setMatrixAt(3,p.matrix),p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),p.updateMatrix(),s.setMatrixAt(4,p.matrix),p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),p.updateMatrix(),s.setMatrixAt(5,p.matrix),this.add(s);let h=new nt(e,rr(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let a=new nt(e,rr(50));a.position.set(-16.109,18.021,-8.207),a.scale.set(.1,2.425,2.751),this.add(a);let f=new nt(e,rr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let l=new nt(e,rr(43));l.position.set(-.462,8.89,14.52),l.scale.set(4.38,5.441,.088),this.add(l);let c=new nt(e,rr(20));c.position.set(3.235,11.486,-12.541),c.scale.set(2.5,2,.1),this.add(c);let d=new nt(e,rr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function rr(o){return new Zr({color:0,emissive:16777215,emissiveIntensity:o})}var Tc="/home/hanken-grotesk-latin-wght-normal-ZZ3K7K5Y.woff2";var kx=new Float64Array(1),lm=new Int32Array(kx.buffer);function gh(o,e){if(e===kp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===tr||e===us){let t=o.getIndex();if(t===null){let r=[],s=o.getAttribute("position");if(s!==void 0){for(let p=0;p<s.count;p++)r.push(p);o.setIndex(r),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}let n=t.count-2,i=[];if(e===tr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}function ms(o){let e=new Map,t=new Map,n=o.clone();return Ac(o,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,s=e.get(i),p=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=p.map(function(h){return t.get(h)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ac(o,e,t){t(o,e);for(let n=0;n<o.children.length;n++)Ac(o.children[n],e.children[n],t)}var jn=class extends In{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new E0(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new E0(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bh(t)})}load(e,t,n,i){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let a=di.extractUrlBase(e);s=di.resolveURL(a,this.path)}else s=di.extractUrlBase(e);this.manager.itemStart(e);let p=function(a){i?i(a):console.error(a),r.manager.itemError(e),r.manager.itemEnd(e)},h=new Qo(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(a){try{r.parse(a,s,function(f){t(f),r.manager.itemEnd(e)},p)}catch(f){p(f)}},n,p)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,s={},p={},h=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===Mc){try{s[at.KHR_BINARY_GLTF]=new $h(e)}catch(l){i&&i(l);return}r=JSON.parse(s[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(h.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let a=new kh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});a.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let l=this.pluginCallbacks[f](a);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),p[l.name]=l,s[l.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){let l=r.extensionsUsed[f],c=r.extensionsRequired||[];switch(l){case at.KHR_MATERIALS_UNLIT:s[l]=new Oh;break;case at.KHR_DRACO_MESH_COMPRESSION:s[l]=new Rh(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:s[l]=new Ih;break;case at.KHR_MESH_QUANTIZATION:s[l]=new Vh;break;default:c.indexOf(l)>=0&&p[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}a.setExtensions(s),a.setPlugins(p),a.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Qx(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}function St(o,e,t){let n=o.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,h=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],a,f=new Qe(16777215);h.color!==void 0&&f.setRGB(h.color[0],h.color[1],h.color[2],Jt);let l=h.range!==void 0?h.range:0;switch(h.type){case"directional":a=new Ji(f),a.target.position.set(0,0,-1),a.add(a.target);break;case"point":a=new Zi(f),a.distance=l;break;case"spot":a=new ts(f),a.distance=l,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,a.angle=h.spot.outerConeAngle,a.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,a.target.position.set(0,0,-1),a.add(a.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return a.position.set(0,0,0),Yn(a,h),h.intensity!==void 0&&(a.intensity=h.intensity),a.name=t.createUniqueName(h.name||"light_"+e),i=Promise.resolve(a),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],p=(r.extensions&&r.extensions[this.name]||{}).light;return p===void 0?null:this._loadLight(p).then(function(h){return n._getNodeRef(t.cache,p,h)})}},Oh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){let i=[];e.color=new Qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Jt),e.opacity=s[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},Wh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(i)}},Gh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Xh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,xt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},bh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Qe().setRGB(r[0],r[1],r[2],Jt),Promise.all(i)}},Th=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ah=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Qe().setRGB(r[0],r[1],r[2],Jt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,xt)),Promise.all(i)}},Eh=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?bt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Ch=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,s)}},Fh=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],p=i.images[s.source],h=n.textureLoader;if(p.uri){let a=n.options.manager.getHandler(p.uri);a!==null&&(h=a)}return n.loadTextureImage(e,s.source,h)}},Mh=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],p=i.images[s.source],h=n.textureLoader;if(p.uri){let a=n.options.manager.getHandler(p.uri);a!==null&&(h=a)}return n.loadTextureImage(e,s.source,h)}},E0=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(p){let h=i.byteOffset||0,a=i.byteLength||0,f=i.count,l=i.byteStride,c=new Uint8Array(p,h,a);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(f,l,c,i.mode,i.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(f*l);return s.decodeGltfBuffer(new Uint8Array(d),f,l,c,i.mode,i.filter),d})})}else return null}},Bh=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let a of i.primitives)if(a.mode!==gn.TRIANGLES&&a.mode!==gn.TRIANGLE_STRIP&&a.mode!==gn.TRIANGLE_FAN&&a.mode!==void 0)return null;let s=n.extensions[this.name].attributes,p=[],h={};for(let a in s)p.push(this.parser.getDependency("accessor",s[a]).then(f=>(h[a]=f,h[a])));return p.length<1?null:(p.push(this.parser.createNodeMesh(e)),Promise.all(p).then(a=>{let f=a.pop(),l=f.isGroup?f.children:[f],c=a[0].count,d=[];for(let u of l){let U=new et,_=new C,w=new Xt,x=new C(1,1,1),S=new zi(u.geometry,u.material,c);for(let G=0;G<c;G++)h.TRANSLATION&&_.fromBufferAttribute(h.TRANSLATION,G),h.ROTATION&&w.fromBufferAttribute(h.ROTATION,G),h.SCALE&&x.fromBufferAttribute(h.SCALE,G),S.setMatrixAt(G,U.compose(_,w,x));let m=null;for(let G in h)if(G==="_COLOR_0"){let O=h[G];S.instanceColor=new si(O.array,O.itemSize,O.normalized)}else if(G!=="TRANSLATION"&&G!=="ROTATION"&&G!=="SCALE"){if(m===null){let g=S.geometry;m=new Ft,m.name=g.name;for(let H in g.attributes)m.setAttribute(H,g.attributes[H]);for(let H in g.morphAttributes)m.morphAttributes[H]=g.morphAttributes[H];g.index!==null&&m.setIndex(g.index),m.morphTargetsRelative=g.morphTargetsRelative;for(let H of g.groups)m.addGroup(H.start,H.count,H.materialIndex);g.boundingBox!==null&&(m.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(m.boundingSphere=g.boundingSphere.clone()),m.drawRange.start=g.drawRange.start,m.drawRange.count=g.drawRange.count,m.userData=Object.assign({},g.userData),S.geometry=m}let O=h[G];m.setAttribute(G,new si(O.array,O.itemSize,O.normalized))}Gt.prototype.copy.call(S,u),this.parser.assignFinalMaterial(S),d.push(S)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},Mc="glTF",Os=12,Ec={JSON:1313821514,BIN:5130562},$h=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Os),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Os,r=new DataView(e,Os),s=0;for(;s<i;){let p=r.getUint32(s,!0);s+=4;let h=r.getUint32(s,!0);if(s+=4,h===Ec.JSON){let a=new Uint8Array(e,Os+s,p);this.content=n.decode(a)}else if(h===Ec.BIN){let a=Os+s;this.body=e.slice(a,a+p)}s+=p}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,p={},h={},a={};for(let f in s){let l=Nh[f]||f.toLowerCase();p[l]=s[f]}for(let f in e.attributes){let l=Nh[f]||f.toLowerCase();if(s[f]!==void 0){let c=n.accessors[e.attributes[f]],d=sr[c.componentType];a[l]=d.name,h[l]=c.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(l,c){i.decodeDracoFile(f,function(d){for(let u in d.attributes){let U=d.attributes[u],_=h[u];_!==void 0&&(U.normalized=_)}l(d)},p,a,Jt,c)})})}},Ih=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Vh=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},v0=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let s=0;s!==i;s++)t[s]=n[r+s];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,p=this.valueSize,h=p*2,a=p*3,f=i-t,l=(n-t)/f,c=l*l,d=c*l,u=e*a,U=u-a,_=-2*d+3*c,w=d-c,x=1-_,S=w-c+l;for(let m=0;m!==p;m++){let G=s[U+m+p],O=s[U+m+h]*f,g=s[u+m+p],H=s[u+m]*f;r[m]=x*G+S*O+_*g+w*H}return r}},qx=new Xt,Lh=class extends v0{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return qx.fromArray(r).normalize().toArray(r),r}},gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vc={9728:Ot,9729:vt,9984:Jo,9985:$a,9986:as,9987:Nn},Cc={33071:dn,33648:Xo,10497:Wi},Uh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yx={CUBICSPLINE:void 0,LINEAR:Vi,STEP:Ii},xh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jx(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new $n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),o.DefaultMaterial}function ro(o,e,t){for(let n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yn(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zx(o,e,t){let n=!1,i=!1,r=!1;for(let a=0,f=e.length;a<f;a++){let l=e[a];if(l.POSITION!==void 0&&(n=!0),l.NORMAL!==void 0&&(i=!0),l.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(o);let s=[],p=[],h=[];for(let a=0,f=e.length;a<f;a++){let l=e[a];if(n){let c=l.POSITION!==void 0?t.getDependency("accessor",l.POSITION):o.attributes.position;s.push(c)}if(i){let c=l.NORMAL!==void 0?t.getDependency("accessor",l.NORMAL):o.attributes.normal;p.push(c)}if(r){let c=l.COLOR_0!==void 0?t.getDependency("accessor",l.COLOR_0):o.attributes.color;h.push(c)}}return Promise.all([Promise.all(s),Promise.all(p),Promise.all(h)]).then(function(a){let f=a[0],l=a[1],c=a[2];return n&&(o.morphAttributes.position=f),i&&(o.morphAttributes.normal=l),r&&(o.morphAttributes.color=c),o.morphTargetsRelative=!0,o})}function Kx(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jx(o){let e,t=o.extensions&&o.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ph(t.attributes):e=o.indices+":"+Ph(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)e+=":"+Ph(o.targets[n]);return e}function Ph(o){let e="",t=Object.keys(o).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+o[t[n]]+";";return e}function zh(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eP(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tP=new et,kh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let p=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(p)===!0;let h=p.match(/Version\/(\d+)/);i=n&&h?parseInt(h[1],10):-1,r=p.indexOf("Firefox")>-1,s=r?p.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&s<98?(this.textureLoader=new ji(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ns(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let p={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:n,userData:{}};return ro(r,p,i),Yn(p,i),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(p)})).then(function(){for(let h of p.scenes)h.updateMatrixWorld();e(p)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i].joints;for(let p=0,h=s.length;p<h;p++)e[s[p]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let s=e[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(s,p)=>{let h=this.associations.get(s);h!=null&&this.associations.set(p,h);for(let[a,f]of s.children.entries())r(f,p.children[a])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,s){n.load(di.resolveURL(t.uri,i.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let s=Uh[i.type],p=sr[i.componentType],h=i.normalized===!0,a=new p(i.count*s);return Promise.resolve(new Vt(a,s,h))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(s){let p=s[0],h=Uh[i.type],a=sr[i.componentType],f=a.BYTES_PER_ELEMENT,l=f*h,c=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,u=i.normalized===!0,U,_;if(d&&d!==l){let w=Math.floor(c/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+w+":"+i.count,S=t.cache.get(x);S||(U=new a(p,w*d,i.count*d/f),S=new Fo(U,d/f),t.cache.add(x,S)),_=new Mo(S,h,c%d/f,u)}else p===null?U=new a(i.count*h):U=new a(p,c,i.count*h),_=new Vt(U,h,u);if(i.sparse!==void 0){let w=Uh.SCALAR,x=sr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,m=i.sparse.values.byteOffset||0,G=new x(s[1],S,i.sparse.count*w),O=new a(s[2],m,i.sparse.count*h);p!==null&&(_=new Vt(_.array.slice(),_.itemSize,_.normalized)),_.normalized=!1;for(let g=0,H=G.length;g<H;g++){let E=G[g];if(_.setX(E,O[g*h]),h>=2&&_.setY(E,O[g*h+1]),h>=3&&_.setZ(E,O[g*h+2]),h>=4&&_.setW(E,O[g*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=u}return _})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,s=t.images[r],p=this.textureLoader;if(s.uri){let h=n.manager.getHandler(s.uri);h!==null&&(p=h)}return this.loadTextureImage(e,r,p)}loadTextureImage(e,t,n){let i=this,r=this.json,s=r.textures[e],p=r.images[t],h=(p.uri||p.bufferView)+":"+s.sampler;if(this.textureCache[h])return this.textureCache[h];let a=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=s.name||p.name||"",f.name===""&&typeof p.uri=="string"&&p.uri.startsWith("data:image/")===!1&&(f.name=p.uri);let c=(r.samplers||{})[s.sampler]||{};return f.magFilter=vc[c.magFilter]||vt,f.minFilter=vc[c.minFilter]||Nn,f.wrapS=Cc[c.wrapS]||Wi,f.wrapT=Cc[c.wrapT]||Wi,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Ot&&f.minFilter!==vt,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[h]=a,a}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(c=>c.clone());let s=i.images[e],p=self.URL||self.webkitURL,h=s.uri||"",a=!1,f;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)f=n.getDependency("bufferView",s.bufferView).then(function(c){return new Promise(function(d,u){t.parse(c,d,u)})});else{if(s.bufferView!==void 0)h=n.getDependency("bufferView",s.bufferView).then(function(c){a=!0;let d=new Blob([c],{type:s.mimeType});return h=p.createObjectURL(d),h});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(h).then(function(c){return new Promise(function(d,u){let U=d;t.isImageBitmapLoader===!0&&(U=function(_){let w=new Ct(_);w.needsUpdate=!0,d(w)}),t.load(di.resolveURL(c,r.path),U,void 0,u)})})}let l=f.then(function(c){return a===!0&&p.revokeObjectURL(h),Yn(c,s),c.userData.mimeType=s.mimeType||eP(s.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),c});return this.sourceCache[e]=l,l}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let p=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(p){let h=r.associations.get(s);s=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(s,p),r.associations.set(s,h)}}return i!==void 0&&(s.colorSpace=i),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let p="PointsMaterial:"+n.uuid,h=this.cache.get(p);h||(h=new Io,qt.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(p,h)),n=h}else if(e.isLine){let p="LineBasicMaterial:"+n.uuid,h=this.cache.get(p);h||(h=new Ro,qt.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(p,h)),n=h}if(i||r||s){let p="ClonedMaterial:"+n.uuid+":";i&&(p+="derivative-tangents:"),r&&(p+="vertex-colors:"),s&&(p+="flat-shading:");let h=this.cache.get(p);h||(h=n.clone(),r&&(h.vertexColors=!0),s&&(h.flatShading=!0),i&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(p,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return $n}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],s,p={},h=r.extensions||{},a=[];if(h[at.KHR_MATERIALS_UNLIT]){let l=i[at.KHR_MATERIALS_UNLIT];s=l.getMaterialType(),a.push(l.extendParams(p,r,t))}else{let l=r.pbrMetallicRoughness||{};if(p.color=new Qe(1,1,1),p.opacity=1,Array.isArray(l.baseColorFactor)){let c=l.baseColorFactor;p.color.setRGB(c[0],c[1],c[2],Jt),p.opacity=c[3]}l.baseColorTexture!==void 0&&a.push(t.assignTexture(p,"map",l.baseColorTexture,xt)),p.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,p.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(a.push(t.assignTexture(p,"metalnessMap",l.metallicRoughnessTexture)),a.push(t.assignTexture(p,"roughnessMap",l.metallicRoughnessTexture))),s=this._invokeOne(function(c){return c.getMaterialType&&c.getMaterialType(e)}),a.push(Promise.all(this._invokeAll(function(c){return c.extendMaterialParams&&c.extendMaterialParams(e,p)})))}r.doubleSided===!0&&(p.side=rn);let f=r.alphaMode||xh.OPAQUE;if(f===xh.BLEND?(p.transparent=!0,p.depthWrite=!1):(p.transparent=!1,f===xh.MASK&&(p.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==It&&(a.push(t.assignTexture(p,"normalMap",r.normalTexture)),p.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let l=r.normalTexture.scale;p.normalScale.set(l,l)}if(r.occlusionTexture!==void 0&&s!==It&&(a.push(t.assignTexture(p,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(p.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==It){let l=r.emissiveFactor;p.emissive=new Qe().setRGB(l[0],l[1],l[2],Jt)}return r.emissiveTexture!==void 0&&s!==It&&a.push(t.assignTexture(p,"emissiveMap",r.emissiveTexture,xt)),Promise.all(a).then(function(){let l=new s(p);return r.name&&(l.name=r.name),Yn(l,r),t.associations.set(l,{materials:e}),r.extensions&&ro(i,l,r),l})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(p){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(p,t).then(function(h){return Fc(h,p,t)})}let s=[];for(let p=0,h=e.length;p<h;p++){let a=e[p],f=Jx(a),l=i[f];if(l)s.push(l.promise);else{let c;a.extensions&&a.extensions[at.KHR_DRACO_MESH_COMPRESSION]?c=r(a):c=Fc(new Ft,a,t),a.mode===gn.TRIANGLE_STRIP?c=c.then(d=>gh(d,us)):a.mode===gn.TRIANGLE_FAN&&(c=c.then(d=>gh(d,tr))),i[f]={primitive:a,promise:c},s.push(c)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],s=r.primitives,p=[];for(let h=0,a=s.length;h<a;h++){let f=s[h].material===void 0?jx(this.cache):this.getDependency("material",s[h].material);p.push(f)}return p.push(t.loadGeometries(s)),Promise.all(p).then(async function(h){let a=h.slice(0,h.length-1),f=h[h.length-1],l=[];for(let d=0,u=f.length;d<u;d++){let U=f[d],_=s[d],w,x=a[d];if(_.mode===gn.TRIANGLES||_.mode===gn.TRIANGLE_STRIP||_.mode===gn.TRIANGLE_FAN||_.mode===void 0){let S=r.isSkinnedMesh===!0,m=U.hasAttribute("skinIndex")&&U.hasAttribute("skinWeight");S&&m===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),w=S&&m?new Er(U,x):new nt(U,x),w.isSkinnedMesh===!0&&w.normalizeSkinWeights()}else if(_.mode===gn.LINES)w=new Cr(U,x);else if(_.mode===gn.LINE_STRIP)w=new ki(U,x);else if(_.mode===gn.LINE_LOOP)w=new Fr(U,x);else if(_.mode===gn.POINTS)w=new Mr(U,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);Object.keys(w.geometry.morphAttributes).length>0&&Kx(w,r),w.name=t.createUniqueName(r.name||"mesh_"+e),Yn(w,r),_.extensions&&ro(i,w,_),t.assignFinalMaterial(w),l.push(w)}for(let d=0,u=l.length;d<u;d++)t.associations.set(l[d],{meshes:e,primitives:d});if(l.length===1)return r.extensions&&ro(i,l[0],r),l[0];let c=new dt;r.extensions&&ro(i,c,r),t.associations.set(c,{meshes:e});for(let d=0,u=l.length;d<u;d++)c.add(l[d]);return c})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(kn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),s=i,p=[],h=[];for(let a=0,f=s.length;a<f;a++){let l=s[a];if(l){p.push(l);let c=new et;r!==null&&c.fromArray(r.array,a*16),h.push(c)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[a])}return new vr(p,h)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,s=[],p=[],h=[],a=[],f=[];for(let l=0,c=i.channels.length;l<c;l++){let d=i.channels[l],u=i.samplers[d.sampler],U=d.target,_=U.node,w=i.parameters!==void 0?i.parameters[u.input]:u.input,x=i.parameters!==void 0?i.parameters[u.output]:u.output;U.node!==void 0&&(s.push(this.getDependency("node",_)),p.push(this.getDependency("accessor",w)),h.push(this.getDependency("accessor",x)),a.push(u),f.push(U))}return Promise.all([Promise.all(s),Promise.all(p),Promise.all(h),Promise.all(a),Promise.all(f)]).then(function(l){let c=l[0],d=l[1],u=l[2],U=l[3],_=l[4],w=[];for(let S=0,m=c.length;S<m;S++){let G=c[S],O=d[S],g=u[S],H=U[S],E=_[S];if(G===void 0)continue;G.updateMatrix&&G.updateMatrix();let X=n._createAnimationTracks(G,O,g,H,E);if(X)for(let b=0;b<X.length;b++)w.push(X[b])}let x=new Yi(r,void 0,w);return Yn(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let s=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&s.traverse(function(p){if(p.isMesh)for(let h=0,a=i.weights.length;h<a;h++)p.morphTargetInfluences[h]=i.weights[h]}),s})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),s=[],p=i.children||[];for(let a=0,f=p.length;a<f;a++)s.push(n.getDependency("node",p[a]));let h=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(s),h]).then(function(a){let f=a[0],l=a[1],c=a[2];c!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(c,tP)});for(let d=0,u=l.length;d<u;d++)f.add(l[d]);if(f.userData.pivot!==void 0&&l.length>0){let d=f.userData.pivot,u=l[0];f.pivot=new C().fromArray(d),f.position.x-=d[0],f.position.y-=d[1],f.position.z-=d[2],u.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],s=r.name?i.createUniqueName(r.name):"",p=[],h=i._invokeOne(function(a){return a.createNodeMesh&&a.createNodeMesh(e)});return h&&p.push(h),r.camera!==void 0&&p.push(i.getDependency("camera",r.camera).then(function(a){return i._getNodeRef(i.cameraCache,r.camera,a)})),i._invokeAll(function(a){return a.createNodeAttachment&&a.createNodeAttachment(e)}).forEach(function(a){p.push(a)}),this.nodeCache[e]=Promise.all(p).then(function(a){let f;if(r.isBone===!0?f=new Bo:a.length>1?f=new dt:a.length===1?f=a[0]:f=new Gt,f!==a[0])for(let l=0,c=a.length;l<c;l++)f.add(a[l]);if(r.name&&(f.userData.name=r.name,f.name=s),Yn(f,r),r.extensions&&ro(n,f,r),r.matrix!==void 0){let l=new et;l.fromArray(r.matrix),f.applyMatrix4(l)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let l=i.associations.get(f);i.associations.set(f,{...l})}return i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new dt;n.name&&(r.name=i.createUniqueName(n.name)),Yn(r,n),n.extensions&&ro(t,r,n);let s=n.nodes||[],p=[];for(let h=0,a=s.length;h<a;h++)p.push(i.getDependency("node",s[h]));return Promise.all(p).then(function(h){for(let f=0,l=h.length;f<l;f++){let c=h[f];c.parent!==null?r.add(ms(c)):r.add(c)}let a=f=>{let l=new Map;for(let[c,d]of i.associations)(c instanceof qt||c instanceof Ct)&&l.set(c,d);return f.traverse(c=>{let d=i.associations.get(c);d!=null&&l.set(c,d)}),l};return i.associations=a(r),r})}_createAnimationTracks(e,t,n,i,r){let s=[],p=e.name?e.name:e.uuid,h=[];function a(d){d.morphTargetInfluences&&h.push(d.name?d.name:d.uuid)}yi[r.path]===yi.weights?(a(e),e.isGroup&&e.children.forEach(a)):h.push(p);let f;switch(yi[r.path]){case yi.weights:f=fi;break;case yi.rotation:f=li;break;case yi.translation:case yi.scale:f=Si;break;default:n.itemSize===1?f=fi:f=Si;break}let l=i.interpolation!==void 0?Yx[i.interpolation]:Vi,c=this._getArrayFromAccessor(n);for(let d=0,u=h.length;d<u;d++){let U=new f(h[d]+"."+yi[r.path],t.array,c,l);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(U),s.push(U)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zh(t.constructor),i=new Float32Array(t.length);for(let r=0,s=t.length;r<s;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof li?Lh:v0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nP(o,e,t){let n=e.attributes,i=new Rt;if(n.POSITION!==void 0){let p=t.json.accessors[n.POSITION],h=p.min,a=p.max;if(h!==void 0&&a!==void 0){if(i.set(new C(h[0],h[1],h[2]),new C(a[0],a[1],a[2])),p.normalized){let f=zh(sr[p.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let p=new C,h=new C;for(let a=0,f=r.length;a<f;a++){let l=r[a];if(l.POSITION!==void 0){let c=t.json.accessors[l.POSITION],d=c.min,u=c.max;if(d!==void 0&&u!==void 0){if(h.setX(Math.max(Math.abs(d[0]),Math.abs(u[0]))),h.setY(Math.max(Math.abs(d[1]),Math.abs(u[1]))),h.setZ(Math.max(Math.abs(d[2]),Math.abs(u[2]))),c.normalized){let U=zh(sr[c.componentType]);h.multiplyScalar(U)}p.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(p)}o.boundingBox=i;let s=new nn;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=s}function Fc(o,e,t){let n=e.attributes,i=[];function r(s,p){return t.getDependency("accessor",s).then(function(h){o.setAttribute(p,h)})}for(let s in n){let p=Nh[s]||s.toLowerCase();p in o.attributes||i.push(r(n[s],p))}if(e.indices!==void 0&&!o.index){let s=t.getDependency("accessor",e.indices).then(function(p){o.setIndex(p)});i.push(s)}return st.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Yn(o,e),nP(o,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Zx(o,e.targets,t):o})}var ar=(function(){var o="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?p(e):p(o),r,s=WebAssembly.instantiate(i,{}).then(function(w){r=w.instance,r.exports.__wasm_call_ctors()});function p(w){for(var x=new Uint8Array(w.length),S=0;S<w.length;++S){var m=w.charCodeAt(S);x[S]=m>96?m-97:m>64?m-39:m+4}for(var G=0,S=0;S<w.length;++S)x[G++]=x[S]<60?n[x[S]]:(x[S]-60)*64+x[++S];return x.buffer.slice(0,G)}function h(w,x,S,m,G,O,g){var H=w.exports.sbrk,E=m+3&-4,X=H(E*G),b=H(O.length),F=new Uint8Array(w.exports.memory.buffer);F.set(O,b);var T=x(X,m,G,b,O.length);if(T==0&&g&&g(X,E,G),S.set(F.subarray(X,X+m*G)),H(X-H(0)),T!=0)throw new Error("Malformed buffer data: "+T)}var a={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},l=[],c=0;function d(w){var x={object:new Worker(w),pending:0,requests:{}};return x.object.onmessage=function(S){var m=S.data;x.pending-=m.count,x.requests[m.id][m.action](m.value),delete x.requests[m.id]},x}function u(w){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+_.name+";"+h.toString()+_.toString(),S=new Blob([x],{type:"text/javascript"}),m=URL.createObjectURL(S),G=l.length;G<w;++G)l[G]=d(m);for(var G=w;G<l.length;++G)l[G].object.postMessage({});l.length=w,URL.revokeObjectURL(m)}function U(w,x,S,m,G){for(var O=l[0],g=1;g<l.length;++g)l[g].pending<O.pending&&(O=l[g]);return new Promise(function(H,E){var X=new Uint8Array(S),b=++c;O.pending+=w,O.requests[b]={resolve:H,reject:E},O.object.postMessage({id:b,count:w,size:x,source:X,mode:m,filter:G},[X.buffer])})}function _(w){var x=w.data;self.ready.then(function(S){if(!x.id)return self.close();try{var m=new Uint8Array(x.count*x.size);h(S,S.exports[x.mode],m,x.count,x.size,x.source,S.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:m},[m.buffer])}catch(G){self.postMessage({id:x.id,count:x.count,action:"reject",value:G})}})}return{ready:s,supported:!0,useWorkers:function(w){u(w)},decodeVertexBuffer:function(w,x,S,m,G){h(r,r.exports.meshopt_decodeVertexBuffer,w,x,S,m,r.exports[a[G]])},decodeIndexBuffer:function(w,x,S,m){h(r,r.exports.meshopt_decodeIndexBuffer,w,x,S,m)},decodeIndexSequence:function(w,x,S,m){h(r,r.exports.meshopt_decodeIndexSequence,w,x,S,m)},decodeGltfBuffer:function(w,x,S,m,G,O){h(r,r.exports[f[G]],w,x,S,m,r.exports[a[O]])},decodeGltfBufferAsync:function(w,x,S,m,G){return l.length>0?U(w,x,S,f[m],a[G]):s.then(function(){var O=new Uint8Array(w*x);return h(r,r.exports[f[m]],O,w,x,S,r.exports[a[G]]),O})}}})();var Bc="/home/car-CY3TEGXJ.glb";var $c=new Uint8Array(await(await fetch(Bc)).arrayBuffer());var Rc="/home/plate-JPSEL46B.png";var Ic="/home/car-YTFHDBJ6.jpg";var Vc="/home/phone-IZTSSKHG.glb";var Lc=new Uint8Array(await(await fetch(Vc)).arrayBuffer());var Nc=new Path2D("M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"),Ws=(o,e,t)=>{let n=new Qi,i=-o/2,r=-e/2;return n.moveTo(i+t,r),n.lineTo(i+o-t,r),n.absarc(i+o-t,r+t,t,-Math.PI/2,0),n.lineTo(i+o,r+e-t),n.absarc(i+o-t,r+e-t,t,0,Math.PI/2),n.lineTo(i+t,r+e),n.absarc(i+t,r+e-t,t,Math.PI/2,Math.PI),n.lineTo(i,r+t),n.absarc(i+t,r+t,t,Math.PI,Math.PI*1.5),n},so=[],aP,Hs=o=>aP??=pP(o);var pP=o=>{let e=new ri;e.background=new Qe("#3b3f45");let t=(r,s,p,h,a,f)=>{let l=new nt(new Yt(r,s),new It({color:new Qe(f,f,f),side:rn}));l.position.set(p,h,a),l.lookAt(0,0,0),e.add(l)};t(2,14,-9,1,3,9),t(1.4,14,9,1,1,8),t(12,3,0,10,2,5),t(3,9,-6,2,-9,5),t(3,9,7,2,-8,4),t(8,1,0,-8,4,1.2);let n=new bi(o),i=n.fromScene(e,.015).texture;return n.dispose(),i};function ao(o,e){let t=new dt,n=17.2,i=Hs(o),r=(b,F)=>new bt({color:b,envMap:i,...F}),s={ti:r("#4a4c50",{metalness:1,roughness:.27}),front:r("#020203",{roughness:.05,clearcoat:1,clearcoatRoughness:.02}),back:r("#24262a",{roughness:.36,clearcoat:.6,clearcoatRoughness:.22,envMapIntensity:1.5}),dark:r("#050506",{roughness:.12,clearcoat:1}),ring:r("#7d8086",{metalness:1,roughness:.2}),ant:r("#2f3134",{roughness:.5}),lens:r("#0b1a33",{roughness:.03,clearcoat:1,iridescence:.7}),flash:r("#efe9da",{roughness:.3})},p=Uint8Array.from(Lc).buffer;so.push(new Promise(b=>new jn().parse(p,"",F=>{F.scene.traverse(T=>{T.isMesh&&(T.material=s[T.name.replace("P_","")]||s.dark,T.castShadow=!0)}),F.scene.scale.setScalar(n),t.add(F.scene),b()})));let h=document.createElement("canvas");h.width=720,h.height=1583;let a=h.getContext("2d"),f=new ai(h);f.colorSpace=xt,f.anisotropy=16;let l=(.0745-.0052)*n,c=(.1575-.0052)*n,d=new Gi(Ws(l,c,.0116*n),32),u=d.attributes.position,U=d.attributes.uv;for(let b=0;b<u.count;b++)U.setXY(b,u.getX(b)/l+.5,u.getY(b)/c+.5);let _=new nt(d,r("#000",{roughness:.06,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.55,emissive:"#fff",emissiveMap:f,emissiveIntensity:1.05}));_.position.z=(.0042+45e-5)*n,_.name="scr",t.add(_);let w={off:0,keys:1290,story:null,add:0};document.fonts.load('500 40px "Phone UI"'),document.fonts.load('300 40px "Phone UI"');let x=(b,F,T,B=500,R="#fff",L=360)=>{a.font=`${B} ${T}px "Phone UI", Arial, sans-serif`,a.fillStyle=R,a.textAlign="center",a.fillText(b,L,F)},S=(b,F,T,B)=>{a.fillStyle=T,a.beginPath(),a.arc(b,F,80,0,7),a.fill(),a.save(),a.translate(b,F),a.rotate(B),a.scale(3.5,3.5),a.translate(-12,-12),a.fillStyle="#fff",a.fill(Nc),a.restore()},m=(b,F,T,B)=>{let R=a.createRadialGradient(b,F,0,b,F,T);R.addColorStop(0,B),R.addColorStop(1,B.slice(0,7)+"00"),a.fillStyle=R,a.fillRect(0,0,720,1583)},G="",O=0,g=e&&Object.assign(new Image,{src:e});g&&so.push(g.decode().catch(()=>{}));let H=()=>{let b=w.add>0&&w.add<3,F="blank|"+(b?Math.floor(w.add*24):0)+document.fonts.status;if(F===G)return;G=F,a.setTransform(1,0,0,1,0,0),a.fillStyle="#f4f5f7",a.fillRect(0,0,720,1583),x("9:41",82,38,600,"#111",128),a.fillStyle="#000",a.beginPath(),a.roundRect(262,36,196,58,29),a.fill(),x("New listing",206,64,700,"#111418"),a.fillStyle="#e6e9ed",a.beginPath(),a.roundRect(36,260,648,400,36),a.fill(),a.strokeStyle=b?"#1f9d55":"#aeb5be",a.lineWidth=7,a.setLineDash([26,20]),a.lineDashOffset=b?-w.add*160:0,a.beginPath(),a.roundRect(60,284,600,352,26),a.stroke(),a.setLineDash([]),a.fillStyle=b?"#1f9d55":"#8c949e",a.beginPath(),a.moveTo(214,506),a.lineTo(222,462),a.quadraticCurveTo(230,446,262,440),a.quadraticCurveTo(318,392,372,392),a.quadraticCurveTo(432,392,474,442),a.quadraticCurveTo(508,452,508,506),a.closePath(),a.fill();for(let B of[286,440])a.fillStyle="#e6e9ed",a.beginPath(),a.arc(B,506,38,0,7),a.fill(),a.fillStyle=b?"#1f9d55":"#8c949e",a.beginPath(),a.arc(B,506,27,0,7),a.fill();x(b?"Here it comes":"Your car goes here",606,38,600,b?"#1f9d55":"#6b727c");let T=b?Math.max(0,1-w.add/.35)*10:0;a.fillStyle=b?"#0a3f2a":"#0f5c3c",a.beginPath(),a.roundRect(48+T,820+T,624-2*T,168-2*T,84),a.fill(),x(b?"Adding":"Add this car",924,60,700),["Facebook","Craigslist","Instagram"].forEach((B,R)=>{let L=1046+R*136;a.fillStyle="#fff",a.beginPath(),a.roundRect(36,L,648,120,30),a.fill(),a.textAlign="left",a.font='600 46px "Phone UI", Arial',a.fillStyle="#9aa1aa",a.fillText(B,76,L+76),a.strokeStyle="#d5d9de",a.lineWidth=5,a.beginPath(),a.arc(604,L+60,34,0,7),a.stroke()}),a.fillStyle="#111418",a.beginPath(),a.roundRect(240,1548,240,9,5),a.fill(),f.needsUpdate=!0},E=b=>{let F=w.story!==null;if(F&&w.story<0)return H();let T=F?Math.min(8,w.story*1.25):b%9,B=Math.min(1,T/2.6),R=Math.round(w.off),L=F?Math.max(0,1-w.story/.45):0,I="list|"+L.toFixed(2)+"|"+R+"|"+Math.floor(Math.min(T,5)*30)+document.fonts.status+(g.complete?1:0);if(I===G)return;G=I,a.setTransform(1,0,0,1,0,0),a.fillStyle="#f4f5f7",a.fillRect(0,0,720,1583),a.translate(0,-R),g.complete&&g.naturalWidth&&a.drawImage(g,0,120,720,480);let j=(z,Z,se,ge,Ie,k=44)=>{a.textAlign="left",a.font=`${ge} ${se}px "Phone UI", Arial`,a.fillStyle=Ie,a.fillText(z,k,Z)};x("9:41",82,38,600,"#111",128),a.fillStyle="#000",a.beginPath(),a.roundRect(262,36,196,58,29),a.fill(),j("$27,500",688,80,700,"#111418"),j("32,000 miles, white",744,42,500,"#555b64"),j(B<1?`Uploading photos  ${Math.max(1,Math.ceil(B*12))} of 12`:"Photos uploaded",822,40,600,"#111418"),a.fillStyle="#d9dce1",a.beginPath(),a.roundRect(44,844,632,18,9),a.fill(),a.fillStyle="#1f9d55",a.beginPath(),a.roundRect(44,844,Math.max(18,632*B),18,9),a.fill(),["Facebook","Craigslist","Instagram"].forEach((z,Z)=>{let se=886+Z*136,ge=Math.min(1,Math.max(0,(T-2.8-Z*.6)/.25));a.fillStyle="#fff",a.beginPath(),a.roundRect(36,se,648,124,30),a.fill(),j(z,se+56,46,600,"#111418",76),j(ge?"Posted":"Waiting",se+100,34,500,ge?"#1f9d55":"#80868f",76),a.strokeStyle="#c9cdd3",a.lineWidth=5,a.beginPath(),a.arc(604,se+62,36,0,7),a.stroke(),ge&&(a.fillStyle="#1f9d55",a.beginPath(),a.arc(604,se+62,39*ge,0,7),a.fill(),a.strokeStyle="#fff",a.lineWidth=8,a.lineCap=a.lineJoin="round",a.beginPath(),a.moveTo(587,se+63),a.lineTo(599,se+76),a.lineTo(623,se+49),a.stroke())}),R&&(j("Photos",1392,52,700,"#111418"),g.complete&&g.naturalWidth&&[[.02,.3,.5],[.45,.3,.5],[.25,.1,.6],[.1,.45,.4],[.5,.42,.42],[0,0,1]].forEach(([z,Z,se],ge)=>{let Ie=g.naturalWidth*se,k=Math.min(g.naturalHeight*(1-Z),Ie*.7),we=36+ge%2*330,be=1424+Math.floor(ge/2)*226;a.save(),a.beginPath(),a.roundRect(we,be,318,212,22),a.clip(),a.drawImage(g,g.naturalWidth*z,g.naturalHeight*Z,Ie,k,we,be,318,212),a.restore()}),j("Details",2176,52,700,"#111418"),[["Price","$27,500"],["Mileage","32,000"],["Color","White"],["Doors","2"],["Condition","Used, clean"]].forEach(([z,Z],se)=>{let ge=2206+se*100;a.fillStyle="#fff",a.beginPath(),a.roundRect(36,ge,648,90,22),a.fill(),j(z,ge+58,38,500,"#6b727c",70),a.textAlign="right",a.font='600 38px "Phone UI", Arial',a.fillStyle="#111418",a.fillText(Z,650,ge+58)}),j("Description",2790,52,700,"#111418"),["One owner. Clean inside and out.","Drives great, no warning lights.","Call or message to come see it."].forEach((z,Z)=>j(z,2856+Z*56,40,500,"#3c424a")),a.fillStyle="#0f5c3c",a.beginPath(),a.roundRect(36,3040,648,130,65),a.fill(),x("Post everywhere",3121,48,700)),a.setTransform(1,0,0,1,0,0),R&&(a.fillStyle="#f4f5f7",a.fillRect(0,0,720,112),x("9:41",82,38,600,"#111",128),a.fillStyle="#000",a.beginPath(),a.roundRect(262,36,196,58,29),a.fill()),L&&(a.fillStyle=`rgba(255,255,255,${L})`,a.fillRect(0,0,720,1583)),a.fillStyle="#111418",a.beginPath(),a.roundRect(240,1548,240,9,5),a.fill(),f.needsUpdate=!0},X=(b,F,T)=>{b!==G.split("|")[0]&&(O=F);let B=b+"|"+w.keys+"|"+(b==="missed"||b==="idle"?"":Math.floor(F*24))+document.fonts.status;if(B===G)return;G=B,a.setTransform(1,0,0,1,0,0),a.fillStyle="#070b14",a.fillRect(0,0,720,1583),m(80,1250,1e3,"#1f4f9e"+(b==="missed"?"66":"ee")),m(700,560,760,"#2a7f8f"+(b==="missed"?"44":"99")),m(640,1560,620,"#5a3f9c"+(b==="missed"?"44":"aa")),x("9:41",82,38,600,"#fff",128),a.fillStyle="#fff";for(let L=0;L<4;L++)a.beginPath(),a.roundRect(520+L*12,74-L*6,8,8+L*6,2),a.fill();if(a.strokeStyle="#ffffff99",a.lineWidth=3,a.beginPath(),a.roundRect(584,54,52,27,8),a.stroke(),a.beginPath(),a.roundRect(589,59,36,17,4),a.fill(),a.beginPath(),a.roundRect(639,63,4,9,2),a.fill(),a.fillStyle="#000",a.beginPath(),a.roundRect(262,36,196,58,29),a.fill(),b==="idle")x("9:41",430,178,500),a.fillStyle="#ffffff24",a.beginPath(),a.roundRect(100,520,520,104,52),a.fill(),a.fillStyle="#30c45c",a.beginPath(),a.arc(158,572,13,0,7),a.fill(),x("Voicemail Assistant is on",584,34,600,"#fff",384);else if(b==="missed")x("Tuesday, December 22",262,40,500,"#e6ebf3"),x("9:41",430,178,500),a.fillStyle="#ffffff2e",a.beginPath(),a.roundRect(36,640,648,170,44),a.fill(),a.fillStyle="#e5372c",a.beginPath(),a.roundRect(66,675,100,100,26),a.fill(),a.save(),a.translate(116,725),a.scale(2.5,2.5),a.translate(-12,-12),a.fillStyle="#fff",a.fill(Nc),a.restore(),a.fillStyle="#fff",a.textAlign="left",a.font='600 46px "Phone UI", Arial',a.fillText("Missed call",196,716),a.font='400 38px "Phone UI", Arial',a.fillStyle="#e6ebf3",a.fillText("(216) 555-0117",196,768);else if(b==="ring"){x("Incoming call",262,40,500,"#d6deea"),x("(216) 555-0117",356,76,500),x("Cleveland, Ohio",424,40,400,"#d6deea");let L=F*1.1%1;a.strokeStyle=`rgba(48,196,92,${.8*(1-L)})`,a.lineWidth=6,a.beginPath(),a.arc(546,w.keys,82+L*48,0,7),a.stroke(),S(174,w.keys,"#eb3b30",Math.PI*.75),S(546,w.keys,"#30b955",0),x("Decline",w.keys+138,36,500,"#fff",174),x("Accept",w.keys+138,36,500,"#fff",546)}else{let L=Math.max(0,Math.floor(F-O));x("(216) 555-0117",262,40,500,"#d6deea"),x("Voicemail Assistant",350,66,500),x(`Answered   ${Math.floor(L/60)}:${String(L%60).padStart(2,"0")}`,420,42,500,"#86e5a8"),a.fillStyle="#fff";for(let I=0;I<21;I++){let j=14+Math.abs(Math.sin(F*5+I*.9)*Math.sin(F*2.3+I*.5))*(100+T*220)*Math.sin((I+1)/22*Math.PI);a.beginPath(),a.roundRect(82+I*27,800-j/2,13,j,6.5),a.fill()}S(360,1330,"#eb3b30",Math.PI*.75)}a.fillStyle="#ffffffcc",a.beginPath(),a.roundRect(240,1548,240,9,5),a.fill(),f.needsUpdate=!0};return t.userData=Object.assign(w,{show:X,list:E,x:a,tex:f,half:.0788*n}),t}function hP(o){let e=new dt,t=e.userData.wheels=[],n=Hs(o),i=(l,c)=>new bt({color:l,envMap:n,...c}),r={paint:i("#e9ebee",{roughness:.32,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.8}),trim:i("#101114",{roughness:.3,clearcoat:.6}),glass:i("#07090c",{roughness:.03,clearcoat:1}),chrome:i("#c9ccd1",{metalness:1,roughness:.12}),head:i("#fff",{emissive:"#fff",emissiveIntensity:1}),tail:i("#a30808",{emissive:"#ff1a1a",emissiveIntensity:1}),signal:i("#c8600c",{roughness:.3}),tire:i("#0c0c0d",{roughness:.8}),rim:i("#b4b7bd",{metalness:1,roughness:.25}),seat:i("#131416",{roughness:.6}),black:i("#08080a",{roughness:.55})};e.userData.paint=r.paint;let s=l=>{l.updateMatrixWorld(!0);let c=[];l.traverse(d=>d.isMesh&&(d.material===r.tire||d.material===r.rim)&&c.push(d));for(let d of c){let u=d.geometry.index?d.geometry.toNonIndexed():d.geometry,U=u.attributes.position,_=u.attributes.normal,w=new Je().getNormalMatrix(d.matrixWorld),x=new C,S=[[],[],[],[]],m=[[],[],[],[]];for(let G=0;G<U.count;G+=3){let O=[0,1,2].map(H=>new C().fromBufferAttribute(U,G+H).applyMatrix4(d.matrixWorld)),g=(O[0].x>0?1:0)+(O[0].z>0?2:0);O.forEach((H,E)=>{S[g].push(H.x,H.y,H.z),x.fromBufferAttribute(_,G+E).applyMatrix3(w).normalize(),m[g].push(x.x,x.y,x.z)})}S.forEach((G,O)=>{if(!G.length)return;let g=new Ft;g.setAttribute("position",new mt(G,3)),g.setAttribute("normal",new mt(m[O],3)),g.computeBoundingBox(),t[O]??=(()=>{let X=new dt;return X.name="wheel",g.boundingBox.getCenter(X.position),e.add(X),X})();let H=t[O].position;g.translate(-H.x,-H.y,-H.z);let E=new nt(g,d.material);E.castShadow=!0,t[O].add(E)}),d.removeFromParent()}};so.push(new Promise(l=>new jn().setMeshoptDecoder(ar).parse(Uint8Array.from($c).buffer,"",c=>{c.scene.traverse(d=>{if(d.isMesh){let u=(d.name+" "+(d.parent?.name||"")).match(/C_([a-z]+)/);d.material=r[u?.[1]]||r.black,d.castShadow=!0}}),s(c.scene),e.add(c.scene),l()})));let p;so.push(new Promise(l=>p=l));let h=new ji().load(Rc,()=>p());h.colorSpace=xt,h.anisotropy=16;let a=i("#fff",{map:h,roughness:.4,envMapIntensity:.35}),f=(l,c,d,u)=>{let U=new nt(new Yt(.5,.25),a);U.position.set(0,l,c),U.rotation.set(d,u?Math.PI:0,0,"YXZ"),e.add(U)};return f(.4,2.475,-.14),f(.42,1.985*-1,-.1,!0),e}function zc(o){let e=new dt,t=hP(o);t.name="car",t.scale.setScalar(.72),t.position.set(.3,-1.02,.5),t.rotation.y=-.62,e.add(t);let n=ao(o,Ic);return n.name="ad",n.scale.setScalar(.98),n.position.set(-.62,.4,-.95),n.rotation.y=.3,e.add(n),e.userData={tick:i=>n.userData.list(i)},e}var kc="/home/laptop-E7LWWMMM.glb";var Qc=new Uint8Array(await(await fetch(kc)).arrayBuffer());var qc="/home/headset-VFYWCABI.glb";var Yc=new Uint8Array(await(await fetch(qc)).arrayBuffer());var jc="/home/calendar-IHF4RLDJ.glb";var Zc=new Uint8Array(await(await fetch(jc)).arrayBuffer());var Kc="/home/roof-A36OFBTV.jpg";var Jc="/home/clip-I3QNWNG5.jpg";var Zn="#111418",C0="#5b626c",Yh='"Phone UI", Arial, sans-serif',td=o=>Object.assign(new Image,{src:o}),wi=td(Kc),hr=td(Jc),nd=[],id=()=>Promise.all([...nd,...so,wi.decode(),hr.decode(),document.fonts.load(`600 40px ${Yh}`)]),ln=(o,e,t)=>new bt({color:e,envMap:Hs(o),...t}),po=o=>ln(o,"#b9bdc4",{metalness:1,roughness:.26}),pr=o=>ln(o,"#2b2d31",{metalness:1,roughness:.3}),od=o=>ln(o,"#030304",{roughness:.05,clearcoat:1}),Gs=(o,e)=>{let t=document.createElement("canvas");t.width=o,t.height=e;let n=t.getContext("2d"),i=new ai(t);i.colorSpace=xt,i.anisotropy=16;let r="";return{...rd(n),x:n,tex:i,w:o,h:e,paint(s,p){s+=document.fonts.status+wi.complete+hr.complete,s!==r&&(r=s,p(),i.needsUpdate=!0)}}},rd=o=>({box:(e,t,n,i,r,s=0)=>{o.fillStyle=e,o.beginPath(),o.roundRect(t,n,i,r,s),o.fill()},say:(e,t,n,i,r=Zn,s=600,p="left")=>{o.font=`${s} ${i}px ${Yh}`,o.fillStyle=r,o.textAlign=p,o.fillText(e,t,n)},cover:(e,t,n,i,r,s=0)=>{if(!e.complete||!e.naturalWidth)return;let p=Math.max(i/e.naturalWidth,r/e.naturalHeight),h=i/p,a=r/p;o.save(),o.beginPath(),o.roundRect(t,n,i,r,s),o.clip(),o.drawImage(e,(e.naturalWidth-h)/2,(e.naturalHeight-a)/2,h,a,t,n,i,r),o.restore()},tick:(e,t,n,i=1)=>{o.fillStyle="#1f9d55",o.beginPath(),o.arc(e,t,n*i,0,7),o.fill(),o.strokeStyle="#fff",o.lineWidth=n*.22,o.lineCap=o.lineJoin="round",o.beginPath(),o.moveTo(e-n*.42,t),o.lineTo(e-n*.1,t+n*.34),o.lineTo(e+n*.46,t-n*.34),o.stroke()}}),sd=(o,e,t=1)=>ln(o,"#000",{roughness:.08,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.4,emissive:"#fff",emissiveMap:e,emissiveIntensity:t}),Qh=(o,e,t,n,i)=>nd.push(new Promise(r=>new jn().setMeshoptDecoder(ar).parse(Uint8Array.from(e).buffer,"",s=>{s.scene.traverse(p=>{p.isMesh&&(p.material=t[p.name.replace("C_","")]||t.other,p.castShadow=!0)}),s.scene.scale.setScalar(n),s.scene.position.set(...i),o.add(s.scene),r()}))),qh=(o,e,t,n,i,r,s=pr(o),p=.07)=>{let h=new dt,a=(_,w,x)=>{let S=new nt(_,w);return S.position.z=x,S.castShadow=!0,h.add(S),S},f=new Yr(Ws(e-.03,t-.03,n),{depth:p,bevelSize:.015,bevelThickness:.015,bevelSegments:4,curveSegments:20});a(f,s,-p-.015),a(new Gi(Ws(e-.02,t-.02,n),20),od(o),.002);let l=e-i*2,c=t-i*2,d=new Gi(Ws(l,c,Math.max(.01,n-i*.6)),20),u=d.attributes.position,U=d.attributes.uv;for(let _=0;_<u.count;_++)U.setXY(_,u.getX(_)/l+.5,u.getY(_)/c+.5);return a(d,sd(o,r.tex),.006),h},ed=o=>(o.tex.flipY=!1,o.tex),Ss=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),ad={voicemail(o){let e=ao(o);return e.userData.tick=t=>e.userData.show("live",t,.5),e},monster(o){return zc(o)},website(o){let e=new dt,t=Gs(1280,800),{x:n,box:i,say:r,cover:s}=t;Qh(e,Qc,{alu:po(o),pad:po(o),bezel:od(o),key:ln(o,"#101114",{roughness:.5}),well:ln(o,"#0a0a0c",{roughness:.6}),screen:sd(o,ed(t)),other:po(o)},8.4,[0,-1.05,.25]);let p=()=>{i("#fffbc4",0,0,1280,800),i("#0018c9",0,0,1280,120),n.font='700 50px "Times New Roman", serif',n.textAlign="center",n.fillStyle="#ffe600",n.fillText("JOES ROOFING!!! WELCOME TO OUR SITE",640,78),n.font='30px "Times New Roman", serif',n.fillStyle="#0000ee",n.fillText("Home | About | About 2 | Services | Links | Gallery | More | Contact | Map | News",640,176),n.fillStyle="#111",n.font='34px "Times New Roman", serif',["we do roofs and also gutters and siding please","call us our number is at the bottom of the page"].forEach((a,f)=>n.fillText(a,640,260+f*46)),s(wi,90,370,300,220),s(wi,490,370,300,220),s(wi,890,370,300,220),n.font='700 44px "Times New Roman", serif',n.fillStyle="#d10000",n.fillText("*** CLICK HERE ***",640,690)},h=a=>{let f=!a||a.live>=1;s(wi,0,0,1280,800);let l=n.createLinearGradient(0,0,1280,0);if(l.addColorStop(0,"#0d1a24f5"),l.addColorStop(.6,"#0d1a24b0"),l.addColorStop(1,"#0d1a2430"),n.fillStyle=l,n.fillRect(0,0,1280,800),a&&(n.globalAlpha=a.live),r("Joe's Roofing",80,100,40,"#fff",700),["Roofs","Gutters","Siding"].forEach((c,d)=>r(c,860+d*135,98,30,"#fff",500)),n.globalAlpha=1,a){let c="A roof that ".slice(0,a.n),d="stays dry.".slice(0,Math.max(0,a.n-12));r(c,80,330,118,"#fff",700);let u=n.measureText(c).width;r(d,80,450,118,"#fff",700);let U=n.measureText(d).width;!f&&a.blink&&(a.n>12?i("#ffb52e",88+U,356,9,112):i("#ffb52e",88+u,236,9,112)),n.globalAlpha=a.live}else r("A roof that",80,330,118,"#fff",700),r("stays dry.",80,450,118,"#fff",700);r("Roofs, gutters and siding",80,530,38,"#d9e3ea",500),i("#ffb52e",80,590,270,92,46),r("Call now",215,649,38,Zn,700,"center"),n.globalAlpha=1};return e.userData.tick=(a,f)=>{let l=a%8,c=f?f.wipe:l<1.6?0:l<3.4?Ss((l-1.6)/1.8):l<7.3?1:1-Ss((l-7.3)/.7);f&&(f.blink=f.t<6||f.t%1<.5),t.paint(c.toFixed(3)+(f?"|"+f.n+"|"+f.live.toFixed(2)+f.blink:""),()=>{n.clearRect(0,0,1280,800),p();let d=1280*c;d>1&&(n.save(),n.beginPath(),n.rect(0,0,d,800),n.clip(),h(f),n.restore(),c<1&&i("#fff",d-5,0,10,800))})},e},marketing(o,e){let t=new dt,n=Gs(810,1290),{x:i,box:r,say:s,cover:p}=n,h=qh(o,1.62,2.5,.07,.05,n,pr(o),.16);h.name="pad",h.position.y=.1,t.add(h);let a=new nt(new Vo(.62,.64,.06,64),pr(o));a.position.set(0,-1.3,-.08);let f=new nt(new Sn(.5,.2,.12),pr(o));f.position.set(0,-1.2,-.08),a.name="base",a.castShadow=f.castShadow=!0,t.add(a,f);let l=e?e.map(u=>[u[0],u[1],u[2],u[3],u[4]?hr:wi,u[5]]):[["Joe's Roofing",["Leak?","We come","today."],"Roofs, gutters and siding","Call now",wi,"#ffb52e"],["Main Street Garage",["Brakes","grinding?"],"Bring it in this week","Book now",hr,"#ff5b4a"]],c=l[e?0:1],d=["Joe's Roofing",["Leak?","We come","today."],"Roofs, gutters and siding","Call now",wi,"#ffb52e"];return t.userData.tick=(u,U)=>{let _=u%10,w=U!==void 0,x=w?1:_<5?0:1,S=_%5,m=w?U:Ss(S/.7),G=w?1:1+S*.015,O=w?[c,d]:l;n.paint(w?"h"+m.toFixed(3):x+"|"+Math.floor(S*30),()=>{let g=(H,E)=>{let[X,b,F,T,B,R]=H;i.save(),i.translate(0,E),p(B,-405*(G-1),-645*(G-1),810*G,1290*G);let L=i.createLinearGradient(0,0,0,1290);L.addColorStop(0,"#0b1016a0"),L.addColorStop(.35,"#0b101650"),L.addColorStop(1,"#0b1016f5"),i.fillStyle=L,i.fillRect(0,0,810,1290),s(X,60,110,46,"#fff",700),b.forEach((I,j)=>s(I,56,w?270+j*132:1010-(b.length-j)*128+40,136,"#fff",700)),s(F,60,1e3,42,"#e7ecf1",500),r(R,60,1060,690,140,70),s(T,405,1150,58,Zn,700,"center"),i.restore()};m<1&&g(O[1-x],-1290*m),g(O[x],1290*(1-m))})},t},callready(o){let e=new dt,t=Gs(1320,900),{x:n,box:i,say:r,tick:s}=t,p=qh(o,2.75,1.9,.1,.07,t);return p.position.set(-.1,.28,-.45),p.rotation.x=-.12,p.name="pad",e.add(p),Qh(e,Yc,{plast:ln(o,"#17181b",{roughness:.38,clearcoat:.4}),hal:po(o),acc:ln(o,"#1e5aa8",{metalness:.6,roughness:.25,clearcoat:1}),leather:ln(o,"#0f1012",{roughness:.55}),mesh:ln(o,"#060607",{roughness:.9}),other:pr(o)},7.6,[.78,-1.36,.62]),e.userData.tick=(h,a)=>{let f=a!==void 0&&a<0,l=a===void 0?h%9:f?0:a<4.2?Math.min(a,4.9):a+1;t.paint(f?"idle":Math.floor(Math.min(l,9)*24),()=>{i("#f6f7f9",0,0,1320,900),i("#1e5aa8",0,0,1320,110),r("CallReady",60,74,48,"#fff",700),r("Interview practice",1260,72,36,"#dbe7f7",500,"right"),r("Question",60,190,34,C0,500),r("Why do you want to work",60,262,66,Zn,700),r("in a call center?",60,336,66,Zn,700),i("#fff",60,390,780,200,28),r(f?"Your turn to answer":l<5?"Listening to your answer":"Your answer",100,446,34,l<5&&!f?"#c4362b":C0,600);for(let d=0;d<34;d++){let u=f?10:l<5?10+Math.abs(Math.sin(h*6+d*.8)*Math.sin(h*2.1+d*.43))*84:10+Math.abs(Math.sin(d*1.7)*Math.sin(d*.6))*70;i(l<5?"#1e5aa8":"#a9bfdc",100+d*21,520-u/2,11,u,5)}let c=Ss((l-5.2)/.5);c>0&&(n.globalAlpha=c,i("#e3f5ea",60,620+(1-c)*40,780,220,28),s(122,690+(1-c)*40,30),r("Strong start",176,706+(1-c)*40,46,Zn,700),r("Add one real example",100,772+(1-c)*40,38,C0,500),n.globalAlpha=1)})},e},setter(o){let e=new dt,t=Gs(1200,924),{box:n,say:i}=t;Qh(e,Zc,{cover:ln(o,"#0f5c3c",{roughness:.4,clearcoat:.5}),paper:ln(o,"#f3f1ec",{roughness:.85,envMapIntensity:.5}),wire:po(o),screen:ln(o,"#fff",{map:ed(t),roughness:.8,envMapIntensity:.55}),other:pr(o)},9.6,[-.42,-1.34,.1]);let r=ao(o),s=rd(r.userData.x),p=r.userData.x;r.scale.setScalar(.78),r.position.set(1.02,-.24,.62),r.rotation.set(-.08,-.22,0),e.add(r);let h="";return e.userData.tick=a=>{let f=a%8,l=f>4.4,c=Ss((f-4.6)/.4);t.paint(c.toFixed(2),()=>{n("#fbfaf7",0,0,1200,924),n("#127a50",0,0,1200,170),i("December 2026",60,112,72,"#fff",700),["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].forEach((u,U)=>i(u,60+U*158,226,32,C0,600));for(let u=1;u<=31;u++){let U=u+1,_=44+U%7*158,w=246+Math.floor(U/7)*134;n(u===23&&c?`rgba(18,122,80,${c})`:"#eeece6",_,w,148,124,14),i(String(u),_+16,w+44,36,u===23&&c>.5?"#fff":Zn,600),u===23&&c>.5&&(i("Robert",_+16,w+80,30,"#fff",700),i("2:00 PM",_+16,w+110,26,"#fff",500))}});let d=l+"|"+Math.floor(f*20)+document.fonts.status;if(d!==h){if(h=d,s.box(l?"#0f5c3c":"#0c1512",0,0,720,1583),s.say("9:41",128,82,38,"#fff",600,"center"),s.box("#000",262,36,196,58,29),s.say(l?"Appointment set":"Ringing",360,300,56,l?"#fff":"#86e5a8",600,"center"),l)s.tick(360,560,130,Math.max(.05,c));else{for(let u=0;u<2;u++){let U=(a*.7+u*.5)%1;p.strokeStyle=`rgba(134,229,168,${.7*(1-U)})`,p.lineWidth=8,p.beginPath(),p.arc(360,560,130+U*110,0,7),p.stroke()}s.box("#1c7f55",230,430,260,260,130),s.say("R",360,608,130,"#fff",600,"center")}s.say("Robert",360,900,118,"#fff",700,"center"),s.say(l?"Wednesday, 2:00 PM":"Ohio, 2:14 PM his time",360,980,48,"#dcebe3",500,"center"),s.box("#ffffff1f",50,1080,620,150,36),s.say("Asked about benefits",360,1172,50,"#fff",500,"center"),s.box(l?"#fff":"#eb3b30",120,1320,480,140,70),s.say(l?"Next lead":"End call",360,1408,52,l?Zn:"#fff",700,"center"),r.userData.tex.needsUpdate=!0}},e},video(o){let e=new dt,t=Gs(1440,860),{x:n,box:i,say:r,cover:s}=t,p=qh(o,3.1,1.86,.06,.045,t,po(o));p.name="pad",p.position.y=.36,e.add(p);let h=(l,c,d)=>{let u=new nt(l,po(o));u.position.set(0,c,d),u.castShadow=!0,e.add(u)};h(new Sn(.5,.95,.07),-.85,-.2),h(new Vo(.62,.63,.045,64),-1.31,-.05);let a=["Three","things","to check","before winter"],f=[0,.2,.46,.7,1];return e.userData.tick=(l,c)=>{let d=l%6/6,u=c!==void 0,U=u&&c>-.2&&c<1;t.paint(Math.floor(d*160)+(u?"|"+Math.floor(Math.min(5,Math.max(-1,c)))+U:""),()=>{i("#141518",0,0,1440,860);let _=1+d*.06,w=Math.min(3,Math.floor(d*4));n.save(),n.beginPath(),n.roundRect(30,30,960,540,14),n.clip(),s(hr,510-480*_,300-270*_,960*_,540*_),n.restore(),n.font=`700 54px ${Yh}`;let x=a.map(G=>n.measureText(G+" ").width),m=510-x.reduce((G,O)=>G+O,0)/2;if(a.forEach((G,O)=>{O===w&&i("#ffd21f",m-12,446,x[O]+8,82,14),r(G,m,505,54,O===w?Zn:"#fff",700),m+=x[O]}),i("#1f2126",1020,30,390,540,14),r("Your edit",1050,92,40,"#fff",700),[["Captions",1],["Clean cuts",1],["Sound leveled",1],["Ready to post",d>.75]].forEach(([G,O],g)=>{let H=160+g*96;i("#2b2e35",1050,H-34,330,78,16),r(G,1074,H+17,34,"#fff",500),(u?c>g+.4:O)&&t.tick(1346,H+5,20)}),u){let G=c>4;i(U?"#0a3f2a":G?"#2b2e35":"#1f9d55",1050,506,330,54,27),r(G?"Posted":"Finish my video",1215,543,30,"#fff",700,"center")}[["#7a2f8f",606,92],["#1f8a6d",710,56],["#ffd21f",778,48]].forEach(([G,O,g],H)=>f.slice(0,4).forEach((E,X)=>{let b=30+E*1380,F=(f[X+1]-E)*1380-8;if(i(G,b,O,F,g,10),!H)for(let T=0;T<Math.floor(F/124);T++)s(hr,b+8+T*124,O+8,116,76,6);if(H===1)for(let T=0;T<F/12-2;T++){let B=6+Math.abs(Math.sin(T*1.3+X)*Math.sin(T*.37))*36;i("#c8f3e4",b+10+T*12,O+28-B/2,6,B,3)}H===2&&r(a[X],b+14,O+35,30,Zn,600)})),i("#fff",30+d*1380-3,590,6,250,3)})},e}};var fr=o=>`https://usapre.com/?tool=${o}#counter`,ho=[{id:"voicemail",name:"Voicemail Assistant",who:"Trades, repair shops and local service businesses",line:"Answers the calls you miss, takes the message and books the visit.",price:"$79 a month",fee:"+ $399 one-time setup",cta:"Buy now",href:"https://buy.stripe.com/bJefZj1zla08eQKaMTbII00",color:"#d93a25",on:"#fff",job:"I miss calls while I work"},{id:"monster",name:"Marketplace Car Lister",who:"Car dealerships",line:"Snap the car, type the miles, and the ad is ready to post.",price:"$19 a month per person",fee:"",cta:"Let's set it up",href:fr("monster"),color:"#f5922a",on:"#10192b",job:"Listing every car takes too long"},{id:"website",name:"Website Redesigner",who:"Businesses with a website that could look better",line:"Got a good website? We make it better. Got a bad one? We fix it up.",price:"Ask for a price",fee:"",cta:"Talk to us about your website",href:fr("website"),color:"#0b7285",on:"#fff",job:"My website needs an upgrade"},{id:"marketing",name:"Marketing",who:"Businesses that want more customers",line:"Tell us what you sell and we help you get it in front of people.",price:"Ask for a price",fee:"",cta:"Contact us now",href:fr("marketing"),color:"#b02a6b",on:"#fff",job:"I want to run ads"},{id:"callready",name:"CallReady",who:"Arabic speakers going for call center jobs",line:"Practice the English interview out loud, with instant feedback.",price:"$9",fee:"Pay once",cta:"Buy now",href:"https://monirmyo.gumroad.com/l/callready",color:"#1e5aa8",on:"#fff",job:"I have an interview in English"},{id:"setter",name:"Appointment Setter",who:"Insurance agents and agencies",line:"Dials your leads for you and shows who it is while it rings.",price:"Coming soon",fee:"",cta:"Tell me when it's ready",href:fr("setter"),color:"#127a50",on:"#fff",job:"I spend my day dialing"},{id:"video",name:"Video Editing Tool",who:"Businesses and creators who post video",line:"Upload your video and get it back edited, captioned and ready to post.",price:"Coming soon",fee:"",cta:"Tell me when it's ready",href:fr("video"),color:"#7a2f8f",on:"#fff",job:"My videos never get edited"}];var o7=matchMedia("(prefers-reduced-motion:reduce)").matches;var r7=fr("");var pd="/home/me-SHYVPXTR.glb";var hd=new Uint8Array(await(await fetch(pd)).arrayBuffer());var tn={total:53,start:16.9,lap:31.6,add:32.2,lift:32.45,land:34.7,back:47.5,clear:50},fd=[[[1.7,1.25],[1.72,1.5],[1.4,1.68],[.4,1.76],[-1.2,1.88],[-1.78,1.7],[-1.66,1.15],[-1.56,.62],[-1.364,.347],[-1.16,.6],[-1,1.12],[-.8,1.44],[-.3,1.42],[.03,1.14],[.14,.8],[.1,.3],[.1,-.3],[.17,-1.02],[.45,-.78],[1.02,-.78],[1.42,-.97],[1.53,-.78],[1.36,-.45],[1.34,-.1],[1.24,.34],[1.33,.62],[1.45,.95]],[{id:"website",kind:"type",at:[-1.364,.347],t:3,time:7.2},{id:"voicemail",kind:"call",at:[.03,1.14],t:12.8,time:6,arm:"l",x:.517,y:.663,look:[.3,1],tap:1.15},{id:"video",kind:"tap",at:[.17,-1.02],t:21,time:2.8,arm:"l",x:.62,y:1.36,look:[.7,1],tap:1},{id:"marketing",kind:"swipe",at:[1.42,-.97],t:25.6,time:2.9,arm:"l",x:.02,lo:.82,hi:1.34,look:[.1,1],tap:1},{id:"monster",kind:"list",at:[1.24,.34],t:30.2,time:11.8,arm:"l",x:.3,y:.84,look:[.2,1],tap:2,q:{x:.45,lo:.74,hi:1.16,px:840,list:[[8.2,1,330],[9.5,1,330],[10.7,-1,"top"]]}},{id:"callready",kind:"talk",at:[1.33,.62],t:42.6,time:6,look:[0,1]}]],_P=[["qwertyuiop",1,-.069],["asdfghjkl",1,.081],["zxcvbnm,.",1,.232]],gP=o=>{if(o===" ")return[0,.382];for(let[e,t,n]of _P)if(e.includes(o))return[-1.126+.17325*(e.indexOf(o)+t),n]},UP="A roof that stays dry.",xP=.95,PP=.215,_i=[...UP.toLowerCase()].map((o,e)=>({t:xP+e*PP,at:gP(o),wide:o===" "})),jh=_i.at(-1).t,ld=jh+.12;var mP=1.2,_d=mP/1.79,OP=1.067*_d,cd=.32,_t=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),gd=o=>1-(1-Math.min(1,Math.max(0,o)))**3,fo=(o,e,t)=>o+(e-o)*t,dd=(o,e)=>{let t=0,n=o.lo,i=1;for(let[r,s,p]of o.list){let h=s>0?o.lo:o.hi,a=s>0?o.hi:o.lo,f=e-r;if(f<-.42){r===o.list[0][0]&&(n=h);break}if(f<0){let u=_t((f+.42)/.42);n=fo(n,h,u),i=Math.min(1,-f/.12);continue}let l=_t(f/.5);n=fo(h,a,l),i=_t((f-.5)/.14);let c=(a-h)*l*o.px,d=gd((f-.42)/.75);t=p==="top"?Math.max(0,fo(t+c,0,d)):t+c+p*d}return{off:t,y:n,lift:i}},Zh=[[.043,.082],[.303,.082]],ud=(()=>{let o=[{c:0,p:Zh,l:-1,s:[]}];_i.forEach((t,n)=>{let i=[];for(let r of o)for(let s of[0,1]){let p=r.p[1-s],h=r.p[s],a=t.at[0],f=s?p[0]-a:a-p[0],l=r.c+9*Math.max(0,f+.1)+4*Math.max(0,Math.abs(a-p[0])-.6)+(r.l===s?.5+2.5*Math.hypot(a-h[0],t.at[1]-h[1]):0)+.25*Math.abs(a-h[0]),c=[...r.p];c[s]=t.at,i.push({c:l,p:c,l:s,s:[...r.s,s]})}o=i.sort((r,s)=>r.c-s.c).slice(0,60)});let e=[[[-1,...Zh[0]]],[[-1,...Zh[1]]]];return o[0].s.forEach((t,n)=>e[t].push([_i[n].t,..._i[n].at])),e})(),wd=(o,e)=>{let t=0;for(;t+1<o.length&&o[t+1][0]<=e;)t++;let n=o[t],i=o[t+1];if(!i)return{x:n[1],z:n[2],up:0};let r=Math.max(n[0]+.05,i[0]-.34),s=Math.min(1,Math.max(0,(e-r)/(i[0]-r))),p=_t(s);return{x:fo(n[1],i[1],p),z:fo(n[2],i[2],p),up:Math.sin(s*Math.PI)}},Ud=(o,e,t)=>{let n=new No(e.map(([h,a])=>new C(h,0,a)),!0,"centripetal");n.arcLengthDivisions=600;let i=n.getLength(),r=new C;for(let h of t){let a=9;for(let f=0;f<1600;f++){n.getPointAt(f/1600,r);let l=Math.hypot(r.x-h.at[0],r.z-h.at[1]);l<a&&(a=l,h.s=f/1600)}}t.sort((h,a)=>h.s-a.s);let s=[];return t.forEach((h,a)=>{let f=t.at(a-1),l=a?f.s:f.s-1,c=((h.t-f.t-f.time)%o+o)%o,d=(h.s-l)*i;s.push({t:(f.t+f.time)%o,d:c,from:l,pace:d/(c-cd)},{t:h.t,d:h.time,stop:h})}),{path:n,len:i,total:o,stops:t,where:h=>{h=(h%o+o)%o;let a=s.find(u=>((h-u.t)%o+o)%o<u.d)||s[0],f=((h-a.t)%o+o)%o;if(a.stop)return{s:a.stop.s,go:0,stop:a.stop,u:f};let l=cd,c=a.d,d=f<l?f*f/2/l:f>c-l?c-l-(c-f)**2/2/l:f-l/2;return{s:(a.from+d*a.pace/i+1)%1,go:Math.min(1,f/l,(c-f)/l),u:f}},segs:s}},xd=async(o,e,t,n,i,r,s)=>{let p=await new jn().setMeshoptDecoder(ar).parseAsync(Uint8Array.from(hd).buffer,""),h=new dt,a=new dt,f=ms(p.scene),l=ms(p.scene),c=[[],[]],d={},u=Q=>p.animations.find(ce=>ce.name===Q);[[h,f],[a,l]].forEach(([Q,ce],Ae)=>{ce.scale.setScalar(_d),ce.traverse(Pe=>{Pe.isMesh&&(Pe.castShadow=!Ae,Pe.receiveShadow=!1,Pe.frustumCulled=!1),Pe.isBone&&(c[Ae].push(Pe),Ae||(d[Pe.name]=Pe))}),Q.add(ce)}),a.scale.y=-1,h.add(a);let U=new nt(new Yt(.62,.62),new It({map:e,transparent:!0,depthWrite:!1,toneMapped:!1}));U.rotation.x=-Math.PI/2,U.position.y=.007,U.renderOrder=2,h.add(U),o.add(h);let _=new is(f),w=["walk","stand","touch"].map(Q=>_.clipAction(u(Q)).play()),x=[],S=(Q,ce,Ae)=>{c[0].forEach((Pe,ye)=>x[ye]&&Pe.quaternion.copy(x[ye])),[Q,ce,Ae].forEach((Pe,ye)=>{w[ye].enabled=!0,w[ye].setEffectiveWeight(Pe)}),_.update(0),c[0].forEach((Pe,ye)=>(x[ye]??=new Xt).copy(Pe.quaternion))};S(0,0,1);let m={};for(let Q in d)/index|middle|ring|pinky|thumb/.test(Q)&&(m[Q]=d[Q].quaternion.clone());let G=(Q=0,ce=0,Ae=0)=>new C(Q,ce,Ae),O=()=>new Xt,g=Q=>d[Q].getWorldPosition(G()),H=(Q,ce,Ae,Pe)=>{let ye=d[Q].parent.getWorldQuaternion(O()),Ye=O().setFromUnitVectors(ce.normalize(),Ae.normalize()),Y=ye.clone().invert().multiply(Ye).multiply(ye).multiply(d[Q].quaternion);d[Q].quaternion.slerp(Y,Pe),d[Q].updateMatrixWorld(!0)},E=0,X=(Q,ce,Ae,Pe,ye,Ye)=>{let Y=g(Q),de=g(ce),oe=de.distanceTo(Y),Ge=g(Ae).distanceTo(de),v=Pe.clone().sub(Y),te=v.length(),pe=Math.min(oe+Ge-.004,Math.max(Math.abs(oe-Ge)+.01,te));E=te-pe,v.normalize(),ye.addScaledVector(v,-ye.dot(v)).normalize();let ae=(oe*oe+pe*pe-Ge*Ge)/(2*oe*pe),he=Y.clone().addScaledVector(v,oe*ae).addScaledVector(ye,oe*Math.sqrt(1-ae*ae));H(Q,de.sub(Y),he.sub(Y),Ye);let Ee=g(ce);H(ce,g(Ae).sub(Ee),Y.addScaledVector(v,pe).sub(Ee),Ye)},b=(Q,ce,Ae,Pe=1)=>{for(let ye in m)ye.endsWith("_"+Q)&&d[ye].quaternion.slerp(m[ye],Ae*Pe);f.updateMatrixWorld(!0),X("upperarm_"+Q,"lowerarm_"+Q,"index_03_"+Q,ce,G(0,-1,0).addScaledVector(G(Q==="l"?1:-1,0,0).applyQuaternion(h.quaternion),.45),Ae)};S(0,1,0),h.updateMatrixWorld(!0);let F=Object.fromEntries(["l","r"].map(Q=>[Q,{a:g("foot_"+Q),b:g("ball_"+Q),q:d["foot_"+Q].getWorldQuaternion(O())}])),T=(Q,ce,Ae,Pe)=>{let ye=F[Q],Ye=G(0,0,1).applyQuaternion(h.quaternion),Y=ce.clone().addScaledVector(Ye,ye.a.z-ye.b.z).add(G(0,ye.a.y+Ae*.13,0));X("thigh_"+Q,"calf_"+Q,"foot_"+Q,Y,Ye.multiplyScalar(1).add(G(0,.12,0)),Pe);let de=d["foot_"+Q].parent.getWorldQuaternion(O()).invert().multiply(h.quaternion).multiply(O().setFromAxisAngle(G(1,0,0),Ae*.5)).multiply(ye.q);d["foot_"+Q].quaternion.slerp(de,Pe),d["foot_"+Q].updateMatrixWorld(!0)},B=(Q,ce)=>{let Ae=G(-1,0,0).applyQuaternion(h.quaternion),Pe=G(0,0,1).applyQuaternion(h.quaternion);for(let[ye,Ye,Y]of[["l",-1,0],["r",1,1.9]]){let de=Math.sin(Q*5.2+Y)*.5+Math.sin(Q*3.1+Y*2)*.5,oe=Math.sin(Q*1.7+Y);b(ye,g("upperarm_"+ye).addScaledVector(Ae,Ye*(.07+.1*oe)).addScaledVector(Pe,.28).add(G(0,-.13+de*.15,0)),ce*(.9+.1*oe),.15)}d.head.quaternion.multiply(O().setFromAxisAngle(G(1,0,0),Math.sin(Q*4.3)*.07*ce))},R=_i.map(Q=>{let ce=new nt(new Yt(Q.wide?.94:.139,.119),new It({color:"#8dffc4",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));return ce.rotation.x=-Math.PI/2,ce.position.set(Q.at[0],.1115,Q.at[1]),ce.visible=!1,ce.renderOrder=1,r.add(ce),ce});r.updateWorldMatrix(!0,!1);let L=r.getWorldQuaternion(O()),I=(Q=>Math.atan2(Q.x,Q.z))(G(0,0,-1).applyQuaternion(L)),j=r.matrixWorld.clone().invert(),z=new Rt().setFromObject(s),Z=[(z.min.x+z.max.x)/2,(z.min.z+z.max.z)/2,(z.max.x-z.min.x)/2,z.max.y],se=(Q,ce,Ae=.11)=>r.localToWorld(G(Q,Ae,ce)),ge=Q=>{let ce=G(Q.x,0,Q.z).applyMatrix4(j),Ae=_t((1.4-ce.z)/.28)*_t((1.52-Math.abs(ce.x))/.28)*.073,Pe=Math.hypot(Q.x-Z[0],Q.z-Z[1]);return Math.max(ce.z>-.6?Ae:0,_t((Z[2]+.16-Pe)/.2)*Z[3])},Ie=n,k=Object.fromEntries(t.stops.map(Q=>[Q.id,Q])),we=t.total,be=Q=>((Ie-k[Q].t)%we+we)%we,Me={g:h,way:t,use:{},get now(){return Ie},get at(){return Ie%we},get miss(){return E},B:d,pos:g};return Me.walk=Q=>{Ie+=Q;let ce=t.where(Ie),Ae=Ie%we,Pe=he=>Ae>=k[he].t&&Ae<tn.clear,ye=_t((Ae-tn.clear)/.8);t.path.getPointAt(ce.s,h.position);let Ye=G();for(let he=-3;he<=5;he++)Ye.add(t.path.getTangentAt((ce.s+he*.045/t.len+1)%1));let Y=Math.atan2(Ye.x,Ye.z);w[0].time=ce.s*Math.round(t.len/OP)*u("walk").duration%u("walk").duration,S(_t(ce.go),1-_t(ce.go),0);let de=Ae-k.website.t,oe=Ae-k.marketing.t-k.marketing.tap,Ge=Ae-k.voicemail.t-k.voicemail.tap;Me.off=Ae>=k.monster.t&&Ae<k.monster.t+k.monster.time+2?dd(k.monster.q,Ae-k.monster.t).off:0,Me.call=Ge,Me.site={n:_i.filter(he=>he.t<=de).length,wipe:Ae>tn.clear?1-ye:_t((de-_i[0].t)/.5),live:_t((de-ld)/.6),t:de},Me.cut=Ae>tn.clear?9*(1-ye):(Ae-k.video.t-k.video.tap)/.32,Me.ad=Ae>tn.clear?1-ye:oe<0?0:oe<.5?.3*_t(oe/.5):.3+.7*gd((oe-.42)/.7),Me.talk=Ae>tn.clear+.6?-1:Ae-k.callready.t-.5,Me.use={};for(let he of t.stops)Me.use[he.id]=Ae>he.t-5&&Ae<he.t+he.time+1.2||Ae>tn.clear-.1&&Ae<tn.clear+1;R.forEach((he,Ee)=>{let y=de-_i[Ee].t;he.visible=y>=0&&y<.5,he.material.opacity=Math.max(0,.95-y*1.9)});let v=ce.stop,te=ce.u,pe=(he,Ee)=>_t(te/he)*_t((v.time-te)/Ee),ae=null;if(v?.kind==="type"){let he=ud.map(Fe=>wd(Fe,te)),Ee=[0,0];for(let Fe=0;Fe<=8;Fe++){let Se=ud.map(ke=>wd(ke,te+Fe*.045));Ee[0]+=(Se[0].x+Se[1].x)/18,Ee[1]+=(Se[0].z+Se[1].z)/18}ae={f:he,w:pe(.45,.4),busy:_t((te-.6)/.35)*_t((jh+.12-te)/.3)};let y=se(Ee[0],Ee[1]+.07);h.position.lerp(y.setY(0),ae.w),Y+=Math.atan2(Math.sin(I-Y),Math.cos(I-Y))*ae.w}if(h.position.y=ge(h.position),h.rotation.y=Y,ae){let he=Math.max(0,Math.abs(ae.f[0].x-ae.f[1].x)*.75/2-.1);h.position.y-=ae.w*(.035+he*he*1.5)*fo(.4,1,ae.busy)-ae.busy*.02*Math.abs(Math.sin(te*Math.PI/.215)),h.updateMatrixWorld(!0);let Ee=G(-1,0,0).applyQuaternion(h.quaternion);ae.f.forEach((y,Fe)=>T(Fe?"r":"l",se(y.x,y.z),y.up,ae.w));for(let[y,Fe]of[["l",-1],["r",1]])b(y,g("upperarm_"+y).addScaledVector(Ee,Fe*(.24+.05*Math.sin(te*13+Fe))).add(G(0,-.2+.08*Math.sin(te*14.6+Fe*1.4),0)).addScaledVector(G(0,0,1).applyQuaternion(h.quaternion),.12),ae.busy*.9,.1)}else if(v){let he=i[v.id];h.updateMatrixWorld(!0);let Ee=he.point(v.look[0],v.look[1]),y=Math.atan2(Ee.x-h.position.x,Ee.z-h.position.z)-Y;y=Math.atan2(Math.sin(y),Math.cos(y)),h.rotation.y=Y+y*pe(.5,.5),h.updateMatrixWorld(!0),f.updateMatrixWorld(!0);let Fe=Math.abs(te-v.tap),Se=()=>he.point(v.x,v.y,.012+.11*Math.min(1,Fe/.28));if(v.kind==="talk")B(te,_t((te-.4)/.5)*_t((v.time-.9-te)/.5));else if(v.kind==="call")b(v.arm,Se(),_t((.95-Fe)/.4)),B(te,_t((te-2.05)/.45)*_t((v.time-.15-te)/.4));else if(v.kind==="swipe"){let ke=te-v.tap;b(v.arm,he.point(v.x,fo(v.lo,v.hi,_t(ke/.5)),.012+.1*Math.max(_t(-ke/.3),_t((ke-.5)/.2))),pe(.55,.4)*_t((v.tap+1.1-te)/.4))}else if(v.q&&te>v.tap+1.5){let ke=dd(v.q,te);b(v.arm,he.point(v.q.x,ke.y,.012+ke.lift*.1),_t((te-v.q.list[0][0]+.75)/.35)*_t((v.q.list.at(-1)[0]+1-te)/.35))}else b(v.arm,Se(),_t((.95-Fe)/.4))}a.position.y=-2*h.position.y,U.position.y=.007+Math.max(0,ge(h.position)-h.position.y)+(ae?.04:0),c[0].forEach((he,Ee)=>{c[1][Ee].quaternion.copy(he.quaternion),c[1][Ee].position.copy(he.position)})},Me.walk(0),Me};var WP={intro:["#eef0ea","#ccd5ca"],voicemail:["#e3ebe2","#b9cabb",3.5,-.38],monster:["#efe9dd","#d3c5ab",5.6,-.42],website:["#e2eaec","#b7c9ce",4.7,-.42],marketing:["#f1e5de","#d9bcab",3.75,-.4],callready:["#e4e9f0","#bcc8d8",4.5,-.3],setter:["#e8ebdc","#c4cba6",4.5,-.3],video:["#ebe6ea","#c8bcc8",4.7,-.34]},HP=[{id:"intro"},...ho],F0=()=>new Promise(o=>GP(o)),GP=o=>window.requestIdleCallback?requestIdleCallback(o,{timeout:120}):setTimeout(o,8);async function H7(o){let{stage:e,P:t,still:n}=o,i=document.querySelector("#gl"),r=1,s=1,p;try{p=new b0({canvas:i,antialias:!0,alpha:!!o.stills})}catch{return}let h=await new FontFace("Phone UI",`url(${Tc})`,{weight:"100 900",display:"swap"}).load().catch(()=>0);h&&document.fonts.add(h),p.setPixelRatio(Math.min(devicePixelRatio,1.75)),p.toneMapping=os,p.shadowMap.enabled=!0,p.shadowMap.type=eo,p.autoClear=!1;let a=new ri,f=new Et(24,1,.1,100),l=new bi(p);a.environment=l.fromScene(new A0,.04).texture,a.environmentIntensity=.6;let c=new Ji("#fff3df",2);c.position.set(-4,7.5,5),c.castShadow=!0,c.shadow.mapSize.setScalar(innerWidth<800?1024:2048),c.shadow.radius=7,c.shadow.normalBias=.03,Object.assign(c.shadow.camera,{left:-7,right:7,top:6,bottom:-4,far:24}),a.add(c);let d=(v,te,pe)=>{let ae=document.createElement("canvas");ae.width=v,ae.height=te,pe(ae.getContext("2d"),v,te);let he=new ai(ae);return he.colorSpace=xt,he},u=d(256,256,v=>{let te=v.createRadialGradient(128,128,0,128,128,128);te.addColorStop(0,"#0c1a14b0"),te.addColorStop(.45,"#0c1a1450"),te.addColorStop(1,"#0c1a1400"),v.fillStyle=te,v.fillRect(0,0,256,256)}),U=d(256,256,v=>{v.fillStyle="#000",v.fillRect(0,0,256,256);let te=v.createRadialGradient(128,128,40,128,128,128);te.addColorStop(0,"#d2d2d2"),te.addColorStop(1,"#000"),v.fillStyle=te,v.fillRect(0,0,256,256)});U.colorSpace=bn;let _=new nt(new Yt(40,40),new jr({color:"#16241c",opacity:.2}));_.rotation.x=-Math.PI/2,_.position.y=.004,_.receiveShadow=!0,_.renderOrder=3,a.add(_);let w=v=>v==="voicemail"?ao(p):ad[v](p,v==="marketing"&&[["Your business",["Your ad","goes","here."],"Seen by people near you","Contact us",1,"#ffffff"],["Your business",["More","calls."],"More bookings. More sales.","Contact us",0,"#ffffff"]]),x={},S=[];for(let v of ho)x[v.id]=w(v.id),await F0();let m,G=!1,O=(v,te)=>{let pe=x[v].userData;if(v==="monster"){let ae=x.monster.getObjectByName("ad").userData;ae.off=G?m.off:0,ae.story=G?m.at<tn.back?m.at-tn.land:-99:null,ae.add=G?m.at-tn.add:0}if(v==="voicemail"&&G){pe.keys=985;let ae=m.call;return pe.show(ae<-4.6||ae>6.5?"idle":ae<0?"ring":"live",te,ae<5?.5:0),ae>-4.5&&ae<-1&&(ae+9)%2<1.1?Math.sin(te*58)*.022:0}if(pe.keys=1290,G&&v==="website")return pe.tick(te,m.site),0;if(G&&v==="video")return pe.tick(te,m.cut),0;if(G&&v==="marketing")return pe.tick(te,m.ad),0;if(G&&v==="callready")return pe.tick(te,m.talk),0;if(v==="voicemail"){let ae=te%9;return pe.show(ae<4?"ring":"live",te,.5),ae<4&&!n&&ae%2<1.1?Math.sin(te*58)*.022:0}return pe.tick?.(te),0},g=v=>{let te=new Map;v.traverse(ae=>{te.set(ae,ae.userData),ae.userData={}});let pe=v.clone(!0);return te.forEach((ae,he)=>he.userData=ae),pe},H=(v,te,pe,ae,he,Ee,y=x[te])=>{let Fe=new dt,Se=new dt,ke=new Rt,re=new C,ht=new C,Ce=g(y);Ce.position.set(0,0,0),Ce.rotation.set(0,0,0),Ce.traverse(ie=>{ie.isMesh&&(ie.castShadow=!0)}),Se.add(Ce),Se.updateMatrixWorld(!0),ke.setFromObject(Ce),ke.getSize(ht),ke.getCenter(re),Ce.position.set(-re.x,-ke.min.y,-re.z);let Le=pe/Math.max(ht.x,ht.y);Se.scale.setScalar(Le),Fe.add(Se);let D=new dt,P=Se.clone(!0);P.traverse(ie=>ie.castShadow=!1),D.add(P),D.scale.y=-1,Fe.add(D);let $=new nt(new Yt(1,1),new It({map:u,transparent:!0,depthWrite:!1,toneMapped:!1}));$.rotation.x=-Math.PI/2,$.position.y=.006,$.scale.set(ht.x*Le*1.45,Math.max(ht.z*Le*1.7,.9),1),$.renderOrder=2,Fe.add($),Fe.position.set(ae,0,he),Fe.rotation.y=Ee,v.add(Fe),Fe.userData={id:te,ry:Ee,inner:Se,copy:P},(v.userData.list??=[]).push(Fe)},E=()=>{[r,s]=o.size(),p.setSize(r,s,!1),f.aspect=r/s,f.updateProjectionMatrix()};E(),addEventListener("resize",E),await id();for(let v of ho)O(v.id,6.2),await F0();for(let v of HP){await F0();let te=new dt,[pe,ae,he,Ee]=WP[v.id];te.visible=!1,a.add(te),S.push(te),te.userData.bg=d(4,512,(Fe,Se,ke)=>{let re=Fe.createLinearGradient(0,0,0,ke);re.addColorStop(0,pe),re.addColorStop(.5,pe),re.addColorStop(.78,ae),re.addColorStop(1,pe),Fe.fillStyle=re,Fe.fillRect(0,0,Se,ke)});let y=new nt(new Yt(17,17),new It({color:ae,alphaMap:U,transparent:!0,depthWrite:!1,toneMapped:!1}));if(y.rotation.x=-Math.PI/2,y.renderOrder=1,te.add(y),v.id!=="intro"){H(te,v.id,he,0,0,Ee);continue}H(te,"marketing",3.3,1.3,-1.5,-.3),H(te,"video",2.9,-.95,-1.3,.1),H(te,"website",2.05,-1.65,.3,.42),H(te,"monster",1.95,.66,-.05,-.18,x.monster.getObjectByName("ad")),H(te,"voicemail",1.75,-.55,.85,.2),H(te,"callready",1.5,1.95,.35,-.45)}for(let v of S){v.visible=!0,v.updateMatrixWorld(!0);let te=new Rt;v.userData.list.forEach(he=>{he.rotation.y=he.userData.ry,he.updateMatrixWorld(!0),te.expandByObject(he.userData.inner,!0)});let pe=te.getSize(new C),ae=te.getCenter(new C);v.userData.w=pe.x*1.04,v.userData.h=pe.y,v.userData.d=pe.z,v.userData.dx=-ae.x,v.userData.list.forEach(he=>he.position.x-=ae.x),v.visible=!1}let X=S[0],b={x:4.3,z:3.5,mid:-.45,at:1.02};H(X,"monster",1.71,0,0,0,x.monster.getObjectByName("car"));let F=X.userData.list.pop(),T=[];F.traverse(v=>v.name==="wheel"&&(v.rotation.order="YXZ",T.push(v))),X.userData.w=8.1,X.userData.h+=.35;let B=1440,R=[0],L=v=>new C(b.x*Math.cos(v),0,b.mid+b.z*Math.sin(v));for(let v=1;v<=B;v++)R.push(R[v-1]+L(b.at+v/B*Math.PI*2).distanceTo(L(b.at+(v-1)/B*Math.PI*2)));let I=F.userData.inner.scale.x,j=F.children.at(-1),z=j.scale.clone(),Z=L(b.at),se=new C(-b.x*Math.sin(b.at),0,b.z*Math.cos(b.at)).normalize(),ge=v=>kn.smoothstep(v,0,1),Ie=0,k=null;F.userData.inner.rotation.order=F.userData.copy.rotation.order="YXZ";let we=v=>{let{total:te,start:pe,lap:ae,lift:he,land:Ee,back:y}=tn,Fe=new C,Se=new C,ke=1,re=0,ht=0,Ce=!0;if(v<pe)Fe.copy(Z),Se.copy(se);else if(v<ae){let P=ae-pe,$=v-pe,ie=R[B]/(P-1.4),ne=$<1.4?ie*$*$/2/1.4:$>P-1.4?R[B]-ie*(P-$)**2/2/1.4:ie*($-1.4/2),ue=0,xe=B;for(;xe-ue>1;){let ee=ue+xe>>1;R[ee]<=ne?ue=ee:xe=ee}let K=b.at+(ue+(ne-R[ue])/(R[xe]-R[ue]))/B*Math.PI*2;Fe.copy(L(K)),Se.set(-b.x*Math.sin(K),0,b.z*Math.cos(K)),ht=-b.x*b.z/Se.length()**3,re=ne}else if(v<he)Fe.copy(Z),Se.copy(se),re=R[B];else if(v<Ee){k??=new zo(Z,Z.clone().addScaledVector(se,1.7),new C(.66+X.userData.dx,.3,2.3),new C(.66+X.userData.dx,.93,.02));let D=(v-he)/(Ee-he),P=D*D*(2-D);k.getPoint(P,Fe),k.getTangent(Math.min(.999,Math.max(.001,P)),Se),ke=kn.lerp(1,.05,ge((P-.2)/.8)),re=R[B]+P*3}else if(v<y)Ce=!1;else{let D=1-(v-y)/(te-y),P=8*D**1.5;Fe.copy(Z).addScaledVector(se,-P),Se.copy(se),re=-P}if(F.visible=Ce,!Ce)return;F.position.set(Fe.x,0,Fe.z),F.rotation.y=Math.atan2(Se.x,Se.z);let Le=-Math.atan2(Se.y,Math.hypot(Se.x,Se.z));for(let D of[F.userData.inner,F.userData.copy])D.position.y=Fe.y,D.rotation.x=Le,D.scale.setScalar(I*ke);j.scale.copy(z).multiplyScalar(ke),j.material.opacity=Math.max(0,1-Fe.y*2.2);for(let D of T)D.rotation.x+=(re-Ie)/(D.position.y*I*.72),D.position.z>0&&(D.rotation.y=kn.clamp(ht*1.5,-.5,.5));Ie=re};we(0);let be=(v,te,pe)=>{let ae=X.userData.list.find(he=>he.userData.id===v).userData.inner.getObjectByName(te);return{point:(he,Ee,y=0)=>{ae.updateWorldMatrix(!0,!1);let Fe=ae.getWorldPosition(new C),Se=ae.getWorldScale(new C).x;return ae.localToWorld(new C(he*pe,(Ee-Fe.y)/Se,0)).add(new C(0,0,y).applyQuaternion(ae.getWorldQuaternion(new Xt)))}}},Me=v=>X.userData.list.find(te=>te.userData.id===v).userData.inner;m=await xd(X,u,Ud(tn.total,...fd),0,{monster:be("monster","scr",.596),voicemail:be("voicemail","scr",.596),video:be("video","pad",1.55),marketing:be("marketing","pad",.81),callready:be("callready","pad",1.3)},Me("website"),Me("marketing").getObjectByName("base"));for(let v of S)v.visible=!0,await p.compileAsync(v,f,a),v.visible=!1,await F0();if(o.stills)return o.stills({r:p,scene:a,cam:f,rooms:S,tick:O,tools:ho,front:()=>{G=!0;for(let v of ho)O(v.id,6.2)}});o.on();let Q=0,ce=.016,Ae=0,Pe=0,ye=0,Ye=0,Y=!0,de=0,oe=0;new IntersectionObserver(v=>Y=v[0].isIntersecting).observe(e);let Ge=(v,te,pe,ae)=>{let he=S[v];if(!he||pe<1||!he.userData.h)return;S.forEach(P=>P.visible=P===he),a.background=he.userData.bg;let Ee=r<800,y=v===0;y&&!n&&(m.walk(Q),we(m.at));for(let P of he.userData.list){let $=P.userData,ie=$.shake||0;P.rotation.y=$.ry+(n?0:Math.sin(ae*.55+v)*(y?.03:.1))+ye*(y?.12:.5),$.inner.rotation.z=ie,$.copy.rotation.z=ie}let Fe=he.userData,Se=Ee?78:104,ke=Ee?t[v].firstElementChild.offsetTop-14:s-128,re=Math.max(.12,(ke-Se)/s)*.9,ht=Ee?.84:.47,Ce=.4251,Le=Math.max(Fe.h/(re*Ce),Fe.w/(ht*Ce*r/s))+Fe.d*.5,D=Fe.h/2;f.position.set(-ye*.5,D+Le*.085+Ye*.4,Le),f.lookAt(0,D,0),f.setViewOffset(r,s,Ee?0:-r*.215,(.5-(Se+ke)/2/s)*s,r,s),p.setScissor(te,0,pe,s),p.clear(),p.render(a,f)};p.setAnimationLoop(v=>{let te=oe?Math.min(.4,(v-oe)/1e3):.016,pe=Q=Math.min(.05,te),{mx:ae,my:he}=o;oe=v,o.step(te);let{cur:Ee,to:y,p:Fe,dir:Se}=o;if(ce=ce*.85+te*.15,Y&&S.length&&v-Ae>700&&ce>.03&&Pe<3&&(Pe++,Ae=v,p.setPixelRatio([0,1,.75,.6][Pe]),Pe>1&&(c.castShadow=!1),E()),!Y||!S.length)return;de++;let ke=n?6.2:v/1e3;G=!n&&Ee===0&&y===null,ye=kn.damp(ye,n||r<800?0:ae,3,pe),Ye=kn.damp(Ye,n||r<800?0:he,3,pe);let re=[Ee,y].filter(Ce=>Ce!==null);if(ho.forEach((Ce,Le)=>{if(re.includes(Le+1)||re.includes(0)&&((de+Le)%5===0||G&&m.use[Ce.id])){let D=O(Ce.id,ke);S.forEach(P=>P.userData.list.forEach($=>{$.userData.id===Ce.id&&($.userData.shake=D)}))}}),p.setScissorTest(!0),de===2&&document.body.classList.add("ready"),y===null)return Ge(Ee,0,r,ke);let ht=Math.round(Se>0?r*(1-Fe):r*Fe);Ge(Se>0?Ee:y,0,ht,ke),p.shadowMap.needsUpdate=!0,Ge(Se>0?y:Ee,ht,r-ht,ke)})}export{H7 as start};
