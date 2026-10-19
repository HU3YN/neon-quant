var uu=0,Bc=1,du=2;var kc=1,Ea=2,Kn=3,ci=0,Gt=1,rn=2,On=0,$i=1,ro=2,Vc=3,Gc=4,fu=5,Ei=100,pu=101,mu=102,gu=103,xu=104,yu=200,_u=201,vu=202,Mu=203,Jo=204,Ko=205,bu=206,Su=207,Tu=208,wu=209,Eu=210,Au=211,Cu=212,Ru=213,Iu=214,Aa=0,Ca=1,Ra=2,Ji=3,Ia=4,Pa=5,La=6,Da=7,Ua=0,Pu=1,Lu=2,fi=0,Na=1,Fa=2,Oa=3,Zs=4,za=5,Ba=6,ka=7;var Hc=300,as=301,ls=302,Va=303,Ga=304,oo=306,Ki=1e3,wi=1001,jo=1002,nn=1003,Du=1004;var ao=1005;var Un=1006,Ha=1007;var Pi=1008;var zn=1009,Wc=1010,Xc=1011,$s=1012,Wa=1013,Li=1014,Bn=1015,Sn=1016,Xa=1017,qa=1018,Js=1020,qc=35902,Yc=35899,Zc=1021,$c=1022,Tn=1023,Ds=1026,Ks=1027,Ya=1028,Za=1029,Jc=1030,$a=1031;var Ja=1033,lo=33776,co=33777,ho=33778,uo=33779,Ka=35840,ja=35841,Qa=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37808,rl=37809,ol=37810,al=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,xl=37821,yl=36492,_l=36494,vl=36495,Ml=36283,bl=36284,Sl=36285,Tl=36286;var Ar=2300,Qo=2301,$o=2302,Ac=2400,Cc=2401,Rc=2402;var Uu=3200,Nu=3201;var wl=0,Fu=1,pi="",Rt="srgb",ji="srgb-linear",Cr="linear",pt="srgb";var Yi=7680;var Ic=519,Ou=512,zu=513,Bu=514,Kc=515,ku=516,Vu=517,Gu=518,Hu=519,Pc=35044,jc=35048;var Qc="300 es",Dn=2e3,Rr=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,Sr=Math.PI/180,Us=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function eh(i,e){return(i%e+e)%e}function _f(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vf(i,e,t){return i!==e?(t-i)/(e-i):0}function Tr(i,e,t){return(1-t)*i+t*e}function Mf(i,e,t,n){return Tr(i,e,1-Math.exp(-t*n))}function bf(i,e=1){return e-Math.abs(eh(i,e*2)-e)}function Sf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ef(i,e){return i+Math.random()*(e-i)}function Af(i){return i*(.5-Math.random())}function Cf(i){i!==void 0&&(Lh=i);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rf(i){return i*Sr}function If(i){return i*Us}function Pf(i){return(i&i-1)===0&&i!==0}function Lf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Df(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pn={DEG2RAD:Sr,RAD2DEG:Us,generateUUID:cs,clamp:tt,euclideanModulo:eh,mapLinear:_f,inverseLerp:vf,lerp:Tr,damp:Mf,pingpong:bf,smoothstep:Sf,smootherstep:Tf,randInt:wf,randFloat:Ef,randFloatSpread:Af,seededRandom:Cf,degToRad:Rf,radToDeg:If,isPowerOfTwo:Pf,ceilPowerOfTwo:Lf,floorPowerOfTwo:Df,setQuaternionFromProperEuler:Uf,normalize:Jt,denormalize:Ps},fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==m){let g=1-a,f=l*d+c*p+h*m+u*x,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let M=Math.sqrt(y),w=Math.atan2(M,f*v);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}let _=a*v;if(l=l*g+d*_,c=c*g+p*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-a*p,e[t+2]=c*m+h*p+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new N,Dh=new Pt,et=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],x=s[0],g=s[3],f=s[6],v=s[1],y=s[4],_=s[7],M=s[2],w=s[5],A=s[8];return r[0]=o*x+a*v+l*M,r[3]=o*g+a*y+l*w,r[6]=o*f+a*_+l*A,r[1]=c*x+h*v+u*M,r[4]=c*g+h*y+u*w,r[7]=c*f+h*_+u*A,r[2]=d*x+p*v+m*M,r[5]=d*g+p*y+m*w,r[8]=d*f+p*_+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,m=t*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tc.makeScale(e,t)),this}rotate(e){return this.premultiply(tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tc=new et;function th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=Ir("canvas");return i.style.display="block",i}var Uh={};function Ns(i){i in Uh||(Uh[i]=!0,console.warn(i))}function Xu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nf(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var rt=Nf();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Ir("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ff=0,Fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nc(s[o].image)):r.push(nc(s[o]))}else r=nc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Of=0,ic=new N,Kt=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=Un,o=Pi,a=Tn,l=zn,c=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=cs(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Hc;Kt.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,M=(f+1)/2,w=(h+d)/4,A=(u+x)/4,D=(m+g)/4;return y>_&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=A/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=D/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=A/r,s=D/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),To.subVectors(this.max,pr),_s.subVectors(e.a,pr),vs.subVectors(e.b,pr),Ms.subVectors(e.c,pr),yi.subVectors(vs,_s),_i.subVectors(Ms,vs),Hi.subVectors(_s,Ms);let t=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-Hi.z,Hi.y,yi.z,0,-yi.x,_i.z,0,-_i.x,Hi.z,0,-Hi.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-Hi.y,Hi.x,0];return!sc(t,_s,vs,Ms,To)||(t=[1,0,0,0,1,0,0,0,1],!sc(t,_s,vs,Ms,To))?!1:(wo.crossVectors(yi,_i),t=[wo.x,wo.y,wo.z],sc(t,_s,vs,Ms,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new N,new N,new N,new N,new N,new N,new N,new N],In=new N,So=new Mn,_s=new N,vs=new N,Ms=new N,yi=new N,_i=new N,Hi=new N,pr=new N,To=new N,wo=new N,Wi=new N;function sc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zf=new Mn,mr=new N,rc=new N,Jn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(rc)),this.expandByPoint(mr.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},si=new N,oc=new N,Eo=new N,vi=new N,ac=new N,Ao=new N,lc=new N,Os=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oc.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(oc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=vi.dot(this.direction),l=-vi.dot(Eo),c=vi.lengthSq(),h=Math.abs(1-o*o),u,d,p,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oc).addScaledVector(Eo,d),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){ac.subVectors(t,e),Ao.subVectors(n,e),lc.crossVectors(ac,Ao);let o=this.direction.dot(lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);let l=a*this.direction.dot(Ao.crossVectors(vi,Ao));if(l<0)return null;let c=a*this.direction.dot(ac.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(lc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,m,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,x=c*u;t[0]=d+x*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,kf)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Mi.crossVectors(n,cn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Mi.crossVectors(n,cn)),Mi.normalize(),Co.crossVectors(cn,Mi),s[0]=Mi.x,s[4]=Co.x,s[8]=cn.x,s[1]=Mi.y,s[5]=Co.y,s[9]=cn.y,s[2]=Mi.z,s[6]=Co.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],x=n[6],g=n[10],f=n[14],v=n[3],y=n[7],_=n[11],M=n[15],w=s[0],A=s[4],D=s[8],E=s[12],S=s[1],z=s[5],V=s[9],b=s[13],U=s[2],O=s[6],k=s[10],Z=s[14],C=s[3],P=s[7],W=s[11],F=s[15];return r[0]=o*w+a*S+l*U+c*C,r[4]=o*A+a*z+l*O+c*P,r[8]=o*D+a*V+l*k+c*W,r[12]=o*E+a*b+l*Z+c*F,r[1]=h*w+u*S+d*U+p*C,r[5]=h*A+u*z+d*O+p*P,r[9]=h*D+u*V+d*k+p*W,r[13]=h*E+u*b+d*Z+p*F,r[2]=m*w+x*S+g*U+f*C,r[6]=m*A+x*z+g*O+f*P,r[10]=m*D+x*V+g*k+f*W,r[14]=m*E+x*b+g*Z+f*F,r[3]=v*w+y*S+_*U+M*C,r[7]=v*A+y*z+_*O+M*P,r[11]=v*D+y*V+_*k+M*W,r[15]=v*E+y*b+_*Z+M*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+g*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],v=u*g*c-x*d*c+x*l*p-a*g*p-u*l*f+a*d*f,y=m*d*c-h*g*c-m*l*p+o*g*p+h*l*f-o*d*f,_=h*x*c-m*u*c+m*a*p-o*x*p-h*a*f+o*u*f,M=m*u*l-h*x*l-m*a*d+o*x*d+h*a*g-o*u*g,w=t*v+n*y+s*_+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=v*A,e[1]=(x*d*r-u*g*r-x*s*p+n*g*p+u*s*f-n*d*f)*A,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*f+n*l*f)*A,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*A,e[4]=y*A,e[5]=(h*g*r-m*d*r+m*s*p-t*g*p-h*s*f+t*d*f)*A,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*f-t*l*f)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*A,e[8]=_*A,e[9]=(m*u*r-h*x*r-m*n*p+t*x*p+h*n*f-t*u*f)*A,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*f+t*a*f)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*A,e[12]=M*A,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,m=r*u,x=o*h,g=o*u,f=a*u,v=l*c,y=l*h,_=l*u,M=n.x,w=n.y,A=n.z;return s[0]=(1-(x+f))*M,s[1]=(p+_)*M,s[2]=(m-y)*M,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(d+f))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+y)*A,s[9]=(g-v)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),a=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let c=1/r,h=1/o,u=1/a;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Dn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Rr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Dn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Dn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Rr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new N,Pn=new lt,Bf=new N(0,0,0),kf=new N(1,1,1),Mi=new N,Co=new N,cn=new N,Oh=new lt,zh=new Pt,sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vf=0,Bh=new N,Ss=new Pt,ri=new lt,Ro=new N,gr=new N,Gf=new N,Hf=new Pt,kh=new N(1,0,0),Vh=new N(0,1,0),Gh=new N(0,0,1),Hh={type:"added"},Wf={type:"removed"},Ts={type:"childadded",child:null},cc={type:"childremoved",child:null},Lt=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new sn,n=new Pt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new et}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Gh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ro.copy(e):Ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(gr,Ro,this.up):ri.lookAt(Ro,gr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ri),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new N(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new N,oi=new N,hc=new N,ai=new N,ws=new N,Es=new N,Wh=new N,uc=new N,dc=new N,fc=new N,pc=new xt,mc=new xt,gc=new xt,Ti=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),oi.subVectors(n,t),hc.subVectors(e,t);let o=Ln.dot(Ln),a=Ln.dot(oi),l=Ln.dot(hc),c=oi.dot(oi),h=oi.dot(hc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pc,r.x),o.addScaledVector(mc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),oi.subVectors(e,t),Ln.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Ln.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Es.subVectors(r,n),uc.subVectors(e,n);let l=ws.dot(uc),c=Es.dot(uc);if(l<=0&&c<=0)return t.copy(n);dc.subVectors(e,s);let h=ws.dot(dc),u=Es.dot(dc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ws,o);fc.subVectors(e,r);let p=ws.dot(fc),m=Es.dot(fc);if(m>=0&&p<=m)return t.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Es,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Wh,a);let f=1/(g+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(ws,o).addScaledVector(Es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Io={h:0,s:0,l:0};function xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=eh(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xc(o,r,e+1/3),this.g=xc(o,r,e),this.b=xc(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return rt.workingToColorSpace(Xt.copy(this),e),Math.round(tt(Xt.r*255,0,255))*65536+Math.round(tt(Xt.g*255,0,255))*256+Math.round(tt(Xt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Rt){rt.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(Io);let n=Tr(bi.h,Io.h,t),s=Tr(bi.s,Io.s,t),r=Tr(bi.l,Io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Xe;Xe.NAMES=qu;var Xf=0,Nn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=$i,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Ko,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new N,Po=new fe,qf=0,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ps(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ps(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ps(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ps(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}};var Dr=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ur=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yf=0,vn=new lt,yc=new Lt,As=new N,hn=new Mn,xr=new Mn,Bt=new N,ct=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?Ur:Dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(hn.min,xr.min),hn.expandByPoint(Bt),Bt.addVectors(hn.max,xr.max),hn.expandByPoint(Bt)):(hn.expandByPoint(xr.min),hn.expandByPoint(xr.max))}hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(e,c),Bt.add(As)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new N,l[D]=new N;let c=new N,h=new N,u=new N,d=new fe,p=new fe,m=new fe,x=new N,g=new N;function f(D,E,S){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let z=1/(p.x*m.y-m.x*p.y);isFinite(z)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(z),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(z),a[D].add(x),a[E].add(x),a[S].add(x),l[D].add(g),l[E].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,E=v.length;D<E;++D){let S=v[D],z=S.start,V=S.count;for(let b=z,U=z+V;b<U;b+=3)f(e.getX(b+0),e.getX(b+1),e.getX(b+2))}let y=new N,_=new N,M=new N,w=new N;function A(D){M.fromBufferAttribute(s,D),w.copy(M);let E=a[D];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),_.crossVectors(w,E);let z=_.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,z)}for(let D=0,E=v.length;D<E;++D){let S=v[D],z=S.start,V=S.count;for(let b=z,U=z+V;b<U;b+=3)A(e.getX(b+0)),A(e.getX(b+1)),A(e.getX(b+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new Nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new lt,Xi=new Os,Lo=new Jn,qh=new N,Do=new N,Uo=new N,No=new N,_c=new N,Fo=new N,Yh=new N,Oo=new N,Ge=class extends Lt{constructor(e=new ct,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(_c.fromBufferAttribute(u,e),o?Fo.addScaledVector(_c,h):Fo.addScaledVector(_c.sub(t),h))}t.add(Fo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Lo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Lo,qh)===null||Xi.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Xh.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=o[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,M=y;_<M;_+=3){let w=a.getX(_),A=a.getX(_+1),D=a.getX(_+2);s=zo(this,f,e,n,c,h,u,w,A,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=zo(this,o,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],f=o[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,M=y;_<M;_+=3){let w=_,A=_+1,D=_+2;s=zo(this,f,e,n,c,h,u,w,A,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let v=g,y=g+1,_=g+2;s=zo(this,o,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Zf(i,e,t,n,s,r,o,a){let l;if(e.side===Gt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:i}}function zo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Do),i.getVertexPosition(l,Uo),i.getVertexPosition(c,No);let h=Zf(i,e,t,n,Do,Uo,No,Yh);if(h){let u=new N;Ti.getBarycoord(Yh,Do,Uo,No,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};Ti.getNormal(Do,Uo,No,d.normal),h.face=d,h.barycoord=u}return h}var jt=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(x,g,f,v,y,_,M,w,A,D,E){let S=_/A,z=M/D,V=_/2,b=M/2,U=w/2,O=A+1,k=D+1,Z=0,C=0,P=new N;for(let W=0;W<k;W++){let F=W*z-b;for(let le=0;le<O;le++){let ie=le*S-V;P[x]=ie*v,P[g]=F*y,P[f]=U,c.push(P.x,P.y,P.z),P[x]=0,P[g]=0,P[f]=w>0?1:-1,h.push(P.x,P.y,P.z),u.push(le/A),u.push(1-W/D),Z+=1}}for(let W=0;W<D;W++)for(let F=0;F<A;F++){let le=d+F+O*W,ie=d+F+O*(W+1),ce=d+(F+1)+O*(W+1),Q=d+(F+1)+O*W;l.push(le,ie,Q),l.push(ie,ce,Q),C+=6}a.addGroup(p,C,E),p+=C,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function $f(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var mi={clone:hs,merge:Yt},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=$f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new N,Zh=new fe,$h=new fe,Vt=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,$h),t.subVectors($h,Zh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Rs=1,ia=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let o=new Vt(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let l=new Vt(Cs,Rs,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Cs,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fr=class extends Kt{constructor(e=[],t=as,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:On});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Un),new ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Qe=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Or=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qi=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ra=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=nn,h=nn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new lt,Jh=new lt,Bo=[],Kh=new Mn,Qf=new lt,yr=new Ge,_r=new Jn,ui=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Kh.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),_r.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),e.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Jh.multiplyMatrices(n,Is),yr.matrixWorld=Jh,yr.raycast(e,Bo);for(let o=0,a=Bo.length;o<a;o++){let l=Bo[o];l.instanceId=r,l.object=this,t.push(l)}Bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,Ya,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vc=new N,ep=new N,tp=new et,$n=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vc.subVectors(n,t).cross(ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tp.getNormalMatrix(e),s=this.coplanarPoint(vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Jn,np=new fe(.5,.5),ko=new N,ks=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],x=r[9],g=r[10],f=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,p-h,f-m,M-v).normalize(),s[1].setComponents(c+o,p+h,f+m,M+v).normalize(),s[2].setComponents(c+a,p+u,f+x,M+y).normalize(),s[3].setComponents(c-a,p-u,f-x,M-y).normalize(),n)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,p-d,f-g,M-_).normalize();else if(s[4].setComponents(c-l,p-d,f-g,M-_).normalize(),t===Dn)s[5].setComponents(c+l,p+d,f+g,M+_).normalize();else if(t===Rr)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=np.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ai=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oa=new N,aa=new N,jh=new lt,vr=new Os,Vo=new Jn,Mc=new N,Qh=new N,Vs=class extends Lt{constructor(e=new ct,t=new Ai){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)oa.fromBufferAttribute(t,s-1),aa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=oa.distanceTo(aa);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;jh.copy(s).invert(),vr.copy(e.ray).applyMatrix4(jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let f=h.getX(x),v=h.getX(x+1),y=Go(this,e,vr,l,f,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),f=Go(this,e,vr,l,x,g,m-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let f=Go(this,e,vr,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Go(this,e,vr,l,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Go(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(oa.fromBufferAttribute(a,s),aa.fromBufferAttribute(a,r),t.distanceSqToSegment(oa,aa,Mc,Qh)>n)return;Mc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mc);if(!(c<e.near||c>e.far))return{distance:c,point:Qh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var eu=new N,tu=new N,zr=class extends Vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)eu.fromBufferAttribute(t,s),tu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+eu.distanceTo(tu);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gs=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new lt,Lc=new Os,Ho=new Jn,Wo=new N,Br=class extends Lt{constructor(e=new ct,t=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;nu.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=d,x=p;m<x;m++){let g=c.getX(m);Wo.fromBufferAttribute(u,g),iu(Wo,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,x=p;m<x;m++)Wo.fromBufferAttribute(u,m),iu(Wo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function iu(i,e,t,n,s,r,o){let a=Lc.distanceSqToPoint(i);if(a<t){let l=new N;Lc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var di=class extends Kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},kr=class extends Kt{constructor(e,t,n=Li,s,r,o,a=nn,l=nn,c,h=Ds,u=1){if(h!==Ds&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gr=class i extends ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=n*2+r,x=s+1,g=new N,f=new N;for(let v=0;v<=m;v++){let y=0,_=0,M=0,w=0;if(v<=n){let E=v/n,S=E*Math.PI/2;_=-h-e*Math.cos(S),M=e*Math.sin(S),w=-e*Math.cos(S),y=E*u}else if(v<=n+r){let E=(v-n)/r;_=-h+E*t,M=e,w=0,y=u+E*d}else{let E=(v-n-r)/n,S=E*Math.PI/2;_=h+e*Math.sin(S),M=e*Math.cos(S),w=e*Math.sin(S),y=u+d+E*u}let A=Math.max(0,Math.min(1,y/p)),D=0;v===0?D=.5/s:v===m&&(D=-.5/s);for(let E=0;E<=s;E++){let S=E/s,z=S*Math.PI*2,V=Math.sin(z),b=Math.cos(z);f.x=-M*b,f.y=_,f.z=M*V,a.push(f.x,f.y,f.z),g.set(-M*b,w,M*V),g.normalize(),l.push(g.x,g.y,g.z),c.push(S+D,A)}if(v>0){let E=(v-1)*x;for(let S=0;S<s;S++){let z=E+S,V=E+S+1,b=v*x+S,U=v*x+S+1;o.push(z,V,b),o.push(V,U,b)}}}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Hr=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,x=[],g=n/2,f=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(p,2));function v(){let _=new N,M=new N,w=0,A=(t-e)/n;for(let D=0;D<=r;D++){let E=[],S=D/r,z=S*(t-e)+e;for(let V=0;V<=s;V++){let b=V/s,U=b*l+a,O=Math.sin(U),k=Math.cos(U);M.x=z*O,M.y=-S*n+g,M.z=z*k,u.push(M.x,M.y,M.z),_.set(O,A,k).normalize(),d.push(_.x,_.y,_.z),p.push(b,1-S),E.push(m++)}x.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){let S=x[E][D],z=x[E+1][D],V=x[E+1][D+1],b=x[E][D+1];(e>0||E!==0)&&(h.push(S,z,b),w+=3),(t>0||E!==r-1)&&(h.push(z,V,b),w+=3)}c.addGroup(f,w,0),f+=w}function y(_){let M=m,w=new fe,A=new N,D=0,E=_===!0?e:t,S=_===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*S,0),d.push(0,S,0),p.push(.5,.5),m++;let z=m;for(let V=0;V<=s;V++){let U=V/s*l+a,O=Math.cos(U),k=Math.sin(U);A.x=E*k,A.y=g*S,A.z=E*O,u.push(A.x,A.y,A.z),d.push(0,S,0),w.x=O*.5+.5,w.y=k*.5*S+.5,p.push(w.x,w.y),m++}for(let V=0;V<s;V++){let b=M+V,U=z+V;_===!0?h.push(U,U+1,b):h.push(U+1,U,b),D+=3}c.addGroup(f,D,_===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},es=class i extends Qt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new lt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Hs=class extends un{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},la=class extends Hs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xo=new N,bc=new ih,Sc=new ih,Tc=new ih,Ci=class extends un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),c=Xo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),bc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Sc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Tc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Tc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(bc.calc(l),Sc.calc(l),Tc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ip(i,e){let t=1-i;return t*t*e}function sp(i,e){return 2*(1-i)*i*e}function rp(i,e){return i*i*e}function wr(i,e,t,n){return ip(i,e)+sp(i,t)+rp(i,n)}function op(i,e){let t=1-i;return t*t*t*e}function ap(i,e){let t=1-i;return 3*t*t*i*e}function lp(i,e){return 3*(1-i)*i*i*e}function cp(i,e){return i*i*i*e}function Er(i,e,t,n,s){return op(i,e)+ap(i,t)+lp(i,n)+cp(i,s)}var Wr=class extends un{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(e,s.x,r.x,o.x,a.x),Er(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends un{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(e,s.x,r.x,o.x,a.x),Er(e,s.y,r.y,o.y,a.y),Er(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xr=class extends un{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends un{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends un{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(e,s.x,r.x,o.x),wr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends un{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(e,s.x,r.x,o.x),wr(e,s.y,r.y,o.y),wr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(su(a,l.x,c.x,h.x,u.x),su(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:Ci,CubicBezierCurve:Wr,CubicBezierCurve3:ca,EllipseCurve:Hs,LineCurve:Xr,LineCurve3:ha,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Yr,SplineCurve:Zr}),da=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ua[s.type]().fromJSON(s))}return this}},$r=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xr(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qr(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Wr(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Hs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ws=class extends $r{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $r().fromJSON(s))}return this}};function hp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=mp(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=i[d],m=i[d+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Jr(r,o,t,a,l,c,0),o}function Yu(i,e,t,n,s){let r;if(s===Ep(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ru(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ru(o/n|0,i[o],i[o+1],r);return r&&Xs(r,r.next)&&(jr(r),r=r.next),r}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||wt(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&vp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dp(i,n,s,r):up(i)){e.push(l.i,i.i,c.i),jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fp(ts(i),e),Jr(i,e,t,n,s,r,2)):o===2&&pp(i,e,t,n,s,r):Jr(ts(i),e,t,n,s,r,1);break}}}function up(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&br(s,a,r,l,o,c,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),m=Math.min(h,u,d),x=Math.max(a,l,c),g=Math.max(h,u,d),f=Dc(p,m,e,t,n),v=Dc(x,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=f&&_&&_.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&br(a,h,l,u,c,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&br(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&br(a,h,l,u,c,d,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&br(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xs(n,s)&&$u(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function pp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sp(o,a)){let l=Ju(o,a);o=ts(o,o.next),l=ts(l,l.next),Jr(o,e,t,n,s,r,0),Jr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Yu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(bp(c))}s.sort(gp);for(let r=0;r<s.length;r++)t=xp(s[r],t);return t}function gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xp(i,e){let t=yp(i,e);if(!t)return e;let n=Ju(t,i);return ts(n,n.next),ts(t,t.next)}function yp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&_p(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function _p(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function vp(i,e,t,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mp(s)}function Mp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Dc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function br(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Zu(i,e,t,n,s,r,o,a)}function Sp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tp(i,e)&&(Kr(i,e)&&Kr(e,i)&&wp(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||Xs(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function $u(i,e,t,n){let s=Yo(wt(i,e,t)),r=Yo(wt(i,e,n)),o=Yo(wt(t,n,i)),a=Yo(wt(t,n,e));return!!(s!==r&&o!==a||s===0&&qo(i,t,e)||r===0&&qo(i,n,e)||o===0&&qo(t,i,n)||a===0&&qo(t,e,n))}function qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function Tp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ju(i,e){let t=Uc(i.i,i.x,i.y),n=Uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ru(i,e,t,n){let s=Uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ep(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nc=class{static triangulate(e,t,n=2){return hp(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ou(e),au(n,e);let o=e.length;t.forEach(ou);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,au(n,t[l]);let a=Nc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ou(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function au(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qr=class i extends ct{constructor(e=new Ws([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ap,y,_=!1,M,w,A,D;f&&(y=f.getSpacedPoints(h),_=!0,d=!1,M=f.computeFrenetFrames(h,!1),w=new N,A=new N,D=new N),d||(g=0,p=0,m=0,x=0);let E=a.extractPoints(c),S=E.shape,z=E.holes;if(!Zi.isClockWise(S)){S=S.reverse();for(let J=0,H=z.length;J<H;J++){let q=z[J];Zi.isClockWise(q)&&(z[J]=q.reverse())}}function b(J){let q=10000000000000001e-36,ee=J[0];for(let ge=1;ge<=J.length;ge++){let pe=ge%J.length,Te=J[pe],Ze=Te.x-ee.x,He=Te.y-ee.y,L=Ze*Ze+He*He,T=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ee.x),Math.abs(ee.y)),j=q*T*T;if(L<=j){J.splice(pe,1),ge--;continue}ee=Te}}b(S),z.forEach(b);let U=z.length,O=S;for(let J=0;J<U;J++){let H=z[J];S=S.concat(H)}function k(J,H,q){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(H,q)}let Z=S.length;function C(J,H,q){let ee,ge,pe,Te=J.x-H.x,Ze=J.y-H.y,He=q.x-J.x,L=q.y-J.y,T=Te*Te+Ze*Ze,j=Te*L-Ze*He;if(Math.abs(j)>Number.EPSILON){let oe=Math.sqrt(T),me=Math.sqrt(He*He+L*L),he=H.x-Ze/oe,ze=H.y+Te/oe,Me=q.x-L/me,Oe=q.y+He/me,Be=((Me-he)*L-(Oe-ze)*He)/(Te*L-Ze*He);ee=he+Te*Be-J.x,ge=ze+Ze*Be-J.y;let ve=ee*ee+ge*ge;if(ve<=2)return new fe(ee,ge);pe=Math.sqrt(ve/2)}else{let oe=!1;Te>Number.EPSILON?He>Number.EPSILON&&(oe=!0):Te<-Number.EPSILON?He<-Number.EPSILON&&(oe=!0):Math.sign(Ze)===Math.sign(L)&&(oe=!0),oe?(ee=-Ze,ge=Te,pe=Math.sqrt(T)):(ee=Te,ge=Ze,pe=Math.sqrt(T/2))}return new fe(ee/pe,ge/pe)}let P=[];for(let J=0,H=O.length,q=H-1,ee=J+1;J<H;J++,q++,ee++)q===H&&(q=0),ee===H&&(ee=0),P[J]=C(O[J],O[q],O[ee]);let W=[],F,le=P.concat();for(let J=0,H=U;J<H;J++){let q=z[J];F=[];for(let ee=0,ge=q.length,pe=ge-1,Te=ee+1;ee<ge;ee++,pe++,Te++)pe===ge&&(pe=0),Te===ge&&(Te=0),F[ee]=C(q[ee],q[pe],q[Te]);W.push(F),le=le.concat(F)}let ie;if(g===0)ie=Zi.triangulateShape(O,z);else{let J=[],H=[];for(let q=0;q<g;q++){let ee=q/g,ge=p*Math.cos(ee*Math.PI/2),pe=m*Math.sin(ee*Math.PI/2)+x;for(let Te=0,Ze=O.length;Te<Ze;Te++){let He=k(O[Te],P[Te],pe);ye(He.x,He.y,-ge),ee===0&&J.push(He)}for(let Te=0,Ze=U;Te<Ze;Te++){let He=z[Te];F=W[Te];let L=[];for(let T=0,j=He.length;T<j;T++){let oe=k(He[T],F[T],pe);ye(oe.x,oe.y,-ge),ee===0&&L.push(oe)}ee===0&&H.push(L)}}ie=Zi.triangulateShape(J,H)}let ce=ie.length,Q=m+x;for(let J=0;J<Z;J++){let H=d?k(S[J],le[J],Q):S[J];_?(A.copy(M.normals[0]).multiplyScalar(H.x),w.copy(M.binormals[0]).multiplyScalar(H.y),D.copy(y[0]).add(A).add(w),ye(D.x,D.y,D.z)):ye(H.x,H.y,0)}for(let J=1;J<=h;J++)for(let H=0;H<Z;H++){let q=d?k(S[H],le[H],Q):S[H];_?(A.copy(M.normals[J]).multiplyScalar(q.x),w.copy(M.binormals[J]).multiplyScalar(q.y),D.copy(y[J]).add(A).add(w),ye(D.x,D.y,D.z)):ye(q.x,q.y,u/h*J)}for(let J=g-1;J>=0;J--){let H=J/g,q=p*Math.cos(H*Math.PI/2),ee=m*Math.sin(H*Math.PI/2)+x;for(let ge=0,pe=O.length;ge<pe;ge++){let Te=k(O[ge],P[ge],ee);ye(Te.x,Te.y,u+q)}for(let ge=0,pe=z.length;ge<pe;ge++){let Te=z[ge];F=W[ge];for(let Ze=0,He=Te.length;Ze<He;Ze++){let L=k(Te[Ze],F[Ze],ee);_?ye(L.x,L.y+y[h-1].y,y[h-1].x+q):ye(L.x,L.y,u+q)}}}te(),Y();function te(){let J=s.length/3;if(d){let H=0,q=Z*H;for(let ee=0;ee<ce;ee++){let ge=ie[ee];xe(ge[2]+q,ge[1]+q,ge[0]+q)}H=h+g*2,q=Z*H;for(let ee=0;ee<ce;ee++){let ge=ie[ee];xe(ge[0]+q,ge[1]+q,ge[2]+q)}}else{for(let H=0;H<ce;H++){let q=ie[H];xe(q[2],q[1],q[0])}for(let H=0;H<ce;H++){let q=ie[H];xe(q[0]+Z*h,q[1]+Z*h,q[2]+Z*h)}}n.addGroup(J,s.length/3-J,0)}function Y(){let J=s.length/3,H=0;_e(O,H),H+=O.length;for(let q=0,ee=z.length;q<ee;q++){let ge=z[q];_e(ge,H),H+=ge.length}n.addGroup(J,s.length/3-J,1)}function _e(J,H){let q=J.length;for(;--q>=0;){let ee=q,ge=q-1;ge<0&&(ge=J.length-1);for(let pe=0,Te=h+g*2;pe<Te;pe++){let Ze=Z*pe,He=Z*(pe+1),L=H+ee+Ze,T=H+ge+Ze,j=H+ge+He,oe=H+ee+He;G(L,T,j,oe)}}}function ye(J,H,q){l.push(J),l.push(H),l.push(q)}function xe(J,H,q){ne(J),ne(H),ne(q);let ee=s.length/3,ge=v.generateTopUV(n,s,ee-3,ee-2,ee-1);I(ge[0]),I(ge[1]),I(ge[2])}function G(J,H,q,ee){ne(J),ne(H),ne(ee),ne(H),ne(q),ne(ee);let ge=s.length/3,pe=v.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);I(pe[0]),I(pe[1]),I(pe[3]),I(pe[1]),I(pe[2]),I(pe[3])}function ne(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function I(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ua[s.type]().fromJSON(s)),new i(n,e.options)}},Ap={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-u),new fe(d,1-m),new fe(x,1-f)]:[new fe(a,1-l),new fe(h,1-u),new fe(p,1-m),new fe(g,1-f)]}};function Cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ns=class i extends ct{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,d=new fe,p=new N,m=new N,x=new N,g=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=t;v++){let y=n+v*h*s,_=Math.sin(y),M=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*M,o.push(u.x,u.y,u.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);let A=l[3*w+0]*_,D=l[3*w+1],E=l[3*w+0]*M;c.push(A,D,E)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,M=_,w=_+e.length,A=_+e.length+1,D=_+1;r.push(M,w,D),r.push(A,D,w)}this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var dn=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let v=f*d-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let y=v+c*f,_=v+c*(f+1),M=v+1+c*(f+1),w=v+1+c*f;p.push(y,_,w),p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var en=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,d=new N,p=[],m=[],x=[],g=[];for(let f=0;f<=n;f++){let v=[],y=f/n,_=0;f===0&&o===0?_=.5/t:f===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let w=M/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(w+_,1-y),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let y=h[f][v+1],_=h[f][v],M=h[f+1][v],w=h[f+1][v+1];(f!==0||o>0)&&p.push(y,_,w),(f!==n-1||l<Math.PI)&&p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){let x=m/s*r,g=p/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){let x=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,v=(s+1)*p+m;o.push(x,g,v),o.push(g,f,v)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var is=class i extends ct{constructor(e=new Yr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new fe,h=new N,u=[],d=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(p,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),f()}function g(y){h=e.getPointAt(y/t,h);let _=o.normals[y],M=o.binormals[y];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,D=Math.sin(A),E=-Math.cos(A);l.x=E*_.x+D*M.x,l.y=E*_.y+D*M.y,l.z=E*_.z+D*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let M=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),A=(s+1)*y+_,D=(s+1)*(y-1)+_;m.push(M,w,D),m.push(w,A,D)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var eo=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ct=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ss=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var to=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fa=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ma=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cc:r=e,a=2*t-n;break;case Rc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:o=e,l=2*n-t;break;case Rc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,f=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-p)*g+(1.5+p)*x+.5*m,_=p*g-p*x;for(let M=0;M!==a;++M)r[M]=f*o[h+M]+v*o[c+M]+y*o[l+M]+_*o[u+M];return r}},ga=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},xa=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Rp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$o,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Qo;var Ri=class extends fn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ar;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};ya.prototype.ValueTypeName="color";var _a=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="number";var va=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Pt.slerpFlat(r,0,o,c-a,o,c,l);return r}},no=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends fn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ar;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Ma.prototype.ValueTypeName="vector";var ba=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ku=new ba,Sa=class{constructor(e){this.manager=e!==void 0?e:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},io=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wc=new lt,lu=new N,cu=new N,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(lu),cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cu),t.updateMatrixWorld(),wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var hu=new lt,Mr=new N,Ec=new N,Fc=class extends Ta{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),Ec.copy(n.position),Ec.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ec),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu,n.coordinateSystem,n.reversedDepth)}},Fn=class extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},os=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oc=class extends Ta{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wa=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},so=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var sh="\\[\\]\\.:\\/",Ip=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Pp="[^"+sh.replace("\\.","")+"]",Lp=/((?:WC+[\/:])*)/.source.replace("WC",rh),Dp=/(WCOD+)?/.source.replace("WCOD",Pp),Up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Fp=new RegExp("^"+Lp+Dp+Up+Np+"$"),Op=["material","materials","bones","map"],zc=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(e){let t=Fp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=zc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);function oh(i,e,t,n){let s=zp(n);switch(t){case Zc:return i*e;case Ya:return i*e/s.components*s.byteLength;case Za:return i*e/s.components*s.byteLength;case Jc:return i*e*2/s.components*s.byteLength;case $a:return i*e*2/s.components*s.byteLength;case $c:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case el:return Math.max(i,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case _l:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zp(i){switch(i){case zn:case Wc:return{byteLength:1,components:1};case $s:case Xc:case Sn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Li:case Wa:case Bn:return{byteLength:4,components:1};case qc:case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Md(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mm=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#endif`,zm=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Wm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,e0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,c0=`#define MATCAP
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
}`,h0=`#define MATCAP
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
}`,u0=`#define NORMAL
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
}`,d0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f0=`#define PHONG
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
}`,p0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m0=`#define STANDARD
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
}`,g0=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,x0=`#define TOON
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
}`,y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,b0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,S0=`uniform float rotation;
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
}`,T0=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:qp,alphahash_pars_fragment:Yp,alphamap_fragment:Zp,alphamap_pars_fragment:$p,alphatest_fragment:Jp,alphatest_pars_fragment:Kp,aomap_fragment:jp,aomap_pars_fragment:Qp,batching_pars_vertex:em,batching_vertex:tm,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:dm,color_pars_vertex:fm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:xm,displacementmap_pars_vertex:ym,displacementmap_vertex:_m,emissivemap_fragment:vm,emissivemap_pars_fragment:Mm,colorspace_fragment:bm,colorspace_pars_fragment:Sm,envmap_fragment:Tm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Em,envmap_pars_vertex:Am,envmap_physical_pars_fragment:zm,envmap_vertex:Cm,fog_vertex:Rm,fog_pars_vertex:Im,fog_fragment:Pm,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Um,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:Bm,lights_toon_pars_fragment:km,lights_phong_fragment:Vm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Km,map_fragment:jm,map_pars_fragment:Qm,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:dg,normal_vertex:fg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:yg,opaque_fragment:_g,packing:vg,premultiplied_alpha_fragment:Mg,project_vertex:bg,dithering_fragment:Sg,dithering_pars_fragment:Tg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Cg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Lg,skinning_vertex:Dg,skinnormal_vertex:Ug,specularmap_fragment:Ng,specularmap_pars_fragment:Fg,tonemapping_fragment:Og,tonemapping_pars_fragment:zg,transmission_fragment:Bg,transmission_pars_fragment:kg,uv_pars_fragment:Vg,uv_pars_vertex:Gg,uv_vertex:Hg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:Zg,cube_vert:$g,cube_frag:Jg,depth_vert:Kg,depth_frag:jg,distanceRGBA_vert:Qg,distanceRGBA_frag:e0,equirect_vert:t0,equirect_frag:n0,linedashed_vert:i0,linedashed_frag:s0,meshbasic_vert:r0,meshbasic_frag:o0,meshlambert_vert:a0,meshlambert_frag:l0,meshmatcap_vert:c0,meshmatcap_frag:h0,meshnormal_vert:u0,meshnormal_frag:d0,meshphong_vert:f0,meshphong_frag:p0,meshphysical_vert:m0,meshphysical_frag:g0,meshtoon_vert:x0,meshtoon_frag:y0,points_vert:_0,points_frag:v0,shadow_vert:M0,shadow_frag:b0,sprite_vert:S0,sprite_frag:T0},Pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},jn={basic:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Yt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Yt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Yt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Yt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Yt([Pe.points,Pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Yt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Yt([Pe.common,Pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Yt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Yt([Pe.sprite,Pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Yt([Pe.common,Pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Yt([Pe.lights,Pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};jn.physical={uniforms:Yt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var El={r:0,b:0,g:0},us=new sn,w0=new lt;function E0(i,e,t,n,s,r,o){let a=new Xe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,M=m(y);M===null?f(a,l):M&&M.isColor&&(f(M,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let M=m(_);M&&(M.isCubeTexture||M.mapping===oo)?(h===void 0&&(h=new Ge(new jt(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:hs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(_.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(us)),h.material.toneMapped=rt.getTransfer(M.colorSpace)!==pt,(u!==M||d!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ge(new dn(2,2),new Dt({name:"BackgroundMaterial",uniforms:hs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=rt.getTransfer(M.colorSpace)!==pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,_){y.getRGB(El,nh(i)),n.buffers.color.setClear(El.r,El.g,El.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:x,addToRenderList:g,dispose:v}}function A0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,z,V,b,U){let O=!1,k=u(b,V,z);r!==k&&(r=k,c(r.object)),O=p(S,b,V,U),O&&m(S,b,V,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(S,z,V,b),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,z,V){let b=V.wireframe===!0,U=n[S.id];U===void 0&&(U={},n[S.id]=U);let O=U[z.id];O===void 0&&(O={},U[z.id]=O);let k=O[b];return k===void 0&&(k=d(l()),O[b]=k),k}function d(S){let z=[],V=[],b=[];for(let U=0;U<t;U++)z[U]=0,V[U]=0,b[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:V,attributeDivisors:b,object:S,attributes:{},index:null}}function p(S,z,V,b){let U=r.attributes,O=z.attributes,k=0,Z=V.getAttributes();for(let C in Z)if(Z[C].location>=0){let W=U[C],F=O[C];if(F===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(F=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(F=S.instanceColor)),W===void 0||W.attribute!==F||F&&W.data!==F.data)return!0;k++}return r.attributesNum!==k||r.index!==b}function m(S,z,V,b){let U={},O=z.attributes,k=0,Z=V.getAttributes();for(let C in Z)if(Z[C].location>=0){let W=O[C];W===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));let F={};F.attribute=W,W&&W.data&&(F.data=W.data),U[C]=F,k++}r.attributes=U,r.attributesNum=k,r.index=b}function x(){let S=r.newAttributes;for(let z=0,V=S.length;z<V;z++)S[z]=0}function g(S){f(S,0)}function f(S,z){let V=r.newAttributes,b=r.enabledAttributes,U=r.attributeDivisors;V[S]=1,b[S]===0&&(i.enableVertexAttribArray(S),b[S]=1),U[S]!==z&&(i.vertexAttribDivisor(S,z),U[S]=z)}function v(){let S=r.newAttributes,z=r.enabledAttributes;for(let V=0,b=z.length;V<b;V++)z[V]!==S[V]&&(i.disableVertexAttribArray(V),z[V]=0)}function y(S,z,V,b,U,O,k){k===!0?i.vertexAttribIPointer(S,z,V,U,O):i.vertexAttribPointer(S,z,V,b,U,O)}function _(S,z,V,b){x();let U=b.attributes,O=V.getAttributes(),k=z.defaultAttributeValues;for(let Z in O){let C=O[Z];if(C.location>=0){let P=U[Z];if(P===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(P=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(P=S.instanceColor)),P!==void 0){let W=P.normalized,F=P.itemSize,le=e.get(P);if(le===void 0)continue;let ie=le.buffer,ce=le.type,Q=le.bytesPerElement,te=ce===i.INT||ce===i.UNSIGNED_INT||P.gpuType===Wa;if(P.isInterleavedBufferAttribute){let Y=P.data,_e=Y.stride,ye=P.offset;if(Y.isInstancedInterleavedBuffer){for(let xe=0;xe<C.locationSize;xe++)f(C.location+xe,Y.meshPerAttribute);S.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let xe=0;xe<C.locationSize;xe++)g(C.location+xe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let xe=0;xe<C.locationSize;xe++)y(C.location+xe,F/C.locationSize,ce,W,_e*Q,(ye+F/C.locationSize*xe)*Q,te)}else{if(P.isInstancedBufferAttribute){for(let Y=0;Y<C.locationSize;Y++)f(C.location+Y,P.meshPerAttribute);S.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Y=0;Y<C.locationSize;Y++)g(C.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Y=0;Y<C.locationSize;Y++)y(C.location+Y,F/C.locationSize,ce,W,F*Q,F/C.locationSize*Y*Q,te)}}else if(k!==void 0){let W=k[Z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(C.location,W);break;case 3:i.vertexAttrib3fv(C.location,W);break;case 4:i.vertexAttrib4fv(C.location,W);break;default:i.vertexAttrib1fv(C.location,W)}}}}v()}function M(){D();for(let S in n){let z=n[S];for(let V in z){let b=z[V];for(let U in b)h(b[U].object),delete b[U];delete z[V]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let z=n[S.id];for(let V in z){let b=z[V];for(let U in b)h(b[U].object),delete b[U];delete z[V]}delete n[S.id]}function A(S){for(let z in n){let V=n[z];if(V[S.id]===void 0)continue;let b=V[S.id];for(let U in b)h(b[U].object),delete b[U];delete V[S.id]}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function C0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let D=A===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!D)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:w}}function I0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,_=f.clippingState||null;l.value=_,_=h(m,d,y,p);for(let M=0;M!==y;++M)_[M]=t[M];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let f=p+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,_=p;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function P0(i){let e=new WeakMap;function t(o,a){return a===Va?o.mapping=as:a===Ga&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Va||a===Ga)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qs=4,ju=[.125,.215,.35,.446,.526,.582],ps=20,ah=new os,Qu=new Xe,lh=null,ch=0,hh=0,uh=!1,fs=(1+Math.sqrt(5))/2,js=1/fs,ed=[new N(-fs,js,0),new N(fs,js,0),new N(-js,0,fs),new N(js,0,fs),new N(0,fs,-js),new N(0,fs,js),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],L0=new N,tr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=L0}=r;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Sn,format:Tn,colorSpace:ji,depthBuffer:!1},s=td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=td(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(r)),this._blurMaterial=U0(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,ah)}_sceneToCubeUV(e,t,n,s,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Qu),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new kt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new Ge(new jt,x),f=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,f=!0):(x.color.copy(Qu),f=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;Al(s,_*M,y>2?M:0,M,M),u.setRenderTarget(s),f&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===as||e.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Al(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ah)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ed[(s-r-1)%ed.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ps-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ps;g>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ps}`);let f=[],v=0;for(let A=0;A<ps;++A){let D=A/x,E=Math.exp(-D*D/2);f.push(E),A===0?v+=E:A<g&&(v+=2*E)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let _=this._sizeLods[s],M=3*_*(s>y-Qs?s-y+Qs:0),w=4*(this._cubeSize-_);Al(t,M,w,3*_,2*_),l.setRenderTarget(t),l.render(u,ah)}};function D0(i){let e=[],t=[],n=[],s=i,r=i-Qs+1+ju.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Qs?l=ju[o-i+Qs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,x=3,g=2,f=1,v=new Float32Array(x*m*p),y=new Float32Array(g*m*p),_=new Float32Array(f*m*p);for(let w=0;w<p;w++){let A=w%3*2/3-1,D=w>2?0:-1,E=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];v.set(E,x*m*w),y.set(d,g*m*w);let S=[w,w,w,w,w,w];_.set(S,f*m*w)}let M=new ct;M.setAttribute("position",new Nt(v,x)),M.setAttribute("uv",new Nt(y,g)),M.setAttribute("faceIndex",new Nt(_,f)),e.push(M),s>Qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function td(i,e,t){let n=new qt(i,e,t);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Al(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function U0(i,e,t){let n=new Float32Array(ps),s=new N(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function nd(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function id(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Mh(){return`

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
	`}function N0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Va||l===Ga,h=l===as||l===ls;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new tr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new tr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function F0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,m=u.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],w=v[y+1],A=v[y+2];d.push(M,w,w,A,A,M)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,w=y+1,A=y+2;d.push(M,w,w,A,A,M)}}else return;let g=new(th(d)?Ur:Dr)(d,1);g.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function z0(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,d*o,m),t.update(p,n,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,n,1)}function u(d,p,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,m);let f=0;for(let v=0;v<m;v++)f+=p[v]*x[v];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function B0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k0(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*M*4*u),A=new Pr(w,_,M,u);A.type=Bn,A.needsUpdate=!0;let D=y*4;for(let S=0;S<u;S++){let z=g[S],V=f[S],b=v[S],U=_*M*4*S;for(let O=0;O<z.count;O++){let k=O*D;p===!0&&(s.fromBufferAttribute(z,O),w[U+k+0]=s.x,w[U+k+1]=s.y,w[U+k+2]=s.z,w[U+k+3]=0),m===!0&&(s.fromBufferAttribute(V,O),w[U+k+4]=s.x,w[U+k+5]=s.y,w[U+k+6]=s.z,w[U+k+7]=0),x===!0&&(s.fromBufferAttribute(b,O),w[U+k+8]=s.x,w[U+k+9]=s.y,w[U+k+10]=s.z,w[U+k+11]=b.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new fe(_,M)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function V0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var bd=new Kt,sd=new kr(1,1),Sd=new Pr,Td=new na,wd=new Fr,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Il(i,e){let t=od[e];t===void 0&&(t=new Int32Array(e),od[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),Ot(t,n)}}function Y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),Ot(t,n)}}function Z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),Ot(t,n)}}function $0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function Q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sd.compareFunction=Kc,r=sd):r=bd,t.setTexture2D(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Td,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wd,s)}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sd,s)}function ax(i){switch(i){case 5126:return G0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return $0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}function lx(i,e){i.uniform1fv(this.addr,e)}function cx(i,e){let t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function hx(i,e){let t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function ux(i,e){let t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function dx(i,e){let t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fx(i,e){let t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function px(i,e){let t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mx(i,e){i.uniform1iv(this.addr,e)}function gx(i,e){i.uniform2iv(this.addr,e)}function xx(i,e){i.uniform3iv(this.addr,e)}function yx(i,e){i.uniform4iv(this.addr,e)}function _x(i,e){i.uniform1uiv(this.addr,e)}function vx(i,e){i.uniform2uiv(this.addr,e)}function Mx(i,e){i.uniform3uiv(this.addr,e)}function bx(i,e){i.uniform4uiv(this.addr,e)}function Sx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bd,r[o])}function Tx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Td,r[o])}function wx(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wd,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Sd,r[o])}function Ax(i){switch(i){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return yx;case 5125:return _x;case 36294:return vx;case 36295:return Mx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}var fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ax(t.type)}},ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}},mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function hd(i,e){i.seq.push(e),i.map[e.id]=e}function Cx(i,e,t){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),o=dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hd(t,c===void 0?new fh(a,i,e):new ph(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new mh(a),hd(t,u)),t=u}}}var er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Cx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rx=37297,Ix=0;function Px(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dd=new et;function Lx(i){rt._getMatrix(dd,rt.workingColorSpace,i);let e=`mat3( ${dd.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Cr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Px(i.getShaderSource(e),a)}else return r}function Dx(i,e){let t=Lx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ux(i,e){let t;switch(e){case Na:t="Linear";break;case Fa:t="Reinhard";break;case Oa:t="Cineon";break;case Zs:t="ACESFilmic";break;case Ba:t="AgX";break;case ka:t="Neutral";break;case za:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cl=new N;function Nx(){rt.getLuminanceCoefficients(Cl);let i=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Ox(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fo(i){return i!==""}function pd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(Bx,Vx)}var kx=new Map;function Vx(i,e){let t=nt[e];if(t===void 0){let n=kx.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gh(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(Gx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Wx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ea?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function Xx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case ls:e="ENVMAP_TYPE_CUBE";break;case oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function Yx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ua:e="ENVMAP_BLENDING_MULTIPLY";break;case Pu:e="ENVMAP_BLENDING_MIX";break;case Lu:e="ENVMAP_BLENDING_ADD";break}return e}function Zx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $x(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Wx(t),c=Xx(t),h=qx(t),u=Yx(t),d=Zx(t),p=Fx(t),m=Ox(r),x=s.createProgram(),g,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fo).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fo).join(`
`),f.length>0&&(f+=`
`)):(g=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),f=[xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?nt.tonemapping_pars_fragment:"",t.toneMapping!==fi?Ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Dx("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=gh(o),o=pd(o,t),o=md(o,t),a=gh(a),a=pd(a,t),a=md(a,t),o=gd(o),a=gd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+g+o,_=v+f+a,M=ud(s,s.VERTEX_SHADER,y),w=ud(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(z){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x)||"",b=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(w)||"",O=V.trim(),k=b.trim(),Z=U.trim(),C=!0,P=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{let W=fd(s,M,"vertex"),F=fd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+O+`
`+W+`
`+F)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||Z==="")&&(P=!1);P&&(z.diagnostics={runnable:C,programLog:O,vertexShader:{log:k,prefix:g},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(M),s.deleteShader(w),D=new er(s,x),E=zx(s,x)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Rx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ix++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Jx=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yh(e),t.set(e,n)),n}},yh=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function Kx(i,e,t,n,s,r,o){let a=new Lr,l=new xh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,S,z,V,b){let U=V.fog,O=b.geometry,k=E.isMeshStandardMaterial?V.environment:null,Z=(E.isMeshStandardMaterial?t:e).get(E.envMap||k),C=Z&&Z.mapping===oo?Z.image.height:null,P=m[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let W=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,F=W!==void 0?W.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let ie,ce,Q,te;if(P){let dt=jn[P];ie=dt.vertexShader,ce=dt.fragmentShader}else ie=E.vertexShader,ce=E.fragmentShader,l.update(E),Q=l.getVertexShaderID(E),te=l.getFragmentShaderID(E);let Y=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),ye=b.isInstancedMesh===!0,xe=b.isBatchedMesh===!0,G=!!E.map,ne=!!E.matcap,I=!!Z,J=!!E.aoMap,H=!!E.lightMap,q=!!E.bumpMap,ee=!!E.normalMap,ge=!!E.displacementMap,pe=!!E.emissiveMap,Te=!!E.metalnessMap,Ze=!!E.roughnessMap,He=E.anisotropy>0,L=E.clearcoat>0,T=E.dispersion>0,j=E.iridescence>0,oe=E.sheen>0,me=E.transmission>0,he=He&&!!E.anisotropyMap,ze=L&&!!E.clearcoatMap,Me=L&&!!E.clearcoatNormalMap,Oe=L&&!!E.clearcoatRoughnessMap,Be=j&&!!E.iridescenceMap,ve=j&&!!E.iridescenceThicknessMap,Ee=oe&&!!E.sheenColorMap,ke=oe&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,Re=!!E.specularColorMap,Ke=!!E.specularIntensityMap,X=me&&!!E.transmissionMap,be=me&&!!E.thicknessMap,B=!!E.gradientMap,de=!!E.alphaMap,se=E.alphaTest>0,ue=!!E.alphaHash,we=!!E.extensions,Ie=fi;E.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let at={shaderID:P,shaderType:E.type,shaderName:E.name,vertexShader:ie,fragmentShader:ce,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:te,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:xe,batchingColor:xe&&b._colorsTexture!==null,instancing:ye,instancingColor:ye&&b.instanceColor!==null,instancingMorph:ye&&b.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ji,alphaToCoverage:!!E.alphaToCoverage,map:G,matcap:ne,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:C,aoMap:J,lightMap:H,bumpMap:q,normalMap:ee,displacementMap:d&&ge,emissiveMap:pe,normalMapObjectSpace:ee&&E.normalMapType===Fu,normalMapTangentSpace:ee&&E.normalMapType===wl,metalnessMap:Te,roughnessMap:Ze,anisotropy:He,anisotropyMap:he,clearcoat:L,clearcoatMap:ze,clearcoatNormalMap:Me,clearcoatRoughnessMap:Oe,dispersion:T,iridescence:j,iridescenceMap:Be,iridescenceThicknessMap:ve,sheen:oe,sheenColorMap:Ee,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:Re,specularIntensityMap:Ke,transmission:me,transmissionMap:X,thicknessMap:be,gradientMap:B,opaque:E.transparent===!1&&E.blending===$i&&E.alphaToCoverage===!1,alphaMap:de,alphaTest:se,alphaHash:ue,combine:E.combine,mapUv:G&&x(E.map.channel),aoMapUv:J&&x(E.aoMap.channel),lightMapUv:H&&x(E.lightMap.channel),bumpMapUv:q&&x(E.bumpMap.channel),normalMapUv:ee&&x(E.normalMap.channel),displacementMapUv:ge&&x(E.displacementMap.channel),emissiveMapUv:pe&&x(E.emissiveMap.channel),metalnessMapUv:Te&&x(E.metalnessMap.channel),roughnessMapUv:Ze&&x(E.roughnessMap.channel),anisotropyMapUv:he&&x(E.anisotropyMap.channel),clearcoatMapUv:ze&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(E.sheenRoughnessMap.channel),specularMapUv:Ae&&x(E.specularMap.channel),specularColorMapUv:Re&&x(E.specularColorMap.channel),specularIntensityMapUv:Ke&&x(E.specularIntensityMap.channel),transmissionMapUv:X&&x(E.transmissionMap.channel),thicknessMapUv:be&&x(E.thicknessMap.channel),alphaMapUv:de&&x(E.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ee||He),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!O.attributes.uv&&(G||de),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:b.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:G&&E.map.isVideoTexture===!0&&rt.getTransfer(E.map.colorSpace)===pt,decodeVideoTextureEmissive:pe&&E.emissiveMap.isVideoTexture===!0&&rt.getTransfer(E.emissiveMap.colorSpace)===pt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rn,flipSided:E.side===Gt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:we&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&E.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let z in E.defines)S.push(z),S.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(v(S,E),y(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function v(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let S=m[E.type],z;if(S){let V=jn[S];z=mi.clone(V.uniforms)}else z=E.uniforms;return z}function M(E,S){let z;for(let V=0,b=h.length;V<b;V++){let U=h[V];if(U.cacheKey===S){z=U,++z.usedTimes;break}}return z===void 0&&(z=new $x(i,S,E,r),h.push(z)),z}function w(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:M,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:D}}function jx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _d(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,m,x,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=x,f.group=g),e++,f}function a(u,d,p,m,x,g){let f=o(u,d,p,m,x,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,m,x,g){let f=o(u,d,p,m,x,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Qx),n.length>1&&n.sort(d||yd),s.length>1&&s.sort(d||yd)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ey(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _d,i.set(n,[o])):s>=r.length?(o=new _d,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ty(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function ny(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iy=0;function sy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ry(i){let e=new ty,t=ny(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new lt,o=new lt;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,v=0,y=0,_=0,M=0,w=0,A=0;c.sort(sy);for(let E=0,S=c.length;E<S;E++){let z=c[E],V=z.color,b=z.intensity,U=z.distance,O=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)h+=V.r*b,u+=V.g*b,d+=V.b*b;else if(z.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(z.sh.coefficients[k],b);A++}else if(z.isDirectionalLight){let k=e.get(z);if(k.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Z=z.shadow,C=t.get(z);C.shadowIntensity=Z.intensity,C.shadowBias=Z.bias,C.shadowNormalBias=Z.normalBias,C.shadowRadius=Z.radius,C.shadowMapSize=Z.mapSize,n.directionalShadow[p]=C,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=z.shadow.matrix,v++}n.directional[p]=k,p++}else if(z.isSpotLight){let k=e.get(z);k.position.setFromMatrixPosition(z.matrixWorld),k.color.copy(V).multiplyScalar(b),k.distance=U,k.coneCos=Math.cos(z.angle),k.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),k.decay=z.decay,n.spot[x]=k;let Z=z.shadow;if(z.map&&(n.spotLightMap[M]=z.map,M++,Z.updateMatrices(z),z.castShadow&&w++),n.spotLightMatrix[x]=Z.matrix,z.castShadow){let C=t.get(z);C.shadowIntensity=Z.intensity,C.shadowBias=Z.bias,C.shadowNormalBias=Z.normalBias,C.shadowRadius=Z.radius,C.shadowMapSize=Z.mapSize,n.spotShadow[x]=C,n.spotShadowMap[x]=O,_++}x++}else if(z.isRectAreaLight){let k=e.get(z);k.color.copy(V).multiplyScalar(b),k.halfWidth.set(z.width*.5,0,0),k.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=k,g++}else if(z.isPointLight){let k=e.get(z);if(k.color.copy(z.color).multiplyScalar(z.intensity),k.distance=z.distance,k.decay=z.decay,z.castShadow){let Z=z.shadow,C=t.get(z);C.shadowIntensity=Z.intensity,C.shadowBias=Z.bias,C.shadowNormalBias=Z.normalBias,C.shadowRadius=Z.radius,C.shadowMapSize=Z.mapSize,C.shadowCameraNear=Z.camera.near,C.shadowCameraFar=Z.camera.far,n.pointShadow[m]=C,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=z.shadow.matrix,y++}n.point[m]=k,m++}else if(z.isHemisphereLight){let k=e.get(z);k.skyColor.copy(z.color).multiplyScalar(b),k.groundColor.copy(z.groundColor).multiplyScalar(b),n.hemi[f]=k,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==f||D.numDirectionalShadows!==v||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==M||D.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,D.directionalLength=p,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=f,D.numDirectionalShadows=v,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=M,D.numLightProbes=A,n.version=iy++)}function l(c,h){let u=0,d=0,p=0,m=0,x=0,g=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let y=c[f];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function vd(i){let e=new ry(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function oy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vd(i),e.set(s,[a])):r>=o.length?(a=new vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cy(i,e,t){let n=new ks,s=new fe,r=new fe,o=new xt,a=new fa({depthPacking:Nu}),l=new pa,c={},h=t.maxTextureSize,u={[ci]:Gt,[Gt]:ci,[rn]:rn},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let f=this.type;this.render=function(w,A,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),S=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),V=i.state;V.setBlending(On),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let b=f!==Kn&&this.type===Kn,U=f===Kn&&this.type!==Kn;for(let O=0,k=w.length;O<k;O++){let Z=w[O],C=Z.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let P=C.getFrameExtents();if(s.multiply(P),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/P.x),s.x=r.x*P.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/P.y),s.y=r.y*P.y,C.mapSize.y=r.y)),C.map===null||b===!0||U===!0){let F=this.type!==Kn?{minFilter:nn,magFilter:nn}:{};C.map!==null&&C.map.dispose(),C.map=new qt(s.x,s.y,F),C.map.texture.name=Z.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();let W=C.getViewportCount();for(let F=0;F<W;F++){let le=C.getViewport(F);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),V.viewport(o),C.updateMatrices(Z,F),n=C.getFrustum(),_(A,D,C.camera,Z,this.type)}C.isPointLightShadow!==!0&&this.type===Kn&&v(C,D),C.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(E,S,z)};function v(w,A){let D=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,D,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,D,p,x,null)}function y(w,A,D,E){let S=null,z=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)S=z;else if(S=D.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let V=S.uuid,b=A.uuid,U=c[V];U===void 0&&(U={},c[V]=U);let O=U[b];O===void 0&&(O=S.clone(),U[b]=O,A.addEventListener("dispose",M)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,E===Kn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=i.properties.get(S);V.light=D}return S}function _(w,A,D,E,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Kn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let b=e.update(w),U=w.material;if(Array.isArray(U)){let O=b.groups;for(let k=0,Z=O.length;k<Z;k++){let C=O[k],P=U[C.materialIndex];if(P&&P.visible){let W=y(w,P,E,S);w.onBeforeShadow(i,w,A,D,b,W,C),i.renderBufferDirect(D,null,b,W,w,C),w.onAfterShadow(i,w,A,D,b,W,C)}}}else if(U.visible){let O=y(w,U,E,S);w.onBeforeShadow(i,w,A,D,b,O,null),i.renderBufferDirect(D,null,b,O,w,null),w.onAfterShadow(i,w,A,D,b,O,null)}}let V=w.children;for(let b=0,U=V.length;b<U;b++)_(V[b],A,D,E,S)}function M(w){w.target.removeEventListener("dispose",M);for(let D in c){let E=c[D],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var hy={[Aa]:Ca,[Ra]:La,[Ia]:Da,[Ji]:Pa,[Ca]:Aa,[La]:Ra,[Da]:Ia,[Pa]:Ji};function uy(i,e){function t(){let X=!1,be=new xt,B=null,de=new xt(0,0,0,0);return{setMask:function(se){B!==se&&!X&&(i.colorMask(se,se,se,se),B=se)},setLocked:function(se){X=se},setClear:function(se,ue,we,Ie,at){at===!0&&(se*=Ie,ue*=Ie,we*=Ie),be.set(se,ue,we,Ie),de.equals(be)===!1&&(i.clearColor(se,ue,we,Ie),de.copy(be))},reset:function(){X=!1,B=null,de.set(-1,0,0,0)}}}function n(){let X=!1,be=!1,B=null,de=null,se=null;return{setReversed:function(ue){if(be!==ue){let we=e.get("EXT_clip_control");ue?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),be=ue;let Ie=se;se=null,this.setClear(Ie)}},getReversed:function(){return be},setTest:function(ue){ue?Y(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(ue){B!==ue&&!X&&(i.depthMask(ue),B=ue)},setFunc:function(ue){if(be&&(ue=hy[ue]),de!==ue){switch(ue){case Aa:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ue}},setLocked:function(ue){X=ue},setClear:function(ue){se!==ue&&(be&&(ue=1-ue),i.clearDepth(ue),se=ue)},reset:function(){X=!1,B=null,de=null,se=null,be=!1}}}function s(){let X=!1,be=null,B=null,de=null,se=null,ue=null,we=null,Ie=null,at=null;return{setTest:function(dt){X||(dt?Y(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(dt){be!==dt&&!X&&(i.stencilMask(dt),be=dt)},setFunc:function(dt,Rn,gn){(B!==dt||de!==Rn||se!==gn)&&(i.stencilFunc(dt,Rn,gn),B=dt,de=Rn,se=gn)},setOp:function(dt,Rn,gn){(ue!==dt||we!==Rn||Ie!==gn)&&(i.stencilOp(dt,Rn,gn),ue=dt,we=Rn,Ie=gn)},setLocked:function(dt){X=dt},setClear:function(dt){at!==dt&&(i.clearStencil(dt),at=dt)},reset:function(){X=!1,be=null,B=null,de=null,se=null,ue=null,we=null,Ie=null,at=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,v=null,y=null,_=null,M=null,w=null,A=new Xe(0,0,0),D=0,E=!1,S=null,z=null,V=null,b=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(C)[1]),k=Z>=1):C.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),k=Z>=2);let P=null,W={},F=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ie=new xt().fromArray(F),ce=new xt().fromArray(le);function Q(X,be,B,de){let se=new Uint8Array(4),ue=i.createTexture();i.bindTexture(X,ue),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<B;we++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(be+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return ue}let te={};te[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Ji),q(!1),ee(Bc),Y(i.CULL_FACE),J(On);function Y(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function _e(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function ye(X,be){return u[X]!==be?(i.bindFramebuffer(X,be),u[X]=be,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=be),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=be),!0):!1}function xe(X,be){let B=p,de=!1;if(X){B=d.get(be),B===void 0&&(B=[],d.set(be,B));let se=X.textures;if(B.length!==se.length||B[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,we=se.length;ue<we;ue++)B[ue]=i.COLOR_ATTACHMENT0+ue;B.length=se.length,de=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,de=!0);de&&i.drawBuffers(B)}function G(X){return m!==X?(i.useProgram(X),m=X,!0):!1}let ne={[Ei]:i.FUNC_ADD,[pu]:i.FUNC_SUBTRACT,[mu]:i.FUNC_REVERSE_SUBTRACT};ne[gu]=i.MIN,ne[xu]=i.MAX;let I={[yu]:i.ZERO,[_u]:i.ONE,[vu]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[bu]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[wu]:i.ONE_MINUS_DST_COLOR,[Su]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Ru]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function J(X,be,B,de,se,ue,we,Ie,at,dt){if(X===On){x===!0&&(_e(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),X!==fu){if(X!==g||dt!==E){if((f!==Ei||_!==Ei)&&(i.blendEquation(i.FUNC_ADD),f=Ei,_=Ei),dt)switch(X){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ro:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,y=null,M=null,w=null,A.set(0,0,0),D=0,g=X,E=dt}return}se=se||be,ue=ue||B,we=we||de,(be!==f||se!==_)&&(i.blendEquationSeparate(ne[be],ne[se]),f=be,_=se),(B!==v||de!==y||ue!==M||we!==w)&&(i.blendFuncSeparate(I[B],I[de],I[ue],I[we]),v=B,y=de,M=ue,w=we),(Ie.equals(A)===!1||at!==D)&&(i.blendColor(Ie.r,Ie.g,Ie.b,at),A.copy(Ie),D=at),g=X,E=!1}function H(X,be){X.side===rn?_e(i.CULL_FACE):Y(i.CULL_FACE);let B=X.side===Gt;be&&(B=!B),q(B),X.blending===$i&&X.transparent===!1?J(On):J(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let de=X.stencilWrite;a.setTest(de),de&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),pe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function ee(X){X!==uu?(Y(i.CULL_FACE),X!==z&&(X===Bc?i.cullFace(i.BACK):X===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),z=X}function ge(X){X!==V&&(k&&i.lineWidth(X),V=X)}function pe(X,be,B){X?(Y(i.POLYGON_OFFSET_FILL),(b!==be||U!==B)&&(i.polygonOffset(be,B),b=be,U=B)):_e(i.POLYGON_OFFSET_FILL)}function Te(X){X?Y(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ze(X){X===void 0&&(X=i.TEXTURE0+O-1),P!==X&&(i.activeTexture(X),P=X)}function He(X,be,B){B===void 0&&(P===null?B=i.TEXTURE0+O-1:B=P);let de=W[B];de===void 0&&(de={type:void 0,texture:void 0},W[B]=de),(de.type!==X||de.texture!==be)&&(P!==B&&(i.activeTexture(B),P=B),i.bindTexture(X,be||te[X]),de.type=X,de.texture=be)}function L(){let X=W[P];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(X){ie.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),ie.copy(X))}function ke(X){ce.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ce.copy(X))}function Ae(X,be){let B=c.get(be);B===void 0&&(B=new WeakMap,c.set(be,B));let de=B.get(X);de===void 0&&(de=i.getUniformBlockIndex(be,X.name),B.set(X,de))}function Re(X,be){let de=c.get(be).get(X);l.get(be)!==de&&(i.uniformBlockBinding(be,de,X.__bindingPointIndex),l.set(be,de))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},P=null,W={},u={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,v=null,y=null,_=null,M=null,w=null,A=new Xe(0,0,0),D=0,E=!1,S=null,z=null,V=null,b=null,U=null,ie.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:_e,bindFramebuffer:ye,drawBuffers:xe,useProgram:G,setBlending:J,setMaterial:H,setFlipSided:q,setCullFace:ee,setLineWidth:ge,setPolygonOffset:pe,setScissorTest:Te,activeTexture:Ze,bindTexture:He,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:j,texImage2D:Be,texImage3D:ve,updateUBOMapping:Ae,uniformBlockBinding:Re,texStorage2D:Me,texStorage3D:Oe,texSubImage2D:oe,texSubImage3D:me,compressedTexSubImage2D:he,compressedTexSubImage3D:ze,scissor:Ee,viewport:ke,reset:Ke}}function dy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return p?new OffscreenCanvas(L,T):Ir("canvas")}function x(L,T,j){let oe=1,me=He(L);if((me.width>j||me.height>j)&&(oe=j/Math.max(me.width,me.height)),oe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let he=Math.floor(oe*me.width),ze=Math.floor(oe*me.height);u===void 0&&(u=m(he,ze));let Me=T?m(he,ze):u;return Me.width=he,Me.height=ze,Me.getContext("2d").drawImage(L,0,0,he,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+he+"x"+ze+")."),Me}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function g(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,T,j,oe,me=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let he=T;if(T===i.RED&&(j===i.FLOAT&&(he=i.R32F),j===i.HALF_FLOAT&&(he=i.R16F),j===i.UNSIGNED_BYTE&&(he=i.R8)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(he=i.R8UI),j===i.UNSIGNED_SHORT&&(he=i.R16UI),j===i.UNSIGNED_INT&&(he=i.R32UI),j===i.BYTE&&(he=i.R8I),j===i.SHORT&&(he=i.R16I),j===i.INT&&(he=i.R32I)),T===i.RG&&(j===i.FLOAT&&(he=i.RG32F),j===i.HALF_FLOAT&&(he=i.RG16F),j===i.UNSIGNED_BYTE&&(he=i.RG8)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(he=i.RG8UI),j===i.UNSIGNED_SHORT&&(he=i.RG16UI),j===i.UNSIGNED_INT&&(he=i.RG32UI),j===i.BYTE&&(he=i.RG8I),j===i.SHORT&&(he=i.RG16I),j===i.INT&&(he=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(he=i.RGB8UI),j===i.UNSIGNED_SHORT&&(he=i.RGB16UI),j===i.UNSIGNED_INT&&(he=i.RGB32UI),j===i.BYTE&&(he=i.RGB8I),j===i.SHORT&&(he=i.RGB16I),j===i.INT&&(he=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),j===i.UNSIGNED_INT&&(he=i.RGBA32UI),j===i.BYTE&&(he=i.RGBA8I),j===i.SHORT&&(he=i.RGBA16I),j===i.INT&&(he=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),T===i.RGBA){let ze=me?Cr:rt.getTransfer(oe);j===i.FLOAT&&(he=i.RGBA32F),j===i.HALF_FLOAT&&(he=i.RGBA16F),j===i.UNSIGNED_BYTE&&(he=ze===pt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function _(L,T){let j;return L?T===null||T===Li||T===Js?j=i.DEPTH24_STENCIL8:T===Bn?j=i.DEPTH32F_STENCIL8:T===$s&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Li||T===Js?j=i.DEPTH_COMPONENT24:T===Bn?j=i.DEPTH_COMPONENT32F:T===$s&&(j=i.DEPTH_COMPONENT16),j}function M(L,T){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Un?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){let T=L.target;T.removeEventListener("dispose",w),D(T),T.isVideoTexture&&h.delete(T)}function A(L){let T=L.target;T.removeEventListener("dispose",A),S(T)}function D(L){let T=n.get(L);if(T.__webglInit===void 0)return;let j=L.source,oe=d.get(j);if(oe){let me=oe[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&E(L),Object.keys(oe).length===0&&d.delete(j)}n.remove(L)}function E(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let j=L.source,oe=d.get(j);delete oe[T.__cacheKey],o.memory.textures--}function S(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let me=0;me<T.__webglFramebuffer[oe].length;me++)i.deleteFramebuffer(T.__webglFramebuffer[oe][me]);else i.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[oe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=L.textures;for(let oe=0,me=j.length;oe<me;oe++){let he=n.get(j[oe]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(j[oe])}n.remove(L)}let z=0;function V(){z=0}function b(){let L=z;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),z+=1,L}function U(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function O(L,T){let j=n.get(L);if(L.isVideoTexture&&Te(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let oe=L.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(j,L,T);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function k(L,T){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){te(j,L,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function Z(L,T){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){te(j,L,T);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function C(L,T){let j=n.get(L);if(L.version>0&&j.__version!==L.version){Y(j,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}let P={[Ki]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},W={[nn]:i.NEAREST,[Du]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},F={[Ou]:i.NEVER,[Hu]:i.ALWAYS,[zu]:i.LESS,[Kc]:i.LEQUAL,[Bu]:i.EQUAL,[Gu]:i.GEQUAL,[ku]:i.GREATER,[Vu]:i.NOTEQUAL};function le(L,T){if(T.type===Bn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Un||T.magFilter===Ha||T.magFilter===ao||T.magFilter===Pi||T.minFilter===Un||T.minFilter===Ha||T.minFilter===ao||T.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,P[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,P[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,P[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,W[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,W[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,F[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==ao&&T.minFilter!==Pi||T.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ie(L,T){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));let oe=T.source,me=d.get(oe);me===void 0&&(me={},d.set(oe,me));let he=U(T);if(he!==L.__cacheKey){me[he]===void 0&&(me[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),me[he].usedTimes++;let ze=me[L.__cacheKey];ze!==void 0&&(me[L.__cacheKey].usedTimes--,ze.usedTimes===0&&E(T)),L.__cacheKey=he,L.__webglTexture=me[he].texture}return j}function ce(L,T,j){return Math.floor(Math.floor(L/j)/T)}function Q(L,T,j,oe){let he=L.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,oe,T.data);else{he.sort((ve,Ee)=>ve.start-Ee.start);let ze=0;for(let ve=1;ve<he.length;ve++){let Ee=he[ze],ke=he[ve],Ae=Ee.start+Ee.count,Re=ce(ke.start,T.width,4),Ke=ce(Ee.start,T.width,4);ke.start<=Ae+1&&Re===Ke&&ce(ke.start+ke.count-1,T.width,4)===Re?Ee.count=Math.max(Ee.count,ke.start+ke.count-Ee.start):(++ze,he[ze]=ke)}he.length=ze+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ve=0,Ee=he.length;ve<Ee;ve++){let ke=he[ve],Ae=Math.floor(ke.start/4),Re=Math.ceil(ke.count/4),Ke=Ae%T.width,X=Math.floor(Ae/T.width),be=Re,B=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,Ke,X,be,B,j,oe,T.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function te(L,T,j){let oe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=i.TEXTURE_3D);let me=ie(L,T),he=T.source;t.bindTexture(oe,L.__webglTexture,i.TEXTURE0+j);let ze=n.get(he);if(he.version!==ze.__version||me===!0){t.activeTexture(i.TEXTURE0+j);let Me=rt.getPrimaries(rt.workingColorSpace),Oe=T.colorSpace===pi?null:rt.getPrimaries(T.colorSpace),Be=T.colorSpace===pi||Me===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ve=x(T.image,!1,s.maxTextureSize);ve=Ze(T,ve);let Ee=r.convert(T.format,T.colorSpace),ke=r.convert(T.type),Ae=y(T.internalFormat,Ee,ke,T.colorSpace,T.isVideoTexture);le(oe,T);let Re,Ke=T.mipmaps,X=T.isVideoTexture!==!0,be=ze.__version===void 0||me===!0,B=he.dataReady,de=M(T,ve);if(T.isDepthTexture)Ae=_(T.format===Ks,T.type),be&&(X?t.texStorage2D(i.TEXTURE_2D,1,Ae,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ve.width,ve.height,0,Ee,ke,null));else if(T.isDataTexture)if(Ke.length>0){X&&be&&t.texStorage2D(i.TEXTURE_2D,de,Ae,Ke[0].width,Ke[0].height);for(let se=0,ue=Ke.length;se<ue;se++)Re=Ke[se],X?B&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Re.width,Re.height,Ee,ke,Re.data):t.texImage2D(i.TEXTURE_2D,se,Ae,Re.width,Re.height,0,Ee,ke,Re.data);T.generateMipmaps=!1}else X?(be&&t.texStorage2D(i.TEXTURE_2D,de,Ae,ve.width,ve.height),B&&Q(T,ve,Ee,ke)):t.texImage2D(i.TEXTURE_2D,0,Ae,ve.width,ve.height,0,Ee,ke,ve.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ae,Ke[0].width,Ke[0].height,ve.depth);for(let se=0,ue=Ke.length;se<ue;se++)if(Re=Ke[se],T.format!==Tn)if(Ee!==null)if(X){if(B)if(T.layerUpdates.size>0){let we=oh(Re.width,Re.height,T.format,T.type);for(let Ie of T.layerUpdates){let at=Re.data.subarray(Ie*we/Re.data.BYTES_PER_ELEMENT,(Ie+1)*we/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ie,Re.width,Re.height,1,Ee,at)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Re.width,Re.height,ve.depth,Ee,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ae,Re.width,Re.height,ve.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Re.width,Re.height,ve.depth,Ee,ke,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ae,Re.width,Re.height,ve.depth,0,Ee,ke,Re.data)}else{X&&be&&t.texStorage2D(i.TEXTURE_2D,de,Ae,Ke[0].width,Ke[0].height);for(let se=0,ue=Ke.length;se<ue;se++)Re=Ke[se],T.format!==Tn?Ee!==null?X?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Re.width,Re.height,Ee,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ae,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?B&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Re.width,Re.height,Ee,ke,Re.data):t.texImage2D(i.TEXTURE_2D,se,Ae,Re.width,Re.height,0,Ee,ke,Re.data)}else if(T.isDataArrayTexture)if(X){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ae,ve.width,ve.height,ve.depth),B)if(T.layerUpdates.size>0){let se=oh(ve.width,ve.height,T.format,T.type);for(let ue of T.layerUpdates){let we=ve.data.subarray(ue*se/ve.data.BYTES_PER_ELEMENT,(ue+1)*se/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,ve.width,ve.height,1,Ee,ke,we)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ee,ke,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ve.width,ve.height,ve.depth,0,Ee,ke,ve.data);else if(T.isData3DTexture)X?(be&&t.texStorage3D(i.TEXTURE_3D,de,Ae,ve.width,ve.height,ve.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ee,ke,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ve.width,ve.height,ve.depth,0,Ee,ke,ve.data);else if(T.isFramebufferTexture){if(be)if(X)t.texStorage2D(i.TEXTURE_2D,de,Ae,ve.width,ve.height);else{let se=ve.width,ue=ve.height;for(let we=0;we<de;we++)t.texImage2D(i.TEXTURE_2D,we,Ae,se,ue,0,Ee,ke,null),se>>=1,ue>>=1}}else if(Ke.length>0){if(X&&be){let se=He(Ke[0]);t.texStorage2D(i.TEXTURE_2D,de,Ae,se.width,se.height)}for(let se=0,ue=Ke.length;se<ue;se++)Re=Ke[se],X?B&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ee,ke,Re):t.texImage2D(i.TEXTURE_2D,se,Ae,Ee,ke,Re);T.generateMipmaps=!1}else if(X){if(be){let se=He(ve);t.texStorage2D(i.TEXTURE_2D,de,Ae,se.width,se.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,ke,ve)}else t.texImage2D(i.TEXTURE_2D,0,Ae,Ee,ke,ve);g(T)&&f(oe),ze.__version=he.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Y(L,T,j){if(T.image.length!==6)return;let oe=ie(L,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);let he=n.get(me);if(me.version!==he.__version||oe===!0){t.activeTexture(i.TEXTURE0+j);let ze=rt.getPrimaries(rt.workingColorSpace),Me=T.colorSpace===pi?null:rt.getPrimaries(T.colorSpace),Oe=T.colorSpace===pi||ze===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Be=T.isCompressedTexture||T.image[0].isCompressedTexture,ve=T.image[0]&&T.image[0].isDataTexture,Ee=[];for(let ue=0;ue<6;ue++)!Be&&!ve?Ee[ue]=x(T.image[ue],!0,s.maxCubemapSize):Ee[ue]=ve?T.image[ue].image:T.image[ue],Ee[ue]=Ze(T,Ee[ue]);let ke=Ee[0],Ae=r.convert(T.format,T.colorSpace),Re=r.convert(T.type),Ke=y(T.internalFormat,Ae,Re,T.colorSpace),X=T.isVideoTexture!==!0,be=he.__version===void 0||oe===!0,B=me.dataReady,de=M(T,ke);le(i.TEXTURE_CUBE_MAP,T);let se;if(Be){X&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ke,ke.width,ke.height);for(let ue=0;ue<6;ue++){se=Ee[ue].mipmaps;for(let we=0;we<se.length;we++){let Ie=se[we];T.format!==Tn?Ae!==null?X?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,0,0,Ie.width,Ie.height,Ae,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,Ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,0,0,Ie.width,Ie.height,Ae,Re,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,Ke,Ie.width,Ie.height,0,Ae,Re,Ie.data)}}}else{if(se=T.mipmaps,X&&be){se.length>0&&de++;let ue=He(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ke,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){X?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ee[ue].width,Ee[ue].height,Ae,Re,Ee[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ke,Ee[ue].width,Ee[ue].height,0,Ae,Re,Ee[ue].data);for(let we=0;we<se.length;we++){let at=se[we].image[ue].image;X?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,0,0,at.width,at.height,Ae,Re,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,Ke,at.width,at.height,0,Ae,Re,at.data)}}else{X?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ae,Re,Ee[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ke,Ae,Re,Ee[ue]);for(let we=0;we<se.length;we++){let Ie=se[we];X?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,0,0,Ae,Re,Ie.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,Ke,Ae,Re,Ie.image[ue])}}}g(T)&&f(i.TEXTURE_CUBE_MAP),he.__version=me.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _e(L,T,j,oe,me,he){let ze=r.convert(j.format,j.colorSpace),Me=r.convert(j.type),Oe=y(j.internalFormat,ze,Me,j.colorSpace),Be=n.get(T),ve=n.get(j);if(ve.__renderTarget=T,!Be.__hasExternalTextures){let Ee=Math.max(1,T.width>>he),ke=Math.max(1,T.height>>he);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,he,Oe,Ee,ke,T.depth,0,ze,Me,null):t.texImage2D(me,he,Oe,Ee,ke,0,ze,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,me,ve.__webglTexture,0,ge(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,me,ve.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(L,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let oe=T.depthTexture,me=oe&&oe.isDepthTexture?oe.type:null,he=_(T.stencilBuffer,me),ze=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=ge(T);pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,he,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,he,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,he,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,L)}else{let oe=T.textures;for(let me=0;me<oe.length;me++){let he=oe[me],ze=r.convert(he.format,he.colorSpace),Me=r.convert(he.type),Oe=y(he.internalFormat,ze,Me,he.colorSpace),Be=ge(T);j&&pe(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Oe,T.width,T.height):pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Oe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(T.depthTexture);oe.__renderTarget=T,(!oe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);let me=oe.__webglTexture,he=ge(T);if(T.depthTexture.format===Ds)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(T.depthTexture.format===Ks)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function G(L){let T=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let oe=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",me)};oe.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=oe}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let oe=L.texture.mipmaps;oe&&oe.length>0?xe(T.__webglFramebuffer[0],L):xe(T.__webglFramebuffer,L)}else if(j){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=i.createRenderbuffer(),ye(T.__webglDepthbuffer[oe],L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,he)}}else{let oe=L.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ye(T.__webglDepthbuffer,L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(L,T,j){let oe=n.get(L);T!==void 0&&_e(oe.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&G(L)}function I(L){let T=L.texture,j=n.get(L),oe=n.get(T);L.addEventListener("dispose",A);let me=L.textures,he=L.isWebGLCubeRenderTarget===!0,ze=me.length>1;if(ze||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=T.version,o.memory.textures++),he){j.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[Me]=[];for(let Oe=0;Oe<T.mipmaps.length;Oe++)j.__webglFramebuffer[Me][Oe]=i.createFramebuffer()}else j.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)j.__webglFramebuffer[Me]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(ze)for(let Me=0,Oe=me.length;Me<Oe;Me++){let Be=n.get(me[Me]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&pe(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Me=0;Me<me.length;Me++){let Oe=me[Me];j.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Me]);let Be=r.convert(Oe.format,Oe.colorSpace),ve=r.convert(Oe.type),Ee=y(Oe.internalFormat,Be,ve,Oe.colorSpace,L.isXRRenderTarget===!0),ke=ge(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ee,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,j.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Oe=0;Oe<T.mipmaps.length;Oe++)_e(j.__webglFramebuffer[Me][Oe],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe);else _e(j.__webglFramebuffer[Me],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(T)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Me=0,Oe=me.length;Me<Oe;Me++){let Be=me[Me],ve=n.get(Be),Ee=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ee=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ve.__webglTexture),le(Ee,Be),_e(j.__webglFramebuffer,L,Be,i.COLOR_ATTACHMENT0+Me,Ee,0),g(Be)&&f(Ee)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Me=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,oe.__webglTexture),le(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Oe=0;Oe<T.mipmaps.length;Oe++)_e(j.__webglFramebuffer[Oe],L,T,i.COLOR_ATTACHMENT0,Me,Oe);else _e(j.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,Me,0);g(T)&&f(Me),t.unbindTexture()}L.depthBuffer&&G(L)}function J(L){let T=L.textures;for(let j=0,oe=T.length;j<oe;j++){let me=T[j];if(g(me)){let he=v(L),ze=n.get(me).__webglTexture;t.bindTexture(he,ze),f(he),t.unbindTexture()}}}let H=[],q=[];function ee(L){if(L.samples>0){if(pe(L)===!1){let T=L.textures,j=L.width,oe=L.height,me=i.COLOR_BUFFER_BIT,he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(L),Me=T.length>1;if(Me)for(let Be=0;Be<T.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let Oe=L.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Be=0;Be<T.length;Be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let ve=n.get(T[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,j,oe,0,0,j,oe,me,i.NEAREST),l===!0&&(H.length=0,q.length=0,H.push(i.COLOR_ATTACHMENT0+Be),L.depthBuffer&&L.resolveDepthBuffer===!1&&(H.push(he),q.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Be=0;Be<T.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let ve=n.get(T[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ge(L){return Math.min(s.maxSamples,L.samples)}function pe(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Te(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ze(L,T){let j=L.colorSpace,oe=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==ji&&j!==pi&&(rt.getTransfer(j)===pt?(oe!==Tn||me!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=b,this.resetTextureUnits=V,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=C,this.rebindTextures=ne,this.setupRenderTarget=I,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=pe}function fy(i,e){function t(n,s=pi){let r,o=rt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===$c)return i.RGB;if(n===Tn)return i.RGBA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Jc)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===ja||n===Qa||n===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===nl)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===_l||n===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===bl||n===Sl||n===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new _h,f={},v=t.getContextAttributes(),y=null,_=null,M=[],w=[],A=new fe,D=null,E=new Vt;E.viewport=new xt;let S=new Vt;S.viewport=new xt;let z=[E,S],V=new wa,b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Y=M[te];return Y===void 0&&(Y=new zs,M[te]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(te){let Y=M[te];return Y===void 0&&(Y=new zs,M[te]=Y),Y.getGripSpace()},this.getHand=function(te){let Y=M[te];return Y===void 0&&(Y=new zs,M[te]=Y),Y.getHandSpace()};function O(te){let Y=w.indexOf(te.inputSource);if(Y===-1)return;let _e=M[Y];_e!==void 0&&(_e.update(te.inputSource,te.frame,c||o),_e.dispatchEvent({type:te.type,data:te.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let te=0;te<M.length;te++){let Y=w[te];Y!==null&&(w[te]=null,M[te].disconnect(Y))}b=null,U=null,g.reset();for(let te in f)delete f[te];e.setRenderTarget(y),p=null,d=null,u=null,s=null,_=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ye=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?Ks:Ds,ye=v.stencil?Js:Li);let G={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(G),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new qt(d.textureWidth,d.textureHeight,{format:Tn,type:zn,depthTexture:new kr(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new qt(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(te){for(let Y=0;Y<te.removed.length;Y++){let _e=te.removed[Y],ye=w.indexOf(_e);ye>=0&&(w[ye]=null,M[ye].disconnect(_e))}for(let Y=0;Y<te.added.length;Y++){let _e=te.added[Y],ye=w.indexOf(_e);if(ye===-1){for(let G=0;G<M.length;G++)if(G>=w.length){w.push(_e),ye=G;break}else if(w[G]===null){w[G]=_e,ye=G;break}if(ye===-1)break}let xe=M[ye];xe&&xe.connect(_e)}}let C=new N,P=new N;function W(te,Y,_e){C.setFromMatrixPosition(Y.matrixWorld),P.setFromMatrixPosition(_e.matrixWorld);let ye=C.distanceTo(P),xe=Y.projectionMatrix.elements,G=_e.projectionMatrix.elements,ne=xe[14]/(xe[10]-1),I=xe[14]/(xe[10]+1),J=(xe[9]+1)/xe[5],H=(xe[9]-1)/xe[5],q=(xe[8]-1)/xe[0],ee=(G[8]+1)/G[0],ge=ne*q,pe=ne*ee,Te=ye/(-q+ee),Ze=Te*-q;if(Y.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ze),te.translateZ(Te),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),xe[10]===-1)te.projectionMatrix.copy(Y.projectionMatrix),te.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let He=ne+Te,L=I+Te,T=ge-Ze,j=pe+(ye-Ze),oe=J*I/L*He,me=H*I/L*He;te.projectionMatrix.makePerspective(T,j,oe,me,He,L),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function F(te,Y){Y===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Y.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Y=te.near,_e=te.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),V.near=S.near=E.near=Y,V.far=S.far=E.far=_e,(b!==V.near||U!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),b=V.near,U=V.far),V.layers.mask=te.layers.mask|6,E.layers.mask=V.layers.mask&3,S.layers.mask=V.layers.mask&5;let ye=te.parent,xe=V.cameras;F(V,ye);for(let G=0;G<xe.length;G++)F(xe[G],ye);xe.length===2?W(V,E,S):V.projectionMatrix.copy(E.projectionMatrix),le(te,V,ye)};function le(te,Y,_e){_e===null?te.matrix.copy(Y.matrixWorld):(te.matrix.copy(_e.matrixWorld),te.matrix.invert(),te.matrix.multiply(Y.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Y.projectionMatrix),te.projectionMatrixInverse.copy(Y.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Us*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(te){return f[te]};let ie=null;function ce(te,Y){if(h=Y.getViewerPose(c||o),m=Y,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ye=!1;_e.length!==V.cameras.length&&(V.cameras.length=0,ye=!0);for(let I=0;I<_e.length;I++){let J=_e[I],H=null;if(p!==null)H=p.getViewport(J);else{let ee=u.getViewSubImage(d,J);H=ee.viewport,I===0&&(e.setRenderTargetTextures(_,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(_))}let q=z[I];q===void 0&&(q=new Vt,q.layers.enable(I),q.viewport=new xt,z[I]=q),q.matrix.fromArray(J.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(J.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(H.x,H.y,H.width,H.height),I===0&&(V.matrix.copy(q.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ye===!0&&V.cameras.push(q)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(_e[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<_e.length;I++){let J=_e[I].camera;if(J){let H=f[J];H||(H=new Vr,f[J]=H);let q=u.getCameraImage(J);H.sourceTexture=q}}}}for(let _e=0;_e<M.length;_e++){let ye=w[_e],xe=M[_e];ye!==null&&xe!==void 0&&xe.update(ye,Y,c||o)}ie&&ie(te,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let Q=new Md;Q.setAnimationLoop(ce),this.setAnimationLoop=function(te){ie=te},this.dispose=function(){}}},ds=new sn,gy=new lt;function xy(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,nh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,v,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,y):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Gt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Gt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,ds.copy(_),ds.x*=-1,ds.y*=-1,ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(ds)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=y*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let M=y.program;n.updateUBOMapping(v,M);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],_=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,A=_.length;w<A;w++){let D=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,S=D.length;E<S;E++){let z=D[E];if(p(z,w,E,M)===!0){let V=z.__offset,b=Array.isArray(z.value)?z.value:[z.value],U=0;for(let O=0;O<b.length;O++){let k=b[O],Z=x(k);typeof k=="number"||typeof k=="boolean"?(z.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,V+U,z.__data)):k.isMatrix3?(z.__data[0]=k.elements[0],z.__data[1]=k.elements[1],z.__data[2]=k.elements[2],z.__data[3]=0,z.__data[4]=k.elements[3],z.__data[5]=k.elements[4],z.__data[6]=k.elements[5],z.__data[7]=0,z.__data[8]=k.elements[6],z.__data[9]=k.elements[7],z.__data[10]=k.elements[8],z.__data[11]=0):(k.toArray(z.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,_,M){let w=v.value,A=y+"_"+_;if(M[A]===void 0)return typeof w=="number"||typeof w=="boolean"?M[A]=w:M[A]=w.clone(),!0;{let D=M[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return M[A]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function m(v){let y=v.uniforms,_=0,M=16;for(let A=0,D=y.length;A<D;A++){let E=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,z=E.length;S<z;S++){let V=E[S],b=Array.isArray(V.value)?V.value:[V.value];for(let U=0,O=b.length;U<O;U++){let k=b[U],Z=x(k),C=_%M,P=C%Z.boundary,W=C+P;_+=P,W!==0&&M-W<Z.storage&&(_+=M-W),V.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=Z.storage}}}let w=_%M;return w>0&&(_+=M-w),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Rl=class{constructor(e={}){let{canvas:t=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Rt;let w=0,A=0,D=null,E=-1,S=null,z=new xt,V=new xt,b=null,U=new Xe(0),O=0,k=t.width,Z=t.height,C=1,P=null,W=null,F=new xt(0,0,k,Z),le=new xt(0,0,k,Z),ie=!1,ce=new ks,Q=!1,te=!1,Y=new lt,_e=new N,ye=new xt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function ne(){return D===null?C:1}let I=n;function J(R,$){return t.getContext(R,$)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",B,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",se,!1),I===null){let $="webgl2";if(I=J($,R),I===null)throw J($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let H,q,ee,ge,pe,Te,Ze,He,L,T,j,oe,me,he,ze,Me,Oe,Be,ve,Ee,ke,Ae,Re,Ke;function X(){H=new F0(I),H.init(),Ae=new fy(I,H),q=new R0(I,H,e,Ae),ee=new uy(I,H),q.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),ge=new B0(I),pe=new jx,Te=new dy(I,H,ee,pe,q,Ae,ge),Ze=new P0(_),He=new N0(_),L=new Xp(I),Re=new A0(I,L),T=new O0(I,L,ge,Re),j=new V0(I,T,L,ge),ve=new k0(I,q,Te),Me=new I0(pe),oe=new Kx(_,Ze,He,H,q,Re,Me),me=new xy(_,pe),he=new ey,ze=new oy(H),Be=new E0(_,Ze,He,ee,j,p,l),Oe=new cy(_,j,q),Ke=new yy(I,ge,q,ee),Ee=new C0(I,H,ge),ke=new z0(I,H,ge),ge.programs=oe.programs,_.capabilities=q,_.extensions=H,_.properties=pe,_.renderLists=he,_.shadowMap=Oe,_.state=ee,_.info=ge}X();let be=new vh(_,I);this.xr=be,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=H.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=H.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(R){R!==void 0&&(C=R,this.setSize(k,Z,!1))},this.getSize=function(R){return R.set(k,Z)},this.setSize=function(R,$,re=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,Z=$,t.width=Math.floor(R*C),t.height=Math.floor($*C),re===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(k*C,Z*C).floor()},this.setDrawingBufferSize=function(R,$,re){k=R,Z=$,C=re,t.width=Math.floor(R*re),t.height=Math.floor($*re),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(F)},this.setViewport=function(R,$,re,ae){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,$,re,ae),ee.viewport(z.copy(F).multiplyScalar(C).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,$,re,ae){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,$,re,ae),ee.scissor(V.copy(le).multiplyScalar(C).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(R){ee.setScissorTest(ie=R)},this.setOpaqueSort=function(R){P=R},this.setTransparentSort=function(R){W=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,re=!0){let ae=0;if(R){let K=!1;if(D!==null){let Se=D.texture.format;K=Se===Ja||Se===$a||Se===Za}if(K){let Se=D.texture.type,Le=Se===zn||Se===Li||Se===$s||Se===Js||Se===Xa||Se===qa,Ve=Be.getClearColor(),Ue=Be.getClearAlpha(),Ye=Ve.r,$e=Ve.g,We=Ve.b;Le?(m[0]=Ye,m[1]=$e,m[2]=We,m[3]=Ue,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Ye,x[1]=$e,x[2]=We,x[3]=Ue,I.clearBufferiv(I.COLOR,0,x))}else ae|=I.COLOR_BUFFER_BIT}$&&(ae|=I.DEPTH_BUFFER_BIT),re&&(ae|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",B,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Be.dispose(),he.dispose(),ze.dispose(),pe.dispose(),Ze.dispose(),He.dispose(),j.dispose(),Re.dispose(),Ke.dispose(),oe.dispose(),be.dispose(),be.removeEventListener("sessionstart",gn),be.removeEventListener("sessionend",ki),Yn.stop()};function B(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=ge.autoReset,$=Oe.enabled,re=Oe.autoUpdate,ae=Oe.needsUpdate,K=Oe.type;X(),ge.autoReset=R,Oe.enabled=$,Oe.autoUpdate=re,Oe.needsUpdate=ae,Oe.type=K}function se(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ue(R){let $=R.target;$.removeEventListener("dispose",ue),we($)}function we(R){Ie(R),pe.remove(R)}function Ie(R){let $=pe.get(R).programs;$!==void 0&&($.forEach(function(re){oe.releaseProgram(re)}),R.isShaderMaterial&&oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,re,ae,K,Se){$===null&&($=xe);let Le=K.isMesh&&K.matrixWorld.determinant()<0,Ve=ff(R,$,re,ae,K);ee.setMaterial(ae,Le);let Ue=re.index,Ye=1;if(ae.wireframe===!0){if(Ue=T.getWireframeAttribute(re),Ue===void 0)return;Ye=2}let $e=re.drawRange,We=re.attributes.position,st=$e.start*Ye,yt=($e.start+$e.count)*Ye;Se!==null&&(st=Math.max(st,Se.start*Ye),yt=Math.min(yt,(Se.start+Se.count)*Ye)),Ue!==null?(st=Math.max(st,0),yt=Math.min(yt,Ue.count)):We!=null&&(st=Math.max(st,0),yt=Math.min(yt,We.count));let At=yt-st;if(At<0||At===1/0)return;Re.setup(K,ae,Ve,re,Ue);let Mt,_t=Ee;if(Ue!==null&&(Mt=L.get(Ue),_t=ke,_t.setIndex(Mt)),K.isMesh)ae.wireframe===!0?(ee.setLineWidth(ae.wireframeLinewidth*ne()),_t.setMode(I.LINES)):_t.setMode(I.TRIANGLES);else if(K.isLine){let qe=ae.linewidth;qe===void 0&&(qe=1),ee.setLineWidth(qe*ne()),K.isLineSegments?_t.setMode(I.LINES):K.isLineLoop?_t.setMode(I.LINE_LOOP):_t.setMode(I.LINE_STRIP)}else K.isPoints?_t.setMode(I.POINTS):K.isSprite&&_t.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))_t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let qe=K._multiDrawStarts,St=K._multiDrawCounts,ft=K._multiDrawCount,an=Ue?L.get(Ue).bytesPerElement:1,xs=pe.get(ae).currentProgram.getUniforms();for(let ln=0;ln<ft;ln++)xs.setValue(I,"_gl_DrawID",ln),_t.render(qe[ln]/an,St[ln])}else if(K.isInstancedMesh)_t.renderInstances(st,At,K.count);else if(re.isInstancedBufferGeometry){let qe=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,St=Math.min(re.instanceCount,qe);_t.renderInstances(st,At,St)}else _t.render(st,At)};function at(R,$,re){R.transparent===!0&&R.side===rn&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,gs(R,$,re),R.side=ci,R.needsUpdate=!0,gs(R,$,re),R.side=rn):gs(R,$,re)}this.compile=function(R,$,re=null){re===null&&(re=R),f=ze.get(re),f.init($),y.push(f),re.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),R!==re&&R.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),f.setupLights();let ae=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Se=K.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let Ve=Se[Le];at(Ve,re,K),ae.add(Ve)}else at(Se,re,K),ae.add(Se)}),f=y.pop(),ae},this.compileAsync=function(R,$,re=null){let ae=this.compile(R,$,re);return new Promise(K=>{function Se(){if(ae.forEach(function(Le){pe.get(Le).currentProgram.isReady()&&ae.delete(Le)}),ae.size===0){K(R);return}setTimeout(Se,10)}H.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let dt=null;function Rn(R){dt&&dt(R)}function gn(){Yn.stop()}function ki(){Yn.start()}let Yn=new Md;Yn.setAnimationLoop(Rn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(R){dt=R,be.setAnimationLoop(R),R===null?Yn.stop():Yn.start()},be.addEventListener("sessionstart",gn),be.addEventListener("sessionend",ki),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera($),$=be.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,$,D),f=ze.get(R,y.length),f.init($),y.push(f),Y.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ce.setFromProjectionMatrix(Y,Dn,$.reversedDepth),te=this.localClippingEnabled,Q=Me.init(this.clippingPlanes,te),g=he.get(R,v.length),g.init(),v.push(g),be.enabled===!0&&be.isPresenting===!0){let Se=_.xr.getDepthSensingMesh();Se!==null&&Vi(Se,$,-1/0,_.sortObjects)}Vi(R,$,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(P,W),G=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,G&&Be.addToRenderList(g,R),this.info.render.frame++,Q===!0&&Me.beginShadows();let re=f.state.shadowsArray;Oe.render(re,R,$),Q===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=g.opaque,K=g.transmissive;if(f.setupLights(),$.isArrayCamera){let Se=$.cameras;if(K.length>0)for(let Le=0,Ve=Se.length;Le<Ve;Le++){let Ue=Se[Le];dr(ae,K,R,Ue)}G&&Be.render(R);for(let Le=0,Ve=Se.length;Le<Ve;Le++){let Ue=Se[Le];bo(g,R,Ue,Ue.viewport)}}else K.length>0&&dr(ae,K,R,$),G&&Be.render(R),bo(g,R,$);D!==null&&A===0&&(Te.updateMultisampleRenderTarget(D),Te.updateRenderTargetMipmap(D)),R.isScene===!0&&R.onAfterRender(_,R,$),Re.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],Q===!0&&Me.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Vi(R,$,re,ae){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ce.intersectsSprite(R)){ae&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Y);let Le=j.update(R),Ve=R.material;Ve.visible&&g.push(R,Le,Ve,re,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ce.intersectsObject(R))){let Le=j.update(R),Ve=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ye.copy(Le.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(Y)),Array.isArray(Ve)){let Ue=Le.groups;for(let Ye=0,$e=Ue.length;Ye<$e;Ye++){let We=Ue[Ye],st=Ve[We.materialIndex];st&&st.visible&&g.push(R,Le,st,re,ye.z,We)}}else Ve.visible&&g.push(R,Le,Ve,re,ye.z,null)}}let Se=R.children;for(let Le=0,Ve=Se.length;Le<Ve;Le++)Vi(Se[Le],$,re,ae)}function bo(R,$,re,ae){let K=R.opaque,Se=R.transmissive,Le=R.transparent;f.setupLightsView(re),Q===!0&&Me.setGlobalState(_.clippingPlanes,re),ae&&ee.viewport(z.copy(ae)),K.length>0&&Zn(K,$,re),Se.length>0&&Zn(Se,$,re),Le.length>0&&Zn(Le,$,re),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function dr(R,$,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ae.id]===void 0&&(f.state.transmissionRenderTarget[ae.id]=new qt(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Sn:zn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let Se=f.state.transmissionRenderTarget[ae.id],Le=ae.viewport||z;Se.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);let Ve=_.getRenderTarget(),Ue=_.getActiveCubeFace(),Ye=_.getActiveMipmapLevel();_.setRenderTarget(Se),_.getClearColor(U),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),G&&Be.render(re);let $e=_.toneMapping;_.toneMapping=fi;let We=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),f.setupLightsView(ae),Q===!0&&Me.setGlobalState(_.clippingPlanes,ae),Zn(R,re,ae),Te.updateMultisampleRenderTarget(Se),Te.updateRenderTargetMipmap(Se),H.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let yt=0,At=$.length;yt<At;yt++){let Mt=$[yt],_t=Mt.object,qe=Mt.geometry,St=Mt.material,ft=Mt.group;if(St.side===rn&&_t.layers.test(ae.layers)){let an=St.side;St.side=Gt,St.needsUpdate=!0,ms(_t,re,ae,qe,St,ft),St.side=an,St.needsUpdate=!0,st=!0}}st===!0&&(Te.updateMultisampleRenderTarget(Se),Te.updateRenderTargetMipmap(Se))}_.setRenderTarget(Ve,Ue,Ye),_.setClearColor(U,O),We!==void 0&&(ae.viewport=We),_.toneMapping=$e}function Zn(R,$,re){let ae=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Se=R.length;K<Se;K++){let Le=R[K],Ve=Le.object,Ue=Le.geometry,Ye=Le.group,$e=Le.material;$e.allowOverride===!0&&ae!==null&&($e=ae),Ve.layers.test(re.layers)&&ms(Ve,$,re,Ue,$e,Ye)}}function ms(R,$,re,ae,K,Se){R.onBeforeRender(_,$,re,ae,K,Se),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(_,$,re,ae,R,Se),K.transparent===!0&&K.side===rn&&K.forceSinglePass===!1?(K.side=Gt,K.needsUpdate=!0,_.renderBufferDirect(re,$,ae,K,R,Se),K.side=ci,K.needsUpdate=!0,_.renderBufferDirect(re,$,ae,K,R,Se),K.side=rn):_.renderBufferDirect(re,$,ae,K,R,Se),R.onAfterRender(_,$,re,ae,K,Se)}function gs(R,$,re){$.isScene!==!0&&($=xe);let ae=pe.get(R),K=f.state.lights,Se=f.state.shadowsArray,Le=K.state.version,Ve=oe.getParameters(R,K.state,Se,$,re),Ue=oe.getProgramCacheKey(Ve),Ye=ae.programs;ae.environment=R.isMeshStandardMaterial?$.environment:null,ae.fog=$.fog,ae.envMap=(R.isMeshStandardMaterial?He:Ze).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",ue),Ye=new Map,ae.programs=Ye);let $e=Ye.get(Ue);if($e!==void 0){if(ae.currentProgram===$e&&ae.lightsStateVersion===Le)return xn(R,Ve),$e}else Ve.uniforms=oe.getUniforms(R),R.onBeforeCompile(Ve,_),$e=oe.acquireProgram(Ve,Ue),Ye.set(Ue,$e),ae.uniforms=Ve.uniforms;let We=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=Me.uniform),xn(R,Ve),ae.needsLights=mf(R),ae.lightsStateVersion=Le,ae.needsLights&&(We.ambientLightColor.value=K.state.ambient,We.lightProbe.value=K.state.probe,We.directionalLights.value=K.state.directional,We.directionalLightShadows.value=K.state.directionalShadow,We.spotLights.value=K.state.spot,We.spotLightShadows.value=K.state.spotShadow,We.rectAreaLights.value=K.state.rectArea,We.ltc_1.value=K.state.rectAreaLTC1,We.ltc_2.value=K.state.rectAreaLTC2,We.pointLights.value=K.state.point,We.pointLightShadows.value=K.state.pointShadow,We.hemisphereLights.value=K.state.hemi,We.directionalShadowMap.value=K.state.directionalShadowMap,We.directionalShadowMatrix.value=K.state.directionalShadowMatrix,We.spotShadowMap.value=K.state.spotShadowMap,We.spotLightMatrix.value=K.state.spotLightMatrix,We.spotLightMap.value=K.state.spotLightMap,We.pointShadowMap.value=K.state.pointShadowMap,We.pointShadowMatrix.value=K.state.pointShadowMatrix),ae.currentProgram=$e,ae.uniformsList=null,$e}function gt(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=er.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function xn(R,$){let re=pe.get(R);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function ff(R,$,re,ae,K){$.isScene!==!0&&($=xe),Te.resetTextureUnits();let Se=$.fog,Le=ae.isMeshStandardMaterial?$.environment:null,Ve=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ji,Ue=(ae.isMeshStandardMaterial?He:Ze).get(ae.envMap||Le),Ye=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,$e=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),We=!!re.morphAttributes.position,st=!!re.morphAttributes.normal,yt=!!re.morphAttributes.color,At=fi;ae.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(At=_.toneMapping);let Mt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,_t=Mt!==void 0?Mt.length:0,qe=pe.get(ae),St=f.state.lights;if(Q===!0&&(te===!0||R!==S)){let $t=R===S&&ae.id===E;Me.setState(ae,R,$t)}let ft=!1;ae.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==St.state.version||qe.outputColorSpace!==Ve||K.isBatchedMesh&&qe.batching===!1||!K.isBatchedMesh&&qe.batching===!0||K.isBatchedMesh&&qe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&qe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&qe.instancing===!1||!K.isInstancedMesh&&qe.instancing===!0||K.isSkinnedMesh&&qe.skinning===!1||!K.isSkinnedMesh&&qe.skinning===!0||K.isInstancedMesh&&qe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&qe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&qe.instancingMorph===!1&&K.morphTexture!==null||qe.envMap!==Ue||ae.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Me.numPlanes||qe.numIntersection!==Me.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==$e||qe.morphTargets!==We||qe.morphNormals!==st||qe.morphColors!==yt||qe.toneMapping!==At||qe.morphTargetsCount!==_t)&&(ft=!0):(ft=!0,qe.__version=ae.version);let an=qe.currentProgram;ft===!0&&(an=gs(ae,$,K));let xs=!1,ln=!1,fr=!1,Tt=an.getUniforms(),yn=qe.uniforms;if(ee.useProgram(an.program)&&(xs=!0,ln=!0,fr=!0),ae.id!==E&&(E=ae.id,ln=!0),xs||S!==R){ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Tt.setValue(I,"projectionMatrix",R.projectionMatrix),Tt.setValue(I,"viewMatrix",R.matrixWorldInverse);let tn=Tt.map.cameraPosition;tn!==void 0&&tn.setValue(I,_e.setFromMatrixPosition(R.matrixWorld)),q.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,ln=!0,fr=!0)}if(K.isSkinnedMesh){Tt.setOptional(I,K,"bindMatrix"),Tt.setOptional(I,K,"bindMatrixInverse");let $t=K.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Tt.setValue(I,"boneTexture",$t.boneTexture,Te))}K.isBatchedMesh&&(Tt.setOptional(I,K,"batchingTexture"),Tt.setValue(I,"batchingTexture",K._matricesTexture,Te),Tt.setOptional(I,K,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",K._indirectTexture,Te),Tt.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",K._colorsTexture,Te));let _n=re.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&ve.update(K,re,an),(ln||qe.receiveShadow!==K.receiveShadow)&&(qe.receiveShadow=K.receiveShadow,Tt.setValue(I,"receiveShadow",K.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(yn.envMap.value=Ue,yn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&$.environment!==null&&(yn.envMapIntensity.value=$.environmentIntensity),ln&&(Tt.setValue(I,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&pf(yn,fr),Se&&ae.fog===!0&&me.refreshFogUniforms(yn,Se),me.refreshMaterialUniforms(yn,ae,C,Z,f.state.transmissionRenderTarget[R.id]),er.upload(I,gt(qe),yn,Te)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(er.upload(I,gt(qe),yn,Te),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Tt.setValue(I,"center",K.center),Tt.setValue(I,"modelViewMatrix",K.modelViewMatrix),Tt.setValue(I,"normalMatrix",K.normalMatrix),Tt.setValue(I,"modelMatrix",K.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let $t=ae.uniformsGroups;for(let tn=0,Ql=$t.length;tn<Ql;tn++){let Gi=$t[tn];Ke.update(Gi,an),Ke.bind(Gi,an)}}return an}function pf(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function mf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(R,$,re){let ae=pe.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),pe.get(R.texture).__webglTexture=$,pe.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let re=pe.get(R);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0};let gf=I.createFramebuffer();this.setRenderTarget=function(R,$=0,re=0){D=R,w=$,A=re;let ae=!0,K=null,Se=!1,Le=!1;if(R){let Ue=pe.get(R);if(Ue.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(I.FRAMEBUFFER,null),ae=!1;else if(Ue.__webglFramebuffer===void 0)Te.setupRenderTarget(R);else if(Ue.__hasExternalTextures)Te.rebindTextures(R,pe.get(R.texture).__webglTexture,pe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(Ue.__boundDepthTexture!==We){if(We!==null&&pe.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(R)}}let Ye=R.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Le=!0);let $e=pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($e[$])?K=$e[$][re]:K=$e[$],Se=!0):R.samples>0&&Te.useMultisampledRTT(R)===!1?K=pe.get(R).__webglMultisampledFramebuffer:Array.isArray($e)?K=$e[re]:K=$e,z.copy(R.viewport),V.copy(R.scissor),b=R.scissorTest}else z.copy(F).multiplyScalar(C).floor(),V.copy(le).multiplyScalar(C).floor(),b=ie;if(re!==0&&(K=gf),ee.bindFramebuffer(I.FRAMEBUFFER,K)&&ae&&ee.drawBuffers(R,K),ee.viewport(z),ee.scissor(V),ee.setScissorTest(b),Se){let Ue=pe.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ue.__webglTexture,re)}else if(Le){let Ue=$;for(let Ye=0;Ye<R.textures.length;Ye++){let $e=pe.get(R.textures[Ye]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ye,$e.__webglTexture,re,Ue)}}else if(R!==null&&re!==0){let Ue=pe.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ue.__webglTexture,re)}E=-1},this.readRenderTargetPixels=function(R,$,re,ae,K,Se,Le,Ve=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ue=Ue[Le]),Ue){ee.bindFramebuffer(I.FRAMEBUFFER,Ue);try{let Ye=R.textures[Ve],$e=Ye.format,We=Ye.type;if(!q.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ae&&re>=0&&re<=R.height-K&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ve),I.readPixels($,re,ae,K,Ae.convert($e),Ae.convert(We),Se))}finally{let Ye=D!==null?pe.get(D).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,$,re,ae,K,Se,Le,Ve=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ue=Ue[Le]),Ue)if($>=0&&$<=R.width-ae&&re>=0&&re<=R.height-K){ee.bindFramebuffer(I.FRAMEBUFFER,Ue);let Ye=R.textures[Ve],$e=Ye.format,We=Ye.type;if(!q.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.bufferData(I.PIXEL_PACK_BUFFER,Se.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ve),I.readPixels($,re,ae,K,Ae.convert($e),Ae.convert(We),0);let yt=D!==null?pe.get(D).__webglFramebuffer:null;ee.bindFramebuffer(I.FRAMEBUFFER,yt);let At=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Xu(I,At,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Se),I.deleteBuffer(st),I.deleteSync(At),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,re=0){let ae=Math.pow(2,-re),K=Math.floor(R.image.width*ae),Se=Math.floor(R.image.height*ae),Le=$!==null?$.x:0,Ve=$!==null?$.y:0;Te.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,re,0,0,Le,Ve,K,Se),ee.unbindTexture()};let xf=I.createFramebuffer(),yf=I.createFramebuffer();this.copyTextureToTexture=function(R,$,re=null,ae=null,K=0,Se=null){Se===null&&(K!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=K,K=0):Se=0);let Le,Ve,Ue,Ye,$e,We,st,yt,At,Mt=R.isCompressedTexture?R.mipmaps[Se]:R.image;if(re!==null)Le=re.max.x-re.min.x,Ve=re.max.y-re.min.y,Ue=re.isBox3?re.max.z-re.min.z:1,Ye=re.min.x,$e=re.min.y,We=re.isBox3?re.min.z:0;else{let _n=Math.pow(2,-K);Le=Math.floor(Mt.width*_n),Ve=Math.floor(Mt.height*_n),R.isDataArrayTexture?Ue=Mt.depth:R.isData3DTexture?Ue=Math.floor(Mt.depth*_n):Ue=1,Ye=0,$e=0,We=0}ae!==null?(st=ae.x,yt=ae.y,At=ae.z):(st=0,yt=0,At=0);let _t=Ae.convert($.format),qe=Ae.convert($.type),St;$.isData3DTexture?(Te.setTexture3D($,0),St=I.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Te.setTexture2DArray($,0),St=I.TEXTURE_2D_ARRAY):(Te.setTexture2D($,0),St=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);let ft=I.getParameter(I.UNPACK_ROW_LENGTH),an=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xs=I.getParameter(I.UNPACK_SKIP_PIXELS),ln=I.getParameter(I.UNPACK_SKIP_ROWS),fr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ye),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,We);let Tt=R.isDataArrayTexture||R.isData3DTexture,yn=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let _n=pe.get(R),$t=pe.get($),tn=pe.get(_n.__renderTarget),Ql=pe.get($t.__renderTarget);ee.bindFramebuffer(I.READ_FRAMEBUFFER,tn.__webglFramebuffer),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ql.__webglFramebuffer);for(let Gi=0;Gi<Ue;Gi++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.get(R).__webglTexture,K,We+Gi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.get($).__webglTexture,Se,At+Gi)),I.blitFramebuffer(Ye,$e,Le,Ve,st,yt,Le,Ve,I.DEPTH_BUFFER_BIT,I.NEAREST);ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||pe.has(R)){let _n=pe.get(R),$t=pe.get($);ee.bindFramebuffer(I.READ_FRAMEBUFFER,xf),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,yf);for(let tn=0;tn<Ue;tn++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,K,We+tn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,K),yn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$t.__webglTexture,Se,At+tn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$t.__webglTexture,Se),K!==0?I.blitFramebuffer(Ye,$e,Le,Ve,st,yt,Le,Ve,I.COLOR_BUFFER_BIT,I.NEAREST):yn?I.copyTexSubImage3D(St,Se,st,yt,At+tn,Ye,$e,Le,Ve):I.copyTexSubImage2D(St,Se,st,yt,Ye,$e,Le,Ve);ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else yn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(St,Se,st,yt,At,Le,Ve,Ue,_t,qe,Mt.data):$.isCompressedArrayTexture?I.compressedTexSubImage3D(St,Se,st,yt,At,Le,Ve,Ue,_t,Mt.data):I.texSubImage3D(St,Se,st,yt,At,Le,Ve,Ue,_t,qe,Mt):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Se,st,yt,Le,Ve,_t,qe,Mt.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Se,st,yt,Mt.width,Mt.height,_t,Mt.data):I.texSubImage2D(I.TEXTURE_2D,Se,st,yt,Le,Ve,_t,qe,Mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,an),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xs),I.pixelStorei(I.UNPACK_SKIP_ROWS,ln),I.pixelStorei(I.UNPACK_SKIP_IMAGES,fr),Se===0&&$.generateMipmaps&&I.generateMipmap(St),ee.unbindTexture()},this.initRenderTarget=function(R){pe.get(R).__webglFramebuffer===void 0&&Te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Te.setTextureCube(R,0):R.isData3DTexture?Te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Te.setTexture2DArray(R,0):Te.setTexture2D(R,0),ee.unbindTexture()},this.resetState=function(){w=0,A=0,D=null,ee.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var ir={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_y=new os(-1,1,1,-1,0,1),bh=class extends ct{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},vy=new bh,Di=class{constructor(e){this._mesh=new Ge(vy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_y)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var sr=class extends mn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mi.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Di(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var po=class extends mn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Pl=class extends mn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ll=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sr(ir),this.copyPass.material.blending=On,this.clock=new so}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}po!==void 0&&(o instanceof po?n=!0:o instanceof Pl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends mn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ed={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var rr=class i extends mn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,o,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qt(r,o,{type:Sn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new qt(r,o,{type:Sn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Ed;this.highPassUniforms=mi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new fe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mi.clone(ir.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader,blending:ro,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new kt,this._fsQuad=new Di(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};rr.BlurDirectionX=new fe(1,0);rr.BlurDirectionY=new fe(0,1);var mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ul=class extends mn{constructor(){super(),this.uniforms=mi.clone(mo.uniforms),this.material=new eo({name:mo.name,uniforms:this.uniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this._fsQuad=new Di(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Na?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ad={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new fe(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Nl=class extends Qi{constructor(){super();let e=new jt;e.deleteAttribute("uv");let t=new Ct({side:Gt}),n=new Ct,s=new Fn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ge(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ui(e,n,6),a=new Lt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ge(e,or(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ge(e,or(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ge(e,or(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ge(e,or(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ge(e,or(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Ge(e,or(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function or(i){return new to({color:0,emissive:16777215,emissiveIntensity:i})}var go=new N;function wn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;go.copy(e),go[n]=0,go.normalize();let c=.5*o/(o+a),h=1-go.angleTo(i)/l;return Math.sign(go[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ar=class i extends jt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,x=new N,g=.5/o;for(let f=0,v=0;f<u.length;f+=3,v+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/m)){case 0:x.set(1,0,0),p[v+0]=wn(x,c,"z","y",r,n),p[v+1]=1-wn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[v+0]=1-wn(x,c,"z","y",r,n),p[v+1]=1-wn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[v+0]=1-wn(x,c,"x","z",r,e),p[v+1]=wn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[v+0]=1-wn(x,c,"x","z",r,e),p[v+1]=1-wn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[v+0]=1-wn(x,c,"x","y",r,e),p[v+1]=1-wn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[v+0]=wn(x,c,"x","y",r,e),p[v+1]=1-wn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Fl=class{constructor(e){this.scene=e,this.groups=new Map,this.boxGeometry=new jt(1,1,1),this.roundGeometry=new ar(1,1,1,3,.12),this.cylinderGeometry=new Qt(1,1,1,10),this.sphereGeometry=new en(1,10,7),this.torusGeometry=new bn(1,.025,6,32)}add(e,t,n,s,r=[0,0,0],o=null){let a=new lt().compose(new N(...n),new Pt().setFromEuler(new sn(...r)),new N(...s));o&&(o.updateMatrixWorld(!0),a.premultiply(o.matrixWorld));let l=e.uuid+t.uuid;return this.groups.has(l)||this.groups.set(l,{geometry:e,material:t,matrices:[]}),this.groups.get(l).matrices.push(a),a}box(e,t,n,s,r,o,a,l=null,c=[0,0,0]){return this.add(this.boxGeometry,e,[t,n,s],[r,o,a],c,l)}softBox(e,t,n,s,r,o,a,l=null,c=[0,0,0]){return this.add(this.roundGeometry,e,[t,n,s],[r,o,a],c,l)}cylinder(e,t,n,s,r,o,a=null,l=[0,0,0]){return this.add(this.cylinderGeometry,e,[t,n,s],[r,o,r],l,a)}sphere(e,t,n,s,r,o=null,a=[1,1,1]){return this.add(this.sphereGeometry,e,[t,n,s],a.map(l=>l*r),[0,0,0],o)}torus(e,t,n,s,r,o=null,a=[0,0,0]){return this.add(this.torusGeometry,e,[t,n,s],[r,r,r],a,o)}flush(){for(let e of this.groups.values()){let t=new ui(e.geometry,e.material,e.matrices.length);e.matrices.forEach((n,s)=>t.setMatrixAt(s,n)),t.castShadow=!e.material.transparent&&(!e.material.emissive||e.material.emissive.getHex()===0),t.receiveShadow=!0,t.computeBoundingSphere(),this.scene.add(t)}this.groups.clear()}},My=new jt(1,1,1);function Ne(i,e,t,n,s,r,o,a){let l=new Ge(My,e);return l.position.set(t,n,s),l.scale.set(r,o,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function ot(i,e,t,n){return i.updateMatrixWorld(!0),new N(e,t,n).applyMatrix4(i.matrixWorld)}function mt(i,e,t,n,s,r={}){let o=ot(i,e,0,t),a=i.rotation.y,l=Math.abs(Math.cos(a)*n)+Math.abs(Math.sin(a)*s),c=Math.abs(Math.sin(a)*n)+Math.abs(Math.cos(a)*s);return{minX:o.x-l/2,maxX:o.x+l/2,minZ:o.z-c/2,maxZ:o.z+c/2,...r}}function Ol(i,e,t,n=.045){let s=new Ci(t.map(o=>new N(...o))),r=new Ge(new is(s,20,n,5,!1),e);return i.add(r),r}function Cd(i=13){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}function Qn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new di(n);return s.colorSpace=Rt,s.anisotropy=4,s}function by(i){return Qn(512,512,(e,t,n)=>{let s=Cd(i.length*179),r={concrete:"#667171",metal:"#46545b",road:"#33393c",floor:"#333633",plaster:"#8a8275"};e.fillStyle=r[i]||r.metal,e.fillRect(0,0,t,n);for(let o=0;o<19e3;o++){let a=s()>.5?255:0;e.fillStyle=`rgba(${a},${a},${a},${s()*.13})`;let l=s()*t,c=s()*n;e.fillRect(l,c,s()*3+.5,s()*2+.5)}if(e.lineWidth=2,e.strokeStyle="#080e1088",i==="floor")for(let o=0;o<512;o+=42){e.beginPath(),e.moveTo(o,0),e.lineTo(o,512),e.stroke();for(let a=0;a<512;a+=128)e.strokeRect(o,a+o%84,42,128)}else if(i!=="road")for(let o=0;o<512;o+=128){e.strokeRect(0,o,512,128);for(let a=12;a<512;a+=122)e.fillStyle="#121c23",e.beginPath(),e.arc(a,o+10,2,0,7),e.fill()}for(let o=0;o<30;o++){e.strokeStyle="#080c1022",e.beginPath();let a=s()*t,l=s()*n;e.moveTo(a,l),e.lineTo(a+s()*50,l+s()*100),e.stroke()}})}function Sy(i){return Qn(256,512,(e,t,n)=>{let s=Cd(i);e.fillStyle="#202c36",e.fillRect(0,0,t,n);for(let r=8;r<n;r+=32)for(let o=8;o<t;o+=32){e.fillStyle="#0d141a",e.fillRect(o-2,r-2,22,23);let a=s();e.fillStyle=a>.73?"#bdcfc8":a>.55?"#719a9e":a>.42?"#cba47b":"#25333c",e.fillRect(o,r,18,18),e.fillStyle="#18252d88",e.fillRect(o+8,r,1,18),e.fillRect(o,r+8,18,1)}for(let r=0;r<n;r+=128)e.fillStyle="#080f16",e.fillRect(0,r,t,5)})}function Rd(){let i={};for(let s of["concrete","metal","road","floor","plaster"])i[s]=by(s);for(let[s,r]of Object.entries(i)){r.wrapS=r.wrapT=Ki;let o={road:70,floor:5,concrete:4,metal:2,plaster:3}[s];r.repeat.set(o,o)}let e=(s,r,o=.15,a=.7)=>new Ct({color:s,map:r,metalness:o,roughness:a}),t={concrete:e("#8a9693",i.concrete),tan:e("#baad94",i.plaster),red:e("#874e49",i.plaster),steel:e("#52626a",i.metal,.8,.35),dark:e("#172126",i.metal,.65,.43),road:e("#969fa6",i.road,.25,.3),floor:e("#a5a19b",i.floor,.4,.34),sidewalk:e("#8e9291",i.concrete,.05,.9),brass:e("#b78a48",i.metal,.8,.3),black:e("#080e13",null,.5,.4),rubber:e("#171a1d",null,0,.92),skin:e("#b1836e",null,.02,.62),jacket:e("#334857",null,.02,.85),pants:e("#19252d",null,.05,.8),chrome:e("#8c9c9d",i.metal,.87,.25)};t.ceramic=e("#bdcec8",null,.24,.4),t.pinkPaint=e("#e99ec1",null,.18,.5),t.facadeShell=e("#526578",null,.12,.82),t.wood=e("#765a49",null,.05,.8),t.glass=new ss({color:"#3d8285",metalness:.8,roughness:.18,transparent:!1,opacity:1,depthWrite:!0}),t.steel.color.set("#b0c1c6"),t.dark.color.set("#596b75"),t.jacket.color.set("#486073"),t.chrome.color.set("#c6d5d2"),t.concrete.color.set("#c0cbc5");for(let s=0;s<3;s++){let r=Sy(41+s*72);r.wrapS=r.wrapT=Ki,r.repeat.set(1.5,3),t["facade"+s]=new Ct({map:r,emissiveMap:r,emissive:"#aec5c6",emissiveIntensity:.42,roughness:.7,metalness:.4})}let n=(s,r=2)=>new Ct({color:s,emissive:s,emissiveIntensity:r,toneMapped:!1});return t.cyan=n("#5adeeb"),t.amber=n("#ffc77d"),t.white=n("#c7e5df",2.5),t.pink=n("#f252aa"),t.blue=n("#538fff"),t.dimcyan=n("#508787",.3),t.redLight=n("#ff5144"),t.hazard=new Ct({map:Qn(256,64,s=>{s.fillStyle="#d3a94c",s.fillRect(0,0,256,64),s.fillStyle="#202a29";for(let r=-64;r<300;r+=64)s.beginPath(),s.moveTo(r,0),s.lineTo(r+30,0),s.lineTo(r+94,64),s.lineTo(r+64,64),s.fill()}),roughness:.7}),t}function Id(i,{subtitle:e="",color:t="#ace9e5",background:n="#111c25",size:s=1024}={}){return Qn(s,s/4,(r,o,a)=>{r.fillStyle=n,r.fillRect(0,0,o,a),r.strokeStyle=t+"88",r.lineWidth=3,r.strokeRect(12,12,o-24,a-24),r.fillStyle=t,r.textAlign="center",r.font=`600 ${Math.min(110,1400/Math.max(1,i.length))}px Arial`,r.fillText(i,o/2,e?a*.5:a*.65),e&&(r.font="22px monospace",r.fillText(e,o/2,a*.78)),r.fillStyle="#00000018";for(let l=0;l<a;l+=4)r.fillRect(0,l,o,1)})}function Pd(i=1){return Qn(512,1024,(e,t,n)=>{let s=e.createLinearGradient(0,0,t,n);s.addColorStop(0,"#173f58"),s.addColorStop(.5,"#392d5c"),s.addColorStop(1,"#bc4b69"),e.fillStyle=s,e.fillRect(0,0,t,n),e.strokeStyle="#aaf8ff44";for(let o=0;o<18;o++)e.beginPath(),e.moveTo(o*42,0),e.lineTo(o*42-330,n),e.stroke();e.fillStyle="#d2b5a4",e.beginPath(),e.ellipse(278,265,78,105,-.15,0,7),e.fill(),e.fillStyle="#151e32",e.beginPath(),e.moveTo(193,280),e.bezierCurveTo(180,100,362,96,369,256),e.lineTo(335,306),e.lineTo(310,184),e.lineTo(225,195),e.fill();let r=e.createLinearGradient(120,380,410,730);r.addColorStop(0,"#ae75ce"),r.addColorStop(.5,"#3f4169"),r.addColorStop(1,"#ed884b"),e.fillStyle=r,e.beginPath(),e.moveTo(235,353),e.lineTo(307,351),e.lineTo(388,460),e.lineTo(416,780),e.lineTo(125,780),e.lineTo(170,455),e.fill(),e.strokeStyle="#e2bfb2",e.lineWidth=31,e.beginPath(),e.moveTo(181,447),e.lineTo(124,655),e.lineTo(253,581),e.stroke(),e.strokeStyle="#57d7da",e.lineWidth=6,e.strokeRect(225,527,108,82),e.fillStyle="#d7feff",e.font="bold 61px Arial",e.fillText(i%2?"AFTER":"NEURAL",35,90),e.fillText(i%2?"HOURS":"FORM",35,151),e.font="18px monospace",e.fillText("THE FUTURE FITS YOU.",35,870),e.font="bold 52px Arial",e.fillText("N / 2089",35,946),e.fillStyle="#e8b585",e.fillRect(35,978,430,6)})}var An={minX:-51,maxX:243,minZ:-153,maxZ:135},Ld={left:0,right:192,top:-106,bottom:86,radius:14,width:22},En=164,kn=Math.PI*Ld.radius/2,je=4*(En+kn);function Ht(i,e=0){let t=(i%je+je)%je,n=[[En,s=>({x:0,z:72-s,tx:0,tz:-1})],[kn,s=>zl(14,-92,Math.PI+s/14)],[En,s=>({x:14+s,z:-106,tx:1,tz:0})],[kn,s=>zl(178,-92,1.5*Math.PI+s/14)],[En,s=>({x:192,z:-92+s,tx:0,tz:1})],[kn,s=>zl(178,72,s/14)],[En,s=>({x:178-s,z:86,tx:-1,tz:0})],[kn,s=>zl(14,72,.5*Math.PI+s/14)]];for(let[s,r]of n){if(t<=s){let o=r(t);return{...o,x:o.x-o.tz*e,z:o.z+o.tx*e}}t-=s}return Ht(0,e)}function zl(i,e,t){return{x:i+14*Math.cos(t),z:e+14*Math.sin(t),tx:-Math.sin(t),tz:Math.cos(t)}}function Bl(i,e){let t=(r,o,a)=>Math.max(o,Math.min(a,r)),n=[];n.push(72-t(e,-92,72),En+kn+t(i-14,0,164),2*(En+kn)+t(e+92,0,164),3*(En+kn)+t(178-i,0,164));for(let[r,o,a,l]of[[14,-92,Math.PI,En],[178,-92,1.5*Math.PI,2*En+kn],[178,72,0,3*En+2*kn],[14,72,.5*Math.PI,4*En+3*kn]]){let c=Math.atan2(e-o,i-r),h=a,u=1/0;for(let d of[c,c+Math.PI*2,c-Math.PI*2]){let p=t(d,a,a+Math.PI/2),m=Math.hypot(r+14*Math.cos(p)-i,o+14*Math.sin(p)-e);m<u&&(h=p,u=m)}n.push(l+(h-a)*14)}let s={distance:1/0,s:0};for(let r of n){let o=Ht(r),a=Math.hypot(o.x-i,o.z-e);a<s.distance&&(s={...o,distance:a,s:r})}return s}function Dd(i,e,t=0){return Bl(i,e).distance<Ld.width/2+t}function Ud(i,e=0){let t=(i.size||22)/2+e;return{minX:i.x-t,maxX:i.x+t,minZ:i.z-t,maxZ:i.z+t}}var Nd=[{id:"aegis",name:"Aegis",x:27,z:5,angle:-Math.PI/2,color:"#ffbf7a",size:24},{id:"sentinel",name:"Sentinel",x:-27,z:-8,angle:Math.PI/2,color:"#6de0d6",size:24},{id:"vector",name:"Vector",x:27,z:-33,angle:-Math.PI/2,color:"#c0a5ff",size:24},{id:"bank",name:"Central Bank",x:27,z:-72,angle:-Math.PI/2,color:"#e7c792",size:24}];var ht=new Qt(1,1,1,14),vt=new en(1,16,12),Fd=new ns([new fe(.155,0),new fe(.178,.04),new fe(.181,.15),new fe(.211,.32),new fe(.22,.4),new fe(.18,.46),new fe(.115,.49)],20),Ty=new ar(1,1,1,3,.16),wy=new bn(1,.12,6,24);function Fe(i,e,t,n,s,r,o,a,l){let c=new Ge(e,t);return c.position.set(n,s,r),c.scale.set(o,a,l),c.castShadow=!0,i.add(c),c}function De(i,e,t,n,s,r,o,a){return Fe(i,Ty,e,t,n,s,r,o,a)}function ut(i,e,t,n){let s=new Qe;return s.position.set(e,t,n),i.add(s),s}function Ui(i,e,t,n,s,r){return Fe(i,wy,e,t,n,s,r,r,r)}function Vn(i,e,t,n,s,r=.06){Fe(i,ht,e.black,t,n,s,r,.035,r).rotation.x=Math.PI/2,Ui(i,e.chrome,t,n,s-.025,r),Fe(i,vt,e.cyan,t,n,s-.038,r*.6,r*.6,.022)}function Ni(i,{robot:e=!1,jacket:t=null,skin:n=null,hair:s=null,trousers:r=null,style:o=0,scale:a=1,variant:l=0}={}){if(e)return Sh(i,l);i={...i,skin:n||i.skin,black:s||i.black,pants:r||i.pants};let c=new Qe,h=ut(c,0,0,0),u=t||i.jacket;Fe(h,Fd,u,0,1.01,0,1,1,.68),Fe(h,vt,u,0,1.45,0,.235,.12,.145),Fe(h,vt,i.pants,0,1.01,0,.2,.12,.145),Fe(h,ht,i.skin,0,1.57,0,.06,.14,.06),De(h,i.black,0,1.5,.005,.22,.06,.19),De(h,i.brass,.12,1.39,-.145,.035,.02,.008);let d=ut(h,0,1.73,0);Fe(d,vt,i.skin,0,0,0,.127,.177,.125),Fe(d,vt,i.black,0,.07,.025,.132,.125,.119),Fe(d,vt,i.skin,0,-.016,-.122,.027,.035,.028);for(let g of[-.05,.05])Fe(d,vt,i.black,g,.027,-.116,.016,.008,.009);for(let g of[-.126,.126])Fe(d,vt,i.skin,g,-.006,0,.022,.038,.024);o===1&&Fe(h,Fd,u,0,.8,.01,1.06,.7,.75),o===2&&(De(h,i.brass,-.17,1.35,-.15,.025,.25,.02),De(h,i.brass,.17,1.35,-.15,.025,.25,.02));let p=[],m=[];for(let g of[-1,1]){let f=ut(h,g*.255,1.43,0);Fe(f,vt,u,0,-.035,0,.09,.105,.09),Fe(f,ht,u,0,-.18,0,.073,.29,.073);let v=ut(f,0,-.33,0);Fe(v,vt,u,0,0,0,.072,.072,.072),Fe(v,ht,u,0,-.13,0,.059,.25,.059),Fe(v,vt,i.skin,0,-.29,0,.052,.083,.045);let y=ut(v,0,-.29,0);f.traverse(w=>{w.userData.firstPersonArm=!0}),p.push({pivot:f,elbow:v,hand:y});let _=ut(h,g*.108,.99,0);Fe(_,ht,i.pants,0,-.2,0,.089,.39,.09);let M=ut(_,0,-.41,0);Fe(M,vt,i.pants,0,0,0,.085,.085,.085),Fe(M,ht,i.pants,0,-.2,0,.07,.39,.075),De(M,i.rubber,0,-.505,-.038,.16,.145,.27),m.push({pivot:_,knee:M})}c.scale.setScalar(a);function x(g,f=0,v=!1,y={}){let _=Math.min(1,f/3.6),M=g*(f>4?12:8),w=y.fall||0;h.position.y=w*.24+(v?-.2:Math.abs(Math.sin(M))*_*.025)*(1-w),h.rotation.x=-w*Math.PI/2,m.forEach((A,D)=>{A.pivot.rotation.x=v?1.4:y.airborne?.35+D*.24:Math.sin(M+D*Math.PI)*.55*_,A.knee.rotation.x=v?-1.4:y.airborne?-.65:-Math.max(0,Math.sin(M+D*Math.PI))*.7*_}),p.forEach((A,D)=>{A.pivot.rotation.y=0,A.elbow.rotation.y=A.elbow.rotation.z=0,A.pivot.rotation.x=v?1.12:-Math.sin(M+D*Math.PI)*.45*_,A.pivot.rotation.z=(D?-.08:.08)*(1+w*7+(y.airborne?3:0)),A.elbow.rotation.x=v?.43:.12+w*.5}),y.weapon&&y.weapon!==3&&p.forEach((A,D)=>{A.pivot.rotation.x=y.reload?.7:1.35,A.elbow.rotation.x=D?.3:.9,A.pivot.rotation.z=D?-.05:-.25}),y.bagging?(p.forEach((A,D)=>{A.pivot.rotation.x=.9+Math.sin(g*5+D*Math.PI)*.45,A.elbow.rotation.x=.6}),d.rotation.x=.2):d.rotation.x=0,y.wave&&(p[0].pivot.rotation.z=2,p[0].elbow.rotation.x=1+Math.sin(g*5)*.3),d.rotation.y=Math.sin(g*.6)*.025,y.dance?(h.rotation.z=Math.sin(g*4)*.13,h.position.y+=Math.abs(Math.sin(g*5))*.08,p.forEach((A,D)=>{A.pivot.rotation.x=.7+Math.sin(g*4+D)*.8,A.pivot.rotation.z=(D?-1:1)*(.6+Math.sin(g*3)*.35)}),m.forEach((A,D)=>A.pivot.rotation.x=Math.sin(g*4+D*Math.PI)*.3)):h.rotation.z=0,y.punch?(p[1].pivot.rotation.x=1.7*Math.sin(y.punch*Math.PI),p[1].elbow.rotation.x=.1,h.rotation.y=-Math.sin(y.punch*Math.PI)*.23):h.rotation.y=0}return{root:c,animate:x,head:d,body:h,arms:p,legs:m,model:"human"}}function Sh(i,e=0){let t=new Qe,n=ut(t,0,0,0),s=[i.cyan,i.amber,i.pink,i.blue][e%4],r=i.ceramic||i.chrome;Fe(n,ht,i.black,0,1.22,0,.13,.49,.1);for(let u of[-1,1]){De(n,r,u*.12,1.31,0,.2,.39,.23).rotation.z=-u*.12;for(let d=0;d<4;d++)De(n,i.brass,u*.12,1.08+d*.07,.135,.16,.022,.035);De(n,s,u*.12,1.38,-.125,.08,.02,.015)}Ui(n,s,0,1.23,-.14,.073),De(n,i.steel,0,1,0,.32,.12,.25),Fe(n,ht,i.chrome,0,1.57,0,.048,.2,.048);let o=ut(n,0,1.77,-.015);e%2===0?(De(o,r,0,0,0,.34,.26,.25),De(o,i.black,0,-.01,-.136,.29,.16,.035)):(Fe(o,vt,i.steel,0,0,0,.18,.17,.14),De(o,i.black,0,-.015,-.13,.29,.12,.06)),Vn(o,{...i,cyan:s},-.085,.015,-.16,.045),Vn(o,i,.07,.015,-.16,.061);for(let u=0;u<4;u++)De(o,i.brass,0,-.09+u*.055,.14,.22,.016,.045);Fe(o,ht,i.chrome,.19,.14,.045,.014,.24,.014),Fe(o,vt,s,.19,.27,.045,.025,.025,.025),De(o,i.chrome,0,-.14,-.055,.16,.045,.16);let a=[],l=[],c=[];for(let u of[-1,1]){let d=ut(n,u*.27,1.43,0);Fe(d,vt,i.black,0,0,0,.095,.095,.095),De(d,i.steel,u*.022,-.055,0,.16,.14,.19);for(let f of[-.04,.04])Fe(d,ht,i.chrome,f,-.19,0,.026,.28,.026);let p=ut(d,0,-.34,0);Fe(p,ht,i.brass,0,0,0,.071,.14,.071).rotation.z=Math.PI/2,De(p,r,0,-.16,0,.12,.27,.105),De(p,s,0,-.15,-.057,.036,.13,.012);let m=ut(p,0,-.32,0);De(m,i.dark,0,-.025,-.015,.125,.09,.085);for(let f=0;f<4;f++){let v=ut(m,-.046+f*.03,-.06,-.014);De(v,i.chrome,0,-.032,0,.021,.065,.024),De(v,i.brass,0,-.071,-.009,.019,.03,.021),c.push(v)}a.push({pivot:d,elbow:p,hand:m});let x=ut(n,u*.11,.99,0);Fe(x,vt,i.black,0,0,0,.08,.08,.08),De(x,i.steel,0,-.21,0,.15,.34,.16);let g=ut(x,0,-.43,0);Fe(g,vt,i.brass,0,0,0,.085,.085,.085);for(let f of[-.04,.04])Fe(g,ht,i.chrome,f,-.29,0,.026,.51,.026);De(g,i.dark,0,-.64,-.055,.18,.13,.3),l.push({pivot:x,knee:g})}function h(u,d=0,p=!0){n.position.y=p?-.2:.15,l.forEach((m,x)=>{m.pivot.rotation.x=p?1.4:Math.sin(u*5+x*Math.PI)*.35,m.knee.rotation.x=p?-1.4:-.1}),a.forEach((m,x)=>{m.pivot.rotation.x=p?1.25+Math.sin(u*5+x)*.018:0,m.pivot.rotation.z=x?-.05:.05,m.elbow.rotation.x=p?.3+Math.sin(u*7+x)*.025:0}),c.forEach((m,x)=>m.rotation.x=Math.sin(u*12+x*1.7)*.22),o.rotation.y=Math.sin(u*.4+e)*.16,o.rotation.x=p?.1:0}return h(0),{root:t,animate:h,head:o,body:n,arms:a,legs:l,fingers:c,model:"analyst-"+e}}function ei(i,e="hover"){let t=new Qe,n=ut(t,0,0,0),s=[],r=[],o;if(e==="hover"){De(n,i.tan,0,1.05,0,.95,.56,.72),De(n,i.black,0,1.1,-.37,.75,.27,.04),Vn(n,i,-.24,1.12,-.4,.08),De(n,i.amber,.16,1.1,-.4,.29,.08,.025);for(let l of[-.59,.59])for(let c of[-.29,.29]){let h=ut(n,l,.95,c),u=Ui(h,i.steel,0,0,0,.17);u.rotation.x=Math.PI/2,Fe(h,ht,i.cyan,0,-.025,0,.115,.045,.115);let d=De(h,i.black,0,.035,0,.29,.025,.045);r.push(d)}for(let l of[-.22,.22])Fe(n,ht,i.chrome,l,.62,0,.035,.28,.035),De(n,i.steel,l,.47,-.08,.1,.1,.25);for(let l=0;l<3;l++)De(n,i.dark,0,1.35,-.2+l*.2,.7,.025,.08);o=l=>{n.position.y=Math.sin(l*2.4)*.09,n.rotation.z=Math.sin(l*1.6)*.045,r.forEach(c=>c.rotation.y=l*18)}}else if(e==="heavy"){De(n,i.dark,0,1.97,0,1.12,.84,.6),De(n,i.tan,-.3,2.05,-.27,.42,.6,.18),Ui(n,i.amber,.22,2.02,-.34,.19),Fe(n,ht,i.black,.22,2.02,-.32,.14,.08,.14).rotation.x=Math.PI/2,De(n,i.steel,0,2.61,0,.48,.35,.42),De(n,i.black,0,2.61,-.23,.4,.18,.04);for(let l of[-.1,0,.1])Vn(n,{...i,cyan:i.amber},l,2.62,-.25,.032);for(let l of[-1,1]){De(n,i.brass,l*.71,2.18,0,.38,.4,.6);let c=ut(n,l*.74,2.05,0);Fe(c,ht,i.chrome,0,-.24,0,.09,.45,.09),De(c,i.steel,0,-.61,0,.3,.4,.35),De(c,i.dark,0,-.89,-.035,.35,.22,.39),s.push(c);let h=ut(n,l*.33,1.58,0);De(h,i.steel,0,-.34,0,.37,.58,.4),Fe(h,ht,i.brass,0,-.65,0,.19,.39,.19).rotation.z=Math.PI/2;let u=ut(h,0,-.69,0);De(u,i.tan,0,-.32,0,.32,.55,.34),De(u,i.dark,0,-.76,-.12,.47,.23,.65),s.push(h);for(let d of[-.13,.13])Fe(u,ht,i.chrome,l*.18,-.28,d,.025,.5,.025)}for(let l=0;l<4;l++)De(n,i.brass,-.32+l*.21,2,.37,.055,.7,.12);for(let l of[-1,1])for(let c=0;c<3;c++)De(n,i.amber,l*.72,2.2+c*.045,-.31,.23,.018,.015);for(let l=0;l<5;l++)De(n,i.chrome,-.3,1.91+l*.07,-.37,.25,.021,.018);o=(l,c)=>{n.position.y=Math.abs(Math.sin(l*2.4))*.025,s.forEach((h,u)=>h.rotation.x=Math.sin(l*2.4+(u<2?0:Math.PI))*(u%2?.19:.12)*Math.min(1,c))}}else if(e==="surveyor"){Fe(n,ht,i.brass,0,1.95,0,.075,.85,.075),De(n,i.steel,0,2.18,0,.3,.38,.24);let l=ut(n,0,2.75,0);De(l,i.dark,0,0,0,.53,.18,.25),Vn(l,i,-.19,0,-.14,.078),Vn(l,{...i,cyan:i.pink},.19,0,-.14,.078);for(let c of[-.25,.25])Fe(l,ht,i.chrome,c,.27,.02,.011,.46,.011),Fe(l,vt,i.pink,c,.52,.02,.023,.023,.023);for(let c of[-1,1]){let h=ut(n,c*.12,1.68,0);Fe(h,ht,i.chrome,0,-.37,0,.038,.72,.038),Fe(h,vt,i.brass,0,-.76,0,.07,.07,.07),Fe(h,ht,i.steel,0,-1.14,.04,.046,.72,.046),De(h,i.dark,0,-1.61,-.07,.2,.12,.36),s.push(h);let u=ut(n,c*.22,2.27,0);Fe(u,ht,i.chrome,0,-.44,0,.024,.83,.024),Fe(u,vt,i.brass,0,-.88,0,.05,.05,.05),Fe(u,ht,i.steel,0,-1.1,-.04,.025,.42,.025),s.push(u)}Ui(n,i.cyan,0,2.18,-.14,.07),o=(c,h)=>{s.forEach((u,d)=>u.rotation.x=Math.sin(c*3.2+(d<2?0:Math.PI))*(d%2?.1:.19)*Math.min(1,h)),l.rotation.y=Math.sin(c*.8)*.6}}else if(e==="disc"){let l=ut(n,0,.47,0);Fe(l,ht,i.rubber,0,0,0,.46,.24,.46).rotation.z=Math.PI/2;for(let c of[-1,1]){let h=Ui(l,i.blue,c*.135,0,0,.36);h.rotation.y=Math.PI/2;for(let u=0;u<8;u++){let d=u*Math.PI/4;De(l,i.chrome,c*.15,Math.cos(d)*.27,Math.sin(d)*.27,.035,.06,.09).rotation.x=-d}}De(n,i.steel,0,.54,-.34,.25,.29,.2),Vn(n,i,0,.58,-.46,.075),Fe(n,ht,i.chrome,0,.92,.03,.016,.32,.016),Fe(n,vt,i.amber,0,1.1,.03,.045,.045,.045),o=(c,h)=>{l.rotation.x=-c*h/.46,n.rotation.z=Math.sin(c*2)*.035}}else if(e==="petal"){let l=i.pinkPaint||i.tan;Fe(n,vt,l,0,.84,0,.25,.28,.18),De(n,i.ceramic||i.chrome,0,.68,-.025,.32,.13,.25);let c=ut(n,0,1.23,0);Fe(c,vt,l,0,0,0,.25,.22,.21),De(c,i.black,0,-.01,-.19,.34,.19,.045);for(let h of[-1,1]){Vn(c,i,h*.085,.025,-.225,.042),Fe(c,vt,i.pink,h*.145,-.06,-.23,.035,.018,.01),Fe(c,vt,l,h*.25,.12,.01,.1,.13,.08);let u=ut(n,h*.28,.95,0);Fe(u,ht,i.ceramic||i.chrome,0,-.14,0,.045,.27,.045),Fe(u,vt,l,0,-.3,0,.07,.07,.065),s.push(u);let d=ut(n,h*.11,.65,0);Fe(d,ht,i.chrome,0,-.24,0,.045,.45,.045),De(d,l,0,-.55,-.055,.15,.15,.25),s.push(d)}De(n,i.pink,0,.88,-.18,.07,.07,.018).rotation.z=Math.PI/4,o=(h,u)=>{s.forEach((d,p)=>d.rotation.x=Math.sin(h*5+(p<2?0:Math.PI))*.23*Math.min(1,u)),c.rotation.z=Math.sin(h*.8)*.06}}else if(e==="orb"){Fe(n,vt,i.ceramic||i.chrome,0,1.35,0,.4,.4,.4),Vn(n,i,0,1.35,-.39,.12);let l=Ui(n,i.amber,0,1.35,0,.65);l.rotation.x=Math.PI/2,r.push(l);for(let c of[-.35,.35])Fe(n,ht,i.chrome,c,.9,0,.025,.5,.025);o=c=>{n.position.y=Math.sin(c*2)*.13,r[0].rotation.z=c*.5}}else if(e==="crab"){De(n,i.steel,0,.54,0,.68,.3,.85),De(n,i.amber,0,.56,-.45,.35,.08,.03);for(let l of[-1,1])for(let c=0;c<3;c++){let h=ut(n,l*.31,.5,-.3+c*.3);Fe(h,ht,i.brass,l*.15,-.11,0,.025,.39,.025).rotation.z=-l*.8,Fe(h,ht,i.chrome,l*.29,-.32,0,.025,.3,.025),s.push(h)}o=l=>s.forEach((c,h)=>c.rotation.y=Math.sin(l*7+h)*.25)}else if(e==="hound"){De(n,i.tan,0,.85,0,.5,.4,.9);let l=ut(n,0,1.05,-.52);De(l,i.dark,0,0,0,.36,.27,.35),Vn(l,i,-.09,.03,-.19,.04),Vn(l,i,.09,.03,-.19,.04);for(let c of[-.24,.24])for(let h of[-.33,.33]){let u=ut(n,c,.75,h);Fe(u,ht,i.chrome,0,-.28,0,.035,.52,.035),De(u,i.dark,0,-.67,-.04,.13,.13,.21),s.push(u)}Fe(n,ht,i.amber,0,1.02,.57,.025,.4,.025).rotation.x=.7,o=c=>{s.forEach((h,u)=>h.rotation.x=Math.sin(c*5+u*Math.PI*.7)*.3),l.rotation.y=Math.sin(c)*.25}}else throw new Error("Unknown street robot: "+e);let a=o;return o=(l,c,h=!1,u={})=>{n.position.y=0,a(l,c),u.dance?(n.rotation.y=Math.sin(l*2)*.2,n.position.y+=Math.abs(Math.sin(l*4))*.05,s.forEach((d,p)=>d.rotation.z=Math.sin(l*3+p)*.25)):n.rotation.y=0,u.bagging&&s.forEach((d,p)=>d.rotation.x=.6+Math.sin(l*5+p)*.4)},o(0,0),{root:t,body:n,animate:o,model:e}}function Fi(i,e){let t=new Map;for(let s of e)s.root.traverse(r=>{if(!r.isMesh)return;let o=r.material,a=[r.geometry.uuid,o.map?.uuid,o.metalness,o.roughness,o.emissive?.getHex(),o.emissiveIntensity,o.transparent,o.opacity,o.toneMapped].join("/");t.has(a)||t.set(a,{source:r,objects:[]}),t.get(a).objects.push({mesh:r,actor:s}),r.visible=!1});let n=new lt().makeScale(0,0,0);for(let s of t.values()){let r=s.source.material.clone();r.color.set("#ffffff"),s.mesh=new ui(s.source.geometry,r,s.objects.length),s.mesh.instanceMatrix.setUsage(jc),s.mesh.frustumCulled=!1,s.mesh.castShadow=!r.emissive?.getHex(),s.mesh.receiveShadow=!0,s.objects.forEach(({mesh:o},a)=>s.mesh.setColorAt(a,o.material.color)),i.add(s.mesh)}return{refreshColors(){for(let s of t.values())s.objects.forEach(({mesh:r},o)=>s.mesh.setColorAt(o,r.material.color)),s.mesh.instanceColor.needsUpdate=!0},sync(){e.forEach(s=>s.root.updateWorldMatrix(!0,!0));for(let s of t.values())s.objects.forEach(({mesh:r,actor:o},a)=>s.mesh.setMatrixAt(a,o.root.visible&&(!o.firstPerson||r.userData.firstPersonArm)?r.matrixWorld:n)),s.mesh.instanceMatrix.needsUpdate=!0}}}function Th(i,e="#477d91",t="sedan"){i={...i,glass:i.glass.clone()},i.glass.transparent=!0,i.glass.opacity=.22,i.glass.depthWrite=!1;let n=new Qe,s=new ss({color:e,metalness:.25,roughness:.3,clearcoat:.8,clearcoatRoughness:.18}),r=[],o=[],a=[],l=t==="hyper",c=l||t==="sports",h=t==="bus",u=t==="truck",d=h?8.8:u?5.5:c?4.8:4.25,p=h?2.5:2,m=h?3:u?2:c?1.2:1.51;if(De(n,i.black,0,.34,0,p,.2,d-.15),l){let g=[[-.83,.37,-2.4],[.83,.37,-2.4],[-1,.36,2.4],[1,.36,2.4],[-.78,.52,-2.4],[.78,.52,-2.4],[-.98,.78,1.65],[.98,.78,1.65],[-.9,.65,2.4],[.9,.65,2.4]],f=[0,1,5,0,5,4,4,5,7,4,7,6,6,7,9,6,9,8,0,4,6,0,6,2,2,6,8,1,3,7,1,7,5,3,9,7,2,8,9,2,9,3,0,2,3,0,3,1],v=new ct;v.setAttribute("position",new Je(f.reduce((_,M,w)=>w%3?_:_.concat(g[f[w]],g[f[w+2]],g[f[w+1]]),[]),3)),v.computeVertexNormals();let y=new Ge(v,s);y.name="faceted-hyper-body",y.castShadow=!0,n.add(y),Ne(n,i.black,0,.34,-2.37,1.95,.07,.3);for(let _ of[-1,1]){Ne(n,i.black,_*.99,.34,.15,.12,.08,3.8);let M=Ne(n,i.black,_*.96,.66,.85,.06,.24,.65);M.rotation.x=-.4}}else De(n,s,0,c?.5:.65,0,p,c?.4:.65,d);if(h){De(n,s,0,2.95,0,2.5,.16,8.6);for(let g of[-1,1])for(let f=-3.5;f<=3.5;f+=1.4)De(n,s,g*1.2,1.9,f,.1,2,.1),Ne(n,i.glass,g*1.22,2,f+.6,.025,1.4,1.1);Ne(n,i.glass,0,2,-4.3,2.3,1.6,.05);for(let g=0;g<6;g++){let f=ei(i,["petal","surveyor","hover"][g%3]);f.root.position.set(g%2?.65:-.65,.8,-1.8+Math.floor(g/2)*1.7),f.root.scale.setScalar(.6),n.add(f.root),a.push(f),De(n,i.rubber,f.root.position.x,.85,f.root.position.z,.65,.2,.8)}for(let g of[-3.1,2.4]){let f=ut(n,1.27,1.7,g);Ne(f,s,0,0,0,.08,2.3,1.15),Ne(f,i.glass,.05,.35,0,.025,1.1,1),r.push(f)}}else if(u){De(n,s,0,1.9,-1.2,1.9,.15,2),Ne(n,i.glass,0,1.5,-2.16,1.7,.6,.06),De(n,i.black,0,.95,1.4,1.75,.08,2.3);for(let g of[-.94,.94])De(n,s,g,1.15,1.4,.13,.7,2.4);De(n,s,0,1.15,2.6,1.9,.7,.12);for(let g of[-1,1]){let f=ut(n,g*.94,1,-2.1);De(f,s,0,0,.8,.09,.7,1.6),Ne(f,i.glass,0,.55,.8,.04,.5,1.5),r.push(f)}}else{(l?Ne:De)(n,s,0,m-.06,.15,l?1.4:1.68,.09,c?1.65:2.5);let g=Ne(n,i.glass,0,m-.28,-.85,1.52,.55,.055);g.rotation.x=c?-.72:0,Ne(n,i.glass,0,m-.26,1,1.5,.4,.05);for(let f of[-1,1]){let v=ut(n,f*.93,.7,-.85);if((l?Ne:De)(v,s,0,0,.78,.09,.4,1.6),l){let y=[[0,.12,0],[-f*.23,.44,.18],[-f*.23,.44,1.65],[0,.12,1.9]],_=new ct;_.setAttribute("position",new Je([0,1,2,0,2,3].flatMap(w=>y[w]),3)),_.computeVertexNormals();let M=i.glass.clone();M.side=rn,v.add(new Ge(_,M))}else Ne(v,i.glass,0,.28,.75,.04,.32,1.5);r.push(v),De(n,i.black,f*.94,.65,1.2,.08,.25,.65)}if(c){for(let f of[-.7,.7]){De(n,i.black,f,.98,1.85,.1,.4,.14);for(let v of[-.6,.6]){let y=Ne(n,i.white,f,.57,-2.42,.33,.035,.045);y.rotation.z=v}}De(n,l?i.black:s,0,1.16,1.95,2.15,.1,.5);for(let f=-.8;f<=.8;f+=.4)De(n,i.black,f,.35,2.35,.055,.24,.45)}}for(let g of[-p*.35,p*.35])Ne(n,i.white,g,c?.57:.8,-d/2-.025,.38,.07,.04),Ne(n,i.redLight,g,.7,d/2+.025,.4,.08,.04);if(l)for(let g of[-1,1]){for(let f of[-1.5,1.5]){let v=new Ge(new bn(.47,.055,4,12,Math.PI),s);v.position.set(g*.99,.36,f),v.rotation.y=Math.PI/2,n.add(v)}for(let[f,v]of[[[g*.94,.77,-.97],[g*.7,1.14,-.67]],[[g*.94,.77,1.08],[g*.7,1.14,.94]]]){let y=new N(...f),_=new N(...v),M=_.clone().sub(y);Ne(n,s,...y.clone().add(_).multiplyScalar(.5).toArray(),.065,M.length(),.065).quaternion.setFromUnitVectors(new N(0,1,0),M.normalize())}}let x=h?3.1:u?1.8:1.5;for(let g of[-p/2,p/2])for(let f of[-x,x]){let v=ut(n,g,h?.5:.36,f),y=h?.5:.36;Fe(v,ht,i.rubber,0,0,0,y,.22,y).rotation.z=Math.PI/2;let _=Ui(v,i.chrome,Math.sign(g)*.12,0,0,y*.65);_.rotation.y=Math.PI/2;for(let M=0;M<5;M++){let w=Ne(v,i.chrome,Math.sign(g)*.13,0,0,.02,y*1.2,.035);w.rotation.x=M*Math.PI/5}o.push(v)}if(!h){let g=ei(i,"petal");g.root.position.set(.4,c?.4:.57,.2),g.root.scale.setScalar(c?.38:.5),n.add(g.root),a.push(g)}return Ne(n,i.cyan,0,.27,0,p*.7,.035,d*.75),{root:n,doors:r,wheels:o,paint:s,passengers:a,kind:t,passengerScale:h?.6:c?.38:.5,halfWidth:p/2+.08,halfLength:d/2+.05,roof:m,animate(g=0,f=0){r.forEach((v,y)=>{l?(v.rotation.z=(y?-1:1)*g*1.3,v.rotation.x=-g*.4):h?(v.position.x=1.27+g*.1,v.position.z=(y?2.4:-3.1)+g*1.25):v.rotation.y=(y?1:-1)*g*1.1}),o.forEach(v=>v.rotation.x=f)}}}function Od(i,e){let t=[],n=["bus","sedan","truck","sports","hyper","sedan","sports","truck"];for(let l=0;l<16;l++){let c=n[l%8],h=Th(e,["#467f95","#d8c59e","#764b70","#58a48d","#d29448","#8491ca"][l%6],c),u=l%2?1:-1,d=l*je/16,p=c==="hyper"||c==="sports"?3.3:7.3,m=Ht(d,u*p);t.push({...h,id:"car-"+l,direction:u,s:d,lane:p,x:m.x,z:m.z,previousX:m.x,previousZ:m.z,angle:Math.atan2(-m.tx*u,-m.tz*u),speed:c==="bus"?6:c==="truck"?7:c==="hyper"?19:c==="sports"?14:9+l%3,velocity:0,cabinHalfLength:c==="bus"?4:1.2,hoodHeight:c==="bus"?3:.85,vx:0,vz:0,flying:!1,stopTimer:0,door:0,stopS:c==="bus"?(Math.floor(d/(je/4))*je/4+70)%je:(d+u*40+je)%je,nextStop:c!=="hyper",wheel:0,passengerVisible:!0})}let s=Fi(i,t),r=()=>null;function o(l,c=!0,h=[]){for(let u of t){u.previousX=u.x,u.previousZ=u.z;let d=c?u.speed:0,p=((u.stopS-u.s)*u.direction%je+je)%je,m=u.kind==="hyper"||u.kind==="sports"?3.3:7.3,x=t.find(v=>v!==u&&v.direction===u.direction&&Math.abs(v.lane-u.lane)<1.8&&((v.s-u.s)*u.direction+je)%je<22),g=!t.some(v=>v!==u&&v.direction===u.direction&&v.lane<5&&Math.min((v.s-u.s+je)%je,(u.s-v.s+je)%je)<18);if(x&&x.speed<u.speed&&g&&!u.passTarget&&(u.passTarget=x.id),u.passTarget){let v=t.find(w=>w.id===u.passTarget),y=v?((v.s-u.s)*u.direction+je)%je:je/2,_=y>je/2&&je-y>12,M=!t.some(w=>w!==u&&w.direction===u.direction&&w.lane>5&&Math.min((w.s-u.s+je)%je,(u.s-w.s+je)%je)<14);_&&M?u.passTarget=null:m=3.3}if(u.nextStop&&p<25&&(d*=Math.max(.12,p/25),m=9.4),u.nextStop&&p<.65&&(u.stopTimer=1,u.nextStop=!1,u.transfer=null,u.transferred=!1),u.stopTimer>0&&c){if(d=0,m=9.4,u.door=Math.min(1,u.door+l*2),u.door>.95&&!u.transfer){let v=u.kind==="bus"?-3.1:0,y=Ht(u.s-u.direction*v,u.direction*13.4),_={x:u.x+Math.sin(u.angle)*v,z:u.z+Math.cos(u.angle)*v};u.transfer=r({...y,spawn:_,start:{x:_.x+Math.cos(u.angle)*(u.halfWidth+.2),z:_.z-Math.sin(u.angle)*(u.halfWidth+.2)}},u)}u.transfer?.done&&(u.stopTimer-=l,u.stopTimer<.65&&(u.door=Math.max(0,u.door-l*3)),u.stopTimer<=0&&(u.door=0,u.stopS=(u.stopS+u.direction*je/4+je)%je,u.nextStop=!0,u.transfer=null))}if(u.stopTimer<=0)for(let v of[...t,...h]){if(v===u||v.flying||v.active===!1)continue;let y=v.x-u.x,_=v.z-u.z,M=-Math.sin(u.angle)*y-Math.cos(u.angle)*_,w=Math.abs(Math.cos(u.angle)*y-Math.sin(u.angle)*_),A=u.halfLength+v.halfLength+2;M>0&&M<A+8&&w<u.halfWidth+v.halfWidth+.4&&(d=Math.min(d,Math.max(0,(M-A)*1.2)))}u.velocity+=Math.max(-l*12,Math.min(l*4,d-u.velocity)),(u.stopTimer>0||!c)&&(u.velocity=0),u.s=(u.s+u.direction*u.velocity*l+je)%je,u.lane+=(m-u.lane)*Math.min(1,l*2);let f=Ht(u.s,u.direction*u.lane);u.x=f.x,u.z=f.z,u.angle=Math.atan2(-f.tx*u.direction,-f.tz*u.direction),u.vx=l>0?(u.x-u.previousX)/l:0,u.vz=l>0?(u.z-u.previousZ)/l:0,u.wheel+=u.velocity*l/.36}}function a(){t.forEach(l=>{l.root.position.set(l.x,0,l.z),l.root.rotation.y=l.angle,l.animate(l.door,l.wheel),l.passengers[0]?.root.scale.setScalar(l.passengerVisible?l.passengerScale:0)}),s.sync()}return{cars:t,advance:o,sync:a,repaint(l,c){for(let h of t)(l==="all"||h.id===l)&&h.paint.color.set(c);s.refreshColors()},setDropOff(l){r=l},update(l,c){o(c),a()}}}function lr(i,e,t){let{pivot:n,elbow:s}=i.arms[e],r=n.position.clone(),o=t.clone().sub(r),a=pn.clamp(o.length(),.065,.619),l=o.normalize(),c=.33,h=.29,u=(c*c-h*h+a*a)/(2*a),d=Math.sqrt(Math.max(0,c*c-u*u)),p=new N(e?.35:-.35,-1,.1).addScaledVector(l,-new N(e?.35:-.35,-1,.1).dot(l)).normalize(),m=l.clone().multiplyScalar(u).addScaledVector(p,d),x=new N(0,-1,0);n.quaternion.setFromUnitVectors(x,m.clone().normalize());let g=l.multiplyScalar(a).sub(m).applyQuaternion(n.quaternion.clone().invert()).normalize();s.quaternion.setFromUnitVectors(x,g)}var zt=(i,e,t,n)=>({id:i,name:e,price:t,color:n,type:"food"}),Gn=(i,e,t,n="item",s)=>({id:i,name:e,price:t,type:n,color:s}),ti=[{id:"food",name:"Noodle / 88",kind:"food",x:-27,z:30,angle:Math.PI/2,color:"#ffbd76",menu:[zt("ramen","Midnight ramen",24,"#efbd72"),zt("gyoza","Crispy gyoza",12,"#c6df9c")]},{id:"repair",name:"Patch Bay",kind:"repair",x:-27,z:-48,angle:Math.PI/2,color:"#7bf6cf"},{id:"arcade",name:"Pixel District",kind:"arcade",x:-27,z:-86,angle:Math.PI/2,color:"#b39cff"},{id:"icecream",name:"Zero Kelvin",kind:"food",x:98,z:-132,angle:0,color:"#9fe5ff",menu:[zt("gelato","Aurora gelato",10,"#b7d4ff"),zt("sundae","Pink comet sundae",14,"#ffa9d7")]},{id:"dessert",name:"Sugar Circuit",kind:"food",x:98,z:-80,angle:Math.PI,color:"#ff9bd0",menu:[zt("mochi","Citrus mochi",9,"#f1c5df"),zt("cake","Starlight cake",16,"#ffe5b6")]},{id:"books",name:"Orbital Books",kind:"shop",x:140,z:-80,angle:Math.PI,color:"#c9e3ad",menu:[Gn("book","Stories from Meridian",18),Gn("atlas","Orbital atlas",32)]},{id:"clothing",name:"Thread / Future",kind:"clothing",x:165,z:-62,angle:Math.PI/2,color:"#ff86c7",menu:[Gn("coat-cyan","Ion blue jacket",85,"jacket","#329caf"),Gn("coat-pink","Fuchsia street coat",85,"jacket","#c95791"),Gn("coat-gold","Amber flight jacket",95,"jacket","#ba894b"),Gn("coat-black","Obsidian jacket",70,"jacket","#26303c")]},{id:"sushi",name:"Koi / Station",kind:"food",x:165,z:-24,angle:Math.PI/2,color:"#ff927e",menu:[zt("sushi","Neon maki set",28,"#ef907a"),zt("miso","Miso and rice",14,"#dfc990")]},{id:"club",name:"Pulse / 2089",kind:"club",x:165,z:16,angle:Math.PI/2,color:"#d17aff"},{id:"casino",name:"Probability Club",kind:"casino",x:165,z:56,angle:Math.PI/2,color:"#f7d481"},{id:"restaurant",name:"Solar Kitchen",kind:"food",x:219,z:-70,angle:-Math.PI/2,color:"#f5b975",menu:[zt("curry","Solar vegetable curry",26,"#e9b75a"),zt("rice","Garden rice bowl",20,"#a9d78a")]},{id:"bar",name:"Low Orbit",kind:"bar",x:219,z:-32,angle:-Math.PI/2,color:"#76c8ff",menu:[zt("tonic","Electric citrus tonic",12,"#a4eafd"),zt("fizz","Violet nebula fizz",15,"#b8a7ee")]},{id:"apartments",name:"Skyline Residences",kind:"home",x:219,z:8,angle:-Math.PI/2,color:"#92ead8"},{id:"shop",name:"Night Market",kind:"shop",x:219,z:48,angle:-Math.PI/2,color:"#f4c96e",menu:[Gn("companion","Pocket robot figurine",45),Gn("camera","Instant city camera",65),Gn("plant","Bioluminescent plant",35)]},{id:"diner",name:"Chrome Diner",kind:"food",x:27,z:59,angle:0,color:"#fcaa80",menu:[zt("burger","Meridian veggie burger",22,"#dca769"),zt("fries","Comet fries",8,"#f0c574")]},{id:"garden",name:"Battery Bloom",kind:"shop",x:98,z:59,angle:0,color:"#a4e7a5",menu:[Gn("bonsai","Circuit bonsai",55),Gn("fern","Luminous fern",25)]},{id:"tea",name:"Boba Transit",kind:"food",x:27,z:112,angle:Math.PI,color:"#eda8dc",menu:[zt("boba","Moon milk tea",10,"#deb394"),zt("matcha","Iced matcha",11,"#aad3a2")]},{id:"homes",name:"Arc Light Homes",kind:"home",x:98,z:112,angle:Math.PI,color:"#a5ccff"},{id:"loft",name:"Meridian Skyhome",kind:"home",x:98,z:-5,angle:0,color:"#c0e5e8",size:26}],Ey=[["wire-mart","Wire Mart",-27,11.5,10,Math.PI/2],["volt-mart","Volt Stop",-27,-28.5,12,Math.PI/2],["tiny-mart","Tiny Market",-27,-67,10,Math.PI/2],["west-home","Westward Apartments",-27,68,24,Math.PI/2,"home"],["west-charge","West Charge & Go",-27,109,22,Math.PI/2,"convenience",!0],["east-charge","Ion Fuel & Market",219,-100,22,-Math.PI/2,"convenience",!0],["mint-mart","Mint Market",219,-51,10,-Math.PI/2],["byte-mart","Byte Bites",219,-12,10,-Math.PI/2],["orbit-mart","Orbit Express",219,28,10,-Math.PI/2],["east-home","Eastbank Living",219,83,22,-Math.PI/2,"home"],["north-home","Northlight Homes",219,-130,22,-Math.PI/2,"home"],["north-mart","Northstar Market",27,-132,22,0],["canal-mart","Canal Pantry",51,-132,14,0],["north-charge","Neon Fuel & Go",134,-132,22,0,"convenience",!0],["north-rise","Rainhouse Apartments",170,-132,22,0,"home"],["inner-mart","Signal Supply",51,-80,18,Math.PI],["south-mart","Afterhours Market",51,112,14,Math.PI],["south-rise","Sunset Apartments",134,112,22,Math.PI,"home"],["south-charge","South Grid Charging",170,112,22,Math.PI,"convenience",!0],["south-shop","Lantern Market",134,59,22,0],["canal-home-a","Canal House One",51,-55,18,-Math.PI/2,"home"],["canal-shop-a","Canal Corner",51,-27,18,-Math.PI/2],["canal-home-b","Canal House Two",51,1,18,-Math.PI/2,"home"],["canal-shop-b","Copper Pantry",51,29,18,-Math.PI/2],["canal-home-c","Canal House Three",51,57,18,-Math.PI/2,"home"],["inner-home-a","Atlas Apartments",133,-50,22,-Math.PI/2,"home"],["inner-shop-a","Jade Market",133,-18,22,-Math.PI/2],["inner-home-b","Kinetic Apartments",133,14,22,-Math.PI/2,"home"],["central-home","Prism Residences",98,-48,22,0,"home"],["central-shop","Midnight Convenience",98,28,20,0]];for(let[i,e,t,n,s,r,o="convenience",a=!1]of Ey)ti.push({id:i,name:e,x:t,z:n,size:s,angle:r,kind:o,station:a,color:o==="home"?"#9dc8ff":"#8cf2c1",menu:o==="convenience"?[zt(i+"-chips","Crispy seaweed chips",6,"#cfb77a"),zt(i+"-beans","Warm can of beans",8,"#bd704c"),zt(i+"-soda","Citrus soda",5,"#8ddbd3")]:void 0});var kl=Object.fromEntries(ti.map(i=>[i.id,i])),Vl=i=>["food","bar"].includes(i.kind);function zd(i,e,t,n,s,r,o){let a=[];for(let h of n.filter(u=>u.kind==="convenience")){let u=new Qe;u.position.copy(ot(h.root,0,1.3,-h.size/2+2.8)),u.rotation.y=h.angle,i.add(u);let d=new Ge(new en(.3,12,8),t.wood);d.scale.set(1,1.4,.65),u.add(d),Ne(u,t.brass,0,.35,0,.16,.05,.14),u.visible=!1;let p={room:h,bag:u,phase:"idle",elapsed:0,cooldown:0,rewards:0};a.push(p);let m=h.register;if(r.push({type:"moneybag",id:h.id,name:"Collect fictional play credits",x:m.x,y:.23,z:m.z,radius:2.4,store:p,disabled:!0}),p.interaction=r.at(-1),h.station){let x=h.size/2;for(let g of[-x+3,x-3]){e.softBox(t.steel,g,1.1,x+2,1,2.1,1,h.root),e.box(t.cyan,g,1.4,x+2.54,.7,.6,.04,h.root),e.box(t.amber,g,2.3,x+2,1.1,.12,1.1,h.root),s.push(mt(h.root,g,x+2,1,1,{maxY:2.4}));let f=ot(h.root,g,.23,x+3);r.push({type:"charge",id:h.id,name:"Refuel / charge car \xB7 20 PC",x:f.x,y:.23,z:f.z,radius:2.5})}o(h.root,"ENERGY / CHARGE + FUEL",0,8,x+1,15,1.2,{color:"#b2ffbe"})}}let l=null,c=null;return{stores:a,bind(h,u){l=h,c=u},collect(h){return h.phase!=="ready"?!1:(l.credits=Math.min(1e6,l.credits+180),l.record("Fictional store scene: collected 180 play credits"),h.rewards++,h.phase="cooldown",h.cooldown=90,h.bag.visible=!1,h.interaction.disabled=!0,!0)},update(h,u,d,p){for(let m of a){m.cooldown=Math.max(0,m.cooldown-h);let x=c?.walkers.find(g=>g.venue===m.room.id&&g.role==="worker");if(m.phase==="cooldown"&&m.cooldown===0&&(m.phase="idle"),m.phase==="idle"&&d!==3&&p?.id===m.room.id&&Math.hypot(u.x-m.room.register.x,u.z-m.room.register.z)<5&&(m.phase="bagging",m.elapsed=0),m.phase==="bagging"){if(x?.knock>0){x.bagging=!1;continue}m.elapsed+=h,x&&(x.bagging=!0),m.bag.visible=!0,m.bag.scale.setScalar(Math.min(1,.3+m.elapsed*.12)),m.elapsed>=6&&(m.phase="ready",m.interaction.disabled=!1,x&&(x.bagging=!1))}}},snapshot:()=>a.filter(h=>h.phase!=="idle").map(h=>({id:h.room.id,phase:h.phase,rewards:h.rewards}))}}function kd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ct,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let m=Bd(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Bd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Nt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var wh=new Map,Ay=["ramen","gyoza","gelato","sundae","mochi","cake","sushi","miso","curry","rice","tonic","fizz","burger","fries","boba","matcha","chips","beans","soda"];function Vd(i){let e=typeof i=="string"?i:i.id;return Ay.find(t=>e===t||e.endsWith("-"+t))||"rice"}function Cy(i){let e=Vd(i),t=new Qe,n=new Map;t.name="meal-"+e;let s=(x,g=!1)=>{let f=x+g;return n.has(f)||n.set(f,new Ct({color:x,roughness:g?.12:.72,metalness:0,transparent:g,opacity:g?.28:1,depthWrite:!g})),n.get(f)};function r(x,g,f=0,v=0,y=0,_=!1){let M=new Ge(x,s(g,_));return M.position.set(f,v,y),M.castShadow=!_,M.receiveShadow=!0,t.add(M),M}let o=(x,g,f,v,y,_=[1,1,1])=>{let M=r(new en(y,12,8),x,g,f,v);return M.scale.set(..._),M},a=(x,g,f,v,y,_,M,w=24,A=!1)=>r(new Qt(y,_,M,w),x,g,f,v,A),l=(x,g,f,v,y,_,M)=>r(new jt(y,_,M),x,g,f,v),c=(x,g,f=.009)=>r(new is(new Ci(x.map(v=>new N(...v))),16,f,5,!1),g);function h(){a("#e8e3d7",0,.025,0,.37,.33,.05),a("#263f43",0,.047,0,.32,.32,.01)}function u(x="#2d484d"){let g=[[.08,0],[.16,.015],[.22,.06],[.29,.21],[.3,.24],[.28,.24],[.27,.21],[.2,.075],[.08,.035]].map(f=>new fe(...f));r(new ns(g,28),x)}function d(x=0,g=0,f=.23){o("#f4ecce",x,f,g,.17,[1,.55,1]);for(let v=0;v<35;v++){let y=v*2.4,_=.145*Math.sqrt((v+.5)/35);o("#fffae2",x+Math.cos(y)*_,f+.04+Math.sqrt(.025-_*_)*.25,g+Math.sin(y)*_,.015,[1.6,.6,.7])}}let p=["matcha","boba","tonic","fizz","soda"].includes(e);if(p){let x={matcha:"#52822d",boba:"#c99868",tonic:"#efc66b",fizz:"#9a65ad",soda:"#743b24"};if(a("#d5e9e4",0,.26,0,.145,.105,.5,28,!0),a(x[e],0,.225,0,.135,.099,.4),e==="matcha"&&a("#f5ead4",0,.065,0,.107,.101,.09),e==="boba")for(let f=0;f<16;f++){let v=f*2.4,y=.092;o("#332221",Math.cos(v)*y,.048+f%2*.025,Math.sin(v)*y,.024)}for(let f=0;f<4;f++){let v=l("#d6ebe5",Math.sin(f*2)*.07,.43,Math.cos(f*2)*.07,.055,.05,.055);v.material=s("#c4e4e2",!0),v.rotation.y=f}let g=a(e==="boba"?"#242936":"#f3ede2",.065,.37,0,e==="boba"?.013:.008,e==="boba"?.013:.008,.53,10);if(g.rotation.z=-.13,e==="tonic"||e==="fizz"){let f=a("#e7be3b",-.12,.47,0,.07,.07,.015);f.rotation.x=Math.PI/2;let v=a("#f6de73",-.12,.47,-.009,.057,.057,.003);v.rotation.x=Math.PI/2}}else if(e==="ramen"){u("#a83f36"),a("#9f592b",0,.195,0,.265,.265,.014);for(let x=0;x<14;x++){let g=[];for(let f=0;f<9;f++)g.push([-.18+f*.045,.216+Math.sin(f+x)*.008,(x-6.5)*.028+Math.sin(f*1.9+x)*.024]);c(g,"#edcc77",.009)}o("#fff2d8",.13,.244,.08,.084,[1,.35,1.25]),o("#e9a027",.13,.268,.08,.045,[1,.25,1]),l("#263d26",-.16,.29,-.08,.1,.15,.018).rotation.z=-.2;for(let x=0;x<12;x++)a("#6f9844",Math.sin(x*2.4)*.18,.24,Math.cos(x*2.4)*.15,.013,.013,.014,8);for(let x of[.23,.26]){let g=a("#b68b57",x,.29,0,.006,.006,.49,8);g.rotation.x=Math.PI/2,g.rotation.z=.22}}else if(e==="burger"){h(),o("#c88940",0,.1,0,.25,[1,.28,1]),a("#75482d",0,.16,0,.24,.24,.075);for(let x=0;x<8;x++)o("#609137",Math.sin(x)*.17,.21,Math.cos(x)*.17,.1,[1,.18,1]);a("#b94c36",0,.235,0,.215,.215,.035),l("#efbe4b",0,.265,0,.37,.018,.37).rotation.y=.5,o("#dca04d",0,.29,0,.245,[1,.55,1]);for(let x=0;x<30;x++){let g=x*2.4,f=.2*Math.sqrt(x/30);o("#f7dfaa",Math.cos(g)*f,.3+Math.sqrt(.06-f*f)*.51,Math.sin(g)*f,.009,[.5,.5,1.7])}}else if(e==="fries"||e==="chips")if(e==="fries"){l("#b84c36",0,.12,0,.28,.24,.16);for(let x=0;x<16;x++){let g=l("#e7b750",(x%4-1.5)*.06,.24+x%3*.025,(Math.floor(x/4)-1.5)*.032,.035,.24,.035);g.rotation.z=Math.sin(x)*.12}}else{l("#d5a94a",0,.15,0,.28,.28,.13),l("#8f462c",0,.16,-.071,.2,.08,.008);for(let x=0;x<7;x++)o("#e6c778",Math.sin(x*2)*.09,.29+x%2*.02,Math.cos(x*2)*.04,.075,[1,.1,.65])}else if(e==="sushi"){h();for(let x=0;x<6;x++){let g=(x%3-1)*.17,f=(Math.floor(x/3)-.5)*.19;a("#24382f",g,.11,f,.077,.077,.13),a("#f4ecd8",g,.178,f,.067,.067,.007),l("#e58c65",g-.015,.184,f,.045,.012,.04),l("#7c9e47",g+.025,.184,f,.018,.012,.045)}o("#9aa452",.22,.08,-.23,.043)}else if(e==="gyoza"){h();for(let x=0;x<4;x++){let g=(x%2-.5)*.27,f=(Math.floor(x/2)-.5)*.25;o("#dab47d",g,.11,f,.125,[1,.55,.55]);for(let v=0;v<7;v++)o("#e7c999",g+(v-3)*.031,.15+Math.cos((v-3)*.4)*.022,f,.019,[.5,1,1])}a("#704634",0,.06,0,.06,.06,.015)}else if(e==="rice"||e==="curry"||e==="miso"){u(),a(e==="miso"?"#b39b64":e==="curry"?"#a46e27":"#f5ead5",0,.2,0,.265,.265,.025),e!=="miso"&&d(e==="curry"?-.1:0,0,.225);for(let x=0;x<12;x++){let g=Math.sin(x*2.4)*.19,f=Math.cos(x*2.4)*.19;l(e==="miso"?"#f3e2ba":x%2?"#d59239":"#739248",g,.235,f,.04,.025,.045)}}else if(e==="mochi")h(),["#e4bec4","#d3dcac","#f0ddb1"].forEach((x,g)=>o(x,(g-1)*.19,.13,g===1?.06:-.04,.11,[1,.8,1]));else if(e==="cake"){h();let x=new Ws;x.moveTo(-.2,.17),x.lineTo(.2,.17),x.lineTo(0,-.24),x.closePath();for(let g=0;g<5;g++){let f=new Qr(x,{depth:.045,bevelEnabled:!1});f.rotateX(Math.PI/2),r(f,g%2?"#f6e4d0":"#be7890",0,.1+g*.045,0)}o("#b74647",0,.32,.03,.045)}else if(e==="gelato"||e==="sundae"){if(e==="gelato"){a("#c09255",0,.18,0,.13,.025,.34,16);for(let x=0;x<4;x++){let g=.045+x*.024,f=r(new bn(g,.004,4,20),"#e2ba7a",0,.07+x*.07,0);f.rotation.x=Math.PI/2}}else a("#c2d8d5",0,.025,0,.12,.12,.035,24,!0),a("#c2d8d5",0,.12,0,.035,.035,.18,16,!0),u("#e5ddd2");o("#e4acb8",0,.37,0,.15),o("#ede0b9",.07,.49,0,.11);for(let x=0;x<6;x++)o("#644135",Math.sin(x)*.09,.48,Math.cos(x)*.09,.012);l("#c99554",-.09,.49,.04,.06,.29,.035).rotation.z=.3}else if(e==="beans"){a("#9da5a3",0,.14,0,.14,.14,.28),a("#704a2d",0,.282,0,.13,.13,.008);for(let x=0;x<20;x++){let g=x*2.4,f=.115*Math.sqrt(x/20);o("#ae774c",Math.sin(g)*f,.294,Math.cos(g)*f,.022,[1,.5,.65])}l("#bb6945",0,.14,-.142,.16,.16,.003)}let m=new Map;t.updateMatrixWorld(!0),t.traverse(x=>{x.isMesh&&(m.has(x.material)||m.set(x.material,[]),m.get(x.material).push((()=>{let g=x.geometry.clone().applyMatrix4(x.matrixWorld);if(!g.index)return g;let f=g.toNonIndexed();return g.dispose(),f})()),x.geometry.dispose())}),t.clear();for(let[x,g]of m){let f=kd(g);g.forEach(y=>y.dispose());let v=new Ge(f,x);v.castShadow=!x.transparent,v.receiveShadow=!0,t.add(v)}return{root:t,kind:e,drink:p}}function xo(i){let e=Vd(i);wh.has(e)||wh.set(e,Cy(i));let t=wh.get(e),n=t.root.clone(!0);return{root:n,kind:e,drink:t.drink,dispose(){n.removeFromParent()}}}var cr={left:67,right:77,bottom:-2.7,water:-2.96},yo=[{z:-106,half:15.7,road:!0},{z:86,half:15.7,road:!0},{z:-35,half:2.3,road:!1},{z:35,half:2.3,road:!1}];function Gl(i){return i<=62||i>=82?.23:i<65?.23-(i-62)/3*2.93:i>79?.23-(82-i)/3*2.93:-2.7}function Gd(i,e,t=0){if(i<60||i>84||e<-160||e>150)return null;let n=yo.find(s=>Math.abs(e-s.z)<=s.half);return n&&t>-.6?n.road&&Math.abs(e-n.z)<11.1?0:.23:i>cr.left&&i<cr.right?cr.water:Gl(i)}function Hd(i,e,t,n,s){let r=new Qe;i.add(r);let o=[],a=[];e.box(t.concrete,72,-3.4,-5,24,.5,310);for(let[p,m]of[[60,62],[62,65],[65,67],[77,79],[79,82],[82,84]]){let x=new ct,g=Gl(p),f=Gl(m);x.setAttribute("position",new Je([p,g,-160,p,g,150,m,f,150,p,g,-160,m,f,150,m,f,-160],3)),x.computeVertexNormals();let v=new Ge(x,t.sidewalk);v.receiveShadow=!0,i.add(v)}let l=new Ge(new dn(9.9,310,10,80),new Ct({color:"#14576a",metalness:.65,roughness:.24,transparent:!0,opacity:.88}));l.rotation.x=-Math.PI/2,l.position.set(72,cr.water,-5),i.add(l);let c=l.geometry.attributes.position,h=Float32Array.from(c.array),u=[],d=-160;for(let p of[...yo].sort((m,x)=>m.z-x.z))u.push([d,p.z-p.half]),d=p.z+p.half;u.push([d,150]);for(let[p,m]of u){n.push({minX:67,maxX:77,minZ:p,maxZ:m,camera:!1,minY:-3,maxY:30});for(let x of[66.9,77.1]){e.box(t.chrome,x,-1.98,(p+m)/2,.06,.06,m-p);for(let g=p;g<m;g+=5)e.box(t.steel,x,-2.32,g,.06,.76,.06)}}for(let p of yo){let m=p.z,x=p.road?0:.23,g=p.road?.65:.28;n.push({minX:67,maxX:77,minZ:m-p.half,maxZ:m+p.half,minY:-4,maxY:x-g,camera:!1}),e.box(t.concrete,72,x-g/2,m,24,g,p.half*2),n.push({minX:60,maxX:84,minZ:m-p.half,maxZ:m+p.half,minY:x-g,maxY:x,movement:!1});for(let y of[m-p.half-.12,m+p.half+.12]){e.box(t.steel,72,x+.55,y,24,.1,.12),e.box(t.cyan,72,x+1.07,y,24,.045,.08);for(let _=60;_<=84;_+=2)e.box(t.steel,_,x+.53,y,.06,1.06,.07);n.push({minX:60,maxX:84,minZ:y-.08,maxZ:y+.08,minY:x,maxY:x+1.1})}if(!p.road)continue;let f=new Fn("#ffbc7b",18,14,2);f.position.set(66,-.8,m),i.add(f);for(let y of[60.5,83.5])e.box(t.dark,y,-1.6,m,.7,2.7,20),n.push({minX:y-.35,maxX:y+.35,minZ:m-10,maxZ:m+10,minY:-2.95,maxY:-.25});let v=new Qe;v.position.set(61.1,-1,m),v.rotation.y=Math.PI/2,r.add(v),s(v,"UNDERCURRENT / ROBOT CO-OP",0,0,0,4,.7,{color:"#ecb77e"});for(let y=0;y<3;y++){let _=ei(t,["hover","petal","crab"][y]);_.root.position.set(65.65,-2.7,m-5+y*4),_.root.scale.multiplyScalar(.55),i.add(_.root),a.push(_),e.softBox(t.steel,65.25,-2.35,m-6+y*4,.55,.7,.8)}}for(let p=0;p<5;p++){let m=new Qe;i.add(m);let x=new Ge(new Gr(.6,2.1,4,12),p%2?t.steel:t.wood);x.rotation.x=Math.PI/2,x.scale.y=.6,m.add(x),Ne(m,t.chrome,0,.5,.2,1,.65,1.4),Ne(m,t.cyan,0,.9,.2,.8,.1,1.1),Ne(m,t.redLight,0,.4,-1.4,.14,.12,.1),o.push({root:m,offset:p*53,speed:1.3+p*.3})}return{boats:o,ground:Gd,ceiling(p,m,x){let g=yo.find(f=>Math.abs(m-f.z)<=f.half);return x<-.6&&p>=60&&p<=84&&g?g.road?-.65:-.05:1/0},update(p){for(let m=0;m<c.count;m++)c.setZ(m,Math.sin(h[m*3]*1.8+p*1.5+h[m*3+1]*.25)*.035);c.needsUpdate=!0;for(let m of o)m.root.position.set(72+Math.sin(m.offset)*2.2,-2.8+Math.sin(p*1.7+m.offset)*.04,(p*m.speed+m.offset)%290-150),m.root.rotation.y=Math.PI,m.root.rotation.z=Math.sin(p+m.offset)*.03;a.forEach((m,x)=>m.animate(p+x,0,!1,{dance:x%3===1}))}}}function Wd(i,e,t,n,s,r,o){let a=0;for(let l of n){if(l.kind==="casino"||l.kind==="home")continue;let c=l.size/2,h=c+1.1,u=-c+2;e.softBox(t.steel,h,.65,u,1.2,1.25,1.7,l.root),e.box(t.dark,h,1.3,u,1.3,.12,1.8,l.root);for(let d of[-1,1])e.sphere(t.rubber,h+d*.4,.13,u,.13,l.root);s.push(mt(l.root,h,u,1.3,1.8,{maxY:1.4})),e.cylinder(t.chrome,h,.5,u+2,.36,.9,l.root),e.sphere(t.black,h,.4,u+3,.4,l.root,[1,.8,1.3]);for(let d=0;d<4;d+=.4)e.cylinder(t.steel,h,1,u-3+d,.025,2,l.root);for(let d of[.2,1,1.9])e.box(t.chrome,h,d,u-1,.05,.035,4,l.root);if(s.push(mt(l.root,h,u-1,.08,4,{maxY:2})),a++%6===0){let d=ei(t,"surveyor");d.root.position.set(h,.23,u+4.5),d.root.rotation.z=.2,d.root.scale.multiplyScalar(.7),l.root.add(d.root),d.role="display",r.push(d),e.softBox(t.wood,h,.28,u+5,1.4,.1,1.5,l.root),e.cylinder(t.chrome,h+.6,.47,u+5,.13,.35,l.root),o(l.root,"BEANS",h+.6,.48,u+5.14,.25,.18,{color:"#fbc88a"}),e.box(t.amber,h,.3,u+6,.2,.05,.2,l.root)}}}function Xd(i,e,t,n,s,r){t={...t,glass:t.glass.clone()},t.glass.transparent=!0,t.glass.opacity=.23,t.glass.depthWrite=!1;let o=[],a=null;function l(c){let h=c.size/2,u=-h+2,d=-h+2,p=[.23,7.63,11.83,16.03],m=c.root,x=new Qe;x.position.set(u,.23,d),m.add(x),Ne(x,t.chrome,0,-.12,0,2.7,.22,2.7),Ne(x,t.steel,0,1.5,-1.35,2.7,3,.12);for(let v of[-1,1])Ne(x,t.glass,v*1.35,1.5,0,.1,3,2.7),Ne(x,t.cyan,v*1.25,2.8,0,.05,.06,2.6);Ne(x,t.white,0,3,0,2.7,.1,2.7);let g=[-1,1].map(v=>Ne(x,t.steel,v*.68,1.4,1.36,1.34,2.8,.08)),f={room:c,cabin:x,panels:g,levels:p,x:u,z:d,y:.23,target:0,floor:0,selected:0,phase:"open",door:1};o.push(f),c.lift=f;for(let v=0;v<4;v++){let y=p[v];if(v){e.box(t.floor,2,y-.16,0,c.size-4,.3,c.size,m),e.box(t.floor,-h+2,y-.16,2,4,.3,c.size-4,m);for(let w of[-1,1]){let A=mt(m,w*h,0,.3,c.size,{minY:y,maxY:y+4.1});n.push(A),e.box(t.steel,w*h,y+2,0,.18,4,c.size,m)}for(let w of[-h,h]){e.box(t.steel,0,y+.7,w,c.size,1.4,.2,m),e.box(t.steel,0,y+3.9,w,c.size,.4,.2,m),n.push(mt(m,0,w,c.size,.25,{minY:y,maxY:y+4.2}));for(let A=-h+1;A<h;A+=2)e.box(t.chrome,A,y+2.5,w,.08,2.4,.2,m),e.box(t.glass,A+1,y+2.5,w,1.85,2.3,.06,m)}e.softBox(t.wood,3,y+.35,-2,3.8,.6,5,m),e.softBox(t.ceramic,3,y+.74,-2,3.6,.25,4.8,m),e.softBox(t.pinkPaint,3,y+.93,-3.7,3.4,.18,1,m),n.push(mt(m,3,-2,3.8,5,{minY:y,maxY:y+1})),e.softBox(t.rubber,-2,y+.6,2,3,.6,1.5,m),e.box(t.blue,0,y+2.5,-h+.2,5,1.8,.08,m),e.box(t.white,0,y+3.8,0,6,.06,1,m),r(m,"SKYHOME / LEVEL "+v,0,y+2.6,h-.2,6,1,{rotation:Math.PI,color:"#a5e8fa"});let M=ot(m,2,y,2);s.push({type:"apartment",id:c.id,name:"Rest in apartment / floor "+v,x:M.x,y:M.y,z:M.z,radius:2.8,bed:ot(m,3,y+.95,-2)})}for(let M of[-1,1])n.push(mt(m,u+M*1.5,d,.12,3,{minY:y,maxY:y+3.6}));let _=ot(m,u,y,d+2.4);s.push({type:"elevator",id:c.id,name:"Elevator / floor "+v,x:_.x,y:_.y,z:_.z,radius:2.1,lift:f,floor:v}),r(m,"LIFT / "+v,u,y+2.7,d+1.55,2.6,.6,{color:"#b4ffff"})}e.box(t.dark,0,20.2,0,c.size,.3,c.size,m),c.levels=p}return{add:l,lifts:o,get active(){return a},enter(c,h){return a=c,c.floor=h,c.selected=h,c.y=c.levels[h],c.cabin.position.y=c.y,c.phase="open",c.door=1,this.position()},position(){return a?ot(a.room.root,a.x,a.y,a.z):null},exit(){if(!a||a.phase!=="open")return null;let c=ot(a.room.root,a.x,a.y,a.z+2.7);return a=null,c},key(c){if(!a)return;let h=a;h.phase==="open"&&((c==="ArrowUp"||c==="BracketRight")&&(h.selected=Math.min(3,h.selected+1)),(c==="ArrowDown"||c==="BracketLeft")&&(h.selected=Math.max(0,h.selected-1)),c==="KeyE"&&h.selected!==h.floor&&(h.target=h.selected,h.phase="closing"))},update(c){for(let h of o){if(h.phase==="closing")h.door=Math.max(0,h.door-c*1.8),h.door===0&&(h.phase="travel");else if(h.phase==="travel"){let u=h.levels[h.target],d=u-h.y;h.y+=Math.sign(d)*Math.min(Math.abs(d),c*2.8),h.cabin.position.y=h.y,Math.abs(d)<.02&&(h.floor=h.target,h.phase="opening")}else h.phase==="opening"&&(h.door=Math.min(1,h.door+c*1.8),h.door===1&&(h.phase="open"));h.panels.forEach((u,d)=>u.position.x=(d?1:-1)*(.68+h.door*1.4))}},snapshot(){return a?{building:a.room.id,floor:a.floor,selected:a.selected,height:a.y,phase:a.phase}:null}}}var ql=[10,20,50,100],_o=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],Ry=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),Eh=i=>i===0?"green":Ry.has(i)?"red":"black",Hl=i=>Math.round(i*100)/100;function Iy(i=Math.random){let e=Array.from({length:52},(t,n)=>({rank:n%13+1,suit:Math.floor(n/13)}));for(let t=e.length-1;t>0;t--){let n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function Hn(i){let e=i.reduce((n,s)=>n+(s.rank===1?11:Math.min(10,s.rank)),0),t=i.filter(n=>n.rank===1).length;for(;e>21&&t-- >0;)e-=10;return e}var Wl=i=>i.reduce((e,t)=>e+Math.min(t.rank,10)%10,0)%10;function Py(i,e){return e===null?i<=5:i<=2||i===3&&e!==8||i===4&&e>=2&&e<=7||i===5&&e>=4&&e<=7||i===6&&e>=6&&e<=7}function Ly(i=Math.random){let e=Array.from({length:5},()=>Array.from({length:3},()=>Math.floor(i()*8))),t=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2]],n=0,s=[];for(let l of t){let c=l.map((d,p)=>e[p][d]),h=c.find(d=>d!==0)??0,u=0;for(let d of c)if(d===h||d===0)u++;else break;if(u>=3){let d=[0,0,0,1,3,10][u]*(h===0?3:1);n+=d/5,s.push({rows:l,count:u})}}let r=e.map(l=>l.map(c=>c===1?1+Math.floor(i()*5):0)),o=[],a=r.flat().filter(Boolean).length;if(a>=6){let l=3;for(let c=0;c<40&&l>0&&a<15;c++){let h=0;for(let u of r)for(let d=0;d<3;d++)!u[d]&&i()<.08&&(u[d]=1+Math.floor(i()*10),h++);a+=h,l=h?3:l-1,o.push({held:r.map(u=>[...u]),remaining:l})}n+=r.flat().reduce((c,h)=>c+h,0)/5}return{grid:e,multiple:n,wins:s,bonus:o}}var Xl=class{constructor(e,t=Math.random){this.wallet=e,this.random=t,this.round=null}start(e,t,n="red"){if(this.round&&!this.round.settled)throw new Error("Finish the current round first.");if(!ql.includes(t))throw new Error("Choose a listed stake.");if(!["roulette","slots","blackjack","baccarat"].includes(e))throw new Error("Unknown table.");if(e==="roulette"&&!["red","black","green"].includes(n))throw new Error("Choose red, black or green.");if(e==="baccarat"&&!["player","banker","tie"].includes(n))throw new Error("Choose player, banker or tie.");this.wallet.spend(t);let s=this.round={kind:e,bet:t,choice:n,settled:!1,ready:!1,stage:"animating",payout:0,player:[],dealer:[],actions:[]};if(e==="roulette")s.number=Math.floor(this.random()*37),s.color=Eh(s.number),s.payout=s.color===n?t*(n==="green"?36:2):0,s.label=`${s.number} ${s.color.toUpperCase()}`,s.ready=!0;else if(e==="slots")Object.assign(s,Ly(this.random)),s.payout=Hl(t*s.multiple),s.label=s.bonus.length?"PEARL HOLD FEATURE":s.payout?"WINNING LINE":"NEXT SPIN AWAITS",s.ready=!0;else if(s.deck=Iy(this.random),s.player.push(s.deck.pop()),s.dealer.push(s.deck.pop()),s.player.push(s.deck.pop()),s.dealer.push(s.deck.pop()),e==="blackjack"){if(s.stage="player",Hn(s.player)===21||Hn(s.dealer)===21){let r=Hn(s.player),o=Hn(s.dealer);s.payout=r===o?t:r===21?Hl(t*2.5):0,s.label=r===o?"NATURAL PUSH":r===21?"BLACKJACK":"DEALER BLACKJACK",s.ready=!0}}else this.baccarat();return s}hit(){let e=this.round;return!e||e.kind!=="blackjack"||e.ready?!1:(e.player.push(e.deck.pop()),e.actions.push("hit"),Hn(e.player)>21?(e.payout=0,e.label="BUST",e.ready=!0):Hn(e.player)===21&&this.stand(),!0)}stand(){let e=this.round;if(!e||e.kind!=="blackjack"||e.ready)return;for(;Hn(e.dealer)<17;)e.dealer.push(e.deck.pop());let t=Hn(e.player),n=Hn(e.dealer);e.payout=t>21?0:n>21||t>n?e.bet*2:t===n?e.bet:0,e.label=t>21?"BUST":n>21?"DEALER BUST":t>n?"PLAYER WINS":t===n?"PUSH":"DEALER WINS",e.ready=!0,e.stage="dealer"}double(){let e=this.round;return!e||e.kind!=="blackjack"||e.ready||e.player.length!==2?!1:(this.wallet.spend(e.bet),e.bet*=2,e.player.push(e.deck.pop()),this.stand(),!0)}baccarat(){let e=this.round,t=Wl(e.player),n=Wl(e.dealer);if(t<8&&n<8){let a=null;if(t<=5){let l=e.deck.pop();e.player.push(l),a=Math.min(l.rank,10)%10}Py(n,a)&&e.dealer.push(e.deck.pop())}let s=Wl(e.player),r=Wl(e.dealer),o=s>r?"player":s<r?"banker":"tie";e.payout=o===e.choice?Hl(e.bet*(o==="tie"?9:o==="banker"?1.95:2)):o==="tie"&&e.choice!=="tie"?e.bet:0,e.label=`${o.toUpperCase()} / ${s} : ${r}`,e.ready=!0}settle(){let e=this.round;return!e?.ready||e.settled?!1:(e.settled=!0,e.stage="complete",this.wallet.credits=Math.min(1e6,Hl(this.wallet.credits+e.payout)),this.wallet.record(`${e.kind}: ${e.label} \xB7 ${e.payout} PC returned`),!0)}leave(){this.round&&!this.round.ready&&this.stand(),this.settle()}};var Dy=["","A","2","3","4","5","6","7","8","9","10","J","Q","K"],qd=["\u2660","\u2665","\u2663","\u2666"],Ah=(i,e,t)=>new Ge(new dn(e,t),new kt({map:i,toneMapped:!1}));function Uy(i,e,t,n,s,r){let o=document.createElement("canvas");o.width=1024,o.height=256;let a=new di(o);a.colorSpace=Rt;let l="",c=Ah(a,s,r);return c.position.set(e,t,n),i.add(c),{mesh:c,write(h,u="",d=""){let p=h+"|"+u+"|"+d;if(l===p)return;l=p;let m=o.getContext("2d");m.fillStyle="#071c25",m.fillRect(0,0,1024,256),m.strokeStyle="#e7c78b",m.strokeRect(8,8,1008,240),m.textAlign="center",m.fillStyle="#ead5a8",m.font="bold 58px Arial",m.fillText(h,512,80),m.fillStyle="#b9e3df",m.font="34px monospace",m.fillText(u,512,145),m.font="25px monospace",m.fillText(d,512,205),a.needsUpdate=!0}}}function Ny(i){return Qn(256,256,e=>{let t=["#fbca7c","#d5f7f5","#fb92c4","#e8ba51","#fd6d60","#b497eb","#79dfea","#9cef91"],n=e.createRadialGradient(128,128,10,128,128,180);if(n.addColorStop(0,"#26435d"),n.addColorStop(1,"#080f23"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle=t[i],e.fillStyle=t[i],e.lineWidth=9,i===0)e.beginPath(),e.moveTo(65,175),e.bezierCurveTo(220,220,30,45,175,72),e.lineTo(200,45),e.lineTo(190,100),e.bezierCurveTo(75,75,210,250,45,190),e.stroke(),e.beginPath(),e.moveTo(132,90),e.lineTo(70,45),e.lineTo(90,125),e.stroke(),e.fillStyle="#fff",e.fillRect(170,76,9,9);else if(i===1)e.shadowBlur=20,e.shadowColor="#75e5ff",e.beginPath(),e.arc(128,121,58,0,7),e.fill(),e.shadowBlur=0,e.strokeStyle="#fff",e.beginPath(),e.arc(112,110,32,3.6,5.2),e.stroke();else if(i===2)for(let s=0;s<6;s++)e.save(),e.translate(128,133),e.rotate(s*Math.PI/3),e.beginPath(),e.ellipse(0,-35,20,55,0,0,7),e.stroke(),e.restore();else if(i===3)e.beginPath(),e.arc(128,120,65,0,7),e.stroke(),e.strokeRect(105,97,46,46);else if(i===4){e.fillRect(100,43,56,16),e.beginPath(),e.ellipse(128,124,55,62,0,0,7),e.stroke();for(let s=100;s<=156;s+=28)e.beginPath(),e.moveTo(s,70),e.lineTo(s,180),e.stroke();e.fillRect(123,190,10,25)}else i===5?(e.beginPath(),e.moveTo(128,200),e.arc(128,200,145,Math.PI*1.15,Math.PI*1.85),e.closePath(),e.stroke()):(e.beginPath(),e.moveTo(128,42),e.lineTo(197,118),e.lineTo(128,200),e.lineTo(59,118),e.closePath(),e.stroke(),e.font="bold 78px Arial",e.textAlign="center",e.fillText(i===6?"7":"K",128,151));e.fillStyle="#eee4cc",e.font="18px monospace",e.textAlign="center",e.fillText(["DRAGON","PEARL","LOTUS","COIN","LANTERN","FAN","SEVEN","JADE"][i],128,240)})}var Yd=i=>Qn(256,352,e=>{if(e.fillStyle=i?"#f4eddf":"#192b54",e.fillRect(0,0,256,352),e.strokeStyle="#b99457",e.lineWidth=8,e.strokeRect(9,9,238,334),i)e.fillStyle=i.suit%2?"#b52d43":"#152333",e.font="bold 52px serif",e.fillText(Dy[i.rank],24,65),e.font="48px serif",e.fillText(qd[i.suit],24,116),e.font="118px serif",e.textAlign="center",e.fillText(qd[i.suit],128,249);else{e.strokeStyle="#6ca2bf";for(let t=25;t<250;t+=25)e.beginPath(),e.moveTo(t,18),e.lineTo(256-t,334),e.stroke()}});function Zd(i,e,t,n){let s=[],r=Array.from({length:8},(b,U)=>Ny(U)),o=null,a=null,l=0,c=0,h=0,u="",d="",p={roulette:["red","black","green"],baccarat:["player","banker","tie"],slots:["5 PAYLINES"],blackjack:["H HIT / S STAND / D DOUBLE"]};function m(b,U,O){let k=new Qe;k.position.set(U,0,O),i.add(k);let Z=ot(i,U,.23,O+2.8),C={kind:b,group:k,seat:Z,angle:i.rotation.y,board:Uy(k,0,3.6,-1.6,5.3,1.32),cards:[],symbols:[]};s.push(C);let P=ot(i,U,0,O+2.4);return n.push({type:"casino",id:"casino:"+b,name:b.toUpperCase(),x:P.x,z:P.z,radius:2.15,station:C}),C.board.write(b.toUpperCase(),"10 PC / E TO PLAY","FICTIONAL CREDITS ONLY"),C}let x=m("roulette",-5,-4);Ne(x.group,e.wood,0,.75,0,5.5,1.1,3.4);let g=new Qe;g.position.set(0,1.36,0),x.group.add(g),x.wheel=g;let f=Qn(1024,1024,b=>{b.translate(512,512);for(let U=0;U<37;U++){let O=U/37*Math.PI*2,k=(U+1)/37*Math.PI*2;b.fillStyle=Eh(_o[U])==="red"?"#9d273e":_o[U]===0?"#237a55":"#18262c",b.beginPath(),b.moveTo(0,0),b.arc(0,0,490,O,k),b.closePath(),b.fill(),b.save(),b.rotate((O+k)/2),b.fillStyle="#fff0cf",b.font="bold 32px Arial",b.textAlign="center",b.fillText(String(_o[U]),400,10),b.restore()}b.fillStyle="#4a382c",b.beginPath(),b.arc(0,0,270,0,7),b.fill()}),v=new Ge(new Hr(1.55,74),new Ct({map:f,roughness:.4,metalness:.3}));v.rotation.x=-Math.PI/2,g.add(v);let y=new Ge(new bn(1.6,.07,10,74),e.brass);y.rotation.x=Math.PI/2,g.add(y);let _=new Ge(new es(.5,.4,32),e.chrome);_.position.y=.2,g.add(_),x.ball=new Ge(new en(.065,12,8),e.ceramic),x.group.add(x.ball),x.ball.position.set(1.4,1.5,0);let M=m("slots",5,-4);Ne(M.group,e.steel,0,1.8,0,5.9,3.5,1.4),Ne(M.group,e.black,0,2,.76,5.6,2.8,.12),M.board.mesh.position.set(0,4.2,.4),M.board.write("NEON DRAGON","5 REELS / 3 ROWS","PEARL HOLD FEATURE / ORIGINAL ART");for(let b=0;b<5;b++)for(let U=0;U<3;U++){let O=Ah(r[(b+U)%8],1.02,.78);O.position.set((b-2)*1.08,2.75-U*.84,.84),M.group.add(O),M.symbols.push({mesh:O,c:b,r:U,last:(b+U)%8})}for(let[b,U]of[["blackjack",-5],["baccarat",5]]){let O=m(b,U,4);Ne(O.group,e.wood,0,.78,0,5.8,1,3.6),Ne(O.group,new Ct({color:b==="blackjack"?"#19594c":"#243c79",roughness:.85}),0,1.31,0,5.5,.08,3.3),O.board.mesh.position.set(0,3.1,-1.45)}for(let b of s){t.push(mt(i,b.group.position.x,b.group.position.z,5.8,3.5,{maxY:b.kind==="slots"?3.6:1.4}));for(let U of[-1,1])Ne(b.group,e.amber,U*2.75,1.4,1.7,.06,.06,.05)}for(let b of s)if(b.chair=new Qe,b.group.add(b.chair),Ne(b.chair,e.chrome,0,.57,2.8,.14,.9,.14),Ne(b.chair,e.rubber,0,.89,2.8,.9,.14,.85),Ne(b.chair,e.rubber,0,1.3,3.2,.9,.8,.12),b.kind!=="slots")for(let U of[-2.4,2.4])for(let O=0;O<10;O++){let k=new Ge(new Qt(.12,.12,.035,16),[e.red,e.ceramic,e.brass][O%3]);k.position.set(U,1.4+O*.035,-1.1),b.group.add(k)}for(let b of[-2.9,2.9])Ne(M.group,e.amber,b,2,.8,.045,3,.04);let w=new Map;function A(b){return w.has(b)||w.set(b,Qn(256,256,U=>{U.drawImage(r[1].image,0,0),U.fillStyle="#133249",U.textAlign="center",U.font="bold 56px Arial",U.fillText(b+"\xD7",128,140)})),w.get(b)}let D=Yd(null),E=new Map;function S(b){if(!b)return D;let U=b.rank+":"+b.suit;return E.has(U)||E.set(U,Yd(b)),E.get(U)}function z(b,U){let O=JSON.stringify([U.player,U.dealer,U.ready]);if(O!==u){u=O;for(let k of b.cards)b.group.remove(k),k.geometry.dispose(),k.material.dispose();b.cards=[];for(let[k,Z]of[[U.dealer,-.8],[U.player,.7]])k.forEach((C,P)=>{let W=b.kind==="blackjack"&&k===U.dealer&&P===1&&!U.ready,F=Ah(S(W?null:C),.66,.91);F.position.set(-1.6+P*.8,1.38,Z),F.rotation.x=-Math.PI/2,F.userData={delay:(k===U.dealer?P*2+1:P*2)*.22,landing:F.position.clone()},b.group.add(F),b.cards.push(F)})}}function V(b){let U=o?.round,O=ql[l],k=p[b.kind][c%p[b.kind].length];b.board.write((b.kind==="slots"?"NEON DRAGON":b.kind.toUpperCase())+" / "+O+" PC",U&&U.kind===b.kind?U.settled?`${U.label} / ${U.payout} PC RETURNED`:b.kind==="blackjack"&&!U.ready?`PLAYER ${Hn(U.player)} / H HIT  S STAND`:"ROUND IN PLAY":d||`${O} PC / ${k.toUpperCase()}`,a===b?`[ ] BET / ${k} / E PLAY / SPACE LEAVE`:"E TO TAKE A SEAT / FICTIONAL CREDITS")}return{stations:s,bind(b){o=new Xl(b)},enter(b){if(!o)throw new Error("Casino wallet unavailable");return a&&this.leave(),a=b,b.chair.visible=!1,c=0,h=0,d="",o.round=null,u="",V(b),b},leave(){o?.leave(),a&&(a.chair.visible=!0,V(a),a=null)},get active(){return a},get round(){return o?.round},key(b){if(!a)return!1;let U=o.round;try{b==="BracketLeft"||b==="BracketRight"?(!U||U.settled)&&(l=(l+(b==="BracketRight"?1:3))%4):b==="ArrowLeft"||b==="ArrowRight"?(!U||U.settled)&&(c=(c+(b==="ArrowRight"?1:p[a.kind].length-1))%p[a.kind].length):b==="KeyE"&&(!U||U.settled)?(o.start(a.kind,ql[l],p[a.kind][c%p[a.kind].length]),h=0,u="",d=""):["KeyH","KeyS","KeyD"].includes(b)&&a.kind==="blackjack"&&h>1.2&&U&&!U.settled&&(b==="KeyH"&&(o.hit(),h=0),b==="KeyS"&&o.stand(),b==="KeyD"&&o.double(),U.ready&&(h=0),u=""),V(a)}catch(O){d=O.message,a.board.write(a.kind.toUpperCase(),d,"[ ] CHANGE STAKE / SPACE LEAVE")}return!0},update(b,U){if(!a||!o.round)return;h+=b;let O=a,k=o.round;if(O.kind==="roulette"){let Z=Math.min(1,h/5),C=1-(1-Z)**3,P=_o.indexOf(k.number)/37*Math.PI*2+Math.PI/37;O.wheel.rotation.y=-C*Math.PI*8;let W=(1-Z)*Math.PI*22+P-O.wheel.rotation.y,F=Z<.75?1.46:1.46-(Z-.75)*1.1;O.ball.position.set(Math.cos(W)*F,1.45+Math.abs(Math.sin(h*27))*.23*(1-Z),Math.sin(W)*F),Z===1&&o.settle()}else if(O.kind==="slots"){for(let Z of O.symbols){let C=h>1.2+Z.c*.5,P=C?k.grid[Z.c][Z.r]:Math.floor(U*17+Z.c*2+Z.r)%8;P!==Z.last&&(Z.mesh.material.map=r[P],Z.mesh.material.needsUpdate=!0,Z.last=P),Z.mesh.position.y=2.75-Z.r*.84+(C?0:Math.sin(U*45)*.05)}if(h>4+k.bonus.length*.35)o.settle();else if(h>4&&k.bonus.length){let Z=Math.min(k.bonus.length-1,Math.floor((h-4)/.35));for(let C of O.symbols){let P=k.bonus[Z].held[C.c][C.r];P&&(C.mesh.material.map=A(P),C.mesh.material.needsUpdate=!0)}O.board.write("PEARL HOLD FEATURE",`${k.bonus[Z].remaining} RESPINS / LOCKED PEARLS`,`${k.bonus[Z].held.flat().filter(Boolean).length} / 15`);return}}else{z(O,k);for(let Z of O.cards){let C=Math.min(1,Math.max(0,(h-Z.userData.delay)*3));Z.position.copy(Z.userData.landing),Z.position.z-=2*(1-C),Z.position.y+=.8*(1-C),Z.rotation.y=(1-C)*Math.PI,Z.visible=C>0}k.ready&&h>2.5&&o.settle()}V(O)},snapshot:()=>({active:a?.kind||null,round:o?.round?{kind:o.round.kind,stage:o.round.stage,settled:o.round.settled,payout:o.round.payout,player:o.round.player,dealer:o.round.dealer}:null})}}function Oi(i,e,t,n){let s=Math.max(n.minX,Math.min(i,n.maxX)),r=Math.max(n.minZ,Math.min(e,n.maxZ));return(i-s)**2+(e-r)**2<t**2}function zi(i,e,t,n,s=.36){let r=Math.max(1,Math.ceil(Math.hypot(e,t)/Math.max(.1,s*.6))),o=i.x,a=i.z;n=n.filter(l=>i.y===void 0||(l.maxY??1/0)>i.y+.05&&(l.minY??0)<i.y+1.9);for(let l=0;l<r;l++){let c=o+e/r;n.some(u=>u.enabled!==!1&&u.movement!==!1&&Oi(c,a,s,u))||(o=c);let h=a+t/r;n.some(u=>u.enabled!==!1&&u.movement!==!1&&Oi(o,h,s,u))||(a=h)}return{x:o,z:a}}function Wn(i,e,t,n=.22){let s=e.x-i.x,r=e.z-i.z,o=1;for(let a of t){if(a.enabled===!1||a.camera===!1)continue;let l=0,c=1;for(let[h,u,d,p]of[[i.x,s,a.minX-n,a.maxX+n],[i.z,r,a.minZ-n,a.maxZ+n],...i.y!==void 0&&e.y!==void 0?[[i.y,e.y-i.y,(a.minY??0)-n,(a.maxY??1e3)+n]]:[]])if(Math.abs(u)<1e-8){if(h<d||h>p){l=2;break}}else{let m=(d-h)/u,x=(p-h)/u;l=Math.max(l,Math.min(m,x)),c=Math.min(c,Math.max(m,x))}l>=0&&l<=c&&l<o&&(o=Math.max(.08,l-.03))}return o}function $d(i,e){return e.filter(t=>!t.disabled&&Math.abs((i.y??0)-(t.y??.23))<2.1&&Math.hypot(i.x-t.x,i.z-t.z)<t.radius).sort((t,n)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(i.x-n.x,i.z-n.z))[0]||null}function Jd(i,e=3,t=null){let n=An,s=Math.ceil((n.maxX-n.minX)/e),r=Math.ceil((n.maxZ-n.minZ)/e),o=i.filter(m=>m.movement!==!1&&!m.door&&(m.minY??0)<2&&(m.maxY??1/0)>.2),a=m=>({x:n.minX+(m%s+.5)*e,z:n.minZ+(Math.floor(m/s)+.5)*e}),l=new Uint8Array(s*r),c=new Uint8Array(s*r),h=[[1,0],[-1,0],[0,1],[0,-1]],u=(m,x)=>{if(Wn(m,x,o,.3)<1)return!1;if(!t)return!0;let g=Math.max(1,Math.ceil(Math.hypot(x.x-m.x,x.z-m.z)/.5)),f=t(m.x,m.z);for(let v=1;v<=g;v++){let y=t(m.x+(x.x-m.x)*v/g,m.z+(x.z-m.z)*v/g);if(Math.abs(y-f)>.6)return!1;f=y}return!0};for(let m=0;m<l.length;m++){let x=a(m);l[m]=o.some(g=>Oi(x.x,x.z,.32,g))?1:0}for(let m=0;m<l.length;m++){if(l[m])continue;let x=m%s,g=Math.floor(m/s),f=a(m);for(let v=0;v<4;v++){let[y,_]=h[v],M=x+y,w=g+_,A=w*s+M;M>=0&&M<s&&w>=0&&w<r&&!l[A]&&u(f,a(A))&&(c[m]|=1<<v)}}let d=(m,x)=>Math.max(0,Math.min(r-1,Math.floor((x-n.minZ)/e)))*s+Math.max(0,Math.min(s-1,Math.floor((m-n.minX)/e)));function p(m){let x=d(m.x,m.z),g=-1,f=1/0;for(let v=-2;v<=2;v++)for(let y=-2;y<=2;y++){let _=x%s+y,M=Math.floor(x/s)+v;if(_<0||_>=s||M<0||M>=r)continue;let w=M*s+_,A=a(w),D=Math.hypot(A.x-m.x,A.z-m.z);!l[w]&&D<f&&u(m,A)&&(f=D,g=w)}return g}return{route(m,x){if(u(m,x))return[{x:x.x,z:x.z}];let g=p(m),f=p(x);if(g<0||f<0)return[];let v=[g],y=new Map,_=new Map([[g,0]]),M=new Set,w=0,A=f%s,D=Math.floor(f/s),E=S=>(Math.abs(S%s-A)+Math.abs(Math.floor(S/s)-D))*e;for(;v.length&&w++<12e3;){let S=0;for(let V=1;V<v.length;V++)_.get(v[V])+E(v[V])<_.get(v[S])+E(v[S])&&(S=V);let z=v.splice(S,1)[0];if(z===f){let V=[],b=f;for(;b!==g;)V.unshift(a(b)),b=y.get(b);return V.unshift(a(g)),V.push({x:x.x,z:x.z}),V}M.add(z);for(let V=0;V<4;V++){if(!(c[z]&1<<V))continue;let[b,U]=h[V],O=z+b+U*s;if(M.has(O))continue;let k=_.get(z)+e;k<(_.get(O)??1/0)&&(y.set(O,z),_.set(O,k),v.includes(O)||v.push(O))}}return[]}}}function Ch(i,e,t){let n=i.angle||0,s=e-i.x,r=t-i.z;return{x:Math.cos(n)*s-Math.sin(n)*r,z:Math.sin(n)*s+Math.cos(n)*r}}function hr(i,e,t,n=.36){let s=Ch(i,e,t);return Oi(s.x,s.z,n,{minX:-i.halfWidth,maxX:i.halfWidth,minZ:-i.halfLength,maxZ:i.halfLength})}function Kd(i,e,t=[]){let n=i.angle||0,s=Math.cos(n),r=Math.sin(n);for(let o of[-i.halfWidth,0,i.halfWidth])for(let a of[-i.halfLength,0,i.halfLength]){let l=i.x+s*o+r*a,c=i.z-r*o+s*a;if(e.some(h=>h.enabled!==!1&&h.movement!==!1&&(h.minY??0)<2&&(h.maxY??1/0)>0&&Oi(l,c,.15,h)))return!0}return t.some(o=>o!==i&&!o.flying&&Math.hypot(i.x-o.x,i.z-o.z)<5&&[[-.85,-1.8],[.85,-1.8],[-.85,1.8],[.85,1.8],[0,0]].some(([a,l])=>hr(o,i.x+s*a+r*l,i.z-r*a+s*l,.22)))}var Yl=class{constructor(){this.id="player-car",this.active=!1,this.driving=!1,this.x=0,this.z=0,this.angle=0,this.speed=0,this.vx=0,this.vz=0,this.halfWidth=1.08,this.halfLength=2.45,this.roof=1.2,this.cabinHalfLength=1.28,this.hoodHeight=.85,this.health=100,this.charge=100,this.door=0,this.collisionCooldown=0,this.impacts=0}spawn(e,t,n=[]){if(this.driving)throw new Error("Park and leave your current car first.");let s=Bl(e.x,e.z);if(s.distance>25)throw new Error("Step outside near a road to summon your car.");let r={x:-Math.sin(e.angle||0),z:-Math.cos(e.angle||0)},o=[{x:e.x+r.x*5,z:e.z+r.z*5,angle:e.angle||0}],a=-s.tz*(e.x-s.x)+s.tx*(e.z-s.z)>=0?1:-1;for(let l of[0,-4,4,-8,8,-12,12])o.push({x:s.x+s.tx*l-s.tz*5.5*a,z:s.z+s.tz*l+s.tx*5.5*a,angle:Math.atan2(-s.tx*a,-s.tz*a)});for(let l of o){let c={...this,...l};if(Bl(l.x,l.z).distance<7&&!Kd(c,t,n)){Object.assign(this,l,{active:!0,driving:!1,speed:0,vx:0,vz:0,door:0,health:100});return}}throw new Error("There is no clear parking space here. Move along the sidewalk and try again.")}step(e,t,n,s=[]){if(!this.active)return;if(this.previousX=this.x,this.previousZ=this.z,this.collisionCooldown=Math.max(0,this.collisionCooldown-e),!this.driving){this.speed=0,this.vx=this.vz=0;return}let r=t.throttle||0,o=t.brake?1:0,a=this.health<20?6:this.charge<=0?2:24;this.charge=Math.max(0,this.charge-Math.abs(this.speed)*e*.002),this.speed+=r*(this.speed*r<0?17:8)*e,this.speed*=Math.exp(-e*(o?6:r?.12:1.3)),this.speed=Math.max(-6,Math.min(a,this.speed));let l={x:this.x,z:this.z,angle:this.angle};this.angle+=(t.steer||0)*1.3*Math.min(1,Math.abs(this.speed)/5)*Math.sign(this.speed)*e,this.x-=Math.sin(this.angle)*this.speed*e,this.z-=Math.cos(this.angle)*this.speed*e,(Kd(this,n,s)||this.x<An.minX||this.x>An.maxX||this.z<An.minZ||this.z>An.maxZ)&&(Object.assign(this,l),this.collisionCooldown===0&&Math.abs(this.speed)>2&&(this.health=Math.max(0,this.health-Math.ceil(Math.abs(this.speed)*1.2)),this.impacts++,this.collisionCooldown=.7),this.speed*=-.18),this.vx=(this.x-this.previousX)/e,this.vz=(this.z-this.previousZ)/e}exit(e,t=[]){if(Math.abs(this.speed)>1)throw new Error("Brake to a stop before getting out.");for(let n of[-1,1]){let s={x:this.x+Math.cos(this.angle)*n*2,z:this.z-Math.sin(this.angle)*n*2};if(!e.some(r=>r.enabled!==!1&&r.movement!==!1&&(r.minY??0)<2&&(r.maxY??1/0)>0&&Oi(s.x,s.z,.4,r))&&!t.some(r=>hr(r,s.x,s.z,.4)))return this.driving=!1,this.door=1,s}throw new Error("Both doors are blocked. Move to a clear parking space.")}};var jd=new N(0,-1,0),Fy=new N(0,1,0);function Oy(i){let e=[];return i.root.traverse(t=>{t.isMesh||e.push({o:t,p:t.position.clone(),q:t.quaternion.clone(),s:t.scale.clone()})}),()=>e.forEach(t=>{t.o.position.copy(t.p),t.o.quaternion.copy(t.q),t.o.scale.copy(t.s)})}var Zl=class{constructor(e,t){this.actor=e,this.restore=Oy(e),this.nodes=[],this.edges=[],e.root.updateWorldMatrix(!0,!0),this.humanoid=!!(e.arms&&e.legs);let n=(s,r=.1)=>{let o={p:s.clone(),old:s.clone().addScaledVector(t,-.016666666666666666),r};return this.nodes.push(o),this.nodes.length-1};if(this.humanoid){this.hip=n(e.body.localToWorld(new N(0,.99,0)),.18),this.chest=n(e.body.localToWorld(new N(0,1.43,0)),.2),this.head=n(e.head.getWorldPosition(new N),.14),this.limbs=[];for(let[s,r]of[[e.arms,"arm"],[e.legs,"leg"]])for(let o of s){let a=r==="arm"?o.elbow:o.knee,l=n(o.pivot.getWorldPosition(new N)),c=n(a.getWorldPosition(new N)),h=n(a.localToWorld(new N(0,r==="arm"?-.3:-.49,0)));this.limbs.push({l:o,second:a,a:l,b:c,c:h,type:r}),this.link(l,c),this.link(c,h),this.link(l,r==="arm"?this.chest:this.hip),this.link(l,r==="arm"?this.hip:this.chest)}this.link(this.hip,this.chest),this.link(this.chest,this.head),this.link(this.limbs[0].a,this.limbs[1].a),this.link(this.limbs[2].a,this.limbs[3].a)}else{let s=new Mn().setFromObject(e.root);this.height=s.max.y-s.min.y;let r=e.root.position.clone();r.y+=this.height/2,this.hip=n(r,Math.min(.6,this.height*.28)),this.spin=new N(t.z*.6,1,-t.x*.6)}}link(e,t){this.edges.push({a:e,b:t,length:this.nodes[e].p.distanceTo(this.nodes[t].p)})}step(e,t,n){let s=Math.max(1,Math.ceil(e/.011111111111111112)),r=e/s;for(let o=0;o<s;o++){for(let a of this.nodes){let l=a.p.clone().sub(a.old).multiplyScalar(.985),c=a.p.clone();a.p.add(l),a.p.y-=18*r*r,a.old.copy(c)}for(let a=0;a<5;a++){for(let l of this.edges){let c=this.nodes[l.a].p,h=this.nodes[l.b].p,u=h.clone().sub(c),d=u.length();d>1e-5&&(u.multiplyScalar((d-l.length)/d*.5),c.add(u),h.sub(u))}for(let l of this.nodes){let c=zi(l.old,l.p.x-l.old.x,l.p.z-l.old.z,t.filter(u=>u.enabled!==!1&&u.movement!==!1&&(u.maxY??1/0)>l.p.y),l.r);l.p.x=c.x,l.p.z=c.z;let h=n(l.p.x,l.p.z,l.p.y)+l.r;l.p.y<h&&(l.p.y=h,l.old.x+=(l.p.x-l.old.x)*.3,l.old.z+=(l.p.z-l.old.z)*.3)}}}}pose(e){let t=this.actor;if(!this.humanoid){let o=this.nodes[this.hip].p;t.root.position.set(o.x,0,o.z),t.body.rotation.set(Math.sin(e*3)*.3+e*this.spin.x,e*this.spin.y,e*this.spin.z);let a=new N(0,this.height/2,0).applyQuaternion(t.body.quaternion);t.body.position.set(-a.x,o.y-a.y,-a.z);return}t.root.position.set(0,0,0),t.root.scale.setScalar(1),t.root.rotation.set(0,0,0);let n=this.nodes[this.hip].p,s=this.nodes[this.chest].p,r=new Pt().setFromUnitVectors(Fy,s.clone().sub(n).normalize());t.body.quaternion.copy(r),t.body.position.copy(n).sub(new N(0,.99,0).applyQuaternion(r)),t.root.updateWorldMatrix(!0,!0);for(let{l:o,second:a,a:l,b:c,c:h}of this.limbs){o.pivot.position.copy(t.body.worldToLocal(this.nodes[l].p.clone()));let u=t.body.getWorldQuaternion(new Pt).invert();o.pivot.quaternion.copy(u.multiply(new Pt().setFromUnitVectors(jd,this.nodes[c].p.clone().sub(this.nodes[l].p).normalize()))),o.pivot.updateWorldMatrix(!0,!0),a.position.copy(o.pivot.worldToLocal(this.nodes[c].p.clone())),a.quaternion.copy(o.pivot.getWorldQuaternion(new Pt).invert().multiply(new Pt().setFromUnitVectors(jd,this.nodes[h].p.clone().sub(this.nodes[c].p).normalize())))}t.head.position.copy(t.body.worldToLocal(this.nodes[this.head].p.clone()))}get position(){return this.nodes[this.hip].p}};var vo=48,Mo=68,Qd=["hover","heavy","surveyor","disc","petal","orb","crab","hound"];function zy(i){return i%3===0?"human":Qd[(i-Math.floor(i/3)-1)%Qd.length]}function ef(i,e,{rooms:t,workers:n,seats:s,solids:r,traffic:o,groundHeight:a}){let l=[],c=Jd(r,3,a),h=0,u=0,d=0;function p(b){let U=e.skin.clone();return U.color.set(["#e1bda6","#b37b58","#764a34","#4c3028","#d29e7e","#996b50"][b%6]),U}for(let b=0;b<Mo;b++){let U;if(b%3===0){let Z=e.jacket.clone();Z.color.set(["#447f96","#b56a9a","#aa885d","#6578ad","#5b9b80","#b96e58"][Math.floor(b/3)%6]);let C=e.pants.clone();C.color.set(b%2?"#343747":"#65606b"),U=Ni(e,{skin:p(b/3),jacket:Z,trousers:C,style:b%4,scale:.94+Math.floor(b/3)%4*.035})}else U=ei(e,zy(b));let O=Ht(b*je/vo,b%2?13.5:-13.5);U.root.position.set(O.x,.23,O.z),i.add(U.root);let k={...U,id:"citizen-"+b,index:b,x:O.x,z:O.z,speed:U.model==="heavy"?.65:U.model==="disc"?1.75:1.1,state:b<vo?"idle":"dormant",timer:b*.13,path:[],room:null,knock:0,immune:0,activity:"Walking the district"};b>=vo&&(k.root.visible=!1),l.push(k)}n.forEach((b,U)=>{b.root.updateWorldMatrix(!0,!0),i.attach(b.root);let O={...b,id:"worker-"+U,index:U+Mo,x:b.root.position.x,z:b.root.position.z,home:b.root.position.clone(),homeAngle:b.root.rotation.y,speed:0,state:"worker",path:[],knock:0,immune:0,activity:b.role==="dancer"?"Dancing":b.role==="analyst"?"Monitoring signals":"Serving customers"};l.push(O)});let m=Fi(i,l),x=new ct,g=new Float32Array(300*3);x.setAttribute("position",new Nt(g,3));let f=new Br(x,new Gs({color:"#7feeff",size:.07,transparent:!0,opacity:.9,depthWrite:!1}));i.add(f);let v=new ct,y=new Float32Array(480);v.setAttribute("position",new Nt(y,3));let _=new zr(v,new Ai({color:"#b2e9ff",transparent:!0,opacity:.75,depthWrite:!1}));i.add(_);function M(b){let U=t.filter(O=>O.kind);b.room=b.index>=vo&&b.index<Mo&&b.visitedOnce?t.find(O=>O.id==="apartments"):U[(b.index+Math.floor(h/9)+Math.floor(Math.random()*U.length))%U.length],b.path=c.route(b,b.room.approach),b.stuck=0,b.state="travel",b.activity="Visiting "+b.room.name,b.path.length||(b.state="idle",b.timer=3)}let w=t.find(b=>b.id==="apartments");for(let b of l.slice(0,5))b.root.position.copy(ot(w.root,-2+b.index%3*2,.23,3)),b.x=b.root.position.x,b.z=b.root.position.z,w.door.open=!0,b.path=[ot(w.root,0,.23,w.size/2-1),w.approach],b.room=w,b.state="leaving",b.activity="Leaving home";o.setDropOff((b,U)=>{let O={done:!1},k=l.find(Z=>Z.state==="dormant");return k&&U.passengerVisible?(k.root.visible=!0,k.root.position.set(b.spawn.x,.55,b.spawn.z),k.x=b.spawn.x,k.z=b.spawn.z,k.transfer={ticket:O,car:U,point:b,mode:"exit",elapsed:0,start:{...b.spawn}},k.state="transfer",k.visitedOnce=!1,k.activity="Exiting "+U.kind,U.passengerVisible=!1,d++,O):(k=l.filter(Z=>Z.index<Mo&&!["dormant","transfer","worker","returning"].includes(Z.state)&&Z.knock<=0&&!Z.seat).sort((Z,C)=>Math.hypot(Z.x-b.x,Z.z-b.z)-Math.hypot(C.x-b.x,C.z-b.z))[0],k?(k.path=c.route(k,b),k.transfer={ticket:O,car:U,point:b,mode:"board",elapsed:0},k.state="boarding",k.activity="Boarding "+U.kind,O):null)});function A(b,U){return b.immune>0||b.state==="dormant"||b.state==="transfer"||b.state==="boarding"||b.role==="display"?!1:(b.seat&&(b.seat.occupied=null,b.seat.plate.visible=!1,b.seat=null),b.ragdoll=new Zl(b,new N(U.x,U.y||2.3,U.z)),b.knock=3.2,b.immune=4.8,b.activity=b.model==="human"?"Recovering from a fall":"Rebooting / electrical discharge",!0)}function D(b,U){let O=-Math.sin(U),k=-Math.cos(U),Z=null,C=2.4;for(let P of l){let W=P.x-b.x,F=P.z-b.z,le=Math.hypot(W,F);le<C&&P.state!=="dormant"&&P.immune<=0&&(O*W+k*F)/Math.max(.01,le)>.1&&Wn({x:b.x,y:1.2,z:b.z},{x:P.x,y:1.2,z:P.z},r)>=.95&&(Z=P,C=le)}return Z&&A(Z,{x:O*5,z:k*5,y:2.4})}function E(b){for(let U of b)if(!(U.active===!1||U.flying||Math.hypot(U.vx,U.vz)<2))for(let O of l)O.immune<=0&&O.state!=="dormant"&&O.root.position.y<2&&hr(U,O.x,O.z,.35)&&A(O,{x:U.vx*.8,z:U.vz*.8,y:Math.min(4,Math.hypot(U.vx,U.vz)*.3)})}function S(b){if(b.state==="boarding")b.state="transfer",b.transfer.start={x:b.x,z:b.z},b.transfer.elapsed=0;else if(b.state==="arrival")b.state="idle",b.timer=.5;else if(b.state==="travel")b.room.door.open=!0,b.path=[ot(b.room.root,0,.23,b.room.size/2-1),b.room.visit],b.state="entering";else if(b.state==="entering"){u++,b.visitedOnce=!0,b.state="visiting",b.timer=6+b.index%8,b.activity=b.room.kind==="club"?"Dancing":b.room.kind==="food"||b.room.kind==="bar"?"Ordering food":b.room.kind==="home"?"Resting at home":"Browsing "+b.room.name;let U=b.model==="human"?s.find(O=>O.venue===b.room.id&&!O.occupied):null;U&&(U.occupied=b.id,b.seat=U,b.path=c.route(b,U.position),b.state="seating")}else b.state==="seating"?(b.state="visiting",b.timer=10,b.root.position.copy(b.seat.position),b.x=b.root.position.x,b.z=b.root.position.z,b.root.rotation.y=b.seat.angle,b.seat.plate.visible=!0):b.state==="leaving"&&(b.state="idle",b.timer=1)}function z(){m.sync()}function V(b,U,O){h=b;let k=0,Z=0;for(let C of l){if(C.immune=Math.max(0,C.immune-U),C.state==="dormant")continue;if(C.knock>0){if(C.knock-=U,C.knock>.6)C.ragdoll.step(U,r,a),C.ragdoll.pose(b),C.x=C.ragdoll.position.x,C.z=C.ragdoll.position.z;else{let Y=C.x,_e=C.z;C.ragdoll.restore(),C.root.position.set(Y,a(Y,_e,C.root.position.y),_e),C.animate(b,0,!1,{fall:Math.max(0,C.knock/.6)})}if(C.model!=="human"){for(let Y=0;Y<10&&k<300;Y++)g[k*3]=C.x+Math.sin(b*19+Y)*(.2+Y%4*.16),g[k*3+1]=.4+Math.abs(Math.sin(b*9+Y))*1.2,g[k*3+2]=C.z+Math.cos(b*13+Y)*.6,k++;for(let Y=0;Y<12&&Z<160;Y++)y[Z*3]=C.x+Math.sin(Y*1.7+b*22)*.6,y[Z*3+1]=.5+Math.abs(Math.sin(Y+b*18)),y[Z*3+2]=C.z+Math.cos(Y*2.1+b*17)*.6,Z++}C.knock<=0&&(C.ragdoll.restore(),C.root.position.set(C.x,a(C.x,C.z,C.root.position.y),C.z),C.ragdoll=null,C.state==="worker"?(C.path=c.route(C,C.home),C.state="returning"):(C.state="idle",C.timer=1));continue}if(C.state==="transfer"){let Y=C.transfer;Y.elapsed+=U;let _e=Math.min(1,Y.elapsed/2),ye=Y.mode==="exit"?Y.point:Y.point.spawn;C.x=Y.start.x+(ye.x-Y.start.x)*_e,C.z=Y.start.z+(ye.z-Y.start.z)*_e,C.root.position.set(C.x,.23,C.z),C.root.rotation.y=Math.atan2(-(ye.x-Y.start.x),-(ye.z-Y.start.z)),C.animate(b+C.index,1),_e===1&&(Y.ticket.done=!0,Y.mode==="exit"?(C.state="idle",C.timer=1):(C.state="dormant",C.root.visible=!1,Y.car.passengerVisible=!0),C.transfer=null);continue}if(C.state==="worker"){C.animate(b+C.index,0,!!C.seated,{dance:C.role==="dancer",bagging:C.bagging,wave:C.role==="worker"&&Math.sin(b*.3+C.index)>.92}),C.role==="dancer"&&C.model!=="human"&&(C.root.rotation.y=C.homeAngle+Math.sin(b*2+C.index)*.5);continue}if(C.state==="visiting"){if(C.timer-=U,C.animate(b+C.index,0,!!C.seat,{dance:C.room.kind==="club"}),C.room.kind==="club"&&(C.root.rotation.y+=U*.4),C.timer<=0){if(C.index>=vo&&C.index<Mo&&C.room.kind==="home"){C.state="dormant",C.root.visible=!1;continue}C.seat&&(C.seat.occupied=null,C.seat.plate.visible=!1,C.seat=null),C.room.door.open=!0,C.path=c.route(C,ot(C.room.root,0,.23,C.room.size/2-1)),C.path.push(C.room.approach),C.state="leaving"}continue}if(C.state==="idle"){C.timer-=U,C.animate(b+C.index,0),C.timer<=0&&M(C);continue}C.room&&Math.hypot(C.x-C.room.approach.x,C.z-C.room.approach.z)<5&&(C.room.door.open=!0);let P=C.path[0];if(!P){C.state==="returning"?(C.root.position.copy(C.home),C.root.rotation.y=C.homeAngle,C.x=C.home.x,C.z=C.home.z,C.state="worker"):S(C);continue}let W=P.x-C.x,F=P.z-C.z,le=Math.hypot(W,F),ie=C.speed||1.1;if(le<.35){C.path.shift();continue}let ce=0,Q=0;for(let Y of l){if(Y===C||Y.state==="dormant"||Y.knock>0)continue;let _e=C.x-Y.x,ye=C.z-Y.z,xe=Math.hypot(_e,ye);xe>.01&&xe<.65&&(ce+=_e/xe*(.65-xe)*1.5,Q+=ye/xe*(.65-xe)*1.5)}let te=zi({...C,y:C.root.position.y},(W/le*ie+ce)*U,(F/le*ie+Q)*U,r,.28);C.stuck=Math.hypot(te.x-C.x,te.z-C.z)<U*.1?(C.stuck||0)+U:0,C.stuck>2&&(C.path=c.route(C,P),C.stuck=0,C.path.length||(C.state="idle",C.timer=1)),C.x=te.x,C.z=te.z,C.root.position.set(C.x,a(C.x,C.z,C.root.position.y),C.z),C.root.rotation.y=Math.atan2(-W,-F),C.animate(b+C.index,ie)}x.setDrawRange(0,k),x.attributes.position.needsUpdate=!0,f.frustumCulled=!1,v.setDrawRange(0,Z),v.attributes.position.needsUpdate=!0,_.frustumCulled=!1,z()}return{walkers:l,update:V,sync:z,strike:D,contactCars:E,hit:A,stats:()=>({visits:u,drops:d,active:l.filter(b=>b.state!=="dormant").length,fallen:l.filter(b=>b.knock>0).length})}}function tf(i){let e=Rd(),t=new Fl(i),n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[],u;function d(P,W,F,le,ie,ce,Q,{color:te="#b2e5df",subtitle:Y="",rotation:_e=0,background:ye="#111c25"}={}){let xe=new kt({map:Id(W,{color:te,subtitle:Y,background:ye}),toneMapped:!1}),G=new Ge(new dn(ce,Q),xe);return G.position.set(F,le,ie),G.rotation.y=_e,P.add(G),G}function p(P,W,F,le,ie,ce,Q){t.box(e.dark,W,F,le,ie,ce,Q,P),n.push(mt(P,W,le,ie,Q,{minY:F-ce/2,maxY:F+ce/2}))}function m(P,W,F,le=0){let ie=new Qe;ie.position.set(W,0,F),ie.rotation.y=le,P.add(ie),t.softBox(e.rubber,0,.86,0,.85,.16,.85,ie),t.softBox(e.rubber,0,1.3,.42,.8,.82,.13,ie);for(let ce of[-.32,.32])for(let Q of[-.32,.32])t.cylinder(e.chrome,ce,.45,Q,.035,.8,ie);return ie}let x=Xd(i,t,e,n,s,d);function g(P,W,F,le,ie,ce){let Q=new Qe;Q.position.set(F,0,le),Q.rotation.y=ie,i.add(Q),Q.updateMatrixWorld(!0);let te={id:P,name:W,root:Q,x:F,z:le,angle:ie,color:ce,size:24};l.push(te),t.box(e.floor,0,.08,0,24,.3,24,Q),t.box(e.sidewalk,0,.06,12.7,4.4,.32,1.4,Q),p(Q,-12,3.65,0,.42,7.3,24),p(Q,12,3.65,0,.42,7.3,24),p(Q,0,3.65,-12,24,7.3,.42),p(Q,-7.1,3.65,12,9.8,7.3,.5),p(Q,7.1,3.65,12,9.8,7.3,.5),t.box(e.steel,0,6.2,12,4.4,2.2,.5,Q),t.box(e.black,0,7.35,0,24,.5,24,Q),n.push(mt(Q,0,0,24,24,{movement:!1,minY:7.1,maxY:7.6}));for(let H=-10;H<=10;H+=2.5)for(let q=-5;q<=4;q+=3)t.box(e.steel,H,6.8,q,2.5,.16,3,Q),Math.abs(H)<7.6&&t.box(e.white,H,6.69,q,2.28,.08,2.75,Q);for(let H of[-1,1])for(let q=-10;q<=10;q+=2)t.box(e.steel,H*11.7,3.4,q,.15,6.7,.08,Q);for(let H of[-9,9])t.box(e.white,H,3,-11.7,.07,3.3,.04,Q),t.box(e.white,H,3,11.68,.07,3,.04,Q);t.box(e.steel,0,.65,-2.7,4.5,1.1,1.6,Q),t.box(e.black,0,1.22,-2.7,4.8,.12,1.9,Q),t.box(e.dark,0,1.3,-2.1,1.25,.055,.46,Q);for(let H=0;H<4;H++)for(let q=0;q<14;q++)t.box(e.dimcyan,-.52+q*.08,1.34,-2.25+H*.09,.055,.01,.05,Q);t.box(e.steel,0,.45,-1.25,.7,.8,.7,Q),t.box(e.rubber,0,.87,-1.25,.88,.16,.9,Q),t.box(e.rubber,0,1.36,-.78,.84,.9,.14,Q);for(let H of[-.55,.55])t.box(e.chrome,H,1.03,-1.25,.1,.13,.7,Q);let Y=Sh(e,a.length);Y.seated=!0,Y.role="analyst",Y.root.position.set(0,.23,-1.25),Q.add(Y.root),a.push(Y);for(let H of[-5.5,5.5]){t.box(e.steel,H,5.25,-2,1.25,2.25,1.8,Q),t.box(e.tan,H,5.3,-1.04,1.08,1.9,.08,Q),t.box(e.black,H,5.3,-.98,.75,.6,.05,Q),t.box(e.redLight,H+.33,4.7,-.94,.09,.1,.03,Q),t.box(e.hazard,H,6.27,-.96,1.05,.18,.04,Q);for(let q=0;q<5;q++)t.box(e.black,H,5.8+q*.09,-.94,.75,.035,.04,Q);Ol(Q,e.rubber,[[H,6.5,-2],[H*.7,5,-1],[H*.55,4.1,0],[H*.5,3,-2],[H*.4,1.3,-3]],.075),Ol(Q,e.dark,[[H,6.5,-4],[H*1.2,5,-3],[H*1.6,4.5,-4],[H*1.8,4.8,-8]],.06),t.cylinder(e.chrome,H*.4,2,-3,.07,1.6,Q),t.box(e.steel,H*.3,2.5,-3,.9,.09,.09,Q)}for(let H of[-1,1])for(let q=-7;q<=4;q+=3){t.box(e.steel,H*10.7,1.4,q,1.7,2.5,2,Q),t.box(e.black,H*9.8,1.6,q,.06,1.8,1.65,Q);for(let ee=.7;ee<2.5;ee+=.25)t.box(e.dimcyan,H*9.74,ee,q,.025,.035,1.3,Q);t.box(e.redLight,H*9.72,2.48,q+.5,.04,.055,.08,Q)}t.box(e.steel,7,1.1,4,2.1,.1,1.1,Q),t.box(e.steel,7,.4,4,2.1,.08,1.1,Q);for(let H of[6.1,7.9])for(let q of[3.55,4.45])t.cylinder(e.chrome,H,.65,q,.035,1.05,Q),t.sphere(e.rubber,H,.15,q,.1,Q);t.box(e.steel,-7,.55,3.5,1.6,.8,2.7,Q),t.box(e.rubber,-7,1.1,3,1.4,.28,2.2,Q),t.box(e.rubber,-7,1.62,4,1.4,1.2,.25,Q,[.35,0,0]),t.box(e.redLight,-7,.3,3.5,1.4,.04,2,Q),n.push(mt(Q,0,-2.7,4.8,1.9,{maxY:1.35}),mt(Q,-7,3.5,1.8,3,{maxY:2}),mt(Q,7,4,2.2,1.3,{maxY:1.2}));for(let H=0;H<3;H++)Ol(Q,e.rubber,[[6+H*.13,.26,-7],[7+H*.13,.26,-4],[6+H*.13,.26,0],[8+H*.13,.26,2]],.035);function _e(H,q,ee,ge,pe,Te,Ze=0){let He=new Qe;He.position.set(q,ee,ge),He.rotation.y=Ze,Q.add(He),t.box(e.steel,0,0,-.08,pe+.18,Te+.18,.18,He);let L=document.createElement("canvas");L.width=1280,L.height=720;let T=new di(L);T.colorSpace=Rt,T.anisotropy=4;let j=new kt({map:T,toneMapped:!1}),oe=new Ge(new dn(pe,Te),j);return oe.position.z=.035,He.add(oe),o.push({id:P,kind:H,canvas:L,texture:T}),He}_e("overview",0,3.7,-11.7,9.6,5.4),_e("triggers",-11.65,3.7,-2,6.8,3.83,Math.PI/2),_e("trades",11.65,3.7,-2,6.8,3.83,-Math.PI/2),_e("desk",0,2.17,-3.35,2.4,1.35),d(Q,"OPERATIONS / "+W.toUpperCase(),0,6.7,-11.65,10,1.1,{color:ce,subtitle:"RESEARCH OBSERVATORY  //  AUTHORIZED PERSONNEL"});let ye=new Ge(new Qt(5.7,7.5,5.6,20,1,!0),new kt({color:"#7dc0c0",transparent:!0,opacity:.018,depthWrite:!1,side:rn}));ye.position.set(0,3.5,-1),Q.add(ye);let xe=[];for(let H of[-1,1]){let q=new Qe;q.position.set(H*1.1,0,12),Q.add(q),Ne(q,e.steel,0,2.4,0,2.15,4.8,.32),Ne(q,e.black,0,2.8,.2,1.75,2.5,.04),Ne(q,e.cyan,-H*.85,2.4,.23,.04,4.2,.02),xe.push(q)}t.box(e.hazard,0,.25,12.4,4.5,.025,.45,Q),t.box(e.steel,0,4.95,12.2,5.2,.3,.7,Q);let G=mt(Q,0,12,4.4,.5,{door:!0,maxY:4.8});n.push(G);let ne=ot(Q,0,0,12.6),I=ot(Q,0,0,7),J={id:P,panels:xe,collider:G,open:!1,fraction:0,root:Q,half:12};te.door=J,te.approach=ot(Q,0,0,14.5),te.visit=ot(Q,4,.23,5),r.push(J),s.push({type:"door",id:P,name:W,x:ne.x,z:ne.z,radius:3.3,door:J}),s.push({type:"terminal",id:P,name:W,x:I.x,z:I.z,radius:5.1}),d(Q,W.toUpperCase(),0,6,12.32,11,2.2,{color:ce,subtitle:P==="bank"?"CAPITAL RESERVE / PORTFOLIO ARCHIVE":P==="aegis"?"VOLATILITY LAB / PAPER EXECUTION":"STRATEGY LAB / RESEARCH COMPARISON"}),t.box(e.dark,0,7.1,13,24,.45,2.8,Q),t.box(e.cyan,0,7.12,14.42,24,.045,.05,Q);for(let H of[-1,1])t.box(e.glass,H*7.6,2.7,12.32,7,3.9,.04,Q),t.box(e.dimcyan,H*7.6,.7,12.38,7,.045,.04,Q);return te}function f(P,W){let F=26+W%5*9,le=P.size/2,ie=[e.cyan,e.pink,e.amber,e.blue][W%4];t.softBox(e["facade"+W%3],0,7.4+F/2,0,P.size,F,P.size,P.root),n.push(mt(P.root,0,0,P.size,P.size,{movement:!1,minY:7.5,maxY:8+F}));for(let ce=12;ce<8+F;ce+=8)t.softBox(e.dark,0,ce,0,P.size+.3,.4,P.size+.3,P.root),t.box(ie,0,ce+.27,le+.23,P.size*.8,.09,.08,P.root);for(let ce of[-1,1])t.box(ie,ce*(le-.75),8+F*.48,le+.15,.11,F*.85,.08,P.root);if(W%3===0)t.cylinder(e.steel,0,9+F,0,P.size*.35,3,P.root),t.torus(ie,0,11+F,0,P.size*.36,P.root,[Math.PI/2,0,0]);else for(let ce=0;ce<3;ce++)t.softBox(ce%2?ie:e.steel,0,9+F+ce*1.3,0,P.size*(.72-ce*.14),.6,P.size*(.72-ce*.14),P.root);t.cylinder(e.chrome,le*.5,16+F,0,.08,12,P.root),t.sphere(ie,le*.5,22+F,0,.15,P.root);for(let ce of[-1,1])t.cylinder(e.steel,ce*(le-.6),9,le+.4,.1,5,P.root),t.box(ie,ce*(le-.8),3,le+.35,.09,5,.06,P.root);for(let ce of[-1,1])for(let Q=15;Q<F+5;Q+=12){t.softBox(e.steel,ce*(le+.35),Q,1,1.5,.28,7,P.root);for(let te=-2;te<=4;te+=2)t.cylinder(e.chrome,ce*(le+.85),Q+.7,te,.035,1.4,P.root);t.box(ie,ce*(le+1),Q+1.4,1,.07,.07,7,P.root)}for(let ce=0;ce<4;ce++){t.softBox(e.black,le-.3,10+ce*2.3,-le-.26,2.4,1.5,.35,P.root);for(let Q=0;Q<4;Q++)t.box(e.chrome,le-.3,9.5+ce*2.3+Q*.3,-le-.46,2,.045,.04,P.root)}if(W%2===0){let ce=new Qe;ce.position.set(-le+4,15+F*.25,le+.5),P.root.add(ce),t.softBox(e.black,0,0,-.15,6.2,12.2,.25,ce);let Q=new Ge(new dn(5.7,11.7),new kt({map:Pd(W),toneMapped:!1}));ce.add(Q),t.box(ie,3.12,0,0,.07,12.2,.05,ce)}else for(let ce=0;ce<3;ce++)t.box(ie,-le+3+ce*2,16+F*.35,le+.3,.12,13,.08,P.root,[0,0,.3]);d(P.root,W%2?"N / RESIDENCES":"ORBITAL / SYSTEMS",0,8+F-2,le+.3,P.size*.8,1.5,{color:P.color,subtitle:"MERIDIAN NETWORK / 2089"})}function v(P,W){let F=new Qe,le=P.size||22,ie=le/2;F.position.set(P.x,0,P.z),F.rotation.y=P.angle,i.add(F),F.updateMatrixWorld(!0);let ce={...P,size:le,root:F};l.push(ce),t.box(e.floor,0,.08,0,le,.3,le,F),t.box(e.sidewalk,0,.06,ie+1,4.5,.32,2,F),p(F,-ie,3.5,0,.35,7,le),p(F,ie,3.5,0,.35,7,le),p(F,0,3.5,-ie,le,7,.35);for(let G of[-1,1])p(F,G*(ie+2.2)/2,3.5,ie,ie-2.2,7,.4);P.kind!=="home"&&t.box(e.dark,0,7.2,0,le,.4,le,F),t.box(e.steel,0,5.9,ie,4.4,2.2,.4,F),P.kind!=="home"&&n.push(mt(F,0,0,le,le,{movement:!1,minY:7,maxY:7.4})),t.softBox(e.dark,0,6.8,ie+1,le+1,.55,2.5,F),t.box(e.cyan,0,6.55,ie+2.3,le,.1,.08,F),d(F,P.name.toUpperCase(),0,5.65,ie+.27,le-1,1.7,{color:P.color,subtitle:P.kind==="casino"?"FICTIONAL PLAY CREDITS / NO REAL MONEY":"MERIDIAN / OPEN ALL NIGHT"});for(let G of[-1,1])t.softBox(e.facadeShell,G*(ie+2.2)/2,2.9,ie+.22,ie-2.4,4.6,.15,F),t.box(e.cyan,G*(ie+2.2)/2,.65,ie+.35,ie-2.5,.06,.06,F);let Q=[];for(let G of[-1,1]){let ne=new Qe;ne.position.set(G*1.1,0,ie),F.add(ne),Ne(ne,e.steel,0,2.35,0,2.15,4.7,.26),Ne(ne,e.glass,0,2.7,.16,1.8,2.6,.04),Ne(ne,e.cyan,-G*.9,2.35,.2,.06,4.4,.025),Q.push(ne)}let te=mt(F,0,ie,4.4,.45,{door:!0,maxY:4.8}),Y={id:P.id,root:F,panels:Q,collider:te,open:!1,fraction:0,half:ie};n.push(te),r.push(Y),ce.door=Y;let _e=ot(F,0,0,ie+.65);ce.approach=ot(F,0,0,ie+2.2),ce.visit=ot(F,4,.23,4),s.push({id:P.id,name:P.name,type:"door",x:_e.x,z:_e.z,radius:3.3,door:Y});let ye=ot(F,0,0,3.5);P.kind!=="casino"&&s.push({id:P.id,name:P.name,type:"venue",x:ye.x,z:ye.z,radius:5});for(let G of[-ie+2,ie-2])t.box(e.white,G,6.9,0,.14,.06,le-3,F),t.box(e.cyan,G,3,-ie+.25,.07,4,.05,F);for(let G of[-ie+.4,ie-.4])t.box(e.dimcyan,G,.33,0,.07,.05,le-1,F);let xe;if(W%3===0)xe=ei(e,W%2?"surveyor":"petal");else{let G=e.skin.clone();G.color.set(["#e0b89d","#b77e5a","#744731","#4c3028","#c99578"][W%5]);let ne=e.jacket.clone();ne.color.set(["#947b94","#5f9ba0","#c19b66","#758db5"][W%4]),xe=Ni(e,{skin:G,jacket:ne,style:W%3})}if(xe.root.position.set(0,.23,-5.7),F.add(xe.root),xe.root.rotation.y=Math.PI,xe.role="worker",xe.venue=P.id,a.push(xe),Vl(P)){t.softBox(e.wood,0,.68,-4,13,.9,2,F),t.softBox(e.chrome,0,1.16,-4,13.4,.13,2.2,F),n.push(mt(F,0,-4,13.4,2.2,{maxY:1.24})),d(F,P.name.toUpperCase(),0,4.2,-ie+.24,13,2,{color:P.color,subtitle:P.menu.map(G=>G.name+" / "+G.price).join("  \xB7  ")});for(let G of[-4,0,4])t.sphere(e.amber,G,5.3,-4,.28,F),t.cylinder(e.chrome,G,6,-4,.018,1.4,F),t.cylinder(e.steel,G,.7,-7,.35,1.2,F);for(let G of[-1,1])for(let ne of[1,6]){let I=G*5.4;t.cylinder(e.steel,I,.65,ne,.07,1.1,F),t.softBox(e.wood,I,1.24,ne,2.4,.14,1.7,F),n.push(mt(F,I,ne,2.4,1.7,{maxY:1.32}));let J=m(F,I,ne+1.4),H=ot(F,I,.23,ne+1.4),q={id:`seat:${P.id}:${c.length}`,venue:P.id,position:H,angle:P.angle,table:ot(F,I,1.34,ne),occupied:null};c.push(q),s.push({id:P.id,name:"Sit at "+P.name,type:"seat",seat:q,x:H.x,z:H.z,radius:1.6});let ee=new Qe;ee.position.copy(q.table),i.add(ee);let ge=xo(P.menu?.find(pe=>pe.type==="food")||{id:"ramen"});ee.add(ge.root),ee.visible=!1,q.plate=ee,q.setFood=pe=>{ge.dispose(),ge=xo(pe),ee.add(ge.root),ee.visible=!0}}if(P.id==="food"){t.cylinder(e.steel,0,13,-4,4,10,F);for(let G of[-4,4])t.cylinder(e.chrome,G,13,-1,.18,10,F);d(F,"HOT NOODLES / 88",0,9,ie+.4,15,2,{color:"#ffc68b"})}if(P.id==="icecream"||P.id==="dessert")for(let G=0;G<6;G++)t.sphere([e.pinkPaint,e.ceramic,e.brass][G%3],-4+G*1.6,1.4,-4,.28,F);if(P.id==="sushi")for(let G=0;G<8;G++)t.cylinder(e.ceramic,-5+G*1.4,1.27,-4,.4,.05,F),t.softBox(e.red,-5+G*1.4,1.39,-4,.45,.12,.22,F);if(P.kind==="bar")for(let G=0;G<3;G++)for(let ne=0;ne<12;ne++)t.box(e.wood,-5.5+ne,2+G*.7,-ie+.4,.7,.08,.8,F),t.cylinder([e.cyan,e.amber,e.pink][ne%3],-5.5+ne,2.3+G*.7,-ie+.4,.09,.5,F)}else if(P.kind==="club"){xe.root.position.set(0,.9,-7),t.softBox(e.dark,0,.5,-7,11,1,4,F),t.box(e.cyan,0,1.1,-6.5,8,.08,1.5,F);for(let ne=-6;ne<=6;ne+=2)for(let I=-3;I<=7;I+=2){let J=((ne+6)/2+(I+3)/2)%2?e.blue:e.pink;t.softBox(e.dark,ne,.25,I,1.92,.025,1.92,F);for(let H of[-1,1])t.box(J,ne+H*.9,.275,I,.035,.02,1.8,F),t.box(J,ne,.275,I+H*.9,1.8,.02,.035,F)}for(let ne of[-1,1]){t.softBox(e.black,ne*8,2,-7,2,4,2,F);for(let I of[1,2.4])t.torus(e.chrome,ne*8,I,-5.94,.6,F)}let G=new Qe;F.add(G);for(let ne=0;ne<8;ne++){let I=new Ge(new Qt(.018,.018,14,5),new kt({color:["#62f7ff","#ff64d3","#a4ff87"][ne%3],transparent:!0,opacity:.55,depthWrite:!1}));I.position.set((ne-4)*1.4,4.5,-2),G.add(I)}h.push({kind:"lasers",root:G});for(let ne=0;ne<10;ne++){let I=ne%2?ei(e,["petal","surveyor","orb","disc"][ne%4]):Ni(e,{jacket:[e.tan,e.pinkPaint,e.ceramic][ne%3],skin:y(ne)});I.root.position.set(-6+ne%5*3,.23,-1+Math.floor(ne/5)*4),F.add(I.root),I.role="dancer",I.venue=P.id,a.push(I)}d(F,"PULSE / DANCE FLOOR",0,4.7,-ie+.23,15,2,{color:P.color,subtitle:"ENTER THE FLOOR / E TO DANCE / MUSIC IS OPT-IN"})}else if(P.kind==="casino")u=Zd(F,e,n,s),xe.root.position.set(0,.23,-9);else if(P.kind==="arcade"){for(let G of[-1,1])for(let ne=-6;ne<=4;ne+=4)t.softBox(e.steel,G*7,1.5,ne,2,3,1.5,F),d(F,G>0?"REACT":"MEMORY",G*7,2,ne+.81,1.7,1.1,{color:G>0?"#7effe9":"#dca1ff"}),t.box(e.pink,G*7,1.2,ne+.82,1.7,.12,.35,F);d(F,"PIXEL DISTRICT",0,4.7,-ie+.23,15,2,{color:P.color,subtitle:"REFLEX TEST / MEMORY SEQUENCE / E TO PLAY"})}else if(P.kind==="repair"){t.softBox(e.steel,0,.7,-4,12,1.1,2.4,F),n.push(mt(F,0,-4,12,2.4,{maxY:1.3}));for(let G=0;G<5;G++)t.torus(e.chrome,-4+G*2,1.5,-4,.35,F),t.box(e.cyan,-4+G*2,1.3,-4,.8,.06,.6,F);for(let G of[-1,1])t.cylinder(e.chrome,G*7,2,-6,.12,4,F),t.box(e.brass,G*5.7,3.9,-6,2.6,.2,.2,F);d(F,"PATCH BAY / DIAGNOSTICS",0,4.8,-ie+.23,16,2,{color:P.color,subtitle:"REPAIR YOUR SUMMONED CAR / 80 PLAY CREDITS"})}else if(P.kind==="home")xe.root.position.set(-7,.23,6),t.softBox(e.wood,4,.55,-4,4,.6,6,F),t.softBox(e.ceramic,4,.94,-4,3.8,.3,5.7,F),t.softBox(e.pinkPaint,4,1.14,-6,3.5,.25,1.1,F),t.softBox(e.rubber,-5,.65,-3,4,.7,2,F),t.softBox(e.rubber,-5,1.2,-3.9,4,1,.25,F),n.push(mt(F,4,-4,4,6,{maxY:1.3}),mt(F,-5,-3,4,2,{maxY:1.8})),t.box(e.blue,0,3.2,-ie+.3,9,3.5,.1,F),d(F,"SKYHOME / REST + RESTORE",0,5.8,-ie+.4,15,1.4,{color:P.color,subtitle:"YOUR CLOTHES / YOUR CITY / YOUR TIME"});else if(P.kind==="convenience"){let G=-ie+2.8;xe.root.position.set(0,.23,G-1.2),t.softBox(e.wood,0,.7,G,le-3,1,1.5,F),n.push(mt(F,0,G,le-3,1.5,{maxY:1.3})),t.box(e.black,1,1.4,G,.8,.5,.5,F),t.box(e.cyan,1,1.5,G+.27,.65,.24,.04,F);for(let ne of[-1,1])for(let I=-ie+2;I<ie-2;I+=2.6){t.box(e.steel,ne*(ie-1),1.5,I,1,2.6,2,F);for(let J=.6;J<2.8;J+=.65)for(let H=0;H<3;H++)t.cylinder([e.red,e.brass,e.ceramic][H],ne*(ie-1),J,I-.6+H*.6,.14,.4,F)}d(F,"SNACKS / DRINKS / 24H",0,4,-ie+.23,le-1,1.3,{color:P.color}),ce.clerk=xe,ce.register=ot(F,0,.23,G+1.4)}else{t.softBox(e.wood,0,.7,-5,11,1,2,F),n.push(mt(F,0,-5,11,2,{maxY:1.3}));for(let G of[-1,1])for(let ne=-6;ne<=4;ne+=4){t.box(e.wood,G*8,1.4,ne,1.6,2.6,2.5,F);for(let I=0;I<3;I++)t.softBox([e.pinkPaint,e.brass,e.ceramic][I],G*7.2,.7+I*.75,ne,.45,.5,1.5,F)}if(P.kind==="clothing")for(let G of[-5,5]){let ne=Ni(e,{jacket:G<0?e.pinkPaint:e.ceramic,skin:e.chrome});ne.root.position.set(G,.23,0),F.add(ne.root),ne.role="display",a.push(ne)}d(F,P.name.toUpperCase(),0,4.8,-ie+.24,15,2,{color:P.color,subtitle:"BROWSE / PURCHASE / INVENTORY"})}for(let G of[-1,1])t.softBox(e.steel,G*(ie-2),.65,ie+1.6,1.2,1.2,1.1,F),t.sphere(e.dimcyan,G*(ie-2),1.7,ie+1.6,.85,F,[.7,1.2,.7]);if(W%3===0){t.softBox(e.red,ie-2,1.6,ie+1.6,1.4,3,1.2,F),d(F,"DRINKS",ie-2,2.1,ie+2.23,1.15,.7,{color:"#adffff"});for(let G=0;G<3;G++)t.box(e.cyan,ie-2,1+G*.23,ie+2.22,1,.08,.04,F)}return P.kind==="home"?x.add(ce):f(ce,W+4),ce}function y(P){let W=e.skin.clone();return W.color.set(["#e0b89d","#b77e5a","#744731","#4c3028","#c99578","#99684c"][P%6]),W}t.box(e.concrete,-1,-.28,-10,122,.4,310),t.box(e.concrete,171,-.28,-10,174,.4,310);let _=Hd(i,t,e,n,d);function M(P,W,F,le){let ie=[],ce=[],Q=[];for(let ye=0;ye<=400;ye++){let xe=ye/400*je;for(let G of[-W/2,W/2]){let ne=Ht(xe,P+G);ie.push(ne.x,le,ne.z),ce.push(ye/400,(G+W/2)/W)}if(ye<400){let G=ye*2;Q.push(G,G+1,G+2,G+1,G+3,G+2)}}let Y=new ct;Y.setAttribute("position",new Je(ie,3)),Y.setAttribute("uv",new Je(ce,2)),Y.setIndex(Q),Y.computeVertexNormals();let _e=new Ge(Y,F);_e.receiveShadow=!0,i.add(_e)}M(0,22,e.road,.01);for(let P of[-1,1])M(P*13.4,4.6,e.sidewalk,.22),M(P*11.1,.12,e.amber,.235);for(let P=0;P<je;P+=8){let W=Ht(P);t.box(e.brass,W.x,.025,W.z,.1,.015,3,null,[0,Math.atan2(-W.tx,-W.tz),0])}for(let P=0;P<je;P+=8)for(let W of[-5.3,5.3]){let F=Ht(P,W);t.box(e.ceramic,F.x,.03,F.z,.08,.015,3,null,[0,Math.atan2(-F.tx,-F.tz),0])}for(let P=0;P<4;P++){let W=P*je/4+70;for(let F=-7;F<=7;F+=2){let le=Ht(W,F);t.box(e.ceramic,le.x,.035,le.z,1,.02,3,null,[0,Math.atan2(-le.tx,-le.tz),0])}}for(let P=0;P<4;P++){let W=Ht(P*je/4+70,-13.8),F=new Qe;F.position.set(W.x,0,W.z),F.rotation.y=Math.atan2(-W.tx,-W.tz),i.add(F),t.softBox(e.steel,0,2.8,0,2.4,.2,5,F),t.box(e.cyan,1.1,2.6,0,.05,.06,4.8,F),t.box(e.rubber,0,.75,0,.6,.16,3.8,F);for(let le of[-2,2])t.cylinder(e.chrome,0,1.4,le,.05,2.8,F);d(F,"TRANSIT / 04",0,2,2.15,2,.5,{color:"#a4f6e4"})}for(let P of Nd){let W=g(P.id,P.name,P.x,P.z,P.angle,P.color);f(W,l.length-1)}ti.forEach(v);for(let P=0;P<je;P+=25)for(let W of[-1,1]){let F=Ht(P,W*14.8);t.cylinder(e.steel,F.x,3.5,F.z,.09,7),t.sphere(e.white,F.x,7,F.z,.2),t.torus(W>0?e.pink:e.cyan,F.x,6.6,F.z,.45)}for(let P=0;P<20;P++){let W=P%2?-1:1,F=W<0?-63:257,le=-145+(P>>1)*31,ie=55+P%4*17;t.softBox(e["facade"+P%3],F,ie/2,le,17,ie,20);for(let ce=10;ce<ie;ce+=10)t.box(P%2?e.cyan:e.pink,F,ce,le+10.1,15,.08,.06)}let w=zd(i,t,e,l,n,s,d);Wd(i,t,e,l,n,a,d),t.flush();let A=Fi(i,r.flatMap(P=>P.panels.map(W=>({root:W})))),D=l.map(P=>({r:P,b:Ud(P),floor:mt(P.root,0,0,P.size,P.size+3)}));function E(P){return D.find(({b:W})=>P.x>W.minX+.25&&P.x<W.maxX-.25&&P.z>W.minZ+.25&&P.z<W.maxZ-.25)?.r||null}function S(P,W,F=0){let le=_.ground(P,W,F);if(le!==null)return le;let ie=E({x:P,z:W});if(ie?.levels){for(let ce=ie.levels.length-1;ce>=0;ce--)if(F>=ie.levels[ce]-.35)return ie.levels[ce]}return D.some(({floor:ce})=>P>ce.minX&&P<ce.maxX&&W>ce.minZ&&W<ce.maxZ)?.23:Dd(P,W)?0:.23}let z=Od(i,e),V=ef(i,e,{rooms:l,workers:a,seats:c,solids:n,traffic:z,groundHeight:S}),b=new io("#b0cbea","#3c4855",1.1);i.add(b);let U=new Ys("#9bb9d7",1.6);U.position.set(-40,75,30),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),Object.assign(U.shadow.camera,{left:-70,right:70,top:70,bottom:-70,far:220}),U.shadow.normalBias=.06,U.shadow.bias=-2e-4,i.add(U);let O=new Ys("#bca0e0",.7);O.position.set(80,40,80),i.add(O);let k=new Fn("#b7d9e8",0,24,2);i.add(k);let Z=new Ge(new en(4,20,16),new kt({color:"#d9e5e0",fog:!1}));Z.position.set(130,140,-230),i.add(Z),i.fog=new Or("#152638",.003),i.background=new Xe("#152638");function C(P){let W=P==="day";i.background.set(W?"#a9bdcc":"#152638"),i.fog.color.copy(i.background),b.intensity=W?2.5:1.1,U.intensity=W?3:1.6,U.color.set(W?"#ffedcd":"#9bb9d7"),O.intensity=W?.4:.7,Z.visible=!W;for(let F=0;F<3;F++)e["facade"+F].emissiveIntensity=W?.07:.38}return{services:w,river:_,casino:u,elevators:x,materials:e,solids:n,interactions:s,doors:r,screens:o,rooms:l,seats:c,crowd:V,traffic:z,workers:a,setDay:C,insideRoom:E,groundHeight:S,ceilingHeight:(P,W,F=0)=>{let le=_.ceiling(P,W,F);if(le!==1/0)return le;let ie=E({x:P,z:W});return ie?.levels?(ie.levels.find(ce=>ce>F+.5)??20.2)-.2:ie?7:1/0},update(P,W,F,le=!0){_.update(P),x.update(W),u?.update(W,P),le?V.update(P,W,F):V.sync(),z.sync();for(let ce of r){let Q=ce.root.worldToLocal(new N(F.x,0,F.z));!ce.open&&ce.fraction>.1&&Math.abs(Q.x)<2.5&&Math.abs(Q.z-ce.half)<1&&(ce.open=!0),ce.fraction=pn.damp(ce.fraction,ce.open?1:0,7,W),ce.panels.forEach((te,Y)=>te.position.x=(Y?1:-1)*(1.1+ce.fraction*2.15)),ce.collider.enabled=ce.fraction<.85}A.sync(),h.forEach(ce=>ce.root.children.forEach((Q,te)=>{Q.rotation.z=Math.sin(P*.7+te)*.7,Q.rotation.x=Math.cos(P*.45+te)*.6}));let ie=E(F);return k.intensity=ie?150:0,ie&&k.position.copy(ot(ie.root,0,S(F.x,F.z,F.y)+3.3,0)),U.target.position.set(F.x,0,F.z),U.position.set(F.x-40,75,F.z+30),U.target.updateMatrixWorld(),ie}}}function nf(i,e){let t=null,n=0,s=3.6;return{get active(){return!!t},start(r){this.stop(),t=xo(r),i.add(t.root),n=0},stop(){t?.dispose(),t=null},update(r){if(!t)return!1;n+=r;let o=Math.min(1,n/s),a=Math.sin(Math.min(1,o*1.45)*Math.PI),l=.5+.5*Math.sin(o*Math.PI*6),c=new N(.15-a*.08,1.13+a*(t.drink?.47:.36),-.39+a*.19);lr(e,1,c),t.drink||lr(e,0,new N(-.12,1.14+a*.32,-.32+a*.15)),e.root.updateWorldMatrix(!0,!0);let h=e.arms[1].hand.getWorldPosition(new N);return t.root.position.copy(h),t.root.quaternion.copy(e.root.quaternion),t.root.rotateX(t.drink?-a*.6:0),t.root.scale.setScalar(t.drink?.75:.8),t.root.position.y-=t.drink?.28:.1,e.head.rotation.x=a*.1+l*.025,n>=s?(this.stop(),!0):!1},snapshot:()=>t?{kind:t.kind,drink:t.drink,progress:n/s}:null}}function sf(i,e,t,n,s){t={...t,black:new Ct({color:"#293139",metalness:.2,roughness:.55}),steel:new Ct({color:"#53616a",metalness:.4,roughness:.4})};let r=new Qe;e.arms[1].hand.add(r);let o=new Qe,a=new Qe;r.add(o,a),Ne(o,t.black,0,0,-.22,.13,.16,.55),Ne(o,t.steel,0,.02,-.62,.09,.11,.38),Ne(o,t.black,0,.02,-.93,.055,.055,.25),Ne(o,t.rubber,0,-.17,-.05,.095,.24,.12).rotation.x=-.25;let l=Ne(o,t.steel,0,-.18,-.25,.1,.25,.15);l.rotation.x=-.15;let c=Ne(o,t.black,0,0,.23,.12,.19,.31);Ne(o,t.steel,0,.11,-.12,.07,.02,.06);for(let A of[-.035,.035])Ne(o,t.steel,A,.14,-.12,.015,.07,.04);for(let A=-.4;A>-.8;A-=.07)Ne(o,t.chrome,0,.085,A,.12,.015,.025);Ne(a,t.steel,0,.03,-.13,.095,.095,.3),Ne(a,t.black,0,-.1,-.02,.085,.2,.11).rotation.x=-.15,Ne(a,t.chrome,0,.095,-.25,.025,.02,.025);let h=new Ge(new es(.08,.25,6),new kt({color:"#ffd789",toneMapped:!1}));h.rotation.x=-Math.PI/2,r.add(h);let u=new Vs(new ct().setFromPoints([new N,new N]),new Ai({color:"#ffd78c",transparent:!0,opacity:.6}));i.add(u),u.visible=!1;let d=3,p=0,m=0,x=0,g=0,f=0,v=0,y=new N,_=new Pt,M=new N(0,1,0);function w(A){d=A,o.visible=A===1,a.visible=A===2,h.visible=!1,r.visible=A!==3,p=0}return w(3),{get weapon(){return d},get reloading(){return p>0},equip:w,reload(){d!==3&&p===0&&(p=1.5,f++)},shoot(A,D,E=0){if(d===3||p>0||m>0||!r.visible)return!1;m=d===1?.12:.26,x=.065,g++;let S=A?.isCamera,z=S?A.position.clone():new N(A.x,A.y+1.35,A.z),V=S?A.getWorldDirection(new N):new N(-Math.sin(D)*Math.cos(E),-Math.sin(E),-Math.cos(D)*Math.cos(E)).normalize(),b=70,U=null;b=70*Wn(z,z.clone().addScaledVector(V,70),s,.02);for(let P of n.walkers){if(P.state==="dormant"||!P.root.visible)continue;let W=new N(P.x,P.root.position.y+(P.model==="disc"||P.model==="crab"?.45:1.05),P.z),F=W.clone().sub(z),le=F.dot(V),ie=P.model==="heavy"?.85:.6;le>0&&le<b&&F.addScaledVector(V,-le).length()<ie&&(b=le,U=P)}let k=z.clone().addScaledVector(V,b);r.updateWorldMatrix(!0,!0),y.set(0,.02,d===1?-1.1:-.34).applyMatrix4(r.matrixWorld);let Z=Wn(y,k,s,.02);k.lerpVectors(y,k,Z),U&&Z>=.99&&(n.hit(U,{x:V.x*6,y:2,z:V.z*6}),v=.18),z.copy(y);let C=u.geometry.attributes.position;return C.setXYZ(0,z.x,z.y,z.z),C.setXYZ(1,k.x,k.y,k.z),C.needsUpdate=!0,u.geometry.computeBoundingSphere(),!0},update(A,D=null,E=!0,S=!1){if(m=Math.max(0,m-A),x=Math.max(0,x-A),p=Math.max(0,p-A),v=Math.max(0,v-A),r.visible=E&&d!==3,c.visible=!e.firstPerson,h.position.set(0,.02,d===1?-1.1:-.34),h.visible=x>0,u.visible=x>0,r.visible){let z=D||new N(0,0,-1).applyQuaternion(e.root.quaternion),V=z.clone().applyQuaternion(e.root.quaternion.clone().invert()),b=Math.asin(pn.clamp(V.y,-1,1)),U=new N(S?.035:.15,S?-.04:-.03,S?-.4:-.34).applyAxisAngle(new N(1,0,0),b).add(new N(0,1.43,0));p>0&&(U.y-=Math.sin(p/1.5*Math.PI)*.18),lr(e,1,U),e.root.updateWorldMatrix(!0,!0),_.setFromRotationMatrix(new lt().lookAt(new N,z,M));let O=e.arms[1].hand.getWorldQuaternion(new Pt);r.quaternion.copy(O.invert().multiply(_)),p>0&&r.rotateX(-.5*Math.sin(p/1.5*Math.PI)),r.position.copy(new N(0,.1,.02).applyQuaternion(r.quaternion)),r.updateWorldMatrix(!0,!0);let k=new N(0,-.04,d===1?-.16:-.08).applyMatrix4(r.matrixWorld);e.body.worldToLocal(k),lr(e,0,k)}l.position.y=p>0?-.18-Math.sin(p/1.5*Math.PI)*.22:-.18},get hit(){return v>0},get mount(){return r},snapshot:()=>({weapon:["","rifle","pistol","fists"][d],reloading:p>0,shots:g,reloads:f,handGap:r.localToWorld(new N(0,-.1,-.02)).distanceTo(e.arms[1].hand.getWorldPosition(new N))})}}var rf="neon-meridian-play-v3",$l=class{constructor(e=null){this.storage=e,this.credits=5e3,this.inventory=[],this.jacket="#486073",this.energy=100,this.bestReaction=null,this.home=!1,this.log=[],this.carColor="#ff6a16",this.trafficPaint={};try{let t=JSON.parse(e?.getItem(rf)||"null");if(t&&Number.isFinite(t.credits)&&t.credits>=0){this.credits=Math.min(1e6,Math.round(t.credits*100)/100);let n=ti.flatMap(s=>s.menu||[]);this.inventory=Array.isArray(t.inventory)?t.inventory.slice(0,100).flatMap(s=>{let r=s&&n.find(o=>o.id===s.id);return r&&typeof s.uid=="string"?[{...r,uid:s.uid}]:[]}):[],this.jacket=/^#[0-9a-f]{6}$/i.test(t.jacket)?t.jacket:this.jacket,this.carColor=/^#[0-9a-f]{6}$/i.test(t.carColor)?t.carColor:this.carColor,this.trafficPaint=Object.fromEntries(Object.entries(t.trafficPaint||{}).filter(([s,r])=>/^car-(?:[0-9]|1[0-5])$/.test(s)&&/^#[0-9a-f]{6}$/i.test(r))),this.home=!!t.home,this.bestReaction=Number.isFinite(t.bestReaction)?t.bestReaction:null}}catch{}}save(){try{this.storage?.setItem(rf,JSON.stringify({carColor:this.carColor,trafficPaint:this.trafficPaint,credits:this.credits,inventory:this.inventory,jacket:this.jacket,home:this.home,bestReaction:this.bestReaction}))}catch{}}record(e){this.log.unshift(e),this.log=this.log.slice(0,8),this.save()}spend(e){if(!Number.isFinite(e)||e<0||!Number.isInteger(e))throw new Error("Invalid play-credit amount.");if(this.credits<e)throw new Error("Not enough play credits. Refill them from your phone.");this.credits-=e}buy(e,t){let n=kl[e]?.menu?.find(s=>s.id===t);if(!n)throw new Error("Item unavailable.");if(this.inventory.length>=100)throw new Error("Inventory is full. Eat a meal before ordering more.");return this.spend(n.price),this.inventory.push({...n,uid:globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`}),n.type==="jacket"&&(this.jacket=n.color),this.record(`Purchased ${n.name} \xB7 ${n.price} play credits`),n}eat(e){let t=this.inventory.findIndex(s=>s.uid===e&&s.type==="food");if(t<0)throw new Error("That meal is no longer in your inventory.");let[n]=this.inventory.splice(t,1);return this.energy=Math.min(100,this.energy+35),this.record(`Enjoyed ${n.name}`),n}paint(e,t){if(!/^#[0-9a-f]{6}$/i.test(t))throw new Error("Choose a valid paint color.");if(e==="player")this.carColor=t;else if(e==="all")for(let n=0;n<16;n++)this.trafficPaint["car-"+n]=t;else if(/^car-(?:[0-9]|1[0-5])$/.test(e))this.trafficPaint[e]=t;else throw new Error("Unknown vehicle.");this.record("Vehicle paint updated")}equip(e){let t=this.inventory.find(n=>n.uid===e&&n.type==="jacket");if(!t)throw new Error("Choose a jacket you own.");this.jacket=t.color,this.record("Equipped "+t.name)}refill(){this.credits=Math.max(this.credits,5e3),this.record("Fictional play credits refilled. No money or account connection.")}};var Bi=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ut=(i,e,t="")=>`<button data-game="${e}" data-value="${Bi(t)}">${i}</button>`;function of(i,{world:e,car:t,release:n,toast:s,seat:r,stand:o,dance:a,rest:l,equip:c,spawn:h,drive:u,waypoint:d,paint:p,consume:m}){let x=document.getElementById("venue-dialog"),g=document.getElementById("phone-dialog"),f=null,v=null,y=null,_=[],M=null,w=!1,A=0,D=0,E=null,S=G=>document.getElementById(G),z=()=>`<div class="play-wallet"><b>${i.credits.toLocaleString()} PC</b><span>Fictional play credits \xB7 separate from your trading account</span></div>`,V=()=>`<h3>Your inventory</h3>${i.inventory.length?i.inventory.map(G=>`<div class="menu-item"><span>${Bi(G.name)}</span>${G.type==="food"?Ut("Eat / drink","eat",G.uid):G.type==="jacket"?Ut("Wear","equip",G.uid):"<small>Owned collectible</small>"}</div>`).join(""):"<p>No items yet. Order food or browse a shop.</p>"}`;function b(){_.forEach(clearTimeout),_=[],v=null,y=null}function U(G){n(),G.open||G.showModal()}function O(){return`<span class="micro">MERIDIAN / POCKET OS</span><h2>Your city. Your time.</h2>${z()}<div class="game-grid">${Ut("Summon a car nearby","spawn")}${Ut(t.driving?"Park & leave car":"Enter nearby car","drive")}${Ut("Stand / stop dancing","stand")}${Ut("Refill free play credits","refill")}</div><p class="fine-print">WASD drive \xB7 Space brake \xB7 V enter / exit. Cars appear in a clear road space near you. Park before getting out. Vehicle condition: ${t.health}%.</p><h3>Garage / paint studio</h3><label>Vehicle <select id="paint-target"><option value="player">Your hypercar</option><option value="all">All city traffic</option>${e.traffic.cars.map(G=>`<option value="${G.id}">${G.kind.toUpperCase()} / ${G.id}</option>`).join("")}</select></label><label>Paint <input id="car-paint" type="color" value="${i.carColor}"></label>${Ut("Apply paint","paint")}<p class="fine-print">Paint changes are free and saved on this browser.</p>${V()}<h3>Choose a destination</h3><div class="game-grid">${ti.map(G=>Ut(Bi(G.name),"waypoint",G.id)).join("")}</div><h3>Activity</h3><p class="fine-print">${i.log.map(Bi).join("<br>")||"Explore, meet the residents, and make yourself at home."}</p>`}function k(){let G=f,ne="";return G.menu&&(ne=`<div class="menu-list">${G.menu.map(I=>`<div class="menu-item"><div><b>${Bi(I.name)}</b><small>${I.price} play credits</small></div>${Ut(I.type==="food"?"Order":"Buy","buy",I.id)}</div>`).join("")}</div>`),Vl(G)?ne+=`<div class="game-grid">${Ut("Sit at an available table","sit")}${Ut("Stand up","stand")}</div>${V()}`:G.kind==="club"?ne=`<p>Humans, service bots, and night-shift engineers share the floor. Choose the original 132 BPM club mix or play an audio file from your PC. Files stay in your browser.</p><div class="game-grid">${Ut("Join the dance floor","dance")}${Ut(w?"Mute music":"Enable club music","music")}</div><label>Music volume <input id="music-volume" type="range" min="0" max="100" value="${Math.round(P*100)}"></label><label>Play your own music file <input id="club-track" type="file" accept="audio/*"></label><p>${Bi(le||"Original Meridian bass-house mix")}</p>`:G.kind==="arcade"?ne=`<div class="game-grid">${Ut("Start reflex test","reaction")}${Ut("Start memory challenge","memory")}</div><div id="arcade-stage"><p>Reflex: wait for green, then tap. Memory: watch four colors, then repeat the sequence. Free to play.</p></div><p>Best reflex: ${i.bestReaction?i.bestReaction+" ms":"\u2014"}</p>`:G.kind==="repair"?ne=`<p>Patch Bay checks the chassis, replaces damaged panels, and restores your summoned vehicle.</p><p>Vehicle condition: <b>${t.health}%</b></p>${Ut("Repair car \xB7 80 play credits","repair")}`:G.kind==="home"?ne=`<p>A quiet apartment above the city. Rest on the bed or change into an outfit you own.</p><div class="game-grid">${Ut("Rest and restore energy","rest")}${Ut("Stand up","stand")}</div><p>Energy: ${Math.round(i.energy)}%</p>${V()}`:ne+=V(),`<span class="micro">MERIDIAN / ${Bi(G.kind.toUpperCase())}</span><h2>${Bi(G.name)}</h2>${z()}${ne}`}function Z(){x.open&&(S("venue-content").innerHTML=k()),g.open&&(S("phone-content").innerHTML=O()),C()}function C(){let G=S("music-volume");G&&(G.oninput=()=>{P=Number(G.value)/100});let ne=S("club-track");ne&&(ne.onchange=async()=>{let I=ne.files[0];if(I)try{M||await ie(),W&&(W.pause(),W.removeAttribute("src")),F&&URL.revokeObjectURL(F),F=URL.createObjectURL(I),W=new window.Audio(F),W.loop=!0,le=I.name,w=!0,await M.resume(),await W.play(),Z()}catch(J){s("Could not play that file: "+J.message)}})}let P=.72,W=null,F=null,le="";async function ie(){if(w=!w,w){let G=window.AudioContext||window.webkitAudioContext;if(!G)throw w=!1,new Error("This browser does not support synthesized music.");if(!M){M=new G,M.master=M.createGain(),M.master.gain.value=0;let ne=M.createDynamicsCompressor();ne.threshold.value=-8,ne.ratio.value=12,M.master.connect(ne),ne.connect(M.destination)}await M.resume(),D=M.currentTime}Z()}function ce(G,ne,I,J,H){let q=M.createOscillator(),ee=M.createGain();q.type=J,q.frequency.setValueAtTime(G,ne),ee.gain.setValueAtTime(.001,ne),ee.gain.exponentialRampToValueAtTime(H,ne+.012),ee.gain.exponentialRampToValueAtTime(.001,ne+I),q.connect(ee),ee.connect(M.master),q.start(ne),q.stop(ne+I+.02),q.onended=()=>{q.disconnect(),ee.disconnect()}}function Q(G,ne=!1){let I=ne?.05:.14,J=M.createBuffer(1,Math.ceil(M.sampleRate*I),M.sampleRate),H=J.getChannelData(0);for(let pe=0;pe<H.length;pe++)H[pe]=(Math.random()*2-1)*(1-pe/H.length);let q=M.createBufferSource(),ee=M.createBiquadFilter(),ge=M.createGain();q.buffer=J,ee.type="highpass",ee.frequency.value=ne?7e3:1300,ge.gain.setValueAtTime(ne?.12:.25,G),ge.gain.exponentialRampToValueAtTime(.001,G+I),q.connect(ee),ee.connect(ge),ge.connect(M.master),q.start(G),q.onended=()=>{q.disconnect(),ee.disconnect(),ge.disconnect()}}function te(G){E=G;let ne=w&&G==="club"&&!document.hidden;if(W&&(W.volume=ne?P:0,ne&&W.paused&&W.play().catch(()=>{}),!ne&&!W.paused&&W.pause()),!!M){if(M.master.gain.setTargetAtTime(ne&&!W?P*.85:0,M.currentTime,.15),!ne||W){D=M.currentTime;return}for(;D<M.currentTime+.08;){let I=Math.max(D,M.currentTime),J=[55,55,82.41,55,65.41,55,73.42,82.41];if(A%2===0){let H=M.createOscillator(),q=M.createGain();H.frequency.setValueAtTime(155,I),H.frequency.exponentialRampToValueAtTime(42,I+.12),q.gain.setValueAtTime(.8,I),q.gain.exponentialRampToValueAtTime(.001,I+.23),H.connect(q),q.connect(M.master),H.start(I),H.stop(I+.25),H.onended=()=>{H.disconnect(),q.disconnect()}}A%4===2&&Q(I),Q(I,!0),(A%2===1||A%8===4)&&(ce(J[A%8],I+.02,.16,"sawtooth",.19),ce(J[A%8]/2,I,.16,"sine",.3)),A%8===7&&(ce(329.63,I,.1,"triangle",.16),ce(392,I+.08,.1,"triangle",.13)),A++,D=I+60/132/2}}}function Y(){b(),S("arcade-stage").innerHTML=""}function _e(){Y(),v={ready:!1,started:0},S("arcade-stage").innerHTML=Ut("Wait for green\u2026","tap"),_.push(setTimeout(()=>{if(!v||!x.open)return;v.ready=!0,v.started=performance.now();let G=S("arcade-stage").querySelector("button");G.textContent="NOW \u2014 TAP!",G.classList.add("ready")},1200+Math.random()*2e3))}function ye(){Y(),y={sequence:Array.from({length:4},()=>Math.floor(Math.random()*4)),input:[],ready:!1},S("arcade-stage").innerHTML='<p id="memory-status">Watch the sequence\u2026</p><div class="memory-pads">'+["CYAN","PINK","GOLD","LIME"].map((G,ne)=>Ut(G,"memory-tap",ne)).join("")+"</div>",y.sequence.forEach((G,ne)=>{_.push(setTimeout(()=>{let I=S("arcade-stage").querySelectorAll("button")[G];I.classList.add("lit"),_.push(setTimeout(()=>I.classList.remove("lit"),400))},500+ne*700))}),_.push(setTimeout(()=>{y&&(y.ready=!0,S("memory-status").textContent="Your turn \u2014 repeat the four colors.")},3500))}async function xe(G){let ne=G.target.closest("[data-game]");if(!ne)return;let I=ne.dataset.game,J=ne.dataset.value;try{if(I==="buy"){let H=i.buy(f.id,J);c(),s("Purchased "+H.name+". Find it in your inventory."),Z()}else if(I==="eat"){let H=m(J);x.close(),g.close(),s("Enjoying "+H.name+".")}else if(I==="paint")p(S("paint-target").value,S("car-paint").value),s("Paint applied and saved.");else if(I==="equip")i.equip(J),c(),s("Outfit updated."),Z();else if(I==="sit")r(f.id),x.close();else if(I==="stand")o(),x.close(),g.close();else if(I==="dance")a(f.id),x.close();else if(I==="music")await ie();else if(I==="reaction")_e();else if(I==="tap"){if(!v)return;if(!v.ready)b(),S("arcade-stage").textContent="Too soon! Start again and wait for green.";else{let H=Math.round(performance.now()-v.started);i.bestReaction=Math.min(H,i.bestReaction||1/0),i.record(`Reflex test: ${H} ms`),b(),S("arcade-stage").textContent=`${H} ms \xB7 Best ${i.bestReaction} ms`}}else if(I==="memory")ye();else if(I==="memory-tap"){if(!y?.ready)return;y.input.push(Number(J)),y.sequence[y.input.length-1]!==Number(J)?(b(),S("arcade-stage").textContent="Sequence missed. Start again to try a new pattern."):y.input.length===4?(i.record("Completed a memory challenge"),b(),S("arcade-stage").textContent="Perfect sequence. All four colors matched!"):S("memory-status").textContent=y.input.length+" / 4 matched"}else if(I==="repair"){if(!t.active)throw new Error("Summon a car from your phone first.");if(t.health===100)throw new Error("Your car is already in perfect condition.");i.spend(80),t.health=100,i.record("Patch Bay restored your car"),Z(),s("Vehicle restored to 100%.")}else I==="rest"?(l(f.id),i.energy=100,i.home=!0,i.record("Rested at "+f.name),x.close()):I==="spawn"?(h(),g.close()):I==="drive"?(u(),g.close()):I==="refill"?(i.refill(),Z()):I==="waypoint"&&(d(J),g.close())}catch(H){s(H.message)}}return x.addEventListener("click",xe),g.addEventListener("click",xe),x.addEventListener("close",b),{open(G){if(f=kl[G],!!f){if(f.kind==="casino"){s("Walk to a casino table or slot cabinet and press E to play in the room.");return}b(),U(x),Z()}},phone(){U(g),Z()},update(G){te(G),S("play-credits").textContent=i.credits.toLocaleString()+" PC"},snapshot:()=>({track:le,trackPlaying:!!W&&!W.paused&&W.readyState>=2,trackTime:W?.currentTime||0,trackError:W?.error?.message||null,volume:P,venue:x.open?f?.id:null,music:w,room:E,credits:i.credits,inventory:i.inventory.map(G=>({id:G.id,type:G.type})),energy:i.energy})}}var By=18,ky=9.4,Vy=1/120,Rh=(i,e,t)=>Math.max(e,Math.min(t,i)),Jl=class{constructor(e=3,t=0,n=33){this.x=e,this.y=t,this.z=n,this.vx=0,this.vy=0,this.vz=0,this.grounded=!0,this.support=null,this.knockdown=0,this.invulnerable=0,this.impacts=0,this.jumps=0,this.fall=0,this.airTime=0,this.jumpBuffer=0}jump(){this.jumpBuffer=.14}advance(e,t,n){let s=Rh(e,0,.1);for(;s>1e-8;){let r=Math.min(Vy,s);n.advanceTraffic?.(r),this.step(r,t,n),s-=r}}step(e,t,{solids:n=[],vehicles:s=[],groundHeight:r=()=>0,ceilingHeight:o=()=>1/0}){this.invulnerable=Math.max(0,this.invulnerable-e),this.knockdown=Math.max(0,this.knockdown-e),this.jumpBuffer=Math.max(0,this.jumpBuffer-e);let a=s.find(x=>x.id===this.support&&!x.flying);if(a&&this.grounded&&!a.wrapped){let x=zi(this,a.x-a.previousX,a.z-a.previousZ,n);this.x=x.x,this.z=x.z}if(this.jumpBuffer>0&&this.grounded&&this.knockdown===0&&(this.vy=ky,this.grounded=!1,this.support=null,this.jumpBuffer=0,this.jumps++),this.knockdown>0){let x=Math.exp(-e*(this.grounded?3.5:1.2));this.vx*=x,this.vz*=x}else{let x=1-Math.exp(-e*(this.grounded?22:8));this.vx+=(t.x-this.vx)*x,this.vz+=(t.z-this.vz)*x}let c=this.y,h=zi(this,this.vx*e,this.vz*e,n);this.x=Rh(h.x,An.minX,An.maxX),this.z=Rh(h.z,An.minZ,An.maxZ),this.vy-=By*e,this.y+=this.vy*e;let u=o(this.x,this.z,c)-1.94;this.y>u&&(this.y=u,this.vy=Math.min(0,this.vy));let d=r(this.x,this.z,c),p=null;for(let x of s){if(x.flying||x.active===!1||!hr(x,this.x,this.z,.36))continue;let g=Ch(x,this.x,this.z),f=x.cabinHalfLength!==void 0&&Math.abs(g.z)>x.cabinHalfLength?x.hoodHeight:x.roof;if(c>=f-.07&&this.vy<=0){d=Math.max(d,f),p=x.id;continue}if(this.y>=f-.01)continue;let v={minX:-x.halfWidth,maxX:x.halfWidth,minZ:-x.halfLength,maxZ:x.halfLength},_=[{d:Math.abs(g.x-(v.minX-.36-.02)),x:v.minX-.36-.02,z:g.z},{d:Math.abs(g.x-(v.maxX+.36+.02)),x:v.maxX+.36+.02,z:g.z},{d:Math.abs(g.z-(v.minZ-.36-.02)),x:g.x,z:v.minZ-.36-.02},{d:Math.abs(g.z-(v.maxZ+.36+.02)),x:g.x,z:v.maxZ+.36+.02}].sort((E,S)=>E.d-S.d)[0],M=x.angle||0,w=x.x+Math.cos(M)*_.x+Math.sin(M)*_.z,A=x.z-Math.sin(M)*_.x+Math.cos(M)*_.z,D=zi(this,w-this.x,A-this.z,n,.22);if(this.x=D.x,this.z=D.z,Math.hypot(x.vx||0,x.vz||0)>1&&this.invulnerable===0){let E=g.x>=0?1:-1;this.y=Math.max(this.y,d),this.vx=Math.cos(x.angle||0)*E*5.8+(x.vx||0)*1.15,this.vz=-Math.sin(x.angle||0)*E*5.8+(x.vz||0)*1.15,this.vy=3.2,this.knockdown=2.15,this.invulnerable=3.15,this.impacts++,this.grounded=!1,this.support=null}}this.y<=d&&this.vy<=0?(this.y=d,this.vy=0,this.grounded=!0,this.support=p,this.airTime=0):(this.grounded=!1,this.support=null,this.airTime+=e);let m=this.knockdown>.55?1:this.knockdown/.55;this.fall+=(m-this.fall)*(1-Math.exp(-e*18)),this.knockdown===0&&this.fall<.002&&(this.fall=0)}snapshot(){return{height:this.y,grounded:this.grounded,support:this.support,verticalSpeed:this.vy,knockdown:this.knockdown,fall:this.fall,impacts:this.impacts,jumps:this.jumps}}};var Ih="4.1.0";function af(i){if(i.body.dataset.citySchema!=="6")throw new Error("The page and city script are from different app versions. Stop the app, extract the complete new ZIP into a new folder, copy your .env files and data folder, restart launch.bat, then press Ctrl+F5.");let t=["world","loading","loading-message","load-progress","enter-city","hud","minimap","quality","touch-jump","motion-state","terminal-dialog","venue-dialog","phone-dialog","open-phone","play-credits","view-toggle"].filter(n=>!i.getElementById(n));if(t.length)throw new Error("City page is incomplete (missing "+t.join(", ")+"). Re-extract the complete app ZIP and restart.")}function lf(i,e){let t=e instanceof Error?`${e.name}: ${e.message}`:String(e);return`City ${Ih}
Step: ${i}
${t.slice(0,700)}`}function Ph(i,e,t,n,s=1){let r=Math.min(s,i==="high"?1.5:i==="balanced"?1.15:.8);return Math.min(r,(e?1280:2560)/Math.max(1,t,n))}var it=i=>document.getElementById(i),xi=i=>i==null||!Number.isFinite(Number(i))?"\u2014":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(i),ur=i=>i==null||!Number.isFinite(Number(i))?"\u2014":"$"+Number(i).toFixed(2),ni=i=>i==null||!Number.isFinite(Number(i))?"\u2014":(Number(i)*100).toFixed(2)+"%",Xn=i=>String(i??"\u2014").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Gy={aegis:"Aegis",sentinel:"Sentinel",vector:"Vector",bank:"Central Bank"};function cf(i){let e=null,t=null,n="historical",s=!1,r="aegis",o,a=document.querySelector('meta[name="neon-token"]').content;async function l(y,_=!1){let M=await fetch(y,{method:_?"POST":"GET",headers:_?{"X-Neon-Token":a}:{},signal:AbortSignal.timeout(15e3)}),w=await M.json();if(!M.ok)throw new Error(w.error||"Request failed");return w}function c(){return t?.connected&&!s}function h(y){let _=y==="bank"?"aegis":y,M=n==="paper"&&_==="aegis",w=e?.candidates[_],A=c()?t.account:null,D=M?c()?t.orders:[]:w?[...w.trades].reverse():[],E=M?c()?t.signal:null:e?.signals[_],S=c()?t.portfolio:null,z=M?(S?.equity||[]).map((V,b)=>({date:new Date(S.timestamp[b]*1e3).toISOString().slice(0,10),value:V})).filter(V=>V.value>0):(w?.curve||[]).map(V=>({date:V.date,value:V.equity}));return{id:y,strategy:_,live:M,r:w,a:A,trades:D,signal:E,curve:z,title:Gy[y],label:M?c()?"ALPACA PAPER / "+t.profile:"PAPER / NO VERIFIED CONNECTION":"HISTORICAL RESEARCH / 2018\u2013AUG 2025",equity:M?A?.equity:w?.metrics.final_equity,profit:M?A?Number(A.equity)-Number(A.last_equity):null:w?.metrics.net_profit,stats:M?[["ACCOUNT EQUITY",xi(A?.equity)],["SINCE PRIOR CLOSE",A?xi(Number(A.equity)-Number(A.last_equity)):"\u2014"],["OBSERVED DRAWDOWN",c()?ni(t.drawdown):"\u2014"],["LATEST IEX TRADE",c()?ur(t.price):"\u2014"]]:[["MODEL EQUITY",xi(w?.metrics.final_equity)],["NET PROFIT",xi(w?.metrics.net_profit)],["CAGR",ni(w?.metrics.cagr)],["MAX DRAWDOWN",ni(w?.metrics.max_drawdown)]]}}function u(y,_,M,w,A,D,{labels:E=!0}={}){y.strokeStyle="#28404c",y.lineWidth=1;for(let O=0;O<4;O++)y.beginPath(),y.moveTo(M,w+O*D/3),y.lineTo(M+A,w+O*D/3),y.stroke();if(!_.length){y.fillStyle="#8aa4af",y.font="24px monospace",y.fillText("No verified account curve",M+20,w+D/2);return}let S=Math.min(..._.map(O=>O.value))*.98,z=Math.max(..._.map(O=>O.value))*1.02,V=O=>M+O/Math.max(1,_.length-1)*A,b=O=>w+D-(O-S)/Math.max(1,z-S)*D;y.beginPath(),_.forEach((O,k)=>k?y.lineTo(V(k),b(O.value)):y.moveTo(V(k),b(O.value))),y.strokeStyle="#e5bd86",y.lineWidth=3,y.stroke(),y.lineTo(M+A,w+D),y.lineTo(M,w+D),y.closePath();let U=y.createLinearGradient(0,w,0,w+D);U.addColorStop(0,"#e5bd862a"),U.addColorStop(1,"#e5bd8600"),y.fillStyle=U,y.fill(),E&&(y.fillStyle="#8ca7b2",y.font="18px monospace",y.fillText(_[0].date,M,w+D+30),y.textAlign="right",y.fillText(_.at(-1).date,M+A,w+D+30),y.textAlign="left")}function d(y){let _=h(y.id),M=y.canvas.getContext("2d"),w=1280,A=720;if(M.fillStyle="#07141e",M.fillRect(0,0,w,A),M.fillStyle="#0e2632",M.fillRect(0,0,w,104),M.fillStyle="#b9dadb",M.font="22px monospace",M.fillText("NQ / "+_.title.toUpperCase(),42,44),M.fillStyle="#8aa6b1",M.font="17px monospace",M.fillText(_.label,42,79),M.fillStyle="#dfb781",M.fillRect(w-170,34,120,3),M.fillStyle="#9bb8c1",M.font="14px monospace",M.fillText("MERIDIAN / 04",w-190,72),!e){M.fillText("Loading verified research\u2026",45,180),y.texture.needsUpdate=!0;return}if(y.kind==="overview"||y.kind==="desk")M.fillStyle="#a2bbc1",M.font="20px monospace",M.fillText(_.live?"PAPER ACCOUNT EQUITY":"MODEL PORTFOLIO EQUITY",44,154),M.fillStyle="#e2ece8",M.font="72px sans-serif",M.fillText(xi(_.equity),40,236),M.fillStyle="#83cfc4",M.font="24px monospace",M.fillText((_.live?"SINCE PRIOR CLOSE  ":"NET PROFIT  ")+xi(_.profit),48,282),u(M,_.curve,48,330,1180,230),_.stats.slice(2).forEach(([D,E],S)=>{M.fillStyle="#829ea7",M.font="16px monospace",M.fillText(D,48+S*420,644),M.fillStyle="#d9e4df",M.font="30px monospace",M.fillText(E,48+S*420,685)});else if(y.kind==="triggers"){M.fillStyle="#e0ece9",M.font="38px sans-serif",M.fillText("Signal monitor",44,166);let D=_.signal;D?[["200-SESSION TREND",D.trend_pass?"PASS / ABOVE MEAN":"OFF / BELOW MEAN"],["252-SESSION MOMENTUM",ni(D.momentum252)],["63-SESSION VOLATILITY",ni(D.volatility63)],["TARGET ALLOCATION",ni(D.target_weight)],["COMPLETED SESSION",D.as_of]].forEach(([S,z],V)=>{let b=246+V*76;M.fillStyle="#809ba7",M.font="21px monospace",M.fillText(S,46,b),M.fillStyle="#9bded5",M.font="26px monospace",M.textAlign="right",M.fillText(z,1225,b),M.textAlign="left",M.fillStyle="#1c333e",M.fillRect(44,b+22,1185,1)}):(M.fillStyle="#a4bbc2",M.font="24px monospace",M.fillText("No verified current signal",44,240)),M.fillStyle="#dfb781",M.font="17px monospace",M.fillText("COMPLETED CLOSES / DAILY SPY / NO LEVERAGE",44,688)}else M.fillStyle="#e0ece9",M.font="38px sans-serif",M.fillText(_.live?"Broker orders":"Historical transactions",44,165),M.fillStyle="#8ea8b2",M.font="17px monospace",M.fillText(_.live?"SUBMITTED \u2260 FILLED / LAST 100 ORDERS":"ADJUSTED UNITS / MODELED FILLS / NOT BROKER ORDERS",44,205),_.trades.length||(M.font="24px monospace",M.fillText("No verified orders to display",44,300)),_.trades.slice(0,6).forEach((D,E)=>{let S=270+E*62;M.font="23px monospace",M.fillStyle="#9db4bd",M.fillText(_.live?(D.submitted_at||"").slice(0,10):D.date,44,S),M.fillStyle=D.side==="buy"?"#8bd2be":"#dd9e9e",M.fillText((D.side||"").toUpperCase(),300,S),M.fillStyle="#dfebe5",M.fillText(_.live?String(D.filled_qty)+" filled":Number(D.units).toFixed(3)+" units",470,S),M.textAlign="right",M.fillText(_.live?String(D.status):ur(D.price),1230,S),M.textAlign="left",M.fillStyle="#1c333e",M.fillRect(44,S+23,1185,1)}),M.fillStyle="#dfb781",M.font="17px monospace",M.fillText("APPROACH THE CONSOLE / PRESS E FOR THE FULL VIEW",44,688);y.texture.needsUpdate=!0}function p(){let y=h("aegis");it("data-label").textContent=n==="historical"?"HISTORICAL MODEL \xB7 2018\u2013AUG 2025":c()?"ALPACA PAPER \xB7 "+new Date(t.updated).toLocaleTimeString():"PAPER \xB7 "+(s?"CONNECTION LOST":"DISCONNECTED"),it("paper-state").textContent=s?"PAPER ARM STATE UNKNOWN":t?.armed?"PAPER EXECUTION ARMED":"PAPER EXECUTION PAUSED",it("balance-label").textContent=y.live?"ALPACA / ACCOUNT EQUITY":"AEGIS / MODEL EQUITY",it("city-equity").textContent=xi(y.equity),it("city-profit").textContent=(y.live?"Since prior close ":"Historical net profit ")+xi(y.profit),it("profile-name").textContent=t?.profile||"\u2014",it("config-name").textContent=t?.config_source||"\u2014",it("history-mode").classList.toggle("selected",n==="historical"),it("paper-mode").classList.toggle("selected",n==="paper")}function m(){let y=h(r);it("terminal-context").textContent=y.title.toUpperCase()+" / OPERATIONS TERMINAL",it("terminal-title").textContent=y.id==="bank"?"The capital reserve.":y.title+" \xB7 the work behind the lights.",it("terminal-banner").textContent=y.label+(y.live?c()?" \xB7 Updated "+new Date(t.updated).toLocaleString():" \xB7 No current values are being inferred from historical results.":" \xB7 $100,000 initial capital \xB7 10 bps per side \xB7 Historical profit is not guaranteed future profit."),it("terminal-metrics").innerHTML=y.stats.map(([A,D])=>`<div><small>${Xn(A)}</small><b>${Xn(D)}</b></div>`).join("");let _=it("terminal-chart"),M=_.getContext("2d");M.clearRect(0,0,900,280),u(M,y.curve,10,10,880,225),it("chart-source").textContent=y.live?"Broker-reported account equity; deposits and withdrawals affect account changes.":"Fixed held-out evaluation. Aegis underperformed passive SPY return and Sharpe; see the full dashboard for comparisons.";let w=y.signal;it("terminal-signals").innerHTML=w?[["Completed signal session",w.as_of],["SPY adjusted close",ur(w.close)],["200-session mean",ur(w.sma200)],["Trend filter",w.trend_pass?"PASS":"OFF"],["252-session momentum",ni(w.momentum252)],["63-session volatility",ni(w.volatility63)],["Target allocation",ni(w.target_weight)]].map(([A,D])=>`<div class="signal-line"><span>${Xn(A)}</span><span>${Xn(D)}</span></div>`).join(""):"<p>No verified current signal data.</p>",it("terminal-trades").innerHTML=y.trades.length?y.trades.slice(0,35).map(A=>`<div class="trade-row"><span>${Xn(y.live?(A.submitted_at||"").slice(0,10):A.date)}<small>${y.live?Xn(A.status):"Adjusted historical fill"}</small></span><span class="${A.side==="buy"?"positive":"negative"}">${Xn(A.side?.toUpperCase())}</span><span>${y.live?Xn(A.filled_qty)+" filled":Number(A.units).toFixed(3)+" units"}<small>${Xn(y.live?ur(A.filled_avg_price):ur(A.price))}</small></span></div>`).join(""):"<p>No verified account orders.</p>",it("terminal-export").hidden=y.live,it("terminal-export").href="/api/export/"+y.strategy,it("terminal-paper-status").textContent=s?"App connection lost. Arm state cannot be confirmed.":t?.status||"Waiting for account status",it("terminal-profile").textContent=`Profile ${t?.profile||"\u2014"} \xB7 ${t?.config_source||"\u2014"} \xB7 Only Aegis executes paper orders.`,it("arm-account").disabled=!c()||!t.checks_passed||!t.eligible||t.armed,it("pause-account").disabled=!t?.armed,it("terminal-events").innerHTML=(t?.events||[]).slice(0,8).map(A=>`<div>${Xn(A.time)} \xB7 ${Xn(A.message)}</div>`).join("")}function x(){p(),i.forEach(d),it("terminal-dialog").open&&m()}function g(y){clearTimeout(o),it("toast").textContent=y,it("toast").hidden=!1,o=setTimeout(()=>{it("toast").hidden=!0},6e3)}async function f(){try{t=await l("/api/paper"),s=!1}catch{s=!0}x()}async function v(y){try{t=await l("/api/paper/"+y,!0),s=!1,x(),g(y==="refresh"?"Refresh requested. Waiting for broker validation.":y==="pause"?"New submissions paused. Existing broker orders and positions remain active.":"Aegis paper submissions enabled."),y==="refresh"&&setTimeout(f,2e3)}catch(_){g(_.message)}}return it("history-mode").onclick=()=>{n="historical",x()},it("paper-mode").onclick=()=>{n="paper",x()},it("refresh-account").onclick=()=>v("refresh"),it("pause-account").onclick=()=>v("pause"),it("arm-account").onclick=()=>{it("arm-review").textContent=`Profile: ${t.profile}. File: ${t.config_source}. Account equity: ${xi(t.account?.equity)}. Target allocation: ${ni(t.signal?.target_weight)}.`,it("arm-dialog").showModal()},it("confirm-arm").onclick=()=>{it("arm-dialog").close(),v("arm")},{async init(){e=await l("/api/research");try{t=await l("/api/paper")}catch{s=!0}x(),setInterval(f,15e3)},toast:g,openTerminal(y){r=y,m(),it("terminal-dialog").showModal()},get state(){return{mode:n,connected:!!c(),profile:t?.profile,armed:t?.armed||!1}}}}var Ce=i=>document.getElementById(i),Zt=Ce("world"),qn=new URLSearchParams(location.search).get("graphics")==="safe",Et,Cn="checking app files",Kl=!1;function df(i,e){if(Ce("loading").hidden=!1,Ce("hud")&&(Ce("hud").hidden=!0),Ce("loading-message").textContent=i,Ce("loading-message").style.maxWidth="480px",Ce("loading-message").style.fontSize="12px",Ce("loading-message").style.letterSpacing="0",Ce("enter-city").hidden=!0,Ce("startup-recovery")&&(Ce("startup-recovery").hidden=!1),e){let t=lf(Cn,e);Ce("startup-detail")?(Ce("startup-detail").textContent=t,Ce("startup-diagnostics").hidden=!1):Ce("loading-message").textContent+=" "+t}}function jl(i){Kl=!0,console.error("City startup failed at "+Cn,i),df("The city stopped while "+Cn+". Read the details below. Your trading controls remain available in the classic dashboard.",i)}try{af(document),Cn="starting WebGL 2",Et=new Rl({canvas:Zt,antialias:!qn,powerPreference:qn?"default":"high-performance",alpha:!1}),Zt.addEventListener("webglcontextlost",i=>{i.preventDefault(),Kl=!0,df("The graphics context was lost. Try reduced graphics below, or open the classic dashboard. This does not pause the trading engine.",new Error("WebGL context lost during "+Cn))})}catch(i){jl(i)}Et&&Hy().catch(jl);async function Hy(){Ce("load-progress").style.width="15%",Et.outputColorSpace=Rt,Et.toneMapping=Zs,Et.toneMappingExposure=1.15,Et.shadowMap.type=Ea;let i=new Qi,e=new Vt(62,innerWidth/innerHeight,.12,650);if(Cn="creating reflections",!qn){let B=new tr(Et),de=new Nl;try{i.environment=B.fromScene(de,.05).texture,i.environmentIntensity=.35}finally{de.dispose(),B.dispose()}}await new Promise(B=>requestAnimationFrame(B)),Cn="building the district";let t=tf(i);Ce("load-progress").style.width="55%";let n;try{n=localStorage}catch{}let s=new $l(n),r=t.materials.jacket.clone();r.color.set(s.jacket),t.casino.bind(s);let o=Ni(t.materials,{jacket:r});i.add(o.root),o.root.position.set(-10,.23,33);let a=new Yl,l=Th(t.materials,s.carColor,"hyper");l.root.visible=!1,i.add(l.root);let c=Fi(i,[l]),h=0,u=0,d=null,p=0,m=new Jl(-10,t.groundHeight(-10,33),33),x=Fi(i,[o]),g=0,f=sf(i,o,t.materials,t.crowd,t.solids);t.services.bind(s,t.crowd);let v=nf(i,o),y=new Fn("#f2e0cc",0,2.8,2);i.add(y);for(let[B,de]of Object.entries(s.trafficPaint))t.traffic.repaint(B,de);let _=null,M=null,w=null;function A(){_||qn||(_=new Ll(Et),_.addPass(new Dl(i,e)),M=new rr(new fe(1,1),.22,.45,1.2),_.addPass(M),_.addPass(new Ul),w=new sr(Ad),_.addPass(w))}Cn="loading trading displays";let D=cf(t.screens);await D.init(),Ce("load-progress").style.width="90%";let E=qn?"low":hf("neon-city-quality","balanced"),S=!1,z=0,V=.09,b=7.2,U=!0,O=null,k=null,Z=!matchMedia("(prefers-reduced-motion: reduce)").matches,C=0,P=performance.now(),W=0,F=0,le=60,ie=!1,ce=!1,Q=new Set,te={x:0,z:0},Y={active:!1,x:0,y:0,pointer:null},_e=!1,ye=t.interactions.find(B=>B.id==="aegis"&&B.type==="door"),xe=hf("neon-city-view","third")==="first",G=!1,ne=!1,I=Ce("minimap"),J=I.getContext("2d");function H(B,de=!0){E=qn?"low":["high","balanced","low"].includes(B)?B:"balanced",Et.setPixelRatio(Ph(E,qn,innerWidth,innerHeight,devicePixelRatio||1)),Et.shadowMap.enabled=E==="high",Et.shadowMap.needsUpdate=!0,E!=="low"&&A(),M&&(M.strength=E==="high"?.32:.2),Ce("quality").value=E,q(),de&&!qn&&uf("neon-city-quality",E)}function q(){e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),Et.setPixelRatio(Ph(E,qn,innerWidth,innerHeight,devicePixelRatio||1)),Et.setSize(innerWidth,innerHeight,!1),_&&(_.setPixelRatio(Et.getPixelRatio()),_.setSize(innerWidth,innerHeight),w.uniforms.resolution.value.set(1/(innerWidth*Et.getPixelRatio()),1/(innerHeight*Et.getPixelRatio())))}Cn="configuring graphics",H(E,!1),addEventListener("resize",()=>{try{q()}catch(B){jl(B)}}),qn&&(Ce("quality").disabled=!0,Ce("performance-note").hidden=!1,Ce("performance-note").textContent="Reduced-graphics startup active. Open the normal city URL to restore effects."),Cn="connecting city controls",Ce("ambient-animation").checked=Z;let ee=()=>!!document.querySelector("dialog[open]");function ge(){G=!1,ne=!1,Q.clear(),te.x=te.z=0,Y.active=!1,_e=!1,m.jumpBuffer=0,document.pointerLockElement===Zt&&document.exitPointerLock()}function pe(B){ge(),Ce(B).showModal()}document.querySelectorAll("[data-close]").forEach(B=>B.addEventListener("click",()=>B.closest("dialog").close())),document.querySelectorAll("dialog").forEach(B=>B.addEventListener("close",()=>{Q.clear(),Zt.focus({preventScroll:!0})}));function Te(){xe=!xe,uf("neon-city-view",xe?"first":"third"),Ce("view-toggle").textContent=xe?"First person \xB7 C":"Third person \xB7 C",D.toast(xe?"First person. Drag to look, or capture the mouse in Controls. Hold right mouse to aim.":"Third-person camera.")}Ce("view-toggle").textContent=xe?"First person \xB7 C":"Third person \xB7 C",Ce("view-toggle").onclick=Te,Ce("open-help").onclick=()=>pe("help-dialog"),Ce("open-map").onclick=()=>pe("map-dialog"),Ce("quality").onchange=()=>{ie=!0,Ce("performance-note").hidden=!0,H(Ce("quality").value)},Ce("ambient-animation").onchange=()=>{Z=Ce("ambient-animation").checked},Ce("capture-mouse").onclick=async()=>{Ce("help-dialog").close();try{await Zt.requestPointerLock()}catch{D.toast("Mouse capture is unavailable. Drag the scene to look around.")}},Ce("day-toggle").onclick=()=>{U=!U,t.setDay(U?"night":"day"),Ce("day-toggle").innerHTML=U?"\u263E <span>Night</span>":"\u2600 <span>Day</span>",Et.toneMappingExposure=U?1.15:1};let Ze=document.querySelector("#map-dialog .destinations");for(let B of ti){let de=Ze.querySelector(`[data-destination="${B.id}"]`);de&&de.remove();let se=document.createElement("button");se.dataset.destination=B.id,se.textContent=B.name+" / "+B.kind+" \u2192",Ze.append(se)}function He(B){ye=t.interactions.find(de=>de.id===B&&de.type==="door"),ye&&(Ce("objective-title").textContent="Destination: "+ye.name,Ce("objective-detail").textContent="Follow the map to the illuminated entrance.",Ce("map-dialog").close(),D.toast("Waypoint set: "+ye.name))}document.querySelectorAll("[data-destination]").forEach(B=>B.onclick=()=>He(B.dataset.destination));function L(B){m.x=B.x,m.z=B.z,m.y=B.y??t.groundHeight(B.x,B.z),m.vx=m.vy=m.vz=0,m.grounded=!0,m.support=null,o.root.position.set(m.x,m.y,m.z)}function T(){if(v.active&&(v.stop(),d=d?.previous||null),d?.type==="elevator"){let B=t.elevators.exit();if(!B)return;L(B),d=null;return}d?.type==="casino"&&t.casino.leave(),d?.seat&&(d.seat.occupied=null,d.seat.plate.visible=!1),d?.returnTo&&L(d.returnTo),d=null}function j(B,de){T();let se=de||t.seats.filter(we=>we.venue===B&&!we.occupied).sort((we,Ie)=>we.position.distanceTo(o.root.position)-Ie.position.distanceTo(o.root.position))[0];if(!se||se.occupied)throw new Error("Every table is occupied. Try another table shortly.");se.occupied="player";let ue=new N(Math.sin(se.angle)*1.2,0,Math.cos(se.angle)*1.2).add(se.position);d={type:"sit",seat:se,returnTo:ue},L(se.position),o.root.rotation.y=se.angle,D.toast("Seated. Press E to order, or Space to stand.")}function oe(){if(!a.active)throw new Error("Summon your car from the phone first.");if(a.driving){let B=a.exit(t.solids,t.traffic.cars);L(B),u=1.1,D.toast("Parked. Press V beside the car to drive again.");return}if(m.knockdown>0||!m.grounded)throw new Error("Wait until you are standing.");if(Math.hypot(m.x-a.x,m.z-a.z)>3.6)throw new Error("Walk to your summoned car first.");T(),a.driving=!0,a.door=1,u=1,d=null,z=a.angle,L({x:a.x,z:a.z,y:0}),D.toast("WASD drive \xB7 SPACE brake \xB7 V park and get out.")}let me=of(s,{world:t,car:a,release:ge,paint(B,de){s.paint(B,de),B==="player"?(l.paint.color.set(de),c.refreshColors()):t.traffic.repaint(B,de)},consume(B){if(a.driving||m.knockdown>0||!m.grounded||v.active||d&&d.type!=="sit")throw new Error("Stand or sit at a table before eating.");let de=s.eat(B);return d?.seat?.setFood(de),d={type:"eat",previous:d},v.start(de),de},toast:D.toast,seat:j,stand:T,dance(B){T(),d={type:"dance"},D.toast("Dancing. Space to stop.")},rest(B){T();let de=t.rooms.find(se=>se.id===B);d={type:"rest",returnTo:o.root.position.clone()},L(ot(de.root,4,1.18,-3)),o.root.rotation.y=de.angle,D.toast("Resting. Space to get up.")},equip(){r.color.set(s.jacket),x.refreshColors()},spawn(){if(k)throw new Error("Step outside before summoning your car.");a.spawn({x:m.x,z:m.z,angle:o.root.rotation.y},t.solids,t.traffic.cars),l.root.visible=!0,D.toast("Your car is waiting nearby. Walk beside it and press V.")},drive:oe,waypoint:He});Ce("open-phone").onclick=()=>me.phone();function he(){a.driving||(d?T():m.jump())}function ze(){if(!(ee()||!S||a.driving||m.knockdown>0||!m.grounded)&&!v.active){if(d?.seat){me.open(d.seat.venue);return}if(O)if(O.type==="door")O.door.open=!O.door.open,D.toast(O.door.open?O.name+" entrance opening. Walk through the doorway.":"Door closing.");else if(O.type==="moneybag")t.services.collect(O.store)&&D.toast("180 fictional play credits collected.");else if(O.type==="charge")try{if(!a.active||Math.hypot(a.x-m.x,a.z-m.z)>20)throw new Error("Park your car beside this station first.");s.spend(20),a.charge=100,s.record("Charged vehicle \xB7 20 PC"),D.toast("Vehicle energy restored.")}catch(B){D.toast(B.message)}else if(O.type==="elevator")T(),d={type:"elevator"},L(t.elevators.enter(O.lift,O.floor)),o.root.rotation.y=O.lift.room.angle+Math.PI,ge(),D.toast("Up / Down select floor \xB7 E travel \xB7 Space exit when doors open");else if(O.type==="apartment")T(),d={type:"rest",returnTo:o.root.position.clone()},L(O.bed),s.energy=100;else if(O.type==="casino")T(),d={type:"casino",station:O.station,returnTo:o.root.position.clone()},t.casino.enter(O.station),L(O.station.seat),o.root.rotation.y=O.station.angle,ge(),D.toast("[ ] bet \xB7 arrows choose \xB7 E deal/spin \xB7 H hit / S stand / D double \xB7 Space leave");else if(O.type==="venue")me.open(O.id);else if(O.type==="seat")try{j(O.id,O.seat)}catch(B){D.toast(B.message)}else ge(),D.openTerminal(O.id)}}Ce("touch-jump").onclick=()=>{S&&!ee()&&he()},Ce("touch-jump").onpointerdown=B=>{a.driving&&(B.preventDefault(),Q.add("Space"),Ce("touch-jump").setPointerCapture(B.pointerId))},Ce("touch-jump").onpointerup=Ce("touch-jump").onpointercancel=()=>Q.delete("Space"),Ce("interact-button").onclick=ze,Ce("touch-interact").onclick=ze,Ce("touch-run").onpointerdown=B=>{B.preventDefault(),_e=!0,Ce("touch-run").setPointerCapture(B.pointerId)},Ce("touch-run").onpointerup=Ce("touch-run").onpointercancel=()=>{_e=!1},addEventListener("keydown",B=>{if(d?.type==="elevator"&&!ee()){B.preventDefault(),B.code==="Space"||B.code==="Escape"?T():B.repeat||t.elevators.key(B.code);return}if(d?.type==="casino"&&!ee()){B.preventDefault(),B.code==="Space"||B.code==="Escape"?T():B.repeat||t.casino.key(B.code);return}if(B.code==="Escape"){ge();return}if(!(!S||ee()||B.ctrlKey||B.metaKey||B.altKey)){if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(B.code)&&B.preventDefault(),!B.repeat&&B.code==="Space"&&he(),!B.repeat&&B.code==="KeyC"&&Te(),!B.repeat&&B.code==="KeyP"&&me.phone(),!B.repeat&&B.code==="KeyV")try{oe()}catch(de){D.toast(de.message)}!d&&!a.driving&&(["Digit1","Digit2","Digit3"].includes(B.code)&&(f.equip(Number(B.code.slice(-1))),D.toast(f.weapon===3?"Fists equipped":"Left click shoot \xB7 Hold right mouse to aim \xB7 C first person \xB7 R reload")),B.code==="KeyR"&&!B.repeat&&f.reload()),!B.repeat&&B.code==="KeyF"&&!d&&!a.driving&&m.knockdown===0&&p===0&&(p=.4,t.crowd.strike(o.root.position,o.root.rotation.y)),!B.repeat&&B.code==="KeyE"&&ze(),!B.repeat&&B.code==="KeyM"&&pe("map-dialog"),ee()||Q.add(B.code)}}),addEventListener("keyup",B=>Q.delete(B.code)),addEventListener("blur",ge),document.addEventListener("visibilitychange",()=>{ge(),P=performance.now()}),Zt.addEventListener("pointerdown",B=>{if(!(!S||ee())){if(Zt.focus({preventScroll:!0}),B.button===0&&f.weapon!==3&&!d&&!a.driving){B.pointerType!=="mouse"&&f.shoot(e);return}B.button===2&&f.weapon!==3&&!d&&!a.driving&&(G=!0),Y.active=!0,Y.x=B.clientX,Y.y=B.clientY,Y.pointer=B.pointerId,Zt.setPointerCapture(B.pointerId)}}),Zt.addEventListener("mousedown",B=>{!S||ee()||d||a.driving||f.weapon===3||m.knockdown>0||(B.button===0&&(o.root.rotation.y=z,ne=!0,f.shoot(e)),B.button===2&&(G=!0))}),addEventListener("mouseup",B=>{B.button===0&&(ne=!1),B.button===2&&(G=!1)}),Zt.addEventListener("contextmenu",B=>B.preventDefault()),addEventListener("pointerup",B=>{(B.button===2||B.buttons===0)&&(Y.active=!1),B.button===2&&(G=!1),B.button===0&&(ne=!1)}),Zt.addEventListener("pointercancel",()=>{Y.active=!1,G=!1,ne=!1}),document.addEventListener("pointerlockchange",()=>{Y.active=!1,document.pointerLockElement!==Zt&&(G=!1,ne=!1)}),addEventListener("pointermove",B=>{if(!S||ee())return;let de=0,se=0;document.pointerLockElement===Zt?(de=B.movementX,se=B.movementY):Y.active&&B.pointerId===Y.pointer&&(de=B.clientX-Y.x,se=B.clientY-Y.y,Y.x=B.clientX,Y.y=B.clientY),z-=de*.003,V=pn.clamp(V+se*(G?.0012:.002),-1.25,1.25)}),Zt.addEventListener("wheel",B=>{!S||ee()||(B.preventDefault(),b=pn.clamp(b+B.deltaY*.004,2.6,10))},{passive:!1});let Me=Ce("move-pad"),Oe=null;function Be(B){let de=Me.getBoundingClientRect(),se=(B.clientX-de.left-de.width/2)/34,ue=(B.clientY-de.top-de.height/2)/34,we=Math.max(1,Math.hypot(se,ue));te.x=se/we,te.z=ue/we,Ce("stick").style.transform=`translate(${te.x*30}px,${te.z*30}px)`}Me.onpointerdown=B=>{ee()||(B.preventDefault(),Oe=B.pointerId,Me.setPointerCapture(B.pointerId),Be(B))},Me.onpointermove=B=>{B.pointerId===Oe&&Be(B)},Me.onpointerup=Me.onpointercancel=()=>{Oe=null,te.x=te.z=0,Ce("stick").style.transform=""};function ve(){J.clearRect(0,0,210,180),J.fillStyle="#0b1b26",J.fillRect(0,0,210,180);let B=o.root.position.x,de=o.root.position.z,se=.56,ue=Ie=>105+(Ie-96)*se,we=Ie=>90+(Ie+9)*se;J.strokeStyle="#526771",J.lineWidth=9,J.beginPath();for(let Ie=0;Ie<=160;Ie++){let at=Ht(Ie/160*je);Ie?J.lineTo(ue(at.x),we(at.z)):J.moveTo(ue(at.x),we(at.z))}J.stroke(),t.rooms.forEach(Ie=>{J.fillStyle=Ie.id===k?.id?"#487276":"#233a46",J.fillRect(ue(Ie.x-Ie.size/2),we(Ie.z-Ie.size/2),Ie.size*se,Ie.size*se),J.strokeStyle=Ie.color,J.lineWidth=1,J.strokeRect(ue(Ie.x-Ie.size/2),we(Ie.z-Ie.size/2),Ie.size*se,Ie.size*se)}),ye&&(J.strokeStyle="#e9bd84",J.setLineDash([3,4]),J.beginPath(),J.moveTo(ue(B),we(de)),J.lineTo(ue(ye.x),we(ye.z)),J.stroke(),J.setLineDash([]),J.fillStyle="#edbd86",J.beginPath(),J.arc(ue(ye.x),we(ye.z),4,0,7),J.fill()),a.active&&(J.fillStyle="#8edcff",J.fillRect(ue(a.x)-2,we(a.z)-2,4,4)),J.save(),J.translate(ue(B),we(de)),J.rotate(-z),J.fillStyle="#fff",J.beginPath(),J.moveTo(0,-5),J.lineTo(3,4),J.lineTo(0,2),J.lineTo(-3,4),J.closePath(),J.fill(),J.restore(),Ce("coordinates").textContent=Math.round(B)+" / "+Math.round(de)}let Ee=new N,ke=new N,Ae=new N,Re=0,Ke=0,X=0;function be(B){if(!(ce||Kl)){requestAnimationFrame(be);try{let Vi=function(gt){t.traffic.advance(gt,Z,a.active?[a]:[]),a.step(gt,{throttle:ue?-Ie:0,steer:ue?-we:0,brake:Q.has("Space")},t.solids,t.traffic.cars),t.crowd.contactCars(Yn)};if(me.update(k?.id),document.hidden||S&&ee()){P=B;return}let de=(B-P)/1e3,se=Math.min(.1,Math.max(.001,de));P=B,C+=se;let ue=S&&!ee()&&!d;ue&&(Q.has("ArrowLeft")&&(z+=se*1.7),Q.has("ArrowRight")&&(z-=se*1.7));let we=ue?Number(Q.has("KeyD"))-Number(Q.has("KeyA"))+te.x:0,Ie=ue?Number(Q.has("KeyS")||Q.has("ArrowDown"))-Number(Q.has("KeyW")||Q.has("ArrowUp"))+te.z:0,at=Math.max(1,Math.hypot(we,Ie));we/=at,Ie/=at;let dt=Q.has("ShiftLeft")||Q.has("ShiftRight")||_e?5.5:2.8,Rn=(we*Math.cos(z)+Ie*Math.sin(z))*dt,gn=(-we*Math.sin(z)+Ie*Math.cos(z))*dt,ki=o.root.position.clone(),Yn=a.active?[...t.traffic.cars,a]:t.traffic.cars;if(a.driving){let gt=se;for(;gt>1e-8;){let xn=Math.min(.008333333333333333,gt);Vi(xn),gt-=xn}if(L({x:a.x,z:a.z,y:0}),!Y.active&&!document.pointerLockElement){let xn=pn.euclideanModulo(a.angle-z+Math.PI,Math.PI*2)-Math.PI;z+=xn*Math.min(1,se*2)}}else if(d){let gt=se;for(;gt>1e-8;){let xn=Math.min(.008333333333333333,gt);Vi(xn),gt-=xn}}else m.advance(se,{x:Rn,z:gn},{solids:t.solids,vehicles:Yn,groundHeight:t.groundHeight,ceilingHeight:t.ceilingHeight,advanceTraffic:Vi});if(d?.type==="elevator"&&L(t.elevators.position()),o.root.position.set(m.x,m.y,m.z),Re=Math.hypot(m.x-ki.x,m.z-ki.z)/se,Re>.05&&!a.driving&&!d&&m.knockdown===0){let gt=Math.atan2(-(m.x-ki.x),-(m.z-ki.z)),xn=pn.euclideanModulo(gt-o.root.rotation.y+Math.PI,Math.PI*2)-Math.PI;o.root.rotation.y+=xn*Math.min(1,se*12)}!d&&!a.driving&&(xe||f.weapon!==3)&&(o.root.rotation.y=z),p=Math.max(0,p-se),o.animate(C,m.knockdown||d||a.driving?0:Re,d?.type==="sit"||d?.type==="casino"||d?.previous?.type==="sit",{airborne:!m.grounded,fall:d?.type==="rest"?1:m.fall,dance:d?.type==="dance",weapon:d?3:f.weapon,reload:f.reloading,punch:p>0?1-p/.4:0}),v.update(se)&&(d=d?.previous||null),u=Math.max(0,u-se),u===0&&(a.door=Math.max(0,a.door-se*2)),h+=a.speed*se/.35,l.root.visible=a.active,l.root.position.set(a.x,0,a.z),l.root.rotation.y=a.angle,l.animate(a.door,h),c.sync(),m.impacts>g&&(g=m.impacts,D.toast("Vehicle impact \u2014 recovering. Time a running jump with SPACE to clear traffic.")),document.body.classList.toggle("casino-focus",d?.type==="casino"),k=t.update(C,se,o.root.position,Z),t.services.update(se,o.root.position,d||a.driving?3:f.weapon,k),O=$d(o.root.position,t.interactions.filter(gt=>gt.type==="door"||gt.type==="charge"||gt.id===k?.id||gt.type==="casino"&&k?.id==="casino")),Ae.copy(o.root.position),Ae.y+=(a.driving?1.9:1.45)+(f.weapon===3&&!xe?Math.max(0,-V-.15)*7.5:0),ke.set(Ae.x+Math.sin(z)*b*Math.cos(V),Ae.y+b*Math.sin(V)+.65,Ae.z+Math.cos(z)*b*Math.cos(V)),m.y<-.5&&m.x>=60&&m.x<=84&&(ke.x=pn.clamp(ke.x,60.4,83.6),ke.y=Math.min(ke.y,t.ceilingHeight(m.x,m.z,m.y)-.4)),ke.y=Math.max(t.groundHeight(ke.x,ke.z,m.y)+.45,ke.y);let bo=Wn(Ae,ke,t.solids);Ee.copy(Ae).lerp(ke,bo),k&&(Ee.y=Math.min(Ee.y,t.ceilingHeight(m.x,m.z,m.y)-.65)),e.position.distanceTo(Ae)>25?e.position.copy(Ee):e.position.lerp(Ee,1-Math.exp(-se*14));let dr=Wn(Ae,e.position,t.solids);if(dr<1&&(Ee.copy(Ae).lerp(e.position,dr),e.position.copy(Ee)),e.lookAt(Ae),d?.type==="casino"){let gt=d.station;e.position.copy(ot(gt.group,0,gt.kind==="slots"?2.9:4.8,gt.kind==="slots"?6.3:5.3)),Ae.copy(ot(gt.group,0,gt.kind==="slots"?2.1:1.3,0)),e.lookAt(Ae)}let Zn=xe&&!a.driving&&d?.type!=="casino"&&d?.type!=="rest"&&m.knockdown===0,ms=new N(-Math.sin(z)*Math.cos(V),-Math.sin(V),-Math.cos(z)*Math.cos(V));Zn?(e.position.copy(o.root.position),e.position.y+=1.68+o.body.position.y,Ae.copy(e.position).add(ms),e.lookAt(Ae)):G&&!d&&!a.driving&&(Ae.copy(o.root.position).add(new N(0,1.55,0)),ke.copy(Ae).addScaledVector(ms,-2.4).add(new N(Math.cos(z)*.48,.12,-Math.sin(z)*.48)),e.position.copy(Ae).lerp(ke,Wn(Ae,ke,t.solids)),e.lookAt(Ae.clone().addScaledVector(ms,40)));let gs=G&&!d&&!a.driving?44:Zn?74:62;if(e.fov+=(gs-e.fov)*Math.min(1,se*14),e.updateProjectionMatrix(),y.position.copy(e.position).add(new N(.2,.25,.1)),y.intensity=Zn?1.4:0,o.firstPerson=Zn,f.update(se,e.getWorldDirection(new N),!d&&!a.driving&&m.knockdown===0,G),ne&&f.weapon===1&&!d&&!a.driving&&!ee()&&f.shoot(e),document.body.classList.toggle("armed-view",f.weapon!==3&&!d&&!a.driving),document.body.classList.toggle("aiming",G),document.body.classList.toggle("hit-marker",f.hit),o.root.visible=d?.type!=="casino"&&!a.driving&&(Zn||e.position.distanceTo(Ae)>.85),x.sync(),Et.info.autoReset=!1,Et.info.reset(),E==="low"||!_?Et.render(i,e):_.render(),X=Et.info.render.calls,W++,F+=de,Ke+=se,F>2&&(le=Math.round(W/F),W=0,F=0,!ie&&S&&B>12e3&&le<22&&E!=="low"&&(H("low",!1),Ce("performance-note").hidden=!1,ie=!0)),Ke>.14){Ke=0,ve(),Ce("location-name").textContent=k?k.name:"Meridian District",Ce("location-detail").textContent=k?"INTERIOR \xB7 "+(k.kind?k.kind.toUpperCase():k.id==="aegis"?"PAPER STRATEGY LAB":k.id==="bank"?"CAPITAL RESERVE":"RESEARCH COMPARISON"):"STREET LEVEL \xB7 FREE ROAM",Ce("sector").textContent=k?"AUTHORIZED ACCESS / "+k.name.toUpperCase():"SECTOR 04 / FINANCIAL QUARTER",Ce("interaction").hidden=!O&&!d?.seat||!S||a.driving||ee()||m.knockdown>0||!m.grounded||v.active,Ce("touch-jump").textContent=a.driving?"BRAKE":d?"STAND":"JUMP";let gt=a.driving?Math.round(Math.abs(a.speed)*3.6)+" KM/H \xB7 "+a.health+"% CONDITION \xB7 SPACE BRAKE":d?.type==="elevator"?"LIFT \xB7 FLOOR "+t.elevators.active.selected+" \xB7 \u2191\u2193 SELECT / E TRAVEL / SPACE EXIT":d?d.type.toUpperCase()+" / SPACE TO STAND":m.knockdown>0?"IMPACT / GETTING UP":m.grounded?m.support?"ON VEHICLE":"SPACE / JUMP":"AIRBORNE";Ce("motion-state").textContent!==gt&&(Ce("motion-state").textContent=gt),Ce("motion-state").classList.toggle("impacted",m.knockdown>0),O&&(Ce("interaction-title").textContent=O.type==="door"?(O.door.open?"Close ":"Enter ")+O.name:O.type==="venue"?"Visit "+O.name:["seat","casino","elevator","apartment","charge","moneybag"].includes(O.type)?O.name:"Inspect "+O.name+" terminal",Ce("interaction-detail").textContent=O.type==="door"?"SLIDING ENTRY / WALK THROUGH":O.type==="venue"?"MENU / ACTIVITIES / PLAY CREDITS":O.type==="casino"?"E SIT / PLAY ON THE TABLE":O.type==="elevator"?"E ENTER / \u2191\u2193 FLOOR / E TRAVEL":O.type==="moneybag"?"E COLLECT / FICTIONAL CURRENCY":O.type==="charge"?"PARK NEARBY / E CHARGE":O.type==="seat"?"TAKE A SEAT / E TO ORDER":"SIGNALS / TRADES / CAPITAL"),ye&&(Ce("waypoint-distance").textContent=k?.id===ye.id?"DESTINATION REACHED / "+ye.name.toUpperCase():Math.round(Math.hypot(ye.x-o.root.position.x,ye.z-o.root.position.z))+" M  /  "+ye.name.toUpperCase(),Ce("objective-title").textContent=k?"Inside "+k.name+".":"Destination: "+ye.name,Ce("objective-detail").textContent=k?k.kind?"Press E to browse activities. P opens your phone.":"Approach the console. Press E to inspect signals, transactions and capital.":"Follow the map to the illuminated entrance.")}}catch(de){Cn="rendering the city",jl(de)}}}Object.defineProperty(window,"neonCity",{value:Object.freeze({snapshot:()=>({version:Ih,view:xe?"first":"third",aiming:G,eating:v.snapshot(),paint:{player:s.carColor,traffic:{...s.trafficPaint}},combat:f.snapshot(),services:t.services.snapshot(),casino:t.casino.snapshot(),elevator:t.elevators.snapshot(),game:me.snapshot(),pose:d?.type||null,car:{active:a.active,driving:a.driving,x:a.x,z:a.z,speed:a.speed,health:a.health,charge:a.charge,impacts:a.impacts},citizens:t.crowd.stats(),safeGraphics:qn,postProcessing:!!_,reflections:!!i.environment,position:{x:o.root.position.x,y:o.root.position.y,z:o.root.position.z},physics:m.snapshot(),robots:t.crowd.walkers.map(B=>({model:B.model,x:B.x,z:B.z,activity:B.activity,fallen:B.knock>0})),vehicles:t.traffic.cars.filter(B=>!B.flying).map(B=>({id:B.id,x:B.x,z:B.z,speed:Math.hypot(B.vx,B.vz),door:B.door})),camera:{x:e.position.x,y:e.position.y,z:e.position.z},yaw:z,inside:k?.id||null,interaction:O?.id||null,started:S,quality:E,fps:le,day:!U,doorStates:t.doors.map(B=>({id:B.id,open:B.open,passable:!B.collider.enabled})),data:D.state,renderCalls:X,geometries:Et.info.memory.geometries,contextLost:Et.getContext().isContextLost()})})}),e.position.set(-10,3.2,40.2),e.lookAt(-10,1.7,33),t.crowd.update(0,0),t.traffic.update(0,0),requestAnimationFrame(be),!Kl&&(Cn="rendering the city",Ce("load-progress").style.width="100%",Ce("loading-message").textContent="DISTRICT ONLINE / YOUR AGENTS ARE WAITING",Ce("enter-city").disabled=!1,Ce("enter-city").onclick=()=>{S=!0,Ce("loading").hidden=!0,Ce("hud").hidden=!1,Zt.focus({preventScroll:!0}),D.toast("WASD walk \xB7 E interact \xB7 P phone \xB7 V car \xB7 F punch. Drag to look; Space jumps or stands up.")},Zt.addEventListener("webglcontextlost",()=>{ce=!0,ge()}))}function hf(i,e){try{return localStorage.getItem(i)||e}catch{return e}}function uf(i,e){try{localStorage.setItem(i,e)}catch{}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
