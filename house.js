var y0=0,Hu=1,v0=2;var Hr=1,M0=2,na=3,As=0,zn=1,In=2,es=0,Dr=1,wc=2,Wu=3,Xu=4,S0=5;var Qs=100,b0=101,w0=102,T0=103,A0=104,E0=200,C0=201,R0=202,I0=203,zl=204,Vl=205,P0=206,L0=207,D0=208,U0=209,N0=210,F0=211,O0=212,B0=213,k0=214,Gl=0,Hl=1,Wl=2,Ur=3,Xl=4,ql=5,Yl=6,Zl=7,qu=0,z0=1,V0=2,Fi=0,Yu=1,Zu=2,ju=3,Ju=4,$u=5,Ku=6,Qu=7,Lu="attached",G0="detached",td=300,sr=301,Wr=302,bh=303,wh=304,Tc=306,jl=1e3,ji=1001,Jl=1002,Ze=1003,H0=1004;var Ac=1005;var _n=1006,Th=1007;var rr=1008;var Wn=1009,ed=1010,nd=1011,ia=1012,Ah=1013,Oi=1014,fi=1015,ns=1016,Eh=1017,Ch=1018,sa=1020,id=35902,sd=35899,rd=1021,od=1022,ui=1023,Ji=1026,or=1027,Rh=1028,Ih=1029,Xr=1030,Ph=1031;var Lh=1033,Ec=33776,Cc=33777,Rc=33778,Ic=33779,Dh=35840,Uh=35841,Nh=35842,Fh=35843,Oh=36196,Bh=37492,kh=37496,zh=37488,Vh=37489,Gh=37490,Hh=37491,Wh=37808,Xh=37809,qh=37810,Yh=37811,Zh=37812,jh=37813,Jh=37814,$h=37815,Kh=37816,Qh=37817,tf=37818,ef=37819,nf=37820,sf=37821,rf=36492,of=36494,af=36495,cf=36283,lf=36284,hf=36285,ff=36286,W0=2200,X0=2201,q0=2202,Xa=2300,$l=2301,kl=2302,Du=2303,Ir=2400,Pr=2401,qa=2402,uf=2500,Y0=2501;var Z0=3200;var ad=0,j0=1,Ds="",He="srgb",Nr="srgb-linear",Ya="linear",Me="srgb";var Rr=7680;var Uu=519,J0=512,$0=513,K0=514,df=515,Q0=516,tm=517,pf=518,em=519,Kl=35044,cd=35048;var ld="300 es",Di=2e3,Vo=2001;function Ng(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=Za("canvas");return i.style.display="block",i}var Fp={},Go=null;function ja(...i){let t="THREE."+i.shift();Go?Go("log",t,...i):console.log(t,...i)}function im(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=im(i);let t="THREE."+i.shift();if(Go)Go("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=im(i);let t="THREE."+i.shift();if(Go)Go("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ja(...i){let t=i.join(" ");t in Fp||(Fp[t]=!0,Qt(...i))}function sm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rm={[Gl]:Hl,[Wl]:Yl,[Xl]:Zl,[Ur]:ql,[Hl]:Gl,[Yl]:Wl,[Zl]:Xl,[ql]:Ur},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Op=1234567,Va=Math.PI/180,Ho=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function Og(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Bg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ga(i,t,e){return(1-e)*i+e*t}function kg(i,t,e,n){return Ga(i,t,1-Math.exp(-e*n))}function zg(i,t=1){return t-Math.abs(hd(i,t*2)-t)}function Vg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wg(i,t){return i+Math.random()*(t-i)}function Xg(i){return i*(.5-Math.random())}function qg(i){i!==void 0&&(Op=i);let t=Op+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yg(i){return i*Va}function Zg(i){return i*Ho}function jg(i){return(i&i-1)===0&&i!==0}function Jg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $g(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bt={DEG2RAD:Va,RAD2DEG:Ho,generateUUID:yi,clamp:le,euclideanModulo:hd,mapLinear:Og,inverseLerp:Bg,lerp:Ga,damp:kg,pingpong:zg,smoothstep:Vg,smootherstep:Gg,randInt:Hg,randFloat:Wg,randFloatSpread:Xg,seededRandom:qg,degToRad:Yg,radToDeg:Zg,isPowerOfTwo:jg,ceilPowerOfTwo:Jg,floorPowerOfTwo:$g,setQuaternionFromProperEuler:Kg,normalize:be,denormalize:Li},Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],m=r[o+1],g=r[o+2],S=r[o+3];if(d!==S||l!==u||c!==m||h!==g){let p=l*u+c*m+h*g+d*S;p<0&&(u=-u,m=-m,g=-g,S=-S,p=-p);let f=1-a;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);f=Math.sin(f*x)/v,a=Math.sin(a*x)/v,l=l*f+u*a,c=c*f+m*a,h=h*f+g*a,d=d*f+S*a}else{l=l*f+u*a,c=c*f+m*a,h=h*f+g*a,d=d*f+S*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-a*m,t[e+2]=c*g+h*m+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new W,Bp=new Be,oe=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],S=s[0],p=s[3],f=s[6],x=s[1],v=s[4],M=s[7],w=s[2],E=s[5],C=s[8];return r[0]=o*S+a*x+l*w,r[3]=o*p+a*v+l*E,r[6]=o*f+a*M+l*C,r[1]=c*S+h*x+d*w,r[4]=c*p+h*v+d*E,r[7]=c*f+h*M+d*C,r[2]=u*S+m*x+g*w,r[5]=u*p+m*v+g*E,r[8]=u*f+m*M+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,m=c*r-o*l,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=d*S,t[1]=(s*c-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=m*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ru.makeScale(t,e)),this}rotate(t){return this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new oe,kp=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=zo(s.r),s.g=zo(s.g),s.b=zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ja("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ja("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:Ya,toXYZ:kp,fromXYZ:zp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:kp,fromXYZ:zp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var ge=Qg();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bo,Ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bo===void 0&&(bo=Za("canvas")),bo.width=t.width,bo.height=t.height;let s=bo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Za("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tx=0,Wo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var ex=0,au=new W,kn=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ji,s=ji,r=_n,o=rr,a=ui,l=Wn,c=i.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=yi(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jl:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jl:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=td;kn.DEFAULT_ANISOTROPY=1;var Ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],S=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(m+1)/2,w=(f+1)/2,E=(h+u)/4,C=(d+S)/4,y=(g+p)/4;return v>M&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=C/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=y/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-S)/x,this.z=(u-h)/x,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new kn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var he=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,m,g,S,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,m,g,S,p)}set(t,e,n,s,r,o,a,l,c,h,d,u,m,g,S,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=S,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wo.setFromMatrixColumn(t,0).length(),r=1/wo.setFromMatrixColumn(t,1).length(),o=1/wo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*d,g=a*h,S=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-S*c,e[9]=-a*l,e[2]=S-u*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,g=c*h,S=c*d;e[0]=u+S*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=S+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,g=c*h,S=c*d;e[0]=u-S*a,e[4]=-o*d,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=S-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*d,g=a*h,S=a*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+S,e[1]=l*d,e[5]=S*c+u,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=S-u*d,e[8]=g*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-S*d}else if(t.order==="XZY"){let u=o*l,m=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+S,e[5]=o*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=a*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nx,t,ix)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ys.crossVectors(n,oi),Ys.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ys.crossVectors(n,oi)),Ys.normalize(),fl.crossVectors(oi,Ys),s[0]=Ys.x,s[4]=fl.x,s[8]=oi.x,s[1]=Ys.y,s[5]=fl.y,s[9]=oi.y,s[2]=Ys.z,s[6]=fl.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],S=n[6],p=n[10],f=n[14],x=n[3],v=n[7],M=n[11],w=n[15],E=s[0],C=s[4],y=s[8],_=s[12],T=s[1],b=s[5],R=s[9],N=s[13],A=s[2],O=s[6],V=s[10],G=s[14],X=s[3],U=s[7],$=s[11],ot=s[15];return r[0]=o*E+a*T+l*A+c*X,r[4]=o*C+a*b+l*O+c*U,r[8]=o*y+a*R+l*V+c*$,r[12]=o*_+a*N+l*G+c*ot,r[1]=h*E+d*T+u*A+m*X,r[5]=h*C+d*b+u*O+m*U,r[9]=h*y+d*R+u*V+m*$,r[13]=h*_+d*N+u*G+m*ot,r[2]=g*E+S*T+p*A+f*X,r[6]=g*C+S*b+p*O+f*U,r[10]=g*y+S*R+p*V+f*$,r[14]=g*_+S*N+p*G+f*ot,r[3]=x*E+v*T+M*A+w*X,r[7]=x*C+v*b+M*O+w*U,r[11]=x*y+v*R+M*V+w*$,r[15]=x*_+v*N+M*G+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],S=t[7],p=t[11],f=t[15],x=l*m-c*u,v=a*m-c*d,M=a*u-l*d,w=o*m-c*h,E=o*u-l*h,C=o*d-a*h;return e*(S*x-p*v+f*M)-n*(g*x-p*w+f*E)+s*(g*v-S*w+f*C)-r*(g*M-S*E+p*C)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],S=t[13],p=t[14],f=t[15],x=e*a-n*o,v=e*l-s*o,M=e*c-r*o,w=n*l-s*a,E=n*c-r*a,C=s*c-r*l,y=h*S-d*g,_=h*p-u*g,T=h*f-m*g,b=d*p-u*S,R=d*f-m*S,N=u*f-m*p,A=x*N-v*R+M*b+w*T-E*_+C*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/A;return t[0]=(a*N-l*R+c*b)*O,t[1]=(s*R-n*N-r*b)*O,t[2]=(S*C-p*E+f*w)*O,t[3]=(u*E-d*C-m*w)*O,t[4]=(l*T-o*N-c*_)*O,t[5]=(e*N-s*T+r*_)*O,t[6]=(p*M-g*C-f*v)*O,t[7]=(h*C-u*M+m*v)*O,t[8]=(o*R-a*T+c*y)*O,t[9]=(n*T-e*R-r*y)*O,t[10]=(g*E-S*M+f*x)*O,t[11]=(d*M-h*E-m*x)*O,t[12]=(a*_-o*b-l*y)*O,t[13]=(e*b-n*_+s*y)*O,t[14]=(S*v-g*w-p*x)*O,t[15]=(h*w-d*v+u*x)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,m=r*h,g=r*d,S=o*h,p=o*d,f=a*d,x=l*c,v=l*h,M=l*d,w=n.x,E=n.y,C=n.z;return s[0]=(1-(S+f))*w,s[1]=(m+M)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(m-M)*E,s[5]=(1-(u+f))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(g+v)*C,s[9]=(p-x)*C,s[10]=(1-(u+S))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let o=wo.set(s[0],s[1],s[2]).length(),a=wo.set(s[4],s[5],s[6]).length(),l=wo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ri.copy(this);let c=1/o,h=1/a,d=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=d,Ri.elements[9]*=d,Ri.elements[10]*=d,e.setFromRotationMatrix(Ri),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Di,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===Di)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Vo)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===Di)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Vo)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wo=new W,Ri=new he,nx=new W(0,0,0),ix=new W(1,1,1),Ys=new W,fl=new W,oi=new W,Vp=new he,Gp=new Be,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gp.setFromEuler(this),this.setFromQuaternion(Gp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sx=0,Hp=new W,To=new Be,ys=new he,ul=new W,Pa=new W,rx=new W,ox=new Be,Wp=new W(1,0,0),Xp=new W(0,1,0),qp=new W(0,0,1),Yp={type:"added"},ax={type:"removed"},Ao={type:"childadded",child:null},cu={type:"childremoved",child:null},Fe=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new nn,n=new Be,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new oe}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.multiply(To),this}rotateOnWorldAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.premultiply(To),this}rotateX(t){return this.rotateOnAxis(Wp,t)}rotateY(t){return this.rotateOnAxis(Xp,t)}rotateZ(t){return this.rotateOnAxis(qp,t)}translateOnAxis(t,e){return Hp.copy(t).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wp,t)}translateY(t){return this.translateOnAxis(Xp,t)}translateZ(t){return this.translateOnAxis(qp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ul.copy(t):ul.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Pa,ul,this.up):ys.lookAt(ul,Pa,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),To.setFromRotationMatrix(ys),this.quaternion.premultiply(To.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yp),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ax),cu.child=t,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yp),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,rx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new W(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},cx={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),f=this._getHandJoint(c,S);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},dl={h:0,s:0,l:0};function lu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=hd(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lu(o,r,t+1/3),this.g=lu(o,r,t),this.b=lu(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=om[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ge.workingToColorSpace(Rn.copy(this),t),Math.round(le(Rn.r*255,0,255))*65536+Math.round(le(Rn.g*255,0,255))*256+Math.round(le(Rn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=He){ge.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zs),this.setHSL(Zs.h+t,Zs.s+e,Zs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zs),t.getHSL(dl);let n=Ga(Zs.h,dl.h,e),s=Ga(Zs.s,dl.s,e),r=Ga(Zs.l,dl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new te;te.NAMES=om;var Ka=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new W,vs=new W,hu=new W,Ms=new W,Eo=new W,Co=new W,Zp=new W,fu=new W,uu=new W,du=new W,pu=new Ne,mu=new Ne,gu=new Ne,ws=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),vs.subVectors(n,e),hu.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(vs),l=Ii.dot(hu),c=vs.dot(vs),h=vs.dot(hu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ms.x),l.addScaledVector(o,Ms.y),l.addScaledVector(a,Ms.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,n),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),vs.subVectors(t,e),Ii.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Ii.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Eo.subVectors(s,n),Co.subVectors(r,n),fu.subVectors(t,n);let l=Eo.dot(fu),c=Co.dot(fu);if(l<=0&&c<=0)return e.copy(n);uu.subVectors(t,s);let h=Eo.dot(uu),d=Co.dot(uu);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Eo,o);du.subVectors(t,r);let m=Eo.dot(du),g=Co.dot(du);if(g>=0&&m<=g)return e.copy(r);let S=m*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Co,a);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Zp.subVectors(r,s),a=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(Zp,a);let f=1/(p+S+u);return o=S*f,a=u*f,e.copy(n).addScaledVector(Eo,o).addScaledVector(Co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pl.copy(n.boundingBox)),pl.applyMatrix4(t.matrixWorld),this.union(pl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(La),ml.subVectors(this.max,La),Ro.subVectors(t.a,La),Io.subVectors(t.b,La),Po.subVectors(t.c,La),js.subVectors(Io,Ro),Js.subVectors(Po,Io),Tr.subVectors(Ro,Po);let e=[0,-js.z,js.y,0,-Js.z,Js.y,0,-Tr.z,Tr.y,js.z,0,-js.x,Js.z,0,-Js.x,Tr.z,0,-Tr.x,-js.y,js.x,0,-Js.y,Js.x,0,-Tr.y,Tr.x,0];return!xu(e,Ro,Io,Po,ml)||(e=[1,0,0,0,1,0,0,0,1],!xu(e,Ro,Io,Po,ml))?!1:(gl.crossVectors(js,Js),e=[gl.x,gl.y,gl.z],xu(e,Ro,Io,Po,ml))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ss=[new W,new W,new W,new W,new W,new W,new W,new W],Pi=new W,pl=new Ui,Ro=new W,Io=new W,Po=new W,js=new W,Js=new W,Tr=new W,La=new W,ml=new W,gl=new W,Ar=new W;function xu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ar.fromArray(i,r);let a=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),l=t.dot(Ar),c=e.dot(Ar),h=n.dot(Ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var en=new W,xl=new Lt,lx=0,Qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xl.fromBufferAttribute(this,e),xl.applyMatrix3(t),this.setXY(e,xl.x,xl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}};var Fr=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qa=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},hx=new Ui,Da=new W,_u=new W,Ki=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Da.subVectors(t,this.center);let e=Da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Da,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_u.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Da.copy(t.center).add(_u)),this.expandByPoint(Da.copy(t.center).sub(_u))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fx=0,_i=new he,yu=new Fe,Lo=new W,ai=new Ui,Ua=new Ui,pn=new W,Pe=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ng(t)?Qa:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return yu.lookAt(t),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ua.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ai.min,Ua.min),ai.expandByPoint(pn),pn.addVectors(ai.max,Ua.max),ai.expandByPoint(pn)):(ai.expandByPoint(Ua.min),ai.expandByPoint(Ua.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(Lo.fromBufferAttribute(t,c),pn.add(Lo)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<n.count;y++)a[y]=new W,l[y]=new W;let c=new W,h=new W,d=new W,u=new Lt,m=new Lt,g=new Lt,S=new W,p=new W;function f(y,_,T){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,T),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,_),g.fromBufferAttribute(r,T),h.sub(c),d.sub(c),m.sub(u),g.sub(u);let b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(b),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(b),a[y].add(S),a[_].add(S),a[T].add(S),l[y].add(p),l[_].add(p),l[T].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,_=x.length;y<_;++y){let T=x[y],b=T.start,R=T.count;for(let N=b,A=b+R;N<A;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new W,M=new W,w=new W,E=new W;function C(y){w.fromBufferAttribute(s,y),E.copy(w);let _=a[y];v.copy(_),v.sub(w.multiplyScalar(w.dot(_))).normalize(),M.crossVectors(E,_);let b=M.dot(l[y])<0?-1:1;o.setXYZW(y,v.x,v.y,v.z,b)}for(let y=0,_=x.length;y<_;++y){let T=x[y],b=T.start,R=T.count;for(let N=b,A=b+R;N<A;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,d=new W;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),S=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let S=0,p=l.length;S<p;S++){a.isInterleavedBufferAttribute?m=l[S]*a.data.stride+a.offset:m=l[S]*h;for(let f=0;f<h;f++)u[g++]=c[m++]}return new Qe(u,h,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new W,Yo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ux=0,Es=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Dr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Vl,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==As&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Vl&&(n.blendDst=this.blendDst),this.blendEquation!==Qs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zo=class extends Es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Do,Na=new W,Uo=new W,No=new W,Fo=new Lt,Fa=new Lt,am=new he,_l=new W,Oa=new W,yl=new W,jp=new Lt,vu=new Lt,Jp=new Lt,ec=class extends Fe{constructor(t=new Zo){if(super(),this.isSprite=!0,this.type="Sprite",Do===void 0){Do=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tc(e,5);Do.setIndex([0,1,2,0,2,3]),Do.setAttribute("position",new Yo(n,3,0,!1)),Do.setAttribute("uv",new Yo(n,2,3,!1))}this.geometry=Do,this.material=t,this.center=new Lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Uo.setFromMatrixScale(this.matrixWorld),am.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Uo.multiplyScalar(-No.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;vl(_l.set(-.5,-.5,0),No,o,Uo,s,r),vl(Oa.set(.5,-.5,0),No,o,Uo,s,r),vl(yl.set(.5,.5,0),No,o,Uo,s,r),jp.set(0,0),vu.set(1,0),Jp.set(1,1);let a=t.ray.intersectTriangle(_l,Oa,yl,!1,Na);if(a===null&&(vl(Oa.set(-.5,.5,0),No,o,Uo,s,r),vu.set(0,1),a=t.ray.intersectTriangle(_l,yl,Oa,!1,Na),a===null))return;let l=t.ray.origin.distanceTo(Na);l<t.near||l>t.far||e.push({distance:l,point:Na.clone(),uv:ws.getInterpolation(Na,_l,Oa,yl,jp,vu,Jp,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function vl(i,t,e,n,s,r){Fo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fa.x=r*Fo.x-s*Fo.y,Fa.y=s*Fo.x+r*Fo.y):Fa.copy(Fo),i.copy(t),i.x+=Fa.x,i.y+=Fa.y,i.applyMatrix4(am)}var bs=new W,Mu=new W,Ml=new W,$s=new W,Su=new W,Sl=new W,bu=new W,jo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mu.copy(t).add(e).multiplyScalar(.5),Ml.copy(e).sub(t).normalize(),$s.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ml),a=$s.dot(this.direction),l=-$s.dot(Ml),c=$s.lengthSq(),h=Math.abs(1-o*o),d,u,m,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let S=1/h;d*=S,u*=S,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mu).addScaledVector(Ml,u),m}intersectSphere(t,e){bs.subVectors(t.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){Su.subVectors(e,t),Sl.subVectors(n,t),bu.crossVectors(Su,Sl);let o=this.direction.dot(bu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$s.subVectors(this.origin,t);let l=a*this.direction.dot(Sl.crossVectors($s,Sl));if(l<0)return null;let c=a*this.direction.dot(Su.cross($s));if(c<0||l+c>o)return null;let h=-a*$s.dot(bu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$p=new he,Er=new jo,bl=new Ki,Kp=new W,wl=new W,Tl=new W,Al=new W,wu=new W,El=new W,Qp=new W,Cl=new W,zt=class extends Fe{constructor(t=new Pe,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(wu.fromBufferAttribute(d,t),o?El.addScaledVector(wu,h):El.addScaledVector(wu.sub(e),h))}e.add(El)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),Er.copy(t.ray).recast(t.near),!(bl.containsPoint(Er.origin)===!1&&(Er.intersectSphere(bl,Kp)===null||Er.origin.distanceToSquared(Kp)>(t.far-t.near)**2))&&($p.copy(r).invert(),Er.copy(t.ray).applyMatrix4($p),!(n.boundingBox!==null&&Er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Er)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=u.length;g<S;g++){let p=u[g],f=o[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,w=v;M<w;M+=3){let E=a.getX(M),C=a.getX(M+1),y=a.getX(M+2);s=Rl(this,f,t,n,c,h,d,E,C,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),S=Math.min(a.count,m.start+m.count);for(let p=g,f=S;p<f;p+=3){let x=a.getX(p),v=a.getX(p+1),M=a.getX(p+2);s=Rl(this,o,t,n,c,h,d,x,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=u.length;g<S;g++){let p=u[g],f=o[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,w=v;M<w;M+=3){let E=M,C=M+1,y=M+2;s=Rl(this,f,t,n,c,h,d,E,C,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let p=g,f=S;p<f;p+=3){let x=p,v=p+1,M=p+2;s=Rl(this,o,t,n,c,h,d,x,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function dx(i,t,e,n,s,r,o,a){let l;if(t.side===zn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===As,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:i}}function Rl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wl),i.getVertexPosition(l,Tl),i.getVertexPosition(c,Al);let h=dx(i,t,e,n,wl,Tl,Al,Qp);if(h){let d=new W;ws.getBarycoord(Qp,wl,Tl,Al,d),s&&(h.uv=ws.getInterpolatedAttribute(s,a,l,c,d,new Lt)),r&&(h.uv1=ws.getInterpolatedAttribute(r,a,l,c,d,new Lt)),o&&(h.normal=ws.getInterpolatedAttribute(o,a,l,c,d,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};ws.getNormal(wl,Tl,Al,u.normal),h.face=u,h.barycoord=d}return h}var t0=new W,e0=new Ne,n0=new Ne,px=new W,i0=new he,Il=new W,Tu=new Ki,s0=new he,Au=new jo,nc=class extends zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ui),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Il),this.boundingBox.expandByPoint(Il)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ki),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Il),this.boundingSphere.expandByPoint(Il)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tu.copy(this.boundingSphere),Tu.applyMatrix4(s),t.ray.intersectsSphere(Tu)!==!1&&(s0.copy(s).invert(),Au.copy(t.ray).applyMatrix4(s0),!(this.boundingBox!==null&&Au.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Au)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===G0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;e0.fromBufferAttribute(s.attributes.skinIndex,t),n0.fromBufferAttribute(s.attributes.skinWeight,t),t0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=n0.getComponent(r);if(o!==0){let a=e0.getComponent(r);i0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(px.copy(t0).applyMatrix4(i0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Jo=class extends Fe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ze,h=Ze,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},r0=new he,mx=new he,ic=class i{constructor(t=[],e=[]){this.uuid=yi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new he;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:mx;r0.multiplyMatrices(a,e[r]),r0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Qi(e,t,t,ui,fi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Qt("Skeleton: No bone found with UUID:",r),o=new Jo),this.bones.push(o),this.boneInverses.push(new he().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},tr=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oo=new he,o0=new he,Pl=[],a0=new Ui,gx=new he,Ba=new zt,ka=new Ki,Ni=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),a0.copy(t.boundingBox).applyMatrix4(Oo),this.boundingBox.union(a0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),ka.copy(t.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(n),t.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oo),o0.multiplyMatrices(n,Oo),Ba.matrixWorld=o0,Ba.raycast(t,Pl);for(let o=0,a=Pl.length;o<a;o++){let l=Pl[o];l.instanceId=r,l.object=this,e.push(l)}Pl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Rh,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Eu=new W,xx=new W,_x=new oe,pe=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Eu.subVectors(n,e).cross(xx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Eu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_x.getNormalMatrix(t),s=this.coplanarPoint(Eu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cr=new Ki,yx=new Lt(.5,.5),Ll=new W,$o=class{constructor(t=new pe,e=new pe,n=new pe,s=new pe,r=new pe,o=new pe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],S=r[9],p=r[10],f=r[11],x=r[12],v=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,m-h,f-g,w-x).normalize(),s[1].setComponents(c+o,m+h,f+g,w+x).normalize(),s[2].setComponents(c+a,m+d,f+S,w+v).normalize(),s[3].setComponents(c-a,m-d,f-S,w-v).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,m-u,f-p,w-M).normalize();else if(s[4].setComponents(c-l,m-u,f-p,w-M).normalize(),e===Di)s[5].setComponents(c+l,m+u,f+p,w+M).normalize();else if(e===Vo)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let e=yx.distanceTo(t.center);return Cr.radius=.7071067811865476+e,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ll.x=s.normal.x>0?t.max.x:t.min.x,Ll.y=s.normal.y>0?t.max.y:t.min.y,Ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sc=class extends kn{constructor(t=[],e=sr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cs=class extends kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},er=class extends kn{constructor(t,e,n=Oi,s,r,o,a=Ze,l=Ze,c,h=Ji,d=1){if(h!==Ji&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},nh=class extends er{constructor(t,e=Oi,n=sr,s,r,o=Ze,a=Ze,l,c=Ji){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rc=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xe=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(S,p,f,x,v,M,w,E,C,y,_){let T=M/C,b=w/y,R=M/2,N=w/2,A=E/2,O=C+1,V=y+1,G=0,X=0,U=new W;for(let $=0;$<V;$++){let ot=$*b-N;for(let ht=0;ht<O;ht++){let pt=ht*T-R;U[S]=pt*x,U[p]=ot*v,U[f]=A,c.push(U.x,U.y,U.z),U[S]=0,U[p]=0,U[f]=E>0?1:-1,h.push(U.x,U.y,U.z),d.push(ht/C),d.push(1-$/y),G+=1}}for(let $=0;$<y;$++)for(let ot=0;ot<C;ot++){let ht=u+ot+O*$,pt=u+ot+O*($+1),Ct=u+(ot+1)+O*($+1),Et=u+(ot+1)+O*$;l.push(ht,pt,Et),l.push(pt,Ct,Et),X+=6}a.addGroup(m,X,_),m+=X,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oc=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new Lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ts=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],g=0,S=[],p=n/2,f=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(m,2));function x(){let M=new W,w=new W,E=0,C=(e-t)/n;for(let y=0;y<=r;y++){let _=[],T=y/r,b=T*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,A=N*l+a,O=Math.sin(A),V=Math.cos(A);w.x=b*O,w.y=-T*n+p,w.z=b*V,d.push(w.x,w.y,w.z),M.set(O,C,V).normalize(),u.push(M.x,M.y,M.z),m.push(N,1-T),_.push(g++)}S.push(_)}for(let y=0;y<s;y++)for(let _=0;_<r;_++){let T=S[_][y],b=S[_+1][y],R=S[_+1][y+1],N=S[_][y+1];(t>0||_!==0)&&(h.push(T,b,N),E+=3),(e>0||_!==r-1)&&(h.push(b,R,N),E+=3)}c.addGroup(f,E,0),f+=E}function v(M){let w=g,E=new Lt,C=new W,y=0,_=M===!0?t:e,T=M===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,p*T,0),u.push(0,T,0),m.push(.5,.5),g++;let b=g;for(let R=0;R<=s;R++){let A=R/s*l+a,O=Math.cos(A),V=Math.sin(A);C.x=_*V,C.y=p*T,C.z=_*O,d.push(C.x,C.y,C.z),u.push(0,T,0),E.x=O*.5+.5,E.y=V*.5*T+.5,m.push(E.x,E.y),g++}for(let R=0;R<s;R++){let N=w+R,A=b+R;M===!0?h.push(A,A+1,N):h.push(A+1,A,N),y+=3}c.addGroup(f,y,M===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ih=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new W,M=new W,w=new W;for(let E=0;E<e.length;E+=3)m(e[E+0],v),m(e[E+1],M),m(e[E+2],w),l(v,M,w,x)}function l(x,v,M,w){let E=w+1,C=[];for(let y=0;y<=E;y++){C[y]=[];let _=x.clone().lerp(M,y/E),T=v.clone().lerp(M,y/E),b=E-y;for(let R=0;R<=b;R++)R===0&&y===E?C[y][R]=_:C[y][R]=_.clone().lerp(T,R/b)}for(let y=0;y<E;y++)for(let _=0;_<2*(E-y)-1;_++){let T=Math.floor(_/2);_%2===0?(u(C[y][T+1]),u(C[y+1][T]),u(C[y][T])):(u(C[y][T+1]),u(C[y+1][T+1]),u(C[y+1][T]))}}function c(x){let v=new W;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(x),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let x=new W;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let M=p(x)/2/Math.PI+.5,w=f(x)/Math.PI+.5;o.push(M,1-w)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let v=o[x+0],M=o[x+2],w=o[x+4],E=Math.max(v,M,w),C=Math.min(v,M,w);E>.9&&C<.1&&(v<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function m(x,v){let M=x*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function g(){let x=new W,v=new W,M=new W,w=new W,E=new Lt,C=new Lt,y=new Lt;for(let _=0,T=0;_<r.length;_+=9,T+=6){x.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),E.set(o[T+0],o[T+1]),C.set(o[T+2],o[T+3]),y.set(o[T+4],o[T+5]),w.copy(x).add(v).add(M).divideScalar(3);let b=p(w);S(E,T+0,x,b),S(C,T+2,v,b),S(y,T+4,M,b)}}function S(x,v,M,w){w<0&&x.x===1&&(o[v]=x.x-1),M.x===0&&M.z===0&&(o[v]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Lt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new he;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(le(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(le(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ko=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sh=class extends Ko{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Dl=new W,Cu=new fd,Ru=new fd,Iu=new fd,Or=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Dl.subVectors(s[0],s[1]).add(s[0]),c=Dl);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Dl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),S=Math.pow(d.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);S<1e-4&&(S=1),g<1e-4&&(g=S),p<1e-4&&(p=S),Cu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,S,p),Ru.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,S,p),Iu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,S,p)}else this.curveType==="catmullrom"&&(Cu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ru.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Iu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Cu.calc(l),Ru.calc(l),Iu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function c0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function vx(i,t){let e=1-i;return e*e*t}function Mx(i,t){return 2*(1-i)*i*t}function Sx(i,t){return i*i*t}function Ha(i,t,e,n){return vx(i,t)+Mx(i,e)+Sx(i,n)}function bx(i,t){let e=1-i;return e*e*e*t}function wx(i,t){let e=1-i;return 3*e*e*i*t}function Tx(i,t){return 3*(1-i)*i*i*t}function Ax(i,t){return i*i*i*t}function Wa(i,t,e,n,s){return bx(i,t)+wx(i,e)+Tx(i,n)+Ax(i,s)}var ac=class extends li{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wa(t,s.x,r.x,o.x,a.x),Wa(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rh=class extends li{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wa(t,s.x,r.x,o.x,a.x),Wa(t,s.y,r.y,o.y,a.y),Wa(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cc=class extends li{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oh=class extends li{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends li{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ha(t,s.x,r.x,o.x),Ha(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ah=class extends li{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ha(t,s.x,r.x,o.x),Ha(t,s.y,r.y,o.y),Ha(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(c0(a,l.x,c.x,h.x,d.x),c0(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:sh,CatmullRomCurve3:Or,CubicBezierCurve:ac,CubicBezierCurve3:rh,EllipseCurve:Ko,LineCurve:cc,LineCurve3:oh,QuadraticBezierCurve:lc,QuadraticBezierCurve3:ah,SplineCurve:hc}),ch=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nu[s.type]().fromJSON(s))}return this}},Br=class extends ch{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new cc(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new lc(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ac(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new hc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ko(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qo=class extends Br{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Br().fromJSON(s))}return this}};function Ex(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let m=i[u],g=i[u+1];m<a&&(a=m),g<l&&(l=g),m>h&&(h=m),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return fc(r,o,e,a,l,c,0),o}function cm(i,t,e,n,s){let r;if(s===Hx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=l0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=l0(o/n|0,i[o],i[o+1],r);return r&&ta(r,r.next)&&(dc(r),r=r.next),r}function kr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ta(e,e.next)||We(e.prev,e,e.next)===0)){if(dc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fc(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ox(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rx(i,n,s,r):Cx(i)){t.push(l.i,i.i,c.i),dc(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ix(kr(i),t),fc(i,t,e,n,s,r,2)):o===2&&Px(i,t,e,n,s,r):fc(kr(i),t,e,n,s,r,1);break}}}function Cx(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=m&&za(s,a,r,l,o,c,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,m=Math.min(a,l,c),g=Math.min(h,d,u),S=Math.max(a,l,c),p=Math.max(h,d,u),f=Fu(m,g,t,e,n),x=Fu(S,p,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=f&&M&&M.z<=x;){if(v.x>=m&&v.x<=S&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&za(a,h,l,d,c,u,v.x,v.y)&&We(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=m&&M.x<=S&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&za(a,h,l,d,c,u,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=f;){if(v.x>=m&&v.x<=S&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&za(a,h,l,d,c,u,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=m&&M.x<=S&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&za(a,h,l,d,c,u,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ix(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ta(n,s)&&hm(n,e,e.next,s)&&uc(n,s)&&uc(s,n)&&(t.push(n.i,e.i,s.i),dc(e),dc(e.next),e=i=s),e=e.next}while(e!==i);return kr(e)}function Px(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zx(o,a)){let l=fm(o,a);o=kr(o,o.next),l=kr(l,l.next),fc(o,t,e,n,s,r,0),fc(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=cm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kx(c))}s.sort(Dx);for(let r=0;r<s.length;r++)e=Ux(s[r],e);return e}function Dx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ux(i,t){let e=Nx(i,t);if(!e)return t;let n=fm(e,i);return kr(n,n.next),kr(e,e.next)}function Nx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ta(i,e))return e;do{if(ta(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);uc(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Fx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Fx(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Ox(i,t,e,n){let s=i;do s.z===0&&(s.z=Fu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bx(s)}function Bx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Fu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function za(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&lm(i,t,e,n,s,r,o,a)}function zx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vx(i,t)&&(uc(i,t)&&uc(t,i)&&Gx(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||ta(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ta(i,t){return i.x===t.x&&i.y===t.y}function hm(i,t,e,n){let s=Nl(We(i,t,e)),r=Nl(We(i,t,n)),o=Nl(We(e,n,i)),a=Nl(We(e,n,t));return!!(s!==r&&o!==a||s===0&&Ul(i,e,t)||r===0&&Ul(i,n,t)||o===0&&Ul(e,i,n)||a===0&&Ul(e,t,n))}function Ul(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nl(i){return i>0?1:i<0?-1:0}function Vx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function uc(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Gx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fm(i,t){let e=Ou(i.i,i.x,i.y),n=Ou(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function l0(i,t,e,n){let s=Ou(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function dc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ou(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bu=class{static triangulate(t,e,n=2){return Ex(t,e,n)}},Lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];h0(t),f0(n,t);let o=t.length;e.forEach(h0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,f0(n,e[l]);let a=Bu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function h0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function f0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pc=class i extends Pe{constructor(t=new Qo([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Wx,v,M=!1,w,E,C,y;if(f){v=f.getSpacedPoints(h),M=!0,u=!1;let B=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(h,B),E=new W,C=new W,y=new W}u||(p=0,m=0,g=0,S=0);let _=a.extractPoints(c),T=_.shape,b=_.holes;if(!Lr.isClockWise(T)){T=T.reverse();for(let B=0,J=b.length;B<J;B++){let tt=b[B];Lr.isClockWise(tt)&&(b[B]=tt.reverse())}}function N(B){let tt=10000000000000001e-36,Z=B[0];for(let F=1;F<=B.length;F++){let at=F%B.length,Mt=B[at],wt=Mt.x-Z.x,vt=Mt.y-Z.y,k=wt*wt+vt*vt,I=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(Z.x),Math.abs(Z.y)),D=tt*I*I;if(k<=D){B.splice(at,1),F--;continue}Z=Mt}}N(T),b.forEach(N);let A=b.length,O=T;for(let B=0;B<A;B++){let J=b[B];T=T.concat(J)}function V(B,J,tt){return J||ee("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(J,tt)}let G=T.length;function X(B,J,tt){let Z,F,at,Mt=B.x-J.x,wt=B.y-J.y,vt=tt.x-B.x,k=tt.y-B.y,I=Mt*Mt+wt*wt,D=Mt*k-wt*vt;if(Math.abs(D)>Number.EPSILON){let Y=Math.sqrt(I),st=Math.sqrt(vt*vt+k*k),L=J.x-wt/Y,q=J.y+Mt/Y,et=tt.x-k/st,it=tt.y+vt/st,dt=((et-L)*k-(it-q)*vt)/(Mt*k-wt*vt);Z=L+Mt*dt-B.x,F=q+wt*dt-B.y;let lt=Z*Z+F*F;if(lt<=2)return new Lt(Z,F);at=Math.sqrt(lt/2)}else{let Y=!1;Mt>Number.EPSILON?vt>Number.EPSILON&&(Y=!0):Mt<-Number.EPSILON?vt<-Number.EPSILON&&(Y=!0):Math.sign(wt)===Math.sign(k)&&(Y=!0),Y?(Z=-wt,F=Mt,at=Math.sqrt(I)):(Z=Mt,F=wt,at=Math.sqrt(I/2))}return new Lt(Z/at,F/at)}let U=[];for(let B=0,J=O.length,tt=J-1,Z=B+1;B<J;B++,tt++,Z++)tt===J&&(tt=0),Z===J&&(Z=0),U[B]=X(O[B],O[tt],O[Z]);let $=[],ot,ht=U.concat();for(let B=0,J=A;B<J;B++){let tt=b[B];ot=[];for(let Z=0,F=tt.length,at=F-1,Mt=Z+1;Z<F;Z++,at++,Mt++)at===F&&(at=0),Mt===F&&(Mt=0),ot[Z]=X(tt[Z],tt[at],tt[Mt]);$.push(ot),ht=ht.concat(ot)}let pt;if(p===0)pt=Lr.triangulateShape(O,b);else{let B=[],J=[];for(let tt=0;tt<p;tt++){let Z=tt/p,F=m*Math.cos(Z*Math.PI/2),at=g*Math.sin(Z*Math.PI/2)+S;for(let Mt=0,wt=O.length;Mt<wt;Mt++){let vt=V(O[Mt],U[Mt],at);H(vt.x,vt.y,-F),Z===0&&B.push(vt)}for(let Mt=0,wt=A;Mt<wt;Mt++){let vt=b[Mt];ot=$[Mt];let k=[];for(let I=0,D=vt.length;I<D;I++){let Y=V(vt[I],ot[I],at);H(Y.x,Y.y,-F),Z===0&&k.push(Y)}Z===0&&J.push(k)}}pt=Lr.triangulateShape(B,J)}let Ct=pt.length,Et=g+S;for(let B=0;B<G;B++){let J=u?V(T[B],ht[B],Et):T[B];M?(C.copy(w.normals[0]).multiplyScalar(J.x),E.copy(w.binormals[0]).multiplyScalar(J.y),y.copy(v[0]).add(C).add(E),H(y.x,y.y,y.z)):H(J.x,J.y,0)}for(let B=1;B<=h;B++)for(let J=0;J<G;J++){let tt=u?V(T[J],ht[J],Et):T[J];M?(C.copy(w.normals[B]).multiplyScalar(tt.x),E.copy(w.binormals[B]).multiplyScalar(tt.y),y.copy(v[B]).add(C).add(E),H(y.x,y.y,y.z)):H(tt.x,tt.y,d/h*B)}for(let B=p-1;B>=0;B--){let J=B/p,tt=m*Math.cos(J*Math.PI/2),Z=g*Math.sin(J*Math.PI/2)+S;for(let F=0,at=O.length;F<at;F++){let Mt=V(O[F],U[F],Z);H(Mt.x,Mt.y,d+tt)}for(let F=0,at=b.length;F<at;F++){let Mt=b[F];ot=$[F];for(let wt=0,vt=Mt.length;wt<vt;wt++){let k=V(Mt[wt],ot[wt],Z);M?H(k.x,k.y+v[h-1].y,v[h-1].x+tt):H(k.x,k.y,d+tt)}}}ct(),xt();function ct(){let B=s.length/3;if(u){let J=0,tt=G*J;for(let Z=0;Z<Ct;Z++){let F=pt[Z];j(F[2]+tt,F[1]+tt,F[0]+tt)}J=h+p*2,tt=G*J;for(let Z=0;Z<Ct;Z++){let F=pt[Z];j(F[0]+tt,F[1]+tt,F[2]+tt)}}else{for(let J=0;J<Ct;J++){let tt=pt[J];j(tt[2],tt[1],tt[0])}for(let J=0;J<Ct;J++){let tt=pt[J];j(tt[0]+G*h,tt[1]+G*h,tt[2]+G*h)}}n.addGroup(B,s.length/3-B,0)}function xt(){let B=s.length/3,J=0;mt(O,J),J+=O.length;for(let tt=0,Z=b.length;tt<Z;tt++){let F=b[tt];mt(F,J),J+=F.length}n.addGroup(B,s.length/3-B,1)}function mt(B,J){let tt=B.length;for(;--tt>=0;){let Z=tt,F=tt-1;F<0&&(F=B.length-1);for(let at=0,Mt=h+p*2;at<Mt;at++){let wt=G*at,vt=G*(at+1),k=J+Z+wt,I=J+F+wt,D=J+F+vt,Y=J+Z+vt;K(k,I,D,Y)}}}function H(B,J,tt){l.push(B),l.push(J),l.push(tt)}function j(B,J,tt){nt(B),nt(J),nt(tt);let Z=s.length/3,F=x.generateTopUV(n,s,Z-3,Z-2,Z-1);P(F[0]),P(F[1]),P(F[2])}function K(B,J,tt,Z){nt(B),nt(J),nt(Z),nt(J),nt(tt),nt(Z);let F=s.length/3,at=x.generateSideWallUV(n,s,F-6,F-3,F-2,F-1);P(at[0]),P(at[1]),P(at[3]),P(at[1]),P(at[2]),P(at[3])}function nt(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function P(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nu[s.type]().fromJSON(s)),new i(n,t.options)}},Wx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Lt(r,o),new Lt(a,l),new Lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],m=t[s*3+1],g=t[s*3+2],S=t[r*3],p=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Lt(o,1-l),new Lt(c,1-d),new Lt(u,1-g),new Lt(S,1-f)]:[new Lt(a,1-l),new Lt(h,1-d),new Lt(m,1-g),new Lt(p,1-f)]}};function Xx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mc=class i extends ih{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ae=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,m=[],g=[],S=[],p=[];for(let f=0;f<h;f++){let x=f*u-o;for(let v=0;v<c;v++){let M=v*d-r;g.push(M,-x,0),S.push(0,0,1),p.push(v/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let v=x+c*f,M=x+c*(f+1),w=x+1+c*(f+1),E=x+1+c*f;m.push(v,M,E),m.push(M,w,E)}this.setIndex(m),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(S,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zr=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,m=new W,g=new Lt;for(let S=0;S<=s;S++){for(let p=0;p<=n;p++){let f=r+p/n*o;m.x=d*Math.cos(f),m.y=d*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let S=0;S<s;S++){let p=S*(n+1);for(let f=0;f<n;f++){let x=f+p,v=x,M=x+n+1,w=x+n+2,E=x+1;a.push(v,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var gc=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new W,u=new W,m=[],g=[],S=[],p=[];for(let f=0;f<=n;f++){let x=[],v=f/n,M=0;f===0&&o===0?M=.5/e:f===n&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let E=w/e;d.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(E+M,1-v),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){let v=h[f][x+1],M=h[f][x],w=h[f+1][x],E=h[f+1][x+1];(f!==0||o>0)&&m.push(v,M,E),(f!==n-1||l<Math.PI)&&m.push(M,w,E)}this.setIndex(m),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(S,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function qr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=qr(i[e]);for(let s in n)t[s]=n[s]}return t}function qx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ud(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var um={clone:qr,merge:Pn},Yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yx,this.fragmentShader=Zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=qx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lh=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},me=class extends Es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hh=class extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fh=class extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function u0(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function dm(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uh=class extends nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ir,endingEnd:Ir}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pr:r=t,a=2*e-n;break;case qa:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pr:o=t,l=2*n-e;break;case qa:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),S=g*g,p=S*g,f=-u*p+2*u*S-u*g,x=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*g+1,v=(-1-m)*p+(1.5+m)*S+.5*g,M=m*p-m*S;for(let w=0;w!==a;++w)r[w]=f*o[h+w]+x*o[c+w]+v*o[l+w]+M*o[d+w];return r}},xc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},dh=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ph=class extends nr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){let S=(n-e)/(s-e),p=1-S;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*S;return r}let m=a*2,g=t-1;for(let S=0;S!==a;++S){let p=o[c+S],f=o[l+S],x=g*m+S*2,v=u[x],M=u[x+1],w=t*m+S*2,E=d[w],C=d[w+1],y=(n-e)/(s-e),_,T,b,R,N;for(let A=0;A<8;A++){_=y*y,T=_*y,b=1-y,R=b*b,N=R*b;let V=N*e+3*R*y*v+3*b*_*E+T*s-n;if(Math.abs(V)<1e-10)break;let G=3*R*(v-e)+6*b*y*(E-v)+3*_*(s-E);if(Math.abs(G)<1e-10)break;y=y-V/G,y=Math.max(0,Math.min(1,y))}r[S]=N*p+3*R*y*M+3*b*_*C+T*f}return r}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fl(e,this.TimeBufferType),this.values=Fl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fl(t.times,Array),values:Fl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ph(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case $l:e=this.InterpolantFactoryMethodLinear;break;case kl:e=this.InterpolantFactoryMethodSmooth;break;case Du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return Du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Fg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,m=d+n;for(let g=0;g!==n;++g){let S=e[d+g];if(S!==e[u+g]||S!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=$l;var Rs=class extends Hn{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Xa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="color";var Vr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Vr.prototype.ValueTypeName="number";var mh=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Be.slerpFlat(r,0,o,c-a,o,c,l);return r}},Is=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new mh(this.times,this.values,this.getValueSize(),t)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Hn{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Xa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ls.prototype.ValueTypeName="vector";var Gr=class{constructor(t="",e=-1,n=[],s=uf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push($x(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=jx(l);l=u0(l,1,h),c=u0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Vr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(Qt("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return ee("AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,m,g,S){if(m.length!==0){let p=[],f=[];dm(m,p,f,g),p.length!==0&&S.push(new d(u,p,f))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let m={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let S=0;S<u[g].morphTargets.length;S++)m[u[g].morphTargets[S]]=-1;for(let S in m){let p=[],f=[];for(let x=0;x!==u[g].morphTargets.length;++x){let v=u[g];p.push(v.time),f.push(v.morphTarget===S?1:0)}s.push(new Vr(".morphTargetInfluence["+S+"]",p,f))}l=m.length*o}else{let m=".bones["+e[d].name+"]";n(Ls,m+".position",u,"pos",s),n(Is,m+".quaternion",u,"rot",s),n(Ls,m+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Jx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vr;case"vector":case"vector2":case"vector3":case"vector4":return Ls;case"color":return _c;case"quaternion":return Is;case"bool":case"boolean":return Rs;case"string":return Ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $x(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Jx(i.type);if(i.times===void 0){let e=[],n=[];dm(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var gh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pm=new gh,xh=class{constructor(t){this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},yc=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pu=new he,d0=new W,p0=new W,_h=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;d0.setFromMatrixPosition(t.matrixWorld),e.position.copy(d0),p0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(p0),e.updateMatrixWorld(),Pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Vo||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ol=new W,Bl=new Be,Zi=new W,vc=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ol,Bl,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Ol,Bl,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new W,m0=new Lt,g0=new Lt,xn=class extends vc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ks.x,Ks.y).multiplyScalar(-t/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-t/Ks.z)}getViewSize(t,e){return this.getViewBounds(t,m0,g0),e.subVectors(g0,m0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ku=class extends _h{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Mc=class extends ea{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ir=class extends vc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zu=class extends _h{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sc=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new zu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bo=-90,ko=1,yh=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Bo,ko,t,e);s.layers=this.layers,this.add(s);let r=new xn(Bo,ko,t,e);r.layers=this.layers,this.add(r);let o=new xn(Bo,ko,t,e);o.layers=this.layers,this.add(o);let a=new xn(Bo,ko,t,e);a.layers=this.layers,this.add(a);let l=new xn(Bo,ko,t,e);l.layers=this.layers,this.add(l);let c=new xn(Bo,ko,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vh=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Mh=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){Be.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let o=this._workIndex*r;Be.multiplyQuaternionsFlat(t,o,t,e,t,n),Be.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*s}}},dd="\\[\\]\\.:\\/",Kx=new RegExp("["+dd+"]","g"),pd="[^"+dd+"]",Qx="[^"+dd.replace("\\.","")+"]",t2=/((?:WC+[\/:])*)/.source.replace("WC",pd),e2=/(WCOD+)?/.source.replace("WCOD",Qx),n2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),i2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),s2=new RegExp("^"+t2+e2+n2+i2+"$"),r2=["material","materials","bones","map"],Vu=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kx,"")}static parseTrackName(t){let e=s2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Vu;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sh=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Ir,endingEnd:Ir};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=X0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Y0:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case uf:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,o=n===q0;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===W0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){let a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings;n?(s.endingStart=Pr,s.endingEnd=Pr):(t?s.endingStart=this.zeroSlopeAtStart?Pr:Ir:s.endingStart=qa,e?s.endingEnd=this.zeroSlopeAtEnd?Pr:Ir:s.endingEnd=qa)}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},o2=new Float32Array(1),an=class extends $i{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){let u=s[d],m=u.name,g=h[m];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,m));continue}let S=e&&e._propertyBindings[d].binding.parsedPath;g=new Mh(Ue.create(n,m,S),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,m),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let d=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new xc(new Float32Array(2),new Float32Array(2),1,o2),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,o=typeof t=="string"?Gr.findByName(s,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=uf),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Sh(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?Gr.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var x0=new he,bc=class{constructor(t,e,n=0,s=1/0){this.ray=new jo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return x0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(x0),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(_0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gu(t[s],this,n,e);return n.sort(_0),n}};function _0(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gu(r[o],t,e,!0)}}function md(i,t,e,n){let s=a2(n);switch(e){case rd:return i*t;case Rh:return i*t/s.components*s.byteLength;case Ih:return i*t/s.components*s.byteLength;case Xr:return i*t*2/s.components*s.byteLength;case Ph:return i*t*2/s.components*s.byteLength;case od:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case Lh:return i*t*4/s.components*s.byteLength;case Ec:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uh:case Fh:return Math.max(i,16)*Math.max(t,8)/4;case Dh:case Nh:return Math.max(i,8)*Math.max(t,8)/2;case Oh:case Bh:case zh:case Vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kh:case Gh:case Hh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $h:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ef:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rf:case of:case af:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cf:case lf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hf:case ff:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a2(i){switch(i){case Wn:case ed:return{byteLength:1,components:1};case ia:case nd:case ns:return{byteLength:2,components:1};case Eh:case Ch:return{byteLength:2,components:4};case Oi:case Ah:case fi:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Om(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function u2(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){let g=d[u],S=d[m];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,d[u]=S)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){let S=d[m];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var d2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p2=`#ifdef USE_ALPHAHASH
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
#endif`,m2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y2=`#ifdef USE_AOMAP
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
#endif`,v2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M2=`#ifdef USE_BATCHING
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
#endif`,S2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A2=`#ifdef USE_IRIDESCENCE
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
#endif`,E2=`#ifdef USE_BUMPMAP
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
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F2=`#define PI 3.141592653589793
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
} // validated`,O2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B2=`vec3 transformedNormal = objectNormal;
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
#endif`,k2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H2="gl_FragColor = linearToOutputTexel( gl_FragColor );",W2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X2=`#ifdef USE_ENVMAP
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
#endif`,q2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Y2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j2=`#ifdef USE_ENVMAP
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
#endif`,J2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,f_=`uniform sampler2D dfgLUT;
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
}`,u_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S_=`#if defined( USE_POINTS_UV )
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
#endif`,b_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,vy=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define STANDARD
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
}`,By=`#define TOON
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
}`,ky=`#define TOON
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
}`,zy=`uniform float size;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Gy=`#include <common>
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
}`,Hy=`uniform vec3 color;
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
}`,Wy=`uniform float rotation;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:d2,alphahash_pars_fragment:p2,alphamap_fragment:m2,alphamap_pars_fragment:g2,alphatest_fragment:x2,alphatest_pars_fragment:_2,aomap_fragment:y2,aomap_pars_fragment:v2,batching_pars_vertex:M2,batching_vertex:S2,begin_vertex:b2,beginnormal_vertex:w2,bsdfs:T2,iridescence_fragment:A2,bumpmap_pars_fragment:E2,clipping_planes_fragment:C2,clipping_planes_pars_fragment:R2,clipping_planes_pars_vertex:I2,clipping_planes_vertex:P2,color_fragment:L2,color_pars_fragment:D2,color_pars_vertex:U2,color_vertex:N2,common:F2,cube_uv_reflection_fragment:O2,defaultnormal_vertex:B2,displacementmap_pars_vertex:k2,displacementmap_vertex:z2,emissivemap_fragment:V2,emissivemap_pars_fragment:G2,colorspace_fragment:H2,colorspace_pars_fragment:W2,envmap_fragment:X2,envmap_common_pars_fragment:q2,envmap_pars_fragment:Y2,envmap_pars_vertex:Z2,envmap_physical_pars_fragment:r_,envmap_vertex:j2,fog_vertex:J2,fog_pars_vertex:$2,fog_fragment:K2,fog_pars_fragment:Q2,gradientmap_pars_fragment:t_,lightmap_pars_fragment:e_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:o_,lights_toon_pars_fragment:a_,lights_phong_fragment:c_,lights_phong_pars_fragment:l_,lights_physical_fragment:h_,lights_physical_pars_fragment:f_,lights_fragment_begin:u_,lights_fragment_maps:d_,lights_fragment_end:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:__,map_fragment:y_,map_pars_fragment:v_,map_particle_fragment:M_,map_particle_pars_fragment:S_,metalnessmap_fragment:b_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:E_,morphtarget_pars_vertex:C_,morphtarget_vertex:R_,normal_fragment_begin:I_,normal_fragment_maps:P_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:U_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:k_,opaque_fragment:z_,packing:V_,premultiplied_alpha_fragment:G_,project_vertex:H_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:j_,shadowmap_vertex:J_,shadowmask_pars_fragment:$_,skinbase_vertex:K_,skinning_pars_vertex:Q_,skinning_vertex:ty,skinnormal_vertex:ey,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:sy,tonemapping_pars_fragment:ry,transmission_fragment:oy,transmission_pars_fragment:ay,uv_pars_fragment:cy,uv_pars_vertex:ly,uv_vertex:hy,worldpos_vertex:fy,background_vert:uy,background_frag:dy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:xy,depth_vert:_y,depth_frag:yy,distance_vert:vy,distance_frag:My,equirect_vert:Sy,equirect_frag:by,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ay,meshbasic_frag:Ey,meshlambert_vert:Cy,meshlambert_frag:Ry,meshmatcap_vert:Iy,meshmatcap_frag:Py,meshnormal_vert:Ly,meshnormal_frag:Dy,meshphong_vert:Uy,meshphong_frag:Ny,meshphysical_vert:Fy,meshphysical_frag:Oy,meshtoon_vert:By,meshtoon_frag:ky,points_vert:zy,points_frag:Vy,shadow_vert:Gy,shadow_frag:Hy,sprite_vert:Wy,sprite_frag:Xy},Dt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ss={basic:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Pn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Pn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new te(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Pn([Dt.points,Dt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Pn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Pn([Dt.common,Dt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Pn([Dt.sprite,Dt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Pn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Pn([Dt.lights,Dt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ss.physical={uniforms:Pn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var mf={r:0,b:0,g:0},Yr=new nn,qy=new he;function Yy(i,t,e,n,s,r){let o=new te(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function m(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let M=x.backgroundBlurriness>0;v=t.get(v,M)}return v}function g(x){let v=!1,M=m(x);M===null?p(o,a):M&&M.isColor&&(p(M,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(x,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===Tc)?(c===void 0&&(c=new zt(new xe(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:qr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Yr.copy(v.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(Yr)),c.material.toneMapped=ge.getTransfer(M.colorSpace)!==Me,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new zt(new Ae(2,2),new hi({name:"BackgroundMaterial",uniforms:qr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(M.colorSpace)!==Me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(mf,ud(i)),e.buffers.color.setClear(mf.r,mf.g,mf.b,v,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:S,dispose:f}}function Zy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,R,N,A,O){let V=!1,G=d(b,A,N,R);r!==G&&(r=G,c(r.object)),V=m(b,A,N,O),V&&g(b,A,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(b,R,N,A),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,R,N,A){let O=A.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let G=b.isInstancedMesh===!0?b.id:0,X=V[G];X===void 0&&(X={},V[G]=X);let U=X[N.id];U===void 0&&(U={},X[N.id]=U);let $=U[O];return $===void 0&&($=u(l()),U[O]=$),$}function u(b){let R=[],N=[],A=[];for(let O=0;O<e;O++)R[O]=0,N[O]=0,A[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:A,object:b,attributes:{},index:null}}function m(b,R,N,A){let O=r.attributes,V=R.attributes,G=0,X=N.getAttributes();for(let U in X)if(X[U].location>=0){let ot=O[U],ht=V[U];if(ht===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),ot===void 0||ot.attribute!==ht||ht&&ot.data!==ht.data)return!0;G++}return r.attributesNum!==G||r.index!==A}function g(b,R,N,A){let O={},V=R.attributes,G=0,X=N.getAttributes();for(let U in X)if(X[U].location>=0){let ot=V[U];ot===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor));let ht={};ht.attribute=ot,ot&&ot.data&&(ht.data=ot.data),O[U]=ht,G++}r.attributes=O,r.attributesNum=G,r.index=A}function S(){let b=r.newAttributes;for(let R=0,N=b.length;R<N;R++)b[R]=0}function p(b){f(b,0)}function f(b,R){let N=r.newAttributes,A=r.enabledAttributes,O=r.attributeDivisors;N[b]=1,A[b]===0&&(i.enableVertexAttribArray(b),A[b]=1),O[b]!==R&&(i.vertexAttribDivisor(b,R),O[b]=R)}function x(){let b=r.newAttributes,R=r.enabledAttributes;for(let N=0,A=R.length;N<A;N++)R[N]!==b[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function v(b,R,N,A,O,V,G){G===!0?i.vertexAttribIPointer(b,R,N,O,V):i.vertexAttribPointer(b,R,N,A,O,V)}function M(b,R,N,A){S();let O=A.attributes,V=N.getAttributes(),G=R.defaultAttributeValues;for(let X in V){let U=V[X];if(U.location>=0){let $=O[X];if($===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let ot=$.normalized,ht=$.itemSize,pt=t.get($);if(pt===void 0)continue;let Ct=pt.buffer,Et=pt.type,ct=pt.bytesPerElement,xt=Et===i.INT||Et===i.UNSIGNED_INT||$.gpuType===Ah;if($.isInterleavedBufferAttribute){let mt=$.data,H=mt.stride,j=$.offset;if(mt.isInstancedInterleavedBuffer){for(let K=0;K<U.locationSize;K++)f(U.location+K,mt.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let K=0;K<U.locationSize;K++)p(U.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let K=0;K<U.locationSize;K++)v(U.location+K,ht/U.locationSize,Et,ot,H*ct,(j+ht/U.locationSize*K)*ct,xt)}else{if($.isInstancedBufferAttribute){for(let mt=0;mt<U.locationSize;mt++)f(U.location+mt,$.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let mt=0;mt<U.locationSize;mt++)p(U.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let mt=0;mt<U.locationSize;mt++)v(U.location+mt,ht/U.locationSize,Et,ot,ht*ct,ht/U.locationSize*mt*ct,xt)}}else if(G!==void 0){let ot=G[X];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(U.location,ot);break;case 3:i.vertexAttrib3fv(U.location,ot);break;case 4:i.vertexAttrib4fv(U.location,ot);break;default:i.vertexAttrib1fv(U.location,ot)}}}}x()}function w(){_();for(let b in n){let R=n[b];for(let N in R){let A=R[N];for(let O in A){let V=A[O];for(let G in V)h(V[G].object),delete V[G];delete A[O]}}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let N in R){let A=R[N];for(let O in A){let V=A[O];for(let G in V)h(V[G].object),delete V[G];delete A[O]}}delete n[b.id]}function C(b){for(let R in n){let N=n[R];for(let A in N){let O=N[A];if(O[b.id]===void 0)continue;let V=O[b.id];for(let G in V)h(V[G].object),delete V[G];delete O[b.id]}}}function y(b){for(let R in n){let N=n[R],A=b.isInstancedMesh===!0?b.id:0,O=N[A];if(O!==void 0){for(let V in O){let G=O[V];for(let X in G)h(G[X].object),delete G[X];delete O[V]}delete N[A],Object.keys(N).length===0&&delete n[R]}}}function _(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:S,enableAttribute:p,disableUnusedAttributes:x}}function jy(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function l(c,h,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let S=0;S<d;S++)g+=h[S]*u[S];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ui&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let y=C===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==fi&&!y)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:w,samples:E}}function $y(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pe,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let g=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,v=x*4,M=f.clippingState||null;l.value=M,M=h(g,u,v,m);for(let w=0;w!==v;++w)M[w]=e[w];f.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,g!==!0||p===null){let f=m+S*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,M=m;v!==S;++v,M+=4)o.copy(d[v]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var ar=4,mm=[.125,.215,.35,.446,.526,.582],jr=20,Ky=256,Pc=new ir,gm=new te,gd=null,xd=0,_d=0,yd=!1,Qy=new W,xf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qy}=r;gd=this._renderer.getRenderTarget(),xd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(gd,xd,_d),this._renderer.xr.enabled=yd,t.scissorTest=!1,ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gd=this._renderer.getRenderTarget(),xd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:ns,format:ui,colorSpace:Nr,depthBuffer:!1},s=xm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xm(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=tv(r)),this._blurMaterial=nv(r,t,e),this._ggxMaterial=ev(r,t,e)}return s}_compileMaterial(t){let e=new zt(new Pe,t);this._renderer.compile(e,Pc)}_sceneToCubeUV(t,e,n,s,r){let l=new xn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(gm),d.toneMapping=Fi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new xe,new fe({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,p=S.material,f=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,f=!0):(p.color.copy(gm),f=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;ra(s,M*w,v>2?w:0,w,w),d.setRenderTarget(s),f&&d.render(S,l),d.render(t,l)}d.toneMapping=m,d.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===sr||t.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_m());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ra(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,m=d*u,{_lodMax:g}=this,S=this._sizeLods[n],p=3*S*(n>g-ar?n-g+ar:0),f=4*(this._cubeSize-S);l.envMap.value=t.texture,l.roughness.value=m,l.mipInt.value=g-e,ra(r,p,f,3*S,2*S),s.setRenderTarget(r),s.render(a,Pc),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,ra(t,p,f,3*S,2*S),s.setRenderTarget(t),s.render(a,Pc)}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ee("blur direction must be either latitudinal or longitudinal!");let h=3,d=this._lodMeshes[s];d.material=c;let u=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*jr-1),S=r/g,p=isFinite(r)?1+Math.floor(h*S):jr;p>jr&&Qt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${jr}`);let f=[],x=0;for(let C=0;C<jr;++C){let y=C/S,_=Math.exp(-y*y/2);f.push(_),C===0?x+=_:C<p&&(x+=2*_)}for(let C=0;C<f.length;C++)f[C]=f[C]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let M=this._sizeLods[s],w=3*M*(s>v-ar?s-v+ar:0),E=4*(this._cubeSize-M);ra(e,w,E,3*M,2*M),l.setRenderTarget(e),l.render(d,Pc)}};function tv(i){let t=[],e=[],n=[],s=i,r=i-ar+1+mm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ar?l=mm[o-i+ar-1]:o===0&&(l=0),e.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,S=3,p=2,f=1,x=new Float32Array(S*g*m),v=new Float32Array(p*g*m),M=new Float32Array(f*g*m);for(let E=0;E<m;E++){let C=E%3*2/3-1,y=E>2?0:-1,_=[C,y,0,C+2/3,y,0,C+2/3,y+1,0,C,y,0,C+2/3,y+1,0,C,y+1,0];x.set(_,S*g*E),v.set(u,p*g*E);let T=[E,E,E,E,E,E];M.set(T,f*g*E)}let w=new Pe;w.setAttribute("position",new Qe(x,S)),w.setAttribute("uv",new Qe(v,p)),w.setAttribute("faceIndex",new Qe(M,f)),n.push(new zt(w,null)),s>ar&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function xm(i,t,e){let n=new ci(i,t,e);return n.texture.mapping=Tc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ev(i,t,e){return new hi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ky,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function nv(i,t,e){let n=new Float32Array(jr),s=new W(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function _m(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function ym(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function vf(){return`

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
	`}var _f=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:es});r.uniforms.tEquirect.value=e;let o=new zt(s,r),a=e.minFilter;return e.minFilter===rr&&(e.minFilter=_n),new yh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function iv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===bh||m===wh)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new _f(g.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let m=u.mapping,g=m===bh||m===wh,S=m===sr||m===Wr;if(g||S){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new xf(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return g&&x&&x.height>0||S&&x&&l(x)?(n===null&&(n=new xf(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===bh?u.mapping=sr:m===wh&&(u.mapping=Wr),u}function l(u){let m=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function sv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ja("WebGLRenderer: "+n+" extension not supported."),s}}}function rv(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER)}function c(d){let u=[],m=d.index,g=d.attributes.position,S=0;if(g===void 0)return;if(m!==null){let x=m.array;S=m.version;for(let v=0,M=x.length;v<M;v+=3){let w=x[v+0],E=x[v+1],C=x[v+2];u.push(w,E,E,C,C,w)}}else{let x=g.array;S=g.version;for(let v=0,M=x.length/3-1;v<M;v+=3){let w=v+0,E=v+1,C=v+2;u.push(w,E,E,C,C,w)}}let p=new(g.count>=65535?Qa:Fr)(u,1);p.version=S;let f=r.get(d);f&&t.remove(f),r.set(d,p)}function h(d){let u=r.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function ov(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){i.drawElements(n,m,r,u*o),e.update(m,n,1)}function c(u,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,u*o,g),e.update(m,n,g))}function h(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,n,1)}function d(u,m,g,S){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)c(u[f]/o,m[f],S[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,S,0,g);let f=0;for(let x=0;x<g;x++)f+=m[x]*S[x];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function av(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,t,e){let n=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),S===!0&&(v=3);let M=a.attributes.position.count*v,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*w*4*d),C=new $a(E,M,w,d);C.type=fi,C.needsUpdate=!0;let y=v*4;for(let T=0;T<d;T++){let b=p[T],R=f[T],N=x[T],A=M*w*4*T;for(let O=0;O<b.count;O++){let V=O*y;m===!0&&(s.fromBufferAttribute(b,O),E[A+V+0]=s.x,E[A+V+1]=s.y,E[A+V+2]=s.z,E[A+V+3]=0),g===!0&&(s.fromBufferAttribute(R,O),E[A+V+4]=s.x,E[A+V+5]=s.y,E[A+V+6]=s.z,E[A+V+7]=0),S===!0&&(s.fromBufferAttribute(N,O),E[A+V+8]=s.x,E[A+V+9]=s.y,E[A+V+10]=s.z,E[A+V+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new Lt(M,w)},n.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function lv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var hv={[Yu]:"LINEAR_TONE_MAPPING",[Zu]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[Ju]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[Qu]:"NEUTRAL_TONE_MAPPING",[$u]:"CUSTOM_TONE_MAPPING"};function fv(i,t,e,n,s){let r=new ci(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),o=new ci(t,e,{type:ns,depthBuffer:!1,stencilBuffer:!1}),a=new Pe;a.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new re([0,2,0,0,2,0],2));let l=new lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new zt(a,l),h=new ir(-1,1,1,-1,0,1),d=null,u=null,m=!1,g,S=null,p=[],f=!1;this.setSize=function(x,v){r.setSize(x,v),o.setSize(x,v);for(let M=0;M<p.length;M++){let w=p[M];w.setSize&&w.setSize(x,v)}},this.setEffects=function(x){p=x,f=p.length>0&&p[0].isRenderPass===!0;let v=r.width,M=r.height;for(let w=0;w<p.length;w++){let E=p[w];E.setSize&&E.setSize(v,M)}},this.begin=function(x,v){if(m||x.toneMapping===Fi&&p.length===0)return!1;if(S=v,v!==null){let M=v.width,w=v.height;(r.width!==M||r.height!==w)&&this.setSize(M,w)}return f===!1&&x.setRenderTarget(r),g=x.toneMapping,x.toneMapping=Fi,!0},this.hasRenderPass=function(){return f},this.end=function(x,v){x.toneMapping=g,m=!0;let M=r,w=o;for(let E=0;E<p.length;E++){let C=p[E];if(C.enabled!==!1&&(C.render(x,w,M,v),C.needsSwap!==!1)){let y=M;M=w,w=y}}if(d!==x.outputColorSpace||u!==x.toneMapping){d=x.outputColorSpace,u=x.toneMapping,l.defines={},ge.getTransfer(d)===Me&&(l.defines.SRGB_TRANSFER="");let E=hv[u];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(S),x.render(c,h),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var Bm=new kn,Sd=new er(1,1),km=new $a,zm=new eh,Vm=new sc,vm=[],Mm=[],Sm=new Float32Array(16),bm=new Float32Array(9),wm=new Float32Array(4);function aa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mf(i,t){let e=Mm[t];e===void 0&&(e=new Int32Array(t),Mm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;wm.set(n),i.uniformMatrix2fv(this.addr,!1,wm),ln(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;bm.set(n),i.uniformMatrix3fv(this.addr,!1,bm),ln(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;Sm.set(n),i.uniformMatrix4fv(this.addr,!1,Sm),ln(e,n)}}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sd.compareFunction=e.isReversedDepthBuffer()?pf:df,r=Sd):r=Bm,e.setTexture2D(t||r,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zm,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vm,s)}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||km,s)}function Pv(i){switch(i){case 5126:return uv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return _v;case 5124:case 35670:return yv;case 35667:case 35671:return vv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return wv;case 36295:return Tv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Lv(i,t){i.uniform1fv(this.addr,t)}function Dv(i,t){let e=aa(t,this.size,2);i.uniform2fv(this.addr,e)}function Uv(i,t){let e=aa(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=aa(t,this.size,4);i.uniform4fv(this.addr,e)}function Fv(i,t){let e=aa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ov(i,t){let e=aa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bv(i,t){let e=aa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kv(i,t){i.uniform1iv(this.addr,t)}function zv(i,t){i.uniform2iv(this.addr,t)}function Vv(i,t){i.uniform3iv(this.addr,t)}function Gv(i,t){i.uniform4iv(this.addr,t)}function Hv(i,t){i.uniform1uiv(this.addr,t)}function Wv(i,t){i.uniform2uiv(this.addr,t)}function Xv(i,t){i.uniform3uiv(this.addr,t)}function qv(i,t){i.uniform4uiv(this.addr,t)}function Yv(i,t,e){let n=this.cache,s=t.length,r=Mf(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sd:o=Bm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Zv(i,t,e){let n=this.cache,s=t.length,r=Mf(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zm,r[o])}function jv(i,t,e){let n=this.cache,s=t.length,r=Mf(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vm,r[o])}function Jv(i,t,e){let n=this.cache,s=t.length,r=Mf(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||km,r[o])}function $v(i){switch(i){case 5126:return Lv;case 35664:return Dv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return kv;case 35667:case 35671:return zv;case 35668:case 35672:return Vv;case 35669:case 35673:return Gv;case 5125:return Hv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Jv}}var bd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},wd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$v(e.type)}},Td=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vd=/(\w+)(\])?(\[|\.)?/g;function Tm(i,t){i.seq.push(t),i.map[t.id]=t}function Kv(i,t,e){let n=i.name,s=n.length;for(vd.lastIndex=0;;){let r=vd.exec(n),o=vd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tm(e,c===void 0?new bd(a,i,t):new wd(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Td(a),Tm(e,d)),e=d}}}var oa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Kv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Am(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qv=37297,t3=0;function e3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Em=new oe;function n3(i){ge._getMatrix(Em,ge.workingColorSpace,i);let t=`mat3( ${Em.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Ya:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+e3(i.getShaderSource(t),a)}else return r}function i3(i,t){let e=n3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var s3={[Yu]:"Linear",[Zu]:"Reinhard",[ju]:"Cineon",[Ju]:"ACESFilmic",[Ku]:"AgX",[Qu]:"Neutral",[$u]:"Custom"};function r3(i,t){let e=s3[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gf=new W;function o3(){ge.getLuminanceCoefficients(gf);let i=gf.x.toFixed(4),t=gf.y.toFixed(4),e=gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dc).join(`
`)}function c3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Dc(i){return i!==""}function Rm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(i){return i.replace(h3,u3)}var f3=new Map;function u3(i,t){let e=ae[t];if(e===void 0){let n=f3.get(t);if(n!==void 0)e=ae[n],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ad(e)}var d3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(i){return i.replace(d3,p3)}function p3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var m3={[Hr]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function g3(i){return m3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x3={[sr]:"ENVMAP_TYPE_CUBE",[Wr]:"ENVMAP_TYPE_CUBE",[Tc]:"ENVMAP_TYPE_CUBE_UV"};function _3(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":x3[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var y3={[Wr]:"ENVMAP_MODE_REFRACTION"};function v3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":y3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M3={[qu]:"ENVMAP_BLENDING_MULTIPLY",[z0]:"ENVMAP_BLENDING_MIX",[V0]:"ENVMAP_BLENDING_ADD"};function S3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M3[i.combine]||"ENVMAP_BLENDING_NONE"}function b3(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function w3(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g3(e),c=_3(e),h=v3(e),d=S3(e),u=b3(e),m=a3(e),g=c3(r),S=s.createProgram(),p,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dc).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dc).join(`
`),f.length>0&&(f+=`
`)):(p=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dc).join(`
`),f=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Fi?r3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,i3("linearToOutputTexel",e.outputColorSpace),o3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dc).join(`
`)),o=Ad(o),o=Rm(o,e),o=Im(o,e),a=Ad(a),a=Rm(a,e),a=Im(a,e),o=Pm(o),a=Pm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=x+p+o,M=x+f+a,w=Am(s,s.VERTEX_SHADER,v),E=Am(s,s.FRAGMENT_SHADER,M);s.attachShader(S,w),s.attachShader(S,E),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function C(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(S)||"",N=s.getShaderInfoLog(w)||"",A=s.getShaderInfoLog(E)||"",O=R.trim(),V=N.trim(),G=A.trim(),X=!0,U=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,w,E);else{let $=Cm(s,w,"vertex"),ot=Cm(s,E,"fragment");ee("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+O+`
`+$+`
`+ot)}else O!==""?Qt("WebGLProgram: Program Info Log:",O):(V===""||G==="")&&(U=!1);U&&(b.diagnostics={runnable:X,programLog:O,vertexShader:{log:V,prefix:p},fragmentShader:{log:G,prefix:f}})}s.deleteShader(w),s.deleteShader(E),y=new oa(s,S),_=l3(s,S)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(S,Qv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t3++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=E,this}var T3=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cd(t),e.set(t,n)),n}},Cd=class{constructor(t){this.id=T3++,this.code=t,this.usedTimes=0}};function A3(i,t,e,n,s,r){let o=new Xo,a=new Ed,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function S(y,_,T,b,R){let N=b.fog,A=R.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||O,V),X=G&&G.mapping===Tc?G.image.height:null,U=m[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&Qt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let $=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ot=$!==void 0?$.length:0,ht=0;A.morphAttributes.position!==void 0&&(ht=1),A.morphAttributes.normal!==void 0&&(ht=2),A.morphAttributes.color!==void 0&&(ht=3);let pt,Ct,Et,ct;if(U){let Xt=ss[U];pt=Xt.vertexShader,Ct=Xt.fragmentShader}else pt=y.vertexShader,Ct=y.fragmentShader,a.update(y),Et=a.getVertexShaderID(y),ct=a.getFragmentShaderID(y);let xt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),H=R.isInstancedMesh===!0,j=R.isBatchedMesh===!0,K=!!y.map,nt=!!y.matcap,P=!!G,B=!!y.aoMap,J=!!y.lightMap,tt=!!y.bumpMap,Z=!!y.normalMap,F=!!y.displacementMap,at=!!y.emissiveMap,Mt=!!y.metalnessMap,wt=!!y.roughnessMap,vt=y.anisotropy>0,k=y.clearcoat>0,I=y.dispersion>0,D=y.iridescence>0,Y=y.sheen>0,st=y.transmission>0,L=vt&&!!y.anisotropyMap,q=k&&!!y.clearcoatMap,et=k&&!!y.clearcoatNormalMap,it=k&&!!y.clearcoatRoughnessMap,dt=D&&!!y.iridescenceMap,lt=D&&!!y.iridescenceThicknessMap,_t=Y&&!!y.sheenColorMap,St=Y&&!!y.sheenRoughnessMap,Pt=!!y.specularMap,Tt=!!y.specularColorMap,Wt=!!y.specularIntensityMap,Q=st&&!!y.transmissionMap,Rt=st&&!!y.thicknessMap,bt=!!y.gradientMap,It=!!y.alphaMap,At=y.alphaTest>0,gt=!!y.alphaHash,kt=!!y.extensions,Kt=Fi;y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let Vt={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:pt,fragmentShader:Ct,defines:y.defines,customVertexShaderID:Et,customFragmentShaderID:ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:j,batchingColor:j&&R._colorsTexture!==null,instancing:H,instancingColor:H&&R.instanceColor!==null,instancingMorph:H&&R.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Nr,alphaToCoverage:!!y.alphaToCoverage,map:K,matcap:nt,envMap:P,envMapMode:P&&G.mapping,envMapCubeUVHeight:X,aoMap:B,lightMap:J,bumpMap:tt,normalMap:Z,displacementMap:F,emissiveMap:at,normalMapObjectSpace:Z&&y.normalMapType===j0,normalMapTangentSpace:Z&&y.normalMapType===ad,metalnessMap:Mt,roughnessMap:wt,anisotropy:vt,anisotropyMap:L,clearcoat:k,clearcoatMap:q,clearcoatNormalMap:et,clearcoatRoughnessMap:it,dispersion:I,iridescence:D,iridescenceMap:dt,iridescenceThicknessMap:lt,sheen:Y,sheenColorMap:_t,sheenRoughnessMap:St,specularMap:Pt,specularColorMap:Tt,specularIntensityMap:Wt,transmission:st,transmissionMap:Q,thicknessMap:Rt,gradientMap:bt,opaque:y.transparent===!1&&y.blending===Dr&&y.alphaToCoverage===!1,alphaMap:It,alphaTest:At,alphaHash:gt,combine:y.combine,mapUv:K&&g(y.map.channel),aoMapUv:B&&g(y.aoMap.channel),lightMapUv:J&&g(y.lightMap.channel),bumpMapUv:tt&&g(y.bumpMap.channel),normalMapUv:Z&&g(y.normalMap.channel),displacementMapUv:F&&g(y.displacementMap.channel),emissiveMapUv:at&&g(y.emissiveMap.channel),metalnessMapUv:Mt&&g(y.metalnessMap.channel),roughnessMapUv:wt&&g(y.roughnessMap.channel),anisotropyMapUv:L&&g(y.anisotropyMap.channel),clearcoatMapUv:q&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:et&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:St&&g(y.sheenRoughnessMap.channel),specularMapUv:Pt&&g(y.specularMap.channel),specularColorMapUv:Tt&&g(y.specularColorMap.channel),specularIntensityMapUv:Wt&&g(y.specularIntensityMap.channel),transmissionMapUv:Q&&g(y.transmissionMap.channel),thicknessMapUv:Rt&&g(y.thicknessMap.channel),alphaMapUv:It&&g(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Z||vt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!A.attributes.uv&&(K||It),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&Z===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ht,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:K&&y.map.isVideoTexture===!0&&ge.getTransfer(y.map.colorSpace)===Me,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&ge.getTransfer(y.emissiveMap.colorSpace)===Me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===In,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:kt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&y.extensions.multiDraw===!0||j)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)_.push(T),_.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(f(_,y),x(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function f(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function x(y,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){let _=m[y.type],T;if(_){let b=ss[_];T=um.clone(b.uniforms)}else T=y.uniforms;return T}function M(y,_){let T=h.get(_);return T!==void 0?++T.usedTimes:(T=new w3(i,_,y,s),c.push(T),h.set(_,T)),T}function w(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function C(){a.dispose()}return{getParameters:S,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:C}}function E3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Um(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,g,S,p,f){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:f},i[t]=x):(x.id=u.id,x.object=u,x.geometry=m,x.material=g,x.materialVariant=o(u),x.groupOrder=S,x.renderOrder=u.renderOrder,x.z=p,x.group=f),t++,x}function l(u,m,g,S,p,f){let x=a(u,m,g,S,p,f);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):e.push(x)}function c(u,m,g,S,p,f){let x=a(u,m,g,S,p,f);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,m){e.length>1&&e.sort(u||C3),n.length>1&&n.sort(m||Dm),s.length>1&&s.sort(m||Dm)}function d(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function R3(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Um,i.set(n,[o])):s>=r.length?(o=new Um,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new te};break;case"SpotLight":e={position:new W,direction:new W,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function P3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L3=0;function D3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U3(i){let t=new I3,e=P3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new he,o=new he;function a(c){let h=0,d=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,g=0,S=0,p=0,f=0,x=0,v=0,M=0,w=0,E=0,C=0;c.sort(D3);for(let _=0,T=c.length;_<T;_++){let b=c[_],R=b.color,N=b.intensity,A=b.distance,O=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Xr?O=b.shadow.map.texture:O=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=R.r*N,d+=R.g*N,u+=R.b*N;else if(b.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(b.sh.coefficients[V],N);C++}else if(b.isDirectionalLight){let V=t.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let G=b.shadow,X=e.get(b);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=b.shadow.matrix,x++}n.directional[m]=V,m++}else if(b.isSpotLight){let V=t.get(b);V.position.setFromMatrixPosition(b.matrixWorld),V.color.copy(R).multiplyScalar(N),V.distance=A,V.coneCos=Math.cos(b.angle),V.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),V.decay=b.decay,n.spot[S]=V;let G=b.shadow;if(b.map&&(n.spotLightMap[w]=b.map,w++,G.updateMatrices(b),b.castShadow&&E++),n.spotLightMatrix[S]=G.matrix,b.castShadow){let X=e.get(b);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=O,M++}S++}else if(b.isRectAreaLight){let V=t.get(b);V.color.copy(R).multiplyScalar(N),V.halfWidth.set(b.width*.5,0,0),V.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=V,p++}else if(b.isPointLight){let V=t.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),V.distance=b.distance,V.decay=b.decay,b.castShadow){let G=b.shadow,X=e.get(b);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=b.shadow.matrix,v++}n.point[g]=V,g++}else if(b.isHemisphereLight){let V=t.get(b);V.skyColor.copy(b.color).multiplyScalar(N),V.groundColor.copy(b.groundColor).multiplyScalar(N),n.hemi[f]=V,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let y=n.hash;(y.directionalLength!==m||y.pointLength!==g||y.spotLength!==S||y.rectAreaLength!==p||y.hemiLength!==f||y.numDirectionalShadows!==x||y.numPointShadows!==v||y.numSpotShadows!==M||y.numSpotMaps!==w||y.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,y.directionalLength=m,y.pointLength=g,y.spotLength=S,y.rectAreaLength=p,y.hemiLength=f,y.numDirectionalShadows=x,y.numPointShadows=v,y.numSpotShadows=M,y.numSpotMaps=w,y.numLightProbes=C,n.version=L3++)}function l(c,h){let d=0,u=0,m=0,g=0,S=0,p=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let v=c[f];if(v.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(v.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let M=n.hemi[S];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),S++}}}return{setup:a,setupView:l,state:n}}function Nm(i){let t=new U3(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function N3(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nm(i),t.set(s,[a])):r>=o.length?(a=new Nm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var F3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O3=`uniform sampler2D shadow_pass;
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
}`,B3=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],k3=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Fm=new he,Lc=new W,Md=new W;function z3(i,t,e){let n=new $o,s=new Lt,r=new Lt,o=new Ne,a=new hh,l=new fh,c={},h=e.maxTextureSize,d={[As]:zn,[zn]:As,[In]:In},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:F3,fragmentShader:O3}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new zt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let f=this.type;this.render=function(E,C,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===M0&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Hr);let _=i.getRenderTarget(),T=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),R=i.state;R.setBlending(es),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=f!==this.type;N&&C.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(O=>O.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,O=E.length;A<O;A++){let V=E[A],G=V.shadow;if(G===void 0){Qt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let X=G.getFrameExtents();s.multiply(X),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,G.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=U,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===na){if(V.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ci(s.x,s.y,{format:Xr,type:ns,minFilter:_n,magFilter:_n,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new er(s.x,s.y,fi),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Ji,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ze,G.map.depthTexture.magFilter=Ze}else V.isPointLight?(G.map=new _f(s.x),G.map.depthTexture=new nh(s.x,Oi)):(G.map=new ci(s.x,s.y),G.map.depthTexture=new er(s.x,s.y,Oi)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Ji,this.type===Hr?(G.map.depthTexture.compareFunction=U?pf:df,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ze,G.map.depthTexture.magFilter=Ze);G.camera.updateProjectionMatrix()}let $=G.map.isWebGLCubeRenderTarget?6:1;for(let ot=0;ot<$;ot++){if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(G.map),i.clear());let ht=G.getViewport(ot);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),R.viewport(o)}if(V.isPointLight){let ht=G.camera,pt=G.matrix,Ct=V.distance||ht.far;Ct!==ht.far&&(ht.far=Ct,ht.updateProjectionMatrix()),Lc.setFromMatrixPosition(V.matrixWorld),ht.position.copy(Lc),Md.copy(ht.position),Md.add(B3[ot]),ht.up.copy(k3[ot]),ht.lookAt(Md),ht.updateMatrixWorld(),pt.makeTranslation(-Lc.x,-Lc.y,-Lc.z),Fm.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Fm,ht.coordinateSystem,ht.reversedDepth)}else G.updateMatrices(V);n=G.getFrustum(),M(C,y,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===na&&x(G,y),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(_,T,b)};function x(E,C){let y=t.update(S);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ci(s.x,s.y,{format:Xr,type:ns})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,y,u,S,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,y,m,S,null)}function v(E,C,y,_){let T=null,b=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)T=b;else if(T=y.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let R=T.uuid,N=C.uuid,A=c[R];A===void 0&&(A={},c[R]=A);let O=A[N];O===void 0&&(O=T.clone(),A[N]=O,C.addEventListener("dispose",w)),T=O}if(T.visible=C.visible,T.wireframe=C.wireframe,_===na?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:d[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=y}return T}function M(E,C,y,_,T){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===na)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let N=t.update(E),A=E.material;if(Array.isArray(A)){let O=N.groups;for(let V=0,G=O.length;V<G;V++){let X=O[V],U=A[X.materialIndex];if(U&&U.visible){let $=v(E,U,_,T);E.onBeforeShadow(i,E,C,y,N,$,X),i.renderBufferDirect(y,null,N,$,E,X),E.onAfterShadow(i,E,C,y,N,$,X)}}}else if(A.visible){let O=v(E,A,_,T);E.onBeforeShadow(i,E,C,y,N,O,null),i.renderBufferDirect(y,null,N,O,E,null),E.onAfterShadow(i,E,C,y,N,O,null)}}let R=E.children;for(let N=0,A=R.length;N<A;N++)M(R[N],C,y,_,T)}function w(E){E.target.removeEventListener("dispose",w);for(let y in c){let _=c[y],T=E.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}function V3(i,t){function e(){let Q=!1,Rt=new Ne,bt=null,It=new Ne(0,0,0,0);return{setMask:function(At){bt!==At&&!Q&&(i.colorMask(At,At,At,At),bt=At)},setLocked:function(At){Q=At},setClear:function(At,gt,kt,Kt,Vt){Vt===!0&&(At*=Kt,gt*=Kt,kt*=Kt),Rt.set(At,gt,kt,Kt),It.equals(Rt)===!1&&(i.clearColor(At,gt,kt,Kt),It.copy(Rt))},reset:function(){Q=!1,bt=null,It.set(-1,0,0,0)}}}function n(){let Q=!1,Rt=!1,bt=null,It=null,At=null;return{setReversed:function(gt){if(Rt!==gt){let kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Rt=gt;let Kt=At;At=null,this.setClear(Kt)}},getReversed:function(){return Rt},setTest:function(gt){gt?xt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(gt){bt!==gt&&!Q&&(i.depthMask(gt),bt=gt)},setFunc:function(gt){if(Rt&&(gt=rm[gt]),It!==gt){switch(gt){case Gl:i.depthFunc(i.NEVER);break;case Hl:i.depthFunc(i.ALWAYS);break;case Wl:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case Xl:i.depthFunc(i.EQUAL);break;case ql:i.depthFunc(i.GEQUAL);break;case Yl:i.depthFunc(i.GREATER);break;case Zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=gt}},setLocked:function(gt){Q=gt},setClear:function(gt){At!==gt&&(At=gt,Rt&&(gt=1-gt),i.clearDepth(gt))},reset:function(){Q=!1,bt=null,It=null,At=null,Rt=!1}}}function s(){let Q=!1,Rt=null,bt=null,It=null,At=null,gt=null,kt=null,Kt=null,Vt=null;return{setTest:function(Xt){Q||(Xt?xt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Xt){Rt!==Xt&&!Q&&(i.stencilMask(Xt),Rt=Xt)},setFunc:function(Xt,on,un){(bt!==Xt||It!==on||At!==un)&&(i.stencilFunc(Xt,on,un),bt=Xt,It=on,At=un)},setOp:function(Xt,on,un){(gt!==Xt||kt!==on||Kt!==un)&&(i.stencilOp(Xt,on,un),gt=Xt,kt=on,Kt=un)},setLocked:function(Xt){Q=Xt},setClear:function(Xt){Vt!==Xt&&(i.clearStencil(Xt),Vt=Xt)},reset:function(){Q=!1,Rt=null,bt=null,It=null,At=null,gt=null,kt=null,Kt=null,Vt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,m=[],g=null,S=!1,p=null,f=null,x=null,v=null,M=null,w=null,E=null,C=new te(0,0,0),y=0,_=!1,T=null,b=null,R=null,N=null,A=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,G=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=G>=2);let U=null,$={},ot=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),pt=new Ne().fromArray(ot),Ct=new Ne().fromArray(ht);function Et(Q,Rt,bt,It){let At=new Uint8Array(4),gt=i.createTexture();i.bindTexture(Q,gt),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<bt;kt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(Rt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return gt}let ct={};ct[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Ur),tt(!1),Z(Hu),xt(i.CULL_FACE),B(es);function xt(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function mt(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function H(Q,Rt){return d[Q]!==Rt?(i.bindFramebuffer(Q,Rt),d[Q]=Rt,Q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),Q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function j(Q,Rt){let bt=m,It=!1;if(Q){bt=u.get(Rt),bt===void 0&&(bt=[],u.set(Rt,bt));let At=Q.textures;if(bt.length!==At.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,kt=At.length;gt<kt;gt++)bt[gt]=i.COLOR_ATTACHMENT0+gt;bt.length=At.length,It=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,It=!0);It&&i.drawBuffers(bt)}function K(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}let nt={[Qs]:i.FUNC_ADD,[b0]:i.FUNC_SUBTRACT,[w0]:i.FUNC_REVERSE_SUBTRACT};nt[T0]=i.MIN,nt[A0]=i.MAX;let P={[E0]:i.ZERO,[C0]:i.ONE,[R0]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[N0]:i.SRC_ALPHA_SATURATE,[D0]:i.DST_COLOR,[P0]:i.DST_ALPHA,[I0]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[U0]:i.ONE_MINUS_DST_COLOR,[L0]:i.ONE_MINUS_DST_ALPHA,[F0]:i.CONSTANT_COLOR,[O0]:i.ONE_MINUS_CONSTANT_COLOR,[B0]:i.CONSTANT_ALPHA,[k0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(Q,Rt,bt,It,At,gt,kt,Kt,Vt,Xt){if(Q===es){S===!0&&(mt(i.BLEND),S=!1);return}if(S===!1&&(xt(i.BLEND),S=!0),Q!==S0){if(Q!==p||Xt!==_){if((f!==Qs||M!==Qs)&&(i.blendEquation(i.FUNC_ADD),f=Qs,M=Qs),Xt)switch(Q){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wc:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",Q);break}x=null,v=null,w=null,E=null,C.set(0,0,0),y=0,p=Q,_=Xt}return}At=At||Rt,gt=gt||bt,kt=kt||It,(Rt!==f||At!==M)&&(i.blendEquationSeparate(nt[Rt],nt[At]),f=Rt,M=At),(bt!==x||It!==v||gt!==w||kt!==E)&&(i.blendFuncSeparate(P[bt],P[It],P[gt],P[kt]),x=bt,v=It,w=gt,E=kt),(Kt.equals(C)===!1||Vt!==y)&&(i.blendColor(Kt.r,Kt.g,Kt.b,Vt),C.copy(Kt),y=Vt),p=Q,_=!1}function J(Q,Rt){Q.side===In?mt(i.CULL_FACE):xt(i.CULL_FACE);let bt=Q.side===zn;Rt&&(bt=!bt),tt(bt),Q.blending===Dr&&Q.transparent===!1?B(es):B(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let It=Q.stencilWrite;a.setTest(It),It&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),at(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(Q){T!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),T=Q)}function Z(Q){Q!==y0?(xt(i.CULL_FACE),Q!==b&&(Q===Hu?i.cullFace(i.BACK):Q===v0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),b=Q}function F(Q){Q!==R&&(V&&i.lineWidth(Q),R=Q)}function at(Q,Rt,bt){Q?(xt(i.POLYGON_OFFSET_FILL),(N!==Rt||A!==bt)&&(N=Rt,A=bt,o.getReversed()&&(Rt=-Rt),i.polygonOffset(Rt,bt))):mt(i.POLYGON_OFFSET_FILL)}function Mt(Q){Q?xt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function wt(Q){Q===void 0&&(Q=i.TEXTURE0+O-1),U!==Q&&(i.activeTexture(Q),U=Q)}function vt(Q,Rt,bt){bt===void 0&&(U===null?bt=i.TEXTURE0+O-1:bt=U);let It=$[bt];It===void 0&&(It={type:void 0,texture:void 0},$[bt]=It),(It.type!==Q||It.texture!==Rt)&&(U!==bt&&(i.activeTexture(bt),U=bt),i.bindTexture(Q,Rt||ct[Q]),It.type=Q,It.texture=Rt)}function k(){let Q=$[U];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function Y(){try{i.texSubImage2D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function st(){try{i.texSubImage3D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function L(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function et(){try{i.texStorage2D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function it(){try{i.texStorage3D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function dt(){try{i.texImage2D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function lt(){try{i.texImage3D(...arguments)}catch(Q){ee("WebGLState:",Q)}}function _t(Q){pt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),pt.copy(Q))}function St(Q){Ct.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),Ct.copy(Q))}function Pt(Q,Rt){let bt=c.get(Rt);bt===void 0&&(bt=new WeakMap,c.set(Rt,bt));let It=bt.get(Q);It===void 0&&(It=i.getUniformBlockIndex(Rt,Q.name),bt.set(Q,It))}function Tt(Q,Rt){let It=c.get(Rt).get(Q);l.get(Rt)!==It&&(i.uniformBlockBinding(Rt,It,Q.__bindingPointIndex),l.set(Rt,It))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,$={},d={},u=new WeakMap,m=[],g=null,S=!1,p=null,f=null,x=null,v=null,M=null,w=null,E=null,C=new te(0,0,0),y=0,_=!1,T=null,b=null,R=null,N=null,A=null,pt.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:mt,bindFramebuffer:H,drawBuffers:j,useProgram:K,setBlending:B,setMaterial:J,setFlipSided:tt,setCullFace:Z,setLineWidth:F,setPolygonOffset:at,setScissorTest:Mt,activeTexture:wt,bindTexture:vt,unbindTexture:k,compressedTexImage2D:I,compressedTexImage3D:D,texImage2D:dt,texImage3D:lt,updateUBOMapping:Pt,uniformBlockBinding:Tt,texStorage2D:et,texStorage3D:it,texSubImage2D:Y,texSubImage3D:st,compressedTexSubImage2D:L,compressedTexSubImage3D:q,scissor:_t,viewport:St,reset:Wt}}function G3(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,I){return m?new OffscreenCanvas(k,I):Za("canvas")}function S(k,I,D){let Y=1,st=vt(k);if((st.width>D||st.height>D)&&(Y=D/Math.max(st.width,st.height)),Y<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let L=Math.floor(Y*st.width),q=Math.floor(Y*st.height);d===void 0&&(d=g(L,q));let et=I?g(L,q):d;return et.width=L,et.height=q,et.getContext("2d").drawImage(k,0,0,L,q),Qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+L+"x"+q+")."),et}else return"data"in k&&Qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),k;return k}function p(k){return k.generateMipmaps}function f(k){i.generateMipmap(k)}function x(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(k,I,D,Y,st=!1){if(k!==null){if(i[k]!==void 0)return i[k];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let L=I;if(I===i.RED&&(D===i.FLOAT&&(L=i.R32F),D===i.HALF_FLOAT&&(L=i.R16F),D===i.UNSIGNED_BYTE&&(L=i.R8)),I===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(L=i.R8UI),D===i.UNSIGNED_SHORT&&(L=i.R16UI),D===i.UNSIGNED_INT&&(L=i.R32UI),D===i.BYTE&&(L=i.R8I),D===i.SHORT&&(L=i.R16I),D===i.INT&&(L=i.R32I)),I===i.RG&&(D===i.FLOAT&&(L=i.RG32F),D===i.HALF_FLOAT&&(L=i.RG16F),D===i.UNSIGNED_BYTE&&(L=i.RG8)),I===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(L=i.RG8UI),D===i.UNSIGNED_SHORT&&(L=i.RG16UI),D===i.UNSIGNED_INT&&(L=i.RG32UI),D===i.BYTE&&(L=i.RG8I),D===i.SHORT&&(L=i.RG16I),D===i.INT&&(L=i.RG32I)),I===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(L=i.RGB8UI),D===i.UNSIGNED_SHORT&&(L=i.RGB16UI),D===i.UNSIGNED_INT&&(L=i.RGB32UI),D===i.BYTE&&(L=i.RGB8I),D===i.SHORT&&(L=i.RGB16I),D===i.INT&&(L=i.RGB32I)),I===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),D===i.UNSIGNED_INT&&(L=i.RGBA32UI),D===i.BYTE&&(L=i.RGBA8I),D===i.SHORT&&(L=i.RGBA16I),D===i.INT&&(L=i.RGBA32I)),I===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),I===i.RGBA){let q=st?Ya:ge.getTransfer(Y);D===i.FLOAT&&(L=i.RGBA32F),D===i.HALF_FLOAT&&(L=i.RGBA16F),D===i.UNSIGNED_BYTE&&(L=q===Me?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&t.get("EXT_color_buffer_float"),L}function M(k,I){let D;return k?I===null||I===Oi||I===sa?D=i.DEPTH24_STENCIL8:I===fi?D=i.DEPTH32F_STENCIL8:I===ia&&(D=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Oi||I===sa?D=i.DEPTH_COMPONENT24:I===fi?D=i.DEPTH_COMPONENT32F:I===ia&&(D=i.DEPTH_COMPONENT16),D}function w(k,I){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ze&&k.minFilter!==_n?Math.log2(Math.max(I.width,I.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?I.mipmaps.length:1}function E(k){let I=k.target;I.removeEventListener("dispose",E),y(I),I.isVideoTexture&&h.delete(I)}function C(k){let I=k.target;I.removeEventListener("dispose",C),T(I)}function y(k){let I=n.get(k);if(I.__webglInit===void 0)return;let D=k.source,Y=u.get(D);if(Y){let st=Y[I.__cacheKey];st.usedTimes--,st.usedTimes===0&&_(k),Object.keys(Y).length===0&&u.delete(D)}n.remove(k)}function _(k){let I=n.get(k);i.deleteTexture(I.__webglTexture);let D=k.source,Y=u.get(D);delete Y[I.__cacheKey],o.memory.textures--}function T(k){let I=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(I.__webglFramebuffer[Y]))for(let st=0;st<I.__webglFramebuffer[Y].length;st++)i.deleteFramebuffer(I.__webglFramebuffer[Y][st]);else i.deleteFramebuffer(I.__webglFramebuffer[Y]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[Y])}else{if(Array.isArray(I.__webglFramebuffer))for(let Y=0;Y<I.__webglFramebuffer.length;Y++)i.deleteFramebuffer(I.__webglFramebuffer[Y]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Y=0;Y<I.__webglColorRenderbuffer.length;Y++)I.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[Y]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let D=k.textures;for(let Y=0,st=D.length;Y<st;Y++){let L=n.get(D[Y]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),o.memory.textures--),n.remove(D[Y])}n.remove(k)}let b=0;function R(){b=0}function N(){let k=b;return k>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),b+=1,k}function A(k){let I=[];return I.push(k.wrapS),I.push(k.wrapT),I.push(k.wrapR||0),I.push(k.magFilter),I.push(k.minFilter),I.push(k.anisotropy),I.push(k.internalFormat),I.push(k.format),I.push(k.type),I.push(k.generateMipmaps),I.push(k.premultiplyAlpha),I.push(k.flipY),I.push(k.unpackAlignment),I.push(k.colorSpace),I.join()}function O(k,I){let D=n.get(k);if(k.isVideoTexture&&Mt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&D.__version!==k.version){let Y=k.image;if(Y===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(D,k,I);return}}else k.isExternalTexture&&(D.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+I)}function V(k,I){let D=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&D.__version!==k.version){ct(D,k,I);return}else k.isExternalTexture&&(D.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+I)}function G(k,I){let D=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&D.__version!==k.version){ct(D,k,I);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+I)}function X(k,I){let D=n.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&D.__version!==k.version){xt(D,k,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+I)}let U={[jl]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[Jl]:i.MIRRORED_REPEAT},$={[Ze]:i.NEAREST,[H0]:i.NEAREST_MIPMAP_NEAREST,[Ac]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Th]:i.LINEAR_MIPMAP_NEAREST,[rr]:i.LINEAR_MIPMAP_LINEAR},ot={[J0]:i.NEVER,[em]:i.ALWAYS,[$0]:i.LESS,[df]:i.LEQUAL,[K0]:i.EQUAL,[pf]:i.GEQUAL,[Q0]:i.GREATER,[tm]:i.NOTEQUAL};function ht(k,I){if(I.type===fi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===_n||I.magFilter===Th||I.magFilter===Ac||I.magFilter===rr||I.minFilter===_n||I.minFilter===Th||I.minFilter===Ac||I.minFilter===rr)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,U[I.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,U[I.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,U[I.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,$[I.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,$[I.minFilter]),I.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,ot[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Ze||I.minFilter!==Ac&&I.minFilter!==rr||I.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function pt(k,I){let D=!1;k.__webglInit===void 0&&(k.__webglInit=!0,I.addEventListener("dispose",E));let Y=I.source,st=u.get(Y);st===void 0&&(st={},u.set(Y,st));let L=A(I);if(L!==k.__cacheKey){st[L]===void 0&&(st[L]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),st[L].usedTimes++;let q=st[k.__cacheKey];q!==void 0&&(st[k.__cacheKey].usedTimes--,q.usedTimes===0&&_(I)),k.__cacheKey=L,k.__webglTexture=st[L].texture}return D}function Ct(k,I,D){return Math.floor(Math.floor(k/D)/I)}function Et(k,I,D,Y){let L=k.updateRanges;if(L.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,D,Y,I.data);else{L.sort((lt,_t)=>lt.start-_t.start);let q=0;for(let lt=1;lt<L.length;lt++){let _t=L[q],St=L[lt],Pt=_t.start+_t.count,Tt=Ct(St.start,I.width,4),Wt=Ct(_t.start,I.width,4);St.start<=Pt+1&&Tt===Wt&&Ct(St.start+St.count-1,I.width,4)===Tt?_t.count=Math.max(_t.count,St.start+St.count-_t.start):(++q,L[q]=St)}L.length=q+1;let et=i.getParameter(i.UNPACK_ROW_LENGTH),it=i.getParameter(i.UNPACK_SKIP_PIXELS),dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let lt=0,_t=L.length;lt<_t;lt++){let St=L[lt],Pt=Math.floor(St.start/4),Tt=Math.ceil(St.count/4),Wt=Pt%I.width,Q=Math.floor(Pt/I.width),Rt=Tt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(i.TEXTURE_2D,0,Wt,Q,Rt,bt,D,Y,I.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ct(k,I,D){let Y=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Y=i.TEXTURE_3D);let st=pt(k,I),L=I.source;e.bindTexture(Y,k.__webglTexture,i.TEXTURE0+D);let q=n.get(L);if(L.version!==q.__version||st===!0){e.activeTexture(i.TEXTURE0+D);let et=ge.getPrimaries(ge.workingColorSpace),it=I.colorSpace===Ds?null:ge.getPrimaries(I.colorSpace),dt=I.colorSpace===Ds||et===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let lt=S(I.image,!1,s.maxTextureSize);lt=wt(I,lt);let _t=r.convert(I.format,I.colorSpace),St=r.convert(I.type),Pt=v(I.internalFormat,_t,St,I.colorSpace,I.isVideoTexture);ht(Y,I);let Tt,Wt=I.mipmaps,Q=I.isVideoTexture!==!0,Rt=q.__version===void 0||st===!0,bt=L.dataReady,It=w(I,lt);if(I.isDepthTexture)Pt=M(I.format===or,I.type),Rt&&(Q?e.texStorage2D(i.TEXTURE_2D,1,Pt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Pt,lt.width,lt.height,0,_t,St,null));else if(I.isDataTexture)if(Wt.length>0){Q&&Rt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,Wt[0].width,Wt[0].height);for(let At=0,gt=Wt.length;At<gt;At++)Tt=Wt[At],Q?bt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Tt.width,Tt.height,_t,St,Tt.data):e.texImage2D(i.TEXTURE_2D,At,Pt,Tt.width,Tt.height,0,_t,St,Tt.data);I.generateMipmaps=!1}else Q?(Rt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,lt.width,lt.height),bt&&Et(I,lt,_t,St)):e.texImage2D(i.TEXTURE_2D,0,Pt,lt.width,lt.height,0,_t,St,lt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Q&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Pt,Wt[0].width,Wt[0].height,lt.depth);for(let At=0,gt=Wt.length;At<gt;At++)if(Tt=Wt[At],I.format!==ui)if(_t!==null)if(Q){if(bt)if(I.layerUpdates.size>0){let kt=md(Tt.width,Tt.height,I.format,I.type);for(let Kt of I.layerUpdates){let Vt=Tt.data.subarray(Kt*kt/Tt.data.BYTES_PER_ELEMENT,(Kt+1)*kt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Kt,Tt.width,Tt.height,1,_t,Vt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Tt.width,Tt.height,lt.depth,_t,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,Pt,Tt.width,Tt.height,lt.depth,0,Tt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Tt.width,Tt.height,lt.depth,_t,St,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,Pt,Tt.width,Tt.height,lt.depth,0,_t,St,Tt.data)}else{Q&&Rt&&e.texStorage2D(i.TEXTURE_2D,It,Pt,Wt[0].width,Wt[0].height);for(let At=0,gt=Wt.length;At<gt;At++)Tt=Wt[At],I.format!==ui?_t!==null?Q?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,Tt.width,Tt.height,_t,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,At,Pt,Tt.width,Tt.height,0,Tt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?bt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Tt.width,Tt.height,_t,St,Tt.data):e.texImage2D(i.TEXTURE_2D,At,Pt,Tt.width,Tt.height,0,_t,St,Tt.data)}else if(I.isDataArrayTexture)if(Q){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Pt,lt.width,lt.height,lt.depth),bt)if(I.layerUpdates.size>0){let At=md(lt.width,lt.height,I.format,I.type);for(let gt of I.layerUpdates){let kt=lt.data.subarray(gt*At/lt.data.BYTES_PER_ELEMENT,(gt+1)*At/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,lt.width,lt.height,1,_t,St,kt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,_t,St,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,lt.width,lt.height,lt.depth,0,_t,St,lt.data);else if(I.isData3DTexture)Q?(Rt&&e.texStorage3D(i.TEXTURE_3D,It,Pt,lt.width,lt.height,lt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,_t,St,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,lt.width,lt.height,lt.depth,0,_t,St,lt.data);else if(I.isFramebufferTexture){if(Rt)if(Q)e.texStorage2D(i.TEXTURE_2D,It,Pt,lt.width,lt.height);else{let At=lt.width,gt=lt.height;for(let kt=0;kt<It;kt++)e.texImage2D(i.TEXTURE_2D,kt,Pt,At,gt,0,_t,St,null),At>>=1,gt>>=1}}else if(Wt.length>0){if(Q&&Rt){let At=vt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,It,Pt,At.width,At.height)}for(let At=0,gt=Wt.length;At<gt;At++)Tt=Wt[At],Q?bt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,_t,St,Tt):e.texImage2D(i.TEXTURE_2D,At,Pt,_t,St,Tt);I.generateMipmaps=!1}else if(Q){if(Rt){let At=vt(lt);e.texStorage2D(i.TEXTURE_2D,It,Pt,At.width,At.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,St,lt)}else e.texImage2D(i.TEXTURE_2D,0,Pt,_t,St,lt);p(I)&&f(Y),q.__version=L.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function xt(k,I,D){if(I.image.length!==6)return;let Y=pt(k,I),st=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+D);let L=n.get(st);if(st.version!==L.__version||Y===!0){e.activeTexture(i.TEXTURE0+D);let q=ge.getPrimaries(ge.workingColorSpace),et=I.colorSpace===Ds?null:ge.getPrimaries(I.colorSpace),it=I.colorSpace===Ds||q===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let dt=I.isCompressedTexture||I.image[0].isCompressedTexture,lt=I.image[0]&&I.image[0].isDataTexture,_t=[];for(let gt=0;gt<6;gt++)!dt&&!lt?_t[gt]=S(I.image[gt],!0,s.maxCubemapSize):_t[gt]=lt?I.image[gt].image:I.image[gt],_t[gt]=wt(I,_t[gt]);let St=_t[0],Pt=r.convert(I.format,I.colorSpace),Tt=r.convert(I.type),Wt=v(I.internalFormat,Pt,Tt,I.colorSpace),Q=I.isVideoTexture!==!0,Rt=L.__version===void 0||Y===!0,bt=st.dataReady,It=w(I,St);ht(i.TEXTURE_CUBE_MAP,I);let At;if(dt){Q&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Wt,St.width,St.height);for(let gt=0;gt<6;gt++){At=_t[gt].mipmaps;for(let kt=0;kt<At.length;kt++){let Kt=At[kt];I.format!==ui?Pt!==null?Q?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,Kt.width,Kt.height,Pt,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,Wt,Kt.width,Kt.height,0,Kt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,Kt.width,Kt.height,Pt,Tt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,Wt,Kt.width,Kt.height,0,Pt,Tt,Kt.data)}}}else{if(At=I.mipmaps,Q&&Rt){At.length>0&&It++;let gt=vt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Wt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(lt){Q?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,_t[gt].width,_t[gt].height,Pt,Tt,_t[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Wt,_t[gt].width,_t[gt].height,0,Pt,Tt,_t[gt].data);for(let kt=0;kt<At.length;kt++){let Vt=At[kt].image[gt].image;Q?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,Vt.width,Vt.height,Pt,Tt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,Wt,Vt.width,Vt.height,0,Pt,Tt,Vt.data)}}else{Q?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Pt,Tt,_t[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Wt,Pt,Tt,_t[gt]);for(let kt=0;kt<At.length;kt++){let Kt=At[kt];Q?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,Pt,Tt,Kt.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,Wt,Pt,Tt,Kt.image[gt])}}}p(I)&&f(i.TEXTURE_CUBE_MAP),L.__version=st.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function mt(k,I,D,Y,st,L){let q=r.convert(D.format,D.colorSpace),et=r.convert(D.type),it=v(D.internalFormat,q,et,D.colorSpace),dt=n.get(I),lt=n.get(D);if(lt.__renderTarget=I,!dt.__hasExternalTextures){let _t=Math.max(1,I.width>>L),St=Math.max(1,I.height>>L);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,L,it,_t,St,I.depth,0,q,et,null):e.texImage2D(st,L,it,_t,St,0,q,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),at(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,st,lt.__webglTexture,0,F(I)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,st,lt.__webglTexture,L),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(k,I,D){if(i.bindRenderbuffer(i.RENDERBUFFER,k),I.depthBuffer){let Y=I.depthTexture,st=Y&&Y.isDepthTexture?Y.type:null,L=M(I.stencilBuffer,st),q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F(I),L,I.width,I.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,F(I),L,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,L,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,k)}else{let Y=I.textures;for(let st=0;st<Y.length;st++){let L=Y[st],q=r.convert(L.format,L.colorSpace),et=r.convert(L.type),it=v(L.internalFormat,q,et,L.colorSpace);at(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F(I),it,I.width,I.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,F(I),it,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,it,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(k,I,D){let Y=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(I.depthTexture);if(st.__renderTarget=I,(!st.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),Y){if(st.__webglInit===void 0&&(st.__webglInit=!0,I.depthTexture.addEventListener("dispose",E)),st.__webglTexture===void 0){st.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ht(i.TEXTURE_CUBE_MAP,I.depthTexture);let dt=r.convert(I.depthTexture.format),lt=r.convert(I.depthTexture.type),_t;I.depthTexture.format===Ji?_t=i.DEPTH_COMPONENT24:I.depthTexture.format===or&&(_t=i.DEPTH24_STENCIL8);for(let St=0;St<6;St++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,I.width,I.height,0,dt,lt,null)}}else O(I.depthTexture,0);let L=st.__webglTexture,q=F(I),et=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,it=I.depthTexture.format===or?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===Ji)at(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,L,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,it,et,L,0);else if(I.depthTexture.format===or)at(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,L,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,it,et,L,0);else throw new Error("Unknown depthTexture format")}function K(k){let I=n.get(k),D=k.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==k.depthTexture){let Y=k.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Y){let st=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Y.removeEventListener("dispose",st)};Y.addEventListener("dispose",st),I.__depthDisposeCallback=st}I.__boundDepthTexture=Y}if(k.depthTexture&&!I.__autoAllocateDepthBuffer)if(D)for(let Y=0;Y<6;Y++)j(I.__webglFramebuffer[Y],k,Y);else{let Y=k.texture.mipmaps;Y&&Y.length>0?j(I.__webglFramebuffer[0],k,0):j(I.__webglFramebuffer,k,0)}else if(D){I.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[Y]),I.__webglDepthbuffer[Y]===void 0)I.__webglDepthbuffer[Y]=i.createRenderbuffer(),H(I.__webglDepthbuffer[Y],k,!1);else{let st=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=I.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,L)}}else{let Y=k.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),H(I.__webglDepthbuffer,k,!1);else{let st=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,L)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(k,I,D){let Y=n.get(k);I!==void 0&&mt(Y.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&K(k)}function P(k){let I=k.texture,D=n.get(k),Y=n.get(I);k.addEventListener("dispose",C);let st=k.textures,L=k.isWebGLCubeRenderTarget===!0,q=st.length>1;if(q||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=I.version,o.memory.textures++),L){D.__webglFramebuffer=[];for(let et=0;et<6;et++)if(I.mipmaps&&I.mipmaps.length>0){D.__webglFramebuffer[et]=[];for(let it=0;it<I.mipmaps.length;it++)D.__webglFramebuffer[et][it]=i.createFramebuffer()}else D.__webglFramebuffer[et]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){D.__webglFramebuffer=[];for(let et=0;et<I.mipmaps.length;et++)D.__webglFramebuffer[et]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(q)for(let et=0,it=st.length;et<it;et++){let dt=n.get(st[et]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&at(k)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let it=st[et];D.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[et]);let dt=r.convert(it.format,it.colorSpace),lt=r.convert(it.type),_t=v(it.internalFormat,dt,lt,it.colorSpace,k.isXRRenderTarget===!0),St=F(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,_t,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,D.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),H(D.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ht(i.TEXTURE_CUBE_MAP,I);for(let et=0;et<6;et++)if(I.mipmaps&&I.mipmaps.length>0)for(let it=0;it<I.mipmaps.length;it++)mt(D.__webglFramebuffer[et][it],k,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else mt(D.__webglFramebuffer[et],k,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);p(I)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(q){for(let et=0,it=st.length;et<it;et++){let dt=st[et],lt=n.get(dt),_t=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(_t=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,lt.__webglTexture),ht(_t,dt),mt(D.__webglFramebuffer,k,dt,i.COLOR_ATTACHMENT0+et,_t,0),p(dt)&&f(_t)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(et=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Y.__webglTexture),ht(et,I),I.mipmaps&&I.mipmaps.length>0)for(let it=0;it<I.mipmaps.length;it++)mt(D.__webglFramebuffer[it],k,I,i.COLOR_ATTACHMENT0,et,it);else mt(D.__webglFramebuffer,k,I,i.COLOR_ATTACHMENT0,et,0);p(I)&&f(et),e.unbindTexture()}k.depthBuffer&&K(k)}function B(k){let I=k.textures;for(let D=0,Y=I.length;D<Y;D++){let st=I[D];if(p(st)){let L=x(k),q=n.get(st).__webglTexture;e.bindTexture(L,q),f(L),e.unbindTexture()}}}let J=[],tt=[];function Z(k){if(k.samples>0){if(at(k)===!1){let I=k.textures,D=k.width,Y=k.height,st=i.COLOR_BUFFER_BIT,L=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(k),et=I.length>1;if(et)for(let dt=0;dt<I.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer);let it=k.texture.mipmaps;it&&it.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let dt=0;dt<I.length;dt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[dt]);let lt=n.get(I[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,D,Y,0,0,D,Y,st,i.NEAREST),l===!0&&(J.length=0,tt.length=0,J.push(i.COLOR_ATTACHMENT0+dt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(J.push(L),tt.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let dt=0;dt<I.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,q.__webglColorRenderbuffer[dt]);let lt=n.get(I[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let I=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function F(k){return Math.min(s.maxSamples,k.samples)}function at(k){let I=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Mt(k){let I=o.render.frame;h.get(k)!==I&&(h.set(k,I),k.update())}function wt(k,I){let D=k.colorSpace,Y=k.format,st=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||D!==Nr&&D!==Ds&&(ge.getTransfer(D)===Me?(Y!==ui||st!==Wn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",D)),I}function vt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=G,this.setTextureCube=X,this.rebindTextures=nt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=at,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function H3(i,t){function e(n,s=Ds){let r,o=ge.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ed)return i.BYTE;if(n===nd)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===Ah)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===rd)return i.ALPHA;if(n===od)return i.RGB;if(n===ui)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===Rh)return i.RED;if(n===Ih)return i.RED_INTEGER;if(n===Xr)return i.RG;if(n===Ph)return i.RG_INTEGER;if(n===Lh)return i.RGBA_INTEGER;if(n===Ec||n===Cc||n===Rc||n===Ic)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ic)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dh||n===Uh||n===Nh||n===Fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oh||n===Bh||n===kh||n===zh||n===Vh||n===Gh||n===Hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oh||n===Bh)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zh)return r.COMPRESSED_R11_EAC;if(n===Vh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gh)return r.COMPRESSED_RG11_EAC;if(n===Hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wh||n===Xh||n===qh||n===Yh||n===Zh||n===jh||n===Jh||n===$h||n===Kh||n===Qh||n===tf||n===ef||n===nf||n===sf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$h)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tf)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ef)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nf)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sf)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rf||n===of||n===af)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rf)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===of)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===af)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cf||n===lf||n===hf||n===ff)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ff)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X3=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new rc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hi({vertexShader:W3,fragmentShader:X3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Id=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null,S=typeof XRWebGLBinding<"u",p=new Rd,f={},x=e.getContextAttributes(),v=null,M=null,w=[],E=[],C=new Lt,y=null,_=new xn;_.viewport=new Ne;let T=new xn;T.viewport=new Ne;let b=[_,T],R=new vh,N=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let xt=w[ct];return xt===void 0&&(xt=new qo,w[ct]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ct){let xt=w[ct];return xt===void 0&&(xt=new qo,w[ct]=xt),xt.getGripSpace()},this.getHand=function(ct){let xt=w[ct];return xt===void 0&&(xt=new qo,w[ct]=xt),xt.getHandSpace()};function O(ct){let xt=E.indexOf(ct.inputSource);if(xt===-1)return;let mt=w[xt];mt!==void 0&&(mt.update(ct.inputSource,ct.frame,c||o),mt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",G);for(let ct=0;ct<w.length;ct++){let xt=E[ct];xt!==null&&(E[ct]=null,w[ct].disconnect(xt))}N=null,A=null,p.reset();for(let ct in f)delete f[ct];t.setRenderTarget(v),m=null,u=null,d=null,s=null,M=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(C),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,H=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=x.stencil?or:Ji,H=x.stencil?sa:Oi);let K={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(K),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ci(u.textureWidth,u.textureHeight,{format:ui,type:Wn,depthTexture:new er(u.textureWidth,u.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ci(m.framebufferWidth,m.framebufferHeight,{format:ui,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(ct){for(let xt=0;xt<ct.removed.length;xt++){let mt=ct.removed[xt],H=E.indexOf(mt);H>=0&&(E[H]=null,w[H].disconnect(mt))}for(let xt=0;xt<ct.added.length;xt++){let mt=ct.added[xt],H=E.indexOf(mt);if(H===-1){for(let K=0;K<w.length;K++)if(K>=E.length){E.push(mt),H=K;break}else if(E[K]===null){E[K]=mt,H=K;break}if(H===-1)break}let j=w[H];j&&j.connect(mt)}}let X=new W,U=new W;function $(ct,xt,mt){X.setFromMatrixPosition(xt.matrixWorld),U.setFromMatrixPosition(mt.matrixWorld);let H=X.distanceTo(U),j=xt.projectionMatrix.elements,K=mt.projectionMatrix.elements,nt=j[14]/(j[10]-1),P=j[14]/(j[10]+1),B=(j[9]+1)/j[5],J=(j[9]-1)/j[5],tt=(j[8]-1)/j[0],Z=(K[8]+1)/K[0],F=nt*tt,at=nt*Z,Mt=H/(-tt+Z),wt=Mt*-tt;if(xt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(wt),ct.translateZ(Mt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),j[10]===-1)ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let vt=nt+Mt,k=P+Mt,I=F-wt,D=at+(H-wt),Y=B*P/k*vt,st=J*P/k*vt;ct.projectionMatrix.makePerspective(I,D,Y,st,vt,k),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function ot(ct,xt){xt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(xt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let xt=ct.near,mt=ct.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(mt=p.depthFar)),R.near=T.near=_.near=xt,R.far=T.far=_.far=mt,(N!==R.near||A!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,A=R.far),R.layers.mask=ct.layers.mask|6,_.layers.mask=R.layers.mask&-5,T.layers.mask=R.layers.mask&-3;let H=ct.parent,j=R.cameras;ot(R,H);for(let K=0;K<j.length;K++)ot(j[K],H);j.length===2?$(R,_,T):R.projectionMatrix.copy(_.projectionMatrix),ht(ct,R,H)};function ht(ct,xt,mt){mt===null?ct.matrix.copy(xt.matrixWorld):(ct.matrix.copy(mt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(xt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Ho*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ct)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(ct){return f[ct]};let pt=null;function Ct(ct,xt){if(h=xt.getViewerPose(c||o),g=xt,h!==null){let mt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let H=!1;mt.length!==R.cameras.length&&(R.cameras.length=0,H=!0);for(let P=0;P<mt.length;P++){let B=mt[P],J=null;if(m!==null)J=m.getViewport(B);else{let Z=d.getViewSubImage(u,B);J=Z.viewport,P===0&&(t.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(M))}let tt=b[P];tt===void 0&&(tt=new xn,tt.layers.enable(P),tt.viewport=new Ne,b[P]=tt),tt.matrix.fromArray(B.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(B.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(J.x,J.y,J.width,J.height),P===0&&(R.matrix.copy(tt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),H===!0&&R.cameras.push(tt)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let P=d.getDepthInformation(mt[0]);P&&P.isValid&&P.texture&&p.init(P,s.renderState)}if(j&&j.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let P=0;P<mt.length;P++){let B=mt[P].camera;if(B){let J=f[B];J||(J=new rc,f[B]=J);let tt=d.getCameraImage(B);J.sourceTexture=tt}}}}for(let mt=0;mt<w.length;mt++){let H=E[mt],j=w[mt];H!==null&&j!==void 0&&j.update(H,xt,c||o)}pt&&pt(ct,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Et=new Om;Et.setAnimationLoop(Ct),this.setAnimationLoop=function(ct){pt=ct},this.dispose=function(){}}},Zr=new nn,q3=new he;function Y3(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,ud(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,x,v,M){f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,M)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),S(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,x,v):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===zn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===zn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=t.get(f),v=x.envMap,M=x.envMapRotation;v&&(p.envMap.value=v,Zr.copy(M),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),p.envMapRotation.value.setFromMatrix4(q3.makeRotationFromEuler(Zr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,x,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=v*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function S(p,f){let x=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z3(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let M=v.program;n.uniformBlockBinding(x,M)}function c(x,v){let M=s[x.id];M===void 0&&(g(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",p));let w=v.program;n.updateUBOMapping(x,w);let E=t.render.frame;r[x.id]!==E&&(u(x),r[x.id]=E)}function h(x){let v=d();x.__bindingPointIndex=v;let M=i.createBuffer(),w=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let v=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,C=M.length;E<C;E++){let y=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,T=y.length;_<T;_++){let b=y[_];if(m(b,E,_,w)===!0){let R=b.__offset,N=Array.isArray(b.value)?b.value:[b.value],A=0;for(let O=0;O<N.length;O++){let V=N[O],G=S(V);typeof V=="number"||typeof V=="boolean"?(b.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,R+A,b.__data)):V.isMatrix3?(b.__data[0]=V.elements[0],b.__data[1]=V.elements[1],b.__data[2]=V.elements[2],b.__data[3]=0,b.__data[4]=V.elements[3],b.__data[5]=V.elements[4],b.__data[6]=V.elements[5],b.__data[7]=0,b.__data[8]=V.elements[6],b.__data[9]=V.elements[7],b.__data[10]=V.elements[8],b.__data[11]=0):(V.toArray(b.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,v,M,w){let E=x.value,C=v+"_"+M;if(w[C]===void 0)return typeof E=="number"||typeof E=="boolean"?w[C]=E:w[C]=E.clone(),!0;{let y=w[C];if(typeof E=="number"||typeof E=="boolean"){if(y!==E)return w[C]=E,!0}else if(y.equals(E)===!1)return y.copy(E),!0}return!1}function g(x){let v=x.uniforms,M=0,w=16;for(let C=0,y=v.length;C<y;C++){let _=Array.isArray(v[C])?v[C]:[v[C]];for(let T=0,b=_.length;T<b;T++){let R=_[T],N=Array.isArray(R.value)?R.value:[R.value];for(let A=0,O=N.length;A<O;A++){let V=N[A],G=S(V),X=M%w,U=X%G.boundary,$=X+U;M+=U,$!==0&&w-$<G.storage&&(M+=w-$),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=G.storage}}}let E=M%w;return E>0&&(M+=w-E),x.__size=M,x.__cache={},this}function S(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Qt("WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){let v=x.target;v.removeEventListener("dispose",p);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var j3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function J3(){return is===null&&(is=new Qi(j3,16,16,Xr,ns),is.name="DFG_LUT",is.minFilter=_n,is.magFilter=_n,is.wrapS=ji,is.wrapT=ji,is.generateMipmaps=!1,is.needsUpdate=!0),is}var yf=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Wn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=m,p=new Set([Lh,Ph,Ih]),f=new Set([Wn,Oi,ia,sa,Eh,Ch]),x=new Uint32Array(4),v=new Int32Array(4),M=null,w=null,E=[],C=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=He;let b=0,R=0,N=null,A=-1,O=null,V=new Ne,G=new Ne,X=null,U=new te(0),$=0,ot=e.width,ht=e.height,pt=1,Ct=null,Et=null,ct=new Ne(0,0,ot,ht),xt=new Ne(0,0,ot,ht),mt=!1,H=new $o,j=!1,K=!1,nt=new he,P=new W,B=new Ne,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function Z(){return N===null?pt:1}let F=n;function at(z,rt){return e.getContext(z,rt)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),F===null){let rt="webgl2";if(F=at(rt,z),F===null)throw at(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw ee("WebGLRenderer: "+z.message),z}let Mt,wt,vt,k,I,D,Y,st,L,q,et,it,dt,lt,_t,St,Pt,Tt,Wt,Q,Rt,bt,It;function At(){Mt=new sv(F),Mt.init(),Rt=new H3(F,Mt),wt=new Jy(F,Mt,t,Rt),vt=new V3(F,Mt),wt.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),k=new av(F),I=new E3,D=new G3(F,Mt,vt,I,wt,Rt,k),Y=new iv(_),st=new u2(F),bt=new Zy(F,st),L=new rv(F,st,k,bt),q=new lv(F,L,st,bt,k),Tt=new cv(F,wt,D),_t=new $y(I),et=new A3(_,Y,Mt,wt,bt,_t),it=new Y3(_,I),dt=new R3,lt=new N3(Mt),Pt=new Yy(_,Y,vt,q,g,l),St=new z3(_,q,wt),It=new Z3(F,k,wt,vt),Wt=new jy(F,Mt,k),Q=new ov(F,Mt,k),k.programs=et.programs,_.capabilities=wt,_.extensions=Mt,_.properties=I,_.renderLists=dt,_.shadowMap=St,_.state=vt,_.info=k}At(),S!==Wn&&(y=new fv(S,e.width,e.height,s,r));let gt=new Id(_,F);this.xr=gt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let z=Mt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Mt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(z){z!==void 0&&(pt=z,this.setSize(ot,ht,!1))},this.getSize=function(z){return z.set(ot,ht)},this.setSize=function(z,rt,yt=!0){if(gt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=z,ht=rt,e.width=Math.floor(z*pt),e.height=Math.floor(rt*pt),yt===!0&&(e.style.width=z+"px",e.style.height=rt+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,z,rt)},this.getDrawingBufferSize=function(z){return z.set(ot*pt,ht*pt).floor()},this.setDrawingBufferSize=function(z,rt,yt){ot=z,ht=rt,pt=yt,e.width=Math.floor(z*yt),e.height=Math.floor(rt*yt),this.setViewport(0,0,z,rt)},this.setEffects=function(z){if(S===Wn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let rt=0;rt<z.length;rt++)if(z[rt].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(V)},this.getViewport=function(z){return z.copy(ct)},this.setViewport=function(z,rt,yt,ut){z.isVector4?ct.set(z.x,z.y,z.z,z.w):ct.set(z,rt,yt,ut),vt.viewport(V.copy(ct).multiplyScalar(pt).round())},this.getScissor=function(z){return z.copy(xt)},this.setScissor=function(z,rt,yt,ut){z.isVector4?xt.set(z.x,z.y,z.z,z.w):xt.set(z,rt,yt,ut),vt.scissor(G.copy(xt).multiplyScalar(pt).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(z){vt.setScissorTest(mt=z)},this.setOpaqueSort=function(z){Ct=z},this.setTransparentSort=function(z){Et=z},this.getClearColor=function(z){return z.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(z=!0,rt=!0,yt=!0){let ut=0;if(z){let ft=!1;if(N!==null){let Nt=N.texture.format;ft=p.has(Nt)}if(ft){let Nt=N.texture.type,Gt=f.has(Nt),Ft=Pt.getClearColor(),qt=Pt.getClearAlpha(),jt=Ft.r,se=Ft.g,ce=Ft.b;Gt?(x[0]=jt,x[1]=se,x[2]=ce,x[3]=qt,F.clearBufferuiv(F.COLOR,0,x)):(v[0]=jt,v[1]=se,v[2]=ce,v[3]=qt,F.clearBufferiv(F.COLOR,0,v))}else ut|=F.COLOR_BUFFER_BIT}rt&&(ut|=F.DEPTH_BUFFER_BIT),yt&&(ut|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&F.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),Pt.dispose(),dt.dispose(),lt.dispose(),I.dispose(),Y.dispose(),q.dispose(),bt.dispose(),It.dispose(),et.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",xi),gt.removeEventListener("sessionend",Xi),qi.stop()};function kt(z){z.preventDefault(),ja("WebGLRenderer: Context Lost."),T=!0}function Kt(){ja("WebGLRenderer: Context Restored."),T=!1;let z=k.autoReset,rt=St.enabled,yt=St.autoUpdate,ut=St.needsUpdate,ft=St.type;At(),k.autoReset=z,St.enabled=rt,St.autoUpdate=yt,St.needsUpdate=ut,St.type=ft}function Vt(z){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Xt(z){let rt=z.target;rt.removeEventListener("dispose",Xt),on(rt)}function on(z){un(z),I.remove(z)}function un(z){let rt=I.get(z).programs;rt!==void 0&&(rt.forEach(function(yt){et.releaseProgram(yt)}),z.isShaderMaterial&&et.releaseShaderCache(z))}this.renderBufferDirect=function(z,rt,yt,ut,ft,Nt){rt===null&&(rt=J);let Gt=ft.isMesh&&ft.matrixWorld.determinant()<0,Ft=Rg(z,rt,yt,ut,ft);vt.setMaterial(ut,Gt);let qt=yt.index,jt=1;if(ut.wireframe===!0){if(qt=L.getWireframeAttribute(yt),qt===void 0)return;jt=2}let se=yt.drawRange,ce=yt.attributes.position,$t=se.start*jt,we=(se.start+se.count)*jt;Nt!==null&&($t=Math.max($t,Nt.start*jt),we=Math.min(we,(Nt.start+Nt.count)*jt)),qt!==null?($t=Math.max($t,0),we=Math.min(we,qt.count)):ce!=null&&($t=Math.max($t,0),we=Math.min(we,ce.count));let Ke=we-$t;if(Ke<0||Ke===1/0)return;bt.setup(ft,ut,Ft,yt,qt);let Ye,Te=Wt;if(qt!==null&&(Ye=st.get(qt),Te=Q,Te.setIndex(Ye)),ft.isMesh)ut.wireframe===!0?(vt.setLineWidth(ut.wireframeLinewidth*Z()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(ft.isLine){let En=ut.linewidth;En===void 0&&(En=1),vt.setLineWidth(En*Z()),ft.isLineSegments?Te.setMode(F.LINES):ft.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else ft.isPoints?Te.setMode(F.POINTS):ft.isSprite&&Te.setMode(F.TRIANGLES);if(ft.isBatchedMesh)if(ft._multiDrawInstances!==null)Ja("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount,ft._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Te.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let En=ft._multiDrawStarts,Yt=ft._multiDrawCounts,ri=ft._multiDrawCount,_e=qt?st.get(qt).bytesPerElement:1,Ci=I.get(ut).currentProgram.getUniforms();for(let Yi=0;Yi<ri;Yi++)Ci.setValue(F,"_gl_DrawID",Yi),Te.render(En[Yi]/_e,Yt[Yi])}else if(ft.isInstancedMesh)Te.renderInstances($t,Ke,ft.count);else if(yt.isInstancedBufferGeometry){let En=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,Yt=Math.min(yt.instanceCount,En);Te.renderInstances($t,Ke,Yt)}else Te.render($t,Ke)};function Ut(z,rt,yt){z.transparent===!0&&z.side===In&&z.forceSinglePass===!1?(z.side=zn,z.needsUpdate=!0,hl(z,rt,yt),z.side=As,z.needsUpdate=!0,hl(z,rt,yt),z.side=In):hl(z,rt,yt)}this.compile=function(z,rt,yt=null){yt===null&&(yt=z),w=lt.get(yt),w.init(rt),C.push(w),yt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(rt.layers)&&(w.pushLight(ft),ft.castShadow&&w.pushShadow(ft))}),z!==yt&&z.traverseVisible(function(ft){ft.isLight&&ft.layers.test(rt.layers)&&(w.pushLight(ft),ft.castShadow&&w.pushShadow(ft))}),w.setupLights();let ut=new Set;return z.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let Nt=ft.material;if(Nt)if(Array.isArray(Nt))for(let Gt=0;Gt<Nt.length;Gt++){let Ft=Nt[Gt];Ut(Ft,yt,ft),ut.add(Ft)}else Ut(Nt,yt,ft),ut.add(Nt)}),w=C.pop(),ut},this.compileAsync=function(z,rt,yt=null){let ut=this.compile(z,rt,yt);return new Promise(ft=>{function Nt(){if(ut.forEach(function(Gt){I.get(Gt).currentProgram.isReady()&&ut.delete(Gt)}),ut.size===0){ft(z);return}setTimeout(Nt,10)}Mt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Jt=null;function Se(z){Jt&&Jt(z)}function xi(){qi.stop()}function Xi(){qi.start()}let qi=new Om;qi.setAnimationLoop(Se),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(z){Jt=z,gt.setAnimationLoop(z),z===null?qi.stop():qi.start()},gt.addEventListener("sessionstart",xi),gt.addEventListener("sessionend",Xi),this.render=function(z,rt){if(rt!==void 0&&rt.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;let yt=gt.enabled===!0&&gt.isPresenting===!0,ut=y!==null&&(N===null||yt)&&y.begin(_,N);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(rt),rt=gt.getCamera()),z.isScene===!0&&z.onBeforeRender(_,z,rt,N),w=lt.get(z,C.length),w.init(rt),C.push(w),nt.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),H.setFromProjectionMatrix(nt,Di,rt.reversedDepth),K=this.localClippingEnabled,j=_t.init(this.clippingPlanes,K),M=dt.get(z,E.length),M.init(),E.push(M),gt.enabled===!0&&gt.isPresenting===!0){let Gt=_.xr.getDepthSensingMesh();Gt!==null&&Ia(Gt,rt,-1/0,_.sortObjects)}Ia(z,rt,0,_.sortObjects),M.finish(),_.sortObjects===!0&&M.sort(Ct,Et),tt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,tt&&Pt.addToRenderList(M,z),this.info.render.frame++,j===!0&&_t.beginShadows();let ft=w.state.shadowsArray;if(St.render(ft,z,rt),j===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ut&&y.hasRenderPass())===!1){let Gt=M.opaque,Ft=M.transmissive;if(w.setupLights(),rt.isArrayCamera){let qt=rt.cameras;if(Ft.length>0)for(let jt=0,se=qt.length;jt<se;jt++){let ce=qt[jt];Pp(Gt,Ft,z,ce)}tt&&Pt.render(z);for(let jt=0,se=qt.length;jt<se;jt++){let ce=qt[jt];Ip(M,z,ce,ce.viewport)}}else Ft.length>0&&Pp(Gt,Ft,z,rt),tt&&Pt.render(z),Ip(M,z,rt)}N!==null&&R===0&&(D.updateMultisampleRenderTarget(N),D.updateRenderTargetMipmap(N)),ut&&y.end(_),z.isScene===!0&&z.onAfterRender(_,z,rt),bt.resetDefaultState(),A=-1,O=null,C.pop(),C.length>0?(w=C[C.length-1],j===!0&&_t.setGlobalState(_.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?M=E[E.length-1]:M=null};function Ia(z,rt,yt,ut){if(z.visible===!1)return;if(z.layers.test(rt.layers)){if(z.isGroup)yt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(rt);else if(z.isLight)w.pushLight(z),z.castShadow&&w.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||H.intersectsSprite(z)){ut&&B.setFromMatrixPosition(z.matrixWorld).applyMatrix4(nt);let Gt=q.update(z),Ft=z.material;Ft.visible&&M.push(z,Gt,Ft,yt,B.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||H.intersectsObject(z))){let Gt=q.update(z),Ft=z.material;if(ut&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),B.copy(z.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),B.copy(Gt.boundingSphere.center)),B.applyMatrix4(z.matrixWorld).applyMatrix4(nt)),Array.isArray(Ft)){let qt=Gt.groups;for(let jt=0,se=qt.length;jt<se;jt++){let ce=qt[jt],$t=Ft[ce.materialIndex];$t&&$t.visible&&M.push(z,Gt,$t,yt,B.z,ce)}}else Ft.visible&&M.push(z,Gt,Ft,yt,B.z,null)}}let Nt=z.children;for(let Gt=0,Ft=Nt.length;Gt<Ft;Gt++)Ia(Nt[Gt],rt,yt,ut)}function Ip(z,rt,yt,ut){let{opaque:ft,transmissive:Nt,transparent:Gt}=z;w.setupLightsView(yt),j===!0&&_t.setGlobalState(_.clippingPlanes,yt),ut&&vt.viewport(V.copy(ut)),ft.length>0&&ll(ft,rt,yt),Nt.length>0&&ll(Nt,rt,yt),Gt.length>0&&ll(Gt,rt,yt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Pp(z,rt,yt,ut){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ut.id]===void 0){let $t=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ut.id]=new ci(1,1,{generateMipmaps:!0,type:$t?ns:Wn,minFilter:rr,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Nt=w.state.transmissionRenderTarget[ut.id],Gt=ut.viewport||V;Nt.setSize(Gt.z*_.transmissionResolutionScale,Gt.w*_.transmissionResolutionScale);let Ft=_.getRenderTarget(),qt=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(Nt),_.getClearColor(U),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Pt.render(yt);let se=_.toneMapping;_.toneMapping=Fi;let ce=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),w.setupLightsView(ut),j===!0&&_t.setGlobalState(_.clippingPlanes,ut),ll(z,yt,ut),D.updateMultisampleRenderTarget(Nt),D.updateRenderTargetMipmap(Nt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let we=0,Ke=rt.length;we<Ke;we++){let Ye=rt[we],{object:Te,geometry:En,material:Yt,group:ri}=Ye;if(Yt.side===In&&Te.layers.test(ut.layers)){let _e=Yt.side;Yt.side=zn,Yt.needsUpdate=!0,Lp(Te,yt,ut,En,Yt,ri),Yt.side=_e,Yt.needsUpdate=!0,$t=!0}}$t===!0&&(D.updateMultisampleRenderTarget(Nt),D.updateRenderTargetMipmap(Nt))}_.setRenderTarget(Ft,qt,jt),_.setClearColor(U,$),ce!==void 0&&(ut.viewport=ce),_.toneMapping=se}function ll(z,rt,yt){let ut=rt.isScene===!0?rt.overrideMaterial:null;for(let ft=0,Nt=z.length;ft<Nt;ft++){let Gt=z[ft],{object:Ft,geometry:qt,group:jt}=Gt,se=Gt.material;se.allowOverride===!0&&ut!==null&&(se=ut),Ft.layers.test(yt.layers)&&Lp(Ft,rt,yt,qt,se,jt)}}function Lp(z,rt,yt,ut,ft,Nt){z.onBeforeRender(_,rt,yt,ut,ft,Nt),z.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ft.onBeforeRender(_,rt,yt,ut,z,Nt),ft.transparent===!0&&ft.side===In&&ft.forceSinglePass===!1?(ft.side=zn,ft.needsUpdate=!0,_.renderBufferDirect(yt,rt,ut,ft,z,Nt),ft.side=As,ft.needsUpdate=!0,_.renderBufferDirect(yt,rt,ut,ft,z,Nt),ft.side=In):_.renderBufferDirect(yt,rt,ut,ft,z,Nt),z.onAfterRender(_,rt,yt,ut,ft,Nt)}function hl(z,rt,yt){rt.isScene!==!0&&(rt=J);let ut=I.get(z),ft=w.state.lights,Nt=w.state.shadowsArray,Gt=ft.state.version,Ft=et.getParameters(z,ft.state,Nt,rt,yt),qt=et.getProgramCacheKey(Ft),jt=ut.programs;ut.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?rt.environment:null,ut.fog=rt.fog;let se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;ut.envMap=Y.get(z.envMap||ut.environment,se),ut.envMapRotation=ut.environment!==null&&z.envMap===null?rt.environmentRotation:z.envMapRotation,jt===void 0&&(z.addEventListener("dispose",Xt),jt=new Map,ut.programs=jt);let ce=jt.get(qt);if(ce!==void 0){if(ut.currentProgram===ce&&ut.lightsStateVersion===Gt)return Up(z,Ft),ce}else Ft.uniforms=et.getUniforms(z),z.onBeforeCompile(Ft,_),ce=et.acquireProgram(Ft,qt),jt.set(qt,ce),ut.uniforms=Ft.uniforms;let $t=ut.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&($t.clippingPlanes=_t.uniform),Up(z,Ft),ut.needsLights=Pg(z),ut.lightsStateVersion=Gt,ut.needsLights&&($t.ambientLightColor.value=ft.state.ambient,$t.lightProbe.value=ft.state.probe,$t.directionalLights.value=ft.state.directional,$t.directionalLightShadows.value=ft.state.directionalShadow,$t.spotLights.value=ft.state.spot,$t.spotLightShadows.value=ft.state.spotShadow,$t.rectAreaLights.value=ft.state.rectArea,$t.ltc_1.value=ft.state.rectAreaLTC1,$t.ltc_2.value=ft.state.rectAreaLTC2,$t.pointLights.value=ft.state.point,$t.pointLightShadows.value=ft.state.pointShadow,$t.hemisphereLights.value=ft.state.hemi,$t.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,$t.spotLightMatrix.value=ft.state.spotLightMatrix,$t.spotLightMap.value=ft.state.spotLightMap,$t.pointShadowMatrix.value=ft.state.pointShadowMatrix),ut.currentProgram=ce,ut.uniformsList=null,ce}function Dp(z){if(z.uniformsList===null){let rt=z.currentProgram.getUniforms();z.uniformsList=oa.seqWithValue(rt.seq,z.uniforms)}return z.uniformsList}function Up(z,rt){let yt=I.get(z);yt.outputColorSpace=rt.outputColorSpace,yt.batching=rt.batching,yt.batchingColor=rt.batchingColor,yt.instancing=rt.instancing,yt.instancingColor=rt.instancingColor,yt.instancingMorph=rt.instancingMorph,yt.skinning=rt.skinning,yt.morphTargets=rt.morphTargets,yt.morphNormals=rt.morphNormals,yt.morphColors=rt.morphColors,yt.morphTargetsCount=rt.morphTargetsCount,yt.numClippingPlanes=rt.numClippingPlanes,yt.numIntersection=rt.numClipIntersection,yt.vertexAlphas=rt.vertexAlphas,yt.vertexTangents=rt.vertexTangents,yt.toneMapping=rt.toneMapping}function Rg(z,rt,yt,ut,ft){rt.isScene!==!0&&(rt=J),D.resetTextureUnits();let Nt=rt.fog,Gt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?rt.environment:null,Ft=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Nr,qt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,jt=Y.get(ut.envMap||Gt,qt),se=ut.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,ce=!!yt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),$t=!!yt.morphAttributes.position,we=!!yt.morphAttributes.normal,Ke=!!yt.morphAttributes.color,Ye=Fi;ut.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ye=_.toneMapping);let Te=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,En=Te!==void 0?Te.length:0,Yt=I.get(ut),ri=w.state.lights;if(j===!0&&(K===!0||z!==O)){let dn=z===O&&ut.id===A;_t.setState(ut,z,dn)}let _e=!1;ut.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==ri.state.version||Yt.outputColorSpace!==Ft||ft.isBatchedMesh&&Yt.batching===!1||!ft.isBatchedMesh&&Yt.batching===!0||ft.isBatchedMesh&&Yt.batchingColor===!0&&ft.colorTexture===null||ft.isBatchedMesh&&Yt.batchingColor===!1&&ft.colorTexture!==null||ft.isInstancedMesh&&Yt.instancing===!1||!ft.isInstancedMesh&&Yt.instancing===!0||ft.isSkinnedMesh&&Yt.skinning===!1||!ft.isSkinnedMesh&&Yt.skinning===!0||ft.isInstancedMesh&&Yt.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Yt.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Yt.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Yt.instancingMorph===!1&&ft.morphTexture!==null||Yt.envMap!==jt||ut.fog===!0&&Yt.fog!==Nt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==_t.numPlanes||Yt.numIntersection!==_t.numIntersection)||Yt.vertexAlphas!==se||Yt.vertexTangents!==ce||Yt.morphTargets!==$t||Yt.morphNormals!==we||Yt.morphColors!==Ke||Yt.toneMapping!==Ye||Yt.morphTargetsCount!==En)&&(_e=!0):(_e=!0,Yt.__version=ut.version);let Ci=Yt.currentProgram;_e===!0&&(Ci=hl(ut,rt,ft));let Yi=!1,wr=!1,Mo=!1,Ie=Ci.getUniforms(),gn=Yt.uniforms;if(vt.useProgram(Ci.program)&&(Yi=!0,wr=!0,Mo=!0),ut.id!==A&&(A=ut.id,wr=!0),Yi||O!==z){vt.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Ie.setValue(F,"projectionMatrix",z.projectionMatrix),Ie.setValue(F,"viewMatrix",z.matrixWorldInverse);let qs=Ie.map.cameraPosition;qs!==void 0&&qs.setValue(F,P.setFromMatrixPosition(z.matrixWorld)),wt.logarithmicDepthBuffer&&Ie.setValue(F,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ie.setValue(F,"isOrthographic",z.isOrthographicCamera===!0),O!==z&&(O=z,wr=!0,Mo=!0)}if(Yt.needsLights&&(ri.state.directionalShadowMap.length>0&&Ie.setValue(F,"directionalShadowMap",ri.state.directionalShadowMap,D),ri.state.spotShadowMap.length>0&&Ie.setValue(F,"spotShadowMap",ri.state.spotShadowMap,D),ri.state.pointShadowMap.length>0&&Ie.setValue(F,"pointShadowMap",ri.state.pointShadowMap,D)),ft.isSkinnedMesh){Ie.setOptional(F,ft,"bindMatrix"),Ie.setOptional(F,ft,"bindMatrixInverse");let dn=ft.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ie.setValue(F,"boneTexture",dn.boneTexture,D))}ft.isBatchedMesh&&(Ie.setOptional(F,ft,"batchingTexture"),Ie.setValue(F,"batchingTexture",ft._matricesTexture,D),Ie.setOptional(F,ft,"batchingIdTexture"),Ie.setValue(F,"batchingIdTexture",ft._indirectTexture,D),Ie.setOptional(F,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Ie.setValue(F,"batchingColorTexture",ft._colorsTexture,D));let Xs=yt.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Tt.update(ft,yt,Ci),(wr||Yt.receiveShadow!==ft.receiveShadow)&&(Yt.receiveShadow=ft.receiveShadow,Ie.setValue(F,"receiveShadow",ft.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&rt.environment!==null&&(gn.envMapIntensity.value=rt.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=J3()),wr&&(Ie.setValue(F,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&Ig(gn,Mo),Nt&&ut.fog===!0&&it.refreshFogUniforms(gn,Nt),it.refreshMaterialUniforms(gn,ut,pt,ht,w.state.transmissionRenderTarget[z.id]),oa.upload(F,Dp(Yt),gn,D)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(oa.upload(F,Dp(Yt),gn,D),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ie.setValue(F,"center",ft.center),Ie.setValue(F,"modelViewMatrix",ft.modelViewMatrix),Ie.setValue(F,"normalMatrix",ft.normalMatrix),Ie.setValue(F,"modelMatrix",ft.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){let dn=ut.uniformsGroups;for(let qs=0,So=dn.length;qs<So;qs++){let Np=dn[qs];It.update(Np,Ci),It.bind(Np,Ci)}}return Ci}function Ig(z,rt){z.ambientLightColor.needsUpdate=rt,z.lightProbe.needsUpdate=rt,z.directionalLights.needsUpdate=rt,z.directionalLightShadows.needsUpdate=rt,z.pointLights.needsUpdate=rt,z.pointLightShadows.needsUpdate=rt,z.spotLights.needsUpdate=rt,z.spotLightShadows.needsUpdate=rt,z.rectAreaLights.needsUpdate=rt,z.hemisphereLights.needsUpdate=rt}function Pg(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(z,rt,yt){let ut=I.get(z);ut.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),I.get(z.texture).__webglTexture=rt,I.get(z.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:yt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,rt){let yt=I.get(z);yt.__webglFramebuffer=rt,yt.__useDefaultFramebuffer=rt===void 0};let Lg=F.createFramebuffer();this.setRenderTarget=function(z,rt=0,yt=0){N=z,b=rt,R=yt;let ut=null,ft=!1,Nt=!1;if(z){let Ft=I.get(z);if(Ft.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(F.FRAMEBUFFER,Ft.__webglFramebuffer),V.copy(z.viewport),G.copy(z.scissor),X=z.scissorTest,vt.viewport(V),vt.scissor(G),vt.setScissorTest(X),A=-1;return}else if(Ft.__webglFramebuffer===void 0)D.setupRenderTarget(z);else if(Ft.__hasExternalTextures)D.rebindTextures(z,I.get(z.texture).__webglTexture,I.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let se=z.depthTexture;if(Ft.__boundDepthTexture!==se){if(se!==null&&I.has(se)&&(z.width!==se.image.width||z.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(z)}}let qt=z.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Nt=!0);let jt=I.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(jt[rt])?ut=jt[rt][yt]:ut=jt[rt],ft=!0):z.samples>0&&D.useMultisampledRTT(z)===!1?ut=I.get(z).__webglMultisampledFramebuffer:Array.isArray(jt)?ut=jt[yt]:ut=jt,V.copy(z.viewport),G.copy(z.scissor),X=z.scissorTest}else V.copy(ct).multiplyScalar(pt).floor(),G.copy(xt).multiplyScalar(pt).floor(),X=mt;if(yt!==0&&(ut=Lg),vt.bindFramebuffer(F.FRAMEBUFFER,ut)&&vt.drawBuffers(z,ut),vt.viewport(V),vt.scissor(G),vt.setScissorTest(X),ft){let Ft=I.get(z.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft.__webglTexture,yt)}else if(Nt){let Ft=rt;for(let qt=0;qt<z.textures.length;qt++){let jt=I.get(z.textures[qt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+qt,jt.__webglTexture,yt,Ft)}}else if(z!==null&&yt!==0){let Ft=I.get(z.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ft.__webglTexture,yt)}A=-1},this.readRenderTargetPixels=function(z,rt,yt,ut,ft,Nt,Gt,Ft=0){if(!(z&&z.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=I.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Gt!==void 0&&(qt=qt[Gt]),qt){vt.bindFramebuffer(F.FRAMEBUFFER,qt);try{let jt=z.textures[Ft],se=jt.format,ce=jt.type;if(z.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ft),!wt.textureFormatReadable(se)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(ce)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=z.width-ut&&yt>=0&&yt<=z.height-ft&&F.readPixels(rt,yt,ut,ft,Rt.convert(se),Rt.convert(ce),Nt)}finally{let jt=N!==null?I.get(N).__webglFramebuffer:null;vt.bindFramebuffer(F.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(z,rt,yt,ut,ft,Nt,Gt,Ft=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=I.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Gt!==void 0&&(qt=qt[Gt]),qt)if(rt>=0&&rt<=z.width-ut&&yt>=0&&yt<=z.height-ft){vt.bindFramebuffer(F.FRAMEBUFFER,qt);let jt=z.textures[Ft],se=jt.format,ce=jt.type;if(z.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ft),!wt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.bufferData(F.PIXEL_PACK_BUFFER,Nt.byteLength,F.STREAM_READ),F.readPixels(rt,yt,ut,ft,Rt.convert(se),Rt.convert(ce),0);let we=N!==null?I.get(N).__webglFramebuffer:null;vt.bindFramebuffer(F.FRAMEBUFFER,we);let Ke=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await sm(F,Ke,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Nt),F.deleteBuffer($t),F.deleteSync(Ke),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,rt=null,yt=0){let ut=Math.pow(2,-yt),ft=Math.floor(z.image.width*ut),Nt=Math.floor(z.image.height*ut),Gt=rt!==null?rt.x:0,Ft=rt!==null?rt.y:0;D.setTexture2D(z,0),F.copyTexSubImage2D(F.TEXTURE_2D,yt,0,0,Gt,Ft,ft,Nt),vt.unbindTexture()};let Dg=F.createFramebuffer(),Ug=F.createFramebuffer();this.copyTextureToTexture=function(z,rt,yt=null,ut=null,ft=0,Nt=0){let Gt,Ft,qt,jt,se,ce,$t,we,Ke,Ye=z.isCompressedTexture?z.mipmaps[Nt]:z.image;if(yt!==null)Gt=yt.max.x-yt.min.x,Ft=yt.max.y-yt.min.y,qt=yt.isBox3?yt.max.z-yt.min.z:1,jt=yt.min.x,se=yt.min.y,ce=yt.isBox3?yt.min.z:0;else{let gn=Math.pow(2,-ft);Gt=Math.floor(Ye.width*gn),Ft=Math.floor(Ye.height*gn),z.isDataArrayTexture?qt=Ye.depth:z.isData3DTexture?qt=Math.floor(Ye.depth*gn):qt=1,jt=0,se=0,ce=0}ut!==null?($t=ut.x,we=ut.y,Ke=ut.z):($t=0,we=0,Ke=0);let Te=Rt.convert(rt.format),En=Rt.convert(rt.type),Yt;rt.isData3DTexture?(D.setTexture3D(rt,0),Yt=F.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(D.setTexture2DArray(rt,0),Yt=F.TEXTURE_2D_ARRAY):(D.setTexture2D(rt,0),Yt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,rt.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,rt.unpackAlignment);let ri=F.getParameter(F.UNPACK_ROW_LENGTH),_e=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ci=F.getParameter(F.UNPACK_SKIP_PIXELS),Yi=F.getParameter(F.UNPACK_SKIP_ROWS),wr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ye.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ye.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,se),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ce);let Mo=z.isDataArrayTexture||z.isData3DTexture,Ie=rt.isDataArrayTexture||rt.isData3DTexture;if(z.isDepthTexture){let gn=I.get(z),Xs=I.get(rt),dn=I.get(gn.__renderTarget),qs=I.get(Xs.__renderTarget);vt.bindFramebuffer(F.READ_FRAMEBUFFER,dn.__webglFramebuffer),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,qs.__webglFramebuffer);for(let So=0;So<qt;So++)Mo&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,I.get(z).__webglTexture,ft,ce+So),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,I.get(rt).__webglTexture,Nt,Ke+So)),F.blitFramebuffer(jt,se,Gt,Ft,$t,we,Gt,Ft,F.DEPTH_BUFFER_BIT,F.NEAREST);vt.bindFramebuffer(F.READ_FRAMEBUFFER,null),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ft!==0||z.isRenderTargetTexture||I.has(z)){let gn=I.get(z),Xs=I.get(rt);vt.bindFramebuffer(F.READ_FRAMEBUFFER,Dg),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ug);for(let dn=0;dn<qt;dn++)Mo?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,ft,ce+dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,ft),Ie?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xs.__webglTexture,Nt,Ke+dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Xs.__webglTexture,Nt),ft!==0?F.blitFramebuffer(jt,se,Gt,Ft,$t,we,Gt,Ft,F.COLOR_BUFFER_BIT,F.NEAREST):Ie?F.copyTexSubImage3D(Yt,Nt,$t,we,Ke+dn,jt,se,Gt,Ft):F.copyTexSubImage2D(Yt,Nt,$t,we,jt,se,Gt,Ft);vt.bindFramebuffer(F.READ_FRAMEBUFFER,null),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ie?z.isDataTexture||z.isData3DTexture?F.texSubImage3D(Yt,Nt,$t,we,Ke,Gt,Ft,qt,Te,En,Ye.data):rt.isCompressedArrayTexture?F.compressedTexSubImage3D(Yt,Nt,$t,we,Ke,Gt,Ft,qt,Te,Ye.data):F.texSubImage3D(Yt,Nt,$t,we,Ke,Gt,Ft,qt,Te,En,Ye):z.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Nt,$t,we,Gt,Ft,Te,En,Ye.data):z.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Nt,$t,we,Ye.width,Ye.height,Te,Ye.data):F.texSubImage2D(F.TEXTURE_2D,Nt,$t,we,Gt,Ft,Te,En,Ye);F.pixelStorei(F.UNPACK_ROW_LENGTH,ri),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ci),F.pixelStorei(F.UNPACK_SKIP_ROWS,Yi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,wr),Nt===0&&rt.generateMipmaps&&F.generateMipmap(Yt),vt.unbindTexture()},this.initRenderTarget=function(z){I.get(z).__webglFramebuffer===void 0&&D.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?D.setTextureCube(z,0):z.isData3DTexture?D.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?D.setTexture2DArray(z,0):D.setTexture2D(z,0),vt.unbindTexture()},this.resetState=function(){b=0,R=0,N=null,vt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function Pd(i,t){let e=2*Math.round((i/5.6-1)/2)+1,n=i/e;for(let s=0;s<e;s++)t((s-(e-1)/2)*n,n,s%2?5:8,s%2?5400171:7901323)}function Gm({b:i,group:t,texture:e}){let s=[],r,o=t(0,0,576,0,()=>{for(let[c,h]of[[357,155],[815,74]]){i(c,36,17,h,14,17,8473650),i(c,41,17,h+4,4,19,13868387);for(let d=0;d<h-9;d+=10){let u=c-h/2+d+6;i(u,45,18,11,9,12,d%3?3700828:7579224);let m=51+3*Math.sin(d);i(u,m,20,6,6,6,[16757404,16772262,16745624][d%3]),s.push([u,50,18,11,3,12],[u,m+4,20,7,2.6,7])}}for(let[c,h]of[[168,126],[684,86],[908,60]]){for(let u=-1;u<=1;u++)i(c+u*h*.4,77,10,3,123,4,8473650);for(let u=0;u<6;u++)i(c,35+u*20,11,h,3,3,8473650);let d=[];for(let u=0;u<31;u++){let m=c+h*.46*Math.sin(u*2.4),g=128+10*Math.sin(u*8)-Math.pow(u/31,3)*105;if(d.push({X:m,Y:g,flowers:u%3===0}),i(m,g,14,17,12,7,u%3?4355159:7381076),u%3===0)for(let S=0;S<4;S++)i(m,g-S*5,19,9-S*1.6,6,5,S<2?9593266:13545707)}for(let{X:u,Y:m,flowers:g}of d)d.some(S=>S.Y>m&&Math.abs(S.X-u)<10)||s.push([u,m+7,14,17.5,3.4,8]),g&&!d.some(S=>S.flowers&&S.Y>m&&Math.abs(S.X-u)<7)&&s.push([u,m+4,19,9,2.6,6])}for(let c of[-1,1])i(552+c*48,138,20,6,40,6,8473650,0,.82),i(552+c*48,151,22,7,7,44,8473650);Pd(117.6,(c,h,d,u)=>i(552+c,157,25,h,d,50,u,0,.18)),r=t(0,0,0,0,()=>{for(let c of s)i(...c,16186623);i(552,162,25,119,5.6,51,16186623,0,.18)}),i(552,139,42,60,18,4,8473650)}),a=e(c=>{c.fillStyle="#74422b",c.fillRect(0,0,384,112),c.strokeStyle=c.fillStyle="#ffdf99",c.lineWidth=5,c.strokeRect(6,6,372,100),c.textAlign="center",c.font="bold 76px sans-serif",c.fillText("\u6C50\u79BE\u5C0F\u9662",192,83)},384,112),l=new zt(new Ae(59,17),new fe({map:a}));return l.position.set(552,139,44.2),o.add(l),o.userData.snow=r,o}function Hm({b:i,cap:t,bloom:e}){for(let[n,s]of[[-955,-478],[-338,-6]]){let r=Math.ceil((s-n)/39),o=(s-n)/r;for(let a=0;a<r;a++){let l=n+(a+.5)*o;i(l,9,586,o-.8,18,6,a%2?7898759:8819602),i(l,19,586,o,3,8,11909294);for(let c of[-1,1]){let h=l+c*o*.24,d=13+4*Math.sin(a*7+c);i(h,d/2,599,o*.51,d,18,3371605),i(h,d,599,o*.48,5,15,6853963),t(h,d+4,599,o*.48,15),(a+c)%3&&(e(h,d+4,603,a%2?16750187:16764552,4),t(h,d+8,603,8,8,2.5))}}}for(let n of[-1,1])for(let s of[615,639,664,965,940]){let r=-408+n*54;i(r,8,s,18,16,23,3697239),i(r,17,s,16,5,21,7051352),t(r,21,s,16,21)}for(let[n,s]of[[-76,632],[-76,743]]){for(let r=-3;r<=3;r++){let o=43+12*Math.cos(r*1.73);i(n,o/2,s+r*6,4,o,4,r%2?11313747:13022836)}for(let r of[13,30])i(n+2,r,s,4,4,45,7754034)}for(let[n,s]of[[-101,629],[-823,659]])for(let r=0;r<7;r++){let o=n+18*Math.sin(r*4),a=s+15*Math.cos(r*4),l=91+31*Math.cos(r*7);i(o,l/2,a,4,l,4,6850619);for(let c=1;c<=5;c++){let h=c*l/5;if(i(o,h,a,5,2,5,11778923),c>=3)for(let d of[-1,1])i(o+7*d,h+4,a,5,23,6,c%2?4818257:8365384,0,-d*1.05)}}for(let[n,s]of[[422,368],[378,383],[422,583],[385,609]])i(n,7,s,6,14,6,16768942),i(n,14,s,17,6,16,13324342),i(n,19,s,11,5,11,15100752),i(n-4,17,s+6,4,3,4,16773574),t(n,23,s,12,12)}function Wm({b:i,sub:t,cap:e,shade:n}){let a=771,l=()=>(a=a*16807%2147483647)/2147483647,c=[5859691,7635331,9476496,6781306,9015691];function h(p,f,x,v,M,w){for(let E=0;E<4;E++){let C=x*(1-E*.125),y=v*(1-E*.12),_=p+w*E/3,T=f+l()*6-3,b=M*(E+1)/4,R=c[Math.floor(l()*5)];i(_,b-M*.135,T,C,M*.27,y,R,1);for(let N=-1;N<=1;N+=2)i(_+C*.2*N,b-M*.14,T+y*.48,C*.19,M*.22,4,c[(E+N+6)%5]),i(_+C*.48,b-M*.13,T+N*y*.26,5,M*.25,y*.21,c[(E+N+5)%5]);(E===3||l()<.34)&&(i(_,b+1,T,C+1,3,y+1,E===3&&l()<.55?7967822:10660513),e(_,b+4,T,C+1,y+1))}}for(let p of[[-912,773,50,56,169,10],[-920,812,40,52,133,0],[-912,850,50,45,66,4],[-890,771,42,42,76,-7],[-900,850,40,46,57,-5],[-862,782,32,27,38,-6],[-859,851,34,34,29,3],[-837,791,21,23,14,0],[-911,738,46,37,48,7],[-874,875,38,31,23,5],[-925,879,26,40,38,4],[-815,860,23,19,12,-1]])h(...p);let d=[];for(let[p,f,x,v,M]of[[-899,130,810,32,57],[-872,73,812,36,45],[-845,28,814,39,24]]){i(p-14,(f-3)/2,x,29,f-3,v+9,6385783),i(p-14,f-1,x,29,3,v,4962495),i(p,f-M*.5,x,4,M,v,7262165),i(p,f,x,6,2,v,12908269);let w=[];for(let E=0;E<7;E++){let C=x+v*(E-3)/7;i(p+2,f-M*.5,C,2,M,2,E%3?10872551:5289157),i(p+5+l()*6,f-M+1,C,6+l()*6,2+l()*3,5,15400956,1),w.push(t(p+3.5,f,C,0,()=>i(0,0,0,1,M*.19,2.6,15597567)))}d.push({runs:w,y:f,drop:M})}for(let[p,f,x,v,M]of[[-899,128,772,30,-.27],[-883,144,772,30,-1.23],[-870,158,772,24,-.1],[-903,144,774,26,.86],[-858,159,773,34,-1.13]])i(p,f+42,x,6,v,7,6571828,0,M);for(let[p,f,x,v]of[[-912,152,775,44],[-876,174,770,55],[-841,166,774,39],[-887,149,784,36]])i(p,f+42,x,v,9,27,2119505),i(p+2,f+48,x,v*.71,6,21,4358758),e(p+2,f+52,x,v*.71,21);function u(p,f,x,v){let M=v?[8404795,11817021,14645070]:l()<.5?[3235145,4292698,7776348]:[2118737,3372646,5609335],w=x*(.49+l()*.25);n(p,f,x*1.34,x,.28,.35);for(let E=0;E<3;E++){let C=x*[.84,1,.71][E];i(p,w*(.2+E*.31),f,C,w*.41,C*.8,M[E],1),E===2&&e(p,w+2,f,C,C*.8)}for(let E=0;E<5;E++)i(p+(l()-.5)*x*.72,w+1,f+(l()-.5)*x*.59,4,3,4,v?16035181:10141552)}for(let[p,f,x,v]of[[-888,673,45,1],[-888,708,37],[-894,900,38],[-640,625,38],[-766,641,42],[-512,633,43,1],[-510,747,28,1],[-279,752,28],[-193,631,30],[-30,751,28,1],[72,704,32],[0,882,28],[-500,900,27],[-811,902,24,1],[249,862,40],[410,702,45,1],[405,550,30],[411,356,32],[61,69,27]])u(p,f,x,v),u(p-x*.68,f-6,x*.72),u(p+x*.6,f+4,x*.62);for(let[p,f]of[[-924,-480],[-332,447]])for(let x=p,v=0;x<=f;x+=24,v++){let M=994+4*Math.cos(v*1.7);u(x,M,24+l()*11,v%11===4),v%3===1&&u(x+11,M-16,18+l()*7,!1)}for(let p=0;p<7;p++)u(442,838+p*23,31+l()*9,p===4),u(413,851+p*21,23+l()*6,p===1);for(let[p,f,x]of[[380,861,21],[383,935,28],[365,952,23],[392,900,26],[432,755,27]])u(p,f,x,!1);for(let p of[-1,1]){let f=-408+p*58;i(f,79,1021,13,158,14,6571831),i(f,13,1021,18,26,19,5530225),i(f,139,1021,19,8,17,8670775),i(f,145,1021,30,5,20,12622689),i(f,124,1005,3,38,3,12622689),i(f,114,1005,14,19,14,16742982,1,0,!0),i(f,101,1005,3,7,3,12622689)}for(let p of[-1,1]){let f=-408+p*49;for(let x=0;x<7;x++)i(f,42,1017-x*7,6,80,6.7,x%2?9981232:11429181);for(let x of[14,74,121])i(f,x,996,8,6,49,6372396);for(let x=0;x<6;x++)i(f,99,1016-x*8,4,43,3,7358005);i(f-p*5,59,979,5,8,6,12622689)}i(-408,1,1021,102,4,21,12893099),i(-408,-3,1039,114,4,16,9673107),i(-317,28,1011,7,56,7,7424049),i(-317,54,1011,31,27,20,11225144),i(-317,69,1011,35,5,24,5530225),i(-317,59,1022,21,4,2,3753044),i(-317,49,1022,12,6,2,16772026),e(-317,73,1011,35,24);let m,g=t(0,0,0,0,()=>{i(-408,152,1021,148,12,16,9986105),i(-408,157,1021,162,4,19,12622689);for(let p=0;p<6;p++)i(-408,161+p*4,1012,170-p*4,5,40-6*p,p%2?11978426:9480613);m=t(0,0,0,0,()=>{for(let p=0;p<6;p++)i(-408,165+p*4,1012,170-p*4,3,40-6*p,16121087)})}),S=(p,f)=>{m.visible=!!f;for(let{runs:x,y:v,drop:M}of d)x.forEach((w,E)=>w.position.y=v-M*(.1+.8*((p*1.6+E*.381)%1)))};return S.gate=g,S}var{sin:Xn,cos:Jr,PI:Ld}=Math,Dd=new Or([[211,376],[211,440],[227,508],[210,582],[210,655],[185,728],[112,789],[-12,799],[-135,834],[-259,814],[-408,816],[-550,834],[-674,852],[-800,826],[-890,807],[-918,811]].map(([i,t])=>new W(i,0,t))),sn=Dd.getSpacedPoints(94).map(({x:i,z:t},e)=>{let n=e/94,s=Dd.getTangentAt(n),r=[12,45,63,74,79,77,71,62,55,49][e]??49+6*Xn(n*27)+4*Xn(n*41);return{x:i,z:t,nx:s.z,nz:-s.x,w:r}}),Bi=(i,t)=>[i.x+i.nx*t*i.w,i.z+i.nz*t*i.w],ca=[...sn.map(i=>Bi(i,1)),...sn.map(i=>Bi(i,-1)).reverse()];function Sf(i,t){let e=!1;for(let n=0,s=ca.length-1;n<ca.length;s=n++){let[r,o]=ca[s],[a,l]=ca[n];o>t!=l>t&&i<(a-r)*(t-o)/(l-o)+r&&(e=!e)}return e}function yn(i,t){let e=Math.abs(t-638)<36?Math.abs(i-210):Math.abs(i+408)<36?Math.abs(t-816):200;return e<97?3+13*Math.cos(e*Ld/194)**2:0}var Ln={x:-662,z:820,w:214,d:196,deck:22},Uc=(i,t)=>Math.abs(i-Ln.x)<=Ln.w/2&&Math.abs(t-Ln.z)<=Ln.d/2;function ki(i,t){if(Uc(i,t))return Ln.deck;let e=Math.abs(t-Ln.z);return Math.abs(i-Ln.x)<38&&e<=116?e<=107?15:8:0}var Ud=[[-242,886,"willow",158,.82],[403,958,"maple",141,.78],[424,749,"plane",184,.86]],bf=[[386,565],[183,162],[-715,678],[-611,926]],Xm={creekWest:[95,638],creekEast:[345,638],turn:[34,705],walkway:[-408,705],northDeck:[-662,699],gazebo:[-662,820,-1.57],southDeck:[-662,939],teaTurn:[-566,961],bend:[313,915],farBank:[-408,939],avenue:[-32,936,1.57],willows:[-795,939,-2.48]},qm=["flowers creekWest","bench creekEast","creekWest creekEast","creekWest turn","turn walkway","walkway northDeck","northDeck gazebo","gazebo southDeck","walkway farBank","farBank avenue","avenue bend","bend creekEast","farBank teaTurn","teaTurn southDeck","southDeck willows"];function Ym({sub:i,b:t,shade:e,star:n,glow:s,lamp:r,bloom:o},a,l){let c=143,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,d=H=>H[Math.floor(h()*H.length)],u=16771771,m=9986115,g=6635056,S=3161675,p=4675943,f=7899282,x=12950104,v=[],M=[];function w(H,j,K,nt,P,B=3,J=0){v.push([H,j,K,nt,P,B,J])}let E=i(0,0,0,0,()=>{},"feed"),C=[],y=[],_=[];function T(H,j,K){let[nt,P]=Bi(H,j);C.push(nt,3.6,P),y.push(...new te(K).toArray()),_.push(sn.indexOf(H)*b.length+b.findIndex(B=>B[0]===j))}let b=[[-1,11918017],[-.76,8831918],[-.62,6730917],[0,3243906],[.56,5875099],[.83,9030331],[1,12641223]];for(let H=1;H<sn.length;H++){let j=sn[H-1],K=sn[H];for(let nt=1;nt<b.length;nt++){let P=b[nt-1],B=b[nt];for(let[J,tt]of[[j,P],[K,P],[j,B],[j,B],[K,P],[K,B]])T(J,...tt)}}let R=new Pe;R.setAttribute("position",new re(C,3)),R.setAttribute("color",new re(y,3)),E.add(new zt(R,new fe({vertexColors:!0,side:In})));let N=[],A=Dd.getLength()/(sn.length-1),O=new Float32Array(sn.length*b.length),V=R.attributes.color;V.setUsage(cd);function G(H){H*=.68;for(let P=0;P<sn.length;P++)for(let B=0;B<b.length;B++){let J=b[B][0],tt=P*A,Z=(tt+H*46)*.057-2*J*J+.65*Xn(tt*.027+J*5+H*1.1);O[P*b.length+B]=(1-J*J)*(.125*Xn(Z)+.08*Jr(tt*.099+H*5.3+J*4)+.19*Math.max(0,Xn(Z))**4)}_.forEach((P,B)=>{let J=O[P]*.52;V.setXYZ(B,y[3*B]+J*.31,y[3*B+1]+J*.71,y[3*B+2]+J*.57)}),V.needsUpdate=!0;let j=sn.length-1-118/A,K=33/A,nt=j-K;for(let{g:P,offset:B,lane:J,speed:tt}of N){let Z=(B+H*tt/A)%nt,F=j-Z,at=Math.floor(F),Mt=F-at,wt=J+.055*Xn(H*1.34+B),[vt,k]=Bi(sn[at],wt),[I,D]=Bi(sn[at+1],wt);P.position.set(vt+(I-vt)*Mt,4.35,k+(D-k)*Mt);let Y=sn[at],st=sn[at+1];P.rotation.y=Math.atan2(Y.nx+(st.nx-Y.nx)*Mt,Y.nz+(st.nz-Y.nz)*Mt);let L=Math.min(1,Z/2,(nt-Z)/3);P.scale.set(L*(.87+.24*Xn(H*2+B)),1,L)}}i(0,0,0,0,()=>{for(let[H,j]of sn.entries()){let K=Math.atan2(j.nz,j.nx);for(let nt of[-1,1]){let[P,B]=Bi(j,nt);if(P<-922||yn(P,B)||Uc(P,B))continue;let J=7+h()*6;if(t(P,J/2,B,13+h()*5,J,21,d([12368806,10201242,14271906,11247505]),1.3,0,!1,0,-K),l.push([P,B,J,-K]),H>9&&H%4===1){let[tt,Z]=Bi(j,nt*1.24);for(let F=-1;F<=1;F++)t(tt+F*3,8,Z,3,13+h()*12,3,d([6590019,10929500,8107089]),0,-F*.24);H%3===0&&t(tt,18,Z,4,10,4,12220226)}if(H>9&&H%11===3&&nt===1){let[tt,Z]=Bi(j,.69);t(tt,4.6,Z,17,1.6,15,6334045,1.2,0,!1,0,K),o(tt,7,Z,16755907,4.8)}}if(H%2===0){let nt=(h()-.5)*1.12,P=12+17*h(),B=i(0,4.35,0,0,()=>{t(0,0,0,P,.5,3.1,14155775),t(-P*.48,0,5,P*.46,.46,2.2,10415342),t(-P*.78,0,0,3,.5,2.6,12712187)},"feed");N.push({g:B,lane:nt,offset:H*.885+nt+.6,speed:60-34*Math.abs(nt)+4*Xn(H*5)})}}for(let[H,j,K]of[[171,421,15],[156,438,10],[176,443,11],[260,465,14],[245,481,10],[270,449,8],[184,489,9]])t(H,5,j,K,2,K*.83,4818525,1),t(H-2,6,j,K*.64,1,2,9354098),K>10&&o(H,8,j,16753081,5);for(let[H,j,K]of[[262,398,23],[272,410,13],[284,465,15],[279,479,9],[249,400,18],[261,409,11],[265,420,8],[158,469,13],[169,480,8]])t(H,K/2,j,14,K,15,7571849,2),t(H,K,j,11,3,12,10925217,1),w(H,K+3,j,11,12);for(let[H,j]of[[276,405],[304,443],[303,473],[281,513],[134,414],[137,477]]){for(let K=-3;K<=3;K++)t(H+K*2,14,j+K%3*4,3,22+h()*16,3,K%2?4618850:9481825,0,-K*.19);for(let K of[-5,4])t(H+K,17,j,2,32,2,5666629),o(H+K,33,j,11245790,4)}},"feed");function X(H,j,K,nt,P){let B=(K-H)/P,J=(nt-j)/P;for(let tt=0;tt<=P;tt++){let Z=H+tt*B,F=j+tt*J;if(t(Z,17,F,8,34,8,5716270),t(Z,35,F,10,4,10,S),w(Z,38,F,10,10),tt<P){if(tt%3!==0||B&&j===1022){t(Z+B/2,4,F+J/2,Math.abs(B)||6,8,Math.abs(J)||6,6444103);for(let at of[-1,1])t(Z+B/2,19,F+J/2,3,24,3,7883572,0,B?at*.57:0,!1,J?at*.57:0)}else t(Z+B/2,15,F+J/2,Math.abs(B)||6,30,Math.abs(J)||6,7754304);if(tt%5===2)for(let at=0;at<6;at++)t(Z+B*.5+Math.sin(at)*6,32-4*at,F+J*.5-5,7,7,7,at%2?4813901:7579221);t(Z+B/2,32,F+J/2,Math.abs(B)||10,5,Math.abs(J)||10,p),w(Z+B/2,36,F+J/2,Math.abs(B)||10,Math.abs(J)||10)}}}X(470,566,470,1022,18),X(470,1022,-350,1022,33),X(-466,1022,-950,1022,20),Hm({b:t,cap:w,bloom:o});let U=Wm({b:t,sub:i,cap:w,shade:e});X(-950,1022,-950,582,18);for(let[H,j,K]of[[210,638,0],[-408,816,Ld/2]])i(H,0,j,K,()=>{for(let nt=-8;nt<=8;nt++){let P=yn(210+nt*11,638);t(nt*11,P-2,0,10.95,4,66,nt%2?11433809:12554345,.45),w(H+nt*11*Jr(K),P+1,j-nt*11*Xn(K),11,63,2,K);for(let B of[-1,1])t(nt*11,P+24,B*32,11.2,5,5,g,.55),t(nt*11,P+11,B*32,11.2,3,3,m),nt%4===0&&(t(nt*11,P+14,B*32,6,32,6,g),t(nt*11,P+31,B*32,8,4,8,x))}});function $(H,j,K,nt,P,B){t(H,1,j,nt,2,P,B,1.2,0,!1,0,K),a.push([H,j,K,nt,P])}for(let[H,j,K]of[[597,722,5],[910,1012,4]]){let nt=(j-H)/K;for(let P=0;P<K;P++)$(-408,H+(P+.5)*nt,0,60,nt-3,P%2?9544610:10926003)}function ot(H){let j=new Or(H.map(([nt,P])=>new W(nt,0,P))),K=Math.round(j.getLength()/32);for(let nt=0;nt<=K;nt++){let{x:P,z:B}=j.getPointAt(nt/K),J=j.getTangentAt(nt/K);Math.abs(P+408)<46||yn(P,B)||ki(P,B)||a.some(([tt,Z])=>Math.hypot(P-tt,B-Z)<27)||$(P,B,Math.atan2(J.x,J.z)+(h()-.5)*.14,27+h()*3,21,d([11253167,14144711,13092282]))}}ot([[-456,699],[-519,686],[-593,704],[-662,692]]),ot([[-456,941],[-563,961],[-662,943],[-795,939]]),ot([[-361,701],[-236,682],[-84,704],[27,677],[94,638],[102,560],[106,493]]),ot([[-361,943],[-211,928],[-77,950],[90,932],[212,945],[309,898],[341,786],[339,638],[349,560],[334,469]]),ot([[334,469],[339,400],[338,352],[307,283],[287,220],[248,159]]),a.some(([H,j])=>Math.hypot(H-318,j-638)<21)||$(318,638,0,17,32,11251364);for(let[H,j]of[[-602,667],[-460,741],[-354,741],[-117,744],[128,593],[314,594],[-351,908],[-822,898],...bf])r(H,j,!0);for(let[H,j]of[[-602,667],[-460,741],[-354,741],[-117,744],[128,593],[314,594],[-351,908],[-822,898],...bf])w(H,61,j,12,12);for(let[H,j]of[[-130,984],[-29,983],[89,988],[178,984]]){for(let K=0;K<3;K++){let nt=H+K*16,P=[28,39,22][K];t(nt,P/2,j,21,P,18,[7833472,5860969,9345414][K],2),w(nt,P+1,j,20,17)}for(let K=-3;K<=3;K++)t(H-13+K*2,18,j-10,3,32+h()*15,3,K%2?13088363:8494680,0,-K*.18)}for(let[H,j]of[[-853,863],[-835,789],[-881,842],[277,420],[287,485],[165,489]])for(let K=-2;K<=2;K++){let nt=H+K*4,P=19+h()*19;t(nt,P/2,j,2,P,3,K%2?5800795:9809253,0,-K*.15),K||t(nt,P,j,3,11,4,9721141)}c=1601101702;for(let[H,j,K,nt,P]of Ud){let B=nt-62,J=K==="willow",tt=K==="maple",Z=v.length,F=i(H,0,j,0,()=>{e(0,0,174,143,.39,.34),t(0,B/2,0,19,B,19,11179376),t(0,9,0,26,18,26,8812638),t(0,nt-32,0,13,85,13,11048823);for(let k of[-1,1]){t(k*23,nt-33,0,13,83,13,12824196,0,-k*.61),t(0,nt-33,k*22,13,84,13,12167556,0,0,!1,k*.58);for(let I=0;I<8;I++){let D=18+h()*(B-24),Y=d([14929306,7761751,9602922,15390382]);t(h()*9-4,D,k*9.5,6,9+h()*14,1,Y),t(k*9.5,D,4-h()*9,1,9+h()*14,6,Y)}}let vt=tt?[8401717,11483443,14704185,16750167]:J?[2381636,3899472,7513673,10799201]:[1593161,2389596,5349482,9026148];for(let k=0;k<7;k++){let I=k*Ld/3+.27,D=k===6?0:(tt?60:53)*Jr(I),Y=k===6?0:(tt?40:49)*Xn(I),st=nt+(k===6?tt?22:J?26:46:h()*32-21),L=57+h()*18;for(let q=0;q<4;q++){let et=L-[15,0,9,29][q],it=tt?11:J?14:17;t(D,st+q*it,Y,et,it+2,et,vt[q]),q>0&&w(H+D,st+(q+.5)*it+2,j+Y,et,et)}if(k<6)for(let q=-1;q<=1;q++){let et=D+Jr(I+q*.93)*L*.45,it=Y+Xn(I+q*.93)*L*.45,dt=st+20+12*Jr(k*5+q);t(et,dt-10,it,24,20,24,vt[1]),t(et,dt+4,it,19,10,19,vt[2]),w(H+et,dt+10,j+it,19,19)}if(J&&k<6)for(let q=-2;q<=2;q++){let et=I+q*.19,it=45+h()*68;for(let dt=0;dt<4;dt++){let lt=78+8*Xn(dt*.9)+5*h();t(lt*Jr(et),st+20-it*(dt+.5)/4,lt*Xn(et),5,it/4+2,6,vt[dt<2?1:2])}}if(K==="plane"&&k%2)for(let q of[-1,1])t(D+q*3,st-10,Y,1,12,1,7886647),t(D+q*3,st-17,Y,5,5,5,13078086,1)}});F.scale.set(P,1,P);let at=v.splice(Z),Mt=i(0,0,0,0,()=>{for(let[vt,k,I,D,Y,st]of at)t(H+(vt-H)*P,k,j+(I-j)*P,D*P,st,Y*P,16121087)}),wt=[];for(let vt of[F,Mt])vt.traverse(k=>{if(!k.isMesh||k.material.transparent)return;let I=k.material.clone();I.transparent=!0,I.opacity=.038,I.depthWrite=!1,wt.push([k,k.material,I])});M.push({x:H,z:j,height:nt,parts:wt,frost:Mt})}for(let H=0;H<210;H++){let j=-928+h()*1368,K=607+h()*391;if(!(yn(j,K)||Sf(j,K)||ki(j,K)||a.some(([nt,P])=>Math.hypot(nt-j,P-K)<23))&&(t(j,.21,K,14+h()*14,.36,10+h()*9,H%2?8826464:11716725),H%3===0))for(let nt=0;nt<3;nt++)t(j+3*Jr(nt*2.1),1.2,K+3*Xn(nt*2.1),4,2,4,5542221)}for(let H=0;H<135;H++){let j=-930+h()*1360,K=696+h()*286;if(!(a.some(([nt,P])=>Math.hypot(nt-j,P-K)<21)||Sf(j,K)||yn(j,K)||ki(j,K)||Math.abs(K-939)<36||Math.abs(j-328)<43||Math.abs(j+408)<33)){for(let nt=-1;nt<=1;nt++)t(j+nt*3,4,K,3,7+h()*7,4,d([6857303,9157953,12835688]),0,-nt*.34);H%3===0&&t(j,11,K,6,5,6,d([u,16752763,x]))}}let{x:ht,z:pt}=Ln;i(ht,0,pt,0,()=>{for(let H=-8;H<=8;H++)t(H*12.5,20,0,12.3,4,196,H%2?11696977:13276776);for(let H of[-1,1]){t(H*94,14,0,14,10,196,g),t(0,14,H*88,213,10,13,g),t(0,11,H*102,76,8,10,12163959),t(0,5,H*111,76,6,10,13483680);for(let j of[-1,1]){let K=H*88,nt=j*81;t(K,10,nt,23,30,23,8161416),t(K,29,nt,21,12,21,S),t(K,110,nt,15,158,15,g);for(let P of[37,165,179])t(K,P,nt,18,4,18,x);t(K,181,nt,28,8,28,m),t(K,170,nt+j*15,2,25,2,g),t(K,151,nt+j*15,14,19,14,16746324,2,0,!0),t(K,139,nt+j*15,9,5,9,x),s(K,151,nt+j*15,16751441,48),t(K,168,nt-j*14,9,40,9,m,0,0,!1,-j*.78),t(K-H*14,168,nt,9,40,9,m,0,H*.78)}t(H*88,76,0,8,6,154,m);for(let j=-5;j<=5;j++)t(H*88,49,j*13,4,54,4,g);t(H*76,46,0,25,6,121,m);for(let j of[-1,1])t(H*76,33,j*48,15,22,9,g)}for(let H of[-1,1])for(let j of[-1,1])t(-43+H*9,39,-28+j*14,4,34,4,g);t(-43,56,-28,26,5,38,m,1),t(-43,59,-28,23,1.5,33,4352100),t(-43,60,-21,15,1.2,14,u,1),t(-43,65,-38,12,11,11,9159857,2),t(-43,71,-38,9,3,9,u,1),t(-43,74,-38,4,3,4,x),t(-36,67,-38,7,4,4,9159857,0,.53),t(-74,50,-28,27,4,39,10466200,1)},"gazebo");let Ct,Et=v.length,ct=i(ht,0,pt,0,()=>{for(let H of[-1,1])t(0,190,H*81,218,12,12,g),t(H*88,190,0,12,12,205,g);for(let H=0;H<10;H++){let j=264-H*24,K=244-H*23,nt=199+H*5+H*H*.28;t(0,nt,0,j,10,K,H===0?S:p);for(let P of[-1,1])for(let B=0;B<j/2-11;B+=12)for(let J of B?[-1,1]:[1])t(B*J,nt+5,P*(K/2-6),3,3,13,7703443),B<K/2-10&&t(P*(j/2-6),nt+5,B*J,13,3,3,7703443);for(let P of[-1,1])for(let B of[-1,1])if(t(P*(j/2-7),nt+6,B*(K/2-7),19,11,19,f),!H)for(let J=0;J<5;J++){let tt=P*(110+J*7),Z=B*(100+J*7),F=nt+8+J*J*1.55;t(tt,F,Z,14,11,14,p),t(tt,F+6,Z,8,3,8,J===4?x:f),w(ht+tt,F+9,pt+Z,9,9)}}t(0,275,0,23,10,23,S),t(0,284,0,13,14,13,x,2),Ct=i(0,0,0,0,()=>{for(let[H,j,K,nt,P,B]of v.splice(Et))t(H-ht,j,K-pt,nt,B,P,16317695);for(let H=0;H<10;H++)t(0,205+H*5+H*H*.28,0,262-H*24,4,242-H*23,16317695)})},"gazebo"),xt=i(0,0,0,0,()=>{for(let[H,j,K,nt,P,B,J]of v)t(H,j,K,nt,B,P,16121087,0,0,!1,0,J)});function mt(H,j,K){U(H,j);for(let nt of M)nt.frost.visible=j>0;xt.visible=Ct.visible=j>0,ct.visible=!K,G(H)}return mt.clearSight=(H,j)=>{let K=H.matrixWorldInverse,nt=j.getWorldPosition(new W);nt.y+=52,nt.applyMatrix4(K);let P=new W(552,161,1015).applyMatrix4(K);U.gate.visible=!(j.visible&&P.z>nt.z&&Math.abs(P.x-nt.x)<106&&Math.abs(P.y-nt.y)<66);for(let B of M){let J=new W(960+B.x,B.height+20,B.z).applyMatrix4(K),tt=j.visible&&J.z>nt.z&&Math.hypot(J.x-nt.x,J.y-nt.y)<128;for(let[Z,F,at]of B.parts)Z.material=tt?at:F}},mt}var Tf=8,ha=181,$3=130,Nd=ha*$3,jm=(i,t)=>Math.round((i+960)/Tf)+Math.round(t/Tf)*ha,la=i=>[i%ha*Tf-960,Math.floor(i/ha)*Tf],K3=[...bf,[108,145],[146,262],[296,345],[55,557],[-602,667],[-460,741],[-354,741],[-117,744],[128,593],[314,594],[-351,908],[-822,898],[42,74,41],[91,53,46],[410,58,36],[59,293,30],[395,263,38],[367,185,29],...Ud.map(([i,t])=>[i,t,26]),[-76,632,37],[-76,743,33],[-823,659,35],[422,368,25],[384,603,25],[-766,641,36],[-512,633,36],[-640,625,31],[-510,747,31],[-279,752,29],[-193,631,30],[-30,751,31],[72,704,29],[0,882,26],[-500,900,26],[-811,902,24],[249,862,38],[410,702,38],[405,550,32],[411,356,36],[-888,673,44],[-888,708,37],[-894,900,37]],Jm=(i,t)=>i>=-960&&i<=480&&t>=0&&t<=1032&&(i>=0||t>=576);function Zm(i,t){if(i<-930||i>444||t<32||t>1002||t>952&&Math.abs(i+408)>26||i<24&&t<600||i<0&&t<622&&Math.abs(i+408)>36||Math.abs(Math.abs(i+408)-54)<22&&(t<682||t>922)||i>357&&t>817||i<-804&&t>734||i<87&&t<540&&t>310||i>360&&t>398&&t<562)return!1;let e=i-223,n=t-101;if(Math.abs(.896*e-.444*n)<78&&Math.abs(.444*e+.896*n)<54)return!1;if(Math.abs(i-Ln.x)<119&&Math.abs(t-Ln.z)<113)return i>Ln.x-12&&i<Ln.x+34;if(K3.some(([s,r,o=23])=>(i-s)**2+(t-r)**2<o*o))return!1;if(yn(i,t))return Math.abs(t-638)<18||Math.abs(i+408)<18;for(let s of sn)if((i-s.x)**2+(t-s.z)**2<(s.w+19)**2)return!1;return!Sf(i,t)}var Nc,wf=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function Q3(i,t){let e=Math.ceil(wf(i,t)/4);for(let n=1;n<e;n++){let s=n/e;if(!Nc[jm(i[0]+(t[0]-i[0])*s,i[1]+(t[1]-i[1])*s)])return!1}return!0}function Fd(i,t,e=!1){Nc??=Uint8Array.from({length:Nd},(g,S)=>+Zm(...la(S)));let n=new Int32Array(Nd).fill(-1),s=jm(...i);if(!Nc[s]){let g=1/0;for(let S=0;S<Nd;S++)if(Nc[S]){let p=wf(la(S),i);p<g&&(s=S,g=p)}}let r=[s];n[s]=s;let o=s,a=1/0;for(let g=0;g<r.length;g++){let S=r[g],p=wf(la(S),t);if(p<a&&(o=S,a=p,p<4))break;for(let f of[S+1,S-1,S+ha,S-ha])Nc[f]&&n[f]===-1&&(r.push(f),n[f]=S)}let l=[o];for(;l.at(-1)!==s;)l.push(n[l.at(-1)]);let c=[i];for(let g=l.length-1;g>0;){let S=0;for(;S<g-1&&!Q3(la(l[g]),la(l[S]));)S++;c.push(la(l[S])),g=S}(e||a<6&&Zm(...t))&&c.push(t);let h=c.at(-1),d=[],u=0;for(let g=1;g<c.length;g++){let S=c[g-1],p=c[g],f=wf(S,p);f<.001||(u+=f,d.push({a:S,b:p,d:f,until:u,yaw:Math.atan2(p[0]-S[0],p[1]-S[1])}))}let m=d.at(-1)?.yaw??i[2]??0;return{length:u,end:[h[0],h[1],m],at(g){let S=g*u,p=d.find(x=>x.until>=S);if(!p)return[h[0],h[1],m];let f=(p.until-S)/p.d;return[p.a[0]*f+p.b[0]*(1-f),p.a[1]*f+p.b[1]*(1-f),p.yaw]}}}function $m(){let i="",t=-1/0,e=-1/0,n=-1/0,s=-1/0,r=l=>l[Math.floor(Math.random()*l.length)];function o(l,c,h,d,u,m){let g=[];function S(f,x,v,M,w=1){if(i!==x)for(let E=0;E<w+(l===f?2:0);E++)g.push({id:f,key:x,label:v,wait:M})}let p=[7,8,11,12,13,18,19].includes(u);if(c.fish||c.count)return{id:3,key:"eat",label:"\u5750\u4E0B\u6765\u5403\u996D",wait:22};if(p&&d-t>3600&&!c.owner&&!c.deadline)return{id:3,key:"cook",label:"\u53BB\u53A8\u623F\u716E\u996D",wait:15};if((u>=22||u<7)&&!c.deadline&&S(0,"sleep","\u53BB\u5367\u5BA4\u5C0F\u7761",90,6),u>=19&&d-n>3600&&!c.deadline&&S(2,"wash","\u53BB\u6CE1\u4E2A\u6FA1",26,3),S(1,"read","\u6311\u672C\u4E66\u8BFB\u4E00\u4F1A\u513F",25,3),S(1,"tea","\u5750\u4E0B\u559D\u53E3\u8336",35,2),S(1,"hug","\u62B1\u7740\u9CB8\u9C7C\u6B47\u4E00\u4F1A\u513F",42),S(l,"pause","\u7559\u5728\u8FD9\u91CC\u6B47\u4E00\u4F1A\u513F",38),d-e>150&&u>=8&&u<21&&S(5,r(["slide","pool","bounce"]),"\u53BB\u6E38\u4E50\u56ED\u73A9\u4E00\u4F1A\u513F",28),d-s>120&&u>=7&&u<21){let f=h==="rain"?["water","feed"]:["water","feed","swing","bench","gazebo","avenue"];h==="snow"&&!m&&f.push("snowman");let x=r(f);S(6,x,{gazebo:"\u53BB\u6EAA\u4EAD\u559D\u8336\u542C\u6D41\u6C34",avenue:"\u53BB\u6797\u836B\u9053\u6563\u6B65",water:h==="rain"||h==="snow"?"\u53BB\u770B\u82B1":"\u53BB\u6D47\u82B1",feed:"\u53BB\u5582\u9526\u9CA4",swing:"\u53BB\u8361\u79CB\u5343",bench:"\u53BB\u957F\u6905\u5750\u4E00\u4F1A\u513F",snowman:"\u53BB\u5806\u96EA\u4EBA"}[x],30,3)}return r(g)}function a(l,c){i=l.key,(l.key==="eat"||l.key==="cook")&&(t=c),l.id===5&&(e=c),l.id===6&&(s=c),l.key==="wash"&&(n=c)}return{choose:o,record:a}}var tM=new W,Dn=Array(7).fill(!1),$r=i=>t=>(t&&(Dn[i]=!Dn[i]),Dn[i]),Km={value:new Float32Array(7)},Qm=new WeakSet;function t1(i,t){for(let e=0;e<7;e++)Km.value[e]=Dn[e]?t?.37:.29:t?1.95:1;i.traverseVisible(e=>{if(e.isPointLight||e.isSprite&&e.userData.fixture){let{x:r,z:o}=e.getWorldPosition(tM),a=r>960||o>576?6:o<288?r<288?0:1:r<192?2:r<480?3:r<624?4:5;e.isPointLight?Dn[a]&&(e.intensity=0):e.material.opacity=Dn[a]?0:t?.7:.42}if(!e.isMesh)return;let n=e.material;if(!(n?.isMeshStandardMaterial||n?.userData?.fixture)||Qm.has(n))return;Qm.add(n);let s=n.onBeforeCompile;n.onBeforeCompile=function(r,o){s.call(this,r,o),r.uniforms.roomGain=Km,r.vertexShader=`varying vec2 floorXZ;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    floorXZ=(cameraPosition+mvPosition.xyz*mat3(viewMatrix)).xz;`),r.fragmentShader=`varying vec2 floorXZ;uniform float roomGain[7];
`+r.fragmentShader.replace("#include <opaque_fragment>",`
    float xh=floorXZ.x, zh=floorXZ.y;
    float gain=(xh>960.||zh>576.)?roomGain[6]:(zh<288.?(xh<288.?roomGain[0]:roomGain[1]):(xh<192.?roomGain[2]:xh<480.?roomGain[3]:xh<624.?roomGain[4]:roomGain[5]));
    outgoingLight*=gain<1.?vec3(.76,.85,1.12)*gain:vec3(gain,1.+.82*(gain-1.),1.+.47*(gain-1.));
    #include <opaque_fragment>`)},n.needsUpdate=!0})}var qn={deck:12,edge:78,step:7,outer:94,center:197,width:154,depth:92};function Af(i){let{deck:t,edge:e,step:n,outer:s}=qn;return t-(t-n)*Bt.smootherstep(i,e-5,e+5)-(n-2)*Bt.smootherstep(i,s-5,s+5)}var Od=[{x0:7,x1:qn.depth+1,z0:qn.center-qn.width/2,z1:qn.center+qn.width/2,y:157,slope:.15},{x0:3,x1:41,z0:325.5,z1:444.5,y:155,slope:.17}];function Fc(i,t,e){return Od.some(n=>i>=n.x0&&i<=n.x1&&e>=n.z0&&e<=n.z1&&t<n.y-n.slope*i)}var{sin:Us,cos:cr}=Math,Yn=7.5,e1=Yn+1.8;function n1({sub:i,box:t},e,n,s,r,o,a){let c,h,d,u=[];function m(b,R,N,A,O,V){let G=($,ot,ht)=>[$,...Od.flatMap(pt=>[pt[ht+"0"],pt[ht+"1"]]).filter(pt=>$<pt&&pt<ot).sort((pt,Ct)=>pt-Ct),ot],X=G(b-A/2,b+A/2,"x"),U=G(N-O/2,N+O/2,"z");for(let $=1;$<X.length;$++)for(let ot=1;ot<U.length;ot++){let ht=(X[$-1]+X[$])/2,pt=(U[ot-1]+U[ot])/2;Fc(ht,R,pt)||t(ht,R+V/2-.4,pt,X[$]-X[$-1],V,U[ot]-U[ot-1],16317695,.75)}}let g=i(0,0,0,0,()=>{for(let[b,R,N]of[[410,58,25],[42,74,20],[91,53,22],[144,68,12],[201,183,12],[245,19,12],[302,134,12]])t(b,Yn,R,N*2,6,N*1.5,15792383,2),t(b-2,Yn+3,R,N*1.25,4,N*1.15,16317695,1);for(let b=0;b<18;b++){let R=15+b*26,N=3+2*cr(b*1.7);for(let A of[13])t(R,Yn+N/2-1,A,28,N+2,19+4*Us(b),16055039,2)}for(let b=0;b<21;b++)t(468,Yn+1,20+26*b,18+6*Us(b),4+2*cr(b),28,16055039,2);for(let[b,R,N,A=26,O=23]of e)t(b,e1-2,R,A+.6,4,O+.6,16317695,1.5,0,!1,0,N);t(86,8.2,qn.center,17,3.5,139,16317695,1);for(let[b,R,N,A]of n)t(b,N+1,R,16,3,20,16317695,0,0,!1,0,A);for(let[b,R]of[[108,145],[146,262],[296,345],[55,557]])t(b,61,R,13,4,13,16317695,1);m(44,6,425,70,220,3);for(let[b,R,N]of o)if(!Fc(b,R,N)){let A=Math.round((N-353)/72),O=i(b,R+3,N,0,()=>{t(0,0,0,9,2.7,8,16317695,1),t(1.7,1,-1,5,2,5,16317695,.7)});u.push({bed:A,cap:O,x:b,y:R,z:N,when:.52+.2*(N-334-A*72)/38+.04*(60-b)/32,at:null})}for(let b of[-1,1])m(59+b*13,26.5,293,9,29,3.6),m(59,26.5,293+b*13,17,3,3.6);d=i(0,0,0,0,()=>{for(let b of[504,88])m(13,105,b,15.5,63,3.6),t(15,115.8,b,11,2.6,11,16317695,.6)});for(let b=0;b<=18;b++)for(let R of[10])m(14+b*456/18,37,R,10,10,3);for(let b=0;b<=21;b++)m(470,37,10+b*556/21,10,10,3);c=i(50,154,197,0,()=>t(0,0,0,86,5.6,156,16317695,1.2)),c.rotation.z=-.15,h=i(22,154,385,0,()=>t(0,0,0,38,5,121,16317695,1)),h.rotation.z=-.15;for(let b=0;b<22;b++)t(470,30,22+b*25,7,4,25,16317695,.8);for(let b=0;b<18;b++)t(26+b*25,30,10,25,4,7,16317695,.8)}),S=b=>b.map(([R,N])=>new Lt(Math.max(-960,R),-N)),p=new Qo(S([[1,1],[479,1],[479,1031],[-959,1031],[-959,577],[1,577]]));p.closePath();for(let b of[ca]){let R=new Br(S(b));R.closePath(),p.holes.push(R)}let f=new zt(new pc(p,{depth:Yn-2,bevelSize:1.6,bevelThickness:1.2,bevelSegments:2,curveSegments:24}),[new me({color:14872831}),new me({color:13164275})]);f.rotation.x=-Math.PI/2,f.position.y=.8,f.receiveShadow=!0,g.add(f);let x=i(0,0,0,0,()=>{t(0,10.4,0,22,2.6,16,16317695,.8),t(0,18,0,22,2,3.5,16317695,.5)}),v=new Set,M=!1,w=0,E=[],C=new Map;function y(b){if(!C.has(b)){let R=b.clone();R.transparent=!0,C.set(b,R),E.push(R)}return C.get(b)}for(let b of[g,x,...Object.values(s).flatMap(R=>[R.edge,R.center])])b.traverse(R=>{R.isMesh&&(R.material=Array.isArray(R.material)?R.material.map(y):y(R.material))});function _(b,R,N,A,O=Number(b)){w=O,f.scale.z=Math.max(.01,w);for(let V of E)V.opacity=Math.min(1,w*1.5),V.depthWrite=w>.65;if(M!==b){M=b,v.clear();for(let V of u)V.at=null}g.visible=b,c.visible=h.visible=d.visible=r.visible,x.visible=b&&a.position.y===36&&a.rotation.y===-Math.PI/2,x.position.copy(a.position),x.rotation.copy(a.rotation),b&&["sit","rest","swing","rise"].includes(R)&&v.add(N);for(let[V,G]of Object.entries(s)){let X=R==="brush"&&N===V?Bt.smoothstep(A,.18,.83):0;G.edge.visible=b,G.center.visible=b&&!v.has(V)&&X<1,G.center.scale.x=Math.max(.001,1-X),G.center.position.x=X*34}}function T(b,R,N){if(M)for(let A of u){b==="tend"&&R*3>=A.bed+A.when&&R*3<A.bed+1&&A.at===null&&(A.at=N);let O=A.at===null?-1:N-A.at,V=O<0?0:Math.min(1,O/.53),G=O<0?1:O<.53?1-V*.8:Bt.smoothstep(O,21,60);A.cap.visible=G>.01,A.cap.scale.setScalar(Math.max(.001,G));let X=V<1?V:0;A.cap.position.set(A.x+X*7,A.y+3+4*Us(X*Math.PI)-X*X*(A.y-19),A.z+X*11),A.cap.rotation.x=X*2,O>=60&&(A.at=null)}}return{season:_,petals:T,get cleared(){return u.filter(b=>b.at!==null).length},needs:b=>M&&!!s[b]&&!v.has(b),height(b,R){if(!M||ki(b,R))return 0;if(yn(b,R)){let N=Math.abs(R-638)<36?b-210:R-816,A=yn(210+Math.round(N/11)*11,638)+2;return Math.max(A,Yn)}if(b<78&&R>126&&R<268)return 0;if(b>=78&&b<94&&R>126&&R<268)return 9.95;for(let[N,A,O,V=26,G=23]of e){let X=b-N,U=R-A;if(Math.abs(X*cr(O)-U*Us(O))<V/2+.3&&Math.abs(X*Us(O)+U*cr(O))<G/2+.3)return e1*w}return Yn*w}}}function i1(i,t){let n=new xe,s=new tr(new Float32Array(540),1);n.setAttribute("treadAlpha",s);let r=new me({roughness:1,transparent:!0,depthWrite:!1});r.onBeforeCompile=p=>{p.vertexShader=`attribute float treadAlpha; varying float alphaStep;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
alphaStep=treadAlpha;`),p.fragmentShader=`varying float alphaStep;
`+p.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a *= alphaStep;
#include <opaque_fragment>`)};let o=new Ni(n,r,540);o.receiveShadow=!0,o.renderOrder=12,r.polygonOffset=!0,r.polygonOffsetFactor=-1,r.polygonOffsetUnits=-2,r.customProgramCacheKey=()=>"snow-boot-print";let a=new Float64Array(180),l=0;o.count=0,o.frustumCulled=!1,i.add(o);let c=new Fe,h=new te,d=null,u=1,m=0,g=0;function S(p,f,x,v){if(u=-u,p+=u*5*cr(x),f-=u*5*Us(x),!!t.height(p,f)){x+=u*.12;for(let[M,w,E,C,y]of[[0,0,9,14,11585500],[1,2.3,7.4,7.2,7772340],[2,-4,6.4,4,7442604]]){let _=p+w*Us(x),T=f+w*cr(x),b=t.height(_,T);for(let R of[-1,1])for(let N of[-1,1]){let A=R*C*.48,O=N*E*.48;b=Math.max(b,t.height(_+A*Us(x)+O*cr(x),T+A*cr(x)-O*Us(x)))}c.position.set(_,b+.28+M*.14,T),c.rotation.y=x,c.scale.set(E,.14,C),c.updateMatrix(),o.setMatrixAt(m*3+M,c.matrix),o.setColorAt(m*3+M,h.setHex(y))}a[m]=v,o.count=Math.min(540,o.count+3),m=(m+1)%180,o.instanceColor.needsUpdate=o.instanceMatrix.needsUpdate=!0}}return{get count(){return l},clear(){o.count=m=g=l=0,d=null},age(p){l=0;for(let f=0;f<o.count/3;f++){let x=1-Bt.smoothstep(p-a[f],12,70);x>0&&l++,s.array.fill(x,f*3,f*3+3)}l||(m=o.count=0),s.needsUpdate=!0},walk(p,f,x,v){if(!x){d=null,g=0;return}if(d||(g=13),d){let M=p-d.x,w=f-d.z,E=Math.hypot(M,w);if(E>0&&E<45){for(let C=23-g;C<=E;C+=23)S(d.x+M*C/E,d.z+w*C/E,Math.atan2(M,w),v);g=(g+E)%23}}d={x:p,z:f}}}}var{lerp:lw,smootherstep:Kr}=Bt,vi=480;function s1({sub:i,box:t,shade:e,star:n}){let c=[],h=[];for(let[x,v,M,w]of[[42,74,89,56],[91,53,98,88]]){e(x,v,86,64,.45,.4),t(x,M*.2+w/2,v,14,M*.4+w,14,8867898);for(let E=0;E<6;E++){let C=M*(.78-.117*E),y=w*.49+M*.29+E*(M*.57+w*.51)/5;t(x,y,v,C,M*.21,C,[2119760,2648153,3045736,3310712,4626299,6731649][E],2),c.push(i(x,y+M*.11,v,0,()=>t(0,0,0,C+1,5,C+1,16514559,1)))}}for(let x=0;x<32;x++){let v=337+108*(x*.618%1),M=(x%2?370:157)+Math.sin(x*8)*28;h.push(i(v,0,M,0,()=>{t(0,4,0,2,8,2,5871688),t(0,8,0,6,3,6,[16760137,16514559,16752312][x%3],1)}))}let d=x=>i(0,0,0,0,()=>{for(let v=-4;v<=4;v++){let M=2*x*Math.sqrt(1-(v/4.6)**2);t(0,v*x/4.5,0,M,x/4.5+.04,M*.68,v<0?15202303:16514559,.55),t(0,v*x/4.5,0,M*.68,x/4.5+.06,M,v<0?15202303:16514559,.55),t(0,v*x/4.5,0,M*.88,x/4.5+.08,M*.88,v<0?15202303:16514559,.55)}},"snowman"),u=d(25),m=d(18),g=i(395,46,263,1.05,()=>{for(let x of[-1,1])t(x*7,16,17,3.8,4.8,3,2372437,.6),t(x*7-.7,17,18.6,1.2,1.2,.4,16514559),t(x*10,11,16,6,3,2,16753573,.6),t(x*32,-11,0,25,3,3,7816240,.4,x*.47),t(x*39,-4,0,3,10,3,7816240);for(let x=-2;x<=2;x++)t(x*2.5,6+.55*x*x,17,2,2,2,2372437);for(let x=0;x<4;x++)t(0,12,19+3*x,6-x,6-x,4,16745259);for(let x of[-29,-18])t(0,x,24,4,4,3,2372437,.6)},"snowman"),S=i(395,42,263,1.05,()=>{t(0,0,0,43,9,42,14830435,3),t(0,1,0,43.5,2,42.5,16756615,1),t(11,-10,23,10,24,5,14830435,1,-.15);for(let x of[-16,-20])t(12,x,23,10,2,5.5,16760137,.3)},"snowman"),p=i(395,74,263,1.05,()=>{t(0,0,0,39,7,38,3757716,2),t(0,7,0,32,10,32,5733056,2),t(0,14,0,21,6,21,5733056,1),t(0,20,0,10,9,10,16514559,2),n(0,1,20,4,16760137)},"snowman"),f=i(367,0,185,0,()=>{for(let[x,v,M]of[[-12,7,10],[0,0,14],[14,2,8]])t(x,M*.3,v,M*1.75,M,M*1.7,16514559,3)},"snowman");return(x,v,M,w,E=Number(x))=>{c.forEach(V=>{V.visible=x,V.scale.y=Math.max(.01,E)}),h.forEach(V=>V.visible=!x);let C=v==="roll",y=v==="lift",_=v==="decorate",T=C||y||_;f.visible=x&&!T&&!w,u.visible=T||w,m.visible=x||T;let b=C?M:1,R=10+15*b;u.scale.setScalar(R/25),u.position.set(367+28*b,R,185+78*b),u.rotation.set(C?Math.PI*1.5*b:0,.345,0,"YXZ");let N=y?M:_||w?1:0,A=.345+1.38*(1-Kr(N,.35,.8)),O=43-8*Kr(N,.21,.42)+14*Kr(N,.66,.88);m.position.set(378+O*Math.sin(A),18+57*Kr(N,.22,.59)-15*Kr(N,.88,1),217+O*Math.cos(A));for(let[V,G]of[[g,.03],[S,.26],[p,.52]]){let X=w?1:_?Kr(M,G,G+.23):0;V.visible=X>0,V.scale.setScalar(Math.max(.001,X))}m.scale.setScalar(1),f.scale.setScalar(1);for(let V of[u,m])V.position.y+=Yn;if(f.position.y=Yn,S.position.y=42+Yn,g.position.y=46+Yn,p.position.y=74+Yn+19*(1-Kr(M,.58,.83))*Number(_),E<1)for(let V of[u,m,g,p,S,f])V.scale.multiplyScalar(Math.max(.001,E)),V.position.y*=E}}function fa(i){let t=i.getObjectByName("Xihe"),e=new Map,n=["L","R"].map(o=>i.getObjectByName("Foot_"+o)),s=n.map(o=>t.skeleton.bones.indexOf(o)),r=n.map(o=>{let a=new ie;o.add(a);function l(c,h,d,u,m,g){let S=new zt(new xe(d,u,m),new me({color:g}));S.position.set(0,c-2.55,h),a.add(S)}return l(.04,.86,5.3,1.02,7.58,3178370),l(1.6,.75,4.55,2.2,7,16775137),l(2,2.6,5.2,2.9,4.5,7396558),l(3.5,1.2,5.2,.45,1,16774367),l(2.3,4.94,1.6,1.3,.35,16763475),a.visible=!1,a});return i.userData.slippers=r,o=>{let a=t.geometry.userData.originalBoots||t.geometry;if(r.forEach((c,h)=>c.visible=c.userData.on=!!(o&1<<h)),!o){t.geometry=a;return}e.has(a)||e.set(a,[]);let l=e.get(a);if(!l[o]){let c=new Pe,{skinIndex:h,skinWeight:d}=a.attributes;for(let[m,g]of Object.entries(a.attributes))c.setAttribute(m,g);let u=[];for(let m=0;m<a.index.count;m+=3){let g=a.index.getX(m),S=s.indexOf(h.getY(g));S>=0&&o&1<<S&&d.getY(g)===1||u.push(g,a.index.getX(m+1),a.index.getX(m+2))}c.setIndex(u),c.userData.originalBoots=a,l[o]=c}t.geometry=l[o]}}function lr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pe,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=r1(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let m=[];for(let S=0;S<o[h].length;++S)m.push(o[h][S][u]);let g=r1(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function r1(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,m=h.count;u<m;u++)for(let g=0;g<e;g++){let S=h.getComponent(u,g);a.setComponent(u+d,g,S)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Vn=16775921,hr=12903679,rs=16764790,Oc=5605838,Ef=2835836,eM=16357009,Bd=9799368,o1=["Bowl","Spoon","Bite","Tea","Whale","Bed","Quilt","SleepFace"];function a1(i,t){let e=new me({vertexColors:!0,roughness:.9}),n=[];function s(p,f,x,v,M,w=0,E=0){p.rotateX(E).rotateZ(w).translate(f,x,v);let C=new te(M),y=[];for(let _=0;_<p.attributes.position.count;_++)y.push(C.r,C.g,C.b);p.setAttribute("color",new re(y,3)),n.push(p)}function r(p,f,x,v,M,w,E,C=0,y=0){s(new xe(v,M,w),p,f,x,E,C,y)}function o(p,f,x,v,M){s(new ts(f,x,v,16),0,p,0,M)}function a(p){let f=new zt(lr(n),e);f.name=p,f.scale.setScalar(1e-5),f.frustumCulled=!1,i.add(f),n=[]}function l(p,f,x,v,M=!1){["    b b         ","     b          ","  bbbbb     b b "," bbbbbbb    bbb ","bbbobbbbb    b  ","bbbbbbbbbbbbb   "," oooooooobb     ","   ooooo        "].forEach((E,C)=>[...E].forEach((y,_)=>{if(y===" ")return;let T=(_-7)*v,b=(3-C)*v,R=y==="b"?Ef:hr;M?r(p+T,f,x-b,v*1.01,.16,v*1.01,R):r(p+T,f+b,x,v*1.01,v*1.01,.12,R)}))}o(-2.1,2.4,2.35,.68,Oc),o(-1.3,3.68,2.48,1.24,hr),o(.13,4.43,3.65,1.68,Vn),o(1.1,4.5,4.42,.4,Oc),o(1.44,4.42,4.48,.27,rs),o(1.78,3.55,4.1,.64,Vn),o(2.31,2.22,3.52,.64,16776699);for(let p=0;p<24;p++){let f=p*2.4,x=Math.sqrt(p/24)*3.62;r(Math.cos(f)*x,2.69-.063*x*x,Math.sin(f)*x,.94,.54,.71,p%4?Vn:16772048,f)}l(0,.02,4.36,.204),a("Bowl"),r(1.9,0,0,8,.5,.7,11627075),r(-1.7,0,0,.5,.6,.8,rs),r(6.22,.04,0,2.47,.48,1.74,15046488),r(6.22,.19,0,1.97,.43,2.21,16168045),a("Spoon"),r(0,.64,0,1.95,.71,1.65,Vn),r(.21,1.14,.06,1.07,.37,1.2,Vn),a("Bite"),o(-2.2,2.63,2.44,.61,Ef),o(-.3,3.24,2.82,3.4,7518905),o(1.3,3.29,3.2,.44,Vn),o(1.68,3.37,3.28,.38,rs),o(1.9,3.35,3.36,.22,Vn),o(2.03,2.98,2.98,.04,10771500);for(let p=0;p<16;p++){let f=p*Math.PI/8;r(3.04*Math.sin(f),-.52,3.04*Math.cos(f),.68,.68,.68,p%2?10280664:Vn,.78)}r(0,.27,3.23,1.06,1.06,.27,rs,.785),r(0,.27,3.43,.66,.66,.17,Vn,.785),a("Tea"),r(0,0,0,15,8.5,6.6,Oc),r(-.4,.1,0,16.3,6.7,6,6658781),r(0,3.76,0,11.6,2.51,5.45,7119844),r(0,-.05,2.9,13.6,6.5,2,7710689),r(0,-3.1,1.52,13.63,2.59,4.94,hr),r(0,-4,0,11.5,1.53,6,Vn);for(let p of[-1,1])r(p*3.8,.69,4,.88,1.46,.39,Ef),r(p*3.8,.99,4.24,.36,.45,.12,Vn),r(p*4.3,-.51,4.03,1.68,.57,.2,eM),r(p*.51,-.39,4.08,1.23,.36,.22,Ef,p*.33),r(p*7.48,-1.6,2.1,3.35,1.63,2.3,4683450,-p*.43),r(p*1.36,5.74,.07,2.85,.82,1.23,hr,-p*.46);r(8.44,1.06,0,4.44,2.57,2.85,Oc,.53),r(10.84,3.52,0,2.24,3.92,2.1,Oc,-.21),r(12.91,2.63,0,3.47,2.2,2.4,7185378,.47),a("Whale"),r(0,1.24,0,47.5,3.52,69.5,Bd),r(0,1.28,0,48,.55,70,rs),r(0,3.24,0,47,1.51,69,hr),r(0,4.08,0,46,.64,68,Vn),r(0,6.7,-33,47,12.5,3.8,Bd);for(let p=-4;p<=4;p++){let f=1-Math.abs(p)/5;r(p*5,13.46+f*2.3,-33,5.08,4.2+f*4,3.8,11839202),r(p*5,15.56+f*4.3,-33,5.1,.59,4.05,rs),r(p*5,11+f*3.6,-30.95,1,1,.35,Vn,.785)}r(0,5.56,-16.9,37,2.9,22,14801663),r(0,7.03,-16.9,33,1.57,19.92,16774373);for(let p of[-1,1]){r(21.5*p,12.9,-33,3.92,4,4.54,Bd),r(21.5*p,15.93,-33,2.8,2.95,2.8,rs,.785),r(17.5*p,6.93,-17,2.9,1.2,20,Vn);for(let f=0;f<7;f++)r(23.65*p,1.28,f*9-27,.5,1.05,1.05,hr)}a("Bed");let c=[[0,0,29,0],[16.7,-1,6.7,-.39],[20.8,-5.8,6.2,-1.09],[22.4,-16.6,17.5,-1.51]];for(let[p,f,x,v]of c)for(let M of p?[-1,1]:[1])r(M*p,f,-19,x+.7,3.15,38,9803480,v*M),r(M*p,f,-35.6,x+.94,3.77,5.85,15067135,v*M),r(M*p,f,-32.7,x+.75,3.61,.63,rs,v*M),r(M*p,f,-3,x+.94,3.57,.82,hr,v*M),r(M*p,f,-.83,x+.76,3.49,1.24,13089780,v*M);r(0,-12.6,-1.05,44,22.8,2.11,8751560),r(0,-21.4,.1,44,1.7,.5,hr),r(0,-19.9,.11,44,.49,.55,rs);for(let p=-2;p<=2;p++)for(let f=0;f<4;f++)Math.abs(p)<2&&(f===1||f===2)||(r(6.3*p,1.67,-7-f*7.64,.52,.18,2,Vn),r(6.3*p,1.68,-7-f*7.64,2,.18,.52,rs));l(0,1.7,-18.4,1.03,!0),a("Quilt");let h=t.children[0].geometry;t.expression("blink");let d=t.children[0].material.clone(),m=d.map.image;d.map=new Qi(m.data.slice(),m.width,m.height),d.map.colorSpace=He,d.map.needsUpdate=!0,t.expression("calm");let g=new Pe;for(let p of["position","normal","uv"]){let f=h.attributes[p];g.setAttribute(p,new Qe(f.array.slice(0,4*f.itemSize),f.itemSize))}g.setIndex([0,3,1,1,3,2]),g.translate(0,-31.53,.009);let S=new zt(g,d);S.name="SleepFace",S.scale.setScalar(1e-5),i.getObjectByName("Head").add(S)}var fr=(...i)=>new W(...i),Qr=(i,t,e)=>(e=Math.max(0,Math.min(1,e)),[16,8,0].reduce((n,s)=>n+(Math.round((i>>s&255)*(1-e)+(t>>s&255)*e)<<s),0)),vn=(i,t)=>Qr(i,t>0?15858943:1249588,Math.abs(t)),Un=[-1,1],ua=Math.PI/180;function c1(i){let t=new ie;t.name=i;let e=1024,n=new Uint8Array(e*e*4).fill(255),s=new Map,r=new Qi(n,e,e);r.colorSpace=He,r.needsUpdate=!0,r.name="Xihe_PixelArt";let o=new me({map:r,roughness:.96,metalness:0}),a=1,l=1,c=0;function h(E,C,y){if(a+E+1>=e&&(l+=c+2,c=0,a=1),l+C+1>=e)throw Error("Atlas full");let _=a,T=l;a+=E+2,c=Math.max(c,C);function b(R){for(let N=-1;N<=C;N++)for(let A=-1;A<=E;A++){let O=((N+T)*e+_+A)*4,V=Math.max(0,Math.min(E-1,A)),G=Math.max(0,Math.min(C-1,N)),X=R(V,G,E,C);n[O]=X>>16,n[O+1]=X>>8,n[O+2]=X}r.needsUpdate=!0}return b(y),{paint:b,uv:(R,N)=>[(_+.025+(E-.05)*R)/e,(T+.025+(C-.05)*N)/e]}}function d(E){return typeof E!="number"?E:(s.has(E)||s.set(E,h(1,1,()=>E)),s.get(E))}let u,m=[];function g(E,C=0,y=0,_=0){u={n:E,origin:fr(C,y,_),xyz:[],uv:[],indices:[]},m.push(u)}function S(E,C,y,_,T,b=0,R=1,N=0,A=1){let O=d(T),V=u.xyz.length/3;for(let G of[E,C,y,_])u.xyz.push(G.x-u.origin.x,G.y-u.origin.y,G.z-u.origin.z);u.uv.push(...O.uv(N,b),...O.uv(A,b),...O.uv(A,R),...O.uv(N,R)),u.indices.push(V,V+3,V+1,V+1,V+3,V+2)}let p=(E,C,y,_=0,T=0,b=0)=>{let R=new nn(_*ua,T*ua,b*ua,"YXZ");return(N,A,O)=>fr(N,A,O).applyEuler(R).add(fr(E,C,y))};function f(E,C,y,_,T){for(let b=0;b<E.length-1;b++){let R=E[b],N=E[b+1];for(let A=0;A<R.length;A++){let O=(A+1)%R.length,V=C(A,b);V!=null&&S(R[A],R[O],N[O],N[A],V,T?T[b]:0,T?T[b+1]:1)}}for(let b of[0,E.length-1]){let R=E[b],N=b?_:y;if(N!=null)for(let A=1;A<R.length-1;A++){let O=u.xyz.length/3;for(let V of[R[0],R[A],R[A+1]])u.xyz.push(V.x-u.origin.x,V.y-u.origin.y,V.z-u.origin.z),u.uv.push(...d(N).uv(.5,.5));u.indices.push(O,O+(b?2:1),O+(b?1:2))}}}function x(E,C,y,_,T,b,R,N=0,A=0,O=0,V=null){let G=p(E,C,y,A,O,N);f([T/2,-T/2].map(X=>[G(-_/2,X,b/2),G(_/2,X,b/2),G(_/2,X,-b/2),G(-_/2,X,-b/2)]),X=>!X&&V?V:R,vn(R,.08),vn(R,-.2))}function v(E,C,y,_,T=.17,b){let R=E.map(([N,A,O,V=0,G=0])=>{let X=A/2,U=O/2,$=Math.min(A,O)*T;return[[-X+$,U],[X-$,U],[X,U-$],[X,-U+$],[X-$,-U],[-X+$,-U],[-X,-U+$],[-X,U-$]].map(([ot,ht])=>fr(ot+G,N,ht+V))});f(R,typeof C=="function"?C:()=>C,y,_,b)}function M(E,C,y,_=y){let T=[0],b=E.map(([R,N,A,O,V],G)=>{let X=E[G-1]||E[G],U=E[G+1]||E[G],$=Math.atan2(U[0]-X[0],X[1]-U[1]),ot=Math.cos($)*O/2,ht=Math.sin($)*O/2;return G&&T.push(T[G-1]+Math.hypot(R-X[0],N-X[1],A-X[2])),[fr(R-ot,N-ht,A+V/2),fr(R+ot,N+ht,A+V/2),fr(R+ot,N+ht,A-V/2),fr(R-ot,N-ht,A-V/2)]});f(b,R=>[C,y,_,y][R],y,y,T.map(R=>R/T.at(-1)))}function w(){for(let{xyz:E,uv:C,indices:y,n:_,origin:T}of m){let b=new Pe;b.setAttribute("position",new re(E,3)),b.setAttribute("uv",new re(C,2)),b.setIndex(y),b.computeVertexNormals();let R=new zt(b,o);R.name=_,R.position.copy(T),t.add(R)}return t}return{part:g,box:x,solid:f,loft:v,lock:M,tile:h,finish:w,model:t}}var zd=16770518,Ns=16775930,Cf=11983098,Rf=16766092,kd=2238803;function l1(i){return(t,e)=>{let n=Math.abs(t-47.5),s=e-52,r=Qr(zd,16755615,Math.max((e-73)*.035,(n-39)*.034,(37-e)*.013));r=Qr(r,16743560,(1-((n-33)/13)**2-((e-64)/6.2)**2)*(i==="shy"?.8:.46)),e>=62&&e<=65&&n>26&&n<39&&(Math.floor(n)+Math.floor(e/2))%4===0&&(r=16356499);let o=n-24.5,a=s-1;if(n>12&&n<34&&Math.abs(e-(i==="shy"?33+(n-20)*.25:32+Math.abs(n-26)*.24))<1.25&&(r=6899030),i==="happy"||i==="blink"){let l=i==="happy"?49+o*o*.046:56-o*o*.027;(Math.abs(o)<13&&Math.abs(e-l)<2.3||o>=11&&o<16&&Math.abs(e-(i==="happy"?60:56)+o*.42)<1.8)&&(r=3153974)}else{o*o/165+a*a/130<1.1&&(r=e<48?14011351:16776441);let c=o+1,h=a-(i==="shy"?2:0);c*c/86+h*h/129<1&&e<=63&&(r=h<-4?2700132:h<0?3754374:h<4?5338562:h<7?6923753:9561599,c*c/86+h*h/129>.82&&(r=h>4?4683191:2367556),c*c/23+(h+2)**2/46<1&&(r=2171469),h>5&&h<9&&Math.abs(c-h*.18)<2.1&&(r=13434367),(t<48?c:-c)>4&&h>=2&&h<=4&&(r=9809919),((c+(t<48?-3:3))**2+(h+4)**2<10||(c+(t<48?4:-4))**2+(h-2)**2<3)&&(r=16777215));let d=42+Math.floor(Math.pow(o,2)/33);(o>=-12&&o<=12&&e>=d-2&&e<=d+1+(o>5?2:0)||o>8&&o<14&&e>=44&&e<54-Math.max(0,o-11)*2||o>10&&o<=16&&e>=41&&e<47-(o-11)||o>=7&&o<10&&e>=38&&e<=43)&&(r=2628146),o>-8&&o<10&&e===d-4&&(r=13141116),o>9&&o<13&&e===59&&(r=9000297)}return n<1&&e===63&&(r=16230035),i==="happy"?n<=6&&e>68&&e<=77-n*n*.13&&(r=e===69||n>5?9386828:e<73?12801637:16747922):n<5.5&&Math.abs(e-((i==="shy"?71:72)-Math.floor(n*n*.12)))<1.05&&(r=9128021),r}}function h1(i,t,e){let{box:n,part:s,lock:r,loft:o,tile:a,model:l}=i;s("Head",0,39,0);let c=a(96,84,l1("calm"));l.expression=u=>c.paint(l1(u)),o([[55,21.2,15.6],[40,21.2,15.6],[39,17.6,15.6],[38.55,16.5,13]],(u,m)=>m===2?15378841:u?zd:c,zd,14918560,.094,[0,.9375,1,1]),o([[61,15,12,-.5],[59,21.8,17,-.5],[54,23.3,18,-.75],[43,23.8,18,-1]],(u,m)=>!u&&m===2?null:2701161,3493014,2041930,.22);let h=0;function d(u,m="fringe"){if(e&&m==="long"&&(u=u.filter(C=>C[1]>=39)),u.length<2)return;let g=++h*31,S=m==="long",p=m==="light",f=m==="dark",x=f?2503785:S?3163529:p?4811196:3954340,v=Math.max(5,Math.round(u[0][3]*3)),M=S?68:34,w=a(v,M,(C,y)=>{let _=y/M,T=C/v,b=Math.sin(C*19+g),R=Qr(x,S?6797055:6460645,S?(_-.37)*1.7:(_-.6)*.9);if(C===0||C===v-1||y===M-1)return vn(R,-.42);if((C===1||C===v-2||_<.09)&&(R=vn(R,-.15)),(C===2||C===v-4&&y%11<7)&&(R=vn(R,.09)),!f){let N=(S?.63:.42)+.06*Math.cos(g)+.03*Math.sin(T*6)+.026*b;Math.abs(_-N)<.045+.028*b&&C>1&&C<v-1&&b>-.91&&(R=Qr(R,11395071,.4+.25*b)),_>.78&&b>.7&&(R=vn(R,.12))}return R}),E=a(7,M,(C,y)=>vn(Qr(x,S?6927359:6327511,S?(y/M-.42)*1.7:(y/M-.55)*.78),C===0||C===6?-.38:C===3?-.09:-.2));r(u,w,E,w)}for(let u=-3;u<=3;u++){let m=u*2.91;d([[m*.64,59,-6,4.6,4],[m,54,-9,4.3,3.6],[m*1.12,43,-9.4,4.7,3.6],[m*1.23,35,-10,5,3.4],[m*1.45-1,27-Math.abs(u)+Math.cos(u*3),-10.6,4.5,3],[m*1.38+.9,21-Math.abs(u)+Math.cos(u*3)*2,-10.8,3.8,2.5],[m*1.23+2,19-Math.abs(u)+Math.cos(u*3)*2,-10,1.4,1.3]],"long")}for(let u of Un){let m=(g,S="long")=>d(g.map(([p,...f])=>[u*p,...f]),S);m([[9,54,-4,5,6],[10.7,43,-4,6,6],[12.8,37,-4,6.8,5],[15,30,-4,5.5,5],[14.8,23,-4,4.4,4],[12,20,-3,2.3,2],[11,21,-3,1,1]]),m([[9.8,47,-6,4.5,4],[12,39,-6,5,4.5],[15,33,-4.8,4.4,4.6],[17.7,29,-3.5,2.5,3.5],[18.2,26,-3,1.65,2.7],[17.3,25,-2,.6,.7]]),m([[10,47,-1,4.3,4],[11.3,39,-.2,5,4.2],[15.2,34,.2,4.5,3.4],[16.7,30,0,3.3,2.8],[16,26,0,2.1,2],[14,25,.4,.7,.9]]),m([[9.3,48,2,3.5,4],[10,41,2.4,4.5,3.5],[12.6,36,2.2,3.4,3],[12,33,2.8,2.3,2],[10.7,32.6,3,.8,.9]]),m([[7,59,4,5,5],[10,55,4,4.6,5],[11.1,49,4.5,4,4],[10.4,42,5,3.4,3.8],[12.2,38,5,2.5,2.6],[13.7,38.6,4.8,.65,1.2]],"dark"),m([[5,59.6,6,5,4.5],[8.7,56,7.2,4.8,4.8],[10,49,7.3,4,4.2],[9.66,44,7.8,3.5,3.3],[8,41,8.3,2.1,2.1],[6.4,40.8,8.4,.45,1]],"fringe"),m([[8,57,6,2,2],[11.4,51,6.3,2,2.2],[12,46,6.1,1.6,1.5],[11.2,43,6.8,.42,1]],"light");for(let g of[1,0]){let S=g?-.84:0;r([[10*u,49+S,.85,4.5,4.15],[13*u,47+S,.2,4.2,3.1],[16*u,45.8+S,.45,2,2],[18.3*u,45.8+S,.6,.45,.8]],g?Cf:3425664,g?8886219:kd)}if(!e){if(!t){for(let p of Un)n((t?13.55:12.62)*u+p*1.59,50.4,t?8.1:9.13,3.17,3.15,1.83,5872871,p*13,0,p*12);let g=u*(t?13.55:12.62),S=t?9.1:10.11;n(g,50.4,S-2.4,1.69,1.86,5.36,3561373);for(let p of Un)n(g+p*1.45,50.4,S+.13,1.59,.53,.34,3695031,p*12);n(g,50.4,S+.44,1.21,1.21,.48,Rf,45),n(g,50.4,S+.71,.68,.68,.19,Ns,45)}for(let g=0;g<4;g++)n(u*13.55,46-g*.76,2.26,.33,.68,.34,g%2?Rf:Ns,0);n(u*13.55,42.92,2.26,1.28,1.28,.7,Rf,45),n(u*13.55,42.92,2.68,.8,.8,.25,Cf,45)}}if(d([[-2.5,59.6,7,5.8,5],[-5.8,56,8.3,5.4,4.2],[-7.7,51.1,8.6,3.8,3.1],[-8.6,46,8.8,.7,1.4]]),d([[2,60,6.9,6,5],[5.3,55.6,8.2,5.3,4.4],[6,51.7,8.6,4.4,3.2],[8.7,47.1,8.7,.65,1.5]]),d([[-1.4,60,7.6,4.4,3.5],[-3,55.9,9,4,4],[-3.7,51,9.1,3.4,3.4],[-2.4,47.6,9.3,1,1.5]],"light"),d([[1,60,7.6,5,4],[2.6,56,9.2,4.4,3.9],[2.5,51.2,9.3,3.1,3],[1.7,47.7,9,.8,1.5]]),d([[-.2,60.5,7.8,4.6,4],[-.8,56.6,9.36,5,4.4],[-.64,51.5,9.8,4.4,4],[.3,47.5,9.8,2.53,2.5],[1.7,46,9.6,.6,1.2]]),e)return e.crown(i);if(t){let u=a(64,19,(m,g)=>{let S=Math.abs(m-31.5),p=g>15+Math.floor(S*.13)?Ns:4749766;return(g<3||S>28)&&(p=vn(p,-.1)),S<10&&g>7&&g<11&&m%9<6&&(p=vn(p,.13)),S>=20&&S<=25&&g>7&&g<14&&(p=g===9&&S<23?Ns:kd),S>=23&&S<29&&g>=15&&g<=16&&(p=16754349),p});o([[63.8,19,16,0],[61.6,25,21,0],[56,27,24,0]],(m,g)=>g&&!m?u:4552125,5869269,kd,.12),o([[56.35,27.15,24.3],[54.75,27.5,24.6]],Ns,Ns,Cf,.12);for(let m of Un){n(13.73*m,56.8,-1,5,2.55,6,5999831,-m*27),n(14.56*m,55.48,-1,3.12,.6,5.75,Cf,-m*27);for(let g=0;g<3;g++)n(m*(9+g*1.25),62-g*.52,-4,1.15,.46,1.57,9092351,-m*26);n(11.8*m,52,8.55,3.65,6.5,4,4748985,-m*7),n(12.22*m,48.9,8.6,3.85,2.2,4.4,Ns,-m*7);for(let g=0;g<3;g++)n(12.06*m,51.99,10.7+g*.018,.39,2.56,.4,Ns,g*60);n(12.06*m,51.99,11,.78,.78,.36,Rf,45),r([[0,63.4,0,1.5,2],[.6*m,65.5,0,1.44,1.6],[2.7*m,66.4,0,1.33,1.5],[4*m,65.7,0,.9,1.1]],8706047,6532077)}}else{for(let u=-5;u<=5;u++){let m=u*.273;n(12.1*Math.sin(m),49.6+11.9*Math.cos(m),5.9,4.1,2.5,5.06,13161722,-u*15.64),n(13.2*Math.sin(m),49.7+13.2*Math.cos(m),5.95,3.48,3.19+(u%2===0?.55:0),4.39,Ns,-u*15.64),n(13.05*Math.sin(m),49.7+13*Math.cos(m),8.22,2.4,2.31,.59,16119039,-u*15.64)}for(let u=-4;u<=4;u++){let m=u*.267;n(11.94*Math.sin(m),49.44+11.98*Math.cos(m),8.59,3.38,.95,.9,15330303,-u*15.3),n(11.82*Math.sin(m),49.36+11.75*Math.cos(m),9.13,2.67,.32,.33,9216731,-u*15.3)}d([[.7,60,5,1,1],[1,64.9,5,1.4,1.3],[-.8,67,5,1.2,1.2],[-4.3,66.8,5,1,1],[-6.1,65,5,.33,.5]],"light")}}var je=16776191,os=14343413,Mn=2238536,Fs=3291756,Os=6920928,Bc=4416686,to=11325428,Vd=16768716,da=16764808;function f1(i,t){let e=c1(i?"Xihe_FirstSnow":"Xihe_Tide"),{box:n,loft:s,solid:r,lock:o,part:a,tile:l}=e,c=i?3164029:Fs;h1(e,i,t);function h(p,f,x,v){n(p,f,x,v,v,.52,12356968,45),n(p,f,x+.19,v*.84,v*.84,.45,da,45),n(p,f,x+.4,v*.62,v*.62,.34,Os,45),n(p-.09,f+.12,x+.6,v*.27,v*.27,.1,je,45)}function d(p,f,x,v){for(let M=0;M<6;M++){let w=M*60*ua;n(p+Math.sin(w)*v*.48,f+Math.cos(w)*v*.48,x,.18*v,1.04*v,.26,je,-M*60),n(p+Math.sin(w)*v*.78,f+Math.cos(w)*v*.78,x+.04,.32*v,.32*v,.26,to,45-M*60)}h(p,f,x+.18,v*.6)}function u(p,f,x,v,M){for(let w of Un)n(p+1.52*M*w,f+.18*M,x,2.54*M,1.95*M,.85*M,v,w*13,0,w*12),n(p+1.77*M*w,f+.09*M,x+.5*M,1.49*M,.39*M,.17*M,vn(v,-.27),w*11),n(p+1.1*M*w,f-1.6*M,x-.21*M,1.25*M,2.9*M,.55*M,v,w*24);h(p,f,x+.42*M,1.32*M)}function m(p,f,x,v,M,w){for(let E=0;E<v;E++){let C=(E+.5)*Math.PI*2/v,y=f*Math.sin(C),_=x*Math.cos(C),T=Math.atan2(x*Math.sin(C),f*Math.cos(C))/ua,b=2*Math.PI*Math.hypot(f*Math.cos(C),x*Math.sin(C))/v;n(y,p,_,b*1.06,M,.95,w,0,-9,T),n(y*1.011,p-M*.39,_*1.012,b*.69,M*.49,1,w,0,-7,T)}}function g(p,f,x,v,M=12){let w=M*2,E=p.map(([y,_,T,b])=>Array.from({length:w},(R,N)=>{let A=(N-.5)*Math.PI*2/w,O=N%2?b:0;return new W((_+O)*Math.sin(A),y,(T+O)*Math.cos(A))})),C=[0,1,2,3].map(y=>l(17,48,(_,T)=>{let b=vn(f,[0,.08,-.17,.01][y]);if((_===0||_===16)&&(b=vn(b,-.22)),(_===2||_===3&&T>18)&&(b=vn(b,.1)),T<5&&(b=vn(b,-.19)),(T===41||T===44||T===45)&&(b=x),(T===42||T===46)&&(b=vn(b,-.29)),v){let R=Math.abs(_-8);T>29&&T<41&&(R===0&&Math.abs(T-35)<5||T===35&&R<4||R+Math.abs(T-35)<3)&&(b=v),(T===32||T===38)&&R===5&&(b=x),T===39-Math.floor(R/2)&&(b=x)}return b}));r(E,y=>C[y%4],Mn,Mn,p.map(([y])=>(p[0][0]-y)/(p[0][0]-p.at(-1)[0])))}if(t)t.body(e);else{if(a("Dress",0,26,0),n(0,38.31,0,6.95,4.94,6.75,Vd),!i){s([[38.51,10.72,9],[36.62,12.51,10.1]],os,je,Fs);for(let p of Un)n(p*2.29,37.63,5,4.52,1.37,.63,je,p*14)}if(s([[36.95,12,7.7],[32,12.5,8.3],[26,11,7],[23,13,8]],c,Mn,Mn),g([[27,5.6,3.9,.12],[23,8,5.3,.35],[17,10.7,7,.58],[12.4,12,7.9,.56]],c,i?to:14134916,i?je:da),m(11.65,12.24,8.12,i?22:28,1.83,je),s([[12.32,20.4,13.02],[10.81,19.2,12.3]],11646420,os,Mn),i){s([[28.5,7.2,1,4.22],[21,8.96,1,6.4],[12.7,11.88,1,8.23]],15199999,je,os,.03);for(let p of Un){o([[3.66*p,27.95,4.84,.4,.4],[4.65*p,21,7,.5,.42],[6.05*p,12.66,8.87,.57,.46]],Os,Bc);for(let f=0;f<4;f++)h(p*(2.2+f*.42),25.6-f*3.43,5.71+f*.87,1.05)}s([[29,13,10.64],[26.94,13.6,11.2]],Mn,Fs,Mn,.12),h(0,27.88,5.7,1.6),g([[38.7,6,4,.1],[35.85,9.3,5.28,.17],[31.4,11.6,6.3,.27]],5339581,to,je,10),m(31.42,11.5,6.46,22,1.84,je);for(let p of Un)n(p*2,32.7,6.94,1.52,6.12,.85,Os,p*18),n(p*2.9,29.93,7,1.86,1.27,1.3,je,p*18);s([[39.46,15,13],[36.4,17,14]],to,je,8756172),n(0,37.6,6.77,13.22,2.85,1.77,12836603,4),n(0,37.4,7.64,11.67,.47,.44,je,4),d(0,34.4,7.57,2.24)}else{let p=l(48,36,(f,x)=>{let v=x<3||f<3||f>44?os:je;x>=32&&(v=13949427),x===30&&f%5<3&&(v=9482211);let M=f-21,w=x-18;return(M*M/123+w*w/56<1||M>4&&M<16&&w>=0&&w<=5-(M-8)*.37||M>=14&&M<=16&&w<2&&w>=-4)&&(v=w>3&&M<7?to:Bc),M>10&&M<21&&w>-8&&w<=-3&&Math.abs(M-15)+Math.abs(w+6)<6&&!(Math.abs(M-15)<=1&&w<=-6)&&(v=Bc),(f===15||f===16)&&(x===17||x===18)&&(v=Mn),f>12&&f<16&&x===20&&(v=16752543),f>17&&f<25&&x>4&&x<10&&Math.abs(Math.abs(f-21)+x-9)<2&&(v=Os),(f===8&&x===12||f===36&&x===25)&&(v=da),v});s([[27.3,10.8,1,4.11],[21,13,1,6.18],[16,11.2,1,7.64]],f=>f?os:p,je,os,.04,[0,.55,1]);for(let f of Un){for(let x=0;x<6;x++)n(f*(5.42+1.14*Math.sin(x*.62)),26-x*1.88,4.67+x*.64,1.74,1.78,1.08,je,f*(x*6-15),-17);n(4.22*f,32,4.24,1.34,9.6,.87,os,-f*8);for(let x=0;x<5;x++)n((4.31-x*.24)*f,36-x*1.83,4.82,1.32,1.65,.43,je,-f*9);u(8.82*f,16.9,6.24,Mn,.66)}for(let f=-3;f<=3;f++)n(f*1.58,15.56+Math.abs(f)*.19,8.13,1.53,1.65,1.11,je,f*5,-14);n(0,32,4.09,6.3,8.56,.65,je);for(let f of Un)n(f*1.33,31.92,4.49,.29,5.64,.24,os);for(let f of[29.6,31.2,32.8])n(0,f,4.62,.77,.76,.5,Mn);for(let f of Un)n(2.13*f,36.2,4.86,4.28,2.3,.9,je,21*f);s([[29,12.1,10.25],[26.58,12.54,10.65]],Mn,Fs,Mn,.12);for(let f of Un)for(let x of[27.28,28.36])n(f*3.15,x,5.44,.6,.65,.33,da);u(0,35.64,5.97,2636662,1.3)}for(let p of Un){a(p>0?"Arm_L":"Arm_R",p*7,35,0);let f=(v,M,w,E,C,y=0,_=0)=>{let T=(v+M)/2;n(p*(7.7+(35-T)*.258+_),T,y,w,(v-M)*1.034,E,C,p*14.45)};f(36.1,24.8,4.82,5.24,c),i||(f(36.74,32,5.8,6.24,Fs),f(35.78,32.35,5.97,6.46,4081534),f(32.6,31.9,6,6.5,os)),f(28.3,23.88,5.5,5.98,Mn),f(27.76,27.44,5.63,6.06,da),f(25.2,24.84,5.66,6.09,to),f(24.45,23,5.86,6.3,je),i?d(p*10.12,26.3,3.16,1.06):h(p*10,26.2,3.14,.95),f(23.59,20.13,3.82,4.04,i?Os:Vd,.15),f(22.76,20.89,1.32,2.64,i?Os:Vd,1.25,-1.74),a(p>0?"Leg_L":"Leg_R",p*3,13,0),n(p*3,9,0,4.46,12,4.63,i?Mn:je),i||(n(p*3,9.93,0,4.56,1.59,4.79,os),n(p*3,8.87,0,4.6,.34,4.87,Os));let x=i?6.76:3.7;n(p*3,.04,.86,5.24,1.02,7.58,2040642),n(p*3,1.34,1.03,5.16,1.81,7.33,Fs),n(p*3,2.52,.89,4.59,.7,6.42,Mn),n(p*3,x/2+.54,0,4.96,x,5.24,c),n(p*3,x+.28,0,5.2,i?1.62:.57,5.65,i?je:Mn),n(p*3,x-.52,2.76,4.68,.4,.42,i?Os:da),h(p*3,x-.45,3.13,1.08),n(p*3,1.84,4.7,3.57,.38,.14,i?to:7964349),n(p*3,2.37,3.65,4.61,.38,1.12,4215427)}}a("Fluke",0,18,-6);let S=l(12,52,(p,f)=>p<3?8690379:p===3||p===11?Fs:f<15?Mn:3755661);o([[0,19,-6,5,4],[2,14,-10,5,4],[8,10,-13,4.4,3.68],[14,9,-14,3.61,3.2],[19,11,-14,2.9,2.8],[21.42,15,-14,1.9,2]],S,2239066,S);for(let p of Un)o([[21.23,14.21,-14,1.58,2.5],[21.9+2*p,15.76,-14,3.45,2.77],[22+4.42*p,17.72,-14,2.93,2.3],[22.47+6*p,20.17,-14,.58,1]],l(9,19,(f,x)=>f===1?Os:f===0||f===8?Fs:Bc),Fs,Bc);return e.finish()}var Pf=-.47,kc=38.55,nM=62.5,Hd=32,Gd=Hd/(nM-kc),iM=Pf+Hd,If=i=>Pf+(i-Pf)*Hd/(kc-Pf);function Wd(i,t){let e=f1(i,t);e.name+="_Chibi";for(let n of e.children){let s=n.name==="Head",r=n.name.startsWith("Leg"),o=n.name.startsWith("Arm"),a=h=>{let{x:d,y:u,z:m}=h;if(s){let g=Bt.smoothstep(kc-u,0,20);h.x=d*(Gd-.14*g),h.z=m*(Gd-.15*g),h.y=iM+(u-kc)*(u>=kc?Gd:.91)}else r?(h.y=u<2.55?u:2.55+(u-2.55)*(If(10.5)-2.55)/7.95,h.x*=1.045):n.name==="Fluke"?(h.x*=1.12,h.y=If(u),h.z*=1.17):o?(h.x*=1.05,h.y=If(u)+Math.max(0,23.5-u)*-.15,h.z=m*1.05+.14*(36-u)):(h.y=If(u),h.x=d*(1.045+.035*Bt.smoothstep(26-u,0,14)),h.z=m*1.11);return h},l=a(n.position.clone()),c=n.geometry.attributes.position;for(let h=0;h<c.count;h++){let d=a(new W().fromBufferAttribute(c,h).add(n.position)).sub(l);c.setXYZ(h,d.x,d.y,d.z)}n.position.copy(l),n.geometry.computeVertexNormals(),n.geometry.computeBoundingSphere()}return e}function u1(i,t){let e=Wd(i,t);e.name+="_Balanced";let n=e.getObjectByName("Head"),s=n.geometry.attributes.position,r=31.53,o=.786,a=.805,l=n.position.y,c=r+(l-r)*o;for(let h=0;h<s.count;h++){let d=s.getX(h),u=s.getY(h)+l,m=s.getZ(h),g=Bt.smoothstep(r-u,0,12),S=.801-.038*Bt.smoothstep(Math.abs(d),14,18);s.setXYZ(h,d*Bt.lerp(S,.887,g),r+(u-r)*(u<r?1:o)-c,m*Bt.lerp(a,.956,g))}return n.position.y=c,n.geometry.computeVertexNormals(),n.geometry.computeBoundingBox(),n.geometry.computeBoundingSphere(),e}var Gn=(...i)=>new W(...i),Xd=Math.PI/180,ke=(i=0,t=0,e=0)=>new Be().setFromEuler(new nn(Xd*i,Xd*t,Xd*e,"ZXY")),Bs=Bt.smootherstep,Uw=Bt.lerp,as=(i,t,e,n,s)=>Bs(i,t,e)*(1-Bs(i,n,s)),d1=(i,t)=>new Be().setFromUnitVectors(i.normalize(),t.normalize());function sM(i,t,e,n){let s=t==="L"?1:-1,r="Arm_"+t,o="Elbow_"+t,a=Gn(s*7.35,28.62,.14),l=Gn(s*2.07,-5.45,.94),c=Gn(s*2.87,-6.07,1.67),h=l.length(),d=c.length(),u=e.clone().sub(a),m=Math.min(u.length(),h+d-.01),g=u.normalize(),S=Gn(s*.88,-1,.05);S.addScaledVector(g,-S.dot(g)).normalize();let p=(h*h-d*d+m*m)/(2*m),f=g.clone().multiplyScalar(p).addScaledVector(S,Math.sqrt(Math.max(0,h*h-p*p))),x=g.multiplyScalar(m).sub(f),v=d1(l,f),M=v.clone().invert().multiply(d1(c,x));i.q[r].slerp(v,n),i.q[o].slerp(M,n)}function rM(i,t){return i==="Sleep"?1:i==="LieDown"||i==="Wake"?i==="Wake"?1-t:t:0}function p1(i,t,e){let{q:n,v:s}=e,r={};for(let l of o1)r[l]={scale:[1e-5,1e-5,1e-5]};function o(l,c,h=ke(),d=1){r[l]={scale:(Array.isArray(d)?d:[d,d,d]).map(u=>Math.max(1e-5,u))},c&&(r[l].position=c.toArray()),h&&(r[l].quaternion=h.toArray())}let a=Math.sin(t*Math.PI*2);if(["Eat","TeaTime","Cuddle"].includes(i)){let l=as(t,0,.19,.82,1),c=as(t,.095,.18,.83,.92);n.Spine.slerp(ke(),l);let h,d;if(i==="Eat"){let u=as(t,.18,.26,.31,.45)+as(t,.49,.57,.62,.76),m=as(t,.29,.43,.46,.54)+as(t,.6,.74,.77,.85),g=as(t,.265,.315,.417,.456)+as(t,.575,.625,.727,.766),S=Gn(1.6,22+2.32*l+.36*a,10.85);h=S.clone().add(Gn(4.78,-.43,0)),d=Gn(-7.95+1.94*u+1.72*m,S.y+3.79-1.48*u+2.83*m,10.4+.61*m);let p=ke(0,13*m-2,7-9*u+18*m);o("Bowl",S,ke(),c),o("Spoon",d,p,c),o("Bite",d.clone().add(Gn(6.22,0,0).applyQuaternion(p)),p,g),n.Head.slerp(ke(10-5*m,-4+7*m,2*a),l)}else if(i==="TeaTime"){let u=as(t,.24,.45,.61,.8),m=Gn(0,21.7+2.25*l+7.52*u,10.44+1.62*u),g=ke(-24*u);h=m.clone().add(Gn(4.43,-.21,-.64)),d=h.clone(),d.x*=-1,o("Tea",m,g,c),n.Head.slerp(ke(7-3*u,0,a),l)}else{let u=as(t,.2,.41,.66,.82),m=Gn(.48*a,21.54+2.08*l+1.44*u,10.86-1.04*u),g=ke(0,0,4*a);h=m.clone().add(Gn(8.55-1.73*u,-.67,3.53).applyQuaternion(g)),d=m.clone().add(Gn(-8.55+1.73*u,-.67,3.53).applyQuaternion(g)),o("Whale",m,g,[c*.91,c,c*(1-.12*u)]),n.Head.slerp(ke(5*u,0,6*a+2*u),l),n.Hair=ke(-3*u,0,-5*a)}for(let u of["L","R"]){let m="Arm_"+u,g=i==="Cuddle"?1.68:i==="TeaTime"?1.18:.63;s[m][2]=g*l;let S=u==="L"?h:d;S.z-=g,sM(e,u,S,l)}}if(["LieDown","Sleep","Wake"].includes(i)){let l=rM(i,t),c=Bs(l,.25,.79),h=Bs(l,0,.26),d=Bs(l,.7,1),u=i==="Sleep"?Math.sin(t*2*Math.PI):0,m=Bs(l,0,.29),g=80*c,S=10.8758*(1-Math.cos(m*Math.PI/2))-2.93*Math.sin(m*Math.PI/2);s.Hips=[0,-S+4.39*h+10.55*c,18.5*Bs(l,.08,.78)],n.Hips=ke(-g),n.Spine=ke(2*Math.sin(c*Math.PI)+.66*u),n.Head=ke(7*Math.sin(c*Math.PI)+2*c,5*c+1.3*u,0),n.Hair=ke(-7*c,0,0),n.Hem=ke(-27*m*(1-c)),n.Skirt=ke(),n.Tail=ke(16*m*(1-c),-24*c,5*m),n.Fluke=ke(0,-114*c,0);for(let p of["L","R"]){let f=p==="L"?1:-1;n["Leg_"+p]=ke(-90*m+g,0,0),n["Foot_"+p]=ke(21*c),n["Arm_"+p]=ke(-25*Math.sin(c*Math.PI),0,f*(1-6*c)),n["Elbow_"+p]=ke(-13*m+11*c)}o("Bed",Gn(0,-.49,0),ke(),[h,h,h]),o("Quilt",Gn(0,27.74+.26*u,33.3),ke(),[Bs(l,.7,.77),Bs(l,.7,.77),.898*d]),o("SleepFace",null,null,+(l>.57))}return n.Hips??=ke(),r}var{sin:Mi,cos:pa,PI:eo,asin:oM}=Math,Vc=eo/180,zc=Bt.smootherstep,Zn=(i=0,t=0,e=0)=>new Be().setFromEuler(new nn(i*Vc,t*Vc,e*Vc,"ZXY")),aM={Idle:5.2,Walk:1.08,Wave:3.25,SitDown:1.1,Seated:4.8,StandUp:1.1,Eat:6.1,TeaTime:4.8,Cuddle:5.2,LieDown:3,Sleep:5.6,Wake:3};function cM(i,t){let e=2*eo*t,n=i==="Walk",s=i==="Wave",r=i==="Seated",o=i==="SitDown"||i==="StandUp",a=i==="StandUp"?1-t:t,l=r?1:o?zc(a,0,1):0,c=o?Mi(eo*l):0,h=o?0:Mi(e),d=s?zc(t,0,.23)*(1-zc(t,.72,1)):0,u=s?Mi(6*e-.4)*d:0,m=n?Mi(2*e)*1.2:h*1.3,g=n?Mi(e)*1.9:h*3,S={},p={};S.Spine=Zn(1.35*c+m*.42+d*1.8-l*2.5,n?-Mi(e)*4:d*4,n?pa(e)*1.6:d*2.1),S.Head=Zn(m+7*c+1.6*l-d*2.5,-g*.55-d*5,(n?.55:1.8)*h+d*3),S.Hair=Zn(-m*.7-6*c+4*l,g*.22,-h*2.55-d*3),S.Skirt=Zn(n?1.5*Mi(2*e):0,n?4*Mi(e):0,n?-pa(e)*2.2:0),S.Hem=Zn(-27*l),S.Tail=Zn(15*l,3*h,l*6+(n?4:2.7)*h),S.Fluke=Zn(2*h,-6*h,6*Mi(2*e)*(o?0:1));let f=10.405787-2.55,x=eo*.5*l,v=f*(1-pa(x))+3.02*(1-pa(x))-2.93*Mi(x),M=3.35,w=n?M*(1-4*(t%.5)):0,E=f-Math.sqrt(f**2-w**2);p.Hips=[0,-v-E,0];for(let C of["L","R"]){let y=C==="L"?1:-1,_="Arm_"+C,T="Elbow_"+C;p[_]=[0,0,0];let b="Leg_"+C,R="Foot_"+C,N=(t+(C==="L"?0:.5))%1,A=N>.5,O=(N-.5)*2,V=n?A?-M*pa(eo*O):M*(1-4*N):0,G=oM(V/f),X=n&&A?1.9*Mi(eo*O)**2:0;if(p[b]=[0,n?X+E-f*(1-pa(G)):0,0],S[b]=Zn(0,y*5*l,0).multiply(Zn(-G/Vc-90*l)),S[R]=Zn(G/Vc+X*2.3*Mi(2*eo*O)),S[_]=Zn(n?V*5:1.8*h-3*l-23*c,0,y*(1.7+2*l+3*c)),S[T]=Zn(-3-1.2*h-X*3-19*l,0,0),s&&C==="R"){p[_]=[-1.35*d,.32*d,1.5*d];let U=Zn(-53,0,-70+u*3),$=Zn(-39+u*3,0,-136+u*18);S[_].slerp(U,d),S[T].slerp(U.clone().invert().multiply($),zc(t,.05,.26)*(1-zc(t,.7,.95)))}}return{q:S,v:p}}function m1(i){let t=Object.fromEntries(i.map(e=>[e.name,e.position]));return Object.entries(aM).map(([e,n])=>{let s=Math.ceil(n*15)*2,r=[],o={};function a(c,h){(o[c]??=[]).push(...h)}for(let c=0;c<=s;c++){let h=cM(e,c/s),{q:d,v:u}=h;r.push(n*c/s);let m=p1(e,c/s,h);for(let[g,S]of Object.entries(m))for(let[p,f]of Object.entries(S))a(g+"."+p,f);for(let[g,S]of Object.entries(d))a(g+".quaternion",S.toArray());for(let[g,S]of Object.entries(u))a(g+".position",t[g].clone().add(new W(...S)).toArray())}let l=new Gr(e,n,Object.entries(o).map(([c,h])=>c.endsWith(".quaternion")?new Is(c,r,h):new Ls(c,r,h)));if(!l.validate())throw Error(e);return l.optimize()})}var ma=Bt.smoothstep;function hn(i,t){let e=u1(i,t),n=new ie;n.name=e.name+"_Rig",n.expression=e.expression;let s=e.children[0].geometry.attributes.position;for(let m=0;m<s.count;m++)Math.abs(s.getY(m)-4.2)<.02&&Math.abs(s.getZ(m)-8.6)<.02&&Math.abs(s.getX(m))<8.6&&s.setZ(m,8.05);let r=[],o={},a={};function l(m,g,S,p,f){let x=new Jo;x.name=m,a[m]=new W(S,p,f),x.position.copy(a[m]),g&&x.position.sub(a[g]),(g?r[o[g]]:n).add(x),o[m]=r.push(x)-1}l("Hips",null,0,10.405787,0),l("Spine","Hips",0,21.23,0),l("Head","Spine",0,31.53,0),l("Hair","Head",0,31,-9),l("Skirt","Hips",0,20,0),l("Hem","Skirt",0,18,0),l("Tail","Hips",0,14.68,-7.02),l("Fluke","Tail",18,7.45,-16);for(let m of["L","R"]){let g=m==="L"?1:-1;l("Arm_"+m,"Spine",g*7.35,28.62,.14),l("Elbow_"+m,"Arm_"+m,g*9.42,23.17,1.08),l("Leg_"+m,"Hips",g*3.135,10.405787,0),l("Foot_"+m,"Leg_"+m,g*3.135,2.55,0)}let c=e.children[0].material.map.image,h=[".............",".....x.x.....","......x......",".............","...xxxx...x.x","..xxxxxx...x.",".xxoxxxxx..x.",".xxxxxxxxxxx.","..ooooooox...","....oooo....."];for(let m=0;m<28;m++)for(let g=0;g<20;g++){let S=Math.min(g,19-g,m,27-m),p=h[Math.floor((m-6)/1.5)]?.[g-3],f=S<2?2236733:S===2?6451878:p==="x"?7441350:p==="o"?11983615:m>=22&&m<=23&&g>5&&g<14?7441350:3687284;c.data.set([f>>16,f>>8&255,f&255,255],((964+m)*c.width+964+g)*4)}let d=e.children.map(m=>{let g=m.geometry.translate(...m.position.toArray()),S=g.attributes.position,p=[],f=[];for(let x=0;x<S.count;x++){let v=S.getX(x),M=S.getY(x),w=S.getZ(x),E=m.name.at(-1),C=m.name,y=C,_=0;C==="Head"?(y="Hair",_=1-ma(M,17,31)):C==="Fluke"?(C="Tail",y="Fluke",_=ma(v,13,23)):C==="Dress"?M>21.45?(C="Spine",y="Hips",_=1-ma(M,21.45,24.5)):(C="Skirt",y="Hem",_=ma(w,-1,5)*(1-ma(M,15,21.45))):C.startsWith("Arm_")?(y="Elbow_"+E,_=+(x>=28*(i?1:4))):(y="Foot_"+E,_=+(x>=28*(i?1:3)),!t&&M<-.45&&g.attributes.normal.getY(x)<-.95&&g.attributes.uv.setXY(x,(974+(Math.abs(v)-3.135)*3.54)/c.width,(978-(w-.86)*3.42)/c.height),x<28&&(_=1-ma(M,2.55,5.3))),p.push(o[C],o[y],0,0),f.push(1-_,_,0,0)}return g.setAttribute("skinIndex",new Fr(p,4)),g.setAttribute("skinWeight",new re(f,4)),g}),u=new nc(lr(d),e.children[0].material);return u.name="Xihe",u.frustumCulled=!1,n.add(u),n.updateMatrixWorld(!0),u.bind(new ic(r)),a1(n,e),n.animations=m1(r),n}function g1(){let i=[];function o(l,c,h,d,u,m,g,S=0,p=0){let f=new xe(d,u,m).rotateZ(S).rotateY(p).translate(l,c,h),x=new te(g),v=[];for(let M=0;M<f.attributes.position.count;M++)v.push(x.r,x.g,x.b);f.setAttribute("color",new re(v,3)),i.push(f)}for(let[l,c,h,d]of[[-4.05,11,5.7,16773070],[-2.95,14,7.6,16773070],[-1.85,15.7,9.1,16773070],[-.75,16.4,9.3,8888011],[.35,16.2,9.4,8888011],[1.45,15.4,9,8888011],[2.55,14,8.5,8888011],[3.65,12,7.6,8888011],[4.75,9.3,6.2,8888011],[5.85,5.5,4,10467037]])o(-1,l,0,c-2,1.1,h,d),o(-1,l,0,c,1.099,h-2,d);for(let l of[-1,1])o(-1+l*3.45,.38,4.79,1.03,1.33,.38,3622773),o(-1+l*3.45-.16,.72,5.03,.38,.39,.11,16776172),o(-1+l*4.31,-.75,4.71,1.67,.63,.3,16756144),o(-1+l*.45,-.45,4.82,1,.34,.25,3622773,l*.38),o(-1+l*6.35,-1.92,4.17,3.35,1.55,1.6,7375032,-l*.47),o(-1+l*7.55,-2.57,4.26,1.65,1.2,1.4,8888011,-l*.47);for(let[l,c,h,d,u,m]of[[7.2,-.45,4.6,3.4,4,.08],[9.5,.14,3.35,3,3,.46],[10.8,1.6,2.4,3,2.55,.08],[9.3,3.4,4.3,2.15,2.3,-.69],[8.3,4.22,2.65,1.7,2,-.44],[12.36,3.55,4.55,2.18,2.36,.65],[13.74,4.35,2.16,1.72,2,.4]])o(l,c,0,h,d,u,8888011,m);o(-1,6.94,0,.84,1.6,1,16773070);for(let l of[-1,1])o(-1+l*1.13,7.75,0,2.55,1.1,1,16773070,l*.55);o(3.18,2.99,4.16,2.44,.63,.49,16773070),o(3.18,2.99,4.17,.66,2.4,.5,16773070),o(3.18,2.99,4.18,1.36,1.38,.52,16773070),o(-3.45,4.74,3.16,1.73,.46,.28,12374246);let a=new zt(lr(i),new me({vertexColors:!0,roughness:.98}));return a.name="WhalePlush",a.castShadow=!0,a.receiveShadow=!0,a}var no=[],lM=[2325888,12934258,15112269,6846896,4298369,7754138,11817529,3233410,14126233];for(let i=0;i<3;i++)for(let t of[-1,1])if(!(!i&&t<0))for(let e=0;e<9;e++){let n=no.length,s=t*20.5+(e-4)*3.95,r=4.65+17*i;no.push({id:n,row:i,x:s,y:r,color:lM[(e*5+i*2+(t+1)*2)%9],world:[380+1.48*s,r*1.28+5.26*1.46,31.8]})}var{PI:ks,sin:Gc,cos:hM}=Math,{smootherstep:jn,lerp:x1}=Bt,cs=(...i)=>new W(...i),io=2.65,so=8.6,qd=8.25,fM=ks/2,uM=.32;function dM(){let i=new ie,t=new ie;i.add(t),i.userData.action="read";let e=1602429,n=16764016,s=16772553;function r(h,d,u,m,g,S,p,f){let x=new zt(new xe(g,S,p),new me({color:f}));return x.position.set(d,u,m),h.add(x),x}let o=[];for(let h of[-1,1]){let d=new ie;t.add(d),o.push(d),r(d,4.1*h,0,.27,7.85,10,.5,s),r(d,qd*h/2,0,.66,qd,10.52,.28,e);for(let u of[-4.51,4.51])r(d,4.1*h,u,.82,7,.14,.055,n);for(let u of[.65,7.55])r(d,u*h,0,.82,.13,9,.055,n);if(h===-1){for(let u=-2;u<=2;u++)r(d,-4.1,u*.61,.84,(3-Math.abs(u))*.88,.65,.06,n);r(d,-4.1,-2.55,.84,3.55,.3,.06,s)}else r(d,4.1,0,.84,1.1,1.1,.05,n).rotation.z=ks/4;for(let u=0;u<7;u++)r(d,h*3.85,3.45-u*1.05,-.003,u===6?3.25:5.8,.17,.036,10649186)}r(t,0,0,.47,1.68,10.52,.89,e);for(let h of[-4.1,-3.53,2.8,4.1])r(t,0,h,.5,1.73,.29,.9,n);let a=new ie;t.add(a),r(a,4,0,0,7.83,9.98,.07,16775132);for(let h=0;h<6;h++)r(a,3.85,3.45-h*1.1,0,5.45,.16,.09,9599333);function l(h,d){let u=x1(fM,uM,h);t.position.z=qd*Gc(u)/2,o[0].rotation.y=-u,o[1].rotation.y=u,a.visible=d>0&&d<1,a.rotation.y=x1(ks-u,u,d),a.position.z=-.1}let c=[];return i.traverse(h=>{h.isMesh&&h.material.color.getHex()===e&&c.push(h.material)}),{book:i,fold:l,tint(h){c.forEach(d=>d.color.setHex(h))}}}var _1=(i,t)=>new Be().setFromUnitVectors(i.normalize(),t.normalize());function ur(i,t,e,n){let s=t==="L"?1:-1,r="Arm_"+t,o="Elbow_"+t,a=cs(s*7.35,28.62,.14),l=cs(s*2.07,-5.45,.94),c=cs(s*2.87,-6.07,1.67),h=l.length(),d=c.length(),u=e.clone().sub(a),m=Math.min(u.length(),h+d-.01),g=u.normalize(),S=cs(s*.88,-1,.05);S.addScaledVector(g,-S.dot(g)).normalize();let p=(h*h-d*d+m*m)/(2*m),f=g.clone().multiplyScalar(p).addScaledVector(S,Math.sqrt(Math.max(0,h*h-p*p))),x=g.multiplyScalar(m).sub(f),v=_1(l,f),M=v.clone().invert().multiply(_1(c,x));i.q[r].slerp(v,n),i.q[o].slerp(M,n)}function y1(i,t,e,n=[]){let{book:s,fold:r,tint:o}=dM(),a=null,l=cs();function c(){let f=Math.floor(Math.random()*(no.length-+(a!==null)));return a=no[f+ +(a!==null&&f>=a.id)],l.fromArray(a.world),o(a.color),document.documentElement.dataset.volume=String(a.id),a}s.scale.setScalar(e),i.add(s);let{Spine:h,Head:d}=t,u={q:{}},m=[];for(let f of["Arm_L","Arm_R","Elbow_L","Elbow_R","Head"]){let x=t[f].quaternion;u.q[f]=x,m.push([x,x.clone()])}let g=!1;function S(){if(g)for(let[f,x]of m)f.copy(x);g=!1}function p(f,x){let v=f==="pull"||f==="replace",M=f==="pages",w=v?x:f==="carry"||M?1:0,E=jn(w,.24,.58),C=jn(w,.57,.98),y=M?jn(x,.095,.225)*(1-jn(x,.805,.94)):0,_=M?jn(x,.42,.57):0;if(r(y,_),s.visible=w>0,a&&n[a.id]&&(n[a.id].visible=!s.visible),s.position.copy(l),s.position.z+=E*15,s.quaternion.identity(),!w){s.position.set(0,0,0);return}for(let[$,ot]of m)ot.copy($);g=!0;let T=$=>h.localToWorld($.sub(cs(0,21.23,0))),b=$=>h.worldToLocal($).add(cs(0,21.23,0)),R=M?jn(x,0,.11)*(1-jn(x,.935,1)):0,N=.075+.545*y,A=cs(0,23.25+1*R,12.89+.02*R+1.49*y);s.position.lerp(T(A.clone()),C);let O=h.getWorldQuaternion(new Be);O.multiply(new Be().setFromEuler(new nn(N,ks/2*(1-y),0,"XYZ"))),s.quaternion.slerp(O,C),s.updateMatrixWorld(!0);let V=b(s.localToWorld(cs(.1,a.row===0?4:a.row===2?-3:0,4.9))),G=Gc(ks*_);for(let $ of["L","R"]){let ot=$==="L"?1:-1,ht=cs(ot*(6.5+4.04*y),22.45+1.6*y,10.84+.31*y+1.52*Gc(ks*y)**4);$==="R"&&G>0&&(ht.x+=G*1.26,ht.y+=G*2,ht.z+=G*.4),ot>0?ht.x+=Gc(ks*y)*(13*y-7.05):ht.x-=.66*Gc(ks*jn(y,0,.2));let pt=$==="L";ur(u,$,pt?V.clone().lerp(ht,jn(w,.78,.98)):ht,pt?jn(w,.015,.235):jn(w,.65,.96))}let X=M?jn(x,0,.16)*(1-jn(x,.87,1)):0,U=new Be().setFromEuler(new nn(.22*X+.025*G+(1-a.row)*.24*(1-C),.08*X*hM(x*ks*4)-.21*(1-C),0));d.quaternion.slerp(U,jn(w,0,.23)*(1-.75*C*(1-X)))}return{book:s,restore:S,update:p,choose:c,get row(){return a?.row}}}var di=Bt.smootherstep,dr=Bt.lerp,pM=[[294,443,0,54],[462,505,0,67],[305,444,71,214],[389,466,166,238],[496,562,0,85],[545,826,0,123],[809,956,0,88],[575,635,163,225],[615,760,150,237],[638,862,213,287],[290,322,184,226]],Yd=(i,t)=>i>=321&&i<=927&&t>=30&&t<=258&&!pM.some(([e,n,s,r])=>i>=e&&i<=n&&t>=s&&t<=r),v1=[];for(let i=322;i<927;i+=5)for(let t=30;t<259;t+=5)Yd(i,t)&&v1.push([i,t]);var Nf=([i,t],[e,n])=>Math.hypot(e-i,n-t),mM=[[336,218],[380,247],[478,247],[459,130],[449,68],[329,65],[475,96],[456,69],[530,116],[556,124],[562,200],[606,235],[630,233],[770,208],[777,111],[876,207],[895,128],[600,133]];function gM(i,t){let e=Math.ceil(Nf(i,t));for(let n=1;n<=e;n++)if(!Yd(dr(i[0],t[0],n/e),dr(i[1],t[1],n/e)))return!1;return!0}function Ff(i,t){Yd(...t)||(t=v1.reduce((r,o)=>Nf(r,t)<Nf(o,t)?r:o));let e=new Set([i,...mM,t]),n=new Map,s=new Map([[i,0]]);for(;e.size;){let r=[...e].sort((o,a)=>(s.get(o)??1/0)-(s.get(a)??1/0))[0];if(!s.has(r))break;if(r===t){let o=[];for(let a=t;a!==i;a=n.get(a))o.unshift(a);return o}e.delete(r);for(let o of e){let a=s.get(r)+Nf(r,o);a<(s.get(o)??1/0)&&gM(r,o)&&(s.set(o,a),n.set(o,r))}}return[]}var Lf={sofa:{from:[670,133],at:[681,34,74],angle:.04},cushion:{from:[555,197],at:[616,14,197],angle:Math.PI/2},read:{from:[382,238],at:[385,41,180],angle:.55}},Df={hug:"sofa",tea:"cushion",read:"read",sofa:"sofa",cushion:"cushion",tv:"sofa"},Uf={walk:"\u5728\u5BA2\u5385\u6563\u6B65",wave:"\u5411\u4F60\u6325\u4E86\u6325\u624B",sofa:"\u5728\u6C99\u53D1\u4E0A\u6B47\u4E00\u4F1A\u513F",cushion:"\u5750\u5728\u8336\u51E0\u65C1",hug:"\u62B1\u62B1\u5C0F\u9CB8\u9C7C",tea:"\u6367\u8D77\u676F\u5B50\u559D\u53E3\u70ED\u8336",read:"\u7FFB\u5F00\u6D77\u8FB9\u7684\u6545\u4E8B\u4E66",tv:"\u5750\u4E0B\u770B\u6D77\u8FB9\u7684\u665A\u971E",stand:"\u8D77\u8EAB\u8D70\u52A8"};function M1(i,t=[]){let e=hn(!1),n=1.46;e.scale.setScalar(n),i.add(e),e.userData.action="wave";let s=new an(e),r={};for(let U of e.animations){r[U.name]=s.clipAction(U);let $=r[U.name];$.play(),$.paused=!0,$.weight=0}let o={};e.traverse(U=>{U.name&&(o[U.name]=U)});for(let U of e.children)U.isMesh&&U.name!=="Xihe"&&(U.visible=!1);let a=[];function l(U,$,ot){let ht=U==="Whale"?g1():o[U].clone();ht.visible=!0,ht.userData.action=$,ht.scale.setScalar(n),i.add(ht),a.push({mesh:ht,name:U,action:$,pos:new W(...ot)})}l("Whale","hug",[711,38.5,82]),l("Tea","tea",[645,33.65,197]);let c=y1(i,o,n,t),h=c.book,d="",u,m;function g(U,$,ot,ht){if(y=Ff([f.x,f.z],$),!y.length){T="\u4E66\u67B6\u524D\u7684\u8DEF\u88AB\u6321\u4F4F\u4E86",d="",A();return}d=U,b=ot,T=ht,N("move","Walk")}let S=[o.Hips.position,o.Spine.position,...["Leg_L","Leg_R","Foot_L","Foot_R","Hem","Tail","Hair","Arm_L","Arm_R","Elbow_L","Elbow_R","Spine"].map(U=>o[U].quaternion)].map(U=>[U,U.clone()]),p=!1,f=new W(517,1.1,165),x=.26,v="still",M="Idle",w=0,E="",C="",y=[],_=null,T="",b=.26,R=(U,$)=>U>557&&U<810&&$>50&&$<235?1.75:.78;function N(U,$){v=U,w=0,M=$,document.documentElement.dataset.phase=U}function A(){if(N("still",E?"Seated":"Idle"),C="",_){let U=_;_=null,V(...U)}}function O(){let U={wave:"Wave",tea:"TeaTime",hug:"Cuddle",read:"Seated"}[C];T=Uf[C],C==="read"&&(d="pages"),U?N("busy",U):A()}function V(U,$){if(d){U!=="read"&&(_=[U,$]);return}if(["rise","sit","busy"].includes(v)){_=[U,$];return}if(E){if(E===Df[U]&&["tea","hug","tv"].includes(U)){C=U,O();return}_=U===E||U==="stand"?null:[U,$],T="\u963F\u6C50\u7AD9\u8D77\u6765\u5566",N("rise","StandUp");return}if(C=U,U==="stand"){T="",A();return}if(U==="wave"){b=$,N("turn","Idle");return}if(U==="read"){let ht=c.choose(),pt=Math.min(453,ht.world[0]+10);return u=[pt,62],m=[pt,65],g("fetch",u,-Math.PI,"\u53BB\u4E66\u67B6\u627E\u4E00\u672C\u6545\u4E8B\u4E66")}let ot=Lf[Df[U]];if(y=Ff([f.x,f.z],ot?.from||$),!y.length){T="\u6362\u4E2A\u5730\u65B9\u8D70\u8D70\u5427",A();return}b=ot?.angle??.26,T=U==="walk"?Uf.walk:"\u8D70\u8FC7\u53BB \xB7 "+Uf[U],N("move","Walk")}function G(U,$){let ot=Math.atan2(Math.sin(U-x),Math.cos(U-x));return x+=Bt.clamp(ot,-$*6.4,$*6.4),Math.abs(ot)}function X(U){if(w+=U,v==="move"){let[j,K]=y[0],nt=Math.hypot(j-f.x,K-f.z),P=G(Math.atan2(j-f.x,K-f.z),U),B=U*83*Math.max(.08,1-P/2.6);nt<B+.02?(f.x=j,f.z=K,y.shift(),y.length||N("turn","Idle")):(f.x+=(j-f.x)*B/nt,f.z+=(K-f.z)*B/nt),f.y=R(f.x,f.z)}else if(v==="turn"&&G(b,U)<.06)d==="fetch"||d==="return"?(d=d==="fetch"?"pull":"replace",T=d==="pull"?"\u4ECE\u4E66\u67B6\u4E0A\u62BD\u51FA\u6545\u4E8B\u4E66":"\u628A\u6545\u4E8B\u4E66\u653E\u56DE\u539F\u4F4D",N(d,"Idle")):Df[C]?(E=Df[C],N("sit","SitDown")):O();else if(v==="pull"||v==="replace"){let j=v==="pull",K=j?w/io:1-w/io;f.z=dr(u[1],m[1],di(K,.54,.98)),x=dr(-Math.PI,-1.42,di(K,.58,.99)),w>=io&&(j?g("chair",Lf.read.from,Lf.read.angle,"\u6367\u7740\u4E66\u53BB\u9605\u8BFB\u6905"):_?(d="",A()):(d="",T="\u6545\u4E8B\u4E66\u653E\u597D\u5566",A()))}else if(v==="sit"||v==="rise"){let j=v==="sit",K=Lf[E],nt=Math.min(w/1.1,1),P=di(j?nt:1-nt,0,1);f.set(dr(K.from[0],K.at[0],P),dr(R(...K.from),K.at[1],di(P,0,.36))+12*Math.sin(P*Math.PI),dr(K.from[1],K.at[2],P)),nt>=1&&(j?O():(E="",d==="closed"?g("return",m,-1.42,"\u628A\u4E66\u9001\u56DE\u4E66\u67B6"):(T="",A())))}else if(d==="pages"){let j=w/so;_&&(j>.24&&j<.4||j>.58&&j<.8)&&(w=so*.8),w>=so?(d="closed",T="\u8BFB\u5B8C\u5566\uFF0C\u53BB\u8FD8\u4E66",N("rise","StandUp")):w>so*.8?T="\u5408\u4E0A\u6545\u4E8B\u4E66":w>so*.4&&(T="\u7FFB\u5230\u4E0B\u4E00\u9875")}else v==="busy"&&w>=r[M].getClip().duration&&(T=E?Uf[E]:" ",A());let $=r[M].getClip().duration,ot=w*(M==="Walk"?2.6:1)%$/$;for(let[j,K]of Object.entries(r))K.weight=dr(K.weight,+(j===M),U&&v!=="rise"?1-Math.exp(-U*24):1),j===M&&(K.time=ot*$);if(c.restore(),p)for(let[j,K]of S)j.copy(K);p=!1,s.update(0);let ht=v==="busy"&&E,pt=Math.min(ot,1-ot),Ct=di(pt,0,.095)*(1-di(pt,.095,.23)),Et=di(pt,.092,.23),ct=d==="pull"||d==="replace";if(E||ct||v==="move"||v==="turn"){for(let[j,K]of S)K.copy(j);p=!0,E||o.Tail.rotateX(1.12)}if(E){let j=v==="sit"?di(w/1.1,0,.55):v==="rise"?1-di(w/1.1,.45,1):1;E!=="cushion"?(o.Tail.rotation.x+=.65*(E==="sofa"?Math.min(1,j*4):j),o.Hair.rotation.x-=.09*j):o.Tail.rotation.x+=.24*j}if(ht&&C!=="read"||E&&v==="still"){o.Hips.position.y=2.46,o.Hips.position.z=0,C==="tea"?(o.Spine.position.z+=3.35*Ct,o.Spine.rotateX(.28*Ct)):C==="hug"&&(o.Spine.rotateY(.79*Ct),o.Spine.rotateZ(-.19*Ct));for(let j of["L","R"])o["Leg_"+j].rotation.set(-Math.PI/2,0,0);o.Hem.rotation.x=-.47}if(ct){let j=d==="pull"?w/io:1-w/io,K=di(j,.54,.98),nt=di(j,0,.22)*(1-di(j,.48,.83)),P=c.row===0?nt:0,B=1.17*P;o.Hips.position.y-=7.856*(1-Math.cos(B)),o.Hips.position.z-=2.8*P,o.Hem.rotation.x-=.4*P,o.Spine.rotateX(.21*P),o.Tail.rotateX(.46*P),c.row===2&&(o.Spine.position.y+=1.1*nt);for(let[J,tt]of[["L",0],["R",.095]]){let Z=di(j,.54+tt,.885+tt);o["Leg_"+J].rotation.z=(Z-K)*1.08,o["Leg_"+J].rotation.x=-B-.18*Math.sin(Math.PI*Z),o["Foot_"+J].rotation.x+=B}}e.position.copy(f),e.rotation.y=x,e.updateMatrixWorld(!0);for(let{name:j,mesh:K,action:nt,pos:P}of a){let B=ht&&C===nt?Et:0,J=o[j],tt=J.getWorldPosition(new W);if(tt.y-=n*(10.405787-o.Hips.position.y),K.position.copy(P).lerp(tt,B),K.position.y+=(nt==="tea"?3:5)*Math.sin(B*Math.PI),K.quaternion.identity().slerp(J.getWorldQuaternion(new Be),B),ht&&nt===C&&Ct>0){let Z={q:{}};for(let F of["L","R"]){let at=F==="L"?1:-1,Mt=new W(at*(nt==="tea"?4.35:7.4),0,nt==="tea"?-.45:3.6);K.localToWorld(Mt),o.Spine.worldToLocal(Mt).add(new W(0,21.23,0)),Mt.z-=o["Arm_"+F].position.z-.14;for(let wt of["Arm_","Elbow_"])Z.q[wt+F]=o[wt+F].quaternion;ur(Z,F,Mt,Ct)}}}let xt=d==="pages"?w/so:d==="pull"||d==="replace"?w/io:ot,mt=["chair","closed","return"].includes(d);c.update(mt?"carry":d,d==="replace"?1-xt:xt),e.updateMatrixWorld(!0),document.documentElement.dataset.stage=d;let H=(C==="hug"||C==="wave")&&v==="busy"&&ot>.25&&ot<.8?"happy":C==="tea"&&ht&&ot>.44&&ot<.64||w%5.1>4.99?"blink":"calm";e.userData.mood!==H&&(e.expression(H),e.userData.mood=H),document.documentElement.dataset.progress=xt.toFixed(3),document.documentElement.dataset.seat=E,document.documentElement.dataset.act=C}return N("still","Idle"),X(0),{enter(U,$,ot){f.set(U,1.1,$),x=ot,T="",y=[],_=null,d="",A()},go:V,update:X,fish:e,props:a.map(U=>U.mesh),book:h,pos:f,status:()=>T.trim()||"\u70B9\u5730\u9762\u8D70\u52A8 \xB7 \u70B9\u5BB6\u5177\u4E92\u52A8 \xB7 \u62D6\u52A8\u65CB\u8F6C",get seat(){return E},get active(){return v!=="still"}}}var xM=[[0,1,2,[[233,236],[288,236],[336,236]]],[0,2,3,[[142,236],[142,288],[142,343]]],[1,3,4,[[435,240],[435,288],[435,342]]],[1,4,-1,[[552,242],[552,288],[552,344]]],[3,4,5,[[426,378],[480,388],[536,388]]],[4,5,6,[[558,347],[624,347],[693,347]]],[1,6,1,[[914,166],[960,166],[995,166],[995,196],[1018,212]]]];function S1(i,t,e,n){let s=[{room:i,edges:[]}],r=new Set([i]);for(let{room:o,edges:a}of s){if(o===t){let d=function(m){let g=l.at(-1);Math.hypot(g[0]-m[0],g[1]-m[1])>.01&&l.push(m)},u=function(m,g){let S=l.at(-1);if(m===0&&S[1]<174&&S[0]>193&&g[0]<180&&d([207,190]),m===1){let p=Ff(S,g);if(!p.length&&Math.hypot(S[0]-g[0],S[1]-g[1])>1)throw Error("No living room path");for(let f of p)d(f)}else m===3&&Math.min(S[0],g[0])<320&&Math.max(S[0],g[0])>320&&Math.max(S[1],g[1])>382&&d([297,365]),d(g)},l=[e],c=[],h=[i];for(let[m,g,S,p]of a)u(m,p[0]),S>=0&&c.push({door:S,at:p.find(f=>f[0]===288||f[0]===480||f[0]===624||f[0]===960||f[1]===288)}),p.slice(1).forEach(d),h.push(g);return n&&u(t,n),{points:l,doors:c,rooms:h}}for(let[l,c,h,d]of xM){if(o!==l&&o!==c)continue;let u=o===l?c:l;r.has(u)||(r.add(u),s.push({room:u,edges:[...a,[o,u,h,o===l?d:[...d].reverse()]]}))}}throw Error("Unconnected rooms")}var{clamp:Hc,smoothstep:ga}=Bt,b1=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i));function w1(i,t){let e=hn(!1),n=new an(e);for(let y of e.children)y.isMesh&&y.name!=="Xihe"&&(y.visible=!1);e.getObjectByName("SleepFace").visible=!1,e.scale.setScalar(1.46);let s=n.clipAction(e.animations.find(y=>y.name==="Walk")).play(),r=n.clipAction(e.animations.find(y=>y.name==="Idle")).play(),o=new zt(new Ae(74,39),new fe({map:t,transparent:!0,depthWrite:!1,color:4731209,opacity:.42}));o.rotation.x=-Math.PI/2,e.visible=o.visible=!1,i.add(e,o);let a=y=>y.getWorldPosition(new W),l=y=>{let _=y.getWorldDirection(new W);return Math.atan2(_.x,_.z)},c=null,h=0,d=0,u=0,m=0,g=!1,S=fa(e),p=3,f=1/0,x=0;function v(y){p=y,S(y)}let M=e.position;function w(y,_,T,b,R=!1){let N=a(T),A=a(b);if(c=S1(y,_,[N.x,N.z],R?null:[A.x,A.z]),R){let[O,V]=c.points.at(-1),[G,X]=c.points.at(-2);A.set(O,[1.77,1.1,1.6,1,3.2,3][_],V),c.heading=Math.atan2(O-G,V-X)}c.end=_,c.final=A,c.initial=N,M.copy(N),e.rotation.y=l(T),u=c.heading??l(b),h=1,m=d=0,g=!1,c.lengths=[0],c.points.forEach(([O,V],G,X)=>{G&&c.lengths.push(c.lengths[G-1]+Math.hypot(O-X[G-1][0],V-X[G-1][1]))}),c.total=c.lengths.at(-1);for(let O of c.doors)O.distance=c.lengths[c.points.indexOf(O.at)];if(v(y===6?0:3),x=0,f=1/0,y===6||_===6){let O=c.points.findIndex(([V,G])=>V===995&&G===166);O>=0&&(f=c.lengths[O])}e.visible=o.visible=!0,E(0)}function E(y){if(!c)return;let{points:_,lengths:T,total:b,initial:R,final:N}=c;if(d===f){x=Math.min(1,x+y/2.4);let X=Math.sin(Math.PI*(x*2%1))**2,U=x<.5?"L":"R";e.rotation.y+=Hc(b1(e.rotation.y,.88),-y*6,y*6),s.weight=0,r.weight=1,n.update(y),e.getObjectByName("Spine").rotation.x=.28*X;for(let $ of["L","R"]){let ot=$===U?X:0;e.getObjectByName("Leg_"+$).rotation.x=-.54*ot,e.getObjectByName("Arm_"+$).rotation.x=-.94*ot}v((c.end===6?3:0)^(x<.25?0:x<.75?1:3)),x===1&&(f=1/0);return}let A=_[h],O=u;A&&(O=Math.atan2(A[0]-M.x,A[1]-M.z));let V=b1(e.rotation.y,O);e.rotation.y+=Hc(V,-y*7,y*7);let G=A?Math.min(112,Math.sqrt((Math.min(b,f)-d)*950))*Hc(1.48-Math.abs(V)*.54,.08,1):0;if(m+=Hc(G-m,-y*690,y*470),A){for(d=Math.min(f,b,d+y*m),d===f&&(m=0);h<_.length&&d>=T[h]-.005;)h++;if(h===_.length)d=b,M.copy(N);else{let[X,U]=_[h-1],[$,ot]=_[h],ht=(d-T[h-1])/(T[h]-T[h-1]);M.set(X+($-X)*ht,1.1,U+(ot-U)*ht),M.x>950&&(M.y+=qn.deck*ga(M.x,950,969)),M.x>625&&M.z>291&&(M.y=3),M.x>529&&M.x<580&&M.z>378&&(M.y=3.4),M.x>550&&M.x<811&&M.z<236&&(M.y=1.8);for(let pt of c.doors)M.y=Math.max(M.y,3.1-2*ga(Math.abs(d-pt.distance),8,20));M.y=Bt.lerp(R.y,M.y,ga(d,0,18)),M.y=Bt.lerp(N.y,M.y,ga(b-d,0,18))}}else Math.abs(V)<.04&&m<3&&(g=!0);s.weight=Hc(m/75,0,1),s.timeScale=m/32,r.weight=1-s.weight,n.update(y),o.position.set(M.x,M.y-.59,M.z)}function C(y){let _=c?.doors.find(N=>N.door===y);if(!_)return 0;let T=Math.min(118,_.distance),b=Math.min(134,c.total-_.distance),R=d-_.distance;return R<0?ga(R,-T,-Math.min(56,T*.63)):1-ga(R,Math.min(78,b*.67),b)}return{resync(){S(p)},get shoeMask(){return p},get shoeProgress(){return x},get changing(){return!!c&&d===f},fish:e,begin:w,update:E,door:C,point:M,get route(){return c},get done(){return g},get percent(){return Math.round(100*d/(c?.total||1))},finish(){v(c.end===6?0:3),e.visible=o.visible=!1,c=null}}}var Sn={...Xm,porch:[58,212,1.06],swing:[248,151,.46],feed:[211,344,0],water:[106,293,-Math.PI/2],flowers:[98,497,-Math.PI/2],bench:[338,466,-1.83],snowman:[355,153,.345],pose:[328,307,1.18],aisle:[96,380],step:[115,218],fork:[192,217],east:[299,195],mid:[237,275],north:[162,303],rim:[338,358],corner:[307,283]},_M=[...qm,"porch step","step fork","step water","step mid","fork swing","fork east","fork mid","fork north","water north","water aisle","aisle flowers","north feed","north mid","mid feed","swing east","swing mid","east snowman","east mid","east corner","mid corner","corner pose","corner rim","pose rim","rim bench"].map(i=>i.split(" ")),T1=([i,t],[e,n])=>Math.hypot(i-e,t-n);function A1(i,t){let e=[[0,[i]]],n=new Set;for(;e.length;){e.sort((a,l)=>a[0]-l[0]);let[s,r]=e.shift(),o=r.at(-1);if(!n.has(o)){if(o===t){let a=r.map(l=>Sn[l]);return{keys:r,length:s,at(l){if(!s)return Sn[t];let c=l*s;for(let h=1;h<a.length;h++){let d=a[h-1],u=a[h],m=T1(d,u);if(c<=m||h===a.length-1){let g=Math.min(1,c/m);return[d[0]+(u[0]-d[0])*g,d[1]+(u[1]-d[1])*g,Math.atan2(u[0]-d[0],u[1]-d[1])]}c-=m}}}}n.add(o);for(let[a,l]of _M){let c=a===o?l:l===o?a:null;c&&!n.has(c)&&e.push([s+T1(Sn[o],Sn[c]),[...r,c]])}}}throw Error("Missing garden route "+i+" -> "+t)}var{sin:a5,cos:c5}=Math,{lerp:l5,smootherstep:E1}=Bt;function C1({sub:i,box:t,star:e}){i(38,12,246,0,()=>{t(0,2,0,24,4,24,3164277,1),t(0,15,0,19,25,19,5749201,1),t(0,27,0,21,4,21,16774620,1),t(0,29,0,16,1,16,3164277),i(10,15,0,Math.PI/2,()=>e(0,0,0,5,16367189))});let l=i(38,41,246,0,()=>{t(0,13,0,11,27,11,9101787,1),t(0,14,0,12,4,12,3164277),t(0,26,0,13,3,13,16774620),t(0,33,0,3,13,3,16367189),t(0,40,3,4,4,10,3164277,1),t(0,37,7,4,7,4,3164277,1)}),c=i(0,0,0,0,()=>{t(0,28,0,1.6,59,1.6,3164277),t(0,-2,0,3.2,12,3.2,16367189,1),t(0,-8,-2,3,3,6,3164277,1)}),h=i(0,0,0,0,()=>{for(let d=0;d<12;d++){let u=d*Math.PI/6;i(0,0,0,u,()=>{for(let m=0;m<6;m++){let g=4+m*8;t(0,-m*m*.57,g,2+g*.54,4,9,d%3===0?16774620:d%3===1?5749201:9101787,.6,0,!1,.135*m)}t(0,-17,45,25,4,4,3164277,1),t(0,-20,45,4,3,4,16367189,.6)})}t(0,2,0,12,4,12,3164277,1),t(0,6,0,5,6,5,16367189,1)});return function(u,m,g){l.visible=m<.49;let S=E1(m,0,.5);if(l.position.set(38+S*8,41+S*22,246-S*12),l.rotation.x=-.55*S,c.visible=h.visible=g&&m>=.49,!c.visible)return;let p=E1(m,.49,1);u.getObjectByName("Arm_L").rotation.set(-1.02,0,.32),u.getObjectByName("Elbow_L").rotation.x=-.8;let x=new W(14,36,15).applyAxisAngle(new W(0,1,0),u.rotation.y).add(u.position),v=u.position.clone().add(new W(0,112,0)),M=v.clone().sub(x);c.position.copy(x),c.scale.y=M.length()/57,c.quaternion.setFromUnitVectors(new W(0,1,0),M.normalize()),h.position.copy(v),h.scale.set(.12+.88*p,1.8-.8*p,.12+.88*p)}}var{sin:Jn,cos:pr,PI:Of}=Math,Bf=4560487,kf=8437602,Zd=11852389,$n=14061910,Kn=9589561,zs=16774359,zf=4300447,Vf=16746922,Gf=16760784,mr=16761927,yM=7985132,xa=.46;function R1({sub:i,box:t,star:e,shade:n,pot:s,fairy:r,vine:o,glow:a}){let l=[],c=[],h={},d=[],u=171,m=()=>(u=u*16807%2147483647)/2147483647,g=P=>P[Math.floor(m()*P.length)];function S(P,B,J,tt,Z){for(let F=0;F<5;F++){let at=F*2*Of/5;t(P+Z*.64*pr(at),B,J+Z*.64*Jn(at),Z,3,Z,tt,.6)}t(P,B+2,J,Z*.8,3,Z*.8,mr)}function p(P,B,J=!1){t(P,17,B,8,34,8,7964548),t(P,34,B,14,3,14,4609633),t(P,43,B,11,15,11,16768903,1,0,!0),t(P,52,B,19,4,19,3753044,1),t(P,56,B,11,4,11,5530225),t(P,60,B,4,4,4,mr),a(P,43,B,16755783,J?74:46,J&&[-460,-351,128,314,386,183,-715,-611].includes(P)?108:0)}for(let[P,B,J,tt]of[[14,10,0,18],[vi-10,10,-Of/2,21]])i(P,0,B,J,()=>{let Z=(J?556:vi-24)/tt;for(let F=0;F<=tt;F++)if(t(Z*F,17,0,8,34,8,5716270,1),t(Z*F,35,0,10,4,10,3753044,1),F<tt){t(Z*(F+.5),4,0,Z,8,6,6444103);for(let at=1;at<=3;at++)t(Z*(F+at/4),19,0,3,23,4,7883572);t(Z*(F+.5),32,0,Z,5,10,4675943)}});let{deck:f,edge:x,step:v,outer:M,center:w,width:E,depth:C}=qn,y=(x+7)/2;t(y,(f-3)/2,w,x-8,f-3,138,Kn,.6);for(let P=0;P<10;P++)t(y,f-1.5,w-63+P*14,x-7,3,13.5,P%2?15644536:15051117,.5);t(x-1,f-2,w,2.5,4,140,$n,.45),t((x+M)/2,(v-2)/2,w,M-x,v-2,138,Kn,.5),t((x+M)/2,v-1,w,M-x+1,2,140,15711362,.45),t(63,f+.45,174,26,.9,22,zf,.35),t(63,f+1,174,24,.4,20,12053203);let _=[!1,!0].map(P=>[-1,1].map(B=>i(63+B*6,f+1.2,174,P?-.32:2.82,()=>{t(0,1,0,8,2,13,P?3178370:2436433,.6),t(0,2,0,8,.65,13,zs,.25),t(0,3.6,P?2.6:0,8,3.5,P?7:12,P?7396558:3752818,1),P||t(0,6,-2,8,3,7,2830421,.6),t(0,5.4,2,7,.6,1,zs),t(0,5.7,3,2,.7,2,mr)})));n(M,w,32,173,.38,.25);for(let[P,B]of[[108,211],[140,214],[172,211],[202,201],[228,184],[248,159],[106,238],[106,266],[106,294],[106,322],[106,350],[106,378],[106,406],[106,434],[106,462],[106,490],[138,303],[166,316],[191,335],[218,348]]){let J=g([11646639,14144711,13092282]),tt=(m()-.5)*.28;l.push([P,B,tt,24,21]),n(P,B,42,30,.35,.4),t(P,1,B,24,2,21,J,2,0,!1,0,tt)}for(let P=0;P<125;P++){let B=17+294*m(),J=20+533*m();if(!(B<124||J<236||J>355&&B<300)){for(let tt=-1;tt<=1;tt++)t(B+tt*2,2,J,1.5,3+5*m(),2,g([kf,Bf,Zd]),0,-tt*.36);P%3===0&&S(B,6,J,g([zs,Vf,mr]),3)}}p(108,145),p(146,262),p(296,345),p(55,557);let T=i(0,0,576,Of/2,()=>{function P(tt,Z,F,at,Mt){Pd(at,(vt,k,I,D)=>t(tt+vt,Z,F,k,I,Mt/Math.cos(.15),D,0,0,!1,.15)),t(tt,Z-Mt*.5*Math.tan(.15)-2,F+Mt/2,at+1,6,3,5400171)}let B=576-w,J=C-8;t(B,151,10,E,8,6,Kn,1);for(let tt of[-1,1]){let Z=B+tt*(E/2-6);t(Z,126,11,6,47,6,Kn,1),t(Z,144,(C+6)/2,6,6,C-6,$n,.7,0,!1,.15),t(Z,125,36,5,6,67,$n,.6,0,!1,-.6)}t(B,139,C-4,E,6,6,Kn,.7),P(B,149,8+J/2,E,J),r(B-E/2+3,137,C-3,E-6,14);for(let[tt,Z]of[[191,119]])t(tt,145,20,Z,6,32,Kn,1),P(tt,149,22,Z,37),r(tt-Z/2,141,34,Z,12);for(let tt of[44,103,273])for(let Z=0;Z<11;Z++){let F=tt+6*Jn(Z*.86),at=13+Z*7;t(F,at,10,4,10,3,5274691),t(F+(Z%2?5:-5),at+3,12,10,6,5,Z%3?4684369:9022553,0,Z%2?.46:-.46)}for(let tt of[72,488])t(tt,103,13,63,4,15,$n),s(tt,105,15,10,zs,!0),o(tt+3,106,21,11)}),b=410,R=58,N=61;n(b-7,R+12,189,163,.6,.5),t(b,42+N/2,R,18,84+N,18,Kn,1),t(b-3,11,R,25,22,23,Kn,1);let A=[],O=(P,B,J,tt)=>{let Z=Math.hypot(P,J),F=B-58;i(b,58+N,R,Math.atan2(-J,P),()=>{t(Z/2,F/2,0,tt,Math.hypot(Z,F)+4,tt,Kn,.6,-Math.atan2(Z,F))})};for(let[P,B,J,tt]of[[-53,110,-7,32],[28,120,-32,31],[47,105,13,28],[-26,129,-26,31],[-40,113,36,35],[13,121,45,34],[5,149,0,43],[-19,139,17,31]]){O(P,B,J,tt*.29);for(let Z=0;Z<19;Z++){let F=Z*2.4,at=Math.sqrt(Z/19),Mt=b+P+tt*at*Jn(F),wt=R+J+tt*at*pr(F)*.78,vt=B+N+17-22*at*at+m()*9,k=20+m()*10,I=17+m()*9,D=at<.52?g([16762329,16766175,16757966]):g([Vf,Gf,16754886,16750008]);t(Mt,vt,wt,k,I,k*.87,D,1),A.push([Mt,vt+I/2,wt,k])}}let V=i(0,0,0,0,()=>{for(let[P,B,J,tt]of A)t(P,B+1,J,tt,4,tt*.87,16186879,1)});for(let P=0;P<54;P++)t(b-7+133*(m()-.5),.65,R+12+117*(m()-.5),4,1,3,Gf);let G=Array.from({length:18},()=>i(0,0,0,0,()=>t(0,0,0,3,1,4,Gf))),X;i(223,0,101,xa,()=>{n(0,0,169,123,.48,.6);for(let P of[-1,1]){for(let B of[-1,1])t(P*56,67,B*21,8,144,9,Kn,.8,0,!1,-B*.31);t(P*56,31,0,10,7,77,$n,1),t(P*56,126,0,13,17,15,$n,1),t(P*56,128,9,8,8,3,mr,0,.785)}t(0,138,0,142,11,13,$n,1);for(let P=-6;P<=6;P++)t(P*11,147,0,15,10,17,P%2?kf:Bf,1),S(P*11,153,1,P%2?zs:Vf,5);r(-60,148,11,120,12),h.swing={edge:i(0,0,0,0,()=>{for(let P=-6;P<=6;P++)t(P*11,157,0,16,6+Math.cos(P),17,16776447,1.5);for(let P of[-1,1])t(P*56,135,0,13,5,17,16776447,1)})},X=i(0,134,0,0,()=>{for(let P of[-1,1]){t(29*P,-47,0,3,96,3,16764027,.4);for(let B of[-7,-85])t(P*29,B,0,6,7,6,zf,1)}t(0,-97,0,81,6,38,$n,1),t(0,-92,0,68,5,36,Vf,2),t(0,-90,0,68,3,34,Gf,1),h.swing.center=i(0,-86,0,0,()=>t(0,0,0,69,6,36,16252415,2))},"swing")},"swing");let U=[];i(44,0,425,0,()=>{t(0,2,0,66,5,216,8935484,2);for(let P of[-1,1]){for(let B=-8;B<=8;B++)t(33*P,4,12.8*B,7,8,12.4,B%2?11842728:13880765,1),t(26*P,7,12.8*B,9,8+m()*5,11,g([Bf,kf,Zd]));for(let B=-2;B<=2;B++)t(B*12,4,P*107,11,8,8,zs,1)}},"water");for(let P=0;P<3;P++)i(44,0,353+72*P,0,()=>{U.push(i(0,5,0,0,()=>{for(let B=-1;B<=1;B++)for(let J=-1;J<=1;J++){let tt=16*B+5*Jn(P*3+J*2)+m()*4-2,Z=21*J+6*pr(B*2+P),F=11+16*m()+5*pr(B+P);if((B+2*J+P+6)%5===0){for(let at=-2;at<=2;at++)t(tt+at*2,9,Z,4,19+7*pr(at),5,at%2?4097634:8629588,0,-at*.36);continue}t(tt,F/2,Z,2,F,2,Bf);for(let at of[-1,1])t(tt+4*at,8,Z,10,4,5,at>0?kf:Zd,.4,at*.6);d.push([44+tt,5+F,353+72*P+Z]),S(tt,F,Z,(B+J+P)%3?[16742289,zs,12165617][P]:16757616,4.4+m()*2)}}))},"water");i(59,0,293,0,()=>{for(let P of[-13,13])for(let B of[-9,9])t(P,12,B,5,24,5,Kn);t(0,24,0,35,5,29,$n,1)},"water");let $=i(59,36,293,0,()=>{t(0,0,0,22,19,16,zf,2),t(0,8,0,23,3,17,9758423,1),t(0,0,15,5,5,19,zf,1,0,!1,-.44),t(0,4,24,9,7,4,mr,1);for(let P of[-1,1])t(10*P,11,0,3,10,3,$n);t(0,16,0,22,3,3,$n),e(0,0,9,5,zs)},"water"),ot=Array.from({length:17},()=>i(0,0,0,0,()=>t(0,0,0,2,3,2,yM,.7,0,!0)));i(398,0,480,-1.83,()=>{for(let P=-3;P<=3;P++)for(let B=-1;B<=1;B++)t(P*22,.7,B*22,21,1.5,21,(P+B)%2?11646633:13945783,1);for(let P=0;P<24;P++)t((P-12)*6,1.2,34+2*Jn(P),5,2.4,4,P%2?9735807:13222309,1);h.bench={edge:i(0,0,0,0,()=>{t(0,73,-23,121,5,8,16186367,1);for(let P of[-1,1])t(P*53,50,1,10,5,48,16186367,1),t(P*48,33,0,25,6,45,16186367,1.5)}),center:i(0,33,0,0,()=>t(0,0,0,72,6,45,16186367,2))},n(0,0,154,72,.54,.6);for(let P of[-1,1]){for(let B of[-1,1])t(53*P,14,17*B,7,28,7,Kn,1);t(53*P,25,0,8,6,48,10772792,1),t(53*P,47,-22,6,47,6,Kn,.8,0,!1,-.105),t(53*P,37,14,5,17,5,Kn,.8),t(53*P,46,1,9,4,47,$n,1)}for(let P=-2;P<=2;P++)t(0,29,P*9,120,4,8.4,P%2?15049573:$n,.8);for(let P=0;P<3;P++)t(0,42+P*12,-21-P*1.3,120,10.5,4,P%2?$n:15049573,.8,0,!1,-.105);for(let P of[-1,1])for(let B of[42,66])t(53*P,B,-18-(B-42)*.11,2.2,2.2,1,mr,.4)},"bench");let ht=Ym({sub:i,b:t,shade:n,star:e,glow:a,lamp:p,bloom:S},l,c),pt=[];i(211,0,451,0,()=>{for(let P of[16741706,16759862,16549495])pt.push(i(0,8,0,0,()=>{t(0,0,0,9,5,19,zs,1),t(0,1,4,9.5,5,7,P,1),t(0,0,-11,5,4,6,P),t(0,0,-15,11,3,4,P);for(let B of[-1,1])t(B*4,2,7,2,2,2,2635352),t(5*B,0,0,5,2,4,P)},"feed"))},"feed");let Ct=Array.from({length:10},()=>i(0,0,0,0,()=>t(0,0,0,3,3,3,mr))),Et=Array.from({length:8},()=>{let P=new zt(new zr(.91,1,24),new fe({color:14023935,transparent:!0,depthWrite:!1}));return P.rotation.x=-Of/2,$.parent.add(P),P}),ct=s1({sub:i,box:t,shade:n,star:e}),xt=null,mt=Array.from({length:3},(P,B)=>i(211+(B-1)*10,4.6,405+B*4,0,()=>{for(let J=-1;J<=1;J++)t(J*4,0,3*Jn(B+J),3,1.8,3,16760930)},"feed")),H=[3,34,74].map((P,B)=>({u:P,dir:B===1?-1:1}));function j(P,B,J){V.visible=B==="snow",G.forEach((Z,F)=>{let at=(F*.397+P*.14)%1;Z.visible=B==="clear"||B==="cloud",Z.position.set(b-6+59*Jn(F*4)+11*Jn(9*at),(112+N)*(1-at)+2*at,R+48*pr(F*4)+19*at),Z.rotation.set(P+F,3*at,F+P)});let tt=Math.max(0,Math.min(.15,P-(xt??P)));xt=P,pt.forEach((Z,F)=>{let at=H[F],Mt=at.u,wt=1.65+.42*F;J>.1&&(at.hungry=!0),at.hungry?(at.u+=Bt.clamp(wt-at.u,-tt*6,tt*6),at.dir=1,!J&&Math.abs(at.u-wt)<.05&&(at.hungry=!1)):(at.u+=tt*at.dir*(1.82+F*.26+.42*Jn(P*.9+F)),(at.u>=85||at.u<=1.7)&&(at.dir=at.u>=85?-1:1)),mt[F].visible=!!at.hungry&&Math.abs(at.u-wt)>.25;let vt=Math.floor(at.u),k=at.u-vt,I=.28*Jn(.57*P+F*2)+.11*(F-1),D=Bi(sn[vt],I),Y=Bi(sn[vt+1],I),st=Bt.lerp(D[0],Y[0],k),L=Bt.lerp(D[1],Y[1],k),q=at.u===Mt?at.dir:Math.sign(at.u-Mt),it=Math.atan2(q*(Y[0]-D[0]),q*(Y[1]-D[1]))+.14*Jn(5*P+F)-Z.rotation.y;Z.rotation.y+=Math.atan2(Jn(it),pr(it))*(tt?1-Math.exp(-tt*7):1),Z.position.set(st-211,6+.42*Jn(P*2+F),L-451)}),Et.forEach((Z,F)=>{let at=(P*.88+F*.34)%1;Z.visible=B==="rain"||J>.2&&F<3,Z.position.set(211+Jn(13*F)*(J?22:45),9,451+(J?-40:0)+pr(9*F)*(J?9:44)),Z.scale.setScalar(2+12*at),Z.material.opacity=.78*(1-at)})}let K=n1({sub:i,box:t},l,c,h,T,d,$);return{umbrella:C1({sub:i,box:t,star:e}),surface:K,snow:ct,spare:_,cradle:X,trim:T,can:$,drops:ot,plants:U,crumbs:Ct,nature:j,streamUpdate:ht}}var{sin:Ee,cos:ro,PI:Ce}=Math,{smootherstep:ue,lerp:oo}=Bt;function I1(i,t,e,n){let{room:s,umbrella:r,surface:o,snow:a,spare:l,cradle:c,trim:h,can:d,drops:u,plants:m,crumbs:g,nature:S,streamUpdate:p}=i.furnish(R1,960,0,0),f=hn(!1),x=new an(f),v={};s.add(f),f.scale.setScalar(1.46);for(let L of f.children)L.isMesh&&L.name!=="Xihe"&&(L.visible=!1);f.getObjectByName("SleepFace").visible=!1;for(let L of f.animations){let q=v[L.name]=x.clipAction(L);q.play(),q.weight=0,q.paused=!0}let M=f.getObjectByName("Tea"),w=M.clone(),E=new W(-705,64.1,799),C=new W;w.visible=!0,w.scale.setScalar(1.46),w.userData.action="gazebo",s.add(w);let y=new zt(new Ae(70,40),new fe({map:t,transparent:!0,depthWrite:!1,color:3687733,opacity:.44}));y.rotation.x=-Ce/2,s.add(y);let _="porch",T=null,b=!1,R=L=>L==="swing"||L==="bench",N=L=>R(L)&&e()==="rain",A=["gazebo","avenue","willows","bench","swing","water","feed","snowman"],O=new zt(new zr(10,14,32),new fe({color:16769396,side:In,transparent:!0,opacity:.95,depthWrite:!1}));O.rotation.x=-Math.PI/2,s.add(O);let V=null;function G(L,q){if(V=[L,q],P==="walk"&&nt==="point"){Sn.here=T.at(B/at.walk),_="here",U("point");return}(P==="sit"||P==="rest"||P==="swing")&&(J=!0),P==="idle"&&X()}function X(){if(!(!V||P!=="idle")&&!(_!=="porch"&&b!==(e()==="rain"))){if(e()==="rain"&&!b){nt="point",Z("open");return}U("point")}}function U(L){nt=L,L==="point"?(T=Fd(Sn[_],V),Sn.point=T.end,V=null):_==="point"||_==="here"?T=Fd(Sn[_],Sn[L],!0):T=A1(_,L),at.walk=Math.max(.22,T.length/92),Z("walk")}let $=null;function ot(L){ht()&&($=L,Z("coat"))}function ht(){return P!=="idle"?!1:_!=="porch"?(U("porch"),!1):b?(Z("close"),!1):!0}function pt(L){_=L,nt="",J=!1,tt=!1,L!=="porch"&&!b&&e()==="rain"?U("porch"):Z("idle")}function Ct(){P!=="idle"||!f.visible||(_!=="porch"&&b!==(e()==="rain")?U("porch"):_==="porch"&&b&&Z("close"))}let Et=i1(s,o),ct=()=>!["rain","snow"].includes(e()),xt=!1,mt=0;function H(){return e()==="snow"?1:Bt.clamp((mt-Date.now())/9e4,0,1)}let j=e(),K=!1,nt="",P="idle",B=0,J=!1,tt=!1;function Z(L){P=L,B=0}function F(L){if(L==="light"){n(!0);return}if(L==="stop"){V=null,J=!0;return}if(!(P!=="idle"||!A.includes(L)||N(L))&&!(_!=="porch"&&b!==(e()==="rain"))&&!(L==="snowman"&&(e()!=="snow"||xt))){if(at.swing=8,J=!1,e()==="rain"&&!b){nt=L,Z("open");return}U(L)}}let at={approach:1.16,sip:4.8,depart:1.16,coat:1.9,open:1.55,close:1.4,brush:1.9,rest:8,roll:3.2,lift:2.2,decorate:3.1,pose:3.8,idle:1/0,walk:2.65,return:2.65,sit:1.1,swing:8,rise:1.1,feed:5.5,take:1,put:1,tend:6.6,retrace:2.6},Mt={approach:"sit",sip:"rise",brush:"sit",rest:"rise",roll:"lift",lift:"decorate",decorate:"pose",swing:"rise",take:"tend",tend:"retrace",retrace:"put"};function wt(){if(P==="coat"){$?.(),$=null,pt("porch");return}if(P==="open"){b=!0,J||e()!=="rain"?Z("close"):U(nt);return}if(P==="close"){let L=!J&&A.includes(nt)&&e()!=="rain";b=!1,L?U(nt):pt("porch");return}if(P==="walk"){if(_=nt,T.retreat||e()==="rain"&&!b&&nt!=="porch"){pt(_);return}if(nt==="porch"||N(nt)||nt==="snowman"&&e()!=="snow"){pt(_);return}if(nt==="gazebo"){Z("approach");return}if(["point","avenue","willows"].includes(nt)){pt(nt);return}nt==="water"&&(tt=ct(),K=e()==="snow",at.tend=K?9:6.6),Z(o.needs(nt)?"brush":{bench:"sit",snowman:"roll",swing:"sit",water:"take",feed:"feed"}[nt]);return}if(P==="rise"&&nt==="gazebo"){Z("depart");return}if(P==="depart"){pt("gazebo");return}if(P==="sit"){Z(nt==="gazebo"?"sip":nt==="bench"?"rest":"swing");return}if(P==="decorate"&&(xt=e()==="snow"),P==="pose"){pt("pose");return}if(P==="tend"&&!tt){pt("flowers");return}if(["rise","feed","put"].includes(P)){pt(nt);return}Z(Mt[P])}function vt(L,q){B+=L;let et=e();if(H()||(xt=!1,mt=0),P==="rest"&&(J||!b&&et==="rain")&&Z("rise"),P==="feed"&&!b&&et==="rain"&&pt("feed"),B>=at[P]&&wt(),V&&X(),O.visible=P==="walk"&&nt==="point"&&f.visible,O.visible){let[Ut,Jt]=Sn.point;O.position.set(Ut,Math.max(12,ki(Ut,Jt)+1,yn(Ut,Jt)+4,Af(Ut)+2),Jt),O.scale.setScalar(1+.14*Ee(q*6))}let it=B/at[P],dt=ue(it,0,1),[lt,_t,St]=Sn[_],Pt=_==="porch"?qn.deck+1:3,Tt="Idle",Wt=0,Q=0,Rt=0,bt=0,It=0,At=0,gt=0,kt=0,Kt=P==="swing";if(P==="walk"){let[Ut,Jt,Se]=T.at(it);lt=Ut,_t=Jt,Tt=T.length?"Walk":"Idle",Pt=_t>=126&&_t<=268?Af(lt)+1:3;let xi=(Xi,qi,Ia)=>Xi+Ia*Math.atan2(Ee(qi-Xi),ro(qi-Xi));St=xi(xi(Sn[_][2],Se,ue(it,0,.14)),Sn[nt][2],ue(it,.82,1))}else if(P==="coat")Tt="Cuddle",St=1.06-1.5*Ee(Ce*it),it>.5&&$&&($(),$=null);else if(P==="open"||P==="close")St=1.06-1.62*Ee(Ce*it),Tt="Cuddle",bt=Ee(Ce*it);else if(P==="brush"){let Ut=nt==="bench",Jt=Ee(Ce*it);St=Ut?1.31:xa+Ce,lt=Ut?338+18*Jt:248-6*Jt,_t=Ut?466+3*Jt:151-12*Jt,Pt=1.1,St+=(Ut?-1:1)*.6*Ee(2*Ce*it),Tt="Idle"}else if(P==="pose"){let Ut=ue(it,0,.38);lt=oo(378,Sn.pose[0],Ut)-17*Ee(Ce*Ut),_t=oo(217,Sn.pose[1],Ut),Pt=2,St=.345-1.12*ue(it,0,.08)+1.95*ue(it,.14,.41),Tt=it<.38?"Walk":"Wave"}else if(nt==="snowman"){let Ut=P==="roll",Jt=P==="lift";lt=Ut?355+23*it:378,_t=Ut?153+64*it:217,Pt=2,St=.345,Jt&&(St+=1.38*(ue(it,0,.22)-ue(it,.35,.8))),Tt=Ut?"Walk":Jt?"Cuddle":"Wave",bt=Jt?ue(it,0,.6):0}else if(nt==="gazebo"&&P!=="idle"){let Ut=P==="approach"||P==="depart",Jt=P==="depart"?1-it:it,Se=Ut?ue(Jt,0,.56):1,xi=Ut?ue(Jt,.55,1):1;Q=Ut?0:P==="sip"?1:P==="sit"?dt:1-dt,lt=-662-62*Se-6*Q,_t=820-28*xi,St=-Ce/2-Ce*ue(xi,0,1),Tt=Ut?"Walk":P==="sip"?"TeaTime":P==="sit"?"SitDown":"StandUp"}else if(nt==="bench")Q=ue(P==="rest"?1:P==="sit"?it:1-it,0,1),Tt=P==="rest"?"Seated":P==="sit"?"SitDown":"StandUp",lt=338+49*Q,_t=466+11*Q,Pt=1.1+30*Q+8*Ee(Ce*Q),St=-1.83;else if(P==="sit"||Kt||P==="rise"){let Ut=Kt?1:P==="sit"?it:1-it;Q=ue(Ut,0,1),St=xa,Tt=Kt?"Seated":P==="sit"?"SitDown":"StandUp",Kt&&(J&&(at.swing=Math.min(at.swing,B+1.05)),Wt=.51*Ee(Ce*B)*ue(B,0,1.35)*ue(at.swing-B,0,1));let Jt=56*(1-Q)+Q*(15*ro(Wt)-88.5*Ee(Wt));lt=223+Ee(xa)*Jt,_t=101+ro(xa)*Jt,Pt=1.1*(1-Q)+Q*(134-88.5*ro(Wt)-15*Ee(Wt))+14*Ee(Ce*Q)}else if(P==="feed")lt=211,_t=344,Pt=3,St=0,Tt="Wave",Rt=ue(it,0,.32)*(1-ue(it,.8,1));else if(nt==="water"){lt=106,Pt=3,St=-Ce/2,At=Math.min(2,Math.floor(3*it));let Ut=3*it%1;if(_t=P==="tend"?293+26*ue(it*3,0,.52)+72*ue(it*3,1,1.52)+72*ue(it*3,2,2.52):P==="retrace"?463-170*it:293,bt=P==="take"?dt:P==="put"?1-dt:1,P==="retrace"&&(St=-Ce/2+.87*(1-ue(it,0,.18))-Ce/2*Ee(Ce*it)**.42),P==="tend"&&(It=ue(Ut,.5,.68)*(1-ue(Ut,.82,1)),St+=.87*ue(it,0,.25)+.49*(Ut<.5?Ee(2*Ce*Ut):0)),!tt&&P==="tend"){_t=293+60*ue(it*3,0,.45)+72*ue(it*3,1,1.45)+72*ue(it*3,2,2.45);let Se=ue(Ut,.32,.52)*(1-ue(Ut,.78,.99));gt=et==="snow"?Se:0,kt=2*ue(Ut,.48,.79)-1,lt=106-8*ue(it,0,.23)-10*Se,St=-Ce/2+.45*kt*gt}Tt=P==="retrace"||P==="tend"&&Ut<.5?"Walk":tt?"Cuddle":"Idle"}for(let[Ut,Jt]of Object.entries(v)){Jt.weight=oo(Jt.weight,+(Ut===Tt),L?1-Math.exp(-L*23):1);let Se=Jt.getClip().duration;Jt.time=Tt==="SitDown"||Tt==="StandUp"?it*(Se-.001):Tt==="Cuddle"?bt*.44*Se:B*(Tt==="Walk"?2.4:1)%Se}x.update(0);let Vt=o.height(lt,_t);Vt&&(P==="sit"||P==="rise"?Pt+=(Vt-.1)*(1-Q):Q||(Pt=Vt+1)),yn(lt,_t)&&(Pt=yn(lt,_t)+1+2*H()),ki(lt,_t)&&(Pt=ki(lt,_t)+1+Q*29);let Xt=performance.now()/1e3;if(Et.walk(lt,_t,et==="snow"&&Tt==="Walk"&&f.visible,Xt),Et.age(Xt),o.petals(K?P:"idle",it,Xt),gt){f.getObjectByName("Spine").rotation.x=.44*gt,f.getObjectByName("Head").rotation.x=.16*gt;for(let Ut of["L","R"]){let Jt=f.getObjectByName("Arm_"+Ut);Jt.rotation.x=-.98*gt,Jt.rotation.z=(.56*kt+(Ut==="L"?.13:-.13))*gt,f.getObjectByName("Elbow_"+Ut).rotation.x=-.25*gt}}if(P==="brush"){let Ut=Ee(Ce*it);f.getObjectByName("Spine").rotation.x=Ut*.49;let Jt=f.getObjectByName("Arm_R");Jt.rotation.x=-1.15*Ut,Jt.rotation.z=.94*Ee(2*Ce*it)}if(f.position.set(lt,Pt,_t),f.rotation.set(Wt,St,0,"YXZ"),a(H()>0,P,it,xt,H()),["roll","lift","decorate"].includes(P)){let Ut=P==="roll",Jt=P==="lift",Se=Ut?.34-.25*it:Jt?.58*(1-ue(it,.12,.5)):0;f.getObjectByName("Spine").rotation.x=Se;for(let xi of["L","R"]){let Xi=f.getObjectByName("Arm_"+xi);Ut?Xi.rotation.x=-.68-.56*it+.08*Ee(it*8*Ce):Jt?Xi.rotation.x=-.35-2.1*ue(it,.1,.55)+.52*ue(it,.78,1):it<.78&&(Xi.rotation.x=-1.6-.6*it+.24*Ee(8*Ce*it))}}if(c.rotation.x=Wt,Q){f.getObjectByName("Hem").rotation.x=-1.04*Q;for(let Ut of["L","R"])f.getObjectByName("Leg_"+Ut).rotation.x=(nt==="bench"?-1.1:-1.24+.12*Wt)*Q,f.getObjectByName("Foot_"+Ut).rotation.x=.7*Q,nt!=="gazebo"&&(f.getObjectByName("Arm_"+Ut).rotation.z=(Ut==="L"?1:-1)*(nt==="bench"?.27:1.32)*Q)}if(w.position.copy(E),w.quaternion.identity(),P==="sip"){let Ut=f.getObjectByName("Hips");Ut.position.y=2.46,Ut.position.z=0;let Jt=Math.min(it,1-it),Se=ue(Jt,.07,.22),xi=ue(Jt,0,.09)*(1-Se);f.getObjectByName("Spine").rotation.x+=xi*.24,C.copy(M.position),C.y-=10.405787-Ut.position.y,C.multiplyScalar(f.scale.x).applyQuaternion(f.quaternion).add(f.position),w.position.lerp(C,Se),w.position.y+=3*Ee(Ce*Se),w.quaternion.copy(f.quaternion).multiply(M.quaternion)}if(bt&&tt)for(let Ut of["L","R"])f.getObjectByName("Arm_"+Ut).rotation.x=-(1.12+.36*It)*bt;P==="feed"&&(f.getObjectByName("Arm_R").rotation.set(-1.12+.48*Ee(6*Ce*it),0,-.24),f.getObjectByName("Elbow_R").rotation.set(-.23,0,0));let on=q%5.1>4.97?"blink":P==="sip"||P==="pose"||P==="decorate"||Kt||Rt>.3||It>.5?"happy":"calm";on!==f.userData.face&&(f.expression(on),f.userData.face=on),y.position.set(lt,ki(lt,_t)?ki(lt,_t)+.2:yn(lt,_t)?Pt-.8:Vt?Vt+.23:_t>=126&&_t<=268?Af(lt)+.2:2.2,_t),y.material.opacity=.46-.27*Q;let un=tt?bt:0;d.position.set(oo(59,lt+Ee(St)*23,un),36+un*(1+9*It),oo(293,_t+ro(St)*23,un)),d.rotation.set((ct()?.22:0)*It,St*un-Ce/2*(1-un),0,"YXZ"),u.forEach((Ut,Jt)=>{let Se=(q*2.2+Jt*.277)%1;Ut.visible=un>0&&It>.22&&ct(),Ut.position.set(lt+Ee(St)*(47+12*Se),38+6*It-10*Se*Se,_t+ro(St)*(47+12*Se)+Ee(Jt*5)*5*Se)}),m.forEach((Ut,Jt)=>Ut.rotation.z=P==="tend"&&At===Jt?(It*.09+gt*.08)*Ee(9*q):0),g.forEach((Ut,Jt)=>{let Se=(B*.92+Jt*.103)%1;Ut.visible=P==="feed"&&it>.1&&it<.92,Ut.position.set(197+Se*(15+Ee(Jt*3.7)*17),34-24*Se+16*Ee(Ce*Se),362+Se*(54+ro(Jt)*9))}),r(f,P==="open"?it:P==="close"?1-it:b?1:0,f.visible&&!Uc(lt,_t)),S(q,et,Rt),p(q,H(),Uc(lt,_t)&&f.visible),D()}let k=[...document.querySelectorAll("[data-yard]")];for(let L of k)L.onclick=()=>F(L.dataset.yard);function I(){document.documentElement.dataset.snowDepth=H().toFixed(2),document.documentElement.dataset.spot=_,document.documentElement.dataset.umbrella=String(b),document.documentElement.dataset.brushed=String(o.cleared),document.documentElement.dataset.tracks=String(Et.count),document.documentElement.dataset.coat=String(!!f.userData.winter),document.documentElement.dataset.yard=P,document.documentElement.dataset.pouring=String(P==="tend"&&B%2.2>1.34&&B%2.2<1.72),document.documentElement.dataset.snowman=String(xt);let L=tt&&ct();document.querySelector("#hint").textContent=nt==="gazebo"&&P!=="walk"?{approach:"\u7ED5\u5230\u4EAD\u91CC\u7684\u8336\u684C\u65C1",sit:"\u5728\u4EAD\u91CC\u5750\u4E0B",sip:"\u6367\u8D77\u70ED\u8336\uFF0C\u542C\u6EAA\u6C34\u6D41\u8FC7",rise:"\u653E\u597D\u676F\u5B50\uFF0C\u8D77\u8EAB",depart:"\u8D70\u56DE\u4EAD\u5B50\u4E2D\u592E"}[P]:{coat:"\u5728\u95E8\u5ECA\u6362\u597D\u5916\u5957",open:"\u4ECE\u95E8\u8FB9\u62FF\u4F1E\uFF0C\u6491\u5F00\u5566",close:"\u6536\u597D\u96E8\u4F1E\uFF0C\u653E\u56DE\u4F1E\u67B6",brush:nt==="bench"?"\u62C2\u53BB\u957F\u6905\u4E0A\u7684\u79EF\u96EA":"\u626B\u6389\u79CB\u5343\u4E0A\u7684\u96EA",rest:"\u5750\u5728\u957F\u6905\u4E0A\u770B\u9526\u9CA4",pose:"\u548C\u96EA\u4EBA\u4E00\u8D77\u6325\u6325\u624B",roll:"\u628A\u5C0F\u96EA\u7403\u6EDA\u6210\u5927\u96EA\u7403",lift:"\u62B1\u8D77\u96EA\u7403\uFF0C\u653E\u5230\u4E0A\u9762",decorate:"\u6234\u597D\u5E3D\u5B50\uFF0C\u7CFB\u4E0A\u56F4\u5DFE",idle:{point:"\u5728\u8FD9\u91CC\u6B47\u4E00\u4F1A\u513F \xB7 \u70B9\u5730\u9762\u7EE7\u7EED\u8D70",gazebo:"\u5728\u4EAD\u5B50\u91CC\u542C\u6D41\u6C34",avenue:"\u6CBF\u7740\u67AB\u6811\u548C\u5782\u67F3\u6563\u6B65",willows:"\u5728\u6EAA\u8FB9\u770B\u5047\u5C71\u53E0\u7011",bench:"\u5728\u957F\u6905\u65C1\u6B47\u4E00\u4F1A\u513F",swing:"\u5728\u79CB\u5343\u65C1\u770B\u770B\u82B1\u6811",feed:"\u5728\u6CB3\u8FB9\u770B\u9526\u9CA4",flowers:"\u5728\u82B1\u5703\u65C1\u770B\u82B1",water:"\u653E\u597D\u6C34\u58F6\uFF0C\u5728\u82B1\u67B6\u65C1\u6B47\u4F1A\u513F",pose:"\u548C\u96EA\u4EBA\u5F85\u4E00\u4F1A\u513F"}[_]||(e()==="rain"?"\u5728\u5C4B\u6A90\u4E0B\u542C\u96E8\uFF0C\u53BB\u770B\u82B1\u6216\u5582\u9C7C\u65F6\u518D\u62FF\u4F1E":e()==="snow"?"\u70B9\u5C0F\u96EA\u5806\uFF0C\u548C\u963F\u6C50\u5806\u4E2A\u96EA\u4EBA":"\u70B9\u5730\u9762\u8D70\u52A8 \xB7 \u70B9\u5BB6\u5177\u4E92\u52A8"),walk:nt==="porch"?"\u8D70\u56DE\u95E8\u5ECA":"\u6CBF\u7740\u5C0F\u8DEF\u8D70\u8FC7\u53BB",sit:nt==="bench"?"\u5728\u6CB3\u8FB9\u5750\u4E0B":"\u5750\u7A33\uFF0C\u6293\u597D\u7EF3\u5B50",swing:J?"\u6162\u6162\u505C\u4E0B\u6765":"\u82B1\u6811\u4E0B\u8361\u79CB\u5343",rise:nt==="bench"?"\u4ECE\u957F\u6905\u4E0A\u8D77\u8EAB":"\u4ECE\u79CB\u5343\u4E0A\u4E0B\u6765",feed:"\u6492\u70B9\u9C7C\u98DF\uFF0C\u9526\u9CA4\u6E38\u8FC7\u6765\u4E86",take:tt?"\u62FF\u8D77\u5C0F\u6C34\u58F6":"\u53BB\u770B\u770B\u82B1\u5703",tend:(K&&e()==="snow"?"\u8F7B\u8F7B\u62E8\u6389\u82B1\u4E0A\u7684\u96EA":L?"\u6D47\u82B1":"\u8D4F\u82B1")+" \xB7 "+Math.min(3,Math.floor(3*B/at.tend)+1)+" / 3",retrace:"\u6CBF\u82B1\u5703\u5F80\u56DE\u8D70",put:tt?"\u628A\u6C34\u58F6\u653E\u56DE\u67B6\u4E0A":"\u770B\u5B8C\u82B1\u5566",return:"\u56DE\u5230\u95E8\u5ECA"}[P];for(let q of k){let et=q.dataset.yard;if(et==="light"){q.textContent=n()?"\u5F00\u706F":"\u5173\u706F";continue}et==="gazebo"&&(q.textContent="\u4EAD\u4E2D\u559D\u8336"),et==="water"&&(q.textContent=ct()?"\u6D47\u82B1":"\u770B\u82B1"),et==="stop"&&(q.textContent=nt==="bench"?"\u8D77\u8EAB":"\u505C\u4E0B\u6765"),q.hidden=et==="stop"?P!=="swing"&&P!=="rest":P!=="idle",et==="snowman"&&(q.hidden=e()!=="snow"||P!=="idle"||xt),R(et)&&(q.title=N(et)?"\u96E8\u5929\u6682\u505C\uFF0C\u7B49\u96E8\u505C\u4E86\u518D\u6765":""),q.disabled=et==="stop"&&J||N(et)}}function D(){o.season(H()>0,P,nt,B/at[P],H())}function Y(){if(j==="snow"&&e()!=="snow"&&(mt=Date.now()+9e4),j=e(),e()==="snow"&&(mt=0),Et.clear(),!ct()&&tt){if(P==="take"){let L=B/at.take;Z("put"),B=(1-L)*at.put}else if(P==="tend"){let L=f.position.z;Z("retrace"),B=at.retrace*Bt.clamp((463-L)/170,0,1)}}if(e()!=="snow"&&["roll","lift","decorate","pose"].includes(P)){let{x:L,z:q}=f.position,et=P==="pose"?"pose":"snowman",[it,dt]=Sn[et];nt=et,T={retreat:!0,length:Math.hypot(it-L,dt-q),at:lt=>[oo(L,it,lt),oo(q,dt,lt),Math.atan2(it-L,dt-q)]},at.walk=Math.max(.1,T.length/92),Z("walk")}if(N(nt)&&!(P==="walk"&&T.retreat)){if(P==="swing"&&(J=!0),P==="brush"&&pt(nt),P==="rest"&&Z("rise"),P==="sit"){let L=B/at.sit;Z("rise"),B=(1-L)*at.rise}if(P==="walk"){let L=T,q=Math.min(1,B/at.walk);T={retreat:!0,length:L.length*q,at(et){let[it,dt,lt]=L.at(q*(1-et));return[it,dt,lt+Ce]}},nt=_,at.walk=Math.max(.1,T.length/92),B=0}}P==="brush"&&e()!=="snow"&&Z("sit"),D()}function st(){Z("idle"),J=!1,nt="",at.swing=8,vt(0,0)}return vt(0,0),{clickWalk:G,get snowDepth(){return H()},clearSight:p.clearSight,changeCoat:ot,get shelter(){return b&&f.visible?f.position:null},home:ht,adjustRain:Ct,weatherChanged:Y,coverView:D,get melting(){return mt>0&&e()!=="snow"},get snowState(){return{built:xt,thawEnd:mt}},restore(L){j=e(),mt=Number(L?.thawEnd)||0,xt=!!L?.built&&H()>0,vt(0,0)},room:s,fish:f,spare:l,trim:h,update:vt,ui:I,action:F,leave:st,show(L){f.visible=y.visible=L},get active(){return P!=="idle"}}}var jd=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e;function ls(i,t,e){let n=[i,t,e],s=[],r=0;function o(c,h,d){n=[c,h,d]}function a(c,h,d=[]){let u=n;s=[],r=0;for(let m of[...d,c]){let g=m[0]-u[0],S=m[1]-u[1],p=Math.hypot(g,S);p>.01&&(s.push({from:u,dx:g,dz:S,len:p,start:r,dir:Math.atan2(g,S)}),r+=p),u=m}return Math.max(.24,r/h)}function l(c,h){if(r<.01)return[n[0],n[1],jd(n[2],h[2],c)];let d=c*r,u=s.find(S=>S.start+S.len>=d)||s.at(-1),m=(d-u.start)/u.len,g=jd(n[2],u.dir,Math.min(1,c*4));return[u.from[0]+u.dx*m,u.from[1]+u.dz*m,jd(g,h[2],Math.max(0,c*4-3))]}return{stand:o,approach:a,sample:l,get at(){return n}}}var _a=Math.PI,gr=Math.sin,Hf=Math.cos,fn=16774620,Wc=16746395,Jd=14373497,Vs=16760641,P1=3512473,Xc=7724497,qc=5541588,Wf=9820922,$d=11441893,L1=3231366,D1=[Wc,Vs,Xc,qc,$d,fn],ao=[[77,63],[90,62],[104,58],[145,34],[162,28],[178,27]];function U1({sub:i,box:t,shade:e,star:n,fairy:s,glow:r}){let o=i(0,0,0,0,()=>{t(168,81,6,325,151,2,11264754);for(let x=0;x<18;x++)t(15+x*18,23,8,17.7,44,3,x%2?11593696:14022378,1);t(168,46,9,321,4,4,fn),s(22,148,14,286,24);for(let[x,v]of[[32,111],[83,131],[203,111],[238,136],[304,94]])n(x,v,11,6,Vs,!0);for(let x=0;x<5;x++){let v=65-x*8;for(let M=0;M<21;M++){let w=(M+.5)*_a/21;t(126+v*Hf(w),65+v*gr(w),10,8.4,2*v*gr(_a/42)+1,4,[Wc,Vs,fn,Xc,$d][x],0,w)}}for(let[x,v]of[[64,65],[185,67],[264,110],[40,89]])t(x,v,14,54,13,6,fn,3),t(x-7,v+8,14,22,14,6,fn,3),t(x+8,v+6,14,15,10,6,fn,2);n(125,79,13,14,Vs,!0),r(125,79,16,16759891,38)}),a=i(0,0,288,_a/2,()=>{s(15,147,10,175,14);for(let x=0;x<5;x++){let v=32+x*34,M=76+15*gr(x*4);t(v,M,8,29,35,5,fn,1),t(v,M,11,25,31,2,D1[x]),n(v,M,13,8,fn)}});for(let x=0;x<7;x++)for(let v=0;v<6;v++){let M=24+48*x,w=24+48*v;t(M,1,w,47.5,1.9,47.5,[16770496,16772832,16503758,16770779][(x*3+v)%4],.7)}i(0,0,0,0,()=>{e(221,57,240,100,.38,2.1);for(let x=0;x<8;x++){let v=7.5*(x+1),M=135+14*x;t(M,v/2+1,56,14,v,59,[Jd,15636038,P1,qc][x%4],1),t(M,v+1.5,56,14.6,3,61,[Wc,Vs,Xc,Wf][x%4],1),t(M,v-2,86,7,2,1,fn)}t(269,31,56,60,60,59,$d,2),t(269,61,55,62,4,62,fn,1);for(let x=0;x<6;x++){let v=127+x*23;t(v,17+x*6.15,24,5,32+x*12.3,5,fn,1)}t(184,66,24,139,6,7,Jd,1,.49);for(let[x,v,M]of[[235,23,98],[303,23,115],[304,84,84]]){t(x,M/2,v,17,M,17,16756668,2),t(x,M-5,v,21,8,21,fn,1);for(let w=0;w<5;w++)t(x,M+w*5,v,26-w*5,5,26-w*5,w%2?qc:Wf,1);t(x,M+28,v,2,14,2,fn),t(x+6,M+32,v,11,7,2,Vs),n(x,M-23,v+9,6,fn)}for(let x=1;x<ao.length;x++){let[v,M]=ao[x-1],[w,E]=ao[x],C=(v+w)/2,y=(M+E)/2,_=Math.hypot(w-v,E-M),T=Math.atan2(M-E,w-v);t(267,y-2,C,57,5,_+1,Vs,1,0,!1,T);for(let b of[-1,1])t(267+b*29,y+4,C,7,16,_+3,Wc,1.5,0,!1,T),t(267+b*29,y+12,C,7,3,_+3,fn,1,0,!1,T),t(267+b*21,y+.61,C,2,.45,_+.6,fn,0,0,!1,T)}},"slide");let l=i(234,0,201,0,()=>{e(0,0,206,155,.4,2.13),t(0,6,0,169,8,134,P1,3);for(let x of[-1,1])t(79*x,19,0,14,31,134,qc,3),t(79*x,34,0,15,7,135,Wf,2);for(let[x,v,M]of[[0,61,151],[-31,-61,89],[69,-61,12]])t(x,19,v,M,30,14,qc,2),t(x,34,v,M,7,15,Wf,2);for(let x=0;x<9;x++)n(-68+x*17,19,69,x%2?4:6,x%2?fn:Vs);for(let x of[-1,1])for(let v of[-1,1])t(79*x,24,v*61,17,34,17,Xc,3),t(79*x,41,v*61,19,6,19,fn,2)},"pool"),c=[];for(let x=0;x<8;x++)for(let v=0;v<11;v++){let M=-65+12.8*v+x%2*3,w=-46+x*13;M>1&&w<-23||(c.push([M,19+3*gr(v*17+x*3),w]),(v+2*x)%3!==1&&c.push([M+2,29+2*Hf(v*3+x*8),w+4]))}let h=new Ni(new mc(1,1),new me({roughness:.55,flatShading:!0}),c.length);h.frustumCulled=!1,l.add(h),c.forEach((x,v)=>h.setColorAt(v,new te(D1[(v*19+Math.floor(v/7))%6])));let d=new Fe;function u(x,v,M,w){c.forEach(([E,C,y],_)=>{let T=E+234-x,b=y+201-v,R=Math.hypot(T,b)||1,N=Math.max(0,1-R/55)*M;d.position.set(Bt.clamp(E+T/R*25*N,-66,66),C+N*(18+13*gr(8*w+_)),Bt.clamp(y+b/R*25*N,-47,47)),d.scale.setScalar(6.85+.45*gr(_)),d.updateMatrix(),h.setMatrixAt(_,d.matrix)}),h.instanceMatrix.needsUpdate=!0}u(0,0,0,0);let m=i(74,0,206,0,()=>{e(0,0,142,142,.4,2.16);for(let x=0;x<24;x++){let v=x*_a/12,M=gr(v)*54,w=Hf(v)*54;t(M,23,w,15,14,13,x%2?Wc:Jd,2,0,!1,0,v),t(M,31,w,15,5,14,x%3?16755641:fn,1,0,!1,0,v),x%3===0&&(t(M,11,w,7,18,7,L1,1),t(M,4,w,10,4,10,Xc,1))}},"bounce"),g=new oc(49,48);g.rotateX(-_a/2);let S=new zt(g,new me({color:L1,side:In}));m.add(S),S.position.y=28;let p=i(74,28.5,206,0,()=>{for(let x=0;x<5;x++){let v=x*2*_a/5;t(7*gr(v),0,7*Hf(v),9,.9,16,Vs,0,0,!1,0,v)}},"bounce");function f(x){g.attributes.position.setY(0,-x),g.attributes.position.needsUpdate=!0,g.computeVertexNormals(),p.position.y=28.5-x*.65}return{spring:f,scatter:u,cut(x,v){o.visible=x,a.visible=v}}}var Si=Bt.smootherstep,N1=Bt.lerp,zi=Math.PI;function F1(i,t,e){let{room:n,cut:s,scatter:r,spring:o}=i.furnish(U1,624,288,0),a=hn(!1),l=new an(a),c={};n.add(a),a.scale.setScalar(1.46);for(let X of a.children)X.isMesh&&X.name!=="Xihe"&&(X.visible=!1);a.getObjectByName("SleepFace").visible=!1;for(let X of a.animations){let U=c[X.name]=l.clipAction(X);U.play(),U.weight=0,U.paused=!0}let h=new zt(new Ae(68,40),new fe({map:t,transparent:!0,depthWrite:!1,color:4727866,opacity:.42}));h.rotation.x=-zi/2,n.add(h);let d=["L","R"].map(X=>{let U=a.getObjectByName("Foot_"+X),$=new ie;U.add($);function ot(ht,pt,Ct,Et,ct,xt){let mt=new zt(new xe(ht,pt,Ct),new me({color:xt}));mt.position.set(0,Et,ct),$.add(mt)}return ot(4.5,3.2,6.8,-1.18,.7,16774894),ot(4.6,.72,2,-2.47,2.5,8703177),ot(4.6,.72,1.6,-2.47,-1.6,8703177),$.visible=!1,$}),u=new zt(new xe(28,1.2,18),new me({color:16765345}));u.position.set(70,2.6,118),n.add(u);let m=[],g=0,S=-1/0,p=!1,f={slide:["approach","off","run","stairs","sit","slide","splash","float","out","on"],pool:["approach","off","run","jump","splash","float","out","on"],bounce:["approach","off","run","mount","bounce","land","on"]},x={approach:[1,"\u8D70\u5230\u6362\u978B\u57AB\u65C1"],off:[1.7,"\u8131\u4E0B\u62D6\u978B\uFF0C\u7A7F\u9632\u6ED1\u889C"],on:[1.7,"\u6362\u56DE\u62D6\u978B"],rest:[5,"\u5750\u4E0B\u6765\u6B47\u4E00\u6B47"],idle:[1/0,"\u70B9\u6ED1\u68AF\u3001\u6D77\u6D0B\u7403\u6C60\u6216\u8E66\u5E8A\uFF0C\u548C\u963F\u6C50\u4E00\u8D77\u73A9"],stairs:[3.5,"\u6CBF\u5F69\u8679\u53F0\u9636\u8D70\u4E0A\u53BB"],sit:[1,"\u8F6C\u8FC7\u8EAB\uFF0C\u5750\u7A33\u5566"],slide:[1.35,"\u6ED1\u5411\u6D77\u6D0B\u7403\u6C60"],run:[.8,"\u51C6\u5907\u597D\u5566"],jump:[1.05,"\u8DF3\u8FDB\u6D77\u6D0B\u7403\u6C60"],splash:[1.15,"\u6251\u901A\uFF01\u5C0F\u7403\u5F39\u5F00\u4E86"],float:[3.5,"\u5728\u5F69\u7403\u91CC\u6253\u4E2A\u6EDA"],out:[1.2,"\u4ECE\u7403\u6C60\u91CC\u8DF3\u51FA\u6765"],mount:[.95,"\u8DF3\u4E0A\u8E66\u5E8A"],bounce:[5,"\u8D8A\u8DF3\u8D8A\u9AD8"],land:[1,"\u8F7B\u8F7B\u843D\u5730"]},v=ls(96,78,-.4),M=[96,78,1.65],w=[102,121,.14],E="",C="idle",y=0,_=0,T=!1,b=!1,R=0;function N(X){if(X==="light"){e(!0);return}if(C!=="idle"){X==="stop"&&(T=!0);return}f[X]&&(x.approach[0]=v.approach([102,121,-1.66],75),E=X,_=0,y=0,T=!1,C=f[X][0])}function A(){if(C==="approach"&&(v.stand(102,121,-1.66),x.run[0]=v.approach(E==="slide"?M:w,75)),C==="on"&&p&&!T){C="rest",p=!1,y=0;return}C=f[E][++_]||"idle",y=0,C==="idle"&&(v.stand(102,121,-2.96),E="",T=!1)}function O(X,U){C==="on"&&y===0&&(g=U-S<70?g+1:1,S=U,p=g>=3,p&&(g=0)),C==="rest"&&T&&(y=5),y+=X,(y>=x[C][0]||T&&C==="float")&&A();let $=y/x[C][0],ot=Si($,0,1),ht=E==="slide",pt=96,Ct=3,Et=78,ct=-.4,xt="Idle",mt=0,H=0,j=0,K=0,nt=0,P=Z=>4*Z*(1-Z);C==="idle"&&([pt,Et,ct]=v.at);let B=C==="off"||C==="on",J=!["idle","approach","rest","off","on"].includes(C);for(let[Z,F]of(a.userData.slippers||[]).entries()){if(!m[Z]){let Mt=m[Z]=F.clone();Mt.scale.setScalar(1.46),Mt.position.set(64+12*Z,7.6,118),Mt.rotation.y=1.57,n.add(Mt)}let at=J||B&&(C==="off"?$:1-$)>(Z?.75:.25);d[Z].visible=m[Z].visible=at,F.visible=!at}switch(C){case"approach":xt="Walk",[pt,Et,ct]=v.sample(ot,[102,121,-1.66]);break;case"off":case"on":pt=102,Et=121,ct=C==="off"?-1.66:-2.96+1.3*ot;break;case"rest":pt=102,Et=121,ct=-1.66,xt=$<.22?"SitDown":$>.78?"StandUp":"Seated";break;case"stairs":{xt="Walk",pt=96+171*(Si($,0,.13)*.065+Math.max(0,Math.min(.87,$-.065))+.065*Si($,.87,1)),Et=78-22*Si($,0,.21);let F=Bt.clamp((pt-121)/14,0,8);Ct=3+7.5*(Math.floor(F)+Si(F%1,0,.78)),ct=1.65+.4*Si($,0,.14)-.48*Si($,.14,.28)-1.57*Si($,.86,1);break}case"sit":pt=267,Et=56+14*ot,Ct=63+2*ot,ct=0,xt="SitDown";break;case"slide":{xt="Seated",pt=267,Et=70+140*$**1.65,ct=0;let Z=ao.findIndex(F=>F[0]>=Et);if(Z<0)Ct=29-16*((Et-178)/32)**2;else if(Z===0)Ct=65;else{let[F,at]=ao[Z-1],[Mt,wt]=ao[Z];Ct=2+N1(at,wt,(Et-F)/(Mt-F))}nt=-.17*Math.sin(zi*$),H=.85*Math.sin(zi*$),mt=Si(Et,176,207);break}case"run":{xt="Walk",[pt,Et,ct]=v.sample(ot,ht?M:w);break}case"jump":case"mount":{let Z=C==="jump";pt=102+(Z?101:-28)*$,Et=121+(Z?87:85)*$,Ct=3+(Z?10:26)*$+P($)*(Z?62:47),ct=Z?.14+.72*ot:-.35,H=P($),mt=Z?Si($,.78,1):0;break}case"splash":pt=ht?267-55*ot:203+9*ot,Et=ht?210+5*ot:208+7*ot,xt="Seated",Ct=13-7*Math.sin(zi*$)+3*ot,mt=1-.62*ot,ct=(ht?0:.86)*(1-ot)-.42*ot,H=Math.sin(zi*$);break;case"float":Et=215,xt="Seated",j=1.15*Math.sin(zi*2*$)*Math.sin(zi*$)**.5,pt=212+18*Math.sin(j),Ct=16+12*(1-Math.cos(j)),mt=.38+.42*Math.sin(zi*$),H=.44+.4*Math.sin(zi*$);break;case"out":pt=212-110*$,Et=215-94*$,Ct=16-13*$+P($)*63,ct=-.4-2.56*ot,mt=.38*(1-Si($,0,.28)),H=P($);break;case"bounce":{let Z=Math.floor(y),F=y-Z;if(T&&F<X&&Z>0)return A(),O(0,U);let at=Math.max(0,(F-.22)/.78);pt=74,Et=206,ct=-.35,K=F<.22?9*Math.sin(zi*F/.22):0,Ct=29-K+[44,61,78,69,51][Z]*P(at),H=P(at),nt=K*.025,j=.11*Math.sin(Z*2)*H;break}case"land":pt=74+28*$,Et=206-85*$,Ct=29-26*$+P($)*42,ct=-.35-2.61*ot,H=P($);break}for(let[Z,F]of Object.entries(c))F.weight=N1(F.weight,+(Z===xt),X?1-Math.exp(-X*19):1),F.time=C==="rest"&&xt!=="Seated"?($<.22?$:$-.78)/.22*(F.getClip().duration-.001):xt==="SitDown"?$*(F.getClip().duration-.001):y*(xt==="Walk"?2:1)%F.getClip().duration;if(l.update(0),B){let Z=Math.sin(2*zi*$)**2,F=(C==="off"?$:1-$)<.5?"L":"R";a.getObjectByName("Spine").rotation.x=.36*Z,a.getObjectByName("Leg_"+F).rotation.x=-.58*Z}if(C==="bounce")for(let Z of["L","R"]){let F=.48*H+.038*K;a.getObjectByName("Leg_"+Z).rotation.x=-F,a.getObjectByName("Foot_"+Z).rotation.x=F*.7}a.position.set(pt,Ct,Et),a.rotation.set(nt,ct,j,"YXZ");for(let Z of["L","R"]){let F=a.getObjectByName("Arm_"+Z);(H||F.userData.lifted)&&(F.rotation.z=(Z==="L"?1:-1)*(.035+1.68*H)),F.userData.lifted=H>0}let tt=C==="splash"||U%5>4.9?"blink":H>.2||C==="float"?"happy":"calm";tt!==a.userData.face&&(a.expression(tt),a.userData.face=tt),h.position.set(pt,2.12,Et),h.material.opacity=.42*(1-Si(Ct,3,55)),R!==K&&(o(K),R=K),(mt||b)&&r(pt,Et,mt,U),b=mt>0}let V=[...document.querySelectorAll("[data-play]")];for(let X of V)X.onclick=()=>N(X.dataset.play);function G(){document.documentElement.dataset.socks=String(d.some(X=>X.visible)),document.documentElement.dataset.air=String(Math.round(a.position.y)),document.documentElement.dataset.play=C,document.querySelector("#hint").textContent=T?"\u73A9\u5B8C\u8FD9\u6B21\u5C31\u56DE\u6765":x[C][1]+(C==="bounce"?" \xB7 "+(Math.floor(y)+1)+" / 5":"");for(let X of V){let U=X.dataset.play;if(U==="light"){X.textContent=e()?"\u5F00\u706F":"\u5173\u706F";continue}X.hidden=U==="stop"?C==="idle":C!=="idle",U==="stop"&&(X.disabled=T||!["bounce","float","run","stairs","sit","jump","slide","mount","splash"].includes(C))}}return O(0,0),{enter:v.stand,room:n,fish:a,cut:s,update:O,ui:G,action:N,show(X){a.visible=h.visible=X},leave(){C="idle",E="",T=!1,y=0,O(0,0)},get active(){return C!=="idle"}}}function O1({sub:i,box:t,shade:e,pot:n,star:s,fairy:r,vine:o,glow:a}){let p=i(0,0,288,Math.PI/2,()=>{for(let w=0;w<15;w++)t(6+w*10,72,7,9.7,143,3,w%2?16766106:16767655,.4);t(76,142,10,149,5,7,11955010),r(9,141,18,134,14),t(81,116,16,125,4,21,15247206,1);for(let w of[29,132])t(w,109,12,4,11,9,11955010);n(31,118,17,9,16773582),o(23,118,26,8);for(let w=0;w<3;w++)t(105,121+w*5,16,25-w,5,15,[16746112,16773582,4298894][w],1);t(62,126,16,25,16,15,11958352,2),t(62,132,16,26,3,16,16773582),t(62,126,24,7,4,1,16759623),t(81,99,11,118,7,5,11955010,1);for(let w of[34,64,94,124])t(w,98,16,3,4,10,15247206),t(w,100,21,5,6,4,16759623,1);for(let w of[-1,1])t(34+w*5,85,20,2,26,2,11955010,0,w*.38);t(34,66,20,27,21,11,4298894,2),t(34,70,26,28,12,3,8900289,1),s(34,65,28,4,16759623);for(let w of[-1,1]){t(64+w*4,79+w*5,20+w,8,41,4,16746112,1);for(let E of[62,66])t(64+w*4,E+w*5,22.2+w,8,2,1,16773582)}});i(0,0,288,Math.PI/2,()=>{e(109,25,97,57);for(let w of[78,140])for(let E of[13,39])t(w,12,E,5,24,5,11955010,1);t(109,7,26,65,3,30,15247206),t(109,21,26,73,5,38,11955010,1),t(109,24,26,74,3,39,15247206,1),t(109,28,26,71,6,37,4298894,2),t(109,30,26,71,5,37,8900289,2);for(let w of[81,137])t(w,30,26,3,5.3,37.5,16773582,1)},"shoes");let f=[!0,!1].map(w=>[0,1].map(E=>i(35,9,179,Math.PI/2,()=>{{let C=E?-6:6;t(C,1,0,9,2,14,w?4298894:7618615,1),t(C,3,w?3:0,9,4,w?8:13,w?8900289:11692867,1),t(C,5,w?3:-2,8,w?1:5,w?2:7,w?16773582:8602933,1),t(C,5.8,w?4:2,3,1,2,16759623)}},"shoes"))),x=i(144,0,0,-Math.PI/2,()=>{t(167,106,8,69,50,5,11955010,1),t(167,106,11,65,46,2,16773582),t(167,106,12.3,58,39,1,9819630),t(182,116,13,10,10,1,16759623,1);for(let w=0;w<14;w++){let E=10+8*Math.sin(w*.44)**2;t(141+w*4,87+E/2,13,4.1,E,1,4298894),t(141+w*4,91,14,4.1,8,1,8900289)}t(158,116,14,14,3,1,16773582),t(161,119,14,6,3,1,16773582)});i(144,0,41,-Math.PI/2,()=>{e(165,20,121,47),t(165,27,19,104,49,26,11955010,1);for(let w of[131,165,199]){t(w,27,33,32,44,3,16773582,1);for(let E=0;E<5;E++)t(w-10+E*5,35,35,2,14,1,15649176);t(w,23,36,5,4,4,16759623,1)}t(165,53,20,110,5,32,15247206,1),n(127,56,20,10,4298894,!0),t(164,58,21,29,4,15,11955010,1);for(let w=0;w<3;w++)t(164,61+w*2,22,21,2,11,w===1?16746112:16773582,.3,0,!1,0,w*.17);t(202,58,20,16,5,15,11955010,1),t(202,68,20,13,16,13,16767880,2,0,!0),t(202,77,20,14,3,14,4298894,1),a(202,68,26,16759623,36)},"shoes").scale.set(.88,.76,1),i(121,0,249,0,()=>{e(0,0,39,39),t(0,16,0,24,31,24,4298894,2),t(0,30,0,26,4,26,16773582,1);for(let w of[-1,1])t(w*5,41,0,8,25,10,w>0?16746112:16759623,1,-w*.14),t(w*6,63,0,3,22,3,11955010),t(w*9,74,0,9,3,3,11955010,1),t(w*13,71,0,3,7,3,11955010,1)});let M=i(72,0,288,Math.PI,()=>{t(0,145,12,48,8,7,11955010,1),t(0,144,16,43,5,4,16768917,1,0,!0),s(0,145,19,7,16759623),a(0,144,22,16759623,42)});t(76,1,175,54,1.8,170,4298894,1),t(76,2,175,50,1,166,8900289);for(let w=0;w<10;w++)for(let E of[55,97])t(E,2.6,102+w*16,4,.4,4,16773582,0,0,!1,0,.785);for(let w of[105,241])for(let E=-2;E<=2;E++)t(76+7*E,2.6,w,4,.5,4,16773582,0,0,!1,0,.785);return{pairs:f,cut(w,E,C){p.visible=w,x.visible=E,M.visible=C}}}function B1(i,t,e,n){let{room:s,pairs:r,cut:o}=i.furnish(O1,480,288,0),a=hn(!1),l=new an(a),c={};s.add(a),a.scale.setScalar(1.46);for(let b of a.children)b.isMesh&&b.name!=="Xihe"&&(b.visible=!1);a.getObjectByName("SleepFace").visible=!1;for(let b of a.animations){let R=c[b.name]=l.clipAction(b);R.play(),R.weight=0,R.paused=!0}let h=new zt(new Ae(63,40),new fe({map:t,transparent:!0,depthWrite:!1,color:4665402,opacity:.5}));h.rotation.x=-Math.PI/2,s.add(h);let d=fa(a),u=e.map(fa),m=a.userData.slippers.map(b=>{let R=b.clone();return b.parent.add(R),R.children.forEach((N,A)=>{N.material=N.material.clone(),(A===0||A===2)&&N.material.color.setHex(A===0?7618615:11692867)}),R.children[2].scale.z=1.55,R.children[2].position.z=1,R}),g=ls(75,108,1.73),S=[61,179,1.75],p=!0,f="idle",x=0,v=["idle","walk","sit","swap","rise"],M=[1/0,1.55,1.1,2.6,1.1],w=Bt.smootherstep;function E(b){b==="light"?n(!0):b==="shoes"&&f==="idle"&&(M[1]=g.approach(S,72),f="walk",x=0)}function C(b,R){x+=b;let N=v.indexOf(f);x>=M[N]&&(f==="walk"&&g.stand(...S),f==="swap"&&(p=!p),x=0,N=(N+1)%v.length,f=v[N]);let A=x/M[N],O=N===1,V=N===2?A:N===3?1:N===4?1-A:0,G=O?"Walk":["Idle","Walk","SitDown","Seated","StandUp"][N];for(let[Ct,Et]of Object.entries(c))Et.weight=Bt.lerp(Et.weight,+(Ct===G),b?1-Math.exp(-b*24):1),Et.time=N===2||N===4?A*(Et.getClip().duration-1e-4):R*(O?1.65:1)%Et.getClip().duration;l.update(0);let X=w(V,0,1),[U,$,ot]=O?g.sample(w(A,0,1),S):g.at;a.position.set(U-18*X,3.2+27*X+6*Math.sin(X*Math.PI),$),a.rotation.y=ot,h.position.set(a.position.x,2.95,a.position.z),h.material.opacity=.5*(1-X);let ht=N===3?"happy":R%5>4.87?"blink":"calm";a.userData.face!==ht&&(a.expression(ht),a.userData.face=ht);let pt=p?3:0;if(X){a.getObjectByName("Hem").rotation.x=-1.05*X;for(let Ct of["L","R"])a.getObjectByName("Leg_"+Ct).rotation.x=-1.12*X,a.getObjectByName("Foot_"+Ct).rotation.x=.65*X}if(N===3){let Ct=Math.sin(Math.PI*(A*2%1))**2,Et=A<.5?"L":"R";a.getObjectByName("Spine").rotation.x=Ct*.25,a.getObjectByName("Leg_"+Et).rotation.x-=Ct*.32,a.getObjectByName("Arm_"+Et).rotation.x=-Ct*.85,A>.25&&(pt^=1),A>.75&&(pt^=2)}d(3),m.forEach((Ct,Et)=>{Ct.visible=!(pt&1<<Et),a.userData.slippers[Et].visible=!Ct.visible}),document.documentElement.dataset.streetShoes=String(pt===0),r.forEach((Ct,Et)=>Ct.forEach((ct,xt)=>ct.visible=+!!(pt&1<<xt)===Et))}let y=document.querySelector("[data-entry=shoes]"),_=document.querySelector("[data-entry=light]");y.onclick=()=>E("shoes"),_.onclick=()=>E("light");function T(){document.documentElement.dataset.entry=f,document.documentElement.dataset.slippers=String(p),y.textContent=p?"\u8BD5\u7A7F\u7384\u5173\u978B":"\u6362\u62D6\u978B",y.disabled=f!=="idle",_.textContent=n()?"\u5F00\u706F":"\u5173\u706F",document.querySelector("#hint").textContent=[p?"\u5C4B\u91CC\u7A7F\u62D6\u978B \xB7 \u9662\u95E8\u53E6\u5907\u9662\u978B":"\u7384\u5173\u978B\u53EA\u5728\u95E8\u53E3\u8BD5\u7A7F \xB7 \u56DE\u5C4B\u6362\u56DE\u62D6\u978B","\u8D70\u5230\u6362\u978B\u51F3\u65C1","\u5750\u5230\u8F6F\u57AB\u4E0A","\u4E00\u53EA\u811A\uFF0C\u518D\u6362\u53E6\u4E00\u53EA","\u7A7F\u597D\u4E86\uFF0C\u7AD9\u8D77\u6765"][v.indexOf(f)]}return C(0,0),{enter:g.stand,room:s,fish:a,cut:o,update:C,action:E,ui:T,show(b){a.visible=h.visible=b},attach(b){u.push(fa(b))},leave(){f="idle",x=0,C(0,0)},resync(){u.forEach(b=>b(3)),C(0,0)},get indoor(){return p},get active(){return f!=="idle"}}}var k1={crown({loft:i,box:t}){i([[65,17,15,-1],[63,24,20,-1],[59,27,23,-1],[55,26,22,-1]],14284530,16776179,7392969,.22),i([[59,27.6,24,0],[55.2,27.8,24,0]],16776179,16776179,14284530,.17),i([[56.5,27.9,24.1],[55.9,28,24.2]],7392969,14284530,14284530,.17);for(let e of[-1,1])t(5*e,62.2,9,11,4,5,16776179,e*14),t(12*e,59,0,5,7,8,16776179,e*12),t(12.3*e,59,4.2,3.6,4.7,.7,7392969,e*12),t(12.3*e,59,4.7,2.4,3.2,.6,16776179,e*12);t(0,61,11,5,4.7,4,16764768),t(0,60.5,13.5,2.6,1,1.3,16750921);for(let e of[-1.3,1.3])t(e,61.7,13,.55,.75,.5,5325654)},body({part:i,loft:t,box:e}){i("Dress",0,26,0),e(0,38,0,7,5,7,16768975),t([[36,12,9],[32,14,10],[23,15,11],[13,18,14],[8,18,14]],16776179,14284530,14284530),t([[36.5,13.5,10],[33,15,11]],14284530,16776179,7392969),t([[34.6,15,11.1],[33.9,15.1,11.2]],7392969,14284530,14284530);for(let n of[9,10.7])t([[n+.7,18.3,14.4],[n,18.3,14.4]],7392969,16776179,14284530);e(3,22,6.36,1.2,20,1.32,14284530,-5),e(4,32,5.94,3.2,3.2,1.3,4562601,45),e(4,32,6.7,1.8,1.8,.6,16764265,45);for(let n of[-1,1])i(n>0?"Arm_L":"Arm_R",n*7,35,0),e(n*8.4,32.5,0,4.5,7.4,4.7,16768975,n*14),e(n*7.85,34.4,0,5.1,4.2,5.6,16776179,n*14),e(n*8.34,32.6,0,5.2,.8,5.7,7392969,n*14),e(n*8.6,31.9,0,5.15,.7,5.65,14284530,n*14),e(n*10.27,25.2,0,3.95,8.5,4.1,16768975,n*14),e(n*9.3,22.3,1.35,1.8,2.4,2.6,16768975,n*14),i(n>0?"Leg_L":"Leg_R",n*3,13,0),e(n*3,8,0,4.2,13,4.3,16768975),e(n*3,2.5,0,4.25,2,4.4,16768975),e(n*3,1.5,0,4.3,2.4,4.5,16768975),e(n*3,1,.96,4.35,2.9,6.25,16768975)}};function z1({sub:i,box:t,shade:e,pot:n,star:s,vine:r,fairy:o,glow:a}){let S=(A,O,V,G,X)=>{t(A,O+X/2,V,6,X,6,G,1),t(A,O+X+1,V,3,3,3,14916165),t(A+1,O+X+3,V,5,1,2,16775401),t(A,O+X*.48,V+3,4,4,.4,16775401)};function p(A){t(A/2,39,9,A,78,1.4,7910072);for(let O=0;O<4;O++)for(let V=0;V<A/16;V++)t(8+V*16,10+O*19,10,15.4,18.4,1.3,[11922399,14285294,13234415][(V*7+O*5)%3],.55);t(A/2,78,10,A,3,3,16775401),t(A/2,75,11,A,1,1,14916165)}let f=i(0,0,0,0,()=>{p(192),o(13,151,12,166,18),t(96,98,13,129,4,16,12153934,1);for(let A of[44,148])t(A,91,10,5,11,8,12153934,1);n(45,100,14,9,16775401,!0),r(150,101,20,7),n(147,100,13,8,16762247),S(66,100,12,16750491,12),S(75,100,13,6867658,16);for(let A=0;A<3;A++)t(115,103+A*6,13,30-A,6,13,[16775401,16750491,16775401][A],2);s(95,119,9,10,16763493,!0),a(95,119,13,16759636,39)}),x=i(0,0,288,Math.PI/2,()=>{p(288),t(121,96,15,73,3,3,14916165,1);for(let A of[87,155])t(A,96,11,4,5,11,12153934);for(let A=0;A<2;A++){let O=105+A*32;t(O,73,17,26,50,5,A?16750491:16775401,1);for(let V of[53,57])t(O,V,19.6,26,1.7,.6,A?16775401:6867658);s(O,68,20,5,14916165)}}),v=i(192,0,0,-Math.PI/2,()=>{p(288),i(21,0,0,0,()=>{t(184,107,9,62,63,6,12153934,3),t(184,107,12,57,58,3,16775401,1),t(184,107,14,53,54,2,9751006);for(let A of[169,177])t(A,117,15.5,3,23,1,14022399,0,-.55);t(184,143,14,48,4,8,14916165),t(184,141,15,44,3,6,16775401,1,0,!0)})});i(192,0,20,-Math.PI/2,()=>{e(185,28,106,57),t(185,25,26,88,48,37,12153934,2);for(let A of[164,206])t(A,26,45,40,40,3,6867658,1),t(A,26,47,34,34,1,9100500),t(A<185?178:192,32,49,4,4,4,14916165,1);t(185,50,27,95,5,48,16768954,1),t(185,56,33,46,8,26,16775401,3),t(185,60,33,39,1,19,10279645,1),t(185,61,17,4,17,4,14916165),t(185,70,22,4,4,13,14916165),S(150,53,31,16750491,12),n(218,53,29,8,16775401,!0)}),n(23,1,38,13,16750491,!0),e(96,57,172,102),i(96,0,57,0,()=>{for(let A of[-55,55])for(let O of[-28,28])t(A,6,O,9,12,9,14916165,2);t(0,11,0,128,8,72,16775401,3);for(let A of[-1,1])t(0,26,A*36,132,32,8,6867658,3),t(A*63,26,0,8,32,74,6867658,3),t(0,43,A*36,139,6,10,16775401,2),t(A*64,43,0,11,6,69,16775401,2),t(0,37,A*40,128,2,1,16775401),t(A*67,37,0,1,2,72,16775401),t(A*14,24,40.5,3,3,1,16775401,0,.78);s(0,24,41,8,16767606),t(-42,55,-36,5,22,5,14916165,1),t(-42,66,-27,5,5,21,14916165,1);for(let A of[-52,-32])t(A,49,-36,6,6,6,A===-52?16750491:7986419,1)},"wash");let M=i(54,64,40,0,()=>t(0,-.5,0,4,1,4,7986419)),w=i(96,15,57,0,()=>{t(0,-1,0,120,2,65,7986419);for(let A=0;A<43;A++){let O=3+A*17%9;t(-53+A*37%106,1,17+A*13%11,O,O*.85,O,A%3?16775401:12973823,1.4)}for(let A of[-51,51])for(let O=0;O<6;O++)t(A+O%3,1,-26+O*7,10,6+O%4,9,16775401,2)}),E=i(135,0,58,0,()=>{t(0,4,0,13,9,15,16759598,2),t(0,11,4,11,10,10,16766037,2),t(0,10,10,6,3,4,16742444);for(let A of[-3,3])t(A,12,9,1.6,2,1,4338481)}),C=Array.from({length:16},(A,O)=>i(47+O*19%100,0,51+O*29%31,0,()=>{t(0,0,0,3,3,3,O%2?16775401:11528959,1,0,!0)}));t(96,1,137,93,1.8,59,3245460,1),t(96,2,137,89,1,55,9495001);for(let A of[114,160])for(let O=0;O<11;O++)t(56+O*8,2.6,A,5,.4,5,16775401,0,0,!1,0,.785);for(let A of[26,42])t(A,2,144,12,4,26,16775401,2),t(A,6,139,13,7,13,16750491,2),t(A,9.5,139,5,1,5,16775401);let y=i(0,0,0,0,()=>{t(0,0,0,30,14,6,16775401,2);for(let A of[-11,11])t(A,0,3.1,2,13,1,6867658)}),_=i(161,0,127,-Math.PI/2,()=>{e(0,0,58,52);for(let A of[-1,1]){for(let O of[-1,1])t(A*15,13,O*12,5,26,5,12153934,1);t(0,10,A*12,30,3,3,14128735),t(A*15,10,0,3,3,24,14128735)}t(0,25,0,40,5,35,12153934,2),t(0,28,0,42,4,36,16763790,2),t(0,23,17,10,6,2,15576160,1),s(0,24,19,3,16775401)},"change"),T=i(0,0,0,0,()=>{},"change"),b=i(0,0,0,0,()=>{t(0,3,0,33,6,24,16775401,2),t(0,8,0,31,5,23,10741472,2);for(let A of[-9,9])t(A,8,11.5,2,4,1,16775401);for(let A of[-7,6])t(A,15,0,11,10,21,A<0?16775401:16750491,3),t(A,15,10.5,7,6,1,A<0?6867658:16761279,2),t(A,15,11.2,4,3,1,16775401,1)},"change"),R=[!1,!0].map(A=>i(0,0,0,0,()=>{let O=A?4685533:3160171;t(0,4,0,32,8,23,O,2),t(0,8,0,30,2,23,16775401,1),t(0,12,0,26,7,20,O,2),t(0,13,10,10,6,1,16775401);for(let V of[-1,1])t(4*V,14,11,7,4,2,8041199,0,V*.25);if(A)t(0,18,0,20,6,16,5801178,2),t(0,16,0,21,2,17,16775401);else for(let V=-3;V<=3;V++)t(V*3,17,4-.5*V*V,3.4,4,6,16775401,1)},"change"));T.add(b,...R);let N=Array.from({length:12},(A,O)=>i(0,0,0,0,()=>s(0,0,0,3+O%3,O%2?16775401:16764519,!0)));return{stack:T,linen:b,clothes:R,sparkles:N,cut:(A,O,V)=>{f.visible=A,v.visible=O,x.visible=V},towel:y,animate(A,O,V){w.visible=O>.01,w.position.y=15+23*O,M.visible=V,M.scale.y=64-w.position.y,E.position.y=w.position.y+O*Math.sin(A*3),E.rotation.y=-.51+.15*Math.sin(A*2),C.forEach((G,X)=>{let U=(A*.42+X*.379)%1;G.visible=O>.85,G.position.y=39+U*56,G.scale.setScalar(Math.sin(Math.PI*U)*O),G.rotation.z=A+X})}}}function V1(i,t,e){let{room:n,cut:s,animate:r,towel:o,stack:a,linen:l,clothes:c,sparkles:h}=i.furnish(z1,192,576,Math.PI),d=hn(!1),u=new an(d),m={};n.add(d),d.scale.setScalar(1.46);for(let G of d.children)G.isMesh&&G.name!=="Xihe"&&(G.visible=!1);d.getObjectByName("SleepFace").visible=!1;for(let G of d.animations){let X=m[G.name]=u.clipAction(G);X.play(),X.weight=0,X.paused=!0}let g=d.getObjectByName("Xihe"),S=hn(!1,k1),p=S.getObjectByName("Xihe");p.name="BathWrap",p.bind(g.skeleton,g.bindMatrix),d.add(p);let f=new zt(new Ae(80,43),new fe({map:t,transparent:!0,depthWrite:!1,color:3417164,opacity:.45}));f.rotation.x=-Math.PI/2,n.add(f);let x={idle:[1/0,"","\u70B9\u5C0F\u51F3\u6362\u6D74\u5DFE\uFF0C\u6216\u76F4\u63A5\u70B9\u6D74\u7F38\u6CE1\u6FA1"],approach:[1.75,"change","\u8D70\u5230\u5C0F\u51F3\u65C1"],change:[2.1,"ready","\u62FF\u8D77\u6D74\u5DFE\uFF0C\u6362\u4E0B\u8863\u670D"],ready:[1/0,"","\u6D74\u5DFE\u6362\u597D\u4E86 \xB7 \u53EF\u4EE5\u6CE1\u6FA1\u4E86"],fill:[3,"enter","\u6B63\u5728\u653E\u6E29\u6C34"],enter:[1.9,"soak","\u6162\u6162\u8DE8\u8FDB\u6D74\u7F38"],soak:[10,"exit","\u963F\u6C50\u5728\u6CE1\u6CE1\u91CC\u653E\u677E"],exit:[1.9,"dry","\u8D77\u8EAB\uFF0C\u56DE\u5230\u811A\u57AB\u4E0A"],dry:[2.7,"back","\u64E6\u5E72\u6C34\u73E0\uFF0C\u6392\u6389\u6D17\u6FA1\u6C34"],back:[.95,"dress","\u56DE\u5230\u5C0F\u51F3\u65C1"],dress:[2.1,"idle","\u6362\u56DE\u8863\u670D\uFF0C\u6536\u597D\u6D74\u5DFE"]},v=ls(84,222,-.36),M=[121,127,1.57],w="idle",E=0,C=!1;function y(G){w=G,E=0}function _(G){G==="light"?e(!0):w==="idle"?(C=G==="wash",x.approach[0]=v.approach(M,74),y("approach")):w==="ready"?y(G==="wash"?"fill":"dress"):w==="soak"&&G==="wash"&&y("exit")}let T=Bt.smootherstep;function b(G,X){E+=G,w==="approach"&&E>=x.approach[0]&&v.stand(...M),E>=x[w][0]&&y(w==="change"&&C?"fill":x[w][1]);let U=E/x[w][0],$=w==="enter"?U:w==="soak"?1:w==="exit"?1-U:0,ot=w==="change"||w==="dress",ht=w==="change"?U>=.5:w==="dress"?U<.5:["ready","fill","enter","soak","exit","dry","back"].includes(w);for(let Mt of d.userData.slippers||[])Mt.visible=!ht&&Mt.userData.on;g.visible=!ht,p.visible=ht;let pt=T($,.19,.72),Ct=T($,.7,1),[Et,ct,xt]=w==="approach"?v.sample(T(U,0,1),M):v.at,mt=w==="idle"||w==="approach"?0:1,H=w==="fill"?T(U,0,.4):w==="back"?1-T(U,0,1):["enter","soak","exit","dry"].includes(w)?1:0,j=["approach","back"].includes(w)||w==="fill"&&U<.4,K=w==="dry"&&U<.75,nt=Math.min(U/.75,1);for(let[Mt,wt]of Object.entries(m)){let k=Mt==="Seated"?Ct:Mt===(ot?"Cuddle":K?"TeaTime":j?"Walk":"Idle")?1-Ct:0;wt.weight=Bt.lerp(wt.weight,k,G?1-Math.exp(-G*25):1),wt.time=Mt==="Cuddle"?U*5.199:Mt==="TeaTime"?nt*4.799:X*(j?2:1)%wt.getClip().duration}u.update(0);let P=mt-H;d.position.set(94+27*P-10*(1-mt),1.6+mt*1.1+13*pt+48*(T($,0,.32)-T($,.56,.9)),222-88*mt-7*P-78*pt);let B=-.36+1.93*P;mt||(d.position.set(Et,1.6+1.1*T(222-ct,0,95),ct),B=xt),w==="fill"&&(B=1.57+1.57*T(U,0,.36)),w==="enter"&&(B=3.14-3.5*T($,.46,.94)),ot&&(B-=1.56*(T(U,.27,.48)-T(U,.52,.73))),d.rotation.y=B,f.position.set(d.position.x,d.position.z<164?2.86:1.14,d.position.z);let J=Ct>.8||X%5>4.88?"blink":w==="dry"?"happy":"calm",tt=ht?S:d;J!==tt.userData.face&&(tt.expression(J),tt.userData.face=J);let Z=ot?T(U,.04,.29)-T(U,.71,.96):0,F=ot?Math.sin(Math.PI*T(U,.27,.73)):0;l.visible=!ht,c.forEach((Mt,wt)=>Mt.visible=ht&&wt===+!!d.userData.winter),a.position.set(161+(121+19*Math.sin(B)-161)*Z,30+1.5*Z,127+19*Math.cos(B)*Z),a.rotation.y=-Math.PI/2+(B-Math.PI/2)*Z,a.scale.setScalar(1-.38*Z-.61*F),h.forEach((Mt,wt)=>{if(Mt.visible=F>.01,!Mt.visible)return;let vt=wt*2.4+U*5;Mt.position.set(121+29*Math.sin(vt),15+wt*5+10*U,127+29*Math.cos(vt)),Mt.rotation.y=-1.22,Mt.scale.setScalar(F)}),o.visible=K;let at=T(U,0,.21)-T(U,.56,.75);o.position.set(94-6*at,34+at*(4+11*T(nt,.24,.45)*(1-T(nt,.61,.8))+1.5*Math.sin(12*E)),d.position.z+17+at*2),o.rotation.y=-.36,o.scale.setScalar(.01+.99*at),r(X,w==="fill"?U:w==="dry"?1-T(U,0,.87):["enter","soak","exit"].includes(w)?1:0,w==="fill")}let R=G=>document.querySelector("[data-bath="+G+"]"),N=R("wash"),A=R("light"),O=R("change");for(let G of["wash","light","change"])R(G).onclick=()=>_(G);function V(){document.documentElement.dataset.wrap=String(p.visible),document.documentElement.dataset.bath=w;let G=w==="fill"?" \xB7 "+Math.round(100*E/3)+"%":w==="soak"?" \xB7 "+Math.ceil(10-E)+" \u79D2":"";document.querySelector("#hint").textContent=x[w][2]+G,O.disabled=w!=="idle"&&w!=="ready",O.textContent=w==="change"||w==="dress"?"\u66F4\u8863\u4E2D":p.visible?"\u6362\u56DE\u8863\u670D":"\u6362\u6D74\u5DFE",N.textContent=w==="soak"?"\u7ED3\u675F\u6CE1\u6FA1":w==="fill"?"\u653E\u6C34\u4E2D":"\u6CE1\u6FA1",N.disabled=O.disabled&&w!=="soak",A.textContent=e()?"\u5F00\u706F":"\u5173\u706F"}return b(0,0),{enter:v.stand,room:n,fish:d,wrapUp(){w==="ready"&&_("change"),w==="soak"&&_("wash")},action:_,cut:s,ui:V,update:b,show(G){d.visible=G,f.visible=G&&d.position.z>112},leave(){y("idle"),b(0,0)},get active(){return w!=="idle"}}}var G1={crown({loft:i,box:t}){i([[62,19,16,-.6],[60,24,20,-.5],[56.4,26.4,23]],10261478,13222399,6773674,.22),i([[56.9,26.7,23.5],[54.7,27,23.8]],16775145,16775145,13222399,.19),i([[65,9,10,-1,6],[63,15,13,-1,3],[61,20,17,-.6,0]],13222399,13222399,10261478,.23),t(10,63,0,9,5,8,10261478,-24),t(14,60,0,5,6,6,16775145,12);for(let e of[-7,1,8])t(e,58.6,10.95,2.4,.8,.45,16775145),t(e,58.6,10.95,.8,2.4,.45,16775145);t(-3.5,56,12.1,2.5,2.5,.7,16763492,45)},body({part:i,loft:t,box:e}){i("Dress",0,26,0),e(0,38,0,7,5,7,16768716),t([[37,12.4,9],[34,14,10],[26,13,9.8],[19,16,11.6]],10261478,13222399,6773674),t([[20,16.2,11.9],[18.7,16.4,12]],16775145,16775145,13222399);for(let n of[-1,1])e(2.65*n,35.4,5,6.4,2.6,1.6,16775145,n*28);e(0,27,5.45,.55,13,.6,13222399);for(let n of[23,27,31])e(0,n,5.9,1.35,1.35,.68,16763492,45);e(4.2,26,5.4,4.7,4.3,1,13222399),e(4.2,28,6,4.8,.85,.6,16775145),e(4.2,26,6,1.6,1.6,.65,16763492,45);for(let n of[-1,1]){i(n>0?"Arm_L":"Arm_R",n*7,35,0);let s=(r,o,a,l)=>e(n*(7.7+(35-r)*.258),r,0,o,a,o+.4,l,n*14.45);s(32.1,5.6,8.6,10261478),s(35.4,5.8,2,13222399),s(32.4,5.74,.7,16775145),s(31.3,5.74,.55,16775145),s(26,5.6,6.8,10261478),s(23.6,5.9,1.9,16775145),s(21.5,3.86,3.3,16768716),i(n>0?"Leg_L":"Leg_R",n*3,13,0),e(n*3,12,0,5.49,17,5.75,13222399),e(n*3,5.4,0,5.6,.8,5.9,10261478),e(n*3,4,0,5.6,1.3,5.9,16775145),e(n*3,1.55,.85,4.95,4.04,6.9,16775145),e(n*3,1.2,3.55,5,2.9,1.8,10261478)}}};var co=9457477,Nn=16300949,ze=16773596,rn=16234842,xr=15042211,Kd=11373256,lo=7558808,ya=5540546,Qd=8510158,tp=16776438;function H1({sub:i,box:t,tex:e,card:n,shade:s,star:r,glow:o,pot:a,books:l,vine:c,fairy:h}){let d=e(210,112,(_,T,b)=>{for(let[R,N]of[[0,"#81659d"],[2,"#ccaac9"],[4,"#fff2ca"],[6,"#a589ca"],[10,"#e5cbec"],[12,"#c7afdf"]]){_.fillStyle=N;for(let A=R;A<b-R;A++){let O=Math.max(0,11-Math.min(A-R,b-R-A));_.fillRect(R+O,A,T-2*(O+R),1)}}for(let R=0;R<5;R++)for(let N=0;N<10;N++){let A=19+18*N+8*(R%2),O=21+17*R;_.fillStyle=(N+R)%2?"#e9d2ea":"#ffefcc",_.fillRect(A-3,O-1,7,2),_.fillRect(A,O-4,1,8)}for(let R=16;R<200;R+=8)for(let N of[8,103])_.fillStyle="#ffeaca",_.fillRect(R,N,4,1)}),u=n(-20,.78,30,156,135,d);u.rotation.x=-Math.PI/2,u.receiveShadow=!0,u.material.alphaTest=.55;for(let _=-95;_<=55;_+=4)t(_,.44,99,2.3,.7,4,ze);let m,g,S=[];i(-18,0,-33,0,()=>{s(0,0,127,142,.7,1);for(let A of[-35,35])for(let O of[-45,45])t(A,5,O,8,10,8,co,.75),t(A,4,O,8.6,2,8.6,rn);t(0,12,0,87,11,105,lo,1.5),t(0,11,0,88,1.8,106,Nn,.75),t(0,18.6,0,84,8,102,ze,2),t(0,19,0,84.5,1,102.5,16766421,.5),t(0,32,-51,89,54,7,lo,1);for(let A=-5;A<=5;A++){let O=74-.8*A*A;t(A*7.6,O/2,-50,7.7,O,7,lo),t(A*7.6,O/2+4,-46,7.6,O-12,4,Kd,1.1),t(A*7.6,O-1,-48,7.8,2.3,8.8,Nn,.44);for(let V=0;V<2;V++)t(A*7.6,34+(A%2===0?1:0)*7+V*13,-43.88,2.2,2.2,1.15,ze,.3,.78)}for(let A of[-1,1])t(42*A,33,-50,6,58,9,lo,.9),t(42*A,60,-50,7,5,10,Nn,.46),r(42*A,67,-50,6,rn),t(31*A,31,-34,18,18,10,A===-1?xr:Qd,2,.17*A,!1,-.19),r(31*A,31,-28,5,ze);for(let A=-3;A<=3;A++)t(A*2.8,65-.67*A*A,-42,2.65,10-.5*A*A,3,Math.abs(A)%2?ze:Nn,.55,-.18*A);t(0,58,-40,5,5,3,rn,1.3,.78),t(0,24.4,-20,45,5,29,15777746,1.45),t(0,26.6,-20,42,4.1,26,ze,1.85);for(let A of[-1,1])t(18*A,28.6,-20,1.45,.42,24,Nn);let _=54,T=44.5;for(let A of[8,10])t(0,A,_+.04,84,.75,.25,ze);for(let A=-6;A<=6;A++)r(A*6,16,_+.16,1.73,A%2?rn:ze);g=i(0,0,_,0,()=>{for(let A of[-1,1]){for(let O of[8,10])t(A*(T+.04),O-25,-25.5,.25,.75,47,ze);for(let O=0;O<6;O++)t(33*A,2.36,-5-O*7.5,1,.32,3,ze),t(33*A,2.38,-5-O*7.5,3,.32,1,ze)}});let b=new xe(T*2,21.25,51,44,6,26),R=b.attributes.position;for(let A=0;A<R.count;A++){let O=R.getX(A),V=R.getZ(A),G=R.getY(A),X=Math.max(0,Math.abs(O)-T+3),U=Math.max(0,V-22.5),$=1-3/Math.max(3,Math.hypot(X,U)),ot=Math.max(X,U)/3;R.setXYZ(A,O-Math.sign(O)*$*X,G-(G>10?2*ot**2:0),V-$*U)}let N=new zt(b,new me({color:10392280,roughness:1,flatShading:!0}));N.receiveShadow=!0,N.position.set(0,-8.375,-25.5),g.add(N);for(let A of g.children)A.userData.flat=A.geometry.attributes.position.array.slice();for(let A=-6;A<=6;A++)S.push(i(A*5.9,0,0,0,()=>{t(0,0,0,6.55,4.8,9.4,15655930,.54),t(0,2.4,3,6.6,.8,1.2,rn)}));m=i(0,0,0,0,()=>{for(let A of[-1,1])t(A*12,.25,-4,1,.43,4,ze),t(A*12,.25,-4,4,.45,1,ze),t(A*12,.25,4,1,.43,3,rn),t(A*12,.25,4,3,.45,1,rn);t(-2,.25,0,15,.55,9,ya),t(-2,.28,0,12,.65,11,ya),t(-2,.58,4,12,.5,3,ze),t(6,.5,0,6,.6,4,ya),t(10,.52,-3,3,.72,6,ya),t(12,.52,-3,4,.72,2,ya),t(-6,.74,0,1.5,.53,1.5,lo),t(-6,.85,1.6,2,.36,.8,xr)})},"sleep");for(let _ of[-1,1])i(-18+_*63,0,-68,0,()=>{s(0,0,47,41,.6,.23);for(let T of[-11,11])t(T,5,0,4,9,17,co);t(0,16,0,30,22,24,co,.73);for(let T of[11,21])t(0,T,12,27,9,2,Nn,.65),t(0,T,14,5,2.3,2,rn,.45);if(t(0,28,0,33,3.3,26,ze,.6),_===-1)a(-4,30,1,8,Kd,!0),l(4,29.7,3,3,11);else{t(0,31,0,17,3,14,lo,.61),t(0,34,0,10,3,8,rn,.5);for(let T=-6;T<=6;T++){let b=Math.sqrt(43-T*T)*1.86,R=Math.min(b,5-Math.sqrt(Math.max(0,35-(T-.85)**2))*1.83);t((R-b)/2,48+T*2,0,b+R,2.07,5,16768385,.28,0,!0)}r(6,50,0,4,16770724,!0),o(-2,48,4,16761446,48,238)}},_===1?"light":"sleep");let p=i(-18,0,-86,0,()=>{t(0,115,0,119,2.6,3,rn,.5);for(let _ of[-1,1]){for(let T=0;T<6;T++){let b=_*(44+T*2.4);t(b,90,2+T%2*2.4,3.4,48,3,T%2?14394576:15974106,.55,_*.12),t(b+_*2,48,2+T%2*2.4,3.45,40,3,T%2?14394576:15974106,.48,-_*.25)}t(_*52,68,3,14,4.7,10,Nn,.7),r(_*52,68,9,4,rn)}for(let _=-10;_<=10;_++){let T=7+Math.round(7*Math.abs(Math.sin(_*.46)));t(_*5,115-T*.5,2,5.2,T,5,14657236),t(_*5,115-T,3,5.25,1.7,5.8,ze)}h(-47,103,8,94,11);for(let _=-2;_<=2;_++){let T=_%2?8:16;t(15*_,97-T/2,6,.48,T,1,Nn),r(15*_,97-T,6,3.2,16767608,!0)}});i(70,0,-13,-Math.PI/2,()=>{s(0,0,102,54,.57,1),t(0,49,0,76,92,30,co,1.7),t(0,95,0,81,6,34,Nn,1),t(0,5,0,78,7,33,Nn,.6);for(let _ of[-1,1]){let T=18.4*_;t(T,52,15,35,81,3,ze,1.4),t(T,57,17,29,63,2,11841759,.9),t(T,57,18,25,59,1,14603514,.67),t(T,18,17,29,9,2,Nn,.7),t(T,18,19,6,2,2,rn),t(7*_,49,20,4,5,4,rn,1),r(T,72,19,6,_>0?xr:ya),t(32*_,99,0,6,5,6,rn,.76,.78)}a(-21,98,1,8,Qd),c(-21,101,18,8),t(9,104,0,23,12,16,xr,.8),t(9,110,0,25,3,18,ze,.7),t(9,104,9,4,13,1,Nn)},"dress").scale.x=.93,i(-97,0,87,0,()=>a(0,0,0,13,Nn,!0));let f=i(-112,0,-42,Math.PI/2,()=>h(-43,115,0,88,11)),x=i(26,0,-88,0,()=>{h(13,112,3,42,6),c(46,109,10,9)}),v,M=[];i(-97,0,29,Math.PI/2,()=>{s(0,0,100,58,.49,.16);for(let _ of[-1,1])t(_*28,6,0,6,12,22,co,.44);t(0,21,0,70,24,31,co,1),t(0,33,0,74,4,34,Nn,.61);for(let _ of[-1,1]){t(_*23,21,16,20,19,2,lo);for(let T=-3;T<=3;T++)t(_*23+T*2.7,21,17,1.1,18,1.65,Nn)}l(-10,11,14,7,15),t(-5,38,0,39,6,28,xr,1),t(-5,42,0,37,2,26,ze,.43),t(-5,55,-16,39,25,3,xr,.7,0,!1,-.17),t(-5,55,-14,34,20,1,Nn,.5,0,!1,-.17),r(-5,56,-12,6,ze),v=i(-9,44,0,0,()=>{for(let _=-5;_<=5;_++)t(0,0,_*2,2*Math.sqrt(34-_*_)*1.9,1.6,2.1,3155017);t(0,1,0,7,.8,7,xr,.42),t(0,2,0,1.6,2,1.6,rn),t(5,1,4,2,.5,3,Kd)}),t(9,46,-5,3,5,4,co),t(6,49,1,2,2,15,rn,0,0,!1,0,-.48),a(25,35,0,8,Qd,!0);for(let _=0;_<3;_++)M.push(i(0,0,0,0,()=>{let T=[xr,16767342,ze][_];t(0,0,0,4,3,2,T,.4,0,!0),t(1.5,3,0,1.3,7,1,T,0,0,!0),t(3,6,0,4,1.5,1,T,0,0,!0)}))},"music");let w=i(-18,28,10,0,()=>{t(0,1.5,0,21,3,14,9339853,1),t(0,3.3,0,21,1,14,ze,.45),t(0,5.5,0,20,3.5,13,13222399,1);for(let _ of[-1,1])t(_*6,7.8,0,4,2,12,10261478,.6);t(0,7.6,0,2,.9,2,rn,0,0,!1,0,.785)},"sleep"),E=[!1,!0].map(_=>i(-52,27.5,14,0,()=>{let T=_?5467563:2501977,b=_?9:6;t(0,1.4,0,16,2.8,11,2239058,.6),t(0,3,0,16,.6,11,ze,.22),t(0,(b+3)/2,0,16,b-3,11,T,.7),t(0,b+.2,1,7,.6,8,_?10206701:tp,.25);for(let R of[-1,1])t(R*5.6,b+.5,0,4,1.6,10,T,.5),t(R*5.6,b+.6,3.5,4.2,1.8,1.6,_?tp:rn,.25),t(R*2.5,b+1,-3,5,_?3:1.4,3,_?tp:4280719,.5,.18*R);t(0,b+1.6,-2.8,2,1,2,rn,.2)},"sleep")),C=Array.from({length:10},(_,T)=>i(0,0,0,0,()=>r(0,0,0,T%3+1.8,T%2?ze:rn,!0))),y=-1;return{folded:w,clothes:E,glints:C,cut(_,T){p.visible=x.visible=_,f.visible=T},animate(_,T,b){let R=Bt.smootherstep(T,.67,.99),N=24.1*R+Math.sin(_*1.18)*.31*R,A=19+35*R,O=V=>1-Bt.smoothstep(Math.abs(V),13,39);if(g.position.y=25,g.scale.z=A/51,N!==y)for(let V of g.children){let G=V.geometry.attributes.position,X=V.userData.flat;for(let U=0;U<G.count;U++){let $=X[3*U],ot=X[3*U+2]+V.position.z,ht=Bt.smoothstep(-ot,0,23),pt=Bt.smoothstep(X[3*U+1]+V.position.y,-3,2);G.setY(U,X[3*U+1]+N*O($)*ht*pt)}G.needsUpdate=!0,V.geometry.computeVertexNormals(),V.geometry.computeBoundingSphere()}y=N;for(let V of S){let G=V.position.x;V.position.y=26.5+(N-1.25*R)*O(G),V.position.z=54-A+1+4.75*R,V.rotation.z=Math.atan((N-1.25*R)*(O(G+3)-O(G-3))/6),V.scale.x=1/Math.cos(V.rotation.z)}m.position.set(0,27.42+N,54-A*.54),v.rotation.y=b?_*2:0,M.forEach((V,G)=>{let X=(_*.45+G/3)%1;V.visible=b,V.position.set(-10+Math.sin(X*6.28)*10,53+X*27,11),V.scale.setScalar(Math.sin(X*Math.PI)),V.rotation.z=Math.cos(X*6)*.29})}}}var hs,Yc,W1,_r=0;function ep(i){if(!i)return clearInterval(W1),hs&&Yc.gain.setTargetAtTime(0,hs.currentTime,.055),!1;try{let s=function(o,a,l){let c=hs.createOscillator(),h=hs.createGain();c.frequency.value=440*2**((o-69)/12),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(l,a+.02),h.gain.exponentialRampToValueAtTime(2e-4,a+1.85),c.connect(h),h.connect(Yc),c.start(a),c.stop(a+1.86)},r=function(){let o=hs.currentTime;for(n<o&&(n=o);n<o+.24;)t[_r]&&s(t[_r],n,.56),_r%6===0&&s(e[_r/6],n,.64),_r%6===3&&s(e[Math.floor(_r/6)]+7,n,.31),n+=.365,_r=(_r+1)%t.length};hs??=new AudioContext,hs.resume(),Yc=hs.createGain(),Yc.gain.value=.075,Yc.connect(hs.destination);let t=[76,79,83,81,79,76,74,76,79,71,null,74,72,76,79,83,86,84,83,79,76,74,null,71,69,72,76,79,81,79,78,74,71,67,null,69,72,74,76,79,76,74,71,74,67,72,null,null],e=[48,55,53,52,50,55,53,48],n=hs.currentTime+.04;return r(),W1=setInterval(r,130),!0}catch{return!1}}var vM=i=>document.querySelector(i),fs=Bt.smootherstep;function X1(i,t,e,n,s,r,o=()=>!1){let{room:a,animate:l,cut:c,folded:h,clothes:d,glints:u}=i.furnish(H1,164,130,0),m=1.46/1.09;a.scale.setScalar(m);let g=hn(!1),S=new an(g),p={};a.add(g),g.scale.setScalar(1.09),g.userData.action="wave";for(let H of g.children)H.isMesh&&H.name!=="Xihe"&&(H.visible=!1);g.getObjectByName("SleepFace").visible=!1;for(let H of g.animations){let j=p[H.name]=S.clipAction(H);j.play(),j.weight=0,j.paused=!0}let f=new zt(new Ae(61,35),new fe({map:t,transparent:!0,depthWrite:!1,color:3417164,opacity:.5}));f.rotation.x=-Math.PI/2,a.add(f);let x=[g,...e].map(H=>{let j=H.getObjectByName("Xihe"),K=B=>{let J=B.getObjectByName("Xihe");return[J.geometry,J.material,B.expression]},nt=K(H),P;return B=>{B&&!P&&(P=K(hn(!0))),H.userData.winter=B,[j.geometry,j.material,H.expression]=B?P:nt,H.expression("calm"),H.userData.mood=H.userData.face=null}});r(g);let v=g.getObjectByName("Xihe"),M=hn(!1,G1),w=M.getObjectByName("Xihe");w.name="Pajamas",w.bind(v.skeleton,v.bindMatrix),g.add(w);let E=ls(-40,68,.28),C=[-18,44,Math.PI],y=1,_="Idle",T=0,b=0,R=!1,N=!1,A=!1,O=!1,V=[31,16,Math.PI/2],G=!1,X=!1,U=!1;function $(H){H!==N&&(N=H,x.forEach(j=>j(N)),s())}function ot(H){H!==G&&(H&&(X=N),G=H,$(H||X))}let ht=()=>["Closet","Outfit","Walk","LieDown","Wake","Sleep","ChangeIn","ChangeOut"].includes(_);function pt(H){T=0,_=H}function Ct(H){if(H==="music"){R=ep(!R);return}if(H==="light"){n(!n());return}if(H==="dress"&&!ht()&&!G){U=!N,y=E.approach(V,64,E.at[0]<10?[[30,55]]:[]),pt("Closet");return}if(!(H!=="wave"&&H!=="sleep")){if(_==="Sleep"){n(A),pt("Wake");return}if(ht()){(_==="Walk"||_==="ChangeIn"||_==="LieDown")&&(O=!0);return}if(H==="wave"){pt("Wave");return}A=n(),y=E.approach(C,64,E.at[1]<35?[[31,44]]:[]),pt("Walk")}}function Et(){R&&(R=ep(!1)),ht()&&(n(A),O=!1,b=0,pt("Idle"),ct(0,0))}function ct(H,j){T+=H;let K=_==="ChangeIn"||_==="ChangeOut",nt=_==="Closet"?"Walk":K||_==="Outfit"?"Cuddle":_,P=_==="Outfit"?2.1:K?3.4:nt==="Walk"?y:p[nt].getClip().duration,B=Math.min(T/P,1),J=nt==="Walk",tt=["Idle","Walk","Sleep"].includes(nt);for(let[L,q]of Object.entries(p))q.weight=Bt.lerp(q.weight,+(L===nt),H?1-Math.exp(-H*24):1),L===nt&&(q.time=tt?T*(J?2:1)%q.getClip().duration:B*(q.getClip().duration-1e-4));S.update(0),b=_==="Sleep"?1:_==="LieDown"?B:_==="Wake"?1-B:0;let Z=fs(b,0,.34),[F,at,Mt]=J?E.sample(B,_==="Closet"?V:C):E.at;g.position.set(F,1.32+16.18*Z+10*Math.sin(Math.PI*Z),at-44*Z-33*fs(b,.27,.74)),g.rotation.y=["LieDown","Sleep","Wake"].includes(_)?0:Mt;let wt=_==="ChangeIn"?B:_==="ChangeOut"?1-B:0,vt=K?wt>=.5:["LieDown","Sleep","Wake"].includes(_);_==="ChangeOut"&&!vt&&w.visible&&o()&&$(!0),v.visible=!vt,w.visible=vt;for(let L of g.userData.slippers||[])L.visible=!vt&&L.userData.on;if(K){let L=fs(wt,.22,.53);g.rotation.y=Math.PI*(1-L)-2.35*(fs(wt,.53,.73)-fs(wt,.83,1))}let k=fs(wt,.04,.31),I=fs(wt,.32,.49);h.visible=!vt,h.position.set(-18+Math.sin(g.rotation.y)*13*k,28-5*k+6*I,10+(34+Math.cos(g.rotation.y)*13)*k),h.scale.setScalar(1-.99*I);let D=K?fs(wt,.66,.84):1;d.forEach((L,q)=>{if(L.visible=vt&&q===Number(N),!L.visible)return;let et=13*(1-D);L.position.set(-18-34*D+Math.sin(g.rotation.y)*et,22+5.5*D+8*Math.sin(Math.PI*D),44-30*D+Math.cos(g.rotation.y)*et),L.scale.setScalar(K?fs(wt,.5,.59):1)}),u.forEach((L,q)=>{let et=q*2.4+wt*5,it=Math.sin(Math.PI*fs(wt,.29,.71));L.visible=it>.01,L.visible&&(L.position.set(-18+23*Math.sin(et),6+q*5+10*wt,44+22*Math.cos(et)),L.scale.setScalar(it))}),f.position.set(g.position.x,1.1,g.position.z);let Y=b>.58||j%5.2>5.08?"blink":_==="Wave"?"happy":"calm",st=vt?M:g;Y!==st.userData.face&&(st.expression(Y),st.userData.face=Y),_==="LieDown"&&B>.53&&n(!0),l(j,b,R),_==="Outfit"&&B>=.5&&$(U),B===1&&(_==="Closet"?(E.stand(...V),pt("Outfit")):_==="Outfit"?pt("Idle"):J?(E.stand(...C),pt("ChangeIn")):_==="ChangeIn"?pt("LieDown"):_==="ChangeOut"?pt("Idle"):_==="LieDown"?(pt("Sleep"),O&&(O=!1,Ct("sleep"))):_==="Wake"?pt("ChangeOut"):_==="Wave"&&pt("Idle"))}let xt=Object.fromEntries([...document.querySelectorAll("[data-bed]")].map(H=>[H.dataset.bed,H]));for(let[H,j]of Object.entries(xt))j.onclick=()=>Ct(H);function mt(){let H={Closet:"\u8D70\u5230\u8863\u67DC\u524D",Outfit:"\u6362\u597D\u8863\u670D\uFF0C\u6536\u8D77\u539F\u6765\u7684\u90A3\u5957",Idle:"\u70B9\u8D1D\u58F3\u5E8A\u4F11\u606F \xB7 \u70B9\u8863\u67DC\u6362\u88C5",Wave:"\u963F\u6C50\u5411\u4F60\u6325\u6325\u624B",Walk:"\u8D70\u5230\u5E8A\u8FB9\u62FF\u7761\u8863",ChangeIn:T>2?"\u628A\u6362\u4E0B\u7684\u8863\u670D\u53E0\u5728\u5E8A\u5C3E":"\u6362\u4E0A\u661F\u661F\u7761\u8863",ChangeOut:N||o()?"\u7A7F\u4E0A\u51AC\u88C5\uFF0C\u53E0\u597D\u7761\u8863":"\u6362\u56DE\u5E38\u670D\uFF0C\u53E0\u597D\u7761\u8863",LieDown:"\u8EBA\u4E0B\u6765\uFF0C\u76D6\u597D\u88AB\u5B50",Sleep:"\u963F\u6C50\u7761\u7740\u4E86 \xB7 \u70B9\u5E8A\u6216\u963F\u6C50\u53EB\u9192\u5979",Wake:"\u6380\u5F00\u88AB\u5B50\uFF0C\u8D77\u5E8A\u5566"};vM("#hint").textContent=H[_],xt.sleep.textContent=_==="Sleep"?"\u8D77\u5E8A":"\u7761\u89C9",xt.wave.disabled=ht(),xt.dress.disabled=ht()||G,xt.sleep.disabled=ht()&&_!=="Sleep",xt.dress.textContent=G?"\u96EA\u5929\u51AC\u88C5":N?"\u6362\u5E38\u670D":"\u6362\u51AC\u88C5",xt.music.textContent=R?"\u505C\u5531\u7247":"\u653E\u5531\u7247",xt.light.textContent=n()?"\u5F00\u706F":"\u5173\u706F",document.documentElement.dataset.folded=d[1].visible?"winter":d[0].visible?"day":h.visible?"pajamas":"none",document.documentElement.dataset.outfit=w.visible?"pajamas":N?"winter":"day",document.documentElement.dataset.bed=_}return ct(0,0),{enter:E.stand,get sleeping(){return _==="Sleep"},get wearingCoat(){return G},get everyday(){return G?X:N},dress:$,weatherDress:ot,room:a,fish:g,get inAction(){return _!=="Idle"},wake(){["Walk","ChangeIn","LieDown","Sleep"].includes(_)&&Ct("sleep")},cut:c,action:Ct,ui:mt,leave:Et,show(H){g.visible=H,f.visible=H&&b<.1},update:ct,get active(){return R||ht()}}}function q1(){let i=[];function t(e,n){let r=Math.round(86*n),o=e==="south";function a(){let g=document.createElement("canvas");return g.width=r,g.height=86,g}let l=a(),c=l.getContext("2d"),h=new Cs(l);h.colorSpace=He,h.magFilter=Ze;function d(g,S){let p=a(),f=a(),x=p.getContext("2d"),v=o?381:569,M=()=>(v=v*16807%2147483647)/2147483647;function w(_,T,b,R,N){x.fillStyle=N,x.fillRect(Math.round(_),Math.round(T),Math.round(b),Math.round(R))}function E(_,T,b,R,N){for(let A=-R;A<=R;A++){let O=Math.round(b*Math.sqrt(1-(A/(R+.4))**2));w(_-O,T+A,O*2+1,1,N)}}let C=x.createLinearGradient(0,0,0,54);if(C.addColorStop(0,g?"#171d55":"#52b5f5"),C.addColorStop(.65,g?"#5657a0":"#a2e5ff"),C.addColorStop(1,g?"#ef9aa4":"#fff5ca"),w(0,0,r,86,C),g)for(let _=0;_<r/4;_++){let T=M()*r,b=M()*39;w(T,b,1,1,"#fff6db"),_%11===0&&(w(T-1,b,3,1,"#ffe1a5"),w(T,b-1,1,3,"#fff5ce"))}if(g&&!o||!g&&o){let _=r*(o?.36:.68);E(_,21,13,13,"#fff7ba30"),E(_,21,10,10,"#fff5b758"),E(_,21,8,8,g?"#fff8d6":"#fff5a6"),g&&E(_+3,18,6,6,"#343875")}x=f.getContext("2d"),v=o?367:799;for(let _=0;_<3;_++)for(let T=0;T<r;T+=2){let b=40+_*8+Math.sin(T/22+_*5+v)*6+Math.sin(T/9+_)*2;w(T,b,2,86,(g?["#565287","#323b72","#223957"]:["#94c6d6","#6eafa4","#478678"])[_])}for(let _=0;_<r;_+=4){let T=48+M()*10;for(let b=0;b<4;b++)w(_-b,T+b*2,2+b*2,5,g?"#24355b":"#36796a")}for(let _=0;_<r;_+=2){let T=58+3*Math.sin(_/27);w(_,T,2,35,S?g?"#8499bd":"#fbfaff":g?"#314b60":"#bddd71"),w(_,T+8,2,30,S?g?"#677fab":"#dceefb":g?"#23475a":"#88c75e")}if(!o)for(let[_,T,b]of[[.32*r,50,"#d76d50"],[.74*r,55,"#b85545"]]){w(_-8,T,16,10,g?"#9d7292":"#fff1bf"),w(_+4,T-10,3,9,"#8e5746");for(let R=0;R<8;R++)w(_-3-R,T-7+R,7+R*2,1,g?"#653951":b);for(let R of[-5,2])w(_+R,T+3,4,5,g?"#ffda75":"#42788b")}for(let _=0;_<25;_++){let T=r*(o?.53:.43)+Math.sin(_/8)*10;w(T-2-_*.4,61+_,4+_*.88,1,g?"#776680":"#f8d78e")}function y(_,T,b,R){let N=S?["#437987","#96b2c6","#edfaff"]:g?["#172946","#24405e","#35617c"]:R?["#ce7980","#fb9c9a","#ffd1bc"]:["#367656","#62aa4d","#a3d855"];w(_-2,T,5,26,g?"#24233e":"#885130");for(let[A,O]of[[0,0],[-.65,.13],[.63,.1],[.08,-.54]])for(let V=0;V<3;V++)E(_+A*b,T+O*b-V*3,Math.round(b*(.72-.08*V)),Math.round(b*(.65-.09*V)),N[V])}y(9,42,19,o),y(r-12,43,18,!o),o||(y(r*.19,54,11,!1),y(r*.82,50,12,!1));for(let _=2;_<r;_+=8){if(Math.abs(_-r*(o?.59:.49))<15)continue;let T=g?"#7894a2":"#fff0d2";w(_,65,3,13,T),w(_+1,64,1,1,T),w(_,69,9,2,T)}for(let _=0;_<(S?0:r);_++){let T=M()*r,b=74+M()*13;Math.abs(T-r*(o?.57:.47))<13||(w(T,b,2,6,g?"#163e43":"#429553"),_%3===0&&w(T-1,b-1,3,3,g?"#a790ad":["#ffd24c","#fff6d9","#ff9183"][_%5%3]))}return{sky:p,land:f}}let u=[d(!1),d(!0),d(!1,!0),d(!0,!0)],m="";return i.push(({night:g,wind:S,weather:p})=>{let f=p==="snow",x=p==="rain",v=p==="clear",M=Math.floor(S*(v?1.45:4)),w=[g,p,x||f?Math.floor(S*20):M].join("/");if(w===m)return;m=w;let{sky:E,land:C}=u[Number(g)+(f?2:0)];if(c.drawImage(E,0,0),!v){let y=c.createLinearGradient(0,0,0,60);y.addColorStop(0,g?"#222744":x?"#536e8a":f?"#95afd3":"#87aec9"),y.addColorStop(1,g?"#5d6583":x?"#b0c8da":"#eef8fa"),c.fillStyle=y,c.fillRect(0,0,r,86)}for(let y=0;y<Math.ceil(r/80)+1;y++){let _=(M+85*y+17)%(r+80)-40,T=12+y*13%22;c.fillStyle=g?"#858bc544":x?"#b3c8dd88":"#fffef5e8";for(let[b,R,N,A]of[[0,0,40,3],[6,-4,27,4],[13,-8,12,4],[-8,2,7,1]])c.fillRect(_+b,T+R,N,A)}if(c.drawImage(C,0,0),v||(c.fillStyle=x?"#24477661":f?"#b6cbed34":"#6277aa31",c.fillRect(0,0,r,86)),x||f)for(let y=0;y<r*.46;y++){let _=S*(x?100:12)*(1+y%7*.08),T=(y*47.7+_)%93-7,b=(y*63.33+r+(x?-T*.21:5*Math.sin(y+_*.13)))%r;c.fillStyle=x?"#d6efffbb":"#fffffff0",c.fillRect(Math.floor(b),Math.floor(T),f&&y%3===0?2:1,x?3:1),x?c.fillRect(Math.floor(b)-1,Math.floor(T)+3,1,2):y%3===0&&c.fillRect(Math.floor(b),Math.floor(T)+1,2,1)}h.needsUpdate=!0}),h}return{windowView:t,update(e){for(let n of i)n(e)}}}function Y1(i){let t=new Ni(new xe,new fe({transparent:!0,depthWrite:!1}),1950);t.frustumCulled=!1,i.add(t);let e=new Fe,n=r=>r-Math.floor(r),s=Array.from({length:t.count},(r,o)=>[1,2,3,4].map(a=>n(Math.sin((o+1)*a*48.315+a)*48392.23)));return(r,o,a,l)=>{let c=r==="rain";if(t.visible=a&&(c||r==="snow"),!!t.visible){t.material.color.setHex(c?12510975:16777215),t.material.opacity=c?.68:.96;for(let h=0;h<t.count;h++){let[d,u,m,g]=s[h],S=o*(c?260:28)*(1+.46*g),p=291-(S+290*m)%290;h%3?e.position.set(12+d*1416,p,584+u*440):e.position.set(980+d*(vi-38)+(c?.09*p:10*Math.sin(h+S*.04)),p,6+u*564);let f=1.35+h%3*.7;e.scale.set(c?.92:f,c?11:f,c?.92:f),(Math.abs(e.position.x-960-Ln.x)<130&&Math.abs(e.position.z-Ln.z)<120&&p<202||Fc(e.position.x-960,p,e.position.z)||c&&l&&p<l.y+103&&Math.hypot(e.position.x-960-l.x,e.position.z-l.z)<46)&&e.scale.setScalar(0),e.rotation.z=c?-.09:S*.01+h,e.updateMatrix(),t.setMatrixAt(h,e.matrix)}t.instanceMatrix.needsUpdate=!0}}}var Zc=new W;function bi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Zc.copy(t),Zc[n]=0,Zc.normalize();let c=.5*o/(o+a),h=1-Zc.angleTo(i)/l;return Math.sign(Zc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Xf=class i extends xe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,h=new W(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,g=d.length/6,S=new W,p=.5/o;for(let f=0,x=0;f<d.length;f+=3,x+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[f+0]=h.x*Math.sign(l.x)+c.x*r,d[f+1]=h.y*Math.sign(l.y)+c.y*r,d[f+2]=h.z*Math.sign(l.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/g)){case 0:S.set(1,0,0),m[x+0]=bi(S,c,"z","y",r,n),m[x+1]=1-bi(S,c,"y","z",r,e);break;case 1:S.set(-1,0,0),m[x+0]=1-bi(S,c,"z","y",r,n),m[x+1]=1-bi(S,c,"y","z",r,e);break;case 2:S.set(0,1,0),m[x+0]=1-bi(S,c,"x","z",r,t),m[x+1]=bi(S,c,"z","x",r,n);break;case 3:S.set(0,-1,0),m[x+0]=1-bi(S,c,"x","z",r,t),m[x+1]=1-bi(S,c,"z","x",r,n);break;case 4:S.set(0,0,1),m[x+0]=1-bi(S,c,"x","y",r,t),m[x+1]=1-bi(S,c,"y","x",r,e);break;case 5:S.set(0,0,-1),m[x+0]=bi(S,c,"x","y",r,t),m[x+1]=1-bi(S,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Z1(i){let t,e,n,s=new ie;i.add(s);let r=1925,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=D=>D[Math.floor(o()*D.length)],l=12444410,c=16773836,h=16775402,d=10443584,u=7488308,m=15376737,g=16764809,S=15369877,p=16742500,f=3439757,x=4630174,v=9559504,M=4495029,w=2704760,E=10060749,C=7758762,y=10741741,_=16760644,T=5088889,b=new me({vertexColors:!0,roughness:.89}),R=new fe({vertexColors:!0}),N=new Map,A=[];R.userData.fixture=!0;let O=s,V=[[],[]];function G(){for(let[D,Y]of V.entries()){if(!Y.length)continue;let st=lr(Y),L=new zt(st,D?R:b);L.castShadow=!D,L.receiveShadow=!D,O.add(L),Y.length=0}}function X(D,Y,st,L,q,et){G();let it=O,dt=new ie;return it.add(dt),O=dt,dt.position.set(D,Y,st),dt.rotation.y=L,et&&(dt.userData.action=et),q(),G(),O=it,dt}function U(D,Y,st,L,q,et,it,dt=0,lt=0,_t=!1,St=0,Pt=0){if(![L,q,et].every(It=>Number.isFinite(It)&&It>0&&It<=1500)||it==null)throw new Error("Unexpected furniture dimensions "+[D,Y,st,L,q,et,it].join(","));let Tt=dt?[L,q,et,dt].join(","):"plain";N.has(Tt)||N.set(Tt,dt?new Xf(L,q,et,1,dt):new xe().toNonIndexed());let Wt=N.get(Tt).clone();dt||Wt.scale(L,q,et),lt&&Wt.rotateZ(lt),St&&Wt.rotateX(St),Pt&&Wt.rotateY(Pt),Wt.translate(D,Y,st);let Q=new te(it),Rt=Wt.attributes.position.count,bt=new Float32Array(Rt*3);for(let It=0;It<Rt;It++){let At=_t?1:1-.12*Bt.clamp((Y+.5*q-Wt.attributes.position.getY(It))/q,0,1);bt[It*3]=Q.r*At,bt[It*3+1]=Q.g*At,bt[It*3+2]=Q.b*At}Wt.setAttribute("color",new Qe(bt,3)),V[_t?1:0].push(Wt)}function $(D,Y,st,L,q,et,it=!1){let dt=new zt(new Ae(L,q),it?new fe({map:et}):new me({map:et}));return dt.position.set(D,Y,st),O.add(dt),dt}function ot(D,Y,st,L=!0){let q=document.createElement("canvas");q.width=D,q.height=Y,st(q.getContext("2d"),D,Y);let et=new Cs(q);return et.colorSpace=He,L&&(et.magFilter=Ze),et}let ht=ot(128,128,D=>{let Y=D.createRadialGradient(64,64,0,64,64,64);Y.addColorStop(0,"white"),Y.addColorStop(.55,"#ffffff83"),Y.addColorStop(1,"#ffffff00"),D.fillStyle=Y,D.fillRect(0,0,128,128)},!1);function pt(D,Y,st,L,q=.47,et=1.12){let it=new zt(new Ae(st,L),new fe({map:ht,transparent:!0,color:5318977,depthWrite:!1,opacity:q}));return it.rotation.x=-Math.PI/2,it.position.set(D,et,Y),O.add(it),it}function Ct(D,Y,st,L,q,et){let it=new ec(new Zo({map:ht,blending:wc,color:L,opacity:.46,depthWrite:!1}));if(it.position.set(D,Y,st),it.scale.set(q,q,1),O.add(it),it.userData.fixture=!0,et){let dt=new Mc(L,et,q*2,1.5);dt.position.copy(it.position),O.add(dt),A.push([dt,et,it])}}function Et(D,Y,st,L,q=_,et=!1){U(D,Y,st,L*.48,L*2,L*.4,q,0,0,et),U(D,Y,st,L*2,L*.48,L*.4,q,0,0,et),U(D,Y,st,L*1.1,L*1.1,L*.44,q,0,0,et)}function ct(D,Y,st,L,q=10){let et=0;for(let it=0;it<L;it++){let dt=2+o()*2,lt=q*(.72+.32*o()),_t=a([f,S,p,C,x,m,M,w]);U(D+et,Y+lt/2,st,dt,lt,6,_t,.26),U(D+et,Y+lt*.76,st+3,dt*.8,.86,.28,g),U(D+et,Y+lt*.25,st+3,dt*.8,.42,.3,c),et+=dt+.22}}function xt(D,Y,st,L,q,et=!1){U(D,Y+L*.43,st,1.09*L,L*.9,1.09*L,q,.1*L),U(D,Y+.87*L,st,L*1.25,.22*L,L*1.25,c,.06*L),U(D,Y+.99*L,st,L,.14*L,L,u),U(D,Y+.35*L,st+L*.55,L*.76,L*.08,.18,g);for(let it=0;it<9;it++){let dt=it*2.4,lt=L*(.55+.91*o()),_t=Math.cos(dt),St=Math.sin(dt);U(D+_t*L*.51,Y+L+lt*.45,st+St*L*.42,.35*L,lt*1.19,.43*L,a([T,8042577,3311736,10996310]),.06*L,-_t*.72,!1,St*.51),et&&it%2===0&&(Et(D+_t*L*.73,Y+L+lt,st+St*L*.63,L*.27,it%4===0?S:c),U(D+_t*L*.73,Y+L+lt,st+St*L*.63+.17*L,.16*L,.17*L,.1*L,_))}}function mt(D,Y,st,L){for(let q=0;q<L;q++){let et=D+Math.sin(q*1.3)*1.65;U(et,Y-q*3,st,1.5,4,1.5,3571048),U(et+(q%2?2:-2),Y-q*3,st+.5,4.5,3.9,2.2,a([5745016,9355105,4622704]),.3,q%2?-.55:.55)}}function H(D,Y,st,L,q){let et=Y;for(let it=0;it<q;it++){let dt=Y-8*Math.abs(Math.sin((it+1)/q*Math.PI*2)),lt=L/q,_t=D+it*lt;U(_t+lt/2,(et+dt)/2,st,Math.hypot(lt,dt-et)+.16,.7,.7,u,0,Math.atan2(dt-et,lt)),U(_t+lt,dt-1.18,st,1.3,2.5,1.3,d),it%3===1?Et(_t+lt,dt-4.3,st,3.35,16768884,!0):U(_t+lt,dt-3,st,2.8,3,2.7,16773035,.4,0,!0),Ct(_t+lt,dt-3,st+1,16763242,12),et=dt}}r=1096266248;let j=ot(242,125,(D,Y,st)=>{D.fillStyle="#377b9d",D.fillRect(0,0,Y,st);for(let[L,q]of[[2,"#ffe3a4"],[4,"#6cacc6"],[7,"#f6f1cd"],[8,"#479eb1"],[13,"#79c7c7"],[15,"#a0dcd7"]])D.fillStyle=q,D.fillRect(L,L,Y-L*2,st-L*2);for(let L=10;L<Y-8;L+=10)for(let q of[10,114])D.fillStyle="#f9e8bd",D.fillRect(L,q-1,5,2),D.fillRect(L+2,q-2,1,4);for(let L=0;L<6;L++)for(let q=0;q<10;q++){let et=23+q*21+(L%2?7:0),it=22+16*L;D.fillStyle="#c8ede0",D.fillRect(et,it,8,2),D.fillRect(et+3,it-3,2,8),D.fillStyle="#74c1c6",D.fillRect(et+10,it+6,4,2)}});X(685,0,142,0,()=>{U(0,.42,0,206,.83,135,f,.4);let D=$(0,.88,0,206,135,j);D.rotation.x=-Math.PI/2,D.receiveShadow=!0;for(let Y=-98;Y<=97;Y+=4)U(Y,.45,68.7,2.6,.54,4,c)}).scale.set(1.24,1,1.38),X(685,0,53,0,()=>{pt(0,0,157,71,.68,.13);for(let D of[-1,1])for(let Y of[-1,1])U(52*D,4,17*Y,7,8,7,d,.6);U(0,9,0,126,10,49,C,1.6),U(0,10,0,126.6,1.4,49.6,14726383),U(0,27,-19,121,39,11,C,2);for(let D=-1;D<=1;D++){U(D*35,32,-13,34.8,31,10,13084895,2);for(let Y of[-1,1])U(D*35+Y*8,33,-7.88,2.5,2.5,1.33,16769493,.3,.78);U(D*35,16,6,34.89,7,35,16638421,1.5),U(D*35,15.2,23.51,33,.64,.69,16168628)}for(let D of[-1,1])U(58*D,22,1,13,21,49,E,1.8),U(58*D,32,1,14,5,49,13810924,1.7),U(58*D,19,25.7,7,7,1.1,C,.6,.78),Et(58*D,19,26.8,2.8,_);U(-34,29,1,21,19,8,S,1.7),U(-34,29,5.3,15,12,1.6,16755884,1),Et(-34,29,6.7,5,c);for(let D=0;D<5;D++)U(43,20.12-D*.36,5,15.6,1.7,30-D*1.33,8108750,.2);U(43,14.87,24.2,15.8,13.1,2.71,8108750,.5);for(let D=0;D<6;D++)U(36.6+D*2.56,8.12,24.7,1.4,3.8,1.8,c);U(43,12,25.6,16,1,1,h)},"sofa").scale.set(1.8,1.62,1.57);let P=[];X(380,0,24,0,()=>{pt(0,1,113,48,.5,.15),U(0,27,-6,86,52,6,u);for(let D of[3,20,37,55])U(0,D,0,88,3.3,21,d,.45),U(0,D+1,10,87,1.66,2,m);for(let D of[-41,0,41])U(D,28,0,3.1,52,19,d);U(-20,10.65,2,29,12,14,14258259,.6),U(-20,10.65,9.4,9,3,1.2,g),U(-20,10.65,10,5.5,1.3,1.5,u);for(let{id:D,x:Y,y:st,color:L}of no)P[D]=X(Y,st,5.42,0,()=>{U(0,6,0,1.84,11.6,8,L,.13),U(0,6,4.05,1.8,11.95,.6,L,.12);for(let q of[1.25,2,9.3,10.75])U(0,q,4.39,1.73,.32,.11,_);U(0,6,4.4,1.24,D%2?1.7:1.1,.15,c,0,D%2?0:.78)},"read");xt(-27,56.7,0,8.2,f,!0),U(28,64,0,13,14,10,c,.97),U(28,64,5.4,10.3,11.62,.85,M),Et(28,64,6,3,_),n=X(0,0,0,0,()=>{for(let D=0;D<3;D++){let Y=(D-1)*28;if(U(Y,92,-6.7,23,25,3,d,.3),U(Y,92,-4.86,21,23,1.5,c),U(Y,92,-3.99,17,18,.5,[9862081,4033452,16095109][D]),D===0&&Et(Y,92,-3.2,6.4,_),D===1&&(U(Y-1,91,-3.2,9,6,1,y),U(Y+5,93,-3.2,4,5,1,y),U(Y-3,91,-2.5,1,1,1,w)),D===2)for(let st=-2;st<=2;st++)U(Y+st*2.3,91,-3.3,1.8,10-Math.abs(st)*1.5,1,c,-.19*st)}H(-50,119,-2,115,13),mt(45,112,0,12)})},"read").scale.set(1.48,1.28,1.44),X(534,0,48,0,()=>{pt(0,0,44,34,.56,.15),U(0,3,0,19,5,18,d,1),U(0,5.7,0,14,2.7,12,m),U(0,38,0,2.7,68,2.7,m);for(let D=0;D<5;D++)U(0,63+4*D,0,30-D*3.1,4,26-D*2.4,D===0?_:16770979,.44,0,!0);Et(0,84,0,4.8,_),Ct(0,62,12,16760417,58,286),U(8,57,1,.54,13,.54,d),U(8,50,1,2.6,3.1,2.6,_)},"light").scale.setScalar(1.38);let tt=ot(96,58,(D,Y,st)=>{let L=D.createLinearGradient(0,0,0,st);L.addColorStop(0,"#304776"),L.addColorStop(.49,"#be80a7"),L.addColorStop(.72,"#ffbd88"),L.addColorStop(1,"#406492"),D.fillStyle=L,D.fillRect(0,0,Y,st),D.fillStyle="#fff7c6";for(let q=0;q<35;q++)D.fillRect(o()*Y,o()*27,1,1);for(let q=-10;q<=10;q++){let et=Math.round(Math.sqrt(105-q*q));D.fillRect(63-et,28+q,2*et,1)}D.fillStyle="#314479",D.fillRect(0,37,Y,22);for(let q=0;q<115;q++){let et=o()*Y;D.fillStyle=Math.abs(et-58)<12?"#f3acd0":"#638cc0",D.fillRect(et,38+o()*19,o()*10,1)}D.fillStyle="#20395b";for(let q=0;q<41;q++)D.fillRect(q,Math.round(21+q*.52),1,23);D.fillStyle="#fff2cd",D.fillRect(20,15,5,17),D.fillRect(19,12,7,4),D.fillStyle="#c34956",D.fillRect(18,11,9,2),D.fillRect(20,20,5,4)});X(753,0,259,Math.PI,()=>{pt(0,0,151,48,.65,.15);for(let D of[-1,1])U(51*D,5,1,6,10,17,u);U(0,17,0,116,21,28,d,.7);for(let D of[-1,1])U(38*D,17,14.2,33,17,2.7,m,.6),U(38*D,17,15.7,26,12,1.2,16763785,.42),U(38*D,17,16.8,4,2.8,2.1,d,.55);U(0,17,14,40,17,1.4,u),ct(-16,9,13,6,13.4),U(10,13.7,15,12,6,6,w,.8),U(13,14,18.3,2,1.2,.8,7995374,0,0,!0),U(0,28.3,0,120,3.5,31,g,.75),e=X(0,0,0,0,()=>{for(let D of[-1,1])U(21*D,32,2,5,6,10,u,0,D*-.25);U(0,53,0,65,39,19,12742001,2.5),U(0,53,8.65,63,37,5,16755091,1.7),U(-4,53,11,50,32,3,u,1),U(-4,53,12.7,48,30,1.1,w,.7);for(let D=0;D<10;D++)U(-21+D*4.55,56,-9.7,1.7,16,1,u,.3);U(0,41,-9.7,18,5,1,g),Et(0,41,-10.4,2,S),t=$(-4,53,13.36,45,27,tt,!0);for(let D of[57,64])U(26,D,11.4,5.3,5.3,2.8,g,.97),U(26,D,13,.86,3.48,.58,d,0,-.42);for(let D=0;D<6;D++)U(26,40+D*2,11.48,6.25,.83,.72,d);for(let D of[-1,1])U(5*D,77,0,1,16,1,u,0,-D*.76)}),xt(47,30,0,9.3,15433852);for(let D=0;D<3;D++)U(-45,31.46+D*2.89,1,16.2,2.8,12,[x,p,E][D],.45);Et(-45,44,1,5.85,_)},"tv").scale.set(1.45,1.4,1.31),X(688,0,197,0,()=>{pt(0,0,109,69,.48,1.04);for(let D of[-1,1])for(let Y of[-1,1])U(26*D,9,14*Y,5.7,16.6,5.7,d,.45,D*-.08),U(26.5*D,2.3,14*Y,6.3,2.6,6.3,g,.5);U(0,15.3,0,63,4,40,d,1.4),U(0,18,0,70,4,45,m,1.52),U(0,20,0,68,1.37,43,g,.73),U(-14,20.92,0,38,.65,30,f,.35),U(-14,21.3,0,36,.22,28,l);for(let D of[-12,12])U(-14,21.49,D,35,.26,1.13,M);xt(21,20.72,-8,7,6336165,!0);for(let D=0;D<2;D++)U(21,21.8+D*2.15,7,16,2.1,11,D?p:C,.35,0,!1,0,-.16*D);U(21,22.98,13,11,1.03,1,c)},"tea").scale.set(1.43,1.4,1.11);let at=X(753,0,274,Math.PI,()=>{U(0,116,0,144,5,18,d,.5),U(0,119,0,144,2,19,m,.3),ct(-53,120,0,10,17),xt(47,120,1,11,f,!0),U(7,134,0,25,28,4,u),U(7,134,3,21,24,2,c),Et(7,134,5,8,S),mt(62,120,7,11),mt(57,120,8,8),H(-118,158,0,225,18)}),Mt=X(613,0,197,0,()=>{U(0,5,0,39,8,36,C,2),U(0,8,0,40,2,36,c,.8),U(0,10,0,39,4,35,E,1.8),U(0,12,0,33,.8,30,14993914,.4);for(let D of[-1,1])for(let Y of[-1,1])U(D*18,6,Y*16,3,5,3,_,.7)},"cushion"),wt=X(0,0,0,0,()=>{H(472,161,17,188,12),H(660,161,17,188,12);for(let D of[477,858])mt(D,159,17,14),mt(D+7,156,17,8);for(let D=0;D<20;D++)U(305+33*D,22,8,32,33,2,8897988),U(305+33*D,24,9.3,27,24,1.4,10738894);U(624,42,8,658,5,5,g,.4);for(let D of[492,840])U(D,92,9,5,86,5,g,.3);U(666,48,9,368,4,13,g,.5),X(910,0,12,0,()=>{U(0,114,0,59,4,17,d,.5),U(0,116,0,60,2,19,m),ct(-20,117,1,7,17),xt(16,117,1,8,E,!0),mt(26,116,6,12),mt(21,115,6,8),Et(-4,91,0,12,_),U(-4,106,0,1,16,1,u)})}),vt=X(296,0,0,Math.PI/2,()=>{for(let D of[0,1,2]){let Y=-56-D*46;U(Y,99,0,37,43,4,d,.5),U(Y,99,2,34,39,2,c),U(Y,99,3,29,34,1,[S,M,E][D]),D===1?(U(Y,99,4,17,10,2,y),U(Y+10,104,4,6,5,2,y),U(Y-4,100,5,2,2,1,w)):Et(Y,99,4,10,D?_:h)}H(-192,153,9,188,13),mt(-28,156,8,13),U(-235,149,0,48,16,4,u,.6),Et(-235,149,3,6,_)});G();function k(D,Y,st){t.visible=st;for(let[L,q,et]of A)L.intensity=q*(1+Y*1.8),et.material.opacity=.35+Y*.35}function I(D,Y=480,st=576,L=Math.PI){let q,et=X(Y,0,st,L,()=>{q=D({sub:X,box:U,star:Et,shade:pt,card:$,tex:ot,glow:Ct,pot:xt,vine:mt,fairy:H,books:ct})});return i.add(et),{room:et,...q}}return{root:s,north:wt,west:vt,volumes:P,update:k,furnish:I,cut(D,Y,st){e.visible=!D,n.visible=Y,at.visible=st}}}var bn={blue:{name:"\u6D77\u76D0\u84DD",glaze:"#a4d6e7",shade:"#6ba6cb",rim:"#487ca6",motif:"wave"},pink:{name:"\u6A31\u82B1\u7C89",glaze:"#f5c9d7",shade:"#d795b1",rim:"#ab657f",motif:"flower"},ivory:{name:"\u8D1D\u58F3\u767D",glaze:"#fff3db",shade:"#d8c5ac",rim:"#aa8970",motif:"shell"},lilac:{name:"\u96FE\u7D2B",glaze:"#d8c8f3",shade:"#ac94d6",rim:"#8464a9",motif:"stripe"},mint:{name:"\u8584\u8377\u9752",glaze:"#bde9d9",shade:"#83bead",rim:"#4e967f",motif:"dots"},whale:{name:"\u5C0F\u9CB8\u9C7C",glaze:"#e2f2f9",shade:"#a8c5e7",rim:"#4e6caa",motif:"whale"},star:{name:"\u661F\u5149\u91C9",glaze:"#849bdd",shade:"#4f5f9e",rim:"#434984",motif:"star"},gold:{name:"\u67DA\u5B50\u9EC4",glaze:"#ffe1a1",shade:"#deb176",rim:"#b6814e",motif:"sun"}};function j1(){let i={count:0,batch:0,deadline:0,fish:null,owner:null,styles:{fish:"whale",owner:"pink"},cycle:0},t=[["whale","pink"],["star","gold"],["mint","ivory"],["lilac","blue"]];function e(o,a,l){if(i.count||i.deadline||!Number.isInteger(o)||o<1||o>4)return!1;let[c,h]=t[i.cycle++%t.length],d=Object.hasOwn(bn,a.fish)?a.fish:a.owner===c?"blue":c,u=Object.hasOwn(bn,a.owner)?a.owner:d===h?"ivory":h;return i.styles={fish:d,owner:u},i.deadline=l+45e3,i.batch=o,!0}function n(o){return!["fish","owner"].includes(o)||i[o]||!i.count?!1:(i[o]=i.styles[o],i.count--,!0)}function s(o){return!i.deadline||o<i.deadline?!1:(i.deadline=0,i.count=i.batch,i.batch=0,{fish:n("fish"),owner:n("owner")})}function r(o){return!["fish","owner"].includes(o)||!i[o]?!1:(i[o]=null,!0)}return{pot:i,start:e,serve:n,tick:s,eat:r}}function J1(i){let{glaze:t,shade:e,rim:n}=bn[i],s={blue:"M7 11q2-3 4 0t4 0t4 0",pink:"M10 10l6 3m0-3l-6 3m3-4v5",ivory:"M10 10l3 3 3-3m-3 3V9",lilac:"M8 10l2 3m3-3v3m5-3l-2 3",mint:"M9 11h1m3 1h1m3-1h1",whale:"M9 10q1 5 7 1l2-2m-2 2l-1-2",star:"M13 9v5m-3-3h6",gold:"M10 12q3-5 6 0M9 13h8"}[i];return'<svg viewBox="0 0 26 19" width="38" height="27" aria-hidden="true"><path fill="'+n+'" d="M9 14h8v4H9z"/><path fill="'+e+'" d="M2 6h22l-3 7-5 3h-6l-5-3z"/><path fill="'+t+'" d="M2 6h22l-3 6-5 2h-6l-5-2z"/><ellipse fill="#fffcf5" stroke="'+n+'" cx="13" cy="6" rx="11" ry="2.6"/><path stroke="'+(i==="star"?"#fff3ae":n)+'" stroke-width="1.25" fill="none" stroke-linecap="round" d="'+s+'"/></svg>'}var Qn=8997174,ti=13006158,ei=16760432,wn=16774357,va=16776182,np=12905215,Vi=6928811,ho=3373173,fo=10805186,Fn=16150361,us=16757666,Ma=16764232,qf=11780554,Sa=3621475,ba=6586520;function $1({sub:i,box:t,star:e,shade:n,card:s,tex:r,glow:o,pot:a,vine:l,fairy:c}){let h=[],d,u;function m(T,b,R){t(T,b,R,10,1.8,1.6,Qn,.32),t(T,b,R+1,9,1.5,2,ei,.38)}function g(T,b,R,N,A=1){t(T,b+5*A,R,8*A,10*A,8*A,N,1),t(T,b+10*A,R,9*A,2*A,9*A,Qn,.48),t(T,b+5*A,R+4*A,6*A,4*A,.55,wn,.26),t(T,b+5*A,R+4.4*A,3*A,1*A,.5,ti)}function S(T,b,R,N,A=1){let{rim:O,glaze:V,shade:G}=N;t(T,b+1*A,R,7*A,2*A,7*A,O,.46),t(T,b+2.5*A,R,10*A,2.4*A,10*A,G,.67),t(T,b+4*A,R,13*A,2.25*A,13*A,V,.66),t(T,b+5.4*A,R,14*A,1*A,14*A,O,.3),t(T,b+5.94*A,R,12*A,.35,12*A,wn,.3)}function p(T,b,R,N){t(T,b,R,6,5.8,6,N,1.4),t(T+1,b+3.6,R,1,2,1,Qn),t(T+2,b+4.1,R,3.6,1.45,2,6460233,.28,.38)}let f=r(194,94,(T,b,R)=>{T.fillStyle="#da7650",T.fillRect(0,0,b,R),T.fillStyle="#ffe5b4",T.fillRect(2,2,b-4,R-4);for(let N=0;N<9;N++)for(let A=0;A<19;A++)T.fillStyle=["#fff2d5","#ffc093","#ef977d"][A%2+N%2],T.fillRect(2+A*10,2+N*10,10,10);T.strokeStyle="#fff4d3",T.lineWidth=1,T.strokeRect(5,5,b-10,R-10);for(let N=7;N<b-6;N+=10)for(let A of[7,87])T.fillStyle="#fff3be",T.fillRect(N-2,A,5,1),T.fillRect(N,A-2,1,5)}),x=s(100,1,144,151,126,f);x.rotation.x=-Math.PI/2,x.receiveShadow=!0;for(let T=27;T<=174;T+=4)for(let b of[80,208])t(T,.55,b,2.6,.82,5,wn);let v=i(123,0,0,0,()=>{t(0,48,10,171,4,20,ei,.68);for(let T of[-1,1]){t(T*81,91,9,5,92,4,ti),t(T*78,91,11,2,85,4,ei);for(let b=0;b<3;b++)t(T*(75-b*5),102,13,5,62-b*12,4,b%2?wn:us,.4);a(T*63,50,14,8.4,T===1?ho:Fn,!0)}t(0,138,10,177,5,9,Qn,.64);for(let T=-8;T<=8;T++)t(T*9.6,128,13,9.58,T%2?17:14,7,T%2?us:wn,.85);c(-91,154,14,190,18)}),M=i(0,0,0,0,()=>{t(25,94,9,29,30,4,ti,1),t(25,94,11,24,25,2,wn),t(25,99,13,2,10,2,Sa),t(29,94,13,10,2,2,Sa),e(25,94,14,2,Fn);for(let T=0;T<4;T++)t(25+10*Math.cos(T*1.571),94+10*Math.sin(T*1.571),12.7,2,2,1,Qn)}),w={};i(241,0,39,0,()=>{n(0,0,74,62,.55,.2),t(0,58,-21,54,116,6,ho,1);for(let T of[-25,25])t(T,58,-1,4,116,36,Vi,1);for(let T of[2,76,114])t(0,T,-1,48,4,36,Vi,1);t(0,58,-17,46,108,2,np);for(let T of[25,49,94])t(0,T,0,46,2,33,va,.48);for(let T=0;T<4;T++)g(-16+10*T,50,6,[us,ei,Vi,Fn][T]),S(-12+24*(T%2),T<2?78:95,3,T%2?bn.blue:bn.mint);for(let T=0;T<5;T++)p(-16+T*8,30,4,T%2?Fn:Ma);t(0,13,2,44,17,29,np,1),t(0,14,17,22,2,2,va);for(let[T,b,R]of[["fridge",39,73],["freezer",96,38]]){let N=i(27,b,22,0,()=>{t(-27,0,0,54,R,9,fo,1.8),t(-27,0,-4,50,R-4,2,va,.72),t(-46,0,6,3,R*.5,3,wn,.65);for(let A of[-1,1])t(-46,A*R*.22,7,4,3,3,ti,.47);if(T==="fridge"){t(-20,12,5,19,23,1,va,0,-.13),e(-20,22,6,3,Fn);for(let A=0;A<4;A++)t(-20,17-A*3,5.7,A%2?9:11,.85,.44,ba,0,-.13)}else e(-13,-4,6,5,Ma),e(-26,4,6,3.7,us)},T);w[T]={hinge:N,value:0,goal:0}}a(-6,116,4,9,wn,!0),g(11,116,5,Fn,1.14)},"fridge");function E(T){return w[T]?(w[T].goal=1-w[T].goal,!0):!1}function C(T){for(let b of Object.values(w)){let R=b.goal-b.value;b.value+=Math.sign(R)*Math.min(Math.abs(R),T/.72),b.hinge.rotation.y=Math.PI*.5*b.value**2*(3-2*b.value)}}i(112,0,32,0,()=>{n(0,0,262,56,.54,.19),t(0,17,0,235,33,35,Qn,.8);for(let T=-3;T<=3;T++){let b=T*33;if(t(b,17,18,32,29,3,Vi,.77),t(b,17,19.5,28,25,2,fo,.57),T%2===0){for(let R of[9,18])t(b,R,20.6,28,.94,1,Vi);for(let R of[6,14,24])m(b,R,21)}else m(b,24,21)}t(0,33,0,239,5,41,ti,.92),t(0,36,0,241,3,42,wn,.83),t(-66,18,21,35,30,4,ba,1),t(-66,15,24,31,19,3,Sa,.75),t(-66,15,25.6,25,13,.5,Qn),t(-66,17,26,21,1.1,.55,ei);for(let T=-1;T<=1;T++)t(-66+T*10,29,24,4,4,3,wn,.53);t(-66,38.5,0,35,2,29,Sa,.6),t(-66,41,0,22,4,19,ba,.47),t(-66,46,0,23,10,20,Fn,1.6),t(-66,52,0,25,2,21,wn,.73),t(-66,54,0,20,2,17,Fn,.73),t(-66,56,0,6,4,5,Qn,.83);for(let T of[-1,1])t(-66+13*T,48,0,5,3,5,Qn,.5);t(-14,38,-1,38,1.1,27,qf,.56),t(-14,38.7,-1,34,.7,23,ba),t(-14,39,-1,29,.55,18,np),t(-14,46,-14,3,17,3,qf),t(-14,55,-9,3,3,13,qf),t(-14,52,-3,3,6,3,qf),t(-8,40,-14,3,5,3,Vi),g(16,37.6,-6,us),g(26,37.6,-6,ei,.86),a(98,37.6,-3,9.5,Fn,!0);for(let T=0;T<5;T++)t(38,45,-9+T*3,1.5,14,2,ti,0,-.15);t(38,42,0,10,9,11,Vi,.45)}).scale.set(.823,1.13,1.1),i(257,0,167,-Math.PI/2,()=>{n(0,0,112,69,.51,.28),t(0,15,0,105,30,39,Qn,.75);for(let T=-1;T<=1;T++)t(T*34,16,20,33,27,3,Vi,1),t(T*34,16,22,29,23,2,fo,1),m(T*34,22,24);t(0,30,1,108,4,43,ti,.84),t(0,33,2,110,3,47,wn,.84),g(-42,34.5,6,ei,1.25),a(43,34.5,-6,8,Fn,!0)}).scale.x=.73,i(247,34.5,164,-Math.PI/2,()=>{t(0,1,0,29,3,25,ba,1),t(0,11,0,34,20,28,va,2.2),t(0,6,0,34.35,2,28.4,ei,.64);for(let T of[-1,1])t(T*18,15,0,5,5,8,ti,.83);t(0,12,14,20,9,2,us,1),t(0,13,15.3,15,5,1,Sa,.5);for(let T=-2;T<=2;T++)t(2.3*T,13,16,1.4,2.2,.6,fo,0,0,!0);u=i(0,8,15.6,0,()=>t(0,0,0,4,2,1,Fn,0,0,!0)),t(0,21,0,31,1,25,Sa,.3),t(0,21.5,0,28,1,22,wn),d=i(0,21,-13,0,()=>{t(0,1,13,36,4,30,ti,1),t(0,4,13,34,4,28,us,1.65),t(0,7,13,14,3,6,wn,.6),t(10,6,9,4,1,4,ba)});for(let T=0;T<9;T++)h.push(i(0,0,0,0,()=>t(0,0,0,2.5,3,2.5,va,.33,0,!0)))},"cook").scale.set(1,.85,1);let y=i(270,0,167,-Math.PI/2,()=>{t(0,86,0,103,4,17,ti,.55),t(0,88,0,104,1.7,18,ei);for(let T=0;T<4;T++)g(T*13-13,89,0,[Vi,Fn,us,Ma][T],1+.2*(T%2));a(39,89,0,9,ho),l(42,94,7,9),l(35,91,8,6),t(-34,96,0,17,15,13,ei,.77),t(-34,104,0,19,3,15,Qn,.35),e(-34,96,7,4,wn),c(-48,119,5,103,10)});y.scale.x=.74;let _=i(267,0,243,-Math.PI/2,()=>{n(0,0,113,65,.48,1.01),t(0,21,0,88,40,25,ho,1),t(0,43,0,93,4,31,ei,.6);for(let T=-1;T<=1;T++)t(T*29,21,13,27,36,3,Vi,.76),t(T*29,21,15,23,31,2,fo,.6),m(T*29,31,17);t(0,68,-10,88,52,5,ti);for(let T of[-43,43])t(T,70,0,4,51,26,ti,.48);for(let T of[67,92])t(0,T,0,92,3,27,ei,.47);Object.values(bn).forEach((T,b)=>{let R=b%4*20-30,N=b<4?45:68.6;S(R,N,4,T),S(R,N+4,4,T)}),a(-30,93.5,0,8,wn),l(-37,97,15,7),g(10,94,1,us),g(24,94,1,Ma,1.3),c(-49,119,0,99,10)},"bowls").scale.x=.71;return i(215,0,258,0,()=>a(0,0,0,14,ho,!0)),i(125,0,104,0,()=>{n(0,0,55,44,.48,1.4);for(let T of[-13,13])for(let b of[-10,10])t(T,9,b,5,16,5,Qn,.4);t(0,16,0,39,5,31,ti,1),t(0,19,0,37,4,30,Vi,1),t(0,21,0,35,2,28,fo,.67)},"eat"),i(100,0,154,0,()=>{n(0,0,127,67,.58,1.1);for(let T of[-32,32])for(let b of[-13,13])t(T,12,b,6,22,6,Qn,.52),t(T,4,b,6.5,3,6.5,ei);t(0,20,0,82,6,39,ti,1),t(0,24,0,88,4,44,ei,1),t(0,26,0,86,1.1,42,16768926,.55);for(let T of[-1,1]){let b=T*21;t(b,26.85,0,32,.67,27,T<0?ho:Fn,.39),t(b,27.25,0,30,.3,25,T<0?fo:us);for(let R of[-1,1])t(b,27.47,R*10,29,.21,.81,wn);if(T<0)for(let R=0;R<2;R++)t(b+10+R*1.7,28,0,1,1,18,Qn)}a(0,26.6,-12,5.9,ho,!0),S(0,26.55,11,bn.ivory,.82),p(-2,33,11,Fn),p(3,34,11,Ma)},"eat").scale.set(1.2,1.28,1.17),i(166,42.55,29,0,()=>{S(0,0,0,bn.gold,1.43),p(-4,10,1,Fn),p(3,10,2,Ma),p(0,12,-2,Fn)}),{toggle:E,swing:C,doors:w,windowTrim:v,upper:M,shelf:y,pantry:_,update:(T,b,R)=>{u.visible=b,d.rotation.x=-R*1.14;for(let[N,A]of h.entries()){let O=(T*.57+N/9)%1;A.visible=b||R>.35,A.position.set(8+Math.sin(N+O*6)*4,27+O*28,Math.sin(N*1.3)*5),A.scale.setScalar(Math.sin(O*Math.PI)*(1+O*.76))}}}}var{PI:tn,sin:Gi,atan2:K1,cos:ip}=Math,{lerp:bM,smootherstep:On}=Bt,de=(...i)=>new W(...i),jc=i=>document.querySelector(i),Jc=(i,t,e,n,s)=>On(i,t,e)*(1-On(i,n,s));function Q1(i,t){let e=new ie,n=new ie;e.userData.action=t==="owner"?"owner":"eat",i.add(e),e.add(n);function s(S,p,f,x,v,M=e){let w=new zt(new ts(p,f,x,12),new me({color:v}));return w.position.y=S,M.add(w),w}let r=s(-3.44,4.2,4.2,1.3,16777215),o=s(-1.72,6.9,4.4,2.5,16777215),a=s(.5,7.52,6.9,2.1,16777215),l=s(1.68,7.62,7.55,.55,16777215);s(1.98,7.05,7.05,.18,16776175),n.position.y=2.1,s(1,5.4,6.76,2,16775395,n);for(let S=0;S<32;S++){let p=Math.sqrt(S/32)*5.6,f=s(2.63-.028*p*p,.89,.87,1.3,S%4?16776694:16771782,n);f.position.x=p*ip(S*2.4),f.position.z=p*Gi(S*2.4),f.scale.z=.77}let c=new ie;e.add(c);let h={whale:["    #","### #"," ### "],blue:[" #  #","# ## "],mint:["# # #"],pink:["  #  "," ### ","  #  "],ivory:["# # #"," ### "],lilac:["# # #","# # #","# # #"],star:["  #  ","#####"," # # "],gold:[" ### ","#   #"]},d=new xe(.85,.86,.5),u=new me,m="";function g(S){if(m===S)return;m=S;let p=bn[S];for(let[f,x]of[[r,"rim"],[o,"shade"],[a,"glaze"],[l,"rim"]])f.material.color.set(p[x]);c.clear(),u.color.set(S==="star"?16771989:p.rim);for(let f=0;f<4;f++)h[S].forEach((x,v)=>[...x].forEach((M,w)=>{if(M!=="#")return;let E=new zt(d,u),C=f*tn/2+(w-2)*.112;E.position.set(7.25*Gi(C),1.09-.77*v,7.25*ip(C)),E.rotation.y=C,c.add(E)}))}return{root:e,rice:n,glaze:g}}function tg(i,t){let e=i.furnish($1),{room:n}=e,s=hn(!1),r=1.46,o=new an(s),a={},l={};s.scale.setScalar(r),n.add(s),s.userData.action="wave",s.traverse(L=>{L.name&&(a[L.name]=L)});for(let L of s.children)L.isMesh&&L.name!=="Xihe"&&(L.visible=!1);for(let L of s.animations){let q=l[L.name]=o.clipAction(L);q.play(),q.weight=0,q.paused=!0}let c=new zt(new Ae(72,45),new fe({map:t,transparent:!0,depthWrite:!1,color:3746896,opacity:.5}));c.rotation.x=-tn/2,n.add(c);let{pot:h,start:d,serve:u,tick:m,eat:g}=j1(),S=!1,p=[],f=null,x=0,v={owner:Q1(n,"owner"),fish:Q1(n,"fish")},M=new ie,w=new ie;n.add(M),M.add(w);function E(L,q,et,it,dt,lt,_t){let St=new zt(new xe(it,dt,lt),new me({color:_t}));St.position.set(0,q,et),L.add(St)}E(M,0,6,1.9,1.4,18,12085308),E(M,0,15,5.6,1.5,6.3,15245409),E(w,1.7,15,4.8,2.3,5.6,16774877),E(w,3,15,3,1.1,4,16776693);let C=a.Spoon.clone(),y=a.Bite.clone();n.add(C,y);let _={fish:de(125,39.4,145),owner:de(74,39.4,160)},T=de(110,36.4,147),b={q:{}},R=[];for(let L of["Arm_L","Arm_R","Elbow_L","Elbow_R","Head"]){let q=a[L].quaternion;b.q[L]=q,R.push([q,q.clone()])}let N=de(182,1,191),A=de(210,1,164),O=de(125,22,104),V=de(169,1,95),G=[],X={fish:"auto",owner:"auto"},U=null,$=0,ot=-.46,ht="",pt="",Ct=2,Et=0,ct={fish:!1,owner:!1},xt=Date.now();s.position.copy(N);let mt=(L,q,et,it,dt,lt)=>G.push({name:L,duration:q,clip:et,note:it,frame:dt,done:lt});function H(L,q){let et,it;mt("walk",0,"Walk",q,dt=>{if(!et){let{x:Pt,z:Tt}=s.position;et=ls(Pt,Tt,ot);let Q=Math.min(Pt,L.x)<159&&Math.max(Pt,L.x)>159&&Math.min(Tt,L.z)<190?[[183,211]]:[],[Rt,bt]=Q[0]||[Pt,Tt];it=[L.x,L.z,K1(L.x-Rt,L.z-bt)],U.duration=et.approach(it,76,Q)}let[lt,_t,St]=et.sample(dt,it);s.position.set(lt,1,_t),ot=St})}function j(L,q){let et;mt("turn",.43,"Idle",q,it=>{et??=ot,ot=et+K1(Gi(L-et),ip(L-et))*On(it,0,1)})}function K(){for(let L of Object.values(e.doors))L.goal=0;return Object.values(e.doors).every(L=>L.value===0)}function nt(L,q=!1){let et=L==="owner";et?(H(de(74,1,202),"\u8D70\u5230\u4E3B\u4EBA\u7684\u9910\u4F4D"),j(tn,"\u62FF\u8D77\u996D\u7897")):(H(de(169,1,145),"\u6536\u597D\u7A7A\u7897"),j(-tn/2,"\u62FF\u8D77\u7A7A\u7897")),mt("pickup",.95,"Idle",q?"\u6536\u597D\u7559\u996D":"\u6536\u8D77\u7A7A\u7897",it=>{f={id:L,save:q,from:_[L],amount:On(it,0,1)}}),et&&H(de(181,1,210),"\u7AEF\u7A33\u996D\u7897"),H(de(181,1,90),"\u7ED5\u8FC7\u9910\u684C"),H(q?de(231,1,91):de(101,1,79),q?"\u628A\u996D\u653E\u8FDB\u51B0\u7BB1":"\u628A\u7A7A\u7897\u9001\u5230\u6C34\u69FD"),j(tn,q?"\u6253\u5F00\u51B7\u85CF\u5BA4":"\u653E\u5230\u6C34\u69FD\u91CC"),q&&mt("open",.8,"Idle","\u6253\u5F00\u51B7\u85CF\u5BA4",()=>e.doors.fridge.goal=1),mt("wash",1.8,"Idle",q?"\u76D6\u597D\u7559\u996D\uFF0C\u51B7\u85CF\u4FDD\u5B58":"\u51B2\u6D17\u7A7A\u7897",it=>{f.from=q?de(232,54,48):de(100,48,35),f.amount=1-On(it,0,.68)},()=>{q&&p.push(h.owner),g(L),ct[L]=!1,f=null,K()})}function P(){H(de(230,1,91),"\u53BB\u53D6\u7559\u996D"),j(tn,"\u6253\u5F00\u51B0\u7BB1"),mt("open",.85,"Idle","\u6253\u5F00\u51B7\u85CF\u5BA4",()=>e.doors.fridge.goal=1),mt("unpack",1,"Idle","\u53D6\u56DE\u7559\u996D",L=>{h.owner||(h.owner=p.shift()),f={id:"owner",save:!0,from:de(232,54,48),amount:On(L,0,1)}},K),H(de(185,1,93),"\u7AEF\u7A33\u996D\u7897"),H(de(185,1,211),"\u7ED5\u8FC7\u9910\u684C"),H(de(74,1,202),"\u7AEF\u5230\u9910\u684C"),j(tn,"\u653E\u597D\u996D\u7897"),mt("unpack",1,"Idle","\u7ED9\u4E3B\u4EBA\u6446\u597D\u7559\u996D",L=>{f.from=_.owner,f.amount=1-On(L,0,1)},()=>{ct.owner=!0,f=null})}function B(){h.deadline||h.count||h.owner||h.fish||(H(A,"\u53BB\u6309\u7535\u996D\u9505"),j(tn/2,"\u51C6\u5907\u716E\u996D"),mt("press",1.18,"Idle","\u6309\u4E0B\u716E\u996D\u952E",null,()=>d(Ct,X,xt)))}function J(L){let q=L==="fish",et=q?"\u7ED9\u963F\u6C50\u76DB\u996D":"\u7ED9\u4E3B\u4EBA\u7559\u4E00\u7897";H(A,et),j(tn/2,et),mt("scoop",2.1,"Idle",et,it=>{Et=Jc(it,0,.23,.78,1)},()=>{ht=L,Et=0}),G.at(-1).who=L,q?(H(de(178,1,145),et),j(-tn/2,et)):(H(de(188,1,212),et),H(de(74,1,205),et),j(tn,et)),mt("place",1.22,"Idle",et,null,()=>{ct[L]=!0,ht=""}),G.at(-1).who=L}function tt(){if(!h.fish){if(!u("fish"))return;J("fish")}H(V,"\u53BB\u5C0F\u51F3\u5B50\u4E0A\u5750\u597D"),j(0,"\u5750\u4E0B\u6765\u5403\u996D");let L=q=>{let et=On(q,0,1);s.position.lerpVectors(V,O,et),s.position.y+=8*Gi(tn*et)};mt("sit",1.1,"SitDown","\u5750\u4E0B\u6765\u5403\u996D",L),mt("meal",6.1,"Eat","\u963F\u6C50\u5728\u5403\u5927\u7C73\u996D",null,()=>{f={id:"fish",from:_.fish,amount:0,save:!1}}),mt("rise",1.1,"StandUp","\u5403\u9971\u5566",q=>L(1-q)),nt("fish")}function Z(L){if(!U&&!G.length&&e.toggle(L)){x=0;return}if(L==="bowls"){k();return}U||G.length||(L==="save"&&h.owner&&nt("owner",!0),L==="retrieve"&&!h.owner&&p.length&&!h.deadline&&!S&&P(),L==="cook"&&B(),L==="eat"&&tt(),L==="owner"&&(h.owner?(f={id:"owner",from:_.owner,amount:0,save:!1},nt("owner")):u("owner")&&J("owner")),L==="wave"&&mt("wave",3.25,"Wave","\u963F\u6C50\u5411\u4F60\u6325\u6325\u624B"))}function F(L,q,et=Date.now(),it=!0){if(xt=et,e.swing(L),(x+=L)>12&&!U&&K(),h.deadline&&xt>=h.deadline&&(h.count=h.batch,h.batch=0,h.deadline=0,S=!0),!it)return;if(S&&!U&&!G.length){S=!1;let Vt=u("fish");u("owner")&&J("owner"),Vt&&J("fish")}!U&&G.length&&(U=G.shift(),$=0,pt=""),$+=L;let dt=U?.name,lt=U?.clip||"Idle",_t=l[lt].getClip().duration,St=U?Math.min(1,$/(U.duration||99)):0;U?.frame?.(St,L);for(let[Vt,Xt]of R)Vt.copy(Xt);for(let[Vt,Xt]of Object.entries(l))Xt.weight=bM(Xt.weight,+(Vt===lt),L?1-Math.exp(-L*30):1),Vt===lt&&(Xt.time=lt==="Idle"||lt==="Walk"?$*(lt==="Walk"?2.38:1)%_t:St*(_t-1e-4));o.update(0);for(let[Vt,Xt]of R)Xt.copy(Vt);let Pt=dt==="meal",Tt=dt==="scoop",Wt=dt==="place",Q=Tt||ht||f?.amount,Rt=U?.who||ht||f?.id,bt=f?f.amount:Tt?On(St,0,.3):Wt?1-On(St,.26,.87):ht?1:0,It=Jc(St,.34,.65,.71,.93),At=de(6.2-1.9*It,30.8+2.6*Gi(It*tn),12.2-1.35*It);if(Pt){a.Hips.position.y=2.46;for(let Vt of["L","R"])a["Leg_"+Vt].rotation.set(-tn/2,0,0);a.Hem.rotation.x=-.47,a.Tail.rotation.x=.33}else if(dt==="press")ur(b,"R",de(-3,30,13),Jc(St,.05,.46,.59,.98));else if(Tt){let Vt=On(St,.73,1);ur(b,"L",At.clone().lerp(de(5.8,24,11),Vt),bt),ur(b,"R",de(-10+4.2*Vt,26-2*Vt,11.4),bt),a.Head.rotation.x=.12*bt}else if(Q){let Vt=Wt?Jc(St,0,.38,.66,1):0;for(let Xt of["L","R"])ur(b,Xt,de((Xt==="L"?1:-1)*5.8,23.9+4.4*Vt,11+1.65*Vt),Wt?1-On(St,.56,1):bt);a.Head.rotation.x=.115*bt}s.rotation.y=ot,s.updateMatrixWorld(!0),c.position.set(s.position.x,1.3,s.position.z),c.visible=!["sit","meal","rise"].includes(dt);function gt(Vt){return Vt.multiplyScalar(r).applyQuaternion(s.quaternion).add(s.position)}if(M.visible=Tt&&St>.17&&St<.87,M.visible){M.position.copy(gt(At));let Vt=de(238,54,164).lerp(de(226,43,175),It);Vt.y+=7*Gi(It*tn),M.quaternion.setFromUnitVectors(de(0,0,1),Vt.sub(M.position).normalize()),w.visible=St>.335&&St<.65}let kt=Pt?Jc(St,0,.19,.82,1):0;for(let Vt of["owner","fish"]){let{root:Xt,rice:on,glaze:un}=v[Vt],Ut=Q&&Vt===Rt;if(Xt.visible=f?.id===Vt||ct[Vt]||!!Ut||!!(h[Vt]&&G.find(Jt=>Jt.name==="scoop")?.who===Vt&&!Tt&&!ht),!!Xt.visible)if(un(h[Vt]),Xt.position.copy(_[Vt]),Xt.rotation.y=0,on.scale.y=1,f?.id===Vt)on.scale.y=f.save?1:.001,Xt.position.copy(f.from).lerp(gt(de(0,27,13)),f.amount),Xt.position.y+=8*Gi(tn*f.amount);else if(Ut){let Jt=gt(de(0,24.3,12.5));Tt?(Xt.position.set(240,38.7,189).lerp(de(226,39,175),bt).lerp(Jt,On(St,.73,1)),Xt.position.y+=3*Gi(tn*bt),on.scale.y=Math.max(.001,On(St,.59,.72))):(Xt.position.lerp(Jt,bt),Wt&&(Xt.position.y+=6*Gi(bt*tn))),Xt.rotation.y=ot}else ct[Vt]?Vt==="fish"&&Pt&&(Xt.position.lerp(gt(a.Bowl.position.clone().add(de(0,-7.945,1.1))),kt),Xt.position.y+=5*Gi(tn*kt),on.scale.y=Math.max(.001,1-.48*On(St,.26,.4)-.52*On(St,.57,.76))):(Xt.position.set(240,38.7,189),on.scale.y=.001)}C.visible=!0,C.position.copy(T),C.rotation.set(0,tn/2,0),C.scale.setScalar(r),y.visible=!1,Pt&&(C.position.lerp(gt(a.Spoon.position.clone().add(de(0,-7.945,1))),kt),C.position.y+=4*Gi(tn*kt),C.quaternion.slerp(a.Spoon.quaternion,kt),y.visible=a.Bite.scale.x>.01,y.scale.copy(a.Bite.scale).multiplyScalar(r),y.position.copy(gt(a.Bite.position.clone().add(de(0,-7.945,1)))));let Kt=dt==="wave"||Pt&&St>.75?"happy":q%5>4.89?"blink":"calm";s.userData.face!==Kt&&(s.expression(Kt),s.userData.face=Kt),e.update(q,!!h.deadline,Et),U&&St>=1&&(U.done?.(),U=null,$=0)}let at=jc("#kitchen"),Mt=jc("#china"),wt=Object.fromEntries([...at.querySelectorAll("[data-k]")].map(L=>[L.dataset.k,L])),vt=jc("#portion");vt.onchange=()=>{Ct=Number(vt.value)};for(let[L,q]of Object.entries(wt))q.onclick=()=>Z(L);function k(){Mt.querySelector("section").replaceChildren();for(let[L,q]of[["fish","\u963F\u6C50"],["owner","\u4E3B\u4EBA"]]){let et=document.createElement("div"),it=document.createElement("h3");it.textContent=q,Mt.querySelector("section").append(it,et);for(let dt of["auto",...Object.keys(bn)]){let lt=document.createElement("button");lt.innerHTML=dt==="auto"?"\u968F\u963F\u6C50\u9009":J1(dt)+bn[dt].name,lt.setAttribute("aria-pressed",String(X[L]===dt)),lt.onclick=()=>{X[L]=dt;for(let _t of et.children)_t.setAttribute("aria-pressed",String(_t===lt))},et.appendChild(lt)}}Mt.open||Mt.showModal()}function I(){return h.fish&&!ct.fish||h.owner&&!ct.owner}function D(){jc("#kLight").textContent=document.body.classList.contains("dark")?"\u767D\u5929":"\u591C\u706F";let L=!!U||!!G.length,q=Math.max(0,Math.ceil((h.deadline-xt)/1e3)),et=L||!!(h.deadline||h.count||h.fish||h.owner);wt.cook.disabled=vt.disabled=et,wt.eat.disabled=L||!(h.fish||h.count),wt.owner.disabled=L||!(h.owner||h.count),wt.owner.textContent=h.owner?"\u5403\u6211\u7684\u996D":h.count?"\u7ED9\u4E3B\u4EBA\u76DB\u996D":"\u6211\u7684\u996D",wt.save.hidden=!ct.owner||L,wt.retrieve.hidden=!p.length||!!h.owner||L||!!h.deadline||S,wt.retrieve.textContent="\u53D6\u56DE\u7559\u996D\uFF08"+p.length+"\uFF09",wt.wave.disabled=L,wt.cook.textContent=h.deadline?"\u716E\u996D\u4E2D "+q+" \u79D2":"\u716E\u996D";let it=I()?"\u6B63\u5728\u76DB\u996D":h.deadline?"\u6B63\u5728\u716E "+h.batch+" \u7897":h.count?"\u9505\u91CC\u4F59 "+h.count+" \u7897":h.fish||h.owner?"\u5DF2\u76DB\u597D":"\u9505\u91CC\u6CA1\u996D",dt=[ct.fish?"\u963F\u6C50 \xB7 "+bn[h.fish].name:"",ct.owner?"\u4E3B\u4EBA \xB7 "+bn[h.owner].name:""].filter(Boolean).join("\u3000");jc("#hint").textContent=[U?.note||dt||pt||"\u6696\u6A58\u53A8\u623F",it].join("\u3000\xB7\u3000"),document.documentElement.dataset.kitchen=U?.name||"idle"}function Y(){let L={...h};return f&&!f.save&&(L[f.id]=null),{stock:L,stored:[...p],prefs:{...X},warm:S,count:Ct}}function st(L){let q=L?.stock;if(!q||![q.count,q.batch].every(dt=>Number.isInteger(dt)&&dt>=0&&dt<=4)||!Number.isFinite(q.deadline))return;let et=dt=>Object.hasOwn(bn,dt),it=dt=>et(dt)?dt:null;Object.assign(h,{count:q.count,batch:q.batch,deadline:q.deadline,cycle:Number(q.cycle)||0});for(let dt of["fish","owner"])h[dt]=it(q[dt]),ct[dt]=!!h[dt],h.styles[dt]=it(q.styles?.[dt])||h.styles[dt],X[dt]=it(L.prefs?.[dt])||"auto";p=Array.isArray(L.stored)?L.stored.filter(et):[],S=!!L.warm&&h.count>0,[1,2,3,4].includes(L.count)&&(Ct=L.count,vt.value=String(Ct)),F(0,0,Date.now(),!1)}return{snapshot:Y,restore:st,closeDoors:K,get warm(){return S},get pot(){return h},enter(L,q,et){s.position.set(L,1,q),ot=et,pt=""},get inAction(){return!!(U||G.length)},doors:e.doors,room:n,fish:s,shade:c,action:Z,update:F,ui:D,cut(L,q){e.upper.visible=e.windowTrim.visible=L,e.shelf.visible=q},get active(){return!!(U||G.length||h.deadline||S||Object.values(e.doors).some(L=>L.value||L.goal))}}}var ne=i=>document.querySelector(i),xs=ne("canvas"),br=new yf({canvas:xs,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),$e=new Ka,Hi=new ir(-1,1,1,-1,1,6600),$c=new xn(74,1,1,4e3),gi=new Sc(16772566,2.05);gi.position.set(990,970,665);gi.target.position.set(648,0,288);gi.castShadow=!0;Object.assign(gi.shadow.camera,{left:-900,right:900,top:750,bottom:-750,near:2,far:2400});gi.shadow.mapSize.set(2048,2048);gi.shadow.normalBias=1;gi.shadow.bias=-15e-5;br.shadowMap.enabled=!0;br.shadowMap.type=Hr;br.shadowMap.autoUpdate=!1;$e.add(gi,gi.target,new yc(16776447,16771311,1.94));var Hs=Math.PI,uo=Math.sin,ds=Math.cos,eg=76,ug=()=>(eg=eg*16807%2147483647)/2147483647,wM=i=>i[Math.floor(ug()*i.length)],Qc=16775399,ps=16770490,tu=12218951,Ta=14786144,Aa=16761204;var dg=4215666;var TM=3379100,op=7852223,ap=12380906,pg=15370134;var AM=11899864;var EM=5086313,CM=11458133,ng=16763730,RM=new me({roughness:.91}),mg=new xe,IM=new ts(.5,.5,1,32),PM=new gc(.5,10,7),De=$e,tl=new Map,Kc=new Fe;function Mr(i,t,e,n,s){let r=De,o=new ie;return r.add(o),o.position.set(i,t,e),o.rotation.y=n,De=o,s(),De=r,o}function Ht(i,t,e,n,s,r,o,a=0,l=0,c=0,h=mg){if(o==null||!(Math.min(n,s,r)>0)||Math.max(n,s,r)>1500)throw Error([i,t,e,n,s,r,o]);tl.has(De)||tl.set(De,new Map);let d=tl.get(De);d.has(h)||d.set(h,[]),Kc.position.set(i,t,e),Kc.rotation.set(l,a,c,"YXZ"),Kc.scale.set(n,s,r),Kc.updateMatrix(),d.get(h).push([Kc.matrix.clone(),o])}function LM(){for(let[i,t]of tl)for(let[e,n]of t){let s=new Ni(e,RM,n.length);n.forEach(([r,o],a)=>{s.setMatrixAt(a,r),s.setColorAt(a,new te(o))}),s.castShadow=s.receiveShadow=!0,i.add(s)}tl.clear()}function dp(i,t,e,n,s,r){Ht(i,t,e,n,s,n,r,0,0,0,IM)}function DM(i,t,e,n,s){Ht(i,t,e,n,n,n,s,0,0,0,PM)}function gg(i,t=128,e=128){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Cs(n);return s.colorSpace=He,s}var Ws=gg(i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"white"),t.addColorStop(.5,"#ffffff90"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)});function UM(i,t,e,n,s=.32,r=.39){let o=new zt(new Ae(e,n),new fe({map:Ws,color:4731978,transparent:!0,opacity:s,depthWrite:!1}));o.position.set(i,r,t),o.rotation.x=-Hs/2,De.add(o)}function eu(i,t,e,n=16){Ht(i,t+n*.6,e,n*1.42,n*1.2,n*1.42,Ta),Ht(i,t+n*1.1,e,n*1.62,n*.29,n*1.62,ps);for(let s=0;s<10;s++){let r=s*2.4;Ht(i+uo(r)*n*.56,t+n*(1.65+s*.074),e+ds(r)*n*.56,n*.53,n*1.64,n*.45,wM([CM,EM,6927224]),r,.5+s*.06)}}var Ti=[["\u5367\u5BA4",0,0,288,288,15655674],["\u5BA2\u5385",288,0,672,288,16769980],["\u6D74\u5BA4",0,288,192,288,12904945],["\u53A8\u623F",192,288,288,288,16768422],["\u7384\u5173",480,288,144,288,15853006],["\u6E38\u4E50\u56ED",624,288,336,288,16766669],["\u9662\u5B50",960,0,vi,576,10141304]],pp=new ie,mp=new ie;$e.add(pp,mp);De=mp;Ht(793,-14,433,350,26,302,4349554);Ht(793,-7,433,350.2,7,302.2,14852191);var gp=new ie,xp=new ie;$e.add(gp,xp);De=xp;Ht(552,-14,436,156,26,296,4349554);Ht(552,-7,436,156.2,7,296.02,14852191);var _p=new ie,yp=new ie;$e.add(_p,yp);De=yp;Ht(95,-14,433,206,26,302,4349554);Ht(95,-7,433,206.2,7,302.2,14852191);var vp=new ie,Mp=new ie;$e.add(vp,Mp);De=Mp;Ht(143,-14,143,302,26,302,4349554);Ht(143,-7,143,302.2,7,302.2,14852191);var Sp=new ie,bp=new ie;$e.add(Sp,bp);De=bp;Ht(336,-14,432,298,26,300,4349554);Ht(336,-7,432,298.2,7,300.15,14852191);var vo=new ie,wp=new ie;$e.add(vo,wp);De=wp;Ht(624,-14,144,682,26,298,4349554);Ht(624,-7,144,682.2,7,298.15,14852191);De=vo;Ht(480,-19,288,977,23,592,4810363);Ht(480,-10,288,979,7,594,15774848);var go=new ie;$e.add(go);De=go;Ht(960+vi/2,-17,288,vi+1,23,576,10316099);Ht(960+vi/2,-9,288,vi+1,10,576,7777884);Ht(720,-17,804,1440,23,456,10316099);Ht(720,-9,804,1440,10,456,7777884);Ht(720,-4.7,804,1440,8.6,456,9878361);De=vo;UM(720,516,2050,1460,.44,-34);var Tp=new ie;go.add(Tp);for(let[i,[t,e,n,s,r,o]]of Ti.entries()){De=i===6?go:i===5?pp:i===4?gp:i===2?_p:i===0?vp:i===1?$e:i===3?Sp:vo,Ht(e+s/2,-4.7,n+r/2,s,8.6,r,new te(o).multiplyScalar(.76)),i===6&&(De=Tp);let a=i>1,l=a?24:18;for(let c=0;c<r/l;c++)for(let h=a?0:-(c%3)*32;h<s;h+=a?24:96){let d=Math.max(0,h),u=Math.min(h+(a?24:96),s);Ht(e+(d+u)/2,-1,n+c*l+l/2,u-d-(i===6?.03:.65),2,l-(i===6?.04:.62),new te(i===3&&(h/24+c)%2===0?16772039:o).multiplyScalar(.92+ug()*.1))}}De=Tp;for(let i=588;i<1032;i+=24)for(let t=12;t<1440;t+=24)Ht(t,-1,i,23.97,2,23.96,new te(10470007).multiplyScalar(.94+.07*uo(t/59)*ds(i/47)+.05*uo(t*11+i*13)));De=vo;Ht(552,1,586,137,3,20,16768425);De=$e;var xg=q1(),NM=Y1($e),Ge="clear";ne("#weather").onchange=i=>{Ge=i.target.value,Re.weatherChanged(),document.body.dataset.weather=Ge,Oe()};var ig=Gm({b:Ht,group:Mr,texture:gg}),Ve=[],cp=[],FM=new me({color:7853551,transparent:!0,opacity:.38,roughness:.3,depthWrite:!1});function sg(i,t,e,n,s){let r=new zt(mg,FM);r.position.set(i,t,e),r.scale.set(n,s,2),De.add(r)}var lp=60,Sr=3*lp;function _s(i,t,e,n,s,r,o,a=0){let l=s,c=Sr,h=[],d=0,u=Mr(i,0,t,e?-Hs/2:0,()=>{function m(g,S,p=0,f=c){let x=(g+S)/2,v=S-g;if(v<=0)return;let M=f===c?f-10:f;Ht(x,(M+p)/2,0,v,M-p,l,o),p===0&&(Ht(x,6,0,v,12,l+2,Ta),Ht(x,14,0,v,4,l+3,ps),Ht(x,36,0,v,3,l+1.3,Qc)),f===c&&(Ht(x,c-3,0,v,6,l+2,dg),Ht(x,c-9,0,v,6,l+1,ps))}for(let[g,S,p,f]of r){let x=(g+S)/2,v=S-g;m(d,g),d=S;let M=p==="high"?99:49,w=p==="high"?144:134;if(h.push(Mr(0,0,0,0,()=>m(g,S,w,c))),p==="win"||p==="high"){if(m(g,S,0,M),a&&!(e&&i===960)&&p==="win"){let C=xg.windowView(e?"west":a===1?"south":"north",v/(w-M)),y=new zt(new Ae(v,w-M),new fe({map:C}));y.rotation.y=e||a===1?Hs:0,y.position.set(x,(M+w)/2,0),De.add(y)}else sg(x,(M+w)/2,0,v,w-M);for(let C of[M,w])Ht(x,C,0,v+8,6,l+9,ps);let E=v>200?5:2;for(let C=0;C<=E;C++)Ht(g+C*v/E,(M+w)/2,0,4,w-M,l,Qc);if(Ht(x,w-21,0,v,3,l,Qc),v>200){for(let C=0;C<38;C++)Ht(g+5+C*(v-10)/38,145+3*ds(C*.72),9,8,15+5*ds(C*.72),5,C%2?op:ap);for(let C of[-1,1])for(let y=0;y<4;y++)Ht(x+C*(v/2-y*6),95,10+y%2*4,7,93,5,y%2?op:ap)}}else{for(let E of[g,S])Ht(E,66,0,4,132,l+5,ps);if(h.push(Mr(0,0,0,0,()=>Ht(x,133,0,v+6,6,l+6,Ta))),Ht(x,1,0,v,2,l+2,Ta),p==="slide")for(let E of[0,1]){let C=Mr(g+v/4+E*v/2,0,E?3:-3,0,()=>{sg(0,65,0,v/2-3,118);for(let y of[-1,1])Ht(y*(v/4-2),66,0,4,130,4,f);for(let y of[7,30,106,127])Ht(0,y,0,v/2,6,5,f);Ht(0,15,0,v/2-5,21,4,f),Ht(E?-v/4+7:v/4-7,61,0,3,22,7,tu)});E===(e&&i===960?0:1)&&cp.push(y=>C.position.x=g+v/4+E*v/2+(E?-1:1)*y*(v/2-3))}else{let E=p==="reverse",C=E?-1:1,y=Mr(E?S:g,0,0,0,()=>{for(let _=0;_<7;_++)Ht(C*(3+(_+.5)*(v-6)/7),66,0,(v-6)/7-.45,126,5,f);for(let _ of[10,109,121])Ht(C*v/2,_,0,v-6,4,6.5,ps);Ht(C*v/2,83,0,19,19,7,Qc,0,0,.785),Ht(C*v/2,83,0,5,15,8,ng),Ht(C*v/2,83,0,15,5,8,ng);for(let _ of[-1,1])DM(C*(v-11),58,_*4,7,Aa)});cp.push(_=>y.rotation.y=(E||!e||i===624?1:-1)*_*Hs/2)}}}m(d,n)});Ve.push({g:u,headers:h,side:a,x:i,z:t,vertical:e,length:n})}_s(0,0,!1,960,14,[[489,844,"win"]],10673884,-1);_s(0,576,!1,960,14,[[278,436,"win"],[516,588,"door",TM],[782,848,"win"]],16767928,1);_s(0,0,!0,576,14,[[30,111,"win"],[458,534,"high"]],13557739,-1);_s(960,0,!0,576,14,[[136,257,"slide",op],[337,433,"win"]],12707031,1);_s(288,0,!0,288,10,[[202,268,"door",AM]],14009833);_s(0,288,!1,480,10,[[112,174,"reverse",ap],[342,464,"slide",Aa]],16308408);_s(624,288,!1,336,10,[],16239824);_s(192,288,!0,288,10,[],11787741);_s(480,288,!0,288,10,[[14,128,"slide",Aa]],16769462);_s(624,288,!0,288,10,[[26,92,"door",pg]],16765643);var mi=Z1($e),_g=Mr(373,0,160,.55,()=>{Ht(0,17,0,68,22,65,Ta),Ht(0,11,0,69,3,66,Aa);for(let i of[-1,1])for(let t of[-1,1])Ht(i*26,5,t*24,7,10,7,tu);Ht(0,34,5,51,10,49,Qc),Ht(0,49,-24,68,48,16,Aa);for(let i of[-1,1])Ht(i*29,38,1,10,22,61,Aa);Ht(0,54,-14,32,26,4,pg),Ht(0,54,-12,15,4,1,ps),Ht(0,54,-12,4,15,1,ps);for(let i of[-1,1])Ht(i*29,49,1,11,4,62,16764305)});_g.userData.action="read";dp(430,34,202,44,5,Ta);dp(430,16,202,12,32,tu);dp(430,3,202,31,5,tu);eu(430,36,202,8);eu(496,0,32,14);eu(916,0,40,22);eu(836,0,39,13);De=vo;De=$e;var nl=new zt(new xe(960,6,576),new me({color:16774620}));nl.position.set(480,Sr+nl.geometry.parameters.height/2,288);$e.add(nl);for(let[i,t]of[[552,381],[480,151],[850,164],[141,98],[342,431]]){let e=new zt(new ts(21,21,4,16),new fe({color:16774859}));nl.add(e),e.position.set(i-480,-4,t-288)}function Ap(i){return i.map(([t,e,n=14])=>(De=Ve[t].g,Mr(e,0,0,0,()=>{Ht(0,(Sr-10)/2,0,.8,Sr-10,n,ps),Ht(0,Sr-8,0,.8,4,n+1,ps),Ht(0,Sr-3,0,.8,6,n+2,dg)})))}var OM=Ap([[1,618.3],[3,282.3]]),BM=Ap([[1,474.3],[1,629.7]]),kM=Ap([[1,197.8],[2,282.25],[5,197.8,10]]);De=$e;LM();var ye=M1($e,mi.volumes),Xe=tg(mi,Ws);Xe.update(0,0);var zM=[new pe(new W(1,0,0),-185.45),new pe(new W(-1,0,0),486.55),new pe(new W(0,0,1),-281.45),new pe(new W(0,0,-1),584.55)],Zt=1,Jf=new zt(new Ae(78,39),new fe({map:Ws,transparent:!0,depthWrite:!1,color:3746896,opacity:.54}));Jf.rotation.x=-Hs/2;$e.add(Jf);var VM=[new pe(new W(1,0,0),-282.9),new pe(new W(-1,0,0),967),new pe(new W(0,0,-1),293.1)],ni=!1,Gs=!0,ms=!1;ne("#daytime").onclick=()=>{ni=!ni,Oe()};var si=V1(mi,Ws,$r(2)),GM=[new pe(new W(1,0,0),8.2),new pe(new W(-1,0,0),198.3),new pe(new W(0,0,1),-281.8),new pe(new W(0,0,-1),584.2)],Ai=F1(mi,Ws,$r(5)),HM=[new pe(new W(1,0,0),-617.8),new pe(new W(-1,0,0),968.2),new pe(new W(0,0,1),-281.8),new pe(new W(0,0,-1),584.2)],Re=I1(mi,Ws,()=>Ge,$r(6)),OT=[new pe(new W(1,0,0),-951.8)],ve=w1($e,Ws),mn=B1(mi,Ws,[Ai.fish,ye.fish,Xe.fish,si.fish],$r(4)),WM=[new pe(new W(1,0,0),-473.8),new pe(new W(-1,0,0),630.2),new pe(new W(0,0,1),-287.8),new pe(new W(0,0,-1),584.2)],Je=X1(mi,Ws,[ve.fish,Re.fish,Ai.fish,mn.fish,ye.fish,Xe.fish,si.fish],i=>(i!==void 0&&(Dn[0]=i),Dn[0]),()=>{mn.resync(),ve.resync()},i=>mn.attach(i),()=>Ge==="snow"),XM=[new pe(new W(1,0,0),8.2),new pe(new W(-1,0,0),294.2),new pe(new W(0,0,1),8.2),new pe(new W(0,0,-1),294.2)],sp=new bc,qM=new pe(new W(0,1,0),0),el=null;function yg(i,t){sp.setFromCamera({x:2*i.x/innerWidth-1,y:1-2*i.y/innerHeight},Hi);let e=sp.intersectObjects(Ot===6||Ot===-1?[Re.room]:Ot===5?[Ai.room]:Ot===4?[mn.room]:Ot===2?[si.room]:Ot===0?[Je.room]:Ot===3?[Xe.room]:[mi.root,ye.fish,_g,...ye.props,ye.book],!0),n;t:for(let r of e)if(!(r.object.material?.transparent||r.object.isSprite)){for(let o=r.object;o;o=o.parent)if(!o.visible)continue t;if((Ot===6||Ot===-1)&&yn(r.point.x-960,r.point.z)&&r.point.y>4)break;for(let o=r.object;o;o=o.parent)if(o.userData.action){n=o.userData.action;break t}}let s=sp.ray.intersectPlane(qM,new W);if(Ot===6||Ot===-1){if(!s||!Jm(s.x-960,s.z))return;if(!t)return n||"walk";let r=()=>n?Re.action(n):Re.clickWalk(s.x-960,s.z);if(Zt===6&&An<0)Ei=!1,Tn=null,r();else{let o=Ot===-1;cl(6),yo=o,el=r}Oe();return}if(!t)return n;if(Ot===5){n&&Ai.action(n),Oe();return}if(Ot===4){n&&mn.action(n),Oe();return}if(Ot===2){n&&si.action(n),Oe();return}if(Ot===0){n&&Je.action(n),Oe();return}if(Ot===3){n&&Xe.action(n),Oe();return}if(n)return $f(n);s&&s.x>=288&&s.x<=960&&s.z>=0&&s.z<=288&&$f("walk",[s.x,s.z])}function $f(i,t){if(i==="light"){$r(1)(!0),Oe();return}if(i==="tv"){ms=!ms,ms?(Gs=!0,qe=0,wi=.56,pi=Hs-.32,xo=1.35,ol=-44,al=0,ye.go("tv")):rl(),Oe();return}if(i==="screen"){Gs=!Gs,Oe();return}ms&&(ms=!1,rl()),ye.go(i,i==="wave"?pi:t),Oe()}for(let i of document.querySelectorAll("[data-do]"))i.onclick=()=>$f(i.dataset.do);var rg=[...$e.children].filter(i=>i.isHemisphereLight);ne("#kLight").onclick=()=>{$r(3)(!0),Oe()};var ii=0,rp=0;function vg(i){if(!document.hidden&&i-rp>32&&(Ot>=0&&Ot<=6||Ai.active||mn.active||si.active||ye.active||Xe.active||qe===2||Ot===-1||Ge!=="clear")){let t=Math.min((i-rp)/1e3,.13);if(rp=i,ii+=t,tS(t),Zt===6&&An<0){if(el&&!Re.active){let e=el;el=null,e()}Re.adjustRain(),Je.wearingCoat!==(Ge==="snow")&&!Re.active&&Re.changeCoat(()=>Je.weatherDress(Ge==="snow"))}(Ot===6||Ot===-1||Re.active||Re.melting)&&Re.update(t,ii),(Ot===5||Ai.active)&&Ai.update(t,ii),(Ot===4||mn.active)&&mn.update(t,ii),(Ot===2||si.active)&&si.update(t,ii),(Ot===0||Je.active||Je.inAction)&&Je.update(t,ii),(Zt===1&&Ot===1||ye.active)&&ye.update(t),(Zt===3&&Ot===3||Xe.active)&&Xe.update(t,ii,Date.now(),Zt===3),i>hg&&(hg=i+1e3,Rp()),Oe()}requestAnimationFrame(vg)}requestAnimationFrame(vg);var Kf=Bt.clamp,pi=.24,wi=.49,xo=1,qe=0,po=!1,Ea=!0,il=!0,Ra=0,Ot=1,ol=0,al=0,Mg=[[552,95,550,0],[552,95,233,-1.84],[336,95,235,-1.45]],Sg=ne("nav"),bg=ne("#labels"),YM=["\u5168\u5C4B",...Ti.map(i=>i[0])],ZM=[[138,224],[472,208],[94,398],[338,410],[551,376],[712,406],[1136,302]];function Ep(i,t,e){let n=document.createElement("button");return n.textContent=t,n.onclick=e,i.appendChild(n),n}var jM=YM.map((i,t)=>Ep(Sg,i,()=>cl(t-1))),JM=Ti.map(([i],t)=>Ep(bg,i,()=>cl(t)));mn.resync();var _o=[Je,ye,si,Xe,mn,Ai,Re],An=-1,gs=-1,Ei=!1,mo=0,yo=!1,$M=ne("#trip"),wg=ne("#skip"),Zf=ne("#wander");function Ca(i){Ot=i,Ra=0,qe===2&&(qe=0),rl()}function cl(i){if(el=null,Tn=null,vr=0,Ei=!1,mo=0,i<0){yo=!0,gs=-1,ve.route||(An=-1),Ca(-1);return}if(yo=!1,ve.route){qe===2&&Ca(-1),gs=i===ve.route.end?-1:i,Oe();return}if(Zt===i){An=-1,Ca(i);return}An=i,nu(),Oe()}function nu(){let i=_o[Zt];Zt===1&&(ye.seat||ye.active)&&ye.go("stand"),Zt===0&&i.wake(),Zt===2&&i.wrapUp(),Zt===5&&i.action("stop"),Zt===6&&i.action("stop")}function Qf(i){let t=_o[i];return i===0||i===3?t.inAction:i===1?ye.seat||ye.active:t.active}function KM(){if(Zt===4&&!mn.indoor&&!mn.active){mn.action("shoes");return}if(Qf(Zt)||Qf(An)||Zt===6&&!Re.home())return;let i=_o[Zt];Zt===3&&(Xe.warm||!Xe.closeDoors())||(Zt===0&&i.leave(),ve.begin(Zt,An,i.fish,_o[An].fish,An!==6),Zt=-1,(Ot!==-1||qe===2)&&Ca(-1))}function Tg(){let i=ve.route.end;if((i===6||ve.route.rooms[0]===6)&&Je.weatherDress(i===6&&Ge==="snow"),i!==6){let t=_o[i],e=t.fish.parent,n=e.worldToLocal(ve.route.final.clone());t.enter(n.x,n.z,ve.route.heading-e.rotation.y),t.update(0,ii)}if(ve.finish(),Zt=i,An=-1,mo=0,gs>=0&&gs!==i){An=gs,gs=-1,nu();return}gs=-1,!yo&&!Ei?Ca(i):Oe()}var og=$m(),Tn=null,vr=0,jf=0,sl="";function QM(i){if(vr>0){Je.sleeping?(vr=Math.max(0,vr-i),vr||Je.wake()):Je.inAction||(vr=0);return}if(Qf(Zt)&&!(Zt===1&&!ye.active))return;if(!Tn){if(mo+=i,mo<jf)return;if(Tn=og.choose(Zt,Xe.pot,Ge,ii,new Date().getHours(),Re.snowState.built),sl=Tn.label,Tn.id!==Zt){An=Tn.id,nu();return}}if(Tn.id!==Zt){Tn=null;return}let{key:t}=Tn;if(Zt===6&&(Ge==="rain"&&["swing","bench"].includes(t)||t==="snowman"&&Ge!=="snow")){Tn=null,mo=0,jf=1;return}t!=="pause"&&(Zt===1?ye.go(t):_o[Zt].action(t)),t==="sleep"&&(vr=Tn.wait),og.record(Tn,ii),jf=Tn.wait+Math.random()*15,mo=0,Tn=null}function tS(i){ve.route?(ve.update(i),ve.changing&&ve.shoeProgress>=.5&&Je.weatherDress(ve.route.end===6&&Ge==="snow"),ve.done&&Tg()):An>=0?(Zt===1&&ye.seat&&!ye.active&&ye.go("stand"),Zt===2&&si.wrapUp(),Zt===0&&Je.wake(),KM()):Xe.warm&&Zt!==3&&!Qf(Zt)&&!Wi.size&&!ne("#china").open?(Tn=null,sl="\u56DE\u53A8\u623F\u76DB\u996D",An=3,nu()):Ei&&Ot===-1&&qe!==2&&!ne("#china").open&&!Wi.size&&QM(i)}Zf.onclick=()=>{Ei=!Ei,yo=!0,mo=0,Tn=null,vr=0,jf=.5,sl="",!Ei&&!ve.route&&(An=-1),Oe()};wg.onclick=()=>{ve.route&&Tg()};function eS(){let i=ve.route,t=!i&&An>=0;if($M.hidden=qe===2||!i&&!t&&Ot>=0,wg.hidden=!i,Zf.hidden=!!i||t,yr(Zf,Ei),Zf.textContent=Ei?"\u6682\u505C\u81EA\u4E3B\u751F\u6D3B":"\u81EA\u4E3B\u751F\u6D3B",i&&qe!==2){let n=gs>=0?" \xB7 \u63A5\u7740\u53BB"+Ti[gs][0]:"";ne("#hint").textContent=ve.changing?i.end===6?"\u5728\u5C4B\u6A90\u4E0B\u6362\u5916\u51FA\u978B":"\u56DE\u5BB6\u5566\uFF0C\u6362\u4E0A\u62D6\u978B":i.rooms.map(s=>Ti[s][0]).join(" \u2192 ")+"\u3000"+ve.percent+"%"+n}else t&&qe!==2?ne("#hint").textContent="\u7B49\u963F\u6C50\u6536\u62FE\u597D\u518D\u53BB"+Ti[An][0]+" \xB7 \u70B9\u5168\u5C4B\u53D6\u6D88":Ei&&qe!==2&&(ne("#hint").textContent="\u963F\u6C50\u5728"+Ti[Zt][0]+" \xB7 "+(sl||"\u4F11\u606F\u4E00\u4F1A\u513F"));document.documentElement.dataset.routine=Ei?sl:"",Xe.warm&&Zt!==3&&!i&&(ne("#hint").textContent+=" \xB7 \u996D\u5DF2\u716E\u597D\uFF0C\u6B63\u5728\u4FDD\u6E29");let e=i?ve.shoeMask:Zt===6||Zt===4&&!mn.indoor?0:3;if(Re.spare.forEach((n,s)=>n.forEach((r,o)=>r.visible=s===+!((Zt===4?3:e)&1<<o))),document.documentElement.dataset.footwear=e===3?"slippers":e===0?"boots":"changing",document.documentElement.dataset.shoeStop=String(ve.changing),Zt>=0){let n=_o[Zt].fish.getWorldPosition(new W);document.documentElement.dataset.feet=[Math.round(n.x),Math.round(n.z)].join(",")}document.documentElement.dataset.resident=String(Zt),document.documentElement.dataset.transit=i?"walking":t?"waiting":"idle",document.documentElement.dataset.room=String(Ot)}var hp=!1;ne("#yardZoom").onclick=()=>{hp=!hp,ol=al=0,xo=1,Oe()};function rl(){ms=!1;let i=Mg[Ra];pi=qe===2?i[3]:qe===1?0:Ot===0?-.35:Ot===1?.24:Ot===2?Hs-1.22:Ot===3?Hs-.53:Ot===4?1.87:Ot===5?-.33:Ot===6?.22:.27,wi=qe===2?-.14:qe===1?Hs/2:Ot===0?.57:Ot===1?.49:Ot===2?.54:Ot===3?.52:Ot===4||Ot===5?.56:.86,xo=1,ol=al=0,Oe()}var yr=(i,t)=>i.setAttribute("aria-pressed",String(t)),Ag=[...document.querySelectorAll("#mode button")];Ag.forEach((i,t)=>i.onclick=()=>{qe=t,Ra=0,t===2&&(Ot=-1,yo=!0,Ei=!1,gs=-1),rl()});var nS=["\u5927\u95E8\u5185\u4FA7","\u7384\u5173\u5C3D\u5934","\u5367\u5BA4\u95E8\u5916"].map((i,t)=>Ep(ne("#spots"),i,()=>{Ra=t,rl()}));ne("#wall").onclick=()=>{Ea=!Ea,Oe()};ne("#open").onclick=()=>{po=!po,Oe()};ne("#label").onclick=()=>{il=!il,Oe()};ne("#reset").onclick=()=>{qe=0,Ea=!0,po=!1,il=!0,cl(-1)};var iu=i=>{xo=Kf(xo*i,.7,3.2),Oe()};ne("#add").onclick=()=>iu(1.22);ne("#sub").onclick=()=>iu(.82);var wa=1,fp=!1,ag="",Yf=(i,t,e)=>new W(i,t,e);function Oe(){fp||(fp=!0,requestAnimationFrame(iS))}function iS(){fp=!1;let i=innerWidth,t=innerHeight,e=qe===2,n=qe===1,s=Ot===6&&!e,r=Ot===5&&!e,o=Ot===4&&!e,a=Ot===2&&!e,l=Ot===0&&!e;vp.visible=Je.room.visible=Ot<=0||e||s,Mp.visible=l,Je.show(Zt===0),ne("#bedroom").hidden=!l;let c=Ot===3&&!e,h=Ot===1&&!e;vo.visible=!h&&!c&&!l&&!a&&!o&&!r,wp.visible=h,Sp.visible=Xe.room.visible=!h&&!l&&!a&&!o&&!r,bp.visible=c,mi.root.visible=!c&&!l&&!a&&!o&&!r,_p.visible=si.room.visible=!h&&!c&&!l&&!o&&!r,gp.visible=mn.room.visible=!h&&!c&&!l&&!a&&!r,pp.visible=Ai.room.visible=Ot<0||r||s,go.visible=Re.room.visible=Ot<0||s,Re.show(Zt===6),ne("#yard").hidden=!s,mp.visible=r,Ai.show(Zt===5),ne("#play").hidden=!r,xp.visible=o,mn.show(Zt===4),ne("#entry").hidden=!o,yp.visible=a,si.show(Zt===2),ne("#bathroom").hidden=!a,ye.fish.visible=Zt===1&&!c,Xe.fish.visible=Zt===3,Xe.shade.visible=Zt===3&&Xe.fish.position.y<2,ne("#kitchen").hidden=!c,document.body.classList.toggle("cooking",c),br.clippingPlanes=s?[]:r?HM:o?WM:a?GM:l?XM:h?VM:c?zM:[],document.body.classList.toggle("single",h||c||l||a||o||r||s),document.body.classList.toggle("dark",ni),ne("#actions").hidden=!h,Ag.forEach((y,_)=>yr(y,qe===_)),jM.forEach((y,_)=>yr(y,_===Ot+1)),nS.forEach((y,_)=>yr(y,_===Ra)),Sg.hidden=e,ne("#spots").hidden=!e,ne("#wall").disabled=e||n,ne("#label").disabled=e,yr(ne("#wall"),!Ea),yr(ne("#label"),il),yr(ne("#open"),po),ne("#open").textContent=po?"\u81EA\u52A8\u95E8":"\u5C55\u793A\u5F00\u95E8",ne("#hint").textContent=e?"\u62D6\u52A8\u73AF\u987E \xB7 \u4E0B\u65B9\u5207\u6362\u7AD9\u4F4D":i<680?"\u53CC\u6307\u7F29\u653E \xB7 \u70B9\u51FB\u4E0B\u65B9\u5207\u6362\u623F\u95F4":n?"\u70B9\u9662\u5B50\u8D70\u52A8 \xB7 \u62D6\u52A8\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E":Ot<0?"\u70B9\u9662\u5B50\u8D70\u52A8 \xB7 \u62D6\u52A8\u65CB\u8F6C \xB7 \u53F3\u952E\u5E73\u79FB":Ti[Ot][0]+"   "+Ti[Ot][3]/lp+" \xD7 "+Ti[Ot][4]/lp+" m  \xB7  \u70B9\u51FB\u5168\u5C4B\u8FD4\u56DE",s&&Re.ui(),r&&Ai.ui(),o&&mn.ui(),a&&si.ui(),l&&Je.ui(),c&&Xe.ui(),eS();let d=e?$c:Hi;if(h){ne("#hint").textContent=ms?Gs?"\u6B63\u5728\u64AD\u653E \xB7 \u6D77\u8FB9\u7684\u665A\u971E":"\u7535\u89C6\u5DF2\u5173\u95ED":ye.status();for(let y of document.querySelectorAll("[data-do]")){let _=y.dataset.do;yr(y,_==="light"?Dn[1]:_==="tv"?ms:_==="screen"?Gs:_===ye.seat||_===document.documentElement.dataset.act),_==="sofa"&&(y.textContent=ye.seat?"\u8D77\u8EAB":"\u5750\u6C99\u53D1"),_==="sofa"&&(y.onclick=()=>$f(ye.seat?"stand":"sofa")),_==="light"&&(y.textContent=Dn[1]?"\u5F00\u706F":"\u5173\u706F"),_==="tv"&&(y.textContent=ms?"\u8F6C\u56DE\u6765":"\u770B\u7535\u89C6"),_==="screen"&&(y.textContent=Gs?"\u5173\u7535\u89C6":"\u5F00\u7535\u89C6"),y.hidden=_==="screen"&&!ms}}let u=ve.route&&!n&&!e&&!yo,m=s&&hp&&!n&&Zt===6;ne("#yardZoom").hidden=n,ne("#yardZoom").textContent=m?"\u5168\u666F":"\u8DDF\u968F";let g=m?Re.fish.getWorldPosition(new W):null,[,S,p,f,x]=u?["",ve.point.x-244,ve.point.z-175,488,350]:m?["",g.x-300,g.z-220,600,440]:Ot<0||s?["",0,0,960+vi,1032]:Ti[Ot],v=S+f/2,M=p+x/2;if(e)$c.position.set(...Mg[Ra].slice(0,3)),$c.rotation.set(wi,-pi,0,"YXZ"),$c.aspect=i/t,$c.fov=Kf(72/xo,26,100);else{let y=Yf(uo(pi)*ds(wi),uo(wi),ds(pi)*ds(wi)),_=Yf(ds(pi),0,-uo(pi)),T=y.clone().cross(_),b=ne("header").getBoundingClientRect().bottom+28,R=ne("footer").getBoundingClientRect().top-10,N=f*Math.abs(_.x)+x*Math.abs(_.z),A=f*Math.abs(T.x)+x*Math.abs(T.z)+T.y*(Sr+(Ot<0?35:12));wa=Math.min((i-36)/(N+38),Math.max(100,R-b)/(A+14))*xo;let O=Yf(v,n?0:(Sr-34)/2,M).addScaledVector(_,ol).addScaledVector(T,al+(b+R-t)/2/wa);Hi.position.copy(O).addScaledVector(y,2700),Hi.up.copy(T),Hi.lookAt(O),Hi.right=i/(2*wa),Hi.left=-Hi.right,Hi.top=t/(2*wa),Hi.bottom=-Hi.top}d.updateProjectionMatrix(),d.updateMatrixWorld();let w=y=>y===3&&si.active||y===2&&Je.inAction||y===1&&Ge==="rain";cp.forEach((y,_)=>y(po&&!w(_)?1:ve.door(_)));for(let{g:y,headers:_,x:T,z:b,vertical:R,side:N}of Ve){y.visible=!h&&!c&&!l&&!a&&!o&&!r||(s?[3]:r?[1,3,6,9]:o?[1,8,9]:a?[1,2,5,7]:l?[0,2,4,5]:c?[1,5,7,8]:[0,3,4,5,6]).includes(Ve.findIndex(V=>V.g===y));let A=R?(T-v)*uo(pi):(b-M)*ds(pi),O=Ot<0?N!==0&&A<-10:A<-12;y.scale.y=e?1:n?.04:ve.route?N&&O&&!(T===960&&R)?1:.16:!Ea||O?1:N?.115:.19;for(let V of _)V.visible=y.scale.y===1}ig.userData.snow.visible=Re.snowDepth>0,ig.visible=Ve[1].g.visible&&Ve[1].g.scale.y===1,Re.trim.visible=Ve[3].g.scale.y===1,Re.coverView();for(let y of OM)y.visible=r;Ai.cut(Ve[6].g.scale.y===1,Ve[9].g.scale.y===1);for(let y of BM)y.visible=o;mn.cut(Ve[8].g.scale.y===1,Ve[9].g.scale.y===1,Ve[1].g.scale.y===1);for(let y of kM)y.visible=a;si.cut(Ve[1].g.scale.y===1,Ve[2].g.scale.y===1,Ve[7].g.scale.y===1),Je.cut(Ve[0].g.scale.y===1,Ve[2].g.scale.y===1),Xe.cut(Ve[1].g.scale.y===1,Ve[7].g.scale.y===1),nl.visible=e,mi.west.scale.y=Ve[4].g.scale.y,mi.north.scale.y=Ve[0].g.scale.y,Jf.position.set(ye.pos.x,ye.pos.y-.21,ye.pos.z),Jf.visible=ye.fish.visible&&!ye.seat,xg.update({night:ni,wind:ii,weather:Ge}),NM(Ge,ii,go.visible,Re.shelter),mi.update(ii,Number(ni),Gs),mi.cut(h&&Ea&&!n&&ds(pi)>.2&&wi<1.04,Ve[0].g.scale.y===1,Ve[6].g.scale.y===1),gi.intensity=ni?.58:1.94,rg[0].intensity=ni?1.16:1.94,gi.color.setHex(ni?7773951:16772566),rg[0].color.setHex(ni?8886766:16776447),Ge!=="clear"&&(gi.intensity*=Ge==="rain"?.42:Ge==="snow"?.78:.68,ni||gi.color.setHex(Ge==="rain"?11389163:15003647));let E=String(Ot)+(wi<1.04)+Ve.map(y=>y.g.scale.y).join("/")+po;br.shadowMap.needsUpdate=ag!==E,ag=E,t1($e,ni),ne("#daytime").textContent=ni?"\u5207\u767D\u5929":"\u5207\u591C\u665A",ne("#kLight").textContent=Dn[3]?"\u5F00\u706F":"\u5173\u706F",document.documentElement.dataset.lights=Dn.map(y=>+!y).join(""),go.visible&&Re.clearSight(d,Re.fish),br.render($e,d);let C=il&&!e&&Ot<0&&!ve.route;bg.hidden=!C,C&&JM.forEach((y,_)=>{let[T,b]=ZM[_],R=Yf(T,8,b).project(d),N=(1+R.x)*i*.5,A=(1-R.y)*t*.5;y.style.left=N+"px",y.style.top=A+"px",y.hidden=A<73||A>t-93||N<25||N>i-25}),document.documentElement.dataset.ready="yes"}var up,Cp,Wi=new Map,cg=()=>{let[i,t]=[...Wi.values()];return Math.hypot(i.x-t.x,i.y-t.y)};xs.oncontextmenu=i=>i.preventDefault();xs.onpointerdown=i=>{xs.setPointerCapture(i.pointerId),Wi.set(i.pointerId,i),up=i,Cp=Wi.size>1};xs.onpointermove=i=>{let t=Wi.get(i.pointerId);if(!t){i.pointerType==="mouse"&&Ot>=0&&Ot<=6&&(xs.style.cursor=yg(i,!1)?"pointer":"grab");return}Math.hypot(i.x-up.x,i.y-up.y)>5&&(Cp=!0);let e=i.x-t.x,n=i.y-t.y,s=Wi.size===2?cg():0;if(Wi.set(i.pointerId,i),s)return iu(cg()/s);qe===2?(pi-=e*.005,wi=Kf(wi+n*.005,-1.32,1.32)):i.buttons===2||i.shiftKey||qe===1?(ol-=e/wa,al+=n/wa):(pi-=e*.006,wi=Kf(wi+n*.006,.22,1.55)),Oe()};xs.onpointerup=i=>{i.button===0&&!Cp&&Wi.size===1&&qe!==2&&Ot>=-1&&Ot<=6&&yg(i,!0),Wi.delete(i.pointerId)};xs.onlostpointercapture=xs.onpointercancel=i=>Wi.delete(i.pointerId);xs.onwheel=i=>{i.preventDefault(),iu(Math.exp(-i.deltaY*.0014))};addEventListener("keydown",i=>{ne("#china").open||(i.key==="Escape"||i.key==="Home")&&ne("#reset").click()});function Eg(){br.setPixelRatio(Math.min(devicePixelRatio,2)),br.setSize(innerWidth,innerHeight,!1),Oe()}addEventListener("resize",Eg);Eg();var lg=["#bedroom","#living","#bath","#kitchen","#entry","#play","#yard"].indexOf(location.hash),Cg="xihe.salon.home.v2",hg=0,fg="";function Rp(){let i={room:Zt>=0?Zt:ve.route?.rooms[0],dim:ni,weather:Ge,off:[...Dn],winter:Je.everyday,food:Xe.snapshot(),snow:Re.snowState,tv:Gs},t=JSON.stringify(i);if(t!==fg)try{localStorage.setItem(Cg,t),fg=t}catch{document.documentElement.dataset.save="unavailable"}}function sS(){let i;try{i=JSON.parse(localStorage.getItem(Cg))}catch{return}!i||!Number.isInteger(i.room)||!Ti[i.room]||(Zt=i.room,ni=i.dim===!0,Gs=i.tv!==!1,Array.isArray(i.off)&&Dn.forEach((t,e)=>Dn[e]=i.off[e]===!0),["clear","cloud","snow","rain"].includes(i.weather)&&(Ge=i.weather),ne("#weather").value=Ge,document.body.dataset.weather=Ge,Je.dress(i.winter===!0),Xe.restore(i.food),Re.restore(i.snow))}sS();lg>=0&&(Zt=lg);Zt===6&&Ge==="snow"&&Je.weatherDress(!0);Zt===3&&Xe.update(0,ii);Ca(Zt);addEventListener("pagehide",Rp);addEventListener("visibilitychange",()=>{document.hidden&&Rp()});addEventListener("hashchange",()=>cl(location.hash==="#yard"?6:location.hash==="#play"?5:location.hash==="#entry"?4:location.hash==="#bath"?2:location.hash==="#bedroom"?0:location.hash==="#kitchen"?3:1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
