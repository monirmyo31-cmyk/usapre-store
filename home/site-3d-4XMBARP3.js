var Qc=0,Uh=1,qc=2;var qi=1,Yc=2,Io=3,$n=0,Rt=1,en=2,Yi=0,Lo=1,xh=2,Ph=3,mh=4,jc=5;var ji=100,Zc=101,Kc=102,Jc=103,ef=104,tf=200,nf=201,of=202,sf=203,Oh=204,Wh=205,rf=206,af=207,hf=208,pf=209,cf=210,ff=211,lf=212,df=213,uf=214,Yr=0,jr=1,Zr=2,xo=3,Kr=4,Jr=5,ea=6,ta=7,Ga=0,wf=1,_f=2,In=0,Hh=1,Gh=2,Dh=3,Sh=4,Xh=5,bh=6,zs=7,nh="attached",gf="detached",yh=300,ci=301,mi=302,Qs=303,qs=304,gi=1e3,fn=1001,Po=1002,xt=1003,No=1004;var Ys=1005;var vt=1006,Da=1007;var Ln=1008;var tn=1009,Ah=1010,vh=1011,Vo=1012,Sa=1013,Hn=1014,Zt=1015,Gn=1016,Xa=1017,ba=1018,Zi=1020,Th=35902,Eh=35899,Fh=1021,Mh=1022,un=1023,Tn=1026,Nn=1027,ya=1028,Aa=1029,Oi=1030,va=1031;var Ta=1033,js=33776,Zs=33777,Ks=33778,Js=33779,Ea=35840,Fa=35841,Ma=35842,Ca=35843,Ba=36196,Ra=37492,$a=37496,Ia=37488,La=37489,er=37490,Na=37491,Va=37808,ka=37809,za=37810,Qa=37811,qa=37812,Ya=37813,ja=37814,Za=37815,Ka=37816,Ja=37817,e0=37818,t0=37819,n0=37820,i0=37821,o0=36492,s0=36494,r0=36495,a0=36283,h0=36284,tr=36285,p0=36286;var Mi=2300,Ci=2301,Qr=2302,ih=2303,oh=2400,sh=2401,rh=2402,Uf=2500;var Ch=0,nr=1,ko=2,xf=3200;var ir=0,Pf=1,Dn="",_t="srgb",Yt="srgb-linear",gs="linear",ft="srgb";var qr=7680;var mf=519,Of=512,Wf=513,Hf=514,Bh=515,Gf=516,Df=517,Rh=518,$h=519,Ih=35044;var Lh="300 es",ln=2e3,mo=2001;function ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var td={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(td.Float16Array=Float16Array);function nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=Oo("canvas");return i.style.display="block",i}var Kp={},Wo=null;function Us(...i){let e="THREE."+i.shift();Wo?Wo("log",e,...i):console.log(e,...i)}function Xf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Me(...i){i=Xf(i);let e="THREE."+i.shift();if(Wo)Wo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=Xf(i);let e="THREE."+i.shift();if(Wo)Wo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dn(...i){let e=i.join(" ");e in Kp||(Kp[e]=!0,Me(...i))}function bf(i,e,t){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var yf={[Yr]:Yr,[Zr]:ea,[Kr]:Kr,[xo]:Jr,[jr]:jr,[ea]:Zr,[ta]:ta,[Jr]:xo},En=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let o=n[e];if(o!==void 0){let s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jp=1234567,ds=Math.PI/180,Bi=180/Math.PI;function Sn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Nh(i,e){return(i%e+e)%e}function id(i,e,t,n,o){return n+(i-e)*(o-n)/(t-e)}function od(i,e,t){return i!==e?(t-i)/(e-i):0}function us(i,e,t){return(1-t)*i+t*e}function sd(i,e,t,n){return us(i,e,1-Math.exp(-t*n))}function rd(i,e=1){return e-Math.abs(Nh(i,e*2)-e)}function ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cd(i,e){return i+Math.random()*(e-i)}function fd(i){return i*(.5-Math.random())}function ld(i){i!==void 0&&(Jp=i);let e=Jp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dd(i){return i*ds}function ud(i){return i*Bi}function wd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _d(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function or(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gd(i,e,t,n,o){let s=Math.cos,r=Math.sin,a=s(t/2),p=r(t/2),h=s((e+n)/2),c=r((e+n)/2),f=s((e-n)/2),l=r((e-n)/2),d=s((n-e)/2),_=r((n-e)/2);switch(o){case"XYX":i.set(a*c,p*f,p*l,a*h);break;case"YZY":i.set(p*l,a*c,p*f,a*h);break;case"ZXZ":i.set(p*f,p*l,a*c,a*h);break;case"XZX":i.set(a*c,p*_,p*d,a*h);break;case"YXY":i.set(p*d,a*c,p*_,a*h);break;case"ZYZ":i.set(p*_,p*d,a*c,a*h);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function c0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=c0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=c0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Wi={DEG2RAD:ds,RAD2DEG:Bi,generateUUID:Sn,clamp:Ze,euclideanModulo:Nh,mapLinear:id,inverseLerp:od,lerp:us,damp:sd,pingpong:rd,smoothstep:ad,smootherstep:hd,randInt:pd,randFloat:cd,randFloatSpread:fd,seededRandom:ld,degToRad:dd,radToDeg:ud,isPowerOfTwo:wd,ceilPowerOfTwo:_d,floorPowerOfTwo:or,setQuaternionFromProperEuler:gd,normalize:kh,denormalize:Vh},fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6],this.y=o[1]*t+o[4]*n+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),o=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*o+e.x,this.y=s*o+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=o}static slerpFlat(e,t,n,o,s,r,a){let p=n[o+0],h=n[o+1],c=n[o+2],f=n[o+3],l=s[r+0],d=s[r+1],_=s[r+2],U=s[r+3];if(f!==U||p!==l||h!==d||c!==_){let w=p*l+h*d+c*_+f*U;w<0&&(l=-l,d=-d,_=-_,U=-U,w=-w);let u=1-a;if(w<.9995){let x=Math.acos(w),W=Math.sin(x);u=Math.sin(u*x)/W,a=Math.sin(a*x)/W,p=p*u+l*a,h=h*u+d*a,c=c*u+_*a,f=f*u+U*a}else{p=p*u+l*a,h=h*u+d*a,c=c*u+_*a,f=f*u+U*a;let x=1/Math.sqrt(p*p+h*h+c*c+f*f);p*=x,h*=x,c*=x,f*=x}}e[t]=p,e[t+1]=h,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,o,s,r){let a=n[o],p=n[o+1],h=n[o+2],c=n[o+3],f=s[r],l=s[r+1],d=s[r+2],_=s[r+3];return e[t]=a*_+c*f+p*d-h*l,e[t+1]=p*_+c*l+h*f-a*d,e[t+2]=h*_+c*d+a*l-p*f,e[t+3]=c*_-a*f-p*l-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,o){return this._x=e,this._y=t,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,o=e._y,s=e._z,r=e._order,a=Math.cos,p=Math.sin,h=a(n/2),c=a(o/2),f=a(s/2),l=p(n/2),d=p(o/2),_=p(s/2);switch(r){case"XYZ":this._x=l*c*f+h*d*_,this._y=h*d*f-l*c*_,this._z=h*c*_+l*d*f,this._w=h*c*f-l*d*_;break;case"YXZ":this._x=l*c*f+h*d*_,this._y=h*d*f-l*c*_,this._z=h*c*_-l*d*f,this._w=h*c*f+l*d*_;break;case"ZXY":this._x=l*c*f-h*d*_,this._y=h*d*f+l*c*_,this._z=h*c*_+l*d*f,this._w=h*c*f-l*d*_;break;case"ZYX":this._x=l*c*f-h*d*_,this._y=h*d*f+l*c*_,this._z=h*c*_-l*d*f,this._w=h*c*f+l*d*_;break;case"YZX":this._x=l*c*f+h*d*_,this._y=h*d*f+l*c*_,this._z=h*c*_-l*d*f,this._w=h*c*f-l*d*_;break;case"XZY":this._x=l*c*f-h*d*_,this._y=h*d*f-l*c*_,this._z=h*c*_+l*d*f,this._w=h*c*f+l*d*_;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,o=Math.sin(n);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],o=t[4],s=t[8],r=t[1],a=t[5],p=t[9],h=t[2],c=t[6],f=t[10],l=n+a+f;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(c-p)*d,this._y=(s-h)*d,this._z=(r-o)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(c-p)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-h)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(p+c)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(r-o)/d,this._x=(s+h)/d,this._y=(p+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let o=Math.min(1,t/n);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,o=e._y,s=e._z,r=e._w,a=t._x,p=t._y,h=t._z,c=t._w;return this._x=n*c+r*a+o*h-s*p,this._y=o*c+r*p+s*a-n*h,this._z=s*c+r*h+n*p-o*a,this._w=r*c-n*a-o*p-s*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,o=e._y,s=e._z,r=e._w,a=this.dot(e);a<0&&(n=-n,o=-o,s=-s,r=-r,a=-a);let p=1-t;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);p=Math.sin(p*h)/c,t=Math.sin(t*h)/c,this._x=this._x*p+n*t,this._y=this._y*p+o*t,this._z=this._z*p+s*t,this._w=this._w*p+r*t,this._onChangeCallback()}else this._x=this._x*p+n*t,this._y=this._y*p+o*t,this._z=this._z*p+s*t,this._w=this._w*p+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*o,this.y=s[1]*t+s[4]*n+s[7]*o,this.z=s[2]*t+s[5]*n+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,o=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,o=this.z,s=e.x,r=e.y,a=e.z,p=e.w,h=2*(r*o-a*n),c=2*(a*t-s*o),f=2*(s*n-r*t);return this.x=t+p*h+r*f-a*c,this.y=n+p*c+a*h-s*f,this.z=o+p*f+s*c-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*o,this.y=s[1]*t+s[5]*n+s[9]*o,this.z=s[2]*t+s[6]*n+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,o=e.y,s=e.z,r=t.x,a=t.y,p=t.z;return this.x=o*p-s*a,this.y=s*r-n*p,this.z=n*a-o*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return S0.copy(this).projectOnVector(e),this.sub(S0)}reflect(e){return this.sub(S0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,o=this.z-e.z;return t*t+n*n+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let o=Math.sin(t)*e;return this.x=o*Math.sin(n),this.y=Math.cos(t)*e,this.z=o*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},S0=new F,ec=new sn,ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,o,s,r,a,p,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,o,s,r,a,p,h)}set(e,t,n,o,s,r,a,p,h){let c=this.elements;return c[0]=e,c[1]=o,c[2]=a,c[3]=t,c[4]=s,c[5]=p,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,o=t.elements,s=this.elements,r=n[0],a=n[3],p=n[6],h=n[1],c=n[4],f=n[7],l=n[2],d=n[5],_=n[8],U=o[0],w=o[3],u=o[6],x=o[1],W=o[4],P=o[7],D=o[2],H=o[5],g=o[8];return s[0]=r*U+a*x+p*D,s[3]=r*w+a*W+p*H,s[6]=r*u+a*P+p*g,s[1]=h*U+c*x+f*D,s[4]=h*w+c*W+f*H,s[7]=h*u+c*P+f*g,s[2]=l*U+d*x+_*D,s[5]=l*w+d*W+_*H,s[8]=l*u+d*P+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],p=e[6],h=e[7],c=e[8];return t*r*c-t*a*h-n*s*c+n*a*p+o*s*h-o*r*p}invert(){let e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],p=e[6],h=e[7],c=e[8],f=c*r-a*h,l=a*p-c*s,d=h*s-r*p,_=t*f+n*l+o*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let U=1/_;return e[0]=f*U,e[1]=(o*h-c*n)*U,e[2]=(a*n-o*r)*U,e[3]=l*U,e[4]=(c*t-o*p)*U,e[5]=(o*s-a*t)*U,e[6]=d*U,e[7]=(n*p-h*t)*U,e[8]=(r*t-n*s)*U,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,o,s,r,a){let p=Math.cos(s),h=Math.sin(s);return this.set(n*p,n*h,-n*(p*r+h*a)+r+e,-o*h,o*p,-o*(-h*r+p*a)+a+t,0,0,1),this}scale(e,t){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(X0.makeScale(e,t)),this}rotate(e){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(X0.makeRotation(-e)),this}translate(e,t){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(X0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let o=0;o<9;o++)if(t[o]!==n[o])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},X0=new ze,tc=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let i={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ft&&(o.r=ei(o.r),o.g=ei(o.g),o.b=ei(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ft&&(o.r=Uo(o.r),o.g=Uo(o.g),o.b=Uo(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Dn?gs:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yt]:{primaries:e,whitePoint:n,transfer:gs,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var Je=Ud();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var io,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{io===void 0&&(io=Oo("canvas")),io.width=e.width,io.height=e.height;let o=io.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),n=io}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let o=n.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=ei(s[r]/255)*255;return n.putImageData(o,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xd=0,Ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(b0(o[r].image)):s.push(b0(o[r]))}else s=b0(o);n.url=s}return t||(e.images[this.uuid]=n),n}};function b0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var Pd=0,y0=new F,Tt=class i extends En{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fn,o=fn,s=vt,r=Ln,a=un,p=tn,h=i.DEFAULT_ANISOTROPY,c=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Sn(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=p,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(y0).x}get height(){return this.source.getSize(y0).y}get depth(){return this.source.getSize(y0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Me(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){Me(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&n&&o.isVector2&&n.isVector2||o&&n&&o.isVector3&&n.isVector3||o&&n&&o.isMatrix3&&n.isMatrix3?o.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=yh;Tt.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,o=1){this.x=e,this.y=t,this.z=n,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,o){return this.x=e,this.y=t,this.z=n,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,o,s,p=e.elements,h=p[0],c=p[4],f=p[8],l=p[1],d=p[5],_=p[9],U=p[2],w=p[6],u=p[10];if(Math.abs(c-l)<.01&&Math.abs(f-U)<.01&&Math.abs(_-w)<.01){if(Math.abs(c+l)<.1&&Math.abs(f+U)<.1&&Math.abs(_+w)<.1&&Math.abs(h+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let W=(h+1)/2,P=(d+1)/2,D=(u+1)/2,H=(c+l)/4,g=(f+U)/4,G=(_+w)/4;return W>P&&W>D?W<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(W),o=H/n,s=g/n):P>D?P<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(P),n=H/o,s=G/o):D<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(D),n=g/s,o=G/s),this.set(n,o,s,t),this}let x=Math.sqrt((w-_)*(w-_)+(f-U)*(f-U)+(l-c)*(l-c));return Math.abs(x)<.001&&(x=1),this.x=(w-_)/x,this.y=(f-U)/x,this.z=(l-c)/x,this.w=Math.acos((h+d+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends En{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let o=n.count;for(let s=0;s<o;s++)this.textures[s]=new Tt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],p=a.images?a.images[0]:a.image;p.width=e,p.height=t,p.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=p.depth>1)}let o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let o=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xs=class extends Tt{constructor(e=null,t=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:o},this.magFilter=xt,this.minFilter=xt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends Tt{constructor(e=null,t=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:o},this.magFilter=xt,this.minFilter=xt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,o,s,r,a,p,h,c,f,l,d,_,U,w){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,o,s,r,a,p,h,c,f,l,d,_,U,w)}set(e,t,n,o,s,r,a,p,h,c,f,l,d,_,U,w){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=o,u[1]=s,u[5]=r,u[9]=a,u[13]=p,u[2]=h,u[6]=c,u[10]=f,u[14]=l,u[3]=d,u[7]=_,u[11]=U,u[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,o=1/oo.setFromMatrixColumn(e,0).length(),s=1/oo.setFromMatrixColumn(e,1).length(),r=1/oo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*o,t[1]=n[1]*o,t[2]=n[2]*o,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,o=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),p=Math.cos(o),h=Math.sin(o),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let l=r*c,d=r*f,_=a*c,U=a*f;t[0]=p*c,t[4]=-p*f,t[8]=h,t[1]=d+_*h,t[5]=l-U*h,t[9]=-a*p,t[2]=U-l*h,t[6]=_+d*h,t[10]=r*p}else if(e.order==="YXZ"){let l=p*c,d=p*f,_=h*c,U=h*f;t[0]=l+U*a,t[4]=_*a-d,t[8]=r*h,t[1]=r*f,t[5]=r*c,t[9]=-a,t[2]=d*a-_,t[6]=U+l*a,t[10]=r*p}else if(e.order==="ZXY"){let l=p*c,d=p*f,_=h*c,U=h*f;t[0]=l-U*a,t[4]=-r*f,t[8]=_+d*a,t[1]=d+_*a,t[5]=r*c,t[9]=U-l*a,t[2]=-r*h,t[6]=a,t[10]=r*p}else if(e.order==="ZYX"){let l=r*c,d=r*f,_=a*c,U=a*f;t[0]=p*c,t[4]=_*h-d,t[8]=l*h+U,t[1]=p*f,t[5]=U*h+l,t[9]=d*h-_,t[2]=-h,t[6]=a*p,t[10]=r*p}else if(e.order==="YZX"){let l=r*p,d=r*h,_=a*p,U=a*h;t[0]=p*c,t[4]=U-l*f,t[8]=_*f+d,t[1]=f,t[5]=r*c,t[9]=-a*c,t[2]=-h*c,t[6]=d*f+_,t[10]=l-U*f}else if(e.order==="XZY"){let l=r*p,d=r*h,_=a*p,U=a*h;t[0]=p*c,t[4]=-f,t[8]=h*c,t[1]=l*f+U,t[5]=r*c,t[9]=d*f-_,t[2]=_*f-d,t[6]=a*c,t[10]=U*f+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(md,e,Od)}lookAt(e,t,n){let o=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),li.crossVectors(n,nn),li.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),li.crossVectors(n,nn)),li.normalize(),wr.crossVectors(nn,li),o[0]=li.x,o[4]=wr.x,o[8]=nn.x,o[1]=li.y,o[5]=wr.y,o[9]=nn.y,o[2]=li.z,o[6]=wr.z,o[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,o=t.elements,s=this.elements,r=n[0],a=n[4],p=n[8],h=n[12],c=n[1],f=n[5],l=n[9],d=n[13],_=n[2],U=n[6],w=n[10],u=n[14],x=n[3],W=n[7],P=n[11],D=n[15],H=o[0],g=o[4],G=o[8],b=o[12],S=o[1],A=o[5],C=o[9],v=o[13],M=o[2],R=o[6],V=o[10],$=o[14],Z=o[3],z=o[7],J=o[11],le=o[15];return s[0]=r*H+a*S+p*M+h*Z,s[4]=r*g+a*A+p*R+h*z,s[8]=r*G+a*C+p*V+h*J,s[12]=r*b+a*v+p*$+h*le,s[1]=c*H+f*S+l*M+d*Z,s[5]=c*g+f*A+l*R+d*z,s[9]=c*G+f*C+l*V+d*J,s[13]=c*b+f*v+l*$+d*le,s[2]=_*H+U*S+w*M+u*Z,s[6]=_*g+U*A+w*R+u*z,s[10]=_*G+U*C+w*V+u*J,s[14]=_*b+U*v+w*$+u*le,s[3]=x*H+W*S+P*M+D*Z,s[7]=x*g+W*A+P*R+D*z,s[11]=x*G+W*C+P*V+D*J,s[15]=x*b+W*v+P*$+D*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],o=e[8],s=e[12],r=e[1],a=e[5],p=e[9],h=e[13],c=e[2],f=e[6],l=e[10],d=e[14],_=e[3],U=e[7],w=e[11],u=e[15],x=p*d-h*l,W=a*d-h*f,P=a*l-p*f,D=r*d-h*c,H=r*l-p*c,g=r*f-a*c;return t*(U*x-w*W+u*P)-n*(_*x-w*D+u*H)+o*(_*W-U*D+u*g)-s*(_*P-U*H+w*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],o=e[8],s=e[1],r=e[5],a=e[9],p=e[2],h=e[6],c=e[10];return t*(r*c-a*h)-n*(s*c-a*p)+o*(s*h-r*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],o=e[2],s=e[3],r=e[4],a=e[5],p=e[6],h=e[7],c=e[8],f=e[9],l=e[10],d=e[11],_=e[12],U=e[13],w=e[14],u=e[15],x=t*a-n*r,W=t*p-o*r,P=t*h-s*r,D=n*p-o*a,H=n*h-s*a,g=o*h-s*p,G=c*U-f*_,b=c*w-l*_,S=c*u-d*_,A=f*w-l*U,C=f*u-d*U,v=l*u-d*w,M=x*v-W*C+P*A+D*S-H*b+g*G;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=(a*v-p*C+h*A)*R,e[1]=(o*C-n*v-s*A)*R,e[2]=(U*g-w*H+u*D)*R,e[3]=(l*H-f*g-d*D)*R,e[4]=(p*S-r*v-h*b)*R,e[5]=(t*v-o*S+s*b)*R,e[6]=(w*P-_*g-u*W)*R,e[7]=(c*g-l*P+d*W)*R,e[8]=(r*C-a*S+h*G)*R,e[9]=(n*S-t*C-s*G)*R,e[10]=(_*H-U*P+u*x)*R,e[11]=(f*P-c*H-d*x)*R,e[12]=(a*b-r*A-p*G)*R,e[13]=(t*A-n*b+o*G)*R,e[14]=(U*W-_*D-w*x)*R,e[15]=(c*D-f*W+l*x)*R,this}scale(e){let t=this.elements,n=e.x,o=e.y,s=e.z;return t[0]*=n,t[4]*=o,t[8]*=s,t[1]*=n,t[5]*=o,t[9]*=s,t[2]*=n,t[6]*=o,t[10]*=s,t[3]*=n,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,o))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),o=Math.sin(t),s=1-n,r=e.x,a=e.y,p=e.z,h=s*r,c=s*a;return this.set(h*r+n,h*a-o*p,h*p+o*a,0,h*a+o*p,c*a+n,c*p-o*r,0,h*p-o*a,c*p+o*r,s*p*p+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,o,s,r){return this.set(1,n,s,0,e,1,r,0,t,o,1,0,0,0,0,1),this}compose(e,t,n){let o=this.elements,s=t._x,r=t._y,a=t._z,p=t._w,h=s+s,c=r+r,f=a+a,l=s*h,d=s*c,_=s*f,U=r*c,w=r*f,u=a*f,x=p*h,W=p*c,P=p*f,D=n.x,H=n.y,g=n.z;return o[0]=(1-(U+u))*D,o[1]=(d+P)*D,o[2]=(_-W)*D,o[3]=0,o[4]=(d-P)*H,o[5]=(1-(l+u))*H,o[6]=(w+x)*H,o[7]=0,o[8]=(_+W)*g,o[9]=(w-x)*g,o[10]=(1-(l+U))*g,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,n){let o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=oo.set(o[0],o[1],o[2]).length(),a=oo.set(o[4],o[5],o[6]).length(),p=oo.set(o[8],o[9],o[10]).length();s<0&&(r=-r),Un.copy(this);let h=1/r,c=1/a,f=1/p;return Un.elements[0]*=h,Un.elements[1]*=h,Un.elements[2]*=h,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,t.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=p,this}makePerspective(e,t,n,o,s,r,a=ln,p=!1){let h=this.elements,c=2*s/(t-e),f=2*s/(n-o),l=(t+e)/(t-e),d=(n+o)/(n-o),_,U;if(p)_=s/(r-s),U=r*s/(r-s);else if(a===ln)_=-(r+s)/(r-s),U=-2*r*s/(r-s);else if(a===mo)_=-r/(r-s),U=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=l,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=U,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,o,s,r,a=ln,p=!1){let h=this.elements,c=2/(t-e),f=2/(n-o),l=-(t+e)/(t-e),d=-(n+o)/(n-o),_,U;if(p)_=1/(r-s),U=r/(r-s);else if(a===ln)_=-2/(r-s),U=-(r+s)/(r-s);else if(a===mo)_=-1/(r-s),U=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=l,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=_,h[14]=U,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let o=0;o<16;o++)if(t[o]!==n[o])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oo=new F,Un=new qe,md=new F(0,0,0),Od=new F(1,1,1),li=new F,wr=new F,nn=new F,ic=new qe,oc=new sn,Fn=class i{constructor(e=0,t=0,n=0,o=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,o=this._order){return this._x=e,this._y=t,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let o=e.elements,s=o[0],r=o[4],a=o[8],p=o[1],h=o[5],c=o[9],f=o[2],l=o[6],d=o[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(p,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(p,s));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(p,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oc.setFromEuler(this),this.setFromQuaternion(oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,sc=new F,so=new sn,qn=new qe,_r=new F,ns=new F,Hd=new F,Gd=new sn,rc=new F(1,0,0),ac=new F(0,1,0),hc=new F(0,0,1),pc={type:"added"},Dd={type:"removed"},ro={type:"childadded",child:null},A0={type:"childremoved",child:null},v0=!0,T0=!0,Ot=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Fn,n=new sn,o=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new qe},normalMatrix:{value:new ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=v0,this.matrixWorldAutoUpdate=T0,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(rc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(hc,e)}translateOnAxis(e,t){return sc.copy(e).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let o=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(ns,_r,this.up):qn.lookAt(_r,ns,this.up),this.quaternion.setFromRotationMatrix(qn),o&&(qn.extractRotation(o.matrixWorld),so.setFromRotationMatrix(qn),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pc),ro.child=e,this.dispatchEvent(ro),ro.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),A0.child=e,this.dispatchEvent(A0),A0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pc),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,o=this.children.length;n<o;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,o=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*o,s[13]+=n-s[1]*t-s[5]*n-s[9]*o,s[14]+=o-s[2]*t-s[6]*n-s[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,o=t.length;n<o;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(a=>({...a})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(a,p){return a[p.uuid]===void 0&&(a[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let p=a.shapes;if(Array.isArray(p))for(let h=0,c=p.length;h<c;h++){let f=p[h];s(e.shapes,f)}else s(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let p=0,h=this.material.length;p<h;p++)a.push(s(e.materials,this.material[p]));o.material=a}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){let p=this.animations[a];o.animations.push(s(e.animations,p))}}if(t){let a=r(e.geometries),p=r(e.materials),h=r(e.textures),c=r(e.images),f=r(e.shapes),l=r(e.skeletons),d=r(e.animations),_=r(e.nodes);a.length>0&&(n.geometries=a),p.length>0&&(n.materials=p),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=o,n;function r(a){let p=[];for(let h in a){let c=a[h];delete c.metadata,p.push(c)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let o=e.children[n];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),v0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),v0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),T0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),T0=e}};Ot.DEFAULT_UP=new F(0,1,0);var lt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let o=null,s=null,r=null,a=this._targetRay,p=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(let U of e.hand.values()){let w=t.getJointPose(U,n),u=this._getHandJoint(h,U);w!==null&&(u.matrix.fromArray(w.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=w.radius),u.visible=w!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],l=c.position.distanceTo(f.position),d=.02,_=.005;h.inputState.pinching&&l>d+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&l<=d-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(p.matrix.fromArray(s.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,s.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(s.linearVelocity)):p.hasLinearVelocity=!1,s.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(s.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(o=t.getPose(e.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=o!==null),p!==null&&(p.visible=s!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},Ai={h:0,s:0,l:0};function E0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,o=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,o),this}setHSL(e,t,n,o=Je.workingColorSpace){if(e=Nh(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=E0(r,s,e+1/3),this.g=E0(r,s,e),this.b=E0(r,s,e-1/3)}return Je.colorSpaceToWorking(this,o),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&Me("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Me("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Me("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Me("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Je.workingToColorSpace(Nt.copy(this),e),Math.round(Ze(Nt.r*255,0,255))*65536+Math.round(Ze(Nt.g*255,0,255))*256+Math.round(Ze(Nt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,o=Nt.g,s=Nt.b,r=Math.max(n,o,s),a=Math.min(n,o,s),p,h,c=(a+r)/2;if(a===r)p=0,h=0;else{let f=r-a;switch(h=c<=.5?f/(r+a):f/(2-r-a),r){case n:p=(o-s)/f+(o<s?6:0);break;case o:p=(s-n)/f+2;break;case s:p=(n-o)/f+4;break}p/=6}return e.h=p,e.s=h,e.l=c,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=_t){Je.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,o=Nt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(Ai),xn.s===0&&(xn.h=Ai.h),Ai.s===0&&(Ai.h=xn.h);let n=us(xn.h,Ai.h,t),o=us(xn.s,Ai.s,t),s=us(xn.l,Ai.l,t);return this.setHSL(n,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,o=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*o,this.g=s[1]*t+s[4]*n+s[7]*o,this.b=s[2]*t+s[5]*n+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Be;Be.NAMES=Af;var ti=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new F,Yn=new F,F0=new F,jn=new F,ao=new F,ho=new F,cc=new F,M0=new F,C0=new F,B0=new F,R0=new ht,$0=new ht,I0=new ht,ms=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,o){o.subVectors(n,t),Pn.subVectors(e,t),o.cross(Pn);let s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,n,o,s){Pn.subVectors(o,t),Yn.subVectors(n,t),F0.subVectors(e,t);let r=Pn.dot(Pn),a=Pn.dot(Yn),p=Pn.dot(F0),h=Yn.dot(Yn),c=Yn.dot(F0),f=r*h-a*a;if(f===0)return s.set(0,0,0),null;let l=1/f,d=(h*p-a*c)*l,_=(r*c-a*p)*l;return s.set(1-d-_,_,d)}static containsPoint(e,t,n,o){return this.getBarycoord(e,t,n,o,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,o,s,r,a,p){return this.getBarycoord(e,t,n,o,jn)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(s,jn.x),p.addScaledVector(r,jn.y),p.addScaledVector(a,jn.z),p)}static getInterpolatedAttribute(e,t,n,o,s,r){return R0.setScalar(0),$0.setScalar(0),I0.setScalar(0),R0.fromBufferAttribute(e,t),$0.fromBufferAttribute(e,n),I0.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(R0,s.x),r.addScaledVector($0,s.y),r.addScaledVector(I0,s.z),r}static isFrontFacing(e,t,n,o){return Pn.subVectors(n,t),Yn.subVectors(e,t),Pn.cross(Yn).dot(o)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,o){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,n,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Pn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,o,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,o,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,o=this.b,s=this.c,r,a;ao.subVectors(o,n),ho.subVectors(s,n),M0.subVectors(e,n);let p=ao.dot(M0),h=ho.dot(M0);if(p<=0&&h<=0)return t.copy(n);C0.subVectors(e,o);let c=ao.dot(C0),f=ho.dot(C0);if(c>=0&&f<=c)return t.copy(o);let l=p*f-c*h;if(l<=0&&p>=0&&c<=0&&p-c>0)return r=p/(p-c),t.copy(n).addScaledVector(ao,r);B0.subVectors(e,s);let d=ao.dot(B0),_=ho.dot(B0);if(_>=0&&d<=_)return t.copy(s);let U=d*h-p*_;if(U<=0&&h>=0&&_<=0)return a=h/(h-_),t.copy(n).addScaledVector(ho,a);let w=c*_-d*f;if(w<=0&&f-c>=0&&d-_>=0)return cc.subVectors(s,o),a=(f-c)/(f-c+(d-_)),t.copy(o).addScaledVector(cc,a);let u=1/(w+U+l);return r=U*u,a=l*u,t.copy(n).addScaledVector(ao,r).addScaledVector(ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,mn):mn.fromBufferAttribute(s,r),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(e.matrixWorld),this.union(gr)}let o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(is),Ur.subVectors(this.max,is),po.subVectors(e.a,is),co.subVectors(e.b,is),fo.subVectors(e.c,is),!L0(Xd,po,co,fo,Ur)))return!1;di.subVectors(co,po),ui.subVectors(fo,co),vi.subVectors(po,fo);let t=[0,-di.z,di.y,0,-ui.z,ui.y,0,-vi.z,vi.y,di.z,0,-di.x,ui.z,0,-ui.x,vi.z,0,-vi.x,-di.y,di.x,0,-ui.y,ui.x,0,-vi.y,vi.x,0];return L0(t,po,co,fo,Ur)?(xr.crossVectors(di,ui),t=[xr.x,xr.y,xr.z],L0(t,po,co,fo,Ur)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new F,new F,new F,new F,new F,new F,new F,new F],mn=new F,gr=new Vt,po=new F,co=new F,fo=new F,di=new F,ui=new F,vi=new F,is=new F,Ur=new F,xr=new F,Ti=new F,Xd=[1,0,0,0,1,0,0,0,1];function L0(i,e,t,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Ti.fromArray(i,s);let a=o.x*Math.abs(Ti.x)+o.y*Math.abs(Ti.y)+o.z*Math.abs(Ti.z),p=e.dot(Ti),h=t.dot(Ti),c=n.dot(Ti);if(Math.max(-Math.max(p,h,c),Math.min(p,h,c))>a)return!1}return!0}var bt=new F,Pr=new fe,bd=0,Bt=class extends En{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=Zt,this.version=0,this._normalizationScale=e!==void 0?c0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[n+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=o,this}setXYZW(e,t,n,o,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),o=this._normalize(o),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.array)}};var Do=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yd=new Vt,os=new F,N0=new F,Kt=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yd.setFromPoints(e).getCenter(n);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),o=(n-this.radius)*.5;this.center.addScaledVector(os,o/n),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(N0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(N0)),this.expandByPoint(os.copy(e.center).sub(N0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ad=0,cn=new qe,V0=new Ot,lo=new F,on=new Vt,ss=new Vt,bn=new F,mr=new F,Or=new F,Et=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?So:Do)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return V0.lookAt(e),V0.updateMatrix(),this.applyMatrix4(V0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let o=0,s=e.length;o<s;o++){let r=e[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let o=0;o<n;o++){let s=e[o];t.setXYZ(o,s.x,s.y,s.z||0)}e.length>t.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,o=t.length;n<o;n++){let s=t[n];on.setFromBufferAttribute(s),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,on.min),Or.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(mr),this.boundingBox.expandByPoint(Or)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(mr.addVectors(on.min,ss.min),Or.addVectors(on.max,ss.max),on.expandByPoint(mr),on.expandByPoint(Or)):(on.expandByPoint(ss.min),on.expandByPoint(ss.max))}on.getCenter(n);let o=0;for(let s=0,r=e.count;s<r;s++)bn.fromBufferAttribute(e,s),o=Math.max(o,n.distanceToSquared(bn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],p=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)bn.fromBufferAttribute(a,h),p&&(lo.fromBufferAttribute(e,h),bn.add(lo)),o=Math.max(o,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,o=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],p=[],h=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new F,p[b]=new F;let c=new F,f=new F,l=new F,d=new fe,_=new fe,U=new fe,w=new F,u=new F;function x(b,S,A){h[b]=h[S]=h[A]=1,c.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),l.fromBufferAttribute(n,A),d.fromBufferAttribute(s,b),_.fromBufferAttribute(s,S),U.fromBufferAttribute(s,A),f.sub(c),l.sub(c),_.sub(d),U.sub(d);let C=1/(_.x*U.y-U.x*_.y);isFinite(C)&&(w.copy(f).multiplyScalar(U.y).addScaledVector(l,-_.y).multiplyScalar(C),u.copy(l).multiplyScalar(_.x).addScaledVector(f,-U.x).multiplyScalar(C),a[b].add(w),a[S].add(w),a[A].add(w),p[b].add(u),p[S].add(u),p[A].add(u))}let W=this.groups;W.length===0&&(W=[{start:0,count:e.count}]);for(let b=0,S=W.length;b<S;++b){let A=W[b],C=A.start,v=A.count;for(let M=C,R=Math.min(e.count,C+v);M<R;M+=3)x(e.getX(M+0),e.getX(M+1),e.getX(M+2))}let P=new F,D=new F,H=new F,g=new F;function G(b){H.fromBufferAttribute(o,b),g.copy(H);let S=a[b];P.copy(S),P.sub(H.multiplyScalar(H.dot(S))).normalize(),P.lengthSq()===0&&(Math.abs(g.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(g,P).normalize()),D.crossVectors(g,S);let C=D.dot(p[b])<0?-1:1;r.setXYZW(b,P.x,P.y,P.z,C)}for(let b=0,S=n.count;b<S;++b)h[b]&&G(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let o=new F,s=new F,r=new F,a=new F,p=new F,h=new F,c=new F,f=new F;if(e)for(let l=0,d=e.count;l<d;l+=3){let _=e.getX(l+0),U=e.getX(l+1),w=e.getX(l+2);o.fromBufferAttribute(t,_),s.fromBufferAttribute(t,U),r.fromBufferAttribute(t,w),c.subVectors(r,s),f.subVectors(o,s),c.cross(f),a.fromBufferAttribute(n,_),p.fromBufferAttribute(n,U),h.fromBufferAttribute(n,w),a.add(c),p.add(c),h.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(U,p.x,p.y,p.z),n.setXYZ(w,h.x,h.y,h.z)}else for(let l=0,d=t.count;l<d;l+=3)o.fromBufferAttribute(t,l+0),s.fromBufferAttribute(t,l+1),r.fromBufferAttribute(t,l+2),c.subVectors(r,s),f.subVectors(o,s),c.cross(f),n.setXYZ(l+0,c.x,c.y,c.z),n.setXYZ(l+1,c.x,c.y,c.z),n.setXYZ(l+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,p){let h=a.array,c=a.itemSize,f=a.normalized,l=new h.constructor(p.length*c),d=0,_=0;for(let U=0,w=p.length;U<w;U++){a.isInterleavedBufferAttribute?d=p[U]*a.data.stride+a.offset:d=p[U]*c;for(let u=0;u<c;u++)l[_++]=h[d++]}return new Bt(l,c,f)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,o=this.attributes;for(let a in o){let p=o[a],h=e(p,n);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let p=[],h=s[a];for(let c=0,f=h.length;c<f;c++){let l=h[c],d=e(l,n);p.push(d)}t.morphAttributes[a]=p}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,p=r.length;a<p;a++){let h=r[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let p=this.parameters;for(let h in p)p[h]!==void 0&&(e[h]=p[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let p in n){let h=n[p];e.data.attributes[p]=h.toJSON(e.data)}let o={},s=!1;for(let p in this.morphAttributes){let h=this.morphAttributes[p],c=[];for(let f=0,l=h.length;f<l;f++){let d=h[f];c.push(d.toJSON(e.data))}c.length>0&&(o[p]=c,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let o=e.attributes;for(let h in o){let c=o[h];this.setAttribute(h,c.clone(t))}let s=e.morphAttributes;for(let h in s){let c=[],f=s[h];for(let l=0,d=f.length;l<d;l++)c.push(f[l].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let h=0,c=r.length;h<c;h++){let f=r[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let o=0,s=this.stride;o<s;o++)this.array[e+o]=t.array[n+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),o=new this.constructor(n,this.stride);return o.setUsage(this.usage),o}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Sn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qt=new F,bo=class i{constructor(e,t,n,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=o,this._normalizationScale=e!==void 0?c0(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=o,this}setXYZW(e,t,n,o,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),o=this._normalize(o),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=o,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Us("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Us("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kh(e,this.data.array)}},k0=new F,vd=new F,Td=new ze,On=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,o){return this.normal.set(e,t,n),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let o=k0.subVectors(n,t).cross(vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let o=e.delta(k0),s=this.normal.dot(o);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(o,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Td.getNormalMatrix(e),o=this.coplanarPoint(k0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ed=0,kt=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Lo,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Wh,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Me(`Material: parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){Me(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector2&&n&&n.isVector2||o&&o.isEuler&&n&&n.isEuler||o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){let r=[];for(let a in s){let p=s[a];delete p.metadata,r.push(p)}return r}if(t){let s=o(e.textures),r=o(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let o=t.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Kn=new F,z0=new F,Wr=new F,Hr=new F,Ri=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,o){z0.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(z0);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Wr),a=Hr.dot(this.direction),p=-Hr.dot(Wr),h=Hr.lengthSq(),c=Math.abs(1-r*r),f,l,d,_;if(c>0)if(f=r*p-a,l=r*a-p,_=s*c,f>=0)if(l>=-_)if(l<=_){let U=1/c;f*=U,l*=U,d=f*(f+r*l+2*a)+l*(r*f+l+2*p)+h}else l=s,f=Math.max(0,-(r*l+a)),d=-f*f+l*(l+2*p)+h;else l=-s,f=Math.max(0,-(r*l+a)),d=-f*f+l*(l+2*p)+h;else l<=-_?(f=Math.max(0,-(-r*s+a)),l=f>0?-s:Math.min(Math.max(-s,-p),s),d=-f*f+l*(l+2*p)+h):l<=_?(f=0,l=Math.min(Math.max(-s,-p),s),d=l*(l+2*p)+h):(f=Math.max(0,-(r*s+a)),l=f>0?s:Math.min(Math.max(-s,-p),s),d=-f*f+l*(l+2*p)+h);else l=r>0?-s:s,f=Math.max(0,-(r*l+a)),d=-f*f+l*(l+2*p)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(z0).addScaledVector(Wr,l),d}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),o=Kn.dot(Kn)-n*n,s=e.radius*e.radius;if(o>s)return null;let r=Math.sqrt(s-o),a=n-r,p=n+r;return p<0?null:a<0?this.at(p,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,o,s,r,a,p,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,l=this.origin;return h>=0?(n=(e.min.x-l.x)*h,o=(e.max.x-l.x)*h):(n=(e.max.x-l.x)*h,o=(e.min.x-l.x)*h),c>=0?(s=(e.min.y-l.y)*c,r=(e.max.y-l.y)*c):(s=(e.max.y-l.y)*c,r=(e.min.y-l.y)*c),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),f>=0?(a=(e.min.z-l.z)*f,p=(e.max.z-l.z)*f):(a=(e.max.z-l.z)*f,p=(e.min.z-l.z)*f),n>p||a>o)||((a>n||n!==n)&&(n=a),(p<o||o!==o)&&(o=p),o<0)?null:this.at(n>=0?n:o,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,o,s){let r=this.origin,a=this.direction,p=a.x,h=a.y,c=a.z,f=e.x-r.x,l=e.y-r.y,d=e.z-r.z,_=t.x-r.x,U=t.y-r.y,w=t.z-r.z,u=n.x-r.x,x=n.y-r.y,W=n.z-r.z,P=Math.abs(p),D=Math.abs(h),H=Math.abs(c),g,G,b,S,A,C,v,M,R,V,$,Z;if(P>=D&&P>=H?(b=p,C=f,R=_,Z=u,p>=0?(g=h,G=c,S=l,A=d,v=U,M=w,V=x,$=W):(g=c,G=h,S=d,A=l,v=w,M=U,V=W,$=x)):D>=H?(b=h,C=l,R=U,Z=x,h>=0?(g=c,G=p,S=d,A=f,v=w,M=_,V=W,$=u):(g=p,G=c,S=f,A=d,v=_,M=w,V=u,$=W)):(b=c,C=d,R=w,Z=W,c>=0?(g=p,G=h,S=f,A=l,v=_,M=U,V=u,$=x):(g=h,G=p,S=l,A=f,v=U,M=_,V=x,$=u)),b===0)return null;let z=g/b,J=G/b,le=1/b,Ge=S-z*C,ee=A-J*C,B=v-z*R,te=M-J*R,he=V-z*Z,_e=$-J*Z,ae=he*te-_e*B,Xe=Ge*_e-ee*he,Ve=B*ee-te*Ge;if(o){if(ae<0||Xe<0||Ve<0)return null}else if((ae<0||Xe<0||Ve<0)&&(ae>0||Xe>0||Ve>0))return null;let Se=ae+Xe+Ve;if(Se===0)return null;let Ce=le*(ae*C+Xe*R+Ve*Z);return(Se>0?Ce<0:Ce>0)?null:this.at(Ce/Se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lc=new qe,Ei=new Ri,Gr=new Kt,dc=new F,Dr=new F,Sr=new F,Xr=new F,uc=new F,wc=new F,_c=new F,br=new fe,yr=new fe,Ar=new fe,Q0=new ht,vr=new ht,gc=new F,Tr=new F,ot=class extends Ot{constructor(e=new Et,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){let a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let o=this.geometry,s=o.attributes[e],r=o.morphAttributes[e],a=o.morphTargetsRelative;n.fromBufferAttribute(s,t);let p=this.morphTargetInfluences;if(r&&p){vr.setScalar(0);for(let h=0,c=r.length;h<c;h++){let f=p[h];f!==0&&(Q0.fromBufferAttribute(r[h],t),a?vr.addScaledVector(Q0,f):vr.addScaledVector(Q0.sub(n),f))}n.add(vr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Ei.copy(e.ray).recast(e.near),!(Gr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Gr,dc)===null||Ei.origin.distanceToSquared(dc)>(e.far-e.near)**2))&&(lc.copy(s).invert(),Ei.copy(e.ray).applyMatrix4(lc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let o,s=this.geometry,r=this.material,a=s.index,p=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,l=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,U=l.length;_<U;_++){let w=l[_],u=r[w.materialIndex],x=Math.max(w.start,d.start),W=Math.min(a.count,Math.min(w.start+w.count,d.start+d.count));for(let P=x,D=W;P<D;P+=3){let H=a.getX(P),g=a.getX(P+1),G=a.getX(P+2);o=Er(this,u,e,n,h,c,f,H,g,G),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=w.materialIndex,t.push(o))}}else{let _=Math.max(0,d.start),U=Math.min(a.count,d.start+d.count);for(let w=_,u=U;w<u;w+=3){let x=a.getX(w),W=a.getX(w+1),P=a.getX(w+2);o=Er(this,r,e,n,h,c,f,x,W,P),o&&(o.faceIndex=Math.floor(w/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(r))for(let _=0,U=l.length;_<U;_++){let w=l[_],u=r[w.materialIndex],x=Math.max(w.start,d.start),W=Math.min(p.count,Math.min(w.start+w.count,d.start+d.count));for(let P=x,D=W;P<D;P+=3){let H=P,g=P+1,G=P+2;o=Er(this,u,e,n,h,c,f,H,g,G),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=w.materialIndex,t.push(o))}}else{let _=Math.max(0,d.start),U=Math.min(p.count,d.start+d.count);for(let w=_,u=U;w<u;w+=3){let x=w,W=w+1,P=w+2;o=Er(this,r,e,n,h,c,f,x,W,P),o&&(o.faceIndex=Math.floor(w/3),t.push(o))}}}};function Fd(i,e,t,n,o,s,r,a){let p;if(e.side===Rt?p=n.intersectTriangle(r,s,o,!0,a):p=n.intersectTriangle(o,s,r,e.side===$n,a),p===null)return null;Tr.copy(a),Tr.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Tr);return h<t.near||h>t.far?null:{distance:h,point:Tr.clone(),object:i}}function Er(i,e,t,n,o,s,r,a,p,h){i.getVertexAttribute("position",a,Dr),i.getVertexAttribute("position",p,Sr),i.getVertexAttribute("position",h,Xr);let c=Fd(i,e,t,n,Dr,Sr,Xr,gc);if(c){let f=new F;ms.getBarycoord(gc,Dr,Sr,Xr,f),o&&(i.getVertexAttribute("uv",a,br),i.getVertexAttribute("uv",p,yr),i.getVertexAttribute("uv",h,Ar),c.uv=new fe().addScaledVector(br,f.x).addScaledVector(yr,f.y).addScaledVector(Ar,f.z)),s&&(i.getVertexAttribute("uv1",a,br),i.getVertexAttribute("uv1",p,yr),i.getVertexAttribute("uv1",h,Ar),c.uv1=new fe().addScaledVector(br,f.x).addScaledVector(yr,f.y).addScaledVector(Ar,f.z)),r&&(i.getVertexAttribute("normal",a,uc),i.getVertexAttribute("normal",p,wc),i.getVertexAttribute("normal",h,_c),c.normal=new F().addScaledVector(uc,f.x).addScaledVector(wc,f.y).addScaledVector(_c,f.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let l={a,b:p,c:h,normal:new F,materialIndex:0};ms.getNormal(Dr,Sr,Xr,l.normal),c.face=l,c.barycoord=f}return c}var rs=new ht,Uc=new ht,xc=new ht,Pc=new ht,as=new ht,Fr=new F,q0=new Kt,mc=new qe,Y0=new Ri,Os=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fr),this.boundingBox.expandByPoint(Fr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fr),this.boundingSphere.expandByPoint(Fr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,o=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),q0.copy(this.boundingSphere),q0.applyMatrix4(o),e.ray.intersectsSphere(q0)!==!1&&(mc.copy(o).invert(),Y0.copy(e.ray).applyMatrix4(mc),!(this.boundingBox!==null&&Y0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Y0)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(as.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,as),n.x=as.x,n.y=as.y,n.z=as.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,o=t.count;n<o;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Me("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,o=this.geometry;Uc.fromBufferAttribute(o.attributes.skinIndex,e),xc.fromBufferAttribute(o.attributes.skinWeight,e),t.isVector4?(rs.copy(t),t.set(0,0,0,0)):(rs.set(t.x,t.y,t.z,1),t.set(0,0,0)),rs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=xc.getComponent(s);if(r!==0){let a=Uc.getComponent(s);Pc.copy(rs).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Pc,r)}}return t.isVector4&&(t.w=rs.w),t.applyMatrix4(this.bindMatrixInverse)}},yo=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ao=class extends Tt{constructor(e=null,t=1,n=1,o,s,r,a,p,h=xt,c=xt,f,l){super(null,r,a,p,h,c,o,s,f,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oc=new qe,Md=new qe,Ws=class i{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Me("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,o=this.bones.length;n<o;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,o=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:Md;Oc.multiplyMatrices(a,t[s]),Oc.toArray(n,s*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ao(t,e,e,un,Zt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let o=this.bones[t];if(o.name===e)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,o=e.bones.length;n<o;n++){let s=e.bones[n],r=t[s];r===void 0&&(Me("Skeleton: No bone found with UUID:",s),r=new yo),this.bones.push(r),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let o=0,s=t.length;o<s;o++){let r=t[o];e.bones.push(r.uuid);let a=n[o];e.boneInverses.push(a.toArray())}return e}},ni=class extends Bt{constructor(e,t,n,o=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uo=new qe,Wc=new qe,Mr=[],Hc=new Vt,Cd=new qe,hs=new ot,ps=new Kt,$i=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Cd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),Hc.copy(e.boundingBox).applyMatrix4(uo),this.boundingBox.union(Hc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),ps.copy(e.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(e,t){let n=this.matrixWorld,o=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),e.ray.intersectsSphere(ps)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,uo),Wc.multiplyMatrices(n,uo),hs.matrixWorld=Wc,hs.raycast(e,Mr);for(let r=0,a=Mr.length;r<a;r++){let p=Mr[r];p.instanceId=s,p.object=this,t.push(p)}Mr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(o*this.count),o,this.count,ya,Zt));let s=this.morphTexture.source.data.data,r=0;for(let h=0;h<n.length;h++)r+=n[h];let a=this.geometry.morphTargetsRelative?1:1-r,p=o*e;return s[p]=a,s.set(n,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fi=new Kt,Bd=new fe(.5,.5),Cr=new F,Ui=class{constructor(e=new On,t=new On,n=new On,o=new On,s=new On,r=new On){this.planes=[e,t,n,o,s,r]}set(e,t,n,o,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let o=this.planes,s=e.elements,r=s[0],a=s[1],p=s[2],h=s[3],c=s[4],f=s[5],l=s[6],d=s[7],_=s[8],U=s[9],w=s[10],u=s[11],x=s[12],W=s[13],P=s[14],D=s[15];if(o[0].setComponents(h-r,d-c,u-_,D-x).normalize(),o[1].setComponents(h+r,d+c,u+_,D+x).normalize(),o[2].setComponents(h+a,d+f,u+U,D+W).normalize(),o[3].setComponents(h-a,d-f,u-U,D-W).normalize(),n)o[4].setComponents(p,l,w,P).normalize(),o[5].setComponents(h-p,d-l,u-w,D-P).normalize();else if(o[4].setComponents(h-p,d-l,u-w,D-P).normalize(),t===ln)o[5].setComponents(h+p,d+l,u+w,D+P).normalize();else if(t===mo)o[5].setComponents(p,l,w,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=Bd.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let o=t[n];if(Cr.x=o.normal.x>0?e.max.x:e.min.x,Cr.y=o.normal.y>0?e.max.y:e.min.y,Cr.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gc=new qe,sa=class i{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let o=0;o<t.length;o++){let s=t[o];Gc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[o]===void 0&&(n[o]=new Ui),n[o].setFromProjectionMatrix(Gc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new Ui),t[o].copy(n[o]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vo=class extends kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ra=new F,aa=new F,Dc=new qe,cs=new Ri,Br=new Kt,j0=new F,Sc=new F,Ii=class extends Ot{constructor(e=new Et,t=new vo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let o=1,s=t.count;o<s;o++)ra.fromBufferAttribute(t,o-1),aa.fromBufferAttribute(t,o),n[o]=n[o-1],n[o]+=ra.distanceTo(aa);e.setAttribute("lineDistance",new Ut(n,1))}else Me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(o),Br.radius+=s,e.ray.intersectsSphere(Br)===!1)return;Dc.copy(o).invert(),cs.copy(e.ray).applyMatrix4(Dc);let a=s/o.getMaxScaleOnAxis(),p=a*a,h=this.isLineSegments?2:1,c=n.index,l=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),_=Math.min(c.count,r.start+r.count);for(let U=d,w=_-1;U<w;U+=h){let u=c.getX(U),x=c.getX(U+1),W=Rr(this,e,cs,p,u,x,U);W&&t.push(W)}if(this.isLineLoop){let U=c.getX(_-1),w=c.getX(d),u=Rr(this,e,cs,p,U,w,_-1);u&&t.push(u)}}else{let d=Math.max(0,r.start),_=Math.min(l.count,r.start+r.count);for(let U=d,w=_-1;U<w;U+=h){let u=Rr(this,e,cs,p,U,U+1,U);u&&t.push(u)}if(this.isLineLoop){let U=Rr(this,e,cs,p,_-1,d,_-1);U&&t.push(U)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){let a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Rr(i,e,t,n,o,s,r){let a=i.geometry.attributes.position;if(ra.fromBufferAttribute(a,o),aa.fromBufferAttribute(a,s),t.distanceSqToSegment(ra,aa,j0,Sc)>n)return;j0.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(j0);if(!(h<e.near||h>e.far))return{distance:h,point:Sc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Xc=new F,bc=new F,Hs=class extends Ii{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let o=0,s=t.count;o<s;o+=2)Xc.fromBufferAttribute(t,o),bc.fromBufferAttribute(t,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+Xc.distanceTo(bc);e.setAttribute("lineDistance",new Ut(n,1))}else Me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gs=class extends Ii{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},To=class extends kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yc=new qe,ah=new Ri,$r=new Kt,Ir=new F,Ds=class extends Ot{constructor(e=new Et,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,o=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(o),$r.radius+=s,e.ray.intersectsSphere($r)===!1)return;yc.copy(o).invert(),ah.copy(e.ray).applyMatrix4(yc);let a=s/o.getMaxScaleOnAxis(),p=a*a,h=n.index,f=n.attributes.position;if(h!==null){let l=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let _=l,U=d;_<U;_++){let w=h.getX(_);Ir.fromBufferAttribute(f,w),Ac(Ir,w,p,o,e,t,this)}}else{let l=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let _=l,U=d;_<U;_++)Ir.fromBufferAttribute(f,_),Ac(Ir,_,p,o,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let o=t[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){let a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ac(i,e,t,n,o,s,r){let a=ah.distanceSqToPoint(i);if(a<t){let p=new F;ah.closestPointToPoint(i,p),p.applyMatrix4(n);let h=o.ray.origin.distanceTo(p);if(h<o.near||h>o.far)return;s.push({distance:h,distanceToRay:Math.sqrt(a),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Ss=class extends Tt{constructor(e=[],t=ci,n,o,s,r,a,p,h,c){super(e,t,n,o,s,r,a,p,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ii=class extends Tt{constructor(e,t,n,o,s,r,a,p,h){super(e,t,n,o,s,r,a,p,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends Tt{constructor(e,t,n=Hn,o,s,r,a=xt,p=xt,h,c=Tn,f=1){if(c!==Tn&&c!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:f};super(l,o,s,r,a,p,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xs=class extends oi{constructor(e,t=Hn,n=ci,o,s,r=xt,a=xt,p,h=Tn){let c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,n,o,s,r,a,p,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bs=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wn=class i extends Et{constructor(e=1,t=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};let a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);let p=[],h=[],c=[],f=[],l=0,d=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,o,r,2),_("x","z","y",1,-1,e,n,-t,o,r,3),_("x","y","z",1,-1,e,t,n,o,s,4),_("x","y","z",-1,-1,e,t,-n,o,s,5),this.setIndex(p),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(f,2));function _(U,w,u,x,W,P,D,H,g,G,b){let S=P/g,A=D/G,C=P/2,v=D/2,M=H/2,R=g+1,V=G+1,$=0,Z=0,z=new F;for(let J=0;J<V;J++){let le=J*A-v;for(let Ge=0;Ge<R;Ge++){let ee=Ge*S-C;z[U]=ee*x,z[w]=le*W,z[u]=M,h.push(z.x,z.y,z.z),z[U]=0,z[w]=0,z[u]=H>0?1:-1,c.push(z.x,z.y,z.z),f.push(Ge/g),f.push(1-J/G),$+=1}}for(let J=0;J<G;J++)for(let le=0;le<g;le++){let Ge=l+le+R*J,ee=l+le+R*(J+1),B=l+(le+1)+R*(J+1),te=l+(le+1)+R*J;p.push(Ge,ee,te),p.push(ee,B,te),Z+=6}a.addGroup(d,Z,b),d+=Z,l+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Eo=class i extends Et{constructor(e=1,t=1,n=1,o=32,s=1,r=!1,a=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:p};let h=this;o=Math.floor(o),s=Math.floor(s);let c=[],f=[],l=[],d=[],_=0,U=[],w=n/2,u=0;x(),r===!1&&(e>0&&W(!0),t>0&&W(!1)),this.setIndex(c),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(d,2));function x(){let P=new F,D=new F,H=0,g=(t-e)/n;for(let G=0;G<=s;G++){let b=[],S=G/s,A=S*(t-e)+e;for(let C=0;C<=o;C++){let v=C/o,M=v*p+a,R=Math.sin(M),V=Math.cos(M);D.x=A*R,D.y=-S*n+w,D.z=A*V,f.push(D.x,D.y,D.z),P.set(R,g,V).normalize(),l.push(P.x,P.y,P.z),d.push(v,1-S),b.push(_++)}U.push(b)}for(let G=0;G<o;G++)for(let b=0;b<s;b++){let S=U[b][G],A=U[b+1][G],C=U[b+1][G+1],v=U[b][G+1];(e>0||b!==0)&&(c.push(S,A,v),H+=3),(t>0||b!==s-1)&&(c.push(A,C,v),H+=3)}h.addGroup(u,H,0),u+=H}function W(P){let D=_,H=new fe,g=new F,G=0,b=P===!0?e:t,S=P===!0?1:-1;for(let C=1;C<=o;C++)f.push(0,w*S,0),l.push(0,S,0),d.push(.5,.5),_++;let A=_;for(let C=0;C<=o;C++){let M=C/o*p+a,R=Math.cos(M),V=Math.sin(M);g.x=b*V,g.y=w*S,g.z=b*R,f.push(g.x,g.y,g.z),l.push(0,S,0),H.x=R*.5+.5,H.y=V*.5*S+.5,d.push(H.x,H.y),_++}for(let C=0;C<o;C++){let v=D+C,M=A+C;P===!0?c.push(M,M+1,v):c.push(M+1,M,v),G+=3}h.addGroup(u,G,P===!0?1:2),u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,o=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(o),t.push(s),o=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),o=0,s=n.length,r;t?r=t:r=e*n[s-1];let a=0,p=s-1,h;for(;a<=p;)if(o=Math.floor(a+(p-a)/2),h=n[o]-r,h<0)a=o+1;else if(h>0)p=o-1;else{p=o;break}if(o=p,n[o]===r)return o/(s-1);let c=n[o],l=n[o+1]-c,d=(r-c)/l;return(o+d)/(s-1)}getTangent(e,t){let o=e-1e-4,s=e+1e-4;o<0&&(o=0),s>1&&(s=1);let r=this.getPoint(o),a=this.getPoint(s),p=t||(r.isVector2?new fe:new F);return p.copy(a).sub(r).normalize(),p}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,o=[],s=[],r=[],a=new F,p=new qe;for(let d=0;d<=e;d++){let _=d/e;o[d]=this.getTangentAt(_,new F)}s[0]=new F,r[0]=new F;let h=Number.MAX_VALUE,c=Math.abs(o[0].x),f=Math.abs(o[0].y),l=Math.abs(o[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),l<=h&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(o[d-1],o[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Ze(o[d-1].dot(o[d]),-1,1));s[d].applyMatrix4(p.makeRotationAxis(a,_))}r[d].crossVectors(o[d],s[d])}if(t===!0){let d=Math.acos(Ze(s[0].dot(s[e]),-1,1));d/=e,o[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let _=1;_<=e;_++)s[_].applyMatrix4(p.makeRotationAxis(o[_],d*_)),r[_].crossVectors(o[_],s[_])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fo=class extends an{constructor(e=0,t=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=p}getPoint(e,t=new fe){let n=t,o=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);let a=this.aStartAngle+e*s,p=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),l=p-this.aX,d=h-this.aY;p=l*c-d*f+this.aX,h=l*f+d*c+this.aY}return n.set(p,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ha=class extends Fo{constructor(e,t,n,o,s,r){super(e,t,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let i=0,e=0,t=0,n=0;function o(s,r,a,p){i=s,e=a,t=-3*s+3*r-2*a-p,n=2*s-2*r+a+p}return{initCatmullRom:function(s,r,a,p,h){o(r,a,h*(a-s),h*(p-r))},initNonuniformCatmullRom:function(s,r,a,p,h,c,f){let l=(r-s)/h-(a-s)/(h+c)+(a-r)/c,d=(a-r)/c-(p-r)/(c+f)+(p-a)/f;l*=c,d*=c,o(r,a,l,d)},calc:function(s){let r=s*s,a=r*s;return i+e*s+t*r+n*a}}}var vc=new F,Tc=new F,Z0=new zh,K0=new zh,J0=new zh,pa=class extends an{constructor(e=[],t=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=o}getPoint(e,t=new F){let n=t,o=this.points,s=o.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),p=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:p===0&&a===s-1&&(a=s-2,p=1);let h,c;this.closed||a>0?h=o[(a-1)%s]:(Tc.subVectors(o[0],o[1]).add(o[0]),h=Tc);let f=o[a%s],l=o[(a+1)%s];if(this.closed||a+2<s?c=o[(a+2)%s]:(vc.subVectors(o[s-1],o[s-2]).add(o[s-1]),c=vc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(f),d),U=Math.pow(f.distanceToSquared(l),d),w=Math.pow(l.distanceToSquared(c),d);U<1e-4&&(U=1),_<1e-4&&(_=U),w<1e-4&&(w=U),Z0.initNonuniformCatmullRom(h.x,f.x,l.x,c.x,_,U,w),K0.initNonuniformCatmullRom(h.y,f.y,l.y,c.y,_,U,w),J0.initNonuniformCatmullRom(h.z,f.z,l.z,c.z,_,U,w)}else this.curveType==="catmullrom"&&(Z0.initCatmullRom(h.x,f.x,l.x,c.x,this.tension),K0.initCatmullRom(h.y,f.y,l.y,c.y,this.tension),J0.initCatmullRom(h.z,f.z,l.z,c.z,this.tension));return n.set(Z0.calc(p),K0.calc(p),J0.calc(p)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let o=e.points[t];this.points.push(new F().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ec(i,e,t,n,o){let s=(n-e)*.5,r=(o-t)*.5,a=i*i,p=i*a;return(2*t-2*n+s+r)*p+(-3*t+3*n-2*s-r)*a+s*i+t}function Rd(i,e){let t=1-i;return t*t*e}function $d(i,e){return 2*(1-i)*i*e}function Id(i,e){return i*i*e}function ws(i,e,t,n){return Rd(i,e)+$d(i,t)+Id(i,n)}function Ld(i,e){let t=1-i;return t*t*t*e}function Nd(i,e){let t=1-i;return 3*t*t*i*e}function Vd(i,e){return 3*(1-i)*i*i*e}function kd(i,e){return i*i*i*e}function _s(i,e,t,n,o){return Ld(i,e)+Nd(i,t)+Vd(i,n)+kd(i,o)}var ys=class extends an{constructor(e=new fe,t=new fe,n=new fe,o=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=o}getPoint(e,t=new fe){let n=t,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(_s(e,o.x,s.x,r.x,a.x),_s(e,o.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends an{constructor(e=new F,t=new F,n=new F,o=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=o}getPoint(e,t=new F){let n=t,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(_s(e,o.x,s.x,r.x,a.x),_s(e,o.y,s.y,r.y,a.y),_s(e,o.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},As=class extends an{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends an{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vs=class extends an{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,o=this.v0,s=this.v1,r=this.v2;return n.set(ws(e,o.x,s.x,r.x),ws(e,o.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends an{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,o=this.v0,s=this.v1,r=this.v2;return n.set(ws(e,o.x,s.x,r.x),ws(e,o.y,s.y,r.y),ws(e,o.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,o=this.points,s=(o.length-1)*e,r=Math.floor(s),a=s-r,p=o[r===0?r:r-1],h=o[r],c=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return n.set(Ec(a,p.x,h.x,c.x,f.x),Ec(a,p.y,h.y,c.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let o=e.points[t];this.points.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let o=e.points[t];this.points.push(new fe().fromArray(o))}return this}},hh=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:pa,CubicBezierCurve:ys,CubicBezierCurve3:ca,EllipseCurve:Fo,LineCurve:As,LineCurve3:fa,QuadraticBezierCurve:vs,QuadraticBezierCurve3:la,SplineCurve:Ts}),da=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),o=this.getCurveLengths(),s=0;for(;s<o.length;){if(o[s]>=n){let r=o[s]-n,a=this.curves[s],p=a.getLength(),h=p===0?0:1-r/p;return a.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,o=this.curves.length;n<o;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let o=0,s=this.curves;o<s.length;o++){let r=s[o],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,p=r.getPoints(a);for(let h=0;h<p.length;h++){let c=p[h];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let o=e.curves[t];this.curves.push(new hh[o.type]().fromJSON(o))}return this.cacheLengths=null,this}},Es=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new As(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,o){let s=new vs(this.currentPoint.clone(),new fe(e,t),new fe(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(e,t,n,o,s,r){let a=new ys(this.currentPoint.clone(),new fe(e,t),new fe(n,o),new fe(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ts(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,o,s,r){let a=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(e+a,t+p,n,o,s,r),this}absarc(e,t,n,o,s,r){return this.absellipse(e,t,n,n,o,s,r),this}ellipse(e,t,n,o,s,r,a,p){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,n,o,s,r,a,p),this}absellipse(e,t,n,o,s,r,a,p){let h=new Fo(e,t,n,o,s,r,a,p);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Es{constructor(e){super(e),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,o=this.holes.length;n<o;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let o=e.holes[t];this.holes.push(new Es().fromJSON(o))}return this}};function zd(i,e,t=2){let n=e&&e.length,o=n?e[0]*t:i.length,s=vf(i,0,o,t,!0),r=[];if(!s||s.next===s.prev)return r;let a,p,h;if(n&&(s=Zd(i,e,s,t)),i.length>80*t){a=i[0],p=i[1];let c=a,f=p;for(let l=t;l<o;l+=t){let d=i[l],_=i[l+1];d<a&&(a=d),_<p&&(p=_),d>c&&(c=d),_>f&&(f=_)}h=Math.max(c-a,f-p),h=h!==0?32767/h:0}return Fs(s,r,t,a,p,h,0),r}function vf(i,e,t,n,o){let s;if(o===hu(i,e,t,n)>0)for(let r=e;r<t;r+=n)s=Fc(r/n|0,i[r],i[r+1],s);else for(let r=t-n;r>=e;r-=n)s=Fc(r/n|0,i[r],i[r+1],s);return s&&Mo(s,s.next)&&(Cs(s),s=s.next),s}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mo(t,t.next)||mt(t.prev,t,t.next)===0)){if(Cs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fs(i,e,t,n,o,s,r){if(!i)return;!r&&s&&nu(i,n,o,s);let a=i;for(;i.prev!==i.next;){let p=i.prev,h=i.next;if(s?qd(i,n,o,s):Qd(i)){e.push(p.i,i.i,h.i),Cs(i),i=h.next,a=h.next;continue}if(i=h,i===a){r?r===1?(i=Yd(Ni(i),e),Fs(i,e,t,n,o,s,2)):r===2&&jd(i,e,t,n,o,s):Fs(Ni(i),e,t,n,o,s,1);break}}}function Qd(i){let e=i.prev,t=i,n=i.next;if(mt(e,t,n)>=0)return!1;let o=e.x,s=t.x,r=n.x,a=e.y,p=t.y,h=n.y,c=Math.min(o,s,r),f=Math.min(a,p,h),l=Math.max(o,s,r),d=Math.max(a,p,h),_=n.next;for(;_!==e;){if(_.x>=c&&_.x<=l&&_.y>=f&&_.y<=d&&fs(o,a,s,p,r,h,_.x,_.y)&&mt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function qd(i,e,t,n){let o=i.prev,s=i,r=i.next;if(mt(o,s,r)>=0)return!1;let a=o.x,p=s.x,h=r.x,c=o.y,f=s.y,l=r.y,d=Math.min(a,p,h),_=Math.min(c,f,l),U=Math.max(a,p,h),w=Math.max(c,f,l),u=ph(d,_,e,t,n),x=ph(U,w,e,t,n),W=i.prevZ,P=i.nextZ;for(;W&&W.z>=u&&P&&P.z<=x;){if(W.x>=d&&W.x<=U&&W.y>=_&&W.y<=w&&W!==o&&W!==r&&fs(a,c,p,f,h,l,W.x,W.y)&&mt(W.prev,W,W.next)>=0||(W=W.prevZ,P.x>=d&&P.x<=U&&P.y>=_&&P.y<=w&&P!==o&&P!==r&&fs(a,c,p,f,h,l,P.x,P.y)&&mt(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;W&&W.z>=u;){if(W.x>=d&&W.x<=U&&W.y>=_&&W.y<=w&&W!==o&&W!==r&&fs(a,c,p,f,h,l,W.x,W.y)&&mt(W.prev,W,W.next)>=0)return!1;W=W.prevZ}for(;P&&P.z<=x;){if(P.x>=d&&P.x<=U&&P.y>=_&&P.y<=w&&P!==o&&P!==r&&fs(a,c,p,f,h,l,P.x,P.y)&&mt(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function Yd(i,e){let t=i;do{let n=t.prev,o=t.next.next;!Mo(n,o)&&Ef(n,t,t.next,o)&&Ms(n,o)&&Ms(o,n)&&(e.push(n.i,t.i,o.i),Cs(t),Cs(t.next),t=i=o),t=t.next}while(t!==i);return Ni(t)}function jd(i,e,t,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&su(r,a)){let p=Ff(r,a);r=Ni(r,r.next),p=Ni(p,p.next),Fs(r,e,t,n,o,s,0),Fs(p,e,t,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function Zd(i,e,t,n){let o=[];for(let s=0,r=e.length;s<r;s++){let a=e[s]*n,p=s<r-1?e[s+1]*n:i.length,h=vf(i,a,p,n,!1);h===h.next&&(h.steiner=!0),o.push(ou(h))}o.sort(Kd);for(let s=0;s<o.length;s++)t=Jd(o[s],t);return t}function Kd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),o=(e.next.y-e.y)/(e.next.x-e.x);t=n-o}return t}function Jd(i,e){let t=eu(i,e);if(!t)return e;let n=Ff(t,i);return Ni(n,n.next),Ni(t,t.next)}function eu(i,e){let t=e,n=i.x,o=i.y,s=-1/0,r;if(Mo(i,t))return t;do{if(Mo(i,t.next))return t.next;if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,r=t.x<t.next.x?t:t.next,f===n))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,p=r.x,h=r.y,c=1/0;t=r;do{if(n>=t.x&&t.x>=p&&n!==t.x&&Tf(o<h?n:s,o,p,h,o<h?s:n,o,t.x,t.y)){let f=Math.abs(o-t.y)/(n-t.x);Ms(t,i)&&(f<c||f===c&&(t.x>r.x||t.x===r.x&&tu(r,t)))&&(r=t,c=f)}t=t.next}while(t!==a);return r}function tu(i,e){return mt(i.prev,i,e.prev)<0&&mt(e.next,i,i.next)<0}function nu(i,e,t,n){let o=i;do o.z===0&&(o.z=ph(o.x,o.y,e,t,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,iu(o)}function iu(i){let e,t=1;do{let n=i,o;i=null;let s=null;for(e=0;n;){e++;let r=n,a=0;for(let h=0;h<t&&(a++,r=r.nextZ,!!r);h++);let p=t;for(;a>0||p>0&&r;)a!==0&&(p===0||!r||n.z<=r.z)?(o=n,n=n.nextZ,a--):(o=r,r=r.nextZ,p--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;n=r}s.nextZ=null,t*=2}while(e>1);return i}function ph(i,e,t,n,o){return i=(i-t)*o|0,e=(e-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ou(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tf(i,e,t,n,o,s,r,a){return(o-r)*(e-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(o-r)*(n-a)}function fs(i,e,t,n,o,s,r,a){return!(i===r&&e===a)&&Tf(i,e,t,n,o,s,r,a)}function su(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ru(i,e)&&(Ms(i,e)&&Ms(e,i)&&au(i,e)&&(mt(i.prev,i,e.prev)||mt(i,e.prev,e))||Mo(i,e)&&mt(i.prev,i,i.next)>0&&mt(e.prev,e,e.next)>0)}function mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mo(i,e){return i.x===e.x&&i.y===e.y}function Ef(i,e,t,n){let o=Nr(mt(i,e,t)),s=Nr(mt(i,e,n)),r=Nr(mt(t,n,i)),a=Nr(mt(t,n,e));return!!(o!==s&&r!==a||o===0&&Lr(i,t,e)||s===0&&Lr(i,n,e)||r===0&&Lr(t,i,n)||a===0&&Lr(t,e,n))}function Lr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Nr(i){return i>0?1:i<0?-1:0}function ru(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ms(i,e){return mt(i.prev,i,i.next)<0?mt(i,e,i.next)>=0&&mt(i,i.prev,e)>=0:mt(i,e,i.prev)<0||mt(i,i.next,e)<0}function au(i,e){let t=i,n=!1,o=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&o<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ff(i,e){let t=ch(i.i,i.x,i.y),n=ch(e.i,e.x,e.y),o=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=o,o.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Fc(i,e,t,n){let o=ch(i,e,t);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Cs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ch(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hu(i,e,t,n){let o=0;for(let s=e,r=t-n;s<t;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}var fh=class{static triangulate(e,t,n=2){return zd(e,t,n)}},An=class i{static area(e){let t=e.length,n=0;for(let o=t-1,s=0;s<t;o=s++)n+=e[o].x*e[s].y-e[s].x*e[o].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],o=[],s=[];Mc(e),Cc(n,e);let r=e.length;t.forEach(Mc);for(let p=0;p<t.length;p++)o.push(r),r+=t[p].length,Cc(n,t[p]);let a=fh.triangulate(n,o);for(let p=0;p<a.length;p+=3)s.push(a.slice(p,p+3));return s}};function Mc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bs=class i extends Et{constructor(e=new Li([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,o=[],s=[];for(let a=0,p=e.length;a<p;a++){let h=e[a];r(h)}this.setAttribute("position",new Ut(o,3)),this.setAttribute("uv",new Ut(s,2)),this.computeVertexNormals();function r(a){let p=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,l=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,U=t.bevelOffset!==void 0?t.bevelOffset:0,w=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:pu,W,P=!1,D,H,g,G;if(u){W=u.getSpacedPoints(c),P=!0,l=!1;let Y=u.isCatmullRomCurve3?u.closed:!1;D=u.computeFrenetFrames(c,Y),H=new F,g=new F,G=new F}l||(w=0,d=0,_=0,U=0);let b=a.extractPoints(h),S=b.shape,A=b.holes;!An.isClockWise(S)&&(S=S.reverse());for(let Y=0,se=A.length;Y<se;Y++){let re=A[Y];An.isClockWise(re)&&(A[Y]=re.reverse())}function v(Y){let re=10000000000000001e-36,We=Y[0];for(let pe=1;pe<=Y.length;pe++){let Fe=pe%Y.length,be=Y[Fe],tt=be.x-We.x,st=be.y-We.y,pt=tt*tt+st*st,E=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(We.x),Math.abs(We.y)),St=re*E*E;if(pt<=St){Y.splice(Fe,1),pe--;continue}We=be}}v(S),A.forEach(v);let M=A.length,R=S;for(let Y=0;Y<M;Y++){let se=A[Y];S=S.concat(se)}function V(Y,se,re){return se||Ie("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(se,re)}let $=S.length;function Z(Y,se,re){let We,pe,Fe,be=Y.x-se.x,tt=Y.y-se.y,st=re.x-Y.x,pt=re.y-Y.y,E=be*be+tt*tt,St=be*pt-tt*st;if(Math.abs(St)>Number.EPSILON){let nt=Math.sqrt(E),dt=Math.sqrt(st*st+pt*pt),de=se.x-tt/nt,Ht=se.y+be/nt,$e=re.x-pt/dt,Qe=re.y+st/dt,X=(($e-de)*pt-(Qe-Ht)*st)/(be*pt-tt*st);We=de+be*X-Y.x,pe=Ht+tt*X-Y.y;let m=We*We+pe*pe;if(m<=2)return new fe(We,pe);Fe=Math.sqrt(m/2)}else{let nt=!1;be>Number.EPSILON?st>Number.EPSILON&&(nt=!0):be<-Number.EPSILON?st<-Number.EPSILON&&(nt=!0):Math.sign(tt)===Math.sign(pt)&&(nt=!0),nt?(We=-tt,pe=be,Fe=Math.sqrt(E)):(We=be,pe=tt,Fe=Math.sqrt(E/2))}return new fe(We/Fe,pe/Fe)}let z=[];for(let Y=0,se=R.length,re=se-1,We=Y+1;Y<se;Y++,re++,We++)re===se&&(re=0),We===se&&(We=0),z[Y]=Z(R[Y],R[re],R[We]);let J=[],le,Ge=z.concat();for(let Y=0,se=M;Y<se;Y++){let re=A[Y];le=[];for(let We=0,pe=re.length,Fe=pe-1,be=We+1;We<pe;We++,Fe++,be++)Fe===pe&&(Fe=0),be===pe&&(be=0),le[We]=Z(re[We],re[Fe],re[be]);J.push(le),Ge=Ge.concat(le)}let ee;if(w===0)ee=An.triangulateShape(R,A);else{let Y=[],se=[];for(let re=0;re<w;re++){let We=re/w,pe=d*Math.cos(We*Math.PI/2),Fe=_*Math.sin(We*Math.PI/2)+U;for(let be=0,tt=R.length;be<tt;be++){let st=V(R[be],z[be],Fe);Xe(st.x,st.y,-pe),We===0&&Y.push(st)}for(let be=0,tt=M;be<tt;be++){let st=A[be];le=J[be];let pt=[];for(let E=0,St=st.length;E<St;E++){let nt=V(st[E],le[E],Fe);Xe(nt.x,nt.y,-pe),We===0&&pt.push(nt)}We===0&&se.push(pt)}}ee=An.triangulateShape(Y,se)}let B=ee.length,te=_+U;for(let Y=0;Y<$;Y++){let se=l?V(S[Y],Ge[Y],te):S[Y];P?(g.copy(D.normals[0]).multiplyScalar(se.x),H.copy(D.binormals[0]).multiplyScalar(se.y),G.copy(W[0]).add(g).add(H),Xe(G.x,G.y,G.z)):Xe(se.x,se.y,0)}for(let Y=1;Y<=c;Y++)for(let se=0;se<$;se++){let re=l?V(S[se],Ge[se],te):S[se];P?(g.copy(D.normals[Y]).multiplyScalar(re.x),H.copy(D.binormals[Y]).multiplyScalar(re.y),G.copy(W[Y]).add(g).add(H),Xe(G.x,G.y,G.z)):Xe(re.x,re.y,f/c*Y)}for(let Y=w-1;Y>=0;Y--){let se=Y/w,re=d*Math.cos(se*Math.PI/2),We=_*Math.sin(se*Math.PI/2)+U;for(let pe=0,Fe=R.length;pe<Fe;pe++){let be=V(R[pe],z[pe],We);Xe(be.x,be.y,f+re)}for(let pe=0,Fe=A.length;pe<Fe;pe++){let be=A[pe];le=J[pe];for(let tt=0,st=be.length;tt<st;tt++){let pt=V(be[tt],le[tt],We);P?Xe(pt.x,pt.y+W[c-1].y,W[c-1].x+re):Xe(pt.x,pt.y,f+re)}}}he(),_e();function he(){let Y=o.length/3;if(l){let se=0,re=$*se;for(let We=0;We<B;We++){let pe=ee[We];Ve(pe[2]+re,pe[1]+re,pe[0]+re)}se=c+w*2,re=$*se;for(let We=0;We<B;We++){let pe=ee[We];Ve(pe[0]+re,pe[1]+re,pe[2]+re)}}else{for(let se=0;se<B;se++){let re=ee[se];Ve(re[2],re[1],re[0])}for(let se=0;se<B;se++){let re=ee[se];Ve(re[0]+$*c,re[1]+$*c,re[2]+$*c)}}n.addGroup(Y,o.length/3-Y,0)}function _e(){let Y=o.length/3,se=0;ae(R,se),se+=R.length;for(let re=0,We=A.length;re<We;re++){let pe=A[re];ae(pe,se),se+=pe.length}n.addGroup(Y,o.length/3-Y,1)}function ae(Y,se){let re=Y.length;for(;--re>=0;){let We=re,pe=re-1;pe<0&&(pe=Y.length-1);for(let Fe=0,be=c+w*2;Fe<be;Fe++){let tt=$*Fe,st=$*(Fe+1),pt=se+We+tt,E=se+pe+tt,St=se+pe+st,nt=se+We+st;Se(pt,E,St,nt)}}}function Xe(Y,se,re){p.push(Y),p.push(se),p.push(re)}function Ve(Y,se,re){Ce(Y),Ce(se),Ce(re);let We=o.length/3,pe=x.generateTopUV(n,o,We-3,We-2,We-1);Le(pe[0]),Le(pe[1]),Le(pe[2])}function Se(Y,se,re,We){Ce(Y),Ce(se),Ce(We),Ce(se),Ce(re),Ce(We);let pe=o.length/3,Fe=x.generateSideWallUV(n,o,pe-6,pe-3,pe-2,pe-1);Le(Fe[0]),Le(Fe[1]),Le(Fe[3]),Le(Fe[1]),Le(Fe[2]),Le(Fe[3])}function Ce(Y){o.push(p[Y*3+0]),o.push(p[Y*3+1]),o.push(p[Y*3+2])}function Le(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cu(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new hh[o.type]().fromJSON(o)),new i(n,e.options)}},pu={generateTopUV:function(i,e,t,n,o){let s=e[t*3],r=e[t*3+1],a=e[n*3],p=e[n*3+1],h=e[o*3],c=e[o*3+1];return[new fe(s,r),new fe(a,p),new fe(h,c)]},generateSideWallUV:function(i,e,t,n,o,s){let r=e[t*3],a=e[t*3+1],p=e[t*3+2],h=e[n*3],c=e[n*3+1],f=e[n*3+2],l=e[o*3],d=e[o*3+1],_=e[o*3+2],U=e[s*3],w=e[s*3+1],u=e[s*3+2];return Math.abs(a-c)<Math.abs(r-h)?[new fe(r,1-p),new fe(h,1-f),new fe(l,1-_),new fe(U,1-u)]:[new fe(a,1-p),new fe(c,1-f),new fe(d,1-_),new fe(w,1-u)]}};function cu(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hn=class i extends Et{constructor(e=1,t=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:o};let s=e/2,r=t/2,a=Math.floor(n),p=Math.floor(o),h=a+1,c=p+1,f=e/a,l=t/p,d=[],_=[],U=[],w=[];for(let u=0;u<c;u++){let x=u*l-r;for(let W=0;W<h;W++){let P=W*f-s;_.push(P,-x,0),U.push(0,0,1),w.push(W/a),w.push(1-u/p)}}for(let u=0;u<p;u++)for(let x=0;x<a;x++){let W=x+h*u,P=x+h*(u+1),D=x+1+h*(u+1),H=x+1+h*u;d.push(W,P,H),d.push(P,D,H)}this.setIndex(d),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(U,3)),this.setAttribute("uv",new Ut(w,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xi=class i extends Et{constructor(e=new Li([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],o=[],s=[],r=[],a=0,p=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(a,p,c),a+=p,p=0;this.setIndex(n),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2));function h(c){let f=o.length/3,l=c.extractPoints(t),d=l.shape,_=l.holes;An.isClockWise(d)===!1&&(d=d.reverse());for(let w=0,u=_.length;w<u;w++){let x=_[w];An.isClockWise(x)===!0&&(_[w]=x.reverse())}let U=An.triangulateShape(d,_);for(let w=0,u=_.length;w<u;w++){let x=_[w];d=d.concat(x)}for(let w=0,u=d.length;w<u;w++){let x=d[w];o.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let w=0,u=U.length;w<u;w++){let x=U[w],W=x[0]+f,P=x[1]+f,D=x[2]+f;n.push(W,P,D),p+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return fu(t,e)}static fromJSON(e,t){let n=[];for(let o=0,s=e.shapes.length;o<s;o++){let r=t[e.shapes[o]];n.push(r)}return new i(n,e.curveSegments)}};function fu(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let o=i[t];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e}var Rs=class extends kt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let o=i[t][n];if(Bc(o))o.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=o.clone();else if(Array.isArray(o))if(Bc(o[0])){let s=[];for(let r=0,a=o.length;r<a;r++)s[r]=o[r].clone();e[t][n]=s}else e[t][n]=o.slice();else e[t][n]=o}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let o in n)e[o]=n[o]}return e}function Bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Mf={clone:Ki,merge:zt},du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=du,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=lu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let r=this.uniforms[o].value;r&&r.isTexture?t.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[o]={type:"m4",value:r.toArray()}:t.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let o=e.uniforms[n];switch(this.uniforms[n]={},o.type){case"t":this.uniforms[n].value=t[o.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(o.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(o.value);break;case"v3":this.uniforms[n].value=new F().fromArray(o.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(o.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(o.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(o.value);break;default:this.uniforms[n].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ua=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Cn=class extends kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ir,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dt=class extends Cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $s=class extends kt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ir,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_a=class extends kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ls(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function wu(i){function e(o,s){return i[o]-i[s]}let t=i.length,n=new Array(t);for(let o=0;o!==t;++o)n[o]=o;return n.sort(e),n}function Rc(i,e,t){let n=i.length,o=new i.constructor(n);for(let s=0,r=0;r!==n;++s){let a=t[s]*e;for(let p=0;p!==e;++p)o[r++]=i[a+p]}return o}function _u(i,e,t,n){let o=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[o++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=i[o++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[o++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[o++];while(s!==void 0)}var Bn=class{constructor(e,t,n,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,o=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<o)){for(let a=n+2;;){if(o===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=o,o=t[++n],e<o)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let p=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===p)break;if(o=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(o=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,o)}return this.interpolate_(n,s,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o;for(let r=0;r!==o;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Bn{constructor(e,t,n,o){super(e,t,n,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,n){let o=this.parameterPositions,s=e-2,r=e+1,a=o[s],p=o[r];if(a===void 0)switch(this.getSettings_().endingStart){case sh:s=e,a=2*t-n;break;case rh:s=o.length-2,a=t+o[s]-o[s+1];break;default:s=e,a=n}if(p===void 0)switch(this.getSettings_().endingEnd){case sh:r=e,p=2*n-t;break;case rh:r=1,p=n+o[1]-o[0];break;default:r=e-1,p=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(p-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,o){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,p=e*a,h=p-a,c=this._offsetPrev,f=this._offsetNext,l=this._weightPrev,d=this._weightNext,_=(n-t)/(o-t),U=_*_,w=U*_,u=-l*w+2*l*U-l*_,x=(1+l)*w+(-1.5-2*l)*U+(-.5+l)*_+1,W=(-1-d)*w+(1.5+d)*U+.5*_,P=d*w-d*U;for(let D=0;D!==a;++D)s[D]=u*r[c+D]+x*r[h+D]+W*r[p+D]+P*r[f+D];return s}},Ua=class extends Bn{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e,t,n,o){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,p=e*a,h=p-a,c=(n-t)/(o-t),f=1-c;for(let l=0;l!==a;++l)s[l]=r[h+l]*f+r[p+l]*c;return s}},xa=class extends Bn{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends Bn{interpolate_(e,t,n,o){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,p=e*a,h=p-a,c=this.inTangents,f=this.outTangents;if(!c||!f){let _=(n-t)/(o-t),U=1-_;for(let w=0;w!==a;++w)s[w]=r[h+w]*U+r[p+w]*_;return s}let l=a*2,d=e-1;for(let _=0;_!==a;++_){let U=r[h+_],w=r[p+_],u=d*l+_*2,x=f[u],W=f[u+1],P=e*l+_*2,D=c[P],H=c[P+1],g=Uu(n,t,x,D,o);s[_]=Cf(g,U,W,H,w)}return s}};function Cf(i,e,t,n,o){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*o}function gu(i,e,t,n,o){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(o-n)}function Uu(i,e,t,n,o){let s=(i-e)/(o-e);for(let r=0;r<8;r++){let a=Cf(s,e,t,n,o)-i;if(Math.abs(a)<1e-10)break;let p=gu(s,e,t,n,o);if(Math.abs(p)<1e-10)break;s=Math.max(0,Math.min(1,s-a/p))}return s}var Jt=class{constructor(e,t,n,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_i(t,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_i(e.times,Array),values:_i(e.values,Array)};let o=e.getInterpolation();o!==e.DefaultInterpolation&&(n.interpolation=o),ls(e.settings)&&(n.settings={inTangents:_i(e.settings.inTangents,Array),outTangents:_i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mi:t=this.InterpolantFactoryMethodDiscrete;break;case Ci:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break;case ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Me("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mi;case this.InterpolantFactoryMethodLinear:return Ci;case this.InterpolantFactoryMethodSmooth:return Qr;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,o=t.length;n!==o;++n)t[n]+=e;ls(this.settings)&&($c(this.settings.inTangents,e),$c(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,o=t.length;n!==o;++n)t[n]*=e;ls(this.settings)&&(Ic(this.settings.inTangents,e),Ic(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,o=n.length,s=0,r=o-1;for(;s!==o&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==o){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,o=this.values,s=n.length;s===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){let p=n[a];if(typeof p=="number"&&isNaN(p)){Ie("KeyframeTrack: Time is not a valid number.",this,a,p),e=!1;break}if(r!==null&&r>p){Ie("KeyframeTrack: Out of order keys.",this,a,p,r),e=!1;break}r=p}if(o!==void 0&&nd(o))for(let a=0,p=o.length;a!==p;++a){let h=o[a];if(isNaN(h)){Ie("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),o=this.getInterpolation()===Qr,s=e.length-1,r=1;for(let a=1;a<s;++a){let p=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(o)p=!0;else{let f=a*n,l=f-n,d=f+n;for(let _=0;_!==n;++_){let U=t[f+_];if(U!==t[l+_]||U!==t[d+_]){p=!0;break}}}if(p){if(a!==r){e[r]=e[a];let f=a*n,l=r*n;for(let d=0;d!==n;++d)t[l+d]=t[f+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,p=r*n,h=0;h!==n;++h)t[p+h]=t[a+h];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,o=new n(this.name,e,t);return o.createInterpolant=this.createInterpolant,ls(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};function $c(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ic(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=Ci;var si=class extends Jt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Mi;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Jt{constructor(e,t,n,o){super(e,t,n,o)}};Is.prototype.ValueTypeName="color";var ri=class extends Jt{constructor(e,t,n,o){super(e,t,n,o)}};ri.prototype.ValueTypeName="number";var ma=class extends Bn{constructor(e,t,n,o){super(e,t,n,o)}interpolate_(e,t,n,o){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,p=(n-t)/(o-t),h=e*a;for(let c=h+a;h!==c;h+=4)sn.slerpFlat(s,0,r,h-a,r,h,p);return s}},ai=class extends Jt{constructor(e,t,n,o){super(e,t,n,o)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends Jt{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Mi;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Jt{constructor(e,t,n,o){super(e,t,n,o)}};Pi.prototype.ValueTypeName="vector";var Ls=class{constructor(e="",t=-1,n=[],o=Uf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=o,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,o=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Pu(n[r]).scale(o));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,o={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Jt.toJSON(n[s]));return o}static CreateFromMorphTargetSequence(e,t,n,o){let s=t.length,r=[];for(let a=0;a<s;a++){let p=[],h=[];p.push((a+s-1)%s,a,(a+1)%s),h.push(0,1,0);let c=wu(p);p=Rc(p,1,c),h=Rc(h,1,c),!o&&p[0]===0&&(p.push(s),h.push(h[0])),r.push(new ri(".morphTargetInfluences["+t[a].name+"]",p,h).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let o=e;n=o.geometry&&o.geometry.animations||o.animations}for(let o=0;o<n.length;o++)if(n[o].name===t)return n[o];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let o={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,p=e.length;a<p;a++){let h=e[a],c=h.name.match(s);if(c&&c.length>1){let f=c[1],l=o[f];l||(o[f]=l=[]),l.push(h)}}let r=[];for(let a in o)r.push(this.CreateFromMorphTargetSequence(a,o[a],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,o=e.length;n!==o;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xu(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ri;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return Is;case"quaternion":return ai;case"bool":case"boolean":return si;case"string":return hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Pu(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xu(i.type);if(i.times===void 0){let n=[],o=[];_u(i.keys,n,o,"value"),i.times=n,i.values=o}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ls(i.settings)&&(t.settings={inTangents:_i(i.settings.inTangents,Float32Array),outTangents:_i(i.settings.outTangents,Float32Array)}),t}var vn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oa=class{constructor(e,t,n){let o=this,s=!1,r=0,a=0,p,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,s===!1&&o.onStart!==void 0&&o.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,o.onProgress!==void 0&&o.onProgress(c,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(c){o.onError!==void 0&&o.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),p?p(c):c},this.setURLModifier=function(c){return p=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,l=h.length;f<l;f+=2){let d=h[f],_=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Oa,Rn=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(o,s){n.load(e,o,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jn={},lh=class extends Error{constructor(e,t){super(e),this.response=t}},Co=class extends Rn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=vn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Jn[e]!==void 0){Jn[e].push({onLoad:t,onProgress:n,onError:o});return}Jn[e]=[],Jn[e].push({onLoad:t,onProgress:n,onError:o});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,p=this.responseType;fetch(r).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Me("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let c=Jn[e],f=h.body.getReader(),l=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),d=l?parseInt(l):0,_=d!==0,U=0,w=new ReadableStream({start(u){x();function x(){f.read().then(({done:W,value:P})=>{if(W)u.close();else{U+=P.byteLength;let D=new ProgressEvent("progress",{lengthComputable:_,loaded:U,total:d});for(let H=0,g=c.length;H<g;H++){let G=c[H];G.onProgress&&G.onProgress(D)}u.enqueue(P),x()}},W=>{u.error(W)})}}});return new Response(w)}else throw new lh(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(p){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,a));case"json":return h.json();default:if(a==="")return h.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),l=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(l);return h.arrayBuffer().then(_=>d.decode(_))}}}).then(h=>{vn.add(`file:${e}`,h);let c=Jn[e];delete Jn[e];for(let f=0,l=c.length;f<l;f++){let d=c[f];d.onLoad&&d.onLoad(h)}}).catch(h=>{let c=Jn[e];if(c===void 0)throw this.manager.itemError(e),h;delete Jn[e];for(let f=0,l=c.length;f<l;f++){let d=c[f];d.onError&&d.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wo=new WeakMap,Wa=class extends Rn{constructor(e){super(e)}load(e,t,n,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=vn.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let f=wo.get(r);f===void 0&&(f=[],wo.set(r,f)),f.push({onLoad:t,onError:o})}return r}let a=Oo("img");function p(){c(),t&&t(this);let f=wo.get(this)||[];for(let l=0;l<f.length;l++){let d=f[l];d.onLoad&&d.onLoad(this)}wo.delete(this),s.manager.itemEnd(e)}function h(f){c(),o&&o(f),vn.remove(`image:${e}`);let l=wo.get(this)||[];for(let d=0;d<l.length;d++){let _=l[d];_.onError&&_.onError(f)}wo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",p,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",p,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vn.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Vi=class extends Rn{constructor(e){super(e)}load(e,t,n,o){let s=new Tt,r=new Wa(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,o),s}},Bo=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var eh=new qe,Nc=new F,Vc=new F,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,o){eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=o?o.z/s.x:1,a=o?o.w/s.y:1,p=o?o.x/s.x:0,h=o?o.y/s.y:0;e.coordinateSystem===mo||e.reversedDepth?t.set(.5*r,0,0,.5*r+p,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+p,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vr=new F,kr=new sn,yn=new F,Ns=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vr,kr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,kr,yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let o=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Vr,kr,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,kr,yn.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}},wi=new F,kc=new fe,zc=new fe,At=class extends Ns{constructor(e=50,t=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,kc,zc),t.subVectors(zc,kc)}setViewOffset(e,t,n,o,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ds*.5*this.fov)/this.zoom,n=2*t,o=this.aspect*n,s=-.5*o,r=this.view;if(this.view!==null&&this.view.enabled){let p=r.fullWidth,h=r.fullHeight;s+=r.offsetX*o/p,t-=r.offsetY*n/h,o*=r.width/p,n*=r.height/h}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends Ro{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bi*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||o!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=o,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vs=class extends Bo{constructor(e,t,n=0,o=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uh=class extends Ro{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0}},ki=class extends Bo{constructor(e,t,n=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zi=class extends Ns{constructor(e=-1,t=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2,s=n-e,r=n+e,a=o+t,p=o-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,a-=c*this.view.offsetY,p=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends Ro{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var th=new WeakMap,ks=class extends Rn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Me("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Me("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=vn.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(h=>{th.has(r)===!0?(o&&o(th.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(h),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let p=fetch(e,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(h){return vn.add(`image-bitmap:${e}`,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){o&&o(h),th.set(p,h),vn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});vn.add(`image-bitmap:${e}`,p),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _o=-90,go=1,$o=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new At(_o,go,e,t);o.layers=this.layers,this.add(o);let s=new At(_o,go,e,t);s.layers=this.layers,this.add(s);let r=new At(_o,go,e,t);r.layers=this.layers,this.add(r);let a=new At(_o,go,e,t);a.layers=this.layers,this.add(a);let p=new At(_o,go,e,t);p.layers=this.layers,this.add(p);let h=new At(_o,go,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,o,s,r,a,p]=t;for(let h of t)this.remove(h);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,p,h,c]=this.children,f=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let U=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let w=!1;e.isWebGLRenderer===!0?w=e.state.buffers.depth.getReversed():w=e.reversedDepthBuffer,e.setRenderTarget(n,0,o),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,o),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,o),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,o),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(n,4,o),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=U,e.setRenderTarget(n,5,o),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,l,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ha=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qh="\\[\\]\\.:\\/",mu=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",Ou="[^"+qh.replace("\\.","")+"]",Wu=/((?:WC+[\/:])*)/.source.replace("WC",Yh),Hu=/(WCOD+)?/.source.replace("WCOD",Ou),Gu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Du=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Su=new RegExp("^"+Wu+Hu+Gu+Du+"$"),Xu=["material","materials","bones","map"],zr=["__proto__","constructor","prototype"],_h=class{constructor(e,t,n){let o=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,o=this._bindings[n];o!==void 0&&o.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let o=this._targetGroup.nCachedObjects_,s=n.length;o!==s;++o)n[o].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mu,"")}static parseTrackName(e){let t=Su.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=n.nodeName&&n.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let s=n.nodeName.substring(o+1);Xu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,o),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let p=n(a.children);if(p)return p}return null},o=n(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)e[t++]=n[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let o=0,s=n.length;o!==s;++o)n[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,o=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(zr.includes(n)||zr.includes(t.objectIndex)||zr.includes(o)||zr.includes(s)){Ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let r=e[o];if(r===void 0){let h=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+h+"."+o+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(s!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){Ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}p=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(p=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=o;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=_h;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1);var gh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,o){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=o,this}};function jh(i,e,t,n){let o=bu(n);switch(t){case Fh:return i*e;case ya:return i*e/o.components*o.byteLength;case Aa:return i*e/o.components*o.byteLength;case Oi:return i*e*2/o.components*o.byteLength;case va:return i*e*2/o.components*o.byteLength;case Mh:return i*e*3/o.components*o.byteLength;case un:return i*e*4/o.components*o.byteLength;case Ta:return i*e*4/o.components*o.byteLength;case js:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ks:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case Ma:return Math.max(i,8)*Math.max(e,8)/2;case Ba:case Ra:case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case er:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case e0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case t0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case n0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case i0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case o0:case s0:case r0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case a0:case h0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tr:case p0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bu(i){switch(i){case tn:case Ah:return{byteLength:1,components:1};case Vo:case vh:case Gn:return{byteLength:2,components:1};case Xa:case ba:return{byteLength:2,components:4};case Hn:case Sa:case Zt:return{byteLength:4,components:1};case Th:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rl(){let i=null,e=!1,t=null,n=null;function o(s,r){n=i.requestAnimationFrame(o),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(o),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Au(i){let e=new WeakMap;function t(p,h){let c=p.array,f=p.usage,l=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,f),p.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=i.HALF_FLOAT;else if(c instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:p.version,size:l}}function n(p,h,c){let f=h.array,l=h.updateRanges;if(i.bindBuffer(c,p),l.length===0)i.bufferSubData(c,0,f);else{l.sort(o);let d=0;for(let _=1;_<l.length;_++){let U=l[d],w=l[_];w.start<=U.start+U.count+1?U.count=Math.max(U.count,w.start+w.count-U.start):(++d,l[d]=w)}l.length=d+1;for(let _=0,U=l.length;_<U;_++){let w=l[_];i.bufferSubData(c,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(p,h){return p.start-h.start}function s(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function r(p){p.isInterleavedBufferAttribute&&(p=p.data);let h=e.get(p);h&&(i.deleteBuffer(h.buffer),e.delete(p))}function a(p,h){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let f=e.get(p);(!f||f.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let c=e.get(p);if(c===void 0)e.set(p,t(p,h));else if(c.version<p.version){if(c.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,p,h),c.version=p.version}}return{get:s,remove:r,update:a}}var vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,Eu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bu=`#ifdef USE_AOMAP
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
#endif`,Ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$u=`#ifdef USE_BATCHING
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
#endif`,Iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,zu=`#ifdef USE_BUMPMAP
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tw=`#define PI 3.141592653589793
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
} // validated`,nw=`vec3 transformedNormal = objectNormal;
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
#endif`,iw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ow=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aw="gl_FragColor = linearToOutputTexel( gl_FragColor );",hw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pw=`#ifdef USE_ENVMAP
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
#endif`,cw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fw=`#ifdef USE_ENVMAP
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
#endif`,lw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dw=`#ifdef USE_ENVMAP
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
#endif`,uw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ww=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_w=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uw=`#ifdef USE_GRADIENTMAP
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
}`,xw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ow=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ww=`#ifdef USE_ANISOTROPY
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
#endif`,Hw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xw=`PhysicalMaterial material;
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
#endif`,bw=`uniform sampler2D dfgLUT;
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
}`,yw=`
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
#endif`,Aw=`#if defined( RE_IndirectDiffuse )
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
#endif`,vw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ew=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$w=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iw=`#if defined( USE_POINTS_UV )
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
#endif`,Lw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kw=`#if defined( USE_MORPHCOLORS )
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
#endif`,zw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qw=`#ifdef USE_MORPHTARGETS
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
#endif`,qw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform float backgroundBlurriness;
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,R_=`#define DISTANCE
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
}`,$_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,z_=`uniform vec3 diffuse;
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
}`,Q_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,j_=`#define MATCAP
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
}`,Z_=`#define NORMAL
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
}`,K_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,og=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:vu,alphahash_pars_fragment:Tu,alphamap_fragment:Eu,alphamap_pars_fragment:Fu,alphatest_fragment:Mu,alphatest_pars_fragment:Cu,aomap_fragment:Bu,aomap_pars_fragment:Ru,batching_pars_vertex:$u,batching_vertex:Iu,begin_vertex:Lu,beginnormal_vertex:Nu,bsdfs:Vu,iridescence_fragment:ku,bumpmap_pars_fragment:zu,clipping_planes_fragment:Qu,clipping_planes_pars_fragment:qu,clipping_planes_pars_vertex:Yu,clipping_planes_vertex:ju,color_fragment:Zu,color_pars_fragment:Ku,color_pars_vertex:Ju,color_vertex:ew,common:tw,defaultnormal_vertex:nw,displacementmap_pars_vertex:iw,displacementmap_vertex:ow,emissivemap_fragment:sw,emissivemap_pars_fragment:rw,colorspace_fragment:aw,colorspace_pars_fragment:hw,envmap_fragment:pw,envmap_common_pars_fragment:cw,envmap_pars_fragment:fw,envmap_pars_vertex:lw,envmap_physical_pars_fragment:Ww,envmap_vertex:dw,fog_vertex:uw,fog_pars_vertex:ww,fog_fragment:_w,fog_pars_fragment:gw,gradientmap_pars_fragment:Uw,lightmap_pars_fragment:xw,lights_lambert_fragment:Pw,lights_lambert_pars_fragment:mw,lights_pars_begin:Ow,lights_toon_fragment:Hw,lights_toon_pars_fragment:Gw,lights_phong_fragment:Dw,lights_phong_pars_fragment:Sw,lights_physical_fragment:Xw,lights_physical_pars_fragment:bw,lights_fragment_begin:yw,lights_fragment_maps:Aw,lights_fragment_end:vw,lightprobes_pars_fragment:Tw,logdepthbuf_fragment:Ew,logdepthbuf_pars_fragment:Fw,logdepthbuf_pars_vertex:Mw,logdepthbuf_vertex:Cw,map_fragment:Bw,map_pars_fragment:Rw,map_particle_fragment:$w,map_particle_pars_fragment:Iw,metalnessmap_fragment:Lw,metalnessmap_pars_fragment:Nw,morphinstance_vertex:Vw,morphcolor_vertex:kw,morphnormal_vertex:zw,morphtarget_pars_vertex:Qw,morphtarget_vertex:qw,normal_fragment_begin:Yw,normal_fragment_maps:jw,normal_pars_fragment:Zw,normal_pars_vertex:Kw,normal_vertex:Jw,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:o_,opaque_fragment:s_,packing:r_,premultiplied_alpha_fragment:a_,project_vertex:h_,dithering_fragment:p_,dithering_pars_fragment:c_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:u_,shadowmap_vertex:w_,shadowmask_pars_fragment:__,skinbase_vertex:g_,skinning_pars_vertex:U_,skinning_vertex:x_,skinnormal_vertex:P_,specularmap_fragment:m_,specularmap_pars_fragment:O_,tonemapping_fragment:W_,tonemapping_pars_fragment:H_,transmission_fragment:G_,transmission_pars_fragment:D_,uv_pars_fragment:S_,uv_pars_vertex:X_,uv_vertex:b_,worldpos_vertex:y_,background_vert:A_,background_frag:v_,backgroundCube_vert:T_,backgroundCube_frag:E_,cube_vert:F_,cube_frag:M_,depth_vert:C_,depth_frag:B_,distance_vert:R_,distance_frag:$_,equirect_vert:I_,equirect_frag:L_,linedashed_vert:N_,linedashed_frag:V_,meshbasic_vert:k_,meshbasic_frag:z_,meshlambert_vert:Q_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:j_,meshnormal_vert:Z_,meshnormal_frag:K_,meshphong_vert:J_,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:og,points_vert:sg,points_frag:rg,shadow_vert:ag,shadow_frag:hg,sprite_vert:pg,sprite_frag:cg},ar=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},o=[n,n,n,n,n,n];this.texture=new Ss(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Wn(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rt,blending:Yi});s.uniforms.tEquirect.value=t;let r=new ot(o,s),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=vt),new $o(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,o=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,o);e.setRenderTarget(s)}},d0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $o(1,10,null),this._boxMesh=new ot(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ci||e.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let o=this._boxMesh,s=this._cubeCamera;o.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function u0(i,e,t){return new ar(i,{minFilter:Ln,generateMipmaps:e,type:Gn,colorSpace:Yt,depthBuffer:t})}function Qo(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Rt,blending:Yi,depthTest:!1,depthWrite:!1})}function Rf(i){return Qo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $f(i){return Qo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fg=256,If=256,lg=512,Jh=class{constructor(e){this._cubeMapGenerator=new d0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let o=t*9-1,s=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,r=Math.min(Math.max(or(6/s),16),fg),a=Math.min(2*r,If),p=2/a,h=2/r,c=Math.max(Math.sqrt(Math.max(s*s-h*h/3-p*p/6,0)),.25*h);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=u0(r,!1,!1),n.texture.minFilter=vt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dg());let l=this._blurMaterial.uniforms;return l.envMap.value=f.texture,l.falloff.value=-.5/(c*c),l.level.value=Math.log2(f.width/a),l.sourceSize.value=a,l.radius.value=r>16?Math.ceil(4*c/p):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,o=e.mapping===ci||e.mapping===mi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(or(o),If),lg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=u0(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dg(){return Qo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},kn={basic:{uniforms:zt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:zt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:zt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:zt([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:zt([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:zt([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:zt([He.points,He.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:zt([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:zt([He.common,He.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:zt([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:zt([He.sprite,He.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:zt([He.common,He.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:zt([He.lights,He.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};kn.physical={uniforms:zt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var f0={r:0,b:0,g:0},ug=new qe,al=new ze;al.set(-1,0,0,0,1,0,0,0,1);function wg(i,e,t,n,o,s){let r=new Be(0),a=o===!0?0:1,p,h,c=null,f=0,l=null,d=new WeakMap,_=null;function U(D){let H=D.isScene===!0?D.background:null;if(H&&H.isTexture){let g=H.mapping;(g===ci||g===mi||g===Qs||g===qs)&&D.backgroundBlurriness>0&&H.isPMREMTexture===!1?H=w(D):H=e.get(H)}return H}function w(D){let H=D.background,g=d.get(D);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(D,g));let G=D.backgroundBlurriness;if(g.texture!==H||g.version!==H.pmremVersion||g.blurriness!==G){let b=H.image;if(!(b&&(H.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;_===null&&(_=new Jh(i)),g.renderTarget=_.fromTexture(H,G,g.renderTarget),g.texture!==H&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),H.addEventListener("dispose",g.onTextureDispose),g.texture=H),g.version=H.pmremVersion,g.blurriness=G}return g.renderTarget.texture}function u(D){let H=!1,g=U(D);g===null?W(r,a):g&&g.isColor&&(W(g,1),H=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?t.buffers.color.setClear(0,0,0,1,s):G==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||H)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(D,H){let g=U(H);g&&g.isCubeTexture?(h===void 0&&(h=new ot(new Wn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Ki(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(G,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=H.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=H.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(H.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(al),h.material.toneMapped=Je.getTransfer(g.colorSpace)!==ft,(c!==g||f!==g.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,c=g,f=g.version,l=i.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(p===void 0&&(p=new ot(new hn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Ki(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(p)),p.material.uniforms.t2D.value=g,p.material.uniforms.backgroundIntensity.value=H.backgroundIntensity,p.material.toneMapped=Je.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),p.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||f!==g.version||l!==i.toneMapping)&&(p.material.needsUpdate=!0,c=g,f=g.version,l=i.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function W(D,H){D.getRGB(f0,Qh(i)),t.buffers.color.setClear(f0.r,f0.g,f0.b,H,s)}function P(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(D,H=1){r.set(D),a=H,W(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(D){a=D,W(r,a)},render:u,addToRenderList:x,dispose:P}}function _g(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=l(null),s=o,r=!1;function a(A,C,v,M,R){let V=!1,$=f(A,M,v,C);s!==$&&(s=$,h(s.object)),V=d(A,M,v,R),V&&_(A,M,v,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,P(A,C,v,M),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function p(){return i.createVertexArray()}function h(A){return i.bindVertexArray(A)}function c(A){return i.deleteVertexArray(A)}function f(A,C,v,M){let R=M.wireframe===!0,V=n[C.id];V===void 0&&(V={},n[C.id]=V);let $=A.isInstancedMesh===!0?A.id:0,Z=V[$];Z===void 0&&(Z={},V[$]=Z);let z=Z[v.id];z===void 0&&(z={},Z[v.id]=z);let J=z[R];return J===void 0&&(J=l(p()),z[R]=J),J}function l(A){let C=[],v=[],M=[];for(let R=0;R<t;R++)C[R]=0,v[R]=0,M[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:v,attributeDivisors:M,object:A,attributes:{},index:null}}function d(A,C,v,M){let R=s.attributes,V=C.attributes,$=0,Z=v.getAttributes();for(let z in Z)if(Z[z].location>=0){let le=R[z],Ge=V[z];if(Ge===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(Ge=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(Ge=A.instanceColor)),le===void 0||le.attribute!==Ge||Ge&&le.data!==Ge.data)return!0;$++}return s.attributesNum!==$||s.index!==M}function _(A,C,v,M){let R={},V=C.attributes,$=0,Z=v.getAttributes();for(let z in Z)if(Z[z].location>=0){let le=V[z];le===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(le=A.instanceColor));let Ge={};Ge.attribute=le,le&&le.data&&(Ge.data=le.data),R[z]=Ge,$++}s.attributes=R,s.attributesNum=$,s.index=M}function U(){let A=s.newAttributes;for(let C=0,v=A.length;C<v;C++)A[C]=0}function w(A){u(A,0)}function u(A,C){let v=s.newAttributes,M=s.enabledAttributes,R=s.attributeDivisors;v[A]=1,M[A]===0&&(i.enableVertexAttribArray(A),M[A]=1),R[A]!==C&&(i.vertexAttribDivisor(A,C),R[A]=C)}function x(){let A=s.newAttributes,C=s.enabledAttributes;for(let v=0,M=C.length;v<M;v++)C[v]!==A[v]&&(i.disableVertexAttribArray(v),C[v]=0)}function W(A,C,v,M,R,V,$){$===!0?i.vertexAttribIPointer(A,C,v,R,V):i.vertexAttribPointer(A,C,v,M,R,V)}function P(A,C,v,M){U();let R=M.attributes,V=v.getAttributes(),$=C.defaultAttributeValues;for(let Z in V){let z=V[Z];if(z.location>=0){let J=R[Z];if(J===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let le=J.normalized,Ge=J.itemSize,ee=e.get(J);if(ee===void 0)continue;let B=ee.buffer,te=ee.type,he=ee.bytesPerElement,_e=te===i.INT||te===i.UNSIGNED_INT||J.gpuType===Sa;if(J.isInterleavedBufferAttribute){let ae=J.data,Xe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ve=J.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Se=0;Se<z.locationSize;Se++)u(z.location+Se,ae.meshPerAttribute);A.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Se=0;Se<z.locationSize;Se++)w(z.location+Se);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Se=0;Se<z.locationSize;Se++)W(z.location+Se,Ge/z.locationSize,te,le,Xe*he,(Ve+Ge/z.locationSize*Se)*he,_e)}else{if(J.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)u(z.location+ae,J.meshPerAttribute);A.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ae=0;ae<z.locationSize;ae++)w(z.location+ae);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ae=0;ae<z.locationSize;ae++)W(z.location+ae,Ge/z.locationSize,te,le,Ge*he,Ge/z.locationSize*ae*he,_e)}}else if($!==void 0){let le=$[Z];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(z.location,le);break;case 3:i.vertexAttrib3fv(z.location,le);break;case 4:i.vertexAttrib4fv(z.location,le);break;default:i.vertexAttrib1fv(z.location,le)}}}}x()}function D(){b();for(let A in n){let C=n[A];for(let v in C){let M=C[v];for(let R in M){let V=M[R];for(let $ in V)c(V[$].object),delete V[$];delete M[R]}}delete n[A]}}function H(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let v in C){let M=C[v];for(let R in M){let V=M[R];for(let $ in V)c(V[$].object),delete V[$];delete M[R]}}delete n[A.id]}function g(A){for(let C in n){let v=n[C];for(let M in v){let R=v[M];if(R[A.id]===void 0)continue;let V=R[A.id];for(let $ in V)c(V[$].object),delete V[$];delete R[A.id]}}}function G(A){for(let C in n){let v=n[C],M=A.isInstancedMesh===!0?A.id:0,R=v[M];if(R!==void 0){for(let V in R){let $=R[V];for(let Z in $)c($[Z].object),delete $[Z];delete R[V]}delete v[M],Object.keys(v).length===0&&delete n[C]}}}function b(){S(),r=!0,s!==o&&(s=o,h(s.object))}function S(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:b,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:H,releaseStatesOfObject:G,releaseStatesOfProgram:g,initAttributes:U,enableAttribute:w,disableUnusedAttributes:x}}function gg(i,e,t){let n;function o(p){n=p}function s(p,h){i.drawArrays(n,p,h),t.update(h,n,1)}function r(p,h,c){c!==0&&(i.drawArraysInstanced(n,p,h,c),t.update(h,n,c))}function a(p,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,p,0,h,0,c);let l=0;for(let d=0;d<c;d++)l+=h[d];t.update(l,n,1)}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function Ug(i,e,t,n){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(g){return!(g!==un&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let G=g===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==tn&&g!==Zt&&!G&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function p(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=p(h);c!==h&&(Me("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=i.getParameter(i.MAX_TEXTURE_SIZE),w=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),W=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),H=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:p,textureFormatReadable:r,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:U,maxCubemapSize:w,maxAttributes:u,maxVertexUniforms:x,maxVaryings:W,maxFragmentUniforms:P,maxSamples:D,samples:H}}function xg(i){let e=this,t=null,n=0,o=!1,s=!1,r=new On,a=new ze,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(f,l){let d=f.length!==0||l||n!==0||o;return o=l,n=f.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,l){t=c(f,l,0)},this.setState=function(f,l,d){let _=f.clippingPlanes,U=f.clipIntersection,w=f.clipShadows,u=i.get(f);if(!o||_===null||_.length===0||s&&!w)s?c(null):h();else{let x=s?0:n,W=x*4,P=u.clippingState||null;p.value=P,P=c(_,l,W,d);for(let D=0;D!==W;++D)P[D]=t[D];u.clippingState=P,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=x}};function h(){p.value!==t&&(p.value=t,p.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(f,l,d,_){let U=f!==null?f.length:0,w=null;if(U!==0){if(w=p.value,_!==!0||w===null){let u=d+U*4,x=l.matrixWorldInverse;a.getNormalMatrix(x),(w===null||w.length<u)&&(w=new Float32Array(u));for(let W=0,P=d;W!==U;++W,P+=4)r.copy(f[W]).applyMatrix4(x,a),r.normal.toArray(w,P),w[P+3]=r.constant}p.value=w,p.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,w}}var Lf=256,Pg=3,mg=20,hl=256,pl=16,Og=3,Wg=new F,Hg=new Be,Hi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new d0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,o=100,s={}){let{size:r=256,position:a=Wg}=s,p=this._renderer;this._setSize(r);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let f=p.autoClear,l=p.autoClearColor,d=p.autoClearDepth,_=p.autoClearStencil,U=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,U===null&&(e.background=p.getClearColor(Hg));let w=new $o(n,o,c);return w.position.copy(a),w.update(p,e),p.autoClear=f,p.autoClearColor=l,p.autoClearDepth=d,p.autoClearStencil=_,e.background=U,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,or(e))}_fromTexture(e,t){e.mapping===ci||e.mapping===mi?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=u0(e,!1,!1),n=Math.log2(e)-Pg;for(let o=0;o<=n;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=u0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gg(),this._integrationMaterial=Dg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/pl);for(let r=0;r<=n;r++){let a=i.lodToRoughness(r,n);if(r>n-Og)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let p=a>0?Math.log2(t)+.5*Math.log2(6/(hl*Math.pow(a,4)))+.5:0;o.roughness.value=a,o.lodBias.value=p,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sg());let n=this._blurMaterial,o=n.uniforms,s=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),o.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Gg(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hl}u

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
	`)}function Dg(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pl}},`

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
	`)}function Sg(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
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
	`)}function Xg(i){let e=new WeakMap,t=new WeakMap,n=null;function o(l,d=!1){return l==null?null:d?r(l):s(l)}function s(l){if(l&&l.isTexture){let d=l.mapping;if(d===Qs||d===qs)if(e.has(l)){let _=e.get(l).texture;return a(_,l.mapping)}else{let _=l.image;if(_&&_.height>0){let U=new ar(_.height);return U.fromEquirectangularTexture(i,l),e.set(l,U),l.addEventListener("dispose",h),a(U.texture,l.mapping)}else return null}}return l}function r(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let d=l.mapping,_=d===Qs||d===qs,U=d===ci||d===mi;if(_||U){let w=t.get(l),u=w!==void 0?w.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==u)return n===null&&(n=new Hi(i)),w=_?n.fromEquirectangular(l,w):n.fromCubemap(l,w),w.texture.pmremVersion=l.pmremVersion,t.set(l,w),w.texture;if(w!==void 0)return w.texture;{let x=l.image;return _&&x&&x.height>0||U&&x&&p(x)?(n===null&&(n=new Hi(i)),w=_?n.fromEquirectangular(l):n.fromCubemap(l),w.texture.pmremVersion=l.pmremVersion,t.set(l,w),l.addEventListener("dispose",c),w.texture):null}}}return l}function a(l,d){return d===Qs?l.mapping=ci:d===qs&&(l.mapping=mi),l}function p(l){let d=0,_=6;for(let U=0;U<_;U++)l[U]!==void 0&&d++;return d===_}function h(l){let d=l.target;d.removeEventListener("dispose",h);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function c(l){let d=l.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:o,dispose:f}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let o=i.getExtension(n);return e[n]=o,o}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let o=t(n);return o===null&&dn("WebGLRenderer: "+n+" extension not supported."),o}}}function yg(i,e,t,n){let o={},s=new WeakMap,r=new FinalizationRegistry(_=>delete o[_]);function a(_){p(_.target)}function p(_){_.index!==null&&e.remove(_.index);for(let w in _.attributes)e.remove(_.attributes[w]);_.removeEventListener("dispose",a),delete o[_.id],r.unregister(_);let U=s.get(_);U&&(e.remove(U),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,U){return o[U.id]!==void 0||(U.addEventListener("dispose",a),o[U.id]=new WeakRef(U),r.register(U,U.id,U),t.memory.geometries++),U}function c(_){let U=_.attributes;for(let w in U)e.update(U[w],i.ARRAY_BUFFER)}function f(_){let U=_.index,w=_.attributes.position,u=0;if(w===void 0)return;let x=U!==null?U.count:w.count-1,W=w.count>=65535?So:Do,P=new W(Math.ceil(x/3)*6,1),D=P.array;if(U!==null){let g=U.array;u=U.version;for(let G=0,b=0;G<x;G+=3){let S=g[G+0],A=g[G+1],C=g[G+2];D[b++]=S,D[b++]=A,D[b++]=A,D[b++]=C,D[b++]=C,D[b++]=S}}else{u=w.version;for(let g=0,G=0;g<x;g+=3){let b=g+0,S=g+1,A=g+2;D[G++]=b,D[G++]=S,D[G++]=S,D[G++]=A,D[G++]=A,D[G++]=b}}P.version=u;let H=s.get(_);H&&e.remove(H),s.set(_,P)}function l(_){let U=s.get(_);if(U){let w=_.index;w!==null&&U.version<w.version&&f(_)}else f(_);return s.get(_)}function d(){for(let _ in o){let U=o[_].deref();U!==void 0&&p(U)}}return{get:h,update:c,getWireframeAttribute:l,dispose:d}}function Ag(i,e,t){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function p(f,l){i.drawElements(n,l,s,f*r),t.update(l,n,1)}function h(f,l,d){d!==0&&(i.drawElementsInstanced(n,l,s,f*r,d),t.update(l,n,d))}function c(f,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,s,f,0,d);let U=0;for(let w=0;w<d;w++)U+=l[w];t.update(U,n,1)}this.setMode=o,this.setIndex=a,this.render=p,this.renderInstances=h,this.renderMultiDraw=c}function vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Ie("WebGLInfo: Unknown draw mode:",r);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:n}}function Tg(i,e,t){let n=new WeakMap,o=new ht;function s(r,a,p){let h=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,l=n.get(a);if(l===void 0||l.count!==f){let b=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",b)};l!==void 0&&l.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,U=a.morphAttributes.color!==void 0,w=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],W=0;d===!0&&(W=1),_===!0&&(W=2),U===!0&&(W=3);let P=a.attributes.position.count*W,D=1;P>e.maxTextureSize&&(D=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let H=new Float32Array(P*D*4*f),g=new xs(H,P,D,f);g.type=Zt,g.needsUpdate=!0;let G=W*4;for(let S=0;S<f;S++){let A=w[S],C=u[S],v=x[S],M=P*D*4*S;for(let R=0;R<A.count;R++){let V=R*G;d===!0&&(o.fromBufferAttribute(A,R),H[M+V+0]=o.x,H[M+V+1]=o.y,H[M+V+2]=o.z,H[M+V+3]=0),_===!0&&(o.fromBufferAttribute(C,R),H[M+V+4]=o.x,H[M+V+5]=o.y,H[M+V+6]=o.z,H[M+V+7]=0),U===!0&&(o.fromBufferAttribute(v,R),H[M+V+8]=o.x,H[M+V+9]=o.y,H[M+V+10]=o.z,H[M+V+11]=v.itemSize===4?o.w:1)}}l={count:f,texture:g,size:new fe(P,D)},n.set(a,l),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)p.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let U=0;U<h.length;U++)d+=h[U];let _=a.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",_),p.getUniforms().setValue(i,"morphTargetInfluences",h)}p.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),p.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:s}}function Eg(i,e,t,n,o){let s=new WeakMap;function r(h){let c=o.render.frame,f=h.geometry,l=e.get(h,f);if(s.get(l)!==c&&(e.update(l),s.set(l,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",p)===!1&&h.addEventListener("dispose",p),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return l}function a(){s=new WeakMap}function p(h){let c=h.target;c.removeEventListener("dispose",p),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Fg={[Hh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[zs]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function Mg(i,e,t,n,o,s){let r=new rn(e,t,{type:i,depthBuffer:o,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,p=null,h=null,c=new Et;c.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let f=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ot(c,f),d=new zi(-1,1,1,-1,0,1),_=null,U=null,w=!1,u,x=null,W=[],P=!1,D=performance.now();this.setSize=function(H,g){r.setSize(H,g),a!==null&&a.setSize(H,g),p!==null&&p.setSize(H,g);for(let G=0;G<W.length;G++){let b=W[G];b.setSize&&b.setSize(H,g)}},this.setEffects=function(H){W=H,P=W.length>0&&W[0].isRenderPass===!0;let g=r.width,G=r.height;W.length>0&&a===null&&(a=new rn(g,G,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),p=new rn(g,G,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let b=o===!0&&W.some(S=>S.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&h===null&&(h=new oi(g,G),s===!0&&(h.format=Nn,h.type=Zi)),r.dispose(),r.depthTexture=b?h:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let S=0;S<W.length;S++){let A=W[S];A.setSize&&A.setSize(g,G),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(h)}},this.begin=function(H,g){if(w||H.toneMapping===In&&W.length===0)return!1;if(x=g,g!==null){let G=g.width,b=g.height;(r.width!==G||r.height!==b)&&this.setSize(G,b)}return P===!1&&H.setRenderTarget(r),u=H.toneMapping,H.toneMapping=In,!0},this.hasRenderPass=function(){return P},this.end=function(H){H.toneMapping=u,w=!0;let g=performance.now(),G=(g-D)/1e3;D=g;let b=r,S=a;for(let A=0;A<W.length;A++){let C=W[A];C.enabled!==!1&&(C.render(H,S,b,G),C.needsSwap!==!1&&(b=S,S=S===a?p:a))}if(_!==H.outputColorSpace||U!==H.toneMapping){_=H.outputColorSpace,U=H.toneMapping,f.defines={},Je.getTransfer(_)===ft&&(f.defines.SRGB_TRANSFER="");let A=Fg[U];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,H.setRenderTarget(x),H.render(l,d),x=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),p!==null&&p.dispose(),h!==null&&h.dispose(),c.dispose(),f.dispose()}}var cl=new Tt,fl=new oi(1,1),ll=new Xs(1),dl=new xs,ul=new oa,wl=new Ss,Nf=[],Vf=[],kf=new Float32Array(16),zf=new Float32Array(9),Qf=new Float32Array(4);function qo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let o=e*t,s=Nf[o];if(s===void 0&&(s=new Float32Array(o),Nf[o]=s),e!==0){n.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(s,a)}return s}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _0(i,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(Ft(t,n))return;Qf.set(n),i.uniformMatrix2fv(this.addr,!1,Qf),Mt(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(Ft(t,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),Mt(t,n)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(Ft(t,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),Mt(t,n)}}function Vg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function g0(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function Kg(i,e,t){let n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?s=g0(fl):s=cl,t.setTexture2D(e||s,o)}function Jg(i,e,t){let n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTexture3D(e||ul,o)}function eU(i,e,t){let n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=g0(ll):s=wl,t.setTextureCube(e||s,o)}function tU(i,e,t){let n=this.cache,o=t.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),t.setTexture2DArray(e||dl,o)}function nU(i){switch(i){case 5126:return Cg;case 35664:return Bg;case 35665:return Rg;case 35666:return $g;case 35674:return Ig;case 35675:return Lg;case 35676:return Ng;case 5124:case 35670:return Vg;case 35667:case 35671:return kg;case 35668:case 35672:return zg;case 35669:case 35673:return Qg;case 5125:return qg;case 36294:return Yg;case 36295:return jg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return eU;case 36289:case 36303:case 36311:case 36292:return tU}}function iU(i,e){i.uniform1fv(this.addr,e)}function oU(i,e){let t=qo(e,this.size,2);i.uniform2fv(this.addr,t)}function sU(i,e){let t=qo(e,this.size,3);i.uniform3fv(this.addr,t)}function rU(i,e){let t=qo(e,this.size,4);i.uniform4fv(this.addr,t)}function aU(i,e){let t=qo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hU(i,e){let t=qo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pU(i,e){let t=qo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cU(i,e){i.uniform1iv(this.addr,e)}function fU(i,e){i.uniform2iv(this.addr,e)}function lU(i,e){i.uniform3iv(this.addr,e)}function dU(i,e){i.uniform4iv(this.addr,e)}function uU(i,e){i.uniform1uiv(this.addr,e)}function wU(i,e){i.uniform2uiv(this.addr,e)}function _U(i,e){i.uniform3uiv(this.addr,e)}function gU(i,e){i.uniform4uiv(this.addr,e)}function UU(i,e,t){let n=this.cache,o=e.length,s=_0(t,o);Ft(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=g0(fl):r=cl;for(let a=0;a!==o;++a)t.setTexture2D(e[a]||r,s[a])}function xU(i,e,t){let n=this.cache,o=e.length,s=_0(t,o);Ft(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==o;++r)t.setTexture3D(e[r]||ul,s[r])}function PU(i,e,t){let n=this.cache,o=e.length,s=_0(t,o);Ft(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=g0(ll):r=wl;for(let a=0;a!==o;++a)t.setTextureCube(e[a]||r,s[a])}function mU(i,e,t){let n=this.cache,o=e.length,s=_0(t,o);Ft(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==o;++r)t.setTexture2DArray(e[r]||dl,s[r])}function OU(i){switch(i){case 5126:return iU;case 35664:return oU;case 35665:return sU;case 35666:return rU;case 35674:return aU;case 35675:return hU;case 35676:return pU;case 5124:case 35670:return cU;case 35667:case 35671:return fU;case 35668:case 35672:return lU;case 35669:case 35673:return dU;case 5125:return uU;case 36294:return wU;case 36295:return _U;case 36296:return gU;case 35678:case 36198:case 36298:case 36306:case 35682:return UU;case 35679:case 36299:case 36307:return xU;case 35680:case 36300:case 36308:case 36293:return PU;case 36289:case 36303:case 36311:case 36292:return mU}}var ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nU(t.type)}},tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OU(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let o=this.seq;for(let s=0,r=o.length;s!==r;++s){let a=o[s];a.setValue(e,t[a.id],n)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function qf(i,e){i.seq.push(e),i.map[e.id]=e}function WU(i,e,t){let n=i.name,o=n.length;for(Zh.lastIndex=0;;){let s=Zh.exec(n),r=Zh.lastIndex,a=s[1],p=s[2]==="]",h=s[3];if(p&&(a=a|0),h===void 0||h==="["&&r+2===o){qf(t,h===void 0?new ep(a,i,e):new tp(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new np(a),qf(t,f)),t=f}}}var zo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),p=e.getUniformLocation(t,a.name);WU(a,p,this)}let o=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(r):s.push(r);o.length>0&&(this.seq=o.concat(s))}setValue(e,t,n,o){let s=this.map[t];s!==void 0&&s.setValue(e,n,o)}setOptional(e,t,n){let o=t[n];o!==void 0&&this.setValue(e,n,o)}static upload(e,t,n,o){for(let s=0,r=t.length;s!==r;++s){let a=t[s],p=n[a.id];p.needsUpdate!==!1&&a.setValue(e,p.value,o)}}static seqWithValue(e,t){let n=[];for(let o=0,s=e.length;o!==s;++o){let r=e[o];r.id in t&&n.push(r)}return n}};function Yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var HU=37297,GU=0;function DU(i,e){let t=i.split(`
`),n=[],o=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=o;r<s;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var jf=new ze;function SU(i){Je._getMatrix(jf,Je.workingColorSpace,i);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case gs:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+DU(i.getShaderSource(e),a)}else return s}function XU(i,e){let t=SU(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bU={[Hh]:"Linear",[Gh]:"Reinhard",[Dh]:"Cineon",[Sh]:"ACESFilmic",[bh]:"AgX",[zs]:"Neutral",[Xh]:"Custom"};function yU(i,e){let t=bU[e];return t===void 0?(Me("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var l0=new F;function AU(){Je.getLuminanceCoefficients(l0);let i=l0.x.toFixed(4),e=l0.y.toFixed(4),t=l0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vU(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function TU(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function EU(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){let s=i.getActiveAttrib(e,o),r=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function rr(i){return i!==""}function Kf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var FU=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(i){return i.replace(FU,MU)}function MU(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ip(t)}var CU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function el(i){return i.replace(CU,BU)}function BU(i,e,t,n){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function tl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var RU={[qi]:"SHADOWMAP_TYPE_PCF",[Io]:"SHADOWMAP_TYPE_VSM"};function $U(i){return RU[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IU={[mi]:"ENVMAP_MODE_REFRACTION"};function LU(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":IU[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NU={[Ga]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function VU(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":NU[i.combine]||"ENVMAP_BLENDING_NONE"}function kU(i,e,t,n){let o=i.getContext(),s=t.defines,r=t.vertexShader,a=t.fragmentShader,p=$U(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=LU(t),f=VU(t),l=vU(t),d=TU(s),_=o.createProgram(),U,w,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(U=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rr).join(`
`),U.length>0&&(U+=`
`),w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rr).join(`
`),w.length>0&&(w+=`
`)):(U=[tl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),w=[tl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Ke.tonemapping_pars_fragment:"",t.toneMapping!==In?yU("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,XU("linearToOutputTexel",t.outputColorSpace),AU(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),r=ip(r),r=Kf(r,t),r=Jf(r,t),a=ip(a),a=Kf(a,t),a=Jf(a,t),r=el(r),a=el(a),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,U=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,w=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let x=u+U+r,W=u+w+a,P=Yf(o,o.VERTEX_SHADER,x),D=Yf(o,o.FRAGMENT_SHADER,W);o.attachShader(_,P),o.attachShader(_,D),t.index0AttributeName!==void 0?o.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function H(S){if(i.debug.checkShaderErrors){let A=o.getProgramInfoLog(_)||"",C=o.getShaderInfoLog(P)||"",v=o.getShaderInfoLog(D)||"",M=A.trim(),R=C.trim(),V=v.trim(),$=!0,Z=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,_,P,D);else{let z=Zf(o,P,"vertex"),J=Zf(o,D,"fragment");Ie("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+M+`
`+z+`
`+J)}else M!==""?Me("WebGLProgram: Program Info Log:",M):(R===""||V==="")&&(Z=!1);Z&&(S.diagnostics={runnable:$,programLog:M,vertexShader:{log:R,prefix:U},fragmentShader:{log:V,prefix:w}})}o.deleteShader(P),o.deleteShader(D),g=new zo(o,_),G=EU(o,_)}let g;this.getUniforms=function(){return g===void 0&&H(this),g};let G;this.getAttributes=function(){return G===void 0&&H(this),G};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(_,HU)),b},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=GU++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=D,this}var zU=0,op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(n)===!1&&(o.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sp(e),t.set(e,n)),n}},sp=class{constructor(e){this.id=zU++,this.code=e,this.usedTimes=0}};function QU(i){return i===Oi||i===er||i===tr}function qU(i,e,t,n,o,s){let r=new Ps,a=new op,p=new Set,h=[],c=new Map,f=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return p.add(g),g===0?"uv":`uv${g}`}function _(g,G,b,S,A,C){let v=S.fog,M=A.geometry,R=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?S.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=e.get(g.envMap||R,V),Z=l[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&Me("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let J=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,le=J!==void 0?J.length:0,Ge=0;M.morphAttributes.position!==void 0&&(Ge=1),M.morphAttributes.normal!==void 0&&(Ge=2),M.morphAttributes.color!==void 0&&(Ge=3);let ee,B,te,he;if(Z){let Oe=kn[Z];ee=Oe.vertexShader,B=Oe.fragmentShader}else{ee=g.vertexShader,B=g.fragmentShader;let Oe=a.getVertexShaderStage(g),je=a.getFragmentShaderStage(g);a.update(g,Oe,je),te=Oe.id,he=je.id}let _e=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Xe=A.isInstancedMesh===!0,Ve=A.isBatchedMesh===!0,Se=!!g.map,Ce=!!g.matcap,Le=!!$,Y=Le&&$.isPMREMTexture===!0,se=!!g.aoMap,re=!!g.lightMap,We=!!g.bumpMap&&g.wireframe===!1,pe=!!g.normalMap,Fe=!!g.displacementMap,be=!!g.emissiveMap,tt=!!g.metalnessMap,st=!!g.roughnessMap,pt=g.anisotropy>0,E=g.clearcoat>0,St=g.diffuseRoughness>0,nt=g.dispersion>0,dt=g.retroreflectivity>0,de=g.iridescence>0,Ht=g.sheen>0,$e=g.transmission>0,Qe=pt&&!!g.anisotropyMap,X=E&&!!g.clearcoatMap,m=E&&!!g.clearcoatNormalMap,I=E&&!!g.clearcoatRoughnessMap,ne=St&&!!g.diffuseRoughnessMap,K=de&&!!g.iridescenceMap,ue=de&&!!g.iridescenceThicknessMap,ge=Ht&&!!g.sheenColorMap,q=Ht&&!!g.sheenRoughnessMap,j=!!g.specularMap,we=!!g.specularColorMap,ye=!!g.specularIntensityMap,y=$e&&!!g.transmissionMap,Q=$e&&!!g.thicknessMap,ie=!!g.gradientMap,ce=!!g.alphaMap,Pe=g.alphaTest>0,me=!!g.alphaHash,Ne=!!g.extensions,oe=In;g.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Ye=Y?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ee={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:B,defines:g.defines,customVertexShaderID:te,customFragmentShaderID:he,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Ve,batchingColor:Ve&&A._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&A.instanceColor!==null,instancingMorph:Xe&&A.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Se,matcap:Ce,envMap:Le,envMapMode:Le&&$.mapping,envMapPMREM:Y,envMapMaxLod:Y?Ye.length-1:null,envMapSize:Y?Ye[0].width:null,aoMap:se,lightMap:re,bumpMap:We,normalMap:pe,displacementMap:Fe,emissiveMap:be,normalMapObjectSpace:pe&&g.normalMapType===Pf,normalMapTangentSpace:pe&&g.normalMapType===ir,packedNormalMap:pe&&g.normalMapType===ir&&QU(g.normalMap.format),metalnessMap:tt,roughnessMap:st,anisotropy:pt,anisotropyMap:Qe,clearcoat:E,clearcoatMap:X,clearcoatNormalMap:m,clearcoatRoughnessMap:I,diffuseRoughness:St,diffuseRoughnessMap:ne,dispersion:nt,retroreflection:dt,iridescence:de,iridescenceMap:K,iridescenceThicknessMap:ue,sheen:Ht,sheenColorMap:ge,sheenRoughnessMap:q,specularMap:j,specularColorMap:we,specularIntensityMap:ye,transmission:$e,transmissionMap:y,thicknessMap:Q,gradientMap:ie,opaque:g.transparent===!1&&g.blending===Lo&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:Pe,alphaHash:me,combine:g.combine,mapUv:Se&&d(g.map.channel),aoMapUv:se&&d(g.aoMap.channel),lightMapUv:re&&d(g.lightMap.channel),bumpMapUv:We&&d(g.bumpMap.channel),normalMapUv:pe&&d(g.normalMap.channel),displacementMapUv:Fe&&d(g.displacementMap.channel),emissiveMapUv:be&&d(g.emissiveMap.channel),metalnessMapUv:tt&&d(g.metalnessMap.channel),roughnessMapUv:st&&d(g.roughnessMap.channel),anisotropyMapUv:Qe&&d(g.anisotropyMap.channel),clearcoatMapUv:X&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:m&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(g.sheenRoughnessMap.channel),specularMapUv:j&&d(g.specularMap.channel),specularColorMapUv:we&&d(g.specularColorMap.channel),specularIntensityMapUv:ye&&d(g.specularIntensityMap.channel),transmissionMapUv:y&&d(g.transmissionMap.channel),thicknessMapUv:Q&&d(g.thicknessMap.channel),alphaMapUv:ce&&d(g.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(pe||pt),vertexNormals:!!M.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!M.attributes.uv&&(Se||ce),fog:!!v,useFog:g.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||M.attributes.normal===void 0&&pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ge,numSunLights:G.sun.length,numDirLights:G.directional.length,numPointLights:G.point.length,numSpotLights:G.spot.length,numSpotLightMaps:G.spotLightMap.length,numRectAreaLights:G.rectArea.length,numHemiLights:G.hemi.length,numSunLightShadows:G.sunShadowMap.length,numDirLightShadows:G.directionalShadowMap.length,numPointLightShadows:G.pointShadowMap.length,numSpotLightShadows:G.spotShadowMap.length,numSpotLightShadowsWithMaps:G.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Se&&g.map.isVideoTexture===!0&&Je.getTransfer(g.map.colorSpace)===ft,decodeVideoTextureEmissive:be&&g.emissiveMap.isVideoTexture===!0&&Je.getTransfer(g.emissiveMap.colorSpace)===ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===en,flipSided:g.side===Rt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ne&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&g.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ee.vertexUv1s=p.has(1),Ee.vertexUv2s=p.has(2),Ee.vertexUv3s=p.has(3),p.clear(),Ee}function U(g){let G=[];if(g.shaderID?G.push(g.shaderID):(G.push(g.customVertexShaderID),G.push(g.customFragmentShaderID)),g.defines!==void 0)for(let b in g.defines)G.push(b),G.push(g.defines[b]);return g.isRawShaderMaterial===!1&&(w(G,g),u(G,g)),G.push(g.customProgramCacheKey),G.join()}function w(g,G){g.push(G.precision),g.push(G.outputColorSpace),g.push(G.envMapMode),g.push(G.envMapPMREM),g.push(G.envMapMaxLod),g.push(G.envMapSize),g.push(G.mapUv),g.push(G.alphaMapUv),g.push(G.lightMapUv),g.push(G.aoMapUv),g.push(G.bumpMapUv),g.push(G.normalMapUv),g.push(G.displacementMapUv),g.push(G.emissiveMapUv),g.push(G.metalnessMapUv),g.push(G.roughnessMapUv),g.push(G.anisotropyMapUv),g.push(G.clearcoatMapUv),g.push(G.clearcoatNormalMapUv),g.push(G.clearcoatRoughnessMapUv),g.push(G.diffuseRoughnessMapUv),g.push(G.iridescenceMapUv),g.push(G.iridescenceThicknessMapUv),g.push(G.sheenColorMapUv),g.push(G.sheenRoughnessMapUv),g.push(G.specularMapUv),g.push(G.specularColorMapUv),g.push(G.specularIntensityMapUv),g.push(G.transmissionMapUv),g.push(G.thicknessMapUv),g.push(G.combine),g.push(G.fogExp2),g.push(G.sizeAttenuation),g.push(G.morphTargetsCount),g.push(G.numSunLights),g.push(G.numDirLights),g.push(G.numPointLights),g.push(G.numSpotLights),g.push(G.numSpotLightMaps),g.push(G.numHemiLights),g.push(G.numRectAreaLights),g.push(G.numSunLightShadows),g.push(G.numDirLightShadows),g.push(G.numPointLightShadows),g.push(G.numSpotLightShadows),g.push(G.numSpotLightShadowsWithMaps),g.push(G.numLightProbeGrids),g.push(G.shadowMapType),g.push(G.toneMapping),g.push(G.numClippingPlanes),g.push(G.numClipIntersection),g.push(G.depthPacking)}function u(g,G){r.disableAll(),G.instancing&&r.enable(0),G.instancingColor&&r.enable(1),G.instancingMorph&&r.enable(2),G.matcap&&r.enable(3),G.envMap&&r.enable(4),G.normalMapObjectSpace&&r.enable(5),G.normalMapTangentSpace&&r.enable(6),G.clearcoat&&r.enable(7),G.iridescence&&r.enable(8),G.alphaTest&&r.enable(9),G.vertexColors&&r.enable(10),G.vertexAlphas&&r.enable(11),G.vertexUv1s&&r.enable(12),G.vertexUv2s&&r.enable(13),G.vertexUv3s&&r.enable(14),G.vertexTangents&&r.enable(15),G.anisotropy&&r.enable(16),G.alphaHash&&r.enable(17),G.batching&&r.enable(18),G.dispersion&&r.enable(19),G.retroreflection&&r.enable(24),G.diffuseRoughness&&r.enable(25),G.batchingColor&&r.enable(20),G.gradientMap&&r.enable(21),G.packedNormalMap&&r.enable(22),G.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),G.fog&&r.enable(0),G.useFog&&r.enable(1),G.flatShading&&r.enable(2),G.logarithmicDepthBuffer&&r.enable(3),G.reversedDepthBuffer&&r.enable(4),G.skinning&&r.enable(5),G.morphTargets&&r.enable(6),G.morphNormals&&r.enable(7),G.morphColors&&r.enable(8),G.premultipliedAlpha&&r.enable(9),G.shadowMapEnabled&&r.enable(10),G.doubleSided&&r.enable(11),G.flipSided&&r.enable(12),G.useDepthPacking&&r.enable(13),G.dithering&&r.enable(14),G.transmission&&r.enable(15),G.sheen&&r.enable(16),G.opaque&&r.enable(17),G.pointsUvs&&r.enable(18),G.decodeVideoTexture&&r.enable(19),G.decodeVideoTextureEmissive&&r.enable(20),G.alphaToCoverage&&r.enable(21),G.numLightProbeGrids>0&&r.enable(22),G.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function x(g){let G=l[g.type],b;if(G){let S=kn[G];b=Mf.clone(S.uniforms)}else b=g.uniforms;return b}function W(g,G){let b=c.get(G);return b!==void 0?++b.usedTimes:(b=new kU(i,G,g,o),h.push(b),c.set(G,b)),b}function P(g){if(--g.usedTimes===0){let G=h.indexOf(g);h[G]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function D(g){a.remove(g)}function H(){a.dispose()}return{getParameters:_,getProgramCacheKey:U,getUniforms:x,acquireProgram:W,releaseProgram:P,releaseShaderCache:D,programs:h,dispose:H}}function YU(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,p){i.get(r)[a]=p}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:o,dispose:s}}function jU(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function il(){let i=[],e=0,t=[],n=[],o=[];function s(){e=0,t.length=0,n.length=0,o.length=0}function r(l){let d=0;return l.isInstancedMesh&&(d+=2),l.isSkinnedMesh&&(d+=1),d}function a(l,d,_,U,w,u){let x=i[e];return x===void 0?(x={id:l.id,object:l,geometry:d,material:_,materialVariant:r(l),groupOrder:U,renderOrder:l.renderOrder,z:w,group:u},i[e]=x):(x.id=l.id,x.object=l,x.geometry=d,x.material=_,x.materialVariant=r(l),x.groupOrder=U,x.renderOrder=l.renderOrder,x.z=w,x.group=u),e++,x}function p(l,d,_,U,w,u,x){x.reversedDepth===!0&&(w=-w);let W=a(l,d,_,U,w,u);_.transmission>0?n.push(W):_.transparent===!0?o.push(W):t.push(W)}function h(l,d,_,U,w,u){let x=a(l,d,_,U,w,u);_.transmission>0?n.unshift(x):_.transparent===!0?o.unshift(x):t.unshift(x)}function c(l,d){t.length>1&&t.sort(l||jU),n.length>1&&n.sort(d||nl),o.length>1&&o.sort(d||nl)}function f(){for(let l=e,d=i.length;l<d;l++){let _=i[l];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:o,init:s,push:p,unshift:h,finish:f,sort:c}}function ZU(){let i=new WeakMap;function e(n,o){let s=i.get(n),r;return s===void 0?(r=new il,i.set(n,[r])):o>=s.length?(r=new il,s.push(r)):r=s[o],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function KU(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Be};break;case"SpotLight":t={position:new F,direction:new F,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function JU(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ex=0;function tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nx(i){let e=new KU,t=JU(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new F,s=new qe,r=new qe;function a(h){let c=0,f=0,l=0,d=0,_=0,U=0,w=0,u=0,x=0,W=0,P=0,D=0,H=0,g=0,G=0,b=0;h.sort(tx);for(let A=0,C=h.length;A<C;A++){let v=h[A],M=v.color,R=v.intensity,V=v.distance,$=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===Oi?$=v.shadow.map.texture:$=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)c+=M.r*R,f+=M.g*R,l+=M.b*R;else if(v.isSunLight){let Z=e.get(v);if(Z.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let z=v.shadow,J=t.get(v);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[_]=J,n.sunShadowMap[_]=$;let le=z.getViewportCount();for(let Ge=0;Ge<le;Ge++)n.sunShadowMatrix[U+Ge]=z.getMatrix(Ge),n.sunShadowCascade[U+Ge]=z._cascadeData[Ge];U+=le,_++}n.sun[d]=Z,d++}else if(v.isDirectionalLight){let Z=e.get(v);if(Z.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let z=v.shadow,J=t.get(v);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.directionalShadow[w]=J,n.directionalShadowMap[w]=$,n.directionalShadowMatrix[w]=v.shadow.matrix,D++}n.directional[w]=Z,w++}else if(v.isSpotLight){let Z=e.get(v);Z.position.setFromMatrixPosition(v.matrixWorld),Z.color.copy(M).multiplyScalar(R),Z.distance=V,Z.coneCos=Math.cos(v.angle),Z.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),Z.decay=v.decay,n.spot[x]=Z;let z=v.shadow;if(v.map&&(n.spotLightMap[G]=v.map,G++,z.updateMatrices(v),v.castShadow&&b++),n.spotLightMatrix[x]=z.matrix,v.castShadow){let J=t.get(v);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=$,g++}x++}else if(v.isRectAreaLight){let Z=e.get(v);Z.color.copy(M).multiplyScalar(R),Z.halfWidth.set(v.width*.5,0,0),Z.halfHeight.set(0,v.height*.5,0),n.rectArea[W]=Z,W++}else if(v.isPointLight){let Z=e.get(v);if(Z.color.copy(v.color).multiplyScalar(v.intensity),Z.distance=v.distance,Z.decay=v.decay,v.castShadow){let z=v.shadow,J=t.get(v);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,J.shadowCameraNear=z.camera.near,J.shadowCameraFar=z.camera.far,n.pointShadow[u]=J,n.pointShadowMap[u]=$,n.pointShadowMatrix[u]=v.shadow.matrix,H++}n.point[u]=Z,u++}else if(v.isHemisphereLight){let Z=e.get(v);Z.skyColor.copy(v.color).multiplyScalar(R),Z.groundColor.copy(v.groundColor).multiplyScalar(R),n.hemi[P]=Z,P++}}W>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=l;let S=n.hash;(S.sunLength!==d||S.directionalLength!==w||S.pointLength!==u||S.spotLength!==x||S.rectAreaLength!==W||S.hemiLength!==P||S.numSunShadows!==_||S.numDirectionalShadows!==D||S.numPointShadows!==H||S.numSpotShadows!==g||S.numSpotMaps!==G)&&(n.sun.length=d,n.directional.length=w,n.spot.length=x,n.rectArea.length=W,n.point.length=u,n.hemi.length=P,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=U,n.sunShadowCascade.length=U,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=H,n.pointShadowMap.length=H,n.pointShadowMatrix.length=H,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+G-b,n.spotLightMap.length=G,n.numSpotLightShadowsWithMaps=b,S.sunLength=d,S.directionalLength=w,S.pointLength=u,S.spotLength=x,S.rectAreaLength=W,S.hemiLength=P,S.numSunShadows=_,S.numDirectionalShadows=D,S.numPointShadows=H,S.numSpotShadows=g,S.numSpotMaps=G,n.version=ex++)}function p(h,c){let f=0,l=0,d=0,_=0,U=0,w=0,u=c.matrixWorldInverse;for(let x=0,W=h.length;x<W;x++){let P=h[x];if(P.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(u),f++}else if(P.isDirectionalLight){let D=n.directional[l];D.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(u),l++}else if(P.isSpotLight){let D=n.spot[_];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(u),D.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(u),_++}else if(P.isRectAreaLight){let D=n.rectArea[U];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(u),r.identity(),s.copy(P.matrixWorld),s.premultiply(u),r.extractRotation(s),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),D.halfWidth.applyMatrix4(r),D.halfHeight.applyMatrix4(r),U++}else if(P.isPointLight){let D=n.point[d];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(u),d++}else if(P.isHemisphereLight){let D=n.hemi[w];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(u),w++}}}return{setup:a,setupView:p,state:n}}function ol(i){let e=new nx(i),t=[],n=[],o=[];function s(f){c.camera=f,t.length=0,n.length=0,o.length=0}function r(f){f.isLightProbeGrid?o.push(f):t.push(f)}function a(f){n.push(f)}function p(){e.setup(t),o.sort((f,l)=>f.priority-l.priority||f.id-l.id)}function h(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:p,setupLightsView:h,pushLight:r,pushShadow:a}}function ix(i){let e=new WeakMap;function t(o,s=0){let r=e.get(o),a;return r===void 0?(a=new ol(i),e.set(o,[a])):s>=r.length?(a=new ol(i),r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`,rx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ax=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],sl=new qe,sr=new F,Kh=new F;function hx(i,e,t){let n=new Ui,o=new fe,s=new fe,r=new ht,a=new wa,p=new _a,h={},c=t.maxTextureSize,f={[$n]:Rt,[Rt]:$n,[en]:en},l=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:ox,fragmentShader:sx}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let _=new Et;_.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let U=new ot(_,l),w=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qi;let u=this.type;this.render=function(H,g,G){if(w.enabled===!1||w.autoUpdate===!1&&w.needsUpdate===!1||H.length===0)return;this.type===Yc&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qi);let b=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Yi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let v=u!==this.type;v&&g.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(R=>R.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,R=H.length;M<R;M++){let V=H[M],$=V.shadow;if($===void 0){Me("WebGLShadowMap:",V,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;o.copy($.mapSize);let Z=$.getFrameExtents();o.multiply(Z),s.copy($.mapSize),(o.x>c||o.y>c)&&(o.x>c&&(s.x=Math.floor(c/Z.x),o.x=s.x*Z.x,$.mapSize.x=s.x),o.y>c&&(s.y=Math.floor(c/Z.y),o.y=s.y*Z.y,$.mapSize.y=s.y));let z=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=z,$.map===null||v===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Io){if(V.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new rn(o.x,o.y,{format:Oi,type:Gn,minFilter:vt,magFilter:vt,generateMipmaps:!1}),$.map.texture.name=V.name+".shadowMap",$.map.depthTexture=new oi(o.x,o.y,Zt),$.map.depthTexture.name=V.name+".shadowMapDepth",$.map.depthTexture.format=Tn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=xt,$.map.depthTexture.magFilter=xt}else V.isPointLight?($.map=new ar(o.x),$.map.depthTexture=new Xs(o.x,Hn)):($.map=new rn(o.x,o.y),$.map.depthTexture=new oi(o.x,o.y,Hn)),$.map.depthTexture.name=V.name+".shadowMap",$.map.depthTexture.format=Tn,this.type===qi?($.map.depthTexture.compareFunction=z?Rh:Bh,$.map.depthTexture.minFilter=vt,$.map.depthTexture.magFilter=vt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=xt,$.map.depthTexture.magFilter=xt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==o.x||$.map.height!==o.y)&&$.map.setSize(o.x,o.y);let J=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();V.isPointLight!==!0&&$.updateMatrices(V,G);let le=($.camera.layers.mask&4294967294)!==0?$.camera.layers:G.layers;for(let Ge=0;Ge<J;Ge++){let ee=$.getCamera(Ge);if(V.isPointLight){let B=$.camera,te=$.matrix,he=V.distance||B.far;he!==B.far&&(B.far=he,B.updateProjectionMatrix()),sr.setFromMatrixPosition(V.matrixWorld),B.position.copy(sr),Kh.copy(B.position),Kh.add(rx[Ge]),B.up.copy(ax[Ge]),B.lookAt(Kh),B.updateMatrixWorld(),te.makeTranslation(-sr.x,-sr.y,-sr.z),sl.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$._frustum.setFromProjectionMatrix(sl,B.coordinateSystem,B.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget($.map),i.clear());let B=$.getViewport(Ge);r.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),C.viewport(r)}n=$.getFrustum(Ge),P(g,G,ee,V,le,this.type)}$.isPointLightShadow!==!0&&this.type===Io&&x($,G),$.needsUpdate=!1}u=this.type,w.needsUpdate=!1,i.setRenderTarget(b,S,A)};function x(H,g){let G=e.update(U);l.defines.VSM_SAMPLES!==H.blurSamples&&(l.defines.VSM_SAMPLES=H.blurSamples,d.defines.VSM_SAMPLES=H.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),H.mapPass===null?H.mapPass=new rn(o.x,o.y,{format:Oi,type:Gn}):(H.mapPass.width!==H.map.width||H.mapPass.height!==H.map.height)&&H.mapPass.setSize(H.map.width,H.map.height),l.uniforms.shadow_pass.value=H.map.depthTexture,l.uniforms.resolution.value.set(H.map.width,H.map.height),l.uniforms.radius.value=H.radius,i.setRenderTarget(H.mapPass),i.clear(),i.renderBufferDirect(g,null,G,l,U,null),d.uniforms.shadow_pass.value=H.mapPass.texture,d.uniforms.resolution.value.set(H.map.width,H.map.height),d.uniforms.radius.value=H.radius,i.setRenderTarget(H.map),i.clear(),i.renderBufferDirect(g,null,G,d,U,null)}function W(H,g,G,b){let S=null,A=G.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(A!==void 0)S=A;else if(S=G.isPointLight===!0?p:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=S.uuid,v=g.uuid,M=h[C];M===void 0&&(M={},h[C]=M);let R=M[v];R===void 0&&(R=S.clone(),M[v]=R,g.addEventListener("dispose",D)),S=R}if(S.visible=g.visible,S.wireframe=g.wireframe,b===Io?S.side=g.shadowSide!==null?g.shadowSide:g.side:S.side=g.shadowSide!==null?g.shadowSide:f[g.side],S.alphaMap=g.alphaMap,S.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,S.map=g.map,S.clipShadows=g.clipShadows,S.clippingPlanes=g.clippingPlanes,S.clipIntersection=g.clipIntersection,S.displacementMap=g.displacementMap,S.displacementScale=g.displacementScale,S.displacementBias=g.displacementBias,S.wireframeLinewidth=g.wireframeLinewidth,S.linewidth=g.linewidth,G.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=i.properties.get(S);C.light=G}return S}function P(H,g,G,b,S,A){if(H.visible===!1)return;if(H.layers.test(S)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&A===Io)&&(!H.frustumCulled||H.intersectsFrustum(n))){H.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,H.matrixWorld);let M=e.update(H),R=H.material;if(Array.isArray(R)){let V=M.groups;for(let $=0,Z=V.length;$<Z;$++){let z=V[$],J=R[z.materialIndex];if(J&&J.visible){let le=W(H,J,b,A);H.onBeforeShadow(i,H,g,G,M,le,z),i.renderBufferDirect(G,null,M,le,H,z),H.onAfterShadow(i,H,g,G,M,le,z)}}}else if(R.visible){let V=W(H,R,b,A);H.onBeforeShadow(i,H,g,G,M,V,null),i.renderBufferDirect(G,null,M,V,H,null),H.onAfterShadow(i,H,g,G,M,V,null)}}let v=H.children;for(let M=0,R=v.length;M<R;M++)P(v[M],g,G,b,S,A)}function D(H){H.target.removeEventListener("dispose",D);for(let G in h){let b=h[G],S=H.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}function px(i,e){function t(){let y=!1,Q=new ht,ie=null,ce=new ht(0,0,0,0);return{setMask:function(Pe){ie!==Pe&&!y&&(i.colorMask(Pe,Pe,Pe,Pe),ie=Pe)},setLocked:function(Pe){y=Pe},setClear:function(Pe,me,Ne,oe,Ye){Ye===!0&&(Pe*=oe,me*=oe,Ne*=oe),Q.set(Pe,me,Ne,oe),ce.equals(Q)===!1&&(i.clearColor(Pe,me,Ne,oe),ce.copy(Q))},reset:function(){y=!1,ie=null,ce.set(-1,0,0,0)}}}function n(){let y=!1,Q=!1,ie=null,ce=null,Pe=null;return{setReversed:function(me){if(Q!==me){let Ne=e.get("EXT_clip_control");me?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Q=me;let oe=Pe;Pe=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(me){me?ae(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(me){ie!==me&&!y&&(i.depthMask(me),ie=me)},setFunc:function(me){if(Q&&(me=yf[me]),ce!==me){switch(me){case Yr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case Zr:i.depthFunc(i.LESS);break;case xo:i.depthFunc(i.LEQUAL);break;case Kr:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=me}},setLocked:function(me){y=me},setClear:function(me){Pe!==me&&(Pe=me,Q&&(me=1-me),i.clearDepth(me))},reset:function(){y=!1,ie=null,ce=null,Pe=null,Q=!1}}}function o(){let y=!1,Q=null,ie=null,ce=null,Pe=null,me=null,Ne=null,oe=null,Ye=null;return{setTest:function(Ee){y||(Ee?ae(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Ee){Q!==Ee&&!y&&(i.stencilMask(Ee),Q=Ee)},setFunc:function(Ee,Oe,je){(ie!==Ee||ce!==Oe||Pe!==je)&&(i.stencilFunc(Ee,Oe,je),ie=Ee,ce=Oe,Pe=je)},setOp:function(Ee,Oe,je){(me!==Ee||Ne!==Oe||oe!==je)&&(i.stencilOp(Ee,Oe,je),me=Ee,Ne=Oe,oe=je)},setLocked:function(Ee){y=Ee},setClear:function(Ee){Ye!==Ee&&(i.clearStencil(Ee),Ye=Ee)},reset:function(){y=!1,Q=null,ie=null,ce=null,Pe=null,me=null,Ne=null,oe=null,Ye=null}}}let s=new t,r=new n,a=new o,p={},h=new WeakMap,c={},f={},l={},d=new WeakMap,_=[],U=null,w=!1,u=null,x=null,W=null,P=null,D=null,H=null,g=null,G=new Be(0,0,0),b=0,S=!1,A=null,C=null,v=null,M=null,R=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,Z=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),$=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),$=Z>=2);let J=null,le={},Ge=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),B=new ht().fromArray(Ge),te=new ht().fromArray(ee);function he(y,Q,ie,ce){let Pe=new Uint8Array(4),me=i.createTexture();i.bindTexture(y,me),i.texParameteri(y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<ie;Ne++)y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Q+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return me}let _e={};_e[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),r.setFunc(xo),pe(!1),Fe(Uh),ae(i.CULL_FACE),re(Yi);function ae(y){c[y]!==!0&&(i.enable(y),c[y]=!0)}function Xe(y){c[y]!==!1&&(i.disable(y),c[y]=!1)}function Ve(y,Q){return y===i.FRAMEBUFFER?l[i.DRAW_FRAMEBUFFER]===Q&&l[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),l[i.DRAW_FRAMEBUFFER]=Q,l[i.READ_FRAMEBUFFER]=Q,!0):l[y]===Q?!1:(i.bindFramebuffer(y,Q),l[y]=Q,!0)}function Se(y){return y===i.FRAMEBUFFER&&(y=i.DRAW_FRAMEBUFFER),l[y]||null}function Ce(y,Q){let ie=_,ce=!1;if(y){ie=d.get(Q),ie===void 0&&(ie=[],d.set(Q,ie));let Pe=y.textures;if(ie.length!==Pe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ne=Pe.length;me<Ne;me++)ie[me]=i.COLOR_ATTACHMENT0+me;ie.length=Pe.length,ce=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ie)}function Le(y){return U!==y?(i.useProgram(y),U=y,!0):!1}let Y={[ji]:i.FUNC_ADD,[Zc]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};Y[Jc]=i.MIN,Y[ef]=i.MAX;let se={[tf]:i.ZERO,[nf]:i.ONE,[of]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[Wh]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function re(y,Q,ie,ce,Pe,me,Ne,oe,Ye,Ee){if(y===Yi){w===!0&&(Xe(i.BLEND),w=!1);return}if(w===!1&&(ae(i.BLEND),w=!0),y!==jc){if(y!==u||Ee!==S){if((x!==ji||D!==ji)&&(i.blendEquation(i.FUNC_ADD),x=ji,D=ji),Ee)switch(y){case Lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xh:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",y);break}else switch(y){case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",y);break}W=null,P=null,H=null,g=null,G.set(0,0,0),b=0,u=y,S=Ee}return}Pe=Pe||Q,me=me||ie,Ne=Ne||ce,(Q!==x||Pe!==D)&&(i.blendEquationSeparate(Y[Q],Y[Pe]),x=Q,D=Pe),(ie!==W||ce!==P||me!==H||Ne!==g)&&(i.blendFuncSeparate(se[ie],se[ce],se[me],se[Ne]),W=ie,P=ce,H=me,g=Ne),(oe.equals(G)===!1||Ye!==b)&&(i.blendColor(oe.r,oe.g,oe.b,Ye),G.copy(oe),b=Ye),u=y,S=!1}function We(y,Q){y.side===en?Xe(i.CULL_FACE):ae(i.CULL_FACE);let ie=y.side===Rt;Q&&(ie=!ie),pe(ie),y.blending===Lo&&y.transparent===!1?re(Yi):re(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),r.setFunc(y.depthFunc),r.setTest(y.depthTest),r.setMask(y.depthWrite),s.setMask(y.colorWrite);let ce=y.stencilWrite;a.setTest(ce),ce&&(a.setMask(y.stencilWriteMask),a.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),a.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass)),tt(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(y){A!==y&&(y?i.frontFace(i.CW):i.frontFace(i.CCW),A=y)}function Fe(y){y!==Qc?(ae(i.CULL_FACE),y!==C&&(y===Uh?i.cullFace(i.BACK):y===qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),C=y}function be(y){y!==v&&($&&i.lineWidth(y),v=y)}function tt(y,Q,ie){y?(ae(i.POLYGON_OFFSET_FILL),(M!==Q||R!==ie)&&(M=Q,R=ie,r.getReversed()&&(Q=-Q,ie=-ie),i.polygonOffset(Q,ie))):Xe(i.POLYGON_OFFSET_FILL)}function st(y){y?ae(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function pt(y){y===void 0&&(y=i.TEXTURE0+V-1),J!==y&&(i.activeTexture(y),J=y)}function E(y,Q,ie){ie===void 0&&(J===null?ie=i.TEXTURE0+V-1:ie=J);let ce=le[ie];ce===void 0&&(ce={type:void 0,texture:void 0},le[ie]=ce),(ce.type!==y||ce.texture!==Q)&&(J!==ie&&(i.activeTexture(ie),J=ie),i.bindTexture(y,Q||_e[y]),ce.type=y,ce.texture=Q)}function St(){let y=le[J];y!==void 0&&y.type!==void 0&&(i.bindTexture(y.type,null),y.type=void 0,y.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(y){Ie("WebGLState:",y)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(y){Ie("WebGLState:",y)}}function de(){try{i.texSubImage2D(...arguments)}catch(y){Ie("WebGLState:",y)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(y){Ie("WebGLState:",y)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(y){Ie("WebGLState:",y)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(y){Ie("WebGLState:",y)}}function X(){try{i.texStorage2D(...arguments)}catch(y){Ie("WebGLState:",y)}}function m(){try{i.texStorage3D(...arguments)}catch(y){Ie("WebGLState:",y)}}function I(){try{i.texImage2D(...arguments)}catch(y){Ie("WebGLState:",y)}}function ne(){try{i.texImage3D(...arguments)}catch(y){Ie("WebGLState:",y)}}function K(y){return f[y]!==void 0?f[y]:i.getParameter(y)}function ue(y,Q){f[y]!==Q&&(i.pixelStorei(y,Q),f[y]=Q)}function ge(y){B.equals(y)===!1&&(i.scissor(y.x,y.y,y.z,y.w),B.copy(y))}function q(y){te.equals(y)===!1&&(i.viewport(y.x,y.y,y.z,y.w),te.copy(y))}function j(y,Q){let ie=h.get(Q);ie===void 0&&(ie=new WeakMap,h.set(Q,ie));let ce=ie.get(y);ce===void 0&&(ce=i.getUniformBlockIndex(Q,y.name),i.uniformBlockBinding(Q,ce,ce),ie.set(y,ce))}function we(y,Q,ie){let Pe=h.get(Q).get(y);p[Pe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,ie),p[Pe]=ie)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},f={},J=null,le={},l={},p={},d=new WeakMap,_=[],U=null,w=!1,u=null,x=null,W=null,P=null,D=null,H=null,g=null,G=new Be(0,0,0),b=0,S=!1,A=null,C=null,v=null,M=null,R=null,B.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ae,disable:Xe,bindFramebuffer:Ve,getBoundFramebuffer:Se,drawBuffers:Ce,useProgram:Le,setBlending:re,setMaterial:We,setFlipSided:pe,setCullFace:Fe,setLineWidth:be,setPolygonOffset:tt,setScissorTest:st,activeTexture:pt,bindTexture:E,unbindTexture:St,compressedTexImage2D:nt,compressedTexImage3D:dt,texImage2D:I,texImage3D:ne,pixelStorei:ue,getParameter:K,updateUBOMapping:j,uniformBlockBinding:we,texStorage2D:X,texStorage3D:m,texSubImage2D:de,texSubImage3D:Ht,compressedTexSubImage2D:$e,compressedTexSubImage3D:Qe,scissor:ge,viewport:q,reset:ye}}function cx(i,e,t,n,o,s,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new fe,c=new WeakMap,f=new Set,l,d=new WeakMap,_=new Set,U=new FinalizationRegistry(X=>_.delete(X)),w=!1;try{w=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(X,m){return w?new OffscreenCanvas(X,m):Oo("canvas")}function x(X,m,I){let ne=1,K=Qe(X);if((K.width>I||K.height>I)&&(ne=I/Math.max(K.width,K.height)),ne<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let ue=Math.floor(ne*K.width),ge=Math.floor(ne*K.height);l===void 0&&(l=u(ue,ge));let q=m?u(ue,ge):l;return q.width=ue,q.height=ge,q.getContext("2d").drawImage(X,0,0,ue,ge),Me("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ue+"x"+ge+")."),q}else return"data"in X&&Me("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),X;return X}function W(X){return X.type===Zt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:X.generateMipmaps}function P(X){i.generateMipmap(X)}function D(X){return X.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?i.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function H(X,m,I,ne,K,ue=!1){if(X!==null){if(i[X]!==void 0)return i[X];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let ge;ne&&(ge=e.get("EXT_texture_norm16"),ge||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=m;if(m===i.RED&&(I===i.FLOAT&&(q=i.R32F),I===i.HALF_FLOAT&&(q=i.R16F),I===i.UNSIGNED_BYTE&&(q=i.R8),I===i.UNSIGNED_SHORT&&ge&&(q=ge.R16_EXT),I===i.SHORT&&ge&&(q=ge.R16_SNORM_EXT)),m===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.R8UI),I===i.UNSIGNED_SHORT&&(q=i.R16UI),I===i.UNSIGNED_INT&&(q=i.R32UI),I===i.BYTE&&(q=i.R8I),I===i.SHORT&&(q=i.R16I),I===i.INT&&(q=i.R32I)),m===i.RG&&(I===i.FLOAT&&(q=i.RG32F),I===i.HALF_FLOAT&&(q=i.RG16F),I===i.UNSIGNED_BYTE&&(q=i.RG8),I===i.UNSIGNED_SHORT&&ge&&(q=ge.RG16_EXT),I===i.SHORT&&ge&&(q=ge.RG16_SNORM_EXT)),m===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RG8UI),I===i.UNSIGNED_SHORT&&(q=i.RG16UI),I===i.UNSIGNED_INT&&(q=i.RG32UI),I===i.BYTE&&(q=i.RG8I),I===i.SHORT&&(q=i.RG16I),I===i.INT&&(q=i.RG32I)),m===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RGB8UI),I===i.UNSIGNED_SHORT&&(q=i.RGB16UI),I===i.UNSIGNED_INT&&(q=i.RGB32UI),I===i.BYTE&&(q=i.RGB8I),I===i.SHORT&&(q=i.RGB16I),I===i.INT&&(q=i.RGB32I)),m===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),I===i.UNSIGNED_INT&&(q=i.RGBA32UI),I===i.BYTE&&(q=i.RGBA8I),I===i.SHORT&&(q=i.RGBA16I),I===i.INT&&(q=i.RGBA32I)),m===i.RGB&&(I===i.UNSIGNED_SHORT&&ge&&(q=ge.RGB16_EXT),I===i.SHORT&&ge&&(q=ge.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),m===i.RGBA){let j=ue?gs:Je.getTransfer(K);I===i.FLOAT&&(q=i.RGBA32F),I===i.HALF_FLOAT&&(q=i.RGBA16F),I===i.UNSIGNED_BYTE&&(q=j===ft?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&ge&&(q=ge.RGBA16_EXT),I===i.SHORT&&ge&&(q=ge.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function g(X,m){let I;return X?m===null||m===Hn||m===Zi?I=i.DEPTH24_STENCIL8:m===Zt?I=i.DEPTH32F_STENCIL8:m===Vo&&(I=i.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Hn||m===Zi?I=i.DEPTH_COMPONENT24:m===Zt?I=i.DEPTH_COMPONENT32F:m===Vo&&(I=i.DEPTH_COMPONENT16),I}function G(X,m){return W(X)===!0||X.isFramebufferTexture&&X.minFilter!==xt&&X.minFilter!==vt?Math.log2(Math.max(m.width,m.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?m.mipmaps.length:1}function b(X){let m=new WeakRef(X);n.get(X).__ref=m,_.add(m),U.register(X,m,m)}function S(X){let m=n.get(X).__ref;m!==void 0&&(_.delete(m),U.unregister(m))}function A(X){v(X.target)}function C(X){M(X.target)}function v(X){X.removeEventListener("dispose",A),S(X),V(X),X.isVideoTexture&&c.delete(X),X.isHTMLTexture&&f.delete(X)}function M(X){X.removeEventListener("dispose",C),S(X),Z(X)}function R(){for(let X of _){let m=X.deref();m!==void 0&&(m.isRenderTarget===!0?M(m):v(m))}_.clear(),f.clear()}function V(X){let m=n.get(X);if(m.__webglInit===void 0)return;let I=X.source,ne=d.get(I);if(ne){let K=ne[m.__cacheKey];K.usedTimes--,K.usedTimes===0&&$(X),Object.keys(ne).length===0&&d.delete(I)}n.remove(X)}function $(X){let m=n.get(X);i.deleteTexture(m.__webglTexture);let I=X.source,ne=d.get(I);delete ne[m.__cacheKey],r.memory.textures--}function Z(X){let m=n.get(X);m.__depthDisposeCallback&&m.__depthDisposeCallback();let I=X.depthTexture;if(I&&I.renderTarget===X&&v(I),X.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(m.__webglFramebuffer[K]))for(let ue=0;ue<m.__webglFramebuffer[K].length;ue++)i.deleteFramebuffer(m.__webglFramebuffer[K][ue]);else i.deleteFramebuffer(m.__webglFramebuffer[K]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[K])}else{if(Array.isArray(m.__webglFramebuffer))for(let K=0;K<m.__webglFramebuffer.length;K++)i.deleteFramebuffer(m.__webglFramebuffer[K]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let K=0;K<m.__webglColorRenderbuffer.length;K++)m.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[K]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let ne=X.textures;for(let K=0,ue=ne.length;K<ue;K++){let ge=n.get(ne[K]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),r.memory.textures--),n.remove(ne[K])}n.remove(X)}let z=0;function J(){z=0}function le(){return z}function Ge(X){z=X}function ee(){let X=z;return X>=o.maxTextures&&Me("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+o.maxTextures),z+=1,X}function B(X){let m=[];return m.push(X.wrapS),m.push(X.wrapT),m.push(X.wrapR||0),m.push(X.magFilter),m.push(X.minFilter),m.push(X.anisotropy),m.push(X.internalFormat),m.push(X.format),m.push(X.type),m.push(X.generateMipmaps),m.push(X.mipmapsAutoUpdate),m.push(X.premultiplyAlpha),m.push(X.flipY),m.push(X.unpackAlignment),m.push(X.colorSpace),m.join()}function te(X,m){let I=n.get(X);if(X.isVideoTexture&&Ht(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&I.__version!==X.version){let ne=X.image;if(ne===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{re(I,X,m);return}}else X.isExternalTexture&&(I.__webglTexture=X.sourceTexture?X.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+m)}function he(X,m){let I=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&I.__version!==X.version){re(I,X,m);return}else X.isExternalTexture&&(I.__webglTexture=X.sourceTexture?X.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+m)}function _e(X,m){let I=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&I.__version!==X.version){re(I,X,m);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+m)}function ae(X,m){let I=n.get(X);if(X.version>0&&I.__version!==X.version){We(I,X,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+m)}let Xe={[gi]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},Ve={[xt]:i.NEAREST,[No]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},Se={[Of]:i.NEVER,[$h]:i.ALWAYS,[Wf]:i.LESS,[Bh]:i.LEQUAL,[Hf]:i.EQUAL,[Rh]:i.GEQUAL,[Gf]:i.GREATER,[Df]:i.NOTEQUAL};function Ce(X,m){let I=m.magFilter,ne=m.minFilter;if(m.type===Zt&&m.format!==Tn&&m.format!==Nn&&e.has("OES_texture_float_linear")===!1&&((I!==xt||ne!==xt&&ne!==No)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=xt,ne=ne!==xt&&ne!==vt&&m.mipmaps.length>0?No:xt),i.texParameteri(X,i.TEXTURE_WRAP_S,Xe[m.wrapS]),i.texParameteri(X,i.TEXTURE_WRAP_T,Xe[m.wrapT]),(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)&&i.texParameteri(X,i.TEXTURE_WRAP_R,Xe[m.wrapR]),i.texParameteri(X,i.TEXTURE_MAG_FILTER,Ve[I]),i.texParameteri(X,i.TEXTURE_MIN_FILTER,Ve[ne]),m.compareFunction&&(i.texParameteri(X,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(X,i.TEXTURE_COMPARE_FUNC,Se[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===xt||m.minFilter!==Ys&&m.minFilter!==Ln||m.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(X,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,o.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Le(X,m){let I=!1;X.__webglInit===void 0&&(X.__webglInit=!0,m.addEventListener("dispose",A),b(m));let ne=m.source,K=d.get(ne);K===void 0&&(K={},d.set(ne,K));let ue=B(m);if(ue!==X.__cacheKey){K[ue]===void 0&&(K[ue]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,I=!0),K[ue].usedTimes++;let ge=K[X.__cacheKey];ge!==void 0&&(K[X.__cacheKey].usedTimes--,ge.usedTimes===0&&$(m)),X.__cacheKey=ue,X.__webglTexture=K[ue].texture}return I}function Y(X,m,I){return Math.floor(Math.floor(X/I)/m)}function se(X,m,I,ne){let ue=X.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,I,ne,m.data);else{ue.sort((ye,y)=>ye.start-y.start);let ge=0;for(let ye=1;ye<ue.length;ye++){let y=ue[ge],Q=ue[ye],ie=y.start+y.count,ce=Y(Q.start,m.width,4),Pe=Y(y.start,m.width,4);Q.start<=ie+1&&ce===Pe&&Y(Q.start+Q.count-1,m.width,4)===ce?y.count=Math.max(y.count,Q.start+Q.count-y.start):(++ge,ue[ge]=Q)}ue.length=ge+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let ye=0,y=ue.length;ye<y;ye++){let Q=ue[ye],ie=Math.floor(Q.start/4),ce=Math.ceil(Q.count/4),Pe=ie%m.width,me=Math.floor(ie/m.width),Ne=ce,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,Pe,me,Ne,oe,I,ne,m.data)}X.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function re(X,m,I){let ne=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(ne=i.TEXTURE_3D);let K=Le(X,m),ue=m.source;t.bindTexture(ne,X.__webglTexture,i.TEXTURE0+I);let ge=n.get(ue);if(ue.version!==ge.__version||K===!0){if(t.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let oe=Je.getPrimaries(Je.workingColorSpace),Ye=m.colorSpace===Dn?null:Je.getPrimaries(m.colorSpace),Ee=m.colorSpace===Dn||oe===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment);let j=x(m.image,!1,o.maxTextureSize);j=$e(m,j);let we=s.convert(m.format,m.colorSpace),ye=s.convert(m.type),y=H(m.internalFormat,we,ye,m.normalized,m.colorSpace,m.isVideoTexture);Ce(ne,m);let Q,ie=m.mipmaps,ce=m.isVideoTexture!==!0,Pe=ge.__version===void 0||K===!0,me=ue.dataReady,Ne=G(m,j);if(m.isDepthTexture)y=g(m.format===Nn,m.type),Pe&&(ce?t.texStorage2D(i.TEXTURE_2D,1,y,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,y,j.width,j.height,0,we,ye,null));else if(m.isDataTexture)if(ie.length>0){ce&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ne,y,ie[0].width,ie[0].height);for(let oe=0,Ye=ie.length;oe<Ye;oe++)Q=ie[oe],ce?me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,we,ye,Q.data):t.texImage2D(i.TEXTURE_2D,oe,y,Q.width,Q.height,0,we,ye,Q.data);m.generateMipmaps=!1}else ce?(Pe&&t.texStorage2D(i.TEXTURE_2D,Ne,y,j.width,j.height),me&&se(m,j,we,ye)):t.texImage2D(i.TEXTURE_2D,0,y,j.width,j.height,0,we,ye,j.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){ce&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,y,ie[0].width,ie[0].height,j.depth);for(let oe=0,Ye=ie.length;oe<Ye;oe++)if(Q=ie[oe],m.format!==un)if(we!==null)if(ce){if(me)if(m.layerUpdates.size>0){let Ee=jh(Q.width,Q.height,m.format,m.type);for(let Oe of m.layerUpdates){let je=Q.data.subarray(Oe*Ee/Q.data.BYTES_PER_ELEMENT,(Oe+1)*Ee/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Oe,Q.width,Q.height,1,we,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,j.depth,we,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,y,Q.width,Q.height,j.depth,0,Q.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,j.depth,we,ye,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,y,Q.width,Q.height,j.depth,0,we,ye,Q.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{ce&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ne,y,ie[0].width,ie[0].height);for(let oe=0,Ye=ie.length;oe<Ye;oe++)Q=ie[oe],m.format!==un?we!==null?ce?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,we,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,y,Q.width,Q.height,0,Q.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,we,ye,Q.data):t.texImage2D(i.TEXTURE_2D,oe,y,Q.width,Q.height,0,we,ye,Q.data)}else if(m.isDataArrayTexture)if(ce){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,y,j.width,j.height,j.depth),me)if(m.layerUpdates.size>0){let oe=jh(j.width,j.height,m.format,m.type);for(let Ye of m.layerUpdates){let Ee=j.data.subarray(Ye*oe/j.data.BYTES_PER_ELEMENT,(Ye+1)*oe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,j.width,j.height,1,we,ye,Ee)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,we,ye,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,y,j.width,j.height,j.depth,0,we,ye,j.data);else if(m.isData3DTexture)ce?(Pe&&t.texStorage3D(i.TEXTURE_3D,Ne,y,j.width,j.height,j.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,we,ye,j.data)):t.texImage3D(i.TEXTURE_3D,0,y,j.width,j.height,j.depth,0,we,ye,j.data);else if(m.isFramebufferTexture){if(Pe)if(ce)t.texStorage2D(i.TEXTURE_2D,Ne,y,j.width,j.height);else{let oe=j.width,Ye=j.height;for(let Ee=0;Ee<Ne;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,y,oe,Ye,0,we,ye,null),oe>>=1,Ye>>=1}}else if(m.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==oe){oe.appendChild(j),f.add(m),oe.onpaint=je=>{let Xt=je.changedElements;for(let _n of f)Xt.includes(_n.image)&&(_n.needsUpdate=!0)},oe.requestPaint();return}let Ye;try{Ye=oe.getElementImageDefaultSize(j)}catch(je){if(je.name!=="InvalidStateError")throw je;oe.requestPaint();return}let Ee=Math.ceil(Ye.width),Oe=Math.ceil(Ye.height);if(Ee===0||Oe===0)return;(Pe||X.__width!==Ee||X.__height!==Oe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,Oe,0,i.RGBA,i.UNSIGNED_BYTE,null),X.__width=Ee,X.__height=Oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ee,height:Oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&Pe){let oe=Qe(ie[0]);t.texStorage2D(i.TEXTURE_2D,Ne,y,oe.width,oe.height)}for(let oe=0,Ye=ie.length;oe<Ye;oe++)Q=ie[oe],ce?me&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,we,ye,Q):t.texImage2D(i.TEXTURE_2D,oe,y,we,ye,Q);m.generateMipmaps=!1}else if(ce){if(Pe){let oe=Qe(j);t.texStorage2D(i.TEXTURE_2D,Ne,y,oe.width,oe.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ye,j)}else t.texImage2D(i.TEXTURE_2D,0,y,we,ye,j);W(m)&&m.mipmapsAutoUpdate===!0&&P(ne),ge.__version=ue.version,m.onUpdate&&m.onUpdate(m)}X.__version=m.version}function We(X,m,I){if(m.image.length!==6)return;let ne=Le(X,m),K=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+I);let ue=n.get(K);if(K.version!==ue.__version||ne===!0){t.activeTexture(i.TEXTURE0+I);let ge=Je.getPrimaries(Je.workingColorSpace),q=m.colorSpace===Dn?null:Je.getPrimaries(m.colorSpace),j=m.colorSpace===Dn||ge===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let we=m.isCompressedTexture||m.image[0].isCompressedTexture,ye=m.image[0]&&m.image[0].isDataTexture,y=[];for(let Oe=0;Oe<6;Oe++)!we&&!ye?y[Oe]=x(m.image[Oe],!0,o.maxCubemapSize):y[Oe]=ye?m.image[Oe].image:m.image[Oe],y[Oe]=$e(m,y[Oe]);let Q=y[0],ie=s.convert(m.format,m.colorSpace),ce=s.convert(m.type),Pe=H(m.internalFormat,ie,ce,m.normalized,m.colorSpace),me=m.isVideoTexture!==!0,Ne=ue.__version===void 0||ne===!0,oe=K.dataReady,Ye=G(m,Q);Ce(i.TEXTURE_CUBE_MAP,m);let Ee;if(m.isDepthTexture){if(Pe=g(m.format===Nn,m.type),Ne)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,Q.width,Q.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,Q.width,Q.height,0,ie,ce,null)}else if(we){me&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,Pe,Q.width,Q.height);for(let Oe=0;Oe<6;Oe++){Ee=y[Oe].mipmaps;for(let je=0;je<Ee.length;je++){let Xt=Ee[je];m.format!==un?ie!==null?me?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,je,0,0,Xt.width,Xt.height,ie,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,je,Pe,Xt.width,Xt.height,0,Xt.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,je,0,0,Xt.width,Xt.height,ie,ce,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,je,Pe,Xt.width,Xt.height,0,ie,ce,Xt.data)}}}else{if(Ee=m.mipmaps,me&&Ne){Ee.length>0&&Ye++;let Oe=Qe(y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,Pe,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(ye){me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,y[Oe].width,y[Oe].height,ie,ce,y[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,y[Oe].width,y[Oe].height,0,ie,ce,y[Oe].data);for(let je=0;je<Ee.length;je++){let _n=Ee[je].image[Oe].image;me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,je+1,0,0,_n.width,_n.height,ie,ce,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,je+1,Pe,_n.width,_n.height,0,ie,ce,_n.data)}}else{me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ie,ce,y[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,ie,ce,y[Oe]);for(let je=0;je<Ee.length;je++){let Xt=Ee[je];me?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,je+1,0,0,ie,ce,Xt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,je+1,Pe,ie,ce,Xt.image[Oe])}}}W(m)&&m.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),ue.__version=K.version,m.onUpdate&&m.onUpdate(m)}X.__version=m.version}function pe(X,m,I,ne,K,ue){let ge=s.convert(I.format,I.colorSpace),q=s.convert(I.type),j=H(I.internalFormat,ge,q,I.normalized,I.colorSpace),we=n.get(m),ye=n.get(I);if(ye.__renderTarget=m,!we.__hasExternalTextures){let y=Math.max(1,m.width>>ue),Q=Math.max(1,m.height>>ue);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ue,j,y,Q,m.depth,0,ge,q,null):t.texImage2D(K,ue,j,y,Q,0,ge,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,X),de(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,K,ye.__webglTexture,0,dt(m)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,K,ye.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(X,m,I){if(i.bindRenderbuffer(i.RENDERBUFFER,X),m.depthBuffer){let ne=m.depthTexture,K=ne&&ne.isDepthTexture?ne.type:null,ue=g(m.stencilBuffer,K),ge=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(m),ue,m.width,m.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(m),ue,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,ue,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,X)}else{let ne=m.textures;for(let K=0;K<ne.length;K++){let ue=ne[K],ge=s.convert(ue.format,ue.colorSpace),q=s.convert(ue.type),j=H(ue.internalFormat,ge,q,ue.normalized,ue.colorSpace);de(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(m),j,m.width,m.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(m),j,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,j,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(X,m,I){let ne=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,X),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(m.depthTexture);K.__renderTarget=m;let ue=ne?m.depthTexture.image[0]:m.depthTexture.image;(!K.__webglTexture||ue.width!==m.width||ue.height!==m.height)&&(ue.width=m.width,ue.height=m.height,m.depthTexture.needsUpdate=!0),ne?ae(m.depthTexture,0):te(m.depthTexture,0);let ge=K.__webglTexture,q=dt(m),j=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,we=m.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===Tn)de(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,j,ge,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,we,j,ge,0);else if(m.depthTexture.format===Nn)de(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,j,ge,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,we,j,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(X){let m=n.get(X),I=X.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==X.depthTexture){let ne=X.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),ne){let K=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,ne.removeEventListener("dispose",K)};ne.addEventListener("dispose",K),m.__depthDisposeCallback=K}m.__boundDepthTexture=ne}if(X.depthTexture&&!m.__autoAllocateDepthBuffer)if(I)for(let ne=0;ne<6;ne++)be(m.__webglFramebuffer[ne],X,ne);else X.texture.mipmaps.length>0?be(m.__webglFramebuffer[0],X,0):be(m.__webglFramebuffer,X,0);else if(I){m.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[ne]),m.__webglDepthbuffer[ne]===void 0)m.__webglDepthbuffer[ne]=i.createRenderbuffer(),Fe(m.__webglDepthbuffer[ne],X,!1);else{let K=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=m.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ue)}}else if(X.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Fe(m.__webglDepthbuffer,X,!1);else{let K=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(X,m,I){let ne=n.get(X);m!==void 0&&pe(ne.__webglFramebuffer,X,X.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&tt(X)}function pt(X){let m=X.texture,I=n.get(X),ne=n.get(m);X.addEventListener("dispose",C),b(X);let K=X.textures,ue=X.isWebGLCubeRenderTarget===!0,ge=K.length>1;if(ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=m.version,r.memory.textures++),ue){I.__webglFramebuffer=[];for(let q=0;q<6;q++)if(m.mipmaps.length>0){I.__webglFramebuffer[q]=[];for(let j=0;j<m.mipmaps.length;j++)I.__webglFramebuffer[q][j]=i.createFramebuffer()}else I.__webglFramebuffer[q]=i.createFramebuffer()}else{if(m.mipmaps.length>0){I.__webglFramebuffer=[];for(let q=0;q<m.mipmaps.length;q++)I.__webglFramebuffer[q]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ge)for(let q=0,j=K.length;q<j;q++){let we=n.get(K[q]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),r.memory.textures++)}if(X.samples>0&&de(X)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let q=0;q<K.length;q++){let j=K[q];I.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[q]);let we=s.convert(j.format,j.colorSpace),ye=s.convert(j.type),y=H(j.internalFormat,we,ye,j.normalized,j.colorSpace,X.isXRRenderTarget===!0),Q=dt(X);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,y,X.width,X.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,I.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),X.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(I.__webglDepthRenderbuffer,X,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,m);for(let q=0;q<6;q++)if(m.mipmaps.length>0)for(let j=0;j<m.mipmaps.length;j++)pe(I.__webglFramebuffer[q][j],X,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,j);else pe(I.__webglFramebuffer[q],X,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);W(m)?P(i.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let q=0,j=K.length;q<j;q++){let we=K[q],ye=n.get(we),y=i.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(y=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(y,ye.__webglTexture),Ce(y,we),pe(I.__webglFramebuffer,X,we,i.COLOR_ATTACHMENT0+q,y,0),W(we)&&P(y)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(q=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ne.__webglTexture),Ce(q,m),m.mipmaps.length>0)for(let j=0;j<m.mipmaps.length;j++)pe(I.__webglFramebuffer[j],X,m,i.COLOR_ATTACHMENT0,q,j);else pe(I.__webglFramebuffer,X,m,i.COLOR_ATTACHMENT0,q,0);W(m)?P(q):m.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),t.unbindTexture()}X.depthBuffer&&tt(X)}function E(X){let m=X.textures;for(let I=0,ne=m.length;I<ne;I++){let K=m[I];if(W(K)&&K.mipmapsAutoUpdate===!0){let ue=D(X),ge=n.get(K).__webglTexture;t.bindTexture(ue,ge),P(ue),t.unbindTexture()}}}let St=[];function nt(X){if(X.samples>0){if(de(X)===!1){let m=X.textures,I=X.width,ne=X.height,K=i.COLOR_BUFFER_BIT,ue=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(X),q=m.length>1;if(q)for(let we=0;we<m.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let we=0;we<m.length;we++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[we]);let ye=n.get(m[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,I,ne,0,0,I,ne,K,i.NEAREST),p===!0&&(St.length=0,St.push(i.COLOR_ATTACHMENT0+we),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&St.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let we=0;we<m.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,ge.__webglColorRenderbuffer[we]);let ye=n.get(m[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&p){let m=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function dt(X){return Math.min(o.maxSamples,X.samples)}function de(X){let m=n.get(X);return X.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Ht(X){let m=r.render.frame;c.get(X)!==m&&(c.set(X,m),X.update())}function $e(X,m){let I=X.colorSpace,ne=X.format,K=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||I!==Yt&&I!==Dn&&(Je.getTransfer(I)===ft?(ne!==un||K!==tn)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",I)),m}function Qe(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(h.width=X.naturalWidth||X.width,h.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(h.width=X.displayWidth,h.height=X.displayHeight):(h.width=X.width,h.height=X.height),h}this.allocateTextureUnit=ee,this.resetTextureUnits=J,this.getTextureUnits=le,this.setTextureUnits=Ge,this.setTexture2D=te,this.setTexture2DArray=he,this.setTexture3D=_e,this.setTextureCube=ae,this.rebindTextures=st,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=de,this.dispose=R}function fx(i,e){function t(n,o=Dn){let s,r=Je.getTransfer(o);if(n===tn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===vh)return i.SHORT;if(n===Vo)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Zt)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===un)return i.RGBA;if(n===Tn)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===ya)return i.RED;if(n===Aa)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===va)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===js||n===Zs||n===Ks||n===Js)if(r===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Fa||n===Ma||n===Ca)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ea)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===Ra||n===$a||n===Ia||n===La||n===er||n===Na)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ba||n===Ra)return r===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$a)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ia)return s.COMPRESSED_R11_EAC;if(n===La)return s.COMPRESSED_SIGNED_R11_EAC;if(n===er)return s.COMPRESSED_RG11_EAC;if(n===Na)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Va||n===ka||n===za||n===Qa||n===qa||n===Ya||n===ja||n===Za||n===Ka||n===Ja||n===e0||n===t0||n===n0||n===i0)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Va)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===e0)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===t0)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===n0)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===i0)return r===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===o0||n===s0||n===r0)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===o0)return r===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===s0)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===r0)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===a0||n===h0||n===tr||n===p0)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===a0)return s.COMPRESSED_RED_RGTC1_EXT;if(n===h0)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===p0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`,rp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:lx,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ap=class extends En{constructor(e,t){super();let n=this,o=null,s=1,r=null,a="local-floor",p=1,h=null,c=null,f=null,l=null,d=null,_=null,U=typeof XRWebGLBinding<"u",w=new rp,u={},x=t.getContextAttributes(),W=null,P=null,D=[],H=[],g=new fe,G=null,b=null,S=new At;S.viewport=new ht;let A=new At;A.viewport=new ht;let C=[S,A],v=new Ha,M=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let te=D[B];return te===void 0&&(te=new Go,D[B]=te),te.getTargetRaySpace()},this.getControllerGrip=function(B){let te=D[B];return te===void 0&&(te=new Go,D[B]=te),te.getGripSpace()},this.getHand=function(B){let te=D[B];return te===void 0&&(te=new Go,D[B]=te),te.getHandSpace()};function V(B){let te=H.indexOf(B.inputSource);if(te===-1)return;let he=D[te];he!==void 0&&(he.update(B.inputSource,B.frame,h||r),he.dispatchEvent({type:B.type,data:B.inputSource}))}function $(){o.removeEventListener("select",V),o.removeEventListener("selectstart",V),o.removeEventListener("selectend",V),o.removeEventListener("squeeze",V),o.removeEventListener("squeezestart",V),o.removeEventListener("squeezeend",V),o.removeEventListener("end",$),o.removeEventListener("inputsourceschange",Z);for(let B=0;B<D.length;B++){let te=H[B];te!==null&&(H[B]=null,D[B].disconnect(te))}M=null,R=null,w.reset();for(let B in u)delete u[B];if(e.setRenderTarget(W),d=null,l=null,f=null,o=null,P=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(G),e.setSize(g.width,g.height,!1),b!==null){let B=b.camera;B.fov=b.fov,B.zoom=b.zoom,B.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(B){h=B},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return f===null&&U&&(f=new XRWebGLBinding(o,t)),f},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(B){if(o=B,o!==null){if(W=e.getRenderTarget(),o.addEventListener("select",V),o.addEventListener("selectstart",V),o.addEventListener("selectend",V),o.addEventListener("squeeze",V),o.addEventListener("squeezestart",V),o.addEventListener("squeezeend",V),o.addEventListener("end",$),o.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(g),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,_e=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?Nn:Tn,_e=x.stencil?Zi:Hn);let Xe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};f=this.getBinding(),l=f.createProjectionLayer(Xe),o.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),P=new rn(l.textureWidth,l.textureHeight,{format:un,type:tn,depthTexture:new oi(l.textureWidth,l.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),P=new rn(d.framebufferWidth,d.framebufferHeight,{format:un,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),h=null,r=await o.requestReferenceSpace(a),ee.setContext(o),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function Z(B){for(let te=0;te<B.removed.length;te++){let he=B.removed[te],_e=H.indexOf(he);_e>=0&&(H[_e]=null,D[_e].disconnect(he))}for(let te=0;te<B.added.length;te++){let he=B.added[te],_e=H.indexOf(he);if(_e===-1){for(let Xe=0;Xe<D.length;Xe++)if(Xe>=H.length){H.push(he),_e=Xe;break}else if(H[Xe]===null){H[Xe]=he,_e=Xe;break}if(_e===-1)break}let ae=D[_e];ae&&ae.connect(he)}}function z(B,te){te===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(te.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(o===null)return;let te=B.near,he=B.far;w.texture!==null&&(w.depthNear>0&&(te=w.depthNear),w.depthFar>0&&(he=w.depthFar)),v.near=A.near=S.near=te,v.far=A.far=S.far=he,(M!==v.near||R!==v.far)&&(o.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,R=v.far),v.layers.mask=B.layers.mask|6,S.layers.mask=v.layers.mask&-5,A.layers.mask=v.layers.mask&-3;let _e=B.parent,ae=v.cameras;z(v,_e);for(let Xe=0;Xe<ae.length;Xe++)z(ae[Xe],_e);v.projectionMatrix.copy(S.projectionMatrix),v.projectionMatrixInverse.copy(S.projectionMatrixInverse),b===null&&B.isPerspectiveCamera&&(b={camera:B,fov:B.fov,zoom:B.zoom}),J(B,v,_e)};function J(B,te,he){he===null?B.matrix.copy(te.matrixWorld):(B.matrix.copy(he.matrixWorld),B.matrix.invert(),B.matrix.multiply(te.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(te.projectionMatrix),B.projectionMatrixInverse.copy(te.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Bi*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(l===null&&d===null))return p},this.setFoveation=function(B){p=B,l!==null&&(l.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(v)},this.getCameraTexture=function(B){return u[B]};let le=null;function Ge(B,te){if(c=te.getViewerPose(h||r),_=te,c!==null){let he=c.views;d!==null&&(e.setRenderTargetFramebuffer(P,d.framebuffer),e.setRenderTarget(P));let _e=!1;he.length!==v.cameras.length&&(v.cameras.length=0,_e=!0);for(let Se=0;Se<he.length;Se++){let Ce=he[Se],Le=null;if(d!==null)Le=d.getViewport(Ce);else{let se=f.getViewSubImage(l,Ce);Le=se.viewport,Se===0&&(e.setRenderTargetTextures(P,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(P))}let Y=C[Se];Y===void 0&&(Y=new At,Y.layers.enable(Se),Y.viewport=new ht,C[Se]=Y),Y.matrix.fromArray(Ce.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Ce.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Le.x,Le.y,Le.width,Le.height),Se===0&&(v.matrix.copy(Y.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),_e===!0&&v.cameras.push(Y)}let ae=o.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&U){f=n.getBinding();let Se=f.getDepthInformation(he[0]);Se&&Se.isValid&&Se.texture&&w.init(Se,o.renderState)}if(ae&&ae.includes("camera-access")&&U){e.state.unbindTexture(),f=n.getBinding();for(let Se=0;Se<he.length;Se++){let Ce=he[Se].camera;if(Ce){let Le=u[Ce];Le||(Le=new bs,u[Ce]=Le);let Y=f.getCameraImage(Ce);Le.sourceTexture=Y}}}}for(let he=0;he<D.length;he++){let _e=H[he],ae=D[he];_e!==null&&ae!==void 0&&ae.update(_e,te,h||r)}le&&le(B,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),_=null}let ee=new rl;ee.setAnimationLoop(Ge),this.setAnimationLoop=function(B){le=B},this.dispose=function(){}}},ux=new qe,_l=new ze;_l.set(-1,0,0,0,1,0,0,0,1);function wx(i,e){function t(w,u){w.matrixAutoUpdate===!0&&w.updateMatrix(),u.value.copy(w.matrix)}function n(w,u){u.color.getRGB(w.fogColor.value,Qh(i)),u.isFog?(w.fogNear.value=u.near,w.fogFar.value=u.far):u.isFogExp2&&(w.fogDensity.value=u.density)}function o(w,u,x,W,P){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(w,u):u.isMeshLambertMaterial?(s(w,u),u.envMap&&(w.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(w,u),f(w,u)):u.isMeshPhongMaterial?(s(w,u),c(w,u),u.envMap&&(w.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(w,u),l(w,u),u.isMeshPhysicalMaterial&&d(w,u,P)):u.isMeshMatcapMaterial?(s(w,u),_(w,u)):u.isMeshDepthMaterial?s(w,u):u.isMeshDistanceMaterial?(s(w,u),U(w,u)):u.isMeshNormalMaterial?s(w,u):u.isLineBasicMaterial?(r(w,u),u.isLineDashedMaterial&&a(w,u)):u.isPointsMaterial?p(w,u,x,W):u.isSpriteMaterial?h(w,u):u.isShadowMaterial?(w.color.value.copy(u.color),w.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(w,u){w.opacity.value=u.opacity,u.color&&w.diffuse.value.copy(u.color),u.emissive&&w.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(w.map.value=u.map,t(u.map,w.mapTransform)),u.alphaMap&&(w.alphaMap.value=u.alphaMap,t(u.alphaMap,w.alphaMapTransform)),u.bumpMap&&(w.bumpMap.value=u.bumpMap,t(u.bumpMap,w.bumpMapTransform),w.bumpScale.value=u.bumpScale,u.side===Rt&&(w.bumpScale.value*=-1)),u.normalMap&&(w.normalMap.value=u.normalMap,t(u.normalMap,w.normalMapTransform),w.normalScale.value.copy(u.normalScale),u.side===Rt&&w.normalScale.value.negate()),u.displacementMap&&(w.displacementMap.value=u.displacementMap,t(u.displacementMap,w.displacementMapTransform),w.displacementScale.value=u.displacementScale,w.displacementBias.value=u.displacementBias),u.emissiveMap&&(w.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,w.emissiveMapTransform)),u.specularMap&&(w.specularMap.value=u.specularMap,t(u.specularMap,w.specularMapTransform)),u.alphaTest>0&&(w.alphaTest.value=u.alphaTest);let x=e.get(u),W=x.envMap,P=x.envMapRotation;W&&(w.envMap.value=W,w.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(P)).transpose(),W.isCubeTexture&&W.isRenderTargetTexture===!1&&w.envMapRotation.value.premultiply(_l),w.reflectivity.value=u.reflectivity,w.ior.value=u.ior,w.refractionRatio.value=u.refractionRatio),u.lightMap&&(w.lightMap.value=u.lightMap,w.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,w.lightMapTransform)),u.aoMap&&(w.aoMap.value=u.aoMap,w.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,w.aoMapTransform))}function r(w,u){w.diffuse.value.copy(u.color),w.opacity.value=u.opacity,u.map&&(w.map.value=u.map,t(u.map,w.mapTransform))}function a(w,u){w.dashSize.value=u.dashSize,w.totalSize.value=u.dashSize+u.gapSize,w.scale.value=u.scale}function p(w,u,x,W){w.diffuse.value.copy(u.color),w.opacity.value=u.opacity,w.size.value=u.size*x,w.scale.value=W*.5,u.map&&(w.map.value=u.map,t(u.map,w.uvTransform)),u.alphaMap&&(w.alphaMap.value=u.alphaMap,t(u.alphaMap,w.alphaMapTransform)),u.alphaTest>0&&(w.alphaTest.value=u.alphaTest)}function h(w,u){w.diffuse.value.copy(u.color),w.opacity.value=u.opacity,w.rotation.value=u.rotation,u.map&&(w.map.value=u.map,t(u.map,w.mapTransform)),u.alphaMap&&(w.alphaMap.value=u.alphaMap,t(u.alphaMap,w.alphaMapTransform)),u.alphaTest>0&&(w.alphaTest.value=u.alphaTest)}function c(w,u){w.specular.value.copy(u.specular),w.shininess.value=Math.max(u.shininess,1e-4)}function f(w,u){u.gradientMap&&(w.gradientMap.value=u.gradientMap)}function l(w,u){w.metalness.value=u.metalness,u.metalnessMap&&(w.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,w.metalnessMapTransform)),w.roughness.value=u.roughness,u.roughnessMap&&(w.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,w.roughnessMapTransform)),u.envMap&&(w.envMapIntensity.value=u.envMapIntensity)}function d(w,u,x){w.ior.value=u.ior,u.diffuseRoughness>0&&(w.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(w.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,w.diffuseRoughnessMapTransform))),u.sheen>0&&(w.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),w.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(w.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,w.sheenColorMapTransform)),u.sheenRoughnessMap&&(w.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,w.sheenRoughnessMapTransform))),u.clearcoat>0&&(w.clearcoat.value=u.clearcoat,w.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(w.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,w.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(w.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,w.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(w.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,w.clearcoatNormalMapTransform),w.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Rt&&w.clearcoatNormalScale.value.negate())),u.dispersion>0&&(w.dispersion.value=u.dispersion),u.retroreflectivity>0&&(w.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(w.iridescence.value=u.iridescence,w.iridescenceIOR.value=u.iridescenceIOR,w.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,w.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(w.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,w.iridescenceMapTransform)),u.iridescenceThicknessMap&&(w.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,w.iridescenceThicknessMapTransform))),u.transmission>0&&(w.transmission.value=u.transmission,w.transmissionSamplerMap.value=x.texture,w.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(w.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,w.transmissionMapTransform)),w.thickness.value=u.thickness,u.thicknessMap&&(w.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,w.thicknessMapTransform)),w.attenuationDistance.value=u.attenuationDistance,w.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(w.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(w.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,w.anisotropyMapTransform))),w.specularIntensity.value=u.specularIntensity,w.specularColor.value.copy(u.specularColor),u.specularColorMap&&(w.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,w.specularColorMapTransform)),u.specularIntensityMap&&(w.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,w.specularIntensityMapTransform))}function _(w,u){u.matcap&&(w.matcap.value=u.matcap)}function U(w,u){let x=e.get(u).light;w.referencePosition.value.setFromMatrixPosition(x.matrixWorld),w.nearDistance.value=x.shadow.camera.near,w.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function _x(i,e,t,n){let o={},s={};function r(x,W){let P=W.program;n.uniformBlockBinding(x,P,o[x.id])}function a(x,W){let P=o[x.id];P===void 0&&(_(x),P=p(x),o[x.id]=P,x.addEventListener("dispose",w));let D=W.program;n.updateUBOMapping(x,D);let H=e.render.frame;s[x.id]!==H&&(h(x),s[x.id]=H)}function p(x){let W=i.createBuffer(),P=x.__size,D=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,W),i.bufferData(i.UNIFORM_BUFFER,P,D),i.bindBuffer(i.UNIFORM_BUFFER,null),W}function h(x){let W=o[x.id],P=x.uniforms,D=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,W);for(let H=0,g=P.length;H<g;H++){let G=P[H];if(Array.isArray(G))for(let b=0,S=G.length;b<S;b++)c(G[b],H,b,D);else c(G,H,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,W,P,D){if(l(x,W,P,D)===!0){let H=x.__offset,g=x.value;if(Array.isArray(g)){let G=0;for(let b=0;b<g.length;b++){let S=g[b],A=U(S,!0);f(S,x.__data,G),G+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,H,x.__data)}}function f(x,W,P){typeof x=="number"||typeof x=="boolean"?W[P]=x:x.isMatrix3?(W[P]=x.elements[0],W[P+1]=x.elements[1],W[P+2]=x.elements[2],W[P+3]=0,W[P+4]=x.elements[3],W[P+5]=x.elements[4],W[P+6]=x.elements[5],W[P+7]=0,W[P+8]=x.elements[6],W[P+9]=x.elements[7],W[P+10]=x.elements[8],W[P+11]=0):ArrayBuffer.isView(x)?W.set(x.subarray(0,W.length-P),P):x.toArray(W,P)}function l(x,W,P,D){let H=x.value,g=W+"_"+P;if(Array.isArray(H)){D[g]===void 0&&(D[g]=[]);let G=D[g],b=!1;for(let S=0;S<H.length;S++)d(H[S],G,S)===!0&&(b=!0);return b}return d(H,D,g)}function d(x,W,P){if(W[P]===void 0)return typeof x=="number"||typeof x=="boolean"?W[P]=x:ArrayBuffer.isView(x)?W[P]=x.slice():W[P]=x.clone(),!0;{let D=W[P];if(typeof x=="number"||typeof x=="boolean"){if(D!==x)return W[P]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(D.equals(x)===!1)return D.copy(x),!0}}return!1}function _(x){let W=x.uniforms,P=0,D=16;for(let g=0,G=W.length;g<G;g++){let b=Array.isArray(W[g])?W[g]:[W[g]];for(let S=0,A=b.length;S<A;S++){let C=b[S],v=Array.isArray(C.value)?C.value:[C.value],M=Array.isArray(W[g])||Array.isArray(C.value),R=P;for(let $=0,Z=v.length;$<Z;$++){let z=v[$],J=U(z,M),le=P%D,Ge=le%J.boundary,ee=le+Ge;P+=Ge,ee!==0&&D-ee<J.storage&&(P+=D-ee),$===0&&(R=P),P+=J.storage}let V=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new V((P-R)/Float32Array.BYTES_PER_ELEMENT),C.__offset=R}}let H=P%D;return H>0&&(P+=D-H),x.__size=P,x.__cache={},this}function U(x,W){let P={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(P.boundary=4,P.storage=4):x.isVector2?(P.boundary=8,P.storage=8):x.isVector3||x.isColor?(P.boundary=16,P.storage=12):x.isVector4?(P.boundary=16,P.storage=16):x.isMatrix3?(P.boundary=16,P.storage=48):x.isMatrix4?(P.boundary=16,P.storage=64):x.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(P.boundary=16,P.storage=x.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",x),W===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function w(x){let W=x.target;W.removeEventListener("dispose",w),i.deleteBuffer(o[W.id]),delete o[W.id],delete s[W.id]}function u(){for(let x in o)i.deleteBuffer(o[x]);o={},s={}}return{bind:r,update:a,dispose:u}}var gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function Ux(){return Vn===null&&(Vn=new Ao(gx,16,16,Oi,Gn),Vn.name="DFG_LUT",Vn.minFilter=vt,Vn.magFilter=vt,Vn.wrapS=fn,Vn.wrapT=fn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var w0=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:l=!1,outputBufferType:d=tn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let U=d,w=new Set([Ta,va,Aa]),u=new Set([tn,Hn,Vo,Zi,Xa,ba]),x=new Uint32Array(4),W=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,H=null,g=[],G=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,C=null,v=null,M=null,R=null;this._outputColorSpace=_t;let V=0,$=0,Z=null,z=-1,J=null,le=new ht,Ge=new ht,ee=null,B=new Be(0),te=0,he=t.width,_e=t.height,ae=1,Xe=null,Ve=null,Se=new ht(0,0,he,_e),Ce=new ht(0,0,he,_e),Le=!1,Y=new Ui,se=new sa,re=!1,We=!1,pe=new qe,Fe=new F,be=new ht,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function pt(){return Z===null?ae:1}let E=n;function St(O,T){return t.getContext(O,T)}let nt,dt,de,Ht,$e,Qe,X,m,I,ne,K,ue,ge,q,j,we,ye,y,Q,ie,ce,Pe,me;try{let O={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:p,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),E===null){let T="webgl2";if(E=St(T,O),E===null)throw St(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(O){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Ie("WebGLRenderer: "+O.message),O}function Ne(){nt=new bg(E),nt.init(),ce=new fx(E,nt),dt=new Ug(E,nt,e,ce),de=new px(E,nt),dt.reversedDepthBuffer&&l&&de.buffers.depth.setReversed(!0),v=E.createFramebuffer(),M=E.createFramebuffer(),R=E.createFramebuffer(),Ht=new vg(E),$e=new YU,Qe=new cx(E,nt,de,$e,dt,ce,Ht),X=new Xg(S),m=new Au(E),Pe=new _g(E,m),I=new yg(E,m,Ht,Pe),ne=new Eg(E,I,m,Pe,Ht),y=new Tg(E,dt,Qe),j=new xg($e),K=new qU(S,X,nt,dt,Pe,j),ue=new wx(S,$e),ge=new ZU,q=new ix(nt),ye=new wg(S,X,de,ne,_,p),we=new hx(S,ne,dt),me=new _x(E,Ht,dt,de),Q=new gg(E,nt,Ht),ie=new Ag(E,nt,Ht),Ht.programs=K.programs,S.capabilities=dt,S.extensions=nt,S.properties=$e,S.renderLists=ge,S.shadowMap=we,S.state=de,S.info=Ht}U!==tn&&(b=new Mg(U,t.width,t.height,a,o,s));let oe=new ap(S,E);this.xr=oe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let O=nt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=nt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(O){O===void 0||O===ae||(ae=O,this.setSize(he,_e,!1))},this.getSize=function(O){return O.set(he,_e)},this.setSize=function(O,T,k=!0){if(oe.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}he=O,_e=T,t.width=Math.floor(O*ae),t.height=Math.floor(T*ae),k===!0&&(t.style.width=O+"px",t.style.height=T+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,O,T)},this.getDrawingBufferSize=function(O){return O.set(he*ae,_e*ae).floor()},this.setDrawingBufferSize=function(O,T,k){he=O,_e=T,ae=k,t.width=Math.floor(O*k),t.height=Math.floor(T*k),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,O,T)},this.setEffects=function(O){if(U===tn){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let T=0;T<O.length;T++)if(O[T].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(le)},this.getViewport=function(O){return O.copy(Se)},this.setViewport=function(O,T,k,L){O.isVector4?Se.set(O.x,O.y,O.z,O.w):Se.set(O,T,k,L),de.viewport(le.copy(Se).multiplyScalar(pt()).round())},this.getScissor=function(O){return O.copy(Ce)},this.setScissor=function(O,T,k,L){O.isVector4?Ce.set(O.x,O.y,O.z,O.w):Ce.set(O,T,k,L),de.scissor(Ge.copy(Ce).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(O){de.setScissorTest(Le=O)},this.setOpaqueSort=function(O){Xe=O},this.setTransparentSort=function(O){Ve=O},this.getClearColor=function(O){return O.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(O=!0,T=!0,k=!0){let L=0;if(O){let N=!1;if(Z!==null){let Ue=Z.texture.format;N=w.has(Ue)}if(N){let Ue=Z.texture.type,Ae=u.has(Ue),xe=ye.getClearColor(),De=ye.getClearAlpha(),Re=xe.r,ke=xe.g,rt=xe.b;Ae?(x[0]=Re,x[1]=ke,x[2]=rt,x[3]=De,E.clearBufferuiv(E.COLOR,0,x)):(W[0]=Re,W[1]=ke,W[2]=rt,W[3]=De,E.clearBufferiv(E.COLOR,0,W))}else L|=E.COLOR_BUFFER_BIT}T&&(L|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(L|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&E.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),C=O},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),b!==null&&b.dispose(),ye.dispose(),ge.dispose(),q.dispose(),Qe.dispose(),$e.dispose(),X.dispose(),ne.dispose(),I.dispose(),Pe.dispose(),me.dispose(),K.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Lp),oe.removeEventListener("sessionend",Np),Xi.stop()};function Ye(O){O.preventDefault(),Us("WebGLRenderer: Context Lost."),A=!0}function Ee(){Us("WebGLRenderer: Context Restored."),A=!1;let O=Ht.autoReset,T=we.enabled,k=we.autoUpdate,L=we.needsUpdate,N=we.type;Ne(),Ht.autoReset=O,we.enabled=T,we.autoUpdate=k,we.needsUpdate=L,we.type=N}function Oe(O){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function je(O){let T=O.target;T.removeEventListener("dispose",je),Xt(T)}function Xt(O){_n(O),$e.remove(O)}function _n(O){let T=$e.get(O).programs;T!==void 0&&(T.forEach(function(k){K.releaseProgram(k)}),(O.isShaderMaterial||O.isNodeMaterial)&&K.releaseShaderCache(O))}this.renderBufferDirect=function(O,T,k,L,N,Ue){T===null&&(T=tt);let Ae=N.isMesh&&N.matrixWorld.determinantAffine()<0,xe=Zl(O,T,k,L,N);de.setMaterial(L,Ae);let De=k.index,Re=1;if(L.wireframe===!0){if(De=I.getWireframeAttribute(k),De===void 0)return;Re=2}let ke=k.drawRange,rt=k.attributes.position,Te=ke.start*Re,it=(ke.start+ke.count)*Re;Ue!==null&&(Te=Math.max(Te,Ue.start*Re),it=Math.min(it,(Ue.start+Ue.count)*Re)),De!==null?(Te=Math.max(Te,0),it=Math.min(it,De.count)):rt!=null&&(Te=Math.max(Te,0),it=Math.min(it,rt.count));let Gt=it-Te;if(Gt<0||Gt===1/0)return;Pe.setup(N,L,xe,k,De);let gt,ut=Q;if(De!==null&&(gt=m.get(De),ut=ie,ut.setIndex(gt)),N.isMesh)L.wireframe===!0?(de.setLineWidth(L.wireframeLinewidth*pt()),ut.setMode(E.LINES)):ut.setMode(E.TRIANGLES);else if(N.isLine){let $t=L.linewidth;$t===void 0&&($t=1),de.setLineWidth($t*pt()),N.isLineSegments?ut.setMode(E.LINES):N.isLineLoop?ut.setMode(E.LINE_LOOP):ut.setMode(E.LINE_STRIP)}else N.isPoints?ut.setMode(E.POINTS):N.isSprite&&ut.setMode(E.TRIANGLES);if(N.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))ut.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let $t=N._multiDrawStarts,ve=N._multiDrawCounts,Qt=N._multiDrawCount,ct=De?m.get(De).bytesPerElement:1,bi=$e.get(L).currentProgram.getUniforms();for(let It=0;It<Qt;It++)bi.setValue(E,"_gl_DrawID",It),ut.render($t[It]/ct,ve[It])}else if(N.isInstancedMesh)ut.renderInstances(Te,Gt,N.count);else if(k.isInstancedBufferGeometry){let $t=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ve=Math.min(k.instanceCount,$t);ut.renderInstances(Te,Gt,ve)}else ut.render(Te,Gt)};function Ip(O,T,k,L){C!==null&&O.isNodeMaterial&&C.setObject(L,O),re===!0&&j.setState(O,k,!1),O.transparent===!0&&O.side===en&&O.forceSinglePass===!1?(O.side=Rt,O.needsUpdate=!0,ts(O,T,L),O.side=$n,O.needsUpdate=!0,ts(O,T,L),O.side=en):ts(O,T,L)}this.compile=function(O,T,k=null){k===null&&(k=O),C!==null&&C.renderStart(O,T,k),H=q.get(k),H.init(T),G.push(H),k.traverseVisible(function(N){N.isLight&&N.layers.test(T.layers)&&(H.pushLight(N),N.castShadow&&H.pushShadow(N))}),O!==k&&O.traverseVisible(function(N){N.isLight&&N.layers.test(T.layers)&&(H.pushLight(N),N.castShadow&&H.pushShadow(N))}),H.setupLights(),C!==null&&C.updateLights(H.state.lightsArray),We=this.localClippingEnabled,re=j.init(this.clippingPlanes,We),re===!0&&j.setGlobalState(this.clippingPlanes,T),C!==null&&we.render(H.state.shadowsArray,k,T);let L=new Set;return O.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let Ue=N.material;if(Ue)if(Array.isArray(Ue))for(let Ae=0;Ae<Ue.length;Ae++){let xe=Ue[Ae];Ip(xe,k,T,N),L.add(xe)}else Ip(Ue,k,T,N),L.add(Ue)}),H=G.pop(),C!==null&&C.renderEnd(),L},this.compileAsync=function(O,T,k=null){let L=this.compile(O,T,k);return new Promise(N=>{function Ue(){if(L.forEach(function(Ae){let De=$e.get(Ae).currentProgram;(De===void 0||De.isReady())&&L.delete(Ae)}),L.size===0){N(O);return}setTimeout(Ue,10)}nt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let G0=null;function Yl(O){G0&&G0(O)}function Lp(){Xi.stop()}function Np(){Xi.start()}let Xi=new rl;Xi.setAnimationLoop(Yl),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(O){G0=O,oe.setAnimationLoop(O),O===null?Xi.stop():Xi.start()},oe.addEventListener("sessionstart",Lp),oe.addEventListener("sessionend",Np),this.render=function(O,T){if(T!==void 0&&T.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(O,T);let k=oe.enabled===!0&&oe.isPresenting===!0,L=b!==null&&(Z===null||k)&&b.begin(S,Z);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(T),T=oe.getCamera()),O.isScene===!0&&O.onBeforeRender(S,O,T,Z),H=q.get(O,G.length),H.init(T),H.state.textureUnits=Qe.getTextureUnits(),G.push(H),pe.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?se.setFromArrayCamera(T):Y.setFromProjectionMatrix(pe,ln,T.reversedDepth),We=this.localClippingEnabled,re=j.init(this.clippingPlanes,We),D=ge.get(O,g.length),D.init(),g.push(D),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ae=S.xr.getDepthSensingMesh();Ae!==null&&D0(Ae,T,-1/0,S.sortObjects)}D0(O,T,0,S.sortObjects),D.finish(),C!==null&&C.updateLights(H.state.lightsArray),S.sortObjects===!0&&D.sort(Xe,Ve),st=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,st&&ye.addToRenderList(D,O),this.info.autoReset===!0&&this.info.reset(),re===!0&&j.beginShadows();let N=H.state.shadowsArray;if(we.render(N,O,T),re===!0&&j.endShadows(),(L&&b.hasRenderPass())===!1){let Ae=D.opaque,xe=D.transmissive;if(H.setupLights(),T.isArrayCamera){let De=T.cameras;if(xe.length>0)for(let Re=0,ke=De.length;Re<ke;Re++){let rt=De[Re];kp(Ae,xe,O,rt)}st&&ye.render(O);for(let Re=0,ke=De.length;Re<ke;Re++){let rt=De[Re];Vp(D,O,rt,rt.viewport)}}else xe.length>0&&kp(Ae,xe,O,T),st&&ye.render(O),Vp(D,O,T)}Z!==null&&$===0&&(Qe.updateMultisampleRenderTarget(Z),Qe.updateRenderTargetMipmap(Z)),L&&b.end(S),O.isScene===!0&&O.onAfterRender(S,O,T),Pe.resetDefaultState(),z=-1,J=null,G.pop(),G.length>0?(H=G[G.length-1],Qe.setTextureUnits(H.state.textureUnits),re===!0&&j.setGlobalState(S.clippingPlanes,H.state.camera)):H=null,g.pop(),g.length>0?D=g[g.length-1]:D=null,C!==null&&C.renderEnd()};function D0(O,T,k,L){if(O.visible===!1)return;if(O.layers.test(T.layers)){if(O.isGroup)k=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(T);else if(O.isLight)H.pushLight(O),O.castShadow&&H.pushShadow(O);else if(O.isSprite){let Ae=T.isArrayCamera?se:Y;if(!O.frustumCulled||O.intersectsFrustum(Ae)){L&&be.setFromMatrixPosition(O.matrixWorld).applyMatrix4(pe);let xe=ne.update(O),De=O.material;De.visible&&D.push(O,xe,De,k,be.z,null,T)}}else if(O.isMesh||O.isLine||O.isPoints){let Ae=T.isArrayCamera?se:Y;if(!O.frustumCulled||O.intersectsFrustum(Ae)){let xe=ne.update(O),De=O.material;if(L&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),be.copy(O.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),be.copy(xe.boundingSphere.center)),be.applyMatrix4(O.matrixWorld).applyMatrix4(pe)),Array.isArray(De)){let Re=xe.groups;for(let ke=0,rt=Re.length;ke<rt;ke++){let Te=Re[ke],it=De[Te.materialIndex];it&&it.visible&&D.push(O,xe,it,k,be.z,Te,T)}}else De.visible&&D.push(O,xe,De,k,be.z,null,T)}}}let Ue=O.children;for(let Ae=0,xe=Ue.length;Ae<xe;Ae++)D0(Ue[Ae],T,k,L)}function Vp(O,T,k,L){let{opaque:N,transmissive:Ue,transparent:Ae}=O;H.setupLightsView(k),re===!0&&j.setGlobalState(S.clippingPlanes,k),L&&de.viewport(le.copy(L)),N.length>0&&dr(N,T,k),Ue.length>0&&dr(Ue,T,k),Ae.length>0&&dr(Ae,T,k),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function kp(O,T,k,L){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(H.state.transmissionRenderTarget[L.id]===void 0){let Te=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");H.state.transmissionRenderTarget[L.id]=new rn(1,1,{generateMipmaps:!0,type:Te?Gn:tn,minFilter:Ln,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let Ue=H.state.transmissionRenderTarget[L.id],Ae=L.viewport||le;Ue.setSize(Ae.z*S.transmissionResolutionScale,Ae.w*S.transmissionResolutionScale);let xe=S.getRenderTarget(),De=S.getActiveCubeFace(),Re=S.getActiveMipmapLevel();S.setRenderTarget(Ue),S.getClearColor(B),te=S.getClearAlpha(),te<1&&S.setClearColor(16777215,.5),S.clear(),st&&ye.render(k);let ke=S.toneMapping;S.toneMapping=In;let rt=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),H.setupLightsView(L),re===!0&&j.setGlobalState(S.clippingPlanes,L),dr(O,k,L),Qe.updateMultisampleRenderTarget(Ue),Qe.updateRenderTargetMipmap(Ue),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let it=0,Gt=T.length;it<Gt;it++){let gt=T[it],{object:ut,geometry:$t,material:ve,group:Qt}=gt;if(ve.side===en&&ut.layers.test(L.layers)){let ct=ve.side;ve.side=Rt,ve.needsUpdate=!0,zp(ut,k,L,$t,ve,Qt),ve.side=ct,ve.needsUpdate=!0,Te=!0}}Te===!0&&(Qe.updateMultisampleRenderTarget(Ue),Qe.updateRenderTargetMipmap(Ue))}S.setRenderTarget(xe,De,Re),S.setClearColor(B,te),rt!==void 0&&(L.viewport=rt),S.toneMapping=ke}function dr(O,T,k){let L=T.isScene===!0?T.overrideMaterial:null;for(let N=0,Ue=O.length;N<Ue;N++){let Ae=O[N],{object:xe,geometry:De,group:Re}=Ae,ke=Ae.material;ke.allowOverride===!0&&L!==null&&(ke=L),xe.layers.test(k.layers)&&zp(xe,T,k,De,ke,Re)}}function zp(O,T,k,L,N,Ue){C!==null&&N.isNodeMaterial&&C.setObject(O,N),O.onBeforeRender(S,T,k,L,N,Ue),O.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),N.onBeforeRender(S,T,k,L,O,Ue),N.transparent===!0&&N.side===en&&N.forceSinglePass===!1?(N.side=Rt,N.needsUpdate=!0,S.renderBufferDirect(k,T,L,N,O,Ue),N.side=$n,N.needsUpdate=!0,S.renderBufferDirect(k,T,L,N,O,Ue),N.side=en):S.renderBufferDirect(k,T,L,N,O,Ue),O.onAfterRender(S,T,k,L,N,Ue)}function Qp(O){let T=0;for(let k of O)k.texture!==null&&T++;return T}function ts(O,T,k){T.isScene!==!0&&(T=tt);let L=$e.get(O),N=H.state.lights,Ue=H.state.shadowsArray,Ae=N.state.version,xe=K.getParameters(O,N.state,Ue,T,k,H.state.lightProbeGridArray),De=K.getProgramCacheKey(xe),Re=L.programs;L.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?T.environment:null,L.fog=T.fog;let ke=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;L.envMap=X.get(O.envMap||L.environment,ke),L.envMapRotation=L.environment!==null&&O.envMap===null?T.environmentRotation:O.envMapRotation,Re===void 0&&(O.addEventListener("dispose",je),Re=new Map,L.programs=Re,L.programVariants=new Map);let rt=Re.get(De);if(rt!==void 0){if(L.currentProgram===rt&&L.lightsStateVersion===Ae)return Yp(O,xe),rt}else xe.uniforms=K.getUniforms(O),C!==null&&O.isNodeMaterial&&C.build(O,k,xe),O.onBeforeCompile(xe,S),rt=K.acquireProgram(xe,De),Re.set(De,rt),L.uniforms=xe.uniforms;let Te=L.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Te.clippingPlanes=j.uniform),Yp(O,xe),L.needsLights=Jl(O),L.lightsStateVersion=Ae,L.needsLights&&(Te.ambientLightColor.value=N.state.ambient,Te.sunLights.value=N.state.sun,Te.sunLightShadows.value=N.state.sunShadow,Te.directionalLights.value=N.state.directional,Te.directionalLightShadows.value=N.state.directionalShadow,Te.spotLights.value=N.state.spot,Te.spotLightShadows.value=N.state.spotShadow,Te.rectAreaLights.value=N.state.rectArea,Te.ltc_1.value=N.state.rectAreaLTC1,Te.ltc_2.value=N.state.rectAreaLTC2,Te.pointLights.value=N.state.point,Te.pointLightShadows.value=N.state.pointShadow,Te.hemisphereLights.value=N.state.hemi,Te.sunShadowMatrix.value=N.state.sunShadowMatrix,Te.sunShadowCascade.value=N.state.sunShadowCascade,Te.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Te.spotLightMatrix.value=N.state.spotLightMatrix,Te.spotLightMap.value=N.state.spotLightMap,Te.pointShadowMatrix.value=N.state.pointShadowMatrix),L.numLightProbeGrids=Qp(H.state.lightProbeGridArray),L.currentProgram=rt,L.uniformsList=null,rt}function jl(O,T,k,L,N){let Ue=$e.get(O),Ae=Ue.currentProgram.id+","+L+","+N,xe=Ue.programVariants.get(Ae);return xe===void 0?(xe=ts(O,T,k),Ue.programVariants.set(Ae,xe)):(Ue.currentProgram=xe,Ue.uniformsList=null,Ue.outputColorSpace=L,Ue.toneMapping=N),xe}function qp(O){if(O.uniformsList===null){let T=O.currentProgram.getUniforms();O.uniformsList=zo.seqWithValue(T.seq,O.uniforms)}return O.uniformsList}function Yp(O,T){let k=$e.get(O);k.outputColorSpace=T.outputColorSpace,k.batching=T.batching,k.batchingColor=T.batchingColor,k.instancing=T.instancing,k.instancingColor=T.instancingColor,k.instancingMorph=T.instancingMorph,k.skinning=T.skinning,k.morphTargets=T.morphTargets,k.morphNormals=T.morphNormals,k.morphColors=T.morphColors,k.morphTargetsCount=T.morphTargetsCount,k.numClippingPlanes=T.numClippingPlanes,k.numIntersection=T.numClipIntersection,k.vertexAlphas=T.vertexAlphas,k.vertexTangents=T.vertexTangents,k.toneMapping=T.toneMapping}function Zl(O,T,k,L,N){T.isScene!==!0&&(T=tt),Qe.resetTextureUnits();let Ue=T.fog,Ae=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?T.environment:null,xe=Z===null?S.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Je.workingColorSpace,De=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Re=X.get(L.envMap||Ae,De),ke=L.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,rt=!!k.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Te=!!k.morphAttributes.position,it=!!k.morphAttributes.normal,Gt=!!k.morphAttributes.color,gt=In;L.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(gt=S.toneMapping);let ut=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$t=ut!==void 0?ut.length:0,ve=$e.get(L),Qt=H.state.lights;if(re===!0&&(We===!0||O!==J)){let Pt=O===J&&L.id===z;j.setState(L,O,Pt)}let ct=!1,bi=!1;L.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==Qt.state.version||N.isBatchedMesh&&ve.batching===!1||!N.isBatchedMesh&&ve.batching===!0||N.isBatchedMesh&&ve.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&ve.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&ve.instancing===!1||!N.isInstancedMesh&&ve.instancing===!0||N.isSkinnedMesh&&ve.skinning===!1||!N.isSkinnedMesh&&ve.skinning===!0||N.isInstancedMesh&&ve.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ve.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ve.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ve.instancingMorph===!1&&N.morphTexture!==null||ve.envMap!==Re||L.fog===!0&&ve.fog!==Ue||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==j.numPlanes||ve.numIntersection!==j.numIntersection)||ve.vertexAlphas!==ke||ve.vertexTangents!==rt||ve.morphTargets!==Te||ve.morphNormals!==it||ve.morphColors!==Gt||ve.morphTargetsCount!==$t||ve.numLightProbeGrids!==Qp(H.state.lightProbeGridArray)?ct=!0:(ve.outputColorSpace!==xe||ve.toneMapping!==gt)&&(bi=!0):(ct=!0,ve.__version=L.version);let It=ve.currentProgram;(ct===!0||bi===!0)&&(It=bi===!0?jl(L,T,N,xe,gt):ts(L,T,N),C&&L.isNodeMaterial&&C.onUpdateProgram(L,It,ve));let ur=!1,fi=!1,yi=!1,at=It.getUniforms(),Ct=ve.uniforms;if(de.useProgram(It.program)&&(ur=!0,fi=!0,yi=!0),L.id!==z&&(z=L.id,fi=!0),ur||J!==O){de.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),at.setValue(E,"projectionMatrix",O.projectionMatrix),at.setValue(E,"viewMatrix",O.matrixWorldInverse);let yt=at.map.cameraPosition;yt!==void 0&&yt.setValue(E,Fe.setFromMatrixPosition(O.matrixWorld)),dt.logarithmicDepthBuffer&&at.setValue(E,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&at.setValue(E,"isOrthographic",O.isOrthographicCamera===!0),J!==O&&(J=O,fi=!0,yi=!0)}if(ve.needsLights&&(Qt.state.sunShadowMap.length>0&&at.setValue(E,"sunShadowMap",Qt.state.sunShadowMap,Qe),Qt.state.directionalShadowMap.length>0&&at.setValue(E,"directionalShadowMap",Qt.state.directionalShadowMap,Qe),Qt.state.spotShadowMap.length>0&&at.setValue(E,"spotShadowMap",Qt.state.spotShadowMap,Qe),Qt.state.pointShadowMap.length>0&&at.setValue(E,"pointShadowMap",Qt.state.pointShadowMap,Qe)),N.isSkinnedMesh){at.setOptional(E,N,"bindMatrix"),at.setOptional(E,N,"bindMatrixInverse");let Pt=N.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),at.setValue(E,"boneTexture",Pt.boneTexture,Qe))}N.isBatchedMesh&&(at.setOptional(E,N,"batchingTexture"),at.setValue(E,"batchingTexture",N._matricesTexture,Qe),at.setOptional(E,N,"batchingIdTexture"),at.setValue(E,"batchingIdTexture",N._indirectTexture,Qe),at.setOptional(E,N,"batchingColorTexture"),N._colorsTexture!==null&&at.setValue(E,"batchingColorTexture",N._colorsTexture,Qe));let gn=k.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&y.update(N,k,It),(fi||ve.receiveShadow!==N.receiveShadow)&&(ve.receiveShadow=N.receiveShadow,at.setValue(E,"receiveShadow",N.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&T.environment!==null&&(Ct.envMapIntensity.value=T.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=Ux()),fi){if(at.setValue(E,"toneMappingExposure",S.toneMappingExposure),ve.needsLights&&Kl(Ct,yi),Ue&&L.fog===!0&&ue.refreshFogUniforms(Ct,Ue),ue.refreshMaterialUniforms(Ct,L,ae,_e,H.state.transmissionRenderTarget[O.id]),ve.needsLights&&ve.numLightProbeGrids>0){let Pt=P,yt=0;for(let Xn of H.state.lightProbeGridArray)Xn.texture!==null&&(Pt.textures[yt]=Xn.texture,Pt.min[yt]=Xn.boundingBox.min,Pt.max[yt]=Xn.boundingBox.max,Pt.resolution[yt]=Xn.resolution,Pt.intensity[yt]=Xn.intensity,yt++);for(let Xn in Pt)Pt[Xn].length=yt;Ct.probesSH.value=Pt.textures,Ct.probesMin.value=Pt.min,Ct.probesMax.value=Pt.max,Ct.probesResolution.value=Pt.resolution,Ct.probesIntensity.value=Pt.intensity}zo.upload(E,qp(ve),Ct,Qe)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(zo.upload(E,qp(ve),Ct,Qe),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&at.setValue(E,"center",N.center),at.setValue(E,"modelViewMatrix",N.modelViewMatrix),at.setValue(E,"normalMatrix",N.normalMatrix),at.setValue(E,"modelMatrix",N.matrixWorld),L.uniformsGroups!==void 0){let Pt=L.uniformsGroups;for(let yt=0,Xn=Pt.length;yt<Xn;yt++){let Zp=Pt[yt];me.update(Zp,It),me.bind(Zp,It)}}return It}function Kl(O,T){O.ambientLightColor.needsUpdate=T,O.sunLights.needsUpdate=T,O.sunLightShadows.needsUpdate=T,O.directionalLights.needsUpdate=T,O.directionalLightShadows.needsUpdate=T,O.pointLights.needsUpdate=T,O.pointLightShadows.needsUpdate=T,O.spotLights.needsUpdate=T,O.spotLightShadows.needsUpdate=T,O.rectAreaLights.needsUpdate=T,O.hemisphereLights.needsUpdate=T}function Jl(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(O,T,k){let L=$e.get(O);L.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),$e.get(O.texture).__webglTexture=T,$e.get(O.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:k,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,T){let k=$e.get(O);k.__webglFramebuffer=T,k.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(O,T=0,k=0){Z=O,V=T,$=k;let L=null,N=!1,Ue=!1;if(O){let xe=$e.get(O);if(xe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(E.FRAMEBUFFER,xe.__webglFramebuffer),le.copy(O.viewport),Ge.copy(O.scissor),ee=O.scissorTest,de.viewport(le),de.scissor(Ge),de.setScissorTest(ee),z=-1;return}else if(xe.__webglFramebuffer===void 0)Qe.setupRenderTarget(O);else if(xe.__hasExternalTextures)Qe.rebindTextures(O,$e.get(O.texture).__webglTexture,$e.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ke=O.depthTexture;if(xe.__boundDepthTexture!==ke){if(ke!==null&&$e.has(ke)&&(O.width!==ke.image.width||O.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(O)}}let De=O.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ue=!0);let Re=$e.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Re[T])?L=Re[T][k]:L=Re[T],N=!0):O.samples>0&&Qe.useMultisampledRTT(O)===!1?L=$e.get(O).__webglMultisampledFramebuffer:Array.isArray(Re)?L=Re[k]:L=Re,le.copy(O.viewport),Ge.copy(O.scissor),ee=O.scissorTest}else le.copy(Se).multiplyScalar(ae).round(),Ge.copy(Ce).multiplyScalar(ae).round(),ee=Le;if(k!==0&&(L=v),de.bindFramebuffer(E.FRAMEBUFFER,L)&&de.drawBuffers(O,L),de.viewport(le),de.scissor(Ge),de.setScissorTest(ee),N){let xe=$e.get(O.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+T,xe.__webglTexture,k)}else if(Ue){let xe=T;for(let De=0;De<O.textures.length;De++){let Re=$e.get(O.textures[De]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+De,Re.__webglTexture,k,xe)}}else if(O!==null&&k!==0){let xe=$e.get(O.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,xe.__webglTexture,k)}z=-1};function jp(O){let T=$e.get(O);return(T.__readFormat!==O.format||T.__readType!==O.type)&&(T.__readFormat=O.format,T.__readType=O.type,T.__formatReadable=dt.textureFormatReadable(O.format),T.__typeReadable=dt.textureTypeReadable(O.type)),T}this.readRenderTargetPixels=function(O,T,k,L,N,Ue,Ae,xe=0){if(!(O&&O.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=$e.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),Array.isArray(De)&&(De=De[0]),De){let Re=de.getBoundFramebuffer(E.READ_FRAMEBUFFER);de.bindFramebuffer(E.READ_FRAMEBUFFER,De);try{let ke=O.textures[xe],rt=ke.format,Te=ke.type;O.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+xe);let it=jp(ke);if(it.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=O.width-L&&k>=0&&k<=O.height-N&&E.readPixels(T,k,L,N,ce.convert(rt),ce.convert(Te),Ue)}finally{de.bindFramebuffer(E.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(O,T,k,L,N,Ue,Ae,xe=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=$e.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ae!==void 0&&(De=De[Ae]),Array.isArray(De)&&(De=De[0]),De)if(T>=0&&T<=O.width-L&&k>=0&&k<=O.height-N){let Re=de.getBoundFramebuffer(E.READ_FRAMEBUFFER);de.bindFramebuffer(E.READ_FRAMEBUFFER,De);let ke=O.textures[xe],rt=ke.format,Te=ke.type;O.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+xe);let it=jp(ke);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Gt),E.bufferData(E.PIXEL_PACK_BUFFER,Ue.byteLength,E.STREAM_READ),E.readPixels(T,k,L,N,ce.convert(rt),ce.convert(Te),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(E.READ_FRAMEBUFFER,Re);let gt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await bf(E,gt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Gt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ue),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Gt),E.deleteSync(gt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,T=null,k=0){let L=Math.pow(2,-k),N=Math.floor(O.image.width*L),Ue=Math.floor(O.image.height*L),Ae=T!==null?T.x:0,xe=T!==null?T.y:0;Qe.setTexture2D(O,0),de.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,k,0,0,Ae,xe,N,Ue),de.unbindTexture()},this.copyTextureToTexture=function(O,T,k=null,L=null,N=0,Ue=0){let Ae,xe,De,Re,ke,rt,Te,it,Gt,gt=O.isCompressedTexture?O.mipmaps[Ue]:O.image;if(k!==null)Ae=k.max.x-k.min.x,xe=k.max.y-k.min.y,De=k.isBox3?k.max.z-k.min.z:1,Re=k.min.x,ke=k.min.y,rt=k.isBox3?k.min.z:0;else{let at=Math.pow(2,-N);Ae=Math.floor(O.width*at),xe=Math.floor(O.height*at),O.isDataArrayTexture?De=gt.depth:O.isData3DTexture?De=Math.floor(gt.depth*at):De=1,Re=0,ke=0,rt=0}L!==null?(Te=L.x,it=L.y,Gt=L.z):(Te=0,it=0,Gt=0);let ut=ce.convert(T.format),$t=ce.convert(T.type),ve;T.isData3DTexture?(Qe.setTexture3D(T,0),ve=E.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(Qe.setTexture2DArray(T,0),ve=E.TEXTURE_2D_ARRAY):(Qe.setTexture2D(T,0),ve=E.TEXTURE_2D),de.activeTexture(E.TEXTURE0),de.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,T.flipY),de.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),de.pixelStorei(E.UNPACK_ALIGNMENT,T.unpackAlignment);let Qt=de.getParameter(E.UNPACK_ROW_LENGTH),ct=de.getParameter(E.UNPACK_IMAGE_HEIGHT),bi=de.getParameter(E.UNPACK_SKIP_PIXELS),It=de.getParameter(E.UNPACK_SKIP_ROWS),ur=de.getParameter(E.UNPACK_SKIP_IMAGES);de.pixelStorei(E.UNPACK_ROW_LENGTH,gt.width),de.pixelStorei(E.UNPACK_IMAGE_HEIGHT,gt.height),de.pixelStorei(E.UNPACK_SKIP_PIXELS,Re),de.pixelStorei(E.UNPACK_SKIP_ROWS,ke),de.pixelStorei(E.UNPACK_SKIP_IMAGES,rt);let fi=O.isDataArrayTexture||O.isData3DTexture,yi=T.isDataArrayTexture||T.isData3DTexture;if(O.isDepthTexture){let at=$e.get(O),Ct=$e.get(T),gn=$e.get(at.__renderTarget),Pt=$e.get(Ct.__renderTarget);de.bindFramebuffer(E.READ_FRAMEBUFFER,gn.__webglFramebuffer),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let yt=0;yt<De;yt++)fi&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$e.get(O).__webglTexture,N,rt+yt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$e.get(T).__webglTexture,Ue,Gt+yt)),E.blitFramebuffer(Re,ke,Re+Ae,ke+xe,Te,it,Te+Ae,it+xe,E.DEPTH_BUFFER_BIT,E.NEAREST);de.bindFramebuffer(E.READ_FRAMEBUFFER,null),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(N!==0||O.isRenderTargetTexture||$e.has(O)){let at=$e.get(O),Ct=$e.get(T);de.bindFramebuffer(E.READ_FRAMEBUFFER,M),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,R);for(let gn=0;gn<De;gn++)fi?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,at.__webglTexture,N,rt+gn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,at.__webglTexture,N),yi?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ct.__webglTexture,Ue,Gt+gn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ct.__webglTexture,Ue),N!==0?E.blitFramebuffer(Re,ke,Re+Ae,ke+xe,Te,it,Te+Ae,it+xe,E.COLOR_BUFFER_BIT,E.NEAREST):yi?E.copyTexSubImage3D(ve,Ue,Te,it,Gt+gn,Re,ke,Ae,xe):E.copyTexSubImage2D(ve,Ue,Te,it,Re,ke,Ae,xe);de.bindFramebuffer(E.READ_FRAMEBUFFER,null),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else yi?O.isDataTexture||O.isData3DTexture?E.texSubImage3D(ve,Ue,Te,it,Gt,Ae,xe,De,ut,$t,gt.data):T.isCompressedArrayTexture?E.compressedTexSubImage3D(ve,Ue,Te,it,Gt,gt.width,gt.height,De,ut,gt.data):E.texSubImage3D(ve,Ue,Te,it,Gt,Ae,xe,De,ut,$t,gt):O.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ue,Te,it,Ae,xe,ut,$t,gt.data):O.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ue,Te,it,gt.width,gt.height,ut,gt.data):E.texSubImage2D(E.TEXTURE_2D,Ue,Te,it,Ae,xe,ut,$t,gt);de.pixelStorei(E.UNPACK_ROW_LENGTH,Qt),de.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ct),de.pixelStorei(E.UNPACK_SKIP_PIXELS,bi),de.pixelStorei(E.UNPACK_SKIP_ROWS,It),de.pixelStorei(E.UNPACK_SKIP_IMAGES,ur),Ue===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&E.generateMipmap(ve),de.unbindTexture()},this.initRenderTarget=function(O){$e.get(O).__webglFramebuffer===void 0&&Qe.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?Qe.setTextureCube(O,0):O.isData3DTexture?Qe.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?Qe.setTexture2DArray(O,0):Qe.setTexture2D(O,0),de.unbindTexture()},this.resetState=function(){V=0,$=0,Z=null,de.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var x0=class extends ti{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Wn;e.deleteAttribute("uv");let t=new Cn({side:Rt}),n=new Cn,o=new ki(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);let s=new ot(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new $i(e,n,6),a=new Ot;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let p=new ot(e,Yo(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let h=new ot(e,Yo(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let c=new ot(e,Yo(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let f=new ot(e,Yo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let l=new ot(e,Yo(20));l.position.set(3.235,11.486,-12.541),l.scale.set(2.5,2,.1),this.add(l);let d=new ot(e,Yo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Yo(i){return new $s({color:0,emissive:16777215,emissiveIntensity:i})}var gl="/home/hanken-grotesk-latin-wght-normal-ZZ3K7K5Y.woff2";var Px=new Float64Array(1),Rm=new Int32Array(Px.buffer);function hp(i,e){if(e===Ch)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ko||e===nr){let t=i.getIndex();if(t===null){let s=[],r=i.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)s.push(a);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,o=[];if(e===ko)for(let s=1;s<=n;s++)o.push(t.getX(0)),o.push(t.getX(s)),o.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(o.push(t.getX(s)),o.push(t.getX(s+1)),o.push(t.getX(s+2))):(o.push(t.getX(s+2)),o.push(t.getX(s+1)),o.push(t.getX(s)));return o.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(o),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Ul(i){let e=new Map,t=new Map,n=i.clone();return xl(i,n,function(o,s){e.set(s,o),t.set(o,s)}),n.traverse(function(o){if(!o.isSkinnedMesh)return;let s=o,r=e.get(o),a=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=a.map(function(p){return t.get(p)}),s.bind(s.skeleton,s.bindMatrix)}),n}function xl(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)xl(i.children[n],e.children[n],t)}var Di=class extends Rn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new P0(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new P0(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bp(t)})}load(e,t,n,o){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let h=pi.extractUrlBase(e);r=pi.resolveURL(h,this.path)}else r=pi.extractUrlBase(e);this.manager.itemStart(e);let a=function(h){o?o(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},p=new Co(this.manager);p.setPriority(this.priority),p.setCache(this.cache),p.setPath(this.path),p.setResponseType("arraybuffer"),p.setRequestHeader(this.requestHeader),p.setWithCredentials(this.withCredentials),p.load(e,function(h){try{s.parse(h,r,function(c){t(c),s.manager.itemEnd(e)},a)}catch(c){a(c)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,o){let s,r={},a={},p=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(p.decode(new Uint8Array(e,0,4))===Hl){try{r[et.KHR_BINARY_GLTF]=new yp(e)}catch(f){o&&o(f);return}s=JSON.parse(r[et.KHR_BINARY_GLTF].content)}else s=JSON.parse(p.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){o&&o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Cp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let f=this.pluginCallbacks[c](h);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,r[f.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){let f=s.extensionsUsed[c],l=s.extensionsRequired||[];switch(f){case et.KHR_MATERIALS_UNLIT:r[f]=new dp;break;case et.KHR_DRACO_MESH_COMPRESSION:r[f]=new Ap(s,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:r[f]=new vp;break;case et.KHR_MESH_QUANTIZATION:r[f]=new Tp;break;default:l.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}h.setExtensions(r),h.setPlugins(a),h.parse(n,o)}parseAsync(e,t){let n=this;return new Promise(function(o,s){n.parse(e,t,o,s)})}};function mx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lp=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,o=t.length;n<o;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,o=t.cache.get(n);if(o)return o;let s=t.json,p=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],h,c=new Be(16777215);p.color!==void 0&&c.setRGB(p.color[0],p.color[1],p.color[2],Yt);let f=p.range!==void 0?p.range:0;switch(p.type){case"directional":h=new Qi(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new ki(c),h.distance=f;break;case"spot":h=new Vs(c),h.distance=f,p.spot=p.spot||{},p.spot.innerConeAngle=p.spot.innerConeAngle!==void 0?p.spot.innerConeAngle:0,p.spot.outerConeAngle=p.spot.outerConeAngle!==void 0?p.spot.outerConeAngle:Math.PI/4,h.angle=p.spot.outerConeAngle,h.penumbra=1-p.spot.innerConeAngle/p.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+p.type)}return h.position.set(0,0,0),zn(h,p),p.intensity!==void 0&&(h.intensity=p.intensity),h.name=t.createUniqueName(p.name||"light_"+e),o=Promise.resolve(h),t.cache.add(n,o),o}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(p){return n._getNodeRef(t.cache,a,p)})}},dp=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let o=[];e.color=new Be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Yt),e.opacity=r[3]}s.baseColorTexture!==void 0&&o.push(n.assignTexture(e,"map",s.baseColorTexture,_t))}return Promise.all(o)}},up=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},wp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&o.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&o.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(o.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(s,s)}return Promise.all(o)}},_p=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&o.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(o)}},gp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Up=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&o.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&o.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(o)}},xp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Yt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&o.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,_t)),n.sheenRoughnessTexture!==void 0&&o.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(o)}},Pp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&o.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(o)}},mp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&o.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(s[0],s[1],s[2],Yt),Promise.all(o)}},Op=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Wp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&o.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(s[0],s[1],s[2],Yt),n.specularColorTexture!==void 0&&o.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,_t)),Promise.all(o)}},Hp=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&o.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(o)}},Gp=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Dt:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let o=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&o.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(o)}},Dp=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,o=n.textures[e];if(!o.extensions||!o.extensions[this.name])return null;let s=o.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},Sp=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,o=n.json,s=o.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=o.images[r.source],p=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(p=h)}return n.loadTextureImage(e,r.source,p)}},Xp=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,o=n.json,s=o.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=o.images[r.source],p=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(p=h)}return n.loadTextureImage(e,r.source,p)}},P0=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let o=n.extensions[this.name],s=this.parser.getDependency("buffer",o.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let p=o.byteOffset||0,h=o.byteLength||0,c=o.count,f=o.byteStride,l=new Uint8Array(a,p,h);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(c,f,l,o.mode,o.filter).then(function(d){return d.buffer}):r.ready.then(function(){let d=new ArrayBuffer(c*f);return r.decodeGltfBuffer(new Uint8Array(d),c,f,l,o.mode,o.filter),d})})}else return null}},bp=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let o=t.meshes[n.mesh];for(let h of o.primitives)if(h.mode!==wn.TRIANGLES&&h.mode!==wn.TRIANGLE_STRIP&&h.mode!==wn.TRIANGLE_FAN&&h.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],p={};for(let h in r)a.push(this.parser.getDependency("accessor",r[h]).then(c=>(p[h]=c,p[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(h=>{let c=h.pop(),f=c.isGroup?c.children:[c],l=h[0].count,d=[];for(let _ of f){let U=new qe,w=new F,u=new sn,x=new F(1,1,1),W=new $i(_.geometry,_.material,l);for(let D=0;D<l;D++)p.TRANSLATION&&w.fromBufferAttribute(p.TRANSLATION,D),p.ROTATION&&u.fromBufferAttribute(p.ROTATION,D),p.SCALE&&x.fromBufferAttribute(p.SCALE,D),W.setMatrixAt(D,U.compose(w,u,x));let P=null;for(let D in p)if(D==="_COLOR_0"){let H=p[D];W.instanceColor=new ni(H.array,H.itemSize,H.normalized)}else if(D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE"){if(P===null){let g=W.geometry;P=new Et,P.name=g.name;for(let G in g.attributes)P.setAttribute(G,g.attributes[G]);for(let G in g.morphAttributes)P.morphAttributes[G]=g.morphAttributes[G];g.index!==null&&P.setIndex(g.index),P.morphTargetsRelative=g.morphTargetsRelative;for(let G of g.groups)P.addGroup(G.start,G.count,G.materialIndex);g.boundingBox!==null&&(P.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(P.boundingSphere=g.boundingSphere.clone()),P.drawRange.start=g.drawRange.start,P.drawRange.count=g.drawRange.count,P.userData=Object.assign({},g.userData),W.geometry=P}let H=p[D];P.setAttribute(D,new ni(H.array,H.itemSize,H.normalized))}Ot.prototype.copy.call(W,_),this.parser.assignFinalMaterial(W),d.push(W)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}},Hl="glTF",hr=12,Pl={JSON:1313821514,BIN:5130562},yp=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,hr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hl)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let o=this.header.length-hr,s=new DataView(e,hr),r=0;for(;r<o;){let a=s.getUint32(r,!0);r+=4;let p=s.getUint32(r,!0);if(r+=4,p===Pl.JSON){let h=new Uint8Array(e,hr+r,a);this.content=n.decode(h)}else if(p===Pl.BIN){let h=hr+r;this.body=e.slice(h,h+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ap=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,o=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},p={},h={};for(let c in r){let f=Fp[c]||c.toLowerCase();a[f]=r[c]}for(let c in e.attributes){let f=Fp[c]||c.toLowerCase();if(r[c]!==void 0){let l=n.accessors[e.attributes[c]],d=jo[l.componentType];h[f]=d.name,p[f]=l.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(f,l){o.decodeDracoFile(c,function(d){for(let _ in d.attributes){let U=d.attributes[_],w=p[_];w!==void 0&&(U.normalized=w)}f(d)},a,h,Yt,l)})})}},vp=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),o=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*o,e.offset.x,-e.repeat.x*o,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Tp=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},m0=class extends Bn{constructor(e,t,n,o){super(e,t,n,o)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=e*o*3+o;for(let r=0;r!==o;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,o){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,p=a*2,h=a*3,c=o-t,f=(n-t)/c,l=f*f,d=l*f,_=e*h,U=_-h,w=-2*d+3*l,u=d-l,x=1-w,W=u-l+f;for(let P=0;P!==a;P++){let D=r[U+P+a],H=r[U+P+p]*c,g=r[_+P+a],G=r[_+P]*c;s[P]=x*D+W*H+w*g+u*G}return s}},Ox=new sn,Ep=class extends m0{interpolate_(e,t,n,o){let s=super.interpolate_(e,t,n,o);return Ox.fromArray(s).normalize().toArray(s),s}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ml={9728:xt,9729:vt,9984:No,9985:Da,9986:Ys,9987:Ln},Ol={33071:fn,33648:Po,10497:gi},pp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Wx={CUBICSPLINE:void 0,LINEAR:Ci,STEP:Mi},cp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),i.DefaultMaterial}function Ji(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gx(i,e,t){let n=!1,o=!1,s=!1;for(let h=0,c=e.length;h<c;h++){let f=e[h];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(o=!0),f.COLOR_0!==void 0&&(s=!0),n&&o&&s)break}if(!n&&!o&&!s)return Promise.resolve(i);let r=[],a=[],p=[];for(let h=0,c=e.length;h<c;h++){let f=e[h];if(n){let l=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;r.push(l)}if(o){let l=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(l)}if(s){let l=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;p.push(l)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(p)]).then(function(h){let c=h[0],f=h[1],l=h[2];return n&&(i.morphAttributes.position=c),o&&(i.morphAttributes.normal=f),s&&(i.morphAttributes.color=l),i.morphTargetsRelative=!0,i})}function Dx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,o=t.length;n<o;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sx(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fp(t.attributes):e=i.indices+":"+fp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,o=i.targets.length;n<o;n++)e+=":"+fp(i.targets[n]);return e}function fp(i){let e="",t=Object.keys(i).sort();for(let n=0,o=t.length;n<o;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bx=new qe,Cp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,o=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let p=a.match(/Version\/(\d+)/);o=n&&p?parseInt(p[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&o<17||s&&r<98?(this.textureLoader=new Vi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ks(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Co(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,o=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][o.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:o.asset,parser:n,userData:{}};return Ji(s,a,o),zn(a,o),Promise.all(n._invokeAll(function(p){return p.afterRoot&&p.afterRoot(a)})).then(function(){for(let p of a.scenes)p.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let o=0,s=t.length;o<s;o++){let r=t[o].joints;for(let a=0,p=r.length;a<p;a++)e[r[a]].isBone=!0}for(let o=0,s=e.length;o<s;o++){let r=e[o];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let o=n.clone(),s=(r,a)=>{let p=this.associations.get(r);p!=null&&this.associations.set(a,p);for(let[h,c]of r.children.entries())s(c,a.children[h])};return s(n,o),o.name+="_instance_"+e.uses[t]++,o}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let o=e(t[n]);if(o)return o}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let o=0;o<t.length;o++){let s=e(t[o]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,o=this.cache.get(n);if(!o){switch(e){case"scene":o=this.loadScene(t);break;case"node":o=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":o=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":o=this.loadAccessor(t);break;case"bufferView":o=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":o=this.loadBuffer(t);break;case"material":o=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":o=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":o=this.loadSkin(t);break;case"animation":o=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":o=this.loadCamera(t);break;default:if(o=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!o)throw new Error("Unknown type: "+e);break}this.cache.add(n,o)}return o}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,o=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(o.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let o=this.options;return new Promise(function(s,r){n.load(pi.resolveURL(t.uri,o.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let o=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+o)})}loadAccessor(e){let t=this,n=this.json,o=this.json.accessors[e];if(o.bufferView===void 0&&o.sparse===void 0){let r=pp[o.type],a=jo[o.componentType],p=o.normalized===!0,h=new a(o.count*r);return Promise.resolve(new Bt(h,r,p))}let s=[];return o.bufferView!==void 0?s.push(this.getDependency("bufferView",o.bufferView)):s.push(null),o.sparse!==void 0&&(s.push(this.getDependency("bufferView",o.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",o.sparse.values.bufferView))),Promise.all(s).then(function(r){let a=r[0],p=pp[o.type],h=jo[o.componentType],c=h.BYTES_PER_ELEMENT,f=c*p,l=o.byteOffset||0,d=o.bufferView!==void 0?n.bufferViews[o.bufferView].byteStride:void 0,_=o.normalized===!0,U,w;if(d&&d!==f){let u=Math.floor(l/d),x="InterleavedBuffer:"+o.bufferView+":"+o.componentType+":"+u+":"+o.count,W=t.cache.get(x);W||(U=new h(a,u*d,o.count*d/c),W=new Xo(U,d/c),t.cache.add(x,W)),w=new bo(W,p,l%d/c,_)}else a===null?U=new h(o.count*p):U=new h(a,l,o.count*p),w=new Bt(U,p,_);if(o.sparse!==void 0){let u=pp.SCALAR,x=jo[o.sparse.indices.componentType],W=o.sparse.indices.byteOffset||0,P=o.sparse.values.byteOffset||0,D=new x(r[1],W,o.sparse.count*u),H=new h(r[2],P,o.sparse.count*p);a!==null&&(w=new Bt(w.array.slice(),w.itemSize,w.normalized)),w.normalized=!1;for(let g=0,G=D.length;g<G;g++){let b=D[g];if(w.setX(b,H[g*p]),p>=2&&w.setY(b,H[g*p+1]),p>=3&&w.setZ(b,H[g*p+2]),p>=4&&w.setW(b,H[g*p+3]),p>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}w.normalized=_}return w})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let p=n.manager.getHandler(r.uri);p!==null&&(a=p)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let o=this,s=this.json,r=s.textures[e],a=s.images[t],p=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[p])return this.textureCache[p];let h=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=r.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);let l=(s.samplers||{})[r.sampler]||{};return c.magFilter=ml[l.magFilter]||vt,c.minFilter=ml[l.minFilter]||Ln,c.wrapS=Ol[l.wrapS]||gi,c.wrapT=Ol[l.wrapT]||gi,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==xt&&c.minFilter!==vt,o.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[p]=h,h}loadImageSource(e,t){let n=this,o=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(l=>l.clone());let r=o.images[e],a=self.URL||self.webkitURL,p=r.uri||"",h=!1,c;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(l){return new Promise(function(d,_){t.parse(l,d,_)})});else{if(r.bufferView!==void 0)p=n.getDependency("bufferView",r.bufferView).then(function(l){h=!0;let d=new Blob([l],{type:r.mimeType});return p=a.createObjectURL(d),p});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(p).then(function(l){return new Promise(function(d,_){let U=d;t.isImageBitmapLoader===!0&&(U=function(w){let u=new Tt(w);u.needsUpdate=!0,d(u)}),t.load(pi.resolveURL(l,s.path),U,void 0,_)})})}let f=c.then(function(l){return h===!0&&a.revokeObjectURL(p),zn(l,r),l.userData.mimeType=r.mimeType||Xx(r.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",p),l});return this.sourceCache[e]=f,f}assignTexture(e,t,n,o){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let p=s.associations.get(r);r=s.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,p)}}return o!==void 0&&(r.colorSpace=o),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,o=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,p=this.cache.get(a);p||(p=new To,kt.prototype.copy.call(p,n),p.color.copy(n.color),p.map=n.map,p.sizeAttenuation=!1,this.cache.add(a,p)),n=p}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,p=this.cache.get(a);p||(p=new vo,kt.prototype.copy.call(p,n),p.color.copy(n.color),p.map=n.map,this.cache.add(a,p)),n=p}if(o||s||r){let a="ClonedMaterial:"+n.uuid+":";o&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let p=this.cache.get(a);p||(p=n.clone(),s&&(p.vertexColors=!0),r&&(p.flatShading=!0),o&&(p.normalScale&&(p.normalScale.y*=-1),p.clearcoatNormalScale&&(p.clearcoatNormalScale.y*=-1)),this.cache.add(a,p),this.associations.set(p,this.associations.get(n))),n=p}e.material=n}getMaterialType(){return Cn}loadMaterial(e){let t=this,n=this.json,o=this.extensions,s=n.materials[e],r,a={},p=s.extensions||{},h=[];if(p[et.KHR_MATERIALS_UNLIT]){let f=o[et.KHR_MATERIALS_UNLIT];r=f.getMaterialType(),h.push(f.extendParams(a,s,t))}else{let f=s.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let l=f.baseColorFactor;a.color.setRGB(l[0],l[1],l[2],Yt),a.opacity=l[3]}f.baseColorTexture!==void 0&&h.push(t.assignTexture(a,"map",f.baseColorTexture,_t)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),h.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),r=this._invokeOne(function(l){return l.getMaterialType&&l.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(l){return l.extendMaterialParams&&l.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=en);let c=s.alphaMode||cp.OPAQUE;if(c===cp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===cp.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==jt&&(h.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new fe(1,1),s.normalTexture.scale!==void 0)){let f=s.normalTexture.scale;a.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&r!==jt&&(h.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==jt){let f=s.emissiveFactor;a.emissive=new Be().setRGB(f[0],f[1],f[2],Yt)}return s.emissiveTexture!==void 0&&r!==jt&&h.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,_t)),Promise.all(h).then(function(){let f=new r(a);return s.name&&(f.name=s.name),zn(f,s),t.associations.set(f,{materials:e}),s.extensions&&Ji(o,f,s),f})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,o=this.primitiveCache;function s(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(p){return Wl(p,a,t)})}let r=[];for(let a=0,p=e.length;a<p;a++){let h=e[a],c=Sx(h),f=o[c];if(f)r.push(f.promise);else{let l;h.extensions&&h.extensions[et.KHR_DRACO_MESH_COMPRESSION]?l=s(h):l=Wl(new Et,h,t),h.mode===wn.TRIANGLE_STRIP?l=l.then(d=>hp(d,nr)):h.mode===wn.TRIANGLE_FAN&&(l=l.then(d=>hp(d,ko))),o[c]={primitive:h,promise:l},r.push(l)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,o=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let p=0,h=r.length;p<h;p++){let c=r[p].material===void 0?Hx(this.cache):this.getDependency("material",r[p].material);a.push(c)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(p){let h=p.slice(0,p.length-1),c=p[p.length-1],f=[];for(let d=0,_=c.length;d<_;d++){let U=c[d],w=r[d],u,x=h[d];if(w.mode===wn.TRIANGLES||w.mode===wn.TRIANGLE_STRIP||w.mode===wn.TRIANGLE_FAN||w.mode===void 0){let W=s.isSkinnedMesh===!0,P=U.hasAttribute("skinIndex")&&U.hasAttribute("skinWeight");W&&P===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),u=W&&P?new Os(U,x):new ot(U,x),u.isSkinnedMesh===!0&&u.normalizeSkinWeights()}else if(w.mode===wn.LINES)u=new Hs(U,x);else if(w.mode===wn.LINE_STRIP)u=new Ii(U,x);else if(w.mode===wn.LINE_LOOP)u=new Gs(U,x);else if(w.mode===wn.POINTS)u=new Ds(U,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+w.mode);Object.keys(u.geometry.morphAttributes).length>0&&Dx(u,s),u.name=t.createUniqueName(s.name||"mesh_"+e),zn(u,s),w.extensions&&Ji(o,u,w),t.assignFinalMaterial(u),f.push(u)}for(let d=0,_=f.length;d<_;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return s.extensions&&Ji(o,f[0],s),f[0];let l=new lt;s.extensions&&Ji(o,l,s),t.associations.set(l,{meshes:e});for(let d=0,_=f.length;d<_;d++)l.add(f[d]);return l})}loadCamera(e){let t,n=this.json.cameras[e],o=n[n.type];if(!o){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Wi.radToDeg(o.yfov),o.aspectRatio||1,o.znear||1,o.zfar||2e6):n.type==="orthographic"&&(t=new zi(-o.xmag,o.xmag,o.ymag,-o.ymag,o.znear,o.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let o=0,s=t.joints.length;o<s;o++)n.push(this._loadNodeShallow(t.joints[o]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(o){let s=o.pop(),r=o,a=[],p=[];for(let h=0,c=r.length;h<c;h++){let f=r[h];if(f){a.push(f);let l=new qe;s!==null&&l.fromArray(s.array,h*16),p.push(l)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Ws(a,p)})}loadAnimation(e){let t=this.json,n=this,o=t.animations[e],s=o.name?o.name:"animation_"+e,r=[],a=[],p=[],h=[],c=[];for(let f=0,l=o.channels.length;f<l;f++){let d=o.channels[f],_=o.samplers[d.sampler],U=d.target,w=U.node,u=o.parameters!==void 0?o.parameters[_.input]:_.input,x=o.parameters!==void 0?o.parameters[_.output]:_.output;U.node!==void 0&&(r.push(this.getDependency("node",w)),a.push(this.getDependency("accessor",u)),p.push(this.getDependency("accessor",x)),h.push(_),c.push(U))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(p),Promise.all(h),Promise.all(c)]).then(function(f){let l=f[0],d=f[1],_=f[2],U=f[3],w=f[4],u=[];for(let W=0,P=l.length;W<P;W++){let D=l[W],H=d[W],g=_[W],G=U[W],b=w[W];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();let S=n._createAnimationTracks(D,H,g,G,b);if(S)for(let A=0;A<S.length;A++)u.push(S[A])}let x=new Ls(s,void 0,u);return zn(x,o),x})}createNodeMesh(e){let t=this.json,n=this,o=t.nodes[e];return o.mesh===void 0?null:n.getDependency("mesh",o.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,o.mesh,s);return o.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let p=0,h=o.weights.length;p<h;p++)a.morphTargetInfluences[p]=o.weights[p]}),r})}loadNode(e){let t=this.json,n=this,o=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=o.children||[];for(let h=0,c=a.length;h<c;h++)r.push(n.getDependency("node",a[h]));let p=o.skin===void 0?Promise.resolve(null):n.getDependency("skin",o.skin);return Promise.all([s,Promise.all(r),p]).then(function(h){let c=h[0],f=h[1],l=h[2];l!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(l,bx)});for(let d=0,_=f.length;d<_;d++)c.add(f[d]);if(c.userData.pivot!==void 0&&f.length>0){let d=c.userData.pivot,_=f[0];c.pivot=new F().fromArray(d),c.position.x-=d[0],c.position.y-=d[1],c.position.z-=d[2],_.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,o=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?o.createUniqueName(s.name):"",a=[],p=o._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return p&&a.push(p),s.camera!==void 0&&a.push(o.getDependency("camera",s.camera).then(function(h){return o._getNodeRef(o.cameraCache,s.camera,h)})),o._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){a.push(h)}),this.nodeCache[e]=Promise.all(a).then(function(h){let c;if(s.isBone===!0?c=new yo:h.length>1?c=new lt:h.length===1?c=h[0]:c=new Ot,c!==h[0])for(let f=0,l=h.length;f<l;f++)c.add(h[f]);if(s.name&&(c.userData.name=s.name,c.name=r),zn(c,s),s.extensions&&Ji(n,c,s),s.matrix!==void 0){let f=new qe;f.fromArray(s.matrix),c.applyMatrix4(f)}else s.translation!==void 0&&c.position.fromArray(s.translation),s.rotation!==void 0&&c.quaternion.fromArray(s.rotation),s.scale!==void 0&&c.scale.fromArray(s.scale);if(!o.associations.has(c))o.associations.set(c,{});else if(s.mesh!==void 0&&o.meshCache.refs[s.mesh]>1){let f=o.associations.get(c);o.associations.set(c,{...f})}return o.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],o=this,s=new lt;n.name&&(s.name=o.createUniqueName(n.name)),zn(s,n),n.extensions&&Ji(t,s,n);let r=n.nodes||[],a=[];for(let p=0,h=r.length;p<h;p++)a.push(o.getDependency("node",r[p]));return Promise.all(a).then(function(p){for(let c=0,f=p.length;c<f;c++){let l=p[c];l.parent!==null?s.add(Ul(l)):s.add(l)}let h=c=>{let f=new Map;for(let[l,d]of o.associations)(l instanceof kt||l instanceof Tt)&&f.set(l,d);return c.traverse(l=>{let d=o.associations.get(l);d!=null&&f.set(l,d)}),f};return o.associations=h(s),s})}_createAnimationTracks(e,t,n,o,s){let r=[],a=e.name?e.name:e.uuid,p=[];function h(d){d.morphTargetInfluences&&p.push(d.name?d.name:d.uuid)}Gi[s.path]===Gi.weights?(h(e),e.isGroup&&e.children.forEach(h)):p.push(a);let c;switch(Gi[s.path]){case Gi.weights:c=ri;break;case Gi.rotation:c=ai;break;case Gi.translation:case Gi.scale:c=Pi;break;default:n.itemSize===1?c=ri:c=Pi;break}let f=o.interpolation!==void 0?Wx[o.interpolation]:Ci,l=this._getArrayFromAccessor(n);for(let d=0,_=p.length;d<_;d++){let U=new c(p[d]+"."+Gi[s.path],t.array,l,f);o.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(U),r.push(U)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mp(t.constructor),o=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)o[s]=t[s]*n;t=o}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let o=this instanceof ai?Ep:m0;return new o(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yx(i,e,t){let n=e.attributes,o=new Vt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],p=a.min,h=a.max;if(p!==void 0&&h!==void 0){if(o.set(new F(p[0],p[1],p[2]),new F(h[0],h[1],h[2])),a.normalized){let c=Mp(jo[a.componentType]);o.min.multiplyScalar(c),o.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new F,p=new F;for(let h=0,c=s.length;h<c;h++){let f=s[h];if(f.POSITION!==void 0){let l=t.json.accessors[f.POSITION],d=l.min,_=l.max;if(d!==void 0&&_!==void 0){if(p.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),p.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),p.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),l.normalized){let U=Mp(jo[l.componentType]);p.multiplyScalar(U)}a.max(p)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}o.expandByVector(a)}i.boundingBox=o;let r=new Kt;o.getCenter(r.center),r.radius=o.min.distanceTo(o.max)/2,i.boundingSphere=r}function Wl(i,e,t){let n=e.attributes,o=[];function s(r,a){return t.getDependency("accessor",r).then(function(p){i.setAttribute(a,p)})}for(let r in n){let a=Fp[r]||r.toLowerCase();a in i.attributes||o.push(s(n[r],a))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});o.push(r)}return Je.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),zn(i,e),yx(i,e,t),Promise.all(o).then(function(){return e.targets!==void 0?Gx(i,e.targets,t):i})}var O0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?a(e):a(i),s,r=WebAssembly.instantiate(o,{}).then(function(u){s=u.instance,s.exports.__wasm_call_ctors()});function a(u){for(var x=new Uint8Array(u.length),W=0;W<u.length;++W){var P=u.charCodeAt(W);x[W]=P>96?P-97:P>64?P-39:P+4}for(var D=0,W=0;W<u.length;++W)x[D++]=x[W]<60?n[x[W]]:(x[W]-60)*64+x[++W];return x.buffer.slice(0,D)}function p(u,x,W,P,D,H,g){var G=u.exports.sbrk,b=P+3&-4,S=G(b*D),A=G(H.length),C=new Uint8Array(u.exports.memory.buffer);C.set(H,A);var v=x(S,P,D,A,H.length);if(v==0&&g&&g(S,b,D),W.set(C.subarray(S,S+P*D)),G(S-G(0)),v!=0)throw new Error("Malformed buffer data: "+v)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],l=0;function d(u){var x={object:new Worker(u),pending:0,requests:{}};return x.object.onmessage=function(W){var P=W.data;x.pending-=P.count,x.requests[P.id][P.action](P.value),delete x.requests[P.id]},x}function _(u){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+w.name+";"+p.toString()+w.toString(),W=new Blob([x],{type:"text/javascript"}),P=URL.createObjectURL(W),D=f.length;D<u;++D)f[D]=d(P);for(var D=u;D<f.length;++D)f[D].object.postMessage({});f.length=u,URL.revokeObjectURL(P)}function U(u,x,W,P,D){for(var H=f[0],g=1;g<f.length;++g)f[g].pending<H.pending&&(H=f[g]);return new Promise(function(G,b){var S=new Uint8Array(W),A=++l;H.pending+=u,H.requests[A]={resolve:G,reject:b},H.object.postMessage({id:A,count:u,size:x,source:S,mode:P,filter:D},[S.buffer])})}function w(u){var x=u.data;self.ready.then(function(W){if(!x.id)return self.close();try{var P=new Uint8Array(x.count*x.size);p(W,W.exports[x.mode],P,x.count,x.size,x.source,W.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:P},[P.buffer])}catch(D){self.postMessage({id:x.id,count:x.count,action:"reject",value:D})}})}return{ready:r,supported:!0,useWorkers:function(u){_(u)},decodeVertexBuffer:function(u,x,W,P,D){p(s,s.exports.meshopt_decodeVertexBuffer,u,x,W,P,s.exports[h[D]])},decodeIndexBuffer:function(u,x,W,P){p(s,s.exports.meshopt_decodeIndexBuffer,u,x,W,P)},decodeIndexSequence:function(u,x,W,P){p(s,s.exports.meshopt_decodeIndexSequence,u,x,W,P)},decodeGltfBuffer:function(u,x,W,P,D,H){p(s,s.exports[c[D]],u,x,W,P,s.exports[h[H]])},decodeGltfBufferAsync:function(u,x,W,P,D){return f.length>0?U(u,x,W,c[P],h[D]):r.then(function(){var H=new Uint8Array(u*x);return p(s,s.exports[c[P]],H,u,x,W,s.exports[h[D]]),H})}}})();var Gl="/home/car-CY3TEGXJ.glb";var Dl=new Uint8Array(await(await fetch(Gl)).arrayBuffer());var Sl="/home/plate-JPSEL46B.png";var Xl="/home/car-YTFHDBJ6.jpg";var bl="/home/phone-IZTSSKHG.glb";var yl=new Uint8Array(await(await fetch(bl)).arrayBuffer());var Al=new Path2D("M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"),pr=(i,e,t)=>{let n=new Li,o=-i/2,s=-e/2;return n.moveTo(o+t,s),n.lineTo(o+i-t,s),n.absarc(o+i-t,s+t,t,-Math.PI/2,0),n.lineTo(o+i,s+e-t),n.absarc(o+i-t,s+e-t,t,0,Math.PI/2),n.lineTo(o+t,s+e),n.absarc(o+t,s+e-t,t,Math.PI/2,Math.PI),n.lineTo(o,s+t),n.absarc(o+t,s+t,t,Math.PI,Math.PI*1.5),n},eo=[],Fx,cr=i=>Fx??=Mx(i);var Mx=i=>{let e=new ti;e.background=new Be("#3b3f45");let t=(s,r,a,p,h,c)=>{let f=new ot(new hn(s,r),new jt({color:new Be(c,c,c),side:en}));f.position.set(a,p,h),f.lookAt(0,0,0),e.add(f)};t(2,14,-9,1,3,9),t(1.4,14,9,1,1,8),t(12,3,0,10,2,5),t(3,9,-6,2,-9,5),t(3,9,7,2,-8,4),t(8,1,0,-8,4,1.2);let n=new Hi(i),o=n.fromScene(e,.015).texture;return n.dispose(),o};function to(i,e){let t=new lt,n=17.2,o=cr(i),s=(b,S)=>new Dt({color:b,envMap:o,...S}),r={ti:s("#4a4c50",{metalness:1,roughness:.27}),front:s("#020203",{roughness:.05,clearcoat:1,clearcoatRoughness:.02}),back:s("#24262a",{roughness:.36,clearcoat:.6,clearcoatRoughness:.22,envMapIntensity:1.5}),dark:s("#050506",{roughness:.12,clearcoat:1}),ring:s("#7d8086",{metalness:1,roughness:.2}),ant:s("#2f3134",{roughness:.5}),lens:s("#0b1a33",{roughness:.03,clearcoat:1,iridescence:.7}),flash:s("#efe9da",{roughness:.3})},a=Uint8Array.from(yl).buffer;eo.push(new Promise(b=>new Di().parse(a,"",S=>{S.scene.traverse(A=>{A.isMesh&&(A.material=r[A.name.replace("P_","")]||r.dark,A.castShadow=!0)}),S.scene.scale.setScalar(n),t.add(S.scene),b()})));let p=document.createElement("canvas");p.width=720,p.height=1583;let h=p.getContext("2d"),c=new ii(p);c.colorSpace=_t,c.anisotropy=16;let f=(.0745-.0052)*n,l=(.1575-.0052)*n,d=new xi(pr(f,l,.0116*n),32),_=d.attributes.position,U=d.attributes.uv;for(let b=0;b<_.count;b++)U.setXY(b,_.getX(b)/f+.5,_.getY(b)/l+.5);let w=new ot(d,s("#000",{roughness:.06,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.55,emissive:"#fff",emissiveMap:c,emissiveIntensity:1.05}));w.position.z=(.0042+45e-5)*n,t.add(w),document.fonts.load('500 40px "Phone UI"'),document.fonts.load('300 40px "Phone UI"');let u=(b,S,A,C=500,v="#fff",M=360)=>{h.font=`${C} ${A}px "Phone UI", Arial, sans-serif`,h.fillStyle=v,h.textAlign="center",h.fillText(b,M,S)},x=(b,S,A,C)=>{h.fillStyle=A,h.beginPath(),h.arc(b,S,80,0,7),h.fill(),h.save(),h.translate(b,S),h.rotate(C),h.scale(3.5,3.5),h.translate(-12,-12),h.fillStyle="#fff",h.fill(Al),h.restore()},W=(b,S,A,C)=>{let v=h.createRadialGradient(b,S,0,b,S,A);v.addColorStop(0,C),v.addColorStop(1,C.slice(0,7)+"00"),h.fillStyle=v,h.fillRect(0,0,720,1583)},P="",D=0,H=e&&Object.assign(new Image,{src:e});H&&eo.push(H.decode().catch(()=>{}));let g=b=>{let S=b%9,A=Math.min(1,S/2.6),C="list|"+Math.floor(Math.min(S,5)*30)+document.fonts.status+(H.complete?1:0);if(C===P)return;P=C,h.fillStyle="#f4f5f7",h.fillRect(0,0,720,1583),H.complete&&H.naturalWidth&&h.drawImage(H,0,120,720,480);let v=(M,R,V,$,Z,z=44)=>{h.textAlign="left",h.font=`${$} ${V}px "Phone UI", Arial`,h.fillStyle=Z,h.fillText(M,z,R)};u("9:41",82,38,600,"#111",128),h.fillStyle="#000",h.beginPath(),h.roundRect(262,36,196,58,29),h.fill(),v("$27,500",688,80,700,"#111418"),v("32,000 miles, white",744,42,500,"#555b64"),v(A<1?`Uploading photos  ${Math.max(1,Math.ceil(A*12))} of 12`:"Photos uploaded",822,40,600,"#111418"),h.fillStyle="#d9dce1",h.beginPath(),h.roundRect(44,844,632,18,9),h.fill(),h.fillStyle="#1f9d55",h.beginPath(),h.roundRect(44,844,Math.max(18,632*A),18,9),h.fill(),["Facebook","Craigslist","Instagram"].forEach((M,R)=>{let V=886+R*136,$=Math.min(1,Math.max(0,(S-2.8-R*.6)/.25));h.fillStyle="#fff",h.beginPath(),h.roundRect(36,V,648,124,30),h.fill(),v(M,V+56,46,600,"#111418",76),v($?"Posted":"Waiting",V+100,34,500,$?"#1f9d55":"#80868f",76),h.strokeStyle="#c9cdd3",h.lineWidth=5,h.beginPath(),h.arc(604,V+62,36,0,7),h.stroke(),$&&(h.fillStyle="#1f9d55",h.beginPath(),h.arc(604,V+62,39*$,0,7),h.fill(),h.strokeStyle="#fff",h.lineWidth=8,h.lineCap=h.lineJoin="round",h.beginPath(),h.moveTo(587,V+63),h.lineTo(599,V+76),h.lineTo(623,V+49),h.stroke())}),h.fillStyle="#111418",h.beginPath(),h.roundRect(240,1548,240,9,5),h.fill(),c.needsUpdate=!0},G=(b,S,A)=>{b!==P.split("|")[0]&&(D=S);let C=b+"|"+(b==="missed"?"":Math.floor(S*24))+document.fonts.status;if(C===P)return;P=C,h.fillStyle="#070b14",h.fillRect(0,0,720,1583),W(80,1250,1e3,"#1f4f9e"+(b==="missed"?"66":"ee")),W(700,560,760,"#2a7f8f"+(b==="missed"?"44":"99")),W(640,1560,620,"#5a3f9c"+(b==="missed"?"44":"aa")),u("9:41",82,38,600,"#fff",128),h.fillStyle="#fff";for(let M=0;M<4;M++)h.beginPath(),h.roundRect(520+M*12,74-M*6,8,8+M*6,2),h.fill();if(h.strokeStyle="#ffffff99",h.lineWidth=3,h.beginPath(),h.roundRect(584,54,52,27,8),h.stroke(),h.beginPath(),h.roundRect(589,59,36,17,4),h.fill(),h.beginPath(),h.roundRect(639,63,4,9,2),h.fill(),h.fillStyle="#000",h.beginPath(),h.roundRect(262,36,196,58,29),h.fill(),b==="missed")u("Tuesday, December 22",262,40,500,"#e6ebf3"),u("9:41",430,178,500),h.fillStyle="#ffffff2e",h.beginPath(),h.roundRect(36,640,648,170,44),h.fill(),h.fillStyle="#e5372c",h.beginPath(),h.roundRect(66,675,100,100,26),h.fill(),h.save(),h.translate(116,725),h.scale(2.5,2.5),h.translate(-12,-12),h.fillStyle="#fff",h.fill(Al),h.restore(),h.fillStyle="#fff",h.textAlign="left",h.font='600 46px "Phone UI", Arial',h.fillText("Missed call",196,716),h.font='400 38px "Phone UI", Arial',h.fillStyle="#e6ebf3",h.fillText("(216) 555-0117",196,768);else if(b==="ring"){u("Incoming call",262,40,500,"#d6deea"),u("(216) 555-0117",356,76,500),u("Cleveland, Ohio",424,40,400,"#d6deea");let M=S*1.1%1;h.strokeStyle=`rgba(48,196,92,${.8*(1-M)})`,h.lineWidth=6,h.beginPath(),h.arc(546,1290,82+M*48,0,7),h.stroke(),x(174,1290,"#eb3b30",Math.PI*.75),x(546,1290,"#30b955",0),u("Decline",1428,36,500,"#fff",174),u("Accept",1428,36,500,"#fff",546)}else{let M=Math.floor(S-D);u("(216) 555-0117",262,40,500,"#d6deea"),u("Voicemail Assistant",350,66,500),u(`Answered   ${Math.floor(M/60)}:${String(M%60).padStart(2,"0")}`,420,42,500,"#86e5a8"),h.fillStyle="#fff";for(let R=0;R<21;R++){let V=14+Math.abs(Math.sin(S*5+R*.9)*Math.sin(S*2.3+R*.5))*(100+A*220)*Math.sin((R+1)/22*Math.PI);h.beginPath(),h.roundRect(82+R*27,800-V/2,13,V,6.5),h.fill()}x(360,1330,"#eb3b30",Math.PI*.75)}h.fillStyle="#ffffffcc",h.beginPath(),h.roundRect(240,1548,240,9,5),h.fill(),c.needsUpdate=!0};return t.userData={show:G,list:g,x:h,tex:c,half:.0788*n},t}function Cx(i){let e=new lt,t=e.userData.wheels=[],n=cr(i),o=(f,l)=>new Dt({color:f,envMap:n,...l}),s={paint:o("#e9ebee",{roughness:.32,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.8}),trim:o("#101114",{roughness:.3,clearcoat:.6}),glass:o("#07090c",{roughness:.03,clearcoat:1}),chrome:o("#c9ccd1",{metalness:1,roughness:.12}),head:o("#fff",{emissive:"#fff",emissiveIntensity:1}),tail:o("#a30808",{emissive:"#ff1a1a",emissiveIntensity:1}),signal:o("#c8600c",{roughness:.3}),tire:o("#0c0c0d",{roughness:.8}),rim:o("#b4b7bd",{metalness:1,roughness:.25}),seat:o("#131416",{roughness:.6}),black:o("#08080a",{roughness:.55})};e.userData.paint=s.paint;let r=f=>{f.updateMatrixWorld(!0);let l=[];f.traverse(d=>d.isMesh&&(d.material===s.tire||d.material===s.rim)&&l.push(d));for(let d of l){let _=d.geometry.index?d.geometry.toNonIndexed():d.geometry,U=_.attributes.position,w=_.attributes.normal,u=new ze().getNormalMatrix(d.matrixWorld),x=new F,W=[[],[],[],[]],P=[[],[],[],[]];for(let D=0;D<U.count;D+=3){let H=[0,1,2].map(G=>new F().fromBufferAttribute(U,D+G).applyMatrix4(d.matrixWorld)),g=(H[0].x>0?1:0)+(H[0].z>0?2:0);H.forEach((G,b)=>{W[g].push(G.x,G.y,G.z),x.fromBufferAttribute(w,D+b).applyMatrix3(u).normalize(),P[g].push(x.x,x.y,x.z)})}W.forEach((D,H)=>{if(!D.length)return;let g=new Et;g.setAttribute("position",new Ut(D,3)),g.setAttribute("normal",new Ut(P[H],3)),g.computeBoundingBox(),t[H]??=(()=>{let S=new lt;return S.name="wheel",g.boundingBox.getCenter(S.position),e.add(S),S})();let G=t[H].position;g.translate(-G.x,-G.y,-G.z);let b=new ot(g,d.material);b.castShadow=!0,t[H].add(b)}),d.removeFromParent()}};eo.push(new Promise(f=>new Di().setMeshoptDecoder(O0).parse(Uint8Array.from(Dl).buffer,"",l=>{l.scene.traverse(d=>{if(d.isMesh){let _=(d.name+" "+(d.parent?.name||"")).match(/C_([a-z]+)/);d.material=s[_?.[1]]||s.black,d.castShadow=!0}}),r(l.scene),e.add(l.scene),f()})));let a;eo.push(new Promise(f=>a=f));let p=new Vi().load(Sl,()=>a());p.colorSpace=_t,p.anisotropy=16;let h=o("#fff",{map:p,roughness:.4,envMapIntensity:.35}),c=(f,l,d,_)=>{let U=new ot(new hn(.5,.25),h);U.position.set(0,f,l),U.rotation.set(d,_?Math.PI:0,0,"YXZ"),e.add(U)};return c(.4,2.475,-.14),c(.42,1.985*-1,-.1,!0),e}function vl(i){let e=new lt,t=Cx(i);t.name="car",t.scale.setScalar(.72),t.position.set(.3,-1.02,.5),t.rotation.y=-.62,e.add(t);let n=to(i,Xl);return n.name="ad",n.scale.setScalar(.98),n.position.set(-.62,.4,-.95),n.rotation.y=.3,e.add(n),e.userData={tick:o=>n.userData.list(o)},e}var Tl="/home/laptop-E7LWWMMM.glb";var El=new Uint8Array(await(await fetch(Tl)).arrayBuffer());var Fl="/home/headset-VFYWCABI.glb";var Ml=new Uint8Array(await(await fetch(Fl)).arrayBuffer());var Cl="/home/calendar-IHF4RLDJ.glb";var Bl=new Uint8Array(await(await fetch(Cl)).arrayBuffer());var Rl="/home/roof-A36OFBTV.jpg";var $l="/home/clip-I3QNWNG5.jpg";var Qn="#111418",W0="#5b626c",$p='"Phone UI", Arial, sans-serif',Ll=i=>Object.assign(new Image,{src:i}),Si=Ll(Rl),Ko=Ll($l),Nl=[],Vl=()=>Promise.all([...Nl,...eo,Si.decode(),Ko.decode(),document.fonts.load(`600 40px ${$p}`)]),pn=(i,e,t)=>new Dt({color:e,envMap:cr(i),...t}),no=i=>pn(i,"#b9bdc4",{metalness:1,roughness:.26}),Zo=i=>pn(i,"#2b2d31",{metalness:1,roughness:.3}),kl=i=>pn(i,"#030304",{roughness:.05,clearcoat:1}),fr=(i,e)=>{let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d"),o=new ii(t);o.colorSpace=_t,o.anisotropy=16;let s="";return{...zl(n),x:n,tex:o,w:i,h:e,paint(r,a){r+=document.fonts.status+Si.complete+Ko.complete,r!==s&&(s=r,a(),o.needsUpdate=!0)}}},zl=i=>({box:(e,t,n,o,s,r=0)=>{i.fillStyle=e,i.beginPath(),i.roundRect(t,n,o,s,r),i.fill()},say:(e,t,n,o,s=Qn,r=600,a="left")=>{i.font=`${r} ${o}px ${$p}`,i.fillStyle=s,i.textAlign=a,i.fillText(e,t,n)},cover:(e,t,n,o,s,r=0)=>{if(!e.complete||!e.naturalWidth)return;let a=Math.max(o/e.naturalWidth,s/e.naturalHeight),p=o/a,h=s/a;i.save(),i.beginPath(),i.roundRect(t,n,o,s,r),i.clip(),i.drawImage(e,(e.naturalWidth-p)/2,(e.naturalHeight-h)/2,p,h,t,n,o,s),i.restore()},tick:(e,t,n,o=1)=>{i.fillStyle="#1f9d55",i.beginPath(),i.arc(e,t,n*o,0,7),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.22,i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(e-n*.42,t),i.lineTo(e-n*.1,t+n*.34),i.lineTo(e+n*.46,t-n*.34),i.stroke()}}),Ql=(i,e,t=1)=>pn(i,"#000",{roughness:.08,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.4,emissive:"#fff",emissiveMap:e,emissiveIntensity:t}),Bp=(i,e,t,n,o)=>Nl.push(new Promise(s=>new Di().setMeshoptDecoder(O0).parse(Uint8Array.from(e).buffer,"",r=>{r.scene.traverse(a=>{a.isMesh&&(a.material=t[a.name.replace("C_","")]||t.other,a.castShadow=!0)}),r.scene.scale.setScalar(n),r.scene.position.set(...o),i.add(r.scene),s()}))),Rp=(i,e,t,n,o,s,r=Zo(i),a=.07)=>{let p=new lt,h=(w,u,x)=>{let W=new ot(w,u);return W.position.z=x,W.castShadow=!0,p.add(W),W},c=new Bs(pr(e-.03,t-.03,n),{depth:a,bevelSize:.015,bevelThickness:.015,bevelSegments:4,curveSegments:20});h(c,r,-a-.015),h(new xi(pr(e-.02,t-.02,n),20),kl(i),.002);let f=e-o*2,l=t-o*2,d=new xi(pr(f,l,Math.max(.01,n-o*.6)),20),_=d.attributes.position,U=d.attributes.uv;for(let w=0;w<_.count;w++)U.setXY(w,_.getX(w)/f+.5,_.getY(w)/l+.5);return h(d,Ql(i,s.tex),.006),p},Il=i=>(i.tex.flipY=!1,i.tex),lr=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),ql={voicemail(i){let e=to(i);return e.userData.tick=t=>e.userData.show("live",t,.5),e},monster(i){return vl(i)},website(i){let e=new lt,t=fr(1280,800),{x:n,box:o,say:s,cover:r}=t;Bp(e,El,{alu:no(i),pad:no(i),bezel:kl(i),key:pn(i,"#101114",{roughness:.5}),well:pn(i,"#0a0a0c",{roughness:.6}),screen:Ql(i,Il(t)),other:no(i)},8.4,[0,-1.05,.25]);let a=()=>{o("#fffbc4",0,0,1280,800),o("#0018c9",0,0,1280,120),n.font='700 50px "Times New Roman", serif',n.textAlign="center",n.fillStyle="#ffe600",n.fillText("JOES ROOFING!!! WELCOME TO OUR SITE",640,78),n.font='30px "Times New Roman", serif',n.fillStyle="#0000ee",n.fillText("Home | About | About 2 | Services | Links | Gallery | More | Contact | Map | News",640,176),n.fillStyle="#111",n.font='34px "Times New Roman", serif',["we do roofs and also gutters and siding please","call us our number is at the bottom of the page"].forEach((h,c)=>n.fillText(h,640,260+c*46)),r(Si,90,370,300,220),r(Si,490,370,300,220),r(Si,890,370,300,220),n.font='700 44px "Times New Roman", serif',n.fillStyle="#d10000",n.fillText("*** CLICK HERE ***",640,690)},p=()=>{r(Si,0,0,1280,800);let h=n.createLinearGradient(0,0,1280,0);h.addColorStop(0,"#0d1a24f5"),h.addColorStop(.6,"#0d1a24b0"),h.addColorStop(1,"#0d1a2430"),n.fillStyle=h,n.fillRect(0,0,1280,800),s("Joe's Roofing",80,100,40,"#fff",700),["Roofs","Gutters","Siding"].forEach((c,f)=>s(c,860+f*135,98,30,"#fff",500)),s("A roof that",80,330,118,"#fff",700),s("stays dry.",80,450,118,"#fff",700),s("Roofs, gutters and siding",80,530,38,"#d9e3ea",500),o("#ffb52e",80,590,270,92,46),s("Call now",215,649,38,Qn,700,"center")};return e.userData.tick=h=>{let c=h%8,f=c<1.6?0:c<3.4?lr((c-1.6)/1.8):c<7.3?1:1-lr((c-7.3)/.7);t.paint(f.toFixed(3),()=>{n.clearRect(0,0,1280,800),a();let l=1280*f;l>1&&(n.save(),n.beginPath(),n.rect(0,0,l,800),n.clip(),p(),n.restore(),f<1&&o("#fff",l-5,0,10,800))})},e},marketing(i,e){let t=new lt,n=fr(810,1290),{x:o,box:s,say:r,cover:a}=n,p=Rp(i,1.62,2.5,.07,.05,n,Zo(i),.16);p.position.y=.1,t.add(p);let h=new ot(new Eo(.62,.64,.06,64),Zo(i));h.position.set(0,-1.3,-.08);let c=new ot(new Wn(.5,.2,.12),Zo(i));c.position.set(0,-1.2,-.08),h.castShadow=c.castShadow=!0,t.add(h,c);let f=e?e.map(l=>[l[0],l[1],l[2],l[3],l[4]?Ko:Si,l[5]]):[["Joe's Roofing",["Leak?","We come","today."],"Roofs, gutters and siding","Call now",Si,"#ffb52e"],["Main Street Garage",["Brakes","grinding?"],"Bring it in this week","Book now",Ko,"#ff5b4a"]];return t.userData.tick=l=>{let d=l%10,_=d<5?0:1,U=d%5,w=lr(U/.7),u=1+U*.015;n.paint(_+"|"+Math.floor(U*30),()=>{let x=(W,P)=>{let[D,H,g,G,b,S]=W;o.save(),o.translate(0,P),a(b,-405*(u-1),-645*(u-1),810*u,1290*u);let A=o.createLinearGradient(0,0,0,1290);A.addColorStop(0,"#0b1016a0"),A.addColorStop(.35,"#0b101650"),A.addColorStop(1,"#0b1016f5"),o.fillStyle=A,o.fillRect(0,0,810,1290),r(D,60,110,46,"#fff",700),H.forEach((C,v)=>r(C,56,1010-(H.length-v)*128+40,136,"#fff",700)),r(g,60,1e3,42,"#e7ecf1",500),s(S,60,1060,690,140,70),r(G,405,1150,58,Qn,700,"center"),o.restore()};w<1&&x(f[1-_],-1290*w),x(f[_],1290*(1-w))})},t},callready(i){let e=new lt,t=fr(1320,900),{x:n,box:o,say:s,tick:r}=t,a=Rp(i,2.75,1.9,.1,.07,t);return a.position.set(-.1,.28,-.45),a.rotation.x=-.12,e.add(a),Bp(e,Ml,{plast:pn(i,"#17181b",{roughness:.38,clearcoat:.4}),hal:no(i),acc:pn(i,"#1e5aa8",{metalness:.6,roughness:.25,clearcoat:1}),leather:pn(i,"#0f1012",{roughness:.55}),mesh:pn(i,"#060607",{roughness:.9}),other:Zo(i)},7.6,[.78,-1.36,.62]),e.userData.tick=p=>{let h=p%9;t.paint(Math.floor(h*24),()=>{o("#f6f7f9",0,0,1320,900),o("#1e5aa8",0,0,1320,110),s("CallReady",60,74,48,"#fff",700),s("Interview practice",1260,72,36,"#dbe7f7",500,"right"),s("Question",60,190,34,W0,500),s("Why do you want to work",60,262,66,Qn,700),s("in a call center?",60,336,66,Qn,700),o("#fff",60,390,780,200,28),s(h<5?"Listening to your answer":"Your answer",100,446,34,h<5?"#c4362b":W0,600);for(let f=0;f<34;f++){let l=h<5?10+Math.abs(Math.sin(p*6+f*.8)*Math.sin(p*2.1+f*.43))*84:10+Math.abs(Math.sin(f*1.7)*Math.sin(f*.6))*70;o(h<5?"#1e5aa8":"#a9bfdc",100+f*21,520-l/2,11,l,5)}let c=lr((h-5.2)/.5);c>0&&(n.globalAlpha=c,o("#e3f5ea",60,620+(1-c)*40,780,220,28),r(122,690+(1-c)*40,30),s("Strong start",176,706+(1-c)*40,46,Qn,700),s("Add one real example",100,772+(1-c)*40,38,W0,500),n.globalAlpha=1)})},e},setter(i){let e=new lt,t=fr(1200,924),{box:n,say:o}=t;Bp(e,Bl,{cover:pn(i,"#0f5c3c",{roughness:.4,clearcoat:.5}),paper:pn(i,"#f3f1ec",{roughness:.85,envMapIntensity:.5}),wire:no(i),screen:pn(i,"#fff",{map:Il(t),roughness:.8,envMapIntensity:.55}),other:Zo(i)},9.6,[-.42,-1.34,.1]);let s=to(i),r=zl(s.userData.x),a=s.userData.x;s.scale.setScalar(.78),s.position.set(1.02,-.24,.62),s.rotation.set(-.08,-.22,0),e.add(s);let p="";return e.userData.tick=h=>{let c=h%8,f=c>4.4,l=lr((c-4.6)/.4);t.paint(l.toFixed(2),()=>{n("#fbfaf7",0,0,1200,924),n("#127a50",0,0,1200,170),o("December 2026",60,112,72,"#fff",700),["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].forEach((_,U)=>o(_,60+U*158,226,32,W0,600));for(let _=1;_<=31;_++){let U=_+1,w=44+U%7*158,u=246+Math.floor(U/7)*134;n(_===23&&l?`rgba(18,122,80,${l})`:"#eeece6",w,u,148,124,14),o(String(_),w+16,u+44,36,_===23&&l>.5?"#fff":Qn,600),_===23&&l>.5&&(o("Robert",w+16,u+80,30,"#fff",700),o("2:00 PM",w+16,u+110,26,"#fff",500))}});let d=f+"|"+Math.floor(c*20)+document.fonts.status;if(d!==p){if(p=d,r.box(f?"#0f5c3c":"#0c1512",0,0,720,1583),r.say("9:41",128,82,38,"#fff",600,"center"),r.box("#000",262,36,196,58,29),r.say(f?"Appointment set":"Ringing",360,300,56,f?"#fff":"#86e5a8",600,"center"),f)r.tick(360,560,130,Math.max(.05,l));else{for(let _=0;_<2;_++){let U=(h*.7+_*.5)%1;a.strokeStyle=`rgba(134,229,168,${.7*(1-U)})`,a.lineWidth=8,a.beginPath(),a.arc(360,560,130+U*110,0,7),a.stroke()}r.box("#1c7f55",230,430,260,260,130),r.say("R",360,608,130,"#fff",600,"center")}r.say("Robert",360,900,118,"#fff",700,"center"),r.say(f?"Wednesday, 2:00 PM":"Ohio, 2:14 PM his time",360,980,48,"#dcebe3",500,"center"),r.box("#ffffff1f",50,1080,620,150,36),r.say("Asked about benefits",360,1172,50,"#fff",500,"center"),r.box(f?"#fff":"#eb3b30",120,1320,480,140,70),r.say(f?"Next lead":"End call",360,1408,52,f?Qn:"#fff",700,"center"),s.userData.tex.needsUpdate=!0}},e},video(i){let e=new lt,t=fr(1440,860),{x:n,box:o,say:s,cover:r}=t,a=Rp(i,3.1,1.86,.06,.045,t,no(i));a.position.y=.36,e.add(a);let p=(f,l,d)=>{let _=new ot(f,no(i));_.position.set(0,l,d),_.castShadow=!0,e.add(_)};p(new Wn(.5,.95,.07),-.85,-.2),p(new Eo(.62,.63,.045,64),-1.31,-.05);let h=["Three","things","to check","before winter"],c=[0,.2,.46,.7,1];return e.userData.tick=f=>{let l=f%6/6;t.paint(Math.floor(l*160),()=>{o("#141518",0,0,1440,860);let d=1+l*.06,_=Math.min(3,Math.floor(l*4));n.save(),n.beginPath(),n.roundRect(30,30,960,540,14),n.clip(),r(Ko,510-480*d,300-270*d,960*d,540*d),n.restore(),n.font=`700 54px ${$p}`;let U=h.map(x=>n.measureText(x+" ").width),u=510-U.reduce((x,W)=>x+W,0)/2;h.forEach((x,W)=>{W===_&&o("#ffd21f",u-12,446,U[W]+8,82,14),s(x,u,505,54,W===_?Qn:"#fff",700),u+=U[W]}),o("#1f2126",1020,30,390,540,14),s("Your edit",1050,92,40,"#fff",700),[["Captions",1],["Clean cuts",1],["Sound leveled",1],["Ready to post",l>.75]].forEach(([x,W],P)=>{let D=160+P*96;o("#2b2e35",1050,D-34,330,78,16),s(x,1074,D+17,34,"#fff",500),W&&t.tick(1346,D+5,20)}),[["#7a2f8f",606,92],["#1f8a6d",710,56],["#ffd21f",778,48]].forEach(([x,W,P],D)=>c.slice(0,4).forEach((H,g)=>{let G=30+H*1380,b=(c[g+1]-H)*1380-8;if(o(x,G,W,b,P,10),!D)for(let S=0;S<Math.floor(b/124);S++)r(Ko,G+8+S*124,W+8,116,76,6);if(D===1)for(let S=0;S<b/12-2;S++){let A=6+Math.abs(Math.sin(S*1.3+g)*Math.sin(S*.37))*36;o("#c8f3e4",G+10+S*12,W+28-A/2,6,A,3)}D===2&&s(h[g],G+14,W+35,30,Qn,600)})),o("#fff",30+l*1380-3,590,6,250,3)})},e}};var Jo=i=>`https://usapre.com/?tool=${i}#counter`,es=[{id:"voicemail",name:"Voicemail Assistant",who:"Trades, repair shops and local service businesses",line:"Answers the calls you miss, takes the message and books the visit.",price:"$79 a month",fee:"+ $399 one-time setup",cta:"Buy now",href:"https://buy.stripe.com/bJefZj1zla08eQKaMTbII00",color:"#d93a25",on:"#fff",job:"I miss calls while I work"},{id:"monster",name:"Marketplace Car Lister",who:"Car dealerships",line:"Snap the car, type the miles, and the ad is ready to post.",price:"$19 a month per person",fee:"",cta:"Let's set it up",href:Jo("monster"),color:"#f5922a",on:"#10192b",job:"Listing every car takes too long"},{id:"website",name:"Website Redesigner",who:"Businesses with a website that could look better",line:"Got a good website? We make it better. Got a bad one? We fix it up.",price:"Ask for a price",fee:"",cta:"Talk to us about your website",href:Jo("website"),color:"#0b7285",on:"#fff",job:"My website needs an upgrade"},{id:"marketing",name:"Marketing",who:"Businesses that want more customers",line:"Tell us what you sell and we help you get it in front of people.",price:"Ask for a price",fee:"",cta:"Contact us now",href:Jo("marketing"),color:"#b02a6b",on:"#fff",job:"I want to run ads"},{id:"callready",name:"CallReady",who:"Arabic speakers going for call center jobs",line:"Practice the English interview out loud, with instant feedback.",price:"$9",fee:"Pay once",cta:"Buy now",href:"https://monirmyo.gumroad.com/l/callready",color:"#1e5aa8",on:"#fff",job:"I have an interview in English"},{id:"setter",name:"Appointment Setter",who:"Insurance agents and agencies",line:"Dials your leads for you and shows who it is while it rings.",price:"Coming soon",fee:"",cta:"Tell me when it's ready",href:Jo("setter"),color:"#127a50",on:"#fff",job:"I spend my day dialing"},{id:"video",name:"Video Editing Tool",who:"Businesses and creators who post video",line:"Upload your video and get it back edited, captioned and ready to post.",price:"Coming soon",fee:"",cta:"Tell me when it's ready",href:Jo("video"),color:"#7a2f8f",on:"#fff",job:"My videos never get edited"}];var vO=matchMedia("(prefers-reduced-motion:reduce)").matches;var TO=Jo("");var Nx={intro:["#eef0ea","#ccd5ca"],voicemail:["#e3ebe2","#b9cabb",3.5,-.38],monster:["#efe9dd","#d3c5ab",5.6,-.42],website:["#e2eaec","#b7c9ce",4.7,-.42],marketing:["#f1e5de","#d9bcab",3.75,-.4],callready:["#e4e9f0","#bcc8d8",4.5,-.3],setter:["#e8ebdc","#c4cba6",4.5,-.3],video:["#ebe6ea","#c8bcc8",4.7,-.34]},Vx=[{id:"intro"},...es],H0=()=>new Promise(i=>kx(i)),kx=i=>window.requestIdleCallback?requestIdleCallback(i,{timeout:120}):setTimeout(i,8);async function $O(i){let{stage:e,P:t,still:n}=i,o=document.querySelector("#gl"),s=1,r=1,a;try{a=new w0({canvas:o,antialias:!0,alpha:!!i.stills})}catch{return}let p=await new FontFace("Phone UI",`url(${gl})`,{weight:"100 900",display:"swap"}).load().catch(()=>0);p&&document.fonts.add(p),a.setPixelRatio(Math.min(devicePixelRatio,1.75)),a.toneMapping=zs,a.shadowMap.enabled=!0,a.shadowMap.type=qi,a.autoClear=!1;let h=new ti,c=new At(24,1,.1,100),f=new Hi(a);h.environment=f.fromScene(new x0,.04).texture,h.environmentIntensity=.6;let l=new Qi("#fff3df",2);l.position.set(-4,7.5,5),l.castShadow=!0,l.shadow.mapSize.setScalar(innerWidth<800?1024:2048),l.shadow.radius=7,l.shadow.normalBias=.03,Object.assign(l.shadow.camera,{left:-7,right:7,top:6,bottom:-4,far:24}),h.add(l);let d=(ee,B,te)=>{let he=document.createElement("canvas");he.width=ee,he.height=B,te(he.getContext("2d"),ee,B);let _e=new ii(he);return _e.colorSpace=_t,_e},_=d(256,256,ee=>{let B=ee.createRadialGradient(128,128,0,128,128,128);B.addColorStop(0,"#0c1a14b0"),B.addColorStop(.45,"#0c1a1450"),B.addColorStop(1,"#0c1a1400"),ee.fillStyle=B,ee.fillRect(0,0,256,256)}),U=d(256,256,ee=>{ee.fillStyle="#000",ee.fillRect(0,0,256,256);let B=ee.createRadialGradient(128,128,40,128,128,128);B.addColorStop(0,"#d2d2d2"),B.addColorStop(1,"#000"),ee.fillStyle=B,ee.fillRect(0,0,256,256)});U.colorSpace=Dn;let w=new ot(new hn(40,40),new Rs({color:"#16241c",opacity:.2}));w.rotation.x=-Math.PI/2,w.position.y=.004,w.receiveShadow=!0,w.renderOrder=3,h.add(w);let u=ee=>ee==="voicemail"?to(a):ql[ee](a,ee==="marketing"&&[["Your business",["Your ad","goes","here."],"Seen by people near you","Contact us",1,"#ffffff"],["Your business",["More","calls."],"More bookings. More sales.","Contact us",0,"#ffffff"]]),x={},W=[];for(let ee of es)x[ee.id]=u(ee.id),await H0();let P=(ee,B)=>{let te=x[ee].userData;if(ee==="voicemail"){let he=B%9;return te.show(he<4?"ring":"live",B,.5),he<4&&!n&&he%2<1.1?Math.sin(B*58)*.022:0}return te.tick?.(B),0},D=ee=>{let B=new Map;ee.traverse(he=>{B.set(he,he.userData),he.userData={}});let te=ee.clone(!0);return B.forEach((he,_e)=>_e.userData=he),te},H=(ee,B,te,he,_e,ae,Xe=x[B])=>{let Ve=new lt,Se=new lt,Ce=new Vt,Le=new F,Y=new F,se=D(Xe);se.position.set(0,0,0),se.rotation.set(0,0,0),se.traverse(be=>{be.isMesh&&(be.castShadow=!0)}),Se.add(se),Se.updateMatrixWorld(!0),Ce.setFromObject(se),Ce.getSize(Y),Ce.getCenter(Le),se.position.set(-Le.x,-Ce.min.y,-Le.z);let re=te/Math.max(Y.x,Y.y);Se.scale.setScalar(re),Ve.add(Se);let We=new lt,pe=Se.clone(!0);pe.traverse(be=>be.castShadow=!1),We.add(pe),We.scale.y=-1,Ve.add(We);let Fe=new ot(new hn(1,1),new jt({map:_,transparent:!0,depthWrite:!1,toneMapped:!1}));Fe.rotation.x=-Math.PI/2,Fe.position.y=.006,Fe.scale.set(Y.x*re*1.45,Math.max(Y.z*re*1.7,.9),1),Fe.renderOrder=2,Ve.add(Fe),Ve.position.set(he,0,_e),Ve.rotation.y=ae,ee.add(Ve),Ve.userData={id:B,ry:ae,inner:Se,copy:pe},(ee.userData.list??=[]).push(Ve)},g=()=>{[s,r]=i.size(),a.setSize(s,r,!1),c.aspect=s/r,c.updateProjectionMatrix()};g(),addEventListener("resize",g),await Vl();for(let ee of es)P(ee.id,6.2),await H0();for(let ee of Vx){await H0();let B=new lt,[te,he,_e,ae]=Nx[ee.id];B.visible=!1,h.add(B),W.push(B),B.userData.bg=d(4,512,(Ve,Se,Ce)=>{let Le=Ve.createLinearGradient(0,0,0,Ce);Le.addColorStop(0,te),Le.addColorStop(.5,te),Le.addColorStop(.78,he),Le.addColorStop(1,te),Ve.fillStyle=Le,Ve.fillRect(0,0,Se,Ce)});let Xe=new ot(new hn(17,17),new jt({color:he,alphaMap:U,transparent:!0,depthWrite:!1,toneMapped:!1}));if(Xe.rotation.x=-Math.PI/2,Xe.renderOrder=1,B.add(Xe),ee.id!=="intro"){H(B,ee.id,_e,0,0,ae);continue}H(B,"marketing",3.3,1.3,-1.5,-.3),H(B,"video",2.9,-.95,-1.3,.1),H(B,"website",2.05,-1.65,.3,.42),H(B,"monster",1.95,.72,-.05,-.18,x.monster.getObjectByName("ad")),H(B,"voicemail",1.75,-.42,.85,.2),H(B,"callready",1.5,1.95,.35,-.45)}for(let ee of W){ee.visible=!0,ee.updateMatrixWorld(!0);let B=new Vt;ee.userData.list.forEach(_e=>{_e.rotation.y=_e.userData.ry,_e.updateMatrixWorld(!0),B.expandByObject(_e.userData.inner,!0)});let te=B.getSize(new F),he=B.getCenter(new F);ee.userData.w=te.x*1.04,ee.userData.h=te.y,ee.userData.d=te.z,ee.userData.list.forEach(_e=>_e.position.x-=he.x),ee.visible=!1}let G=W[0],b={x:3.55,z:2.35,mid:-.25,at:1.02,v:0};H(G,"monster",2.35,0,0,0,x.monster.getObjectByName("car"));let S=G.userData.list.pop(),A=[];S.traverse(ee=>ee.name==="wheel"&&(ee.rotation.order="YXZ",A.push(ee))),G.userData.w=7.5,G.userData.h+=.35;let C=ee=>{b.v=Math.min(1.7,b.v+ee*.9);let B=b.at,te=b.v*ee,he=-b.x*Math.sin(B),_e=b.z*Math.cos(B),ae=Math.hypot(he,_e),Xe=-b.x*b.z/ae**3;b.at=(B+te/ae)%(Math.PI*2),S.position.set(b.x*Math.cos(B),0,b.mid+b.z*Math.sin(B)),S.rotation.y=Math.atan2(he,_e);let Ve=S.userData.inner.scale.x*.72;for(let Se of A)Se.rotation.x+=te/(Se.position.y*Ve),Se.position.z>0&&(Se.rotation.y=Wi.clamp(Xe*1.5,-.5,.5))};C(0);for(let ee of W)ee.visible=!0,await a.compileAsync(ee,c,h),ee.visible=!1,await H0();if(i.stills)return i.stills({r:a,scene:h,cam:c,rooms:W,tick:P,tools:es});i.on();let v=0,M=.016,R=0,V=0,$=0,Z=0,z=!0,J=0,le=0;new IntersectionObserver(ee=>z=ee[0].isIntersecting).observe(e);let Ge=(ee,B,te,he)=>{let _e=W[ee];if(!_e||te<1||!_e.userData.h)return;W.forEach(pe=>pe.visible=pe===_e),h.background=_e.userData.bg;let ae=s<800,Xe=ee===0;Xe&&!n&&C(v);for(let pe of _e.userData.list){let Fe=pe.userData,be=Fe.shake||0;pe.rotation.y=Fe.ry+(n?0:Math.sin(he*.55+ee)*(Xe?.03:.1))+$*(Xe?.12:.5),Fe.inner.rotation.z=be,Fe.copy.rotation.z=be}let Ve=_e.userData,Se=ae?78:104,Ce=ae?t[ee].firstElementChild.offsetTop-14:r-128,Le=Math.max(.12,(Ce-Se)/r)*.9,Y=ae?.84:.47,se=.4251,re=Math.max(Ve.h/(Le*se),Ve.w/(Y*se*s/r))+Ve.d*.5,We=Ve.h/2;c.position.set(-$*.5,We+re*.085+Z*.4,re),c.lookAt(0,We,0),c.setViewOffset(s,r,ae?0:-s*.215,(.5-(Se+Ce)/2/r)*r,s,r),a.setScissor(B,0,te,r),a.clear(),a.render(h,c)};a.setAnimationLoop(ee=>{let B=le?Math.min(.4,(ee-le)/1e3):.016,te=v=Math.min(.05,B),{mx:he,my:_e}=i;le=ee,i.step(B);let{cur:ae,to:Xe,p:Ve,dir:Se}=i;if(M=M*.85+B*.15,z&&W.length&&ee-R>700&&M>.03&&V<3&&(V++,R=ee,a.setPixelRatio([0,1,.75,.6][V]),V>1&&(l.castShadow=!1),g()),!z||!W.length)return;J++;let Ce=n?6.2:ee/1e3;$=Wi.damp($,n||s<800?0:he,3,te),Z=Wi.damp(Z,n||s<800?0:_e,3,te);let Le=[ae,Xe].filter(se=>se!==null);if(es.forEach((se,re)=>{if(Le.includes(re+1)||Le.includes(0)&&(J+re)%5===0){let We=P(se.id,Ce);W.forEach(pe=>pe.userData.list.forEach(Fe=>{Fe.userData.id===se.id&&(Fe.userData.shake=We)}))}}),a.setScissorTest(!0),J===2&&document.body.classList.add("ready"),Xe===null)return Ge(ae,0,s,Ce);let Y=Math.round(Se>0?s*(1-Ve):s*Ve);Ge(Se>0?ae:Xe,0,Y,Ce),a.shadowMap.needsUpdate=!0,Ge(Se>0?Xe:ae,Y,s-Y,Ce)})}export{$O as start};
