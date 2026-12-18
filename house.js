var _0=0,zu=1,y0=2;var kr=1,v0=2,Ko=3,bs=0,Fn=1,En=2,$i=0,Rr=1,yc=2,Vu=3,Gu=4,M0=5;var Js=100,S0=101,b0=102,w0=103,T0=104,A0=200,E0=201,C0=202,R0=203,Nl=204,Fl=205,I0=206,P0=207,L0=208,D0=209,U0=210,N0=211,F0=212,O0=213,B0=214,Ol=0,Bl=1,kl=2,Ir=3,zl=4,Vl=5,Gl=6,Hl=7,Hu=0,k0=1,z0=2,Di=0,Wu=1,Xu=2,qu=3,Yu=4,Zu=5,Ju=6,ju=7,Ru="attached",V0="detached",$u=300,tr=301,zr=302,_h=303,yh=304,vc=306,Wl=1e3,Xi=1001,Xl=1002,qe=1003,G0=1004;var Mc=1005;var pn=1006,vh=1007;var er=1008;var Vn=1009,Ku=1010,Qu=1011,Qo=1012,Mh=1013,Ui=1014,ci=1015,Ki=1016,Sh=1017,bh=1018,ta=1020,td=35902,ed=35899,nd=1021,id=1022,li=1023,qi=1026,nr=1027,wh=1028,Th=1029,Vr=1030,Ah=1031;var Eh=1033,Sc=33776,bc=33777,wc=33778,Tc=33779,Ch=35840,Rh=35841,Ih=35842,Ph=35843,Lh=36196,Dh=37492,Uh=37496,Nh=37488,Fh=37489,Oh=37490,Bh=37491,kh=37808,zh=37809,Vh=37810,Gh=37811,Hh=37812,Wh=37813,Xh=37814,qh=37815,Yh=37816,Zh=37817,Jh=37818,jh=37819,$h=37820,Kh=37821,Qh=36492,tf=36494,ef=36495,nf=36283,sf=36284,rf=36285,of=36286,H0=2200,W0=2201,X0=2202,za=2300,ql=2301,Ul=2302,Iu=2303,Ar=2400,Er=2401,Va=2402,af=2500,q0=2501;var Y0=3200;var sd=0,Z0=1,Is="",Ve="srgb",Pr="srgb-linear",Ga="linear",ve="srgb";var Tr=7680;var Pu=519,J0=512,j0=513,$0=514,cf=515,K0=516,Q0=517,lf=518,tm=519,Yl=35044,rd=35048;var od="300 es",Ii=2e3,Oo=2001;function Ug(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){let i=Ha("canvas");return i.style.display="block",i}var Np={},Bo=null;function Wa(...i){let t="THREE."+i.shift();Bo?Bo("log",t,...i):console.log(t,...i)}function nm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=nm(i);let t="THREE."+i.shift();if(Bo)Bo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=nm(i);let t="THREE."+i.shift();if(Bo)Bo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xa(...i){let t=i.join(" ");t in Np||(Np[t]=!0,$t(...i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sm={[Ol]:Bl,[kl]:Gl,[zl]:Hl,[Ir]:Vl,[Bl]:Ol,[Gl]:kl,[Hl]:zl,[Vl]:Ir},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fp=1234567,Fa=Math.PI/180,ko=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function ad(i,t){return(i%t+t)%t}function Fg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Og(i,t,e){return i!==t?(e-i)/(t-i):0}function Oa(i,t,e){return(1-e)*i+e*t}function Bg(i,t,e,n){return Oa(i,t,1-Math.exp(-e*n))}function kg(i,t=1){return t-Math.abs(ad(i,t*2)-t)}function zg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hg(i,t){return i+Math.random()*(t-i)}function Wg(i){return i*(.5-Math.random())}function Xg(i){i!==void 0&&(Fp=i);let t=Fp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qg(i){return i*Fa}function Yg(i){return i*ko}function Zg(i){return(i&i-1)===0&&i!==0}function Jg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $g(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:Fa,RAD2DEG:ko,generateUUID:mi,clamp:ae,euclideanModulo:ad,mapLinear:Fg,inverseLerp:Og,lerp:Oa,damp:Bg,pingpong:kg,smoothstep:zg,smootherstep:Vg,randInt:Gg,randFloat:Hg,randFloatSpread:Wg,seededRandom:Xg,degToRad:qg,radToDeg:Yg,isPowerOfTwo:Zg,ceilPowerOfTwo:Jg,floorPowerOfTwo:jg,setQuaternionFromProperEuler:$g,normalize:Me,denormalize:Ri},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],m=r[o+1],g=r[o+2],S=r[o+3];if(d!==S||l!==u||c!==m||h!==g){let p=l*u+c*m+h*g+d*S;p<0&&(u=-u,m=-m,g=-g,S=-S,p=-p);let f=1-a;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);f=Math.sin(f*x)/v,a=Math.sin(a*x)/v,l=l*f+u*a,c=c*f+m*a,h=h*f+g*a,d=d*f+S*a}else{l=l*f+u*a,c=c*f+m*a,h=h*f+g*a,d=d*f+S*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-a*m,t[e+2]=c*g+h*m+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Op.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Op.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new X,Op=new Ne,se=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],S=s[0],p=s[3],f=s[6],x=s[1],v=s[4],M=s[7],w=s[2],E=s[5],R=s[8];return r[0]=o*S+a*x+l*w,r[3]=o*p+a*v+l*E,r[6]=o*f+a*M+l*R,r[1]=c*S+h*x+d*w,r[4]=c*p+h*v+d*E,r[7]=c*f+h*M+d*R,r[2]=u*S+m*x+g*w,r[5]=u*p+m*v+g*E,r[8]=u*f+m*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,m=c*r-o*l,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=d*S,t[1]=(s*c-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=m*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nu.makeScale(t,e)),this}rotate(t){return this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nu=new se,Bp=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kp=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kg(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Fo(s.r),s.g=Fo(s.g),s.b=Fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:t,whitePoint:n,transfer:Ga,toXYZ:Bp,fromXYZ:kp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Bp,fromXYZ:kp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var pe=Kg();function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yo,Zl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yo===void 0&&(yo=Ha("canvas")),yo.width=t.width,yo.height=t.height;let s=yo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ss(e[n]/255)*255):e[n]=Ss(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qg=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var tx=0,su=new X,Nn=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=pn,o=er,a=li,l=Vn,c=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=mi(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wl:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wl:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=$u;Nn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],S=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(m+1)/2,w=(f+1)/2,E=(h+u)/4,R=(d+S)/4,y=(g+p)/4;return v>M&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=R/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=y/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-S)/x,this.z=(u-h)/x,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Nn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Jl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qa=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var le=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,m,g,S,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,m,g,S,p)}set(t,e,n,s,r,o,a,l,c,h,d,u,m,g,S,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=S,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),r=1/vo.setFromMatrixColumn(t,1).length(),o=1/vo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*d,g=a*h,S=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-S*c,e[9]=-a*l,e[2]=S-u*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,g=c*h,S=c*d;e[0]=u+S*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=S+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,g=c*h,S=c*d;e[0]=u-S*a,e[4]=-o*d,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=S-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*d,g=a*h,S=a*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+S,e[1]=l*d,e[5]=S*c+u,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=S-u*d,e[8]=g*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-S*d}else if(t.order==="XZY"){let u=o*l,m=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+S,e[5]=o*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=a*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ex,t,nx)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Hs.crossVectors(n,ii),Hs.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Hs.crossVectors(n,ii)),Hs.normalize(),ol.crossVectors(ii,Hs),s[0]=Hs.x,s[4]=ol.x,s[8]=ii.x,s[1]=Hs.y,s[5]=ol.y,s[9]=ii.y,s[2]=Hs.z,s[6]=ol.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],S=n[6],p=n[10],f=n[14],x=n[3],v=n[7],M=n[11],w=n[15],E=s[0],R=s[4],y=s[8],_=s[12],T=s[1],b=s[5],I=s[9],D=s[13],A=s[2],N=s[6],z=s[10],H=s[14],q=s[3],L=s[7],$=s[11],st=s[15];return r[0]=o*E+a*T+l*A+c*q,r[4]=o*R+a*b+l*N+c*L,r[8]=o*y+a*I+l*z+c*$,r[12]=o*_+a*D+l*H+c*st,r[1]=h*E+d*T+u*A+m*q,r[5]=h*R+d*b+u*N+m*L,r[9]=h*y+d*I+u*z+m*$,r[13]=h*_+d*D+u*H+m*st,r[2]=g*E+S*T+p*A+f*q,r[6]=g*R+S*b+p*N+f*L,r[10]=g*y+S*I+p*z+f*$,r[14]=g*_+S*D+p*H+f*st,r[3]=x*E+v*T+M*A+w*q,r[7]=x*R+v*b+M*N+w*L,r[11]=x*y+v*I+M*z+w*$,r[15]=x*_+v*D+M*H+w*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],S=t[7],p=t[11],f=t[15],x=l*m-c*u,v=a*m-c*d,M=a*u-l*d,w=o*m-c*h,E=o*u-l*h,R=o*d-a*h;return e*(S*x-p*v+f*M)-n*(g*x-p*w+f*E)+s*(g*v-S*w+f*R)-r*(g*M-S*E+p*R)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],S=t[13],p=t[14],f=t[15],x=e*a-n*o,v=e*l-s*o,M=e*c-r*o,w=n*l-s*a,E=n*c-r*a,R=s*c-r*l,y=h*S-d*g,_=h*p-u*g,T=h*f-m*g,b=d*p-u*S,I=d*f-m*S,D=u*f-m*p,A=x*D-v*I+M*b+w*T-E*_+R*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return t[0]=(a*D-l*I+c*b)*N,t[1]=(s*I-n*D-r*b)*N,t[2]=(S*R-p*E+f*w)*N,t[3]=(u*E-d*R-m*w)*N,t[4]=(l*T-o*D-c*_)*N,t[5]=(e*D-s*T+r*_)*N,t[6]=(p*M-g*R-f*v)*N,t[7]=(h*R-u*M+m*v)*N,t[8]=(o*I-a*T+c*y)*N,t[9]=(n*T-e*I-r*y)*N,t[10]=(g*E-S*M+f*x)*N,t[11]=(d*M-h*E-m*x)*N,t[12]=(a*_-o*b-l*y)*N,t[13]=(e*b-n*_+s*y)*N,t[14]=(S*v-g*w-p*x)*N,t[15]=(h*w-d*v+u*x)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,m=r*h,g=r*d,S=o*h,p=o*d,f=a*d,x=l*c,v=l*h,M=l*d,w=n.x,E=n.y,R=n.z;return s[0]=(1-(S+f))*w,s[1]=(m+M)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(m-M)*E,s[5]=(1-(u+f))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(g+v)*R,s[9]=(p-x)*R,s[10]=(1-(u+S))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vo.set(s[0],s[1],s[2]).length(),a=vo.set(s[4],s[5],s[6]).length(),l=vo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ai.copy(this);let c=1/o,h=1/a,d=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,e.setFromRotationMatrix(Ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ii,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===Ii)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Oo)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ii,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===Ii)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Oo)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vo=new X,Ai=new le,ex=new X(0,0,0),nx=new X(1,1,1),Hs=new X,ol=new X,ii=new X,zp=new le,Vp=new Ne,tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ix=0,Gp=new X,Mo=new Ne,gs=new le,al=new X,Aa=new X,sx=new X,rx=new Ne,Hp=new X(1,0,0),Wp=new X(0,1,0),Xp=new X(0,0,1),qp={type:"added"},ox={type:"removed"},So={type:"childadded",child:null},ru={type:"childremoved",child:null},De=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new tn,n=new Ne,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new se}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.premultiply(Mo),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Wp,t)}rotateZ(t){return this.rotateOnAxis(Xp,t)}translateOnAxis(t,e){return Gp.copy(t).applyQuaternion(this.quaternion),this.position.add(Gp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Wp,t)}translateZ(t){return this.translateOnAxis(Xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?al.copy(t):al.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Aa,al,this.up):gs.lookAt(al,Aa,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(gs),this.quaternion.premultiply(Mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qp),So.child=t,this.dispatchEvent(So),So.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ox),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qp),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,t,sx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new X(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ee=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),f=this._getHandJoint(c,S);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},cl={h:0,s:0,l:0};function ou(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=ad(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ou(o,r,t+1/3),this.g=ou(o,r,t),this.b=ou(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=rm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=Fo(t.r),this.g=Fo(t.g),this.b=Fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return pe.workingToColorSpace(An.copy(this),t),Math.round(ae(An.r*255,0,255))*65536+Math.round(ae(An.g*255,0,255))*256+Math.round(ae(An.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Ve){pe.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ws),this.setHSL(Ws.h+t,Ws.s+e,Ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ws),t.getHSL(cl);let n=Oa(Ws.h,cl.h,e),s=Oa(Ws.s,cl.s,e),r=Oa(Ws.l,cl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Kt;Kt.NAMES=rm;var Ya=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new X,xs=new X,au=new X,_s=new X,bo=new X,wo=new X,Yp=new X,cu=new X,lu=new X,hu=new X,fu=new Le,uu=new Le,du=new Le,Ms=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ei.subVectors(s,e),xs.subVectors(n,e),au.subVectors(t,e);let o=Ei.dot(Ei),a=Ei.dot(xs),l=Ei.dot(au),c=xs.dot(xs),h=xs.dot(au),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(o,_s.y),l.addScaledVector(a,_s.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fu.setScalar(0),uu.setScalar(0),du.setScalar(0),fu.fromBufferAttribute(t,e),uu.fromBufferAttribute(t,n),du.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(uu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),xs.subVectors(t,e),Ei.cross(xs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Ei.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;bo.subVectors(s,n),wo.subVectors(r,n),cu.subVectors(t,n);let l=bo.dot(cu),c=wo.dot(cu);if(l<=0&&c<=0)return e.copy(n);lu.subVectors(t,s);let h=bo.dot(lu),d=wo.dot(lu);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(bo,o);hu.subVectors(t,r);let m=bo.dot(hu),g=wo.dot(hu);if(g>=0&&m<=g)return e.copy(r);let S=m*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(wo,a);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Yp.subVectors(r,s),a=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(Yp,a);let f=1/(p+S+u);return o=S*f,a=u*f,e.copy(n).addScaledVector(bo,o).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ll.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)),ll.applyMatrix4(t.matrixWorld),this.union(ll)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ea),hl.subVectors(this.max,Ea),To.subVectors(t.a,Ea),Ao.subVectors(t.b,Ea),Eo.subVectors(t.c,Ea),Xs.subVectors(Ao,To),qs.subVectors(Eo,Ao),Mr.subVectors(To,Eo);let e=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-Mr.z,Mr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,Mr.z,0,-Mr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-Mr.y,Mr.x,0];return!pu(e,To,Ao,Eo,hl)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,To,Ao,Eo,hl))?!1:(fl.crossVectors(Xs,qs),e=[fl.x,fl.y,fl.z],pu(e,To,Ao,Eo,hl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new X,new X,new X,new X,new X,new X,new X,new X],Ci=new X,ll=new Pi,To=new X,Ao=new X,Eo=new X,Xs=new X,qs=new X,Mr=new X,Ea=new X,hl=new X,fl=new X,Sr=new X;function pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Sr.fromArray(i,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=t.dot(Sr),c=e.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new X,ul=new Dt,cx=0,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ul.fromBufferAttribute(this,e),ul.applyMatrix3(t),this.setXY(e,ul.x,ul.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yl&&(t.usage=this.usage),t}};var Lr=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Za=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},lx=new Pi,Ca=new X,mu=new X,Zi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(mu)),this.expandByPoint(Ca.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hx=0,pi=new le,gu=new De,Co=new X,si=new Pi,Ra=new Pi,hn=new X,Ee=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ug(t)?Za:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return gu.lookAt(t),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ra.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(si.min,Ra.min),si.expandByPoint(hn),hn.addVectors(si.max,Ra.max),si.expandByPoint(hn)):(si.expandByPoint(Ra.min),si.expandByPoint(Ra.max))}si.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hn.fromBufferAttribute(a,c),l&&(Co.fromBufferAttribute(t,c),hn.add(Co)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<n.count;y++)a[y]=new X,l[y]=new X;let c=new X,h=new X,d=new X,u=new Dt,m=new Dt,g=new Dt,S=new X,p=new X;function f(y,_,T){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,T),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,_),g.fromBufferAttribute(r,T),h.sub(c),d.sub(c),m.sub(u),g.sub(u);let b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(b),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(b),a[y].add(S),a[_].add(S),a[T].add(S),l[y].add(p),l[_].add(p),l[T].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,_=x.length;y<_;++y){let T=x[y],b=T.start,I=T.count;for(let D=b,A=b+I;D<A;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new X,M=new X,w=new X,E=new X;function R(y){w.fromBufferAttribute(s,y),E.copy(w);let _=a[y];v.copy(_),v.sub(w.multiplyScalar(w.dot(_))).normalize(),M.crossVectors(E,_);let b=M.dot(l[y])<0?-1:1;o.setXYZW(y,v.x,v.y,v.z,b)}for(let y=0,_=x.length;y<_;++y){let T=x[y],b=T.start,I=T.count;for(let D=b,A=b+I;D<A;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),S=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let S=0,p=l.length;S<p;S++){a.isInterleavedBufferAttribute?m=l[S]*a.data.stride+a.offset:m=l[S]*h;for(let f=0;f<h;f++)u[g++]=c[m++]}return new $e(u,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ja=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yl,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new X,Ho=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fx=0,ws=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Rr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(n.blending=this.blending),this.side!==bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nl&&(n.blendSrc=this.blendSrc),this.blendDst!==Fl&&(n.blendDst=this.blendDst),this.blendEquation!==Js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wo=class extends ws{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ro,Ia=new X,Io=new X,Po=new X,Lo=new Dt,Pa=new Dt,om=new le,dl=new X,La=new X,pl=new X,Zp=new Dt,xu=new Dt,Jp=new Dt,ja=class extends De{constructor(t=new Wo){if(super(),this.isSprite=!0,this.type="Sprite",Ro===void 0){Ro=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ja(e,5);Ro.setIndex([0,1,2,0,2,3]),Ro.setAttribute("position",new Ho(n,3,0,!1)),Ro.setAttribute("uv",new Ho(n,2,3,!1))}this.geometry=Ro,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),om.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Po.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ml(dl.set(-.5,-.5,0),Po,o,Io,s,r),ml(La.set(.5,-.5,0),Po,o,Io,s,r),ml(pl.set(.5,.5,0),Po,o,Io,s,r),Zp.set(0,0),xu.set(1,0),Jp.set(1,1);let a=t.ray.intersectTriangle(dl,La,pl,!1,Ia);if(a===null&&(ml(La.set(-.5,.5,0),Po,o,Io,s,r),xu.set(0,1),a=t.ray.intersectTriangle(dl,pl,La,!1,Ia),a===null))return;let l=t.ray.origin.distanceTo(Ia);l<t.near||l>t.far||e.push({distance:l,point:Ia.clone(),uv:Ms.getInterpolation(Ia,dl,La,pl,Zp,xu,Jp,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ml(i,t,e,n,s,r){Lo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pa.x=r*Lo.x-s*Lo.y,Pa.y=s*Lo.x+r*Lo.y):Pa.copy(Lo),i.copy(t),i.x+=Pa.x,i.y+=Pa.y,i.applyMatrix4(om)}var vs=new X,_u=new X,gl=new X,Ys=new X,yu=new X,xl=new X,vu=new X,Xo=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,e),vs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_u.copy(t).add(e).multiplyScalar(.5),gl.copy(e).sub(t).normalize(),Ys.copy(this.origin).sub(_u);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gl),a=Ys.dot(this.direction),l=-Ys.dot(gl),c=Ys.lengthSq(),h=Math.abs(1-o*o),d,u,m,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let S=1/h;d*=S,u*=S,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_u).addScaledVector(gl,u),m}intersectSphere(t,e){vs.subVectors(t.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,e,n,s,r){yu.subVectors(e,t),xl.subVectors(n,t),vu.crossVectors(yu,xl);let o=this.direction.dot(vu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ys.subVectors(this.origin,t);let l=a*this.direction.dot(xl.crossVectors(Ys,xl));if(l<0)return null;let c=a*this.direction.dot(yu.cross(Ys));if(c<0||l+c>o)return null;let h=-a*Ys.dot(vu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jp=new le,br=new Xo,_l=new Zi,$p=new X,yl=new X,vl=new X,Ml=new X,Mu=new X,Sl=new X,Kp=new X,bl=new X,Vt=class extends De{constructor(t=new Ee,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Mu.fromBufferAttribute(d,t),o?Sl.addScaledVector(Mu,h):Sl.addScaledVector(Mu.sub(e),h))}e.add(Sl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(_l.containsPoint(br.origin)===!1&&(br.intersectSphere(_l,$p)===null||br.origin.distanceToSquared($p)>(t.far-t.near)**2))&&(jp.copy(r).invert(),br.copy(t.ray).applyMatrix4(jp),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=u.length;g<S;g++){let p=u[g],f=o[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,w=v;M<w;M+=3){let E=a.getX(M),R=a.getX(M+1),y=a.getX(M+2);s=wl(this,f,t,n,c,h,d,E,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),S=Math.min(a.count,m.start+m.count);for(let p=g,f=S;p<f;p+=3){let x=a.getX(p),v=a.getX(p+1),M=a.getX(p+2);s=wl(this,o,t,n,c,h,d,x,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=u.length;g<S;g++){let p=u[g],f=o[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,w=v;M<w;M+=3){let E=M,R=M+1,y=M+2;s=wl(this,f,t,n,c,h,d,E,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let p=g,f=S;p<f;p+=3){let x=p,v=p+1,M=p+2;s=wl(this,o,t,n,c,h,d,x,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ux(i,t,e,n,s,r,o,a){let l;if(t.side===Fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bs,a),l===null)return null;bl.copy(a),bl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bl);return c<e.near||c>e.far?null:{distance:c,point:bl.clone(),object:i}}function wl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,yl),i.getVertexPosition(l,vl),i.getVertexPosition(c,Ml);let h=ux(i,t,e,n,yl,vl,Ml,Kp);if(h){let d=new X;Ms.getBarycoord(Kp,yl,vl,Ml,d),s&&(h.uv=Ms.getInterpolatedAttribute(s,a,l,c,d,new Dt)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,a,l,c,d,new Dt)),o&&(h.normal=Ms.getInterpolatedAttribute(o,a,l,c,d,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new X,materialIndex:0};Ms.getNormal(yl,vl,Ml,u.normal),h.face=u,h.barycoord=d}return h}var Qp=new X,t0=new Le,e0=new Le,dx=new X,n0=new le,Tl=new X,Su=new Zi,i0=new le,bu=new Xo,$a=class extends Vt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tl),this.boundingBox.expandByPoint(Tl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tl),this.boundingSphere.expandByPoint(Tl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Su.copy(this.boundingSphere),Su.applyMatrix4(s),t.ray.intersectsSphere(Su)!==!1&&(i0.copy(s).invert(),bu.copy(t.ray).applyMatrix4(i0),!(this.boundingBox!==null&&bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===V0?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;t0.fromBufferAttribute(s.attributes.skinIndex,t),e0.fromBufferAttribute(s.attributes.skinWeight,t),Qp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=e0.getComponent(r);if(o!==0){let a=t0.getComponent(r);n0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(dx.copy(Qp).applyMatrix4(n0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},qo=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ji=class extends Nn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=qe,h=qe,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s0=new le,px=new le,Ka=class i{constructor(t=[],e=[]){this.uuid=mi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new le;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:px;s0.multiplyMatrices(a,e[r]),s0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ji(e,t,t,li,ci);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&($t("Skeleton: No bone found with UUID:",r),o=new qo),this.bones.push(o),this.boneInverses.push(new le().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},js=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Do=new le,r0=new le,Al=[],o0=new Pi,mx=new le,Da=new Vt,Ua=new Zi,Li=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Do),o0.copy(t.boundingBox).applyMatrix4(Do),this.boundingBox.union(o0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Do),Ua.copy(t.boundingSphere).applyMatrix4(Do),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Do),r0.multiplyMatrices(n,Do),Da.matrixWorld=r0,Da.raycast(t,Al);for(let o=0,a=Al.length;o<a;o++){let l=Al[o];l.instanceId=r,l.object=this,e.push(l)}Al.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(s*this.count),s,this.count,wh,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wu=new X,gx=new X,xx=new se,ue=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wu.subVectors(n,e).cross(gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xx.getNormalMatrix(t),s=this.coplanarPoint(wu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Zi,_x=new Dt(.5,.5),El=new X,Yo=class{constructor(t=new ue,e=new ue,n=new ue,s=new ue,r=new ue,o=new ue){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ii,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],S=r[9],p=r[10],f=r[11],x=r[12],v=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,m-h,f-g,w-x).normalize(),s[1].setComponents(c+o,m+h,f+g,w+x).normalize(),s[2].setComponents(c+a,m+d,f+S,w+v).normalize(),s[3].setComponents(c-a,m-d,f-S,w-v).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,m-u,f-p,w-M).normalize();else if(s[4].setComponents(c-l,m-u,f-p,w-M).normalize(),e===Ii)s[5].setComponents(c+l,m+u,f+p,w+M).normalize();else if(e===Oo)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=_x.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(El.x=s.normal.x>0?t.max.x:t.min.x,El.y=s.normal.y>0?t.max.y:t.min.y,El.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qa=class extends Nn{constructor(t=[],e=tr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ts=class extends Nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends Nn{constructor(t,e,n=Ui,s,r,o,a=qe,l=qe,c,h=qi,d=1){if(h!==qi&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$l=class extends $s{constructor(t,e=Ui,n=tr,s,r,o=qe,a=qe,l,c=qi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tc=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},me=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function g(S,p,f,x,v,M,w,E,R,y,_){let T=M/R,b=w/y,I=M/2,D=w/2,A=E/2,N=R+1,z=y+1,H=0,q=0,L=new X;for(let $=0;$<z;$++){let st=$*b-D;for(let ct=0;ct<N;ct++){let pt=ct*T-I;L[S]=pt*x,L[p]=st*v,L[f]=A,c.push(L.x,L.y,L.z),L[S]=0,L[p]=0,L[f]=E>0?1:-1,h.push(L.x,L.y,L.z),d.push(ct/R),d.push(1-$/y),H+=1}}for(let $=0;$<y;$++)for(let st=0;st<R;st++){let ct=u+st+N*$,pt=u+st+N*($+1),Ct=u+(st+1)+N*($+1),Tt=u+(st+1)+N*$;l.push(ct,pt,Tt),l.push(pt,Ct,Tt),q+=6}a.addGroup(m,q,_),m+=q,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ec=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new Dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ji=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],g=0,S=[],p=n/2,f=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(m,2));function x(){let M=new X,w=new X,E=0,R=(e-t)/n;for(let y=0;y<=r;y++){let _=[],T=y/r,b=T*(e-t)+t;for(let I=0;I<=s;I++){let D=I/s,A=D*l+a,N=Math.sin(A),z=Math.cos(A);w.x=b*N,w.y=-T*n+p,w.z=b*z,d.push(w.x,w.y,w.z),M.set(N,R,z).normalize(),u.push(M.x,M.y,M.z),m.push(D,1-T),_.push(g++)}S.push(_)}for(let y=0;y<s;y++)for(let _=0;_<r;_++){let T=S[_][y],b=S[_+1][y],I=S[_+1][y+1],D=S[_][y+1];(t>0||_!==0)&&(h.push(T,b,D),E+=3),(e>0||_!==r-1)&&(h.push(b,I,D),E+=3)}c.addGroup(f,E,0),f+=E}function v(M){let w=g,E=new Dt,R=new X,y=0,_=M===!0?t:e,T=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*T,0),u.push(0,T,0),m.push(.5,.5),g++;let b=g;for(let I=0;I<=s;I++){let A=I/s*l+a,N=Math.cos(A),z=Math.sin(A);R.x=_*z,R.y=p*T,R.z=_*N,d.push(R.x,R.y,R.z),u.push(0,T,0),E.x=N*.5+.5,E.y=z*.5*T+.5,m.push(E.x,E.y),g++}for(let I=0;I<s;I++){let D=w+I,A=b+I;M===!0?h.push(A,A+1,D):h.push(A+1,A,D),y+=3}c.addGroup(f,y,M===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Kl=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new X,M=new X,w=new X;for(let E=0;E<e.length;E+=3)m(e[E+0],v),m(e[E+1],M),m(e[E+2],w),l(v,M,w,x)}function l(x,v,M,w){let E=w+1,R=[];for(let y=0;y<=E;y++){R[y]=[];let _=x.clone().lerp(M,y/E),T=v.clone().lerp(M,y/E),b=E-y;for(let I=0;I<=b;I++)I===0&&y===E?R[y][I]=_:R[y][I]=_.clone().lerp(T,I/b)}for(let y=0;y<E;y++)for(let _=0;_<2*(E-y)-1;_++){let T=Math.floor(_/2);_%2===0?(u(R[y][T+1]),u(R[y+1][T]),u(R[y][T])):(u(R[y][T+1]),u(R[y+1][T+1]),u(R[y+1][T]))}}function c(x){let v=new X;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(x),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let x=new X;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let M=p(x)/2/Math.PI+.5,w=f(x)/Math.PI+.5;o.push(M,1-w)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let v=o[x+0],M=o[x+2],w=o[x+4],E=Math.max(v,M,w),R=Math.min(v,M,w);E>.9&&R<.1&&(v<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function m(x,v){let M=x*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function g(){let x=new X,v=new X,M=new X,w=new X,E=new Dt,R=new Dt,y=new Dt;for(let _=0,T=0;_<r.length;_+=9,T+=6){x.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),E.set(o[T+0],o[T+1]),R.set(o[T+2],o[T+3]),y.set(o[T+4],o[T+5]),w.copy(x).add(v).add(M).divideScalar(3);let b=p(w);S(E,T+0,x,b),S(R,T+2,v,b),S(y,T+4,M,b)}}function S(x,v,M,w){w<0&&x.x===1&&(o[v]=x.x-1),M.x===0&&M.z===0&&(o[v]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new le;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ae(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ae(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zo=class extends oi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ql=class extends Zo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Cl=new X,Tu=new cd,Au=new cd,Eu=new cd,Dr=class extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Cl.subVectors(s[0],s[1]).add(s[0]),c=Cl);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),S=Math.pow(d.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);S<1e-4&&(S=1),g<1e-4&&(g=S),p<1e-4&&(p=S),Tu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,S,p),Au.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,S,p),Eu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,S,p)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Au.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Eu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Tu.calc(l),Au.calc(l),Eu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function a0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function yx(i,t){let e=1-i;return e*e*t}function vx(i,t){return 2*(1-i)*i*t}function Mx(i,t){return i*i*t}function Ba(i,t,e,n){return yx(i,t)+vx(i,e)+Mx(i,n)}function Sx(i,t){let e=1-i;return e*e*e*t}function bx(i,t){let e=1-i;return 3*e*e*i*t}function wx(i,t){return 3*(1-i)*i*i*t}function Tx(i,t){return i*i*i*t}function ka(i,t,e,n,s){return Sx(i,t)+bx(i,e)+wx(i,n)+Tx(i,s)}var nc=class extends oi{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ka(t,s.x,r.x,o.x,a.x),ka(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},th=class extends oi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ka(t,s.x,r.x,o.x,a.x),ka(t,s.y,r.y,o.y,a.y),ka(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends oi{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eh=class extends oi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends oi{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ba(t,s.x,r.x,o.x),Ba(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends oi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ba(t,s.x,r.x,o.x),Ba(t,s.y,r.y,o.y),Ba(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(a0(a,l.x,c.x,h.x,d.x),a0(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:Dr,CubicBezierCurve:nc,CubicBezierCurve3:th,EllipseCurve:Zo,LineCurve:ic,LineCurve3:eh,QuadraticBezierCurve:sc,QuadraticBezierCurve3:nh,SplineCurve:rc}),ih=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lu[s.type]().fromJSON(s))}return this}},Ur=class extends ih{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ic(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sc(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new nc(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new rc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Zo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jo=class extends Ur{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ur().fromJSON(s))}return this}};function Ax(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=am(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Px(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let m=i[u],g=i[u+1];m<a&&(a=m),g<l&&(l=g),m>h&&(h=m),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return oc(r,o,e,a,l,c,0),o}function am(i,t,e,n,s){let r;if(s===Gx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=c0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=c0(o/n|0,i[o],i[o+1],r);return r&&jo(r,r.next)&&(cc(r),r=r.next),r}function Nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jo(e,e.next)||Ge(e.prev,e,e.next)===0)){if(cc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oc(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Fx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Cx(i,n,s,r):Ex(i)){t.push(l.i,i.i,c.i),cc(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Rx(Nr(i),t),oc(i,t,e,n,s,r,2)):o===2&&Ix(i,t,e,n,s,r):oc(Nr(i),t,e,n,s,r,1);break}}}function Ex(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=m&&Na(s,a,r,l,o,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,m=Math.min(a,l,c),g=Math.min(h,d,u),S=Math.max(a,l,c),p=Math.max(h,d,u),f=Du(m,g,t,e,n),x=Du(S,p,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=f&&M&&M.z<=x;){if(v.x>=m&&v.x<=S&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Na(a,h,l,d,c,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=m&&M.x<=S&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Na(a,h,l,d,c,u,M.x,M.y)&&Ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=f;){if(v.x>=m&&v.x<=S&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Na(a,h,l,d,c,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=m&&M.x<=S&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Na(a,h,l,d,c,u,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Rx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!jo(n,s)&&lm(n,e,e.next,s)&&ac(n,s)&&ac(s,n)&&(t.push(n.i,e.i,s.i),cc(e),cc(e.next),e=i=s),e=e.next}while(e!==i);return Nr(e)}function Ix(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kx(o,a)){let l=hm(o,a);o=Nr(o,o.next),l=Nr(l,l.next),oc(o,t,e,n,s,r,0),oc(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Px(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=am(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bx(c))}s.sort(Lx);for(let r=0;r<s.length;r++)e=Dx(s[r],e);return e}function Lx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dx(i,t){let e=Ux(i,t);if(!e)return t;let n=hm(e,i);return Nr(n,n.next),Nr(e,e.next)}function Ux(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(jo(i,e))return e;do{if(jo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ac(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Nx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Nx(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Fx(i,t,e,n){let s=i;do s.z===0&&(s.z=Du(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ox(s)}function Ox(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Du(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Na(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&cm(i,t,e,n,s,r,o,a)}function kx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zx(i,t)&&(ac(i,t)&&ac(t,i)&&Vx(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||jo(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jo(i,t){return i.x===t.x&&i.y===t.y}function lm(i,t,e,n){let s=Il(Ge(i,t,e)),r=Il(Ge(i,t,n)),o=Il(Ge(e,n,i)),a=Il(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Rl(i,e,t)||r===0&&Rl(i,n,t)||o===0&&Rl(e,i,n)||a===0&&Rl(e,t,n))}function Rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Il(i){return i>0?1:i<0?-1:0}function zx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ac(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Vx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hm(i,t){let e=Uu(i.i,i.x,i.y),n=Uu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function c0(i,t,e,n){let s=Uu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nu=class{static triangulate(t,e,n=2){return Ax(t,e,n)}},Cr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];l0(t),h0(n,t);let o=t.length;e.forEach(l0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,h0(n,e[l]);let a=Nu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function l0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function h0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var lc=class i extends Ee{constructor(t=new Jo([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Hx,v,M=!1,w,E,R,y;if(f){v=f.getSpacedPoints(h),M=!0,u=!1;let G=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(h,G),E=new X,R=new X,y=new X}u||(p=0,m=0,g=0,S=0);let _=a.extractPoints(c),T=_.shape,b=_.holes;if(!Cr.isClockWise(T)){T=T.reverse();for(let G=0,j=b.length;G<j;G++){let et=b[G];Cr.isClockWise(et)&&(b[G]=et.reverse())}}function D(G){let et=10000000000000001e-36,Q=G[0];for(let U=1;U<=G.length;U++){let mt=U%G.length,yt=G[mt],wt=yt.x-Q.x,vt=yt.y-Q.y,B=wt*wt+vt*vt,C=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(Q.x),Math.abs(Q.y)),P=et*C*C;if(B<=P){G.splice(mt,1),U--;continue}Q=yt}}D(T),b.forEach(D);let A=b.length,N=T;for(let G=0;G<A;G++){let j=b[G];T=T.concat(j)}function z(G,j,et){return j||Qt("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(j,et)}let H=T.length;function q(G,j,et){let Q,U,mt,yt=G.x-j.x,wt=G.y-j.y,vt=et.x-G.x,B=et.y-G.y,C=yt*yt+wt*wt,P=yt*B-wt*vt;if(Math.abs(P)>Number.EPSILON){let W=Math.sqrt(C),J=Math.sqrt(vt*vt+B*B),F=j.x-wt/W,Y=j.y+yt/W,K=et.x-B/J,lt=et.y+vt/J,ft=((K-F)*B-(lt-Y)*vt)/(yt*B-wt*vt);Q=F+yt*ft-G.x,U=Y+wt*ft-G.y;let ht=Q*Q+U*U;if(ht<=2)return new Dt(Q,U);mt=Math.sqrt(ht/2)}else{let W=!1;yt>Number.EPSILON?vt>Number.EPSILON&&(W=!0):yt<-Number.EPSILON?vt<-Number.EPSILON&&(W=!0):Math.sign(wt)===Math.sign(B)&&(W=!0),W?(Q=-wt,U=yt,mt=Math.sqrt(C)):(Q=yt,U=wt,mt=Math.sqrt(C/2))}return new Dt(Q/mt,U/mt)}let L=[];for(let G=0,j=N.length,et=j-1,Q=G+1;G<j;G++,et++,Q++)et===j&&(et=0),Q===j&&(Q=0),L[G]=q(N[G],N[et],N[Q]);let $=[],st,ct=L.concat();for(let G=0,j=A;G<j;G++){let et=b[G];st=[];for(let Q=0,U=et.length,mt=U-1,yt=Q+1;Q<U;Q++,mt++,yt++)mt===U&&(mt=0),yt===U&&(yt=0),st[Q]=q(et[Q],et[mt],et[yt]);$.push(st),ct=ct.concat(st)}let pt;if(p===0)pt=Cr.triangulateShape(N,b);else{let G=[],j=[];for(let et=0;et<p;et++){let Q=et/p,U=m*Math.cos(Q*Math.PI/2),mt=g*Math.sin(Q*Math.PI/2)+S;for(let yt=0,wt=N.length;yt<wt;yt++){let vt=z(N[yt],L[yt],mt);O(vt.x,vt.y,-U),Q===0&&G.push(vt)}for(let yt=0,wt=A;yt<wt;yt++){let vt=b[yt];st=$[yt];let B=[];for(let C=0,P=vt.length;C<P;C++){let W=z(vt[C],st[C],mt);O(W.x,W.y,-U),Q===0&&B.push(W)}Q===0&&j.push(B)}}pt=Cr.triangulateShape(G,j)}let Ct=pt.length,Tt=g+S;for(let G=0;G<H;G++){let j=u?z(T[G],ct[G],Tt):T[G];M?(R.copy(w.normals[0]).multiplyScalar(j.x),E.copy(w.binormals[0]).multiplyScalar(j.y),y.copy(v[0]).add(R).add(E),O(y.x,y.y,y.z)):O(j.x,j.y,0)}for(let G=1;G<=h;G++)for(let j=0;j<H;j++){let et=u?z(T[j],ct[j],Tt):T[j];M?(R.copy(w.normals[G]).multiplyScalar(et.x),E.copy(w.binormals[G]).multiplyScalar(et.y),y.copy(v[G]).add(R).add(E),O(y.x,y.y,y.z)):O(et.x,et.y,d/h*G)}for(let G=p-1;G>=0;G--){let j=G/p,et=m*Math.cos(j*Math.PI/2),Q=g*Math.sin(j*Math.PI/2)+S;for(let U=0,mt=N.length;U<mt;U++){let yt=z(N[U],L[U],Q);O(yt.x,yt.y,d+et)}for(let U=0,mt=b.length;U<mt;U++){let yt=b[U];st=$[U];for(let wt=0,vt=yt.length;wt<vt;wt++){let B=z(yt[wt],st[wt],Q);M?O(B.x,B.y+v[h-1].y,v[h-1].x+et):O(B.x,B.y,d+et)}}}at(),xt();function at(){let G=s.length/3;if(u){let j=0,et=H*j;for(let Q=0;Q<Ct;Q++){let U=pt[Q];Z(U[2]+et,U[1]+et,U[0]+et)}j=h+p*2,et=H*j;for(let Q=0;Q<Ct;Q++){let U=pt[Q];Z(U[0]+et,U[1]+et,U[2]+et)}}else{for(let j=0;j<Ct;j++){let et=pt[j];Z(et[2],et[1],et[0])}for(let j=0;j<Ct;j++){let et=pt[j];Z(et[0]+H*h,et[1]+H*h,et[2]+H*h)}}n.addGroup(G,s.length/3-G,0)}function xt(){let G=s.length/3,j=0;ot(N,j),j+=N.length;for(let et=0,Q=b.length;et<Q;et++){let U=b[et];ot(U,j),j+=U.length}n.addGroup(G,s.length/3-G,1)}function ot(G,j){let et=G.length;for(;--et>=0;){let Q=et,U=et-1;U<0&&(U=G.length-1);for(let mt=0,yt=h+p*2;mt<yt;mt++){let wt=H*mt,vt=H*(mt+1),B=j+Q+wt,C=j+U+wt,P=j+U+vt,W=j+Q+vt;tt(B,C,P,W)}}}function O(G,j,et){l.push(G),l.push(j),l.push(et)}function Z(G,j,et){it(G),it(j),it(et);let Q=s.length/3,U=x.generateTopUV(n,s,Q-3,Q-2,Q-1);V(U[0]),V(U[1]),V(U[2])}function tt(G,j,et,Q){it(G),it(j),it(Q),it(j),it(et),it(Q);let U=s.length/3,mt=x.generateSideWallUV(n,s,U-6,U-3,U-2,U-1);V(mt[0]),V(mt[1]),V(mt[3]),V(mt[1]),V(mt[2]),V(mt[3])}function it(G){s.push(l[G*3+0]),s.push(l[G*3+1]),s.push(l[G*3+2])}function V(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lu[s.type]().fromJSON(s)),new i(n,t.options)}},Hx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,o),new Dt(a,l),new Dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],m=t[s*3+1],g=t[s*3+2],S=t[r*3],p=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Dt(o,1-l),new Dt(c,1-d),new Dt(u,1-g),new Dt(S,1-f)]:[new Dt(a,1-l),new Dt(h,1-d),new Dt(m,1-g),new Dt(p,1-f)]}};function Wx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hc=class i extends Kl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var we=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,m=[],g=[],S=[],p=[];for(let f=0;f<h;f++){let x=f*u-o;for(let v=0;v<c;v++){let M=v*d-r;g.push(M,-x,0),S.push(0,0,1),p.push(v/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let v=x+c*f,M=x+c*(f+1),w=x+1+c*(f+1),E=x+1+c*f;m.push(v,M,E),m.push(M,w,E)}this.setIndex(m),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(S,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fr=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,m=new X,g=new Dt;for(let S=0;S<=s;S++){for(let p=0;p<=n;p++){let f=r+p/n*o;m.x=d*Math.cos(f),m.y=d*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let S=0;S<s;S++){let p=S*(n+1);for(let f=0;f<n;f++){let x=f+p,v=x,M=x+n+1,w=x+n+2,E=x+1;a.push(v,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fc=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new X,u=new X,m=[],g=[],S=[],p=[];for(let f=0;f<=n;f++){let x=[],v=f/n,M=0;f===0&&o===0?M=.5/e:f===n&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let E=w/e;d.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(E+M,1-v),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){let v=h[f][x+1],M=h[f][x],w=h[f+1][x],E=h[f+1][x+1];(f!==0||o>0)&&m.push(v,M,E),(f!==n-1||l<Math.PI)&&m.push(M,w,E)}this.setIndex(m),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(S,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Gr(i[e]);for(let s in n)t[s]=n[s]}return t}function Xx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var fm={clone:Gr,merge:Cn},qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qx,this.fragmentShader=Yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=Xx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sh=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},de=class extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sd,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rh=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oh=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function f0(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function um(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var Ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ah=class extends Ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ar,endingEnd:Ar}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Er:r=t,a=2*e-n;break;case Va:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Er:o=t,l=2*n-e;break;case Va:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),S=g*g,p=S*g,f=-u*p+2*u*S-u*g,x=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*g+1,v=(-1-m)*p+(1.5+m)*S+.5*g,M=m*p-m*S;for(let w=0;w!==a;++w)r[w]=f*o[h+w]+x*o[c+w]+v*o[l+w]+M*o[d+w];return r}},uc=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},ch=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lh=class extends Ks{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.settings||this.DefaultSettings_,d=h.inTangents,u=h.outTangents;if(!d||!u){let S=(n-e)/(s-e),p=1-S;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*S;return r}let m=a*2,g=t-1;for(let S=0;S!==a;++S){let p=o[c+S],f=o[l+S],x=g*m+S*2,v=u[x],M=u[x+1],w=t*m+S*2,E=d[w],R=d[w+1],y=(n-e)/(s-e),_,T,b,I,D;for(let A=0;A<8;A++){_=y*y,T=_*y,b=1-y,I=b*b,D=I*b;let z=D*e+3*I*y*v+3*b*_*E+T*s-n;if(Math.abs(z)<1e-10)break;let H=3*I*(v-e)+6*b*y*(E-v)+3*_*(s-E);if(Math.abs(H)<1e-10)break;y=y-z/H,y=Math.max(0,Math.min(1,y))}r[S]=D*p+3*I*y*M+3*b*_*R+T*f}return r}},zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pl(e,this.TimeBufferType),this.values=Pl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pl(t.times,Array),values:Pl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case ql:e=this.InterpolantFactoryMethodLinear;break;case Ul:e=this.InterpolantFactoryMethodSmooth;break;case Iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Ul;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ng(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ul,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,m=d+n;for(let g=0;g!==n;++g){let S=e[d+g];if(S!==e[u+g]||S!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ql;var As=class extends zn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=za;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="color";var Or=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Or.prototype.ValueTypeName="number";var hh=class extends Ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},Es=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}};Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends zn{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=za;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Rs.prototype.ValueTypeName="vector";var Br=class{constructor(t="",e=-1,n=[],s=af){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(jx(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Zx(l);l=f0(l,1,h),c=f0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Or(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if($t("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return Qt("AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,m,g,S){if(m.length!==0){let p=[],f=[];um(m,p,f,g),p.length!==0&&S.push(new d(u,p,f))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let m={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let S=0;S<u[g].morphTargets.length;S++)m[u[g].morphTargets[S]]=-1;for(let S in m){let p=[],f=[];for(let x=0;x!==u[g].morphTargets.length;++x){let v=u[g];p.push(v.time),f.push(v.morphTarget===S?1:0)}s.push(new Or(".morphTargetInfluence["+S+"]",p,f))}l=m.length*o}else{let m=".bones["+e[d].name+"]";n(Rs,m+".position",u,"pos",s),n(Es,m+".quaternion",u,"rot",s),n(Rs,m+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Jx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Or;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return dc;case"quaternion":return Es;case"bool":case"boolean":return As;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Jx(i.type);if(i.times===void 0){let e=[],n=[];um(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var fh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new fh,uh=class{constructor(t){this.manager=t!==void 0?t:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};uh.DEFAULT_MATERIAL_NAME="__DEFAULT";var $o=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},pc=class extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cu=new le,u0=new X,d0=new X,dh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;u0.setFromMatrixPosition(t.matrixWorld),e.position.copy(u0),d0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(d0),e.updateMatrixWorld(),Cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Oo||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ll=new X,Dl=new Ne,Wi=new X,mc=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ll,Dl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Ll,Dl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zs=new X,p0=new Dt,m0=new Dt,dn=class extends mc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z)}getViewSize(t,e){return this.getViewBounds(t,p0,m0),e.subVectors(m0,p0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fu=class extends dh{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},gc=class extends $o{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qs=class extends mc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ou=class extends dh{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xc=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Uo=-90,No=1,ph=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Uo,No,t,e);s.layers=this.layers,this.add(s);let r=new dn(Uo,No,t,e);r.layers=this.layers,this.add(r);let o=new dn(Uo,No,t,e);o.layers=this.layers,this.add(o);let a=new dn(Uo,No,t,e);a.layers=this.layers,this.add(a);let l=new dn(Uo,No,t,e);l.layers=this.layers,this.add(l);let c=new dn(Uo,No,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mh=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gh=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){Ne.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let o=this._workIndex*r;Ne.multiplyQuaternionsFlat(t,o,t,e,t,n),Ne.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*s}}},hd="\\[\\]\\.:\\/",$x=new RegExp("["+hd+"]","g"),fd="[^"+hd+"]",Kx="[^"+hd.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",fd),t2=/(WCOD+)?/.source.replace("WCOD",Kx),e2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),n2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),i2=new RegExp("^"+Qx+t2+e2+n2+"$"),s2=["material","materials","bones","map"],Bu=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($x,"")}static parseTrackName(t){let e=i2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Bu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xh=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Ar,endingEnd:Ar};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=W0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case q0:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case af:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,o=n===X0;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===H0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){let a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings;n?(s.endingStart=Er,s.endingEnd=Er):(t?s.endingStart=this.zeroSlopeAtStart?Er:Ar:s.endingStart=Va,e?s.endingEnd=this.zeroSlopeAtEnd?Er:Ar:s.endingEnd=Va)}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},r2=new Float32Array(1),sn=class extends Yi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){let u=s[d],m=u.name,g=h[m];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,m));continue}let S=e&&e._propertyBindings[d].binding.parsedPath;g=new gh(Pe.create(n,m,S),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,m),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let d=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new uc(new Float32Array(2),new Float32Array(2),1,r2),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,o=typeof t=="string"?Br.findByName(s,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=af),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new xh(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?Br.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,d=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var g0=new le,_c=class{constructor(t,e,n=0,s=1/0){this.ray=new Xo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return g0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(g0),this}intersectObject(t,e=!0,n=[]){return ku(t,this,n,e),n.sort(x0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ku(t[s],this,n,e);return n.sort(x0),n}};function x0(i,t){return i.distance-t.distance}function ku(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ku(r[o],t,e,!0)}}function ud(i,t,e,n){let s=o2(n);switch(e){case nd:return i*t;case wh:return i*t/s.components*s.byteLength;case Th:return i*t/s.components*s.byteLength;case Vr:return i*t*2/s.components*s.byteLength;case Ah:return i*t*2/s.components*s.byteLength;case id:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case Eh:return i*t*4/s.components*s.byteLength;case Sc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:case Ph:return Math.max(i,16)*Math.max(t,8)/4;case Ch:case Ih:return Math.max(i,8)*Math.max(t,8)/2;case Lh:case Dh:case Nh:case Fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uh:case Oh:case Bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $h:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qh:case tf:case ef:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nf:case sf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rf:case of:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o2(i){switch(i){case Vn:case Ku:return{byteLength:1,components:1};case Qo:case Qu:case Ki:return{byteLength:2,components:1};case Sh:case bh:return{byteLength:2,components:4};case Ui:case Mh:case ci:return{byteLength:4,components:1};case td:case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Fm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function f2(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){let g=d[u],S=d[m];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,d[u]=S)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){let S=d[m];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var u2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d2=`#ifdef USE_ALPHAHASH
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
#endif`,p2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_2=`#ifdef USE_AOMAP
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
#endif`,y2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v2=`#ifdef USE_BATCHING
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
#endif`,M2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T2=`#ifdef USE_IRIDESCENCE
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
#endif`,A2=`#ifdef USE_BUMPMAP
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
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N2=`#define PI 3.141592653589793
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
} // validated`,F2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O2=`vec3 transformedNormal = objectNormal;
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
#endif`,B2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G2="gl_FragColor = linearToOutputTexel( gl_FragColor );",H2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W2=`#ifdef USE_ENVMAP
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
#endif`,X2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,q2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z2=`#ifdef USE_ENVMAP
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
#endif`,j2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q2=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,f_=`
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`float getShadowMask() {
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
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`uniform float scale;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ey=`#define LAMBERT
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
}`,Cy=`#define LAMBERT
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
}`,Ry=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define NORMAL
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,Uy=`#define PHONG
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
}`,Ny=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define TOON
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
}`,By=`#define TOON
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
}`,ky=`uniform float size;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Gy=`uniform vec3 color;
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
}`,Hy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:u2,alphahash_pars_fragment:d2,alphamap_fragment:p2,alphamap_pars_fragment:m2,alphatest_fragment:g2,alphatest_pars_fragment:x2,aomap_fragment:_2,aomap_pars_fragment:y2,batching_pars_vertex:v2,batching_vertex:M2,begin_vertex:S2,beginnormal_vertex:b2,bsdfs:w2,iridescence_fragment:T2,bumpmap_pars_fragment:A2,clipping_planes_fragment:E2,clipping_planes_pars_fragment:C2,clipping_planes_pars_vertex:R2,clipping_planes_vertex:I2,color_fragment:P2,color_pars_fragment:L2,color_pars_vertex:D2,color_vertex:U2,common:N2,cube_uv_reflection_fragment:F2,defaultnormal_vertex:O2,displacementmap_pars_vertex:B2,displacementmap_vertex:k2,emissivemap_fragment:z2,emissivemap_pars_fragment:V2,colorspace_fragment:G2,colorspace_pars_fragment:H2,envmap_fragment:W2,envmap_common_pars_fragment:X2,envmap_pars_fragment:q2,envmap_pars_vertex:Y2,envmap_physical_pars_fragment:s_,envmap_vertex:Z2,fog_vertex:J2,fog_pars_vertex:j2,fog_fragment:$2,fog_pars_fragment:K2,gradientmap_pars_fragment:Q2,lightmap_pars_fragment:t_,lights_lambert_fragment:e_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:o_,lights_phong_fragment:a_,lights_phong_pars_fragment:c_,lights_physical_fragment:l_,lights_physical_pars_fragment:h_,lights_fragment_begin:f_,lights_fragment_maps:u_,lights_fragment_end:d_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:x_,map_fragment:__,map_pars_fragment:y_,map_particle_fragment:v_,map_particle_pars_fragment:M_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:b_,morphinstance_vertex:w_,morphcolor_vertex:T_,morphnormal_vertex:A_,morphtarget_pars_vertex:E_,morphtarget_vertex:C_,normal_fragment_begin:R_,normal_fragment_maps:I_,normal_pars_fragment:P_,normal_pars_vertex:L_,normal_vertex:D_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:B_,opaque_fragment:k_,packing:z_,premultiplied_alpha_fragment:V_,project_vertex:G_,dithering_fragment:H_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:Z_,shadowmap_vertex:J_,shadowmask_pars_fragment:j_,skinbase_vertex:$_,skinning_pars_vertex:K_,skinning_vertex:Q_,skinnormal_vertex:ty,specularmap_fragment:ey,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:cy,uv_vertex:ly,worldpos_vertex:hy,background_vert:fy,background_frag:uy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:_y,distance_vert:yy,distance_frag:vy,equirect_vert:My,equirect_frag:Sy,linedashed_vert:by,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Ay,meshlambert_vert:Ey,meshlambert_frag:Cy,meshmatcap_vert:Ry,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:Uy,meshphysical_vert:Ny,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Vy,shadow_frag:Gy,sprite_vert:Hy,sprite_frag:Wy},Nt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ts={basic:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Cn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Cn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Cn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Cn([Nt.points,Nt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Cn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Cn([Nt.common,Nt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Cn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Cn([Nt.sprite,Nt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Cn([Nt.common,Nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Cn([Nt.lights,Nt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ts.physical={uniforms:Cn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var hf={r:0,b:0,g:0},Hr=new tn,Xy=new le;function qy(i,t,e,n,s,r){let o=new Kt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function m(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let M=x.backgroundBlurriness>0;v=t.get(v,M)}return v}function g(x){let v=!1,M=m(x);M===null?p(o,a):M&&M.isColor&&(p(M,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(x,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===vc)?(c===void 0&&(c=new Vt(new me(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Gr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Hr.copy(v.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(Hr)),c.material.toneMapped=pe.getTransfer(M.colorSpace)!==ve,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Vt(new we(2,2),new ai({name:"BackgroundMaterial",uniforms:Gr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(hf,ld(i)),e.buffers.color.setClear(hf.r,hf.g,hf.b,v,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:S,dispose:f}}function Yy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,I,D,A,N){let z=!1,H=d(b,A,D,I);r!==H&&(r=H,c(r.object)),z=m(b,A,D,N),z&&g(b,A,D,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(b,I,D,A),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,I,D,A){let N=A.wireframe===!0,z=n[I.id];z===void 0&&(z={},n[I.id]=z);let H=b.isInstancedMesh===!0?b.id:0,q=z[H];q===void 0&&(q={},z[H]=q);let L=q[D.id];L===void 0&&(L={},q[D.id]=L);let $=L[N];return $===void 0&&($=u(l()),L[N]=$),$}function u(b){let I=[],D=[],A=[];for(let N=0;N<e;N++)I[N]=0,D[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:A,object:b,attributes:{},index:null}}function m(b,I,D,A){let N=r.attributes,z=I.attributes,H=0,q=D.getAttributes();for(let L in q)if(q[L].location>=0){let st=N[L],ct=z[L];if(ct===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),st===void 0||st.attribute!==ct||ct&&st.data!==ct.data)return!0;H++}return r.attributesNum!==H||r.index!==A}function g(b,I,D,A){let N={},z=I.attributes,H=0,q=D.getAttributes();for(let L in q)if(q[L].location>=0){let st=z[L];st===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(st=b.instanceColor));let ct={};ct.attribute=st,st&&st.data&&(ct.data=st.data),N[L]=ct,H++}r.attributes=N,r.attributesNum=H,r.index=A}function S(){let b=r.newAttributes;for(let I=0,D=b.length;I<D;I++)b[I]=0}function p(b){f(b,0)}function f(b,I){let D=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;D[b]=1,A[b]===0&&(i.enableVertexAttribArray(b),A[b]=1),N[b]!==I&&(i.vertexAttribDivisor(b,I),N[b]=I)}function x(){let b=r.newAttributes,I=r.enabledAttributes;for(let D=0,A=I.length;D<A;D++)I[D]!==b[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function v(b,I,D,A,N,z,H){H===!0?i.vertexAttribIPointer(b,I,D,N,z):i.vertexAttribPointer(b,I,D,A,N,z)}function M(b,I,D,A){S();let N=A.attributes,z=D.getAttributes(),H=I.defaultAttributeValues;for(let q in z){let L=z[q];if(L.location>=0){let $=N[q];if($===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let st=$.normalized,ct=$.itemSize,pt=t.get($);if(pt===void 0)continue;let Ct=pt.buffer,Tt=pt.type,at=pt.bytesPerElement,xt=Tt===i.INT||Tt===i.UNSIGNED_INT||$.gpuType===Mh;if($.isInterleavedBufferAttribute){let ot=$.data,O=ot.stride,Z=$.offset;if(ot.isInstancedInterleavedBuffer){for(let tt=0;tt<L.locationSize;tt++)f(L.location+tt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let tt=0;tt<L.locationSize;tt++)p(L.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let tt=0;tt<L.locationSize;tt++)v(L.location+tt,ct/L.locationSize,Tt,st,O*at,(Z+ct/L.locationSize*tt)*at,xt)}else{if($.isInstancedBufferAttribute){for(let ot=0;ot<L.locationSize;ot++)f(L.location+ot,$.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ot=0;ot<L.locationSize;ot++)p(L.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let ot=0;ot<L.locationSize;ot++)v(L.location+ot,ct/L.locationSize,Tt,st,ct*at,ct/L.locationSize*ot*at,xt)}}else if(H!==void 0){let st=H[q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(L.location,st);break;case 3:i.vertexAttrib3fv(L.location,st);break;case 4:i.vertexAttrib4fv(L.location,st);break;default:i.vertexAttrib1fv(L.location,st)}}}}x()}function w(){_();for(let b in n){let I=n[b];for(let D in I){let A=I[D];for(let N in A){let z=A[N];for(let H in z)h(z[H].object),delete z[H];delete A[N]}}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let D in I){let A=I[D];for(let N in A){let z=A[N];for(let H in z)h(z[H].object),delete z[H];delete A[N]}}delete n[b.id]}function R(b){for(let I in n){let D=n[I];for(let A in D){let N=D[A];if(N[b.id]===void 0)continue;let z=N[b.id];for(let H in z)h(z[H].object),delete z[H];delete N[b.id]}}}function y(b){for(let I in n){let D=n[I],A=b.isInstancedMesh===!0?b.id:0,N=D[A];if(N!==void 0){for(let z in N){let H=N[z];for(let q in H)h(H[q].object),delete H[q];delete N[z]}delete D[A],Object.keys(D).length===0&&delete n[I]}}}function _(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:S,enableAttribute:p,disableUnusedAttributes:x}}function Zy(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function l(c,h,d,u){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let S=0;S<d;S++)g+=h[S]*u[S];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==li&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let y=R===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ci&&!y)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:w,samples:E}}function jy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ue,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let g=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,v=x*4,M=f.clippingState||null;l.value=M,M=h(g,u,v,m);for(let w=0;w!==v;++w)M[w]=e[w];f.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,g!==!0||p===null){let f=m+S*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,M=m;v!==S;++v,M+=4)o.copy(d[v]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}var ir=4,pm=[.125,.215,.35,.446,.526,.582],Xr=20,$y=256,Ac=new Qs,mm=new Kt,dd=null,pd=0,md=0,gd=!1,Ky=new X,uf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ky}=r;dd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(dd,pd,md),this._renderer.xr.enabled=gd,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Ki,format:li,colorSpace:Pr,depthBuffer:!1},s=gm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gm(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Qy(r)),this._blurMaterial=ev(r,t,e),this._ggxMaterial=tv(r,t,e)}return s}_compileMaterial(t){let e=new Vt(new Ee,t);this._renderer.compile(e,Ac)}_sceneToCubeUV(t,e,n,s,r){let l=new dn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(mm),d.toneMapping=Di,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Vt(new me,new he({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,p=S.material,f=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,f=!0):(p.color.copy(mm),f=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;ea(s,M*w,v>2?w:0,w,w),d.setRenderTarget(s),f&&d.render(S,l),d.render(t,l)}d.toneMapping=m,d.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===tr||t.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ea(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ac)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,m=d*u,{_lodMax:g}=this,S=this._sizeLods[n],p=3*S*(n>g-ir?n-g+ir:0),f=4*(this._cubeSize-S);l.envMap.value=t.texture,l.roughness.value=m,l.mipInt.value=g-e,ea(r,p,f,3*S,2*S),s.setRenderTarget(r),s.render(a,Ac),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,ea(t,p,f,3*S,2*S),s.setRenderTarget(t),s.render(a,Ac)}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Qt("blur direction must be either latitudinal or longitudinal!");let h=3,d=this._lodMeshes[s];d.material=c;let u=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Xr-1),S=r/g,p=isFinite(r)?1+Math.floor(h*S):Xr;p>Xr&&$t(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xr}`);let f=[],x=0;for(let R=0;R<Xr;++R){let y=R/S,_=Math.exp(-y*y/2);f.push(_),R===0?x+=_:R<p&&(x+=2*_)}for(let R=0;R<f.length;R++)f[R]=f[R]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let M=this._sizeLods[s],w=3*M*(s>v-ir?s-v+ir:0),E=4*(this._cubeSize-M);ea(e,w,E,3*M,2*M),l.setRenderTarget(e),l.render(d,Ac)}};function Qy(i){let t=[],e=[],n=[],s=i,r=i-ir+1+pm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ir?l=pm[o-i+ir-1]:o===0&&(l=0),e.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,S=3,p=2,f=1,x=new Float32Array(S*g*m),v=new Float32Array(p*g*m),M=new Float32Array(f*g*m);for(let E=0;E<m;E++){let R=E%3*2/3-1,y=E>2?0:-1,_=[R,y,0,R+2/3,y,0,R+2/3,y+1,0,R,y,0,R+2/3,y+1,0,R,y+1,0];x.set(_,S*g*E),v.set(u,p*g*E);let T=[E,E,E,E,E,E];M.set(T,f*g*E)}let w=new Ee;w.setAttribute("position",new $e(x,S)),w.setAttribute("uv",new $e(v,p)),w.setAttribute("faceIndex",new $e(M,f)),n.push(new Vt(w,null)),s>ir&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function gm(i,t,e){let n=new ri(i,t,e);return n.texture.mapping=vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tv(i,t,e){return new ai({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$y,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mf(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function ev(i,t,e){let n=new Float32Array(Xr),s=new X(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mf(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function xm(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function _m(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}var df=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:$i});r.uniforms.tEquirect.value=e;let o=new Vt(s,r),a=e.minFilter;return e.minFilter===er&&(e.minFilter=pn),new ph(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function nv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===_h||m===yh)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new df(g.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let m=u.mapping,g=m===_h||m===yh,S=m===tr||m===zr;if(g||S){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new uf(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return g&&x&&x.height>0||S&&x&&l(x)?(n===null&&(n=new uf(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===_h?u.mapping=tr:m===yh&&(u.mapping=zr),u}function l(u){let m=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xa("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER)}function c(d){let u=[],m=d.index,g=d.attributes.position,S=0;if(g===void 0)return;if(m!==null){let x=m.array;S=m.version;for(let v=0,M=x.length;v<M;v+=3){let w=x[v+0],E=x[v+1],R=x[v+2];u.push(w,E,E,R,R,w)}}else{let x=g.array;S=g.version;for(let v=0,M=x.length/3-1;v<M;v+=3){let w=v+0,E=v+1,R=v+2;u.push(w,E,E,R,R,w)}}let p=new(g.count>=65535?Za:Lr)(u,1);p.version=S;let f=r.get(d);f&&t.remove(f),r.set(d,p)}function h(d){let u=r.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function rv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,m){i.drawElements(n,m,r,u*o),e.update(m,n,1)}function c(u,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,u*o,g),e.update(m,n,g))}function h(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,n,1)}function d(u,m,g,S){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)c(u[f]/o,m[f],S[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,S,0,g);let f=0;for(let x=0;x<g;x++)f+=m[x]*S[x];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ov(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function av(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),S===!0&&(v=3);let M=a.attributes.position.count*v,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*w*4*d),R=new qa(E,M,w,d);R.type=ci,R.needsUpdate=!0;let y=v*4;for(let T=0;T<d;T++){let b=p[T],I=f[T],D=x[T],A=M*w*4*T;for(let N=0;N<b.count;N++){let z=N*y;m===!0&&(s.fromBufferAttribute(b,N),E[A+z+0]=s.x,E[A+z+1]=s.y,E[A+z+2]=s.z,E[A+z+3]=0),g===!0&&(s.fromBufferAttribute(I,N),E[A+z+4]=s.x,E[A+z+5]=s.y,E[A+z+6]=s.z,E[A+z+7]=0),S===!0&&(s.fromBufferAttribute(D,N),E[A+z+8]=s.x,E[A+z+9]=s.y,E[A+z+10]=s.z,E[A+z+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new Dt(M,w)},n.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function cv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var lv={[Wu]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[Yu]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function hv(i,t,e,n,s){let r=new ri(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),o=new ri(t,e,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),a=new Ee;a.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new ie([0,2,0,0,2,0],2));let l=new sh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Vt(a,l),h=new Qs(-1,1,1,-1,0,1),d=null,u=null,m=!1,g,S=null,p=[],f=!1;this.setSize=function(x,v){r.setSize(x,v),o.setSize(x,v);for(let M=0;M<p.length;M++){let w=p[M];w.setSize&&w.setSize(x,v)}},this.setEffects=function(x){p=x,f=p.length>0&&p[0].isRenderPass===!0;let v=r.width,M=r.height;for(let w=0;w<p.length;w++){let E=p[w];E.setSize&&E.setSize(v,M)}},this.begin=function(x,v){if(m||x.toneMapping===Di&&p.length===0)return!1;if(S=v,v!==null){let M=v.width,w=v.height;(r.width!==M||r.height!==w)&&this.setSize(M,w)}return f===!1&&x.setRenderTarget(r),g=x.toneMapping,x.toneMapping=Di,!0},this.hasRenderPass=function(){return f},this.end=function(x,v){x.toneMapping=g,m=!0;let M=r,w=o;for(let E=0;E<p.length;E++){let R=p[E];if(R.enabled!==!1&&(R.render(x,w,M,v),R.needsSwap!==!1)){let y=M;M=w,w=y}}if(d!==x.outputColorSpace||u!==x.toneMapping){d=x.outputColorSpace,u=x.toneMapping,l.defines={},pe.getTransfer(d)===ve&&(l.defines.SRGB_TRANSFER="");let E=lv[u];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(S),x.render(c,h),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var Om=new Nn,yd=new $s(1,1),Bm=new qa,km=new jl,zm=new Qa,ym=[],vm=[],Mm=new Float32Array(16),Sm=new Float32Array(9),bm=new Float32Array(4);function ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ym[s];if(r===void 0&&(r=new Float32Array(s),ym[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gf(i,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),on(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),on(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Mm.set(n),i.uniformMatrix4fv(this.addr,!1,Mm),on(e,n)}}function _v(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yd.compareFunction=e.isReversedDepthBuffer()?lf:cf,r=yd):r=Om,e.setTexture2D(t||r,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||km,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zm,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bm,s)}function Iv(i){switch(i){case 5126:return fv;case 35664:return uv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return vv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=ia(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){let e=ia(t,this.size,3);i.uniform3fv(this.addr,e)}function Uv(i,t){let e=ia(t,this.size,4);i.uniform4fv(this.addr,e)}function Nv(i,t){let e=ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fv(i,t){let e=ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ov(i,t){let e=ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bv(i,t){i.uniform1iv(this.addr,t)}function kv(i,t){i.uniform2iv(this.addr,t)}function zv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Hv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function Xv(i,t){i.uniform4uiv(this.addr,t)}function qv(i,t,e){let n=this.cache,s=t.length,r=gf(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yd:o=Om;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Yv(i,t,e){let n=this.cache,s=t.length,r=gf(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||km,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=gf(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zm,r[o])}function Jv(i,t,e){let n=this.cache,s=t.length,r=gf(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bm,r[o])}function jv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Uv;case 35674:return Nv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}var vd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},Md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jv(e.type)}},Sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xd=/(\w+)(\])?(\[|\.)?/g;function wm(i,t){i.seq.push(t),i.map[t.id]=t}function $v(i,t,e){let n=i.name,s=n.length;for(xd.lastIndex=0;;){let r=xd.exec(n),o=xd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wm(e,c===void 0?new vd(a,i,t):new Md(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Sd(a),wm(e,d)),e=d}}}var na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);$v(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kv=37297,Qv=0;function t3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Am=new se;function e3(i){pe._getMatrix(Am,pe.workingColorSpace,i);let t=`mat3( ${Am.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ga:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Em(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+t3(i.getShaderSource(t),a)}else return r}function n3(i,t){let e=e3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var i3={[Wu]:"Linear",[Xu]:"Reinhard",[qu]:"Cineon",[Yu]:"ACESFilmic",[Ju]:"AgX",[ju]:"Neutral",[Zu]:"Custom"};function s3(i,t){let e=i3[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ff=new X;function r3(){pe.getLuminanceCoefficients(ff);let i=ff.x.toFixed(4),t=ff.y.toFixed(4),e=ff.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function a3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cc(i){return i!==""}function Cm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l3=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(i){return i.replace(l3,f3)}var h3=new Map;function f3(i,t){let e=re[t];if(e===void 0){let n=h3.get(t);if(n!==void 0)e=re[n],$t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bd(e)}var u3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(i){return i.replace(u3,d3)}function d3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var p3={[kr]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};function m3(i){return p3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g3={[tr]:"ENVMAP_TYPE_CUBE",[zr]:"ENVMAP_TYPE_CUBE",[vc]:"ENVMAP_TYPE_CUBE_UV"};function x3(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":g3[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var _3={[zr]:"ENVMAP_MODE_REFRACTION"};function y3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v3={[Hu]:"ENVMAP_BLENDING_MULTIPLY",[k0]:"ENVMAP_BLENDING_MIX",[z0]:"ENVMAP_BLENDING_ADD"};function M3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v3[i.combine]||"ENVMAP_BLENDING_NONE"}function S3(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b3(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m3(e),c=x3(e),h=y3(e),d=M3(e),u=S3(e),m=o3(e),g=a3(r),S=s.createProgram(),p,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cc).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cc).join(`
`),f.length>0&&(f+=`
`)):(p=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),f=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?re.tonemapping_pars_fragment:"",e.toneMapping!==Di?s3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,n3("linearToOutputTexel",e.outputColorSpace),r3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cc).join(`
`)),o=bd(o),o=Cm(o,e),o=Rm(o,e),a=bd(a),a=Cm(a,e),a=Rm(a,e),o=Im(o),a=Im(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=x+p+o,M=x+f+a,w=Tm(s,s.VERTEX_SHADER,v),E=Tm(s,s.FRAGMENT_SHADER,M);s.attachShader(S,w),s.attachShader(S,E),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function R(b){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(S)||"",D=s.getShaderInfoLog(w)||"",A=s.getShaderInfoLog(E)||"",N=I.trim(),z=D.trim(),H=A.trim(),q=!0,L=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,w,E);else{let $=Em(s,w,"vertex"),st=Em(s,E,"fragment");Qt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+$+`
`+st)}else N!==""?$t("WebGLProgram: Program Info Log:",N):(z===""||H==="")&&(L=!1);L&&(b.diagnostics={runnable:q,programLog:N,vertexShader:{log:z,prefix:p},fragmentShader:{log:H,prefix:f}})}s.deleteShader(w),s.deleteShader(E),y=new na(s,S),_=c3(s,S)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(S,Kv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=E,this}var w3=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Td(t),e.set(t,n)),n}},Td=class{constructor(t){this.id=w3++,this.code=t,this.usedTimes=0}};function T3(i,t,e,n,s,r){let o=new Vo,a=new wd,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function S(y,_,T,b,I){let D=b.fog,A=I.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||N,z),q=H&&H.mapping===vc?H.image.height:null,L=m[y.type];y.precision!==null&&(u=n.getMaxPrecision(y.precision),u!==y.precision&&$t("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let $=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,st=$!==void 0?$.length:0,ct=0;A.morphAttributes.position!==void 0&&(ct=1),A.morphAttributes.normal!==void 0&&(ct=2),A.morphAttributes.color!==void 0&&(ct=3);let pt,Ct,Tt,at;if(L){let It=ts[L];pt=It.vertexShader,Ct=It.fragmentShader}else pt=y.vertexShader,Ct=y.fragmentShader,a.update(y),Tt=a.getVertexShaderID(y),at=a.getFragmentShaderID(y);let xt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),O=I.isInstancedMesh===!0,Z=I.isBatchedMesh===!0,tt=!!y.map,it=!!y.matcap,V=!!H,G=!!y.aoMap,j=!!y.lightMap,et=!!y.bumpMap,Q=!!y.normalMap,U=!!y.displacementMap,mt=!!y.emissiveMap,yt=!!y.metalnessMap,wt=!!y.roughnessMap,vt=y.anisotropy>0,B=y.clearcoat>0,C=y.dispersion>0,P=y.iridescence>0,W=y.sheen>0,J=y.transmission>0,F=vt&&!!y.anisotropyMap,Y=B&&!!y.clearcoatMap,K=B&&!!y.clearcoatNormalMap,lt=B&&!!y.clearcoatRoughnessMap,ft=P&&!!y.iridescenceMap,ht=P&&!!y.iridescenceThicknessMap,Mt=W&&!!y.sheenColorMap,bt=W&&!!y.sheenRoughnessMap,Ut=!!y.specularMap,Pt=!!y.specularColorMap,Wt=!!y.specularIntensityMap,nt=J&&!!y.transmissionMap,Rt=J&&!!y.thicknessMap,At=!!y.gradientMap,Lt=!!y.alphaMap,Et=y.alphaTest>0,_t=!!y.alphaHash,zt=!!y.extensions,jt=Di;y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(jt=i.toneMapping);let St={shaderID:L,shaderType:y.type,shaderName:y.name,vertexShader:pt,fragmentShader:Ct,defines:y.defines,customVertexShaderID:Tt,customFragmentShaderID:at,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Z,batchingColor:Z&&I._colorsTexture!==null,instancing:O,instancingColor:O&&I.instanceColor!==null,instancingMorph:O&&I.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Pr,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:it,envMap:V,envMapMode:V&&H.mapping,envMapCubeUVHeight:q,aoMap:G,lightMap:j,bumpMap:et,normalMap:Q,displacementMap:U,emissiveMap:mt,normalMapObjectSpace:Q&&y.normalMapType===Z0,normalMapTangentSpace:Q&&y.normalMapType===sd,metalnessMap:yt,roughnessMap:wt,anisotropy:vt,anisotropyMap:F,clearcoat:B,clearcoatMap:Y,clearcoatNormalMap:K,clearcoatRoughnessMap:lt,dispersion:C,iridescence:P,iridescenceMap:ft,iridescenceThicknessMap:ht,sheen:W,sheenColorMap:Mt,sheenRoughnessMap:bt,specularMap:Ut,specularColorMap:Pt,specularIntensityMap:Wt,transmission:J,transmissionMap:nt,thicknessMap:Rt,gradientMap:At,opaque:y.transparent===!1&&y.blending===Rr&&y.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Et,alphaHash:_t,combine:y.combine,mapUv:tt&&g(y.map.channel),aoMapUv:G&&g(y.aoMap.channel),lightMapUv:j&&g(y.lightMap.channel),bumpMapUv:et&&g(y.bumpMap.channel),normalMapUv:Q&&g(y.normalMap.channel),displacementMapUv:U&&g(y.displacementMap.channel),emissiveMapUv:mt&&g(y.emissiveMap.channel),metalnessMapUv:yt&&g(y.metalnessMap.channel),roughnessMapUv:wt&&g(y.roughnessMap.channel),anisotropyMapUv:F&&g(y.anisotropyMap.channel),clearcoatMapUv:Y&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:K&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:bt&&g(y.sheenRoughnessMap.channel),specularMapUv:Ut&&g(y.specularMap.channel),specularColorMapUv:Pt&&g(y.specularColorMap.channel),specularIntensityMapUv:Wt&&g(y.specularIntensityMap.channel),transmissionMapUv:nt&&g(y.transmissionMap.channel),thicknessMapUv:Rt&&g(y.thicknessMap.channel),alphaMapUv:Lt&&g(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Q||vt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(tt||Lt),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&Q===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&pe.getTransfer(y.map.colorSpace)===ve,decodeVideoTextureEmissive:mt&&y.emissiveMap.isVideoTexture===!0&&pe.getTransfer(y.emissiveMap.colorSpace)===ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===En,flipSided:y.side===Fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:zt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&y.extensions.multiDraw===!0||Z)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)_.push(T),_.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(f(_,y),x(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function f(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function x(y,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){let _=m[y.type],T;if(_){let b=ts[_];T=fm.clone(b.uniforms)}else T=y.uniforms;return T}function M(y,_){let T=h.get(_);return T!==void 0?++T.usedTimes:(T=new b3(i,_,y,s),c.push(T),h.set(_,T)),T}function w(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function R(){a.dispose()}return{getParameters:S,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:R}}function A3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function E3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,g,S,p,f){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:f},i[t]=x):(x.id=u.id,x.object=u,x.geometry=m,x.material=g,x.materialVariant=o(u),x.groupOrder=S,x.renderOrder=u.renderOrder,x.z=p,x.group=f),t++,x}function l(u,m,g,S,p,f){let x=a(u,m,g,S,p,f);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):e.push(x)}function c(u,m,g,S,p,f){let x=a(u,m,g,S,p,f);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,m){e.length>1&&e.sort(u||E3),n.length>1&&n.sort(m||Lm),s.length>1&&s.sort(m||Lm)}function d(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function C3(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Dm,i.set(n,[o])):s>=r.length?(o=new Dm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Kt};break;case"SpotLight":e={position:new X,direction:new X,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function I3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P3=0;function L3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D3(i){let t=new R3,e=I3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new le,o=new le;function a(c){let h=0,d=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,g=0,S=0,p=0,f=0,x=0,v=0,M=0,w=0,E=0,R=0;c.sort(L3);for(let _=0,T=c.length;_<T;_++){let b=c[_],I=b.color,D=b.intensity,A=b.distance,N=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Vr?N=b.shadow.map.texture:N=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=I.r*D,d+=I.g*D,u+=I.b*D;else if(b.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(b.sh.coefficients[z],D);R++}else if(b.isDirectionalLight){let z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let H=b.shadow,q=e.get(b);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=b.shadow.matrix,x++}n.directional[m]=z,m++}else if(b.isSpotLight){let z=t.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(I).multiplyScalar(D),z.distance=A,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,n.spot[S]=z;let H=b.shadow;if(b.map&&(n.spotLightMap[w]=b.map,w++,H.updateMatrices(b),b.castShadow&&E++),n.spotLightMatrix[S]=H.matrix,b.castShadow){let q=e.get(b);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[S]=q,n.spotShadowMap[S]=N,M++}S++}else if(b.isRectAreaLight){let z=t.get(b);z.color.copy(I).multiplyScalar(D),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=z,p++}else if(b.isPointLight){let z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){let H=b.shadow,q=e.get(b);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=b.shadow.matrix,v++}n.point[g]=z,g++}else if(b.isHemisphereLight){let z=t.get(b);z.skyColor.copy(b.color).multiplyScalar(D),z.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[f]=z,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let y=n.hash;(y.directionalLength!==m||y.pointLength!==g||y.spotLength!==S||y.rectAreaLength!==p||y.hemiLength!==f||y.numDirectionalShadows!==x||y.numPointShadows!==v||y.numSpotShadows!==M||y.numSpotMaps!==w||y.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,y.directionalLength=m,y.pointLength=g,y.spotLength=S,y.rectAreaLength=p,y.hemiLength=f,y.numDirectionalShadows=x,y.numPointShadows=v,y.numSpotShadows=M,y.numSpotMaps=w,y.numLightProbes=R,n.version=P3++)}function l(c,h){let d=0,u=0,m=0,g=0,S=0,p=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let v=c[f];if(v.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(v.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let M=n.hemi[S];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),S++}}}return{setup:a,setupView:l,state:n}}function Um(i){let t=new D3(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function U3(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Um(i),t.set(s,[a])):r>=o.length?(a=new Um(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var N3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F3=`uniform sampler2D shadow_pass;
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
}`,O3=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],B3=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Nm=new le,Ec=new X,_d=new X;function k3(i,t,e){let n=new Yo,s=new Dt,r=new Dt,o=new Le,a=new rh,l=new oh,c={},h=e.maxTextureSize,d={[bs]:Fn,[Fn]:bs,[En]:En},u=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:N3,fragmentShader:F3}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Vt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let f=this.type;this.render=function(E,R,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===v0&&($t("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=kr);let _=i.getRenderTarget(),T=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),I=i.state;I.setBlending($i),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=f!==this.type;D&&R.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=E.length;A<N;A++){let z=E[A],H=z.shadow;if(H===void 0){$t("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let q=H.getFrameExtents();s.multiply(q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,H.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=L,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ko){if(z.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ri(s.x,s.y,{format:Vr,type:Ki,minFilter:pn,magFilter:pn,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new $s(s.x,s.y,ci),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=qi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=qe,H.map.depthTexture.magFilter=qe}else z.isPointLight?(H.map=new df(s.x),H.map.depthTexture=new $l(s.x,Ui)):(H.map=new ri(s.x,s.y),H.map.depthTexture=new $s(s.x,s.y,Ui)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=qi,this.type===kr?(H.map.depthTexture.compareFunction=L?lf:cf,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=qe,H.map.depthTexture.magFilter=qe);H.camera.updateProjectionMatrix()}let $=H.map.isWebGLCubeRenderTarget?6:1;for(let st=0;st<$;st++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,st),i.clear();else{st===0&&(i.setRenderTarget(H.map),i.clear());let ct=H.getViewport(st);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),I.viewport(o)}if(z.isPointLight){let ct=H.camera,pt=H.matrix,Ct=z.distance||ct.far;Ct!==ct.far&&(ct.far=Ct,ct.updateProjectionMatrix()),Ec.setFromMatrixPosition(z.matrixWorld),ct.position.copy(Ec),_d.copy(ct.position),_d.add(O3[st]),ct.up.copy(B3[st]),ct.lookAt(_d),ct.updateMatrixWorld(),pt.makeTranslation(-Ec.x,-Ec.y,-Ec.z),Nm.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Nm,ct.coordinateSystem,ct.reversedDepth)}else H.updateMatrices(z);n=H.getFrustum(),M(R,y,H.camera,z,this.type)}H.isPointLightShadow!==!0&&this.type===Ko&&x(H,y),H.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(_,T,b)};function x(E,R){let y=t.update(S);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ri(s.x,s.y,{format:Vr,type:Ki})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,y,u,S,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,y,m,S,null)}function v(E,R,y,_){let T=null,b=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)T=b;else if(T=y.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let I=T.uuid,D=R.uuid,A=c[I];A===void 0&&(A={},c[I]=A);let N=A[D];N===void 0&&(N=T.clone(),A[D]=N,R.addEventListener("dispose",w)),T=N}if(T.visible=R.visible,T.wireframe=R.wireframe,_===Ko?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:d[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=y}return T}function M(E,R,y,_,T){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Ko)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let D=t.update(E),A=E.material;if(Array.isArray(A)){let N=D.groups;for(let z=0,H=N.length;z<H;z++){let q=N[z],L=A[q.materialIndex];if(L&&L.visible){let $=v(E,L,_,T);E.onBeforeShadow(i,E,R,y,D,$,q),i.renderBufferDirect(y,null,D,$,E,q),E.onAfterShadow(i,E,R,y,D,$,q)}}}else if(A.visible){let N=v(E,A,_,T);E.onBeforeShadow(i,E,R,y,D,N,null),i.renderBufferDirect(y,null,D,N,E,null),E.onAfterShadow(i,E,R,y,D,N,null)}}let I=E.children;for(let D=0,A=I.length;D<A;D++)M(I[D],R,y,_,T)}function w(E){E.target.removeEventListener("dispose",w);for(let y in c){let _=c[y],T=E.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}function z3(i,t){function e(){let nt=!1,Rt=new Le,At=null,Lt=new Le(0,0,0,0);return{setMask:function(Et){At!==Et&&!nt&&(i.colorMask(Et,Et,Et,Et),At=Et)},setLocked:function(Et){nt=Et},setClear:function(Et,_t,zt,jt,St){St===!0&&(Et*=jt,_t*=jt,zt*=jt),Rt.set(Et,_t,zt,jt),Lt.equals(Rt)===!1&&(i.clearColor(Et,_t,zt,jt),Lt.copy(Rt))},reset:function(){nt=!1,At=null,Lt.set(-1,0,0,0)}}}function n(){let nt=!1,Rt=!1,At=null,Lt=null,Et=null;return{setReversed:function(_t){if(Rt!==_t){let zt=t.get("EXT_clip_control");_t?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Rt=_t;let jt=Et;Et=null,this.setClear(jt)}},getReversed:function(){return Rt},setTest:function(_t){_t?xt(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(_t){At!==_t&&!nt&&(i.depthMask(_t),At=_t)},setFunc:function(_t){if(Rt&&(_t=sm[_t]),Lt!==_t){switch(_t){case Ol:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=_t}},setLocked:function(_t){nt=_t},setClear:function(_t){Et!==_t&&(Et=_t,Rt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){nt=!1,At=null,Lt=null,Et=null,Rt=!1}}}function s(){let nt=!1,Rt=null,At=null,Lt=null,Et=null,_t=null,zt=null,jt=null,St=null;return{setTest:function(It){nt||(It?xt(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(It){Rt!==It&&!nt&&(i.stencilMask(It),Rt=It)},setFunc:function(It,ce,bn){(At!==It||Lt!==ce||Et!==bn)&&(i.stencilFunc(It,ce,bn),At=It,Lt=ce,Et=bn)},setOp:function(It,ce,bn){(_t!==It||zt!==ce||jt!==bn)&&(i.stencilOp(It,ce,bn),_t=It,zt=ce,jt=bn)},setLocked:function(It){nt=It},setClear:function(It){St!==It&&(i.clearStencil(It),St=It)},reset:function(){nt=!1,Rt=null,At=null,Lt=null,Et=null,_t=null,zt=null,jt=null,St=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,m=[],g=null,S=!1,p=null,f=null,x=null,v=null,M=null,w=null,E=null,R=new Kt(0,0,0),y=0,_=!1,T=null,b=null,I=null,D=null,A=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=H>=1):q.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=H>=2);let L=null,$={},st=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),pt=new Le().fromArray(st),Ct=new Le().fromArray(ct);function Tt(nt,Rt,At,Lt){let Et=new Uint8Array(4),_t=i.createTexture();i.bindTexture(nt,_t),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<At;zt++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Rt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return _t}let at={};at[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Ir),et(!1),Q(zu),xt(i.CULL_FACE),G($i);function xt(nt){h[nt]!==!0&&(i.enable(nt),h[nt]=!0)}function ot(nt){h[nt]!==!1&&(i.disable(nt),h[nt]=!1)}function O(nt,Rt){return d[nt]!==Rt?(i.bindFramebuffer(nt,Rt),d[nt]=Rt,nt===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),nt===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Z(nt,Rt){let At=m,Lt=!1;if(nt){At=u.get(Rt),At===void 0&&(At=[],u.set(Rt,At));let Et=nt.textures;if(At.length!==Et.length||At[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,zt=Et.length;_t<zt;_t++)At[_t]=i.COLOR_ATTACHMENT0+_t;At.length=Et.length,Lt=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(At)}function tt(nt){return g!==nt?(i.useProgram(nt),g=nt,!0):!1}let it={[Js]:i.FUNC_ADD,[S0]:i.FUNC_SUBTRACT,[b0]:i.FUNC_REVERSE_SUBTRACT};it[w0]=i.MIN,it[T0]=i.MAX;let V={[A0]:i.ZERO,[E0]:i.ONE,[C0]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[U0]:i.SRC_ALPHA_SATURATE,[L0]:i.DST_COLOR,[I0]:i.DST_ALPHA,[R0]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[D0]:i.ONE_MINUS_DST_COLOR,[P0]:i.ONE_MINUS_DST_ALPHA,[N0]:i.CONSTANT_COLOR,[F0]:i.ONE_MINUS_CONSTANT_COLOR,[O0]:i.CONSTANT_ALPHA,[B0]:i.ONE_MINUS_CONSTANT_ALPHA};function G(nt,Rt,At,Lt,Et,_t,zt,jt,St,It){if(nt===$i){S===!0&&(ot(i.BLEND),S=!1);return}if(S===!1&&(xt(i.BLEND),S=!0),nt!==M0){if(nt!==p||It!==_){if((f!==Js||M!==Js)&&(i.blendEquation(i.FUNC_ADD),f=Js,M=Js),It)switch(nt){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yc:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",nt);break}x=null,v=null,w=null,E=null,R.set(0,0,0),y=0,p=nt,_=It}return}Et=Et||Rt,_t=_t||At,zt=zt||Lt,(Rt!==f||Et!==M)&&(i.blendEquationSeparate(it[Rt],it[Et]),f=Rt,M=Et),(At!==x||Lt!==v||_t!==w||zt!==E)&&(i.blendFuncSeparate(V[At],V[Lt],V[_t],V[zt]),x=At,v=Lt,w=_t,E=zt),(jt.equals(R)===!1||St!==y)&&(i.blendColor(jt.r,jt.g,jt.b,St),R.copy(jt),y=St),p=nt,_=!1}function j(nt,Rt){nt.side===En?ot(i.CULL_FACE):xt(i.CULL_FACE);let At=nt.side===Fn;Rt&&(At=!At),et(At),nt.blending===Rr&&nt.transparent===!1?G($i):G(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let Lt=nt.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),mt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(nt){T!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),T=nt)}function Q(nt){nt!==_0?(xt(i.CULL_FACE),nt!==b&&(nt===zu?i.cullFace(i.BACK):nt===y0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),b=nt}function U(nt){nt!==I&&(z&&i.lineWidth(nt),I=nt)}function mt(nt,Rt,At){nt?(xt(i.POLYGON_OFFSET_FILL),(D!==Rt||A!==At)&&(D=Rt,A=At,o.getReversed()&&(Rt=-Rt),i.polygonOffset(Rt,At))):ot(i.POLYGON_OFFSET_FILL)}function yt(nt){nt?xt(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function wt(nt){nt===void 0&&(nt=i.TEXTURE0+N-1),L!==nt&&(i.activeTexture(nt),L=nt)}function vt(nt,Rt,At){At===void 0&&(L===null?At=i.TEXTURE0+N-1:At=L);let Lt=$[At];Lt===void 0&&(Lt={type:void 0,texture:void 0},$[At]=Lt),(Lt.type!==nt||Lt.texture!==Rt)&&(L!==At&&(i.activeTexture(At),L=At),i.bindTexture(nt,Rt||at[nt]),Lt.type=nt,Lt.texture=Rt)}function B(){let nt=$[L];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function W(){try{i.texSubImage2D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function J(){try{i.texSubImage3D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function K(){try{i.texStorage2D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function lt(){try{i.texStorage3D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function ft(){try{i.texImage2D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function ht(){try{i.texImage3D(...arguments)}catch(nt){Qt("WebGLState:",nt)}}function Mt(nt){pt.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),pt.copy(nt))}function bt(nt){Ct.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),Ct.copy(nt))}function Ut(nt,Rt){let At=c.get(Rt);At===void 0&&(At=new WeakMap,c.set(Rt,At));let Lt=At.get(nt);Lt===void 0&&(Lt=i.getUniformBlockIndex(Rt,nt.name),At.set(nt,Lt))}function Pt(nt,Rt){let Lt=c.get(Rt).get(nt);l.get(Rt)!==Lt&&(i.uniformBlockBinding(Rt,Lt,nt.__bindingPointIndex),l.set(Rt,Lt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},L=null,$={},d={},u=new WeakMap,m=[],g=null,S=!1,p=null,f=null,x=null,v=null,M=null,w=null,E=null,R=new Kt(0,0,0),y=0,_=!1,T=null,b=null,I=null,D=null,A=null,pt.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:ot,bindFramebuffer:O,drawBuffers:Z,useProgram:tt,setBlending:G,setMaterial:j,setFlipSided:et,setCullFace:Q,setLineWidth:U,setPolygonOffset:mt,setScissorTest:yt,activeTexture:wt,bindTexture:vt,unbindTexture:B,compressedTexImage2D:C,compressedTexImage3D:P,texImage2D:ft,texImage3D:ht,updateUBOMapping:Ut,uniformBlockBinding:Pt,texStorage2D:K,texStorage3D:lt,texSubImage2D:W,texSubImage3D:J,compressedTexSubImage2D:F,compressedTexSubImage3D:Y,scissor:Mt,viewport:bt,reset:Wt}}function V3(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,C){return m?new OffscreenCanvas(B,C):Ha("canvas")}function S(B,C,P){let W=1,J=vt(B);if((J.width>P||J.height>P)&&(W=P/Math.max(J.width,J.height)),W<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let F=Math.floor(W*J.width),Y=Math.floor(W*J.height);d===void 0&&(d=g(F,Y));let K=C?g(F,Y):d;return K.width=F,K.height=Y,K.getContext("2d").drawImage(B,0,0,F,Y),$t("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+F+"x"+Y+")."),K}else return"data"in B&&$t("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),B;return B}function p(B){return B.generateMipmaps}function f(B){i.generateMipmap(B)}function x(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(B,C,P,W,J=!1){if(B!==null){if(i[B]!==void 0)return i[B];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let F=C;if(C===i.RED&&(P===i.FLOAT&&(F=i.R32F),P===i.HALF_FLOAT&&(F=i.R16F),P===i.UNSIGNED_BYTE&&(F=i.R8)),C===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(F=i.R8UI),P===i.UNSIGNED_SHORT&&(F=i.R16UI),P===i.UNSIGNED_INT&&(F=i.R32UI),P===i.BYTE&&(F=i.R8I),P===i.SHORT&&(F=i.R16I),P===i.INT&&(F=i.R32I)),C===i.RG&&(P===i.FLOAT&&(F=i.RG32F),P===i.HALF_FLOAT&&(F=i.RG16F),P===i.UNSIGNED_BYTE&&(F=i.RG8)),C===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(F=i.RG8UI),P===i.UNSIGNED_SHORT&&(F=i.RG16UI),P===i.UNSIGNED_INT&&(F=i.RG32UI),P===i.BYTE&&(F=i.RG8I),P===i.SHORT&&(F=i.RG16I),P===i.INT&&(F=i.RG32I)),C===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(F=i.RGB8UI),P===i.UNSIGNED_SHORT&&(F=i.RGB16UI),P===i.UNSIGNED_INT&&(F=i.RGB32UI),P===i.BYTE&&(F=i.RGB8I),P===i.SHORT&&(F=i.RGB16I),P===i.INT&&(F=i.RGB32I)),C===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),P===i.UNSIGNED_INT&&(F=i.RGBA32UI),P===i.BYTE&&(F=i.RGBA8I),P===i.SHORT&&(F=i.RGBA16I),P===i.INT&&(F=i.RGBA32I)),C===i.RGB&&(P===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),C===i.RGBA){let Y=J?Ga:pe.getTransfer(W);P===i.FLOAT&&(F=i.RGBA32F),P===i.HALF_FLOAT&&(F=i.RGBA16F),P===i.UNSIGNED_BYTE&&(F=Y===ve?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function M(B,C){let P;return B?C===null||C===Ui||C===ta?P=i.DEPTH24_STENCIL8:C===ci?P=i.DEPTH32F_STENCIL8:C===Qo&&(P=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ui||C===ta?P=i.DEPTH_COMPONENT24:C===ci?P=i.DEPTH_COMPONENT32F:C===Qo&&(P=i.DEPTH_COMPONENT16),P}function w(B,C){return p(B)===!0||B.isFramebufferTexture&&B.minFilter!==qe&&B.minFilter!==pn?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function E(B){let C=B.target;C.removeEventListener("dispose",E),y(C),C.isVideoTexture&&h.delete(C)}function R(B){let C=B.target;C.removeEventListener("dispose",R),T(C)}function y(B){let C=n.get(B);if(C.__webglInit===void 0)return;let P=B.source,W=u.get(P);if(W){let J=W[C.__cacheKey];J.usedTimes--,J.usedTimes===0&&_(B),Object.keys(W).length===0&&u.delete(P)}n.remove(B)}function _(B){let C=n.get(B);i.deleteTexture(C.__webglTexture);let P=B.source,W=u.get(P);delete W[C.__cacheKey],o.memory.textures--}function T(B){let C=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(C.__webglFramebuffer[W]))for(let J=0;J<C.__webglFramebuffer[W].length;J++)i.deleteFramebuffer(C.__webglFramebuffer[W][J]);else i.deleteFramebuffer(C.__webglFramebuffer[W]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[W])}else{if(Array.isArray(C.__webglFramebuffer))for(let W=0;W<C.__webglFramebuffer.length;W++)i.deleteFramebuffer(C.__webglFramebuffer[W]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let W=0;W<C.__webglColorRenderbuffer.length;W++)C.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[W]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let P=B.textures;for(let W=0,J=P.length;W<J;W++){let F=n.get(P[W]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(P[W])}n.remove(B)}let b=0;function I(){b=0}function D(){let B=b;return B>=s.maxTextures&&$t("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),b+=1,B}function A(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function N(B,C){let P=n.get(B);if(B.isVideoTexture&&yt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&P.__version!==B.version){let W=B.image;if(W===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{at(P,B,C);return}}else B.isExternalTexture&&(P.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+C)}function z(B,C){let P=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&P.__version!==B.version){at(P,B,C);return}else B.isExternalTexture&&(P.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+C)}function H(B,C){let P=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&P.__version!==B.version){at(P,B,C);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+C)}function q(B,C){let P=n.get(B);if(B.isCubeDepthTexture!==!0&&B.version>0&&P.__version!==B.version){xt(P,B,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+C)}let L={[Wl]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Xl]:i.MIRRORED_REPEAT},$={[qe]:i.NEAREST,[G0]:i.NEAREST_MIPMAP_NEAREST,[Mc]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[vh]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},st={[J0]:i.NEVER,[tm]:i.ALWAYS,[j0]:i.LESS,[cf]:i.LEQUAL,[$0]:i.EQUAL,[lf]:i.GEQUAL,[K0]:i.GREATER,[Q0]:i.NOTEQUAL};function ct(B,C){if(C.type===ci&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===pn||C.magFilter===vh||C.magFilter===Mc||C.magFilter===er||C.minFilter===pn||C.minFilter===vh||C.minFilter===Mc||C.minFilter===er)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,L[C.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,L[C.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,L[C.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,$[C.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,$[C.minFilter]),C.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,st[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===qe||C.minFilter!==Mc&&C.minFilter!==er||C.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function pt(B,C){let P=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",E));let W=C.source,J=u.get(W);J===void 0&&(J={},u.set(W,J));let F=A(C);if(F!==B.__cacheKey){J[F]===void 0&&(J[F]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),J[F].usedTimes++;let Y=J[B.__cacheKey];Y!==void 0&&(J[B.__cacheKey].usedTimes--,Y.usedTimes===0&&_(C)),B.__cacheKey=F,B.__webglTexture=J[F].texture}return P}function Ct(B,C,P){return Math.floor(Math.floor(B/P)/C)}function Tt(B,C,P,W){let F=B.updateRanges;if(F.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,P,W,C.data);else{F.sort((ht,Mt)=>ht.start-Mt.start);let Y=0;for(let ht=1;ht<F.length;ht++){let Mt=F[Y],bt=F[ht],Ut=Mt.start+Mt.count,Pt=Ct(bt.start,C.width,4),Wt=Ct(Mt.start,C.width,4);bt.start<=Ut+1&&Pt===Wt&&Ct(bt.start+bt.count-1,C.width,4)===Pt?Mt.count=Math.max(Mt.count,bt.start+bt.count-Mt.start):(++Y,F[Y]=bt)}F.length=Y+1;let K=i.getParameter(i.UNPACK_ROW_LENGTH),lt=i.getParameter(i.UNPACK_SKIP_PIXELS),ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ht=0,Mt=F.length;ht<Mt;ht++){let bt=F[ht],Ut=Math.floor(bt.start/4),Pt=Math.ceil(bt.count/4),Wt=Ut%C.width,nt=Math.floor(Ut/C.width),Rt=Pt,At=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(i.TEXTURE_2D,0,Wt,nt,Rt,At,P,W,C.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,K),i.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function at(B,C,P){let W=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(W=i.TEXTURE_3D);let J=pt(B,C),F=C.source;e.bindTexture(W,B.__webglTexture,i.TEXTURE0+P);let Y=n.get(F);if(F.version!==Y.__version||J===!0){e.activeTexture(i.TEXTURE0+P);let K=pe.getPrimaries(pe.workingColorSpace),lt=C.colorSpace===Is?null:pe.getPrimaries(C.colorSpace),ft=C.colorSpace===Is||K===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let ht=S(C.image,!1,s.maxTextureSize);ht=wt(C,ht);let Mt=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),Ut=v(C.internalFormat,Mt,bt,C.colorSpace,C.isVideoTexture);ct(W,C);let Pt,Wt=C.mipmaps,nt=C.isVideoTexture!==!0,Rt=Y.__version===void 0||J===!0,At=F.dataReady,Lt=w(C,ht);if(C.isDepthTexture)Ut=M(C.format===nr,C.type),Rt&&(nt?e.texStorage2D(i.TEXTURE_2D,1,Ut,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ht.width,ht.height,0,Mt,bt,null));else if(C.isDataTexture)if(Wt.length>0){nt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,Wt[0].width,Wt[0].height);for(let Et=0,_t=Wt.length;Et<_t;Et++)Pt=Wt[Et],nt?At&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Mt,bt,Pt.data):e.texImage2D(i.TEXTURE_2D,Et,Ut,Pt.width,Pt.height,0,Mt,bt,Pt.data);C.generateMipmaps=!1}else nt?(Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,ht.width,ht.height),At&&Tt(C,ht,Mt,bt)):e.texImage2D(i.TEXTURE_2D,0,Ut,ht.width,ht.height,0,Mt,bt,ht.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){nt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ut,Wt[0].width,Wt[0].height,ht.depth);for(let Et=0,_t=Wt.length;Et<_t;Et++)if(Pt=Wt[Et],C.format!==li)if(Mt!==null)if(nt){if(At)if(C.layerUpdates.size>0){let zt=ud(Pt.width,Pt.height,C.format,C.type);for(let jt of C.layerUpdates){let St=Pt.data.subarray(jt*zt/Pt.data.BYTES_PER_ELEMENT,(jt+1)*zt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,jt,Pt.width,Pt.height,1,Mt,St)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Pt.width,Pt.height,ht.depth,Mt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,Ut,Pt.width,Pt.height,ht.depth,0,Pt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Pt.width,Pt.height,ht.depth,Mt,bt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,Ut,Pt.width,Pt.height,ht.depth,0,Mt,bt,Pt.data)}else{nt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,Wt[0].width,Wt[0].height);for(let Et=0,_t=Wt.length;Et<_t;Et++)Pt=Wt[Et],C.format!==li?Mt!==null?nt?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Mt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,Ut,Pt.width,Pt.height,0,Pt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?At&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,Mt,bt,Pt.data):e.texImage2D(i.TEXTURE_2D,Et,Ut,Pt.width,Pt.height,0,Mt,bt,Pt.data)}else if(C.isDataArrayTexture)if(nt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ut,ht.width,ht.height,ht.depth),At)if(C.layerUpdates.size>0){let Et=ud(ht.width,ht.height,C.format,C.type);for(let _t of C.layerUpdates){let zt=ht.data.subarray(_t*Et/ht.data.BYTES_PER_ELEMENT,(_t+1)*Et/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,ht.width,ht.height,1,Mt,bt,zt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Mt,bt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ht.width,ht.height,ht.depth,0,Mt,bt,ht.data);else if(C.isData3DTexture)nt?(Rt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ut,ht.width,ht.height,ht.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Mt,bt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ht.width,ht.height,ht.depth,0,Mt,bt,ht.data);else if(C.isFramebufferTexture){if(Rt)if(nt)e.texStorage2D(i.TEXTURE_2D,Lt,Ut,ht.width,ht.height);else{let Et=ht.width,_t=ht.height;for(let zt=0;zt<Lt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ut,Et,_t,0,Mt,bt,null),Et>>=1,_t>>=1}}else if(Wt.length>0){if(nt&&Rt){let Et=vt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ut,Et.width,Et.height)}for(let Et=0,_t=Wt.length;Et<_t;Et++)Pt=Wt[Et],nt?At&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Mt,bt,Pt):e.texImage2D(i.TEXTURE_2D,Et,Ut,Mt,bt,Pt);C.generateMipmaps=!1}else if(nt){if(Rt){let Et=vt(ht);e.texStorage2D(i.TEXTURE_2D,Lt,Ut,Et.width,Et.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,bt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Ut,Mt,bt,ht);p(C)&&f(W),Y.__version=F.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function xt(B,C,P){if(C.image.length!==6)return;let W=pt(B,C),J=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+P);let F=n.get(J);if(J.version!==F.__version||W===!0){e.activeTexture(i.TEXTURE0+P);let Y=pe.getPrimaries(pe.workingColorSpace),K=C.colorSpace===Is?null:pe.getPrimaries(C.colorSpace),lt=C.colorSpace===Is||Y===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ft=C.isCompressedTexture||C.image[0].isCompressedTexture,ht=C.image[0]&&C.image[0].isDataTexture,Mt=[];for(let _t=0;_t<6;_t++)!ft&&!ht?Mt[_t]=S(C.image[_t],!0,s.maxCubemapSize):Mt[_t]=ht?C.image[_t].image:C.image[_t],Mt[_t]=wt(C,Mt[_t]);let bt=Mt[0],Ut=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),Wt=v(C.internalFormat,Ut,Pt,C.colorSpace),nt=C.isVideoTexture!==!0,Rt=F.__version===void 0||W===!0,At=J.dataReady,Lt=w(C,bt);ct(i.TEXTURE_CUBE_MAP,C);let Et;if(ft){nt&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Wt,bt.width,bt.height);for(let _t=0;_t<6;_t++){Et=Mt[_t].mipmaps;for(let zt=0;zt<Et.length;zt++){let jt=Et[zt];C.format!==li?Ut!==null?nt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,jt.width,jt.height,Ut,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Wt,jt.width,jt.height,0,jt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,jt.width,jt.height,Ut,Pt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Wt,jt.width,jt.height,0,Ut,Pt,jt.data)}}}else{if(Et=C.mipmaps,nt&&Rt){Et.length>0&&Lt++;let _t=vt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Wt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(ht){nt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Mt[_t].width,Mt[_t].height,Ut,Pt,Mt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Wt,Mt[_t].width,Mt[_t].height,0,Ut,Pt,Mt[_t].data);for(let zt=0;zt<Et.length;zt++){let St=Et[zt].image[_t].image;nt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,St.width,St.height,Ut,Pt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Wt,St.width,St.height,0,Ut,Pt,St.data)}}else{nt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Ut,Pt,Mt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Wt,Ut,Pt,Mt[_t]);for(let zt=0;zt<Et.length;zt++){let jt=Et[zt];nt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,Ut,Pt,jt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Wt,Ut,Pt,jt.image[_t])}}}p(C)&&f(i.TEXTURE_CUBE_MAP),F.__version=J.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function ot(B,C,P,W,J,F){let Y=r.convert(P.format,P.colorSpace),K=r.convert(P.type),lt=v(P.internalFormat,Y,K,P.colorSpace),ft=n.get(C),ht=n.get(P);if(ht.__renderTarget=C,!ft.__hasExternalTextures){let Mt=Math.max(1,C.width>>F),bt=Math.max(1,C.height>>F);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,F,lt,Mt,bt,C.depth,0,Y,K,null):e.texImage2D(J,F,lt,Mt,bt,0,Y,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),mt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,J,ht.__webglTexture,0,U(C)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,J,ht.__webglTexture,F),e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(B,C,P){if(i.bindRenderbuffer(i.RENDERBUFFER,B),C.depthBuffer){let W=C.depthTexture,J=W&&W.isDepthTexture?W.type:null,F=M(C.stencilBuffer,J),Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(C),F,C.width,C.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(C),F,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,B)}else{let W=C.textures;for(let J=0;J<W.length;J++){let F=W[J],Y=r.convert(F.format,F.colorSpace),K=r.convert(F.type),lt=v(F.internalFormat,Y,K,F.colorSpace);mt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(C),lt,C.width,C.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(C),lt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,lt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(B,C,P){let W=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(C.depthTexture);if(J.__renderTarget=C,(!J.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),W){if(J.__webglInit===void 0&&(J.__webglInit=!0,C.depthTexture.addEventListener("dispose",E)),J.__webglTexture===void 0){J.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ct(i.TEXTURE_CUBE_MAP,C.depthTexture);let ft=r.convert(C.depthTexture.format),ht=r.convert(C.depthTexture.type),Mt;C.depthTexture.format===qi?Mt=i.DEPTH_COMPONENT24:C.depthTexture.format===nr&&(Mt=i.DEPTH24_STENCIL8);for(let bt=0;bt<6;bt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,C.width,C.height,0,ft,ht,null)}}else N(C.depthTexture,0);let F=J.__webglTexture,Y=U(C),K=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,lt=C.depthTexture.format===nr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===qi)mt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,F,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,F,0);else if(C.depthTexture.format===nr)mt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,F,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,F,0);else throw new Error("Unknown depthTexture format")}function tt(B){let C=n.get(B),P=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let W=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),W){let J=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,W.removeEventListener("dispose",J)};W.addEventListener("dispose",J),C.__depthDisposeCallback=J}C.__boundDepthTexture=W}if(B.depthTexture&&!C.__autoAllocateDepthBuffer)if(P)for(let W=0;W<6;W++)Z(C.__webglFramebuffer[W],B,W);else{let W=B.texture.mipmaps;W&&W.length>0?Z(C.__webglFramebuffer[0],B,0):Z(C.__webglFramebuffer,B,0)}else if(P){C.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[W]),C.__webglDepthbuffer[W]===void 0)C.__webglDepthbuffer[W]=i.createRenderbuffer(),O(C.__webglDepthbuffer[W],B,!1);else{let J=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=C.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,F)}}else{let W=B.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),O(C.__webglDepthbuffer,B,!1);else{let J=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,F)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(B,C,P){let W=n.get(B);C!==void 0&&ot(W.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&tt(B)}function V(B){let C=B.texture,P=n.get(B),W=n.get(C);B.addEventListener("dispose",R);let J=B.textures,F=B.isWebGLCubeRenderTarget===!0,Y=J.length>1;if(Y||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=C.version,o.memory.textures++),F){P.__webglFramebuffer=[];for(let K=0;K<6;K++)if(C.mipmaps&&C.mipmaps.length>0){P.__webglFramebuffer[K]=[];for(let lt=0;lt<C.mipmaps.length;lt++)P.__webglFramebuffer[K][lt]=i.createFramebuffer()}else P.__webglFramebuffer[K]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){P.__webglFramebuffer=[];for(let K=0;K<C.mipmaps.length;K++)P.__webglFramebuffer[K]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(Y)for(let K=0,lt=J.length;K<lt;K++){let ft=n.get(J[K]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&mt(B)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let lt=J[K];P.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[K]);let ft=r.convert(lt.format,lt.colorSpace),ht=r.convert(lt.type),Mt=v(lt.internalFormat,ft,ht,lt.colorSpace,B.isXRRenderTarget===!0),bt=U(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Mt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,P.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),O(P.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),ct(i.TEXTURE_CUBE_MAP,C);for(let K=0;K<6;K++)if(C.mipmaps&&C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)ot(P.__webglFramebuffer[K][lt],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,lt);else ot(P.__webglFramebuffer[K],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(C)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Y){for(let K=0,lt=J.length;K<lt;K++){let ft=J[K],ht=n.get(ft),Mt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Mt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ht.__webglTexture),ct(Mt,ft),ot(P.__webglFramebuffer,B,ft,i.COLOR_ATTACHMENT0+K,Mt,0),p(ft)&&f(Mt)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(K=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,W.__webglTexture),ct(K,C),C.mipmaps&&C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)ot(P.__webglFramebuffer[lt],B,C,i.COLOR_ATTACHMENT0,K,lt);else ot(P.__webglFramebuffer,B,C,i.COLOR_ATTACHMENT0,K,0);p(C)&&f(K),e.unbindTexture()}B.depthBuffer&&tt(B)}function G(B){let C=B.textures;for(let P=0,W=C.length;P<W;P++){let J=C[P];if(p(J)){let F=x(B),Y=n.get(J).__webglTexture;e.bindTexture(F,Y),f(F),e.unbindTexture()}}}let j=[],et=[];function Q(B){if(B.samples>0){if(mt(B)===!1){let C=B.textures,P=B.width,W=B.height,J=i.COLOR_BUFFER_BIT,F=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(B),K=C.length>1;if(K)for(let ft=0;ft<C.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let lt=B.texture.mipmaps;lt&&lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let ft=0;ft<C.length;ft++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ft]);let ht=n.get(C[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,P,W,0,0,P,W,J,i.NEAREST),l===!0&&(j.length=0,et.length=0,j.push(i.COLOR_ATTACHMENT0+ft),B.depthBuffer&&B.resolveDepthBuffer===!1&&(j.push(F),et.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ft=0;ft<C.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ft]);let ht=n.get(C[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let C=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function U(B){return Math.min(s.maxSamples,B.samples)}function mt(B){let C=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function yt(B){let C=o.render.frame;h.get(B)!==C&&(h.set(B,C),B.update())}function wt(B,C){let P=B.colorSpace,W=B.format,J=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||P!==Pr&&P!==Is&&(pe.getTransfer(P)===ve?(W!==li||J!==Vn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",P)),C}function vt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=q,this.rebindTextures=it,this.setupRenderTarget=V,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=mt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function G3(i,t){function e(n,s=Is){let r,o=pe.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===Qu)return i.SHORT;if(n===Qo)return i.UNSIGNED_SHORT;if(n===Mh)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===li)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===wh)return i.RED;if(n===Th)return i.RED_INTEGER;if(n===Vr)return i.RG;if(n===Ah)return i.RG_INTEGER;if(n===Eh)return i.RGBA_INTEGER;if(n===Sc||n===bc||n===wc||n===Tc)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ch||n===Rh||n===Ih||n===Ph)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ph)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lh||n===Dh||n===Uh||n===Nh||n===Fh||n===Oh||n===Bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lh||n===Dh)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nh)return r.COMPRESSED_R11_EAC;if(n===Fh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oh)return r.COMPRESSED_RG11_EAC;if(n===Bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kh||n===zh||n===Vh||n===Gh||n===Hh||n===Wh||n===Xh||n===qh||n===Yh||n===Zh||n===Jh||n===jh||n===$h||n===Kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$h)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qh||n===tf||n===ef)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qh)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ef)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nf||n===sf||n===rf||n===of)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===of)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ta?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var H3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W3=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new tc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:H3,fragmentShader:W3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null,S=typeof XRWebGLBinding<"u",p=new Ad,f={},x=e.getContextAttributes(),v=null,M=null,w=[],E=[],R=new Dt,y=null,_=new dn;_.viewport=new Le;let T=new dn;T.viewport=new Le;let b=[_,T],I=new mh,D=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let xt=w[at];return xt===void 0&&(xt=new Go,w[at]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(at){let xt=w[at];return xt===void 0&&(xt=new Go,w[at]=xt),xt.getGripSpace()},this.getHand=function(at){let xt=w[at];return xt===void 0&&(xt=new Go,w[at]=xt),xt.getHandSpace()};function N(at){let xt=E.indexOf(at.inputSource);if(xt===-1)return;let ot=w[xt];ot!==void 0&&(ot.update(at.inputSource,at.frame,c||o),ot.dispatchEvent({type:at.type,data:at.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let at=0;at<w.length;at++){let xt=E[at];xt!==null&&(E[at]=null,w[at].disconnect(xt))}D=null,A=null,p.reset();for(let at in f)delete f[at];t.setRenderTarget(v),m=null,u=null,d=null,s=null,M=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,O=null,Z=null;x.depth&&(Z=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?nr:qi,O=x.stencil?ta:Ui);let tt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ri(u.textureWidth,u.textureHeight,{format:li,type:Vn,depthTexture:new $s(u.textureWidth,u.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ri(m.framebufferWidth,m.framebufferHeight,{format:li,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(at){for(let xt=0;xt<at.removed.length;xt++){let ot=at.removed[xt],O=E.indexOf(ot);O>=0&&(E[O]=null,w[O].disconnect(ot))}for(let xt=0;xt<at.added.length;xt++){let ot=at.added[xt],O=E.indexOf(ot);if(O===-1){for(let tt=0;tt<w.length;tt++)if(tt>=E.length){E.push(ot),O=tt;break}else if(E[tt]===null){E[tt]=ot,O=tt;break}if(O===-1)break}let Z=w[O];Z&&Z.connect(ot)}}let q=new X,L=new X;function $(at,xt,ot){q.setFromMatrixPosition(xt.matrixWorld),L.setFromMatrixPosition(ot.matrixWorld);let O=q.distanceTo(L),Z=xt.projectionMatrix.elements,tt=ot.projectionMatrix.elements,it=Z[14]/(Z[10]-1),V=Z[14]/(Z[10]+1),G=(Z[9]+1)/Z[5],j=(Z[9]-1)/Z[5],et=(Z[8]-1)/Z[0],Q=(tt[8]+1)/tt[0],U=it*et,mt=it*Q,yt=O/(-et+Q),wt=yt*-et;if(xt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(wt),at.translateZ(yt),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Z[10]===-1)at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let vt=it+yt,B=V+yt,C=U-wt,P=mt+(O-wt),W=G*V/B*vt,J=j*V/B*vt;at.projectionMatrix.makePerspective(C,P,W,J,vt,B),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function st(at,xt){xt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(xt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let xt=at.near,ot=at.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(ot=p.depthFar)),I.near=T.near=_.near=xt,I.far=T.far=_.far=ot,(D!==I.near||A!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,A=I.far),I.layers.mask=at.layers.mask|6,_.layers.mask=I.layers.mask&-5,T.layers.mask=I.layers.mask&-3;let O=at.parent,Z=I.cameras;st(I,O);for(let tt=0;tt<Z.length;tt++)st(Z[tt],O);Z.length===2?$(I,_,T):I.projectionMatrix.copy(_.projectionMatrix),ct(at,I,O)};function ct(at,xt,ot){ot===null?at.matrix.copy(xt.matrixWorld):(at.matrix.copy(ot.matrixWorld),at.matrix.invert(),at.matrix.multiply(xt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(xt.projectionMatrix),at.projectionMatrixInverse.copy(xt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=ko*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=at)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(at){return f[at]};let pt=null;function Ct(at,xt){if(h=xt.getViewerPose(c||o),g=xt,h!==null){let ot=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let O=!1;ot.length!==I.cameras.length&&(I.cameras.length=0,O=!0);for(let V=0;V<ot.length;V++){let G=ot[V],j=null;if(m!==null)j=m.getViewport(G);else{let Q=d.getViewSubImage(u,G);j=Q.viewport,V===0&&(t.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(M))}let et=b[V];et===void 0&&(et=new dn,et.layers.enable(V),et.viewport=new Le,b[V]=et),et.matrix.fromArray(G.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(G.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(j.x,j.y,j.width,j.height),V===0&&(I.matrix.copy(et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),O===!0&&I.cameras.push(et)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let V=d.getDepthInformation(ot[0]);V&&V.isValid&&V.texture&&p.init(V,s.renderState)}if(Z&&Z.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let V=0;V<ot.length;V++){let G=ot[V].camera;if(G){let j=f[G];j||(j=new tc,f[G]=j);let et=d.getCameraImage(G);j.sourceTexture=et}}}}for(let ot=0;ot<w.length;ot++){let O=E[ot],Z=w[ot];O!==null&&Z!==void 0&&Z.update(O,xt,c||o)}pt&&pt(at,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Tt=new Fm;Tt.setAnimationLoop(Ct),this.setAnimationLoop=function(at){pt=at},this.dispose=function(){}}},Wr=new tn,X3=new le;function q3(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,ld(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,x,v,M){f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,M)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),S(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,x,v):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Fn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Fn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=t.get(f),v=x.envMap,M=x.envMapRotation;v&&(p.envMap.value=v,Wr.copy(M),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),p.envMapRotation.value.setFromMatrix4(X3.makeRotationFromEuler(Wr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,x,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=v*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function S(p,f){let x=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y3(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let M=v.program;n.uniformBlockBinding(x,M)}function c(x,v){let M=s[x.id];M===void 0&&(g(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",p));let w=v.program;n.updateUBOMapping(x,w);let E=t.render.frame;r[x.id]!==E&&(u(x),r[x.id]=E)}function h(x){let v=d();x.__bindingPointIndex=v;let M=i.createBuffer(),w=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return Qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let v=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,R=M.length;E<R;E++){let y=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,T=y.length;_<T;_++){let b=y[_];if(m(b,E,_,w)===!0){let I=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],A=0;for(let N=0;N<D.length;N++){let z=D[N],H=S(z);typeof z=="number"||typeof z=="boolean"?(b.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,I+A,b.__data)):z.isMatrix3?(b.__data[0]=z.elements[0],b.__data[1]=z.elements[1],b.__data[2]=z.elements[2],b.__data[3]=0,b.__data[4]=z.elements[3],b.__data[5]=z.elements[4],b.__data[6]=z.elements[5],b.__data[7]=0,b.__data[8]=z.elements[6],b.__data[9]=z.elements[7],b.__data[10]=z.elements[8],b.__data[11]=0):(z.toArray(b.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,v,M,w){let E=x.value,R=v+"_"+M;if(w[R]===void 0)return typeof E=="number"||typeof E=="boolean"?w[R]=E:w[R]=E.clone(),!0;{let y=w[R];if(typeof E=="number"||typeof E=="boolean"){if(y!==E)return w[R]=E,!0}else if(y.equals(E)===!1)return y.copy(E),!0}return!1}function g(x){let v=x.uniforms,M=0,w=16;for(let R=0,y=v.length;R<y;R++){let _=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,b=_.length;T<b;T++){let I=_[T],D=Array.isArray(I.value)?I.value:[I.value];for(let A=0,N=D.length;A<N;A++){let z=D[A],H=S(z),q=M%w,L=q%H.boundary,$=q+L;M+=L,$!==0&&w-$<H.storage&&(M+=w-$),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=H.storage}}}let E=M%w;return E>0&&(M+=w-E),x.__size=M,x.__cache={},this}function S(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$t("WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){let v=x.target;v.removeEventListener("dispose",p);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Z3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function J3(){return Qi===null&&(Qi=new Ji(Z3,16,16,Vr,Ki),Qi.name="DFG_LUT",Qi.minFilter=pn,Qi.magFilter=pn,Qi.wrapS=Xi,Qi.wrapT=Xi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var pf=class{constructor(t={}){let{canvas:e=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Vn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=m,p=new Set([Eh,Ah,Th]),f=new Set([Vn,Ui,Qo,ta,Sh,bh]),x=new Uint32Array(4),v=new Int32Array(4),M=null,w=null,E=[],R=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Ve;let b=0,I=0,D=null,A=-1,N=null,z=new Le,H=new Le,q=null,L=new Kt(0),$=0,st=e.width,ct=e.height,pt=1,Ct=null,Tt=null,at=new Le(0,0,st,ct),xt=new Le(0,0,st,ct),ot=!1,O=new Yo,Z=!1,tt=!1,it=new le,V=new X,G=new Le,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function Q(){return D===null?pt:1}let U=n;function mt(k,rt){return e.getContext(k,rt)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let rt="webgl2";if(U=mt(rt,k),U===null)throw mt(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw Qt("WebGLRenderer: "+k.message),k}let yt,wt,vt,B,C,P,W,J,F,Y,K,lt,ft,ht,Mt,bt,Ut,Pt,Wt,nt,Rt,At,Lt;function Et(){yt=new iv(U),yt.init(),Rt=new G3(U,yt),wt=new Jy(U,yt,t,Rt),vt=new z3(U,yt),wt.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),B=new ov(U),C=new A3,P=new V3(U,yt,vt,C,wt,Rt,B),W=new nv(_),J=new f2(U),At=new Yy(U,J),F=new sv(U,J,B,At),Y=new cv(U,F,J,At,B),Pt=new av(U,wt,P),Mt=new jy(C),K=new T3(_,W,yt,wt,At,Mt),lt=new q3(_,C),ft=new C3,ht=new U3(yt),Ut=new qy(_,W,vt,Y,g,l),bt=new k3(_,Y,wt),Lt=new Y3(U,B,wt,vt),Wt=new Zy(U,yt,B),nt=new rv(U,yt,B),B.programs=K.programs,_.capabilities=wt,_.extensions=yt,_.properties=C,_.renderLists=ft,_.shadowMap=bt,_.state=vt,_.info=B}Et(),S!==Vn&&(y=new hv(S,e.width,e.height,s,r));let _t=new Ed(_,U);this.xr=_t,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let k=yt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=yt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(k){k!==void 0&&(pt=k,this.setSize(st,ct,!1))},this.getSize=function(k){return k.set(st,ct)},this.setSize=function(k,rt,gt=!0){if(_t.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}st=k,ct=rt,e.width=Math.floor(k*pt),e.height=Math.floor(rt*pt),gt===!0&&(e.style.width=k+"px",e.style.height=rt+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,k,rt)},this.getDrawingBufferSize=function(k){return k.set(st*pt,ct*pt).floor()},this.setDrawingBufferSize=function(k,rt,gt){st=k,ct=rt,pt=gt,e.width=Math.floor(k*gt),e.height=Math.floor(rt*gt),this.setViewport(0,0,k,rt)},this.setEffects=function(k){if(S===Vn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let rt=0;rt<k.length;rt++)if(k[rt].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(z)},this.getViewport=function(k){return k.copy(at)},this.setViewport=function(k,rt,gt,dt){k.isVector4?at.set(k.x,k.y,k.z,k.w):at.set(k,rt,gt,dt),vt.viewport(z.copy(at).multiplyScalar(pt).round())},this.getScissor=function(k){return k.copy(xt)},this.setScissor=function(k,rt,gt,dt){k.isVector4?xt.set(k.x,k.y,k.z,k.w):xt.set(k,rt,gt,dt),vt.scissor(H.copy(xt).multiplyScalar(pt).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(k){vt.setScissorTest(ot=k)},this.setOpaqueSort=function(k){Ct=k},this.setTransparentSort=function(k){Tt=k},this.getClearColor=function(k){return k.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(k=!0,rt=!0,gt=!0){let dt=0;if(k){let ut=!1;if(D!==null){let Ft=D.texture.format;ut=p.has(Ft)}if(ut){let Ft=D.texture.type,Gt=f.has(Ft),Ot=Ut.getClearColor(),Xt=Ut.getClearAlpha(),Zt=Ot.r,ne=Ot.g,oe=Ot.b;Gt?(x[0]=Zt,x[1]=ne,x[2]=oe,x[3]=Xt,U.clearBufferuiv(U.COLOR,0,x)):(v[0]=Zt,v[1]=ne,v[2]=oe,v[3]=Xt,U.clearBufferiv(U.COLOR,0,v))}else dt|=U.COLOR_BUFFER_BIT}rt&&(dt|=U.DEPTH_BUFFER_BIT),gt&&(dt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&U.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ut.dispose(),ft.dispose(),ht.dispose(),C.dispose(),W.dispose(),Y.dispose(),At.dispose(),Lt.dispose(),K.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ep),_t.removeEventListener("sessionend",Cp),yr.stop()};function zt(k){k.preventDefault(),Wa("WebGLRenderer: Context Lost."),T=!0}function jt(){Wa("WebGLRenderer: Context Restored."),T=!1;let k=B.autoReset,rt=bt.enabled,gt=bt.autoUpdate,dt=bt.needsUpdate,ut=bt.type;Et(),B.autoReset=k,bt.enabled=rt,bt.autoUpdate=gt,bt.needsUpdate=dt,bt.type=ut}function St(k){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function It(k){let rt=k.target;rt.removeEventListener("dispose",It),ce(rt)}function ce(k){bn(k),C.remove(k)}function bn(k){let rt=C.get(k).programs;rt!==void 0&&(rt.forEach(function(gt){K.releaseProgram(gt)}),k.isShaderMaterial&&K.releaseShaderCache(k))}this.renderBufferDirect=function(k,rt,gt,dt,ut,Ft){rt===null&&(rt=j);let Gt=ut.isMesh&&ut.matrixWorld.determinant()<0,Ot=Cg(k,rt,gt,dt,ut);vt.setMaterial(dt,Gt);let Xt=gt.index,Zt=1;if(dt.wireframe===!0){if(Xt=F.getWireframeAttribute(gt),Xt===void 0)return;Zt=2}let ne=gt.drawRange,oe=gt.attributes.position,Jt=ne.start*Zt,Se=(ne.start+ne.count)*Zt;Ft!==null&&(Jt=Math.max(Jt,Ft.start*Zt),Se=Math.min(Se,(Ft.start+Ft.count)*Zt)),Xt!==null?(Jt=Math.max(Jt,0),Se=Math.min(Se,Xt.count)):oe!=null&&(Jt=Math.max(Jt,0),Se=Math.min(Se,oe.count));let je=Se-Jt;if(je<0||je===1/0)return;At.setup(ut,dt,Ot,gt,Xt);let Xe,be=Wt;if(Xt!==null&&(Xe=J.get(Xt),be=nt,be.setIndex(Xe)),ut.isMesh)dt.wireframe===!0?(vt.setLineWidth(dt.wireframeLinewidth*Q()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(ut.isLine){let wn=dt.linewidth;wn===void 0&&(wn=1),vt.setLineWidth(wn*Q()),ut.isLineSegments?be.setMode(U.LINES):ut.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else ut.isPoints?be.setMode(U.POINTS):ut.isSprite&&be.setMode(U.TRIANGLES);if(ut.isBatchedMesh)if(ut._multiDrawInstances!==null)Xa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount,ut._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))be.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let wn=ut._multiDrawStarts,qt=ut._multiDrawCounts,ni=ut._multiDrawCount,ge=Xt?J.get(Xt).bytesPerElement:1,Ti=C.get(dt).currentProgram.getUniforms();for(let Hi=0;Hi<ni;Hi++)Ti.setValue(U,"_gl_DrawID",Hi),be.render(wn[Hi]/ge,qt[Hi])}else if(ut.isInstancedMesh)be.renderInstances(Jt,je,ut.count);else if(gt.isInstancedBufferGeometry){let wn=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,qt=Math.min(gt.instanceCount,wn);be.renderInstances(Jt,je,qt)}else be.render(Jt,je)};function ei(k,rt,gt){k.transparent===!0&&k.side===En&&k.forceSinglePass===!1?(k.side=Fn,k.needsUpdate=!0,rl(k,rt,gt),k.side=bs,k.needsUpdate=!0,rl(k,rt,gt),k.side=En):rl(k,rt,gt)}this.compile=function(k,rt,gt=null){gt===null&&(gt=k),w=ht.get(gt),w.init(rt),R.push(w),gt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(rt.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),k!==gt&&k.traverseVisible(function(ut){ut.isLight&&ut.layers.test(rt.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),w.setupLights();let dt=new Set;return k.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Ft=ut.material;if(Ft)if(Array.isArray(Ft))for(let Gt=0;Gt<Ft.length;Gt++){let Ot=Ft[Gt];ei(Ot,gt,ut),dt.add(Ot)}else ei(Ft,gt,ut),dt.add(Ft)}),w=R.pop(),dt},this.compileAsync=function(k,rt,gt=null){let dt=this.compile(k,rt,gt);return new Promise(ut=>{function Ft(){if(dt.forEach(function(Gt){C.get(Gt).currentProgram.isReady()&&dt.delete(Gt)}),dt.size===0){ut(k);return}setTimeout(Ft,10)}yt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let wi=null;function Qf(k){wi&&wi(k)}function Ep(){yr.stop()}function Cp(){yr.start()}let yr=new Fm;yr.setAnimationLoop(Qf),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(k){wi=k,_t.setAnimationLoop(k),k===null?yr.stop():yr.start()},_t.addEventListener("sessionstart",Ep),_t.addEventListener("sessionend",Cp),this.render=function(k,rt){if(rt!==void 0&&rt.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;let gt=_t.enabled===!0&&_t.isPresenting===!0,dt=y!==null&&(D===null||gt)&&y.begin(_,D);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(rt),rt=_t.getCamera()),k.isScene===!0&&k.onBeforeRender(_,k,rt,D),w=ht.get(k,R.length),w.init(rt),R.push(w),it.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),O.setFromProjectionMatrix(it,Ii,rt.reversedDepth),tt=this.localClippingEnabled,Z=Mt.init(this.clippingPlanes,tt),M=ft.get(k,E.length),M.init(),E.push(M),_t.enabled===!0&&_t.isPresenting===!0){let Gt=_.xr.getDepthSensingMesh();Gt!==null&&tu(Gt,rt,-1/0,_.sortObjects)}tu(k,rt,0,_.sortObjects),M.finish(),_.sortObjects===!0&&M.sort(Ct,Tt),et=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,et&&Ut.addToRenderList(M,k),this.info.render.frame++,Z===!0&&Mt.beginShadows();let ut=w.state.shadowsArray;if(bt.render(ut,k,rt),Z===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(dt&&y.hasRenderPass())===!1){let Gt=M.opaque,Ot=M.transmissive;if(w.setupLights(),rt.isArrayCamera){let Xt=rt.cameras;if(Ot.length>0)for(let Zt=0,ne=Xt.length;Zt<ne;Zt++){let oe=Xt[Zt];Ip(Gt,Ot,k,oe)}et&&Ut.render(k);for(let Zt=0,ne=Xt.length;Zt<ne;Zt++){let oe=Xt[Zt];Rp(M,k,oe,oe.viewport)}}else Ot.length>0&&Ip(Gt,Ot,k,rt),et&&Ut.render(k),Rp(M,k,rt)}D!==null&&I===0&&(P.updateMultisampleRenderTarget(D),P.updateRenderTargetMipmap(D)),dt&&y.end(_),k.isScene===!0&&k.onAfterRender(_,k,rt),At.resetDefaultState(),A=-1,N=null,R.pop(),R.length>0?(w=R[R.length-1],Z===!0&&Mt.setGlobalState(_.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?M=E[E.length-1]:M=null};function tu(k,rt,gt,dt){if(k.visible===!1)return;if(k.layers.test(rt.layers)){if(k.isGroup)gt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(rt);else if(k.isLight)w.pushLight(k),k.castShadow&&w.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||O.intersectsSprite(k)){dt&&G.setFromMatrixPosition(k.matrixWorld).applyMatrix4(it);let Gt=Y.update(k),Ot=k.material;Ot.visible&&M.push(k,Gt,Ot,gt,G.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||O.intersectsObject(k))){let Gt=Y.update(k),Ot=k.material;if(dt&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),G.copy(k.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),G.copy(Gt.boundingSphere.center)),G.applyMatrix4(k.matrixWorld).applyMatrix4(it)),Array.isArray(Ot)){let Xt=Gt.groups;for(let Zt=0,ne=Xt.length;Zt<ne;Zt++){let oe=Xt[Zt],Jt=Ot[oe.materialIndex];Jt&&Jt.visible&&M.push(k,Gt,Jt,gt,G.z,oe)}}else Ot.visible&&M.push(k,Gt,Ot,gt,G.z,null)}}let Ft=k.children;for(let Gt=0,Ot=Ft.length;Gt<Ot;Gt++)tu(Ft[Gt],rt,gt,dt)}function Rp(k,rt,gt,dt){let{opaque:ut,transmissive:Ft,transparent:Gt}=k;w.setupLightsView(gt),Z===!0&&Mt.setGlobalState(_.clippingPlanes,gt),dt&&vt.viewport(z.copy(dt)),ut.length>0&&sl(ut,rt,gt),Ft.length>0&&sl(Ft,rt,gt),Gt.length>0&&sl(Gt,rt,gt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ip(k,rt,gt,dt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[dt.id]===void 0){let Jt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[dt.id]=new ri(1,1,{generateMipmaps:!0,type:Jt?Ki:Vn,minFilter:er,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Ft=w.state.transmissionRenderTarget[dt.id],Gt=dt.viewport||z;Ft.setSize(Gt.z*_.transmissionResolutionScale,Gt.w*_.transmissionResolutionScale);let Ot=_.getRenderTarget(),Xt=_.getActiveCubeFace(),Zt=_.getActiveMipmapLevel();_.setRenderTarget(Ft),_.getClearColor(L),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),et&&Ut.render(gt);let ne=_.toneMapping;_.toneMapping=Di;let oe=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),w.setupLightsView(dt),Z===!0&&Mt.setGlobalState(_.clippingPlanes,dt),sl(k,gt,dt),P.updateMultisampleRenderTarget(Ft),P.updateRenderTargetMipmap(Ft),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Se=0,je=rt.length;Se<je;Se++){let Xe=rt[Se],{object:be,geometry:wn,material:qt,group:ni}=Xe;if(qt.side===En&&be.layers.test(dt.layers)){let ge=qt.side;qt.side=Fn,qt.needsUpdate=!0,Pp(be,gt,dt,wn,qt,ni),qt.side=ge,qt.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(Ft),P.updateRenderTargetMipmap(Ft))}_.setRenderTarget(Ot,Xt,Zt),_.setClearColor(L,$),oe!==void 0&&(dt.viewport=oe),_.toneMapping=ne}function sl(k,rt,gt){let dt=rt.isScene===!0?rt.overrideMaterial:null;for(let ut=0,Ft=k.length;ut<Ft;ut++){let Gt=k[ut],{object:Ot,geometry:Xt,group:Zt}=Gt,ne=Gt.material;ne.allowOverride===!0&&dt!==null&&(ne=dt),Ot.layers.test(gt.layers)&&Pp(Ot,rt,gt,Xt,ne,Zt)}}function Pp(k,rt,gt,dt,ut,Ft){k.onBeforeRender(_,rt,gt,dt,ut,Ft),k.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ut.onBeforeRender(_,rt,gt,dt,k,Ft),ut.transparent===!0&&ut.side===En&&ut.forceSinglePass===!1?(ut.side=Fn,ut.needsUpdate=!0,_.renderBufferDirect(gt,rt,dt,ut,k,Ft),ut.side=bs,ut.needsUpdate=!0,_.renderBufferDirect(gt,rt,dt,ut,k,Ft),ut.side=En):_.renderBufferDirect(gt,rt,dt,ut,k,Ft),k.onAfterRender(_,rt,gt,dt,ut,Ft)}function rl(k,rt,gt){rt.isScene!==!0&&(rt=j);let dt=C.get(k),ut=w.state.lights,Ft=w.state.shadowsArray,Gt=ut.state.version,Ot=K.getParameters(k,ut.state,Ft,rt,gt),Xt=K.getProgramCacheKey(Ot),Zt=dt.programs;dt.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?rt.environment:null,dt.fog=rt.fog;let ne=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;dt.envMap=W.get(k.envMap||dt.environment,ne),dt.envMapRotation=dt.environment!==null&&k.envMap===null?rt.environmentRotation:k.envMapRotation,Zt===void 0&&(k.addEventListener("dispose",It),Zt=new Map,dt.programs=Zt);let oe=Zt.get(Xt);if(oe!==void 0){if(dt.currentProgram===oe&&dt.lightsStateVersion===Gt)return Dp(k,Ot),oe}else Ot.uniforms=K.getUniforms(k),k.onBeforeCompile(Ot,_),oe=K.acquireProgram(Ot,Xt),Zt.set(Xt,oe),dt.uniforms=Ot.uniforms;let Jt=dt.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Jt.clippingPlanes=Mt.uniform),Dp(k,Ot),dt.needsLights=Ig(k),dt.lightsStateVersion=Gt,dt.needsLights&&(Jt.ambientLightColor.value=ut.state.ambient,Jt.lightProbe.value=ut.state.probe,Jt.directionalLights.value=ut.state.directional,Jt.directionalLightShadows.value=ut.state.directionalShadow,Jt.spotLights.value=ut.state.spot,Jt.spotLightShadows.value=ut.state.spotShadow,Jt.rectAreaLights.value=ut.state.rectArea,Jt.ltc_1.value=ut.state.rectAreaLTC1,Jt.ltc_2.value=ut.state.rectAreaLTC2,Jt.pointLights.value=ut.state.point,Jt.pointLightShadows.value=ut.state.pointShadow,Jt.hemisphereLights.value=ut.state.hemi,Jt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Jt.spotLightMatrix.value=ut.state.spotLightMatrix,Jt.spotLightMap.value=ut.state.spotLightMap,Jt.pointShadowMatrix.value=ut.state.pointShadowMatrix),dt.currentProgram=oe,dt.uniformsList=null,oe}function Lp(k){if(k.uniformsList===null){let rt=k.currentProgram.getUniforms();k.uniformsList=na.seqWithValue(rt.seq,k.uniforms)}return k.uniformsList}function Dp(k,rt){let gt=C.get(k);gt.outputColorSpace=rt.outputColorSpace,gt.batching=rt.batching,gt.batchingColor=rt.batchingColor,gt.instancing=rt.instancing,gt.instancingColor=rt.instancingColor,gt.instancingMorph=rt.instancingMorph,gt.skinning=rt.skinning,gt.morphTargets=rt.morphTargets,gt.morphNormals=rt.morphNormals,gt.morphColors=rt.morphColors,gt.morphTargetsCount=rt.morphTargetsCount,gt.numClippingPlanes=rt.numClippingPlanes,gt.numIntersection=rt.numClipIntersection,gt.vertexAlphas=rt.vertexAlphas,gt.vertexTangents=rt.vertexTangents,gt.toneMapping=rt.toneMapping}function Cg(k,rt,gt,dt,ut){rt.isScene!==!0&&(rt=j),P.resetTextureUnits();let Ft=rt.fog,Gt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?rt.environment:null,Ot=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Pr,Xt=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,Zt=W.get(dt.envMap||Gt,Xt),ne=dt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,oe=!!gt.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Jt=!!gt.morphAttributes.position,Se=!!gt.morphAttributes.normal,je=!!gt.morphAttributes.color,Xe=Di;dt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Xe=_.toneMapping);let be=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,wn=be!==void 0?be.length:0,qt=C.get(dt),ni=w.state.lights;if(Z===!0&&(tt===!0||k!==N)){let ln=k===N&&dt.id===A;Mt.setState(dt,k,ln)}let ge=!1;dt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==ni.state.version||qt.outputColorSpace!==Ot||ut.isBatchedMesh&&qt.batching===!1||!ut.isBatchedMesh&&qt.batching===!0||ut.isBatchedMesh&&qt.batchingColor===!0&&ut.colorTexture===null||ut.isBatchedMesh&&qt.batchingColor===!1&&ut.colorTexture!==null||ut.isInstancedMesh&&qt.instancing===!1||!ut.isInstancedMesh&&qt.instancing===!0||ut.isSkinnedMesh&&qt.skinning===!1||!ut.isSkinnedMesh&&qt.skinning===!0||ut.isInstancedMesh&&qt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&qt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&qt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&qt.instancingMorph===!1&&ut.morphTexture!==null||qt.envMap!==Zt||dt.fog===!0&&qt.fog!==Ft||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Mt.numPlanes||qt.numIntersection!==Mt.numIntersection)||qt.vertexAlphas!==ne||qt.vertexTangents!==oe||qt.morphTargets!==Jt||qt.morphNormals!==Se||qt.morphColors!==je||qt.toneMapping!==Xe||qt.morphTargetsCount!==wn)&&(ge=!0):(ge=!0,qt.__version=dt.version);let Ti=qt.currentProgram;ge===!0&&(Ti=rl(dt,rt,ut));let Hi=!1,vr=!1,xo=!1,Ae=Ti.getUniforms(),un=qt.uniforms;if(vt.useProgram(Ti.program)&&(Hi=!0,vr=!0,xo=!0),dt.id!==A&&(A=dt.id,vr=!0),Hi||N!==k){vt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ae.setValue(U,"projectionMatrix",k.projectionMatrix),Ae.setValue(U,"viewMatrix",k.matrixWorldInverse);let Gs=Ae.map.cameraPosition;Gs!==void 0&&Gs.setValue(U,V.setFromMatrixPosition(k.matrixWorld)),wt.logarithmicDepthBuffer&&Ae.setValue(U,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Ae.setValue(U,"isOrthographic",k.isOrthographicCamera===!0),N!==k&&(N=k,vr=!0,xo=!0)}if(qt.needsLights&&(ni.state.directionalShadowMap.length>0&&Ae.setValue(U,"directionalShadowMap",ni.state.directionalShadowMap,P),ni.state.spotShadowMap.length>0&&Ae.setValue(U,"spotShadowMap",ni.state.spotShadowMap,P),ni.state.pointShadowMap.length>0&&Ae.setValue(U,"pointShadowMap",ni.state.pointShadowMap,P)),ut.isSkinnedMesh){Ae.setOptional(U,ut,"bindMatrix"),Ae.setOptional(U,ut,"bindMatrixInverse");let ln=ut.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ae.setValue(U,"boneTexture",ln.boneTexture,P))}ut.isBatchedMesh&&(Ae.setOptional(U,ut,"batchingTexture"),Ae.setValue(U,"batchingTexture",ut._matricesTexture,P),Ae.setOptional(U,ut,"batchingIdTexture"),Ae.setValue(U,"batchingIdTexture",ut._indirectTexture,P),Ae.setOptional(U,ut,"batchingColorTexture"),ut._colorsTexture!==null&&Ae.setValue(U,"batchingColorTexture",ut._colorsTexture,P));let Vs=gt.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&Pt.update(ut,gt,Ti),(vr||qt.receiveShadow!==ut.receiveShadow)&&(qt.receiveShadow=ut.receiveShadow,Ae.setValue(U,"receiveShadow",ut.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&rt.environment!==null&&(un.envMapIntensity.value=rt.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=J3()),vr&&(Ae.setValue(U,"toneMappingExposure",_.toneMappingExposure),qt.needsLights&&Rg(un,xo),Ft&&dt.fog===!0&&lt.refreshFogUniforms(un,Ft),lt.refreshMaterialUniforms(un,dt,pt,ct,w.state.transmissionRenderTarget[k.id]),na.upload(U,Lp(qt),un,P)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(na.upload(U,Lp(qt),un,P),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Ae.setValue(U,"center",ut.center),Ae.setValue(U,"modelViewMatrix",ut.modelViewMatrix),Ae.setValue(U,"normalMatrix",ut.normalMatrix),Ae.setValue(U,"modelMatrix",ut.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let ln=dt.uniformsGroups;for(let Gs=0,_o=ln.length;Gs<_o;Gs++){let Up=ln[Gs];Lt.update(Up,Ti),Lt.bind(Up,Ti)}}return Ti}function Rg(k,rt){k.ambientLightColor.needsUpdate=rt,k.lightProbe.needsUpdate=rt,k.directionalLights.needsUpdate=rt,k.directionalLightShadows.needsUpdate=rt,k.pointLights.needsUpdate=rt,k.pointLightShadows.needsUpdate=rt,k.spotLights.needsUpdate=rt,k.spotLightShadows.needsUpdate=rt,k.rectAreaLights.needsUpdate=rt,k.hemisphereLights.needsUpdate=rt}function Ig(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(k,rt,gt){let dt=C.get(k);dt.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),C.get(k.texture).__webglTexture=rt,C.get(k.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:gt,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,rt){let gt=C.get(k);gt.__webglFramebuffer=rt,gt.__useDefaultFramebuffer=rt===void 0};let Pg=U.createFramebuffer();this.setRenderTarget=function(k,rt=0,gt=0){D=k,b=rt,I=gt;let dt=null,ut=!1,Ft=!1;if(k){let Ot=C.get(k);if(Ot.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(U.FRAMEBUFFER,Ot.__webglFramebuffer),z.copy(k.viewport),H.copy(k.scissor),q=k.scissorTest,vt.viewport(z),vt.scissor(H),vt.setScissorTest(q),A=-1;return}else if(Ot.__webglFramebuffer===void 0)P.setupRenderTarget(k);else if(Ot.__hasExternalTextures)P.rebindTextures(k,C.get(k.texture).__webglTexture,C.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let ne=k.depthTexture;if(Ot.__boundDepthTexture!==ne){if(ne!==null&&C.has(ne)&&(k.width!==ne.image.width||k.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(k)}}let Xt=k.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ft=!0);let Zt=C.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Zt[rt])?dt=Zt[rt][gt]:dt=Zt[rt],ut=!0):k.samples>0&&P.useMultisampledRTT(k)===!1?dt=C.get(k).__webglMultisampledFramebuffer:Array.isArray(Zt)?dt=Zt[gt]:dt=Zt,z.copy(k.viewport),H.copy(k.scissor),q=k.scissorTest}else z.copy(at).multiplyScalar(pt).floor(),H.copy(xt).multiplyScalar(pt).floor(),q=ot;if(gt!==0&&(dt=Pg),vt.bindFramebuffer(U.FRAMEBUFFER,dt)&&vt.drawBuffers(k,dt),vt.viewport(z),vt.scissor(H),vt.setScissorTest(q),ut){let Ot=C.get(k.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot.__webglTexture,gt)}else if(Ft){let Ot=rt;for(let Xt=0;Xt<k.textures.length;Xt++){let Zt=C.get(k.textures[Xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Xt,Zt.__webglTexture,gt,Ot)}}else if(k!==null&&gt!==0){let Ot=C.get(k.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ot.__webglTexture,gt)}A=-1},this.readRenderTargetPixels=function(k,rt,gt,dt,ut,Ft,Gt,Ot=0){if(!(k&&k.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=C.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Gt!==void 0&&(Xt=Xt[Gt]),Xt){vt.bindFramebuffer(U.FRAMEBUFFER,Xt);try{let Zt=k.textures[Ot],ne=Zt.format,oe=Zt.type;if(k.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),!wt.textureFormatReadable(ne)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(oe)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=k.width-dt&&gt>=0&&gt<=k.height-ut&&U.readPixels(rt,gt,dt,ut,Rt.convert(ne),Rt.convert(oe),Ft)}finally{let Zt=D!==null?C.get(D).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(k,rt,gt,dt,ut,Ft,Gt,Ot=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=C.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Gt!==void 0&&(Xt=Xt[Gt]),Xt)if(rt>=0&&rt<=k.width-dt&&gt>=0&&gt<=k.height-ut){vt.bindFramebuffer(U.FRAMEBUFFER,Xt);let Zt=k.textures[Ot],ne=Zt.format,oe=Zt.type;if(k.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),!wt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Jt),U.bufferData(U.PIXEL_PACK_BUFFER,Ft.byteLength,U.STREAM_READ),U.readPixels(rt,gt,dt,ut,Rt.convert(ne),Rt.convert(oe),0);let Se=D!==null?C.get(D).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Se);let je=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await im(U,je,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ft),U.deleteBuffer(Jt),U.deleteSync(je),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,rt=null,gt=0){let dt=Math.pow(2,-gt),ut=Math.floor(k.image.width*dt),Ft=Math.floor(k.image.height*dt),Gt=rt!==null?rt.x:0,Ot=rt!==null?rt.y:0;P.setTexture2D(k,0),U.copyTexSubImage2D(U.TEXTURE_2D,gt,0,0,Gt,Ot,ut,Ft),vt.unbindTexture()};let Lg=U.createFramebuffer(),Dg=U.createFramebuffer();this.copyTextureToTexture=function(k,rt,gt=null,dt=null,ut=0,Ft=0){let Gt,Ot,Xt,Zt,ne,oe,Jt,Se,je,Xe=k.isCompressedTexture?k.mipmaps[Ft]:k.image;if(gt!==null)Gt=gt.max.x-gt.min.x,Ot=gt.max.y-gt.min.y,Xt=gt.isBox3?gt.max.z-gt.min.z:1,Zt=gt.min.x,ne=gt.min.y,oe=gt.isBox3?gt.min.z:0;else{let un=Math.pow(2,-ut);Gt=Math.floor(Xe.width*un),Ot=Math.floor(Xe.height*un),k.isDataArrayTexture?Xt=Xe.depth:k.isData3DTexture?Xt=Math.floor(Xe.depth*un):Xt=1,Zt=0,ne=0,oe=0}dt!==null?(Jt=dt.x,Se=dt.y,je=dt.z):(Jt=0,Se=0,je=0);let be=Rt.convert(rt.format),wn=Rt.convert(rt.type),qt;rt.isData3DTexture?(P.setTexture3D(rt,0),qt=U.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(P.setTexture2DArray(rt,0),qt=U.TEXTURE_2D_ARRAY):(P.setTexture2D(rt,0),qt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,rt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,rt.unpackAlignment);let ni=U.getParameter(U.UNPACK_ROW_LENGTH),ge=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ti=U.getParameter(U.UNPACK_SKIP_PIXELS),Hi=U.getParameter(U.UNPACK_SKIP_ROWS),vr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,ne),U.pixelStorei(U.UNPACK_SKIP_IMAGES,oe);let xo=k.isDataArrayTexture||k.isData3DTexture,Ae=rt.isDataArrayTexture||rt.isData3DTexture;if(k.isDepthTexture){let un=C.get(k),Vs=C.get(rt),ln=C.get(un.__renderTarget),Gs=C.get(Vs.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Gs.__webglFramebuffer);for(let _o=0;_o<Xt;_o++)xo&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,C.get(k).__webglTexture,ut,oe+_o),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,C.get(rt).__webglTexture,Ft,je+_o)),U.blitFramebuffer(Zt,ne,Gt,Ot,Jt,Se,Gt,Ot,U.DEPTH_BUFFER_BIT,U.NEAREST);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ut!==0||k.isRenderTargetTexture||C.has(k)){let un=C.get(k),Vs=C.get(rt);vt.bindFramebuffer(U.READ_FRAMEBUFFER,Lg),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Dg);for(let ln=0;ln<Xt;ln++)xo?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,ut,oe+ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,ut),Ae?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vs.__webglTexture,Ft,je+ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vs.__webglTexture,Ft),ut!==0?U.blitFramebuffer(Zt,ne,Gt,Ot,Jt,Se,Gt,Ot,U.COLOR_BUFFER_BIT,U.NEAREST):Ae?U.copyTexSubImage3D(qt,Ft,Jt,Se,je+ln,Zt,ne,Gt,Ot):U.copyTexSubImage2D(qt,Ft,Jt,Se,Zt,ne,Gt,Ot);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ae?k.isDataTexture||k.isData3DTexture?U.texSubImage3D(qt,Ft,Jt,Se,je,Gt,Ot,Xt,be,wn,Xe.data):rt.isCompressedArrayTexture?U.compressedTexSubImage3D(qt,Ft,Jt,Se,je,Gt,Ot,Xt,be,Xe.data):U.texSubImage3D(qt,Ft,Jt,Se,je,Gt,Ot,Xt,be,wn,Xe):k.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ft,Jt,Se,Gt,Ot,be,wn,Xe.data):k.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ft,Jt,Se,Xe.width,Xe.height,be,Xe.data):U.texSubImage2D(U.TEXTURE_2D,Ft,Jt,Se,Gt,Ot,be,wn,Xe);U.pixelStorei(U.UNPACK_ROW_LENGTH,ni),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ti),U.pixelStorei(U.UNPACK_SKIP_ROWS,Hi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,vr),Ft===0&&rt.generateMipmaps&&U.generateMipmap(qt),vt.unbindTexture()},this.initRenderTarget=function(k){C.get(k).__webglFramebuffer===void 0&&P.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?P.setTextureCube(k,0):k.isData3DTexture?P.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?P.setTexture2DArray(k,0):P.setTexture2D(k,0),vt.unbindTexture()},this.resetState=function(){b=0,I=0,D=null,vt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Cd(i,t){let e=2*Math.round((i/5.6-1)/2)+1,n=i/e;for(let s=0;s<e;s++)t((s-(e-1)/2)*n,n,s%2?5:8,s%2?5400171:7901323)}function Vm({b:i,group:t,texture:e}){let s=[],r,o=t(0,0,576,0,()=>{for(let[c,h]of[[357,155],[815,74]]){i(c,36,17,h,14,17,8473650),i(c,41,17,h+4,4,19,13868387);for(let d=0;d<h-9;d+=10){let u=c-h/2+d+6;i(u,45,18,11,9,12,d%3?3700828:7579224);let m=51+3*Math.sin(d);i(u,m,20,6,6,6,[16757404,16772262,16745624][d%3]),s.push([u,50,18,11,3,12],[u,m+4,20,7,2.6,7])}}for(let[c,h]of[[168,126],[684,86],[908,60]]){for(let u=-1;u<=1;u++)i(c+u*h*.4,77,10,3,123,4,8473650);for(let u=0;u<6;u++)i(c,35+u*20,11,h,3,3,8473650);let d=[];for(let u=0;u<31;u++){let m=c+h*.46*Math.sin(u*2.4),g=128+10*Math.sin(u*8)-Math.pow(u/31,3)*105;if(d.push({X:m,Y:g,flowers:u%3===0}),i(m,g,14,17,12,7,u%3?4355159:7381076),u%3===0)for(let S=0;S<4;S++)i(m,g-S*5,19,9-S*1.6,6,5,S<2?9593266:13545707)}for(let{X:u,Y:m,flowers:g}of d)d.some(S=>S.Y>m&&Math.abs(S.X-u)<10)||s.push([u,m+7,14,17.5,3.4,8]),g&&!d.some(S=>S.flowers&&S.Y>m&&Math.abs(S.X-u)<7)&&s.push([u,m+4,19,9,2.6,6])}for(let c of[-1,1])i(552+c*48,138,20,6,40,6,8473650,0,.82),i(552+c*48,151,22,7,7,44,8473650);Cd(117.6,(c,h,d,u)=>i(552+c,157,25,h,d,50,u,0,.18)),r=t(0,0,0,0,()=>{for(let c of s)i(...c,16186623);i(552,162,25,119,5.6,51,16186623,0,.18)}),i(552,139,42,60,18,4,8473650)}),a=e(c=>{c.fillStyle="#74422b",c.fillRect(0,0,384,112),c.strokeStyle=c.fillStyle="#ffdf99",c.lineWidth=5,c.strokeRect(6,6,372,100),c.textAlign="center",c.font="bold 76px sans-serif",c.fillText("\u6C50\u79BE\u5C0F\u9662",192,83)},384,112),l=new Vt(new we(59,17),new he({map:a}));return l.position.set(552,139,44.2),o.add(l),o.userData.snow=r,o}function Gm({b:i,cap:t,bloom:e}){for(let[n,s]of[[-955,-478],[-338,-6]]){let r=Math.ceil((s-n)/39),o=(s-n)/r;for(let a=0;a<r;a++){let l=n+(a+.5)*o;i(l,9,586,o-.8,18,6,a%2?7898759:8819602),i(l,19,586,o,3,8,11909294);for(let c of[-1,1]){let h=l+c*o*.24,d=13+4*Math.sin(a*7+c);i(h,d/2,599,o*.51,d,18,3371605),i(h,d,599,o*.48,5,15,6853963),t(h,d+4,599,o*.48,15),(a+c)%3&&(e(h,d+4,603,a%2?16750187:16764552,4),t(h,d+8,603,8,8,2.5))}}}for(let n of[-1,1])for(let s of[615,639,664,965,940]){let r=-408+n*54;i(r,8,s,18,16,23,3697239),i(r,17,s,16,5,21,7051352),t(r,21,s,16,21)}for(let[n,s]of[[-76,632],[-76,743]]){for(let r=-3;r<=3;r++){let o=43+12*Math.cos(r*1.73);i(n,o/2,s+r*6,4,o,4,r%2?11313747:13022836)}for(let r of[13,30])i(n+2,r,s,4,4,45,7754034)}for(let[n,s]of[[-101,629],[-823,659]])for(let r=0;r<7;r++){let o=n+18*Math.sin(r*4),a=s+15*Math.cos(r*4),l=91+31*Math.cos(r*7);i(o,l/2,a,4,l,4,6850619);for(let c=1;c<=5;c++){let h=c*l/5;if(i(o,h,a,5,2,5,11778923),c>=3)for(let d of[-1,1])i(o+7*d,h+4,a,5,23,6,c%2?4818257:8365384,0,-d*1.05)}}for(let[n,s]of[[422,368],[378,383],[422,583],[385,609]])i(n,7,s,6,14,6,16768942),i(n,14,s,17,6,16,13324342),i(n,19,s,11,5,11,15100752),i(n-4,17,s+6,4,3,4,16773574),t(n,23,s,12,12)}function Hm({b:i,sub:t,cap:e,shade:n}){let a=771,l=()=>(a=a*16807%2147483647)/2147483647,c=[5859691,7635331,9476496,6781306,9015691];function h(p,f,x,v,M,w){for(let E=0;E<4;E++){let R=x*(1-E*.125),y=v*(1-E*.12),_=p+w*E/3,T=f+l()*6-3,b=M*(E+1)/4,I=c[Math.floor(l()*5)];i(_,b-M*.135,T,R,M*.27,y,I,1);for(let D=-1;D<=1;D+=2)i(_+R*.2*D,b-M*.14,T+y*.48,R*.19,M*.22,4,c[(E+D+6)%5]),i(_+R*.48,b-M*.13,T+D*y*.26,5,M*.25,y*.21,c[(E+D+5)%5]);(E===3||l()<.34)&&(i(_,b+1,T,R+1,3,y+1,E===3&&l()<.55?7967822:10660513),e(_,b+4,T,R+1,y+1))}}for(let p of[[-912,773,50,56,169,10],[-920,812,40,52,133,0],[-912,850,50,45,66,4],[-890,771,42,42,76,-7],[-900,850,40,46,57,-5],[-862,782,32,27,38,-6],[-859,851,34,34,29,3],[-837,791,21,23,14,0],[-911,738,46,37,48,7],[-874,875,38,31,23,5],[-925,879,26,40,38,4],[-815,860,23,19,12,-1]])h(...p);let d=[];for(let[p,f,x,v,M]of[[-899,130,810,32,57],[-872,73,812,36,45],[-845,28,814,39,24]]){i(p-14,(f-3)/2,x,29,f-3,v+9,6385783),i(p-14,f-1,x,29,3,v,4962495),i(p,f-M*.5,x,4,M,v,7262165),i(p,f,x,6,2,v,12908269);let w=[];for(let E=0;E<7;E++){let R=x+v*(E-3)/7;i(p+2,f-M*.5,R,2,M,2,E%3?10872551:5289157),i(p+5+l()*6,f-M+1,R,6+l()*6,2+l()*3,5,15400956,1),w.push(t(p+3.5,f,R,0,()=>i(0,0,0,1,M*.19,2.6,15597567)))}d.push({runs:w,y:f,drop:M})}for(let[p,f,x,v,M]of[[-899,128,772,30,-.27],[-883,144,772,30,-1.23],[-870,158,772,24,-.1],[-903,144,774,26,.86],[-858,159,773,34,-1.13]])i(p,f+42,x,6,v,7,6571828,0,M);for(let[p,f,x,v]of[[-912,152,775,44],[-876,174,770,55],[-841,166,774,39],[-887,149,784,36]])i(p,f+42,x,v,9,27,2119505),i(p+2,f+48,x,v*.71,6,21,4358758),e(p+2,f+52,x,v*.71,21);function u(p,f,x,v){let M=v?[8404795,11817021,14645070]:l()<.5?[3235145,4292698,7776348]:[2118737,3372646,5609335],w=x*(.49+l()*.25);n(p,f,x*1.34,x,.28,.35);for(let E=0;E<3;E++){let R=x*[.84,1,.71][E];i(p,w*(.2+E*.31),f,R,w*.41,R*.8,M[E],1),E===2&&e(p,w+2,f,R,R*.8)}for(let E=0;E<5;E++)i(p+(l()-.5)*x*.72,w+1,f+(l()-.5)*x*.59,4,3,4,v?16035181:10141552)}for(let[p,f,x,v]of[[-888,673,45,1],[-888,708,37],[-894,900,38],[-640,625,38],[-766,641,42],[-512,633,43,1],[-510,747,28,1],[-279,752,28],[-193,631,30],[-30,751,28,1],[72,704,32],[0,882,28],[-500,900,27],[-811,902,24,1],[249,862,40],[410,702,45,1],[405,550,30],[411,356,32],[61,69,27]])u(p,f,x,v),u(p-x*.68,f-6,x*.72),u(p+x*.6,f+4,x*.62);for(let[p,f]of[[-924,-480],[-332,447]])for(let x=p,v=0;x<=f;x+=24,v++){let M=994+4*Math.cos(v*1.7);u(x,M,24+l()*11,v%11===4),v%3===1&&u(x+11,M-16,18+l()*7,!1)}for(let p=0;p<7;p++)u(442,838+p*23,31+l()*9,p===4),u(413,851+p*21,23+l()*6,p===1);for(let[p,f,x]of[[380,861,21],[383,935,28],[365,952,23],[392,900,26],[432,755,27]])u(p,f,x,!1);for(let p of[-1,1]){let f=-408+p*58;i(f,79,1021,13,158,14,6571831),i(f,13,1021,18,26,19,5530225),i(f,139,1021,19,8,17,8670775),i(f,145,1021,30,5,20,12622689),i(f,124,1005,3,38,3,12622689),i(f,114,1005,14,19,14,16742982,1,0,!0),i(f,101,1005,3,7,3,12622689)}for(let p of[-1,1]){let f=-408+p*49;for(let x=0;x<7;x++)i(f,42,1017-x*7,6,80,6.7,x%2?9981232:11429181);for(let x of[14,74,121])i(f,x,996,8,6,49,6372396);for(let x=0;x<6;x++)i(f,99,1016-x*8,4,43,3,7358005);i(f-p*5,59,979,5,8,6,12622689)}i(-408,1,1021,102,4,21,12893099),i(-408,-3,1039,114,4,16,9673107),i(-317,28,1011,7,56,7,7424049),i(-317,54,1011,31,27,20,11225144),i(-317,69,1011,35,5,24,5530225),i(-317,59,1022,21,4,2,3753044),i(-317,49,1022,12,6,2,16772026),e(-317,73,1011,35,24);let m,g=t(0,0,0,0,()=>{i(-408,152,1021,148,12,16,9986105),i(-408,157,1021,162,4,19,12622689);for(let p=0;p<6;p++)i(-408,161+p*4,1012,170-p*4,5,40-6*p,p%2?11978426:9480613);m=t(0,0,0,0,()=>{for(let p=0;p<6;p++)i(-408,165+p*4,1012,170-p*4,3,40-6*p,16121087)})}),S=(p,f)=>{m.visible=!!f;for(let{runs:x,y:v,drop:M}of d)x.forEach((w,E)=>w.position.y=v-M*(.1+.8*((p*1.6+E*.381)%1)))};return S.gate=g,S}var{sin:Gn,cos:qr,PI:Rd}=Math,Id=new Dr([[211,376],[211,440],[227,508],[210,582],[210,655],[185,728],[112,789],[-12,799],[-135,834],[-259,814],[-408,816],[-550,834],[-674,852],[-800,826],[-890,807],[-918,811]].map(([i,t])=>new X(i,0,t))),en=Id.getSpacedPoints(94).map(({x:i,z:t},e)=>{let n=e/94,s=Id.getTangentAt(n),r=[12,45,63,74,79,77,71,62,55,49][e]??49+6*Gn(n*27)+4*Gn(n*41);return{x:i,z:t,nx:s.z,nz:-s.x,w:r}}),Ni=(i,t)=>[i.x+i.nx*t*i.w,i.z+i.nz*t*i.w],sa=[...en.map(i=>Ni(i,1)),...en.map(i=>Ni(i,-1)).reverse()];function xf(i,t){let e=!1;for(let n=0,s=sa.length-1;n<sa.length;s=n++){let[r,o]=sa[s],[a,l]=sa[n];o>t!=l>t&&i<(a-r)*(t-o)/(l-o)+r&&(e=!e)}return e}function mn(i,t){let e=Math.abs(t-638)<36?Math.abs(i-210):Math.abs(i+408)<36?Math.abs(t-816):200;return e<97?3+13*Math.cos(e*Rd/194)**2:0}var On={x:-662,z:820,w:214,d:196,deck:22},_f=(i,t)=>Math.abs(i-On.x)<=On.w/2&&Math.abs(t-On.z)<=On.d/2;function Fi(i,t){if(_f(i,t))return On.deck;let e=Math.abs(t-On.z);return Math.abs(i-On.x)<38&&e<=116?e<=107?15:8:0}var Pd=[[-206,981,"willow",178,1],[55,983,"maple",149,.82],[189,878,"willow",163,.78],[405,776,"plane",204,1.03]],Wm={creekWest:[95,638],creekEast:[345,638],turn:[34,705],walkway:[-408,705],northDeck:[-662,699],gazebo:[-662,820,-1.57],southDeck:[-662,939],bend:[313,915],farBank:[-408,939],avenue:[-32,936,1.57],willows:[-795,939,-2.48]},Xm=["flowers creekWest","bench creekEast","creekWest creekEast","creekWest turn","turn walkway","walkway northDeck","northDeck gazebo","gazebo southDeck","walkway farBank","farBank avenue","avenue bend","bend creekEast","farBank southDeck","southDeck willows"];function qm({sub:i,b:t,shade:e,star:n,glow:s,lamp:r,bloom:o},a,l){let c=143,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,d=O=>O[Math.floor(h()*O.length)],u=16771771,m=9986115,g=6635056,S=3161675,p=4675943,f=7899282,x=12950104,v=[],M=[];function w(O,Z,tt,it,V,G=3,j=0){v.push([O,Z,tt,it,V,G,j])}let E=i(0,0,0,0,()=>{},"feed"),R=[],y=[],_=[];function T(O,Z,tt){let[it,V]=Ni(O,Z);R.push(it,3.6,V),y.push(...new Kt(tt).toArray()),_.push(en.indexOf(O)*b.length+b.findIndex(G=>G[0]===Z))}let b=[[-1,11918017],[-.76,8831918],[-.62,6730917],[0,3243906],[.56,5875099],[.83,9030331],[1,12641223]];for(let O=1;O<en.length;O++){let Z=en[O-1],tt=en[O];for(let it=1;it<b.length;it++){let V=b[it-1],G=b[it];for(let[j,et]of[[Z,V],[tt,V],[Z,G],[Z,G],[tt,V],[tt,G]])T(j,...et)}}let I=new Ee;I.setAttribute("position",new ie(R,3)),I.setAttribute("color",new ie(y,3)),E.add(new Vt(I,new he({vertexColors:!0,side:En})));let D=[],A=Id.getLength()/(en.length-1),N=new Float32Array(en.length*b.length),z=I.attributes.color;z.setUsage(rd);function H(O){O*=.68;for(let V=0;V<en.length;V++)for(let G=0;G<b.length;G++){let j=b[G][0],et=V*A,Q=(et+O*46)*.057-2*j*j+.65*Gn(et*.027+j*5+O*1.1);N[V*b.length+G]=(1-j*j)*(.125*Gn(Q)+.08*qr(et*.099+O*5.3+j*4)+.19*Math.max(0,Gn(Q))**4)}_.forEach((V,G)=>{let j=N[V]*.52;z.setXYZ(G,y[3*G]+j*.31,y[3*G+1]+j*.71,y[3*G+2]+j*.57)}),z.needsUpdate=!0;let Z=en.length-1-118/A,tt=33/A,it=Z-tt;for(let{g:V,offset:G,lane:j,speed:et}of D){let Q=(G+O*et/A)%it,U=Z-Q,mt=Math.floor(U),yt=U-mt,wt=j+.055*Gn(O*1.34+G),[vt,B]=Ni(en[mt],wt),[C,P]=Ni(en[mt+1],wt);V.position.set(vt+(C-vt)*yt,4.35,B+(P-B)*yt);let W=en[mt],J=en[mt+1];V.rotation.y=Math.atan2(W.nx+(J.nx-W.nx)*yt,W.nz+(J.nz-W.nz)*yt);let F=Math.min(1,Q/2,(it-Q)/3);V.scale.set(F*(.87+.24*Gn(O*2+G)),1,F)}}i(0,0,0,0,()=>{for(let[O,Z]of en.entries()){let tt=Math.atan2(Z.nz,Z.nx);for(let it of[-1,1]){let[V,G]=Ni(Z,it);if(V<-922||mn(V,G)||_f(V,G))continue;let j=7+h()*6;if(t(V,j/2,G,13+h()*5,j,21,d([12368806,10201242,14271906,11247505]),1.3,0,!1,0,-tt),l.push([V,G,j,-tt]),O>9&&O%4===1){let[et,Q]=Ni(Z,it*1.24);for(let U=-1;U<=1;U++)t(et+U*3,8,Q,3,13+h()*12,3,d([6590019,10929500,8107089]),0,-U*.24);O%3===0&&t(et,18,Q,4,10,4,12220226)}if(O>9&&O%11===3&&it===1){let[et,Q]=Ni(Z,.69);t(et,4.6,Q,17,1.6,15,6334045,1.2,0,!1,0,tt),o(et,7,Q,16755907,4.8)}}if(O%2===0){let it=(h()-.5)*1.12,V=12+17*h(),G=i(0,4.35,0,0,()=>{t(0,0,0,V,.5,3.1,14155775),t(-V*.48,0,5,V*.46,.46,2.2,10415342),t(-V*.78,0,0,3,.5,2.6,12712187)},"feed");D.push({g:G,lane:it,offset:O*.885+it+.6,speed:60-34*Math.abs(it)+4*Gn(O*5)})}}for(let[O,Z,tt]of[[171,421,15],[156,438,10],[176,443,11],[260,465,14],[245,481,10],[270,449,8],[184,489,9]])t(O,5,Z,tt,2,tt*.83,4818525,1),t(O-2,6,Z,tt*.64,1,2,9354098),tt>10&&o(O,8,Z,16753081,5);for(let[O,Z,tt]of[[249,400,18],[261,409,11],[265,420,8],[158,469,13],[169,480,8]])t(O,tt/2,Z,14,tt,15,7571849,2),t(O,tt,Z,11,3,12,10925217,1),w(O,tt+3,Z,11,12);for(let[O,Z]of[[276,405],[304,443],[303,473],[281,513],[134,414],[137,477]]){for(let tt=-3;tt<=3;tt++)t(O+tt*2,14,Z+tt%3*4,3,22+h()*16,3,tt%2?4618850:9481825,0,-tt*.19);for(let tt of[-5,4])t(O+tt,17,Z,2,32,2,5666629),o(O+tt,33,Z,11245790,4)}},"feed");function q(O,Z,tt,it,V){let G=(tt-O)/V,j=(it-Z)/V;for(let et=0;et<=V;et++){let Q=O+et*G,U=Z+et*j;if(t(Q,17,U,8,34,8,16051418),t(Q,35,U,10,4,10,S),w(Q,38,U,10,10),et<V){if(et%3===1||G&&Z===1022){t(Q+G/2,4,U+j/2,Math.abs(G)||6,8,Math.abs(j)||6,14736071);for(let mt of[-1,1])t(Q+G/2,19,U+j/2,3,24,3,7689285,0,G?mt*.57:0,!1,j?mt*.57:0)}else t(Q+G/2,15,U+j/2,Math.abs(G)||6,30,Math.abs(j)||6,15985881);if(et%5===2)for(let mt=0;mt<6;mt++)t(Q+G*.5+Math.sin(mt)*6,32-4*mt,U+j*.5-5,7,7,7,mt%2?4813901:7579221);t(Q+G/2,32,U+j/2,Math.abs(G)||10,5,Math.abs(j)||10,p),w(Q+G/2,36,U+j/2,Math.abs(G)||10,Math.abs(j)||10)}}}q(470,566,470,1022,18),q(470,1022,-350,1022,33),q(-466,1022,-950,1022,20),Gm({b:t,cap:w,bloom:o});let L=Hm({b:t,sub:i,cap:w,shade:e});q(-950,1022,-950,582,18);for(let[O,Z,tt]of[[210,638,0],[-408,816,Rd/2]])i(O,0,Z,tt,()=>{for(let it=-8;it<=8;it++){let V=mn(210+it*11,638);t(it*11,V-2,0,10.95,4,66,it%2?11433809:12554345,.45),w(O+it*11*qr(tt),V+1,Z-it*11*Gn(tt),11,63,2,tt);for(let G of[-1,1])t(it*11,V+24,G*32,11.2,5,5,g,.55),t(it*11,V+11,G*32,11.2,3,3,m),it%4===0&&(t(it*11,V+14,G*32,6,32,6,g),t(it*11,V+31,G*32,8,4,8,x))}});function $(O,Z,tt,it,V,G){t(O,1,Z,it,2,V,G,1.2,0,!1,0,tt),a.push([O,Z,tt,it,V])}for(let[O,Z,tt]of[[597,722,5],[910,1012,4]]){let it=(Z-O)/tt;for(let V=0;V<tt;V++)$(-408,O+(V+.5)*it,0,60,it-3,V%2?9544610:10926003)}function st(O){let Z=new Dr(O.map(([it,V])=>new X(it,0,V))),tt=Math.round(Z.getLength()/32);for(let it=0;it<=tt;it++){let{x:V,z:G}=Z.getPointAt(it/tt),j=Z.getTangentAt(it/tt);Math.abs(V+408)<46||mn(V,G)||Fi(V,G)||a.some(([et,Q])=>Math.hypot(V-et,G-Q)<27)||$(V,G,Math.atan2(j.x,j.z)+(h()-.5)*.14,27+h()*3,21,d([11253167,14144711,13092282]))}}st([[-456,699],[-519,686],[-593,704],[-662,692]]),st([[-456,941],[-563,956],[-662,939],[-795,939]]),st([[-361,701],[-236,682],[-84,704],[27,677],[94,638],[102,560],[106,493]]),st([[-361,943],[-211,928],[-77,950],[90,932],[212,945],[309,898],[341,786],[328,638],[345,547],[345,466]]);for(let[O,Z]of[[-602,667],[-460,741],[-354,741],[-117,744],[128,593],[314,594],[-351,908],[-822,898]])r(O,Z);c=1601101702;for(let[O,Z,tt,it,V]of Pd){let G=it-62,j=tt==="willow",et=tt==="maple",Q=v.length,U=i(O,0,Z,0,()=>{e(0,0,174,143,.39,.34),t(0,G/2,0,19,G,19,11179376),t(0,9,0,26,18,26,8812638),t(0,it-32,0,13,85,13,11048823);for(let B of[-1,1]){t(B*23,it-33,0,13,83,13,12824196,0,-B*.61),t(0,it-33,B*22,13,84,13,12167556,0,0,!1,B*.58);for(let C=0;C<8;C++){let P=18+h()*(G-24),W=d([14929306,7761751,9602922,15390382]);t(h()*9-4,P,B*9.5,6,9+h()*14,1,W),t(B*9.5,P,4-h()*9,1,9+h()*14,6,W)}}let vt=et?[8401717,11483443,14704185,16750167]:j?[2381636,3899472,7513673,10799201]:[1593161,2389596,5349482,9026148];for(let B=0;B<7;B++){let C=B*Rd/3+.27,P=B===6?0:(et?60:53)*qr(C),W=B===6?0:(et?40:49)*Gn(C),J=it+(B===6?et?22:j?26:46:h()*32-21),F=57+h()*18;for(let Y=0;Y<4;Y++){let K=F-[15,0,9,29][Y],lt=et?11:j?14:17;t(P,J+Y*lt,W,K,lt+2,K,vt[Y]),Y>0&&w(O+P,J+(Y+.5)*lt+2,Z+W,K,K)}if(B<6)for(let Y=-1;Y<=1;Y++){let K=P+qr(C+Y*.93)*F*.45,lt=W+Gn(C+Y*.93)*F*.45,ft=J+20+12*qr(B*5+Y);t(K,ft-10,lt,24,20,24,vt[1]),t(K,ft+4,lt,19,10,19,vt[2]),w(O+K,ft+10,Z+lt,19,19)}if(j&&B<6)for(let Y=-2;Y<=2;Y++){let K=C+Y*.19,lt=45+h()*68;for(let ft=0;ft<4;ft++){let ht=78+8*Gn(ft*.9)+5*h();t(ht*qr(K),J+20-lt*(ft+.5)/4,ht*Gn(K),5,lt/4+2,6,vt[ft<2?1:2])}}if(tt==="plane"&&B%2)for(let Y of[-1,1])t(P+Y*3,J-10,W,1,12,1,7886647),t(P+Y*3,J-17,W,5,5,5,13078086,1)}});U.scale.set(V,1,V);let mt=v.splice(Q),yt=i(0,0,0,0,()=>{for(let[vt,B,C,P,W,J]of mt)t(O+(vt-O)*V,B,Z+(C-Z)*V,P*V,J,W*V,16121087)}),wt=[];for(let vt of[U,yt])vt.traverse(B=>{if(!B.isMesh||B.material.transparent)return;let C=B.material.clone();C.transparent=!0,C.opacity=.15,C.depthWrite=!1,wt.push([B,B.material,C])});M.push({x:O,z:Z,height:it,parts:wt,frost:yt})}for(let O=0;O<210;O++){let Z=-928+h()*1368,tt=607+h()*391;if(!(mn(Z,tt)||xf(Z,tt)||Fi(Z,tt)||a.some(([it,V])=>Math.hypot(it-Z,V-tt)<23))&&(t(Z,.21,tt,14+h()*14,.36,10+h()*9,O%2?8826464:11716725),O%3===0))for(let it=0;it<3;it++)t(Z+3*qr(it*2.1),1.2,tt+3*Gn(it*2.1),4,2,4,5542221)}for(let O=0;O<135;O++){let Z=-930+h()*1360,tt=696+h()*286;if(!(a.some(([it,V])=>Math.hypot(it-Z,V-tt)<21)||xf(Z,tt)||mn(Z,tt)||Fi(Z,tt)||Math.abs(tt-939)<36||Math.abs(Z-328)<43||Math.abs(Z+408)<33)){for(let it=-1;it<=1;it++)t(Z+it*3,4,tt,3,7+h()*7,4,d([6857303,9157953,12835688]),0,-it*.34);O%3===0&&t(Z,11,tt,6,5,6,d([u,16752763,x]))}}let{x:ct,z:pt}=On;i(ct,0,pt,0,()=>{for(let O=-8;O<=8;O++)t(O*12.5,20,0,12.3,4,196,O%2?11696977:13276776);for(let O of[-1,1]){t(O*94,14,0,14,10,196,g),t(0,14,O*88,213,10,13,g),t(0,11,O*102,76,8,10,12163959),t(0,5,O*111,76,6,10,13483680);for(let Z of[-1,1]){let tt=O*88,it=Z*81;t(tt,10,it,23,30,23,8161416),t(tt,29,it,21,12,21,S),t(tt,110,it,15,158,15,g);for(let V of[37,165,179])t(tt,V,it,18,4,18,x);t(tt,181,it,28,8,28,m),t(tt,170,it+Z*15,2,25,2,g),t(tt,151,it+Z*15,14,19,14,16746324,2,0,!0),t(tt,139,it+Z*15,9,5,9,x),s(tt,151,it+Z*15,16751441,48),t(tt,168,it-Z*14,9,40,9,m,0,0,!1,-Z*.78),t(tt-O*14,168,it,9,40,9,m,0,O*.78)}t(O*88,76,0,8,6,154,m);for(let Z=-5;Z<=5;Z++)t(O*88,49,Z*13,4,54,4,g);t(O*76,46,0,25,6,121,m);for(let Z of[-1,1])t(O*76,33,Z*48,15,22,9,g)}},"gazebo");let Ct,Tt=v.length,at=i(ct,0,pt,0,()=>{for(let O of[-1,1])t(0,190,O*81,218,12,12,g),t(O*88,190,0,12,12,205,g);for(let O=0;O<10;O++){let Z=264-O*24,tt=244-O*23,it=199+O*5+O*O*.28;t(0,it,0,Z,10,tt,O===0?S:p);for(let V of[-1,1])for(let G=0;G<Z/2-11;G+=12)for(let j of G?[-1,1]:[1])t(G*j,it+5,V*(tt/2-6),3,3,13,7703443),G<tt/2-10&&t(V*(Z/2-6),it+5,G*j,13,3,3,7703443);for(let V of[-1,1])for(let G of[-1,1])if(t(V*(Z/2-7),it+6,G*(tt/2-7),19,11,19,f),!O)for(let j=0;j<5;j++){let et=V*(110+j*7),Q=G*(100+j*7),U=it+8+j*j*1.55;t(et,U,Q,14,11,14,p),t(et,U+6,Q,8,3,8,j===4?x:f),w(ct+et,U+9,pt+Q,9,9)}}t(0,275,0,23,10,23,S),t(0,284,0,13,14,13,x,2),Ct=i(0,0,0,0,()=>{for(let[O,Z,tt,it,V,G]of v.splice(Tt))t(O-ct,Z,tt-pt,it,G,V,16317695);for(let O=0;O<10;O++)t(0,205+O*5+O*O*.28,0,262-O*24,4,242-O*23,16317695)})},"gazebo"),xt=i(0,0,0,0,()=>{for(let[O,Z,tt,it,V,G,j]of v)t(O,Z,tt,it,G,V,16121087,0,0,!1,0,j)});function ot(O,Z,tt){L(O,Z);for(let it of M)it.frost.visible=Z>0;xt.visible=Ct.visible=Z>0,at.visible=!tt,H(O)}return ot.clearSight=(O,Z)=>{let tt=O.matrixWorldInverse,it=Z.getWorldPosition(new X);it.y+=52,it.applyMatrix4(tt);let V=new X(552,161,1015).applyMatrix4(tt);L.gate.visible=!(Z.visible&&V.z>it.z&&Math.abs(V.x-it.x)<106&&Math.abs(V.y-it.y)<66);for(let G of M){let j=new X(960+G.x,G.height+20,G.z).applyMatrix4(tt),et=Z.visible&&j.z>it.z&&Math.hypot(j.x-it.x,j.y-it.y)<106;for(let[Q,U,mt]of G.parts)Q.material=et?mt:U}},ot}var vf=8,oa=181,j3=130,Ld=oa*j3,Zm=(i,t)=>Math.round((i+960)/vf)+Math.round(t/vf)*oa,ra=i=>[i%oa*vf-960,Math.floor(i/oa)*vf],$3=[[108,145],[146,262],[296,345],[55,557],[-602,667],[-460,741],[-354,741],[-117,744],[128,593],[314,594],[-351,908],[-822,898],[42,74,41],[91,53,46],[410,58,36],[59,293,30],[395,263,38],[367,185,29],...Pd.map(([i,t])=>[i,t,26]),[-76,632,37],[-76,743,33],[-823,659,35],[422,368,25],[384,603,25],[-766,641,36],[-512,633,36],[-640,625,31],[-510,747,31],[-279,752,29],[-193,631,30],[-30,751,31],[72,704,29],[0,882,26],[-500,900,26],[-811,902,24],[249,862,38],[410,702,38],[405,550,32],[411,356,36],[-888,673,44],[-888,708,37],[-894,900,37]],Jm=(i,t)=>i>=-960&&i<=480&&t>=0&&t<=1032&&(i>=0||t>=576);function Ym(i,t){if(i<-930||i>444||t<32||t>1002||t>952&&Math.abs(i+408)>26||i<24&&t<600||i<0&&t<622&&Math.abs(i+408)>36||Math.abs(Math.abs(i+408)-54)<22&&(t<682||t>922)||i>357&&t>817||i<-804&&t>734||i<87&&t<540&&t>310||i>360&&t>398&&t<562)return!1;let e=i-223,n=t-101;if(Math.abs(.896*e-.444*n)<78&&Math.abs(.444*e+.896*n)<54)return!1;if(Math.abs(i-On.x)<119&&Math.abs(t-On.z)<113)return Math.abs(i-On.x)<36;if($3.some(([s,r,o=23])=>(i-s)**2+(t-r)**2<o*o))return!1;if(mn(i,t))return Math.abs(t-638)<18||Math.abs(i+408)<18;for(let s of en)if((i-s.x)**2+(t-s.z)**2<(s.w+19)**2)return!1;return!xf(i,t)}var Rc,yf=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function K3(i,t){let e=Math.ceil(yf(i,t)/4);for(let n=1;n<e;n++){let s=n/e;if(!Rc[Zm(i[0]+(t[0]-i[0])*s,i[1]+(t[1]-i[1])*s)])return!1}return!0}function Dd(i,t,e=!1){Rc??=Uint8Array.from({length:Ld},(g,S)=>+Ym(...ra(S)));let n=new Int32Array(Ld).fill(-1),s=Zm(...i);if(!Rc[s]){let g=1/0;for(let S=0;S<Ld;S++)if(Rc[S]){let p=yf(ra(S),i);p<g&&(s=S,g=p)}}let r=[s];n[s]=s;let o=s,a=1/0;for(let g=0;g<r.length;g++){let S=r[g],p=yf(ra(S),t);if(p<a&&(o=S,a=p,p<4))break;for(let f of[S+1,S-1,S+oa,S-oa])Rc[f]&&n[f]===-1&&(r.push(f),n[f]=S)}let l=[o];for(;l.at(-1)!==s;)l.push(n[l.at(-1)]);let c=[i];for(let g=l.length-1;g>0;){let S=0;for(;S<g-1&&!K3(ra(l[g]),ra(l[S]));)S++;c.push(ra(l[S])),g=S}(e||a<6&&Ym(...t))&&c.push(t);let h=c.at(-1),d=[],u=0;for(let g=1;g<c.length;g++){let S=c[g-1],p=c[g],f=yf(S,p);f<.001||(u+=f,d.push({a:S,b:p,d:f,until:u,yaw:Math.atan2(p[0]-S[0],p[1]-S[1])}))}let m=d.at(-1)?.yaw??i[2]??0;return{length:u,end:[h[0],h[1],m],at(g){let S=g*u,p=d.find(x=>x.until>=S);if(!p)return[h[0],h[1],m];let f=(p.until-S)/p.d;return[p.a[0]*f+p.b[0]*(1-f),p.a[1]*f+p.b[1]*(1-f),p.yaw]}}}function jm(){let i="",t=-1/0,e=-1/0,n=-1/0,s=-1/0,r=l=>l[Math.floor(Math.random()*l.length)];function o(l,c,h,d,u,m){let g=[];function S(f,x,v,M,w=1){if(i!==x)for(let E=0;E<w+(l===f?2:0);E++)g.push({id:f,key:x,label:v,wait:M})}let p=[7,8,11,12,13,18,19].includes(u);if(c.fish||c.count)return{id:3,key:"eat",label:"\u5750\u4E0B\u6765\u5403\u996D",wait:22};if(p&&d-t>3600&&!c.owner&&!c.deadline)return{id:3,key:"cook",label:"\u53BB\u53A8\u623F\u716E\u996D",wait:15};if((u>=22||u<7)&&!c.deadline&&S(0,"sleep","\u53BB\u5367\u5BA4\u5C0F\u7761",90,6),u>=19&&d-n>3600&&!c.deadline&&S(2,"wash","\u53BB\u6CE1\u4E2A\u6FA1",26,3),S(1,"read","\u6311\u672C\u4E66\u8BFB\u4E00\u4F1A\u513F",25,3),S(1,"tea","\u5750\u4E0B\u559D\u53E3\u8336",35,2),S(1,"hug","\u62B1\u7740\u9CB8\u9C7C\u6B47\u4E00\u4F1A\u513F",42),S(l,"pause","\u7559\u5728\u8FD9\u91CC\u6B47\u4E00\u4F1A\u513F",38),d-e>150&&u>=8&&u<21&&S(5,r(["slide","pool","bounce"]),"\u53BB\u6E38\u4E50\u56ED\u73A9\u4E00\u4F1A\u513F",28),d-s>120&&u>=7&&u<21){let f=h==="rain"?["water","feed"]:["water","feed","swing","bench","gazebo","avenue"];h==="snow"&&!m&&f.push("snowman");let x=r(f);S(6,x,{gazebo:"\u53BB\u6CB3\u8FB9\u7684\u4EAD\u5B50\u542C\u6D41\u6C34",avenue:"\u53BB\u6797\u836B\u9053\u6563\u6B65",water:h==="rain"||h==="snow"?"\u53BB\u770B\u82B1":"\u53BB\u6D47\u82B1",feed:"\u53BB\u5582\u9526\u9CA4",swing:"\u53BB\u8361\u79CB\u5343",bench:"\u53BB\u957F\u6905\u5750\u4E00\u4F1A\u513F",snowman:"\u53BB\u5806\u96EA\u4EBA"}[x],30,3)}return r(g)}function a(l,c){i=l.key,(l.key==="eat"||l.key==="cook")&&(t=c),l.id===5&&(e=c),l.id===6&&(s=c),l.key==="wash"&&(n=c)}return{choose:o,record:a}}var Q3=new X,Rn=Array(7).fill(!1),Yr=i=>t=>(t&&(Rn[i]=!Rn[i]),Rn[i]),$m={value:new Float32Array(7)},Km=new WeakSet;function Qm(i,t){for(let e=0;e<7;e++)$m.value[e]=Rn[e]?t?.37:.29:t?1.95:1;i.traverseVisible(e=>{if(e.isPointLight||e.isSprite&&e.userData.fixture){let{x:r,z:o}=e.getWorldPosition(Q3),a=r>960||o>576?6:o<288?r<288?0:1:r<192?2:r<480?3:r<624?4:5;e.isPointLight?Rn[a]&&(e.intensity=0):e.material.opacity=Rn[a]?0:t?.7:.42}if(!e.isMesh)return;let n=e.material;if(!(n?.isMeshStandardMaterial||n?.userData?.fixture)||Km.has(n))return;Km.add(n);let s=n.onBeforeCompile;n.onBeforeCompile=function(r,o){s.call(this,r,o),r.uniforms.roomGain=$m,r.vertexShader=`varying vec2 floorXZ;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
    floorXZ=(cameraPosition+mvPosition.xyz*mat3(viewMatrix)).xz;`),r.fragmentShader=`varying vec2 floorXZ;uniform float roomGain[7];
`+r.fragmentShader.replace("#include <opaque_fragment>",`
    float xh=floorXZ.x, zh=floorXZ.y;
    float gain=(xh>960.||zh>576.)?roomGain[6]:(zh<288.?(xh<288.?roomGain[0]:roomGain[1]):(xh<192.?roomGain[2]:xh<480.?roomGain[3]:xh<624.?roomGain[4]:roomGain[5]));
    outgoingLight*=gain<1.?vec3(.76,.85,1.12)*gain:vec3(gain,1.+.82*(gain-1.),1.+.47*(gain-1.));
    #include <opaque_fragment>`)},n.needsUpdate=!0})}var Hn={deck:12,edge:78,step:7,outer:94,center:197,width:154,depth:92};function Mf(i){let{deck:t,edge:e,step:n,outer:s}=Hn;return t-(t-n)*kt.smootherstep(i,e-5,e+5)-(n-2)*kt.smootherstep(i,s-5,s+5)}var Ud=[{x0:7,x1:Hn.depth+1,z0:Hn.center-Hn.width/2,z1:Hn.center+Hn.width/2,y:157,slope:.15},{x0:3,x1:41,z0:325.5,z1:444.5,y:155,slope:.17}];function Ic(i,t,e){return Ud.some(n=>i>=n.x0&&i<=n.x1&&e>=n.z0&&e<=n.z1&&t<n.y-n.slope*i)}var{sin:Ps,cos:sr}=Math,Wn=7.5,t1=Wn+1.8;function e1({sub:i,box:t},e,n,s,r,o,a){let c,h,d,u=[];function m(b,I,D,A,N,z){let H=($,st,ct)=>[$,...Ud.flatMap(pt=>[pt[ct+"0"],pt[ct+"1"]]).filter(pt=>$<pt&&pt<st).sort((pt,Ct)=>pt-Ct),st],q=H(b-A/2,b+A/2,"x"),L=H(D-N/2,D+N/2,"z");for(let $=1;$<q.length;$++)for(let st=1;st<L.length;st++){let ct=(q[$-1]+q[$])/2,pt=(L[st-1]+L[st])/2;Ic(ct,I,pt)||t(ct,I+z/2-.4,pt,q[$]-q[$-1],z,L[st]-L[st-1],16317695,.75)}}let g=i(0,0,0,0,()=>{for(let[b,I,D]of[[410,58,25],[42,74,20],[91,53,22],[144,68,12],[201,183,12],[245,19,12],[302,134,12]])t(b,Wn,I,D*2,6,D*1.5,15792383,2),t(b-2,Wn+3,I,D*1.25,4,D*1.15,16317695,1);for(let b=0;b<18;b++){let I=15+b*26,D=3+2*sr(b*1.7);for(let A of[13])t(I,Wn+D/2-1,A,28,D+2,19+4*Ps(b),16055039,2)}for(let b=0;b<21;b++)t(468,Wn+1,20+26*b,18+6*Ps(b),4+2*sr(b),28,16055039,2);for(let[b,I,D,A=26,N=23]of e)t(b,t1-2,I,A+.6,4,N+.6,16317695,1.5,0,!1,0,D);t(86,8.2,Hn.center,17,3.5,139,16317695,1);for(let[b,I,D,A]of n)t(b,D+1,I,16,3,20,16317695,0,0,!1,0,A);for(let[b,I]of[[108,145],[146,262],[296,345],[55,557]])t(b,61,I,13,4,13,16317695,1);m(44,6,425,70,220,3);for(let[b,I,D]of o)if(!Ic(b,I,D)){let A=Math.round((D-353)/72),N=i(b,I+3,D,0,()=>{t(0,0,0,9,2.7,8,16317695,1),t(1.7,1,-1,5,2,5,16317695,.7)});u.push({bed:A,cap:N,x:b,y:I,z:D,when:.52+.2*(D-334-A*72)/38+.04*(60-b)/32,at:null})}for(let b of[-1,1])m(59+b*13,26.5,293,9,29,3.6),m(59,26.5,293+b*13,17,3,3.6);d=i(0,0,0,0,()=>{for(let b of[504,88])m(13,105,b,15.5,63,3.6),t(15,115.8,b,11,2.6,11,16317695,.6)});for(let b=0;b<=18;b++)for(let I of[10])m(14+b*456/18,37,I,10,10,3);for(let b=0;b<=21;b++)m(470,37,10+b*556/21,10,10,3);c=i(50,154,197,0,()=>t(0,0,0,86,5.6,156,16317695,1.2)),c.rotation.z=-.15,h=i(22,154,385,0,()=>t(0,0,0,38,5,121,16317695,1)),h.rotation.z=-.15;for(let b=0;b<22;b++)t(470,30,22+b*25,7,4,25,16317695,.8);for(let b=0;b<18;b++)t(26+b*25,30,10,25,4,7,16317695,.8)}),S=b=>b.map(([I,D])=>new Dt(Math.max(-960,I),-D)),p=new Jo(S([[1,1],[479,1],[479,1031],[-959,1031],[-959,577],[1,577]]));p.closePath();for(let b of[sa]){let I=new Ur(S(b));I.closePath(),p.holes.push(I)}let f=new Vt(new lc(p,{depth:Wn-2,bevelSize:1.6,bevelThickness:1.2,bevelSegments:2,curveSegments:24}),[new de({color:14872831}),new de({color:13164275})]);f.rotation.x=-Math.PI/2,f.position.y=.8,f.receiveShadow=!0,g.add(f);let x=i(0,0,0,0,()=>{t(0,10.4,0,22,2.6,16,16317695,.8),t(0,18,0,22,2,3.5,16317695,.5)}),v=new Set,M=!1,w=0,E=[],R=new Map;function y(b){if(!R.has(b)){let I=b.clone();I.transparent=!0,R.set(b,I),E.push(I)}return R.get(b)}for(let b of[g,x,...Object.values(s).flatMap(I=>[I.edge,I.center])])b.traverse(I=>{I.isMesh&&(I.material=Array.isArray(I.material)?I.material.map(y):y(I.material))});function _(b,I,D,A,N=Number(b)){w=N,f.scale.z=Math.max(.01,w);for(let z of E)z.opacity=Math.min(1,w*1.5),z.depthWrite=w>.65;if(M!==b){M=b,v.clear();for(let z of u)z.at=null}g.visible=b,c.visible=h.visible=d.visible=r.visible,x.visible=b&&a.position.y===36&&a.rotation.y===-Math.PI/2,x.position.copy(a.position),x.rotation.copy(a.rotation),b&&["sit","rest","swing","rise"].includes(I)&&v.add(D);for(let[z,H]of Object.entries(s)){let q=I==="brush"&&D===z?kt.smoothstep(A,.18,.83):0;H.edge.visible=b,H.center.visible=b&&!v.has(z)&&q<1,H.center.scale.x=Math.max(.001,1-q),H.center.position.x=q*34}}function T(b,I,D){if(M)for(let A of u){b==="tend"&&I*3>=A.bed+A.when&&I*3<A.bed+1&&A.at===null&&(A.at=D);let N=A.at===null?-1:D-A.at,z=N<0?0:Math.min(1,N/.53),H=N<0?1:N<.53?1-z*.8:kt.smoothstep(N,21,60);A.cap.visible=H>.01,A.cap.scale.setScalar(Math.max(.001,H));let q=z<1?z:0;A.cap.position.set(A.x+q*7,A.y+3+4*Ps(q*Math.PI)-q*q*(A.y-19),A.z+q*11),A.cap.rotation.x=q*2,N>=60&&(A.at=null)}}return{season:_,petals:T,get cleared(){return u.filter(b=>b.at!==null).length},needs:b=>M&&!!s[b]&&!v.has(b),height(b,I){if(!M||Fi(b,I))return 0;if(mn(b,I)){let D=Math.abs(I-638)<36?b-210:I-816,A=mn(210+Math.round(D/11)*11,638)+2;return Math.max(A,Wn)}if(b<78&&I>126&&I<268)return 0;if(b>=78&&b<94&&I>126&&I<268)return 9.95;for(let[D,A,N,z=26,H=23]of e){let q=b-D,L=I-A;if(Math.abs(q*sr(N)-L*Ps(N))<z/2+.3&&Math.abs(q*Ps(N)+L*sr(N))<H/2+.3)return t1*w}return Wn*w}}}function n1(i,t){let n=new me,s=new js(new Float32Array(540),1);n.setAttribute("treadAlpha",s);let r=new de({roughness:1,transparent:!0,depthWrite:!1});r.onBeforeCompile=p=>{p.vertexShader=`attribute float treadAlpha; varying float alphaStep;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
alphaStep=treadAlpha;`),p.fragmentShader=`varying float alphaStep;
`+p.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a *= alphaStep;
#include <opaque_fragment>`)};let o=new Li(n,r,540);o.receiveShadow=!0,o.renderOrder=12,r.polygonOffset=!0,r.polygonOffsetFactor=-1,r.polygonOffsetUnits=-2,r.customProgramCacheKey=()=>"snow-boot-print";let a=new Float64Array(180),l=0;o.count=0,o.frustumCulled=!1,i.add(o);let c=new De,h=new Kt,d=null,u=1,m=0,g=0;function S(p,f,x,v){if(u=-u,p+=u*5*sr(x),f-=u*5*Ps(x),!!t.height(p,f)){x+=u*.12;for(let[M,w,E,R,y]of[[0,0,9,14,11585500],[1,2.3,7.4,7.2,7772340],[2,-4,6.4,4,7442604]]){let _=p+w*Ps(x),T=f+w*sr(x),b=t.height(_,T);for(let I of[-1,1])for(let D of[-1,1]){let A=I*R*.48,N=D*E*.48;b=Math.max(b,t.height(_+A*Ps(x)+N*sr(x),T+A*sr(x)-N*Ps(x)))}c.position.set(_,b+.28+M*.14,T),c.rotation.y=x,c.scale.set(E,.14,R),c.updateMatrix(),o.setMatrixAt(m*3+M,c.matrix),o.setColorAt(m*3+M,h.setHex(y))}a[m]=v,o.count=Math.min(540,o.count+3),m=(m+1)%180,o.instanceColor.needsUpdate=o.instanceMatrix.needsUpdate=!0}}return{get count(){return l},clear(){o.count=m=g=l=0,d=null},age(p){l=0;for(let f=0;f<o.count/3;f++){let x=1-kt.smoothstep(p-a[f],12,70);x>0&&l++,s.array.fill(x,f*3,f*3+3)}l||(m=o.count=0),s.needsUpdate=!0},walk(p,f,x,v){if(!x){d=null,g=0;return}if(d||(g=13),d){let M=p-d.x,w=f-d.z,E=Math.hypot(M,w);if(E>0&&E<45){for(let R=23-g;R<=E;R+=23)S(d.x+M*R/E,d.z+w*R/E,Math.atan2(M,w),v);g=(g+E)%23}}d={x:p,z:f}}}}var{lerp:c4,smootherstep:Zr}=kt,gi=480;function i1({sub:i,box:t,shade:e,star:n}){let c=[],h=[];for(let[x,v,M,w]of[[42,74,89,56],[91,53,98,88]]){e(x,v,86,64,.45,.4),t(x,M*.2+w/2,v,14,M*.4+w,14,8867898);for(let E=0;E<6;E++){let R=M*(.78-.117*E),y=w*.49+M*.29+E*(M*.57+w*.51)/5;t(x,y,v,R,M*.21,R,[2119760,2648153,3045736,3310712,4626299,6731649][E],2),c.push(i(x,y+M*.11,v,0,()=>t(0,0,0,R+1,5,R+1,16514559,1)))}}for(let x=0;x<32;x++){let v=337+108*(x*.618%1),M=(x%2?370:157)+Math.sin(x*8)*28;h.push(i(v,0,M,0,()=>{t(0,4,0,2,8,2,5871688),t(0,8,0,6,3,6,[16760137,16514559,16752312][x%3],1)}))}let d=x=>i(0,0,0,0,()=>{for(let v=-4;v<=4;v++){let M=2*x*Math.sqrt(1-(v/4.6)**2);t(0,v*x/4.5,0,M,x/4.5+.04,M*.68,v<0?15202303:16514559,.55),t(0,v*x/4.5,0,M*.68,x/4.5+.06,M,v<0?15202303:16514559,.55),t(0,v*x/4.5,0,M*.88,x/4.5+.08,M*.88,v<0?15202303:16514559,.55)}},"snowman"),u=d(25),m=d(18),g=i(395,46,263,1.05,()=>{for(let x of[-1,1])t(x*7,16,17,3.8,4.8,3,2372437,.6),t(x*7-.7,17,18.6,1.2,1.2,.4,16514559),t(x*10,11,16,6,3,2,16753573,.6),t(x*32,-11,0,25,3,3,7816240,.4,x*.47),t(x*39,-4,0,3,10,3,7816240);for(let x=-2;x<=2;x++)t(x*2.5,6+.55*x*x,17,2,2,2,2372437);for(let x=0;x<4;x++)t(0,12,19+3*x,6-x,6-x,4,16745259);for(let x of[-29,-18])t(0,x,24,4,4,3,2372437,.6)},"snowman"),S=i(395,42,263,1.05,()=>{t(0,0,0,43,9,42,14830435,3),t(0,1,0,43.5,2,42.5,16756615,1),t(11,-10,23,10,24,5,14830435,1,-.15);for(let x of[-16,-20])t(12,x,23,10,2,5.5,16760137,.3)},"snowman"),p=i(395,74,263,1.05,()=>{t(0,0,0,39,7,38,3757716,2),t(0,7,0,32,10,32,5733056,2),t(0,14,0,21,6,21,5733056,1),t(0,20,0,10,9,10,16514559,2),n(0,1,20,4,16760137)},"snowman"),f=i(367,0,185,0,()=>{for(let[x,v,M]of[[-12,7,10],[0,0,14],[14,2,8]])t(x,M*.3,v,M*1.75,M,M*1.7,16514559,3)},"snowman");return(x,v,M,w,E=Number(x))=>{c.forEach(z=>{z.visible=x,z.scale.y=Math.max(.01,E)}),h.forEach(z=>z.visible=!x);let R=v==="roll",y=v==="lift",_=v==="decorate",T=R||y||_;f.visible=x&&!T&&!w,u.visible=T||w,m.visible=x||T;let b=R?M:1,I=10+15*b;u.scale.setScalar(I/25),u.position.set(367+28*b,I,185+78*b),u.rotation.set(R?Math.PI*1.5*b:0,.345,0,"YXZ");let D=y?M:_||w?1:0,A=.345+1.38*(1-Zr(D,.35,.8)),N=43-8*Zr(D,.21,.42)+14*Zr(D,.66,.88);m.position.set(378+N*Math.sin(A),18+57*Zr(D,.22,.59)-15*Zr(D,.88,1),217+N*Math.cos(A));for(let[z,H]of[[g,.03],[S,.26],[p,.52]]){let q=w?1:_?Zr(M,H,H+.23):0;z.visible=q>0,z.scale.setScalar(Math.max(.001,q))}m.scale.setScalar(1),f.scale.setScalar(1);for(let z of[u,m])z.position.y+=Wn;if(f.position.y=Wn,S.position.y=42+Wn,g.position.y=46+Wn,p.position.y=74+Wn+19*(1-Zr(M,.58,.83))*Number(_),E<1)for(let z of[u,m,g,p,S,f])z.scale.multiplyScalar(Math.max(.001,E)),z.position.y*=E}}function aa(i){let t=i.getObjectByName("Xihe"),e=new Map,n=["L","R"].map(o=>i.getObjectByName("Foot_"+o)),s=n.map(o=>t.skeleton.bones.indexOf(o)),r=n.map(o=>{let a=new ee;o.add(a);function l(c,h,d,u,m,g){let S=new Vt(new me(d,u,m),new de({color:g}));S.position.set(0,c-2.55,h),a.add(S)}return l(.04,.86,5.3,1.02,7.58,3178370),l(1.6,.75,4.55,2.2,7,16775137),l(2,2.6,5.2,2.9,4.5,7396558),l(3.5,1.2,5.2,.45,1,16774367),l(2.3,4.94,1.6,1.3,.35,16763475),a.visible=!1,a});return i.userData.slippers=r,o=>{let a=t.geometry.userData.originalBoots||t.geometry;if(r.forEach((c,h)=>c.visible=c.userData.on=!!(o&1<<h)),!o){t.geometry=a;return}e.has(a)||e.set(a,[]);let l=e.get(a);if(!l[o]){let c=new Ee,{skinIndex:h,skinWeight:d}=a.attributes;for(let[m,g]of Object.entries(a.attributes))c.setAttribute(m,g);let u=[];for(let m=0;m<a.index.count;m+=3){let g=a.index.getX(m),S=s.indexOf(h.getY(g));S>=0&&o&1<<S&&d.getY(g)===1||u.push(g,a.index.getX(m+1),a.index.getX(m+2))}c.setIndex(u),c.userData.originalBoots=a,l[o]=c}t.geometry=l[o]}}function rr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ee,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=s1(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let m=[];for(let S=0;S<o[h].length;++S)m.push(o[h][S][u]);let g=s1(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function s1(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new $e(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,m=h.count;u<m;u++)for(let g=0;g<e;g++){let S=h.getComponent(u,g);a.setComponent(u+d,g,S)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Bn=16775921,or=12903679,es=16764790,Pc=5605838,Sf=2835836,tM=16357009,Nd=9799368,r1=["Bowl","Spoon","Bite","Tea","Whale","Bed","Quilt","SleepFace"];function o1(i,t){let e=new de({vertexColors:!0,roughness:.9}),n=[];function s(p,f,x,v,M,w=0,E=0){p.rotateX(E).rotateZ(w).translate(f,x,v);let R=new Kt(M),y=[];for(let _=0;_<p.attributes.position.count;_++)y.push(R.r,R.g,R.b);p.setAttribute("color",new ie(y,3)),n.push(p)}function r(p,f,x,v,M,w,E,R=0,y=0){s(new me(v,M,w),p,f,x,E,R,y)}function o(p,f,x,v,M){s(new ji(f,x,v,16),0,p,0,M)}function a(p){let f=new Vt(rr(n),e);f.name=p,f.scale.setScalar(1e-5),f.frustumCulled=!1,i.add(f),n=[]}function l(p,f,x,v,M=!1){["    b b         ","     b          ","  bbbbb     b b "," bbbbbbb    bbb ","bbbobbbbb    b  ","bbbbbbbbbbbbb   "," oooooooobb     ","   ooooo        "].forEach((E,R)=>[...E].forEach((y,_)=>{if(y===" ")return;let T=(_-7)*v,b=(3-R)*v,I=y==="b"?Sf:or;M?r(p+T,f,x-b,v*1.01,.16,v*1.01,I):r(p+T,f+b,x,v*1.01,v*1.01,.12,I)}))}o(-2.1,2.4,2.35,.68,Pc),o(-1.3,3.68,2.48,1.24,or),o(.13,4.43,3.65,1.68,Bn),o(1.1,4.5,4.42,.4,Pc),o(1.44,4.42,4.48,.27,es),o(1.78,3.55,4.1,.64,Bn),o(2.31,2.22,3.52,.64,16776699);for(let p=0;p<24;p++){let f=p*2.4,x=Math.sqrt(p/24)*3.62;r(Math.cos(f)*x,2.69-.063*x*x,Math.sin(f)*x,.94,.54,.71,p%4?Bn:16772048,f)}l(0,.02,4.36,.204),a("Bowl"),r(1.9,0,0,8,.5,.7,11627075),r(-1.7,0,0,.5,.6,.8,es),r(6.22,.04,0,2.47,.48,1.74,15046488),r(6.22,.19,0,1.97,.43,2.21,16168045),a("Spoon"),r(0,.64,0,1.95,.71,1.65,Bn),r(.21,1.14,.06,1.07,.37,1.2,Bn),a("Bite"),o(-2.2,2.63,2.44,.61,Sf),o(-.3,3.24,2.82,3.4,7518905),o(1.3,3.29,3.2,.44,Bn),o(1.68,3.37,3.28,.38,es),o(1.9,3.35,3.36,.22,Bn),o(2.03,2.98,2.98,.04,10771500);for(let p=0;p<16;p++){let f=p*Math.PI/8;r(3.04*Math.sin(f),-.52,3.04*Math.cos(f),.68,.68,.68,p%2?10280664:Bn,.78)}r(0,.27,3.23,1.06,1.06,.27,es,.785),r(0,.27,3.43,.66,.66,.17,Bn,.785),a("Tea"),r(0,0,0,15,8.5,6.6,Pc),r(-.4,.1,0,16.3,6.7,6,6658781),r(0,3.76,0,11.6,2.51,5.45,7119844),r(0,-.05,2.9,13.6,6.5,2,7710689),r(0,-3.1,1.52,13.63,2.59,4.94,or),r(0,-4,0,11.5,1.53,6,Bn);for(let p of[-1,1])r(p*3.8,.69,4,.88,1.46,.39,Sf),r(p*3.8,.99,4.24,.36,.45,.12,Bn),r(p*4.3,-.51,4.03,1.68,.57,.2,tM),r(p*.51,-.39,4.08,1.23,.36,.22,Sf,p*.33),r(p*7.48,-1.6,2.1,3.35,1.63,2.3,4683450,-p*.43),r(p*1.36,5.74,.07,2.85,.82,1.23,or,-p*.46);r(8.44,1.06,0,4.44,2.57,2.85,Pc,.53),r(10.84,3.52,0,2.24,3.92,2.1,Pc,-.21),r(12.91,2.63,0,3.47,2.2,2.4,7185378,.47),a("Whale"),r(0,1.24,0,47.5,3.52,69.5,Nd),r(0,1.28,0,48,.55,70,es),r(0,3.24,0,47,1.51,69,or),r(0,4.08,0,46,.64,68,Bn),r(0,6.7,-33,47,12.5,3.8,Nd);for(let p=-4;p<=4;p++){let f=1-Math.abs(p)/5;r(p*5,13.46+f*2.3,-33,5.08,4.2+f*4,3.8,11839202),r(p*5,15.56+f*4.3,-33,5.1,.59,4.05,es),r(p*5,11+f*3.6,-30.95,1,1,.35,Bn,.785)}r(0,5.56,-16.9,37,2.9,22,14801663),r(0,7.03,-16.9,33,1.57,19.92,16774373);for(let p of[-1,1]){r(21.5*p,12.9,-33,3.92,4,4.54,Nd),r(21.5*p,15.93,-33,2.8,2.95,2.8,es,.785),r(17.5*p,6.93,-17,2.9,1.2,20,Bn);for(let f=0;f<7;f++)r(23.65*p,1.28,f*9-27,.5,1.05,1.05,or)}a("Bed");let c=[[0,0,29,0],[16.7,-1,6.7,-.39],[20.8,-5.8,6.2,-1.09],[22.4,-16.6,17.5,-1.51]];for(let[p,f,x,v]of c)for(let M of p?[-1,1]:[1])r(M*p,f,-19,x+.7,3.15,38,9803480,v*M),r(M*p,f,-35.6,x+.94,3.77,5.85,15067135,v*M),r(M*p,f,-32.7,x+.75,3.61,.63,es,v*M),r(M*p,f,-3,x+.94,3.57,.82,or,v*M),r(M*p,f,-.83,x+.76,3.49,1.24,13089780,v*M);r(0,-12.6,-1.05,44,22.8,2.11,8751560),r(0,-21.4,.1,44,1.7,.5,or),r(0,-19.9,.11,44,.49,.55,es);for(let p=-2;p<=2;p++)for(let f=0;f<4;f++)Math.abs(p)<2&&(f===1||f===2)||(r(6.3*p,1.67,-7-f*7.64,.52,.18,2,Bn),r(6.3*p,1.68,-7-f*7.64,2,.18,.52,es));l(0,1.7,-18.4,1.03,!0),a("Quilt");let h=t.children[0].geometry;t.expression("blink");let d=t.children[0].material.clone(),m=d.map.image;d.map=new Ji(m.data.slice(),m.width,m.height),d.map.colorSpace=Ve,d.map.needsUpdate=!0,t.expression("calm");let g=new Ee;for(let p of["position","normal","uv"]){let f=h.attributes[p];g.setAttribute(p,new $e(f.array.slice(0,4*f.itemSize),f.itemSize))}g.setIndex([0,3,1,1,3,2]),g.translate(0,-31.53,.009);let S=new Vt(g,d);S.name="SleepFace",S.scale.setScalar(1e-5),i.getObjectByName("Head").add(S)}var ar=(...i)=>new X(...i),Jr=(i,t,e)=>(e=Math.max(0,Math.min(1,e)),[16,8,0].reduce((n,s)=>n+(Math.round((i>>s&255)*(1-e)+(t>>s&255)*e)<<s),0)),gn=(i,t)=>Jr(i,t>0?15858943:1249588,Math.abs(t)),In=[-1,1],ca=Math.PI/180;function a1(i){let t=new ee;t.name=i;let e=1024,n=new Uint8Array(e*e*4).fill(255),s=new Map,r=new Ji(n,e,e);r.colorSpace=Ve,r.needsUpdate=!0,r.name="Xihe_PixelArt";let o=new de({map:r,roughness:.96,metalness:0}),a=1,l=1,c=0;function h(E,R,y){if(a+E+1>=e&&(l+=c+2,c=0,a=1),l+R+1>=e)throw Error("Atlas full");let _=a,T=l;a+=E+2,c=Math.max(c,R);function b(I){for(let D=-1;D<=R;D++)for(let A=-1;A<=E;A++){let N=((D+T)*e+_+A)*4,z=Math.max(0,Math.min(E-1,A)),H=Math.max(0,Math.min(R-1,D)),q=I(z,H,E,R);n[N]=q>>16,n[N+1]=q>>8,n[N+2]=q}r.needsUpdate=!0}return b(y),{paint:b,uv:(I,D)=>[(_+.025+(E-.05)*I)/e,(T+.025+(R-.05)*D)/e]}}function d(E){return typeof E!="number"?E:(s.has(E)||s.set(E,h(1,1,()=>E)),s.get(E))}let u,m=[];function g(E,R=0,y=0,_=0){u={n:E,origin:ar(R,y,_),xyz:[],uv:[],indices:[]},m.push(u)}function S(E,R,y,_,T,b=0,I=1,D=0,A=1){let N=d(T),z=u.xyz.length/3;for(let H of[E,R,y,_])u.xyz.push(H.x-u.origin.x,H.y-u.origin.y,H.z-u.origin.z);u.uv.push(...N.uv(D,b),...N.uv(A,b),...N.uv(A,I),...N.uv(D,I)),u.indices.push(z,z+3,z+1,z+1,z+3,z+2)}let p=(E,R,y,_=0,T=0,b=0)=>{let I=new tn(_*ca,T*ca,b*ca,"YXZ");return(D,A,N)=>ar(D,A,N).applyEuler(I).add(ar(E,R,y))};function f(E,R,y,_,T){for(let b=0;b<E.length-1;b++){let I=E[b],D=E[b+1];for(let A=0;A<I.length;A++){let N=(A+1)%I.length,z=R(A,b);z!=null&&S(I[A],I[N],D[N],D[A],z,T?T[b]:0,T?T[b+1]:1)}}for(let b of[0,E.length-1]){let I=E[b],D=b?_:y;if(D!=null)for(let A=1;A<I.length-1;A++){let N=u.xyz.length/3;for(let z of[I[0],I[A],I[A+1]])u.xyz.push(z.x-u.origin.x,z.y-u.origin.y,z.z-u.origin.z),u.uv.push(...d(D).uv(.5,.5));u.indices.push(N,N+(b?2:1),N+(b?1:2))}}}function x(E,R,y,_,T,b,I,D=0,A=0,N=0,z=null){let H=p(E,R,y,A,N,D);f([T/2,-T/2].map(q=>[H(-_/2,q,b/2),H(_/2,q,b/2),H(_/2,q,-b/2),H(-_/2,q,-b/2)]),q=>!q&&z?z:I,gn(I,.08),gn(I,-.2))}function v(E,R,y,_,T=.17,b){let I=E.map(([D,A,N,z=0,H=0])=>{let q=A/2,L=N/2,$=Math.min(A,N)*T;return[[-q+$,L],[q-$,L],[q,L-$],[q,-L+$],[q-$,-L],[-q+$,-L],[-q,-L+$],[-q,L-$]].map(([st,ct])=>ar(st+H,D,ct+z))});f(I,typeof R=="function"?R:()=>R,y,_,b)}function M(E,R,y,_=y){let T=[0],b=E.map(([I,D,A,N,z],H)=>{let q=E[H-1]||E[H],L=E[H+1]||E[H],$=Math.atan2(L[0]-q[0],q[1]-L[1]),st=Math.cos($)*N/2,ct=Math.sin($)*N/2;return H&&T.push(T[H-1]+Math.hypot(I-q[0],D-q[1],A-q[2])),[ar(I-st,D-ct,A+z/2),ar(I+st,D+ct,A+z/2),ar(I+st,D+ct,A-z/2),ar(I-st,D-ct,A-z/2)]});f(b,I=>[R,y,_,y][I],y,y,T.map(I=>I/T.at(-1)))}function w(){for(let{xyz:E,uv:R,indices:y,n:_,origin:T}of m){let b=new Ee;b.setAttribute("position",new ie(E,3)),b.setAttribute("uv",new ie(R,2)),b.setIndex(y),b.computeVertexNormals();let I=new Vt(b,o);I.name=_,I.position.copy(T),t.add(I)}return t}return{part:g,box:x,solid:f,loft:v,lock:M,tile:h,finish:w,model:t}}var Od=16770518,Ls=16775930,bf=11983098,wf=16766092,Fd=2238803;function c1(i){return(t,e)=>{let n=Math.abs(t-47.5),s=e-52,r=Jr(Od,16755615,Math.max((e-73)*.035,(n-39)*.034,(37-e)*.013));r=Jr(r,16743560,(1-((n-33)/13)**2-((e-64)/6.2)**2)*(i==="shy"?.8:.46)),e>=62&&e<=65&&n>26&&n<39&&(Math.floor(n)+Math.floor(e/2))%4===0&&(r=16356499);let o=n-24.5,a=s-1;if(n>12&&n<34&&Math.abs(e-(i==="shy"?33+(n-20)*.25:32+Math.abs(n-26)*.24))<1.25&&(r=6899030),i==="happy"||i==="blink"){let l=i==="happy"?49+o*o*.046:56-o*o*.027;(Math.abs(o)<13&&Math.abs(e-l)<2.3||o>=11&&o<16&&Math.abs(e-(i==="happy"?60:56)+o*.42)<1.8)&&(r=3153974)}else{o*o/165+a*a/130<1.1&&(r=e<48?14011351:16776441);let c=o+1,h=a-(i==="shy"?2:0);c*c/86+h*h/129<1&&e<=63&&(r=h<-4?2700132:h<0?3754374:h<4?5338562:h<7?6923753:9561599,c*c/86+h*h/129>.82&&(r=h>4?4683191:2367556),c*c/23+(h+2)**2/46<1&&(r=2171469),h>5&&h<9&&Math.abs(c-h*.18)<2.1&&(r=13434367),(t<48?c:-c)>4&&h>=2&&h<=4&&(r=9809919),((c+(t<48?-3:3))**2+(h+4)**2<10||(c+(t<48?4:-4))**2+(h-2)**2<3)&&(r=16777215));let d=42+Math.floor(Math.pow(o,2)/33);(o>=-12&&o<=12&&e>=d-2&&e<=d+1+(o>5?2:0)||o>8&&o<14&&e>=44&&e<54-Math.max(0,o-11)*2||o>10&&o<=16&&e>=41&&e<47-(o-11)||o>=7&&o<10&&e>=38&&e<=43)&&(r=2628146),o>-8&&o<10&&e===d-4&&(r=13141116),o>9&&o<13&&e===59&&(r=9000297)}return n<1&&e===63&&(r=16230035),i==="happy"?n<=6&&e>68&&e<=77-n*n*.13&&(r=e===69||n>5?9386828:e<73?12801637:16747922):n<5.5&&Math.abs(e-((i==="shy"?71:72)-Math.floor(n*n*.12)))<1.05&&(r=9128021),r}}function l1(i,t,e){let{box:n,part:s,lock:r,loft:o,tile:a,model:l}=i;s("Head",0,39,0);let c=a(96,84,c1("calm"));l.expression=u=>c.paint(c1(u)),o([[55,21.2,15.6],[40,21.2,15.6],[39,17.6,15.6],[38.55,16.5,13]],(u,m)=>m===2?15378841:u?Od:c,Od,14918560,.094,[0,.9375,1,1]),o([[61,15,12,-.5],[59,21.8,17,-.5],[54,23.3,18,-.75],[43,23.8,18,-1]],(u,m)=>!u&&m===2?null:2701161,3493014,2041930,.22);let h=0;function d(u,m="fringe"){if(e&&m==="long"&&(u=u.filter(R=>R[1]>=39)),u.length<2)return;let g=++h*31,S=m==="long",p=m==="light",f=m==="dark",x=f?2503785:S?3163529:p?4811196:3954340,v=Math.max(5,Math.round(u[0][3]*3)),M=S?68:34,w=a(v,M,(R,y)=>{let _=y/M,T=R/v,b=Math.sin(R*19+g),I=Jr(x,S?6797055:6460645,S?(_-.37)*1.7:(_-.6)*.9);if(R===0||R===v-1||y===M-1)return gn(I,-.42);if((R===1||R===v-2||_<.09)&&(I=gn(I,-.15)),(R===2||R===v-4&&y%11<7)&&(I=gn(I,.09)),!f){let D=(S?.63:.42)+.06*Math.cos(g)+.03*Math.sin(T*6)+.026*b;Math.abs(_-D)<.045+.028*b&&R>1&&R<v-1&&b>-.91&&(I=Jr(I,11395071,.4+.25*b)),_>.78&&b>.7&&(I=gn(I,.12))}return I}),E=a(7,M,(R,y)=>gn(Jr(x,S?6927359:6327511,S?(y/M-.42)*1.7:(y/M-.55)*.78),R===0||R===6?-.38:R===3?-.09:-.2));r(u,w,E,w)}for(let u=-3;u<=3;u++){let m=u*2.91;d([[m*.64,59,-6,4.6,4],[m,54,-9,4.3,3.6],[m*1.12,43,-9.4,4.7,3.6],[m*1.23,35,-10,5,3.4],[m*1.45-1,27-Math.abs(u)+Math.cos(u*3),-10.6,4.5,3],[m*1.38+.9,21-Math.abs(u)+Math.cos(u*3)*2,-10.8,3.8,2.5],[m*1.23+2,19-Math.abs(u)+Math.cos(u*3)*2,-10,1.4,1.3]],"long")}for(let u of In){let m=(g,S="long")=>d(g.map(([p,...f])=>[u*p,...f]),S);m([[9,54,-4,5,6],[10.7,43,-4,6,6],[12.8,37,-4,6.8,5],[15,30,-4,5.5,5],[14.8,23,-4,4.4,4],[12,20,-3,2.3,2],[11,21,-3,1,1]]),m([[9.8,47,-6,4.5,4],[12,39,-6,5,4.5],[15,33,-4.8,4.4,4.6],[17.7,29,-3.5,2.5,3.5],[18.2,26,-3,1.65,2.7],[17.3,25,-2,.6,.7]]),m([[10,47,-1,4.3,4],[11.3,39,-.2,5,4.2],[15.2,34,.2,4.5,3.4],[16.7,30,0,3.3,2.8],[16,26,0,2.1,2],[14,25,.4,.7,.9]]),m([[9.3,48,2,3.5,4],[10,41,2.4,4.5,3.5],[12.6,36,2.2,3.4,3],[12,33,2.8,2.3,2],[10.7,32.6,3,.8,.9]]),m([[7,59,4,5,5],[10,55,4,4.6,5],[11.1,49,4.5,4,4],[10.4,42,5,3.4,3.8],[12.2,38,5,2.5,2.6],[13.7,38.6,4.8,.65,1.2]],"dark"),m([[5,59.6,6,5,4.5],[8.7,56,7.2,4.8,4.8],[10,49,7.3,4,4.2],[9.66,44,7.8,3.5,3.3],[8,41,8.3,2.1,2.1],[6.4,40.8,8.4,.45,1]],"fringe"),m([[8,57,6,2,2],[11.4,51,6.3,2,2.2],[12,46,6.1,1.6,1.5],[11.2,43,6.8,.42,1]],"light");for(let g of[1,0]){let S=g?-.84:0;r([[10*u,49+S,.85,4.5,4.15],[13*u,47+S,.2,4.2,3.1],[16*u,45.8+S,.45,2,2],[18.3*u,45.8+S,.6,.45,.8]],g?bf:3425664,g?8886219:Fd)}if(!e){if(!t){for(let p of In)n((t?13.55:12.62)*u+p*1.59,50.4,t?8.1:9.13,3.17,3.15,1.83,5872871,p*13,0,p*12);let g=u*(t?13.55:12.62),S=t?9.1:10.11;n(g,50.4,S-2.4,1.69,1.86,5.36,3561373);for(let p of In)n(g+p*1.45,50.4,S+.13,1.59,.53,.34,3695031,p*12);n(g,50.4,S+.44,1.21,1.21,.48,wf,45),n(g,50.4,S+.71,.68,.68,.19,Ls,45)}for(let g=0;g<4;g++)n(u*13.55,46-g*.76,2.26,.33,.68,.34,g%2?wf:Ls,0);n(u*13.55,42.92,2.26,1.28,1.28,.7,wf,45),n(u*13.55,42.92,2.68,.8,.8,.25,bf,45)}}if(d([[-2.5,59.6,7,5.8,5],[-5.8,56,8.3,5.4,4.2],[-7.7,51.1,8.6,3.8,3.1],[-8.6,46,8.8,.7,1.4]]),d([[2,60,6.9,6,5],[5.3,55.6,8.2,5.3,4.4],[6,51.7,8.6,4.4,3.2],[8.7,47.1,8.7,.65,1.5]]),d([[-1.4,60,7.6,4.4,3.5],[-3,55.9,9,4,4],[-3.7,51,9.1,3.4,3.4],[-2.4,47.6,9.3,1,1.5]],"light"),d([[1,60,7.6,5,4],[2.6,56,9.2,4.4,3.9],[2.5,51.2,9.3,3.1,3],[1.7,47.7,9,.8,1.5]]),d([[-.2,60.5,7.8,4.6,4],[-.8,56.6,9.36,5,4.4],[-.64,51.5,9.8,4.4,4],[.3,47.5,9.8,2.53,2.5],[1.7,46,9.6,.6,1.2]]),e)return e.crown(i);if(t){let u=a(64,19,(m,g)=>{let S=Math.abs(m-31.5),p=g>15+Math.floor(S*.13)?Ls:4749766;return(g<3||S>28)&&(p=gn(p,-.1)),S<10&&g>7&&g<11&&m%9<6&&(p=gn(p,.13)),S>=20&&S<=25&&g>7&&g<14&&(p=g===9&&S<23?Ls:Fd),S>=23&&S<29&&g>=15&&g<=16&&(p=16754349),p});o([[63.8,19,16,0],[61.6,25,21,0],[56,27,24,0]],(m,g)=>g&&!m?u:4552125,5869269,Fd,.12),o([[56.35,27.15,24.3],[54.75,27.5,24.6]],Ls,Ls,bf,.12);for(let m of In){n(13.73*m,56.8,-1,5,2.55,6,5999831,-m*27),n(14.56*m,55.48,-1,3.12,.6,5.75,bf,-m*27);for(let g=0;g<3;g++)n(m*(9+g*1.25),62-g*.52,-4,1.15,.46,1.57,9092351,-m*26);n(11.8*m,52,8.55,3.65,6.5,4,4748985,-m*7),n(12.22*m,48.9,8.6,3.85,2.2,4.4,Ls,-m*7);for(let g=0;g<3;g++)n(12.06*m,51.99,10.7+g*.018,.39,2.56,.4,Ls,g*60);n(12.06*m,51.99,11,.78,.78,.36,wf,45),r([[0,63.4,0,1.5,2],[.6*m,65.5,0,1.44,1.6],[2.7*m,66.4,0,1.33,1.5],[4*m,65.7,0,.9,1.1]],8706047,6532077)}}else{for(let u=-5;u<=5;u++){let m=u*.273;n(12.1*Math.sin(m),49.6+11.9*Math.cos(m),5.9,4.1,2.5,5.06,13161722,-u*15.64),n(13.2*Math.sin(m),49.7+13.2*Math.cos(m),5.95,3.48,3.19+(u%2===0?.55:0),4.39,Ls,-u*15.64),n(13.05*Math.sin(m),49.7+13*Math.cos(m),8.22,2.4,2.31,.59,16119039,-u*15.64)}for(let u=-4;u<=4;u++){let m=u*.267;n(11.94*Math.sin(m),49.44+11.98*Math.cos(m),8.59,3.38,.95,.9,15330303,-u*15.3),n(11.82*Math.sin(m),49.36+11.75*Math.cos(m),9.13,2.67,.32,.33,9216731,-u*15.3)}d([[.7,60,5,1,1],[1,64.9,5,1.4,1.3],[-.8,67,5,1.2,1.2],[-4.3,66.8,5,1,1],[-6.1,65,5,.33,.5]],"light")}}var Ye=16776191,ns=14343413,xn=2238536,Ds=3291756,Us=6920928,Lc=4416686,jr=11325428,Bd=16768716,la=16764808;function h1(i,t){let e=a1(i?"Xihe_FirstSnow":"Xihe_Tide"),{box:n,loft:s,solid:r,lock:o,part:a,tile:l}=e,c=i?3164029:Ds;l1(e,i,t);function h(p,f,x,v){n(p,f,x,v,v,.52,12356968,45),n(p,f,x+.19,v*.84,v*.84,.45,la,45),n(p,f,x+.4,v*.62,v*.62,.34,Us,45),n(p-.09,f+.12,x+.6,v*.27,v*.27,.1,Ye,45)}function d(p,f,x,v){for(let M=0;M<6;M++){let w=M*60*ca;n(p+Math.sin(w)*v*.48,f+Math.cos(w)*v*.48,x,.18*v,1.04*v,.26,Ye,-M*60),n(p+Math.sin(w)*v*.78,f+Math.cos(w)*v*.78,x+.04,.32*v,.32*v,.26,jr,45-M*60)}h(p,f,x+.18,v*.6)}function u(p,f,x,v,M){for(let w of In)n(p+1.52*M*w,f+.18*M,x,2.54*M,1.95*M,.85*M,v,w*13,0,w*12),n(p+1.77*M*w,f+.09*M,x+.5*M,1.49*M,.39*M,.17*M,gn(v,-.27),w*11),n(p+1.1*M*w,f-1.6*M,x-.21*M,1.25*M,2.9*M,.55*M,v,w*24);h(p,f,x+.42*M,1.32*M)}function m(p,f,x,v,M,w){for(let E=0;E<v;E++){let R=(E+.5)*Math.PI*2/v,y=f*Math.sin(R),_=x*Math.cos(R),T=Math.atan2(x*Math.sin(R),f*Math.cos(R))/ca,b=2*Math.PI*Math.hypot(f*Math.cos(R),x*Math.sin(R))/v;n(y,p,_,b*1.06,M,.95,w,0,-9,T),n(y*1.011,p-M*.39,_*1.012,b*.69,M*.49,1,w,0,-7,T)}}function g(p,f,x,v,M=12){let w=M*2,E=p.map(([y,_,T,b])=>Array.from({length:w},(I,D)=>{let A=(D-.5)*Math.PI*2/w,N=D%2?b:0;return new X((_+N)*Math.sin(A),y,(T+N)*Math.cos(A))})),R=[0,1,2,3].map(y=>l(17,48,(_,T)=>{let b=gn(f,[0,.08,-.17,.01][y]);if((_===0||_===16)&&(b=gn(b,-.22)),(_===2||_===3&&T>18)&&(b=gn(b,.1)),T<5&&(b=gn(b,-.19)),(T===41||T===44||T===45)&&(b=x),(T===42||T===46)&&(b=gn(b,-.29)),v){let I=Math.abs(_-8);T>29&&T<41&&(I===0&&Math.abs(T-35)<5||T===35&&I<4||I+Math.abs(T-35)<3)&&(b=v),(T===32||T===38)&&I===5&&(b=x),T===39-Math.floor(I/2)&&(b=x)}return b}));r(E,y=>R[y%4],xn,xn,p.map(([y])=>(p[0][0]-y)/(p[0][0]-p.at(-1)[0])))}if(t)t.body(e);else{if(a("Dress",0,26,0),n(0,38.31,0,6.95,4.94,6.75,Bd),!i){s([[38.51,10.72,9],[36.62,12.51,10.1]],ns,Ye,Ds);for(let p of In)n(p*2.29,37.63,5,4.52,1.37,.63,Ye,p*14)}if(s([[36.95,12,7.7],[32,12.5,8.3],[26,11,7],[23,13,8]],c,xn,xn),g([[27,5.6,3.9,.12],[23,8,5.3,.35],[17,10.7,7,.58],[12.4,12,7.9,.56]],c,i?jr:14134916,i?Ye:la),m(11.65,12.24,8.12,i?22:28,1.83,Ye),s([[12.32,20.4,13.02],[10.81,19.2,12.3]],11646420,ns,xn),i){s([[28.5,7.2,1,4.22],[21,8.96,1,6.4],[12.7,11.88,1,8.23]],15199999,Ye,ns,.03);for(let p of In){o([[3.66*p,27.95,4.84,.4,.4],[4.65*p,21,7,.5,.42],[6.05*p,12.66,8.87,.57,.46]],Us,Lc);for(let f=0;f<4;f++)h(p*(2.2+f*.42),25.6-f*3.43,5.71+f*.87,1.05)}s([[29,13,10.64],[26.94,13.6,11.2]],xn,Ds,xn,.12),h(0,27.88,5.7,1.6),g([[38.7,6,4,.1],[35.85,9.3,5.28,.17],[31.4,11.6,6.3,.27]],5339581,jr,Ye,10),m(31.42,11.5,6.46,22,1.84,Ye);for(let p of In)n(p*2,32.7,6.94,1.52,6.12,.85,Us,p*18),n(p*2.9,29.93,7,1.86,1.27,1.3,Ye,p*18);s([[39.46,15,13],[36.4,17,14]],jr,Ye,8756172),n(0,37.6,6.77,13.22,2.85,1.77,12836603,4),n(0,37.4,7.64,11.67,.47,.44,Ye,4),d(0,34.4,7.57,2.24)}else{let p=l(48,36,(f,x)=>{let v=x<3||f<3||f>44?ns:Ye;x>=32&&(v=13949427),x===30&&f%5<3&&(v=9482211);let M=f-21,w=x-18;return(M*M/123+w*w/56<1||M>4&&M<16&&w>=0&&w<=5-(M-8)*.37||M>=14&&M<=16&&w<2&&w>=-4)&&(v=w>3&&M<7?jr:Lc),M>10&&M<21&&w>-8&&w<=-3&&Math.abs(M-15)+Math.abs(w+6)<6&&!(Math.abs(M-15)<=1&&w<=-6)&&(v=Lc),(f===15||f===16)&&(x===17||x===18)&&(v=xn),f>12&&f<16&&x===20&&(v=16752543),f>17&&f<25&&x>4&&x<10&&Math.abs(Math.abs(f-21)+x-9)<2&&(v=Us),(f===8&&x===12||f===36&&x===25)&&(v=la),v});s([[27.3,10.8,1,4.11],[21,13,1,6.18],[16,11.2,1,7.64]],f=>f?ns:p,Ye,ns,.04,[0,.55,1]);for(let f of In){for(let x=0;x<6;x++)n(f*(5.42+1.14*Math.sin(x*.62)),26-x*1.88,4.67+x*.64,1.74,1.78,1.08,Ye,f*(x*6-15),-17);n(4.22*f,32,4.24,1.34,9.6,.87,ns,-f*8);for(let x=0;x<5;x++)n((4.31-x*.24)*f,36-x*1.83,4.82,1.32,1.65,.43,Ye,-f*9);u(8.82*f,16.9,6.24,xn,.66)}for(let f=-3;f<=3;f++)n(f*1.58,15.56+Math.abs(f)*.19,8.13,1.53,1.65,1.11,Ye,f*5,-14);n(0,32,4.09,6.3,8.56,.65,Ye);for(let f of In)n(f*1.33,31.92,4.49,.29,5.64,.24,ns);for(let f of[29.6,31.2,32.8])n(0,f,4.62,.77,.76,.5,xn);for(let f of In)n(2.13*f,36.2,4.86,4.28,2.3,.9,Ye,21*f);s([[29,12.1,10.25],[26.58,12.54,10.65]],xn,Ds,xn,.12);for(let f of In)for(let x of[27.28,28.36])n(f*3.15,x,5.44,.6,.65,.33,la);u(0,35.64,5.97,2636662,1.3)}for(let p of In){a(p>0?"Arm_L":"Arm_R",p*7,35,0);let f=(v,M,w,E,R,y=0,_=0)=>{let T=(v+M)/2;n(p*(7.7+(35-T)*.258+_),T,y,w,(v-M)*1.034,E,R,p*14.45)};f(36.1,24.8,4.82,5.24,c),i||(f(36.74,32,5.8,6.24,Ds),f(35.78,32.35,5.97,6.46,4081534),f(32.6,31.9,6,6.5,ns)),f(28.3,23.88,5.5,5.98,xn),f(27.76,27.44,5.63,6.06,la),f(25.2,24.84,5.66,6.09,jr),f(24.45,23,5.86,6.3,Ye),i?d(p*10.12,26.3,3.16,1.06):h(p*10,26.2,3.14,.95),f(23.59,20.13,3.82,4.04,i?Us:Bd,.15),f(22.76,20.89,1.32,2.64,i?Us:Bd,1.25,-1.74),a(p>0?"Leg_L":"Leg_R",p*3,13,0),n(p*3,9,0,4.46,12,4.63,i?xn:Ye),i||(n(p*3,9.93,0,4.56,1.59,4.79,ns),n(p*3,8.87,0,4.6,.34,4.87,Us));let x=i?6.76:3.7;n(p*3,.04,.86,5.24,1.02,7.58,2040642),n(p*3,1.34,1.03,5.16,1.81,7.33,Ds),n(p*3,2.52,.89,4.59,.7,6.42,xn),n(p*3,x/2+.54,0,4.96,x,5.24,c),n(p*3,x+.28,0,5.2,i?1.62:.57,5.65,i?Ye:xn),n(p*3,x-.52,2.76,4.68,.4,.42,i?Us:la),h(p*3,x-.45,3.13,1.08),n(p*3,1.84,4.7,3.57,.38,.14,i?jr:7964349),n(p*3,2.37,3.65,4.61,.38,1.12,4215427)}}a("Fluke",0,18,-6);let S=l(12,52,(p,f)=>p<3?8690379:p===3||p===11?Ds:f<15?xn:3755661);o([[0,19,-6,5,4],[2,14,-10,5,4],[8,10,-13,4.4,3.68],[14,9,-14,3.61,3.2],[19,11,-14,2.9,2.8],[21.42,15,-14,1.9,2]],S,2239066,S);for(let p of In)o([[21.23,14.21,-14,1.58,2.5],[21.9+2*p,15.76,-14,3.45,2.77],[22+4.42*p,17.72,-14,2.93,2.3],[22.47+6*p,20.17,-14,.58,1]],l(9,19,(f,x)=>f===1?Us:f===0||f===8?Ds:Lc),Ds,Lc);return e.finish()}var Af=-.47,Dc=38.55,eM=62.5,zd=32,kd=zd/(eM-Dc),nM=Af+zd,Tf=i=>Af+(i-Af)*zd/(Dc-Af);function Vd(i,t){let e=h1(i,t);e.name+="_Chibi";for(let n of e.children){let s=n.name==="Head",r=n.name.startsWith("Leg"),o=n.name.startsWith("Arm"),a=h=>{let{x:d,y:u,z:m}=h;if(s){let g=kt.smoothstep(Dc-u,0,20);h.x=d*(kd-.14*g),h.z=m*(kd-.15*g),h.y=nM+(u-Dc)*(u>=Dc?kd:.91)}else r?(h.y=u<2.55?u:2.55+(u-2.55)*(Tf(10.5)-2.55)/7.95,h.x*=1.045):n.name==="Fluke"?(h.x*=1.12,h.y=Tf(u),h.z*=1.17):o?(h.x*=1.05,h.y=Tf(u)+Math.max(0,23.5-u)*-.15,h.z=m*1.05+.14*(36-u)):(h.y=Tf(u),h.x=d*(1.045+.035*kt.smoothstep(26-u,0,14)),h.z=m*1.11);return h},l=a(n.position.clone()),c=n.geometry.attributes.position;for(let h=0;h<c.count;h++){let d=a(new X().fromBufferAttribute(c,h).add(n.position)).sub(l);c.setXYZ(h,d.x,d.y,d.z)}n.position.copy(l),n.geometry.computeVertexNormals(),n.geometry.computeBoundingSphere()}return e}function f1(i,t){let e=Vd(i,t);e.name+="_Balanced";let n=e.getObjectByName("Head"),s=n.geometry.attributes.position,r=31.53,o=.786,a=.805,l=n.position.y,c=r+(l-r)*o;for(let h=0;h<s.count;h++){let d=s.getX(h),u=s.getY(h)+l,m=s.getZ(h),g=kt.smoothstep(r-u,0,12),S=.801-.038*kt.smoothstep(Math.abs(d),14,18);s.setXYZ(h,d*kt.lerp(S,.887,g),r+(u-r)*(u<r?1:o)-c,m*kt.lerp(a,.956,g))}return n.position.y=c,n.geometry.computeVertexNormals(),n.geometry.computeBoundingBox(),n.geometry.computeBoundingSphere(),e}var kn=(...i)=>new X(...i),Gd=Math.PI/180,Fe=(i=0,t=0,e=0)=>new Ne().setFromEuler(new tn(Gd*i,Gd*t,Gd*e,"ZXY")),Ns=kt.smootherstep,D4=kt.lerp,is=(i,t,e,n,s)=>Ns(i,t,e)*(1-Ns(i,n,s)),u1=(i,t)=>new Ne().setFromUnitVectors(i.normalize(),t.normalize());function iM(i,t,e,n){let s=t==="L"?1:-1,r="Arm_"+t,o="Elbow_"+t,a=kn(s*7.35,28.62,.14),l=kn(s*2.07,-5.45,.94),c=kn(s*2.87,-6.07,1.67),h=l.length(),d=c.length(),u=e.clone().sub(a),m=Math.min(u.length(),h+d-.01),g=u.normalize(),S=kn(s*.88,-1,.05);S.addScaledVector(g,-S.dot(g)).normalize();let p=(h*h-d*d+m*m)/(2*m),f=g.clone().multiplyScalar(p).addScaledVector(S,Math.sqrt(Math.max(0,h*h-p*p))),x=g.multiplyScalar(m).sub(f),v=u1(l,f),M=v.clone().invert().multiply(u1(c,x));i.q[r].slerp(v,n),i.q[o].slerp(M,n)}function sM(i,t){return i==="Sleep"?1:i==="LieDown"||i==="Wake"?i==="Wake"?1-t:t:0}function d1(i,t,e){let{q:n,v:s}=e,r={};for(let l of r1)r[l]={scale:[1e-5,1e-5,1e-5]};function o(l,c,h=Fe(),d=1){r[l]={scale:(Array.isArray(d)?d:[d,d,d]).map(u=>Math.max(1e-5,u))},c&&(r[l].position=c.toArray()),h&&(r[l].quaternion=h.toArray())}let a=Math.sin(t*Math.PI*2);if(["Eat","TeaTime","Cuddle"].includes(i)){let l=is(t,0,.19,.82,1),c=is(t,.095,.18,.83,.92);n.Spine.slerp(Fe(),l);let h,d;if(i==="Eat"){let u=is(t,.18,.26,.31,.45)+is(t,.49,.57,.62,.76),m=is(t,.29,.43,.46,.54)+is(t,.6,.74,.77,.85),g=is(t,.265,.315,.417,.456)+is(t,.575,.625,.727,.766),S=kn(1.6,22+2.32*l+.36*a,10.85);h=S.clone().add(kn(4.78,-.43,0)),d=kn(-7.95+1.94*u+1.72*m,S.y+3.79-1.48*u+2.83*m,10.4+.61*m);let p=Fe(0,13*m-2,7-9*u+18*m);o("Bowl",S,Fe(),c),o("Spoon",d,p,c),o("Bite",d.clone().add(kn(6.22,0,0).applyQuaternion(p)),p,g),n.Head.slerp(Fe(10-5*m,-4+7*m,2*a),l)}else if(i==="TeaTime"){let u=is(t,.24,.45,.61,.8),m=kn(0,21.7+2.25*l+7.52*u,10.44+1.62*u),g=Fe(-24*u);h=m.clone().add(kn(4.43,-.21,-.64)),d=h.clone(),d.x*=-1,o("Tea",m,g,c),n.Head.slerp(Fe(7-3*u,0,a),l)}else{let u=is(t,.2,.41,.66,.82),m=kn(.48*a,21.54+2.08*l+1.44*u,10.86-1.04*u),g=Fe(0,0,4*a);h=m.clone().add(kn(8.55-1.73*u,-.67,3.53).applyQuaternion(g)),d=m.clone().add(kn(-8.55+1.73*u,-.67,3.53).applyQuaternion(g)),o("Whale",m,g,[c*.91,c,c*(1-.12*u)]),n.Head.slerp(Fe(5*u,0,6*a+2*u),l),n.Hair=Fe(-3*u,0,-5*a)}for(let u of["L","R"]){let m="Arm_"+u,g=i==="Cuddle"?1.68:i==="TeaTime"?1.18:.63;s[m][2]=g*l;let S=u==="L"?h:d;S.z-=g,iM(e,u,S,l)}}if(["LieDown","Sleep","Wake"].includes(i)){let l=sM(i,t),c=Ns(l,.25,.79),h=Ns(l,0,.26),d=Ns(l,.7,1),u=i==="Sleep"?Math.sin(t*2*Math.PI):0,m=Ns(l,0,.29),g=80*c,S=10.8758*(1-Math.cos(m*Math.PI/2))-2.93*Math.sin(m*Math.PI/2);s.Hips=[0,-S+4.39*h+10.55*c,18.5*Ns(l,.08,.78)],n.Hips=Fe(-g),n.Spine=Fe(2*Math.sin(c*Math.PI)+.66*u),n.Head=Fe(7*Math.sin(c*Math.PI)+2*c,5*c+1.3*u,0),n.Hair=Fe(-7*c,0,0),n.Hem=Fe(-27*m*(1-c)),n.Skirt=Fe(),n.Tail=Fe(16*m*(1-c),-24*c,5*m),n.Fluke=Fe(0,-114*c,0);for(let p of["L","R"]){let f=p==="L"?1:-1;n["Leg_"+p]=Fe(-90*m+g,0,0),n["Foot_"+p]=Fe(21*c),n["Arm_"+p]=Fe(-25*Math.sin(c*Math.PI),0,f*(1-6*c)),n["Elbow_"+p]=Fe(-13*m+11*c)}o("Bed",kn(0,-.49,0),Fe(),[h,h,h]),o("Quilt",kn(0,27.74+.26*u,33.3),Fe(),[Ns(l,.7,.77),Ns(l,.7,.77),.898*d]),o("SleepFace",null,null,+(l>.57))}return n.Hips??=Fe(),r}var{sin:xi,cos:ha,PI:$r,asin:rM}=Math,Nc=$r/180,Uc=kt.smootherstep,Xn=(i=0,t=0,e=0)=>new Ne().setFromEuler(new tn(i*Nc,t*Nc,e*Nc,"ZXY")),oM={Idle:5.2,Walk:1.08,Wave:3.25,SitDown:1.1,Seated:4.8,StandUp:1.1,Eat:6.1,TeaTime:4.8,Cuddle:5.2,LieDown:3,Sleep:5.6,Wake:3};function aM(i,t){let e=2*$r*t,n=i==="Walk",s=i==="Wave",r=i==="Seated",o=i==="SitDown"||i==="StandUp",a=i==="StandUp"?1-t:t,l=r?1:o?Uc(a,0,1):0,c=o?xi($r*l):0,h=o?0:xi(e),d=s?Uc(t,0,.23)*(1-Uc(t,.72,1)):0,u=s?xi(6*e-.4)*d:0,m=n?xi(2*e)*1.2:h*1.3,g=n?xi(e)*1.9:h*3,S={},p={};S.Spine=Xn(1.35*c+m*.42+d*1.8-l*2.5,n?-xi(e)*4:d*4,n?ha(e)*1.6:d*2.1),S.Head=Xn(m+7*c+1.6*l-d*2.5,-g*.55-d*5,(n?.55:1.8)*h+d*3),S.Hair=Xn(-m*.7-6*c+4*l,g*.22,-h*2.55-d*3),S.Skirt=Xn(n?1.5*xi(2*e):0,n?4*xi(e):0,n?-ha(e)*2.2:0),S.Hem=Xn(-27*l),S.Tail=Xn(15*l,3*h,l*6+(n?4:2.7)*h),S.Fluke=Xn(2*h,-6*h,6*xi(2*e)*(o?0:1));let f=10.405787-2.55,x=$r*.5*l,v=f*(1-ha(x))+3.02*(1-ha(x))-2.93*xi(x),M=3.35,w=n?M*(1-4*(t%.5)):0,E=f-Math.sqrt(f**2-w**2);p.Hips=[0,-v-E,0];for(let R of["L","R"]){let y=R==="L"?1:-1,_="Arm_"+R,T="Elbow_"+R;p[_]=[0,0,0];let b="Leg_"+R,I="Foot_"+R,D=(t+(R==="L"?0:.5))%1,A=D>.5,N=(D-.5)*2,z=n?A?-M*ha($r*N):M*(1-4*D):0,H=rM(z/f),q=n&&A?1.9*xi($r*N)**2:0;if(p[b]=[0,n?q+E-f*(1-ha(H)):0,0],S[b]=Xn(0,y*5*l,0).multiply(Xn(-H/Nc-90*l)),S[I]=Xn(H/Nc+q*2.3*xi(2*$r*N)),S[_]=Xn(n?z*5:1.8*h-3*l-23*c,0,y*(1.7+2*l+3*c)),S[T]=Xn(-3-1.2*h-q*3-19*l,0,0),s&&R==="R"){p[_]=[-1.35*d,.32*d,1.5*d];let L=Xn(-53,0,-70+u*3),$=Xn(-39+u*3,0,-136+u*18);S[_].slerp(L,d),S[T].slerp(L.clone().invert().multiply($),Uc(t,.05,.26)*(1-Uc(t,.7,.95)))}}return{q:S,v:p}}function p1(i){let t=Object.fromEntries(i.map(e=>[e.name,e.position]));return Object.entries(oM).map(([e,n])=>{let s=Math.ceil(n*15)*2,r=[],o={};function a(c,h){(o[c]??=[]).push(...h)}for(let c=0;c<=s;c++){let h=aM(e,c/s),{q:d,v:u}=h;r.push(n*c/s);let m=d1(e,c/s,h);for(let[g,S]of Object.entries(m))for(let[p,f]of Object.entries(S))a(g+"."+p,f);for(let[g,S]of Object.entries(d))a(g+".quaternion",S.toArray());for(let[g,S]of Object.entries(u))a(g+".position",t[g].clone().add(new X(...S)).toArray())}let l=new Br(e,n,Object.entries(o).map(([c,h])=>c.endsWith(".quaternion")?new Es(c,r,h):new Rs(c,r,h)));if(!l.validate())throw Error(e);return l.optimize()})}var fa=kt.smoothstep;function an(i,t){let e=f1(i,t),n=new ee;n.name=e.name+"_Rig",n.expression=e.expression;let s=e.children[0].geometry.attributes.position;for(let m=0;m<s.count;m++)Math.abs(s.getY(m)-4.2)<.02&&Math.abs(s.getZ(m)-8.6)<.02&&Math.abs(s.getX(m))<8.6&&s.setZ(m,8.05);let r=[],o={},a={};function l(m,g,S,p,f){let x=new qo;x.name=m,a[m]=new X(S,p,f),x.position.copy(a[m]),g&&x.position.sub(a[g]),(g?r[o[g]]:n).add(x),o[m]=r.push(x)-1}l("Hips",null,0,10.405787,0),l("Spine","Hips",0,21.23,0),l("Head","Spine",0,31.53,0),l("Hair","Head",0,31,-9),l("Skirt","Hips",0,20,0),l("Hem","Skirt",0,18,0),l("Tail","Hips",0,14.68,-7.02),l("Fluke","Tail",18,7.45,-16);for(let m of["L","R"]){let g=m==="L"?1:-1;l("Arm_"+m,"Spine",g*7.35,28.62,.14),l("Elbow_"+m,"Arm_"+m,g*9.42,23.17,1.08),l("Leg_"+m,"Hips",g*3.135,10.405787,0),l("Foot_"+m,"Leg_"+m,g*3.135,2.55,0)}let c=e.children[0].material.map.image,h=[".............",".....x.x.....","......x......",".............","...xxxx...x.x","..xxxxxx...x.",".xxoxxxxx..x.",".xxxxxxxxxxx.","..ooooooox...","....oooo....."];for(let m=0;m<28;m++)for(let g=0;g<20;g++){let S=Math.min(g,19-g,m,27-m),p=h[Math.floor((m-6)/1.5)]?.[g-3],f=S<2?2236733:S===2?6451878:p==="x"?7441350:p==="o"?11983615:m>=22&&m<=23&&g>5&&g<14?7441350:3687284;c.data.set([f>>16,f>>8&255,f&255,255],((964+m)*c.width+964+g)*4)}let d=e.children.map(m=>{let g=m.geometry.translate(...m.position.toArray()),S=g.attributes.position,p=[],f=[];for(let x=0;x<S.count;x++){let v=S.getX(x),M=S.getY(x),w=S.getZ(x),E=m.name.at(-1),R=m.name,y=R,_=0;R==="Head"?(y="Hair",_=1-fa(M,17,31)):R==="Fluke"?(R="Tail",y="Fluke",_=fa(v,13,23)):R==="Dress"?M>21.45?(R="Spine",y="Hips",_=1-fa(M,21.45,24.5)):(R="Skirt",y="Hem",_=fa(w,-1,5)*(1-fa(M,15,21.45))):R.startsWith("Arm_")?(y="Elbow_"+E,_=+(x>=28*(i?1:4))):(y="Foot_"+E,_=+(x>=28*(i?1:3)),!t&&M<-.45&&g.attributes.normal.getY(x)<-.95&&g.attributes.uv.setXY(x,(974+(Math.abs(v)-3.135)*3.54)/c.width,(978-(w-.86)*3.42)/c.height),x<28&&(_=1-fa(M,2.55,5.3))),p.push(o[R],o[y],0,0),f.push(1-_,_,0,0)}return g.setAttribute("skinIndex",new Lr(p,4)),g.setAttribute("skinWeight",new ie(f,4)),g}),u=new $a(rr(d),e.children[0].material);return u.name="Xihe",u.frustumCulled=!1,n.add(u),n.updateMatrixWorld(!0),u.bind(new Ka(r)),o1(n,e),n.animations=p1(r),n}function m1(){let i=[];function o(l,c,h,d,u,m,g,S=0,p=0){let f=new me(d,u,m).rotateZ(S).rotateY(p).translate(l,c,h),x=new Kt(g),v=[];for(let M=0;M<f.attributes.position.count;M++)v.push(x.r,x.g,x.b);f.setAttribute("color",new ie(v,3)),i.push(f)}for(let[l,c,h,d]of[[-4.05,11,5.7,16773070],[-2.95,14,7.6,16773070],[-1.85,15.7,9.1,16773070],[-.75,16.4,9.3,8888011],[.35,16.2,9.4,8888011],[1.45,15.4,9,8888011],[2.55,14,8.5,8888011],[3.65,12,7.6,8888011],[4.75,9.3,6.2,8888011],[5.85,5.5,4,10467037]])o(-1,l,0,c-2,1.1,h,d),o(-1,l,0,c,1.099,h-2,d);for(let l of[-1,1])o(-1+l*3.45,.38,4.79,1.03,1.33,.38,3622773),o(-1+l*3.45-.16,.72,5.03,.38,.39,.11,16776172),o(-1+l*4.31,-.75,4.71,1.67,.63,.3,16756144),o(-1+l*.45,-.45,4.82,1,.34,.25,3622773,l*.38),o(-1+l*6.35,-1.92,4.17,3.35,1.55,1.6,7375032,-l*.47),o(-1+l*7.55,-2.57,4.26,1.65,1.2,1.4,8888011,-l*.47);for(let[l,c,h,d,u,m]of[[7.2,-.45,4.6,3.4,4,.08],[9.5,.14,3.35,3,3,.46],[10.8,1.6,2.4,3,2.55,.08],[9.3,3.4,4.3,2.15,2.3,-.69],[8.3,4.22,2.65,1.7,2,-.44],[12.36,3.55,4.55,2.18,2.36,.65],[13.74,4.35,2.16,1.72,2,.4]])o(l,c,0,h,d,u,8888011,m);o(-1,6.94,0,.84,1.6,1,16773070);for(let l of[-1,1])o(-1+l*1.13,7.75,0,2.55,1.1,1,16773070,l*.55);o(3.18,2.99,4.16,2.44,.63,.49,16773070),o(3.18,2.99,4.17,.66,2.4,.5,16773070),o(3.18,2.99,4.18,1.36,1.38,.52,16773070),o(-3.45,4.74,3.16,1.73,.46,.28,12374246);let a=new Vt(rr(i),new de({vertexColors:!0,roughness:.98}));return a.name="WhalePlush",a.castShadow=!0,a.receiveShadow=!0,a}var Kr=[],cM=[2325888,12934258,15112269,6846896,4298369,7754138,11817529,3233410,14126233];for(let i=0;i<3;i++)for(let t of[-1,1])if(!(!i&&t<0))for(let e=0;e<9;e++){let n=Kr.length,s=t*20.5+(e-4)*3.95,r=4.65+17*i;Kr.push({id:n,row:i,x:s,y:r,color:cM[(e*5+i*2+(t+1)*2)%9],world:[380+1.48*s,r*1.28+5.26*1.46,31.8]})}var{PI:Fs,sin:Fc,cos:lM}=Math,{smootherstep:qn,lerp:g1}=kt,ss=(...i)=>new X(...i),Qr=2.65,to=8.6,Hd=8.25,hM=Fs/2,fM=.32;function uM(){let i=new ee,t=new ee;i.add(t),i.userData.action="read";let e=1602429,n=16764016,s=16772553;function r(h,d,u,m,g,S,p,f){let x=new Vt(new me(g,S,p),new de({color:f}));return x.position.set(d,u,m),h.add(x),x}let o=[];for(let h of[-1,1]){let d=new ee;t.add(d),o.push(d),r(d,4.1*h,0,.27,7.85,10,.5,s),r(d,Hd*h/2,0,.66,Hd,10.52,.28,e);for(let u of[-4.51,4.51])r(d,4.1*h,u,.82,7,.14,.055,n);for(let u of[.65,7.55])r(d,u*h,0,.82,.13,9,.055,n);if(h===-1){for(let u=-2;u<=2;u++)r(d,-4.1,u*.61,.84,(3-Math.abs(u))*.88,.65,.06,n);r(d,-4.1,-2.55,.84,3.55,.3,.06,s)}else r(d,4.1,0,.84,1.1,1.1,.05,n).rotation.z=Fs/4;for(let u=0;u<7;u++)r(d,h*3.85,3.45-u*1.05,-.003,u===6?3.25:5.8,.17,.036,10649186)}r(t,0,0,.47,1.68,10.52,.89,e);for(let h of[-4.1,-3.53,2.8,4.1])r(t,0,h,.5,1.73,.29,.9,n);let a=new ee;t.add(a),r(a,4,0,0,7.83,9.98,.07,16775132);for(let h=0;h<6;h++)r(a,3.85,3.45-h*1.1,0,5.45,.16,.09,9599333);function l(h,d){let u=g1(hM,fM,h);t.position.z=Hd*Fc(u)/2,o[0].rotation.y=-u,o[1].rotation.y=u,a.visible=d>0&&d<1,a.rotation.y=g1(Fs-u,u,d),a.position.z=-.1}let c=[];return i.traverse(h=>{h.isMesh&&h.material.color.getHex()===e&&c.push(h.material)}),{book:i,fold:l,tint(h){c.forEach(d=>d.color.setHex(h))}}}var x1=(i,t)=>new Ne().setFromUnitVectors(i.normalize(),t.normalize());function cr(i,t,e,n){let s=t==="L"?1:-1,r="Arm_"+t,o="Elbow_"+t,a=ss(s*7.35,28.62,.14),l=ss(s*2.07,-5.45,.94),c=ss(s*2.87,-6.07,1.67),h=l.length(),d=c.length(),u=e.clone().sub(a),m=Math.min(u.length(),h+d-.01),g=u.normalize(),S=ss(s*.88,-1,.05);S.addScaledVector(g,-S.dot(g)).normalize();let p=(h*h-d*d+m*m)/(2*m),f=g.clone().multiplyScalar(p).addScaledVector(S,Math.sqrt(Math.max(0,h*h-p*p))),x=g.multiplyScalar(m).sub(f),v=x1(l,f),M=v.clone().invert().multiply(x1(c,x));i.q[r].slerp(v,n),i.q[o].slerp(M,n)}function _1(i,t,e,n=[]){let{book:s,fold:r,tint:o}=uM(),a=null,l=ss();function c(){let f=Math.floor(Math.random()*(Kr.length-+(a!==null)));return a=Kr[f+ +(a!==null&&f>=a.id)],l.fromArray(a.world),o(a.color),document.documentElement.dataset.volume=String(a.id),a}s.scale.setScalar(e),i.add(s);let{Spine:h,Head:d}=t,u={q:{}},m=[];for(let f of["Arm_L","Arm_R","Elbow_L","Elbow_R","Head"]){let x=t[f].quaternion;u.q[f]=x,m.push([x,x.clone()])}let g=!1;function S(){if(g)for(let[f,x]of m)f.copy(x);g=!1}function p(f,x){let v=f==="pull"||f==="replace",M=f==="pages",w=v?x:f==="carry"||M?1:0,E=qn(w,.24,.58),R=qn(w,.57,.98),y=M?qn(x,.095,.225)*(1-qn(x,.805,.94)):0,_=M?qn(x,.42,.57):0;if(r(y,_),s.visible=w>0,a&&n[a.id]&&(n[a.id].visible=!s.visible),s.position.copy(l),s.position.z+=E*15,s.quaternion.identity(),!w){s.position.set(0,0,0);return}for(let[$,st]of m)st.copy($);g=!0;let T=$=>h.localToWorld($.sub(ss(0,21.23,0))),b=$=>h.worldToLocal($).add(ss(0,21.23,0)),I=M?qn(x,0,.11)*(1-qn(x,.935,1)):0,D=.075+.545*y,A=ss(0,23.25+1*I,12.89+.02*I+1.49*y);s.position.lerp(T(A.clone()),R);let N=h.getWorldQuaternion(new Ne);N.multiply(new Ne().setFromEuler(new tn(D,Fs/2*(1-y),0,"XYZ"))),s.quaternion.slerp(N,R),s.updateMatrixWorld(!0);let z=b(s.localToWorld(ss(.1,a.row===0?4:a.row===2?-3:0,4.9))),H=Fc(Fs*_);for(let $ of["L","R"]){let st=$==="L"?1:-1,ct=ss(st*(6.5+4.04*y),22.45+1.6*y,10.84+.31*y+1.52*Fc(Fs*y)**4);$==="R"&&H>0&&(ct.x+=H*1.26,ct.y+=H*2,ct.z+=H*.4),st>0?ct.x+=Fc(Fs*y)*(13*y-7.05):ct.x-=.66*Fc(Fs*qn(y,0,.2));let pt=$==="L";cr(u,$,pt?z.clone().lerp(ct,qn(w,.78,.98)):ct,pt?qn(w,.015,.235):qn(w,.65,.96))}let q=M?qn(x,0,.16)*(1-qn(x,.87,1)):0,L=new Ne().setFromEuler(new tn(.22*q+.025*H+(1-a.row)*.24*(1-R),.08*q*lM(x*Fs*4)-.21*(1-R),0));d.quaternion.slerp(L,qn(w,0,.23)*(1-.75*R*(1-q)))}return{book:s,restore:S,update:p,choose:c,get row(){return a?.row}}}var hi=kt.smootherstep,lr=kt.lerp,dM=[[294,443,0,54],[462,505,0,67],[305,444,71,214],[389,466,166,238],[496,562,0,85],[545,826,0,123],[809,956,0,88],[575,635,163,225],[615,760,150,237],[638,862,213,287],[290,322,184,226]],Wd=(i,t)=>i>=321&&i<=927&&t>=30&&t<=258&&!dM.some(([e,n,s,r])=>i>=e&&i<=n&&t>=s&&t<=r),y1=[];for(let i=322;i<927;i+=5)for(let t=30;t<259;t+=5)Wd(i,t)&&y1.push([i,t]);var If=([i,t],[e,n])=>Math.hypot(e-i,n-t),pM=[[336,218],[380,247],[478,247],[459,130],[449,68],[329,65],[475,96],[456,69],[530,116],[556,124],[562,200],[606,235],[630,233],[770,208],[777,111],[876,207],[895,128],[600,133]];function mM(i,t){let e=Math.ceil(If(i,t));for(let n=1;n<=e;n++)if(!Wd(lr(i[0],t[0],n/e),lr(i[1],t[1],n/e)))return!1;return!0}function Pf(i,t){Wd(...t)||(t=y1.reduce((r,o)=>If(r,t)<If(o,t)?r:o));let e=new Set([i,...pM,t]),n=new Map,s=new Map([[i,0]]);for(;e.size;){let r=[...e].sort((o,a)=>(s.get(o)??1/0)-(s.get(a)??1/0))[0];if(!s.has(r))break;if(r===t){let o=[];for(let a=t;a!==i;a=n.get(a))o.unshift(a);return o}e.delete(r);for(let o of e){let a=s.get(r)+If(r,o);a<(s.get(o)??1/0)&&mM(r,o)&&(s.set(o,a),n.set(o,r))}}return[]}var Ef={sofa:{from:[670,133],at:[681,34,74],angle:.04},cushion:{from:[555,197],at:[616,14,197],angle:Math.PI/2},read:{from:[382,238],at:[385,41,180],angle:.55}},Cf={hug:"sofa",tea:"cushion",read:"read",sofa:"sofa",cushion:"cushion",tv:"sofa"},Rf={walk:"\u5728\u5BA2\u5385\u6563\u6B65",wave:"\u5411\u4F60\u6325\u4E86\u6325\u624B",sofa:"\u5728\u6C99\u53D1\u4E0A\u6B47\u4E00\u4F1A\u513F",cushion:"\u5750\u5728\u8336\u51E0\u65C1",hug:"\u62B1\u62B1\u5C0F\u9CB8\u9C7C",tea:"\u6367\u8D77\u676F\u5B50\u559D\u53E3\u70ED\u8336",read:"\u7FFB\u5F00\u6D77\u8FB9\u7684\u6545\u4E8B\u4E66",tv:"\u5750\u4E0B\u770B\u6D77\u8FB9\u7684\u665A\u971E",stand:"\u8D77\u8EAB\u8D70\u52A8"};function v1(i,t=[]){let e=an(!1),n=1.46;e.scale.setScalar(n),i.add(e),e.userData.action="wave";let s=new sn(e),r={};for(let L of e.animations){r[L.name]=s.clipAction(L);let $=r[L.name];$.play(),$.paused=!0,$.weight=0}let o={};e.traverse(L=>{L.name&&(o[L.name]=L)});for(let L of e.children)L.isMesh&&L.name!=="Xihe"&&(L.visible=!1);let a=[];function l(L,$,st){let ct=L==="Whale"?m1():o[L].clone();ct.visible=!0,ct.userData.action=$,ct.scale.setScalar(n),i.add(ct),a.push({mesh:ct,name:L,action:$,pos:new X(...st)})}l("Whale","hug",[711,38.5,82]),l("Tea","tea",[645,33.65,197]);let c=_1(i,o,n,t),h=c.book,d="",u,m;function g(L,$,st,ct){if(y=Pf([f.x,f.z],$),!y.length){T="\u4E66\u67B6\u524D\u7684\u8DEF\u88AB\u6321\u4F4F\u4E86",d="",A();return}d=L,b=st,T=ct,D("move","Walk")}let S=[o.Hips.position,o.Spine.position,...["Leg_L","Leg_R","Foot_L","Foot_R","Hem","Tail","Hair","Arm_L","Arm_R","Elbow_L","Elbow_R","Spine"].map(L=>o[L].quaternion)].map(L=>[L,L.clone()]),p=!1,f=new X(517,1.1,165),x=.26,v="still",M="Idle",w=0,E="",R="",y=[],_=null,T="",b=.26,I=(L,$)=>L>557&&L<810&&$>50&&$<235?1.75:.78;function D(L,$){v=L,w=0,M=$,document.documentElement.dataset.phase=L}function A(){if(D("still",E?"Seated":"Idle"),R="",_){let L=_;_=null,z(...L)}}function N(){let L={wave:"Wave",tea:"TeaTime",hug:"Cuddle",read:"Seated"}[R];T=Rf[R],R==="read"&&(d="pages"),L?D("busy",L):A()}function z(L,$){if(d){L!=="read"&&(_=[L,$]);return}if(["rise","sit","busy"].includes(v)){_=[L,$];return}if(E){if(E===Cf[L]&&["tea","hug","tv"].includes(L)){R=L,N();return}_=L===E||L==="stand"?null:[L,$],T="\u963F\u6C50\u7AD9\u8D77\u6765\u5566",D("rise","StandUp");return}if(R=L,L==="stand"){T="",A();return}if(L==="wave"){b=$,D("turn","Idle");return}if(L==="read"){let ct=c.choose(),pt=Math.min(453,ct.world[0]+10);return u=[pt,62],m=[pt,65],g("fetch",u,-Math.PI,"\u53BB\u4E66\u67B6\u627E\u4E00\u672C\u6545\u4E8B\u4E66")}let st=Ef[Cf[L]];if(y=Pf([f.x,f.z],st?.from||$),!y.length){T="\u6362\u4E2A\u5730\u65B9\u8D70\u8D70\u5427",A();return}b=st?.angle??.26,T=L==="walk"?Rf.walk:"\u8D70\u8FC7\u53BB \xB7 "+Rf[L],D("move","Walk")}function H(L,$){let st=Math.atan2(Math.sin(L-x),Math.cos(L-x));return x+=kt.clamp(st,-$*6.4,$*6.4),Math.abs(st)}function q(L){if(w+=L,v==="move"){let[Z,tt]=y[0],it=Math.hypot(Z-f.x,tt-f.z),V=H(Math.atan2(Z-f.x,tt-f.z),L),G=L*83*Math.max(.08,1-V/2.6);it<G+.02?(f.x=Z,f.z=tt,y.shift(),y.length||D("turn","Idle")):(f.x+=(Z-f.x)*G/it,f.z+=(tt-f.z)*G/it),f.y=I(f.x,f.z)}else if(v==="turn"&&H(b,L)<.06)d==="fetch"||d==="return"?(d=d==="fetch"?"pull":"replace",T=d==="pull"?"\u4ECE\u4E66\u67B6\u4E0A\u62BD\u51FA\u6545\u4E8B\u4E66":"\u628A\u6545\u4E8B\u4E66\u653E\u56DE\u539F\u4F4D",D(d,"Idle")):Cf[R]?(E=Cf[R],D("sit","SitDown")):N();else if(v==="pull"||v==="replace"){let Z=v==="pull",tt=Z?w/Qr:1-w/Qr;f.z=lr(u[1],m[1],hi(tt,.54,.98)),x=lr(-Math.PI,-1.42,hi(tt,.58,.99)),w>=Qr&&(Z?g("chair",Ef.read.from,Ef.read.angle,"\u6367\u7740\u4E66\u53BB\u9605\u8BFB\u6905"):_?(d="",A()):(d="",T="\u6545\u4E8B\u4E66\u653E\u597D\u5566",A()))}else if(v==="sit"||v==="rise"){let Z=v==="sit",tt=Ef[E],it=Math.min(w/1.1,1),V=hi(Z?it:1-it,0,1);f.set(lr(tt.from[0],tt.at[0],V),lr(I(...tt.from),tt.at[1],hi(V,0,.36))+12*Math.sin(V*Math.PI),lr(tt.from[1],tt.at[2],V)),it>=1&&(Z?N():(E="",d==="closed"?g("return",m,-1.42,"\u628A\u4E66\u9001\u56DE\u4E66\u67B6"):(T="",A())))}else if(d==="pages"){let Z=w/to;_&&(Z>.24&&Z<.4||Z>.58&&Z<.8)&&(w=to*.8),w>=to?(d="closed",T="\u8BFB\u5B8C\u5566\uFF0C\u53BB\u8FD8\u4E66",D("rise","StandUp")):w>to*.8?T="\u5408\u4E0A\u6545\u4E8B\u4E66":w>to*.4&&(T="\u7FFB\u5230\u4E0B\u4E00\u9875")}else v==="busy"&&w>=r[M].getClip().duration&&(T=E?Rf[E]:" ",A());let $=r[M].getClip().duration,st=w*(M==="Walk"?2.6:1)%$/$;for(let[Z,tt]of Object.entries(r))tt.weight=lr(tt.weight,+(Z===M),L&&v!=="rise"?1-Math.exp(-L*24):1),Z===M&&(tt.time=st*$);if(c.restore(),p)for(let[Z,tt]of S)Z.copy(tt);p=!1,s.update(0);let ct=v==="busy"&&E,pt=Math.min(st,1-st),Ct=hi(pt,0,.095)*(1-hi(pt,.095,.23)),Tt=hi(pt,.092,.23),at=d==="pull"||d==="replace";if(E||at||v==="move"||v==="turn"){for(let[Z,tt]of S)tt.copy(Z);p=!0,E||o.Tail.rotateX(1.12)}if(E){let Z=v==="sit"?hi(w/1.1,0,.55):v==="rise"?1-hi(w/1.1,.45,1):1;E!=="cushion"?(o.Tail.rotation.x+=.65*(E==="sofa"?Math.min(1,Z*4):Z),o.Hair.rotation.x-=.09*Z):o.Tail.rotation.x+=.24*Z}if(ct&&R!=="read"||E&&v==="still"){o.Hips.position.y=2.46,o.Hips.position.z=0,R==="tea"?(o.Spine.position.z+=3.35*Ct,o.Spine.rotateX(.28*Ct)):R==="hug"&&(o.Spine.rotateY(.79*Ct),o.Spine.rotateZ(-.19*Ct));for(let Z of["L","R"])o["Leg_"+Z].rotation.set(-Math.PI/2,0,0);o.Hem.rotation.x=-.47}if(at){let Z=d==="pull"?w/Qr:1-w/Qr,tt=hi(Z,.54,.98),it=hi(Z,0,.22)*(1-hi(Z,.48,.83)),V=c.row===0?it:0,G=1.17*V;o.Hips.position.y-=7.856*(1-Math.cos(G)),o.Hips.position.z-=2.8*V,o.Hem.rotation.x-=.4*V,o.Spine.rotateX(.21*V),o.Tail.rotateX(.46*V),c.row===2&&(o.Spine.position.y+=1.1*it);for(let[j,et]of[["L",0],["R",.095]]){let Q=hi(Z,.54+et,.885+et);o["Leg_"+j].rotation.z=(Q-tt)*1.08,o["Leg_"+j].rotation.x=-G-.18*Math.sin(Math.PI*Q),o["Foot_"+j].rotation.x+=G}}e.position.copy(f),e.rotation.y=x,e.updateMatrixWorld(!0);for(let{name:Z,mesh:tt,action:it,pos:V}of a){let G=ct&&R===it?Tt:0,j=o[Z],et=j.getWorldPosition(new X);if(et.y-=n*(10.405787-o.Hips.position.y),tt.position.copy(V).lerp(et,G),tt.position.y+=(it==="tea"?3:5)*Math.sin(G*Math.PI),tt.quaternion.identity().slerp(j.getWorldQuaternion(new Ne),G),ct&&it===R&&Ct>0){let Q={q:{}};for(let U of["L","R"]){let mt=U==="L"?1:-1,yt=new X(mt*(it==="tea"?4.35:7.4),0,it==="tea"?-.45:3.6);tt.localToWorld(yt),o.Spine.worldToLocal(yt).add(new X(0,21.23,0)),yt.z-=o["Arm_"+U].position.z-.14;for(let wt of["Arm_","Elbow_"])Q.q[wt+U]=o[wt+U].quaternion;cr(Q,U,yt,Ct)}}}let xt=d==="pages"?w/to:d==="pull"||d==="replace"?w/Qr:st,ot=["chair","closed","return"].includes(d);c.update(ot?"carry":d,d==="replace"?1-xt:xt),e.updateMatrixWorld(!0),document.documentElement.dataset.stage=d;let O=(R==="hug"||R==="wave")&&v==="busy"&&st>.25&&st<.8?"happy":R==="tea"&&ct&&st>.44&&st<.64||w%5.1>4.99?"blink":"calm";e.userData.mood!==O&&(e.expression(O),e.userData.mood=O),document.documentElement.dataset.progress=xt.toFixed(3),document.documentElement.dataset.seat=E,document.documentElement.dataset.act=R}return D("still","Idle"),q(0),{enter(L,$,st){f.set(L,1.1,$),x=st,T="",y=[],_=null,d="",A()},go:z,update:q,fish:e,props:a.map(L=>L.mesh),book:h,pos:f,status:()=>T.trim()||"\u70B9\u5730\u9762\u8D70\u52A8 \xB7 \u70B9\u5BB6\u5177\u4E92\u52A8 \xB7 \u62D6\u52A8\u65CB\u8F6C",get seat(){return E},get active(){return v!=="still"}}}var gM=[[0,1,2,[[233,236],[288,236],[336,236]]],[0,2,3,[[142,236],[142,288],[142,343]]],[1,3,4,[[435,240],[435,288],[435,342]]],[1,4,-1,[[552,242],[552,288],[552,344]]],[3,4,5,[[426,378],[480,388],[536,388]]],[4,5,6,[[558,347],[624,347],[693,347]]],[1,6,1,[[914,166],[960,166],[995,166],[995,196],[1018,212]]]];function M1(i,t,e,n){let s=[{room:i,edges:[]}],r=new Set([i]);for(let{room:o,edges:a}of s){if(o===t){let d=function(m){let g=l.at(-1);Math.hypot(g[0]-m[0],g[1]-m[1])>.01&&l.push(m)},u=function(m,g){let S=l.at(-1);if(m===0&&S[1]<174&&S[0]>193&&g[0]<180&&d([207,190]),m===1){let p=Pf(S,g);if(!p.length&&Math.hypot(S[0]-g[0],S[1]-g[1])>1)throw Error("No living room path");for(let f of p)d(f)}else m===3&&Math.min(S[0],g[0])<320&&Math.max(S[0],g[0])>320&&Math.max(S[1],g[1])>382&&d([297,365]),d(g)},l=[e],c=[],h=[i];for(let[m,g,S,p]of a)u(m,p[0]),S>=0&&c.push({door:S,at:p.find(f=>f[0]===288||f[0]===480||f[0]===624||f[0]===960||f[1]===288)}),p.slice(1).forEach(d),h.push(g);return n&&u(t,n),{points:l,doors:c,rooms:h}}for(let[l,c,h,d]of gM){if(o!==l&&o!==c)continue;let u=o===l?c:l;r.has(u)||(r.add(u),s.push({room:u,edges:[...a,[o,u,h,o===l?d:[...d].reverse()]]}))}}throw Error("Unconnected rooms")}var{clamp:Oc,smoothstep:ua}=kt,S1=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i));function b1(i,t){let e=an(!1),n=new sn(e);for(let y of e.children)y.isMesh&&y.name!=="Xihe"&&(y.visible=!1);e.getObjectByName("SleepFace").visible=!1,e.scale.setScalar(1.46);let s=n.clipAction(e.animations.find(y=>y.name==="Walk")).play(),r=n.clipAction(e.animations.find(y=>y.name==="Idle")).play(),o=new Vt(new we(74,39),new he({map:t,transparent:!0,depthWrite:!1,color:4731209,opacity:.42}));o.rotation.x=-Math.PI/2,e.visible=o.visible=!1,i.add(e,o);let a=y=>y.getWorldPosition(new X),l=y=>{let _=y.getWorldDirection(new X);return Math.atan2(_.x,_.z)},c=null,h=0,d=0,u=0,m=0,g=!1,S=aa(e),p=3,f=1/0,x=0;function v(y){p=y,S(y)}let M=e.position;function w(y,_,T,b,I=!1){let D=a(T),A=a(b);if(c=M1(y,_,[D.x,D.z],I?null:[A.x,A.z]),I){let[N,z]=c.points.at(-1),[H,q]=c.points.at(-2);A.set(N,[1.77,1.1,1.6,1,3.2,3][_],z),c.heading=Math.atan2(N-H,z-q)}c.end=_,c.final=A,c.initial=D,M.copy(D),e.rotation.y=l(T),u=c.heading??l(b),h=1,m=d=0,g=!1,c.lengths=[0],c.points.forEach(([N,z],H,q)=>{H&&c.lengths.push(c.lengths[H-1]+Math.hypot(N-q[H-1][0],z-q[H-1][1]))}),c.total=c.lengths.at(-1);for(let N of c.doors)N.distance=c.lengths[c.points.indexOf(N.at)];if(v(y===6?0:3),x=0,f=1/0,y===6||_===6){let N=c.points.findIndex(([z,H])=>z===995&&H===166);N>=0&&(f=c.lengths[N])}e.visible=o.visible=!0,E(0)}function E(y){if(!c)return;let{points:_,lengths:T,total:b,initial:I,final:D}=c;if(d===f){x=Math.min(1,x+y/2.4);let q=Math.sin(Math.PI*(x*2%1))**2,L=x<.5?"L":"R";e.rotation.y+=Oc(S1(e.rotation.y,.88),-y*6,y*6),s.weight=0,r.weight=1,n.update(y),e.getObjectByName("Spine").rotation.x=.28*q;for(let $ of["L","R"]){let st=$===L?q:0;e.getObjectByName("Leg_"+$).rotation.x=-.54*st,e.getObjectByName("Arm_"+$).rotation.x=-.94*st}v((c.end===6?3:0)^(x<.25?0:x<.75?1:3)),x===1&&(f=1/0);return}let A=_[h],N=u;A&&(N=Math.atan2(A[0]-M.x,A[1]-M.z));let z=S1(e.rotation.y,N);e.rotation.y+=Oc(z,-y*7,y*7);let H=A?Math.min(112,Math.sqrt((Math.min(b,f)-d)*950))*Oc(1.48-Math.abs(z)*.54,.08,1):0;if(m+=Oc(H-m,-y*690,y*470),A){for(d=Math.min(f,b,d+y*m),d===f&&(m=0);h<_.length&&d>=T[h]-.005;)h++;if(h===_.length)d=b,M.copy(D);else{let[q,L]=_[h-1],[$,st]=_[h],ct=(d-T[h-1])/(T[h]-T[h-1]);M.set(q+($-q)*ct,1.1,L+(st-L)*ct),M.x>950&&(M.y+=Hn.deck*ua(M.x,950,969)),M.x>625&&M.z>291&&(M.y=3),M.x>529&&M.x<580&&M.z>378&&(M.y=3.4),M.x>550&&M.x<811&&M.z<236&&(M.y=1.8);for(let pt of c.doors)M.y=Math.max(M.y,3.1-2*ua(Math.abs(d-pt.distance),8,20));M.y=kt.lerp(I.y,M.y,ua(d,0,18)),M.y=kt.lerp(D.y,M.y,ua(b-d,0,18))}}else Math.abs(z)<.04&&m<3&&(g=!0);s.weight=Oc(m/75,0,1),s.timeScale=m/32,r.weight=1-s.weight,n.update(y),o.position.set(M.x,M.y-.59,M.z)}function R(y){let _=c?.doors.find(D=>D.door===y);if(!_)return 0;let T=Math.min(118,_.distance),b=Math.min(134,c.total-_.distance),I=d-_.distance;return I<0?ua(I,-T,-Math.min(56,T*.63)):1-ua(I,Math.min(78,b*.67),b)}return{resync(){S(p)},get shoeMask(){return p},get shoeProgress(){return x},get changing(){return!!c&&d===f},fish:e,begin:w,update:E,door:R,point:M,get route(){return c},get done(){return g},get percent(){return Math.round(100*d/(c?.total||1))},finish(){v(c.end===6?0:3),e.visible=o.visible=!1,c=null}}}var _n={...Wm,porch:[58,212,1.06],swing:[248,151,.46],feed:[211,344,0],water:[106,293,-Math.PI/2],flowers:[98,497,-Math.PI/2],bench:[345,466,-1.83],snowman:[355,153,.345],pose:[328,307,1.18],aisle:[96,380],step:[115,218],fork:[192,217],east:[299,195],mid:[237,275],north:[162,303],rim:[345,358],corner:[307,283]},xM=[...Xm,"porch step","step fork","step water","step mid","fork swing","fork east","fork mid","fork north","water north","water aisle","aisle flowers","north feed","north mid","mid feed","swing east","swing mid","east snowman","east mid","east corner","mid corner","corner pose","corner rim","pose rim","rim bench"].map(i=>i.split(" ")),w1=([i,t],[e,n])=>Math.hypot(i-e,t-n);function T1(i,t){let e=[[0,[i]]],n=new Set;for(;e.length;){e.sort((a,l)=>a[0]-l[0]);let[s,r]=e.shift(),o=r.at(-1);if(!n.has(o)){if(o===t){let a=r.map(l=>_n[l]);return{keys:r,length:s,at(l){if(!s)return _n[t];let c=l*s;for(let h=1;h<a.length;h++){let d=a[h-1],u=a[h],m=w1(d,u);if(c<=m||h===a.length-1){let g=Math.min(1,c/m);return[d[0]+(u[0]-d[0])*g,d[1]+(u[1]-d[1])*g,Math.atan2(u[0]-d[0],u[1]-d[1])]}c-=m}}}}n.add(o);for(let[a,l]of xM){let c=a===o?l:l===o?a:null;c&&!n.has(c)&&e.push([s+w1(_n[o],_n[c]),[...r,c]])}}}throw Error("Missing garden route "+i+" -> "+t)}var{sin:oT,cos:aT}=Math,{lerp:cT,smootherstep:A1}=kt;function E1({sub:i,box:t,star:e}){i(38,12,246,0,()=>{t(0,2,0,24,4,24,3164277,1),t(0,15,0,19,25,19,5749201,1),t(0,27,0,21,4,21,16774620,1),t(0,29,0,16,1,16,3164277),i(10,15,0,Math.PI/2,()=>e(0,0,0,5,16367189))});let l=i(38,41,246,0,()=>{t(0,13,0,11,27,11,9101787,1),t(0,14,0,12,4,12,3164277),t(0,26,0,13,3,13,16774620),t(0,33,0,3,13,3,16367189),t(0,40,3,4,4,10,3164277,1),t(0,37,7,4,7,4,3164277,1)}),c=i(0,0,0,0,()=>{t(0,28,0,1.6,59,1.6,3164277),t(0,-2,0,3.2,12,3.2,16367189,1),t(0,-8,-2,3,3,6,3164277,1)}),h=i(0,0,0,0,()=>{for(let d=0;d<12;d++){let u=d*Math.PI/6;i(0,0,0,u,()=>{for(let m=0;m<6;m++){let g=4+m*8;t(0,-m*m*.57,g,2+g*.54,4,9,d%3===0?16774620:d%3===1?5749201:9101787,.6,0,!1,.135*m)}t(0,-17,45,25,4,4,3164277,1),t(0,-20,45,4,3,4,16367189,.6)})}t(0,2,0,12,4,12,3164277,1),t(0,6,0,5,6,5,16367189,1)});return function(u,m,g){l.visible=m<.49;let S=A1(m,0,.5);if(l.position.set(38+S*8,41+S*22,246-S*12),l.rotation.x=-.55*S,c.visible=h.visible=g&&m>=.49,!c.visible)return;let p=A1(m,.49,1);u.getObjectByName("Arm_L").rotation.set(-1.02,0,.32),u.getObjectByName("Elbow_L").rotation.x=-.8;let x=new X(14,36,15).applyAxisAngle(new X(0,1,0),u.rotation.y).add(u.position),v=u.position.clone().add(new X(0,112,0)),M=v.clone().sub(x);c.position.copy(x),c.scale.y=M.length()/57,c.quaternion.setFromUnitVectors(new X(0,1,0),M.normalize()),h.position.copy(v),h.scale.set(.12+.88*p,1.8-.8*p,.12+.88*p)}}var{sin:Oi,cos:Bc,PI:Lf}=Math,Df=4560487,Uf=8437602,Xd=11852389,Yn=14061910,Zn=9589561,rs=16774359,Nf=4300447,Ff=16746922,Of=16760784,hr=16761927,_M=7985132,da=.46;function C1({sub:i,box:t,star:e,shade:n,pot:s,fairy:r,vine:o,glow:a}){let l=[],c=[],h={},d=[],u=171,m=()=>(u=u*16807%2147483647)/2147483647,g=V=>V[Math.floor(m()*V.length)];function S(V,G,j,et,Q){for(let U=0;U<5;U++){let mt=U*2*Lf/5;t(V+Q*.64*Bc(mt),G,j+Q*.64*Oi(mt),Q,3,Q,et,.6)}t(V,G+2,j,Q*.8,3,Q*.8,hr)}function p(V,G){t(V,17,G,8,34,8,7964548),t(V,34,G,14,3,14,4609633),t(V,43,G,11,15,11,16768903,1,0,!0),t(V,52,G,19,4,19,3753044,1),t(V,56,G,11,4,11,5530225),t(V,60,G,4,4,4,hr),a(V,43,G,16756288,46)}for(let[V,G,j,et]of[[14,10,0,18],[gi-10,10,-Lf/2,21]])i(V,0,G,j,()=>{let Q=(j?556:gi-24)/et;for(let U=0;U<=et;U++)t(Q*U,17,0,8,34,8,rs,1),t(Q*U,35,0,10,4,10,3753044,1),U<et&&(t(Q*(U+.5),15,0,Q,30,6,15985881),t(Q*(U+.5),32,0,Q,5,10,4675943))});let{deck:f,edge:x,step:v,outer:M,center:w,width:E,depth:R}=Hn,y=(x+7)/2;t(y,(f-3)/2,w,x-8,f-3,138,Zn,.6);for(let V=0;V<10;V++)t(y,f-1.5,w-63+V*14,x-7,3,13.5,V%2?15644536:15051117,.5);t(x-1,f-2,w,2.5,4,140,Yn,.45),t((x+M)/2,(v-2)/2,w,M-x,v-2,138,Zn,.5),t((x+M)/2,v-1,w,M-x+1,2,140,15711362,.45),t(63,f+.45,174,26,.9,22,Nf,.35),t(63,f+1,174,24,.4,20,12053203);let _=[!1,!0].map(V=>[-1,1].map(G=>i(63+G*6,f+1.2,174,V?-.32:2.82,()=>{t(0,1,0,8,2,13,V?3178370:2436433,.6),t(0,2,0,8,.65,13,rs,.25),t(0,3.6,V?2.6:0,8,3.5,V?7:12,V?7396558:3752818,1),V||t(0,6,-2,8,3,7,2830421,.6),t(0,5.4,2,7,.6,1,rs),t(0,5.7,3,2,.7,2,hr)})));n(M,w,32,173,.38,.25);for(let[V,G]of[[108,211],[140,214],[172,211],[202,201],[228,184],[248,159],[106,238],[106,266],[106,294],[106,322],[106,350],[106,378],[106,406],[106,434],[106,462],[106,490],[138,303],[166,316],[191,335],[218,348]]){let j=g([11646639,14144711,13092282]),et=(m()-.5)*.28;l.push([V,G,et,24,21]),n(V,G,42,30,.35,.4),t(V,1,G,24,2,21,j,2,0,!1,0,et)}for(let V=0;V<125;V++){let G=17+294*m(),j=20+533*m();if(!(G<124||j<236||j>355&&G<300)){for(let et=-1;et<=1;et++)t(G+et*2,2,j,1.5,3+5*m(),2,g([Uf,Df,Xd]),0,-et*.36);V%3===0&&S(G,6,j,g([rs,Ff,hr]),3)}}p(108,145),p(146,262),p(296,345),p(55,557);let T=i(0,0,576,Lf/2,()=>{function V(et,Q,U,mt,yt){Cd(mt,(vt,B,C,P)=>t(et+vt,Q,U,B,C,yt/Math.cos(.15),P,0,0,!1,.15)),t(et,Q-yt*.5*Math.tan(.15)-2,U+yt/2,mt+1,6,3,5400171)}let G=576-w,j=R-8;t(G,151,10,E,8,6,Zn,1);for(let et of[-1,1]){let Q=G+et*(E/2-6);t(Q,126,11,6,47,6,Zn,1),t(Q,144,(R+6)/2,6,6,R-6,Yn,.7,0,!1,.15),t(Q,125,36,5,6,67,Yn,.6,0,!1,-.6)}t(G,139,R-4,E,6,6,Zn,.7),V(G,149,8+j/2,E,j),r(G-E/2+3,137,R-3,E-6,14);for(let[et,Q]of[[191,119]])t(et,145,20,Q,6,32,Zn,1),V(et,149,22,Q,37),r(et-Q/2,141,34,Q,12);for(let et of[72,488])t(et,103,13,63,4,15,Yn),s(et,105,15,10,rs,!0),o(et+3,106,21,11)}),b=410,I=58,D=61;n(b-7,I+12,189,163,.6,.5),t(b,42+D/2,I,18,84+D,18,Zn,1),t(b-3,11,I,25,22,23,Zn,1);let A=[],N=(V,G,j,et)=>{let Q=Math.hypot(V,j),U=G-58;i(b,58+D,I,Math.atan2(-j,V),()=>{t(Q/2,U/2,0,et,Math.hypot(Q,U)+4,et,Zn,.6,-Math.atan2(Q,U))})};for(let[V,G,j,et]of[[-53,110,-7,32],[28,120,-32,31],[47,105,13,28],[-26,129,-26,31],[-40,113,36,35],[13,121,45,34],[5,149,0,43],[-19,139,17,31]]){N(V,G,j,et*.29);for(let Q=0;Q<19;Q++){let U=Q*2.4,mt=Math.sqrt(Q/19),yt=b+V+et*mt*Oi(U),wt=I+j+et*mt*Bc(U)*.78,vt=G+D+17-22*mt*mt+m()*9,B=20+m()*10,C=17+m()*9,P=mt<.52?g([16762329,16766175,16757966]):g([Ff,Of,16754886,16750008]);t(yt,vt,wt,B,C,B*.87,P,1),A.push([yt,vt+C/2,wt,B])}}let z=i(0,0,0,0,()=>{for(let[V,G,j,et]of A)t(V,G+1,j,et,4,et*.87,16186879,1)});for(let V=0;V<54;V++)t(b-7+133*(m()-.5),.65,I+12+117*(m()-.5),4,1,3,Of);let H=Array.from({length:18},()=>i(0,0,0,0,()=>t(0,0,0,3,1,4,Of))),q;i(223,0,101,da,()=>{n(0,0,169,123,.48,.6);for(let V of[-1,1]){for(let G of[-1,1])t(V*56,67,G*21,8,144,9,Zn,.8,0,!1,-G*.31);t(V*56,31,0,10,7,77,Yn,1),t(V*56,126,0,13,17,15,Yn,1),t(V*56,128,9,8,8,3,hr,0,.785)}t(0,138,0,142,11,13,Yn,1);for(let V=-6;V<=6;V++)t(V*11,147,0,15,10,17,V%2?Uf:Df,1),S(V*11,153,1,V%2?rs:Ff,5);r(-60,148,11,120,12),h.swing={edge:i(0,0,0,0,()=>{for(let V=-6;V<=6;V++)t(V*11,157,0,16,6+Math.cos(V),17,16776447,1.5);for(let V of[-1,1])t(V*56,135,0,13,5,17,16776447,1)})},q=i(0,134,0,0,()=>{for(let V of[-1,1]){t(29*V,-47,0,3,96,3,16764027,.4);for(let G of[-7,-85])t(V*29,G,0,6,7,6,Nf,1)}t(0,-97,0,81,6,38,Yn,1),t(0,-92,0,68,5,36,Ff,2),t(0,-90,0,68,3,34,Of,1),h.swing.center=i(0,-86,0,0,()=>t(0,0,0,69,6,36,16252415,2))},"swing")},"swing");let L=[];i(44,0,425,0,()=>{t(0,2,0,66,5,216,8935484,2);for(let V of[-1,1]){for(let G=-8;G<=8;G++)t(33*V,4,12.8*G,7,8,12.4,G%2?11842728:13880765,1),t(26*V,7,12.8*G,9,8+m()*5,11,g([Df,Uf,Xd]));for(let G=-2;G<=2;G++)t(G*12,4,V*107,11,8,8,rs,1)}},"water");for(let V=0;V<3;V++)i(44,0,353+72*V,0,()=>{L.push(i(0,5,0,0,()=>{for(let G=-1;G<=1;G++)for(let j=-1;j<=1;j++){let et=17*G+m()*4-2,Q=22*j,U=13+10*m();t(et,U/2,Q,2,U,2,Df);for(let mt of[-1,1])t(et+4*mt,8,Q,10,4,5,mt>0?Uf:Xd,.4,mt*.6);d.push([44+et,5+U,353+72*V+Q]),S(et,U,Q,[16742289,rs,12165617][V],6)}}))},"water");i(59,0,293,0,()=>{for(let V of[-13,13])for(let G of[-9,9])t(V,12,G,5,24,5,Zn);t(0,24,0,35,5,29,Yn,1)},"water");let $=i(59,36,293,0,()=>{t(0,0,0,22,19,16,Nf,2),t(0,8,0,23,3,17,9758423,1),t(0,0,15,5,5,19,Nf,1,0,!1,-.44),t(0,4,24,9,7,4,hr,1);for(let V of[-1,1])t(10*V,11,0,3,10,3,Yn);t(0,16,0,22,3,3,Yn),e(0,0,9,5,rs)},"water"),st=Array.from({length:17},()=>i(0,0,0,0,()=>t(0,0,0,2,3,2,_M,.7,0,!0)));i(398,0,480,-1.83,()=>{h.bench={edge:i(0,0,0,0,()=>{t(0,73,-23,121,5,8,16186367,1);for(let V of[-1,1])t(V*53,50,1,10,5,48,16186367,1),t(V*48,33,0,25,6,45,16186367,1.5)}),center:i(0,33,0,0,()=>t(0,0,0,72,6,45,16186367,2))},n(0,0,154,72,.54,.6);for(let V of[-1,1]){for(let G of[-1,1])t(53*V,14,17*G,7,28,7,Zn,1);t(53*V,25,0,8,6,48,10772792,1),t(53*V,47,-22,6,47,6,Zn,.8,0,!1,-.105),t(53*V,37,14,5,17,5,Zn,.8),t(53*V,46,1,9,4,47,Yn,1)}for(let V=-2;V<=2;V++)t(0,29,V*9,120,4,8.4,V%2?15049573:Yn,.8);for(let V=0;V<3;V++)t(0,42+V*12,-21-V*1.3,120,10.5,4,V%2?Yn:15049573,.8,0,!1,-.105);for(let V of[-1,1])for(let G of[42,66])t(53*V,G,-18-(G-42)*.11,2.2,2.2,1,hr,.4)},"bench");let ct=qm({sub:i,b:t,shade:n,star:e,glow:a,lamp:p,bloom:S},l,c),pt=[];i(211,0,451,0,()=>{for(let V of[16741706,16759862,16549495])pt.push(i(0,8,0,0,()=>{t(0,0,0,9,5,19,rs,1),t(0,1,4,9.5,5,7,V,1),t(0,0,-11,5,4,6,V),t(0,0,-15,11,3,4,V);for(let G of[-1,1])t(G*4,2,7,2,2,2,2635352),t(5*G,0,0,5,2,4,V)},"feed"))},"feed");let Ct=Array.from({length:10},()=>i(0,0,0,0,()=>t(0,0,0,3,3,3,hr))),Tt=Array.from({length:8},()=>{let V=new Vt(new Fr(.91,1,24),new he({color:14023935,transparent:!0,depthWrite:!1}));return V.rotation.x=-Lf/2,$.parent.add(V),V}),at=i1({sub:i,box:t,shade:n,star:e}),xt=null,ot=Array.from({length:3},(V,G)=>i(211+(G-1)*10,4.6,405+G*4,0,()=>{for(let j=-1;j<=1;j++)t(j*4,0,3*Oi(G+j),3,1.8,3,16760930)},"feed")),O=[3,34,74].map((V,G)=>({u:V,dir:G===1?-1:1}));function Z(V,G,j){z.visible=G==="snow",H.forEach((Q,U)=>{let mt=(U*.397+V*.14)%1;Q.visible=G==="clear"||G==="cloud",Q.position.set(b-6+59*Oi(U*4)+11*Oi(9*mt),(112+D)*(1-mt)+2*mt,I+48*Bc(U*4)+19*mt),Q.rotation.set(V+U,3*mt,U+V)});let et=Math.max(0,Math.min(.15,V-(xt??V)));xt=V,pt.forEach((Q,U)=>{let mt=O[U],yt=mt.u,wt=1.65+.42*U;j>.1&&(mt.hungry=!0),mt.hungry?(mt.u+=kt.clamp(wt-mt.u,-et*6,et*6),mt.dir=1,!j&&Math.abs(mt.u-wt)<.05&&(mt.hungry=!1)):(mt.u+=et*mt.dir*(1.82+U*.26+.42*Oi(V*.9+U)),(mt.u>=85||mt.u<=1.7)&&(mt.dir=mt.u>=85?-1:1)),ot[U].visible=!!mt.hungry&&Math.abs(mt.u-wt)>.25;let vt=Math.floor(mt.u),B=mt.u-vt,C=.28*Oi(.57*V+U*2)+.11*(U-1),P=Ni(en[vt],C),W=Ni(en[vt+1],C),J=kt.lerp(P[0],W[0],B),F=kt.lerp(P[1],W[1],B),Y=mt.u===yt?mt.dir:Math.sign(mt.u-yt),lt=Math.atan2(Y*(W[0]-P[0]),Y*(W[1]-P[1]))+.14*Oi(5*V+U)-Q.rotation.y;Q.rotation.y+=Math.atan2(Oi(lt),Bc(lt))*(et?1-Math.exp(-et*7):1),Q.position.set(J-211,6+.42*Oi(V*2+U),F-451)}),Tt.forEach((Q,U)=>{let mt=(V*.88+U*.34)%1;Q.visible=G==="rain"||j>.2&&U<3,Q.position.set(211+Oi(13*U)*(j?22:45),9,451+(j?-40:0)+Bc(9*U)*(j?9:44)),Q.scale.setScalar(2+12*mt),Q.material.opacity=.78*(1-mt)})}let tt=e1({sub:i,box:t},l,c,h,T,d,$);return{umbrella:E1({sub:i,box:t,star:e}),surface:tt,snow:at,spare:_,cradle:q,trim:T,can:$,drops:st,plants:L,crumbs:Ct,nature:Z,streamUpdate:ct}}var{sin:Re,cos:eo,PI:Oe}=Math,{smootherstep:xe,lerp:no}=kt;function R1(i,t,e,n){let{room:s,umbrella:r,surface:o,snow:a,spare:l,cradle:c,trim:h,can:d,drops:u,plants:m,crumbs:g,nature:S,streamUpdate:p}=i.furnish(C1,960,0,0),f=an(!1),x=new sn(f),v={};s.add(f),f.scale.setScalar(1.46);for(let C of f.children)C.isMesh&&C.name!=="Xihe"&&(C.visible=!1);f.getObjectByName("SleepFace").visible=!1;for(let C of f.animations){let P=v[C.name]=x.clipAction(C);P.play(),P.weight=0,P.paused=!0}let M=new Vt(new we(70,40),new he({map:t,transparent:!0,depthWrite:!1,color:3687733,opacity:.44}));M.rotation.x=-Oe/2,s.add(M);let w="porch",E=null,R=!1,y=C=>C==="swing"||C==="bench",_=C=>y(C)&&e()==="rain",T=["gazebo","avenue","willows","bench","swing","water","feed","snowman"],b=new Vt(new Fr(10,14,32),new he({color:16769396,side:En,transparent:!0,opacity:.95,depthWrite:!1}));b.rotation.x=-Math.PI/2,s.add(b);let I=null;function D(C,P){if(I=[C,P],O==="walk"&&ot==="point"){_n.here=E.at(Z/j.walk),w="here",N("point");return}(O==="sit"||O==="rest"||O==="swing")&&(tt=!0),O==="idle"&&A()}function A(){if(!(!I||O!=="idle")&&!(w!=="porch"&&R!==(e()==="rain"))){if(e()==="rain"&&!R){ot="point",V("open");return}N("point")}}function N(C){ot=C,C==="point"?(E=Dd(_n[w],I),_n.point=E.end,I=null):w==="point"||w==="here"?E=Dd(_n[w],_n[C],!0):E=T1(w,C),j.walk=Math.max(.22,E.length/92),V("walk")}let z=null;function H(C){q()&&(z=C,V("coat"))}function q(){return O!=="idle"?!1:w!=="porch"?(N("porch"),!1):R?(V("close"),!1):!0}function L(C){w=C,ot="",tt=!1,it=!1,C!=="porch"&&!R&&e()==="rain"?N("porch"):V("idle")}function $(){O!=="idle"||!f.visible||(w!=="porch"&&R!==(e()==="rain")?N("porch"):w==="porch"&&R&&V("close"))}let st=n1(s,o),ct=()=>!["rain","snow"].includes(e()),pt=!1,Ct=0;function Tt(){return e()==="snow"?1:kt.clamp((Ct-Date.now())/9e4,0,1)}let at=e(),xt=!1,ot="",O="idle",Z=0,tt=!1,it=!1;function V(C){O=C,Z=0}function G(C){if(C==="light"){n(!0);return}if(C==="stop"){I=null,tt=!0;return}if(!(O!=="idle"||!T.includes(C)||_(C))&&!(w!=="porch"&&R!==(e()==="rain"))&&!(C==="snowman"&&(e()!=="snow"||pt))){if(j.swing=8,tt=!1,e()==="rain"&&!R){ot=C,V("open");return}N(C)}}let j={coat:1.9,open:1.55,close:1.4,brush:1.9,rest:8,roll:3.2,lift:2.2,decorate:3.1,pose:3.8,idle:1/0,walk:2.65,return:2.65,sit:1.1,swing:8,rise:1.1,feed:5.5,take:1,put:1,tend:6.6,retrace:2.6},et={brush:"sit",rest:"rise",roll:"lift",lift:"decorate",decorate:"pose",swing:"rise",take:"tend",tend:"retrace",retrace:"put"};function Q(){if(O==="coat"){z?.(),z=null,L("porch");return}if(O==="open"){R=!0,tt||e()!=="rain"?V("close"):N(ot);return}if(O==="close"){let C=!tt&&T.includes(ot)&&e()!=="rain";R=!1,C?N(ot):L("porch");return}if(O==="walk"){if(w=ot,E.retreat||e()==="rain"&&!R&&ot!=="porch"){L(w);return}if(ot==="porch"||_(ot)||ot==="snowman"&&e()!=="snow"){L(w);return}if(["point","gazebo","avenue","willows"].includes(ot)){L(ot);return}ot==="water"&&(it=ct(),xt=e()==="snow",j.tend=xt?9:6.6),V(o.needs(ot)?"brush":{bench:"sit",snowman:"roll",swing:"sit",water:"take",feed:"feed"}[ot]);return}if(O==="sit"){V(ot==="bench"?"rest":"swing");return}if(O==="decorate"&&(pt=e()==="snow"),O==="pose"){L("pose");return}if(O==="tend"&&!it){L("flowers");return}if(["rise","feed","put"].includes(O)){L(ot);return}V(et[O])}function U(C,P){Z+=C;let W=e();if(Tt()||(pt=!1,Ct=0),O==="rest"&&(tt||!R&&W==="rain")&&V("rise"),O==="feed"&&!R&&W==="rain"&&L("feed"),Z>=j[O]&&Q(),I&&A(),b.visible=O==="walk"&&ot==="point"&&f.visible,b.visible){let[St,It]=_n.point;b.position.set(St,Math.max(12,Fi(St,It)+1,mn(St,It)+4,Mf(St)+2),It),b.scale.setScalar(1+.14*Re(P*6))}let J=Z/j[O],F=xe(J,0,1),[Y,K,lt]=_n[w],ft=w==="porch"?Hn.deck+1:3,ht="Idle",Mt=0,bt=0,Ut=0,Pt=0,Wt=0,nt=0,Rt=0,At=0,Lt=O==="swing";if(O==="walk"){let[St,It,ce]=E.at(J);Y=St,K=It,ht=E.length?"Walk":"Idle",ft=K>=126&&K<=268?Mf(Y)+1:3;let bn=(ei,wi,Qf)=>ei+Qf*Math.atan2(Re(wi-ei),eo(wi-ei));lt=bn(bn(_n[w][2],ce,xe(J,0,.14)),_n[ot][2],xe(J,.82,1))}else if(O==="coat")ht="Cuddle",lt=1.06-1.5*Re(Oe*J),J>.5&&z&&(z(),z=null);else if(O==="open"||O==="close")lt=1.06-1.62*Re(Oe*J),ht="Cuddle",Pt=Re(Oe*J);else if(O==="brush"){let St=ot==="bench",It=Re(Oe*J);lt=St?1.31:da+Oe,Y=St?345+11*It:248-6*It,K=St?466+3*It:151-12*It,ft=1.1,lt+=(St?-1:1)*.6*Re(2*Oe*J),ht="Idle"}else if(O==="pose"){let St=xe(J,0,.38);Y=no(378,_n.pose[0],St)-17*Re(Oe*St),K=no(217,_n.pose[1],St),ft=2,lt=.345-1.12*xe(J,0,.08)+1.95*xe(J,.14,.41),ht=J<.38?"Walk":"Wave"}else if(ot==="snowman"){let St=O==="roll",It=O==="lift";Y=St?355+23*J:378,K=St?153+64*J:217,ft=2,lt=.345,It&&(lt+=1.38*(xe(J,0,.22)-xe(J,.35,.8))),ht=St?"Walk":It?"Cuddle":"Wave",Pt=It?xe(J,0,.6):0}else if(ot==="bench")bt=xe(O==="rest"?1:O==="sit"?J:1-J,0,1),ht=O==="rest"?"Seated":O==="sit"?"SitDown":"StandUp",Y=345+42*bt,K=466+11*bt,ft=1.1+30*bt+8*Re(Oe*bt),lt=-1.83;else if(O==="sit"||Lt||O==="rise"){let St=Lt?1:O==="sit"?J:1-J;bt=xe(St,0,1),lt=da,ht=Lt?"Seated":O==="sit"?"SitDown":"StandUp",Lt&&(tt&&(j.swing=Math.min(j.swing,Z+1.05)),Mt=.51*Re(Oe*Z)*xe(Z,0,1.35)*xe(j.swing-Z,0,1));let It=56*(1-bt)+bt*(15*eo(Mt)-88.5*Re(Mt));Y=223+Re(da)*It,K=101+eo(da)*It,ft=1.1*(1-bt)+bt*(134-88.5*eo(Mt)-15*Re(Mt))+14*Re(Oe*bt)}else if(O==="feed")Y=211,K=344,ft=3,lt=0,ht="Wave",Ut=xe(J,0,.32)*(1-xe(J,.8,1));else if(ot==="water"){Y=106,ft=3,lt=-Oe/2,nt=Math.min(2,Math.floor(3*J));let St=3*J%1;if(K=O==="tend"?293+26*xe(J*3,0,.52)+72*xe(J*3,1,1.52)+72*xe(J*3,2,2.52):O==="retrace"?463-170*J:293,Pt=O==="take"?F:O==="put"?1-F:1,O==="retrace"&&(lt=-Oe/2+.87*(1-xe(J,0,.18))-Oe/2*Re(Oe*J)**.42),O==="tend"&&(Wt=xe(St,.5,.68)*(1-xe(St,.82,1)),lt+=.87*xe(J,0,.25)+.49*(St<.5?Re(2*Oe*St):0)),!it&&O==="tend"){K=293+60*xe(J*3,0,.45)+72*xe(J*3,1,1.45)+72*xe(J*3,2,2.45);let ce=xe(St,.32,.52)*(1-xe(St,.78,.99));Rt=W==="snow"?ce:0,At=2*xe(St,.48,.79)-1,Y=106-8*xe(J,0,.23)-10*ce,lt=-Oe/2+.45*At*Rt}ht=O==="retrace"||O==="tend"&&St<.5?"Walk":it?"Cuddle":"Idle"}for(let[St,It]of Object.entries(v)){It.weight=no(It.weight,+(St===ht),C?1-Math.exp(-C*23):1);let ce=It.getClip().duration;It.time=ht==="SitDown"||ht==="StandUp"?J*(ce-.001):ht==="Cuddle"?Pt*.44*ce:Z*(ht==="Walk"?2.4:1)%ce}x.update(0);let Et=o.height(Y,K);Et&&(O==="sit"||O==="rise"?ft+=(Et-.1)*(1-bt):bt||(ft=Et+1)),mn(Y,K)&&(ft=mn(Y,K)+1+2*Tt()),Fi(Y,K)&&(ft=Fi(Y,K)+1);let _t=performance.now()/1e3;if(st.walk(Y,K,W==="snow"&&ht==="Walk"&&f.visible,_t),st.age(_t),o.petals(xt?O:"idle",J,_t),Rt){f.getObjectByName("Spine").rotation.x=.44*Rt,f.getObjectByName("Head").rotation.x=.16*Rt;for(let St of["L","R"]){let It=f.getObjectByName("Arm_"+St);It.rotation.x=-.98*Rt,It.rotation.z=(.56*At+(St==="L"?.13:-.13))*Rt,f.getObjectByName("Elbow_"+St).rotation.x=-.25*Rt}}if(O==="brush"){let St=Re(Oe*J);f.getObjectByName("Spine").rotation.x=St*.49;let It=f.getObjectByName("Arm_R");It.rotation.x=-1.15*St,It.rotation.z=.94*Re(2*Oe*J)}if(f.position.set(Y,ft,K),f.rotation.set(Mt,lt,0,"YXZ"),a(Tt()>0,O,J,pt,Tt()),["roll","lift","decorate"].includes(O)){let St=O==="roll",It=O==="lift",ce=St?.34-.25*J:It?.58*(1-xe(J,.12,.5)):0;f.getObjectByName("Spine").rotation.x=ce;for(let bn of["L","R"]){let ei=f.getObjectByName("Arm_"+bn);St?ei.rotation.x=-.68-.56*J+.08*Re(J*8*Oe):It?ei.rotation.x=-.35-2.1*xe(J,.1,.55)+.52*xe(J,.78,1):J<.78&&(ei.rotation.x=-1.6-.6*J+.24*Re(8*Oe*J))}}if(c.rotation.x=Mt,bt){f.getObjectByName("Hem").rotation.x=-1.04*bt;for(let St of["L","R"])f.getObjectByName("Leg_"+St).rotation.x=(ot==="bench"?-1.1:-1.24+.12*Mt)*bt,f.getObjectByName("Foot_"+St).rotation.x=.7*bt,f.getObjectByName("Arm_"+St).rotation.z=(St==="L"?1:-1)*(ot==="bench"?.27:1.32)*bt}if(Pt&&it)for(let St of["L","R"])f.getObjectByName("Arm_"+St).rotation.x=-(1.12+.36*Wt)*Pt;O==="feed"&&(f.getObjectByName("Arm_R").rotation.set(-1.12+.48*Re(6*Oe*J),0,-.24),f.getObjectByName("Elbow_R").rotation.set(-.23,0,0));let zt=P%5.1>4.97?"blink":O==="pose"||O==="decorate"||Lt||Ut>.3||Wt>.5?"happy":"calm";zt!==f.userData.face&&(f.expression(zt),f.userData.face=zt),M.position.set(Y,Fi(Y,K)?Fi(Y,K)+.2:mn(Y,K)?ft-.8:Et?Et+.23:K>=126&&K<=268?Mf(Y)+.2:2.2,K),M.material.opacity=.46-.27*bt;let jt=it?Pt:0;d.position.set(no(59,Y+Re(lt)*23,jt),36+jt*(1+9*Wt),no(293,K+eo(lt)*23,jt)),d.rotation.set((ct()?.22:0)*Wt,lt*jt-Oe/2*(1-jt),0,"YXZ"),u.forEach((St,It)=>{let ce=(P*2.2+It*.277)%1;St.visible=jt>0&&Wt>.22&&ct(),St.position.set(Y+Re(lt)*(47+12*ce),38+6*Wt-10*ce*ce,K+eo(lt)*(47+12*ce)+Re(It*5)*5*ce)}),m.forEach((St,It)=>St.rotation.z=O==="tend"&&nt===It?(Wt*.09+Rt*.08)*Re(9*P):0),g.forEach((St,It)=>{let ce=(Z*.92+It*.103)%1;St.visible=O==="feed"&&J>.1&&J<.92,St.position.set(197+ce*(15+Re(It*3.7)*17),34-24*ce+16*Re(Oe*ce),362+ce*(54+eo(It)*9))}),r(f,O==="open"?J:O==="close"?1-J:R?1:0,f.visible),S(P,W,Ut),p(P,Tt(),_f(Y,K)&&f.visible),wt()}let mt=[...document.querySelectorAll("[data-yard]")];for(let C of mt)C.onclick=()=>G(C.dataset.yard);function yt(){document.documentElement.dataset.snowDepth=Tt().toFixed(2),document.documentElement.dataset.spot=w,document.documentElement.dataset.umbrella=String(R),document.documentElement.dataset.brushed=String(o.cleared),document.documentElement.dataset.tracks=String(st.count),document.documentElement.dataset.coat=String(!!f.userData.winter),document.documentElement.dataset.yard=O,document.documentElement.dataset.pouring=String(O==="tend"&&Z%2.2>1.34&&Z%2.2<1.72),document.documentElement.dataset.snowman=String(pt);let C=it&&ct();document.querySelector("#hint").textContent={coat:"\u5728\u95E8\u5ECA\u6362\u597D\u5916\u5957",open:"\u4ECE\u95E8\u8FB9\u62FF\u4F1E\uFF0C\u6491\u5F00\u5566",close:"\u6536\u597D\u96E8\u4F1E\uFF0C\u653E\u56DE\u4F1E\u67B6",brush:ot==="bench"?"\u62C2\u53BB\u957F\u6905\u4E0A\u7684\u79EF\u96EA":"\u626B\u6389\u79CB\u5343\u4E0A\u7684\u96EA",rest:"\u5750\u5728\u957F\u6905\u4E0A\u770B\u9526\u9CA4",pose:"\u548C\u96EA\u4EBA\u4E00\u8D77\u6325\u6325\u624B",roll:"\u628A\u5C0F\u96EA\u7403\u6EDA\u6210\u5927\u96EA\u7403",lift:"\u62B1\u8D77\u96EA\u7403\uFF0C\u653E\u5230\u4E0A\u9762",decorate:"\u6234\u597D\u5E3D\u5B50\uFF0C\u7CFB\u4E0A\u56F4\u5DFE",idle:{point:"\u5728\u8FD9\u91CC\u6B47\u4E00\u4F1A\u513F \xB7 \u70B9\u5730\u9762\u7EE7\u7EED\u8D70",gazebo:"\u5728\u4EAD\u5B50\u91CC\u542C\u6D41\u6C34",avenue:"\u6CBF\u7740\u67AB\u6811\u548C\u5782\u67F3\u6563\u6B65",willows:"\u5728\u6EAA\u8FB9\u770B\u5047\u5C71\u53E0\u7011",bench:"\u5728\u957F\u6905\u65C1\u6B47\u4E00\u4F1A\u513F",swing:"\u5728\u79CB\u5343\u65C1\u770B\u770B\u82B1\u6811",feed:"\u5728\u6CB3\u8FB9\u770B\u9526\u9CA4",flowers:"\u5728\u82B1\u5703\u65C1\u770B\u82B1",water:"\u653E\u597D\u6C34\u58F6\uFF0C\u5728\u82B1\u67B6\u65C1\u6B47\u4F1A\u513F",pose:"\u548C\u96EA\u4EBA\u5F85\u4E00\u4F1A\u513F"}[w]||(e()==="rain"?"\u5728\u5C4B\u6A90\u4E0B\u542C\u96E8\uFF0C\u53BB\u770B\u82B1\u6216\u5582\u9C7C\u65F6\u518D\u62FF\u4F1E":e()==="snow"?"\u70B9\u5C0F\u96EA\u5806\uFF0C\u548C\u963F\u6C50\u5806\u4E2A\u96EA\u4EBA":"\u70B9\u5730\u9762\u8D70\u52A8 \xB7 \u70B9\u5BB6\u5177\u4E92\u52A8"),walk:ot==="porch"?"\u8D70\u56DE\u95E8\u5ECA":"\u6CBF\u7740\u5C0F\u8DEF\u8D70\u8FC7\u53BB",sit:ot==="bench"?"\u5728\u6CB3\u8FB9\u5750\u4E0B":"\u5750\u7A33\uFF0C\u6293\u597D\u7EF3\u5B50",swing:tt?"\u6162\u6162\u505C\u4E0B\u6765":"\u82B1\u6811\u4E0B\u8361\u79CB\u5343",rise:ot==="bench"?"\u4ECE\u957F\u6905\u4E0A\u8D77\u8EAB":"\u4ECE\u79CB\u5343\u4E0A\u4E0B\u6765",feed:"\u6492\u70B9\u9C7C\u98DF\uFF0C\u9526\u9CA4\u6E38\u8FC7\u6765\u4E86",take:it?"\u62FF\u8D77\u5C0F\u6C34\u58F6":"\u53BB\u770B\u770B\u82B1\u5703",tend:(xt&&e()==="snow"?"\u8F7B\u8F7B\u62E8\u6389\u82B1\u4E0A\u7684\u96EA":C?"\u6D47\u82B1":"\u8D4F\u82B1")+" \xB7 "+Math.min(3,Math.floor(3*Z/j.tend)+1)+" / 3",retrace:"\u6CBF\u82B1\u5703\u5F80\u56DE\u8D70",put:it?"\u628A\u6C34\u58F6\u653E\u56DE\u67B6\u4E0A":"\u770B\u5B8C\u82B1\u5566",return:"\u56DE\u5230\u95E8\u5ECA"}[O];for(let P of mt){let W=P.dataset.yard;if(W==="light"){P.textContent=n()?"\u5F00\u706F":"\u5173\u706F";continue}W==="water"&&(P.textContent=ct()?"\u6D47\u82B1":"\u770B\u82B1"),W==="stop"&&(P.textContent=ot==="bench"?"\u8D77\u8EAB":"\u505C\u4E0B\u6765"),P.hidden=W==="stop"?O!=="swing"&&O!=="rest":O!=="idle",W==="snowman"&&(P.hidden=e()!=="snow"||O!=="idle"||pt),y(W)&&(P.title=_(W)?"\u96E8\u5929\u6682\u505C\uFF0C\u7B49\u96E8\u505C\u4E86\u518D\u6765":""),P.disabled=W==="stop"&&tt||_(W)}}function wt(){o.season(Tt()>0,O,ot,Z/j[O],Tt())}function vt(){if(at==="snow"&&e()!=="snow"&&(Ct=Date.now()+9e4),at=e(),e()==="snow"&&(Ct=0),st.clear(),!ct()&&it){if(O==="take"){let C=Z/j.take;V("put"),Z=(1-C)*j.put}else if(O==="tend"){let C=f.position.z;V("retrace"),Z=j.retrace*kt.clamp((463-C)/170,0,1)}}if(e()!=="snow"&&["roll","lift","decorate","pose"].includes(O)){let{x:C,z:P}=f.position,W=O==="pose"?"pose":"snowman",[J,F]=_n[W];ot=W,E={retreat:!0,length:Math.hypot(J-C,F-P),at:Y=>[no(C,J,Y),no(P,F,Y),Math.atan2(J-C,F-P)]},j.walk=Math.max(.1,E.length/92),V("walk")}if(_(ot)&&!(O==="walk"&&E.retreat)){if(O==="swing"&&(tt=!0),O==="brush"&&L(ot),O==="rest"&&V("rise"),O==="sit"){let C=Z/j.sit;V("rise"),Z=(1-C)*j.rise}if(O==="walk"){let C=E,P=Math.min(1,Z/j.walk);E={retreat:!0,length:C.length*P,at(W){let[J,F,Y]=C.at(P*(1-W));return[J,F,Y+Oe]}},ot=w,j.walk=Math.max(.1,E.length/92),Z=0}}O==="brush"&&e()!=="snow"&&V("sit"),wt()}function B(){V("idle"),tt=!1,ot="",j.swing=8,U(0,0)}return U(0,0),{clickWalk:D,get snowDepth(){return Tt()},clearSight:p.clearSight,changeCoat:H,get shelter(){return R&&f.visible?f.position:null},home:q,adjustRain:$,weatherChanged:vt,coverView:wt,get melting(){return Ct>0&&e()!=="snow"},get snowState(){return{built:pt,thawEnd:Ct}},restore(C){at=e(),Ct=Number(C?.thawEnd)||0,pt=!!C?.built&&Tt()>0,U(0,0)},room:s,fish:f,spare:l,trim:h,update:U,ui:yt,action:G,leave:B,show(C){f.visible=M.visible=C},get active(){return O!=="idle"}}}var qd=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e;function os(i,t,e){let n=[i,t,e],s=[],r=0;function o(c,h,d){n=[c,h,d]}function a(c,h,d=[]){let u=n;s=[],r=0;for(let m of[...d,c]){let g=m[0]-u[0],S=m[1]-u[1],p=Math.hypot(g,S);p>.01&&(s.push({from:u,dx:g,dz:S,len:p,start:r,dir:Math.atan2(g,S)}),r+=p),u=m}return Math.max(.24,r/h)}function l(c,h){if(r<.01)return[n[0],n[1],qd(n[2],h[2],c)];let d=c*r,u=s.find(S=>S.start+S.len>=d)||s.at(-1),m=(d-u.start)/u.len,g=qd(n[2],u.dir,Math.min(1,c*4));return[u.from[0]+u.dx*m,u.from[1]+u.dz*m,qd(g,h[2],Math.max(0,c*4-3))]}return{stand:o,approach:a,sample:l,get at(){return n}}}var pa=Math.PI,fr=Math.sin,Bf=Math.cos,cn=16774620,kc=16746395,Yd=14373497,Os=16760641,I1=3512473,zc=7724497,Vc=5541588,kf=9820922,Zd=11441893,P1=3231366,L1=[kc,Os,zc,Vc,Zd,cn],io=[[77,63],[90,62],[104,58],[145,34],[162,28],[178,27]];function D1({sub:i,box:t,shade:e,star:n,fairy:s,glow:r}){let o=i(0,0,0,0,()=>{t(168,81,6,325,151,2,11264754);for(let x=0;x<18;x++)t(15+x*18,23,8,17.7,44,3,x%2?11593696:14022378,1);t(168,46,9,321,4,4,cn),s(22,148,14,286,24);for(let[x,v]of[[32,111],[83,131],[203,111],[238,136],[304,94]])n(x,v,11,6,Os,!0);for(let x=0;x<5;x++){let v=65-x*8;for(let M=0;M<21;M++){let w=(M+.5)*pa/21;t(126+v*Bf(w),65+v*fr(w),10,8.4,2*v*fr(pa/42)+1,4,[kc,Os,cn,zc,Zd][x],0,w)}}for(let[x,v]of[[64,65],[185,67],[264,110],[40,89]])t(x,v,14,54,13,6,cn,3),t(x-7,v+8,14,22,14,6,cn,3),t(x+8,v+6,14,15,10,6,cn,2);n(125,79,13,14,Os,!0),r(125,79,16,16759891,38)}),a=i(0,0,288,pa/2,()=>{s(15,147,10,175,14);for(let x=0;x<5;x++){let v=32+x*34,M=76+15*fr(x*4);t(v,M,8,29,35,5,cn,1),t(v,M,11,25,31,2,L1[x]),n(v,M,13,8,cn)}});for(let x=0;x<7;x++)for(let v=0;v<6;v++){let M=24+48*x,w=24+48*v;t(M,1,w,47.5,1.9,47.5,[16770496,16772832,16503758,16770779][(x*3+v)%4],.7)}i(0,0,0,0,()=>{e(221,57,240,100,.38,2.1);for(let x=0;x<8;x++){let v=7.5*(x+1),M=135+14*x;t(M,v/2+1,56,14,v,59,[Yd,15636038,I1,Vc][x%4],1),t(M,v+1.5,56,14.6,3,61,[kc,Os,zc,kf][x%4],1),t(M,v-2,86,7,2,1,cn)}t(269,31,56,60,60,59,Zd,2),t(269,61,55,62,4,62,cn,1);for(let x=0;x<6;x++){let v=127+x*23;t(v,17+x*6.15,24,5,32+x*12.3,5,cn,1)}t(184,66,24,139,6,7,Yd,1,.49);for(let[x,v,M]of[[235,23,98],[303,23,115],[304,84,84]]){t(x,M/2,v,17,M,17,16756668,2),t(x,M-5,v,21,8,21,cn,1);for(let w=0;w<5;w++)t(x,M+w*5,v,26-w*5,5,26-w*5,w%2?Vc:kf,1);t(x,M+28,v,2,14,2,cn),t(x+6,M+32,v,11,7,2,Os),n(x,M-23,v+9,6,cn)}for(let x=1;x<io.length;x++){let[v,M]=io[x-1],[w,E]=io[x],R=(v+w)/2,y=(M+E)/2,_=Math.hypot(w-v,E-M),T=Math.atan2(M-E,w-v);t(267,y-2,R,57,5,_+1,Os,1,0,!1,T);for(let b of[-1,1])t(267+b*29,y+4,R,7,16,_+3,kc,1.5,0,!1,T),t(267+b*29,y+12,R,7,3,_+3,cn,1,0,!1,T),t(267+b*21,y+.61,R,2,.45,_+.6,cn,0,0,!1,T)}},"slide");let l=i(234,0,201,0,()=>{e(0,0,206,155,.4,2.13),t(0,6,0,169,8,134,I1,3);for(let x of[-1,1])t(79*x,19,0,14,31,134,Vc,3),t(79*x,34,0,15,7,135,kf,2);for(let[x,v,M]of[[0,61,151],[-31,-61,89],[69,-61,12]])t(x,19,v,M,30,14,Vc,2),t(x,34,v,M,7,15,kf,2);for(let x=0;x<9;x++)n(-68+x*17,19,69,x%2?4:6,x%2?cn:Os);for(let x of[-1,1])for(let v of[-1,1])t(79*x,24,v*61,17,34,17,zc,3),t(79*x,41,v*61,19,6,19,cn,2)},"pool"),c=[];for(let x=0;x<8;x++)for(let v=0;v<11;v++){let M=-65+12.8*v+x%2*3,w=-46+x*13;M>1&&w<-23||(c.push([M,19+3*fr(v*17+x*3),w]),(v+2*x)%3!==1&&c.push([M+2,29+2*Bf(v*3+x*8),w+4]))}let h=new Li(new hc(1,1),new de({roughness:.55,flatShading:!0}),c.length);h.frustumCulled=!1,l.add(h),c.forEach((x,v)=>h.setColorAt(v,new Kt(L1[(v*19+Math.floor(v/7))%6])));let d=new De;function u(x,v,M,w){c.forEach(([E,R,y],_)=>{let T=E+234-x,b=y+201-v,I=Math.hypot(T,b)||1,D=Math.max(0,1-I/55)*M;d.position.set(kt.clamp(E+T/I*25*D,-66,66),R+D*(18+13*fr(8*w+_)),kt.clamp(y+b/I*25*D,-47,47)),d.scale.setScalar(6.85+.45*fr(_)),d.updateMatrix(),h.setMatrixAt(_,d.matrix)}),h.instanceMatrix.needsUpdate=!0}u(0,0,0,0);let m=i(74,0,206,0,()=>{e(0,0,142,142,.4,2.16);for(let x=0;x<24;x++){let v=x*pa/12,M=fr(v)*54,w=Bf(v)*54;t(M,23,w,15,14,13,x%2?kc:Yd,2,0,!1,0,v),t(M,31,w,15,5,14,x%3?16755641:cn,1,0,!1,0,v),x%3===0&&(t(M,11,w,7,18,7,P1,1),t(M,4,w,10,4,10,zc,1))}},"bounce"),g=new ec(49,48);g.rotateX(-pa/2);let S=new Vt(g,new de({color:P1,side:En}));m.add(S),S.position.y=28;let p=i(74,28.5,206,0,()=>{for(let x=0;x<5;x++){let v=x*2*pa/5;t(7*fr(v),0,7*Bf(v),9,.9,16,Os,0,0,!1,0,v)}},"bounce");function f(x){g.attributes.position.setY(0,-x),g.attributes.position.needsUpdate=!0,g.computeVertexNormals(),p.position.y=28.5-x*.65}return{spring:f,scatter:u,cut(x,v){o.visible=x,a.visible=v}}}var _i=kt.smootherstep,U1=kt.lerp,Bi=Math.PI;function N1(i,t,e){let{room:n,cut:s,scatter:r,spring:o}=i.furnish(D1,624,288,0),a=an(!1),l=new sn(a),c={};n.add(a),a.scale.setScalar(1.46);for(let q of a.children)q.isMesh&&q.name!=="Xihe"&&(q.visible=!1);a.getObjectByName("SleepFace").visible=!1;for(let q of a.animations){let L=c[q.name]=l.clipAction(q);L.play(),L.weight=0,L.paused=!0}let h=new Vt(new we(68,40),new he({map:t,transparent:!0,depthWrite:!1,color:4727866,opacity:.42}));h.rotation.x=-Bi/2,n.add(h);let d=["L","R"].map(q=>{let L=a.getObjectByName("Foot_"+q),$=new ee;L.add($);function st(ct,pt,Ct,Tt,at,xt){let ot=new Vt(new me(ct,pt,Ct),new de({color:xt}));ot.position.set(0,Tt,at),$.add(ot)}return st(4.5,3.2,6.8,-1.18,.7,16774894),st(4.6,.72,2,-2.47,2.5,8703177),st(4.6,.72,1.6,-2.47,-1.6,8703177),$.visible=!1,$}),u=new Vt(new me(28,1.2,18),new de({color:16765345}));u.position.set(70,2.6,118),n.add(u);let m=[],g=0,S=-1/0,p=!1,f={slide:["approach","off","run","stairs","sit","slide","splash","float","out","on"],pool:["approach","off","run","jump","splash","float","out","on"],bounce:["approach","off","run","mount","bounce","land","on"]},x={approach:[1,"\u8D70\u5230\u6362\u978B\u57AB\u65C1"],off:[1.7,"\u8131\u4E0B\u62D6\u978B\uFF0C\u7A7F\u9632\u6ED1\u889C"],on:[1.7,"\u6362\u56DE\u62D6\u978B"],rest:[5,"\u5750\u4E0B\u6765\u6B47\u4E00\u6B47"],idle:[1/0,"\u70B9\u6ED1\u68AF\u3001\u6D77\u6D0B\u7403\u6C60\u6216\u8E66\u5E8A\uFF0C\u548C\u963F\u6C50\u4E00\u8D77\u73A9"],stairs:[3.5,"\u6CBF\u5F69\u8679\u53F0\u9636\u8D70\u4E0A\u53BB"],sit:[1,"\u8F6C\u8FC7\u8EAB\uFF0C\u5750\u7A33\u5566"],slide:[1.35,"\u6ED1\u5411\u6D77\u6D0B\u7403\u6C60"],run:[.8,"\u51C6\u5907\u597D\u5566"],jump:[1.05,"\u8DF3\u8FDB\u6D77\u6D0B\u7403\u6C60"],splash:[1.15,"\u6251\u901A\uFF01\u5C0F\u7403\u5F39\u5F00\u4E86"],float:[3.5,"\u5728\u5F69\u7403\u91CC\u6253\u4E2A\u6EDA"],out:[1.2,"\u4ECE\u7403\u6C60\u91CC\u8DF3\u51FA\u6765"],mount:[.95,"\u8DF3\u4E0A\u8E66\u5E8A"],bounce:[5,"\u8D8A\u8DF3\u8D8A\u9AD8"],land:[1,"\u8F7B\u8F7B\u843D\u5730"]},v=os(96,78,-.4),M=[96,78,1.65],w=[102,121,.14],E="",R="idle",y=0,_=0,T=!1,b=!1,I=0;function D(q){if(q==="light"){e(!0);return}if(R!=="idle"){q==="stop"&&(T=!0);return}f[q]&&(x.approach[0]=v.approach([102,121,-1.66],75),E=q,_=0,y=0,T=!1,R=f[q][0])}function A(){if(R==="approach"&&(v.stand(102,121,-1.66),x.run[0]=v.approach(E==="slide"?M:w,75)),R==="on"&&p&&!T){R="rest",p=!1,y=0;return}R=f[E][++_]||"idle",y=0,R==="idle"&&(v.stand(102,121,-2.96),E="",T=!1)}function N(q,L){R==="on"&&y===0&&(g=L-S<70?g+1:1,S=L,p=g>=3,p&&(g=0)),R==="rest"&&T&&(y=5),y+=q,(y>=x[R][0]||T&&R==="float")&&A();let $=y/x[R][0],st=_i($,0,1),ct=E==="slide",pt=96,Ct=3,Tt=78,at=-.4,xt="Idle",ot=0,O=0,Z=0,tt=0,it=0,V=Q=>4*Q*(1-Q);R==="idle"&&([pt,Tt,at]=v.at);let G=R==="off"||R==="on",j=!["idle","approach","rest","off","on"].includes(R);for(let[Q,U]of(a.userData.slippers||[]).entries()){if(!m[Q]){let yt=m[Q]=U.clone();yt.scale.setScalar(1.46),yt.position.set(64+12*Q,7.6,118),yt.rotation.y=1.57,n.add(yt)}let mt=j||G&&(R==="off"?$:1-$)>(Q?.75:.25);d[Q].visible=m[Q].visible=mt,U.visible=!mt}switch(R){case"approach":xt="Walk",[pt,Tt,at]=v.sample(st,[102,121,-1.66]);break;case"off":case"on":pt=102,Tt=121,at=R==="off"?-1.66:-2.96+1.3*st;break;case"rest":pt=102,Tt=121,at=-1.66,xt=$<.22?"SitDown":$>.78?"StandUp":"Seated";break;case"stairs":{xt="Walk",pt=96+171*(_i($,0,.13)*.065+Math.max(0,Math.min(.87,$-.065))+.065*_i($,.87,1)),Tt=78-22*_i($,0,.21);let U=kt.clamp((pt-121)/14,0,8);Ct=3+7.5*(Math.floor(U)+_i(U%1,0,.78)),at=1.65+.4*_i($,0,.14)-.48*_i($,.14,.28)-1.57*_i($,.86,1);break}case"sit":pt=267,Tt=56+14*st,Ct=63+2*st,at=0,xt="SitDown";break;case"slide":{xt="Seated",pt=267,Tt=70+140*$**1.65,at=0;let Q=io.findIndex(U=>U[0]>=Tt);if(Q<0)Ct=29-16*((Tt-178)/32)**2;else if(Q===0)Ct=65;else{let[U,mt]=io[Q-1],[yt,wt]=io[Q];Ct=2+U1(mt,wt,(Tt-U)/(yt-U))}it=-.17*Math.sin(Bi*$),O=.85*Math.sin(Bi*$),ot=_i(Tt,176,207);break}case"run":{xt="Walk",[pt,Tt,at]=v.sample(st,ct?M:w);break}case"jump":case"mount":{let Q=R==="jump";pt=102+(Q?101:-28)*$,Tt=121+(Q?87:85)*$,Ct=3+(Q?10:26)*$+V($)*(Q?62:47),at=Q?.14+.72*st:-.35,O=V($),ot=Q?_i($,.78,1):0;break}case"splash":pt=ct?267-55*st:203+9*st,Tt=ct?210+5*st:208+7*st,xt="Seated",Ct=13-7*Math.sin(Bi*$)+3*st,ot=1-.62*st,at=(ct?0:.86)*(1-st)-.42*st,O=Math.sin(Bi*$);break;case"float":Tt=215,xt="Seated",Z=1.15*Math.sin(Bi*2*$)*Math.sin(Bi*$)**.5,pt=212+18*Math.sin(Z),Ct=16+12*(1-Math.cos(Z)),ot=.38+.42*Math.sin(Bi*$),O=.44+.4*Math.sin(Bi*$);break;case"out":pt=212-110*$,Tt=215-94*$,Ct=16-13*$+V($)*63,at=-.4-2.56*st,ot=.38*(1-_i($,0,.28)),O=V($);break;case"bounce":{let Q=Math.floor(y),U=y-Q;if(T&&U<q&&Q>0)return A(),N(0,L);let mt=Math.max(0,(U-.22)/.78);pt=74,Tt=206,at=-.35,tt=U<.22?9*Math.sin(Bi*U/.22):0,Ct=29-tt+[44,61,78,69,51][Q]*V(mt),O=V(mt),it=tt*.025,Z=.11*Math.sin(Q*2)*O;break}case"land":pt=74+28*$,Tt=206-85*$,Ct=29-26*$+V($)*42,at=-.35-2.61*st,O=V($);break}for(let[Q,U]of Object.entries(c))U.weight=U1(U.weight,+(Q===xt),q?1-Math.exp(-q*19):1),U.time=R==="rest"&&xt!=="Seated"?($<.22?$:$-.78)/.22*(U.getClip().duration-.001):xt==="SitDown"?$*(U.getClip().duration-.001):y*(xt==="Walk"?2:1)%U.getClip().duration;if(l.update(0),G){let Q=Math.sin(2*Bi*$)**2,U=(R==="off"?$:1-$)<.5?"L":"R";a.getObjectByName("Spine").rotation.x=.36*Q,a.getObjectByName("Leg_"+U).rotation.x=-.58*Q}if(R==="bounce")for(let Q of["L","R"]){let U=.48*O+.038*tt;a.getObjectByName("Leg_"+Q).rotation.x=-U,a.getObjectByName("Foot_"+Q).rotation.x=U*.7}a.position.set(pt,Ct,Tt),a.rotation.set(it,at,Z,"YXZ");for(let Q of["L","R"]){let U=a.getObjectByName("Arm_"+Q);(O||U.userData.lifted)&&(U.rotation.z=(Q==="L"?1:-1)*(.035+1.68*O)),U.userData.lifted=O>0}let et=R==="splash"||L%5>4.9?"blink":O>.2||R==="float"?"happy":"calm";et!==a.userData.face&&(a.expression(et),a.userData.face=et),h.position.set(pt,2.12,Tt),h.material.opacity=.42*(1-_i(Ct,3,55)),I!==tt&&(o(tt),I=tt),(ot||b)&&r(pt,Tt,ot,L),b=ot>0}let z=[...document.querySelectorAll("[data-play]")];for(let q of z)q.onclick=()=>D(q.dataset.play);function H(){document.documentElement.dataset.socks=String(d.some(q=>q.visible)),document.documentElement.dataset.air=String(Math.round(a.position.y)),document.documentElement.dataset.play=R,document.querySelector("#hint").textContent=T?"\u73A9\u5B8C\u8FD9\u6B21\u5C31\u56DE\u6765":x[R][1]+(R==="bounce"?" \xB7 "+(Math.floor(y)+1)+" / 5":"");for(let q of z){let L=q.dataset.play;if(L==="light"){q.textContent=e()?"\u5F00\u706F":"\u5173\u706F";continue}q.hidden=L==="stop"?R==="idle":R!=="idle",L==="stop"&&(q.disabled=T||!["bounce","float","run","stairs","sit","jump","slide","mount","splash"].includes(R))}}return N(0,0),{enter:v.stand,room:n,fish:a,cut:s,update:N,ui:H,action:D,show(q){a.visible=h.visible=q},leave(){R="idle",E="",T=!1,y=0,N(0,0)},get active(){return R!=="idle"}}}function F1({sub:i,box:t,shade:e,pot:n,star:s,fairy:r,vine:o,glow:a}){let p=i(0,0,288,Math.PI/2,()=>{for(let w=0;w<15;w++)t(6+w*10,72,7,9.7,143,3,w%2?16766106:16767655,.4);t(76,142,10,149,5,7,11955010),r(9,141,18,134,14),t(81,116,16,125,4,21,15247206,1);for(let w of[29,132])t(w,109,12,4,11,9,11955010);n(31,118,17,9,16773582),o(23,118,26,8);for(let w=0;w<3;w++)t(105,121+w*5,16,25-w,5,15,[16746112,16773582,4298894][w],1);t(62,126,16,25,16,15,11958352,2),t(62,132,16,26,3,16,16773582),t(62,126,24,7,4,1,16759623),t(81,99,11,118,7,5,11955010,1);for(let w of[34,64,94,124])t(w,98,16,3,4,10,15247206),t(w,100,21,5,6,4,16759623,1);for(let w of[-1,1])t(34+w*5,85,20,2,26,2,11955010,0,w*.38);t(34,66,20,27,21,11,4298894,2),t(34,70,26,28,12,3,8900289,1),s(34,65,28,4,16759623);for(let w of[-1,1]){t(64+w*4,79+w*5,20+w,8,41,4,16746112,1);for(let E of[62,66])t(64+w*4,E+w*5,22.2+w,8,2,1,16773582)}});i(0,0,288,Math.PI/2,()=>{e(109,25,97,57);for(let w of[78,140])for(let E of[13,39])t(w,12,E,5,24,5,11955010,1);t(109,7,26,65,3,30,15247206),t(109,21,26,73,5,38,11955010,1),t(109,24,26,74,3,39,15247206,1),t(109,28,26,71,6,37,4298894,2),t(109,30,26,71,5,37,8900289,2);for(let w of[81,137])t(w,30,26,3,5.3,37.5,16773582,1)},"shoes");let f=[!0,!1].map(w=>[0,1].map(E=>i(35,9,179,Math.PI/2,()=>{{let R=E?-6:6;t(R,1,0,9,2,14,w?4298894:7618615,1),t(R,3,w?3:0,9,4,w?8:13,w?8900289:11692867,1),t(R,5,w?3:-2,8,w?1:5,w?2:7,w?16773582:8602933,1),t(R,5.8,w?4:2,3,1,2,16759623)}},"shoes"))),x=i(144,0,0,-Math.PI/2,()=>{t(167,106,8,69,50,5,11955010,1),t(167,106,11,65,46,2,16773582),t(167,106,12.3,58,39,1,9819630),t(182,116,13,10,10,1,16759623,1);for(let w=0;w<14;w++){let E=10+8*Math.sin(w*.44)**2;t(141+w*4,87+E/2,13,4.1,E,1,4298894),t(141+w*4,91,14,4.1,8,1,8900289)}t(158,116,14,14,3,1,16773582),t(161,119,14,6,3,1,16773582)});i(144,0,41,-Math.PI/2,()=>{e(165,20,121,47),t(165,27,19,104,49,26,11955010,1);for(let w of[131,165,199]){t(w,27,33,32,44,3,16773582,1);for(let E=0;E<5;E++)t(w-10+E*5,35,35,2,14,1,15649176);t(w,23,36,5,4,4,16759623,1)}t(165,53,20,110,5,32,15247206,1),n(127,56,20,10,4298894,!0),t(164,58,21,29,4,15,11955010,1);for(let w=0;w<3;w++)t(164,61+w*2,22,21,2,11,w===1?16746112:16773582,.3,0,!1,0,w*.17);t(202,58,20,16,5,15,11955010,1),t(202,68,20,13,16,13,16767880,2,0,!0),t(202,77,20,14,3,14,4298894,1),a(202,68,26,16759623,36)},"shoes").scale.set(.88,.76,1),i(121,0,249,0,()=>{e(0,0,39,39),t(0,16,0,24,31,24,4298894,2),t(0,30,0,26,4,26,16773582,1);for(let w of[-1,1])t(w*5,41,0,8,25,10,w>0?16746112:16759623,1,-w*.14),t(w*6,63,0,3,22,3,11955010),t(w*9,74,0,9,3,3,11955010,1),t(w*13,71,0,3,7,3,11955010,1)});let M=i(72,0,288,Math.PI,()=>{t(0,145,12,48,8,7,11955010,1),t(0,144,16,43,5,4,16768917,1,0,!0),s(0,145,19,7,16759623),a(0,144,22,16759623,42)});t(76,1,175,54,1.8,170,4298894,1),t(76,2,175,50,1,166,8900289);for(let w=0;w<10;w++)for(let E of[55,97])t(E,2.6,102+w*16,4,.4,4,16773582,0,0,!1,0,.785);for(let w of[105,241])for(let E=-2;E<=2;E++)t(76+7*E,2.6,w,4,.5,4,16773582,0,0,!1,0,.785);return{pairs:f,cut(w,E,R){p.visible=w,x.visible=E,M.visible=R}}}function O1(i,t,e,n){let{room:s,pairs:r,cut:o}=i.furnish(F1,480,288,0),a=an(!1),l=new sn(a),c={};s.add(a),a.scale.setScalar(1.46);for(let b of a.children)b.isMesh&&b.name!=="Xihe"&&(b.visible=!1);a.getObjectByName("SleepFace").visible=!1;for(let b of a.animations){let I=c[b.name]=l.clipAction(b);I.play(),I.weight=0,I.paused=!0}let h=new Vt(new we(63,40),new he({map:t,transparent:!0,depthWrite:!1,color:4665402,opacity:.5}));h.rotation.x=-Math.PI/2,s.add(h);let d=aa(a),u=e.map(aa),m=a.userData.slippers.map(b=>{let I=b.clone();return b.parent.add(I),I.children.forEach((D,A)=>{D.material=D.material.clone(),(A===0||A===2)&&D.material.color.setHex(A===0?7618615:11692867)}),I.children[2].scale.z=1.55,I.children[2].position.z=1,I}),g=os(75,108,1.73),S=[61,179,1.75],p=!0,f="idle",x=0,v=["idle","walk","sit","swap","rise"],M=[1/0,1.55,1.1,2.6,1.1],w=kt.smootherstep;function E(b){b==="light"?n(!0):b==="shoes"&&f==="idle"&&(M[1]=g.approach(S,72),f="walk",x=0)}function R(b,I){x+=b;let D=v.indexOf(f);x>=M[D]&&(f==="walk"&&g.stand(...S),f==="swap"&&(p=!p),x=0,D=(D+1)%v.length,f=v[D]);let A=x/M[D],N=D===1,z=D===2?A:D===3?1:D===4?1-A:0,H=N?"Walk":["Idle","Walk","SitDown","Seated","StandUp"][D];for(let[Ct,Tt]of Object.entries(c))Tt.weight=kt.lerp(Tt.weight,+(Ct===H),b?1-Math.exp(-b*24):1),Tt.time=D===2||D===4?A*(Tt.getClip().duration-1e-4):I*(N?1.65:1)%Tt.getClip().duration;l.update(0);let q=w(z,0,1),[L,$,st]=N?g.sample(w(A,0,1),S):g.at;a.position.set(L-18*q,3.2+27*q+6*Math.sin(q*Math.PI),$),a.rotation.y=st,h.position.set(a.position.x,2.95,a.position.z),h.material.opacity=.5*(1-q);let ct=D===3?"happy":I%5>4.87?"blink":"calm";a.userData.face!==ct&&(a.expression(ct),a.userData.face=ct);let pt=p?3:0;if(q){a.getObjectByName("Hem").rotation.x=-1.05*q;for(let Ct of["L","R"])a.getObjectByName("Leg_"+Ct).rotation.x=-1.12*q,a.getObjectByName("Foot_"+Ct).rotation.x=.65*q}if(D===3){let Ct=Math.sin(Math.PI*(A*2%1))**2,Tt=A<.5?"L":"R";a.getObjectByName("Spine").rotation.x=Ct*.25,a.getObjectByName("Leg_"+Tt).rotation.x-=Ct*.32,a.getObjectByName("Arm_"+Tt).rotation.x=-Ct*.85,A>.25&&(pt^=1),A>.75&&(pt^=2)}d(3),m.forEach((Ct,Tt)=>{Ct.visible=!(pt&1<<Tt),a.userData.slippers[Tt].visible=!Ct.visible}),document.documentElement.dataset.streetShoes=String(pt===0),r.forEach((Ct,Tt)=>Ct.forEach((at,xt)=>at.visible=+!!(pt&1<<xt)===Tt))}let y=document.querySelector("[data-entry=shoes]"),_=document.querySelector("[data-entry=light]");y.onclick=()=>E("shoes"),_.onclick=()=>E("light");function T(){document.documentElement.dataset.entry=f,document.documentElement.dataset.slippers=String(p),y.textContent=p?"\u8BD5\u7A7F\u7384\u5173\u978B":"\u6362\u62D6\u978B",y.disabled=f!=="idle",_.textContent=n()?"\u5F00\u706F":"\u5173\u706F",document.querySelector("#hint").textContent=[p?"\u5C4B\u91CC\u7A7F\u62D6\u978B \xB7 \u9662\u95E8\u53E6\u5907\u9662\u978B":"\u7384\u5173\u978B\u53EA\u5728\u95E8\u53E3\u8BD5\u7A7F \xB7 \u56DE\u5C4B\u6362\u56DE\u62D6\u978B","\u8D70\u5230\u6362\u978B\u51F3\u65C1","\u5750\u5230\u8F6F\u57AB\u4E0A","\u4E00\u53EA\u811A\uFF0C\u518D\u6362\u53E6\u4E00\u53EA","\u7A7F\u597D\u4E86\uFF0C\u7AD9\u8D77\u6765"][v.indexOf(f)]}return R(0,0),{enter:g.stand,room:s,fish:a,cut:o,update:R,action:E,ui:T,show(b){a.visible=h.visible=b},attach(b){u.push(aa(b))},leave(){f="idle",x=0,R(0,0)},resync(){u.forEach(b=>b(3)),R(0,0)},get indoor(){return p},get active(){return f!=="idle"}}}var B1={crown({loft:i,box:t}){i([[65,17,15,-1],[63,24,20,-1],[59,27,23,-1],[55,26,22,-1]],14284530,16776179,7392969,.22),i([[59,27.6,24,0],[55.2,27.8,24,0]],16776179,16776179,14284530,.17),i([[56.5,27.9,24.1],[55.9,28,24.2]],7392969,14284530,14284530,.17);for(let e of[-1,1])t(5*e,62.2,9,11,4,5,16776179,e*14),t(12*e,59,0,5,7,8,16776179,e*12),t(12.3*e,59,4.2,3.6,4.7,.7,7392969,e*12),t(12.3*e,59,4.7,2.4,3.2,.6,16776179,e*12);t(0,61,11,5,4.7,4,16764768),t(0,60.5,13.5,2.6,1,1.3,16750921);for(let e of[-1.3,1.3])t(e,61.7,13,.55,.75,.5,5325654)},body({part:i,loft:t,box:e}){i("Dress",0,26,0),e(0,38,0,7,5,7,16768975),t([[36,12,9],[32,14,10],[23,15,11],[13,18,14],[8,18,14]],16776179,14284530,14284530),t([[36.5,13.5,10],[33,15,11]],14284530,16776179,7392969),t([[34.6,15,11.1],[33.9,15.1,11.2]],7392969,14284530,14284530);for(let n of[9,10.7])t([[n+.7,18.3,14.4],[n,18.3,14.4]],7392969,16776179,14284530);e(3,22,6.36,1.2,20,1.32,14284530,-5),e(4,32,5.94,3.2,3.2,1.3,4562601,45),e(4,32,6.7,1.8,1.8,.6,16764265,45);for(let n of[-1,1])i(n>0?"Arm_L":"Arm_R",n*7,35,0),e(n*8.4,32.5,0,4.5,7.4,4.7,16768975,n*14),e(n*7.85,34.4,0,5.1,4.2,5.6,16776179,n*14),e(n*8.34,32.6,0,5.2,.8,5.7,7392969,n*14),e(n*8.6,31.9,0,5.15,.7,5.65,14284530,n*14),e(n*10.27,25.2,0,3.95,8.5,4.1,16768975,n*14),e(n*9.3,22.3,1.35,1.8,2.4,2.6,16768975,n*14),i(n>0?"Leg_L":"Leg_R",n*3,13,0),e(n*3,8,0,4.2,13,4.3,16768975),e(n*3,2.5,0,4.25,2,4.4,16768975),e(n*3,1.5,0,4.3,2.4,4.5,16768975),e(n*3,1,.96,4.35,2.9,6.25,16768975)}};function k1({sub:i,box:t,shade:e,pot:n,star:s,vine:r,fairy:o,glow:a}){let S=(A,N,z,H,q)=>{t(A,N+q/2,z,6,q,6,H,1),t(A,N+q+1,z,3,3,3,14916165),t(A+1,N+q+3,z,5,1,2,16775401),t(A,N+q*.48,z+3,4,4,.4,16775401)};function p(A){t(A/2,39,9,A,78,1.4,7910072);for(let N=0;N<4;N++)for(let z=0;z<A/16;z++)t(8+z*16,10+N*19,10,15.4,18.4,1.3,[11922399,14285294,13234415][(z*7+N*5)%3],.55);t(A/2,78,10,A,3,3,16775401),t(A/2,75,11,A,1,1,14916165)}let f=i(0,0,0,0,()=>{p(192),o(13,151,12,166,18),t(96,98,13,129,4,16,12153934,1);for(let A of[44,148])t(A,91,10,5,11,8,12153934,1);n(45,100,14,9,16775401,!0),r(150,101,20,7),n(147,100,13,8,16762247),S(66,100,12,16750491,12),S(75,100,13,6867658,16);for(let A=0;A<3;A++)t(115,103+A*6,13,30-A,6,13,[16775401,16750491,16775401][A],2);s(95,119,9,10,16763493,!0),a(95,119,13,16759636,39)}),x=i(0,0,288,Math.PI/2,()=>{p(288),t(121,96,15,73,3,3,14916165,1);for(let A of[87,155])t(A,96,11,4,5,11,12153934);for(let A=0;A<2;A++){let N=105+A*32;t(N,73,17,26,50,5,A?16750491:16775401,1);for(let z of[53,57])t(N,z,19.6,26,1.7,.6,A?16775401:6867658);s(N,68,20,5,14916165)}}),v=i(192,0,0,-Math.PI/2,()=>{p(288),i(21,0,0,0,()=>{t(184,107,9,62,63,6,12153934,3),t(184,107,12,57,58,3,16775401,1),t(184,107,14,53,54,2,9751006);for(let A of[169,177])t(A,117,15.5,3,23,1,14022399,0,-.55);t(184,143,14,48,4,8,14916165),t(184,141,15,44,3,6,16775401,1,0,!0)})});i(192,0,20,-Math.PI/2,()=>{e(185,28,106,57),t(185,25,26,88,48,37,12153934,2);for(let A of[164,206])t(A,26,45,40,40,3,6867658,1),t(A,26,47,34,34,1,9100500),t(A<185?178:192,32,49,4,4,4,14916165,1);t(185,50,27,95,5,48,16768954,1),t(185,56,33,46,8,26,16775401,3),t(185,60,33,39,1,19,10279645,1),t(185,61,17,4,17,4,14916165),t(185,70,22,4,4,13,14916165),S(150,53,31,16750491,12),n(218,53,29,8,16775401,!0)}),n(23,1,38,13,16750491,!0),e(96,57,172,102),i(96,0,57,0,()=>{for(let A of[-55,55])for(let N of[-28,28])t(A,6,N,9,12,9,14916165,2);t(0,11,0,128,8,72,16775401,3);for(let A of[-1,1])t(0,26,A*36,132,32,8,6867658,3),t(A*63,26,0,8,32,74,6867658,3),t(0,43,A*36,139,6,10,16775401,2),t(A*64,43,0,11,6,69,16775401,2),t(0,37,A*40,128,2,1,16775401),t(A*67,37,0,1,2,72,16775401),t(A*14,24,40.5,3,3,1,16775401,0,.78);s(0,24,41,8,16767606),t(-42,55,-36,5,22,5,14916165,1),t(-42,66,-27,5,5,21,14916165,1);for(let A of[-52,-32])t(A,49,-36,6,6,6,A===-52?16750491:7986419,1)},"wash");let M=i(54,64,40,0,()=>t(0,-.5,0,4,1,4,7986419)),w=i(96,15,57,0,()=>{t(0,-1,0,120,2,65,7986419);for(let A=0;A<43;A++){let N=3+A*17%9;t(-53+A*37%106,1,17+A*13%11,N,N*.85,N,A%3?16775401:12973823,1.4)}for(let A of[-51,51])for(let N=0;N<6;N++)t(A+N%3,1,-26+N*7,10,6+N%4,9,16775401,2)}),E=i(135,0,58,0,()=>{t(0,4,0,13,9,15,16759598,2),t(0,11,4,11,10,10,16766037,2),t(0,10,10,6,3,4,16742444);for(let A of[-3,3])t(A,12,9,1.6,2,1,4338481)}),R=Array.from({length:16},(A,N)=>i(47+N*19%100,0,51+N*29%31,0,()=>{t(0,0,0,3,3,3,N%2?16775401:11528959,1,0,!0)}));t(96,1,137,93,1.8,59,3245460,1),t(96,2,137,89,1,55,9495001);for(let A of[114,160])for(let N=0;N<11;N++)t(56+N*8,2.6,A,5,.4,5,16775401,0,0,!1,0,.785);for(let A of[26,42])t(A,2,144,12,4,26,16775401,2),t(A,6,139,13,7,13,16750491,2),t(A,9.5,139,5,1,5,16775401);let y=i(0,0,0,0,()=>{t(0,0,0,30,14,6,16775401,2);for(let A of[-11,11])t(A,0,3.1,2,13,1,6867658)}),_=i(161,0,127,-Math.PI/2,()=>{e(0,0,58,52);for(let A of[-1,1]){for(let N of[-1,1])t(A*15,13,N*12,5,26,5,12153934,1);t(0,10,A*12,30,3,3,14128735),t(A*15,10,0,3,3,24,14128735)}t(0,25,0,40,5,35,12153934,2),t(0,28,0,42,4,36,16763790,2),t(0,23,17,10,6,2,15576160,1),s(0,24,19,3,16775401)},"change"),T=i(0,0,0,0,()=>{},"change"),b=i(0,0,0,0,()=>{t(0,3,0,33,6,24,16775401,2),t(0,8,0,31,5,23,10741472,2);for(let A of[-9,9])t(A,8,11.5,2,4,1,16775401);for(let A of[-7,6])t(A,15,0,11,10,21,A<0?16775401:16750491,3),t(A,15,10.5,7,6,1,A<0?6867658:16761279,2),t(A,15,11.2,4,3,1,16775401,1)},"change"),I=[!1,!0].map(A=>i(0,0,0,0,()=>{let N=A?4685533:3160171;t(0,4,0,32,8,23,N,2),t(0,8,0,30,2,23,16775401,1),t(0,12,0,26,7,20,N,2),t(0,13,10,10,6,1,16775401);for(let z of[-1,1])t(4*z,14,11,7,4,2,8041199,0,z*.25);if(A)t(0,18,0,20,6,16,5801178,2),t(0,16,0,21,2,17,16775401);else for(let z=-3;z<=3;z++)t(z*3,17,4-.5*z*z,3.4,4,6,16775401,1)},"change"));T.add(b,...I);let D=Array.from({length:12},(A,N)=>i(0,0,0,0,()=>s(0,0,0,3+N%3,N%2?16775401:16764519,!0)));return{stack:T,linen:b,clothes:I,sparkles:D,cut:(A,N,z)=>{f.visible=A,v.visible=N,x.visible=z},towel:y,animate(A,N,z){w.visible=N>.01,w.position.y=15+23*N,M.visible=z,M.scale.y=64-w.position.y,E.position.y=w.position.y+N*Math.sin(A*3),E.rotation.y=-.51+.15*Math.sin(A*2),R.forEach((H,q)=>{let L=(A*.42+q*.379)%1;H.visible=N>.85,H.position.y=39+L*56,H.scale.setScalar(Math.sin(Math.PI*L)*N),H.rotation.z=A+q})}}}function z1(i,t,e){let{room:n,cut:s,animate:r,towel:o,stack:a,linen:l,clothes:c,sparkles:h}=i.furnish(k1,192,576,Math.PI),d=an(!1),u=new sn(d),m={};n.add(d),d.scale.setScalar(1.46);for(let H of d.children)H.isMesh&&H.name!=="Xihe"&&(H.visible=!1);d.getObjectByName("SleepFace").visible=!1;for(let H of d.animations){let q=m[H.name]=u.clipAction(H);q.play(),q.weight=0,q.paused=!0}let g=d.getObjectByName("Xihe"),S=an(!1,B1),p=S.getObjectByName("Xihe");p.name="BathWrap",p.bind(g.skeleton,g.bindMatrix),d.add(p);let f=new Vt(new we(80,43),new he({map:t,transparent:!0,depthWrite:!1,color:3417164,opacity:.45}));f.rotation.x=-Math.PI/2,n.add(f);let x={idle:[1/0,"","\u70B9\u5C0F\u51F3\u6362\u6D74\u5DFE\uFF0C\u6216\u76F4\u63A5\u70B9\u6D74\u7F38\u6CE1\u6FA1"],approach:[1.75,"change","\u8D70\u5230\u5C0F\u51F3\u65C1"],change:[2.1,"ready","\u62FF\u8D77\u6D74\u5DFE\uFF0C\u6362\u4E0B\u8863\u670D"],ready:[1/0,"","\u6D74\u5DFE\u6362\u597D\u4E86 \xB7 \u53EF\u4EE5\u6CE1\u6FA1\u4E86"],fill:[3,"enter","\u6B63\u5728\u653E\u6E29\u6C34"],enter:[1.9,"soak","\u6162\u6162\u8DE8\u8FDB\u6D74\u7F38"],soak:[10,"exit","\u963F\u6C50\u5728\u6CE1\u6CE1\u91CC\u653E\u677E"],exit:[1.9,"dry","\u8D77\u8EAB\uFF0C\u56DE\u5230\u811A\u57AB\u4E0A"],dry:[2.7,"back","\u64E6\u5E72\u6C34\u73E0\uFF0C\u6392\u6389\u6D17\u6FA1\u6C34"],back:[.95,"dress","\u56DE\u5230\u5C0F\u51F3\u65C1"],dress:[2.1,"idle","\u6362\u56DE\u8863\u670D\uFF0C\u6536\u597D\u6D74\u5DFE"]},v=os(84,222,-.36),M=[121,127,1.57],w="idle",E=0,R=!1;function y(H){w=H,E=0}function _(H){H==="light"?e(!0):w==="idle"?(R=H==="wash",x.approach[0]=v.approach(M,74),y("approach")):w==="ready"?y(H==="wash"?"fill":"dress"):w==="soak"&&H==="wash"&&y("exit")}let T=kt.smootherstep;function b(H,q){E+=H,w==="approach"&&E>=x.approach[0]&&v.stand(...M),E>=x[w][0]&&y(w==="change"&&R?"fill":x[w][1]);let L=E/x[w][0],$=w==="enter"?L:w==="soak"?1:w==="exit"?1-L:0,st=w==="change"||w==="dress",ct=w==="change"?L>=.5:w==="dress"?L<.5:["ready","fill","enter","soak","exit","dry","back"].includes(w);for(let yt of d.userData.slippers||[])yt.visible=!ct&&yt.userData.on;g.visible=!ct,p.visible=ct;let pt=T($,.19,.72),Ct=T($,.7,1),[Tt,at,xt]=w==="approach"?v.sample(T(L,0,1),M):v.at,ot=w==="idle"||w==="approach"?0:1,O=w==="fill"?T(L,0,.4):w==="back"?1-T(L,0,1):["enter","soak","exit","dry"].includes(w)?1:0,Z=["approach","back"].includes(w)||w==="fill"&&L<.4,tt=w==="dry"&&L<.75,it=Math.min(L/.75,1);for(let[yt,wt]of Object.entries(m)){let B=yt==="Seated"?Ct:yt===(st?"Cuddle":tt?"TeaTime":Z?"Walk":"Idle")?1-Ct:0;wt.weight=kt.lerp(wt.weight,B,H?1-Math.exp(-H*25):1),wt.time=yt==="Cuddle"?L*5.199:yt==="TeaTime"?it*4.799:q*(Z?2:1)%wt.getClip().duration}u.update(0);let V=ot-O;d.position.set(94+27*V-10*(1-ot),1.6+ot*1.1+13*pt+48*(T($,0,.32)-T($,.56,.9)),222-88*ot-7*V-78*pt);let G=-.36+1.93*V;ot||(d.position.set(Tt,1.6+1.1*T(222-at,0,95),at),G=xt),w==="fill"&&(G=1.57+1.57*T(L,0,.36)),w==="enter"&&(G=3.14-3.5*T($,.46,.94)),st&&(G-=1.56*(T(L,.27,.48)-T(L,.52,.73))),d.rotation.y=G,f.position.set(d.position.x,d.position.z<164?2.86:1.14,d.position.z);let j=Ct>.8||q%5>4.88?"blink":w==="dry"?"happy":"calm",et=ct?S:d;j!==et.userData.face&&(et.expression(j),et.userData.face=j);let Q=st?T(L,.04,.29)-T(L,.71,.96):0,U=st?Math.sin(Math.PI*T(L,.27,.73)):0;l.visible=!ct,c.forEach((yt,wt)=>yt.visible=ct&&wt===+!!d.userData.winter),a.position.set(161+(121+19*Math.sin(G)-161)*Q,30+1.5*Q,127+19*Math.cos(G)*Q),a.rotation.y=-Math.PI/2+(G-Math.PI/2)*Q,a.scale.setScalar(1-.38*Q-.61*U),h.forEach((yt,wt)=>{if(yt.visible=U>.01,!yt.visible)return;let vt=wt*2.4+L*5;yt.position.set(121+29*Math.sin(vt),15+wt*5+10*L,127+29*Math.cos(vt)),yt.rotation.y=-1.22,yt.scale.setScalar(U)}),o.visible=tt;let mt=T(L,0,.21)-T(L,.56,.75);o.position.set(94-6*mt,34+mt*(4+11*T(it,.24,.45)*(1-T(it,.61,.8))+1.5*Math.sin(12*E)),d.position.z+17+mt*2),o.rotation.y=-.36,o.scale.setScalar(.01+.99*mt),r(q,w==="fill"?L:w==="dry"?1-T(L,0,.87):["enter","soak","exit"].includes(w)?1:0,w==="fill")}let I=H=>document.querySelector("[data-bath="+H+"]"),D=I("wash"),A=I("light"),N=I("change");for(let H of["wash","light","change"])I(H).onclick=()=>_(H);function z(){document.documentElement.dataset.wrap=String(p.visible),document.documentElement.dataset.bath=w;let H=w==="fill"?" \xB7 "+Math.round(100*E/3)+"%":w==="soak"?" \xB7 "+Math.ceil(10-E)+" \u79D2":"";document.querySelector("#hint").textContent=x[w][2]+H,N.disabled=w!=="idle"&&w!=="ready",N.textContent=w==="change"||w==="dress"?"\u66F4\u8863\u4E2D":p.visible?"\u6362\u56DE\u8863\u670D":"\u6362\u6D74\u5DFE",D.textContent=w==="soak"?"\u7ED3\u675F\u6CE1\u6FA1":w==="fill"?"\u653E\u6C34\u4E2D":"\u6CE1\u6FA1",D.disabled=N.disabled&&w!=="soak",A.textContent=e()?"\u5F00\u706F":"\u5173\u706F"}return b(0,0),{enter:v.stand,room:n,fish:d,wrapUp(){w==="ready"&&_("change"),w==="soak"&&_("wash")},action:_,cut:s,ui:z,update:b,show(H){d.visible=H,f.visible=H&&d.position.z>112},leave(){y("idle"),b(0,0)},get active(){return w!=="idle"}}}var V1={crown({loft:i,box:t}){i([[62,19,16,-.6],[60,24,20,-.5],[56.4,26.4,23]],10261478,13222399,6773674,.22),i([[56.9,26.7,23.5],[54.7,27,23.8]],16775145,16775145,13222399,.19),i([[65,9,10,-1,6],[63,15,13,-1,3],[61,20,17,-.6,0]],13222399,13222399,10261478,.23),t(10,63,0,9,5,8,10261478,-24),t(14,60,0,5,6,6,16775145,12);for(let e of[-7,1,8])t(e,58.6,10.95,2.4,.8,.45,16775145),t(e,58.6,10.95,.8,2.4,.45,16775145);t(-3.5,56,12.1,2.5,2.5,.7,16763492,45)},body({part:i,loft:t,box:e}){i("Dress",0,26,0),e(0,38,0,7,5,7,16768716),t([[37,12.4,9],[34,14,10],[26,13,9.8],[19,16,11.6]],10261478,13222399,6773674),t([[20,16.2,11.9],[18.7,16.4,12]],16775145,16775145,13222399);for(let n of[-1,1])e(2.65*n,35.4,5,6.4,2.6,1.6,16775145,n*28);e(0,27,5.45,.55,13,.6,13222399);for(let n of[23,27,31])e(0,n,5.9,1.35,1.35,.68,16763492,45);e(4.2,26,5.4,4.7,4.3,1,13222399),e(4.2,28,6,4.8,.85,.6,16775145),e(4.2,26,6,1.6,1.6,.65,16763492,45);for(let n of[-1,1]){i(n>0?"Arm_L":"Arm_R",n*7,35,0);let s=(r,o,a,l)=>e(n*(7.7+(35-r)*.258),r,0,o,a,o+.4,l,n*14.45);s(32.1,5.6,8.6,10261478),s(35.4,5.8,2,13222399),s(32.4,5.74,.7,16775145),s(31.3,5.74,.55,16775145),s(26,5.6,6.8,10261478),s(23.6,5.9,1.9,16775145),s(21.5,3.86,3.3,16768716),i(n>0?"Leg_L":"Leg_R",n*3,13,0),e(n*3,12,0,5.49,17,5.75,13222399),e(n*3,5.4,0,5.6,.8,5.9,10261478),e(n*3,4,0,5.6,1.3,5.9,16775145),e(n*3,1.55,.85,4.95,4.04,6.9,16775145),e(n*3,1.2,3.55,5,2.9,1.8,10261478)}}};var so=9457477,Pn=16300949,Be=16773596,nn=16234842,ur=15042211,Jd=11373256,ro=7558808,ma=5540546,jd=8510158,$d=16776438;function G1({sub:i,box:t,tex:e,card:n,shade:s,star:r,glow:o,pot:a,books:l,vine:c,fairy:h}){let d=e(210,112,(_,T,b)=>{for(let[I,D]of[[0,"#81659d"],[2,"#ccaac9"],[4,"#fff2ca"],[6,"#a589ca"],[10,"#e5cbec"],[12,"#c7afdf"]]){_.fillStyle=D;for(let A=I;A<b-I;A++){let N=Math.max(0,11-Math.min(A-I,b-I-A));_.fillRect(I+N,A,T-2*(N+I),1)}}for(let I=0;I<5;I++)for(let D=0;D<10;D++){let A=19+18*D+8*(I%2),N=21+17*I;_.fillStyle=(D+I)%2?"#e9d2ea":"#ffefcc",_.fillRect(A-3,N-1,7,2),_.fillRect(A,N-4,1,8)}for(let I=16;I<200;I+=8)for(let D of[8,103])_.fillStyle="#ffeaca",_.fillRect(I,D,4,1)}),u=n(-20,.78,30,156,135,d);u.rotation.x=-Math.PI/2,u.receiveShadow=!0,u.material.alphaTest=.55;for(let _=-95;_<=55;_+=4)t(_,.44,99,2.3,.7,4,Be);let m,g,S=[];i(-18,0,-33,0,()=>{s(0,0,127,142,.7,1);for(let A of[-35,35])for(let N of[-45,45])t(A,5,N,8,10,8,so,.75),t(A,4,N,8.6,2,8.6,nn);t(0,12,0,87,11,105,ro,1.5),t(0,11,0,88,1.8,106,Pn,.75),t(0,18.6,0,84,8,102,Be,2),t(0,19,0,84.5,1,102.5,16766421,.5),t(0,32,-51,89,54,7,ro,1);for(let A=-5;A<=5;A++){let N=74-.8*A*A;t(A*7.6,N/2,-50,7.7,N,7,ro),t(A*7.6,N/2+4,-46,7.6,N-12,4,Jd,1.1),t(A*7.6,N-1,-48,7.8,2.3,8.8,Pn,.44);for(let z=0;z<2;z++)t(A*7.6,34+(A%2===0?1:0)*7+z*13,-43.88,2.2,2.2,1.15,Be,.3,.78)}for(let A of[-1,1])t(42*A,33,-50,6,58,9,ro,.9),t(42*A,60,-50,7,5,10,Pn,.46),r(42*A,67,-50,6,nn),t(31*A,31,-34,18,18,10,A===-1?ur:jd,2,.17*A,!1,-.19),r(31*A,31,-28,5,Be);for(let A=-3;A<=3;A++)t(A*2.8,65-.67*A*A,-42,2.65,10-.5*A*A,3,Math.abs(A)%2?Be:Pn,.55,-.18*A);t(0,58,-40,5,5,3,nn,1.3,.78),t(0,24.4,-20,45,5,29,15777746,1.45),t(0,26.6,-20,42,4.1,26,Be,1.85);for(let A of[-1,1])t(18*A,28.6,-20,1.45,.42,24,Pn);let _=54,T=44.5;for(let A of[8,10])t(0,A,_+.04,84,.75,.25,Be);for(let A=-6;A<=6;A++)r(A*6,16,_+.16,1.73,A%2?nn:Be);g=i(0,0,_,0,()=>{for(let A of[-1,1]){for(let N of[8,10])t(A*(T+.04),N-25,-25.5,.25,.75,47,Be);for(let N=0;N<6;N++)t(33*A,2.36,-5-N*7.5,1,.32,3,Be),t(33*A,2.38,-5-N*7.5,3,.32,1,Be)}});let b=new me(T*2,21.25,51,44,6,26),I=b.attributes.position;for(let A=0;A<I.count;A++){let N=I.getX(A),z=I.getZ(A),H=I.getY(A),q=Math.max(0,Math.abs(N)-T+3),L=Math.max(0,z-22.5),$=1-3/Math.max(3,Math.hypot(q,L)),st=Math.max(q,L)/3;I.setXYZ(A,N-Math.sign(N)*$*q,H-(H>10?2*st**2:0),z-$*L)}let D=new Vt(b,new de({color:10392280,roughness:1,flatShading:!0}));D.receiveShadow=!0,D.position.set(0,-8.375,-25.5),g.add(D);for(let A of g.children)A.userData.flat=A.geometry.attributes.position.array.slice();for(let A=-6;A<=6;A++)S.push(i(A*5.9,0,0,0,()=>{t(0,0,0,6.55,4.8,9.4,15655930,.54),t(0,2.4,3,6.6,.8,1.2,nn)}));m=i(0,0,0,0,()=>{for(let A of[-1,1])t(A*12,.25,-4,1,.43,4,Be),t(A*12,.25,-4,4,.45,1,Be),t(A*12,.25,4,1,.43,3,nn),t(A*12,.25,4,3,.45,1,nn);t(-2,.25,0,15,.55,9,ma),t(-2,.28,0,12,.65,11,ma),t(-2,.58,4,12,.5,3,Be),t(6,.5,0,6,.6,4,ma),t(10,.52,-3,3,.72,6,ma),t(12,.52,-3,4,.72,2,ma),t(-6,.74,0,1.5,.53,1.5,ro),t(-6,.85,1.6,2,.36,.8,ur)})},"sleep");for(let _ of[-1,1])i(-18+_*63,0,-68,0,()=>{s(0,0,47,41,.6,.23);for(let T of[-11,11])t(T,5,0,4,9,17,so);t(0,16,0,30,22,24,so,.73);for(let T of[11,21])t(0,T,12,27,9,2,Pn,.65),t(0,T,14,5,2.3,2,nn,.45);if(t(0,28,0,33,3.3,26,Be,.6),_===-1)a(-4,30,1,8,Jd,!0),l(4,29.7,3,3,11);else{t(0,31,0,17,3,14,ro,.61),t(0,34,0,10,3,8,nn,.5);for(let T=-6;T<=6;T++){let b=Math.sqrt(43-T*T)*1.86,I=Math.min(b,5-Math.sqrt(Math.max(0,35-(T-.85)**2))*1.83);t((I-b)/2,48+T*2,0,b+I,2.07,5,16768385,.28,0,!0)}r(6,50,0,4,16770724,!0),o(-2,48,4,16761446,48,238)}},_===1?"light":"sleep");let p=i(-18,0,-86,0,()=>{t(0,115,0,119,2.6,3,nn,.5);for(let _ of[-1,1]){for(let T=0;T<6;T++){let b=_*(44+T*2.4);t(b,90,2+T%2*2.4,3.4,48,3,T%2?14394576:15974106,.55,_*.12),t(b+_*2,48,2+T%2*2.4,3.45,40,3,T%2?14394576:15974106,.48,-_*.25)}t(_*52,68,3,14,4.7,10,Pn,.7),r(_*52,68,9,4,nn)}for(let _=-10;_<=10;_++){let T=7+Math.round(7*Math.abs(Math.sin(_*.46)));t(_*5,115-T*.5,2,5.2,T,5,14657236),t(_*5,115-T,3,5.25,1.7,5.8,Be)}h(-47,103,8,94,11);for(let _=-2;_<=2;_++){let T=_%2?8:16;t(15*_,97-T/2,6,.48,T,1,Pn),r(15*_,97-T,6,3.2,16767608,!0)}});i(70,0,-13,-Math.PI/2,()=>{s(0,0,102,54,.57,1),t(0,49,0,76,92,30,so,1.7),t(0,95,0,81,6,34,Pn,1),t(0,5,0,78,7,33,Pn,.6);for(let _ of[-1,1]){let T=18.4*_;t(T,52,15,35,81,3,Be,1.4),t(T,57,17,29,63,2,11841759,.9),t(T,57,18,25,59,1,14603514,.67),t(T,18,17,29,9,2,Pn,.7),t(T,18,19,6,2,2,nn),t(7*_,49,20,4,5,4,nn,1),r(T,72,19,6,_>0?ur:ma),t(32*_,99,0,6,5,6,nn,.76,.78)}a(-21,98,1,8,jd),c(-21,101,18,8),t(9,104,0,23,12,16,ur,.8),t(9,110,0,25,3,18,Be,.7),t(9,104,9,4,13,1,Pn)},"dress").scale.x=.93,i(-97,0,87,0,()=>a(0,0,0,13,Pn,!0));let f=i(-112,0,-42,Math.PI/2,()=>h(-43,115,0,88,11)),x=i(26,0,-88,0,()=>{h(13,112,3,42,6),c(46,109,10,9)}),v,M=[];i(-97,0,29,Math.PI/2,()=>{s(0,0,100,58,.49,.16);for(let _ of[-1,1])t(_*28,6,0,6,12,22,so,.44);t(0,21,0,70,24,31,so,1),t(0,33,0,74,4,34,Pn,.61);for(let _ of[-1,1]){t(_*23,21,16,20,19,2,ro);for(let T=-3;T<=3;T++)t(_*23+T*2.7,21,17,1.1,18,1.65,Pn)}l(-10,11,14,7,15),t(-5,38,0,39,6,28,ur,1),t(-5,42,0,37,2,26,Be,.43),t(-5,55,-16,39,25,3,ur,.7,0,!1,-.17),t(-5,55,-14,34,20,1,Pn,.5,0,!1,-.17),r(-5,56,-12,6,Be),v=i(-9,44,0,0,()=>{for(let _=-5;_<=5;_++)t(0,0,_*2,2*Math.sqrt(34-_*_)*1.9,1.6,2.1,3155017);t(0,1,0,7,.8,7,ur,.42),t(0,2,0,1.6,2,1.6,nn),t(5,1,4,2,.5,3,Jd)}),t(9,46,-5,3,5,4,so),t(6,49,1,2,2,15,nn,0,0,!1,0,-.48),a(25,35,0,8,jd,!0);for(let _=0;_<3;_++)M.push(i(0,0,0,0,()=>{let T=[ur,16767342,Be][_];t(0,0,0,4,3,2,T,.4,0,!0),t(1.5,3,0,1.3,7,1,T,0,0,!0),t(3,6,0,4,1.5,1,T,0,0,!0)}))},"music");let w=i(-18,28,10,0,()=>{t(0,1.5,0,21,3,14,9339853,1),t(0,3.3,0,21,1,14,Be,.45),t(0,5.5,0,20,3.5,13,13222399,1);for(let _ of[-1,1])t(_*6,7.8,0,4,2,12,10261478,.6);t(0,7.6,0,2,.9,2,nn,0,0,!1,0,.785)},"sleep"),E=[!1,!0].map(_=>i(-52,27.5,14,0,()=>{let T=_?5467563:2501977,b=_?9:6;t(0,1.4,0,16,2.8,11,2239058,.6),t(0,3,0,16,.6,11,Be,.22),t(0,(b+3)/2,0,16,b-3,11,T,.7),t(0,b+.2,1,7,.6,8,_?10206701:$d,.25);for(let I of[-1,1])t(I*5.6,b+.5,0,4,1.6,10,T,.5),t(I*5.6,b+.6,3.5,4.2,1.8,1.6,_?$d:nn,.25),t(I*2.5,b+1,-3,5,_?3:1.4,3,_?$d:4280719,.5,.18*I);t(0,b+1.6,-2.8,2,1,2,nn,.2)},"sleep")),R=Array.from({length:10},(_,T)=>i(0,0,0,0,()=>r(0,0,0,T%3+1.8,T%2?Be:nn,!0))),y=-1;return{folded:w,clothes:E,glints:R,cut(_,T){p.visible=x.visible=_,f.visible=T},animate(_,T,b){let I=kt.smootherstep(T,.67,.99),D=24.1*I+Math.sin(_*1.18)*.31*I,A=19+35*I,N=z=>1-kt.smoothstep(Math.abs(z),13,39);if(g.position.y=25,g.scale.z=A/51,D!==y)for(let z of g.children){let H=z.geometry.attributes.position,q=z.userData.flat;for(let L=0;L<H.count;L++){let $=q[3*L],st=q[3*L+2]+z.position.z,ct=kt.smoothstep(-st,0,23),pt=kt.smoothstep(q[3*L+1]+z.position.y,-3,2);H.setY(L,q[3*L+1]+D*N($)*ct*pt)}H.needsUpdate=!0,z.geometry.computeVertexNormals(),z.geometry.computeBoundingSphere()}y=D;for(let z of S){let H=z.position.x;z.position.y=26.5+(D-1.25*I)*N(H),z.position.z=54-A+1+4.75*I,z.rotation.z=Math.atan((D-1.25*I)*(N(H+3)-N(H-3))/6),z.scale.x=1/Math.cos(z.rotation.z)}m.position.set(0,27.42+D,54-A*.54),v.rotation.y=b?_*2:0,M.forEach((z,H)=>{let q=(_*.45+H/3)%1;z.visible=b,z.position.set(-10+Math.sin(q*6.28)*10,53+q*27,11),z.scale.setScalar(Math.sin(q*Math.PI)),z.rotation.z=Math.cos(q*6)*.29})}}}var as,Gc,H1,dr=0;function Kd(i){if(!i)return clearInterval(H1),as&&Gc.gain.setTargetAtTime(0,as.currentTime,.055),!1;try{let s=function(o,a,l){let c=as.createOscillator(),h=as.createGain();c.frequency.value=440*2**((o-69)/12),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(l,a+.02),h.gain.exponentialRampToValueAtTime(2e-4,a+1.85),c.connect(h),h.connect(Gc),c.start(a),c.stop(a+1.86)},r=function(){let o=as.currentTime;for(n<o&&(n=o);n<o+.24;)t[dr]&&s(t[dr],n,.56),dr%6===0&&s(e[dr/6],n,.64),dr%6===3&&s(e[Math.floor(dr/6)]+7,n,.31),n+=.365,dr=(dr+1)%t.length};as??=new AudioContext,as.resume(),Gc=as.createGain(),Gc.gain.value=.075,Gc.connect(as.destination);let t=[76,79,83,81,79,76,74,76,79,71,null,74,72,76,79,83,86,84,83,79,76,74,null,71,69,72,76,79,81,79,78,74,71,67,null,69,72,74,76,79,76,74,71,74,67,72,null,null],e=[48,55,53,52,50,55,53,48],n=as.currentTime+.04;return r(),H1=setInterval(r,130),!0}catch{return!1}}var yM=i=>document.querySelector(i),cs=kt.smootherstep;function W1(i,t,e,n,s,r,o=()=>!1){let{room:a,animate:l,cut:c,folded:h,clothes:d,glints:u}=i.furnish(G1,164,130,0),m=1.46/1.09;a.scale.setScalar(m);let g=an(!1),S=new sn(g),p={};a.add(g),g.scale.setScalar(1.09),g.userData.action="wave";for(let O of g.children)O.isMesh&&O.name!=="Xihe"&&(O.visible=!1);g.getObjectByName("SleepFace").visible=!1;for(let O of g.animations){let Z=p[O.name]=S.clipAction(O);Z.play(),Z.weight=0,Z.paused=!0}let f=new Vt(new we(61,35),new he({map:t,transparent:!0,depthWrite:!1,color:3417164,opacity:.5}));f.rotation.x=-Math.PI/2,a.add(f);let x=[g,...e].map(O=>{let Z=O.getObjectByName("Xihe"),tt=G=>{let j=G.getObjectByName("Xihe");return[j.geometry,j.material,G.expression]},it=tt(O),V;return G=>{G&&!V&&(V=tt(an(!0))),O.userData.winter=G,[Z.geometry,Z.material,O.expression]=G?V:it,O.expression("calm"),O.userData.mood=O.userData.face=null}});r(g);let v=g.getObjectByName("Xihe"),M=an(!1,V1),w=M.getObjectByName("Xihe");w.name="Pajamas",w.bind(v.skeleton,v.bindMatrix),g.add(w);let E=os(-40,68,.28),R=[-18,44,Math.PI],y=1,_="Idle",T=0,b=0,I=!1,D=!1,A=!1,N=!1,z=[31,16,Math.PI/2],H=!1,q=!1,L=!1;function $(O){O!==D&&(D=O,x.forEach(Z=>Z(D)),s())}function st(O){O!==H&&(O&&(q=D),H=O,$(O||q))}let ct=()=>["Closet","Outfit","Walk","LieDown","Wake","Sleep","ChangeIn","ChangeOut"].includes(_);function pt(O){T=0,_=O}function Ct(O){if(O==="music"){I=Kd(!I);return}if(O==="light"){n(!n());return}if(O==="dress"&&!ct()&&!H){L=!D,y=E.approach(z,64,E.at[0]<10?[[30,55]]:[]),pt("Closet");return}if(!(O!=="wave"&&O!=="sleep")){if(_==="Sleep"){n(A),pt("Wake");return}if(ct()){(_==="Walk"||_==="ChangeIn"||_==="LieDown")&&(N=!0);return}if(O==="wave"){pt("Wave");return}A=n(),y=E.approach(R,64,E.at[1]<35?[[31,44]]:[]),pt("Walk")}}function Tt(){I&&(I=Kd(!1)),ct()&&(n(A),N=!1,b=0,pt("Idle"),at(0,0))}function at(O,Z){T+=O;let tt=_==="ChangeIn"||_==="ChangeOut",it=_==="Closet"?"Walk":tt||_==="Outfit"?"Cuddle":_,V=_==="Outfit"?2.1:tt?3.4:it==="Walk"?y:p[it].getClip().duration,G=Math.min(T/V,1),j=it==="Walk",et=["Idle","Walk","Sleep"].includes(it);for(let[F,Y]of Object.entries(p))Y.weight=kt.lerp(Y.weight,+(F===it),O?1-Math.exp(-O*24):1),F===it&&(Y.time=et?T*(j?2:1)%Y.getClip().duration:G*(Y.getClip().duration-1e-4));S.update(0),b=_==="Sleep"?1:_==="LieDown"?G:_==="Wake"?1-G:0;let Q=cs(b,0,.34),[U,mt,yt]=j?E.sample(G,_==="Closet"?z:R):E.at;g.position.set(U,1.32+16.18*Q+10*Math.sin(Math.PI*Q),mt-44*Q-33*cs(b,.27,.74)),g.rotation.y=["LieDown","Sleep","Wake"].includes(_)?0:yt;let wt=_==="ChangeIn"?G:_==="ChangeOut"?1-G:0,vt=tt?wt>=.5:["LieDown","Sleep","Wake"].includes(_);_==="ChangeOut"&&!vt&&w.visible&&o()&&$(!0),v.visible=!vt,w.visible=vt;for(let F of g.userData.slippers||[])F.visible=!vt&&F.userData.on;if(tt){let F=cs(wt,.22,.53);g.rotation.y=Math.PI*(1-F)-2.35*(cs(wt,.53,.73)-cs(wt,.83,1))}let B=cs(wt,.04,.31),C=cs(wt,.32,.49);h.visible=!vt,h.position.set(-18+Math.sin(g.rotation.y)*13*B,28-5*B+6*C,10+(34+Math.cos(g.rotation.y)*13)*B),h.scale.setScalar(1-.99*C);let P=tt?cs(wt,.66,.84):1;d.forEach((F,Y)=>{if(F.visible=vt&&Y===Number(D),!F.visible)return;let K=13*(1-P);F.position.set(-18-34*P+Math.sin(g.rotation.y)*K,22+5.5*P+8*Math.sin(Math.PI*P),44-30*P+Math.cos(g.rotation.y)*K),F.scale.setScalar(tt?cs(wt,.5,.59):1)}),u.forEach((F,Y)=>{let K=Y*2.4+wt*5,lt=Math.sin(Math.PI*cs(wt,.29,.71));F.visible=lt>.01,F.visible&&(F.position.set(-18+23*Math.sin(K),6+Y*5+10*wt,44+22*Math.cos(K)),F.scale.setScalar(lt))}),f.position.set(g.position.x,1.1,g.position.z);let W=b>.58||Z%5.2>5.08?"blink":_==="Wave"?"happy":"calm",J=vt?M:g;W!==J.userData.face&&(J.expression(W),J.userData.face=W),_==="LieDown"&&G>.53&&n(!0),l(Z,b,I),_==="Outfit"&&G>=.5&&$(L),G===1&&(_==="Closet"?(E.stand(...z),pt("Outfit")):_==="Outfit"?pt("Idle"):j?(E.stand(...R),pt("ChangeIn")):_==="ChangeIn"?pt("LieDown"):_==="ChangeOut"?pt("Idle"):_==="LieDown"?(pt("Sleep"),N&&(N=!1,Ct("sleep"))):_==="Wake"?pt("ChangeOut"):_==="Wave"&&pt("Idle"))}let xt=Object.fromEntries([...document.querySelectorAll("[data-bed]")].map(O=>[O.dataset.bed,O]));for(let[O,Z]of Object.entries(xt))Z.onclick=()=>Ct(O);function ot(){let O={Closet:"\u8D70\u5230\u8863\u67DC\u524D",Outfit:"\u6362\u597D\u8863\u670D\uFF0C\u6536\u8D77\u539F\u6765\u7684\u90A3\u5957",Idle:"\u70B9\u8D1D\u58F3\u5E8A\u4F11\u606F \xB7 \u70B9\u8863\u67DC\u6362\u88C5",Wave:"\u963F\u6C50\u5411\u4F60\u6325\u6325\u624B",Walk:"\u8D70\u5230\u5E8A\u8FB9\u62FF\u7761\u8863",ChangeIn:T>2?"\u628A\u6362\u4E0B\u7684\u8863\u670D\u53E0\u5728\u5E8A\u5C3E":"\u6362\u4E0A\u661F\u661F\u7761\u8863",ChangeOut:D||o()?"\u7A7F\u4E0A\u51AC\u88C5\uFF0C\u53E0\u597D\u7761\u8863":"\u6362\u56DE\u5E38\u670D\uFF0C\u53E0\u597D\u7761\u8863",LieDown:"\u8EBA\u4E0B\u6765\uFF0C\u76D6\u597D\u88AB\u5B50",Sleep:"\u963F\u6C50\u7761\u7740\u4E86 \xB7 \u70B9\u5E8A\u6216\u963F\u6C50\u53EB\u9192\u5979",Wake:"\u6380\u5F00\u88AB\u5B50\uFF0C\u8D77\u5E8A\u5566"};yM("#hint").textContent=O[_],xt.sleep.textContent=_==="Sleep"?"\u8D77\u5E8A":"\u7761\u89C9",xt.wave.disabled=ct(),xt.dress.disabled=ct()||H,xt.sleep.disabled=ct()&&_!=="Sleep",xt.dress.textContent=H?"\u96EA\u5929\u51AC\u88C5":D?"\u6362\u5E38\u670D":"\u6362\u51AC\u88C5",xt.music.textContent=I?"\u505C\u5531\u7247":"\u653E\u5531\u7247",xt.light.textContent=n()?"\u5F00\u706F":"\u5173\u706F",document.documentElement.dataset.folded=d[1].visible?"winter":d[0].visible?"day":h.visible?"pajamas":"none",document.documentElement.dataset.outfit=w.visible?"pajamas":D?"winter":"day",document.documentElement.dataset.bed=_}return at(0,0),{enter:E.stand,get sleeping(){return _==="Sleep"},get wearingCoat(){return H},get everyday(){return H?q:D},dress:$,weatherDress:st,room:a,fish:g,get inAction(){return _!=="Idle"},wake(){["Walk","ChangeIn","LieDown","Sleep"].includes(_)&&Ct("sleep")},cut:c,action:Ct,ui:ot,leave:Tt,show(O){g.visible=O,f.visible=O&&b<.1},update:at,get active(){return I||ct()}}}function X1(){let i=[];function t(e,n){let r=Math.round(86*n),o=e==="south";function a(){let g=document.createElement("canvas");return g.width=r,g.height=86,g}let l=a(),c=l.getContext("2d"),h=new Ts(l);h.colorSpace=Ve,h.magFilter=qe;function d(g,S){let p=a(),f=a(),x=p.getContext("2d"),v=o?381:569,M=()=>(v=v*16807%2147483647)/2147483647;function w(_,T,b,I,D){x.fillStyle=D,x.fillRect(Math.round(_),Math.round(T),Math.round(b),Math.round(I))}function E(_,T,b,I,D){for(let A=-I;A<=I;A++){let N=Math.round(b*Math.sqrt(1-(A/(I+.4))**2));w(_-N,T+A,N*2+1,1,D)}}let R=x.createLinearGradient(0,0,0,54);if(R.addColorStop(0,g?"#171d55":"#52b5f5"),R.addColorStop(.65,g?"#5657a0":"#a2e5ff"),R.addColorStop(1,g?"#ef9aa4":"#fff5ca"),w(0,0,r,86,R),g)for(let _=0;_<r/4;_++){let T=M()*r,b=M()*39;w(T,b,1,1,"#fff6db"),_%11===0&&(w(T-1,b,3,1,"#ffe1a5"),w(T,b-1,1,3,"#fff5ce"))}if(g&&!o||!g&&o){let _=r*(o?.36:.68);E(_,21,13,13,"#fff7ba30"),E(_,21,10,10,"#fff5b758"),E(_,21,8,8,g?"#fff8d6":"#fff5a6"),g&&E(_+3,18,6,6,"#343875")}x=f.getContext("2d"),v=o?367:799;for(let _=0;_<3;_++)for(let T=0;T<r;T+=2){let b=40+_*8+Math.sin(T/22+_*5+v)*6+Math.sin(T/9+_)*2;w(T,b,2,86,(g?["#565287","#323b72","#223957"]:["#94c6d6","#6eafa4","#478678"])[_])}for(let _=0;_<r;_+=4){let T=48+M()*10;for(let b=0;b<4;b++)w(_-b,T+b*2,2+b*2,5,g?"#24355b":"#36796a")}for(let _=0;_<r;_+=2){let T=58+3*Math.sin(_/27);w(_,T,2,35,S?g?"#8499bd":"#fbfaff":g?"#314b60":"#bddd71"),w(_,T+8,2,30,S?g?"#677fab":"#dceefb":g?"#23475a":"#88c75e")}if(!o)for(let[_,T,b]of[[.32*r,50,"#d76d50"],[.74*r,55,"#b85545"]]){w(_-8,T,16,10,g?"#9d7292":"#fff1bf"),w(_+4,T-10,3,9,"#8e5746");for(let I=0;I<8;I++)w(_-3-I,T-7+I,7+I*2,1,g?"#653951":b);for(let I of[-5,2])w(_+I,T+3,4,5,g?"#ffda75":"#42788b")}for(let _=0;_<25;_++){let T=r*(o?.53:.43)+Math.sin(_/8)*10;w(T-2-_*.4,61+_,4+_*.88,1,g?"#776680":"#f8d78e")}function y(_,T,b,I){let D=S?["#437987","#96b2c6","#edfaff"]:g?["#172946","#24405e","#35617c"]:I?["#ce7980","#fb9c9a","#ffd1bc"]:["#367656","#62aa4d","#a3d855"];w(_-2,T,5,26,g?"#24233e":"#885130");for(let[A,N]of[[0,0],[-.65,.13],[.63,.1],[.08,-.54]])for(let z=0;z<3;z++)E(_+A*b,T+N*b-z*3,Math.round(b*(.72-.08*z)),Math.round(b*(.65-.09*z)),D[z])}y(9,42,19,o),y(r-12,43,18,!o),o||(y(r*.19,54,11,!1),y(r*.82,50,12,!1));for(let _=2;_<r;_+=8){if(Math.abs(_-r*(o?.59:.49))<15)continue;let T=g?"#7894a2":"#fff0d2";w(_,65,3,13,T),w(_+1,64,1,1,T),w(_,69,9,2,T)}for(let _=0;_<(S?0:r);_++){let T=M()*r,b=74+M()*13;Math.abs(T-r*(o?.57:.47))<13||(w(T,b,2,6,g?"#163e43":"#429553"),_%3===0&&w(T-1,b-1,3,3,g?"#a790ad":["#ffd24c","#fff6d9","#ff9183"][_%5%3]))}return{sky:p,land:f}}let u=[d(!1),d(!0),d(!1,!0),d(!0,!0)],m="";return i.push(({night:g,wind:S,weather:p})=>{let f=p==="snow",x=p==="rain",v=p==="clear",M=Math.floor(S*(v?1.45:4)),w=[g,p,x||f?Math.floor(S*20):M].join("/");if(w===m)return;m=w;let{sky:E,land:R}=u[Number(g)+(f?2:0)];if(c.drawImage(E,0,0),!v){let y=c.createLinearGradient(0,0,0,60);y.addColorStop(0,g?"#222744":x?"#536e8a":f?"#95afd3":"#87aec9"),y.addColorStop(1,g?"#5d6583":x?"#b0c8da":"#eef8fa"),c.fillStyle=y,c.fillRect(0,0,r,86)}for(let y=0;y<Math.ceil(r/80)+1;y++){let _=(M+85*y+17)%(r+80)-40,T=12+y*13%22;c.fillStyle=g?"#858bc544":x?"#b3c8dd88":"#fffef5e8";for(let[b,I,D,A]of[[0,0,40,3],[6,-4,27,4],[13,-8,12,4],[-8,2,7,1]])c.fillRect(_+b,T+I,D,A)}if(c.drawImage(R,0,0),v||(c.fillStyle=x?"#24477661":f?"#b6cbed34":"#6277aa31",c.fillRect(0,0,r,86)),x||f)for(let y=0;y<r*.46;y++){let _=S*(x?100:12)*(1+y%7*.08),T=(y*47.7+_)%93-7,b=(y*63.33+r+(x?-T*.21:5*Math.sin(y+_*.13)))%r;c.fillStyle=x?"#d6efffbb":"#fffffff0",c.fillRect(Math.floor(b),Math.floor(T),f&&y%3===0?2:1,x?3:1),x?c.fillRect(Math.floor(b)-1,Math.floor(T)+3,1,2):y%3===0&&c.fillRect(Math.floor(b),Math.floor(T)+1,2,1)}h.needsUpdate=!0}),h}return{windowView:t,update(e){for(let n of i)n(e)}}}function q1(i){let t=new Li(new me,new he({transparent:!0,depthWrite:!1}),1950);t.frustumCulled=!1,i.add(t);let e=new De,n=r=>r-Math.floor(r),s=Array.from({length:t.count},(r,o)=>[1,2,3,4].map(a=>n(Math.sin((o+1)*a*48.315+a)*48392.23)));return(r,o,a,l)=>{let c=r==="rain";if(t.visible=a&&(c||r==="snow"),!!t.visible){t.material.color.setHex(c?12510975:16777215),t.material.opacity=c?.68:.96;for(let h=0;h<t.count;h++){let[d,u,m,g]=s[h],S=o*(c?260:28)*(1+.46*g),p=291-(S+290*m)%290;h%3?e.position.set(12+d*1416,p,584+u*440):e.position.set(980+d*(gi-38)+(c?.09*p:10*Math.sin(h+S*.04)),p,6+u*564);let f=1.35+h%3*.7;e.scale.set(c?.92:f,c?11:f,c?.92:f),(Math.abs(e.position.x-960-On.x)<130&&Math.abs(e.position.z-On.z)<120&&p<202||Ic(e.position.x-960,p,e.position.z)||c&&l&&p<l.y+103&&Math.hypot(e.position.x-960-l.x,e.position.z-l.z)<46)&&e.scale.setScalar(0),e.rotation.z=c?-.09:S*.01+h,e.updateMatrix(),t.setMatrixAt(h,e.matrix)}t.instanceMatrix.needsUpdate=!0}}}var Hc=new X;function yi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Hc.copy(t),Hc[n]=0,Hc.normalize();let c=.5*o/(o+a),h=1-Hc.angleTo(i)/l;return Math.sign(Hc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var zf=class i extends me{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new X,c=new X,h=new X(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,g=d.length/6,S=new X,p=.5/o;for(let f=0,x=0;f<d.length;f+=3,x+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[f+0]=h.x*Math.sign(l.x)+c.x*r,d[f+1]=h.y*Math.sign(l.y)+c.y*r,d[f+2]=h.z*Math.sign(l.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/g)){case 0:S.set(1,0,0),m[x+0]=yi(S,c,"z","y",r,n),m[x+1]=1-yi(S,c,"y","z",r,e);break;case 1:S.set(-1,0,0),m[x+0]=1-yi(S,c,"z","y",r,n),m[x+1]=1-yi(S,c,"y","z",r,e);break;case 2:S.set(0,1,0),m[x+0]=1-yi(S,c,"x","z",r,t),m[x+1]=yi(S,c,"z","x",r,n);break;case 3:S.set(0,-1,0),m[x+0]=1-yi(S,c,"x","z",r,t),m[x+1]=1-yi(S,c,"z","x",r,n);break;case 4:S.set(0,0,1),m[x+0]=1-yi(S,c,"x","y",r,t),m[x+1]=1-yi(S,c,"y","x",r,e);break;case 5:S.set(0,0,-1),m[x+0]=yi(S,c,"x","y",r,t),m[x+1]=1-yi(S,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Y1(i){let t,e,n,s=new ee;i.add(s);let r=1925,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=P=>P[Math.floor(o()*P.length)],l=12444410,c=16773836,h=16775402,d=10443584,u=7488308,m=15376737,g=16764809,S=15369877,p=16742500,f=3439757,x=4630174,v=9559504,M=4495029,w=2704760,E=10060749,R=7758762,y=10741741,_=16760644,T=5088889,b=new de({vertexColors:!0,roughness:.89}),I=new he({vertexColors:!0}),D=new Map,A=[];I.userData.fixture=!0;let N=s,z=[[],[]];function H(){for(let[P,W]of z.entries()){if(!W.length)continue;let J=rr(W),F=new Vt(J,P?I:b);F.castShadow=!P,F.receiveShadow=!P,N.add(F),W.length=0}}function q(P,W,J,F,Y,K){H();let lt=N,ft=new ee;return lt.add(ft),N=ft,ft.position.set(P,W,J),ft.rotation.y=F,K&&(ft.userData.action=K),Y(),H(),N=lt,ft}function L(P,W,J,F,Y,K,lt,ft=0,ht=0,Mt=!1,bt=0,Ut=0){if(![F,Y,K].every(Lt=>Number.isFinite(Lt)&&Lt>0&&Lt<=1500)||lt==null)throw new Error("Unexpected furniture dimensions "+[P,W,J,F,Y,K,lt].join(","));let Pt=ft?[F,Y,K,ft].join(","):"plain";D.has(Pt)||D.set(Pt,ft?new zf(F,Y,K,1,ft):new me().toNonIndexed());let Wt=D.get(Pt).clone();ft||Wt.scale(F,Y,K),ht&&Wt.rotateZ(ht),bt&&Wt.rotateX(bt),Ut&&Wt.rotateY(Ut),Wt.translate(P,W,J);let nt=new Kt(lt),Rt=Wt.attributes.position.count,At=new Float32Array(Rt*3);for(let Lt=0;Lt<Rt;Lt++){let Et=Mt?1:1-.12*kt.clamp((W+.5*Y-Wt.attributes.position.getY(Lt))/Y,0,1);At[Lt*3]=nt.r*Et,At[Lt*3+1]=nt.g*Et,At[Lt*3+2]=nt.b*Et}Wt.setAttribute("color",new $e(At,3)),z[Mt?1:0].push(Wt)}function $(P,W,J,F,Y,K,lt=!1){let ft=new Vt(new we(F,Y),lt?new he({map:K}):new de({map:K}));return ft.position.set(P,W,J),N.add(ft),ft}function st(P,W,J,F=!0){let Y=document.createElement("canvas");Y.width=P,Y.height=W,J(Y.getContext("2d"),P,W);let K=new Ts(Y);return K.colorSpace=Ve,F&&(K.magFilter=qe),K}let ct=st(128,128,P=>{let W=P.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"white"),W.addColorStop(.55,"#ffffff83"),W.addColorStop(1,"#ffffff00"),P.fillStyle=W,P.fillRect(0,0,128,128)},!1);function pt(P,W,J,F,Y=.47,K=1.12){let lt=new Vt(new we(J,F),new he({map:ct,transparent:!0,color:5318977,depthWrite:!1,opacity:Y}));return lt.rotation.x=-Math.PI/2,lt.position.set(P,K,W),N.add(lt),lt}function Ct(P,W,J,F,Y,K){let lt=new ja(new Wo({map:ct,blending:yc,color:F,opacity:.46,depthWrite:!1}));if(lt.position.set(P,W,J),lt.scale.set(Y,Y,1),N.add(lt),lt.userData.fixture=!0,K){let ft=new gc(F,K,Y*2,1.5);ft.position.copy(lt.position),N.add(ft),A.push([ft,K,lt])}}function Tt(P,W,J,F,Y=_,K=!1){L(P,W,J,F*.48,F*2,F*.4,Y,0,0,K),L(P,W,J,F*2,F*.48,F*.4,Y,0,0,K),L(P,W,J,F*1.1,F*1.1,F*.44,Y,0,0,K)}function at(P,W,J,F,Y=10){let K=0;for(let lt=0;lt<F;lt++){let ft=2+o()*2,ht=Y*(.72+.32*o()),Mt=a([f,S,p,R,x,m,M,w]);L(P+K,W+ht/2,J,ft,ht,6,Mt,.26),L(P+K,W+ht*.76,J+3,ft*.8,.86,.28,g),L(P+K,W+ht*.25,J+3,ft*.8,.42,.3,c),K+=ft+.22}}function xt(P,W,J,F,Y,K=!1){L(P,W+F*.43,J,1.09*F,F*.9,1.09*F,Y,.1*F),L(P,W+.87*F,J,F*1.25,.22*F,F*1.25,c,.06*F),L(P,W+.99*F,J,F,.14*F,F,u),L(P,W+.35*F,J+F*.55,F*.76,F*.08,.18,g);for(let lt=0;lt<9;lt++){let ft=lt*2.4,ht=F*(.55+.91*o()),Mt=Math.cos(ft),bt=Math.sin(ft);L(P+Mt*F*.51,W+F+ht*.45,J+bt*F*.42,.35*F,ht*1.19,.43*F,a([T,8042577,3311736,10996310]),.06*F,-Mt*.72,!1,bt*.51),K&&lt%2===0&&(Tt(P+Mt*F*.73,W+F+ht,J+bt*F*.63,F*.27,lt%4===0?S:c),L(P+Mt*F*.73,W+F+ht,J+bt*F*.63+.17*F,.16*F,.17*F,.1*F,_))}}function ot(P,W,J,F){for(let Y=0;Y<F;Y++){let K=P+Math.sin(Y*1.3)*1.65;L(K,W-Y*3,J,1.5,4,1.5,3571048),L(K+(Y%2?2:-2),W-Y*3,J+.5,4.5,3.9,2.2,a([5745016,9355105,4622704]),.3,Y%2?-.55:.55)}}function O(P,W,J,F,Y){let K=W;for(let lt=0;lt<Y;lt++){let ft=W-8*Math.abs(Math.sin((lt+1)/Y*Math.PI*2)),ht=F/Y,Mt=P+lt*ht;L(Mt+ht/2,(K+ft)/2,J,Math.hypot(ht,ft-K)+.16,.7,.7,u,0,Math.atan2(ft-K,ht)),L(Mt+ht,ft-1.18,J,1.3,2.5,1.3,d),lt%3===1?Tt(Mt+ht,ft-4.3,J,3.35,16768884,!0):L(Mt+ht,ft-3,J,2.8,3,2.7,16773035,.4,0,!0),Ct(Mt+ht,ft-3,J+1,16763242,12),K=ft}}r=1096266248;let Z=st(242,125,(P,W,J)=>{P.fillStyle="#377b9d",P.fillRect(0,0,W,J);for(let[F,Y]of[[2,"#ffe3a4"],[4,"#6cacc6"],[7,"#f6f1cd"],[8,"#479eb1"],[13,"#79c7c7"],[15,"#a0dcd7"]])P.fillStyle=Y,P.fillRect(F,F,W-F*2,J-F*2);for(let F=10;F<W-8;F+=10)for(let Y of[10,114])P.fillStyle="#f9e8bd",P.fillRect(F,Y-1,5,2),P.fillRect(F+2,Y-2,1,4);for(let F=0;F<6;F++)for(let Y=0;Y<10;Y++){let K=23+Y*21+(F%2?7:0),lt=22+16*F;P.fillStyle="#c8ede0",P.fillRect(K,lt,8,2),P.fillRect(K+3,lt-3,2,8),P.fillStyle="#74c1c6",P.fillRect(K+10,lt+6,4,2)}});q(685,0,142,0,()=>{L(0,.42,0,206,.83,135,f,.4);let P=$(0,.88,0,206,135,Z);P.rotation.x=-Math.PI/2,P.receiveShadow=!0;for(let W=-98;W<=97;W+=4)L(W,.45,68.7,2.6,.54,4,c)}).scale.set(1.24,1,1.38),q(685,0,53,0,()=>{pt(0,0,157,71,.68,.13);for(let P of[-1,1])for(let W of[-1,1])L(52*P,4,17*W,7,8,7,d,.6);L(0,9,0,126,10,49,R,1.6),L(0,10,0,126.6,1.4,49.6,14726383),L(0,27,-19,121,39,11,R,2);for(let P=-1;P<=1;P++){L(P*35,32,-13,34.8,31,10,13084895,2);for(let W of[-1,1])L(P*35+W*8,33,-7.88,2.5,2.5,1.33,16769493,.3,.78);L(P*35,16,6,34.89,7,35,16638421,1.5),L(P*35,15.2,23.51,33,.64,.69,16168628)}for(let P of[-1,1])L(58*P,22,1,13,21,49,E,1.8),L(58*P,32,1,14,5,49,13810924,1.7),L(58*P,19,25.7,7,7,1.1,R,.6,.78),Tt(58*P,19,26.8,2.8,_);L(-34,29,1,21,19,8,S,1.7),L(-34,29,5.3,15,12,1.6,16755884,1),Tt(-34,29,6.7,5,c);for(let P=0;P<5;P++)L(43,20.12-P*.36,5,15.6,1.7,30-P*1.33,8108750,.2);L(43,14.87,24.2,15.8,13.1,2.71,8108750,.5);for(let P=0;P<6;P++)L(36.6+P*2.56,8.12,24.7,1.4,3.8,1.8,c);L(43,12,25.6,16,1,1,h)},"sofa").scale.set(1.8,1.62,1.57);let V=[];q(380,0,24,0,()=>{pt(0,1,113,48,.5,.15),L(0,27,-6,86,52,6,u);for(let P of[3,20,37,55])L(0,P,0,88,3.3,21,d,.45),L(0,P+1,10,87,1.66,2,m);for(let P of[-41,0,41])L(P,28,0,3.1,52,19,d);L(-20,10.65,2,29,12,14,14258259,.6),L(-20,10.65,9.4,9,3,1.2,g),L(-20,10.65,10,5.5,1.3,1.5,u);for(let{id:P,x:W,y:J,color:F}of Kr)V[P]=q(W,J,5.42,0,()=>{L(0,6,0,1.84,11.6,8,F,.13),L(0,6,4.05,1.8,11.95,.6,F,.12);for(let Y of[1.25,2,9.3,10.75])L(0,Y,4.39,1.73,.32,.11,_);L(0,6,4.4,1.24,P%2?1.7:1.1,.15,c,0,P%2?0:.78)},"read");xt(-27,56.7,0,8.2,f,!0),L(28,64,0,13,14,10,c,.97),L(28,64,5.4,10.3,11.62,.85,M),Tt(28,64,6,3,_),n=q(0,0,0,0,()=>{for(let P=0;P<3;P++){let W=(P-1)*28;if(L(W,92,-6.7,23,25,3,d,.3),L(W,92,-4.86,21,23,1.5,c),L(W,92,-3.99,17,18,.5,[9862081,4033452,16095109][P]),P===0&&Tt(W,92,-3.2,6.4,_),P===1&&(L(W-1,91,-3.2,9,6,1,y),L(W+5,93,-3.2,4,5,1,y),L(W-3,91,-2.5,1,1,1,w)),P===2)for(let J=-2;J<=2;J++)L(W+J*2.3,91,-3.3,1.8,10-Math.abs(J)*1.5,1,c,-.19*J)}O(-50,119,-2,115,13),ot(45,112,0,12)})},"read").scale.set(1.48,1.28,1.44),q(534,0,48,0,()=>{pt(0,0,44,34,.56,.15),L(0,3,0,19,5,18,d,1),L(0,5.7,0,14,2.7,12,m),L(0,38,0,2.7,68,2.7,m);for(let P=0;P<5;P++)L(0,63+4*P,0,30-P*3.1,4,26-P*2.4,P===0?_:16770979,.44,0,!0);Tt(0,84,0,4.8,_),Ct(0,62,12,16760417,58,286),L(8,57,1,.54,13,.54,d),L(8,50,1,2.6,3.1,2.6,_)},"light").scale.setScalar(1.38);let et=st(96,58,(P,W,J)=>{let F=P.createLinearGradient(0,0,0,J);F.addColorStop(0,"#304776"),F.addColorStop(.49,"#be80a7"),F.addColorStop(.72,"#ffbd88"),F.addColorStop(1,"#406492"),P.fillStyle=F,P.fillRect(0,0,W,J),P.fillStyle="#fff7c6";for(let Y=0;Y<35;Y++)P.fillRect(o()*W,o()*27,1,1);for(let Y=-10;Y<=10;Y++){let K=Math.round(Math.sqrt(105-Y*Y));P.fillRect(63-K,28+Y,2*K,1)}P.fillStyle="#314479",P.fillRect(0,37,W,22);for(let Y=0;Y<115;Y++){let K=o()*W;P.fillStyle=Math.abs(K-58)<12?"#f3acd0":"#638cc0",P.fillRect(K,38+o()*19,o()*10,1)}P.fillStyle="#20395b";for(let Y=0;Y<41;Y++)P.fillRect(Y,Math.round(21+Y*.52),1,23);P.fillStyle="#fff2cd",P.fillRect(20,15,5,17),P.fillRect(19,12,7,4),P.fillStyle="#c34956",P.fillRect(18,11,9,2),P.fillRect(20,20,5,4)});q(753,0,259,Math.PI,()=>{pt(0,0,151,48,.65,.15);for(let P of[-1,1])L(51*P,5,1,6,10,17,u);L(0,17,0,116,21,28,d,.7);for(let P of[-1,1])L(38*P,17,14.2,33,17,2.7,m,.6),L(38*P,17,15.7,26,12,1.2,16763785,.42),L(38*P,17,16.8,4,2.8,2.1,d,.55);L(0,17,14,40,17,1.4,u),at(-16,9,13,6,13.4),L(10,13.7,15,12,6,6,w,.8),L(13,14,18.3,2,1.2,.8,7995374,0,0,!0),L(0,28.3,0,120,3.5,31,g,.75),e=q(0,0,0,0,()=>{for(let P of[-1,1])L(21*P,32,2,5,6,10,u,0,P*-.25);L(0,53,0,65,39,19,12742001,2.5),L(0,53,8.65,63,37,5,16755091,1.7),L(-4,53,11,50,32,3,u,1),L(-4,53,12.7,48,30,1.1,w,.7);for(let P=0;P<10;P++)L(-21+P*4.55,56,-9.7,1.7,16,1,u,.3);L(0,41,-9.7,18,5,1,g),Tt(0,41,-10.4,2,S),t=$(-4,53,13.36,45,27,et,!0);for(let P of[57,64])L(26,P,11.4,5.3,5.3,2.8,g,.97),L(26,P,13,.86,3.48,.58,d,0,-.42);for(let P=0;P<6;P++)L(26,40+P*2,11.48,6.25,.83,.72,d);for(let P of[-1,1])L(5*P,77,0,1,16,1,u,0,-P*.76)}),xt(47,30,0,9.3,15433852);for(let P=0;P<3;P++)L(-45,31.46+P*2.89,1,16.2,2.8,12,[x,p,E][P],.45);Tt(-45,44,1,5.85,_)},"tv").scale.set(1.45,1.4,1.31),q(688,0,197,0,()=>{pt(0,0,109,69,.48,1.04);for(let P of[-1,1])for(let W of[-1,1])L(26*P,9,14*W,5.7,16.6,5.7,d,.45,P*-.08),L(26.5*P,2.3,14*W,6.3,2.6,6.3,g,.5);L(0,15.3,0,63,4,40,d,1.4),L(0,18,0,70,4,45,m,1.52),L(0,20,0,68,1.37,43,g,.73),L(-14,20.92,0,38,.65,30,f,.35),L(-14,21.3,0,36,.22,28,l);for(let P of[-12,12])L(-14,21.49,P,35,.26,1.13,M);xt(21,20.72,-8,7,6336165,!0);for(let P=0;P<2;P++)L(21,21.8+P*2.15,7,16,2.1,11,P?p:R,.35,0,!1,0,-.16*P);L(21,22.98,13,11,1.03,1,c)},"tea").scale.set(1.43,1.4,1.11);let mt=q(753,0,274,Math.PI,()=>{L(0,116,0,144,5,18,d,.5),L(0,119,0,144,2,19,m,.3),at(-53,120,0,10,17),xt(47,120,1,11,f,!0),L(7,134,0,25,28,4,u),L(7,134,3,21,24,2,c),Tt(7,134,5,8,S),ot(62,120,7,11),ot(57,120,8,8),O(-118,158,0,225,18)}),yt=q(613,0,197,0,()=>{L(0,5,0,39,8,36,R,2),L(0,8,0,40,2,36,c,.8),L(0,10,0,39,4,35,E,1.8),L(0,12,0,33,.8,30,14993914,.4);for(let P of[-1,1])for(let W of[-1,1])L(P*18,6,W*16,3,5,3,_,.7)},"cushion"),wt=q(0,0,0,0,()=>{O(472,161,17,188,12),O(660,161,17,188,12);for(let P of[477,858])ot(P,159,17,14),ot(P+7,156,17,8);for(let P=0;P<20;P++)L(305+33*P,22,8,32,33,2,8897988),L(305+33*P,24,9.3,27,24,1.4,10738894);L(624,42,8,658,5,5,g,.4);for(let P of[492,840])L(P,92,9,5,86,5,g,.3);L(666,48,9,368,4,13,g,.5),q(910,0,12,0,()=>{L(0,114,0,59,4,17,d,.5),L(0,116,0,60,2,19,m),at(-20,117,1,7,17),xt(16,117,1,8,E,!0),ot(26,116,6,12),ot(21,115,6,8),Tt(-4,91,0,12,_),L(-4,106,0,1,16,1,u)})}),vt=q(296,0,0,Math.PI/2,()=>{for(let P of[0,1,2]){let W=-56-P*46;L(W,99,0,37,43,4,d,.5),L(W,99,2,34,39,2,c),L(W,99,3,29,34,1,[S,M,E][P]),P===1?(L(W,99,4,17,10,2,y),L(W+10,104,4,6,5,2,y),L(W-4,100,5,2,2,1,w)):Tt(W,99,4,10,P?_:h)}O(-192,153,9,188,13),ot(-28,156,8,13),L(-235,149,0,48,16,4,u,.6),Tt(-235,149,3,6,_)});H();function B(P,W,J){t.visible=J;for(let[F,Y,K]of A)F.intensity=Y*(1+W*1.8),K.material.opacity=.35+W*.35}function C(P,W=480,J=576,F=Math.PI){let Y,K=q(W,0,J,F,()=>{Y=P({sub:q,box:L,star:Tt,shade:pt,card:$,tex:st,glow:Ct,pot:xt,vine:ot,fairy:O,books:at})});return i.add(K),{room:K,...Y}}return{root:s,north:wt,west:vt,volumes:V,update:B,furnish:C,cut(P,W,J){e.visible=!P,n.visible=W,mt.visible=J}}}var yn={blue:{name:"\u6D77\u76D0\u84DD",glaze:"#a4d6e7",shade:"#6ba6cb",rim:"#487ca6",motif:"wave"},pink:{name:"\u6A31\u82B1\u7C89",glaze:"#f5c9d7",shade:"#d795b1",rim:"#ab657f",motif:"flower"},ivory:{name:"\u8D1D\u58F3\u767D",glaze:"#fff3db",shade:"#d8c5ac",rim:"#aa8970",motif:"shell"},lilac:{name:"\u96FE\u7D2B",glaze:"#d8c8f3",shade:"#ac94d6",rim:"#8464a9",motif:"stripe"},mint:{name:"\u8584\u8377\u9752",glaze:"#bde9d9",shade:"#83bead",rim:"#4e967f",motif:"dots"},whale:{name:"\u5C0F\u9CB8\u9C7C",glaze:"#e2f2f9",shade:"#a8c5e7",rim:"#4e6caa",motif:"whale"},star:{name:"\u661F\u5149\u91C9",glaze:"#849bdd",shade:"#4f5f9e",rim:"#434984",motif:"star"},gold:{name:"\u67DA\u5B50\u9EC4",glaze:"#ffe1a1",shade:"#deb176",rim:"#b6814e",motif:"sun"}};function Z1(){let i={count:0,batch:0,deadline:0,fish:null,owner:null,styles:{fish:"whale",owner:"pink"},cycle:0},t=[["whale","pink"],["star","gold"],["mint","ivory"],["lilac","blue"]];function e(o,a,l){if(i.count||i.deadline||!Number.isInteger(o)||o<1||o>4)return!1;let[c,h]=t[i.cycle++%t.length],d=Object.hasOwn(yn,a.fish)?a.fish:a.owner===c?"blue":c,u=Object.hasOwn(yn,a.owner)?a.owner:d===h?"ivory":h;return i.styles={fish:d,owner:u},i.deadline=l+45e3,i.batch=o,!0}function n(o){return!["fish","owner"].includes(o)||i[o]||!i.count?!1:(i[o]=i.styles[o],i.count--,!0)}function s(o){return!i.deadline||o<i.deadline?!1:(i.deadline=0,i.count=i.batch,i.batch=0,{fish:n("fish"),owner:n("owner")})}function r(o){return!["fish","owner"].includes(o)||!i[o]?!1:(i[o]=null,!0)}return{pot:i,start:e,serve:n,tick:s,eat:r}}function J1(i){let{glaze:t,shade:e,rim:n}=yn[i],s={blue:"M7 11q2-3 4 0t4 0t4 0",pink:"M10 10l6 3m0-3l-6 3m3-4v5",ivory:"M10 10l3 3 3-3m-3 3V9",lilac:"M8 10l2 3m3-3v3m5-3l-2 3",mint:"M9 11h1m3 1h1m3-1h1",whale:"M9 10q1 5 7 1l2-2m-2 2l-1-2",star:"M13 9v5m-3-3h6",gold:"M10 12q3-5 6 0M9 13h8"}[i];return'<svg viewBox="0 0 26 19" width="38" height="27" aria-hidden="true"><path fill="'+n+'" d="M9 14h8v4H9z"/><path fill="'+e+'" d="M2 6h22l-3 7-5 3h-6l-5-3z"/><path fill="'+t+'" d="M2 6h22l-3 6-5 2h-6l-5-2z"/><ellipse fill="#fffcf5" stroke="'+n+'" cx="13" cy="6" rx="11" ry="2.6"/><path stroke="'+(i==="star"?"#fff3ae":n)+'" stroke-width="1.25" fill="none" stroke-linecap="round" d="'+s+'"/></svg>'}var Jn=8997174,jn=13006158,$n=16760432,vn=16774357,ga=16776182,Qd=12905215,ki=6928811,oo=3373173,ao=10805186,Ln=16150361,ls=16757666,xa=16764232,Vf=11780554,_a=3621475,ya=6586520;function j1({sub:i,box:t,star:e,shade:n,card:s,tex:r,glow:o,pot:a,vine:l,fairy:c}){let h=[],d,u;function m(T,b,I){t(T,b,I,10,1.8,1.6,Jn,.32),t(T,b,I+1,9,1.5,2,$n,.38)}function g(T,b,I,D,A=1){t(T,b+5*A,I,8*A,10*A,8*A,D,1),t(T,b+10*A,I,9*A,2*A,9*A,Jn,.48),t(T,b+5*A,I+4*A,6*A,4*A,.55,vn,.26),t(T,b+5*A,I+4.4*A,3*A,1*A,.5,jn)}function S(T,b,I,D,A=1){let{rim:N,glaze:z,shade:H}=D;t(T,b+1*A,I,7*A,2*A,7*A,N,.46),t(T,b+2.5*A,I,10*A,2.4*A,10*A,H,.67),t(T,b+4*A,I,13*A,2.25*A,13*A,z,.66),t(T,b+5.4*A,I,14*A,1*A,14*A,N,.3),t(T,b+5.94*A,I,12*A,.35,12*A,vn,.3)}function p(T,b,I,D){t(T,b,I,6,5.8,6,D,1.4),t(T+1,b+3.6,I,1,2,1,Jn),t(T+2,b+4.1,I,3.6,1.45,2,6460233,.28,.38)}let f=r(194,94,(T,b,I)=>{T.fillStyle="#da7650",T.fillRect(0,0,b,I),T.fillStyle="#ffe5b4",T.fillRect(2,2,b-4,I-4);for(let D=0;D<9;D++)for(let A=0;A<19;A++)T.fillStyle=["#fff2d5","#ffc093","#ef977d"][A%2+D%2],T.fillRect(2+A*10,2+D*10,10,10);T.strokeStyle="#fff4d3",T.lineWidth=1,T.strokeRect(5,5,b-10,I-10);for(let D=7;D<b-6;D+=10)for(let A of[7,87])T.fillStyle="#fff3be",T.fillRect(D-2,A,5,1),T.fillRect(D,A-2,1,5)}),x=s(100,1,144,151,126,f);x.rotation.x=-Math.PI/2,x.receiveShadow=!0;for(let T=27;T<=174;T+=4)for(let b of[80,208])t(T,.55,b,2.6,.82,5,vn);let v=i(123,0,0,0,()=>{t(0,48,10,171,4,20,$n,.68);for(let T of[-1,1]){t(T*81,91,9,5,92,4,jn),t(T*78,91,11,2,85,4,$n);for(let b=0;b<3;b++)t(T*(75-b*5),102,13,5,62-b*12,4,b%2?vn:ls,.4);a(T*63,50,14,8.4,T===1?oo:Ln,!0)}t(0,138,10,177,5,9,Jn,.64);for(let T=-8;T<=8;T++)t(T*9.6,128,13,9.58,T%2?17:14,7,T%2?ls:vn,.85);c(-91,154,14,190,18)}),M=i(0,0,0,0,()=>{t(25,94,9,29,30,4,jn,1),t(25,94,11,24,25,2,vn),t(25,99,13,2,10,2,_a),t(29,94,13,10,2,2,_a),e(25,94,14,2,Ln);for(let T=0;T<4;T++)t(25+10*Math.cos(T*1.571),94+10*Math.sin(T*1.571),12.7,2,2,1,Jn)}),w={};i(241,0,39,0,()=>{n(0,0,74,62,.55,.2),t(0,58,-21,54,116,6,oo,1);for(let T of[-25,25])t(T,58,-1,4,116,36,ki,1);for(let T of[2,76,114])t(0,T,-1,48,4,36,ki,1);t(0,58,-17,46,108,2,Qd);for(let T of[25,49,94])t(0,T,0,46,2,33,ga,.48);for(let T=0;T<4;T++)g(-16+10*T,50,6,[ls,$n,ki,Ln][T]),S(-12+24*(T%2),T<2?78:95,3,T%2?yn.blue:yn.mint);for(let T=0;T<5;T++)p(-16+T*8,30,4,T%2?Ln:xa);t(0,13,2,44,17,29,Qd,1),t(0,14,17,22,2,2,ga);for(let[T,b,I]of[["fridge",39,73],["freezer",96,38]]){let D=i(27,b,22,0,()=>{t(-27,0,0,54,I,9,ao,1.8),t(-27,0,-4,50,I-4,2,ga,.72),t(-46,0,6,3,I*.5,3,vn,.65);for(let A of[-1,1])t(-46,A*I*.22,7,4,3,3,jn,.47);if(T==="fridge"){t(-20,12,5,19,23,1,ga,0,-.13),e(-20,22,6,3,Ln);for(let A=0;A<4;A++)t(-20,17-A*3,5.7,A%2?9:11,.85,.44,ya,0,-.13)}else e(-13,-4,6,5,xa),e(-26,4,6,3.7,ls)},T);w[T]={hinge:D,value:0,goal:0}}a(-6,116,4,9,vn,!0),g(11,116,5,Ln,1.14)},"fridge");function E(T){return w[T]?(w[T].goal=1-w[T].goal,!0):!1}function R(T){for(let b of Object.values(w)){let I=b.goal-b.value;b.value+=Math.sign(I)*Math.min(Math.abs(I),T/.72),b.hinge.rotation.y=Math.PI*.5*b.value**2*(3-2*b.value)}}i(112,0,32,0,()=>{n(0,0,262,56,.54,.19),t(0,17,0,235,33,35,Jn,.8);for(let T=-3;T<=3;T++){let b=T*33;if(t(b,17,18,32,29,3,ki,.77),t(b,17,19.5,28,25,2,ao,.57),T%2===0){for(let I of[9,18])t(b,I,20.6,28,.94,1,ki);for(let I of[6,14,24])m(b,I,21)}else m(b,24,21)}t(0,33,0,239,5,41,jn,.92),t(0,36,0,241,3,42,vn,.83),t(-66,18,21,35,30,4,ya,1),t(-66,15,24,31,19,3,_a,.75),t(-66,15,25.6,25,13,.5,Jn),t(-66,17,26,21,1.1,.55,$n);for(let T=-1;T<=1;T++)t(-66+T*10,29,24,4,4,3,vn,.53);t(-66,38.5,0,35,2,29,_a,.6),t(-66,41,0,22,4,19,ya,.47),t(-66,46,0,23,10,20,Ln,1.6),t(-66,52,0,25,2,21,vn,.73),t(-66,54,0,20,2,17,Ln,.73),t(-66,56,0,6,4,5,Jn,.83);for(let T of[-1,1])t(-66+13*T,48,0,5,3,5,Jn,.5);t(-14,38,-1,38,1.1,27,Vf,.56),t(-14,38.7,-1,34,.7,23,ya),t(-14,39,-1,29,.55,18,Qd),t(-14,46,-14,3,17,3,Vf),t(-14,55,-9,3,3,13,Vf),t(-14,52,-3,3,6,3,Vf),t(-8,40,-14,3,5,3,ki),g(16,37.6,-6,ls),g(26,37.6,-6,$n,.86),a(98,37.6,-3,9.5,Ln,!0);for(let T=0;T<5;T++)t(38,45,-9+T*3,1.5,14,2,jn,0,-.15);t(38,42,0,10,9,11,ki,.45)}).scale.set(.823,1.13,1.1),i(257,0,167,-Math.PI/2,()=>{n(0,0,112,69,.51,.28),t(0,15,0,105,30,39,Jn,.75);for(let T=-1;T<=1;T++)t(T*34,16,20,33,27,3,ki,1),t(T*34,16,22,29,23,2,ao,1),m(T*34,22,24);t(0,30,1,108,4,43,jn,.84),t(0,33,2,110,3,47,vn,.84),g(-42,34.5,6,$n,1.25),a(43,34.5,-6,8,Ln,!0)}).scale.x=.73,i(247,34.5,164,-Math.PI/2,()=>{t(0,1,0,29,3,25,ya,1),t(0,11,0,34,20,28,ga,2.2),t(0,6,0,34.35,2,28.4,$n,.64);for(let T of[-1,1])t(T*18,15,0,5,5,8,jn,.83);t(0,12,14,20,9,2,ls,1),t(0,13,15.3,15,5,1,_a,.5);for(let T=-2;T<=2;T++)t(2.3*T,13,16,1.4,2.2,.6,ao,0,0,!0);u=i(0,8,15.6,0,()=>t(0,0,0,4,2,1,Ln,0,0,!0)),t(0,21,0,31,1,25,_a,.3),t(0,21.5,0,28,1,22,vn),d=i(0,21,-13,0,()=>{t(0,1,13,36,4,30,jn,1),t(0,4,13,34,4,28,ls,1.65),t(0,7,13,14,3,6,vn,.6),t(10,6,9,4,1,4,ya)});for(let T=0;T<9;T++)h.push(i(0,0,0,0,()=>t(0,0,0,2.5,3,2.5,ga,.33,0,!0)))},"cook").scale.set(1,.85,1);let y=i(270,0,167,-Math.PI/2,()=>{t(0,86,0,103,4,17,jn,.55),t(0,88,0,104,1.7,18,$n);for(let T=0;T<4;T++)g(T*13-13,89,0,[ki,Ln,ls,xa][T],1+.2*(T%2));a(39,89,0,9,oo),l(42,94,7,9),l(35,91,8,6),t(-34,96,0,17,15,13,$n,.77),t(-34,104,0,19,3,15,Jn,.35),e(-34,96,7,4,vn),c(-48,119,5,103,10)});y.scale.x=.74;let _=i(267,0,243,-Math.PI/2,()=>{n(0,0,113,65,.48,1.01),t(0,21,0,88,40,25,oo,1),t(0,43,0,93,4,31,$n,.6);for(let T=-1;T<=1;T++)t(T*29,21,13,27,36,3,ki,.76),t(T*29,21,15,23,31,2,ao,.6),m(T*29,31,17);t(0,68,-10,88,52,5,jn);for(let T of[-43,43])t(T,70,0,4,51,26,jn,.48);for(let T of[67,92])t(0,T,0,92,3,27,$n,.47);Object.values(yn).forEach((T,b)=>{let I=b%4*20-30,D=b<4?45:68.6;S(I,D,4,T),S(I,D+4,4,T)}),a(-30,93.5,0,8,vn),l(-37,97,15,7),g(10,94,1,ls),g(24,94,1,xa,1.3),c(-49,119,0,99,10)},"bowls").scale.x=.71;return i(215,0,258,0,()=>a(0,0,0,14,oo,!0)),i(125,0,104,0,()=>{n(0,0,55,44,.48,1.4);for(let T of[-13,13])for(let b of[-10,10])t(T,9,b,5,16,5,Jn,.4);t(0,16,0,39,5,31,jn,1),t(0,19,0,37,4,30,ki,1),t(0,21,0,35,2,28,ao,.67)},"eat"),i(100,0,154,0,()=>{n(0,0,127,67,.58,1.1);for(let T of[-32,32])for(let b of[-13,13])t(T,12,b,6,22,6,Jn,.52),t(T,4,b,6.5,3,6.5,$n);t(0,20,0,82,6,39,jn,1),t(0,24,0,88,4,44,$n,1),t(0,26,0,86,1.1,42,16768926,.55);for(let T of[-1,1]){let b=T*21;t(b,26.85,0,32,.67,27,T<0?oo:Ln,.39),t(b,27.25,0,30,.3,25,T<0?ao:ls);for(let I of[-1,1])t(b,27.47,I*10,29,.21,.81,vn);if(T<0)for(let I=0;I<2;I++)t(b+10+I*1.7,28,0,1,1,18,Jn)}a(0,26.6,-12,5.9,oo,!0),S(0,26.55,11,yn.ivory,.82),p(-2,33,11,Ln),p(3,34,11,xa)},"eat").scale.set(1.2,1.28,1.17),i(166,42.55,29,0,()=>{S(0,0,0,yn.gold,1.43),p(-4,10,1,Ln),p(3,10,2,xa),p(0,12,-2,Ln)}),{toggle:E,swing:R,doors:w,windowTrim:v,upper:M,shelf:y,pantry:_,update:(T,b,I)=>{u.visible=b,d.rotation.x=-I*1.14;for(let[D,A]of h.entries()){let N=(T*.57+D/9)%1;A.visible=b||I>.35,A.position.set(8+Math.sin(D+N*6)*4,27+N*28,Math.sin(D*1.3)*5),A.scale.setScalar(Math.sin(N*Math.PI)*(1+N*.76))}}}}var{PI:Ke,sin:zi,atan2:$1,cos:tp}=Math,{lerp:SM,smootherstep:Dn}=kt,fe=(...i)=>new X(...i),Wc=i=>document.querySelector(i),Xc=(i,t,e,n,s)=>Dn(i,t,e)*(1-Dn(i,n,s));function K1(i,t){let e=new ee,n=new ee;e.userData.action=t==="owner"?"owner":"eat",i.add(e),e.add(n);function s(S,p,f,x,v,M=e){let w=new Vt(new ji(p,f,x,12),new de({color:v}));return w.position.y=S,M.add(w),w}let r=s(-3.44,4.2,4.2,1.3,16777215),o=s(-1.72,6.9,4.4,2.5,16777215),a=s(.5,7.52,6.9,2.1,16777215),l=s(1.68,7.62,7.55,.55,16777215);s(1.98,7.05,7.05,.18,16776175),n.position.y=2.1,s(1,5.4,6.76,2,16775395,n);for(let S=0;S<32;S++){let p=Math.sqrt(S/32)*5.6,f=s(2.63-.028*p*p,.89,.87,1.3,S%4?16776694:16771782,n);f.position.x=p*tp(S*2.4),f.position.z=p*zi(S*2.4),f.scale.z=.77}let c=new ee;e.add(c);let h={whale:["    #","### #"," ### "],blue:[" #  #","# ## "],mint:["# # #"],pink:["  #  "," ### ","  #  "],ivory:["# # #"," ### "],lilac:["# # #","# # #","# # #"],star:["  #  ","#####"," # # "],gold:[" ### ","#   #"]},d=new me(.85,.86,.5),u=new de,m="";function g(S){if(m===S)return;m=S;let p=yn[S];for(let[f,x]of[[r,"rim"],[o,"shade"],[a,"glaze"],[l,"rim"]])f.material.color.set(p[x]);c.clear(),u.color.set(S==="star"?16771989:p.rim);for(let f=0;f<4;f++)h[S].forEach((x,v)=>[...x].forEach((M,w)=>{if(M!=="#")return;let E=new Vt(d,u),R=f*Ke/2+(w-2)*.112;E.position.set(7.25*zi(R),1.09-.77*v,7.25*tp(R)),E.rotation.y=R,c.add(E)}))}return{root:e,rice:n,glaze:g}}function Q1(i,t){let e=i.furnish(j1),{room:n}=e,s=an(!1),r=1.46,o=new sn(s),a={},l={};s.scale.setScalar(r),n.add(s),s.userData.action="wave",s.traverse(F=>{F.name&&(a[F.name]=F)});for(let F of s.children)F.isMesh&&F.name!=="Xihe"&&(F.visible=!1);for(let F of s.animations){let Y=l[F.name]=o.clipAction(F);Y.play(),Y.weight=0,Y.paused=!0}let c=new Vt(new we(72,45),new he({map:t,transparent:!0,depthWrite:!1,color:3746896,opacity:.5}));c.rotation.x=-Ke/2,n.add(c);let{pot:h,start:d,serve:u,tick:m,eat:g}=Z1(),S=!1,p=[],f=null,x=0,v={owner:K1(n,"owner"),fish:K1(n,"fish")},M=new ee,w=new ee;n.add(M),M.add(w);function E(F,Y,K,lt,ft,ht,Mt){let bt=new Vt(new me(lt,ft,ht),new de({color:Mt}));bt.position.set(0,Y,K),F.add(bt)}E(M,0,6,1.9,1.4,18,12085308),E(M,0,15,5.6,1.5,6.3,15245409),E(w,1.7,15,4.8,2.3,5.6,16774877),E(w,3,15,3,1.1,4,16776693);let R=a.Spoon.clone(),y=a.Bite.clone();n.add(R,y);let _={fish:fe(125,39.4,145),owner:fe(74,39.4,160)},T=fe(110,36.4,147),b={q:{}},I=[];for(let F of["Arm_L","Arm_R","Elbow_L","Elbow_R","Head"]){let Y=a[F].quaternion;b.q[F]=Y,I.push([Y,Y.clone()])}let D=fe(182,1,191),A=fe(210,1,164),N=fe(125,22,104),z=fe(169,1,95),H=[],q={fish:"auto",owner:"auto"},L=null,$=0,st=-.46,ct="",pt="",Ct=2,Tt=0,at={fish:!1,owner:!1},xt=Date.now();s.position.copy(D);let ot=(F,Y,K,lt,ft,ht)=>H.push({name:F,duration:Y,clip:K,note:lt,frame:ft,done:ht});function O(F,Y){let K,lt;ot("walk",0,"Walk",Y,ft=>{if(!K){let{x:Ut,z:Pt}=s.position;K=os(Ut,Pt,st);let nt=Math.min(Ut,F.x)<159&&Math.max(Ut,F.x)>159&&Math.min(Pt,F.z)<190?[[183,211]]:[],[Rt,At]=nt[0]||[Ut,Pt];lt=[F.x,F.z,$1(F.x-Rt,F.z-At)],L.duration=K.approach(lt,76,nt)}let[ht,Mt,bt]=K.sample(ft,lt);s.position.set(ht,1,Mt),st=bt})}function Z(F,Y){let K;ot("turn",.43,"Idle",Y,lt=>{K??=st,st=K+$1(zi(F-K),tp(F-K))*Dn(lt,0,1)})}function tt(){for(let F of Object.values(e.doors))F.goal=0;return Object.values(e.doors).every(F=>F.value===0)}function it(F,Y=!1){let K=F==="owner";K?(O(fe(74,1,202),"\u8D70\u5230\u4E3B\u4EBA\u7684\u9910\u4F4D"),Z(Ke,"\u62FF\u8D77\u996D\u7897")):(O(fe(169,1,145),"\u6536\u597D\u7A7A\u7897"),Z(-Ke/2,"\u62FF\u8D77\u7A7A\u7897")),ot("pickup",.95,"Idle",Y?"\u6536\u597D\u7559\u996D":"\u6536\u8D77\u7A7A\u7897",lt=>{f={id:F,save:Y,from:_[F],amount:Dn(lt,0,1)}}),K&&O(fe(181,1,210),"\u7AEF\u7A33\u996D\u7897"),O(fe(181,1,90),"\u7ED5\u8FC7\u9910\u684C"),O(Y?fe(231,1,91):fe(101,1,79),Y?"\u628A\u996D\u653E\u8FDB\u51B0\u7BB1":"\u628A\u7A7A\u7897\u9001\u5230\u6C34\u69FD"),Z(Ke,Y?"\u6253\u5F00\u51B7\u85CF\u5BA4":"\u653E\u5230\u6C34\u69FD\u91CC"),Y&&ot("open",.8,"Idle","\u6253\u5F00\u51B7\u85CF\u5BA4",()=>e.doors.fridge.goal=1),ot("wash",1.8,"Idle",Y?"\u76D6\u597D\u7559\u996D\uFF0C\u51B7\u85CF\u4FDD\u5B58":"\u51B2\u6D17\u7A7A\u7897",lt=>{f.from=Y?fe(232,54,48):fe(100,48,35),f.amount=1-Dn(lt,0,.68)},()=>{Y&&p.push(h.owner),g(F),at[F]=!1,f=null,tt()})}function V(){O(fe(230,1,91),"\u53BB\u53D6\u7559\u996D"),Z(Ke,"\u6253\u5F00\u51B0\u7BB1"),ot("open",.85,"Idle","\u6253\u5F00\u51B7\u85CF\u5BA4",()=>e.doors.fridge.goal=1),ot("unpack",1,"Idle","\u53D6\u56DE\u7559\u996D",F=>{h.owner||(h.owner=p.shift()),f={id:"owner",save:!0,from:fe(232,54,48),amount:Dn(F,0,1)}},tt),O(fe(185,1,93),"\u7AEF\u7A33\u996D\u7897"),O(fe(185,1,211),"\u7ED5\u8FC7\u9910\u684C"),O(fe(74,1,202),"\u7AEF\u5230\u9910\u684C"),Z(Ke,"\u653E\u597D\u996D\u7897"),ot("unpack",1,"Idle","\u7ED9\u4E3B\u4EBA\u6446\u597D\u7559\u996D",F=>{f.from=_.owner,f.amount=1-Dn(F,0,1)},()=>{at.owner=!0,f=null})}function G(){h.deadline||h.count||h.owner||h.fish||(O(A,"\u53BB\u6309\u7535\u996D\u9505"),Z(Ke/2,"\u51C6\u5907\u716E\u996D"),ot("press",1.18,"Idle","\u6309\u4E0B\u716E\u996D\u952E",null,()=>d(Ct,q,xt)))}function j(F){let Y=F==="fish",K=Y?"\u7ED9\u963F\u6C50\u76DB\u996D":"\u7ED9\u4E3B\u4EBA\u7559\u4E00\u7897";O(A,K),Z(Ke/2,K),ot("scoop",2.1,"Idle",K,lt=>{Tt=Xc(lt,0,.23,.78,1)},()=>{ct=F,Tt=0}),H.at(-1).who=F,Y?(O(fe(178,1,145),K),Z(-Ke/2,K)):(O(fe(188,1,212),K),O(fe(74,1,205),K),Z(Ke,K)),ot("place",1.22,"Idle",K,null,()=>{at[F]=!0,ct=""}),H.at(-1).who=F}function et(){if(!h.fish){if(!u("fish"))return;j("fish")}O(z,"\u53BB\u5C0F\u51F3\u5B50\u4E0A\u5750\u597D"),Z(0,"\u5750\u4E0B\u6765\u5403\u996D");let F=Y=>{let K=Dn(Y,0,1);s.position.lerpVectors(z,N,K),s.position.y+=8*zi(Ke*K)};ot("sit",1.1,"SitDown","\u5750\u4E0B\u6765\u5403\u996D",F),ot("meal",6.1,"Eat","\u963F\u6C50\u5728\u5403\u5927\u7C73\u996D",null,()=>{f={id:"fish",from:_.fish,amount:0,save:!1}}),ot("rise",1.1,"StandUp","\u5403\u9971\u5566",Y=>F(1-Y)),it("fish")}function Q(F){if(!L&&!H.length&&e.toggle(F)){x=0;return}if(F==="bowls"){B();return}L||H.length||(F==="save"&&h.owner&&it("owner",!0),F==="retrieve"&&!h.owner&&p.length&&!h.deadline&&!S&&V(),F==="cook"&&G(),F==="eat"&&et(),F==="owner"&&(h.owner?(f={id:"owner",from:_.owner,amount:0,save:!1},it("owner")):u("owner")&&j("owner")),F==="wave"&&ot("wave",3.25,"Wave","\u963F\u6C50\u5411\u4F60\u6325\u6325\u624B"))}function U(F,Y,K=Date.now(),lt=!0){if(xt=K,e.swing(F),(x+=F)>12&&!L&&tt(),h.deadline&&xt>=h.deadline&&(h.count=h.batch,h.batch=0,h.deadline=0,S=!0),!lt)return;if(S&&!L&&!H.length){S=!1;let St=u("fish");u("owner")&&j("owner"),St&&j("fish")}!L&&H.length&&(L=H.shift(),$=0,pt=""),$+=F;let ft=L?.name,ht=L?.clip||"Idle",Mt=l[ht].getClip().duration,bt=L?Math.min(1,$/(L.duration||99)):0;L?.frame?.(bt,F);for(let[St,It]of I)St.copy(It);for(let[St,It]of Object.entries(l))It.weight=SM(It.weight,+(St===ht),F?1-Math.exp(-F*30):1),St===ht&&(It.time=ht==="Idle"||ht==="Walk"?$*(ht==="Walk"?2.38:1)%Mt:bt*(Mt-1e-4));o.update(0);for(let[St,It]of I)It.copy(St);let Ut=ft==="meal",Pt=ft==="scoop",Wt=ft==="place",nt=Pt||ct||f?.amount,Rt=L?.who||ct||f?.id,At=f?f.amount:Pt?Dn(bt,0,.3):Wt?1-Dn(bt,.26,.87):ct?1:0,Lt=Xc(bt,.34,.65,.71,.93),Et=fe(6.2-1.9*Lt,30.8+2.6*zi(Lt*Ke),12.2-1.35*Lt);if(Ut){a.Hips.position.y=2.46;for(let St of["L","R"])a["Leg_"+St].rotation.set(-Ke/2,0,0);a.Hem.rotation.x=-.47,a.Tail.rotation.x=.33}else if(ft==="press")cr(b,"R",fe(-3,30,13),Xc(bt,.05,.46,.59,.98));else if(Pt){let St=Dn(bt,.73,1);cr(b,"L",Et.clone().lerp(fe(5.8,24,11),St),At),cr(b,"R",fe(-10+4.2*St,26-2*St,11.4),At),a.Head.rotation.x=.12*At}else if(nt){let St=Wt?Xc(bt,0,.38,.66,1):0;for(let It of["L","R"])cr(b,It,fe((It==="L"?1:-1)*5.8,23.9+4.4*St,11+1.65*St),Wt?1-Dn(bt,.56,1):At);a.Head.rotation.x=.115*At}s.rotation.y=st,s.updateMatrixWorld(!0),c.position.set(s.position.x,1.3,s.position.z),c.visible=!["sit","meal","rise"].includes(ft);function _t(St){return St.multiplyScalar(r).applyQuaternion(s.quaternion).add(s.position)}if(M.visible=Pt&&bt>.17&&bt<.87,M.visible){M.position.copy(_t(Et));let St=fe(238,54,164).lerp(fe(226,43,175),Lt);St.y+=7*zi(Lt*Ke),M.quaternion.setFromUnitVectors(fe(0,0,1),St.sub(M.position).normalize()),w.visible=bt>.335&&bt<.65}let zt=Ut?Xc(bt,0,.19,.82,1):0;for(let St of["owner","fish"]){let{root:It,rice:ce,glaze:bn}=v[St],ei=nt&&St===Rt;if(It.visible=f?.id===St||at[St]||!!ei||!!(h[St]&&H.find(wi=>wi.name==="scoop")?.who===St&&!Pt&&!ct),!!It.visible)if(bn(h[St]),It.position.copy(_[St]),It.rotation.y=0,ce.scale.y=1,f?.id===St)ce.scale.y=f.save?1:.001,It.position.copy(f.from).lerp(_t(fe(0,27,13)),f.amount),It.position.y+=8*zi(Ke*f.amount);else if(ei){let wi=_t(fe(0,24.3,12.5));Pt?(It.position.set(240,38.7,189).lerp(fe(226,39,175),At).lerp(wi,Dn(bt,.73,1)),It.position.y+=3*zi(Ke*At),ce.scale.y=Math.max(.001,Dn(bt,.59,.72))):(It.position.lerp(wi,At),Wt&&(It.position.y+=6*zi(At*Ke))),It.rotation.y=st}else at[St]?St==="fish"&&Ut&&(It.position.lerp(_t(a.Bowl.position.clone().add(fe(0,-7.945,1.1))),zt),It.position.y+=5*zi(Ke*zt),ce.scale.y=Math.max(.001,1-.48*Dn(bt,.26,.4)-.52*Dn(bt,.57,.76))):(It.position.set(240,38.7,189),ce.scale.y=.001)}R.visible=!0,R.position.copy(T),R.rotation.set(0,Ke/2,0),R.scale.setScalar(r),y.visible=!1,Ut&&(R.position.lerp(_t(a.Spoon.position.clone().add(fe(0,-7.945,1))),zt),R.position.y+=4*zi(Ke*zt),R.quaternion.slerp(a.Spoon.quaternion,zt),y.visible=a.Bite.scale.x>.01,y.scale.copy(a.Bite.scale).multiplyScalar(r),y.position.copy(_t(a.Bite.position.clone().add(fe(0,-7.945,1)))));let jt=ft==="wave"||Ut&&bt>.75?"happy":Y%5>4.89?"blink":"calm";s.userData.face!==jt&&(s.expression(jt),s.userData.face=jt),e.update(Y,!!h.deadline,Tt),L&&bt>=1&&(L.done?.(),L=null,$=0)}let mt=Wc("#kitchen"),yt=Wc("#china"),wt=Object.fromEntries([...mt.querySelectorAll("[data-k]")].map(F=>[F.dataset.k,F])),vt=Wc("#portion");vt.onchange=()=>{Ct=Number(vt.value)};for(let[F,Y]of Object.entries(wt))Y.onclick=()=>Q(F);function B(){yt.querySelector("section").replaceChildren();for(let[F,Y]of[["fish","\u963F\u6C50"],["owner","\u4E3B\u4EBA"]]){let K=document.createElement("div"),lt=document.createElement("h3");lt.textContent=Y,yt.querySelector("section").append(lt,K);for(let ft of["auto",...Object.keys(yn)]){let ht=document.createElement("button");ht.innerHTML=ft==="auto"?"\u968F\u963F\u6C50\u9009":J1(ft)+yn[ft].name,ht.setAttribute("aria-pressed",String(q[F]===ft)),ht.onclick=()=>{q[F]=ft;for(let Mt of K.children)Mt.setAttribute("aria-pressed",String(Mt===ht))},K.appendChild(ht)}}yt.open||yt.showModal()}function C(){return h.fish&&!at.fish||h.owner&&!at.owner}function P(){Wc("#kLight").textContent=document.body.classList.contains("dark")?"\u767D\u5929":"\u591C\u706F";let F=!!L||!!H.length,Y=Math.max(0,Math.ceil((h.deadline-xt)/1e3)),K=F||!!(h.deadline||h.count||h.fish||h.owner);wt.cook.disabled=vt.disabled=K,wt.eat.disabled=F||!(h.fish||h.count),wt.owner.disabled=F||!(h.owner||h.count),wt.owner.textContent=h.owner?"\u5403\u6211\u7684\u996D":h.count?"\u7ED9\u4E3B\u4EBA\u76DB\u996D":"\u6211\u7684\u996D",wt.save.hidden=!at.owner||F,wt.retrieve.hidden=!p.length||!!h.owner||F||!!h.deadline||S,wt.retrieve.textContent="\u53D6\u56DE\u7559\u996D\uFF08"+p.length+"\uFF09",wt.wave.disabled=F,wt.cook.textContent=h.deadline?"\u716E\u996D\u4E2D "+Y+" \u79D2":"\u716E\u996D";let lt=C()?"\u6B63\u5728\u76DB\u996D":h.deadline?"\u6B63\u5728\u716E "+h.batch+" \u7897":h.count?"\u9505\u91CC\u4F59 "+h.count+" \u7897":h.fish||h.owner?"\u5DF2\u76DB\u597D":"\u9505\u91CC\u6CA1\u996D",ft=[at.fish?"\u963F\u6C50 \xB7 "+yn[h.fish].name:"",at.owner?"\u4E3B\u4EBA \xB7 "+yn[h.owner].name:""].filter(Boolean).join("\u3000");Wc("#hint").textContent=[L?.note||ft||pt||"\u6696\u6A58\u53A8\u623F",lt].join("\u3000\xB7\u3000"),document.documentElement.dataset.kitchen=L?.name||"idle"}function W(){let F={...h};return f&&!f.save&&(F[f.id]=null),{stock:F,stored:[...p],prefs:{...q},warm:S,count:Ct}}function J(F){let Y=F?.stock;if(!Y||![Y.count,Y.batch].every(ft=>Number.isInteger(ft)&&ft>=0&&ft<=4)||!Number.isFinite(Y.deadline))return;let K=ft=>Object.hasOwn(yn,ft),lt=ft=>K(ft)?ft:null;Object.assign(h,{count:Y.count,batch:Y.batch,deadline:Y.deadline,cycle:Number(Y.cycle)||0});for(let ft of["fish","owner"])h[ft]=lt(Y[ft]),at[ft]=!!h[ft],h.styles[ft]=lt(Y.styles?.[ft])||h.styles[ft],q[ft]=lt(F.prefs?.[ft])||"auto";p=Array.isArray(F.stored)?F.stored.filter(K):[],S=!!F.warm&&h.count>0,[1,2,3,4].includes(F.count)&&(Ct=F.count,vt.value=String(Ct)),U(0,0,Date.now(),!1)}return{snapshot:W,restore:J,closeDoors:tt,get warm(){return S},get pot(){return h},enter(F,Y,K){s.position.set(F,1,Y),st=K,pt=""},get inAction(){return!!(L||H.length)},doors:e.doors,room:n,fish:s,shade:c,action:Q,update:U,ui:P,cut(F,Y){e.upper.visible=e.windowTrim.visible=F,e.shelf.visible=Y},get active(){return!!(L||H.length||h.deadline||S||Object.values(e.doors).some(F=>F.value||F.goal))}}}var te=i=>document.querySelector(i),ps=te("canvas"),_r=new pf({canvas:ps,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Je=new Ya,Vi=new Qs(-1,1,1,-1,1,6600),qc=new dn(74,1,1,4e3),di=new xc(16772566,2.05);di.position.set(990,970,665);di.target.position.set(648,0,288);di.castShadow=!0;Object.assign(di.shadow.camera,{left:-900,right:900,top:750,bottom:-750,near:2,far:2400});di.shadow.mapSize.set(2048,2048);di.shadow.normalBias=1;di.shadow.bias=-15e-5;_r.shadowMap.enabled=!0;_r.shadowMap.type=kr;_r.shadowMap.autoUpdate=!1;Je.add(di,di.target,new pc(16776447,16771311,1.94));var ks=Math.PI,co=Math.sin,hs=Math.cos,tg=76,fg=()=>(tg=tg*16807%2147483647)/2147483647,bM=i=>i[Math.floor(fg()*i.length)],Zc=16775399,fs=16770490,Jf=12218951,Ma=14786144,Sa=16761204;var ug=4215666;var wM=3379100,ip=7852223,sp=12380906,dg=15370134;var TM=11899864;var AM=5086313,EM=11458133,eg=16763730,CM=new de({roughness:.91}),pg=new me,RM=new ji(.5,.5,1,32),IM=new fc(.5,10,7),Ie=Je,Jc=new Map,Yc=new De;function gr(i,t,e,n,s){let r=Ie,o=new ee;return r.add(o),o.position.set(i,t,e),o.rotation.y=n,Ie=o,s(),Ie=r,o}function Ht(i,t,e,n,s,r,o,a=0,l=0,c=0,h=pg){if(o==null||!(Math.min(n,s,r)>0)||Math.max(n,s,r)>1500)throw Error([i,t,e,n,s,r,o]);Jc.has(Ie)||Jc.set(Ie,new Map);let d=Jc.get(Ie);d.has(h)||d.set(h,[]),Yc.position.set(i,t,e),Yc.rotation.set(l,a,c,"YXZ"),Yc.scale.set(n,s,r),Yc.updateMatrix(),d.get(h).push([Yc.matrix.clone(),o])}function PM(){for(let[i,t]of Jc)for(let[e,n]of t){let s=new Li(e,CM,n.length);n.forEach(([r,o],a)=>{s.setMatrixAt(a,r),s.setColorAt(a,new Kt(o))}),s.castShadow=s.receiveShadow=!0,i.add(s)}Jc.clear()}function hp(i,t,e,n,s,r){Ht(i,t,e,n,s,n,r,0,0,0,RM)}function LM(i,t,e,n,s){Ht(i,t,e,n,n,n,s,0,0,0,IM)}function mg(i,t=128,e=128){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Ts(n);return s.colorSpace=Ve,s}var zs=mg(i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"white"),t.addColorStop(.5,"#ffffff90"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)});function DM(i,t,e,n,s=.32,r=.39){let o=new Vt(new we(e,n),new he({map:zs,color:4731978,transparent:!0,opacity:s,depthWrite:!1}));o.position.set(i,r,t),o.rotation.x=-ks/2,Ie.add(o)}function jf(i,t,e,n=16){Ht(i,t+n*.6,e,n*1.42,n*1.2,n*1.42,Ma),Ht(i,t+n*1.1,e,n*1.62,n*.29,n*1.62,fs);for(let s=0;s<10;s++){let r=s*2.4;Ht(i+co(r)*n*.56,t+n*(1.65+s*.074),e+hs(r)*n*.56,n*.53,n*1.64,n*.45,bM([EM,AM,6927224]),r,.5+s*.06)}}var Mi=[["\u5367\u5BA4",0,0,288,288,15655674],["\u5BA2\u5385",288,0,672,288,16769980],["\u6D74\u5BA4",0,288,192,288,12904945],["\u53A8\u623F",192,288,288,288,16768422],["\u7384\u5173",480,288,144,288,15853006],["\u6E38\u4E50\u56ED",624,288,336,288,16766669],["\u9662\u5B50",960,0,gi,576,10141304]],fp=new ee,up=new ee;Je.add(fp,up);Ie=up;Ht(793,-14,433,350,26,302,4349554);Ht(793,-7,433,350.2,7,302.2,14852191);var dp=new ee,pp=new ee;Je.add(dp,pp);Ie=pp;Ht(552,-14,436,156,26,296,4349554);Ht(552,-7,436,156.2,7,296.02,14852191);var mp=new ee,gp=new ee;Je.add(mp,gp);Ie=gp;Ht(95,-14,433,206,26,302,4349554);Ht(95,-7,433,206.2,7,302.2,14852191);var xp=new ee,_p=new ee;Je.add(xp,_p);Ie=_p;Ht(143,-14,143,302,26,302,4349554);Ht(143,-7,143,302.2,7,302.2,14852191);var yp=new ee,vp=new ee;Je.add(yp,vp);Ie=vp;Ht(336,-14,432,298,26,300,4349554);Ht(336,-7,432,298.2,7,300.15,14852191);var go=new ee,Mp=new ee;Je.add(go,Mp);Ie=Mp;Ht(624,-14,144,682,26,298,4349554);Ht(624,-7,144,682.2,7,298.15,14852191);Ie=go;Ht(480,-19,288,977,23,592,4810363);Ht(480,-10,288,979,7,594,15774848);var fo=new ee;Je.add(fo);Ie=fo;Ht(960+gi/2,-17,288,gi+1,23,576,10316099);Ht(960+gi/2,-9,288,gi+1,10,576,7777884);Ht(720,-17,804,1440,23,456,10316099);Ht(720,-9,804,1440,10,456,7777884);Ht(720,-4.7,804,1440,8.6,456,9878361);Ie=go;DM(720,516,2050,1460,.44,-34);var Sp=new ee;fo.add(Sp);for(let[i,[t,e,n,s,r,o]]of Mi.entries()){Ie=i===6?fo:i===5?fp:i===4?dp:i===2?mp:i===0?xp:i===1?Je:i===3?yp:go,Ht(e+s/2,-4.7,n+r/2,s,8.6,r,new Kt(o).multiplyScalar(.76)),i===6&&(Ie=Sp);let a=i>1,l=a?24:18;for(let c=0;c<r/l;c++)for(let h=a?0:-(c%3)*32;h<s;h+=a?24:96){let d=Math.max(0,h),u=Math.min(h+(a?24:96),s);Ht(e+(d+u)/2,-1,n+c*l+l/2,u-d-(i===6?.03:.65),2,l-(i===6?.04:.62),new Kt(i===3&&(h/24+c)%2===0?16772039:o).multiplyScalar(.92+fg()*.1))}}Ie=Sp;for(let i=588;i<1032;i+=24)for(let t=12;t<1440;t+=24)Ht(t,-1,i,23.97,2,23.96,new Kt(10470007).multiplyScalar(.94+.07*co(t/59)*hs(i/47)+.05*co(t*11+i*13)));Ie=go;Ht(552,1,586,137,3,20,16768425);Ie=Je;var gg=X1(),UM=q1(Je),ze="clear";te("#weather").onchange=i=>{ze=i.target.value,Te.weatherChanged(),document.body.dataset.weather=ze,Ue()};var ng=Vm({b:Ht,group:gr,texture:mg}),ke=[],rp=[],NM=new de({color:7853551,transparent:!0,opacity:.38,roughness:.3,depthWrite:!1});function ig(i,t,e,n,s){let r=new Vt(pg,NM);r.position.set(i,t,e),r.scale.set(n,s,2),Ie.add(r)}var op=60,xr=3*op;function ms(i,t,e,n,s,r,o,a=0){let l=s,c=xr,h=[],d=0,u=gr(i,0,t,e?-ks/2:0,()=>{function m(g,S,p=0,f=c){let x=(g+S)/2,v=S-g;if(v<=0)return;let M=f===c?f-10:f;Ht(x,(M+p)/2,0,v,M-p,l,o),p===0&&(Ht(x,6,0,v,12,l+2,Ma),Ht(x,14,0,v,4,l+3,fs),Ht(x,36,0,v,3,l+1.3,Zc)),f===c&&(Ht(x,c-3,0,v,6,l+2,ug),Ht(x,c-9,0,v,6,l+1,fs))}for(let[g,S,p,f]of r){let x=(g+S)/2,v=S-g;m(d,g),d=S;let M=p==="high"?99:49,w=p==="high"?144:134;if(h.push(gr(0,0,0,0,()=>m(g,S,w,c))),p==="win"||p==="high"){if(m(g,S,0,M),a&&!(e&&i===960)&&p==="win"){let R=gg.windowView(e?"west":a===1?"south":"north",v/(w-M)),y=new Vt(new we(v,w-M),new he({map:R}));y.rotation.y=e||a===1?ks:0,y.position.set(x,(M+w)/2,0),Ie.add(y)}else ig(x,(M+w)/2,0,v,w-M);for(let R of[M,w])Ht(x,R,0,v+8,6,l+9,fs);let E=v>200?5:2;for(let R=0;R<=E;R++)Ht(g+R*v/E,(M+w)/2,0,4,w-M,l,Zc);if(Ht(x,w-21,0,v,3,l,Zc),v>200){for(let R=0;R<38;R++)Ht(g+5+R*(v-10)/38,145+3*hs(R*.72),9,8,15+5*hs(R*.72),5,R%2?ip:sp);for(let R of[-1,1])for(let y=0;y<4;y++)Ht(x+R*(v/2-y*6),95,10+y%2*4,7,93,5,y%2?ip:sp)}}else{for(let E of[g,S])Ht(E,66,0,4,132,l+5,fs);if(h.push(gr(0,0,0,0,()=>Ht(x,133,0,v+6,6,l+6,Ma))),Ht(x,1,0,v,2,l+2,Ma),p==="slide")for(let E of[0,1]){let R=gr(g+v/4+E*v/2,0,E?3:-3,0,()=>{ig(0,65,0,v/2-3,118);for(let y of[-1,1])Ht(y*(v/4-2),66,0,4,130,4,f);for(let y of[7,30,106,127])Ht(0,y,0,v/2,6,5,f);Ht(0,15,0,v/2-5,21,4,f),Ht(E?-v/4+7:v/4-7,61,0,3,22,7,Jf)});E===(e&&i===960?0:1)&&rp.push(y=>R.position.x=g+v/4+E*v/2+(E?-1:1)*y*(v/2-3))}else{let E=p==="reverse",R=E?-1:1,y=gr(E?S:g,0,0,0,()=>{for(let _=0;_<7;_++)Ht(R*(3+(_+.5)*(v-6)/7),66,0,(v-6)/7-.45,126,5,f);for(let _ of[10,109,121])Ht(R*v/2,_,0,v-6,4,6.5,fs);Ht(R*v/2,83,0,19,19,7,Zc,0,0,.785),Ht(R*v/2,83,0,5,15,8,eg),Ht(R*v/2,83,0,15,5,8,eg);for(let _ of[-1,1])LM(R*(v-11),58,_*4,7,Sa)});rp.push(_=>y.rotation.y=(E||!e||i===624?1:-1)*_*ks/2)}}}m(d,n)});ke.push({g:u,headers:h,side:a,x:i,z:t,vertical:e,length:n})}ms(0,0,!1,960,14,[[489,844,"win"]],10673884,-1);ms(0,576,!1,960,14,[[278,436,"win"],[516,588,"door",wM],[782,848,"win"]],16767928,1);ms(0,0,!0,576,14,[[30,111,"win"],[458,534,"high"]],13557739,-1);ms(960,0,!0,576,14,[[136,257,"slide",ip],[337,433,"win"]],12707031,1);ms(288,0,!0,288,10,[[202,268,"door",TM]],14009833);ms(0,288,!1,480,10,[[112,174,"reverse",sp],[342,464,"slide",Sa]],16308408);ms(624,288,!1,336,10,[],16239824);ms(192,288,!0,288,10,[],11787741);ms(480,288,!0,288,10,[[14,128,"slide",Sa]],16769462);ms(624,288,!0,288,10,[[26,92,"door",dg]],16765643);var ui=Y1(Je),xg=gr(373,0,160,.55,()=>{Ht(0,17,0,68,22,65,Ma),Ht(0,11,0,69,3,66,Sa);for(let i of[-1,1])for(let t of[-1,1])Ht(i*26,5,t*24,7,10,7,Jf);Ht(0,34,5,51,10,49,Zc),Ht(0,49,-24,68,48,16,Sa);for(let i of[-1,1])Ht(i*29,38,1,10,22,61,Sa);Ht(0,54,-14,32,26,4,dg),Ht(0,54,-12,15,4,1,fs),Ht(0,54,-12,4,15,1,fs);for(let i of[-1,1])Ht(i*29,49,1,11,4,62,16764305)});xg.userData.action="read";hp(430,34,202,44,5,Ma);hp(430,16,202,12,32,Jf);hp(430,3,202,31,5,Jf);jf(430,36,202,8);jf(496,0,32,14);jf(916,0,40,22);jf(836,0,39,13);Ie=go;Ie=Je;var $c=new Vt(new me(960,6,576),new de({color:16774620}));$c.position.set(480,xr+$c.geometry.parameters.height/2,288);Je.add($c);for(let[i,t]of[[552,381],[480,151],[850,164],[141,98],[342,431]]){let e=new Vt(new ji(21,21,4,16),new he({color:16774859}));$c.add(e),e.position.set(i-480,-4,t-288)}function bp(i){return i.map(([t,e,n=14])=>(Ie=ke[t].g,gr(e,0,0,0,()=>{Ht(0,(xr-10)/2,0,.8,xr-10,n,fs),Ht(0,xr-8,0,.8,4,n+1,fs),Ht(0,xr-3,0,.8,6,n+2,ug)})))}var FM=bp([[1,618.3],[3,282.3]]),OM=bp([[1,474.3],[1,629.7]]),BM=bp([[1,197.8],[2,282.25],[5,197.8,10]]);Ie=Je;PM();var _e=v1(Je,ui.volumes),He=Q1(ui,zs);He.update(0,0);var kM=[new ue(new X(1,0,0),-185.45),new ue(new X(-1,0,0),486.55),new ue(new X(0,0,1),-281.45),new ue(new X(0,0,-1),584.55)],Yt=1,Xf=new Vt(new we(78,39),new he({map:zs,transparent:!0,depthWrite:!1,color:3746896,opacity:.54}));Xf.rotation.x=-ks/2;Je.add(Xf);var zM=[new ue(new X(1,0,0),-282.9),new ue(new X(-1,0,0),967),new ue(new X(0,0,-1),293.1)],Kn=!1,Bs=!0,us=!1;te("#daytime").onclick=()=>{Kn=!Kn,Ue()};var ti=z1(ui,zs,Yr(2)),VM=[new ue(new X(1,0,0),8.2),new ue(new X(-1,0,0),198.3),new ue(new X(0,0,1),-281.8),new ue(new X(0,0,-1),584.2)],Si=N1(ui,zs,Yr(5)),GM=[new ue(new X(1,0,0),-617.8),new ue(new X(-1,0,0),968.2),new ue(new X(0,0,1),-281.8),new ue(new X(0,0,-1),584.2)],Te=R1(ui,zs,()=>ze,Yr(6)),F5=[new ue(new X(1,0,0),-951.8)],ye=b1(Je,zs),fn=O1(ui,zs,[Si.fish,_e.fish,He.fish,ti.fish],Yr(4)),HM=[new ue(new X(1,0,0),-473.8),new ue(new X(-1,0,0),630.2),new ue(new X(0,0,1),-287.8),new ue(new X(0,0,-1),584.2)],Ze=W1(ui,zs,[ye.fish,Te.fish,Si.fish,fn.fish,_e.fish,He.fish,ti.fish],i=>(i!==void 0&&(Rn[0]=i),Rn[0]),()=>{fn.resync(),ye.resync()},i=>fn.attach(i),()=>ze==="snow"),WM=[new ue(new X(1,0,0),8.2),new ue(new X(-1,0,0),294.2),new ue(new X(0,0,1),8.2),new ue(new X(0,0,-1),294.2)],ep=new _c,XM=new ue(new X(0,1,0),0),jc=null;function _g(i,t){ep.setFromCamera({x:2*i.x/innerWidth-1,y:1-2*i.y/innerHeight},Vi);let e=ep.intersectObjects(Bt===6||Bt===-1?[Te.room]:Bt===5?[Si.room]:Bt===4?[fn.room]:Bt===2?[ti.room]:Bt===0?[Ze.room]:Bt===3?[He.room]:[ui.root,_e.fish,xg,..._e.props,_e.book],!0),n;t:for(let r of e)if(!(r.object.material?.transparent||r.object.isSprite)){for(let o=r.object;o;o=o.parent)if(!o.visible)continue t;if((Bt===6||Bt===-1)&&mn(r.point.x-960,r.point.z)&&r.point.y>4)break;for(let o=r.object;o;o=o.parent)if(o.userData.action){n=o.userData.action;break t}}let s=ep.ray.intersectPlane(XM,new X);if(Bt===6||Bt===-1){if(!s||!Jm(s.x-960,s.z))return;if(!t)return n||"walk";let r=()=>n?Te.action(n):Te.clickWalk(s.x-960,s.z);if(Yt===6&&Sn<0)bi=!1,Mn=null,r();else{let o=Bt===-1;il(6),mo=o,jc=r}Ue();return}if(!t)return n;if(Bt===5){n&&Si.action(n),Ue();return}if(Bt===4){n&&fn.action(n),Ue();return}if(Bt===2){n&&ti.action(n),Ue();return}if(Bt===0){n&&Ze.action(n),Ue();return}if(Bt===3){n&&He.action(n),Ue();return}if(n)return qf(n);s&&s.x>=288&&s.x<=960&&s.z>=0&&s.z<=288&&qf("walk",[s.x,s.z])}function qf(i,t){if(i==="light"){Yr(1)(!0),Ue();return}if(i==="tv"){us=!us,us?(Bs=!0,We=0,vi=.56,fi=ks-.32,uo=1.35,el=-44,nl=0,_e.go("tv")):tl(),Ue();return}if(i==="screen"){Bs=!Bs,Ue();return}us&&(us=!1,tl()),_e.go(i,i==="wave"?fi:t),Ue()}for(let i of document.querySelectorAll("[data-do]"))i.onclick=()=>qf(i.dataset.do);var sg=[...Je.children].filter(i=>i.isHemisphereLight);te("#kLight").onclick=()=>{Yr(3)(!0),Ue()};var Qn=0,np=0;function yg(i){if(!document.hidden&&i-np>32&&(Bt>=0&&Bt<=6||Si.active||fn.active||ti.active||_e.active||He.active||We===2||Bt===-1||ze!=="clear")){let t=Math.min((i-np)/1e3,.13);if(np=i,Qn+=t,QM(t),Yt===6&&Sn<0){if(jc&&!Te.active){let e=jc;jc=null,e()}Te.adjustRain(),Ze.wearingCoat!==(ze==="snow")&&!Te.active&&Te.changeCoat(()=>Ze.weatherDress(ze==="snow"))}(Bt===6||Bt===-1||Te.active||Te.melting)&&Te.update(t,Qn),(Bt===5||Si.active)&&Si.update(t,Qn),(Bt===4||fn.active)&&fn.update(t,Qn),(Bt===2||ti.active)&&ti.update(t,Qn),(Bt===0||Ze.active||Ze.inAction)&&Ze.update(t,Qn),(Yt===1&&Bt===1||_e.active)&&_e.update(t),(Yt===3&&Bt===3||He.active)&&He.update(t,Qn,Date.now(),Yt===3),i>lg&&(lg=i+1e3,Ap()),Ue()}requestAnimationFrame(yg)}requestAnimationFrame(yg);var Yf=kt.clamp,fi=.24,vi=.49,uo=1,We=0,lo=!1,ba=!0,Kc=!0,Ta=0,Bt=1,el=0,nl=0,vg=[[552,95,550,0],[552,95,233,-1.84],[336,95,235,-1.45]],Mg=te("nav"),Sg=te("#labels"),qM=["\u5168\u5C4B",...Mi.map(i=>i[0])],YM=[[138,224],[472,208],[94,398],[338,410],[551,376],[712,406],[1136,302]];function wp(i,t,e){let n=document.createElement("button");return n.textContent=t,n.onclick=e,i.appendChild(n),n}var ZM=qM.map((i,t)=>wp(Mg,i,()=>il(t-1))),JM=Mi.map(([i],t)=>wp(Sg,i,()=>il(t)));fn.resync();var po=[Ze,_e,ti,He,fn,Si,Te],Sn=-1,ds=-1,bi=!1,ho=0,mo=!1,jM=te("#trip"),bg=te("#skip"),Hf=te("#wander");function wa(i){Bt=i,Ta=0,We===2&&(We=0),tl()}function il(i){if(jc=null,Mn=null,mr=0,bi=!1,ho=0,i<0){mo=!0,ds=-1,ye.route||(Sn=-1),wa(-1);return}if(mo=!1,ye.route){We===2&&wa(-1),ds=i===ye.route.end?-1:i,Ue();return}if(Yt===i){Sn=-1,wa(i);return}Sn=i,$f(),Ue()}function $f(){let i=po[Yt];Yt===1&&(_e.seat||_e.active)&&_e.go("stand"),Yt===0&&i.wake(),Yt===2&&i.wrapUp(),Yt===5&&i.action("stop"),Yt===6&&i.action("stop")}function Zf(i){let t=po[i];return i===0||i===3?t.inAction:i===1?_e.seat||_e.active:t.active}function $M(){if(Yt===4&&!fn.indoor&&!fn.active){fn.action("shoes");return}if(Zf(Yt)||Zf(Sn)||Yt===6&&!Te.home())return;let i=po[Yt];Yt===3&&(He.warm||!He.closeDoors())||(Yt===0&&i.leave(),ye.begin(Yt,Sn,i.fish,po[Sn].fish,Sn!==6),Yt=-1,(Bt!==-1||We===2)&&wa(-1))}function wg(){let i=ye.route.end;if((i===6||ye.route.rooms[0]===6)&&Ze.weatherDress(i===6&&ze==="snow"),i!==6){let t=po[i],e=t.fish.parent,n=e.worldToLocal(ye.route.final.clone());t.enter(n.x,n.z,ye.route.heading-e.rotation.y),t.update(0,Qn)}if(ye.finish(),Yt=i,Sn=-1,ho=0,ds>=0&&ds!==i){Sn=ds,ds=-1,$f();return}ds=-1,!mo&&!bi?wa(i):Ue()}var rg=jm(),Mn=null,mr=0,Wf=0,Qc="";function KM(i){if(mr>0){Ze.sleeping?(mr=Math.max(0,mr-i),mr||Ze.wake()):Ze.inAction||(mr=0);return}if(Zf(Yt)&&!(Yt===1&&!_e.active))return;if(!Mn){if(ho+=i,ho<Wf)return;if(Mn=rg.choose(Yt,He.pot,ze,Qn,new Date().getHours(),Te.snowState.built),Qc=Mn.label,Mn.id!==Yt){Sn=Mn.id,$f();return}}if(Mn.id!==Yt){Mn=null;return}let{key:t}=Mn;if(Yt===6&&(ze==="rain"&&["swing","bench"].includes(t)||t==="snowman"&&ze!=="snow")){Mn=null,ho=0,Wf=1;return}t!=="pause"&&(Yt===1?_e.go(t):po[Yt].action(t)),t==="sleep"&&(mr=Mn.wait),rg.record(Mn,Qn),Wf=Mn.wait+Math.random()*15,ho=0,Mn=null}function QM(i){ye.route?(ye.update(i),ye.changing&&ye.shoeProgress>=.5&&Ze.weatherDress(ye.route.end===6&&ze==="snow"),ye.done&&wg()):Sn>=0?(Yt===1&&_e.seat&&!_e.active&&_e.go("stand"),Yt===2&&ti.wrapUp(),Yt===0&&Ze.wake(),$M()):He.warm&&Yt!==3&&!Zf(Yt)&&!Gi.size&&!te("#china").open?(Mn=null,Qc="\u56DE\u53A8\u623F\u76DB\u996D",Sn=3,$f()):bi&&Bt===-1&&We!==2&&!te("#china").open&&!Gi.size&&KM(i)}Hf.onclick=()=>{bi=!bi,mo=!0,ho=0,Mn=null,mr=0,Wf=.5,Qc="",!bi&&!ye.route&&(Sn=-1),Ue()};bg.onclick=()=>{ye.route&&wg()};function tS(){let i=ye.route,t=!i&&Sn>=0;if(jM.hidden=We===2||!i&&!t&&Bt>=0,bg.hidden=!i,Hf.hidden=!!i||t,pr(Hf,bi),Hf.textContent=bi?"\u6682\u505C\u81EA\u4E3B\u751F\u6D3B":"\u81EA\u4E3B\u751F\u6D3B",i&&We!==2){let n=ds>=0?" \xB7 \u63A5\u7740\u53BB"+Mi[ds][0]:"";te("#hint").textContent=ye.changing?i.end===6?"\u5728\u5C4B\u6A90\u4E0B\u6362\u5916\u51FA\u978B":"\u56DE\u5BB6\u5566\uFF0C\u6362\u4E0A\u62D6\u978B":i.rooms.map(s=>Mi[s][0]).join(" \u2192 ")+"\u3000"+ye.percent+"%"+n}else t&&We!==2?te("#hint").textContent="\u7B49\u963F\u6C50\u6536\u62FE\u597D\u518D\u53BB"+Mi[Sn][0]+" \xB7 \u70B9\u5168\u5C4B\u53D6\u6D88":bi&&We!==2&&(te("#hint").textContent="\u963F\u6C50\u5728"+Mi[Yt][0]+" \xB7 "+(Qc||"\u4F11\u606F\u4E00\u4F1A\u513F"));document.documentElement.dataset.routine=bi?Qc:"",He.warm&&Yt!==3&&!i&&(te("#hint").textContent+=" \xB7 \u996D\u5DF2\u716E\u597D\uFF0C\u6B63\u5728\u4FDD\u6E29");let e=i?ye.shoeMask:Yt===6||Yt===4&&!fn.indoor?0:3;if(Te.spare.forEach((n,s)=>n.forEach((r,o)=>r.visible=s===+!((Yt===4?3:e)&1<<o))),document.documentElement.dataset.footwear=e===3?"slippers":e===0?"boots":"changing",document.documentElement.dataset.shoeStop=String(ye.changing),Yt>=0){let n=po[Yt].fish.getWorldPosition(new X);document.documentElement.dataset.feet=[Math.round(n.x),Math.round(n.z)].join(",")}document.documentElement.dataset.resident=String(Yt),document.documentElement.dataset.transit=i?"walking":t?"waiting":"idle",document.documentElement.dataset.room=String(Bt)}var ap=!1;te("#yardZoom").onclick=()=>{ap=!ap,el=nl=0,uo=1,Ue()};function tl(){us=!1;let i=vg[Ta];fi=We===2?i[3]:We===1?0:Bt===0?-.35:Bt===1?.24:Bt===2?ks-1.22:Bt===3?ks-.53:Bt===4?1.87:Bt===5?-.33:Bt===6?.22:.27,vi=We===2?-.14:We===1?ks/2:Bt===0?.57:Bt===1?.49:Bt===2?.54:Bt===3?.52:Bt===4||Bt===5?.56:.86,uo=1,el=nl=0,Ue()}var pr=(i,t)=>i.setAttribute("aria-pressed",String(t)),Tg=[...document.querySelectorAll("#mode button")];Tg.forEach((i,t)=>i.onclick=()=>{We=t,Ta=0,t===2&&(Bt=-1,mo=!0,bi=!1,ds=-1),tl()});var eS=["\u5927\u95E8\u5185\u4FA7","\u7384\u5173\u5C3D\u5934","\u5367\u5BA4\u95E8\u5916"].map((i,t)=>wp(te("#spots"),i,()=>{Ta=t,tl()}));te("#wall").onclick=()=>{ba=!ba,Ue()};te("#open").onclick=()=>{lo=!lo,Ue()};te("#label").onclick=()=>{Kc=!Kc,Ue()};te("#reset").onclick=()=>{We=0,ba=!0,lo=!1,Kc=!0,il(-1)};var Kf=i=>{uo=Yf(uo*i,.7,3.2),Ue()};te("#add").onclick=()=>Kf(1.22);te("#sub").onclick=()=>Kf(.82);var va=1,cp=!1,og="",Gf=(i,t,e)=>new X(i,t,e);function Ue(){cp||(cp=!0,requestAnimationFrame(nS))}function nS(){cp=!1;let i=innerWidth,t=innerHeight,e=We===2,n=We===1,s=Bt===6&&!e,r=Bt===5&&!e,o=Bt===4&&!e,a=Bt===2&&!e,l=Bt===0&&!e;xp.visible=Ze.room.visible=Bt<=0||e||s,_p.visible=l,Ze.show(Yt===0),te("#bedroom").hidden=!l;let c=Bt===3&&!e,h=Bt===1&&!e;go.visible=!h&&!c&&!l&&!a&&!o&&!r,Mp.visible=h,yp.visible=He.room.visible=!h&&!l&&!a&&!o&&!r,vp.visible=c,ui.root.visible=!c&&!l&&!a&&!o&&!r,mp.visible=ti.room.visible=!h&&!c&&!l&&!o&&!r,dp.visible=fn.room.visible=!h&&!c&&!l&&!a&&!r,fp.visible=Si.room.visible=Bt<0||r||s,fo.visible=Te.room.visible=Bt<0||s,Te.show(Yt===6),te("#yard").hidden=!s,up.visible=r,Si.show(Yt===5),te("#play").hidden=!r,pp.visible=o,fn.show(Yt===4),te("#entry").hidden=!o,gp.visible=a,ti.show(Yt===2),te("#bathroom").hidden=!a,_e.fish.visible=Yt===1&&!c,He.fish.visible=Yt===3,He.shade.visible=Yt===3&&He.fish.position.y<2,te("#kitchen").hidden=!c,document.body.classList.toggle("cooking",c),_r.clippingPlanes=s?[]:r?GM:o?HM:a?VM:l?WM:h?zM:c?kM:[],document.body.classList.toggle("single",h||c||l||a||o||r||s),document.body.classList.toggle("dark",Kn),te("#actions").hidden=!h,Tg.forEach((y,_)=>pr(y,We===_)),ZM.forEach((y,_)=>pr(y,_===Bt+1)),eS.forEach((y,_)=>pr(y,_===Ta)),Mg.hidden=e,te("#spots").hidden=!e,te("#wall").disabled=e||n,te("#label").disabled=e,pr(te("#wall"),!ba),pr(te("#label"),Kc),pr(te("#open"),lo),te("#open").textContent=lo?"\u81EA\u52A8\u95E8":"\u5C55\u793A\u5F00\u95E8",te("#hint").textContent=e?"\u62D6\u52A8\u73AF\u987E \xB7 \u4E0B\u65B9\u5207\u6362\u7AD9\u4F4D":i<680?"\u53CC\u6307\u7F29\u653E \xB7 \u70B9\u51FB\u4E0B\u65B9\u5207\u6362\u623F\u95F4":n?"\u70B9\u9662\u5B50\u8D70\u52A8 \xB7 \u62D6\u52A8\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E":Bt<0?"\u70B9\u9662\u5B50\u8D70\u52A8 \xB7 \u62D6\u52A8\u65CB\u8F6C \xB7 \u53F3\u952E\u5E73\u79FB":Mi[Bt][0]+"   "+Mi[Bt][3]/op+" \xD7 "+Mi[Bt][4]/op+" m  \xB7  \u70B9\u51FB\u5168\u5C4B\u8FD4\u56DE",s&&Te.ui(),r&&Si.ui(),o&&fn.ui(),a&&ti.ui(),l&&Ze.ui(),c&&He.ui(),tS();let d=e?qc:Vi;if(h){te("#hint").textContent=us?Bs?"\u6B63\u5728\u64AD\u653E \xB7 \u6D77\u8FB9\u7684\u665A\u971E":"\u7535\u89C6\u5DF2\u5173\u95ED":_e.status();for(let y of document.querySelectorAll("[data-do]")){let _=y.dataset.do;pr(y,_==="light"?Rn[1]:_==="tv"?us:_==="screen"?Bs:_===_e.seat||_===document.documentElement.dataset.act),_==="sofa"&&(y.textContent=_e.seat?"\u8D77\u8EAB":"\u5750\u6C99\u53D1"),_==="sofa"&&(y.onclick=()=>qf(_e.seat?"stand":"sofa")),_==="light"&&(y.textContent=Rn[1]?"\u5F00\u706F":"\u5173\u706F"),_==="tv"&&(y.textContent=us?"\u8F6C\u56DE\u6765":"\u770B\u7535\u89C6"),_==="screen"&&(y.textContent=Bs?"\u5173\u7535\u89C6":"\u5F00\u7535\u89C6"),y.hidden=_==="screen"&&!us}}let u=ye.route&&!n&&!e&&!mo,m=s&&ap&&!n&&Yt===6;te("#yardZoom").hidden=n,te("#yardZoom").textContent=m?"\u5168\u666F":"\u8DDF\u968F";let g=m?Te.fish.getWorldPosition(new X):null,[,S,p,f,x]=u?["",ye.point.x-244,ye.point.z-175,488,350]:m?["",g.x-300,g.z-220,600,440]:Bt<0||s?["",0,0,960+gi,1032]:Mi[Bt],v=S+f/2,M=p+x/2;if(e)qc.position.set(...vg[Ta].slice(0,3)),qc.rotation.set(vi,-fi,0,"YXZ"),qc.aspect=i/t,qc.fov=Yf(72/uo,26,100);else{let y=Gf(co(fi)*hs(vi),co(vi),hs(fi)*hs(vi)),_=Gf(hs(fi),0,-co(fi)),T=y.clone().cross(_),b=te("header").getBoundingClientRect().bottom+28,I=te("footer").getBoundingClientRect().top-10,D=f*Math.abs(_.x)+x*Math.abs(_.z),A=f*Math.abs(T.x)+x*Math.abs(T.z)+T.y*(xr+(Bt<0?35:12));va=Math.min((i-36)/(D+38),Math.max(100,I-b)/(A+14))*uo;let N=Gf(v,n?0:(xr-34)/2,M).addScaledVector(_,el).addScaledVector(T,nl+(b+I-t)/2/va);Vi.position.copy(N).addScaledVector(y,2700),Vi.up.copy(T),Vi.lookAt(N),Vi.right=i/(2*va),Vi.left=-Vi.right,Vi.top=t/(2*va),Vi.bottom=-Vi.top}d.updateProjectionMatrix(),d.updateMatrixWorld();let w=y=>y===3&&ti.active||y===2&&Ze.inAction||y===1&&ze==="rain";rp.forEach((y,_)=>y(lo&&!w(_)?1:ye.door(_)));for(let{g:y,headers:_,x:T,z:b,vertical:I,side:D}of ke){y.visible=!h&&!c&&!l&&!a&&!o&&!r||(s?[3]:r?[1,3,6,9]:o?[1,8,9]:a?[1,2,5,7]:l?[0,2,4,5]:c?[1,5,7,8]:[0,3,4,5,6]).includes(ke.findIndex(z=>z.g===y));let A=I?(T-v)*co(fi):(b-M)*hs(fi),N=Bt<0?D!==0&&A<-10:A<-12;y.scale.y=e?1:n?.04:ye.route?D&&N&&!(T===960&&I)?1:.16:!ba||N?1:D?.115:.19;for(let z of _)z.visible=y.scale.y===1}ng.userData.snow.visible=Te.snowDepth>0,ng.visible=ke[1].g.visible&&ke[1].g.scale.y===1,Te.trim.visible=ke[3].g.scale.y===1,Te.coverView();for(let y of FM)y.visible=r;Si.cut(ke[6].g.scale.y===1,ke[9].g.scale.y===1);for(let y of OM)y.visible=o;fn.cut(ke[8].g.scale.y===1,ke[9].g.scale.y===1,ke[1].g.scale.y===1);for(let y of BM)y.visible=a;ti.cut(ke[1].g.scale.y===1,ke[2].g.scale.y===1,ke[7].g.scale.y===1),Ze.cut(ke[0].g.scale.y===1,ke[2].g.scale.y===1),He.cut(ke[1].g.scale.y===1,ke[7].g.scale.y===1),$c.visible=e,ui.west.scale.y=ke[4].g.scale.y,ui.north.scale.y=ke[0].g.scale.y,Xf.position.set(_e.pos.x,_e.pos.y-.21,_e.pos.z),Xf.visible=_e.fish.visible&&!_e.seat,gg.update({night:Kn,wind:Qn,weather:ze}),UM(ze,Qn,fo.visible,Te.shelter),ui.update(Qn,Number(Kn),Bs),ui.cut(h&&ba&&!n&&hs(fi)>.2&&vi<1.04,ke[0].g.scale.y===1,ke[6].g.scale.y===1),di.intensity=Kn?.58:1.94,sg[0].intensity=Kn?1.16:1.94,di.color.setHex(Kn?7773951:16772566),sg[0].color.setHex(Kn?8886766:16776447),ze!=="clear"&&(di.intensity*=ze==="rain"?.42:ze==="snow"?.78:.68,Kn||di.color.setHex(ze==="rain"?11389163:15003647));let E=String(Bt)+(vi<1.04)+ke.map(y=>y.g.scale.y).join("/")+lo;_r.shadowMap.needsUpdate=og!==E,og=E,Qm(Je,Kn),te("#daytime").textContent=Kn?"\u5207\u767D\u5929":"\u5207\u591C\u665A",te("#kLight").textContent=Rn[3]?"\u5F00\u706F":"\u5173\u706F",document.documentElement.dataset.lights=Rn.map(y=>+!y).join(""),fo.visible&&Te.clearSight(d,Te.fish),_r.render(Je,d);let R=Kc&&!e&&Bt<0&&!ye.route;Sg.hidden=!R,R&&JM.forEach((y,_)=>{let[T,b]=YM[_],I=Gf(T,8,b).project(d),D=(1+I.x)*i*.5,A=(1-I.y)*t*.5;y.style.left=D+"px",y.style.top=A+"px",y.hidden=A<73||A>t-93||D<25||D>i-25}),document.documentElement.dataset.ready="yes"}var lp,Tp,Gi=new Map,ag=()=>{let[i,t]=[...Gi.values()];return Math.hypot(i.x-t.x,i.y-t.y)};ps.oncontextmenu=i=>i.preventDefault();ps.onpointerdown=i=>{ps.setPointerCapture(i.pointerId),Gi.set(i.pointerId,i),lp=i,Tp=Gi.size>1};ps.onpointermove=i=>{let t=Gi.get(i.pointerId);if(!t){i.pointerType==="mouse"&&Bt>=0&&Bt<=6&&(ps.style.cursor=_g(i,!1)?"pointer":"grab");return}Math.hypot(i.x-lp.x,i.y-lp.y)>5&&(Tp=!0);let e=i.x-t.x,n=i.y-t.y,s=Gi.size===2?ag():0;if(Gi.set(i.pointerId,i),s)return Kf(ag()/s);We===2?(fi-=e*.005,vi=Yf(vi+n*.005,-1.32,1.32)):i.buttons===2||i.shiftKey||We===1?(el-=e/va,nl+=n/va):(fi-=e*.006,vi=Yf(vi+n*.006,.22,1.55)),Ue()};ps.onpointerup=i=>{i.button===0&&!Tp&&Gi.size===1&&We!==2&&Bt>=-1&&Bt<=6&&_g(i,!0),Gi.delete(i.pointerId)};ps.onlostpointercapture=ps.onpointercancel=i=>Gi.delete(i.pointerId);ps.onwheel=i=>{i.preventDefault(),Kf(Math.exp(-i.deltaY*.0014))};addEventListener("keydown",i=>{te("#china").open||(i.key==="Escape"||i.key==="Home")&&te("#reset").click()});function Ag(){_r.setPixelRatio(Math.min(devicePixelRatio,2)),_r.setSize(innerWidth,innerHeight,!1),Ue()}addEventListener("resize",Ag);Ag();var cg=["#bedroom","#living","#bath","#kitchen","#entry","#play","#yard"].indexOf(location.hash),Eg="xihe.salon.home.v2",lg=0,hg="";function Ap(){let i={room:Yt>=0?Yt:ye.route?.rooms[0],dim:Kn,weather:ze,off:[...Rn],winter:Ze.everyday,food:He.snapshot(),snow:Te.snowState,tv:Bs},t=JSON.stringify(i);if(t!==hg)try{localStorage.setItem(Eg,t),hg=t}catch{document.documentElement.dataset.save="unavailable"}}function iS(){let i;try{i=JSON.parse(localStorage.getItem(Eg))}catch{return}!i||!Number.isInteger(i.room)||!Mi[i.room]||(Yt=i.room,Kn=i.dim===!0,Bs=i.tv!==!1,Array.isArray(i.off)&&Rn.forEach((t,e)=>Rn[e]=i.off[e]===!0),["clear","cloud","snow","rain"].includes(i.weather)&&(ze=i.weather),te("#weather").value=ze,document.body.dataset.weather=ze,Ze.dress(i.winter===!0),He.restore(i.food),Te.restore(i.snow))}iS();cg>=0&&(Yt=cg);Yt===6&&ze==="snow"&&Ze.weatherDress(!0);Yt===3&&He.update(0,Qn);wa(Yt);addEventListener("pagehide",Ap);addEventListener("visibilitychange",()=>{document.hidden&&Ap()});addEventListener("hashchange",()=>il(location.hash==="#yard"?6:location.hash==="#play"?5:location.hash==="#entry"?4:location.hash==="#bath"?2:location.hash==="#bedroom"?0:location.hash==="#kitchen"?3:1));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
