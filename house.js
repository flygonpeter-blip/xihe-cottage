var I0=0,hd=1,P0=2;var Yr=1,L0=2,aa=3,Cs=0,Gn=1,Pn=2,ss=0,Or=1,Rc=2,ud=3,dd=4,D0=5;var sr=100,U0=101,N0=102,F0=103,O0=104,B0=200,k0=201,z0=202,V0=203,$l=204,Kl=205,G0=206,H0=207,W0=208,X0=209,q0=210,Y0=211,Z0=212,j0=213,J0=214,Ql=0,tf=1,ef=2,Br=3,nf=4,sf=5,rf=6,of=7,pd=0,$0=1,K0=2,ki=0,md=1,gd=2,xd=3,_d=4,yd=5,vd=6,Md=7,td="attached",Q0="detached",Sd=300,lr=301,Zr=302,Nf=303,Ff=304,Ic=306,af=1e3,Ki=1001,cf=1002,Je=1003,tm=1004;var Pc=1005;var _n=1006,Of=1007;var fr=1008;var Jn=1009,bd=1010,wd=1011,ca=1012,Bf=1013,zi=1014,xi=1015,rs=1016,kf=1017,zf=1018,la=1020,Td=35902,Ad=35899,Ed=1021,Cd=1022,_i=1023,Qi=1026,hr=1027,Vf=1028,Gf=1029,jr=1030,Hf=1031;var Wf=1033,Lc=33776,Dc=33777,Uc=33778,Nc=33779,Xf=35840,qf=35841,Yf=35842,Zf=35843,jf=36196,Jf=37492,$f=37496,Kf=37488,Qf=37489,th=37490,eh=37491,nh=37808,ih=37809,sh=37810,rh=37811,oh=37812,ah=37813,ch=37814,lh=37815,fh=37816,hh=37817,uh=37818,dh=37819,ph=37820,mh=37821,gh=36492,xh=36494,_h=36495,yh=36283,vh=36284,Mh=36285,Sh=36286,em=2200,nm=2201,im=2202,Ja=2300,lf=2301,Jl=2302,ed=2303,Ur=2400,Nr=2401,$a=2402,bh=2500,sm=2501;var rm=3200;var Rd=0,om=1,Ns="",qe="srgb",kr="srgb-linear",Ka="linear",Se="srgb";var Dr=7680;var nd=519,am=512,cm=513,lm=514,wh=515,fm=516,hm=517,Th=518,um=519,ff=35044,Id=35048;var Pd="300 es",Fi=2e3,qo=2001;function Jg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dm(){let i=Qa("canvas");return i.style.display="block",i}var Yp={},Yo=null;function tc(...i){let t="THREE."+i.shift();Yo?Yo("log",t,...i):console.log(t,...i)}function pm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=pm(i);let t="THREE."+i.shift();if(Yo)Yo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=pm(i);let t="THREE."+i.shift();if(Yo)Yo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ec(...i){let t=i.join(" ");t in Yp||(Yp[t]=!0,Qt(...i))}function mm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gm={[Ql]:tf,[ef]:rf,[nf]:of,[Br]:sf,[tf]:Ql,[rf]:ef,[of]:nf,[sf]:Br},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zp=1234567,qa=Math.PI/180,Zo=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Ld(i,t){return(i%t+t)%t}function Kg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ya(i,t,e){return(1-e)*i+e*t}function tx(i,t,e,n){return Ya(i,t,1-Math.exp(-e*n))}function ex(i,t=1){return t-Math.abs(Ld(i,t*2)-t)}function nx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ix(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rx(i,t){return i+Math.random()*(t-i)}function ox(i){return i*(.5-Math.random())}function ax(i){i!==void 0&&(Zp=i);let t=Zp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cx(i){return i*qa}function lx(i){return i*Zo}function fx(i){return(i&i-1)===0&&i!==0}function hx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ux(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),f=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*f,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*f,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*f,a*c);break;case"XZX":i.set(a*f,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*f,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*f,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bt={DEG2RAD:qa,RAD2DEG:Zo,generateUUID:Ti,clamp:le,euclideanModulo:Ld,mapLinear:Kg,inverseLerp:Qg,lerp:Ya,damp:tx,pingpong:ex,smoothstep:nx,smootherstep:ix,randInt:sx,randFloat:rx,randFloatSpread:ox,seededRandom:ax,degToRad:cx,radToDeg:lx,isPowerOfTwo:fx,ceilPowerOfTwo:hx,floorPowerOfTwo:ux,setQuaternionFromProperEuler:dx,normalize:we,denormalize:Ni},Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],b=r[o+3];if(d!==b||l!==u||c!==p||f!==g){let m=l*u+c*p+f*g+d*b;m<0&&(u=-u,p=-p,g=-g,b=-b,m=-m);let h=1-a;if(m<.9995){let x=Math.acos(m),v=Math.sin(x);h=Math.sin(h*x)/v,a=Math.sin(a*x)/v,l=l*h+u*a,c=c*h+p*a,f=f*h+g*a,d=d*h+b*a}else{l=l*h+u*a,c=c*h+p*a,f=f*h+g*a,d=d*h+b*a;let x=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=x,c*=x,f*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+f*d+l*p-c*u,t[e+1]=l*g+f*u+c*d-a*p,t[e+2]=c*g+f*p+a*u-l*d,t[e+3]=f*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"YZX":this._x=u*f*d+c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d-u*p*g;break;case"XZY":this._x=u*f*d-c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d+u*p*g;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*f,this.y=n+l*f+a*c-r*d,this.z=s+l*d+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Au.copy(this).projectOnVector(t),this.sub(Au)}reflect(t){return this.sub(Au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Au=new H,jp=new Be,oe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],d=n[7],u=n[2],p=n[5],g=n[8],b=s[0],m=s[3],h=s[6],x=s[1],v=s[4],y=s[7],S=s[2],E=s[5],C=s[8];return r[0]=o*b+a*x+l*S,r[3]=o*m+a*v+l*E,r[6]=o*h+a*y+l*C,r[1]=c*b+f*x+d*S,r[4]=c*m+f*v+d*E,r[7]=c*h+f*y+d*C,r[2]=u*b+p*x+g*S,r[5]=u*m+p*v+g*E,r[8]=u*h+p*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=f*o-a*c,u=a*l-f*r,p=c*r-o*l,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=d*b,t[1]=(s*c-f*n)*b,t[2]=(a*n-s*o)*b,t[3]=u*b,t[4]=(f*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=p*b,t[7]=(n*l-c*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Eu.makeScale(t,e)),this}rotate(t){return this.premultiply(Eu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Eu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eu=new oe,Jp=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function px(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Xo(s.r),s.g=Xo(s.g),s.b=Xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ec("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ec("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Ka,toXYZ:Jp,fromXYZ:$p,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Jp,fromXYZ:$p,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var ge=px();function Es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Co,hf=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Co===void 0&&(Co=Qa("canvas")),Co.width=t.width,Co.height=t.height;let s=Co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Co}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Es(e[n]/255)*255):e[n]=Es(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mx=0,jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cu(s[o].image)):r.push(Cu(s[o]))}else r=Cu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var gx=0,Ru=new H,Vn=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=_n,o=fr,a=_i,l=Jn,c=i.DEFAULT_ANISOTROPY,f=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ti(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case af:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case cf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case af:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case cf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Sd;Vn.DEFAULT_ANISOTROPY=1;var Fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],g=l[9],b=l[2],m=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(p+1)/2,S=(h+1)/2,E=(f+u)/4,C=(d+b)/4,M=(g+m)/4;return v>y&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=C/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=C/r,s=M/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-b)/x,this.z=(u-f)/x,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uf=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Vn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nc=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var df=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fe=class i{constructor(t,e,n,s,r,o,a,l,c,f,d,u,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,d,u,p,g,b,m)}set(t,e,n,s,r,o,a,l,c,f,d,u,p,g,b,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=g,h[11]=b,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ro.setFromMatrixColumn(t,0).length(),r=1/Ro.setFromMatrixColumn(t,1).length(),o=1/Ro.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*f,p=o*d,g=a*f,b=a*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-b*c,e[9]=-a*l,e[2]=b-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*f,p=l*d,g=c*f,b=c*d;e[0]=u+b*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=p*a-g,e[6]=b+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*f,p=l*d,g=c*f,b=c*d;e[0]=u-b*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*f,e[9]=b-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*f,p=o*d,g=a*f,b=a*d;e[0]=l*f,e[4]=g*c-p,e[8]=u*c+b,e[1]=l*d,e[5]=b*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,b=a*c;e[0]=l*f,e[4]=b-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=p*d+g,e[10]=u-b*d}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,b=a*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=u*d+b,e[5]=o*f,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*f,e[10]=b*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xx,t,_x)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ks.crossVectors(n,ui),Ks.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ks.crossVectors(n,ui)),Ks.normalize(),Sl.crossVectors(ui,Ks),s[0]=Ks.x,s[4]=Sl.x,s[8]=ui.x,s[1]=Ks.y,s[5]=Sl.y,s[9]=ui.y,s[2]=Ks.z,s[6]=Sl.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],d=n[5],u=n[9],p=n[13],g=n[2],b=n[6],m=n[10],h=n[14],x=n[3],v=n[7],y=n[11],S=n[15],E=s[0],C=s[4],M=s[8],_=s[12],T=s[1],w=s[5],R=s[9],N=s[13],A=s[2],F=s[6],k=s[10],G=s[14],W=s[3],U=s[7],$=s[11],at=s[15];return r[0]=o*E+a*T+l*A+c*W,r[4]=o*C+a*w+l*F+c*U,r[8]=o*M+a*R+l*k+c*$,r[12]=o*_+a*N+l*G+c*at,r[1]=f*E+d*T+u*A+p*W,r[5]=f*C+d*w+u*F+p*U,r[9]=f*M+d*R+u*k+p*$,r[13]=f*_+d*N+u*G+p*at,r[2]=g*E+b*T+m*A+h*W,r[6]=g*C+b*w+m*F+h*U,r[10]=g*M+b*R+m*k+h*$,r[14]=g*_+b*N+m*G+h*at,r[3]=x*E+v*T+y*A+S*W,r[7]=x*C+v*w+y*F+S*U,r[11]=x*M+v*R+y*k+S*$,r[15]=x*_+v*N+y*G+S*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],d=t[6],u=t[10],p=t[14],g=t[3],b=t[7],m=t[11],h=t[15],x=l*p-c*u,v=a*p-c*d,y=a*u-l*d,S=o*p-c*f,E=o*u-l*f,C=o*d-a*f;return e*(b*x-m*v+h*y)-n*(g*x-m*S+h*E)+s*(g*v-b*S+h*C)-r*(g*y-b*E+m*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=t[9],u=t[10],p=t[11],g=t[12],b=t[13],m=t[14],h=t[15],x=e*a-n*o,v=e*l-s*o,y=e*c-r*o,S=n*l-s*a,E=n*c-r*a,C=s*c-r*l,M=f*b-d*g,_=f*m-u*g,T=f*h-p*g,w=d*m-u*b,R=d*h-p*b,N=u*h-p*m,A=x*N-v*R+y*w+S*T-E*_+C*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/A;return t[0]=(a*N-l*R+c*w)*F,t[1]=(s*R-n*N-r*w)*F,t[2]=(b*C-m*E+h*S)*F,t[3]=(u*E-d*C-p*S)*F,t[4]=(l*T-o*N-c*_)*F,t[5]=(e*N-s*T+r*_)*F,t[6]=(m*y-g*C-h*v)*F,t[7]=(f*C-u*y+p*v)*F,t[8]=(o*R-a*T+c*M)*F,t[9]=(n*T-e*R-r*M)*F,t[10]=(g*E-b*y+h*x)*F,t[11]=(d*y-f*E-p*x)*F,t[12]=(a*_-o*w-l*M)*F,t[13]=(e*w-n*_+s*M)*F,t[14]=(b*v-g*S-m*x)*F,t[15]=(f*S-d*v+u*x)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,d=a+a,u=r*c,p=r*f,g=r*d,b=o*f,m=o*d,h=a*d,x=l*c,v=l*f,y=l*d,S=n.x,E=n.y,C=n.z;return s[0]=(1-(b+h))*S,s[1]=(p+y)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(u+h))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+v)*C,s[9]=(m-x)*C,s[10]=(1-(u+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ro.set(s[0],s[1],s[2]).length(),a=Ro.set(s[4],s[5],s[6]).length(),l=Ro.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,f=1/a,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=f,Li.elements[5]*=f,Li.elements[6]*=f,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,e.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Fi,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,b;if(l)g=r/(o-r),b=o*r/(o-r);else if(a===Fi)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===qo)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fi,l=!1){let c=this.elements,f=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,b;if(l)g=1/(o-r),b=o/(o-r);else if(a===Fi)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===qo)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ro=new H,Li=new fe,xx=new H(0,0,0),_x=new H(1,1,1),Ks=new H,Sl=new H,ui=new H,Kp=new fe,Qp=new Be,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qp.setFromEuler(this),this.setFromQuaternion(Qp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yx=0,t0=new H,Io=new Be,Ms=new fe,bl=new H,Fa=new H,vx=new H,Mx=new Be,e0=new H(1,0,0),n0=new H(0,1,0),i0=new H(0,0,1),s0={type:"added"},Sx={type:"removed"},Po={type:"childadded",child:null},Iu={type:"childremoved",child:null},Oe=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new rn,n=new Be,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new oe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.multiply(Io),this}rotateOnWorldAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.premultiply(Io),this}rotateX(t){return this.rotateOnAxis(e0,t)}rotateY(t){return this.rotateOnAxis(n0,t)}rotateZ(t){return this.rotateOnAxis(i0,t)}translateOnAxis(t,e){return t0.copy(t).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(e0,t)}translateY(t){return this.translateOnAxis(n0,t)}translateZ(t){return this.translateOnAxis(i0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bl.copy(t):bl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(Fa,bl,this.up):Ms.lookAt(bl,Fa,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),Io.setFromRotationMatrix(Ms),this.quaternion.premultiply(Io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(s0),Po.child=t,this.dispatchEvent(Po),Po.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sx),Iu.child=t,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(s0),Po.child=t,this.dispatchEvent(Po),Po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,t,vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,Mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new H(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},bx={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),h=this._getHandJoint(c,b);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},wl={h:0,s:0,l:0};function Pu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Ld(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pu(o,r,t+1/3),this.g=Pu(o,r,t),this.b=Pu(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=xm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}copyLinearToSRGB(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ge.workingToColorSpace(In.copy(this),t),Math.round(le(In.r*255,0,255))*65536+Math.round(le(In.g*255,0,255))*256+Math.round(le(In.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=qe){ge.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qs),this.setHSL(Qs.h+t,Qs.s+e,Qs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qs),t.getHSL(wl);let n=Ya(Qs.h,wl.h,e),s=Ya(Qs.s,wl.s,e),r=Ya(Qs.l,wl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new te;te.NAMES=xm;var ic=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new H,Ss=new H,Lu=new H,bs=new H,Lo=new H,Do=new H,r0=new H,Du=new H,Uu=new H,Nu=new H,Fu=new Fe,Ou=new Fe,Bu=new Fe,As=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),Ss.subVectors(n,e),Lu.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(Ss),l=Di.dot(Lu),c=Ss.dot(Ss),f=Ss.dot(Lu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*f)*u,g=(o*f-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(o,bs.y),l.addScaledVector(a,bs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fu.setScalar(0),Ou.setScalar(0),Bu.setScalar(0),Fu.fromBufferAttribute(t,e),Ou.fromBufferAttribute(t,n),Bu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fu,r.x),o.addScaledVector(Ou,r.y),o.addScaledVector(Bu,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),Ss.subVectors(t,e),Di.cross(Ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Di.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Lo.subVectors(s,n),Do.subVectors(r,n),Du.subVectors(t,n);let l=Lo.dot(Du),c=Do.dot(Du);if(l<=0&&c<=0)return e.copy(n);Uu.subVectors(t,s);let f=Lo.dot(Uu),d=Do.dot(Uu);if(f>=0&&d<=f)return e.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(Lo,o);Nu.subVectors(t,r);let p=Lo.dot(Nu),g=Do.dot(Nu);if(g>=0&&p<=g)return e.copy(r);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Do,a);let m=f*g-p*d;if(m<=0&&d-f>=0&&p-g>=0)return r0.subVectors(r,s),a=(d-f)/(d-f+(p-g)),e.copy(s).addScaledVector(r0,a);let h=1/(m+b+u);return o=b*h,a=u*h,e.copy(n).addScaledVector(Lo,o).addScaledVector(Do,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tl.copy(n.boundingBox)),Tl.applyMatrix4(t.matrixWorld),this.union(Tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oa),Al.subVectors(this.max,Oa),Uo.subVectors(t.a,Oa),No.subVectors(t.b,Oa),Fo.subVectors(t.c,Oa),tr.subVectors(No,Uo),er.subVectors(Fo,No),Rr.subVectors(Uo,Fo);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Rr.z,Rr.y,tr.z,0,-tr.x,er.z,0,-er.x,Rr.z,0,-Rr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Rr.y,Rr.x,0];return!ku(e,Uo,No,Fo,Al)||(e=[1,0,0,0,1,0,0,0,1],!ku(e,Uo,No,Fo,Al))?!1:(El.crossVectors(tr,er),e=[El.x,El.y,El.z],ku(e,Uo,No,Fo,Al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ws=[new H,new H,new H,new H,new H,new H,new H,new H],Ui=new H,Tl=new Oi,Uo=new H,No=new H,Fo=new H,tr=new H,er=new H,Rr=new H,Oa=new H,Al=new H,El=new H,Ir=new H;function ku(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ir.fromArray(i,r);let a=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),l=t.dot(Ir),c=e.dot(Ir),f=n.dot(Ir);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var sn=new H,Cl=new Lt,wx=0,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cl.fromBufferAttribute(this,e),Cl.applyMatrix3(t),this.setXY(e,Cl.x,Cl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ff&&(t.usage=this.usage),t}};var zr=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sc=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tx=new Oi,Ba=new H,zu=new H,es=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ba.subVectors(t,this.center);let e=Ba.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ba,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ba.copy(t.center).add(zu)),this.expandByPoint(Ba.copy(t.center).sub(zu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ax=0,wi=new fe,Vu=new Oe,Oo=new H,di=new Oi,ka=new Oi,mn=new H,De=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jg(t)?sc:zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,n){return wi.makeTranslation(t,e,n),this.applyMatrix4(wi),this}scale(t,e,n){return wi.makeScale(t,e,n),this.applyMatrix4(wi),this}lookAt(t){return Vu.lookAt(t),Vu.updateMatrix(),this.applyMatrix4(Vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ka.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(di.min,ka.min),di.expandByPoint(mn),mn.addVectors(di.max,ka.max),di.expandByPoint(mn)):(di.expandByPoint(ka.min),di.expandByPoint(ka.max))}di.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)mn.fromBufferAttribute(a,c),l&&(Oo.fromBufferAttribute(t,c),mn.add(Oo)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<n.count;M++)a[M]=new H,l[M]=new H;let c=new H,f=new H,d=new H,u=new Lt,p=new Lt,g=new Lt,b=new H,m=new H;function h(M,_,T){c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,_),d.fromBufferAttribute(n,T),u.fromBufferAttribute(r,M),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,T),f.sub(c),d.sub(c),p.sub(u),g.sub(u);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(b.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(w),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(w),a[M].add(b),a[_].add(b),a[T].add(b),l[M].add(m),l[_].add(m),l[T].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let M=0,_=x.length;M<_;++M){let T=x[M],w=T.start,R=T.count;for(let N=w,A=w+R;N<A;N+=3)h(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new H,y=new H,S=new H,E=new H;function C(M){S.fromBufferAttribute(s,M),E.copy(S);let _=a[M];v.copy(_),v.sub(S.multiplyScalar(S.dot(_))).normalize(),y.crossVectors(E,_);let w=y.dot(l[M])<0?-1:1;o.setXYZW(M,v.x,v.y,v.z,w)}for(let M=0,_=x.length;M<_;++M){let T=x[M],w=T.start,R=T.count;for(let N=w,A=w+R;N<A;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,f=new H,d=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,d=a.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?p=l[b]*a.data.stride+a.offset:p=l[b]*f;for(let h=0;h<f;h++)u[g++]=c[p++]}return new Qe(u,f,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new H,Ko=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){tc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){tc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ex=0,Rs=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Or,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Kl,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(n.blending=this.blending),this.side!==Cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$l&&(n.blendSrc=this.blendSrc),this.blendDst!==Kl&&(n.blendDst=this.blendDst),this.blendEquation!==sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qo=class extends Rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bo,za=new H,ko=new H,zo=new H,Vo=new Lt,Va=new Lt,_m=new fe,Rl=new H,Ga=new H,Il=new H,o0=new Lt,Gu=new Lt,a0=new Lt,oc=class extends Oe{constructor(t=new Qo){if(super(),this.isSprite=!0,this.type="Sprite",Bo===void 0){Bo=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rc(e,5);Bo.setIndex([0,1,2,0,2,3]),Bo.setAttribute("position",new Ko(n,3,0,!1)),Bo.setAttribute("uv",new Ko(n,2,3,!1))}this.geometry=Bo,this.material=t,this.center=new Lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ko.setFromMatrixScale(this.matrixWorld),_m.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ko.multiplyScalar(-zo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pl(Rl.set(-.5,-.5,0),zo,o,ko,s,r),Pl(Ga.set(.5,-.5,0),zo,o,ko,s,r),Pl(Il.set(.5,.5,0),zo,o,ko,s,r),o0.set(0,0),Gu.set(1,0),a0.set(1,1);let a=t.ray.intersectTriangle(Rl,Ga,Il,!1,za);if(a===null&&(Pl(Ga.set(-.5,.5,0),zo,o,ko,s,r),Gu.set(0,1),a=t.ray.intersectTriangle(Rl,Il,Ga,!1,za),a===null))return;let l=t.ray.origin.distanceTo(za);l<t.near||l>t.far||e.push({distance:l,point:za.clone(),uv:As.getInterpolation(za,Rl,Ga,Il,o0,Gu,a0,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pl(i,t,e,n,s,r){Vo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Va.x=r*Vo.x-s*Vo.y,Va.y=s*Vo.x+r*Vo.y):Va.copy(Vo),i.copy(t),i.x+=Va.x,i.y+=Va.y,i.applyMatrix4(_m)}var Ts=new H,Hu=new H,Ll=new H,nr=new H,Wu=new H,Dl=new H,Xu=new H,ta=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ts.copy(this.origin).addScaledVector(this.direction,e),Ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hu.copy(t).add(e).multiplyScalar(.5),Ll.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(Hu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ll),a=nr.dot(this.direction),l=-nr.dot(Ll),c=nr.lengthSq(),f=Math.abs(1-o*o),d,u,p,g;if(f>0)if(d=o*l-a,u=o*a-l,g=r*f,d>=0)if(u>=-g)if(u<=g){let b=1/f;d*=b,u*=b,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Hu).addScaledVector(Ll,u),p}intersectSphere(t,e){Ts.subVectors(t.center,this.origin);let n=Ts.dot(this.direction),s=Ts.dot(Ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ts)!==null}intersectTriangle(t,e,n,s,r){Wu.subVectors(e,t),Dl.subVectors(n,t),Xu.crossVectors(Wu,Dl);let o=this.direction.dot(Xu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,t);let l=a*this.direction.dot(Dl.crossVectors(nr,Dl));if(l<0)return null;let c=a*this.direction.dot(Wu.cross(nr));if(c<0||l+c>o)return null;let f=-a*nr.dot(Xu);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},c0=new fe,Pr=new ta,Ul=new es,l0=new H,Nl=new H,Fl=new H,Ol=new H,qu=new H,Bl=new H,f0=new H,kl=new H,zt=class extends Oe{constructor(t=new De,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],d=r[l];f!==0&&(qu.fromBufferAttribute(d,t),o?Bl.addScaledVector(qu,f):Bl.addScaledVector(qu.sub(e),f))}e.add(Bl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),Pr.copy(t.ray).recast(t.near),!(Ul.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Ul,l0)===null||Pr.origin.distanceToSquared(l0)>(t.far-t.near)**2))&&(c0.copy(r).invert(),Pr.copy(t.ray).applyMatrix4(c0),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],h=o[m.materialIndex],x=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,S=v;y<S;y+=3){let E=a.getX(y),C=a.getX(y+1),M=a.getX(y+2);s=zl(this,h,t,n,c,f,d,E,C,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let m=g,h=b;m<h;m+=3){let x=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=zl(this,o,t,n,c,f,d,x,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],h=o[m.materialIndex],x=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,S=v;y<S;y+=3){let E=y,C=y+1,M=y+2;s=zl(this,h,t,n,c,f,d,E,C,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=g,h=b;m<h;m+=3){let x=m,v=m+1,y=m+2;s=zl(this,o,t,n,c,f,d,x,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cx(i,t,e,n,s,r,o,a){let l;if(t.side===Gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Cs,a),l===null)return null;kl.copy(a),kl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kl);return c<e.near||c>e.far?null:{distance:c,point:kl.clone(),object:i}}function zl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Nl),i.getVertexPosition(l,Fl),i.getVertexPosition(c,Ol);let f=Cx(i,t,e,n,Nl,Fl,Ol,f0);if(f){let d=new H;As.getBarycoord(f0,Nl,Fl,Ol,d),s&&(f.uv=As.getInterpolatedAttribute(s,a,l,c,d,new Lt)),r&&(f.uv1=As.getInterpolatedAttribute(r,a,l,c,d,new Lt)),o&&(f.normal=As.getInterpolatedAttribute(o,a,l,c,d,new H),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};As.getNormal(Nl,Fl,Ol,u.normal),f.face=u,f.barycoord=d}return f}var h0=new H,u0=new Fe,d0=new Fe,Rx=new H,p0=new fe,Vl=new H,Yu=new es,m0=new fe,Zu=new ta,ac=class extends zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=td,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Oi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vl),this.boundingBox.expandByPoint(Vl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new es),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vl),this.boundingSphere.expandByPoint(Vl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yu.copy(this.boundingSphere),Yu.applyMatrix4(s),t.ray.intersectsSphere(Yu)!==!1&&(m0.copy(s).invert(),Zu.copy(t.ray).applyMatrix4(m0),!(this.boundingBox!==null&&Zu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Zu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Fe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;u0.fromBufferAttribute(s.attributes.skinIndex,t),d0.fromBufferAttribute(s.attributes.skinWeight,t),h0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=d0.getComponent(r);if(o!==0){let a=u0.getComponent(r);p0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Rx.copy(h0).applyMatrix4(p0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ea=class extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ns=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Je,f=Je,d,u){super(null,o,a,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},g0=new fe,Ix=new fe,cc=class i{constructor(t=[],e=[]){this.uuid=Ti(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new fe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ix;g0.multiplyMatrices(a,e[r]),g0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ns(e,t,t,_i,xi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Qt("Skeleton: No bone found with UUID:",r),o=new ea),this.bones.push(o),this.boneInverses.push(new fe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},rr=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Go=new fe,x0=new fe,Gl=[],_0=new Oi,Px=new fe,Ha=new zt,Wa=new es,Bi=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Go),_0.copy(t.boundingBox).applyMatrix4(Go),this.boundingBox.union(_0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Go),Wa.copy(t.boundingSphere).applyMatrix4(Go),this.boundingSphere.union(Wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(n),t.ray.intersectsSphere(Wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Go),x0.multiplyMatrices(n,Go),Ha.matrixWorld=x0,Ha.raycast(t,Gl);for(let o=0,a=Gl.length;o<a;o++){let l=Gl[o];l.instanceId=r,l.object=this,e.push(l)}Gl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(s*this.count),s,this.count,Vf,xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ju=new H,Lx=new H,Dx=new oe,ye=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ju.subVectors(n,e).cross(Lx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ju),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dx.getNormalMatrix(t),s=this.coplanarPoint(ju).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new es,Ux=new Lt(.5,.5),Hl=new H,na=class{constructor(t=new ye,e=new ye,n=new ye,s=new ye,r=new ye,o=new ye){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],g=r[8],b=r[9],m=r[10],h=r[11],x=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,p-f,h-g,S-x).normalize(),s[1].setComponents(c+o,p+f,h+g,S+x).normalize(),s[2].setComponents(c+a,p+d,h+b,S+v).normalize(),s[3].setComponents(c-a,p-d,h-b,S-v).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,p-u,h-m,S-y).normalize();else if(s[4].setComponents(c-l,p-u,h-m,S-y).normalize(),e===Fi)s[5].setComponents(c+l,p+u,h+m,S+y).normalize();else if(e===qo)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(t){Lr.center.set(0,0,0);let e=Ux.distanceTo(t.center);return Lr.radius=.7071067811865476+e,Lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hl.x=s.normal.x>0?t.max.x:t.min.x,Hl.y=s.normal.y>0?t.max.y:t.min.y,Hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lc=class extends Vn{constructor(t=[],e=lr,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Is=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},or=class extends Vn{constructor(t,e,n=zi,s,r,o,a=Je,l=Je,c,f=Qi,d=1){if(f!==Qi&&f!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pf=class extends or{constructor(t,e=zi,n=lr,s,r,o=Je,a=Je,l,c=Qi){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fc=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xe=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function g(b,m,h,x,v,y,S,E,C,M,_){let T=y/C,w=S/M,R=y/2,N=S/2,A=E/2,F=C+1,k=M+1,G=0,W=0,U=new H;for(let $=0;$<k;$++){let at=$*w-N;for(let lt=0;lt<F;lt++){let pt=lt*T-R;U[b]=pt*x,U[m]=at*v,U[h]=A,c.push(U.x,U.y,U.z),U[b]=0,U[m]=0,U[h]=E>0?1:-1,f.push(U.x,U.y,U.z),d.push(lt/C),d.push(1-$/M),G+=1}}for(let $=0;$<M;$++)for(let at=0;at<C;at++){let lt=u+at+F*$,pt=u+at+F*($+1),Ct=u+(at+1)+F*($+1),Tt=u+(at+1)+F*$;l.push(lt,pt,Tt),l.push(pt,Ct,Tt),W+=6}a.addGroup(p,W,_),p+=W,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hc=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,f=new Lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},is=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],p=[],g=0,b=[],m=n/2,h=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(p,2));function x(){let y=new H,S=new H,E=0,C=(e-t)/n;for(let M=0;M<=r;M++){let _=[],T=M/r,w=T*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,A=N*l+a,F=Math.sin(A),k=Math.cos(A);S.x=w*F,S.y=-T*n+m,S.z=w*k,d.push(S.x,S.y,S.z),y.set(F,C,k).normalize(),u.push(y.x,y.y,y.z),p.push(N,1-T),_.push(g++)}b.push(_)}for(let M=0;M<s;M++)for(let _=0;_<r;_++){let T=b[_][M],w=b[_+1][M],R=b[_+1][M+1],N=b[_][M+1];(t>0||_!==0)&&(f.push(T,w,N),E+=3),(e>0||_!==r-1)&&(f.push(w,R,N),E+=3)}c.addGroup(h,E,0),h+=E}function v(y){let S=g,E=new Lt,C=new H,M=0,_=y===!0?t:e,T=y===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,m*T,0),u.push(0,T,0),p.push(.5,.5),g++;let w=g;for(let R=0;R<=s;R++){let A=R/s*l+a,F=Math.cos(A),k=Math.sin(A);C.x=_*k,C.y=m*T,C.z=_*F,d.push(C.x,C.y,C.z),u.push(0,T,0),E.x=F*.5+.5,E.y=k*.5*T+.5,p.push(E.x,E.y),g++}for(let R=0;R<s;R++){let N=S+R,A=w+R;y===!0?f.push(A,A+1,N):f.push(A+1,A,N),M+=3}c.addGroup(h,M,y===!0?1:2),h+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mf=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new H,y=new H,S=new H;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],y),p(e[E+2],S),l(v,y,S,x)}function l(x,v,y,S){let E=S+1,C=[];for(let M=0;M<=E;M++){C[M]=[];let _=x.clone().lerp(y,M/E),T=v.clone().lerp(y,M/E),w=E-M;for(let R=0;R<=w;R++)R===0&&M===E?C[M][R]=_:C[M][R]=_.clone().lerp(T,R/w)}for(let M=0;M<E;M++)for(let _=0;_<2*(E-M)-1;_++){let T=Math.floor(_/2);_%2===0?(u(C[M][T+1]),u(C[M+1][T]),u(C[M][T])):(u(C[M][T+1]),u(C[M+1][T+1]),u(C[M+1][T]))}}function c(x){let v=new H;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function f(){let x=new H;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let y=m(x)/2/Math.PI+.5,S=h(x)/Math.PI+.5;o.push(y,1-S)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let v=o[x+0],y=o[x+2],S=o[x+4],E=Math.max(v,y,S),C=Math.min(v,y,S);E>.9&&C<.1&&(v<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,v){let y=x*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let x=new H,v=new H,y=new H,S=new H,E=new Lt,C=new Lt,M=new Lt;for(let _=0,T=0;_<r.length;_+=9,T+=6){x.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),E.set(o[T+0],o[T+1]),C.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),S.copy(x).add(v).add(y).divideScalar(3);let w=m(S);b(E,T+0,x,w),b(C,T+2,v,w),b(M,T+4,y,w)}}function b(x,v,y,S){S<0&&x.x===1&&(o[v]=x.x-1),y.x===0&&y.z===0&&(o[v]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],u=n[s+1]-f,p=(o-f)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Lt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new fe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(le(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(le(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ia=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*d+this.aX,c=u*d+p*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gf=class extends ia{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,d){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,p=(a-o)/f-(l-o)/(f+d)+(l-a)/d;u*=f,p*=f,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Wl=new H,Ju=new Dd,$u=new Dd,Ku=new Dd,Vr=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Wl.subVectors(s[0],s[1]).add(s[0]),c=Wl);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Wl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Wl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(f),p);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Ju.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,g,b,m),$u.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,g,b,m),Ku.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,g,b,m)}else this.curveType==="catmullrom"&&(Ju.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),$u.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),Ku.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return n.set(Ju.calc(l),$u.calc(l),Ku.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function y0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Nx(i,t){let e=1-i;return e*e*t}function Fx(i,t){return 2*(1-i)*i*t}function Ox(i,t){return i*i*t}function Za(i,t,e,n){return Nx(i,t)+Fx(i,e)+Ox(i,n)}function Bx(i,t){let e=1-i;return e*e*e*t}function kx(i,t){let e=1-i;return 3*e*e*i*t}function zx(i,t){return 3*(1-i)*i*i*t}function Vx(i,t){return i*i*i*t}function ja(i,t,e,n,s){return Bx(i,t)+kx(i,e)+zx(i,n)+Vx(i,s)}var uc=class extends mi{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ja(t,s.x,r.x,o.x,a.x),ja(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xf=class extends mi{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ja(t,s.x,r.x,o.x,a.x),ja(t,s.y,r.y,o.y,a.y),ja(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends mi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_f=class extends mi{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends mi{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Za(t,s.x,r.x,o.x),Za(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yf=class extends mi{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Za(t,s.x,r.x,o.x),Za(t,s.y,r.y,o.y),Za(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(y0(a,l.x,c.x,f.x,d.x),y0(a,l.y,c.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},id=Object.freeze({__proto__:null,ArcCurve:gf,CatmullRomCurve3:Vr,CubicBezierCurve:uc,CubicBezierCurve3:xf,EllipseCurve:ia,LineCurve:dc,LineCurve3:_f,QuadraticBezierCurve:pc,QuadraticBezierCurve3:yf,SplineCurve:mc}),vf=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new id[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new id[s.type]().fromJSON(s))}return this}},Gr=class extends vf{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new dc(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pc(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uc(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ia(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},sa=class extends Gr{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Gr().fromJSON(s))}return this}};function Gx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ym(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Yx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,d=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<a&&(a=p),g<l&&(l=g),p>f&&(f=p),g>d&&(d=g)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return gc(r,o,e,a,l,c,0),o}function ym(i,t,e,n,s){let r;if(s===s2(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=v0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=v0(o/n|0,i[o],i[o+1],r);return r&&ra(r,r.next)&&(_c(r),r=r.next),r}function Hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ra(e,e.next)||Ye(e.prev,e,e.next)===0)){if(_c(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gc(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Kx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wx(i,n,s,r):Hx(i)){t.push(l.i,i.i,c.i),_c(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Xx(Hr(i),t),gc(i,t,e,n,s,r,2)):o===2&&qx(i,t,e,n,s,r):gc(Hr(i),t,e,n,s,r,1);break}}}function Hx(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=f&&g.x<=u&&g.y>=d&&g.y<=p&&Xa(s,a,r,l,o,c,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,d=r.y,u=o.y,p=Math.min(a,l,c),g=Math.min(f,d,u),b=Math.max(a,l,c),m=Math.max(f,d,u),h=sd(p,g,t,e,n),x=sd(b,m,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=h&&y&&y.z<=x;){if(v.x>=p&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xa(a,f,l,d,c,u,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=b&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Xa(a,f,l,d,c,u,y.x,y.y)&&Ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=h;){if(v.x>=p&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xa(a,f,l,d,c,u,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=b&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Xa(a,f,l,d,c,u,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ra(n,s)&&Mm(n,e,e.next,s)&&xc(n,s)&&xc(s,n)&&(t.push(n.i,e.i,s.i),_c(e),_c(e.next),e=i=s),e=e.next}while(e!==i);return Hr(e)}function qx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&e2(o,a)){let l=Sm(o,a);o=Hr(o,o.next),l=Hr(l,l.next),gc(o,t,e,n,s,r,0),gc(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Yx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ym(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(t2(c))}s.sort(Zx);for(let r=0;r<s.length;r++)e=jx(s[r],e);return e}function Zx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function jx(i,t){let e=Jx(i,t);if(!e)return t;let n=Sm(e,i);return Hr(n,n.next),Hr(e,e.next)}function Jx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ra(i,e))return e;do{if(ra(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);xc(e,i)&&(d<f||d===f&&(e.x>o.x||e.x===o.x&&$x(o,e)))&&(o=e,f=d)}e=e.next}while(e!==a);return o}function $x(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function Kx(i,t,e,n){let s=i;do s.z===0&&(s.z=sd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qx(s)}function Qx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function sd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function t2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Xa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&vm(i,t,e,n,s,r,o,a)}function e2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!n2(i,t)&&(xc(i,t)&&xc(t,i)&&i2(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||ra(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ra(i,t){return i.x===t.x&&i.y===t.y}function Mm(i,t,e,n){let s=ql(Ye(i,t,e)),r=ql(Ye(i,t,n)),o=ql(Ye(e,n,i)),a=ql(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&Xl(i,e,t)||r===0&&Xl(i,n,t)||o===0&&Xl(e,i,n)||a===0&&Xl(e,t,n))}function Xl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ql(i){return i>0?1:i<0?-1:0}function n2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xc(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function i2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sm(i,t){let e=rd(i.i,i.x,i.y),n=rd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function v0(i,t,e,n){let s=rd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _c(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var od=class{static triangulate(t,e,n=2){return Gx(t,e,n)}},Fr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];M0(t),S0(n,t);let o=t.length;e.forEach(M0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,S0(n,e[l]);let a=od.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function M0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function S0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yc=class i extends De{constructor(t=new sa([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:r2,v,y=!1,S,E,C,M;if(h){v=h.getSpacedPoints(f),y=!0,u=!1;let B=h.isCatmullRomCurve3?h.closed:!1;S=h.computeFrenetFrames(f,B),E=new H,C=new H,M=new H}u||(m=0,p=0,g=0,b=0);let _=a.extractPoints(c),T=_.shape,w=_.holes;if(!Fr.isClockWise(T)){T=T.reverse();for(let B=0,Z=w.length;B<Z;B++){let J=w[B];Fr.isClockWise(J)&&(w[B]=J.reverse())}}function N(B){let J=10000000000000001e-36,j=B[0];for(let O=1;O<=B.length;O++){let ct=O%B.length,vt=B[ct],bt=vt.x-j.x,Mt=vt.y-j.y,V=bt*bt+Mt*Mt,I=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(j.x),Math.abs(j.y)),L=J*I*I;if(V<=L){B.splice(ct,1),O--;continue}j=vt}}N(T),w.forEach(N);let A=w.length,F=T;for(let B=0;B<A;B++){let Z=w[B];T=T.concat(Z)}function k(B,Z,J){return Z||ee("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(Z,J)}let G=T.length;function W(B,Z,J){let j,O,ct,vt=B.x-Z.x,bt=B.y-Z.y,Mt=J.x-B.x,V=J.y-B.y,I=vt*vt+bt*bt,L=vt*V-bt*Mt;if(Math.abs(L)>Number.EPSILON){let q=Math.sqrt(I),it=Math.sqrt(Mt*Mt+V*V),D=Z.x-bt/q,Y=Z.y+vt/q,K=J.x-V/it,nt=J.y+Mt/it,ut=((K-D)*V-(nt-Y)*Mt)/(vt*V-bt*Mt);j=D+vt*ut-B.x,O=Y+bt*ut-B.y;let st=j*j+O*O;if(st<=2)return new Lt(j,O);ct=Math.sqrt(st/2)}else{let q=!1;vt>Number.EPSILON?Mt>Number.EPSILON&&(q=!0):vt<-Number.EPSILON?Mt<-Number.EPSILON&&(q=!0):Math.sign(bt)===Math.sign(V)&&(q=!0),q?(j=-bt,O=vt,ct=Math.sqrt(I)):(j=vt,O=bt,ct=Math.sqrt(I/2))}return new Lt(j/ct,O/ct)}let U=[];for(let B=0,Z=F.length,J=Z-1,j=B+1;B<Z;B++,J++,j++)J===Z&&(J=0),j===Z&&(j=0),U[B]=W(F[B],F[J],F[j]);let $=[],at,lt=U.concat();for(let B=0,Z=A;B<Z;B++){let J=w[B];at=[];for(let j=0,O=J.length,ct=O-1,vt=j+1;j<O;j++,ct++,vt++)ct===O&&(ct=0),vt===O&&(vt=0),at[j]=W(J[j],J[ct],J[vt]);$.push(at),lt=lt.concat(at)}let pt;if(m===0)pt=Fr.triangulateShape(F,w);else{let B=[],Z=[];for(let J=0;J<m;J++){let j=J/m,O=p*Math.cos(j*Math.PI/2),ct=g*Math.sin(j*Math.PI/2)+b;for(let vt=0,bt=F.length;vt<bt;vt++){let Mt=k(F[vt],U[vt],ct);ft(Mt.x,Mt.y,-O),j===0&&B.push(Mt)}for(let vt=0,bt=A;vt<bt;vt++){let Mt=w[vt];at=$[vt];let V=[];for(let I=0,L=Mt.length;I<L;I++){let q=k(Mt[I],at[I],ct);ft(q.x,q.y,-O),j===0&&V.push(q)}j===0&&Z.push(V)}}pt=Fr.triangulateShape(B,Z)}let Ct=pt.length,Tt=g+b;for(let B=0;B<G;B++){let Z=u?k(T[B],lt[B],Tt):T[B];y?(C.copy(S.normals[0]).multiplyScalar(Z.x),E.copy(S.binormals[0]).multiplyScalar(Z.y),M.copy(v[0]).add(C).add(E),ft(M.x,M.y,M.z)):ft(Z.x,Z.y,0)}for(let B=1;B<=f;B++)for(let Z=0;Z<G;Z++){let J=u?k(T[Z],lt[Z],Tt):T[Z];y?(C.copy(S.normals[B]).multiplyScalar(J.x),E.copy(S.binormals[B]).multiplyScalar(J.y),M.copy(v[B]).add(C).add(E),ft(M.x,M.y,M.z)):ft(J.x,J.y,d/f*B)}for(let B=m-1;B>=0;B--){let Z=B/m,J=p*Math.cos(Z*Math.PI/2),j=g*Math.sin(Z*Math.PI/2)+b;for(let O=0,ct=F.length;O<ct;O++){let vt=k(F[O],U[O],j);ft(vt.x,vt.y,d+J)}for(let O=0,ct=w.length;O<ct;O++){let vt=w[O];at=$[O];for(let bt=0,Mt=vt.length;bt<Mt;bt++){let V=k(vt[bt],at[bt],j);y?ft(V.x,V.y+v[f-1].y,v[f-1].x+J):ft(V.x,V.y,d+J)}}}rt(),xt();function rt(){let B=s.length/3;if(u){let Z=0,J=G*Z;for(let j=0;j<Ct;j++){let O=pt[j];X(O[2]+J,O[1]+J,O[0]+J)}Z=f+m*2,J=G*Z;for(let j=0;j<Ct;j++){let O=pt[j];X(O[0]+J,O[1]+J,O[2]+J)}}else{for(let Z=0;Z<Ct;Z++){let J=pt[Z];X(J[2],J[1],J[0])}for(let Z=0;Z<Ct;Z++){let J=pt[Z];X(J[0]+G*f,J[1]+G*f,J[2]+G*f)}}n.addGroup(B,s.length/3-B,0)}function xt(){let B=s.length/3,Z=0;gt(F,Z),Z+=F.length;for(let J=0,j=w.length;J<j;J++){let O=w[J];gt(O,Z),Z+=O.length}n.addGroup(B,s.length/3-B,1)}function gt(B,Z){let J=B.length;for(;--J>=0;){let j=J,O=J-1;O<0&&(O=B.length-1);for(let ct=0,vt=f+m*2;ct<vt;ct++){let bt=G*ct,Mt=G*(ct+1),V=Z+j+bt,I=Z+O+bt,L=Z+O+Mt,q=Z+j+Mt;tt(V,I,L,q)}}}function ft(B,Z,J){l.push(B),l.push(Z),l.push(J)}function X(B,Z,J){Q(B),Q(Z),Q(J);let j=s.length/3,O=x.generateTopUV(n,s,j-3,j-2,j-1);P(O[0]),P(O[1]),P(O[2])}function tt(B,Z,J,j){Q(B),Q(Z),Q(j),Q(Z),Q(J),Q(j);let O=s.length/3,ct=x.generateSideWallUV(n,s,O-6,O-3,O-2,O-1);P(ct[0]),P(ct[1]),P(ct[3]),P(ct[1]),P(ct[2]),P(ct[3])}function Q(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function P(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return o2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new id[s.type]().fromJSON(s)),new i(n,t.options)}},r2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new Lt(r,o),new Lt(a,l),new Lt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],b=t[r*3],m=t[r*3+1],h=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new Lt(o,1-l),new Lt(c,1-d),new Lt(u,1-g),new Lt(b,1-h)]:[new Lt(a,1-l),new Lt(f,1-d),new Lt(p,1-g),new Lt(m,1-h)]}};function o2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vc=class i extends mf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ee=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,d=t/a,u=e/l,p=[],g=[],b=[],m=[];for(let h=0;h<f;h++){let x=h*u-o;for(let v=0;v<c;v++){let y=v*d-r;g.push(y,-x,0),b.push(0,0,1),m.push(v/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<a;x++){let v=x+c*h,y=x+c*(h+1),S=x+1+c*(h+1),E=x+1+c*h;p.push(v,y,E),p.push(y,S,E)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(b,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wr=class i extends De{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],d=t,u=(e-t)/s,p=new H,g=new Lt;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let h=r+m/n*o;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,f.push(g.x,g.y)}d+=u}for(let b=0;b<s;b++){let m=b*(n+1);for(let h=0;h<n;h++){let x=h+m,v=x,y=x+n+1,S=x+n+2,E=x+1;a.push(v,y,E),a.push(y,S,E)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mc=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],d=new H,u=new H,p=[],g=[],b=[],m=[];for(let h=0;h<=n;h++){let x=[],v=h/n,y=0;h===0&&o===0?y=.5/e:h===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let E=S/e;d.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),m.push(E+y,1-v),x.push(c++)}f.push(x)}for(let h=0;h<n;h++)for(let x=0;x<e;x++){let v=f[h][x+1],y=f[h][x],S=f[h+1][x],E=f[h+1][x+1];(h!==0||o>0)&&p.push(v,y,E),(h!==n-1||l<Math.PI)&&p.push(y,S,E)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(b,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Jr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=Jr(i[e]);for(let s in n)t[s]=n[s]}return t}function a2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ud(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var bm={clone:Jr,merge:Ln},c2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c2,this.fragmentShader=l2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jr(t.uniforms),this.uniformsGroups=a2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Mf=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rd,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sf=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bf=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function f2(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function b0(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function wm(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wf=class extends ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ur,endingEnd:Ur}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nr:r=t,a=2*e-n;break;case $a:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nr:o=t,l=2*n-e;break;case $a:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),b=g*g,m=b*g,h=-u*m+2*u*b-u*g,x=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*b+.5*g,y=p*m-p*b;for(let S=0;S!==a;++S)r[S]=h*o[f+S]+x*o[c+S]+v*o[l+S]+y*o[d+S];return r}},Sc=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),d=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*f;return r}},Tf=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Af=class extends ar{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.settings||this.DefaultSettings_,d=f.inTangents,u=f.outTangents;if(!d||!u){let b=(n-e)/(s-e),m=1-b;for(let h=0;h!==a;++h)r[h]=o[c+h]*m+o[l+h]*b;return r}let p=a*2,g=t-1;for(let b=0;b!==a;++b){let m=o[c+b],h=o[l+b],x=g*p+b*2,v=u[x],y=u[x+1],S=t*p+b*2,E=d[S],C=d[S+1],M=(n-e)/(s-e),_,T,w,R,N;for(let A=0;A<8;A++){_=M*M,T=_*M,w=1-M,R=w*w,N=R*w;let k=N*e+3*R*M*v+3*w*_*E+T*s-n;if(Math.abs(k)<1e-10)break;let G=3*R*(v-e)+6*w*M*(E-v)+3*_*(s-E);if(Math.abs(G)<1e-10)break;M=M-k/G,M=Math.max(0,Math.min(1,M))}r[b]=N*m+3*R*M*y+3*w*_*C+T*h}return r}},jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yl(e,this.TimeBufferType),this.values=Yl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yl(t.times,Array),values:Yl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Af(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case lf:e=this.InterpolantFactoryMethodLinear;break;case Jl:e=this.InterpolantFactoryMethodSmooth;break;case ed:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return lf;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return ed}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$g(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let b=e[d+g];if(b!==e[u+g]||b!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=lf;var Ps=class extends jn{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ja;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="color";var Xr=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Xr.prototype.ValueTypeName="number";var Ef=class extends ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)Be.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ls=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ef(this.times,this.values,this.getValueSize(),t)}};Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends jn{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ja;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Us.prototype.ValueTypeName="vector";var qr=class{constructor(t="",e=-1,n=[],s=bh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(u2(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let f=f2(l);l=b0(l,1,f),c=b0(c,1,f),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Xr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],f=c.name.match(r);if(f&&f.length>1){let d=f[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(Qt("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return ee("AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,p,g,b){if(p.length!==0){let m=[],h=[];wm(p,m,h,g),m.length!==0&&b.push(new d(u,m,h))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let p={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let b=0;b<u[g].morphTargets.length;b++)p[u[g].morphTargets[b]]=-1;for(let b in p){let m=[],h=[];for(let x=0;x!==u[g].morphTargets.length;++x){let v=u[g];m.push(v.time),h.push(v.morphTarget===b?1:0)}s.push(new Xr(".morphTargetInfluence["+b+"]",m,h))}l=p.length*o}else{let p=".bones["+e[d].name+"]";n(Us,p+".position",u,"pos",s),n(Ls,p+".quaternion",u,"rot",s),n(Us,p+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function h2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xr;case"vector":case"vector2":case"vector3":case"vector4":return Us;case"color":return bc;case"quaternion":return Ls;case"bool":case"boolean":return Ps;case"string":return Ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function u2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=h2(i.type);if(i.times===void 0){let e=[],n=[];wm(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var Cf=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tm=new Cf,Rf=class{constructor(t){this.manager=t!==void 0?t:Tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Rf.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wc=class extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qu=new fe,w0=new H,T0=new H,If=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;w0.setFromMatrixPosition(t.matrixWorld),e.position.copy(w0),T0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(T0),e.updateMatrixWorld(),Qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===qo||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zl=new H,jl=new Be,$i=new H,Tc=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zl,jl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,jl,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Zl,jl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,jl,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ir=new H,A0=new Lt,E0=new Lt,xn=class extends Tc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,A0,E0),e.subVectors(E0,A0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ad=class extends If{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ac=class extends oa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},cr=class extends Tc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cd=class extends If{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ec=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new cd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ho=-90,Wo=1,Pf=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Ho,Wo,t,e);s.layers=this.layers,this.add(s);let r=new xn(Ho,Wo,t,e);r.layers=this.layers,this.add(r);let o=new xn(Ho,Wo,t,e);o.layers=this.layers,this.add(o);let a=new xn(Ho,Wo,t,e);a.layers=this.layers,this.add(a);let l=new xn(Ho,Wo,t,e);l.layers=this.layers,this.add(l);let c=new xn(Ho,Wo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lf=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Df=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){Be.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let o=this._workIndex*r;Be.multiplyQuaternionsFlat(t,o,t,e,t,n),Be.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*s}}},Nd="\\[\\]\\.:\\/",d2=new RegExp("["+Nd+"]","g"),Fd="[^"+Nd+"]",p2="[^"+Nd.replace("\\.","")+"]",m2=/((?:WC+[\/:])*)/.source.replace("WC",Fd),g2=/(WCOD+)?/.source.replace("WCOD",p2),x2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fd),_2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fd),y2=new RegExp("^"+m2+g2+x2+_2+"$"),v2=["material","materials","bones","map"],ld=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d2,"")}static parseTrackName(t){let e=y2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=ld;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uf=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Ur,endingEnd:Ur};for(let c=0;c!==o;++c){let f=r[c].createInterpolant(null);a[c]=f,f.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=nm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case sm:for(let f=0,d=l.length;f!==d;++f)l[f].evaluate(o),c[f].accumulateAdditive(a);break;case bh:default:for(let f=0,d=l.length;f!==d;++f)l[f].evaluate(o),c[f].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,o=n===im;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===em){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){let a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings;n?(s.endingStart=Nr,s.endingEnd=Nr):(t?s.endingStart=this.zeroSlopeAtStart?Nr:Ur:s.endingStart=$a,e?s.endingEnd=this.zeroSlopeAtEnd?Nr:Ur:s.endingEnd=$a)}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},M2=new Float32Array(1),tn=class extends ts{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,f=c[l];f===void 0&&(f={},c[l]=f);for(let d=0;d!==r;++d){let u=s[d],p=u.name,g=f[p];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let b=e&&e._propertyBindings[d].binding.parsedPath;g=new Df(Ne.create(n,p,b),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],f=t._byClipCacheIndex;c._byClipCacheIndex=f,l[f]=c,l.pop(),t._byClipCacheIndex=null;let d=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Sc(new Float32Array(2),new Float32Array(2),1,M2),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,o=typeof t=="string"?qr.findByName(s,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=bh),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let f=new Uf(this,o,e,n);return this._bindAction(f,c),this._addInactiveAction(f,a,r),f}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?qr.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let f=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=f,e[f]=d,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var C0=new fe,Cc=class{constructor(t,e,n=0,s=1/0){this.ray=new ta(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return C0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(C0),this}intersectObject(t,e=!0,n=[]){return fd(t,this,n,e),n.sort(R0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fd(t[s],this,n,e);return n.sort(R0),n}};function R0(i,t){return i.distance-t.distance}function fd(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fd(r[o],t,e,!0)}}function Od(i,t,e,n){let s=S2(n);switch(e){case Ed:return i*t;case Vf:return i*t/s.components*s.byteLength;case Gf:return i*t/s.components*s.byteLength;case jr:return i*t*2/s.components*s.byteLength;case Hf:return i*t*2/s.components*s.byteLength;case Cd:return i*t*3/s.components*s.byteLength;case _i:return i*t*4/s.components*s.byteLength;case Wf:return i*t*4/s.components*s.byteLength;case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qf:case Zf:return Math.max(i,16)*Math.max(t,8)/4;case Xf:case Yf:return Math.max(i,8)*Math.max(t,8)/2;case jf:case Jf:case Kf:case Qf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $f:case th:case eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gh:case xh:case _h:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yh:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S2(i){switch(i){case Jn:case bd:return{byteLength:1,components:1};case ca:case wd:case rs:return{byteLength:2,components:1};case kf:case zf:return{byteLength:2,components:4};case zi:case Bf:case xi:return{byteLength:4,components:1};case Td:case Ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Zm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function E2(i){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,f);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],b=d[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,d[u]=b)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let b=d[p];i.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var C2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R2=`#ifdef USE_ALPHAHASH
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
#endif`,I2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U2=`#ifdef USE_AOMAP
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
#endif`,N2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F2=`#ifdef USE_BATCHING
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
#endif`,O2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V2=`#ifdef USE_IRIDESCENCE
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
#endif`,G2=`#ifdef USE_BUMPMAP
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
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$2=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,K2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Q2=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s_="gl_FragColor = linearToOutputTexel( gl_FragColor );",r_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,h_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m_=`#ifdef USE_GRADIENTMAP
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
}`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,v_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,A_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,E_=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,C_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O_=`#if defined( USE_POINTS_UV )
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
#endif`,B_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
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
#endif`,$_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,uy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Ny=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
void main () {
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Hy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,Zy=`#define NORMAL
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
}`,jy=`#define PHONG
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
}`,Jy=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,$y=`#define STANDARD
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
}`,Ky=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,Qy=`#define TOON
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
}`,t3=`#define TOON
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
}`,e3=`uniform float size;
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
}`,n3=`uniform vec3 diffuse;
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
}`,i3=`#include <common>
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
}`,s3=`uniform vec3 color;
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
}`,r3=`uniform float rotation;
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
}`,o3=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:C2,alphahash_pars_fragment:R2,alphamap_fragment:I2,alphamap_pars_fragment:P2,alphatest_fragment:L2,alphatest_pars_fragment:D2,aomap_fragment:U2,aomap_pars_fragment:N2,batching_pars_vertex:F2,batching_vertex:O2,begin_vertex:B2,beginnormal_vertex:k2,bsdfs:z2,iridescence_fragment:V2,bumpmap_pars_fragment:G2,clipping_planes_fragment:H2,clipping_planes_pars_fragment:W2,clipping_planes_pars_vertex:X2,clipping_planes_vertex:q2,color_fragment:Y2,color_pars_fragment:Z2,color_pars_vertex:j2,color_vertex:J2,common:$2,cube_uv_reflection_fragment:K2,defaultnormal_vertex:Q2,displacementmap_pars_vertex:t_,displacementmap_vertex:e_,emissivemap_fragment:n_,emissivemap_pars_fragment:i_,colorspace_fragment:s_,colorspace_pars_fragment:r_,envmap_fragment:o_,envmap_common_pars_fragment:a_,envmap_pars_fragment:c_,envmap_pars_vertex:l_,envmap_physical_pars_fragment:v_,envmap_vertex:f_,fog_vertex:h_,fog_pars_vertex:u_,fog_fragment:d_,fog_pars_fragment:p_,gradientmap_pars_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:x_,lights_lambert_pars_fragment:__,lights_pars_begin:y_,lights_toon_fragment:M_,lights_toon_pars_fragment:S_,lights_phong_fragment:b_,lights_phong_pars_fragment:w_,lights_physical_fragment:T_,lights_physical_pars_fragment:A_,lights_fragment_begin:E_,lights_fragment_maps:C_,lights_fragment_end:R_,logdepthbuf_fragment:I_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:U_,map_pars_fragment:N_,map_particle_fragment:F_,map_particle_pars_fragment:O_,metalnessmap_fragment:B_,metalnessmap_pars_fragment:k_,morphinstance_vertex:z_,morphcolor_vertex:V_,morphnormal_vertex:G_,morphtarget_pars_vertex:H_,morphtarget_vertex:W_,normal_fragment_begin:X_,normal_fragment_maps:q_,normal_pars_fragment:Y_,normal_pars_vertex:Z_,normal_vertex:j_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:$_,clearcoat_normal_fragment_maps:K_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:ty,opaque_fragment:ey,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:sy,dithering_fragment:ry,dithering_pars_fragment:oy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:fy,shadowmap_vertex:hy,shadowmask_pars_fragment:uy,skinbase_vertex:dy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:xy,specularmap_pars_fragment:_y,tonemapping_fragment:yy,tonemapping_pars_fragment:vy,transmission_fragment:My,transmission_pars_fragment:Sy,uv_pars_fragment:by,uv_pars_vertex:wy,uv_vertex:Ty,worldpos_vertex:Ay,background_vert:Ey,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Iy,cube_vert:Py,cube_frag:Ly,depth_vert:Dy,depth_frag:Uy,distance_vert:Ny,distance_frag:Fy,equirect_vert:Oy,equirect_frag:By,linedashed_vert:ky,linedashed_frag:zy,meshbasic_vert:Vy,meshbasic_frag:Gy,meshlambert_vert:Hy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:qy,meshnormal_vert:Yy,meshnormal_frag:Zy,meshphong_vert:jy,meshphong_frag:Jy,meshphysical_vert:$y,meshphysical_frag:Ky,meshtoon_vert:Qy,meshtoon_frag:t3,points_vert:e3,points_frag:n3,shadow_vert:i3,shadow_frag:s3,sprite_vert:r3,sprite_frag:o3},Ut={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},as={basic:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Ln([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Ln([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new te(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Ln([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Ln([Ut.points,Ut.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Ln([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Ln([Ut.common,Ut.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Ln([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Ln([Ut.sprite,Ut.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Ln([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Ln([Ut.lights,Ut.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};as.physical={uniforms:Ln([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ah={r:0,b:0,g:0},$r=new rn,a3=new fe;function c3(i,t,e,n,s,r){let o=new te(0),a=s===!0?0:1,l,c,f=null,d=0,u=null;function p(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let y=x.backgroundBlurriness>0;v=t.get(v,y)}return v}function g(x){let v=!1,y=p(x);y===null?m(o,a):y&&y.isColor&&(m(y,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(x,v){let y=p(v);y&&(y.isCubeTexture||y.mapping===Ic)?(c===void 0&&(c=new zt(new xe(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Jr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),$r.copy(v.backgroundRotation),$r.x*=-1,$r.y*=-1,$r.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a3.makeRotationFromEuler($r)),c.material.toneMapped=ge.getTransfer(y.colorSpace)!==Se,(f!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new zt(new Ee(2,2),new gi({name:"BackgroundMaterial",uniforms:Jr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(Ah,Ud(i)),e.buffers.color.setClear(Ah.r,Ah.g,Ah.b,v,r)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:g,addToRenderList:b,dispose:h}}function l3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(w,R,N,A,F){let k=!1,G=d(w,A,N,R);r!==G&&(r=G,c(r.object)),k=p(w,A,N,F),k&&g(w,A,N,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(w,R,N,A),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function f(w){return i.deleteVertexArray(w)}function d(w,R,N,A){let F=A.wireframe===!0,k=n[R.id];k===void 0&&(k={},n[R.id]=k);let G=w.isInstancedMesh===!0?w.id:0,W=k[G];W===void 0&&(W={},k[G]=W);let U=W[N.id];U===void 0&&(U={},W[N.id]=U);let $=U[F];return $===void 0&&($=u(l()),U[F]=$),$}function u(w){let R=[],N=[],A=[];for(let F=0;F<e;F++)R[F]=0,N[F]=0,A[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:A,object:w,attributes:{},index:null}}function p(w,R,N,A){let F=r.attributes,k=R.attributes,G=0,W=N.getAttributes();for(let U in W)if(W[U].location>=0){let at=F[U],lt=k[U];if(lt===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),at===void 0||at.attribute!==lt||lt&&at.data!==lt.data)return!0;G++}return r.attributesNum!==G||r.index!==A}function g(w,R,N,A){let F={},k=R.attributes,G=0,W=N.getAttributes();for(let U in W)if(W[U].location>=0){let at=k[U];at===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(at=w.instanceColor));let lt={};lt.attribute=at,at&&at.data&&(lt.data=at.data),F[U]=lt,G++}r.attributes=F,r.attributesNum=G,r.index=A}function b(){let w=r.newAttributes;for(let R=0,N=w.length;R<N;R++)w[R]=0}function m(w){h(w,0)}function h(w,R){let N=r.newAttributes,A=r.enabledAttributes,F=r.attributeDivisors;N[w]=1,A[w]===0&&(i.enableVertexAttribArray(w),A[w]=1),F[w]!==R&&(i.vertexAttribDivisor(w,R),F[w]=R)}function x(){let w=r.newAttributes,R=r.enabledAttributes;for(let N=0,A=R.length;N<A;N++)R[N]!==w[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function v(w,R,N,A,F,k,G){G===!0?i.vertexAttribIPointer(w,R,N,F,k):i.vertexAttribPointer(w,R,N,A,F,k)}function y(w,R,N,A){b();let F=A.attributes,k=N.getAttributes(),G=R.defaultAttributeValues;for(let W in k){let U=k[W];if(U.location>=0){let $=F[W];if($===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),$!==void 0){let at=$.normalized,lt=$.itemSize,pt=t.get($);if(pt===void 0)continue;let Ct=pt.buffer,Tt=pt.type,rt=pt.bytesPerElement,xt=Tt===i.INT||Tt===i.UNSIGNED_INT||$.gpuType===Bf;if($.isInterleavedBufferAttribute){let gt=$.data,ft=gt.stride,X=$.offset;if(gt.isInstancedInterleavedBuffer){for(let tt=0;tt<U.locationSize;tt++)h(U.location+tt,gt.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let tt=0;tt<U.locationSize;tt++)m(U.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let tt=0;tt<U.locationSize;tt++)v(U.location+tt,lt/U.locationSize,Tt,at,ft*rt,(X+lt/U.locationSize*tt)*rt,xt)}else{if($.isInstancedBufferAttribute){for(let gt=0;gt<U.locationSize;gt++)h(U.location+gt,$.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<U.locationSize;gt++)m(U.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let gt=0;gt<U.locationSize;gt++)v(U.location+gt,lt/U.locationSize,Tt,at,lt*rt,lt/U.locationSize*gt*rt,xt)}}else if(G!==void 0){let at=G[W];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(U.location,at);break;case 3:i.vertexAttrib3fv(U.location,at);break;case 4:i.vertexAttrib4fv(U.location,at);break;default:i.vertexAttrib1fv(U.location,at)}}}}x()}function S(){_();for(let w in n){let R=n[w];for(let N in R){let A=R[N];for(let F in A){let k=A[F];for(let G in k)f(k[G].object),delete k[G];delete A[F]}}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let N in R){let A=R[N];for(let F in A){let k=A[F];for(let G in k)f(k[G].object),delete k[G];delete A[F]}}delete n[w.id]}function C(w){for(let R in n){let N=n[R];for(let A in N){let F=N[A];if(F[w.id]===void 0)continue;let k=F[w.id];for(let G in k)f(k[G].object),delete k[G];delete F[w.id]}}}function M(w){for(let R in n){let N=n[R],A=w.isInstancedMesh===!0?w.id:0,F=N[A];if(F!==void 0){for(let k in F){let G=F[k];for(let W in G)f(G[W].object),delete G[W];delete F[k]}delete N[A],Object.keys(N).length===0&&delete n[R]}}}function _(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function f3(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),e.update(f,n,d))}function a(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g];e.update(p,n,1)}function l(c,f,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],f[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,d);let g=0;for(let b=0;b<d;b++)g+=f[b]*u[b];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function h3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==_i&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let M=C===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Jn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xi&&!M)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:E}}function u3(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ye,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let x=r?0:n,v=x*4,y=h.clippingState||null;l.value=y,y=f(g,u,v,p);for(let S=0;S!==v;++S)y[S]=e[S];h.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,u,p,g){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let h=p+b*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let v=0,y=p;v!==b;++v,y+=4)o.copy(d[v]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var ur=4,Am=[.125,.215,.35,.446,.526,.582],Qr=20,d3=256,Fc=new cr,Em=new te,Bd=null,kd=0,zd=0,Vd=!1,p3=new H,Ch=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=p3}=r;Bd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Bd,kd,zd),this._renderer.xr.enabled=Vd,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===Zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:rs,format:_i,colorSpace:kr,depthBuffer:!1},s=Cm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=m3(r)),this._blurMaterial=x3(r,t,e),this._ggxMaterial=g3(r,t,e)}return s}_compileMaterial(t){let e=new zt(new De,t);this._renderer.compile(e,Fc)}_sceneToCubeUV(t,e,n,s,r){let l=new xn(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Em),d.toneMapping=ki,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new xe,new he({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,h=!1,x=t.background;x?x.isColor&&(m.color.copy(x),t.background=null,h=!0):(m.color.copy(Em),h=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[v]));let S=this._cubeSize;fa(s,y*S,v>2?S:0,S,S),d.setRenderTarget(s),h&&d.render(b,l),d.render(t,l)}d.toneMapping=p,d.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===Zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-f*f),u=0+c*1.25,p=d*u,{_lodMax:g}=this,b=this._sizeLods[n],m=3*b*(n>g-ur?n-g+ur:0),h=4*(this._cubeSize-b);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=g-e,fa(r,m,h,3*b,2*b),s.setRenderTarget(r),s.render(a,Fc),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,fa(t,m,h,3*b,2*b),s.setRenderTarget(t),s.render(a,Fc)}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ee("blur direction must be either latitudinal or longitudinal!");let f=3,d=this._lodMeshes[s];d.material=c;let u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qr-1),b=r/g,m=isFinite(r)?1+Math.floor(f*b):Qr;m>Qr&&Qt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qr}`);let h=[],x=0;for(let C=0;C<Qr;++C){let M=C/b,_=Math.exp(-M*M/2);h.push(_),C===0?x+=_:C<m&&(x+=2*_)}for(let C=0;C<h.length;C++)h[C]=h[C]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let y=this._sizeLods[s],S=3*y*(s>v-ur?s-v+ur:0),E=4*(this._cubeSize-y);fa(e,S,E,3*y,2*y),l.setRenderTarget(e),l.render(d,Fc)}};function m3(i){let t=[],e=[],n=[],s=i,r=i-ur+1+Am.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ur?l=Am[o-i+ur-1]:o===0&&(l=0),e.push(l);let c=1/(a-2),f=-c,d=1+c,u=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,g=6,b=3,m=2,h=1,x=new Float32Array(b*g*p),v=new Float32Array(m*g*p),y=new Float32Array(h*g*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,M=E>2?0:-1,_=[C,M,0,C+2/3,M,0,C+2/3,M+1,0,C,M,0,C+2/3,M+1,0,C,M+1,0];x.set(_,b*g*E),v.set(u,m*g*E);let T=[E,E,E,E,E,E];y.set(T,h*g*E)}let S=new De;S.setAttribute("position",new Qe(x,b)),S.setAttribute("uv",new Qe(v,m)),S.setAttribute("faceIndex",new Qe(y,h)),n.push(new zt(S,null)),s>ur&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Cm(i,t,e){let n=new pi(i,t,e);return n.texture.mapping=Ic,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function g3(i,t,e){return new gi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:d3,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ph(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function x3(i,t,e){let n=new Float32Array(Qr),s=new H(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Rm(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Im(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Rh=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:ss});r.uniforms.tEquirect.value=e;let o=new zt(s,r),a=e.minFilter;return e.minFilter===fr&&(e.minFilter=_n),new Pf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function _3(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Nf||p===Ff)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new Rh(g.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let p=u.mapping,g=p===Nf||p===Ff,b=p===lr||p===Zr;if(g||b){let m=e.get(u),h=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new Ch(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new Ch(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function a(u,p){return p===Nf?u.mapping=lr:p===Ff&&(u.mapping=Zr),u}function l(u){let p=0,g=6;for(let b=0;b<g;b++)u[b]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function y3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ec("WebGLRenderer: "+n+" extension not supported."),s}}}function v3(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,b=0;if(g===void 0)return;if(p!==null){let x=p.array;b=p.version;for(let v=0,y=x.length;v<y;v+=3){let S=x[v+0],E=x[v+1],C=x[v+2];u.push(S,E,E,C,C,S)}}else{let x=g.array;b=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let S=v+0,E=v+1,C=v+2;u.push(S,E,E,C,C,S)}}let m=new(g.count>=65535?sc:zr)(u,1);m.version=b;let h=r.get(d);h&&t.remove(h),r.set(d,m)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function M3(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),e.update(p,n,g))}function f(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];e.update(m,n,1)}function d(u,p,g,b){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<u.length;h++)c(u[h]/o,p[h],b[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,b,0,g);let h=0;for(let x=0;x<g;x++)h+=p[x]*b[x];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function S3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function b3(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==d){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*S*4*d),C=new nc(E,y,S,d);C.type=xi,C.needsUpdate=!0;let M=v*4;for(let T=0;T<d;T++){let w=m[T],R=h[T],N=x[T],A=y*S*4*T;for(let F=0;F<w.count;F++){let k=F*M;p===!0&&(s.fromBufferAttribute(w,F),E[A+k+0]=s.x,E[A+k+1]=s.y,E[A+k+2]=s.z,E[A+k+3]=0),g===!0&&(s.fromBufferAttribute(R,F),E[A+k+4]=s.x,E[A+k+5]=s.y,E[A+k+6]=s.z,E[A+k+7]=0),b===!0&&(s.fromBufferAttribute(N,F),E[A+k+8]=s.x,E[A+k+9]=s.y,E[A+k+10]=s.z,E[A+k+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new Lt(y,S)},n.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function w3(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var T3={[md]:"LINEAR_TONE_MAPPING",[gd]:"REINHARD_TONE_MAPPING",[xd]:"CINEON_TONE_MAPPING",[_d]:"ACES_FILMIC_TONE_MAPPING",[vd]:"AGX_TONE_MAPPING",[Md]:"NEUTRAL_TONE_MAPPING",[yd]:"CUSTOM_TONE_MAPPING"};function A3(i,t,e,n,s){let r=new pi(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),o=new pi(t,e,{type:rs,depthBuffer:!1,stencilBuffer:!1}),a=new De;a.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new re([0,2,0,0,2,0],2));let l=new Mf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new zt(a,l),f=new cr(-1,1,1,-1,0,1),d=null,u=null,p=!1,g,b=null,m=[],h=!1;this.setSize=function(x,v){r.setSize(x,v),o.setSize(x,v);for(let y=0;y<m.length;y++){let S=m[y];S.setSize&&S.setSize(x,v)}},this.setEffects=function(x){m=x,h=m.length>0&&m[0].isRenderPass===!0;let v=r.width,y=r.height;for(let S=0;S<m.length;S++){let E=m[S];E.setSize&&E.setSize(v,y)}},this.begin=function(x,v){if(p||x.toneMapping===ki&&m.length===0)return!1;if(b=v,v!==null){let y=v.width,S=v.height;(r.width!==y||r.height!==S)&&this.setSize(y,S)}return h===!1&&x.setRenderTarget(r),g=x.toneMapping,x.toneMapping=ki,!0},this.hasRenderPass=function(){return h},this.end=function(x,v){x.toneMapping=g,p=!0;let y=r,S=o;for(let E=0;E<m.length;E++){let C=m[E];if(C.enabled!==!1&&(C.render(x,S,y,v),C.needsSwap!==!1)){let M=y;y=S,S=M}}if(d!==x.outputColorSpace||u!==x.toneMapping){d=x.outputColorSpace,u=x.toneMapping,l.defines={},ge.getTransfer(d)===Se&&(l.defines.SRGB_TRANSFER="");let E=T3[u];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,x.setRenderTarget(b),x.render(c,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var jm=new Vn,Wd=new or(1,1),Jm=new nc,$m=new df,Km=new lc,Pm=[],Lm=[],Dm=new Float32Array(16),Um=new Float32Array(9),Nm=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pm[s];if(r===void 0&&(r=new Float32Array(s),Pm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lh(i,t){let e=Lm[t];e===void 0&&(e=new Int32Array(t),Lm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function E3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function R3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function I3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function P3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(fn(e,n))return;Nm.set(n),i.uniformMatrix2fv(this.addr,!1,Nm),hn(e,n)}}function L3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(fn(e,n))return;Um.set(n),i.uniformMatrix3fv(this.addr,!1,Um),hn(e,n)}}function D3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(fn(e,n))return;Dm.set(n),i.uniformMatrix4fv(this.addr,!1,Dm),hn(e,n)}}function U3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function N3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function F3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function O3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function B3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function z3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function V3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function G3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wd.compareFunction=e.isReversedDepthBuffer()?Th:wh,r=Wd):r=jm,e.setTexture2D(t||r,s)}function H3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$m,s)}function W3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Km,s)}function X3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jm,s)}function q3(i){switch(i){case 5126:return E3;case 35664:return C3;case 35665:return R3;case 35666:return I3;case 35674:return P3;case 35675:return L3;case 35676:return D3;case 5124:case 35670:return U3;case 35667:case 35671:return N3;case 35668:case 35672:return F3;case 35669:case 35673:return O3;case 5125:return B3;case 36294:return k3;case 36295:return z3;case 36296:return V3;case 35678:case 36198:case 36298:case 36306:case 35682:return G3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return W3;case 36289:case 36303:case 36311:case 36292:return X3}}function Y3(i,t){i.uniform1fv(this.addr,t)}function Z3(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function j3(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function J3(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function $3(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K3(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Q3(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tv(i,t){i.uniform1iv(this.addr,t)}function ev(i,t){i.uniform2iv(this.addr,t)}function nv(i,t){i.uniform3iv(this.addr,t)}function iv(i,t){i.uniform4iv(this.addr,t)}function sv(i,t){i.uniform1uiv(this.addr,t)}function rv(i,t){i.uniform2uiv(this.addr,t)}function ov(i,t){i.uniform3uiv(this.addr,t)}function av(i,t){i.uniform4uiv(this.addr,t)}function cv(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wd:o=jm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function lv(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$m,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Km,r[o])}function hv(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jm,r[o])}function uv(i){switch(i){case 5126:return Y3;case 35664:return Z3;case 35665:return j3;case 35666:return J3;case 35674:return $3;case 35675:return K3;case 35676:return Q3;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return ov;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return hv}}var Xd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=q3(e.type)}},qd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uv(e.type)}},Yd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Gd=/(\w+)(\])?(\[|\.)?/g;function Fm(i,t){i.seq.push(t),i.map[t.id]=t}function dv(i,t,e){let n=i.name,s=n.length;for(Gd.lastIndex=0;;){let r=Gd.exec(n),o=Gd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fm(e,c===void 0?new Xd(a,i,t):new qd(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Yd(a),Fm(e,d)),e=d}}}var ha=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);dv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Om(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var pv=37297,mv=0;function gv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bm=new oe;function xv(i){ge._getMatrix(Bm,ge.workingColorSpace,i);let t=`mat3( ${Bm.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function km(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gv(i.getShaderSource(t),a)}else return r}function _v(i,t){let e=xv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var yv={[md]:"Linear",[gd]:"Reinhard",[xd]:"Cineon",[_d]:"ACESFilmic",[vd]:"AgX",[Md]:"Neutral",[yd]:"Custom"};function vv(i,t){let e=yv[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eh=new H;function Mv(){ge.getLuminanceCoefficients(Eh);let i=Eh.x.toFixed(4),t=Eh.y.toFixed(4),e=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bc).join(`
`)}function bv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bc(i){return i!==""}function zm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(i){return i.replace(Tv,Ev)}var Av=new Map;function Ev(i,t){let e=ae[t];if(e===void 0){let n=Av.get(t);if(n!==void 0)e=ae[n],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zd(e)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(i){return i.replace(Cv,Rv)}function Rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hm(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Iv={[Yr]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function Pv(i){return Iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lv={[lr]:"ENVMAP_TYPE_CUBE",[Zr]:"ENVMAP_TYPE_CUBE",[Ic]:"ENVMAP_TYPE_CUBE_UV"};function Dv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Lv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Uv={[Zr]:"ENVMAP_MODE_REFRACTION"};function Nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fv={[pd]:"ENVMAP_BLENDING_MULTIPLY",[$0]:"ENVMAP_BLENDING_MIX",[K0]:"ENVMAP_BLENDING_ADD"};function Ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fv[i.combine]||"ENVMAP_BLENDING_NONE"}function Bv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Pv(e),c=Dv(e),f=Nv(e),d=Ov(e),u=Bv(e),p=Sv(e),g=bv(r),b=s.createProgram(),m,h,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bc).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bc).join(`
`),h.length>0&&(h+=`
`)):(m=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bc).join(`
`),h=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ae.tonemapping_pars_fragment:"",e.toneMapping!==ki?vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,_v("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bc).join(`
`)),o=Zd(o),o=zm(o,e),o=Vm(o,e),a=Zd(a),a=zm(a,e),a=Vm(a,e),o=Gm(o),a=Gm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=x+m+o,y=x+h+a,S=Om(s,s.VERTEX_SHADER,v),E=Om(s,s.FRAGMENT_SHADER,y);s.attachShader(b,S),s.attachShader(b,E),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(w){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(b)||"",N=s.getShaderInfoLog(S)||"",A=s.getShaderInfoLog(E)||"",F=R.trim(),k=N.trim(),G=A.trim(),W=!0,U=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,S,E);else{let $=km(s,S,"vertex"),at=km(s,E,"fragment");ee("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+$+`
`+at)}else F!==""?Qt("WebGLProgram: Program Info Log:",F):(k===""||G==="")&&(U=!1);U&&(w.diagnostics={runnable:W,programLog:F,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:h}})}s.deleteShader(S),s.deleteShader(E),M=new ha(s,b),_=wv(s,b)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(b,pv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=E,this}var zv=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jd(t),e.set(t,n)),n}},Jd=class{constructor(t){this.id=zv++,this.code=t,this.usedTimes=0}};function Vv(i,t,e,n,s,r){let o=new Jo,a=new jd,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,u=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function b(M,_,T,w,R){let N=w.fog,A=R.geometry,F=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?w.environment:null,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=t.get(M.envMap||F,k),W=G&&G.mapping===Ic?G.image.height:null,U=p[M.type];M.precision!==null&&(u=n.getMaxPrecision(M.precision),u!==M.precision&&Qt("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let $=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,at=$!==void 0?$.length:0,lt=0;A.morphAttributes.position!==void 0&&(lt=1),A.morphAttributes.normal!==void 0&&(lt=2),A.morphAttributes.color!==void 0&&(lt=3);let pt,Ct,Tt,rt;if(U){let qt=as[U];pt=qt.vertexShader,Ct=qt.fragmentShader}else pt=M.vertexShader,Ct=M.fragmentShader,a.update(M),Tt=a.getVertexShaderID(M),rt=a.getFragmentShaderID(M);let xt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),ft=R.isInstancedMesh===!0,X=R.isBatchedMesh===!0,tt=!!M.map,Q=!!M.matcap,P=!!G,B=!!M.aoMap,Z=!!M.lightMap,J=!!M.bumpMap,j=!!M.normalMap,O=!!M.displacementMap,ct=!!M.emissiveMap,vt=!!M.metalnessMap,bt=!!M.roughnessMap,Mt=M.anisotropy>0,V=M.clearcoat>0,I=M.dispersion>0,L=M.iridescence>0,q=M.sheen>0,it=M.transmission>0,D=Mt&&!!M.anisotropyMap,Y=V&&!!M.clearcoatMap,K=V&&!!M.clearcoatNormalMap,nt=V&&!!M.clearcoatRoughnessMap,ut=L&&!!M.iridescenceMap,st=L&&!!M.iridescenceThicknessMap,mt=q&&!!M.sheenColorMap,St=q&&!!M.sheenRoughnessMap,Pt=!!M.specularMap,At=!!M.specularColorMap,Vt=!!M.specularIntensityMap,et=it&&!!M.transmissionMap,Rt=it&&!!M.thicknessMap,wt=!!M.gradientMap,It=!!M.alphaMap,Et=M.alphaTest>0,_t=!!M.alphaHash,kt=!!M.extensions,Kt=ki;M.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let Gt={shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:pt,fragmentShader:Ct,defines:M.defines,customVertexShaderID:Tt,customFragmentShaderID:rt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:X,batchingColor:X&&R._colorsTexture!==null,instancing:ft,instancingColor:ft&&R.instanceColor!==null,instancingMorph:ft&&R.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:kr,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:Q,envMap:P,envMapMode:P&&G.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:Z,bumpMap:J,normalMap:j,displacementMap:O,emissiveMap:ct,normalMapObjectSpace:j&&M.normalMapType===om,normalMapTangentSpace:j&&M.normalMapType===Rd,metalnessMap:vt,roughnessMap:bt,anisotropy:Mt,anisotropyMap:D,clearcoat:V,clearcoatMap:Y,clearcoatNormalMap:K,clearcoatRoughnessMap:nt,dispersion:I,iridescence:L,iridescenceMap:ut,iridescenceThicknessMap:st,sheen:q,sheenColorMap:mt,sheenRoughnessMap:St,specularMap:Pt,specularColorMap:At,specularIntensityMap:Vt,transmission:it,transmissionMap:et,thicknessMap:Rt,gradientMap:wt,opaque:M.transparent===!1&&M.blending===Or&&M.alphaToCoverage===!1,alphaMap:It,alphaTest:Et,alphaHash:_t,combine:M.combine,mapUv:tt&&g(M.map.channel),aoMapUv:B&&g(M.aoMap.channel),lightMapUv:Z&&g(M.lightMap.channel),bumpMapUv:J&&g(M.bumpMap.channel),normalMapUv:j&&g(M.normalMap.channel),displacementMapUv:O&&g(M.displacementMap.channel),emissiveMapUv:ct&&g(M.emissiveMap.channel),metalnessMapUv:vt&&g(M.metalnessMap.channel),roughnessMapUv:bt&&g(M.roughnessMap.channel),anisotropyMapUv:D&&g(M.anisotropyMap.channel),clearcoatMapUv:Y&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:K&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:st&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:St&&g(M.sheenRoughnessMap.channel),specularMapUv:Pt&&g(M.specularMap.channel),specularColorMapUv:At&&g(M.specularColorMap.channel),specularIntensityMapUv:Vt&&g(M.specularIntensityMap.channel),transmissionMapUv:et&&g(M.transmissionMap.channel),thicknessMapUv:Rt&&g(M.thicknessMap.channel),alphaMapUv:It&&g(M.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(j||Mt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!A.attributes.uv&&(tt||It),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||A.attributes.normal===void 0&&j===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:R.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:lt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Se,decodeVideoTextureEmissive:ct&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pn,flipSided:M.side===Gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||X)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function m(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(h(_,M),x(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function h(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function x(M,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let _=p[M.type],T;if(_){let w=as[_];T=bm.clone(w.uniforms)}else T=M.uniforms;return T}function y(M,_){let T=f.get(_);return T!==void 0?++T.usedTimes:(T=new kv(i,_,M,s),c.push(T),f.set(_,T)),T}function S(M){if(--M.usedTimes===0){let _=c.indexOf(M);c[_]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function E(M){a.remove(M)}function C(){a.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:C}}function Gv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,b,m,h){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:h},i[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=o(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=m,x.group=h),t++,x}function l(u,p,g,b,m,h){let x=a(u,p,g,b,m,h);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):e.push(x)}function c(u,p,g,b,m,h){let x=a(u,p,g,b,m,h);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function f(u,p){e.length>1&&e.sort(u||Hv),n.length>1&&n.sort(p||Wm),s.length>1&&s.sort(p||Wm)}function d(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Wv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xm,i.set(n,[o])):s>=r.length?(o=new Xm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yv=0;function Zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jv(i){let t=new Xv,e=qv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new fe,o=new fe;function a(c){let f=0,d=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,g=0,b=0,m=0,h=0,x=0,v=0,y=0,S=0,E=0,C=0;c.sort(Zv);for(let _=0,T=c.length;_<T;_++){let w=c[_],R=w.color,N=w.intensity,A=w.distance,F=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===jr?F=w.shadow.map.texture:F=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)f+=R.r*N,d+=R.g*N,u+=R.b*N;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],N);C++}else if(w.isDirectionalLight){let k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,W=e.get(w);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=w.shadow.matrix,x++}n.directional[p]=k,p++}else if(w.isSpotLight){let k=t.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(R).multiplyScalar(N),k.distance=A,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[b]=k;let G=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,G.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[b]=G.matrix,w.castShadow){let W=e.get(w);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=F,y++}b++}else if(w.isRectAreaLight){let k=t.get(w);k.color.copy(R).multiplyScalar(N),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=k,m++}else if(w.isPointLight){let k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let G=w.shadow,W=e.get(w);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=w.shadow.matrix,v++}n.point[g]=k,g++}else if(w.isHemisphereLight){let k=t.get(w);k.skyColor.copy(w.color).multiplyScalar(N),k.groundColor.copy(w.groundColor).multiplyScalar(N),n.hemi[h]=k,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let M=n.hash;(M.directionalLength!==p||M.pointLength!==g||M.spotLength!==b||M.rectAreaLength!==m||M.hemiLength!==h||M.numDirectionalShadows!==x||M.numPointShadows!==v||M.numSpotShadows!==y||M.numSpotMaps!==S||M.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,M.directionalLength=p,M.pointLength=g,M.spotLength=b,M.rectAreaLength=m,M.hemiLength=h,M.numDirectionalShadows=x,M.numPointShadows=v,M.numSpotShadows=y,M.numSpotMaps=S,M.numLightProbes=C,n.version=Yv++)}function l(c,f){let d=0,u=0,p=0,g=0,b=0,m=f.matrixWorldInverse;for(let h=0,x=c.length;h<x;h++){let v=c[h];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=n.hemi[b];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),b++}}}return{setup:a,setupView:l,state:n}}function qm(i){let t=new jv(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Jv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qm(i),t.set(s,[a])):r>=o.length?(a=new qm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`,Qv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],tM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ym=new fe,Oc=new H,Hd=new H;function eM(i,t,e){let n=new na,s=new Lt,r=new Lt,o=new Fe,a=new Sf,l=new bf,c={},f=e.maxTextureSize,d={[Cs]:Gn,[Gn]:Cs,[Pn]:Pn},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:$v,fragmentShader:Kv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new zt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let h=this.type;this.render=function(E,C,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===L0&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Yr);let _=i.getRenderTarget(),T=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ss),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=h!==this.type;N&&C.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(F=>F.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,F=E.length;A<F;A++){let k=E[A],G=k.shadow;if(G===void 0){Qt("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let W=G.getFrameExtents();s.multiply(W),r.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/W.x),s.x=r.x*W.x,G.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/W.y),s.y=r.y*W.y,G.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=U,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===aa){if(k.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new pi(s.x,s.y,{format:jr,type:rs,minFilter:_n,magFilter:_n,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new or(s.x,s.y,xi),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=Qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je}else k.isPointLight?(G.map=new Rh(s.x),G.map.depthTexture=new pf(s.x,zi)):(G.map=new pi(s.x,s.y),G.map.depthTexture=new or(s.x,s.y,zi)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=Qi,this.type===Yr?(G.map.depthTexture.compareFunction=U?Th:wh,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je);G.camera.updateProjectionMatrix()}let $=G.map.isWebGLCubeRenderTarget?6:1;for(let at=0;at<$;at++){if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,at),i.clear();else{at===0&&(i.setRenderTarget(G.map),i.clear());let lt=G.getViewport(at);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),R.viewport(o)}if(k.isPointLight){let lt=G.camera,pt=G.matrix,Ct=k.distance||lt.far;Ct!==lt.far&&(lt.far=Ct,lt.updateProjectionMatrix()),Oc.setFromMatrixPosition(k.matrixWorld),lt.position.copy(Oc),Hd.copy(lt.position),Hd.add(Qv[at]),lt.up.copy(tM[at]),lt.lookAt(Hd),lt.updateMatrixWorld(),pt.makeTranslation(-Oc.x,-Oc.y,-Oc.z),Ym.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ym,lt.coordinateSystem,lt.reversedDepth)}else G.updateMatrices(k);n=G.getFrustum(),y(C,M,G.camera,k,this.type)}G.isPointLightShadow!==!0&&this.type===aa&&x(G,M),G.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(_,T,w)};function x(E,C){let M=t.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pi(s.x,s.y,{format:jr,type:rs})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,M,u,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,M,p,b,null)}function v(E,C,M,_){let T=null,w=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)T=w;else if(T=M.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let R=T.uuid,N=C.uuid,A=c[R];A===void 0&&(A={},c[R]=A);let F=A[N];F===void 0&&(F=T.clone(),A[N]=F,C.addEventListener("dispose",S)),T=F}if(T.visible=C.visible,T.wireframe=C.wireframe,_===aa?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:d[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=M}return T}function y(E,C,M,_,T){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===aa)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let N=t.update(E),A=E.material;if(Array.isArray(A)){let F=N.groups;for(let k=0,G=F.length;k<G;k++){let W=F[k],U=A[W.materialIndex];if(U&&U.visible){let $=v(E,U,_,T);E.onBeforeShadow(i,E,C,M,N,$,W),i.renderBufferDirect(M,null,N,$,E,W),E.onAfterShadow(i,E,C,M,N,$,W)}}}else if(A.visible){let F=v(E,A,_,T);E.onBeforeShadow(i,E,C,M,N,F,null),i.renderBufferDirect(M,null,N,F,E,null),E.onAfterShadow(i,E,C,M,N,F,null)}}let R=E.children;for(let N=0,A=R.length;N<A;N++)y(R[N],C,M,_,T)}function S(E){E.target.removeEventListener("dispose",S);for(let M in c){let _=c[M],T=E.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}function nM(i,t){function e(){let et=!1,Rt=new Fe,wt=null,It=new Fe(0,0,0,0);return{setMask:function(Et){wt!==Et&&!et&&(i.colorMask(Et,Et,Et,Et),wt=Et)},setLocked:function(Et){et=Et},setClear:function(Et,_t,kt,Kt,Gt){Gt===!0&&(Et*=Kt,_t*=Kt,kt*=Kt),Rt.set(Et,_t,kt,Kt),It.equals(Rt)===!1&&(i.clearColor(Et,_t,kt,Kt),It.copy(Rt))},reset:function(){et=!1,wt=null,It.set(-1,0,0,0)}}}function n(){let et=!1,Rt=!1,wt=null,It=null,Et=null;return{setReversed:function(_t){if(Rt!==_t){let kt=t.get("EXT_clip_control");_t?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Rt=_t;let Kt=Et;Et=null,this.setClear(Kt)}},getReversed:function(){return Rt},setTest:function(_t){_t?xt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(_t){wt!==_t&&!et&&(i.depthMask(_t),wt=_t)},setFunc:function(_t){if(Rt&&(_t=gm[_t]),It!==_t){switch(_t){case Ql:i.depthFunc(i.NEVER);break;case tf:i.depthFunc(i.ALWAYS);break;case ef:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case nf:i.depthFunc(i.EQUAL);break;case sf:i.depthFunc(i.GEQUAL);break;case rf:i.depthFunc(i.GREATER);break;case of:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=_t}},setLocked:function(_t){et=_t},setClear:function(_t){Et!==_t&&(Et=_t,Rt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){et=!1,wt=null,It=null,Et=null,Rt=!1}}}function s(){let et=!1,Rt=null,wt=null,It=null,Et=null,_t=null,kt=null,Kt=null,Gt=null;return{setTest:function(qt){et||(qt?xt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(qt){Rt!==qt&&!et&&(i.stencilMask(qt),Rt=qt)},setFunc:function(qt,ln,dn){(wt!==qt||It!==ln||Et!==dn)&&(i.stencilFunc(qt,ln,dn),wt=qt,It=ln,Et=dn)},setOp:function(qt,ln,dn){(_t!==qt||kt!==ln||Kt!==dn)&&(i.stencilOp(qt,ln,dn),_t=qt,kt=ln,Kt=dn)},setLocked:function(qt){et=qt},setClear:function(qt){Gt!==qt&&(i.clearStencil(qt),Gt=qt)},reset:function(){et=!1,Rt=null,wt=null,It=null,Et=null,_t=null,kt=null,Kt=null,Gt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,f={},d={},u=new WeakMap,p=[],g=null,b=!1,m=null,h=null,x=null,v=null,y=null,S=null,E=null,C=new te(0,0,0),M=0,_=!1,T=null,w=null,R=null,N=null,A=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=G>=2);let U=null,$={},at=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),pt=new Fe().fromArray(at),Ct=new Fe().fromArray(lt);function Tt(et,Rt,wt,It){let Et=new Uint8Array(4),_t=i.createTexture();i.bindTexture(et,_t),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<wt;kt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Rt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return _t}let rt={};rt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Br),J(!1),j(hd),xt(i.CULL_FACE),B(ss);function xt(et){f[et]!==!0&&(i.enable(et),f[et]=!0)}function gt(et){f[et]!==!1&&(i.disable(et),f[et]=!1)}function ft(et,Rt){return d[et]!==Rt?(i.bindFramebuffer(et,Rt),d[et]=Rt,et===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),et===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function X(et,Rt){let wt=p,It=!1;if(et){wt=u.get(Rt),wt===void 0&&(wt=[],u.set(Rt,wt));let Et=et.textures;if(wt.length!==Et.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,kt=Et.length;_t<kt;_t++)wt[_t]=i.COLOR_ATTACHMENT0+_t;wt.length=Et.length,It=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,It=!0);It&&i.drawBuffers(wt)}function tt(et){return g!==et?(i.useProgram(et),g=et,!0):!1}let Q={[sr]:i.FUNC_ADD,[U0]:i.FUNC_SUBTRACT,[N0]:i.FUNC_REVERSE_SUBTRACT};Q[F0]=i.MIN,Q[O0]=i.MAX;let P={[B0]:i.ZERO,[k0]:i.ONE,[z0]:i.SRC_COLOR,[$l]:i.SRC_ALPHA,[q0]:i.SRC_ALPHA_SATURATE,[W0]:i.DST_COLOR,[G0]:i.DST_ALPHA,[V0]:i.ONE_MINUS_SRC_COLOR,[Kl]:i.ONE_MINUS_SRC_ALPHA,[X0]:i.ONE_MINUS_DST_COLOR,[H0]:i.ONE_MINUS_DST_ALPHA,[Y0]:i.CONSTANT_COLOR,[Z0]:i.ONE_MINUS_CONSTANT_COLOR,[j0]:i.CONSTANT_ALPHA,[J0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(et,Rt,wt,It,Et,_t,kt,Kt,Gt,qt){if(et===ss){b===!0&&(gt(i.BLEND),b=!1);return}if(b===!1&&(xt(i.BLEND),b=!0),et!==D0){if(et!==m||qt!==_){if((h!==sr||y!==sr)&&(i.blendEquation(i.FUNC_ADD),h=sr,y=sr),qt)switch(et){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFunc(i.ONE,i.ONE);break;case ud:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",et);break}else switch(et){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ud:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",et);break}x=null,v=null,S=null,E=null,C.set(0,0,0),M=0,m=et,_=qt}return}Et=Et||Rt,_t=_t||wt,kt=kt||It,(Rt!==h||Et!==y)&&(i.blendEquationSeparate(Q[Rt],Q[Et]),h=Rt,y=Et),(wt!==x||It!==v||_t!==S||kt!==E)&&(i.blendFuncSeparate(P[wt],P[It],P[_t],P[kt]),x=wt,v=It,S=_t,E=kt),(Kt.equals(C)===!1||Gt!==M)&&(i.blendColor(Kt.r,Kt.g,Kt.b,Gt),C.copy(Kt),M=Gt),m=et,_=!1}function Z(et,Rt){et.side===Pn?gt(i.CULL_FACE):xt(i.CULL_FACE);let wt=et.side===Gn;Rt&&(wt=!wt),J(wt),et.blending===Or&&et.transparent===!1?B(ss):B(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let It=et.stencilWrite;a.setTest(It),It&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),ct(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(et){T!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),T=et)}function j(et){et!==I0?(xt(i.CULL_FACE),et!==w&&(et===hd?i.cullFace(i.BACK):et===P0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),w=et}function O(et){et!==R&&(k&&i.lineWidth(et),R=et)}function ct(et,Rt,wt){et?(xt(i.POLYGON_OFFSET_FILL),(N!==Rt||A!==wt)&&(N=Rt,A=wt,o.getReversed()&&(Rt=-Rt),i.polygonOffset(Rt,wt))):gt(i.POLYGON_OFFSET_FILL)}function vt(et){et?xt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function bt(et){et===void 0&&(et=i.TEXTURE0+F-1),U!==et&&(i.activeTexture(et),U=et)}function Mt(et,Rt,wt){wt===void 0&&(U===null?wt=i.TEXTURE0+F-1:wt=U);let It=$[wt];It===void 0&&(It={type:void 0,texture:void 0},$[wt]=It),(It.type!==et||It.texture!==Rt)&&(U!==wt&&(i.activeTexture(wt),U=wt),i.bindTexture(et,Rt||rt[et]),It.type=et,It.texture=Rt)}function V(){let et=$[U];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch(et){ee("WebGLState:",et)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(et){ee("WebGLState:",et)}}function q(){try{i.texSubImage2D(...arguments)}catch(et){ee("WebGLState:",et)}}function it(){try{i.texSubImage3D(...arguments)}catch(et){ee("WebGLState:",et)}}function D(){try{i.compressedTexSubImage2D(...arguments)}catch(et){ee("WebGLState:",et)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(et){ee("WebGLState:",et)}}function K(){try{i.texStorage2D(...arguments)}catch(et){ee("WebGLState:",et)}}function nt(){try{i.texStorage3D(...arguments)}catch(et){ee("WebGLState:",et)}}function ut(){try{i.texImage2D(...arguments)}catch(et){ee("WebGLState:",et)}}function st(){try{i.texImage3D(...arguments)}catch(et){ee("WebGLState:",et)}}function mt(et){pt.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),pt.copy(et))}function St(et){Ct.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),Ct.copy(et))}function Pt(et,Rt){let wt=c.get(Rt);wt===void 0&&(wt=new WeakMap,c.set(Rt,wt));let It=wt.get(et);It===void 0&&(It=i.getUniformBlockIndex(Rt,et.name),wt.set(et,It))}function At(et,Rt){let It=c.get(Rt).get(et);l.get(Rt)!==It&&(i.uniformBlockBinding(Rt,It,et.__bindingPointIndex),l.set(Rt,It))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},U=null,$={},d={},u=new WeakMap,p=[],g=null,b=!1,m=null,h=null,x=null,v=null,y=null,S=null,E=null,C=new te(0,0,0),M=0,_=!1,T=null,w=null,R=null,N=null,A=null,pt.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:gt,bindFramebuffer:ft,drawBuffers:X,useProgram:tt,setBlending:B,setMaterial:Z,setFlipSided:J,setCullFace:j,setLineWidth:O,setPolygonOffset:ct,setScissorTest:vt,activeTexture:bt,bindTexture:Mt,unbindTexture:V,compressedTexImage2D:I,compressedTexImage3D:L,texImage2D:ut,texImage3D:st,updateUBOMapping:Pt,uniformBlockBinding:At,texStorage2D:K,texStorage3D:nt,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:D,compressedTexSubImage3D:Y,scissor:mt,viewport:St,reset:Vt}}function iM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,f=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(V,I){return p?new OffscreenCanvas(V,I):Qa("canvas")}function b(V,I,L){let q=1,it=Mt(V);if((it.width>L||it.height>L)&&(q=L/Math.max(it.width,it.height)),q<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let D=Math.floor(q*it.width),Y=Math.floor(q*it.height);d===void 0&&(d=g(D,Y));let K=I?g(D,Y):d;return K.width=D,K.height=Y,K.getContext("2d").drawImage(V,0,0,D,Y),Qt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+D+"x"+Y+")."),K}else return"data"in V&&Qt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),V;return V}function m(V){return V.generateMipmaps}function h(V){i.generateMipmap(V)}function x(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(V,I,L,q,it=!1){if(V!==null){if(i[V]!==void 0)return i[V];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let D=I;if(I===i.RED&&(L===i.FLOAT&&(D=i.R32F),L===i.HALF_FLOAT&&(D=i.R16F),L===i.UNSIGNED_BYTE&&(D=i.R8)),I===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.R8UI),L===i.UNSIGNED_SHORT&&(D=i.R16UI),L===i.UNSIGNED_INT&&(D=i.R32UI),L===i.BYTE&&(D=i.R8I),L===i.SHORT&&(D=i.R16I),L===i.INT&&(D=i.R32I)),I===i.RG&&(L===i.FLOAT&&(D=i.RG32F),L===i.HALF_FLOAT&&(D=i.RG16F),L===i.UNSIGNED_BYTE&&(D=i.RG8)),I===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RG8UI),L===i.UNSIGNED_SHORT&&(D=i.RG16UI),L===i.UNSIGNED_INT&&(D=i.RG32UI),L===i.BYTE&&(D=i.RG8I),L===i.SHORT&&(D=i.RG16I),L===i.INT&&(D=i.RG32I)),I===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RGB8UI),L===i.UNSIGNED_SHORT&&(D=i.RGB16UI),L===i.UNSIGNED_INT&&(D=i.RGB32UI),L===i.BYTE&&(D=i.RGB8I),L===i.SHORT&&(D=i.RGB16I),L===i.INT&&(D=i.RGB32I)),I===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),L===i.UNSIGNED_INT&&(D=i.RGBA32UI),L===i.BYTE&&(D=i.RGBA8I),L===i.SHORT&&(D=i.RGBA16I),L===i.INT&&(D=i.RGBA32I)),I===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),I===i.RGBA){let Y=it?Ka:ge.getTransfer(q);L===i.FLOAT&&(D=i.RGBA32F),L===i.HALF_FLOAT&&(D=i.RGBA16F),L===i.UNSIGNED_BYTE&&(D=Y===Se?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function y(V,I){let L;return V?I===null||I===zi||I===la?L=i.DEPTH24_STENCIL8:I===xi?L=i.DEPTH32F_STENCIL8:I===ca&&(L=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===zi||I===la?L=i.DEPTH_COMPONENT24:I===xi?L=i.DEPTH_COMPONENT32F:I===ca&&(L=i.DEPTH_COMPONENT16),L}function S(V,I){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==Je&&V.minFilter!==_n?Math.log2(Math.max(I.width,I.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?I.mipmaps.length:1}function E(V){let I=V.target;I.removeEventListener("dispose",E),M(I),I.isVideoTexture&&f.delete(I)}function C(V){let I=V.target;I.removeEventListener("dispose",C),T(I)}function M(V){let I=n.get(V);if(I.__webglInit===void 0)return;let L=V.source,q=u.get(L);if(q){let it=q[I.__cacheKey];it.usedTimes--,it.usedTimes===0&&_(V),Object.keys(q).length===0&&u.delete(L)}n.remove(V)}function _(V){let I=n.get(V);i.deleteTexture(I.__webglTexture);let L=V.source,q=u.get(L);delete q[I.__cacheKey],o.memory.textures--}function T(V){let I=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(I.__webglFramebuffer[q]))for(let it=0;it<I.__webglFramebuffer[q].length;it++)i.deleteFramebuffer(I.__webglFramebuffer[q][it]);else i.deleteFramebuffer(I.__webglFramebuffer[q]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[q])}else{if(Array.isArray(I.__webglFramebuffer))for(let q=0;q<I.__webglFramebuffer.length;q++)i.deleteFramebuffer(I.__webglFramebuffer[q]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let q=0;q<I.__webglColorRenderbuffer.length;q++)I.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[q]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let L=V.textures;for(let q=0,it=L.length;q<it;q++){let D=n.get(L[q]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(L[q])}n.remove(V)}let w=0;function R(){w=0}function N(){let V=w;return V>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),w+=1,V}function A(V){let I=[];return I.push(V.wrapS),I.push(V.wrapT),I.push(V.wrapR||0),I.push(V.magFilter),I.push(V.minFilter),I.push(V.anisotropy),I.push(V.internalFormat),I.push(V.format),I.push(V.type),I.push(V.generateMipmaps),I.push(V.premultiplyAlpha),I.push(V.flipY),I.push(V.unpackAlignment),I.push(V.colorSpace),I.join()}function F(V,I){let L=n.get(V);if(V.isVideoTexture&&vt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&L.__version!==V.version){let q=V.image;if(q===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(L,V,I);return}}else V.isExternalTexture&&(L.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+I)}function k(V,I){let L=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&L.__version!==V.version){rt(L,V,I);return}else V.isExternalTexture&&(L.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+I)}function G(V,I){let L=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&L.__version!==V.version){rt(L,V,I);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+I)}function W(V,I){let L=n.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&L.__version!==V.version){xt(L,V,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+I)}let U={[af]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[cf]:i.MIRRORED_REPEAT},$={[Je]:i.NEAREST,[tm]:i.NEAREST_MIPMAP_NEAREST,[Pc]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Of]:i.LINEAR_MIPMAP_NEAREST,[fr]:i.LINEAR_MIPMAP_LINEAR},at={[am]:i.NEVER,[um]:i.ALWAYS,[cm]:i.LESS,[wh]:i.LEQUAL,[lm]:i.EQUAL,[Th]:i.GEQUAL,[fm]:i.GREATER,[hm]:i.NOTEQUAL};function lt(V,I){if(I.type===xi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===_n||I.magFilter===Of||I.magFilter===Pc||I.magFilter===fr||I.minFilter===_n||I.minFilter===Of||I.minFilter===Pc||I.minFilter===fr)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,U[I.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,U[I.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,U[I.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,$[I.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,$[I.minFilter]),I.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,at[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Je||I.minFilter!==Pc&&I.minFilter!==fr||I.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function pt(V,I){let L=!1;V.__webglInit===void 0&&(V.__webglInit=!0,I.addEventListener("dispose",E));let q=I.source,it=u.get(q);it===void 0&&(it={},u.set(q,it));let D=A(I);if(D!==V.__cacheKey){it[D]===void 0&&(it[D]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),it[D].usedTimes++;let Y=it[V.__cacheKey];Y!==void 0&&(it[V.__cacheKey].usedTimes--,Y.usedTimes===0&&_(I)),V.__cacheKey=D,V.__webglTexture=it[D].texture}return L}function Ct(V,I,L){return Math.floor(Math.floor(V/L)/I)}function Tt(V,I,L,q){let D=V.updateRanges;if(D.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,L,q,I.data);else{D.sort((st,mt)=>st.start-mt.start);let Y=0;for(let st=1;st<D.length;st++){let mt=D[Y],St=D[st],Pt=mt.start+mt.count,At=Ct(St.start,I.width,4),Vt=Ct(mt.start,I.width,4);St.start<=Pt+1&&At===Vt&&Ct(St.start+St.count-1,I.width,4)===At?mt.count=Math.max(mt.count,St.start+St.count-mt.start):(++Y,D[Y]=St)}D.length=Y+1;let K=i.getParameter(i.UNPACK_ROW_LENGTH),nt=i.getParameter(i.UNPACK_SKIP_PIXELS),ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let st=0,mt=D.length;st<mt;st++){let St=D[st],Pt=Math.floor(St.start/4),At=Math.ceil(St.count/4),Vt=Pt%I.width,et=Math.floor(Pt/I.width),Rt=At,wt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,et),e.texSubImage2D(i.TEXTURE_2D,0,Vt,et,Rt,wt,L,q,I.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,K),i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function rt(V,I,L){let q=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(q=i.TEXTURE_3D);let it=pt(V,I),D=I.source;e.bindTexture(q,V.__webglTexture,i.TEXTURE0+L);let Y=n.get(D);if(D.version!==Y.__version||it===!0){e.activeTexture(i.TEXTURE0+L);let K=ge.getPrimaries(ge.workingColorSpace),nt=I.colorSpace===Ns?null:ge.getPrimaries(I.colorSpace),ut=I.colorSpace===Ns||K===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let st=b(I.image,!1,s.maxTextureSize);st=bt(I,st);let mt=r.convert(I.format,I.colorSpace),St=r.convert(I.type),Pt=v(I.internalFormat,mt,St,I.colorSpace,I.isVideoTexture);lt(q,I);let At,Vt=I.mipmaps,et=I.isVideoTexture!==!0,Rt=Y.__version===void 0||it===!0,wt=D.dataReady,It=S(I,st);if(I.isDepthTexture)Pt=y(I.format===hr,I.type),Rt&&(et?e.texStorage2D(i.TEXTURE_2D,1,Pt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Pt,st.width,st.height,0,mt,St,null));else if(I.isDataTexture)if(Vt.length>0){et&&Rt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,Vt[0].width,Vt[0].height);for(let Et=0,_t=Vt.length;Et<_t;Et++)At=Vt[Et],et?wt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,At.width,At.height,mt,St,At.data):e.texImage2D(i.TEXTURE_2D,Et,Pt,At.width,At.height,0,mt,St,At.data);I.generateMipmaps=!1}else et?(Rt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,st.width,st.height),wt&&Tt(I,st,mt,St)):e.texImage2D(i.TEXTURE_2D,0,Pt,st.width,st.height,0,mt,St,st.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){et&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Pt,Vt[0].width,Vt[0].height,st.depth);for(let Et=0,_t=Vt.length;Et<_t;Et++)if(At=Vt[Et],I.format!==_i)if(mt!==null)if(et){if(wt)if(I.layerUpdates.size>0){let kt=Od(At.width,At.height,I.format,I.type);for(let Kt of I.layerUpdates){let Gt=At.data.subarray(Kt*kt/At.data.BYTES_PER_ELEMENT,(Kt+1)*kt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,Kt,At.width,At.height,1,mt,Gt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,At.width,At.height,st.depth,mt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,Pt,At.width,At.height,st.depth,0,At.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,At.width,At.height,st.depth,mt,St,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,Pt,At.width,At.height,st.depth,0,mt,St,At.data)}else{et&&Rt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,Vt[0].width,Vt[0].height);for(let Et=0,_t=Vt.length;Et<_t;Et++)At=Vt[Et],I.format!==_i?mt!==null?et?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,At.width,At.height,mt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,Pt,At.width,At.height,0,At.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?wt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,At.width,At.height,mt,St,At.data):e.texImage2D(i.TEXTURE_2D,Et,Pt,At.width,At.height,0,mt,St,At.data)}else if(I.isDataArrayTexture)if(et){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Pt,st.width,st.height,st.depth),wt)if(I.layerUpdates.size>0){let Et=Od(st.width,st.height,I.format,I.type);for(let _t of I.layerUpdates){let kt=st.data.subarray(_t*Et/st.data.BYTES_PER_ELEMENT,(_t+1)*Et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,st.width,st.height,1,mt,St,kt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,St,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,st.width,st.height,st.depth,0,mt,St,st.data);else if(I.isData3DTexture)et?(Rt&&e.texStorage3D(i.TEXTURE_3D,It,Pt,st.width,st.height,st.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,St,st.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,st.width,st.height,st.depth,0,mt,St,st.data);else if(I.isFramebufferTexture){if(Rt)if(et)e.texStorage2D(i.TEXTURE_2D,It,Pt,st.width,st.height);else{let Et=st.width,_t=st.height;for(let kt=0;kt<It;kt++)e.texImage2D(i.TEXTURE_2D,kt,Pt,Et,_t,0,mt,St,null),Et>>=1,_t>>=1}}else if(Vt.length>0){if(et&&Rt){let Et=Mt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,It,Pt,Et.width,Et.height)}for(let Et=0,_t=Vt.length;Et<_t;Et++)At=Vt[Et],et?wt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,mt,St,At):e.texImage2D(i.TEXTURE_2D,Et,Pt,mt,St,At);I.generateMipmaps=!1}else if(et){if(Rt){let Et=Mt(st);e.texStorage2D(i.TEXTURE_2D,It,Pt,Et.width,Et.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,St,st)}else e.texImage2D(i.TEXTURE_2D,0,Pt,mt,St,st);m(I)&&h(q),Y.__version=D.version,I.onUpdate&&I.onUpdate(I)}V.__version=I.version}function xt(V,I,L){if(I.image.length!==6)return;let q=pt(V,I),it=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+L);let D=n.get(it);if(it.version!==D.__version||q===!0){e.activeTexture(i.TEXTURE0+L);let Y=ge.getPrimaries(ge.workingColorSpace),K=I.colorSpace===Ns?null:ge.getPrimaries(I.colorSpace),nt=I.colorSpace===Ns||Y===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ut=I.isCompressedTexture||I.image[0].isCompressedTexture,st=I.image[0]&&I.image[0].isDataTexture,mt=[];for(let _t=0;_t<6;_t++)!ut&&!st?mt[_t]=b(I.image[_t],!0,s.maxCubemapSize):mt[_t]=st?I.image[_t].image:I.image[_t],mt[_t]=bt(I,mt[_t]);let St=mt[0],Pt=r.convert(I.format,I.colorSpace),At=r.convert(I.type),Vt=v(I.internalFormat,Pt,At,I.colorSpace),et=I.isVideoTexture!==!0,Rt=D.__version===void 0||q===!0,wt=it.dataReady,It=S(I,St);lt(i.TEXTURE_CUBE_MAP,I);let Et;if(ut){et&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Vt,St.width,St.height);for(let _t=0;_t<6;_t++){Et=mt[_t].mipmaps;for(let kt=0;kt<Et.length;kt++){let Kt=Et[kt];I.format!==_i?Pt!==null?et?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt,0,0,Kt.width,Kt.height,Pt,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt,Vt,Kt.width,Kt.height,0,Kt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt,0,0,Kt.width,Kt.height,Pt,At,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt,Vt,Kt.width,Kt.height,0,Pt,At,Kt.data)}}}else{if(Et=I.mipmaps,et&&Rt){Et.length>0&&It++;let _t=Mt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Vt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(st){et?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,mt[_t].width,mt[_t].height,Pt,At,mt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Vt,mt[_t].width,mt[_t].height,0,Pt,At,mt[_t].data);for(let kt=0;kt<Et.length;kt++){let Gt=Et[kt].image[_t].image;et?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt+1,0,0,Gt.width,Gt.height,Pt,At,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt+1,Vt,Gt.width,Gt.height,0,Pt,At,Gt.data)}}else{et?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt,At,mt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Vt,Pt,At,mt[_t]);for(let kt=0;kt<Et.length;kt++){let Kt=Et[kt];et?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt+1,0,0,Pt,At,Kt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,kt+1,Vt,Pt,At,Kt.image[_t])}}}m(I)&&h(i.TEXTURE_CUBE_MAP),D.__version=it.version,I.onUpdate&&I.onUpdate(I)}V.__version=I.version}function gt(V,I,L,q,it,D){let Y=r.convert(L.format,L.colorSpace),K=r.convert(L.type),nt=v(L.internalFormat,Y,K,L.colorSpace),ut=n.get(I),st=n.get(L);if(st.__renderTarget=I,!ut.__hasExternalTextures){let mt=Math.max(1,I.width>>D),St=Math.max(1,I.height>>D);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,D,nt,mt,St,I.depth,0,Y,K,null):e.texImage2D(it,D,nt,mt,St,0,Y,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),ct(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,it,st.__webglTexture,0,O(I)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,it,st.__webglTexture,D),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(V,I,L){if(i.bindRenderbuffer(i.RENDERBUFFER,V),I.depthBuffer){let q=I.depthTexture,it=q&&q.isDepthTexture?q.type:null,D=y(I.stencilBuffer,it),Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(I),D,I.width,I.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(I),D,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,V)}else{let q=I.textures;for(let it=0;it<q.length;it++){let D=q[it],Y=r.convert(D.format,D.colorSpace),K=r.convert(D.type),nt=v(D.internalFormat,Y,K,D.colorSpace);ct(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(I),nt,I.width,I.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(I),nt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,nt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(V,I,L){let q=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(I.depthTexture);if(it.__renderTarget=I,(!it.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),q){if(it.__webglInit===void 0&&(it.__webglInit=!0,I.depthTexture.addEventListener("dispose",E)),it.__webglTexture===void 0){it.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),lt(i.TEXTURE_CUBE_MAP,I.depthTexture);let ut=r.convert(I.depthTexture.format),st=r.convert(I.depthTexture.type),mt;I.depthTexture.format===Qi?mt=i.DEPTH_COMPONENT24:I.depthTexture.format===hr&&(mt=i.DEPTH24_STENCIL8);for(let St=0;St<6;St++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,I.width,I.height,0,ut,st,null)}}else F(I.depthTexture,0);let D=it.__webglTexture,Y=O(I),K=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,nt=I.depthTexture.format===hr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===Qi)ct(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,D,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,D,0);else if(I.depthTexture.format===hr)ct(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,D,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,D,0);else throw new Error("Unknown depthTexture format")}function tt(V){let I=n.get(V),L=V.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==V.depthTexture){let q=V.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),q){let it=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,q.removeEventListener("dispose",it)};q.addEventListener("dispose",it),I.__depthDisposeCallback=it}I.__boundDepthTexture=q}if(V.depthTexture&&!I.__autoAllocateDepthBuffer)if(L)for(let q=0;q<6;q++)X(I.__webglFramebuffer[q],V,q);else{let q=V.texture.mipmaps;q&&q.length>0?X(I.__webglFramebuffer[0],V,0):X(I.__webglFramebuffer,V,0)}else if(L){I.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[q]),I.__webglDepthbuffer[q]===void 0)I.__webglDepthbuffer[q]=i.createRenderbuffer(),ft(I.__webglDepthbuffer[q],V,!1);else{let it=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=I.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,D)}}else{let q=V.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),ft(I.__webglDepthbuffer,V,!1);else{let it=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,D)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(V,I,L){let q=n.get(V);I!==void 0&&gt(q.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&tt(V)}function P(V){let I=V.texture,L=n.get(V),q=n.get(I);V.addEventListener("dispose",C);let it=V.textures,D=V.isWebGLCubeRenderTarget===!0,Y=it.length>1;if(Y||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=I.version,o.memory.textures++),D){L.__webglFramebuffer=[];for(let K=0;K<6;K++)if(I.mipmaps&&I.mipmaps.length>0){L.__webglFramebuffer[K]=[];for(let nt=0;nt<I.mipmaps.length;nt++)L.__webglFramebuffer[K][nt]=i.createFramebuffer()}else L.__webglFramebuffer[K]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){L.__webglFramebuffer=[];for(let K=0;K<I.mipmaps.length;K++)L.__webglFramebuffer[K]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(Y)for(let K=0,nt=it.length;K<nt;K++){let ut=n.get(it[K]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&ct(V)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let K=0;K<it.length;K++){let nt=it[K];L.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[K]);let ut=r.convert(nt.format,nt.colorSpace),st=r.convert(nt.type),mt=v(nt.internalFormat,ut,st,nt.colorSpace,V.isXRRenderTarget===!0),St=O(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,mt,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,L.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(L.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),lt(i.TEXTURE_CUBE_MAP,I);for(let K=0;K<6;K++)if(I.mipmaps&&I.mipmaps.length>0)for(let nt=0;nt<I.mipmaps.length;nt++)gt(L.__webglFramebuffer[K][nt],V,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,nt);else gt(L.__webglFramebuffer[K],V,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);m(I)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let K=0,nt=it.length;K<nt;K++){let ut=it[K],st=n.get(ut),mt=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(mt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),lt(mt,ut),gt(L.__webglFramebuffer,V,ut,i.COLOR_ATTACHMENT0+K,mt,0),m(ut)&&h(mt)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(K=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,q.__webglTexture),lt(K,I),I.mipmaps&&I.mipmaps.length>0)for(let nt=0;nt<I.mipmaps.length;nt++)gt(L.__webglFramebuffer[nt],V,I,i.COLOR_ATTACHMENT0,K,nt);else gt(L.__webglFramebuffer,V,I,i.COLOR_ATTACHMENT0,K,0);m(I)&&h(K),e.unbindTexture()}V.depthBuffer&&tt(V)}function B(V){let I=V.textures;for(let L=0,q=I.length;L<q;L++){let it=I[L];if(m(it)){let D=x(V),Y=n.get(it).__webglTexture;e.bindTexture(D,Y),h(D),e.unbindTexture()}}}let Z=[],J=[];function j(V){if(V.samples>0){if(ct(V)===!1){let I=V.textures,L=V.width,q=V.height,it=i.COLOR_BUFFER_BIT,D=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(V),K=I.length>1;if(K)for(let ut=0;ut<I.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let nt=V.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let ut=0;ut<I.length;ut++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ut]);let st=n.get(I[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,L,q,0,0,L,q,it,i.NEAREST),l===!0&&(Z.length=0,J.length=0,Z.push(i.COLOR_ATTACHMENT0+ut),V.depthBuffer&&V.resolveDepthBuffer===!1&&(Z.push(D),J.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ut=0;ut<I.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ut]);let st=n.get(I[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&l){let I=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function O(V){return Math.min(s.maxSamples,V.samples)}function ct(V){let I=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function vt(V){let I=o.render.frame;f.get(V)!==I&&(f.set(V,I),V.update())}function bt(V,I){let L=V.colorSpace,q=V.format,it=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||L!==kr&&L!==Ns&&(ge.getTransfer(L)===Se?(q!==_i||it!==Jn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",L)),I}function Mt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=F,this.setTexture2DArray=k,this.setTexture3D=G,this.setTextureCube=W,this.rebindTextures=Q,this.setupRenderTarget=P,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ct,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function sM(i,t){function e(n,s=Ns){let r,o=ge.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===kf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ad)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bd)return i.BYTE;if(n===wd)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===Bf)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===Ed)return i.ALPHA;if(n===Cd)return i.RGB;if(n===_i)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Vf)return i.RED;if(n===Gf)return i.RED_INTEGER;if(n===jr)return i.RG;if(n===Hf)return i.RG_INTEGER;if(n===Wf)return i.RGBA_INTEGER;if(n===Lc||n===Dc||n===Uc||n===Nc)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xf||n===qf||n===Yf||n===Zf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jf||n===Jf||n===$f||n===Kf||n===Qf||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jf||n===Jf)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$f)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kf)return r.COMPRESSED_R11_EAC;if(n===Qf)return r.COMPRESSED_SIGNED_R11_EAC;if(n===th)return r.COMPRESSED_RG11_EAC;if(n===eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===fh||n===hh||n===uh||n===dh||n===ph||n===mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ih)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ah)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ch)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ph)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gh||n===xh||n===_h)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gh)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yh||n===vh||n===Mh||n===Sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===la?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oM=`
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

}`,$d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:rM,fragmentShader:oM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new $d,h={},x=e.getContextAttributes(),v=null,y=null,S=[],E=[],C=new Lt,M=null,_=new xn;_.viewport=new Fe;let T=new xn;T.viewport=new Fe;let w=[_,T],R=new Lf,N=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let xt=S[rt];return xt===void 0&&(xt=new $o,S[rt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(rt){let xt=S[rt];return xt===void 0&&(xt=new $o,S[rt]=xt),xt.getGripSpace()},this.getHand=function(rt){let xt=S[rt];return xt===void 0&&(xt=new $o,S[rt]=xt),xt.getHandSpace()};function F(rt){let xt=E.indexOf(rt.inputSource);if(xt===-1)return;let gt=S[xt];gt!==void 0&&(gt.update(rt.inputSource,rt.frame,c||o),gt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",G);for(let rt=0;rt<S.length;rt++){let xt=E[rt];xt!==null&&(E[rt]=null,S[rt].disconnect(xt))}N=null,A=null,m.reset();for(let rt in h)delete h[rt];t.setRenderTarget(v),p=null,u=null,d=null,s=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,ft=null,X=null;x.depth&&(X=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=x.stencil?hr:Qi,ft=x.stencil?la:zi);let tt={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new pi(u.textureWidth,u.textureHeight,{format:_i,type:Jn,depthTexture:new or(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new pi(p.framebufferWidth,p.framebufferHeight,{format:_i,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(rt){for(let xt=0;xt<rt.removed.length;xt++){let gt=rt.removed[xt],ft=E.indexOf(gt);ft>=0&&(E[ft]=null,S[ft].disconnect(gt))}for(let xt=0;xt<rt.added.length;xt++){let gt=rt.added[xt],ft=E.indexOf(gt);if(ft===-1){for(let tt=0;tt<S.length;tt++)if(tt>=E.length){E.push(gt),ft=tt;break}else if(E[tt]===null){E[tt]=gt,ft=tt;break}if(ft===-1)break}let X=S[ft];X&&X.connect(gt)}}let W=new H,U=new H;function $(rt,xt,gt){W.setFromMatrixPosition(xt.matrixWorld),U.setFromMatrixPosition(gt.matrixWorld);let ft=W.distanceTo(U),X=xt.projectionMatrix.elements,tt=gt.projectionMatrix.elements,Q=X[14]/(X[10]-1),P=X[14]/(X[10]+1),B=(X[9]+1)/X[5],Z=(X[9]-1)/X[5],J=(X[8]-1)/X[0],j=(tt[8]+1)/tt[0],O=Q*J,ct=Q*j,vt=ft/(-J+j),bt=vt*-J;if(xt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(bt),rt.translateZ(vt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),X[10]===-1)rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let Mt=Q+vt,V=P+vt,I=O-bt,L=ct+(ft-bt),q=B*P/V*Mt,it=Z*P/V*Mt;rt.projectionMatrix.makePerspective(I,L,q,it,Mt,V),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function at(rt,xt){xt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(xt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let xt=rt.near,gt=rt.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),R.near=T.near=_.near=xt,R.far=T.far=_.far=gt,(N!==R.near||A!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,A=R.far),R.layers.mask=rt.layers.mask|6,_.layers.mask=R.layers.mask&-5,T.layers.mask=R.layers.mask&-3;let ft=rt.parent,X=R.cameras;at(R,ft);for(let tt=0;tt<X.length;tt++)at(X[tt],ft);X.length===2?$(R,_,T):R.projectionMatrix.copy(_.projectionMatrix),lt(rt,R,ft)};function lt(rt,xt,gt){gt===null?rt.matrix.copy(xt.matrixWorld):(rt.matrix.copy(gt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(xt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Zo*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(rt){l=rt,u!==null&&(u.fixedFoveation=rt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(rt){return h[rt]};let pt=null;function Ct(rt,xt){if(f=xt.getViewerPose(c||o),g=xt,f!==null){let gt=f.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ft=!1;gt.length!==R.cameras.length&&(R.cameras.length=0,ft=!0);for(let P=0;P<gt.length;P++){let B=gt[P],Z=null;if(p!==null)Z=p.getViewport(B);else{let j=d.getViewSubImage(u,B);Z=j.viewport,P===0&&(t.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(y))}let J=w[P];J===void 0&&(J=new xn,J.layers.enable(P),J.viewport=new Fe,w[P]=J),J.matrix.fromArray(B.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(B.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),P===0&&(R.matrix.copy(J.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ft===!0&&R.cameras.push(J)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let P=d.getDepthInformation(gt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(X&&X.includes("camera-access")&&b){t.state.unbindTexture(),d=n.getBinding();for(let P=0;P<gt.length;P++){let B=gt[P].camera;if(B){let Z=h[B];Z||(Z=new fc,h[B]=Z);let J=d.getCameraImage(B);Z.sourceTexture=J}}}}for(let gt=0;gt<S.length;gt++){let ft=E[gt],X=S[gt];ft!==null&&X!==void 0&&X.update(ft,xt,c||o)}pt&&pt(rt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Tt=new Zm;Tt.setAnimationLoop(Ct),this.setAnimationLoop=function(rt){pt=rt},this.dispose=function(){}}},Kr=new rn,aM=new fe;function cM(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Ud(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,x,v,y){h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),b(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,x,v):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Gn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Gn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let x=t.get(h),v=x.envMap,y=x.envMapRotation;v&&(m.envMap.value=v,Kr.copy(y),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),m.envMapRotation.value.setFromMatrix4(aM.makeRotationFromEuler(Kr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,x,v){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=v*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function b(m,h){let x=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lM(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function c(x,v){let y=s[x.id];y===void 0&&(g(x),y=f(x),s[x.id]=y,x.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(x,S);let E=t.render.frame;r[x.id]!==E&&(u(x),r[x.id]=E)}function f(x){let v=d();x.__bindingPointIndex=v;let y=i.createBuffer(),S=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let v=s[x.id],y=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,C=y.length;E<C;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,T=M.length;_<T;_++){let w=M[_];if(p(w,E,_,S)===!0){let R=w.__offset,N=Array.isArray(w.value)?w.value:[w.value],A=0;for(let F=0;F<N.length;F++){let k=N[F],G=b(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,R+A,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,v,y,S){let E=x.value,C=v+"_"+y;if(S[C]===void 0)return typeof E=="number"||typeof E=="boolean"?S[C]=E:S[C]=E.clone(),!0;{let M=S[C];if(typeof E=="number"||typeof E=="boolean"){if(M!==E)return S[C]=E,!0}else if(M.equals(E)===!1)return M.copy(E),!0}return!1}function g(x){let v=x.uniforms,y=0,S=16;for(let C=0,M=v.length;C<M;C++){let _=Array.isArray(v[C])?v[C]:[v[C]];for(let T=0,w=_.length;T<w;T++){let R=_[T],N=Array.isArray(R.value)?R.value:[R.value];for(let A=0,F=N.length;A<F;A++){let k=N[A],G=b(k),W=y%S,U=W%G.boundary,$=W+U;y+=U,$!==0&&S-$<G.storage&&(y+=S-$),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=G.storage}}}let E=y%S;return E>0&&(y+=S-E),x.__size=y,x.__cache={},this}function b(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Qt("WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function h(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var fM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function hM(){return os===null&&(os=new ns(fM,16,16,jr,rs),os.name="DFG_LUT",os.minFilter=_n,os.magFilter=_n,os.wrapS=Ki,os.wrapT=Ki,os.generateMipmaps=!1,os.needsUpdate=!0),os}var Ih=class{constructor(t={}){let{canvas:e=dm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Jn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let b=p,m=new Set([Wf,Hf,Gf]),h=new Set([Jn,zi,ca,la,kf,zf]),x=new Uint32Array(4),v=new Int32Array(4),y=null,S=null,E=[],C=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=qe;let w=0,R=0,N=null,A=-1,F=null,k=new Fe,G=new Fe,W=null,U=new te(0),$=0,at=e.width,lt=e.height,pt=1,Ct=null,Tt=null,rt=new Fe(0,0,at,lt),xt=new Fe(0,0,at,lt),gt=!1,ft=new na,X=!1,tt=!1,Q=new fe,P=new H,B=new Fe,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function j(){return N===null?pt:1}let O=n;function ct(z,ot){return e.getContext(z,ot)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),O===null){let ot="webgl2";if(O=ct(ot,z),O===null)throw ct(ot)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw ee("WebGLRenderer: "+z.message),z}let vt,bt,Mt,V,I,L,q,it,D,Y,K,nt,ut,st,mt,St,Pt,At,Vt,et,Rt,wt,It;function Et(){vt=new y3(O),vt.init(),Rt=new sM(O,vt),bt=new h3(O,vt,t,Rt),Mt=new nM(O,vt),bt.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),V=new S3(O),I=new Gv,L=new iM(O,vt,Mt,I,bt,Rt,V),q=new _3(_),it=new E2(O),wt=new l3(O,it),D=new v3(O,it,V,wt),Y=new w3(O,D,it,wt,V),At=new b3(O,bt,L),mt=new u3(I),K=new Vv(_,q,vt,bt,wt,mt),nt=new cM(_,I),ut=new Wv,st=new Jv(vt),Pt=new c3(_,q,Mt,Y,g,l),St=new eM(_,Y,bt),It=new lM(O,V,bt,Mt),Vt=new f3(O,vt,V),et=new M3(O,vt,V),V.programs=K.programs,_.capabilities=bt,_.extensions=vt,_.properties=I,_.renderLists=ut,_.shadowMap=St,_.state=Mt,_.info=V}Et(),b!==Jn&&(M=new A3(b,e.width,e.height,s,r));let _t=new Kd(_,O);this.xr=_t,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let z=vt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=vt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(z){z!==void 0&&(pt=z,this.setSize(at,lt,!1))},this.getSize=function(z){return z.set(at,lt)},this.setSize=function(z,ot,yt=!0){if(_t.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=z,lt=ot,e.width=Math.floor(z*pt),e.height=Math.floor(ot*pt),yt===!0&&(e.style.width=z+"px",e.style.height=ot+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,z,ot)},this.getDrawingBufferSize=function(z){return z.set(at*pt,lt*pt).floor()},this.setDrawingBufferSize=function(z,ot,yt){at=z,lt=ot,pt=yt,e.width=Math.floor(z*yt),e.height=Math.floor(ot*yt),this.setViewport(0,0,z,ot)},this.setEffects=function(z){if(b===Jn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let ot=0;ot<z.length;ot++)if(z[ot].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(k)},this.getViewport=function(z){return z.copy(rt)},this.setViewport=function(z,ot,yt,dt){z.isVector4?rt.set(z.x,z.y,z.z,z.w):rt.set(z,ot,yt,dt),Mt.viewport(k.copy(rt).multiplyScalar(pt).round())},this.getScissor=function(z){return z.copy(xt)},this.setScissor=function(z,ot,yt,dt){z.isVector4?xt.set(z.x,z.y,z.z,z.w):xt.set(z,ot,yt,dt),Mt.scissor(G.copy(xt).multiplyScalar(pt).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(z){Mt.setScissorTest(gt=z)},this.setOpaqueSort=function(z){Ct=z},this.setTransparentSort=function(z){Tt=z},this.getClearColor=function(z){return z.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(z=!0,ot=!0,yt=!0){let dt=0;if(z){let ht=!1;if(N!==null){let Ft=N.texture.format;ht=m.has(Ft)}if(ht){let Ft=N.texture.type,Ht=h.has(Ft),Ot=Pt.getClearColor(),Yt=Pt.getClearAlpha(),jt=Ot.r,se=Ot.g,ce=Ot.b;Ht?(x[0]=jt,x[1]=se,x[2]=ce,x[3]=Yt,O.clearBufferuiv(O.COLOR,0,x)):(v[0]=jt,v[1]=se,v[2]=ce,v[3]=Yt,O.clearBufferiv(O.COLOR,0,v))}else dt|=O.COLOR_BUFFER_BIT}ot&&(dt|=O.DEPTH_BUFFER_BIT),yt&&(dt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&O.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Pt.dispose(),ut.dispose(),st.dispose(),I.dispose(),q.dispose(),Y.dispose(),wt.dispose(),It.dispose(),K.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",bi),_t.removeEventListener("sessionend",Zi),ji.stop()};function kt(z){z.preventDefault(),tc("WebGLRenderer: Context Lost."),T=!0}function Kt(){tc("WebGLRenderer: Context Restored."),T=!1;let z=V.autoReset,ot=St.enabled,yt=St.autoUpdate,dt=St.needsUpdate,ht=St.type;Et(),V.autoReset=z,St.enabled=ot,St.autoUpdate=yt,St.needsUpdate=dt,St.type=ht}function Gt(z){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function qt(z){let ot=z.target;ot.removeEventListener("dispose",qt),ln(ot)}function ln(z){dn(z),I.remove(z)}function dn(z){let ot=I.get(z).programs;ot!==void 0&&(ot.forEach(function(yt){K.releaseProgram(yt)}),z.isShaderMaterial&&K.releaseShaderCache(z))}this.renderBufferDirect=function(z,ot,yt,dt,ht,Ft){ot===null&&(ot=Z);let Ht=ht.isMesh&&ht.matrixWorld.determinant()<0,Ot=Wg(z,ot,yt,dt,ht);Mt.setMaterial(dt,Ht);let Yt=yt.index,jt=1;if(dt.wireframe===!0){if(Yt=D.getWireframeAttribute(yt),Yt===void 0)return;jt=2}let se=yt.drawRange,ce=yt.attributes.position,$t=se.start*jt,Te=(se.start+se.count)*jt;Ft!==null&&($t=Math.max($t,Ft.start*jt),Te=Math.min(Te,(Ft.start+Ft.count)*jt)),Yt!==null?($t=Math.max($t,0),Te=Math.min(Te,Yt.count)):ce!=null&&($t=Math.max($t,0),Te=Math.min(Te,ce.count));let Ke=Te-$t;if(Ke<0||Ke===1/0)return;wt.setup(ht,dt,Ot,yt,Yt);let je,Ae=Vt;if(Yt!==null&&(je=it.get(Yt),Ae=et,Ae.setIndex(je)),ht.isMesh)dt.wireframe===!0?(Mt.setLineWidth(dt.wireframeLinewidth*j()),Ae.setMode(O.LINES)):Ae.setMode(O.TRIANGLES);else if(ht.isLine){let Cn=dt.linewidth;Cn===void 0&&(Cn=1),Mt.setLineWidth(Cn*j()),ht.isLineSegments?Ae.setMode(O.LINES):ht.isLineLoop?Ae.setMode(O.LINE_LOOP):Ae.setMode(O.LINE_STRIP)}else ht.isPoints?Ae.setMode(O.POINTS):ht.isSprite&&Ae.setMode(O.TRIANGLES);if(ht.isBatchedMesh)if(ht._multiDrawInstances!==null)ec("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount,ht._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Cn=ht._multiDrawStarts,Zt=ht._multiDrawCounts,hi=ht._multiDrawCount,_e=Yt?it.get(Yt).bytesPerElement:1,Pi=I.get(dt).currentProgram.getUniforms();for(let Ji=0;Ji<hi;Ji++)Pi.setValue(O,"_gl_DrawID",Ji),Ae.render(Cn[Ji]/_e,Zt[Ji])}else if(ht.isInstancedMesh)Ae.renderInstances($t,Ke,ht.count);else if(yt.isInstancedBufferGeometry){let Cn=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,Zt=Math.min(yt.instanceCount,Cn);Ae.renderInstances($t,Ke,Zt)}else Ae.render($t,Ke)};function Nt(z,ot,yt){z.transparent===!0&&z.side===Pn&&z.forceSinglePass===!1?(z.side=Gn,z.needsUpdate=!0,Ml(z,ot,yt),z.side=Cs,z.needsUpdate=!0,Ml(z,ot,yt),z.side=Pn):Ml(z,ot,yt)}this.compile=function(z,ot,yt=null){yt===null&&(yt=z),S=st.get(yt),S.init(ot),C.push(S),yt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(ot.layers)&&(S.pushLight(ht),ht.castShadow&&S.pushShadow(ht))}),z!==yt&&z.traverseVisible(function(ht){ht.isLight&&ht.layers.test(ot.layers)&&(S.pushLight(ht),ht.castShadow&&S.pushShadow(ht))}),S.setupLights();let dt=new Set;return z.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Ft=ht.material;if(Ft)if(Array.isArray(Ft))for(let Ht=0;Ht<Ft.length;Ht++){let Ot=Ft[Ht];Nt(Ot,yt,ht),dt.add(Ot)}else Nt(Ft,yt,ht),dt.add(Ft)}),S=C.pop(),dt},this.compileAsync=function(z,ot,yt=null){let dt=this.compile(z,ot,yt);return new Promise(ht=>{function Ft(){if(dt.forEach(function(Ht){I.get(Ht).currentProgram.isReady()&&dt.delete(Ht)}),dt.size===0){ht(z);return}setTimeout(Ft,10)}vt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Jt=null;function be(z){Jt&&Jt(z)}function bi(){ji.stop()}function Zi(){ji.start()}let ji=new Zm;ji.setAnimationLoop(be),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(z){Jt=z,_t.setAnimationLoop(z),z===null?ji.stop():ji.start()},_t.addEventListener("sessionstart",bi),_t.addEventListener("sessionend",Zi),this.render=function(z,ot){if(ot!==void 0&&ot.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;let yt=_t.enabled===!0&&_t.isPresenting===!0,dt=M!==null&&(N===null||yt)&&M.begin(_,N);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(ot),ot=_t.getCamera()),z.isScene===!0&&z.onBeforeRender(_,z,ot,N),S=st.get(z,C.length),S.init(ot),C.push(S),Q.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),ft.setFromProjectionMatrix(Q,Fi,ot.reversedDepth),tt=this.localClippingEnabled,X=mt.init(this.clippingPlanes,tt),y=ut.get(z,E.length),y.init(),E.push(y),_t.enabled===!0&&_t.isPresenting===!0){let Ht=_.xr.getDepthSensingMesh();Ht!==null&&Na(Ht,ot,-1/0,_.sortObjects)}Na(z,ot,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(Ct,Tt),J=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,J&&Pt.addToRenderList(y,z),this.info.render.frame++,X===!0&&mt.beginShadows();let ht=S.state.shadowsArray;if(St.render(ht,z,ot),X===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(dt&&M.hasRenderPass())===!1){let Ht=y.opaque,Ot=y.transmissive;if(S.setupLights(),ot.isArrayCamera){let Yt=ot.cameras;if(Ot.length>0)for(let jt=0,se=Yt.length;jt<se;jt++){let ce=Yt[jt];Gp(Ht,Ot,z,ce)}J&&Pt.render(z);for(let jt=0,se=Yt.length;jt<se;jt++){let ce=Yt[jt];Vp(y,z,ce,ce.viewport)}}else Ot.length>0&&Gp(Ht,Ot,z,ot),J&&Pt.render(z),Vp(y,z,ot)}N!==null&&R===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),dt&&M.end(_),z.isScene===!0&&z.onAfterRender(_,z,ot),wt.resetDefaultState(),A=-1,F=null,C.pop(),C.length>0?(S=C[C.length-1],X===!0&&mt.setGlobalState(_.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?y=E[E.length-1]:y=null};function Na(z,ot,yt,dt){if(z.visible===!1)return;if(z.layers.test(ot.layers)){if(z.isGroup)yt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(ot);else if(z.isLight)S.pushLight(z),z.castShadow&&S.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||ft.intersectsSprite(z)){dt&&B.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Q);let Ht=Y.update(z),Ot=z.material;Ot.visible&&y.push(z,Ht,Ot,yt,B.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||ft.intersectsObject(z))){let Ht=Y.update(z),Ot=z.material;if(dt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),B.copy(z.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),B.copy(Ht.boundingSphere.center)),B.applyMatrix4(z.matrixWorld).applyMatrix4(Q)),Array.isArray(Ot)){let Yt=Ht.groups;for(let jt=0,se=Yt.length;jt<se;jt++){let ce=Yt[jt],$t=Ot[ce.materialIndex];$t&&$t.visible&&y.push(z,Ht,$t,yt,B.z,ce)}}else Ot.visible&&y.push(z,Ht,Ot,yt,B.z,null)}}let Ft=z.children;for(let Ht=0,Ot=Ft.length;Ht<Ot;Ht++)Na(Ft[Ht],ot,yt,dt)}function Vp(z,ot,yt,dt){let{opaque:ht,transmissive:Ft,transparent:Ht}=z;S.setupLightsView(yt),X===!0&&mt.setGlobalState(_.clippingPlanes,yt),dt&&Mt.viewport(k.copy(dt)),ht.length>0&&vl(ht,ot,yt),Ft.length>0&&vl(Ft,ot,yt),Ht.length>0&&vl(Ht,ot,yt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Gp(z,ot,yt,dt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[dt.id]===void 0){let $t=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[dt.id]=new pi(1,1,{generateMipmaps:!0,type:$t?rs:Jn,minFilter:fr,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Ft=S.state.transmissionRenderTarget[dt.id],Ht=dt.viewport||k;Ft.setSize(Ht.z*_.transmissionResolutionScale,Ht.w*_.transmissionResolutionScale);let Ot=_.getRenderTarget(),Yt=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(Ft),_.getClearColor(U),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),J&&Pt.render(yt);let se=_.toneMapping;_.toneMapping=ki;let ce=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),S.setupLightsView(dt),X===!0&&mt.setGlobalState(_.clippingPlanes,dt),vl(z,yt,dt),L.updateMultisampleRenderTarget(Ft),L.updateRenderTargetMipmap(Ft),vt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Te=0,Ke=ot.length;Te<Ke;Te++){let je=ot[Te],{object:Ae,geometry:Cn,material:Zt,group:hi}=je;if(Zt.side===Pn&&Ae.layers.test(dt.layers)){let _e=Zt.side;Zt.side=Gn,Zt.needsUpdate=!0,Hp(Ae,yt,dt,Cn,Zt,hi),Zt.side=_e,Zt.needsUpdate=!0,$t=!0}}$t===!0&&(L.updateMultisampleRenderTarget(Ft),L.updateRenderTargetMipmap(Ft))}_.setRenderTarget(Ot,Yt,jt),_.setClearColor(U,$),ce!==void 0&&(dt.viewport=ce),_.toneMapping=se}function vl(z,ot,yt){let dt=ot.isScene===!0?ot.overrideMaterial:null;for(let ht=0,Ft=z.length;ht<Ft;ht++){let Ht=z[ht],{object:Ot,geometry:Yt,group:jt}=Ht,se=Ht.material;se.allowOverride===!0&&dt!==null&&(se=dt),Ot.layers.test(yt.layers)&&Hp(Ot,ot,yt,Yt,se,jt)}}function Hp(z,ot,yt,dt,ht,Ft){z.onBeforeRender(_,ot,yt,dt,ht,Ft),z.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ht.onBeforeRender(_,ot,yt,dt,z,Ft),ht.transparent===!0&&ht.side===Pn&&ht.forceSinglePass===!1?(ht.side=Gn,ht.needsUpdate=!0,_.renderBufferDirect(yt,ot,dt,ht,z,Ft),ht.side=Cs,ht.needsUpdate=!0,_.renderBufferDirect(yt,ot,dt,ht,z,Ft),ht.side=Pn):_.renderBufferDirect(yt,ot,dt,ht,z,Ft),z.onAfterRender(_,ot,yt,dt,ht,Ft)}function Ml(z,ot,yt){ot.isScene!==!0&&(ot=Z);let dt=I.get(z),ht=S.state.lights,Ft=S.state.shadowsArray,Ht=ht.state.version,Ot=K.getParameters(z,ht.state,Ft,ot,yt),Yt=K.getProgramCacheKey(Ot),jt=dt.programs;dt.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?ot.environment:null,dt.fog=ot.fog;let se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;dt.envMap=q.get(z.envMap||dt.environment,se),dt.envMapRotation=dt.environment!==null&&z.envMap===null?ot.environmentRotation:z.envMapRotation,jt===void 0&&(z.addEventListener("dispose",qt),jt=new Map,dt.programs=jt);let ce=jt.get(Yt);if(ce!==void 0){if(dt.currentProgram===ce&&dt.lightsStateVersion===Ht)return Xp(z,Ot),ce}else Ot.uniforms=K.getUniforms(z),z.onBeforeCompile(Ot,_),ce=K.acquireProgram(Ot,Yt),jt.set(Yt,ce),dt.uniforms=Ot.uniforms;let $t=dt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&($t.clippingPlanes=mt.uniform),Xp(z,Ot),dt.needsLights=qg(z),dt.lightsStateVersion=Ht,dt.needsLights&&($t.ambientLightColor.value=ht.state.ambient,$t.lightProbe.value=ht.state.probe,$t.directionalLights.value=ht.state.directional,$t.directionalLightShadows.value=ht.state.directionalShadow,$t.spotLights.value=ht.state.spot,$t.spotLightShadows.value=ht.state.spotShadow,$t.rectAreaLights.value=ht.state.rectArea,$t.ltc_1.value=ht.state.rectAreaLTC1,$t.ltc_2.value=ht.state.rectAreaLTC2,$t.pointLights.value=ht.state.point,$t.pointLightShadows.value=ht.state.pointShadow,$t.hemisphereLights.value=ht.state.hemi,$t.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,$t.spotLightMatrix.value=ht.state.spotLightMatrix,$t.spotLightMap.value=ht.state.spotLightMap,$t.pointShadowMatrix.value=ht.state.pointShadowMatrix),dt.currentProgram=ce,dt.uniformsList=null,ce}function Wp(z){if(z.uniformsList===null){let ot=z.currentProgram.getUniforms();z.uniformsList=ha.seqWithValue(ot.seq,z.uniforms)}return z.uniformsList}function Xp(z,ot){let yt=I.get(z);yt.outputColorSpace=ot.outputColorSpace,yt.batching=ot.batching,yt.batchingColor=ot.batchingColor,yt.instancing=ot.instancing,yt.instancingColor=ot.instancingColor,yt.instancingMorph=ot.instancingMorph,yt.skinning=ot.skinning,yt.morphTargets=ot.morphTargets,yt.morphNormals=ot.morphNormals,yt.morphColors=ot.morphColors,yt.morphTargetsCount=ot.morphTargetsCount,yt.numClippingPlanes=ot.numClippingPlanes,yt.numIntersection=ot.numClipIntersection,yt.vertexAlphas=ot.vertexAlphas,yt.vertexTangents=ot.vertexTangents,yt.toneMapping=ot.toneMapping}function Wg(z,ot,yt,dt,ht){ot.isScene!==!0&&(ot=Z),L.resetTextureUnits();let Ft=ot.fog,Ht=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?ot.environment:null,Ot=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:kr,Yt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,jt=q.get(dt.envMap||Ht,Yt),se=dt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,ce=!!yt.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),$t=!!yt.morphAttributes.position,Te=!!yt.morphAttributes.normal,Ke=!!yt.morphAttributes.color,je=ki;dt.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(je=_.toneMapping);let Ae=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,Cn=Ae!==void 0?Ae.length:0,Zt=I.get(dt),hi=S.state.lights;if(X===!0&&(tt===!0||z!==F)){let pn=z===F&&dt.id===A;mt.setState(dt,z,pn)}let _e=!1;dt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==hi.state.version||Zt.outputColorSpace!==Ot||ht.isBatchedMesh&&Zt.batching===!1||!ht.isBatchedMesh&&Zt.batching===!0||ht.isBatchedMesh&&Zt.batchingColor===!0&&ht.colorTexture===null||ht.isBatchedMesh&&Zt.batchingColor===!1&&ht.colorTexture!==null||ht.isInstancedMesh&&Zt.instancing===!1||!ht.isInstancedMesh&&Zt.instancing===!0||ht.isSkinnedMesh&&Zt.skinning===!1||!ht.isSkinnedMesh&&Zt.skinning===!0||ht.isInstancedMesh&&Zt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Zt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Zt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Zt.instancingMorph===!1&&ht.morphTexture!==null||Zt.envMap!==jt||dt.fog===!0&&Zt.fog!==Ft||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==mt.numPlanes||Zt.numIntersection!==mt.numIntersection)||Zt.vertexAlphas!==se||Zt.vertexTangents!==ce||Zt.morphTargets!==$t||Zt.morphNormals!==Te||Zt.morphColors!==Ke||Zt.toneMapping!==je||Zt.morphTargetsCount!==Cn)&&(_e=!0):(_e=!0,Zt.__version=dt.version);let Pi=Zt.currentProgram;_e===!0&&(Pi=Ml(dt,ot,ht));let Ji=!1,Cr=!1,Ao=!1,Le=Pi.getUniforms(),gn=Zt.uniforms;if(Mt.useProgram(Pi.program)&&(Ji=!0,Cr=!0,Ao=!0),dt.id!==A&&(A=dt.id,Cr=!0),Ji||F!==z){Mt.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Le.setValue(O,"projectionMatrix",z.projectionMatrix),Le.setValue(O,"viewMatrix",z.matrixWorldInverse);let $s=Le.map.cameraPosition;$s!==void 0&&$s.setValue(O,P.setFromMatrixPosition(z.matrixWorld)),bt.logarithmicDepthBuffer&&Le.setValue(O,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Le.setValue(O,"isOrthographic",z.isOrthographicCamera===!0),F!==z&&(F=z,Cr=!0,Ao=!0)}if(Zt.needsLights&&(hi.state.directionalShadowMap.length>0&&Le.setValue(O,"directionalShadowMap",hi.state.directionalShadowMap,L),hi.state.spotShadowMap.length>0&&Le.setValue(O,"spotShadowMap",hi.state.spotShadowMap,L),hi.state.pointShadowMap.length>0&&Le.setValue(O,"pointShadowMap",hi.state.pointShadowMap,L)),ht.isSkinnedMesh){Le.setOptional(O,ht,"bindMatrix"),Le.setOptional(O,ht,"bindMatrixInverse");let pn=ht.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Le.setValue(O,"boneTexture",pn.boneTexture,L))}ht.isBatchedMesh&&(Le.setOptional(O,ht,"batchingTexture"),Le.setValue(O,"batchingTexture",ht._matricesTexture,L),Le.setOptional(O,ht,"batchingIdTexture"),Le.setValue(O,"batchingIdTexture",ht._indirectTexture,L),Le.setOptional(O,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Le.setValue(O,"batchingColorTexture",ht._colorsTexture,L));let Js=yt.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0)&&At.update(ht,yt,Pi),(Cr||Zt.receiveShadow!==ht.receiveShadow)&&(Zt.receiveShadow=ht.receiveShadow,Le.setValue(O,"receiveShadow",ht.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&ot.environment!==null&&(gn.envMapIntensity.value=ot.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=hM()),Cr&&(Le.setValue(O,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&Xg(gn,Ao),Ft&&dt.fog===!0&&nt.refreshFogUniforms(gn,Ft),nt.refreshMaterialUniforms(gn,dt,pt,lt,S.state.transmissionRenderTarget[z.id]),ha.upload(O,Wp(Zt),gn,L)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(ha.upload(O,Wp(Zt),gn,L),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Le.setValue(O,"center",ht.center),Le.setValue(O,"modelViewMatrix",ht.modelViewMatrix),Le.setValue(O,"normalMatrix",ht.normalMatrix),Le.setValue(O,"modelMatrix",ht.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let pn=dt.uniformsGroups;for(let $s=0,Eo=pn.length;$s<Eo;$s++){let qp=pn[$s];It.update(qp,Pi),It.bind(qp,Pi)}}return Pi}function Xg(z,ot){z.ambientLightColor.needsUpdate=ot,z.lightProbe.needsUpdate=ot,z.directionalLights.needsUpdate=ot,z.directionalLightShadows.needsUpdate=ot,z.pointLights.needsUpdate=ot,z.pointLightShadows.needsUpdate=ot,z.spotLights.needsUpdate=ot,z.spotLightShadows.needsUpdate=ot,z.rectAreaLights.needsUpdate=ot,z.hemisphereLights.needsUpdate=ot}function qg(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(z,ot,yt){let dt=I.get(z);dt.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),I.get(z.texture).__webglTexture=ot,I.get(z.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:yt,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,ot){let yt=I.get(z);yt.__webglFramebuffer=ot,yt.__useDefaultFramebuffer=ot===void 0};let Yg=O.createFramebuffer();this.setRenderTarget=function(z,ot=0,yt=0){N=z,w=ot,R=yt;let dt=null,ht=!1,Ft=!1;if(z){let Ot=I.get(z);if(Ot.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(O.FRAMEBUFFER,Ot.__webglFramebuffer),k.copy(z.viewport),G.copy(z.scissor),W=z.scissorTest,Mt.viewport(k),Mt.scissor(G),Mt.setScissorTest(W),A=-1;return}else if(Ot.__webglFramebuffer===void 0)L.setupRenderTarget(z);else if(Ot.__hasExternalTextures)L.rebindTextures(z,I.get(z.texture).__webglTexture,I.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let se=z.depthTexture;if(Ot.__boundDepthTexture!==se){if(se!==null&&I.has(se)&&(z.width!==se.image.width||z.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(z)}}let Yt=z.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ft=!0);let jt=I.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(jt[ot])?dt=jt[ot][yt]:dt=jt[ot],ht=!0):z.samples>0&&L.useMultisampledRTT(z)===!1?dt=I.get(z).__webglMultisampledFramebuffer:Array.isArray(jt)?dt=jt[yt]:dt=jt,k.copy(z.viewport),G.copy(z.scissor),W=z.scissorTest}else k.copy(rt).multiplyScalar(pt).floor(),G.copy(xt).multiplyScalar(pt).floor(),W=gt;if(yt!==0&&(dt=Yg),Mt.bindFramebuffer(O.FRAMEBUFFER,dt)&&Mt.drawBuffers(z,dt),Mt.viewport(k),Mt.scissor(G),Mt.setScissorTest(W),ht){let Ot=I.get(z.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ot.__webglTexture,yt)}else if(Ft){let Ot=ot;for(let Yt=0;Yt<z.textures.length;Yt++){let jt=I.get(z.textures[Yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Yt,jt.__webglTexture,yt,Ot)}}else if(z!==null&&yt!==0){let Ot=I.get(z.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ot.__webglTexture,yt)}A=-1},this.readRenderTargetPixels=function(z,ot,yt,dt,ht,Ft,Ht,Ot=0){if(!(z&&z.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=I.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ht!==void 0&&(Yt=Yt[Ht]),Yt){Mt.bindFramebuffer(O.FRAMEBUFFER,Yt);try{let jt=z.textures[Ot],se=jt.format,ce=jt.type;if(z.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ot),!bt.textureFormatReadable(se)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(ce)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=z.width-dt&&yt>=0&&yt<=z.height-ht&&O.readPixels(ot,yt,dt,ht,Rt.convert(se),Rt.convert(ce),Ft)}finally{let jt=N!==null?I.get(N).__webglFramebuffer:null;Mt.bindFramebuffer(O.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(z,ot,yt,dt,ht,Ft,Ht,Ot=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=I.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ht!==void 0&&(Yt=Yt[Ht]),Yt)if(ot>=0&&ot<=z.width-dt&&yt>=0&&yt<=z.height-ht){Mt.bindFramebuffer(O.FRAMEBUFFER,Yt);let jt=z.textures[Ot],se=jt.format,ce=jt.type;if(z.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ot),!bt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,$t),O.bufferData(O.PIXEL_PACK_BUFFER,Ft.byteLength,O.STREAM_READ),O.readPixels(ot,yt,dt,ht,Rt.convert(se),Rt.convert(ce),0);let Te=N!==null?I.get(N).__webglFramebuffer:null;Mt.bindFramebuffer(O.FRAMEBUFFER,Te);let Ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mm(O,Ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,$t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ft),O.deleteBuffer($t),O.deleteSync(Ke),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,ot=null,yt=0){let dt=Math.pow(2,-yt),ht=Math.floor(z.image.width*dt),Ft=Math.floor(z.image.height*dt),Ht=ot!==null?ot.x:0,Ot=ot!==null?ot.y:0;L.setTexture2D(z,0),O.copyTexSubImage2D(O.TEXTURE_2D,yt,0,0,Ht,Ot,ht,Ft),Mt.unbindTexture()};let Zg=O.createFramebuffer(),jg=O.createFramebuffer();this.copyTextureToTexture=function(z,ot,yt=null,dt=null,ht=0,Ft=0){let Ht,Ot,Yt,jt,se,ce,$t,Te,Ke,je=z.isCompressedTexture?z.mipmaps[Ft]:z.image;if(yt!==null)Ht=yt.max.x-yt.min.x,Ot=yt.max.y-yt.min.y,Yt=yt.isBox3?yt.max.z-yt.min.z:1,jt=yt.min.x,se=yt.min.y,ce=yt.isBox3?yt.min.z:0;else{let gn=Math.pow(2,-ht);Ht=Math.floor(je.width*gn),Ot=Math.floor(je.height*gn),z.isDataArrayTexture?Yt=je.depth:z.isData3DTexture?Yt=Math.floor(je.depth*gn):Yt=1,jt=0,se=0,ce=0}dt!==null?($t=dt.x,Te=dt.y,Ke=dt.z):($t=0,Te=0,Ke=0);let Ae=Rt.convert(ot.format),Cn=Rt.convert(ot.type),Zt;ot.isData3DTexture?(L.setTexture3D(ot,0),Zt=O.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(L.setTexture2DArray(ot,0),Zt=O.TEXTURE_2D_ARRAY):(L.setTexture2D(ot,0),Zt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,ot.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,ot.unpackAlignment);let hi=O.getParameter(O.UNPACK_ROW_LENGTH),_e=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Pi=O.getParameter(O.UNPACK_SKIP_PIXELS),Ji=O.getParameter(O.UNPACK_SKIP_ROWS),Cr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,je.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,je.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,jt),O.pixelStorei(O.UNPACK_SKIP_ROWS,se),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ce);let Ao=z.isDataArrayTexture||z.isData3DTexture,Le=ot.isDataArrayTexture||ot.isData3DTexture;if(z.isDepthTexture){let gn=I.get(z),Js=I.get(ot),pn=I.get(gn.__renderTarget),$s=I.get(Js.__renderTarget);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,pn.__webglFramebuffer),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let Eo=0;Eo<Yt;Eo++)Ao&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,I.get(z).__webglTexture,ht,ce+Eo),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,I.get(ot).__webglTexture,Ft,Ke+Eo)),O.blitFramebuffer(jt,se,Ht,Ot,$t,Te,Ht,Ot,O.DEPTH_BUFFER_BIT,O.NEAREST);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ht!==0||z.isRenderTargetTexture||I.has(z)){let gn=I.get(z),Js=I.get(ot);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,Zg),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,jg);for(let pn=0;pn<Yt;pn++)Ao?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gn.__webglTexture,ht,ce+pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gn.__webglTexture,ht),Le?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Js.__webglTexture,Ft,Ke+pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Js.__webglTexture,Ft),ht!==0?O.blitFramebuffer(jt,se,Ht,Ot,$t,Te,Ht,Ot,O.COLOR_BUFFER_BIT,O.NEAREST):Le?O.copyTexSubImage3D(Zt,Ft,$t,Te,Ke+pn,jt,se,Ht,Ot):O.copyTexSubImage2D(Zt,Ft,$t,Te,jt,se,Ht,Ot);Mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Le?z.isDataTexture||z.isData3DTexture?O.texSubImage3D(Zt,Ft,$t,Te,Ke,Ht,Ot,Yt,Ae,Cn,je.data):ot.isCompressedArrayTexture?O.compressedTexSubImage3D(Zt,Ft,$t,Te,Ke,Ht,Ot,Yt,Ae,je.data):O.texSubImage3D(Zt,Ft,$t,Te,Ke,Ht,Ot,Yt,Ae,Cn,je):z.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ft,$t,Te,Ht,Ot,Ae,Cn,je.data):z.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ft,$t,Te,je.width,je.height,Ae,je.data):O.texSubImage2D(O.TEXTURE_2D,Ft,$t,Te,Ht,Ot,Ae,Cn,je);O.pixelStorei(O.UNPACK_ROW_LENGTH,hi),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Pi),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ji),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Cr),Ft===0&&ot.generateMipmaps&&O.generateMipmap(Zt),Mt.unbindTexture()},this.initRenderTarget=function(z){I.get(z).__webglFramebuffer===void 0&&L.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?L.setTextureCube(z,0):z.isData3DTexture?L.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?L.setTexture2DArray(z,0):L.setTexture2D(z,0),Mt.unbindTexture()},this.resetState=function(){w=0,R=0,N=null,Mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function dr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new De,c=0;for(let f=0;f<i.length;++f){let d=i[f],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(e){let f=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+f);f+=i[u].attributes.position.count}l.setIndex(d)}for(let f in r){let d=Qm(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in o){let d=o[f][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){let p=[];for(let b=0;b<o[f].length;++b)p.push(o[f][b][u]);let g=Qm(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}return l}function Qm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new Qe(o,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=f.count;u<p;u++)for(let g=0;g<e;g++){let b=f.getComponent(u,g);a.setComponent(u+d,g,b)}}else o.set(f.array,l);l+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var Hn=16775921,pr=12903679,cs=16764790,kc=5605838,Dh=2835836,uM=16357009,Qd=9799368,t1=["Bowl","Spoon","Bite","Tea","Whale","Bed","Quilt","SleepFace"];function e1(i,t){let e=new pe({vertexColors:!0,roughness:.9}),n=[];function s(m,h,x,v,y,S=0,E=0){m.rotateX(E).rotateZ(S).translate(h,x,v);let C=new te(y),M=[];for(let _=0;_<m.attributes.position.count;_++)M.push(C.r,C.g,C.b);m.setAttribute("color",new re(M,3)),n.push(m)}function r(m,h,x,v,y,S,E,C=0,M=0){s(new xe(v,y,S),m,h,x,E,C,M)}function o(m,h,x,v,y){s(new is(h,x,v,16),0,m,0,y)}function a(m){let h=new zt(dr(n),e);h.name=m,h.scale.setScalar(1e-5),h.frustumCulled=!1,i.add(h),n=[]}function l(m,h,x,v,y=!1){["    b b         ","     b          ","  bbbbb     b b "," bbbbbbb    bbb ","bbbobbbbb    b  ","bbbbbbbbbbbbb   "," oooooooobb     ","   ooooo        "].forEach((E,C)=>[...E].forEach((M,_)=>{if(M===" ")return;let T=(_-7)*v,w=(3-C)*v,R=M==="b"?Dh:pr;y?r(m+T,h,x-w,v*1.01,.16,v*1.01,R):r(m+T,h+w,x,v*1.01,v*1.01,.12,R)}))}o(-2.1,2.4,2.35,.68,kc),o(-1.3,3.68,2.48,1.24,pr),o(.13,4.43,3.65,1.68,Hn),o(1.1,4.5,4.42,.4,kc),o(1.44,4.42,4.48,.27,cs),o(1.78,3.55,4.1,.64,Hn),o(2.31,2.22,3.52,.64,16776699);for(let m=0;m<24;m++){let h=m*2.4,x=Math.sqrt(m/24)*3.62;r(Math.cos(h)*x,2.69-.063*x*x,Math.sin(h)*x,.94,.54,.71,m%4?Hn:16772048,h)}l(0,.02,4.36,.204),a("Bowl"),r(1.9,0,0,8,.5,.7,11627075),r(-1.7,0,0,.5,.6,.8,cs),r(6.22,.04,0,2.47,.48,1.74,15046488),r(6.22,.19,0,1.97,.43,2.21,16168045),a("Spoon"),r(0,.64,0,1.95,.71,1.65,Hn),r(.21,1.14,.06,1.07,.37,1.2,Hn),a("Bite"),o(-2.2,2.63,2.44,.61,Dh),o(-.3,3.24,2.82,3.4,7518905),o(1.3,3.29,3.2,.44,Hn),o(1.68,3.37,3.28,.38,cs),o(1.9,3.35,3.36,.22,Hn),o(2.03,2.98,2.98,.04,10771500);for(let m=0;m<16;m++){let h=m*Math.PI/8;r(3.04*Math.sin(h),-.52,3.04*Math.cos(h),.68,.68,.68,m%2?10280664:Hn,.78)}r(0,.27,3.23,1.06,1.06,.27,cs,.785),r(0,.27,3.43,.66,.66,.17,Hn,.785),a("Tea"),r(0,0,0,15,8.5,6.6,kc),r(-.4,.1,0,16.3,6.7,6,6658781),r(0,3.76,0,11.6,2.51,5.45,7119844),r(0,-.05,2.9,13.6,6.5,2,7710689),r(0,-3.1,1.52,13.63,2.59,4.94,pr),r(0,-4,0,11.5,1.53,6,Hn);for(let m of[-1,1])r(m*3.8,.69,4,.88,1.46,.39,Dh),r(m*3.8,.99,4.24,.36,.45,.12,Hn),r(m*4.3,-.51,4.03,1.68,.57,.2,uM),r(m*.51,-.39,4.08,1.23,.36,.22,Dh,m*.33),r(m*7.48,-1.6,2.1,3.35,1.63,2.3,4683450,-m*.43),r(m*1.36,5.74,.07,2.85,.82,1.23,pr,-m*.46);r(8.44,1.06,0,4.44,2.57,2.85,kc,.53),r(10.84,3.52,0,2.24,3.92,2.1,kc,-.21),r(12.91,2.63,0,3.47,2.2,2.4,7185378,.47),a("Whale"),r(0,1.24,0,47.5,3.52,69.5,Qd),r(0,1.28,0,48,.55,70,cs),r(0,3.24,0,47,1.51,69,pr),r(0,4.08,0,46,.64,68,Hn),r(0,6.7,-33,47,12.5,3.8,Qd);for(let m=-4;m<=4;m++){let h=1-Math.abs(m)/5;r(m*5,13.46+h*2.3,-33,5.08,4.2+h*4,3.8,11839202),r(m*5,15.56+h*4.3,-33,5.1,.59,4.05,cs),r(m*5,11+h*3.6,-30.95,1,1,.35,Hn,.785)}r(0,5.56,-16.9,37,2.9,22,14801663),r(0,7.03,-16.9,33,1.57,19.92,16774373);for(let m of[-1,1]){r(21.5*m,12.9,-33,3.92,4,4.54,Qd),r(21.5*m,15.93,-33,2.8,2.95,2.8,cs,.785),r(17.5*m,6.93,-17,2.9,1.2,20,Hn);for(let h=0;h<7;h++)r(23.65*m,1.28,h*9-27,.5,1.05,1.05,pr)}a("Bed");let c=[[0,0,29,0],[16.7,-1,6.7,-.39],[20.8,-5.8,6.2,-1.09],[22.4,-16.6,17.5,-1.51]];for(let[m,h,x,v]of c)for(let y of m?[-1,1]:[1])r(y*m,h,-19,x+.7,3.15,38,9803480,v*y),r(y*m,h,-35.6,x+.94,3.77,5.85,15067135,v*y),r(y*m,h,-32.7,x+.75,3.61,.63,cs,v*y),r(y*m,h,-3,x+.94,3.57,.82,pr,v*y),r(y*m,h,-.83,x+.76,3.49,1.24,13089780,v*y);r(0,-12.6,-1.05,44,22.8,2.11,8751560),r(0,-21.4,.1,44,1.7,.5,pr),r(0,-19.9,.11,44,.49,.55,cs);for(let m=-2;m<=2;m++)for(let h=0;h<4;h++)Math.abs(m)<2&&(h===1||h===2)||(r(6.3*m,1.67,-7-h*7.64,.52,.18,2,Hn),r(6.3*m,1.68,-7-h*7.64,2,.18,.52,cs));l(0,1.7,-18.4,1.03,!0),a("Quilt");let f=t.children[0].geometry;t.expression("blink");let d=t.children[0].material.clone(),p=d.map.image;d.map=new ns(p.data.slice(),p.width,p.height),d.map.colorSpace=qe,d.map.needsUpdate=!0,t.expression("calm");let g=new De;for(let m of["position","normal","uv"]){let h=f.attributes[m];g.setAttribute(m,new Qe(h.array.slice(0,4*h.itemSize),h.itemSize))}g.setIndex([0,3,1,1,3,2]),g.translate(0,-31.53,.009);let b=new zt(g,d);b.name="SleepFace",b.scale.setScalar(1e-5),i.getObjectByName("Head").add(b)}var mr=(...i)=>new H(...i),to=(i,t,e)=>(e=Math.max(0,Math.min(1,e)),[16,8,0].reduce((n,s)=>n+(Math.round((i>>s&255)*(1-e)+(t>>s&255)*e)<<s),0)),yn=(i,t)=>to(i,t>0?15858943:1249588,Math.abs(t)),Dn=[-1,1],da=Math.PI/180;function n1(i){let t=new ie;t.name=i;let e=1024,n=new Uint8Array(e*e*4).fill(255),s=new Map,r=new ns(n,e,e);r.colorSpace=qe,r.needsUpdate=!0,r.name="Xihe_PixelArt";let o=new pe({map:r,roughness:.96,metalness:0}),a=1,l=1,c=0;function f(E,C,M){if(a+E+1>=e&&(l+=c+2,c=0,a=1),l+C+1>=e)throw Error("Atlas full");let _=a,T=l;a+=E+2,c=Math.max(c,C);function w(R){for(let N=-1;N<=C;N++)for(let A=-1;A<=E;A++){let F=((N+T)*e+_+A)*4,k=Math.max(0,Math.min(E-1,A)),G=Math.max(0,Math.min(C-1,N)),W=R(k,G,E,C);n[F]=W>>16,n[F+1]=W>>8,n[F+2]=W}r.needsUpdate=!0}return w(M),{paint:w,uv:(R,N)=>[(_+.025+(E-.05)*R)/e,(T+.025+(C-.05)*N)/e]}}function d(E){return typeof E!="number"?E:(s.has(E)||s.set(E,f(1,1,()=>E)),s.get(E))}let u,p=[];function g(E,C=0,M=0,_=0){u={n:E,origin:mr(C,M,_),xyz:[],uv:[],indices:[]},p.push(u)}function b(E,C,M,_,T,w=0,R=1,N=0,A=1){let F=d(T),k=u.xyz.length/3;for(let G of[E,C,M,_])u.xyz.push(G.x-u.origin.x,G.y-u.origin.y,G.z-u.origin.z);u.uv.push(...F.uv(N,w),...F.uv(A,w),...F.uv(A,R),...F.uv(N,R)),u.indices.push(k,k+3,k+1,k+1,k+3,k+2)}let m=(E,C,M,_=0,T=0,w=0)=>{let R=new rn(_*da,T*da,w*da,"YXZ");return(N,A,F)=>mr(N,A,F).applyEuler(R).add(mr(E,C,M))};function h(E,C,M,_,T){for(let w=0;w<E.length-1;w++){let R=E[w],N=E[w+1];for(let A=0;A<R.length;A++){let F=(A+1)%R.length,k=C(A,w);k!=null&&b(R[A],R[F],N[F],N[A],k,T?T[w]:0,T?T[w+1]:1)}}for(let w of[0,E.length-1]){let R=E[w],N=w?_:M;if(N!=null)for(let A=1;A<R.length-1;A++){let F=u.xyz.length/3;for(let k of[R[0],R[A],R[A+1]])u.xyz.push(k.x-u.origin.x,k.y-u.origin.y,k.z-u.origin.z),u.uv.push(...d(N).uv(.5,.5));u.indices.push(F,F+(w?2:1),F+(w?1:2))}}}function x(E,C,M,_,T,w,R,N=0,A=0,F=0,k=null){let G=m(E,C,M,A,F,N);h([T/2,-T/2].map(W=>[G(-_/2,W,w/2),G(_/2,W,w/2),G(_/2,W,-w/2),G(-_/2,W,-w/2)]),W=>!W&&k?k:R,yn(R,.08),yn(R,-.2))}function v(E,C,M,_,T=.17,w){let R=E.map(([N,A,F,k=0,G=0])=>{let W=A/2,U=F/2,$=Math.min(A,F)*T;return[[-W+$,U],[W-$,U],[W,U-$],[W,-U+$],[W-$,-U],[-W+$,-U],[-W,-U+$],[-W,U-$]].map(([at,lt])=>mr(at+G,N,lt+k))});h(R,typeof C=="function"?C:()=>C,M,_,w)}function y(E,C,M,_=M){let T=[0],w=E.map(([R,N,A,F,k],G)=>{let W=E[G-1]||E[G],U=E[G+1]||E[G],$=Math.atan2(U[0]-W[0],W[1]-U[1]),at=Math.cos($)*F/2,lt=Math.sin($)*F/2;return G&&T.push(T[G-1]+Math.hypot(R-W[0],N-W[1],A-W[2])),[mr(R-at,N-lt,A+k/2),mr(R+at,N+lt,A+k/2),mr(R+at,N+lt,A-k/2),mr(R-at,N-lt,A-k/2)]});h(w,R=>[C,M,_,M][R],M,M,T.map(R=>R/T.at(-1)))}function S(){for(let{xyz:E,uv:C,indices:M,n:_,origin:T}of p){let w=new De;w.setAttribute("position",new re(E,3)),w.setAttribute("uv",new re(C,2)),w.setIndex(M),w.computeVertexNormals();let R=new zt(w,o);R.name=_,R.position.copy(T),t.add(R)}return t}return{part:g,box:x,solid:h,loft:v,lock:y,tile:f,finish:S,model:t}}var ep=16770518,Fs=16775930,Uh=11983098,Nh=16766092,tp=2238803;function i1(i){return(t,e)=>{let n=Math.abs(t-47.5),s=e-52,r=to(ep,16755615,Math.max((e-73)*.035,(n-39)*.034,(37-e)*.013));r=to(r,16743560,(1-((n-33)/13)**2-((e-64)/6.2)**2)*(i==="shy"?.8:.46)),e>=62&&e<=65&&n>26&&n<39&&(Math.floor(n)+Math.floor(e/2))%4===0&&(r=16356499);let o=n-24.5,a=s-1;if(n>12&&n<34&&Math.abs(e-(i==="shy"?33+(n-20)*.25:32+Math.abs(n-26)*.24))<1.25&&(r=6899030),i==="happy"||i==="blink"){let l=i==="happy"?49+o*o*.046:56-o*o*.027;(Math.abs(o)<13&&Math.abs(e-l)<2.3||o>=11&&o<16&&Math.abs(e-(i==="happy"?60:56)+o*.42)<1.8)&&(r=3153974)}else{o*o/165+a*a/130<1.1&&(r=e<48?14011351:16776441);let c=o+1,f=a-(i==="shy"?2:0);c*c/86+f*f/129<1&&e<=63&&(r=f<-4?2700132:f<0?3754374:f<4?5338562:f<7?6923753:9561599,c*c/86+f*f/129>.82&&(r=f>4?4683191:2367556),c*c/23+(f+2)**2/46<1&&(r=2171469),f>5&&f<9&&Math.abs(c-f*.18)<2.1&&(r=13434367),(t<48?c:-c)>4&&f>=2&&f<=4&&(r=9809919),((c+(t<48?-3:3))**2+(f+4)**2<10||(c+(t<48?4:-4))**2+(f-2)**2<3)&&(r=16777215));let d=42+Math.floor(Math.pow(o,2)/33);(o>=-12&&o<=12&&e>=d-2&&e<=d+1+(o>5?2:0)||o>8&&o<14&&e>=44&&e<54-Math.max(0,o-11)*2||o>10&&o<=16&&e>=41&&e<47-(o-11)||o>=7&&o<10&&e>=38&&e<=43)&&(r=2628146),o>-8&&o<10&&e===d-4&&(r=13141116),o>9&&o<13&&e===59&&(r=9000297)}return n<1&&e===63&&(r=16230035),i==="happy"?n<=6&&e>68&&e<=77-n*n*.13&&(r=e===69||n>5?9386828:e<73?12801637:16747922):n<5.5&&Math.abs(e-((i==="shy"?71:72)-Math.floor(n*n*.12)))<1.05&&(r=9128021),r}}function s1(i,t,e){let{box:n,part:s,lock:r,loft:o,tile:a,model:l}=i;s("Head",0,39,0);let c=a(96,84,i1("calm"));l.expression=u=>c.paint(i1(u)),o([[55,21.2,15.6],[40,21.2,15.6],[39,17.6,15.6],[38.55,16.5,13]],(u,p)=>p===2?15378841:u?ep:c,ep,14918560,.094,[0,.9375,1,1]),o([[61,15,12,-.5],[59,21.8,17,-.5],[54,23.3,18,-.75],[43,23.8,18,-1]],(u,p)=>!u&&p===2?null:2701161,3493014,2041930,.22);let f=0;function d(u,p="fringe"){if(e&&p==="long"&&(u=u.filter(C=>C[1]>=39)),u.length<2)return;let g=++f*31,b=p==="long",m=p==="light",h=p==="dark",x=h?2503785:b?3163529:m?4811196:3954340,v=Math.max(5,Math.round(u[0][3]*3)),y=b?68:34,S=a(v,y,(C,M)=>{let _=M/y,T=C/v,w=Math.sin(C*19+g),R=to(x,b?6797055:6460645,b?(_-.37)*1.7:(_-.6)*.9);if(C===0||C===v-1||M===y-1)return yn(R,-.42);if((C===1||C===v-2||_<.09)&&(R=yn(R,-.15)),(C===2||C===v-4&&M%11<7)&&(R=yn(R,.09)),!h){let N=(b?.63:.42)+.06*Math.cos(g)+.03*Math.sin(T*6)+.026*w;Math.abs(_-N)<.045+.028*w&&C>1&&C<v-1&&w>-.91&&(R=to(R,11395071,.4+.25*w)),_>.78&&w>.7&&(R=yn(R,.12))}return R}),E=a(7,y,(C,M)=>yn(to(x,b?6927359:6327511,b?(M/y-.42)*1.7:(M/y-.55)*.78),C===0||C===6?-.38:C===3?-.09:-.2));r(u,S,E,S)}for(let u=-3;u<=3;u++){let p=u*2.91;d([[p*.64,59,-6,4.6,4],[p,54,-9,4.3,3.6],[p*1.12,43,-9.4,4.7,3.6],[p*1.23,35,-10,5,3.4],[p*1.45-1,27-Math.abs(u)+Math.cos(u*3),-10.6,4.5,3],[p*1.38+.9,21-Math.abs(u)+Math.cos(u*3)*2,-10.8,3.8,2.5],[p*1.23+2,19-Math.abs(u)+Math.cos(u*3)*2,-10,1.4,1.3]],"long")}for(let u of Dn){let p=(g,b="long")=>d(g.map(([m,...h])=>[u*m,...h]),b);p([[9,54,-4,5,6],[10.7,43,-4,6,6],[12.8,37,-4,6.8,5],[15,30,-4,5.5,5],[14.8,23,-4,4.4,4],[12,20,-3,2.3,2],[11,21,-3,1,1]]),p([[9.8,47,-6,4.5,4],[12,39,-6,5,4.5],[15,33,-4.8,4.4,4.6],[17.7,29,-3.5,2.5,3.5],[18.2,26,-3,1.65,2.7],[17.3,25,-2,.6,.7]]),p([[10,47,-1,4.3,4],[11.3,39,-.2,5,4.2],[15.2,34,.2,4.5,3.4],[16.7,30,0,3.3,2.8],[16,26,0,2.1,2],[14,25,.4,.7,.9]]),p([[9.3,48,2,3.5,4],[10,41,2.4,4.5,3.5],[12.6,36,2.2,3.4,3],[12,33,2.8,2.3,2],[10.7,32.6,3,.8,.9]]),p([[7,59,4,5,5],[10,55,4,4.6,5],[11.1,49,4.5,4,4],[10.4,42,5,3.4,3.8],[12.2,38,5,2.5,2.6],[13.7,38.6,4.8,.65,1.2]],"dark"),p([[5,59.6,6,5,4.5],[8.7,56,7.2,4.8,4.8],[10,49,7.3,4,4.2],[9.66,44,7.8,3.5,3.3],[8,41,8.3,2.1,2.1],[6.4,40.8,8.4,.45,1]],"fringe"),p([[8,57,6,2,2],[11.4,51,6.3,2,2.2],[12,46,6.1,1.6,1.5],[11.2,43,6.8,.42,1]],"light");for(let g of[1,0]){let b=g?-.84:0;r([[10*u,49+b,.85,4.5,4.15],[13*u,47+b,.2,4.2,3.1],[16*u,45.8+b,.45,2,2],[18.3*u,45.8+b,.6,.45,.8]],g?Uh:3425664,g?8886219:tp)}if(!e){if(!t){for(let m of Dn)n((t?13.55:12.62)*u+m*1.59,50.4,t?8.1:9.13,3.17,3.15,1.83,5872871,m*13,0,m*12);let g=u*(t?13.55:12.62),b=t?9.1:10.11;n(g,50.4,b-2.4,1.69,1.86,5.36,3561373);for(let m of Dn)n(g+m*1.45,50.4,b+.13,1.59,.53,.34,3695031,m*12);n(g,50.4,b+.44,1.21,1.21,.48,Nh,45),n(g,50.4,b+.71,.68,.68,.19,Fs,45)}for(let g=0;g<4;g++)n(u*13.55,46-g*.76,2.26,.33,.68,.34,g%2?Nh:Fs,0);n(u*13.55,42.92,2.26,1.28,1.28,.7,Nh,45),n(u*13.55,42.92,2.68,.8,.8,.25,Uh,45)}}if(d([[-2.5,59.6,7,5.8,5],[-5.8,56,8.3,5.4,4.2],[-7.7,51.1,8.6,3.8,3.1],[-8.6,46,8.8,.7,1.4]]),d([[2,60,6.9,6,5],[5.3,55.6,8.2,5.3,4.4],[6,51.7,8.6,4.4,3.2],[8.7,47.1,8.7,.65,1.5]]),d([[-1.4,60,7.6,4.4,3.5],[-3,55.9,9,4,4],[-3.7,51,9.1,3.4,3.4],[-2.4,47.6,9.3,1,1.5]],"light"),d([[1,60,7.6,5,4],[2.6,56,9.2,4.4,3.9],[2.5,51.2,9.3,3.1,3],[1.7,47.7,9,.8,1.5]]),d([[-.2,60.5,7.8,4.6,4],[-.8,56.6,9.36,5,4.4],[-.64,51.5,9.8,4.4,4],[.3,47.5,9.8,2.53,2.5],[1.7,46,9.6,.6,1.2]]),e)return e.crown(i);if(t){let u=a(64,19,(p,g)=>{let b=Math.abs(p-31.5),m=g>15+Math.floor(b*.13)?Fs:4749766;return(g<3||b>28)&&(m=yn(m,-.1)),b<10&&g>7&&g<11&&p%9<6&&(m=yn(m,.13)),b>=20&&b<=25&&g>7&&g<14&&(m=g===9&&b<23?Fs:tp),b>=23&&b<29&&g>=15&&g<=16&&(m=16754349),m});o([[63.8,19,16,0],[61.6,25,21,0],[56,27,24,0]],(p,g)=>g&&!p?u:4552125,5869269,tp,.12),o([[56.35,27.15,24.3],[54.75,27.5,24.6]],Fs,Fs,Uh,.12);for(let p of Dn){n(13.73*p,56.8,-1,5,2.55,6,5999831,-p*27),n(14.56*p,55.48,-1,3.12,.6,5.75,Uh,-p*27);for(let g=0;g<3;g++)n(p*(9+g*1.25),62-g*.52,-4,1.15,.46,1.57,9092351,-p*26);n(11.8*p,52,8.55,3.65,6.5,4,4748985,-p*7),n(12.22*p,48.9,8.6,3.85,2.2,4.4,Fs,-p*7);for(let g=0;g<3;g++)n(12.06*p,51.99,10.7+g*.018,.39,2.56,.4,Fs,g*60);n(12.06*p,51.99,11,.78,.78,.36,Nh,45),r([[0,63.4,0,1.5,2],[.6*p,65.5,0,1.44,1.6],[2.7*p,66.4,0,1.33,1.5],[4*p,65.7,0,.9,1.1]],8706047,6532077)}}else{for(let u=-5;u<=5;u++){let p=u*.273;n(12.1*Math.sin(p),49.6+11.9*Math.cos(p),5.9,4.1,2.5,5.06,13161722,-u*15.64),n(13.2*Math.sin(p),49.7+13.2*Math.cos(p),5.95,3.48,3.19+(u%2===0?.55:0),4.39,Fs,-u*15.64),n(13.05*Math.sin(p),49.7+13*Math.cos(p),8.22,2.4,2.31,.59,16119039,-u*15.64)}for(let u=-4;u<=4;u++){let p=u*.267;n(11.94*Math.sin(p),49.44+11.98*Math.cos(p),8.59,3.38,.95,.9,15330303,-u*15.3),n(11.82*Math.sin(p),49.36+11.75*Math.cos(p),9.13,2.67,.32,.33,9216731,-u*15.3)}d([[.7,60,5,1,1],[1,64.9,5,1.4,1.3],[-.8,67,5,1.2,1.2],[-4.3,66.8,5,1,1],[-6.1,65,5,.33,.5]],"light")}}var $e=16776191,ls=14343413,vn=2238536,Os=3291756,Bs=6920928,zc=4416686,eo=11325428,np=16768716,pa=16764808;function r1(i,t){let e=n1(i?"Xihe_FirstSnow":"Xihe_Tide"),{box:n,loft:s,solid:r,lock:o,part:a,tile:l}=e,c=i?3164029:Os;s1(e,i,t);function f(m,h,x,v){n(m,h,x,v,v,.52,12356968,45),n(m,h,x+.19,v*.84,v*.84,.45,pa,45),n(m,h,x+.4,v*.62,v*.62,.34,Bs,45),n(m-.09,h+.12,x+.6,v*.27,v*.27,.1,$e,45)}function d(m,h,x,v){for(let y=0;y<6;y++){let S=y*60*da;n(m+Math.sin(S)*v*.48,h+Math.cos(S)*v*.48,x,.18*v,1.04*v,.26,$e,-y*60),n(m+Math.sin(S)*v*.78,h+Math.cos(S)*v*.78,x+.04,.32*v,.32*v,.26,eo,45-y*60)}f(m,h,x+.18,v*.6)}function u(m,h,x,v,y){for(let S of Dn)n(m+1.52*y*S,h+.18*y,x,2.54*y,1.95*y,.85*y,v,S*13,0,S*12),n(m+1.77*y*S,h+.09*y,x+.5*y,1.49*y,.39*y,.17*y,yn(v,-.27),S*11),n(m+1.1*y*S,h-1.6*y,x-.21*y,1.25*y,2.9*y,.55*y,v,S*24);f(m,h,x+.42*y,1.32*y)}function p(m,h,x,v,y,S){for(let E=0;E<v;E++){let C=(E+.5)*Math.PI*2/v,M=h*Math.sin(C),_=x*Math.cos(C),T=Math.atan2(x*Math.sin(C),h*Math.cos(C))/da,w=2*Math.PI*Math.hypot(h*Math.cos(C),x*Math.sin(C))/v;n(M,m,_,w*1.06,y,.95,S,0,-9,T),n(M*1.011,m-y*.39,_*1.012,w*.69,y*.49,1,S,0,-7,T)}}function g(m,h,x,v,y=12){let S=y*2,E=m.map(([M,_,T,w])=>Array.from({length:S},(R,N)=>{let A=(N-.5)*Math.PI*2/S,F=N%2?w:0;return new H((_+F)*Math.sin(A),M,(T+F)*Math.cos(A))})),C=[0,1,2,3].map(M=>l(17,48,(_,T)=>{let w=yn(h,[0,.08,-.17,.01][M]);if((_===0||_===16)&&(w=yn(w,-.22)),(_===2||_===3&&T>18)&&(w=yn(w,.1)),T<5&&(w=yn(w,-.19)),(T===41||T===44||T===45)&&(w=x),(T===42||T===46)&&(w=yn(w,-.29)),v){let R=Math.abs(_-8);T>29&&T<41&&(R===0&&Math.abs(T-35)<5||T===35&&R<4||R+Math.abs(T-35)<3)&&(w=v),(T===32||T===38)&&R===5&&(w=x),T===39-Math.floor(R/2)&&(w=x)}return w}));r(E,M=>C[M%4],vn,vn,m.map(([M])=>(m[0][0]-M)/(m[0][0]-m.at(-1)[0])))}if(t)t.body(e);else{if(a("Dress",0,26,0),n(0,38.31,0,6.95,4.94,6.75,np),!i){s([[38.51,10.72,9],[36.62,12.51,10.1]],ls,$e,Os);for(let m of Dn)n(m*2.29,37.63,5,4.52,1.37,.63,$e,m*14)}if(s([[36.95,12,7.7],[32,12.5,8.3],[26,11,7],[23,13,8]],c,vn,vn),g([[27,5.6,3.9,.12],[23,8,5.3,.35],[17,10.7,7,.58],[12.4,12,7.9,.56]],c,i?eo:14134916,i?$e:pa),p(11.65,12.24,8.12,i?22:28,1.83,$e),s([[12.32,20.4,13.02],[10.81,19.2,12.3]],11646420,ls,vn),i){s([[28.5,7.2,1,4.22],[21,8.96,1,6.4],[12.7,11.88,1,8.23]],15199999,$e,ls,.03);for(let m of Dn){o([[3.66*m,27.95,4.84,.4,.4],[4.65*m,21,7,.5,.42],[6.05*m,12.66,8.87,.57,.46]],Bs,zc);for(let h=0;h<4;h++)f(m*(2.2+h*.42),25.6-h*3.43,5.71+h*.87,1.05)}s([[29,13,10.64],[26.94,13.6,11.2]],vn,Os,vn,.12),f(0,27.88,5.7,1.6),g([[38.7,6,4,.1],[35.85,9.3,5.28,.17],[31.4,11.6,6.3,.27]],5339581,eo,$e,10),p(31.42,11.5,6.46,22,1.84,$e);for(let m of Dn)n(m*2,32.7,6.94,1.52,6.12,.85,Bs,m*18),n(m*2.9,29.93,7,1.86,1.27,1.3,$e,m*18);s([[39.46,15,13],[36.4,17,14]],eo,$e,8756172),n(0,37.6,6.77,13.22,2.85,1.77,12836603,4),n(0,37.4,7.64,11.67,.47,.44,$e,4),d(0,34.4,7.57,2.24)}else{let m=l(48,36,(h,x)=>{let v=x<3||h<3||h>44?ls:$e;x>=32&&(v=13949427),x===30&&h%5<3&&(v=9482211);let y=h-21,S=x-18;return(y*y/123+S*S/56<1||y>4&&y<16&&S>=0&&S<=5-(y-8)*.37||y>=14&&y<=16&&S<2&&S>=-4)&&(v=S>3&&y<7?eo:zc),y>10&&y<21&&S>-8&&S<=-3&&Math.abs(y-15)+Math.abs(S+6)<6&&!(Math.abs(y-15)<=1&&S<=-6)&&(v=zc),(h===15||h===16)&&(x===17||x===18)&&(v=vn),h>12&&h<16&&x===20&&(v=16752543),h>17&&h<25&&x>4&&x<10&&Math.abs(Math.abs(h-21)+x-9)<2&&(v=Bs),(h===8&&x===12||h===36&&x===25)&&(v=pa),v});s([[27.3,10.8,1,4.11],[21,13,1,6.18],[16,11.2,1,7.64]],h=>h?ls:m,$e,ls,.04,[0,.55,1]);for(let h of Dn){for(let x=0;x<6;x++)n(h*(5.42+1.14*Math.sin(x*.62)),26-x*1.88,4.67+x*.64,1.74,1.78,1.08,$e,h*(x*6-15),-17);n(4.22*h,32,4.24,1.34,9.6,.87,ls,-h*8);for(let x=0;x<5;x++)n((4.31-x*.24)*h,36-x*1.83,4.82,1.32,1.65,.43,$e,-h*9);u(8.82*h,16.9,6.24,vn,.66)}for(let h=-3;h<=3;h++)n(h*1.58,15.56+Math.abs(h)*.19,8.13,1.53,1.65,1.11,$e,h*5,-14);n(0,32,4.09,6.3,8.56,.65,$e);for(let h of Dn)n(h*1.33,31.92,4.49,.29,5.64,.24,ls);for(let h of[29.6,31.2,32.8])n(0,h,4.62,.77,.76,.5,vn);for(let h of Dn)n(2.13*h,36.2,4.86,4.28,2.3,.9,$e,21*h);s([[29,12.1,10.25],[26.58,12.54,10.65]],vn,Os,vn,.12);for(let h of Dn)for(let x of[27.28,28.36])n(h*3.15,x,5.44,.6,.65,.33,pa);u(0,35.64,5.97,2636662,1.3)}for(let m of Dn){a(m>0?"Arm_L":"Arm_R",m*7,35,0);let h=(v,y,S,E,C,M=0,_=0)=>{let T=(v+y)/2;n(m*(7.7+(35-T)*.258+_),T,M,S,(v-y)*1.034,E,C,m*14.45)};h(36.1,24.8,4.82,5.24,c),i||(h(36.74,32,5.8,6.24,Os),h(35.78,32.35,5.97,6.46,4081534),h(32.6,31.9,6,6.5,ls)),h(28.3,23.88,5.5,5.98,vn),h(27.76,27.44,5.63,6.06,pa),h(25.2,24.84,5.66,6.09,eo),h(24.45,23,5.86,6.3,$e),i?d(m*10.12,26.3,3.16,1.06):f(m*10,26.2,3.14,.95),h(23.59,20.13,3.82,4.04,i?Bs:np,.15),h(22.76,20.89,1.32,2.64,i?Bs:np,1.25,-1.74),a(m>0?"Leg_L":"Leg_R",m*3,13,0),n(m*3,9,0,4.46,12,4.63,i?vn:$e),i||(n(m*3,9.93,0,4.56,1.59,4.79,ls),n(m*3,8.87,0,4.6,.34,4.87,Bs));let x=i?6.76:3.7;n(m*3,.04,.86,5.24,1.02,7.58,2040642),n(m*3,1.34,1.03,5.16,1.81,7.33,Os),n(m*3,2.52,.89,4.59,.7,6.42,vn),n(m*3,x/2+.54,0,4.96,x,5.24,c),n(m*3,x+.28,0,5.2,i?1.62:.57,5.65,i?$e:vn),n(m*3,x-.52,2.76,4.68,.4,.42,i?Bs:pa),f(m*3,x-.45,3.13,1.08),n(m*3,1.84,4.7,3.57,.38,.14,i?eo:7964349),n(m*3,2.37,3.65,4.61,.38,1.12,4215427)}}a("Fluke",0,18,-6);let b=l(12,52,(m,h)=>m<3?8690379:m===3||m===11?Os:h<15?vn:3755661);o([[0,19,-6,5,4],[2,14,-10,5,4],[8,10,-13,4.4,3.68],[14,9,-14,3.61,3.2],[19,11,-14,2.9,2.8],[21.42,15,-14,1.9,2]],b,2239066,b);for(let m of Dn)o([[21.23,14.21,-14,1.58,2.5],[21.9+2*m,15.76,-14,3.45,2.77],[22+4.42*m,17.72,-14,2.93,2.3],[22.47+6*m,20.17,-14,.58,1]],l(9,19,(h,x)=>h===1?Bs:h===0||h===8?Os:zc),Os,zc);return e.finish()}var Oh=-.47,Vc=38.55,dM=62.5,sp=32,ip=sp/(dM-Vc),pM=Oh+sp,Fh=i=>Oh+(i-Oh)*sp/(Vc-Oh);function rp(i,t){let e=r1(i,t);e.name+="_Chibi";for(let n of e.children){let s=n.name==="Head",r=n.name.startsWith("Leg"),o=n.name.startsWith("Arm"),a=f=>{let{x:d,y:u,z:p}=f;if(s){let g=Bt.smoothstep(Vc-u,0,20);f.x=d*(ip-.14*g),f.z=p*(ip-.15*g),f.y=pM+(u-Vc)*(u>=Vc?ip:.91)}else r?(f.y=u<2.55?u:2.55+(u-2.55)*(Fh(10.5)-2.55)/7.95,f.x*=1.045):n.name==="Fluke"?(f.x*=1.12,f.y=Fh(u),f.z*=1.17):o?(f.x*=1.05,f.y=Fh(u)+Math.max(0,23.5-u)*-.15,f.z=p*1.05+.14*(36-u)):(f.y=Fh(u),f.x=d*(1.045+.035*Bt.smoothstep(26-u,0,14)),f.z=p*1.11);return f},l=a(n.position.clone()),c=n.geometry.attributes.position;for(let f=0;f<c.count;f++){let d=a(new H().fromBufferAttribute(c,f).add(n.position)).sub(l);c.setXYZ(f,d.x,d.y,d.z)}n.position.copy(l),n.geometry.computeVertexNormals(),n.geometry.computeBoundingSphere()}return e}function o1(i,t){let e=rp(i,t);e.name+="_Balanced";let n=e.getObjectByName("Head"),s=n.geometry.attributes.position,r=31.53,o=.786,a=.805,l=n.position.y,c=r+(l-r)*o;for(let f=0;f<s.count;f++){let d=s.getX(f),u=s.getY(f)+l,p=s.getZ(f),g=Bt.smoothstep(r-u,0,12),b=.801-.038*Bt.smoothstep(Math.abs(d),14,18);s.setXYZ(f,d*Bt.lerp(b,.887,g),r+(u-r)*(u<r?1:o)-c,p*Bt.lerp(a,.956,g))}return n.position.y=c,n.geometry.computeVertexNormals(),n.geometry.computeBoundingBox(),n.geometry.computeBoundingSphere(),e}var Wn=(...i)=>new H(...i),op=Math.PI/180,ke=(i=0,t=0,e=0)=>new Be().setFromEuler(new rn(op*i,op*t,op*e,"ZXY")),ks=Bt.smootherstep,Rw=Bt.lerp,fs=(i,t,e,n,s)=>ks(i,t,e)*(1-ks(i,n,s)),a1=(i,t)=>new Be().setFromUnitVectors(i.normalize(),t.normalize());function mM(i,t,e,n){let s=t==="L"?1:-1,r="Arm_"+t,o="Elbow_"+t,a=Wn(s*7.35,28.62,.14),l=Wn(s*2.07,-5.45,.94),c=Wn(s*2.87,-6.07,1.67),f=l.length(),d=c.length(),u=e.clone().sub(a),p=Math.min(u.length(),f+d-.01),g=u.normalize(),b=Wn(s*.88,-1,.05);b.addScaledVector(g,-b.dot(g)).normalize();let m=(f*f-d*d+p*p)/(2*p),h=g.clone().multiplyScalar(m).addScaledVector(b,Math.sqrt(Math.max(0,f*f-m*m))),x=g.multiplyScalar(p).sub(h),v=a1(l,h),y=v.clone().invert().multiply(a1(c,x));i.q[r].slerp(v,n),i.q[o].slerp(y,n)}function gM(i,t){return i==="Sleep"?1:i==="LieDown"||i==="Wake"?i==="Wake"?1-t:t:0}function c1(i,t,e){let{q:n,v:s}=e,r={};for(let l of t1)r[l]={scale:[1e-5,1e-5,1e-5]};function o(l,c,f=ke(),d=1){r[l]={scale:(Array.isArray(d)?d:[d,d,d]).map(u=>Math.max(1e-5,u))},c&&(r[l].position=c.toArray()),f&&(r[l].quaternion=f.toArray())}let a=Math.sin(t*Math.PI*2);if(["Eat","TeaTime","Cuddle"].includes(i)){let l=fs(t,0,.19,.82,1),c=fs(t,.095,.18,.83,.92);n.Spine.slerp(ke(),l);let f,d;if(i==="Eat"){let u=fs(t,.18,.26,.31,.45)+fs(t,.49,.57,.62,.76),p=fs(t,.29,.43,.46,.54)+fs(t,.6,.74,.77,.85),g=fs(t,.265,.315,.417,.456)+fs(t,.575,.625,.727,.766),b=Wn(1.6,22+2.32*l+.36*a,10.85);f=b.clone().add(Wn(4.78,-.43,0)),d=Wn(-7.95+1.94*u+1.72*p,b.y+3.79-1.48*u+2.83*p,10.4+.61*p);let m=ke(0,13*p-2,7-9*u+18*p);o("Bowl",b,ke(),c),o("Spoon",d,m,c),o("Bite",d.clone().add(Wn(6.22,0,0).applyQuaternion(m)),m,g),n.Head.slerp(ke(10-5*p,-4+7*p,2*a),l)}else if(i==="TeaTime"){let u=fs(t,.24,.45,.61,.8),p=Wn(0,21.7+2.25*l+7.52*u,10.44+1.62*u),g=ke(-24*u);f=p.clone().add(Wn(4.43,-.21,-.64)),d=f.clone(),d.x*=-1,o("Tea",p,g,c),n.Head.slerp(ke(7-3*u,0,a),l)}else{let u=fs(t,.2,.41,.66,.82),p=Wn(.48*a,21.54+2.08*l+1.44*u,10.86-1.04*u),g=ke(0,0,4*a);f=p.clone().add(Wn(8.55-1.73*u,-.67,3.53).applyQuaternion(g)),d=p.clone().add(Wn(-8.55+1.73*u,-.67,3.53).applyQuaternion(g)),o("Whale",p,g,[c*.91,c,c*(1-.12*u)]),n.Head.slerp(ke(5*u,0,6*a+2*u),l),n.Hair=ke(-3*u,0,-5*a)}for(let u of["L","R"]){let p="Arm_"+u,g=i==="Cuddle"?1.68:i==="TeaTime"?1.18:.63;s[p][2]=g*l;let b=u==="L"?f:d;b.z-=g,mM(e,u,b,l)}}if(["LieDown","Sleep","Wake"].includes(i)){let l=gM(i,t),c=ks(l,.25,.79),f=ks(l,0,.26),d=ks(l,.7,1),u=i==="Sleep"?Math.sin(t*2*Math.PI):0,p=ks(l,0,.29),g=80*c,b=10.8758*(1-Math.cos(p*Math.PI/2))-2.93*Math.sin(p*Math.PI/2);s.Hips=[0,-b+4.39*f+10.55*c,18.5*ks(l,.08,.78)],n.Hips=ke(-g),n.Spine=ke(2*Math.sin(c*Math.PI)+.66*u),n.Head=ke(7*Math.sin(c*Math.PI)+2*c,5*c+1.3*u,0),n.Hair=ke(-7*c,0,0),n.Hem=ke(-27*p*(1-c)),n.Skirt=ke(),n.Tail=ke(16*p*(1-c),-24*c,5*p),n.Fluke=ke(0,-114*c,0);for(let m of["L","R"]){let h=m==="L"?1:-1;n["Leg_"+m]=ke(-90*p+g,0,0),n["Foot_"+m]=ke(21*c),n["Arm_"+m]=ke(-25*Math.sin(c*Math.PI),0,h*(1-6*c)),n["Elbow_"+m]=ke(-13*p+11*c)}o("Bed",Wn(0,-.49,0),ke(),[f,f,f]),o("Quilt",Wn(0,27.74+.26*u,33.3),ke(),[ks(l,.7,.77),ks(l,.7,.77),.898*d]),o("SleepFace",null,null,+(l>.57))}return n.Hips??=ke(),r}var{sin:Ai,cos:ma,PI:no,asin:xM}=Math,Hc=no/180,Gc=Bt.smootherstep,$n=(i=0,t=0,e=0)=>new Be().setFromEuler(new rn(i*Hc,t*Hc,e*Hc,"ZXY")),_M={Idle:5.2,Walk:1.08,Wave:3.25,SitDown:1.1,Seated:4.8,StandUp:1.1,Eat:6.1,TeaTime:4.8,Cuddle:5.2,LieDown:3,Sleep:5.6,Wake:3};function yM(i,t){let e=2*no*t,n=i==="Walk",s=i==="Wave",r=i==="Seated",o=i==="SitDown"||i==="StandUp",a=i==="StandUp"?1-t:t,l=r?1:o?Gc(a,0,1):0,c=o?Ai(no*l):0,f=o?0:Ai(e),d=s?Gc(t,0,.23)*(1-Gc(t,.72,1)):0,u=s?Ai(6*e-.4)*d:0,p=n?Ai(2*e)*1.2:f*1.3,g=n?Ai(e)*1.9:f*3,b={},m={};b.Spine=$n(1.35*c+p*.42+d*1.8-l*2.5,n?-Ai(e)*4:d*4,n?ma(e)*1.6:d*2.1),b.Head=$n(p+7*c+1.6*l-d*2.5,-g*.55-d*5,(n?.55:1.8)*f+d*3),b.Hair=$n(-p*.7-6*c+4*l,g*.22,-f*2.55-d*3),b.Skirt=$n(n?1.5*Ai(2*e):0,n?4*Ai(e):0,n?-ma(e)*2.2:0),b.Hem=$n(-27*l),b.Tail=$n(15*l,3*f,l*6+(n?4:2.7)*f),b.Fluke=$n(2*f,-6*f,6*Ai(2*e)*(o?0:1));let h=10.405787-2.55,x=no*.5*l,v=h*(1-ma(x))+3.02*(1-ma(x))-2.93*Ai(x),y=3.35,S=n?y*(1-4*(t%.5)):0,E=h-Math.sqrt(h**2-S**2);m.Hips=[0,-v-E,0];for(let C of["L","R"]){let M=C==="L"?1:-1,_="Arm_"+C,T="Elbow_"+C;m[_]=[0,0,0];let w="Leg_"+C,R="Foot_"+C,N=(t+(C==="L"?0:.5))%1,A=N>.5,F=(N-.5)*2,k=n?A?-y*ma(no*F):y*(1-4*N):0,G=xM(k/h),W=n&&A?1.9*Ai(no*F)**2:0;if(m[w]=[0,n?W+E-h*(1-ma(G)):0,0],b[w]=$n(0,M*5*l,0).multiply($n(-G/Hc-90*l)),b[R]=$n(G/Hc+W*2.3*Ai(2*no*F)),b[_]=$n(n?k*5:1.8*f-3*l-23*c,0,M*(1.7+2*l+3*c)),b[T]=$n(-3-1.2*f-W*3-19*l,0,0),s&&C==="R"){m[_]=[-1.35*d,.32*d,1.5*d];let U=$n(-53,0,-70+u*3),$=$n(-39+u*3,0,-136+u*18);b[_].slerp(U,d),b[T].slerp(U.clone().invert().multiply($),Gc(t,.05,.26)*(1-Gc(t,.7,.95)))}}return{q:b,v:m}}function l1(i){let t=Object.fromEntries(i.map(e=>[e.name,e.position]));return Object.entries(_M).map(([e,n])=>{let s=Math.ceil(n*15)*2,r=[],o={};function a(c,f){(o[c]??=[]).push(...f)}for(let c=0;c<=s;c++){let f=yM(e,c/s),{q:d,v:u}=f;r.push(n*c/s);let p=c1(e,c/s,f);for(let[g,b]of Object.entries(p))for(let[m,h]of Object.entries(b))a(g+"."+m,h);for(let[g,b]of Object.entries(d))a(g+".quaternion",b.toArray());for(let[g,b]of Object.entries(u))a(g+".position",t[g].clone().add(new H(...b)).toArray())}let l=new qr(e,n,Object.entries(o).map(([c,f])=>c.endsWith(".quaternion")?new Ls(c,r,f):new Us(c,r,f)));if(!l.validate())throw Error(e);return l.optimize()})}var ga=Bt.smoothstep;function en(i,t){let e=o1(i,t),n=new ie;n.name=e.name+"_Rig",n.expression=e.expression;let s=e.children[0].geometry.attributes.position;for(let p=0;p<s.count;p++)Math.abs(s.getY(p)-4.2)<.02&&Math.abs(s.getZ(p)-8.6)<.02&&Math.abs(s.getX(p))<8.6&&s.setZ(p,8.05);let r=[],o={},a={};function l(p,g,b,m,h){let x=new ea;x.name=p,a[p]=new H(b,m,h),x.position.copy(a[p]),g&&x.position.sub(a[g]),(g?r[o[g]]:n).add(x),o[p]=r.push(x)-1}l("Hips",null,0,10.405787,0),l("Spine","Hips",0,21.23,0),l("Head","Spine",0,31.53,0),l("Hair","Head",0,31,-9),l("Skirt","Hips",0,20,0),l("Hem","Skirt",0,18,0),l("Tail","Hips",0,14.68,-7.02),l("Fluke","Tail",18,7.45,-16);for(let p of["L","R"]){let g=p==="L"?1:-1;l("Arm_"+p,"Spine",g*7.35,28.62,.14),l("Elbow_"+p,"Arm_"+p,g*9.42,23.17,1.08),l("Leg_"+p,"Hips",g*3.135,10.405787,0),l("Foot_"+p,"Leg_"+p,g*3.135,2.55,0)}let c=e.children[0].material.map.image,f=[".............",".....x.x.....","......x......",".............","...xxxx...x.x","..xxxxxx...x.",".xxoxxxxx..x.",".xxxxxxxxxxx.","..ooooooox...","....oooo....."];for(let p=0;p<28;p++)for(let g=0;g<20;g++){let b=Math.min(g,19-g,p,27-p),m=f[Math.floor((p-6)/1.5)]?.[g-3],h=b<2?2236733:b===2?6451878:m==="x"?7441350:m==="o"?11983615:p>=22&&p<=23&&g>5&&g<14?7441350:3687284;c.data.set([h>>16,h>>8&255,h&255,255],((964+p)*c.width+964+g)*4)}let d=e.children.map(p=>{let g=p.geometry.translate(...p.position.toArray()),b=g.attributes.position,m=[],h=[];for(let x=0;x<b.count;x++){let v=b.getX(x),y=b.getY(x),S=b.getZ(x),E=p.name.at(-1),C=p.name,M=C,_=0;C==="Head"?(M="Hair",_=1-ga(y,17,31)):C==="Fluke"?(C="Tail",M="Fluke",_=ga(v,13,23)):C==="Dress"?y>21.45?(C="Spine",M="Hips",_=1-ga(y,21.45,24.5)):(C="Skirt",M="Hem",_=ga(S,-1,5)*(1-ga(y,15,21.45))):C.startsWith("Arm_")?(M="Elbow_"+E,_=+(x>=28*(i?1:4))):(M="Foot_"+E,_=+(x>=28*(i?1:3)),!t&&y<-.45&&g.attributes.normal.getY(x)<-.95&&g.attributes.uv.setXY(x,(974+(Math.abs(v)-3.135)*3.54)/c.width,(978-(S-.86)*3.42)/c.height),x<28&&(_=1-ga(y,2.55,5.3))),m.push(o[C],o[M],0,0),h.push(1-_,_,0,0)}return g.setAttribute("skinIndex",new zr(m,4)),g.setAttribute("skinWeight",new re(h,4)),g}),u=new ac(dr(d),e.children[0].material);return u.name="Xihe",u.frustumCulled=!1,n.add(u),n.updateMatrixWorld(!0),u.bind(new cc(r)),e1(n,e),n.animations=l1(r),n}function f1(){let i=[];function o(l,c,f,d,u,p,g,b=0,m=0){let h=new xe(d,u,p).rotateZ(b).rotateY(m).translate(l,c,f),x=new te(g),v=[];for(let y=0;y<h.attributes.position.count;y++)v.push(x.r,x.g,x.b);h.setAttribute("color",new re(v,3)),i.push(h)}for(let[l,c,f,d]of[[-4.05,11,5.7,16773070],[-2.95,14,7.6,16773070],[-1.85,15.7,9.1,16773070],[-.75,16.4,9.3,8888011],[.35,16.2,9.4,8888011],[1.45,15.4,9,8888011],[2.55,14,8.5,8888011],[3.65,12,7.6,8888011],[4.75,9.3,6.2,8888011],[5.85,5.5,4,10467037]])o(-1,l,0,c-2,1.1,f,d),o(-1,l,0,c,1.099,f-2,d);for(let l of[-1,1])o(-1+l*3.45,.38,4.79,1.03,1.33,.38,3622773),o(-1+l*3.45-.16,.72,5.03,.38,.39,.11,16776172),o(-1+l*4.31,-.75,4.71,1.67,.63,.3,16756144),o(-1+l*.45,-.45,4.82,1,.34,.25,3622773,l*.38),o(-1+l*6.35,-1.92,4.17,3.35,1.55,1.6,7375032,-l*.47),o(-1+l*7.55,-2.57,4.26,1.65,1.2,1.4,8888011,-l*.47);for(let[l,c,f,d,u,p]of[[7.2,-.45,4.6,3.4,4,.08],[9.5,.14,3.35,3,3,.46],[10.8,1.6,2.4,3,2.55,.08],[9.3,3.4,4.3,2.15,2.3,-.69],[8.3,4.22,2.65,1.7,2,-.44],[12.36,3.55,4.55,2.18,2.36,.65],[13.74,4.35,2.16,1.72,2,.4]])o(l,c,0,f,d,u,8888011,p);o(-1,6.94,0,.84,1.6,1,16773070);for(let l of[-1,1])o(-1+l*1.13,7.75,0,2.55,1.1,1,16773070,l*.55);o(3.18,2.99,4.16,2.44,.63,.49,16773070),o(3.18,2.99,4.17,.66,2.4,.5,16773070),o(3.18,2.99,4.18,1.36,1.38,.52,16773070),o(-3.45,4.74,3.16,1.73,.46,.28,12374246);let a=new zt(dr(i),new pe({vertexColors:!0,roughness:.98}));return a.name="WhalePlush",a.castShadow=!0,a.receiveShadow=!0,a}var io=[],vM=[2325888,12934258,15112269,6846896,4298369,7754138,11817529,3233410,14126233];for(let i=0;i<3;i++)for(let t of[-1,1])if(!(!i&&t<0))for(let e=0;e<9;e++){let n=io.length,s=t*20.5+(e-4)*3.95,r=4.65+17*i;io.push({id:n,row:i,x:s,y:r,color:vM[(e*5+i*2+(t+1)*2)%9],world:[252+1.48*s,r*1.28+5.26*1.46,31.8]})}var{PI:zs,sin:Wc,cos:MM}=Math,{smootherstep:Kn,lerp:h1}=Bt,hs=(...i)=>new H(...i),so=2.65,ro=8.6,ap=8.25,SM=zs/2,bM=.32;function wM(){let i=new ie,t=new ie;i.add(t),i.userData.action="read";let e=1602429,n=16764016,s=16772553;function r(f,d,u,p,g,b,m,h){let x=new zt(new xe(g,b,m),new pe({color:h}));return x.position.set(d,u,p),f.add(x),x}let o=[];for(let f of[-1,1]){let d=new ie;t.add(d),o.push(d),r(d,4.1*f,0,.27,7.85,10,.5,s),r(d,ap*f/2,0,.66,ap,10.52,.28,e);for(let u of[-4.51,4.51])r(d,4.1*f,u,.82,7,.14,.055,n);for(let u of[.65,7.55])r(d,u*f,0,.82,.13,9,.055,n);if(f===-1){for(let u=-2;u<=2;u++)r(d,-4.1,u*.61,.84,(3-Math.abs(u))*.88,.65,.06,n);r(d,-4.1,-2.55,.84,3.55,.3,.06,s)}else r(d,4.1,0,.84,1.1,1.1,.05,n).rotation.z=zs/4;for(let u=0;u<7;u++)r(d,f*3.85,3.45-u*1.05,-.003,u===6?3.25:5.8,.17,.036,10649186)}r(t,0,0,.47,1.68,10.52,.89,e);for(let f of[-4.1,-3.53,2.8,4.1])r(t,0,f,.5,1.73,.29,.9,n);let a=new ie;t.add(a),r(a,4,0,0,7.83,9.98,.07,16775132);for(let f=0;f<6;f++)r(a,3.85,3.45-f*1.1,0,5.45,.16,.09,9599333);function l(f,d){let u=h1(SM,bM,f);t.position.z=ap*Wc(u)/2,o[0].rotation.y=-u,o[1].rotation.y=u,a.visible=d>0&&d<1,a.rotation.y=h1(zs-u,u,d),a.position.z=-.1}let c=[];return i.traverse(f=>{f.isMesh&&f.material.color.getHex()===e&&c.push(f.material)}),{book:i,fold:l,tint(f){c.forEach(d=>d.color.setHex(f))}}}var u1=(i,t)=>new Be().setFromUnitVectors(i.normalize(),t.normalize());function gr(i,t,e,n){let s=t==="L"?1:-1,r="Arm_"+t,o="Elbow_"+t,a=hs(s*7.35,28.62,.14),l=hs(s*2.07,-5.45,.94),c=hs(s*2.87,-6.07,1.67),f=l.length(),d=c.length(),u=e.clone().sub(a),p=Math.min(u.length(),f+d-.01),g=u.normalize(),b=hs(s*.88,-1,.05);b.addScaledVector(g,-b.dot(g)).normalize();let m=(f*f-d*d+p*p)/(2*p),h=g.clone().multiplyScalar(m).addScaledVector(b,Math.sqrt(Math.max(0,f*f-m*m))),x=g.multiplyScalar(p).sub(h),v=u1(l,h),y=v.clone().invert().multiply(u1(c,x));i.q[r].slerp(v,n),i.q[o].slerp(y,n)}function d1(i,t,e,n=[]){let{book:s,fold:r,tint:o}=wM(),a=null,l=hs();function c(){let h=Math.floor(Math.random()*(io.length-+(a!==null)));return a=io[h+ +(a!==null&&h>=a.id)],l.fromArray(a.world),o(a.color),document.documentElement.dataset.volume=String(a.id),a}s.scale.setScalar(e),i.add(s);let{Spine:f,Head:d}=t,u={q:{}},p=[];for(let h of["Arm_L","Arm_R","Elbow_L","Elbow_R","Head"]){let x=t[h].quaternion;u.q[h]=x,p.push([x,x.clone()])}let g=!1;function b(){if(g)for(let[h,x]of p)h.copy(x);g=!1}function m(h,x){let v=h==="pull"||h==="replace",y=h==="pages",S=v?x:h==="carry"||y?1:0,E=Kn(S,.24,.58),C=Kn(S,.57,.98),M=y?Kn(x,.095,.225)*(1-Kn(x,.805,.94)):0,_=y?Kn(x,.42,.57):0;if(r(M,_),s.visible=S>0,a&&n[a.id]&&(n[a.id].visible=!s.visible),s.position.copy(l),s.position.z+=E*15,s.quaternion.identity(),!S){s.position.set(0,0,0);return}for(let[$,at]of p)at.copy($);g=!0;let T=$=>f.localToWorld($.sub(hs(0,21.23,0))),w=$=>f.worldToLocal($).add(hs(0,21.23,0)),R=y?Kn(x,0,.11)*(1-Kn(x,.935,1)):0,N=.075+.545*M,A=hs(0,23.25+1*R,12.89+.02*R+1.49*M);s.position.lerp(T(A.clone()),C);let F=f.getWorldQuaternion(new Be);F.multiply(new Be().setFromEuler(new rn(N,zs/2*(1-M),0,"XYZ"))),s.quaternion.slerp(F,C),s.updateMatrixWorld(!0);let k=w(s.localToWorld(hs(.1,a.row===0?4:a.row===2?-3:0,4.9))),G=Wc(zs*_);for(let $ of["L","R"]){let at=$==="L"?1:-1,lt=hs(at*(6.5+4.04*M),22.45+1.6*M,10.84+.31*M+1.52*Wc(zs*M)**4);$==="R"&&G>0&&(lt.x+=G*1.26,lt.y+=G*2,lt.z+=G*.4),at>0?lt.x+=Wc(zs*M)*(13*M-7.05):lt.x-=.66*Wc(zs*Kn(M,0,.2));let pt=$==="L";gr(u,$,pt?k.clone().lerp(lt,Kn(S,.78,.98)):lt,pt?Kn(S,.015,.235):Kn(S,.65,.96))}let W=y?Kn(x,0,.16)*(1-Kn(x,.87,1)):0,U=new Be().setFromEuler(new rn(.22*W+.025*G+(1-a.row)*.24*(1-C),.08*W*MM(x*zs*4)-.21*(1-C),0));d.quaternion.slerp(U,Kn(S,0,.23)*(1-.75*C*(1-W)))}return{book:s,restore:b,update:m,choose:c,get row(){return a?.row}}}var yi=Bt.smootherstep,xr=Bt.lerp,TM=[[165,326,0,54],[178,301,77,211],[316,447,57,212],[496,562,0,85],[545,826,0,123],[809,956,0,88],[575,635,163,225],[615,760,150,237],[638,862,213,287]],cp=(i,t)=>(i>=189||i>=170&&t>230)&&i<=927&&t>=30&&t<=258&&!TM.some(([e,n,s,r])=>i>=e&&i<=n&&t>=s&&t<=r),p1=[];for(let i=170;i<927;i+=5)for(let t=30;t<259;t+=5)cp(i,t)&&p1.push([i,t]);var Vh=([i,t],[e,n])=>Math.hypot(e-i,n-t),AM=[[309,63],[309,238],[336,218],[380,247],[478,247],[459,130],[449,68],[329,65],[475,96],[456,69],[530,116],[556,124],[562,200],[606,235],[630,233],[770,208],[777,111],[876,207],[895,128],[600,133]];function EM(i,t){let e=Math.ceil(Vh(i,t));for(let n=1;n<=e;n++)if(!cp(xr(i[0],t[0],n/e),xr(i[1],t[1],n/e)))return!1;return!0}function Gh(i,t){cp(...t)||(t=p1.reduce((r,o)=>Vh(r,t)<Vh(o,t)?r:o));let e=new Set([i,...AM,t]),n=new Map,s=new Map([[i,0]]);for(;e.size;){let r=[...e].sort((o,a)=>(s.get(o)??1/0)-(s.get(a)??1/0))[0];if(!s.has(r))break;if(r===t){let o=[];for(let a=t;a!==i;a=n.get(a))o.unshift(a);return o}e.delete(r);for(let o of e){let a=s.get(r)+Vh(r,o);a<(s.get(o)??1/0)&&EM(r,o)&&(s.set(o,a),n.set(o,r))}}return[]}var Bh={sofa:{from:[670,133],at:[681,34,74],angle:.04},cushion:{from:[555,197],at:[616,14,197],angle:Math.PI/2},read:{from:[254,238],at:[257,41,180],angle:.55}},kh={hug:"sofa",tea:"cushion",read:"read",sofa:"sofa",cushion:"cushion",tv:"sofa"},zh={walk:"\u5728\u5BA2\u5385\u6563\u6B65",wave:"\u5411\u4F60\u6325\u4E86\u6325\u624B",sofa:"\u5728\u6C99\u53D1\u4E0A\u6B47\u4E00\u4F1A\u513F",cushion:"\u5750\u5728\u8336\u51E0\u65C1",hug:"\u62B1\u62B1\u5C0F\u9CB8\u9C7C",tea:"\u6367\u8D77\u676F\u5B50\u559D\u53E3\u70ED\u8336",read:"\u7FFB\u5F00\u6D77\u8FB9\u7684\u6545\u4E8B\u4E66",tv:"\u5750\u4E0B\u770B\u6D77\u8FB9\u7684\u665A\u971E",stand:"\u8D77\u8EAB\u8D70\u52A8"};function m1(i,t=[]){let e=en(!1),n=1.46;e.scale.setScalar(n),i.add(e),e.userData.action="wave";let s=new tn(e),r={};for(let U of e.animations){r[U.name]=s.clipAction(U);let $=r[U.name];$.play(),$.paused=!0,$.weight=0}let o={};e.traverse(U=>{U.name&&(o[U.name]=U)});for(let U of e.children)U.isMesh&&U.name!=="Xihe"&&(U.visible=!1);let a=[];function l(U,$,at){let lt=U==="Whale"?f1():o[U].clone();lt.visible=!0,lt.userData.action=$,lt.scale.setScalar(n),i.add(lt),a.push({mesh:lt,name:U,action:$,pos:new H(...at)})}l("Whale","hug",[711,38.5,82]),l("Tea","tea",[645,33.65,197]);let c=d1(i,o,n,t),f=c.book,d="",u,p;function g(U,$,at,lt){if(M=Gh([h.x,h.z],$),!M.length){T="\u4E66\u67B6\u524D\u7684\u8DEF\u88AB\u6321\u4F4F\u4E86",d="",A();return}d=U,w=at,T=lt,N("move","Walk")}let b=[o.Hips.position,o.Spine.position,...["Leg_L","Leg_R","Foot_L","Foot_R","Hem","Tail","Hair","Arm_L","Arm_R","Elbow_L","Elbow_R","Spine"].map(U=>o[U].quaternion)].map(U=>[U,U.clone()]),m=!1,h=new H(517,1.1,165),x=.26,v="still",y="Idle",S=0,E="",C="",M=[],_=null,T="",w=.26,R=(U,$)=>U>557&&U<810&&$>50&&$<235?1.75:.78;function N(U,$){v=U,S=0,y=$,document.documentElement.dataset.phase=U}function A(){if(N("still",E?"Seated":"Idle"),C="",_){let U=_;_=null,k(...U)}}function F(){let U={wave:"Wave",tea:"TeaTime",hug:"Cuddle",read:"Seated"}[C];T=zh[C],C==="read"&&(d="pages"),U?N("busy",U):A()}function k(U,$){if(d){U!=="read"&&(_=[U,$]);return}if(["rise","sit","busy"].includes(v)){_=[U,$];return}if(E){if(E===kh[U]&&["tea","hug","tv"].includes(U)){C=U,F();return}_=U===E||U==="stand"?null:[U,$],T="\u963F\u6C50\u7AD9\u8D77\u6765\u5566",N("rise","StandUp");return}if(C=U,U==="stand"){T="",A();return}if(U==="wave"){w=$,N("turn","Idle");return}if(U==="read"){let lt=c.choose(),pt=Math.min(309,lt.world[0]+10);return u=[pt,62],p=[pt,65],g("fetch",u,-Math.PI,"\u53BB\u4E66\u67B6\u627E\u4E00\u672C\u6545\u4E8B\u4E66")}let at=Bh[kh[U]];if(M=Gh([h.x,h.z],at?.from||$),!M.length){T="\u6362\u4E2A\u5730\u65B9\u8D70\u8D70\u5427",A();return}w=at?.angle??.26,T=U==="walk"?zh.walk:"\u8D70\u8FC7\u53BB \xB7 "+zh[U],N("move","Walk")}function G(U,$){let at=Math.atan2(Math.sin(U-x),Math.cos(U-x));return x+=Bt.clamp(at,-$*6.4,$*6.4),Math.abs(at)}function W(U){if(S+=U,v==="move"){let[X,tt]=M[0],Q=Math.hypot(X-h.x,tt-h.z),P=G(Math.atan2(X-h.x,tt-h.z),U),B=U*83*Math.max(.08,1-P/2.6);Q<B+.02?(h.x=X,h.z=tt,M.shift(),M.length||N("turn","Idle")):(h.x+=(X-h.x)*B/Q,h.z+=(tt-h.z)*B/Q),h.y=R(h.x,h.z)}else if(v==="turn"&&G(w,U)<.06)d==="fetch"||d==="return"?(d=d==="fetch"?"pull":"replace",T=d==="pull"?"\u4ECE\u4E66\u67B6\u4E0A\u62BD\u51FA\u6545\u4E8B\u4E66":"\u628A\u6545\u4E8B\u4E66\u653E\u56DE\u539F\u4F4D",N(d,"Idle")):kh[C]?(E=kh[C],N("sit","SitDown")):F();else if(v==="pull"||v==="replace"){let X=v==="pull",tt=X?S/so:1-S/so;h.z=xr(u[1],p[1],yi(tt,.54,.98)),x=xr(-Math.PI,-1.42,yi(tt,.58,.99)),S>=so&&(X?g("chair",Bh.read.from,Bh.read.angle,"\u6367\u7740\u4E66\u53BB\u9605\u8BFB\u6905"):_?(d="",A()):(d="",T="\u6545\u4E8B\u4E66\u653E\u597D\u5566",A()))}else if(v==="sit"||v==="rise"){let X=v==="sit",tt=Bh[E],Q=Math.min(S/1.1,1),P=yi(X?Q:1-Q,0,1);h.set(xr(tt.from[0],tt.at[0],P),xr(R(...tt.from),tt.at[1],yi(P,0,.36))+12*Math.sin(P*Math.PI),xr(tt.from[1],tt.at[2],P)),Q>=1&&(X?F():(E="",d==="closed"?g("return",p,-1.42,"\u628A\u4E66\u9001\u56DE\u4E66\u67B6"):(T="",A())))}else if(d==="pages"){let X=S/ro;_&&(X>.24&&X<.4||X>.58&&X<.8)&&(S=ro*.8),S>=ro?(d="closed",T="\u8BFB\u5B8C\u5566\uFF0C\u53BB\u8FD8\u4E66",N("rise","StandUp")):S>ro*.8?T="\u5408\u4E0A\u6545\u4E8B\u4E66":S>ro*.4&&(T="\u7FFB\u5230\u4E0B\u4E00\u9875")}else v==="busy"&&S>=r[y].getClip().duration&&(T=E?zh[E]:" ",A());let $=r[y].getClip().duration,at=S*(y==="Walk"?2.6:1)%$/$;for(let[X,tt]of Object.entries(r))tt.weight=xr(tt.weight,+(X===y),U&&v!=="rise"?1-Math.exp(-U*24):1),X===y&&(tt.time=at*$);if(c.restore(),m)for(let[X,tt]of b)X.copy(tt);m=!1,s.update(0);let lt=v==="busy"&&E,pt=Math.min(at,1-at),Ct=yi(pt,0,.095)*(1-yi(pt,.095,.23)),Tt=yi(pt,.092,.23),rt=d==="pull"||d==="replace";if(E||rt||v==="move"||v==="turn"){for(let[X,tt]of b)tt.copy(X);m=!0,E||o.Tail.rotateX(1.12)}if(E){let X=v==="sit"?yi(S/1.1,0,.55):v==="rise"?1-yi(S/1.1,.45,1):1;E!=="cushion"?(o.Tail.rotation.x+=.65*(E==="sofa"?Math.min(1,X*4):X),o.Hair.rotation.x-=.09*X):o.Tail.rotation.x+=.24*X}if(lt&&C!=="read"||E&&v==="still"){o.Hips.position.y=2.46,o.Hips.position.z=0,C==="tea"?(o.Spine.position.z+=3.35*Ct,o.Spine.rotateX(.28*Ct)):C==="hug"&&(o.Spine.rotateY(.79*Ct),o.Spine.rotateZ(-.19*Ct));for(let X of["L","R"])o["Leg_"+X].rotation.set(-Math.PI/2,0,0);o.Hem.rotation.x=-.47}if(rt){let X=d==="pull"?S/so:1-S/so,tt=yi(X,.54,.98),Q=yi(X,0,.22)*(1-yi(X,.48,.83)),P=c.row===0?Q:0,B=1.17*P;o.Hips.position.y-=7.856*(1-Math.cos(B)),o.Hips.position.z-=2.8*P,o.Hem.rotation.x-=.4*P,o.Spine.rotateX(.21*P),o.Tail.rotateX(.46*P),c.row===2&&(o.Spine.position.y+=1.1*Q);for(let[Z,J]of[["L",0],["R",.095]]){let j=yi(X,.54+J,.885+J);o["Leg_"+Z].rotation.z=(j-tt)*1.08,o["Leg_"+Z].rotation.x=-B-.18*Math.sin(Math.PI*j),o["Foot_"+Z].rotation.x+=B}}e.position.copy(h),e.rotation.y=x,e.updateMatrixWorld(!0);for(let{name:X,mesh:tt,action:Q,pos:P}of a){let B=lt&&C===Q?Tt:0,Z=o[X],J=Z.getWorldPosition(new H);if(J.y-=n*(10.405787-o.Hips.position.y),tt.position.copy(P).lerp(J,B),tt.position.y+=(Q==="tea"?3:5)*Math.sin(B*Math.PI),tt.quaternion.identity().slerp(Z.getWorldQuaternion(new Be),B),lt&&Q===C&&Ct>0){let j={q:{}};for(let O of["L","R"]){let ct=O==="L"?1:-1,vt=new H(ct*(Q==="tea"?4.35:7.4),0,Q==="tea"?-.45:3.6);tt.localToWorld(vt),o.Spine.worldToLocal(vt).add(new H(0,21.23,0)),vt.z-=o["Arm_"+O].position.z-.14;for(let bt of["Arm_","Elbow_"])j.q[bt+O]=o[bt+O].quaternion;gr(j,O,vt,Ct)}}}let xt=d==="pages"?S/ro:d==="pull"||d==="replace"?S/so:at,gt=["chair","closed","return"].includes(d);c.update(gt?"carry":d,d==="replace"?1-xt:xt),e.updateMatrixWorld(!0),document.documentElement.dataset.stage=d;let ft=(C==="hug"||C==="wave")&&v==="busy"&&at>.25&&at<.8?"happy":C==="tea"&&lt&&at>.44&&at<.64||S%5.1>4.99?"blink":"calm";e.userData.mood!==ft&&(e.expression(ft),e.userData.mood=ft),document.documentElement.dataset.progress=xt.toFixed(3),document.documentElement.dataset.seat=E,document.documentElement.dataset.act=C}return N("still","Idle"),W(0),{enter(U,$,at){h.set(U,1.1,$),x=at,T="",M=[],_=null,d="",A()},go:k,update:W,fish:e,props:a.map(U=>U.mesh),book:f,pos:h,status:()=>T.trim()||"\u70B9\u5730\u9762\u8D70\u52A8 \xB7 \u70B9\u5BB6\u5177\u4E92\u52A8 \xB7 \u62D6\u52A8\u65CB\u8F6C",get seat(){return E},get active(){return v!=="still"}}}var Xn=192,oo=i=>[0,2,7,9].includes(i),CM=[[48,244,0],[48,216,0],[48,80,96],[48,44,96],[124,44,96],[124,80,96],[124,216,Xn],[124,244,Xn]],RM=[[1,9,-1,[[170,247,0],...CM]],[9,0,2,[[226,236],[288,236],[339,236]]],[9,2,6,[[142,242],[142,288],[142,343]]],[0,7,5,[[453,237],[453,288],[453,349]]],[1,8,3,[[170,247],[142,288],[142,347]]],[1,3,-1,[[409,247],[409,288],[409,346]]],[1,4,-1,[[552,242],[552,288],[552,344]]],[3,4,-1,[[407,368],[480,368],[536,368]]],[4,5,4,[[558,347],[624,347],[693,347]]],[1,6,1,[[914,166],[960,166],[995,166],[995,196],[1018,212]]]];function g1(i,t,e,n){let s=[{room:i,edges:[]}],r=new Set([i]);for(let{room:o,edges:a}of s){if(o===t){let d=function([p,g,b],m){let h=l.at(-1);(!h||Math.hypot(h[0]-p,h[1]-g)>.01)&&l.push([p,g,b??(oo(m)?Xn:0)])},u=function(p,g){let b=l.at(-1);if(p===1){let m=Gh(b,g);if(!m.length&&Math.hypot(b[0]-g[0],b[1]-g[1])>1)throw Error("No living room path "+b+" to "+g);for(let h of m)d(h,p)}else p===0&&b[1]<200&&d([493,224],p),p===3&&b[1]<270&&(d([b[0]<380?309:450,213],p),d([380,239],p)),p===3&&b[1]>375&&d([337,359],p),d(g,p)},l=[],c=[],f=[i];d(e,i);for(let[p,g,b,m,h]of a){u(p,m[0]);for(let x of m.slice(1))d(x,p),b>=0&&x===h&&c.push({door:b,at:l.at(-1)});f.push(g)}return n&&u(t,n),{points:l,doors:c,rooms:f}}for(let[l,c,f,d]of RM){if(o!==l&&o!==c)continue;let u=o===l?c:l;r.has(u)||(r.add(u),s.push({room:u,edges:[...a,[o,u,f,o===l?d:[...d].reverse(),d[1]]]}))}}throw Error("Unconnected rooms")}function x1({b:i,group:t,plant:e,disk:n}){let d=(y,S)=>t(0,y,0,0,S);function u(y,S,E,C){t(y,0,S,C,()=>{for(let _ of[9,57])i(E/2,_,0,E,6,7,8802615);let M=Math.round(E/14);for(let _=0;_<=M;_++)i(E*_/M,31,0,_%6?4:8,54,5,11958348);i(E/2,61,0,E+3,2,8,15249269)})}function p(y,S,E){for(let C of[-1,1])for(let M of[-1,1])i(y+C*(E/2-7),19,S+16*M,6,38,6,8802615);i(y,39,S,E,6,46,11958348),i(y,42,S,E+2,2,48,15249269),e(y+E*.32,43,S,9);for(let C=0;C<3;C++)i(y-E*.33,45+C*4,S,24,4,17,[6666150,16773589,12874631][C],C*.13);i(y,44,S,30,2,21,16773589,.12)}let g=d(0,()=>{i(298,24,308,86,48,32,6666150),i(298,49,308,97,6,42,16773589);for(let y of[271,298,325])i(y,26,325,25,38,2,9228223),i(y,39,327,11,3,3,8802615);e(266,52,308,8),n(319,53,307,22,3,15249269);for(let y of[315,323])n(y,57,307,8,7,y===315?15765582:15034465);i(96,-5,432,192,9,288,7450304);for(let y=0;y<8;y++)for(let S=0;S<12;S++)i(12+24*y,-1,300+24*S,23.4,2,23.4,(y+S)%2?13627118:14153461);i(32,25,361,48,50,91,6666150),i(32,52,361,52,5,95,16773589),i(35,56,361,38,6,52,16777215),i(35,59,361,29,1,41,9886171),i(16,64,361,4,18,4,11958348),i(22,73,361,16,4,4,11958348),i(10,103,361,6,59,75,11958348),i(14,103,361,3,52,68,9815256),e(34,55,397,7),i(30,24,470,33,48,41,16185597),n(56,12,470,32,24,16773589),n(56,25,470,42,7,16777215),n(56,29,470,32,2,14478319),i(30,49,470,8,2,8,4544107),e(140,0,533,18),i(113,90,565,67,4,5,11958348),i(108,74,561,40,37,5,6666150),i(108,61,558,40,3,1,16773589)}),b=d(0,()=>{i(86,91,44,152,10,72,11958348);for(let y=0;y<8;y++)for(let S of[!1,!0]){let E=S?124:48,C=S?88.5+17*y:207.5-17*y,M=(S?9:1)*12+y*12;i(E,M-8,C,74,15,17,11958348),i(E,M-2,C,75,4,18,15249269),i(E,M-2,C+(S?-8:8),75,2,2,16773589);for(let _ of S?[87,161]:[85])i(_,M+23,C,4,46,4,8802615),i(_,M+47,C,6,6,22,11958348,0,S?-.615:.615)}for(let y of[16,156])i(y,45,18,9,90,9,8802615);i(161,47,44,5,98,72,11958348),i(161,119,44,5,46,72,11958348),i(161,144,44,7,5,73,15249269);for(let y of[93,154])i(y,51,209,8,102,8,8802615);i(124,52,208,70,104,12,11958348);for(let y of[108,140])i(y,52,215,29,93,4,15249269),i(y<120?118:130,51,218,4,9,4,8802615);for(let y=0;y<8;y++)i(159,49+y*6,88.5+y*17,5,98+y*12,17,11958348)}),m=d(Xn,()=>{function y(S,E,C,M,_=!1){i(S+C/2,-7,E+M/2,C,12,M,_?8802615:11958348);for(let T=0;T<M;T+=18)for(let w=-(T/18%2)*48;w<C;w+=96){let R=Math.max(w,0),N=Math.min(w+96,C);i(S+(R+N)/2,-1,E+T+9,N-R-.55,2,17.55,(w+T)%4?_?14129252:16768951:_?13734241:16308398)}}y(164,0,796,288),y(0,216,164,72),y(192,288,768,288,!0),u(165,8,209,-Math.PI/2),u(8,216,79,0),e(236,0,68,24),e(907,0,45,20),p(750,38,154);for(let S of[730,770])for(let E of[88,118])i(S,13,E,5,26,5,11958348);i(750,26,103,51,7,40,6666150),i(750,45,121,51,37,6,11958348),i(750,1,110,220,2,118,14527165),i(750,2,110,210,2,107,16765900);for(let[S,E]of[[240,345],[895,352],[897,512],[241,521],[740,530]])e(S,0,E,23);u(195,570,757,0),u(952,288,282,-Math.PI/2);for(let S of[198,568,952])for(let E of[570,292])i(S,90,E,12,180,12,8802615),i(S,13,E,17,26,17,4544107),i(S,163,E,22,9,22,11958348);for(let S of[334,502]){i(650,13,S,115,26,57,11958348),i(650,29,S,111,9,55,16773589),i(650,41,S+(S===334?-24:24),115,42,12,15249269);for(let E of[-1,1])i(650+E*32,46,S,29,27,14,E===1?6666150:15505809)}p(650,420,100);for(let S=0;S<6;S++)i(943,21,322+S*42,17,23,37,11958348),e(942,33,322+S*42,11)}),h=[],x=d(Xn+180,()=>{function y(S,E,C,M,_,T){t(S,T,E,_,()=>{for(let R of[-1,1]){let N=M/Math.cos(.39);h.push(t(0,0,0,0,()=>{i(0,16,R*M/2,C,7,N+2,15398655,0,R*.39);for(let A=0;A<M;A+=33)i(0,20+(M/2-A)*Math.tan(.39),R*A,C,3,5,16383487,0,R*.39)})),i(0,0,R*M/2,C,12,N,8802615,0,R*.39);for(let A=0;A<C;A+=14)i(A-C/2+7,9,R*M/2,13.95,7,N+4,A%28?4544107:5267831,0,R*.39);for(let A=0;A<M;A+=22)i(0,11+(M/2-A)*Math.tan(.39),R*A,C,4,5,6517640,0,R*.39);for(let A of[-1,1]){i(A*(C/2-3),8,R*M/2,9,12,N+9,4544107,0,R*.39);for(let F=0;F<M-25;F+=10){let k=(M-23-F)*Math.tan(.39);i(A*(C/2-24),k/2-M*.206+4,R*(F+5),9,k,10,F%60?16773589:8802615)}}}i(0,M*.206+14,0,C+16,13,15,4544107),i(0,M*.206+22,0,C+21,4,12,6517640)})}i(480,1,288,966,8,583,8802615),y(480,288,1010,313,0,64),y(102,460,298,134,Math.PI/2,49)}),v=d(Xn,()=>{for(let y of[-6,168]){for(let S of[-6,966])i(S,y,288,12,14,590,8802615);for(let S of[-6,582])i(480,y,S,975,14,12,8802615)}for(let y of[0,192,960])for(let S of[0,576])i(y,90,S,21,180,21,8802615);for(let y of[0,960])i(y,90,288,21,180,21,8802615)});return{snow:h,stairs:b,lower:g,upper:m,roof:x,trim:v}}function lp(i,t){let e=en(!1),n=new ie,s=new tn(e);n.position.y=t===7?Xn:0,n.add(e),i.add(n);for(let p of e.children)p.isMesh&&p.name!=="Xihe"&&(p.visible=!1);e.getObjectByName("SleepFace").visible=!1,e.scale.setScalar(1.46);let r=p=>s.clipAction(e.animations.find(g=>g.name===p)).play(),o=r("Walk"),a=r("Idle"),l=null,c=0;function f(p,g,b){e.position.set(p,1,g),e.rotation.y=b}f(...t===7?[453,349,0]:[142,347,0]);function d(){!l&&!c&&(l=new H(...t===7?[443,1,508]:[93,1,361]))}function u(p){if(l){e.rotation.y=Math.atan2(l.x-e.position.x,l.z-e.position.z);let g=l.distanceTo(e.position);g<=p*81?(e.position.copy(l),l=null,e.rotation.y=t===7?0:-Math.PI/2,c=3):e.position.lerp(l,81*p/g)}if(o.weight=l?1:0,a.weight=1-o.weight,s.update(p),c>0){c=Math.max(0,c-p);let g=Math.min(1,c*2,(3-c)*2);if(t===8)for(let b of["L","R"])e.getObjectByName("Arm_"+b).rotation.x=-g*(1.1+.1*Math.sin(14*c));else e.getObjectByName("Head").rotation.y=.35*g*Math.sin(c*2)}}return{fish:e,room:n,enter:f,action:d,update:u,get active(){return!!l||c>0}}}function fp(i,t){let e=2*Math.round((i/5.6-1)/2)+1,n=i/e;for(let s=0;s<e;s++)t((s-(e-1)/2)*n,n,s%2?5:8,s%2?5400171:7901323)}function _1({b:i,group:t,texture:e}){let s=[],r,o=t(0,0,576,0,()=>{for(let[c,f]of[[357,155],[815,74]]){i(c,36,17,f,14,17,8473650),i(c,41,17,f+4,4,19,13868387);for(let d=0;d<f-9;d+=10){let u=c-f/2+d+6;i(u,45,18,11,9,12,d%3?3700828:7579224);let p=51+3*Math.sin(d);i(u,p,20,6,6,6,[16757404,16772262,16745624][d%3]),s.push([u,50,18,11,3,12],[u,p+4,20,7,2.6,7])}}for(let[c,f]of[[168,126],[684,86],[908,60]]){for(let u=-1;u<=1;u++)i(c+u*f*.4,77,10,3,123,4,8473650);for(let u=0;u<6;u++)i(c,35+u*20,11,f,3,3,8473650);let d=[];for(let u=0;u<31;u++){let p=c+f*.46*Math.sin(u*2.4),g=128+10*Math.sin(u*8)-Math.pow(u/31,3)*105;if(d.push({X:p,Y:g,flowers:u%3===0}),i(p,g,14,17,12,7,u%3?4355159:7381076),u%3===0)for(let b=0;b<4;b++)i(p,g-b*5,19,9-b*1.6,6,5,b<2?9593266:13545707)}for(let{X:u,Y:p,flowers:g}of d)d.some(b=>b.Y>p&&Math.abs(b.X-u)<10)||s.push([u,p+7,14,17.5,3.4,8]),g&&!d.some(b=>b.flowers&&b.Y>p&&Math.abs(b.X-u)<7)&&s.push([u,p+4,19,9,2.6,6])}for(let c of[-1,1])i(552+c*48,138,20,6,40,6,8473650,0,.82),i(552+c*48,151,22,7,7,44,8473650);fp(117.6,(c,f,d,u)=>i(552+c,157,25,f,d,50,u,0,.18)),r=t(0,0,0,0,()=>{for(let c of s)i(...c,16186623);i(552,162,25,119,5.6,51,16186623,0,.18)}),i(552,139,42,60,18,4,8473650)}),a=e(c=>{c.fillStyle="#74422b",c.fillRect(0,0,384,112),c.strokeStyle=c.fillStyle="#ffdf99",c.lineWidth=5,c.strokeRect(6,6,372,100),c.textAlign="center",c.font="bold 76px sans-serif",c.fillText("\u6C50\u79BE\u5C0F\u9662",192,83)},384,112),l=new zt(new Ee(59,17),new he({map:a}));return l.position.set(552,139,44.2),o.add(l),o.userData.snow=r,o}function y1({b:i,cap:t,bloom:e}){for(let[n,s]of[[-955,-478],[-338,-6]]){let r=Math.ceil((s-n)/39),o=(s-n)/r;for(let a=0;a<r;a++){let l=n+(a+.5)*o;i(l,9,586,o-.8,18,6,a%2?7898759:8819602),i(l,19,586,o,3,8,11909294);for(let c of[-1,1]){let f=l+c*o*.24,d=13+4*Math.sin(a*7+c);i(f,d/2,599,o*.51,d,18,3371605),i(f,d,599,o*.48,5,15,6853963),t(f,d+4,599,o*.48,15),(a+c)%3&&(e(f,d+4,603,a%2?16750187:16764552,4),t(f,d+8,603,8,8,2.5))}}}for(let n of[-1,1])for(let s of[615,639,664,965,940]){let r=-408+n*54;i(r,8,s,18,16,23,3697239),i(r,17,s,16,5,21,7051352),t(r,21,s,16,21)}for(let[n,s]of[[-76,632],[-76,743]]){for(let r=-3;r<=3;r++){let o=43+12*Math.cos(r*1.73);i(n,o/2,s+r*6,4,o,4,r%2?11313747:13022836)}for(let r of[13,30])i(n+2,r,s,4,4,45,7754034)}for(let[n,s]of[[-101,629],[-823,659]])for(let r=0;r<7;r++){let o=n+18*Math.sin(r*4),a=s+15*Math.cos(r*4),l=91+31*Math.cos(r*7);i(o,l/2,a,4,l,4,6850619);for(let c=1;c<=5;c++){let f=c*l/5;if(i(o,f,a,5,2,5,11778923),c>=3)for(let d of[-1,1])i(o+7*d,f+4,a,5,23,6,c%2?4818257:8365384,0,-d*1.05)}}for(let[n,s]of[[422,368],[378,383],[422,583],[385,609]])i(n,7,s,6,14,6,16768942),i(n,14,s,17,6,16,13324342),i(n,19,s,11,5,11,15100752),i(n-4,17,s+6,4,3,4,16773574),t(n,23,s,12,12)}function v1({b:i,sub:t,cap:e,shade:n}){let a=771,l=()=>(a=a*16807%2147483647)/2147483647,c=[5859691,7635331,9476496,6781306,9015691];function f(m,h,x,v,y,S){for(let E=0;E<4;E++){let C=x*(1-E*.125),M=v*(1-E*.12),_=m+S*E/3,T=h+l()*6-3,w=y*(E+1)/4,R=c[Math.floor(l()*5)];i(_,w-y*.135,T,C,y*.27,M,R,1);for(let N=-1;N<=1;N+=2)i(_+C*.2*N,w-y*.14,T+M*.48,C*.19,y*.22,4,c[(E+N+6)%5]),i(_+C*.48,w-y*.13,T+N*M*.26,5,y*.25,M*.21,c[(E+N+5)%5]);(E===3||l()<.34)&&(i(_,w+1,T,C+1,3,M+1,E===3&&l()<.55?7967822:10660513),e(_,w+4,T,C+1,M+1))}}for(let m of[[-912,773,50,56,169,10],[-920,812,40,52,133,0],[-912,850,50,45,66,4],[-890,771,42,42,76,-7],[-900,850,40,46,57,-5],[-862,782,32,27,38,-6],[-859,851,34,34,29,3],[-837,791,21,23,14,0],[-911,738,46,37,48,7],[-874,875,38,31,23,5],[-925,879,26,40,38,4],[-815,860,23,19,12,-1]])f(...m);let d=[];for(let[m,h,x,v,y]of[[-899,130,810,32,57],[-872,73,812,36,45],[-845,28,814,39,24]]){i(m-14,(h-3)/2,x,29,h-3,v+9,6385783),i(m-14,h-1,x,29,3,v,4962495),i(m,h-y*.5,x,4,y,v,7262165),i(m,h,x,6,2,v,12908269);let S=[];for(let E=0;E<7;E++){let C=x+v*(E-3)/7;i(m+2,h-y*.5,C,2,y,2,E%3?10872551:5289157),i(m+5+l()*6,h-y+1,C,6+l()*6,2+l()*3,5,15400956,1),S.push(t(m+3.5,h,C,0,()=>i(0,0,0,1,y*.19,2.6,15597567)))}d.push({runs:S,y:h,drop:y})}for(let[m,h,x,v,y]of[[-899,128,772,30,-.27],[-883,144,772,30,-1.23],[-870,158,772,24,-.1],[-903,144,774,26,.86],[-858,159,773,34,-1.13]])i(m,h+42,x,6,v,7,6571828,0,y);for(let[m,h,x,v]of[[-912,152,775,44],[-876,174,770,55],[-841,166,774,39],[-887,149,784,36]])i(m,h+42,x,v,9,27,2119505),i(m+2,h+48,x,v*.71,6,21,4358758),e(m+2,h+52,x,v*.71,21);function u(m,h,x,v){let y=v?[8404795,11817021,14645070]:l()<.5?[3235145,4292698,7776348]:[2118737,3372646,5609335],S=x*(.49+l()*.25);n(m,h,x*1.34,x,.28,.35);for(let E=0;E<3;E++){let C=x*[.84,1,.71][E];i(m,S*(.2+E*.31),h,C,S*.41,C*.8,y[E],1),E===2&&e(m,S+2,h,C,C*.8)}for(let E=0;E<5;E++)i(m+(l()-.5)*x*.72,S+1,h+(l()-.5)*x*.59,4,3,4,v?16035181:10141552)}for(let[m,h,x,v]of[[-888,673,45,1],[-888,708,37],[-894,900,38],[-640,625,38],[-766,641,42],[-512,633,43,1],[-510,747,28,1],[-279,752,28],[-193,631,30],[-30,751,28,1],[72,704,32],[0,882,28],[-500,900,27],[-811,902,24,1],[249,862,40],[410,702,45,1],[405,550,30],[411,356,32],[61,69,27]])u(m,h,x,v),u(m-x*.68,h-6,x*.72),u(m+x*.6,h+4,x*.62);for(let[m,h]of[[-924,-480],[-332,447]])for(let x=m,v=0;x<=h;x+=24,v++){let y=994+4*Math.cos(v*1.7);u(x,y,24+l()*11,v%11===4),v%3===1&&u(x+11,y-16,18+l()*7,!1)}for(let m=0;m<7;m++)u(442,838+m*23,31+l()*9,m===4),u(413,851+m*21,23+l()*6,m===1);for(let[m,h,x]of[[380,861,21],[383,935,28],[365,952,23],[392,900,26],[432,755,27]])u(m,h,x,!1);for(let m of[-1,1]){let h=-408+m*58;i(h,79,1021,13,158,14,6571831),i(h,13,1021,18,26,19,5530225),i(h,139,1021,19,8,17,8670775),i(h,145,1021,30,5,20,12622689),i(h,124,1005,3,38,3,12622689),i(h,114,1005,14,19,14,16742982,1,0,!0),i(h,101,1005,3,7,3,12622689)}for(let m of[-1,1]){let h=-408+m*49;for(let x=0;x<7;x++)i(h,42,1017-x*7,6,80,6.7,x%2?9981232:11429181);for(let x of[14,74,121])i(h,x,996,8,6,49,6372396);for(let x=0;x<6;x++)i(h,99,1016-x*8,4,43,3,7358005);i(h-m*5,59,979,5,8,6,12622689)}i(-408,1,1021,102,4,21,12893099),i(-408,-3,1039,114,4,16,9673107),i(-317,28,1011,7,56,7,7424049),i(-317,54,1011,31,27,20,11225144),i(-317,69,1011,35,5,24,5530225),i(-317,59,1022,21,4,2,3753044),i(-317,49,1022,12,6,2,16772026),e(-317,73,1011,35,24);let p,g=t(0,0,0,0,()=>{i(-408,152,1021,148,12,16,9986105),i(-408,157,1021,162,4,19,12622689);for(let m=0;m<6;m++)i(-408,161+m*4,1012,170-m*4,5,40-6*m,m%2?11978426:9480613);p=t(0,0,0,0,()=>{for(let m=0;m<6;m++)i(-408,165+m*4,1012,170-m*4,3,40-6*m,16121087)})}),b=(m,h)=>{p.visible=!!h;for(let{runs:x,y:v,drop:y}of d)x.forEach((S,E)=>S.position.y=v-y*(.1+.8*((m*1.6+E*.381)%1)))};return b.gate=g,b}var{sin:Qn,cos:ao,PI:hp}=Math,up=new Vr([[211,376],[211,440],[227,508],[210,582],[210,655],[185,728],[112,789],[-12,799],[-135,834],[-259,814],[-408,816],[-550,834],[-674,852],[-800,826],[-890,807],[-918,811]].map(([i,t])=>new H(i,0,t))),on=up.getSpacedPoints(94).map(({x:i,z:t},e)=>{let n=e/94,s=up.getTangentAt(n),r=[12,45,63,74,79,77,71,62,55,49][e]??49+6*Qn(n*27)+4*Qn(n*41);return{x:i,z:t,nx:s.z,nz:-s.x,w:r}}),Vi=(i,t)=>[i.x+i.nx*t*i.w,i.z+i.nz*t*i.w],xa=[...on.map(i=>Vi(i,1)),...on.map(i=>Vi(i,-1)).reverse()];function Hh(i,t){let e=!1;for(let n=0,s=xa.length-1;n<xa.length;s=n++){let[r,o]=xa[s],[a,l]=xa[n];o>t!=l>t&&i<(a-r)*(t-o)/(l-o)+r&&(e=!e)}return e}function Mn(i,t){let e=Math.abs(t-638)<36?Math.abs(i-210):Math.abs(i+408)<36?Math.abs(t-816):200;return e<97?3+13*Math.cos(e*hp/194)**2:0}var Un={x:-662,z:820,w:214,d:196,deck:22},Xc=(i,t)=>Math.abs(i-Un.x)<=Un.w/2&&Math.abs(t-Un.z)<=Un.d/2;function Gi(i,t){if(Xc(i,t))return Un.deck;let e=Math.abs(t-Un.z);return Math.abs(i-Un.x)<38&&e<=116?e<=107?15:8:0}var dp=[[-242,886,"willow",158,.82],[403,958,"maple",141,.78],[424,749,"plane",184,.86]],Wh=[[386,565],[183,162],[-715,678],[-611,926]],M1={creekWest:[95,638],creekEast:[345,638],turn:[34,705],walkway:[-408,705],northDeck:[-662,699],gazebo:[-662,820,-1.57],southDeck:[-662,939],teaTurn:[-566,961],bend:[313,915],farBank:[-408,939],avenue:[-32,936,1.57],willows:[-795,939,-2.48]},S1=["flowers creekWest","bench creekEast","creekWest creekEast","creekWest turn","turn walkway","walkway northDeck","northDeck gazebo","gazebo southDeck","walkway farBank","farBank avenue","avenue bend","bend creekEast","farBank teaTurn","teaTurn southDeck","southDeck willows"];function b1({sub:i,b:t,shade:e,star:n,glow:s,lamp:r,bloom:o},a,l){let c=143,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,d=X=>X[Math.floor(f()*X.length)],u=16771771,p=9986115,g=6635056,b=3161675,m=4675943,h=7899282,x=12950104,v=[],y=[];function S(X,tt,Q,P,B,Z=3,J=0){v.push([X,tt,Q,P,B,Z,J])}let E=i(0,0,0,0,()=>{},"feed"),C=[],M=[],_=[];function T(X,tt,Q){let[P,B]=Vi(X,tt);C.push(P,3.6,B),M.push(...new te(Q).toArray()),_.push(on.indexOf(X)*w.length+w.findIndex(Z=>Z[0]===tt))}let w=[[-1,11918017],[-.76,8831918],[-.62,6730917],[0,3243906],[.56,5875099],[.83,9030331],[1,12641223]];for(let X=1;X<on.length;X++){let tt=on[X-1],Q=on[X];for(let P=1;P<w.length;P++){let B=w[P-1],Z=w[P];for(let[J,j]of[[tt,B],[Q,B],[tt,Z],[tt,Z],[Q,B],[Q,Z]])T(J,...j)}}let R=new De;R.setAttribute("position",new re(C,3)),R.setAttribute("color",new re(M,3)),E.add(new zt(R,new he({vertexColors:!0,side:Pn})));let N=[],A=up.getLength()/(on.length-1),F=new Float32Array(on.length*w.length),k=R.attributes.color;k.setUsage(Id);function G(X){X*=.68;for(let B=0;B<on.length;B++)for(let Z=0;Z<w.length;Z++){let J=w[Z][0],j=B*A,O=(j+X*46)*.057-2*J*J+.65*Qn(j*.027+J*5+X*1.1);F[B*w.length+Z]=(1-J*J)*(.125*Qn(O)+.08*ao(j*.099+X*5.3+J*4)+.19*Math.max(0,Qn(O))**4)}_.forEach((B,Z)=>{let J=F[B]*.52;k.setXYZ(Z,M[3*Z]+J*.31,M[3*Z+1]+J*.71,M[3*Z+2]+J*.57)}),k.needsUpdate=!0;let tt=on.length-1-118/A,Q=33/A,P=tt-Q;for(let{g:B,offset:Z,lane:J,speed:j}of N){let O=(Z+X*j/A)%P,ct=tt-O,vt=Math.floor(ct),bt=ct-vt,Mt=J+.055*Qn(X*1.34+Z),[V,I]=Vi(on[vt],Mt),[L,q]=Vi(on[vt+1],Mt);B.position.set(V+(L-V)*bt,4.35,I+(q-I)*bt);let it=on[vt],D=on[vt+1];B.rotation.y=Math.atan2(it.nx+(D.nx-it.nx)*bt,it.nz+(D.nz-it.nz)*bt);let Y=Math.min(1,O/2,(P-O)/3);B.scale.set(Y*(.87+.24*Qn(X*2+Z)),1,Y)}}i(0,0,0,0,()=>{for(let[X,tt]of on.entries()){let Q=Math.atan2(tt.nz,tt.nx);for(let P of[-1,1]){let[B,Z]=Vi(tt,P);if(B<-922||Mn(B,Z)||Xc(B,Z))continue;let J=7+f()*6;if(t(B,J/2,Z,13+f()*5,J,21,d([12368806,10201242,14271906,11247505]),1.3,0,!1,0,-Q),l.push([B,Z,J,-Q]),X>9&&X%4===1){let[j,O]=Vi(tt,P*1.24);for(let ct=-1;ct<=1;ct++)t(j+ct*3,8,O,3,13+f()*12,3,d([6590019,10929500,8107089]),0,-ct*.24);X%3===0&&t(j,18,O,4,10,4,12220226)}if(X>9&&X%11===3&&P===1){let[j,O]=Vi(tt,.69);t(j,4.6,O,17,1.6,15,6334045,1.2,0,!1,0,Q),o(j,7,O,16755907,4.8)}}if(X%2===0){let P=(f()-.5)*1.12,B=12+17*f(),Z=i(0,4.35,0,0,()=>{t(0,0,0,B,.5,3.1,14155775),t(-B*.48,0,5,B*.46,.46,2.2,10415342),t(-B*.78,0,0,3,.5,2.6,12712187)},"feed");N.push({g:Z,lane:P,offset:X*.885+P+.6,speed:60-34*Math.abs(P)+4*Qn(X*5)})}}for(let[X,tt,Q]of[[171,421,15],[156,438,10],[176,443,11],[260,465,14],[245,481,10],[270,449,8],[184,489,9]])t(X,5,tt,Q,2,Q*.83,4818525,1),t(X-2,6,tt,Q*.64,1,2,9354098),Q>10&&o(X,8,tt,16753081,5);for(let[X,tt,Q]of[[262,398,23],[272,410,13],[284,465,15],[279,479,9],[249,400,18],[261,409,11],[265,420,8],[158,469,13],[169,480,8]])t(X,Q/2,tt,14,Q,15,7571849,2),t(X,Q,tt,11,3,12,10925217,1),S(X,Q+3,tt,11,12);for(let[X,tt]of[[276,405],[304,443],[303,473],[281,513],[134,414],[137,477]]){for(let Q=-3;Q<=3;Q++)t(X+Q*2,14,tt+Q%3*4,3,22+f()*16,3,Q%2?4618850:9481825,0,-Q*.19);for(let Q of[-5,4])t(X+Q,17,tt,2,32,2,5666629),o(X+Q,33,tt,11245790,4)}},"feed");let W=new Set;function U(X,tt,Q,P){let B=Math.round(Math.hypot(Q-X,P-tt)/25.3),Z=(Q-X)/B,J=(P-tt)/B,j=Math.hypot(Z,J)-7,O=Math.atan2(j,22),ct=Math.hypot(j,22);for(let vt=0;vt<=B;vt++){let bt=vt===B?Q:X+vt*Z,Mt=vt===B?P:tt+vt*J,V=bt+","+Mt;if(W.has(V)||(W.add(V),t(bt,17,Mt,8,34,8,5716270),t(bt,35,Mt,10,4,10,b),S(bt,38,Mt,10,10)),vt===B)break;let I=bt+Z/2,L=Mt+J/2;t(I,4,L,Math.abs(Z)||6,8,Math.abs(J)||6,6444103);for(let q of[-1,1])t(I,19,L,3,ct,3,7883572,0,Z?q*O:0,!1,J?q*O:0);if(vt%5===2)for(let q=0;q<6;q++)t(I+(Z?Math.sin(q)*6:5),32-4*q,L+(J?Math.sin(q)*6:-5),7,7,7,q%2?4813901:7579221);t(I,32,L,Math.abs(Z)||10,5,Math.abs(J)||10,m),S(I,36,L,Math.abs(Z)||10,Math.abs(J)||10)}}U(14,10,470,10),U(470,10,470,1022),U(470,1022,-350,1022),U(-466,1022,-950,1022),U(-950,1022,-950,582),y1({b:t,cap:S,bloom:o});let $=v1({b:t,sub:i,cap:S,shade:e});for(let[X,tt,Q]of[[210,638,0],[-408,816,hp/2]])i(X,0,tt,Q,()=>{for(let P=-8;P<=8;P++){let B=Mn(210+P*11,638);t(P*11,B-2,0,10.95,4,66,P%2?11433809:12554345,.45),S(X+P*11*ao(Q),B+1,tt-P*11*Qn(Q),11,63,2,Q);for(let Z of[-1,1])t(P*11,B+24,Z*32,11.2,5,5,g,.55),t(P*11,B+11,Z*32,11.2,3,3,p),P%4===0&&(t(P*11,B+14,Z*32,6,32,6,g),t(P*11,B+31,Z*32,8,4,8,x))}});function at(X,tt,Q,P,B,Z){t(X,1,tt,P,2,B,Z,1.2,0,!1,0,Q),a.push([X,tt,Q,P,B])}for(let[X,tt,Q]of[[597,722,5],[910,1012,4]]){let P=(tt-X)/Q;for(let B=0;B<Q;B++)at(-408,X+(B+.5)*P,0,60,P-3,B%2?9544610:10926003)}function lt(X){let tt=new Vr(X.map(([P,B])=>new H(P,0,B))),Q=Math.round(tt.getLength()/32);for(let P=0;P<=Q;P++){let{x:B,z:Z}=tt.getPointAt(P/Q),J=tt.getTangentAt(P/Q);Math.abs(B+408)<46||Mn(B,Z)||Gi(B,Z)||a.some(([j,O])=>Math.hypot(B-j,Z-O)<27)||at(B,Z,Math.atan2(J.x,J.z)+(f()-.5)*.14,27+f()*3,21,d([11253167,14144711,13092282]))}}lt([[-456,699],[-519,686],[-593,704],[-662,692]]),lt([[-456,941],[-563,961],[-662,943],[-795,939]]),lt([[-361,701],[-236,682],[-84,704],[27,677],[94,638],[102,560],[106,493]]),lt([[-361,943],[-211,928],[-77,950],[90,932],[212,945],[309,898],[341,786],[339,638],[349,560],[334,469]]),lt([[334,469],[339,400],[338,352],[307,283],[287,220],[248,159]]),a.some(([X,tt])=>Math.hypot(X-318,tt-638)<21)||at(318,638,0,17,32,11251364);for(let[X,tt]of[[-602,667],[-460,741],[-354,741],[-117,744],[128,593],[314,594],[-351,908],[-822,898],...Wh])r(X,tt,!0);for(let[X,tt]of[[-602,667],[-460,741],[-354,741],[-117,744],[128,593],[314,594],[-351,908],[-822,898],...Wh])S(X,61,tt,12,12);for(let[X,tt]of[[-130,984],[-29,983],[89,988],[178,984]]){for(let Q=0;Q<3;Q++){let P=X+Q*16,B=[28,39,22][Q];t(P,B/2,tt,21,B,18,[7833472,5860969,9345414][Q],2),S(P,B+1,tt,20,17)}for(let Q=-3;Q<=3;Q++)t(X-13+Q*2,18,tt-10,3,32+f()*15,3,Q%2?13088363:8494680,0,-Q*.18)}for(let[X,tt]of[[-853,863],[-835,789],[-881,842],[277,420],[287,485],[165,489]])for(let Q=-2;Q<=2;Q++){let P=X+Q*4,B=19+f()*19;t(P,B/2,tt,2,B,3,Q%2?5800795:9809253,0,-Q*.15),Q||t(P,B,tt,3,11,4,9721141)}c=1601101702;for(let[X,tt,Q,P,B]of dp){let Z=P-62,J=Q==="willow",j=Q==="maple",O=v.length,ct=i(X,0,tt,0,()=>{e(0,0,174,143,.39,.34),t(0,Z/2,0,19,Z,19,11179376),t(0,9,0,26,18,26,8812638),t(0,P-32,0,13,85,13,11048823);for(let I of[-1,1]){t(I*23,P-33,0,13,83,13,12824196,0,-I*.61),t(0,P-33,I*22,13,84,13,12167556,0,0,!1,I*.58);for(let L=0;L<8;L++){let q=18+f()*(Z-24),it=d([14929306,7761751,9602922,15390382]);t(f()*9-4,q,I*9.5,6,9+f()*14,1,it),t(I*9.5,q,4-f()*9,1,9+f()*14,6,it)}}let V=j?[8401717,11483443,14704185,16750167]:J?[2381636,3899472,7513673,10799201]:[1593161,2389596,5349482,9026148];for(let I=0;I<7;I++){let L=I*hp/3+.27,q=I===6?0:(j?60:53)*ao(L),it=I===6?0:(j?40:49)*Qn(L),D=P+(I===6?j?22:J?26:46:f()*32-21),Y=57+f()*18;for(let K=0;K<4;K++){let nt=Y-[15,0,9,29][K],ut=j?11:J?14:17;t(q,D+K*ut,it,nt,ut+2,nt,V[K]),K>0&&S(X+q,D+(K+.5)*ut+2,tt+it,nt,nt)}if(I<6)for(let K=-1;K<=1;K++){let nt=q+ao(L+K*.93)*Y*.45,ut=it+Qn(L+K*.93)*Y*.45,st=D+20+12*ao(I*5+K);t(nt,st-10,ut,24,20,24,V[1]),t(nt,st+4,ut,19,10,19,V[2]),S(X+nt,st+10,tt+ut,19,19)}if(J&&I<6)for(let K=-2;K<=2;K++){let nt=L+K*.19,ut=45+f()*68;for(let st=0;st<4;st++){let mt=78+8*Qn(st*.9)+5*f();t(mt*ao(nt),D+20-ut*(st+.5)/4,mt*Qn(nt),5,ut/4+2,6,V[st<2?1:2])}}if(Q==="plane"&&I%2)for(let K of[-1,1])t(q+K*3,D-10,it,1,12,1,7886647),t(q+K*3,D-17,it,5,5,5,13078086,1)}});ct.scale.set(B,1,B);let vt=v.splice(O),bt=i(0,0,0,0,()=>{for(let[V,I,L,q,it,D]of vt)t(X+(V-X)*B,I,tt+(L-tt)*B,q*B,D,it*B,16121087)}),Mt=[];for(let V of[ct,bt])V.traverse(I=>{if(!I.isMesh||I.material.transparent)return;let L=I.material.clone();L.transparent=!0,L.opacity=.038,L.depthWrite=!1,Mt.push([I,I.material,L])});y.push({x:X,z:tt,height:P,parts:Mt,frost:bt})}for(let X=0;X<210;X++){let tt=-928+f()*1368,Q=607+f()*391;if(!(Mn(tt,Q)||Hh(tt,Q)||Gi(tt,Q)||a.some(([P,B])=>Math.hypot(P-tt,B-Q)<23))&&(t(tt,.21,Q,14+f()*14,.36,10+f()*9,X%2?8826464:11716725),X%3===0))for(let P=0;P<3;P++)t(tt+3*ao(P*2.1),1.2,Q+3*Qn(P*2.1),4,2,4,5542221)}for(let X=0;X<135;X++){let tt=-930+f()*1360,Q=696+f()*286;if(!(a.some(([P,B])=>Math.hypot(P-tt,B-Q)<21)||Hh(tt,Q)||Mn(tt,Q)||Gi(tt,Q)||Math.abs(Q-939)<36||Math.abs(tt-328)<43||Math.abs(tt+408)<33)){for(let P=-1;P<=1;P++)t(tt+P*3,4,Q,3,7+f()*7,4,d([6857303,9157953,12835688]),0,-P*.34);X%3===0&&t(tt,11,Q,6,5,6,d([u,16752763,x]))}}let{x:pt,z:Ct}=Un;i(pt,0,Ct,0,()=>{for(let X=-8;X<=8;X++)t(X*12.5,20,0,12.3,4,196,X%2?11696977:13276776);for(let X of[-1,1]){t(X*94,14,0,14,10,196,g),t(0,14,X*88,213,10,13,g),t(0,11,X*102,76,8,10,12163959),t(0,5,X*111,76,6,10,13483680);for(let tt of[-1,1]){let Q=X*88,P=tt*81;t(Q,10,P,23,30,23,8161416),t(Q,29,P,21,12,21,b),t(Q,110,P,15,158,15,g);for(let B of[37,165,179])t(Q,B,P,18,4,18,x);t(Q,181,P,28,8,28,p),t(Q,170,P+tt*15,2,25,2,g),t(Q,151,P+tt*15,14,19,14,16746324,2,0,!0),t(Q,139,P+tt*15,9,5,9,x),s(Q,151,P+tt*15,16751441,48),t(Q,168,P-tt*14,9,40,9,p,0,0,!1,-tt*.78),t(Q-X*14,168,P,9,40,9,p,0,X*.78)}t(X*88,76,0,8,6,154,p);for(let tt=-5;tt<=5;tt++)t(X*88,49,tt*13,4,54,4,g);t(X*76,46,0,25,6,121,p);for(let tt of[-1,1])t(X*76,33,tt*48,15,22,9,g)}for(let X of[-1,1])for(let tt of[-1,1])t(-43+X*9,39,-28+tt*14,4,34,4,g);t(-43,56,-28,26,5,38,p,1),t(-43,59,-28,23,1.5,33,4352100),t(-43,60,-21,15,1.2,14,u,1),t(-43,65,-38,12,11,11,9159857,2),t(-43,71,-38,9,3,9,u,1),t(-43,74,-38,4,3,4,x),t(-36,67,-38,7,4,4,9159857,0,.53),t(-74,50,-28,27,4,39,10466200,1)},"gazebo");let Tt,rt=v.length,xt=i(pt,0,Ct,0,()=>{for(let X of[-1,1])t(0,190,X*81,218,12,12,g),t(X*88,190,0,12,12,205,g);for(let X=0;X<10;X++){let tt=264-X*24,Q=244-X*23,P=199+X*5+X*X*.28;t(0,P,0,tt,10,Q,X===0?b:m);for(let B of[-1,1])for(let Z=0;Z<tt/2-11;Z+=12)for(let J of Z?[-1,1]:[1])t(Z*J,P+5,B*(Q/2-6),3,3,13,7703443),Z<Q/2-10&&t(B*(tt/2-6),P+5,Z*J,13,3,3,7703443);for(let B of[-1,1])for(let Z of[-1,1])if(t(B*(tt/2-7),P+6,Z*(Q/2-7),19,11,19,h),!X)for(let J=0;J<5;J++){let j=B*(110+J*7),O=Z*(100+J*7),ct=P+8+J*J*1.55;t(j,ct,O,14,11,14,m),t(j,ct+6,O,8,3,8,J===4?x:h),S(pt+j,ct+9,Ct+O,9,9)}}t(0,275,0,23,10,23,b),t(0,284,0,13,14,13,x,2),Tt=i(0,0,0,0,()=>{for(let[X,tt,Q,P,B,Z]of v.splice(rt))t(X-pt,tt,Q-Ct,P,Z,B,16317695);for(let X=0;X<10;X++)t(0,205+X*5+X*X*.28,0,262-X*24,4,242-X*23,16317695)})},"gazebo"),gt=i(0,0,0,0,()=>{for(let[X,tt,Q,P,B,Z,J]of v)t(X,tt,Q,P,Z,B,16121087,0,0,!1,0,J)});function ft(X,tt,Q){$(X,tt);for(let P of y)P.frost.visible=tt>0;gt.visible=Tt.visible=tt>0,xt.visible=!Q,G(X)}return ft.clearSight=(X,tt)=>{let Q=X.matrixWorldInverse,P=tt.getWorldPosition(new H);P.y+=52,P.applyMatrix4(Q);let B=new H(552,161,1015).applyMatrix4(Q);$.gate.visible=!(tt.visible&&B.z>P.z&&Math.abs(B.x-P.x)<106&&Math.abs(B.y-P.y)<66);for(let Z of y){let J=new H(960+Z.x,Z.height+20,Z.z).applyMatrix4(Q),j=tt.visible&&J.z>P.z&&Math.hypot(J.x-P.x,J.y-P.y)<128;for(let[O,ct,vt]of Z.parts)O.material=j?vt:ct}},ft}var qh=8,ya=181,IM=130,pp=ya*IM,T1=(i,t)=>Math.round((i+960)/qh)+Math.round(t/qh)*ya,_a=i=>[i%ya*qh-960,Math.floor(i/ya)*qh],PM=[...Wh,[108,145],[146,262],[296,345],[55,557],[-602,667],[-460,741],[-354,741],[-117,744],[128,593],[314,594],[-351,908],[-822,898],[42,74,41],[91,53,46],[410,58,36],[59,293,30],[395,263,38],[367,185,29],...dp.map(([i,t])=>[i,t,26]),[-76,632,37],[-76,743,33],[-823,659,35],[422,368,25],[384,603,25],[-766,641,36],[-512,633,36],[-640,625,31],[-510,747,31],[-279,752,29],[-193,631,30],[-30,751,31],[72,704,29],[0,882,26],[-500,900,26],[-811,902,24],[249,862,38],[410,702,38],[405,550,32],[411,356,36],[-888,673,44],[-888,708,37],[-894,900,37]],A1=(i,t)=>i>=-960&&i<=480&&t>=0&&t<=1032&&(i>=0||t>=576);function w1(i,t){if(i<-930||i>444||t<32||t>1002||t>952&&Math.abs(i+408)>26||i<24&&t<600||i<0&&t<622&&Math.abs(i+408)>36||Math.abs(Math.abs(i+408)-54)<22&&(t<682||t>922)||i>357&&t>817||i<-804&&t>734||i<87&&t<540&&t>310||i>360&&t>398&&t<562)return!1;let e=i-223,n=t-101;if(Math.abs(.896*e-.444*n)<78&&Math.abs(.444*e+.896*n)<54)return!1;if(Math.abs(i-Un.x)<119&&Math.abs(t-Un.z)<113)return i>Un.x-12&&i<Un.x+34;if(PM.some(([s,r,o=23])=>(i-s)**2+(t-r)**2<o*o))return!1;if(Mn(i,t))return Math.abs(t-638)<18||Math.abs(i+408)<18;for(let s of on)if((i-s.x)**2+(t-s.z)**2<(s.w+19)**2)return!1;return!Hh(i,t)}var qc,Xh=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function LM(i,t){let e=Math.ceil(Xh(i,t)/4);for(let n=1;n<e;n++){let s=n/e;if(!qc[T1(i[0]+(t[0]-i[0])*s,i[1]+(t[1]-i[1])*s)])return!1}return!0}function mp(i,t,e=!1){qc??=Uint8Array.from({length:pp},(g,b)=>+w1(..._a(b)));let n=new Int32Array(pp).fill(-1),s=T1(...i);if(!qc[s]){let g=1/0;for(let b=0;b<pp;b++)if(qc[b]){let m=Xh(_a(b),i);m<g&&(s=b,g=m)}}let r=[s];n[s]=s;let o=s,a=1/0;for(let g=0;g<r.length;g++){let b=r[g],m=Xh(_a(b),t);if(m<a&&(o=b,a=m,m<4))break;for(let h of[b+1,b-1,b+ya,b-ya])qc[h]&&n[h]===-1&&(r.push(h),n[h]=b)}let l=[o];for(;l.at(-1)!==s;)l.push(n[l.at(-1)]);let c=[i];for(let g=l.length-1;g>0;){let b=0;for(;b<g-1&&!LM(_a(l[g]),_a(l[b]));)b++;c.push(_a(l[b])),g=b}(e||a<6&&w1(...t))&&c.push(t);let f=c.at(-1),d=[],u=0;for(let g=1;g<c.length;g++){let b=c[g-1],m=c[g],h=Xh(b,m);h<.001||(u+=h,d.push({a:b,b:m,d:h,until:u,yaw:Math.atan2(m[0]-b[0],m[1]-b[1])}))}let p=d.at(-1)?.yaw??i[2]??0;return{length:u,end:[f[0],f[1],p],at(g){let b=g*u,m=d.find(x=>x.until>=b);if(!m)return[f[0],f[1],p];let h=(m.until-b)/m.d;return[m.a[0]*h+m.b[0]*(1-h),m.a[1]*h+m.b[1]*(1-h),m.yaw]}}}function E1(){let i="",t=-1/0,e=-1/0,n=-1/0,s=-1/0,r=l=>l[Math.floor(Math.random()*l.length)];function o(l,c,f,d,u,p){let g=[];function b(h,x,v,y,S=1){if(i!==x)for(let E=0;E<S+(l===h?2:0);E++)g.push({id:h,key:x,label:v,wait:y})}let m=[7,8,11,12,13,18,19].includes(u);if(c.fish||c.count)return{id:3,key:"eat",label:"\u5750\u4E0B\u6765\u5403\u996D",wait:22};if(m&&d-t>3600&&!c.owner&&!c.deadline)return{id:3,key:"cook",label:"\u53BB\u53A8\u623F\u716E\u996D",wait:15};if((u>=22||u<7)&&!c.deadline&&b(0,"sleep","\u53BB\u5367\u5BA4\u5C0F\u7761",90,6),u>=19&&d-n>3600&&!c.deadline&&b(2,"wash","\u53BB\u6CE1\u4E2A\u6FA1",26,3),(f==="clear"||f==="cloud")&&b(7,"view","\u53BB\u9732\u53F0\u770B\u98CE\u666F",35),b(1,"read","\u6311\u672C\u4E66\u8BFB\u4E00\u4F1A\u513F",25,3),b(1,"tea","\u5750\u4E0B\u559D\u53E3\u8336",35,2),b(1,"hug","\u62B1\u7740\u9CB8\u9C7C\u6B47\u4E00\u4F1A\u513F",42),b(l,"pause","\u7559\u5728\u8FD9\u91CC\u6B47\u4E00\u4F1A\u513F",38),d-e>150&&u>=8&&u<21&&b(5,r(["slide","pool","bounce"]),"\u53BB\u6E38\u4E50\u56ED\u73A9\u4E00\u4F1A\u513F",28),d-s>120&&u>=7&&u<21){let h=f==="rain"?["water","feed"]:["water","feed","swing","bench","gazebo","avenue"];f==="snow"&&!p&&h.push("snowman");let x=r(h);b(6,x,{gazebo:"\u53BB\u6EAA\u4EAD\u559D\u8336\u542C\u6D41\u6C34",avenue:"\u53BB\u6797\u836B\u9053\u6563\u6B65",water:f==="rain"||f==="snow"?"\u53BB\u770B\u82B1":"\u53BB\u6D47\u82B1",feed:"\u53BB\u5582\u9526\u9CA4",swing:"\u53BB\u8361\u79CB\u5343",bench:"\u53BB\u957F\u6905\u5750\u4E00\u4F1A\u513F",snowman:"\u53BB\u5806\u96EA\u4EBA"}[x],30,3)}return r(g)}function a(l,c){i=l.key,(l.key==="eat"||l.key==="cook")&&(t=c),l.id===5&&(e=c),l.id===6&&(s=c),l.key==="wash"&&(n=c)}return{choose:o,record:a}}var DM=new H,Nn=Array(7).fill(!1),co=i=>t=>(t&&(Nn[i]=!Nn[i]),Nn[i]),C1={value:new Float32Array(7)},R1=new WeakSet;function I1(i,t){for(let e=0;e<7;e++)C1.value[e]=Nn[e]?t?.37:.29:t?1.95:1;i.traverseVisible(e=>{if(e.isPointLight||e.isSprite&&e.userData.fixture){let{x:r,y:o,z:a}=e.getWorldPosition(DM),l=r>960||a>576?6:o>186?a<288?0:r<192?2:6:a<288?1:r<192?2:r<480?3:r<624?4:5;e.isPointLight?Nn[l]&&(e.intensity=0):e.material.opacity=Nn[l]?0:t?.7:.42}if(!e.isMesh)return;let n=e.material;if(!(n?.isMeshStandardMaterial||n?.userData?.fixture)||R1.has(n))return;R1.add(n);let s=n.onBeforeCompile;n.onBeforeCompile=function(r,o){s.call(this,r,o),r.uniforms.roomGain=C1,r.vertexShader=`varying vec3 floorXZ;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    floorXZ=(cameraPosition+mvPosition.xyz*mat3(viewMatrix));`),r.fragmentShader=`varying vec3 floorXZ;uniform float roomGain[7];
`+r.fragmentShader.replace("#include <opaque_fragment>",`
    float xh=floorXZ.x, zh=floorXZ.z;
    float gain=(xh>960.||zh>576.)?roomGain[6]:floorXZ.y>186.?(zh<288.?roomGain[0]:xh<192.?roomGain[2]:roomGain[6]):(zh<288.?roomGain[1]:(xh<192.?roomGain[2]:xh<480.?roomGain[3]:xh<624.?roomGain[4]:roomGain[5]));
    outgoingLight*=gain<1.?vec3(.76,.85,1.12)*gain:vec3(gain,1.+.82*(gain-1.),1.+.47*(gain-1.));
    #include <opaque_fragment>`)},n.needsUpdate=!0})}var ti={deck:12,edge:78,step:7,outer:94,center:197,width:154,depth:92};function Yh(i){let{deck:t,edge:e,step:n,outer:s}=ti;return t-(t-n)*Bt.smootherstep(i,e-5,e+5)-(n-2)*Bt.smootherstep(i,s-5,s+5)}var gp=[{x0:7,x1:ti.depth+1,z0:ti.center-ti.width/2,z1:ti.center+ti.width/2,y:157,slope:.15},{x0:3,x1:41,z0:325.5,z1:444.5,y:155,slope:.17}];function Yc(i,t,e){return gp.some(n=>i>=n.x0&&i<=n.x1&&e>=n.z0&&e<=n.z1&&t<n.y-n.slope*i)}var{sin:Vs,cos:_r}=Math,ei=7.5,P1=ei+1.8;function L1({sub:i,box:t},e,n,s,r,o,a){let c,f,d,u=[];function p(w,R,N,A,F,k){let G=($,at,lt)=>[$,...gp.flatMap(pt=>[pt[lt+"0"],pt[lt+"1"]]).filter(pt=>$<pt&&pt<at).sort((pt,Ct)=>pt-Ct),at],W=G(w-A/2,w+A/2,"x"),U=G(N-F/2,N+F/2,"z");for(let $=1;$<W.length;$++)for(let at=1;at<U.length;at++){let lt=(W[$-1]+W[$])/2,pt=(U[at-1]+U[at])/2;Yc(lt,R,pt)||t(lt,R+k/2-.4,pt,W[$]-W[$-1],k,U[at]-U[at-1],16317695,.75)}}let g=i(0,0,0,0,()=>{for(let[w,R,N]of[[410,58,25],[42,74,20],[91,53,22],[144,68,12],[201,183,12],[245,19,12],[302,134,12]])t(w,ei,R,N*2,6,N*1.5,15792383,2),t(w-2,ei+3,R,N*1.25,4,N*1.15,16317695,1);for(let w=0;w<18;w++){let R=15+w*26,N=3+2*_r(w*1.7);for(let A of[13])t(R,ei+N/2-1,A,28,N+2,19+4*Vs(w),16055039,2)}for(let w=0;w<40;w++)t(468,ei+1,22.65+25.3*w,18+6*Vs(w),4+2*_r(w),28,16055039,2);for(let[w,R,N,A=26,F=23]of e)t(w,P1-2,R,A+.6,4,F+.6,16317695,1.5,0,!1,0,N);t(86,8.2,ti.center,17,3.5,139,16317695,1);for(let[w,R,N,A]of n)t(w,N+1,R,16,3,20,16317695,0,0,!1,0,A);for(let[w,R]of[[108,145],[146,262],[296,345],[55,557]])t(w,61,R,13,4,13,16317695,1);p(44,6,425,70,220,3);for(let[w,R,N]of o)if(!Yc(w,R,N)){let A=Math.round((N-353)/72),F=i(w,R+3,N,0,()=>{t(0,0,0,9,2.7,8,16317695,1),t(1.7,1,-1,5,2,5,16317695,.7)});u.push({bed:A,cap:F,x:w,y:R,z:N,when:.52+.2*(N-334-A*72)/38+.04*(60-w)/32,at:null})}for(let w of[-1,1])p(59+w*13,26.5,293,9,29,3.6),p(59,26.5,293+w*13,17,3,3.6);d=i(0,0,0,0,()=>{for(let w of[504,88])p(13,105,w,15.5,63,3.6),t(15,115.8,w,11,2.6,11,16317695,.6)}),c=i(50,154,197,0,()=>t(0,0,0,86,5.6,156,16317695,1.2)),c.rotation.z=-.15,f=i(22,154,385,0,()=>t(0,0,0,38,5,121,16317695,1)),f.rotation.z=-.15}),b=w=>w.map(([R,N])=>new Lt(Math.max(-960,R),-N)),m=new sa(b([[1,1],[479,1],[479,1031],[-959,1031],[-959,577],[1,577]]));m.closePath();for(let w of[xa]){let R=new Gr(b(w));R.closePath(),m.holes.push(R)}let h=new zt(new yc(m,{depth:ei-2,bevelSize:1.6,bevelThickness:1.2,bevelSegments:2,curveSegments:24}),[new pe({color:14872831}),new pe({color:13164275})]);h.rotation.x=-Math.PI/2,h.position.y=.8,h.receiveShadow=!0,g.add(h);let x=i(0,0,0,0,()=>{t(0,10.4,0,22,2.6,16,16317695,.8),t(0,18,0,22,2,3.5,16317695,.5)}),v=new Set,y=!1,S=0,E=[],C=new Map;function M(w){if(!C.has(w)){let R=w.clone();R.transparent=!0,C.set(w,R),E.push(R)}return C.get(w)}for(let w of[g,x,...Object.values(s).flatMap(R=>[R.edge,R.center])])w.traverse(R=>{R.isMesh&&(R.material=Array.isArray(R.material)?R.material.map(M):M(R.material))});function _(w,R,N,A,F=Number(w)){S=F,h.scale.z=Math.max(.01,S);for(let k of E)k.opacity=Math.min(1,S*1.5),k.depthWrite=S>.65;if(y!==w){y=w,v.clear();for(let k of u)k.at=null}g.visible=w,c.visible=f.visible=d.visible=r.visible,x.visible=w&&a.position.y===36&&a.rotation.y===-Math.PI/2,x.position.copy(a.position),x.rotation.copy(a.rotation),w&&["sit","rest","swing","rise"].includes(R)&&v.add(N);for(let[k,G]of Object.entries(s)){let W=R==="brush"&&N===k?Bt.smoothstep(A,.18,.83):0;G.edge.visible=w,G.center.visible=w&&!v.has(k)&&W<1,G.center.scale.x=Math.max(.001,1-W),G.center.position.x=W*34}}function T(w,R,N){if(y)for(let A of u){w==="tend"&&R*3>=A.bed+A.when&&R*3<A.bed+1&&A.at===null&&(A.at=N);let F=A.at===null?-1:N-A.at,k=F<0?0:Math.min(1,F/.53),G=F<0?1:F<.53?1-k*.8:Bt.smoothstep(F,21,60);A.cap.visible=G>.01,A.cap.scale.setScalar(Math.max(.001,G));let W=k<1?k:0;A.cap.position.set(A.x+W*7,A.y+3+4*Vs(W*Math.PI)-W*W*(A.y-19),A.z+W*11),A.cap.rotation.x=W*2,F>=60&&(A.at=null)}}return{season:_,petals:T,get cleared(){return u.filter(w=>w.at!==null).length},needs:w=>y&&!!s[w]&&!v.has(w),height(w,R){if(!y||Gi(w,R))return 0;if(Mn(w,R)){let N=Math.abs(R-638)<36?w-210:R-816,A=Mn(210+Math.round(N/11)*11,638)+2;return Math.max(A,ei)}if(w<78&&R>126&&R<268)return 0;if(w>=78&&w<94&&R>126&&R<268)return 9.95;for(let[N,A,F,k=26,G=23]of e){let W=w-N,U=R-A;if(Math.abs(W*_r(F)-U*Vs(F))<k/2+.3&&Math.abs(W*Vs(F)+U*_r(F))<G/2+.3)return P1*S}return ei*S}}}function D1(i,t){let n=new xe,s=new rr(new Float32Array(540),1);n.setAttribute("treadAlpha",s);let r=new pe({roughness:1,transparent:!0,depthWrite:!1});r.onBeforeCompile=m=>{m.vertexShader=`attribute float treadAlpha; varying float alphaStep;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
alphaStep=treadAlpha;`),m.fragmentShader=`varying float alphaStep;
`+m.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a *= alphaStep;
#include <opaque_fragment>`)};let o=new Bi(n,r,540);o.receiveShadow=!0,o.renderOrder=12,r.polygonOffset=!0,r.polygonOffsetFactor=-1,r.polygonOffsetUnits=-2,r.customProgramCacheKey=()=>"snow-boot-print";let a=new Float64Array(180),l=0;o.count=0,o.frustumCulled=!1,i.add(o);let c=new Oe,f=new te,d=null,u=1,p=0,g=0;function b(m,h,x,v){if(u=-u,m+=u*5*_r(x),h-=u*5*Vs(x),!!t.height(m,h)){x+=u*.12;for(let[y,S,E,C,M]of[[0,0,9,14,11585500],[1,2.3,7.4,7.2,7772340],[2,-4,6.4,4,7442604]]){let _=m+S*Vs(x),T=h+S*_r(x),w=t.height(_,T);for(let R of[-1,1])for(let N of[-1,1]){let A=R*C*.48,F=N*E*.48;w=Math.max(w,t.height(_+A*Vs(x)+F*_r(x),T+A*_r(x)-F*Vs(x)))}c.position.set(_,w+.28+y*.14,T),c.rotation.y=x,c.scale.set(E,.14,C),c.updateMatrix(),o.setMatrixAt(p*3+y,c.matrix),o.setColorAt(p*3+y,f.setHex(M))}a[p]=v,o.count=Math.min(540,o.count+3),p=(p+1)%180,o.instanceColor.needsUpdate=o.instanceMatrix.needsUpdate=!0}}return{get count(){return l},clear(){o.count=p=g=l=0,d=null},age(m){l=0;for(let h=0;h<o.count/3;h++){let x=1-Bt.smoothstep(m-a[h],12,70);x>0&&l++,s.array.fill(x,h*3,h*3+3)}l||(p=o.count=0),s.needsUpdate=!0},walk(m,h,x,v){if(!x){d=null,g=0;return}if(d||(g=13),d){let y=m-d.x,S=h-d.z,E=Math.hypot(y,S);if(E>0&&E<45){for(let C=23-g;C<=E;C+=23)b(d.x+y*C/E,d.z+S*C/E,Math.atan2(y,S),v);g=(g+E)%23}}d={x:m,z:h}}}}var{lerp:m5,smootherstep:lo}=Bt,fo=480;function U1({sub:i,box:t,shade:e,star:n}){let c=[],f=[];for(let[x,v,y,S]of[[42,74,89,56],[91,53,98,88]]){e(x,v,86,64,.45,.4),t(x,y*.2+S/2,v,14,y*.4+S,14,8867898);for(let E=0;E<6;E++){let C=y*(.78-.117*E),M=S*.49+y*.29+E*(y*.57+S*.51)/5;t(x,M,v,C,y*.21,C,[2119760,2648153,3045736,3310712,4626299,6731649][E],2),c.push(i(x,M+y*.11,v,0,()=>t(0,0,0,C+1,5,C+1,16514559,1)))}}for(let x=0;x<32;x++){let v=337+108*(x*.618%1),y=(x%2?370:157)+Math.sin(x*8)*28;f.push(i(v,0,y,0,()=>{t(0,4,0,2,8,2,5871688),t(0,8,0,6,3,6,[16760137,16514559,16752312][x%3],1)}))}let d=x=>i(0,0,0,0,()=>{for(let v=-4;v<=4;v++){let y=2*x*Math.sqrt(1-(v/4.6)**2);t(0,v*x/4.5,0,y,x/4.5+.04,y*.68,v<0?15202303:16514559,.55),t(0,v*x/4.5,0,y*.68,x/4.5+.06,y,v<0?15202303:16514559,.55),t(0,v*x/4.5,0,y*.88,x/4.5+.08,y*.88,v<0?15202303:16514559,.55)}},"snowman"),u=d(25),p=d(18),g=i(395,46,263,1.05,()=>{for(let x of[-1,1])t(x*7,16,17,3.8,4.8,3,2372437,.6),t(x*7-.7,17,18.6,1.2,1.2,.4,16514559),t(x*10,11,16,6,3,2,16753573,.6),t(x*32,-11,0,25,3,3,7816240,.4,x*.47),t(x*39,-4,0,3,10,3,7816240);for(let x=-2;x<=2;x++)t(x*2.5,6+.55*x*x,17,2,2,2,2372437);for(let x=0;x<4;x++)t(0,12,19+3*x,6-x,6-x,4,16745259);for(let x of[-29,-18])t(0,x,24,4,4,3,2372437,.6)},"snowman"),b=i(395,42,263,1.05,()=>{t(0,0,0,43,9,42,14830435,3),t(0,1,0,43.5,2,42.5,16756615,1),t(11,-10,23,10,24,5,14830435,1,-.15);for(let x of[-16,-20])t(12,x,23,10,2,5.5,16760137,.3)},"snowman"),m=i(395,74,263,1.05,()=>{t(0,0,0,39,7,38,3757716,2),t(0,7,0,32,10,32,5733056,2),t(0,14,0,21,6,21,5733056,1),t(0,20,0,10,9,10,16514559,2),n(0,1,20,4,16760137)},"snowman"),h=i(367,0,185,0,()=>{for(let[x,v,y]of[[-12,7,10],[0,0,14],[14,2,8]])t(x,y*.3,v,y*1.75,y,y*1.7,16514559,3)},"snowman");return(x,v,y,S,E=Number(x))=>{c.forEach(k=>{k.visible=x,k.scale.y=Math.max(.01,E)}),f.forEach(k=>k.visible=!x);let C=v==="roll",M=v==="lift",_=v==="decorate",T=C||M||_;h.visible=x&&!T&&!S,u.visible=T||S,p.visible=x||T;let w=C?y:1,R=10+15*w;u.scale.setScalar(R/25),u.position.set(367+28*w,R,185+78*w),u.rotation.set(C?Math.PI*1.5*w:0,.345,0,"YXZ");let N=M?y:_||S?1:0,A=.345+1.38*(1-lo(N,.35,.8)),F=43-8*lo(N,.21,.42)+14*lo(N,.66,.88);p.position.set(378+F*Math.sin(A),18+57*lo(N,.22,.59)-15*lo(N,.88,1),217+F*Math.cos(A));for(let[k,G]of[[g,.03],[b,.26],[m,.52]]){let W=S?1:_?lo(y,G,G+.23):0;k.visible=W>0,k.scale.setScalar(Math.max(.001,W))}p.scale.setScalar(1),h.scale.setScalar(1);for(let k of[u,p])k.position.y+=ei;if(h.position.y=ei,b.position.y=42+ei,g.position.y=46+ei,m.position.y=74+ei+19*(1-lo(y,.58,.83))*Number(_),E<1)for(let k of[u,p,g,m,b,h])k.scale.multiplyScalar(Math.max(.001,E)),k.position.y*=E}}function va(i){let t=i.getObjectByName("Xihe"),e=new Map,n=["L","R"].map(o=>i.getObjectByName("Foot_"+o)),s=n.map(o=>t.skeleton.bones.indexOf(o)),r=n.map(o=>{let a=new ie;o.add(a);function l(c,f,d,u,p,g){let b=new zt(new xe(d,u,p),new pe({color:g}));b.position.set(0,c-2.55,f),a.add(b)}return l(.04,.86,5.3,1.02,7.58,3178370),l(1.6,.75,4.55,2.2,7,16775137),l(2,2.6,5.2,2.9,4.5,7396558),l(3.5,1.2,5.2,.45,1,16774367),l(2.3,4.94,1.6,1.3,.35,16763475),a.visible=!1,a});return i.userData.slippers=r,o=>{let a=t.geometry.userData.originalBoots||t.geometry;if(r.forEach((c,f)=>c.visible=c.userData.on=!!(o&1<<f)),!o){t.geometry=a;return}e.has(a)||e.set(a,[]);let l=e.get(a);if(!l[o]){let c=new De,{skinIndex:f,skinWeight:d}=a.attributes;for(let[p,g]of Object.entries(a.attributes))c.setAttribute(p,g);let u=[];for(let p=0;p<a.index.count;p+=3){let g=a.index.getX(p),b=s.indexOf(f.getY(g));b>=0&&o&1<<b&&d.getY(g)===1||u.push(g,a.index.getX(p+1),a.index.getX(p+2))}c.setIndex(u),c.userData.originalBoots=a,l[o]=c}t.geometry=l[o]}}var{clamp:Zc,smoothstep:ho}=Bt,N1=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i));function F1(i,t){let e=en(!1),n=new tn(e);for(let M of e.children)M.isMesh&&M.name!=="Xihe"&&(M.visible=!1);e.getObjectByName("SleepFace").visible=!1,e.scale.setScalar(1.46);let s=n.clipAction(e.animations.find(M=>M.name==="Walk")).play(),r=n.clipAction(e.animations.find(M=>M.name==="Idle")).play(),o=new zt(new Ee(74,39),new he({map:t,transparent:!0,depthWrite:!1,color:4731209,opacity:.42}));o.rotation.x=-Math.PI/2,e.visible=o.visible=!1,i.add(e,o);let a=M=>M.getWorldPosition(new H),l=M=>{let _=M.getWorldDirection(new H);return Math.atan2(_.x,_.z)},c=null,f=0,d=0,u=0,p=0,g=!1,b=va(e),m=3,h=1/0,x=0;function v(M){m=M,b(M)}let y=e.position;function S(M,_,T,w,R=!1){let N=a(T),A=a(w);if(c=g1(M,_,[N.x,N.z],R?null:[A.x,A.z]),R){let[F,k]=c.points.at(-1),[G,W]=c.points.at(-2);A.set(F,[1.77,1.1,1.6,1,3.2,3,1,1,1][_]+(oo(_)?Xn:0),k),c.heading=Math.atan2(F-G,k-W)}c.end=_,c.final=A,c.initial=N,y.copy(N),e.rotation.y=l(T),u=c.heading??l(w),f=1,p=d=0,g=!1,c.lengths=[0],c.points.forEach(([F,k],G,W)=>{G&&c.lengths.push(c.lengths[G-1]+Math.hypot(F-W[G-1][0],k-W[G-1][1],W[G][2]-W[G-1][2]))}),c.total=c.lengths.at(-1);for(let F of c.doors)F.distance=c.lengths[c.points.indexOf(F.at)];if(v(M===6?0:3),x=0,h=1/0,M===6||_===6){let F=c.points.findIndex(([k,G])=>k===995&&G===166);F>=0&&(h=c.lengths[F])}e.visible=o.visible=!0,E(0)}function E(M){if(!c)return;let{points:_,lengths:T,total:w,initial:R,final:N}=c;if(d===h){x=Math.min(1,x+M/2.4);let W=Math.sin(Math.PI*(x*2%1))**2,U=x<.5?"L":"R";e.rotation.y+=Zc(N1(e.rotation.y,.88),-M*6,M*6),s.weight=0,r.weight=1,n.update(M),e.getObjectByName("Spine").rotation.x=.28*W;for(let $ of["L","R"]){let at=$===U?W:0;e.getObjectByName("Leg_"+$).rotation.x=-.54*at,e.getObjectByName("Arm_"+$).rotation.x=-.94*at}v((c.end===6?3:0)^(x<.25?0:x<.75?1:3)),x===1&&(h=1/0);return}let A=_[f],F=u;A&&(F=Math.atan2(A[0]-y.x,A[1]-y.z));let k=N1(e.rotation.y,F);e.rotation.y+=Zc(k,-M*7,M*7);let G=A?Math.min(112,Math.sqrt((Math.min(w,h)-d)*950))*Zc(1.48-Math.abs(k)*.54,.08,1):0;if(p+=Zc(G-p,-M*690,M*470),A){for(d=Math.min(h,w,d+M*p),d===h&&(p=0);f<_.length&&d>=T[f]-.005;)f++;if(f===_.length)d=w,y.copy(N);else{let[W,U]=_[f-1],[$,at]=_[f],lt=(d-T[f-1])/(T[f]-T[f-1]);y.set(W+($-W)*lt,1.1,U+(at-U)*lt),y.x>950&&(y.y+=ti.deck*ho(y.x,950,969)),y.x>625&&y.z>291&&(y.y=3),y.x>529&&y.x<580&&y.z>378&&(y.y=3.4),y.x>550&&y.x<811&&y.z<236&&(y.y=1.8);for(let rt of c.doors)y.y=Math.max(y.y,3.1-2*ho(Math.abs(d-rt.distance),8,20));let pt=_[f-1][2],Ct=_[f][2],Tt=lt*8;y.y+=pt+(Ct-pt)/8*(Math.floor(Tt)+ho(Tt%1,.02,.8)),y.y=Bt.lerp(R.y,y.y,ho(d,0,18)),y.y=Bt.lerp(N.y,y.y,ho(w-d,0,18))}}else Math.abs(k)<.04&&p<3&&(g=!0);s.weight=Zc(p/75,0,1),s.timeScale=p/32,r.weight=1-s.weight,n.update(M),o.position.set(y.x,y.y-.59,y.z)}function C(M){let _=c?.doors.find(N=>N.door===M);if(!_)return 0;let T=Math.min(118,_.distance),w=Math.min(134,c.total-_.distance),R=d-_.distance;return R<0?ho(R,-T,-Math.min(56,T*.63)):1-ho(R,Math.min(78,w*.67),w)}return{resync(){b(m)},get shoeMask(){return m},get shoeProgress(){return x},get changing(){return!!c&&d===h},fish:e,begin:S,update:E,door:C,point:y,get route(){return c},get done(){return g},get percent(){return Math.round(100*d/(c?.total||1))},finish(){v(c.end===6?0:3),e.visible=o.visible=!1,c=null}}}var Sn={...M1,porch:[58,212,1.06],swing:[248,151,.46],feed:[211,344,0],water:[106,293,-Math.PI/2],flowers:[98,497,-Math.PI/2],bench:[338,466,-1.83],snowman:[355,153,.345],pose:[328,307,1.18],aisle:[96,380],step:[115,218],fork:[192,217],east:[299,195],mid:[237,275],north:[162,303],rim:[338,358],corner:[307,283]},UM=[...S1,"porch step","step fork","step water","step mid","fork swing","fork east","fork mid","fork north","water north","water aisle","aisle flowers","north feed","north mid","mid feed","swing east","swing mid","east snowman","east mid","east corner","mid corner","corner pose","corner rim","pose rim","rim bench"].map(i=>i.split(" ")),O1=([i,t],[e,n])=>Math.hypot(i-e,t-n);function B1(i,t){let e=[[0,[i]]],n=new Set;for(;e.length;){e.sort((a,l)=>a[0]-l[0]);let[s,r]=e.shift(),o=r.at(-1);if(!n.has(o)){if(o===t){let a=r.map(l=>Sn[l]);return{keys:r,length:s,at(l){if(!s)return Sn[t];let c=l*s;for(let f=1;f<a.length;f++){let d=a[f-1],u=a[f],p=O1(d,u);if(c<=p||f===a.length-1){let g=Math.min(1,c/p);return[d[0]+(u[0]-d[0])*g,d[1]+(u[1]-d[1])*g,Math.atan2(u[0]-d[0],u[1]-d[1])]}c-=p}}}}n.add(o);for(let[a,l]of UM){let c=a===o?l:l===o?a:null;c&&!n.has(c)&&e.push([s+O1(Sn[o],Sn[c]),[...r,c]])}}}throw Error("Missing garden route "+i+" -> "+t)}var{sin:T5,cos:A5}=Math,{lerp:E5,smootherstep:k1}=Bt;function z1({sub:i,box:t,star:e}){i(38,12,246,0,()=>{t(0,2,0,24,4,24,3164277,1),t(0,15,0,19,25,19,5749201,1),t(0,27,0,21,4,21,16774620,1),t(0,29,0,16,1,16,3164277),i(10,15,0,Math.PI/2,()=>e(0,0,0,5,16367189))});let l=i(38,41,246,0,()=>{t(0,13,0,11,27,11,9101787,1),t(0,14,0,12,4,12,3164277),t(0,26,0,13,3,13,16774620),t(0,33,0,3,13,3,16367189),t(0,40,3,4,4,10,3164277,1),t(0,37,7,4,7,4,3164277,1)}),c=i(0,0,0,0,()=>{t(0,28,0,1.6,59,1.6,3164277),t(0,-2,0,3.2,12,3.2,16367189,1),t(0,-8,-2,3,3,6,3164277,1)}),f=i(0,0,0,0,()=>{for(let d=0;d<12;d++){let u=d*Math.PI/6;i(0,0,0,u,()=>{for(let p=0;p<6;p++){let g=4+p*8;t(0,-p*p*.57,g,2+g*.54,4,9,d%3===0?16774620:d%3===1?5749201:9101787,.6,0,!1,.135*p)}t(0,-17,45,25,4,4,3164277,1),t(0,-20,45,4,3,4,16367189,.6)})}t(0,2,0,12,4,12,3164277,1),t(0,6,0,5,6,5,16367189,1)});return function(u,p,g){l.visible=p<.49;let b=k1(p,0,.5);if(l.position.set(38+b*8,41+b*22,246-b*12),l.rotation.x=-.55*b,c.visible=f.visible=g&&p>=.49,!c.visible)return;let m=k1(p,.49,1);u.getObjectByName("Arm_L").rotation.set(-1.02,0,.32),u.getObjectByName("Elbow_L").rotation.x=-.8;let x=new H(14,36,15).applyAxisAngle(new H(0,1,0),u.rotation.y).add(u.position),v=u.position.clone().add(new H(0,112,0)),y=v.clone().sub(x);c.position.copy(x),c.scale.y=y.length()/57,c.quaternion.setFromUnitVectors(new H(0,1,0),y.normalize()),f.position.copy(v),f.scale.set(.12+.88*m,1.8-.8*m,.12+.88*m)}}var{sin:ni,cos:yr,PI:xp}=Math,Zh=4560487,jh=8437602,_p=11852389,ii=14061910,si=9589561,Gs=16774359,Jh=4300447,$h=16746922,Kh=16760784,vr=16761927,NM=7985132,Ma=.46;function V1({sub:i,box:t,star:e,shade:n,pot:s,fairy:r,vine:o,glow:a}){let l=[],c=[],f={},d=[],u=171,p=()=>(u=u*16807%2147483647)/2147483647,g=P=>P[Math.floor(p()*P.length)];function b(P,B,Z,J,j){for(let O=0;O<5;O++){let ct=O*2*xp/5;t(P+j*.64*yr(ct),B,Z+j*.64*ni(ct),j,3,j,J,.6)}t(P,B+2,Z,j*.8,3,j*.8,vr)}function m(P,B,Z=!1){t(P,17,B,8,34,8,7964548),t(P,34,B,14,3,14,4609633),t(P,43,B,11,15,11,16768903,1,0,!0),t(P,52,B,19,4,19,3753044,1),t(P,56,B,11,4,11,5530225),t(P,60,B,4,4,4,vr),a(P,43,B,16755783,Z?74:46,Z&&[-460,-351,128,314,386,183,-715,-611].includes(P)?108:0)}let{deck:h,edge:x,step:v,outer:y,center:S,width:E,depth:C}=ti,M=(x+7)/2;t(M,(h-3)/2,S,x-8,h-3,138,si,.6);for(let P=0;P<10;P++)t(M,h-1.5,S-63+P*14,x-7,3,13.5,P%2?15644536:15051117,.5);t(x-1,h-2,S,2.5,4,140,ii,.45),t((x+y)/2,(v-2)/2,S,y-x,v-2,138,si,.5),t((x+y)/2,v-1,S,y-x+1,2,140,15711362,.45),t(63,h+.45,174,26,.9,22,Jh,.35),t(63,h+1,174,24,.4,20,12053203);let _=[!1,!0].map(P=>[-1,1].map(B=>i(63+B*6,h+1.2,174,P?-.32:2.82,()=>{t(0,1,0,8,2,13,P?3178370:2436433,.6),t(0,2,0,8,.65,13,Gs,.25),t(0,3.6,P?2.6:0,8,3.5,P?7:12,P?7396558:3752818,1),P||t(0,6,-2,8,3,7,2830421,.6),t(0,5.4,2,7,.6,1,Gs),t(0,5.7,3,2,.7,2,vr)})));n(y,S,32,173,.38,.25);for(let[P,B]of[[108,211],[140,214],[172,211],[202,201],[228,184],[248,159],[106,238],[106,266],[106,294],[106,322],[106,350],[106,378],[106,406],[106,434],[106,462],[106,490],[138,303],[166,316],[191,335],[218,348]]){let Z=g([11646639,14144711,13092282]),J=(p()-.5)*.28;l.push([P,B,J,24,21]),n(P,B,42,30,.35,.4),t(P,1,B,24,2,21,Z,2,0,!1,0,J)}for(let P=0;P<125;P++){let B=17+294*p(),Z=20+533*p();if(!(B<124||Z<236||Z>355&&B<300)){for(let J=-1;J<=1;J++)t(B+J*2,2,Z,1.5,3+5*p(),2,g([jh,Zh,_p]),0,-J*.36);P%3===0&&b(B,6,Z,g([Gs,$h,vr]),3)}}m(108,145),m(146,262),m(296,345),m(55,557);let T=i(0,0,576,xp/2,()=>{function P(J,j,O,ct,vt){fp(ct,(Mt,V,I,L)=>t(J+Mt,j,O,V,I,vt/Math.cos(.15),L,0,0,!1,.15)),t(J,j-vt*.5*Math.tan(.15)-2,O+vt/2,ct+1,6,3,5400171)}let B=576-S,Z=C-8;t(B,151,10,E,8,6,si,1);for(let J of[-1,1]){let j=B+J*(E/2-6);t(j,126,11,6,47,6,si,1),t(j,144,(C+6)/2,6,6,C-6,ii,.7,0,!1,.15),t(j,125,36,5,6,67,ii,.6,0,!1,-.6)}t(B,139,C-4,E,6,6,si,.7),P(B,149,8+Z/2,E,Z),r(B-E/2+3,137,C-3,E-6,14);for(let[J,j]of[[191,119]])t(J,145,20,j,6,32,si,1),P(J,149,22,j,37),r(J-j/2,141,34,j,12);for(let J of[44,103,273])for(let j=0;j<11;j++){let O=J+6*ni(j*.86),ct=13+j*7;t(O,ct,10,4,10,3,5274691),t(O+(j%2?5:-5),ct+3,12,10,6,5,j%3?4684369:9022553,0,j%2?.46:-.46)}for(let J of[72,488])t(J,103,13,63,4,15,ii),s(J,105,15,10,Gs,!0),o(J+3,106,21,11)}),w=410,R=58,N=61;n(w-7,R+12,189,163,.6,.5),t(w,42+N/2,R,18,84+N,18,si,1),t(w-3,11,R,25,22,23,si,1);let A=[],F=(P,B,Z,J)=>{let j=Math.hypot(P,Z),O=B-58;i(w,58+N,R,Math.atan2(-Z,P),()=>{t(j/2,O/2,0,J,Math.hypot(j,O)+4,J,si,.6,-Math.atan2(j,O))})};for(let[P,B,Z,J]of[[-53,110,-7,32],[28,120,-32,31],[47,105,13,28],[-26,129,-26,31],[-40,113,36,35],[13,121,45,34],[5,149,0,43],[-19,139,17,31]]){F(P,B,Z,J*.29);for(let j=0;j<19;j++){let O=j*2.4,ct=Math.sqrt(j/19),vt=w+P+J*ct*ni(O),bt=R+Z+J*ct*yr(O)*.78,Mt=B+N+17-22*ct*ct+p()*9,V=20+p()*10,I=17+p()*9,L=ct<.52?g([16762329,16766175,16757966]):g([$h,Kh,16754886,16750008]);t(vt,Mt,bt,V,I,V*.87,L,1),A.push([vt,Mt+I/2,bt,V])}}let k=i(0,0,0,0,()=>{for(let[P,B,Z,J]of A)t(P,B+1,Z,J,4,J*.87,16186879,1)});for(let P=0;P<54;P++)t(w-7+133*(p()-.5),.65,R+12+117*(p()-.5),4,1,3,Kh);let G=Array.from({length:18},()=>i(0,0,0,0,()=>t(0,0,0,3,1,4,Kh))),W;i(223,0,101,Ma,()=>{n(0,0,169,123,.48,.6);for(let P of[-1,1]){for(let B of[-1,1])t(P*56,67,B*21,8,144,9,si,.8,0,!1,-B*.31);t(P*56,31,0,10,7,77,ii,1),t(P*56,126,0,13,17,15,ii,1),t(P*56,128,9,8,8,3,vr,0,.785)}t(0,138,0,142,11,13,ii,1);for(let P=-6;P<=6;P++)t(P*11,147,0,15,10,17,P%2?jh:Zh,1),b(P*11,153,1,P%2?Gs:$h,5);r(-60,148,11,120,12),f.swing={edge:i(0,0,0,0,()=>{for(let P=-6;P<=6;P++)t(P*11,157,0,16,6+Math.cos(P),17,16776447,1.5);for(let P of[-1,1])t(P*56,135,0,13,5,17,16776447,1)})},W=i(0,134,0,0,()=>{for(let P of[-1,1]){t(29*P,-47,0,3,96,3,16764027,.4);for(let B of[-7,-85])t(P*29,B,0,6,7,6,Jh,1)}t(0,-97,0,81,6,38,ii,1),t(0,-92,0,68,5,36,$h,2),t(0,-90,0,68,3,34,Kh,1),f.swing.center=i(0,-86,0,0,()=>t(0,0,0,69,6,36,16252415,2))},"swing")},"swing");let U=[];i(44,0,425,0,()=>{t(0,2,0,66,5,216,8935484,2);for(let P of[-1,1]){for(let B=-8;B<=8;B++)t(33*P,4,12.8*B,7,8,12.4,B%2?11842728:13880765,1),t(26*P,7,12.8*B,9,8+p()*5,11,g([Zh,jh,_p]));for(let B=-2;B<=2;B++)t(B*12,4,P*107,11,8,8,Gs,1)}},"water");for(let P=0;P<3;P++)i(44,0,353+72*P,0,()=>{U.push(i(0,5,0,0,()=>{for(let B=-1;B<=1;B++)for(let Z=-1;Z<=1;Z++){let J=16*B+5*ni(P*3+Z*2)+p()*4-2,j=21*Z+6*yr(B*2+P),O=11+16*p()+5*yr(B+P);if((B+2*Z+P+6)%5===0){for(let ct=-2;ct<=2;ct++)t(J+ct*2,9,j,4,19+7*yr(ct),5,ct%2?4097634:8629588,0,-ct*.36);continue}t(J,O/2,j,2,O,2,Zh);for(let ct of[-1,1])t(J+4*ct,8,j,10,4,5,ct>0?jh:_p,.4,ct*.6);d.push([44+J,5+O,353+72*P+j]),b(J,O,j,(B+Z+P)%3?[16742289,Gs,12165617][P]:16757616,4.4+p()*2)}}))},"water");i(59,0,293,0,()=>{for(let P of[-13,13])for(let B of[-9,9])t(P,12,B,5,24,5,si);t(0,24,0,35,5,29,ii,1)},"water");let $=i(59,36,293,0,()=>{t(0,0,0,22,19,16,Jh,2),t(0,8,0,23,3,17,9758423,1),t(0,0,15,5,5,19,Jh,1,0,!1,-.44),t(0,4,24,9,7,4,vr,1);for(let P of[-1,1])t(10*P,11,0,3,10,3,ii);t(0,16,0,22,3,3,ii),e(0,0,9,5,Gs)},"water"),at=Array.from({length:17},()=>i(0,0,0,0,()=>t(0,0,0,2,3,2,NM,.7,0,!0)));i(398,0,480,-1.83,()=>{for(let P=-3;P<=3;P++)for(let B=-1;B<=1;B++)t(P*22,.7,B*22,21,1.5,21,(P+B)%2?11646633:13945783,1);for(let P=0;P<24;P++)t((P-12)*6,1.2,34+2*ni(P),5,2.4,4,P%2?9735807:13222309,1);f.bench={edge:i(0,0,0,0,()=>{t(0,73,-23,121,5,8,16186367,1);for(let P of[-1,1])t(P*53,50,1,10,5,48,16186367,1),t(P*48,33,0,25,6,45,16186367,1.5)}),center:i(0,33,0,0,()=>t(0,0,0,72,6,45,16186367,2))},n(0,0,154,72,.54,.6);for(let P of[-1,1]){for(let B of[-1,1])t(53*P,14,17*B,7,28,7,si,1);t(53*P,25,0,8,6,48,10772792,1),t(53*P,47,-22,6,47,6,si,.8,0,!1,-.105),t(53*P,37,14,5,17,5,si,.8),t(53*P,46,1,9,4,47,ii,1)}for(let P=-2;P<=2;P++)t(0,29,P*9,120,4,8.4,P%2?15049573:ii,.8);for(let P=0;P<3;P++)t(0,42+P*12,-21-P*1.3,120,10.5,4,P%2?ii:15049573,.8,0,!1,-.105);for(let P of[-1,1])for(let B of[42,66])t(53*P,B,-18-(B-42)*.11,2.2,2.2,1,vr,.4)},"bench");let lt=b1({sub:i,b:t,shade:n,star:e,glow:a,lamp:m,bloom:b},l,c),pt=[];i(211,0,451,0,()=>{for(let P of[16741706,16759862,16549495])pt.push(i(0,8,0,0,()=>{t(0,0,0,9,5,19,Gs,1),t(0,1,4,9.5,5,7,P,1),t(0,0,-11,5,4,6,P),t(0,0,-15,11,3,4,P);for(let B of[-1,1])t(B*4,2,7,2,2,2,2635352),t(5*B,0,0,5,2,4,P)},"feed"))},"feed");let Ct=Array.from({length:10},()=>i(0,0,0,0,()=>t(0,0,0,3,3,3,vr))),Tt=Array.from({length:8},()=>{let P=new zt(new Wr(.91,1,24),new he({color:14023935,transparent:!0,depthWrite:!1}));return P.rotation.x=-xp/2,$.parent.add(P),P}),rt=U1({sub:i,box:t,shade:n,star:e}),xt=null,gt=Array.from({length:3},(P,B)=>i(211+(B-1)*10,4.6,405+B*4,0,()=>{for(let Z=-1;Z<=1;Z++)t(Z*4,0,3*ni(B+Z),3,1.8,3,16760930)},"feed")),ft=[3,34,74].map((P,B)=>({u:P,dir:B===1?-1:1}));function X(P,B,Z){k.visible=B==="snow",G.forEach((j,O)=>{let ct=(O*.397+P*.14)%1;j.visible=B==="clear"||B==="cloud",j.position.set(w-6+59*ni(O*4)+11*ni(9*ct),(112+N)*(1-ct)+2*ct,R+48*yr(O*4)+19*ct),j.rotation.set(P+O,3*ct,O+P)});let J=Math.max(0,Math.min(.15,P-(xt??P)));xt=P,pt.forEach((j,O)=>{let ct=ft[O],vt=ct.u,bt=1.65+.42*O;Z>.1&&(ct.hungry=!0),ct.hungry?(ct.u+=Bt.clamp(bt-ct.u,-J*6,J*6),ct.dir=1,!Z&&Math.abs(ct.u-bt)<.05&&(ct.hungry=!1)):(ct.u+=J*ct.dir*(1.82+O*.26+.42*ni(P*.9+O)),(ct.u>=85||ct.u<=1.7)&&(ct.dir=ct.u>=85?-1:1)),gt[O].visible=!!ct.hungry&&Math.abs(ct.u-bt)>.25;let Mt=Math.floor(ct.u),V=ct.u-Mt,I=.28*ni(.57*P+O*2)+.11*(O-1),L=Vi(on[Mt],I),q=Vi(on[Mt+1],I),it=Bt.lerp(L[0],q[0],V),D=Bt.lerp(L[1],q[1],V),Y=ct.u===vt?ct.dir:Math.sign(ct.u-vt),nt=Math.atan2(Y*(q[0]-L[0]),Y*(q[1]-L[1]))+.14*ni(5*P+O)-j.rotation.y;j.rotation.y+=Math.atan2(ni(nt),yr(nt))*(J?1-Math.exp(-J*7):1),j.position.set(it-211,6+.42*ni(P*2+O),D-451)}),Tt.forEach((j,O)=>{let ct=(P*.88+O*.34)%1;j.visible=B==="rain"||Z>.2&&O<3,j.position.set(211+ni(13*O)*(Z?22:45),9,451+(Z?-40:0)+yr(9*O)*(Z?9:44)),j.scale.setScalar(2+12*ct),j.material.opacity=.78*(1-ct)})}let tt=L1({sub:i,box:t},l,c,f,T,d,$);return{umbrella:z1({sub:i,box:t,star:e}),surface:tt,snow:rt,spare:_,cradle:W,trim:T,can:$,drops:at,plants:U,crumbs:Ct,nature:X,streamUpdate:lt}}var{sin:Re,cos:uo,PI:Ie}=Math,{smootherstep:ue,lerp:po}=Bt;function G1(i,t,e,n){let{room:s,umbrella:r,surface:o,snow:a,spare:l,cradle:c,trim:f,can:d,drops:u,plants:p,crumbs:g,nature:b,streamUpdate:m}=i.furnish(V1,960,0,0),h=en(!1),x=new tn(h),v={};s.add(h),h.scale.setScalar(1.46);for(let D of h.children)D.isMesh&&D.name!=="Xihe"&&(D.visible=!1);h.getObjectByName("SleepFace").visible=!1;for(let D of h.animations){let Y=v[D.name]=x.clipAction(D);Y.play(),Y.weight=0,Y.paused=!0}let y=h.getObjectByName("Tea"),S=y.clone(),E=new H(-705,64.1,799),C=new H;S.visible=!0,S.scale.setScalar(1.46),S.userData.action="gazebo",s.add(S);let M=new zt(new Ee(70,40),new he({map:t,transparent:!0,depthWrite:!1,color:3687733,opacity:.44}));M.rotation.x=-Ie/2,s.add(M);let _="porch",T=null,w=!1,R=D=>D==="swing"||D==="bench",N=D=>R(D)&&e()==="rain",A=["gazebo","avenue","willows","bench","swing","water","feed","snowman"],F=new zt(new Wr(10,14,32),new he({color:16769396,side:Pn,transparent:!0,opacity:.95,depthWrite:!1}));F.rotation.x=-Math.PI/2,s.add(F);let k=null;function G(D,Y){if(k=[D,Y],P==="walk"&&Q==="point"){Sn.here=T.at(B/ct.walk),_="here",U("point");return}(P==="sit"||P==="rest"||P==="swing")&&(Z=!0),P==="idle"&&W()}function W(){if(!(!k||P!=="idle")&&!(_!=="porch"&&w!==(e()==="rain"))){if(e()==="rain"&&!w){Q="point",j("open");return}U("point")}}function U(D){Q=D,D==="point"?(T=mp(Sn[_],k),Sn.point=T.end,k=null):_==="point"||_==="here"?T=mp(Sn[_],Sn[D],!0):T=B1(_,D),ct.walk=Math.max(.22,T.length/92),j("walk")}let $=null;function at(D){lt()&&($=D,j("coat"))}function lt(){return P!=="idle"?!1:_!=="porch"?(U("porch"),!1):w?(j("close"),!1):!0}function pt(D){_=D,Q="",Z=!1,J=!1,D!=="porch"&&!w&&e()==="rain"?U("porch"):j("idle")}function Ct(){P!=="idle"||!h.visible||(_!=="porch"&&w!==(e()==="rain")?U("porch"):_==="porch"&&w&&j("close"))}let Tt=D1(s,o),rt=()=>!["rain","snow"].includes(e()),xt=!1,gt=0;function ft(){return e()==="snow"?1:Bt.clamp((gt-Date.now())/9e4,0,1)}let X=e(),tt=!1,Q="",P="idle",B=0,Z=!1,J=!1;function j(D){P=D,B=0}function O(D){if(D==="light"){n(!0);return}if(D==="stop"){k=null,Z=!0;return}if(!(P!=="idle"||!A.includes(D)||N(D))&&!(_!=="porch"&&w!==(e()==="rain"))&&!(D==="snowman"&&(e()!=="snow"||xt))){if(ct.swing=8,Z=!1,e()==="rain"&&!w){Q=D,j("open");return}U(D)}}let ct={approach:1.16,sip:4.8,depart:1.16,coat:1.9,open:1.55,close:1.4,brush:1.9,rest:8,roll:3.2,lift:2.2,decorate:3.1,pose:3.8,idle:1/0,walk:2.65,return:2.65,sit:1.1,swing:8,rise:1.1,feed:5.5,take:1,put:1,tend:6.6,retrace:2.6},vt={approach:"sit",sip:"rise",brush:"sit",rest:"rise",roll:"lift",lift:"decorate",decorate:"pose",swing:"rise",take:"tend",tend:"retrace",retrace:"put"};function bt(){if(P==="coat"){$?.(),$=null,pt("porch");return}if(P==="open"){w=!0,Z||e()!=="rain"?j("close"):U(Q);return}if(P==="close"){let D=!Z&&A.includes(Q)&&e()!=="rain";w=!1,D?U(Q):pt("porch");return}if(P==="walk"){if(_=Q,T.retreat||e()==="rain"&&!w&&Q!=="porch"){pt(_);return}if(Q==="porch"||N(Q)||Q==="snowman"&&e()!=="snow"){pt(_);return}if(Q==="gazebo"){j("approach");return}if(["point","avenue","willows"].includes(Q)){pt(Q);return}Q==="water"&&(J=rt(),tt=e()==="snow",ct.tend=tt?9:6.6),j(o.needs(Q)?"brush":{bench:"sit",snowman:"roll",swing:"sit",water:"take",feed:"feed"}[Q]);return}if(P==="rise"&&Q==="gazebo"){j("depart");return}if(P==="depart"){pt("gazebo");return}if(P==="sit"){j(Q==="gazebo"?"sip":Q==="bench"?"rest":"swing");return}if(P==="decorate"&&(xt=e()==="snow"),P==="pose"){pt("pose");return}if(P==="tend"&&!J){pt("flowers");return}if(["rise","feed","put"].includes(P)){pt(Q);return}j(vt[P])}function Mt(D,Y){B+=D;let K=e();if(ft()||(xt=!1,gt=0),P==="rest"&&(Z||!w&&K==="rain")&&j("rise"),P==="feed"&&!w&&K==="rain"&&pt("feed"),B>=ct[P]&&bt(),k&&W(),F.visible=P==="walk"&&Q==="point"&&h.visible,F.visible){let[Nt,Jt]=Sn.point;F.position.set(Nt,Math.max(12,Gi(Nt,Jt)+1,Mn(Nt,Jt)+4,Yh(Nt)+2),Jt),F.scale.setScalar(1+.14*Re(Y*6))}let nt=B/ct[P],ut=ue(nt,0,1),[st,mt,St]=Sn[_],Pt=_==="porch"?ti.deck+1:3,At="Idle",Vt=0,et=0,Rt=0,wt=0,It=0,Et=0,_t=0,kt=0,Kt=P==="swing";if(P==="walk"){let[Nt,Jt,be]=T.at(nt);st=Nt,mt=Jt,At=T.length?"Walk":"Idle",Pt=mt>=126&&mt<=268?Yh(st)+1:3;let bi=(Zi,ji,Na)=>Zi+Na*Math.atan2(Re(ji-Zi),uo(ji-Zi));St=bi(bi(Sn[_][2],be,ue(nt,0,.14)),Sn[Q][2],ue(nt,.82,1))}else if(P==="coat")At="Cuddle",St=1.06-1.5*Re(Ie*nt),nt>.5&&$&&($(),$=null);else if(P==="open"||P==="close")St=1.06-1.62*Re(Ie*nt),At="Cuddle",wt=Re(Ie*nt);else if(P==="brush"){let Nt=Q==="bench",Jt=Re(Ie*nt);St=Nt?1.31:Ma+Ie,st=Nt?338+18*Jt:248-6*Jt,mt=Nt?466+3*Jt:151-12*Jt,Pt=1.1,St+=(Nt?-1:1)*.6*Re(2*Ie*nt),At="Idle"}else if(P==="pose"){let Nt=ue(nt,0,.38);st=po(378,Sn.pose[0],Nt)-17*Re(Ie*Nt),mt=po(217,Sn.pose[1],Nt),Pt=2,St=.345-1.12*ue(nt,0,.08)+1.95*ue(nt,.14,.41),At=nt<.38?"Walk":"Wave"}else if(Q==="snowman"){let Nt=P==="roll",Jt=P==="lift";st=Nt?355+23*nt:378,mt=Nt?153+64*nt:217,Pt=2,St=.345,Jt&&(St+=1.38*(ue(nt,0,.22)-ue(nt,.35,.8))),At=Nt?"Walk":Jt?"Cuddle":"Wave",wt=Jt?ue(nt,0,.6):0}else if(Q==="gazebo"&&P!=="idle"){let Nt=P==="approach"||P==="depart",Jt=P==="depart"?1-nt:nt,be=Nt?ue(Jt,0,.56):1,bi=Nt?ue(Jt,.55,1):1;et=Nt?0:P==="sip"?1:P==="sit"?ut:1-ut,st=-662-62*be-6*et,mt=820-28*bi,St=-Ie/2-Ie*ue(bi,0,1),At=Nt?"Walk":P==="sip"?"TeaTime":P==="sit"?"SitDown":"StandUp"}else if(Q==="bench")et=ue(P==="rest"?1:P==="sit"?nt:1-nt,0,1),At=P==="rest"?"Seated":P==="sit"?"SitDown":"StandUp",st=338+49*et,mt=466+11*et,Pt=1.1+30*et+8*Re(Ie*et),St=-1.83;else if(P==="sit"||Kt||P==="rise"){let Nt=Kt?1:P==="sit"?nt:1-nt;et=ue(Nt,0,1),St=Ma,At=Kt?"Seated":P==="sit"?"SitDown":"StandUp",Kt&&(Z&&(ct.swing=Math.min(ct.swing,B+1.05)),Vt=.51*Re(Ie*B)*ue(B,0,1.35)*ue(ct.swing-B,0,1));let Jt=56*(1-et)+et*(15*uo(Vt)-88.5*Re(Vt));st=223+Re(Ma)*Jt,mt=101+uo(Ma)*Jt,Pt=1.1*(1-et)+et*(134-88.5*uo(Vt)-15*Re(Vt))+14*Re(Ie*et)}else if(P==="feed")st=211,mt=344,Pt=3,St=0,At="Wave",Rt=ue(nt,0,.32)*(1-ue(nt,.8,1));else if(Q==="water"){st=106,Pt=3,St=-Ie/2,Et=Math.min(2,Math.floor(3*nt));let Nt=3*nt%1;if(mt=P==="tend"?293+26*ue(nt*3,0,.52)+72*ue(nt*3,1,1.52)+72*ue(nt*3,2,2.52):P==="retrace"?463-170*nt:293,wt=P==="take"?ut:P==="put"?1-ut:1,P==="retrace"&&(St=-Ie/2+.87*(1-ue(nt,0,.18))-Ie/2*Re(Ie*nt)**.42),P==="tend"&&(It=ue(Nt,.5,.68)*(1-ue(Nt,.82,1)),St+=.87*ue(nt,0,.25)+.49*(Nt<.5?Re(2*Ie*Nt):0)),!J&&P==="tend"){mt=293+60*ue(nt*3,0,.45)+72*ue(nt*3,1,1.45)+72*ue(nt*3,2,2.45);let be=ue(Nt,.32,.52)*(1-ue(Nt,.78,.99));_t=K==="snow"?be:0,kt=2*ue(Nt,.48,.79)-1,st=106-8*ue(nt,0,.23)-10*be,St=-Ie/2+.45*kt*_t}At=P==="retrace"||P==="tend"&&Nt<.5?"Walk":J?"Cuddle":"Idle"}for(let[Nt,Jt]of Object.entries(v)){Jt.weight=po(Jt.weight,+(Nt===At),D?1-Math.exp(-D*23):1);let be=Jt.getClip().duration;Jt.time=At==="SitDown"||At==="StandUp"?nt*(be-.001):At==="Cuddle"?wt*.44*be:B*(At==="Walk"?2.4:1)%be}x.update(0);let Gt=o.height(st,mt);Gt&&(P==="sit"||P==="rise"?Pt+=(Gt-.1)*(1-et):et||(Pt=Gt+1)),Mn(st,mt)&&(Pt=Mn(st,mt)+1+2*ft()),Gi(st,mt)&&(Pt=Gi(st,mt)+1+et*29);let qt=performance.now()/1e3;if(Tt.walk(st,mt,K==="snow"&&At==="Walk"&&h.visible,qt),Tt.age(qt),o.petals(tt?P:"idle",nt,qt),_t){h.getObjectByName("Spine").rotation.x=.44*_t,h.getObjectByName("Head").rotation.x=.16*_t;for(let Nt of["L","R"]){let Jt=h.getObjectByName("Arm_"+Nt);Jt.rotation.x=-.98*_t,Jt.rotation.z=(.56*kt+(Nt==="L"?.13:-.13))*_t,h.getObjectByName("Elbow_"+Nt).rotation.x=-.25*_t}}if(P==="brush"){let Nt=Re(Ie*nt);h.getObjectByName("Spine").rotation.x=Nt*.49;let Jt=h.getObjectByName("Arm_R");Jt.rotation.x=-1.15*Nt,Jt.rotation.z=.94*Re(2*Ie*nt)}if(h.position.set(st,Pt,mt),h.rotation.set(Vt,St,0,"YXZ"),a(ft()>0,P,nt,xt,ft()),["roll","lift","decorate"].includes(P)){let Nt=P==="roll",Jt=P==="lift",be=Nt?.34-.25*nt:Jt?.58*(1-ue(nt,.12,.5)):0;h.getObjectByName("Spine").rotation.x=be;for(let bi of["L","R"]){let Zi=h.getObjectByName("Arm_"+bi);Nt?Zi.rotation.x=-.68-.56*nt+.08*Re(nt*8*Ie):Jt?Zi.rotation.x=-.35-2.1*ue(nt,.1,.55)+.52*ue(nt,.78,1):nt<.78&&(Zi.rotation.x=-1.6-.6*nt+.24*Re(8*Ie*nt))}}if(c.rotation.x=Vt,et){h.getObjectByName("Hem").rotation.x=-1.04*et;for(let Nt of["L","R"])h.getObjectByName("Leg_"+Nt).rotation.x=(Q==="bench"?-1.1:-1.24+.12*Vt)*et,h.getObjectByName("Foot_"+Nt).rotation.x=.7*et,Q!=="gazebo"&&(h.getObjectByName("Arm_"+Nt).rotation.z=(Nt==="L"?1:-1)*(Q==="bench"?.27:1.32)*et)}if(S.position.copy(E),S.quaternion.identity(),P==="sip"){let Nt=h.getObjectByName("Hips");Nt.position.y=2.46,Nt.position.z=0;let Jt=Math.min(nt,1-nt),be=ue(Jt,.07,.22),bi=ue(Jt,0,.09)*(1-be);h.getObjectByName("Spine").rotation.x+=bi*.24,C.copy(y.position),C.y-=10.405787-Nt.position.y,C.multiplyScalar(h.scale.x).applyQuaternion(h.quaternion).add(h.position),S.position.lerp(C,be),S.position.y+=3*Re(Ie*be),S.quaternion.copy(h.quaternion).multiply(y.quaternion)}if(wt&&J)for(let Nt of["L","R"])h.getObjectByName("Arm_"+Nt).rotation.x=-(1.12+.36*It)*wt;P==="feed"&&(h.getObjectByName("Arm_R").rotation.set(-1.12+.48*Re(6*Ie*nt),0,-.24),h.getObjectByName("Elbow_R").rotation.set(-.23,0,0));let ln=Y%5.1>4.97?"blink":P==="sip"||P==="pose"||P==="decorate"||Kt||Rt>.3||It>.5?"happy":"calm";ln!==h.userData.face&&(h.expression(ln),h.userData.face=ln),M.position.set(st,Gi(st,mt)?Gi(st,mt)+.2:Mn(st,mt)?Pt-.8:Gt?Gt+.23:mt>=126&&mt<=268?Yh(st)+.2:2.2,mt),M.material.opacity=.46-.27*et;let dn=J?wt:0;d.position.set(po(59,st+Re(St)*23,dn),36+dn*(1+9*It),po(293,mt+uo(St)*23,dn)),d.rotation.set((rt()?.22:0)*It,St*dn-Ie/2*(1-dn),0,"YXZ"),u.forEach((Nt,Jt)=>{let be=(Y*2.2+Jt*.277)%1;Nt.visible=dn>0&&It>.22&&rt(),Nt.position.set(st+Re(St)*(47+12*be),38+6*It-10*be*be,mt+uo(St)*(47+12*be)+Re(Jt*5)*5*be)}),p.forEach((Nt,Jt)=>Nt.rotation.z=P==="tend"&&Et===Jt?(It*.09+_t*.08)*Re(9*Y):0),g.forEach((Nt,Jt)=>{let be=(B*.92+Jt*.103)%1;Nt.visible=P==="feed"&&nt>.1&&nt<.92,Nt.position.set(197+be*(15+Re(Jt*3.7)*17),34-24*be+16*Re(Ie*be),362+be*(54+uo(Jt)*9))}),r(h,P==="open"?nt:P==="close"?1-nt:w?1:0,h.visible&&!Xc(st,mt)),b(Y,K,Rt),m(Y,ft(),Xc(st,mt)&&h.visible),L()}let V=[...document.querySelectorAll("[data-yard]")];for(let D of V)D.onclick=()=>O(D.dataset.yard);function I(){document.documentElement.dataset.snowDepth=ft().toFixed(2),document.documentElement.dataset.spot=_,document.documentElement.dataset.umbrella=String(w),document.documentElement.dataset.brushed=String(o.cleared),document.documentElement.dataset.tracks=String(Tt.count),document.documentElement.dataset.coat=String(!!h.userData.winter),document.documentElement.dataset.yard=P,document.documentElement.dataset.pouring=String(P==="tend"&&B%2.2>1.34&&B%2.2<1.72),document.documentElement.dataset.snowman=String(xt);let D=J&&rt();document.querySelector("#hint").textContent=Q==="gazebo"&&P!=="walk"?{approach:"\u7ED5\u5230\u4EAD\u91CC\u7684\u8336\u684C\u65C1",sit:"\u5728\u4EAD\u91CC\u5750\u4E0B",sip:"\u6367\u8D77\u70ED\u8336\uFF0C\u542C\u6EAA\u6C34\u6D41\u8FC7",rise:"\u653E\u597D\u676F\u5B50\uFF0C\u8D77\u8EAB",depart:"\u8D70\u56DE\u4EAD\u5B50\u4E2D\u592E"}[P]:{coat:"\u5728\u95E8\u5ECA\u6362\u597D\u5916\u5957",open:"\u4ECE\u95E8\u8FB9\u62FF\u4F1E\uFF0C\u6491\u5F00\u5566",close:"\u6536\u597D\u96E8\u4F1E\uFF0C\u653E\u56DE\u4F1E\u67B6",brush:Q==="bench"?"\u62C2\u53BB\u957F\u6905\u4E0A\u7684\u79EF\u96EA":"\u626B\u6389\u79CB\u5343\u4E0A\u7684\u96EA",rest:"\u5750\u5728\u957F\u6905\u4E0A\u770B\u9526\u9CA4",pose:"\u548C\u96EA\u4EBA\u4E00\u8D77\u6325\u6325\u624B",roll:"\u628A\u5C0F\u96EA\u7403\u6EDA\u6210\u5927\u96EA\u7403",lift:"\u62B1\u8D77\u96EA\u7403\uFF0C\u653E\u5230\u4E0A\u9762",decorate:"\u6234\u597D\u5E3D\u5B50\uFF0C\u7CFB\u4E0A\u56F4\u5DFE",idle:{point:"\u5728\u8FD9\u91CC\u6B47\u4E00\u4F1A\u513F \xB7 \u70B9\u5730\u9762\u7EE7\u7EED\u8D70",gazebo:"\u5728\u4EAD\u5B50\u91CC\u542C\u6D41\u6C34",avenue:"\u6CBF\u7740\u67AB\u6811\u548C\u5782\u67F3\u6563\u6B65",willows:"\u5728\u6EAA\u8FB9\u770B\u5047\u5C71\u53E0\u7011",bench:"\u5728\u957F\u6905\u65C1\u6B47\u4E00\u4F1A\u513F",swing:"\u5728\u79CB\u5343\u65C1\u770B\u770B\u82B1\u6811",feed:"\u5728\u6CB3\u8FB9\u770B\u9526\u9CA4",flowers:"\u5728\u82B1\u5703\u65C1\u770B\u82B1",water:"\u653E\u597D\u6C34\u58F6\uFF0C\u5728\u82B1\u67B6\u65C1\u6B47\u4F1A\u513F",pose:"\u548C\u96EA\u4EBA\u5F85\u4E00\u4F1A\u513F"}[_]||(e()==="rain"?"\u5728\u5C4B\u6A90\u4E0B\u542C\u96E8\uFF0C\u53BB\u770B\u82B1\u6216\u5582\u9C7C\u65F6\u518D\u62FF\u4F1E":e()==="snow"?"\u70B9\u5C0F\u96EA\u5806\uFF0C\u548C\u963F\u6C50\u5806\u4E2A\u96EA\u4EBA":"\u70B9\u5730\u9762\u8D70\u52A8 \xB7 \u70B9\u5BB6\u5177\u4E92\u52A8"),walk:Q==="porch"?"\u8D70\u56DE\u95E8\u5ECA":"\u6CBF\u7740\u5C0F\u8DEF\u8D70\u8FC7\u53BB",sit:Q==="bench"?"\u5728\u6CB3\u8FB9\u5750\u4E0B":"\u5750\u7A33\uFF0C\u6293\u597D\u7EF3\u5B50",swing:Z?"\u6162\u6162\u505C\u4E0B\u6765":"\u82B1\u6811\u4E0B\u8361\u79CB\u5343",rise:Q==="bench"?"\u4ECE\u957F\u6905\u4E0A\u8D77\u8EAB":"\u4ECE\u79CB\u5343\u4E0A\u4E0B\u6765",feed:"\u6492\u70B9\u9C7C\u98DF\uFF0C\u9526\u9CA4\u6E38\u8FC7\u6765\u4E86",take:J?"\u62FF\u8D77\u5C0F\u6C34\u58F6":"\u53BB\u770B\u770B\u82B1\u5703",tend:(tt&&e()==="snow"?"\u8F7B\u8F7B\u62E8\u6389\u82B1\u4E0A\u7684\u96EA":D?"\u6D47\u82B1":"\u8D4F\u82B1")+" \xB7 "+Math.min(3,Math.floor(3*B/ct.tend)+1)+" / 3",retrace:"\u6CBF\u82B1\u5703\u5F80\u56DE\u8D70",put:J?"\u628A\u6C34\u58F6\u653E\u56DE\u67B6\u4E0A":"\u770B\u5B8C\u82B1\u5566",return:"\u56DE\u5230\u95E8\u5ECA"}[P];for(let Y of V){let K=Y.dataset.yard;if(K==="light"){Y.textContent=n()?"\u5F00\u706F":"\u5173\u706F";continue}K==="gazebo"&&(Y.textContent="\u4EAD\u4E2D\u559D\u8336"),K==="water"&&(Y.textContent=rt()?"\u6D47\u82B1":"\u770B\u82B1"),K==="stop"&&(Y.textContent=Q==="bench"?"\u8D77\u8EAB":"\u505C\u4E0B\u6765"),Y.hidden=K==="stop"?P!=="swing"&&P!=="rest":P!=="idle",K==="snowman"&&(Y.hidden=e()!=="snow"||P!=="idle"||xt),R(K)&&(Y.title=N(K)?"\u96E8\u5929\u6682\u505C\uFF0C\u7B49\u96E8\u505C\u4E86\u518D\u6765":""),Y.disabled=K==="stop"&&Z||N(K)}}function L(){o.season(ft()>0,P,Q,B/ct[P],ft())}function q(){let D=e();if(D==="rain"?(gt=0,xt=!1):D==="snow"?gt=0:X==="snow"&&(gt=Date.now()+9e4),X=D,Tt.clear(),!rt()&&J){if(P==="take"){let Y=B/ct.take;j("put"),B=(1-Y)*ct.put}else if(P==="tend"){let Y=h.position.z;j("retrace"),B=ct.retrace*Bt.clamp((463-Y)/170,0,1)}}if(e()!=="snow"&&["roll","lift","decorate","pose"].includes(P)){let{x:Y,z:K}=h.position,nt=P==="pose"?"pose":"snowman",[ut,st]=Sn[nt];Q=nt,T={retreat:!0,length:Math.hypot(ut-Y,st-K),at:mt=>[po(Y,ut,mt),po(K,st,mt),Math.atan2(ut-Y,st-K)]},ct.walk=Math.max(.1,T.length/92),j("walk")}if(N(Q)&&!(P==="walk"&&T.retreat)){if(P==="swing"&&(Z=!0),P==="brush"&&pt(Q),P==="rest"&&j("rise"),P==="sit"){let Y=B/ct.sit;j("rise"),B=(1-Y)*ct.rise}if(P==="walk"){let Y=T,K=Math.min(1,B/ct.walk);T={retreat:!0,length:Y.length*K,at(nt){let[ut,st,mt]=Y.at(K*(1-nt));return[ut,st,mt+Ie]}},Q=_,ct.walk=Math.max(.1,T.length/92),B=0}}P==="brush"&&e()!=="snow"&&j("sit"),L()}function it(){j("idle"),Z=!1,Q="",ct.swing=8,Mt(0,0)}return Mt(0,0),{clickWalk:G,get snowDepth(){return ft()},clearSight:m.clearSight,changeCoat:at,get shelter(){return w&&h.visible?h.position:null},home:lt,adjustRain:Ct,weatherChanged:q,coverView:L,get melting(){return gt>0&&e()!=="snow"},get snowState(){return{built:xt,thawEnd:gt}},restore(D){X=e(),gt=rt()&&Number(D?.thawEnd)||0,xt=!!D?.built&&ft()>0,Mt(0,0)},room:s,fish:h,spare:l,trim:f,update:Mt,ui:I,action:O,leave:it,show(D){h.visible=M.visible=D},get active(){return P!=="idle"}}}var yp=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e;function us(i,t,e){let n=[i,t,e],s=[],r=0;function o(c,f,d){n=[c,f,d]}function a(c,f,d=[]){let u=n;s=[],r=0;for(let p of[...d,c]){let g=p[0]-u[0],b=p[1]-u[1],m=Math.hypot(g,b);m>.01&&(s.push({from:u,dx:g,dz:b,len:m,start:r,dir:Math.atan2(g,b)}),r+=m),u=p}return Math.max(.24,r/f)}function l(c,f){if(r<.01)return[n[0],n[1],yp(n[2],f[2],c)];let d=c*r,u=s.find(b=>b.start+b.len>=d)||s.at(-1),p=(d-u.start)/u.len,g=yp(n[2],u.dir,Math.min(1,c*4));return[u.from[0]+u.dx*p,u.from[1]+u.dz*p,yp(g,f[2],Math.max(0,c*4-3))]}return{stand:o,approach:a,sample:l,get at(){return n}}}var Sa=Math.PI,Mr=Math.sin,Qh=Math.cos,un=16774620,jc=16746395,vp=14373497,Hs=16760641,H1=3512473,Jc=7724497,$c=5541588,tu=9820922,Mp=11441893,W1=3231366,X1=[jc,Hs,Jc,$c,Mp,un],mo=[[77,63],[90,62],[104,58],[145,34],[162,28],[178,27]];function q1({sub:i,box:t,shade:e,star:n,fairy:s,glow:r}){let o=i(0,0,0,0,()=>{t(168,81,6,325,151,2,11264754);for(let x=0;x<18;x++)t(15+x*18,23,8,17.7,44,3,x%2?11593696:14022378,1);t(168,46,9,321,4,4,un),s(22,148,14,286,24);for(let[x,v]of[[32,111],[83,131],[203,111],[238,136],[304,94]])n(x,v,11,6,Hs,!0);for(let x=0;x<5;x++){let v=65-x*8;for(let y=0;y<21;y++){let S=(y+.5)*Sa/21;t(126+v*Qh(S),65+v*Mr(S),10,8.4,2*v*Mr(Sa/42)+1,4,[jc,Hs,un,Jc,Mp][x],0,S)}}for(let[x,v]of[[64,65],[185,67],[264,110],[40,89]])t(x,v,14,54,13,6,un,3),t(x-7,v+8,14,22,14,6,un,3),t(x+8,v+6,14,15,10,6,un,2);n(125,79,13,14,Hs,!0),r(125,79,16,16759891,38)}),a=i(0,0,288,Sa/2,()=>{s(15,147,10,175,14);for(let x=0;x<5;x++){let v=32+x*34,y=76+15*Mr(x*4);t(v,y,8,29,35,5,un,1),t(v,y,11,25,31,2,X1[x]),n(v,y,13,8,un)}});for(let x=0;x<7;x++)for(let v=0;v<6;v++){let y=24+48*x,S=24+48*v;t(y,1,S,47.5,1.9,47.5,[16770496,16772832,16503758,16770779][(x*3+v)%4],.7)}i(0,0,0,0,()=>{e(221,57,240,100,.38,2.1);for(let x=0;x<8;x++){let v=7.5*(x+1),y=135+14*x;t(y,v/2+1,56,14,v,59,[vp,15636038,H1,$c][x%4],1),t(y,v+1.5,56,14.6,3,61,[jc,Hs,Jc,tu][x%4],1),t(y,v-2,86,7,2,1,un)}t(269,31,56,60,60,59,Mp,2),t(269,61,55,62,4,62,un,1);for(let x=0;x<6;x++){let v=127+x*23;t(v,17+x*6.15,24,5,32+x*12.3,5,un,1)}t(184,66,24,139,6,7,vp,1,.49);for(let[x,v,y]of[[235,23,98],[303,23,115],[304,84,84]]){t(x,y/2,v,17,y,17,16756668,2),t(x,y-5,v,21,8,21,un,1);for(let S=0;S<5;S++)t(x,y+S*5,v,26-S*5,5,26-S*5,S%2?$c:tu,1);t(x,y+28,v,2,14,2,un),t(x+6,y+32,v,11,7,2,Hs),n(x,y-23,v+9,6,un)}for(let x=1;x<mo.length;x++){let[v,y]=mo[x-1],[S,E]=mo[x],C=(v+S)/2,M=(y+E)/2,_=Math.hypot(S-v,E-y),T=Math.atan2(y-E,S-v);t(267,M-2,C,57,5,_+1,Hs,1,0,!1,T);for(let w of[-1,1])t(267+w*29,M+4,C,7,16,_+3,jc,1.5,0,!1,T),t(267+w*29,M+12,C,7,3,_+3,un,1,0,!1,T),t(267+w*21,M+.61,C,2,.45,_+.6,un,0,0,!1,T)}},"slide");let l=i(234,0,201,0,()=>{e(0,0,206,155,.4,2.13),t(0,6,0,169,8,134,H1,3);for(let x of[-1,1])t(79*x,19,0,14,31,134,$c,3),t(79*x,34,0,15,7,135,tu,2);for(let[x,v,y]of[[0,61,151],[-31,-61,89],[69,-61,12]])t(x,19,v,y,30,14,$c,2),t(x,34,v,y,7,15,tu,2);for(let x=0;x<9;x++)n(-68+x*17,19,69,x%2?4:6,x%2?un:Hs);for(let x of[-1,1])for(let v of[-1,1])t(79*x,24,v*61,17,34,17,Jc,3),t(79*x,41,v*61,19,6,19,un,2)},"pool"),c=[];for(let x=0;x<8;x++)for(let v=0;v<11;v++){let y=-65+12.8*v+x%2*3,S=-46+x*13;y>1&&S<-23||(c.push([y,19+3*Mr(v*17+x*3),S]),(v+2*x)%3!==1&&c.push([y+2,29+2*Qh(v*3+x*8),S+4]))}let f=new Bi(new vc(1,1),new pe({roughness:.55,flatShading:!0}),c.length);f.frustumCulled=!1,l.add(f),c.forEach((x,v)=>f.setColorAt(v,new te(X1[(v*19+Math.floor(v/7))%6])));let d=new Oe;function u(x,v,y,S){c.forEach(([E,C,M],_)=>{let T=E+234-x,w=M+201-v,R=Math.hypot(T,w)||1,N=Math.max(0,1-R/55)*y;d.position.set(Bt.clamp(E+T/R*25*N,-66,66),C+N*(18+13*Mr(8*S+_)),Bt.clamp(M+w/R*25*N,-47,47)),d.scale.setScalar(6.85+.45*Mr(_)),d.updateMatrix(),f.setMatrixAt(_,d.matrix)}),f.instanceMatrix.needsUpdate=!0}u(0,0,0,0);let p=i(74,0,206,0,()=>{e(0,0,142,142,.4,2.16);for(let x=0;x<24;x++){let v=x*Sa/12,y=Mr(v)*54,S=Qh(v)*54;t(y,23,S,15,14,13,x%2?jc:vp,2,0,!1,0,v),t(y,31,S,15,5,14,x%3?16755641:un,1,0,!1,0,v),x%3===0&&(t(y,11,S,7,18,7,W1,1),t(y,4,S,10,4,10,Jc,1))}},"bounce"),g=new hc(49,48);g.rotateX(-Sa/2);let b=new zt(g,new pe({color:W1,side:Pn}));p.add(b),b.position.y=28;let m=i(74,28.5,206,0,()=>{for(let x=0;x<5;x++){let v=x*2*Sa/5;t(7*Mr(v),0,7*Qh(v),9,.9,16,Hs,0,0,!1,0,v)}},"bounce");function h(x){g.attributes.position.setY(0,-x),g.attributes.position.needsUpdate=!0,g.computeVertexNormals(),m.position.y=28.5-x*.65}return{spring:h,scatter:u,cut(x,v){o.visible=x,a.visible=v}}}var Ei=Bt.smootherstep,Y1=Bt.lerp,Hi=Math.PI;function Z1(i,t,e){let{room:n,cut:s,scatter:r,spring:o}=i.furnish(q1,624,288,0),a=en(!1),l=new tn(a),c={};n.add(a),a.scale.setScalar(1.46);for(let W of a.children)W.isMesh&&W.name!=="Xihe"&&(W.visible=!1);a.getObjectByName("SleepFace").visible=!1;for(let W of a.animations){let U=c[W.name]=l.clipAction(W);U.play(),U.weight=0,U.paused=!0}let f=new zt(new Ee(68,40),new he({map:t,transparent:!0,depthWrite:!1,color:4727866,opacity:.42}));f.rotation.x=-Hi/2,n.add(f);let d=["L","R"].map(W=>{let U=a.getObjectByName("Foot_"+W),$=new ie;U.add($);function at(lt,pt,Ct,Tt,rt,xt){let gt=new zt(new xe(lt,pt,Ct),new pe({color:xt}));gt.position.set(0,Tt,rt),$.add(gt)}return at(4.5,3.2,6.8,-1.18,.7,16774894),at(4.6,.72,2,-2.47,2.5,8703177),at(4.6,.72,1.6,-2.47,-1.6,8703177),$.visible=!1,$}),u=new zt(new xe(28,1.2,18),new pe({color:16765345}));u.position.set(70,2.6,118),n.add(u);let p=[],g=0,b=-1/0,m=!1,h={slide:["approach","off","run","stairs","sit","slide","splash","float","out","on"],pool:["approach","off","run","jump","splash","float","out","on"],bounce:["approach","off","run","mount","bounce","land","on"]},x={approach:[1,"\u8D70\u5230\u6362\u978B\u57AB\u65C1"],off:[1.7,"\u8131\u4E0B\u62D6\u978B\uFF0C\u7A7F\u9632\u6ED1\u889C"],on:[1.7,"\u6362\u56DE\u62D6\u978B"],rest:[5,"\u5750\u4E0B\u6765\u6B47\u4E00\u6B47"],idle:[1/0,"\u70B9\u6ED1\u68AF\u3001\u6D77\u6D0B\u7403\u6C60\u6216\u8E66\u5E8A\uFF0C\u548C\u963F\u6C50\u4E00\u8D77\u73A9"],stairs:[3.5,"\u6CBF\u5F69\u8679\u53F0\u9636\u8D70\u4E0A\u53BB"],sit:[1,"\u8F6C\u8FC7\u8EAB\uFF0C\u5750\u7A33\u5566"],slide:[1.35,"\u6ED1\u5411\u6D77\u6D0B\u7403\u6C60"],run:[.8,"\u51C6\u5907\u597D\u5566"],jump:[1.05,"\u8DF3\u8FDB\u6D77\u6D0B\u7403\u6C60"],splash:[1.15,"\u6251\u901A\uFF01\u5C0F\u7403\u5F39\u5F00\u4E86"],float:[3.5,"\u5728\u5F69\u7403\u91CC\u6253\u4E2A\u6EDA"],out:[1.2,"\u4ECE\u7403\u6C60\u91CC\u8DF3\u51FA\u6765"],mount:[.95,"\u8DF3\u4E0A\u8E66\u5E8A"],bounce:[5,"\u8D8A\u8DF3\u8D8A\u9AD8"],land:[1,"\u8F7B\u8F7B\u843D\u5730"]},v=us(96,78,-.4),y=[96,78,1.65],S=[102,121,.14],E="",C="idle",M=0,_=0,T=!1,w=!1,R=0;function N(W){if(W==="light"){e(!0);return}if(C!=="idle"){W==="stop"&&(T=!0);return}h[W]&&(x.approach[0]=v.approach([102,121,-1.66],75),E=W,_=0,M=0,T=!1,C=h[W][0])}function A(){if(C==="approach"&&(v.stand(102,121,-1.66),x.run[0]=v.approach(E==="slide"?y:S,75)),C==="on"&&m&&!T){C="rest",m=!1,M=0;return}C=h[E][++_]||"idle",M=0,C==="idle"&&(v.stand(102,121,-2.96),E="",T=!1)}function F(W,U){C==="on"&&M===0&&(g=U-b<70?g+1:1,b=U,m=g>=3,m&&(g=0)),C==="rest"&&T&&(M=5),M+=W,(M>=x[C][0]||T&&C==="float")&&A();let $=M/x[C][0],at=Ei($,0,1),lt=E==="slide",pt=96,Ct=3,Tt=78,rt=-.4,xt="Idle",gt=0,ft=0,X=0,tt=0,Q=0,P=j=>4*j*(1-j);C==="idle"&&([pt,Tt,rt]=v.at);let B=C==="off"||C==="on",Z=!["idle","approach","rest","off","on"].includes(C);for(let[j,O]of(a.userData.slippers||[]).entries()){if(!p[j]){let vt=p[j]=O.clone();vt.scale.setScalar(1.46),vt.position.set(64+12*j,7.6,118),vt.rotation.y=1.57,n.add(vt)}let ct=Z||B&&(C==="off"?$:1-$)>(j?.75:.25);d[j].visible=p[j].visible=ct,O.visible=!ct}switch(C){case"approach":xt="Walk",[pt,Tt,rt]=v.sample(at,[102,121,-1.66]);break;case"off":case"on":pt=102,Tt=121,rt=C==="off"?-1.66:-2.96+1.3*at;break;case"rest":pt=102,Tt=121,rt=-1.66,xt=$<.22?"SitDown":$>.78?"StandUp":"Seated";break;case"stairs":{xt="Walk",pt=96+171*(Ei($,0,.13)*.065+Math.max(0,Math.min(.87,$-.065))+.065*Ei($,.87,1)),Tt=78-22*Ei($,0,.21);let O=Bt.clamp((pt-121)/14,0,8);Ct=3+7.5*(Math.floor(O)+Ei(O%1,0,.78)),rt=1.65+.4*Ei($,0,.14)-.48*Ei($,.14,.28)-1.57*Ei($,.86,1);break}case"sit":pt=267,Tt=56+14*at,Ct=63+2*at,rt=0,xt="SitDown";break;case"slide":{xt="Seated",pt=267,Tt=70+140*$**1.65,rt=0;let j=mo.findIndex(O=>O[0]>=Tt);if(j<0)Ct=29-16*((Tt-178)/32)**2;else if(j===0)Ct=65;else{let[O,ct]=mo[j-1],[vt,bt]=mo[j];Ct=2+Y1(ct,bt,(Tt-O)/(vt-O))}Q=-.17*Math.sin(Hi*$),ft=.85*Math.sin(Hi*$),gt=Ei(Tt,176,207);break}case"run":{xt="Walk",[pt,Tt,rt]=v.sample(at,lt?y:S);break}case"jump":case"mount":{let j=C==="jump";pt=102+(j?101:-28)*$,Tt=121+(j?87:85)*$,Ct=3+(j?10:26)*$+P($)*(j?62:47),rt=j?.14+.72*at:-.35,ft=P($),gt=j?Ei($,.78,1):0;break}case"splash":pt=lt?267-55*at:203+9*at,Tt=lt?210+5*at:208+7*at,xt="Seated",Ct=13-7*Math.sin(Hi*$)+3*at,gt=1-.62*at,rt=(lt?0:.86)*(1-at)-.42*at,ft=Math.sin(Hi*$);break;case"float":Tt=215,xt="Seated",X=1.15*Math.sin(Hi*2*$)*Math.sin(Hi*$)**.5,pt=212+18*Math.sin(X),Ct=16+12*(1-Math.cos(X)),gt=.38+.42*Math.sin(Hi*$),ft=.44+.4*Math.sin(Hi*$);break;case"out":pt=212-110*$,Tt=215-94*$,Ct=16-13*$+P($)*63,rt=-.4-2.56*at,gt=.38*(1-Ei($,0,.28)),ft=P($);break;case"bounce":{let j=Math.floor(M),O=M-j;if(T&&O<W&&j>0)return A(),F(0,U);let ct=Math.max(0,(O-.22)/.78);pt=74,Tt=206,rt=-.35,tt=O<.22?9*Math.sin(Hi*O/.22):0,Ct=29-tt+[44,61,78,69,51][j]*P(ct),ft=P(ct),Q=tt*.025,X=.11*Math.sin(j*2)*ft;break}case"land":pt=74+28*$,Tt=206-85*$,Ct=29-26*$+P($)*42,rt=-.35-2.61*at,ft=P($);break}for(let[j,O]of Object.entries(c))O.weight=Y1(O.weight,+(j===xt),W?1-Math.exp(-W*19):1),O.time=C==="rest"&&xt!=="Seated"?($<.22?$:$-.78)/.22*(O.getClip().duration-.001):xt==="SitDown"?$*(O.getClip().duration-.001):M*(xt==="Walk"?2:1)%O.getClip().duration;if(l.update(0),B){let j=Math.sin(2*Hi*$)**2,O=(C==="off"?$:1-$)<.5?"L":"R";a.getObjectByName("Spine").rotation.x=.36*j,a.getObjectByName("Leg_"+O).rotation.x=-.58*j}if(C==="bounce")for(let j of["L","R"]){let O=.48*ft+.038*tt;a.getObjectByName("Leg_"+j).rotation.x=-O,a.getObjectByName("Foot_"+j).rotation.x=O*.7}a.position.set(pt,Ct,Tt),a.rotation.set(Q,rt,X,"YXZ");for(let j of["L","R"]){let O=a.getObjectByName("Arm_"+j);(ft||O.userData.lifted)&&(O.rotation.z=(j==="L"?1:-1)*(.035+1.68*ft)),O.userData.lifted=ft>0}let J=C==="splash"||U%5>4.9?"blink":ft>.2||C==="float"?"happy":"calm";J!==a.userData.face&&(a.expression(J),a.userData.face=J),f.position.set(pt,2.12,Tt),f.material.opacity=.42*(1-Ei(Ct,3,55)),R!==tt&&(o(tt),R=tt),(gt||w)&&r(pt,Tt,gt,U),w=gt>0}let k=[...document.querySelectorAll("[data-play]")];for(let W of k)W.onclick=()=>N(W.dataset.play);function G(){document.documentElement.dataset.socks=String(d.some(W=>W.visible)),document.documentElement.dataset.air=String(Math.round(a.position.y)),document.documentElement.dataset.play=C,document.querySelector("#hint").textContent=T?"\u73A9\u5B8C\u8FD9\u6B21\u5C31\u56DE\u6765":x[C][1]+(C==="bounce"?" \xB7 "+(Math.floor(M)+1)+" / 5":"");for(let W of k){let U=W.dataset.play;if(U==="light"){W.textContent=e()?"\u5F00\u706F":"\u5173\u706F";continue}W.hidden=U==="stop"?C==="idle":C!=="idle",U==="stop"&&(W.disabled=T||!["bounce","float","run","stairs","sit","jump","slide","mount","splash"].includes(C))}}return F(0,0),{enter:v.stand,room:n,fish:a,cut:s,update:F,ui:G,action:N,show(W){a.visible=f.visible=W},leave(){C="idle",E="",T=!1,M=0,F(0,0)},get active(){return C!=="idle"}}}function j1({sub:i,box:t,shade:e,pot:n,star:s,fairy:r,vine:o,glow:a}){let m=i(0,0,288,Math.PI/2,()=>{for(let S=0;S<15;S++)t(6+S*10,72,7,9.7,143,3,S%2?16766106:16767655,.4);t(76,142,10,149,5,7,11955010),r(9,141,18,134,14),t(81,116,16,125,4,21,15247206,1);for(let S of[29,132])t(S,109,12,4,11,9,11955010);n(31,118,17,9,16773582),o(23,118,26,8);for(let S=0;S<3;S++)t(105,121+S*5,16,25-S,5,15,[16746112,16773582,4298894][S],1);t(62,126,16,25,16,15,11958352,2),t(62,132,16,26,3,16,16773582),t(62,126,24,7,4,1,16759623),t(81,99,11,118,7,5,11955010,1);for(let S of[34,64,94,124])t(S,98,16,3,4,10,15247206),t(S,100,21,5,6,4,16759623,1);for(let S of[-1,1])t(34+S*5,85,20,2,26,2,11955010,0,S*.38);t(34,66,20,27,21,11,4298894,2),t(34,70,26,28,12,3,8900289,1),s(34,65,28,4,16759623);for(let S of[-1,1]){t(64+S*4,79+S*5,20+S,8,41,4,16746112,1);for(let E of[62,66])t(64+S*4,E+S*5,22.2+S,8,2,1,16773582)}});i(0,0,288,Math.PI/2,()=>{e(109,25,97,57);for(let S of[78,140])for(let E of[13,39])t(S,12,E,5,24,5,11955010,1);t(109,7,26,65,3,30,15247206),t(109,21,26,73,5,38,11955010,1),t(109,24,26,74,3,39,15247206,1),t(109,28,26,71,6,37,4298894,2),t(109,30,26,71,5,37,8900289,2);for(let S of[81,137])t(S,30,26,3,5.3,37.5,16773582,1)},"shoes");let h=[!0,!1].map(S=>[0,1].map(E=>i(35,9,179,Math.PI/2,()=>{{let C=E?-6:6;t(C,1,0,9,2,14,S?4298894:7618615,1),t(C,3,S?3:0,9,4,S?8:13,S?8900289:11692867,1),t(C,5,S?3:-2,8,S?1:5,S?2:7,S?16773582:8602933,1),t(C,5.8,S?4:2,3,1,2,16759623)}},"shoes"))),x=i(144,0,0,-Math.PI/2,()=>{t(167,106,8,69,50,5,11955010,1),t(167,106,11,65,46,2,16773582),t(167,106,12.3,58,39,1,9819630),t(182,116,13,10,10,1,16759623,1);for(let S=0;S<14;S++){let E=10+8*Math.sin(S*.44)**2;t(141+S*4,87+E/2,13,4.1,E,1,4298894),t(141+S*4,91,14,4.1,8,1,8900289)}t(158,116,14,14,3,1,16773582),t(161,119,14,6,3,1,16773582)});i(144,0,41,-Math.PI/2,()=>{e(165,20,121,47),t(165,27,19,104,49,26,11955010,1);for(let S of[131,165,199]){t(S,27,33,32,44,3,16773582,1);for(let E=0;E<5;E++)t(S-10+E*5,35,35,2,14,1,15649176);t(S,23,36,5,4,4,16759623,1)}t(165,53,20,110,5,32,15247206,1),n(127,56,20,10,4298894,!0),t(164,58,21,29,4,15,11955010,1);for(let S=0;S<3;S++)t(164,61+S*2,22,21,2,11,S===1?16746112:16773582,.3,0,!1,0,S*.17);t(202,58,20,16,5,15,11955010,1),t(202,68,20,13,16,13,16767880,2,0,!0),t(202,77,20,14,3,14,4298894,1),a(202,68,26,16759623,36)},"shoes").scale.set(.88,.76,1),i(121,0,249,0,()=>{e(0,0,39,39),t(0,16,0,24,31,24,4298894,2),t(0,30,0,26,4,26,16773582,1);for(let S of[-1,1])t(S*5,41,0,8,25,10,S>0?16746112:16759623,1,-S*.14),t(S*6,63,0,3,22,3,11955010),t(S*9,74,0,9,3,3,11955010,1),t(S*13,71,0,3,7,3,11955010,1)});let y=i(72,0,288,Math.PI,()=>{t(0,145,12,48,8,7,11955010,1),t(0,144,16,43,5,4,16768917,1,0,!0),s(0,145,19,7,16759623),a(0,144,22,16759623,42)});t(76,1,175,54,1.8,170,4298894,1),t(76,2,175,50,1,166,8900289);for(let S=0;S<10;S++)for(let E of[55,97])t(E,2.6,102+S*16,4,.4,4,16773582,0,0,!1,0,.785);for(let S of[105,241])for(let E=-2;E<=2;E++)t(76+7*E,2.6,S,4,.5,4,16773582,0,0,!1,0,.785);return{pairs:h,cut(S,E,C){m.visible=S,x.visible=E,y.visible=C}}}function J1(i,t,e,n){let{room:s,pairs:r,cut:o}=i.furnish(j1,480,288,0),a=en(!1),l=new tn(a),c={};s.add(a),a.scale.setScalar(1.46);for(let w of a.children)w.isMesh&&w.name!=="Xihe"&&(w.visible=!1);a.getObjectByName("SleepFace").visible=!1;for(let w of a.animations){let R=c[w.name]=l.clipAction(w);R.play(),R.weight=0,R.paused=!0}let f=new zt(new Ee(63,40),new he({map:t,transparent:!0,depthWrite:!1,color:4665402,opacity:.5}));f.rotation.x=-Math.PI/2,s.add(f);let d=va(a),u=e.map(va),p=a.userData.slippers.map(w=>{let R=w.clone();return w.parent.add(R),R.children.forEach((N,A)=>{N.material=N.material.clone(),(A===0||A===2)&&N.material.color.setHex(A===0?7618615:11692867)}),R.children[2].scale.z=1.55,R.children[2].position.z=1,R}),g=us(75,108,1.73),b=[61,179,1.75],m=!0,h="idle",x=0,v=["idle","walk","sit","swap","rise"],y=[1/0,1.55,1.1,2.6,1.1],S=Bt.smootherstep;function E(w){w==="light"?n(!0):w==="shoes"&&h==="idle"&&(y[1]=g.approach(b,72),h="walk",x=0)}function C(w,R){x+=w;let N=v.indexOf(h);x>=y[N]&&(h==="walk"&&g.stand(...b),h==="swap"&&(m=!m),x=0,N=(N+1)%v.length,h=v[N]);let A=x/y[N],F=N===1,k=N===2?A:N===3?1:N===4?1-A:0,G=F?"Walk":["Idle","Walk","SitDown","Seated","StandUp"][N];for(let[Ct,Tt]of Object.entries(c))Tt.weight=Bt.lerp(Tt.weight,+(Ct===G),w?1-Math.exp(-w*24):1),Tt.time=N===2||N===4?A*(Tt.getClip().duration-1e-4):R*(F?1.65:1)%Tt.getClip().duration;l.update(0);let W=S(k,0,1),[U,$,at]=F?g.sample(S(A,0,1),b):g.at;a.position.set(U-18*W,3.2+27*W+6*Math.sin(W*Math.PI),$),a.rotation.y=at,f.position.set(a.position.x,2.95,a.position.z),f.material.opacity=.5*(1-W);let lt=N===3?"happy":R%5>4.87?"blink":"calm";a.userData.face!==lt&&(a.expression(lt),a.userData.face=lt);let pt=m?3:0;if(W){a.getObjectByName("Hem").rotation.x=-1.05*W;for(let Ct of["L","R"])a.getObjectByName("Leg_"+Ct).rotation.x=-1.12*W,a.getObjectByName("Foot_"+Ct).rotation.x=.65*W}if(N===3){let Ct=Math.sin(Math.PI*(A*2%1))**2,Tt=A<.5?"L":"R";a.getObjectByName("Spine").rotation.x=Ct*.25,a.getObjectByName("Leg_"+Tt).rotation.x-=Ct*.32,a.getObjectByName("Arm_"+Tt).rotation.x=-Ct*.85,A>.25&&(pt^=1),A>.75&&(pt^=2)}d(3),p.forEach((Ct,Tt)=>{Ct.visible=!(pt&1<<Tt),a.userData.slippers[Tt].visible=!Ct.visible}),document.documentElement.dataset.streetShoes=String(pt===0),r.forEach((Ct,Tt)=>Ct.forEach((rt,xt)=>rt.visible=+!!(pt&1<<xt)===Tt))}let M=document.querySelector("[data-entry=shoes]"),_=document.querySelector("[data-entry=light]");M.onclick=()=>E("shoes"),_.onclick=()=>E("light");function T(){document.documentElement.dataset.entry=h,document.documentElement.dataset.slippers=String(m),M.textContent=m?"\u8BD5\u7A7F\u7384\u5173\u978B":"\u6362\u62D6\u978B",M.disabled=h!=="idle",_.textContent=n()?"\u5F00\u706F":"\u5173\u706F",document.querySelector("#hint").textContent=[m?"\u5C4B\u91CC\u7A7F\u62D6\u978B \xB7 \u9662\u95E8\u53E6\u5907\u9662\u978B":"\u7384\u5173\u978B\u53EA\u5728\u95E8\u53E3\u8BD5\u7A7F \xB7 \u56DE\u5C4B\u6362\u56DE\u62D6\u978B","\u8D70\u5230\u6362\u978B\u51F3\u65C1","\u5750\u5230\u8F6F\u57AB\u4E0A","\u4E00\u53EA\u811A\uFF0C\u518D\u6362\u53E6\u4E00\u53EA","\u7A7F\u597D\u4E86\uFF0C\u7AD9\u8D77\u6765"][v.indexOf(h)]}return C(0,0),{enter:g.stand,room:s,fish:a,cut:o,update:C,action:E,ui:T,show(w){a.visible=f.visible=w},attach(w){u.push(va(w))},leave(){h="idle",x=0,C(0,0)},resync(){u.forEach(w=>w(3)),C(0,0)},get indoor(){return m},get active(){return h!=="idle"}}}var $1={crown({loft:i,box:t}){i([[65,17,15,-1],[63,24,20,-1],[59,27,23,-1],[55,26,22,-1]],14284530,16776179,7392969,.22),i([[59,27.6,24,0],[55.2,27.8,24,0]],16776179,16776179,14284530,.17),i([[56.5,27.9,24.1],[55.9,28,24.2]],7392969,14284530,14284530,.17);for(let e of[-1,1])t(5*e,62.2,9,11,4,5,16776179,e*14),t(12*e,59,0,5,7,8,16776179,e*12),t(12.3*e,59,4.2,3.6,4.7,.7,7392969,e*12),t(12.3*e,59,4.7,2.4,3.2,.6,16776179,e*12);t(0,61,11,5,4.7,4,16764768),t(0,60.5,13.5,2.6,1,1.3,16750921);for(let e of[-1.3,1.3])t(e,61.7,13,.55,.75,.5,5325654)},body({part:i,loft:t,box:e}){i("Dress",0,26,0),e(0,38,0,7,5,7,16768975),t([[36,12,9],[32,14,10],[23,15,11],[13,18,14],[8,18,14]],16776179,14284530,14284530),t([[36.5,13.5,10],[33,15,11]],14284530,16776179,7392969),t([[34.6,15,11.1],[33.9,15.1,11.2]],7392969,14284530,14284530);for(let n of[9,10.7])t([[n+.7,18.3,14.4],[n,18.3,14.4]],7392969,16776179,14284530);e(3,22,6.36,1.2,20,1.32,14284530,-5),e(4,32,5.94,3.2,3.2,1.3,4562601,45),e(4,32,6.7,1.8,1.8,.6,16764265,45);for(let n of[-1,1])i(n>0?"Arm_L":"Arm_R",n*7,35,0),e(n*8.4,32.5,0,4.5,7.4,4.7,16768975,n*14),e(n*7.85,34.4,0,5.1,4.2,5.6,16776179,n*14),e(n*8.34,32.6,0,5.2,.8,5.7,7392969,n*14),e(n*8.6,31.9,0,5.15,.7,5.65,14284530,n*14),e(n*10.27,25.2,0,3.95,8.5,4.1,16768975,n*14),e(n*9.3,22.3,1.35,1.8,2.4,2.6,16768975,n*14),i(n>0?"Leg_L":"Leg_R",n*3,13,0),e(n*3,8,0,4.2,13,4.3,16768975),e(n*3,2.5,0,4.25,2,4.4,16768975),e(n*3,1.5,0,4.3,2.4,4.5,16768975),e(n*3,1,.96,4.35,2.9,6.25,16768975)}};function K1({sub:i,box:t,shade:e,pot:n,star:s,vine:r,fairy:o,glow:a}){let b=(A,F,k,G,W)=>{t(A,F+W/2,k,6,W,6,G,1),t(A,F+W+1,k,3,3,3,14916165),t(A+1,F+W+3,k,5,1,2,16775401),t(A,F+W*.48,k+3,4,4,.4,16775401)};function m(A){t(A/2,39,9,A,78,1.4,7910072);for(let F=0;F<4;F++)for(let k=0;k<A/16;k++)t(8+k*16,10+F*19,10,15.4,18.4,1.3,[11922399,14285294,13234415][(k*7+F*5)%3],.55);t(A/2,78,10,A,3,3,16775401),t(A/2,75,11,A,1,1,14916165)}let h=i(0,0,0,0,()=>{m(192),o(13,151,12,166,18),t(96,98,13,129,4,16,12153934,1);for(let A of[44,148])t(A,91,10,5,11,8,12153934,1);n(45,100,14,9,16775401,!0),r(150,101,20,7),n(147,100,13,8,16762247),b(66,100,12,16750491,12),b(75,100,13,6867658,16);for(let A=0;A<3;A++)t(115,103+A*6,13,30-A,6,13,[16775401,16750491,16775401][A],2);s(95,119,9,10,16763493,!0),a(95,119,13,16759636,39)}),x=i(0,0,288,Math.PI/2,()=>{m(288),t(121,96,15,73,3,3,14916165,1);for(let A of[87,155])t(A,96,11,4,5,11,12153934);for(let A=0;A<2;A++){let F=105+A*32;t(F,73,17,26,50,5,A?16750491:16775401,1);for(let k of[53,57])t(F,k,19.6,26,1.7,.6,A?16775401:6867658);s(F,68,20,5,14916165)}}),v=i(192,0,0,-Math.PI/2,()=>{m(288),i(21,0,0,0,()=>{t(184,107,9,62,63,6,12153934,3),t(184,107,12,57,58,3,16775401,1),t(184,107,14,53,54,2,9751006);for(let A of[169,177])t(A,117,15.5,3,23,1,14022399,0,-.55);t(184,143,14,48,4,8,14916165),t(184,141,15,44,3,6,16775401,1,0,!0)})});i(192,0,20,-Math.PI/2,()=>{e(185,28,106,57),t(185,25,26,88,48,37,12153934,2);for(let A of[164,206])t(A,26,45,40,40,3,6867658,1),t(A,26,47,34,34,1,9100500),t(A<185?178:192,32,49,4,4,4,14916165,1);t(185,50,27,95,5,48,16768954,1),t(185,56,33,46,8,26,16775401,3),t(185,60,33,39,1,19,10279645,1),t(185,61,17,4,17,4,14916165),t(185,70,22,4,4,13,14916165),b(150,53,31,16750491,12),n(218,53,29,8,16775401,!0)}),n(23,1,38,13,16750491,!0),e(96,57,172,102),i(96,0,57,0,()=>{for(let A of[-55,55])for(let F of[-28,28])t(A,6,F,9,12,9,14916165,2);t(0,11,0,128,8,72,16775401,3);for(let A of[-1,1])t(0,26,A*36,132,32,8,6867658,3),t(A*63,26,0,8,32,74,6867658,3),t(0,43,A*36,139,6,10,16775401,2),t(A*64,43,0,11,6,69,16775401,2),t(0,37,A*40,128,2,1,16775401),t(A*67,37,0,1,2,72,16775401),t(A*14,24,40.5,3,3,1,16775401,0,.78);s(0,24,41,8,16767606),t(-42,55,-36,5,22,5,14916165,1),t(-42,66,-27,5,5,21,14916165,1);for(let A of[-52,-32])t(A,49,-36,6,6,6,A===-52?16750491:7986419,1)},"wash");let y=i(54,64,40,0,()=>t(0,-.5,0,4,1,4,7986419)),S=i(96,15,57,0,()=>{t(0,-1,0,120,2,65,7986419);for(let A=0;A<43;A++){let F=3+A*17%9;t(-53+A*37%106,1,17+A*13%11,F,F*.85,F,A%3?16775401:12973823,1.4)}for(let A of[-51,51])for(let F=0;F<6;F++)t(A+F%3,1,-26+F*7,10,6+F%4,9,16775401,2)}),E=i(135,0,58,0,()=>{t(0,4,0,13,9,15,16759598,2),t(0,11,4,11,10,10,16766037,2),t(0,10,10,6,3,4,16742444);for(let A of[-3,3])t(A,12,9,1.6,2,1,4338481)}),C=Array.from({length:16},(A,F)=>i(47+F*19%100,0,51+F*29%31,0,()=>{t(0,0,0,3,3,3,F%2?16775401:11528959,1,0,!0)}));t(96,1,137,93,1.8,59,3245460,1),t(96,2,137,89,1,55,9495001);for(let A of[114,160])for(let F=0;F<11;F++)t(56+F*8,2.6,A,5,.4,5,16775401,0,0,!1,0,.785);for(let A of[26,42])t(A,2,144,12,4,26,16775401,2),t(A,6,139,13,7,13,16750491,2),t(A,9.5,139,5,1,5,16775401);let M=i(0,0,0,0,()=>{t(0,0,0,30,14,6,16775401,2);for(let A of[-11,11])t(A,0,3.1,2,13,1,6867658)}),_=i(161,0,127,-Math.PI/2,()=>{e(0,0,58,52);for(let A of[-1,1]){for(let F of[-1,1])t(A*15,13,F*12,5,26,5,12153934,1);t(0,10,A*12,30,3,3,14128735),t(A*15,10,0,3,3,24,14128735)}t(0,25,0,40,5,35,12153934,2),t(0,28,0,42,4,36,16763790,2),t(0,23,17,10,6,2,15576160,1),s(0,24,19,3,16775401)},"change"),T=i(0,0,0,0,()=>{},"change"),w=i(0,0,0,0,()=>{t(0,3,0,33,6,24,16775401,2),t(0,8,0,31,5,23,10741472,2);for(let A of[-9,9])t(A,8,11.5,2,4,1,16775401);for(let A of[-7,6])t(A,15,0,11,10,21,A<0?16775401:16750491,3),t(A,15,10.5,7,6,1,A<0?6867658:16761279,2),t(A,15,11.2,4,3,1,16775401,1)},"change"),R=[!1,!0].map(A=>i(0,0,0,0,()=>{let F=A?4685533:3160171;t(0,4,0,32,8,23,F,2),t(0,8,0,30,2,23,16775401,1),t(0,12,0,26,7,20,F,2),t(0,13,10,10,6,1,16775401);for(let k of[-1,1])t(4*k,14,11,7,4,2,8041199,0,k*.25);if(A)t(0,18,0,20,6,16,5801178,2),t(0,16,0,21,2,17,16775401);else for(let k=-3;k<=3;k++)t(k*3,17,4-.5*k*k,3.4,4,6,16775401,1)},"change"));T.add(w,...R);let N=Array.from({length:12},(A,F)=>i(0,0,0,0,()=>s(0,0,0,3+F%3,F%2?16775401:16764519,!0)));return{stack:T,linen:w,clothes:R,sparkles:N,cut:(A,F,k)=>{h.visible=A,v.visible=F,x.visible=k},towel:M,animate(A,F,k){S.visible=F>.01,S.position.y=15+23*F,y.visible=k,y.scale.y=64-S.position.y,E.position.y=S.position.y+F*Math.sin(A*3),E.rotation.y=-.51+.15*Math.sin(A*2),C.forEach((G,W)=>{let U=(A*.42+W*.379)%1;G.visible=F>.85,G.position.y=39+U*56,G.scale.setScalar(Math.sin(Math.PI*U)*F),G.rotation.z=A+W})}}}function Q1(i,t,e){let{room:n,cut:s,animate:r,towel:o,stack:a,linen:l,clothes:c,sparkles:f}=i.furnish(K1,192,576,Math.PI),d=en(!1),u=new tn(d),p={};n.add(d),d.scale.setScalar(1.46);for(let G of d.children)G.isMesh&&G.name!=="Xihe"&&(G.visible=!1);d.getObjectByName("SleepFace").visible=!1;for(let G of d.animations){let W=p[G.name]=u.clipAction(G);W.play(),W.weight=0,W.paused=!0}let g=d.getObjectByName("Xihe"),b=en(!1,$1),m=b.getObjectByName("Xihe");m.name="BathWrap",m.bind(g.skeleton,g.bindMatrix),d.add(m);let h=new zt(new Ee(80,43),new he({map:t,transparent:!0,depthWrite:!1,color:3417164,opacity:.45}));h.rotation.x=-Math.PI/2,n.add(h);let x={idle:[1/0,"","\u70B9\u5C0F\u51F3\u6362\u6D74\u5DFE\uFF0C\u6216\u76F4\u63A5\u70B9\u6D74\u7F38\u6CE1\u6FA1"],approach:[1.75,"change","\u8D70\u5230\u5C0F\u51F3\u65C1"],change:[2.1,"ready","\u62FF\u8D77\u6D74\u5DFE\uFF0C\u6362\u4E0B\u8863\u670D"],ready:[1/0,"","\u6D74\u5DFE\u6362\u597D\u4E86 \xB7 \u53EF\u4EE5\u6CE1\u6FA1\u4E86"],fill:[3,"enter","\u6B63\u5728\u653E\u6E29\u6C34"],enter:[1.9,"soak","\u6162\u6162\u8DE8\u8FDB\u6D74\u7F38"],soak:[10,"exit","\u963F\u6C50\u5728\u6CE1\u6CE1\u91CC\u653E\u677E"],exit:[1.9,"dry","\u8D77\u8EAB\uFF0C\u56DE\u5230\u811A\u57AB\u4E0A"],dry:[2.7,"back","\u64E6\u5E72\u6C34\u73E0\uFF0C\u6392\u6389\u6D17\u6FA1\u6C34"],back:[.95,"dress","\u56DE\u5230\u5C0F\u51F3\u65C1"],dress:[2.1,"idle","\u6362\u56DE\u8863\u670D\uFF0C\u6536\u597D\u6D74\u5DFE"]},v=us(84,222,-.36),y=[121,127,1.57],S="idle",E=0,C=!1;function M(G){S=G,E=0}function _(G){G==="light"?e(!0):S==="idle"?(C=G==="wash",x.approach[0]=v.approach(y,74),M("approach")):S==="ready"?M(G==="wash"?"fill":"dress"):S==="soak"&&G==="wash"&&M("exit")}let T=Bt.smootherstep;function w(G,W){E+=G,S==="approach"&&E>=x.approach[0]&&v.stand(...y),E>=x[S][0]&&M(S==="change"&&C?"fill":x[S][1]);let U=E/x[S][0],$=S==="enter"?U:S==="soak"?1:S==="exit"?1-U:0,at=S==="change"||S==="dress",lt=S==="change"?U>=.5:S==="dress"?U<.5:["ready","fill","enter","soak","exit","dry","back"].includes(S);for(let vt of d.userData.slippers||[])vt.visible=!lt&&vt.userData.on;g.visible=!lt,m.visible=lt;let pt=T($,.19,.72),Ct=T($,.7,1),[Tt,rt,xt]=S==="approach"?v.sample(T(U,0,1),y):v.at,gt=S==="idle"||S==="approach"?0:1,ft=S==="fill"?T(U,0,.4):S==="back"?1-T(U,0,1):["enter","soak","exit","dry"].includes(S)?1:0,X=["approach","back"].includes(S)||S==="fill"&&U<.4,tt=S==="dry"&&U<.75,Q=Math.min(U/.75,1);for(let[vt,bt]of Object.entries(p)){let V=vt==="Seated"?Ct:vt===(at?"Cuddle":tt?"TeaTime":X?"Walk":"Idle")?1-Ct:0;bt.weight=Bt.lerp(bt.weight,V,G?1-Math.exp(-G*25):1),bt.time=vt==="Cuddle"?U*5.199:vt==="TeaTime"?Q*4.799:W*(X?2:1)%bt.getClip().duration}u.update(0);let P=gt-ft;d.position.set(94+27*P-10*(1-gt),1.6+gt*1.1+13*pt+48*(T($,0,.32)-T($,.56,.9)),222-88*gt-7*P-78*pt);let B=-.36+1.93*P;gt||(d.position.set(Tt,1.6+1.1*T(222-rt,0,95),rt),B=xt),S==="fill"&&(B=1.57+1.57*T(U,0,.36)),S==="enter"&&(B=3.14-3.5*T($,.46,.94)),at&&(B-=1.56*(T(U,.27,.48)-T(U,.52,.73))),d.rotation.y=B,h.position.set(d.position.x,d.position.z<164?2.86:1.14,d.position.z);let Z=Ct>.8||W%5>4.88?"blink":S==="dry"?"happy":"calm",J=lt?b:d;Z!==J.userData.face&&(J.expression(Z),J.userData.face=Z);let j=at?T(U,.04,.29)-T(U,.71,.96):0,O=at?Math.sin(Math.PI*T(U,.27,.73)):0;l.visible=!lt,c.forEach((vt,bt)=>vt.visible=lt&&bt===+!!d.userData.winter),a.position.set(161+(121+19*Math.sin(B)-161)*j,30+1.5*j,127+19*Math.cos(B)*j),a.rotation.y=-Math.PI/2+(B-Math.PI/2)*j,a.scale.setScalar(1-.38*j-.61*O),f.forEach((vt,bt)=>{if(vt.visible=O>.01,!vt.visible)return;let Mt=bt*2.4+U*5;vt.position.set(121+29*Math.sin(Mt),15+bt*5+10*U,127+29*Math.cos(Mt)),vt.rotation.y=-1.22,vt.scale.setScalar(O)}),o.visible=tt;let ct=T(U,0,.21)-T(U,.56,.75);o.position.set(94-6*ct,34+ct*(4+11*T(Q,.24,.45)*(1-T(Q,.61,.8))+1.5*Math.sin(12*E)),d.position.z+17+ct*2),o.rotation.y=-.36,o.scale.setScalar(.01+.99*ct),r(W,S==="fill"?U:S==="dry"?1-T(U,0,.87):["enter","soak","exit"].includes(S)?1:0,S==="fill")}let R=G=>document.querySelector("[data-bath="+G+"]"),N=R("wash"),A=R("light"),F=R("change");for(let G of["wash","light","change"])R(G).onclick=()=>_(G);function k(){document.documentElement.dataset.wrap=String(m.visible),document.documentElement.dataset.bath=S;let G=S==="fill"?" \xB7 "+Math.round(100*E/3)+"%":S==="soak"?" \xB7 "+Math.ceil(10-E)+" \u79D2":"";document.querySelector("#hint").textContent=x[S][2]+G,F.disabled=S!=="idle"&&S!=="ready",F.textContent=S==="change"||S==="dress"?"\u66F4\u8863\u4E2D":m.visible?"\u6362\u56DE\u8863\u670D":"\u6362\u6D74\u5DFE",N.textContent=S==="soak"?"\u7ED3\u675F\u6CE1\u6FA1":S==="fill"?"\u653E\u6C34\u4E2D":"\u6CE1\u6FA1",N.disabled=F.disabled&&S!=="soak",A.textContent=e()?"\u5F00\u706F":"\u5173\u706F"}return w(0,0),{enter:v.stand,room:n,fish:d,wrapUp(){S==="ready"&&_("change"),S==="soak"&&_("wash")},action:_,cut:s,ui:k,update:w,show(G){d.visible=G,h.visible=G&&d.position.z>112},leave(){M("idle"),w(0,0)},get active(){return S!=="idle"}}}var tg={crown({loft:i,box:t}){i([[62,19,16,-.6],[60,24,20,-.5],[56.4,26.4,23]],10261478,13222399,6773674,.22),i([[56.9,26.7,23.5],[54.7,27,23.8]],16775145,16775145,13222399,.19),i([[65,9,10,-1,6],[63,15,13,-1,3],[61,20,17,-.6,0]],13222399,13222399,10261478,.23),t(10,63,0,9,5,8,10261478,-24),t(14,60,0,5,6,6,16775145,12);for(let e of[-7,1,8])t(e,58.6,10.95,2.4,.8,.45,16775145),t(e,58.6,10.95,.8,2.4,.45,16775145);t(-3.5,56,12.1,2.5,2.5,.7,16763492,45)},body({part:i,loft:t,box:e}){i("Dress",0,26,0),e(0,38,0,7,5,7,16768716),t([[37,12.4,9],[34,14,10],[26,13,9.8],[19,16,11.6]],10261478,13222399,6773674),t([[20,16.2,11.9],[18.7,16.4,12]],16775145,16775145,13222399);for(let n of[-1,1])e(2.65*n,35.4,5,6.4,2.6,1.6,16775145,n*28);e(0,27,5.45,.55,13,.6,13222399);for(let n of[23,27,31])e(0,n,5.9,1.35,1.35,.68,16763492,45);e(4.2,26,5.4,4.7,4.3,1,13222399),e(4.2,28,6,4.8,.85,.6,16775145),e(4.2,26,6,1.6,1.6,.65,16763492,45);for(let n of[-1,1]){i(n>0?"Arm_L":"Arm_R",n*7,35,0);let s=(r,o,a,l)=>e(n*(7.7+(35-r)*.258),r,0,o,a,o+.4,l,n*14.45);s(32.1,5.6,8.6,10261478),s(35.4,5.8,2,13222399),s(32.4,5.74,.7,16775145),s(31.3,5.74,.55,16775145),s(26,5.6,6.8,10261478),s(23.6,5.9,1.9,16775145),s(21.5,3.86,3.3,16768716),i(n>0?"Leg_L":"Leg_R",n*3,13,0),e(n*3,12,0,5.49,17,5.75,13222399),e(n*3,5.4,0,5.6,.8,5.9,10261478),e(n*3,4,0,5.6,1.3,5.9,16775145),e(n*3,1.55,.85,4.95,4.04,6.9,16775145),e(n*3,1.2,3.55,5,2.9,1.8,10261478)}}};var go=9457477,Fn=16300949,Ge=16773596,an=16234842,Sr=15042211,Sp=11373256,xo=7558808,ba=5540546,bp=8510158,wp=16776438;function eg({sub:i,box:t,tex:e,card:n,shade:s,star:r,glow:o,pot:a,books:l,vine:c,fairy:f}){let d=e(210,112,(_,T,w)=>{for(let[R,N]of[[0,"#81659d"],[2,"#ccaac9"],[4,"#fff2ca"],[6,"#a589ca"],[10,"#e5cbec"],[12,"#c7afdf"]]){_.fillStyle=N;for(let A=R;A<w-R;A++){let F=Math.max(0,11-Math.min(A-R,w-R-A));_.fillRect(R+F,A,T-2*(F+R),1)}}for(let R=0;R<5;R++)for(let N=0;N<10;N++){let A=19+18*N+8*(R%2),F=21+17*R;_.fillStyle=(N+R)%2?"#e9d2ea":"#ffefcc",_.fillRect(A-3,F-1,7,2),_.fillRect(A,F-4,1,8)}for(let R=16;R<200;R+=8)for(let N of[8,103])_.fillStyle="#ffeaca",_.fillRect(R,N,4,1)}),u=n(-20,.78,30,156,135,d);u.rotation.x=-Math.PI/2,u.receiveShadow=!0,u.material.alphaTest=.55;for(let _=-95;_<=55;_+=4)t(_,.44,99,2.3,.7,4,Ge);let p,g,b=[];i(-18,0,-33,0,()=>{s(0,0,127,142,.7,1);for(let A of[-35,35])for(let F of[-45,45])t(A,5,F,8,10,8,go,.75),t(A,4,F,8.6,2,8.6,an);t(0,12,0,87,11,105,xo,1.5),t(0,11,0,88,1.8,106,Fn,.75),t(0,18.6,0,84,8,102,Ge,2),t(0,19,0,84.5,1,102.5,16766421,.5),t(0,32,-51,89,54,7,xo,1);for(let A=-5;A<=5;A++){let F=74-.8*A*A;t(A*7.6,F/2,-50,7.7,F,7,xo),t(A*7.6,F/2+4,-46,7.6,F-12,4,Sp,1.1),t(A*7.6,F-1,-48,7.8,2.3,8.8,Fn,.44);for(let k=0;k<2;k++)t(A*7.6,34+(A%2===0?1:0)*7+k*13,-43.88,2.2,2.2,1.15,Ge,.3,.78)}for(let A of[-1,1])t(42*A,33,-50,6,58,9,xo,.9),t(42*A,60,-50,7,5,10,Fn,.46),r(42*A,67,-50,6,an),t(31*A,31,-34,18,18,10,A===-1?Sr:bp,2,.17*A,!1,-.19),r(31*A,31,-28,5,Ge);for(let A=-3;A<=3;A++)t(A*2.8,65-.67*A*A,-42,2.65,10-.5*A*A,3,Math.abs(A)%2?Ge:Fn,.55,-.18*A);t(0,58,-40,5,5,3,an,1.3,.78),t(0,24.4,-20,45,5,29,15777746,1.45),t(0,26.6,-20,42,4.1,26,Ge,1.85);for(let A of[-1,1])t(18*A,28.6,-20,1.45,.42,24,Fn);let _=54,T=44.5;for(let A of[8,10])t(0,A,_+.04,84,.75,.25,Ge);for(let A=-6;A<=6;A++)r(A*6,16,_+.16,1.73,A%2?an:Ge);g=i(0,0,_,0,()=>{for(let A of[-1,1]){for(let F of[8,10])t(A*(T+.04),F-25,-25.5,.25,.75,47,Ge);for(let F=0;F<6;F++)t(33*A,2.36,-5-F*7.5,1,.32,3,Ge),t(33*A,2.38,-5-F*7.5,3,.32,1,Ge)}});let w=new xe(T*2,21.25,51,44,6,26),R=w.attributes.position;for(let A=0;A<R.count;A++){let F=R.getX(A),k=R.getZ(A),G=R.getY(A),W=Math.max(0,Math.abs(F)-T+3),U=Math.max(0,k-22.5),$=1-3/Math.max(3,Math.hypot(W,U)),at=Math.max(W,U)/3;R.setXYZ(A,F-Math.sign(F)*$*W,G-(G>10?2*at**2:0),k-$*U)}let N=new zt(w,new pe({color:10392280,roughness:1,flatShading:!0}));N.receiveShadow=!0,N.position.set(0,-8.375,-25.5),g.add(N);for(let A of g.children)A.userData.flat=A.geometry.attributes.position.array.slice();for(let A=-6;A<=6;A++)b.push(i(A*5.9,0,0,0,()=>{t(0,0,0,6.55,4.8,9.4,15655930,.54),t(0,2.4,3,6.6,.8,1.2,an)}));p=i(0,0,0,0,()=>{for(let A of[-1,1])t(A*12,.25,-4,1,.43,4,Ge),t(A*12,.25,-4,4,.45,1,Ge),t(A*12,.25,4,1,.43,3,an),t(A*12,.25,4,3,.45,1,an);t(-2,.25,0,15,.55,9,ba),t(-2,.28,0,12,.65,11,ba),t(-2,.58,4,12,.5,3,Ge),t(6,.5,0,6,.6,4,ba),t(10,.52,-3,3,.72,6,ba),t(12,.52,-3,4,.72,2,ba),t(-6,.74,0,1.5,.53,1.5,xo),t(-6,.85,1.6,2,.36,.8,Sr)})},"sleep");for(let _ of[-1,1])i(-18+_*63,0,-68,0,()=>{s(0,0,47,41,.6,.23);for(let T of[-11,11])t(T,5,0,4,9,17,go);t(0,16,0,30,22,24,go,.73);for(let T of[11,21])t(0,T,12,27,9,2,Fn,.65),t(0,T,14,5,2.3,2,an,.45);if(t(0,28,0,33,3.3,26,Ge,.6),_===-1)a(-4,30,1,8,Sp,!0),l(4,29.7,3,3,11);else{t(0,31,0,17,3,14,xo,.61),t(0,34,0,10,3,8,an,.5);for(let T=-6;T<=6;T++){let w=Math.sqrt(43-T*T)*1.86,R=Math.min(w,5-Math.sqrt(Math.max(0,35-(T-.85)**2))*1.83);t((R-w)/2,48+T*2,0,w+R,2.07,5,16768385,.28,0,!0)}r(6,50,0,4,16770724,!0),o(-2,48,4,16761446,48,238)}},_===1?"light":"sleep");let m=i(-18,0,-86,0,()=>{t(0,115,0,119,2.6,3,an,.5);for(let _ of[-1,1]){for(let T=0;T<6;T++){let w=_*(44+T*2.4);t(w,90,2+T%2*2.4,3.4,48,3,T%2?14394576:15974106,.55,_*.12),t(w+_*2,48,2+T%2*2.4,3.45,40,3,T%2?14394576:15974106,.48,-_*.25)}t(_*52,68,3,14,4.7,10,Fn,.7),r(_*52,68,9,4,an)}for(let _=-10;_<=10;_++){let T=7+Math.round(7*Math.abs(Math.sin(_*.46)));t(_*5,115-T*.5,2,5.2,T,5,14657236),t(_*5,115-T,3,5.25,1.7,5.8,Ge)}f(-47,103,8,94,11);for(let _=-2;_<=2;_++){let T=_%2?8:16;t(15*_,97-T/2,6,.48,T,1,Fn),r(15*_,97-T,6,3.2,16767608,!0)}});i(70,0,-13,-Math.PI/2,()=>{s(0,0,102,54,.57,1),t(0,49,0,76,92,30,go,1.7),t(0,95,0,81,6,34,Fn,1),t(0,5,0,78,7,33,Fn,.6);for(let _ of[-1,1]){let T=18.4*_;t(T,52,15,35,81,3,Ge,1.4),t(T,57,17,29,63,2,11841759,.9),t(T,57,18,25,59,1,14603514,.67),t(T,18,17,29,9,2,Fn,.7),t(T,18,19,6,2,2,an),t(7*_,49,20,4,5,4,an,1),r(T,72,19,6,_>0?Sr:ba),t(32*_,99,0,6,5,6,an,.76,.78)}a(-21,98,1,8,bp),c(-21,101,18,8),t(9,104,0,23,12,16,Sr,.8),t(9,110,0,25,3,18,Ge,.7),t(9,104,9,4,13,1,Fn)},"dress").scale.x=.93,i(-97,0,87,0,()=>a(0,0,0,13,Fn,!0));let h=i(-112,0,-42,Math.PI/2,()=>f(-43,115,0,88,11)),x=i(26,0,-88,0,()=>{f(13,112,3,42,6),c(46,109,10,9)}),v,y=[];i(-97,0,29,Math.PI/2,()=>{s(0,0,100,58,.49,.16);for(let _ of[-1,1])t(_*28,6,0,6,12,22,go,.44);t(0,21,0,70,24,31,go,1),t(0,33,0,74,4,34,Fn,.61);for(let _ of[-1,1]){t(_*23,21,16,20,19,2,xo);for(let T=-3;T<=3;T++)t(_*23+T*2.7,21,17,1.1,18,1.65,Fn)}l(-10,11,14,7,15),t(-5,38,0,39,6,28,Sr,1),t(-5,42,0,37,2,26,Ge,.43),t(-5,55,-16,39,25,3,Sr,.7,0,!1,-.17),t(-5,55,-14,34,20,1,Fn,.5,0,!1,-.17),r(-5,56,-12,6,Ge),v=i(-9,44,0,0,()=>{for(let _=-5;_<=5;_++)t(0,0,_*2,2*Math.sqrt(34-_*_)*1.9,1.6,2.1,3155017);t(0,1,0,7,.8,7,Sr,.42),t(0,2,0,1.6,2,1.6,an),t(5,1,4,2,.5,3,Sp)}),t(9,46,-5,3,5,4,go),t(6,49,1,2,2,15,an,0,0,!1,0,-.48),a(25,35,0,8,bp,!0);for(let _=0;_<3;_++)y.push(i(0,0,0,0,()=>{let T=[Sr,16767342,Ge][_];t(0,0,0,4,3,2,T,.4,0,!0),t(1.5,3,0,1.3,7,1,T,0,0,!0),t(3,6,0,4,1.5,1,T,0,0,!0)}))},"music");let S=i(-18,28,10,0,()=>{t(0,1.5,0,21,3,14,9339853,1),t(0,3.3,0,21,1,14,Ge,.45),t(0,5.5,0,20,3.5,13,13222399,1);for(let _ of[-1,1])t(_*6,7.8,0,4,2,12,10261478,.6);t(0,7.6,0,2,.9,2,an,0,0,!1,0,.785)},"sleep"),E=[!1,!0].map(_=>i(-52,27.5,14,0,()=>{let T=_?5467563:2501977,w=_?9:6;t(0,1.4,0,16,2.8,11,2239058,.6),t(0,3,0,16,.6,11,Ge,.22),t(0,(w+3)/2,0,16,w-3,11,T,.7),t(0,w+.2,1,7,.6,8,_?10206701:wp,.25);for(let R of[-1,1])t(R*5.6,w+.5,0,4,1.6,10,T,.5),t(R*5.6,w+.6,3.5,4.2,1.8,1.6,_?wp:an,.25),t(R*2.5,w+1,-3,5,_?3:1.4,3,_?wp:4280719,.5,.18*R);t(0,w+1.6,-2.8,2,1,2,an,.2)},"sleep")),C=Array.from({length:10},(_,T)=>i(0,0,0,0,()=>r(0,0,0,T%3+1.8,T%2?Ge:an,!0))),M=-1;return{folded:S,clothes:E,glints:C,cut(_,T){m.visible=x.visible=_,h.visible=T},animate(_,T,w){let R=Bt.smootherstep(T,.67,.99),N=24.1*R+Math.sin(_*1.18)*.31*R,A=19+35*R,F=k=>1-Bt.smoothstep(Math.abs(k),13,39);if(g.position.y=25,g.scale.z=A/51,N!==M)for(let k of g.children){let G=k.geometry.attributes.position,W=k.userData.flat;for(let U=0;U<G.count;U++){let $=W[3*U],at=W[3*U+2]+k.position.z,lt=Bt.smoothstep(-at,0,23),pt=Bt.smoothstep(W[3*U+1]+k.position.y,-3,2);G.setY(U,W[3*U+1]+N*F($)*lt*pt)}G.needsUpdate=!0,k.geometry.computeVertexNormals(),k.geometry.computeBoundingSphere()}M=N;for(let k of b){let G=k.position.x;k.position.y=26.5+(N-1.25*R)*F(G),k.position.z=54-A+1+4.75*R,k.rotation.z=Math.atan((N-1.25*R)*(F(G+3)-F(G-3))/6),k.scale.x=1/Math.cos(k.rotation.z)}p.position.set(0,27.42+N,54-A*.54),v.rotation.y=w?_*2:0,y.forEach((k,G)=>{let W=(_*.45+G/3)%1;k.visible=w,k.position.set(-10+Math.sin(W*6.28)*10,53+W*27,11),k.scale.setScalar(Math.sin(W*Math.PI)),k.rotation.z=Math.cos(W*6)*.29})}}}var ds,Kc,ng,br=0;function Tp(i){if(!i)return clearInterval(ng),ds&&Kc.gain.setTargetAtTime(0,ds.currentTime,.055),!1;try{let s=function(o,a,l){let c=ds.createOscillator(),f=ds.createGain();c.frequency.value=440*2**((o-69)/12),f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(l,a+.02),f.gain.exponentialRampToValueAtTime(2e-4,a+1.85),c.connect(f),f.connect(Kc),c.start(a),c.stop(a+1.86)},r=function(){let o=ds.currentTime;for(n<o&&(n=o);n<o+.24;)t[br]&&s(t[br],n,.56),br%6===0&&s(e[br/6],n,.64),br%6===3&&s(e[Math.floor(br/6)]+7,n,.31),n+=.365,br=(br+1)%t.length};ds??=new AudioContext,ds.resume(),Kc=ds.createGain(),Kc.gain.value=.075,Kc.connect(ds.destination);let t=[76,79,83,81,79,76,74,76,79,71,null,74,72,76,79,83,86,84,83,79,76,74,null,71,69,72,76,79,81,79,78,74,71,67,null,69,72,74,76,79,76,74,71,74,67,72,null,null],e=[48,55,53,52,50,55,53,48],n=ds.currentTime+.04;return r(),ng=setInterval(r,130),!0}catch{return!1}}var FM=i=>document.querySelector(i),ps=Bt.smootherstep;function ig(i,t,e,n,s,r,o=()=>!1){let{room:a,animate:l,cut:c,folded:f,clothes:d,glints:u}=i.furnish(eg,164,130,0),p=1.46/1.09;a.scale.setScalar(p);let g=en(!1),b=new tn(g),m={};a.add(g),g.scale.setScalar(1.09),g.userData.action="wave";for(let ft of g.children)ft.isMesh&&ft.name!=="Xihe"&&(ft.visible=!1);g.getObjectByName("SleepFace").visible=!1;for(let ft of g.animations){let X=m[ft.name]=b.clipAction(ft);X.play(),X.weight=0,X.paused=!0}let h=new zt(new Ee(61,35),new he({map:t,transparent:!0,depthWrite:!1,color:3417164,opacity:.5}));h.rotation.x=-Math.PI/2,a.add(h);let x=[g,...e].map(ft=>{let X=ft.getObjectByName("Xihe"),tt=B=>{let Z=B.getObjectByName("Xihe");return[Z.geometry,Z.material,B.expression]},Q=tt(ft),P;return B=>{B&&!P&&(P=tt(en(!0))),ft.userData.winter=B,[X.geometry,X.material,ft.expression]=B?P:Q,ft.expression("calm"),ft.userData.mood=ft.userData.face=null}});r(g);let v=g.getObjectByName("Xihe"),y=en(!1,tg),S=y.getObjectByName("Xihe");S.name="Pajamas",S.bind(v.skeleton,v.bindMatrix),g.add(S);let E=us(-40,68,.28),C=[-18,44,Math.PI],M=1,_="Idle",T=0,w=0,R=!1,N=!1,A=!1,F=!1,k=[31,16,Math.PI/2],G=!1,W=!1,U=!1;function $(ft){ft!==N&&(N=ft,x.forEach(X=>X(N)),s())}function at(ft){ft!==G&&(ft&&(W=N),G=ft,$(ft||W))}let lt=()=>["Closet","Outfit","Walk","LieDown","Wake","Sleep","ChangeIn","ChangeOut"].includes(_);function pt(ft){T=0,_=ft}function Ct(ft){if(ft==="music"){R=Tp(!R);return}if(ft==="light"){n(!n());return}if(ft==="dress"&&!lt()&&!G){U=!N,M=E.approach(k,64,E.at[0]<10?[[30,55]]:[]),pt("Closet");return}if(!(ft!=="wave"&&ft!=="sleep")){if(_==="Sleep"){n(A),pt("Wake");return}if(lt()){(_==="Walk"||_==="ChangeIn"||_==="LieDown")&&(F=!0);return}if(ft==="wave"){pt("Wave");return}A=n(),M=E.approach(C,64,E.at[1]<35?[[31,44]]:[]),pt("Walk")}}function Tt(){R&&(R=Tp(!1)),lt()&&(n(A),F=!1,w=0,pt("Idle"),rt(0,0))}function rt(ft,X){T+=ft;let tt=_==="ChangeIn"||_==="ChangeOut",Q=_==="Closet"?"Walk":tt||_==="Outfit"?"Cuddle":_,P=_==="Outfit"?2.1:tt?3.4:Q==="Walk"?M:m[Q].getClip().duration,B=Math.min(T/P,1),Z=Q==="Walk",J=["Idle","Walk","Sleep"].includes(Q);for(let[D,Y]of Object.entries(m))Y.weight=Bt.lerp(Y.weight,+(D===Q),ft?1-Math.exp(-ft*24):1),D===Q&&(Y.time=J?T*(Z?2:1)%Y.getClip().duration:B*(Y.getClip().duration-1e-4));b.update(0),w=_==="Sleep"?1:_==="LieDown"?B:_==="Wake"?1-B:0;let j=ps(w,0,.34),[O,ct,vt]=Z?E.sample(B,_==="Closet"?k:C):E.at;g.position.set(O,1.32+16.18*j+10*Math.sin(Math.PI*j),ct-44*j-33*ps(w,.27,.74)),g.rotation.y=["LieDown","Sleep","Wake"].includes(_)?0:vt;let bt=_==="ChangeIn"?B:_==="ChangeOut"?1-B:0,Mt=tt?bt>=.5:["LieDown","Sleep","Wake"].includes(_);_==="ChangeOut"&&!Mt&&S.visible&&o()&&$(!0),v.visible=!Mt,S.visible=Mt;for(let D of g.userData.slippers||[])D.visible=!Mt&&D.userData.on;if(tt){let D=ps(bt,.22,.53);g.rotation.y=Math.PI*(1-D)-2.35*(ps(bt,.53,.73)-ps(bt,.83,1))}let V=ps(bt,.04,.31),I=ps(bt,.32,.49);f.visible=!Mt,f.position.set(-18+Math.sin(g.rotation.y)*13*V,28-5*V+6*I,10+(34+Math.cos(g.rotation.y)*13)*V),f.scale.setScalar(1-.99*I);let L=tt?ps(bt,.66,.84):1;d.forEach((D,Y)=>{if(D.visible=Mt&&Y===Number(N),!D.visible)return;let K=13*(1-L);D.position.set(-18-34*L+Math.sin(g.rotation.y)*K,22+5.5*L+8*Math.sin(Math.PI*L),44-30*L+Math.cos(g.rotation.y)*K),D.scale.setScalar(tt?ps(bt,.5,.59):1)}),u.forEach((D,Y)=>{let K=Y*2.4+bt*5,nt=Math.sin(Math.PI*ps(bt,.29,.71));D.visible=nt>.01,D.visible&&(D.position.set(-18+23*Math.sin(K),6+Y*5+10*bt,44+22*Math.cos(K)),D.scale.setScalar(nt))}),h.position.set(g.position.x,1.1,g.position.z);let q=w>.58||X%5.2>5.08?"blink":_==="Wave"?"happy":"calm",it=Mt?y:g;q!==it.userData.face&&(it.expression(q),it.userData.face=q),_==="LieDown"&&B>.53&&n(!0),l(X,w,R),_==="Outfit"&&B>=.5&&$(U),B===1&&(_==="Closet"?(E.stand(...k),pt("Outfit")):_==="Outfit"?pt("Idle"):Z?(E.stand(...C),pt("ChangeIn")):_==="ChangeIn"?pt("LieDown"):_==="ChangeOut"?pt("Idle"):_==="LieDown"?(pt("Sleep"),F&&(F=!1,Ct("sleep"))):_==="Wake"?pt("ChangeOut"):_==="Wave"&&pt("Idle"))}let xt=Object.fromEntries([...document.querySelectorAll("[data-bed]")].map(ft=>[ft.dataset.bed,ft]));for(let[ft,X]of Object.entries(xt))X.onclick=()=>Ct(ft);function gt(){let ft={Closet:"\u8D70\u5230\u8863\u67DC\u524D",Outfit:"\u6362\u597D\u8863\u670D\uFF0C\u6536\u8D77\u539F\u6765\u7684\u90A3\u5957",Idle:"\u70B9\u8D1D\u58F3\u5E8A\u4F11\u606F \xB7 \u70B9\u8863\u67DC\u6362\u88C5",Wave:"\u963F\u6C50\u5411\u4F60\u6325\u6325\u624B",Walk:"\u8D70\u5230\u5E8A\u8FB9\u62FF\u7761\u8863",ChangeIn:T>2?"\u628A\u6362\u4E0B\u7684\u8863\u670D\u53E0\u5728\u5E8A\u5C3E":"\u6362\u4E0A\u661F\u661F\u7761\u8863",ChangeOut:N||o()?"\u7A7F\u4E0A\u51AC\u88C5\uFF0C\u53E0\u597D\u7761\u8863":"\u6362\u56DE\u5E38\u670D\uFF0C\u53E0\u597D\u7761\u8863",LieDown:"\u8EBA\u4E0B\u6765\uFF0C\u76D6\u597D\u88AB\u5B50",Sleep:"\u963F\u6C50\u7761\u7740\u4E86 \xB7 \u70B9\u5E8A\u6216\u963F\u6C50\u53EB\u9192\u5979",Wake:"\u6380\u5F00\u88AB\u5B50\uFF0C\u8D77\u5E8A\u5566"};FM("#hint").textContent=ft[_],xt.sleep.textContent=_==="Sleep"?"\u8D77\u5E8A":"\u7761\u89C9",xt.wave.disabled=lt(),xt.dress.disabled=lt()||G,xt.sleep.disabled=lt()&&_!=="Sleep",xt.dress.textContent=G?"\u96EA\u5929\u51AC\u88C5":N?"\u6362\u5E38\u670D":"\u6362\u51AC\u88C5",xt.music.textContent=R?"\u505C\u5531\u7247":"\u653E\u5531\u7247",xt.light.textContent=n()?"\u5F00\u706F":"\u5173\u706F",document.documentElement.dataset.folded=d[1].visible?"winter":d[0].visible?"day":f.visible?"pajamas":"none",document.documentElement.dataset.outfit=S.visible?"pajamas":N?"winter":"day",document.documentElement.dataset.bed=_}return rt(0,0),{enter:E.stand,get sleeping(){return _==="Sleep"},get wearingCoat(){return G},get everyday(){return G?W:N},dress:$,weatherDress:at,room:a,fish:g,get inAction(){return _!=="Idle"},wake(){["Walk","ChangeIn","LieDown","Sleep"].includes(_)&&Ct("sleep")},cut:c,action:Ct,ui:gt,leave:Tt,show(ft){g.visible=ft,h.visible=ft&&w<.1},update:rt,get active(){return R||lt()}}}function sg(){let i=[];function t(e,n){let r=Math.round(86*n),o=e==="south";function a(){let g=document.createElement("canvas");return g.width=r,g.height=86,g}let l=a(),c=l.getContext("2d"),f=new Is(l);f.colorSpace=qe,f.magFilter=Je;function d(g,b){let m=a(),h=a(),x=m.getContext("2d"),v=o?381:569,y=()=>(v=v*16807%2147483647)/2147483647;function S(_,T,w,R,N){x.fillStyle=N,x.fillRect(Math.round(_),Math.round(T),Math.round(w),Math.round(R))}function E(_,T,w,R,N){for(let A=-R;A<=R;A++){let F=Math.round(w*Math.sqrt(1-(A/(R+.4))**2));S(_-F,T+A,F*2+1,1,N)}}let C=x.createLinearGradient(0,0,0,54);if(C.addColorStop(0,g?"#171d55":"#52b5f5"),C.addColorStop(.65,g?"#5657a0":"#a2e5ff"),C.addColorStop(1,g?"#ef9aa4":"#fff5ca"),S(0,0,r,86,C),g)for(let _=0;_<r/4;_++){let T=y()*r,w=y()*39;S(T,w,1,1,"#fff6db"),_%11===0&&(S(T-1,w,3,1,"#ffe1a5"),S(T,w-1,1,3,"#fff5ce"))}if(g&&!o||!g&&o){let _=r*(o?.36:.68);E(_,21,13,13,"#fff7ba30"),E(_,21,10,10,"#fff5b758"),E(_,21,8,8,g?"#fff8d6":"#fff5a6"),g&&E(_+3,18,6,6,"#343875")}x=h.getContext("2d"),v=o?367:799;for(let _=0;_<3;_++)for(let T=0;T<r;T+=2){let w=40+_*8+Math.sin(T/22+_*5+v)*6+Math.sin(T/9+_)*2;S(T,w,2,86,(g?["#565287","#323b72","#223957"]:["#94c6d6","#6eafa4","#478678"])[_])}for(let _=0;_<r;_+=4){let T=48+y()*10;for(let w=0;w<4;w++)S(_-w,T+w*2,2+w*2,5,g?"#24355b":"#36796a")}for(let _=0;_<r;_+=2){let T=58+3*Math.sin(_/27);S(_,T,2,35,b?g?"#8499bd":"#fbfaff":g?"#314b60":"#bddd71"),S(_,T+8,2,30,b?g?"#677fab":"#dceefb":g?"#23475a":"#88c75e")}if(!o)for(let[_,T,w]of[[.32*r,50,"#d76d50"],[.74*r,55,"#b85545"]]){S(_-8,T,16,10,g?"#9d7292":"#fff1bf"),S(_+4,T-10,3,9,"#8e5746");for(let R=0;R<8;R++)S(_-3-R,T-7+R,7+R*2,1,g?"#653951":w);for(let R of[-5,2])S(_+R,T+3,4,5,g?"#ffda75":"#42788b")}for(let _=0;_<25;_++){let T=r*(o?.53:.43)+Math.sin(_/8)*10;S(T-2-_*.4,61+_,4+_*.88,1,g?"#776680":"#f8d78e")}function M(_,T,w,R){let N=b?["#437987","#96b2c6","#edfaff"]:g?["#172946","#24405e","#35617c"]:R?["#ce7980","#fb9c9a","#ffd1bc"]:["#367656","#62aa4d","#a3d855"];S(_-2,T,5,26,g?"#24233e":"#885130");for(let[A,F]of[[0,0],[-.65,.13],[.63,.1],[.08,-.54]])for(let k=0;k<3;k++)E(_+A*w,T+F*w-k*3,Math.round(w*(.72-.08*k)),Math.round(w*(.65-.09*k)),N[k])}M(9,42,19,o),M(r-12,43,18,!o),o||(M(r*.19,54,11,!1),M(r*.82,50,12,!1));for(let _=2;_<r;_+=8){if(Math.abs(_-r*(o?.59:.49))<15)continue;let T=g?"#7894a2":"#fff0d2";S(_,65,3,13,T),S(_+1,64,1,1,T),S(_,69,9,2,T)}for(let _=0;_<(b?0:r);_++){let T=y()*r,w=74+y()*13;Math.abs(T-r*(o?.57:.47))<13||(S(T,w,2,6,g?"#163e43":"#429553"),_%3===0&&S(T-1,w-1,3,3,g?"#a790ad":["#ffd24c","#fff6d9","#ff9183"][_%5%3]))}return{sky:m,land:h}}let u=[d(!1),d(!0),d(!1,!0),d(!0,!0)],p="";return i.push(({night:g,wind:b,weather:m})=>{let h=m==="snow",x=m==="rain",v=m==="clear",y=Math.floor(b*(v?1.45:4)),S=[g,m,x||h?Math.floor(b*20):y].join("/");if(S===p)return;p=S;let{sky:E,land:C}=u[Number(g)+(h?2:0)];if(c.drawImage(E,0,0),!v){let M=c.createLinearGradient(0,0,0,60);M.addColorStop(0,g?"#222744":x?"#536e8a":h?"#95afd3":"#87aec9"),M.addColorStop(1,g?"#5d6583":x?"#b0c8da":"#eef8fa"),c.fillStyle=M,c.fillRect(0,0,r,86)}for(let M=0;M<Math.ceil(r/80)+1;M++){let _=(y+85*M+17)%(r+80)-40,T=12+M*13%22;c.fillStyle=g?"#858bc544":x?"#b3c8dd88":"#fffef5e8";for(let[w,R,N,A]of[[0,0,40,3],[6,-4,27,4],[13,-8,12,4],[-8,2,7,1]])c.fillRect(_+w,T+R,N,A)}if(c.drawImage(C,0,0),v||(c.fillStyle=x?"#24477661":h?"#b6cbed34":"#6277aa31",c.fillRect(0,0,r,86)),x||h)for(let M=0;M<r*.46;M++){let _=b*(x?100:12)*(1+M%7*.08),T=(M*47.7+_)%93-7,w=(M*63.33+r+(x?-T*.21:5*Math.sin(M+_*.13)))%r;c.fillStyle=x?"#d6efffbb":"#fffffff0",c.fillRect(Math.floor(w),Math.floor(T),h&&M%3===0?2:1,x?3:1),x?c.fillRect(Math.floor(w)-1,Math.floor(T)+3,1,2):M%3===0&&c.fillRect(Math.floor(w),Math.floor(T)+1,2,1)}f.needsUpdate=!0}),f}return{windowView:t,update(e){for(let n of i)n(e)}}}function rg(i){let t=new Bi(new xe,new he({transparent:!0,depthWrite:!1}),1950);t.frustumCulled=!1,i.add(t);let e=new Oe,n=r=>r-Math.floor(r),s=Array.from({length:t.count},(r,o)=>[1,2,3,4].map(a=>n(Math.sin((o+1)*a*48.315+a)*48392.23)));return(r,o,a,l)=>{let c=r==="rain";if(t.visible=a&&(c||r==="snow"),!!t.visible){t.material.color.setHex(c?12510975:16777215),t.material.opacity=c?.68:.96;for(let f=0;f<t.count;f++){let[d,u,p,g]=s[f],b=o*(c?260:28)*(1+.46*g),m=291-(b+290*p)%290;f%3?e.position.set(12+d*1416,m,584+u*440):e.position.set(980+d*(fo-38)+(c?.09*m:10*Math.sin(f+b*.04)),m,6+u*564);let h=1.35+f%3*.7;e.scale.set(c?.92:h,c?11:h,c?.92:h),(Math.abs(e.position.x-960-Un.x)<130&&Math.abs(e.position.z-Un.z)<120&&m<202||Yc(e.position.x-960,m,e.position.z)||c&&l&&m<l.y+103&&Math.hypot(e.position.x-960-l.x,e.position.z-l.z)<46)&&e.scale.setScalar(0),e.rotation.z=c?-.09:b*.01+f,e.updateMatrix(),t.setMatrixAt(f,e.matrix)}t.instanceMatrix.needsUpdate=!0}}}var Qc=new H;function Ci(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qc.copy(t),Qc[n]=0,Qc.normalize();let c=.5*o/(o+a),f=1-Qc.angleTo(i)/l;return Math.sign(Qc[e])===1?f*c:a/(o+a)+c+c*(1-f)}var eu=class i extends xe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,f=new H(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,b=new H,m=.5/o;for(let h=0,x=0;h<d.length;h+=3,x+=2)switch(l.fromArray(d,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[h+0]=f.x*Math.sign(l.x)+c.x*r,d[h+1]=f.y*Math.sign(l.y)+c.y*r,d[h+2]=f.z*Math.sign(l.z)+c.z*r,u[h+0]=c.x,u[h+1]=c.y,u[h+2]=c.z,Math.floor(h/g)){case 0:b.set(1,0,0),p[x+0]=Ci(b,c,"z","y",r,n),p[x+1]=1-Ci(b,c,"y","z",r,e);break;case 1:b.set(-1,0,0),p[x+0]=1-Ci(b,c,"z","y",r,n),p[x+1]=1-Ci(b,c,"y","z",r,e);break;case 2:b.set(0,1,0),p[x+0]=1-Ci(b,c,"x","z",r,t),p[x+1]=Ci(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),p[x+0]=1-Ci(b,c,"x","z",r,t),p[x+1]=1-Ci(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),p[x+0]=1-Ci(b,c,"x","y",r,t),p[x+1]=1-Ci(b,c,"y","x",r,e);break;case 5:b.set(0,0,-1),p[x+0]=Ci(b,c,"x","y",r,t),p[x+1]=1-Ci(b,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function og(i){let t,e,n,s=new ie;i.add(s);let r=1925,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=L=>L[Math.floor(o()*L.length)],l=12444410,c=16773836,f=16775402,d=10443584,u=7488308,p=15376737,g=16764809,b=15369877,m=16742500,h=3439757,x=4630174,v=9559504,y=4495029,S=2704760,E=10060749,C=7758762,M=10741741,_=16760644,T=5088889,w=new pe({vertexColors:!0,roughness:.89}),R=new he({vertexColors:!0}),N=new Map,A=[];R.userData.fixture=!0;let F=s,k=[[],[]];function G(){for(let[L,q]of k.entries()){if(!q.length)continue;let it=dr(q),D=new zt(it,L?R:w);D.castShadow=!L,D.receiveShadow=!L,F.add(D),q.length=0}}function W(L,q,it,D,Y,K){G();let nt=F,ut=new ie;return nt.add(ut),F=ut,ut.position.set(L,q,it),ut.rotation.y=D,K&&(ut.userData.action=K),Y(),G(),F=nt,ut}function U(L,q,it,D,Y,K,nt,ut=0,st=0,mt=!1,St=0,Pt=0){if(![D,Y,K].every(It=>Number.isFinite(It)&&It>0&&It<=1500)||nt==null)throw new Error("Unexpected furniture dimensions "+[L,q,it,D,Y,K,nt].join(","));let At=ut?[D,Y,K,ut].join(","):"plain";N.has(At)||N.set(At,ut?new eu(D,Y,K,1,ut):new xe().toNonIndexed());let Vt=N.get(At).clone();ut||Vt.scale(D,Y,K),st&&Vt.rotateZ(st),St&&Vt.rotateX(St),Pt&&Vt.rotateY(Pt),Vt.translate(L,q,it);let et=new te(nt),Rt=Vt.attributes.position.count,wt=new Float32Array(Rt*3);for(let It=0;It<Rt;It++){let Et=mt?1:1-.12*Bt.clamp((q+.5*Y-Vt.attributes.position.getY(It))/Y,0,1);wt[It*3]=et.r*Et,wt[It*3+1]=et.g*Et,wt[It*3+2]=et.b*Et}Vt.setAttribute("color",new Qe(wt,3)),k[mt?1:0].push(Vt)}function $(L,q,it,D,Y,K,nt=!1){let ut=new zt(new Ee(D,Y),nt?new he({map:K}):new pe({map:K}));return ut.position.set(L,q,it),F.add(ut),ut}function at(L,q,it,D=!0){let Y=document.createElement("canvas");Y.width=L,Y.height=q,it(Y.getContext("2d"),L,q);let K=new Is(Y);return K.colorSpace=qe,D&&(K.magFilter=Je),K}let lt=at(128,128,L=>{let q=L.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,"white"),q.addColorStop(.55,"#ffffff83"),q.addColorStop(1,"#ffffff00"),L.fillStyle=q,L.fillRect(0,0,128,128)},!1);function pt(L,q,it,D,Y=.47,K=1.12){let nt=new zt(new Ee(it,D),new he({map:lt,transparent:!0,color:5318977,depthWrite:!1,opacity:Y}));return nt.rotation.x=-Math.PI/2,nt.position.set(L,K,q),F.add(nt),nt}function Ct(L,q,it,D,Y,K){let nt=new oc(new Qo({map:lt,blending:Rc,color:D,opacity:.46,depthWrite:!1}));if(nt.position.set(L,q,it),nt.scale.set(Y,Y,1),F.add(nt),nt.userData.fixture=!0,K){let ut=new Ac(D,K,Y*2,1.5);ut.position.copy(nt.position),F.add(ut),A.push([ut,K,nt])}}function Tt(L,q,it,D,Y=_,K=!1){U(L,q,it,D*.48,D*2,D*.4,Y,0,0,K),U(L,q,it,D*2,D*.48,D*.4,Y,0,0,K),U(L,q,it,D*1.1,D*1.1,D*.44,Y,0,0,K)}function rt(L,q,it,D,Y=10){let K=0;for(let nt=0;nt<D;nt++){let ut=2+o()*2,st=Y*(.72+.32*o()),mt=a([h,b,m,C,x,p,y,S]);U(L+K,q+st/2,it,ut,st,6,mt,.26),U(L+K,q+st*.76,it+3,ut*.8,.86,.28,g),U(L+K,q+st*.25,it+3,ut*.8,.42,.3,c),K+=ut+.22}}function xt(L,q,it,D,Y,K=!1){U(L,q+D*.43,it,1.09*D,D*.9,1.09*D,Y,.1*D),U(L,q+.87*D,it,D*1.25,.22*D,D*1.25,c,.06*D),U(L,q+.99*D,it,D,.14*D,D,u),U(L,q+.35*D,it+D*.55,D*.76,D*.08,.18,g);for(let nt=0;nt<9;nt++){let ut=nt*2.4,st=D*(.55+.91*o()),mt=Math.cos(ut),St=Math.sin(ut);U(L+mt*D*.51,q+D+st*.45,it+St*D*.42,.35*D,st*1.19,.43*D,a([T,8042577,3311736,10996310]),.06*D,-mt*.72,!1,St*.51),K&&nt%2===0&&(Tt(L+mt*D*.73,q+D+st,it+St*D*.63,D*.27,nt%4===0?b:c),U(L+mt*D*.73,q+D+st,it+St*D*.63+.17*D,.16*D,.17*D,.1*D,_))}}function gt(L,q,it,D){for(let Y=0;Y<D;Y++){let K=L+Math.sin(Y*1.3)*1.65;U(K,q-Y*3,it,1.5,4,1.5,3571048),U(K+(Y%2?2:-2),q-Y*3,it+.5,4.5,3.9,2.2,a([5745016,9355105,4622704]),.3,Y%2?-.55:.55)}}function ft(L,q,it,D,Y){let K=q;for(let nt=0;nt<Y;nt++){let ut=q-8*Math.abs(Math.sin((nt+1)/Y*Math.PI*2)),st=D/Y,mt=L+nt*st;U(mt+st/2,(K+ut)/2,it,Math.hypot(st,ut-K)+.16,.7,.7,u,0,Math.atan2(ut-K,st)),U(mt+st,ut-1.18,it,1.3,2.5,1.3,d),nt%3===1?Tt(mt+st,ut-4.3,it,3.35,16768884,!0):U(mt+st,ut-3,it,2.8,3,2.7,16773035,.4,0,!0),Ct(mt+st,ut-3,it+1,16763242,12),K=ut}}r=1096266248;let X=at(242,125,(L,q,it)=>{L.fillStyle="#377b9d",L.fillRect(0,0,q,it);for(let[D,Y]of[[2,"#ffe3a4"],[4,"#6cacc6"],[7,"#f6f1cd"],[8,"#479eb1"],[13,"#79c7c7"],[15,"#a0dcd7"]])L.fillStyle=Y,L.fillRect(D,D,q-D*2,it-D*2);for(let D=10;D<q-8;D+=10)for(let Y of[10,114])L.fillStyle="#f9e8bd",L.fillRect(D,Y-1,5,2),L.fillRect(D+2,Y-2,1,4);for(let D=0;D<6;D++)for(let Y=0;Y<10;Y++){let K=23+Y*21+(D%2?7:0),nt=22+16*D;L.fillStyle="#c8ede0",L.fillRect(K,nt,8,2),L.fillRect(K+3,nt-3,2,8),L.fillStyle="#74c1c6",L.fillRect(K+10,nt+6,4,2)}});W(685,0,142,0,()=>{U(0,.42,0,206,.83,135,h,.4);let L=$(0,.88,0,206,135,X);L.rotation.x=-Math.PI/2,L.receiveShadow=!0;for(let q=-98;q<=97;q+=4)U(q,.45,68.7,2.6,.54,4,c)}).scale.set(1.24,1,1.38),W(685,0,53,0,()=>{pt(0,0,157,71,.68,.13);for(let L of[-1,1])for(let q of[-1,1])U(52*L,4,17*q,7,8,7,d,.6);U(0,9,0,126,10,49,C,1.6),U(0,10,0,126.6,1.4,49.6,14726383),U(0,27,-19,121,39,11,C,2);for(let L=-1;L<=1;L++){U(L*35,32,-13,34.8,31,10,13084895,2);for(let q of[-1,1])U(L*35+q*8,33,-7.88,2.5,2.5,1.33,16769493,.3,.78);U(L*35,16,6,34.89,7,35,16638421,1.5),U(L*35,15.2,23.51,33,.64,.69,16168628)}for(let L of[-1,1])U(58*L,22,1,13,21,49,E,1.8),U(58*L,32,1,14,5,49,13810924,1.7),U(58*L,19,25.7,7,7,1.1,C,.6,.78),Tt(58*L,19,26.8,2.8,_);U(-34,29,1,21,19,8,b,1.7),U(-34,29,5.3,15,12,1.6,16755884,1),Tt(-34,29,6.7,5,c);for(let L=0;L<5;L++)U(43,20.12-L*.36,5,15.6,1.7,30-L*1.33,8108750,.2);U(43,14.87,24.2,15.8,13.1,2.71,8108750,.5);for(let L=0;L<6;L++)U(36.6+L*2.56,8.12,24.7,1.4,3.8,1.8,c);U(43,12,25.6,16,1,1,f)},"sofa").scale.set(1.8,1.62,1.57);let P=[];W(252,0,24,0,()=>{pt(0,1,113,48,.5,.15),U(0,27,-6,86,52,6,u);for(let L of[3,20,37,55])U(0,L,0,88,3.3,21,d,.45),U(0,L+1,10,87,1.66,2,p);for(let L of[-41,0,41])U(L,28,0,3.1,52,19,d);U(-20,10.65,2,29,12,14,14258259,.6),U(-20,10.65,9.4,9,3,1.2,g),U(-20,10.65,10,5.5,1.3,1.5,u);for(let{id:L,x:q,y:it,color:D}of io)P[L]=W(q,it,5.42,0,()=>{U(0,6,0,1.84,11.6,8,D,.13),U(0,6,4.05,1.8,11.95,.6,D,.12);for(let Y of[1.25,2,9.3,10.75])U(0,Y,4.39,1.73,.32,.11,_);U(0,6,4.4,1.24,L%2?1.7:1.1,.15,c,0,L%2?0:.78)},"read");xt(-27,56.7,0,8.2,h,!0),U(28,64,0,13,14,10,c,.97),U(28,64,5.4,10.3,11.62,.85,y),Tt(28,64,6,3,_),n=W(0,0,0,0,()=>{for(let L=0;L<3;L++){let q=(L-1)*28;if(U(q,92,-6.7,23,25,3,d,.3),U(q,92,-4.86,21,23,1.5,c),U(q,92,-3.99,17,18,.5,[9862081,4033452,16095109][L]),L===0&&Tt(q,92,-3.2,6.4,_),L===1&&(U(q-1,91,-3.2,9,6,1,M),U(q+5,93,-3.2,4,5,1,M),U(q-3,91,-2.5,1,1,1,S)),L===2)for(let it=-2;it<=2;it++)U(q+it*2.3,91,-3.3,1.8,10-Math.abs(it)*1.5,1,c,-.19*it)}ft(-50,119,-2,115,13),gt(45,112,0,12)})},"read").scale.set(1.48,1.28,1.44),W(534,0,48,0,()=>{pt(0,0,44,34,.56,.15),U(0,3,0,19,5,18,d,1),U(0,5.7,0,14,2.7,12,p),U(0,38,0,2.7,68,2.7,p);for(let L=0;L<5;L++)U(0,63+4*L,0,30-L*3.1,4,26-L*2.4,L===0?_:16770979,.44,0,!0);Tt(0,84,0,4.8,_),Ct(0,62,12,16760417,58,286),U(8,57,1,.54,13,.54,d),U(8,50,1,2.6,3.1,2.6,_)},"light").scale.setScalar(1.38);let J=at(96,58,(L,q,it)=>{let D=L.createLinearGradient(0,0,0,it);D.addColorStop(0,"#304776"),D.addColorStop(.49,"#be80a7"),D.addColorStop(.72,"#ffbd88"),D.addColorStop(1,"#406492"),L.fillStyle=D,L.fillRect(0,0,q,it),L.fillStyle="#fff7c6";for(let Y=0;Y<35;Y++)L.fillRect(o()*q,o()*27,1,1);for(let Y=-10;Y<=10;Y++){let K=Math.round(Math.sqrt(105-Y*Y));L.fillRect(63-K,28+Y,2*K,1)}L.fillStyle="#314479",L.fillRect(0,37,q,22);for(let Y=0;Y<115;Y++){let K=o()*q;L.fillStyle=Math.abs(K-58)<12?"#f3acd0":"#638cc0",L.fillRect(K,38+o()*19,o()*10,1)}L.fillStyle="#20395b";for(let Y=0;Y<41;Y++)L.fillRect(Y,Math.round(21+Y*.52),1,23);L.fillStyle="#fff2cd",L.fillRect(20,15,5,17),L.fillRect(19,12,7,4),L.fillStyle="#c34956",L.fillRect(18,11,9,2),L.fillRect(20,20,5,4)});W(753,0,259,Math.PI,()=>{pt(0,0,151,48,.65,.15);for(let L of[-1,1])U(51*L,5,1,6,10,17,u);U(0,17,0,116,21,28,d,.7);for(let L of[-1,1])U(38*L,17,14.2,33,17,2.7,p,.6),U(38*L,17,15.7,26,12,1.2,16763785,.42),U(38*L,17,16.8,4,2.8,2.1,d,.55);U(0,17,14,40,17,1.4,u),rt(-16,9,13,6,13.4),U(10,13.7,15,12,6,6,S,.8),U(13,14,18.3,2,1.2,.8,7995374,0,0,!0),U(0,28.3,0,120,3.5,31,g,.75),e=W(0,0,0,0,()=>{for(let L of[-1,1])U(21*L,32,2,5,6,10,u,0,L*-.25);U(0,53,0,65,39,19,12742001,2.5),U(0,53,8.65,63,37,5,16755091,1.7),U(-4,53,11,50,32,3,u,1),U(-4,53,12.7,48,30,1.1,S,.7);for(let L=0;L<10;L++)U(-21+L*4.55,56,-9.7,1.7,16,1,u,.3);U(0,41,-9.7,18,5,1,g),Tt(0,41,-10.4,2,b),t=$(-4,53,13.36,45,27,J,!0);for(let L of[57,64])U(26,L,11.4,5.3,5.3,2.8,g,.97),U(26,L,13,.86,3.48,.58,d,0,-.42);for(let L=0;L<6;L++)U(26,40+L*2,11.48,6.25,.83,.72,d);for(let L of[-1,1])U(5*L,77,0,1,16,1,u,0,-L*.76)}),xt(47,30,0,9.3,15433852);for(let L=0;L<3;L++)U(-45,31.46+L*2.89,1,16.2,2.8,12,[x,m,E][L],.45);Tt(-45,44,1,5.85,_)},"tv").scale.set(1.45,1.4,1.31),W(688,0,197,0,()=>{pt(0,0,109,69,.48,1.04);for(let L of[-1,1])for(let q of[-1,1])U(26*L,9,14*q,5.7,16.6,5.7,d,.45,L*-.08),U(26.5*L,2.3,14*q,6.3,2.6,6.3,g,.5);U(0,15.3,0,63,4,40,d,1.4),U(0,18,0,70,4,45,p,1.52),U(0,20,0,68,1.37,43,g,.73),U(-14,20.92,0,38,.65,30,h,.35),U(-14,21.3,0,36,.22,28,l);for(let L of[-12,12])U(-14,21.49,L,35,.26,1.13,y);xt(21,20.72,-8,7,6336165,!0);for(let L=0;L<2;L++)U(21,21.8+L*2.15,7,16,2.1,11,L?m:C,.35,0,!1,0,-.16*L);U(21,22.98,13,11,1.03,1,c)},"tea").scale.set(1.43,1.4,1.11);let ct=W(753,0,274,Math.PI,()=>{U(0,116,0,144,5,18,d,.5),U(0,119,0,144,2,19,p,.3),rt(-53,120,0,10,17),xt(47,120,1,11,h,!0),U(7,134,0,25,28,4,u),U(7,134,3,21,24,2,c),Tt(7,134,5,8,b),gt(62,120,7,11),gt(57,120,8,8),ft(-118,158,0,225,18)}),vt=W(613,0,197,0,()=>{U(0,5,0,39,8,36,C,2),U(0,8,0,40,2,36,c,.8),U(0,10,0,39,4,35,E,1.8),U(0,12,0,33,.8,30,14993914,.4);for(let L of[-1,1])for(let q of[-1,1])U(L*18,6,q*16,3,5,3,_,.7)},"cushion"),bt=W(0,0,0,0,()=>{ft(472,161,17,188,12),ft(660,161,17,188,12);for(let L of[477,858])gt(L,159,17,14),gt(L+7,156,17,8);for(let L=0;L<20;L++)U(305+33*L,22,8,32,33,2,8897988),U(305+33*L,24,9.3,27,24,1.4,10738894);U(624,42,8,658,5,5,g,.4);for(let L of[492,840])U(L,92,9,5,86,5,g,.3);U(666,48,9,368,4,13,g,.5),W(910,0,12,0,()=>{U(0,114,0,59,4,17,d,.5),U(0,116,0,60,2,19,p),rt(-20,117,1,7,17),xt(16,117,1,8,E,!0),gt(26,116,6,12),gt(21,115,6,8),Tt(-4,91,0,12,_),U(-4,106,0,1,16,1,u)})}),Mt=W(296,0,0,Math.PI/2,()=>{for(let L of[0,1,2]){let q=-56-L*46;U(q,99,0,37,43,4,d,.5),U(q,99,2,34,39,2,c),U(q,99,3,29,34,1,[b,y,E][L]),L===1?(U(q,99,4,17,10,2,M),U(q+10,104,4,6,5,2,M),U(q-4,100,5,2,2,1,S)):Tt(q,99,4,10,L?_:f)}ft(-192,153,9,188,13),gt(-28,156,8,13),U(-235,149,0,48,16,4,u,.6),Tt(-235,149,3,6,_)});G();function V(L,q,it){t.visible=it;for(let[D,Y,K]of A)D.intensity=Y*(1+q*1.8),K.material.opacity=.35+q*.35}function I(L,q=480,it=576,D=Math.PI){let Y,K=W(q,0,it,D,()=>{Y=L({sub:W,box:U,star:Tt,shade:pt,card:$,tex:at,glow:Ct,pot:xt,vine:gt,fairy:ft,books:rt})});return i.add(K),{room:K,...Y}}return{root:s,north:bt,west:Mt,volumes:P,update:V,furnish:I,cut(L,q,it){e.visible=!L,n.visible=q,ct.visible=it}}}var bn={blue:{name:"\u6D77\u76D0\u84DD",glaze:"#a4d6e7",shade:"#6ba6cb",rim:"#487ca6",motif:"wave"},pink:{name:"\u6A31\u82B1\u7C89",glaze:"#f5c9d7",shade:"#d795b1",rim:"#ab657f",motif:"flower"},ivory:{name:"\u8D1D\u58F3\u767D",glaze:"#fff3db",shade:"#d8c5ac",rim:"#aa8970",motif:"shell"},lilac:{name:"\u96FE\u7D2B",glaze:"#d8c8f3",shade:"#ac94d6",rim:"#8464a9",motif:"stripe"},mint:{name:"\u8584\u8377\u9752",glaze:"#bde9d9",shade:"#83bead",rim:"#4e967f",motif:"dots"},whale:{name:"\u5C0F\u9CB8\u9C7C",glaze:"#e2f2f9",shade:"#a8c5e7",rim:"#4e6caa",motif:"whale"},star:{name:"\u661F\u5149\u91C9",glaze:"#849bdd",shade:"#4f5f9e",rim:"#434984",motif:"star"},gold:{name:"\u67DA\u5B50\u9EC4",glaze:"#ffe1a1",shade:"#deb176",rim:"#b6814e",motif:"sun"}};function ag(){let i={count:0,batch:0,deadline:0,fish:null,owner:null,styles:{fish:"whale",owner:"pink"},cycle:0},t=[["whale","pink"],["star","gold"],["mint","ivory"],["lilac","blue"]];function e(o,a,l){if(i.count||i.deadline||!Number.isInteger(o)||o<1||o>4)return!1;let[c,f]=t[i.cycle++%t.length],d=Object.hasOwn(bn,a.fish)?a.fish:a.owner===c?"blue":c,u=Object.hasOwn(bn,a.owner)?a.owner:d===f?"ivory":f;return i.styles={fish:d,owner:u},i.deadline=l+45e3,i.batch=o,!0}function n(o){return!["fish","owner"].includes(o)||i[o]||!i.count?!1:(i[o]=i.styles[o],i.count--,!0)}function s(o){return!i.deadline||o<i.deadline?!1:(i.deadline=0,i.count=i.batch,i.batch=0,{fish:n("fish"),owner:n("owner")})}function r(o){return!["fish","owner"].includes(o)||!i[o]?!1:(i[o]=null,!0)}return{pot:i,start:e,serve:n,tick:s,eat:r}}function cg(i){let{glaze:t,shade:e,rim:n}=bn[i],s={blue:"M7 11q2-3 4 0t4 0t4 0",pink:"M10 10l6 3m0-3l-6 3m3-4v5",ivory:"M10 10l3 3 3-3m-3 3V9",lilac:"M8 10l2 3m3-3v3m5-3l-2 3",mint:"M9 11h1m3 1h1m3-1h1",whale:"M9 10q1 5 7 1l2-2m-2 2l-1-2",star:"M13 9v5m-3-3h6",gold:"M10 12q3-5 6 0M9 13h8"}[i];return'<svg viewBox="0 0 26 19" width="38" height="27" aria-hidden="true"><path fill="'+n+'" d="M9 14h8v4H9z"/><path fill="'+e+'" d="M2 6h22l-3 7-5 3h-6l-5-3z"/><path fill="'+t+'" d="M2 6h22l-3 6-5 2h-6l-5-2z"/><ellipse fill="#fffcf5" stroke="'+n+'" cx="13" cy="6" rx="11" ry="2.6"/><path stroke="'+(i==="star"?"#fff3ae":n)+'" stroke-width="1.25" fill="none" stroke-linecap="round" d="'+s+'"/></svg>'}var ri=8997174,oi=13006158,ai=16760432,wn=16774357,wa=16776182,Ap=12905215,Wi=6928811,Ta=3373173,_o=10805186,On=16150361,ms=16757666,Aa=16764232,nu=11780554,Ea=3621475,Ca=6586520;function lg({sub:i,box:t,star:e,shade:n,card:s,tex:r,glow:o,pot:a,vine:l,fairy:c}){let f=[],d,u;function p(T,w,R){t(T,w,R,10,1.8,1.6,ri,.32),t(T,w,R+1,9,1.5,2,ai,.38)}function g(T,w,R,N,A=1){t(T,w+5*A,R,8*A,10*A,8*A,N,1),t(T,w+10*A,R,9*A,2*A,9*A,ri,.48),t(T,w+5*A,R+4*A,6*A,4*A,.55,wn,.26),t(T,w+5*A,R+4.4*A,3*A,1*A,.5,oi)}function b(T,w,R,N,A=1){let{rim:F,glaze:k,shade:G}=N;t(T,w+1*A,R,7*A,2*A,7*A,F,.46),t(T,w+2.5*A,R,10*A,2.4*A,10*A,G,.67),t(T,w+4*A,R,13*A,2.25*A,13*A,k,.66),t(T,w+5.4*A,R,14*A,1*A,14*A,F,.3),t(T,w+5.94*A,R,12*A,.35,12*A,wn,.3)}function m(T,w,R,N){t(T,w,R,6,5.8,6,N,1.4),t(T+1,w+3.6,R,1,2,1,ri),t(T+2,w+4.1,R,3.6,1.45,2,6460233,.28,.38)}let h=r(194,94,(T,w,R)=>{T.fillStyle="#da7650",T.fillRect(0,0,w,R),T.fillStyle="#ffe5b4",T.fillRect(2,2,w-4,R-4);for(let N=0;N<9;N++)for(let A=0;A<19;A++)T.fillStyle=["#fff2d5","#ffc093","#ef977d"][A%2+N%2],T.fillRect(2+A*10,2+N*10,10,10);T.strokeStyle="#fff4d3",T.lineWidth=1,T.strokeRect(5,5,w-10,R-10);for(let N=7;N<w-6;N+=10)for(let A of[7,87])T.fillStyle="#fff3be",T.fillRect(N-2,A,5,1),T.fillRect(N,A-2,1,5)}),x=s(100,1,432,151,126,h);x.rotation.x=-Math.PI/2,x.receiveShadow=!0;for(let T=27;T<=174;T+=4)for(let w of[80,208])t(T,.55,w,2.6,.82,5,wn);let v=i(123,0,0,0,()=>{t(0,48,10,171,4,20,ai,.68);for(let T of[-1,1]){t(T*81,91,9,5,92,4,oi),t(T*78,91,11,2,85,4,ai);for(let w=0;w<3;w++)t(T*(75-w*5),102,13,5,62-w*12,4,w%2?wn:ms,.4);a(T*63,50,14,8.4,T===1?Ta:On,!0)}t(0,138,10,177,5,9,ri,.64);for(let T=-8;T<=8;T++)t(T*9.6,128,13,9.58,T%2?17:14,7,T%2?ms:wn,.85);c(-91,154,14,190,18)}),y=i(0,0,0,0,()=>{t(25,94,9,29,30,4,oi,1),t(25,94,11,24,25,2,wn),t(25,99,13,2,10,2,Ea),t(29,94,13,10,2,2,Ea),e(25,94,14,2,On);for(let T=0;T<4;T++)t(25+10*Math.cos(T*1.571),94+10*Math.sin(T*1.571),12.7,2,2,1,ri)}),S={};i(241,0,39,0,()=>{n(0,0,74,62,.55,.2),t(0,58,-21,54,116,6,Ta,1);for(let T of[-25,25])t(T,58,-1,4,116,36,Wi,1);for(let T of[2,76,114])t(0,T,-1,48,4,36,Wi,1);t(0,58,-17,46,108,2,Ap);for(let T of[25,49,94])t(0,T,0,46,2,33,wa,.48);for(let T=0;T<4;T++)g(-16+10*T,50,6,[ms,ai,Wi,On][T]),b(-12+24*(T%2),T<2?78:95,3,T%2?bn.blue:bn.mint);for(let T=0;T<5;T++)m(-16+T*8,30,4,T%2?On:Aa);t(0,13,2,44,17,29,Ap,1),t(0,14,17,22,2,2,wa);for(let[T,w,R]of[["fridge",39,73],["freezer",96,38]]){let N=i(27,w,22,0,()=>{t(-27,0,0,54,R,9,_o,1.8),t(-27,0,-4,50,R-4,2,wa,.72),t(-46,0,6,3,R*.5,3,wn,.65);for(let A of[-1,1])t(-46,A*R*.22,7,4,3,3,oi,.47);if(T==="fridge"){t(-20,12,5,19,23,1,wa,0,-.13),e(-20,22,6,3,On);for(let A=0;A<4;A++)t(-20,17-A*3,5.7,A%2?9:11,.85,.44,Ca,0,-.13)}else e(-13,-4,6,5,Aa),e(-26,4,6,3.7,ms)},T);S[T]={hinge:N,value:0,goal:0}}a(-6,116,4,9,wn,!0),g(11,116,5,On,1.14)},"fridge");function E(T){return S[T]?(S[T].goal=1-S[T].goal,!0):!1}function C(T){for(let w of Object.values(S)){let R=w.goal-w.value;w.value+=Math.sign(R)*Math.min(Math.abs(R),T/.72),w.hinge.rotation.y=Math.PI*.5*w.value**2*(3-2*w.value)}}i(112,0,32,0,()=>{n(0,0,262,56,.54,.19),t(0,17,0,235,33,35,ri,.8);for(let T=-3;T<=3;T++){let w=T*33;if(t(w,17,18,32,29,3,Wi,.77),t(w,17,19.5,28,25,2,_o,.57),T%2===0){for(let R of[9,18])t(w,R,20.6,28,.94,1,Wi);for(let R of[6,14,24])p(w,R,21)}else p(w,24,21)}t(0,33,0,239,5,41,oi,.92),t(0,36,0,241,3,42,wn,.83),t(-66,18,21,35,30,4,Ca,1),t(-66,15,24,31,19,3,Ea,.75),t(-66,15,25.6,25,13,.5,ri),t(-66,17,26,21,1.1,.55,ai);for(let T=-1;T<=1;T++)t(-66+T*10,29,24,4,4,3,wn,.53);t(-66,38.5,0,35,2,29,Ea,.6),t(-66,41,0,22,4,19,Ca,.47),t(-66,46,0,23,10,20,On,1.6),t(-66,52,0,25,2,21,wn,.73),t(-66,54,0,20,2,17,On,.73),t(-66,56,0,6,4,5,ri,.83);for(let T of[-1,1])t(-66+13*T,48,0,5,3,5,ri,.5);t(-14,38,-1,38,1.1,27,nu,.56),t(-14,38.7,-1,34,.7,23,Ca),t(-14,39,-1,29,.55,18,Ap),t(-14,46,-14,3,17,3,nu),t(-14,55,-9,3,3,13,nu),t(-14,52,-3,3,6,3,nu),t(-8,40,-14,3,5,3,Wi),g(16,37.6,-6,ms),g(26,37.6,-6,ai,.86),a(98,37.6,-3,9.5,On,!0);for(let T=0;T<5;T++)t(38,45,-9+T*3,1.5,14,2,oi,0,-.15);t(38,42,0,10,9,11,Wi,.45)}).scale.set(.823,1.13,1.1),i(257,0,167,-Math.PI/2,()=>{n(0,0,112,69,.51,.28),t(0,15,0,105,30,39,ri,.75);for(let T=-1;T<=1;T++)t(T*34,16,20,33,27,3,Wi,1),t(T*34,16,22,29,23,2,_o,1),p(T*34,22,24);t(0,30,1,108,4,43,oi,.84),t(0,33,2,110,3,47,wn,.84),g(-42,34.5,6,ai,1.25),a(43,34.5,-6,8,On,!0)}).scale.x=.73,i(247,34.5,164,-Math.PI/2,()=>{t(0,1,0,29,3,25,Ca,1),t(0,11,0,34,20,28,wa,2.2),t(0,6,0,34.35,2,28.4,ai,.64);for(let T of[-1,1])t(T*18,15,0,5,5,8,oi,.83);t(0,12,14,20,9,2,ms,1),t(0,13,15.3,15,5,1,Ea,.5);for(let T=-2;T<=2;T++)t(2.3*T,13,16,1.4,2.2,.6,_o,0,0,!0);u=i(0,8,15.6,0,()=>t(0,0,0,4,2,1,On,0,0,!0)),t(0,21,0,31,1,25,Ea,.3),t(0,21.5,0,28,1,22,wn),d=i(0,21,-13,0,()=>{t(0,1,13,36,4,30,oi,1),t(0,4,13,34,4,28,ms,1.65),t(0,7,13,14,3,6,wn,.6),t(10,6,9,4,1,4,Ca)});for(let T=0;T<9;T++)f.push(i(0,0,0,0,()=>t(0,0,0,2.5,3,2.5,wa,.33,0,!0)))},"cook").scale.set(1,.85,1);let M=i(270,0,167,-Math.PI/2,()=>{t(0,86,0,103,4,17,oi,.55),t(0,88,0,104,1.7,18,ai);for(let T=0;T<4;T++)g(T*13-13,89,0,[Wi,On,ms,Aa][T],1+.2*(T%2));a(39,89,0,9,Ta),l(42,94,7,9),l(35,91,8,6),t(-34,96,0,17,15,13,ai,.77),t(-34,104,0,19,3,15,ri,.35),e(-34,96,7,4,wn),c(-48,119,5,103,10)});M.scale.x=.74;let _=i(267,0,243,-Math.PI/2,()=>{n(0,0,113,65,.48,1.01),t(0,21,0,88,40,25,Ta,1),t(0,43,0,93,4,31,ai,.6);for(let T=-1;T<=1;T++)t(T*29,21,13,27,36,3,Wi,.76),t(T*29,21,15,23,31,2,_o,.6),p(T*29,31,17);t(0,68,-10,88,52,5,oi);for(let T of[-43,43])t(T,70,0,4,51,26,oi,.48);for(let T of[67,92])t(0,T,0,92,3,27,ai,.47);Object.values(bn).forEach((T,w)=>{let R=w%4*20-30,N=w<4?45:68.6;b(R,N,4,T),b(R,N+4,4,T)}),a(-30,93.5,0,8,wn),l(-37,97,15,7),g(10,94,1,ms),g(24,94,1,Aa,1.3),c(-49,119,0,99,10)},"bowls").scale.x=.71;for(let[T,w]of[[125,392],[75,392],[125,491],[75,491]])i(T,0,w,0,()=>{n(0,0,55,44,.48,1.4);for(let R of[-13,13])for(let N of[-10,10])t(R,9,N,5,16,5,ri,.4);t(0,16,0,39,5,31,oi,1),t(0,19,0,37,4,30,Wi,1),t(0,21,0,35,2,28,_o,.67)},"eat");return i(100,0,442,0,()=>{n(0,0,127,67,.58,1.1);for(let T of[-32,32])for(let w of[-13,13])t(T,12,w,6,22,6,ri,.52),t(T,4,w,6.5,3,6.5,ai);t(0,20,0,82,6,39,oi,1),t(0,24,0,88,4,44,ai,1),t(0,26,0,86,1.1,42,16768926,.55);for(let T of[-1,1]){let w=T*21;t(w,26.85,0,32,.67,27,T<0?Ta:On,.39),t(w,27.25,0,30,.3,25,T<0?_o:ms);for(let R of[-1,1])t(w,27.47,R*10,29,.21,.81,wn);if(T<0)for(let R=0;R<2;R++)t(w+10+R*1.7,28,0,1,1,18,ri)}a(0,26.6,-12,5.9,Ta,!0),b(0,26.55,11,bn.ivory,.82),m(-2,33,11,On),m(3,34,11,Aa)},"eat").scale.set(1.2,1.28,1.17),i(166,42.55,29,0,()=>{b(0,0,0,bn.gold,1.43),m(-4,10,1,On),m(3,10,2,Aa),m(0,12,-2,On)}),{toggle:E,swing:C,doors:S,windowTrim:v,upper:y,shelf:M,pantry:_,update:(T,w,R)=>{u.visible=w,d.rotation.x=-R*1.14;for(let[N,A]of f.entries()){let F=(T*.57+N/9)%1;A.visible=w||R>.35,A.position.set(8+Math.sin(N+F*6)*4,27+F*28,Math.sin(N*1.3)*5),A.scale.setScalar(Math.sin(F*Math.PI)*(1+F*.76))}}}}var{PI:nn,sin:Xi,atan2:fg,cos:Ep}=Math,{lerp:kM,smootherstep:Bn}=Bt,de=(...i)=>new H(...i),tl=i=>document.querySelector(i),el=(i,t,e,n,s)=>Bn(i,t,e)*(1-Bn(i,n,s));function hg(i,t){let e=new ie,n=new ie;e.userData.action=t==="owner"?"owner":"eat",i.add(e),e.add(n);function s(b,m,h,x,v,y=e){let S=new zt(new is(m,h,x,12),new pe({color:v}));return S.position.y=b,y.add(S),S}let r=s(-3.44,4.2,4.2,1.3,16777215),o=s(-1.72,6.9,4.4,2.5,16777215),a=s(.5,7.52,6.9,2.1,16777215),l=s(1.68,7.62,7.55,.55,16777215);s(1.98,7.05,7.05,.18,16776175),n.position.y=2.1,s(1,5.4,6.76,2,16775395,n);for(let b=0;b<32;b++){let m=Math.sqrt(b/32)*5.6,h=s(2.63-.028*m*m,.89,.87,1.3,b%4?16776694:16771782,n);h.position.x=m*Ep(b*2.4),h.position.z=m*Xi(b*2.4),h.scale.z=.77}let c=new ie;e.add(c);let f={whale:["    #","### #"," ### "],blue:[" #  #","# ## "],mint:["# # #"],pink:["  #  "," ### ","  #  "],ivory:["# # #"," ### "],lilac:["# # #","# # #","# # #"],star:["  #  ","#####"," # # "],gold:[" ### ","#   #"]},d=new xe(.85,.86,.5),u=new pe,p="";function g(b){if(p===b)return;p=b;let m=bn[b];for(let[h,x]of[[r,"rim"],[o,"shade"],[a,"glaze"],[l,"rim"]])h.material.color.set(m[x]);c.clear(),u.color.set(b==="star"?16771989:m.rim);for(let h=0;h<4;h++)f[b].forEach((x,v)=>[...x].forEach((y,S)=>{if(y!=="#")return;let E=new zt(d,u),C=h*nn/2+(S-2)*.112;E.position.set(7.25*Xi(C),1.09-.77*v,7.25*Ep(C)),E.rotation.y=C,c.add(E)}))}return{root:e,rice:n,glaze:g}}function ug(i,t){let e=i.furnish(lg),{room:n}=e,s=en(!1),r=1.46,o=new tn(s),a={},l={};s.scale.setScalar(r),n.add(s),s.userData.action="wave",s.traverse(D=>{D.name&&(a[D.name]=D)});for(let D of s.children)D.isMesh&&D.name!=="Xihe"&&(D.visible=!1);for(let D of s.animations){let Y=l[D.name]=o.clipAction(D);Y.play(),Y.weight=0,Y.paused=!0}let c=new zt(new Ee(72,45),new he({map:t,transparent:!0,depthWrite:!1,color:3746896,opacity:.5}));c.rotation.x=-nn/2,n.add(c);let{pot:f,start:d,serve:u,tick:p,eat:g}=ag(),b=!1,m=[],h=null,x=0,v={owner:hg(n,"owner"),fish:hg(n,"fish")},y=new ie,S=new ie;n.add(y),y.add(S);function E(D,Y,K,nt,ut,st,mt){let St=new zt(new xe(nt,ut,st),new pe({color:mt}));St.position.set(0,Y,K),D.add(St)}E(y,0,6,1.9,1.4,18,12085308),E(y,0,15,5.6,1.5,6.3,15245409),E(S,1.7,15,4.8,2.3,5.6,16774877),E(S,3,15,3,1.1,4,16776693);let C=a.Spoon.clone(),M=a.Bite.clone();n.add(C,M);let _={fish:de(125,39.4,433),owner:de(74,39.4,448)},T=de(110,36.4,435),w={q:{}},R=[];for(let D of["Arm_L","Arm_R","Elbow_L","Elbow_R","Head"]){let Y=a[D].quaternion;w.q[D]=Y,R.push([Y,Y.clone()])}let N=de(182,1,191),A=de(210,1,164),F=de(125,22,392),k=de(169,1,380),G=[],W={fish:"auto",owner:"auto"},U=null,$=0,at=-.46,lt="",pt="",Ct=2,Tt=0,rt={fish:!1,owner:!1},xt=Date.now();s.position.copy(N);let gt=(D,Y,K,nt,ut,st)=>G.push({name:D,duration:Y,clip:K,note:nt,frame:ut,done:st});function ft(D,Y){let K,nt;gt("walk",0,"Walk",Y,ut=>{if(!K){let{x:Pt,z:At}=s.position;K=us(Pt,At,at);let Vt=[];At<340&&D.z>=340&&Vt.push([100,232],[91,340],[D.x,354]),At>=340&&D.z<340&&Vt.push([Pt,354],[91,340],[100,232]);let[et,Rt]=Vt.at(-1)||[Pt,At];nt=[D.x,D.z,fg(D.x-et,D.z-Rt)],U.duration=K.approach(nt,76,Vt)}let[st,mt,St]=K.sample(ut,nt);s.position.set(st,1,mt),at=St})}function X(D,Y){let K;gt("turn",.43,"Idle",Y,nt=>{K??=at,at=K+fg(Xi(D-K),Ep(D-K))*Bn(nt,0,1)})}function tt(){for(let D of Object.values(e.doors))D.goal=0;return Object.values(e.doors).every(D=>D.value===0)}function Q(D,Y=!1){let K=D==="owner";K?(ft(de(30,1,448),"\u8D70\u5230\u4E3B\u4EBA\u7684\u9910\u4F4D"),X(nn/2,"\u62FF\u8D77\u996D\u7897")):(ft(de(169,1,433),"\u6536\u597D\u7A7A\u7897"),X(-nn/2,"\u62FF\u8D77\u7A7A\u7897")),gt("pickup",.95,"Idle",Y?"\u6536\u597D\u7559\u996D":"\u6536\u8D77\u7A7A\u7897",nt=>{h={id:D,save:Y,from:_[D],amount:Bn(nt,0,1)}}),K&&ft(de(181,1,210),"\u7AEF\u7A33\u996D\u7897"),ft(de(181,1,90),"\u7ED5\u8FC7\u9910\u684C"),ft(Y?de(231,1,91):de(101,1,79),Y?"\u628A\u996D\u653E\u8FDB\u51B0\u7BB1":"\u628A\u7A7A\u7897\u9001\u5230\u6C34\u69FD"),X(nn,Y?"\u6253\u5F00\u51B7\u85CF\u5BA4":"\u653E\u5230\u6C34\u69FD\u91CC"),Y&&gt("open",.8,"Idle","\u6253\u5F00\u51B7\u85CF\u5BA4",()=>e.doors.fridge.goal=1),gt("wash",1.8,"Idle",Y?"\u76D6\u597D\u7559\u996D\uFF0C\u51B7\u85CF\u4FDD\u5B58":"\u51B2\u6D17\u7A7A\u7897",nt=>{h.from=Y?de(232,54,48):de(100,48,35),h.amount=1-Bn(nt,0,.68)},()=>{Y&&m.push(f.owner),g(D),rt[D]=!1,h=null,tt()})}function P(){ft(de(230,1,91),"\u53BB\u53D6\u7559\u996D"),X(nn,"\u6253\u5F00\u51B0\u7BB1"),gt("open",.85,"Idle","\u6253\u5F00\u51B7\u85CF\u5BA4",()=>e.doors.fridge.goal=1),gt("unpack",1,"Idle","\u53D6\u56DE\u7559\u996D",D=>{f.owner||(f.owner=m.shift()),h={id:"owner",save:!0,from:de(232,54,48),amount:Bn(D,0,1)}},tt),ft(de(185,1,93),"\u7AEF\u7A33\u996D\u7897"),ft(de(185,1,211),"\u7ED5\u8FC7\u9910\u684C"),ft(de(30,1,448),"\u7AEF\u5230\u9910\u684C"),X(nn/2,"\u653E\u597D\u996D\u7897"),gt("unpack",1,"Idle","\u7ED9\u4E3B\u4EBA\u6446\u597D\u7559\u996D",D=>{h.from=_.owner,h.amount=1-Bn(D,0,1)},()=>{rt.owner=!0,h=null})}function B(){f.deadline||f.count||f.owner||f.fish||(ft(A,"\u53BB\u6309\u7535\u996D\u9505"),X(nn/2,"\u51C6\u5907\u716E\u996D"),gt("press",1.18,"Idle","\u6309\u4E0B\u716E\u996D\u952E",null,()=>d(Ct,W,xt)))}function Z(D){let Y=D==="fish",K=Y?"\u7ED9\u963F\u6C50\u76DB\u996D":"\u7ED9\u4E3B\u4EBA\u7559\u4E00\u7897";ft(A,K),X(nn/2,K),gt("scoop",2.1,"Idle",K,nt=>{Tt=el(nt,0,.23,.78,1)},()=>{lt=D,Tt=0}),G.at(-1).who=D,Y?(ft(de(174,1,433),K),X(-nn/2,K)):(ft(de(188,1,212),K),ft(de(30,1,448),K),X(nn/2,K)),gt("place",1.22,"Idle",K,null,()=>{rt[D]=!0,lt=""}),G.at(-1).who=D}function J(){if(!f.fish){if(!u("fish"))return;Z("fish")}ft(k,"\u53BB\u5C0F\u51F3\u5B50\u4E0A\u5750\u597D"),X(0,"\u5750\u4E0B\u6765\u5403\u996D");let D=Y=>{let K=Bn(Y,0,1);s.position.lerpVectors(k,F,K),s.position.y+=8*Xi(nn*K)};gt("sit",1.1,"SitDown","\u5750\u4E0B\u6765\u5403\u996D",D),gt("meal",6.1,"Eat","\u963F\u6C50\u5728\u5403\u5927\u7C73\u996D",null,()=>{h={id:"fish",from:_.fish,amount:0,save:!1}}),gt("rise",1.1,"StandUp","\u5403\u9971\u5566",Y=>D(1-Y)),Q("fish")}function j(D){if(!U&&!G.length&&e.toggle(D)){x=0;return}if(D==="bowls"){V();return}U||G.length||(D==="save"&&f.owner&&Q("owner",!0),D==="retrieve"&&!f.owner&&m.length&&!f.deadline&&!b&&P(),D==="cook"&&B(),D==="eat"&&J(),D==="owner"&&(f.owner?(h={id:"owner",from:_.owner,amount:0,save:!1},Q("owner")):u("owner")&&Z("owner")),D==="wave"&&gt("wave",3.25,"Wave","\u963F\u6C50\u5411\u4F60\u6325\u6325\u624B"))}function O(D,Y,K=Date.now(),nt=!0){if(xt=K,e.swing(D),(x+=D)>12&&!U&&tt(),f.deadline&&xt>=f.deadline&&(f.count=f.batch,f.batch=0,f.deadline=0,b=!0),!nt)return;if(b&&!U&&!G.length){b=!1;let Gt=u("fish");u("owner")&&Z("owner"),Gt&&Z("fish")}!U&&G.length&&(U=G.shift(),$=0,pt=""),$+=D;let ut=U?.name,st=U?.clip||"Idle",mt=l[st].getClip().duration,St=U?Math.min(1,$/(U.duration||99)):0;U?.frame?.(St,D);for(let[Gt,qt]of R)Gt.copy(qt);for(let[Gt,qt]of Object.entries(l))qt.weight=kM(qt.weight,+(Gt===st),D?1-Math.exp(-D*30):1),Gt===st&&(qt.time=st==="Idle"||st==="Walk"?$*(st==="Walk"?2.38:1)%mt:St*(mt-1e-4));o.update(0);for(let[Gt,qt]of R)qt.copy(Gt);let Pt=ut==="meal",At=ut==="scoop",Vt=ut==="place",et=At||lt||h?.amount,Rt=U?.who||lt||h?.id,wt=h?h.amount:At?Bn(St,0,.3):Vt?1-Bn(St,.26,.87):lt?1:0,It=el(St,.34,.65,.71,.93),Et=de(6.2-1.9*It,30.8+2.6*Xi(It*nn),12.2-1.35*It);if(Pt){a.Hips.position.y=2.46;for(let Gt of["L","R"])a["Leg_"+Gt].rotation.set(-nn/2,0,0);a.Hem.rotation.x=-.47,a.Tail.rotation.x=.33}else if(ut==="press")gr(w,"R",de(-3,30,13),el(St,.05,.46,.59,.98));else if(At){let Gt=Bn(St,.73,1);gr(w,"L",Et.clone().lerp(de(5.8,24,11),Gt),wt),gr(w,"R",de(-10+4.2*Gt,26-2*Gt,11.4),wt),a.Head.rotation.x=.12*wt}else if(et){let Gt=Vt?el(St,0,.38,.66,1):0;for(let qt of["L","R"])gr(w,qt,de((qt==="L"?1:-1)*5.8,23.9+4.4*Gt,11+1.65*Gt),Vt?1-Bn(St,.56,1):wt);a.Head.rotation.x=.115*wt}s.rotation.y=at,s.updateMatrixWorld(!0),c.position.set(s.position.x,1.3,s.position.z),c.visible=!["sit","meal","rise"].includes(ut);function _t(Gt){return Gt.multiplyScalar(r).applyQuaternion(s.quaternion).add(s.position)}if(y.visible=At&&St>.17&&St<.87,y.visible){y.position.copy(_t(Et));let Gt=de(238,54,164).lerp(de(226,43,175),It);Gt.y+=7*Xi(It*nn),y.quaternion.setFromUnitVectors(de(0,0,1),Gt.sub(y.position).normalize()),S.visible=St>.335&&St<.65}let kt=Pt?el(St,0,.19,.82,1):0;for(let Gt of["owner","fish"]){let{root:qt,rice:ln,glaze:dn}=v[Gt],Nt=et&&Gt===Rt;if(qt.visible=h?.id===Gt||rt[Gt]||!!Nt||!!(f[Gt]&&G.find(Jt=>Jt.name==="scoop")?.who===Gt&&!At&&!lt),!!qt.visible)if(dn(f[Gt]),qt.position.copy(_[Gt]),qt.rotation.y=0,ln.scale.y=1,h?.id===Gt)ln.scale.y=h.save?1:.001,qt.position.copy(h.from).lerp(_t(de(0,27,13)),h.amount),qt.position.y+=8*Xi(nn*h.amount);else if(Nt){let Jt=_t(de(0,24.3,12.5));At?(qt.position.set(240,38.7,189).lerp(de(226,39,175),wt).lerp(Jt,Bn(St,.73,1)),qt.position.y+=3*Xi(nn*wt),ln.scale.y=Math.max(.001,Bn(St,.59,.72))):(qt.position.lerp(Jt,wt),Vt&&(qt.position.y+=6*Xi(wt*nn))),qt.rotation.y=at}else rt[Gt]?Gt==="fish"&&Pt&&(qt.position.lerp(_t(a.Bowl.position.clone().add(de(0,-7.945,1.1))),kt),qt.position.y+=5*Xi(nn*kt),ln.scale.y=Math.max(.001,1-.48*Bn(St,.26,.4)-.52*Bn(St,.57,.76))):(qt.position.set(240,38.7,189),ln.scale.y=.001)}C.visible=!0,C.position.copy(T),C.rotation.set(0,nn/2,0),C.scale.setScalar(r),M.visible=!1,Pt&&(C.position.lerp(_t(a.Spoon.position.clone().add(de(0,-7.945,1))),kt),C.position.y+=4*Xi(nn*kt),C.quaternion.slerp(a.Spoon.quaternion,kt),M.visible=a.Bite.scale.x>.01,M.scale.copy(a.Bite.scale).multiplyScalar(r),M.position.copy(_t(a.Bite.position.clone().add(de(0,-7.945,1)))));let Kt=ut==="wave"||Pt&&St>.75?"happy":Y%5>4.89?"blink":"calm";s.userData.face!==Kt&&(s.expression(Kt),s.userData.face=Kt),e.update(Y,!!f.deadline,Tt),U&&St>=1&&(U.done?.(),U=null,$=0)}let ct=tl("#kitchen"),vt=tl("#china"),bt=Object.fromEntries([...ct.querySelectorAll("[data-k]")].map(D=>[D.dataset.k,D])),Mt=tl("#portion");Mt.onchange=()=>{Ct=Number(Mt.value)};for(let[D,Y]of Object.entries(bt))Y.onclick=()=>j(D);function V(){vt.querySelector("section").replaceChildren();for(let[D,Y]of[["fish","\u963F\u6C50"],["owner","\u4E3B\u4EBA"]]){let K=document.createElement("div"),nt=document.createElement("h3");nt.textContent=Y,vt.querySelector("section").append(nt,K);for(let ut of["auto",...Object.keys(bn)]){let st=document.createElement("button");st.innerHTML=ut==="auto"?"\u968F\u963F\u6C50\u9009":cg(ut)+bn[ut].name,st.setAttribute("aria-pressed",String(W[D]===ut)),st.onclick=()=>{W[D]=ut;for(let mt of K.children)mt.setAttribute("aria-pressed",String(mt===st))},K.appendChild(st)}}vt.open||vt.showModal()}function I(){return f.fish&&!rt.fish||f.owner&&!rt.owner}function L(){tl("#kLight").textContent=document.body.classList.contains("dark")?"\u767D\u5929":"\u591C\u706F";let D=!!U||!!G.length,Y=Math.max(0,Math.ceil((f.deadline-xt)/1e3)),K=D||!!(f.deadline||f.count||f.fish||f.owner);bt.cook.disabled=Mt.disabled=K,bt.eat.disabled=D||!(f.fish||f.count),bt.owner.disabled=D||!(f.owner||f.count),bt.owner.textContent=f.owner?"\u5403\u6211\u7684\u996D":f.count?"\u7ED9\u4E3B\u4EBA\u76DB\u996D":"\u6211\u7684\u996D",bt.save.hidden=!rt.owner||D,bt.retrieve.hidden=!m.length||!!f.owner||D||!!f.deadline||b,bt.retrieve.textContent="\u53D6\u56DE\u7559\u996D\uFF08"+m.length+"\uFF09",bt.wave.disabled=D,bt.cook.textContent=f.deadline?"\u716E\u996D\u4E2D "+Y+" \u79D2":"\u716E\u996D";let nt=I()?"\u6B63\u5728\u76DB\u996D":f.deadline?"\u6B63\u5728\u716E "+f.batch+" \u7897":f.count?"\u9505\u91CC\u4F59 "+f.count+" \u7897":f.fish||f.owner?"\u5DF2\u76DB\u597D":"\u9505\u91CC\u6CA1\u996D",ut=[rt.fish?"\u963F\u6C50 \xB7 "+bn[f.fish].name:"",rt.owner?"\u4E3B\u4EBA \xB7 "+bn[f.owner].name:""].filter(Boolean).join("\u3000");tl("#hint").textContent=[U?.note||ut||pt||"\u6696\u6A58\u53A8\u623F",nt].join("\u3000\xB7\u3000"),document.documentElement.dataset.kitchen=U?.name||"idle"}function q(){let D={...f};return h&&!h.save&&(D[h.id]=null),{stock:D,stored:[...m],prefs:{...W},warm:b,count:Ct}}function it(D){let Y=D?.stock;if(!Y||![Y.count,Y.batch].every(ut=>Number.isInteger(ut)&&ut>=0&&ut<=4)||!Number.isFinite(Y.deadline))return;let K=ut=>Object.hasOwn(bn,ut),nt=ut=>K(ut)?ut:null;Object.assign(f,{count:Y.count,batch:Y.batch,deadline:Y.deadline,cycle:Number(Y.cycle)||0});for(let ut of["fish","owner"])f[ut]=nt(Y[ut]),rt[ut]=!!f[ut],f.styles[ut]=nt(Y.styles?.[ut])||f.styles[ut],W[ut]=nt(D.prefs?.[ut])||"auto";m=Array.isArray(D.stored)?D.stored.filter(K):[],b=!!D.warm&&f.count>0,[1,2,3,4].includes(D.count)&&(Ct=D.count,Mt.value=String(Ct)),O(0,0,Date.now(),!1)}return{snapshot:q,restore:it,closeDoors:tt,get warm(){return b},get pot(){return f},enter(D,Y,K){s.position.set(D,1,Y),at=K,pt=""},get inAction(){return!!(U||G.length)},doors:e.doors,room:n,fish:s,shade:c,action:j,update:O,ui:L,cut(D,Y){e.upper.visible=e.windowTrim.visible=D,e.shelf.visible=Y},get active(){return!!(U||G.length||f.deadline||b||Object.values(e.doors).some(D=>D.value||D.goal))}}}var ne=i=>document.querySelector(i),vs=ne("canvas"),Ar=new Ih({canvas:vs,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Ze=new ic,qi=new cr(-1,1,1,-1,1,6600),nl=new xn(74,1,1,4e3),Si=new Ec(16772566,2.05);Si.position.set(990,970,665);Si.target.position.set(648,0,288);Si.castShadow=!0;Object.assign(Si.shadow.camera,{left:-900,right:900,top:750,bottom:-750,near:2,far:2400});Si.shadow.mapSize.set(2048,2048);Si.shadow.normalBias=1;Si.shadow.bias=-15e-5;Ar.shadowMap.enabled=!0;Ar.shadowMap.type=Yr;Ar.shadowMap.autoUpdate=!1;Ze.add(Si,Si.target,new wc(16776447,16771311,1.94));var Ys=Math.PI,yo=Math.sin,gs=Math.cos,dg=76,Ag=()=>(dg=dg*16807%2147483647)/2147483647,zM=i=>i[Math.floor(Ag()*i.length)],sl=16775399,xs=16770490,Eg=12218951,rl=14786144,su=16761204;var Cg=4215666;var VM=3379100,au=7852223,cu=12380906,Rg=15370134;var GM=11899864;var HM=5086313,WM=11458133,pg=16763730,XM=new pe({roughness:.91}),Ig=new xe,qM=new is(.5,.5,1,32),YM=new Mc(.5,10,7),Pe=Ze,ol=new Map,il=new Oe;function Xs(i,t,e,n,s){let r=Pe,o=new ie;return r.add(o),o.position.set(i,t,e),o.rotation.y=n,Pe=o,s(),Pe=r,o}function Wt(i,t,e,n,s,r,o,a=0,l=0,c=0,f=Ig){if(o==null||!(Math.min(n,s,r)>0)||Math.max(n,s,r)>1500)throw Error([i,t,e,n,s,r,o]);ol.has(Pe)||ol.set(Pe,new Map);let d=ol.get(Pe);d.has(f)||d.set(f,[]),il.position.set(i,t,e),il.rotation.set(l,a,c,"YXZ"),il.scale.set(n,s,r),il.updateMatrix(),d.get(f).push([il.matrix.clone(),o])}function ZM(){for(let[i,t]of ol)for(let[e,n]of t){let s=new Bi(e,XM,n.length);n.forEach(([r,o],a)=>{s.setMatrixAt(a,r),s.setColorAt(a,new te(o))}),s.castShadow=s.receiveShadow=!0,i.add(s)}ol.clear()}function jM(i,t,e,n,s,r){Wt(i,t,e,n,s,n,r,0,0,0,qM)}function JM(i,t,e,n,s){Wt(i,t,e,n,n,n,s,0,0,0,YM)}function Pg(i,t=128,e=128){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Is(n);return s.colorSpace=qe,s}var js=Pg(i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"white"),t.addColorStop(.5,"#ffffff90"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)});function $M(i,t,e,n,s=.32,r=.39){let o=new zt(new Ee(e,n),new he({map:js,color:4731978,transparent:!0,opacity:s,depthWrite:!1}));o.position.set(i,r,t),o.rotation.x=-Ys/2,Pe.add(o)}function bu(i,t,e,n=16){Wt(i,t+n*.6,e,n*1.42,n*1.2,n*1.42,rl),Wt(i,t+n*1.1,e,n*1.62,n*.29,n*1.62,xs);for(let s=0;s<10;s++){let r=s*2.4;Wt(i+yo(r)*n*.56,t+n*(1.65+s*.074),e+gs(r)*n*.56,n*.53,n*1.64,n*.45,zM([WM,HM,6927224]),r,.5+s*.06)}}var Zn=[["\u5367\u5BA4",0,0,288,288,16769980],["\u5BA2\u5385",288,0,672,288,16769980],["\u6D74\u5BA4",0,288,192,288,12904945],["\u53A8\u623F",192,288,288,288,16768422],["\u7384\u5173",480,288,144,288,15853006],["\u6E38\u4E50\u56ED",624,288,336,288,16766669],["\u9662\u5B50",960,0,fo,576,10141304]],lu=new ie,fu=new ie;Ze.add(lu,fu);Pe=fu;Wt(793,-14,433,350,26,302,4349554);Wt(793,-7,433,350.2,7,302.2,14852191);var hu=new ie,uu=new ie;Ze.add(hu,uu);Pe=uu;Wt(552,-14,436,156,26,296,4349554);Wt(552,-7,436,156.2,7,296.02,14852191);var cl=new ie,du=new ie;Ze.add(cl,du);Pe=du;Wt(95,-14,433,206,26,302,4349554);Wt(95,-7,433,206.2,7,302.2,14852191);var pu=new ie,mu=new ie;Ze.add(pu,mu);Pe=mu;Wt(143,-14,143,302,26,302,4349554);Wt(143,-7,143,302.2,7,302.2,14852191);var gu=new ie,xu=new ie;Ze.add(gu,xu);Pe=xu;Wt(336,-14,432,298,26,300,4349554);Wt(336,-7,432,298.2,7,300.15,14852191);var Er=new ie,_u=new ie;Ze.add(Er,_u);Pe=_u;Wt(624,-14,144,682,26,298,4349554);Wt(624,-7,144,682.2,7,298.15,14852191);Pe=Er;Wt(480,-19,288,977,23,592,4810363);Wt(480,-10,288,979,7,594,15774848);var Tr=new ie;Ze.add(Tr);Pe=Tr;for(let[i,t,e,n]of[[960+fo/2,288,fo,576],[720,804,1440,456]])Wt(i,-21.25,t,e,14.5,n,10316099),Wt(i,-11.5,t,e,5,n,7777884),Wt(i,-4.7,t,e,8.6,n,9878361);Pe=Er;$M(720,516,2050,1460,.44,-34);var ml=new ie;Ze.add(ml);var Fp=new ie;Tr.add(Fp);for(let[i,[t,e,n,s,r,o]]of Zn.entries()){Pe=i===6?Tr:i===5?lu:i===4?hu:i===2?cl:i===0?pu:i===1?ml:i===3?gu:Er,i!==6&&Wt(e+s/2,-4.7,n+r/2,s,8.6,r,new te(o).multiplyScalar(.76)),i===6&&(Pe=Fp);let a=i>1,l=a?24:18;for(let c=0;c<r/l;c++)for(let f=a?0:-(c%3)*32;f<s;f+=a?24:96){let d=Math.max(0,f),u=Math.min(f+(a?24:96),s);Wt(e+(d+u)/2,-1,n+c*l+l/2,u-d-(i===6?.03:.65),2,l-(i===6?.04:.62),new te(i===3&&(f/24+c)%2===0?16772039:o).multiplyScalar(.92+Ag()*.1))}}Pe=Fp;for(let i=588;i<1032;i+=24)for(let t=12;t<1440;t+=24)Wt(t,-1,i,23.97,2,23.96,new te(10470007).multiplyScalar(.94+.07*yo(t/59)*gs(i/47)+.05*yo(t*11+i*13)));Pe=Er;Wt(552,1,586,137,3,20,16768425);Pe=Ze;var Lg=sg(),KM=rg(Ze),ze="clear";ne("#weather").onchange=i=>{ze=i.target.value,ve.weatherChanged(),ze==="rain"&&ve.update(0,Yn),document.body.dataset.weather=ze,Ue()};var mg=_1({b:Wt,group:Xs,texture:Pg}),He=[],Pp=[],QM=new pe({color:7853551,transparent:!0,opacity:.38,roughness:.3,depthWrite:!1});function gg(i,t,e,n,s){let r=new zt(Ig,QM);r.position.set(i,t,e),r.scale.set(n,s,2),Pe.add(r)}var Lp=60,vo=3*Lp;function En(i,t,e,n,s,r,o,a=0){let l=s,c=vo,f=[],d=0,u=Xs(i,0,t,e?-Ys/2:0,()=>{function p(g,b,m=0,h=c){let x=(g+b)/2,v=b-g;if(v<=0)return;let y=h===c?h-10:h;Wt(x,(y+m)/2,0,v,y-m,l,o),m===0&&(Wt(x,6,0,v,12,l+2,rl),Wt(x,14,0,v,4,l+3,xs),Wt(x,36,0,v,3,l+1.3,sl)),h===c&&(Wt(x,c-3,0,v,6,l+2,Cg),Wt(x,c-9,0,v,6,l+1,xs))}for(let[g,b,m,h]of r){let x=(g+b)/2,v=b-g;p(d,g),d=b;let y=m==="high"?99:49,S=m==="high"?144:134;if(f.push(Xs(0,0,0,0,()=>p(g,b,S,c))),m==="win"||m==="high"){if(p(g,b,0,y),a&&!(e&&i===960)&&m==="win"){let C=Lg.windowView(e?"west":a===1?"south":"north",v/(S-y)),M=new zt(new Ee(v,S-y),new he({map:C}));M.rotation.y=e||a===1?Ys:0,M.position.set(x,(y+S)/2,0),Pe.add(M)}else gg(x,(y+S)/2,0,v,S-y);for(let C of[y,S])Wt(x,C,0,v+8,6,l+9,xs);let E=v>200?5:2;for(let C=0;C<=E;C++)Wt(g+C*v/E,(y+S)/2,0,4,S-y,l,sl);if(Wt(x,S-21,0,v,3,l,sl),v>200){for(let C=0;C<38;C++)Wt(g+5+C*(v-10)/38,145+3*gs(C*.72),9,8,15+5*gs(C*.72),5,C%2?au:cu);for(let C of[-1,1])for(let M=0;M<4;M++)Wt(x+C*(v/2-M*6),95,10+M%2*4,7,93,5,M%2?au:cu)}}else{for(let E of[g,b])Wt(E,66,0,4,132,l+5,xs);if(f.push(Xs(0,0,0,0,()=>Wt(x,133,0,v+6,6,l+6,rl))),Wt(x,1,0,v,2,l+2,rl),m==="slide")for(let E of[0,1]){let C=Xs(g+v/4+E*v/2,0,E?3:-3,0,()=>{gg(0,65,0,v/2-3,118);for(let M of[-1,1])Wt(M*(v/4-2),66,0,4,130,4,h);for(let M of[7,30,106,127])Wt(0,M,0,v/2,6,5,h);Wt(0,15,0,v/2-5,21,4,h),Wt(E?-v/4+7:v/4-7,61,0,3,22,7,Eg)});E===(e&&i===960?0:1)&&Pp.push(M=>C.position.x=g+v/4+E*v/2+(E?-1:1)*M*(v/2-3))}else{let E=m==="reverse",C=E?-1:1,M=Xs(E?b:g,0,0,0,()=>{for(let _=0;_<7;_++)Wt(C*(3+(_+.5)*(v-6)/7),66,0,(v-6)/7-.45,126,5,h);for(let _ of[10,109,121])Wt(C*v/2,_,0,v-6,4,6.5,xs);Wt(C*v/2,83,0,19,19,7,sl,0,0,.785),Wt(C*v/2,83,0,5,15,8,pg),Wt(C*v/2,83,0,15,5,8,pg);for(let _ of[-1,1])JM(C*(v-11),58,_*4,7,su)});Pp.push(_=>M.rotation.y=(E||!e||i===624?1:-1)*_*Ys/2)}}}p(d,n)});He.push({g:u,headers:f,side:a,x:i,z:t,vertical:e,length:n})}En(0,0,!1,960,14,[[489,844,"win"]],10673884,-1);En(0,576,!1,960,14,[[278,436,"win"],[516,588,"door",VM],[782,848,"win"]],16767928,1);En(0,0,!0,576,14,[[30,111,"win"],[458,534,"high"]],13557739,-1);En(960,0,!0,576,14,[[136,257,"slide",au],[337,433,"win"]],12707031,1);En(288,0,!0,288,10,[[202,268,"reverse",GM]],14009833);En(0,288,!1,192,10,[[112,174,"reverse",cu]],16308408);En(624,288,!1,336,10,[],16239824);En(192,288,!0,288,10,[],11787741);En(480,440,!0,136,10,[],16769462);En(624,288,!0,288,10,[[26,92,"door",Rg]],16765643);En(192,288,!1,768,10,[[153,297,"slide",au],[490,690,"win"]],16771794);En(0,288,!1,192,10,[[112,174,"reverse",cu]],13166828);En(0,0,!1,960,14,[[182,250,"win"],[675,896,"win"]],16772567,-1);En(0,0,!0,576,14,[[224,275,"win"],[458,534,"high"]],16772567,-1);En(960,0,!0,288,14,[[75,189,"win"]],16772567,1);En(0,576,!1,192,14,[[52,127,"high"]],16772567,1);En(192,288,!0,288,10,[],11787741);He.forEach(({g:i},t)=>{(t===4||t>=10)&&(i.position.y=Xn)});var Ra=x1({b:Wt,group:Xs,disk:jM,plant:bu}),qn=og(Ze);Pe=ml;var Dg=Xs(245,0,160,.55,()=>{Wt(0,17,0,68,22,65,rl),Wt(0,11,0,69,3,66,su);for(let i of[-1,1])for(let t of[-1,1])Wt(i*26,5,t*24,7,10,7,Eg);Wt(0,34,5,51,10,49,sl),Wt(0,49,-24,68,48,16,su);for(let i of[-1,1])Wt(i*29,38,1,10,22,61,su);Wt(0,54,-14,32,26,4,Rg),Wt(0,54,-12,15,4,1,xs),Wt(0,54,-12,4,15,1,xs);for(let i of[-1,1])Wt(i*29,49,1,11,4,62,16764305)});Dg.userData.action="read";bu(496,0,32,14);bu(916,0,40,22);bu(836,0,39,13);Pe=Er;Pe=Ze;var ll=new zt(new xe(960,6,576),new pe({color:16774620}));ll.position.set(480,vo+ll.geometry.parameters.height/2,288);Ze.add(ll);for(let[i,t]of[[552,381],[480,151],[850,164],[141,98],[342,431]]){let e=new zt(new is(21,21,4,16),new he({color:16774859}));ll.add(e),e.position.set(i-480,-4,t-288)}function Op(i){return i.map(([t,e,n=14])=>(Pe=He[t].g,Xs(e,0,0,0,()=>{Wt(0,(vo-10)/2,0,.8,vo-10,n,xs),Wt(0,vo-8,0,.8,4,n+1,xs),Wt(0,vo-3,0,.8,6,n+2,Cg)})))}var tS=Op([[1,618.3],[3,282.3]]),eS=Op([[1,474.3],[1,629.7]]),nS=Op([[1,197.8],[2,282.25],[5,197.8,10]]);Pe=Ze;ZM();var Me=m1(ml,qn.volumes),We=ug(qn,js);We.update(0,0);var iA=[new ye(new H(1,0,0),-185.45),new ye(new H(-1,0,0),486.55),new ye(new H(0,0,1),-281.45),new ye(new H(0,0,-1),584.55)],Xt=1,yu=new zt(new Ee(78,39),new he({map:js,transparent:!0,depthWrite:!1,color:3746896,opacity:.54}));yu.rotation.x=-Ys/2;Ze.add(yu);var Cp=[new ye(new H(1,0,0),-282.9),new ye(new H(-1,0,0),967),new ye(new H(0,0,-1),293.1)],li=!1,qs=!0,_s=!1;ne("#daytime").onclick=()=>{li=!li,Ue()};var kn=Q1(qn,js,co(2)),xg=[new ye(new H(1,0,0),8.2),new ye(new H(-1,0,0),198.3),new ye(new H(0,0,1),-281.8),new ye(new H(0,0,-1),584.2)],Mi=Z1(qn,js,co(5)),iS=[new ye(new H(1,0,0),-617.8),new ye(new H(-1,0,0),968.2),new ye(new H(0,0,1),-281.8),new ye(new H(0,0,-1),584.2)],ve=G1(qn,js,()=>ze,co(6)),sA=[new ye(new H(1,0,0),-951.8)],me=F1(Ze,js),cn=J1(qn,js,[Mi.fish,Me.fish,We.fish,kn.fish],co(4)),sS=[new ye(new H(1,0,0),-473.8),new ye(new H(-1,0,0),630.2),new ye(new H(0,0,1),-287.8),new ye(new H(0,0,-1),584.2)],fl=lp(Ze,7),hl=lp(Ze,8);for(let i of[fl,hl])cn.attach(i.fish);var Ve=ig(qn,js,[hl.fish,fl.fish,me.fish,ve.fish,Mi.fish,cn.fish,Me.fish,We.fish,kn.fish],i=>(i!==void 0&&(Nn[0]=i),Nn[0]),()=>{cn.resync(),me.resync()},i=>cn.attach(i),()=>ze==="snow");Ve.room.position.x+=288;Ve.room.position.y=kn.room.position.y=cl.position.y=Xn;Zn[0]=["\u5367\u5BA4",288,0,672,288];Zn.push(["\u9732\u53F0",192,288,768,288],["\u5BA2\u536B",0,288,192,288]);var rS=[Cp[0],Cp[1],Cp[2]],Pa=0,Ri=!1,ci=!1,Rp=new Cc,oS=new ye(new H(0,1,0),0),al=null;function Ug(i,t){if(Dt<0&&(Ri||ci))return;Rp.setFromCamera({x:2*i.x/innerWidth-1,y:1-2*i.y/innerHeight},qi);let e=Rp.intersectObjects(Dt===6||Dt===-1?[ve.room]:Dt===5?[Mi.room]:Dt===4?[cn.room]:Dt===2?[kn.room]:Dt===0?[Ve.room]:Dt===3?[We.room]:[qn.root,Me.fish,Dg,...Me.props,Me.book],!0),n;t:for(let r of e)if(!(r.object.material?.transparent||r.object.isSprite)){for(let o=r.object;o;o=o.parent)if(!o.visible)continue t;if((Dt===6||Dt===-1)&&Mn(r.point.x-960,r.point.z)&&r.point.y>4)break;for(let o=r.object;o;o=o.parent)if(o.userData.action){n=o.userData.action;break t}}let s=Rp.ray.intersectPlane(oS,new H);if(Dt===6||Dt===-1){if(!s||!A1(s.x-960,s.z))return;if(!t)return n||"walk";let r=()=>n?ve.action(n):ve.clickWalk(s.x-960,s.z);if(Xt===6&&An<0)Ii=!1,Tn=null,r();else{let o=Dt===-1;To(6),wo=o,al=r}Ue();return}if(!t)return n;if(Dt===5){n&&Mi.action(n),Ue();return}if(Dt===4){n&&cn.action(n),Ue();return}if(Dt===2){n&&kn.action(n),Ue();return}if(Dt===0){n&&Ve.action(n),Ue();return}if(Dt===3){n&&We.action(n),Ue();return}if(!n&&s&&s.x>326&&s.x<439&&s.z>62&&s.z<211){To(3);return}if(n)return vu(n);s&&s.x>=170&&s.x<=960&&s.z>=0&&s.z<=288&&vu("walk",[s.x,s.z])}function vu(i,t){if(i==="light"){co(1)(!0),Ue();return}if(i==="tv"){_s=!_s,_s?(qs=!0,Xe=0,vi=.56,fi=Ys-.32,bo=1.35,gl=-44,xl=0,Me.go("tv")):pl(),Ue();return}if(i==="screen"){qs=!qs,Ue();return}_s&&(_s=!1,pl()),Me.go(i,i==="wave"?fi:t),Ue()}for(let i of document.querySelectorAll("[data-do]"))i.onclick=()=>vu(i.dataset.do);var _g=[...Ze.children].filter(i=>i.isHemisphereLight);ne("#kLight").onclick=()=>{co(3)(!0),Ue()};var Yn=0,Ip=0;function Ng(i){if(!document.hidden&&i-Ip>32&&(Dt>=0&&Dt<=8||Mi.active||cn.active||kn.active||Me.active||We.active||Xe===2||Dt===-1||ze!=="clear")){let t=Math.min((i-Ip)/1e3,.13);if(Ip=i,Yn+=t,pS(t),Xt>=7&&Zs[Xt].update(t),Xt===6&&An<0){if(al&&!ve.active){let e=al;al=null,e()}ve.adjustRain(),Ve.wearingCoat!==(ze==="snow")&&!ve.active&&ve.changeCoat(()=>Ve.weatherDress(ze==="snow"))}(Dt===6||Dt===-1||ve.active||ve.melting)&&ve.update(t,Yn),(Dt===5||Mi.active)&&Mi.update(t,Yn),(Dt===4||cn.active)&&cn.update(t,Yn),(Dt===2||kn.active)&&kn.update(t,Yn),(Dt===0||Ve.active||Ve.inAction)&&Ve.update(t,Yn),(Xt===1&&Dt===1||Me.active)&&Me.update(t),(Xt===3&&Dt===3||We.active)&&We.update(t,Yn,Date.now(),Xt===3),i>wg&&(wg=i+1e3,zp()),Ue()}requestAnimationFrame(Ng)}requestAnimationFrame(Ng);var Mu=Bt.clamp,fi=.24,vi=.49,bo=1,Xe=0,Mo=!1,La=!0,ul=!0,Ua=0,Dt=1,gl=0,xl=0,Fg=[[552,95,550,0],[552,95,233,-1.84],[176,95,241,1.32]],Bp=ne("nav"),Og=ne("#labels");Zn[3][0]="\u9910\u53A8";var aS=["\u5168\u5C4B",...Zn.map(i=>i[0])],cS=[[566,218],[472,208],[94,398],[338,410],[551,376],[712,406],[1136,302],[445,433],[97,437]];function _l(i,t,e){let n=document.createElement("button");return n.textContent=t,n.onclick=e,i.appendChild(n),n}var lS=aS.map((i,t)=>_l(Bp,i,()=>To(t-1))),fS=Zn.map(([i],t)=>_l(Og,i,()=>To(t)));cn.resync();var Zs=[Ve,Me,kn,We,cn,Mi,ve,fl,hl],An=-1,ys=-1,Ii=!1,So=0,wo=!1,hS=ne("#trip"),Bg=ne("#skip"),ru=ne("#wander");function Da(i){Dt=i,Ua=0,Xe===2&&(Xe=0),pl()}function To(i){if(Pa=0,al=null,Tn=null,wr=0,Ii=!1,So=0,i<0){wo=!0,ys=-1,me.route||(An=-1),Da(-1);return}if(wo=!1,me.route){Xe===2&&Da(-1),ys=i===me.route.end?-1:i,Ue();return}if(Xt===i){An=-1,Da(i);return}An=i,wu(),Ue()}function wu(){let i=Zs[Xt];Xt===1&&(Me.seat||Me.active)&&Me.go("stand"),Xt===0&&i.wake(),Xt===2&&i.wrapUp(),Xt===5&&i.action("stop"),Xt===6&&i.action("stop")}function Su(i){let t=Zs[i];return i===0||i===3?t.inAction:i===1?Me.seat||Me.active:t.active}function uS(){if(Xt===4&&!cn.indoor&&!cn.active){cn.action("shoes");return}if(Su(Xt)||Su(An)||Xt===6&&!ve.home())return;let i=Zs[Xt];Xt===3&&(We.warm||!We.closeDoors())||(Xt===0&&i.leave(),me.begin(Xt,An,i.fish,Zs[An].fish,An!==6),Xt=-1,(Dt!==-1||Xe===2)&&Da(-1))}function kg(){let i=me.route.end;if((i===6||me.route.rooms[0]===6)&&Ve.weatherDress(i===6&&ze==="snow"),i!==6){let t=Zs[i],e=t.fish.parent,n=e.worldToLocal(me.route.final.clone());t.enter(n.x,n.z,me.route.heading-e.rotation.y),t.update(0,Yn)}if(me.finish(),Xt=i,An=-1,So=0,ys>=0&&ys!==i){An=ys,ys=-1,wu();return}ys=-1,!wo&&!Ii?Da(i):Ue()}var yg=E1(),Tn=null,wr=0,ou=0,dl="";function dS(i){if(wr>0){Ve.sleeping?(wr=Math.max(0,wr-i),wr||Ve.wake()):Ve.inAction||(wr=0);return}if(Su(Xt)&&!(Xt===1&&!Me.active))return;if(!Tn){if(So+=i,So<ou)return;if(Tn=yg.choose(Xt,We.pot,ze,Yn,new Date().getHours(),ve.snowState.built),dl=Tn.label,Tn.id!==Xt){An=Tn.id,wu();return}}if(Tn.id!==Xt){Tn=null;return}let{key:t}=Tn;if(Xt===6&&(ze==="rain"&&["swing","bench"].includes(t)||t==="snowman"&&ze!=="snow")){Tn=null,So=0,ou=1;return}t!=="pause"&&(Xt===1?Me.go(t):Zs[Xt].action(t)),t==="sleep"&&(wr=Tn.wait),yg.record(Tn,Yn),ou=Tn.wait+Math.random()*15,So=0,Tn=null}function pS(i){me.route?(me.update(i),me.changing&&me.shoeProgress>=.5&&Ve.weatherDress(me.route.end===6&&ze==="snow"),me.done&&kg()):An>=0?(Xt===1&&Me.seat&&!Me.active&&Me.go("stand"),Xt===2&&kn.wrapUp(),Xt===0&&Ve.wake(),uS()):We.warm&&Xt!==3&&!Su(Xt)&&!Yi.size&&!ne("#china").open?(Tn=null,dl="\u56DE\u53A8\u623F\u76DB\u996D",An=3,wu()):Ii&&Dt===-1&&Xe!==2&&!ne("#china").open&&!Yi.size&&dS(i)}ru.onclick=()=>{Pa=0,Ii=!Ii,wo=!0,So=0,Tn=null,wr=0,ou=.5,dl="",!Ii&&!me.route&&(An=-1),Ue()};Bg.onclick=()=>{me.route&&kg()};function mS(){let i=me.route,t=!i&&An>=0;if(hS.hidden=Xe===2||!i&&!t&&Dt>=0,Bg.hidden=!i,ru.hidden=!!i||t,Ws(ru,Ii),ru.textContent=Ii?"\u6682\u505C\u81EA\u4E3B\u751F\u6D3B":"\u81EA\u4E3B\u751F\u6D3B",i&&Xe!==2){let n=ys>=0?" \xB7 \u63A5\u7740\u53BB"+Zn[ys][0]:"";ne("#hint").textContent=me.changing?i.end===6?"\u5728\u5C4B\u6A90\u4E0B\u6362\u5916\u51FA\u978B":"\u56DE\u5BB6\u5566\uFF0C\u6362\u4E0A\u62D6\u978B":i.rooms.map(s=>s===9?"\u697C\u68AF":Zn[s][0]).join(" \u2192 ")+"\u3000"+me.percent+"%"+n}else t&&Xe!==2?ne("#hint").textContent="\u7B49\u963F\u6C50\u6536\u62FE\u597D\u518D\u53BB"+Zn[An][0]+" \xB7 \u70B9\u5168\u5C4B\u53D6\u6D88":Ii&&Xe!==2&&(ne("#hint").textContent="\u963F\u6C50\u5728"+Zn[Xt][0]+" \xB7 "+(dl||"\u4F11\u606F\u4E00\u4F1A\u513F"));document.documentElement.dataset.routine=Ii?dl:"",We.warm&&Xt!==3&&!i&&(ne("#hint").textContent+=" \xB7 \u996D\u5DF2\u716E\u597D\uFF0C\u6B63\u5728\u4FDD\u6E29");let e=i?me.shoeMask:Xt===6||Xt===4&&!cn.indoor?0:3;if(ve.spare.forEach((n,s)=>n.forEach((r,o)=>r.visible=s===+!((Xt===4?3:e)&1<<o))),document.documentElement.dataset.footwear=e===3?"slippers":e===0?"boots":"changing",document.documentElement.dataset.shoeStop=String(me.changing),Xt>=0){let n=Zs[Xt].fish.getWorldPosition(new H);document.documentElement.dataset.feet=[Math.round(n.x),Math.round(n.z)].join(",")}document.documentElement.dataset.resident=String(Xt),document.documentElement.dataset.transit=i?"walking":t?"waiting":"idle",document.documentElement.dataset.room=String(Dt)}var Dp=!1;ne("#yardZoom").onclick=()=>{Dp=!Dp,gl=xl=0,bo=1,Ue()};function pl(){_s=!1;let i=Fg[Ua];fi=Xe===2?i[3]:Xe===1?0:Dt===0?-.35:Dt===1?-.32:Dt===2?Ys-1.22:Dt===3?Ys-.53:Dt===4?1.87:Dt===5?-.33:Dt===6?.22:.27,vi=Xe===2?-.14:Xe===1?Ys/2:Dt===0?.57:Dt===1?.69:Dt===2?.54:Dt===3?.52:Dt===4||Dt===5?.56:.86,bo=1,gl=xl=0,Ue()}var Ws=(i,t)=>i.setAttribute("aria-pressed",String(t)),zg=[...document.querySelectorAll("#mode button")];zg.forEach((i,t)=>i.onclick=()=>{Xe=t,Ua=0,t===2&&(Dt=-1,wo=!0,Ii=!1,ys=-1),pl()});var yl=document.createElement("div");Bp.before(yl);yl.style.cssText="display:flex;gap:4px;padding:3px;border-radius:14px;background:#ffffffda;pointer-events:auto";var Vg=document.createElement("style");Vg.textContent="@media(max-width:900px){nav{max-width:96vw;flex-wrap:wrap;justify-content:center;gap:1px}nav button,.single nav button{padding:6px 7px;min-width:0}}";document.head.appendChild(Vg);var gS=["\u4E00\u697C","\u4E8C\u697C","\u5916\u89C2"].map((i,t)=>_l(yl,i,()=>{To(-1),Pa=t+1,t===2&&(Xe=0,fi=.62,vi=.43),Ue()})),vg=_l(yl,"",()=>Zs[Dt].action()),xS=["\u5927\u95E8\u5185\u4FA7","\u7384\u5173\u5C3D\u5934","\u9605\u8BFB\u89D2"].map((i,t)=>_l(ne("#spots"),i,()=>{Ua=t,pl()}));ne("#wall").onclick=()=>{La=!La,Ue()};ne("#open").onclick=()=>{Mo=!Mo,Ue()};ne("#label").onclick=()=>{ul=!ul,Ue()};ne("#reset").onclick=()=>{Xe=0,La=!0,Mo=!1,ul=!0,To(-1)};var Tu=i=>{bo=Mu(bo*i,.7,3.2),Ue()};ne("#add").onclick=()=>Tu(1.22);ne("#sub").onclick=()=>Tu(.82);var Ia=1,Up=!1,Mg="",iu=(i,t,e)=>new H(i,t,e);function Ue(){Up||(Up=!0,requestAnimationFrame(_S))}function _S(){Up=!1;let i=innerWidth,t=innerHeight,e=Xe===2,n=Xe===1;ci=!e&&!me.route&&Dt<0&&Pa===3,Ri=!e&&!ci&&(me.route?me.point.y>143:Dt>=0?oo(Dt):Pa?Pa===2:oo(Xt));let s=!Ri;yl.hidden=e,vg.hidden=Dt<7,vg.textContent=Dt===7?"\u770B\u98CE\u666F":"\u6D17\u624B",gS.forEach((_,T)=>Ws(_,T===(ci?2:Ri?1:0)));let r=Dt===6&&!e,o=Dt===5&&!e,a=Dt===4&&!e,l=Dt===2&&!e,c=Dt===0&&!e;pu.visible=Ve.room.visible=Dt<=0||e||r,mu.visible=c,Ve.show(Xt===0),ne("#bedroom").hidden=!c;let f=Dt===3&&!e,d=Dt===1&&!e;Er.visible=!d&&!f&&!c&&!l&&!a&&!o,_u.visible=d,gu.visible=We.room.visible=!d&&!c&&!l&&!a&&!o,xu.visible=f,qn.root.visible=!f&&!c&&!l&&!a&&!o,cl.visible=kn.room.visible=!d&&!f&&!c&&!a&&!o,hu.visible=cn.room.visible=!d&&!f&&!c&&!l&&!o,lu.visible=Mi.room.visible=Dt<0||o||r,Tr.visible=ve.room.visible=Dt<0||r,ve.show(Xt===6),ne("#yard").hidden=!r,fu.visible=o,Mi.show(Xt===5),ne("#play").hidden=!o,uu.visible=a,cn.show(Xt===4),ne("#entry").hidden=!a,du.visible=l,kn.show(Xt===2),ne("#bathroom").hidden=!l,Me.fish.visible=Xt===1&&!f,We.fish.visible=Xt===3,We.shade.visible=Xt===3&&We.fish.position.y<2;for(let _ of[Ra.lower,ml,Er,gu,We.room,qn.root,hu,cn.room,lu,Mi.room,pu])_.visible=s;for(let _ of[Ra.upper,cl,kn.room,Ve.room,fl.room])_.visible=Ri||ci;Ra.stairs.visible=!0,Ra.roof.visible=Ra.trim.visible=ci,hl.room.visible=s,hl.fish.visible=Xt===8,fl.fish.visible=Xt===7,Me.fish.visible=Xt===1&&s,qn.west.visible=!1,Tr.visible=ve.room.visible=(Dt<0||r)&&s,mu.visible=du.visible=fu.visible=uu.visible=_u.visible=xu.visible=!1,ne("#kitchen").hidden=!f,document.body.classList.toggle("cooking",f),Ar.clippingPlanes=r?[]:o?iS:a?sS:l?xg:c?rS:Dt===8?xg:[],document.body.classList.toggle("single",d||f||c||l||a||o||r),document.body.classList.toggle("dark",li),ne("#actions").hidden=!d,zg.forEach((_,T)=>Ws(_,Xe===T)),lS.forEach((_,T)=>Ws(_,T===Dt+1)),xS.forEach((_,T)=>Ws(_,T===Ua)),Bp.hidden=e,ne("#spots").hidden=!e,ne("#wall").disabled=e||n,ne("#label").disabled=e,Ws(ne("#wall"),!La),Ws(ne("#label"),ul),Ws(ne("#open"),Mo),ne("#open").textContent=Mo?"\u81EA\u52A8\u95E8":"\u5C55\u793A\u5F00\u95E8",ne("#hint").textContent=e?"\u62D6\u52A8\u73AF\u987E \xB7 \u4E0B\u65B9\u5207\u6362\u7AD9\u4F4D":i<680?"\u53CC\u6307\u7F29\u653E \xB7 \u70B9\u51FB\u4E0B\u65B9\u5207\u6362\u623F\u95F4":n?"\u70B9\u9662\u5B50\u8D70\u52A8 \xB7 \u62D6\u52A8\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E":Dt<0?"\u70B9\u9662\u5B50\u8D70\u52A8 \xB7 \u62D6\u52A8\u65CB\u8F6C \xB7 \u53F3\u952E\u5E73\u79FB":Zn[Dt][0]+"   "+Zn[Dt][3]/Lp+" \xD7 "+Zn[Dt][4]/Lp+" m  \xB7  \u70B9\u51FB\u5168\u5C4B\u8FD4\u56DE",!e&&Dt<0&&(Ri||ci)&&(ne("#hint").textContent=ci?"\u65CB\u8F6C\u67E5\u770B\u5916\u89C2 \xB7 \u9009\u62E9\u697C\u5C42\u8FDB\u5165\u5C0F\u5C4B":"\u4E8C\u697C \xB7 \u70B9\u623F\u95F4\u540D\u79F0\u8BA9\u963F\u6C50\u8FC7\u53BB"),r&&ve.ui(),o&&Mi.ui(),a&&cn.ui(),l&&kn.ui(),c&&Ve.ui(),f&&We.ui(),mS();let u=e?nl:qi;if(d){ne("#hint").textContent=_s?qs?"\u6B63\u5728\u64AD\u653E \xB7 \u6D77\u8FB9\u7684\u665A\u971E":"\u7535\u89C6\u5DF2\u5173\u95ED":Me.status();for(let _ of document.querySelectorAll("[data-do]")){let T=_.dataset.do;Ws(_,T==="light"?Nn[1]:T==="tv"?_s:T==="screen"?qs:T===Me.seat||T===document.documentElement.dataset.act),T==="sofa"&&(_.textContent=Me.seat?"\u8D77\u8EAB":"\u5750\u6C99\u53D1"),T==="sofa"&&(_.onclick=()=>vu(Me.seat?"stand":"sofa")),T==="light"&&(_.textContent=Nn[1]?"\u5F00\u706F":"\u5173\u706F"),T==="tv"&&(_.textContent=_s?"\u8F6C\u56DE\u6765":"\u770B\u7535\u89C6"),T==="screen"&&(_.textContent=qs?"\u5173\u7535\u89C6":"\u5F00\u7535\u89C6"),_.hidden=T==="screen"&&!_s}}let p=me.route&&!n&&!e&&!wo,g=r&&Dp&&!n&&Xt===6;ne("#yardZoom").hidden=n,ne("#yardZoom").textContent=g?"\u5168\u666F":"\u8DDF\u968F";let b=g?ve.fish.getWorldPosition(new H):null,[,m,h,x,v]=p?["",me.point.x-244,me.point.z-175,488,350]:g?["",b.x-300,b.z-220,600,440]:Dt<0&&Ri||d||f?["",0,0,960,576]:Dt<0||r?["",0,0,960+fo,1032]:Zn[Dt],y=m+x/2,S=h+v/2;if(e)nl.position.set(...Fg[Ua].slice(0,3)),nl.rotation.set(vi,-fi,0,"YXZ"),nl.aspect=i/t,nl.fov=Mu(72/bo,26,100);else{let _=iu(yo(fi)*gs(vi),yo(vi),gs(fi)*gs(vi)),T=iu(gs(fi),0,-yo(fi)),w=_.clone().cross(T),R=ne("header").getBoundingClientRect().bottom+28,N=ne("footer").getBoundingClientRect().top-10,A=x*Math.abs(T.x)+v*Math.abs(T.z),F=x*Math.abs(w.x)+v*Math.abs(w.z)+w.y*((ci?470:vo)+(Dt<0?35:12));Ia=Math.min((i-36)/(A+38),Math.max(100,N-R)/(F+14))*bo;let k=iu(y,(p?me.point.y:Ri?Xn:0)+(n?0:ci?207:73),S).addScaledVector(T,gl).addScaledVector(w,xl+(R+N-t)/2/Ia);qi.position.copy(k).addScaledVector(_,2700),qi.up.copy(w),qi.lookAt(k),qi.right=i/(2*Ia),qi.left=-qi.right,qi.top=t/(2*Ia),qi.bottom=-qi.top}u.updateProjectionMatrix(),u.updateMatrixWorld();let E=_=>_===6&&kn.active||_===2&&Ve.inAction||_===1&&ze==="rain";Pp.forEach((_,T)=>_(Mo&&!E(T)?1:me.door(T)));for(let{g:_,headers:T,x:w,z:R,vertical:N,side:A}of He){_.visible=ci||_.position.y===Xn===Ri;let F=N?(w-y)*yo(fi):(R-S)*gs(fi),k=Dt<0?A!==0&&F<-10:F<-12;_.scale.y=e||ci?1:n?.04:me.route?A&&k&&!(w===960&&N)?1:.16:!La||k?1:A?.115:.19;for(let G of T)G.visible=_.scale.y===1}for(let _ of Ra.snow)_.visible=ve.snowDepth>0;mg.userData.snow.visible=ve.snowDepth>0,mg.visible=He[1].g.visible&&He[1].g.scale.y===1,ve.trim.visible=He[3].g.scale.y===1,ve.coverView();for(let _ of tS)_.visible=o;Mi.cut(He[6].g.scale.y===1,He[9].g.scale.y===1);for(let _ of eS)_.visible=a;cn.cut(He[8].g.scale.y===1,He[9].g.scale.y===1,He[1].g.scale.y===1);for(let _ of nS)_.visible=l;kn.cut(He[15].g.scale.y===1,He[13].g.scale.y===1,He[16].g.scale.y===1),Ve.cut(He[12].g.scale.y===1,He[4].g.scale.y===1),We.cut(He[1].g.scale.y===1,He[7].g.scale.y===1),ll.visible=e,qn.west.scale.y=He[4].g.scale.y,qn.north.scale.y=He[0].g.scale.y,yu.position.set(Me.pos.x,Me.pos.y-.21,Me.pos.z),yu.visible=Me.fish.visible&&!Me.seat,Lg.update({night:li,wind:Yn,weather:ze}),KM(ze,Yn,Tr.visible,ve.shelter),qn.update(Yn,Number(li),qs),qn.cut(d&&La&&!n&&gs(fi)>.2&&vi<1.04,He[0].g.scale.y===1,He[6].g.scale.y===1),Si.intensity=li?.58:1.94,_g[0].intensity=li?1.16:1.94,Si.color.setHex(li?7773951:16772566),_g[0].color.setHex(li?8886766:16776447),ze!=="clear"&&(Si.intensity*=ze==="rain"?.42:ze==="snow"?.78:.68,li||Si.color.setHex(ze==="rain"?11389163:15003647));let C=String(ve.snowDepth>0)+String(Dt)+Ri+ci+(vi<1.04)+He.map(_=>_.g.scale.y).join("/")+Mo;Ar.shadowMap.needsUpdate=Mg!==C,Mg=C,I1(Ze,li),ne("#daytime").textContent=li?"\u5207\u767D\u5929":"\u5207\u591C\u665A",ne("#kLight").textContent=Nn[3]?"\u5F00\u706F":"\u5173\u706F",document.documentElement.dataset.lights=Nn.map(_=>+!_).join(""),Tr.visible&&ve.clearSight(u,ve.fish),Ar.render(Ze,u);let M=ul&&!e&&!ci&&Dt<0&&!me.route;Og.hidden=!M,M&&fS.forEach((_,T)=>{let[w,R]=cS[T],N=iu(w,Ri?200:8,R).project(u),A=(1+N.x)*i*.5,F=(1-N.y)*t*.5;_.style.left=A+"px",_.style.top=F+"px",_.hidden=oo(T)!==Ri||F<73||F>t-93||A<25||A>i-25}),document.documentElement.dataset.ready="yes"}var Np,kp,Yi=new Map,Sg=()=>{let[i,t]=[...Yi.values()];return Math.hypot(i.x-t.x,i.y-t.y)};vs.oncontextmenu=i=>i.preventDefault();vs.onpointerdown=i=>{vs.setPointerCapture(i.pointerId),Yi.set(i.pointerId,i),Np=i,kp=Yi.size>1};vs.onpointermove=i=>{let t=Yi.get(i.pointerId);if(!t){i.pointerType==="mouse"&&Dt>=0&&Dt<=6&&(vs.style.cursor=Ug(i,!1)?"pointer":"grab");return}Math.hypot(i.x-Np.x,i.y-Np.y)>5&&(kp=!0);let e=i.x-t.x,n=i.y-t.y,s=Yi.size===2?Sg():0;if(Yi.set(i.pointerId,i),s)return Tu(Sg()/s);Xe===2?(fi-=e*.005,vi=Mu(vi+n*.005,-1.32,1.32)):i.buttons===2||i.shiftKey||Xe===1?(gl-=e/Ia,xl+=n/Ia):(fi-=e*.006,vi=Mu(vi+n*.006,.22,1.55)),Ue()};vs.onpointerup=i=>{i.button===0&&!kp&&Yi.size===1&&Xe!==2&&Dt>=-1&&Dt<=6&&Ug(i,!0),Yi.delete(i.pointerId)};vs.onlostpointercapture=vs.onpointercancel=i=>Yi.delete(i.pointerId);vs.onwheel=i=>{i.preventDefault(),Tu(Math.exp(-i.deltaY*.0014))};addEventListener("keydown",i=>{ne("#china").open||(i.key==="Escape"||i.key==="Home")&&ne("#reset").click()});function Gg(){Ar.setPixelRatio(Math.min(devicePixelRatio,2)),Ar.setSize(innerWidth,innerHeight,!1),Ue()}addEventListener("resize",Gg);Gg();var bg=["#bedroom","#living","#bath","#kitchen","#entry","#play","#yard","#terrace","#guest"].indexOf(location.hash),Hg="xihe.salon.home.v2",wg=0,Tg="";function zp(){let i={room:Xt>=0?Xt:me.route?.rooms[0],dim:li,weather:ze,off:[...Nn],winter:Ve.everyday,food:We.snapshot(),snow:ve.snowState,tv:qs},t=JSON.stringify(i);if(t!==Tg)try{localStorage.setItem(Hg,t),Tg=t}catch{document.documentElement.dataset.save="unavailable"}}function yS(){let i;try{i=JSON.parse(localStorage.getItem(Hg))}catch{return}!i||!Number.isInteger(i.room)||!Zn[i.room]||(Xt=i.room,li=i.dim===!0,qs=i.tv!==!1,Array.isArray(i.off)&&Nn.forEach((t,e)=>Nn[e]=i.off[e]===!0),["clear","cloud","snow","rain"].includes(i.weather)&&(ze=i.weather),ne("#weather").value=ze,document.body.dataset.weather=ze,Ve.dress(i.winter===!0),We.restore(i.food),ve.restore(i.snow))}yS();bg>=0&&(Xt=bg);Xt===6&&ze==="snow"&&Ve.weatherDress(!0);Xt===3&&We.update(0,Yn);Da(Xt);addEventListener("pagehide",zp);addEventListener("visibilitychange",()=>{document.hidden&&zp()});addEventListener("hashchange",()=>To(location.hash==="#terrace"?7:location.hash==="#guest"?8:location.hash==="#yard"?6:location.hash==="#play"?5:location.hash==="#entry"?4:location.hash==="#bath"?2:location.hash==="#bedroom"?0:location.hash==="#kitchen"?3:1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
